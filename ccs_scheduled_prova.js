/**
 * @NApiVersion 2.0
 * @NScriptType ScheduledScript
 */
define(['N/log'],
    /**
     * @param {log} log
     */
    function(log) {
        /**
         * Defines the Scheduled script trigger point.
         * @param {Object} scriptContext
         * @param {string} scriptContext.type - Script execution context. Use values from the scriptContext.InvocationType enum.
         * @since 2015.2
         */
        function execute(scriptContext) {
            log.debug({
                title: "SCHEDULAZIONE DI PROVA:",
                details: "il processo di schedulazione in RP funziona"
            });
        }

        return {
            execute: execute
        };
    });
