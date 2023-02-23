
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
// Client need to instantiate these classes:
//	- NSConfigHandler
//	- ClassInitializer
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

GeneralConfigClass = function(_P)
{
	this.ERR = _P.oErrorHandler || new ErrorHandler({sCallerClassName: 'GeneralConfigClass',
																									 sAdministratorEmail: 'a.rivetti@clustin.com',
																									 bSendNotificationToAdminOnError: true,
																									 sLogOnServerURL: null,
																									 bLogOnServerOnError: false});

	this.DEBUG = new DebugHandlerClass({sCallerClassName: 'GeneralConfigClass',bIsDebugMode: _P.bIsDebugMode});
	this.LOG = this.DEBUG._logInConsole;

	if (typeof(_P.oSuper) != 'undefined')
	{
		this.SUPER = _P.oSuper;
	}
	else
	{
		this.ERR._throwMissingMandatoryClassParameterError({sMethod: 'GeneralConfigClass constructor', sAdditionalErrorInformation: '_P.oSuper'});
	}


	if (typeof(_P.sClassInitializerInstanceId) != 'undefined')
	{
		this.sClassInitializerInstanceId = _P.sClassInitializerInstanceId;
	}
	else
	{
		this.ERR._throwMissingMandatoryClassParameterError({sMethod: 'GeneralConfigClass Constructor', sAdditionalErrorInformation: '_P.sClassInitializerInstanceId'});
	}

	this.oClassHandler = this.SUPER[this.sClassInitializerInstanceId].oMapOfClassesAliases;

  this.bUseBlockUIScreenLocker = null;
	this.oAfterCongifFetchCallback = null;
	this.oaMandatoryUrls = [];

  // informazioni riguardanti gli url per il fetch degli oggetti server
  this.oFetchUrls = {};

	if (typeof(_P.sGeneralConfigFetchUrl) != 'undefined')
	{
		this.sGeneralConfigFetchUrl = _P.sGeneralConfigFetchUrl;
	}
	else
	{
		this.ERR._throwMissingMandatoryClassParameterError({sMethod: 'GeneralConfigClass Constructor', sAdditionalErrorInformation: '_P.sGeneralConfigFetchUrl'});
	}

	if (typeof(_P.sRegisterContainerNodeId) != 'undefined')
	{
		this.sRegisterContainerNodeId = _P.sRegisterContainerNodeId;
	}
	else
	{
		this.ERR._throwMissingMandatoryClassParameterError({sMethod: 'GeneralConfigClass Constructor', sAdditionalErrorInformation: '_P.sRegisterContainerNodeId'});
	}

	if (typeof(_P.sPaginatorContainerNodeId) != 'undefined')
	{
		this.sPaginatorContainerNodeId = _P.sPaginatorContainerNodeId;
	}
	else
	{
		this.ERR._throwMissingMandatoryClassParameterError({sMethod: 'GeneralConfigClass Constructor', sAdditionalErrorInformation: '_P.sPaginatorContainerNodeId'});
	}

	if (typeof(_P.sUrlNetsuiteDataProxyService) != 'undefined')
	{
		this.sUrlNetsuiteDataProxyService = _P.sUrlNetsuiteDataProxyService;
	}
	else
	{
		this.ERR._throwMissingMandatoryClassParameterError({sMethod: 'GeneralConfigClass Constructor', sAdditionalErrorInformation: '_P.sUrlNetsuiteDataProxyService'});
	}

	if (typeof(_P.sUrlNetsuiteFileProxyService) != 'undefined')
	{
		this.sUrlNetsuiteFileProxyService = _P.sUrlNetsuiteFileProxyService;
	}
	else
	{
		this.ERR._throwMissingMandatoryClassParameterError({sMethod: 'GeneralConfigClass Constructor', sAdditionalErrorInformation: '_P.sUrlNetsuiteFileProxyService'});
	}

	this._setUseBlockUIScreenLockerAndDivId({bUseBlockUIScreenLocker: typeof(_P)!='undefined'?_P.bUseBlockUIScreenLocker||false:false});
}

clu.cla.FW.classhelper.extend({oClassConstructor_Base: clu.cla.FW.Object,
                               oClassConstructor_Extend: GeneralConfigClass});

// --------------------------------------------------
// INIT DELLA CLASSE
// --------------------------------------------------
GeneralConfigClass.prototype._init = function(_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_init','Begin');

	// ***************************** CLASSES ALIAS *********************************
	this.LANG = this.SUPER[this.oClassHandler['UICulturesHandler']];
	this.EVNT = this.SUPER[this.oClassHandler['EventHandlerClass']];
	this.NSCONF = this.SUPER[this.oClassHandler['NSConfigHandler']];
	this.FORM = this.SUPER[this.oClassHandler['ClientFormHandlerClass']];
	this.TMPL = this.SUPER[this.oClassHandler['TemplatesHandlerClass']];

	// *******************************************************************************

	this.DEBUG._logInConsole('_init','End');
}

// --------------------------------------------------
// SETTER CONFIG
// --------------------------------------------------
GeneralConfigClass.prototype._setGeneralConfig = function(_P)
{
	var _L = {};

	if (typeof(_P.oGeneralConfig)== 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setGeneralConfig', sAdditionalErrorInformation: '_P.oGeneralConfig: ' + JSON.stringify(_P)});
	}

	// check mandatory fetch URL
	if (typeof(_P.oGeneralConfig.oFetchUrls)!= 'undefined')
	{
  	this.oFetchUrls = _P.oGeneralConfig.oFetchUrls;

		for(_L.iCountMandatoryUrls = 0; _L.iCountMandatoryUrls < this.oaMandatoryUrls.length; _L.iCountMandatoryUrls++)
		{
			if (typeof(this.oFetchUrls[this.oaMandatoryUrls[_L.iCountMandatoryUrls].sLogicKey])== 'undefined')
			{
				this.ERR._throwDeveloperError({sMethod: '_setGeneralConfig', sAdditionalErrorInformation: 'this.oFetchUrls does not contain a mandatory url: ' + this.oaMandatoryUrls[_L.iCountMandatoryUrls].sLogicKey});
			}
		}

		for(_L.sUrlKey in this.oFetchUrls)
		{
			this.oFetchUrls[_L.sUrlKey] = this.sUrlNetsuiteDataProxyService	+ this.oFetchUrls[_L.sUrlKey];
		}
	}
	else
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setGeneralConfig', sAdditionalErrorInformation: '_P.oGeneralConfig.oFetchUrls: ' + JSON.stringify(_P.oGeneralConfig)});
	}


	if (typeof(_P.oGeneralConfig.bIsOneWorld)!= 'undefined')
	{
		this.NSCONF._setConfig({oNSConfig: {bIsOneWorld: _P.oGeneralConfig.bIsOneWorld}})
	}
	else
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setGeneralConfig', sAdditionalErrorInformation: '_P.oGeneralConfig.bIsOneWorld: ' + JSON.stringify(_P.oGeneralConfig)});
	}

	this.stateisvalid = true;
	if (typeof(_P.oGeneralConfig.stateisvalid)!= 'undefined')
	{
		this.stateisvalid = _P.oGeneralConfig.stateisvalid;

		APP.stateisvalid = this.stateisvalid;
	}

	if (typeof(_P.oGeneralConfig.oDictionary)!= 'undefined')
	{
		this.LANG._setUIDictionary({oDictionary: _P.oGeneralConfig.oDictionary});

		if (!this.LANG._dictionaryContainsAppDictionary({sAppId: this.SUPER._getAppId()}))
		{
			this.ERR._throwDeveloperError({sMethod: '_setGeneralConfig', sAdditionalErrorInformation: ' Dictionary does not contain current app: ' + this.SUPER._getAppId()});
		}
	}
	else
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setGeneralConfig', sAdditionalErrorInformation: '_P.oGeneralConfig.oDictionary: ' + JSON.stringify(_P.oGeneralConfig)});
	}

}
// --------------------------------------------------

GeneralConfigClass.prototype._fetchGeneralConfigAndThenDrawFormElements = function(_P)
{
	// fetch e set dei membri del  general config
	// se non specificati in fase di init vengono utilizzati quelli del server
	this._fetchGeneralConfig().then(
		function()
		{
			this.FORM._drawFormElements();

			if (this.oAfterCongifFetchCallback != null)
			{
				this.DEBUG._logInConsole('_fetchGeneralConfigAndThenDrawFormElements.thenOK','Going to call this.oAfterCongifFetchCallback')

				this.oAfterCongifFetchCallback({SUPER: this.SUPER});
			}

			this.EVNT._fireEvent({sCustomEvent: 'classready'});
		}.bind(this),
		function()
		{
			this.ERR._throwFetchError({sMethod: '_fetchGeneralConfigAndThenDrawFormElements.thenKO', sAdditionalErrorInformation: 'general config'});
		}.bind(this)
	);
}

// --------------------------------------------------
// FETCH DEL CONFIG
// --------------------------------------------------
GeneralConfigClass.prototype._fetchGeneralConfig = function ()
{
	var _L = {};

	return $.ajax({
				type: "GET",
				url: this.sGeneralConfigFetchUrl,
				data: {},
				dataType: 'json'
			}).then(
						function(oaXHR_getGeneralConfig)
						{
							this.DEBUG._logInConsole('_fetchGeneralConfig','fetch results oaXHR_getGeneralConfig');
							this._setGeneralConfig(oaXHR_getGeneralConfig);
						}.bind(this),
						function(oaXHR_getGeneralConfig)
						{
							this.ERR._throwFetchError({sMethod: '_fetchGeneralConfig', sAdditionalErrorInformation: 'general config', oDump: oaXHR_getGeneralConfig});
						}.bind(this)
					)
}
// --------------------------------------------------

// --------------------------------------------------
// SETTER PER IL MEMBRO bUseBlockUIScreenLocker
// --------------------------------------------------
GeneralConfigClass.prototype._setUseBlockUIScreenLockerAndDivId = function(_P)
{
	this.DEBUG._logInConsole('_setUseBlockUIScreenLockerAndDivId','_P: ' + JSON.stringify(_P))
	if (typeof(_P.bUseBlockUIScreenLocker) != 'undefined' && _P.bUseBlockUIScreenLocker != null)
	{
		this.bUseBlockUIScreenLocker = _P.bUseBlockUIScreenLocker;
	}
}
// --------------------------------------------------

// --------------------------------------------------
// SETTER PER IL MEMBRO oaMandatoryUrls
// identifica gli ID logici degli URL che oFetchUrls
// deve obbligatoriamente contenere perche' utilizzati da qualche classe istanziata
// --------------------------------------------------
GeneralConfigClass.prototype._setMandatoryUrls = function(_P)
{
	var _L = {};

	if (typeof(_P.oaMandatoryUrls) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setMandatoryUrls', sAdditionalErrorInformation: '_P.oaMandatoryUrls'});
	}

	this.oaMandatoryUrls = _P.oaMandatoryUrls;

	for(_L.iCountMandatoryUrls = 0; _L.iCountMandatoryUrls < this.oaMandatoryUrls.length; _L.iCountMandatoryUrls++)
	{
		if (typeof(this.oaMandatoryUrls[_L.iCountMandatoryUrls].sLogicKey) == 'undefined')
		{
			this.ERR._throwDeveloperError({sMethod: '_setMandatoryUrls', sAdditionalErrorInformation: 'this.oaMandatoryUrls['+_L.iCountMandatoryUrls+'] does not contain .sLogicKey property'});
		}
	}
}
// --------------------------------------------------

// --------------------------------------------------
// SETTER PER IL MEMBRO oAfterCongifFetchCallback
// --------------------------------------------------
GeneralConfigClass.prototype._setAfterCongifFetchCallback = function(_P)
{
	var _L = {};

	if (typeof(_P.oAfterCongifFetchCallback) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setAfterCongifFetchCallback', sAdditionalErrorInformation: '_P.oAfterCongifFetchCallback'});
	}

	this.oAfterCongifFetchCallback = _P.oAfterCongifFetchCallback;
}
// --------------------------------------------------