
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

ProcessingPeriodClass = function(_P)
{
	this.ERR = _P.oErrorHandler || new ErrorHandler({sCallerClassName: 'ProcessingPeriodClass',
																									 sAdministratorEmail: 'a.rivetti@clustin.com',
																									 bSendNotificationToAdminOnError: true,
																									 sLogOnServerURL: null,
																									 bLogOnServerOnError: false});
															 
	this.DEBUG = new DebugHandlerClass({sCallerClassName: 'ProcessingPeriodClass',bIsDebugMode: _P.bIsDebugMode});
	this.LOG = this.DEBUG._logInConsole;
	
	if (typeof(_P.oSuper) != 'undefined')
	{
		this.SUPER = _P.oSuper;
	}
	else
	{
		this.ERR._throwMissingMandatoryClassParameterError({sMethod: 'ProcessingPeriodClass Constructor', sAdditionalErrorInformation: '_P.oSuper'});
	}
	  
	if (typeof(_P.sClassInitializerInstanceId) != 'undefined')
	{
		this.sClassInitializerInstanceId = _P.sClassInitializerInstanceId;
	}
	else
	{
		this.ERR._throwMissingMandatoryClassParameterError({sMethod: 'ProcessingPeriodClass Constructor', sAdditionalErrorInformation: '_P.sClassInitializerInstanceId'});
	}	
	
	this.oClassHandler = this.SUPER[this.sClassInitializerInstanceId].oMapOfClassesAliases;
	
	this.oStartDate = null; // oggetto data inizio registro
  this.oEndDate = null; // oggetto data fine registro
  this.sStartDateString = ''; // data inizio registro formattata per la visualizzazione
  this.sEndDateString = ''; // data fine registro formattata per la visualizzazione
  this.nYear = 0; // anno di competenza del registro
	this.oaInitialValues = [];
	this.bCanSaveDefinitiveVersionInThisPeriod = false;
	this.bCanSaveUnofficialVersionInThisPeriod = false;
	
	this.sPublicFilterIdentifier = 'year';
}

clu.cla.FW.classhelper.extend({oClassConstructor_Base: clu.cla.FW.Object,
                               oClassConstructor_Extend: ProcessingPeriodClass});

// --------------------------------------------------  
// INIT DELLA CLASSE
// -------------------------------------------------- 
ProcessingPeriodClass.prototype._init = function(_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_init','Begin');
	
	// ***************************** CLASSES ALIAS *********************************
	this.LANG = this.SUPER[this.oClassHandler['UICulturesHandler']];
	this.DOM = this.SUPER[this.oClassHandler['DomHandlerClass']];
	this.GCONF = this.SUPER[this.oClassHandler['GeneralConfigClass']];
	this.FILTER = this.SUPER[this.oClassHandler['ReportFiltersHandler']];
	this.SUBS = this.SUPER[this.oClassHandler['ProcessingSubsidiaryClass']];
	this.SMONTH = this.SUPER[this.oClassHandler['ProcessingStartMonthClass']];
	this.EMONTH = this.SUPER[this.oClassHandler['ProcessingEndMonthClass']];
	this.PAGES = this.SUPER[this.oClassHandler['ReportPagesHandlerClass']];
	// *******************************************************************************
	
	
	
	this.DEBUG._logInConsole('_init','End');
}

// --------------------------------------------------
// SETTER PER IL MEMBRO oEndDate  
// --------------------------------------------------
ProcessingPeriodClass.prototype._setStartDate = function(_P)
{
	this.oStartDate = new Date(_P.nYear + '/1/1')
	return this.oStartDate;
}
// --------------------------------------------------

// --------------------------------------------------
// SETTER PER IL MEMBRO oEndDate  
// --------------------------------------------------
ProcessingPeriodClass.prototype._setEndDate = function(_P)
{
	this.oEndDate = new Date(_P.nYear + '/12/31')
	return this.oEndDate;
}
// --------------------------------------------------

// --------------------------------------------------
// SETTER PER IL MEMBRO oProcessingPeriod.sStartDateString  
// --------------------------------------------------
ProcessingPeriodClass.prototype._setStartDateString = function(_P)
{
	this.sStartDateString = _P.oStartDate.getFullYear() + '/' + (_P.oStartDate.getMonth()+1) + '/' + _P.oStartDate.getDate();
}
// --------------------------------------------------

// --------------------------------------------------
// SETTER PER IL MEMBRO oProcessingPeriod.sEndDateString  
// --------------------------------------------------
ProcessingPeriodClass.prototype._setEndDateString = function(_P)
{
	this.sEndDateString = _P.oEndDate.getFullYear() + '/' + (_P.oEndDate.getMonth()+1) + '/' + _P.oEndDate.getDate();
}
// --------------------------------------------------    


// --------------------------------------------------
// WRAPPER PER I SETTERS: oStartDate oEndDate _setStartDateString _setEndDateString
// --------------------------------------------------
ProcessingPeriodClass.prototype._setnYear = function(_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_setnYear','Begin')
	
	if (typeof(_P.nYear)!= 'undefined')
	{
		this.SMONTH._setInitialValues();
		this.SMONTH._setStartMonth({nStartMonth: -1});
		
		this.EMONTH._setInitialValues();
		this.EMONTH._setEndMonth({nEndMonth: -1});
		
		this.nYear = _P.nYear;
		_L.oStartDate = this._setStartDate({nYear: _P.nYear});
		_L.oEndDate = this._setEndDate({nYear: _P.nYear});
		
		this._setStartDateString({oStartDate: _L.oStartDate});
		this._setEndDateString({oEndDate: _L.oEndDate});
		
		this.SMONTH._setFilterValues()
		this.EMONTH._setFilterValues()
		
		// this._hideShowButtonsDependingOnYear()
	}
	else
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setnYear', sAdditionalErrorInformation: '_P.nYear: ' + _P.nYear});
	}
}
// --------------------------------------------------  

ProcessingPeriodClass.prototype._hideShowButtonsDependingOnYear = function()
{
	var _L = {};
	
	this.DEBUG._logInConsole('_hideShowButtonsDependingOnYear','Begin')
	
	_L.oCurrentPeriod = this.loadPeriodInformation();

	if (_L.oCurrentPeriod.bDefinitiveVersionCanBeSaved)
	{
    _L.bSelectedRangeHaveAllVatSettlements = true;

    var meseStart = document.getElementById('entry_nStartMonth').value;
    var meseEnd = document.getElementById('entry_nEndMonth').value;
    //utente ha selezionato opzione 'fullYear'
    if(meseStart == 12){
      meseStart = 0;
      meseEnd = 11;
		}
		for(var i = meseStart; i <= meseEnd; i++)
		{
     if(typeof _L.oCurrentPeriod.bVatSettlementWasDonePerTaxPeriods[i] == 'undefined' || _L.oCurrentPeriod.bVatSettlementWasDonePerTaxPeriods[i] == false)
		 {
       _L.bSelectedRangeHaveAllVatSettlements = false;
		 }
		}

		if (_L.bSelectedRangeHaveAllVatSettlements){
      if (this.SUBS.bAllDataAreValued && this.PAGES.bAllTransactionsAreCorrect)
      {
        $("#saveStart").prop( "disabled", false );
        $('#saveStartTD').removeClass('NSbuttonTD_Disabled').addClass('NSbuttonTD');
      }
      else
      {
        $("#saveStart").prop( "disabled", true );
        $('#saveStartTD').removeClass('NSbuttonTD').addClass('NSbuttonTD_Disabled');
      }
    }
    else
    {
      $("#saveStart").prop( "disabled", true );
      $('#saveStartTD').removeClass('NSbuttonTD').addClass('NSbuttonTD_Disabled');
    }


	}
	else
	{
		$("#saveStart").prop( "disabled", true );
		$('#saveStartTD').removeClass('NSbuttonTD').addClass('NSbuttonTD_Disabled');
	}
	
	if (_L.oCurrentPeriod.bUnofficialVersionCanBePrinted)
	{
			if ($('#saveUnofficialStart').length > 0)
			{
					$("#saveUnofficialStart").prop( "disabled", false );
					$('#saveUnofficialStartTD').removeClass('NSbuttonTD_Disabled').addClass('NSbuttonTD');
			}
	}
	else
	{
			if ($('#saveUnofficialStart').length > 0)
			{
					$("#saveUnofficialStart").prop( "disabled", true );
					$('#saveUnofficialStartTD').removeClass('NSbuttonTD').addClass('NSbuttonTD_Disabled');
			}
	}
	
}

ProcessingPeriodClass.prototype._setYearFilterValues = function()
{
	var _L = {};
	
	this.DEBUG._logInConsole('_setYearFilterValues','Begin, this.SUBS.nIdSubsidiary: ' + this.SUBS.nIdSubsidiary);
	
	if (this.SUBS.nIdSubsidiary == 0)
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
ProcessingPeriodClass.prototype.loadPeriodInformation = function()
{
	var _L = {};
	
	_L.oCurrentPeriod = {};
	
	for (_L.iCountValues = 0; _L.iCountValues < this.oaInitialValues.length ; _L.iCountValues++)
	{
			if (parseInt(this.oaInitialValues[_L.iCountValues].sValue) == parseInt(this.nYear))
			{
				_L.oCurrentPeriod = this.oaInitialValues[_L.iCountValues]
			}
	}
	
	return _L.oCurrentPeriod;
}

// --------------------------------------------------
// SETTA IL VALORE DELLE OPTIONS DELL'ELEMENTO COLLEGATO AL FILTRO
// --------------------------------------------------
ProcessingPeriodClass.prototype._setYearFilterInitialValues = function()
{
	var _L = {};
	
	this.DEBUG._logInConsole('_setYearFilterInitialValues','Begin');
	
	_L.sIdFilterElement = this.FILTER.oReportFilters[this.sPublicFilterIdentifier].sIdFilterElement;
	
	this.DEBUG._logInConsole('_setYearFilterInitialValues','Got _L.sIdFilterElement: ' + _L.sIdFilterElement);
	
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
			
			$(_L.oOption).html(_L.sOptionLabel);
			$('#'+ _L.sIdFilterElement).append(_L.oOption);
			
			this.DEBUG._logInConsole('_setYearFilterInitialValues','Setting new option value: ' + _L.sOptionLabel);
			
			if (this.oaInitialValues[_L.iCountValues].bIsDefault)
			{
				this.DEBUG._logInConsole('_setYearFilterInitialValues','Setting option value as default');
				$('#'+ _L.sIdFilterElement).val(this.oaInitialValues[_L.iCountValues].sValue)
			}
	}
	
	
}

// --------------------------------------------------
// FETCH VALORI INIZIALI - DEPRECATED (adesso non sono piu' valori iniziali ma filtrati in base a subsidiary)
// --------------------------------------------------
ProcessingPeriodClass.prototype._setInitialValues = function()
{
	var _L = {};
	
	this.DEBUG._logInConsole('_setInitialValues','Begin');
	
	this.oaInitialValues = [
													{
														sValue: 0,
														sLabel: "",
														bIsDefault: true,
														bMustBeTranslated: false,
														bDefinitiveVersionCanBeSaved: false,
														bDefinitiveVersionCanBeLoaded: false,
														bUnofficialVersionCanBePrinted: false
													},
													{
														sValue: 0,
														sLabel: "form.InitialValues.Year.SelectSubsidiaryFirst",
														bIsDefault: false,
														bMustBeTranslated: true,
														bDefinitiveVersionCanBeSaved: false,
														bDefinitiveVersionCanBeLoaded: false,
														bUnofficialVersionCanBePrinted: false
													}]
	
	this._setYearFilterInitialValues();
}
// --------------------------------------------------

// --------------------------------------------------
// FETCH VALORI INIZIALI
// --------------------------------------------------
ProcessingPeriodClass.prototype._fetchFilteredValues = function()
{
	var _L = {};
	
	this.DEBUG._logInConsole('_fetchFilteredValues','Begin');
	
	this.oaInitialValues = []
	
	_L.sFetchUrl = this.GCONF.oFetchUrls['YearFilterValues'] + '&nIdSubsidiary=' + this.SUBS.nIdSubsidiary;
	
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
							this._setYearFilterInitialValues();
						}.bind(this),
						function(oaXHR_getYearInitialValues) 
						{
							this.ERR._throwFetchError({sMethod: '_fetchFilteredValues', sAdditionalErrorInformation: 'year initial values', oDump: oaXHR_getYearInitialValues});
						}.bind(this)
					)
}
// --------------------------------------------------
