/**
 *@NApiVersion 2.0
 *@NScriptType UserEventScript
 */
define(['N/record', 'N/search', '../utils/IL_commons'], function(record, search, ialCommons) {

    function beforeLoad(context) {
        
    }

    function beforeSubmit(context) {
        
    }

    function afterSubmit(context) {
        var IL_TASK_ERROR = 4;
        var taskRecord = context.newRecord;
        var serialNumber = taskRecord.getValue('custrecord_il_task_queue_serial_number');
        var status = taskRecord.getValue('custrecord_il_task_queue_status');
        if(IL_TASK_ERROR == status){
            var taskToChangeToStatusError = getTaskToProcessByProccessSerialNumber(serialNumber);
            taskToChangeToStatusError.forEach(function(el){
                record.submitFields({
                    type: "customrecord_il_task_queue",
                    id: el.internalid,
                    values: {
                        custrecord_il_task_queue_status:  IL_TASK_ERROR,
                        custrecord_il_task_queue_tech_memo: ''
                    }
                });
            });
        }
    }

    function getTaskToProcessByProccessSerialNumber(processSerialNumber) {
        var customrecord_il_task_queueSearchObj = search.create({
            type: "customrecord_il_task_queue",
            filters: [
                ["custrecord_il_task_queue_serial_number", "contains", processSerialNumber],
                "AND",
                ["isinactive", "is", "F"]
            ],
            columns: [
                search.createColumn({
                    name: "name",
                    sort: search.Sort.ASC,
                    label: "ID"
                }),
                search.createColumn({
                    name: "internalid",
                    label: "internalid"
                })
            ]
        });
        var getFirtTaskToProcess = function (el, columnResult, labelColums) {
            var result = {
                internalid: el.getValue(columnResult[labelColums['internalid']])
            }
            return result;
        };
        var firtTaskToProcessResults = ialCommons.getAllResults(customrecord_il_task_queueSearchObj, getFirtTaskToProcess);
        return firtTaskToProcessResults;
    }


    return {
        beforeLoad: beforeLoad,
        beforeSubmit: beforeSubmit,
        afterSubmit: afterSubmit
    }
});
