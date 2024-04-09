/**
 * @NApiVersion 2.0
 * @NScriptType ScheduledScript
 */
define(['N/log', "N/task"],
    /**
     * @param {log} log
     */
    function (log, task) {
        /**
         * Defines the Scheduled script trigger point.
         * @param {Object} scriptContext
         * @param {string} scriptContext.type - Script execution context. Use values from the scriptContext.InvocationType enum.
         * @since 2015.2
         */
        function execute(scriptContext) {
            var params1 = {
                'custscript_clu_il_transactions_list': ['958023', '958121', '958221'],
                'custscript_clu_il_folderid': 1687941,
                'custscript_il_is_einv_2022': 'F'
            };
            var params2 = {
                'custscript_clu_il_transactions_list': ['958223', '958225', '957413'],
                'custscript_clu_il_folderid': 1687941,
                'custscript_il_is_einv_2022': 'F'
            };
            var mrTask = task.create({
                taskType: task.TaskType.SCHEDULED_SCRIPT,
                scriptId: 'customscript_clu_il_get_bulk_einvoices',
                params: params1,
                deploymentId: 'customdeploy_clu_il_get_bulk_einvoices' // Usa il primo deployment ID
            });
            var mrTask2 = task.create({
                taskType: task.TaskType.SCHEDULED_SCRIPT,
                scriptId: 'customscript_clu_il_get_bulk_einvoices',
                params: params2,
                deploymentId: 'customdeploy_clu_il_get_bulk_einvoices2' // Usa il primo deployment ID
            });
            /*
            var myStatus = task.checkStatus({
                taskId: mrTask
            });
            */
            var asyncTask = task.create({
                taskType: task.TaskType.SEARCH
            });
            var asyncSearchResultFile = 'SuiteScripts/scheduledScriptStatus.txt';
            asyncTask.filePath = asyncSearchResultFile;
            asyncTask.savedSearchId = 'customsearch_il_automatic_gene_einvoic_3';
            // Imposta la dipendenza in entrata tra i compiti di script utilizzando il record di dipendenza
            asyncTask.addInboundDependency(mrTask);

            var asyncTaskId = asyncTask.submit();
            log.debug('Stato di esecuzione dello script:', asyncTaskId);
        }

        return {
            execute: execute
        };
    });
