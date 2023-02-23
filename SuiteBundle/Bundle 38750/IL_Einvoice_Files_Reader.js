/*
 Copyright 2011-2013 Abdulla Abdurakhmanov
 Original sources are available at https://code.google.com/p/x2js/

 Licensed under the Apache License, Version 2.0 (the "License");
 you may not use this file except in compliance with the License.
 You may obtain a copy of the License at

 http://www.apache.org/licenses/LICENSE-2.0

 Unless required by applicable law or agreed to in writing, software
 distributed under the License is distributed on an "AS IS" BASIS,
 WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 See the License for the specific language governing permissions and
 limitations under the License.
 */

function X2JS(config) {
	'use strict';

	var VERSION = "1.1.5";

	config = config || {};
	initConfigDefaults();
	initRequiredPolyfills();

	function initConfigDefaults() {
		if(config.escapeMode === undefined) {
			config.escapeMode = true;
		}
		config.attributePrefix = config.attributePrefix || "_";
		config.arrayAccessForm = config.arrayAccessForm || "none";
		config.emptyNodeForm = config.emptyNodeForm || "text";
		if(config.enableToStringFunc === undefined) {
			config.enableToStringFunc = true;
		}
		config.arrayAccessFormPaths = config.arrayAccessFormPaths || [];
		if(config.skipEmptyTextNodesForObj === undefined) {
			config.skipEmptyTextNodesForObj = true;
		}
		if(config.stripWhitespaces === undefined) {
			config.stripWhitespaces = true;
		}
		config.datetimeAccessFormPaths = config.datetimeAccessFormPaths || [];
	}

	var DOMNodeTypes = {
		ELEMENT_NODE 	   : 1,
		TEXT_NODE    	   : 3,
		CDATA_SECTION_NODE : 4,
		COMMENT_NODE	   : 8,
		DOCUMENT_NODE 	   : 9
	};

	function initRequiredPolyfills() {
		function pad(number) {
			var r = String(number);
			if ( r.length === 1 ) {
				r = '0' + r;
			}
			return r;
		}
		// Hello IE8-
		if(typeof String.prototype.trim !== 'function') {
			String.prototype.trim = function() {
				return this.replace(/^\s+|^\n+|(\s|\n)+$/g, '');
			}
		}
		if(typeof Date.prototype.toISOString !== 'function') {
			// Implementation from http://stackoverflow.com/questions/2573521/how-do-i-output-an-iso-8601-formatted-string-in-javascript
			Date.prototype.toISOString = function() {
				return this.getUTCFullYear()
					+ '-' + pad( this.getUTCMonth() + 1 )
					+ '-' + pad( this.getUTCDate() )
					+ 'T' + pad( this.getUTCHours() )
					+ ':' + pad( this.getUTCMinutes() )
					+ ':' + pad( this.getUTCSeconds() )
					+ '.' + String( (this.getUTCMilliseconds()/1000).toFixed(3) ).slice( 2, 5 )
					+ 'Z';
			};
		}
	}

	function getNodeLocalName( node ) {
		var nodeLocalName = node.localName;
		if(nodeLocalName == null) // Yeah, this is IE!!
			nodeLocalName = node.baseName;
		if(nodeLocalName == null || nodeLocalName=="") // =="" is IE too
			nodeLocalName = node.nodeName;
		return nodeLocalName;
	}

	function getNodePrefix(node) {
		return node.prefix;
	}

	function escapeXmlChars(str) {
		if(typeof(str) == "string")
			return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#x27;').replace(/\//g, '&#x2F;');
		else
			return str;
	}

	function unescapeXmlChars(str) {
		return str.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#x2F;/g, '\/');
	}

	function toArrayAccessForm(obj, childName, path) {
		switch(config.arrayAccessForm) {
			case "property":
				if(!(obj[childName] instanceof Array))
					obj[childName+"_asArray"] = [obj[childName]];
				else
					obj[childName+"_asArray"] = obj[childName];
				break;
			/*case "none":
				break;*/
		}

		if(!(obj[childName] instanceof Array) && config.arrayAccessFormPaths.length > 0) {
			var idx = 0;
			for(; idx < config.arrayAccessFormPaths.length; idx++) {
				var arrayPath = config.arrayAccessFormPaths[idx];
				if( typeof arrayPath === "string" ) {
					if(arrayPath == path)
						break;
				}
				else
				if( arrayPath instanceof RegExp) {
					if(arrayPath.test(path))
						break;
				}
				else
				if( typeof arrayPath === "function") {
					if(arrayPath(obj, childName, path))
						break;
				}
			}
			if(idx!=config.arrayAccessFormPaths.length) {
				obj[childName] = [obj[childName]];
			}
		}
	}

	function fromXmlDateTime(prop) {
		// Implementation based up on http://stackoverflow.com/questions/8178598/xml-datetime-to-javascript-date-object
		// Improved to support full spec and optional parts
		var bits = prop.split(/[-T:+Z]/g);

		var d = new Date(bits[0], bits[1]-1, bits[2]);
		var secondBits = bits[5].split("\.");
		d.setHours(bits[3], bits[4], secondBits[0]);
		if(secondBits.length>1)
			d.setMilliseconds(secondBits[1]);

		// Get supplied time zone offset in minutes
		if(bits[6] && bits[7]) {
			var offsetMinutes = bits[6] * 60 + Number(bits[7]);
			var sign = /\d\d-\d\d:\d\d$/.test(prop)? '-' : '+';

			// Apply the sign
			offsetMinutes = 0 + (sign == '-'? -1 * offsetMinutes : offsetMinutes);

			// Apply offset and local timezone
			d.setMinutes(d.getMinutes() - offsetMinutes - d.getTimezoneOffset())
		}
		else
		if(prop.indexOf("Z", prop.length - 1) !== -1) {
			d = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), d.getHours(), d.getMinutes(), d.getSeconds(), d.getMilliseconds()));
		}

		// d is now a local time equivalent to the supplied time
		return d;
	}

	function checkFromXmlDateTimePaths(value, childName, fullPath) {
		if(config.datetimeAccessFormPaths.length > 0) {
			var path = fullPath.split("\.#")[0];
			var idx = 0;
			for(; idx < config.datetimeAccessFormPaths.length; idx++) {
				var dtPath = config.datetimeAccessFormPaths[idx];
				if( typeof dtPath === "string" ) {
					if(dtPath == path)
						break;
				}
				else
				if( dtPath instanceof RegExp) {
					if(dtPath.test(path))
						break;
				}
				else
				if( typeof dtPath === "function") {
					if(dtPath(obj, childName, path))
						break;
				}
			}
			if(idx!=config.datetimeAccessFormPaths.length) {
				return fromXmlDateTime(value);
			}
			else
				return value;
		}
		else
			return value;
	}

	function parseDOMChildren( node, path ) {
		if(node.nodeType == DOMNodeTypes.DOCUMENT_NODE) {
			var result = new Object;
			var nodeChildren = node.childNodes;
			// Alternative for firstElementChild which is not supported in some environments
			for(var cidx=0; cidx <nodeChildren.length; cidx++) {
				var child = nodeChildren.item(cidx);
				if(child.nodeType == DOMNodeTypes.ELEMENT_NODE) {
					var childName = getNodeLocalName(child);
					result[childName] = parseDOMChildren(child, childName);
				}
			}
			return result;
		}
		else
		if(node.nodeType == DOMNodeTypes.ELEMENT_NODE) {
			var result = new Object;
			result.__cnt=0;

			var nodeChildren = node.childNodes;

			// Children nodes
			for(var cidx=0; cidx <nodeChildren.length; cidx++) {
				var child = nodeChildren.item(cidx); // nodeChildren[cidx];
				var childName = getNodeLocalName(child);

				if(child.nodeType!= DOMNodeTypes.COMMENT_NODE) {
					result.__cnt++;
					if(result[childName] == null) {
						result[childName] = parseDOMChildren(child, path+"."+childName);
						toArrayAccessForm(result, childName, path+"."+childName);
					}
					else {
						if(result[childName] != null) {
							if( !(result[childName] instanceof Array)) {
								result[childName] = [result[childName]];
								toArrayAccessForm(result, childName, path+"."+childName);
							}
						}
						(result[childName])[result[childName].length] = parseDOMChildren(child, path+"."+childName);
					}
				}
			}

			// Attributes
			for(var aidx=0; aidx <node.attributes.length; aidx++) {
				var attr = node.attributes.item(aidx); // [aidx];
				result.__cnt++;
				result[config.attributePrefix+attr.name]=attr.value;
			}

			// Node namespace prefix
			var nodePrefix = getNodePrefix(node);
			if(nodePrefix!=null && nodePrefix!="") {
				result.__cnt++;
				result.__prefix=nodePrefix;
			}

			if(result["#text"]!=null) {
				result.__text = result["#text"];
				if(result.__text instanceof Array) {
					result.__text = result.__text.join("\n");
				}
				if(config.escapeMode)
					result.__text = unescapeXmlChars(result.__text);
				if(config.stripWhitespaces)
					result.__text = result.__text.trim();
				delete result["#text"];
				if(config.arrayAccessForm=="property")
					delete result["#text_asArray"];
				result.__text = checkFromXmlDateTimePaths(result.__text, childName, path+"."+childName);
			}
			if(result["#cdata-section"]!=null) {
				result.__cdata = result["#cdata-section"];
				delete result["#cdata-section"];
				if(config.arrayAccessForm=="property")
					delete result["#cdata-section_asArray"];
			}

			if( result.__cnt == 1 && result.__text!=null  ) {
				result = result.__text;
			}
			else
			if( result.__cnt == 0 && config.emptyNodeForm=="text" ) {
				result = '';
			}
			else
			if ( result.__cnt > 1 && result.__text!=null && config.skipEmptyTextNodesForObj) {
				if( (config.stripWhitespaces && result.__text=="") || (result.__text.trim()=="")) {
					delete result.__text;
				}
			}
			delete result.__cnt;

			if( config.enableToStringFunc && (result.__text!=null || result.__cdata!=null )) {
				result.toString = function() {
					return (this.__text!=null? this.__text:'')+( this.__cdata!=null ? this.__cdata:'');
				};
			}

			return result;
		}
		else
		if(node.nodeType == DOMNodeTypes.TEXT_NODE || node.nodeType == DOMNodeTypes.CDATA_SECTION_NODE) {

			var RetValue = node.nodeValue
			if (node.nodeValue == 'undefined')
			{
				node.nodeValue = '';
			}
			return RetValue;
		}
	}

	function startTag(jsonObj, element, attrList, closed) {
		var resultStr = "<"+ ( (jsonObj!=null && jsonObj.__prefix!=null)? (jsonObj.__prefix+":"):"") + element;
		if(attrList!=null) {
			for(var aidx = 0; aidx < attrList.length; aidx++) {
				var attrName = attrList[aidx];
				var attrVal = jsonObj[attrName];
				if(config.escapeMode)
					attrVal=escapeXmlChars(attrVal);
				resultStr+=" "+attrName.substr(config.attributePrefix.length)+"='"+attrVal+"'";
			}
		}
		if(!closed)
			resultStr+=">";
		else
			resultStr+="/>";
		return resultStr;
	}

	function endTag(jsonObj,elementName) {
		return "</"+ (jsonObj.__prefix!=null? (jsonObj.__prefix+":"):"")+elementName+">";
	}

	function endsWith(str, suffix) {
		return str.indexOf(suffix, str.length - suffix.length) !== -1;
	}

	function jsonXmlSpecialElem ( jsonObj, jsonObjField ) {
		if((config.arrayAccessForm=="property" && endsWith(jsonObjField.toString(),("_asArray")))
			|| jsonObjField.toString().indexOf(config.attributePrefix)==0
			|| jsonObjField.toString().indexOf("__")==0
			|| (jsonObj[jsonObjField] instanceof Function) )
			return true;
		else
			return false;
	}

	function jsonXmlElemCount ( jsonObj ) {
		var elementsCnt = 0;
		if(jsonObj instanceof Object ) {
			for( var it in jsonObj  ) {
				if(jsonXmlSpecialElem ( jsonObj, it) )
					continue;
				elementsCnt++;
			}
		}
		return elementsCnt;
	}

	function parseJSONAttributes ( jsonObj ) {
		var attrList = [];
		if(jsonObj instanceof Object ) {
			for( var ait in jsonObj  ) {
				if(ait.toString().indexOf("__")== -1 && ait.toString().indexOf(config.attributePrefix)==0) {
					attrList.push(ait);
				}
			}
		}
		return attrList;
	}

	function parseJSONTextAttrs ( jsonTxtObj ) {
		var result ="";

		if(jsonTxtObj.__cdata!=null) {
			result+="<![CDATA["+jsonTxtObj.__cdata+"]]>";
		}

		if(jsonTxtObj.__text!=null) {
			if(config.escapeMode)
				result+=escapeXmlChars(jsonTxtObj.__text);
			else
				result+=jsonTxtObj.__text;
		}
		return result;
	}

	function parseJSONTextObject ( jsonTxtObj ) {
		var result ="";

		if( jsonTxtObj instanceof Object ) {
			result+=parseJSONTextAttrs ( jsonTxtObj );
		}
		else
		if(jsonTxtObj!=null) {
			if(config.escapeMode)
				result+=escapeXmlChars(jsonTxtObj);
			else
				result+=jsonTxtObj;
		}

		return result;
	}

	function parseJSONArray ( jsonArrRoot, jsonArrObj, attrList ) {
		var result = "";
		if(jsonArrRoot.length == 0) {
			result+=startTag(jsonArrRoot, jsonArrObj, attrList, true);
		}
		else {
			for(var arIdx = 0; arIdx < jsonArrRoot.length; arIdx++) {
				result+=startTag(jsonArrRoot[arIdx], jsonArrObj, parseJSONAttributes(jsonArrRoot[arIdx]), false);
				result+=parseJSONObject(jsonArrRoot[arIdx]);
				result+=endTag(jsonArrRoot[arIdx],jsonArrObj);
			}
		}
		return result;
	}

	function parseJSONObject ( jsonObj ) {
		var result = "";

		var elementsCnt = jsonXmlElemCount ( jsonObj );

		if(elementsCnt > 0) {
			for( var it in jsonObj ) {

				if(jsonXmlSpecialElem ( jsonObj, it) )
					continue;

				var subObj = jsonObj[it];

				var attrList = parseJSONAttributes( subObj )

				if(subObj == null || subObj == undefined) {
					result+=startTag(subObj, it, attrList, true);
				}
				else
				if(subObj instanceof Object) {

					if(subObj instanceof Array) {
						result+=parseJSONArray( subObj, it, attrList );
					}
					else if(subObj instanceof Date) {
						result+=startTag(subObj, it, attrList, false);
						result+=subObj.toISOString();
						result+=endTag(subObj,it);
					}
					else {
						var subObjElementsCnt = jsonXmlElemCount ( subObj );
						if(subObjElementsCnt > 0 || subObj.__text!=null || subObj.__cdata!=null) {
							result+=startTag(subObj, it, attrList, false);
							result+=parseJSONObject(subObj);
							result+=endTag(subObj,it);
						}
						else {
							result+=startTag(subObj, it, attrList, true);
						}
					}
				}
				else {
					result+=startTag(subObj, it, attrList, false);
					result+=parseJSONTextObject(subObj);
					result+=endTag(subObj,it);
				}
			}
		}
		result+=parseJSONTextObject(jsonObj);

		return result;
	}

	this.parseXmlString = function(xmlDocStr) {
		var isIEParser = window.ActiveXObject || "ActiveXObject" in window;
		if (xmlDocStr === undefined) {
			return null;
		}
		var xmlDoc;
		if (window.DOMParser) {
			var parser=new window.DOMParser();
			var parsererrorNS = null;
			// IE9+ now is here
			if(!isIEParser) {
				try {
					parsererrorNS = parser.parseFromString("INVALID", "text/xml").childNodes[0].namespaceURI;
				}
				catch(err) {
					parsererrorNS = null;
				}
			}
			try {
				xmlDoc = parser.parseFromString( xmlDocStr, "text/xml" );
				if( parsererrorNS!= null && xmlDoc.getElementsByTagNameNS(parsererrorNS, "parsererror").length > 0) {
					//throw new Error('Error parsing XML: '+xmlDocStr);
					xmlDoc = null;
				}
			}
			catch(err) {
				xmlDoc = null;
			}
		}
		else {
			// IE :(
			if(xmlDocStr.indexOf("<?")==0) {
				xmlDocStr = xmlDocStr.substr( xmlDocStr.indexOf("?>") + 2 );
			}
			xmlDoc=new ActiveXObject("Microsoft.XMLDOM");
			xmlDoc.async="false";
			xmlDoc.loadXML(xmlDocStr);
		}
		return xmlDoc;
	};

	this.asArray = function(prop) {
		if(prop instanceof Array)
			return prop;
		else
			return [prop];
	};

	this.toXmlDateTime = function(dt) {
		if(dt instanceof Date)
			return dt.toISOString();
		else
		if(typeof(dt) === 'number' )
			return new Date(dt).toISOString();
		else
			return null;
	};

	this.asDateTime = function(prop) {
		if(typeof(prop) == "string") {
			return fromXmlDateTime(prop);
		}
		else
			return prop;
	};

	this.xml2json = function (xmlDoc) {
		return parseDOMChildren ( xmlDoc );
	};

	this.xml_str2json = function (xmlDocStr) {
		var xmlDoc = this.parseXmlString(xmlDocStr);
		if(xmlDoc!=null)
			return this.xml2json(xmlDoc);
		else
			return null;
	};

	this.json2xml_str = function (jsonObj) {
		return parseJSONObject ( jsonObj );
	};

	this.json2xml = function (jsonObj) {
		var xmlDocStr = this.json2xml_str (jsonObj);
		return this.parseXmlString(xmlDocStr);
	};

	this.getVersion = function () {
		return VERSION;
	};

}

var oScriptStartDateTime = new Date();
var myGovernanceThreshold = 200, // RESCHEDULE WHEN REMAINING UNITS ARE LOWER THAN THIS PARAM
	myDurationThreshold = 10; // RESCHEDULE
var checkIfICanContinueOrRescheduleScript = function (identifier) {
	nlapiLogExecution('DEBUG', 'checkIfICanContinueOrRescheduleScript', 'START');
	var myRemainingUnits = checkGovernance(identifier);
	var elapsedMilliseconds = checkDuration(identifier);
	nlapiLogExecution('DEBUG', 'checkIfICanContinueOrRescheduleScript', 'myRemainingUnits: ' + myRemainingUnits + ' - elapsedMilliseconds: ' + elapsedMilliseconds);
	if (identifier) {
		nlapiLogExecution('DEBUG', 'checkIfICanContinueOrRescheduleScript', identifier);
	}
	// nlapiLogExecution('AUDIT','checkIfICanContinueOrRescheduleScript', 'elapsed Milliseconds: ' + elapsedMilliseconds + '/' + this.myDurationThreshold + ' - Remaining Units: ' + myRemainingUnits )
}
var checkDuration = function (identifier) {
	var oCurrentDateTime = new Date();

	var elapsedMilliseconds = oCurrentDateTime - oScriptStartDateTime;

	var myDurationThreshold = myDurationThreshold || 60000 * 59;
	myDurationThreshold = myDurationThreshold;
	if (elapsedMilliseconds > myDurationThreshold) {
		nlapiLogExecution('DEBUG', '_checkDuration', 'Going to yield script ' + (identifier ? '(' + identifier + ')' : '') + ' elapsedMilliseconds [' + elapsedMilliseconds + '] is greater than myDurationThreshold: ' + myDurationThreshold);

		yieldScript();

	}

	return elapsedMilliseconds;

}
var checkGovernance = function (identifier) {
	var myGovernanceThreshold = myGovernanceThreshold || 100;
	var myRemainingUnits = nlapiGetContext().getRemainingUsage();

	if (myRemainingUnits < myGovernanceThreshold) {
		nlapiLogExecution('DEBUG', 'Going to yield script ' + (identifier ? '(' + identifier + ')' : ''), 'nlapiGetContext().getRemainingUsage() [' + nlapiGetContext().getRemainingUsage() + '] is minor than myGovernanceThreshold: ' + myGovernanceThreshold);
		yieldScript();
	}

	return myRemainingUnits;
}
var yieldScript = function () {
	nlapiLogExecution('DEBUG', 'checkIfICanContinueOrRescheduleScript yieldScript', 'Going to YIELD');
	var state = nlapiYieldScript();
	if (state.status == 'FAILURE') {
		nlapiLogExecution("ERROR", "yieldScript", "Failed to yield script, exiting: Reason = " + state.reason + " / Size = " + state.size);
		throw "Failed to yield script";
	}
	else if (state.status == 'RESUME') {
		nlapiLogExecution("AUDIT", "yieldScript", "RESUME Resuming script because of " + state.reason + ".  Size = " + state.size);
	}
	else if (state.status == 'SUCCESS') {
		nlapiLogExecution("AUDIT", "yieldScript", "SUCCESS Resuming script because of " + state.reason + ".  Size = " + state.size);
	}
	nlapiLogExecution("DEBUG", "yieldScript", "refreshing start date");

	oScriptStartDateTime = new Date();

	nlapiLogExecution("DEBUG", "yieldScript", "new start date: " + oScriptStartDateTime);

}

var _getVendorInternalIdByVATCode = function (idFiscaleIVA, subsidiaryId) {
	var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');
	var cols = [];
	cols.push({name: 'internalid'});
	if(isOW){
		cols.push({name: 'subsidiary'});
	}
	var vendorRec = Search.getResults({
		rectype: 'vendor',
		filters: [
            new nlobjSearchFilter('vatregnumber', null, 'is', idFiscaleIVA),
            new nlobjSearchFilter('isinactive', null, 'is', 'F')
        ],
		cols: cols
	});
	if(isOW) {
		vendorRec = _.filter(vendorRec, function (vendor) {
			return vendor.subsidiary == subsidiaryId;
		});
	}
	if (vendorRec.length==0) {
		//Vendor not found
		throw 'Nessun fornitore trovato con partita IVA: ' + idFiscaleIVA;
	} else if (vendorRec.length > 1) {
		//More vendors for VAT code
			throw 'Trovati più fornitori con la stessa partita IVA: ' + idFiscaleIVA
	} else {
		return vendorRec[0].id;
	}
};

var _getVendorInternalIdByFiscalCode = function (codiceFiscale, subsidiaryId) {
	var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');
	var cols = [];
	cols.push({name: 'internalid'});
	if(isOW){
		cols.push({name: 'subsidiary'});
	}
	var vendorRec = Search.getResults({
		rectype: 'vendor',
		filters: [
            new nlobjSearchFilter('custentity_clu_il1', null, 'is', codiceFiscale),
            new nlobjSearchFilter('isinactive', null, 'is', 'F')
        ],
		cols: cols
	});
	if(isOW) {
		vendorRec = _.filter(vendorRec, function (vendor) {
			return vendor.subsidiary == subsidiaryId;
		});
	}
	if (vendorRec.length==0) {
		//Vendor not found
		throw 'Nessun fornitore trovato con codice fiscale: ' + codiceFiscale;
	} else if (vendorRec.length > 1) {
		//More vendors for VAT code
			throw 'Trovati più fornitori con lo stesso codice fiscale: ' + codiceFiscale
	} else {
		return vendorRec[0].id;
	}
};

var _formatDate = function (DatePartString) {
	if (DatePartString) {
		var DateParts = DatePartString.split('-');

		if (DateParts.length > 0) {
			var year = parseInt(DateParts[0], 10);
			var month = parseInt(DateParts[1], 10);
			var day = parseInt(DateParts[2], 10);

			return new Date(year, month - 1, day);
		} else {
			return null;
		}
	} else {
		return null;
	}
}
var _getFolderIdOrCreateIt = function (folderName, parentFolder) {
	var filters = [];
	filters.push(new nlobjSearchFilter('name', null, 'is', folderName));
	if(parentFolder){
		filters.push(new nlobjSearchFilter('parent', null, 'is', parentFolder));
	}
	nlapiLogExecution('DEBUG', '_getFolderIdOrCreateIt', 'Filters --> folderName:'+folderName+' - parentFolder:'+parentFolder);
	var columns = [];
	columns.push(new nlobjSearchColumn('internalid'));
	var FolderSrch = nlapiSearchRecord('folder', null, filters, columns);
	if (FolderSrch) {
		nlapiLogExecution('DEBUG', '_getFolderIdOrCreateIt', 'FolderSrch.length: '+FolderSrch.length);
		if (FolderSrch.length == 1) {
			return FolderSrch[0].getId();
		} else {
			return 0;
		}
	} else {
		var folder = nlapiCreateRecord('folder');
		folder.setFieldValue('parent', parentFolder); // sotto la cartella Fatture Elettroniche che è sotto SuiteScript
		folder.setFieldValue('name', folderName);
		var tranFolderId = nlapiSubmitRecord(folder);
		nlapiLogExecution('DEBUG', '_getFolderIdOrCreateIt', 'Folder with name : '+folderName + ' created. Id: ' + tranFolderId);
		return tranFolderId;
	}
};


var _getSubsidiaryInternalIdByFiscalCode = function (codiceFiscale) {

	var subsidiaryRec = Search.getResults({
		rectype:'subsidiary',
		cols: [{name:'internalid'}],
		filters: [new nlobjSearchFilter('custrecord_clu_il21', null, 'is', codiceFiscale)] //[IL] Fiscal Code
	});

	if (subsidiaryRec.length==0) {
		//Vendor not found
		throw 'Nessuna filiale trovata con codice fiscale: ' + codiceFiscale;
	} else if (subsidiaryRec.length > 1) {
		//More vendors for VAT code
		throw 'Trovate più filiali con la stesso codice fiscale: ' + codiceFiscale
	} else {
		return subsidiaryRec[0].internalid;
	}
};

var _getSubsidiaryInternalIdByPartitaIva = function (taxIdNumber) {

	var subsidiaryRec = Search.getResults({
		rectype:'subsidiary',
		cols: [{name:'internalid'}],
		filters: [new nlobjSearchFilter('taxidnum', null, 'contains', taxIdNumber)] //[IL] Fiscal Code
	});

	if (subsidiaryRec.length==0) {
		//Vendor not found
		throw 'Nessuna filiale trovata con partita IVA: ' + taxIdNumber;
	} else if (subsidiaryRec.length > 1) {
		//More vendors for VAT code
		throw 'Trovate più filiali con la stessa partita IVA: ' + taxIdNumber
	} else {
		return subsidiaryRec[0].internalid;
	}
};

var Config = require('IL_PEI_Config');
var Search = require('CLU_Searches_v3');

function run(run){

	var DAPROCESSARE = 'Da Processare'; //TODO!! quando si usa
	var NONPROCESSABILE = 'Non Processabile';
	var PROCESSABILE = 'Processabile';
	var PROCESSATO = 'Processato';

	var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');
	// start
	/*
	* START
	*
	* leggere record di configurazione
	* estrarre tutti i file che sono nella cartella Da processare
	*
	* FACOLTATIVO: Leggere contenuto del file, estrarre subsidiary e vendor
	*
	* Creare custom record [IL] Import Passive EInvoices
	* settare tutti i campi che interessano
	* Salvare record
	*
	* Spostare il file nella cartella files processabili o non processabili
	*
	*
	* */

	nlapiLogExecution('DEBUG', 'run', 'START');

	var configRecords = Config.getConfig();
	var configRecordsGrpBySubsidiary = {};
	if(isOW && Array.isArray(configRecords)) {
		configRecordsGrpBySubsidiary = _.indexBy(configRecords, 'custrecord_passiveeinv_subsidiary');
	}else if(isOW && !Array.isArray(configRecords)){
		configRecords = [configRecords];
		configRecordsGrpBySubsidiary = _.indexBy(configRecords, 'custrecord_passiveeinv_subsidiary');
	}else if(!isOW){
		configRecordsGrpBySubsidiary = {1: configRecords}
	}

	/* EXAMPLE configuration =
		custrecord_passiveeinv_automatic_import: "F"
		custrecord_passiveeinv_default_form: "195"
		custrecord_passiveeinv_default_form_text: "Deposit"
		custrecord_passiveeinv_notprocesablefld: "[IL] EINV Files non processabili"
		custrecord_passiveeinv_procesablefldr: "[IL] EINV Files processabili"
		custrecord_passiveeinv_procesed_fls_fldr: "[IL] EINV Files processati"
		custrecord_passiveeinv_subsidiary: "31"
		custrecord_passiveeinv_subsidiary_text: "HEADQUARTERS - UK : [IL] Reverse Charge"
		custrecord_passiveeinv_tobeprocessed: "[IL] EINV Files da processare"
		id: "1"
		name: "Test Config"
		notProcessableFolderId: "3969"
		processableFolderId: "3968"
		processedFolderId: "3970"
		recordType: "customrecord_il_passive_einvoice_config"
		toBeProcessedFolderId: "3967"
	*/

	checkIfICanContinueOrRescheduleScript();
	_.each(configRecordsGrpBySubsidiary, function(configuration, subsidiaryId){

		var toBeProcessedFiles = Search.getResults({
			rectype: 'file',
			filters: [new nlobjSearchFilter('folder', null, 'is', configuration.toBeProcessedFolderId)],
			cols: [{name: 'internalid'}],
		});

		checkIfICanContinueOrRescheduleScript();
		if(toBeProcessedFiles.length>0){
			var ind = 1;
			_.each(toBeProcessedFiles, function(file){
				nlapiLogExecution('DEBUG', 'progress', 'In progress ' + ind + ' / ' + toBeProcessedFiles.length);
				ind++;
				var isInError = false;
				var errorMessage = '';
				var fileId, fileName, File, fileContent, x2js, XMLDocument, FileData;

				fileId = file.id;
				try {
					File = nlapiLoadFile(fileId);
					fileName = File.getName();
					fileContent = File.getValue();

					x2js = new X2JS();
					XMLDocument = nlapiStringToXML(fileContent);
					FileData = x2js.xml2json(XMLDocument);
					nlapiLogExecution('DEBUG', 'FilesReader toBeProcessedFiles cycle', 'FileData JSON: ' + JSON.stringify(FileData));
				}catch(exc){
					isInError = true;
					errorMessage = exc.toString();
				}

				checkIfICanContinueOrRescheduleScript();
				if(isInError == false) {
					var header = FileData.FatturaElettronica.FatturaElettronicaHeader;
					var body = FileData.FatturaElettronica.FatturaElettronicaBody;

					var subsidiaryName = header.CessionarioCommittente.DatiAnagrafici.Anagrafica.Denominazione;
					nlapiLogExecution('DEBUG', 'FilesReader toBeProcessedFiles cycle', 'subsidiaryName: ' + subsidiaryName);

					var subsidiaryFiscalCode = header.CessionarioCommittente.DatiAnagrafici.CodiceFiscale;
					nlapiLogExecution('DEBUG', 'FilesReader toBeProcessedFiles cycle', 'subsidiaryFiscalCode: ' + subsidiaryFiscalCode);

					var documentType = body.DatiGenerali.DatiGeneraliDocumento.TipoDocumento;

					var formattedData = _formatDate(body.DatiGenerali.DatiGeneraliDocumento.Data);
					var dateString = nlapiDateToString(formattedData);

					var subsidiaryId = '';
					try {
						if(isOW) {
							var error = ''
							try {
								if(subsidiaryFiscalCode) {
									subsidiaryId = _getSubsidiaryInternalIdByFiscalCode(subsidiaryFiscalCode);
								}
							}catch(exc){
								error = error + exc.toString();
							}

							if(subsidiaryId == '') {
								try {
									if (header.CessionarioCommittente.DatiAnagrafici.IdFiscaleIVA) {
										subsidiaryId = _getSubsidiaryInternalIdByPartitaIva(header.CessionarioCommittente.DatiAnagrafici.IdFiscaleIVA.IdCodice);
									}
								} catch (exc){
									error = error +'; '+ exc.toString();
									throw error;
								}
							}
						}else{
							subsidiaryId = 1;
						}
					} catch (exc) {
						isInError = true;
						errorMessage = exc.toString();
					}

					if(header.CessionarioCommittente.DatiAnagrafici.IdFiscaleIVA) {
						var subsidiaryVatRegNumber = header.CessionarioCommittente.DatiAnagrafici.IdFiscaleIVA.IdPaese + '' + header.CessionarioCommittente.DatiAnagrafici.IdFiscaleIVA.IdCodice;
						nlapiLogExecution('DEBUG', 'FilesReader toBeProcessedFiles cycle', 'subsidiaryVatRegNumber: ' + subsidiaryVatRegNumber);
					}

					var vendorName = header.CedentePrestatore.DatiAnagrafici.Anagrafica.Denominazione;
					nlapiLogExecution('DEBUG', 'FilesReader toBeProcessedFiles cycle', 'vendorName: ' + vendorName);

					var vendorVATNumber = '' + header.CedentePrestatore.DatiAnagrafici.IdFiscaleIVA.IdPaese
						+ header.CedentePrestatore.DatiAnagrafici.IdFiscaleIVA.IdCodice;

					var vendorCodiceFiscale = '' + header.CedentePrestatore.DatiAnagrafici.CodiceFiscale;
					nlapiLogExecution('DEBUG', 'FilesReader toBeProcessedFiles cycle', 'vendorCodiceFiscale: ' + vendorCodiceFiscale);
					
					checkIfICanContinueOrRescheduleScript();

					var vendorId = '';
					try {
						try {
							if(vendorCodiceFiscale) {
								vendorId = _getVendorInternalIdByFiscalCode(vendorCodiceFiscale, subsidiaryId);
							}
						}catch(exc){
							error = error + exc.toString();
						}

						if(vendorId == '') {
							try {
								vendorId = _getVendorInternalIdByVATCode(vendorVATNumber, subsidiaryId);
							} catch (exc){
								error = error +'; '+ exc.toString();
								throw error;
							}
						}
					} catch (exc) {
						isInError = true;
						errorMessage = exc.toString();
					}

					nlapiLogExecution('DEBUG', 'FilesReader toBeProcessedFiles cycle', 'vendorId: ' + vendorId);

					var docNumber = FileData.FatturaElettronica.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.Numero;
					nlapiLogExecution('DEBUG', 'FilesReader toBeProcessedFiles cycle', 'docNumber: ' + docNumber);

					var docDate = FileData.FatturaElettronica.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.Data;
					nlapiLogExecution('DEBUG', 'FilesReader toBeProcessedFiles cycle', 'docDate: ' + docDate);

					var formattedDocData = _formatDate(docDate);
					var docDateString = nlapiDateToString(formattedDocData);


					var attachments = body.Allegati;
					var idAttachmentFile = null;
					var idAttachFileUrl = '';
					if(typeof attachments != 'undefined'){
						if (!Array.isArray(attachments)) {
							attachments = [attachments];
						}
						var attachment = attachments[0];
						var attachmentName = attachment.NomeAttachment.toString().replace('.pdf', '');
						var attachmentFormat = attachment.FormatoAttachment || 'PDF';
						var attachmentContent = attachment.Attachment;


						var attachmentFile = nlapiCreateFile(docNumber.replace('.', '_') + '_' + attachmentName+'.'+attachmentFormat.toLowerCase(), attachmentFormat=='PDF'?'PDF':'PLAINTEXT', attachmentContent);
						var parentFolderId = _getFolderIdOrCreateIt('[IL] E-Vendor Bill Folder');
						var attachmentFolder = _getFolderIdOrCreateIt('E-VENDBILLS PDF ATTACHMENTS', parentFolderId);
						attachmentFile.setFolder(attachmentFolder);
						attachmentFile.setIsOnline(true);
						idAttachmentFile = nlapiSubmitFile(attachmentFile);
						idAttachFileUrl = nlapiLoadFile(idAttachmentFile).getURL();
					}

					checkIfICanContinueOrRescheduleScript();

					var recWithThisFileName = Search.getResults({
						rectype: 'customrecord_il_import_passive_einv',
						filters: [new nlobjSearchFilter('custrecord_il_evendbill_file_name', null, 'is', fileName)],
						cols: [{name: 'internalid'}, {name: 'custrecord_il_evendbill_file_name'}]
					});

					nlapiLogExecution('DEBUG', 'FilesReader recWithThisFileName', 'JSON: '+JSON.stringify(recWithThisFileName));

					var isFileToProcess = false;
					if(recWithThisFileName.length > 0){
						isFileToProcess = true;
						for (var i = 0; i < recWithThisFileName.length; i++) {
							if (recWithThisFileName[i].custrecord_il_evendbill_file_name == fileName) {
								isFileToProcess = false;
								break;
							}
						}
					}
					nlapiLogExecution('DEBUG', 'FilesReader isFileToProcess', 'Boolean: ' + isFileToProcess);
					if(recWithThisFileName.length==0 || isFileToProcess) {

						var linkedToPo = 'F';
						if(vendorId){
							linkedToPo = nlapiLookupField('vendor', vendorId, 'custentity_il_xml_link_po') || 'F';
						}
						var billProcessRec = nlapiCreateRecord('customrecord_il_import_passive_einv');
						billProcessRec.setFieldValue('name', docNumber+'_'+vendorId);
						billProcessRec.setFieldValue('externalid', docNumber+'_'+fileName);
						billProcessRec.setFieldValue('custrecord_passiveeinv_file', fileId);
						billProcessRec.setFieldValue('custrecord_il_evendbill_file_name', fileName);
						if (idAttachmentFile != null && idAttachFileUrl != '') {
							billProcessRec.setFieldValue('custrecord_e_vendb_attach_file_2', idAttachmentFile);
							billProcessRec.setFieldValue('custrecord_e_vendb_attach_file_url_2', idAttachFileUrl);
						}

						nlapiLogExecution('DEBUG', 'FilesReader toBeProcessedFiles cycle', 'docDateString: ' + docDateString);
						billProcessRec.setFieldValue('custrecord_il_evendbill_transaction_date', docDateString);

						billProcessRec.setFieldValue('custrecord_il_linked_to_po', linkedToPo);

						if (vendorId && vendorId > 0) {
							billProcessRec.setFieldValue('custrecord_passiveeinv_vendor', vendorId);
						}

						var transType = '';
						var isSelfInvoice;
						try {
							var typeDocumentConfig = getTransactionTypeAndIsSelfInvoiceByDocumentType(documentType);
							var transactionTypeIdList = typeDocumentConfig.transactionType;
							isSelfInvoice = typeDocumentConfig.isSelfInvoice;
							transType = getTransactionType(transactionTypeIdList, documentType);
						} catch (exc) {
							isInError = true;
							errorMessage = errorMessage ? errorMessage + ' | ' + exc.toString() : exc.toString();
						}

						checkIfICanContinueOrRescheduleScript();
						if (isInError) {
							billProcessRec.setFieldText('custrecord_il_passiveeinv_status', NONPROCESSABILE);
							billProcessRec.setFieldValue('custrecord_il_passiveeinv_import_error', errorMessage);
							File.setFolder(configuration.notProcessableFolderId);
							nlapiSubmitFile(File);
						} else {
							billProcessRec.setFieldText('custrecord_il_passiveeinv_status', PROCESSABILE);
							billProcessRec.setFieldValue('custrecord_il_passiveeinv_import_error', errorMessage);
							File.setFolder(configuration.processableFolderId);
							nlapiSubmitFile(File);
						}

						if (isSelfInvoice) {
							billProcessRec.setFieldText('custrecord_il_passiveeinv_status', NONPROCESSABILE);
							billProcessRec.setFieldValue('custrecord_il_passiveeinv_import_error', 'XML "Non Processabile" in quanto si tratta di Autofattura');
							File.setFolder(configuration.notProcessableFolderId);
							nlapiSubmitFile(File);
						}

						billProcessRec.setFieldValue('custrecord_il_passiveeinv_subsidiary', subsidiaryId);

						billProcessRec.setFieldValue('custrecord_il_evendbill_reception_date', nlapiDateToString(new Date()));


						var transType = '17';
						if (documentType == 'TD04' || documentType == 'TD08') {
							transType = '20';//'Bill Credit';
						} else if (documentType == 'TD01' || documentType == 'TD02' || documentType == 'TD03' || documentType == 'TD05' || documentType == 'TD06' || documentType == 'TD07') {
							transType = '17';//'Bill';
						}

						billProcessRec.setFieldValue('custrecord_il_evendbill_transaction_type', transType);

						checkIfICanContinueOrRescheduleScript();
						var idBillProcessRecord = nlapiSubmitRecord(billProcessRec);
						nlapiLogExecution('DEBUG', 'FilesReader toBeProcessedFiles cycle', 'id BillProcess Record: ' + idBillProcessRecord);
					}else{
						var parentFolderId = _getFolderIdOrCreateIt('[IL] E-Vendor Bill Folder');
						var attachmentFolder = _getFolderIdOrCreateIt('DUPLICATED E-VENDBILLS', parentFolderId);
						File.setFolder(attachmentFolder);
						nlapiSubmitFile(File);
						nlapiLogExecution('ERROR', 'A record already exists with this fileName: ' + fileName);
					}
				}else{

					checkIfICanContinueOrRescheduleScript();
					nlapiLogExecution('DEBUG', 'FilesReader toBeProcessedFiles cycle', 'Error: ' + errorMessage);
					var billProcessRec = nlapiCreateRecord('customrecord_il_import_passive_einv');
					billProcessRec.setFieldValue('name', '');
					billProcessRec.setFieldValue('custrecord_passiveeinv_file', fileId);
					billProcessRec.setFieldValue('custrecord_il_evendbill_file_name', fileName);

					billProcessRec.setFieldText('custrecord_il_passiveeinv_status', NONPROCESSABILE);
					billProcessRec.setFieldValue('custrecord_il_passiveeinv_import_error', errorMessage);
					File.setFolder(configuration.notProcessableFolderId);
					nlapiSubmitFile(File);


					checkIfICanContinueOrRescheduleScript();
					var idBillProcessRecord = nlapiSubmitRecord(billProcessRec);
					nlapiLogExecution('DEBUG', 'FilesReader toBeProcessedFiles cycle', 'id BillProcess Record: ' + idBillProcessRecord);
				}


				nlapiLogExecution('DEBUG', 'checkIfICanContinueOrRescheduleScript', 'Going to run checkIfICanContinueOrRescheduleScript');
				checkIfICanContinueOrRescheduleScript();
			})
		}

	});


}
//getTransactionTypeByDocumentType
function getTransactionTypeAndIsSelfInvoiceByDocumentType(documentType) {
	var customrecord_clu_il_document_typeSearch = nlapiSearchRecord("customrecord_clu_il_document_type", null,
		[
			["name", "contains", documentType],
			"AND",
			["isinactive", "is", "F"]
		],
		[
			new nlobjSearchColumn("custrecord_clu_il_documenttype_trantype"),
			new nlobjSearchColumn("custrecord_clu_il_documenttype_selfinvoi")
		]
	);
	if (!customrecord_clu_il_document_typeSearch || customrecord_clu_il_document_typeSearch.length == 0) {
		throw "NS_ERROR: Il tipo documento: "+documentType+", non è previso, contattare l’amministratore del sistema e controllare la configurazione."
	} else if (customrecord_clu_il_document_typeSearch.length > 1) {
		throw "NS_ERROR: Il tipo documento: "+documentType+", è configurato più di una volta, contattare l’amministratore del sistema e controllare la configurazione."
	}
	var transactionType = customrecord_clu_il_document_typeSearch[0].getValue(new nlobjSearchColumn("custrecord_clu_il_documenttype_trantype"));
	var isSelfInvoice = customrecord_clu_il_document_typeSearch[0].getValue(new nlobjSearchColumn("custrecord_clu_il_documenttype_selfinvoi"));
	var obj = {
		transactionType: transactionType ? transactionType.split(',') : false,
		isSelfInvoice: isSelfInvoice == 'T'
	}
	return obj;
}

function getTransactionType(transactionTypeIdList, documentType) {
	// https://netsuite.custhelp.com/app/answers/detail/a_id/29451/kw/Transaction%20Type%20list%20id
	var BILL_INTERNALID = "17";
	var BILL_CREDIT_INTERNALID = "20";

	var transType = '';
	if (transactionTypeIdList.indexOf(BILL_INTERNALID) == -1 && transactionTypeIdList.indexOf(BILL_CREDIT_INTERNALID) == -1) {
		throw "NS_ERROR: Il tipo di transazione "+documentType+" non è configurato per il ciclo passivo, né come “Bill”, né come “Bill Credit”, perciò non può essere importata, contattare l’amministratore del sistema e controllare la configurazione."
	} else if (transactionTypeIdList.indexOf(BILL_INTERNALID) != -1 && transactionTypeIdList.indexOf(BILL_CREDIT_INTERNALID) != -1) {
		throw "NS_ERROR: Il tipo di transazione "+documentType+" è: “Bill” e “Bill Credit” in contemporanea, contattare l’amministratore del sistema e controllare la configurazione."
	} else if (transactionTypeIdList.indexOf(BILL_INTERNALID) != -1) {
		transType = 'Bill';
	} else if (transactionTypeIdList.indexOf(BILL_CREDIT_INTERNALID) != -1) {
		transType = 'Bill Credit';
	}
	return transType;
}
