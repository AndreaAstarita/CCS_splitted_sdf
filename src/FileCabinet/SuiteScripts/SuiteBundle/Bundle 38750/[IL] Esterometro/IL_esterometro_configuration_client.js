/**
 *@NApiVersion 2.0
 *@NScriptType ClientScript
 */
define(['./IL_esterometro_commons.js', 'N/runtime', 'N/search', 'N/currentRecord'], function (commonsEsterometroLib, runtimeModule, searchModule, currentRecordModule) {

    function saveRecord(context) {
        var configEsterometro;
        var recordForm = currentRecordModule.get();
        var subsidiaryId = recordForm.getValue({
            fieldId: 'custrecord_il_config_estero_subsidiary'
        });
        configEsterometro = commonsEsterometroLib.getConfigurationEsterometroForSubsidiary(subsidiaryId);
        if (configEsterometro) {
            if (+context.currentRecord.id != +configEsterometro.internalid) {
                alert("This subsidiary is already configured");
                return false;
            }
        }
        return true;
    }

    return {
        saveRecord: saveRecord
    }
    
});