/**
 * @NApiVersion 2.0
 * @NScriptType ScheduledScript
 */
define(['N/log','N/record'],
    /**
     * @param {log} log
     */
    function(log, record) {
        /**
         * Defines the Scheduled script trigger point.
         * @param {Object} scriptContext
         * @param {string} scriptContext.type - Script execution context. Use values from the scriptContext.InvocationType enum.
         * @since 2015.2
         */
        function execute(scriptContext) {
            var REC = record.load({
                type: 'customer',
                id: '',
                isDynamic: false
            });
            REC.setValue({ fieldId: 'externalid', value: 'SAPI1040' });
            REC.save();
        }

        return {
            execute: execute
        };
    });
