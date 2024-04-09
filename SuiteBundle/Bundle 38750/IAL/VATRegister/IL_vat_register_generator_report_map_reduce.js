/**
 *@NApiVersion 2.0
 *@NScriptType MapReduceScript
 */
define(['N/search', 'N/runtime', 'N/file', 'N/render', 'N/config', 'N/task', 'N/record', 'N/format', 'N/xml', '../utils/IL_commons', '../utils/underscore.min.js'], function (search, runtime, file, render, config, task, record, format, xml, ialCommons) {

	var MAX_LINES_PER_PAGE = 22; //todo
	var MAX_PAGES_PER_FILE = 1000; //todo : original 1000
	var MAX_LINES_PER_XLS_FILE = 8000; // original 8000
	var PURCHASE_SECTIONAL_TYPE = 9;

	var _updateScriptStatus = function (scriptStatus, registerId, periodId, status) {
		if (scriptStatus[registerId]) {
			if (scriptStatus[registerId].periods) {
				if (scriptStatus[registerId].periods[periodId]) {
					scriptStatus[registerId].periods[periodId].status = status;
				}
			} else {
				scriptStatus[registerId].periods = {};
				scriptStatus[registerId].periods[periodId] = {};
				scriptStatus[registerId].periods[periodId].status = status;
			}
		} else {
			scriptStatus[registerId] = {};
			scriptStatus[registerId].periods = {};
			scriptStatus[registerId].periods[periodId] = {};
			scriptStatus[registerId].periods[periodId].status = status;
		}

		return scriptStatus;
	}

	var stringToDate = function (d) {
		var comps = d.split("/");
		day = parseInt(comps[0], 10);
		month = parseInt(comps[1], 10) - 1;
		year = parseInt(comps[2], 10);
		return new Date(year, month, day);
	}

	var getQuarterText = function(quarterText, periodText){
		if(quarterText && periodText) {
			var quarterSplitted = quarterText.split(' ');
			var periodText = periodText.toLowerCase().split(' ')[0];
			switch(periodText) {
				case 'jan': case 'feb': case 'mar':
					quarterSplitted[0] = "Q1";
					break;
				case 'apr': case 'may': case 'jun':
					quarterSplitted[0] = "Q2";
					break;
				case 'jul': case 'aug': case 'sep':
					quarterSplitted[0] = "Q3";
					break;
				case 'oct': case 'nov': case 'dec':
					quarterSplitted[0] = "Q4";
					break;
				default:
					quarterSplitted[0] = "";
			}
			quarterText = quarterSplitted.join(' ');
			return quarterText;
		}else{
			return '';
		}
	}

	function getInputData() {
		try {
			log.debug('Map/Reduce asyncSearchResultFile', 'Start');
			var ScriptObj = runtime.getCurrentScript();
			var invokerFileId = ScriptObj.getParameter({
				name: 'custscript_il_ss_as_file'
			});
			var auxiliarPagesNumber = +ScriptObj.getParameter({
				name: 'custscript_il_bigd_auxiliar_pages'
			}) || 100; // valore originale: 500 - AA: Diminuendo il valore si previene il problema del SSS_FILE_CONTENT_SIZE_EXCEEDED sui PDF.
			var invokerStrategyFile = file.load({
				id: invokerFileId
			});
			var invokerStrategy = JSON.parse(invokerStrategyFile.getContents());
			var isYearlyVersionDefinitive = invokerStrategy.isYearlyVersionDefinitive;
			var subsidiary = invokerStrategy.subsidiary;
			var bigSummaryVersion = invokerStrategy.bigSummaryVersion;
			var registerId = invokerStrategy.registerId;
			var isTaxRepresentation = invokerStrategy.isTaxRepresentation;
			var solarYear = invokerStrategy.solarYear;
			var isZeroLineEnable = invokerStrategy.isZeroLineEnable;
			var useDedicatedSectionReverseCharge = invokerStrategy.useDedicatedSectionReverseCharge;
			var lastUpdate = invokerStrategy.lastUpdate;
			var year = invokerStrategy.year;
			var isYearlyVersion = invokerStrategy.isYearlyVersion;
			var startNumberBySetionalObj = invokerStrategy.startNumberBySetionalObj;
			var startNumberBySetionalSingleSectionalObj = invokerStrategy.startNumberBySetionalSingleSectionalObj;
			var vatSummaryObj = invokerStrategy.vatSummaryObj;
			var vatSummarySingleSectionalObj = invokerStrategy.vatSummarySingleSectionalObj;
			var solarPeriods = invokerStrategy.solarPeriods;
			var registerFiles = invokerStrategy.registerFiles;
			var folderAuxiliarFiles = invokerStrategy.folderAuxiliarFiles;
			var vatRegisterFilesFolder = invokerStrategy.vatRegisterFilesFolder;
			var vatSettlementFolder = invokerStrategy.vatSettlementFolder;
			var currentStrategyElement = invokerStrategy.currentStrategyElement;
			var lastPeriodBySectional = invokerStrategy.lastPeriodBySectional;
			var purchaseDefaultSectionalObj = searchPurchaseDefaultSectional(subsidiary, solarYear);

			//TODO: IVA di Gruppo;
			var oneWorld = runtime.isFeatureInEffect({
				feature: "SUBSIDIARIES"
			});
			var isControlled = false;
			var isController = false;
			var taxPeriodId = currentStrategyElement.taxPeriodId;
			var taxPeriodName = currentStrategyElement.taxPeriodName;
			var isDefinitive = currentStrategyElement.isDefinitive;
			var totalBalanceControlledSubsidiaries = "";
			var solarPeriodsAmountsObj = "";
			var subsidiaryControllerName;
			var subsidiaryControllerVatRegNumber;
			var periodTranslate;
			if (oneWorld) {
				var subsidiariesInfo = search.lookupFields({
					type: 'subsidiary',
					id: subsidiary,
					columns: ['custrecord_il_group_vat_parent', 'custrecord_il_is_group_vat_parent']
				});
				log.debug('Salvo subsidiariesInfo', subsidiariesInfo);
				if (subsidiariesInfo.custrecord_il_group_vat_parent.length > 0) {
					isControlled = true //FIXME: Capire da dove prendere questo valore;
					subsidiaryControllerId = subsidiariesInfo.custrecord_il_group_vat_parent[0].value
					var subsidiaryControllerInfo = search.lookupFields({
						type: 'subsidiary',
						id: subsidiaryControllerId,
						columns: ['taxidnum', 'legalname']
					});
					subsidiaryControllerName = subsidiaryControllerInfo.legalname;
					subsidiaryControllerVatRegNumber = subsidiaryControllerInfo.taxidnum;
					periodTranslate = translatePeriodName(taxPeriodName);
				}
				isController = subsidiariesInfo.custrecord_il_is_group_vat_parent;
				if(isController){
					var subsidiariesControlled = getControlledSubsidiaries(subsidiary);
					var solarYearInfo = search.lookupFields({
						type: 'customrecord_clu_il_subsid_solaryear',
						id: solarYear,
						columns: ['custrecord_clu_il_vat_fiscal_year']
					});
					var fiscalYear = solarYearInfo.custrecord_clu_il_vat_fiscal_year;
					var solarPeriodsAmountsObj = getSolarsPeriodsAmountSubsidiaries(fiscalYear, taxPeriodId, subsidiariesControlled);
					log.debug('Salvo solarPeriodsAmountsObj', solarPeriodsAmountsObj);
					totalBalanceControlledSubsidiaries = 0;
					solarPeriodsAmountsObj.forEach(function (element) {
						totalBalanceControlledSubsidiaries = totalBalanceControlledSubsidiaries + +element.balance;
					});
				}
			}
			log.debug('Salvo totalBalanceControlledSubsidiaries', totalBalanceControlledSubsidiaries);
			// var scriptStatus = search.lookupFields({
			//     type: 'customrecord_clu_il_subsid_solaryear',
			//     id: solarYear,
			//     columns: ['custrecord_clu_il_vat_script_status']
			// });
			// if (scriptStatus) {
			//     log.debug('Map/Reduce asyncSearchResultFile', 'JSON.parse(scriptStatus)');
			//     scriptStatus = JSON.parse(scriptStatus.custrecord_clu_il_vat_script_status);
			// }

			log.debug('Salvo currentStrategyElement', currentStrategyElement);
			var csvFileId = ScriptObj.getParameter({
				name: 'custscript_il_ss_as_srch_res'
			});
			log.debug('Map/Reduce csvFileId', csvFileId);
			var invoiceFile = file.load({
				id: csvFileId
			});
			var iterator = invoiceFile.lines.iterator();
			var header;
			var entriesLines = [];
			iterator.each(function (element) {
				header = CSVtoArray(element.value);
				return false;
			});
			var positionElements = getPositionElements(header);
			log.debug('Position Elements SS', positionElements);
			var txCount = 0;
			iterator.each(function (element) {
				var transactionElement = CSVtoArray(element.value);
				if (transactionElement && typeof transactionElement != 'undefined') {
					getVatLines(positionElements, transactionElement, entriesLines, purchaseDefaultSectionalObj, isZeroLineEnable);
					txCount++;
				}
				return true;
			});
			log.debug('Transactions Qty', txCount);
			log.debug('EntriesLines Qty', entriesLines.length);
			if (entriesLines.length > 0) {
				//This mirror is only forn the 2022
				if(+year >= 2022){
					var mirrorLines = [];
					entriesLines.forEach(function (line) {
						if (line.isReverseCharge) {
							var mirrorLine = JSON.parse(JSON.stringify(line));
							mirrorLine.sectional_text = getSectionalNameMirror(mirrorLine.sectional_text);
							mirrorLine.vatType_text = 'Integrazioni/Autofatture';
							mirrorLine.causale = 'Integrazioni/Autofatture da ' + mirrorLine.causale;
							mirrorLine.groupIAL = mirrorLine.groupIAL + '#MIRROR';
							mirrorLine.deductibleVatAmount = +mirrorLine.deductibleVatAmount + +mirrorLine.nonDeductibleVatAmount;
							mirrorLine.nonDeductibleVatAmount = 0;
							mirrorLines.push(mirrorLine);
						}
					});
					entriesLines = entriesLines.concat(mirrorLines);
				}
				
				var taxCodeInformation = getTaxCodeInfo();
				log.debug('taxCodeInformation', taxCodeInformation);
				for (var i = 0; i < entriesLines.length; i++) {
					var excludeLipe = taxCodeInformation[entriesLines[i].taxCodeId].excludeLipe;
					entriesLines[i].excludeLipe = excludeLipe;
				}

				var entriesGroupedBySectional = groupEntriesByIALFields(entriesLines, 'groupIAL');
				//Vat Summary of the current period element sample: only gen
				var vatSummaryForCurrentPeriodObj = groupAndSummaryEntriesByVatType(entriesLines, 'vatType_text', null);

				var newVatSummaryAggregatorSingleSectional = groupAndSummaryEntriesByVatType(entriesLines, 'sectional', vatSummarySingleSectionalObj);
				//Si raggruppa e summa per tutti messi del file di strategia nella seguente funzione per la generazione della Summary Page del periodo
				var vatSummaryAggregatorObj = groupAndSummaryEntriesByVatType(entriesLines, 'vatType_text', vatSummaryObj);

				//TODO: Vat settlement manca generare file _getVATSettlement(params)

				// scriptStatus = _updateScriptStatus(scriptStatus, registerId, currentStrategyElement.internalId, 'Generating VAT Settlement');
				// log.debug('Map/Reduce asyncSearchResultFile', 'submitFields(scriptStatus) - ' + JSON.stringify(scriptStatus));
				// record.submitFields({
				//     type: 'customrecord_clu_il_subsid_solaryear',
				//     id: solarYear,
				//     values: {
				//         custrecord_clu_il_vat_script_status: JSON.stringify(scriptStatus)
				//     }
				// });

				var periods = _getListOfSolarPeriods({
					periodsIds: [currentStrategyElement],
					solarYears: solarYear
				});

				log.debug('Test_Acconto', 'invokerStrategy: ' + JSON.stringify(invokerStrategy));
				log.debug('Test_Acconto', 'isLastPeriod: ' + currentStrategyElement.lastElement);
				var vatSettlementParam = {
					isLastPeriod: currentStrategyElement.lastElement,
					periods: periods,
					subsidiary: subsidiary,
					solarYear: solarYear,
					currentStrategyElement: currentStrategyElement,
					useDedicatedSectionReverseCharge: useDedicatedSectionReverseCharge,
					entriesLines: JSON.parse(JSON.stringify(entriesLines)),
					isControlled: isControlled,
					isController: isController,
					isDefinitive: isDefinitive,
					totalBalanceControlledSubsidiaries: totalBalanceControlledSubsidiaries,
					solarPeriodsAmountsObj: solarPeriodsAmountsObj,
					subsidiaryControllerName: subsidiaryControllerName,
					subsidiaryControllerVatRegNumber: subsidiaryControllerVatRegNumber,
					periodTranslate: periodTranslate
				};

				if(!isTaxRepresentation) {
					var templateDataSettlement = _getVatSettlementData(vatSettlementParam);
					var lastUpdate = new Date();
					lastUpdate = lastUpdate.toLocaleString();
					templateDataSettlement.templateData.vatSettlement.lastUpdate = lastUpdate;
					record.submitFields({
						type: 'customrecord_clu_il_vat_subsolarperiods',
						id: currentStrategyElement.internalId,
						values: {
							custrecord_solper_vatsettlement_data: JSON.stringify(templateDataSettlement.templateData.vatSettlement)
						}
					});
					
					var fileName = _getVatSettlementFileName({
						solarYear: solarYear,
						register: registerId,
						period: currentStrategyElement.internalId
					});
					templateDataSettlement.fileName = fileName + '.pdf';
					templateDataSettlement.vatSettlementFolder = vatSettlementFolder;
					
					log.debug('resultsGroup - VATSETTLEMENT', 'Going to merge template');
					var vatSettlementFile = _createVATSettlmentFile(templateDataSettlement);
					log.debug('resultsGroup - VATSETTLEMENT', 'template MERGED');
					
					var auxFileName = fileName + '.txt';
					var auxFile = file.create({
						name: auxFileName,
						fileType: file.Type.PLAINTEXT,
						contents: JSON.stringify(templateDataSettlement)
					});
					auxFile.folder = folderAuxiliarFiles;
					var auxFileId = auxFile.save();

					var periodId = currentStrategyElement.internalId;
					if (invokerStrategy.regAuxFiles) {
						invokerStrategy.regAuxFiles[periodId] = auxFileId;
					} else {
						invokerStrategy.regAuxFiles = {};
						invokerStrategy.regAuxFiles[periodId] = auxFileId;
					}
					
					if (currentStrategyElement.lastElement) {
						var summedVatSettlementObj = _getAnnualVatSettlementObj({
							year: year,
							solarYear: solarYear,
							register: registerId,
							solarPeriods: solarPeriods,
							periods: [solarPeriods[0].taxPeriodId, solarPeriods[solarPeriods.length - 1].taxPeriodId],
							vatSettlementFolder: vatSettlementFolder,
							invokerStrategy: invokerStrategy
						});
						
						log.debug('resultsGroup - VATSETTLEMENT', 'Going to merge annual template');
						var vatSettlementFile = _createVATSettlmentFile(summedVatSettlementObj);
						log.debug('resultsGroup - VATSETTLEMENT', 'template annual MERGED');
						
						log.debug('annual', 'invokerStrategy.regAuxFiles: ' + JSON.stringify(invokerStrategy.regAuxFiles));
						log.debug('annual', 'vatSettlementParam: ' + JSON.stringify(vatSettlementParam));
					}
				}
				// scriptStatus = _updateScriptStatus(scriptStatus, registerId, currentStrategyElement.internalId, 'VAT Settlement Generated');
				// log.debug('Map/Reduce asyncSearchResultFile', 'submitFields(scriptStatus) - ' + JSON.stringify(scriptStatus));
				// record.submitFields({
				//     type: 'customrecord_clu_il_subsid_solaryear',
				//     id: solarYear,
				//     values: {
				//         custrecord_clu_il_vat_script_status: JSON.stringify(scriptStatus)
				//     }
				// });
				//TODO: questo se passa per ogni messe al file di strategy per fare la somma annuale
						
				entriesLines = null;
				Object.keys(entriesGroupedBySectional).forEach(function (key) {
					entriesGroupedBySectional[key].lines = entriesGroupedBySectional[key].lines.sort(function (a, b) {
						var nameA = (newStringDateForOrder(a.trandate) + '#' + a.tranid).toUpperCase(); // ignora maiuscole e minuscole
						var nameB = (newStringDateForOrder(b.trandate) + '#' + b.tranid).toUpperCase(); // ignora maiuscole e minuscole
						if (nameA < nameB) {
							return -1;
						}
						if (nameA > nameB) {
							return 1;
						}
						return 0;
					})
				});
			
				var entriesGroupedAndOrderedBySectional = {};
				Object.keys(entriesGroupedBySectional).sort().forEach(function (key) {
					entriesGroupedAndOrderedBySectional[key] = entriesGroupedBySectional[key];
				});
				log.debug('S&Y entriesGroupedAndOrderedBySectional', entriesGroupedAndOrderedBySectional);

				entriesGroupedBySectional = null;
				var isQuarter = currentStrategyElement.isQuarter;
				// questa funzione genera le pagine del registro e aggiorna "startNumberBySetionalObj"
				var register = [],
					currentMonthRegister = [],
					currentAnnualAuxiliarFiles;
				if (isYearlyVersion) {
					if (currentStrategyElement.lastElement) {
						var pageSummaryPeriodPayload = {
							vatSummaryObj: vatSummaryAggregatorObj,
							period: year,
							vatTypeName: 'FY',
							sectionalName: 'Riepilogo Annuale',
							pageNumber: 1,
							isDefinitive: isYearlyVersionDefinitive,
							bigVersion: bigSummaryVersion
						}
						register = generateRegisterPages(entriesGroupedAndOrderedBySectional, pageSummaryPeriodPayload, startNumberBySetionalObj, isYearlyVersionDefinitive, false, false, true, isQuarter);
					} else {
						register = generateRegisterPages(entriesGroupedAndOrderedBySectional, null, startNumberBySetionalObj, isYearlyVersionDefinitive, false, false, true, isQuarter);
					}
					var optionsiFileName = {
						outputType: '',
						subsidiary: subsidiary,
						year: solarYear,
						register: registerId,
						allTypes: true,
						type: "",
						allSectionals: true,
						sectional: "",
						periods: [solarPeriods[0].taxPeriodId, solarPeriods[solarPeriods.length - 1].taxPeriodId],
						additionalParameter: 'ANNUALE'
					}
					log.debug('x', 'entro1');
					log.debug('invokerStrategy', invokerStrategy);
					currentAnnualAuxiliarFiles = generateAuxiliarFilesTxtForPdfGeneration(optionsiFileName, invokerStrategy, register, folderAuxiliarFiles, auxiliarPagesNumber);
					invokerStrategy.fileKey = currentAnnualAuxiliarFiles.fileKey;
				} else {

					// scriptStatus = _updateScriptStatus(scriptStatus, registerId, currentStrategyElement.internalId, 'Going to extract data for VAT Register');
					// log.debug('Map/Reduce asyncSearchResultFile', 'submitFields(scriptStatus) - ' + JSON.stringify(scriptStatus));
					// record.submitFields({
					//     type: 'customrecord_clu_il_subsid_solaryear',
					//     id: solarYear,
					//     values: {
					//         custrecord_clu_il_vat_script_status: JSON.stringify(scriptStatus)
					//     }
					// });
				}

				var startNumberBySetionalCurrentMonthObj = JSON.parse(JSON.stringify(startNumberBySetionalObj));
				var pageSummaryPeriodPayload = {
					vatSummaryObj: vatSummaryForCurrentPeriodObj,
					period: "",
					vatTypeName: translatePeriodName(currentStrategyElement.taxPeriodName),
					sectionalName: 'Riepilogo Mensile',
					pageNumber: 1,
					isDefinitive: currentStrategyElement.isDefinitive,
					bigVersion: bigSummaryVersion
				}
				currentMonthRegister = generateRegisterPages(entriesGroupedAndOrderedBySectional, pageSummaryPeriodPayload, startNumberBySetionalCurrentMonthObj, currentStrategyElement.isDefinitive, false, true, true, isQuarter);
				if (!currentStrategyElement.isDefinitive || (currentStrategyElement.isDefinitive && !currentStrategyElement.isDefinitiveFileCreated)) {
					log.audit('Start Excel', 'start');
					currentSingleSectionalRegistersExcel = generateRegisterExcelPayload(entriesGroupedAndOrderedBySectional, false, currentStrategyElement.isDefinitive);
					currentMonthRegistersExcel = generateRegisterExcelPayload(entriesGroupedAndOrderedBySectional, true, currentStrategyElement.isDefinitive);
					var excelFiles = currentSingleSectionalRegistersExcel.concat(currentMonthRegistersExcel);
					log.audit('currentMonthRegistersExcel', excelFiles);
					generateRegisterExcel(currentStrategyElement, invokerStrategy, excelFiles, subsidiary, year, solarYear, registerId, vatRegisterFilesFolder, lastUpdate);
				}

				var startNumberBySingleSetionalObj = JSON.parse(JSON.stringify(startNumberBySetionalObj));
				var singleSectionalsRegister = generateRegisterPages(entriesGroupedAndOrderedBySectional, null, startNumberBySingleSetionalObj, currentStrategyElement.isDefinitive, true, false, true, isQuarter);
				log.audit('startNumberBySetionalSingleSectionalObj', startNumberBySetionalSingleSectionalObj);
				if (isYearlyVersion) {
					var pageSummarySinglePeriodPayload = {
						vatSummaryObj: newVatSummaryAggregatorSingleSectional,
						period: year,
						vatTypeName: 'FY',
						sectionalName: 'Riepilogo Annuale',
						pageNumber: 1,
						isDefinitive: isYearlyVersionDefinitive,
						bigVersion: bigSummaryVersion,
						lastPeriodBySectional: lastPeriodBySectional,
						currentStrategyElementPeriod: currentStrategyElement
					}
					var singleSectionalsYearlyRegister = generateRegisterPages(entriesGroupedAndOrderedBySectional, pageSummarySinglePeriodPayload, startNumberBySetionalSingleSectionalObj, currentStrategyElement.isDefinitive, true, false, false, isQuarter);
					log.audit('startNumberBySetionalSingleSectionalObj 2', startNumberBySetionalSingleSectionalObj);
					invokerStrategy.startNumberBySetionalSingleSectionalObj = JSON.parse(JSON.stringify(startNumberBySetionalSingleSectionalObj));
					log.audit(' invokerStrategy.startNumberBySetionalSingleSectionalObj ', invokerStrategy.startNumberBySetionalSingleSectionalObj);
				}
				//Aggiorno il obj numero di pagina
				entriesGroupedAndOrderedBySectional = null;
				log.audit('register.lengh', register.length);
				log.audit('solarPeriods.length-1', solarPeriods.length - 1);
				log.audit('register.lengh', register.length);
				log.audit('currentMonthRegister.lengh', currentMonthRegister.length);
				invoiceFile = null;
				iterator = null;
				//Se il Vat Register per quel periodo è definitivo non genero nuovi files per quel periodo ma per l'annuale faccio sourcing delle transazioni
				var singleSectionalAuxiliarFilesArray = [],
					currentMonthAuxiliarFiles = [];
				if (!currentStrategyElement.isDefinitive || (currentStrategyElement.isDefinitive && !currentStrategyElement.isDefinitiveFileCreated)) {
					var optionsCurrentMonthFileName = {
						outputType: '',
						subsidiary: subsidiary,
						year: solarYear,
						register: registerId,
						allTypes: true,
						type: "",
						allSectionals: true,
						sectional: "",
						periods: [currentStrategyElement.taxPeriodId]
					}
					currentMonthAuxiliarFiles = generateAuxiliarFilesTxtForPdfGeneration(optionsCurrentMonthFileName, invokerStrategy, currentMonthRegister, folderAuxiliarFiles, auxiliarPagesNumber);
					singleSectionalsRegister.forEach(function (singleSectionalObj) {
						var optionsSingleFileName = {
							outputType: '',
							subsidiary: subsidiary,
							year: solarYear,
							register: registerId,
							allTypes: false,
							type: singleSectionalObj.vatType,
							allSectionals: false,
							sectional: singleSectionalObj.sectionalId,
							periods: [currentStrategyElement.taxPeriodId]
						}
						var singleSectionalAuxiliarFiles = generateAuxiliarFilesTxtForPdfGeneration(optionsSingleFileName, invokerStrategy, singleSectionalObj.sectionalPages, folderAuxiliarFiles, auxiliarPagesNumber);
						invokerStrategy.fileKey = singleSectionalAuxiliarFiles.fileKey;
						//singleSectionalAuxiliarFilesArray = singleSectionalAuxiliarFilesArray.concat(singleSectionalAuxiliarFiles.auxiliarKeysAndFiles);
					})
				}
				var singleSectionalAuxiliarYearlyFilesArray = [];
				if (isYearlyVersion) {
					singleSectionalsYearlyRegister.forEach(function (singleSectionalObj) {
						var optionsSingleFileName = {
							outputType: '',
							subsidiary: subsidiary,
							year: solarYear,
							register: registerId,
							allTypes: false,
							type: singleSectionalObj.vatType,
							allSectionals: false,
							sectional: singleSectionalObj.sectionalId,
							periods: [solarPeriods[0].taxPeriodId, solarPeriods[solarPeriods.length - 1].taxPeriodId]
						}
						var singleSectionalAuxiliarYearlyFiles = generateAuxiliarFilesTxtForPdfGeneration(optionsSingleFileName, invokerStrategy, singleSectionalObj.sectionalPages, folderAuxiliarFiles, auxiliarPagesNumber);
						invokerStrategy.fileKey = singleSectionalAuxiliarYearlyFiles.fileKey;
						log.audit('singleSectionalAuxiliarYearlyFiles', singleSectionalAuxiliarYearlyFiles);
						//singleSectionalAuxiliarYearlyFilesArray = singleSectionalAuxiliarYearlyFilesArray.concat(singleSectionalAuxiliarYearlyFiles.auxiliarKeysAndFiles);
					})
				}
				invokerStrategy.startNumberBySetionalObj = startNumberBySetionalObj;
				invokerStrategy.vatSummaryObj = vatSummaryAggregatorObj;
				invokerStrategy.vatSummaryAggregatorSingleSectional = newVatSummaryAggregatorSingleSectional;

				if (currentMonthAuxiliarFiles && currentMonthAuxiliarFiles.fileKey && typeof currentMonthAuxiliarFiles != 'undefined' && typeof currentMonthAuxiliarFiles.fileKey != 'undefined') {
					invokerStrategy.fileKey = currentMonthAuxiliarFiles.fileKey;
				}
				updateInvokerStrategyFile(invokerStrategyFile, invokerStrategy);
			}
			log.audit('invokerStrategy.fileKey', invokerStrategy.fileKey);
			log.debug('Remaining Governance', ScriptObj.getRemainingUsage());
			if (currentStrategyElement.lastElement) {
				return invokerStrategy.registerFiles;
			} else {
				return [];
			}

		} catch (error) {
			log.error('error', error);
		}
	}

	function newStringDateForOrder(stringDate) {
		var dataArray = stringDate.split('/');
		var newDateForOrder = [dataArray[1], dataArray[0], dataArray[2]].join('/');
		return newDateForOrder;
	}

	function _getVatSettlementFileName(options) {
		var fileName = 'BIGData_VATS';
		if (options.solarYear) {
			fileName += '_Y' + options.solarYear;
		}
		if (options.register) {
			fileName += '_R' + options.register;
		}
		if (options.periods) {
			if (options.periods.length > 1) {
				fileName += '_P' + options.periods[0] + '_P' + options.periods[1];
			} else {
				fileName += '_P' + options.periods[0];
			}
		}
		if (options.period) {
			fileName += '_P' + options.period;
		}
		return fileName;
	}

	function getVatRegisterFileName(options) {
		var fileName = 'BIGData_VATR';
		if (options.outputType) {
			fileName += '_' + options.outputType.toUpperCase();
		}
		if (options.subsidiary) {
			fileName += '_S' + options.subsidiary;
		}
		if (options.year) {
			fileName += '_Y' + options.year;
		}
		if (options.register) {
			fileName += '_R' + options.register;
		}
		if (options.allTypes == true) {
			fileName += '_T[ALL]';
		} else {
			fileName += '_T' + options.type;
		}
		if (options.allSectionals == true) {
			fileName += '_Z[ALL]';
		} else {
			fileName += '_Z' + options.sectional;
		}
		if (options.periods) {
			if (options.periods.length > 1) {
				fileName += '_P' + options.periods[0] + '_P' + options.periods[1];
			} else {
				fileName += '_P' + options.periods[0];
			}
		}
		if (options.additionalParameter) {
			fileName += '-' + options.additionalParameter;
		}
		return fileName;
	}

	function updateInvokerStrategyFile(invokerStrategyFile, newInvokerStrategyContents) {
		var fileObj = file.create({
			name: invokerStrategyFile.name,
			fileType: file.Type.PLAINTEXT,
			contents: JSON.stringify(newInvokerStrategyContents)
		});
		fileObj.folder = invokerStrategyFile.folder;
		invokerFileId = fileObj.save();
		return invokerFileId;
	}

	var logYassine = function (title, msg, optionFile) {
		var isAnnual = false;
		if (typeof optionFile == 'object') {
			isAnnual = (optionFile.additionalParameter == 'ANNUALE');
		} else if (typeof optionFile == 'string') {
			isAnnual = (optionFile.indexOf('ANNUALE') > 0);
		}
		if (isAnnual) {
			log.debug({
				title: title,
				details: msg
			});
		}
	};

	function generateAuxiliarFilesTxtForPdfGeneration(optionsiFileName, invokerStrategy, registerPages, folderAuxiliarFiles, auxiliarPagesNumber) {
		var j = 0;
		log.debug('optionsiFileName:', JSON.stringify(optionsiFileName));
		logYassine('YassDeb generateAuxiliarFilesTxtForPdfGeneration', 'registerPages.length: ' + registerPages.length, optionsiFileName);
		log.debug('invokerStrategy.fileKey', invokerStrategy.fileKey);
		var key = JSON.parse(JSON.stringify(invokerStrategy.fileKey));
		log.debug('key', key);
		logYassine('YassDeb generateAuxiliarFilesTxtForPdfGeneration', 'key: ' + key, optionsiFileName);
		while (registerPages.length > 0) {
			if (j == 2) {
				key++;
				log.audit('key', key);
				j = 0;
			}
			logYassine('YassDeb generateAuxiliarFilesTxtForPdfGeneration', 'j: ' + j, optionsiFileName);
			var vatFileName = getVatRegisterFileName(optionsiFileName);
			logYassine('YassDeb generateAuxiliarFilesTxtForPdfGeneration', 'vatFileName: ' + vatFileName, optionsiFileName);
			var mapElement, fileId;
			var previusFileImcomplete = getPreviusAuxiliarFileWithLessOf500Pages(vatFileName, invokerStrategy.registerFiles, auxiliarPagesNumber);
			logYassine('YassDeb generateAuxiliarFilesTxtForPdfGeneration', 'previusFileImcomplete: ' + JSON.stringify(previusFileImcomplete), optionsiFileName);
			if (!previusFileImcomplete) {
				var currentKey = getCurrentAuxiliarFileKey(vatFileName, invokerStrategy.registerFiles);
				logYassine('YassDeb generateAuxiliarFilesTxtForPdfGeneration', 'currentKey: ' + JSON.stringify(currentKey), optionsiFileName);
				//Prende il ultimo file nel registerFiles e si è un auxiliar 0 devo creare altro file con la stessa chiave cosi da generare un unico PDF
				var volatilKey = false;
				if (currentKey.fileAuxiliarNumber == 0) {
					j = 1;
					volatilKey = currentKey.keyNumber;
					logYassine('YassDeb generateAuxiliarFilesTxtForPdfGeneration', 'currentKey.fileAuxiliarNumber is 0', optionsiFileName);
				} else if (currentKey.fileAuxiliarNumber == 1) {
					j = 0;
					key++;
					if (key == currentKey.keyNumber) {
						log.error('key == currentKey.keyNumber', 'key: ' + key + ' - ' + (key == currentKey.keyNumber));
						key++;
					}
					logYassine('YassDeb generateAuxiliarFilesTxtForPdfGeneration', 'currentKey.fileAuxiliarNumber is 1', optionsiFileName);
					logYassine('YassDeb generateAuxiliarFilesTxtForPdfGeneration', 'key: ' + key, optionsiFileName);
				}
				mapElement = registerPages.splice(0, auxiliarPagesNumber);
				var currentkey = (volatilKey ? volatilKey : key);
				currentkey = ialCommons.formatted_string('0000', currentkey, 'l');
				logYassine('YassDeb generateAuxiliarFilesTxtForPdfGeneration', 'currentkey: ' + currentkey, optionsiFileName);
				log.debug('currentkey', currentkey);
				var fileObj = file.create({
					name: vatFileName + '_TXT' + '-' + currentkey + '_J' + j + '.txt',
					fileType: file.Type.PLAINTEXT,
					contents: JSON.stringify(mapElement)
				});
				fileObj.folder = folderAuxiliarFiles;
				fileId = fileObj.save();
				invokerStrategy.registerFiles.push({
					key: vatFileName + '-' + currentkey,
					value: fileId,
					pages: mapElement.length,
					fileAuxiliarNumber: j,
					keyNumber: currentkey
				});
				j++;
			} else {
				var previusFileObj = file.load({
					id: previusFileImcomplete.fileNetsuiteId
				});
				mapElement = registerPages.splice(0, previusFileImcomplete.pages);
				logYassine('YassDeb generateAuxiliarFilesTxtForPdfGeneration', 'mapElement length: ' + mapElement.length, optionsiFileName);
				var previusFileContent = JSON.parse(previusFileObj.getContents());
				logYassine('YassDeb generateAuxiliarFilesTxtForPdfGeneration', 'previusFileContent length: ' + previusFileContent.length, optionsiFileName);
				log.debug('previusFileImcomplete previusFileObj.name', previusFileObj.name);
				mapElement = previusFileContent.concat(mapElement);
				var fileObj = file.create({
					name: previusFileObj.name,
					fileType: file.Type.PLAINTEXT,
					contents: JSON.stringify(mapElement)
				});
				fileObj.folder = folderAuxiliarFiles;
				fileId = fileObj.save();
				invokerStrategy.registerFiles[previusFileImcomplete.position].pages = mapElement.length
			}
		}
		key++;
		return {
			//auxiliarKeysAndFiles: resultPageForMap,
			fileKey: key
		}
	}

	function getPreviusAuxiliarFileWithLessOf500Pages(newFileName, registerFiles, auxiliarPagesNumber) {
		var fileObj = false;
		var oldName = newFileName;
		logYassine('YassDeb getPreviusAuxiliarFileWithLessOf500Pages', 'registerFiles.length: ' + registerFiles.length, oldName);
		logYassine('YassDeb getPreviusAuxiliarFileWithLessOf500Pages', 'registerFiles: ' + JSON.stringify(registerFiles), oldName);
		var pagesLength = registerFiles.length;
		if (newFileName.indexOf('-') > -1) {
			newFileName = newFileName.substring(0, newFileName.indexOf('-'));
		}
		for (var k = 0; k < pagesLength; k++) {
			if (registerFiles[k]) {
				var fileKey = registerFiles[k].key;
				fileKey = fileKey.substring(0, fileKey.indexOf('-'));
				logYassine('YassDeb getPreviusAuxiliarFileWithLessOf500Pages', 'fileKey: ' + fileKey, oldName);
				logYassine('YassDeb getPreviusAuxiliarFileWithLessOf500Pages', 'newFileName: ' + newFileName, oldName);
				logYassine('YassDeb getPreviusAuxiliarFileWithLessOf500Pages', 'registerFiles[k].pages: ' + registerFiles[k].pages, oldName);
				if (fileKey == newFileName && registerFiles[k].pages < auxiliarPagesNumber) {
					logYassine('YassDeb getPreviusAuxiliarFileWithLessOf500Pages', 'new file Pages 500 - registerFiles[k].pages: ' + (500 - registerFiles[k].pages), oldName);
					fileObj = {
						fileNetsuiteId: registerFiles[k].value,
						pages: auxiliarPagesNumber - registerFiles[k].pages,
						position: k,
						key: registerFiles[k].key,
						fileAuxiliarNumber: registerFiles[k].fileAuxiliarNumber,
						keyNumber: registerFiles[k].keyNumber,
					}
				}
			}
		}
		return fileObj;
	}

	function getCurrentAuxiliarFileKey(newFileName, registerFiles) {
		var fileObj = false;
		var oldName = newFileName;
		logYassine('YassDeb getCurrentAuxiliarFileKey', 'registerFiles.length: ' + registerFiles.length, oldName);
		var registerFilesLength = registerFiles.length;
		if (newFileName.indexOf('-') > -1) {
			newFileName = newFileName.substring(0, newFileName.indexOf('-'));
		}
		for (var k = 0; k < registerFilesLength; k++) {
			if (registerFiles[k]) {
				var fileKey = registerFiles[k].key;
				fileKey = fileKey.substring(0, fileKey.indexOf('-'));
				logYassine('YassDeb getCurrentAuxiliarFileKey', 'fileKey: ' + fileKey, oldName);
				logYassine('YassDeb getCurrentAuxiliarFileKey', 'newFileName: ' + newFileName, oldName);
				logYassine('YassDeb getCurrentAuxiliarFileKey', 'registerFiles[k].pages: ' + registerFiles[k].pages, oldName);
				if (fileKey == newFileName && registerFiles[k].pages == 500) {
					logYassine('YassDeb getCurrentAuxiliarFileKey', 'file pages 500 - registerFiles[k].pages: ' + (500 - registerFiles[k].pages), oldName);
					fileObj = {
						fileNetsuiteId: registerFiles[k].value,
						pages: 500 - registerFiles[k].pages,
						position: k,
						key: registerFiles[k].key,
						fileAuxiliarNumber: registerFiles[k].fileAuxiliarNumber,
						keyNumber: registerFiles[k].keyNumber,
					}
				}
			}
		}
		return fileObj;
	}

	function generateRegisterExcel(currentStrategyElement, invokerStrategy, excelList, subsidiary, year, solarYear, registerId, vatRegisterFilesFolder, lastUpdate) {
		var i = 0;
		var key = JSON.parse(JSON.stringify(invokerStrategy.fileXslKey));
		while (i < excelList.length) {
			var optionsFileNameX;
			if (excelList[i].isIndividualSectionalGeneration) {
				optionsFileNameX = {
					outputType: 'XLS',
					subsidiary: subsidiary,
					year: solarYear,
					register: registerId,
					allTypes: false,
					type: excelList[i].lines[0].type,
					allSectionals: false,
					sectional: excelList[i].lines[0].sectional,
					periods: [currentStrategyElement.taxPeriodId]
				}
			} else {
				optionsFileNameX = {
					outputType: 'XLS',
					subsidiary: subsidiary,
					year: solarYear,
					register: registerId,
					allTypes: true,
					type: "",
					allSectionals: true,
					sectional: "",
					periods: [currentStrategyElement.taxPeriodId]
				}
			}
			var vatFileName = getVatRegisterFileName(optionsFileNameX);
			var filesToDelete = getOldVatRegisterFiles(+vatRegisterFilesFolder, vatFileName);
			deleteOldFiles(filesToDelete);
			i++;
		}
		var i = 0;
		while (i < excelList.length) {
			var optionsFileName;
			if (excelList[i].isIndividualSectionalGeneration) {
				optionsFileName = {
					outputType: 'XLS',
					subsidiary: subsidiary,
					year: solarYear,
					register: registerId,
					allTypes: false,
					type: excelList[i].lines[0].type,
					allSectionals: false,
					sectional: excelList[i].lines[0].sectional,
					periods: [currentStrategyElement.taxPeriodId]
				}
			} else {
				optionsFileName = {
					outputType: 'XLS',
					subsidiary: subsidiary,
					year: solarYear,
					register: registerId,
					allTypes: true,
					type: "",
					allSectionals: true,
					sectional: "",
					periods: [currentStrategyElement.taxPeriodId]
				}
			}
			var vatFileName = getVatRegisterFileName(optionsFileName);
			var template = file.load({
				id: './IL_vat_register_templates/IL_vat_register_template.xml'
			}).getContents();
			var xlsTemplate = _.template(template);
			var subsidiaryInfo = getSubsidiaryInformation(subsidiary);
			var bindObj = {};
			bindObj.additionalInfo = {}
			bindObj.additionalInfo.subsidiaryInfo = {}
			bindObj.additionalInfo.subsidiaryInfo.companyLegalName = subsidiaryInfo.companyLegalName;
			bindObj.additionalInfo.subsidiaryInfo.vatRegNumberLabel = subsidiaryInfo.vatRegNumberLabel;
			bindObj.additionalInfo.subsidiaryInfo.vatRegNumber = subsidiaryInfo.vatRegNumber;
			bindObj.additionalInfo.subsidiaryInfo.fiscalCode = subsidiaryInfo.fiscalCode;
			bindObj.additionalInfo.subsidiaryInfo.atecoActivityCode = subsidiaryInfo.atecoActivityCode;
			bindObj.additionalInfo.subsidiaryInfo.atecoActivityDescription = subsidiaryInfo.atecoActivityDescription;
			bindObj.additionalInfo.subsidiaryInfo.companyAddress = subsidiaryInfo.companyAddress;
			bindObj.additionalInfo.year = year;
			bindObj.additionalInfo.startDate = currentStrategyElement.startDate;
			bindObj.additionalInfo.endDate = currentStrategyElement.endDate;
			bindObj.additionalInfo.lastUpdate = lastUpdate;
			bindObj.page = excelList[i]; //pages;
			bindObj.lines = excelList[i].lines; //pages;
			var xls = xlsTemplate(bindObj);
			log.audit('xls', 'fileName: ' + vatFileName + '-' + key + '.xls');
			var fileObj = file.create({
				name: vatFileName + '-' + key + '.xls',
				fileType: file.Type.PLAINTEXT,
				contents: xls
			});
			fileObj.folder = vatRegisterFilesFolder;
			log.audit('key', key);
			var fileId = fileObj.save();
			i++;
			key++;
		}
		key++;
		return {
			fileXslKey: key
		}
	}


	function map(context) {
		try {
			log.debug('Map Context', context);
			var ScriptObj = runtime.getCurrentScript();
			var invokerFileId = ScriptObj.getParameter({
				name: 'custscript_il_ss_as_file'
			});
			var invokerStrategyFile = file.load({
				id: invokerFileId
			});
			var invokerStrategy = JSON.parse(invokerStrategyFile.getContents());
			// var solarYear = invokerStrategy.solarYear;
			// var registerId = invokerStrategy.registerId;
			// var currentStrategyElement = invokerStrategy.currentStrategyElement;

			// log.debug('Map/Reduce asyncSearchResultFile', 'lookupFields(scriptStatus) MAP');
			// var scriptStatus = search.lookupFields({
			//     type: 'customrecord_clu_il_subsid_solaryear',
			//     id: invokerStrategy.solarYear,
			//     columns: ['custrecord_clu_il_vat_script_status']
			// });
			// if(scriptStatus){
			//     scriptStatus = JSON.parse(scriptStatus.custrecord_clu_il_vat_script_status);
			//     scriptStatus = _updateScriptStatus(scriptStatus, registerId, currentStrategyElement.internalId, 'Going to map data for VAT Register');
			//     log.debug('Map/Reduce asyncSearchResultFile', 'submitFields(scriptStatus) - ' + JSON.stringify(scriptStatus));
			//     record.submitFields({
			//         type: 'customrecord_clu_il_subsid_solaryear',
			//         id: solarYear,
			//         values: {
			//             custrecord_clu_il_vat_script_status: JSON.stringify(scriptStatus)
			//         }
			//     });
			// }

			var vatRegisterFilesFolder = invokerStrategy.vatRegisterFilesFolder;
			var element = JSON.parse(context.value);
			context.write({
				key: element.key,
				value: element.fileAuxiliarNumber + '#' + element.value
			});
			var folderId = vatRegisterFilesFolder;
			var fileName = element.key.substring(0, element.key.indexOf('-'));
			var filesToDelete = getOldVatRegisterFiles(+folderId, fileName);
			deleteOldFiles(filesToDelete);
		} catch (error) {
			log.debug('map/error', error);
		}
	}

	function reduce(context) {
		var taxPeriodId;
		try {
			log.debug('Reduce Context', context);
			var ScriptObj = runtime.getCurrentScript();
			var invokerFileId = ScriptObj.getParameter({
				name: 'custscript_il_ss_as_file'
			});
			var invokerStrategyFile = file.load({
				id: invokerFileId
			});
			var fileName = context.key;
			var pages = context.values;
			var invokerStrategy = JSON.parse(invokerStrategyFile.getContents());
			log.debug('Reduce invokerStrategy', invokerStrategy);


			// var solarYear = invokerStrategy.solarYear;
			// var registerId = invokerStrategy.registerId;
			// var currentStrategyElement = invokerStrategy.currentStrategyElement;

			// log.debug('Map/Reduce asyncSearchResultFile', 'lookupFields(scriptStatus)');
			// var scriptStatus = search.lookupFields({
			//     type: 'customrecord_clu_il_subsid_solaryear',
			//     id: invokerStrategy.solarYear,
			//     columns: ['custrecord_clu_il_vat_script_status']
			// });
			// if(scriptStatus){
			//     scriptStatus = JSON.parse(scriptStatus.custrecord_clu_il_vat_script_status);
			//     scriptStatus = _updateScriptStatus(scriptStatus, registerId, currentStrategyElement.internalId, 'Going to generate VAT Register docs');
			//     log.debug('Map/Reduce asyncSearchResultFile', 'submitFields(scriptStatus) - ' + JSON.stringify(scriptStatus));
			//     record.submitFields({
			//         type: 'customrecord_clu_il_subsid_solaryear',
			//         id: solarYear,
			//         values: {
			//             custrecord_clu_il_vat_script_status: JSON.stringify(scriptStatus)
			//         }
			//     });
			// }

			var vatRegisterFilesFolder = invokerStrategy.vatRegisterFilesFolder;
			var subsidiary = invokerStrategy.subsidiary;
			var lastUpdate = invokerStrategy.lastUpdate;
			var solarPeriods = invokerStrategy.solarPeriods;
			var isTaxRepresentation = invokerStrategy.isTaxRepresentation;
			var registerStartDateFY = invokerStrategy.registerStartDateFY;
			var year = invokerStrategy.year;
			var isYearly = fileName.indexOf('-ANNUALE') > -1;
			fileName = fileName.replace('-ANNUALE', '');
			var regex = /\_P(.*?)\-/;
			var matched = regex.exec(fileName);
			var pdfPeriods = matched[1].split('_P');
			log.debug('pdfPeriods', pdfPeriods)
			var pdfDates = getPeriodDate(pdfPeriods, solarPeriods);
			taxPeriodId = getTaxPeriodId(pdfPeriods, solarPeriods);
			log.debug('taxPeriodId', taxPeriodId)
			if (taxPeriodId) {
				if(!isTaxRepresentation) {
					record.submitFields({
						type: 'customrecord_clu_il_vat_subsolarperiods',
						id: taxPeriodId,
						values: {
							custrecord_clu_il_solarper_definfile: true
						}
					})
				}
			}
			log.debug('pdfDates', pdfDates)

			var filePages = pages.reduce(function (agg, element) {
				var pagesFileTemp = file.load({
					id: +(element.replace('0#', '').replace('1#', ''))
				}).getContents();
				return agg.concat(JSON.parse(pagesFileTemp))
			}, []);
			log.debug('element.length', pages.length);
			log.debug('filePages.length', filePages.length);
			var fileId = generateFile(fileName, filePages, subsidiary, vatRegisterFilesFolder, lastUpdate, year, pdfDates, isYearly, registerStartDateFY, isTaxRepresentation);
			// if(scriptStatus){
			//     scriptStatus = JSON.parse(scriptStatus);
			//     scriptStatus = _updateScriptStatus(scriptStatus, registerId, currentStrategyElement.internalId, 'VAT Register docs generated');
			//     log.debug('Map/Reduce asyncSearchResultFile', 'submitFields(scriptStatus) - ' + JSON.stringify(scriptStatus));
			//     record.submitFields({
			//         type: 'customrecord_clu_il_subsid_solaryear',
			//         id: solarYear,
			//         values: {
			//             custrecord_clu_il_vat_script_status: JSON.stringify(scriptStatus)
			//         }
			//     });
			// }
			log.debug('Reduce fileId', fileId);
		} catch (error) {
			log.error('Reduce/Error', error);
			if (taxPeriodId) {
				record.submitFields({
					type: 'customrecord_clu_il_vat_subsolarperiods',
					id: taxPeriodId,
					values: {
						custrecord_clu_il_solarper_definfile: false
					}
				})
			}
			throw error;
		}
	}

	function getPeriodDate(pdfPeriods, periods) {
		var startDate, endDate;
		if (pdfPeriods.length == 1) {
			for (i = 0; i < periods.length; i++) {
				if (periods[i].taxPeriodId == pdfPeriods[0]) {
					startDate = periods[i].startDate;
					endDate = periods[i].endDate;
					break;
				}
			}
		} else {
			for (i = 0; i < periods.length; i++) {
				if (periods[i].taxPeriodId == pdfPeriods[0]) {
					startDate = periods[i].startDate;
					break;
				}
			}
			for (i = 0; i < periods.length; i++) {
				if (periods[i].taxPeriodId == pdfPeriods[1]) {
					endDate = periods[i].endDate;
					break;
				}
			}

		}
		return {
			startDate: startDate,
			endDate: endDate
		}
	}

	function getTaxPeriodId(taxPeriod, periods) {
		var taxPeriodId = false;
		if (taxPeriod.length == 1) {
			for (i = 0; i < periods.length; i++) {
				if (periods[i].taxPeriodId == taxPeriod[0]) {
					taxPeriodId = periods[i].internalId;
				}
			}
		}

		return taxPeriodId;
	}

	function summarize(summary) {
		try {
			log.audit('summary', 'summary');
			var ScriptObj = runtime.getCurrentScript();
			var invokerStrategyFileId = ScriptObj.getParameter({
				name: 'custscript_il_ss_as_file'
			});
			var launchJson = ScriptObj.getParameter({
				name: 'custscript_il_ss_as_launch'
			});
			var invokerStrategyFile = file.load({
				id: invokerStrategyFileId
			});
			var invokerStrategy = JSON.parse(invokerStrategyFile.getContents());
			var solarPeriods = invokerStrategy.solarPeriods;
			var errors = handleErrorIfAny(summary);
			log.error('handleErrorIfAny(summary)', errors);
			if (errors.errorkeys) {
				errors.errorkeys.forEach(function (el) {
					log.debug('solarPeriods', solarPeriods)
					var regex = /\_P(.*?)\-/;
					var matched = regex.exec(el);
					var pdfPeriods = matched[1].split('_P');
					log.debug('pdfPeriods', pdfPeriods)
					var taxPeriodId = getTaxPeriodId(pdfPeriods, solarPeriods);
					log.debug('taxPeriodId', taxPeriodId)
					if (taxPeriodId) {
						record.submitFields({
							type: 'customrecord_clu_il_vat_subsolarperiods',
							id: taxPeriodId,
							values: {
								custrecord_clu_il_solarper_definfile: false
							}
						})
					}
				})
			}
			var scheduledScript = task.create({
				taskType: task.TaskType.SCHEDULED_SCRIPT
			});
			scheduledScript.scriptId = 'customscript_il_bigd_generate_async_task';
			scheduledScript.deploymentId = 'customdeploy_il_bigd_generate_async_task';
			scheduledScript.params = {
				'custscript_il_bigd_launch_file_invoker': invokerStrategyFileId,
				'custscript_il_bigd_launch_param_invoker': launchJson
			};
			scheduledScript.submit();
		} catch (error) {
			log.debug('error', error);
		}
	}

	function handleErrorIfAny(summary) {
		var mapSummary = summary.mapSummary;
		var reduceSummary = summary.reduceSummary;
		var errorMsg = [];
		var errorkeys = [];
		mapSummary.errors.iterator().each(function (key, value) {
			var msg = key + ') Error was:  Name-> ' + JSON.parse(value).name + '. Message-> ' + JSON.parse(value).message + '\n';
			errorMsg.push(msg);
			errorkeys.push(key);
			return true;
		});
		reduceSummary.errors.iterator().each(function (key, value) {
			var msg = key + ') Error was:  Name-> ' + JSON.parse(value).name + '. Message-> ' + JSON.parse(value).message + '\n';
			errorMsg.push(msg);
			errorkeys.push(key);
			return true;
		});
		log.debug('errorMsg', errorMsg)
		if (errorMsg.length > 0) {
			return {
				errorMsg: errorMsg,
				errorkeys: errorkeys
			};
		} else {
			return {
				errorMsg: null,
				errorkeys: null
			};
		}
	}

	var CSVtoArray = function (contents) {
		var delimiter = ",";
		var pattern = new RegExp(("(\\" + delimiter + "|\\r?\\n|\\r|^)(?:\"([^\"]*(?:\"\"[^\"]*)*)\"|([^\"\\" + delimiter + "\\r\\n]*))"), "gi");
		var columnHeadings = [];
		var columnRow = true;
		//Counter for which column the script is on
		var i = 0;
		// Keep looping over the regular expression matches
		// until we can no longer find a match.
		while (arrMatches = pattern.exec(contents)) {
			// Get the delimiter that was found.
			var strMatchedDelimiter = arrMatches[1];
			// Check to see if the given delimiter has a length
			// (is not the start of string) and if it matches
			// field delimiter. If id does not, then we know
			// that this delimiter is a row delimiter.
			if (strMatchedDelimiter.length && (strMatchedDelimiter != delimiter)) {
				//Reset the column count
				i = 0;
				//Next line so it isn't the first row of column headings
				columnRow = false;
			}
			// Now that we have our delimiter out of the way,
			// let's check to see which kind of value we
			// captured (quoted or unquoted).
			if (arrMatches[2]) {
				// We found a quoted value. When we capture
				// this value, unescape any double quotes.
				var strMatchedValue = arrMatches[2].replace(new RegExp("\"\"", "g"), "\"");
			} else {
				var strMatchedValue = arrMatches[3];
			}
			if (columnRow == true) {
				columnHeadings.push(strMatchedValue);
			}
			i++;
		}
		return columnHeadings;
	}

	function getPositionElements(header) {
		var positionElement = {};
		//positionElement.internalid_tx = header.indexOf('internalid_tx');
		positionElement.tranid = header.indexOf('tranid');
		//positionElement.amount_tx = header.indexOf('amount_tx');
		positionElement.memo = header.indexOf('memo');
		positionElement.trandate = header.indexOf('trandate');
		positionElement.subsidiary_text = header.indexOf('subsidiary_text');
		positionElement.subsidiary = header.indexOf('subsidiary');
		positionElement.taxSummary = header.indexOf('taxSummary');
		positionElement.sectional = header.indexOf('sectional');
		positionElement.sectional_text = header.indexOf('sectional_text');
		positionElement.register = header.indexOf('register');
		positionElement.register_text = header.indexOf('register_text');
		//positionElement.taxItem = header.indexOf('taxItem');
		//positionElement.userEventEnded = header.indexOf('userEventEnded');
		positionElement.referenceNumber = header.indexOf('referenceNumber');
		positionElement.referenceDate = header.indexOf('referenceDate');
		positionElement.mainname_text = header.indexOf('mainname_text');
		positionElement.isSplitPayment = header.indexOf('isSplitPayment');
		positionElement.sectionalType = header.indexOf('sectionalType');
		positionElement.sectionalType_text = header.indexOf('sectionalType_text');
		positionElement.isReverseCharge_tx = header.indexOf('isReverseCharge_tx');
		positionElement.recordType = header.indexOf('recordType');
		positionElement.causale = header.indexOf('causale');
		positionElement.isVatPostOnPreviousYear = header.indexOf('isVatPostOnPreviousYear');
		positionElement.sectionalType_vatPrevYear = header.indexOf('sectionalType_vatPrevYear');
		positionElement.sequenceCounter = header.indexOf('sequenceCounter');
		positionElement.sequenceDate = header.indexOf('sequenceDate');
		positionElement.sequenceNumber = header.indexOf('sequenceNumber');
		//positionElement.sequence_text = header.indexOf('sequence_text');
		positionElement.sequence = header.indexOf('sequence');
		positionElement.vatType_text = header.indexOf('vatType_text');
		positionElement.vatType = header.indexOf('vatType');
		positionElement.period_text = header.indexOf('period_text');
		positionElement.period = header.indexOf('period');
		positionElement.quarter_text = header.indexOf('quarter_text');
		positionElement.quarter = header.indexOf('quarter');
		positionElement.groupIAL = header.indexOf('groupIAL');
		positionElement.taxPeriodName = header.indexOf('taxPeriodName');
		return positionElement;
	}

	var getVatLines = function (positionElement, element, entriesLines, purchaseDefaultSectionalObj, isZeroLineEnable) {
		var vatObj = JSON.parse(element[positionElement.taxSummary]);
		Object.keys(vatObj).map(function (key) {
			var taxId = key;
			var newElement = vatObj[key];
			var vatAmountObj = getTaxAmounts(newElement);
			var lineEntry = generateEntry(positionElement, element, newElement, vatAmountObj, purchaseDefaultSectionalObj, taxId);
			//SALVOSS
			if (lineEntry && typeof lineEntry != 'undefined') {
				if (isZeroLineEnable || (isZeroLineEnable == false && +lineEntry.baseAmount != 0)) {
					entriesLines.push(lineEntry);
				}
			}
		});
	};


	function getTaxAmounts(taxSummary) {
		//TODO: entry error
		var entry = {};
		var nonDeductibleVatAmount = 0;
		var deductibleVatAmount = 0;
		var baseAmount = 0;

		if (typeof taxSummary.reverseCharge != 'undefined') {
			if (typeof taxSummary.reverseCharge.nonDeductibleVatAmount != 'undefined' && typeof taxSummary.reverseCharge.deductibleVatAmount != 'undefined') {
				nonDeductibleVatAmount = taxSummary.reverseCharge.nonDeductibleVatAmount;
				deductibleVatAmount = taxSummary.reverseCharge.deductibleVatAmount;
			} else {
				entry.isError = true;
				if (!entry.errorDetails) {
					entry.errorDetails = '';
				}
				entry.errorDetails += 'taxSummary reverse charge format is not valid - '
			}
		} else if (typeof taxSummary.nonDeductibleVatAmount != 'undefined' && typeof taxSummary.deductibleVatAmount != 'undefined') {
			nonDeductibleVatAmount = taxSummary.nonDeductibleVatAmount;
			deductibleVatAmount = taxSummary.deductibleVatAmount;
		} else if (typeof taxSummary.amount_EUR != 'undefined') {
			deductibleVatAmount = taxSummary.amount_EUR;
		} else if (typeof taxSummary.amount != 'undefined') {
			deductibleVatAmount = taxSummary.amount;
		} else {
			entry.isError = true;
			if (!entry.errorDetails) {
				entry.errorDetails = '';
			}
			entry.errorDetails += 'taxSummary format is in error - ';
		}

		if (typeof taxSummary.baseAmount_EUR != 'undefined') {
			baseAmount = taxSummary.baseAmount_EUR
		} else if (typeof taxSummary.baseAmount != 'undefined') {
			baseAmount = taxSummary.baseAmount;
		} else {
			entry.isError = true;
			if (!entry.errorDetails) {
				entry.errorDetails = '';
			}
			entry.errorDetails += 'taxSummary error: missing baseAmount_EUR and baseAmount - '
		}

		if (entry.custbody_clu_il_ue_ended_ok != 'T') {
			entry.isError = true;
			if (!entry.errorDetails) {
				entry.errorDetails = '';
			}
			entry.errorDetails += 'transactions user events are completed with errors - '
		}

		var baseAmount_ForTotal = 0
		if (!isNaN(parseFloat(baseAmount))) {
			baseAmount_ForTotal = parseFloat(baseAmount)
		}

		var deductibleVatAmount_ForTotal = 0
		if (!isNaN(parseFloat(deductibleVatAmount))) {
			deductibleVatAmount_ForTotal = parseFloat(deductibleVatAmount)
		}

		var nonDeductibleVatAmount_ForTotal = 0
		if (!isNaN(parseFloat(nonDeductibleVatAmount))) {
			nonDeductibleVatAmount_ForTotal = parseFloat(nonDeductibleVatAmount)
		}

		var total = baseAmount_ForTotal + deductibleVatAmount_ForTotal + nonDeductibleVatAmount_ForTotal;
		return {
			nonDeductibleVatAmount: nonDeductibleVatAmount,
			deductibleVatAmount: deductibleVatAmount,
			baseAmount: baseAmount,
			total: total
		}
	}

	function getSectionalTypeCausale(causaleStr, recordType) {
		var causale = '';
		if (causaleStr) {
			try {
				causale = JSON.parse(causaleStr)[recordType];
			} catch (exc) {
				log.error('Causale Error:', 'Unable to parse causale: ' + causaleStr + ', recordType: ' + recordType);
			}
		}
		return causale;
	}

	function generateEntry(positionElement, entry, taxSummary, vatAmountObj, purchaseDefaultSectionalObj, taxId) {
		// var sectionalId = entry.sectional;
		// var sectionalTypeId = entry.custbody_clu_il_sequence_numbersect;
		// var isReverseCharge = entry.CUSTBODY_CLU_IL_SEQUENCE_NUMBERSECT_custrecord_clu_il_secttype_applyrch == 'T';
		var sectional = entry[positionElement.sectional];
		var sectionalType = entry[positionElement.sectionalType];
		var sectional_text = entry[positionElement.sectional_text];
		var isReverseCharge = taxSummary.isReverseCharge;
		var causale = entry[positionElement.causale];
		var vatType_text = entry[positionElement.vatType_text];
		var vatType = entry[positionElement.vatType];
		var register = entry[positionElement.register];
		var register_text = entry[positionElement.register_text];
		var _refereceNumber = (entry[positionElement.referenceNumber] ? entry[positionElement.referenceNumber] : entry[positionElement.tranid]);
		var _refereceNumber = _refereceNumber && typeof _refereceNumber != 'undefined' ? _refereceNumber.toString().slice(0, 30) : _refereceNumber;
		if (sectional) {
			if (isReverseCharge) {
				//log.debug('defectMixRCH', 'defectMixRCH ' + entry[positionElement.tranid], ' adding RCH transaction to sectional ' + sectional);
				if (typeof taxSummary != 'undefined') {
					if (typeof taxSummary.reverseCharge == 'undefined') {
						isReverseCharge = false;
						sectionalType = PURCHASE_SECTIONAL_TYPE;
						log.debug('defectMixRCH', 'defectMixRCH ' + entry[positionElement.tranid], ' adding mixed RCH LINE transaction to sectional (no reverseCharge attribute)' + sectional);
					}
				}
			}
			causale = getSectionalTypeCausale(causale, entry[positionElement.recordType]);
			var currentBaseAmountFixed;
			var currentRecordType = entry[positionElement.recordType];
			if (currentRecordType == 'invoice' || currentRecordType == 'cashsale' || currentRecordType == 'vendorbill'){
				currentBaseAmountFixed = +vatAmountObj.baseAmount;
			} else {
				currentBaseAmountFixed = +vatAmountObj.baseAmount * -1;
			}
			return {
				tranid: entry[positionElement.tranid],
				memo: entry[positionElement.memo],
				trandate: entry[positionElement.trandate],
				subsidiary: entry[positionElement.subsidiary],
				subsidiary_text: entry[positionElement.subsidiary_text],
				sectional: sectional, //TODO_PRDIL-1526 change sectional if transaction is reverse charge and tax summary line is not reverse charge //TODO: questa storia
				recordType: entry[positionElement.recordType],
				// FIXME: id: entry.id,
				type: vatType,
				register: register,
				taxCodeId: taxId,
				taxCodeName: taxSummary.name,
				taxCodeDescription: taxSummary.description && typeof taxSummary.description != 'undefined' ? taxSummary.description.toString().slice(0, 16) : taxSummary.description,
				notionalTaxDebitAccount: taxSummary.notionalTaxDebitAccount,
				taxCodeRate: taxSummary.rate,
				isNonDeductible: taxSummary.isNonDeductible,
				nonDeductibleVatAmount: vatAmountObj.nonDeductibleVatAmount,
				deductibleVatAmount: vatAmountObj.deductibleVatAmount,
				baseAmount: vatAmountObj.baseAmount,
				baseAmountFixed: currentBaseAmountFixed, //amount with the correct sign
				total: vatAmountObj.total,
				// FIXME: isError: entry.isError,
				// FIXME: errorDetails: entry.errorDetails,
				sectional_text: sectional_text,
				register_text: register_text,
				vatType_text: vatType_text,
				causale: causale && typeof causale != 'undefined' ? causale.toString().slice(0, 30) : causale,
				mainname_text: ialCommons.getNameWithoutHierarchy(entry[positionElement.mainname_text] && typeof entry[positionElement.mainname_text] != 'undefined' ? entry[positionElement.mainname_text].toString().slice(0, 59): entry[positionElement.mainname_text]),
				referenceNumber: _refereceNumber, // entry.custbody_clu_il8
				referenceDate: entry[positionElement.referenceDate] ? entry[positionElement.referenceDate] : entry[positionElement.trandate], //custbody_clu_il7
				isSplitPayment: entry[positionElement.isSplitPayment] == 'Yes' || entry[positionElement.isSplitPayment].indexOf('S') >= 0, //custbody_clu_il_is_splitpayment
				isVatPostOnPreviousYear: entry[positionElement.isVatPostOnPreviousYear] == 'Yes' || entry[positionElement.isVatPostOnPreviousYear].indexOf('S') >= 0, // custbody_clu_il_vatpostonpreviousyear
				sectionalType_vatPrevYear: entry[positionElement.sectionalType_vatPrevYear] == 'Yes' || entry[positionElement.sectionalType_vatPrevYear].indexOf('S') >= 0, // custbody_clu_il_vatpostonpreviousyear
				isReverseCharge: isReverseCharge, //TODO_PRDIL-1526 use taxSummary.isReverseCharge
				sectionalType: sectionalType, //TODO_PRDIL-1526 change sectional if transaction is reverse charge and tax summary line is not reverse charge
				period_text: entry[positionElement.period_text],
				period: entry[positionElement.period],
				quarter_text: entry[positionElement.taxPeriodName],
				groupIAL: entry[positionElement.groupIAL].replace('$$ID_SECTIONAL$$', sectional)
			}
		}
	}

	/**
	 * @param {object} baseSearch - Object of the Saved Search Loaded
	 * @param {function name(el, columnResult, labelColums) {}} getResultsFromSavedSearch - Function to get values of the results elements
	 */
	function getAllResults(baseSearch, getResultsFromSavedSearch) {
		var searchResults = [],
			start = 0,
			partialResults = null;
		baseSearchObj = baseSearch.run();

		var labelColums = {};

		function getLabelAndIndexValue(element, index) {
			if (element.label) {
				labelColums[element.label.trim()] = index;
			}
		}

		var columnResult = baseSearchObj.columns;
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

	function searchPurchaseDefaultSectional(subsidiary, solarYear) {
		var oneWorld = runtime.isFeatureInEffect({
			feature: "SUBSIDIARIES"
		});
		var filters = [
			["custrecord_clu_il_sectionals_type", "anyof", PURCHASE_SECTIONAL_TYPE],
			"AND",
			["custrecord_clu_il_sectionals_solaryear", "anyof", solarYear],
			"AND",
			["formulatext: {custrecord_clu_il_sectional_registers}", "is", "Default"],
			"AND",
			["formulatext: {custrecord_clu_il_sectionals_subsect}", "is", "Default"]
		];
		if (oneWorld) {
			filters.push("AND")
			filters.push(["custrecord_clu_il_sectionals_sub", "anyof", subsidiary])
		}
		var customrecord_il_seqnum_sectionalsSearchObj = search.create({
			type: "customrecord_il_seqnum_sectionals",
			filters: filters,
			columns: [
				search.createColumn({
					name: "internalid",
					label: "internalid"
				}),
				search.createColumn({
					name: "custrecord_clu_il_sectional_registers",
					label: "register"
				}),
				search.createColumn({
					name: "custrecord_clu_il_sectional_registers",
					label: "name"
				}),
				search.createColumn({
					name: "custrecord_clu_il_sectionals_subsect",
					label: "subsectional"
				}),
				search.createColumn({
					name: "custrecord_clu_il_secttype_causale",
					join: "CUSTRECORD_CLU_IL_SECTIONALS_TYPE",
					label: "causale"
				}),
				search.createColumn({
					name: "custrecord_clu_il_secttype_vattype",
					join: "CUSTRECORD_CLU_IL_SECTIONALS_TYPE",
					label: "vatType"
				}),
				search.createColumn({
					name: "custrecord_clu_il_sectionals_type",
					label: "sectional"
				})
			]
		});
		var results = getAllResults(customrecord_il_seqnum_sectionalsSearchObj, getResultsFromSavedSearch);
		if (results.length == -1) {
			throw 'VATENT_001: cant find default purchase sectional, please contact support'
		} else if (results.length > 1) {
			throw 'VATENT_003: multiple default sectional for purchase for subsidiary (' + subsidiary + ')'
		}
		//{internalId: "862", register: "303", subsectional: "303"}
		return results[0];
	}

	var getResultsFromSavedSearch = function (el, columnResult, labelColums) {
		var result = {
			internalId: el.getValue(columnResult[labelColums['internalid']]),
			name: el.getValue(columnResult[labelColums['name']]),
			register: el.getValue(columnResult[labelColums['register']]),
			register_text: el.getText(columnResult[labelColums['register']]),
			sectionalType: el.getValue(columnResult[labelColums['sectional']]),
			sectionalType_text: el.getText(columnResult[labelColums['sectional']]),
			subsectional: el.getValue(columnResult[labelColums['subsectional']]),
			subsectional_text: el.getText(columnResult[labelColums['subsectional']]),
			causale: el.getValue(columnResult[labelColums['causale']]),
			vatType: el.getValue(columnResult[labelColums['vatType']]),
			vatType_text: el.getText(columnResult[labelColums['vatType']])
		}
		return result;
	};

	var arrotondaNumero = function (params) {
		var number = params.number;
		var decimali = params.decimali || 2;
		var potenza10 = 1;
		for (var i = 0; i < decimali; i++) {
			potenza10 *= 10;
		}
		var numberShifted = Math.round(number * potenza10);
		return numberShifted / potenza10;
	};

	var groupEntriesByIALFields = function (array, keyForGroup) {
		return array.reduce(function (agg, element) {
			//Ci sono elementi null
			if (element) {
				if (!agg[element[keyForGroup]]) {
					agg[element[keyForGroup]] = {};
					agg[element[keyForGroup]].lines = [];
					agg[element[keyForGroup]].vatSummary = {};
					agg[element[keyForGroup]].vatSummaryTotal = {
						totalBaseAmount: 0,
						totalDeductibleVatAmount: 0,
						totalNonDeductibleVatAmount: 0
					};
				}
				agg[element[keyForGroup]].lines.push(element);
				summarizeEntries(agg, element, keyForGroup)
			}
			return agg;
		}, {});
	};


	/**
	 * @param {array} entries - Array with the entries lines
	 * @param {string} keyForGroup - Attribute/Key to group
	 * @param {string} vatSummaryAgg - Accumulator, if present means that adds and saves on the invoker strategies to generate the summary of the period (Q1, Q .., FY)
	 */
	function groupAndSummaryEntriesByVatType(entries, keyForGroup, vatSummaryAgg) {
		return entries.reduce(function (agg, element) {
			//Ci sono elementi null
			if (element && !element.isVatPostOnPreviousYear && !element.sectionalType_vatPrevYear) {
				if (!agg[element[keyForGroup]]) {
					agg[element[keyForGroup]] = {};
					agg[element[keyForGroup]].vatSummary = {};
					agg[element[keyForGroup]].vatSummaryTotal = {
						totalBaseAmount: 0,
						totalDeductibleVatAmount: 0,
						totalNonDeductibleVatAmount: 0
					};
				}
				summarizeEntries(agg, element, keyForGroup)
			}
			return agg;
		}, vatSummaryAgg || {});
	};


	function summarizeEntries(agg, element, keyForGroup) {
		if (!agg[element[keyForGroup]].vatSummary[element.taxCodeName]) {
			agg[element[keyForGroup]].vatSummary[element.taxCodeName] = {
				"name": element.taxCodeName,
				"description": element.taxCodeDescription.toString().slice(0, 16),
				"taxCodeRate": element.taxCodeRate,
				"nonDeductibleVatAmount": 0,
				"deductibleVatAmount": 0,
				"baseAmount": 0,
				"total": 0
			};
		}
		if (element['recordType'] == 'invoice' || element['recordType'] == 'cashsale' || element['recordType'] == 'vendorbill') {
			var summaryObj = agg[element[keyForGroup]].vatSummary[element.taxCodeName];
			summaryObj.baseAmount = arrotondaNumero({
				number: +summaryObj.baseAmount + +element.baseAmount
			})
			summaryObj.nonDeductibleVatAmount = arrotondaNumero({
				number: +summaryObj.nonDeductibleVatAmount + +element.nonDeductibleVatAmount
			})
			summaryObj.deductibleVatAmount = arrotondaNumero({
				number: +summaryObj.deductibleVatAmount + +element.deductibleVatAmount
			});
			var summaryTotalObj = agg[element[keyForGroup]].vatSummaryTotal;
			summaryTotalObj.totalBaseAmount = arrotondaNumero({
				number: +summaryTotalObj.totalBaseAmount + +element.baseAmount
			})
			summaryTotalObj.totalNonDeductibleVatAmount = arrotondaNumero({
				number: +summaryTotalObj.totalNonDeductibleVatAmount + +element.nonDeductibleVatAmount
			})
			summaryTotalObj.totalDeductibleVatAmount = arrotondaNumero({
				number: +summaryTotalObj.totalDeductibleVatAmount + +element.deductibleVatAmount
			});
		} else {
			var summaryObj = agg[element[keyForGroup]].vatSummary[element.taxCodeName];
			summaryObj.baseAmount = arrotondaNumero({
				number: +summaryObj.baseAmount - +element.baseAmount
			})
			summaryObj.nonDeductibleVatAmount = arrotondaNumero({
				number: +summaryObj.nonDeductibleVatAmount - +element.nonDeductibleVatAmount
			})
			summaryObj.deductibleVatAmount = arrotondaNumero({
				number: +summaryObj.deductibleVatAmount - +element.deductibleVatAmount
			});
			var summaryTotalObj = agg[element[keyForGroup]].vatSummaryTotal;
			summaryTotalObj.totalBaseAmount = arrotondaNumero({
				number: +summaryTotalObj.totalBaseAmount - +element.baseAmount
			})
			summaryTotalObj.totalNonDeductibleVatAmount = arrotondaNumero({
				number: +summaryTotalObj.totalNonDeductibleVatAmount - +element.nonDeductibleVatAmount
			})
			summaryTotalObj.totalDeductibleVatAmount = arrotondaNumero({
				number: +summaryTotalObj.totalDeductibleVatAmount - +element.deductibleVatAmount
			});
		}
	}

	function generateRegisterPages(entriesGrouped, pageSummaryPeriodPayload, startNumberBySetionalObj, isDefinitive, isIndividualSectionalGeneration, isMonthly, restartNumber, isQuarter) {
		if (!isIndividualSectionalGeneration) {
			var lastPageNumber;
			var pages = Object.keys(entriesGrouped).reduce(function (agg, key) {
				var lines = entriesGrouped[key].lines;
				var vatSummary = entriesGrouped[key].vatSummary;
				var vatSummaryTotal = entriesGrouped[key].vatSummaryTotal;
				//{826: "1"}
				var sectionalId = lines[0].sectional;
				//If monthly restart numbering
				if (isMonthly) {
					startNumberBySetionalObj[sectionalId] = 1;
				}
				var pages = generateSectionalPages(lines, startNumberBySetionalObj[sectionalId], isDefinitive, isQuarter);
				startNumberBySetionalObj[sectionalId] = pages.pageNumber;
				var pagesSummary = generateSectionalSummaryPage(lines[0], vatSummary, vatSummaryTotal, startNumberBySetionalObj[sectionalId], isDefinitive, isQuarter);
				startNumberBySetionalObj[sectionalId] = pagesSummary.pageNumber;
				lastPageNumber = pagesSummary.pageNumber; //Questo è il numero del ultimo sectional
				return agg.concat(pages.pages).concat(pagesSummary.pagesSummary);
			}, []);

			if (pageSummaryPeriodPayload) {
				pageSummaryPeriodPayload.pageNumber = lastPageNumber;
				var pagesSummary = generatePeriodSummaryPage(pageSummaryPeriodPayload, isQuarter);
				pages = pages.concat(pagesSummary.pagesSummary);
			}
			return pages;
		} else {
			var lastPageNumber;
			var pages = Object.keys(entriesGrouped).reduce(function (agg, key) {
				var lines = entriesGrouped[key].lines;
				var vatSummary = entriesGrouped[key].vatSummary;
				var vatSummaryTotal = entriesGrouped[key].vatSummaryTotal;
				//{826: "1"}
				var sectionalId = lines[0].sectional;
				var sectional_text = lines[0].sectional_text;
				var period = lines[0].period;
				var vatType = lines[0].type;
				var vatType_text = lines[0].vatType_text;
				if (restartNumber) {
					startNumberBySetionalObj[sectionalId] = 1;
				}
				var pages = generateSectionalPages(lines, startNumberBySetionalObj[sectionalId], isDefinitive, isQuarter);
				startNumberBySetionalObj[sectionalId] = pages.pageNumber
				var pagesSummary = generateSectionalSummaryPage(lines[0], vatSummary, vatSummaryTotal, startNumberBySetionalObj[sectionalId], isDefinitive, isQuarter);
				log.debug('pagesSummary', pagesSummary)
				startNumberBySetionalObj[sectionalId] = pagesSummary.pageNumber
				lastPageNumber = pagesSummary.pageNumber; //Questo è il numero del ultimo sectional
				log.debug('pagesSummary.pageNumber', pagesSummary.pageNumber);
				if (pageSummaryPeriodPayload) {
					log.debug('SALVO period', period);
					lastPeriodBySectional = pageSummaryPeriodPayload.lastPeriodBySectional;
					log.debug('SALVO lastPeriodBySectional', lastPeriodBySectional);
					if ((!lastPeriodBySectional || typeof lastPeriodBySectional == 'undefined') || (lastPeriodBySectional[sectionalId] && typeof lastPeriodBySectional[sectionalId] != 'undefined' && period == lastPeriodBySectional[sectionalId])) {
						log.debug('pageSummaryPeriodPayload', pageSummaryPeriodPayload)
						log.debug('sectionalId', sectionalId)
						log.debug('pageSummaryPeriodPayload[sectionalId]', pageSummaryPeriodPayload.vatSummaryObj[sectionalId])
						log.debug('vatType', vatType_text)
						var summaryObj = {}
						summaryObj[vatType_text] = {};
						summaryObj[vatType_text] = pageSummaryPeriodPayload.vatSummaryObj[sectionalId];
						log.debug('summaryObj', summaryObj);
						var payloadBySectional = {
							vatSummaryObj: summaryObj,
							period: pageSummaryPeriodPayload.period,
							vatTypeName: pageSummaryPeriodPayload.vatTypeName,
							sectionalName: pageSummaryPeriodPayload.sectionalName + ' - ' + translateSectionalName(sectional_text),
							pageNumber: lastPageNumber,
							isDefinitive: pageSummaryPeriodPayload.isDefinitive,
							bigVersion: pageSummaryPeriodPayload.bigVersion,
						}
						log.debug('payloadBySectional', payloadBySectional);
						log.debug('pagesSummary', 'Going to generatePeriodSummaryPage');
						var lastPageSummary = generatePeriodSummaryPage(payloadBySectional, isQuarter);
						log.debug('pages', pages);
						pagesSummary.pagesSummary = pagesSummary.pagesSummary.concat(lastPageSummary.pagesSummary);
					}
				}
				var sectionalPages = (pages.pages).concat(pagesSummary.pagesSummary);
				agg.push({
					sectionalId: sectionalId,
					sectionalPages: sectionalPages,
					vatType: vatType
				});
				return agg;
			}, []);
			return pages;
		}
	}

	function generateRegisterExcelPayload(entriesGrouped, isIndividualSectionalGeneration, isDefinitive) {
		if (!isIndividualSectionalGeneration) {
			var documentsExcel = Object.keys(entriesGrouped).reduce(function (agg, key) {
				var lines = entriesGrouped[key].lines;
				var vatSummary = entriesGrouped[key].vatSummary;
				var vatSummaryTotal = entriesGrouped[key].vatSummaryTotal;
				//{826: "1"}
				var sectionalId = lines[0].sectional;
				var documentsExcel = generateExcelSectionalPages(lines, isDefinitive, !isIndividualSectionalGeneration);
				return agg.concat(documentsExcel);
			}, []);
			return documentsExcel;
		} else {
			var lines = Object.keys(entriesGrouped).reduce(function (agg, key) {
				var lines = entriesGrouped[key].lines;
				return agg.concat(lines);
			}, []);
			var documentsExcel = generateExcelSectionalPages(lines, isDefinitive, !isIndividualSectionalGeneration);
			return documentsExcel;
		}
	}


	function generateSectionalSummaryPage(line, vatSummary, vatSummaryTotal, pageNumber, isDefinitive, isQuarter) {
		var linesVatSummary = [];
		Object.keys(vatSummary).map(function (key) {
			var vatSummaryElement = vatSummary[key];
			linesVatSummary.push(vatSummaryElement);
		});
		var i = 0;
		var pagesSummary = [];
		while (i < linesVatSummary.length) {
			var pagelineSummaryEntries = linesVatSummary.slice(i, i += 1000);
			var sectionalName = translateSectionalName(line.sectional_text);
			var period = isQuarter ? line.quarter_text : translatePeriodName(line.period_text);
			var vatType = translateVatTypeName(line.vatType_text);
			var pageObj = {
				isSummary: true,
				isDefinitive: isDefinitive,
				pageNumber: pageNumber,
				periodName: period,
				vatTypeName: vatType,
				sectionalName: sectionalName,
				vatSummary: [{
					lines: pagelineSummaryEntries,
					vatType: vatType,
					totalBaseAmount: vatSummaryTotal.totalBaseAmount,
					totalDeductibleVatAmount: vatSummaryTotal.totalDeductibleVatAmount,
					totalNonDeductibleVatAmount: vatSummaryTotal.totalNonDeductibleVatAmount
				}]
			};
			pagesSummary.push(pageObj);
			pageNumber = +pageNumber + 1;
		}
		return {
			pagesSummary: pagesSummary,
			pageNumber: pageNumber
		}
	}


	/**
	 * @param {object} pageSummaryPeriodPayload
	 * @param {object} pageSummaryPeriodPayload.vatSummaryObj - Object with the Vat Summary Group for vat type for all the period (one year, one quarter)
	 * @param {string|number} pageSummaryPeriodPayload.period - Fiscal Period (Year)
	 * @param {string} pageSummaryPeriodPayload.vatTypeName - Period Summary Sample: FY, Q1, Q2, Q3
	 * @param {string} pageSummaryPeriodPayload.sectionalName - Name: Riepilogo Annuale, Riepilogo Trimestrale
	 * @param {number} pageSummaryPeriodPayload.pageNumber - The last pager number of the last sectional
	 * @param {boolean} pageSummaryPeriodPayload.isDefinitive - If the vat register is definitive
	 * @param {boolean} pageSummaryPeriodPayload.bigVersion - True - It will make three page
	 */
	function generatePeriodSummaryPage(pageSummaryPeriodPayload) {
		var vatSummaryObj = pageSummaryPeriodPayload.vatSummaryObj
		var period = pageSummaryPeriodPayload.period
		var vatTypeName = pageSummaryPeriodPayload.vatTypeName
		var sectionalName = pageSummaryPeriodPayload.sectionalName
		var pageNumber = pageSummaryPeriodPayload.pageNumber
		var isDefinitive = pageSummaryPeriodPayload.isDefinitive
		var bigVersion = pageSummaryPeriodPayload.bigVersion
		log.debug('generatePeriodSummaryPage vatSummaryObj', vatSummaryObj)
		var pagesSummary = [];
		var summaryElementsByVatType = [];
		var listElementsSumm = ['Sales', 'Purchases', 'Cash Sales', 'Integrazioni/Autofatture'];
		//var listElementsSumm = ['Vendite', 'Acquisti', 'Corrispettivi', 'Integrazioni/Autofatture'];
		listElementsSumm.forEach(function (key) {
			linesVatSummary = [];
			var vatSummaryElement;
			try {
				if (vatSummaryObj[key] && vatSummaryObj[key]['vatSummary'] && typeof vatSummaryObj[key] != 'undefined' && typeof vatSummaryObj[key]['vatSummary'] != 'undefined') {
					Object.keys(vatSummaryObj[key]['vatSummary']).map(function (taxKey) {
						vatSummaryElement = vatSummaryObj[key]['vatSummary'][taxKey];
						linesVatSummary.push(vatSummaryElement);
					});
					summaryElementsByVatType.push({
						vatType: translateVatTypeName(key),
						lines: linesVatSummary,
						totalBaseAmount: vatSummaryObj[key].vatSummaryTotal.totalBaseAmount,
						totalDeductibleVatAmount: vatSummaryObj[key].vatSummaryTotal.totalDeductibleVatAmount,
						totalNonDeductibleVatAmount: vatSummaryObj[key].vatSummaryTotal.totalNonDeductibleVatAmount
					});
				}

			} catch (error) {
				log.error('ERROR vatSummaryObj[key]', vatSummaryObj[key])
			}

		});

		if (bigVersion) {
			for (i = 0; i < summaryElementsByVatType.length; i++) {
				var pageObj = {
					isSummary: true,
					isDefinitive: isDefinitive,
					pageNumber: pageNumber,
					periodName: period,
					vatTypeName: vatTypeName,
					sectionalName: sectionalName,
					vatSummary: [summaryElementsByVatType[i]]
				};
				pageNumber++;
				pagesSummary.push(pageObj);
			}
		} else {
			var pageObj = {
				isSummary: true,
				isDefinitive: isDefinitive,
				pageNumber: pageNumber,
				periodName: period,
				vatTypeName: vatTypeName,
				sectionalName: sectionalName,
				vatSummary: summaryElementsByVatType
			};
			pagesSummary.push(pageObj);
		}
		return {
			pagesSummary: pagesSummary
		}
	}


	function generateSectionalPages(lines, pageNumber, isDefinitive, isQuarter) {
		i = 0;
		var pages = []
		while (i < lines.length) {
			var sectionalName = translateSectionalName(lines[0].sectional_text);
			var period = isQuarter ? lines[0].quarter_text : translatePeriodName(lines[0].period_text);
			var vatType = translateVatTypeName(lines[0].vatType_text);
			var pagelineEntries = lines.slice(i, i += MAX_LINES_PER_PAGE);
			var pageObj = {
				isSummary: false,
				isDefinitive: isDefinitive,
				pageNumber: pageNumber,
				periodName: period,
				vatTypeName: vatType,
				sectionalName: sectionalName,
				lines: pagelineEntries
			};
			pages.push(pageObj);
			pageNumber = +pageNumber + 1;
		}
		return {
			pages: pages,
			pageNumber: pageNumber
		}
	}

	function generateExcelSectionalPages(lines, isDefinitive, isIndividualSectionalGeneration) {
		i = 0;
		var documentsExcel = []
		while (i < lines.length) {
			var sectionalName = translateSectionalName(lines[0].sectional_text);
			var period = translatePeriodName(lines[0].period_text);
			var vatType = translateVatTypeName(lines[0].vatType_text);
			var pagelineEntries = lines.slice(i, i += MAX_LINES_PER_XLS_FILE);
			var pageObj = {
				isSummary: false,
				isIndividualSectionalGeneration: isIndividualSectionalGeneration,
				isDefinitive: isDefinitive,
				pageNumber: "",
				periodName: period,
				vatTypeName: vatType,
				sectionalName: sectionalName,
				lines: pagelineEntries
			};
			documentsExcel.push(pageObj);
		}
		return documentsExcel
	}

	function translateSectionalName(sectionalName) {
		var mappedNames = {
			"Invoices and Credit Memos Default": 'Fatture e Note di Credito Emesse',
			"Invoices Default": 'Fatture Emesse',
			"Credit Memos Default": 'Note di Credito Emesse',
			"Vendor Bills/Credits Default": 'Fatture e Note di Credito Ricevute',
			"RevCh EU Vendor Bills/Credits Default": 'Fatture e Note di Credito Ricevute EU RevCh',
			"RevCh Extra EU Vendor Bills/Credits Default": 'Fatture e Note di Credito Ricevute ExtraEU RevCh',
			"RevCh IT Vendor Bills/Credits Default": 'Fatture e Note di Credito Ricevute IT RevCh\n',
			"Vendor Bills/Credits (Previous Year) Default": 'Fatture e Note di Credito Ricevute (Anno Prec.)',
			"Cash Sales Default": 'Corrispettivi',
			"Cash Refunds Default": 'Rimborso Corrispettivi',
			"RevCh EU": 'Ricevute EU RevCh',
			"RevCh Extra EU": 'Ricevute ExtraEU RevCh',
			"RevCh IT": 'Ricevute IT RevCh'
		};
		var translatedSectional = mappedNames[sectionalName] || sectionalName;
		return translatedSectional
	}

	function translateVatTypeName(vatTypeName) {
		var mappedNames = {
			'Sales': 'Vendite',
			'Purchases': 'Acquisti',
			'Cash Sales': 'Corrispettivi',
			'Integrazioni/Autofatture': 'Integrazioni/Autofatture'
		};
		var translatedVatTypeName = mappedNames[vatTypeName] || vatTypeName;
		return translatedVatTypeName
	}

	function translatePeriodName(periodName) {
		var italianPeriodNames = ['Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giu', 'Lug', 'Ago', 'Set', 'Ott', 'Nov', 'Dic'];
		var englishPeriodNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
		var periodNameSplitted = periodName.split(' ');
		var perName = periodNameSplitted[0];
		var year = periodNameSplitted[1];
		var translatedPeriod = italianPeriodNames[englishPeriodNames.indexOf(perName)] || perName;
		return translatedPeriod + ' ' + year
	}

	function getStartPages(subsidiary, solarYear) {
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
				startPageNumber: el.getValue(columnResult[labelColums['startPageNumber']])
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
		var results = getAllResults(customrecord_il_seqnum_sectionalsSearchObj, getSectionalStartPages);
		var mappedResults = results.reduce(function (agg, el) {
			agg[el.sectional] = el.startPageNumber;
			return agg;
		}, {})
		return mappedResults;
	}

	function generateFile(fileName, pages, subsidiary, vatRegisterFilesFolder, lastUpdate, year, pdfDates, isYearly, registerStartDateFY , isTaxRepresentation) {
		var image = file.load({
			id: './IL_vat_register_templates/CLU_IL_Spacer.png'
		});
		log.debug('image.url', image.url)
		var subsidiaryInfo = getSubsidiaryInformation(subsidiary);
		var template = file.load({
			id: './IL_vat_register_templates/IL_vat_register_template.html'
		}).getContents();
		log.debug('template', 'START Merging Template');
		var buildListHtmlLayout = _.template(template);
		var bindObj = {};
		bindObj.additionalInfo = {}
		bindObj.additionalInfo.subsidiaryInfo = {}
		bindObj.additionalInfo.subsidiaryInfo.companyLegalName = subsidiaryInfo.companyLegalName;
		bindObj.additionalInfo.subsidiaryInfo.vatRegNumberLabel = subsidiaryInfo.vatRegNumberLabel;
		bindObj.additionalInfo.subsidiaryInfo.vatRegNumber = subsidiaryInfo.vatRegNumber;
		bindObj.additionalInfo.subsidiaryInfo.fiscalCode = subsidiaryInfo.fiscalCode;
		bindObj.additionalInfo.subsidiaryInfo.atecoActivityCode = subsidiaryInfo.atecoActivityCode;
		bindObj.additionalInfo.subsidiaryInfo.atecoActivityDescription = subsidiaryInfo.atecoActivityDescription;
		bindObj.additionalInfo.subsidiaryInfo.companyAddress = subsidiaryInfo.companyAddress;
		bindObj.additionalInfo.year = year;
		bindObj.additionalInfo.isTaxRepresentation = isTaxRepresentation;
		bindObj.additionalInfo.startDate = isYearly && registerStartDateFY ? registerStartDateFY : pdfDates.startDate;
		bindObj.additionalInfo.endDate = pdfDates.endDate;
		bindObj.additionalInfo.spacerImg = image.url;
		log.debug('bindObj.additionalInfo.spacerImg', bindObj.additionalInfo.spacerImg);
		bindObj.additionalInfo.lastUpdate = lastUpdate;
		bindObj.pages = pages; //pages;
		log.debug('bindObj', bindObj);
		var mergedListHtmlLayout = buildListHtmlLayout(fixSpecialCharacters(bindObj));
		log.debug('mergedListHtmlLayout', mergedListHtmlLayout);
		log.debug('template', 'END Merging Template');
		log.debug('PDF', 'START PDF creation');
		var startTime = new Date().getTime();
		var pdfFile = render.xmlToPdf({
			xmlString: mergedListHtmlLayout
		});
		pdfFile.name = fileName + '.pdf';
		log.debug('PDF', 'fileName: ' + pdfFile.name);
		pdfFile.folder = vatRegisterFilesFolder;
		log.debug('going to create file');
		log.debug('END', 'START PDF creation');
		var createdFileId = pdfFile.save();
		var endTime = new Date().getTime();
		log.debug('Time compare', '1 - ' + ((endTime - startTime) / 1000) + ' sec');
		return createdFileId;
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

	function getVatSettlementSummaries(entries, useReverseChargeNationalAdHocSection) {
		var summaries = [];
		// {
		//     8: "National (RCH)"
		//     9: "No RCH (all countries)"
		// }
		var sectionalTypesMap = getRchType();

		var vatTypesTranslations = {
			'Sales': 'Vendite',
			'Purchases': 'Acquisti',
			'Cash Sales': 'Corrispettivi'
		};
		var VATTypes = getVatTypes();
		var vatTypes = _.map(VATTypes, function (vatType) {
			vatType.translatedName = vatTypesTranslations[vatType.name] || vatType.name;
			return vatType;
		});
		//log.audit('VATTypes', VATTypes);
		//log.audit('vatTypes', vatTypes);

		vatTypes = _.indexBy(vatTypes, 'translatedName');

		var k = 0;
		var groupedEntriesByType = _.groupBy(entries, function (entry) {
			try {
				if (k == 0) {
					log.audit('entry', entry);
					k++;
				}
				entry.vatType_text = vatTypesTranslations[entry.vatType_text] || entry.vatType_text;
				if (entry) {
					return vatTypesTranslations[entry.vatType_text] || entry.vatType_text;
				}
			} catch (error) {
				log.error('error', error)
				log.error('entry', entry)
			}
		});

		//log.audit('groupedEntriesByType', groupedEntriesByType);

		_.each(vatTypes, function (vatType) {
			if (typeof groupedEntriesByType[vatType.translatedName] == 'undefined') {
				groupedEntriesByType[vatType.translatedName] = [];
			}
		});
		//log.audit('groupedEntriesByType[vatType.translatedName]', groupedEntriesByType);

		var reverseChargeLines = [];
		if (!_.isEmpty(groupedEntriesByType['Acquisti'])) {
			reverseChargeLines = _.filter(JSON.parse(JSON.stringify(groupedEntriesByType['Acquisti'])), function (entry) {
				return entry.isReverseCharge;
			});
		}

		//log.audit('reverseChargeLines', reverseChargeLines);
		reverseChargeLines = _.map(reverseChargeLines, function (entry) {
			if (entry.isNonDeductible) { //TODO_PRDIL-1526 check
				entry.deductibleVatAmount = entry.nonDeductibleVatAmount;
				entry.nonDeductibleVatAmount = 0;
			}
			return entry;
		});

		if (!_.isEmpty(groupedEntriesByType['Vendite']) && !_.isEmpty(reverseChargeLines)) {
			groupedEntriesByType['Vendite'] = groupedEntriesByType['Vendite'].concat(reverseChargeLines);
		} else {
			if (!_.isEmpty(reverseChargeLines)) {
				groupedEntriesByType['Vendite'] = reverseChargeLines;
			}
		}

		var orderedTypes = ['Vendite', 'Acquisti', 'Corrispettivi'];
		var orderedGroupedEntriesByType = {};
		for (var i = 0; i < orderedTypes.length; i++) {
			orderedGroupedEntriesByType[orderedTypes[i]] = groupedEntriesByType[orderedTypes[i]];
		}

		_.each(orderedGroupedEntriesByType, function (entriesWithSameType, vatType_text) {
			//vatType_text = vatTypesTranslations[vatType_text] || vatType_text;
			//log.audit('entriesWithSameType', entriesWithSameType);
			//log.audit('vatType_text', vatType_text);

			var vatSum = {};

			var splitPaymentLines = _.filter(entriesWithSameType, function (entry) {
				return entry.isSplitPayment == true;
			});

			//log.audit('splitPaymentLines', splitPaymentLines);
			vatSum.splitPaymentTaxCodes = _.groupBy(splitPaymentLines, 'taxCodeName');


			var nationalLines = _.filter(entriesWithSameType, function (entry) {
				return entry.isSplitPayment == false &&
					(_.isEmpty(sectionalTypesMap[entry.sectionalType]) || entry.isReverseCharge == false || (useReverseChargeNationalAdHocSection == false && entry.isReverseCharge == true && sectionalTypesMap[entry.sectionalType] == 'National (RCH)'));
			});

			//log.audit('nationalLines', nationalLines);
			vatSum.nationalTaxCodes = _.groupBy(nationalLines, 'taxCodeName');


			var revChargeNationalLines = _.filter(entriesWithSameType, function (entry) {
				return entry.isSplitPayment == false &&
					(entry.isReverseCharge == true && sectionalTypesMap[entry.sectionalType] == 'National (RCH)');
			});

			//log.audit('revChargeNationalLines', revChargeNationalLines);
			vatSum.revChargeNationalTaxCodes = _.groupBy(revChargeNationalLines, 'taxCodeName');


			var UELines = _.filter(entriesWithSameType, function (entry) {
				return entry.isSplitPayment == false &&
					(entry.isReverseCharge == true && sectionalTypesMap[entry.sectionalType] && sectionalTypesMap[entry.sectionalType] == 'Intra UE (RCH)');
			});

			//log.audit('UELines', UELines);
			vatSum.UETaxCodes = _.groupBy(UELines, 'taxCodeName');


			var extraUELines = _.filter(entriesWithSameType, function (entry) {
				return entry.isSplitPayment == false &&
					(entry.isReverseCharge == true && sectionalTypesMap[entry.sectionalType] && sectionalTypesMap[entry.sectionalType] == 'Extra UE (RCH)');
			});
			//log.audit('extraUELines', extraUELines);

			vatSum.ExtraUETaxCodes = _.groupBy(extraUELines, 'taxCodeName');
			
			var linesExcludeForLines = _.filter(entriesWithSameType, function (entry) {
				return entry.excludeLipe == true;
			});
			//log.audit('extraUELines', extraUELines);
			
			var exludeLipeTaxCodesBaseAmount = _sumKey(linesExcludeForLines, 'baseAmountFixed');
			log.debug('exludeLipeTaxCodesBaseAmount', exludeLipeTaxCodesBaseAmount);

			vatSum = _.mapObject(vatSum, function (sum) {
				return _.map(sum, function (entriesWithSameTaxCode) {
					var reducedObj = _.reduce(
						_.map(_.groupBy(entriesWithSameTaxCode, 'recordType'), function (entriesWithSameTaxCodeAndType) {
							var reducedEntry = _.reduce(entriesWithSameTaxCodeAndType, function (memo, entry) {
								memo.baseAmount = parseFloat(memo.baseAmount || 0) + parseFloat(entry.baseAmount || 0);
								memo.deductibleVatAmount = parseFloat(memo.deductibleVatAmount || 0) + parseFloat(entry.deductibleVatAmount || 0);
								memo.nonDeductibleVatAmount = parseFloat(memo.nonDeductibleVatAmount || 0) + parseFloat(entry.nonDeductibleVatAmount || 0);
								return memo;
							}, {
								baseAmount: 0,
								nonDeductibleVatAmount: 0,
								deductibleVatAmount: 0
							});
							reducedEntry.recordType = entriesWithSameTaxCodeAndType[0].recordType;
							return reducedEntry;
						}),
						function (memo, reducedEntry) {
							if (reducedEntry.recordType == 'invoice' || reducedEntry.recordType == 'cashsale' || reducedEntry.recordType == 'vendorbill') {
								memo.baseAmount = parseFloat(memo.baseAmount || 0) + parseFloat(reducedEntry.baseAmount || 0);
								memo.deductibleVatAmount = parseFloat(memo.deductibleVatAmount || 0) + parseFloat(reducedEntry.deductibleVatAmount || 0);
								memo.nonDeductibleVatAmount = parseFloat(memo.nonDeductibleVatAmount || 0) + parseFloat(reducedEntry.nonDeductibleVatAmount || 0);
							} else {
								memo.baseAmount = parseFloat(memo.baseAmount || 0) - parseFloat(reducedEntry.baseAmount || 0);
								memo.deductibleVatAmount = parseFloat(memo.deductibleVatAmount || 0) - parseFloat(reducedEntry.deductibleVatAmount || 0);
								memo.nonDeductibleVatAmount = parseFloat(memo.nonDeductibleVatAmount || 0) - parseFloat(reducedEntry.nonDeductibleVatAmount || 0);
							}
							return memo;
						}, {
							baseAmount: 0,
							nonDeductibleVatAmount: 0,
							deductibleVatAmount: 0
						});
					reducedObj.name = entriesWithSameTaxCode[0].taxCodeName;
					reducedObj.rate = entriesWithSameTaxCode[0].taxCodeRate;
					reducedObj.description = entriesWithSameTaxCode[0].taxCodeDescription;
					//log.audit('reducedObj', reducedObj)
					return reducedObj;
				});
			});

			var nationalTotalBaseAmount = _sumKey(vatSum.nationalTaxCodes, 'baseAmount');
			var nationalTotalNonDeductibleVatAmount = _sumKey(vatSum.nationalTaxCodes, 'nonDeductibleVatAmount');
			var nationalTotalDeductibleVatAmount = _sumKey(vatSum.nationalTaxCodes, 'deductibleVatAmount');

			var nationalRCHTotalBaseAmount = 0;
			var nationalRCHNonDeductibleVatAmount = 0;
			var nationalDeductibleVatAmount = 0;

			if (useReverseChargeNationalAdHocSection == true) {
				nationalRCHTotalBaseAmount = _sumKey(vatSum.revChargeNationalTaxCodes, 'baseAmount');
				nationalRCHNonDeductibleVatAmount = _sumKey(vatSum.revChargeNationalTaxCodes, 'nonDeductibleVatAmount');
				nationalDeductibleVatAmount = _sumKey(vatSum.revChargeNationalTaxCodes, 'deductibleVatAmount');
			}


			var UETotalBaseAmount = _sumKey(vatSum.UETaxCodes, 'baseAmount');
			var UETotalNonDeductibleVatAmount = _sumKey(vatSum.UETaxCodes, 'nonDeductibleVatAmount');
			var UETotalDeductibleVatAmount = _sumKey(vatSum.UETaxCodes, 'deductibleVatAmount');

			var extraUETotalBaseAmount = _sumKey(vatSum.ExtraUETaxCodes, 'baseAmount');
			var extraUETotalNonDeductibleVatAmount = _sumKey(vatSum.ExtraUETaxCodes, 'nonDeductibleVatAmount');
			var extraUETotalDeductibleVatAmount = _sumKey(vatSum.ExtraUETaxCodes, 'deductibleVatAmount');

			var vatSummaryObj = {
				vatType: vatType_text,
				vatOrder: vatTypes[vatType_text] ? vatTypes[vatType_text].custrecord_clu_il_vattype_order : '',
				sections: [{
					name: 'Operazioni esigibili nel periodo',
					lines: vatSum.nationalTaxCodes,
					totalBaseAmount: nationalTotalBaseAmount,
					totalNonDeductibleVatAmount: nationalTotalNonDeductibleVatAmount,
					totalDeductibleVatAmount: nationalTotalDeductibleVatAmount
				}]
			};

			if (vatType_text != 'Corrispettivi') {

				if (useReverseChargeNationalAdHocSection == true) {
					var nationalReverseChargeTotalBaseAmount = _sumKey(vatSum.revChargeNationalTaxCodes, 'baseAmount');
					var nationalReverseChargeTotalNonDeductibleVatAmount = _sumKey(vatSum.revChargeNationalTaxCodes, 'nonDeductibleVatAmount');
					var nationalReverseChargeTotalDeductibleVatAmount = _sumKey(vatSum.revChargeNationalTaxCodes, 'deductibleVatAmount');
					vatSummaryObj.sections.push({
						name: 'Sezione annotazione acquisti reverse charge nazionali',
						lines: vatSum.revChargeNationalTaxCodes,
						totalBaseAmount: nationalReverseChargeTotalBaseAmount,
						totalNonDeductibleVatAmount: nationalReverseChargeTotalNonDeductibleVatAmount,
						totalDeductibleVatAmount: nationalReverseChargeTotalDeductibleVatAmount
					});
				}

				vatSummaryObj.sections = vatSummaryObj.sections.concat([{
						name: 'Sezione annotazione acquisti reverse charge UE',
						lines: vatSum.UETaxCodes,
						totalBaseAmount: UETotalBaseAmount,
						totalNonDeductibleVatAmount: UETotalNonDeductibleVatAmount,
						totalDeductibleVatAmount: UETotalDeductibleVatAmount
					},
					{
						name: 'Sezione annotazione acquisti reverse charge extra UE autofatture',
						lines: vatSum.ExtraUETaxCodes,
						totalBaseAmount: extraUETotalBaseAmount,
						totalNonDeductibleVatAmount: extraUETotalNonDeductibleVatAmount,
						totalDeductibleVatAmount: extraUETotalDeductibleVatAmount
					},
					{
						name: 'Split Payment',
						lines: vatSum.splitPaymentTaxCodes,
						totalBaseAmount: _sumKey(vatSum.splitPaymentTaxCodes, 'baseAmount'),
						totalNonDeductibleVatAmount: _sumKey(vatSum.splitPaymentTaxCodes, 'nonDeductibleVatAmount'),
						totalDeductibleVatAmount: _sumKey(vatSum.splitPaymentTaxCodes, 'deductibleVatAmount')
					}
				]);
			}

			var nationalRCHTotalBaseAmountForRchSum = _sumKey(vatSum.revChargeNationalTaxCodes, 'baseAmount');
			var nationalDeductibleVatAmountForRchSum = _sumKey(vatSum.revChargeNationalTaxCodes, 'deductibleVatAmount');

			var SplitPaymentTotalBaseAmount = _sumKey(vatSum.splitPaymentTaxCodes, 'baseAmount');
			var SplitPaymentDeductibleVatAmount = _sumKey(vatSum.splitPaymentTaxCodes, 'deductibleVatAmount');

			var ReverseChargeTotalBaseAmount = parseFloat(nationalRCHTotalBaseAmountForRchSum) + parseFloat(UETotalBaseAmount) + parseFloat(extraUETotalBaseAmount);
			var ReverseChargeTotalVATAmount = parseFloat(nationalDeductibleVatAmountForRchSum) + parseFloat(UETotalDeductibleVatAmount) + parseFloat(extraUETotalDeductibleVatAmount);

			vatSummaryObj.totalBaseAmount = parseFloat(nationalTotalBaseAmount) + parseFloat(nationalRCHTotalBaseAmount) + parseFloat(UETotalBaseAmount) + parseFloat(extraUETotalBaseAmount);
			vatSummaryObj.totalNonDeductibleVatAmount = parseFloat(nationalTotalNonDeductibleVatAmount) + parseFloat(nationalRCHNonDeductibleVatAmount) + parseFloat(UETotalNonDeductibleVatAmount) + parseFloat(extraUETotalNonDeductibleVatAmount);
			vatSummaryObj.totalDeductibleVatAmount = parseFloat(nationalTotalDeductibleVatAmount) + parseFloat(nationalDeductibleVatAmount) + parseFloat(UETotalDeductibleVatAmount) + parseFloat(extraUETotalDeductibleVatAmount);
			vatSummaryObj.ReverseChargeTotalBaseAmount = ReverseChargeTotalBaseAmount;
			vatSummaryObj.ReverseChargeTotalVATAmount = ReverseChargeTotalVATAmount;
			vatSummaryObj.SplitPaymentTotalBaseAmount = SplitPaymentTotalBaseAmount;
			vatSummaryObj.SplitPaymentDeductibleVatAmount = SplitPaymentDeductibleVatAmount;
			vatSummaryObj.exludeLipeTaxCodesBaseAmount = exludeLipeTaxCodesBaseAmount;
			summaries.push(vatSummaryObj);
		});
		return _.sortBy(summaries, 'vatOrder');
	}

	function getOldVatRegisterFiles(folderId, fileName) {
		var getOldVatRegisterFiles = function (el, columnResult, labelColums) {
			var result = {
				internalid: el.getValue(columnResult[labelColums['internalid']]),
			}
			return result;
		};
		var fileSearchObj = search.create({
			type: "file",
			filters: [
				["folder", "anyof", folderId],
				"AND",
				["name", "contains", fileName]
			],
			columns: [
				search.createColumn({
					name: "internalid",
					label: "internalid"
				}),
				search.createColumn({
					name: "name",
					sort: search.Sort.ASC,
					label: "name"
				})
			]
		});
		var results = getAllResults(fileSearchObj, getOldVatRegisterFiles);
		log.debug('filesToDelete', results)
		return results;
	}

	function deleteOldFiles(filesToDelete) {
		for (i = 0; i < filesToDelete.length; i++) {
			try {
				file.delete({
					id: filesToDelete[i].internalid
				});
			} catch (error) {
				file.delete({
					id: filesToDelete[i].internalid
				});
			}
		}
	}

	function _getVatSettlementData(options) {
		var vatSummary = {};
		vatSummary.summaries = [];

		var isLastPeriod = options.isLastPeriod;
		var periods = options.periods;
		var entriesLines = options.entriesLines;
		var solarYear = options.solarYear;
		var useDedicatedSectionReverseCharge = options.useDedicatedSectionReverseCharge;
		var subsidiary = options.subsidiary;
		var currentStrategyElement = options.currentStrategyElement;
		var isQuarter = currentStrategyElement.isQuarter == true;
		var isControlled = options.isControlled;
		var isController = options.isController;
		var isDefinitive = options.isDefinitive;
		var totalBalanceControlledSubsidiaries = options.totalBalanceControlledSubsidiaries;
		var solarPeriodsAmountsObj = options.solarPeriodsAmountsObj;
		var subsidiaryControllerName = options.subsidiaryControllerName;
		var subsidiaryControllerVatRegNumber = options.subsidiaryControllerVatRegNumber;
		var periodTranslate = options.periodTranslate;
		//var isVatGroup = isController && isDefinitive;
		var isVatGroupLineEnable = isControlled && isDefinitive;

		var period = {};
		if (periods.length == 1) {
			period = periods[0]
		} else {
			throw 'VATSET0001 - [getVATSettlement] Found ' + periods.length + ' periods'
		}
		entriesLines = _.filter(entriesLines, function (entry) {
			return entry.isVatPostOnPreviousYear == false;
		});
		var summaries = getVatSettlementSummaries(entriesLines, useDedicatedSectionReverseCharge);
		// scriptStatus = _updateScriptStatus(scriptStatus, registerId, currentStrategyElement.internalId, 'Generating VAT Settlement');
		// log.debug('Map/Reduce asyncSearchResultFile', 'submitFields(scriptStatus) - ' + JSON.stringify(scriptStatus));
		// record.submitFields({
		//     type: 'customrecord_clu_il_subsid_solaryear',
		//     id: solarYear,
		//     values: {
		//         custrecord_clu_il_vat_script_status: JSON.stringify(scriptStatus)
		//     }
		// });

		var salesSummary = _.findWhere(summaries, {
			vatType: 'Vendite'
		});
		var purchaseSummary = _.findWhere(summaries, {
			vatType: 'Acquisti'
		});
		var cashSalesSummary = _.findWhere(summaries, {
			vatType: 'Corrispettivi'
		});

		var ReverseChargeSummary = _.findWhere(summaries, {
			vatType: 'Vendite'
		});
		var totalReverseChargeBaseAmount = ReverseChargeSummary ? parseFloat(ReverseChargeSummary.ReverseChargeTotalBaseAmount) : 0;
		var totalReverseChargeVATAmount = ReverseChargeSummary ? parseFloat(ReverseChargeSummary.ReverseChargeTotalVATAmount) : 0;

		var totalDebitBaseAmount = salesSummary ? parseFloat(salesSummary.totalBaseAmount) : 0;
		var totalDebitSplitPaymentBaseAmount = salesSummary ? parseFloat(salesSummary.SplitPaymentTotalBaseAmount) : 0;
		var totalDebitVatAmount = salesSummary ? parseFloat(salesSummary.totalDeductibleVatAmount) : 0;

		var totalCreditBaseAmount = purchaseSummary ? parseFloat(purchaseSummary.totalBaseAmount) : 0;
		var totalCreditVatAmount = purchaseSummary ? parseFloat(purchaseSummary.totalDeductibleVatAmount) : 0;

		var exludeARLipeTaxCodesTotal = salesSummary.exludeLipeTaxCodesBaseAmount + cashSalesSummary.exludeLipeTaxCodesBaseAmount;
		var exludeAPLipeTaxCodesTotal = purchaseSummary.exludeLipeTaxCodesBaseAmount;

		if (cashSalesSummary) {
			totalDebitBaseAmount += parseFloat(cashSalesSummary.totalBaseAmount);
			totalDebitVatAmount += parseFloat(cashSalesSummary.totalDeductibleVatAmount);
		}

		vatSummary = {
			totalDebitVatAmount: totalDebitVatAmount,
			totalCreditVatAmount: totalCreditVatAmount,
			summaries: summaries
		};

		vatSummary.totalCreditBaseAmount = totalCreditBaseAmount;
		// TODO_AR: creare un nuovo field in solar year che rappresenta il totale imponibile split payment
		// restituirlo dal modulo VatSettlement
		vatSummary.totalDebitBaseAmount = totalDebitBaseAmount + totalDebitSplitPaymentBaseAmount;

		vatSummary.totalReverseChargeBaseAmount = totalReverseChargeBaseAmount;
		vatSummary.totalReverseChargeVATAmount = totalReverseChargeVATAmount;

		var totalVatAmount = totalDebitVatAmount - totalCreditVatAmount;

		vatSummary.totalVatAmount = totalVatAmount; //debitVatAmount

		vatSummary.totalAbsoluteVatAmount = Math.abs(totalVatAmount);
		vatSummary.periodIsOnDebit = (Math.round(totalDebitVatAmount * 100) / 100) > (Math.round(totalCreditVatAmount * 100) / 100);
		vatSummary.periodIsOnCredit = (Math.round(totalDebitVatAmount * 100) / 100) < (Math.round(totalCreditVatAmount * 100) / 100);
		vatSummary.periodIsBalanced = (Math.round(totalDebitVatAmount * 100) / 100) == (Math.round(totalCreditVatAmount * 100) / 100);
		
		if(isController){
			vatSummary.totalBalanceControlledSubsidiaries = totalBalanceControlledSubsidiaries;
			vatSummary.periodIsOnDebitOriginal = vatSummary.periodIsOnDebit;
			vatSummary.periodIsOnCreditOriginal = vatSummary.periodIsOnCredit;
			vatSummary.periodIsBalancedOriginal = vatSummary.periodIsBalanced;
			if(isController){
				vatSummary.totalVatAmountOriginal = JSON.parse(JSON.stringify(vatSummary.totalVatAmount)); 
				if (vatSummary.periodIsOnDebit && totalBalanceControlledSubsidiaries < 0) {
					vatSummary.totalVatAmount = roundNumber(vatSummary.totalAbsoluteVatAmount - Math.abs(totalBalanceControlledSubsidiaries));
				}
		
				if (vatSummary.periodIsOnDebit && totalBalanceControlledSubsidiaries > 0) {
					vatSummary.totalVatAmount = roundNumber(vatSummary.totalAbsoluteVatAmount + Math.abs(totalBalanceControlledSubsidiaries));
				}
		
				if (!vatSummary.periodIsOnDebit && totalBalanceControlledSubsidiaries < 0) {
					vatSummary.totalVatAmount = roundNumber(vatSummary.totalAbsoluteVatAmount + Math.abs(totalBalanceControlledSubsidiaries)) * -1;
				}
		
				if (!vatSummary.periodIsOnDebit && totalBalanceControlledSubsidiaries > 0) {
					vatSummary.totalVatAmount = roundNumber(vatSummary.totalAbsoluteVatAmount - Math.abs(totalBalanceControlledSubsidiaries)) * -1;
				}
			}
	
			totalVatAmount = vatSummary.totalVatAmount
			log.debug('salvo vatSummary.totalVatAmount', vatSummary.totalVatAmount);
			vatSummary.totalAbsoluteVatAmount = Math.abs(vatSummary.totalVatAmount);
			vatSummary.periodIsOnDebit = vatSummary.totalVatAmount > 0;
			vatSummary.periodIsOnCredit = vatSummary.totalVatAmount < 0
			vatSummary.periodIsBalanced = vatSummary.totalVatAmount == 0
		}

		vatSummary.interestsAmount = 0;

		if (isQuarter == true && vatSummary.periodIsOnDebit /* && !DontEvaluateInterest*/ ) {
			vatSummary.interestsAmount = (totalVatAmount / 100);
		}

		var credits = period.credits;
		var remainingCredits = _getRemainingCredits({
			dateTo: period.endDateString,
			solarYear: solarYear,
			isControlled: isControlled,
			isController: options.isController
		});
		if (_.isEmpty(credits)) {
			credits.push({
				label: 'Credito Iva utilizzato in compensazione nel presente periodo',
				label_eng: 'Previous Period Credit VAT Amount used in compensation in this period',
				maxValue: remainingCredits.remainingPeriodsCreditVatAmount,
				id: 'remainingCreditVatAmount'
			});

			credits.push({
				label: 'Credito Iva annuale utilizzato in compensazione nel presente periodo',
				label_eng: 'Annual Credit VAT Amount used in compensation in this period',
				maxValue: remainingCredits.remainingAnnualCreditVatAmount,
				id: 'remainingPreviousYearCreditVatAmount'
			});
		}
		var creditsConfig = search.create({
			type: 'customrecord_clu_il_vatset_creditsconfig',
			columns: [
				search.createColumn({
					name: "internalid",
					label: "internalid"
				}),
				search.createColumn({
					name: "name",
					label: "name"
				}),
				search.createColumn({
					name: "custrecord_clu_il_creditsconfig_name_eng",
					label: "custrecord_clu_il_creditsconfig_name_eng"
				})
			]
		});
		creditsConfig.run().each(function (element) {
			var creditId = element.getValue('internalid');
			var name = element.getValue('name');
			var nameEng = element.getValue('custrecord_clu_il_creditsconfig_name_eng');
			if (!_.findWhere(credits, {
					id: creditId
				})) {
				credits.push({
					label: name,
					label_eng: nameEng,
					id: creditId,
					value: 0,
					showMemo: true
				});
			}
			return true;
		});
		var indexedCredit = _.indexBy(credits, 'id');
		var additionalCredits = [];

		var vatCreditFromPrevPeriod_value = period.custrecord_clu_il_sp_addcred_period_prec ? period.custrecord_clu_il_sp_addcred_period_prec : 0;
		if (!vatCreditFromPrevPeriod_value || vatCreditFromPrevPeriod_value == 0) {
			vatCreditFromPrevPeriod_value = period.custrecord_clu_il_solper_cred_per_prec;
		}
		additionalCredits.push({
			label: 'Credito da periodo precedente',
			label_eng: 'Previous Period Credit VAT Amount',
			value: vatCreditFromPrevPeriod_value,
			id: 'vatCreditFromPrevPeriod',
			editable: false
		});


		//-------------------------------------
		var remainingCreditVatAmount_value = 0;
		var remainingCreditVatAmount_maxValue = 0;
		if (period.custrecord_clu_il_sp_addcred_period_used) {
			remainingCreditVatAmount_value = period.custrecord_clu_il_sp_addcred_period_used;
		} else if (indexedCredit['remainingCreditVatAmount'] && indexedCredit['remainingCreditVatAmount'].value) {
			remainingCreditVatAmount_value = indexedCredit['remainingCreditVatAmount'].value;
		}
		if (indexedCredit['remainingCreditVatAmount'] && indexedCredit['remainingCreditVatAmount'].maxValue) {
			remainingCreditVatAmount_maxValue = indexedCredit['remainingCreditVatAmount'].maxValue;
		}
		additionalCredits.push({
			label: 'Credito Iva utilizzato in compensazione nel presente periodo',
			label_eng: 'Previous Period Credit VAT Amount used in compensation in this period',
			maxValue: remainingCreditVatAmount_maxValue,
			value: remainingCreditVatAmount_value,
			id: 'remainingCreditVatAmount',
			editable: true
		});
		//-------------------------------------
		var vatCreditFromPrevPeriodRemaining_value = vatCreditFromPrevPeriod_value - remainingCreditVatAmount_value;
		additionalCredits.push({
			label: 'Credito Iva da periodo precedente residuo',
			label_eng: 'Previous Period Credit VAT Amount Remaining',
			value: vatCreditFromPrevPeriodRemaining_value,
			id: 'vatCreditFromPrevPeriodRemaining',
			editable: false
		});
		//-------------------------------------
		var vatCreditAnnualCompensation_value = period.custrecord_clu_il_sp_addcred_annual_comp ? period.custrecord_clu_il_sp_addcred_annual_comp : 0;
		additionalCredits.push({
			label: 'Credito Iva annuale compensabile',
			label_eng: 'Annual Credit VAT Amount Available',
			value: vatCreditAnnualCompensation_value,
			id: 'vatCreditAnnualCompensation',
			editable: false
		});
		//-------------------------------------
		var remainingPreviousYearCreditVatAmount_value = 0;
		var remainingPreviousYearCreditVatAmount_maxValue = 0;
		if (period.custrecord_clu_il_sp_addcred_annual_used) {
			remainingPreviousYearCreditVatAmount_value = period.custrecord_clu_il_sp_addcred_annual_used;
		} else if (indexedCredit['remainingPreviousYearCreditVatAmount'] && indexedCredit['remainingPreviousYearCreditVatAmount'].value) {
			remainingPreviousYearCreditVatAmount_value = indexedCredit['remainingPreviousYearCreditVatAmount'].value;
		}
		if (indexedCredit['remainingPreviousYearCreditVatAmount'] && indexedCredit['remainingPreviousYearCreditVatAmount'].maxValue) {
			remainingPreviousYearCreditVatAmount_maxValue = indexedCredit['remainingPreviousYearCreditVatAmount'].maxValue;
		}
		additionalCredits.push({
			label: 'Credito Iva annuale utilizzato in compensazione nel presente periodo',
			label_eng: 'Annual Credit VAT Amount used in compensation in this period',
			maxValue: remainingPreviousYearCreditVatAmount_maxValue,
			value: remainingPreviousYearCreditVatAmount_value,
			id: 'remainingPreviousYearCreditVatAmount',
			editable: true
		});
		//-------------------------------------
		var vatCreditAnnualRemaining_value = period.custrecord_clu_il_sp_addcred_annual_rema ? period.custrecord_clu_il_sp_addcred_annual_rema : 0;

		additionalCredits.push({
			label: 'Credito Iva annuale residuo',
			label_eng: 'Annual Credit VAT Amount Remaining',
			value: vatCreditAnnualRemaining_value,
			id: 'vatCreditAnnualRemaining',
			editable: false
		});

		//-------------------------------------
		var InterestsQuarter_value;
		if (period.addCred_quarterlyVatInterests) {
			InterestsQuarter_value = period.addCred_quarterlyVatInterests;
		} else if (period.custrecord_clu_il_solper_inter_dovuti) {
			InterestsQuarter_value = period.custrecord_clu_il_solper_inter_dovuti;
		}
		if (isQuarter /* && !DontEvaluateInterest*/ ) {
			additionalCredits.push({
				label: 'Interessi dovuti liquidazioni IVA trimestrali',
				label_eng: 'Interests quarter',
				value: InterestsQuarter_value,
				id: 'InterestsQuarter',
				editable: false
			});
		}
		//-------------------------------------
		var solarYears = _getListOfSolarYears({
			yearsIds: solarYear
		});

		var depVatAmnt = solarYears[0].annualDepositVatAmount;
		additionalCredits.push({
			label: 'Acconto Iva',
			label_eng: 'VAT Deposit',
			value: depVatAmnt,
			id: 'vatDeposit',
			editable: false
		});

		var vatDepositAmnt = 0;
		if(isLastPeriod){
			if(depVatAmnt) {
				vatDepositAmnt += parseFloat(depVatAmnt);
			}
		}

		log.debug('Test_Acconto', 'solarYears: ' + JSON.stringify(solarYears));
		log.debug('Test_Acconto', vatDepositAmnt);
		creditsConfig.run().each(function (element) {
			var creditId = element.getValue('internalid');
			var name = element.getValue('name');
			var nameEng = element.getValue('custrecord_clu_il_creditsconfig_name_eng');
			if (!_.findWhere(additionalCredits, {
					id: creditId
				})) {
				additionalCredits.push({
					label: name,
					label_eng: nameEng,
					id: creditId,
					value: 0,
					showMemo: true,
					editable: true
				});
			}
			return true;
		});
		vatSummary.creditRefund = remainingCredits.creditRefund;
		vatSummary.credits = credits;
		vatSummary.additionalCredits = additionalCredits;
		vatSummary.annualVatDeposit = remainingCredits.annualVatDeposit;
		vatSummary.calculationMethod = remainingCredits.calculationMethod;
		vatSummary.annualVatDepositAlreadySaved = remainingCredits.annualVatDeposit && remainingCredits.annualVatDeposit != 0;
		vatSummary.creditRefundAlreadySaved = remainingCredits.creditRefund && remainingCredits.creditRefund != 0;
		vatSummary.previousYearTotalCreditVatAmount = remainingCredits.previousYearTotalCreditVatAmount;
		vatSummary.remainingAnnualCreditVatAmount = remainingCredits.remainingAnnualCreditVatAmount;

		var finalTotalVatAmount = totalVatAmount;

		_.each(credits, function (credit) {
			finalTotalVatAmount -= parseFloat(credit.value || 0);
		});

		vatSummary.finalPeriodIsOnDebit = (Math.round(finalTotalVatAmount * 100) / 100) > 0;
		vatSummary.finalPeriodIsOnCredit = (Math.round(finalTotalVatAmount * 100) / 100) < 0;
		vatSummary.finalPeriodIsBalanced = (Math.round(finalTotalVatAmount * 100) / 100) == 0;

		log.debug('Test_Acconto', 'finalTotalVatAmount: ' + finalTotalVatAmount);
		log.debug('Test_Acconto', 'vatDepositAmnt: ' + vatDepositAmnt);
		var absVatAmnt = Math.abs(finalTotalVatAmount);
		if (vatDepositAmnt != 0 && vatDepositAmnt.toString() != 'NaN') {
			if (vatSummary.finalPeriodIsOnDebit) {
				absVatAmnt -= vatDepositAmnt;
				finalTotalVatAmount -= vatDepositAmnt;
			} else {
				absVatAmnt += vatDepositAmnt;
				finalTotalVatAmount += vatDepositAmnt;
			}
		}
		log.debug('Test_Acconto', 'finalTotalVatAmount: ' + finalTotalVatAmount);

		var vals = search.lookupFields({
			type: 'customrecord_clu_il_vat_subsolarperiods',
			id: period.id,
			columns: ['custrecord_clu_il_solper_imp_a_credito', 'custrecord_clu_il_sp_addcred_period_rema']
		});

		if (vals) {
			var creditAmt = parseFloat(vals.custrecord_clu_il_solper_imp_a_credito || '0');
			var credRema = parseFloat(vals.custrecord_clu_il_sp_addcred_period_rema || '0');
			var sumNextperCreditRema = creditAmt + credRema;
			
			if (sumNextperCreditRema > 0) {
				sumNextperCreditRema = +sumNextperCreditRema + (vatDepositAmnt ? +vatDepositAmnt : 0);
			}
			//custrecord_clu_il_sp_addcred_period_rema
			if (sumNextperCreditRema > 0) {
				vatSummary.totalVatCreditForSuccessivePeriod = sumNextperCreditRema;
			}
		}

		vatSummary.finalPeriodIsOnDebit = (Math.round(finalTotalVatAmount * 100) / 100) > 0;
		vatSummary.finalPeriodIsOnCredit = (Math.round(finalTotalVatAmount * 100) / 100) < 0;
		vatSummary.finalPeriodIsBalanced = (Math.round(finalTotalVatAmount * 100) / 100) == 0;

		vatSummary.finalTotalVatAmount = finalTotalVatAmount; //debitVatAmount
		vatSummary.finalTotalAbsoluteVatAmount = absVatAmnt;

		vatSummary.isDefinitive = period.isDefinitive;
		vatSummary.startDate = period.startDateString;
		vatSummary.endDate = period.endDateString;

		
		if(isController){
			vatSummary.totalBalanceControlledSubsidiaries = totalBalanceControlledSubsidiaries;
			vatSummary.summaryVatGroupController = "";
			if(isController){
				vatSummary.summaryVatGroupController = 0;
				if (vatSummary.finalPeriodIsOnDebit && totalBalanceControlledSubsidiaries < 0) {
					vatSummary.summaryVatGroupController = roundNumber(absVatAmnt - Math.abs(totalBalanceControlledSubsidiaries));
				}
		
				if (vatSummary.finalPeriodIsOnDebit && totalBalanceControlledSubsidiaries > 0) {
					vatSummary.summaryVatGroupController = roundNumber(absVatAmnt + Math.abs(totalBalanceControlledSubsidiaries));
				}
		
				if (!vatSummary.finalPeriodIsOnDebit && totalBalanceControlledSubsidiaries < 0) {
					vatSummary.summaryVatGroupController = roundNumber(absVatAmnt + Math.abs(totalBalanceControlledSubsidiaries)) * -1;
				}
		
				if (!vatSummary.finalPeriodIsOnDebit && totalBalanceControlledSubsidiaries > 0) {
					vatSummary.summaryVatGroupController = roundNumber(absVatAmnt - Math.abs(totalBalanceControlledSubsidiaries)) * -1;
				}
			}
		}
		// vatSummary.totalBalanceControlledSubsidiaries = totalBalanceControlledSubsidiaries;
		// if(isController){
		// 	vatSummary.totalVatAmountOriginal = JSON.parse(JSON.stringify(vatSummary.totalVatAmount)); 
		// 	if (vatSummary.periodIsOnDebit && totalBalanceControlledSubsidiaries < 0) {
		// 		vatSummary.totalVatAmount = roundNumber(absVatAmnt - Math.abs(totalBalanceControlledSubsidiaries));
		// 	}
	
		// 	if (vatSummary.periodIsOnDebit && totalBalanceControlledSubsidiaries > 0) {
		// 		vatSummary.totalVatAmount = roundNumber(absVatAmnt + Math.abs(totalBalanceControlledSubsidiaries));
		// 	}
	
		// 	if (!vatSummary.periodIsOnDebit && totalBalanceControlledSubsidiaries < 0) {
		// 		vatSummary.totalVatAmount = roundNumber(absVatAmnt + Math.abs(totalBalanceControlledSubsidiaries)) * -1;
		// 	}
	
		// 	if (!vatSummary.periodIsOnDebit && totalBalanceControlledSubsidiaries > 0) {
		// 		vatSummary.totalVatAmount = roundNumber(absVatAmnt - Math.abs(totalBalanceControlledSubsidiaries)) * -1;
		// 	}
		// }

		if(solarPeriodsAmountsObj) {
			vatSummary.solarPeriodsAmountsObj = solarPeriodsAmountsObj;
		}

		vatSummary.isVatGroup = isController;
		vatSummary.isVatGroupLineEnable = isVatGroupLineEnable;
		vatSummary.subsidiaryControllerName = subsidiaryControllerName;
		vatSummary.subsidiaryControllerVatRegNumber = subsidiaryControllerVatRegNumber;
		vatSummary.periodTranslate = periodTranslate;
		vatSummary.exludeARLipeTaxCodesTotal = exludeARLipeTaxCodesTotal || 0;
		vatSummary.exludeAPLipeTaxCodesTotal = exludeAPLipeTaxCodesTotal || 0;

		var subsidiaryInfo = getSubsidiaryInformation(subsidiary);

		var todayDate = format.format({
			value: new Date(),
			type: format.Type.DATE
		});
		var spacerImg = file.load({
			id: './IL_vat_register_templates/CLU_IL_Spacer.png'
		});
		log.debug('spacerImg.url', spacerImg.url);
		var additionalInfo = {};
		additionalInfo.subsidiaryInfo = {};
		additionalInfo.subsidiaryInfo.companyLegalName = subsidiaryInfo.companyLegalName;
		additionalInfo.subsidiaryInfo.vatRegNumberLabel = subsidiaryInfo.vatRegNumberLabel;
		additionalInfo.subsidiaryInfo.vatRegNumber = subsidiaryInfo.vatRegNumber;
		additionalInfo.subsidiaryInfo.fiscalCode = subsidiaryInfo.fiscalCode;
		additionalInfo.subsidiaryInfo.atecoActivityCode = subsidiaryInfo.atecoActivityCode;
		additionalInfo.subsidiaryInfo.atecoActivityDescription = subsidiaryInfo.atecoActivityDescription;
		additionalInfo.subsidiaryInfo.companyAddress = subsidiaryInfo.companyAddress;
		additionalInfo.year = year;
		additionalInfo.startDate = currentStrategyElement.startDate;
		additionalInfo.endDate = currentStrategyElement.endDate;
		additionalInfo.spacerImg = fixSpecialCharacters(spacerImg.url);
		additionalInfo.lastUpdate = todayDate;

		var templateDataSettlement = {};
		templateDataSettlement.templateData = {
			vatSettlement: vatSummary,
			lastUpdate: todayDate,
			startDate: currentStrategyElement.startDate,
			endDate: currentStrategyElement.endDate,
			isLastPeriod: isLastPeriod,
			UIContext: false,
			additionalInfo: additionalInfo
		}

		return templateDataSettlement;
	}

	function _getAnnualVatSettlementObj(options) {
		var year = options.year;
		var solarYear = options.solarYear;
		var register = options.register;
		var solarPeriods = options.solarPeriods;
		var periods = options.periods;
		var vatSettlementFolder = options.vatSettlementFolder;
		var invokerStrategy = options.invokerStrategy;

		log.debug('resultsGroup - VATSETTLEMENT', 'Going to sum for annual vat settlement');
		var optionsFileName = {
			solarYear: solarYear,
			register: register,
			periods: periods
		};
		var annualVatSettlementFileName = _getVatSettlementFileName(optionsFileName) + '.pdf';

		var periodIds = _.sortBy(_.pluck(solarPeriods, 'internalId'));

		log.debug('resultsGroup - VATSETTLEMENT', 'periodIds.length: ' + periodIds.length);
		var summedVatSettlementObj = {};
		var orderedTypes = ['Vendite', 'Acquisti', 'Corrispettivi'];

		for (var i = 0; i < periodIds.length; i++) {
			var auxFileId = invokerStrategy.regAuxFiles[periodIds[i]];
			log.debug('resultsGroup - VATSETTLEMENT', 'auxFileId: ' + auxFileId);

			if (auxFileId) {
				var auxFileContent = file.load({
					id: auxFileId
				}).getContents();
				var auxObj = JSON.parse(auxFileContent);

				log.debug('resultsGroup - VATSETTLEMENT', 'summedVatSettlementObj: ' + JSON.stringify(summedVatSettlementObj));

				if (!summedVatSettlementObj.templateData) {
					summedVatSettlementObj.templateData = {};
					var lastUpdate = new Date();
					lastUpdate = lastUpdate.toLocaleString();
					summedVatSettlementObj.templateData.lastUpdate = lastUpdate;
					summedVatSettlementObj.fileName = annualVatSettlementFileName;
					summedVatSettlementObj.vatSettlementFolder = vatSettlementFolder;
					summedVatSettlementObj.templateData.additionalInfo = auxObj.templateData.additionalInfo;
					var startDate = '01/01/' + year;
					var endDate = '31/12/' + year;
					summedVatSettlementObj.templateData.additionalInfo.startDate = startDate;
					summedVatSettlementObj.templateData.additionalInfo.endDate = endDate;

					summedVatSettlementObj.templateData.startDate = startDate;
					summedVatSettlementObj.templateData.endDate = endDate;

					log.debug('resultsGroup - VATSETTLEMENT', 'Going to declare vatSettlement');
					summedVatSettlementObj.templateData.vatSettlement = {};
					summedVatSettlementObj.templateData.vatSettlement.startDate = startDate;
					summedVatSettlementObj.templateData.vatSettlement.endDate = endDate;
					log.debug('resultsGroup - VATSETTLEMENT', 'summedVatSettlementObj.templateData.vatSettlement: ' + JSON.stringify(summedVatSettlementObj.templateData.vatSettlement));

					summedVatSettlementObj.templateData.vatSettlement.totalDebitVatAmount = 0;
					summedVatSettlementObj.templateData.vatSettlement.totalCreditVatAmount = 0;
					summedVatSettlementObj.templateData.vatSettlement.totalCreditBaseAmount = 0;
					summedVatSettlementObj.templateData.vatSettlement.totalDebitBaseAmount = 0;
					summedVatSettlementObj.templateData.vatSettlement.totalReverseChargeBaseAmount = 0;
					summedVatSettlementObj.templateData.vatSettlement.totalReverseChargeVATAmount = 0;
					summedVatSettlementObj.templateData.vatSettlement.totalVatAmount = 0;
					summedVatSettlementObj.templateData.vatSettlement.totalAbsoluteVatAmount = 0;
					summedVatSettlementObj.templateData.vatSettlement.interestsAmount = 0;
					summedVatSettlementObj.templateData.vatSettlement.creditRefund = 0;
					summedVatSettlementObj.templateData.vatSettlement.creditRefundAlreadySaved = 0;
					summedVatSettlementObj.templateData.vatSettlement.remainingAnnualCreditVatAmount = 0;
					summedVatSettlementObj.templateData.vatSettlement.finalTotalVatAmount = 0;
					summedVatSettlementObj.templateData.vatSettlement.finalTotalAbsoluteVatAmount = 0;

					log.debug('resultsGroup - VATSETTLEMENT', 'Going to declare summaries');
					summedVatSettlementObj.templateData.vatSettlement.summaries = [];
					log.debug('resultsGroup - VATSETTLEMENT', '1');
					for (var ordId = 0; ordId < orderedTypes.length; ordId++) {
						log.debug('resultsGroup - VATSETTLEMENT', '1 ordId: ' + ordId);
						summedVatSettlementObj.templateData.vatSettlement.summaries.push({
							vatType: orderedTypes[ordId],
							totalBaseAmount: 0,
							totalNonDeductibleVatAmount: 0,
							totalDeductibleVatAmount: 0,
							ReverseChargeTotalBaseAmount: 0,
							ReverseChargeTotalVATAmount: 0,
							SplitPaymentTotalBaseAmount: 0,
							SplitPaymentDeductibleVatAmount: 0,
							sections: []
						});
					}
				}

				for (var y = 0; y < orderedTypes.length; y++) {
					var sumObj = _.findWhere(summedVatSettlementObj.templateData.vatSettlement.summaries, {
						vatType: orderedTypes[y]
					});
					var periodSumObj = _.findWhere(auxObj.templateData.vatSettlement.summaries, {
						vatType: orderedTypes[y]
					});
					sumObj.totalBaseAmount += periodSumObj.totalBaseAmount || 0;
					sumObj.totalNonDeductibleVatAmount += periodSumObj.totalNonDeductibleVatAmount || 0;
					sumObj.totalDeductibleVatAmount += periodSumObj.totalDeductibleVatAmount || 0;
					sumObj.ReverseChargeTotalBaseAmount += periodSumObj.ReverseChargeTotalBaseAmount || 0;
					sumObj.ReverseChargeTotalVATAmount += periodSumObj.ReverseChargeTotalVATAmount || 0;
					sumObj.SplitPaymentTotalBaseAmount += periodSumObj.SplitPaymentTotalBaseAmount || 0;
					sumObj.SplitPaymentDeductibleVatAmount += periodSumObj.SplitPaymentDeductibleVatAmount || 0;

					var sectionNames = _.pluck(periodSumObj.sections, 'name');
					for (var j = 0; j < sectionNames.length; j++) {
						var sectionDetObj = _.findWhere(sumObj.sections, {
							name: sectionNames[j]
						});
						var periodDetObj = _.findWhere(periodSumObj.sections, {
							name: sectionNames[j]
						});
						if (sectionDetObj == undefined) {
							var tempObj = {};
							tempObj.name = sectionNames[j];
							tempObj.lines = periodDetObj.lines;
							tempObj.totalBaseAmount = periodDetObj.totalBaseAmount;
							tempObj.totalNonDeductibleVatAmount = periodDetObj.totalNonDeductibleVatAmount;
							tempObj.totalDeductibleVatAmount = periodDetObj.totalDeductibleVatAmount;
							sumObj.sections.push(tempObj);
						} else {
							sectionDetObj.totalBaseAmount += periodDetObj.totalBaseAmount;
							sectionDetObj.totalNonDeductibleVatAmount += periodDetObj.totalNonDeductibleVatAmount;
							sectionDetObj.totalDeductibleVatAmount += periodDetObj.totalDeductibleVatAmount;

							var vatNames = _.pluck(periodDetObj.lines, 'name');
							for (var x = 0; x < vatNames.length; x++) {
								var sectionVatDetObj = _.findWhere(sectionDetObj.lines, {
									name: vatNames[x]
								});
								var periodVatDetObj = _.findWhere(periodDetObj.lines, {
									name: vatNames[x]
								});
								if (sectionVatDetObj == undefined) {
									var tempObj = {};
									tempObj.name = vatNames[x];
									tempObj.rate = periodVatDetObj.rate;
									tempObj.description = periodVatDetObj.description;
									tempObj.baseAmount = periodVatDetObj.baseAmount;
									tempObj.deductibleVatAmount = periodVatDetObj.deductibleVatAmount;
									tempObj.nonDeductibleVatAmount = periodVatDetObj.nonDeductibleVatAmount;
									sectionDetObj.lines.push(tempObj);
								} else {
									sectionVatDetObj.baseAmount += periodVatDetObj.baseAmount;
									sectionVatDetObj.nonDeductibleVatAmount += periodVatDetObj.nonDeductibleVatAmount;
									sectionVatDetObj.deductibleVatAmount += periodVatDetObj.deductibleVatAmount;
								}

							}

						}
					}
				}

				log.debug('resultsGroup - VATSETTLEMENT', 'Going to sum amount values - current summedVatSettlementObj: ' + JSON.stringify(summedVatSettlementObj));
				summedVatSettlementObj.templateData.vatSettlement.totalDebitVatAmount += auxObj.templateData.vatSettlement.totalDebitVatAmount || 0;
				summedVatSettlementObj.templateData.vatSettlement.totalCreditVatAmount += auxObj.templateData.vatSettlement.totalCreditVatAmount || 0;
				summedVatSettlementObj.templateData.vatSettlement.totalCreditBaseAmount += auxObj.templateData.vatSettlement.totalCreditBaseAmount || 0;
				summedVatSettlementObj.templateData.vatSettlement.totalDebitBaseAmount += auxObj.templateData.vatSettlement.totalDebitBaseAmount || 0;
				summedVatSettlementObj.templateData.vatSettlement.totalReverseChargeBaseAmount += auxObj.templateData.vatSettlement.totalReverseChargeBaseAmount || 0;
				summedVatSettlementObj.templateData.vatSettlement.totalReverseChargeVATAmount += auxObj.templateData.vatSettlement.totalReverseChargeVATAmount || 0;
				summedVatSettlementObj.templateData.vatSettlement.totalVatAmount += auxObj.templateData.vatSettlement.totalVatAmount || 0;
				summedVatSettlementObj.templateData.vatSettlement.totalAbsoluteVatAmount += auxObj.templateData.vatSettlement.totalAbsoluteVatAmount || 0;
				summedVatSettlementObj.templateData.vatSettlement.interestsAmount += auxObj.templateData.vatSettlement.interestsAmount || 0;
				summedVatSettlementObj.templateData.vatSettlement.creditRefund += auxObj.templateData.vatSettlement.creditRefund || 0;
				summedVatSettlementObj.templateData.vatSettlement.creditRefundAlreadySaved += auxObj.templateData.vatSettlement.creditRefundAlreadySaved || 0;
				summedVatSettlementObj.templateData.vatSettlement.remainingAnnualCreditVatAmount += auxObj.templateData.vatSettlement.remainingAnnualCreditVatAmount || 0;
				summedVatSettlementObj.templateData.vatSettlement.finalTotalVatAmount += auxObj.templateData.vatSettlement.finalTotalVatAmount || 0;
				summedVatSettlementObj.templateData.vatSettlement.finalTotalAbsoluteVatAmount += auxObj.templateData.vatSettlement.finalTotalAbsoluteVatAmount || 0;
				log.debug('resultsGroup - VATSETTLEMENT', 'After sum values - current summedVatSettlementObj: ' + JSON.stringify(summedVatSettlementObj));
			}
		}

		var totalVAT = summedVatSettlementObj.templateData.vatSettlement.totalCreditVatAmount - summedVatSettlementObj.templateData.vatSettlement.totalDebitVatAmount;
		if (totalVAT < 0) {
			summedVatSettlementObj.templateData.vatSettlement.periodIsOnDebit = true;
			summedVatSettlementObj.templateData.vatSettlement.totalAbsoluteVatAmount = Math.abs(totalVAT);
		}
		summedVatSettlementObj.templateData.vatSettlement.isAnnual = true;
		return summedVatSettlementObj;
	}

	function _createVATSettlmentFile(vatSettlementData) {
		log.debug('getVATSettlment', 'vatSettlementData: ' + JSON.stringify(vatSettlementData));

		// Mappare json in modo da mergiarlo con template vatsettlement
		var templateStr = file.load({
			id: './IL_vat_register_templates/IL_vat_settlement_template.html'
		}).getContents();

		log.debug('getVATSettlment', 'File loaded');

		var buildListHtmlLayout = _.template(templateStr);
		log.debug('getVATSettlment', 'template binder generated');
		var mergedListHtmlLayout = buildListHtmlLayout(vatSettlementData);
		log.debug('getVATSettlment', 'template merged!');

		log.debug('PDF', 'START PDF creation');
		var startTime = new Date().getTime();
		var pdfFile = render.xmlToPdf({
			xmlString: mergedListHtmlLayout
		});
		log.debug('PDF', 'fileName: ' + vatSettlementData.fileName);
		pdfFile.name = vatSettlementData.fileName;
		pdfFile.folder = vatSettlementData.vatSettlementFolder;
		log.debug('going to create file');
		log.debug('END', 'START PDF creation');
		var createdFileId = pdfFile.save();
		var endTime = new Date().getTime();
		log.debug('Time compare', '1 - ' + ((endTime - startTime) / 1000) + ' sec');
		return createdFileId;

	}

	function getRchType() {
		var getRchTypeFunction = function (el, columnResult, labelColums) {
			var result = {
				internalid: el.getValue(columnResult[labelColums['internalid']]),
				rchType_text: el.getValue(columnResult[labelColums['rchType']])
			}
			return result;
		};
		var customrecord_il_seqnum_sectionalSearchObj = search.create({
			type: "customrecord_il_seqnum_sectional",
			filters: [
				["isinactive", "is", "F"]
			],
			columns: [
				search.createColumn({
					name: "internalid",
					label: "internalid"
				}),
				search.createColumn({
					name: "formulatext",
					formula: "{custrecord_clu_il_secttype_rch_type}",
					label: "rchType"
				})
			]
		});
		var results = getAllResults(customrecord_il_seqnum_sectionalSearchObj, getRchTypeFunction);
		var mappedResults = results.reduce(function (agg, el) {
			agg[el.internalid] = el.rchType_text;
			return agg;
		}, {})
		return mappedResults;
	}

	function getVatTypes() {
		var getVatTypesFunction = function (el, columnResult, labelColums) {
			var result = {
				internalid: el.getValue(columnResult[labelColums['internalid']]),
				name: el.getValue(columnResult[labelColums['name']]),
				order: el.getValue(columnResult[labelColums['order']]),
				print: el.getValue(columnResult[labelColums['print']]),
			}
			return result;
		};
		var customrecord_clu_il_vat_typesSearchObj = search.create({
			type: "customrecord_clu_il_vat_types",
			filters: [
				["isinactive", "is", "F"]
			],
			columns: [
				search.createColumn({
					name: "custrecord_clu_il_vattype_order",
					label: "order"
				}),
				search.createColumn({
					name: "custrecord_clu_il_vattype_printvatreg",
					label: "print"
				}),
				search.createColumn({
					name: "name",
					sort: search.Sort.ASC,
					label: "name"
				}),
				search.createColumn({
					name: "internalid",
					label: "internalid"
				})
			]
		});
		var results = getAllResults(customrecord_clu_il_vat_typesSearchObj, getVatTypesFunction);
		return results;
	}

	function _sumKey(arr, key) {
		if (_.isEmpty(arr)) {
			return 0
		} else {
			return _.reduce(
				_.pluck(arr, key),
				function (memo, num) {
					return parseFloat(memo || 0) + parseFloat(num || 0);
				});
		}
	}

	function memorySizeOf(obj) {
		var bytes = 0;

		function sizeOf(obj) {
			if (obj !== null && obj !== undefined) {
				switch (typeof obj) {
					case 'number':
						bytes += 8;
						break;
					case 'string':
						bytes += obj.length * 2;
						break;
					case 'boolean':
						bytes += 4;
						break;
					case 'object':
						var objClass = Object.prototype.toString.call(obj).slice(8, -1);
						if (objClass === 'Object' || objClass === 'Array') {
							for (var key in obj) {
								if (!obj.hasOwnProperty(key)) continue;
								sizeOf(obj[key]);
							}
						} else bytes += obj.toString().length * 2;
						break;
				}
			}
			return bytes;
		};

		function formatByteSize(bytes) {
			if (bytes < 1024) return bytes + " bytes";
			else if (bytes < 1048576) return (bytes / 1024).toFixed(3) + " KiB";
			else if (bytes < 1073741824) return (bytes / 1048576).toFixed(3) + " MiB";
			else return (bytes / 1073741824).toFixed(3) + " GiB";
		};

		return formatByteSize(sizeOf(obj));
	};

	var _getListOfSolarPeriods = function (options) {
		var filters,
			columns,
			periods,
			startDate,
			endDate;
		filters = [];
		if (options.periodsIds) {
			options.periodsIds = _.pluck(options.periodsIds, 'internalId');
		}

		if (!_.isEmpty(options.periodsIds) && typeof options.periodsIds != 'undefined') {
			filters.push(['internalid', 'anyOf', options.periodsIds]);
		}

		if (typeof options.date != 'undefined') {
			options.dateFrom = options.date;
			options.dateTo = options.date;
		}

		if (typeof options.dateFrom != 'undefined') {
			if (filters.length > 0) {
				filters.push('AND');
			}
			filters.push(['custrecord_clu_il_solarperiod_enddate', 'onorafter', options.dateFrom]);
		}

		if (typeof options.dateTo != 'undefined') {
			if (filters.length > 0) {
				filters.push('AND');
			}
			filters.push(['custrecord_clu_il_solarperiod_startdate', 'onorbefore', options.dateTo]);
		}

		if (typeof options.solarYears != 'undefined') {
			if (filters.length > 0) {
				filters.push('AND');
			}
			filters.push(['custrecord_clu_il_par_sub_solaryear', 'anyof', options.solarYears]);
		}

		if (typeof options.isQuarter != 'undefined') {
			if (filters.length > 0) {
				filters.push('AND');
			}
			filters.push(['custrecord_clu_il_solarperiod_isquarter', 'is', (options.isQuarter ? 'T' : 'F')]);
		}
		/*
			 if (typeof options.isDefinitive != 'undefined') {
			 filters.push(new nlobjSearchFilter('custrecord_clu_il_definitive', null, 'is', options.isDefinitive ? 'T' : 'F'));
			 }*/
		columns = [
			'internalid',
			'custrecord_clu_il_solarperiod_startdate',
			'custrecord_clu_il_solarperiod_enddate',
			'custrecord_clu_il_taxperiodname',
			'custrecord_clu_il_taxperiod',
			'custrecord_clu_il_par_sub_solaryear',
			'custrecord_clu_il_solarperiod_isquarter',
			'custrecord_clu_il_definitive',
			'custrecord_clu_il_solper_vatsettcredits',
			'custrecord_clu_il_solper_creditvatamount',
			'custrecord_clu_il_solper_usedcreditvat',
			'custrecord_clu_il_solper_usedannvatamt',
			'custrecord_clu_il_solper_vatisclosed',
			'custrecord_clu_il_solper_vatsetcompleted',
			'custrecord_clu_il_solper_journalclosevat',
			'custrecord_clu_il_solper_journalinterest',
			'custrecord_clu_il_solper_journalpayment',
			'custrecord_clu_il_solper_department',
			'custrecord_clu_il_solper_class',
			'custrecord_clu_il_solper_location',
			'custrecord_clu_il_solper_f24',
			'custrecord_clu_il_sp_addcred_period_prec',
			'custrecord_clu_il_sp_addcred_period_used',
			'custrecord_clu_il_sp_addcred_period_rema',
			'custrecord_clu_il_sp_addcred_annual_comp',
			'custrecord_clu_il_sp_addcred_annual_used',
			'custrecord_clu_il_sp_addcred_annual_rema',
			'custrecord_clu_il_sp_addcred_inter_iva_t',
			'custrecord_clu_il_solper_cred_per_prec',
			'custrecord_clu_il_solper_inter_dovuti',
			'custrecord_clu_il_solpe_controlled_summa',
		];
		periodsSrc = search.create({
			type: "customrecord_clu_il_vat_subsolarperiods",
			filters: filters,
			columns: columns
		});
		var getResultsFromSavedSearch = function (el, columnResult, labelColums) {
			var sDate = el.getValue('custrecord_clu_il_solarperiod_startdate');
			var eDate = el.getValue('custrecord_clu_il_solarperiod_enddate');
			var startDate = sDate ? stringToDate(sDate) : '';
			var endDate = eDate ? stringToDate(eDate) : '';
			var creditsJSON = [];
			var creditJSONVal = el.getValue('custrecord_clu_il_solper_vatsettcredits');
			if (!_.isEmpty(creditJSONVal)) {
				try {
					creditsJSON = JSON.parse(creditJSONVal);
				} catch (exc) {}
			}
			var result = {
				id: el.getValue('internalid'),
				startDateString: sDate,
				startDate: startDate,
				startDateTimestamp: startDate ? startDate.getTime() : 0,
				endDateString: eDate,
				endDate: endDate,
				endDateTimestamp: endDate ? endDate.getTime() : 0,
				taxPeriodName: el.getValue('custrecord_clu_il_taxperiodname'),
				taxPeriodId: el.getValue('custrecord_clu_il_taxperiod'),
				parentSubsidiarySolarYear: el.getValue('custrecord_clu_il_par_sub_solaryear'),
				isQuarter: el.getValue('custrecord_clu_il_solarperiod_isquarter') == 'T',
				isDefinitive: el.getValue('custrecord_clu_il_definitive') == 'T',
				credits: creditsJSON,
				creditVatAmount: el.getValue('custrecord_clu_il_solper_creditvatamount'),
				usedCreditVatAmount: el.getValue('custrecord_clu_il_solper_usedcreditvat'),
				usedAnnualVatAmount: el.getValue('custrecord_clu_il_solper_usedannvatamt'),
				vatIsClosed: el.getValue('custrecord_clu_il_solper_vatisclosed') == 'T',
				vatSettlementsIsCompleted: el.getValue('custrecord_clu_il_solper_vatsetcompleted') == 'T',
				closingVatJournal: el.getValue('custrecord_clu_il_solper_journalclosevat'),
				interestsJournal: el.getValue('custrecord_clu_il_solper_journalinterest'),
				paymentJournal: el.getValue('custrecord_clu_il_solper_journalpayment'),
				department: el.getValue('custrecord_clu_il_solper_department'),
				classification: el.getValue('custrecord_clu_il_solper_class'),
				location: el.getValue('custrecord_clu_il_solper_location'),
				attachedF24: el.getValue('custrecord_clu_il_solper_f24'),
				custrecord_clu_il_sp_addcred_period_prec: el.getValue('custrecord_clu_il_sp_addcred_period_prec'), //Previous Period Credit VAT Amount
				custrecord_clu_il_sp_addcred_period_used: el.getValue('custrecord_clu_il_sp_addcred_period_used'), //Previous Period Credit VAT Amount used in compensation in this period
				custrecord_clu_il_sp_addcred_period_rema: el.getValue('custrecord_clu_il_sp_addcred_period_rema'), //Previous Period Credit VAT Amount Remaining
				custrecord_clu_il_sp_addcred_annual_comp: el.getValue('custrecord_clu_il_sp_addcred_annual_comp'), //Annual Credit VAT Amount Available
				custrecord_clu_il_sp_addcred_annual_used: el.getValue('custrecord_clu_il_sp_addcred_annual_used'), //Annual Credit VAT Amount used in compensation in this period
				custrecord_clu_il_sp_addcred_annual_rema: el.getValue('custrecord_clu_il_sp_addcred_annual_rema'), //Annual Credit VAT Amount Remaining
				custrecord_clu_il_sp_addcred_inter_iva_t: el.getValue('custrecord_clu_il_sp_addcred_inter_iva_t'), //Interests Due for Quarterly VAT Settlements
				custrecord_clu_il_solper_cred_per_prec: el.getValue('custrecord_clu_il_solper_cred_per_prec'),
				custrecord_clu_il_solper_inter_dovuti: el.getValue('custrecord_clu_il_solper_inter_dovuti'),
				controlledCreditVatSummary: el.getValue('custrecord_clu_il_solpe_controlled_summa') && el.getValue('custrecord_clu_il_solpe_controlled_summa') < 0 ? el.getValue('custrecord_clu_il_solpe_controlled_summa') : 0,
			}
			return result;
		};
		var periods = getAllResults(periodsSrc, getResultsFromSavedSearch);
		log.debug('Solar Period [list]', 'Found ' + periods.length + ' solar periods');
		return periods;
	};

	var _getListOfSolarYears = function (options) {
		var filters,
			columns,
			years;
		filters = [];
		if (typeof options.yearsIds != 'undefined') {
			filters.push(['internalid', 'anyOf', options.yearsIds]);
		}
		if (typeof options.solarYear != 'undefined') {
			if (filters.length > 0) {
				filters.push('AND');
			}
			filters.push(['custrecord_clu_il_vat_solaryear', 'equalTo', options.solarYear]);
		}
		if (typeof options.fromSolarYear != 'undefined') {
			if (filters.length > 0) {
				filters.push('AND');
			}
			filters.push(['custrecord_clu_il_vat_solaryear', 'greaterThanOrEqualTo', options.fromSolarYear]);
		}
		if (typeof options.subsidiaryId != 'undefined') {
			if (filters.length > 0) {
				filters.push('AND');
			}
			filters.push(['custrecord_clu_il_vat_subsidiary', 'is', options.subsidiaryId]);
		}
		columns = [
			'internalid',
			'custrecord_clu_il_vat_subsidiary',
			'custrecord_clu_il_vat_fiscal_year',
			'custrecord_clu_il_vat_fiscal_year_id',
			'custrecord_clu_il_vat_parent_ial2',
			'custrecord_clu_il_vat_solaryear',
			'custrecord_clu_il_solaryear_istrimestral',
			'custrecord_clu_il_solaryear_spes_semestr',
			'custrecord_clu_il_vat_yearlycredit',
			'custrecord_clu_il_vat_prevaccountcredit',
			'custrecord_clu_il_vat_calculation_method',
			'custrecord_clu_il_vat_erarioaccount',
			'custrecord_clu_il_vat_creditrefund',
			'custrecord_clu_il_vat_annualcreditretriv',
			'custrecord_clu_il_vat_zerolinesenabled',
			'custrecord_clu_il_vat_interestaccount',
			'custrecord_clu_il_vat_purchaseaccount',
			'custrecord_clu_il_vat_salesaccount',
			'custrecord_clu_il_vat_rchnazadhocsection',
			'custrecord_clu_il_vat_alwaysvalidate_dat',
			'custrecord_clu_il_vat_alwayscheckgaps',
			'custrecord_clu_il_generate_annual_aggreg',
			'custrecord_clu_il_vat_period_numb_regis',
			'custrecord_clu_il_vat_data_dal_reg_iva'
		];
		var yearsSrch = search.create({
			type: 'customrecord_clu_il_subsid_solaryear',
			filters: filters,
			columns: columns
		});
		var getResultsFromSavedSearch = function (el, columnResult, labelColums) {
			return {
				id: el.getValue('internalid'),
				subsidiary: el.getValue('custrecord_clu_il_vat_subsidiary'),
				fiscalYear: el.getValue('custrecord_clu_il_vat_fiscal_year'),
				fiscalYearId: el.getValue('custrecord_clu_il_vat_fiscal_year_id'),
				parentIAL2: el.getValue('custrecord_clu_il_vat_parent_ial2'),
				solarYear: el.getValue('custrecord_clu_il_vat_solaryear'),
				liquidazioneTrimestrale: el.getValue('custrecord_clu_il_solaryear_istrimestral') == 'T',
				spesometroSemestrale: el.getValue('custrecord_clu_il_solaryear_spes_semestr') == 'T',
				annualCreditVatAmount: el.getValue('custrecord_clu_il_vat_yearlycredit'),
				annualDepositVatAmount: el.getValue('custrecord_clu_il_vat_prevaccountcredit'),
				calculationMethod: el.getValue('custrecord_clu_il_vat_calculation_method'),
				erarioAccount: el.getValue('custrecord_clu_il_vat_erarioaccount'),
				purchaseAccount: el.getValue('custrecord_clu_il_vat_purchaseaccount'),
				interestAccount: el.getValue('custrecord_clu_il_vat_interestaccount'),
				salesAccount: el.getValue('custrecord_clu_il_vat_salesaccount'),
				annualCreditVatAmountAlreadyRetrived: el.getValue('custrecord_clu_il_vat_annualcreditretriv') == 'T',
				creditRefund: el.getValue('custrecord_clu_il_vat_creditrefund'),
				includeZeroLines: el.getValue('custrecord_clu_il_vat_zerolinesenabled') == 'T',
				useReverseChargeNationalAdHocSection: el.getValue('custrecord_clu_il_vat_rchnazadhocsection') == 'T',
				validateDate: el.getValue('custrecord_clu_il_vat_alwaysvalidate_dat') == 'T',
				checkGaps: el.getValue('custrecord_clu_il_vat_alwayscheckgaps') == 'T',
				generateAnnualAggregate: el.getValue('custrecord_clu_il_generate_annual_aggreg') == 'T',
				periodNumberingRegister: el.getValue('custrecord_clu_il_vat_period_numb_regis') == 'T',
				annualVatRegStartDate: el.getValue('custrecord_clu_il_vat_data_dal_reg_iva')
			};
		};
		years = getAllResults(yearsSrch, getResultsFromSavedSearch);
		return years;

	};

	var _getPreviousSolarYear = function (solarYear) {
		var yearAsInt = parseInt(solarYear.solarYear, 10);
		var subsidiaryId = solarYear.subsidiary;
		var previousYearAsInt = yearAsInt - 1;
		var solarYears = _getListOfSolarYears({
			subsidiaryId: subsidiaryId,
			solarYear: previousYearAsInt
		});
		var solarYear;
		if (solarYears.length == 1) {
			solarYear = solarYears[0];
		} else {
			throw 'SOLY001 - Found ' + solarYears.length + ' solar years. options solarYearId: ' + params.solarYear
		}
		return solarYear;
	};
	
	var _getRemainingCredits = function (params) {
		var dateTo = params.dateTo;
		var isControlled = params.isControlled;
		var isController = params.isController;
		var solarYears = _getListOfSolarYears({
			yearsIds: params.solarYear
		});
		var solarYear;
		if (solarYears.length == 1) {
			solarYear = solarYears[0];
		} else {
			throw 'SOLY001 - Found ' + solarYears.length + ' solar years. options solarYearId: ' + params.solarYear
		}
		var periods = _getListOfSolarPeriods({
			dateTo: params.dateTo,
			solarYears: params.solarYear
		});
		
		log.debug('Salvo periods', 'periods: ' + JSON.stringify(periods));
		
		// nlapiLogExecution('AUDIT', 'IL_VATSolarPeriods _getRemainingCredits', 'Found ' + periods.length + ' solar periods');
		// nlapiLogExecution('DEBUG', 'IL_VATSolarPeriods _getRemainingCredits', 'Periods ' + JSON.stringify(periods));
		var totalPeriodsCreditVatAmount = _sumKey(periods, 'creditVatAmount');
		var totalPeriodsUsedCreditVatAmount = _sumKey(periods, 'usedCreditVatAmount');
		var remainingPeriodsCreditVatAmount = totalPeriodsCreditVatAmount - totalPeriodsUsedCreditVatAmount;
		
		// if(isController){
		// 	var totalPeriodsControlledCreditVatSummary = _sumKey(periods, 'controlledCreditVatSummary'); //Prende tutti i crediti delle società controllate
		// 	log.debug('Salvo totalPeriodsControlledCreditVatSummary', 'totalPeriodsControlledCreditVatSummary: ' + totalPeriodsControlledCreditVatSummary);
		// 	remainingPeriodsCreditVatAmount =  remainingPeriodsCreditVatAmount +  Math.abs(totalPeriodsControlledCreditVatSummary);
		// 	log.debug('Salvo  isController remainingPeriodsCreditVatAmount', ':' + totalPeriodsControlledCreditVatSummary);
		// }
		// nlapiLogExecution('AUDIT', 'IL_VATSolarPeriods _getRemainingCredits', 'totalPeriodsCreditVatAmount ' + totalPeriodsCreditVatAmount);
		// nlapiLogExecution('AUDIT', 'IL_VATSolarPeriods _getRemainingCredits', 'totalPeriodsUsedCreditVatAmount ' + totalPeriodsUsedCreditVatAmount);
		// nlapiLogExecution('AUDIT', 'IL_VATSolarPeriods _getRemainingCredits', 'remainingPeriodsCreditVatAmount (totalPeriodsCreditVatAmount - totalPeriodsUsedCreditVatAmount) ' + remainingPeriodsCreditVatAmount);

		var creditRefund = parseFloat(solarYear.creditRefund || 0);
		//nlapiLogExecution('AUDIT', 'IL_VATSolarPeriods _getRemainingCredits', 'remainingPeriodsCreditVatAmount ' + remainingPeriodsCreditVatAmount);

		var totalAnnualCreditVatAmount = parseFloat(solarYear.annualCreditVatAmount || 0);
		var totalAnnualUsedCreditVatAmount = _sumKey(periods, 'usedAnnualVatAmount');
		var remainingAnnualCreditVatAmount = totalAnnualCreditVatAmount - totalAnnualUsedCreditVatAmount - creditRefund;

		// nlapiLogExecution('AUDIT', 'IL_VATSolarPeriods _getRemainingCredits', 'totalAnnualCreditVatAmount ' + totalAnnualCreditVatAmount);
		// nlapiLogExecution('AUDIT', 'IL_VATSolarPeriods _getRemainingCredits', 'totalAnnualUsedCreditVatAmount ' + totalAnnualUsedCreditVatAmount);
		// nlapiLogExecution('AUDIT', 'IL_VATSolarPeriods _getRemainingCredits', 'remainingAnnualCreditVatAmount ' + remainingAnnualCreditVatAmount);

		var annualVatDeposit = solarYear.annualDepositVatAmount;
		// nlapiLogExecution('AUDIT', 'IL_VATSolarPeriods _getRemainingCredits', 'annualVatDeposit (totalAnnualCreditVatAmount - totalAnnualUsedCreditVatAmount - creditRefund)' + annualVatDeposit);
		var previousSolarYear = _getPreviousSolarYear(solarYear);
		var previousYearPeriods = _getListOfSolarPeriods({
			solarYears: previousSolarYear.id
		});
		var previousYearTotalPeriodsCreditVatAmount = _sumKey(previousYearPeriods, 'creditVatAmount');
		var previousYearTotalPeriodsUsedCreditVatAmount = _sumKey(previousYearPeriods, 'usedCreditVatAmount');
		var previousYearRemainingPeriodsCreditVatAmount = previousYearTotalPeriodsCreditVatAmount - previousYearTotalPeriodsUsedCreditVatAmount;

		// nlapiLogExecution('AUDIT', 'IL_VATSolarPeriods _getRemainingCredits', 'previousYearTotalPeriodsCreditVatAmount ' + previousYearTotalPeriodsCreditVatAmount);
		// nlapiLogExecution('AUDIT', 'IL_VATSolarPeriods _getRemainingCredits', 'previousYearTotalPeriodsUsedCreditVatAmount ' + previousYearTotalPeriodsUsedCreditVatAmount);
		// nlapiLogExecution('AUDIT', 'IL_VATSolarPeriods _getRemainingCredits', 'previousYearRemainingPeriodsCreditVatAmount (previousYearTotalPeriodsCreditVatAmount-previousYearTotalPeriodsUsedCreditVatAmount)' + previousYearRemainingPeriodsCreditVatAmount);
		var previousYearTotalAnnualCreditVatAmount = parseFloat(previousSolarYear.annualCreditVatAmount || 0);
		var previousYearTotalAnnualUsedCreditVatAmount = _sumKey(previousYearPeriods, 'usedAnnualVatAmount');
		var previousYearRemainingAnnualCreditVatAmount = previousYearTotalAnnualCreditVatAmount - previousYearTotalAnnualUsedCreditVatAmount;

		// nlapiLogExecution('AUDIT', 'IL_VATSolarPeriods _getRemainingCredits', 'previousYearTotalAnnualCreditVatAmount ' + previousYearTotalAnnualCreditVatAmount);
		// nlapiLogExecution('AUDIT', 'IL_VATSolarPeriods _getRemainingCredits', 'previousYearTotalAnnualUsedCreditVatAmount ' + previousYearTotalAnnualUsedCreditVatAmount);
		// nlapiLogExecution('AUDIT', 'IL_VATSolarPeriods _getRemainingCredits', 'previousYearRemainingAnnualCreditVatAmount ' + previousYearRemainingAnnualCreditVatAmount);

		var previousYearAnnualVatDeposit = parseFloat(previousSolarYear.annualDepositVatAmount);

		var previousYearTotalCreditVatAmount = previousYearRemainingPeriodsCreditVatAmount + previousYearRemainingAnnualCreditVatAmount + previousYearAnnualVatDeposit;

		// nlapiLogExecution('AUDIT', 'IL_VATSolarPeriods _getRemainingCredits', 'previousYearAnnualVatDeposit ' + previousYearAnnualVatDeposit);
		// nlapiLogExecution('AUDIT', 'IL_VATSolarPeriods _getRemainingCredits', 'previousYearTotalCreditVatAmount (previousYearRemainingPeriodsCreditVatAmount + previousYearRemainingAnnualCreditVatAmount + previousYearAnnualVatDeposit)' + previousYearTotalCreditVatAmount);
		var calculationMethod = solarYear.calculationMethod;

		if (isControlled) {
			remainingPeriodsCreditVatAmount = 0,
				remainingAnnualCreditVatAmount = 0,
				annualVatDeposit = 0,
				calculationMethod = 0,
				previousYearTotalCreditVatAmount = 0,
				creditRefund = 0
		}

		return {
			remainingPeriodsCreditVatAmount: remainingPeriodsCreditVatAmount,
			remainingAnnualCreditVatAmount: remainingAnnualCreditVatAmount,
			annualVatDeposit: annualVatDeposit,
			calculationMethod: calculationMethod,
			previousYearTotalCreditVatAmount: previousYearTotalCreditVatAmount,
			creditRefund: creditRefund
		}
	};
	
	function getSectionalNameMirror(sectionalName) {
		var sectionalNameMirror = {
			"RevCh EU Vendor Bills/Credits Default": "RevCh EU",
			"Fatture e Note di Credito Ricevute EU RevCh": "RevCh EU",
			"RevCh Extra EU Vendor Bills/Credits Default": "RevCh Extra EU",
			"Fatture e Note di Credito Ricevute ExtraEU RevCh": "RevCh Extra EU",
			"RevCh IT Vendor Bills/Credits Default": "RevCh IT",
			"Fatture e Note di Credito Ricevute IT RevCh\n": "RevCh IT"
		};
		return sectionalNameMirror[sectionalName];
	}

	function getControlledSubsidiaries(parentVatGroupSubsidiary) {
		var subsidiarySearchObj = search.create({
			type: "subsidiary",
			filters: [
				["custrecord_il_group_vat_parent", "anyof", parentVatGroupSubsidiary]
			],
			columns: [
				search.createColumn({
					name: "internalid",
					label: "Internal ID"
				}),
			]
		});
		var subsidiariesId = [];
		subsidiarySearchObj.run().each(function (result) {
			subsidiariesId.push(result.getValue({
				name: "internalid",
				label: "Internal ID"
			}));
			return true;
		});

		return subsidiariesId;
	}

	function getSolarsPeriodsAmountSubsidiaries(fiscalYearText, taxPeriodId, subsidiariesId) {
		var customrecord_clu_il_vat_subsolarperiodsSearchObj = search.create({
			type: "customrecord_clu_il_vat_subsolarperiods",
			filters: [
				["custrecord_clu_il_par_sub_solaryear.custrecord_clu_il_vat_fiscal_year", "is", fiscalYearText],
				"AND",
				["custrecord_clu_il_taxperiod", "equalto", taxPeriodId],
				"AND",
				["custrecord_clu_il_par_sub_solaryear.custrecord_clu_il_vat_subsidiary", "anyof"].concat(subsidiariesId)
			],
			columns: [
				search.createColumn({
					name: "custrecord_clu_il_vat_subsidiary",
					join: "CUSTRECORD_CLU_IL_PAR_SUB_SOLARYEAR",
					label: "Subsidiary"
				}),
				"custrecord_clu_il_taxperiod",
				"custrecord_clu_il_solarperiod_startdate",
				"custrecord_clu_il_solarperiod_enddate",
				"custrecord_clu_il_taxperiodname",
				"custrecord_clu_il_definitive",
				"custrecord_clu_il_solper_vatisclosed",
				"custrecord_clu_il_solper_iva_esigibile",
				"custrecord_clu_il_solper_iva_detratta",
				"custrecord_solper_vatsettlement_data"
			]
		});
		var objAmounts = [];
		customrecord_clu_il_vat_subsolarperiodsSearchObj.run().each(function (result) {
			var obj = {};
			obj.custrecord_clu_il_vat_subsidiary = result.getValue({
				name: "custrecord_clu_il_vat_subsidiary",
				join: "CUSTRECORD_CLU_IL_PAR_SUB_SOLARYEAR",
				label: "Subsidiary"
			});
			obj.subsidiaryName = result.getText({
				name: "custrecord_clu_il_vat_subsidiary",
				join: "CUSTRECORD_CLU_IL_PAR_SUB_SOLARYEAR",
				label: "Subsidiary"
			});
			obj.custrecord_solper_vatsettlement_data = result.getValue("custrecord_solper_vatsettlement_data");
			obj.custrecord_clu_il_solper_iva_esigibile = result.getValue("custrecord_clu_il_solper_iva_esigibile");
			obj.custrecord_clu_il_solper_iva_detratta = result.getValue("custrecord_clu_il_solper_iva_detratta");
			obj.custrecord_clu_il_solper_vatisclosed = result.getValue("custrecord_clu_il_solper_vatisclosed");
			obj.balance = roundNumber((obj.custrecord_clu_il_solper_iva_esigibile || 0) - (obj.custrecord_clu_il_solper_iva_detratta || 0));
			objAmounts.push(obj);
			return true;
		});
		return objAmounts;
	}

	function roundNumber(number, decimali) {
		decimali = decimali || 2;
		var potenza10 = 1;
		for (var i = 0; i < decimali; i++) {
			potenza10 *= 10;
		}
		var numberShifted = Math.round(number * potenza10);
		return numberShifted / potenza10;
	}

	function getTaxCodeInfo() {
		var getResultsTaxCodeInformation = function (el, columnResult, labelColums) {
			var result = {
				internalId: el.getValue(columnResult[labelColums['internalId']]),
				excludeLipe: el.getValue(columnResult[labelColums['excludeLipe']]),
			}
			return result;
		};
		var salestaxitemSearchObj = search.create({
			type: "salestaxitem",
			filters: [
				["isinactive", "is", "F"]
			],
			columns: [
				search.createColumn({
					name: "internalid",
					label: "internalId"
				}),
				search.createColumn({
					name: "custrecord_il_clu_tax_code_excl_lipe",
					label: "excludeLipe"
				})
			]
		});
		var results = getAllResults(salestaxitemSearchObj, getResultsTaxCodeInformation);
		var taxMapped = results.reduce(function(agg, el) {
            var element = agg[el.internalId];
            if (!element) {
                agg[el.internalId] = {
					excludeLipe: el.excludeLipe
				};
            }
            return agg;
        }, {});
        return taxMapped;
	}

	return {
		getInputData: getInputData,
		map: map,
		reduce: reduce,
		summarize: summarize
	}
});
