var previewBtnClick = function(){
	var rec = nlapiGetFieldValue('custpage_recordpreview');
	var currentScriptURL = nlapiResolveURL('SUITELET', 'customscript_il_evendbill_preview_bills', 'customdeploy_il_evendbill_preview_bills')+ '&transactionData='+rec+'&isdownload=T';

	window.open(currentScriptURL);
}