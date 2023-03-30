/* eslint-disable max-len */
/**
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(['N/log', 'N/currentRecord', 'N/record', 'N/search', 'N/runtime'],
    /**
     * @param {log} log
     */
    (log, currentRecord, record, search, runtime) => {
        /**
         * Defines the function definition that is executed before record is loaded.
         * @param {Object} scriptContext
         * @param {Record} scriptContext.newRecord - New record
         * @param {string} scriptContext.type - Trigger type; use values from the context.UserEventType enum
         * @param {Form} scriptContext.form - Current form
         * @param {ServletRequest} scriptContext.request - HTTP request information sent from the browser for a client action only.
         * @since 2015.2
         */

        function translateRecType(recTypeCode) {
            var res = {
                originRec: '',
                trasformationRec: '',
                sublistJE: '',
                sublistSelf: ''
            };
            if (recTypeCode === 'VendBill') {
                res.originRec = record.Type.VENDOR_BILL;
                res.trasformationRec = record.Type.VENDOR_PAYMENT;
                res.sublistJE = 'apply';
            }
            if (recTypeCode === 'CustCred') {
                res.originRec = record.Type.CREDIT_MEMO;
                res.trasformationRec = record.Type.CASH_REFUND;
                res.sublistJE = 'apply';
                res.sublistSelf = 'credit';
            }
            if (recTypeCode === 'VendCred') {
                res.originRec = record.Type.VENDOR_CREDIT;
                res.sublistJE = 'apply';
                res.sublistSelf = 'apply';
            }
            if (recTypeCode === 'CustInvc') {
                res.originRec = record.Type.INVOICE;
                res.trasformationRec = record.Type.CUSTOMER_PAYMENT;
                res.sublistJE = 'credit';
            }
            return res;
        }
        // Saved Search for GL Impact
        function glImpactSearch(recordType) {
            /*
            var mySearch = search.load({
                id: 'customsearch_ccs_gl_imp_to_reverse'
            });
            */
            var transactionSearchObj = search.create({
                type: 'transaction',
                filters:
                [
                    // ['type', 'anyof', 'CustInvc', 'VendBill', 'VendCred', 'CustCred'],
                    ['type', 'anyof', recordType],
                    'AND',
                    ['custbody_ccs_gl_reversed', 'is', 'F'],
                    'AND',
                    ['account.internalid', 'noneof', '@NONE@']
                ],
                columns:
                [
                    search.createColumn({
                        name: 'tranid',
                        sort: search.Sort.ASC,
                        label: 'Document Number'
                    }),
                    search.createColumn({ name: 'trandate', label: 'Date' }),
                    search.createColumn({ name: 'account', label: 'Account' }),
                    search.createColumn({ name: 'entity', label: 'Name' }),
                    search.createColumn({ name: 'creditfxamount', label: 'Amount (Credit) (Foreign Currency)' }),
                    search.createColumn({ name: 'debitfxamount', label: 'Amount (Debit) (Foreign Currency)' })
                ]
            });
            var res = {
                tranidArr: [],
                accountArr: [],
                entityArr: [],
                creditamountArr: [],
                debitamountArr: []
            };
            log.debug({
                title: 'transactionSearchObj: ',
                details: transactionSearchObj
            });
            var searchResultCount = transactionSearchObj.runPaged().count;
            log.debug('transactionSearchObj result count', searchResultCount);
            transactionSearchObj.run().each(function(result) {
                res.tranidArr.push(result.getValue({ name: 'tranid' }));
                res.accountArr.push(result.getValue({ name: 'account' }));
                res.entityArr.push(result.getValue({ name: 'entity' }));
                res.creditamountArr.push(result.getValue({ name: 'creditfxamount' }));
                res.debitamountArr.push(result.getValue({ name: 'debitfxamount' }));
                // .run().each has a limit of 4,000 results
                return true;
            });
            return res;
        }
        /*
        search.createColumn({name: "tranid", label: "Document Number"}),
        search.createColumn({name: "trandate", label: "Date"}),
        search.createColumn({name: "account", label: "Account"}),
        search.createColumn({name: "creditamount", label: "Amount (Credit)"}),
        search.createColumn({name: "debitamount", label: "Amount (Debit)"}),
        search.createColumn({name: "entity", label: "Name"})
        */

        const beforeLoad = (scriptContext) => {

        };

        /**
         * Defines the function definition that is executed before record is submitted.
         * @param {Object} scriptContext
         * @param {Record} scriptContext.newRecord - New record
         * @param {Record} scriptContext.oldRecord - Old record
         * @param {string} scriptContext.type - Trigger type; use values from the context.UserEventType enum
         * @since 2015.2
         */
        const beforeSubmit = (scriptContext) => {

        };

        /**
         * Defines the function definition that is executed after record is submitted.
         * @param {Object} scriptContext
         * @param {Record} scriptContext.newRecord - New record
         * @param {Record} scriptContext.oldRecord - Old record
         * @param {string} scriptContext.type - Trigger type; use values from the context.UserEventType enum
         * @since 2015.2
         */
        const afterSubmit = (scriptContext) => {
            // Create condition: if the action is not creation nothing happens
            if (scriptContext.type !== scriptContext.UserEventType.CREATE) return;
            // List of discount:
            // const discount = ['-6', '-5'];
            // fruits.includes("Mango");
            // Select the invoice just created:
            let newInvoiceRecord = scriptContext.newRecord;
            let newInternalId = scriptContext.newRecord.id;
            // extract fields we need:
            let newInvoiceID = newInvoiceRecord.getValue({ fieldId: 'tranid' });
            let newInvoiceCustomer = newInvoiceRecord.getValue({ fieldId: 'entity' });
            // alert('Hai creato una Invoice che si chiama:' + newInvoiceID);
            log.debug({
                title: 'Hai creato una Invoice che si chiama:',
                details: newInvoiceID
            });
            log.debug({
                title: 'Hai creato una Invoice con internalId:',
                details: newInternalId
            });

            let scriptObj = runtime.getCurrentScript();
            log.debug('Script parameter: ' + scriptObj.getParameter({ name: 'custscript_recordtype' }));
            let recType = scriptObj.getParameter({ name: 'custscript_recordtype' });

            // Create GL Impact object:
            var glImp = glImpactSearch(recType);

            // Create Journal entry:

            let recJournalEntry = record.create({
                type: 'journalentry',
                isDynamic: true
            });
            recJournalEntry.setValue('subsidiary', newInvoiceRecord.getValue('subsidiary'));
            recJournalEntry.setValue('currency', newInvoiceRecord.getValue('currency'));
            recJournalEntry.setValue('trandate', newInvoiceRecord.getValue('trandate'));
            recJournalEntry.setValue('memo', 'Annullamento impatto contabile della fattura N° ' + newInvoiceID);
            recJournalEntry.setValue('externalid', newInternalId);

            for (var i = 0; i < glImp.tranidArr.length; i++) {
                if (glImp.tranidArr[i] === newInvoiceID && glImp.accountArr[i] !== '') {
                    // Set lines:
                    recJournalEntry.selectNewLine({
                        sublistId: 'line'
                    });
                    log.debug({
                        title: 'ACCOUNT:',
                        details: glImp.accountArr[i]
                    });
                    log.debug({
                        title: 'ENTITY:',
                        details: glImp.entityArr[i]
                    });
                    log.debug({
                        title: 'debit:',
                        details: glImp.debitamountArr[i]
                    });
                    log.debug({
                        title: 'credit:',
                        details: glImp.creditamountArr[i]
                    });

                    // Total:
                    recJournalEntry.setCurrentSublistValue({ sublistId: 'line', fieldId: 'account', value: glImp.accountArr[i] });
                    recJournalEntry.setCurrentSublistValue({ sublistId: 'line', fieldId: 'debit', value: (glImp.creditamountArr[i] ? glImp.creditamountArr[i] : 0) });
                    recJournalEntry.setCurrentSublistValue({ sublistId: 'line', fieldId: 'credit', value: (glImp.debitamountArr[i] ? glImp.debitamountArr[i] : 0) });
                    // Check the valid entity:
                    try {
                        recJournalEntry.setCurrentSublistValue({ sublistId: 'line', fieldId: 'entity', value: glImp.entityArr[i] });
                    } catch (e) {
                        log.debug({
                            title: 'Errore inserimento Entity:',
                            details: e.message
                        });
                        recJournalEntry.setCurrentSublistValue({ sublistId: 'line', fieldId: 'entity', value: '' });
                    }

                    recJournalEntry.commitLine({
                        sublistId: 'line'
                    });
                }
            } // END LOOP SAVED SEARCH

            // End Set Lines
            let recJournalEntryId = recJournalEntry.save({
                ignoreMandatoryFields: true
            });
            log.debug({
                title: 'recJournalEntryId:',
                details: recJournalEntryId
            });

            let originType = translateRecType(recType);

            log.debug({
                title: 'originType:',
                details: originType
            });

            if (recType === 'VendBill' || recType === 'CustInvc') {
                // ASSIGN PAYMENT:
                var customerpayment = record.transform({
                    fromType: originType.originRec,
                    fromId: scriptContext.newRecord.id, // Not tranid but InternalId
                    toType: originType.trasformationRec,
                    isDynamic: true
                }); // nlapiGetRecordId is used to get the Internal ID of the invoice record created. Transform record will be used to create a new CUSTOMER PAYMENT from the INVOICE record.
                /*
                    var linecount = customerpayment.getLineCount({
                        sublistId: 'apply'
                    }); // In the UI, this can be seen under the APPLY subtab > Invoices Sublist when creating a new CUSTOMER PAYMENT record.
                    for (var j = 0; j < linecount; j++) {
                        var refnum = customerpayment.getSublistValue({
                            sublistId: 'apply',
                            fieldId: 'refnum',
                            line: j
                        }); // refnum is the field ID of column field "REF NO.". In the UI, this can be seen under the APPLY subtab > Invoices Sublist > "REF NO." column field, when creating a new CUSTOMER PAYMENT record.
                        if (refnum === newInvoiceID) { // This will compare if the invoice that was saved can be seen on the list of INVOICES on the Customer Payment when the same Customer was selected.
                            log.debug({
                                title: 'refnum:',
                                details: refnum
                            });
                            customerpayment.selectLine({
                                sublistId: 'apply',
                                line: j
                            });
                            customerpayment.setCurrentSublistValue({
                                sublistId: 'apply',
                                fieldId: 'apply',
                                value: true
                            });
                            customerpayment.commitLine({
                                sublistId: 'apply'
                            });
                        }
                    }
                */
                // Find the Payment:
                var lineAp = customerpayment.findSublistLineWithValue({
                    sublistId: 'apply',
                    fieldId: 'doc',
                    value: newInternalId
                });

                if (lineAp !== -1) {
                    customerpayment.selectLine({
                        sublistId: 'apply',
                        line: lineAp
                    });

                    customerpayment.setCurrentSublistValue({
                        sublistId: 'apply',
                        fieldId: 'apply',
                        value: true
                    });

                    customerpayment.commitLine({
                        sublistId: 'apply'
                    });
                }

                // Join the JE:
                let lineJE = customerpayment.findSublistLineWithValue({
                    sublistId: originType.sublistJE,
                    fieldId: 'doc',
                    value: recJournalEntryId
                });

                if (lineJE !== -1) {
                    customerpayment.selectLine({
                        sublistId: originType.sublistJE,
                        line: lineJE
                    });

                    customerpayment.setCurrentSublistValue({
                        sublistId: originType.sublistJE,
                        fieldId: 'apply',
                        value: true
                    });

                    customerpayment.commitLine({
                        sublistId: originType.sublistJE
                    });
                }

                let cpId = customerpayment.save({
                    enableSourcing: true,
                    ignoreMandatoryFields: true
                });
            } // END IF RECtYPE

            // CREDIT MEMO:
            else if (recType === 'CustCred') {
                // originType
                let acceptPayment = record.create({
                    type: record.Type.CUSTOMER_PAYMENT,
                    isDynamic: true
                });
                acceptPayment.setValue({ fieldId: 'customer', value: newInvoiceCustomer });

                log.debug({
                    title: 'acceptPayment:',
                    details: acceptPayment
                });

                // Find the Payment:
                let lineCredit = acceptPayment.findSublistLineWithValue({
                    sublistId: originType.sublistSelf,
                    fieldId: 'doc',
                    value: newInternalId
                });

                if (lineCredit !== -1) {
                    acceptPayment.selectLine({
                        sublistId: originType.sublistSelf,
                        line: lineCredit
                    });

                    acceptPayment.setCurrentSublistValue({
                        sublistId: originType.sublistSelf,
                        fieldId: 'apply',
                        value: true
                    });

                    acceptPayment.commitLine({
                        sublistId: originType.sublistSelf
                    });
                }
                // Join the JE:
                let lineJE = acceptPayment.findSublistLineWithValue({
                    sublistId: originType.sublistJE,
                    fieldId: 'doc',
                    value: recJournalEntryId
                });

                if (lineJE !== -1) {
                    acceptPayment.selectLine({
                        sublistId: originType.sublistJE,
                        line: lineJE
                    });

                    acceptPayment.setCurrentSublistValue({
                        sublistId: originType.sublistJE,
                        fieldId: 'apply',
                        value: true
                    });

                    acceptPayment.commitLine({
                        sublistId: originType.sublistJE
                    });
                }

                let cpId = acceptPayment.save({
                    enableSourcing: true,
                    ignoreMandatoryFields: true
                });
                log.debug({
                    title: 'Payment ID:',
                    details: cpId
                });
            } // END CUSTCRED;
            // VENDOR CREDIT:
            else if (recType === 'VendCred') {
                // originType
                let acceptPayment = record.create({
                    type: record.Type.VENDOR_PAYMENT,
                    isDynamic: true
                });
                // entity
                acceptPayment.setValue({ fieldId: 'entity', value: newInvoiceCustomer });

                log.debug({
                    title: 'acceptPayment Vendor Credit:',
                    details: acceptPayment
                });

                // Find the Payment:
                let lineCredit = acceptPayment.findSublistLineWithValue({
                    sublistId: originType.sublistSelf,
                    fieldId: 'doc',
                    value: newInternalId
                });

                if (lineCredit !== -1) {
                    acceptPayment.selectLine({
                        sublistId: originType.sublistSelf,
                        line: lineCredit
                    });

                    acceptPayment.setCurrentSublistValue({
                        sublistId: originType.sublistSelf,
                        fieldId: 'apply',
                        value: true
                    });

                    acceptPayment.commitLine({
                        sublistId: originType.sublistSelf
                    });
                }
                // Join the JE:
                let lineJE = acceptPayment.findSublistLineWithValue({
                    sublistId: originType.sublistJE,
                    fieldId: 'doc',
                    value: recJournalEntryId
                });

                if (lineJE !== -1) {
                    acceptPayment.selectLine({
                        sublistId: originType.sublistJE,
                        line: lineJE
                    });

                    acceptPayment.setCurrentSublistValue({
                        sublistId: originType.sublistJE,
                        fieldId: 'apply',
                        value: true
                    });

                    acceptPayment.commitLine({
                        sublistId: originType.sublistJE
                    });
                }

                let cpId = acceptPayment.save({
                    enableSourcing: true,
                    ignoreMandatoryFields: true
                });
                log.debug({
                    title: 'Payment ID:',
                    details: cpId
                });
            } // END CUSTCRED;

            // ID record in real time
            log.debug({
                title: 'scriptContext.newRecord.id:',
                details: scriptContext.newRecord.id
            });
            // Set flag  [CCS] CANCELED GL IMPACT:
            try{
                let sameInvoice = record.load({
                    type: originType.originRec,
                    id: newInternalId,
                    isDynamic: true
                });
            }catch(e){
                log.error({
                    title: e.title,
                    details: e.message
                });
            }
            
            sameInvoice.setValue({ fieldId: 'custbody_ccs_gl_reversed', value: true });
            // sameInvoice.setValue({ fieldId: 'memo', value: 'Questa fattura è stata stornata dalla JE: ' + recJournalEntryId });

            sameInvoice.save({ ignoreMandatoryFields: true });
        };

        return {
            beforeLoad,
            beforeSubmit,
            afterSubmit
        };
    });
