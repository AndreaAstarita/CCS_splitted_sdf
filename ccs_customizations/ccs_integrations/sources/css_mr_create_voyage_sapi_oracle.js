/* eslint-disable brace-style */
/* eslint-disable block-scoped-var */
/**
 * @NApiVersion 2.1
 * @NScriptType MapReduceScript
 */
define(['N/currentRecord', 'N/search', 'N/encode', 'N/file', 'N/format', 'N/log', 'N/query', 'N/record', 'N/runtime', 'N/task', 'N/error'],
    /**
* @param{currentRecord} currentRecord
* @param{encode} encode
* @param{file} file
* @param{format} format
* @param{log} log
* @param{query} query
* @param{record} record
* @param{runtime} runtime
* @param{task} task
*/
    (currentRecord, search, encode, file, format, log, query, record, runtime, task, error) => {
        /**
   * Defines the function that is executed at the beginning of the map/reduce process and generates the input data.
   * @param {Object} inputContext
   * @param {boolean} inputContext.isRestarted - Indicates whether the current invocation of this function is the first
   *     invocation (if true, the current invocation is not the first invocation and this function has been restarted)
   * @param {Object} inputContext.ObjectRef - Object that references the input data
   * @typedef {Object} ObjectRef
   * @property {string|number} ObjectRef.id - Internal ID of the record instance that contains the input data
   * @property {string} ObjectRef.type - Type of the record instance that contains the input data
   * @returns {Array|Object|Search|ObjectRef|File|Query} The input data to use in the map/reduce process
   * @since 2015.2
   */

        // DEFINISCO LE VARIABILI GLOBALI:
        var nomeFileCorrente = '';
        // var filePrefix = 'Input_Vendor_';
        var folderToBeProcessed = 194;
        var folderProcessed = 195;
        var folderError = 196;
        // FINE VARIABILI GLOBALI

        function removeElement(stringaSapi, sapiId) {
            // Se è una stringa la splitto e diventa un array, mentre se è già un array lo riassegno alla stesa variabile
            if (typeof (stringaSapi) === 'string') {
                var listaSapi = stringaSapi.split(",");
            } else if (Array.isArray(stringaSapi)) {
                var listaSapi = stringaSapi;
            }
            var index = listaSapi.indexOf(sapiId);
            listaSapi.splice(index, 1);
            log.debug({
                title: 'rimosso elemento:',
                details: sapiId
            })
            // Restituisco il tipo di input che avevo in ingresso
            if (typeof (stringaSapi) === 'string') {
                return listaSapi.join(',');
            } else if (Array.isArray(stringaSapi)) {
                return listaSapi;
            }
        }

        function searchVoyageMulti(name, recordtype) {
            var voyageSearchObj = search.create({
                type: recordtype,
                filters:
                    [
                        ['name', 'is', name]
                    ],
                columns:
                    [
                        search.createColumn({
                            name: 'name',
                            sort: search.Sort.ASC,
                            label: 'Name'
                        }),
                        search.createColumn({ name: 'internalid', label: 'Internal ID' }),
                        search.createColumn({ name: 'externalid', label: 'External ID' })
                    ]
            });
            var res = {
                intId: '',
                extId: ''
            };
            log.debug({
                title: 'voyageSearchObj: ',
                details: voyageSearchObj
            });
            var results = []
            var searchResultCount = voyageSearchObj.runPaged().count;
            log.debug('voyageSearchObj result count', searchResultCount);
            voyageSearchObj.run().each(function (result) {
                res = {};
                res.intId = result.getValue({ name: 'internalid' });
                res.extId = result.getValue({ name: 'externalid' });
                results.push(res);
                // .run().each has a limit of 4,000 results
                return true;
            });
            return results;
        }
        function searchVoyage(name, recordtype) {
            var voyageSearchObj = search.create({
                type: recordtype,
                filters:
                    [
                        ['name', 'is', name]
                    ],
                columns:
                    [
                        search.createColumn({
                            name: 'name',
                            sort: search.Sort.ASC,
                            label: 'Name'
                        }),
                        search.createColumn({ name: 'internalid', label: 'Internal ID' }),
                        search.createColumn({ name: 'externalid', label: 'External ID' })
                    ]
            });
            var res = {
                intId: '',
                extId: ''
            };
            log.debug({
                title: 'voyageSearchObj: ',
                details: voyageSearchObj
            });
            var results = []
            var searchResultCount = voyageSearchObj.runPaged().count;
            log.debug('voyageSearchObj result count', searchResultCount);
            voyageSearchObj.run().each(function (result) {
                res = {};
                res.intId = result.getValue({ name: 'internalid' });
                res.extId = result.getValue({ name: 'externalid' });
                results.push(res);
                // .run().each has a limit of 4,000 results
                return true;
            });
            return results;
        }
        // Funzione che cerca tutti i Voyage oracle e restituisce la lista dei Voyage Sapi associati
        function searchOracleSapi() {
            var searchOS = search.load({ id: "customsearch_oracle_sapi_associazioni" });
            var res = [];
            log.debug({
                title: 'searchOS: ',
                details: searchOS
            });
            var searchResultCount = searchOS.runPaged().count;
            log.debug('searchOS result count', searchResultCount);
            searchOS.run().each(function (result) {
                var elem = {};
                elem.intId = result.getValue({ name: 'internalid' });
                elem.arrSapi = result.getValue({ name: 'cseg_dlt_ccs_voyage_filterby_cseg_dlt_ccs_v_sapi' });
                // .run().each has a limit of 4,000 results
                res.push(elem);
                return true;
            });
            return res;
        }

        // Per cercarei file all'interno di una cartella:
        function searchFile(folder) {
            var fileSearchObj = search.create({
                type: 'file',
                filters: [
                    /*
              ["name", "startswith", filename] ,
                              "AND", */
                    ['folder', 'is', folder]
                ],
                columns: [
                    search.createColumn({
                        name: 'name',
                        sort: search.Sort.ASC
                    }),
                    'folder',
                    'url',
                    'filetype'
                ]
            });

            var searchResult = fileSearchObj.run().getRange(0, 100);
            for (var i = 0; i < searchResult.length; i++) {
                var name = searchResult[i].getValue('name');
                var folder = searchResult[i].getValue('folder');
                var url = searchResult[i].getValue('url');
                var filetype = searchResult[i].getValue('filetype');
            }

            return searchResult;
        }

        const getInputData = (inputContext) => {
            // Leggi_CSV(103051);

            var rec = [];
            var i = 0;

            // DATA ODIERNA:
            var oggi = new Date();
            var dd = String(oggi.getDate()).padStart(2, '0');
            var mm = String(oggi.getMonth() + 1).padStart(2, '0'); // January is 0!
            var yyyy = oggi.getFullYear();

            var data_compress = dd + mm + yyyy;
            // FINE DATA

            // START TRY-CATCH
            try {
                var fileToProcessed = searchFile(folderToBeProcessed);
                log.audit({
                    title: 'fileToProcessed: ',
                    details: fileToProcessed
                });
                // Define global variable:
                nomeFileCorrente = fileToProcessed[0].getValue({ name: 'name' });

                // Load Current File:
                var statementFile = file.load({
                    id: '../NEPTUNE/filesToBeProcessed/' + nomeFileCorrente
                });

                statementFile.encoding = file.Encoding.UTF_8;

                log.debug({
                    title: 'Contents File: ',
                    details: statementFile.getContents()
                });

                var statementSegmentIterator = statementFile.getSegments({ separator: '\n' }).iterator();
                statementSegmentIterator.each(function (segment) {
                    log.debug({
                        title: 'STATEMENT TEXT',
                        // details: segment.value.replace('|', '') // Elimino i separatori
                        details: segment.value
                    });
                    rec[i] = segment.value;
                    i += 1;
                    return true;
                });
            } catch (e) {
                log.debug(e.name);
                var contentsErr = 'Nome File,Descrizione Errore\n' + nomeFileCorrente.split('.')[0] + ',' + e.message + '\n';
                var fileObj = file.create({
                    // To make each file unique and avoid overwriting, append date on the title
                    name: 'ErrorFile - ' + nomeFileCorrente.split('.')[0] + '_' + data_compress,
                    fileType: file.Type.CSV,
                    contents: contentsErr,
                    description: 'File con gli errori di caricamento.',
                    encoding: file.Encoding.UTF8,
                    folder: folderError // ID della folder degli errori (da controllare nel passaggio in produzione)
                });
                // Save the CSV file
                var fileId = fileObj.save();
                log.debug('File ID...', fileId);
            }

            // Get array
            return rec;
        };

        /**
        * Defines the function that is executed when the map entry point is triggered. This entry point is triggered automatically
        * when the associated getInputData stage is complete. This function is applied to each key-value pair in the provided
        * context.
        * @param {Object} mapContext - Data collection containing the key-value pairs to process in the map stage. This parameter
        *     is provided automatically based on the results of the getInputData stage.
        * @param {Iterator} mapContext.errors - Serialized errors that were thrown during previous attempts to execute the map
        *     function on the current key-value pair
        * @param {number} mapContext.executionNo - Number of times the map function has been executed on the current key-value
        *     pair
        * @param {boolean} mapContext.isRestarted - Indicates whether the current invocation of this function is the first
        *     invocation (if true, the current invocation is not the first invocation and this function has been restarted)
        * @param {string} mapContext.key - Key to be processed during the map stage
        * @param {string} mapContext.value - Value to be processed during the map stage
        * @since 2015.2
        */

        const map = (mapContext) => {
            log.debug('SONO NEL MAPPING:');

            var valorek = mapContext.key;
            log.debug({
                title: 'valorek: ',
                details: valorek
            });
            var ArrElement = mapContext.value;
            log.debug({
                title: 'ArrElement: ',
                details: ArrElement
            });

            var ArrCampi = ArrElement.split('|');
            log.debug('Array Splittato');
            log.debug({
                title: 'ArrCampi: ',
                details: ArrCampi
            });
            log.debug({
                title: 'ArrCampi[3]: ',
                details: ArrCampi[3]
            });

            // TRY-CATCH:
            try {
                if (!ArrCampi[3]) {
                    /*
              throw error.create({
                  name: 'EXTERNAL ID IS EMPTY',
                  message: "External ID is a mandatory field. It can't be empty.",
                  notifyOff: true
              });
          */
                    var exceptionErr = "Oracle Voyage Name is a mandatory field. It can't be empty.";
                    throw exceptionErr;
                }

                log.debug({
                    title: 'dopo il throw'
                });
                try {
                    log.debug({
                        title: 'CREO ELEMENTO LISTA SAPI: '
                    });
                    // Create Voyage Sapi:
                    var idVoyageSapi = searchVoyage(ArrCampi[2], 'customrecord_cseg_dlt_ccs_v_sapi');
                    // CREAZIONE RECORD:
                    if (idVoyageSapi.intId === '') {
                        var recVoyageSapi = record.create({
                            type: 'customrecord_cseg_dlt_ccs_v_sapi',
                            isDynamic: true
                        });
                        log.audit('Creo voyage sapi customrecord_cseg_dlt_ccs_v_sapi ' + ArrCampi[2]);
                    }
                    // AGGIORNAMENTO RECORD
                    else {
                        var recVoyageSapi = record.load({
                            type: 'customrecord_cseg_dlt_ccs_v_sapi',
                            id: idVoyageSapi.intId,
                            isDynamic: false
                        });
                        log.audit('Aggiorno voyage sapi customrecord_cseg_dlt_ccs_v_sapi ' + ArrCampi[2]);
                    }
                    // Campo non presente nel tracciato:
                    recVoyageSapi.setValue('name', ArrCampi[2]);
                    recVoyageSapi.setValue('externalid', ArrCampi[2]);
                    // cseg_dlt_ccs_voyage_filterby_cseg_dlt_ccs_v_sapi
                    var recVoyageSapiId = recVoyageSapi.save();
                    log.debug('Record Voyage SAPI creato/aggiornato. ', 'Id: ' + recVoyageSapiId);
                } catch (e) {
                    log.audit({
                        title: 'ERRORE NELLA LISTA SAPI: ',
                        details: e
                    });
                }

                /*
                In questo punto devo controllare l'associazione tra codice SAPI e codice ORACLE.
                Per ogni codice ORACLE ci devono essere N codici SAPI, 
                mentre ciascun codice SAPI deve essere associato univocamente ad un solo codice ORACLE
                */

                var voyageOracleListObj = searchOracleSapi(); // estrazione di tutti i Voyage oracle

                var arrS = [];
                // Verifico l'associazione del codice sapi in un Voyage Oracle:
                for (let index = 0; index < voyageOracleListObj.length; index++) {
                    arrS = voyageOracleListObj[index].arrSapi.split(",");
                    if (arrS.includes(idVoyageSapi.intId)) {
                        var idOracleDup = voyageOracleListObj[index].intId;
                        break;
                    }
                }
                
                // Una volta trovato il record incriminato, lo apro e cancello l'associazione:
                // Solo se esiste già una associazione:
                if (idOracleDup) {
                    log.debug({
                        title: 'Codice Sapi trovato in OracleVoyage ID: ',
                        details: idOracleDup
                    });
                    var recOracleDup = record.load({
                        type: 'customrecord_cseg_dlt_ccs_voyage',
                        id: idOracleDup,
                        isDynamic: false
                    });
                    log.debug({
                        title: 'Codici Sapi presenti: ',
                        details: recOracleDup.getValue({ fieldId: 'cseg_dlt_ccs_voyage_filterby_cseg_dlt_ccs_v_sapi' })
                    });
                    var listaSapi = recOracleDup.getValue({ fieldId: 'cseg_dlt_ccs_voyage_filterby_cseg_dlt_ccs_v_sapi' });
                    // Meglio farlo con una funzione
                    var listaSapiPulita = removeElement(listaSapi,idVoyageSapi.intId);
                    // infine riassegno la variabile al record corrispondente
                    recOracleDup.setValue({ fieldId: 'cseg_dlt_ccs_voyage_filterby_cseg_dlt_ccs_v_sapi', value: listaSapiPulita });
                    recOracleDup.save();

                    // Check sulle associazioni rimosse:
                    log.debug({
                        title: 'Associazione SAPI-ORACLE rimossa: ',
                        details: 'Oracle: '+idOracleDup+'<br>Sapi: '+idVoyageSapi.intId
                    });
                }

                // Assegno il record type customrecord_cseg_dlt_ccs_voyage:
                try {
                    log.debug({
                        title: 'CREO ELEMENTO LISTA ORACLE: '
                    });
                    var idVoyageOracle = searchVoyage(ArrCampi[3], 'customrecord_cseg_dlt_ccs_voyage');
                    // Rilancio la query sulla lista SAPI di riferimento e assegno i valori alla lista Oracle dipendente:
                    let idSapi = searchVoyage(ArrCampi[2], 'customrecord_cseg_dlt_ccs_v_sapi');

                    // CREAZIONE RECORD:
                    if (idVoyageOracle.intId === '') {
                        var recVoyageOracle = record.create({
                            type: 'customrecord_cseg_dlt_ccs_voyage',
                            isDynamic: false
                        });
                        log.audit('Creo voyage oracle customrecord_cseg_dlt_ccs_voyage ' + ArrCampi[3]);
                    }
                    // AGGIORNAMENTO RECORD
                    else {
                        var recVoyageOracle = record.load({
                            type: 'customrecord_cseg_dlt_ccs_voyage',
                            id: idVoyageOracle.intId,
                            isDynamic: false
                        });
                        log.audit('Aggiorno voyage oracle un customrecord_cseg_dlt_ccs_voyage ' + ArrCampi[3]);
                    }

                    // Questo è il punto dove devo effettuare la modifica. 
                    /*
                    Devo verificare su tutti i record Voyage (Oracle) se esiste il Codice Sapi associato.
                    Se esiste lo rimuovo e poi lo assegno al nuovo record
                    */
                    // Campo non presente nel tracciato:
                    recVoyageOracle.setValue('name', ArrCampi[3]);
                    if (!idVoyageOracle) {
                        recVoyageOracle.setValue('cseg_dlt_ccs_voyage_filterby_cseg_dlt_ccs_v_sapi', idSapi.intId);
                    } else {
                        // Update array values for this field:
                        let sapiIdArr = recVoyageOracle.getValue('cseg_dlt_ccs_voyage_filterby_cseg_dlt_ccs_v_sapi');
                        sapiIdArr.push(idSapi.intId);
                        recVoyageOracle.setValue('cseg_dlt_ccs_voyage_filterby_cseg_dlt_ccs_v_sapi', sapiIdArr);
                    }
                    recVoyageOracle.setValue('externalid', ArrCampi[3]); // l'external ID è l'internal ID del record

                    // try {
                    var recVoyageOracleId = recVoyageOracle.save();
                    log.debug('Record Oracle Voyage creato. ', 'Id: ' + recVoyageOracleId);
                } catch (e) {
                    log.audit({
                        title: 'ERRORE NELLA LISTA ORACLE: ',
                        details: e
                    });
                }
            } catch (e) {
                // log.error(e.name);
                log.debug({
                    title: 'error: ',
                    details: e
                });
                if (!e.message) {
                    var error = e;
                    log.error('e.message is undefined. Set error to e');
                } else {
                    var error = e.message;
                    log.error('e.message is defined. Set error to e.message');
                }
            }

            // Passo solo gli errori:
            if (error) {
                log.debug('Sto settando gli errori');
                mapContext.write('Errore:', ArrCampi[2] + ',' + error);
                log.error({
                    title: 'ERROR:',
                    details: error
                });
            }
        };

        /**
        * Defines the function that is executed when the reduce entry point is triggered. This entry point is triggered
        * automatically when the associated map stage is complete. This function is applied to each group in the provided context.
        * @param {Object} reduceContext - Data collection containing the groups to process in the reduce stage. This parameter is
        *     provided automatically based on the results of the map stage.
        * @param {Iterator} reduceContext.errors - Serialized errors that were thrown during previous attempts to execute the
        *     reduce function on the current group
        * @param {number} reduceContext.executionNo - Number of times the reduce function has been executed on the current group
        * @param {boolean} reduceContext.isRestarted - Indicates whether the current invocation of this function is the first
        *     invocation (if true, the current invocation is not the first invocation and this function has been restarted)
        * @param {string} reduceContext.key - Key to be processed during the reduce stage
        * @param {List<String>} reduceContext.values - All values associated with a unique key that was passed to the reduce stage
        *     for processing
        * @since 2015.2
        */
        const reduce = (reduceContext) => {
            log.debug({
                title: 'Sono nel REDUCE:'
            });
            if (reduceContext.values.length > 0) {
                for (var i = 0; i < reduceContext.values.length; i++) {
                    reduceContext.write(reduceContext.key, reduceContext.values[i]);
                }
                log.debug({
                    title: 'reduceContext: ',
                    details: reduceContext
                });
            }
        };

        /**
        * Defines the function that is executed when the summarize entry point is triggered. This entry point is triggered
        * automatically when the associated reduce stage is complete. This function is applied to the entire result set.
        * @param {Object} summaryContext - Statistics about the execution of a map/reduce script
        * @param {number} summaryContext.concurrency - Maximum concurrency number when executing parallel tasks for the map/reduce
        *     script
        * @param {Date} summaryContext.dateCreated - The date and time when the map/reduce script began running
        * @param {boolean} summaryContext.isRestarted - Indicates whether the current invocation of this function is the first
        *     invocation (if true, the current invocation is not the first invocation and this function has been restarted)
        * @param {Iterator} summaryContext.output - Serialized keys and values that were saved as output during the reduce stage
        * @param {number} summaryContext.seconds - Total seconds elapsed when running the map/reduce script
        * @param {number} summaryContext.usage - Total number of governance usage units consumed when running the map/reduce
        *     script
        * @param {number} summaryContext.yields - Total number of yields when running the map/reduce script
        * @param {Object} summaryContext.inputSummary - Statistics about the input stage
        * @param {Object} summaryContext.mapSummary - Statistics about the map stage
        * @param {Object} summaryContext.reduceSummary - Statistics about the reduce stage
        * @since 2015.2
        */
        const summarize = (summaryContext) => {
            // DATA ODIERNA:
            var oggi = new Date();
            var dd = String(oggi.getDate()).padStart(2, '0');
            var mm = String(oggi.getMonth() + 1).padStart(2, '0'); // January is 0!
            var yyyy = oggi.getFullYear();

            var data_oggi = mm + '/' + dd + '/' + yyyy;
            var data_compress = dd + mm + yyyy;
            // FINE DATA

            log.debug({
                title: 'folderToBeProcessed: ',
                details: folderToBeProcessed
            });
            var fileToProcessed = searchFile(folderToBeProcessed);
            // Define global variable:
            nomeFileCorrente = fileToProcessed[0].getValue({ name: 'name' });

            var filename_noext = nomeFileCorrente.split('.')[0];
            var totalRows = 0;
            var contents = 'Name Sapi Voyage,Descrizione Errore\n';
            var fileName = 'Error_' + filename_noext + '_' + data_compress;
            var folderInternalId = folderError;

            // Creazione del Content del file csv:
            summaryContext.output.iterator().each(function (key, value) {
                contents += (value + '\n');
                totalRows++;
                return true;
            });

            // If error Exists:
            if (contents !== 'Name Sapi Voyage,Descrizione Errore\n') {
                var fileObj = file.create({
                    name: fileName,
                    contents: contents,
                    folder: folderInternalId,
                    fileType: 'CSV'
                });
                fileObj.save();
            }

            log.debug('Total rows', totalRows);

            var statementFile = file.load({
                id: '../NEPTUNE/filesToBeProcessed/' + nomeFileCorrente // global variable defined at the beginning
            });
            var fileId = statementFile.save();

            var fileInput = file.copy({
                id: fileId,
                folder: folderProcessed,
                conflictResolution: file.NameConflictResolution.RENAME_TO_UNIQUE
            });

            file.delete({
                id: fileId
            });

            // Search for new files:
            var res = searchFile(folderToBeProcessed);
            log.debug({
                title: 'res searchFile:',
                details: res
            });

            if (res[0]) {
                const mapReduceScriptId = 'customscript_css_mr_create_voyage_sapi';

                var mrTask = task.create({
                    taskType: task.TaskType.MAP_REDUCE,
                    scriptId: mapReduceScriptId,
                    deploymentId: 'customdeploy_css_mr_create_voyage_sapi'
                });

                // Submit the map/reduce task
                var mrTaskId = mrTask.submit();

                log.debug({
                    title: 'mrTaskId: ',
                    details: mrTaskId
                });
            } // IF SU results[0]
            else {
                log.audit('NON HO ALTRI FILE DA ELABORARE. ESCO DAL CICLO DEI TASK');
            }
        };

        return {
            getInputData, map, reduce, summarize
        };
    });
