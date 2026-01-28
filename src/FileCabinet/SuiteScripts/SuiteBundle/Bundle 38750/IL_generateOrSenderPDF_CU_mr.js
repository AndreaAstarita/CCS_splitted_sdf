/**
 *@NApiVersion 2.0
 *@NScriptType MapReduceScript
 */
 define(['N/search', 'N/runtime', 'N/email', 'N/record', 'N/http', 'N/url', 'N/file', 'N/render', 'N/config'],
 function (searchModule, runtimeModule, emailModule, recordModule, httpModule, urlModule, fileModule, renderModule, configModule) {

     function getInputData() {
         log.debug('get input data', 'Start');
         var oneWorld = runtimeModule.isFeatureInEffect({
             feature: "SUBSIDIARIES"
         });
         var scriptObj = runtimeModule.getCurrentScript();
         var proccessJSON = JSON.parse(scriptObj.getParameter({
             name: 'custscript_il_cu_proccess_json'
         }));
         var subsidiaryName;
         if (oneWorld) {
             var subsidiary = recordModule.load({
                 type: 'subsidiary',
                 id: proccessJSON.subsidiary
             });
             subsidiaryName = subsidiary.getValue('name').replace(/.*:/, '').trim();
         } else {
             var companyInfo = configModule.load({
                 type: configModule.Type.COMPANY_INFORMATION
             });
             subsidiaryName = companyInfo.getValue('companyname');
         }
         var folderId = findOrCreationFolder(proccessJSON.year, subsidiaryName);
         log.debug('folderId', folderId);
         setFolderDecalarationCU(proccessJSON.declarationRecords, folderId)
         var cuResults = getCURecordsToSend(proccessJSON.declarationRecords,proccessJSON.type, folderId);
         return cuResults;
     }

     function map(context) {
         log.debug('Map/Reduce', context);
         var scriptObj = runtimeModule.getCurrentScript();
         var proccessJSON = JSON.parse(scriptObj.getParameter({
             name: 'custscript_il_cu_proccess_json'
         }));
         var template = scriptObj.getParameter({
             name: 'custscript_il_cu_custom_template'
         });
         log.debug('template', template);
         var data = JSON.parse(context.value);
         var cuRecordId = data.cuId;
         var folderId = data.folderId;
         var cuRecord;
         try {
             var pdf;
             cuRecord = recordModule.load({
                 type: 'customrecord_il_cu_certificazione_unica',
                 id: cuRecordId
             });
             var pdfId = cuRecord.getValue('custrecord_il_cu_pdf');
             var subsidiaryName = cuRecord.getText('custrecord_il_cu_subsidiary').replace(/.*:/, '').trim();
             var year = cuRecord.getValue('custrecord_il_cu_anno_cu');
             var fiscalCodePercipiente = cuRecord.getValue('custrecord_il_cu_fiscalcode');
             var emailCuRecord = cuRecord.getValue('custrecord_il_cu_email');
             var percipenteRecord = cuRecord.getValue('custrecord_il_cu_vendor');
             var percipenteName = cuRecord.getText('custrecord_il_cu_vendor');
             var cuCodice = cuRecord.getText('custrecord_il_cu_codice');
             if (!pdfId) {
                 log.debug('generation PDF', 'yes');
                 var pdfName = subsidiaryName + '_CU_' + (+year + 1) + '_' + fiscalCodePercipiente +'_'+cuCodice+'.pdf'
                 var renderer = renderModule.create();
                 if (template) {
                     renderer.setTemplateById(template);
                 } else {
                     renderer.setTemplateByScriptId({
                         scriptId: "CUSTTMPL_IL_CU_TEMPLATE_2022"
                     });
                 }
                 renderer.addRecord({
                     templateName: 'record',
                     record: cuRecord
                 });
                 pdf = renderer.renderAsPdf();
                 log.debug('pdf', pdf);
                 var fileObj = fileModule.create({
                     name: pdfName,
                     fileType: fileModule.Type.PDF,
                     contents: pdf.getContents()
                 });
                 log.debug('fileObj', fileObj);
                 fileObj.folder = folderId;
                 var fileId = fileObj.save();
                 cuRecord.setValue('custrecord_il_cu_pdf', fileId);
             } else {
                 pdf = fileModule.load({
                     id: pdfId
                 });
             }
             if (proccessJSON.type == "GENERATE_AND_SEND_PDF" && emailCuRecord) {
                 var title = ' Certificazione Unica: ' + percipenteName;
                 var body = '<html><body>';
                 body += '<p>Buongiorno,<br/>';
                 body += 'In allegato la Sua Certificazione Unica ' + (+year + 1) + '<br/><br/>';
                 body += 'Cordialmente,<br/>';
                 body += subsidiaryName;
                 body += '</body></html>';
                 emailModule.send({
                     author: runtimeModule.getCurrentUser().id,
                     recipients: emailCuRecord,
                     subject: title,
                     body: body,
                     attachments: [pdf],
                 });
                 cuRecord.setValue('custrecord_il_cu_is_sent', true)
             }
             cuRecord.save();
         } catch (error) {
             log.error(error.name, JSON.stringify(error));
             cuRecord.setValue('custrecord_il_cu_is_sent', false);
             cuRecord.save();
         }
     }




     function reduce(context) {

     }

     function summarize(summary) {
         log.debug('Summarize', summary);
         var scriptObj = runtimeModule.getCurrentScript();
         var proccessJSON = JSON.parse(scriptObj.getParameter({
             name: 'custscript_il_cu_proccess_json'
         }));
         var status = getRecordForStatus(proccessJSON);
         setDecalarationCUInProccess(proccessJSON.declarationRecords, status);
     }
     

     function getCURecordsToSend(declarationList, type, folderId) {
         var getCUFromSavedSearch = function (el, columnResult, labelColums) {
             return {
                 cuId: el.getValue(columnResult[labelColums["internalid"]]),
                 folderId: folderId
             };
         };
         var filters =  [
             ["custrecord_il_cu_declaration_record", "anyof"].concat(declarationList),
             "AND",
             ["custrecord_il_cu_is_sent", "is", "F"],
             "AND",
             ["custrecord_il_cu_escludi_da_cu", "is", "F"],
             "AND",
             ["isinactive", "is", "F"]
         ];

         if (type == 'GENERATE_AND_SEND_PDF'){
             filters.push("AND");
             filters.push(["custrecord_il_cu_email", "isnotempty", ""]);
         } else {
             filters.push("AND");
             filters.push(["formulatext: NVL(TO_CHAR({custrecord_il_cu_pdf}),'x')","is","x"]);
         }
         var customrecord_il_cu_certificazione_unicaSearchObj = searchModule.create({
             type: "customrecord_il_cu_certificazione_unica",
             filters: filters,
             columns: [
                 searchModule.createColumn({
                     name: "internalid",
                     label: "internalid"
                 }),
             ]
         });

         return getAllResults(customrecord_il_cu_certificazione_unicaSearchObj, getCUFromSavedSearch);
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

     function findFolder(folderName, folderParentName) {
         var customFilters = [];
         customFilters.push(["name", "is", folderName])
         customFilters.push("AND");
         customFilters.push(["parent", "anyof", (folderParentName ? folderParentName : "@NONE@")]);
         var folderSearchObj = searchModule.create({
             type: "folder",
             filters: customFilters,
             columns: ['internalid']
         });
         var searchResultCount = folderSearchObj.runPaged().count;
         var folderId;
         if (searchResultCount >= 1) {
             folderSearchObj.run().each(function (result) {
                 folderId = result.getValue({
                     name: 'internalid'
                 });
                 return false;
             });
         } else {
             return null
         }
         return folderId
     }

     function createFolder(nameFolder, folderParentId) {
         var folderRecord = recordModule.create({
             type: recordModule.Type.FOLDER,
             isDynamic: true
         });
         folderRecord.setValue({
             fieldId: 'name',
             value: nameFolder
         });
         if (folderParentId) {
             folderRecord.setValue({
                 fieldId: 'parent',
                 value: folderParentId
             });
         }
         var folderId = folderRecord.save({
             enableSourcing: true,
             ignoreMandatoryFields: true
         });
         return folderId;
     }

        function findOrCreationFolder(year, subsidiaryName) {
            var subFolderName = "CU_ANNO_" + year;
            subsidiaryName = subFolderName + '_' + subsidiaryName
            var ialFolder = findFolder("[IL] CU PDF Documents");
            var ialCu, ialCuSub;
            if (!ialFolder) {
                ialFolder = createFolder("[IL] CU PDF Documents", null);
                ialCu = createFolder(subFolderName, ialFolder);
                ialCuSub = createFolder(subsidiaryName, ialCu);
            } else {
                ialCu = findFolder(subFolderName, ialFolder);
                if (!ialCu) {
                    ialCu = createFolder(subFolderName, ialFolder);
                    ialCuSub = createFolder(subsidiaryName, ialCu);
                } else {
                    ialCuSub = findFolder(subsidiaryName, ialCu);
                    if (!ialCuSub) {
                        ialCuSub = createFolder(subsidiaryName, ialCu);
                    }
                }
            }
            return ialCuSub;
        }

        function getRecordForStatus(payload) {
            log.debug('payload', payload)
            var getCUFromSavedSearch = function (el, columnResult, labelColums) {
                return {
                    cuId: el.getValue(columnResult[labelColums["internalid"]])
                };
            };
            var filters = [
                ["custrecord_il_cu_declaration_record", "anyof"].concat(payload.declarationRecords),
                "AND",
                ["custrecord_il_cu_escludi_da_cu", "is", "F"],
                "AND",
                ["isinactive", "is", "F"],
                "AND",
                ["custrecord_il_cu_is_sent", "is", "F"],
            ];
            if (payload.type == "GENERATE_AND_SEND_PDF") {
                filters.concat([
                    "AND" ["custrecord_il_cu_email", "isempty", ""]
                ])
            } else {
                filters.push("AND");
                filters.push(["formulatext: NVL(TO_CHAR({custrecord_il_cu_pdf}),'x')", "is", "x"]);
            }
            var customrecord_il_cu_certificazione_unicaSearchObj = searchModule.create({

                type: "customrecord_il_cu_certificazione_unica",
                filters: filters,
                columns: [
                    searchModule.createColumn({
                        name: "internalid",
                        label: "internalid"
                    })
                ]
            });
            var searchResultCount = customrecord_il_cu_certificazione_unicaSearchObj.runPaged().count;
            log.debug('searchResultCount', searchResultCount)
            var status;
            if (searchResultCount == 0 && payload.type == "GENERATE_AND_SEND_PDF") {
                //Full generated and sent PDFs
                status = 5;
            } else if (searchResultCount > 0 && payload.type == "GENERATE_AND_SEND_PDF") {
                //Partially generated and sent PDFs
                status = 4;
            } else if (searchResultCount == 0 && payload.type != "GENERATE_AND_SEND_PDF") {
                //Full generated PDFs
                status = 3
            } else {
                //Partially generated PDFs
                status = 2
            }
            return status;
        }


        function setDecalarationCUInProccess(declarationList, status) {
            for (i = 0; i < declarationList.length; i++) {
                recordModule.submitFields({
                    type: 'customrecord_il_cu_cert_unica_f',
                    id: declarationList[i],
                    values: {
                        'custrecord_il_cu_status_pdf': status
                    }
                });
            }
        }

        function setFolderDecalarationCU(declarationList, folderId) {
            for (i = 0; i < declarationList.length; i++) {
                recordModule.submitFields({
                    type: 'customrecord_il_cu_cert_unica_f',
                    id: declarationList[i],
                    values: {
                        'custrecord_il_cu_pdf_folder': folderId
                    }
                });
            }
        }

     return {
         getInputData: getInputData,
         map: map,
         reduce: reduce,
         summarize: summarize
     }
 });
