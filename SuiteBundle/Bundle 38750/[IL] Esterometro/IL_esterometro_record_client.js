/**
 *@NApiVersion 2.0
 *@NScriptType ClientScript
 */
define(['./IL_esterometro_commons.js','N/ui/dialog', 'N/url', 'N/currentRecord', 'N/format', 'N/ui/message', 'N/record'], function (commonsEsterometroLib, dialog, urlModule, currentRecordModule, formatModule, message, recordModule) {

    var IS_CONFIRMED = false;
    
    function pageInit(context) {

    }

    function regenerateEsterometro(context) {
        var internalId = getParameterFromURL('id')
        console.log('internlaId:  ' + internalId)
        if (!IS_CONFIRMED) {
            dialog.confirm({
                title: 'Confirmation!',
                message: '<p>Are you sure you want to regenerate this Esterometro?<p>'

            }).then(actionConfirm);
        }
        if(IS_CONFIRMED){
            recordModule.submitFields({
                type: 'customrecord_il_esterometro',
                id: internalId,
                values: {
                    custrecord_il_esterometro_status: 'Regenerating'
                }
            });

            document.location = urlModule.resolveRecord({
                recordType: 'customrecord_il_esterometro',
                recordId: internalId,
                isEditMode: false
            });
        }

        return IS_CONFIRMED;
    }

    function actionConfirm(result) {
        IS_CONFIRMED = result;
        if (result) {
            document.getElementById('custpage_regenerate_esterometro').click();
        }
    }

  

    function getParameterFromURL(param) {
        var query = window.location.search.substring(1);
        var vars = query.split("&");
        for (var i = 0; i < vars.length; i++) {
            var pair = vars[i].split("=");
            if (pair[0] == param) {
                return decodeURIComponent(pair[1]);
            }
        }
        return (false);
    }

    return {
        pageInit: pageInit,
        regenerateEsterometro: regenerateEsterometro

    }
});