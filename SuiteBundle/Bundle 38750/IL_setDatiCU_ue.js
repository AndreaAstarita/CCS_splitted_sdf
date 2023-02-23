/**
 *@NApiVersion 2.0
 *@NScriptType UserEventScript
 */
define(['N/search'], function(searchModule) {

    function beforeLoad(context) {
        
    }

    function beforeSubmit(context) {
        if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.EDIT) {
            var record = context.newRecord;
            var comune = record.getValue({
                fieldId: 'custrecord_il_cu_lr_placeofbirth'
            });
            record.setValue({
                fieldId: 'custrecord_il_cu_provincia_nascita',
                value: comune ? getState(comune) : ""
            });
        }
    }

    function afterSubmit(context) {
        
    }

    function getState(comune){
        var customrecord_clu_fw3SearchObj = searchModule.create({
            type: "customrecord_clu_fw3",
            filters:
            [
               ["name","is",comune]
            ],
            columns:
            [
               "custrecord_clu_fw5" //"Provincia"
            ]
         });
         var provincia = "";
         customrecord_clu_fw3SearchObj.run().each(function(result){
            provincia =  result.getText('custrecord_clu_fw5')
            return false;
         });
        return provincia;
    }

    return {
        beforeLoad: beforeLoad,
        beforeSubmit: beforeSubmit,
        afterSubmit: afterSubmit
    }
});
