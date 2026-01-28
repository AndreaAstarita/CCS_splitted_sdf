/**
 *@NApiVersion 2.0
 *@NScriptType UserEventScript
 */
define([
    'N/search',
    'N/record',
    'N/log',
    'N/runtime'
], function (search, record, log, runtime) {
    function beforeLoad(context) {

    }

    function beforeSubmit(context) {

    }

    function afterSubmit(context) {
        if (context.type === context.UserEventType.COPY
            || context.type === context.UserEventType.CREATE
            || context.type === context.UserEventType.XEDIT
            || context.type === context.UserEventType.EDIT) {
            var transaction = context.newRecord;
            var transactionId = transaction.id;
            var transactionType = transaction.type;
            var skipTaxSummary = transaction.getValue('custbody_il_skip_tax_summary');
            // Verifico la proprietà "OneWorld / Subsidiaries (Multi Subsidiary Customer)"
            var isOneWorld = runtime.isFeatureInEffect({
                feature: 'SUBSIDIARIES'
            });
            var isIALSubsidary;
            // Se la proprietà è attiva:
            if (isOneWorld) {
                var subsidiaryId = transaction.getValue('subsidiary');
                log.debug('subsidiaryId', subsidiaryId);
                if (!subsidiaryId) {
                    // Credo che estragga i dati della Subsidiary del record in questione.
                    var transactionInfo = getTransactionInfo(transactionId, transactionType);
                    subsidiaryId = transactionInfo.subsidiary[0].value;
                }
                var subsidaryInformation = record.load({
                    type: 'subsidiary',
                    id: subsidiaryId
                });
                // setta la proprietà
                isIALSubsidary = subsidaryInformation.getValue('custrecord_clu_il_subsidiary');
            } else {
                isIALSubsidary = true;
            }

            if (isIALSubsidary && skipTaxSummary === false) {
                try {
                    var nondeductiblePositiveSearchId = 'customsearch_il_tax_summary_non_deduct';
                    var nondeductibleNegativeSearchId = 'customsearch_il_tax_summary_non_deduct_n';
                    var reverseChargePositiveSearchId = 'customsearch_il_tax_summary_reverse_ch_p';
                    var reverseChargeNegativeSearchId = 'customsearch_il_tax_summary_reverse_ch_n';
                    var taxCodeSearchId = 'customsearch_il_tax_summary_tax_code';
                    var transactionSearchId = 'customsearch_il_tax_summary_transaction';
                    var nonDeductiblePositiveDataGrp = getNonDeductibleData(nondeductiblePositiveSearchId, transactionId);
                    var nonDeductibleNegativeDataGrp = getNonDeductibleData(nondeductibleNegativeSearchId, transactionId);
                    var reverseChargePositiveDataGrp = getReverseChargeData(reverseChargePositiveSearchId, transactionId);
                    var reverseChargeNegativeDataGrp = getReverseChargeData(reverseChargeNegativeSearchId, transactionId);
                    var transactionData = getTaxSummaryData(transactionSearchId, transactionId); // restituisce tutti i campi e i calori della SS i nomi degli attributi sono le etichette;
                    var transactionDataGrp = getTransactionTaxData(transactionSearchId, transactionId); // Identico a transactionData, ma con indice il valore del campo TAX_CODE_ID come elemento dell'array risultante
                    var taxCodes = getArrayByKey(transactionData, 'TAX_CODE_ID'); // restituisce l'elemento dell'array in base alla chiave predefinita (in questo caso 'TAX_CODE_ID')
                    var taxCodeData = getTaxSummaryData(taxCodeSearchId, taxCodes); // estraggo tutti i valori del TaxCode in base alla SS: customsearch_il_tax_summary_tax_code
                    var taxCodeDataGrp = mappedByField(taxCodeData, 'TAX_ID'); // stesso procedimento usato per la var transactionDataGrp, ma applicato a taxCodeData

                    log.debug('taxCodeDataGrp: ', JSON.stringify(taxCodeDataGrp));
                    log.debug('transactionDataGrp: ', JSON.stringify(transactionDataGrp));
                    log.debug('nonDeductibleNegativeDataGrp: ', JSON.stringify(nonDeductibleNegativeDataGrp));
                    log.debug('nonDeductiblePositiveDataGrp: ', JSON.stringify(nonDeductiblePositiveDataGrp));
                    // Estrazione dei parametri NON_DEDUCTIBLE_VAT_AMOUNT e REVERSE_CHARGE_VAT_AMOUNT dalle SS che abbiamo salvato
                    var nonDeductibleDataGrp = getNonDeductibleDataGrp(taxCodes, nonDeductiblePositiveDataGrp, nonDeductibleNegativeDataGrp);
                    var reverseChargeDataGrp = getReverseChargeDataGrp(taxCodes, reverseChargePositiveDataGrp, reverseChargeNegativeDataGrp);
                    // estraggo una serie di informazioni basate sull'oggetto di input:
                    /*
                    Es di output:
                        {
                            "33": {
                                "name": "E74EU",
                                "description": "Art74terEU",
                                "notionalTaxDebitAccount": "",
                                "isNonDeductible": false,
                                "isReverseCharge": false,
                                "rate": 0,
                                "currencyIsNotEur": false,
                                "nonDeductibleVatAmount": 0,
                                "deductibleVatAmount": 502,
                                "amount": "502.00",
                                "baseAmount": "502.00"
                            }
                        }
                    */
                    var taxSummaryObj = generateTaxSummaryObj({
                        reverseChargeDataGrp: reverseChargeDataGrp,
                        nonDeductibleDataGrp: nonDeductibleDataGrp,
                        transactionDataGrp: transactionDataGrp,
                        taxCodes: taxCodes
                    });
                    log.debug('taxSummaryObj: ' + taxSummaryObj);
                    // In pratica assegna direttamente i valori di un record, senza bisogno di caricarlo, ma semplicemente con un obj
                    record.submitFields({
                        type: transaction.type,
                        id: transactionId,
                        values: {
                            custbody_il_tax_summary_json: JSON.stringify(taxSummaryObj)
                        }
                    });
                    var transactionRecord = record.load({
                        type: transactionType,
                        id: transactionId
                    });
                    var numLines = transactionRecord.getLineCount({
                        sublistId: 'recmachcustrecord_il_tax_sum_line_transaction'
                    });
                    // elimina tutte le linee dal record
                    for (var i = numLines; i >= 0; i--) {
                        transactionRecord.removeLine({
                            sublistId: 'recmachcustrecord_il_tax_sum_line_transaction',
                            line: i
                        });
                    }
                    addTaxSummaryLines(transactionRecord, taxSummaryObj);
                    transactionRecord.save();
                } catch (error) {
                    log.debug('ERROR_IL_TAX_SUMMARY', error);
                    record.submitFields({
                        type: transactionType,
                        id: transactionId,
                        values: {
                            custbody_il_tax_summary_tech_memo: JSON.stringify(error)
                        }
                    });
                }
            }
        }
    }

    function getNonDeductibleData(nondeductibleSearchId, transactionId) {
        var nonDeductibleData = getTaxSummaryData(nondeductibleSearchId, transactionId);
        var nonDeductibleDataGrp = mappedByField(nonDeductibleData, 'TAX_ID');
        log.debug('nonDeductibleDataGrp: ', JSON.stringify(nonDeductibleDataGrp));
        return nonDeductibleDataGrp;
    }

    function getReverseChargeData(reverseChargeSearchId, transactionId) {
        var reverseChargeData = getTaxSummaryData(reverseChargeSearchId, transactionId);
        var reverseChargeDataGrp = mappedByField(reverseChargeData, 'TAX_ID');
        log.debug('reverseChargeDataGrp: ', JSON.stringify(reverseChargeDataGrp));
        return reverseChargeDataGrp;
    }

    function getTransactionTaxData(transactionSearchId, transactionId) {
        var transactionData = getTaxSummaryData(transactionSearchId, transactionId);
        var transactionDataGrp = mappedByField(transactionData, 'TAX_CODE_ID');
        log.debug('transactionDataGrp: ', JSON.stringify(transactionDataGrp));
        return transactionDataGrp;
    }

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
    function getAllResults(baseSearch, getResultsFromSavedSearch, internalid) {
        var searchResults = [];
        var start = 0;
        var partialResults = null;

        if (internalid) {
            var filters = baseSearch.filterExpression;
            if (filters.length > 0) {
                filters.push('AND');
            }
            filters.push(['internalid', 'anyof'].concat(internalid));
            log.debug('filters', filters);
            baseSearch.filterExpression = filters;
        }

        var baseSearchObj = baseSearch.run();
        var labelColums = {};
        // Assegna come indice l'etichetta del campo:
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

    function getTaxSummaryData(savedSearchId, internalid) {
        var searchObj = loadBaseSavedSearch(savedSearchId);
        var getResultsFromSavedSearch = function (el, columnResult, labelColums) {
            var retObj = {};
            for (var key in labelColums) {
                retObj[key] = el.getValue(columnResult[labelColums[key]]);
            }
            return retObj;
        };
        var results = getAllResults(searchObj, getResultsFromSavedSearch, internalid);
        log.debug('Result - getAllIdFromSavedSearch', results); // dovrebbe restituire gli Internal ID in un array
        return results;
    }

    function mappedByField(array, keyForGroup) { 
        // la funzione reduce in questo caso è molto diversa da quella applicata ad un semplice array, perchè questo è un oggetto.
        // Semplicifcando la funzione sostituisce l'indice dell'array con il valore corrispondente al campo chiave keyForGroup
        return array.reduce(function (agg, element) {
            if (element) {
                if (!agg[element[keyForGroup]]) {
                    agg[element[keyForGroup]] = element;
                }
            }
            return agg; // in pratica questa funzione crea un elemento dell'array con indice element[keyForGroup] e gli assegna l'oggetto 'element'
        }, {});
    }

    function getArrayByKey(array, key) {
        var newArray = [];
        for (var i = 0; i < array.length; i++) {
            var value = array[i][key];
            if (newArray.indexOf(value) < 0) {
                newArray.push(value);
            }
        }
        return newArray;
    }

    /* CLUSTINgata */
    function generateTaxSummaryObj(payload) {
        log.debug('generateTaxSummaryObj payload', payload);
        var reverseChargeDataGrp = payload.reverseChargeDataGrp;
        var nonDeductibleDataGrp = payload.nonDeductibleDataGrp;
        var transactionDataGrp = payload.transactionDataGrp;
        var taxCodes = payload.taxCodes;
        var taxSummaryObj = {};
        for (var i = 0; i < taxCodes.length; i++) {
            var taxCodeId = taxCodes[i];
            log.debug('taxCodeId: ', taxCodeId);
            log.debug('typeof taxSummaryObj[taxCodeId]', typeof taxSummaryObj[taxCodeId]);
            var currencyIsNotEur = transactionDataGrp[taxCodeId].CURRENCY_IS_NOT_EUR === 'T';
            var isNonDeductible = transactionDataGrp[taxCodeId].IS_NON_DEDUCTIBLE === 'T';
            var isReverseCharge = transactionDataGrp[taxCodeId].IS_REV_CHARGE;
            if (typeof taxSummaryObj[taxCodeId] === 'undefined') {
                taxSummaryObj[taxCodeId] = {};
                taxSummaryObj[taxCodeId].name = transactionDataGrp[taxCodeId].NAME;
                taxSummaryObj[taxCodeId].description = transactionDataGrp[taxCodeId].DESCRIPTION;
                taxSummaryObj[taxCodeId].notionalTaxDebitAccount = transactionDataGrp[taxCodeId].NOTIONAL_TAX_DEBIT_ACC;
                taxSummaryObj[taxCodeId].isNonDeductible = isNonDeductible;
                taxSummaryObj[taxCodeId].isReverseCharge = transactionDataGrp[taxCodeId].IS_REV_CHARGE;
                taxSummaryObj[taxCodeId].rate = parseFloat(transactionDataGrp[taxCodeId].RATE);
                taxSummaryObj[taxCodeId].currencyIsNotEur = (transactionDataGrp[taxCodeId].CURRENCY_IS_NOT_EUR === 'T');
            }

            var currentTaxAmount = parseFloat(transactionDataGrp[taxCodeId].AMOUNT_TAX).toFixed(2).toString();
            var isNonDeductibleVat = typeof nonDeductibleDataGrp[taxCodeId] !== 'undefined';
            if (isNonDeductibleVat && !isReverseCharge) {
                var nonDeductibleVatAmount = nonDeductibleDataGrp[taxCodeId].NON_DEDUCTIBLE_VAT_AMOUNT;
                taxSummaryObj[taxCodeId].nonDeductibleVatAmount = nonDeductibleVatAmount;
                taxSummaryObj[taxCodeId].deductibleVatAmount = roundNumber({
                    number: currentTaxAmount >= 0
                        ? currentTaxAmount - Math.abs(nonDeductibleVatAmount) : currentTaxAmount - nonDeductibleVatAmount
                });
                log.debug('taxSummaryObj[' + taxCodeId + '].deductibleVatAmount: ', taxSummaryObj[taxCodeId].deductibleVatAmount);
            }

            if (isReverseCharge && isNonDeductible) {
                var reverseChargeVatAmount = reverseChargeDataGrp[taxCodeId].REVERSE_CHARGE_VAT_AMOUNT;
                taxSummaryObj[taxCodeId].reverseCharge = {};
                taxSummaryObj[taxCodeId].reverseCharge.amount = reverseChargeVatAmount;
                taxSummaryObj[taxCodeId].reverseCharge.nonDeductibleVatAmount = reverseChargeVatAmount;
                taxSummaryObj[taxCodeId].reverseCharge.deductibleVatAmount = '0.00';
            }

            if (isReverseCharge && !isNonDeductible) {
                var reverseChargeVatAmount = reverseChargeDataGrp[taxCodeId].REVERSE_CHARGE_VAT_AMOUNT;
                taxSummaryObj[taxCodeId].reverseCharge = {};
                taxSummaryObj[taxCodeId].reverseCharge.amount = reverseChargeVatAmount;
                taxSummaryObj[taxCodeId].reverseCharge.nonDeductibleVatAmount = '0.00';
                taxSummaryObj[taxCodeId].reverseCharge.deductibleVatAmount = reverseChargeVatAmount;
            }

            if (currencyIsNotEur === true) {
                taxSummaryObj[taxCodeId].amount_EUR = transactionDataGrp[taxCodeId].TAX_AMOUNT_EUR;
                taxSummaryObj[taxCodeId].baseAmount_EUR = transactionDataGrp[taxCodeId].BASE_AMOUNT_EUR;
                taxSummaryObj[taxCodeId].amount = transactionDataGrp[taxCodeId].AMOUNT_TAX;
                taxSummaryObj[taxCodeId].baseAmount = transactionDataGrp[taxCodeId].BASE_AMOUNT_FC;
            } else {
                taxSummaryObj[taxCodeId].amount = currentTaxAmount;
                taxSummaryObj[taxCodeId].baseAmount = parseFloat(transactionDataGrp[taxCodeId].BASE_AMOUNT).toFixed(2).toString();
            }
        }
        return taxSummaryObj;
    }

    function roundNumber(params) {
        var number = params.number;
        var decimali = params.decimali || 2;
        var potenza10 = 1;
        for (var i = 0; i < decimali; i++) {
            potenza10 *= 10;
        }
        var numberShifted = Math.round(number * potenza10);
        return numberShifted / potenza10;
    }

    function addTaxSummaryLines(transactionRecord, taxSummaryObj) {
        var taxCodeKeys = Object.keys(taxSummaryObj);
        taxCodeKeys.forEach(function (taxCodeKey) {
            var numLinesCount = transactionRecord.getLineCount({
                sublistId: 'recmachcustrecord_il_tax_sum_line_transaction'
            });
            transactionRecord.insertLine({
                sublistId: 'recmachcustrecord_il_tax_sum_line_transaction',
                line: numLinesCount
            });
            transactionRecord.setSublistValue({
                sublistId: 'recmachcustrecord_il_tax_sum_line_transaction',
                fieldId: 'custrecord_il_tax_sum_line_tax_code',
                value: taxCodeKey,
                line: numLinesCount
            });

            if (taxSummaryObj[taxCodeKey].currencyIsNotEur) {
                transactionRecord.setSublistValue({
                    sublistId: 'recmachcustrecord_il_tax_sum_line_transaction',
                    fieldId: 'custrecord_il_tax_sum_line_tax_amount',
                    value: taxSummaryObj[taxCodeKey].amount_EUR,
                    line: numLinesCount
                });
                transactionRecord.setSublistValue({
                    sublistId: 'recmachcustrecord_il_tax_sum_line_transaction',
                    fieldId: 'custrecord_il_tax_sum_line_amount',
                    value: taxSummaryObj[taxCodeKey].baseAmount_EUR,
                    line: numLinesCount
                });
            } else {
                transactionRecord.setSublistValue({
                    sublistId: 'recmachcustrecord_il_tax_sum_line_transaction',
                    fieldId: 'custrecord_il_tax_sum_line_tax_amount',
                    value: taxSummaryObj[taxCodeKey].amount,
                    line: numLinesCount
                });
                transactionRecord.setSublistValue({
                    sublistId: 'recmachcustrecord_il_tax_sum_line_transaction',
                    fieldId: 'custrecord_il_tax_sum_line_amount',
                    value: taxSummaryObj[taxCodeKey].baseAmount,
                    line: numLinesCount
                });
            }
            if (taxSummaryObj[taxCodeKey].nonDeductibleVatAmount) {
                transactionRecord.setSublistValue({
                    sublistId: 'recmachcustrecord_il_tax_sum_line_transaction',
                    fieldId: 'custrecord_il_tax_sum_line_non_de_amount',
                    value: taxSummaryObj[taxCodeKey].nonDeductibleVatAmount,
                    line: numLinesCount
                });
            }
            if (taxSummaryObj[taxCodeKey].deductibleVatAmount) {
                transactionRecord.setSublistValue({
                    sublistId: 'recmachcustrecord_il_tax_sum_line_transaction',
                    fieldId: 'custrecord_il_tax_sum_line_deductible_am',
                    value: taxSummaryObj[taxCodeKey].deductibleVatAmount,
                    line: numLinesCount
                });
            }
            if (taxSummaryObj[taxCodeKey].reverseCharge && taxSummaryObj[taxCodeKey].reverseCharge.amount) {
                transactionRecord.setSublistValue({
                    sublistId: 'recmachcustrecord_il_tax_sum_line_transaction',
                    fieldId: 'custrecord_il_tax_sum_line_rev_ch_amount',
                    value: taxSummaryObj[taxCodeKey].reverseCharge.amount,
                    line: numLinesCount
                });
            }
            if (taxSummaryObj[taxCodeKey].reverseCharge && taxSummaryObj[taxCodeKey].reverseCharge.nonDeductibleVatAmount) {
                transactionRecord.setSublistValue({
                    sublistId: 'recmachcustrecord_il_tax_sum_line_transaction',
                    fieldId: 'custrecord_il_tax_sum_line_non_de_amount',
                    value: taxSummaryObj[taxCodeKey].reverseCharge.nonDeductibleVatAmount,
                    line: numLinesCount
                });
            }
            if (taxSummaryObj[taxCodeKey].reverseCharge && taxSummaryObj[taxCodeKey].reverseCharge.deductibleVatAmount) {
                transactionRecord.setSublistValue({
                    sublistId: 'recmachcustrecord_il_tax_sum_line_transaction',
                    fieldId: 'custrecord_il_tax_sum_line_deductible_am',
                    value: taxSummaryObj[taxCodeKey].reverseCharge.deductibleVatAmount,
                    line: numLinesCount
                });
            }
        });
    }

    function getNonDeductibleDataGrp(taxCodes, nonDeductiblePositiveDataGrp, nonDeductibleNegativeDataGrp) {
        var nonDeductibleDataGrp = {};
        taxCodes.forEach(function (taxId) {
            if (!nonDeductibleDataGrp[taxId]) {
                nonDeductibleDataGrp[taxId] = {};
                nonDeductibleDataGrp[taxId].NON_DEDUCTIBLE_VAT_AMOUNT = 0;
            }
            if (nonDeductiblePositiveDataGrp[taxId]) {
                nonDeductibleDataGrp[taxId].NON_DEDUCTIBLE_VAT_AMOUNT = roundNumber({
                    number: nonDeductibleDataGrp[taxId].NON_DEDUCTIBLE_VAT_AMOUNT
                        + +nonDeductiblePositiveDataGrp[taxId].NON_DEDUCTIBLE_VAT_AMOUNT
                });
            }
            if (nonDeductibleNegativeDataGrp[taxId]) {
                nonDeductibleDataGrp[taxId].NON_DEDUCTIBLE_VAT_AMOUNT = roundNumber({
                    number: nonDeductibleDataGrp[taxId].NON_DEDUCTIBLE_VAT_AMOUNT
                        + +nonDeductibleNegativeDataGrp[taxId].NON_DEDUCTIBLE_VAT_AMOUNT
                });
            }
        });
        log.debug('summ nonDeductibleDataGrp: ', JSON.stringify(nonDeductibleDataGrp));

        return nonDeductibleDataGrp;
    }

    function getReverseChargeDataGrp(taxCodes, reverseChargePositiveDataGrp, reverseChargeNegativeDataGrp) {
        var reverseChargeDataGrp = {};
        taxCodes.forEach(function (taxId) {
            if (!reverseChargeDataGrp[taxId]) {
                reverseChargeDataGrp[taxId] = {};
                reverseChargeDataGrp[taxId].REVERSE_CHARGE_VAT_AMOUNT = 0;
            }
            if (reverseChargePositiveDataGrp[taxId]) {
                reverseChargeDataGrp[taxId].REVERSE_CHARGE_VAT_AMOUNT = roundNumber({
                    number: reverseChargeDataGrp[taxId].REVERSE_CHARGE_VAT_AMOUNT
                        + +reverseChargePositiveDataGrp[taxId].REVERSE_CHARGE_VAT_AMOUNT
                });
            }
            if (reverseChargeNegativeDataGrp[taxId]) {
                reverseChargeDataGrp[taxId].REVERSE_CHARGE_VAT_AMOUNT = roundNumber({
                    number: reverseChargeDataGrp[taxId].REVERSE_CHARGE_VAT_AMOUNT
                        + +reverseChargeNegativeDataGrp[taxId].REVERSE_CHARGE_VAT_AMOUNT
                });
            }
        });
        log.debug('reverseChargeDataGrp: ', JSON.stringify(reverseChargeDataGrp));

        return reverseChargeDataGrp;
    }

    function getTransactionInfo(internalId, type) {
        var transactionInfo = search.lookupFields({
            type: type,
            id: internalId,
            columns: [
                'subsidiary'
            ]
        });
        return transactionInfo;
    }

    return {
        beforeLoad: beforeLoad,
        beforeSubmit: beforeSubmit,
        afterSubmit: afterSubmit
    };
});