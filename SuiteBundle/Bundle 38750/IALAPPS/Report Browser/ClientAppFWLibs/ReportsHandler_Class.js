// JavaScript Document

ReportsHandler = function(_P)
{
	// TODO_AR: add UIHelpHandler

	this.DEBUG = new DebugHandlerClass({sCallerClassName: 'ReportsHandler',
																			bIsDebugMode: typeof(_P)!='undefined'?_P.bIsDebugMode||false:false});

	this.ERR = _P.oErrorHandler || new ErrorHandler({sCallerClassName: 'ReportsHandler',
																									 sAdministratorEmail: 'a.rivetti@clustin.com',
																									 bSendNotificationToAdminOnError: true,
																									 sLogOnServerURL: null,
																									 bLogOnServerOnError: false});

	this.sAppId = null;
	this.oGeneralConfigConfig = null;
	this.oUICulturesConfig = null;
	this.oProcessingSubsidiaryConfig = null;
	this.oDomHandlerConfig = null;
	this.oRegisterPagesHandlerConfig = null;
	this.oFormElementsConfig = null;
	this.oServerStatusConfig = null;
	this.oPageTypesConfig = null;
	this.oPagerConfig = null;

	this.oaFilters = [];

	if (typeof(APP.nSessionId) == 'undefined')
	{
		this.ERR._throwDeveloperError({sMethod: 'ReportsHandler Constructor', sAdditionalErrorInformation: 'APP.nSessionId is undefined: probably you forget to set variable in app run'});
	}

}

// --------------------------------------------------
// INIZIALIZZA LA CLASSE VALORIZZANDO TUTTI I MEMBRI DINAMICI FETCHATI DA SERVER
// --------------------------------------------------
ReportsHandler.prototype._init = function(_P)
{
	var _L = {};
	// eventuali setters iniziali di membri non fetchati da server ma settati di default nella classe:

	$.ajaxSetup({
								data: {
										appID: this._getAppId()
								}
							});

	APP.sApplicationId = this._getAppId();

	this.oClassInitializer = new ClassInitializer({oErrorHandler: this.ERR});

	this.bIsDebugMode = typeof(_P.oGeneralConfig)!='undefined'?_P.oGeneralConfig.bIsDebugMode||false:false;

	this._initReportClassStruct();

	this._initCulturesHandling();

	this._initFilters();

	this._initPageTypes();

	this._initGeneralConfigAndDrawFormElements({oInitParams: _P});

}
// --------------------------------------------------

// --------------------------------------------------
//
// --------------------------------------------------
ReportsHandler.prototype._initPageTypes = function()
{
	this.oRegisterPagesHandler._setReportPageTypes({oPageTypes: this._getPageTypes()});
	this.oRegisterPagesHandler._setReportPager({oPager: this._getPagerConfig()});
}
// --------------------------------------------------
// Inizializza le classi obbligatorie per una classe di tipo report
// per utilizzarle nella classe e per condividerle
// con le classi di piu' basso livello instanziate
// --------------------------------------------------
ReportsHandler.prototype._initReportClassStruct = function()
{
	var _L = {};

	this.saRequiredClasses = this._getRequiredClassesForReportClass();

	this.oClassInitializer._initAdditionalClasses({oSuper: this,
																								 sClassInitializerInstanceId: 'oClassInitializer',
																								 oInitParams: {
																																oGeneralConfig: {
																																									bIsDebugMode: this.bIsDebugMode
																																								}
																															},
																								 saRequiredClasses: this.saRequiredClasses
																								});
}
// --------------------------------------------------

// --------------------------------------------------
// Inizializza la gestione delle lingue
// --------------------------------------------------
ReportsHandler.prototype._initCulturesHandling = function()
{
	var _L = {};

	this.oUICultureHandler._setSupportedAppCultures({saSupportedAppCultures: this._getSupportedAppCultures()});

	_L.oNS_Context = new NS_Context({oErrorHandler: this.ERR});

	_L.sUserPreferencesIdCulture = _L.oNS_Context._getUserContext().oPreferences.sIdCulture;

	if (!this.oUICultureHandler._preferencesCultureIsSupportedByClientAPP({sPreferencesCulture: _L.sUserPreferencesIdCulture}))
	{
		_L.sUserIdFallbackCulture = this.oUICultureHandler._getFallbackCultureFromNotSupportedPreferencesCulture({sNotSupportedPreferencesCulture: _L.sUserPreferencesIdCulture})

		this.oUICultureHandler._setCurrentUICulture({sCurrentUICulture: _L.sUserIdFallbackCulture});
	}
	else
	{
		this.oUICultureHandler._setCurrentUICulture({sCurrentUICulture: _L.sUserPreferencesIdCulture});
	}

	// subscription for conditional form elements translation on user LANG change
	this.oUICultureHandler._addMethodToLiveTranslatorHandler({sMethodId: '_changeCultureToolsMsg', sClassIdentifier: 'UICulturesHandler'});
	this.oUICultureHandler._addMethodToLiveTranslatorHandler({sMethodId: '_changeLabelToSaveButton', sClassIdentifier: 'ClientFormHandlerClass'});
	this.oUICultureHandler._addMethodToLiveTranslatorHandler({sMethodId: '_changeLabelToSaveUnofficialButton', sClassIdentifier: 'ClientFormHandlerClass'});
	this.oUICultureHandler._addMethodToLiveTranslatorHandler({sMethodId: '_changeLabelToMergeButton', sClassIdentifier: 'ClientFormHandlerClass'});
	// subscription for conditional dashboards translation on user LANG change
	this.oUICultureHandler._addMethodToLiveTranslatorHandler({sMethodId: '_showConditionalMessageBoard', sClassIdentifier: 'ProcessingSubsidiaryClass'});
	this.oUICultureHandler._addMethodToLiveTranslatorHandler({sMethodId: '_showConditionalMessageBoard', sClassIdentifier: 'ReportPagesHandlerClass'});
	// subscription for conditional filter values translation on user LANG change
	this.oUICultureHandler._addMethodToLiveTranslatorHandler({sMethodId: '_setSubsidiaryFilterInitialValues', sClassIdentifier: 'ProcessingSubsidiaryClass'});
	this.oUICultureHandler._addMethodToLiveTranslatorHandler({sMethodId: '_setYearFilterValues', sClassIdentifier: 'ProcessingPeriodClass'});
	this.oUICultureHandler._addMethodToLiveTranslatorHandler({sMethodId: '_setFilterValues', sClassIdentifier: 'ProcessingStartMonthClass'});
	this.oUICultureHandler._addMethodToLiveTranslatorHandler({sMethodId: '_setFilterValues', sClassIdentifier: 'ProcessingEndMonthClass'});
}
// --------------------------------------------------

// --------------------------------------------------
// INIZIALIZZA IL GENERAL CONFIG CON I PARAMETRI DI CONFIG FETCHATI DAL SERVER
// DOPO DI CHE' NE EFFETTUA L'OVERRIDE CON EVENTUALI PARAMETRI SPECIFICATI NELL'INIT DELLA CLASSE
// --------------------------------------------------
ReportsHandler.prototype._initGeneralConfigAndDrawFormElements = function(_P)
{
	var _L = {};

	if (typeof (_P.oInitParams) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_initGeneralConfig', sAdditionalErrorInformation: '_P.oInitParams'});
	}

	this.oGeneralConfig._setMandatoryUrls({oaMandatoryUrls: this.oClassInitializer._getClassesMandatoryFetchUrls()});

	this.oGeneralConfig._fetchGeneralConfigAndThenDrawFormElements({oInitParams: _P.oInitParams});

	this.oGeneralConfig._setAfterCongifFetchCallback({oAfterCongifFetchCallback: this._setButtonsLabelsAfterCongifFetchCallback})
}
// --------------------------------------------------

// --------------------------------------------------
// Inizializza i filtri del report
// --------------------------------------------------
ReportsHandler.prototype._initFilters = function()
{
	var _L = {};

	for (_L.iCountFilters = 0; _L.iCountFilters < this.oaFilters.length ; _L.iCountFilters++)
	{
		_L.oFilter = this.oaFilters[_L.iCountFilters];

		switch(_L.oFilter.sPublicFilterIdentifier)
		{
			case 'subsidiary':
				_L.oFilter.oFilterHandler = this[this.oClassInitializer.oMapOfClassesAliases['ProcessingSubsidiaryClass']]
			break;

			case 'year':
				_L.oFilter.oFilterHandler = this[this.oClassInitializer.oMapOfClassesAliases['ProcessingPeriodClass']]
			break;

			case 'startmonth':
				_L.oFilter.oFilterHandler = this[this.oClassInitializer.oMapOfClassesAliases['ProcessingStartMonthClass']]
			break;

			case 'endmonth':
				_L.oFilter.oFilterHandler = this[this.oClassInitializer.oMapOfClassesAliases['ProcessingEndMonthClass']]
			break;
		}

		this.oReportFiltersHandler._setFilter({oFilter: _L.oFilter})
	}
}
// --------------------------------------------------

// **************************************************
// SETTERS / GETTERS
// **************************************************

// --------------------------------------------------
// Setta l'ID dell'applicazione
// --------------------------------------------------
ReportsHandler.prototype._setAppId = function(_P)
{
	var _L = {};

	if (typeof (_P.sAppId) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setAppId', sAdditionalErrorInformation: '_P.sAppId'});
	}

	this.sAppId = _P.sAppId;
}
// --------------------------------------------------

// --------------------------------------------------
// Restituisce l'ID dell'applicazione
// --------------------------------------------------
ReportsHandler.prototype._getAppId = function(_P)
{
	var _L = {};

	if (this.sAppId != null)
	{
		return this.sAppId;
	}
	this.ERR._throwUnexpectedNotValuedClassMember({sMethod: '_getAppId', sAdditionalErrorInformation: ' this.sAppId not setted. You MUST set it before ReportsHandler._init'});

}
// --------------------------------------------------

// --------------------------------------------------
// Setta i filtri del report
// --------------------------------------------------
ReportsHandler.prototype._setAppFilters = function(_P)
{
	var _L = {};

	if (typeof (_P.oaFilters) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setAppFilters', sAdditionalErrorInformation: '_P.oaFilters'});
	}

	this.oaFilters = _P.oaFilters;
}
// --------------------------------------------------

// --------------------------------------------------
// Restituisce il config del tipo di pagine
// --------------------------------------------------
ReportsHandler.prototype._getPageTypes = function(_P)
{
	var _L = {};

	if (this.oPageTypesConfig != null)
	{
		return this.oPageTypesConfig;
	}
	this.ERR._throwUnexpectedNotValuedClassMember({sMethod: '_getPageTypes', sAdditionalErrorInformation: ' this.oPageTypesConfig not setted. You MUST set it before ReportsHandler._init'});

}
// --------------------------------------------------

// --------------------------------------------------
// Restituisce il config del tipo di pagine
// --------------------------------------------------
ReportsHandler.prototype._getPagerConfig = function(_P)
{
	var _L = {};

	if (this.oPagerConfig != null)
	{
		return this.oPagerConfig;
	}
	this.ERR._throwUnexpectedNotValuedClassMember({sMethod: '_getPagerConfig', sAdditionalErrorInformation: ' this.oPagerConfig not setted. You MUST set it before ReportsHandler._init'});

}
// --------------------------------------------------

// --------------------------------------------------
// Setta i tipi di pagine presenti nel report
// --------------------------------------------------
ReportsHandler.prototype._setTemplatesAndPageTypes = function(_P)
{
	var _L = {};

	if (typeof (_P.oPageTypesConfig) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setTemplatesAndPageTypes', sAdditionalErrorInformation: '_P.oPageTypesConfig'});
	}
	else
	{
		if (typeof (_P.oPageTypesConfig.sRecognizePageTypeFromPageAttributeId) == 'undefined')
		{
			this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setTemplatesAndPageTypes', sAdditionalErrorInformation: '_P.oPageTypesConfig.sRecognizePageTypeFromPageAttributeId'});
		}

		if (typeof (_P.oPageTypesConfig.sDefaultPageTemplatePath) == 'undefined')
		{
			this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setTemplatesAndPageTypes', sAdditionalErrorInformation: '_P.oPageTypesConfig.sDefaultPageTemplatePath'});
		}

		if (typeof (_P.oPageTypesConfig.oaAdditionalOutputPageTypes) != 'undefined')
		{
			if (typeof (_P.oPageTypesConfig.oaAdditionalOutputPageTypes.length) == 'undefined')
			{
				this.ERR._throwDeveloperError({sMethod: '_setTemplatesAndPageTypes', sAdditionalErrorInformation: 'Wrong type for _P.oPageTypesConfig.oaAdditionalOutputPageTypes: expected array'});
			}
			else
			{
				if (_P.oPageTypesConfig.oaAdditionalOutputPageTypes.length < 1)
				{
					this.ERR._throwDeveloperError({sMethod: '_setTemplatesAndPageTypes', sAdditionalErrorInformation: 'oaAdditionalOutputPageTypes must contain at least 1 additional page type configuration'});
				}
			}

			for (_L.iCountAdditionalPageTypes = 0; _L.iCountAdditionalPageTypes < _P.oPageTypesConfig.oaAdditionalOutputPageTypes.length; _L.iCountAdditionalPageTypes++)
			{
				_L.oCurrentAdditionalPageType = _P.oPageTypesConfig.oaAdditionalOutputPageTypes[_L.iCountAdditionalPageTypes];

				if (typeof (_L.oCurrentAdditionalPageType.sTemplatePath) == 'undefined')
				{
					this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setTemplatesAndPageTypes', sAdditionalErrorInformation: '_L.oCurrentAdditionalPageType.sTemplatePath'});
				}

				if (typeof (_L.oCurrentAdditionalPageType.sType) == 'undefined')
				{
					this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setTemplatesAndPageTypes', sAdditionalErrorInformation: '_L.oCurrentAdditionalPageType.sType'});
				}
			}
		}

	}

	this.oPageTypesConfig = _P.oPageTypesConfig;

	if (typeof (_P.oPagerConfig) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setTemplatesAndPageTypes', sAdditionalErrorInformation: '_P.oPagerConfig'});
	}
	else
	{
		if (typeof (_P.oPagerConfig.sPaginatorTemplatePath) == 'undefined')
		{
			this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setTemplatesAndPageTypes', sAdditionalErrorInformation: '_P.oPagerConfig.sPaginatorTemplatePath'});
		}
	}

	this.oPagerConfig = _P.oPagerConfig
}
// --------------------------------------------------

// --------------------------------------------------
// Setta il config della classe GeneralConfigClass
// --------------------------------------------------
ReportsHandler.prototype._setGeneralConfigConfig = function(_P)
{
	var _L = {};

	if (typeof (_P.bUseBlockUIScreenLocker) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setGeneralConfigConfig', sAdditionalErrorInformation: '_P.bUseBlockUIScreenLocker'});
	}

	if (typeof (_P.sGeneralConfigFetchUrl) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setGeneralConfigConfig', sAdditionalErrorInformation: '_P.sGeneralConfigFetchUrl'});
	}

	if (typeof (_P.sRegisterContainerNodeId) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setGeneralConfigConfig', sAdditionalErrorInformation: '_P.sRegisterContainerNodeId'});
	}

	if (typeof (_P.sPaginatorContainerNodeId) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setGeneralConfigConfig', sAdditionalErrorInformation: '_P.sPaginatorContainerNodeId'});
	}

	if (typeof (_P.sUrlNetsuiteDataProxyService) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setGeneralConfigConfig', sAdditionalErrorInformation: '_P.sUrlNetsuiteDataProxyService'});
	}
	if (typeof (_P.sUrlNetsuiteFileProxyService) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setGeneralConfigConfig', sAdditionalErrorInformation: '_P.sUrlNetsuiteFileProxyService'});
	}
	this.oGeneralConfigConfig = {
																sInstanceId: 'oGeneralConfig',
																bUseBlockUIScreenLocker: _P.bUseBlockUIScreenLocker,
																sGeneralConfigFetchUrl: _P.sGeneralConfigFetchUrl,
																sRegisterContainerNodeId: _P.sRegisterContainerNodeId,
                                sPaginatorContainerNodeId: _P.sPaginatorContainerNodeId,
																sUrlNetsuiteDataProxyService: _P.sUrlNetsuiteDataProxyService,
																sUrlNetsuiteFileProxyService: _P.sUrlNetsuiteFileProxyService
															}
}
// --------------------------------------------------

// --------------------------------------------------
// restituisce il config della classe GeneralConfigClass
// --------------------------------------------------
ReportsHandler.prototype._getGeneralConfigConfig = function(_P)
{
	var _L = {};

	if (this.oGeneralConfigConfig != null)
	{
		return this.oGeneralConfigConfig;
	}
	this.ERR._throwUnexpectedNotValuedClassMember({sMethod: '_getGeneralConfigConfig', sAdditionalErrorInformation: ' this.oGeneralConfigConfig not setted. You MUST set it before ReportsHandler._init'});

}
// --------------------------------------------------

// --------------------------------------------------
// Setta il config della classe DomHandlerClass
// --------------------------------------------------
ReportsHandler.prototype._setDomHandlerConfig = function(_P)
{
	var _L = {};

	if (typeof (_P.bPaginatorMonthsAlwaysVisible) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setDomHandlerConfig', sAdditionalErrorInformation: '_P.bPaginatorMonthsAlwaysVisible'});
	}

	if (typeof (_P.oPageTemplateElementConfig) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setDomHandlerConfig', sAdditionalErrorInformation: '_P.oPageTemplateElementConfig'});
	}

	if (typeof (_P.oPageTemplateElementConfig.sHeaderNodeId) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setDomHandlerConfig', sAdditionalErrorInformation: '_P.oPageTemplateElementConfig.sHeaderNodeId'});
	}

	if (typeof (_P.oPageTemplateElementConfig.sBodyNodeId) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setDomHandlerConfig', sAdditionalErrorInformation: '_P.oPageTemplateElementConfig.sBodyNodeId'});
	}

	if (typeof (_P.oPagerTemplateElementConfig) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setDomHandlerConfig', sAdditionalErrorInformation: '_P.oPagerTemplateElementConfig'});
	}

	if (typeof (_P.oPagerTemplateElementConfig.sPageNodeId) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setDomHandlerConfig', sAdditionalErrorInformation: '_P.oPagerTemplateElementConfig.sPageNodeId'});
	}

	if (typeof (_P.oPagerTemplateElementConfig.sGroupByMonthNodeId) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setDomHandlerConfig', sAdditionalErrorInformation: '_P.oPagerTemplateElementConfig.sGroupByMonthNodeId'});
	}

	if (typeof (_P.oPagerTemplateElementConfig.sCurrentPageStyleClassId) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setDomHandlerConfig', sAdditionalErrorInformation: '_P.oPagerTemplateElementConfig.sCurrentPageStyleClassId'});
	}

	if (typeof (_P.oPagerTemplateElementConfig.sNotCurrentPageStyleClassId) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setDomHandlerConfig', sAdditionalErrorInformation: '_P.oPagerTemplateElementConfig.sNotCurrentPageStyleClassId'});
	}

	this.oDomHandlerConfig = {
                                 sInstanceId: 'oDomHandler',
                                 bPaginatorMonthsAlwaysVisible: _P.bPaginatorMonthsAlwaysVisible,
                                 oPageTemplateElementConfig: {
                                                                sHeaderNodeId: _P.oPageTemplateElementConfig.sHeaderNodeId,
                                                                sBodyNodeId: _P.oPageTemplateElementConfig.sBodyNodeId
                                                              },
                                 oPagerTemplateElementConfig: {
                                                                sPageNodeId: _P.oPagerTemplateElementConfig.sPageNodeId,
                                                                sGroupByMonthNodeId: _P.oPagerTemplateElementConfig.sGroupByMonthNodeId,
                                                                sCurrentPageStyleClassId: _P.oPagerTemplateElementConfig.sCurrentPageStyleClassId,
                                                                sNotCurrentPageStyleClassId: _P.oPagerTemplateElementConfig.sNotCurrentPageStyleClassId
                                                              }
                                }
}
// --------------------------------------------------

// --------------------------------------------------
// restituisce il config della classe DomHandlerClass
// --------------------------------------------------
ReportsHandler.prototype._getDomHandlerConfig = function(_P)
{
	var _L = {};

	if (this.oDomHandlerConfig != null)
	{
		return this.oDomHandlerConfig;
	}
	this.ERR._throwUnexpectedNotValuedClassMember({sMethod: '_getDomHandlerConfig', sAdditionalErrorInformation: ' this.oDomHandlerConfig not setted. You MUST set it before ReportsHandler._init'});

}
// --------------------------------------------------

// --------------------------------------------------
// Setta il config della classe ReportPagesHandlerClass
// --------------------------------------------------
ReportsHandler.prototype._setRegisterPagesHandlerConfig = function(_P)
{
	var _L = {};

	if (typeof (_P.bUseMessageBoard) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setRegisterPagesHandlerConfig', sAdditionalErrorInformation: '_P.bUseMessageBoard'});
	}

	if (typeof (_P.sIdMessageBoard) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setRegisterPagesHandlerConfig', sAdditionalErrorInformation: '_P.sIdMessageBoard'});
	}

	if (typeof (_P.sRegisterPagesFetchUrlKey) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setRegisterPagesHandlerConfig', sAdditionalErrorInformation: '_P.sRegisterPagesFetchUrlKey'});
	}

	this.oRegisterPagesHandlerConfig = {
																			 sInstanceId: 'oRegisterPagesHandler',
																			 bUseMessageBoard: _P.bUseMessageBoard,
																			 sIdMessageBoard: _P.sIdMessageBoard,
																			 sRegisterPagesFetchUrlKey: _P.sRegisterPagesFetchUrlKey
																			}
}
// --------------------------------------------------

// --------------------------------------------------
// restituisce il config della classe ReportPagesHandlerClass
// --------------------------------------------------
ReportsHandler.prototype._getRegisterPagesHandlerConfig = function(_P)
{
	var _L = {};

	if (this.oRegisterPagesHandlerConfig != null)
	{
		return this.oRegisterPagesHandlerConfig;
	}
	this.ERR._throwUnexpectedNotValuedClassMember({sMethod: '_getRegisterPagesHandlerConfig', sAdditionalErrorInformation: ' this.oRegisterPagesHandlerConfig not setted. You MUST set it before ReportsHandler._init'});

}
// --------------------------------------------------

// --------------------------------------------------
// Setta il config della classe ReportPagesHandlerClass
// --------------------------------------------------
ReportsHandler.prototype._setClientFormHandlerConfig = function(_P)
{

	var _L = {};

	if (typeof (_P.oFormElements) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setClientFormHandlerConfig', sAdditionalErrorInformation: '_P.oFormElements'});
	}

	if (typeof (_P.oFormElements.sIdFormElement) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setClientFormHandlerConfig', sAdditionalErrorInformation: '_P.oFormElements.sIdFormElement'});
	}

	if (typeof (_P.oFormElements.bUseSaveButton) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setClientFormHandlerConfig', sAdditionalErrorInformation: '_P.oFormElements.bUseSaveButton'});
	}

	if (typeof (_P.oFormElements.oSaveRegisterButtonConfig) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setClientFormHandlerConfig', sAdditionalErrorInformation: '_P.oFormElements.oSaveRegisterButtonConfig'});
	}

	if (typeof (_P.oFormElements.oSaveRegisterButtonConfig.sIdSaveButtonElement) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setClientFormHandlerConfig', sAdditionalErrorInformation: '_P.oFormElements.oSaveRegisterButtonConfig.sIdSaveButtonElement'});
	}

	if (typeof (_P.oFormElements.oSaveRegisterButtonConfig.sSaveButtonContainerTDId) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setClientFormHandlerConfig', sAdditionalErrorInformation: '_P.oFormElements.oSaveRegisterButtonConfig.sSaveButtonContainerTDId'});
	}

  if (typeof (_P.oFormElements.bUseSaveUnofficialButton) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setClientFormHandlerConfig', sAdditionalErrorInformation: '_P.oFormElements.bUseSaveUnofficialButton'});
	}

	if (typeof (_P.oFormElements.oSaveUnofficialRegisterButtonConfig) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setClientFormHandlerConfig', sAdditionalErrorInformation: '_P.oFormElements.oSaveUnofficialRegisterButtonConfig'});
	}

	if (typeof (_P.oFormElements.oSaveUnofficialRegisterButtonConfig.sIdSaveUnofficialButtonElement) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setClientFormHandlerConfig', sAdditionalErrorInformation: '_P.oFormElements.oSaveUnofficialRegisterButtonConfig.sIdSaveUnofficialButtonElement'});
	}

	if (typeof (_P.oFormElements.oSaveUnofficialRegisterButtonConfig.sSaveUnofficialButtonContainerTDId) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setClientFormHandlerConfig', sAdditionalErrorInformation: '_P.oFormElements.oSaveUnofficialRegisterButtonConfig.sSaveUnofficialButtonContainerTDId'});
	}

	if (typeof (_P.oFormElements.oShowRegisterButtonConfig) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setClientFormHandlerConfig', sAdditionalErrorInformation: '_P.oFormElements.oShowRegisterButtonConfig'});
	}

	if (typeof (_P.oFormElements.oShowRegisterButtonConfig.sIdShowRegisterElement) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setClientFormHandlerConfig', sAdditionalErrorInformation: '_P.oFormElements.oShowRegisterButtonConfig.sIdShowRegisterElement'});
	}

	if (typeof (_P.oFormElements.oShowRegisterButtonConfig.sShowRegisterButtonContainerTDId) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setClientFormHandlerConfig', sAdditionalErrorInformation: '_P.oFormElements.oShowRegisterButtonConfig.sShowRegisterButtonContainerTDId'});
	}

	if (typeof (_P.oFormElements.oaFiltersFormElements) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setClientFormHandlerConfig', sAdditionalErrorInformation: '_P.oFormElements.oaFiltersFormElements'});
	}

	this.oFormElementsConfig = {
																		 sInstanceId: 'oClientFormHandler',
																		 oFormElements: {
																											sButtonsClassId: _P.oFormElements.sButtonsClassId||'NSButtons',
																											sButtonsContainerTDClassId: _P.oFormElements.sButtonsContainerTDClassId||'NSbuttonTD',
																											sIdFormElement: _P.oFormElements.sIdFormElement,
																											bUseSaveButton: _P.oFormElements.bUseSaveButton,
																											bUseSaveUnofficialButton: _P.oFormElements.bUseSaveUnofficialButton,
																			 								bUseMergelButton: true,
																											oSaveRegisterButtonConfig : {
																																										sIdSaveButtonElement: _P.oFormElements.oSaveRegisterButtonConfig.sIdSaveButtonElement,
																																										sSaveButtonContainerTDId: _P.oFormElements.oSaveRegisterButtonConfig.sSaveButtonContainerTDId,
																																									},
																											oSaveUnofficialRegisterButtonConfig : {
																																										sIdSaveUnofficialButtonElement: _P.oFormElements.oSaveUnofficialRegisterButtonConfig.sIdSaveUnofficialButtonElement,
																																										sSaveUnofficialButtonContainerTDId: _P.oFormElements.oSaveUnofficialRegisterButtonConfig.sSaveUnofficialButtonContainerTDId,
																																									},
																											oShowRegisterButtonConfig : {
																																										sIdShowRegisterElement: _P.oFormElements.oShowRegisterButtonConfig.sIdShowRegisterElement,
																																										sShowRegisterButtonContainerTDId: _P.oFormElements.oShowRegisterButtonConfig.sShowRegisterButtonContainerTDId
																																									},
																											oaFiltersFormElements: _P.oFormElements.oaFiltersFormElements
																										}
																							}
}
// --------------------------------------------------

// --------------------------------------------------
// restituisce il config della classe ClientFormHandlerClass
// --------------------------------------------------
ReportsHandler.prototype._getClientFormHandlerConfig = function(_P)
{
	var _L = {};

	if (this.oFormElementsConfig != null)
	{
		return this.oFormElementsConfig;
	}
	this.ERR._throwUnexpectedNotValuedClassMember({sMethod: '_getClientFormHandlerConfig', sAdditionalErrorInformation: ' this.oFormElementsConfig not setted. You MUST set it before ReportsHandler._init'});

}
// --------------------------------------------------

// --------------------------------------------------
// Setta il config della classe UICulturesHandler
// --------------------------------------------------
ReportsHandler.prototype._setUICulturesConfig = function(_P)
{
	var _L = {};

	if (typeof (_P.bUseCultureTools) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setUICulturesConfig', sAdditionalErrorInformation: '_P.bUseCultureTools'});
	}

	if (_P.bUseCultureTools)
	{
		if (typeof (_P.sCultureToolsElementId) == 'undefined')
		{
			this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setUICulturesConfig', sAdditionalErrorInformation: '_P.sCultureToolsElementId'});
		}
	}

	this.oUICulturesConfig = {
														 sInstanceId: 'oUICultureHandler',
														 bUseCultureTools: _P.bUseCultureTools,
														 oCultureToolsConfig:
																									{
																										sCultureToolsElementId: _P.sCultureToolsElementId
																									}
														}
}
// --------------------------------------------------

// --------------------------------------------------
// restituisce il config della classe UICulturesHandler
// --------------------------------------------------
ReportsHandler.prototype._getUICulturesConfig = function(_P)
{
	var _L = {};

	if (this.oUICulturesConfig != null)
	{
		return this.oUICulturesConfig;
	}
	this.ERR._throwUnexpectedNotValuedClassMember({sMethod: '_getUICulturesConfig', sAdditionalErrorInformation: ' this.oUICulturesConfig not setted. You MUST set it before ReportsHandler._init'});

}
// --------------------------------------------------

// --------------------------------------------------
// Setta il config della classe ServerStatusHandler
// --------------------------------------------------
ReportsHandler.prototype._setServerStatusConfig = function(_P)
{
	var _L = {};

	if (typeof (_P.bPollServerStatus) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setServerStatusConfig', sAdditionalErrorInformation: '_P.bPollServerStatus'});
	}

	if (_P.bPollServerStatus)
	{
		if (typeof (_P.nMillisecondsServerStatusPollClock) == 'undefined')
		{
			this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setServerStatusConfig', sAdditionalErrorInformation: '_P.nMillisecondsServerStatusPollClock'});
		}

		if (typeof (_P.sServerStatusFetchUrlId) == 'undefined')
		{
			this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setServerStatusConfig', sAdditionalErrorInformation: '_P.sServerStatusFetchUrlId'});
		}
	}

	this.oServerStatusConfig = {
														 	 sInstanceId: 'oServerHandler',
															 bPollServerStatus: _P.bPollServerStatus,
															 nMillisecondsServerStatusPollClock: _P.nMillisecondsServerStatusPollClock,
															 sServerStatusFetchUrlId: _P.sServerStatusFetchUrlId
														}
}
// --------------------------------------------------

// --------------------------------------------------
// restituisce il config della classe ServerStatusHandler
// --------------------------------------------------
ReportsHandler.prototype._getServerStatusConfig = function(_P)
{
	var _L = {};

	if (this.oServerStatusConfig != null)
	{
		return this.oServerStatusConfig;
	}
	this.ERR._throwUnexpectedNotValuedClassMember({sMethod: '_getServerStatusConfig', sAdditionalErrorInformation: ' this.oServerStatusConfig not setted. You MUST set it before ReportsHandler._init'});

}
// --------------------------------------------------

// --------------------------------------------------
// Setta il config della classe ProcessingSubsidiaryClass
// --------------------------------------------------
ReportsHandler.prototype._setProcessingSubsidiaryConfig = function(_P)
{
	var _L = {};

	if (typeof (_P.bUseMessageBoard) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setProcessingSubsidiaryConfig', sAdditionalErrorInformation: '_P.bUseMessageBoard'});
	}

	if (typeof (_P.sIdMessageBoard) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setProcessingSubsidiaryConfig', sAdditionalErrorInformation: '_P.sIdMessageBoard'});
	}

	this.oProcessingSubsidiaryConfig = {
                                       sInstanceId: 'oProcessingSubsidiary',
                                       bUseMessageBoard: _P.bUseMessageBoard,
                                       sIdMessageBoard: _P.sIdMessageBoard
                                      }
}
// --------------------------------------------------

// --------------------------------------------------
// restituisce il config della classe ProcessingSubsidiaryClass
// --------------------------------------------------
ReportsHandler.prototype._getProcessingSubsidiaryConfig =  function(_P)
{
	var _L = {};

	if (this.oProcessingSubsidiaryConfig != null)
	{
		return this.oProcessingSubsidiaryConfig;
	}
	this.ERR._throwUnexpectedNotValuedClassMember({sMethod: '_setAppId', sAdditionalErrorInformation: ' this.oProcessingSubsidiaryConfig not setted. You MUST set it before ReportsHandler._init'});

}
// --------------------------------------------------

// --------------------------------------------------
// Restituisce le culture supportate dall'applicazione
// --------------------------------------------------
ReportsHandler.prototype._getSupportedAppCultures = function(_P)
{
	var _L = {};

	return ['en_US', 'it_IT'];
}
// --------------------------------------------------

// **************************************************
// FINE SETTERS / GETTERS
// **************************************************

// **************************************************
// CALLBACKS
// **************************************************
// --------------------------------------------------
// VIENE ESEGUITA DOPO IL FETCH DEL CONFIG settata tramite _setAfterCongifFetchCallback
// --------------------------------------------------
ReportsHandler.prototype._setButtonsLabelsAfterCongifFetchCallback = function(_P)
{
	_P.SUPER.DEBUG._logInConsole('_setButtonsLabelsAfterCongifFetchCallback','Begin')

	// dopo che il dizionario e' disponibile, setto il valore dei pulsanti salva e mostra registro
	_P.SUPER.oUICultureHandler._changeCultureToolsMsg();
	_P.SUPER.oClientFormHandler._setAPPSaveButtonDictionaryKeyForGetElementValue({sSaveButtonElementTranslationsKeyValue: 'form.buttonSave'})
	_P.SUPER.oClientFormHandler._setAPPSaveUnofficialButtonDictionaryKeyForGetElementValue({sSaveUnofficialButtonElementTranslationKeyValue: 'form.buttonUnofficialSave'})
	_P.SUPER.oClientFormHandler._setAPPShowRegisterButtonDictionaryKeyForGetElementValue({sShowRegisterButtonElementTranslationsKeyValue: 'form.buttonMerge'})

	_P.SUPER.oTemplatesHandler._setTemplatesUrls();

}
// --------------------------------------------------
// **************************************************
// FINE CALLBACKS
// **************************************************

// --------------------------------------------------
// restituisce la struttura di inizializzazione classi necessario
// per la classe reportsHandler
// --------------------------------------------------
ReportsHandler.prototype._getRequiredClassesForReportClass = function()
{
	var _L = {};

	return [
						{
							sClassId:'DebugHandlerClass',
							oConfig: {
												 sInstanceId: 'DEBUG',
												 sCallerClassName: 'ReportsHandler'
												}
						},
						{
							sClassId:'ErrorHandler',
							oConfig: {
												 sInstanceId: 'ERR',
												 sCallerClassName: 'ReportsHandler'
												}
						},
						{
							sClassId:'GeneralConfigClass',
							oConfig: this._getGeneralConfigConfig()
						},
						{
							sClassId:'NSConfigHandler',
							oConfig: {
												 sInstanceId: 'oNSConfig'
												}
						},
						{
							sClassId:'UICulturesHandler',
							oConfig: this._getUICulturesConfig()
						},
						{
							sClassId:'ProcessingPeriodClass',
							oConfig: {
												 sInstanceId: 'oProcessingPeriod'
												}
						},
						{
							sClassId:'ProcessingSubsidiaryClass',
							oConfig: this._getProcessingSubsidiaryConfig()
						},
						{
							sClassId:'ProcessingStartMonthClass',
							oConfig: {
												 sInstanceId: 'oProcessingStartMonth'
												}
						},
						{
							sClassId:'ProcessingEndMonthClass',
							oConfig: {
												 sInstanceId: 'oProcessingEndMonth'
												}
						},
						{
							sClassId:'DomHandlerClass',
							oConfig: this._getDomHandlerConfig()
						},
						{
							sClassId:'TemplatesHandlerClass',
							oConfig: {
												 sInstanceId: 'oTemplatesHandler'
												}
						},
						{
							sClassId:'EventHandlerClass',
							oConfig: {
												 sInstanceId: 'oEventHandler'
												}
						},
						{
							sClassId:'ServerStatusHandlerClass',
							oConfig: this._getServerStatusConfig()
						},
						{
							sClassId:'RecordsHandlerClass',
							oConfig: {
												 sInstanceId: 'oRecordsHandler'
												}
						},
						{
							sClassId:'ReportPagesHandlerClass',
							oConfig: this._getRegisterPagesHandlerConfig()
						},
						{
							sClassId:'ReportFiltersHandler',
							oConfig: {
												 sInstanceId: 'oReportFiltersHandler'
												}
						},
						{
							sClassId:'ClientFormHandlerClass',
							oConfig: this._getClientFormHandlerConfig()
						}
					]
}

// --------------------------------------------------
// Setta il valore di un filtro del report
// --------------------------------------------------
ReportsHandler.prototype.setReportFilterValue = function(_P)
{
	this.DEBUG._logInConsole('setReportFilterValue','Begin')

	this.oReportFiltersHandler._setReportFilterValue({sPublicFilterIdentifier: _P.sFilterIdentifier, oValue: _P.oValue})
}
// --------------------------------------------------

// --------------------------------------------------
// MOSTRA LA PRIMA PAGINA DEL REGISTRO IVA
// --------------------------------------------------
ReportsHandler.prototype.displayFirstPage = function(_P)
{
	this.DEBUG._logInConsole('displayFirstPage','Begin')
	this.oDomHandler._displayPage({nPageNumber: _P.nPageNumber});

}
// --------------------------------------------------

// --------------------------------------------------
// MOSTRA LA PRIMA PAGINA DI UN SEZIONALE DI UN REGISTRO IVA
// --------------------------------------------------
ReportsHandler.prototype.displayFirstSectionalPage = function(_P)
{
	this.oDomHandler._displayFirstSectionalPage({nPageNumber: _P.nPageNumber, sRegistryType:_P.sRegistryType, sSectionalType:_P.sSectionalType})

}
// --------------------------------------------------

// --------------------------------------------------
// WRAP pubblico di oDomHandler._displayFirstRegisterPage
// --------------------------------------------------
ReportsHandler.prototype.displayFirstSubRegisterPage = function(_P)
{
	var _L = {};

	this.DEBUG._logInConsole('displayFirstSubRegisterPage','Begin');
	this.oDomHandler._displayFirstRegisterPage({sRegistryType: _P.sRegistryType});

}
// --------------------------------------------------

ReportsHandler.prototype.displayPage = function(_P)
{
	this.DEBUG._logInConsole('displayPage','page change request: _P.nPageNumber: ' + _P.nPageNumber)
	this.oDomHandler._displayPage({nPageNumber: _P.nPageNumber});
}

ReportsHandler.prototype.openTransactionInView = function(_P)
{
	this.DEBUG._logInConsole('openTransactionInView','url navigate to request: _P.sUrlForViewTransaction: ' + _P.sUrlForViewTransaction)
	var _L = {};

	_L.oLinkToNetsuiteUrl = document.createElement('a');
	_L.oLinkToNetsuiteUrl.href = _P.sUrlForViewTransaction;
	_L.oLinkToNetsuiteUrl.target = '_blank';
	document.body.appendChild(_L.oLinkToNetsuiteUrl);
	_L.oLinkToNetsuiteUrl.click();

	document.body.removeChild(_L.oLinkToNetsuiteUrl)
	// alert("clicking " + _P.sUrlForViewTransaction)
}

// --------------------------------------------------
// WRAP Pubblico di oTemplatesHandler._mergeTemplateWithDataAndCreateHtmlRegister
// --------------------------------------------------
ReportsHandler.prototype.createRegisterHTMLOutput = function()
{
	this.DEBUG._logInConsole('createRegisterHTMLOutput','Begin')
	this.oTemplatesHandler._mergeTemplateWithDataAndCreateHtmlRegister();
}
// --------------------------------------------------

// --------------------------------------------------
// WRAP Pubblico di oRecordsHandler._saveRegister
// --------------------------------------------------
ReportsHandler.prototype.saveRegister = function()
{
	this.DEBUG._logInConsole('saveRegister','begin');
	this.oDomHandler._changeBlockUIMessage({sMessage: this.oUICultureHandler._getCommonLabel({sLabelKey: 'blockUI.MoreClasses.saving_register'})});
	this.oRecordsHandler._saveRegister();
}
// --------------------------------------------------

// --------------------------------------------------
// WRAP Pubblico di oRecordsHandler._saveRegister
// --------------------------------------------------
ReportsHandler.prototype.saveUnofficialRegister = function()
{
	this.DEBUG._logInConsole('saveUnofficialRegister','begin');
	this.oDomHandler._changeBlockUIMessage({sMessage: this.oUICultureHandler._getCommonLabel({sLabelKey: 'blockUI.MoreClasses.saving_register'})});
	this.oRecordsHandler._saveUnofficialRegister();
}
// --------------------------------------------------
