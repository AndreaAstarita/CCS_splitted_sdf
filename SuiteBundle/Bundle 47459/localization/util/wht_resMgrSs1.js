/**
 * Copyright © 2018, 2019 Oracle and/or its affiliates. All rights reserved.
 */

function ResourceMgr(cultureId)
{
    //Dependencies: none

    var _DefaultResourceSet = null;
    var _ResourceSet = null;
    var _Locale = null;
    var _appCode = "wht"
    
    this.GetString = _GetString;
    this.GetStringMap = _GetStringMap;
    this.AddHiddenCSStrings = _AddHiddenCSStrings;
    
    
    (function _constructor(locale)
    {
        _Locale = (locale||"en_US");
        _ResourceSet = _FetchResourceSet();
        _DefaultResourceSet = _Locale !== "en_US" ? _FetchResourceSet(true) : null;

    } (cultureId));

    function _FetchResourceSet(isLoadDefault)
    {
    	var fileId, fileName, translations;

        if (!_Locale) {
            _Locale = "en_US";
        }

        // Load the default translation file (en_US)
        fileName = _appCode + "_en_US.json";
        fileId = _GetFileId(fileName);
        try {
            translations = nlapiLoadFile(fileId).getValue();
        } catch (e) {
            nlapiLogExecution('ERROR', 'Translation Failed', 'Default translation file is missing');
            return ({});
        }

        // load the proper translation file if the _Locale is not english
        if (!isLoadDefault && _Locale.substring(0, 2) !== "en") {
            fileName = _appCode + "_" + _Locale.replace("-", "_") + ".json";
            fileId = _GetFileId(fileName);

            if (fileId) {
                translations = nlapiLoadFile(fileId).getValue();
            }
        }

    	return JSON.parse(translations);
    }
    
    function _GetFileId(fileName)
    {
        var result = nlapiSearchRecord( "file", null,
            [new nlobjSearchFilter("name", null, 'is', fileName)],
            [new nlobjSearchColumn("internalid")]);
                
        return result == null? null: result[0].getValue("internalid");
    }


    function _GetStringMap(textIds){
    	var strMap = {}
    	
    	if(!_ResourceSet){
			_ResourceSet = _FetchResourceSet();
			_DefaultResourceSet = _FetchResourceSet("en_US");
		}
    	
    	for(var i = 0; i < textIds.length; i++){
    		strMap[textIds[i]] = _ResourceSet[textIds[i]]||'{' + textIds[i] + '}';
    	}
    	
		return strMap;
    }


    function _GetString(key, bindValues)
    {
    	if(!_ResourceSet){
			_ResourceSet = _FetchResourceSet();
            _DefaultResourceSet = _FetchResourceSet("en_US");
		}
    	
        if (_ResourceSet != null && _ResourceSet[key] !== undefined)
        {
            return bindValues === undefined ? _ResourceSet[key] : _BindString(_ResourceSet[key], bindValues);
        } else {
            return bindValues === undefined ? _DefaultResourceSet[key] : _BindString(_DefaultResourceSet[key], bindValues);
        }

        return "{" + key + "}";
    }


    function _BindString(str, values)
    {
        if (str == null || values == null)
        {
            return str;
        }

        var bindStr = str;

        for (var m in values)
        {
            bindStr = bindStr.replace(new RegExp("\\{" + m + "\\}", "g"), values[m]);
        }

        return bindStr;
    }
    
    function _AddHiddenCSStrings(nsForm, strIds) {
    	
    	var fieldId = 'custpage_cs_msgs_wht';
        var fieldValues = {};
        fieldValues[fieldId] = JSON.stringify(_GetStringMap(strIds));

        nsForm.addField(fieldId, 'longtext').setDisplayType('hidden');
        nsForm.setFieldValues(fieldValues);
    };
}