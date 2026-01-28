/**
 *@NApiVersion 2.0
 *@NScriptType UserEventScript
 */
define(['N/record',
    'N/log',
    'N/search',
    'N/runtime',
    '../ccs_custom_dimensions_utils/ccs_custom_dimensions_commons.js'
    , '../ccs_custom_dimensions_utils/lodash.4.17.15.min.js'],
    function (record, log, search, runtime, ccsCommons, _) {
        function beforeLoad(context) {

        }

        function beforeSubmit(context) {
            var locationOracle;
            var analysisOracle;
            try {
                log.debug({
                    title: 'The script is running, context:',
                    details: context
                });
                var newRecord = context.newRecord;
                // Get and Set Header values
                var locationSapi = newRecord.getValue({
                    fieldId: 'location'
                });
                log.debug('locationSapi', locationSapi);
                var analysisSapi = newRecord.getValue({
                    fieldId: 'class'
                });
                log.debug('analysisSapi', analysisSapi);
                if (locationSapi) {
                    locationOracle = retrieveLocation(locationSapi);
                    log.debug('locationOracle', locationOracle);
                }
                if (analysisSapi) {
                    analysisOracle = retrieveAnalysis(analysisSapi);
                    log.debug('analysisOracle', analysisOracle);
                }
                if (locationOracle) {
                    newRecord.setValue({
                        fieldId: 'cseg_dlt_ccs_location',
                        value: locationOracle
                    });
                }
                if (analysisOracle) {
                    newRecord.setValue({
                        fieldId: 'cseg_dlt_ccs_analysis',
                        value: analysisOracle
                    });
                }
                // Get and Set Line level values
                var voyageSapiArray = [];
                var numOfItemLines = newRecord.getLineCount({
                    sublistId: 'item'
                });
                log.debug('numOfItemLines', numOfItemLines);
                for (var i = 0; i < numOfItemLines; i++) {
                    var voyageSapi = newRecord.getSublistValue({
                        sublistId: 'item',
                        fieldId: 'cseg_dlt_ccs_v_sapi',
                        line: i
                    });
                    if (voyageSapi) {
                        voyageSapiArray.push(voyageSapi);
                    }
                }
                log.debug('voyageSapiObj', voyageSapiArray);
                log.debug('voyageSapiObj Length', voyageSapiArray.length);
                var voyageOracleMap = {};
                if (voyageSapiArray.length > 0) {
                    var voyage = retrieveVoyage(voyageSapiArray);
                    log.debug('voyage', voyage);
                    for (var k = 0; k < voyage.length; k++) {
                        voyageOracleMap[voyage[k].voyageSapi] = voyage[k].voyageOracle;
                    }
                    log.debug('voyageOracleMap', voyageOracleMap);

                    for (var y = 0; y < numOfItemLines; y++) {
                        var voyageSapiLine = newRecord.getSublistValue({
                            sublistId: 'item',
                            fieldId: 'cseg_dlt_ccs_v_sapi',
                            line: y
                        });
                        log.debug('voyageSapiLine', voyageSapiLine);
                        //log.debug('voyageOracleMap', voyageOracleMap[voyageSapiLine]);
                        //if (voyageSapiLine && voyageOracleMap[voyageSapiLine]) { //10.05.2022 FIXED!
                        if (voyageSapiLine && voyage.length > 0) {
                            log.debug('debug', 'dentro if');

                            for (var k = 0; k < voyage.length; k++) {
                                // Sostituisco questo pezzo di codice con un pezzo equivalente che però non crea falsi positivi
                                // if (_.includes(voyage[k].voyageSapi, voyageSapiLine)) {
                                var voyageSapiArr = voyage[k].voyageSapi.split(','); // creo un array di tutti gli elementi e li analizzo singolarmente
                                log.debug({
                                    title: 'voyageSapiArr[' + k + ']:',
                                    details: voyageSapiArr
                                });
                                log.debug({
                                    title: 'typeof voyageSapiArr:<br>typeof voyageSapiLine:',
                                    details: typeof voyageSapiArr + '<br>' + typeof voyageSapiLine
                                });
                                log.debug({
                                    title: 'voyageSapiArr.includes(voyageSapiLine):',
                                    details: voyageSapiArr + '.includes(' + voyageSapiLine + ')'
                                });
                                // VERIFICO LA PRESENZA DEL CODICE SAPI NEI CODICI ORACLE
                                var voyageIncluded = false;
                                for (var index = 0; index < voyageSapiArr.length; index++) {
                                    if(voyageSapiArr[index] === voyageSapiLine){
                                        log.debug('corrispondenza trovata:',voyageSapiArr[index])
                                        voyageIncluded = true;
                                        break;
                                    }
                                }
                                // Se trovo la corrispondenza allora assegno il codice
                                try {
                                    if(voyageIncluded===true){
                                        log.debug('voyage[k].voyageOracle', voyage[k].voyageOracle);
                                        newRecord.setSublistValue({
                                            sublistId: 'item',
                                            fieldId: 'cseg_dlt_ccs_voyage',
                                            //value: voyageOracleMap[voyageSapiLine], //10.05.2022 FIXED!
                                            value: voyage[k].voyageOracle,
                                            line: y
                                        });
                                    }//if
                                } catch (e) {
                                    log.audit({
                                        title: 'errore assegnazione Voyage Oracle:',
                                        details: e
                                    });
                                }

                            }//for
                        }


                        if (locationSapi) {
                            newRecord.setSublistValue({
                                sublistId: 'item',
                                fieldId: 'location',
                                value: locationSapi,
                                line: y
                            });
                        }
                        if (locationOracle) {
                            newRecord.setSublistValue({
                                sublistId: 'item',
                                fieldId: 'cseg_dlt_ccs_location',
                                value: locationOracle,
                                line: y
                            });
                        }
                        if (analysisSapi) {
                            newRecord.setSublistValue({
                                sublistId: 'item',
                                fieldId: 'class',
                                value: analysisSapi,
                                line: y
                            });
                        }
                        if (analysisOracle) {
                            newRecord.setSublistValue({
                                sublistId: 'item',
                                fieldId: 'cseg_dlt_ccs_analysis',
                                value: analysisOracle,
                                line: y
                            });
                        }
                    }
                }
            } catch (e) {
                log.error({
                    title: 'error',
                    details: e
                });
            }
        }

        function afterSubmit(context) {
        }

        function retrieveAnalysis(analysisSapi) {
            var customrecord_cseg2SearchObj = search.create({
                type: 'customrecord_cseg2',
                filters:
                    [
                        ['cseg_dlt_ccs_analysis_filterby_class', 'anyof', analysisSapi]
                    ],
                columns:
                    [
                        search.createColumn({
                            name: 'internalid',
                            sort: search.Sort.ASC,
                            label: 'analysisOracle'
                        })
                    ]
            });
            var analysisOracle = '';
            customrecord_cseg2SearchObj.run().each(function (result) {
                analysisOracle = result.getValue({
                    name: 'internalid'
                });
                return false;
            });
            return analysisOracle;
        }

        function retrieveLocation(locationSapi) {
            var customrecord_cseg1SearchObj = search.create({
                type: 'customrecord_cseg1',
                filters:
                    [
                        ['cseg_dlt_ccs_location_filterby_location', 'is', locationSapi]
                    ],
                columns:
                    [
                        search.createColumn({
                            name: 'internalid',
                            sort: search.Sort.ASC,
                            label: 'locationOracle'
                        })
                    ]
            });
            var locationOracle = '';
            customrecord_cseg1SearchObj.run().each(function (result) {
                locationOracle = result.getValue({
                    name: 'internalid'
                });
                return false;
            });
            return locationOracle;
        }

        function retrieveVoyage(voyageSapi) {
            var baseSearch = search.create({
                type: 'customrecord_cseg_dlt_ccs_voyage',
                filters:
                    [
                        ['cseg_dlt_ccs_voyage_filterby_cseg_dlt_ccs_v_sapi', 'anyof'].concat(voyageSapi)
                    ],
                columns:
                    [
                        search.createColumn({
                            name: 'internalid',
                            sort: search.Sort.ASC, //
                            label: 'voyageOracle'
                        }),
                        search.createColumn({
                            name: 'cseg_dlt_ccs_voyage_filterby_cseg_dlt_ccs_v_sapi',
                            sort: search.Sort.ASC, //
                            label: 'voyageSapi'
                        })
                    ]
            });
            var results = ccsCommons.getAllResults(baseSearch, ccsCommons.getResultsFromSavedSearch);
            log.debug('Result - getAllIdFromSavedSearch - Voyage', results);
            return results;
        }

        return {
            beforeLoad: beforeLoad,
            beforeSubmit: beforeSubmit,
            afterSubmit: afterSubmit
        };
    });