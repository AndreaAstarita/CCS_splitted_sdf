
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

ProcessingEndMonthClass = function(_P)
{
	this.ERR = _P.oErrorHandler || new ErrorHandler({sCallerClassName: 'ProcessingEndMonthClass',
																									 sAdministratorEmail: 'a.rivetti@clustin.com',
																									 bSendNotificationToAdminOnError: true,
																									 sLogOnServerURL: null,
																									 bLogOnServerOnError: false});
															 
	this.DEBUG = new DebugHandlerClass({sCallerClassName: 'ProcessingEndMonthClass',bIsDebugMode: _P.bIsDebugMode});
	this.LOG = this.DEBUG._logInConsole;
	
	if (typeof(_P.oSuper) != 'undefined')
	{
		this.SUPER = _P.oSuper;
	}
	else
	{
		this.ERR._throwMissingMandatoryClassParameterError({sMethod: 'ProcessingEndMonthClass Constructor', sAdditionalErrorInformation: '_P.oSuper'});
	}
	  
	if (typeof(_P.sClassInitializerInstanceId) != 'undefined')
	{
		this.sClassInitializerInstanceId = _P.sClassInitializerInstanceId;
	}
	else
	{
		this.ERR._throwMissingMandatoryClassParameterError({sMethod: 'ProcessingEndMonthClass Constructor', sAdditionalErrorInformation: '_P.sClassInitializerInstanceId'});
	}	
	
	this.oClassHandler = this.SUPER[this.sClassInitializerInstanceId].oMapOfClassesAliases;
	
	this.oaInitialValues = [];
	this.nEndMonth = -1;
	
	this.sPublicFilterIdentifier = 'endmonth';
}

clu.cla.FW.classhelper.extend({oClassConstructor_Base: clu.cla.FW.Object,
                               oClassConstructor_Extend: ProcessingEndMonthClass});

// --------------------------------------------------  
// INIT DELLA CLASSE
// -------------------------------------------------- 
ProcessingEndMonthClass.prototype._init = function(_P)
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
	this.SMONTH = this.SUPER[this.oClassHandler['ProcessingStartMonthClass']];
	// *******************************************************************************
	
	this.DEBUG._logInConsole('_init','End');
}

// --------------------------------------------------
// Setta il mese iniziale dell'elaborazione
// --------------------------------------------------
ProcessingEndMonthClass.prototype._setEndMonth = function(_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_setEndMonth','Begin, ' + _P.nEndMonth)
	
	if (typeof(_P.nEndMonth)!= 'undefined')
	{
		this.nEndMonth = _P.nEndMonth;
		if (this.nEndMonth == 12)
		{
			this.SMONTH.nStartMonth = this.nEndMonth;
			$('#' + this.FILTER.oReportFilters[this.SMONTH.sPublicFilterIdentifier].sIdFilterElement + ' option[value="12"]').prop('selected', true);
			$('#' + this.FILTER.oReportFilters[this.SMONTH.sPublicFilterIdentifier].sIdFilterElement).prop( "disabled", true );
			$('#' + this.FILTER.oReportFilters[this.SMONTH.sPublicFilterIdentifier].sIdFilterElement).css('color','#C3C3C3');
		}
		else
		{
			$('#' + this.FILTER.oReportFilters[this.SMONTH.sPublicFilterIdentifier].sIdFilterElement).prop( "disabled", false );
			$('#' + this.FILTER.oReportFilters[this.SMONTH.sPublicFilterIdentifier].sIdFilterElement).css('color','#000000');
		}
		
		// this.PERIOD._hideShowButtonsDependingOnYear();
	}
	else
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setEndMonth', sAdditionalErrorInformation: '_P.nEndMonth'});
	}
}
// --------------------------------------------------  


ProcessingEndMonthClass.prototype._setFilterValues = function()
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
ProcessingEndMonthClass.prototype._setFilterInitialValues = function()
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
	
	if (this.oaInitialValues.length == 1)
	{
		$('#' + this.FILTER.oReportFilters[this.sPublicFilterIdentifier].sIdFilterElement + ' option[value="12"]').prop('selected', true);
		$('#' + this.FILTER.oReportFilters[this.sPublicFilterIdentifier].sIdFilterElement).prop( "disabled", true );
		$('#' + this.FILTER.oReportFilters[this.sPublicFilterIdentifier].sIdFilterElement).css('color','#C3C3C3');
	}
	else
	{
		$('#' + this.FILTER.oReportFilters[this.sPublicFilterIdentifier].sIdFilterElement).prop( "disabled", false );
		$('#' + this.FILTER.oReportFilters[this.sPublicFilterIdentifier].sIdFilterElement).css('color','#000000');
	}
}

// --------------------------------------------------
// FETCH VALORI INIZIALI - DEPRECATED (adesso non sono piu' valori iniziali ma filtrati in base a subsidiary)
// --------------------------------------------------
ProcessingEndMonthClass.prototype._setInitialValues = function()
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
														sLabel: "form.InitialValues.Months.SelectStartMonthFirst",
														bIsDefault: false,
														bMustBeTranslated: true,
													}]
	
	this._setFilterInitialValues();
}
// --------------------------------------------------

// --------------------------------------------------
// FETCH VALORI INIZIALI
// --------------------------------------------------
ProcessingEndMonthClass.prototype._fetchFilteredValues = function()
{
	var _L = {};
	
	this.DEBUG._logInConsole('_fetchFilteredValues','Begin'); 
	
	// if (this.SMONTH.nStartMonth >= 0 && this.SMONTH.nStartMonth < 12) // if a select option value is Full Year fetch of paga start and we could avoid to fetch filter values
	// but i let fetch of filter values cause so, after fetch, user will see that end month is also FUll Year
	if (this.SMONTH.nStartMonth >= 0)
	{
		this.oaInitialValues = [];
		
		_L.sFetchUrl = this.GCONF.oFetchUrls['EndMonthFilterValues'] + '&nYear=' + this.PERIOD.nYear + '&nIdSubsidiary=' + this.SUBS.nIdSubsidiary + '&nStartMonth=' + this.SMONTH.nStartMonth;
		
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
								this.ERR._throwFetchError({sMethod: '_fetchFilteredValues', sAdditionalErrorInformation: 'End Month initial values', oDump: oaXHR_getYearInitialValues});
							}.bind(this)
						)
	}
}
// --------------------------------------------------
