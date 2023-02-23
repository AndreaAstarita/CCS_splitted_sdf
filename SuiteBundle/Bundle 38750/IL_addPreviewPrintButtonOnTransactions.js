var addPrevPrintBtn_befLoad = function(type,form, request){
	nlapiLogExecution('DEBUG', 'managePassiveEinvConfig_befLoad', 'START');

	var eVendBillProcessId = nlapiGetFieldValue('custbody_il_passiveeinv_processid');
	if(eVendBillProcessId){

		var record = {};
		var eVendBillProcessRec = nlapiLoadRecord('customrecord_il_import_passive_einv', eVendBillProcessId);
		record.documentType = eVendBillProcessRec.getFieldText('custrecord_il_evendbill_transaction_type');
		record.fileId = eVendBillProcessRec.getFieldValue('custrecord_passiveeinv_file');
		record.subsidiaryId = eVendBillProcessRec.getFieldValue('custrecord_il_passiveeinv_subsidiary');
		record.orderNumber = eVendBillProcessRec.getFieldValue('name');
		record.recordId = eVendBillProcessId;

		var custpage_recordpreview = form.addField('custpage_recordpreview', 'text', '', null);
		custpage_recordpreview.setDisplayType('hidden');
		custpage_recordpreview.setDefaultValue(JSON.stringify(record));

		form.setScript('customscript_il_mng_prev_print_btn');
		form.addButton('custpage_xml_preview_dwnld', 'Scarica PDF Anteprima Documento Elettronico', 'previewBtnClick()');
	}

	nlapiLogExecution('DEBUG', 'managePassiveEinvConfig_befLoad', 'END');
};