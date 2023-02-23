
UICulturesHandler = function(_P)
{
	this.ERR = _P.oErrorHandler || new ErrorHandler({sCallerClassName: 'UICulturesHandler',
																									 sAdministratorEmail: 'a.rivetti@clustin.com',
																									 bSendNotificationToAdminOnError: true,
																									 sLogOnServerURL: null,
																									 bLogOnServerOnError: false});
																									 
	this.DEBUG = new DebugHandlerClass({sCallerClassName: 'UICulturesHandler',bIsDebugMode: _P.bIsDebugMode});
	this.LOG = this.DEBUG._logInConsole;
	
	this.sServerStatusFetchUrlId = null;
	this.bPollServerStatus = null; 
	
	if (typeof(_P.oSuper) != 'undefined')
	{
		this.SUPER = _P.oSuper;
	}
	else
	{
		this.ERR._throwMissingMandatoryClassParameterError({sMethod: 'UICulturesHandler Constructor', sAdditionalErrorInformation: '_P.oSuper'});
	}
	  
	if (typeof(_P.sClassInitializerInstanceId) != 'undefined')
	{
		this.sClassInitializerInstanceId = _P.sClassInitializerInstanceId;
	}
	else
	{
		this.ERR._throwMissingMandatoryClassParameterError({sMethod: 'UICulturesHandler Constructor', sAdditionalErrorInformation: '_P.sClassInitializerInstanceId'});
	}
	
	this.bUseCultureTools = _P.bUseCultureTools||false;
	
	if (this.bUseCultureTools)
	{
		if (typeof(_P.oCultureToolsConfig) != 'undefined')
		{
			if (typeof(_P.oCultureToolsConfig.sCultureToolsElementId) != 'undefined')
			{
				this.sCultureToolsElementId = _P.oCultureToolsConfig.sCultureToolsElementId;
				// TODO_AR: check if element exist
			}
			else
			{
				this.ERR._throwMissingMandatoryClassParameterError({sMethod: 'UICulturesHandler Constructor', sAdditionalErrorInformation: '_P.oCultureToolsConfig.sCultureToolsElementId'});
			}
		}
		else
		{
			this.ERR._throwMissingMandatoryClassParameterError({sMethod: 'UICulturesHandler Constructor', sAdditionalErrorInformation: '_P.oCultureToolsConfig'});
		}
	}
	
	this.oClassHandler = this.SUPER[this.sClassInitializerInstanceId].oMapOfClassesAliases;


	this.sCurrentUICulture = null;
	this.saSupportedAppCultures = [];
	this.LANG = {};
	this.sRunningAppId = null;
	
	this.oMapOfLiveMethodToCall = {};
	this.oaLiveLabelTranslatorHandler = [];
}

clu.cla.FW.classhelper.extend({oClassConstructor_Base: clu.cla.FW.Object,
                               oClassConstructor_Extend: UICulturesHandler});

// --------------------------------------------------  
// INIT DELLA CLASSE
// -------------------------------------------------- 
UICulturesHandler.prototype._init = function(_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_init','Begin');
	
	// ***************************** CLASSES ALIAS *********************************
	this.DOM = this.SUPER[this.oClassHandler['DomHandlerClass']];
	
	// *******************************************************************************
	
	this.DEBUG._logInConsole('_init','End');
}

// --------------------------------------------------
// Chiama tutti i metodi aggiunti a oaLiveLabelTranslatorHandler 
// tramite la _addMethodToLiveTranslatorHandler che ridisegnano l'UI 
// e necessitano di refresh di traduzione in caso di cambio lingua
// --------------------------------------------------  
UICulturesHandler.prototype._callClassesLiveTranslationMethods = function(_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_callClassesLiveTranslationMethods','Begin');
	
	for (_L.iCountMethodToCall = 0; _L.iCountMethodToCall < this.oaLiveLabelTranslatorHandler.length; _L.iCountMethodToCall++)
	{
		_L.oLiveTranslationMethod = this.oaLiveLabelTranslatorHandler[_L.iCountMethodToCall]
		
		this.DEBUG._logInConsole('_callClassesLiveTranslationMethods','Calling method : ' + _L.oLiveTranslationMethod.sMethodId + ' of class: ' + _L.oLiveTranslationMethod.sClassIdentifier );
		
		_L.oLiveTranslationMethod.oClientClassHandler[_L.oLiveTranslationMethod.sMethodId]();
	}
}
// --------------------------------------------------  

// --------------------------------------------------
// Setta l'array di culture supportate dall'APP client
// --------------------------------------------------  
UICulturesHandler.prototype._addMethodToLiveTranslatorHandler = function(_P)
{
	var _L = {};
	
	if (typeof(_P.sMethodId) == 'undefined')
	{
		this.ERR._throwDeveloperError({sMethod: '_addMethodToLiveTranslatorHandler', sAdditionalErrorInformation: 'for add a method to live Translator Handler you MUST specify sMethodId in parameters'});
	}
	
	if (typeof(_P.sClassIdentifier) == 'undefined')
	{
		this.ERR._throwDeveloperError({sMethod: '_addMethodToLiveTranslatorHandler', sAdditionalErrorInformation: 'for add a method to live Translator Handler you MUST specify sClassIdentifier in parameters'});
	}
	
	if (typeof(this.oClassHandler[_P.sClassIdentifier]) == 'undefined')
	{
		this.ERR._throwDeveloperError({sMethod: '_addMethodToLiveTranslatorHandler', sAdditionalErrorInformation: 'cannot add method to live translation handler because Class (' + _P.sClassIdentifier + ') does not exist in this APP or is not instantiated'});
	}	
	
	_L.oClientClassHandler = this.SUPER[this.oClassHandler[_P.sClassIdentifier]]
	
	if (typeof(_L.oClientClassHandler[_P.sMethodId]) == 'undefined')
	{
		this.ERR._throwDeveloperError({sMethod: '_addMethodToLiveTranslatorHandler', sAdditionalErrorInformation: 'specified method (' + _P.sMethodId + ') does not exist in Class (' + _P.sClassIdentifier + ') that you specified'});
	}
	
	if (typeof(this.oMapOfLiveMethodToCall[_P.sClassIdentifier + _P.sMethodId]) == 'undefined')
	{
		this.oaLiveLabelTranslatorHandler.push({sMethodId: _P.sMethodId, sClassIdentifier: _P.sClassIdentifier, oClientClassHandler: _L.oClientClassHandler});
	}
	else
	{
		this.ERR._throwDeveloperError({sMethod: '_addMethodToLiveTranslatorHandler', sAdditionalErrorInformation: 'cannot add twice the same method/class identifier to live translator handler'});
	}
}
// --------------------------------------------------
// Setta l'array di culture supportate dall'APP client
// --------------------------------------------------                
UICulturesHandler.prototype._setSupportedAppCultures = function(_P)
{
	var _L = {};
	
	if (typeof(_P.saSupportedAppCultures) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setSupportedAppCultures', sAdditionalErrorInformation: '_P.saSupportedAppCultures' });
	}
	else
	{
		if (typeof(_P.saSupportedAppCultures.length) != 'undefined' && _P.saSupportedAppCultures.length > 0)
		{
			this.saSupportedAppCultures = _P.saSupportedAppCultures;
			
			this.DEBUG._logInConsole('_setCurrentUICulture','this.bUseCultureTools: ' + this.bUseCultureTools)
			
			if (this.bUseCultureTools)
			{
				_L.sMsgHtml = '';
				
				_L.saImagesUrls = [];
				_L.saImagesIdToAddClickFunction = [];
								
				for (_L.iCount = 0; _L.iCount < this.saSupportedAppCultures.length; _L.iCount++)
				{						
						switch (this.saSupportedAppCultures[_L.iCount])
						{
							case 'en_US':
							{
								_L.sMsgHtml += '<div class="flags" style="float: right;"><img style="cursor:pointer" id="flag_en_US" src="script=GetFileProxyURL&fileId=Resources/en_US.png" width="16" height="11" /></div>';
								_L.saImagesUrls.push('script=GetFileProxyURL&fileId=Resources/en_US.png');
								_L.saImagesIdToAddClickFunction.push({sElementId: 'flag_en_US', sIdCulture: 'en_US'});
							}
							break;
							
							case 'it_IT':
							{
								_L.sMsgHtml += '<div class="flags" style="float: right;"><img style="cursor:pointer" id="flag_it_IT" src="script=GetFileProxyURL&fileId=Resources/it_IT.png" width="16" height="11" /></div>';
								_L.saImagesUrls.push('script=GetFileProxyURL&fileId=Resources/it_IT.png');
								_L.saImagesIdToAddClickFunction.push({sElementId: 'flag_it_IT', sIdCulture: 'it_IT'});
							}
							break;

							default:
								_L.sMsgHtml += '<div class="flags">' + this.saSupportedAppCultures[_L.iCount] + '</div>'
							break
						}
				}
				
				_L.sMsgHtml += '<div id="flags_msg" style="float: right; text-align: right; font-family:Arial, Helvetica, sans-serif; font-size:11px;"></div>';
				
				this.DOM._preloadImages({saImagesUrls: _L.saImagesUrls});
				
				this.DOM._changeMessageBoard({sNodeId: this.sCultureToolsElementId	, sHtml: _L.sMsgHtml});
				
				for (_L.iCountImagesToAddFunction = 0 ; _L.iCountImagesToAddFunction < _L.saImagesIdToAddClickFunction.length; _L.iCountImagesToAddFunction++)
				{
					$('#' + _L.saImagesIdToAddClickFunction[_L.iCountImagesToAddFunction].sElementId).click({sIdCulture: _L.saImagesIdToAddClickFunction[_L.iCountImagesToAddFunction].sIdCulture},function(event) {
							
							this.DEBUG._logInConsole('culture img click funct',' calling _setCurrentUICulture for set this new culture: ' + event.data.sIdCulture)
							this._setCurrentUICulture({sCurrentUICulture: event.data.sIdCulture});
					}.bind(this));    
				}
			}
			
		}
		else
		{
			this.ERR._throwDeveloperError({sMethod: '_setSupportedAppCultures', sAdditionalErrorInformation: 'saSupportedAppCultures MUST contain at least 1 culture (lenght !>0) '});
		}
	}
	
}
// --------------------------------------------------   

// --------------------------------------------------
// Imposta una cultura al client in caso la sua impostata nelle preferenze 
// non sia supportata dall'APP client
// --------------------------------------------------                  
UICulturesHandler.prototype._getFallbackCultureFromNotSupportedPreferencesCulture = function(_P)
{
	var _L = {};
	
	if (typeof(_P.sNotSupportedPreferencesCulture) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_getFallbackCultureFromNotSupportedPreferencesCulture', sAdditionalErrorInformation: '_P.sNotSupportedPreferencesCulture' });
	}
	else
	{
		switch (_P.sNotSupportedPreferencesCulture)
		{
			default:
				return 'en_US'
			break;
		}
		
	}
	
}
// --------------------------------------------------   

// -------------------------------------------------- 
// Controlla se la cultura impostata nelle preferenze di Netsuite
// e' supportata dall'APP client
// --------------------------------------------------                  
UICulturesHandler.prototype._preferencesCultureIsSupportedByClientAPP = function(_P)
{
	var _L = {};
	
	if (typeof(_P.sPreferencesCulture) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_preferencesCultureIsSupportedByClientAPP', sAdditionalErrorInformation: '_P.sPreferencesCulture'});
	}
	else
	{
		if ($.inArray(_P.sPreferencesCulture, this.saSupportedAppCultures) > -1 )
		{
			return true;
		}
	}
	
	return false;
	
}
// --------------------------------------------------   

// -------------------------------------------------- 
// Controlla se la cultura impostata nelle preferenze di Netsuite
// e' supportata dall'APP client
// -------------------------------------------------- 
UICulturesHandler.prototype._setCurrentUICulture = function(_P)
{
	var _L = {};
	
	if (typeof(_P.sCurrentUICulture) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setCurrentUICulture', sAdditionalErrorInformation: '_P.sCurrentUICulture'});
	}
	else
	{
		this.sCurrentUICulture = _P.sCurrentUICulture;
		
		this.DEBUG._logInConsole('_setCurrentUICulture','UI Language set to: ' + this.sCurrentUICulture);
		
		if (this.bUseCultureTools)
		{
			
			for (_L.iCount = 0; _L.iCount < this.saSupportedAppCultures.length; _L.iCount++)
			{
					if (this.sCurrentUICulture != this.saSupportedAppCultures[_L.iCount])
					{						
						this.DOM._fadeImageTo({sImageId: 'flag_' + this.saSupportedAppCultures[_L.iCount], nFadeQty: 0.20});
					}
					else
					{						
						this.DOM._fadeImageTo({sImageId: 'flag_' + this.saSupportedAppCultures[_L.iCount], nFadeQty: 1});

					}
			}
			this.DEBUG._logInConsole('_setCurrentUICulture','Going to call _callClassesLiveTranslationMethods');
			this._callClassesLiveTranslationMethods();
		}
	}

}
// --------------------------------------------------   

// -------------------------------------------------- 
// Cambia il messaggio del toolbox gestione lingue
// -------------------------------------------------- 
UICulturesHandler.prototype._changeCultureToolsMsg = function()
{
	var _L = {};
	this.DEBUG._logInConsole('_changeCultureToolsMsg','Begin');
	
	if (this.bUseCultureTools)
	{
		this.sLanguageToolboxMsg = this._getCommonLabel({sLabelKey: 'form.UICulturesHandler.change_language'}) + ': ';
		this.DOM._changeElementText({sNodeId: 'flags_msg', sText: this.sLanguageToolboxMsg})
	}
}

// -------------------------------------------------- 
// Setta il dizionario per la gesione delle label dell'APP a seconda della cultura dello user
// -------------------------------------------------- 
UICulturesHandler.prototype._setUIDictionary = function(_P)
{
	var _L = {};
	
	if (typeof(_P.oDictionary) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setUIDictionary', sAdditionalErrorInformation: '_P.oDictionary'});
	}

	this.LANG = _P.oDictionary;

	this.DEBUG._logInConsole('_setUIDictionary','Got App dictionary');
	
}
// --------------------------------------------------   

// --------------------------------------------------  
// Setta il dizionario per la gesione delle label dell'APP a seconda della cultura dello user
// -------------------------------------------------- 
UICulturesHandler.prototype._dictionaryContainsAppDictionary = function(_P)
{
	var _L = {};
	
	if (typeof(_P.sAppId) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_dictionaryContainsAppDictionary', sAdditionalErrorInformation: '_P.sAppId'});
	}
	
	if (this.LANG[_P.sAppId] != 'undefined')
	{
		this._setAppDictionary({sAppId: _P.sAppId})
		return true;
	}
	
	return false;
	
}
// --------------------------------------------------   

// --------------------------------------------------  
// Setta il dictionary corrente
// -------------------------------------------------- 
UICulturesHandler.prototype._setAppDictionary = function(_P)
{
	var _L = {};
	
	if (typeof(_P.sAppId) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setAppDictionary', sAdditionalErrorInformation: '_P.sAppId'});
	}
	
	this.sRunningAppId = _P.sAppId;
	
}
// --------------------------------------------------   

// --------------------------------------------------  
// Restituisce la label specifica del dizionario Common data la chiave interna della label
// -------------------------------------------------- 
UICulturesHandler.prototype._getCommonLabel = function(_P)
{
	var _L = {};
	
	if (typeof(_P.sLabelKey) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_getCommonLabel', sAdditionalErrorInformation: '_P.sLabelKey'});
	}
	
	if (typeof(this.LANG['Commons']) == 'undefined')
	{
		this.ERR._throwUnhandledConceptualError({sMethod: '_getCommonLabel', sAdditionalErrorInformation: ' Dictionary does not contain Commons key'});	
	}
	
	if (this.sCurrentUICulture == null)
	{
		this.ERR._throwUnhandledConceptualError({sMethod: '_getCommonLabel', sAdditionalErrorInformation: ' this.sCurrentUICulture not yet setted. probably you are calling _getCommonLabel before calling _setCurrentUICulture'});	
	}
	
	if (typeof(this.LANG['Commons'][_P.sLabelKey])!= 'undefined')
	{
		return this.LANG['Commons'][_P.sLabelKey][this.sCurrentUICulture];
	}
	else
	{
		return 'Missing Translation Resource'
		// TODO_AR: mandare mail a sviluppatore
	}
	
	
	
}

// --------------------------------------------------  
// Restituisce la label specifica di questa APP data la chiave interna della label
// -------------------------------------------------- 
UICulturesHandler.prototype._getAppLabel = function(_P)
{
	var _L = {};
	
	if (typeof(_P.sLabelKey) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_getLabel', sAdditionalErrorInformation: '_P.sLabelKey'});
	}
	
	if (this.sRunningAppId == null)
	{
		// General config private class always call _dictionaryContainsAppDictionary that calls _setAppDictionary!!
		this.ERR._throwUnhandledConceptualError({sMethod: '_getAppLabel', sAdditionalErrorInformation: ' this.sRunningAppId not yet setted. probably you are calling _getAppLabel before fetching config'});	
	}
	
	if (this.sCurrentUICulture == null)
	{
		this.ERR._throwUnhandledConceptualError({sMethod: '_getAppLabel', sAdditionalErrorInformation: ' this.sCurrentUICulture not yet setted. probably you are calling _getAppLabel before calling _setCurrentUICulture'});	
	}
	
	if (typeof(this.LANG[this.sRunningAppId][_P.sLabelKey]) != 'undefined')
	{
		if (typeof(this.LANG[this.sRunningAppId][_P.sLabelKey][this.sCurrentUICulture])!= 'undefined')
		{
			return this.LANG[this.sRunningAppId][_P.sLabelKey][this.sCurrentUICulture];
		}
		else
		{
			return 'Missing Translation Resource'
			// TODO_AR: mandare mail a sviluppatore
		}
	}
	else
	{
			return 'Missing Translation Resource'
			// TODO_AR: mandare mail a sviluppatore
	}
	
	
}
// --------------------------------------------------  
