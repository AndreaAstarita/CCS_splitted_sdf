/**
 *@NApiVersion 2.0
 *@NScriptType ClientScript
 */
define(['N/currentRecord', 'N/ui/dialog', 'N/ui/message', 'N/url'], function(currentRecordModule, dialog, message, urlModule) {
    var IS_CONFIRMED = false;

    function pageInit(context) {

    }

    function saveRecord(context) {
        if (!IS_CONFIRMED) {
            dialog.confirm({
                title: 'Confirmation!',
                message: '<p>Are you sure you want to proceed?<p>'

            }).then(actionConfirm);
        }
        return IS_CONFIRMED;
    }

    function actionConfirm(result) {
        IS_CONFIRMED = result;
        if (result) {
            document.getElementById('submitter').click();
        }
    }

    function fetchSearchResultClient() {
        var recordForm = currentRecordModule.get();
        var subsidiary = recordForm.getValue({
            fieldId: 'custpage_subsidiary_filter'
        });
        var year = recordForm.getValue({
            fieldId: 'custpage_year_filter'
        });

        if (!subsidiary || !year ) {
            message.create({
                title: "Mandatory Filters:",
                message: "You need to compile all fields: Subsidiary and Year",
                type: message.Type.ERROR,
                duration: 10000
            }).show();
        } else {
            document.location = urlModule.resolveScript({
                scriptId: 'customscript_il_cu_management_pdf',
                deploymentId: 'customdeploy_il_cu_management_pdf',
                params: {
                    subsidiary: subsidiary,
                    year: year,
                }
            });
        }
    }

    return {
        pageInit: pageInit,
        fetchSearchResultClient: fetchSearchResultClient,
        saveRecord: saveRecord
    }
});
