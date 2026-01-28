// -------------------------------------------------------------------------------
// source files tracked by: COMMIT="e87ba5b298bd88b75192f780041191eced661744", TAG="e87ba5b298bd88b75192f780041191eced661744"
//    js\raw\ItalianAccountingLocalization\form\IL_HideFieldsIfNotIal.js
// -------------------------------------------------------------------------------


var FieldsToHideString = nlapiGetContext().getSetting('SCRIPT', 'custscript_clu_il_tohidefields');
var WorkOnlyForITSubsParam = nlapiGetContext().getSetting('SCRIPT', 'custscript_clu_il_only_it_subs');

var HideOnlyForNonITSubs = true;
if (WorkOnlyForITSubsParam){
    HideOnlyForNonITSubs = WorkOnlyForITSubsParam == 'T';
}

var HideFieldsIfNotIALBeforeLoad = function(type,form, request){

    nlapiLogExecution('AUDIT','HideFieldsIfNotIALBeforeLoad','Begin, type: ' + type);

    var currentSubsidiary = nlapiGetFieldValue('subsidiary');

    if (!currentSubsidiary){
        nlapiLogExecution('AUDIT','HideFieldsIfNotIALBeforeLoad','Dont have current subsidiary, returning: ' + type);
        return;
    }



    if (HideOnlyForNonITSubs) {

        try {
            var currentSubsidiaryRec = nlapiLookupField('subsidiary', currentSubsidiary, ['country']);
        } catch (exc) {
            nlapiLogExecution('ERROR','HideFieldsIfNotIALBeforeLoad','Cannot lookup subsidiary country, due to this exc ('+exc.toString()+'), returning: ' + type);
            return;
        }

        if (!currentSubsidiaryRec){
            nlapiLogExecution('AUDIT','HideFieldsIfNotIALBeforeLoad','Cannot lookup subsidiary country (lookup record is empty), returning: ' + type);
            return;
        }

        var currentSubsidiaryRec_Country = currentSubsidiaryRec['country'];

        if (currentSubsidiaryRec_Country == 'IT'){
            nlapiLogExecution('ERROR','HideFieldsIfNotIALBeforeLoad','current country, is IT ('+currentSubsidiaryRec_Country+'), returning: ' + type);
            return;
        }
    }

    if (!FieldsToHideString){
        nlapiLogExecution('AUDIT','HideFieldsIfNotIALBeforeLoad','Fields to hide not specified, returning: ' + type + ' FieldsToHideString: ' + FieldsToHideString);
        return;
    }

    try {
        var FieldsToHide = JSON.parse(FieldsToHideString);
    } catch (exc) {
        nlapiLogExecution('ERROR','HideFieldsIfNotIALBeforeLoad','Cannot lookup subsidiary country, due to this exc ('+exc.toString()+'), returnin, FieldsToHideStringg: ' + FieldsToHideString);
        return;
    }

    if (!FieldsToHide.body){
        nlapiLogExecution('ERROR','HideFieldsIfNotIALBeforeLoad','Fields to hide not contains body: ' + type + ' FieldsToHideString: ' + FieldsToHideString);
        return;
    }

    if (!FieldsToHide.sublist){
        nlapiLogExecution('ERROR','HideFieldsIfNotIALBeforeLoad','Fields to hide not contains sublist: ' + type + ' FieldsToHideString: ' + FieldsToHideString);
        return;
    }

    nlapiLogExecution('AUDIT','HideFieldsIfNotIALBeforeLoad','Fields to hide FieldsToHide.body: ' + JSON.stringify(FieldsToHide.body));
    nlapiLogExecution('AUDIT','HideFieldsIfNotIALBeforeLoad','Fields to hide FieldsToHide.body.length: ' + FieldsToHide.body.length);

    var ExcludingFromHidingFields = [];

    for (var i=0; i < FieldsToHide.body.length; i++){

        var FieldToHide = FieldsToHide.body[i];

        nlapiLogExecution("DEBUG", "HideFieldsIfNot IALBeforeLoad details", 'going to hide field with label: ' + FieldToHide.fldlabel, ' id: ' + FieldToHide.fldid);

        var NSField = nlapiGetField(FieldToHide.fldid);
        if (ExcludingFromHidingFields.indexOf(FieldToHide.fldid) == -1){
            if (NSField != null) {
                nlapiLogExecution("DEBUG", "HideFieldsIfNot IALBeforeLoad details", '('+FieldToHide.fldlabel+') exist: going to hidden');
                NSField.setDisplayType('hidden');
            }
        }
        else {
            nlapiLogExecution("DEBUG", "HideFieldsIfNot IALBeforeLoad details", 'avoiding ('+FieldToHide.fldlabel+') hide');
        }
    }

    nlapiLogExecution('AUDIT','HideFieldsIfNotIALBeforeLoad','sublist to hide FieldsToHide.sublist: ' + JSON.stringify(FieldsToHide.sublist));
    nlapiLogExecution('AUDIT','HideFieldsIfNotIALBeforeLoad','sublist to hide FieldsToHide.sublist.length: ' + FieldsToHide.sublist.length);

    for (var i = 0; i < FieldsToHide.sublist.length; i++) {

        var SublistToHide = FieldsToHide.sublist[i];

        if (form.getSubList(SublistToHide)) {
            nlapiLogExecution("DEBUG", "hideAllIALSublit_BeforeLoad", "going to hide sublist: " + SublistToHide);
            form.getSubList(SublistToHide).setDisplayType('hidden');
        }
    }

    nlapiLogExecution('AUDIT','HideFieldsIfNotIALBeforeLoad','End, type: ' + type);

};