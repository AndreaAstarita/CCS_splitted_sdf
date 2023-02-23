/**
 *@NApiVersion 2.0
 *@NScriptType ClientScript
 */
define(['./IL_esterometro_commons.js', 'N/ui/dialog', 'N/url', 'N/currentRecord', 'N/format', 'N/ui/message'], function (commonsEsterometroLib, dialog, urlModule, currentRecordModule, formatModule, message) {

    var IS_CONFIRMED = false;
    var lineSelected, transactionList;

    function pageInit(context) {

    }

    function saveRecord(context) {
        var recordForm = currentRecordModule.get();
        var subsidiaryForm = recordForm.getValue({
            fieldId: 'custpage_subsidiary_filter'
        });
        var configEsterometro = subsidiaryForm ? commonsEsterometroLib.getConfigurationEsterometroForSubsidiary(subsidiaryForm): false;
        var numLinesDeleteCount = recordForm.getLineCount({
            sublistId: 'custpage_transaction_to_delete'
        });
        var subsidiaryUrl = getParameterFromURL('subsidiary');
        var fileType = recordForm.getValue({
            fieldId: 'custpage_select_file_type'
        });
        console.log('transactionList ##'+transactionList+'##');
        if(!configEsterometro){
            message.create({
                title: "Unconfigured subsidiary:",
                message: "You need to choose a configured subsidiary",
                type: message.Type.ERROR,
                duration: 10000
            }).show();
        } else if (fileType != 'ANNULMENT' && subsidiaryForm != subsidiaryUrl) {
            message.create({
                title: "Wrong subsidiary:",
                message: "You need to press the Search Transactions button again.",
                type: message.Type.ERROR,
                duration: 10000
            }).show();
        }  else if (fileType == 'ANNULMENT' && numLinesDeleteCount <=0) {
            message.create({
                title: "Annulment:",
                message: "You need to add at least one line for the annulment.",
                type: message.Type.ERROR,
                duration: 10000
            }).show();
        }  else if (fileType == 'SUBSTITUTION' && transactionList) {
            if (transactionList) {
                recordForm.selectLine({
                    sublistId: transactionList,
                    line: lineSelected
                });
                var fileEsterometroId = recordForm.getCurrentSublistValue({
                    sublistId: transactionList,
                    fieldId: 'custpage_sublist_column_id_file',
                });
                var positionEsterometro = recordForm.getCurrentSublistValue({
                    sublistId: transactionList,
                    fieldId: 'custpage_sublist_column_position_file',
                });
                console.log('fileEsterometroId ##'+fileEsterometroId+'##');
                if (!fileEsterometroId || !positionEsterometro) {
                    message.create({
                        title: "Substitution Fields:",
                        message: "You need to compile the columns field \"FILE NAME\" and \"POSITION IN FILE\", for the transaction to replace.",
                        type: message.Type.ERROR,
                        duration: 10000
                    }).show();
                } else if (!IS_CONFIRMED) {
                        dialog.confirm({
                            title: 'Confirmation!',
                            message: '<p>Are you sure you want to proceed?<p>'
            
                    }).then(actionConfirm);
                }
            }
        } else if (!IS_CONFIRMED) {
            dialog.confirm({
                title: 'Confirmation!',
                message: '<p>Are you sure you want to proceed?<p>'

            }).then(actionConfirm);
        }
        return IS_CONFIRMED;
    }

    function actionConfirm(result) {
        IS_CONFIRMED = result;
        if (result) {
            document.getElementById('submitter').click();
        }
    }

    function fetchSearchResultClient() {
        var recordForm = currentRecordModule.get();
        var subsidiary = recordForm.getValue({
            fieldId: 'custpage_subsidiary_filter'
        });
        var dateFrom = recordForm.getValue({
            fieldId: 'custpage_date_from_filter'
        });
        if (dateFrom) {
            dateFrom = formatModule.format({
                value: dateFrom,
                type: formatModule.Type.DATE
            });
        }
        var dateTo = recordForm.getValue({
            fieldId: 'custpage_date_to_filter'
        });

        if (dateTo) {
            dateTo = formatModule.format({
                value: dateTo,
                type: formatModule.Type.DATE
            });
        }
        var fileType = recordForm.getValue({
            fieldId: 'custpage_select_file_type'
        });
        if (!subsidiary || !dateFrom || !dateTo) {
                message.create({
                    title: "Mandatory Filters:",
                    message: "You need to compile all fields: Subsidiary, Date From and Date To.",
                    type: message.Type.ERROR,
                    duration: 10000
                }).show();
        } else {
            document.location = urlModule.resolveScript({
                scriptId: 'customscript_il_esterometro_selection_sl',
                deploymentId: 'customdeploy_il_esterometro_selection_sl',
                params: {
                    subsidiary: subsidiary,
                    dateFrom: dateFrom,
                    dateTo: dateTo,
                    fileType: fileType
                }
            });
        }
    }

    function getParameterFromURL(param) {
        var query = window.location.search.substring(1);
        var vars = query.split("&");
        for (var i = 0; i < vars.length; i++) {
            var pair = vars[i].split("=");
            if (pair[0] == param) {
                return decodeURIComponent(pair[1]);
            }
        }
        return (false);
    }

    function fieldChanged(context) {
        var currentRecord = context.currentRecord;
        var sublistName = context.sublistId;
        var sublistFieldName = context.fieldId;
        var line = context.line;
        var fileType = currentRecord.getValue({
            fieldId: 'custpage_select_file_type'
        });
        var fieldName = sublistFieldName;
        if(fieldName == 'custpage_select_file_type'){
            var subsidiary = currentRecord.getValue({
                fieldId: 'custpage_subsidiary_filter'
            });
            //nlapiChangeCall({'subsidiary':subsidiary, 'fileType': fileType });
            setWindowChanged(window,false)
            window.onbeforeunload=null;
            document.location = urlModule.resolveScript({
                scriptId: 'customscript_il_esterometro_selection_sl',
                deploymentId: 'customdeploy_il_esterometro_selection_sl',
                params: {
                    subsidiary: subsidiary,
                    fileType: fileType
                }
            });
        }

        if(sublistFieldName === 'custpage_sublist_column_select'){
            lineSelected = null;
            transactionList = null;
        }

        if (sublistName) {
            var value = currentRecord.getCurrentSublistValue({
                sublistId: sublistName,
                fieldId: sublistFieldName
            });
            if (value && (sublistName === 'custpage_transaction_to_select_sublist_invoice' || sublistName === 'custpage_transaction_to_select_sublist_creditmemo' ||
                    sublistName === 'custpage_transaction_to_select_sublist_vendorbill' || sublistName === 'custpage_transaction_to_select_sublist_vendorcredit') &&
                sublistFieldName === 'custpage_sublist_column_select' &&
                (fileType == 'SUBSTITUTION')) {
                unmarkAllLines();
                currentRecord.selectLine({
                    sublistId: sublistName,
                    line: line
                });
                lineSelected = line;
                transactionList = sublistName;
                currentRecord.setCurrentSublistValue({
                    sublistId: sublistName,
                    fieldId: 'custpage_sublist_column_select',
                    value: true,
                    ignoreFieldChange: true
                });
                currentRecord.commitLine({
                    sublistId: sublistName
                })
            }
        }
    }

    function unmarkAllLines() {
        custpage_transaction_to_select_sublist_invoiceMarkAll(false);
        custpage_transaction_to_select_sublist_creditmemoMarkAll(false);
        custpage_transaction_to_select_sublist_vendorbillMarkAll(false);
        custpage_transaction_to_select_sublist_vendorcreditMarkAll(false);
    }

    return {
        pageInit: pageInit,
        saveRecord: saveRecord,
        fetchSearchResultClient: fetchSearchResultClient,
        fieldChanged: fieldChanged
    }
});