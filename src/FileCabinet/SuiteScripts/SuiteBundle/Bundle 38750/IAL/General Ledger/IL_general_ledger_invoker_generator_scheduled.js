/**
 *@NApiVersion 2.0
 *@NScriptType ScheduledScript
 */
define(['N/task', 'N/search', 'N/file', 'N/runtime', 'N/record','../utils/IL_commons'], function (task, search, file, runtime, record, ialCommons) {

    function execute(context) {
        var firtTaskToProcess = getFirtTaskToProcessByProccessSerialNumber();
        log.debug('firtTaskToProcess', firtTaskToProcess);
        var taskIALId = firtTaskToProcess.internalid;
        var dataContainer = firtTaskToProcess.dataContainer;
        var additionalData = JSON.parse(firtTaskToProcess.additionalData);
        var jsonData = getJsonDataFromFileContainer(dataContainer);
        var idListToSearch = jsonData.idList;
        var transactionIds = [];
        idListToSearch.forEach(function(el){
            if(transactionIds.indexOf(el.split("_")[0])==-1){
                transactionIds.push(el.split("_")[0])
            }
        });
        log.debug('transactionIds', transactionIds);
        var searchIdToTask = createSavedSearch('customsearch_il_gl_2', transactionIds, additionalData);
        log.debug('searchId', searchIdToTask);
        //var folderId = ialCommons.generateFolderFromPath("/IAL - Documents/IAL - GL Async Csv/subsidiary/anno/mese");
        //var folderId = ialCommons.generateFolderFromPath("/IAL - Documents/IAL - GL Async Csv/subsidiary/anno/annuale");
        var folderId = ialCommons.generateFolderFromPath("/IAL - Documents/IAL - GL Async Csv/");
        var filePath = generateAsyncFilePath(folderId);
        var asyncTaskId = createAsynTaskScheduled({
            asyncSearchResultFile: filePath,
            taskIALId: taskIALId,
            searchIdToTask: searchIdToTask
        });
        log.debug('asyncTaskId', asyncTaskId);

        var STATUS_IN_PROCESS = 2;
        record.submitFields({
            type: "customrecord_il_task_queue",
            id: taskIALId,
            values: {
                custrecord_il_task_queue_status: STATUS_IN_PROCESS,
                custrecord_il_task_queue_tech_memo: ''
            }
        });
        log.debug('MARCO', 'POLO');
    }

    function generateAsyncFilePath(folderId) {
        var fileName = 'GL_CSV_lines_' + new Date().getTime() + '.csv'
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
        });
        return fileObjForPath.path;
    }

    function getFirtTaskToProcessByProccessSerialNumber() {
        var scriptObj = runtime.getCurrentScript();
        var processSerialNumber = scriptObj.getParameter({
            name: 'custscript_il_task_process_serial_number'
        });
        log.debug('processSerialNumber', processSerialNumber);
        var customrecord_il_task_queueSearchObj = search.create({
            type: "customrecord_il_task_queue",
            filters: [
                ["custrecord_il_task_queue_serial_number", "is", processSerialNumber],
                "AND",
                //record to be process = 1
                ["custrecord_il_task_queue_status", "anyof", "1"],
                "AND",
                ["isinactive", "is", "F"]
            ],
            columns: [
                search.createColumn({
                    name: "name",
                    sort: search.Sort.ASC,
                    label: "ID"
                }),
                search.createColumn({
                    name: "internalid",
                    label: "internalid"
                }),
                search.createColumn({
                    name: "custrecord_il_task_queue_data_container",
                    label: "dataContainer"
                }),
                search.createColumn({
                    name: "custrecord_il_task_queue_add_data",
                    label: "additionalData"
                })
            ]
        });
        var getFirtTaskToProcess = function (el, columnResult, labelColums) {
            var result = {
                internalid: el.getValue(columnResult[labelColums['internalid']]),
                dataContainer: el.getValue(columnResult[labelColums['dataContainer']]),
                additionalData: el.getValue(columnResult[labelColums['additionalData']])
            }
            return result;
        };
        var firtTaskToProcessResults = ialCommons.getAllResults(customrecord_il_task_queueSearchObj, getFirtTaskToProcess);
        return firtTaskToProcessResults.length > 0 ? firtTaskToProcessResults[0] : [];
    }

    function createAsynTaskScheduled(payload) {
        var asyncSearchResultFile = payload.asyncSearchResultFile,
            taskIALId = payload.taskIALId,
            searchIdToTask = payload.searchIdToTask;
        var scheduledScript = task.create({
            taskType: task.TaskType.SCHEDULED_SCRIPT
        });
        scheduledScript.scriptId = 'customscript_il_gl_generator_aux_files';
        scheduledScript.deploymentId = 'customdeploy_il_gl_generator_aux_files';
        scheduledScript.params = {
            'custscript_il_gl_ss_as_srch_res': asyncSearchResultFile,
            'custscript_il_gl_task_id': taskIALId,
            'custscript_il_gl_saved_search_id': searchIdToTask
        };
        var asyncTask = task.create({
            taskType: task.TaskType.SEARCH
        });
        asyncTask.savedSearchId = searchIdToTask;
        asyncTask.filePath = asyncSearchResultFile;
        asyncTask.addInboundDependency(scheduledScript);
        var asyncTaskId = asyncTask.submit();
        return asyncTaskId;
    }

    function createSavedSearch(searchId, internalIdList, additionalData) {
        var baseSearch = search.load({
            id: searchId
        });
        var columns = baseSearch.columns;
        log.debug('columns', columns);
        var radomValue = randomNumber();
        var isOW = runtime.isFeatureInEffect({
            feature: "SUBSIDIARIES"
        });
        var multiCurrency = runtime.isFeatureInEffect({
            feature: "multicurrency"
        });
        var periodEndJE = runtime.isFeatureInEffect({
            feature: "periodendjournalentries"
        });
        log.debug('isOW', isOW);
      	var settingsSrch = [];
      	if(isOW && multiCurrency){
          settingsSrch.push(search.createSetting({
            name: 'consolidationtype',
            value: 'NONE'
          }));
        }
        if(periodEndJE){
            settingsSrch.push(search.createSetting({
                name: 'includeperiodendtransactions',
                value: 'T'
            }));
        }
        /*ssParams.fiscalYearId = 359; //custrecord_clu_il_gl_fiscal_year_id
        ssParams.glFiscalYear = 5; //honeycomb FY 2020
        ssParams.periodFrom = 361;  //Jan 2020
        ssParams.periodTo = 361;  //Jan 2020
        ssParams.accountingPeriodId = 361;  //Jan 2020
        ssParams.subsidiary = 5;*/
        var filters = getSearchFilters(additionalData.params);
        filters.push('AND',  ["internalid", "anyof"].concat(internalIdList));
        log.debug('filters', filters);
        log.debug('settingsSrch', settingsSrch);
        var newSearch = search.create({
            type: "transaction",
            columns: columns,
            filters: filters,
            settings: settingsSrch
        });
        newSearch.id = 'customsearch_zz_il_gl_' + radomValue;
        newSearch.title = '[ZZ][GL] General ledger SS ' + radomValue;
        newSearch.isPublic = true;
        return newSearch.save();
    }


    function getSearchFilters(ssParams) {
        log.debug('getSearchFilters ssParams', ssParams);
        var subsidiary = ssParams.subsidiary;
        log.debug('getSearchFilters subsidiary', subsidiary);
        var filters = [
            ['custbody_clu_il46', 'is', 'F'],
            'AND', ['posting', 'is', 'T'],
            'AND', ['account', 'noneof', '@NONE@']
            //FIXME: questo filtro è per data, o quello aveva detto Fabio
            //'AND', ['postingperiod', 'is', ssParams.periodId]
        ];
        var isOW = runtime.isFeatureInEffect({
            feature: "SUBSIDIARIES"
        });
        var accountingBookEnabled = runtime.isFeatureInEffect({
            feature: "MULTIBOOK"
        });
        log.debug('getSearchFilters subsidiary', subsidiary);
        if(isOW) {
            filters.push('AND', ['subsidiary', 'is', ssParams.subsidiary]);
        }
        log.debug('getSearchFilters subsidiary', subsidiary);

        if(accountingBookEnabled){ //TODO - se non OW?
			var subsidiaryAccBook = {};
			if (isOW) {
            log.debug('accountingBookEnabled ssParams.subsidiary', ssParams.subsidiary);
            log.debug('getSearchFilters subsidiary', subsidiary);
				subsidiaryAccBook = search.lookupFields({
                type: 'subsidiary',
                id: subsidiary,
                columns: ['custrecord_il_gl_accounting_book']
            });

            if(subsidiaryAccBook) {
                if (subsidiaryAccBook.custrecord_il_gl_accounting_book) {
                    if (subsidiaryAccBook.custrecord_il_gl_accounting_book.length > 0) {
							filters.push('AND', ['accountingbook', 'is', subsidiaryAccBook.custrecord_il_gl_accounting_book[0].value]);
						}
					}
				}
			} else {
				var companyInformation = config.load({
					type: config.Type.COMPANY_INFORMATION
				});
				subsidiaryAccBook.custrecord_il_gl_accounting_book = companyInformation.getValue('custrecord_il_gl_accounting_book');
				if (subsidiaryAccBook.custrecord_il_gl_accounting_book) {
                        filters.push('AND', ['accountingbook', 'is', subsidiaryAccBook.custrecord_il_gl_accounting_book]);
                }
            }
        }

        filters.push('AND', ['trandate', 'within', ssParams.startDate, ssParams.endDate]);

        var fiscalYearFlds = search.lookupFields({
            type: 'customrecord_clu_il_gl_subsid_fiscalyear',
            id: ssParams.glFiscalYear,
            columns: ['custrecord_clu_il_include_customgl_lines', 'custrecord_clu_il_incld_adjust_periods', 'custrecord_clu_il_include_zero_lines', 'custrecord_clu_il_gl_accountingctx']
        });

        if (!fiscalYearFlds.custrecord_clu_il_include_customgl_lines) {
            filters.push('AND', ['customgl', 'is', 'F']);
        }
        if (!fiscalYearFlds.custrecord_clu_il_include_zero_lines) {
            filters.push('AND', [['creditamount', 'greaterthan', '0.00'], 'OR', ['debitamount', 'greaterthan', '0.00']]);
        }

        log.debug('getSearchFilters iscalYearFlds.custrecord_clu_il_gl_accountingctx.length', fiscalYearFlds.custrecord_clu_il_gl_accountingctx.length);
        log.debug('getSearchFilters iscalYearFlds.custrecord_clu_il_gl_accountingctx.length', JSON.stringify(fiscalYearFlds.custrecord_clu_il_gl_accountingctx));
        if (fiscalYearFlds.custrecord_clu_il_gl_accountingctx.length > 0) {
            filters.push('AND', [
                ["account.locale","anyof","it_IT"],
                "AND",
                ['account.accountingcontext', 'anyof', fiscalYearFlds.custrecord_clu_il_gl_accountingctx[0].value]
            ]);
        } else {
            filters.push('AND', [
                ["account.locale","anyof","it_IT"],
                "AND", 
                ["account.accountingcontext","anyof","@NONE@"]
            ]);
        }

        return filters;
    }

    function getJsonDataFromFileContainer(id) {
        var fileObj = file.load({
            id: id
        });
        var data = fileObj.getContents();
        return JSON.parse(data)
    }

    function randomNumber() {
        var number = 0;
        var digits = '';
        for (i = 0; i < 8; i++) {
            number = Math.floor(Math.random() * 10);
            digits = digits + number.toString();
        }
        return digits;
    }

    return {
        execute: execute
    }
});