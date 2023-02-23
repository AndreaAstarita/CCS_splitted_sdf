 /**
  * @NApiVersion 2.0
  * @NScriptType Suitelet
  */
 define(['N/file', 'N/encode', 'N/render', 'N/search', 'N/error'], function (file, encode, render, search, error) {
     function onRequest(context) {
         if (context.request.method == 'GET') {
             log.debug('parameters', context.request.parameters);
             var periodId = context.request.parameters.periodId;
             var subsidiaryId = context.request.parameters.subsidiaryId;
             var subsidiaryInfo = search.lookupFields({
                 type: 'subsidiary',
                 id: subsidiaryId,
                 columns: [
                     'name',
                     'legalname',
                     'custrecord_clu_il21',
                     'custrecord_clu_il22',
                     'custrecord_clu_il_address',
                     'city',
                     'custrecord_clu_il_state',
                     'country',
                     'zip'
                 ]
             });
             var legalname = subsidiaryInfo.legalname;
             var activityCode = subsidiaryInfo.custrecord_clu_il22;
             var fiscalCode = subsidiaryInfo.custrecord_clu_il21;
             var address = subsidiaryInfo.custrecord_clu_il_address + ', ' + subsidiaryInfo.city + ' ' + subsidiaryInfo.zip + ' ' + subsidiaryInfo.custrecord_clu_il_state;
             var solarPeriodInfo = search.lookupFields({
                 type: 'customrecord_clu_il_vat_subsolarperiods',
                 id: periodId,
                 columns: [
                     'custrecord_solper_vatsettlement_data',
                     'custrecord_clu_il_solper_iva_esigibile',
                     'custrecord_clu_il_solper_iva_detratta',
                     'custrecord_clu_il_solper_vatisclosed',
                     'custrecord_clu_il_taxperiodname',
                 ]
             });
             var periodName = solarPeriodInfo.custrecord_clu_il_taxperiodname;
             if(!solarPeriodInfo.custrecord_solper_vatsettlement_data){
                throw  'Lanciare prima la generazione dei PDF del periodo utilizzando il pulsante "Generate VAT Outputs"'
             }
             var vatSettlementData = JSON.parse(solarPeriodInfo.custrecord_solper_vatsettlement_data);
             var lines = [];
             var solarPeriodsAmountsObj = vatSettlementData.solarPeriodsAmountsObj;
             solarPeriodsAmountsObj.forEach(function (element) {
                element["type"] = "Controllate"
                 delete element["custrecord_solper_vatsettlement_data"];
                 lines.push(element);
             });

             var controllerPeriodAmount = {
                 "custrecord_clu_il_vat_subsidiary": "5",
                 "subsidiaryName": subsidiaryInfo.name,
                 "type": "Controllante",
                 "custrecord_clu_il_solper_iva_esigibile": solarPeriodInfo.custrecord_clu_il_solper_iva_esigibile || vatSettlementData.totalDebitVatAmount,
                 "custrecord_clu_il_solper_iva_detratta": solarPeriodInfo.custrecord_clu_il_solper_iva_detratta || vatSettlementData.totalCreditVatAmount,
                 "custrecord_clu_il_solper_vatisclosed": solarPeriodInfo.custrecord_clu_il_solper_vatisclosed,
             }
             controllerPeriodAmount.balance = roundNumber((controllerPeriodAmount.custrecord_clu_il_solper_iva_esigibile || 0) - (controllerPeriodAmount.custrecord_clu_il_solper_iva_detratta || 0))
             lines.push(controllerPeriodAmount);
             log.debug("solarPeriodsAmountsObj", lines);

             var totalBalanceControlledSubsidiaries = 0;
             lines.forEach(function (element) {
                 totalBalanceControlledSubsidiaries = totalBalanceControlledSubsidiaries + +element.balance;
             });
             log.debug("totalBalanceControlledSubsidiaries", totalBalanceControlledSubsidiaries);
             var recordObj = {
                 periodName: periodName,
                 subsidiaryParentName: subsidiaryInfo.name,
                 legalname: legalname,
                 fiscalCode: fiscalCode,
                 activityCode: activityCode,
                 address: address,
                 lines: lines,
                 totalBalanceControlledSubsidiaries: totalBalanceControlledSubsidiaries
             }
             var xmlTemplateFile = file.load('./IL_vat_settlement_templates/IL_vat_settlement_vat_group_excel_template.ftl');
             var renderer = render.create();
             renderer.templateContent = xmlTemplateFile.getContents();
             renderer.addCustomDataSource({
                 alias: 'record',
                 format: render.DataSource.OBJECT,
                 data: recordObj
             });
             var strXmlEncoded = encode.convert({
                 string: renderer.renderAsString(),
                 inputEncoding: encode.Encoding.UTF_8,
                 outputEncoding: encode.Encoding.BASE_64
             });
             var objXlsFile = file.create({
                 name: periodName + ' - Vat Group Summary.xls',
                 fileType: file.Type.EXCEL,
                 contents: strXmlEncoded
             });
             // Optional: you can choose to save it to file cabinet
             // objXlsFile.folder = -14;
             // var intFileId = objXlsFile.save();
             context.response.writeFile({
                 file: objXlsFile,
                 isInline: true
             });
         }
     }

     function roundNumber(number, decimali) {
         decimali = decimali || 2;
         var potenza10 = 1;
         for (var i = 0; i < decimali; i++) {
             potenza10 *= 10;
         }
         var numberShifted = Math.round(number * potenza10);
         return numberShifted / potenza10;
     }


     return {
         onRequest: onRequest
     };

 });