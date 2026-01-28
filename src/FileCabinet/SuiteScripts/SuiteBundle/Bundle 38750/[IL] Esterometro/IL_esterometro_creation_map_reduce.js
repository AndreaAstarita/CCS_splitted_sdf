/**
 *@NApiVersion 2.0
 *@NScriptType MapReduceScript
 *@NModuleScope SameAccount
 */
define(['./IL_esterometro_commons.js', 'N/runtime', 'N/record', 'N/file', 'N/search', 'N/render', 'N/xml', 'N/plugin', 'N/error', 'N/config'],
    function (commonsEsterometroLib, runtimeModule, recordModule, fileModule, searchModule, renderModule, xmlModule, plugin, errorModule, config) {

        function getInputData() {
            log.debug('Map/Reduce Esterometro', 'Start');
            var tracedList = [];
            var progressivesNumbers = {
                O2C: [],
                P2P: [],
                ANN: []
            };
            var oneWorld = runtimeModule.isFeatureInEffect({
                feature: "SUBSIDIARIES"
            });
            var scriptObj = runtimeModule.getCurrentScript();
            var esterometroId = scriptObj.getParameter({
                name: 'custscript_il_esterometro_input'
            });
            log.debug('esterometroId', '##' + esterometroId + '##');
            try {
                var esterometroRecord = recordModule.load({
                    type: 'customrecord_il_esterometro',
                    id: esterometroId
                });
                var statusEsterometro = esterometroRecord.getValue({
                    fieldId: 'custrecord_il_esterometro_status'
                });
                var isASubstitutionEsterometro = esterometroRecord.getValue({
                    fieldId: 'custrecord_il_esterometro_substitution'
                });
                var isAnnulmentEsterometro = esterometroRecord.getValue({
                    fieldId: 'custrecord_il_esterometro_annulment'
                });
                var progressivesNumbersEsterometro = esterometroRecord.getValue({
                    fieldId: 'custrecord_il_esterometro_prognumbers'
                });
                var dateFrom = esterometroRecord.getText({
                    fieldId: 'custrecord_il_esterometro_date_from'
                });
                var dateTo = esterometroRecord.getText({
                    fieldId: 'custrecord_il_esterometro_date_to'
                });
                var attaches = getAttachesFiles(esterometroId);
                if (statusEsterometro == 'Regenerating' && attaches.length > 0) {
                    log.debug('attaches', attaches)
                    for (i = 0; i < attaches.length; i++) {
                        if (attaches[i]) {
                            var file = fileModule.load({
                                id: attaches[i]
                            });
                            var newName = (file.name).indexOf('_old_') == -1 ? file.name + '_old_' + new Date().getTime() : file.name;
                            file.name = newName;
                            file.save();
                        }
                    }
                }
                log.debug('progressivesNumbersEsterometro', progressivesNumbersEsterometro)
                progressivesNumbersEsterometro = progressivesNumbersEsterometro ? JSON.parse(progressivesNumbersEsterometro) : null;
                log.debug('progressivesNumbersEsterometro 2', progressivesNumbersEsterometro)
                var fileJsonId = esterometroRecord.getValue({
                    fieldId: 'custrecord_il_esterometro_tech_json'
                });
                var subsidiaryId = esterometroRecord.getValue({
                    fieldId: 'custrecord_il_esterometro_subsidiary'
                });
                var configEsterometro = commonsEsterometroLib.getConfigurationEsterometroForSubsidiary(subsidiaryId);
                var fileJsonContent = fileModule.load({
                    id: fileJsonId
                });
                var xmlTmplFile = fileModule.load({
                    id: configEsterometro.custrecord_il_config_estero_template_xml
                });
                var jsonData = JSON.parse(fileJsonContent.getContents());
                var substitutionObj = isASubstitutionEsterometro ? jsonData['substitutionObj'] : false;
                if (!isAnnulmentEsterometro) {
                    var transactionsListO2C = jsonData['O2C'];
                    var transactionsO2C = getTransactions(transactionsListO2C, configEsterometro);
                    var payloadO2C = {
                        transactionsObjList: transactionsO2C,
                        configEsterometro: configEsterometro,
                        xmlTmplFile: xmlTmplFile,
                        esterometroId: esterometroId,
                        tracedList: tracedList,
                        progressivesNumbers: progressivesNumbers,
                        cycle: 'O2C',
                        progressivesNumbersEsterometro: progressivesNumbersEsterometro,
                        substitutionObj: substitutionObj,
                        oneWorld: oneWorld
                    }
                    generatingFilesEsterometro(payloadO2C);
                    var transactionsListP2P = jsonData['P2P'];
                    var transactionsP2P = getTransactions(transactionsListP2P, configEsterometro);
                    var payloadP2P = {
                        transactionsObjList: transactionsP2P,
                        configEsterometro: configEsterometro,
                        xmlTmplFile: xmlTmplFile,
                        esterometroId: esterometroId,
                        tracedList: tracedList,
                        progressivesNumbers: progressivesNumbers,
                        cycle: 'P2P',
                        progressivesNumbersEsterometro: progressivesNumbersEsterometro,
                        substitutionObj: substitutionObj,
                        oneWorld: oneWorld
                    }
                    generatingFilesEsterometro(payloadP2P);
                } else {
                    var transactionsListANN = jsonData['annulment'];
                    var payloadANN = {
                        transactionsObjList: transactionsListANN,
                        configEsterometro: configEsterometro,
                        xmlTmplFile: xmlTmplFile,
                        esterometroId: esterometroId,
                        tracedList: tracedList,
                        progressivesNumbers: progressivesNumbers,
                        cycle: 'ANN',
                        progressivesNumbersEsterometro: progressivesNumbersEsterometro,
                        substitutionObj: substitutionObj,
                        oneWorld: oneWorld
                    }
                    generatingFilesEsterometro(payloadANN);
                }
                recordModule.submitFields({
                    type: 'customrecord_il_esterometro',
                    id: esterometroId,
                    values: {
                        custrecord_il_esterometro_tech_memo: '',
                        custrecord_il_esterometro_prognumbers: JSON.stringify(progressivesNumbers)
                    }
                });
                var jsonContent = JSON.parse(fileJsonContent.getContents());
                return tracedList;
            } catch (error) {
                log.error(error.name, error.message);
                recordModule.submitFields({
                    type: 'customrecord_il_esterometro',
                    id: esterometroId,
                    values: {
                        custrecord_il_esterometro_status: 'Error',
                        custrecord_il_esterometro_tech_memo: JSON.stringify(error)
                    }
                });
                throw errorModule.create({
                    name: error.name,
                    message: error.message,
                    notifyOff: true
                });
            }
        }

        function map(context) {
            var scriptObj = runtimeModule.getCurrentScript();
            log.debug('context map', JSON.stringify(context));
            var values = JSON.parse(context.value);
            log.debug('context map values', JSON.stringify(values));
            var transactionsList = values.transactions;
            var cycle = values.cycle;
            var transactionsIdList = [];
            var progressiveNumber = values.newProgressiveNumber
            var esterometroId = scriptObj.getParameter({
                name: 'custscript_il_esterometro_input'
            });
            if (cycle != 'ANN') {
                log.debug('context map progressiveNumber', JSON.stringify(progressiveNumber));
                transactionsList.forEach(function (element) {
                    transactionsIdList.push(element.internalId);
                });
                log.debug('context map transactionsIdList', progressiveNumber + ': ' + transactionsIdList);

                var esterometroRecord = recordModule.load({
                    type: 'customrecord_il_esterometro',
                    id: esterometroId
                });

                var fileJsonId = esterometroRecord.getValue({
                    fieldId: 'custrecord_il_esterometro_tech_json'
                });
                var fileJsonContent = fileModule.load({
                    id: fileJsonId
                });
                var jsonData = JSON.parse(fileJsonContent.getContents());
                var txLines = jsonData["txLines"]
                var elementNumber = 1;
                for (var i = 0; i < transactionsIdList.length; i++) {
                    var line = txLines[transactionsIdList[i]];
                    esterometroRecord.setSublistValue({
                        sublistId: 'recmachcustrecord_il_esterometro_line',
                        fieldId: 'custrecord_il_esterometro_line_fipronumb',
                        line: line,
                        value: progressiveNumber
                    });
                    esterometroRecord.setSublistValue({
                        sublistId: 'recmachcustrecord_il_esterometro_line',
                        fieldId: 'custrecord_il_esterometro_line_txpositio',
                        line: line,
                        value: elementNumber
                    });
                    elementNumber++;
                }
                esterometroRecord.save();
            } else {
                var esterometroRecord = recordModule.load({
                    type: 'customrecord_il_esterometro',
                    id: esterometroId
                });
                esterometroRecord.setSublistValue({
                    sublistId: 'recmachcustrecord_il_esterometro_line',
                    fieldId: 'custrecord_il_esterometro_line_fipronumb',
                    line: transactionsList[0].line,
                    value: progressiveNumber
                });
                esterometroRecord.setSublistValue({
                    sublistId: 'recmachcustrecord_il_esterometro_line',
                    fieldId: 'custrecord_il_esterometro_line_txpositio',
                    line: transactionsList[0].line,
                    value: 1
                });
                esterometroRecord.save();
            }
        }


        function reduce(context) {

        }


        function summarize(summary) {
            var scriptObj = runtimeModule.getCurrentScript();
            var esterometroId = scriptObj.getParameter({
                name: 'custscript_il_esterometro_input'
            });
            var inputSummary = summary.inputSummary;
            var errors = handleErrorIfAny(summary);
            log.debug('error summarize: ', errors);
            if (!errors && !inputSummary.error) {
                recordModule.submitFields({
                    type: 'customrecord_il_esterometro',
                    id: esterometroId,
                    values: {
                        custrecord_il_esterometro_status: 'Processed',
                        custrecord_il_esterometro_tech_memo: ''
                    }
                });
            } else if (errors && !inputSummary.error) {
                recordModule.submitFields({
                    type: 'customrecord_il_esterometro',
                    id: esterometroId,
                    values: {
                        custrecord_il_esterometro_status: 'Error',
                        custrecord_il_esterometro_tech_memo: errors
                    }
                });
            }
        }

        var getResultsFromSavedSearch = function (el, columnResult, labelColums) {
            var objSS = {};
            for (var singleColumnKey in labelColums) {
                objSS[singleColumnKey] = {
                    value: el.getValue(columnResult[labelColums[singleColumnKey]]),
                    text: el.getText(columnResult[labelColums[singleColumnKey]])
                };
            }
            return objSS;
        };

        function fetchSearchResult(savedSearchId, filters) {
            var baseSearch = commonsEsterometroLib.loadBaseSavedSearch(savedSearchId);
            newFilterExpression = baseSearch.filterExpression || [];
            if (filters.internalId) {
                log.debug('search internalsId', 'TRUE')
                newFilterExpression.push("AND");
                newFilterExpression.push(["internalid", "anyof"].concat(filters.internalId));
                log.debug('search internalsId', ["internalid", "anyof"].concat(filters.internalId))
            }
            baseSearch.filterExpression = newFilterExpression;
            resultsList = commonsEsterometroLib.getAllResults(baseSearch, getResultsFromSavedSearch);
            log.debug('resultsList senza refactoring', resultsList)
            return resultsList;
        }

        function getProgressiveNumber(configEsterometroId) {
            var count = 0;
            var progressiveNumber;
            var isConfigEsterometro;
            do {
                try {
                    var fieldLookUp = searchModule.lookupFields({
                        type: 'customrecord_il_config_esterometro',
                        id: configEsterometroId,
                        columns: ['custrecord_il_config_estero_progres_numb']
                    });
                    progressiveNumber = (+fieldLookUp.custrecord_il_config_estero_progres_numb) + 1
                    isConfigEsterometro = recordModule.submitFields({
                        type: 'customrecord_il_config_esterometro',
                        id: configEsterometroId,
                        values: {
                            custrecord_il_config_estero_progres_numb: progressiveNumber
                        }
                    });
                    break;
                } catch (error) {
                    count++;
                    //RCRD_HAS_BEEN_CHANGED
                }
            } while (count <= 2);

            return isConfigEsterometro ? progressiveNumber : null;
        }

        function generatingFilesEsterometro(payload) {
            var transactionsObjList = payload.transactionsObjList
            var configEsterometro = payload.configEsterometro
            var xmlTmplFile = payload.xmlTmplFile
            var esterometroId = payload.esterometroId
            var tracedList = payload.tracedList
            var progressivesNumbers = payload.progressivesNumbers
            var cycle = payload.cycle
            var progressivesNumbersEsterometro = payload.progressivesNumbersEsterometro
            var substitutionObj = payload.substitutionObj;
            var oneWorld = payload.oneWorld;
            var searchObj,searchId;
            var pl = plugin.loadImplementation({
                type: 'customscript_il_esterometro_plugin'
            });
            var transactionsObjListWorked = cycle != 'ANN' ? refactoringTransactions(transactionsObjList, pl) : transactionsObjList;
            log.debug('oneWorld', oneWorld);
            if(!oneWorld){
                searchId = configEsterometro.custrecord_il_config_estero_ssearch_xml;
                searchObj =  searchModule.load(searchId);
                transactionsObjListWorked = replaceCompanyInformationInSearchResults(searchObj, transactionsObjListWorked);
            }
            var transactionsObjListLength = transactionsObjListWorked.length;
            var limitTrasactionsInFile = cycle != 'ANN' ? 1000 : 1;
            var count = Math.ceil(transactionsObjListLength / limitTrasactionsInFile);
            log.debug('count', count);
            var start = 0;
            var progressiveNumberCount = 0;
            while (count) {
                log.debug(' progressivesNumbersEsterometro && progressivesNumbersEsterometro[cycle] && progressivesNumbersEsterometro[cycle].length > -1 ',
                    progressivesNumbersEsterometro && progressivesNumbersEsterometro[cycle] && progressivesNumbersEsterometro[cycle].length > -1);
                var newProgressiveNumber = progressivesNumbersEsterometro && progressivesNumbersEsterometro[cycle] && progressivesNumbersEsterometro[cycle].length > -1 ? progressivesNumbersEsterometro[cycle][progressiveNumberCount] : getProgressiveNumber(configEsterometro.internalid);
                var transactionsToInject = transactionsObjListWorked.slice(start, start + limitTrasactionsInFile);
                var tracedFileEsterometroLines = {
                    cycle: cycle,
                    transactions: transactionsToInject,
                    newProgressiveNumber: newProgressiveNumber
                }
                progressivesNumbers[cycle].push(newProgressiveNumber);
                tracedList.push(tracedFileEsterometroLines);
                var obj = {}
                obj.cycle = cycle;
                obj.progressivoInvio = newProgressiveNumber;
                obj.transactions = transactionsToInject;
                //log.debug('transactionsObjList', transactionsObjListWorked);
                var renderer = renderModule.create();
                renderer.templateContent = xmlTmplFile.getContents();
                var data = {
                    cycle: cycle,
                    progressivoInvio: newProgressiveNumber,
                    transactions: fixSpecialCharacters(transactionsToInject)
                }
                if (substitutionObj) {
                    var keyOne = Object.keys(substitutionObj)[0];
                    log.audit('keyOne', keyOne);
                    log.audit('substitutionObj[keyOne] ', substitutionObj[keyOne]);
                    data.substitution = substitutionObj[keyOne];
                } else {
                    data.substitution = null
                }
                renderer.addCustomDataSource({
                    format: renderModule.DataSource.OBJECT,
                    alias: "record",
                    data: data
                });
                var customObj = pl.injectCustom({
                    transactionsToInject: transactionsToInject,
                    configEsterometro: configEsterometro,
                    tracedFileEsterometroLines: tracedFileEsterometroLines,
                    tracedList: tracedList
                });
                if (customObj) {
                    renderer.addCustomDataSource({
                        format: renderModule.DataSource.OBJECT,
                        alias: "custom",
                        data: fixSpecialCharacters(customObj)
                    });
                }
                var contentXML = renderer.renderAsString();
                var fileObj = fileModule.create({
                    name: 'IT' + configEsterometro.custrecord_il_config_estero_fiscal_code + '_DF_' + formatted_string('00000', newProgressiveNumber, 'l'),
                    fileType: fileModule.Type.XMLDOC,
                    contents: contentXML
                });
                fileObj.folder = configEsterometro.custrecord_il_config_estero_folderid;
                var fileId = fileObj.save();
                var id = recordModule.attach({
                    record: {
                        type: 'file',
                        id: +fileId
                    },
                    to: {
                        type: 'customrecord_il_esterometro',
                        id: +esterometroId
                    }
                });
                count--;
                progressiveNumberCount++;
                start = start + limitTrasactionsInFile;
            }
        }

        function getTransactions(transactionsList, configEsterometro) {
            var transactionsResultList = [],
                transactionsChunk;
            while (transactionsList.length > 0) {
                transactionsChunk = transactionsList.splice(0, 500);
                log.debug('chunk transactions', transactionsChunk);
                if (transactionsChunk.length > 0) {
                    var filters = {
                        internalId: transactionsChunk
                    };
                    transactionsResultList = transactionsResultList.concat(fetchSearchResult(configEsterometro.custrecord_il_config_estero_ssearch_xml, filters));
                    log.debug('transactionsResultList', transactionsResultList)
                }
            }
            return transactionsResultList;
        }

        function refactoringTransactions(transactionsList, pl) {
            var refactoredTransactions = pl.refactoringTransactions(transactionsList);
            if (!refactoredTransactions) {
                var savedSearchResults = transactionsList.map(function (el) {
                    var result = {};
                    var line = {};
                    result.internalId = el.internalId.value
                    for (var key in el) {
                        if (key.indexOf('_HEAD') != -1) {
                            result[key.replace(/-/g, '_')] = el[key];
                        }
                        if (key.indexOf('_LINE') != -1) {
                            line[key.replace(/-/g, '_')] = el[key];
                        }
                    };
                    result.lines = [];
                    result.lines.push(line);
                    return result;
                }).reduce(function (agg, el) {
                    var tx = agg[el.internalId];
                    if (!tx) {
                        agg[el.internalId] = el;
                    } else {
                        tx.lines = tx.lines.concat(el.lines);
                    }
                    return agg;
                }, {}) || {};
                refactoredTransactions = [];
                for (var k in savedSearchResults) {
                    refactoredTransactions.push(savedSearchResults[k]);
                }
            }
            log.debug('refactoredTransactions', refactoredTransactions);
            return refactoredTransactions;
        }

        function getAttachesFiles(esterometroId) {
            var esterometroSearchObj = searchModule.create({
                type: "customrecord_il_esterometro",
                filters: [
                    ["internalidnumber", "equalto", esterometroId]
                ],
                columns: [
                    searchModule.createColumn({
                        name: "internalid",
                        join: "file",
                        label: "Internal ID"
                    }),
                    searchModule.createColumn({
                        name: "name",
                        join: "file",
                        label: "Name"
                    })
                ]
            });
            var filesList = [];
            esterometroSearchObj.run().each(function (result) {
                // .run().each has a limit of 4,000 results
                filesList.push(result.getValue({
                    name: "internalid",
                    join: "file",
                    label: "Internal ID"
                }))
                return true;
            });
            return filesList;
        }

        function handleErrorIfAny(summary) {
            var mapSummary = summary.mapSummary;
            var errorMsg = [];
            mapSummary.errors.iterator().each(function (key, value) {
                var msg = key + ') Error was:  Name-> ' + JSON.parse(value).name + '. Message-> ' + JSON.parse(value).message + '\n';
                errorMsg.push(msg);
                return true;
            });
            if (errorMsg.length > 0) {
                return errorMsg;
            } else {
                return null;
            }
        }

        var stripAccents = (function () {
            var in_chrs   = 'àáâãäçèéêëìíîïñòóôõöӧùúûüýÿÀÁÂÃÄÇÈÉÊËÌÍÎÏÑÒÓÔÕÖÙÚÛÜÝ',
                out_chrs  = 'aaaaaceeeeiiiinoooooouuuuyyAAAAACEEEEIIIINOOOOOUUUUY', 
                chars_rgx = new RegExp('[' + in_chrs + ']', 'g'),
                transl    = {}, i,
                lookup    = function (m) { return transl[m] || m; };
          
            for (i=0; i<in_chrs.length; i++) {
              transl[ in_chrs[i] ] = out_chrs[i];
            }
          
            return function (s) { return s.replace(chars_rgx, lookup); }
        })();
        
        function fixSpecialCharacters(obj) {
            var newObj = stripAccents(JSON.stringify(obj)
                .replace(/&/gm, "&amp;")
                .replace(/>/gm, "&gt;")
                .replace(/</gm, "&lt;")
                .replace(/“/gm, "&quot;")
                .replace(/'/gm, "&apos;"));
            newObj = JSON.parse(newObj);
            return newObj;
        }

        function formatted_string(pad, user_str, pad_pos) {
            if (typeof user_str === 'undefined')
                return pad;
            if (pad_pos == 'l') {
                return (pad + user_str).slice(-pad.length);
            } else {
                return (user_str + pad).substring(0, pad.length);
            }
        }

        function getCompanyInformationNonOneWorld(refactoringTransactions) {
            var refactoredTransactions = JSON.stringify(refactoringTransactions);
            var arrayCompanyFields = refactoredTransactions.match(/##COMPANY_INFO.*?##/g);
            var arrayWithoutDuplicates = arrayCompanyFields.reduce(function (a, b) {
                if (a.indexOf(b) < 0) a.push(b);
                return a;
            }, []);
            log.debug('arrayWithoutDuplicates',JSON.stringify(arrayWithoutDuplicates));
            var configRecObj = config.load({
                type: config.Type.COMPANY_INFORMATION
            });
            var mainAddressRecord = configRecObj.getSubrecord({
                fieldId: 'mainaddress'
            });
            var companyInfo = arrayWithoutDuplicates.reduce(function (map, element) {
                var fieldId = element.match(/##COMPANY_INFO_([^)]+)##/);
                log.debug('fieldId',fieldId);
                map[element] = fieldId[1].indexOf("address") == -1 ? configRecObj.getText({
                    fieldId: fieldId[1]
                }) : mainAddressRecord.getValue({
                    fieldId: fieldId[1].split('_')[1]
                }) ;
                return map;
            }, {});
            if(companyInfo["##COMPANY_INFO_employerid##"] && typeof(companyInfo["##COMPANY_INFO_employerid##"]) != "undefined"){
                companyInfo["##COMPANY_INFO_employerid##"] = companyInfo["##COMPANY_INFO_employerid##"].replace('IT','');
            }
            return companyInfo;
        }
        
        function replaceCompanyInformationInSearchResults(searchObj, transactionsObj){
            var stringTransaction = JSON.stringify(transactionsObj);
            var strSearch = JSON.stringify(searchObj.columns);
            var configInfo = getCompanyInformationNonOneWorld(strSearch);
            log.debug('configInfo', configInfo);
            Object.keys(configInfo).map(function(element){
                var regex = new RegExp(element, 'g');
                stringTransaction = stringTransaction.replace(regex,configInfo[element])
            });
            return JSON.parse(stringTransaction);
        }

        return {
            getInputData: getInputData,
            map: map,
            reduce: reduce,
            summarize: summarize
        }
    });