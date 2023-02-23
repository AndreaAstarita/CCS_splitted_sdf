/**
 *@NApiVersion 2.0
 *@NScriptType UserEventScript
 */
define(['N/runtime', 'N/ui/serverWidget', 'N/search', 'N/record', 'N/error', 'N/config'], function (runtimeModule, serverWidget, searchModule, recordModule, errorModule, configModule) {

    function beforeLoad(context) {
        var oneWorld = runtimeModule.isFeatureInEffect({
            feature: "SUBSIDIARIES"
        });
        var form = context.form;
        if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.COPY) {
            var customRecord = context.newRecord;
            customRecord.setValue('custrecord_il_config_estero_folderid', "");
            customRecord.setValue('custrecord_il_config_estero_subsidiary', null)
            customRecord.setValue('custrecord_il_config_estero_progres_numb', 0);
            if (!oneWorld) {
                customRecord.setValue('custrecord_il_config_estero_subsidiary', 1);
                var subsidiaryField = form.getField({
                    id: 'custrecord_il_config_estero_subsidiary'
                });
                subsidiaryField.updateDisplayType({
                    displayType: serverWidget.FieldDisplayType.DISABLED
                });
            }
        } else {
            var folderId = form.getField({
                id: 'custrecord_il_config_estero_folderid'
            });
            folderId.updateDisplayType({
                displayType: serverWidget.FieldDisplayType.DISABLED

            });
            var progressiveNumberField = form.getField({
                id: 'custrecord_il_config_estero_progres_numb'
            });
            progressiveNumberField.updateDisplayType({
                displayType: serverWidget.FieldDisplayType.DISABLED
            });
            var subsidiaryField = form.getField({
                id: 'custrecord_il_config_estero_subsidiary'
            });
            subsidiaryField.updateDisplayType({
                displayType: serverWidget.FieldDisplayType.DISABLED
            });
        }
    }

    function beforeSubmit(context) {
        var oneWorld = runtimeModule.isFeatureInEffect({
            feature: "SUBSIDIARIES"
        });
        if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.COPY) {
            var folderNew;
            var record = context.newRecord;

            var folderId = record.getValue({
                fieldId: 'custrecord_il_config_estero_folderid'
            });
            //.getText non funzionava 
            var subsidiaryName;
            if (oneWorld) {
                var subsidiaryId = record.getValue('custrecord_il_config_estero_subsidiary');
                var subsidiaryFields = searchModule.lookupFields({
                    type: searchModule.Type.SUBSIDIARY,
                    id: subsidiaryId,
                    columns: ['name']
                });
                subsidiaryName = subsidiaryId +' - '+ getNameWithoutHierarchy(subsidiaryFields.name);
            } else {
                var configRecObj = configModule.load({
                    type: configModule.Type.COMPANY_INFORMATION
                });
                subsidiaryName = configRecObj.getValue('companyname')
            }
            log.debug('subsidiaryName', subsidiaryName);
            if (!folderId) {
                folderNew = creationFolderConfiguration(subsidiaryName);
                log.debug('created Folder Id', folderNew);
                var subsidiaryName = record.setValue({
                    fieldId: 'custrecord_il_config_estero_folderid',
                    value: folderNew
                });
            }
        }
    }

    function afterSubmit(context) {

    }

    function findFolder(folderName, folderParentName) {
        var customFilters = [];
        customFilters.push(["name", "is", folderName])
        customFilters.push("AND");
        customFilters.push(["parent", "anyof", (folderParentName ? folderParentName : "@NONE@")]);
        var folderSearchObj = searchModule.create({
            type: "folder",
            filters: customFilters,
            columns: ['internalid']
        });
        var searchResultCount = folderSearchObj.runPaged().count;
        var folderId;
        if (searchResultCount >= 1) {
            folderSearchObj.run().each(function (result) {
                folderId = result.getValue({
                    name: 'internalid'
                });
                return false;
            });
        } else {
            return null
        }
        return folderId
    }

    function createFolder(nameFolder, folderParentId) {
        var folderRecord = recordModule.create({
            type: recordModule.Type.FOLDER,
            isDynamic: true
        });
        folderRecord.setValue({
            fieldId: 'name',
            value: nameFolder
        });
        if (folderParentId) {
            folderRecord.setValue({
                fieldId: 'parent',
                value: folderParentId
            });
        }
        var folderId = folderRecord.save({
            enableSourcing: true,
            ignoreMandatoryFields: true
        });
        return folderId;
    }

    function creationFolderConfiguration(subsidiaryName) {
        var ialFolder = findFolder("IAL - Documents");
        var ialEsterometro, ialEsterometroSubsidiary;
        if (!ialFolder) {
            ialFolder = createFolder("IAL - Documents", null);
            ialEsterometro = createFolder("IAL - Esterometro", ialFolder);
            ialEsterometroSubsidiary = createFolder("IAL - Esterometro" + " - " + subsidiaryName, ialEsterometro);
        } else {
            ialEsterometro = findFolder("IAL - Esterometro", "IAL - Documents");
            if (!ialEsterometro) {
                ialEsterometro = createFolder("IAL - Esterometro", ialFolder);
                ialEsterometroSubsidiary = createFolder("IAL - Esterometro" + " - " + subsidiaryName, ialEsterometro);
            } else {
                ialEsterometroSubsidiary = findFolder("IAL - Esterometro" + " - " + subsidiaryName, ialEsterometro);
                if (!ialEsterometroSubsidiary) {
                    ialEsterometroSubsidiary = createFolder("IAL - Esterometro" + " - " + subsidiaryName, ialEsterometro);
                }
            }
        }
        return ialEsterometroSubsidiary;
    }

    function getNameWithoutHierarchy(itemName){
        var itemNameMatched = itemName.match(/: [^:]+$/g)
        var itemNameWithoutHierarchy  = itemNameMatched ? (itemNameMatched[0]).replace(': ', '') : itemName;
        return itemNameWithoutHierarchy;
    }

    return {
        beforeLoad: beforeLoad,
        beforeSubmit: beforeSubmit,
        afterSubmit: afterSubmit
    }
});