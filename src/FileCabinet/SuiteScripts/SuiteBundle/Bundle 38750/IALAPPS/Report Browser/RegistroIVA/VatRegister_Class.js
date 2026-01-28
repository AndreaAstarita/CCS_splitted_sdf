// JavaScript Document

VatRegisterClass = function(_P)
{
	var _L = {};
	
	this.oMiscUtil = new MiscUtils();
	
	_L.sIsDebugMode = this.oMiscUtil.getURLParameter({sParam: 'dm'});
	
	this.bIsDebugMode = _L.sIsDebugMode == 'T'?true:false;
	
	this.ERR = _P.oErrorHandler || new ErrorHandler({sCallerClassName: 'VatRegisterClass',
																									 sAdministratorEmail: 'a.rivetti@clustin.com',
																									 bSendNotificationToAdminOnError: true,
																									 sLogOnServerURL: null,
																									 bLogOnServerOnError: false});
	
	this.DEBUG = new DebugHandlerClass({sCallerClassName: 'VatRegisterClass',
																		  bIsDebugMode: this.bIsDebugMode});
																			
																			
	this.LOG = this.DEBUG._logInConsole;
	
	this.sAppId = 'VatRegister';
	
	if (typeof(_P.sUrlNetsuiteDataProxyService) != 'undefined')
	{
		this.sUrlNetsuiteDataProxyService = _P.sUrlNetsuiteDataProxyService;
	}
	else
	{
		this.ERR._throwMissingMandatoryClassParameterError({sMethod: 'VatRegisterClass constructor', sAdditionalErrorInformation: '_P.sUrlNetsuiteDataProxyService'});	
	}
	
	if (typeof(_P.sUrlNetsuiteFileProxyService) != 'undefined')
	{
		this.sUrlNetsuiteFileProxyService = _P.sUrlNetsuiteFileProxyService;
	}
	else
	{
		this.ERR._throwMissingMandatoryClassParameterError({sMethod: 'VatRegisterClass constructor', sAdditionalErrorInformation: '_P.sUrlNetsuiteFileProxyService'});	
	}
	
	if (typeof(APP.nSessionId) == 'undefined')
	{
		this.ERR._throwDeveloperError({sMethod: 'every classes', sAdditionalErrorInformation: 'APP.nSessionId is undefined: probably you forget to set variable in app run'});
	}
}

// --------------------------------------------------  
// INIZIALIZZA LA CLASSE SETTANDO I PARAMETRI PER 
// LA CLASSE ReportsHandler e chiamandone la _init()
// --------------------------------------------------  
VatRegisterClass.prototype._init = function(_P)
{
	var _L = {};
	
	this.oReportHandler = new ReportsHandler({oErrorHandler: this.ERR});
	
	this.oReportHandler._setAppId({sAppId: this.sAppId})
	
	this.oReportHandler._setGeneralConfigConfig({
																								 bUseBlockUIScreenLocker: true, 
																								 sGeneralConfigFetchUrl: this.sUrlNetsuiteDataProxyService + '&ca=getVTGeneralConfig',
																								 sRegisterContainerNodeId: 'Register',
																								 sPaginatorContainerNodeId: 'RegisterPaginator',
																								 sUrlNetsuiteDataProxyService: this.sUrlNetsuiteDataProxyService,
																								 sUrlNetsuiteFileProxyService: this.sUrlNetsuiteFileProxyService
																							 });
	
	this.oReportHandler._setUICulturesConfig({
																							bUseCultureTools: true, 
																							sCultureToolsElementId: 'CultureToolsBoard'
																						});
	
	this.oReportHandler._setProcessingSubsidiaryConfig({
																												bUseMessageBoard: true, 
																												sIdMessageBoard: 'SubsidiaryMessageBoard'
																											});
	
	this.oReportHandler._setRegisterPagesHandlerConfig({
																												bUseMessageBoard: true, 
																												sIdMessageBoard: 'PagesMessageBoard', 
																												sRegisterPagesFetchUrlKey: 'VT_TransactionsPages'
																											});
	
	this.oReportHandler._setServerStatusConfig({
																							 bPollServerStatus: true,
																							 nMillisecondsServerStatusPollClock: 10000,
																							 sServerStatusFetchUrlId: 'ServerWorkStatusDetails'
																						});

	this.oReportHandler._setDomHandlerConfig({
																							bPaginatorMonthsAlwaysVisible: false, 
																							oPageTemplateElementConfig: {
																																						sHeaderNodeId: 'page_header_',
																																						sBodyNodeId: 'transactions_container_'
																																					 },
																							oPagerTemplateElementConfig: {
																																							sPageNodeId: 'paginator_page_',
																																							sGroupByMonthNodeId: 'paginator_regMonths_',
																																							sCurrentPageStyleClassId: 'currentPage',
																																							sNotCurrentPageStyleClassId: 'notCurrentPage'
																																						}
																						});
															
	this.oReportHandler._setClientFormHandlerConfig({
																									 oFormElements: {
																																		sButtonsClassId: 'NSButtons',
																																		sButtonsContainerTDClassId: 'NSbuttonTD',
																																		sIdFormElement: 'ReportFiltersForm',
																																		bUseSaveButton: true,
																																		bUseSaveUnofficialButton: true,
																																		oSaveRegisterButtonConfig : {
																																																	sIdSaveButtonElement: 'saveStart',
																																																	sSaveButtonContainerTDId: 'saveStartTD',
																																																},
																																		oSaveUnofficialRegisterButtonConfig : {
																																																	sIdSaveUnofficialButtonElement: 'saveUnofficialStart',
																																																	sSaveUnofficialButtonContainerTDId: 'saveUnofficialStartTD',
																																																},
																																		oShowRegisterButtonConfig : {
																																																	sIdShowRegisterElement: 'mergeStart',
																																																	sShowRegisterButtonContainerTDId: 'mergeStartTD'
																																																},
																																		oaFiltersFormElements: [
																																															{
																																																sPublicFilterIdentifier: 'subsidiary',
																																																sIdFilterElement: 'entry_nIdSubsidiary',
																																																sFilterType: 'select',
																																																sDivContainerClassId: 'NSSelectDiv',
																																																sFilterElementClassId: 'NSSelect',
																																																sLabel: null
																																															},
																																															{
																																																sPublicFilterIdentifier: 'year',
																																																sIdFilterElement: 'entry_nYear',
																																																sFilterType: 'select',
																																																sDivContainerClassId: 'NSSelectDiv',
																																																sFilterElementClassId: 'NSSelect',
																																																sLabel: null
																																															},
																																															{
																																																sPublicFilterIdentifier: 'startmonth',
																																																sIdFilterElement: 'entry_nStartMonth',
																																																sFilterType: 'select',
																																																sDivContainerClassId: 'NSSelectDiv',
																																																sFilterElementClassId: 'NSSelect',
																																																sLabelKey: 'form.VatRegisterClass.Labels.FromPeriod'
																																															},
																																															{
																																																sPublicFilterIdentifier: 'endmonth',
																																																sIdFilterElement: 'entry_nEndMonth',
																																																sFilterType: 'select',
																																																sDivContainerClassId: 'NSSelectDiv',
																																																sFilterElementClassId: 'NSSelect',
																																																sLabelKey: 'form.VatRegisterClass.Labels.ToPeriod'
																																															}
																																														]
																																	}
																														})
	
	
	this.oReportHandler._setAppFilters({
																			oaFilters:[
																									{
																										sPublicFilterIdentifier: 'subsidiary',
																										sServerURLParamName: 'nIdSubsidiary',
																										sObjectFilterHandlerMemberName: 'nIdSubsidiary',
																										sFilterIsInvalidIf: 'minorOrEqualToZero',
																										sSetterMethodName: '_setIdSubsidiary',
																										sGetInitialValuesMethodName: '_fetchInitialValues',
																										sSetterMethodParamName: 'nIdSubsidiary',
																										sIdFilterElement: 'entry_nIdSubsidiary'
																															
																									},
																									{
																										sPublicFilterIdentifier: 'year',
																										sServerURLParamName: 'nYear',
																										sObjectFilterHandlerMemberName: 'nYear',
																										sFilterIsInvalidIf: 'minorOrEqualToZero',
																										sSetterMethodName: '_setnYear',
																										sGetInitialValuesMethodName: '_setInitialValues',
																										sSetterMethodParamName: 'nYear',
																										sIdFilterElement: 'entry_nYear',
																									},
																									{
																										sPublicFilterIdentifier: 'startmonth',
																										sServerURLParamName: 'nStartMonth',
																										sObjectFilterHandlerMemberName: 'nStartMonth',
																										sFilterIsInvalidIf: 'minorToZero',
																										sSetterMethodName: '_setStartMonth',
																										sGetInitialValuesMethodName: '_setInitialValues',
																										sSetterMethodParamName: 'nStartMonth',
																										sIdFilterElement: 'entry_nStartMonth'
																									},
																									{
																										sPublicFilterIdentifier: 'endmonth',
																										sServerURLParamName: 'nEndMonth',
																										sObjectFilterHandlerMemberName: 'nEndMonth',
																										sFilterIsInvalidIf: 'minorToZero',
																										sSetterMethodName: '_setEndMonth',
																										sGetInitialValuesMethodName: '_setInitialValues',
																										sSetterMethodParamName: 'nEndMonth',
																										sIdFilterElement: 'entry_nEndMonth'
																									}
																								]
																		});

	this.oReportHandler._setTemplatesAndPageTypes({
																									oPageTypesConfig:{
																																		sRecognizePageTypeFromPageAttributeId: 'sRegistryType',
																																		sDefaultPageTemplatePath: 'Templates/VatRegister_Purchases_SinglePage.txt',
																																		oaAdditionalOutputPageTypes: [
																																																	{
																																																		sTemplatePath: 'Templates/VatRegister_Sales_SinglePage.txt',
																																																		sType: 'CLU_IL_VATREGSUBTYPE__SALES'
																																																	},
																																																	{
																																																		sTemplatePath: 'Templates/VatRegister_Sales_SinglePage.txt',
																																																		sType: 'CLU_IL_VATREGSUBTYPE__ESALES'
																																																	},
																																																	{
																																																		sTemplatePath: 'Templates/VatRegister_Sales_SinglePage.txt',
																																																		sType: 'CLU_IL_VATREGSUBTYPE__VATMOSS'
																																																	},
																																																	{
																																																		sTemplatePath: 'Templates/VatRegister_CashSales_SinglePage.txt',
																																																		sType: 'CLU_IL_VATREGSUBTYPE__CASHSALES'
																																																	}
																																												]
																																	},
																									oPagerConfig:{
																																	sPaginatorTemplatePath: 'Templates/VatRegister_Paginator_SinglePage.txt'
																																}
																								});
	
	this.oReportHandler._init({
															oGeneralConfig: {
																								bIsDebugMode: this.bIsDebugMode,
																							}
														});
}
// --------------------------------------------------  

