var eVendBillUseTodayDate = null;

var onEVendBillFieldChange = function(sublistId, fieldId, lineNum){
	if(fieldId == 'custrecord_il_evendbill_data_ricez_sdi'){
		var dataRicezioneSDI = nlapiGetFieldValue('custrecord_il_evendbill_data_ricez_sdi');
		var transactionDate = nlapiGetFieldValue('custrecord_il_evendbill_transaction_date');
		var formattedDataRicezione = nlapiStringToDate(dataRicezioneSDI);
		var formattedTransactionDate = nlapiStringToDate(transactionDate);

		var haveToRun = true;  // non girare se si è a gennaio
		if(formattedDataRicezione) {
			if(formattedTransactionDate.getMonth() == 11 && formattedDataRicezione.getMonth() == 0){
				haveToRun = false;
			}
			if(formattedDataRicezione.getMonth() == formattedTransactionDate.getMonth()){
				haveToRun = false;
			}
		}

		if(formattedDataRicezione){
			if(haveToRun) {
				var dayRicezione = formattedDataRicezione.getDate();
				if (dayRicezione <= 15) {
					if (eVendBillUseTodayDate == null) {
						var subsidiary = nlapiGetFieldValue('custrecord_il_passiveeinv_subsidiary');
						if (subsidiary) {
							eVendBillUseTodayDate = _getEVendBillConfigUseTodayDate(subsidiary);
						} else {
							alert('Please select a subsidiary!');
						}
					}
					if (eVendBillUseTodayDate == false) {
						var dataDocumentoFornitore = nlapiGetFieldValue('custrecord_il_evendbill_transaction_date');
						var formattedDataDocumento = nlapiStringToDate(dataDocumentoFornitore);
						if (formattedDataDocumento) {
							var year = formattedDataDocumento.getFullYear();
							var month = formattedDataDocumento.getMonth();
							var dayDocumento = formattedDataDocumento.getDate();
							var lastDayOfMonth = nlapiDateToString(new Date(year, month + 1, 0));

							nlapiSetFieldValue('custrecord_il_evendbill_data_reg_fattura', lastDayOfMonth);
						}
					}
				}else{
					nlapiSetFieldValue('custrecord_il_evendbill_data_reg_fattura', '');
				}
			}
		}
	}
};


var _getEVendBillConfigUseTodayDate = function(subsidiary){
	var useTodayDate = false;
	var Columns = [
		new nlobjSearchColumn('custrecord_il_passiveeinv_excl_autom_las')
	];

	var filters = [];
	filters.push(new nlobjSearchFilter('custrecord_passiveeinv_subsidiary', null, 'is', subsidiary));

	var eVendBillConfig = nlapiSearchRecord('customrecord_il_passive_einvoice_config', null, filters, Columns);
	var useTodayDate = false;
	if (eVendBillConfig) {
		useTodayDate = eVendBillConfig[0].getValue('custrecord_il_passiveeinv_excl_autom_las') == 'T';
	}
	return useTodayDate;
};