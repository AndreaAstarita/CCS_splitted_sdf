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
 'N/format',
], function (file, log, search, currentRecord, record, redirect, runtime, ui, config, render, format) {

 //#region generalPurpose
 function normalizationPayload(billObj) {
     var newBillObj = {};
     var keys = Object.keys(billObj);
     keys.forEach(function (el) {
         if (el.indexOf("__nssublist") == -1) {
             if (el.indexOf("__nsdate") > -1) {
                 newBillObj[el.replace("__nsdate", "")] = formatDate(billObj[el])
             } else if(el.indexOf("__nsnumber") > -1){
                 newBillObj[el.replace("__nsnumber", "")] = parseFloat(billObj[el])
             } else if(el.indexOf("exclude__") == -1){
                 newBillObj[el] = billObj[el]
             }
         }
     });

     delete newBillObj['custbody_clu_il7'];
     delete newBillObj['custbody_clu_il8'];
     newBillObj['custbody_clu_il7'] = formatDate(billObj['custbody_clu_il7__nsdate']);
     newBillObj['custbody_clu_il8'] = billObj['custbody_clu_il8'];

     keys.forEach(function (el) {
         if (el.indexOf("__nssublist") > -1) {
             newBillObj[el] = [];
             billObj[el].forEach(function (billLine, index) {
                 var keysLine = Object.keys(billLine);
                 var element = {};
                 keysLine.forEach(function (keyLine) {
                     if (keyLine.indexOf("__nsdate") > -1) {
                         element[keyLine.replace("__nsdate", "")] = formatDate(billLine[keyLine])
                     } else if(keyLine.indexOf("__nsnumber") > -1){
                         element[keyLine.replace("__nsnumber", "")] = parseFloat(billLine[keyLine])
                     } else if(keyLine.indexOf("exclude__") == -1){
                         element[keyLine] = billLine[keyLine]
                     }
                 });
                 newBillObj[el].push(element);
             });
         }
     });
     return newBillObj;
 }
 function formatDate(DatePartString) {
     if (DatePartString) {
         if(DatePartString.indexOf('-')>=0) {
             var DateParts = DatePartString.split('-');
             if (DateParts.length > 0) {
                 var year = parseInt(DateParts[0], 10);
                 var month = parseInt(DateParts[1], 10);
                 var day = parseInt(DateParts[2], 10);
                 return new Date(year, month - 1, day);
             } else {
                 return null;
             }
         }else if(DatePartString.indexOf('/')>=0) {
             var DateParts = DatePartString.split('/');
             if (DateParts.length > 0) {
                 var year = parseInt(DateParts[2], 10);
                 var month = parseInt(DateParts[1], 10);
                 var day = parseInt(DateParts[0], 10);
                 return new Date(year, month - 1, day);
             } else {
                 return null;
             }
         }else{
             return null;
         }
     } else {
         return null;
     }
 }
 function convertXMLtoJSON(xmlId, template) {
     var xmlContent = file.load(xmlId).getContents();
     var matches = xmlContent.match(/<Descrizione(?:.*?)>(?:[\s\S]*?)<\/Descrizione>/g);
     var len = matches ? matches.length : 0;
     for (var i = 0; i < len; i++) {
         xmlContent = xmlContent.replace(matches[i], matches[i].replace(/"/g, '').replace(/\r\n/g, ' ').replace(/\n/g, ' '));
     }

     xmlContent = xmlContent.replace(/\s*xmlns\s*(:[^=]+){0,1}="[^"]*"/g, '').replace(/(<\/*)[^:\s>]*:/g, '$1').replace(/\s*xsi\s*(:[^=]+){0,1}="[^"]*"/g, '').replace(/^\uFEFF/,'');
     log.debug({
         title: 'stripping namespaces',
         details: xmlContent
     })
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
 //#endregion

 //#region PO-IR
 function _getPoIrs(filters) {
     /*
         {
           "action": "getPoIrs",
           "type": "PurchOrd",
           "dateFrom": "02/02/2021",
           "status":"PurchOrd:B",
           "dateTo": "10/02/2021",
           "vendor": "12976"
         }
     */

     var tranType = filters.type;
     var dateFrom = filters.dateFrom;
     var dateTo = filters.dateTo;
     var status = filters.status;
     var vendor = filters.vendor;

     var srchFilters = [
         ["mainline", "is", "T"],
         "AND",
         ["type", "anyof", tranType],
         "AND",
         ["trandate", "within", dateFrom, dateTo],
         "AND",
         ["name", "anyof", vendor]
     ];

     if(status){
         srchFilters.push('AND');
         srchFilters.push(["status", "anyof", status]);
     }else{
         srchFilters.push('AND');
         srchFilters.push(["status", "noneof", "PurchOrd:H", "PurchOrd:G", "PurchOrd:C", "PurchOrd:P", "PurchOrd:A"]);
     }

     var transactionSearchObj = search.create({
         type: "transaction",
         filters: srchFilters,
         columns: [
             search.createColumn({
                 name: "internalid",
                 label: "txId"
             }),
             search.createColumn({
                 name: "line",
                 label: "lineId"
             }),
             search.createColumn({
                 name: "memo",
                 label: "memo"
             }),
             search.createColumn({
                 name: "lineuniquekey",
                 label: "linekey"
             }),
             search.createColumn({
                 name: "tranid",
                 label: "tranid"
             }),
             search.createColumn({
                 name: "item",
                 label: "item"
             }),
             search.createColumn({
                 name: "quantity",
                 label: "quantity"
             }),
             search.createColumn({
                 name: "amount",
                 label: "amount"
             })
         ]
     });
     var getLine = function (el, columnResult, labelColums) {
         return {
             txId: el.getValue(columnResult[labelColums['txId']]),
             tranid: el.getValue(columnResult[labelColums['tranid']]),
         };
     };
     var resultsList = getAllResults(transactionSearchObj, getLine);

     return {
         poIrList: resultsList
     };
 }
 function _getTransLinesFromPoIr(filters){
     var srchFilters = [
         ["mainline", "is", "F"],
         "AND",
         ["type", "anyof", filters.type],
         "AND",
         ["trandate", "within", filters.dataDa, filters.dataTo],
         "AND",
         ["name", "anyof", filters.vendor],
         "AND",
         ["taxline", "is", "F"],
         "AND",
         ["cogs", "is", "F"]
     ];

     if(filters.status){
         srchFilters.push('AND');
         srchFilters.push(["status", "anyof", filters.status]);
     }else{
         srchFilters.push('AND');
         srchFilters.push(["status", "noneof", "PurchOrd:H", "PurchOrd:G", "PurchOrd:C", "PurchOrd:P", "PurchOrd:A"]);
     }

     if(filters.poIrId){
         srchFilters.push('AND');
         srchFilters.push(["internalid", "anyof", filters.poIrId]);
     }

     var transactionSearchObj = search.create({
         type: "transaction",
         filters: srchFilters,
         columns: [
             search.createColumn({
                 name: "internalid",
                 label: "txId"
             }),
             search.createColumn({
                 name: "line",
                 label: "lineId"
             }),
             search.createColumn({
                 name: "memo",
                 label: "memo"
             }),
             search.createColumn({
                 name: "lineuniquekey",
                 label: "linekey"
             }),
             search.createColumn({
                 name: "tranid",
                 label: "tranid"
             }),
             search.createColumn({
                 name: "item",
                 label: "item"
             }),
             search.createColumn({
                 name: "quantity",
                 label: "quantity"
             }),
             search.createColumn({
                 name: "amount",
                 label: "amount"
             })
         ]
     });


     var getLine = function (el, columnResult, labelColums) {
         return {
             txId: el.getValue(columnResult[labelColums['txId']]),
             lineId: el.getValue(columnResult[labelColums['lineId']]),
             linekey: el.getValue(columnResult[labelColums['linekey']]),
             tranid: el.getValue(columnResult[labelColums['tranid']]),
             itemId: el.getValue(columnResult[labelColums['item']]),
             item: el.getText(columnResult[labelColums['item']]),
             quantity: el.getValue(columnResult[labelColums['quantity']]),
             amount: el.getValue(columnResult[labelColums['amount']]),
             memo: el.getValue(columnResult[labelColums['memo']])
         };
     };
     var resultsList = getAllResults(transactionSearchObj, getLine);

     return resultsList;

 }
 //#endregion

 //#region INBSHIP
 function _getInbShips(filters) {
     /*
         {
           "action": "getPoIrs",
           "type": "PurchOrd",
           "dateFrom": "02/02/2021",
           "status":"PurchOrd:B",
           "dateTo": "10/02/2021",
           "vendor": "12976"
         }
     */

     var dateFrom = filters.dateFrom;
     var dateTo = filters.dateTo;
     var status = filters.status;

     var srchFilters = [
         ["createddate", "within", dateFrom, dateTo],
         "AND",
         ["vendor", "is", filters.vendor],
         "AND",
         ["formulanumeric: {purchaseorder.quantity}-{purchaseorder.quantitybilled}","greaterthan","0"]
     ];
     if(status){
         srchFilters.push("AND");
         srchFilters.push(["status","is",status]);
     }
     var aColumns = [];
     aColumns.push(search.createColumn({
         name: "internalid"
     }));
     aColumns.push(search.createColumn({
         name: "shipmentnumber"
     }));
     aColumns.push(search.createColumn({
         name: "quantityexpected"
     }));
     aColumns.push(search.createColumn({
         name: "quantity",
         join: 'purchaseorder'
     }));
     aColumns.push(search.createColumn({
         name: "quantitybilled",
         join: 'purchaseorder'
     }));
     /*
         "AND",
         ["name", "anyof", vendor]
     */
     //
     // if(status){
     // 	srchFilters.push('AND');
     // 	srchFilters.push(["status", "anyof", status]);
     // }else{
     // 	srchFilters.push('AND');
     // 	srchFilters.push(["status", "noneof", "PurchOrd:H", "PurchOrd:G", "PurchOrd:C", "PurchOrd:P", "PurchOrd:A"]);
     // }

     var transactionSearchObj = search.create({
         type: "inboundshipment",
         filters: srchFilters,
         columns: aColumns
     });

     var resultsList = [];
     var addedInbShip = [];
     transactionSearchObj.run().each(function(result){
         var shipId = result.getValue({name: 'internalid'});
         var qtyPo = parseInt(result.getValue({name: 'quantity', join: 'purchaseorder'}), 10);
         var qtyBilled = parseInt(result.getValue({name: 'quantitybilled', join: 'purchaseorder'}), 10);
         var qtyExpected = parseInt(result.getValue({name: 'quantityexpected'}), 10);
         if(qtyPo - qtyBilled > 0){
             if(addedInbShip.indexOf(shipId)==-1){
                 resultsList.push({
                     txId: shipId,
                     tranid: result.getValue({name: 'shipmentnumber'})
                 });
                 addedInbShip.push(shipId);
             }
         }
         return true;
     });

     return {
         inbShipList: resultsList
     };
 }
 function _getTransLinesFromInbShipm(filters){
     var srchFilters = [
         ["formulanumeric: {purchaseorder.quantity} - {purchaseorder.quantitybilled}","greaterthan","0"],
         "AND",
         ["createddate", "within", filters.dataDa, filters.dataTo]
     ];
     if(filters.status){
         srchFilters.push("AND");
         srchFilters.push(["status","is",filters.status]);
     }
     if(filters.inbShipId.length>0){
         srchFilters.push('AND');
         srchFilters.push(["internalid", "anyof", filters.inbShipId]);
     }
     srchFilters.push('AND');
     srchFilters.push(["vendor", "anyof", filters.vendor]);

     var transactionSearchObj = search.create({
         type: "inboundshipment",
         filters: srchFilters,
         columns: [
             search.createColumn({
                 name: "internalid",
                 label: "txId"
             }),
             search.createColumn({
                 name: "purchaseorder",
                 label: "tranid"
             }),
             search.createColumn({
                 name: 'internalid',
                 join: "purchaseorder",
                 label: "poId"
             }),
             search.createColumn({
                 name: "line",
                 join: 'purchaseorder',
                 label: "lineId"
             }),
             search.createColumn({
                 name: "internalid",
                 join: 'purchaseorder',
                 label: "poId"
             }),
             search.createColumn({
                 name: "quantitybilled",
                 join: 'purchaseorder',
                 label: "qtyBilled"
             }),
             search.createColumn({
                 name: "quantity",
                 join: 'purchaseorder',
                 label: "qtyPo"
             }),
             search.createColumn({
                 name: "quantityexpected",
                 label: "qtyExpected"
             }),
             search.createColumn({
                 name: "lineuniquekey",
                 join: 'purchaseorder',
                 label: "linekey"
             }),
             search.createColumn({
                 name: "formulanumeric",
                 formula: "{purchaseorder.quantity} - {purchaseorder.quantitybilled}",
                 label: "quantity"
             }),
             search.createColumn({
                 name: "memo",
                 join: 'purchaseorder',
                 label: "memo"
             }),
             search.createColumn({
                 name: "item",
                 label: "item"
             }),
             search.createColumn({
                 name: "porate",
                 label: "rate"
             })
         ]
     });


     var getLine = function (el, columnResult, labelColums) {
         var rate = el.getValue(columnResult[labelColums['rate']]);
         rate = parseFloat(rate);
         var qty = el.getValue(columnResult[labelColums['quantity']]);
         qty = parseFloat(qty);
         var amount = qty * rate;
         return {
             txId: el.getValue(columnResult[labelColums['poId']]),
             inbShipId: el.getText(columnResult[labelColums['txId']]),
             tranid: el.getText(columnResult[labelColums['tranid']]),
             lineId: el.getValue(columnResult[labelColums['lineId']]),
             linekey: el.getValue(columnResult[labelColums['linekey']]),
             itemId: el.getValue(columnResult[labelColums['item']]),
             item: el.getText(columnResult[labelColums['item']]),
             amount: amount.toFixed(2),
             quantity: el.getValue(columnResult[labelColums['quantity']]),
             qtyExpected: el.getValue(columnResult[labelColums['qtyExpected']]),
             memo: el.getValue(columnResult[labelColums['memo']])
         };
     };
     var resultsList = getAllResults(transactionSearchObj, getLine);

     return resultsList;
 }
 //#endregion

 //#region lineInformations
 function _getTransactionLines(filters) {

     // {action: "getPoLines", type: "PurchOrd", dataDa: "01/12/2020", dataTo: "24/02/2021", status: "PurchOrd:C", poIrId: "x", vendor: "21685"}
     log.debug('TEST_BILL_ALL', 'filters: ' + JSON.stringify(filters));

     if(filters.action == 'getInbShipLines' || (filters.inbShipId && filters.inbShipId.length>0)){
         return {
             transactionList: _getTransLinesFromInbShipm(filters)
         };
     }else{
         return {
             transactionList: _getTransLinesFromPoIr(filters)
         };
     }
 }
 function _getSerialsInfo(poIds, itemIds){
     log.debug('poIds', poIds);
     log.debug('itemIds', itemIds);
     var serialNums = [];
     var itemreceiptSearchObj = search.create({
         type: "itemreceipt",
         filters:
             [
                 ["type","anyof","ItemRcpt"],
                 "AND",
                 ["createdfrom","anyof", poIds],
                 "AND",
                 ["item","anyof", itemIds]
             ],
         columns:
             [
                 search.createColumn({
                     name: "internalid",
                     sort: search.Sort.ASC
                 }),
                 "createdfrom",
                 "item",
                 "serialnumbers",
                 "serialnumber",
                 "serialnumberquantity"
             ]
     });
     var searchResultCount = itemreceiptSearchObj.runPaged().count;
     log.debug("itemreceiptSearchObj result count",searchResultCount);
     var srchMap = {};
     //var serialNumsIds = _getSerialNumIdsByLocation(location);
     itemreceiptSearchObj.run().each(function(result){
         var poId = result.getValue('createdfrom');
         var itemId = result.getValue('item');
         var serialNumber = result.getValue('serialnumber');
         if(serialNumber) {
             var mapKey = poId + '_' + itemId;
             if (typeof srchMap[mapKey] == 'undefined') {
                 srchMap[mapKey] = [];
             }
             var lineObj = {};
             lineObj.serialnumber = serialNumber;
             if(serialNums.indexOf(serialNumber)<0) {
                 serialNums.push(serialNumber);
             }
             lineObj.serialnumberquantity = result.getValue('serialnumberquantity');
             srchMap[mapKey].push(lineObj);
         }
         return true;
     });

     return srchMap;
 }
 function _getLinesInfo(lineUniqueKeys, location) {
     var filters = [];
     for(var i=0; i<lineUniqueKeys.length; i++){
         filters.push(["lineuniquekey", "equalto", lineUniqueKeys[i].toString()]);
         if(i != lineUniqueKeys.length - 1) {
             filters.push("OR");
         }
     }
     var transactionSearchObj;
     var columns = [
         search.createColumn({name: "tranid", label: "tranid"}),
         search.createColumn({name: "class", label: "Class"}),
         search.createColumn({name: "department", label: "Department"}),
         search.createColumn({name: "memo", label: "Memo"}),
         search.createColumn({name: "item", label: "Item"}),
         search.createColumn({name: "location", label: "Location"}),
         search.createColumn({name: "internalid", label: "Internal ID"}),
         search.createColumn({name: "line", label: "Line ID"}),
         search.createColumn({name: "quantity", label: "Quantity"}),
         search.createColumn({name: "taxcode", label: "Tax Item"}),
         search.createColumn({name: "amount", label: "Amount"}),
         search.createColumn({name: "rate", label: "Item Rate"}),
         search.createColumn({name: "lineuniquekey", label: "lineuniquekey"})	
     ]
     var isLotItemObj;
     var searchResultCount;
     try {
         columns.push(search.createColumn({name: 'islotitem', join: "item", label: "isLotNumberItem"}))
         isLotItemObj = {
             name: 'islotitem',
             join: "item",
             label: "isLotNumberItem"
         };
         var transactionSearchObj = search.create({
             type: "transaction",
             filters: filters,
             columns: columns
         });
         searchResultCount = transactionSearchObj.runPaged().count;
     } catch (error) {
         log.debug('skip error _getLinesInfo', error);
         log.debug('_getLinesInfo isLotNumberItem', 'this environment does not handle isLotNumberItem');
         columns.pop();
         columns.push(search.createColumn({
             name: "formulatext",
             formula: "'F'",
             label: "isLotNumberItem"
         }));
         log.debug("transactionSearchObj columns", columns);
         isLotItemObj = {
             name: "formulatext",
             formula: "'F'",
             label: "isLotNumberItem"
         };
         var transactionSearchObj = search.create({
             type: "transaction",
             filters: filters,
             columns: columns
         });
         searchResultCount = transactionSearchObj.runPaged().count;
     }
     log.debug("transactionSearchObj result count", searchResultCount);
     var resSrch = {};
     var poIds = [];
     var itemIds = [];
     transactionSearchObj.run().each(function(result){
         var obj = {};
         var isLotItem = result.getValue(isLotItemObj);
         var isLotNumberItem = isLotItem == true;
         obj.item = result.getValue('item');
         obj.rate__nsnumber = result.getValue('rate');
         obj.amount__nsnumber = result.getValue('amount');
         obj.quantity__nsnumber = result.getValue('quantity');
         obj.class = result.getValue('class');
         obj.department = result.getValue('department');
         obj.description = result.getValue('memo');
         obj.location = location;
         obj.tranid = result.getValue('tranid');
         obj.orderdoc = result.getValue('internalid');
         if(isLotNumberItem) {
             if (poIds.indexOf(obj.orderdoc) == -1) {
                 poIds.push(obj.orderdoc);
             }
             if (itemIds.indexOf(obj.item) == -1) {
                 itemIds.push(obj.item);
             }
         }
         obj.orderline = result.getValue('line');
         obj.taxcode = result.getValue('taxcode');
         var lineUniqueKey = result.getValue('lineuniquekey');
         resSrch[lineUniqueKey] = obj;
         return true;
     });

     var serialLotInfos = {};
     if(poIds.length>0) {
         serialLotInfos = _getSerialsInfo(poIds, itemIds);
     }

     return {
         linesInfo: resSrch,
         serialLotInfos: serialLotInfos
     };
 }
 //#endregion

 //#region Transaction Creation
 function _createVendBill(context) {

     var ScriptObj = runtime.getCurrentScript();
     var skipGetSerials = ScriptObj.getParameter({
        name: 'custscript_il_evb_suit_req_skipgetserial'
     });

     log.debug('_createVendBill', 'START');
     log.debug('context.request.parameters', context.request.parameters);
     var billData = context.request.parameters.billData;
     billData = JSON.parse(billData||'{}');
     billData.transactionData = JSON.parse(billData.transactionData||'{}');
     billData.sublistLines = JSON.parse(billData.sublistLines||'{}');
     billData.hddnReflines = JSON.parse(billData.hddnReflines||'{}');
     log.debug('billData', billData);


     var eVendorBillId = billData.transactionData.recordId;
     var dataRicezioneSDI = billData.transactionData.dataRicezioneSDI;
     var vatEffectiveDate = billData.transactionData.vatEffectiveDate;
     var documentDate = billData.transactionData.documentDate;
     var entity = billData.vendor||billData.transactionData.vendorId;
     var subsidiary = billData.transactionData.subsidiaryId;
     var xmlId = billData.transactionData.fileId;
     var template = './IL_e_vendor_bill_template.ftl';
     var vendorBillValues = JSON.parse(convertXMLtoJSON(xmlId, template).replace(/\\/g, ' '));
     vendorBillValues["entity"] = entity;
     vendorBillValues["subsidiary"] = subsidiary;
     if(billData.accPeriod != null && billData.accPeriod != '') {
         vendorBillValues["postingperiod"] = billData.accPeriod;
     }

     var location = billData.location||'';
     var department = billData.department||'';

     var classId = billData.tranClass||'';
     var terms = billData.terms||'';
     vendorBillValues["location"] = location;
     vendorBillValues["department"] = department;
     vendorBillValues["class"] = classId;
     vendorBillValues["terms"] = terms;
     vendorBillValues["trandate__nsdate"] = billData.date;
     vendorBillValues["custbody_il_passiveeinv_processid"] = eVendorBillId;
     vendorBillValues["custbody_il_data_ricez_sdi__nsdate"] = dataRicezioneSDI;
     vendorBillValues["custbody_clu_il_vateffectivedate__nsdate"] = vatEffectiveDate;

     var isTransVATOnPrevMonth = false;
     if(dataRicezioneSDI && billData.date) {
         isTransVATOnPrevMonth = checkIfTransVATIsOnPrevMonth(dataRicezioneSDI, billData.date, documentDate);
     }

     var isTransVATOnPrevYear = false;
     if(vatEffectiveDate && billData.date) {
         isTransVATOnPrevYear = isPreviousYearVat(vatEffectiveDate, billData.date);
     }

     if(isTransVATOnPrevMonth){
         vendorBillValues["approvalstatus"] = 2;
         vendorBillValues["custbody_clu_il_vatpostonpreviousmonth"] = true;
     }

     if(isTransVATOnPrevYear){
         vendorBillValues["custbody_clu_il_vatpostonpreviousyear"] =  true;
     }

     var xmlItemsLines = billData.sublistLines;
     log.debug('xmlItemsLines', xmlItemsLines);
     log.debug('vendorBillValues', vendorBillValues);

     var taxCodeUsed = xmlItemsLines[0].taxCode;
     for(var i=0; i<xmlItemsLines.length; i++){
         if(taxCodeUsed != null) {
             var xmlLine = xmlItemsLines[i];
             var lineTaxCode = xmlLine.taxCode;
             if (taxCodeUsed != lineTaxCode) {
                 taxCodeUsed = null;
             }
         }
     }

     var isAllInbShipCreation = billData.hddnReflines.length>0;
     var lineUniqueKeys = [];
     var refLinesGrpByLineKey = {};
     if(isAllInbShipCreation){
         /*
             txId: el.getValue(columnResult[labelColums['poId']]),
             inbShipId: el.getText(columnResult[labelColums['txId']]),
             tranid: el.getText(columnResult[labelColums['tranid']]),
             lineId: el.getValue(columnResult[labelColums['lineId']]),
             linekey: el.getValue(columnResult[labelColums['linekey']]),
             itemId: el.getValue(columnResult[labelColums['item']]),
             item: el.getText(columnResult[labelColums['item']]),
             amount: amount.toFixed(2),
             quantity: el.getValue(columnResult[labelColums['quantity']]),
             memo: el.getValue(columnResult[labelColums['memo']])
         */
         for(var i=0; i<billData.hddnReflines.length; i++){
             var line = billData.hddnReflines[i];
             var lineKey = line.linekey;
             if(lineUniqueKeys.indexOf(lineKey) == -1) {
                 lineUniqueKeys.push(lineKey);
             }
             if(typeof refLinesGrpByLineKey[lineKey] == 'undefined'){
                 refLinesGrpByLineKey[lineKey] = [];
             }
             refLinesGrpByLineKey[lineKey].push(line);
         }
         for(var key in refLinesGrpByLineKey){
             var lineToCreate = {};
             if(refLinesGrpByLineKey[key].length == 1){
                 lineToCreate = refLinesGrpByLineKey[key][0];
                 lineToCreate.quantity = parseInt(refLinesGrpByLineKey[key][0].qtyExpected, 10);
             }else if(refLinesGrpByLineKey[key].length>1){
                 lineToCreate = refLinesGrpByLineKey[key][0];
                   lineToCreate.quantity = parseInt(refLinesGrpByLineKey[key][0].qtyExpected, 10);
                 for(var i=1; i<refLinesGrpByLineKey[key].length; i++){
                     var quantity = parseInt(refLinesGrpByLineKey[key][i].qtyExpected, 10);
                     lineToCreate.quantity = parseInt(lineToCreate.quantity, 10) + quantity;
                 }
             }
             refLinesGrpByLineKey[key] = lineToCreate;
         }
     }
     if(!isAllInbShipCreation) {
         for (var i = 0; i < xmlItemsLines.length; i++) {
             var lineRefKey = xmlItemsLines[i].lineKey;
             for (var x = 0; x < lineRefKey.length; x++) {
                 var refValue = lineRefKey[x].value;
                 if (typeof refValue == 'string') {
                     var poLineUniqueKey = refValue.split('_')[3];
                     lineUniqueKeys.push(poLineUniqueKey);
                 } else {
                     var poLineUniqueKeys = refValue.values;
                     for (var p = 0; p < poLineUniqueKeys.length; p++) {
                         var poLineUniqueKey = poLineUniqueKeys[p].split('_')[3];
                         lineUniqueKeys.push(poLineUniqueKey);
                     }
                 }
             }
         }
     }

     log.debug('lineUniqueKeys', lineUniqueKeys);

     var linesInfo = {};
     var serialLotInfos = {};
     if(lineUniqueKeys.length > 0) {
         var lineRes = _getLinesInfo(lineUniqueKeys, location);
         linesInfo = lineRes.linesInfo;
         serialLotInfos = lineRes.serialLotInfos;
     }
     log.debug('linesInfo', linesInfo);
     log.debug('serialLotInfos', serialLotInfos);

     log.debug('TEST_BILL_ALL', 'isAllInbShipCreation: ' + isAllInbShipCreation);
     var tempSublist = [];
     if(!isAllInbShipCreation) {
         for (var i = 0; i < vendorBillValues["item__nssublist"].length; i++) {
             var lineRefKey = xmlItemsLines[i].lineKey;

             log.debug('lineRefKey', lineRefKey);
             var objRefKeys = [];
             for (var o = 0; o < lineRefKey.length; o++) {
                 var refValue = lineRefKey[o].value;
                 var refText = lineRefKey[o].text;
                 if (typeof refValue == 'object') {
                     for (var refIndex = 0; refIndex < refValue.values.length; refIndex++) {
                         var obj = {};
                         obj.value = refValue.values[refIndex];
                         obj.text = refValue.texts[refIndex];
                         obj.isCopyAllRef = true;
                         objRefKeys.push(obj);
                     }
                 } else {
                     var obj = {};
                     obj.value = refValue;
                     obj.text = refText;
                     obj.isCopyAllRef = false;
                     objRefKeys.push(obj);
                 }
             }
             lineRefKey = objRefKeys;


             if (lineRefKey.length == 0) {
                 vendorBillValues['item__nssublist'][i].item = xmlItemsLines[i].item;
                 vendorBillValues['item__nssublist'][i].taxcode = xmlItemsLines[i].taxCode;
                 delete vendorBillValues['item__nssublist'][i]["vendorcode"];
                 vendorBillValues['item__nssublist'][i].location = location;
                 vendorBillValues['item__nssublist'][i].department = department;
                 vendorBillValues['item__nssublist'][i].class = classId;
                 vendorBillValues['item__nssublist'][i].description.replace(/"/g, '').substring(0, 300);
                 tempSublist.push(vendorBillValues["item__nssublist"][i]);
             } else if (lineRefKey.length == 1) {
                 var lineInfo = lineRefKey[0].value.split('_');
                 var orderDoc = lineInfo[0];
                 var orderLine = lineInfo[1];
                 var lineUniqKey = lineInfo[3];
                 if (lineRefKey[0].isCopyAllRef == false) {
                     vendorBillValues['item__nssublist'][i].item = xmlItemsLines[i].item;
                     vendorBillValues['item__nssublist'][i].taxcode = xmlItemsLines[i].taxCode;
                 } else {
                     if (typeof linesInfo[lineUniqKey] != 'undefined') {
                         vendorBillValues['item__nssublist'][i].item = linesInfo[lineUniqKey].item;
                         vendorBillValues['item__nssublist'][i].taxcode = linesInfo[lineUniqKey].taxcode;
                     }
                 }
                 vendorBillValues['item__nssublist'][i].description.replace(/"/g, '').substring(0, 300);
                 vendorBillValues['item__nssublist'][i].orderdoc = orderDoc;
                 vendorBillValues['item__nssublist'][i].orderline = orderLine;
                 vendorBillValues['item__nssublist'][i].location = location;
                 vendorBillValues['item__nssublist'][i].department = department;
                 vendorBillValues['item__nssublist'][i].class = classId;

                 if(!skipGetSerials){
                     var serialInfos = _getSerialsInfo(orderDoc, vendorBillValues['item__nssublist'][i].item);
                     if (typeof serialInfos[orderDoc + '_' + vendorBillValues['item__nssublist'][i].item] != 'undefined') {
                         vendorBillValues['item__nssublist'][i].serialNumber = serialInfos[orderDoc + '_' + vendorBillValues['item__nssublist'][i].item][0].serialnumber;
                     }
                 }					

                 tempSublist.push(vendorBillValues["item__nssublist"][i]);
             } else {
                 var xmlQuantity = parseFloat(vendorBillValues["item__nssublist"][i].quantity__nsnumber || '0');
                 var xmlRate = parseFloat(vendorBillValues["item__nssublist"][i].rate__nsnumber || '0');
                 var xmlAmount = parseFloat(vendorBillValues["item__nssublist"][i].amount__nsnumber || '0');
                 log.debug('multiRef Line', 'xmlAmount: ' + xmlAmount + ' - xmlRate: ' + xmlRate + ' - xmlQuantity: ' + xmlQuantity);
                 vendorBillValues['item__nssublist'][i].description.replace(/"/g, '').substring(0, 300);
                 for (var y = 0; y < lineRefKey.length; y++) {
                     var poLineUniqueKey = lineRefKey[y].value.split('_')[3];
                     if (xmlAmount > 0) {
                         var lineRefData = {};
                         if (typeof linesInfo[poLineUniqueKey] != 'undefined') {
                             lineRefData = linesInfo[poLineUniqueKey];
                             var poAmount = parseFloat(lineRefData.amount__nsnumber || '0');
                             var poRate = parseFloat(lineRefData.rate__nsnumber || '0');
                             var poQty = parseFloat(lineRefData.quantity__nsnumber || '0');
                             log.debug('multiRef Line', 'poAmount: ' + poAmount + ' - poRate: ' + poRate + ' - poQty: ' + poQty);

                             if (typeof serialLotInfos[lineRefData.orderdoc + '_' + lineRefData.item] != 'undefined') {
                                 lineRefData.serialNumber = serialLotInfos[lineRefData.orderdoc + '_' + lineRefData.item][0].serialnumber;
                             }

                             if (poAmount <= xmlAmount) {
                                 xmlAmount -= poAmount;
                             } else {
                                 lineRefData.amount = xmlAmount;
                                 var calculatedRate = xmlAmount / poQty; //Calcolare rate con amount rimanente
                                 lineRefData.rate = calculatedRate;
                                 xmlAmount = 0;
                                 log.audit('Ultima riga associabile - Po: ' + lineRefData.tranid + ' - line: ' + lineRefData.orderline);
                                 var remainingRefs = ((lineRefKey.length - 1) - y);
                                 if (remainingRefs > 0)
                                     log.audit('The script will skip the ' + remainingRefs + 'remaining Po references lines');
                             }
                         }
                         tempSublist.push(lineRefData);
                     } else {
                         log.error('SUPERATA QUANTITA\' DELLA BILL');
                     }

                 }
             }
             delete vendorBillValues['item__nssublist'][i]["vendorcode"];
             delete vendorBillValues['item__nssublist'][i]["taxrate"];
             delete vendorBillValues['item__nssublist'][i]["natura"];
         }
     }
     else{
         for(var key in refLinesGrpByLineKey){
             var line = refLinesGrpByLineKey[key];
             var lineRefData = {};
             if (typeof linesInfo[line.linekey] != 'undefined') {
                 lineRefData = linesInfo[line.linekey];
                 if (typeof serialLotInfos[lineRefData.orderdoc + '_' + lineRefData.item] != 'undefined') {
                     lineRefData.serialNumber = serialLotInfos[lineRefData.orderdoc + '_' + lineRefData.item][0].serialnumber;
                 }
                 lineRefData.quantity__nsnumber = line.quantity;
             }
             if(taxCodeUsed != null){
                 lineRefData.taxcode = taxCodeUsed;
             }
             lineRefData.description.replace(/"/g, '').substring(0, 300);
             tempSublist.push(lineRefData);
         }
     }
     vendorBillValues["item__nssublist"] = tempSublist;
     log.debug('vendorBillValues', vendorBillValues);
     var billObj = normalizationPayload(vendorBillValues);
     log.debug('normalizationPayload vendorBillValues billObj: ', billObj);
     var documentType = vendorBillValues["exclude__documentType"];

     var transactionType = 'vendorbill';
     if (documentType == 'TD04' || documentType == 'TD08') {
         transactionType = 'vendorcredit';
     } else if (documentType == 'TD01' || documentType == 'TD02' || documentType == 'TD03' || documentType == 'TD05' || documentType == 'TD06' || documentType == 'TD07') {
         transactionType = 'vendorbill';
     }

     var billId = createTransactionOnNS(transactionType, billObj);
     log.debug('billId', billId);
     return billId;
 }
 function createTransactionOnNS(transactionType, billObj) {
     var keys = Object.keys(billObj);

     var billRecord = record.create({
         type: transactionType,
         defaultValues: {
             entity: billObj['entity']
         },
         isDynamic: true
     });

     keys.forEach(function (el) {
         if (el != 'entity' && el.indexOf("__nssublist") == -1 && billObj[el] != null) {
             log.debug("MAIN SET", 'keyLine: ' + el + ' - value: ' + billObj[el]);
             billRecord.setValue({
                 fieldId: el,
                 value: billObj[el]
             });
         }
     });
     keys.forEach(function (el) {
         if (el.indexOf("__nssublist") > -1) {
             var sublist = el.replace('__nssublist', '');
             billObj[el].forEach(function (billLine) {
                 var keysLine = Object.keys(billLine);
                 billRecord.selectNewLine({
                     sublistId: sublist
                 });
                 billRecord.setCurrentSublistValue({
                     sublistId: sublist,
                     fieldId: 'item',
                     value: billLine['item']
                 });
                 if (billLine.isPercentage) {
                     billRecord.setCurrentSublistText({
                         sublistId: sublist,
                         fieldId: 'rate',
                         text: formatAsPercentage(billLine.rate)
                     });
                 } else {
                     billRecord.setCurrentSublistValue({
                         sublistId: sublist,
                         fieldId: 'rate',
                         value: billLine.rate
                     });
                 }
                 keysLine.forEach(function (keyLine) {
                     if (keyLine != 'amount' && keyLine != 'item' && keyLine != 'serialNumber'
                         && keyLine != 'rate' && keyLine != 'isPercentage' && billLine[keyLine] != '' && !isNaN(billLine[keyLine])) {
                         log.debug({
                             title: 'sublist SET',
                             details: 'keyLine: ' + keyLine + ' - value: ' + billLine[keyLine]
                         });

                         billRecord.setCurrentSublistValue({
                             sublistId: sublist,
                             fieldId: keyLine,
                             value: billLine[keyLine]
                         });
                     }
                     if(keyLine == 'serialNumber'){
                         log.debug("sublist SET", 'serialNumber - keyLine: ' + keyLine + ' - value: ' + billLine[keyLine]);
                         var subrecordInvDetail = billRecord.getCurrentSublistSubrecord({
                             sublistId: 'item',
                             fieldId: 'inventorydetail'
                         });
                         subrecordInvDetail.selectNewLine({
                             sublistId: 'inventoryassignment'
                         });
                         subrecordInvDetail.setCurrentSublistText({
                             sublistId: 'inventoryassignment',
                             fieldId: 'receiptinventorynumber',
                             text: billLine[keyLine]
                         });
                         subrecordInvDetail.setCurrentSublistValue({
                             sublistId: 'inventoryassignment',
                             fieldId: 'quantity',
                             value: billLine['quantity']
                         });
                         subrecordInvDetail.commitLine({
                             sublistId: 'inventoryassignment'
                         });
                     }
                 });
                 billRecord.commitLine({
                     sublistId: sublist
                 });
                 log.debug("sublist SET", 'Line committed!');
             });
         }
     });
     try {
         log.debug("sublist SET", 'Going to submit record');
         return billRecord.save();
     }catch(exc) {
         return exc.toString();
     }
 }

 function formatAsPercentage(inputValue) {
     return format.format({
         value: inputValue,
         type: format.Type.PERCENT
     });
 }
 //#endregion


 function run(context) {

     log.debug({title: 'run', details: 'START'});
     try {
         log.debug('context', context);
         var reqMethod = context.request.method;
         var parameters = context.request.parameters;
         log.debug('parameters', parameters);
         log.debug('reqMethod', reqMethod);

         var billData = parameters.billData;
         billData = JSON.parse(billData||'{}');
         var recordId;
         if(billData.transactionData) {
             var transactionData = JSON.parse(billData.transactionData);
             recordId = transactionData.recordId;
         }
         log.debug('recordId', recordId);

         var filters = parameters.filters;
         filters = JSON.parse(filters||'{}');

         if(reqMethod == 'GET'){
             if(filters.action == 'getPoLines' || filters.action == 'getInbShipLines') {
                 var list = _getTransactionLines(filters);
                 log.debug('list', list);
                 context.response.write(JSON.stringify(list));
             }
             if(filters.action == 'getPoIrs'){
                 var list = _getPoIrs(filters);
                 log.debug('list', list);
                 context.response.write(JSON.stringify(list));
             }
             if(filters.action == 'getInbShip'){
                 var list = _getInbShips(filters);
                 log.debug('list', list);
                 context.response.write(JSON.stringify(list));
             }
         }else if(reqMethod == 'POST'){
             var vBill = _createVendBill(context);
             if(recordId) {
                 if (vBill && (vBill.toString().indexOf('ERROR') < 0) && (vBill.toString().indexOf('error') < 0)) {
                     record.submitFields({
                         type: 'customrecord_il_import_passive_einv',
                         id: recordId,
                         values: {
                             custrecord_il_passiveeinv_status: 4, // PROCESSATO
                             custrecord_il_passiveeinv_transact_crted: vBill,
                             custrecord_il_passiveeinv_import_error: ''
                         }
                     });
                 } else {
                     record.submitFields({
                         type: 'customrecord_il_import_passive_einv',
                         id: recordId,
                         values: {
                             custrecord_il_passiveeinv_status: 3, // PROCESSATO
                             custrecord_il_passiveeinv_import_error: vBill
                         }
                     });
                 }
             }
             context.response.write(vBill.toString());
         }
     } catch (exception) {

         log.debug({
             title: 'exception',
             details: exception
         });

         context.response.write('ERROR: ' + exception.message);
     }
 }

 function checkIfTransVATIsOnPrevMonth (dataRicezioneSDI, dataRegistrazioneFattura, dataDocumentoFornitore) {
     var formattedRicezioneSDI = format.parse({value: dataRicezioneSDI, type: format.Type.DATE});
     var formattedDocFornitore = format.parse({value: dataDocumentoFornitore, type: format.Type.DATE});
     var formattedDataRegistrazioneFattura = format.parse({value: dataRegistrazioneFattura, type: format.Type.DATE});
     var stringDataRegistrazioneFattura = getStringDate(formattedDataRegistrazioneFattura)

     var isTransVATOnPrevMonth = false;
     var haveToRun = true;  // non girare se si è a gennaio
     if(formattedRicezioneSDI) {
         if(formattedDocFornitore.getMonth() == 11 && formattedRicezioneSDI.getMonth() == 0){
             haveToRun = false;
         }
         if(formattedRicezioneSDI.getMonth() == formattedDocFornitore.getMonth()){
             haveToRun = false;
         }
     }

     if(haveToRun) {
         if (formattedRicezioneSDI.getDate() <= 15) {
             var yearDocFornitore = formattedDocFornitore.getFullYear();
             var monthDocFornitore = formattedDocFornitore.getMonth();
             var lastDayOfMonthDocFornitore = getStringDate(new Date(yearDocFornitore, monthDocFornitore + 1, 0));
             if (stringDataRegistrazioneFattura == lastDayOfMonthDocFornitore) {
                 isTransVATOnPrevMonth = true;
             }
         }
     }
     return isTransVATOnPrevMonth;
 };

 function isPreviousYearVat(vatEffectiveDate, tranDate){
     var isPrevYear = false;
     var currentDate =  format.parse({value: tranDate, type: format.Type.DATE});
     var currentDateYear = currentDate.getFullYear();

     var currentVatEffectiveDate =  format.parse({value: vatEffectiveDate, type: format.Type.DATE});
     var currentVatEffectiveDateYear = currentVatEffectiveDate.getFullYear();

     if (currentVatEffectiveDateYear < currentDateYear){
         isPrevYear = true;
     }

     return isPrevYear;
 };


 function getStringDate(date) {
     var year = date.getFullYear();
     var month = (1 + date.getMonth()).toString();
     month = month.length > 1 ? month : '0' + month;
     var day = date.getDate().toString();
     day = day.length > 1 ? day : '0' + day;
     return month + '/' + day + '/' + year;
 }


 return {
     onRequest: run
 };
});