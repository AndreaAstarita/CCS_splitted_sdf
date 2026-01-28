/**
 *@NApiVersion 2.0
 *@NScriptType ScheduledScript
 */
define(['./IL_esterometro_commons.js', 'N/runtime', 'N/record', 'N/file', 'N/task', 'N/error'], 
function(commonsEsterometroLib, runtimeModule, recordModule, fileModule, taskModule, errorModule) {

    function execute(context) {
        log.debug('start Invoker Esterometro', '');
        var scriptObj = runtimeModule.getCurrentScript();
        var oneWorld = runtimeModule.isFeatureInEffect({
            feature: "SUBSIDIARIES"
        });
        var searchinvokerEsterometroId = scriptObj.getParameter({
            name: 'custscript_il_esterometro_search_invoker'
        });
        var subsidiaryId = scriptObj.getParameter({
            name: 'custscript_il_esterometro_sub_invoker'
        });
        if(!searchinvokerEsterometroId || !subsidiaryId){
            throw errorModule.create({
                name: 'ERROR_INVOKER_ESTEROMETRO_MISSING_PARAMETERS',
                message: 'All the parameters are need.' ,
                notifyOff: true
            });
        }
        var configEsterometro = commonsEsterometroLib.getConfigurationEsterometroForSubsidiary(subsidiaryId);
        log.debug('configEsterometro','##' +JSON.stringify(configEsterometro)+ '##')
        if(!configEsterometro){
            throw errorModule.create({
                name: 'ERROR_ESTEROMETRO_SUBSIDIARY_NO_CONFIG',
                message: 'You need to choose a configured subsidiary' ,
                notifyOff: true
            });
        }
        var basesSearchO2C = getBasedSearchForCycle(searchinvokerEsterometroId, {cycle:"O2C", subsidiary: subsidiaryId, oneWorld: oneWorld})
        var basesSearchP2P = getBasedSearchForCycle(searchinvokerEsterometroId, {cycle:"P2P", subsidiary: subsidiaryId, oneWorld: oneWorld})
        log.debug('baseSearch Esterometro', JSON.stringify(basesSearchO2C));
        log.debug('baseSearch Esterometro', JSON.stringify(basesSearchP2P));
        var resultsListO2C = commonsEsterometroLib.getAllResults(basesSearchO2C, getResultsFromSavedSearch);
        var resultsListP2P = commonsEsterometroLib.getAllResults(basesSearchP2P, getResultsFromSavedSearch);
        var trasanctionsSelected = {
            "O2C": [],
            "P2P": []
        };
        if(resultsListO2C.length >= 1){
            errorLimitExceeded(resultsListO2C)
            trasanctionsSelected.O2C = resultsListO2C
        }
        if(resultsListP2P.length >= 1){
            errorLimitExceeded(resultsListP2P)
            trasanctionsSelected.P2P = resultsListP2P
        }
        log.debug('resultsListO2C', resultsListO2C);
        log.debug('resultsListP2P', resultsListP2P);
        var newEsterometroRecord = creationEsterometoInstance({transactions: trasanctionsSelected, subsidiary: subsidiaryId}, configEsterometro)
        log.debug('newEsterometroRecord', '##' +newEsterometroRecord + '##');
        return commonsEsterometroLib.triggerGeneratorXML(taskModule, newEsterometroRecord, configEsterometro);
    }

    var getResultsFromSavedSearch = function (el, columnResult, labelColums) {
        return el.getValue(columnResult[labelColums["internalid"]]);
    };

    function errorLimitExceeded(array){
        if(array.length >= 6000){
            throw errorModule.create({
                name: 'ESTEROMETRO_SAVED_SEARCH_LIMIT_EXCEEDED',
                message: 'The saved search has more than 6000 results.',
                notifyOff: false
            });
        }
    }

    function getBasedSearchForCycle(esterometroId, payload) {
        log.debug('payload.cycle', payload.cycle);
        var baseSearch = commonsEsterometroLib.loadBaseSavedSearch(esterometroId);
        var newFilterExpression = baseSearch.filterExpression || [];
        if (payload.cycle == "O2C") {
            log.debug('payload.cycle == "O2C"', payload.cycle);
            newFilterExpression.push("AND");
            newFilterExpression.push([["recordtype", "is", "invoice"],"OR",["recordtype", "is", "creditmemo"]]);
        }
        if (payload.cycle == "P2P") {
            log.debug('payload.cycle == "P2P"', payload.cycle);
            newFilterExpression.push("AND");
            newFilterExpression.push([["recordtype", "is", "vendorbill"], "OR", ["recordtype", "is", "vendorcredit"]]);
        }
        if (payload.subsidiary && payload.oneWorld) {
            newFilterExpression.push("AND");
            newFilterExpression.push(["subsidiary", "is", payload.subsidiary]);
        }
        baseSearch.filterExpression = newFilterExpression;
        log.debug('baseSearch.filterExpression', baseSearch.filterExpression);
        return baseSearch; 
    }

    function creationEsterometoInstance(payload, configEsterometro) {
        var esterometroRecord = recordModule.create({
            type: 'customrecord_il_esterometro'
        });
        var jsonFile = payload.transactions;
        var transactions = jsonFile['O2C'].concat(jsonFile['P2P'])
        esterometroRecord.setValue({
            fieldId: 'custrecord_il_esterometro_status',
            value: 'In process'
        });
        esterometroRecord.setValue({
            fieldId: 'custrecord_il_esterometro_subsidiary',
            value: payload.subsidiary
        });
        
        var txLines = {};
        for (i = 0; i < transactions.length; i++) {
            esterometroRecord.insertLine({
                sublistId: 'recmachcustrecord_il_esterometro_line',
                line: i,
            });
            esterometroRecord.setSublistValue({
                sublistId: 'recmachcustrecord_il_esterometro_line',
                fieldId: 'custrecord_il_esterometro_line_tx',
                line: i,
                value: transactions[i]
            });
            txLines[transactions[i]] = i;
        }
        jsonFile["txLines"] = txLines;
        var fileObj = fileModule.create({
            name: 'esterometro_tech_file_' + Date.now() +'.txt',
            fileType: fileModule.Type.PLAINTEXT,
            contents: JSON.stringify(jsonFile)
        });
        fileObj.folder = configEsterometro.custrecord_il_config_estero_folderid;
        var fileId = fileObj.save();
        esterometroRecord.setValue({
            fieldId: 'custrecord_il_esterometro_tech_json',
            value: fileId
        }); 
        return esterometroRecord.save();
    }

    return {
        execute: execute
    }
});
