/* eslint-disable no-debugger */
/* eslint-disable max-len */
/* eslint-disable no-unused-vars */
/**
 * @NApiVersion 2.1
 * @NScriptType MapReduceScript
 */
define(['N/file', 'N/https', 'N/sftp', 'N/search', 'N/record', 'N/runtime', 'N/task', 'N/log', 'N/error'],
    /**
     * @param {log} log
     */
    (file, https, sftp, search, record, runtime, task, log, error) => {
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
        var TEMPFOLDER = 191;

        function getSFTPConnection(username, keyId, url, hostKey, hostKeyType, port, directory, timeout) {
            log.debug({
                title: 'username',
                details: username
            });
            log.debug({
                title: 'keyId',
                details: keyId
            });
            log.debug({
                title: 'url',
                details: url
            });
            log.debug({
                title: 'hostKey',
                details: hostKey
            });
            log.debug({
                title: 'hostKeyType',
                details: hostKeyType
            });
            log.debug({
                title: 'port',
                details: port
            });
            log.debug({
                title: 'directory',
                details: directory
            });
            log.debug({
                title: 'timeout',
                details: timeout
            });

            try {
                var preConnectionObj = {};
                preConnectionObj.keyId = keyId;
                preConnectionObj.url = url;
                preConnectionObj.hostKey = hostKey;
                if (username) {
                    preConnectionObj.username = username;
                }
                if (hostKeyType) {
                    preConnectionObj.hostKeyType = hostKeyType;
                }
                if (port) {
                    preConnectionObj.port = Number(port);
                }
                if (directory) {
                    preConnectionObj.directory = directory;
                }
                if (timeout) {
                    preConnectionObj.timeout = Number(timeout);
                }

                var connectionObj = SFTPMODULE.createConnection(preConnectionObj);
                return connectionObj;
            } catch (exception) {
                log.error({
                    title: 'Exception in getSFTPConnection: ',
                    details: exception
                });
            }
        }

        function EuropeoAnglosassone(dataSearch) {
            log.debug('dataSearch: ' + dataSearch);
            var cmdArray = dataSearch.split('/');
            var newDate = String(cmdArray[1] + '/' + cmdArray[0] + '/' + cmdArray[2]);
            log.debug('newDate: ' + newDate);

            return newDate;
        }
        const getInputData = (inputContext) => {
            var searchObj = loadBaseSavedSearch('customsearch_xml_vendor_bill_sftp');
            log.debug('searchObj', searchObj);
            var searchResultCount = searchObj.runPaged().count;
            log.debug('searchObj result count', searchResultCount);
            var results = getAllResults(searchObj, getResultsFromSavedSearch);
            return results;
            // var res = {
            //     internalid: [],
            //     idFile: [],
            //     docNumber: [],
            //     vendorPiva: [],
            //     vendorExtid: [],
            //     invDate: []
            // };
            // // getting files to upload using a saved search:
            // try {
            //     var getFilesSearch = search.load({
            //         id: 'customsearch_xml_vendor_bill_sftp'
            //     });
            //     var getFilesSearchResults = getFilesSearch.run();
            //     getFilesSearchResults.each(function(result) {
            //         res.idFile.push(result.getValue({ name: 'custbody_clu_il_last_etransaction' }));
            //         res.docNumber.push(result.getValue({ name: 'tranid' }));
            //         res.vendorPiva.push(result.getValue({ name: 'vatregnumber' }));
            //         res.vendorExtid.push(result.getValue({ name: 'externalid' }));
            //         res.invDate.push(result.getValue({ name: 'trandate' }));
            //         res.internalid.push(result.getValue({ name: 'internalid' }));
            //         return true;
            //     });
            // } catch (e) {
            //     log.error({
            //         title: 'errore:',
            //         details: e.message
            //     });
            //     res = e;
            // }
            // return search.load({
            //     id: 'customsearch_xml_vendor_bill_sftp'
            // });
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

                log.debug('CREA PARAMETRI CONNESSIONE:');
                HTTPSMODULE = https;
                SFTPMODULE = sftp;
                log.debug('BEGIN');
                var dummyFileId;
                var dummyFile;
                var username;
                var keyId;
                var passwordGuid;
                var url;
                var hostKey;
                var hostKeyType;
                var port;
                var directory;
                var timeout;
                //var sftpInboundFolderId;

                // Get Parameters:
                var scriptObj = runtime.getCurrentScript();
                log.debug('GUID parameter: ' + scriptObj.getParameter({
                    name: 'custscript_keyid_vb'
                }));
                keyId = scriptObj.getParameter({
                    name: 'custscript_keyid_vb'
                });
                log.debug('GUID parameter: ' + scriptObj.getParameter({
                    name: 'custscript_passwordGuid_vb'
                }));
                passwordGuid = scriptObj.getParameter({
                    name: 'custscript_passwordGuid_vb'
                });
                log.debug({
                    title: 'HOSTKEY parameter: ',
                    details: scriptObj.getParameter({
                        name: 'custscript_hostkey_vb'
                    })
                });
                hostKey = scriptObj.getParameter({
                    name: 'custscript_hostkey_vb'
                });
                log.debug({
                    title: 'HOSTKEYTYPE parameter: ',
                    details: scriptObj.getParameter({
                        name: 'custscript_hostkeytype_vb'
                    })
                });
                hostKeyType = scriptObj.getParameter({
                    name: 'custscript_hostkeytype_vb'
                });
                log.debug('USER parameter: ' + scriptObj.getParameter({
                    name: 'custscript_username_vb'
                }));
                username = scriptObj.getParameter({
                    name: 'custscript_username_vb'
                });
                log.debug('URL parameter: ' + scriptObj.getParameter({
                    name: 'custscript_url_vb'
                }));
                url = scriptObj.getParameter({
                    name: 'custscript_url_vb'
                });
                log.debug('PORT parameter: ' + scriptObj.getParameter({
                    name: 'custscript_port_vb'
                }));
                port = scriptObj.getParameter({
                    name: 'custscript_port_vb'
                });
                log.debug('DIRECTORY parameter: ' + scriptObj.getParameter({
                    name: 'custscript_directory_in_vb'
                }));
                directory = scriptObj.getParameter({
                    name: 'custscript_directory_in_vb'
                });
                log.debug('TIMEOUT parameter: ' + scriptObj.getParameter({
                    name: 'custscript_timeout_vb'
                }));
                timeout = scriptObj.getParameter({
                    name: 'custscript_timeout_vb'
                });
                //log.debug('sftp inbound folder id: ' + scriptObj.getParameter({ name: 'custscript_sftpinboundfolderid_vb' }));
                //sftpInboundFolderId = scriptObj.getParameter({ name: 'custscript_sftpinboundfolderid_vb' });

                var sftpConnection = getSFTPConnection(username, keyId, url, hostKey, hostKeyType, port, directory, timeout);
                log.audit({
                    title: 'Connection',
                    details: 'CREATED'
                });

                // Componenti del log:
                var docNum = ArrElement['Document Number'];
                var intId = ArrElement['internalId'];
                log.debug({
                    title: 'docNum',
                    details: docNum
                });

                var idFile = ArrElement.idFile;
                log.audit({
                    title: 'idFile to upload: ',
                    details: idFile
                });
                var fileToUpload = file.load({
                    id: idFile
                });

                log.debug({
                    title: 'fileToUpload: ',
                    details: fileToUpload
                });
                try {
                    // Copy, Rename and Upload files:
                    var copyFile = file.copy({
                        id: parseInt(idFile, 10),
                        folder: TEMPFOLDER,
                        conflictResolution: file.NameConflictResolution.RENAME_TO_UNIQUE
                    });
                } catch (e) {
                    log.debug({
                        title: e.name,
                        details: e.message
                    });
                }
                // Create new file name:
                try {
                    let newFileName = ArrElement.internalId;
                    copyFile.name = newFileName + '.xml';
                    log.debug({
                        title: 'Nuovo nome:',
                        details: copyFile.name
                    });
                    var fileId = copyFile.save();
                    // End copy and Remane
                    log.debug({
                        title: 'id copy file:',
                        details: fileId
                    });
                } catch (e) {
                    log.debug({
                        title: e.name,
                        details: e.message
                    });
                }

                // Load file Renamed:
                var fileToUploadRenamed = file.load({
                    id: fileId
                });
                // Upload File renamed:
                try {
                    sftpConnection.upload({
                        file: fileToUploadRenamed,
                        replaceExisting: true
                    });
                    log.audit({
                        title: 'Document Number UPLOADED:<br>Internal Id UPLOADED:',
                        details: docNum + '<br>' + intId
                    });
                } catch (e) {
                    log.error({
                        title: 'Exception uploading file id: ' + ArrElement,
                        details: e
                    });
                    log.error({
                        title: 'Document Number NOT UPLOADED:<br>Internal Id NOT UPLOADED:',
                        details: docNum + '<br>' + intId
                    });
                }
                //delete file in temp folder after upload
                file.delete({
                    id: fileId
                });
            //} //if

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

        function loadBaseSavedSearch(savedSearchId) {
            log.debug('loadBaseSavedSearch - savedSearchId', savedSearchId);
            var searchLoaded = search.load({
                id: savedSearchId
            });
            return searchLoaded;
        }

        /**
         * @param {object} baseSearch - Object of the Saved Search Loaded
         * @param {function name(el, columnResult, labelColums) {}} getResultsFromSavedSearch - Function to get values of the results elements
         */
        function getAllResults(baseSearch, getResultsFromSavedSearch) {
            var searchResults = [];
            var start = 0;
            var partialResults = null;
            var baseSearchObj = baseSearch.run();
            var labelColums = {};

            function getLabelAndIndexValue(element, index) {
                labelColums[element.label.trim()] = index;
            }
            var columnResult = baseSearchObj.columns;
            columnResult.forEach(getLabelAndIndexValue);
            do {
                partialResults = baseSearchObj.getRange({
                    start: start,
                    end: start + 1000
                });
                if (partialResults) {
                    for (var i in partialResults) {
                        searchResults.push(getResultsFromSavedSearch(partialResults[i], columnResult, labelColums));
                    }
                }
                start += 1000;
            } while (partialResults && partialResults.length >= 1000);
            return searchResults;
        }

        function getResultsFromSavedSearch(el, columnResult, labelColums) {
            var objSS = {};
            var singleColumnKeyArray = Object.keys(labelColums);
            singleColumnKeyArray.forEach(function (singleColumnKey) {
                objSS[singleColumnKey.replace('_TEXT', '')] = singleColumnKey.indexOf('_TEXT') !== -1 ?
                    el.getText(columnResult[labelColums[singleColumnKey]]) :
                    el.getValue(columnResult[labelColums[singleColumnKey]]);
                if (objSS[singleColumnKey.replace('_TEXT', '')] === '- None -') {
                    objSS[singleColumnKey.replace('_TEXT', '')] = '';
                }
            });
            return objSS;
        }

        return {
            getInputData,
            map,
            reduce,
            summarize
        };
    });