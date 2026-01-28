/**
 *@NApiVersion 2.0
 *@NScriptType UserEventScript
 */
 define(['N/search', 'N/record'], function (search, record) {

    function beforeLoad(context) {
        var newRecord = context.newRecord;
        log.debug('context.type', context.type);
        if (context.type == context.UserEventType.COPY || context.type == context.UserEventType.CREATE) {
            newRecord.setValue({
                fieldId: 'custbody_il_split_payment_journal',
                value: ''
            });
        }
    }

    function beforeSubmit(context) {
        var transactionType = context.newRecord.type;
        var transactionId = context.newRecord.id;
        var newRecord = context.newRecord;
        if (context.type == context.UserEventType.DELETE) {
            var transactionInfo = search.lookupFields({
                type: transactionType,
                id: transactionId,
                columns: ['custbody_il_split_payment_journal', 'custbody_clu_il_is_splitpayment']
            });
            if (transactionInfo.custbody_clu_il_is_splitpayment && transactionInfo.custbody_il_split_payment_journal[0]) {
                var journalOldId = transactionInfo.custbody_il_split_payment_journal[0].value;
                log.debug('beforeSubmit journalOldId', journalOldId);
                if (transactionType == 'creditmemo') {
                    unapplyJournalFromCredit(transactionId, journalOldId);
                }
                deleteJournal(journalOldId);
            }
        }
    }

    function afterSubmit(context) {
        var transactionType = context.newRecord.type;
        var transactionId = context.newRecord.id;
        var newRecord = context.newRecord;
        var journalId;
        var isSplitPayment = newRecord.getValue('custbody_clu_il_is_splitpayment');
        var journalOldId = newRecord.getValue('custbody_il_split_payment_journal');
        var splitPaymentError = newRecord.getValue('custbody_il_split_payment_je_tech_memo');
        if (isSplitPayment && !splitPaymentError && (context.type == context.UserEventType.COPY ||
                context.type == context.UserEventType.CREATE || context.type == context.UserEventType.EDIT)) {
            try {
                if (journalOldId) {
                    if (transactionType == 'creditmemo' && context.type == context.UserEventType.EDIT) {
                        unapplyJournalFromCredit(transactionId, journalOldId)
                    }
                    deleteJournal(journalOldId);
                }
                var taxLines = getTaxLines(transactionId);
                var sublistId = transactionType == 'invoice' ? 'credit' : 'apply';
                var sublistId2 = transactionType == 'invoice' ? 'apply' : 'credit';
                var subsidiary = newRecord.getValue('subsidiary');
                var trandate = newRecord.getValue('trandate');
                var entity = newRecord.getValue('entity');
                var currency = newRecord.getValue('currency');
                var account = newRecord.getValue('account');
                var location = newRecord.getValue('location');
                var classId = newRecord.getValue('class');
                var department = newRecord.getValue('department');
                var totalAmount = taxLines.reduce(function (accumulator, currentValue) {
                    return accumulator + currentValue['taxAmount'];
                }, 0);
                journalId = createJournal({
                    trandate: trandate,
                    transactionType: transactionType,
                    entity: entity,
                    subsidiary: subsidiary,
                    currency: currency,
                    account: account,
                    location: location,
                    classId: classId,
                    department: department,
                    taxLines: taxLines,
                    totalAmount: totalAmount,
                });
                log.debug('JOURNAL_ID', journalId);
                createApplicationJournal({
                    trandate: trandate,
                    sublistId: sublistId,
                    sublistId2: sublistId2,
                    transactionToApplyId: transactionId,
                    journalId: journalId,
                    amountDue: totalAmount,
                    entityId: entity
                });
                record.submitFields({
                    type: transactionType,
                    id: transactionId,
                    values: {
                        custbody_il_split_payment_journal: journalId
                    }
                });
            } catch (error) {
                var errorString = '';
                if(journalId){
                    errorString = 'Generated JOURNAL INTERNAL ID: ' + journalId +'. ERROR: ';
                }
                record.submitFields({
                    type: transactionType,
                    id: transactionId,
                    values: {
                        custbody_il_split_payment_je_tech_memo: errorString + JSON.stringify(error)
                    }
                });
            }
        }
    }

    function getTaxLines(internalid) {
        var transactionSearchObj = search.create({
            type: "transaction",
            filters: [
                ["taxline", "is", "T"],
                "AND",
                ["type", "anyof", "CustInvc", "CustCred"],
                "AND",
                ["internalidnumber", "equalto", internalid]
            ],
            columns: [
                search.createColumn({
                    name: "entity",
                    label: "Name"
                }),
                search.createColumn({
                    name: "account",
                    label: "Account"
                }),
                search.createColumn({
                    name: "fxamount",
                    label: "fxAmount"
                })
            ]
        });
        var taxLines = [];
        transactionSearchObj.run().each(function (result) {
            var obj = {};
            obj.taxEntityId = result.getValue({
                name: "entity",
                label: "Name"
            });
            obj.taxAccountId = result.getValue({
                name: "account",
                label: "Account"
            });
            obj.taxAmount = Math.abs(+result.getValue({
                name: "fxamount",
                label: "fxAmount"
            }));
            taxLines.push(obj);
            return true;
        });

        return taxLines;
    }

    function createJournal(payload) {
        var transactionType = payload.transactionType;
        var trandate = payload.trandate;
        var entity = payload.entity;
        var subsidiary = payload.subsidiary;
        var currency = payload.currency;
        var location = payload.location;
        var classId = payload.class;
        var department = payload.department;
        var taxLines = payload.taxLines;
        var account = payload.account;
        var totalAmount = payload.totalAmount;
        log.debug('taxLines', taxLines);
        var journalRecord = record.create({
            type: record.Type.JOURNAL_ENTRY,
            isDynamic: true,
            defaultValues: {
                bookje: 'F'
            }
        });
        journalRecord.setValue('trandate', trandate);
        journalRecord.setValue('subsidiary', subsidiary);
        journalRecord.setValue('currency', currency);

        taxLines.forEach(function (element) {
            var payloadTaxLine = {
                lineAccount: element.taxAccountId,
                location: location,
                classId: classId,
                department: department
            };
            if (transactionType == 'invoice') {
                payloadTaxLine.lineDebit = element.taxAmount;
                payloadTaxLine.lineCredit = false;
            } else {
                payloadTaxLine.lineDebit = false;
                payloadTaxLine.lineCredit = element.taxAmount;
            }
            addJournalLine(journalRecord, payloadTaxLine);
        });

        var payloadLine = {
            lineAccount: account,
            location: location,
            classId: classId,
            department: department,
            entity: entity
        };
        if (transactionType == 'invoice') {
            payloadLine.lineDebit = false;
            payloadLine.lineCredit = totalAmount;
        } else {
            payloadLine.lineDebit = totalAmount;
            payloadLine.lineCredit = false;
        }
        addJournalLine(journalRecord, payloadLine);

        return journalRecord.save()
    }

    function addJournalLine(journalRecord, payloadLine) {
        journalRecord.selectNewLine({
            sublistId: 'line'
        });
        journalRecord.setCurrentSublistValue({
            sublistId: 'line',
            fieldId: 'memo',
            value: 'Split payment'
        });
        journalRecord.setCurrentSublistValue({
            sublistId: 'line',
            fieldId: 'account',
            value: payloadLine.lineAccount
        });
        if (payloadLine.lineDebit) {
            journalRecord.setCurrentSublistValue({
                sublistId: 'line',
                fieldId: 'debit',
                value: payloadLine.lineDebit
            });
        }
        if (payloadLine.lineCredit) {
            journalRecord.setCurrentSublistValue({
                sublistId: 'line',
                fieldId: 'credit',
                value: payloadLine.lineCredit
            });
        }
        if (payloadLine.location) {
            journalRecord.setCurrentSublistValue({
                sublistId: 'line',
                fieldId: 'location',
                value: payloadLine.location
            });
        }
        if (payloadLine.classId) {
            journalRecord.setCurrentSublistValue({
                sublistId: 'line',
                fieldId: 'class',
                value: payloadLine.classId
            });
        }
        if (payloadLine.department) {
            journalRecord.setCurrentSublistValue({
                sublistId: 'line',
                fieldId: 'department',
                value: payloadLine.department
            });
        }
        if (payloadLine.startdate) {
            journalRecord.setCurrentSublistValue({
                sublistId: 'line',
                fieldId: 'startdate',
                value: payloadLine.startdate
            });
        }
        if (payloadLine.enddate) {
            journalRecord.setCurrentSublistValue({
                sublistId: 'line',
                fieldId: 'enddate',
                value: payloadLine.enddate
            });
        }
        if (payloadLine.schedule) {
            journalRecord.setCurrentSublistText({
                sublistId: 'line',
                fieldId: 'schedule',
                text: payloadLine.schedule
            });
        }
        if(payloadLine.entity){
            journalRecord.setCurrentSublistValue({
                sublistId: 'line',
                fieldId: 'entity',
                value: payloadLine.entity
            });
        }
        journalRecord.commitLine({
            sublistId: 'line'
        });
    }

    function createApplicationJournal(payload) {
        var trandate = payload.trandate;
        var transactionToApplyId = payload.transactionToApplyId;
        var journalId = payload.journalId;
        var amountDue = payload.amountDue;
        var entityId = payload.entityId;
        var sublistId = payload.sublistId;
        var sublistId2 = payload.sublistId2;
        var customerPaymentRecord = record.create({
            type: 'customerpayment',
            defaultValues: {
                entity: entityId
            },
            isDynamic: true
        });
        log.debug('amountDue', amountDue);
        customerPaymentRecord.setValue('trandate', trandate);
        setLines({
            recordObj: customerPaymentRecord,
            sublistId: sublistId,
            sublistId2: sublistId2,
            transactionToApplyId: transactionToApplyId,
            journalId: journalId,
            amountDue: amountDue

        });
        customerPaymentRecord.save();
    }

    function setLines(payload) {
        var sublistId = payload.sublistId;
        var sublistId2 = payload.sublistId2;
        log.debug('sublistId', sublistId);
        log.debug('sublistId2', sublistId2);
        var recordObj = payload.recordObj;
        var transactionToApplyId = payload.transactionToApplyId;
        var journalId = payload.journalId;
        var amountDue = payload.amountDue;
        var lineNumber = recordObj.findSublistLineWithValue({
            sublistId: sublistId,
            fieldId: 'internalid',
            value: journalId
        });
        log.debug('lineNumber journal', lineNumber);
        if (lineNumber == -1) {
            log.error("1 No corresponding Journal found when updating the line", journalId);
            throw "1 No corresponding Journal found when updating the line";
        }
        recordObj.selectLine({
            sublistId: sublistId,
            line: lineNumber
        });
        recordObj.setCurrentSublistValue({
            sublistId: sublistId,
            fieldId: 'apply',
            value: true
        });
        recordObj.setCurrentSublistValue({
            sublistId: sublistId,
            fieldId: 'amount',
            line: lineNumber,
            value: amountDue
        });
        recordObj.commitLine({
            sublistId: sublistId
        });
        var lineNumber = recordObj.findSublistLineWithValue({
            sublistId: sublistId2,
            fieldId: 'internalid',
            value: transactionToApplyId
        });
        if (lineNumber == -1) {
            log.error("2 No corresponding Journal found when updating the line", transactionToApplyId);
            throw "2 No corresponding Journal found when updating the line";
        }
        recordObj.selectLine({
            sublistId: sublistId2,
            line: lineNumber
        });
        recordObj.setCurrentSublistValue({
            sublistId: sublistId2,
            fieldId: 'apply',
            value: true
        });
        recordObj.setCurrentSublistValue({
            sublistId: sublistId2,
            fieldId: 'amount',
            line: lineNumber,
            value: amountDue
        });
        recordObj.commitLine({
            sublistId: sublistId2,
        });
        recordObj.setValue({
            fieldId: 'applied',
            value: amountDue
        });
    }

    function deleteJournal(journalId) {
        var errorToDeleteOldJournal = false;
        var counterAttempt = 0;
        if (journalId) {
            do {
                try {
                    errorToDeleteOldJournal = false;
                    record.delete({
                        type: record.Type.JOURNAL_ENTRY,
                        id: journalId
                    });
                } catch (error) {
                    errorToDeleteOldJournal = true;
                    counterAttempt++;
                    if (counterAttempt == 3) {
                        throw error.toString();
                    }
                }
            } while (errorToDeleteOldJournal && counterAttempt <= 3);
        }
    }

    function unapplyJournalFromCredit(creditMemoId, journalId) {
        var sublistId = 'apply';
        var creditMemoRecord = record.load({
            type: 'creditmemo',
            id: creditMemoId,
            isDynamic: true
        });
        var lineNumber = creditMemoRecord.findSublistLineWithValue({
            sublistId: sublistId,
            fieldId: 'internalid',
            value: journalId
        });
        log.debug('lineNumber journal', lineNumber);
        if (lineNumber == -1) {
            log.error("3 No corresponding Journal found when updating the line", journalId);
            throw "3 No corresponding Journal found when updating the line";
        }
        creditMemoRecord.selectLine({
            sublistId: sublistId,
            line: lineNumber
        });
        creditMemoRecord.setCurrentSublistValue({
            sublistId: sublistId,
            fieldId: 'apply',
            value: false
        });
        creditMemoRecord.commitLine({
            sublistId: sublistId
        });
        creditMemoRecord.save();
    }


    return {
        beforeLoad: beforeLoad,
        beforeSubmit: beforeSubmit,
        afterSubmit: afterSubmit
    }
});