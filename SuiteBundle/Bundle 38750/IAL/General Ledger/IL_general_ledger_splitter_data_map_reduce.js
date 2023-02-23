/**
 *@NApiVersion 2.0
 *@NScriptType MapReduceScript
 */
define(['N/search', 'N/runtime', 'N/file', 'N/render', 'N/config', 'N/task', 'N/record', 'N/format', 'N/xml', 'N/url', 'N/https', 'N/cache', '../utils/IL_commons', '../utils/underscore.min.js'], function (search, runtime, file, render, config, task, record, format, xml, url, https, cache, ialCommons) {

	function getInputData() {
		try {
			log.debug('Map/Reduce asyncSearchResultFile', 'Start');
			var ScriptObj = runtime.getCurrentScript();
			var invoker_Add_Data = ScriptObj.getParameter({
				name: 'custscript_il_gl_ss_ids_add_data'
			});
			if(typeof invoker_Add_Data == 'string'){
				invoker_Add_Data = JSON.parse(invoker_Add_Data);
			}
			var ssParams = invoker_Add_Data;
			log.debug('ssParams', ssParams);

			var isAdjustmentPeriod = ssParams.isAdjPeriod;

			var myCache = cache.getCache({
				name: 'il_gl_nolines',
				scope: cache.Scope.PUBLIC
			});
			if(isAdjustmentPeriod == false) {
				var csvFileId = ScriptObj.getParameter({
					name: 'custscript_il_gl_ss_ids_res'
				});
				log.debug('Map/Reduce csvFileId', csvFileId);
				var entriesLines = getLinesIdEntries(csvFileId);
				log.debug('Map/Reduce entriesLines', entriesLines);
				log.debug('Map/Reduce entriesLines.length', entriesLines.length);
				var proccessSerialNumber = 'GL_' + Math.random().toString(36).substring(7).toUpperCase() + Date.now();
				if (entriesLines.length > 0) {
					var folder = ialCommons.generateFolderFromPath("/IAL - Documents/IAL - GL Async Csv/");
					log.debug('folder', folder);
					for (i = 0, k = 0; i < entriesLines.length; k++) {
						var entriesLineSet = entriesLines.slice(i, i += 33990);
						var fileContainerId = createFileContainer(entriesLineSet, proccessSerialNumber, folder);
						createIAlTask(fileContainerId, proccessSerialNumber, invoker_Add_Data);
					}
					return [proccessSerialNumber];
				}
				myCache.put({
					key: 'il_gl_nolines',
					value: entriesLines.length == 0 ? 'T' : 'F'
				});
			}else{
				myCache.put({
					key: 'il_gl_nolines',
					value: 'T'
				});
			}
		} catch (error) {
			log.error('GL_ERROR_TASK_INVOKER', error);
		}
	}

	function map(context) {
		try {
			log.debug('Map context', context);
			var value = JSON.parse(context.value);
			var taskId = createInvokerTask(value);
		} catch (error) {
			log.error('GL_ERROR_TASK_INVOKER', error);
		}
	}

	function reduce(context) {

	}

	function summarize(summary) {
		try {
			log.debug('Summary','>>>>>>>');

			var noLinesCache = cache.getCache({
				name: 'il_gl_nolines',
				scope: cache.Scope.PUBLIC
			});
			var noLines = noLinesCache.get({
				key: 'il_gl_nolines'
			}) == 'T';
			noLinesCache.remove({
				key: 'il_gl_nolines'
			});

			log.debug('Summary','noLines: ' + noLines);

			if(noLines==true) {
				var ScriptObj = runtime.getCurrentScript();
				var invoker_Add_Data = ScriptObj.getParameter({
					name: 'custscript_il_gl_ss_ids_add_data'
				});
				if (typeof invoker_Add_Data == 'string') {
					invoker_Add_Data = JSON.parse(invoker_Add_Data);
				}

				var ssParams = invoker_Add_Data;

				if (ssParams.periodsToProcess) {
					log.debug('Map/Reduce ssParams.periodsToProcess', ssParams.periodsToProcess);
					var firstNotProcessedPeriod = null;

					var currentPeriod;
					var keys = Object.keys(ssParams.periodsToProcess);
					for (var accPer in ssParams.periodsToProcess) {
						if (firstNotProcessedPeriod == null) {
							if (ssParams.periodsToProcess[accPer] == false) {
								firstNotProcessedPeriod = accPer;
							}
						}
						if (ssParams.periodsToProcess[accPer] == true) {
							currentPeriod = accPer;
						}
					}
					log.debug('Map/Reduce firstNotProcessedPeriod', firstNotProcessedPeriod);
					log.debug('Map/Reduce currentPeriod', currentPeriod);
				}

				var currentPeriodIndex = ssParams.allPeriods.indexOf(currentPeriod);
				log.debug('Map/Reduce currentPeriodIndex', currentPeriodIndex);
				var previousPeriodIndex, previousPeriodAccId, previousPeriodId;
				if (typeof ssParams.allPeriods[currentPeriodIndex - 1] != 'undefined') {
					previousPeriodAccId = ssParams.allPeriods[currentPeriodIndex - 1];
					var currentPeriodId;
					var periodSrch = search.create({
						type: "customrecord_clu_il_gl_fiscal_periods",
						filters: [
							["custrecord_clu_il_fiscal_period", "is", currentPeriod],
							"OR",
							["custrecord_clu_il_fiscal_period", "is", previousPeriodAccId],
						],
						columns: [
							search.createColumn({
								name: "internalid"
							}),
							search.createColumn({
								name: "custrecord_clu_il_fiscal_period"
							})
						]
					}).run().each(function (result) {
						var accPer = result.getValue({name: 'custrecord_clu_il_fiscal_period'});
						var perId = result.getValue({name: 'internalid'});

						if (previousPeriodAccId == accPer) {
							previousPeriodId = perId;
						}

						if (currentPeriod == accPer) {
							currentPeriodId = perId;
						}
						return true;
					});
					log.debug('Map/Reduce currentPeriodId', currentPeriodId);

					var prevPerData = search.lookupFields({
						type: 'customrecord_clu_il_gl_fiscal_periods',
						id: previousPeriodId,
						columns: ['custrecord_clu_il_final_credit_amount', 'custrecord_clu_il_final_debit_amount', 'custrecord_clu_il_final_page_number', 'custrecord_clu_il_final_row_number']
					});
					log.debug('Map/Reduce previousPeriodAccId', previousPeriodAccId);
					log.debug('Map/Reduce prevPerData', JSON.stringify(prevPerData));
					record.submitFields({
						type: "customrecord_clu_il_gl_fiscal_periods",
						id: currentPeriodId,
						values: {
							custrecord_clu_il_final_credit_amount: prevPerData.custrecord_clu_il_final_credit_amount,
							custrecord_clu_il_final_debit_amount: prevPerData.custrecord_clu_il_final_debit_amount,
							custrecord_clu_il_final_page_number: prevPerData.custrecord_clu_il_final_page_number,
							custrecord_clu_il_final_row_number: prevPerData.custrecord_clu_il_final_row_number,
						}
					});

					log.debug('Map/Reduce prevPerData', prevPerData);
				}

				log.debug('Map/Reduce Going to run pdf Generator', '');
				log.debug('ssParams', ssParams);
				var scheduledScript = task.create({
					taskType: task.TaskType.MAP_REDUCE
				});
				scheduledScript.scriptId = 'customscript_il_gl_pdf_generator';
				scheduledScript.deploymentId = 'customdeploy_il_gl_pdf_generator';
				scheduledScript.params = {
					'custscript_gl_pdf_gen_add_data': JSON.stringify(ssParams)
				};
				var taskId = scheduledScript.submit();
				log.debug('', 'END');
			}
		} catch (error) {
			log.debug('error', error);
		}
	}

	function getPositionElements(header) {
		var positionElement = {};
		positionElement.IDS = header.indexOf('IDS');
		return positionElement;
	}

	function getLinesIdEntries(csvFileId) {
		var csvFile = file.load({
			id: csvFileId
		});
		var iterator = csvFile.lines.iterator();
		var header;
		var entriesLines = [];
		iterator.each(function (element) {
			header = ialCommons.CSVtoArray(element.value);
			return false;
		});
		var positionElements = getPositionElements(header);

		iterator.each(function (element) {
			var transactionElement = ialCommons.CSVtoArray(element.value);
			if (transactionElement && typeof transactionElement != 'undefined') {
				var ids = transactionElement[positionElements.IDS];
				entriesLines.push(ids);
			}
			return true;
		});

		return entriesLines;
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

	function createIAlTask(fileId, proccessSerialNumber, invoker_Add_Data){
		var TYPE_TASK_GENERAL_LEGDER = 1;
		var taskRecord = record.create({
			type: 'customrecord_il_task_queue',
		});
		taskRecord.setValue('custrecord_il_task_queue_type', TYPE_TASK_GENERAL_LEGDER);
		taskRecord.setValue('custrecord_il_task_queue_data_container', fileId);
		taskRecord.setValue('custrecord_il_task_queue_serial_number', proccessSerialNumber);
		var obj = {};
		obj.params = invoker_Add_Data;
		taskRecord.setValue('custrecord_il_task_queue_add_data', JSON.stringify(obj));
		var taskId = taskRecord.save();
		log.debug('task creation', 'task created id: ' + taskId + 'serialNum: ' + proccessSerialNumber);
		return taskId;
	}

	function createFileContainer(entriesLineSet, proccessSerialNumber, folder){
		var obj = {};
		obj.idList = entriesLineSet;
		var fileObj = file.create({
			name: 'DATA_' + proccessSerialNumber + '_' + k + '.txt',
			fileType: file.Type.PLAINTEXT,
			contents: JSON.stringify(obj)
		});
		fileObj.folder = folder
		var fileId = fileObj.save();
		return fileId;
	}

	return {
		getInputData: getInputData,
		map: map,
		reduce: reduce,
		summarize: summarize
	}
});