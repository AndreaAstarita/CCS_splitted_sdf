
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

ClassInitializer = function(_P)
{
	// oggetto contenitore di membri e metodi per la gestione del debug della classe
	this.DEBUG = new DebugHandlerClass({sCallerClassName: 'ClassInitializer',
																							bIsDebugMode: typeof(_P)!='undefined'?_P.bIsDebugMode||false:false});
	this.LOG = this.DEBUG._logInConsole;
	
	this.ERR = _P.oErrorHandler || new ErrorHandler({sCallerClassName: 'ClassInitializer',
																									 sAdministratorEmail: 'a.rivetti@clustin.com',
																									 bSendNotificationToAdminOnError: true,
																									 sLogOnServerURL: null,
																									 bLogOnServerOnError: false});
																				 
	this.oMapOfClassesAliases = {};
	this.oaClassesMandatoryFetchUrls = [];
}

clu.cla.FW.classhelper.extend({oClassConstructor_Base: clu.cla.FW.Object,
                               oClassConstructor_Extend: ClassInitializer});
															 
// --------------------------------------------------
// INIZIALIZZA SUL CLIENT LE ISTANZE DELLE CLASSI DESIDERATE
// --------------------------------------------------
ClassInitializer.prototype._getClassesMandatoryFetchUrls = function()
{
	var _L = {};
	this.DEBUG._logInConsole('_getClassesMandatoryFetchUrls','Begin')
	
	return this.oaClassesMandatoryFetchUrls;
}
// --------------------------------------------------

// --------------------------------------------------  
// INIZIALIZZA SUL CLIENT LE ISTANZE DELLE CLASSI DESIDERATE
// --------------------------------------------------
ClassInitializer.prototype._initAdditionalClasses = function(_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_initAdditionalClasses','Begin')
	
	_L.oRequiredClasses = {};
	
	if (typeof(_P.oInitParams.oGeneralConfig) != 'undefined' && typeof(_P.oInitParams.oGeneralConfig.bIsDebugMode) != 'undefined' && typeof(_P.oInitParams.oGeneralConfig.bIsDebugMode) == 'boolean')
	{
		_L.bIsDebugMode = _P.oInitParams.oGeneralConfig.bIsDebugMode;
	}
	else
	{
		_L.bIsDebugMode = false;	
	}
	
	if (typeof (_P.oSuper) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_initAdditionalClasses', sAdditionalErrorInformation: '_P.oSuper'});
	}
	
	if (typeof (_P.oInitParams) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_initAdditionalClasses', sAdditionalErrorInformation: '_P.oInitParams'});
	}
	
	if (typeof (_P.sClassInitializerInstanceId) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_initAdditionalClasses', sAdditionalErrorInformation: '_P.sClassInitializerInstanceId'});
	}
	else
	{
		this.sClassInitializerInstanceId = _P.sClassInitializerInstanceId	
	}
	
	if (typeof (_P.saRequiredClasses) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_initAdditionalClasses', sAdditionalErrorInformation: '_P.saRequiredClasses'});
	}
	
	for (_L.iCountRequiredClasses = 0; _L.iCountRequiredClasses < _P.saRequiredClasses.length; _L.iCountRequiredClasses++)
	{
		if (typeof(_P.saRequiredClasses[_L.iCountRequiredClasses].sClassId) != 'undefined')
		{
			_L.oRequiredClasses[_P.saRequiredClasses[_L.iCountRequiredClasses].sClassId] = {};
		}
		else
		{
			this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_initAdditionalClasses', sAdditionalErrorInformation: '_P.saRequiredClasses['+_L.iCountRequiredClasses+'].sClassId '});	
		}
		
		if (typeof(_P.saRequiredClasses[_L.iCountRequiredClasses].oConfig) != 'undefined')
		{
			if (typeof(_P.saRequiredClasses[_L.iCountRequiredClasses].oConfig.sInstanceId) != 'undefined')
			{
				_L.oRequiredClasses[_P.saRequiredClasses[_L.iCountRequiredClasses].sClassId].oConfig = _P.saRequiredClasses[_L.iCountRequiredClasses].oConfig;
			}
			else
			{
				this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_initAdditionalClasses', sAdditionalErrorInformation: '_P.saRequiredClasses['+_L.iCountRequiredClasses+'].oConfig.sInstanceId'});
			}
		}
		else
		{
			this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_initAdditionalClasses', sAdditionalErrorInformation: '_P.saRequiredClasses['+_L.iCountRequiredClasses+'].oConfig '});	
		}
		
	}
	
	_L.sCurrentInstantiatingClass = 'GeneralConfigClass';
	if (typeof(_L.oRequiredClasses[_L.sCurrentInstantiatingClass]) != 'undefined')
	{
		
		_L.oClassInitializerConfig = _L.oRequiredClasses[_L.sCurrentInstantiatingClass].oConfig;
		_L.oClassInitializerConfig.bIsDebugMode = _L.bIsDebugMode;
		_L.oClassInitializerConfig.oSuper = _P.oSuper;
		_L.oClassInitializerConfig.sClassInitializerInstanceId = this.sClassInitializerInstanceId;
		_L.oClassInitializerConfig.oErrorHandler = this.ERR;
		
		if (typeof(GeneralConfigClass) == 'undefined')
		{
			this.ERR._throwDeveloperError({sMethod: '_initAdditionalClasses', sAdditionalErrorInformation: 'Cannot find ' + _L.sCurrentInstantiatingClass + ' Class. Probably you forget to add class file in <script src=""></script> definition of the current APP or there is a syntax error in class file'});
		}
		
		_P.oSuper[_L.oClassInitializerConfig.sInstanceId] = new GeneralConfigClass(_L.oClassInitializerConfig);
		
		this.oMapOfClassesAliases[_L.sCurrentInstantiatingClass] = _L.oClassInitializerConfig.sInstanceId;
	}
	
	_L.sCurrentInstantiatingClass = 'UICulturesHandler';
	if (typeof(_L.oRequiredClasses[_L.sCurrentInstantiatingClass]) != 'undefined')
	{
		
		_L.oClassInitializerConfig = _L.oRequiredClasses[_L.sCurrentInstantiatingClass].oConfig;
		_L.oClassInitializerConfig.bIsDebugMode = _L.bIsDebugMode;
		_L.oClassInitializerConfig.oSuper = _P.oSuper;
		_L.oClassInitializerConfig.sClassInitializerInstanceId = this.sClassInitializerInstanceId;
		_L.oClassInitializerConfig.oErrorHandler = this.ERR;
		
		if (typeof(UICulturesHandler) == 'undefined')
		{
			this.ERR._throwDeveloperError({sMethod: '_initAdditionalClasses', sAdditionalErrorInformation: 'Cannot find ' + _L.sCurrentInstantiatingClass + ' Class. Probably you forget to add class file in <script src=""></script> definition of the current APP or there is a syntax error in class file'});
		}
		
		_P.oSuper[_L.oClassInitializerConfig.sInstanceId] = new UICulturesHandler(_L.oClassInitializerConfig);
		
		this.oMapOfClassesAliases[_L.sCurrentInstantiatingClass] = _L.oClassInitializerConfig.sInstanceId;
	}	
	
	_L.sCurrentInstantiatingClass = 'NSConfigHandler';
	if (typeof(_L.oRequiredClasses[_L.sCurrentInstantiatingClass]) != 'undefined')
	{
		
		_L.oClassInitializerConfig = _L.oRequiredClasses[_L.sCurrentInstantiatingClass].oConfig;
		_L.oClassInitializerConfig.bIsDebugMode = _L.bIsDebugMode;
		_L.oClassInitializerConfig.oSuper = _P.oSuper;
		_L.oClassInitializerConfig.sClassInitializerInstanceId = this.sClassInitializerInstanceId;
		_L.oClassInitializerConfig.oErrorHandler = this.ERR;
		if (typeof(NSConfigHandler) == 'undefined')
		{
			this.ERR._throwDeveloperError({sMethod: '_initAdditionalClasses', sAdditionalErrorInformation: 'Cannot find ' + _L.sCurrentInstantiatingClass + ' Class. Probably you forget to add class file in <script src=""></script> definition of the current APP or there is a syntax error in class file'});
		}
		
		_P.oSuper[_L.oClassInitializerConfig.sInstanceId] = new NSConfigHandler(_L.oClassInitializerConfig);
		
		this.oMapOfClassesAliases[_L.sCurrentInstantiatingClass] = _L.oClassInitializerConfig.sInstanceId;
	}
	
	_L.sCurrentInstantiatingClass = 'ProcessingPeriodClass';
	if (typeof(_L.oRequiredClasses[_L.sCurrentInstantiatingClass]) != 'undefined')
	{
		
		_L.oClassInitializerConfig = _L.oRequiredClasses[_L.sCurrentInstantiatingClass].oConfig;
		_L.oClassInitializerConfig.bIsDebugMode = _L.bIsDebugMode;
		_L.oClassInitializerConfig.oSuper = _P.oSuper;
		_L.oClassInitializerConfig.sClassInitializerInstanceId = this.sClassInitializerInstanceId;
		_L.oClassInitializerConfig.oErrorHandler = this.ERR;
		if (typeof(ProcessingPeriodClass) == 'undefined')
		{
			this.ERR._throwDeveloperError({sMethod: '_initAdditionalClasses', sAdditionalErrorInformation: 'Cannot find ' + _L.sCurrentInstantiatingClass + ' Class. Probably you forget to add class file in <script src=""></script> definition of the current APP or there is a syntax error in class file'});
		}
		
		_P.oSuper[_L.oClassInitializerConfig.sInstanceId] = new ProcessingPeriodClass(_L.oClassInitializerConfig);

		this.oMapOfClassesAliases[_L.sCurrentInstantiatingClass] = _L.oClassInitializerConfig.sInstanceId;
		this.oaClassesMandatoryFetchUrls.push({sLogicKey: 'YearFilterValues'});
	}
	
	_L.sCurrentInstantiatingClass = 'ProcessingStartMonthClass';
	if (typeof(_L.oRequiredClasses[_L.sCurrentInstantiatingClass]) != 'undefined')
	{
		
		_L.oClassInitializerConfig = _L.oRequiredClasses[_L.sCurrentInstantiatingClass].oConfig;
		_L.oClassInitializerConfig.bIsDebugMode = _L.bIsDebugMode;
		_L.oClassInitializerConfig.oSuper = _P.oSuper;
		_L.oClassInitializerConfig.sClassInitializerInstanceId = this.sClassInitializerInstanceId;
		_L.oClassInitializerConfig.oErrorHandler = this.ERR;
		if (typeof(ProcessingPeriodClass) == 'undefined')
		{
			this.ERR._throwDeveloperError({sMethod: '_initAdditionalClasses', sAdditionalErrorInformation: 'Cannot find ' + _L.sCurrentInstantiatingClass + ' Class. Probably you forget to add class file in <script src=""></script> definition of the current APP or there is a syntax error in class file'});
		}
		
		_P.oSuper[_L.oClassInitializerConfig.sInstanceId] = new ProcessingStartMonthClass(_L.oClassInitializerConfig);

		this.oMapOfClassesAliases[_L.sCurrentInstantiatingClass] = _L.oClassInitializerConfig.sInstanceId;
		this.oaClassesMandatoryFetchUrls.push({sLogicKey: 'StartMonthFilterValues'});
	}
	
	_L.sCurrentInstantiatingClass = 'ProcessingEndMonthClass';
	if (typeof(_L.oRequiredClasses[_L.sCurrentInstantiatingClass]) != 'undefined')
	{
		
		_L.oClassInitializerConfig = _L.oRequiredClasses[_L.sCurrentInstantiatingClass].oConfig;
		_L.oClassInitializerConfig.bIsDebugMode = _L.bIsDebugMode;
		_L.oClassInitializerConfig.oSuper = _P.oSuper;
		_L.oClassInitializerConfig.sClassInitializerInstanceId = this.sClassInitializerInstanceId;
		_L.oClassInitializerConfig.oErrorHandler = this.ERR;
		if (typeof(ProcessingPeriodClass) == 'undefined')
		{
			this.ERR._throwDeveloperError({sMethod: '_initAdditionalClasses', sAdditionalErrorInformation: 'Cannot find ' + _L.sCurrentInstantiatingClass + ' Class. Probably you forget to add class file in <script src=""></script> definition of the current APP or there is a syntax error in class file'});
		}
		
		_P.oSuper[_L.oClassInitializerConfig.sInstanceId] = new ProcessingEndMonthClass(_L.oClassInitializerConfig);

		this.oMapOfClassesAliases[_L.sCurrentInstantiatingClass] = _L.oClassInitializerConfig.sInstanceId;
		this.oaClassesMandatoryFetchUrls.push({sLogicKey: 'EndMonthFilterValues'});
	}
	
	_L.sCurrentInstantiatingClass = 'ProcessingSubsidiaryClass';
	if (typeof(_L.oRequiredClasses[_L.sCurrentInstantiatingClass]) != 'undefined')
	{
		
		_L.oClassInitializerConfig = _L.oRequiredClasses[_L.sCurrentInstantiatingClass].oConfig;
		_L.oClassInitializerConfig.bIsDebugMode = _L.bIsDebugMode;
		_L.oClassInitializerConfig.oSuper = _P.oSuper;
		_L.oClassInitializerConfig.sClassInitializerInstanceId = this.sClassInitializerInstanceId;
		_L.oClassInitializerConfig.oErrorHandler = this.ERR;
		if (typeof(ProcessingSubsidiaryClass) == 'undefined')
		{
			this.ERR._throwDeveloperError({sMethod: '_initAdditionalClasses', sAdditionalErrorInformation: 'Cannot find ' + _L.sCurrentInstantiatingClass + ' Class. Probably you forget to add class file in <script src=""></script> definition of the current APP or there is a syntax error in class file'});
		}
		
		_P.oSuper[_L.oClassInitializerConfig.sInstanceId] = new ProcessingSubsidiaryClass(_L.oClassInitializerConfig);
		
		this.oMapOfClassesAliases[_L.sCurrentInstantiatingClass] = _L.oClassInitializerConfig.sInstanceId;
		this.oaClassesMandatoryFetchUrls.push({sLogicKey: 'SubsidiaryInformation'});
		this.oaClassesMandatoryFetchUrls.push({sLogicKey: 'SubsidiaryFilterValues'});
	}
	
	_L.sCurrentInstantiatingClass = 'DomHandlerClass';
	if (typeof(_L.oRequiredClasses[_L.sCurrentInstantiatingClass]) != 'undefined')
	{
		
		_L.oClassInitializerConfig = _L.oRequiredClasses[_L.sCurrentInstantiatingClass].oConfig;
		_L.oClassInitializerConfig.bIsDebugMode = _L.bIsDebugMode;
		_L.oClassInitializerConfig.oSuper = _P.oSuper;
		_L.oClassInitializerConfig.sClassInitializerInstanceId = this.sClassInitializerInstanceId;
		_L.oClassInitializerConfig.oErrorHandler = this.ERR;
		if (typeof(DomHandlerClass) == 'undefined')
		{
			this.ERR._throwDeveloperError({sMethod: '_initAdditionalClasses', sAdditionalErrorInformation: 'Cannot find ' + _L.sCurrentInstantiatingClass + ' Class. Probably you forget to add class file in <script src=""></script> definition of the current APP or there is a syntax error in class file'});
		}
		
		_P.oSuper[_L.oClassInitializerConfig.sInstanceId] = new DomHandlerClass(_L.oClassInitializerConfig);
		
		this.oMapOfClassesAliases[_L.sCurrentInstantiatingClass] = _L.oClassInitializerConfig.sInstanceId;
	}
	
	_L.sCurrentInstantiatingClass = 'TemplatesHandlerClass';
	if (typeof(_L.oRequiredClasses[_L.sCurrentInstantiatingClass]) != 'undefined')
	{
		
		_L.oClassInitializerConfig = _L.oRequiredClasses[_L.sCurrentInstantiatingClass].oConfig;
		_L.oClassInitializerConfig.bIsDebugMode = _L.bIsDebugMode;
		_L.oClassInitializerConfig.oSuper = _P.oSuper;
		_L.oClassInitializerConfig.sClassInitializerInstanceId = this.sClassInitializerInstanceId;
		_L.oClassInitializerConfig.oErrorHandler = this.ERR;
		if (typeof(TemplatesHandlerClass) == 'undefined')
		{
			this.ERR._throwDeveloperError({sMethod: '_initAdditionalClasses', sAdditionalErrorInformation: 'Cannot find ' + _L.sCurrentInstantiatingClass + ' Class. Probably you forget to add class file in <script src=""></script> definition of the current APP or there is a syntax error in class file'});
		}
		
		_P.oSuper[_L.oClassInitializerConfig.sInstanceId] = new TemplatesHandlerClass(_L.oClassInitializerConfig);
		
		this.oMapOfClassesAliases[_L.sCurrentInstantiatingClass] = _L.oClassInitializerConfig.sInstanceId;
	}
	
	_L.sCurrentInstantiatingClass = 'EventHandlerClass';
	if (typeof(_L.oRequiredClasses[_L.sCurrentInstantiatingClass]) != 'undefined')
	{
		
		_L.oClassInitializerConfig = _L.oRequiredClasses[_L.sCurrentInstantiatingClass].oConfig;
		_L.oClassInitializerConfig.bIsDebugMode = _L.bIsDebugMode;
		_L.oClassInitializerConfig.oSuper = _P.oSuper;
		_L.oClassInitializerConfig.sClassInitializerInstanceId = this.sClassInitializerInstanceId;
		_L.oClassInitializerConfig.oErrorHandler = this.ERR;
		if (typeof(EventHandlerClass) == 'undefined')
		{
			this.ERR._throwDeveloperError({sMethod: '_initAdditionalClasses', sAdditionalErrorInformation: 'Cannot find ' + _L.sCurrentInstantiatingClass + ' Class. Probably you forget to add class file in <script src=""></script> definition of the current APP or there is a syntax error in class file'});
		}
		
		_P.oSuper[_L.oClassInitializerConfig.sInstanceId] = new EventHandlerClass(_L.oClassInitializerConfig);
		
		this.oMapOfClassesAliases[_L.sCurrentInstantiatingClass] = _L.oClassInitializerConfig.sInstanceId;
	}
	
	_L.sCurrentInstantiatingClass = 'ServerStatusHandlerClass';
	if (typeof(_L.oRequiredClasses[_L.sCurrentInstantiatingClass]) != 'undefined')
	{
		
		_L.oClassInitializerConfig = _L.oRequiredClasses[_L.sCurrentInstantiatingClass].oConfig;
		_L.oClassInitializerConfig.bIsDebugMode = _L.bIsDebugMode;
		_L.oClassInitializerConfig.oSuper = _P.oSuper;
		_L.oClassInitializerConfig.sClassInitializerInstanceId = this.sClassInitializerInstanceId;
		_L.oClassInitializerConfig.oErrorHandler = this.ERR;
		if (typeof(ServerStatusHandlerClass) == 'undefined')
		{
			this.ERR._throwDeveloperError({sMethod: '_initAdditionalClasses', sAdditionalErrorInformation: 'Cannot find ' + _L.sCurrentInstantiatingClass + ' Class. Probably you forget to add class file in <script src=""></script> definition of the current APP or there is a syntax error in class file'});
		}
		
		_P.oSuper[_L.oClassInitializerConfig.sInstanceId] = new ServerStatusHandlerClass(_L.oClassInitializerConfig);
		
		this.oMapOfClassesAliases[_L.sCurrentInstantiatingClass] = _L.oClassInitializerConfig.sInstanceId;
		this.oaClassesMandatoryFetchUrls.push({sLogicKey: 'ServerWorkStatusDetails'});
	}
	
	_L.sCurrentInstantiatingClass = 'RecordsHandlerClass';
	if (typeof(_L.oRequiredClasses[_L.sCurrentInstantiatingClass]) != 'undefined')
	{
		
		_L.oClassInitializerConfig = _L.oRequiredClasses[_L.sCurrentInstantiatingClass].oConfig;
		_L.oClassInitializerConfig.bIsDebugMode = _L.bIsDebugMode;
		_L.oClassInitializerConfig.oSuper = _P.oSuper;
		_L.oClassInitializerConfig.sClassInitializerInstanceId = this.sClassInitializerInstanceId;
		_L.oClassInitializerConfig.oErrorHandler = this.ERR;
		if (typeof(RecordsHandlerClass) == 'undefined')
		{
			this.ERR._throwDeveloperError({sMethod: '_initAdditionalClasses', sAdditionalErrorInformation: 'Cannot find ' + _L.sCurrentInstantiatingClass + ' Class. Probably you forget to add class file in <script src=""></script> definition of the current APP or there is a syntax error in class file'});
		}
		
		_P.oSuper[_L.oClassInitializerConfig.sInstanceId] = new RecordsHandlerClass(_L.oClassInitializerConfig);
		
		this.oMapOfClassesAliases[_L.sCurrentInstantiatingClass] = _L.oClassInitializerConfig.sInstanceId;
		   
		// this.oaClassesMandatoryFetchUrls.push({sLogicKey: 'saveVatRegisterHeader'});
		// this.oaClassesMandatoryFetchUrls.push({sLogicKey: 'saveVatRegisterPages'});
		// this.oaClassesMandatoryFetchUrls.push({sLogicKey: 'VatRegisterStatus'});
		// this.oaClassesMandatoryFetchUrls.push({sLogicKey: 'VatRegisterOfficialDocuments'});
		// this.oaClassesMandatoryFetchUrls.push({sLogicKey: 'saveGeneralLedgerHeader'});
		// this.oaClassesMandatoryFetchUrls.push({sLogicKey: 'saveGeneralLedgerPages'});
		// TODO_AR: quando split di servizio pagine su server, su DEV, dividere questo concetto
	}
	
	_L.sCurrentInstantiatingClass = 'ReportPagesHandlerClass';
	if (typeof(_L.oRequiredClasses[_L.sCurrentInstantiatingClass]) != 'undefined')
	{
		
		_L.oClassInitializerConfig = _L.oRequiredClasses[_L.sCurrentInstantiatingClass].oConfig;
		_L.oClassInitializerConfig.bIsDebugMode = _L.bIsDebugMode;
		_L.oClassInitializerConfig.oSuper = _P.oSuper;
		_L.oClassInitializerConfig.sClassInitializerInstanceId = this.sClassInitializerInstanceId;
		_L.oClassInitializerConfig.oErrorHandler = this.ERR;
		if (typeof(ReportPagesHandlerClass) == 'undefined')
		{
			this.ERR._throwDeveloperError({sMethod: '_initAdditionalClasses', sAdditionalErrorInformation: 'Cannot find ' + _L.sCurrentInstantiatingClass + ' Class. Probably you forget to add class file in <script src=""></script> definition of the current APP or there is a syntax error in class file'});
		}
		
		_P.oSuper[_L.oClassInitializerConfig.sInstanceId] = new ReportPagesHandlerClass(_L.oClassInitializerConfig);
		
		this.oMapOfClassesAliases[_L.sCurrentInstantiatingClass] = _L.oClassInitializerConfig.sInstanceId;
	}
	
	_L.sCurrentInstantiatingClass = 'ReportFiltersHandler';
	if (typeof(_L.oRequiredClasses[_L.sCurrentInstantiatingClass]) != 'undefined')
	{
		
		_L.oClassInitializerConfig = _L.oRequiredClasses[_L.sCurrentInstantiatingClass].oConfig;
		_L.oClassInitializerConfig.bIsDebugMode = _L.bIsDebugMode;
		_L.oClassInitializerConfig.oSuper = _P.oSuper;
		_L.oClassInitializerConfig.sClassInitializerInstanceId = this.sClassInitializerInstanceId;
		_L.oClassInitializerConfig.oErrorHandler = this.ERR;
		if (typeof(ReportFiltersHandler) == 'undefined')
		{
			this.ERR._throwDeveloperError({sMethod: '_initAdditionalClasses', sAdditionalErrorInformation: 'Cannot find ' + _L.sCurrentInstantiatingClass + ' Class. Probably you forget to add class file in <script src=""></script> definition of the current APP or there is a syntax error in class file'});
		}
		
		_P.oSuper[_L.oClassInitializerConfig.sInstanceId] = new ReportFiltersHandler(_L.oClassInitializerConfig);
		
		this.oMapOfClassesAliases[_L.sCurrentInstantiatingClass] = _L.oClassInitializerConfig.sInstanceId;
	}
	
	_L.sCurrentInstantiatingClass = 'ClientFormHandlerClass';
	if (typeof(_L.oRequiredClasses[_L.sCurrentInstantiatingClass]) != 'undefined')
	{
		
		_L.oClassInitializerConfig = _L.oRequiredClasses[_L.sCurrentInstantiatingClass].oConfig;
		_L.oClassInitializerConfig.bIsDebugMode = _L.bIsDebugMode;
		_L.oClassInitializerConfig.oSuper = _P.oSuper;
		_L.oClassInitializerConfig.sClassInitializerInstanceId = this.sClassInitializerInstanceId;
		_L.oClassInitializerConfig.oErrorHandler = this.ERR;
		if (typeof(ClientFormHandlerClass) == 'undefined')
		{
			this.ERR._throwDeveloperError({sMethod: '_initAdditionalClasses', sAdditionalErrorInformation: 'Cannot find ' + _L.sCurrentInstantiatingClass + ' Class. Probably you forget to add class file in <script src=""></script> definition of the current APP or there is a syntax error in class file'});
		}
		
		_P.oSuper[_L.oClassInitializerConfig.sInstanceId] = new ClientFormHandlerClass(_L.oClassInitializerConfig);
		
		this.oMapOfClassesAliases[_L.sCurrentInstantiatingClass] = _L.oClassInitializerConfig.sInstanceId;
	}
	
	this._callAllClassesInit({oSuper: _P.oSuper});
}
// --------------------------------------------------   


ClassInitializer.prototype._callAllClassesInit = function(_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_callAllClassesInit','Begin')
	
	for (_L.sClassId in this.oMapOfClassesAliases)
	{
		this.DEBUG._logInConsole('_callAllClassesInit','Cheching for init() method in class: ' + _L.sClassId)
		
		if (typeof(_P.oSuper[this.oMapOfClassesAliases[_L.sClassId]]['_init']) != 'undefined')
		{
			this.DEBUG._logInConsole('_callAllClassesInit','Calling init() method in class: ' + _L.sClassId)
			
			_P.oSuper[this.oMapOfClassesAliases[_L.sClassId]]._init();
		}
	}
	
	
}
