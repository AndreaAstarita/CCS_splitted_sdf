/**
 *@NApiVersion 2.0
 *@NScriptType Suitelet
 */
define(["N/log","N/file", "N/error"], function(logModule, fileModule, errorModule) {

    function onRequest(context) {
        
        var response = context.response;
        var responseBody = {};
        responseBody.error;
        try {
            /**
            *   var payload = {
                    customerId: customerId,
                    transactionId:  transaction.transaction.Internalid,
                    transactionType:  transaction.transaction.TipoDocumento,
                    subsidiaryId:  transaction.transaction.subsidiaryId,
                    tranObj: tranObj,
                    enrichJsonTemplateId: enrichJsonTemplateId
                };
             */
            var payload = JSON.parse(context.request.body);
            logModule.debug({
                title: "payload",
                details: payload
            });
            var enrichJsonTemplateId = payload.enrichJsonTemplateId;
            var enrichmentMethod;
    
            var templateObj = fileModule.load({
                id: enrichJsonTemplateId
            });
            var templatePath = templateObj.path
            require([templatePath], function(fx){        
                enrichmentMethod=  fx.enrichJSON; 
            });
    
            var tranObjEnriched = enrichmentMethod(payload);
            responseBody.tranObj = tranObjEnriched;
        } catch (e) {
            logModule.error({title: "Error template ", details: e.toString()});
            responseBody.error =  e;
        }

        response.setHeader({
            name: 'Content-Type',
            value: 'application/json'
        });
        response.write(JSON.stringify(responseBody));
       
    }

    return {
        onRequest: onRequest
    }
});

