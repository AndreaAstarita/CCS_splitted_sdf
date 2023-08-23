/**
 * @NApiVersion 2.0
 * @NScriptType ScheduledScript
 */
define(['N/log', './SS_MODULE_V4'],
    /**
     * @param {log} log
     */
    function (log, ss_module) {
        /**
         * Defines the Scheduled script trigger point.
         * @param {Object} scriptContext
         * @param {string} scriptContext.type - Script execution context. Use values from the scriptContext.InvocationType enum.
         * @since 2015.2
         */
        function findDuplicates(arr) {
            var duplicates = [];
            var seen = {};

            for (var i = 0; i < arr.length; i++) {
                if (seen[arr[i].text] === true) {
                    if (duplicates.indexOf(arr[i].text) === -1) {
                        duplicates.push(arr[i].text);
                    }
                } else {
                    seen[arr[i].text] = true;
                }
            };
            log.debug('length dup:', duplicates.length)
            return duplicates;
        }

        function execute(scriptContext) {
            var allVoyageOracle = ss_module.ssResults('customsearch_all_voyage_oracle', []);
            log.debug({
                title: 'allVoyageOracle[0]',
                details: allVoyageOracle[0]
            });
            var sapiTot = [];
            var oraSapi = {};
            for (var index = 0; index < allVoyageOracle.length; index++) {
                sapiTot = sapiTot.concat(allVoyageOracle[index][1].value);
                oraSapi[allVoyageOracle[index][0].value] = allVoyageOracle[index][1].value;
            }
            log.debug({
                title: 'length Sapi:',
                details: sapiTot.length
            });
            log.debug({
                title: 'oraSapi',
                details: oraSapi
            });
            // TRovo i duplicati:
            var dupSapi = findDuplicates(sapiTot);
            log.debug({
                title: 'dupSapi',
                details: dupSapi
            });
        }

        return {
            execute: execute
        };
    });
