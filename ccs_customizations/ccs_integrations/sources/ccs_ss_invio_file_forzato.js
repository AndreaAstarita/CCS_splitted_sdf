/**
 * @NApiVersion 2.1
 * @NScriptType ScheduledScript
 */
define(['N/file', 'N/log', 'N/sftp', 'N/search'],
    /**
     * @param {log} log
     */
    (file, log, sftp, search) => {
        /**
         * Defines the Scheduled script trigger point.
         * @param {Object} scriptContext
         * @param {string} scriptContext.type - Script execution context. Use values from the scriptContext.InvocationType enum.
         * @since 2015.2
         */

        var TEMPFOLDER = 191;
        var SFTPMODULE = sftp;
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
            }); log.debug({
                title: 'hostKeyType',
                details: hostKeyType
            }); log.debug({
                title: 'port',
                details: port
            }); log.debug({
                title: 'directory',
                details: directory
            }); log.debug({
                title: 'timeout',
                details: timeout
            });

            try {
                var preConnectionObj = {};
                preConnectionObj.keyId = keyId;
                preConnectionObj.url = url;
                preConnectionObj.hostKey = hostKey;
                if (username) { preConnectionObj.username = username; }
                if (hostKeyType) { preConnectionObj.hostKeyType = hostKeyType; }
                if (port) { preConnectionObj.port = Number(port); }
                if (directory) { preConnectionObj.directory = directory; }
                if (timeout) { preConnectionObj.timeout = Number(timeout); }

                var connectionObj = SFTPMODULE.createConnection(preConnectionObj);
                return connectionObj;
            } catch (exception) {
                log.error({
                    title: 'Exception in getSFTPConnection: ',
                    details: exception
                });
            }
        }
        const execute = (scriptContext) => {
            var keyId = 'custkey_ccs_sftp_integration_key';
            var passwordGuid = '';
            var hostKey = 'AAAAB3NzaC1yc2EAAAADAQABAAABgQDH7m50CPWG7pe8I6l6kyA/FMk4Irb2xnNVBfNV9f0FfMuEbqGpkfyXmgHppwD930YwwNXPsXxHjOl+MXhVvwyQ0GHZjNp23GtRdCoVbhZ/PY7pqxLvCxlvXBfKAlz0vurooiHVIERLJ+UrUICOGLcbib0KXdBgct0oQnn6TLkcYdvJAko3QB3u+rKKyS0R0jm+1+7Ddr1EAkl7T19eYZVxVruLJo+FTOyEyKRkZvnrEJ4HWa7+0Y1uxUXgES9VCk0ERLeCUQqvbmDcX4OZey4h7fyZ3NcUzGaJCdFiCYRzO/8hTxDZgchFZPgOqcOAhHMpZRmdVCx2FaS0llWyXXczeFhPAQesWIDgl7oQL5BvfdLSrKNTqUbBtPYMrB2NoQtilLFmsNzh4wqidE1Y8FGfCG/vw5s8tb2ihAjQX9NimhftMLkRVdukK5XVo1P0Org/QuAC7pzs2qeJ0EZlTSJn+pRnxhHpM+auotfBOnbOs7MXiCHSxo00vl+N1pECpgs=';
            var hostKeyType = 'rsa';
            var username = 'netsuite';
            var url = 'vxlpsftp01.costa.it';
            var port = '';
            var directory = '/ftp/netsuite/cextra/commreport';
            var timeout = '20';
            var sftpConnection = getSFTPConnection(username, keyId, url, hostKey, hostKeyType, port, directory, timeout);
            log.audit({
                title: 'Connection',
                details: 'CREATED'
            });

            // Ottenere l'id del file cabinet desiderato
            var folderId = 191; // Sostituisci con l'id del tuo file cabinet

            // Cerca tutti i file nella cartella
            var fileSearch = search.create({
                type: 'file',
                filters: [['folder', 'is', folderId]],
                columns: ['internalid', 'name', 'filetype']
            });

            var searchResults = fileSearch.run().getRange({ start: 0, end: 1000 });
            // Loop attraverso i risultati della ricerca
            for (var i = 0; i < searchResults.length; i++) {
                var fileId = searchResults[i].getValue({ name: 'internalid' });
                var fileName = searchResults[i].getValue({ name: 'name' });
                var fileType = searchResults[i].getValue({ name: 'filetype' });


                // Verifica dell'estensione del file
                if (fileType === 'PDF' || fileType === 'EXCEL' || fileType === 'EXCEL_BUNDLE') {
                    log.debug({
                        title: 'Fileid:<br>Name:<br>Type:',
                        details: fileId + '<br>' + fileName + '<br>' + fileType
                    });
                    // Leggi il contenuto del file
                    var fileObj = file.load({ id: fileId });
                    var fileContent = fileObj.getContents();
                    log.debug({
                        title: 'FileContent:',
                        details: fileContent
                    });

                    // Upload PDF:
                    try {
                        sftpConnection.upload({
                            file: fileObj,
                            replaceExisting: true
                        });
                        log.debug({
                            title: 'FILE INVIATO:',
                            details: fileContent
                        });
                    } catch (e) {
                        log.error({
                            title: 'Exception uploading file id: ' + fileId,
                            details: e
                        });
                    }
                }
            }





        }
        return {
            execute
        };
    });
