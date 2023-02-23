/**
 *@NApiVersion 2.0
 */
define(['N/search', 'N/runtime', 'N/record','N/ui/message'], function (searchModule, runtimeModule, recordModule, message) {


    function loadBaseSavedSearch(searchId) {
        var searchLoaded = searchModule.load({
            id: searchId
        });
        return searchLoaded;
    }

    function get4000Results(baseSearch, getResultsFromSavedSearch) {
        var searchResults = [],
            baseSearchObj = baseSearch.run();

        var labelColums = {};

        function getLabelAndIndexValue(element, index) {
            labelColums[element.label.trim()] = index;
        }
        var columnResult = baseSearchObj.columns
        columnResult.forEach(getLabelAndIndexValue);
        baseSearchObj.each(function (el) {
            searchResults.push(getResultsFromSavedSearch(el, columnResult, labelColums));
            if (searchResults && searchResults.length >= 4000) {
                return false;
            }
            return true;
        });
        return searchResults;
    }

    function getAllResults(baseSearch, getResultsFromSavedSearch) {
        var searchResults = [],
            start = 0,
            partialResults = null;
            baseSearchObj = baseSearch.run();

        var labelColums = {};

        function getLabelAndIndexValue(element, index) {
            labelColums[element.label.trim()] = index;
        }
        var columnResult = baseSearchObj.columns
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

    function getConfigurationEsterometroForSubsidiary(subsidiaryId) {
        var oneWorld = runtimeModule.isFeatureInEffect({
            feature: "SUBSIDIARIES"
        });
        var filters = [
            ["isinactive", "is", "F"]
        ];
        if (oneWorld) {
            filters.push("AND");
            filters.push(["custrecord_il_config_estero_subsidiary", "is", subsidiaryId]);
        }
        var customrecord_il_config_esterometroSearchObj = searchModule.create({
            type: "customrecord_il_config_esterometro",
            filters: filters,
            columns: [
                "internalid",
                "custrecord_il_config_estero_folderid",
                "custrecord_il_config_estero_progres_numb",
                "custrecord_il_config_estero_subsidiary",
                "custrecord_il_config_estero_template_xml",
                "custrecord_il_config_estero_ssearch_xml",
                "custrecord_il_config_estero_semaphore",
                "custrecord_il_config_estero_fiscal_code"
            ]
        });
        var searchResultCount = customrecord_il_config_esterometroSearchObj.runPaged().count;
        log.debug("customrecord_il_config_esterometroSearchObj result count", searchResultCount);
        var configEsterometro = null;
        customrecord_il_config_esterometroSearchObj.run().each(function (result) {
            configEsterometro = {};
            configEsterometro.internalid = result.getValue('internalid');
            configEsterometro.custrecord_il_config_estero_folderid = result.getValue('custrecord_il_config_estero_folderid');
            configEsterometro.custrecord_il_config_estero_progres_numb = result.getValue('custrecord_il_config_estero_progres_numb');
            configEsterometro.custrecord_il_config_estero_subsidiary = result.getValue('custrecord_il_config_estero_subsidiary');
            configEsterometro.custrecord_il_config_estero_template_xml = result.getValue('custrecord_il_config_estero_template_xml');
            configEsterometro.custrecord_il_config_estero_ssearch_xml = result.getValue('custrecord_il_config_estero_ssearch_xml');
            configEsterometro.custrecord_il_config_estero_semaphore = result.getValue('custrecord_il_config_estero_semaphore');
            configEsterometro.custrecord_il_config_estero_fiscal_code = result.getValue('custrecord_il_config_estero_fiscal_code');
            return false;
        });
        return configEsterometro;
    }

    //Passo il modulo task come parametro perche da questo file mi da questo problema: ### Uncaught Error: Load timeout for modules: N/task ###
    function triggerGeneratorXML(taskModule, esterometroId, configEsterometro) {
        try {
            var mrTask = taskModule.create({
                taskType: taskModule.TaskType.MAP_REDUCE
            });
            mrTask.scriptId = 'customscript_il_esterometro_creation_mr';
            //mrTask.deploymentId = 'customdeploy_il_esterometro_creation_mr';
            mrTask.params = {
                custscript_il_esterometro_input: esterometroId
            };
            log.debug({
                title: 'mrTask.params',
                details: mrTask.params
            });
            var taskId =  mrTask.submit();

            if(!configEsterometro || !configEsterometro.internalid){
                var esterometroRecord = recordModule.load({
                    type: 'customrecord_il_esterometro',
                    id: esterometroId
                });
                var subsidiaryId = esterometroRecord.getValue({
                    fieldId: 'custrecord_il_esterometro_subsidiary'
                });
                configEsterometro = getConfigurationEsterometroForSubsidiary(subsidiaryId);
            }
            recordModule.submitFields({
                type: 'customrecord_il_config_esterometro',
                id: configEsterometro.internalid,
                values: {
                    custrecord_il_config_estero_semaphore: taskId
                }
            });
            return taskId;
        } catch (error) {
            recordModule.submitFields({
                type: 'customrecord_il_esterometro',
                id: esterometroId,
                values: {
                    custrecord_il_esterometro_status: 'Error',
                    custrecord_il_esterometro_tech_memo: JSON.stringify(error)
                }
            });
        }
    }

    function getMapReduceStatus(taskModule, taskId) {
        var status =  'COMPLETE';
        log.debug('taskId', taskId);
        if (taskId) {
            status = taskModule.checkStatus({
                taskId: taskId
            }).status;
        }
        return status;
    }

    return {
        loadBaseSavedSearch: loadBaseSavedSearch,
        get4000Results: get4000Results,
        getAllResults: getAllResults,
        getConfigurationEsterometroForSubsidiary: getConfigurationEsterometroForSubsidiary,
        triggerGeneratorXML: triggerGeneratorXML,
        getMapReduceStatus: getMapReduceStatus
    }
});