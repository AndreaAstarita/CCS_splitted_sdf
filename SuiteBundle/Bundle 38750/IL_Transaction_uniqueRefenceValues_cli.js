/**
 *@NApiVersion 2.0
 *@NScriptType ClientScript
 */
define(['N/currentRecord', 'N/search', 'N/format', 'N/runtime'], function(currentRecord, search, format, runtime) {
    function saveRecord(context) {
        var isOW = runtime.isFeatureInEffect({
            feature: 'SUBSIDIARIES'
        });

        if (isOW) {
            var subsidiary = context.currentRecord.getValue('subsidiary');
            var searchVals = search.lookupFields({
                type: 'subsidiary',
                id: subsidiary,
                columns: ['custrecord_clu_il_subsidiary']
            });
            var isIalSubsidiary = searchVals.custrecord_clu_il_subsidiary;

            if (isIalSubsidiary === false) {
                return true;
            }
        }

        var recordForm = currentRecord.get();
        var referenceNum = recordForm.getValue('custbody_clu_il8');
        var referenceDate = recordForm.getValue('custbody_clu_il7');
        var tranDate = recordForm.getValue('trandate');
        var vendor = recordForm.getValue('entity');
        var incorrectRefDate = false;
        var incorrectRefNum = false;

        if (referenceDate) {
            var formattedRefDate = format.format({
                value: referenceDate, type: format.Type.DATE
            });
            var formattedTranDate = format.format({
                value: tranDate, type: format.Type.DATE
            });
            if (referenceDate > tranDate) {
                incorrectRefDate = true;
            }
        }

        if (referenceNum) {
            var filters = [
                ['type', 'anyof', 'VendBill', 'VendCredit'],
                'AND',
                ['entity', 'anyof', vendor],
                'AND',
                ['custbody_clu_il8', 'is', referenceNum]
            ];

            if (recordForm && recordForm.id) {
                filters.push('AND');
                filters.push(['internalid', 'noneof', [recordForm.id]]);
            }

            var refNums = search.create({
                type: 'transaction',
                filters: filters,
                columns: ['internalid']
            });

            var transNums = refNums.runPaged().count;

            if (transNums > 0) {
                incorrectRefNum = true;
            }
        }

        if (incorrectRefDate && incorrectRefNum) {
            return confirm('You entered an invalid Reference Date and Reference #. Reference Date (' + formattedRefDate + ') is greater than transaction date (' + formattedTranDate + '). Reference # is alredy used for the same vendor. Would you like to continue?');
        } if (incorrectRefDate) {
            return confirm('You entered an invalid Reference Date. Reference Date (' + formattedRefDate + ') is greater than transaction date (' + formattedTranDate + '). Would you like to continue?');
        } if (incorrectRefNum) {
            return confirm('You entered an invalid Reference #. Reference # is alredy used for the same vendor. Would you like to continue?');
        }
        return true;
    }

    return {
        saveRecord: saveRecord
    };
});
