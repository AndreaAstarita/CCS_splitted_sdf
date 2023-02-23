var HTTPSMODULE;
var SFTPMODULE;
var HOST_KEY_TOOL_URL = 'https://ursuscode.com/tools/sshkeyscan.php?url=';

/**
 *@NApiVersion 2.x
 *@NScriptType ScheduledScript
 */
define(['N/file', 'N/https', 'N/sftp', 'N/search', 'N/record', 'N/task', 'N/email', 'N/runtime', 'N/log', 'N/error'],
    function(file, https, sftp, search, record, task, email, runtime, log, error) {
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
                log.error('Exception in getSFTPConnection ' + exception);
            }
        }
        function execute(context) {
            try {
                if (runtime.accountId == runtime.accountId)
                {

                
                HTTPSMODULE = https;
                SFTPMODULE = sftp;
                log.debug('BEGIN');

                // var sftpCfgFileId = '103175';
                // var sftpInboundFolderId = '21460';
                var dummyFileId;
                var dummyFile;
                /// /
                var username;
                var keyId;
                var passwordGuid;
                var url;
                var hostKey;
                var hostKeyType;
                var port;
                var directory;
                var timeout;
                var netsuiteFolderId;

                // Get Parameters:
                var scriptObj = runtime.getCurrentScript();
                log.debug('GUID parameter: ' + scriptObj.getParameter({ name: 'custscript_keyid' }));
                keyId = scriptObj.getParameter({ name: 'custscript_keyid' });
                log.debug('GUID parameter: ' + scriptObj.getParameter({ name: 'custscript_passwordGuid' }));
                passwordGuid = scriptObj.getParameter({ name: 'custscript_passwordGuid' });
                log.debug({
                    title: 'HOSTKEY parameter: ',
                    details: scriptObj.getParameter({ name: 'custscript_hostkey' })
                });
                hostKey = scriptObj.getParameter({ name: 'custscript_hostkey' });
                log.debug({
                    title: 'HOSTKEYTYPE parameter: ',
                    details: scriptObj.getParameter({ name: 'custscript_hostkeytype' })
                });
                hostKeyType = scriptObj.getParameter({ name: 'custscript_hostkeytype' });
                log.debug('USER parameter: ' + scriptObj.getParameter({ name: 'custscript_username' }));
                username = scriptObj.getParameter({ name: 'custscript_username' });
                log.debug('URL parameter: ' + scriptObj.getParameter({ name: 'custscript_url' }));
                url = scriptObj.getParameter({ name: 'custscript_url' });
                log.debug('PORT parameter: ' + scriptObj.getParameter({ name: 'custscript_port' }));
                port = scriptObj.getParameter({ name: 'custscript_port' });
                log.debug('SFTP DIRECTORY parameter: ' + scriptObj.getParameter({ name: 'custscript_sftp_folder' }));
                directory = scriptObj.getParameter({ name: 'custscript_sftp_folder' });
                log.debug('TIMEOUT parameter: ' + scriptObj.getParameter({ name: 'custscript_timeout' }));
                timeout = scriptObj.getParameter({ name: 'custscript_timeout' });
                log.debug('Netsuite folder id: ' + scriptObj.getParameter({ name: 'custscript_netsuite_folder_id' }));
                netsuiteFolderId = scriptObj.getParameter({ name: 'custscript_netsuite_folder_id' });

                /*
                var fileObj = file.load({
                    id: sftpCfgFileId
                });
                if (fileObj.size < 10485760) {
                    fileObj.getContents();
                }

                var iterator = fileObj.lines.iterator();

                iterator.each(function(line) {
                    var lineValues = line.value.split(':');
                    var propertyName = lineValues[0];
                    var propertyValue = lineValues[1];

                    if (propertyName == 'username') { username = propertyValue; }
                    if (propertyName == 'keyId') { keyId = propertyValue; }
                    if (propertyName == 'url') { url = propertyValue; }
                    if (propertyName == 'hostKey') { hostKey = propertyValue; }
                    if (propertyName == 'hostKeyType') { hostKeyType = propertyValue; }
                    if (propertyName == 'port') { port = propertyValue; }
                    if (propertyName == 'directory_in') { directory = propertyValue; }
                    if (propertyName == 'timeout') { timeout = propertyValue; }
                    if (propertyName == 'sftpInboundFolderId') { sftpInboundFolderId = propertyValue; }
                    // if (propertyName == 'sftpBackupFolderId') { sftpBackupFolderId = propertyValue; }

                    log.debug('property: ' + propertyName + ': ' + propertyValue);
                    return true;
                });
                */

                var sftpConnection = getSFTPConnection(username, keyId, url, hostKey, hostKeyType, port, directory, timeout);
                log.audit({
                    title: 'Connection',
                    details: 'CREATED'
                });

                var fileList = [];
                try {
                    fileList = sftpConnection.list({ path: '/' });
                    log.debug({
                        title: 'List',
                        details: JSON.stringify(fileList)
                    });
                } catch (exc) {
                    log.error({
                        title: 'List',
                        details: exc.message
                    });
                }

                var fileLength = fileList.length;

                log.audit({
                    title: 'Files retrieved',
                    details: 'fileLength: ' + fileLength
                });

                for (var i = 0; i < fileLength; i++) {
                    try {
                        var fileObj = fileList[i];
                        if (fileObj.directory === false) {
                            log.debug({
                                title: 'Download',
                                details: 'Processing file ' + (i + 1) + '/' + fileLength
                            });
                            var downloadedFile = sftpConnection.download({ filename: fileObj.name });
                            // CONVERT FILES IN CSV:
                            downloadedFile.name = fileObj.name + '.csv';
							downloadedFile.encoding = file.Encoding.WINDOWS_1252;

                            downloadedFile.folder = netsuiteFolderId;
                            var fileId = downloadedFile.save();
                            log.debug({
                                title: 'Download',
                                details: 'Downloaded file: ' + fileObj.name
                            });
                            log.debug({
                                title: 'Download',
                                details: 'fileId: ' + fileId
                            });
                            /* li spostiamo, non li cancelliamo più */
                            if (fileId) {
                                try {
                                    sftpConnection.move({
                                        from: '/' + fileObj.name,
                                        to: '/archived/' + fileObj.name
                                    });
                                    log.debug({
                                        title: 'Move',
                                        details: 'Moved file: ' + fileObj.name
                                    });
                                } catch (e) {
                                    log.error({
                                        title: 'Move',
                                        details: e
                                    });
                                }
                            }
                            // Call the script for creating record by using the file's fields:
                            if (fileLength > 1) {
                                log.debug({
                                    title: 'Schedule Scripts',
                                    details: 'Going to schedule Script'
                                });
                                if (scriptObj.getParameter({ name: 'custscript_scriptid' }) !== '') {
                                    var itemTask = task.create({
                                        taskType: task.TaskType.MAP_REDUCE
                                    });

                                    itemTask.scriptId = scriptObj.getParameter({ name: 'custscript_scriptid' });
                                    itemTask.deploymentId = scriptObj.getParameter({ name: 'custscriptdeploymentid' });
                                    var itemTaskId = itemTask.submit();
                                    log.debug({
                                        title: 'Schedule Scripts',
                                        details: 'itemTaskId: ' + itemTaskId
                                    });
                                }
                            }
                            // End of script call
                        }
                    } catch (e) {
                        log.error({
                            title: 'List',
                            details: e.message
                        });
                    }
                }
            }//if
            } catch (exception) {
                log.error({
                    title: 'Exception in download/upload MAIN',
                    details: exception
                });
            }

            log.audit({
                title: 'List',
                details: 'END'
            });
        }

        return {
            execute: execute
        };// return
    });// define e main