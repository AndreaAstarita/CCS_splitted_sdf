/**
 *@NApiVersion 2.0
 *@NScriptType Suitelet
 */
define(['./IL_esterometro_commons.js', 'N/task'], function (commonsEsterometroLib, taskModule) {

    function onRequest(context) {
        if (context.request.method == 'GET') {
            var regenerateEsterometroId = context.request.parameters.esterometro_id_regenerate;
            log.debug('regenerateEsterometroId', regenerateEsterometroId)
            if (regenerateEsterometroId) {
                commonsEsterometroLib.triggerGeneratorXML(taskModule, regenerateEsterometroId, null);
            }
        }
    }

    return {
        onRequest: onRequest
    }
});