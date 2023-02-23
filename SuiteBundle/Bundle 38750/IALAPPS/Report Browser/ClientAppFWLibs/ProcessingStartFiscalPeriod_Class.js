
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
// VOID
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

ProcessingStartMonthClass = function(_P)
{
	this.ERR = _P.oErrorHandler || new ErrorHandler({sCallerClassName: 'ProcessingStartMonthClass',
																									 sAdministratorEmail: 'a.rivetti@clustin.com',
																									 bSendNotificationToAdminOnError: true,
																									 sLogOnServerURL: null,
																									 bLogOnServerOnError: false});
															 
	this.DEBUG = new DebugHandlerClass({sCallerClassName: 'ProcessingStartMonthClass',bIsDebugMode: _P.bIsDebugMode});
	this.LOG = this.DEBUG._logInConsole;
	
	if (typeof(_P.oSuper) != 'undefined')
	{
		this.SUPER = _P.oSuper;
	}
	else
	{
		this.ERR._throwMissingMandatoryClassParameterError({sMethod: 'ProcessingStartMonthClass Constructor', sAdditionalErrorInformation: '_P.oSuper'});
	}
	  
	if (typeof(_P.sClassInitializerInstanceId) != 'undefined')
	{
		this.sClassInitializerInstanceId = _P.sClassInitializerInstanceId;
	}
	else
	{
		this.ERR._throwMissingMandatoryClassParameterError({sMethod: 'ProcessingStartMonthClass Constructor', sAdditionalErrorInformation: '_P.sClassInitializerInstanceId'});
	}	
	
	this.oClassHandler = this.SUPER[this.sClassInitializerInstanceId].oMapOfClassesAliases;
	
	this.nStartMonth = -1;
	this.oaInitialValues = [];
	this.sPublicFilterIdentifier = 'startmonth';
	this.nTaxPeriodIdIfFiscalYearForFullYear = 999999999999999;
}

clu.cla.FW.classhelper.extend({oClassConstructor_Base: clu.cla.FW.Object,
                               oClassConstructor_Extend: ProcessingStartMonthClass});

// --------------------------------------------------  
// INIT DELLA CLASSE
// -------------------------------------------------- 
ProcessingStartMonthClass.prototype._init = function(_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_init','Begin');
	
	// ***************************** CLASSES ALIAS *********************************
	this.LANG = this.SUPER[this.oClassHandler['UICulturesHandler']];
	this.DOM = this.SUPER[this.oClassHandler['DomHandlerClass']];
	this.GCONF = this.SUPER[this.oClassHandler['GeneralConfigClass']];
	this.FILTER = this.SUPER[this.oClassHandler['ReportFiltersHandler']];
	this.SUBS = this.SUPER[this.oClassHandler['ProcessingSubsidiaryClass']];
	this.PERIOD = this.SUPER[this.oClassHandler['ProcessingPeriodClass']];
	this.EMONTH = this.SUPER[this.oClassHandler['ProcessingEndMonthClass']];
	// *******************************************************************************
	
	this.DEBUG._logInConsole('_init','End');
}

// --------------------------------------------------
// Setta il mese iniziale dell'elaborazione
// -------------------------------------------------- 
ProcessingStartMonthClass.prototype._setStartMonth = function(_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_setStartMonth','Begin, ' + _P.nStartMonth)
	
	if (typeof(_P.nStartMonth)!= 'undefined')
	{
		this.nStartMonth = _P.nStartMonth;
		
		this.EMONTH._setInitialValues();
		this.EMONTH._setEndMonth({nEndMonth: -1});
		this.EMONTH._setFilterValues()
		 
		if (this.nStartMonth == this.nTaxPeriodIdIfFiscalYearForFullYear)
		{
			this.EMONTH.nEndMonth = this.nStartMonth;
		}
		
		//this.PERIOD._hideShowButtonsDependingOnYear();
	}
	else
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setStartMonth', sAdditionalErrorInformation: '_P.nStartMonth'});
	}
}
// --------------------------------------------------  

ProcessingStartMonthClass.prototype._setFilterValues = function()
{
	var _L = {};
	
	this.DEBUG._logInConsole('_setFilterValues','Begin, this.PERIOD.nYear: ' + this.PERIOD.nYear);
	
	if (this.PERIOD.nYear == 0)
	{
		this._setInitialValues()
	}
	else
	{
		this._fetchFilteredValues()
	}
}

// --------------------------------------------------
// SETTA IL VALORE DELLE OPTIONS DELL'ELEMENTO COLLEGATO AL FILTRO
// --------------------------------------------------
ProcessingStartMonthClass.prototype._setFilterInitialValues = function()
{
	var _L = {};
	
	this.DEBUG._logInConsole('_setFilterInitialValues','Begin');
	
	_L.sIdFilterElement = this.FILTER.oReportFilters[this.sPublicFilterIdentifier].sIdFilterElement;
	
	this.DEBUG._logInConsole('_setFilterInitialValues','Got _L.sIdFilterElement: ' + _L.sIdFilterElement);
	
	// remove all select filter options
	$('#'+ _L.sIdFilterElement).find('option').remove()
	
	for (_L.iCountValues = 0; _L.iCountValues < this.oaInitialValues.length ; _L.iCountValues++)
	{
			if (!this.oaInitialValues[_L.iCountValues].bMustBeTranslated)
			{
				_L.sOptionLabel = this.oaInitialValues[_L.iCountValues].sLabel
			}
			else
			{
				_L.sOptionLabel = this.LANG._getCommonLabel({sLabelKey: this.oaInitialValues[_L.iCountValues].sLabel});
			}
			
			_L.oOption = new Option(_L.sOptionLabel, this.oaInitialValues[_L.iCountValues].sValue);
			/// jquerify the DOM object 'o' so we can use the html method
			$(_L.oOption).html(_L.sOptionLabel);
			$('#'+ _L.sIdFilterElement).append(_L.oOption);
			
			this.DEBUG._logInConsole('_setFilterInitialValues','Setting new option value: ' + _L.sOptionLabel + ' - this.oaInitialValues[_L.iCountValues].sValue: ' + this.oaInitialValues[_L.iCountValues].sValue);
			
			if (this.oaInitialValues[_L.iCountValues].bIsDefault)
			{
				this.DEBUG._logInConsole('_setFilterInitialValues','Setting option value as default');
				$('#'+ _L.sIdFilterElement).val(this.oaInitialValues[_L.iCountValues].sValue)
			}
	}
	
	
}

// --------------------------------------------------
// FETCH VALORI INIZIALI - DEPRECATED (adesso non sono piu' valori iniziali ma filtrati in base a subsidiary)
// --------------------------------------------------
ProcessingStartMonthClass.prototype._setInitialValues = function()
{
	var _L = {};
	
	this.DEBUG._logInConsole('_setInitialValues','Begin');
	
	this.oaInitialValues = [
													{
														sValue: -1,
														sLabel: "",
														bIsDefault: true,
														bMustBeTranslated: false
													},
													{
														sValue: -1,
														sLabel: "form.InitialValues.Months.SelectYear",
														bIsDefault: false,
														bMustBeTranslated: true,
													}]
	
	this._setFilterInitialValues();
}
// --------------------------------------------------

// --------------------------------------------------
// FETCH VALORI INIZIALI
// --------------------------------------------------
ProcessingStartMonthClass.prototype._fetchFilteredValues = function()
{
	var _L = {};
	
	this.DEBUG._logInConsole('_fetchFilteredValues','Begin'); 
	
	this.oaInitialValues = []
	
	_L.sFetchUrl = this.GCONF.oFetchUrls['StartMonthFilterValues'] + '&nYear=' + this.PERIOD.nYear + '&nIdSubsidiary=' + this.SUBS.nIdSubsidiary;
	
	$.ajax({
				type: "GET",
				url: _L.sFetchUrl,
				data: {},
				dataType: 'json',
				beforeSend: function(msg){
																		this.DOM._changeBlockUIMessage({sMessage: this.LANG._getCommonLabel({sLabelKey: 'blockUI.MoreClasses.loading_vatRegister_periods_infos'})})
																	}.bind(this)
			}).then(
						function(oaXHR_getYearInitialValues) 
						{
							this.oaInitialValues = oaXHR_getYearInitialValues.oaValues;
							this._setFilterInitialValues();
						}.bind(this),
						function(oaXHR_getYearInitialValues) 
						{
							this.ERR._throwFetchError({sMethod: '_fetchFilteredValues', sAdditionalErrorInformation: 'start month initial values', oDump: oaXHR_getYearInitialValues});
						}.bind(this)
					)
}
// --------------------------------------------------
