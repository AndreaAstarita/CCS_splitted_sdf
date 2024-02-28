/* eslint-disable no-use-before-define */
/* eslint-disable no-shadow */
/* eslint-disable no-redeclare */
/* eslint-disable block-scoped-var */
/* eslint-disable no-debugger */
/* eslint-disable max-len */
/* eslint-disable no-unused-vars */
/**
 * @NApiVersion 2.1
 * @NScriptType MapReduceScript
 */
define(['N/file', 'N/https', 'N/sftp', 'N/search', 'N/record', 'N/runtime', 'N/task', 'N/log', 'N/error', 'N/render', 'N/encode'],
    /**
     * @param {log} log
     */
    (file, https, sftp, search, record, runtime, task, log, error, render, encode) => {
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
        var HTTPSMODULE = https;
        var SFTPMODULE = sftp;
        var TEMPFOLDER = 191;

        function xmlCharExeptions(stringToCorrect) {
            var stringCorrect = stringToCorrect.replaceAll('“', '&#34;')
                .replaceAll('&', '&#38;')
                .replaceAll('‘', '&#39;')
                .replaceAll('<', '&#60;')
                .replaceAll('>', '&#62;');
            return stringCorrect;
        }

        function getPdf(bodyFile, nameFile) {
            log.debug({
                title: 'bodyFile:',
                details: bodyFile
            });
            var logoUrl = xmlCharExeptions('https://7058462-sb2.app.netsuite.com/core/media/media.nl?id=1029&c=7058462_SB2&h=Ey6IUd51FOCQLfKYodf4Ef_RytJOGK2op12QutlSB5pXJ_Vc');
            try {
                // build up BFO-compliant XML using well-formed HTML
                var xml = '<?xml version="1.0"?>\n<!DOCTYPE pdf PUBLIC "-//big.faceless.org//report" "report-1.1.dtd">\n';
                xml += '<pdf>\n<body font-size="10" size="Letter-LANDSCAPE">\n<h3>Report di commissioni shorex</h3>'
                    + '<img width="70" height="50" align="right" src="' + logoUrl + '" /><br />\n';
                xml += '<p></p>';
                xml += bodyFile;
                xml += '</body>\n</pdf>';
                /*
                var pdfFile = render.xmlToPdf({
                    xmlString: xml
                });
                */
                var renderer = render.create();
                renderer.templateContent = xml;
                var newfile = renderer.renderAsPdf();
                /*
                log.debug({
                    title: 'newfile:',
                    details: newfile
                });
                */
                newfile.folder = TEMPFOLDER;
                newfile.name = nameFile;

                return newfile;
            } catch (e) {
                log.error({
                    title: 'Error Create PDF: ' + e.name,
                    details: e.message
                });
                return e;
            }
        }
        function getExcel(bodyFile, nameFile) {
            log.debug({
                title: 'bodyFileExcel:',
                details: bodyFile
            });
            try {
                // build up BFO-compliant XML using well-formed HTML
                var xml = '<?xml version ="1.0"?><?mso-application progid="Excel.sheet"?>'
                + '<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" '
                + ' xmlns:o="urn:schemas-microsoft-com:office:office" '
                + ' xmlns:x="urn:schemas-microsoft-com:office:excel" '
                + ' xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet" '
                + ' xmlns:html="http://www.w3.org/TR/REC-html40"> '
                + '<Worksheet ss:Name="Sheet1"><Table>';
                xml += bodyFile;
                xml += '</Table></Worksheet></Workbook>';
                // Convert wuth correct encoding:
                var base64EncodedString = encode.convert({
                    string: xml,
                    inputEncoding: encode.Encoding.UTF_8,
                    outputEncoding: encode.Encoding.BASE_64
                });

                var xlsFile = file.create({
                    name: nameFile.split('.')[0] + '.xls',
                    fileType: file.Type.EXCEL,
                    contents: base64EncodedString
                });
                /*
                log.debug({
                    title: 'xlsFile:',
                    details: xlsFile
                });
                */
                xlsFile.folder = TEMPFOLDER;

                return xlsFile;
            } catch (e) {
                log.error({
                    title: 'Error Create EXCEL: ' + e.name,
                    details: e.message
                });
                return e;
            }
        }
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
        function EuropeoAnglosassone(dataSearch) {
            log.debug('dataSearch: ' + dataSearch);
            var cmdArray = dataSearch.split('/');
            var newDate = String(cmdArray[1] + '/' + cmdArray[0] + '/' + cmdArray[2]);
            log.debug('newDate: ' + newDate);

            return newDate;
        }
        const getInputData = (inputContext) => {
            let headStr = '<tr>'
            + '<td style="border: 0.5px solid;">Num fattura</td>'
            + '<td style="border: 0.5px solid;">Travel Agent (External ID)</td>'
            + '<td style="border: 0.5px solid;">Travel Agent (Name)</td>'
            + '<td style="border: 0.5px solid;">Item</td>'
            + '<td style="border: 0.5px solid;">Booking</td>'
            + '<td style="border: 0.5px solid;">Currency</td>'
            + '<td style="border: 0.5px solid;">Amount(Gross)</td>'
            + '<td style="border: 0.5px solid;">Ship</td>'
            + '<td style="border: 0.5px solid;">P.IVA</td>'
            + '</tr>';
            var bodyStr = '';
            var pdfArr = [];
            var xlsFile = [];
            var reportObjTemp = {
                pdf: '',
                xls: '',
                name: ''
            };
            var reportArr = [];
            var xlsHead = '<Row>'
            + '<Cell><Data ss:Type="String">Num fattura</Data></Cell>'
            + '<Cell><Data ss:Type="String">Travel Agent (External ID)</Data></Cell>'
            + '<Cell><Data ss:Type="String">Travel Agent (Name)</Data></Cell>'
            + '<Cell><Data ss:Type="String">Item</Data></Cell>'
            + '<Cell><Data ss:Type="String">Booking</Data></Cell>'
            + '<Cell><Data ss:Type="String">Currency</Data></Cell>'
            + '<Cell><Data ss:Type="String">Amount(Gross)</Data></Cell>'
            + '<Cell><Data ss:Type="String">Ship</Data></Cell>'
            + '<Cell><Data ss:Type="String">P.IVA</Data></Cell>'
            + '</Row>';
            var xlsBody = '';
            var relatedBillValueTemp = '';
            var relatedBillTextTemp = '';
            var trvelAgentValueTemp = '';
            var agentVatCodeValueTemp = '';
            var dateTemp = '';
            var pdfTemp = '';
            var xlsTemp = '';
            var fileNameTemp = '';
            var index = 1;
            // let index = -1; // in the first iteration index is plus 1
            try {
                var getInvoiceSearch = search.load({
                    id: 'customsearch_ccs_inv_commiss_last_month'
                });
                var searchResultCount = getInvoiceSearch.runPaged().count;
                log.debug({
                    title: 'searchResultCount:',
                    details: searchResultCount
                });
                var getFilesSearchResults = getInvoiceSearch.run();
                // START LOOP SEARCH:
                getFilesSearchResults.each(function(result) {
                    /*
                    log.debug({
                        title: 'Object result:',
                        details: result
                    });
                    */
                    // CHANGE FILE:
                    if (relatedBillValueTemp !== ''
                        && relatedBillValueTemp !== result.getValue({
                            name: 'custcol_ccs_bill_transaction'
                        })
                    ) {
                        // Get FileName:
                        fileNameTemp = relatedBillValueTemp + '_'
                        + ((relatedBillTextTemp) ? ((relatedBillTextTemp.split('#')[1]).replaceAll('/', '-')) : ('')) + '_'
                        + trvelAgentValueTemp + '_'
                        + agentVatCodeValueTemp + '_'
                        + ((dateTemp) ? (dateTemp.split('/')[2] + dateTemp.split('/')[1]) : ('')) + '.pdf';
                        log.debug({
                            title: 'fileNameTemp:',
                            details: fileNameTemp
                        });
                        pdfTemp = '<table style="border: 0.5px solid;">' + headStr + bodyStr + '</table>';
                        // pdfArr.push(getPdf(pdfTemp, fileNameTemp));
                        xlsTemp = xlsHead + xlsBody;
                        reportObjTemp.pdf = pdfTemp;
                        reportObjTemp.xls = xlsTemp;
                        reportObjTemp.name = fileNameTemp;
                        reportArr.push(reportObjTemp);
                        // xlsFile.push(xlsTemp);
                        // Re-inizialise Var:
                        bodyStr = '';
                        xlsBody = '';
                        xlsTemp = '';
                        pdfTemp = '';
                        fileNameTemp = '';
                        reportObjTemp = {}; // WARNING: DON'T REMOVE IT!!!
                    }
                    bodyStr += '<tr style="border: 0.5px solid;">';
                    bodyStr += '<td style="border: 0.5px solid;">' + result.getText({ name: 'custcol_ccs_bill_transaction' }).split('#')[1] + '</td>';
                    bodyStr += '<td style="border: 0.5px solid;">' + result.getValue({
                        name: 'externalid',
                        join: 'CUSTCOL_CCS_ID_TRAVEL_AGENT'
                    }).replace('F', '') + '</td>';
                    // bodyStr += '<td style="border: 0.5px solid;">' + result.getText({ name: 'custcol_ccs_id_travel_agent' }).replaceAll('&', '&#38;') + '</td>';
                    bodyStr += '<td style="border: 0.5px solid;">' + xmlCharExeptions(result.getText({ name: 'custcol_ccs_id_travel_agent' })) + '</td>';
                    bodyStr += '<td style="border: 0.5px solid;">' + result.getText({ name: 'item' }) + '</td>';
                    bodyStr += '<td style="border: 0.5px solid;">' + result.getValue({ name: 'custcol_ccs_booking' }) + '</td>';
                    // bodyStr += '<td>' + result.getValue({ name: 'custcolcustcol_ccs_group_id' }) + '</td>';
                    bodyStr += '<td style="border: 0.5px solid;">' + result.getText({ name: 'currency' }) + '</td>';
                    //bodyStr += '<td style="border: 0.5px solid;">' + result.getValue({ name: 'formulacurrency' }) + '</td>';
					bodyStr += '<td style="border: 0.5px solid;">' + result.getValue({ name: 'custcol_ccs_importo_comm' }) + '</td>';
                    bodyStr += '<td style="border: 0.5px solid;">' + result.getText({ name: 'cseg_dlt_ccs_location' }) + '</td>';
                    bodyStr += '<td style="border: 0.5px solid;">' + result.getValue({
                        name: 'vatregnumber',
                        join: 'CUSTCOL_CCS_ID_TRAVEL_AGENT',
                        label: 'Tax Number'
                    }) + '</td>';

                    bodyStr += '</tr>';

                    xlsBody += '<Row>'
                    + '<Cell><Data ss:Type="String">' + result.getText({ name: 'custcol_ccs_bill_transaction' }).split('#')[1] + '</Data></Cell>'
                    + '<Cell><Data ss:Type="String">' + result.getValue({
                        name: 'externalid',
                        join: 'CUSTCOL_CCS_ID_TRAVEL_AGENT'
                    }).replace('F', '') + '</Data></Cell>'
                    + '<Cell><Data ss:Type="String">' + result.getText({ name: 'custcol_ccs_id_travel_agent' }) + '</Data></Cell>'
                    + '<Cell><Data ss:Type="String">' + result.getText({ name: 'item' }) + '</Data></Cell>'
                    + '<Cell><Data ss:Type="String">' + result.getValue({ name: 'custcol_ccs_booking' }) + '</Data></Cell>'
                    + '<Cell><Data ss:Type="String">' + result.getText({ name: 'currency' }) + '</Data></Cell>'
                    //+ '<Cell><Data ss:Type="String">' + result.getValue({ name: 'formulacurrency' }) + '</Data></Cell>'
					+ '<Cell><Data ss:Type="String">' + result.getValue({ name: 'custcol_ccs_importo_comm' }) + '</Data></Cell>'
                    + '<Cell><Data ss:Type="String">' + result.getText({ name: 'cseg_dlt_ccs_location' }) + '</Data></Cell>'
                    + '<Cell><Data ss:Type="String">' + result.getValue({
                        name: 'vatregnumber',
                        join: 'CUSTCOL_CCS_ID_TRAVEL_AGENT',
                        label: 'Tax Number'
                    }) + '</Data></Cell>'
                    + '</Row>';
                    // ASSIGN TEMPORARY RELATED BILL
                    relatedBillValueTemp = result.getValue({
                        name: 'custcol_ccs_bill_transaction'
                    });
                    relatedBillTextTemp = result.getText({
                        name: 'custcol_ccs_bill_transaction'
                    });
                    trvelAgentValueTemp = result.getValue({
                        name: 'externalid',
                        join: 'CUSTCOL_CCS_ID_TRAVEL_AGENT'
                    }).replace('F', '');
                    agentVatCodeValueTemp = result.getValue({
                        name: 'vatregnumber',
                        join: 'CUSTCOL_CCS_ID_TRAVEL_AGENT'
                    });
                    dateTemp = result.getValue({ name: 'trandate' });
                    
                    log.debug({
                        title: 'bodyStr['+index+']',
                        details: bodyStr
                    });
                    
                    

                    if (index === searchResultCount) {
                        log.debug({
                            title: 'INDEX:',
                            details: index
                        });
                        // Get FileName:
                        fileNameTemp = relatedBillValueTemp + '_'
                        + ((relatedBillTextTemp) ? ((relatedBillTextTemp.split('#')[1]).replaceAll('/', '-')) : ('')) + '_'
                        + trvelAgentValueTemp + '_'
                        + agentVatCodeValueTemp + '_'
                        + ((dateTemp) ? (dateTemp.split('/')[2] + dateTemp.split('/')[1]) : ('')) + '.pdf';
                        log.debug({
                            title: 'fileNameTemp:',
                            details: fileNameTemp
                        });
                        pdfTemp = '<table style="border: 0.5px solid;">' + headStr + bodyStr + '</table>';
                        // pdfArr.push(getPdf(pdfTemp, fileNameTemp));
                        xlsTemp = xlsHead + xlsBody;
                        reportObjTemp.pdf = pdfTemp;
                        reportObjTemp.xls = xlsTemp;
                        reportObjTemp.name = fileNameTemp;
                        reportArr.push(reportObjTemp);

                        log.debug({
                            title: 'LastObj - xls:',
                            details: reportObjTemp.xls
                        });

                        // xlsFile.push(xlsTemp);
                        // Re-inizialise Var:
                        bodyStr = '';
                        xlsBody = '';
                        xlsTemp = '';
                        pdfTemp = '';
                        fileNameTemp = '';
                        reportObjTemp = {}; // WARNING: DON'T REMOVE IT!!!
                    } // END LAST LOOP

                    index += 1;
                    
                    return true;
                });
                // END SEARCH LOOP
                log.debug({
                    title: 'reportArr.length:',
                    details: reportArr.length
                });
                return reportArr;
            } catch (e) {
                log.error({
                    title: 'errore:',
                    details: e.message
                });
                return e;
            }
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
            /*
            log.debug({
                title: 'mapContext.value: ',
                details: mapContext.value
            });
            */

            // Get Connection Parameters:
            var scriptObj = runtime.getCurrentScript();
            var keyId = scriptObj.getParameter({ name: 'custscript_keyid_excelpdf' });
            var passwordGuid = scriptObj.getParameter({ name: 'custscript_passwordGuid_excelpdf' });
            var hostKey = scriptObj.getParameter({ name: 'custscript_hostkey_excelpdf' });
            var hostKeyType = scriptObj.getParameter({ name: 'custscript_hostkeytype_excelpdf' });
            var username = scriptObj.getParameter({ name: 'custscript_username_excelpdf' });
            var url = scriptObj.getParameter({ name: 'custscript_url_excelpdf' });
            var port = scriptObj.getParameter({ name: 'custscript_port_excelpdf' });
            var directory = scriptObj.getParameter({ name: 'custscript_directory_in_excelpdf' });
            var timeout = scriptObj.getParameter({ name: 'custscript_timeout_excelpdf' });

            log.debug('keyId: ',keyId);

            try {
                let report = JSON.parse(mapContext.value);
                let xls = report.xls;
                log.debug({
                    title: 'xls: ',
                    details: report.xls
                });
                let pdf = report.pdf;
                log.debug({
                    title: 'pdf: ',
                    details: report.pdf
                });
                let name = report.name;
                log.debug({
                    title: 'name: ',
                    details: report.name
                });

                let pdfFile = getPdf(pdf, name);
                let excelFile = getExcel(xls, name);

                let idFilePdf = pdfFile.save();
                log.audit({
                    title: 'id file PDF: ',
                    details: idFilePdf
                });
                // Save the file
                let idFileEXCEL = excelFile.save();
                log.audit({
                    title: 'id file EXCEL: ',
                    details: idFileEXCEL
                });

                // CREATE CONNECTION AND SEND FILES:
                /*
                var sftpConnection = getSFTPConnection(username, keyId, url, hostKey, hostKeyType, port, directory, timeout);
                log.audit({
                    title: 'Connection',
                    details: 'CREATED'
                });
                // Upload xls:
                try {
                    sftpConnection.upload({
                        file: excelFile,
                        replaceExisting: true
                    });
                    log.debug({
                        title: 'FILE INVIATO:',
                        details: idFileEXCEL
                    });
                } catch (e) {
                    log.error({
                        title: 'Exception uploading file id: ' + idFileEXCEL,
                        details: e
                    });
                }
                // Upload PDF:
                try {
                    sftpConnection.upload({
                        file: pdfFile,
                        replaceExisting: true
                    });
                    log.debug({
                        title: 'FILE INVIATO:',
                        details: idFilePdf
                    });
                } catch (e) {
                    log.error({
                        title: 'Exception uploading file id: ' + idFilePdf,
                        details: e
                    });
                }
                // DELETE FILES FROM TEMP FOLDER

                file.delete({
                    id: idFileEXCEL
                });
                file.delete({
                    id: idFilePdf
                });
               */
            } catch (e) {
                log.error({
                    title: e.name,
                    details: e.message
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
            /*
            var sftpConnection = getSFTPConnection(username, keyId, url, hostKey, hostKeyType, port, directory, timeout);
            log.debug({
                title: 'Connection',
                details: 'CREATED'
            });
            // Upload File renamed:
            try {
                sftpConnection.upload({
                    file: fileToUploadRenamed,
                    replaceExisting: true
                });
            } catch (e) {
                log.debug({
                    title: 'Exception uploading file id: ' + ArrElement,
                    details: e
                });
            }
             file.delete({
                 id: fileId
             });
            */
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