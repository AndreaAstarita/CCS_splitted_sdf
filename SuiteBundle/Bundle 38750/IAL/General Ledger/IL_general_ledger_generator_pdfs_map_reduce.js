/**
 *@NApiVersion 2.0
 *@NScriptType MapReduceScript
 */
define(['N/search', 'N/runtime', 'N/file', 'N/render', 'N/config', 'N/task', 'N/record', 'N/format', 'N/xml', 'N/url', 'N/https', '../utils/IL_commons', '../utils/underscore.min.js'], function (search, runtime, file, render, config, task, record, format, xml, url, https, ialCommons) {

	function getInputData() {
		try {
			log.debug('Map/Reduce asyncSearchResultFile', 'Start');
			var ScriptObj = runtime.getCurrentScript();
			var taskSerialNum = ScriptObj.getParameter({
				name: 'custscript_il_pdf_task_proces_serial_num'
			});
			log.debug('debug', 'taskSerialNum: ' + taskSerialNum);

			if (taskSerialNum && taskSerialNum != null) {
				var queueData = getQueueRecData(taskSerialNum);
				if(queueData.length>0) {
					log.debug('queueData', queueData);
					var queueAdditionalInfo = queueData[0].queueAdditionalInfo;
					log.debug('queueAdditionalInfo', queueAdditionalInfo);
					var params = queueAdditionalInfo.params;
					var xmlFilesData = [];
					params.subsidiaryName = ialCommons.getNameWithoutHierarchy(params.subsidiaryName).substring(0, 99);
					var yearN = params.fiscalYearTxt.replace('FY ', '');
					var monthFolderId = ialCommons.generateFolderFromPath("/IAL - Documents/IAL - GL Pdfs/GL_PDF_" + params.subsidiaryName + '/' + yearN + '/' + params.periodName + '/');
					var fileName = 'GL-v2-' + params.subsidiary + '-' + params.fiscalYearId + '-' + params.periodId;
					deleteAlreadyCreatedPdfs(fileName);
					for (var i = 0; i < queueData.length; i++) {
						log.debug('debug', 'xmlFiles[' + i + ']: ' + queueData[i].queueAdditionalInfo.xmlFiles[0]);
						fileName = 'GL-v2-' + params.subsidiary +
							'-' + params.fiscalYearId +
							'-' + params.periodId +
							'-' + ialCommons.formatted_string('00000', i + 1, 'l') +
							'-' + params.periodName.replace(' ', '_') + '.pdf';
						log.debug('debug', 'fileName: ' + fileName);
						var obj = {};
						obj.lastRefresh = params.refreshDate;
						obj.periodId = params.periodId;
						obj.id = queueData[i].queueAdditionalInfo.xmlFiles[0];
						obj.fileName = fileName;
						obj.folder = monthFolderId;
						obj.taskId = queueData[i].internalid;
						xmlFilesData.push(obj);
					}

					if (params.createAnnualGL == true) {
						var x = params.allPeriods.indexOf(params.periodId) + 1;
						var y = 1;
						var annualFolderId = ialCommons.generateFolderFromPath("/IAL - Documents/IAL - GL Pdfs/GL_PDF_" + params.subsidiaryName + '/' + yearN + '/' + params.fiscalYearTxt + '/');
						for (var i = 0; i < queueData.length; i++) {
							log.debug('debug', 'annualXmlFiles[' + i + ']: ' + queueData[i].queueAdditionalInfo.annualXmlFiles[0]);
							fileName = 'GL-v2-' + params.subsidiary +
								'-' + params.fiscalYearId +
								'-' + params.periodFrom +
								'-' + params.periodTo +
								'-' + ialCommons.formatted_string('00', x, 'l') +
								'-' + ialCommons.formatted_string('00000', y++, 'l') +
								'-' + params.fiscalYearTxt.replace(' ', '_') +
								'-' + params.periodName.split(' ')[0] + '.pdf';
							log.debug('debug', 'fileName: ' + fileName);
							var obj = {};
							obj.isAnnual = true;
							obj.lastRefresh = params.refreshDate;
							obj.periodId = params.periodId;
							obj.startPeriod = params.periodFrom;
							obj.endPeriod = params.periodTo;
							obj.id = queueData[i].queueAdditionalInfo.annualXmlFiles[0];
							obj.fileName = fileName;
							obj.folder = annualFolderId;
							obj.taskId = queueData[i].internalid;
							xmlFilesData.push(obj);
						}
					}
					return xmlFilesData;
				}else{
					log.audit('End', 'No files to create - task: ' + taskSerialNum);
				}
			}

		} catch (error) {
			log.error('error', error);
		}
	}

	function map(context) {
		log.debug('Map Context', context);
		try {
			context.write({
				key: context.key,
				value: JSON.parse(context.value)
			});

		} catch (error) {
			log.error('ERROR_GL_GENEARATOR_PDF_FILES', error.toString());
			var STATUS_TASK_IAL_ERROR = 4;
			record.submitFields({
				type: "customrecord_il_task_queue",
				id: xmlFileObj.taskId,
				values: {
					custrecord_il_task_queue_status: STATUS_TASK_IAL_ERROR,
					custrecord_il_task_queue_tech_memo: error.toString()
				}
			});
		}
	}

	function reduce(context) {
		try {
			log.debug('reduce', context);
			log.debug('reduce key', context.key);
			log.debug('reduce values', context.values);
			var jsonFileObj = JSON.parse(context.values[0]);
			log.debug('reduce jsonFileObj', JSON.stringify(jsonFileObj));
			log.debug('reduce Context', 'Going to load json File');
			var startTimeLoad = new Date().getTime();
			var jsonContent = file.load({
				id: jsonFileObj.id
			}).getContents();
			jsonContent = JSON.parse(jsonContent);
			var endTimeLoad = new Date().getTime();

			log.debug('reduce Context', 'File Loaded in ' + ((endTimeLoad - startTimeLoad) / 100) + ' sec');

			var template = file.load({
				id: './IL_general_ledger_templates/IL_general_ledger_template.html'
			}).getContents();
			var Template = _.template(template);
			log.debug('mergedListHtmlLayout.length', 'Going to merge template!');
			var mergedListHtmlLayout = Template(fixSpecialCharacters(jsonContent));
			log.debug('mergedListHtmlLayout.length', mergedListHtmlLayout.length);
			mergedListHtmlLayout = mergedListHtmlLayout.replace(/(\r\n|\n|\r)/gm, "").replace(/> *</g, '><');
			log.debug('mergedListHtmlLayout.length', mergedListHtmlLayout.length);

			var pdfFile = render.xmlToPdf({
				xmlString: mergedListHtmlLayout
			});
			pdfFile.name = jsonFileObj.fileName;
			pdfFile.folder = jsonFileObj.folder;

			var description = {
				"startPeriod": jsonFileObj.periodId,
				"lastRefresh": jsonFileObj.lastRefresh,
				"isAuto": true
			};
			if (jsonFileObj.isAnnual) {
				description.startPeriod = jsonFileObj.startPeriod;
				description.endPeriod = jsonFileObj.endPeriod;
			}

			pdfFile.description = JSON.stringify(description);
			var createdFileId = pdfFile.save();

			var endTimePdf = new Date().getTime();
			log.debug('reduce Context', 'PDF Generated in ' + ((endTimePdf - endTimeLoad) / 100) + ' sec');

			log.debug('reduce Context', 'PDF created successfully - name: ' + jsonFileObj.fileName + ' - id: ' + createdFileId);

			var STATUS_TASK_IAL_PROCESSED = 3;
			record.submitFields({
				type: "customrecord_il_task_queue",
				id: jsonFileObj.taskId,
				values: {
					custrecord_il_task_queue_status: STATUS_TASK_IAL_PROCESSED
				}
			});
		} catch (error) {
			log.error('ERROR_GL_GENEARATOR_PDF_FILES', error.toString());
			var STATUS_TASK_IAL_ERROR = 4;
			record.submitFields({
				type: "customrecord_il_task_queue",
				id: xmlFileObj.taskId,
				values: {
					custrecord_il_task_queue_status: STATUS_TASK_IAL_ERROR,
					custrecord_il_task_queue_tech_memo: error.toString()
				}
			});
		}
	}

	function summarize(context) {
		try {
			log.debug('Summary Context', context);
			var ScriptObj = runtime.getCurrentScript();
			var taskSerialNum = ScriptObj.getParameter({
				name: 'custscript_il_pdf_task_proces_serial_num'
			});
			var addData = ScriptObj.getParameter({
				name: 'custscript_gl_pdf_gen_add_data'
			});
			deleteSavedSearches('customsearch_il_gl_ids_');
			deleteSavedSearches('customsearch_zz_il_gl_');
			var ssParams = {};
			log.debug('debug', 'taskSerialNum: ' + taskSerialNum);
			log.debug('debug', 'typeof taskSerialNum: ' + typeof taskSerialNum);
			if (taskSerialNum && taskSerialNum != null) {
				log.debug('debug', 'inside if taskSerialNum: ' + taskSerialNum);
				var queueData = getQueueRecData(taskSerialNum);
				ssParams = queueData[0].queueAdditionalInfo.params;
			} else {
				log.debug('debug', 'inside ELSE');
				log.debug('debug', 'ssParams: ' + JSON.stringify(ssParams));
				if (Object.keys(ssParams) == 0) {
					if (addData) {
						log.debug('debug', 'addData: ' + JSON.stringify(addData));
						ssParams = JSON.parse(addData);
					}else{
						log.debug('debug', 'addData is missing: ' + addData);
					}
				}
			}
			log.debug('debug', 'ssParams: ' + JSON.stringify(ssParams));
			if (ssParams.periodsToProcess) {
				var firstNotProcessedPeriod = null;
				for (var accPer in ssParams.periodsToProcess) {
					if (firstNotProcessedPeriod == null) {
						if (ssParams.periodsToProcess[accPer] == false) {
							firstNotProcessedPeriod = accPer;
						}
					}
				}
				if (firstNotProcessedPeriod != null) {
					ssParams.periodsToProcess[firstNotProcessedPeriod] = true;
					ssParams.periodId = firstNotProcessedPeriod;
					ssParams.subsidiaryName = encodeURIComponent(ssParams.subsidiaryName);
					log.debug('debug', 'Going to run again the suitelet with ssParams: ' + JSON.stringify(ssParams));
					try {
						var suiteletUrl = url.resolveScript({
							scriptId: 'customscript_il_gl_suitelet_invoker',
							deploymentId: 'customdeploy_il_gl_suitelet_invoker',
							returnExternalUrl: true
						}) + '&ssParams=' + JSON.stringify(ssParams);
						log.debug('debug', 'suiteletUrl: ' + suiteletUrl);
						var response = https.get({
							url: suiteletUrl
						});
					} catch (exc) {
						log.debug('error', 'exc: ' + exc);
					}
					log.debug('debug', 'response: ' + JSON.stringify(response));
				} else {
					log.debug('debug', 'No more periods to process - ssParams: ' + JSON.stringify(ssParams));
				}
			}

		} catch (error) {
			log.error('Reduce/Error', error);
		}
	}

	function fixSpecialCharacters(obj) {
		log.debug(' fixSpecialCharacters(obj)', obj);
		var newObj = JSON.stringify(obj)
			.replace(/&/gm, "&amp;")
			.replace(/>/gm, "&gt;")
			.replace(/</gm, "&lt;")
			.replace(/“/gm, "&quot;")
			.replace(/'/gm, "&apos;");
		newObj = JSON.parse(newObj);
		return newObj;
	}

	function deleteAlreadyCreatedPdfs(fileName) {
		var pdfSrch = search.create({
			type: 'file',
			filters: [
				['name', 'startswith', fileName]
			],
			columns: ['internalid']
		});

		var fileIds = [];
		pdfSrch.run().each(function (result) {
			fileIds.push(result.getValue('internalid'));
			return true;
		});
		for (var i = 0; i < fileIds.length; i++) {
			file.delete({
				id: fileIds[i]
			});
		}
	}

	function deleteSavedSearches(srchId) {
		var searchExists = search.create({
			type: "savedsearch",
			filters: ["id", "startswith", srchId],
			columns: [
				search.createColumn({
					name: "id",
					label: "id"
				})
			]
		});
		var searchExistsResultCount = searchExists.runPaged().count;
		log.audit("searchExistsResultCountj", searchExistsResultCount);

		if (searchExistsResultCount > 0) {
			searchExists.run().each(function (element) {
				var searchId = element.getValue({
					name: "id"
				});
				search.delete({
					id: searchId
				});

				return true;
			});
		}
	}

	function getQueueRecData(taskNum) {
		log.debug('debug', 'inside function getQueueRecData taskNum: ' + taskNum);
		var customrecord_il_task_queueSearchObj = search.create({
			type: "customrecord_il_task_queue",
			filters: [
				["custrecord_il_task_queue_serial_number", "is", taskNum],
				"AND",
				["isinactive", "is", "F"]
			],
			columns: [
				search.createColumn({
					name: "internalid",
					label: "Internal ID"
				}),
				search.createColumn({
					name: "name"
				}),
				search.createColumn({
					name: "custrecord_il_task_queue_add_data"
				})
			]
		});
		var xmlFiles = [];
		customrecord_il_task_queueSearchObj.run().each(function (element) {
			var addInfo = element.getValue({
				name: "custrecord_il_task_queue_add_data"
			});
			var internalid = element.getValue({
				name: "internalid"
			});
			var obj = {
				internalid: internalid,
				queueAdditionalInfo: JSON.parse(addInfo)
			}
			xmlFiles.push(obj);
			return true;
		});

		return xmlFiles;
	}

	return {
		getInputData: getInputData,
		map: map,
		reduce: reduce,
		summarize: summarize
	}
});