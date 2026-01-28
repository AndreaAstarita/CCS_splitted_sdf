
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

ProcessingSubsidiaryClass = function(_P)
{
	this.ERR = _P.oErrorHandler || new ErrorHandler({sCallerClassName: 'ProcessingSubsidiaryClass',
																									 sAdministratorEmail: 'a.rivetti@clustin.com',
																									 bSendNotificationToAdminOnError: true,
																									 sLogOnServerURL: null,
																									 bLogOnServerOnError: false});
																									 
	this.DEBUG = new DebugHandlerClass({sCallerClassName: 'ProcessingSubsidiaryClass',bIsDebugMode: _P.bIsDebugMode});
	this.LOG = this.DEBUG._logInConsole;
	
	this.bUseMessageBoard = _P.bUseMessageBoard||false;
	this.sIdMessageBoard = this.bUseMessageBoard?_P.sIdMessageBoard||null:null;
	this.bMessageBoardCanBeShowed = false;
	
	if (typeof(_P.oSuper) != 'undefined')
	{
		this.SUPER = _P.oSuper;
	}
	else
	{
		this.ERR._throwMissingMandatoryClassParameterError({sMethod: 'ProcessingSubsidiaryClass Constructor', sAdditionalErrorInformation: '_P.oSuper'});
	}
	  
	if (typeof(_P.sClassInitializerInstanceId) != 'undefined')
	{
		this.sClassInitializerInstanceId = _P.sClassInitializerInstanceId;
	}
	else
	{
		this.ERR._throwMissingMandatoryClassParameterError({sMethod: 'ProcessingSubsidiaryClass Constructor', sAdditionalErrorInformation: '_P.sClassInitializerInstanceId'});
	}	
	
	this.oClassHandler = this.SUPER[this.sClassInitializerInstanceId].oMapOfClassesAliases;
	
	this.sVatRegNumber = null; // partita iva
  this.sFiscalCode = null; // codice fiscale
  this.sAtecoActivityDescription = null; // descrizione attivita' ateco
  this.sAtecoActivityCode = null; // codice attivita' ateco
  this.sCompanyLegalName = null; // ragione sociale
  // Id subsidiary dell'elaborazione 
  this.nIdSubsidiary = 0;
	this.bAllDataAreValued = false;
	this.sPublicFilterIdentifier = 'subsidiary';
	this.oaInitialValues = [];
	
	this.oNS_Context = new NS_Context({oErrorHandler: this.ERR});
}

clu.cla.FW.classhelper.extend({oClassConstructor_Base: clu.cla.FW.Object,
                               oClassConstructor_Extend: ProcessingSubsidiaryClass});

// --------------------------------------------------  
// INIT DELLA CLASSE
// -------------------------------------------------- 
ProcessingSubsidiaryClass.prototype._init = function(_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_init','Begin');
	
	// ***************************** CLASSES ALIAS *********************************
	this.LANG = this.SUPER[this.oClassHandler['UICulturesHandler']];
	this.DOM = this.SUPER[this.oClassHandler['DomHandlerClass']];
	this.FILTER = this.SUPER[this.oClassHandler['ReportFiltersHandler']];
	this.GCONF = this.SUPER[this.oClassHandler['GeneralConfigClass']];
	this.PAGES = this.SUPER[this.oClassHandler['ReportPagesHandlerClass']];
	this.PERIOD = this.SUPER[this.oClassHandler['ProcessingPeriodClass']];
	this.SMONTH = this.SUPER[this.oClassHandler['ProcessingStartMonthClass']];
	this.NSCONF = this.SUPER[this.oClassHandler['NSConfigHandler']];
	// *******************************************************************************
	
	this.DEBUG._logInConsole('_init','End');
}

// --------------------------------------------------
// SETTER PER IL MEMBRO nIdSubsidiary  
// --------------------------------------------------                      
ProcessingSubsidiaryClass.prototype._setIdSubsidiary = function(_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_setIdSubsidiary','Begin')
	
	if (typeof(_P.nIdSubsidiary)!= 'undefined')
	{
		this.PERIOD._setInitialValues();
		this.PERIOD.nYear = 0;
		
		this.SMONTH._setInitialValues();
		this.SMONTH._setStartMonth({nStartMonth: -1});
		
		this.nIdSubsidiary = _P.nIdSubsidiary;
		this._fetchSubsidiaryInformations();
		
		this.PERIOD._setYearFilterValues();
		this.SMONTH._setFilterValues()
	}
	else
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setIdSubsidiary', sAdditionalErrorInformation: '_P.nIdSubsidiary: ' + _P.nIdSubsidiary});
	}
}
// --------------------------------------------------  

// --------------------------------------------------
// SETTA IL VALORE DELLE OPTIONS DELL'ELEMENTO COLLEGATO AL FILTRO
// --------------------------------------------------
ProcessingSubsidiaryClass.prototype._setSubsidiaryFilterInitialValues = function()
{
	var _L = {};
	
	this.DEBUG._logInConsole('_setSubsidiaryFilterInitialValues','Begin');
	
	_L.sIdFilterElement = this.FILTER.oReportFilters[this.sPublicFilterIdentifier].sIdFilterElement;
	
	this.DEBUG._logInConsole('_setSubsidiaryFilterInitialValues','Got _L.sIdFilterElement: ' + _L.sIdFilterElement);
	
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
			
			this.DEBUG._logInConsole('_setSubsidiaryFilterInitialValues','Setting new option value: ' + _L.sOptionLabel);
			
			if (this.oaInitialValues[_L.iCountValues].bIsDefault)
			{
				this.DEBUG._logInConsole('_setSubsidiaryFilterInitialValues','Setting option value as default');
				$('#'+ _L.sIdFilterElement).val(this.oaInitialValues[_L.iCountValues].sValue)
			}
	}
}

// --------------------------------------------------
// FETCH VALORI INIZIALI
// --------------------------------------------------
ProcessingSubsidiaryClass.prototype._fetchInitialValues = function()
{
	var _L = {};
	
	this.DEBUG._logInConsole('_fetchInitialValues','Begin');
	
	this.oaInitialValues = []
	
	_L.sSubsidiaryFilterValuesFetchUrl = this.GCONF.oFetchUrls['SubsidiaryFilterValues']
	
	$.ajax({
				type: "GET",
				url: _L.sSubsidiaryFilterValuesFetchUrl,
				data: {},
				dataType: 'json',
				beforeSend: function(msg){
																		this.DOM._changeBlockUIMessage({sMessage: this.LANG._getCommonLabel({sLabelKey: 'blockUI.MoreClasses.loading_filters_values'})})
																	}.bind(this)
			}).then(
						function(oaXHR_getSubsidiaryInitialValues) 
						{
							this.oaInitialValues = oaXHR_getSubsidiaryInitialValues.oaValues;
							this._setSubsidiaryFilterInitialValues();
						}.bind(this),
						function(oaXHR_getSubsidiaryInitialValues) 
						{
							this.ERR._throwFetchError({sMethod: '_fetchInitialValues', sAdditionalErrorInformation: 'subsidiary initial values', oDump: oaXHR_getSubsidiaryInitialValues});
						}.bind(this)
					)
}
// --------------------------------------------------

// --------------------------------------------------
// SETTER PER IL MEMBRO oSubsidiaryInformation  
// --------------------------------------------------  
ProcessingSubsidiaryClass.prototype._setSubsidiaryInformations = function(_P)
{
	var _L = {};
	_L.bMemberCanBeValued = true;
	
	this.DEBUG._logInConsole('_setSubsidiaryInformations','Checking subsidiary information validity')
	
	if (typeof (_P.bIsSuccess) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setSubsidiaryInformations', sAdditionalErrorInformation: '_P.bIsSuccess '});
	}
	
	if (!_P.bIsSuccess)
	{
		this.ERR._throwServerError({sMethod: '_setSubsidiaryInformations', sAdditionalErrorInformation: ' Not Successfull server operation during subsidiary details fetch'});
	}
	
	if (typeof (_P.oSubsidiaryInformation) != 'undefined')
	{
		if (typeof (_P.oSubsidiaryInformation.sVatRegNumber) == 'undefined')
		{
			_L.bMemberCanBeValued = false;
			this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setSubsidiaryInformations', sAdditionalErrorInformation: '_P.oSubsidiaryInformation.sVatRegNumber: ' + JSON.stringify(_P.oSubsidiaryInformation)});
		}
		
		if (typeof (_P.oSubsidiaryInformation.sFiscalCode) == 'undefined')
		{
			_L.bMemberCanBeValued = false;
			this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setSubsidiaryInformations', sAdditionalErrorInformation: '_P.oSubsidiaryInformation.sFiscalCode: ' + JSON.stringify(_P.oSubsidiaryInformation)});
		}
		
		if (typeof (_P.oSubsidiaryInformation.sAtecoActivityDescription) == 'undefined')
		{
			_L.bMemberCanBeValued = false;
			this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setSubsidiaryInformations', sAdditionalErrorInformation: '_P.oSubsidiaryInformation.sAtecoActivityDescription: ' + JSON.stringify(_P.oSubsidiaryInformation)});
		}
		
		if (typeof (_P.oSubsidiaryInformation.sAtecoActivityCode) == 'undefined')
		{
			_L.bMemberCanBeValued = false;
			this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setSubsidiaryInformations', sAdditionalErrorInformation: '_P.oSubsidiaryInformation.sAtecoActivityCode: ' + JSON.stringify(_P.oSubsidiaryInformation)});
		}
		
		if (typeof (_P.oSubsidiaryInformation.sCompanyLegalName) == 'undefined')
		{
			_L.bMemberCanBeValued = false;
			this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setSubsidiaryInformations', sAdditionalErrorInformation: '_P.oSubsidiaryInformation.sCompanyLegalName: ' + JSON.stringify(_P.oSubsidiaryInformation)});
		}
		
		if (typeof (_P.oSubsidiaryInformation.bVatStm_Monthly) == 'undefined')
		{
			_L.bMemberCanBeValued = false;
			this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setSubsidiaryInformations', sAdditionalErrorInformation: '_P.oSubsidiaryInformation.bVatStm_Monthly: ' + JSON.stringify(_P.oSubsidiaryInformation)});
		}
		
		if (typeof (_P.oSubsidiaryInformation.bIALIsActiveOnCurrentSubsidiary) == 'undefined')
		{
			_L.bMemberCanBeValued = false;
			this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setSubsidiaryInformations', sAdditionalErrorInformation: '_P.oSubsidiaryInformation.bIALIsActiveOnCurrentSubsidiary: ' + JSON.stringify(_P.oSubsidiaryInformation)});
		}
		
		this.sVatRegNumber = _P.oSubsidiaryInformation.sVatRegNumber;
		this.sFiscalCode = _P.oSubsidiaryInformation.sFiscalCode;
		this.sAtecoActivityDescription = _P.oSubsidiaryInformation.sAtecoActivityDescription;
		this.sAtecoActivityCode = _P.oSubsidiaryInformation.sAtecoActivityCode;
		this.sCompanyLegalName = _P.oSubsidiaryInformation.sCompanyLegalName;
		
		this.bAllDataAreValued = true
		
		if (
					 this.sVatRegNumber == null
				|| this.sFiscalCode == null
				|| this.sAtecoActivityDescription == null
				|| this.sAtecoActivityCode == null
				|| this.sCompanyLegalName == null
				)
		{
			this.bAllDataAreValued = false
		}
		
		if (
					 this.sVatRegNumber == ''
				|| this.sFiscalCode == ''
				|| this.sAtecoActivityDescription == ''
				|| this.sAtecoActivityCode == ''
				|| this.sCompanyLegalName == ''
				)
		{
			this.bAllDataAreValued = false
		}
		
		this.bVatStm_Monthly = _P.oSubsidiaryInformation.bVatStm_Monthly;
		this.bIALIsActiveOnCurrentSubsidiary = _P.oSubsidiaryInformation.bIALIsActiveOnCurrentSubsidiary;
		
		this.bMessageBoardCanBeShowed = true;
		
		this._showConditionalMessageBoard();
		
	}
	else
	{
		_L.bMemberCanBeValued = false;
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setSubsidiaryInformations', sAdditionalErrorInformation: '_P.oSubsidiaryInformation' });
	}
		
}
// --------------------------------------------------  

// -------------------------------------------------- 
// se richiesto, mostra le informazioni della subsidiary nello spazio specidicato della UI
// --------------------------------------------------                      
ProcessingSubsidiaryClass.prototype._showConditionalMessageBoard = function()
{
	var _L = {};
	
	if (this.bUseMessageBoard && this.bMessageBoardCanBeShowed && this.sIdMessageBoard != null)
	{
		//TODO_AR: ADD mini templating util
		_L.sMsgHtml = '<table>'
		
		this.saFieldNotValue = [];
		
		if (!this.sCompanyLegalName)
		{
			_L.sCompanyLegalName = '-';
			this.saFieldNotValue.push('Legal Name');
		}
		else
		{
			_L.sCompanyLegalName = this.sCompanyLegalName;
			
		}
		
		if (!this.sVatRegNumber)
		{
			_L.sVatRegNumber = '-';
			this.saFieldNotValue.push('VAT Registration No.');
		}
		else
		{
			_L.sVatRegNumber = this.sVatRegNumber;
		}
		
		if (!this.sFiscalCode)
		{
			_L.sFiscalCode = '-';
			this.saFieldNotValue.push('[IL] Fiscal Code');
		}
		else
		{
			_L.sFiscalCode = this.sFiscalCode;
		}
		
		if (!this.sAtecoActivityCode)
		{
			_L.sAtecoActivityCode = '-';
			this.saFieldNotValue.push('[IL] ATECO Activity Code');
		}
		else
		{
			_L.sAtecoActivityCode = this.sAtecoActivityCode;
		}
		
		if (!this.sAtecoActivityDescription)
		{
			_L.sAtecoActivityDescription = '-';
			this.saFieldNotValue.push('[IL] ATECO Activity Description');
		}
		else
		{
			_L.sAtecoActivityDescription = this.sAtecoActivityDescription;
		}
		
		if (!this.bVatStm_Monthly)
		{
			_L.sVatStm_Monthly = this.LANG._getCommonLabel({sLabelKey: 'messageBoards.ProcessingSubsidiaryClass.vatSettlementTrimestrale'})
		}
		else
		{
			_L.sVatStm_Monthly = this.LANG._getCommonLabel({sLabelKey: 'messageBoards.ProcessingSubsidiaryClass.vatSettlementMensile'})
		}
		
		_L.sMsgHtml += '<tr>'
		_L.sMsgHtml += '<td nowrap align="right" colspan="2"><b>' + this.LANG._getCommonLabel({sLabelKey: 'messageBoards.ProcessingSubsidiaryClass.subsidiary_informations'}) + '</b></td>'
		_L.sMsgHtml += '</tr>'

		_L.sMsgHtml += '<tr>'
		_L.sMsgHtml += '<td nowrap align="right"><b>' + this.LANG._getCommonLabel({sLabelKey: 'messageBoards.ProcessingSubsidiaryClass.vatreg_number'}) + ': </b></td><td>' + _L.sVatRegNumber + '</td>'
		_L.sMsgHtml += '</tr>'
		
		_L.sMsgHtml += '<tr>'
		_L.sMsgHtml += '<td nowrap align="right"><b>' + this.LANG._getCommonLabel({sLabelKey: 'messageBoards.ProcessingSubsidiaryClass.fiscal_code'}) + ': </b></td><td>' + _L.sFiscalCode + '</td>'
		_L.sMsgHtml += '</tr>'
		
		_L.sMsgHtml += '<tr>'
		_L.sMsgHtml += '<td nowrap valign="top" align="right"><b>' + this.LANG._getCommonLabel({sLabelKey: 'messageBoards.ProcessingSubsidiaryClass.ateco_info'}) + ': </b></td><td >'+ _L.sAtecoActivityCode + ' - ' + _L.sAtecoActivityDescription + '</td>'
		_L.sMsgHtml += '</tr>'
		
		_L.sMsgHtml += '<tr>'
		_L.sMsgHtml += '<td nowrap align="right"><b>' + this.LANG._getCommonLabel({sLabelKey: 'messageBoards.ProcessingSubsidiaryClass.legal_name'}) + ': </b></td><td >' + _L.sCompanyLegalName + '</td>'
		_L.sMsgHtml += '</tr>'
		
		_L.sMsgHtml += '<tr>'
		_L.sMsgHtml += '<td nowrap align="right"><b>' + this.LANG._getCommonLabel({sLabelKey: 'messageBoards.ProcessingSubsidiaryClass.VatSettlementType'}) + ': </b></td><td >' + _L.sVatStm_Monthly + '</td>'
		_L.sMsgHtml += '</tr>'
		
		if (!this.bIALIsActiveOnCurrentSubsidiary)
		{
			_L.sMsgHtml += '<tr>'
			_L.sMsgHtml += '<td colspan="2" style="color:red"><b>' + this.LANG._getCommonLabel({sLabelKey: 'messageBoards.ProcessingSubsidiaryClass.SubsidiaryNotEnabled'}) + ' </b></td>'
			_L.sMsgHtml += '</tr>'
		}
		else
		{
			if (!this.bAllDataAreValued)
			{
				_L.sMsgHtml += '<tr>'
				_L.sMsgHtml += '<td colspan="2" style="color:red"><b>' + this.LANG._getCommonLabel({sLabelKey: 'messageBoards.ProcessingSubsidiaryClass.errors'}) + '<br> - ' + this.saFieldNotValue.join('<BR> - ') + '</b></td>'
				_L.sMsgHtml += '</tr>'
				
				_L.sLink = this.oNS_Context._resolveURL({
																									sType: 'TASKLINK',
																									sIdentifier: 'EDIT_SUBSIDIARY',
																									sId: this.nIdSubsidiary,
																									sDisplayMode: 'EDIT'
																								});
			if (this.NSCONF.bIsOneWorld)
			{
				_L.sLinkWithParameters = _L.sLink + '?id=' + this.nIdSubsidiary
			}
			else
			{
				_L.sLinkWithParameters = '/app/common/otherlists/subsidiarytype.nl?forcompany=T&whence='
			}
				
				_L.sMsgHtml += '<tr>'
				_L.sMsgHtml += '<td colspan="2"><b><a href="' + _L.sLinkWithParameters + '" target="_blank" style="color:black;">' + this.LANG._getCommonLabel({sLabelKey: 'messageBoards.ProcessingSubsidiaryClass.EditSubsidiary'}) + '</a></b></td>'
				_L.sMsgHtml += '</tr>'
				
				_L.sMsgHtml += '<tr>'
				_L.sMsgHtml += '<td colspan="2"><b><a href="#" id="reloadSubInfo" style="color:black;">' + this.LANG._getCommonLabel({sLabelKey: 'messageBoards.ProcessingSubsidiaryClass.ReloadSubsidiaryInfos'}) + '</a></b></td>'
				_L.sMsgHtml += '</tr>'
			}
		}
		
		_L.sMsgHtml += '</table>'
	
		this.DOM._changeMessageBoard({sNodeId: this.sIdMessageBoard, sHtml: _L.sMsgHtml});
		
		if ($('#reloadSubInfo').length > 0)
		{
			var that = this
			
			$('#reloadSubInfo').click(function() {
																							that._reFetchSubsidiaryInformations()
																						});
		}
		
	}
}
// --------------------------------------------------  

// --------------------------------------------------
// RE FETCH DATI (wrappa _fetchRegisterPages)
// --------------------------------------------------  
ProcessingSubsidiaryClass.prototype._reFetchSubsidiaryInformations = function (_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_reFetchSubsidiaryInformations','Begin');
	
	this._fetchSubsidiaryInformations();
	this.PAGES._fetchRegisterPages();
}
// --------------------------------------------------  

// --------------------------------------------------
// FETCH DATI PER IL MEMBRO  oSubsidiaryInformation
// --------------------------------------------------  
ProcessingSubsidiaryClass.prototype._fetchSubsidiaryInformations = function ()
{
	var _L = {};
	
	this.DEBUG._logInConsole('_fetchSubsidiaryInformations','begin');
	if (!(this.nIdSubsidiary > 0))
	{
		this.DEBUG._logInConsole('_fetchSubsidiaryInformations','fetch aborted, missing mandatory class members nIdSubsidiary');
		if (this.bUseMessageBoard && this.sIdMessageBoard != null)
		{
			_L.sMsgHtml = '<table>'
	
			_L.sMsgHtml += '<tr>'
			_L.sMsgHtml += '<td nowrap align="center"><b>Subsidiary informations not yet available</b></td>'
			_L.sMsgHtml += '</tr>'
			
			_L.sMsgHtml = '</table>'
			
			this.DOM._changeMessageBoard({sNodeId: this.sIdMessageBoard, sHtml: _L.sMsgHtml});
		}
	}
	else
	{
		this.DOM._changeBlockUIMessage({sMessage: this.LANG._getCommonLabel({sLabelKey: 'blockUI.ProcessingSubsidiaryClass.loading_subsidiary_informations'})});
		
		$.ajax({
					type: "GET",
					url: this.GCONF.oFetchUrls['SubsidiaryInformation'] + "&nIdSubsidiary=" + this.nIdSubsidiary,
					data: {},
					dataType: 'json',
					beforeSend: function(msg){
																			this.DOM._changeBlockUIMessage({sMessage: this.LANG._getCommonLabel({sLabelKey: 'blockUI.ProcessingSubsidiaryClass.loading_subsidiary_informations'})})
																		}.bind(this)
				}).then(
							function(oaXHR_getSubsidiaryInformations) 
							{
								this._setSubsidiaryInformations(oaXHR_getSubsidiaryInformations);
							}.bind(this),
							function(oaXHR_getSubsidiaryInformations) 
							{
								this.ERR._throwFetchError({sMethod: '_fetchSubsidiaryInformations', sAdditionalErrorInformation: 'subsidiary information', oDump: oaXHR_getSubsidiaryInformations});
							}.bind(this)
						)
	}
}
// -------------------------------------------------- 
