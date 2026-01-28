    /**
     *@NApiVersion 2.0
     *@NScriptType Suitelet
     */
    define(['N/ui/serverWidget', 'N/search', 'N/record', 'N/redirect', 'N/task', 'N/file', 'N/format', 'N/ui/message', 'N/runtime'],
        function (serverWidget, searchModule, recordModule, redirectModule, taskModule, fileModule, formatModule, message, runtimeModule) {
            var LABEL_TITLE_SUI = '[IL] Generazione e Invio PDF',
            LABEL_PROCESS_TO = 'Processo',
            LABEL_SELECT_GENERATION_PDF = 'Generazione PDF',
            LABEL_SELECT_GENERATION_AND_SEND_PDF = 'Generazione e Invio PDF',
            LABEL_FILTERS = 'Filtri',
            LABEL_SUBSIDIARY = 'Filiale',
            LABEL_YEAR = 'Anno',
            LABEL_SEARCH_CU_BUTTON = 'Ricercare CUs',
            LABEL_REFRESH_CU_BUTTON = 'Aggiorna',
            LABEL_TABLE_TITLE = 'File delle dichiarazioni',
            LABEL_DECLARATION = 'Dichiarazione Record',
            LABEL_PDF_STATUS = 'Stato',
            LABEL_SEARCH_STATUS = 'Ricerca Stati per Percipienti',
            LABEL_SEARCH_STATUS_URL = 'Stato per Percipiente',
            LABEL_DOWNLOAD_FOLDER_CU = 'Scarica la cartella delle CU';
            function onRequest(context) {
                var oneWorld = runtimeModule.isFeatureInEffect({
                    feature: "SUBSIDIARIES"
                });
                if (context.request.method == 'GET') {
                    var subsidiary = context.request.parameters.subsidiary;
                    var year = context.request.parameters.year;
                    var payloadRecall = {};
                    payloadRecall.subsidiary = subsidiary;
                    payloadRecall.year = year;
                    payloadRecall.oneWorld = oneWorld;
                    log.debug('payloadrecall', payloadRecall)
                    var form = generateForm(context, payloadRecall);
                    context.response.writePage(form);
                } else {
                    var request = context.request;
                    log.debug('POST request', request)
                    log.debug('POST request parameters', request.parameters)
                    var declarationRecords = getGetDeclarationsCU(request);
                    log.debug('POST cuRecords', declarationRecords);
                    setDecalarationCUInProccess(declarationRecords);
                    var subsidiary = request.parameters.custpage_subsidiary_filter;
                    var year = request.parameters.custpage_year_filter;
                    var proccessType = request.parameters.custpage_process_filter;
                    var proccessJSON = {};
                    proccessJSON.type = proccessType;
                    proccessJSON.declarationRecords = declarationRecords;
                    proccessJSON.year = year;
                    proccessJSON.subsidiary = subsidiary;
                    log.debug('POST proccessJSON', proccessJSON);
                    var taskId = runProccess(proccessJSON)
                    var form = generateForm(context, {
                        subsidiary: subsidiary,
                        year: year,
                        oneWorld: oneWorld
                    });
                    context.response.writePage(form);
              
                }
            }

            function generateForm(context, payloadRecall) {
                var form = createForm(context, payloadRecall);
                form.updateDefaultValues({
                    custpage_subsidiary_filter: payloadRecall.oneWorld ? payloadRecall.subsidiary : 1,
                    custpage_year_filter: payloadRecall.year,
                });
                try {    
                    form.clientScriptModulePath = "/SuiteBundles/Bundle 38749/IL_management_pdf_CU_cli.js"
                } catch (error) {
                    form.clientScriptModulePath = "/SuiteBundles/Bundle 38750/IL_management_pdf_CU_cli.js"
                }
                return form;
            }

            function createForm(context, payloadRecall) {
                var IN_PROCCESS = 6;
                var FULL_GENERATED = 3;
                var PARTIAL_GENERATED_AND_SENT = 4;
                var FULL_GENERATED_AND_SENT = 5;
                var form = serverWidget.createForm({
                    title: LABEL_TITLE_SUI
                });
                var processFieldGroup = form.addFieldGroup({
                    id : 'fieldgroup_type_proccess',
                    label : LABEL_PROCESS_TO
                });
                var processField = form.addField({
                    id: 'custpage_process_filter',
                    label: LABEL_PROCESS_TO,
                    type: serverWidget.FieldType.SELECT,
                    container: 'fieldgroup_type_proccess'
                });
                processField.isMandatory = true;
                processField.addSelectOption({
					value: 'GENERATE_PDF',
					text: LABEL_SELECT_GENERATION_PDF
                });
                processField.addSelectOption({
					value: 'GENERATE_AND_SEND_PDF',
					text: LABEL_SELECT_GENERATION_AND_SEND_PDF
                });
                var subsidaryFieldGroup = form.addFieldGroup({
                    id : 'fieldgroup_subsidiary',
                    label : LABEL_FILTERS 
                });
                var subsidiaryFilterField = form.addField({
                    id: 'custpage_subsidiary_filter',
                    type: serverWidget.FieldType.SELECT,
                    label: LABEL_SUBSIDIARY,
                    source: 'subsidiary',
                    container: 'fieldgroup_subsidiary',
                });
                if (!payloadRecall.oneWorld) {
                    subsidiaryFilterField.updateDisplayType({
                        displayType: serverWidget.FieldDisplayType.DISABLED
                    });
                }
                subsidiaryFilterField.isMandatory = true;
                var yearFilterField = form.addField({
                    id: 'custpage_year_filter',
                    label: LABEL_YEAR,
                    type: serverWidget.FieldType.SELECT,
                    container: 'fieldgroup_subsidiary',
                });
                yearFilterField.isMandatory = true;
                var yearList = getYearFilter()
                yearFilterField.addSelectOption({
					value: '',
					text: ''
				})
                for (var i = 0; i < yearList.length; i++){
                    var year = yearList[i];
                    yearFilterField.addSelectOption({
                        value : year,
                        text : year
                    });
                }
                yearFilterField.defaultValue =  yearList[yearList.length-1];
                createList(form, payloadRecall);
                var sublistDeclaration = form.getSublist({
                    id : 'custpage_cu_record_list'
                })
                var numLineDeclaration = sublistDeclaration.lineCount
                var buttomSearchTransactions = form.addButton({
                    id: 'custpage_buttom_search_cu',
                    label: LABEL_SEARCH_CU_BUTTON,
                    functionName: 'fetchSearchResultClient()'
                });
                log.debug('numLineDeclaration', numLineDeclaration);
                var statusDeclaration = sublistDeclaration.getSublistValue({
                    id : 'custpage_sublist_column_sent_status',
                    line: 0
                })
                var folderId = sublistDeclaration.getSublistValue({
                    id : 'custpage_sublist_column_folder_cu',
                    line: 0
                })
                if(folderId && folderId.indexOf('-')== -1 && statusDeclaration != IN_PROCCESS){
                    var link = form.addField({
                        id : 'custpage_download_folder_cu',
                        type : serverWidget.FieldType.URL,
                        label : LABEL_DOWNLOAD_FOLDER_CU,
                        container: 'fieldgroup_type_proccess'
                    });
                    link.linkText = 'Download';
                    link.defaultValue = '/core/media/downloadfolder.nl?id='+folderId;
                    link.updateDisplayType({
                        displayType: serverWidget.FieldDisplayType.INLINE
                    });
                }
                log.debug('statusDeclaration', statusDeclaration);
                if(statusDeclaration == FULL_GENERATED || statusDeclaration == FULL_GENERATED_AND_SENT ){
                    form.updateDefaultValues({
                        custpage_process_filter: 'GENERATE_AND_SEND_PDF',
                    })
                    processField.updateDisplayType({
                        displayType: serverWidget.FieldDisplayType.DISABLED
                    });
                }

                if(numLineDeclaration > 0){
                    if(statusDeclaration == IN_PROCCESS){
                        var buttomSearchTransactions = form.addButton({
                            id: 'custpage_buttom_search_cu_refresh',
                            label: LABEL_REFRESH_CU_BUTTON,
                            functionName: 'fetchSearchResultClient()'
                        });
                    } else if(statusDeclaration != IN_PROCCESS && statusDeclaration != FULL_GENERATED_AND_SENT){
                        var buttomGenerateEsterometro = form.addSubmitButton({
                            id: 'custpage_buttom_generate_proccess',
                            label: 'Generate Proccess',
                        });
                    }
                }
                return form;
            }

            function createList(form, payloadRecall) {
                log.debug('payloadrecall create list', payloadRecall)
                var sublistName = 'custpage_cu_record_list'
                var cuRecordList = form.addSublist({
                    id: sublistName,
                    type: serverWidget.SublistType.LIST,
                    label: LABEL_TABLE_TITLE
                });
                cuRecordList.addField({
                    id: 'custpage_sublist_column_subsidiary',
                    type: serverWidget.FieldType.TEXT,
                    label: LABEL_SUBSIDIARY
                });
                cuRecordList.addField({
                    id: 'custpage_sublist_column_year_cu',
                    type: serverWidget.FieldType.TEXT,
                    label: LABEL_YEAR
                });
                var folderColumn = cuRecordList.addField({
                    id: 'custpage_sublist_column_folder_cu',
                    type: serverWidget.FieldType.TEXT,
                    label: 'FOLDER ID'
                });
                folderColumn.updateDisplayType({
                    displayType: serverWidget.FieldDisplayType.HIDDEN
                });
                cuRecordList.addField({
                    id: 'custpage_sublist_column_record_declaration',
                    type: serverWidget.FieldType.TEXT,
                    label: LABEL_DECLARATION 
                });
                var columnStatus = cuRecordList.addField({
                    id: 'custpage_sublist_column_sent_status',
                    type: serverWidget.FieldType.SELECT,
                    source: 'customlist_il_cu_status_pdf',
                    label: LABEL_PDF_STATUS 
                });
                columnStatus.updateDisplayType({
                    displayType: serverWidget.FieldDisplayType.INLINE
                });
                var searchUrl = cuRecordList.addField({
                    id: 'custpage_sublist_column_search_url_status',
                    type: serverWidget.FieldType.URL,
                    label: LABEL_SEARCH_STATUS
                });
                searchUrl.linkText = LABEL_SEARCH_STATUS_URL;

                var scriptObj = runtimeModule.getCurrentScript();
                var searchStatus = JSON.parse(scriptObj.getParameter({
                    name: 'custscript_il_cu_status_search'
                })); 
                searchStatus = searchStatus ? searchStatus : 'customsearch_il_cu_pdf_status';
                if(payloadRecall.subsidiary && payloadRecall.year){
                    // Set data returned to columns)
                    var addResults = getCURecords(payloadRecall.subsidiary, payloadRecall.year);
                    log.debug('payloadrecall create list addResults', addResults)
                    // Set data returned to columns
                    var j = 0;
                    addResults.forEach(function (result) {
                        cuRecordList.setSublistValue({
                            id: 'custpage_sublist_column_subsidiary',
                            line: j,
                            value: result.subsidiary
                        });
                        cuRecordList.setSublistValue({
                            id: 'custpage_sublist_column_year_cu',
                            line: j,
                            value: result.yearCu
                        });
                        cuRecordList.setSublistValue({
                            id: 'custpage_sublist_column_folder_cu',
                            line: j,
                            value: result.folderId
                        });
                        cuRecordList.setSublistValue({
                            id: 'custpage_sublist_column_record_declaration',
                            line: j,
                            value: result.recordCu
                        });
                        cuRecordList.setSublistValue({
                            id: 'custpage_sublist_column_sent_status',
                            line: j,
                            value: result.mailDeliveryStatus ? result.mailDeliveryStatus : 1
                        });
                        cuRecordList.setSublistValue({
                            id: 'custpage_sublist_column_search_url_status',
                            line: j,
                            value: "/app/common/search/searchresults.nl?searchid="+searchStatus+"&CUSTRECORD_IL_CU_DECLARATION_RECORD="+result.recordCu
                        });
                        j++
                    });
                    return sublistName;
                }
            }

            function getYearFilter(){
                var getYearsFromSavedSearch = function (el, columnResult, labelColums) {
                    return el.getValue(columnResult[labelColums["yearCU"]]);
                };
                var customrecord_il_cu_certificazione_unicaSearchObj = searchModule.create({
                    type: "customrecord_il_cu_certificazione_unica",
                    filters:
                    [
                       ["custrecord_il_cu_datidefinitivi","is","T"], 
                       "AND", 
                       ["custrecord_il_cu_declaration_record","noneof","@NONE@"]
                    ],
                    columns:
                    [
                       searchModule.createColumn({
                          name: "custrecord_il_cu_anno_cu",
                          summary: "GROUP",
                          label: "yearCU"
                       })
                    ]
                 });
                 return  getAllResults(customrecord_il_cu_certificazione_unicaSearchObj, getYearsFromSavedSearch);
            }

            function getCURecords(subsidiary, year){
                log.debug('getCURecords subsidiary', subsidiary)
                log.debug('getCURecords year', year)
                var getCURecordSavedSearch = function (el, columnResult, labelColums) {
                    return {
                        subsidiary: el.getText(columnResult[labelColums["subsidiary"]]),
                        yearCu: el.getValue(columnResult[labelColums["yearCu"]]),
                        recordCu: el.getValue(columnResult[labelColums["recordCu"]]),
                        mailDeliveryStatus: el.getValue(columnResult[labelColums["mailDeliveryStatus"]]),
                        folderId: el.getValue(columnResult[labelColums["pdfFolderId"]]),
                    };
                };
                var customrecord_il_cu_certificazione_unicaSearchObj = searchModule.create({
                    type: "customrecord_il_cu_certificazione_unica",
                    filters:
                    [
                       ["custrecord_il_cu_anno_cu","equalto",year], 
                       "AND", 
                       ["custrecord_il_cu_subsidiary","anyof",subsidiary],
                       "AND", 
                       ["custrecord_il_cu_escludi_da_cu","is","F"], 
                       "AND", 
                       ["isinactive","is","F"]
                    ],
                    columns:
                    [
                        searchModule.createColumn({
                          name: "custrecord_il_cu_subsidiary",
                          summary: "GROUP",
                          label: "subsidiary"
                       }),
                       searchModule.createColumn({
                          name: "custrecord_il_cu_anno_cu",
                          summary: "GROUP",
                          label: "yearCu"
                       }),
                       searchModule.createColumn({
                          name: "custrecord_il_cu_declaration_record",
                          summary: "GROUP",
                          label: "recordCu"
                       }),
                       searchModule.createColumn({
                        name: "custrecord_il_cu_status_pdf",
                        summary: "GROUP",
                        join: "custrecord_il_cu_declaration_record",
                        label: "mailDeliveryStatus"
                      }),
                      searchModule.createColumn({
                        name: "custrecord_il_cu_pdf_folder",
                        summary: "GROUP",
                        join: "custrecord_il_cu_declaration_record",
                        label: "pdfFolderId"
                     })
                    ]
                 });
                 return  getAllResults(customrecord_il_cu_certificazione_unicaSearchObj, getCURecordSavedSearch);
            }

            function getAllResults(baseSearch, getResultsFromSavedSearch) {
                var searchResults = [],
                    start = 0,
                    partialResults = null;
                    baseSearchObj = baseSearch.run();
        
                var labelColums = {};
        
                function getLabelAndIndexValue(element, index) {
                    labelColums[element.label.trim()] = index;
                }
                var columnResult = baseSearchObj.columns
                columnResult.forEach(getLabelAndIndexValue);
                do {
                    partialResults = baseSearchObj.getRange({
                        start: start,
                        end: start + 1000
                    });
                    if (partialResults) {
                        for (var i in partialResults) {
                            searchResults.push(getResultsFromSavedSearch(partialResults[i], columnResult, labelColums));
                        }
                    }
                    start += 1000;
                } while (partialResults && partialResults.length >= 1000);
                return searchResults;
            }


            function getGetDeclarationsCU(request) {
                var cuSelected =  [];
                var sublistCount = request.getLineCount({
                    group: 'custpage_cu_record_list'
                });
                for (var i = 0; i < sublistCount; i++) {
                    var declarationRecord = request.getSublistValue({
                        group: 'custpage_cu_record_list',
                        name: 'custpage_sublist_column_record_declaration',
                        line: i
                    });
                    cuSelected.push(declarationRecord);
                }
                return cuSelected;
            }

            function runProccess(proccessJSON){
                var mrTask = taskModule.create({
                    taskType: taskModule.TaskType.MAP_REDUCE
                });
                mrTask.scriptId = 'customscript_il_cu_generate_or_send_cu';
                mrTask.params = {
                    custscript_il_cu_proccess_json: proccessJSON
                };
                log.debug({
                    title: 'mrTask.params',
                    details: mrTask.params
                });
                var taskId =  mrTask.submit();
                return taskId;
            }

            function setDecalarationCUInProccess(declarationList){
                for(i=0;i<declarationList.length;i++){
                    recordModule.submitFields({
                        type: 'customrecord_il_cu_cert_unica_f',
                        id: declarationList[i],
                        values: {
                            'custrecord_il_cu_status_pdf': 6
                        }
                    });
                }
            }
            
            function setDecalarationCUInProccess(declarationList){
                for(i=0;i<declarationList.length;i++){
                    recordModule.submitFields({
                        type: 'customrecord_il_cu_cert_unica_f',
                        id: declarationList[i],
                        values: {
                            'custrecord_il_cu_status_pdf': 6
                        }
                    });
                }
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