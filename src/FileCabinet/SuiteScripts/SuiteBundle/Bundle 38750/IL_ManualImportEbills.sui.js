var _getTemplateFromName = function (fileName) {
	var templateFileSrch = nlapiSearchRecord('file', null, [
			new nlobjSearchFilter("name", null, "is", fileName)
		],
		[
			new nlobjSearchColumn('folder'), new nlobjSearchColumn('name')
		]);

	if (!templateFileSrch) {
		throw 'Impossibile trovare il layout ' + fileName + ', contattare l\'assistenza.'
	}

	var templateFileId = templateFileSrch[0].getId();

	return nlapiLoadFile(templateFileId).getValue();
};

function _getILSubsidiaries() {
	var customrecord_il_passive_einvoice_configSearch = nlapiSearchRecord("customrecord_il_passive_einvoice_config", null,
		[
			["isinactive", "is", "F"]
		],
		[
			new nlobjSearchColumn("internalid", "CUSTRECORD_PASSIVEEINV_SUBSIDIARY", null),
			new nlobjSearchColumn("namenohierarchy", "CUSTRECORD_PASSIVEEINV_SUBSIDIARY", null)
		]
	);

	var IALSubsidiaries = [];
	for (var i = 0; i < customrecord_il_passive_einvoice_configSearch.length; i++) {
		var IALSubsidiary = {};
		IALSubsidiary.name = customrecord_il_passive_einvoice_configSearch[i].getValue("namenohierarchy", "CUSTRECORD_PASSIVEEINV_SUBSIDIARY", null);
		IALSubsidiary.id = customrecord_il_passive_einvoice_configSearch[i].getValue("internalid", "CUSTRECORD_PASSIVEEINV_SUBSIDIARY", null);

		IALSubsidiaries.push(IALSubsidiary);
	}

	nlapiLogExecution('DEBUG', 'IALSubsidiaries', JSON.stringify(IALSubsidiaries));

	return IALSubsidiaries;
};

var Search = require('CLU_Searches_v3');
var run = function (request, response) {

	nlapiLogExecution('DEBUG', 'run', 'START');

	var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');

	var CustomForm = nlapiCreateForm('Import Manuale Fatture Elettroniche Passive');

	CustomForm.setScript('customscript_il_evendbill_mng_man_import');

	CustomForm.addFieldGroup('cust_filters', 'Filtri');
	CustomForm.addFieldGroup('cust_out', 'Transazioni da processare');


	var custpage_action = CustomForm.addField('custpage_action', 'text', '', null);
	custpage_action.setDisplayType('hidden');

	var custpage_jsondata = CustomForm.addField('custpage_jsondata', 'longtext', '', null);
	custpage_jsondata.setDisplayType('hidden');

	CustomForm.addButton('custpage_generatebills', 'Genera Transazioni Selezionate', 'generateTransactions()');

	if (isOW) {
		var custpage_subsidiary = CustomForm.addField('custpage_subsidiary', 'select', 'Filiale', null, 'cust_filters');
		custpage_subsidiary.addSelectOption('', 'Seleziona una filiale', true);

		var IALSubsidiaries = _getILSubsidiaries();

		_.each(IALSubsidiaries, function (IALSubsidiary) {
			custpage_subsidiary.addSelectOption(IALSubsidiary.id, IALSubsidiary.name);
		});

	}

	var transactionTypes = {};
	transactionTypes['17'] = 'Bill';
	transactionTypes['20'] = 'Bill Credit';


	var custpage_doctype = CustomForm.addField('custpage_doctype', 'select', 'Tipo Documento', null, 'cust_filters');
	custpage_doctype.addSelectOption('', 'Seleziona il tipo documento');
	_.each(transactionTypes, function (transactionType, id) {
		custpage_doctype.addSelectOption(id, transactionType);
	});


	var custpage_docnumber = CustomForm.addField('custpage_docnumber', 'text', 'Numero Documento', null, 'cust_filters');
	var custpage_vendor = CustomForm.addField('custpage_vendor', 'select', 'Fornitore', 'vendor', 'cust_filters');
	var filterDateFromField = CustomForm.addField('custpage_filter_datefrom', 'date', 'Data Caricamento in NS da', null, 'cust_filters');
	var filterDateToField = CustomForm.addField('custpage_filter_dateto', 'date', 'Data Caricamento in NS a', null, 'cust_filters');

	var filterSDIDateFromField = CustomForm.addField('custpage_filter_sdidatefrom', 'date', 'Data Ricezione SDI da', null, 'cust_filters');
	var filterSDIDateToField = CustomForm.addField('custpage_filter_sdidateto', 'date', 'Data Ricezione SDI a', null, 'cust_filters');

	var filterDocDateFromField = CustomForm.addField('custpage_filter_docdatefrom', 'date', 'Data Documento Da', null, 'cust_filters');
	var filterDocDateToField = CustomForm.addField('custpage_filter_docdateto', 'date', 'Data Documento A', null, 'cust_filters');
	var fileNameField = CustomForm.addField('custpage_filename', 'text', 'Nome file', null, 'cust_filters');
	var alreadyExtractedField = CustomForm.addField('custpage_alreadyextracted', 'checkbox', 'Estrai transazioni già create', null, 'cust_filters');
	var recordsInErrorField = CustomForm.addField('custpage_in_error', 'checkbox', 'Estrai transazioni in errore', null, 'cust_filters');
	var linkedPOField = CustomForm.addField('custpage_linked_po', 'checkbox', 'Estrai transazioni collegate a PO', null, 'cust_filters');
	var custpage_htmlmessage = CustomForm.addField('custpage_htmlmessage', 'inlinehtml', '', null, 'cust_filters');
	var custpage_output = CustomForm.addField('custpage_output', 'inlinehtml', '', null, 'cust_out');

	CustomForm.addSubmitButton('Estrai Transazioni');

	if (request.getMethod() == 'GET') {

	}
	else {
		var action = request.getParameter('custpage_action') || '';
		custpage_action.setDefaultValue(action);
		var selectedTransactions = request.getParameter('custpage_jsondata') || '';
		custpage_jsondata.setDefaultValue(action);

		if (action == 'GENERATE_TRANSACTIONS') {

			var schedRes = nlapiScheduleScript('customscript_il_passiveeinv_auto_import', 'customdeploy_il_passiveeinv_auto_import', {
				'custscript_il_evendbill_selected_trans': selectedTransactions
			});
			if (!schedRes) {
				status = 'INVALID'
			}
			nlapiLogExecution('AUDIT', 'Schedule E-VendBill Import', 'schedRes: ' + schedRes);
			switch (schedRes) {
				case 'QUEUED':
					status = "Il servizio e' stato messo in coda correttamente";
					break;
				case 'INQUEUE':
					status = 'Il servizio non verrà messo in coda in quanto e\' già in coda di esecuzione';
					break;
				case 'INPROGRESS':
					status = 'Il servizio non verrà messo in coda in quanto e\' già in esecuzione, riprovare più tardi';
					break;
				case 'SCHEDULED':
					status = 'Il servizio non verrà messo in coda in quanto e\' impostato come "scheduled"';
					break;
				case 'INVALID':
					status = 'Il servizio non verrà messo in coda in quanto e\' in uno stato inaspettato (' + schedRes + '). Contatta il support';
					break;
				case 'TESTING':
					status = 'Il servizio non verrà messo in coda in quanto e\' in uno stato inaspettato (' + schedRes + '). Contatta il support';
					break;
				case 'UNDEPLOYED':
					status = 'Il servizio non verrà messo in coda in quanto e\' in uno stato inaspettato (' + schedRes + '). Contatta il support';
					break;
			}
			var schedulationMessage = 'Importazione Fatture Elettroniche Passive: ' + status;

			var helpMessage = '';
			if (schedRes == 'QUEUED') {
				helpMessage = '<br/><span style="font-size: 13px;">Premere il pulsante Estrai Transazioni per ricaricare la pagina e vedere le transazioni generate o eventualmente in errore</span>';
			}

			custpage_htmlmessage.setDefaultValue('<br/><span style="font-size: 15px;">' + schedulationMessage + '</span>' + helpMessage);

			custpage_action.setDefaultValue('');
		}else{
			custpage_htmlmessage.setDefaultValue('');
			custpage_htmlmessage.setDisplayType('hidden');
		}

		var filtSubsidiary = undefined;
		if (isOW) {
			filtSubsidiary = request.getParameter('custpage_subsidiary');
			custpage_subsidiary.setDefaultValue(filtSubsidiary);
		}


		var filtDocType = request.getParameter('custpage_doctype');
		custpage_doctype.setDefaultValue(filtDocType);

		var filtDocNumber = request.getParameter('custpage_docnumber');
		custpage_docnumber.setDefaultValue(filtDocNumber);

		var filtVendor = request.getParameter('custpage_vendor');
		custpage_vendor.setDefaultValue(filtVendor);

		var filtDateFrom = request.getParameter('custpage_filter_datefrom');
		filterDateFromField.setDefaultValue(filtDateFrom);
		var filtDateTo = request.getParameter('custpage_filter_dateto');
		filterDateToField.setDefaultValue(filtDateTo);

		var filtSDIDateFrom = request.getParameter('custpage_filter_sdidatefrom');
		filterSDIDateFromField.setDefaultValue(filtSDIDateFrom);
		var filtSDIDateTo = request.getParameter('custpage_filter_sdidateto');
		filterSDIDateToField.setDefaultValue(filtSDIDateTo);

		var filtDocDateFrom = request.getParameter('custpage_filter_docdatefrom');
		filterDocDateFromField.setDefaultValue(filtDocDateFrom);
		var filtDocDateTo = request.getParameter('custpage_filter_docdateto');
		filterDocDateToField.setDefaultValue(filtDocDateTo);

		var filtFileName = request.getParameter('custpage_filename');
		fileNameField.setDefaultValue(filtFileName);

		var filtAlreadyExtracted = request.getParameter('custpage_alreadyextracted');
		alreadyExtractedField.setDefaultValue(filtAlreadyExtracted);

		var filtRecordsInError = request.getParameter('custpage_in_error');
		recordsInErrorField.setDefaultValue(filtRecordsInError);

		var filtLinkedPO = request.getParameter('custpage_linked_po');
		linkedPOField.setDefaultValue(filtLinkedPO);


		var filters = [];

		if (filtSubsidiary) {
			filters.push(new nlobjSearchFilter('custrecord_il_passiveeinv_subsidiary', null, 'is', filtSubsidiary));
		}
		if (filtDocType) {
			filters.push(new nlobjSearchFilter('custrecord_il_evendbill_transaction_type', null, 'is', filtDocType));
		}
		if (filtDocNumber) {
			filters.push(new nlobjSearchFilter('name', null, 'is', filtDocNumber));
		}
		if (filtVendor) {
			filters.push(new nlobjSearchFilter('custrecord_passiveeinv_vendor', null, 'is', filtVendor));
		}

		if (filtDateFrom) {
			if (filtDateTo) {
				filters.push(new nlobjSearchFilter('custrecord_il_evendbill_reception_date', null, 'within', [filtDateFrom, filtDateTo]));
			} else {
				filters.push(new nlobjSearchFilter('custrecord_il_evendbill_reception_date', null, 'onorafter', filtDateFrom));
			}
		} else if (filtDateTo) {
			filters.push(new nlobjSearchFilter('custrecord_il_evendbill_reception_date', null, 'onorbefore', filtDateTo));
		}

		if (filtSDIDateFrom) {
			if (filtSDIDateTo) {
				filters.push(new nlobjSearchFilter('custrecord_il_evendbill_data_ricez_sdi', null, 'within', [filtSDIDateFrom, filtSDIDateTo]));
			} else {
				filters.push(new nlobjSearchFilter('custrecord_il_evendbill_data_ricez_sdi', null, 'onorafter', filtSDIDateFrom));
			}
		} else if (filtSDIDateTo) {
			filters.push(new nlobjSearchFilter('custrecord_il_evendbill_data_ricez_sdi', null, 'onorbefore', filtSDIDateTo));
		}

		if (filtDocDateFrom) {
			if (filtDocDateTo) {
				filters.push(new nlobjSearchFilter('custrecord_il_evendbill_transaction_date', null, 'within', [filtDocDateFrom, filtDocDateTo]));
			} else {
				filters.push(new nlobjSearchFilter('custrecord_il_evendbill_transaction_date', null, 'onorafter', filtDocDateFrom));
			}
		} else if (filtDocDateTo) {
			filters.push(new nlobjSearchFilter('custrecord_il_evendbill_transaction_date', null, 'onorbefore', filtDocDateTo));
		}

		if (filtFileName) {
			filters.push(new nlobjSearchFilter('custrecord_il_evendbill_file_name', null, 'contains', filtFileName));
		}

		if (!filtLinkedPO || filtLinkedPO == 'F') {
			filters.push(new nlobjSearchFilter('custrecord_il_linked_to_po', null, 'is', 'F'));
		} else {
			filters.push(new nlobjSearchFilter('custrecord_il_linked_to_po', null, 'is', 'T'));
		}

		if (!filtAlreadyExtracted || filtAlreadyExtracted == 'F') {
			if (!filtRecordsInError || filtRecordsInError == 'F') {
				filters.push(new nlobjSearchFilter('custrecord_il_passiveeinv_status', null, 'is', 2));
			} else {
				filters.push(new nlobjSearchFilter('custrecord_il_passiveeinv_status', null, 'anyof', [2, 3]));
			}
		} else {
			if (!filtRecordsInError || filtRecordsInError == 'F') {
				filters.push(new nlobjSearchFilter('custrecord_il_passiveeinv_status', null, 'anyof', [2, 4]));
			} else {
				filters.push(new nlobjSearchFilter('custrecord_il_passiveeinv_status', null, 'anyof', [2, 3, 4]));
			}
		}

		var processableRecordsSrch = Search.getResults({
			ssid: 'customsearch_il_evendbill_procesable_man',
			filters: filters,
			cols: [{name:'custrecord_e_vendb_attach_file_url_2'}, {name:'custrecord_e_vendb_attach_file_2'}, {name:'custrecord_il_evendbill_data_reg_fattura'}, {name:'custrecord_il_evendbill_data_ricez_sdi'}, {name:'custrecord_il_evendbill_vat_effect_date'}, {name: 'custrecord_il_linked_to_po'}]
		});


		/*
			custrecord_il_evendbill_reception_date: "1/2/2019"
			custrecord_il_evendbill_transaction_type: "17"
			custrecord_il_evendbill_transaction_type_text: "Bill"
			custrecord_il_passiveeinv_import_error: ""
			custrecord_il_passiveeinv_status: "2"
			custrecord_il_passiveeinv_status_text: "Processabile"
			custrecord_il_passiveeinv_subsidiary: "31"
			custrecord_il_passiveeinv_subsidiary_text: "[IL] Reverse Charge"
			custrecord_il_passiveeinv_transact_crted: "256679"
			custrecord_il_passiveeinv_transact_crted_text: "Bill #REG/2019/000012/I"
			custrecord_passiveeinv_file: "34728685"
			custrecord_passiveeinv_file_text: "IT03405810049_00394.xml"
			custrecord_passiveeinv_vendor: "2148"
			custrecord_passiveeinv_vendor_text: "test - performace4"
			id: "301"
			name: "REG/2019/000012/I"
			recordType: "customrecord_il_import_passive_einv"
		*/

		var bindObj = {};
		bindObj.filtAlreadyExtracted = filtAlreadyExtracted == 'T';
		bindObj.filtLinkedPO = filtLinkedPO == 'T';
		bindObj.filtRecordsInError = filtRecordsInError == 'T';
		bindObj.processableRecords = [];
		_.each(processableRecordsSrch, function (processableRecord) {
			var record = {};

			record.documentType = processableRecord.custrecord_il_evendbill_transaction_type_text;
			record.documentTypeId = processableRecord.custrecord_il_evendbill_transaction_type;
			record.orderNumber = processableRecord.name.split('_')[0];
			record.status = processableRecord.custrecord_il_passiveeinv_status_text;
			record.receiptDate = processableRecord.custrecord_il_evendbill_reception_date;
			record.documentDate = processableRecord.custrecord_il_evendbill_transaction_date;
			record.dataRicezioneSDI = processableRecord.custrecord_il_evendbill_data_ricez_sdi;
			record.vatEffectiveDate = processableRecord.custrecord_il_evendbill_vat_effect_date;
			record.dataRegistrazioneFattura = processableRecord.custrecord_il_evendbill_data_reg_fattura;
			record.vendor = processableRecord.custrecord_passiveeinv_vendor_text;
			record.vendorId = processableRecord.custrecord_passiveeinv_vendor;
			record.fileName = processableRecord.custrecord_passiveeinv_file_text;
			record.fileId = processableRecord.custrecord_passiveeinv_file;
			record.error = processableRecord.custrecord_il_passiveeinv_import_error;
			record.linkedPO = processableRecord.custrecord_il_linked_to_po == 'T';

			record.generatedTransId = processableRecord.custrecord_il_passiveeinv_transact_crted;
			record.generatedTransName = processableRecord.custrecord_il_passiveeinv_transact_crted_text.replace('#', '%23');

			record.recordId = processableRecord.id;
			record.subsidiaryId = processableRecord.custrecord_il_passiveeinv_subsidiary;
			record.attachFile = processableRecord.custrecord_e_vendb_attach_file?processableRecord.custrecord_e_vendb_attach_file_text:'';
			record.attachFileUrl = processableRecord.custrecord_e_vendb_attach_file_url;

			bindObj.processableRecords.push(record);
		});


		nlapiLogExecution('DEBUG', 'run', 'Going to merge template');

		var template = _getTemplateFromName('IL_ManualImportEBills.html');

		var tmpl = _.template(template);
		var mergedTemplate = tmpl(bindObj);


		custpage_output.setDefaultValue(mergedTemplate);

	}

	response.writePage(CustomForm);

};