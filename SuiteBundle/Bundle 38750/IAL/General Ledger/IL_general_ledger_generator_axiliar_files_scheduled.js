/**
 *@NApiVersion 2.0
 *@NScriptType ScheduledScript
 */
define(['N/runtime', 'N/file', 'N/render', 'N/record', 'N/xml', 'N/search', 'N/config', 'N/task', 'N/format', '../utils/IL_commons', '../utils/underscore.min.js'], function (runtime, file, render, record, xml, search, config, task, format, ialCommons) {

	var MAX_LINES_PER_PAGE = 33;

	function execute(context) {
		var taskIalId = runtime.getCurrentScript().getParameter({
			name: 'custscript_il_gl_task_id'
		});
		try {
			var currentTaskRecord = record.load({
				type: 'customrecord_il_task_queue',
				id: taskIalId
			});
			var parentSerialNumber = currentTaskRecord.getValue('custrecord_il_task_queue_serial_number');
			var dataContainer = currentTaskRecord.getValue('custrecord_il_task_queue_data_container');
			var additionalData = JSON.parse(currentTaskRecord.getValue('custrecord_il_task_queue_add_data'));
			var jsonData = getJsonDataFromFileContainer(dataContainer);
			var transactionsLines = jsonData.idList;
			// {
			// 	"params": {
			// 		"glFiscalYear": "5",
			// 		"periodId": "362",
			// 		"periodFrom": "362",
			// 		"periodTo": "362",
			// 		"subsidiary": "5",
			// 		"fiscalYearId": "359",
			// 		"refreshDate": 1606493481232
			// 	}
			// }
			var period = additionalData.params.periodId;
			var glFiscalYear = additionalData.params.glFiscalYear;
			var subsidiaryId = additionalData.params.subsidiary;
			var year = additionalData.params.fiscalYearTxt.replace('FY ', '');
			//var lastRefreshDateTime = new Date(additionalData.params.refreshDate);
			var lastRefreshDateTime = format.format({value: new Date(additionalData.params.refreshDate), type: format.Type.DATETIME});
			//var periodContainerIal = 49;
			var glPeriodList = getAllPeriodsSubsidiaryFiscalYear(glFiscalYear);
			/**	[{"internalId":"49","periodId":"361","definitivo":false,"finalCreditAmount":"58753.58999999997","finalDebitAmount":"58753.58999999995","finalPageNumber":"5","finalRowNumber":"142"}]*/
			log.debug({
				title: 'glPeriodList',
				details: glPeriodList
			});
			var taskByParentSerialNumber = getAllTaskRelatedByParentSerialNumber(parentSerialNumber);
			var initialValues = getInitialValues({
				taskByParentSerialNumber: taskByParentSerialNumber,
				glPeriodList: glPeriodList,
				period: period,
				taskIalId: taskIalId
			});

			var pageInitialNumber = +initialValues.pageInitialNumber;
			var lineInitialNumber = +initialValues.lineInitialNumber;
			var startCreditAmount = +initialValues.startCreditAmount;
			var startDebitAmount = +initialValues.startDebitAmount;
			var isDefinitive = initialValues.isDefinitive;
			var lastTask = initialValues.lastTask;
			var currentGlSubsidaryFiscalPeriod = initialValues.currentGlSubsidaryFiscalPeriod;

			var glLinesObj = getGlLines({
				rowNumber: ++lineInitialNumber,
				transactionsLines: transactionsLines
			});
			var glLines = glLinesObj.glLines;
			var rowLastNumber = glLinesObj.rowNumber - 1;
			log.debug('glLines', glLines);
			var period = {};
			period.startPageNumber = 0;
			startPageNumber = null;

			var pagesBindObj = getPeriodBindObjPages({
				periodLines: glLines,
				startPageNumber: pageInitialNumber,
				startCreditAmount: startCreditAmount,
				startDebitAmount: startDebitAmount,
				period: period,
				lastRefreshDateTime: lastRefreshDateTime
			});

			var pages = pagesBindObj.periodBindObjPages;
			var lastCreditAmount = pagesBindObj.lastCreditAmount;
			var lastDebitAmount = pagesBindObj.lastDebitAmount;
			var finalPageNumber = pagesBindObj.finalPageNumber;
			log.debug('Pages', pages);
		
			var generatedFileId = generatorAuxiliarFile({
				annual: false,
				subsidiaryId: subsidiaryId,
				isDefinitive: isDefinitive,
				year: year,
				startDate: currentGlSubsidaryFiscalPeriod.startDate,
				endDate: currentGlSubsidaryFiscalPeriod.endDate,
				pages: pages,
				taskIalId: taskIalId
			});

			if(additionalData.params.createAnnualGL == true) {
				var annualGeneratedFileId = generatorAuxiliarFile({
					annual: true,
					subsidiaryId: subsidiaryId,
					isDefinitive: isDefinitive,
					year: year,
					startDate: additionalData.params.annualRange.startDate,
					endDate: additionalData.params.annualRange.endDate,
					pages: pages
				});
				additionalData.annualXmlFiles = [annualGeneratedFileId];
			}

			var additionalDataCurrentTask = {
				"finalCreditAmount": lastCreditAmount,
				"finalDebitAmount": lastDebitAmount,
				"finalPageNumber": finalPageNumber,
				"finalRowNumber": rowLastNumber
			}
			additionalData.dataValues = additionalDataCurrentTask;
			additionalData.xmlFiles = [generatedFileId];

			var STATUS_TASK_IAL_PENDING_TO_PRINT = 5;
			record.submitFields({
				type: "customrecord_il_task_queue",
				id: taskIalId,
				values: {
					custrecord_il_task_queue_add_data: JSON.stringify(additionalData),
					custrecord_il_task_queue_status: STATUS_TASK_IAL_PENDING_TO_PRINT
				}
			});

			log.debug('lastTaskNumber', lastTask);
			if (lastTask) {
				record.submitFields({
					type: "customrecord_clu_il_gl_fiscal_periods",
					id: currentGlSubsidaryFiscalPeriod.internalId,
					values: {
						custrecord_clu_il_final_credit_amount: lastCreditAmount,
						custrecord_clu_il_final_debit_amount: lastDebitAmount,
						custrecord_clu_il_final_page_number: finalPageNumber,
						custrecord_clu_il_final_row_number: rowLastNumber,
					}
				});
				createPrinterTask(parentSerialNumber)
			} else {
				createInvokerTask(parentSerialNumber);
			}
		} catch (error) {
			log.error('ERROR_GL_GENEARATOR_AUXI_FILES', error.toString());
			var STATUS_TASK_IAL_ERROR = 4;
			record.submitFields({
				type: "customrecord_il_task_queue",
				id: taskIalId,
				values: {
					custrecord_il_task_queue_status: STATUS_TASK_IAL_ERROR,
					custrecord_il_task_queue_tech_memo: error.toString()
				}
			});
		}
	}

	function getInitialValues(payload) {
		var taskByParentSerialNumber = payload.taskByParentSerialNumber,
			glPeriodList = payload.glPeriodList,
			period = payload.period,
			taskIalId = payload.taskIalId;
		var FIRST_ELEMENT_TASK = 0;
		var lastTaskNumber = taskByParentSerialNumber.length;
		var positionElementCurrentTask = getListPositionElementByKeyValue({
			array: taskByParentSerialNumber,
			key: 'internalId',
			value: taskIalId
		})[0];
		var firtTask = positionElementCurrentTask == 0
		if (!firtTask) {
			var precedingTaskIal = taskByParentSerialNumber[positionElementCurrentTask - 1];
			log.debug('precedingTaskIal', precedingTaskIal);
		}
		var currentPositionGlSubsidaryFiscalPeriod = getListPositionElementByKeyValue({
			array: glPeriodList,
			key: 'periodId',
			value: period
		})[0];
		var currentGlSubsidaryFiscalPeriod = glPeriodList[currentPositionGlSubsidaryFiscalPeriod];
		//Se non gennaio è la prima posizione prendo il periodo precedente  
		var IS_JANNUARY = currentPositionGlSubsidaryFiscalPeriod == 0
		if (!IS_JANNUARY) {
			var precedingGlSubsidaryFiscalPeriod = glPeriodList[currentPositionGlSubsidaryFiscalPeriod - 1];
			log.debug('precedingGlSubsidaryFiscalPeriod', precedingGlSubsidaryFiscalPeriod);
		}
		log.debug('currentGlSubsidaryFiscalPeriod', currentGlSubsidaryFiscalPeriod);

		//[{"nameTask":"TASK0000000015","internalId":"15","status":"2","processSerialNumber":"GL_Z79IB1606399706776"}]
		// var taskCurrentObjInlist = foundElementByKeyValue({
		// 	array: taskByParentSerialNumber,
		// 	key: 'internalId',
		// 	value: taskIalId
		// })[0];

		log.debug('currentGlSubsidaryFiscalPeriod', currentGlSubsidaryFiscalPeriod);
		//FIXME: mettere la logica nello script;
		var pageInitialNumber = 1;
		var lineInitialNumber = 0;
		var startCreditAmount = 0;
		var startDebitAmount = 0;
		var isDefinitive = currentGlSubsidaryFiscalPeriod.definitivo; //Prendere da questo period

		switch (positionElementCurrentTask) {
			case FIRST_ELEMENT_TASK:
				if (IS_JANNUARY) {
					var pageNumberScript = runtime.getCurrentScript().getParameter({
						name: 'custscript_il_gl_first_page_number_jan'
					});
					var rowNumberScript = runtime.getCurrentScript().getParameter({
						name: 'custscript_il_gl_first_row_number_jan'
					});
					var startCreditAmountScript = runtime.getCurrentScript().getParameter({
						name: 'custscript_il_gl_start_credit_amount_jan'
					});
					var startDebitAmountScript = runtime.getCurrentScript().getParameter({
						name: 'custscript_il_gl_start_debit_amount_jan'
					});
					pageInitialNumber = pageNumberScript ? pageNumberScript-1: 0;
					lineInitialNumber = rowNumberScript ? rowNumberScript: 0;
					startCreditAmount = startCreditAmountScript ? startCreditAmountScript: 0;
					startDebitAmount = startDebitAmountScript ? startDebitAmountScript:  0;
					isDefinitive = currentGlSubsidaryFiscalPeriod.definitivo; //Prendere da questo period
				} else {
					pageInitialNumber = +precedingGlSubsidaryFiscalPeriod.finalPageNumber;
					lineInitialNumber = +precedingGlSubsidaryFiscalPeriod.finalRowNumber;
					startCreditAmount = precedingGlSubsidaryFiscalPeriod.finalCreditAmount;
					startDebitAmount = precedingGlSubsidaryFiscalPeriod.finalDebitAmount;
				}
				break;
			default:
				//{"finalCreditAmount":"58753.58999999997","finalDebitAmount":"58753.58999999995","finalPageNumber":"5","finalRowNumber":"142"}
				log.debug('non firt task', 'true');
				var precedingAdditionalData = JSON.parse(precedingTaskIal.additionalData);
				pageInitialNumber = precedingAdditionalData.dataValues.finalPageNumber;
				lineInitialNumber = precedingAdditionalData.dataValues.finalRowNumber;
				startCreditAmount = precedingAdditionalData.dataValues.finalCreditAmount;
				startDebitAmount = precedingAdditionalData.dataValues.finalDebitAmount;
				break;
		}
		var lastTask = lastTaskNumber - 1 == positionElementCurrentTask;

		return {
			pageInitialNumber: pageInitialNumber,
			lineInitialNumber: lineInitialNumber,
			startCreditAmount: startCreditAmount,
			startDebitAmount: startDebitAmount,
			isDefinitive: isDefinitive,
			lastTask: lastTask,
			currentGlSubsidaryFiscalPeriod: currentGlSubsidaryFiscalPeriod
		}
	}

	function generatorAuxiliarFile(payload) {
		var subsidiaryId = payload.subsidiaryId,
			isDefinitive = payload.isDefinitive,
			year = payload.year,
			startDate = payload.startDate,
			endDate = payload.endDate,
			pages = payload.pages,
			isAnnual = payload.annual,
			taskIalId = payload.taskIalId;
		var bindObj = {};
		bindObj.header = {};
		bindObj.header.isAnnual = isAnnual;
		bindObj.header.isDefinitive = isDefinitive;
		bindObj.header.year = year;
		bindObj.header.startDate = startDate;
		bindObj.header.endDate = endDate;
		var subsidiaryInfo = getSubsidiaryInformation(subsidiaryId);
		bindObj.header.subsidiaryInfo = {};
		bindObj.header.subsidiaryInfo.companyLegalName = subsidiaryInfo.companyLegalName;
		bindObj.header.subsidiaryInfo.vatRegNumberLabel = subsidiaryInfo.vatRegNumberLabel;
		bindObj.header.subsidiaryInfo.vatRegNumber = subsidiaryInfo.vatRegNumber;
		bindObj.header.subsidiaryInfo.fiscalCode = subsidiaryInfo.fiscalCode;
		bindObj.header.subsidiaryInfo.atecoActivityCode = subsidiaryInfo.atecoActivityCode;
		bindObj.header.subsidiaryInfo.atecoActivityDescription = subsidiaryInfo.atecoActivityDescription;
		bindObj.header.subsidiaryInfo.companyAddress = subsidiaryInfo.companyAddress;
		var image = file.load({
			id: './IL_general_ledger_templates/CLU_IL_Spacer.png'
		})
		log.debug('image.url', image.url)
		bindObj.spacerImgURL = image.url;
		bindObj.pages = pages;
		/*var template = file.load({
			id: './IL_general_ledger_templates/IL_general_ledger_template.html'
		}).getContents();
		var Template = _.template(template);
		var mergedListHtmlLayout = Template(fixSpecialCharacters(bindObj));
		log.debug('mergedListHtmlLayout.length', mergedListHtmlLayout.length);
		mergedListHtmlLayout = mergedListHtmlLayout.replace(/(\r\n|\n|\r)/gm,"").replace(/> *</g, '><');
		log.debug('mergedListHtmlLayout.length', mergedListHtmlLayout.length);*/
		var fileName = 'GL_AUXILIAR_FILE_' + taskIalId + '_' + new Date().getTime();
		if(isAnnual){
			fileName = 'GL_ANNUAL_AUXILIAR_FILE_' + taskIalId + '_' + new Date().getTime();
		}
		log.debug('mergedListHtmlLayout.length', 'going to create json file - TEST_' + fileName);

		var fileObj = file.create({
			name: fileName + '.json',
			fileType: file.Type.PLAINTEXT,
			contents: JSON.stringify(bindObj)
		});
		fileObj.folder = ialCommons.generateFolderFromPath("/IAL - Documents/IAL - GL Async Csv/");
		var fileId = fileObj.save();
		/*var pdfFile = render.xmlToPdf({
			xmlString: mergedListHtmlLayout
		});
		pdfFile.name = 'TEST_' + fileName;
		pdfFile.folder = ialCommons.generateFolderFromPath("/IAL - Documents/IAL - GL Async Csv/");
		var fileId = pdfFile.save();*/
/*
		var fileObj = file.create({
			name: fileName,
			fileType: file.Type.XMLDOC,
			contents: mergedListHtmlLayout
		});
		fileObj.folder = ialCommons.generateFolderFromPath("/IAL - Documents/IAL - GL Async Csv/");
		var fileId = fileObj.save();*/
		return fileId;
	}

	function createInvokerTask(taskProcessSerial) {
		var scheduledScript = task.create({
			taskType: task.TaskType.SCHEDULED_SCRIPT
		});
		scheduledScript.scriptId = 'customscript_il_gl_invoker_generator';
		scheduledScript.deploymentId = 'customdeploy_il_gl_invoker_generator';
		scheduledScript.params = {
			'custscript_il_task_process_serial_number': taskProcessSerial
		};
		var taskId = scheduledScript.submit();
		return taskId;
	}

	function createPrinterTask(taskProcessSerial) {
		var scheduledScript = task.create({
			taskType: task.TaskType.MAP_REDUCE
		});
		scheduledScript.scriptId = 'customscript_il_gl_pdf_generator';
		scheduledScript.deploymentId = 'customdeploy_il_gl_pdf_generator';
		scheduledScript.params = {
			'custscript_il_pdf_task_proces_serial_num': taskProcessSerial
		};
		var taskId = scheduledScript.submit();
		return taskId;
	}

	function getSubsidiaryInformation(subsidiaryId) {
		var companyInformation;
		var vatRegNumber = '';
		var vatRegNumberLabel = 'Partita Iva:';
		var oneWorld = runtime.isFeatureInEffect({
			feature: "SUBSIDIARIES"
		});
		if (oneWorld) {
			companyInformation = record.load({
				type: 'subsidiary',
				id: subsidiaryId
			});
			vatRegNumber = companyInformation.getValue('federalidnumber');
			var vatRegNumberGroupResult = getVatRegNumberGroup(subsidiaryId);
			if (vatRegNumberGroupResult) {
				vatRegNumber = vatRegNumberGroupResult.vatRegNumber;
				vatRegNumberLabel = 'Partita IVA di Gruppo IVA:';
			}
		} else {
			var companyInformation = config.load({
				type: config.Type.COMPANY_INFORMATION
			});
			vatRegNumber = companyInformation.getValue('employerid');
			var vatRegNumberGroupResult = getVatRegNumberGroup(subsidiaryId);
			if (vatRegNumberGroupResult) {
				vatRegNumber = vatRegNumberGroupResult.vatRegNumber;
				vatRegNumberLabel = 'Partita IVA di Gruppo IVA:';
			}
		}
		var address = companyInformation.getValue('custrecord_clu_il_address');
		var city = companyInformation.getValue('custrecord_clu_il_city');
		var zip = companyInformation.getValue('custrecord_clu_il_zip');
		var state = companyInformation.getValue('state');
		var subsidiaryInformation = {
			name: companyInformation.getValue('name'),
			id: companyInformation.getValue('id'),
			companyLegalName: companyInformation.getValue('legalname'),
			fiscalCode: companyInformation.getValue('custrecord_clu_il21'),
			atecoActivityCode: companyInformation.getValue('custrecord_clu_il22'),
			atecoActivityDescription: companyInformation.getValue('custrecord_clu_il23'),
			address: address,
			city: city,
			zip: zip,
			state: state,
			companyAddress: '',
			vatRegNumber: vatRegNumber,
			vatRegNumberLabel: vatRegNumberLabel
		};
		subsidiaryInformation.companyAddress = address ? (address + ', ') : '';
		subsidiaryInformation.companyAddress += city ? (city + ' ') : '';
		subsidiaryInformation.companyAddress += zip ? (zip + ' - ') : '';
		subsidiaryInformation.companyAddress += state ? (state + ' ') : '';
		return subsidiaryInformation;
	}

	function getVatRegNumberGroup(subsidiaryId) {
		var customrecord_il_vat_groupSearchObj = search.create({
			type: "customrecord_il_vat_group",
			filters: [
				["custrecord_il_vat_group_subsidiary", "anyof", subsidiaryId]
			],
			columns: [
				search.createColumn({
					name: "custrecord_il_vat_group_vat_numb",
					label: "VAT Number"
				}),
				search.createColumn({
					name: "custrecord_il_vat_group_denomination",
					label: "Denomination"
				})
			]
		});
		var result = null;
		var searchResultCount = customrecord_il_vat_groupSearchObj.runPaged().count;
		if (searchResultCount > 1) {
			throw 'VATR0013 - Found ' + searchResultCount + ' subsidiaries with id ' + subsidiaryId
		}
		customrecord_il_vat_groupSearchObj.run().each(function (element) {
			result = {};
			result.vatRegNumber = element.getValue({
				name: "custrecord_il_vat_group_vat_numb",
				label: "VAT Number"
			});
			result.groupDenomination = element.getValue({
				name: "custrecord_il_vat_group_denomination",
				label: "Denomination"
			});
			return false;
		});
		return result;
	}

	function fixSpecialCharacters(obj) {
		var newObj = JSON.stringify(obj)
			.replace(/&/gm, "&amp;")
			.replace(/>/gm, "&gt;")
			.replace(/</gm, "&lt;")
			.replace(/“/gm, "&quot;")
			.replace(/'/gm, "&apos;");
		newObj = JSON.parse(newObj);
		return newObj;
	}

	function getGLLine(payload) {
		var positionElement = payload.positionElement,
			lineCsv = payload.lineCsv,
			rowNumber = payload.rowNumber;
		var mn = ialCommons.getNameWithoutHierarchy(lineCsv[positionElement.mainname_text] ? lineCsv[positionElement.mainname_text] : lineCsv[positionElement.entity_text]);
		var accountName = lineCsv[positionElement.account_name];
		var accountNumber = lineCsv[positionElement.account_number];
		var localizedAccountName = lineCsv[positionElement.account_localizedname];
		var a = '';
		if (localizedAccountName) {
			a = accountNumber + ' ' + ialCommons.getNameWithoutHierarchy(localizedAccountName);
		} else {
			a = accountNumber + ' ' + ialCommons.getNameWithoutHierarchy(accountName);
		}
		var m = getTransactionTypeAdditionalInfoFromType(lineCsv[positionElement.type]);
		var lineObj = {
			rown: rowNumber,
			id: lineCsv[positionElement.internalid],
			l: lineCsv[positionElement.line],
			td: lineCsv[positionElement.trandate],
			tid: lineCsv[positionElement.tranid],
			//t: line.type,
			t_tx: lineCsv[positionElement.type_text],
			a: a && typeof a != 'undefined' ? a.toString().slice(0, 52) : a,
			da: parseFloat(lineCsv[positionElement.debitamount]) || 0,
			ca: parseFloat(lineCsv[positionElement.creditamount]) || 0,
			mn: mn && typeof mn != 'undefined' ? mn.toString().slice(0, 34) : mn,
			m: m && typeof m != 'undefined' ? m.toString().slice(0, 52) : m
		};
		//if (includeMemo == true) {
		var memo = lineCsv[positionElement.memo] ? lineCsv[positionElement.memo] : lineCsv[positionElement.memomain];
		lineObj.m = lineObj.m + (memo ? (' - ' + memo) : '');
		//}
		return lineObj;
	}

	function getGlLines(payload) {
		var rowNumber = payload.rowNumber;
		var transactionsLines = payload.transactionsLines;
		var csvFileId = runtime.getCurrentScript().getParameter({
			name: 'custscript_il_gl_ss_as_srch_res'
		});
		var csvFile = file.load({
			id: csvFileId
		});
		var iterator = csvFile.lines.iterator();
		var header;
		iterator.each(function (element) {
			header = ialCommons.CSVtoArray(element.value);
			return false;
		});
		var positionElements = getPositionElements(header);
		log.debug('Position Elements SS', positionElements);
		var glLines = [];
		iterator.each(function (element) {
			var lineCsv = ialCommons.CSVtoArray(element.value);
			var newLine = getGLLine({
				positionElement: positionElements,
				lineCsv: lineCsv,
				rowNumber: rowNumber,
				transactionsLines: transactionsLines
			});
			var internalid_line = newLine.id + "_" + newLine.l
			if(transactionsLines.indexOf(internalid_line)!= -1){
				rowNumber++;
				glLines.push(newLine);
			}
			return true;
		});
		return {
			glLines: glLines,
			rowNumber: rowNumber
		};
	}

	function foundElementByKeyValue(payload) {
		var array = payload.array,
			key = payload.key,
			value = payload.value;
		return array.filter(function (el) {
			return el[key] == value;
		});
	}

	function getListPositionElementByKeyValue(payload) {
		var array = payload.array,
			key = payload.key,
			value = payload.value;
		return index = array.map(function (el, index) {
			return el[key] == value ? index : ''
		}).filter(String);
	}

	function sumByKey(array, key) {
		var total = array.reduce(function (prev, cur) {
			var sum = ialCommons.roundNumber({
				number: prev + cur[key]
			});
			return sum;
		}, 0);
		return total;
	}

	function getPeriodBindObjPages(payload) {
		var periodLines = payload.periodLines,
			startPageNumber = payload.startPageNumber,
			startCreditAmount = payload.startCreditAmount,
			startDebitAmount = payload.startDebitAmount,
			period = payload.period,
			lastRefreshDateTime = payload.lastRefreshDateTime;
		var i = 0;
		var pages = [];
		while (i < periodLines.length) {
			pages.push(periodLines.slice(i, i += MAX_LINES_PER_PAGE));
		}
		log.debug('pages', pages);
		var periodBindObjPages = [];
		var pageCreditAmount = 0;
		var pageDebitAmount = 0;
		var previousProgressivePageCreditAmount = startCreditAmount;
		var previousProgressivePageDebitAmount = startDebitAmount;
		var progressiveCreditAmount = startCreditAmount;
		var progressiveDebitAmount = startDebitAmount;
		var pageNum = startPageNumber;
		pages.forEach(function (pageLines) {
			log.debug('pageLines', pageLines);
			pageNum++;
			var page = {};
			pageCreditAmount = sumByKey(pageLines, 'ca') || 0;
			log.debug('pageCreditAmount', pageCreditAmount);
			pageDebitAmount = sumByKey(pageLines, 'da') || 0;
			log.debug('pageDebitAmount', pageDebitAmount);
			var newLines = JSON.parse(JSON.stringify(pageLines)).map(function (line) {
				line.da = ialCommons.formatNumber({
					number: line.da
				});
				line.ca = ialCommons.formatNumber({
					number: line.ca
				});

				line.mn = line.mn.toString().slice(0, 34);
				line.a = line.a.toString().slice(0, 52);
				line.m = line.m.toString().slice(0, 52);
				return line;
			});
			page.lines = newLines;
			progressiveCreditAmount += pageCreditAmount;
			progressiveDebitAmount += pageDebitAmount;
			page.progressiveCreditAmount = ialCommons.formatNumber({
				number: progressiveCreditAmount
			});
			page.progressiveDebitAmount = ialCommons.formatNumber({
				number: progressiveDebitAmount
			});
			//FIXME: _roundNum
			page.pageCreditAmount = ialCommons.formatNumber({
				number: _roundNum(pageCreditAmount)
			});
			page.pageDebitAmount = ialCommons.formatNumber({
				number: _roundNum(pageDebitAmount)
			});
			page.previousProgressivePageCreditAmount = ialCommons.formatNumber({
				number: previousProgressivePageCreditAmount
			});
			page.previousProgressivePageDebitAmount = ialCommons.formatNumber({
				number: previousProgressivePageDebitAmount
			});
			previousProgressivePageCreditAmount = progressiveCreditAmount;
			previousProgressivePageDebitAmount = progressiveDebitAmount;
			page.lastRefreshDateTime = lastRefreshDateTime
			page.pageNumber = pageNum;
			periodBindObjPages.push(page);
		});
		if (period.updatePeriod) {
			period.finalPageNumber = pageNum;
		}

		return {
			periodBindObjPages: periodBindObjPages,
			lastCreditAmount: progressiveCreditAmount,
			lastDebitAmount: progressiveDebitAmount,
			finalPageNumber: pageNum
		}
	};

	function getAllTaskRelatedByParentSerialNumber(parentSerialNumber) {
		var customrecord_il_task_queueSearchObj = search.create({
			type: "customrecord_il_task_queue",
			filters: [
				["custrecord_il_task_queue_serial_number", "is", parentSerialNumber],
				"AND",
				["isinactive", "is", "F"]
			],
			columns: [
				search.createColumn({
					name: "name",
					sort: search.Sort.ASC,
					label: "nameTask"
				}),
				search.createColumn({
					name: "internalid",
					label: "internalId"
				}),
				search.createColumn({
					name: "custrecord_il_task_queue_status",
					label: "status"
				}),
				search.createColumn({
					name: "custrecord_il_task_queue_serial_number",
					label: "processSerialNumber "
				}),
				search.createColumn({
					name: "custrecord_il_task_queue_add_data",
					label: "additionalData"
				})
			]
		});
		var getFirtTaskToProcess = function (el, columnResult, labelColums) {
			var result = {
				nameTask: el.getValue(columnResult[labelColums['nameTask']]),
				internalId: el.getValue(columnResult[labelColums['internalId']]),
				status: el.getValue(columnResult[labelColums['status']]),
				processSerialNumber: el.getValue(columnResult[labelColums['processSerialNumber']]),
				additionalData: el.getValue(columnResult[labelColums['additionalData']]),
			};
			return result;
		};
		var taskToProcessResults = ialCommons.getAllResults(customrecord_il_task_queueSearchObj, getFirtTaskToProcess);

		return taskToProcessResults;
	}

	function getJsonDataFromFileContainer(id) {
        var fileObj = file.load({
            id: id
        });
        var data = fileObj.getContents();
        return JSON.parse(data)
    }

	function getAllPeriodsSubsidiaryFiscalYear(glFiscalYear) {
		var customrecord_clu_il_gl_fiscal_periodsSearchObj = search.create({
			type: "customrecord_clu_il_gl_fiscal_periods",
			filters: [
				["custrecord_clu_il_par_gl_subs_fy", "anyof", glFiscalYear],
				"AND",
				["isinactive", "is", "F"]
			],
			columns: [
				search.createColumn({
					name: "internalid",
					join: "CUSTRECORD_CLU_IL_FISCAL_PERIOD",
					sort: search.Sort.ASC,
					label: "periodId"
				}),
				search.createColumn({
					name: "internalid",
					label: "internalId"
				}),
				search.createColumn({
					name: "custrecord_clu_il_fiscal_period",
					label: "fiscalPeriodName"
				}),
				search.createColumn({
					name: "custrecord_clu_il_definitivo",
					label: "definitivo"
				}),
				search.createColumn({
					name: "custrecord_clu_il_final_credit_amount",
					label: "finalCreditAmount"
				}),
				search.createColumn({
					name: "custrecord_clu_il_final_debit_amount",
					label: "finalDebitAmount"
				}),
				search.createColumn({
					name: "custrecord_clu_il_final_page_number",
					label: "finalPageNumber"
				}),
				search.createColumn({
					name: "custrecord_clu_il_final_row_number",
					label: "finalRowNumber"
				}),
				search.createColumn({
					name: "custrecord_clu_il_start_time",
					label: "startDate"
				}),
				search.createColumn({
					name: "custrecord_clu_il_end_date",
					label: "endDate"
				}),
				search.createColumn({
					name: "custrecord_clu_il_gl_period_error",
					label: "Error"
				}),
				search.createColumn({
					name: "custrecord_clu_il_last_refresh",
					label: "LastRefresh"
				}),
				search.createColumn({
					name: "custrecord_clu_il_last_cached",
					label: "LastCached"
				}),
				search.createColumn({
					name: "custrecord_clu_il_gl_last_pdf_creation",
					label: "LastPDFCreation"
				})
			]
		});

		var getGlFiscalPeriod = function (el, columnResult, labelColums) {
			var result = {
				internalId: el.getValue(columnResult[labelColums['internalId']]),
				periodId: el.getValue(columnResult[labelColums['periodId']]),
				startDate: el.getValue(columnResult[labelColums['startDate']]),
				endDate: el.getValue(columnResult[labelColums['endDate']]),
				definitivo: el.getValue(columnResult[labelColums['definitivo']]),
				finalCreditAmount: el.getValue(columnResult[labelColums['finalCreditAmount']]),
				finalDebitAmount: el.getValue(columnResult[labelColums['finalDebitAmount']]),
				finalPageNumber: el.getValue(columnResult[labelColums['finalPageNumber']]),
				finalRowNumber: el.getValue(columnResult[labelColums['finalRowNumber']])
			};
			return result;
		};
		var taskToProcessResults = ialCommons.getAllResults(customrecord_clu_il_gl_fiscal_periodsSearchObj, getGlFiscalPeriod);
		return taskToProcessResults;
	}


	var _roundNum = function (num) {
		return Math.round(num * 100) / 100;
	};

	function getPositionElements(header) {
		var positionElement = {};
		positionElement.internalid = header.indexOf('Internal ID');
		positionElement.line = header.indexOf('Line ID');
		positionElement.trandate = header.indexOf('Date');
		positionElement.tranid = header.indexOf('Document Number');
		positionElement.type_text = header.indexOf('type_text');
		positionElement.account = header.indexOf('Account');
		positionElement.account_name = header.indexOf('account_name');
		positionElement.account_localizedname = header.indexOf('account_localizedname');
		positionElement.account_number = header.indexOf('account_number');
		//positionElement.number = header.indexOf('Number');
		positionElement.debitamount = header.indexOf('Amount (Debit)');
		positionElement.creditamount = header.indexOf('Amount (Credit)');
		//positionElement.register = header.indexOf('Posting');
		//positionElement.register_text = header.indexOf('Subsidiary');
		positionElement.memo = header.indexOf('Memo');
		positionElement.memomain = header.indexOf('Memo (Main)');
		positionElement.mainname_text = header.indexOf('Main Line Name');
		positionElement.entity_text = header.indexOf('Name');
		//positionElement.mainname_text = header.indexOf('Name');
		positionElement.type = header.indexOf('type');
		return positionElement;
	}

	var getTransactionTypeAdditionalInfoFromType = function (tranType) {
		var types = {
			"Estimate": "Offerta",
			"CustInvc": "Fattura vendita",
			"CustCred": "Nota credito cliente",
			"VendBill": "Fattura acquisto",
			"ItemShip": "Bolla di consegna cliente",
			"Journal": "Prima nota",
			"SalesOrd": "Ordine di vendita",
			"CashSale": "Corrispettivo",
			"CashRfnd": "Reso per cassa",
			"CustPymt": "Pagamento",
			"PurchOrd": "Ordine di acquisto",
			"CustRfnd": "Reso finanziario a cliente",
			"VendPymt": "Pagamento fattura acquisto",
			"VendCred": "Nota credito fornitore",
			"CustDep": "Deposito cliente",
			"Deposit": "Deposito",
			"DepAppl": "Deposito in acconto",
			"Build": "Distinta di assemblaggio / montaggio",
			"Unbuild": "Distinta di disassemblaggio / smontaggio",
			"VendCard": "Pagamento carta di credito aziendale",
			"BinWksht": "Lista ubicazioni di magazzino da trasferire",
			"BinTrnfr": "Trasferimento ubicazioni di magazzino",
			"CardRfnd": "Reso con carta di credito",
			"Check": "Assegno",
			"Commissn": "Provvigione",
			"CardChrg": "Carta di credito",
			"FxReval": "Rivalutazione divisa estera",
			"ExpRept": "Elenco spese",
			"InvAdjst": "Aggiornamento inventario",
			"InvDistr": "Distribuzione inventario",
			"InvTrnfr": "Trasferimento inventario",
			"InvWksht": "Scheda inventario",
			"ItemRcpt": "Bolla di consegna fornitore",
			"LiaAdjst": "Aggiornamento passivita'",
			"Opprtnty": "Opportunita'",
			"Paycheck": "Pagamento paghe",
			"YtdAdjst": "Aggiornamento paghe",
			"LiabPymt": "Verifica passivita' paghe",
			"RtnAuth": "Autorizzazione reso",
			"TaxPymt": "Pagamento tasse vendita",
			"CustChrg": "Estratto conto spese",
			"TaxLiab": "Pagamento tasse",
			"Transfer": "Trasferimento ",
			"VendAuth": "Autorizzazione reso a fornitore",
			"WorkOrd": "Ordine di produzione",
			"WOIssue": "Invio da ordine di lavoro",
			"WOClose": "Chiusura ordine di lavoro",
			"WOCompl": "Completamento ordine di lavoro",
			"GLAdj": "Prima Nota di Aggiustamento",
			"PEJrnl": "Prima Nota"
		};
		return types[tranType] || ('Prima Nota ' + tranType);
	};

	return {
		execute: execute
	}
});