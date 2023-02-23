var eVendBillUseTodayDate = null;

var DataRicezioneSDIFieldChange = function(sublistId, fieldId, lineNum){
	if(fieldId == 'custbody_il_data_ricez_sdi'){
		var dataRicezioneSDI = nlapiGetFieldValue('custbody_il_data_ricez_sdi');
		var dataDocumentoFornitore = nlapiGetFieldValue('custbody_clu_il7');

		var formattedDataRicezione = nlapiStringToDate(dataRicezioneSDI);
		var formattedDataDocumentoFornitore = nlapiStringToDate(dataDocumentoFornitore);
		if(formattedDataRicezione){
			var dayRicezione = formattedDataRicezione.getDate();

			var haveToRun = true;  // non girare se si è a gennaio
			if(formattedDataRicezione) {
				if(formattedDataDocumentoFornitore) {
                  if(formattedDataDocumentoFornitore.getMonth() == 11 && formattedDataRicezione.getMonth() == 0){
                      haveToRun = false;
                      nlapiSetFieldValue('custbody_clu_il_vatpostonpreviousmonth', 'F');
                  }
                  if(formattedDataRicezione.getMonth() == formattedDataDocumentoFornitore.getMonth()){
                      haveToRun = false;
                      nlapiSetFieldValue('custbody_clu_il_vatpostonpreviousmonth', 'F');
                  }
                }
			}

			if(haveToRun) {
				if (dayRicezione <= 15) {
					if (eVendBillUseTodayDate == null) {
						var subsidiary = nlapiGetFieldValue('subsidiary');
						if (subsidiary) {
							eVendBillUseTodayDate = _getEVendBillConfigUseTodayDate(subsidiary);
						} else {
							alert('Please select a subsidiary!');
						}
					}
					if (eVendBillUseTodayDate == false) {//[IL] REFERENCE DATE
						var formattedDataDocumento = nlapiStringToDate(dataDocumentoFornitore);
						if (formattedDataDocumento) {
							var year = formattedDataDocumento.getFullYear();
							var month = formattedDataDocumento.getMonth();
							var dayDocumento = formattedDataDocumento.getDate();

							var lastDayOfMonth = nlapiDateToString(new Date(year, month + 1, 0));

							nlapiSetFieldValue('trandate', lastDayOfMonth);

							nlapiSetFieldValue('custbody_clu_il_vatpostonpreviousmonth', 'T');
							//
							// nlapiSetFieldValue('custbody_clu_il_sequence_numbersect', 24); //'Vendor Bills/Credits (Previous Month)');
							// nlapiSetFieldValue('custbody_clu_il_sectional', 984); //'Vendor Bills/Credits (Previous Month) Default

						}
					}
				}
			}
		}
	}
	else if(fieldId == 'trandate'){
		var trandate = nlapiGetFieldValue('trandate');
		var dataRicezioneSDI = nlapiGetFieldValue('custbody_il_data_ricez_sdi');
		var formattedTranDateM = nlapiStringToDate(trandate).getMonth();
		var formattedRicDateM = nlapiStringToDate(dataRicezioneSDI);
		
		if(formattedRicDateM){
			formattedRicDateM = formattedRicDateM.getMonth();
			if(formattedRicDateM == formattedTranDateM){
				nlapiSetFieldValue('custbody_clu_il_vatpostonpreviousmonth', 'F');
			}
		}
	}
};

var _getEVendBillConfigUseTodayDate = function(subsidiary){
	var useTodayDate = false;
	if(subsidiary) {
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
	}
	return useTodayDate;
};