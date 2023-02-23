    /**
     *@NApiVersion 2.0
     *@NScriptType Suitelet
     */
    define(['./IL_esterometro_commons.js', 'N/ui/serverWidget', 'N/search', 'N/record', 'N/redirect', 'N/task', 'N/file', 'N/format', 'N/ui/message', 'N/runtime'],
        function (commonsEsterometroLib, serverWidget, searchModule, recordModule, redirectModule, taskModule, fileModule, formatModule, message, runtimeModule) {
            var TRANSACTIONS_TYPE = [{
                    title: 'Invoice',
                    recordType: 'invoice'
                },
                {
                    title: 'Credit Memo',
                    recordType: 'creditmemo'
                },
                {
                    title: 'Vendor Bill',
                    recordType: 'vendorbill'
                },
                {
                    title: 'Vendor Credit',
                    recordType: 'vendorcredit'
                }
            ];
            var scriptObj = runtimeModule.getCurrentScript();
            var SAVED_SEARCH_TO_SELECTION = scriptObj.getParameter({
                name: 'custscript_il_esterometro_search_suitele'
            });
            var SAVED_SEARCH_TO_SELECTION_PROCESSED = scriptObj.getParameter({
                name: 'custscript_il_esterometro_search_all_sui'
            });

            function onRequest(context) {
                var oneWorld = runtimeModule.isFeatureInEffect({
                    feature: "SUBSIDIARIES"
                });
                if (context.request.method == 'GET') {
                    var subsidiary = context.request.parameters.subsidiary;
                    var dateFrom = context.request.parameters.dateFrom;
                    var dateTo = context.request.parameters.dateTo;
                    var fileType = context.request.parameters.fileType;
                    var payloadRecall = {};
                    payloadRecall.subsidiary = subsidiary;
                    payloadRecall.dateFrom = dateFrom;
                    payloadRecall.dateTo = dateTo;
                    payloadRecall.fileType = fileType;
                    var configEsterometro = subsidiary ? commonsEsterometroLib.getConfigurationEsterometroForSubsidiary(subsidiary) : true;
                    log.debug('configEsterometro', configEsterometro)
                    log.debug('context.request.parameters', context.request.parameters)
                    log.debug('payloadRecall', payloadRecall);
                    var form = generateForm(context, payloadRecall, oneWorld);
                    if (subsidiary && dateFrom && dateTo && fileType == 'SUBSTITUTION') {
                        form.addPageInitMessage({
                            type: message.Type.INFORMATION,
                            title: "Esterometro Substitution:",
                            message: "You can select only one transaction.",
                            duration: 10000
                        })
                    }
                    if (!SAVED_SEARCH_TO_SELECTION || !SAVED_SEARCH_TO_SELECTION_PROCESSED) {
                        form.addPageInitMessage({
                            type: message.Type.ERROR,
                            title: "You Need Config the Saved Search:",
                            message: "You need to choose a saved search of selection for the following script: [IL] Esterometro Selection Suitelet",
                            duration: 10000
                        });
                        form.removeButton('submitter');
                        form.removeButton('custpage_buttom_search_tx');
                    } else if (!configEsterometro) {
                        form.addPageInitMessage({
                            type: message.Type.ERROR,
                            title: "Unconfigured subsidiary:",
                            message: "You need to choose a configured subsidiary",
                            duration: 10000
                        })
                        if (fileType != 'ANNULMENT') {
                            form.removeButton('submitter');
                        }
                    } else {
                        var statusTask = commonsEsterometroLib.getMapReduceStatus(taskModule, configEsterometro.custrecord_il_config_estero_semaphore);
                        log.debug('statusTask', statusTask)
                        if (statusTask == taskModule.TaskStatus.PENDING || statusTask == taskModule.TaskStatus.PROCESSING) {
                            form.addPageInitMessage({
                                type: message.Type.INFORMATION,
                                title: "Esterometro in process:",
                                message: "At this moment an esterometer for this subsidiary is proceeding",
                                duration: 10000
                            });
                            if (fileType != 'ANNULMENT') {
                                form.removeButton('submitter');
                            }
                        }
                    }
                    context.response.writePage(form);
                } else {
                    var request = context.request;
                    log.debug('POST request', request)
                    var transactionsSelected = getTransactionsSelected(request);
                    log.debug('POST transactionsSelected', transactionsSelected)
                    var subsidiaryId = request.parameters.custpage_subsidiary_filter;
                    var dateFrom = request.parameters.custpage_date_from_filter;
                    var dateTo = request.parameters.custpage_date_to_filter;
                    var fileType = request.parameters.custpage_select_file_type;
                    var transactionsList = transactionsSelected['O2C'].concat(transactionsSelected['P2P']);
                    var configEsterometro = commonsEsterometroLib.getConfigurationEsterometroForSubsidiary(subsidiaryId);
                    log.debug('configEsterometro post', configEsterometro)
                    log.debug('transactionsList', transactionsList)
                    var form = generateForm(context, {
                        subsidiary: subsidiaryId,
                        dateFrom: dateFrom,
                        dateTo: dateTo,
                        fileType: fileType
                    }, oneWorld);
                    if (!configEsterometro) {
                        form.addPageInitMessage({
                            type: message.Type.ERROR,
                            title: "Unconfigured subsidiary:",
                            message: "You need to choose a configured subsidiary",
                            duration: 10000
                        });
                        if (fileType != 'ANNULMENT') {
                            form.removeButton('submitter');
                        }
                        form.removeButton('custpage_buttom_search_tx');
                        context.response.writePage(form);
                    } else if (transactionsList.length == 0 && fileType != 'ANNULMENT') {
                        form.addPageInitMessage({
                            type: message.Type.ERROR,
                            title: "No transaction selected:",
                            message: "You need to select at least one transaction",
                            duration: 10000
                        });
                        context.response.writePage(form);
                    } else {
                        var payloadCreation = {
                            transactions: transactionsSelected,
                            subsidiaryId: subsidiaryId,
                            dateFrom: dateFrom,
                            dateTo: dateTo,
                            fileType: fileType
                        };
                        log.debug('payloadCreation', payloadCreation)
                        var esterometroId = creationEsterometoInstance(payloadCreation, configEsterometro);
                        commonsEsterometroLib.triggerGeneratorXML(taskModule, esterometroId, configEsterometro);
                        redirectModule.toRecord({
                            type: 'customrecord_il_esterometro',
                            id: esterometroId
                        });
                    }
                }
            }

            function generateForm(context, payloadRecall, oneWorld) {
                log.debug('payloadRecall generate form', payloadRecall);
                var form = createForm(context, payloadRecall, oneWorld);
                form.updateDefaultValues({
                    custpage_subsidiary_filter: oneWorld ? payloadRecall.subsidiary : 1,
                    custpage_date_from_filter: payloadRecall.dateFrom,
                    custpage_date_to_filter: payloadRecall.dateTo,
                    custpage_select_file_type: payloadRecall.fileType
                });
                try {
                    form.clientScriptModulePath = "/SuiteBundles/Bundle 38750/[IL] Esterometro/IL_esterometro_client.js"
                } catch (error) {
                    try {
                        form.clientScriptModulePath = "/SuiteScripts/[IL] Esterometro/IL_esterometro_client.js"
                    } catch (error) {
                        form.clientScriptModulePath = "/SuiteBundles/Bundle 38749/[IL] Esterometro/IL_esterometro_client.js"
                    }
                }
                return form;
            }

            function createForm(context, payloadRecall, oneWorld) {
                var form = serverWidget.createForm({
                    title: '[IL] Esterometro'
                });
                var subsidaryFieldGroup = form.addFieldGroup({
                    id: 'fieldgroup_subsidiary',
                    label: 'Subsidiary'
                });
                var subsidiaryFilterField = form.addField({
                    id: 'custpage_subsidiary_filter',
                    type: serverWidget.FieldType.SELECT,
                    label: 'Subsidiary',
                    source: 'subsidiary',
                    container: 'fieldgroup_subsidiary',
                });
                var fileTypeFieldGroup = form.addFieldGroup({
                    id: 'fieldgroup_filetype',
                    label: 'Type of file'
                });
                var selectField = form.addField({
                    id: 'custpage_select_file_type',
                    type: serverWidget.FieldType.SELECT,
                    label: 'Type',
                    container: 'fieldgroup_filetype',
                });
                selectField.addSelectOption({
                    value: 'STANDARD',
                    text: 'Standard'
                });
                selectField.addSelectOption({
                    value: 'SUBSTITUTION',
                    text: 'Substitution'
                });
                selectField.addSelectOption({
                    value: 'ANNULMENT',
                    text: 'Voiding'
                });
                if (!oneWorld) {
                    subsidiaryFilterField.updateDisplayType({
                        displayType: serverWidget.FieldDisplayType.DISABLED
                    });
                }
                subsidiaryFilterField.isMandatory = true;
                if (payloadRecall.fileType != 'ANNULMENT') {
                    var datesFieldGroup = form.addFieldGroup({
                        id: 'fieldgroup_dates',
                        label: 'Dates'
                    });
                    var dateFromFilterField = form.addField({
                        id: 'custpage_date_from_filter',
                        type: serverWidget.FieldType.DATE,
                        label: 'Date From',
                        container: 'fieldgroup_dates'
                    });
                    dateFromFilterField.isMandatory = true;
                    var dateToFilterField = form.addField({
                        id: 'custpage_date_to_filter',
                        type: serverWidget.FieldType.DATE,
                        label: 'Date To',
                        container: 'fieldgroup_dates'
                    });
                    dateToFilterField.isMandatory = true;
                    TRANSACTIONS_TYPE.forEach(function (transactionType) {
                        log.debug('tx type list creation', transactionType)
                        createListToSelect(form, transactionType.title, payloadRecall, transactionType.recordType, oneWorld);
                    })
                    var buttomSearchTransactions = form.addButton({
                        id: 'custpage_buttom_search_tx',
                        label: 'Search Transactions',
                        functionName: 'fetchSearchResultClient()'
                    });
                } else {
                    var sublistName = 'custpage_transaction_to_delete';
                    var transactionToDeleteSublist = form.addSublist({
                        id: sublistName,
                        type: serverWidget.SublistType.EDITOR,
                        label: 'Trasactions for delete'
                    });
                    transactionToDeleteSublist.addField({
                        id: 'custpage_sublist_column_file_delete',
                        type: serverWidget.FieldType.TEXT,
                        label: 'Prot. Ag. Entrate'
                    });
                    transactionToDeleteSublist.addField({
                        id: 'custpage_sublist_column_position_delete',
                        type: serverWidget.FieldType.INTEGER,
                        label: 'Position in file'
                    });
                }
                var buttomGenerateEsterometro = form.addSubmitButton({
                    id: 'custpage_buttom_generate_esterometro',
                    label: 'Generate Esterometro'
                });
                return form;
            }

            function createListToSelect(form, title, payloadRecall, type, oneWorld) {
                var sublistName = 'custpage_transaction_to_select_sublist_' + type;
                var transactionToSelectSublist = form.addSublist({
                    id: sublistName,
                    type: serverWidget.SublistType.LIST,
                    label: title
                });
                if (payloadRecall.fileType == 'STANDARD') {
                    transactionToSelectSublist.addMarkAllButtons();
                }
                transactionToSelectSublist.addField({
                    id: 'custpage_sublist_column_select',
                    type: serverWidget.FieldType.CHECKBOX,
                    label: 'Select'
                });
                transactionToSelectSublist.addField({
                    id: 'custpage_sublist_column_internalid',
                    type: serverWidget.FieldType.TEXT,
                    label: 'Internal Id'
                });
                transactionToSelectSublist.addField({
                    id: 'custpage_sublist_column_tx_type',
                    type: serverWidget.FieldType.TEXT,
                    label: 'Transaction Type'
                });
                transactionToSelectSublist.addField({
                    id: 'custpage_sublist_column_date',
                    type: serverWidget.FieldType.DATE,
                    label: 'Date'
                });
                transactionToSelectSublist.addField({
                    id: 'custpage_sublist_column_tranid',
                    type: serverWidget.FieldType.TEXT,
                    label: 'Document Number'
                });
                transactionToSelectSublist.addField({
                    id: 'custpage_sublist_column_il_reference_date',
                    type: serverWidget.FieldType.DATE,
                    label: '[IL] Reference Date'
                });
                transactionToSelectSublist.addField({
                    id: 'custpage_sublist_column_il_reference_number',
                    type: serverWidget.FieldType.TEXT,
                    label: '[IL] Reference Number'
                });
                transactionToSelectSublist.addField({
                    id: 'custpage_sublist_column_name',
                    type: serverWidget.FieldType.TEXT,
                    label: 'Name'
                });
                transactionToSelectSublist.addField({
                    id: 'custpage_sublist_column_amount',
                    type: serverWidget.FieldType.CURRENCY,
                    label: 'Amount',
                    align: serverWidget.LayoutJustification.LEFT
                });
                var columnFile = transactionToSelectSublist.addField({
                    id: 'custpage_sublist_column_id_file',
                    type: serverWidget.FieldType.TEXT,
                    label: 'Prot. Ag. Entrate'
                });
                var columnPosition = transactionToSelectSublist.addField({
                    id: 'custpage_sublist_column_position_file',
                    type: serverWidget.FieldType.INTEGER,
                    label: 'Position in file'
                });
                if (payloadRecall.fileType == 'SUBSTITUTION') {
                    columnFile.updateDisplayType({
                        displayType: serverWidget.FieldDisplayType.ENTRY
                    });
                    columnPosition.updateDisplayType({
                        displayType: serverWidget.FieldDisplayType.ENTRY
                    });
                } else {
                    columnFile.updateDisplayType({
                        displayType: serverWidget.FieldDisplayType.HIDDEN
                    });
                    columnPosition.updateDisplayType({
                        displayType: serverWidget.FieldDisplayType.HIDDEN
                    });
                }
                payloadRecall.recordType = type
                payloadRecall.oneWorld = oneWorld
                if (payloadRecall.subsidiary) {
                    var addResults = fetchSearchResult(payloadRecall);
                    // Set data returned to columns
                    var j = 0;
                    addResults.forEach(function (result) {
                        transactionToSelectSublist.setSublistValue({
                            id: 'custpage_sublist_column_internalid',
                            line: j,
                            value: result.internalId
                        });
                        transactionToSelectSublist.setSublistValue({
                            id: 'custpage_sublist_column_tx_type',
                            line: j,
                            value: result.transactionType
                        });
                        transactionToSelectSublist.setSublistValue({
                            id: 'custpage_sublist_column_date',
                            line: j,
                            value: result.date
                        });
                        transactionToSelectSublist.setSublistValue({
                            id: 'custpage_sublist_column_tranid',
                            line: j,
                            value: result.docNumber
                        });
                        if (result.ilRefenceDate) {
                            transactionToSelectSublist.setSublistValue({
                                id: 'custpage_sublist_column_il_reference_date',
                                line: j,
                                value: result.ilRefenceDate
                            });
                        }
                        transactionToSelectSublist.setSublistValue({
                            id: 'custpage_sublist_column_il_reference_number',
                            line: j,
                            value: result.ilReferenceNumber
                        });
                        transactionToSelectSublist.setSublistValue({
                            id: 'custpage_sublist_column_name',
                            line: j,
                            value: result.entityName
                        });
                        transactionToSelectSublist.setSublistValue({
                            id: 'custpage_sublist_column_amount',
                            line: j,
                            value: result.amount
                        });
                        j++
                    });
                }
                form.getSublist(sublistName).getField('custpage_sublist_column_internalid').updateDisplayType({
                    displayType: 'hidden'
                });
                return sublistName;
            }

            function fetchSearchResult(payload) {
                var resultsList = [];
                if (payload.dateFrom && payload.dateTo && typeof payload.dateFrom != "undefined" && typeof payload.dateTo != "undefined") {
                    var searchid = payload.fileType == 'STANDARD' ? SAVED_SEARCH_TO_SELECTION : SAVED_SEARCH_TO_SELECTION_PROCESSED;
                    var baseSearch = commonsEsterometroLib.loadBaseSavedSearch(searchid);
                    newFilterExpression = baseSearch.filterExpression || [];
                    if (payload.recordType) {
                        newFilterExpression.push("AND");
                        newFilterExpression.push(["recordtype", searchModule.Operator.IS, payload.recordType]);
                    }
                    if (payload.subsidiary && payload.oneWorld) {
                        newFilterExpression.push("AND");
                        newFilterExpression.push(["subsidiary", searchModule.Operator.IS, payload.subsidiary]);
                    }
                    if (payload.dateFrom) {
                        newFilterExpression.push("AND");
                        newFilterExpression.push(["trandate", searchModule.Operator.ONORAFTER, payload.dateFrom]);
                    }
                    if (payload.dateTo) {
                        newFilterExpression.push("AND");
                        newFilterExpression.push(["trandate", searchModule.Operator.ONORBEFORE, payload.dateTo]);
                    }
                    baseSearch.filterExpression = newFilterExpression;
                    resultsList = commonsEsterometroLib.get4000Results(baseSearch, getResultsFromSavedSearch);
                }
                return resultsList;
            }

            var getResultsFromSavedSearch = function (el, columnResult, labelColums) {
                return {
                    internalId: el.getValue(columnResult[labelColums["internalid"]]),
                    transactionType: el.getText(columnResult[labelColums["type"]]),
                    date: el.getValue(columnResult[labelColums["date"]]),
                    docNumber: el.getValue(columnResult[labelColums["documentNumber"]]) || '- None -',
                    entityName: el.getText(columnResult[labelColums["name"]]),
                    amount: el.getValue(columnResult[labelColums["amount"]]),
                    ilRefenceDate: el.getValue(columnResult[labelColums["ilRefenceDate"]]),
                    ilReferenceNumber: el.getValue(columnResult[labelColums["ilReferenceNumber"]]) || '- None -'
                };
            };

            function getTransactionsSelected(request) {
                var trasanctionsSelected = {
                    "O2C": [],
                    "P2P": [],
                    "substitutionObj": {},
                    "annulment": []
                };
                var prefix = 'custpage_transaction_to_select_sublist_'
                TRANSACTIONS_TYPE.forEach(function (transactionType) {
                    var elementType = prefix + transactionType.recordType
                    var sublistCount = request.getLineCount({
                        group: elementType
                    });
                    var clycle = transactionType.recordType == 'invoice' || transactionType.recordType == 'creditmemo' ? 'O2C' : 'P2P';
                    for (var i = 0; i < sublistCount; i++) {
                        var isElementSelected = request.getSublistValue({
                            group: elementType,
                            name: 'custpage_sublist_column_select',
                            line: i
                        });
                        //log.debug('isElementSelected', isElementSelected)
                        if (isElementSelected == 'T' || isElementSelected == true) {
                            var internalId = request.getSublistValue({
                                group: elementType,
                                name: 'custpage_sublist_column_internalid',
                                line: i
                            });
                            var fileEsterometroId = request.getSublistValue({
                                group: elementType,
                                name: 'custpage_sublist_column_id_file',
                                line: i
                            });
                            var positionFileEsterometroId = request.getSublistValue({
                                group: elementType,
                                name: 'custpage_sublist_column_position_file',
                                line: i
                            });
                            trasanctionsSelected[clycle].push(internalId);
                            if (fileEsterometroId || positionFileEsterometroId) {
                                trasanctionsSelected.substitutionObj[internalId] = {
                                    file: fileEsterometroId,
                                    position: positionFileEsterometroId
                                }
                            }
                        }
                    }
                });
                var sublistToDeleteCount = request.getLineCount({
                    group: 'custpage_transaction_to_delete'
                });
                for (var i = 0; i < sublistToDeleteCount; i++) {
                    var fileDelete = request.getSublistValue({
                        group: 'custpage_transaction_to_delete',
                        name: 'custpage_sublist_column_file_delete',
                        line: i
                    });
                    var positionDelete = request.getSublistValue({
                        group: 'custpage_transaction_to_delete',
                        name: 'custpage_sublist_column_position_delete',
                        line: i
                    });
                    trasanctionsSelected.annulment.push({
                        fileDelete: fileDelete,
                        positionDelete: positionDelete
                    })
                }
                return trasanctionsSelected;
            }

            function creationEsterometoInstance(payload, configEsterometro) {
                var esterometroRecord = recordModule.create({
                    type: 'customrecord_il_esterometro'
                });
                log.debug('payload.fileType', payload.fileType)
                var substitutionCheckBox = payload.fileType == 'SUBSTITUTION' ? true : false;
                var annulmentCheckBox = payload.fileType == 'ANNULMENT' ? true : false;
                var jsonFile = payload.transactions;
                esterometroRecord.setValue({
                    fieldId: 'custrecord_il_esterometro_status',
                    value: 'In process'
                });
                esterometroRecord.setValue({
                    fieldId: 'custrecord_il_esterometro_substitution',
                    value: substitutionCheckBox
                });
                esterometroRecord.setValue({
                    fieldId: 'custrecord_il_esterometro_annulment',
                    value: annulmentCheckBox
                });
                esterometroRecord.setValue({
                    fieldId: 'custrecord_il_esterometro_subsidiary',
                    value: payload.subsidiaryId
                });
                esterometroRecord.setValue({
                    fieldId: 'custrecord_il_esterometro_date_from',
                    value: parseStringToDate(payload.dateFrom)
                });
                esterometroRecord.setValue({
                    fieldId: 'custrecord_il_esterometro_date_to',
                    value: parseStringToDate(payload.dateTo)
                });                    
                var transactionsDelete = jsonFile['annulment'];
                if (annulmentCheckBox) {
                    for (i = 0; i < transactionsDelete.length; i++) {
                        esterometroRecord.insertLine({
                            sublistId: 'recmachcustrecord_il_esterometro_line',
                            line: i,
                        });
                        esterometroRecord.setSublistValue({
                            sublistId: 'recmachcustrecord_il_esterometro_line',
                            fieldId: 'custrecord_il_esterometro_line_posi',
                            line: i,
                            value: transactionsDelete[i].positionDelete ? transactionsDelete[i].positionDelete : ""
                        });
                        esterometroRecord.setSublistValue({
                            sublistId: 'recmachcustrecord_il_esterometro_line',
                            fieldId: 'custrecord_il_esterometro_line_file',
                            line: i,
                            value: transactionsDelete[i].fileDelete
                        });
                        jsonFile['annulment'][i].line = i
                    }
                } else {
                    var transactions = jsonFile['O2C'].concat(jsonFile['P2P']);
                    var txLines = {};
                    for (i = 0; i < transactions.length; i++) {
                        var transactionId = transactions[i]
                        esterometroRecord.insertLine({
                            sublistId: 'recmachcustrecord_il_esterometro_line',
                            line: i,
                        });
                        esterometroRecord.setSublistValue({
                            sublistId: 'recmachcustrecord_il_esterometro_line',
                            fieldId: 'custrecord_il_esterometro_line_tx',
                            line: i,
                            value: transactionId
                        });
                        if (jsonFile.substitutionObj[transactionId] && typeof jsonFile.substitutionObj[transactionId] != "undefined") {
                            esterometroRecord.setSublistValue({
                                sublistId: 'recmachcustrecord_il_esterometro_line',
                                fieldId: 'custrecord_il_esterometro_line_posi',
                                line: i,
                                value: jsonFile.substitutionObj[transactionId].position
                            });
                            esterometroRecord.setSublistValue({
                                sublistId: 'recmachcustrecord_il_esterometro_line',
                                fieldId: 'custrecord_il_esterometro_line_file',
                                line: i,
                                value: jsonFile.substitutionObj[transactionId].file
                            });
                        }
                        txLines[transactions[i]] = i;
                        jsonFile["txLines"] = txLines;
                    }
                }

                var fileObj = fileModule.create({
                    name: 'esterometro_tech_file_' + Date.now() + '.txt',
                    fileType: fileModule.Type.PLAINTEXT,
                    contents: JSON.stringify(jsonFile)
                });
                fileObj.folder = +configEsterometro.custrecord_il_config_estero_folderid;
                var fileId = fileObj.save();
                esterometroRecord.setValue({
                    fieldId: 'custrecord_il_esterometro_tech_json',
                    value: fileId
                });
                return esterometroRecord.save();
            }

            function parseStringToDate(initialFormattedDateString) {
                if (initialFormattedDateString) {
                    var parsedDateStringAsRawDateObject = formatModule.parse({
                        value: initialFormattedDateString,
                        type: formatModule.Type.DATE
                    });
                    return parsedDateStringAsRawDateObject;
                }
                return null;
            }

            return {
                onRequest: onRequest
            }
        });