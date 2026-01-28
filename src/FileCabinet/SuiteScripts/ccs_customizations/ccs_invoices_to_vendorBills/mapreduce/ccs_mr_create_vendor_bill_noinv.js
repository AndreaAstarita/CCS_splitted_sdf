/* eslint-disable block-scoped-var */
/* eslint-disable no-unused-vars */
/**
 * @NApiVersion 2.1
 * @NScriptType MapReduceScript
 */
define(['N/currentRecord', 'N/search', 'N/encode', 'N/file', 'N/format', 'N/log', 'N/query', 'N/record', 'N/runtime', 'N/task', 'N/error', './../bundle/SS_MODULE_min'],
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
    (currentRecord, search, encode, file, format, log, query, record, runtime, task, error, SS_MODULE) => {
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
/*
MODIFICHE DA FARE:
        autofatture commissioni manuali -> creare anche fattura cliente speculare

saved search

schedulato

a partire dai risultati della saved search crea una vendor bill
-> autofattura intestata a agenzia viaggi FORNITORE

-----------------------------------------------------------

-> autofattura intestata a agenzia viaggi CLIENTE
    -> creazione della customer invoice

creare uno user event che alla creazione della vendor bill di autofattura generi la relativa customer invoice
questo pezzo va "estratto" dallo script scehdulato attuale

*/

        /*
        Aggiungere correzioni fatture: 
        utilizzare il modulo SS per effettuare una search sulle Invoice originali che poi sono state corrette
        */



        function getAllResults(baseSearch, fxResultMap) {
            let searchResults = [];
            let start = 0;
            let partialResults = null;
            let baseSearchObj = baseSearch.run();
            let labelsMap = {};
            let columns = baseSearchObj.columns;
            columns.forEach((element, index) => {
                labelsMap[element.label.trim()] = index;
            });

            do {
                partialResults = baseSearchObj.getRange({
                    start: start,
                    end: start + 1000
                });
                if (partialResults) {
                    partialResults.forEach((element) => {
                        if (fxResultMap) {
                            searchResults.push(fxResultMap(element, columns, labelsMap));
                        } else {
                            searchResults.push(element);
                        }
                    });
                }
                start += 1000;
            } while (partialResults && partialResults.length >= 1000);

            return searchResults;
        }

        function logErrorsIfNeeded(summaryContext) {
            let errorsArray = [];
            if (summaryContext.inputSummary && summaryContext.inputSummary.error) {
                log.error({
                    title: 'Input stage',
                    details: summaryContext.inputSummary.error
                });
                errorsArray.push(summaryContext.inputSummary.error);
            }

            summaryContext.mapSummary.errors.iterator().each((key, errorObj) => {
                log.error({
                    title: `Map key: ${key}`,
                    details: errorObj
                });
                errorsArray.push(errorObj);
                return true;
            });
            summaryContext.reduceSummary.errors.iterator().each((key, errorObj) => {
                log.error({
                    title: `Reduce key: ${key}`,
                    details: errorObj
                });
                errorsArray.push(errorObj);
                return true;
            });

            return errorsArray;
        }

        function logErrorsIfNeededStages(summaryContext) {
            let errorsInput = [];
            let errorsMap = [];
            let errorsReduce = [];
            let errorsObj = {};
            if (summaryContext.inputSummary && summaryContext.inputSummary.error) {
                log.error({
                    title: 'Input stage',
                    details: summaryContext.inputSummary.error
                });
                errorsInput.push(summaryContext.inputSummary.error);
            }

            summaryContext.mapSummary.errors.iterator().each((key, errorObj) => {
                log.error({
                    title: `Map key: ${key}`,
                    details: errorObj
                });
                errorsMap.push(errorObj);
                return true;
            });
            summaryContext.reduceSummary.errors.iterator().each((key, errorObj) => {
                log.error({
                    title: `Reduce key: ${key}`,
                    details: errorObj
                });
                errorsReduce.push(errorObj);
                return true;
            });

            // Assign array to the object:
            errorsObj.input = errorsInput;
            errorsObj.map = errorsMap;
            errorsObj.reduce = errorsReduce;

            return errorsObj;
        }

        // Get date in Date format (Es: new Date(2022, 10, 4) is 10th Feb 2022 )
        function monthDiff(d1, d2) {
            var months;
            months = (d2.getFullYear() - d1.getFullYear()) * 12;
            months -= d1.getMonth();
            months += d2.getMonth();
            return months <= 0 ? 0 : months;
        }
        // Last day of month:
        function lastDay(y, m) {
            return new Date(y, m + 1, 0).getDate();
        }

        function lastDayOfMonth(referenceDate) {
            // divide Data:
            let dd = referenceDate.split('/')[0];
            let mm = referenceDate.split('/')[1]; // January is 0!
            let yyyy = referenceDate.split('/')[2];
            log.debug({
                title: 'ho scomposto la data:',
                details: dd + '-' + mm + '-' + yyyy
            });
            let lastDayVar = new Date(yyyy, mm, 0).getDate();
            let dateLastDay = new Date(yyyy, mm - 1, lastDayVar);
            log.debug({
                title: 'dateLastDay:',
                details: dateLastDay
            });
            return dateLastDay;
        }

        function searchID(lineUniqueId, recordType) {
            try {
                var internalIdSearchObj = search.create({
                    type: recordType,
                    filters:
                        [
                            ['type', 'anyof', 'CustInvc'],
                            'AND',
                            ['lineuniquekey', 'equalto', lineUniqueId]
                        ],
                    columns:
                        [
                            search.createColumn({ name: 'internalid', label: 'Internal ID' })
                        ]
                });
                // Quest a linea di comando richiede il permesso del ruolo al record Find Transaction nella subtab Transaction
                var searchResultCount = internalIdSearchObj.runPaged().count;
                log.debug('internalIdSearchObj result count', searchResultCount);
                var intID = '';
                internalIdSearchObj.run().each(function (result) {
                    // .run().each has a limit of 4,000 results
                    intID = result.getValue({ name: 'internalid' });
                    log.debug('internal ID Invoice:\n LineUniqueKey: ', result.getValue({ name: 'internalid' }) + ' \n ' + lineUniqueId);
                    return true;
                });
                return intID;
            } catch (e) {
                log.error(e.name);
                return e.name;
            }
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

        const getInputData = (inputContext) => {
            // let resultArr = [];
            let mySearch;
            let scriptObj = runtime.getCurrentScript();
            let savedSearch = scriptObj.getParameter({ name: 'custscript_savedsearch_inv' });
            log.debug('Script parameter: ' + scriptObj.getParameter({ name: 'custscript_savedsearch_inv' }));

            let searchLoaded = search.load({
                id: savedSearch
            });

            log.debug({
                title: 'Result Saved Search: ',
                details: savedSearch
            });
            // fxResultMap(element, columns, labelsMap)
            // getAllResults(baseSearch, fxResultMap)
            let resultsArray = getAllResults(searchLoaded, (el) => {
                let obj = {
                    id: (el.getValue('internalId')),
                    lineuniquekey: (el.getValue('lineuniquekey')),
                    line: (el.getValue('line')),
                    tranid: (el.getValue('tranid')),
                    mainname: (el.getValue('mainname')),
                    item: (el.getValue('item')),
                    custcol_ccs_id_travel_agent: (el.getValue('custcol_ccs_id_travel_agent')),
                    custcol_ccs_data_commissioni: (el.getValue('custcol_ccs_data_commissioni')),
                    custcol_ccs_importo_comm: (el.getValue('custcol_ccs_importo_comm')),
                    // CUSTCOL_CCS_ID_TRAVEL_AGENT_externalid: (el.getValue('externalid'))
                    CUSTCOL_CCS_ID_TRAVEL_AGENT_externalid: (el.getValue({ name: 'externalid', join: 'CUSTCOL_CCS_ID_TRAVEL_AGENT' })),
                    custbody_invoice_correzione: (el.getValue('custbody_invoice_correzione')),
                    custcol_ccs_booking: (el.getValue('custcol_ccs_booking')),
                    customerId: (el.getValue({
                        name: "internalid",
                        join: "customer",
                        label: "Internal ID"
                    })),
                };
                return obj;
            });

            log.debug({
                title: 'result getAllResults: ',
                details: resultsArray
            });

            mySearch = search.load({
                // id: 'customsearch_ccs_data_bill_to_generate' // CORRECT
                // id: 'customsearch_bill_to_generate'
                id: savedSearch
            });
            // Serve solo per verificare la saved Search:
            var searchResultCount = mySearch.runPaged().count;
            log.debug('Search Invoice result count', searchResultCount);
            mySearch.run().each(function (result) {
                log.debug({
                    title: 'result: ',
                    details: result
                });
            });

            // return mySearch;
            return resultsArray;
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
        function map(mapContext) {
            log.debug({
                title: 'Sono nel Mapping'
            });
            log.debug({
                title: 'mapContext: ',
                details: mapContext
            });

            var searchResult = JSON.parse(mapContext.value);
            log.debug({
                title: 'searchResult: ',
                details: searchResult
            });
            log.debug({
                title: 'item: ',
                details: searchResult.item
            });
            var travelAgent = searchResult.custcol_ccs_id_travel_agent;
            log.debug({
                title: 'travelAgent: ',
                details: travelAgent
            });
            mapContext.write({
                key: travelAgent,
                value: searchResult
            });
        }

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
                title: 'Sono nel REduce'
            });
            var travelAgent = reduceContext.key;

            log.debug({
                title: 'travelAgent',
                details: travelAgent
            });
            // var invoice = reduceContext.values;
            var totAmountEU = 0;
            var totAmountNOEU = 0;
            var lineuniquekeyArr = [];
            // var lineIdArr = [];
            var internalIdArr = [];

            // Extract EU, NOEU parameters:
            let scriptObj = runtime.getCurrentScript();
            log.debug('EU parameter: ' + scriptObj.getParameter({ name: 'custscript_eu_item_vb' }));
            let paramEU = scriptObj.getParameter({ name: 'custscript_eu_item_vb' });

            log.debug('NOEU parameter: ' + scriptObj.getParameter({ name: 'custscript_noeu_item_vb' }));
            let paramNOEU = scriptObj.getParameter({ name: 'custscript_noeu_item_vb' });

            // REGISTER PARAMETERS:
            var registerParam = scriptObj.getParameter({ name: 'custscript_ccs_mr_vb_clu_il_register' });
            log.debug('Script registerParamr: ' + scriptObj.getParameter({ name: 'custscript_ccs_mr_vb_clu_il_register' }));
            var sectionalParam = scriptObj.getParameter({ name: 'custscript_ccs_mr_vb_clu_il_sectional' });
            log.debug('Script sectionalParam: ' + scriptObj.getParameter({ name: 'custscript_ccs_mr_vb_clu_il_sectional' }));
            var subSectionalParam = scriptObj.getParameter({ name: 'custscript_ccs_mr_vb_clu_il_subsectional' });
            log.debug('Script subSectionalParam: ' + scriptObj.getParameter({ name: 'custscript_ccs_mr_vb_clu_il_subsectional' }));

            var ssCorrezioni = scriptObj.getParameter({ name: 'custscript_ss_correzioni' });
            log.debug('Script ssCorrezioni: ', + scriptObj.getParameter({ name: 'custscript_ss_correzioni' }));

            log.debug({
                title: 'reduceContext.values Pre-ordinamento:',
                details: reduceContext.values
            });

            // Lancio la SS delle correzioni: la lancio una volta sola per fare il confronto con ciascun record della SS originale, invece di lanciarla N volte perchè potrei avere errori di time excedeed
            var originalInvoice = SS_MODULE.ssResults(ssCorrezioni, []);

            log.debug({
                title: 'originalInvoice: primo risultato',
                details: originalInvoice[0]
            });


            // Each array is a travel Agent: l'attributo 'values' raggruppa i risultati per keys. 
            // Le stesse chiavi che vengono passate dal Mapping. Per questo abbiamo bisogno del passaggio di mapping. 
            // Per raggruppare i risultati della SS e poterli usare in questo modo.
            if (reduceContext.values.length > 0) {
                // Sort JSON by id:
                reduceContext.values.sort(function (a, b) {
                    return a.id - b.id;
                });

                log.debug({
                    title: 'reduceContext.values Post-ordinamento:',
                    details: reduceContext.values
                });

                for (var i = 0; i < reduceContext.values.length; i++) {
                    /*
                    log.debug({
                        title: 'reduceContext.key:',
                        details: reduceContext.key
                    });
                    log.debug({
                        title: 'reduceContext.values[' + i + ']:',
                        details: JSON.parse(reduceContext.values[i])
                    });
                    */
                    // Parse the values:
                    let invoice = JSON.parse(reduceContext.values[i]);

                    /**
                     * INSERISCO UN CONTROLLO PER LE FATTURE DI CORREZIONE:
                     * se la fattura è di correzione, lancio una ss per ritrovare la fattura originale corrispondente e faccio la differenza tra i 2 importi
                     * altrimenti non faccio nulla e il programma prosegue normalmente
                     
                    log.debug({
                        title: 'Fattura di correzione:',
                        details: invoice.custbody_invoice_correzione
                    });
                    // if (invoice.custbody_invoice_correzione === true) {
                        // Creo il filtro per la SS:
                        var filtri = [];
                        // Filtro sul travel agent:
                        filtri.push(search.createFilter({
                            name: 'custcol_ccs_id_travel_agent',
                            operator: search.Operator.IS,
                            values: invoice.CUSTCOL_CCS_ID_TRAVEL_AGENT_externalid
                        })
                        );
                        // Filtro sul bookinf number:
                        filtri.push(search.createFilter({
                            name: 'custcol_ccs_booking',
                            operator: search.Operator.IS,
                            values: invoice.custcol_ccs_booking
                        })
                        );
                        // Filtro sul tipo Item:
                        filtri.push(search.createFilter({
                            name: 'item',
                            operator: search.Operator.IS,
                            values: invoice.item
                        })
                        );
                        var originalInvoice = SS_MODULE.ssResults(ssCorrezioni, filtri);
                        log.debug({
                            title: 'originalInvoice',
                            details: originalInvoice
                        });
                        for(ii = 0; ii < originalInvoice[0].length; ii++){
                            if(originalInvoice[0][ii].name === 'custcol_ccs_importo_comm'){
                                var amountOri = parseFloat(originalInvoice[0][ii].value);
                            }
                        }
                        var amount = parseFloat(invoice.custcol_ccs_importo_comm) - amountOri;
                        log.debug({
                            title: 'amount Correzione:',
                            details: amount
                        });
                        
                    }
                    // Se invece non è un invoice di correzione:
                    else {
                        var amount = parseFloat(invoice.custcol_ccs_importo_comm);
                    }
                    */

                    var found = false;
                    // CALCOLO DELL'AMOUNT
                    for (j = 0; j < originalInvoice.length; j++) {
                        // estraggo dall'array gli elementi che mi servono per il match con le invoice da correggere:
                        let oiCustomerId = originalInvoice[j].find(oI => oI['label'] === 'Customer ID');
                        let oiTravelAgent = originalInvoice[j].find(oI => oI['name'] === 'custcol_ccs_id_travel_agent');
                        let oiBooking = originalInvoice[j].find(oI => oI['name'] === 'custcol_ccs_booking');
                        let oiInternalId = originalInvoice[j].find(oI => oI['label'] === 'Internal ID');
                        let oiItemId = originalInvoice[j].find(oI => oI['name'] === 'item');

                        let oiImpComm = originalInvoice[j].find(oI => oI['label'] === 'Commissioni Invoice');

                        let oiImpCommCreditMemo = originalInvoice[j].find(oI => oI['label'] === 'Commissioni Credit Memo');

                        // eseguo un controllo sui valori di confronto (da rimuovere a regime)
                        log.debug({
                            title: 'CHECK VALORI SU COMMISSIONI CALCOLATE: <br>original Invoice index[' + j + ']',
                            details: 'invoice.customerId= ' + invoice.customerId
                                + '<br> oiCustomerId.value: ' + oiCustomerId.value
                                + '<br> invoice.custcol_ccs_id_travel_agent: ' + invoice.custcol_ccs_id_travel_agent
                                + '<br> oiTravelAgent.value: ' + oiTravelAgent.value
                                + '<br> invoice.custcol_ccs_booking: ' + invoice.custcol_ccs_booking
                                + '<br> oiBooking.value: ' + oiBooking.value
                                + '<br> invoice.item: ' + invoice.item
                                + '<br> oiItemId.value: ' + oiItemId.value
                                + '<br> invoice.id: ' + invoice.id
                                + '<br> oiInternalId.value: ' + oiInternalId.value
                        });


                        // Cerco la corrispondenza tra la fattura passata e quella attuale
                        if (
                            invoice.customerId.trim() === oiCustomerId.value.trim() &&
                            invoice.custcol_ccs_id_travel_agent.trim() === oiTravelAgent.value.trim() &&
                            invoice.custcol_ccs_booking.trim() === oiBooking.value.trim() &&
                            invoice.item.trim() === oiItemId.value.trim() &&
                            invoice.id.trim() !== oiInternalId.value.trim()
                        ) {
                            log.debug({
                                title: 'oiItemId',
                                details: oiItemId
                            });
                            log.debug({
                                title: 'oiImpComm:',
                                details: oiImpComm
                            });
                            log.debug({
                                title: 'oiImpCommCreditMemo',
                                details: oiImpCommCreditMemo
                            });
                            log.debug({
                                title: 'invoice.custcol_ccs_importo_comm',
                                details: invoice.custcol_ccs_importo_comm
                            });

                            // X1-N1+R1 = (comm fattura originale - comm credit memo + comm fattura correzione)
                            var amountCalcolato = parseFloat(parseFloat(oiImpComm.value)
                                - parseFloat(oiImpCommCreditMemo.value)
                                + parseFloat(invoice.custcol_ccs_importo_comm));

                            if (amountCalcolato > 0) {
                                log.debug({
                                    title: 'amountCalcolato:',
                                    details: 'POSITIVO:' + amountCalcolato
                                });
                            } else {
                                log.debug({
                                    title: 'amountCalcolato:',
                                    details: 'NEGATIVO:' + amountCalcolato
                                });
                            }
                            found = true;
                            break;
                        }
                    } // END LOOP ORIGINAL INVOICE

                    if (found === true) {
                        var amount = parseFloat(amountCalcolato);
                        log.debug({
                            title: 'amount Correzione:',
                            details: amount
                        });
                    } else {
                        var amount = parseFloat(invoice.custcol_ccs_importo_comm);
                        log.debug({
                            title: 'amount Normale:',
                            details: amount
                        });
                    }

                    let item = invoice.item;
                    let lineuniquekey = invoice.lineuniquekey;
                    // let invoiceCode = invoice.tranid;
                    // let lineId = invoice.values.line;
                    let internalId = invoice.id;
                    // Extract reference date:
                    if (i === 0) {
                        var referenceDate = invoice.custcol_ccs_data_commissioni;
                        log.debug({
                            title: 'referenceDate:',
                            details: referenceDate
                        });
                        var externalId = invoice.CUSTCOL_CCS_ID_TRAVEL_AGENT_externalid;
                    }
                    log.debug({
                        title: 'amount[' + i + ']:',
                        details: amount
                    });
                    log.debug({
                        title: 'item[' + i + ']:',
                        details: item
                    });
                    log.debug({
                        title: 'internalId[' + i + ']:',
                        details: internalId
                    });
                    log.debug({
                        title: 'lineuniquekey[' + i + ']:',
                        details: lineuniquekey
                    });
                    // Update the arrays:
                    lineuniquekeyArr.push(lineuniquekey);
                    internalIdArr.push(internalId);
                    // invoiceCodeArr.push(invoiceCode);

                    // Sum EU or NOEU amount:
                    if (item === paramEU) {
                        totAmountEU += amount;
                    } else if (item === paramNOEU) {
                        totAmountNOEU += amount;
                    }
                    // reduceContext.write(reduceContext.key, reduceContext.values[i]);
                }
            }
            log.debug({
                title: 'totAmountEU:',
                details: totAmountEU
            });
            log.debug({
                title: 'totAmountNOEU:',
                details: totAmountNOEU
            });

            // Create date of last day of month:
            let dateLastDay = lastDayOfMonth(referenceDate);
            log.debug({
                title: 'dateLastDay fuori funzione:',
                details: dateLastDay
            });

            // Create VendorBill
            var recVendorBill = record.create({
                type: 'vendorbill',
                isDynamic: true
            });
            recVendorBill.setValue('entity', travelAgent);
            recVendorBill.setValue('memo', 'Fattura emessa ai sensi dell art 74-ter comma 8 DPR n. 633/72  ID Travel Agent: ' + externalId);
            recVendorBill.setValue('custbody_clu_il8', '1'); //added 2022.06.27
            recVendorBill.setValue('custbody_ccs_fattura_riferimento', internalIdArr); // list of invoice
            // Caricherò il campo nella autoinvoice: Qui non serve.
            // recVendorBill.setValue('custbody_ccs_related_selfinvoice', recInvoiceTotId);

            recVendorBill.setValue('custbody_clu_il_register', registerParam);
            recVendorBill.setValue('custbody_clu_il_sectional', sectionalParam);
            recVendorBill.setValue('custbody_clu_il_subsectional_dim', subSectionalParam);

            log.debug({
                title: 'referenceDate:',
                details: referenceDate
            });

            log.debug('TDate parameter: ' + scriptObj.getParameter({ name: 'custscript_tdate_vb' }));
            let transactionDate = scriptObj.getParameter({ name: 'custscript_tdate_vb' }); // 22/07/2022: original value
            if (transactionDate && transactionDate !== '') {
                recVendorBill.setValue('custbody_clu_il7', transactionDate);
                recVendorBill.setValue('trandate', transactionDate);
            } else {
                recVendorBill.setValue('custbody_clu_il7', dateLastDay);
                recVendorBill.setValue('trandate', dateLastDay);
            }
            // recVendorBill.setValue('postingperiod', postPeriod);
            log.debug({
                title: 'ho assegnato la data:',
                details: recVendorBill.getValue('trandate')
            });

            if (totAmountEU) {
                // Create item lines EU:
                recVendorBill.selectNewLine({
                    sublistId: 'item'
                });
                log.debug({
                    title: 'ho creato la linea EU'
                });
                recVendorBill.setCurrentSublistValue({ sublistId: 'item', fieldId: 'item', value: paramEU });
                recVendorBill.setCurrentSublistValue({ sublistId: 'item', fieldId: 'rate', value: 0 });
                recVendorBill.setCurrentSublistValue({ sublistId: 'item', fieldId: 'amount', value: totAmountEU });
                log.debug({
                    title: 'ho assegnato i campi EU'
                });
                recVendorBill.commitLine({
                    sublistId: 'item'
                });
            }

            if (totAmountNOEU) {
                // Create item lines NOEU:
                recVendorBill.selectNewLine({
                    sublistId: 'item'
                });
                log.debug({
                    title: 'ho creato la linea NOEU'
                });
                recVendorBill.setCurrentSublistValue({ sublistId: 'item', fieldId: 'item', value: paramNOEU });
                recVendorBill.setCurrentSublistValue({ sublistId: 'item', fieldId: 'rate', value: 0 });
                recVendorBill.setCurrentSublistValue({ sublistId: 'item', fieldId: 'amount', value: totAmountNOEU });
                log.debug({
                    title: 'ho assegnato i campi NOEU'
                });
                recVendorBill.commitLine({
                    sublistId: 'item'
                });
            }

            // var recVendorBillId = recVendorBill.save();

            let recVendorBillId = recVendorBill.save({
                ignoreMandatoryFields: true
            });
            log.debug({
                title: 'recId VENDOR BILL: ',
                details: recVendorBillId
            });

            // UPDATE INVOICE LINES:
            for (var j = 0; j < lineuniquekeyArr.length; j++) {
                log.debug({
                    title: 'recId: ',
                    details: internalIdArr[j]
                });
                // Limit loading record based on different internal ID
                if (j === 0) {
                    // eslint-disable-next-line block-scoped-var
                    var recInvoice = record.load({
                        type: 'invoice',
                        id: internalIdArr[j],
                        isDynamic: false
                    });
                    // Find the correct LineID
                    let lineNumber = recInvoice.findSublistLineWithValue({
                        sublistId: 'item',
                        fieldId: 'lineuniquekey',
                        value: lineuniquekeyArr[j]
                    });
                    recInvoice.setSublistValue({
                        sublistId: 'item',
                        fieldId: 'custcol_ccs_bill_transaction',
                        line: lineNumber,
                        value: recVendorBillId
                    });
                } else if (internalIdArr[j] !== internalIdArr[j - 1]) {
                    // eslint-disable-next-line block-scoped-var
                    var saveInvoice = recInvoice.save();
                    // eslint-disable-next-line no-redeclare
                    var recInvoice = record.load({
                        type: 'invoice',
                        id: internalIdArr[j],
                        isDynamic: false
                    });
                    // Find the correct LineID
                    let lineNumber = recInvoice.findSublistLineWithValue({
                        sublistId: 'item',
                        fieldId: 'lineuniquekey',
                        value: lineuniquekeyArr[j]
                    });
                    recInvoice.setSublistValue({
                        sublistId: 'item',
                        fieldId: 'custcol_ccs_bill_transaction',
                        line: lineNumber,
                        value: recVendorBillId
                    });
                    // let saveInvoice = recInvoice.save();
                } else if (internalIdArr[j] === internalIdArr[j - 1]) {
                    // Find the correct LineID
                    let lineNumber = recInvoice.findSublistLineWithValue({
                        sublistId: 'item',
                        fieldId: 'lineuniquekey',
                        value: lineuniquekeyArr[j]
                    });
                    recInvoice.setSublistValue({
                        sublistId: 'item',
                        fieldId: 'custcol_ccs_bill_transaction',
                        line: lineNumber,
                        value: recVendorBillId
                    });
                }
                // New if for all of the previous:
                if (j === (lineuniquekeyArr.length - 1)) {
                    // eslint-disable-next-line no-redeclare
                    var saveInvoice = recInvoice.save({ ignoreMandatoryFields: true });
                }

                log.debug('Aggiorno Invoice');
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
            let today = new Date();
            // let errArray = logErrorsIfNeeded(summaryContext);
            let errObj = logErrorsIfNeededStages(summaryContext);
            log.debug({
                title: 'Errori, nella funzione degli errori: ',
                details: logErrorsIfNeededStages(summaryContext)
            });
            let erInput = errObj.input;
            let erMap = errObj.map;
            let erReduce = errObj.reduce;

            if (erInput[0] || erMap[0] || erReduce[0]) {
                // Load Parent record:
                let recError = record.create({
                    type: 'customrecord_error_execution_vendor_bill',
                    isDynamic: true
                });
                log.debug('Creo record di errore');

                // Set input error:
                for (let i = 0; i < erInput.length; i++) {
                    let errorObject = JSON.parse(erInput[i]);
                    log.debug({
                        title: 'Name: ',
                        details: errorObject.name
                    });
                    log.debug({
                        title: 'Description: ',
                        details: errorObject.message
                    });
                    // let messageObj = JSON.parse(errorObject.message);
                    recError.selectNewLine({
                        sublistId: 'recmachcustrecord_esecuzione_script' // REMACH + "id parent field = sublistId"
                    });
                    log.debug('Nuova linea errori');

                    recError.setCurrentSublistValue({
                        sublistId: 'recmachcustrecord_esecuzione_script',
                        fieldId: 'custrecord_name',
                        value: errorObject.name
                    });
                    log.debug('dopo il name');

                    recError.setCurrentSublistValue({
                        sublistId: 'recmachcustrecord_esecuzione_script',
                        fieldId: 'custrecord_description',
                        value: errorObject.message
                    });
                    log.debug('dopo la descrizione');

                    recError.setCurrentSublistValue({
                        sublistId: 'recmachcustrecord_esecuzione_script',
                        fieldId: 'custrecord_error_stage',
                        value: 'INPUT DATA'
                    });
                    log.debug('dopo la tipologia');
                    recError.commitLine({
                        sublistId: 'recmachcustrecord_esecuzione_script'
                    });
                    log.debug('Linea Committata');
                } // End of input loop
                // Set map error:
                for (var j = 0; j < erMap.length; j++) {
                    let errorObject = JSON.parse(erMap[j]);
                    log.debug({
                        title: 'Name: ',
                        details: errorObject.name
                    });
                    log.debug({
                        title: 'Description: ',
                        details: errorObject.message
                    });
                    // let errorRows = errorObject.message.split('[');
                    recError.selectNewLine({
                        sublistId: 'recmachcustrecord_esecuzione_script' // REMACH + "id parent field = sublistId"
                    });
                    log.debug('Nuova linea errori');

                    recError.setCurrentSublistValue({
                        sublistId: 'recmachcustrecord_esecuzione_script',
                        fieldId: 'custrecord_name',
                        value: errorObject.name
                    });
                    log.debug('dopo il name');

                    recError.setCurrentSublistValue({
                        sublistId: 'recmachcustrecord_esecuzione_script',
                        fieldId: 'custrecord_description',
                        value: errorObject.message // errorRows[0].split(':')[1]
                    });
                    log.debug('dopo la descrizione');
                    recError.setCurrentSublistValue({
                        sublistId: 'recmachcustrecord_esecuzione_script',
                        fieldId: 'custrecord_error_stage',
                        value: 'MAP'
                    });
                    log.debug('dopo la tipologia');
                    recError.commitLine({
                        sublistId: 'recmachcustrecord_esecuzione_script'
                    });
                    log.debug('Linea Committata');
                } // End of map loop
                // Set reduce error:
                for (var k = 0; k < erReduce.length; k++) {
                    let errorObject = JSON.parse(erReduce[k]);
                    log.debug({
                        title: 'Name: ',
                        details: errorObject.name
                    });
                    log.debug({
                        title: 'Description: ',
                        details: errorObject.message
                    });
                    recError.selectNewLine({
                        sublistId: 'recmachcustrecord_esecuzione_script' // REMACH + "id parent field = sublistId"
                    });
                    log.debug('Nuova linea errori');

                    recError.setCurrentSublistValue({
                        sublistId: 'recmachcustrecord_esecuzione_script',
                        fieldId: 'custrecord_name',
                        value: errorObject.name
                    });
                    log.debug('dopo il name');

                    recError.setCurrentSublistValue({
                        sublistId: 'recmachcustrecord_esecuzione_script',
                        fieldId: 'custrecord_description',
                        value: errorObject.message
                    });
                    log.debug('dopo la descrizione');

                    recError.setCurrentSublistValue({
                        sublistId: 'recmachcustrecord_esecuzione_script',
                        fieldId: 'custrecord_error_stage',
                        value: 'REDUCE'
                    });
                    log.debug('dopo la tipologia');
                    recError.commitLine({
                        sublistId: 'recmachcustrecord_esecuzione_script'
                    });
                    log.debug('Linea Committata');
                } // End of input loop
                var saveError = recError.save();
                log.debug({
                    title: 'Ho salvato il record di errore'
                });
            }
        };

        return {
            getInputData,
            map,
            reduce,
            summarize
        };
    });