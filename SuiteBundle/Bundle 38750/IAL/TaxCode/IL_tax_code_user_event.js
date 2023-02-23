/**
 *@NApiVersion 2.0
 *@NScriptType UserEventScript
 */
define(['N/search'], function (search) {

    function beforeLoad(context) {

    }

    function beforeSubmit(context) {
        if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.COPY || context.type === context.UserEventType.EDIT) {
            var record = context.newRecord;
            var taxParent = record.getValue({
                fieldId: 'parent'
            });
            log.debug({
                title: 'taxParent',
                details: taxParent
            });
            if (taxParent) {
                var taxParentFields = search.lookupFields({
                    type: search.Type.SALES_TAX_ITEM,
                    id: taxParent,
                    columns: ['rate']
                });
                var rateTaxParent = parseFloat((taxParentFields.rate).replace('%',''))
                record.setValue({
                    fieldId: 'custrecord_il_notional_tax_rate',
                    value: rateTaxParent
                });
            }
        }
    }

    function afterSubmit(context) {

    }

    return {
        beforeLoad: beforeLoad,
        beforeSubmit: beforeSubmit,
        afterSubmit: afterSubmit
    }
});