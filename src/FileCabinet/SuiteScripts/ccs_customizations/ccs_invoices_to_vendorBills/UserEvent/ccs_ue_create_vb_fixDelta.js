/* eslint-disable brace-style */
/* eslint-disable no-unused-vars */
/**
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(['N/log', 'N/record', 'N/runtime', 'N/search', 'N/task'],
    /**
     * @param {log} log
     */
    (log, record, runtime, search, task) => {
        /**
         * Defines the function definition that is executed before record is loaded.
         * @param {Object} scriptContext
         * @param {Record} scriptContext.newRecord - New record
         * @param {string} scriptContext.type - Trigger type; use values from the context.UserEventType enum
         * @param {Form} scriptContext.form - Current form
         * @param {ServletRequest} scriptContext.request - HTTP request information sent from the browser for a client action only.
         * @since 2015.2
         */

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
                vendorSearchObj.run().each(function(result) {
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
                customerSearchObj.run().each(function(result) {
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
        const beforeLoad = (scriptContext) => {

        };


        /**
         * Defines the function definition that is executed after record is submitted.
         * @param {Object} scriptContext
         * @param {Record} scriptContext.newRecord - New record
         * @param {Record} scriptContext.oldRecord - Old record
         * @param {string} scriptContext.type - Trigger type; use values from the context.UserEventType enum
         * @since 2015.2
         */
        const afterSubmit = (scriptContext) => {
            /*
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
            */
            let scriptObj = runtime.getCurrentScript();
            var mrTask = task.create({
                taskType: task.TaskType.MAP_REDUCE,
                scriptId: scriptObj.getParameter({ name: 'custscript_mr_script' }),
                deploymentId: scriptObj.getParameter({ name: 'custscript_mr_deployment_script' }),
                params: {
                    custscript_recordid: scriptContext.newRecord.id,
                    custscript_recordtype_mr: scriptObj.getParameter({ name: 'custscript_bill_type' })
                }
            });
            var itemTaskId = mrTask.submit();
            log.debug({
                title: 'Schedule Scripts',
                details: 'itemTaskId: ' + itemTaskId
            });
            log.debug({
                title: 'PARAMETRI PASSATI:',
                details: 'custscript_recordid: ' + scriptContext.newRecord.id
                + '\ncustscript_recordtype_mr: ' + scriptObj.getParameter({ name: 'custscript_bill_type' })
            });
        };

        return {
            beforeLoad,
            // beforeSubmit,
            afterSubmit
        };
    });