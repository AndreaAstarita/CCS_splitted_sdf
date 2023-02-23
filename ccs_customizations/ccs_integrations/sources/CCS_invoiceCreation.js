/* eslint-disable no-shadow */
/* eslint-disable no-unused-vars */
/* eslint-disable no-mixed-spaces-and-tabs */
/* eslint-disable max-len */
/* eslint-disable no-lonely-if */
/* eslint-disable block-scoped-var */
/* eslint-disable no-loop-func */
/* eslint-disable brace-style */
/* eslint-disable no-redeclare */
/* eslint-disable guard-for-in */
/* eslint-disable no-tabs */
/* eslint-disable no-restricted-syntax */
/* eslint-disable eqeqeq */
/* eslint-disable camelcase */
/**
 * @NApiVersion 2.x
 * @NScriptType Restlet
 * @NModuleScope SameAccount
 */
define(['N/log', 'N/record', 'N/query', 'N/search', 'N/file'],
    /**
     * @param {log} log
     * @param {record} record
     */

    function (log, record, query, search, file) {

        function searchMApping_Location(location) {
            var customrecord_mapping_location_ilSearchObj = search.create({
                type: 'customrecord_mapping_location_il',
                filters:
                    [
                        ['custrecord_sapi_location', 'anyof', location]
                    ],
                columns:
                    [
                        search.createColumn({ name: 'custrecord_sapi_location', label: 'SAPI_Location' }),
                        search.createColumn({ name: 'custrecord_il_sub_section', label: '[IL] SUB SECTION' }),
                        search.createColumn({ name: 'custrecord_il_vat_register', label: '[IL] VAT REGISTER' }),
                        search.createColumn({ name: 'custrecord_il_vat_sectional', label: '[IL][VAT] SECTIONAL' })
                    ]
            });
            var arrResult = [];
            var searchResultCount = customrecord_mapping_location_ilSearchObj.runPaged().count;
            log.debug('mapping_location SearchObj result count', searchResultCount);
            customrecord_mapping_location_ilSearchObj.run().each(function (result) {
                log.debug({
                    title: 'Location SAPI:',
                    details: result.getValue({ name: 'custrecord_sapi_location' })
                });
                arrResult.push(result.getValue({ name: 'custrecord_il_sub_section' }));
                arrResult.push(result.getValue({ name: 'custrecord_il_vat_register' }));
                arrResult.push(result.getValue({ name: 'custrecord_il_vat_sectional' }));
                // .run().each has a limit of 4,000 results
                return true;
            });
            return arrResult;
        }
        function EuropeoAnglosassone(dataSearch) {
            log.debug('dataSearch: ' + dataSearch);
            var cmdArray = dataSearch.split('/');
            var newDate = String(cmdArray[1] + '/' + cmdArray[0] + '/' + cmdArray[2]);
            log.debug('newDate: ' + newDate);

            return newDate;
        }
        function search_ID(extID, recordType) {
            var invoiceSearchObj = search.create({
                type: recordType,
                filters:
                    [
                        ['externalidstring', 'is', extID],
                        'AND',
                        ['type', 'anyof', 'CustInvc']
                    ],
                columns:
                    [
                        search.createColumn({ name: 'internalid', label: 'Internal ID' })
                    ]
            });
            // Quest a linea di comando richiede il permesso del ruolo al record Find Transaction nella subtab Transaction
            var searchResultCount = invoiceSearchObj.runPaged().count;
            log.debug('invoiceSearchObj result count', searchResultCount);
            var intID = '';
            invoiceSearchObj.run().each(function (result) {
                // .run().each has a limit of 4,000 results
                intID = result.getValue({ name: 'internalid' });
                log.debug('risultato: ', result.getValue({ name: 'internalid' }));
                return true;
            });
            return intID;
        }

        function searchIntId(extID, recordType) {
            var customerSearchObj = search.create({
                type: recordType,
                filters:
                    [
                        ['externalid', 'anyof', extID]
                    ],
                columns:
                    [
                        search.createColumn({ name: 'internalid', label: 'Internal ID' }),
                        search.createColumn({ name: 'externalid', label: 'External ID' })
                    ]
            });
            var searchResultCount = customerSearchObj.runPaged().count;
            log.debug('customerSearchObj result count', searchResultCount);
            var intIdParent = '';
            customerSearchObj.run().each(function (result) {
                intIdParent = result.getValue({ name: 'internalid' });
                log.debug('internalID ' + recordType + ': ', result.getValue({ name: 'internalid' }));
                // .run().each has a limit of 4,000 results
                return true;
            });
            return intIdParent;
        }

        function searchIntIdAll(recordType, filter) { //2022.07.01 filter added to manage vendors
            if (typeof filter == "undefined" || typeof filter == "null") {
                //log.audit('FILTER IS NOT DEFINED');
                var customerSearchObj = search.create({
                    type: recordType,
                    columns:
                        [
                            search.createColumn({ name: 'internalid', label: 'Internal ID' }),
                            search.createColumn({ name: 'externalid', label: 'External ID' })
                        ]
                });
            } else {
                //log.audit('FILTER IS DEFINED');
                var customerSearchObj = search.create({
                    type: recordType,
                    filters: [
                        ['externalid', 'anyof', filter],
                    ],
                    columns:
                        [
                            search.createColumn({ name: 'internalid', label: 'Internal ID' }),
                            search.createColumn({ name: 'externalid', label: 'External ID' })
                        ]
                });
            }
            var searchResultCount = customerSearchObj.runPaged().count;
            log.debug('csearchExtIdAll record type', recordType);
            log.debug('csearchExtIdAll filter', filter);
            log.debug('csearchExtIdAll result count', searchResultCount);

            /*
            var intIdParent = [];
            var extId = [];
            var coupleIntExt = {
                intId: [],
                extId: []
            };
            */
            var coupleIntExt = {};

            var myPagedData = customerSearchObj.runPaged();
            myPagedData.pageRanges.forEach(function (pageRange) {
                var myPage = myPagedData.fetch({ index: pageRange.index });
                myPage.data.forEach(function (result) {
                    /*
                    intIdParent.push(result.getValue({
                        name: 'internalid'
                        })
                    );
                    extId.push(result.getValue({
                        name: 'externalid'
                        })
                    );*/
                    var internalId = result.getValue({ name: 'internalid' });
                    var externallId = result.getValue({ name: 'externalid' });
                    coupleIntExt[externallId] = internalId;

                });
            });
            //coupleIntExt.extId = extId;
            //coupleIntExt.intId = intIdParent;
            return coupleIntExt;
        }

        // Funzione che assegna i campi in base alla tipologia:
        function testi_liste_date(K, F, rec) {
            if (JSON.stringify(F).indexOf('{') == -1
                && K != 'trandate'
                && K != 'duedate'
                && K != 'custcol_ccs_data_commissioni') {
                rec.setValue({ fieldId: K, value: F });
                log.debug({
                    title: K + ' INSERITA:',
                    details: rec.getValue({ fieldId: K })
                });
            } else if (JSON.stringify(F).indexOf('{') != -1) {
                if (Object.keys(F)[0] === 'internalId') {
                    log.debug('internal id PRESENTE');
                    rec.setValue({ fieldId: K, value: F.internalId });
                    log.debug({
                        title: K + ' int INSERITO:',
                        details: rec.getValue({ fieldId: K })
                    });
                } else {
                    log.debug('internal id ASSENTE');
                    // Get external ID:
                    var ext = Object.keys(F)[0];
                    log.debug({
                        title: 'ext:',
                        details: ext
                    });
                    var recordType = ext.split('__')[0];
                    log.debug({
                        title: 'recordType:',
                        details: recordType
                    });
                    // var extValue = Object.values(F)[0];
                    var extValue = JSON.stringify(F).split(':')[1];
                    extValue = extValue.replace('"', '').replace('}', '');
                    extValue = extValue.replace('"', '');
                    log.debug({
                        title: 'extValue:',
                        details: extValue
                    });
                    // Find the corresponding Internal ID:
                    var internalId = searchIntId(extValue, recordType);
                    // GET EXCEPTION INVALID EXTERNALID:
                    if (!internalId || internalId === '') {
                        var exception_err = 'Invalid field value ' + extValue + ' for ' + recordType;
                        // throw exception_err;
                        return exception_err;
                    }

                    // Assign the corresponding Internal ID:
                    rec.setValue({ fieldId: K, value: internalId });
                    log.debug({
                        title: K + ' ext INSERITO:',
                        details: rec.getValue({ fieldId: K })
                    });
                }

                // ECCEZIONE VIENE FATTA PER IL CAMREC DATA: ad esso deve essere associata la funzione data
            } else if (K == 'trandate' || K == 'duedate' || K == 'custcol_ccs_data_commissioni') {
                if (F !== '') {
                    rec.setValue({ fieldId: K, value: new Date(EuropeoAnglosassone(F)) });
                }
                log.debug({
                    title: 'Data inserita nel sistema: ',
                    details: rec.getValue({ fieldId: K })
                });
            }
        }

        function testi_liste_date_sub(list, K, F, rec, departmentObj, classificationObj, locationObj, customrecord_cseg_dlt_ccs_v_sapiObj, vendorObj) {
            if (JSON.stringify(F).indexOf('{') == -1
                && K != 'trandate'
                && K != 'duedate'
                && K != 'custcol_ccs_data_commissioni') {
                rec.setCurrentSublistValue({ sublistId: list, fieldId: K, value: F });
                log.debug({
                    title: K + ' sublist INSERITO:',
                    details: rec.getCurrentSublistValue({ sublistId: list, fieldId: K })
                });
            } else if (JSON.stringify(F).indexOf('{') != -1) {
                if (Object.keys(F)[0] === 'internalId') {
                    log.debug('internal id PRESENTE');
                    rec.setCurrentSublistValue({ sublistId: list, fieldId: K, value: F.internalId });
                    log.debug({
                        title: K + ' sublist int INSERITO:',
                        details: rec.getCurrentSublistValue({ sublistId: list, fieldId: K })
                    });
                    // -------------------------------------- EXTERNAL ID CASE: --------------------------- //
                } else if (Object.keys(F)[0] === 'department__externalid'
                    || Object.keys(F)[0] === 'classification__externalid'
                    || Object.keys(F)[0] === 'location__externalid'
                    || Object.keys(F)[0] === 'customrecord_cseg_dlt_ccs_v_sapi__externalid'
                    || Object.keys(F)[0] === 'vendor__externalid') {
                    log.debug('internal id ASSENTE');
                    // Get external ID:
                    var ext = Object.keys(F)[0];
                    /*
                    log.debug({
                        title: 'ext:',
                        details: ext
                    });
                    */
                    var recordType = ext.split('__')[0];
                    log.debug({
                        title: 'recordType:',
                        details: recordType
                    });
                    // Set the object:
                    if (recordType === 'department') {
                        var couple = departmentObj;
                    }
                    else if (recordType === 'classification') {
                        var couple = classificationObj;
                    }
                    else if (recordType === 'location') {
                        var couple = locationObj;
                    }
                    else if (recordType === 'customrecord_cseg_dlt_ccs_v_sapi') {
                        var couple = customrecord_cseg_dlt_ccs_v_sapiObj;
                    }
                    else if (recordType === 'vendor' && typeof vendorObj != "undefined") {
                        var couple = vendorObj;
                    }
                    // var extValue = Object.values(F)[0];
                    var extValue = JSON.stringify(F).split(':')[1];
                    extValue = extValue.replace('"', '').replace('}', '');
                    extValue = extValue.replace('"', '');
                    /*
                    log.debug({
                        title: 'extValue:',
                        details: extValue
                    });
                    log.debug({
                       title: 'couple:',
                       details: couple
                    });
                    */

                    // Find the corresponding Internal ID:
                    var internalId = couple[extValue];
                    /*
                     for (var i = 0; i < couple.intId.length; i++){
                        if(couple.extId[i] == extValue){
                            var internalId = couple.intId[i];
                            break;
                        }
                     }
                     */

                    // var internalId = searchIntId(extValue, recordType);
                    // GET EXCEPTION INVALID EXTERNALID:
                    if (!internalId || internalId === '') {
                        var exception_err = 'Invalid field value ' + extValue + ' for ' + recordType;
                        // throw exception_err;
                        return exception_err;
                    }

                    // Assign the corresponding Internal ID:
                    // rec.setValue({ fieldId: K, value: internalId });
                    rec.setCurrentSublistValue({ sublistId: list, fieldId: K, value: internalId });
                    /*
                     log.debug({
                         title: K + ' sublist ext INSERITO:',
                         details: rec.getCurrentSublistValue({ sublistId: list, fieldId: K })
                     });
                     */
                    // --------------------------------------------------------- //
                }
            } else if (K == 'trandate' || K == 'duedate' || K == 'custcol_ccs_data_commissioni') {
                if (F !== '') {
                    rec.setCurrentSublistValue({ sublistId: list, fieldId: K, value: new Date(EuropeoAnglosassone(F)) });
                }
                log.debug({
                    title: 'Data inserita nel sistema: ',
                    details: rec.getCurrentSublistValue({ sublistId: list, fieldId: K })
                });
            }
        }
        // Search for last sectional Date:
        function searchLastSect(sect) {
            var ext = Object.keys(sect)[0];
            log.debug({
                title: 'ext:',
                details: ext
            });
            var recordType = ext.split('__')[0];
            log.debug({
                title: 'recordType:',
                details: recordType
            });
            // var extValue = Object.values(F)[0];
            var extValue = JSON.stringify(sect).split(':')[1];
            extValue = extValue.replace('"', '').replace('}', '');
            extValue = extValue.replace('"', '');
            log.debug({
                title: 'extValue:',
                details: extValue
            });
            // Find the corresponding Internal ID:
            var internalId = searchIntId(extValue, recordType);
            // GET EXCEPTION INVALID EXTERNALID:
            if (!internalId || internalId === '') {
                var exception_err = 'Invalid field value ' + extValue + ' for ' + recordType;
                // throw exception_err;
                return exception_err;
            }

            var invoiceSearchObj = search.create({
                type: 'invoice',
                filters:
                    [
                        ['type', 'anyof', 'CustInvc'],
                        'AND',
                        ['location', 'anyof', internalId],
                        'AND',
                        ['mainline', 'is', 'T']
                    ],
                columns:
                    [
                        search.createColumn({ name: 'trandate', summary: "MAX", label: 'Date' }) //ADDED 2022.05.30
                        /* 2022.05.30 START
                        search.createColumn({ name: 'trandate', label: 'Date' }),
                        search.createColumn({ name: 'entity', label: 'Name' }),
                        search.createColumn({
                            name: 'datecreated',
                            sort: search.Sort.ASC,
                            label: 'Date Created'
                        })
                        2022.05.30 END */
                    ]
            });
            var sectDate = '';
            var searchResultCount = invoiceSearchObj.runPaged().count;
            log.debug('n result searchLastSect: internalId', internalId);
            log.debug('n result searchLastSect', searchResultCount);
            invoiceSearchObj.run().each(function (result) {
                sectDate = result.getValue({ name: 'trandate', summary: 'MAX' });
                // .run().each has a limit of 4,000 results
                return true;
            });
            // end
            log.debug('sectional date:', sectDate);
            return sectDate;
        }
        function addDays(date, days) {
            var result = new Date(date);
            result.setDate(result.getDate() + days);
            return result;
        }
        function checkDate(dInput, dSect, today) {
            var today10 = addDays(today, -10);
            log.debug({
                title: 'Data -10: ',
                details: today10
            });
            log.debug({
                title: 'dInput: ',
                details: dInput
            });
            log.debug({
                title: 'dSect: ',
                details: dSect
            });

            var rdate = '';
            // CASE 4:
            /*
            if (dInput === dSect) {
                rdate = dInput;
                log.debug({
                    title: 'CASE 4:'
                });
            } */
            // CASE 0:
            if (!dSect) {
                rdate = dInput;
                log.debug({
                    title: 'CASE 0:'
                });
            }
            // CASE 1:
            if (dInput >= dSect) {
                rdate = dInput;
                log.debug({
                    title: 'CASE 1:'
                });
            }
            // CASE 2:
            if ((dInput < dSect) && (dSect >= today10)) {
                rdate = dSect;
                log.debug({
                    title: 'CASE 2:'
                });
            }
            // CASE 3:
            if ((dInput < dSect) && (dSect < today10)) {
                rdate = today10;
                log.debug({
                    title: 'CASE 3:'
                });
            }
            log.debug({
                title: 'Data restituita: ',
                details: rdate
            });
            return rdate;
        }


        // Funzione di creazione dei record:
        function CreateNetSuiteRecord(requestBody, recty) {
            log.audit('Post body', requestBody);

            //2022.07.01 added for performance
            var vendor_ext_id = [];
            var payload = requestBody;

            for (var line in payload.item) {
                log.debug('line:', line);
                if (typeof payload.item[line].custcol_ccs_id_travel_agent != "undefined") {
                    vendor_ext_id.push(payload.item[line].custcol_ccs_id_travel_agent.vendor__externalid);
                }
            }
            log.debug('vendor ext id', vendor_ext_id);
            var filter;
            //end
            var departmentObj = searchIntIdAll("department", filter);
            //log.audit('dopo search departmentObj');
            var classificationObj = searchIntIdAll("classification", filter);
            var locationObj = searchIntIdAll("location", filter);
            var customrecord_cseg_dlt_ccs_v_sapiObj = searchIntIdAll("customrecord_cseg_dlt_ccs_v_sapi", filter);

            //2022.07.01 added for performance
            if (vendor_ext_id.length > 0) {
                var vendorObj = searchIntIdAll("vendor", vendor_ext_id);
            } else {
                var vendorObj;
            }
            //log.audit('dopo search vendorObj');
            /*
             log.debug({
                title: 'Department Obj:',
                details: departmentObj
            });
            log.debug({
                title: 'classification Obj:',
                details: classificationObj
            });
            log.debug({
                title: 'location Obj:',
                details: locationObj
            });
            log.debug({
                title: 'customrecord_cseg_dlt_ccs_v_sapi Obj:',
                details: customrecord_cseg_dlt_ccs_v_sapiObj
            });
            */
            try {
                var Int_ID = '';
                if (requestBody.externalid) {
                    // Cerca l'External ID: e restituisce l'Internal ID
                    var Int_ID = search_ID(requestBody.externalid, recty);
                }

                log.debug({
                    title: 'Int_ID: ',
                    details: Int_ID
                });

                // SONO IN CREAZIONE:
                if (Int_ID == '') {
                    log.debug('Sono in CREAZIONE');
                    var REC = record.create({
                        type: recty,
                        isDynamic: true
                    });
                }
                // SONO IN UPDATE:
                else {
                    var exception_err = 'External ID already exist. Select a new external ID.';
                    throw exception_err;
                    /*
                    log.debug('Sono in UPDATE');
                    var REC = record.load({
                        type: recty,
                        id: Int_ID,
                        isDynamic: false
                    });
                    */
                }

                // var jsonstring = JSON.parse(requestBody);

                for (var key in requestBody) {
                    log.debug({
                        title: key,
                        details: requestBody[key]
                    });

                    // LE PARENTESI QUADRE '[' IN UN JSON INDICANO UN SOTTOGRUPREC DI CAMPI E DI CONSEGUENZA DEI CAMPI DI LINEA
                    // QUINDI RECNGO LA CONDIZIONE CHE DIFFERENZIA I CAMPI TESTATA DAI CAMPI DI LINEA
                    if (JSON.stringify(requestBody[key]).indexOf('[') == -1) {
                        // CHECK DATE on the sectional:
                        if (key === 'trandate') {
                            log.debug({
                                title: 'SONO NELLA TRANDATE'
                            });
                            var sectional = requestBody.location;
                            // if there are datas for this sectional:
                            if (searchLastSect(sectional)) {
                                var lastDate = new Date(EuropeoAnglosassone(searchLastSect(sectional)));
                            } else {
                                var lastDate = '';
                            }
                            log.debug({
                                title: 'lastDate: ',
                                details: lastDate
                            });
                            var today = new Date(); // today
                            log.debug({
                                title: 'today: ',
                                details: today
                            });
                            var dateIns = checkDate(new Date(EuropeoAnglosassone(requestBody[key])), lastDate, today);
                            REC.setValue({ fieldId: key, value: dateIns });
                        } else {
                            // ALL'INTERNO C� UNA CONDIZIONE SULLE PARENTESI GRAFFE '{' CHE INDICANO QUEI CAMPI SOGGETTI A DELLE LISTE,
                            // I QUALI VANNO IDENTIFICATI CON UN INTERNAL_ID
                            testi_liste_date(key, requestBody[key], REC);
                            if (typeof (testi_liste_date(key, requestBody[key], REC)) === 'string') {
                                var exception_err = testi_liste_date(key, requestBody[key], REC);
                                throw exception_err;
                            }
                        }
                    }
                    else {
                        // SEARCH FOR INTERNAL ID BY EXTERNAL ID
                        /*
                        var departmentObj = searchIntIdAll("department");
                        var classificationObj = searchIntIdAll("classification");
                        var locationObj = searchIntIdAll("location");
                        var customrecord_cseg_dlt_ccs_v_sapiObj = searchIntIdAll("customrecord_cseg_dlt_ccs_v_sapi");
                        var vendorObj = searchIntIdAll("vendor");
                        */

                        if (Int_ID == '') {
                            REC.selectNewLine({
                                sublistId: key
                            });
                            var lines = requestBody[key];

                            log.debug({
                                title: 'Cominciano gli items in CREAZIONE'
                            });

                            // CICLO SULLE LINEE:
                            lines.forEach(function (item) {
                                // CICLO SUGLI ELEMENTI DELLA SINGOLA LINEA:
                                for (var lineakey in item) {
                                    log.debug({
                                        title: lineakey,
                                        details: item[lineakey]
                                    });

                                    // SE NON HO SUBRECORDS:
                                    if (JSON.stringify(item[lineakey]).indexOf('[') == -1) {
                                        // CONDIZIONE PER I CAMPI DI TIPO LISTA
                                        var exception_err = testi_liste_date_sub(key, lineakey, item[lineakey], REC, departmentObj, classificationObj, locationObj, customrecord_cseg_dlt_ccs_v_sapiObj, vendorObj);
                                        if (exception_err) {
                                            throw exception_err;
                                        }
                                        // testi_liste_date_sub(key, lineakey, item[lineakey], REC, departmentObj, classificationObj,locationObj, customrecord_cseg_dlt_ccs_v_sapiObj, vendorObj);

                                        /*
                                        if (typeof (testi_liste_date_sub(key, lineakey, item[lineakey], REC, departmentObj, classificationObj,locationObj, customrecord_cseg_dlt_ccs_v_sapiObj, vendorObj)) === 'string') {
                                            var exception_err = testi_liste_date_sub(key, lineakey, item[lineakey], REC, departmentObj, classificationObj,locationObj, customrecord_cseg_dlt_ccs_v_sapiObj, vendorObj);
                                            throw exception_err;
                                        }
                                        */
                                        // testi_liste_date(lineakey,item[lineakey],REC);
                                    }
                                    // Se invece ho dei subrecords:
                                    else {
                                        var subrecordInvDetail = REC.getCurrentSublistSubrecord({
                                            sublistId: key,
                                            fieldId: lineakey
                                        });
                                        var subLines = item[lineakey];
                                        subLines.forEach(function (subrec) {
                                            for (var subreckey in subrec) {
                                                log.debug({
                                                    title: subreckey,
                                                    details: subrec[subreckey]
                                                });
                                                testi_liste_date(subreckey, subrec[subreckey], subrecordInvDetail);
                                                if (typeof (testi_liste_date(key, requestBody[key], REC)) === 'string') {
                                                    var exception_err = testi_liste_date(key, requestBody[key], REC);
                                                    throw exception_err;
                                                }
                                            }
                                        });
                                    }
                                } // FINE CAMPI DEGLI ITEMS
                                log.debug({
                                    title: 'Fine assegnazione Campi linea',
                                    details: key
                                });
                                try {
                                    REC.commitLine({
                                        sublistId: key
                                    });
                                } catch (err) {
                                    log.error({
                                        title: err.name,
                                        details: err.message
                                    });
                                }

                                log.debug({
                                    title: 'LINEA COMMITTATA',
                                    details: key
                                });
                                log.debug({
                                    title: 'cseg_dlt_ccs_v_sapi:',
                                    details: REC.getSublistValue({
                                        sublistId: key,
                                        fieldId: 'cseg_dlt_ccs_v_sapi',
                                        line: 0
                                    })
                                });
                                log.debug({
                                    title: 'taxcode:',
                                    details: REC.getSublistValue({
                                        sublistId: key,
                                        fieldId: 'taxcode',
                                        line: 0
                                    })
                                });
                            });
                        } // FINE CREAZIONE
                        else {
                            log.debug({
                                title: 'NON è PREVISTA LA MODIFICA DELLE LINEE IN QUESTO SCRIPT'
                            });
                        } // FINE MODIFICA LINEA 0
                    } // FINE ITEMS
                } // FINE JSON

                // Automatism for IL fields:
                var ilFields = searchMApping_Location(REC.getValue({ fieldId: 'location' }));
                REC.setValue({ fieldId: 'custbody_clu_il_subsectional_dim', value: ilFields[0] });
                REC.setValue({ fieldId: 'custbody_clu_il_register', value: ilFields[1] });
                REC.setValue({ fieldId: 'custbody_clu_il_sectional', value: ilFields[2] });
                
                /*
                    arrResult.push(result.getValue({ name: 'custrecord_il_sub_section' }));
                    arrResult.push(result.getValue({ name: 'custrecord_il_vat_register' }));
                    arrResult.push(result.getValue({ name: 'custrecord_il_vat_sectional' }));
                */


                log.debug({
                    title: 'Mapping Location:',
                    details: 'subsectional_dim: ' + REC.getValue({ fieldId: 'custbody_clu_il_subsectional_dim' }) + ' - register: ' 
                            + REC.getValue({ fieldId: 'custbody_clu_il_register' }) + ' - sectional: '
                            + REC.getValue({ fieldId: 'custbody_clu_il_sectional' })
                });

                // log.debug('REC: ', REC);
                log.debug({
                    title: 'ENTITY:',
                    details: REC.getValue({ fieldId: 'entity' })
                });

                var id = REC.save({ ignoreMandatoryFields: true });

                log.audit('record save with id', id);

                return { internalId: id, success: true };
            } catch (e) {
                var errorStack = e.stack;
                log.debug({
                    title: 'ERRORE ESTESO:',
                    details: errorStack
                });
                log.error({
                    title: e.name,
                    details: e.message
                });
                log.error({
                    title: 'ERRORE COMLETO',
                    details: e
                });
                var error = {};
                if (!e.message) {
                    error.message = e;
                    error.name = 'INVALID_FLD_VALUE';
                    log.debug({
                        title: 'e.message is undefined. Set error to e: ',
                        details: error
                    });
                } else {
                    error.message = e.message;
                    error.name = e.name;
                    log.debug('e.message is defined. Set error to e.message');
                }
                // return { error: error, success: false };
                /* MODIFICA ERRORE: 22/04/2022 */
                return {
                    error: {
                        code: error.name,
                        message: error.message
                    }
                };
            }
        }

        /**
     * Function called upon sending a RECST request to the RESTlet.
     *
     * @param {string | Object} requestBody - The HTTP request body; request body will be passed into function as a string when request Content-Type is 'text/plain'
     * or parsed into an Object when request Content-Type is 'application/json' (in which case the body must be a valid JSON)
     * @returns {string | Object} HTTP response body; return string when request Content-Type is 'text/plain'; return Object when request Content-Type is 'application/json'
     * @since 2015.2
     */
        function doPost(requestBody) {
            var REC = CreateNetSuiteRecord(requestBody, 'invoice');
            try {
                if (REC.success) {
                    log.audit('REC: ', REC);
                    return REC;
                }
            } catch (e) {
                log.error({
                    title: e.name,
                    details: e.message
                });
            }
            return REC;
        }

        return {
            /* 'get': doGet,
            put: doPut, */
            post: doPost/* ,
         'delete': doDelete */
        };
    });