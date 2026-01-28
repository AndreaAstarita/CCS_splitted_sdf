/**
 *@NApiVersion 2.0
 *@NScriptType UserEventScript
 */
define(['./IL_esterometro_commons.js', 'N/runtime', 'N/url', 'N/https', 'N/task','N/ui/message'], function (commonsEsterometroLib, runtimeModule, urlModule, httpsModule, taskModule, message) {

    function beforeLoad(context) {
        var esterometroRecord = context.newRecord;
        var esterometroId = context.newRecord.id;
        var status = esterometroRecord.getValue('custrecord_il_esterometro_status');
        if (context.type == context.UserEventType.VIEW) {
            var form = context.form,
                recordId = context.request.parameters.id;
            var subsidiaryId = esterometroRecord.getValue({fieldId:'custrecord_il_esterometro_subsidiary'});
            log.debug('subsidiaryId', subsidiaryId)
            var configEsterometro = commonsEsterometroLib.getConfigurationEsterometroForSubsidiary(subsidiaryId);
            log.debug('configEsterometro', configEsterometro)
            var statusTask = commonsEsterometroLib.getMapReduceStatus(taskModule, configEsterometro.custrecord_il_config_estero_semaphore);
            log.debug('statusTask', statusTask)
            if (statusTask == taskModule.TaskStatus.FAILED || statusTask == taskModule.TaskStatus.COMPLETE) {
                if (status == 'Processed' || status == 'Error') {
                    form.addButton({
                        id: 'custpage_regenerate_esterometro',
                        label: 'Regenerate',
                        functionName: 'regenerateEsterometro(' + recordId + ')'
                    });
                }
            } else {
                form.addPageInitMessage({
                    type: message.Type.INFORMATION,
                    title: "Esterometro in process:",
                    message: "At this moment an esterometer for this subsidiary is proceeding",
                    duration: 10000
                });
            }
            try {
                form.clientScriptModulePath = "/SuiteBundles/Bundle 38750/[IL] Esterometro/IL_esterometro_record_client.js"
            } catch (error) {
                try {    
                    form.clientScriptModulePath = "/SuiteScripts/[IL] Esterometro/IL_esterometro_record_client.js"
                } catch (error) {
                    form.clientScriptModulePath = "/SuiteBundles/Bundle 38749/[IL] Esterometro/IL_esterometro_record_client.js"
                }
            }
        }
    }

    function beforeSubmit(context) {
        log.debug('runtimeModule.executionContext ', runtimeModule.executionContext)
        var esterometroRecord = context.newRecord;
        var esterometroId = context.newRecord.id;
        var status = esterometroRecord.getValue('custrecord_il_esterometro_status');
        if (runtimeModule.executionContext == 'USEREVENT' && status == 'Regenerating') {
            log.debug({
                title: 'mrTask regenerating esterometro',
                details: esterometroId
            });
            var urlRegenerate = getUrlRegenerateEsterometro(esterometroId);
            log.debug({
                title: 'mrTask regenerating esterometro',
                details: urlRegenerate
            });
            sendGetRequest(urlRegenerate);
        }
    }

    function getUrlRegenerateEsterometro(esterometroId) {
        return urlModule.resolveScript({
            scriptId: 'customscript_il_esterometro_regenerat_su',
            deploymentId: 'customdeploy_il_esterometro_regenerat_su',
            params: {
                esterometro_id_regenerate: esterometroId
            },
            returnExternalUrl: true
        });
    }

    function sendGetRequest(url) {
        return httpsModule.get({
            url: url
        });
    }

    return {
        beforeLoad: beforeLoad,
        beforeSubmit: beforeSubmit
    }
});