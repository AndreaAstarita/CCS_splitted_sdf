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

        }

        return {
            execute: execute
        };
    });
