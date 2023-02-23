/**
 *@NApiVersion 2.0
 *@NScriptType Suitelet
 *@NModuleScope SameAccount
 */
define(['N/file',
	'N/log',
	'N/search',
	'N/currentRecord',
	'N/record',
	'N/redirect',
	'N/runtime',
	'N/ui/serverWidget',
	'N/config',
	'N/render',
	'N/url',
	'N/http',
	'N/https',
	'N/xml',
	'N/ui/message',
	'N/format'
], function (file, log, search, currentRecord, record, redirect, runtime, ui, config, render, url, http, https, xml, message, format) {

	function onCreateForm(context) {

		try {
			log.debug('context',JSON.stringify(context));
			var reqMethod = context.request.method;
			var scriptId = context.request.parameters.script;
			var transactionData = context.request.parameters.transactionData || context.request.parameters.custpage_transaction_data_hddn;
			if(transactionData){
				transactionData = JSON.parse(transactionData);
			}else{
				throw 'Missing parameter transactionData'
			}
			if (reqMethod == 'GET') {
				var xmlId = transactionData.fileId;
				var template = './IL_e_vendor_bill_template.ftl';
              	var xmlJsonStr = convertXMLtoJSON(xmlId, template).replace(/\\/g, ' ');
				log.debug('xmlJsonStr', xmlJsonStr);
				var vendorBillValues = JSON.parse(xmlJsonStr);
				log.debug('vendorBillValues',vendorBillValues);
				var payloadXML = vendorBillValues;
				log.debug('payloadXML',payloadXML);
				var tempSublist = [];
				var xmlDataToStore = {};
				xmlDataToStore.lines = [];
				for(var i=0; i<payloadXML["item__nssublist"].length; i++){
					tempSublist.push(payloadXML["item__nssublist"][i]);
					var tempObj = {};
					tempObj.linenumber = i;
					tempObj.vendorCode = payloadXML["item__nssublist"][i].vendorcode;
					xmlDataToStore.lines.push(tempObj);
					/*
					if(payloadXML["item__nssublist"][i].quantity != ''){
						var qty = parseFloat(payloadXML["item__nssublist"][i].quantity);
						if(qty!=0){
							tempSublist.push(payloadXML["item__nssublist"][i]);
						}
					}*/
				}
				payloadXML["item__nssublist"] = tempSublist;
				var vendorCodes = payloadXML["item__nssublist"].reduce(function (accumulator, currentValue) {
					if (accumulator.indexOf(currentValue.vendorcode) == -1 && currentValue.vendorcode != '' && currentValue.vendorcode != null) {
						accumulator.push(currentValue.vendorcode);
					}
					return accumulator
				}, []);

				log.debug('payloadXML vendorCodes', vendorCodes);
				var vendorId = transactionData.vendorId;
				var attachmentUrl = transactionData.attachFileUrl;
				if(attachmentUrl){
					attachmentUrl = decodeURIComponent(attachmentUrl);
				}
				var subsidiaryId = transactionData.subsidiaryId;
				var itemsByVendorCodes = getItemsByVendorCode(vendorId, vendorCodes);

				xmlDataToStore.vendorCodes = itemsByVendorCodes;

				log.debug('itemsByVendorCodes', itemsByVendorCodes);
				var defaultTaxCodes = getDefaultTaxCodes(vendorId);
				log.debug('defaultTaxCodes', defaultTaxCodes);
				var userObj = runtime.getCurrentUser();
				var sLang = userObj.getPreference({
					name: "language"
				});
				var FORMTITLE;
				if (sLang == 'it_IT') {
					FORMTITLE = 'E-Vendor Bill';
				} else {
					FORMTITLE = 'E-Vendor Bill';
				}

				var form = ui.createForm({
					title: FORMTITLE,
					hideNavBar: false
				});
				form.addSubmitButton({
					label: 'Generate Electronic Bill'
				});
				form.clientScriptModulePath = "./IL_e_vendor_bill_client.js";

				//#region FIELDS

				//#region Field Groups
				if(attachmentUrl && attachmentUrl != '') {
					var attachmentFieldGroup = form.addFieldGroup({
						id: 'fieldgroup_attachment',
						label: 'Attachments'
					});
				}
				var optionsFieldGroup = form.addFieldGroup({
					id: 'fieldgroup_options',
					label: 'Options'
				});
				var dashboardFiltersGroup = form.addFieldGroup({
					id: 'fieldgroup_dashboard_fltr_options',
					label: 'Dashboard Filters'
				});
				var HeaderFieldGroup = form.addFieldGroup({
					id: 'fieldgroup_header',
					label: 'Header'
				});
				HeaderFieldGroup.isSingleColumn = true;
				var poList = form.addFieldGroup({
					id: 'fieldgroup_po_list',
					label: 'POs list'
				});

				var td = new Date();
				var today = td.getDate() + '/' + (td.getMonth() + 1) + '/' + td.getFullYear();
				//#endregion

				if(attachmentUrl && attachmentUrl != '') {
					var attachmentFld = form.addField({
						id: 'custpage_transaction_attachfile_html',
						type: ui.FieldType.INLINEHTML,
						label: 'Attachment File',
						container: 'fieldgroup_attachment'
					});
					attachmentFld.defaultValue = '<a style="font-size:16px;" target="_blank" href="'+attachmentUrl+'">'+transactionData.attachFile+'</a>';
				}
				//#region Header Fields
				var transactionDataHddn = form.addField({
					id: 'custpage_transaction_data_hddn',
					type: ui.FieldType.LONGTEXT,
					label: 'hdn'
				});
				transactionDataHddn.defaultValue = JSON.stringify(transactionData);
				transactionDataHddn.updateDisplayType({
					displayType: ui.FieldDisplayType.HIDDEN
				});

				var sublistHddnField = form.addField({
					id: 'custpage_sublist_lines_hddn',
					type: ui.FieldType.LONGTEXT,
					label: 'sublist hddn'
				});
				sublistHddnField.updateDisplayType({
					displayType: ui.FieldDisplayType.HIDDEN
				});

				var dateHeaderField = form.addField({
					id: 'custpage_header_date',
					type: ui.FieldType.DATE,
					label: 'Date',
					container: 'fieldgroup_header',
				});

				if(transactionData.dataRegistrazioneFattura != ''){
					dateHeaderField.defaultValue = transactionData.dataRegistrazioneFattura;
				}else{
					dateHeaderField.defaultValue = today;
				}

				var accPeriodHeaderField = form.addField({
					id: 'custpage_header_acc_period',
					type: ui.FieldType.SELECT,
					label: 'Accounting Period',
					source: 'accountingperiod',
					container: 'fieldgroup_header',
				});

				var approvalStatusHeaderField = form.addField({
					id: 'custpage_header_apprv_status',
					type: ui.FieldType.SELECT,
					label: 'Approval Status',
					container: 'fieldgroup_header',
				});
				approvalStatusHeaderField.addSelectOption({
					value: '1',
					text: 'Pending Approval',
					isSelected: true
				});
				approvalStatusHeaderField.addSelectOption({
					value: '2',
					text: 'Approved'
				});
				var vendorHeaderField = form.addField({
					id: 'custpage_header_vendor',
					type: ui.FieldType.SELECT,
					label: 'Vendor',
					source: 'vendor',
					container: 'fieldgroup_header',
				});
				vendorHeaderField.updateDisplayType({
					displayType: ui.FieldDisplayType.DISABLED
				});
				if(vendorId){
					vendorHeaderField.defaultValue = vendorId;
				}
				var classHeaderField = form.addField({
					id: 'custpage_header_class',
					type: ui.FieldType.SELECT,
					label: 'Class',
					source: 'classification',
					container: 'fieldgroup_header',
				});
				var hddnRefLinesField = form.addField({
					id: 'custpage_header_hddn_reflines',
					type: ui.FieldType.LONGTEXT,
					label: 'refLines'
				});
				hddnRefLinesField.updateDisplayType({
					displayType: ui.FieldDisplayType.HIDDEN
				});

				var xmlDataField = form.addField({
					id: 'custpage_header_hddn_xmldata',
					type: ui.FieldType.LONGTEXT,
					label: 'xmlDataField'
				});
				xmlDataField.updateDisplayType({
					displayType: ui.FieldDisplayType.HIDDEN
				});
				xmlDataField.defaultValue = JSON.stringify(xmlDataToStore);

				var locationHeaderField = form.addField({
					id: 'custpage_header_location',
					type: ui.FieldType.SELECT,
					label: 'Location',
					source: 'location',
					container: 'fieldgroup_header',
				});
				var deparmentHeaderField = form.addField({
					id: 'custpage_header_department',
					type: ui.FieldType.SELECT,
					label: 'Department',
					source: 'department',
					container: 'fieldgroup_header',
				});
				var currency;
				var terms;
				if(vendorId){
					var searchVals = search.lookupFields({
						type: 'vendor',
						id: vendorId,
						columns: ['currency', 'terms']
					});
					log.debug('searchVals: ', searchVals);
					if(searchVals.currency.length>0){
						currency = searchVals.currency[0].value;
					}
					if(searchVals.terms.length>0){
						terms = searchVals.terms[0].value;
					}
				}
				var itemSearchObj = search.create({
					type: "term",
					filters:[['isinactive', 'is', false]],
					columns: [
						search.createColumn({
							name: "internalid"
						}),
						search.createColumn({
							name: "name"
						})
					]
				});
				var termsHeaderField = form.addField({
					id: 'custpage_header_terms',
					type: ui.FieldType.SELECT,
					label: 'Terms',
					container: 'fieldgroup_header',
				});
				if(!terms){
					termsHeaderField.addSelectOption({
						value: '',
						text: '',
						isSelected: true
					});
				}
				itemSearchObj.run().each(function (x) {
					var name = x.getValue('name');
					var internalid = x.getValue('internalid');
					var isSelected = false;
					if(terms){
						isSelected = terms == internalid;
					}
					termsHeaderField.addSelectOption({
						value: internalid,
						text: name,
						isSelected: isSelected
					});
					return true;
				});
				var currencyHeaderField = form.addField({
					id: 'custpage_header_currency',
					type: ui.FieldType.SELECT,
					label: 'Currency',
					source: 'currency',
					container: 'fieldgroup_header',
				});
				if(currency){
					currencyHeaderField.defaultValue = currency;
				}
				var exchRateHeaderField = form.addField({
					id: 'custpage_header_exchrate',
					type: ui.FieldType.TEXT,
					label: 'Exchange Rate',
					container: 'fieldgroup_header',
				});
				//#endregion

				//#region Options Fields
				var fatturazionePerStatusField = form.addField({
					id: 'custpage_fattura_per',
					type: ui.FieldType.SELECT,
					label: 'Fatturazione Per',
					container: 'fieldgroup_options',
				});
				fatturazionePerStatusField.addSelectOption({
					value: 'PO',
					text: 'Purchase Order',
					isSelected: true
				});
				fatturazionePerStatusField.addSelectOption({
					value: 'IR',
					text: 'Item Receipt'
				});
				var inboundShipmentEnabled = runtime.isFeatureInEffect({
					feature: 'INBOUNDSHIPMENT'
				});
				if(inboundShipmentEnabled){
					fatturazionePerStatusField.addSelectOption({
						value: 'INBSHIP',
						text: 'Inbound Shipments'
					});
				}


				//#endregion

				//#region Filter Fields

				//#endregion

				//#endregion

				var userPrefObj = config.load({
					type: config.Type.USER_PREFERENCES
				});

				var htmlField = form.addField({
					id: 'custpage_tabid1',
					type: ui.FieldType.INLINEHTML,
					label: 'Tab 1 Field',
					container: 'fieldgroup_po_list',
				});

				var dateFormat = userPrefObj.getValue({
					fieldId: 'DATEFORMAT'
				});

				var htmlPage = file.load({
					id: './IL_e_vendor_bill_view.html'
				}).getContents();
				//Scrivo il formato data di netsuite e lo passo al codice html
				var sHiddenHtmlCode = '<p id="dateFormatId" style="visibility: hidden;position: absolute;" >' + dateFormat + '</p>';
				htmlPage = htmlPage.replace('<body>', '<body>\n' + sHiddenHtmlCode);
				htmlField.defaultValue = htmlPage;
				htmlField.updateLayoutType({
					layoutType: ui.FieldLayoutType.NORMAL
				});

				var itemsEvbSublist = form.addSublist({
					id: 'custpage_il_evb_items',
					type: ui.SublistType.LIST,
					label: 'Items'
				});
				itemsEvbSublist.addField({
					id: 'custpage_sublist_column_item',
					type: ui.FieldType.SELECT,
					label: 'Item',
					source: 'item',
				});
				itemsEvbSublist.addField({
					id: 'custpage_sublist_column_codice_valore',
					type: ui.FieldType.TEXT,
					label: 'Codice Valore'
				});
				itemsEvbSublist.addField({
					id: 'custpage_sublist_column_description',
					type: ui.FieldType.TEXT,
					label: 'Description'
				});
				itemsEvbSublist.addField({
					id: 'custpage_sublist_column_quantity',
					type: ui.FieldType.CURRENCY,
					label: 'Quantity'
				});
				itemsEvbSublist.addField({
					id: 'custpage_sublist_column_rate',
					type: ui.FieldType.TEXT,
					label: 'Rate'
				});
				itemsEvbSublist.addField({
					id: 'custpage_sublist_column_taxcode',
					type: ui.FieldType.SELECT,
					label: 'Tax Code',
					source: 'salestaxitem',
				});
				itemsEvbSublist.addField({
					id: 'custpage_sublist_column_amount',
					type: ui.FieldType.TEXT,
					label: 'Amount'
				});
				var urlRef = itemsEvbSublist.addField({
					id: 'custpage_sublist_column_function_copy',
					type: ui.FieldType.TEXT,
					label: 'Collega'
				});
				var lineKey = itemsEvbSublist.addField({
					id: 'custpage_sublist_column_ref_line_key',
					type: ui.FieldType.TEXT,
					label: 'Line key'
				});
				var qtyCollegate = itemsEvbSublist.addField({
					id: 'custpage_sublist_column_qty_collegate',
					type: ui.FieldType.TEXT,
					label: 'Quantita\' collegata'
				});
				var amountCollegate = itemsEvbSublist.addField({
					id: 'custpage_sublist_column_amt_collegate',
					type: ui.FieldType.TEXT,
					label: 'Amount collegato'
				});
				//lineKey.updateDisplayType({
				//	displayType: ui.FieldDisplayType.ENTRY
				//});
				log.debug('itemsByVendorCodes', itemsByVendorCodes);
				for (i = 0; i < payloadXML["item__nssublist"].length; i++) {
					var currentValue = payloadXML["item__nssublist"][i];
					log.debug('currentValue', currentValue);
					if (itemsByVendorCodes[currentValue.vendorcode]) {
						itemsEvbSublist.setSublistValue({
							id: 'custpage_sublist_column_item',
							line: i,
							value: itemsByVendorCodes[currentValue.vendorcode]
						});
					}
					if(currentValue.vendorcode) {
						itemsEvbSublist.setSublistValue({
							id: 'custpage_sublist_column_codice_valore',
							line: i,
							value: currentValue.vendorcode
						});
					}
					itemsEvbSublist.setSublistValue({
						id: 'custpage_sublist_column_quantity',
						line: i,
						value: parseInt(currentValue.quantity__nsnumber||'0')
					});

					itemsEvbSublist.setSublistValue({
						id: 'custpage_sublist_column_description',
						line: i,
						value: currentValue.description.replace(/"/g, '').substring(0, 300)
					});

					itemsEvbSublist.setSublistValue({
						id: 'custpage_sublist_column_rate',
						line: i,
						value: formatAsPercentageOrDefault(currentValue.rate__nsnumber, currentValue.isPercentage || false)
					});

					var taxCode = getTaxCode(payloadXML, i, defaultTaxCodes);
					if (taxCode) {
						itemsEvbSublist.setSublistValue({
							id: 'custpage_sublist_column_taxcode',
							line: i,
							value: taxCode
						});
					}

					itemsEvbSublist.setSublistValue({
						id: 'custpage_sublist_column_amount',
						line: i,
						value: formatAsPercentageOrDefault(currentValue.amount__nsnumber, currentValue.isPercentage || false)
					});
					itemsEvbSublist.setSublistValue({
						id: 'custpage_sublist_column_function_copy',
						line: i,
						value: '<button class="btn btn-primary btn-sm" onclick="addLineRefBtn(' + i + ')">Collega</button>'
					});
					itemsEvbSublist.setSublistValue({
						id: 'custpage_sublist_column_ref_line_key',
						line: i,
						value: '<div id="line_'+i+'"></div>'
					});
					itemsEvbSublist.setSublistValue({
						id: 'custpage_sublist_column_qty_collegate',
						line: i,
						value: '<div id="qty_'+i+'">0</div>'
					});
					itemsEvbSublist.setSublistValue({
						id: 'custpage_sublist_column_amt_collegate',
						line: i,
						value: '<div id="amt_'+i+'">0</div>'
					});
				}
				context.response.writePage(form);
			}
			else if(reqMethod == 'POST'){
				log.debug('POST','POST');
				log.debug('context',JSON.stringify(context));

				//{"request":{"type":"http.ServerRequest","method":"POST","url":"https://tstdrv1889214.app.netsuite.com/app/site/hosting/scriptlet.nl","parameters":{"nlloc":"0","nlsub":"3","_button":"","nsapiFC":"","custpage_il_evb_itemsfieldsets":"\u0001\u0001\u0001\u0001\u0001\u0001\u0001","nextcustpage_il_evb_itemsidx":"3","inpt_custpage_header_department":" ","wfVF":"","nlapiVF":"","nlapiRC":"","externalid":"","_eml_nkey_":"253394080","custpage_il_evb_itemssortdir":"UP","nlapiVI":"","type":"suitescriptform","custpage_fattura_per":"PO","nlapiVD":"","custpage_il_evb_itemsparents":"\u0001\u0001\u0001\u0001\u0001\u0001\u0001","custpage_header_currency":"4","deploy":"1","inpt_custpage_header_vendor":"Company SPA","nsapiRC":"","customwhence":"","custpage_header_date":"22/2/2021","nsapiVF":"","nsapiVD":"","custpage_il_evb_itemsfields":"custpage_sublist_column_item\u0001custpage_sublist_column_description\u0001custpage_sublist_column_quantity\u0001custpage_sublist_column_rate\u0001custpage_sublist_column_taxcode\u0001custpage_sublist_column_amount\u0001custpage_sublist_column_function_copy\u0001custpage_sublist_column_ref_line_key","nlapiVL":"","custpage_il_evb_itemssortname":"custpage_sublist_column_ref_line_key","nsbrowserenv":"istop=T","custpage_il_evb_itemstype":"list","id":"","nsapiVL":"","nlapiFC":"","nsapiVI":"","custpage_il_evb_itemslabel":"Items","custpage_il_evb_itemstypes":"select\u0001text\u0001currency\u0001currency\u0001select\u0001currency\u0001text\u0001text","inpt_custpage_header_currency":"Euro","wfPS":"","entryformquerystring":"script=903&deploy=1&compid=TSTDRV1889214&transactionData={\"documentType\":\"Bill\",\"documentTypeId\":\"17\",\"orderNumber\":\"BFN/0012/2019/T2\",\"receiptDate\":\"24/12/2020\",\"documentDate\":\"24/12/2020\",\"dataRicezioneSDI\":\"\",\"vatEffectiveDate\":\"\",\"dataRegistrazioneFattura\":\"\",\"vendorId\":\"1954\",\"fileName\":\"ebill_autofattura_v20.xml\",\"fileId\":\"10753130\",\"error\":\"\",\"linkedPO\":true,\"generatedTransId\":\"\",\"generatedTransName\":\" \",\"recordId\":\"3401\",\"subsidiaryId\":\"5\"}","inpt_custpage_header_class":" ","script":"903","custpage_chiudi_righe_po":"F","custpage_chiudi_righe_po_send":"F","inpt_custpage_fattura_per":"Purchase Order","custpage_il_evb_itemsdata":"387\u0001Test item 1\u00011.0\u0001100.00000000\u00011304\u0001100.00\u0001<button onclick=\"myFunction(0)\">Paste</button>\u0001<div id=\"line_0\"></div>\u0002387\u0001Test item 1\u00011.0\u0001100.00000000\u00011304\u0001200.00\u0001<button onclick=\"myFunction(1)\">Paste</button>\u0001<div id=\"line_1\"></div>","custpage_header_exchrate":"","submitted":"T","datesInput":"","_multibtnstate_":"","selectedtab":"","wfPI":"","nlapiSR":"","inpt_custpage_header_location":" ","submitter":"Generate Vendor Bill","wfinstances":"","custpage_il_evb_itemsorigtypes":"\u0001\u0001\u0001\u0001\u0001\u0001\u0001","custpage_il_evb_itemssort2dir":"","nsapiLI":"","custpage_il_evb_itemssorttype":"TEXT","custpage_header_apprv_status":"1","nsapiPS":"","statusInput":"","nsapiCT":"1614037612934","nlapiPI":"","nluser":"1932","nldept":"0","custpage_header_class":"","nsapiPI":"","clickedback":"","wfSR":"","custpage_il_evb_itemsflags":"4\u00010\u00010\u00010\u00014\u00010\u00010\u00010","custpage_il_evb_itemssortidx":"7","nsapiLC":"","nlapiPS":"","nlapiLI":"","custpage_header_vendor":"1954","custpage_il_evb_itemssort2name":"","nsapiPD":"","nsapiSR":"","custpage_il_evb_itemsvalid":"T","whence":"","custpage_header_location":"","nlrole":"3","_csrf":"SmPKv-VMQu2mPxhLX3PRktjGvKQO0lUhfVvdzghuPifh2O3yT_D6GlSxjQU963OX6U7oxB_1qvOJcpCKgyzguK0Ing2sPwvNdY1x_3I9kMV26a2gjWHhH67EowGeFYrkwhp4eJcA6O8HAUfZORrQYX8NW5WCPfUjymXreBovoFM=","inpt_custpage_header_apprv_status":"Pending Approval","custpage_header_department":"","formdisplayview":"DETAIL_VIEW","custpage_il_evb_itemslabels":"Item\u0001Description\u0001Quantity\u0001Amount\u0001Tax Code\u0001Amount\u0001Paste\u0001Line key","wfFC":""},"headers":{"Origin":"https://tstdrv1889214.app.netsuite.com","ref

				var billData = {};

				billData.transactionData = context.request.parameters.custpage_transaction_data_hddn;
				billData.date = context.request.parameters.custpage_header_date;
				billData.accPeriod = context.request.parameters.custpage_header_acc_period!=''?context.request.parameters.custpage_header_acc_period:null;
				billData.status = context.request.parameters.custpage_header_apprv_status;
				billData.vendor = context.request.parameters.custpage_header_vendor;
				billData.tranClass = context.request.parameters.custpage_header_class;
				billData.hddnReflines = context.request.parameters.custpage_header_hddn_reflines || '{}';
				billData.location = context.request.parameters.custpage_header_location;
				billData.department = context.request.parameters.custpage_header_department;
				billData.terms = context.request.parameters.custpage_header_terms;
				billData.currency = context.request.parameters.custpage_header_currency;
				billData.exchRate = context.request.parameters.custpage_header_exchrate;
				billData.sublistLines = context.request.parameters.custpage_sublist_lines_hddn;

				var apiUrlPost = url.resolveScript({
					scriptId: 'customscript_il_evb_suiteltes_req',
					deploymentId: 'customdeploy_il_evb_suiteltes_req',
					returnExternalUrl: true
				});
				log.debug('apiUrl: ', apiUrlPost);
				var payload = {
					billData: JSON.stringify(billData)
				}
				var headerObj = {
					name: 'Accept',
					value: 'application/json'
				};
				var response = {code: 400};
				var myresponse_body = '';
				var myresponse_code = '';
				var myresponse_headers = '';
				try {
					response = https.post({
						url: apiUrlPost,
						body: payload,
						headers: headerObj
					});
					log.debug('response: ', JSON.stringify(response));
					myresponse_body = response.body; // see https.ClientResponse.body
					myresponse_code = response.code; // see https.ClientResponse.code
					myresponse_headers = response.headers; // see https.Clientresponse.headers
					log.debug('myresponse_body: ', myresponse_body);
					log.debug('myresponse_code: ', myresponse_code);
					log.debug('myresponse_headers: ', myresponse_headers);
				}catch(exc) {
					var ex = JSON.stringify(exc);
					log.error('exc: ', ex);

					if(ex.indexOf('SSS_REQUEST_TIME_EXCEEDED')>0){
						myresponse_body = 'TIMEOUT';
						myresponse_code = 400;
					}
				}


				if(myresponse_code == 200 && myresponse_body!='' && myresponse_body.indexOf('ERROR')<0 && myresponse_body.indexOf('error')<0){
					var billId = myresponse_body;
					context.response.sendRedirect({
						type: https.RedirectType.RECORD,
						identifier: record.Type.VENDOR_BILL,
						editMode: true,
						id: billId
					});
				}else{
					var backUrl = url.resolveScript({
						scriptId: 'customscript_il_evb_suitelet',
						deploymentId: 'customdeploy_il_evb_suitelet',
						returnExternalUrl: true
					}) + '&transactionData=' + JSON.stringify(billData.transactionData);

					var errorForm = ui.createForm({
						title: 'E-Vendor Bill',
						hideNavBar: false
					});
					errorForm.clientScriptModulePath = "./IL_e_vendor_bill_client.js";
					errorForm.addButton({
						label: 'Back to Import Interface',
						id:'custpage_backbtn',
						functionName: "redirectToBackPage('" + backUrl + "')"
					});

					log.error('ERROR', 'ERROR GENERATING VENDOR BILL: ' + myresponse_body);
					log.error('ERROR', 'ERROR GENERATING VENDOR BILL: ' + JSON.stringify(response));

					var transactionDataHddn = errorForm.addField({
						id: 'custpage_transaction_error_msg',
						type: ui.FieldType.INLINEHTML,
						label: ' '
					});

					var errorMessage = '';
					if(myresponse_code == 400 && myresponse_body=='TIMEOUT'){
						errorMessage = 'Lo script sta processando la transazione, si prega di controllare nella lista delle fatture.';
						transactionDataHddn.defaultValue = '<b>'+errorMessage+'</b>';
					}
					if(errorMessage == '') {
						if (myresponse_body.indexOf('ERROR') >= 0 || myresponse_body.indexOf('error') >= 0) {
							errorMessage = myresponse_body;
						} else if (myresponse_body == '') {
							errorMessage = "Unexpected error occured - Please contact support - message: " + JSON.stringify(response);
						}
						transactionDataHddn.defaultValue = '<b style="color:red">'+errorMessage+'</b>';
					}

					transactionDataHddn.updateDisplayType({
						displayType: ui.FieldDisplayType.INLINE
					});

					var myMsg = message.create({
						title: "Vendor Bill Generation Error",
						type: message.Type.ERROR,
						message: errorMessage
					});

					// will disappear after 5s
					myMsg.show({
						duration: 10000
					});
					context.response.writePage(errorForm);

				}
			}
		} catch (exception) {

			log.debug({
				title: 'exception',
				details: exception
			});

		}
	}

	function convertXMLtoJSON(xmlId, template) {
		var xmlContent = file.load(xmlId).getContents();
		var matches = xmlContent.match(/<Descrizione(?:.*?)>(?:[\s\S]*?)<\/Descrizione>/g);
		var len = matches ? matches.length : 0;
		for (var i = 0; i < len; i++) {
			xmlContent = xmlContent.replace(matches[i], matches[i].replace(/"/g, '').replace(/\r\n/g, ' ').replace(/\n/g, ' '));
		}
		xmlContent = xmlContent.replace(/\s*xmlns\s*(:[^=]+){0,1}="[^"]*"/g, '').replace(/(<\/*)[^:\s>]*:/g, '$1').replace(/\s*xsi\s*(:[^=]+){0,1}="[^"]*"/g, '').replace(/^\uFEFF/,"");
		var xmlTemplateFile = file.load(template).getContents();
		var renderer = render.create();
		//TODO: Fare configurabile;
		renderer.templateContent = xmlTemplateFile;
		renderer.addCustomDataSource({
			alias: 'xml',
			format: render.DataSource.XML_STRING,
			data: xmlContent
		});
		return renderer.renderAsString();
	}

	function getItemsByVendorCode(vendorId, vendorCodes) {
		if(vendorCodes.length>0) {
			//FIXME: customsearch22973
			var filters = [
				["othervendor", "anyof", vendorId],
				"AND",
				["isinactive", "is", "F"],
			]
			var vendorCodesFilter = [];
			vendorCodes.map(function (vendorCode) {
				vendorCodesFilter.push(["vendorcode", "is", vendorCode]);
				vendorCodesFilter.push("OR");
			});
			if (vendorCodesFilter.length != -1) {
				vendorCodesFilter.pop();
				filters.push("AND");
				filters.push(vendorCodesFilter);
			}
			log.debug('vendorCodesFilter', vendorCodesFilter);
			log.debug('filters', filters);
			var itemSearchObj = search.create({
				type: "item",
				filters: filters,
				columns: [
					search.createColumn({
						name: "internalid",
						summary: "MIN",
						label: "internalId"
					}),
					search.createColumn({
						name: "vendorcode",
						summary: "GROUP",
						label: "vendorCode"
					}),
					search.createColumn({
						name: "modified",
						summary: "MIN",
						label: "lastModified"
					})
				]
			});

			var getItem = function (el, columnResult, labelColums) {
				var obj = {};
				var internalId = el.getValue(columnResult[labelColums['internalId']])
				var vendorCode = el.getValue(columnResult[labelColums['vendorCode']])
				obj.internalId = internalId;
				obj.vendorCode = vendorCode;
				return obj;
			};

			var resultsList = getAllResults(itemSearchObj, getItem);
			var itemsObj = resultsList.reduce(function (accumulator, currentValue) {
				accumulator[currentValue.vendorCode] = currentValue.internalId;
				return accumulator;
			}, {});
			return itemsObj;
		}else{
			return {};
		}
	}

	function getDefaultTaxCodes(vendorId) {
		var customrecord_il_evendbill_def_tax_codesSearchObj = search.create({
			type: "customrecord_il_evendbill_def_tax_codes",
			filters: [
				["isinactive", "is", "F"],
				"AND",
				[
					["custrecord_il_evendbill_vendor", "anyof", vendorId], "OR", ["custrecord_il_evendbill_vendor", "anyof", "@NONE@"]
				]
			],
			columns: [
				search.createColumn({
					name: "internalid",
					label: "internalId"
				}),
				search.createColumn({
					name: "custrecord_il_evendbill_tax_rate",
					label: "taxRate"
				}),
				search.createColumn({
					name: "custrecord_il_evendbill_natura",
					label: "natura"
				}),
				search.createColumn({
					name: "custrecord_il_evendbill_vendor",
					label: "vendorId"
				}),
				search.createColumn({
					name: "custrecord_il_evendbill_tax_code",
					label: "taxCodeId"
				}),
				search.createColumn({
					name: "custrecord_il_evendbill_expense_account",
					label: "expenseAccountId"
				})
			]
		});
		var getItem = function (el, columnResult, labelColums) {
			return {
				internalId: el.getValue(columnResult[labelColums['internalId']]),
				taxRate: el.getValue(columnResult[labelColums['taxRate']]),
				natura: el.getText(columnResult[labelColums['natura']]).split('-')[0].trim(),
				vendorId: el.getValue(columnResult[labelColums['vendorId']]),
				taxCodeId: el.getValue(columnResult[labelColums['taxCodeId']]),
				expenseAccountId: el.getValue(columnResult[labelColums['expenseAccountId']])
			};
		};
		var resultsList = getAllResults(customrecord_il_evendbill_def_tax_codesSearchObj, getItem);
		var taxesObj = resultsList.reduce(function (accumulator, el) {
			accumulator[el.taxRate + '#' + el.natura + '#' + el.vendorId] = el;
			return accumulator;
		}, {});
		return taxesObj;
	}

	function getTaxCode(payloadXML, itemIdex, taxesObj) {
		/**
		 * Tax Rate + Natura + Vendor
		 * Tax Rate + Natura
		 * Tax Rate + Vendor
		 * Tax Rate
		 */
		var el = payloadXML['item__nssublist'][itemIdex];
		var taxrate =  el.taxrate.replace('.00','')
		var keyTaxRateNaturaVendor = taxrate + '#' + el.natura + '#' + payloadXML.vendorId;
		var keyTaxRateNatura = taxrate + '#' + el.natura + '#';
		var keyTaxRateVendor = taxrate + '#' + '#' + payloadXML.vendorId;
		var keyTaxRate = taxrate + '#' + '#';
		if (taxesObj[keyTaxRateNaturaVendor]) {
			return taxesObj[keyTaxRateNaturaVendor].taxCodeId;
		} else if (taxesObj[keyTaxRateNatura]) {
			return taxesObj[keyTaxRateNatura].taxCodeId
		} else if (taxesObj[keyTaxRateVendor]) {
			return taxesObj[keyTaxRateVendor].taxCodeId
		} else if (taxesObj[keyTaxRate]) {
			return taxesObj[keyTaxRate].taxCodeId
		} else {
			return "";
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
			labelColums[element.label.trim()] = index;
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

	function formatAsPercentageOrDefault(inputValue, isPercentage) {
		if (isPercentage) {
			return formatAsPercentage(inputValue);
		}

		return formatAsCurrency(inputValue);
	}

	function formatAsCurrency(inputValue) {
		return format.format({
			value: inputValue,
			type: format.Type.CURRENCY
		});
	}

	function formatAsPercentage(inputValue) {
		return format.format({
			value: inputValue,
			type: format.Type.PERCENT
		});
	}

	return {
		onRequest: onCreateForm
	};
});