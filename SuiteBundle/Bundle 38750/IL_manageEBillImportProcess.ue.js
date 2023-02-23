var EBillRecAftSubmit = function(){
	var recType = nlapiGetRecordType();
	var recId = nlapiGetRecordId();
	if(recId){
		nlapiSetRedirectURL('RECORD', recType, recId, 'VIEW');
	}
};