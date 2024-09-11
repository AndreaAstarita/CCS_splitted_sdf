/* eslint-disable brace-style */
/* eslint-disable block-scoped-var */
/**
 * @NApiVersion 2.1
 * @NScriptType MapReduceScript
 */
define(['N/log', 'N/runtime', 'N/record', 'N/search', 'N/format','N/file'],
    /**
     * @param {log} log
     */
    (log, runtime, record, search, format,file) => {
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
        
        var totalRecordsProcessed = [];
        var errorCreaInvoice;

        function creaCSV(testata, dati, separatore) {
            var testataCSV = testata.join(separatore) + "\r\n";
            var riga = [];
            var corpo = [];

            for (var ii = 0; ii < dati.length; ii++) {
                riga = [];
                for (var t = 0; t < testata.length; t++) {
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

        function searchExtTravelAgent(vendor) {
            try {
                var vendorSearchObj = search.create({
                    type: 'vendor',
                    filters:
                        [
                            ['internalid', 'anyof', vendor]
                        ],
                    columns:
                        [
                            search.createColumn({ name: 'externalid', label: 'External ID' })
                        ]
                });
                var extID = '';
                var searchResultCount = vendorSearchObj.runPaged().count;
                log.debug('vendorSearchObj result count', searchResultCount);
                vendorSearchObj.run().each(function (result) {
                    // .run().each has a limit of 4,000 results
                    extID = result.getValue({ name: 'externalid' });
                    log.debug('ExternalId TravelAgent: ', result.getValue({ name: 'externalid' }));
                    return true;
                });
                return extID;
            } catch (e) {
                log.error(e.name);
                return e.name;
            }
        }

        function searchIntCustomer(extid) {
            var extidCorr = extid.split('F')[1];
            try {
                var customerSearchObj = search.create({
                    type: 'customer',
                    filters:
                        [
                            ['externalid', 'anyof', extidCorr]
                        ],
                    columns:
                        [
                            search.createColumn({ name: 'internalid', label: 'Internal ID' })
                        ]
                });
                var intID = '';
                var searchResultCount = customerSearchObj.runPaged().count;
                log.debug('customerSearchObj result count', searchResultCount);
                customerSearchObj.run().each(function (result) {
                    // .run().each has a limit of 4,000 results
                    intID = result.getValue({ name: 'internalid' });
                    return true;
                });
                return intID;
            } catch (e) {
                log.error(e.name);
                return e.name;
            }
        }

        function getSearchVendorBill(internalidSavedSearch) {
            var ordersSearchObj = search.load({
                id: internalidSavedSearch
            });

            var start = 0;
            var partialResults = null;
            var srchResults = ordersSearchObj.run();
            var aResults = [];
            do {
                partialResults = srchResults.getRange({
                    start: start,
                    end: start + 1000
                });
                if (partialResults) {
                    for (var i in partialResults) {
                        var oResult = {};
                        oResult.recIdVendor = partialResults[i].getValue({
                            name: 'internalid'
                        });
                        oResult.recordType = partialResults[i].getValue({
                            name: 'recordtype'
                        });

                        aResults.push(oResult);
                    }
                    start += 1000;
                }
            } while (partialResults && partialResults.length >= 1000 && aResults.length < 10000);

            return aResults;
        }

        // START SCRIPT:
        const getInputData = (inputContext) => {

            log.audit('getInputData', 'MAP REDUCE START');

            var ssVendorBill = runtime.getCurrentScript().getParameter({
                name: 'custscript_list_vendorBill'
            });

            var aVendorBill = getSearchVendorBill(ssVendorBill);
            log.debug({
                title: 'getInputData: aVendorBill: ',
                details: JSON.stringify(aVendorBill)
            });

            log.debug({
                title: 'aVendorBill',
                details: aVendorBill
            });

            return aVendorBill;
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

            var data = JSON.parse(mapContext.value); //read the data
            log.audit({
                title: 'MAP: data:',
                details: data
            });
            var recIdVendor = data.recIdVendor;
            var recordType = data.recordType;
            var recType = '';
            var formId = '';
            var recSource = '';
            if (recordType === 'vendorbill') {
                recSource = record.Type.VENDOR_BILL;
                recType = record.Type.INVOICE;
                formId = '173'; //[CCS] Invoice
            } else if (recordType === 'vendorcredit') {
                recSource = record.Type.VENDOR_CREDIT;
                recType = record.Type.CREDIT_MEMO;
                formId = '174'; //[CCS] Credit Memo
            }
            let scriptObj = runtime.getCurrentScript();
            let paramTAXEU = scriptObj.getParameter({ name: 'custscript_taxcode_eu_mr' });
            let paramTAXNOEU = scriptObj.getParameter({ name: 'custscript_taxcode_noeu_mr' });
            let paramEU = scriptObj.getParameter({ name: 'custscript_eu_code_mr' });
            let paramNOEU = scriptObj.getParameter({ name: 'custscript_noeu_code_mr' });
            // SECTIONAL PARAMETERS:
            let secAutoIN = scriptObj.getParameter({ name: 'custscript_sec_auto_in' });
            let secAutoOUT = scriptObj.getParameter({ name: 'custscript_sec_auto_out' });
            let secManualIN = scriptObj.getParameter({ name: 'custscript_sec_manual_in' });
            let secManualOUT = scriptObj.getParameter({ name: 'custscript_sec_manual_out' });
            let subSecAutoIN = scriptObj.getParameter({ name: 'custscript_subsect_in' });
            let subSecAutoOUT = scriptObj.getParameter({ name: 'custscript_subsect_out' });
            // Register and Sectional params:
            let registerVendorParam = scriptObj.getParameter({ name: 'custscript_ccs_mr_clu_il_register_vend' });
            let registerCustomerParam = scriptObj.getParameter({ name: 'custscript_ccs_mr_clu_il_register_cust' });
            let sectionalParam = scriptObj.getParameter({ name: 'custscript_ccs_mr_clu_il_sectional' });
            let subSectionalParam = scriptObj.getParameter({ name: 'custscript_ccs_mr_clu_il_subsectional' });

            // EXTRACT VENDOR BILL VALUES:
            let vendorBillRecord = record.load({
                type: recSource,
                id: recIdVendor,
                isDynamic: true
            });
            // currentRecord.get();
            let ivaRegister = vendorBillRecord.getValue('custbody_clu_il_register');
            if (ivaRegister === registerVendorParam) {
                log.debug({
                    title: 'RecordType:',
                    details: recordType
                });
                try {
                    // CREATE AUTO-INVOICE:
                    var recInvoiceTot = record.create({
                        type: recType,
                        isDynamic: true
                    });
                    let tDate = vendorBillRecord.getValue('trandate');
                    let internalId = vendorBillRecord.id;
                    let tranid = vendorBillRecord.getValue('tranid');
                    let travelAgent = vendorBillRecord.getValue('entity');

                    log.debug({
                        title: 'travelAgent:',
                        details: travelAgent
                    });

                    // Search for the right client:
                    let extIdVendor = searchExtTravelAgent(travelAgent);
                    log.debug({
                        title: 'extIdVendor:',
                        details: extIdVendor
                    });
                    let customerId = searchIntCustomer(extIdVendor);
                    log.debug({
                        title: 'customerId:',
                        details: customerId
                    });

                    recInvoiceTot.setValue('customform', formId);
                    recInvoiceTot.setValue('entity', customerId);
                    //added 22.07.2022

                    //added 2022.06.27
                    recInvoiceTot.setValue('custbody_clu_il8', '1');
                    //end
                    // recInvoiceTot.setValue('entity', paramCustomer); // estraggo la external id del fornitore ed elimino la f;
                    recInvoiceTot.setValue('memo', vendorBillRecord.getValue('memo'));
                    if (recordType === 'VendorBill') {
                        recInvoiceTot.setValue('custbody_ccs_fattura_riferimento', vendorBillRecord.getValue('custbody_ccs_fattura_riferimento'));
                    }
                    recInvoiceTot.setValue('custbody_ccs_related_selfinvoice', internalId);
                    recInvoiceTot.setValue('trandate', tDate);


                    /*  var testdate = format.parse({
                          value: '15/07/2022',
                          type: format.Type.DATE
                          });
                          recInvoiceTot.setValue('trandate',testdate);*/
                    //recInvoiceTot.setValue('custbody_clu_il_sectional', sectionalParam);
                    recInvoiceTot.setValue('custbody_clu_il_subsectional_dim', subSectionalParam);
                    recInvoiceTot.setValue('custbody_clu_il_register', registerCustomerParam);
                    recInvoiceTot.setValue('custbody_il_vat_forcedocnumber', tranid);

                    // Set Sectional:
                    let sectional = vendorBillRecord.getValue('custbody_clu_il_sectional');
                    log.debug({
                        title: 'sectional:',
                        details: sectional
                    });
                    log.debug({
                        title: 'secAutoIN:',
                        details: secAutoIN
                    });
                    log.debug({
                        title: 'secAutoOUT:',
                        details: secAutoOUT
                    });
                    log.debug({
                        title: 'secManualIN:',
                        details: secManualIN
                    });
                    log.debug({
                        title: 'secManualOUT:',
                        details: secManualOUT
                    });

                    // SET SECTIONAL:
                    if (sectional === secAutoIN) {
                        recInvoiceTot.setValue('custbody_clu_il_subsectional_dim', subSecAutoOUT);
                        recInvoiceTot.setValue('custbody_clu_il_sectional', secAutoOUT);
                    } else if (sectional === secManualIN) {
                        recInvoiceTot.setValue('custbody_clu_il_subsectional_dim', 1);
                        recInvoiceTot.setValue('custbody_clu_il_sectional', secManualOUT);
                    }
                    log.debug({
                        title: 'SEZIONALE ASSEGNATO:',
                        details: recInvoiceTot.getValue('custbody_clu_il_sectional')
                    });
                    log.debug({
                        title: 'SUB SEZIONALE ASSEGNATO:',
                        details: recInvoiceTot.getValue('custbody_clu_il_subsectional_dim')
                    });

                    log.debug({
                        title: 'ho creato i campi testata InvoiceTot'
                    });

                    var numLines = vendorBillRecord.getLineCount({
                        sublistId: 'item'
                    });
                    // loop items:
                    for (let i = 0; i < numLines; i++) {
                        // Create item lines EU:
                        recInvoiceTot.selectNewLine({
                            sublistId: 'item'
                        });
                        log.debug({
                            title: 'ho creato la linea ' + i
                        });

                        let lineAmount = vendorBillRecord.getSublistValue({
                            sublistId: 'item',
                            fieldId: 'amount',
                            line: i
                        });
                        // let lineItemText = vendorBillRecord.getSublistText({ sublistId: 'item', fieldId: 'item', line: i });
                        let lineItem = vendorBillRecord.getSublistValue({ sublistId: 'item', fieldId: 'item', line: i });
                        let lineRate = vendorBillRecord.getSublistValue({ sublistId: 'item', fieldId: 'rate', line: i });
                        // let lineTaxcode = vendorBillRecord.getSublistValue({ sublistId: 'item', fieldId: 'taxcode', line: i });

                        log.debug({
                            title: 'Line Item:',
                            details: lineItem
                        });

                        log.debug({
                            title: 'PARAMETRI ITEM/TAXCODE:',
                            details: 'paramEU: ' + paramEU + ' paramTAXEU: ' + paramTAXEU + ' paramNOEU: ' + paramNOEU + ' paramTAXNOEU: ' + paramTAXNOEU
                        });

                        let taxCode = '';
                        if (lineItem === paramEU) {
                            taxCode = paramTAXEU;
                        } else if (lineItem === paramNOEU) {
                            taxCode = paramTAXNOEU;
                        }

                        log.debug({
                            title: 'taxCode:',
                            details: taxCode
                        });

                        recInvoiceTot.setCurrentSublistValue({
                            sublistId: 'item',
                            fieldId: 'item',
                            value: String(lineItem)
                        });
                        // recInvoiceTot.setCurrentSublistText({ sublistId: 'item', fieldId: 'item', value: lineItemText });
                        recInvoiceTot.setCurrentSublistValue({ sublistId: 'item', fieldId: 'quantity', value: 1 });
                        // recInvoiceTot.setCurrentSublistValue({ sublistId: 'item', fieldId: 'price', value: -1 });
                        recInvoiceTot.setCurrentSublistValue({ sublistId: 'item', fieldId: 'rate', value: lineRate });
                        recInvoiceTot.setCurrentSublistValue({ sublistId: 'item', fieldId: 'amount', value: lineAmount });
                        recInvoiceTot.setCurrentSublistValue({ sublistId: 'item', fieldId: 'taxcode', value: taxCode });

                        recInvoiceTot.commitLine({
                            sublistId: 'item'
                        });
                    } // end loop items

                    // let totEU = vendorBillRecord.getSublistValue({ sublistId: 'item', fieldId: 'amount', line: 0 });
                    // let totNOEU = vendorBillRecord.getSublistValue({ sublistId: 'item', fieldId: 'amount', line: 1 });

                    var recInvoiceTotId = recInvoiceTot.save({
                        ignoreMandatoryFields: true
                    });
                    log.audit({
                        title: 'Customer invoice created with ID: ',
                        details: recInvoiceTotId
                    });
                    errorCreaInvoice = 'No Error';
                } catch (e) {
                    log.error({
                        title: 'errore creazione invoice:',
                        details: e
                    });
                    errorCreaInvoice = e;
                }
                // End Invoice
                try {
                    // Update reference Invoice in Vendor Bill:
                    vendorBillRecord.setValue('custbody_ccs_related_selfinvoice', recInvoiceTotId);
                    let vbId = vendorBillRecord.save();
                    log.debug({
                        title: 'ho aggiornato la Bill:',
                        details: vbId
                    });
                    log.debug({
                        title: 'Errore:',
                        details: errorCreaInvoice
                    });
                    // Report errore da passare al summarize:
                    totalRecordsProcessed.push({
                        errori: errorCreaInvoice,
                        autoInvoiceId: '-' + recInvoiceTotId + '-',
                        campiTestata: [recInvoiceTot.getValue('custbody_clu_il_sectional'), recInvoiceTot.getValue('custbody_clu_il_subsectional_dim')],
                        campiLinea: []
                    });
                    log.debug({
                        title: 'totalRecordsProcessed:',
                        details: totalRecordsProcessed
                    });
                    mapContext.write({
                        key: recIdVendor,
                        value: {
                            errori: errorCreaInvoice,
                            autoInvoiceId: '-' + recInvoiceTotId + '-',
                            campiTestata: [recInvoiceTot.getValue('custbody_clu_il_sectional'), recInvoiceTot.getValue('custbody_clu_il_subsectional_dim')],
                            campiLinea: []
                        }
                    });
                } catch (e) {
                    log.error({
                        title: 'Non riesco ad inserire il riferimento sulla Bill:',
                        details: e
                    });
                    totalRecordsProcessed.push({
                        errori: errorCreaInvoice + ' - ' + e,
                        autoInvoiceId: '-' + recInvoiceTotId + '-',
                        campiTestata: [recInvoiceTot.getValue('custbody_clu_il_sectional'), recInvoiceTot.getValue('custbody_clu_il_subsectional_dim')],
                        campiLinea: []
                    });
                    log.debug({
                        title: 'totalRecordsProcessed:',
                        details: totalRecordsProcessed
                    });
                    mapContext.write({
                        key: recIdVendor,
                        value: {
                            errori: errorCreaInvoice + ' - ' + e,
                            autoInvoiceId: '-' + recInvoiceTotId + '-',
                            campiTestata: [recInvoiceTot.getValue('custbody_clu_il_sectional'), recInvoiceTot.getValue('custbody_clu_il_subsectional_dim')],
                            campiLinea: []
                        }
                    }); //1719544 1720110
                }
            } // END CONDITION IVA REGISTER
            else {
                log.debug({
                    title: 'Il registro iva è diverso da: -Registro IVA Acquisti Commissioni Agenzie di Viaggio 74TER Comma 8-',
                    details: ivaRegister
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
            log.audit({
                title: 'summaryContext.mapSummary',
                details: summaryContext.mapSummary
            });
            const testata = ['Errori', 'ID Autoinvoice', 'Campi Testata', 'Campi Linea'];
            const dati = [];
            // Passaggio diretto:
            summaryContext.output.iterator().each(function (key, element) {
                log.debug({
                    title: 'Logs:',
                    details: element
                });
                var el = JSON.parse(element);
                log.debug({
                    title: 'el.autoInvoiceId:',
                    details: el.autoInvoiceId
                });
                log.debug({
                    title: 'JSON.stringify(el.errori):',
                    details: JSON.stringify(el.errori)
                });
                log.debug({
                    title: 'JSON.stringify(el.campiTestata):',
                    details: JSON.stringify(el.campiTestata)
                });
                log.debug({
                    title: 'JSON.stringify(el.campiLinea):',
                    details: JSON.stringify(el.campiLinea)
                });

                // ATTENZIONE: OGNI ELEMENTO DI DATI DEVE ESSERE UN ARRAY
                dati.push([
                    { label: 'Errori', value: JSON.stringify(el.errori) },
                    { label: 'ID Autoinvoice', value: el.autoInvoiceId },
                    { label: 'Campi Testata', value: JSON.stringify(el.campiTestata) },
                    { label: 'Campi Linea', value: JSON.stringify(el.campiLinea) }
                ]);
                return true;
            });
            log.debug({
                title: 'dati è un array?',
                details: Array.isArray(dati)
            });
            // for (let index = 0; index < totalRecordsProcessed.length; index++) {
            //     const element = totalRecordsProcessed[index];
            //     dati.push(
            //         { label: "Errori", value: element.errori },
            //         { label: "ID Autoinvoice", value: element.autoInvoiceId },
            //         { label: "Campi Testata", value: element.campiTestata },
            //         { label: "Campi Linea", value: element.campiLinea }
            //     );
            // }
            const separatore = ';';
            var reportLogCSV = creaCSV(testata, dati, separatore);
            log.debug({
                title: 'reportLogCSV',
                details: reportLogCSV
            });
            try {
                var csvFile = file.create({
                    name: 'SCRIPT_LOG_ccs_mr_ue_create_autoinv_' + (new Date().toLocaleDateString("en-US")) + '.csv',
                    fileType: file.Type.CSV,
                    contents: reportLogCSV,
                    folder: 5195156
                });
                var fileCsvId = csvFile.save();
                log.debug({
                    title: "File ID CSV:",
                    details: fileCsvId
                });
            } catch (e) {
                log.error({
                    title: e.title,
                    details: e.message
                });
            }
            /*
 
            ESEMPIO DI DATI DI INPUT:
            const testata = ["Nome", "Cognome", "Età"];
            const dati = [
                [
                { label: "Nome", value: "Mario" },
                { label: "Cognome", value: "Rossi" },
                { label: "Età", value: "30" }
                ],
                [
                { label: "Nome", value: "Anna" },
                { label: "Età", value: "25" }
                ]
            ];
            const separatore = ";"; // Puoi impostare il separatore desiderato, come ad esempio ";"
 
            */
        };

        return {
            getInputData,
            map,
            // reduce,
            summarize
        };
    });