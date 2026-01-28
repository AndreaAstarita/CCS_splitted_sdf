/**
 *@NApiVersion 2.0
 *@NScriptType ClientScript
 */
define(['N/currentRecord', 'N/https', 'N/url'], function (currentRecord, https, url) {

	function pageInit(context) {
		nlapiSetFieldValue('custpage_header_acc_period', '');
	}

	var poStatus = [];
	poStatus.push({value: 'PurchOrd:A', text: 'Pending Supervisor Approval'});
	poStatus.push({value: 'PurchOrd:B', text: 'Pending Receipt'});
	poStatus.push({value: 'PurchOrd:C', text: 'Rejected by Supervisor'});
	poStatus.push({value: 'PurchOrd:D', text: 'Partially Received'});
	poStatus.push({value: 'PurchOrd:E', text: 'Pending Billing/Partially Received'});
	poStatus.push({value: 'PurchOrd:F', text: 'Pending Bill'});
	poStatus.push({value: 'PurchOrd:P', text: 'Planned'});
	var inbShipStatus = [];
	inbShipStatus.push({value: 'closed', text: 'Closed'});
	inbShipStatus.push({value: 'inTransit', text: 'In Transit'});
	inbShipStatus.push({value: 'partiallyReceived', text: 'Partially Received'});
	inbShipStatus.push({value: 'received', text: 'Received'});
	inbShipStatus.push({value: 'toBeShipped', text: 'To Be Shipped'});

	/* @param {Object} scriptContext
	* @param {Record} scriptContext.currentRecord - Current form record
	* @param {string} scriptContext.sublistId - Sublist name
	* @param {string} scriptContext.fieldId - Field name
	* @param {number} scriptContext.lineNum - Line number. Will be undefined if not a sublist or matrix field
	* @param {number} scriptContext.columnNum - Line number. Will be undefined if not a matrix field
	*
	* @since 2015.2
	*/
	function fieldChanged(scriptContext) {
		var rec = scriptContext.currentRecord;
		var fld = scriptContext.fieldId;
		if(fld == 'custpage_header_fattura_per'){
			var value = rec.getValue(fld);
			var field = rec.getField("custpage_header_chiudi_righe_po");
			if(value != 'PO'){
				rec.setValue({
					fieldId: 'custpage_header_chiudi_righe_po',
					value: false
				});
				field.isDisabled = true;
			}else{
				field.isDisabled = false;
			}
		}

		if(fld == 'custpage_fattura_per'){
			var value = rec.getValue(fld);

			if(value == 'PO' || value == 'IR'){
				$('#statusId').empty();
				$('#statusId').append('<option value=""></option>');

				$('#poIRId').prop('disabled', false);
				$('#inbShipId').prop('disabled', 'disabled');
				for(var i=0; i<poStatus.length; i++){
					var line = poStatus[i];
					var option = '<option value="'+line.value+'">'+line.text+'</option>';
					$('#statusId').append(option);
				}
			}
			else{
				$('#poIRId').prop('disabled', 'disabled');
				$('#poIRId').val("");
				$('#inbShipId').prop('disabled', false);

				$('#statusId').empty();
				$('#statusId').append('<option value=""></option>');
				for(var i=0; i<inbShipStatus.length; i++){
					var line = inbShipStatus[i];
					var option = '<option value="'+line.value+'">'+line.text+'</option>';
					$('#statusId').append(option);
				}
			}
		}
	}

	function saveRecord(context) {
		var recordForm = currentRecord.get();
		var numLinesCount = recordForm.getLineCount({
			sublistId: 'custpage_il_evb_items'
		});
		var itemsEvb = [];
		for (var i = 0; i < numLinesCount; i++) {
			var item = recordForm.getSublistValue({
				sublistId: 'custpage_il_evb_items',
				fieldId: 'custpage_sublist_column_item',
				line: i
			});
			var taxCode = recordForm.getSublistValue({
				sublistId: 'custpage_il_evb_items',
				fieldId: 'custpage_sublist_column_taxcode',
				line: i
			});
			var RefLineId = 'line_'+i;
			var content = document.getElementById(RefLineId);
			var lineRefButtons = content.getElementsByTagName("button");
			var nRefs = lineRefButtons.length;
			var lineKeys = [];
			for(var j=0; j<nRefs; j++){
				var lineKeyObj = {};
				if(lineRefButtons[j].value.indexOf('{') == 0) {
					lineKeyObj.value = JSON.parse(lineRefButtons[j].value);
				}else{
					lineKeyObj.value = lineRefButtons[j].value;
				}
				lineKeyObj.text = lineRefButtons[j].textContent;
				lineKeys.push(lineKeyObj);
			}

			if(!taxCode){
				alert('Per continuare hai bisogno di selezionare una tassa in tutte le righe.');
				return false;
			}
			itemsEvb.push({
				item: item,
				taxCode: taxCode,
				lineKey: lineKeys
			});
		}

		context.currentRecord.setValue({
			fieldId: 'custpage_sublist_lines_hddn',
			value: JSON.stringify(itemsEvb)
		});
		/*
		var payloadXmlLinesEvb = $('#transactionLines').val();
		var apiUrlPost = url.resolveScript({
			scriptId: 'customscript_il_evb_restlet',
			deploymentId: 'customdeploy_il_evb_restlet'
		});
		console.log('apiUrl: ' + apiUrlPost);
		var payload = {
			xmlItemsLines: itemsEvb,
			transactionLines: JSON.parse(payloadXmlLinesEvb),
		}
		var headerObj = {
			name: 'Accept',
			value: 'application/json'
		};
		var response = https.post({
			url: apiUrlPost,
			body: payload,
			headers: headerObj
		});
		console.log('response: '+response.body);
		*/

		//alert(JSON.stringify(itemsEvb));

		return true;
	}

	function redirectToBackPage(){
		history["back"]();
	}
	return {
		pageInit: pageInit,
		fieldChanged: fieldChanged,
		saveRecord: saveRecord,
		redirectToBackPage: redirectToBackPage
	}
});