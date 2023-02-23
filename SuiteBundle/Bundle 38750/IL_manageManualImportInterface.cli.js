var MngManualImportIntCli = function(){
	jQuery(document).ready(function() {
		jQuery('#tr_fg_cust_out > td:nth-child(2)').remove();
		jQuery('#tr_fg_cust_out').children().css('width','100%');
	});
};

var _goToUrl = function(locationHref, openInNewTab){
	if (window){
		window.onbeforeunload = null;
		if (window.location){
			if(openInNewTab) {
				window.open(locationHref);
			}else{
				window.location.href = locationHref;
			}
		} else {
			alert('Your browser is not supported, please contact support.')
		}
	} else {
		alert('Your browser is not supported, please contact support.')
	}
};


var previewBtnClick = function(transactionData){
	var suiteletUrl = '';
	if(transactionData.attachFileUrl){
		var encodedURI = encodeURIComponent(transactionData.attachFileUrl);
		transactionData.attachFileUrl = encodedURI;
	}
	if(transactionData.linkedPO){
		suiteletUrl = nlapiResolveURL('SUITELET', 'customscript_il_evb_suitelet', 'customdeploy_il_evb_suitelet', false) + '&transactionData='+JSON.stringify(transactionData);
	}else{
		suiteletUrl = nlapiResolveURL('SUITELET', 'customscript_il_evendbill_preview_bills', 'customdeploy_il_evendbill_preview_bills', false) + '&transactionData='+JSON.stringify(transactionData);
	}

	var openInNewTab = true;
	_goToUrl(suiteletUrl, openInNewTab);
};

var manageChbx = function(recordId, checkbox){
	if(recordId) {
		var selectedTransactions = JSON.parse(nlapiGetFieldValue('custpage_jsondata')||'[]');
		if (checkbox.checked) {
			selectedTransactions.push(recordId);
		} else {
			var indexOfTrans = selectedTransactions.indexOf(recordId);
			if (indexOfTrans > -1) {
				selectedTransactions.splice(indexOfTrans, 1);
			}
		}
		nlapiSetFieldValue('custpage_jsondata', JSON.stringify(selectedTransactions));
	}
};


jQuery(document).on('change', '#chkAllChkBoxes', function(e){
	var chks = document.getElementsByClassName('tranListChk');
	var selectedTrans = [];
	if(this.checked) {
		_.each(chks, function (chk) {
			if (chk.checked == false) {
				chk.checked = true;
			}
		});
		var numberOfRows = document.getElementById('transList').rows.length;
		for(var i=1; i<numberOfRows; i++){
			selectedTrans.push(document.getElementById('transList').rows[i].cells[3].innerHTML);
		}
	}else{
		_.each(chks, function (chk) {
			if (chk.checked == true) {
				chk.checked = false;
			}
		});
	}

	nlapiSetFieldValue('custpage_jsondata', JSON.stringify(selectedTrans));
});

var createTransaction = function(){

}

var generateTransactions = function (recordId) {
	var selectedTransactions = [];
	if(typeof recordId == 'undefined') {
		selectedTransactions = nlapiGetFieldValue('custpage_jsondata') || '[]';
		selectedTransactions = JSON.parse(selectedTransactions);
	}else{
		selectedTransactions.push(recordId);
	}

	if(selectedTransactions.length == 0){
		alert('Nessuna transazione selezionata')
	}else{
		nlapiSetFieldValue('custpage_action', 'GENERATE_TRANSACTIONS');
		nlapiSetFieldValue('custpage_jsondata', JSON.stringify(selectedTransactions));
		jQuery('#main_form').submit();
	}

};