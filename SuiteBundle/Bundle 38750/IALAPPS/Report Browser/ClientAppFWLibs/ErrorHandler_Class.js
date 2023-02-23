
// **************************************************
// CLASS PURPOSE
// **************************************************

// ==================================================
// CONTEXT AVAILABILITY
// ==================================================
// Only Client Scripts
// --------------------------------------------------

// ==================================================
// @REQUIRES 
// ==================================================
// WHAT (which method) what class do if missing library
// [...]
// --------------------------------------------------

// ==================================================
// @METHODS 
// ==================================================
// method: what method do
// [...]
// --------------------------------------------------

// ==================================================
// @SETTERS 
// ==================================================
// setter method: which member set
// 		purpose of member
// [...]
// --------------------------------------------------

// ==================================================
// @GETTERS 
// ==================================================
// setter method: which member get
// [...]
// --------------------------------------------------

ErrorHandler = function(_P)
{
	this.DEBUG = new DebugHandlerClass({sCallerClassName: 'ErrorHandler',bIsDebugMode: true});
	
	this.oLastError = null;
	this.sAdministratorEmail = _P.sAdministratorEmail||null;
	this.bSendNotificationToAdminOnError = _P.bSendNotificationToAdminOnError||false;
	this.sLogOnServerURL = _P.sLogOnServerURL||null;
	this.bLogOnServerOnError = _P.bLogOnServerOnError||false;
	
	if (typeof(_P.sCallerClassName) != 'undefined')
	{
		this.sCallerClassName = _P.sCallerClassName;
	}
	else
	{
		this.sCallerClassName = 'unknow_class_caller';
	}
	
	if (typeof(_P.sCallerClassName) != 'undefined')
	{
		this.sCallerClassName = _P.sCallerClassName;
	}
	else
	{
		this.sCallerClassName = 'unknow_class_caller';
	}
	
	this.oErrorsSet = {};
	
	this.oErrorsSet['missingclassparameter'] = {sMessage: 'Missing mandatory class parameter: ',
																						 	sCode: 'MISSING PARAMETER'};
																							
	this.oErrorsSet['netsuiteerror'] = {sMessage: 'A Netsuite error occurred: ',
																			sCode: 'NETSUITE ERROR'};
																			
	this.oErrorsSet['servererror'] = {sMessage: 'A Server error occurred: ',
																			sCode: 'SERVER ERROR'};		
																																														
	this.oErrorsSet['missingmethodparameter'] = {sMessage: 'Missing mandatory method parameter: ',
																						 			sCode: 'MISSING PARAMETER'};
																									
	this.oErrorsSet['logicwrongvalue'] = {sMessage: 'A class member have a wrong or illogic value: ',
																						 			sCode: 'WRONG VALUE'};																									
																									
	this.oErrorsSet['conceptualerror'] = {sMessage: 'unexpected error: ',
																						 		sCode: 'UNEXPECTED ERROR'};		
																									
	this.oErrorsSet['windowerror'] = {sMessage: 'unexpected window error: ',
																						 		sCode: 'UNEXPECTED WINDOW ERROR'};		
																																															
	this.oErrorsSet['developererror'] = {sMessage: 'developer error: ',
																						 		sCode: 'DEVELOPER ERROR'};																																																
																									
	this.oErrorsSet['fetcherror'] = {sMessage: 'Cannot fetch data for: ',
																	 sCode: 'FETCH ERROR'};
																	 
	this.oErrorsSet['saveerror'] = {sMessage: 'Cannot save data',
																	 sCode: 'SAVE ERROR'};		
																	 															 
	this.oErrorsSet['unknown'] = {sMessage: 'unhandled error: ',
																	 sCode: 'UNHANDLED ERROR'};
	ErrorHandler.oaAllMyInstances.push(this)
}

clu.cla.FW.classhelper.extend({oClassConstructor_Base: clu.cla.FW.Object,
                               oClassConstructor_Extend: ErrorHandler});

ErrorHandler.oaAllMyInstances = [];
// --------------------------------------------------  
// COMPONE E RESTITUISCE IL MESSAGGIO DI ERRORE DATO IL CODICE ERRORE INTERNO E INFORMAZIONI ADDIZIONALI 
// _getErrorMessage({sAdditionalErrorInformation: , sInternalCode:})
// -------------------------------------------------- 

ErrorHandler.prototype._setErrorMailsConfig = function(_P)
{
	if (typeof (_P.sAdministratorEmail) == 'undefined')
	{
		this._throwMissingMandatoryMethodParameterError({sMethod: '_setErrorMailsConfig', sAdditionalErrorInformation: '_P.sAdministratorEmail'});
	}
	
	if (typeof (_P.bSendNotificationToAdminOnError) == 'undefined')
	{
		this._throwMissingMandatoryMethodParameterError({sMethod: '_setErrorMailsConfig', sAdditionalErrorInformation: '_P.bSendNotificationToAdminOnError'});
	}
	this.sAdministratorEmail = _P.sAdministratorEmail;
	this.bSendNotificationToAdminOnError = _P.bSendNotificationToAdminOnError;

}

ErrorHandler.prototype._setLogOnServerConfig = function(_P)
{
	if (typeof (_P.sLogOnServerUrl) == 'undefined')
	{
		this._throwMissingMandatoryMethodParameterError({sMethod: '_setLogOnServerConfig', sAdditionalErrorInformation: '_P.sLogOnServerUrl'});
	}
	
	if (typeof (_P.bLogOnServerOnError) == 'undefined')
	{
		this._throwMissingMandatoryMethodParameterError({sMethod: '_setLogOnServerConfig', sAdditionalErrorInformation: '_P.bLogOnServerOnError'});
	}
	
	this.sAdministratorEmail = _P.sLogOnServerUrl;
	this.bLogOnServerOnError = _P.bLogOnServerOnError;
}

ErrorHandler.prototype._getErrorMessage = function(_P)
{
	if (typeof(_P.sAdditionalErrorInformation) != 'undefined' && typeof(_P.sInternalCode) != 'undefined')
	{
		if (typeof(this.oErrorsSet[_P.sInternalCode]) != 'undefined')
		{
			return this.oErrorsSet[_P.sInternalCode].sMessage + _P.sAdditionalErrorInformation
		}
		else
		{
			return this.oErrorsSet['unknown'].sMessage + _P.sAdditionalErrorInformation
		}
	}
	else
	{
		return this.oErrorsSet['unknown'].sMessage;
	}
}
// -------------------------------------------------- 

// --------------------------------------------------  
// COMPONE E RESTITUISCE IL CODICE DI ERRORE ESTERNO DATO IL CODICE ERRORE INTERNO E INFORMAZIONI ADDIZIONALI
// _getErrorCode({sInternalCode:})
// -------------------------------------------------- 
ErrorHandler.prototype._getErrorCode = function(_P)
{
	if (typeof(_P.sInternalCode) != 'undefined')
	{
		if (typeof(this.oErrorsSet[_P.sInternalCode]) != 'undefined')
		{
			return this.oErrorsSet[_P.sInternalCode].sCode;
		}
		else
		{
			return this.oErrorsSet['unknown'].sCode;
		}
	}
	else
	{
		return this.oErrorsSet['unknown'].sCode;
	}
}
// -------------------------------------------------- 

// --------------------------------------------------  
// LANCIA ECCEZIONE WRAPPANDO LA THROW DI JS
// -------------------------------------------------- _throw({sMethod: '', sMessage: '', sCode: ''})
ErrorHandler.prototype._throw = function(_P)
{
		var _L = {};
		_L.oRilevantErrorInformationsDump = _P.oRilevantErrorInformationsDump || '-';
		_L.oJsErr = new Error ();
		_L.oInternalErr = {};
		_L.oErrorStack = 'No stack informations';
		
		if (typeof(_L.oJsErr.stack) != 'undefined')
		{
			_L.oErrorStack = _L.oJsErr.stack
			_L.oInternalErr.oErrorStack = _L.oErrorStack
		}
		 
		try{
			_L.sRilevantErrorInformationsDump = JSON.stringify(_L.oRilevantErrorInformationsDump)	;
		}
		catch(oExc)
		{
			_L.sRilevantErrorInformationsDump = 'Cannot convert rilevant information into JSON'
		}
		
		_L.oInternalErr.nSessionId = typeof(APP)!= 'undefined'?APP.nSessionId||null:null;
		_L.oInternalErr.message = 'CLS ' + this.sCallerClassName + ' on ' + _P.sMethod + ': ' + _P.sMessage;
		_L.oInternalErr.name = _P.sCode;
		_L.oInternalErr.classname = this.sCallerClassName;
		_L.oInternalErr.sRilevantErrorInformationsDump = _L.sRilevantErrorInformationsDump;
		
		
		_L.oJsErr.message = _L.oInternalErr.message;
		_L.oJsErr.name = _L.oInternalErr.name;
		_L.oJsErr.classname = _L.oInternalErr.classname;
		
		this.oLastError = _L.oInternalErr;
		
		throw(_L.oJsErr);
}
// --------------------------------------------------   

ErrorHandler.prototype.traceError = function(_P)
{
		var _L = {};
		
		this.NS_CTX = new NS_Context({oErrorHandler: this});
		
		if (typeof(_P) != 'undefined' && typeof(_P.oInternalErr) != 'undefined')
		{
			if(this.sAdministratorEmail != null && this.bSendNotificationToAdminOnError);
			{
				this._sendCommunicationToAdmin({oInternalErr: _P.oInternalErr})
			}
			
			if(this.sLogOnServerURL != null && this.bLogOnServerOnError)
			{
				this._logOnServer({oInternalErr: _P.oInternalErr});
			}	
		}
}


// --------------------------------------------------  
// LANCIA ECCEZIONE di tipo fetcherror
// -------------------------------------------------- 
ErrorHandler.prototype._throwFetchError = function(_P)
{
	var _L = {};
	
	_L.sMethod = typeof(_P)!='undefined'?_P.sMethod||'Not Provided':'Not Provided';
	_L.sAdditionalErrorInformation = typeof(_P)!='undefined'?_P.sAdditionalErrorInformation||null:null;
	_L.oDump = typeof(_P)!='undefined'?_P.oDump||null:null;
	
	if (_L.oDump != null)
	{
		_L.oRilevantErrorInformationsDump = {};
		_L.oRilevantErrorInformationsDump.sReason = 'Unknown'
		
		if (typeof(_L.oDump.responseText) != 'undefined')
		{
			if (_L.oDump.responseText.search('Could not determine customer compids') > -1	)
			{
				_L.oRilevantErrorInformationsDump.sReason = 'Could not determine customer compids'
			}
			
			if (_L.oDump.responseText.search('Notice ') > -1 && _L.oDump.responseText.search('/images/5square.gif') > -1)
			{
				_L.oRilevantErrorInformationsDump.sReason = 'Suite Script Error'
				_L.sNSErrorImageNode = $('img[src="/images/5square.gif"]', _L.oDump.responseText)
				
				if (_L.sNSErrorImageNode.length > 0)
				{
					if (typeof(_L.sNSErrorImageNode[0].parentNode) != 'undefined' && typeof(_L.sNSErrorImageNode[0].parentNode.innerText) != 'undefined')
					{
						_L.oRilevantErrorInformationsDump.sReason = _L.oRilevantErrorInformationsDump.sReason + ' - ' + _L.sNSErrorImageNode[0].parentNode.innerText
					}
				}
			}
		
		
			_L.oRilevantErrorInformationsDump.sStatus = _L.oDump.status || 'Unknown';
			_L.oRilevantErrorInformationsDump.sStatusText = _L.oDump.statusText || 'Unknown';
			
			if (_L.oRilevantErrorInformationsDump.sReason == 'Unknown')
			{
				_L.oRilevantErrorInformationsDump.responseText = _L.oDump.responseText || 'Unknown';
			}
		}
	}
	
	this._throw({sMethod: _L.sMethod, sMessage: this._getErrorMessage({sAdditionalErrorInformation: _L.sAdditionalErrorInformation, sInternalCode: 'fetcherror'}), sCode: this._getErrorCode({sInternalCode: 'fetcherror'}), oRilevantErrorInformationsDump: _L.oRilevantErrorInformationsDump})
	
}
// --------------------------------------------------

// --------------------------------------------------
// LANCIA ECCEZIONE di tipo saveonservererror
// -------------------------------------------------- 
ErrorHandler.prototype._throwSaveOnServerError = function(_P)
{
	var _L = {};
	
	_L.sMethod = typeof(_P)!='undefined'?_P.sMethod||'Not Provided':'Not Provided';
	_L.sAdditionalErrorInformation = typeof(_P)!='undefined'?_P.sAdditionalErrorInformation||null:null;
	_L.oDump = typeof(_P)!='undefined'?_P.oDump||null:null;
	
	if (_L.oDump != null)
	{
		_L.oRilevantErrorInformationsDump = {};
		_L.oRilevantErrorInformationsDump.sReason = 'Unknown'
		
		if (typeof(_L.oDump.responseText) != 'undefined')
		{
			if (_L.oDump.responseText.search('Could not determine customer compids') > -1	)
			{
				_L.oRilevantErrorInformationsDump.sReason = 'Could not determine customer compids'
			}
			
			if (_L.oDump.responseText.search('Notice ') > -1 && _L.oDump.responseText.search('/images/5square.gif') > -1)
			{
				_L.oRilevantErrorInformationsDump.sReason = 'Suite Script Error'
				_L.sNSErrorImageNode = $('img[src="/images/5square.gif"]', _L.oDump.responseText)
				
				if (_L.sNSErrorImageNode.length > 0)
				{
					if (typeof(_L.sNSErrorImageNode[0].parentNode) != 'undefined' && typeof(_L.sNSErrorImageNode[0].parentNode.innerText) != 'undefined')
					{
						_L.oRilevantErrorInformationsDump.sReason = _L.oRilevantErrorInformationsDump.sReason + ' - ' + _L.sNSErrorImageNode[0].parentNode.innerText
					}
				}
			}
			
			_L.oRilevantErrorInformationsDump.sStatus = _L.oDump.status || 'Unknown';
			_L.oRilevantErrorInformationsDump.sStatusText = _L.oDump.statusText || 'Unknown';
			
			if (_L.oRilevantErrorInformationsDump.sReason == 'Unknown')
			{
				_L.oRilevantErrorInformationsDump.responseText = _L.oDump.responseText || 'Unknown';
			}
		}
	}
	
	this._throw({sMethod: _L.sMethod, sMessage: this._getErrorMessage({sAdditionalErrorInformation: _L.sAdditionalErrorInformation, sInternalCode: 'saveerror'}), sCode: this._getErrorCode({sInternalCode: 'saveerror'}), oRilevantErrorInformationsDump: _L.oRilevantErrorInformationsDump})
	
}
// --------------------------------------------------   

// --------------------------------------------------  
// LANCIA ECCEZIONE di tipo missingclassparameter
// -------------------------------------------------- 
ErrorHandler.prototype._throwMissingMandatoryClassParameterError = function(_P)
{
	var _L = {};
	
	_L.sMethod = typeof(_P)!='undefined'?_P.sMethod||'Not Provided':'Not Provided';
	_L.sAdditionalErrorInformation = typeof(_P)!='undefined'?_P.sAdditionalErrorInformation||null:null;
	_L.oDump = typeof(_P)!='undefined'?_P.oDump||null:null;
	
	this._throw({sMethod: _L.sMethod, sMessage: this._getErrorMessage({sAdditionalErrorInformation: _L.sAdditionalErrorInformation, sInternalCode: 'missingclassparameter'}), sCode: this._getErrorCode({sInternalCode: 'missingclassparameter'})})
	
}
// --------------------------------------------------  

// --------------------------------------------------  
// LANCIA ECCEZIONE di tipo servererror
// -------------------------------------------------- 
ErrorHandler.prototype._throwServerError = function(_P)
{
	var _L = {};
	
	_L.sMethod = typeof(_P)!='undefined'?_P.sMethod||'Not Provided':'Not Provided';
	_L.sAdditionalErrorInformation = typeof(_P)!='undefined'?_P.sAdditionalErrorInformation||null:null;
	_L.oDump = typeof(_P)!='undefined'?_P.oDump||null:null;
	
	this._throw({sMethod: _L.sMethod, sMessage: this._getErrorMessage({sAdditionalErrorInformation: _L.sAdditionalErrorInformation, sInternalCode: 'servererror'}), sCode: this._getErrorCode({sInternalCode: 'servererror'})})
	
}
// --------------------------------------------------  

// --------------------------------------------------  
// LANCIA ECCEZIONE di tipo missingclassparameter
// -------------------------------------------------- 
ErrorHandler.prototype._throwNetsuiteError = function(_P)
{
	var _L = {};
	
	_L.sMethod = typeof(_P)!='undefined'?_P.sMethod||'Not Provided':'Not Provided';
	_L.sAdditionalErrorInformation = typeof(_P)!='undefined'?_P.sAdditionalErrorInformation||null:null;
	_L.oDump = typeof(_P)!='undefined'?_P.oDump||null:null;
	
	this._throw({sMethod: _L.sMethod, sMessage: this._getErrorMessage({sAdditionalErrorInformation: _L.sAdditionalErrorInformation, sInternalCode: 'netsuiteerror'}), sCode: this._getErrorCode({sInternalCode: 'netsuiteerror'}), oRilevantErrorInformationsDump: _L.oDump})
	
}
// --------------------------------------------------  

// --------------------------------------------------  
// LANCIA ECCEZIONE di tipo developererror
// -------------------------------------------------- 
ErrorHandler.prototype._throwDeveloperError = function(_P)
{
	var _L = {};
	
	_L.sMethod = typeof(_P)!='undefined'?_P.sMethod||'Not Provided':'Not Provided';
	_L.sAdditionalErrorInformation = typeof(_P)!='undefined'?_P.sAdditionalErrorInformation||null:null;
	_L.oDump = typeof(_P)!='undefined'?_P.oDump||null:null;
	
	this._throw({sMethod: _L.sMethod, sMessage: this._getErrorMessage({sAdditionalErrorInformation: _L.sAdditionalErrorInformation, sInternalCode: 'developererror'}), sCode: this._getErrorCode({sInternalCode: 'developererror'})})
	
}
// --------------------------------------------------  

// --------------------------------------------------  
// LANCIA ECCEZIONE di tipo missingmethodparameter
// -------------------------------------------------- 
ErrorHandler.prototype._throwMissingMandatoryMethodParameterError = function(_P)
{
	var _L = {};
	
	_L.sMethod = typeof(_P)!='undefined'?_P.sMethod||'Not Provided':'Not Provided';
	_L.sAdditionalErrorInformation = typeof(_P)!='undefined'?_P.sAdditionalErrorInformation||null:null;
	_L.oDump = typeof(_P)!='undefined'?_P.oDump||null:null;
	
	// TODO_AR: utilizzare sessione univoca (quella che viene loggata in log script, non ancora implementata) per creare file di log su server
	
	this._throw({sMethod: _L.sMethod, sMessage: this._getErrorMessage({sAdditionalErrorInformation: _L.sAdditionalErrorInformation, sInternalCode: 'missingmethodparameter'}), sCode: this._getErrorCode({sInternalCode: 'missingmethodparameter'})})
	
}
// -------------------------------------------------- 

// --------------------------------------------------  
// LANCIA ECCEZIONE di tipo logicwrongvalue
// -------------------------------------------------- 
ErrorHandler.prototype._throwUnexpectedNotValuedClassMember = function(_P)
{
	var _L = {};
	
	_L.sMethod = typeof(_P)!='undefined'?_P.sMethod||'Not Provided':'Not Provided';
	_L.sAdditionalErrorInformation = typeof(_P)!='undefined'?_P.sAdditionalErrorInformation||null:null;
	_L.oDump = typeof(_P)!='undefined'?_P.oDump||null:null;
	
	// TODO_AR: utilizzare sessione univoca (quella che viene loggata in log script, non ancora implementata) per creare file di log su server
	
	this._throw({sMethod: _L.sMethod, sMessage: this._getErrorMessage({sAdditionalErrorInformation: _L.sAdditionalErrorInformation, sInternalCode: 'logicwrongvalue'}), sCode: this._getErrorCode({sInternalCode: 'logicwrongvalue'})})
	
}
// -------------------------------------------------- 

// --------------------------------------------------  
// LANCIA ECCEZIONE di tipo missingmethodparameter
// -------------------------------------------------- 
ErrorHandler.prototype._throwUnhandledConceptualError = function(_P)
{
	var _L = {};
	
	_L.sMethod = typeof(_P)!='undefined'?_P.sMethod||'Not Provided':'Not Provided';
	_L.sAdditionalErrorInformation = typeof(_P)!='undefined'?_P.sAdditionalErrorInformation||null:null;
	_L.oDump = typeof(_P)!='undefined'?_P.oDump||null:null;
	
	// TODO_AR: utilizzare sessione univoca (quella che viene loggata in log script, non ancora implementata) per creare file di log su server
	
	this._throw({sMethod: _L.sMethod, sMessage: this._getErrorMessage({sAdditionalErrorInformation: _L.sAdditionalErrorInformation, sInternalCode: 'conceptualerror'}), sCode: this._getErrorCode({sInternalCode: 'conceptualerror'})})
	
}
// --------------------------------------------------    

// --------------------------------------------------  
// LANCIA ECCEZIONE di tipo missingmethodparameter
// -------------------------------------------------- 
ErrorHandler.prototype._throwUnhandledWindowError = function(_P)
{
	var _L = {};
	
	_L.sMethod = typeof(_P)!='undefined'?_P.sMethod||'Not Provided':'Not Provided';
	_L.sAdditionalErrorInformation = typeof(_P)!='undefined'?_P.sAdditionalErrorInformation||null:null;
	_L.oDump = typeof(_P)!='undefined'?_P.oDump||null:null;
	
	// TODO_AR: utilizzare sessione univoca (quella che viene loggata in log script, non ancora implementata) per creare file di log su server
	
	this._throw({sMethod: _L.sMethod, sMessage: this._getErrorMessage({sAdditionalErrorInformation: _L.sAdditionalErrorInformation, sInternalCode: 'windowerror'}), sCode: this._getErrorCode({sInternalCode: 'windowerror'})})
	
}
// --------------------------------------------------   

// --------------------------------------------------  
// MANDA UNA MAIL AGLI AMMINISTRATORI DI SISTEMA CON IL DETTAGLIO DEGLI ERRORI
// -------------------------------------------------- 
ErrorHandler.prototype._logOnServer = function(_P)
{
	var _L = {};	
	
	this.DEBUG._logInConsole('_logOnServer','begin')
	
	_L.sLogOnServerurl = this.sLogOnServerURL;
	
	$.ajax({
						type: "POST",
						url: _L.sLogOnServerurl,
						data: JSON.stringify({
																		oInternalErr: _P.oInternalErr
																 }),
						contentType: "application/json; charset=utf-8",
						dataType: 'json'
					});
}
// --------------------------------------------------   

// --------------------------------------------------  
// MANDA UNA MAIL AGLI AMMINISTRATORI DI SISTEMA CON IL DETTAGLIO DEGLI ERRORI
// -------------------------------------------------- 
ErrorHandler.prototype._sendCommunicationToAdmin = function(_P)
{
	var _L = {};	
	
	this.DEBUG._logInConsole('_sendCommunicationToAdmin','begin')
	
	_L.oUserContext = this.NS_CTX._getUserContext();
	
	_L.nSessionId = typeof(APP)!= 'undefined'?APP.nSessionId||'Unknown':'Unknown';
	
	_L.sApplicationId = typeof(APP)!= 'undefined'?APP.sApplicationId||'Unknown':'Unknown';
	
	_L.sSubj = 'An Error Has Occurred in a IAL report (' + _L.sApplicationId + ') for sessionID ' + _L.nSessionId
	_L.sMsg = '_L.oUserContext: ' + JSON.stringify(_L.oUserContext);
	_L.sMsg += '<BR>_L.oInternalErr: ' + JSON.stringify(_P.oInternalErr);
	
	if (this.sAdministratorEmail != null)
	{
		try
		{
			this.NS_CTX.NETSUITE.nlapiSendEmail(-5, this.sAdministratorEmail, _L.sSubj, _L.sMsg, null, null, null, null); 
		}
		catch(oExc)
		{
			this.oExc = oExc
		}
	}
	
}
// --------------------------------------------------   

