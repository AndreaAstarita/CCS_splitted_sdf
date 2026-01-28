/**
 *@NApiVersion 2.0
 *@NScriptType ScheduledScript
 */
define(['N/task', 'N/file', 'N/runtime', 'N/search', 'N/record', 'N/email','../utils/IL_commons'], function (task, file, runtime, search, record, email, ialCommons) {

   function execute(context) {
      try {
         log.debug('asyncSearchResultFile', 'Start');
         var oneWorld = runtime.isFeatureInEffect({
            feature: "SUBSIDIARIES"
         });
         var ScriptObj = runtime.getCurrentScript();
         var invokerFileId = ScriptObj.getParameter({
            name: 'custscript_il_bigd_launch_file_invoker'
         });
         var launchJSON = ScriptObj.getParameter({
            name: 'custscript_il_bigd_launch_param_invoker'
         });
         log.debug('launchJSON', launchJSON);
         launchJSON = JSON.parse(launchJSON);
         var isYearlyVersion = launchJSON.createYearDocuments;
         var periodsArrayFilters = launchJSON.taxPeriods || [];
         var subsidiary = +launchJSON.subsidiary;
         var subsidiaryName = launchJSON.subsidiaryName;
         var solarYear = +launchJSON.solarYear;
         var registerId = +launchJSON.register;
         var isTaxRepresentation = isATaxRepresentation(registerId);
         var year = +launchJSON.year;
         var isYearlyVersionDefinitive = launchJSON.isYearlyVersionDefinitive;
         var lastUpdate = new Date();
         lastUpdate = lastUpdate.toLocaleString();
         log.debug('lastUpdate', 'lastUpdate');
         var solarYearRecord = record.load({
            type: 'customrecord_clu_il_subsid_solaryear',
            id: solarYear,
         });
         var registerStartDateFY = solarYearRecord.getValue('custrecord_clu_il_vat_data_dal_reg_iva');
         var isZeroLineEnable = solarYearRecord.getValue('custrecord_clu_il_vat_zerolinesenabled');
         var useDedicatedSectionReverseCharge = solarYearRecord.getValue('custrecord_clu_il_vat_rchnazadhocsection');
         //Se false tutti i registri iniziano 1...
         var periodNumberingRegisterCustom = solarYearRecord.getValue('custrecord_clu_il_vat_period_numb_regis');
         var bigSummaryVersion = ScriptObj.getParameter({
            name: 'custscript_il_bigd_bigversion'
         });
         // var currScriptStatus = solarYearRecord.getValue('custrecord_clu_il_vat_script_status');

         // var a = {
         //       1:{
         //       isRunning : true,
         //       periods: {"250":{
         //          id: 250,
         //              status: 'Is running'
         //       },
         //          251:{
         //             id: 251,
         //                 status: ''
         //          }}
         //    }
         // }

         var invokerStrategy;
         if (!invokerFileId) {
            var vatSettlementFolder = getFolderVatSettlementFiles(subsidiaryName, year);
            var vatRegisterFilesFolder = getFolderVatRegisterFiles(subsidiaryName, solarYear);
            var folderAuxiliarFiles = getFolderAuxiliarFiles();
            log.debug({
               title: 'folderAuxiliarFiles',
               details: folderAuxiliarFiles
            });
            var startNumberBySetionalObj = getStartPages(subsidiary, solarYear, periodNumberingRegisterCustom);
            var solarPeriods = getSolarPeriods(solarYear, periodsArrayFilters, isYearlyVersion, isTaxRepresentation);
            log.debug({
               title: 'solarPeriods',
               details: solarPeriods
            });
            validateTransactionWithoutJSONVatSummary({
               startDate: solarPeriods[0].startDate,
               endDate: solarPeriods[solarPeriods.length - 1].endDate,
               subsidiary: subsidiary,
               register: registerId,
               oneWorld: oneWorld
            });
            var lastPeriodBySectional = getLastPeriodBySectional({
               startDate: solarPeriods[0].startDate,
               endDate: solarPeriods[solarPeriods.length - 1].endDate,
               subsidiary: subsidiary,
               register: registerId,
               oneWorld: oneWorld
            });
            log.debug({
               title: 'lastPeriodBySectional',
               details: lastPeriodBySectional
            })
            // if(currScriptStatus == '') {
            //    var initialStatus = {};
            //    initialStatus[registerId] = {};
            //    initialStatus[registerId].isRunning = true;
            //    initialStatus[registerId].periods = {};
            //    initialStatus[registerId].periods[solarPeriods[0].internalId] = {};
            //    initialStatus[registerId].periods[solarPeriods[0].internalId].isRunning = true;
            //    initialStatus[registerId].periods[solarPeriods[0].internalId].status = 'Processing period';
            //
            //    record.submitFields({
            //       type: 'customrecord_clu_il_subsid_solaryear',
            //       id: solarYear,
            //       values: {
            //          custrecord_clu_il_vat_script_status: JSON.stringify(initialStatus)
            //       }
            //    });
            // }

            log.debug({
               title: 'solarPeriods',
               details: solarPeriods
            });
            solarPeriods = setLastElementWithTx(solarPeriods, isYearlyVersion, subsidiary, registerId, oneWorld);
            log.debug({
               title: 'solarPeriods2',
               details: solarPeriods
            });
            invokerStrategy = {
               vatSummaryObj: {},
               vatSummarySingleSectionalObj: {},
               registerId: registerId,
               isTaxRepresentation: isTaxRepresentation,
               lastUpdate: lastUpdate,
               year: year,
               isYearlyVersionDefinitive: isYearlyVersionDefinitive,
               bigSummaryVersion: bigSummaryVersion,
               subsidiary: subsidiary,
               solarYear: solarYear,
               isYearlyVersion: isYearlyVersion,
               isZeroLineEnable: isZeroLineEnable,
               useDedicatedSectionReverseCharge: useDedicatedSectionReverseCharge,
               registerStartDateFY: registerStartDateFY,
               folderAuxiliarFiles: folderAuxiliarFiles,
               vatRegisterFilesFolder: vatRegisterFilesFolder,
               vatSettlementFolder: vatSettlementFolder,
               fileKey: 1,
               fileXslKey: 1,
               startNumberBySetionalObj: startNumberBySetionalObj,
               startNumberBySetionalSingleSectionalObj: startNumberBySetionalObj,
               solarPeriods: solarPeriods,
               lastPeriodBySectional: lastPeriodBySectional,
               registerFiles: []
            }
            log.debug({
               title: 'invokerStrategy',
               details: invokerStrategy
            });
            var fileObj = file.create({
               name: 'InvokerStrategy_' + new Date().getTime() + '.txt',
               fileType: file.Type.PLAINTEXT,
               contents: JSON.stringify(invokerStrategy)
            });
            fileObj.folder = +folderAuxiliarFiles;
            invokerFileId = fileObj.save();
            log.debug({
               title: 'invokerFileId',
               details: invokerFileId
            });
         } else {
            invokerStrategy = JSON.parse(file.load({
               id: invokerFileId
            }).getContents());
         }
         var firstElementNotProcessed = getFisrtPeriodNotProcessed(invokerStrategy.solarPeriods);
         log.audit('firstElementNotProcessed', firstElementNotProcessed);
         if (firstElementNotProcessed || firstElementNotProcessed === 0) {
            var searchFilters = invokerStrategy.solarPeriods[firstElementNotProcessed];
            log.audit('searchFilters', searchFilters);
            var savedSearchId = createSavedSearch({
               startDate: searchFilters.startDate,
               endDate: searchFilters.endDate,
               taxPeriodName: searchFilters.taxPeriodName,
               subsidiary: subsidiary,
               register: registerId,
               isQuarter: searchFilters.isQuarter,
               oneWorld: oneWorld
            });
            var folderId = getFolderConfiguration();
            var fileName = 'Auxiliar_vat_summary_' + new Date().getTime() + '.csv'
            var fileObj = file.create({
               name: fileName,
               fileType: file.Type.CSV,
               encoding: file.Encoding.UTF8,
               folder: +folderId,
               isOnline: true
            });
            var fileId = fileObj.save();
            var fileObjForPath = file.load({
               id: fileId
            })
            var asyncSearchResultFile = fileObjForPath.path;
            log.debug('asyncSearchResultFile', asyncSearchResultFile);
            // Create a scheduled script task
            var scheduledScript = task.create({
               taskType: task.TaskType.MAP_REDUCE
            });
            scheduledScript.scriptId = 'customscript_il_bigd_report_gener';
            scheduledScript.deploymentId = 'customdeploy_il_bigd_report_gener';
            scheduledScript.params = {
               'custscript_il_ss_as_srch_res': asyncSearchResultFile,
               'custscript_il_ss_as_file': invokerFileId,
               'custscript_il_ss_as_launch': launchJSON
            };
            // Create the search task
            var asyncTask = task.create({
               taskType: task.TaskType.SEARCH
            });
            asyncTask.savedSearchId = savedSearchId;
            asyncTask.filePath = asyncSearchResultFile;
            // Add dependent scripts to the search task before it is submitted
            asyncTask.addInboundDependency(scheduledScript);
            // Submit the search task         

            invokerStrategy.solarPeriods[firstElementNotProcessed]['processed'] = true;
            invokerStrategy.currentStrategyElement = invokerStrategy.solarPeriods[firstElementNotProcessed];
            log.audit('invokerStrategy.solarPeriods[firstElementNotProcessed].processed', invokerStrategy.solarPeriods[firstElementNotProcessed].processed);
            log.audit('invokerStrategy', invokerStrategy);
            var fileInvokerStrategityOLD = file.load({
               id: invokerFileId
            });
            log.audit('fileInvokerStrategityOLD.name', fileInvokerStrategityOLD.name);
            var fileObj = file.create({
               name: fileInvokerStrategityOLD.name,
               fileType: file.Type.PLAINTEXT,
               contents: JSON.stringify(invokerStrategy)
            });
            fileObj.folder = fileInvokerStrategityOLD.folder;
            invokerFileId = fileObj.save();
            var asyncTaskId = asyncTask.submit();
            log.debug('asyncTaskId', asyncTaskId);
         } else {
            log.debug('End', 'MARCOPOLO');
         }
      } catch (error) {
         log.error('error', error);
      }
   }

   function getFisrtPeriodNotProcessed(periods) {
      var firstPeriodNotProccesedIndex = null;
      for (var i = 0; i < periods.length; i++) {
         if (periods[i].processed == false) {
            firstPeriodNotProccesedIndex = i;
            break;
         }
      }
      return firstPeriodNotProccesedIndex;
   }

   function getStartPages(subsidiary, solarYear, periodNumberingRegisterCustom) {
      var filters = [
         ["custrecord_clu_il_sectionals_solaryear", "anyof", solarYear],
         "AND",
         ["isinactive", "is", "F"],
         "AND",
         ["custrecord_clu_il_sectionals_sub", "anyof", subsidiary]
      ];
      var getSectionalStartPages = function (el, columnResult, labelColums) {
         var result = {
            sectional: el.getValue(columnResult[labelColums['sectional']]),
            startPageNumber: periodNumberingRegisterCustom ? el.getValue(columnResult[labelColums['startPageNumber']]) : 1
         }
         return result;
      };
      var customrecord_il_seqnum_sectionalsSearchObj = search.create({
         type: "customrecord_il_seqnum_sectionals",
         filters: filters,
         columns: [
            search.createColumn({
               name: "internalid",
               label: "sectional"
            }),
            search.createColumn({
               name: "formulanumeric",
               formula: "NVL({custrecord_il_start_from_page_num},1)",
               label: "startPageNumber"
            })
         ]
      });
      var results = ialCommons.getAllResults(customrecord_il_seqnum_sectionalsSearchObj, getSectionalStartPages);
      var mappedResults = results.reduce(function (agg, el) {
         agg[el.sectional] = el.startPageNumber;
         return agg;
      }, {})
      return mappedResults;
   }

   function getSolarPeriods(solarYear, periodsArrayFilters, isYearlyVersion, isTaxRepresentation) {
      var getSolarPeriods = function (el, columnResult, labelColums) {
         var result = {
            internalId: el.getValue(columnResult[labelColums['internalId']]),
            taxPeriodId: el.getValue(columnResult[labelColums['taxPeriodId']]),
            startDate: el.getValue(columnResult[labelColums['startDate']]),
            endDate: el.getValue(columnResult[labelColums['endDate']]),
            taxPeriodName: el.getValue(columnResult[labelColums['taxPeriodName']]),
            isDefinitive: isTaxRepresentation ? false : el.getValue(columnResult[labelColums['vatIsDefinitive']]),
            isDefinitiveFileCreated: el.getValue(columnResult[labelColums['isDefinitiveFileCreated']]),
            isQuarter: el.getValue(columnResult[labelColums['isQuarter']]),
            lastSingleSectional: false,
            lastElement: false,
            processed: false
         }
         return result;
      };
      var filters = [
         ["custrecord_clu_il_par_sub_solaryear", "anyof", solarYear],
         "AND",
         ["isinactive", "is", "F"]
      ]
      if (!isYearlyVersion) {
         filters.push("AND");
         var taxPeriodsId = [];
         for (i = 0; i < periodsArrayFilters.length; i++) {
            taxPeriodsId.push(["custrecord_clu_il_taxperiod", "equalto", periodsArrayFilters[i]]);
            if (i != periodsArrayFilters.length - 1) {
               taxPeriodsId.push("OR");
            }
         }
         filters.push(taxPeriodsId);
      }
      var customrecord_clu_il_vat_subsolarperiodsSearchObj = search.create({
         type: "customrecord_clu_il_vat_subsolarperiods",
         filters: filters,
         columns: [
            search.createColumn({
               name: "internalid",
               label: "internalId"
            }),
            search.createColumn({
               name: "custrecord_clu_il_taxperiod",
               label: "taxPeriodId"
            }),
            search.createColumn({
               name: "custrecord_clu_il_solarperiod_startdate",
               label: "startDate"
            }),
            search.createColumn({
               name: "custrecord_clu_il_solarperiod_enddate",
               label: "endDate"
            }),
            search.createColumn({
               name: "custrecord_clu_il_solarperiod_isquarter",
               label: "isQuarter"
            }),
            search.createColumn({
               name: "custrecord_clu_il_taxperiodname",
               label: "taxPeriodName"
            }),
            search.createColumn({
               name: "custrecord_clu_il_definitive",
               label: "vatIsDefinitive"
            }),
            search.createColumn({
               name: "custrecord_clu_il_solarper_definfile",
               label: "isDefinitiveFileCreated"
            }),
            search.createColumn({
               name: "custrecord_clu_il_solper_vatisclosed",
               label: "vatIsClose"
            }),
            search.createColumn({
               name: "custrecord_clu_il_solper_vatsetcompleted",
               label: "vatSettlementIsCompleted"
            })
         ]
      });
      var results = ialCommons.getAllResults(customrecord_clu_il_vat_subsolarperiodsSearchObj, getSolarPeriods);
      return results;
   }

   function setLastElementWithTx(solarPeriods, isYearlyVersion, subsidiary, register, oneWorld) {
      var lastElementWithTx;
      var countElements = solarPeriods.length;
      log.audit("countElements", countElements);
      for (j = 0; j < countElements; j++) {
         if (solarPeriods[j].isDefinitive && solarPeriods[j].isDefinitiveFileCreated && !isYearlyVersion) {
            solarPeriods[j].processed = true;
         } else {
            var transactionSearchObj;
            var payload = {
               startDate: solarPeriods[j].startDate,
               endDate: solarPeriods[j].endDate,
               subsidiary: subsidiary,
               register: register,
               oneWorld: oneWorld
            }
            transactionSearchObj = createTemporalSavedSearch(payload);
            var searchResultCount = transactionSearchObj.runPaged().count;
            log.audit("transactionSearchObj result count", searchResultCount);
            log.audit("j", j);
            if (+searchResultCount > 0) {
               lastElementWithTx = j;
               log.audit("new lastElementWithTx", lastElementWithTx);
            } else {
               solarPeriods[j].processed = true;
            }
         }
      }
      if (!lastElementWithTx || typeof lastElementWithTx == 'undefined') {
         lastElementWithTx = solarPeriods.length - 1;
      }
      solarPeriods[lastElementWithTx].lastElement = true;
      log.audit("solarPeriods[lastElementWithTx]", solarPeriods[lastElementWithTx]);
      return solarPeriods;
   }

   function getFolderConfiguration() {
      var ialFolder = ialCommons.findFolder("IAL - Documents");
      var ialAsyncCsv;
      if (!ialFolder) {
         ialFolder = ialCommons.createFolder("IAL - Documents", null);
         ialAsyncCsv = ialCommons.createFolder("IAL - Async Csv", ialFolder);
      } else {
         ialAsyncCsv = ialCommons.findFolder("IAL - Async Csv", "IAL - Documents");
         if (!ialAsyncCsv) {
            ialAsyncCsv = ialCommons.createFolder("IAL - Async Csv", ialFolder);
         }
      }
      return ialAsyncCsv;
   }

   function getFolderAuxiliarFiles() {
      var ialFolder = ialCommons.findFolder("IAL - Documents");
      var ialAsyncCsv;
      if (!ialFolder) {
         ialFolder = ialCommons.createFolder("IAL - Documents", null);
         ialAsyncCsv = ialCommons.createFolder("IAL - VAT Register Auxiliar Files", ialFolder);
      } else {
         ialAsyncCsv = ialCommons.findFolder("IAL - VAT Register Auxiliar Files", "IAL - Documents");
         if (!ialAsyncCsv) {
            ialAsyncCsv = ialCommons.createFolder("IAL - VAT Register Auxiliar Files", ialFolder);
         }
      }
      return ialAsyncCsv;
   }
   function getNameWithoutHierarchy(itemName){
      var itemNameMatched = itemName.match(/: [^:]+$/g);
      var itemNameWithoutHierarchy = itemNameMatched ? (itemNameMatched[0]).replace(': ', '') : itemName;
      return itemNameWithoutHierarchy;
   }
   function getFolderVatRegisterFiles(subsidiaryName, solarYear) {
      subsidiaryName = getNameWithoutHierarchy(subsidiaryName);
      var ialFolder = ialCommons.findFolder("IAL - Documents");
      var ialAuxiliarFiles;
      if (!ialFolder) {
         ialFolder = ialCommons.createFolder("IAL - Documents", null);
         ialAuxiliarFiles = ialCommons.createFolder("IAL - VAT Register", ialFolder);
         ialSubAuxiliarFiles = ialCommons.createFolder(subsidiaryName + '_' + solarYear, ialAuxiliarFiles);
      } else {
         ialAuxiliarFiles = ialCommons.findFolder("IAL - VAT Register", "IAL - Documents");
         if (!ialAuxiliarFiles) {
            ialAuxiliarFiles = ialCommons.createFolder("IAL - VAT Register", ialFolder);
            ialSubAuxiliarFiles = ialCommons.createFolder(subsidiaryName + '_SY' + solarYear, ialAuxiliarFiles);
         } else {
            ialSubAuxiliarFiles = ialCommons.findFolder(subsidiaryName + '_SY' + solarYear, "IAL - VAT Register");
            if (!ialSubAuxiliarFiles) {
               ialSubAuxiliarFiles = ialCommons.createFolder(subsidiaryName + '_SY' + solarYear, ialAuxiliarFiles);
            }
         }
      }
      return ialSubAuxiliarFiles;
   }

   function getFolderVatSettlementFiles(subsidiaryName, solarYear) {
      subsidiaryName = getNameWithoutHierarchy(subsidiaryName);
      var ialFolder = ialCommons.findFolder("IAL - Documents");
      var ialAuxiliarFiles;
      if (!ialFolder) {
         ialFolder = ialCommons.createFolder("IAL - Documents", null);
         ialAuxiliarFiles = ialCommons.createFolder("IAL - VAT Settlement", ialFolder);
         ialSubAuxiliarFiles = ialCommons.createFolder(subsidiaryName + '_' + solarYear, ialAuxiliarFiles);
      } else {
         ialAuxiliarFiles = ialCommons.findFolder("IAL - VAT Settlement", "IAL - Documents");
         if (!ialAuxiliarFiles) {
            ialAuxiliarFiles = ialCommons.createFolder("IAL - VAT Settlement", ialFolder);
            ialSubAuxiliarFiles = ialCommons.createFolder(subsidiaryName + '_' + solarYear, ialAuxiliarFiles);
         } else {
            ialSubAuxiliarFiles = ialCommons.findFolder(subsidiaryName + '_' + solarYear, "IAL - VAT Settlement");
            if (!ialSubAuxiliarFiles) {
               ialSubAuxiliarFiles = ialCommons.createFolder(subsidiaryName + '_' + solarYear, ialAuxiliarFiles);
            }
         }
      }
      return ialSubAuxiliarFiles;
   }

   function createSavedSearch(payload) {
      try {
         var searchExists = search.create({
            type: "savedsearch",
            filters: ["id", "startswith", 'customsearch_vat_summary_vo'],
            columns: [
               search.createColumn({
                  name: "id",
                  label: "id"
               })
            ]
         });
         var searchExistsResultCount = searchExists.runPaged().count;
         log.audit("searchExistsResultCountj", searchExistsResultCount);
         var getSearchList = function (el, columnResult, labelColums) {
            var result = {
               internalId: el.getValue(columnResult[labelColums['id']]),
            }
            return result;
         };
         var results = ialCommons.getAllResults(searchExists, getSearchList);
         for (k = 0; k < results.length; k++) {
            log.audit("results[" + k + "]", results[k]);
            search.delete({
               id: results[k].internalId
            });
         }
      } catch (error) {
         log.error('error', error)
      }
      var filters = [
         ["custbody_clu_il45", "is", "F"],
         "AND",
         ["mainline", "is", "T"],
         "AND",
         ["posting", "is", "T"],
         "AND",
         ["type", "anyof", "VendBill", "VendCred", "CashSale", "CashRfnd", "CustCred", "CustInvc"],
         "AND",
         ["trandate", "within", payload.startDate, payload.endDate],
         "AND",
         ["custbody_clu_il71", "isnotempty", ""],
         "AND",
         ["custbody_clu_il_register", "anyof", payload.register]
      ];
      var columns = [
         search.createColumn({
            name: "tranid",
            label: "tranid"
         }),
         search.createColumn({
            name: "memo",
            label: "memo"
         }),
         search.createColumn({
            name: "formulatext",
            formula: "TO_CHAR({trandate},'DD/MM/YYYY')",
            label: "trandate"
         }),
         search.createColumn({
            name: "custbody_clu_il71",
            label: "taxSummary"
         }),
         search.createColumn({
            name: "internalid",
            join: "CUSTBODY_CLU_IL_SECTIONAL",
            label: "sectional"
         }),
         search.createColumn({
            name: "custbody_clu_il_sectional",
            sort: search.Sort.ASC,
            label: "sectional_text"
         }),
         search.createColumn({
            name: "internalid",
            join: "CUSTBODY_CLU_IL_REGISTER",
            label: "register"
         }),
         search.createColumn({
            name: "custbody_clu_il_register",
            label: "register_text"
         }),
         search.createColumn({
            name: "custbody_clu_il8",
            label: "referenceNumber"
         }),
         search.createColumn({
            name: "formulatext",
            formula: "TO_CHAR({custbody_clu_il7},'DD/MM/YYYY')",
            label: "referenceDate"
         }),
         search.createColumn({
            name: "mainname",
            label: "mainname_text"
         }),
         search.createColumn({
            name: "custbody_clu_il_is_splitpayment",
            label: "isSplitPayment"
         }),
         search.createColumn({
            name: "internalid",
            join: "CUSTBODY_CLU_IL_SEQUENCE_NUMBERSECT",
            label: "sectionalType"
         }),
         search.createColumn({
            name: "custbody_clu_il_sequence_numbersect",
            label: "sectionalType_text"
         }),
         search.createColumn({
            name: "custrecord_clu_il_secttype_applyrch",
            join: "CUSTBODY_CLU_IL_SEQUENCE_NUMBERSECT",
            label: "isReverseCharge_tx"
         }),
         search.createColumn({
            name: "recordtype",
            label: "recordType"
         }),
         search.createColumn({
            name: "custrecord_clu_il_secttype_causale",
            join: "CUSTBODY_CLU_IL_SEQUENCE_NUMBERSECT",
            label: "causale"
         }),
         search.createColumn({
            name: "custbody_clu_il_vatpostonpreviousyear",
            label: "isVatPostOnPreviousYear"
         }),
         search.createColumn({
            name: "custrecord_il_seqnumb_counter",
            join: "CUSTBODY_CLU_IL_SEQUENCE_NUMBER",
            sort: search.Sort.ASC,
            label: "sequenceCounter"
         }),
         search.createColumn({
            name: "custrecord_il_seqnumb_date",
            join: "CUSTBODY_CLU_IL_SEQUENCE_NUMBER",
            label: "sequenceDate"
         }),
         search.createColumn({
            name: "custrecord_il_seqnumb_label",
            join: "CUSTBODY_CLU_IL_SEQUENCE_NUMBER",
            label: "sequenceNumber"
         }),
         search.createColumn({
            name: "internalid",
            join: "CUSTBODY_CLU_IL_SEQUENCE_NUMBER",
            label: "sequence"
         }),
         search.createColumn({
            name: "custrecord_clu_il_secttype_vattype",
            join: "CUSTBODY_CLU_IL_SEQUENCE_NUMBERSECT",
            label: "vatType_text"
         }),
         search.createColumn({
            name: "formulatext",
            formula: "{custbody_clu_il_sequence_numbersect.custrecord_clu_il_secttype_vattype.id}",
            label: "vatType"
         }),
         search.createColumn({
            name: "postingperiod",
            label: "period_text"
         }),
         search.createColumn({
            name: "internalid",
            join: "accountingPeriod",
            label: "period"
         }),
         search.createColumn({
            name: "formulatext",
            formula: "{accountingperiod.parent.id}",
            label: "quarter"
         }),
         search.createColumn({
            name: "parent",
            join: "accountingPeriod",
            label: "quarter_text"
         }),
         search.createColumn({
            name: "custrecord_clu_il_secttype_order",
            join: "CUSTBODY_CLU_IL_SEQUENCE_NUMBERSECT",
            label: "sectionalOrder"
         }),
         search.createColumn({
            name: "custrecord_clu_il_secttype_prevyearvat",
            join: "CUSTBODY_CLU_IL_SEQUENCE_NUMBERSECT",
            label: "sectionalType_vatPrevYear"
         }),
         search.createColumn({
            name: "formulatext",
            formula: "\'"+ payload.taxPeriodName + "\'",
            label: "taxPeriodName"
         })
      ];
      if (payload.oneWorld) {
         filters.push("AND");
         filters.push(["subsidiary", "anyof", payload.subsidiary]);
         columns.push(search.createColumn({
            name: "subsidiary",
            label: "subsidiary_text"
         }))
         columns.push(search.createColumn({
            name: "internalid",
            join: "subsidiary",
            label: "subsidiary"
         }))
      } else {
         columns.push(search.createColumn({
            name: "formulatext",
            formula: "1",
            label: "subsidiary"
         }));
         columns.push(search.createColumn({
            name: "formulatext",
            formula: payload.subsidiaryName,
            label: "subsidiary_text"
         }));
      }

      if (payload.isQuarter) {
         columns.push(search.createColumn({
            name: "formulatext",
            formula: "{accountingperiod.parent.id}||'#'||DECODE({custbody_clu_il_sequence_numbersect.custrecord_clu_il_secttype_vattype},'Sales',1,'Vendite',1,'Purchases',2,'Acquisti',2,'Cash Sales',3,'Corrispettivi',3,'Not Applicable',4,'Non applicabile',4,'')||'#'||{custbody_clu_il_sequence_numbersect.custrecord_clu_il_secttype_order}||'#'||'$$ID_SECTIONAL$$'",
            label: "groupIAL"
         }))
      } else {
         columns.push(search.createColumn({
            name: "formulatext",
            formula: "{accountingperiod.parent.id}||'#'||{postingperiod.id}||'#'||DECODE({custbody_clu_il_sequence_numbersect.custrecord_clu_il_secttype_vattype},'Sales',1,'Vendite',1,'Purchases',2,'Acquisti',2,'Cash Sales',3,'Corrispettivi',3,'Not Applicable',4,'Non applicabile',4,'')||'#'||{custbody_clu_il_sequence_numbersect.custrecord_clu_il_secttype_order}||'#'||'$$ID_SECTIONAL$$'",
            label: "groupIAL"
         }))
      }
      var transactionSearchObj = search.create({
         type: "transaction",
         filters: filters,
         columns: columns
      });
      var radomValue = randomNumber();
      transactionSearchObj.id = 'customsearch_vat_summary_vo' + radomValue;
      transactionSearchObj.title = '[ZZ] Vat Summary Vo' + radomValue;
      transactionSearchObj.isPublic = true;
      transactionSearchObj.save();
      return transactionSearchObj.id;
   }

   function randomNumber() {
      var number = 0;
      var digits = '';
      for (i = 0; i < 3; i++) {
         number = Math.floor(Math.random() * 10);
         digits = digits + number.toString();
      }
      return digits;
   }

   function createTemporalSavedSearch(payload) {
      var filters = [
         ["custbody_clu_il45", "is", "F"],
         "AND",
         ["mainline", "is", "T"],
         "AND",
         ["posting", "is", "T"],
         "AND",
         ["type", "anyof", "VendBill", "VendCred", "CashSale", "CashRfnd", "CustCred", "CustInvc"],
         "AND",
         ["trandate", "within", payload.startDate, payload.endDate],
         "AND",
         ["custbody_clu_il71", "isnotempty", ""],
         "AND",
         ["custbody_clu_il_register", "anyof", payload.register]
      ];
      if (payload.oneWorld) {
         filters.push("AND");
         filters.push(["subsidiary", "anyof", payload.subsidiary]);
      }
      var transactionSearchObj = search.create({
         type: "transaction",
         filters: filters,
         columns: [
            search.createColumn({
               name: "tranid",
               label: "tranid"
            }),
            search.createColumn({
               name: "memo",
               label: "memo"
            }),
            search.createColumn({
               name: "trandate",
               label: "trandate"
            })
         ]
      });
      return transactionSearchObj;
   }

   function getTransactionsWithoutJSONSummary(payload) {
      var getTransactionsWithoutJSONSummary = function (el, columnResult, labelColums) {
         var result = {
            internalId: el.getValue(columnResult[labelColums['internalId']]),
            tranid: el.getValue(columnResult[labelColums['tranid']]),
            trandate: el.getValue(columnResult[labelColums['trandate']]),
         }
         return result;
      };
      var filters = [
         ["custbody_clu_il45", "is", "F"],
         "AND",
         ["mainline", "is", "T"],
         "AND",
         ["posting", "is", "T"],
         "AND",
         ["type", "anyof", "VendBill", "VendCred", "CashSale", "CashRfnd", "CustCred", "CustInvc"],
         "AND",
         ["trandate", "within", payload.startDate, payload.endDate],
         "AND",
         ["internalidnumber", "isempty", ""],
         "AND",
         ["custbody_clu_il_register", "anyof", payload.register]
      ];
      if (payload.oneWorld) {
         filters.push("AND");
         filters.push(["subsidiary", "anyof", payload.subsidiary]);
      }
      var transactionSearchObj = search.create({
         type: "transaction",
         filters: filters,
         columns: [
            search.createColumn({
               name: "internalid",
               label: "internalId"
            }),
            search.createColumn({
               name: "tranid",
               label: "tranid"
            }),
            search.createColumn({
               name: "trandate",
               label: "trandate"
            })
         ]
      });
      var results = ialCommons.getAllResults(transactionSearchObj, getTransactionsWithoutJSONSummary);
      return results;
   }

   function generateBodyTransactionsWithoutJSONSummary(transactions) {
      var body = '<html><head><style> table, th, td { border: 1px solid black;}</style></head><body>' +
         '<p>Le seguente transazioni non hanno il JSON Vat Summary, per porter generare il Registro Iva devi sistemare le seguenti transazioni:</p>' +
         '<table style="width:100%">' +
         '<tr>' +
         '<th>Internal Id</th>' +
         '<th>Tranid</th>' +
         '<th>Trandate</th>' +
         '</tr>';
      for (i = 0; i < transactions.length; i++) {
         body = body + '<tr>' +
            '<td>' + transactions[i].internalId + '</td>' +
            '<td>' + transactions[i].tranid + '</td>' +
            '<td>' + transactions[i].trandate + '</td>' +
            '</tr>'
      }
      body = body + '</table></body></html>'
      return body
   }

   function validateTransactionWithoutJSONVatSummary(transactionsFilters) {
      var userObj = runtime.getCurrentUser();
      var transactionsWithoutJSONSummary = getTransactionsWithoutJSONSummary(transactionsFilters);
      log.debug('transactionsWithoutJSONSummary.length', transactionsWithoutJSONSummary.length);
      if (transactionsWithoutJSONSummary.length > 0) {
         var body = generateBodyTransactionsWithoutJSONSummary(transactionsWithoutJSONSummary);
         email.send({
            author: -5,
            recipients: userObj.id,
            subject: 'Error: Transazioni senza JSON Vat Summary',
            body: body,
         });
         throw 'Error: Transazioni senza JSON Vat Summary';
      }     
   }

   function getLastPeriodBySectional(payload) {
      var getLastPeriodBySectional = function (el, columnResult, labelColums) {
         var result = {
            trandate: el.getValue(columnResult[labelColums['trandate']]),
            sectional: el.getValue(columnResult[labelColums['sectional']]),
            period: el.getValue(columnResult[labelColums['period']]),
         }
         return result;
      };
      var filters = [
         ["custbody_clu_il45", "is", "F"],
         "AND",
         ["mainline", "is", "T"],
         "AND",
         ["posting", "is", "T"],
         "AND",
         ["type", "anyof", "VendBill", "VendCred", "CashSale", "CashRfnd", "CustCred", "CustInvc"],
         "AND",
         ["trandate", "within", payload.startDate, payload.endDate],
         "AND",
         ["custbody_clu_il71", "isnotempty", ""],
         "AND",
         ["custbody_clu_il_register", "anyof", payload.register]
      ];
      if (payload.oneWorld) {
         filters.push("AND");
         filters.push(["subsidiary", "anyof", payload.subsidiary]);
      }
      var transactionSearchObj_ = search.create({
         type: "transaction",
         filters: filters,
         columns:
         [
            search.createColumn({
               name: "formulatext",
               summary: "MAX",
               formula: "TO_CHAR({trandate},'DD/MM/YYYY')",
               label: "trandate"
            }),
            search.createColumn({
               name: "internalid",
               join: "CUSTBODY_CLU_IL_SECTIONAL",
               summary: "GROUP",
               label: "sectional"
            }),
            search.createColumn({
               name: "internalid",
               join: "accountingPeriod",
               summary: "MAX",
               label: "period"
            })
         ]
      });
      var results = ialCommons.getAllResults(transactionSearchObj_, getLastPeriodBySectional);
      log.debug({
         title: 'getLastPeriodBySectional results',
         details: results
      });
      var mappedResults = results.reduce(function (agg, el) {
         agg[el.sectional] = el.period;
         return agg;
      }, {})
      return mappedResults;
   }

   function isATaxRepresentation(registerId){
      var varRegisterLookup = search.lookupFields({
         type: 'customrecord_clu_il_vatregisters',
         id: registerId,
         columns: [
             'custrecord_clu_il_reg_rappr_fiscale',
         ]
     });
     return varRegisterLookup.custrecord_clu_il_reg_rappr_fiscale;
   }

   return {
      execute: execute
   }
});