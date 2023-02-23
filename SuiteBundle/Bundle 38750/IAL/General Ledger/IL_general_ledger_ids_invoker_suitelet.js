/**
 *@NApiVersion 2.0
 *@NScriptType Suitelet
 */
define(['N/task', 'N/config', 'N/file', 'N/runtime', 'N/search', 'N/cache', '../utils/IL_commons'], function (task, config, file, runtime, search, cache, ialCommons) {

	function onRequest(context) {
		log.debug('context', context);
		var ssParams = {};
		ssParams = context.request.parameters.ssParams ? context.request.parameters.ssParams : ssParams;
		ssParams = JSON.parse(ssParams);
		log.debug('ssParams.subsidiaryName', ssParams.subsidiaryName);
		ssParams.subsidiaryName = decodeURIComponent(ssParams.subsidiaryName);
		log.debug('decodeURIComponent(ssParams.subsidiaryName)', ssParams.subsidiaryName);
		log.debug('ssParams decoded', ssParams);
		if (!ssParams.periodsToProcess) {
			var pers = getPeriodsToProcess(ssParams);
			ssParams.periodsToProcess = pers.periods;
			ssParams.allPeriods = pers.allPeriods;
			ssParams.periodId = ssParams.periodFrom;
			ssParams.annualRange = pers.annualRange;
		}

		ssParams.createAnnualGL = false;
		if (ssParams.periodFrom == ssParams.allPeriods[0] && ssParams.periodTo == ssParams.allPeriods[ssParams.allPeriods.length - 1]) {
			ssParams.createAnnualGL = true;
		}

		var periodDates = search.lookupFields({
			type: 'accountingperiod',
			id: ssParams.periodId,
			columns: ['startdate', 'enddate', 'periodname', 'isadjust']
		});
		ssParams.startDate = periodDates.startdate;
		ssParams.endDate = periodDates.enddate;
		ssParams.periodName = periodDates.periodname;
		ssParams.isAdjPeriod = periodDates.isadjust;

		log.debug('ssParams', ssParams);


		var folderId = ialCommons.generateFolderFromPath("/IAL - Documents/IAL - GL Async Csv/");
		var fileName = 'GL_result_ids_' + new Date().getTime() + '.csv';
		log.debug('fileName', fileName);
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
		var asyncSearchResultFile = fileObjForPath.path;
		log.debug('asyncSearchResultFile', asyncSearchResultFile);

		log.debug('', 'Going to schedule saved search');
		var scheduledScript = task.create({
			taskType: task.TaskType.MAP_REDUCE
		});
		scheduledScript.scriptId = 'customscript_il_gl_data_splitter';
		scheduledScript.deploymentId = 'customdeploy_il_gl_data_splitter';
		scheduledScript.params = {
			'custscript_il_gl_ss_ids_res': asyncSearchResultFile,
			'custscript_il_gl_ss_ids_add_data': ssParams
		};

		var filters = getSearchFilters(ssParams);

		var newSearchId = createSavedSearch(filters);

		// Create the search task
		var asyncTask = task.create({
			taskType: task.TaskType.SEARCH
		});
		asyncTask.savedSearchId = newSearchId;
		asyncTask.filePath = asyncSearchResultFile;
		// Add dependent scripts to the search task before it is submitted
		asyncTask.addInboundDependency(scheduledScript);
		var asyncTaskId = asyncTask.submit();

		log.debug('', 'END');
	}

	function getSearchFilters(ssParams) {

		log.debug('getSearchFilters ssParams', ssParams);
		var subsidiary = ssParams.subsidiary;
		log.debug('getSearchFilters subsidiary', subsidiary);
		var filters = [
			['custbody_clu_il46', 'is', 'F'],
			'AND', ['posting', 'is', 'T'],
			'AND', ['account', 'noneof', '@NONE@']
		];
		var isOW = runtime.isFeatureInEffect({
			feature: "SUBSIDIARIES"
		});
		var accountingBookEnabled = runtime.isFeatureInEffect({
			feature: "MULTIBOOK"
		});
		log.debug('getSearchFilters subsidiary', subsidiary);
		if (isOW) {
			filters.push('AND', ['subsidiary', 'is', ssParams.subsidiary]);
		}
		log.debug('getSearchFilters subsidiary', subsidiary);

		var myCache = cache.getCache({
			name: 'il_gl_nolines',
			scope: cache.Scope.PUBLIC
		});
		myCache.remove({
			key: 'il_gl_nolines'
		});
		if (accountingBookEnabled) { //TODO - se non OW?
			var subsidiaryAccBook = {};
			if (isOW) {
				log.debug('accountingBookEnabled ssParams.subsidiary', ssParams.subsidiary);
				log.debug('getSearchFilters subsidiary', subsidiary);
				subsidiaryAccBook = search.lookupFields({
					type: 'subsidiary',
					id: subsidiary,
					columns: ['custrecord_il_gl_accounting_book']
				});
				if (subsidiaryAccBook) {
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

	function randomNumber() {
		var number = 0;
		var digits = '';
		for (i = 0; i < 8; i++) {
			number = Math.floor(Math.random() * 10);
			digits = digits + number.toString();
		}
		return digits;
	}

	function createSavedSearch(filters) {

		var searchExists = search.create({
			type: "savedsearch",
			filters: ["id", "is", 'customsearch_il_gl_ids'],
			columns: [
				search.createColumn({
					name: "id",
					label: "id"
				})
			]
		});
		var searchExistsResultCount = searchExists.runPaged().count;
		log.audit("searchExistsResultCountj", searchExistsResultCount);

		var searchId;
		if (searchExistsResultCount > 0) {
			searchExists.run().each(function (element) {
				searchId = element.getValue({
					name: "id"
				});
				return false;
			});
		} else {
			return null;
		}

		var baseSearch = search.load({
			id: searchId
		});
		var columns = baseSearch.columns;
		log.debug('columns', columns);
		log.debug('filters', filters);
		//newSearch.Column = colums;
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
		var settingsSrch = [];
		if (isOW && multiCurrency) {
			settingsSrch.push(search.createSetting({
				name: 'consolidationtype',
				value: 'NONE'
			}));
		}
		if (periodEndJE) {
			settingsSrch.push(search.createSetting({
				name: 'includeperiodendtransactions',
				value: 'T'
			}));
		}
		log.debug('settingsSrch', settingsSrch);
		var newSearch = search.create({
			type: "transaction",
			columns: columns,
			filters: filters,
			settings: settingsSrch
		});
		newSearch.id = 'customsearch_il_gl_ids_' + radomValue;
		newSearch.title = '[IL][GL2] General Ledger IDS' + radomValue;
		newSearch.isPublic = true;
		return newSearch.save();
	}

	function getPeriodsToProcess(ssParams) {
		var periodsSrch = search.create({
			type: 'customrecord_clu_il_gl_fiscal_periods',
			columns: [
				search.createColumn({
					name: "custrecord_clu_il_fiscal_period"
				}),
				search.createColumn({
					name: "internalid"
				}),
				search.createColumn({
					name: "custrecord_clu_il_start_time"
				}),
				search.createColumn({
					name: "custrecord_clu_il_end_date"
				})
			],
			filters: [
				["custrecord_clu_il_par_gl_subs_fy", "noneof", "@NONE@"],
				"AND",
				["custrecord_clu_il_par_gl_subs_fy.custrecord_clu_il_gl_fiscal_year_id", "is", ssParams.fiscalYearId],
				"AND",
				["custrecord_clu_il_par_gl_subs_fy.custrecord_clu_il_gl_subsidiary", "is", ssParams.subsidiary]
			]
		});

		var periods = {};
		var allPeriods = [];
		var isInRange = false;
		var startDate, endDate;
		var y = 0;
		var totalPeriods = periodsSrch.runPaged().count;
		periodsSrch.run().each(function (p) {
			var accPer = p.getValue('custrecord_clu_il_fiscal_period');
			y++;
			if (y == 1) {
				startDate = p.getValue('custrecord_clu_il_start_time');
			}
			var isAdj = search.lookupFields({
				type: 'accountingperiod',
				id: accPer,
				columns: ['isadjust']
			});
			if (isAdj == true) {
				totalPeriods = totalPeriods - 1;
			}
            allPeriods.push(accPer);
			return true;
		});
		y = 0;
		periodsSrch.run().each(function (p) {
			var accPer = p.getValue('custrecord_clu_il_fiscal_period');
			y++;
			if (y == totalPeriods) {
				endDate = p.getValue('custrecord_clu_il_end_date');
			}
			if (accPer == ssParams.periodFrom) {
				isInRange = true;
				periods[accPer] = true;
			} else {
				periods[accPer] = false;
			}
			if (isInRange == false && parseInt(accPer, 10) < parseInt(ssParams.periodFrom, 10)) {
				delete periods[accPer];
			}
			if (accPer == ssParams.periodTo) {
				isInRange = false;
			}
			return true;
		});

		return {
			periods: periods,
			allPeriods: allPeriods,
			annualRange: {
				startDate: startDate,
				endDate: endDate
			}
		}
	}

	return {
		onRequest: onRequest
	}
});