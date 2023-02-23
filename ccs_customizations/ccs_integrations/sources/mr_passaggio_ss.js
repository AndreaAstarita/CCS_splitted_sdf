/**
 * @NApiVersion 2.1
 * @NScriptType MapReduceScript
 * Task          Date                Author                                         Remarks
 * DT-0000      01 Enero 2022       name lastname <examle@gmail.com>       
*/
define(['N/file', 'N/https', 'N/sftp', 'N/search', 'N/record', 'N/runtime', 'N/task', 'N/log', 'N/error'],

    function(file, https, sftp, search, record, runtime, task, log, error) {
        function getInputData() {
            log.debug('SONO IN INPUT:');
            // customsearch_xml_vendor_bill_sftp
            /*
            return search.load({
                id: 'customsearch_itr_nd_stc_details'
            });
            */
            return search.create({
                type: record.Type.INVOICE,
                filters: [['status', search.Operator.IS, 'open']],
                columns: ['entity'],
                title: 'Open Invoice Search'
            });
        }

        function map(ctx) {
            log.debug('SONO NEL MAPPING:');
            var searchResult = JSON.parse(context.value);
            var invoiceId = searchResult.id;
            var entityId = searchResult.values.entity.value;

            log.debug({
                title: 'searchResult: ',
                details: searchResult
            });
            log.debug({
                title: 'invoiceId: ',
                details: invoiceId
            });
            log.debug({
                title: 'entityId: ',
                details: entityId
            });
        }
        function reduce(ctx) {}
        function summarize(summary) {}
        return {
            getInputData: getInputData,
            map: map,
            reduce: reduce,
            summarize: summarize
        };
    }
);