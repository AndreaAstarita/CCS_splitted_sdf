/**
 * @NApiVersion 2.0
 * @NScriptType ScheduledScript
 */
define(['N/log', './SS_MODULE_V4', 'N/file'],
    /**
     * @param {log} log
     */
    function (log, ss_module, file) {
        /**
         * Defines the Scheduled script trigger point.
         * @param {Object} scriptContext
         * @param {string} scriptContext.type - Script execution context. Use values from the scriptContext.InvocationType enum.
         * @since 2015.2
         */
        var TEMPFOLDER = 191;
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
            var sapiValues = [];
            for (var index = 0; index < allVoyageOracle.length; index++) {
                sapiTot = sapiTot.concat(allVoyageOracle[index][1].value);
                sapiValues = allVoyageOracle[index][1].value;
                for(var j = 0; j < sapiValues.length; j++){
                    if(!oraSapi[sapiValues[j].text]){
                        oraSapi[sapiValues[j].text] = [];
                        oraSapi[sapiValues[j].text].push(allVoyageOracle[index][0].value);
                    }else{
                        oraSapi[sapiValues[j].text].push(allVoyageOracle[index][0].value);
                    }
                    
                }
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
            var sapiOraDup = {};
            for (var j = 0; j < dupSapi.length; j++) {
                if(dupSapi[j] in oraSapi){
                        sapiOraDup[dupSapi[j]] = oraSapi[dupSapi[j]];
                }
            }
            log.debug({
                title: 'sapiOraDup',
                details: sapiOraDup
            });
            
            try{
                var fileCSV = file.create({
                    name: 'duplicatiSapi.txt',
                    fileType: file.Type.PLAINTEXT,
                    contents: sapiOraDup
                });
                fileCSV.folder = TEMPFOLDER;
                // Save the file
                var idFileCSV = fileCSV.save();
                log.debug({
                    title: 'idFileCSV',
                    details: idFileCSV
                });
            }catch(e){
                log.debug({
                    title: 'e.title:<br>e.message:',
                    details: e.title+'<br>'+e.message
                });
            }
        }
        return {
            execute: execute
        };
    });
