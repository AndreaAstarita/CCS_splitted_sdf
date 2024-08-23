
/* eslint-disable no-debugger */
/* eslint-disable max-len */
/* eslint-disable no-unused-vars */
/**
 * @NApiVersion 2.1
 * @NScriptType MapReduceScript
 */
define(['N/file', 'N/https', 'N/sftp', 'N/search', 'N/record', 'N/runtime', 'N/task', 'N/log', 'N/error', './SS_MODULE_V4'],
    /**
     * @param {log} log
     */
    (file, https, sftp, search, record, runtime, task, log, error, SS_MODULE) => {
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
        var HTTPSMODULE;
        var SFTPMODULE;
        var TEMPFOLDER = 5748327;

        function EuropeoAnglosassone(dataSearch) {
            log.debug('dataSearch: ' + dataSearch);
            var cmdArray = dataSearch.split('/');
            var newDate = String(cmdArray[1] + '/' + cmdArray[0] + '/' + cmdArray[2]);
            log.debug('newDate: ' + newDate);

            return newDate;
        }
        const getInputData = (inputContext) => {
            log.debug('getInputData', 'INIZIO');

            try {
                var transactionSearchObj = search.create({
                    type: "transaction",
                    settings: [{ "name": "consolidationtype", "value": "ACCTTYPE" }, { "name": "includeperiodendtransactions", "value": "F" }],
                    filters:
                        [
                            ["type", "anyof", "CustCred", "CustInvc"],
                            "AND",
                            ["mainline", "is", "T"],
                            "AND",
                            ["systemnotes.field", "anyof", "CUSTBODY_CLU_IL_LAST_ETRANSACTION"],
                            "AND",
                            ["custbody_clu_il_is_already_printed", "is", "T"],
                            "AND",
                            ["custbody_clu_il_register", "noneof", "3"],
                            "AND",
                            // elimino la condizione sulle date perchè tanto è una estrazione puntuale
                            // ["systemnotes.date", "within", "01/08/2024 0:00", "06/08/2024 23:59"],
                            // "AND",
                            ["internalid", "anyof",
                                "3200158",
                                "3201533",
                                "3201544",
                                "3201556",
                                "3201667",
                                "3201673",
                                "3201561",
                                "3201545",
                                "3201557",
                                "3201668",
                                "3195382",
                                "3195524",
                                "3195385",
                                "3195530",
                                "3195534",
                                "3195566",
                                "3195866",
                                "3195568",
                                "3195570",
                                "3195872",
                                "3195574",
                                "3195876",
                                "3195878",
                                "3195579",
                                "3195582",
                                "3195584",
                                "3195586",
                                "3195592",
                                "3195594",
                                "3195912",
                                "3195805",
                                "3195811",
                                "3195813",
                                "3195818",
                                "3201529",
                                "3201548",
                                "3201554",
                                "3201560",
                                "3195261",
                                "3195263",
                                "3195265",
                                "3195267",
                                "3195269",
                                "3195361",
                                "3195271",
                                "3195461",
                                "3195363",
                                "3195273",
                                "3195463",
                                "3195275",
                                "3195465",
                                "3195467",
                                "3195469",
                                "3195365",
                                "3195471",
                                "3195367",
                                "3195477",
                                "3195479",
                                "3195277",
                                "3195483",
                                "3195279",
                                "3195491",
                                "3195281",
                                "3195495",
                                "3195369",
                                "3195499",
                                "3195501",
                                "3195283",
                                "3195285",
                                "3195562",
                                "3195371",
                                "3195373",
                                "3195505",
                                "3195375",
                                "3195377",
                                "3195564",
                                "3195507",
                                "3195509",
                                "3195379",
                                "3195511",
                                "3195513",
                                "3195663",
                                "3195515",
                                "3195517",
                                "3195519",
                                "3195521",
                                "3195381",
                                "3195523",
                                "3195527",
                                "3195529",
                                "3195533",
                                "3195537",
                                "3195539",
                                "3195867",
                                "3195571",
                                "3195665",
                                "3195576",
                                "3195578",
                                "3195898",
                                "3195900",
                                "3195902",
                                "3195904",
                                "3195916",
                                "3195815",
                                "3195817",
                                "3201562",
                                "3201549",
                                "3201670"]
                        ],
                    columns:
                        [
                            search.createColumn({ name: "custbody_clu_il_last_etransaction", label: "[IL] Last E-Transaction" }),
                            search.createColumn({ name: "subsidiary", label: "Subsidiary" }),
                            search.createColumn({ name: "trandate", label: "Date" }),
                            search.createColumn({ name: "tranid", label: "Document Number" }),
                            search.createColumn({ name: "internalid", label: "Internal ID" }),
                            search.createColumn({
                                name: "custentity_ccs_export_to_edicom",
                                join: "customer",
                                label: "[CCS] Export to EDICOM"
                            })
                        ]
                });
                // var searchResultCount = transactionSearchObj.runPaged().count;
                var resSS = SS_MODULE.ssResults(transactionSearchObj, [])
            } catch (error) {
                log.error({
                    title: 'errore SS:',
                    details: error
                })
            }


            var numDocs = [];

            // log.debug("transactionSearchObj result count", searchResultCount);
            try {
                var idFiles = [];
                for (var j = 0; j < resSS.length; j++) {
                    // Estraggo tutti gli elementi che hanno come label 'Customer ID'
                    idFiles.push(resSS[j].find(oI => oI['label'] === '[IL] Last E-Transaction'));
                    numDocs.push(resSS[j].find(oI => oI['label'] === 'Document Number').value);
                }
            } catch (e) {
                log.error({
                    title: 'errore estrazione id:',
                    details: e.message
                });
            }
            // Log della SS
            var fileObj = file.create({
                name: 'numdocs.txt',
                fileType: file.Type.PLAINTEXT,
                contents: JSON.stringify(numDocs),
                folder: 189 // Replace with the internal ID of the folder in the File Cabinet
            });

            var fileId = fileObj.save();
            log.debug('File ID:', fileId);

            return idFiles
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

            // invia i file solo se è in ambiente di produzione: una pracauzione per evitare di inviare i file dall'ambiente di SBX
            // if (runtime.accountId == '7058462') {
            var ArrElement = JSON.parse(mapContext.value);
            log.debug({
                title: 'ArrElement: ',
                details: ArrElement
            });

            var valorek = mapContext.key;
            log.debug({
                title: 'valorek: ',
                details: valorek
            });

            //     // Componenti del log:
            //     var docNum = ArrElement.values.tranid;
            //     var intId = ArrElement.values.internalid.value;
            try {
                var idFile = ArrElement.value[0].value;
                log.audit({
                    title: 'idFile to upload: ',
                    details: idFile
                });
            } catch (e) {
                log.error({ title: e.name, details: e.message });
            }
            //     var fileToUpload = file.load(
            //         {
            //             id: idFile
            //         }
            //     );

            //     log.debug({
            //         title: 'fileToUpload: ',
            //         details: fileToUpload
            //     });
            try {
                // Copy, Rename and Upload files:
                var copyFile = file.copy({
                    id: parseInt(idFile, 10),
                    folder: TEMPFOLDER,
                    conflictResolution: file.NameConflictResolution.RENAME_TO_UNIQUE
                });
            } catch (e) {
                log.error({
                    title: e.name,
                    details: e.message
                });
            }
            // Create new file name:
            // try {
            //     let dateArray = ArrElement.values.trandate.split('/');
            //     let newFileName = ArrElement.values.internalid.value
            //         + '_' + ArrElement.values.tranid.replaceAll('/', '-') // we need to remove che backslash in order to send files to remote repository
            //         /* commentato 2022.04.11
            //         + '_' + ArrElement.values['"externalid"']
            //         + '_' + ArrElement.values['"vatregnumber.vendor"']
            //         + '_' + dateArray[2] + dateArray[1]
            //         */
            //         ;

            //     copyFile.name = newFileName + '.xml';
            //     log.debug({
            //         title: 'Nuovo nome:',
            //         details: copyFile.name
            //     });
            try {
                var fileId = copyFile.save();
                // End copy and Remane
                log.debug({
                    title: 'id copy file:',
                    details: fileId
                });
            } catch (e) {
                log.error({
                    title: e.name,
                    details: e.message
                });
            }

            // } catch (e) {
            //     log.debug({
            //         title: e.name,
            //         details: e.message
            //     });
            // }

            //     // Load file Renamed:
            //     var fileToUploadRenamed = file.load(
            //         {
            //             id: fileId
            //         }
            //     );
            //     // Upload File renamed:
            //     try {
            //         sftpConnection.upload({
            //             file: fileToUploadRenamed,
            //             replaceExisting: true
            //         });
            //         log.audit({
            //             title: 'Document Number UPLOADED:<br>Internal Id UPLOADED:',
            //             details: docNum + '<br>' + intId
            //         });
            //     } catch (e) {
            //         log.error({
            //             title: 'Exception uploading file id: ' + ArrElement,
            //             details: e
            //         });
            //         log.error({
            //             title: 'Document Number NOT UPLOADED:<br>Internal Id NOT UPLOADED:',
            //             details: docNum + '<br>' + intId
            //         });
            //     }
            //     //delete file in temp folder after upload
            //     file.delete({
            //         id: fileId
            //     });
            // // }//if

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

        };

        return {
            getInputData,
            map,
            reduce,
            summarize
        };
    });
