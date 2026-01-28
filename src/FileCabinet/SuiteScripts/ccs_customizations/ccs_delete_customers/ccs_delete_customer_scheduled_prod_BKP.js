/**
 * @NApiVersion 2.x
 * @NScriptType MapReduceScript
 * @NModuleScope SameAccount
 */
define(['N/format', 'N/search', 'N/log', 'N/runtime', 'N/record', 'N/file'], function (format, search, log, runtime, record, file) {

    return {
        getInputData: getInputData,
        map: map
    }


    function getInputData() {

        try {

            var scriptObj = runtime.getCurrentScript();
            var internalidSavedSearch = scriptObj.getParameter({
                name: 'custscript_ss_list_customer' //todo creare parametro
            });

            //recupero customer da cancellare tramite saved search
            var aCustomers = getTransactionCustomer(internalidSavedSearch);
            log.debug({
                title: 'getInputData: customers: ',
                details: JSON.stringify(aCustomers)
            });

            return aCustomers;


        } catch (ex) {

            log.error({
                title: 'getInputData: error retrieving Customer to delete',
                details: ex
            });
        }

    }


    function getTransactionCustomer(internalidSavedSearch) {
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
                    oResult.internalIdCustomer = partialResults[i].getValue({
                        name: 'internalid'
                       // ,summary: "GROUP"
                    });
                    aResults.push(oResult);
                }
                start += 1000;
            }
        } while (partialResults && partialResults.length >= 1000 && aResults.length < 10000);

        return aResults;
    }

    function map(context) {

        try {

            var data = JSON.parse(context.value); //read the data
            log.debug({
                title: 'map: data ',
                details: data
            });
            log.debug({
                title: 'map: delete Customer with ID ',
                details: data.internalIdCustomer
            });


                    record.delete({
                        type: record.Type.CUSTOMER,
                        id: data.internalIdCustomer,
                    });

            }

          catch
            (ex) {

            errorLog = ex;
            log.error({
                title: 'map: error delete Customer with ID '+ data.internalIdCustomer,
                details: ex
            });
        }
    }
});