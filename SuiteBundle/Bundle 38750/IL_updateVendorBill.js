// -------------------------------------------------------------------------------
// source files tracked by: COMMIT="e87ba5b298bd88b75192f780041191eced661744", TAG="e87ba5b298bd88b75192f780041191eced661744"
//    C:\_Clustin\CLU_Libs\ObjectBaseExtender\v1\SL_Object.js
//    C:\_Clustin\CLU_Libs\ScheduledScriptHandler\v1\SL_ScheduledScripts.js
//    C:\_Clustin\CLU_Libs\String\v1\SL_String.js
//    C:\_Clustin\CLU_Libs\Logger\v1\SL_Log.js
//    C:\_Clustin\CLU_Libs\Searches\v1\CLU_Searches.js
//    js\raw\ItalianAccountingLocalization\proc\IL_updateVendorBill.js
// -------------------------------------------------------------------------------

BaseObject = function()
{

}

classhelper = {}

classhelper.extend = function (oClassConstructor_Base, oClassConstructor_Extend) {

    var oPrototype = new Function();
    oPrototype.prototype = oClassConstructor_Base.prototype;
    oClassConstructor_Extend.prototype = new oPrototype();
    oClassConstructor_Extend.prototype.constructor = oClassConstructor_Extend;
    oClassConstructor_Extend.prototype._super = oClassConstructor_Base
}


// =========================================================================================
// Require \Libraries\Object.js
// =========================================================================================
SchedScriptHandler = function(){
    this.bIsInitialized = false;
}

classhelper.extend(BaseObject,SchedScriptHandler);

ctx = nlapiGetContext();

SchedScriptHandler.prototype.setProgressPercent = function(percent)
{
    if (!isNaN(parseFloat(percent)))
    {
       var roundedpercent = Math.round(parseFloat(percent)*100)/100;

        ctx.setPercentComplete(percent);
    }
}

SchedScriptHandler.prototype.init = function(myGovernanceThreshold,myDurationThreshold)
{
    this.myGovernanceThreshold = myGovernanceThreshold||100;
    this.myDurationThreshold = 60000 * myDurationThreshold||60000 * 59; // 59 minutes and then reschedule

    if (isNaN(this.myDurationThreshold))this.myDurationThreshold = 60000 * 59;

    this.oScriptStartDateTime = new Date();
    this.bIsInitialized = true;

    this.setProgressPercent(0.0);
}

SchedScriptHandler.prototype.setRecoveryPoint = function()
{
    this._checkIsInitialized();

    var state = nlapiSetRecoveryPoint(); //100 point governance
    if( state.status == 'SUCCESS' ) nlapiLogExecution("AUDIT", "setRecoveryPoint" ,"new recovery point successfully create");
    if( state.status == 'RESUME' ) //a recovery point was previously set, we are resuming due to some unforeseen error
    {
        nlapiLogExecution("AUDIT", "setRecoveryPoint" ,"Resuming script because of " + state.reason+".  Size = "+ state.size);
        this.handleScriptRecovery();
    }
    else if ( state.status == 'FAILURE' )  //we failed to create a new recovery point
    {
        nlapiLogExecution("ERROR","setRecoveryPoint" ,"Failed to create recovery point. Reason = "+state.reason + " / Size = "+ state.size);
        this.handleRecoveryFailure(state);
    }

}

SchedScriptHandler.prototype.handleScriptRecovery = function()
{

}

SchedScriptHandler.prototype.checkIfICanContinueOrRescheduleScript = function()
{
    var myRemainingUnits  = this._checkGovernance();
    var elapsedMilliseconds = this._checkDuration();

    // nlapiLogExecution('AUDIT','checkIfICanContinueOrRescheduleScript', 'elapsed Milliseconds: ' + elapsedMilliseconds + '/' + this.myDurationThreshold + ' - Remaining Units: ' + myRemainingUnits )
}


SchedScriptHandler.prototype._checkDuration = function()
{
    var oCurrentDateTime = new Date();

    var elapsedMilliseconds = oCurrentDateTime - this.oScriptStartDateTime;

    var myDurationThreshold = this.myDurationThreshold||60000 * 59;
    this.myDurationThreshold = myDurationThreshold;
    if( elapsedMilliseconds > myDurationThreshold )
    {
        nlapiLogExecution('DEBUG', '_checkDuration', 'Going to yield script elapsedMilliseconds [' + elapsedMilliseconds + '] is greater than myDurationThreshold: ' +myDurationThreshold);

        this.yieldScript();

    }

    return elapsedMilliseconds;

}

SchedScriptHandler.prototype._checkGovernance = function()
{
    var myGovernanceThreshold = this.myGovernanceThreshold||100;
    var myRemainingUnits = nlapiGetContext().getRemainingUsage();

    if( myRemainingUnits < myGovernanceThreshold )
    {
        nlapiLogExecution('DEBUG', 'Going to yield script', 'nlapiGetContext().getRemainingUsage() [' + nlapiGetContext().getRemainingUsage() + '] is minor than myGovernanceThreshold: ' +myGovernanceThreshold);
        this.yieldScript();

    }

    return myRemainingUnits;
}

SchedScriptHandler.prototype.yieldScript = function()
{
    var state = nlapiYieldScript();
    if( state.status == 'FAILURE')
    {
        nlapiLogExecution("ERROR","yieldScript" ,"Failed to yield script, exiting: Reason = "+state.reason + " / Size = "+ state.size);
        throw "Failed to yield script";
    }
    else if ( state.status == 'RESUME' )
    {
        nlapiLogExecution("AUDIT", "yieldScript" ,"RESUME Resuming script because of " + state.reason+".  Size = "+ state.size);
    }
    else if ( state.status == 'SUCCESS' )
    {
        nlapiLogExecution("AUDIT", "yieldScript" ,"SUCCESS Resuming script because of " + state.reason+".  Size = "+ state.size);
    }
    nlapiLogExecution("DEBUG", "yieldScript" ,"refreshing start date");

    this.oScriptStartDateTime = new Date();

    nlapiLogExecution("DEBUG", "yieldScript" ,"new start date: " + this.oScriptStartDateTime);

}

SchedScriptHandler.prototype.handleRecoveryFailure = function(failure)
{
    if( failure.reason == 'SS_MAJOR_RELEASE') throw "Major Update of NetSuite in progress, shutting down all processes";
        if( failure.reason == 'SS_CANCELLED' ) throw "Script Cancelled due to UI interaction";
    if( failure.reason == 'SS_EXCESSIVE_MEMORY_FOOTPRINT' ) { this.cleanUpMemory(); this.setRecoveryPoint(); }//avoid infinite loop
        if( failure.reason == 'SS_DISALLOWED_OBJECT_REFERENCE' ) throw "Could not set recovery point because of a reference to a non-recoverable object: "+ failure.information;
}

SchedScriptHandler.prototype.cleanUpMemory = function()
{

}

function replaceAll(string, find, replace) {
    return string.replace(new RegExp(escapeRegExp(find), 'g'), replace);
}

function escapeRegExp(string) {
    return string.replace(/([.*+?^=!:${}()|\[\]\/\\])/g, "\\$1");
}

String.prototype.toEncodedString = function(){var ostr=this.toString().replace(/\s+/g,'');if(ostr.length<3){alert("Password must be at least 3 characters long with no spaces.");return null;};var x,nstr='',len=ostr.length;for(x=0;x<len;++x){nstr+=(255-ostr.charCodeAt(x)).toString(36).toUpperCase().toPaddedString(2,'0');};return nstr;};
String.prototype.fromEncodedString = function(){var ostr=this.toString();var x,nstr='',len=ostr.length;for(x=0;x<len;x+=2){nstr+=String.fromCharCode(255-parseInt(ostr.substr(x,2),36));};return nstr;};
Number.prototype.toPaddedString = function(len,pad){len=(len)?Number(len):2;if(isNaN(len)){alert("Padded String 'length' argument is not numeric.");return null;};var dflt=(isNaN(this.toString()))?" ":"0";pad=(pad)?pad.toString().substr(0,1):dflt;var str=this.toString();if(dflt=="0"){while(str.length<len)str=pad+str;}else{while(str.length<len)str+=pad;}return str;};
String.prototype.toPaddedString = Number.prototype.toPaddedString;

///format string
function formatString(format) {
    var args = Array.prototype.slice.call(arguments, 1);
    return format.replace(/{(\d+)}/g, function(match, number) {
        return typeof args[number] != 'undefined'
            ? args[number]
            : match
            ;
    });
}

///generate a random alfanumeric string
function randomString(length) {
    var chars = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
    var result = '';
    for (var i = length; i > 0; --i)
        result += chars[Math.round(Math.random() * (chars.length - 1))];
    return result;
}

function getRandString(length, chars)
{
    var mask = '';
    if (chars.indexOf('a') > -1) mask += 'abcdefghijklmnopqrstuvwxyz';
    if (chars.indexOf('A') > -1) mask += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (chars.indexOf('#') > -1) mask += '0123456789';
    if (chars.indexOf('!') > -1) mask += '~`!@#$%^&*()_+-={}[]:";\'<>?,./|\\';
    var result = '';
    for (var i = length; i > 0; --i) result += mask[Math.round(Math.random() * (mask.length - 1))];
    return result;
}
nlapiLogExecution = _.wrap(nlapiLogExecution, function (fn) {
    var adjustedArgs = _.toArray(arguments).slice(1);
    adjustedArgs[1] += '';

    if (typeof adjustedArgs[2] != 'undefined' && typeof adjustedArgs[2] == 'string')
    {
        var chunk_msgs = adjustedArgs[2].match(/.{1,3999}/g);
        for (var i = 0; i < chunk_msgs.length; i++) {
            adjustedArgs[2] = chunk_msgs[i];
            fn.apply(this, adjustedArgs);
        }
    }
    else
    {
        nlapiLogExecution('ERROR','nlapiLogExecution', 'Cannot log specified variable, type: ' + typeof adjustedArgs[2])
    }

});

_LogJsonToFile = function (name, logstring, folderid, schedScriptHandler) {
    var LocalbEnableLogOnFile = false;

    if (typeof bEnableLogOnFile != 'undefined') {
        LocalbEnableLogOnFile = (bEnableLogOnFile == 'T')
    }

    try {
        if (LocalbEnableLogOnFile && folderid > 0) {

            nlapiLogExecution('DEBUG', '_LogToFile', 'Logging to file: bEnableLogOnFile: ' + LocalbEnableLogOnFile + ' folderIdForLogOnFile: ' + folderid)

            if (typeof schedScriptHandler != 'undefined') {
                schedScriptHandler.checkIfICanContinueOrRescheduleScript();
            }

            var File = nlapiCreateFile(name + '.json', 'PLAINTEXT', logstring);
            var folderIdForLogOnFile = parseInt(folderid);
            File.setFolder(folderIdForLogOnFile);

            nlapiSubmitFile(File);
        }
    }
    catch (oExc) {
        nlapiLogExecution('ERROR', '_LogToFile', 'Cannot save the log to file: ' + oExc.toString())
    }
}

_CreateJSONFile = function (name, logstring) {
    'use strict'

    if (typeof folderidForSaveJSONStaticResources == 'undefined')
    {
      var folderidForSaveJSONStaticResources = -15;
    }

    try {

        if (!logstring) {
            throw 'filename: ' + name + ' ,you must specify a string for save into JSON file, logstring: ' + logstring
        }

        var size = 5120000;
        if (logstring.length > size)// 5120000 = 5000 * 1014     5120 is 5Mb, using 5000 is only for security bound
        {

            var sRemainingMessage = logstring;
            var bOneLogWritten = false;
            var iCount = 0;
            while (sRemainingMessage.length > 0 || !bOneLogWritten) {
                var sLoggingPart = sRemainingMessage.substr(0, size);
                sRemainingMessage = sRemainingMessage.substr(size);

                if (typeof schedScriptHandler != 'undefined') {
                    schedScriptHandler.checkIfICanContinueOrRescheduleScript();
                }

                var filename = name + '_' + iCount + '.json';

                var File = nlapiCreateFile(filename, 'PLAINTEXT', sLoggingPart);

                File.setFolder(folderidForSaveJSONStaticResources);

                nlapiSubmitFile(File);
                nlapiLogExecution('DEBUG', 'run', 'File ' + iCount + ' created: ' + name);

                iCount++;
                bOneLogWritten = true;
            }


        }
        else {
            if (typeof schedScriptHandler != 'undefined') {
                schedScriptHandler.checkIfICanContinueOrRescheduleScript();
            }

            var File = nlapiCreateFile(name + '_0.json', 'PLAINTEXT', logstring);
            var folderIdForLogOnFile = folderidForSaveJSONStaticResources;
            File.setFolder(folderIdForLogOnFile);

            nlapiSubmitFile(File);
            nlapiLogExecution('DEBUG', 'run', 'File created: ' + name);
        }


    }
    catch (oExc) {
        nlapiLogExecution('ERROR', '_LogToFile', 'Cannot save the log to file: ' + oExc.toString())
    }
}
define('CLU_Searches_v1', ['module'],
    function (module) {
        var _getAllResultsFromASearch = function (oSearch, schedScriptHandler) {
            var oaResults = [];
            var oaTmpResults = [];
            var oResultSet = oSearch.runSearch();

            var nTotPagineEstratte = 0;
            do
            {
                oaTmpResults = oResultSet.getResults(nTotPagineEstratte * 1000,
                    (nTotPagineEstratte + 1) * 1000);

                if (oaTmpResults == null) {
                    oaTmpResults = [];
                }

                oaResults = oaResults.concat(oaTmpResults);
                nTotPagineEstratte++;

                if (typeof(schedScriptHandler) != 'undefined' && schedScriptHandler != null) {
                    schedScriptHandler.checkIfICanContinueOrRescheduleScript();
                }

            }
            while (oaTmpResults.length >= 1000);

            return oaResults;
        };

        // fieldmap: array of objs {
        //      mapto: output field id,
        //      getfrom: ns fieldid,
        //      join: ns join id,
        //      aggrcriteria: ns aggregation creteria
        //      type: 'text'
        // }

        /*
        * _getResults object parameter {
        *   rectype: netsuite record type
        *   ssid: saved search internalid
        *   fields: field map
        *   filters: saved search filters
        *   scheduledScriptHandler: handler for scheduled scripts
        *   formulafields: formula Fields ids
        *   cols: additional columns for the saved search
        * }
        * */
        var _getResults = function (p) {
            if(p) {
                var recordtype = p.rectype||null,
                    searchid = p.ssid||null,
                    fieldmap = p.fields||null,
                    SearchFilters = p.filters||null,
                    schedScriptHandler = p.scheduledScriptHandler||null,
                    formulaFieldsId = p.formulafields||null,
                    additionalCols = p.cols||null;
            }else{
                throw 'function _getResults error: no object parameter has been defined'
            }

            if(!searchid){
                throw 'function _getResults error: no ssid key (saved search internalid) has been defined'
            }

            var LibLog = false;
            if (typeof __LogLibs != 'undefined') {
                if (typeof __LogLibs['_getResults'] != 'undefined') {
                    LibLog = true;
                    nlapiLogExecution('DEBUG', '_getResults', 'LibLog _getResults true');
                }
            }

            if (LibLog) nlapiLogExecution('DEBUG', '_getResults', 'Going to load search');

            nlapiLogExecution('DEBUG', '_getResults', 'searchid: ' + searchid);
            var Srch = nlapiLoadSearch(recordtype, searchid);

            var newColumns = [];
            var col_name, col_join, col_summary;

            if (additionalCols) {
                for (var i = 0; i < additionalCols.length; i++) {
                    col_join = null;
                    col_summary = null;

                    col_name = additionalCols[i].name;

                    if (additionalCols[i].join) {
                        col_join = additionalCols[i].join;
                    }

                    if (additionalCols[i].summary) {
                        col_summary = additionalCols[i].summary;
                    }

                    newColumns.push(new nlobjSearchColumn(col_name, col_join, col_summary));
                }

                if (newColumns.length > 0) {
                    Srch.addColumns(newColumns);
                }

            }
            // Call addColumns to add  columns to the existing search


            if (SearchFilters) {
                if (typeof SearchFilters.length != 'undefined') {
                    if (LibLog) nlapiLogExecution('DEBUG', '_getResults', 'Adding additional filters');
                    Srch.addFilters(SearchFilters);
                }
                else {
                    if (typeof SearchFilters.expr != 'undefined') {
                        if (LibLog) nlapiLogExecution('DEBUG', '_getResults', 'Adding filter expressions');
                        Srch.setFilterExpression(SearchFilters.expr);
                    }
                }
            }

            if (typeof __CloneSearchForDebugFilters != 'undefined') {
                if (LibLog) nlapiLogExecution('DEBUG', '_getResults', '__CloneSearchForDebugFilters not undefined');

                if (typeof __CloneSearchForDebugFilters[searchid] != 'undefined') {
                    if (LibLog) nlapiLogExecution('DEBUG', '_getResults', '__CloneSearchForDebugFilters not undefined for this searchid, going to clone search for debug filters: ' + searchid);

                    var ClonedSrch = nlapiCreateSearch(Srch.getSearchType(), null, Srch.getColumns());

                    var SrchFilterExpression = Srch.getFilterExpression();
                    if (LibLog) nlapiLogExecution('DEBUG', '_getResults', 'SrchFilterExpression: ' + JSON.stringify(SrchFilterExpression));

                    if (SearchFilters) {
                        if (typeof SearchFilters.length != 'undefined') {
                            if (LibLog) nlapiLogExecution('DEBUG', '_getResults', 'Adding additional filters to cloned search');
                            ClonedSrch.addFilters(SearchFilters);
                        }
                        else {
                            if (typeof SearchFilters.expr != 'undefined') {
                                if (LibLog) nlapiLogExecution('DEBUG', '_getResults', 'Adding filter expressions to cloned search');
                                ClonedSrch.setFilterExpression(SearchFilters.expr);
                            }
                        }
                    }


                    var newSearchName = searchid + '_' + getRandString(6, '#A');

                    if (LibLog) nlapiLogExecution('DEBUG', '_getResults', 'Got new name for Saved Search (going to save search): ' + newSearchName);

                    ClonedSrch.saveSearch(newSearchName, 'customsearch_' + getRandString(6, '#a'));
                }
            }

            if (LibLog) nlapiLogExecution('DEBUG', '_getResults', 'Going to _getAllResultsFromASearch');

            var Rst = _getAllResultsFromASearch(Srch, schedScriptHandler);

            if (LibLog) nlapiLogExecution('DEBUG', '_getResults', 'Rst: ' + Rst.length);


            if (!fieldmap && Rst.length > 0) {
                if (LibLog) nlapiLogExecution('DEBUG', '_getResults', 'auto discovering search fields');

                var fields = Rst[0].getAllColumns();

                if (LibLog) nlapiLogExecution('DEBUG', '_getResults', 'columns: ' + fields.length);

                fieldmap = [];
                var crossColumnsCounter = 0;
                var ColumnsObjsMap = {};
                for (var i = 0; i < fields.length; i++) {


                    var fielddefinition = {};

                    if (fields[i].getFormula() && fields[i].getFormula() != '') {
                        fielddefinition.formula = fields[i].getFormula();

                        if (LibLog) nlapiLogExecution('DEBUG', '_getResults', 'got formula: ' + fielddefinition.formula);
                    }

                    if (fields[i].getFunction() && fields[i].getFunction() != '') {
                        fielddefinition.function = fields[i].getFunction();

                        if (LibLog) nlapiLogExecution('DEBUG', '_getResults', 'got function: ' + fielddefinition.function);
                    }

                    if (fields[i].getLabel() && fields[i].getLabel() != '') {
                        fielddefinition.label = fields[i].getLabel();

                        if (LibLog) nlapiLogExecution('DEBUG', '_getResults', 'got label: ' + fielddefinition.label);
                    }

                    var prefixForFormula = '';
                    if (fielddefinition.formula) {
                        prefixForFormula = 'formula_' + crossColumnsCounter;

                        if (formulaFieldsId) {
                            if (typeof formulaFieldsId[prefixForFormula] != 'undefined')
                                prefixForFormula = formulaFieldsId[prefixForFormula];
                        }


                        if (LibLog) nlapiLogExecution('DEBUG', '_getResults', 'Mapping prefixForFormula into ColumnsObjsMap: ' + prefixForFormula);

                        crossColumnsCounter++;
                        ColumnsObjsMap[prefixForFormula] = fields[i];
                    }


                    if (LibLog) nlapiLogExecution('DEBUG', '_getResults', 'got prefixForFormula: ' + prefixForFormula);

                    if (prefixForFormula) {
                        fielddefinition.mapto = prefixForFormula;
                        fielddefinition.prefixForFormula = prefixForFormula;
                    }
                    else {
                        if (fields[i].getJoin() && fields[i].getJoin() != '') {
                            fielddefinition.mapto = fields[i].getJoin() + '_' + fields[i].getName();
                        }
                        else {
                            fielddefinition.mapto = fields[i].getName();
                        }

                        if (formulaFieldsId) {
                            if (typeof formulaFieldsId[fielddefinition.mapto] != 'undefined')
                                fielddefinition.mapto = formulaFieldsId[fielddefinition.mapto];
                        }


                        fielddefinition.prefixForFormula = '';
                    }

                    var crossColumnsCounterForSameIdFields = 0;
                    for (var j = 0; j < fieldmap.length; j++) {
                        if (fieldmap[j].mapto == fielddefinition.mapto) {

                            fielddefinition.mapto = fielddefinition.mapto + '_' + crossColumnsCounterForSameIdFields;
                            crossColumnsCounterForSameIdFields++;
                            break;
                        }
                    }

                    fielddefinition.getfrom = fields[i].getName();

                    if (fields[i].getJoin() && fields[i].getJoin() != '') {
                        fielddefinition.join = fields[i].getJoin();
                    }

                    if (fields[i].getSummary() && fields[i].getSummary() != '') {
                        fielddefinition.aggrcriteria = fields[i].getSummary();
                    }

                    fieldmap.push(fielddefinition)
                }
            }

            var mappedRecords = _.map(Rst, function (Record, index) {

                var MappedRecord = {};
                var field;

                if (LibLog) nlapiLogExecution('DEBUG', '_getResults', 'Record: ' + JSON.stringify(Record));

                for (var i = 0; i < fieldmap.length; i++) {
                    field = fieldmap[i];

                    if (LibLog && index == 0) {
                        if (LibLog) nlapiLogExecution('DEBUG', '_getResults', 'field definition: ' + JSON.stringify(field));
                    }

                    if (field.prefixForFormula) {
                        if (LibLog && index == 0) {

                            nlapiLogExecution('DEBUG', '_getResults', 'getting value from formula for: ' + field.prefixForFormula);
                        }
                        MappedRecord[field.mapto] = Record.getValue(ColumnsObjsMap[field.prefixForFormula]);
                    }
                    else {
                        if (typeof field.gettype != 'undefined') {
                            if (field.gettype == 'text') {
                                MappedRecord[field.mapto] = Record.getText(field.getfrom, field.join || null, field.aggrcriteria || null);
                            }
                            else {
                                MappedRecord[field.mapto] = Record.getValue(field.getfrom, field.join || null, field.aggrcriteria || null);
                                if (Record.getText(field.getfrom, field.join || null, field.aggrcriteria || null)) {
                                    MappedRecord[field.mapto + '_text'] = Record.getText(field.getfrom, field.join || null, field.aggrcriteria || null);
                                }
                            }
                        }
                        else {
                            MappedRecord[field.mapto] = Record.getValue(field.getfrom, field.join || null, field.aggrcriteria || null);
                            if (Record.getText(field.getfrom, field.join || null, field.aggrcriteria || null)) {
                                MappedRecord[field.mapto + '_text'] = Record.getText(field.getfrom, field.join || null, field.aggrcriteria || null);
                            }
                        }
                    }
                }

                MappedRecord['recordType'] = Record.getRecordType();
                MappedRecord['id'] = Record.getId();

                return MappedRecord;

            });

            return mappedRecords;
        };

        return {
            getResults: _getResults,
            getAllResultsFromASearch: _getAllResultsFromASearch
        }
    });



var schedScriptHandler = new SchedScriptHandler();
schedScriptHandler.init(200, 10);

updateVendorTransactions = function () {
  return require('VendorBillSync').updateVendorTransactions();
};

define('VendorBillSync', ['CLU_Searches_v1', 'module'],
  function (search, module) {

    var filteredVendor = nlapiGetContext().getSetting('SCRIPT', 'custscript_clu_il_upd_tip_redd_vendor');

    if (filteredVendor){
      nlapiLogExecution('AUDIT','_updateVendorTransactions','Working for Vendor: ' + filteredVendor);
    }
    else{
      nlapiLogExecution('AUDIT','_updateVendorTransactions','Working for all vendors');
    }

    var tipologiaRedditualeToUpdate = nlapiGetContext().getSetting('SCRIPT', 'custscript_clu_il_upd_tip_redd_tipo');

    if (!tipologiaRedditualeToUpdate){
      throw 'UPDVB001: Nesuna tipologia reddituale specificata'
    }

    var ssId = nlapiGetContext().getSetting('SCRIPT', 'custscript_clu_il_upd_tip_redd_ss');

    nlapiLogExecution('AUDIT','_updateVendorTransactions','ID Ricerca Salvata da utilizzare: ' + ssId);

    if (!ssId){
      throw 'UPDVB002: Nessuna ricerca salvata specificata'
    }

    var _updateVendorTransactions = function(){
      nlapiLogExecution('AUDIT','_updateVendorTransactions','- BEGIN update process');

      var vendorBillCredits = search.getResults({
                                                    rectype: 'transaction',
                                                    ssid: ssId||'customsearch_clu_il_upd_tip_redd_tipo'
                                                  });

      nlapiLogExecution('AUDIT','_updateVendorTransactions','Transazioni da processare: ' + vendorBillCredits.length);

      _.each(vendorBillCredits, function(vendorBillCredit, index){

        nlapiLogExecution('AUDIT','updateVendorBills_' + vendorBillCredit.id,'++++++++++ BEGIN Working for transaction ID: ' + vendorBillCredit.id + ', type: ' + vendorBillCredit.recordType + ' new tipologia reddituale: ' + tipologiaRedditualeToUpdate);

        updateVendorBills(vendorBillCredit.recordType,vendorBillCredit.id);

        nlapiLogExecution('AUDIT','updateVendorBills_' + vendorBillCredit.id,'++++++++++ END update process for transaction ID: ' + vendorBillCredit.id + ', type: ' + vendorBillCredit.recordType + ' new tipologia reddituale: ' + tipologiaRedditualeToUpdate);
      });

      nlapiLogExecution('AUDIT','_updateVendorTransactions','- END update process');
    };

    var updateVendorBills = function(recType,recId){

      if (!tipologiaRedditualeToUpdate){
        throw 'Nesuna tipologia reddituale specificata'
      }

      try {

        schedScriptHandler.checkIfICanContinueOrRescheduleScript();

        var currentTransaction = nlapiLookupField(recType,recId,['internalid','name','custbody_clu_il_tipologiareddwht']);
        var currentVendorId = currentTransaction['name'];
        var currentTransactionTipologiaRedittuale = currentTransaction['custbody_clu_il_tipologiareddwht'];

        schedScriptHandler.checkIfICanContinueOrRescheduleScript();

        var currentVendor = nlapiLookupField('vendor',currentVendorId,['custentity_clu_il_tipologiareddwht']);
        var currentVendorTipologiaRedittuale = currentVendor['custentity_clu_il_tipologiareddwht'];

        if (filteredVendor){
          if (parseInt(filteredVendor,10) == parseInt(currentVendorId,10)){

            if (parseInt(currentTransactionTipologiaRedittuale,10) != parseInt(tipologiaRedditualeToUpdate,10)){
              nlapiLogExecution('AUDIT','updateVendorBills_' + recId,'Updating transaction tipologia reddituale');
              schedScriptHandler.checkIfICanContinueOrRescheduleScript();
              nlapiSubmitField(recType,recId,['custbody_clu_il_tipologiareddwht'],[tipologiaRedditualeToUpdate])
              nlapiLogExecution('AUDIT','updateVendorBills_' + recId,'DONE');
            }
            else{
              nlapiLogExecution('AUDIT','updateVendorBills_' + recId,'Skipping transaction update (same tipologia reddituale)');
            }

            if (parseInt(currentVendorTipologiaRedittuale,10) != parseInt(tipologiaRedditualeToUpdate,10)){
              nlapiLogExecution('AUDIT','updateVendorBills_' + recId,'Updating vendor tipologia reddituale');
              schedScriptHandler.checkIfICanContinueOrRescheduleScript();
              nlapiSubmitField('vendor',currentVendorId,['custentity_clu_il_tipologiareddwht'],[tipologiaRedditualeToUpdate])
              nlapiLogExecution('AUDIT','updateVendorBills_' + recId,'DONE');
            }
            else{
              nlapiLogExecution('AUDIT','updateVendorBills','Skipping vendor (same tipologia reddituale)');
            }


          }
        }
        else {

          if (parseInt(currentTransactionTipologiaRedittuale,10) != parseInt(tipologiaRedditualeToUpdate,10)){
            nlapiLogExecution('AUDIT','updateVendorBills_' + recId,'Updating vendor tipologia reddituale');
            schedScriptHandler.checkIfICanContinueOrRescheduleScript();
            nlapiSubmitField(recType,recId,['custbody_clu_il_tipologiareddwht'],[tipologiaRedditualeToUpdate])
            nlapiLogExecution('AUDIT','updateVendorBills_' + recId,'DONE');
          }
          else{
            nlapiLogExecution('AUDIT','updateVendorBills','Skipping vendor (same tipologia reddituale)');
          }

          if (parseInt(currentVendorTipologiaRedittuale,10) != parseInt(tipologiaRedditualeToUpdate,10)){
            nlapiLogExecution('AUDIT','updateVendorBills_' + recId,'Updating vendor tipologia reddituale');
            schedScriptHandler.checkIfICanContinueOrRescheduleScript();
            nlapiSubmitField('vendor',currentVendorId,['custentity_clu_il_tipologiareddwht'],[tipologiaRedditualeToUpdate]);
            nlapiLogExecution('AUDIT','updateVendorBills_' + recId,'DONE');
          }
          else{
            nlapiLogExecution('AUDIT','updateVendorBills_' + recId,'Skipping vendor tipologia reddituale (same tipologia reddituale)');
          }
        }

      }catch(exc){
        nlapiLogExecution('ERROR','updateVendorBills_' + recId,'Error updating transaction id ('+recId+'): ' + exc.toString());
      }
    };

    return {
      updateVendorTransactions: _updateVendorTransactions
    }
  }
);



