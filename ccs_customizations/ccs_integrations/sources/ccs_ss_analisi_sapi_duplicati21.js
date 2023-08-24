/**
 * @NApiVersion 2.1
 * @NScriptType ScheduledScript
 */
define(['N/log', './SS_MODULE_V4', 'N/file'],
    /**
     * @param {log} log
     */
    (log, ss_module, file) => {
        /**
         * Defines the Scheduled script trigger point.
         * @param {Object} scriptContext
         * @param {string} scriptContext.type - Script execution context. Use values from the scriptContext.InvocationType enum.
         * @since 2015.2
         */
        var TEMPFOLDER = 191;
        function creaCSV(testata, dati, separatore) {
            var testataCSV = testata.join(separatore) + "\r\n";
            var riga = [];
            var corpo = [];

            for (ii = 0; ii < dati.length; ii++) {
                riga = [];
                for (t = 0; t < testata.length; t++) {
                    // Individuo l'elemento dell'array a partire da un elemento dell'oggeto di cui fa parte
                    var elem = dati[ii].find((i) => i.label === testata[t]);
                    if (elem) {
                        riga.push(elem.value);
                    } else {
                        riga.push("");
                    }
                }
                riga = riga.join(separatore);
                corpo.push(riga);
                // FINE RIGA
            }
            var corpoCSV = corpo.join("\r\n");
            csv = testataCSV + corpoCSV;
            return csv;
        }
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

        function jsonToArray(jData) {
            var data = [];
            for (var key in jData) {
                if (jData.hasOwnProperty(key)) {
                    const values = jData[key].join(",");
                    data.push([key, values]);
                }
            }
            return data;
        }

        const execute = (scriptContext) => {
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
                for (var j = 0; j < sapiValues.length; j++) {
                    if (!oraSapi[sapiValues[j].text]) {
                        oraSapi[sapiValues[j].text] = [];
                        oraSapi[sapiValues[j].text].push(allVoyageOracle[index][0].value);
                    } else {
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
                if (dupSapi[j] in oraSapi) {
                    sapiOraDup[dupSapi[j]] = oraSapi[dupSapi[j]];
                }
            }
            log.debug({
                title: 'sapiOraDup',
                details: sapiOraDup
            });

            var sapiOraDupArr = jsonToArray(sapiOraDup);
            log.debug({
                title: 'sapiOraDupArr',
                details: sapiOraDupArr
            });

            var csvContent = "SAPI;ORACLE\n";
            for (const [key, values] of sapiOraDupArr) {
                let formattedValues = values.includes(",") ? '"' + values + '"' : values;
                formattedValues = '"' + formattedValues + '"';
                csvContent += key + ";" + formattedValues + "\n";
            }
            log.debug({
                title: 'csvContent',
                details: csvContent
            });
            var fileObj = file.create({
                name: 'data.csv',
                fileType: file.Type.CSV,
                contents: csvContent,
                folder: TEMPFOLDER // sostituisci con l'ID della cartella desiderata
            });

            var fileId = fileObj.save();
            log.debug({
                title: 'fileId',
                details: fileId
            });
        };

        return {
            execute
        };
    });
