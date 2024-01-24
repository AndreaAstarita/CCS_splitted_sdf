/**
 *@NApiVersion 2.0
 *@NScriptType ScheduledScript
 */
 define(['N/record', 'N/search', 'N/task', 'N/runtime','N/utils'], function (record, search, task, runtime,utils) {

    function execute(context) {
        log.debug('START');
        var scriptObj = runtime.getCurrentScript();
        var savedSearchId = scriptObj.getParameter({
            name: 'custscript_il_automatic_gene_einvoic_ss'
        });
        log.debug('einv2022', 'savedSearchId: ' + savedSearchId);
        // AA - QUESTO PARAMETRO DEVE ESSERE FLAGGATO, ALTRIMENTI MI DA UN ERRORE DI "INVALID TYPE": non so per quale motivo!!
        var isEinv2022 = scriptObj.getParameter({
            name: 'custscript_il_is_einvoice_2022'
        }) == true;
        log.debug('einv2022', 'isEinv2022: ' + isEinv2022);
        // Parametro flag che definisce se siamo in ambiente di SBX o in ambiente di RP 
        // (da interfaccia: ENABLE SCRIPT ON SANDBOX AND RELEASE PREVIEW) 
        var runOnSbxAndRp = scriptObj.getParameter({
            name: 'custscript_il_run_sbx_rp'
        });

        var savedSearchResultLimit = +scriptObj.getParameter({
            name: 'custscript_il_automatic_gene_einv_limit'
        }) || 700;
        log.debug('savedSearchResultLimit', 'savedSearchResultLimit: ' + savedSearchResultLimit);

        var isProdEnv = runtime.envType === runtime.EnvType.PRODUCTION;
        log.debug('isProdEnv', isProdEnv);
        log.debug('runOnSbxAndRp', 'runOnSbxAndRp '+  runOnSbxAndRp);
        // Se siamo in produzione oppure ho flaggato il parametro custscript_il_run_sbx_rp, 
        // allora esegui gli script schedulati
        if(isProdEnv || runOnSbxAndRp) {
            var transactions = getTransactionToGenerate(savedSearchId, savedSearchResultLimit);
            log.debug('einv2022', 'transactions: ' + JSON.stringify(transactions));
            log.debug('transactions', transactions);
            var timestamp = new Date();
            var folderId = generateFolderFromPath('IAL - Documents/IAL E-Transactions/[IL] ZIP E-Invoices/' + timestamp);
            log.debug('folderId', folderId);
            try {
                // var scheduledScript = task.create({
                //     taskType: task.TaskType.SCHEDULED_SCRIPT
                // });
                // scheduledScript.scriptId = 'customscript_clu_il_get_bulk_einvoices';
                // scheduledScript.deploymentId = 'customdeploy_clu_il_get_bulk_einvoices';
                // scheduledScript.params = {
                //     'custscript_clu_il_transactions_list': transactions,
                //     'custscript_clu_il_folderid': folderId,
                //     'custscript_il_is_einv_2022': (isEinv2022==true?'T':'F')
                // };
                var params = {
                    'custscript_clu_il_transactions_list': transactions,
                    'custscript_clu_il_folderid': folderId,
                    'custscript_il_is_einv_2022': (isEinv2022==true?'T':'F')
                };
                utils.runMapReduceWithRetry(
                    "customscript_il_automatic_genera_einvoic",
                    params,
                    [
                        "customdeploy_il_automatic_genera_einvoic",
                        "customdeploy_il_automatic_genera_einvoi2"
                    ])
                // var taskId = scheduledScript.submit();
            } catch (error) {
                log.debug('Automatic Einvoice Error', error);
            }
        }else{
            log.debug('Automatic Einvoice Won\'t run becuase env is not enabled', 'Not prod and parameter sbx not enables');
        }
    }


    function loadBaseSavedSearch(savedSearchId) {
        log.debug('loadBaseSavedSearch - savedSearchId', savedSearchId)
        var searchLoaded = search.load({
            id: savedSearchId
        });
        return searchLoaded;
    }

    function getResults(baseSearch, getResultsFromSavedSearch, savedSearchResultLimit) {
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
            if (searchResults && searchResults.length >= savedSearchResultLimit) {
                return false;
            }
            return true;
        });
        return searchResults;
    }


    function getTransactionToGenerate(savedSearchId, savedSearchResultLimit) {
        var searchObj = loadBaseSavedSearch(savedSearchId);
        var getResultsFromSavedSearch = function (el, columnResult, labelColums) {
            return el.getValue(columnResult[labelColums['internalid']]);
        };
        var results = getResults(searchObj, getResultsFromSavedSearch, savedSearchResultLimit);
        log.debug('Result - getAllIdFromSavedSearch', results)
        return results;
    }

    function findFolder(folderName, folderParentName) {
        var customFilters = [];
        customFilters.push(["name", "is", folderName])
        customFilters.push("AND");
        customFilters.push(["parent", "anyof", (folderParentName ? folderParentName : "@NONE@")]);
        var folderSearchObj = search.create({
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
        var folderRecord = record.create({
            type: record.Type.FOLDER,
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

    function generateFolderFromPath(path) {
        var folderHierarchy = path.split("/")
        var parentFolder = null;
        folderHierarchy.forEach(function (element) {
            if (element) {
                var folder = findFolder(element, parentFolder);
                if (!folder) {
                    parentFolder = createFolder(element, parentFolder);
                } else {
                    parentFolder = folder;
                }
            }
        });

        return parentFolder;
    }


    return {
        execute: execute
    }
});