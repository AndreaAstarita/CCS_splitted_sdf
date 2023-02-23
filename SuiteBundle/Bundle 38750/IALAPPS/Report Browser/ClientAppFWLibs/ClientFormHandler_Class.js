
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

ClientFormHandlerClass = function(_P)
{
	this.ERR = _P.oErrorHandler || new ErrorHandler({sCallerClassName: 'ClientFormHandlerClass',
																									 sAdministratorEmail: 'a.rivetti@clustin.com',
																									 bSendNotificationToAdminOnError: true,
																									 sLogOnServerURL: null,
																									 bLogOnServerOnError: false});

	this.DEBUG = new DebugHandlerClass({sCallerClassName: 'ClientFormHandlerClass',bIsDebugMode: _P.bIsDebugMode});
	this.LOG = this.DEBUG._logInConsole;

	if (typeof(_P.oSuper) != 'undefined')
	{
		this.SUPER = _P.oSuper;
	}
	else
	{
		this.ERR._throwMissingMandatoryClassParameterError({sMethod: 'ClientFormHandlerClass Constructor', sAdditionalErrorInformation: '_P.oSuper'});
	}

	if (typeof(_P.sClassInitializerInstanceId) != 'undefined')
	{
		this.sClassInitializerInstanceId = _P.sClassInitializerInstanceId;
	}
	else
	{
		this.ERR._throwMissingMandatoryClassParameterError({sMethod: 'ClientFormHandlerClass Constructor', sAdditionalErrorInformation: '_P.sClassInitializerInstanceId'});
	}

	this.oClassHandler = this.SUPER[this.sClassInitializerInstanceId].oMapOfClassesAliases;

	this.sIdFormElement = null;
	this.sIdSaveButtonElement = null;
	this.sIdShowRegisterElement = null;
	this.sSaveButtonElementValue = null;
	this.sSaveUnofficialButtonElementValue = null;
	this.sShowRegisterElementValue = null;
	this.sButtonsClassId = null;
	this.sShowRegisterButtonContainerTDId = null;
	this.sSaveButtonContainerTDId = null;
	this.sSaveUnofficialButtonContainerTDId = null;
	this.sButtonsContainerTDClassId = null;
	this.oFiltersFormElements = {};
	this.oFormElements = _P.oFormElements;
	this.bFormIsValid = true;

	this.sSaveButtonElementTranslationKeyValue = null;
	this.sSaveUnofficialButtonElementTranslationKeyValue = null;
	this.sShowRegisterButtonElementTranslationsKeyValue = null;

}

clu.cla.FW.classhelper.extend({oClassConstructor_Base: clu.cla.FW.Object,
                               oClassConstructor_Extend: ClientFormHandlerClass});

// --------------------------------------------------
// INIT DELLA CLASSE
// --------------------------------------------------
ClientFormHandlerClass.prototype._init = function(_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_init','Begin');

	// ***************************** CLASSES ALIAS *********************************
	this.LANG = this.SUPER[this.oClassHandler['UICulturesHandler']];
	this.FILTER = this.SUPER[this.oClassHandler['ReportFiltersHandler']];
	this.DOM = this.SUPER[this.oClassHandler['DomHandlerClass']];
	this.TMPL = this.SUPER[this.oClassHandler['TemplatesHandlerClass']];
	this.REC = this.SUPER[this.oClassHandler['RecordsHandlerClass']];
	// *******************************************************************************

	this._setFormElements({oFormElements: this.oFormElements});

	this.DEBUG._logInConsole('_init','End');
}

// --------------------------------------------------
// DISEGNA GLI ELEMENTI DEL FORM DEL REPORT
// --------------------------------------------------
ClientFormHandlerClass.prototype._drawFormElements = function(_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_drawFormElements', 'Begin');

	_L.oaDynamicFiltersCell = [];

	if (this.sSaveButtonElementValue == null)this.sSaveButtonElementValue = this.LANG._getCommonLabel({sLabelKey: 'form.ClientFormHandlerClass.buttonSave'});
	if (this.sSaveUnofficialButtonElementValue == null)this.sSaveUnofficialButtonElementValue = this.LANG._getCommonLabel({sLabelKey: 'form.ClientFormHandlerClass.buttonUnofficialSave'});
	if (this.sShowRegisterButtonElementValue == null)this.sShowRegisterButtonElementValue = this.LANG._getCommonLabel({sLabelKey: 'form.ClientFormHandlerClass.buttonMerge'});

	for(_L.oFilterFormElement in this.oFiltersFormElements)
	{
		this.DEBUG._logInConsole('_drawFormElements', 'Drawing form element filter');

		switch(this.oFiltersFormElements[_L.oFilterFormElement].sFilterType)
		{
			case 'select':
			_L.sSelectFormElement = '<select id="'+this.oFiltersFormElements[_L.oFilterFormElement].sIdFilterElement+'" class="' + this.oFiltersFormElements[_L.oFilterFormElement].sFilterElementClassId + '"></select>'
			break;

			default:
				this.ERR._throwDeveloperError({sMethod: '_drawFormElements', sAdditionalErrorInformation: 'unknown or not supported form filter element type'});
			break
		}

		_L.sFormElementLabelTag = '';
		if (this.oFiltersFormElements[_L.oFilterFormElement].sLabelKey != null)
		{
			_L.sTransaltedLabel = this.LANG._getCommonLabel({sLabelKey: this.oFiltersFormElements[_L.oFilterFormElement].sLabelKey})
			_L.sFormElementLabelTag = '<label for="' +this.oFiltersFormElements[_L.oFilterFormElement].sIdFilterElement+ '">' + _L.sTransaltedLabel + '</label>'
		}

		_L.sDiv ='<div class="' + this.oFiltersFormElements[_L.oFilterFormElement].sDivContainerClassId + '">' + _L.sFormElementLabelTag + _L.sSelectFormElement + '</div>'
		_L.sCell = '<td>'+_L.sDiv+'</td>'
		_L.oaDynamicFiltersCell.push(_L.sCell)
	}

	_L.sSaveRegisterButtonCell = '';
	_L.sSaveUnofficialRegisterButtonCell = '';
	_L.sSaveRegisterButton = '';
	_L.sSaveUnofficialRegisterButton = '';
	_L.sShowRegisterButton = '';
	_L.sShowRegisterButtonCell = '';

	var Lng = parent.nlapiGetContext().getPreference('LANGUAGE');


	var disMessage = '';
	if (Lng == 'it_IT')
	{
		disMessage = 'Visualizzazione e salvataggio non disponibili, contattare l\'Account Manager di riferimento';
	}
	else
	{
		disMessage = 'View and save not available,  please contact your Account Manager';
	}

	disMessage = '<div style="border: 1px #ff3021 solid; padding: 5px; font-weight: bold;">' + disMessage + '</div>';

	if (APP.stateisvalid)
	{
		_L.sSaveRegisterButton = '<input type="button" id="'+this.sIdSaveButtonElement+'" name="'+this.sIdSaveButtonElement+'" value="" class="'+this.sButtonsClassId+'"/>'

		_L.sSaveRegisterButtonCell = '<td id="'+this.sSaveButtonContainerTDId+'" class="'+this.sButtonsContainerTDClassId+'">'+_L.sSaveRegisterButton+'</td>'
	}
	else
	{
		_L.sSaveRegisterButtonCell = '<td></td>'
	}

	if (APP.stateisvalid)
	{
		_L.sSaveUnofficialRegisterButton = '<input type="button" id="'+this.sIdSaveUnofficialButtonElement+'" name="'+this.sIdSaveUnofficialButtonElement+'" value="" class="'+this.sButtonsClassId+'"/>'

		_L.sSaveUnofficialRegisterButtonCell = '<td id="'+this.sSaveUnofficialButtonContainerTDId+'" class="'+this.sSaveUnofficialButtonContainerTDId+'">'+_L.sSaveUnofficialRegisterButton+'</td>'
	}
	else
	{
		_L.sSaveUnofficialRegisterButtonCell = '<td></td>'
	}

	if (APP.stateisvalid)
	{
		_L.sShowRegisterButton = '<input type="button" id="'+this.sIdShowRegisterElement+'" name="'+this.sIdShowRegisterElement+'" value="" class="'+this.sButtonsClassId+'"/>'

		_L.sShowRegisterButtonCell = '<td id="'+this.sShowRegisterButtonContainerTDId+'" class="'+this.sButtonsContainerTDClassId+'">'+_L.sShowRegisterButton+'</td>'
	}
	else
	{
		_L.sShowRegisterButtonCell = '<td class="NSSelectDiv">'+disMessage+'</td>'
	}

	_L.sDynamicFiltersContent1	= _L.oaDynamicFiltersCell[0] + _L.oaDynamicFiltersCell[1];
	_L.sDynamicFiltersContent2	= _L.oaDynamicFiltersCell[2] + _L.oaDynamicFiltersCell[3];

	_L.sRow1 = '<tr class="FormTableRow">' + _L.sDynamicFiltersContent1 + '</tr>'
	_L.sRow2 = '<tr>' + _L.sDynamicFiltersContent2 + '</tr>'
	_L.sRow3 = '<tr>' + _L.sShowRegisterButtonCell + _L.sSaveUnofficialRegisterButtonCell + _L.sSaveRegisterButtonCell + '</tr>'

	_L.sTable1 = '<table id="FormTableRow1">' + _L.sRow1 + '</table>'
	_L.sTable2 = '<table id="FormTableRow2">' + _L.sRow2 + '</table>'
	_L.sTable3 = '<table id="FormTableRow3">' + _L.sRow3 + '</table>'

	_L.sTable = '<table id="FormTable"><tr><td>' + _L.sTable1 + '</td></tr><tr><td>' + _L.sTable2 + '</td></tr><tr><td>' + _L.sTable3 + '</td></tr></table>'

	this.DEBUG._logInConsole('_drawFormElements', 'Calling _appendContentToNode with this content: ' + _L.sTable );

	this.DOM._appendContentToNode({sNodeId: this.sIdFormElement,
																 oContent: _L.sTable});


	if (this.bUseSaveButton)
	{
		this._changeLabelToSaveButton();

		$('#' + this.sIdFormElement).on('click', '#' + this.sIdSaveButtonElement, function(){
			this.REC._saveRegister();
		}.bind(this));
	}

	if (this.bUseSaveUnofficialButton)
	{
		this._changeLabelToSaveUnofficialButton();

		$('#' + this.sIdFormElement).on('click', '#' + this.sIdSaveUnofficialButtonElement, function(){
			this.REC._saveUnofficialRegister();
		}.bind(this));
	}

	this._changeLabelToMergeButton();
	$('#' + this.sIdFormElement).on('click', '#' + this.sIdShowRegisterElement, function(){
		this.TMPL._mergeTemplateWithDataAndCreateHtmlRegister();
	}.bind(this));

	this.FILTER._getFiltersInitialValues();

}

// --------------------------------------------------
// Cambia il valore (quindi etichetta) del pulsante di salvataggio
// --------------------------------------------------
ClientFormHandlerClass.prototype._changeLabelToSaveButton = function()
{
	var _L = {};
	this.DEBUG._logInConsole('_changeLabelToSaveButton', 'Begin, setting this new value: ' + this.sSaveButtonElementValue);

	if (this.bUseSaveButton)
	{

		if (this.sSaveButtonElementTranslationKeyValue != null)
		{
			this.sSaveButtonElementValue = this.LANG._getAppLabel({sLabelKey: this.sSaveButtonElementTranslationKeyValue});
		}

		$('#' + this.sIdSaveButtonElement ).val(this.sSaveButtonElementValue);
	}

}
// --------------------------------------------------

// --------------------------------------------------
// Cambia il valore (quindi etichetta) del pulsante di salvataggio
// --------------------------------------------------
ClientFormHandlerClass.prototype._changeLabelToSaveUnofficialButton = function()
{
	var _L = {};
	this.DEBUG._logInConsole('_changeLabelToSaveUnofficialButton', 'Begin, setting this new value: ' + this.sSaveUnofficialButtonElementValue);

	if (this.bUseSaveUnofficialButton)
	{

		if (this.sSaveUnofficialButtonElementTranslationKeyValue != null)
		{
			this.sSaveUnofficialButtonElementValue = this.LANG._getAppLabel({sLabelKey: this.sSaveUnofficialButtonElementTranslationKeyValue});
		}

		$('#' + this.sIdSaveUnofficialButtonElement ).val(this.sSaveUnofficialButtonElementValue);
	}

}
// --------------------------------------------------

// --------------------------------------------------
// Cambia il valore (quindi etichetta) del pulsante di mostra registro
// --------------------------------------------------
ClientFormHandlerClass.prototype._changeLabelToMergeButton = function()
{
	var _L = {};
	this.DEBUG._logInConsole('_changeLabelToMergeButton', 'Begin, setting this new value: ' + this.sShowRegisterButtonElementValue);

	if (this.sShowRegisterButtonElementTranslationsKeyValue != null)
	{
		this.sShowRegisterButtonElementValue = this.LANG._getAppLabel({sLabelKey: this.sShowRegisterButtonElementTranslationsKeyValue});
	}

	$('#' + this.sIdShowRegisterElement ).val(this.sShowRegisterButtonElementValue);
}
// --------------------------------------------------

// --------------------------------------------------
// Setter per il membro sSaveButtonElementValue
// --------------------------------------------------
ClientFormHandlerClass.prototype._setAPPSaveButtonDictionaryKeyForGetElementValue = function(_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_setAPPSaveButtonDictionaryKeyForGetElementValue', 'Begin');

	if (typeof(_P.sSaveButtonElementTranslationsKeyValue) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setAPPSaveButtonDictionaryKeyForGetElementValue', sAdditionalErrorInformation: '_P.sSaveButtonElementTranslationsKeyValue'});
	}

	_L.sButtonLabelTranslation = this.LANG._getAppLabel({sLabelKey: _P.sSaveButtonElementTranslationsKeyValue});

	this.DEBUG._logInConsole('_setAPPSaveButtonDictionaryKeyForGetElementValue', 'Going to change sSaveButtonElementValue (_P.sSaveButtonElementTranslationsKeyValue: ' + _P.sSaveButtonElementTranslationsKeyValue + ') with this value: ' + _L.sButtonLabelTranslation);

	this.sSaveButtonElementTranslationKeyValue = _P.sSaveButtonElementTranslationsKeyValue
	this.sSaveButtonElementValue = _L.sButtonLabelTranslation;

	this._changeLabelToSaveButton();
}
// --------------------------------------------------

// --------------------------------------------------
// Setter per il membro sSaveButtonElementValue
// --------------------------------------------------
ClientFormHandlerClass.prototype._setAPPSaveUnofficialButtonDictionaryKeyForGetElementValue = function(_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_setAPPSaveUnofficialButtonDictionaryKeyForGetElementValue', 'Begin');

	if (typeof(_P.sSaveUnofficialButtonElementTranslationKeyValue) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setAPPSaveUnofficialButtonDictionaryKeyForGetElementValue', sAdditionalErrorInformation: '_P.sSaveUnofficialButtonElementTranslationKeyValue'});
	}

	_L.sButtonLabelTranslation = this.LANG._getAppLabel({sLabelKey: _P.sSaveUnofficialButtonElementTranslationKeyValue});

	this.DEBUG._logInConsole('_setAPPSaveUnofficialButtonDictionaryKeyForGetElementValue', 'Going to change sSaveUnofficialButtonElementValue (_P.sSaveUnofficialButtonElementTranslationKeyValue: ' + _P.sSaveButtonElementTranslationsKeyValue + ') with this value: ' + _L.sButtonLabelTranslation);

	this.sSaveUnofficialButtonElementTranslationKeyValue = _P.sSaveUnofficialButtonElementTranslationKeyValue
	this.sSaveUnofficialButtonElementValue = _L.sButtonLabelTranslation;

	this._changeLabelToSaveUnofficialButton();
}
// --------------------------------------------------

// --------------------------------------------------
// Setter per il membro sShowRegisterButtonElementValue
// --------------------------------------------------
ClientFormHandlerClass.prototype._setAPPShowRegisterButtonDictionaryKeyForGetElementValue = function(_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_setAPPShowRegisterButtonDictionaryKeyForGetElementValue', 'Begin');

	if (typeof(_P.sShowRegisterButtonElementTranslationsKeyValue) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setAPPShowRegisterButtonDictionaryKeyForGetElementValue', sAdditionalErrorInformation: '_P.sShowRegisterButtonElementTranslationsKeyValue'});
	}

	_L.sButtonLabelTranslation = this.LANG._getAppLabel({sLabelKey: _P.sShowRegisterButtonElementTranslationsKeyValue});

	this.DEBUG._logInConsole('_setAPPShowRegisterButtonDictionaryKeyForGetElementValue', 'Going to change sSaveButtonElementValue (_P.sShowRegisterButtonElementValue: ' + _P.sShowRegisterButtonElementTranslationsKeyValue + ') with this value: ' + _L.sButtonLabelTranslation);

	this.sShowRegisterButtonElementTranslationsKeyValue = _P.sShowRegisterButtonElementTranslationsKeyValue;
	this.sShowRegisterButtonElementValue = _L.sButtonLabelTranslation;

	this._changeLabelToMergeButton();
}
// --------------------------------------------------

// --------------------------------------------------
// SETTER PER I MEMBRI 	this.sIdSaveButtonElement, this.sIdShowRegisterElement, this.sIdFormElement ,this.oFiltersFormElements, this.sSaveButtonElementValue  ,this.sShowRegisterButtonElementValue, this.sButtonsClassId, 	this.sShowRegisterButtonContainerTDId, this.sSaveButtonContainerTDId, this.sButtonsContainerTDClassId
// --------------------------------------------------
ClientFormHandlerClass.prototype._setFormElements = function(_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_setFormElements', 'Begin');

	if (typeof(_P.oFormElements) != 'undefined')
	{

		if (typeof(_P.oFormElements.bUseSaveButton) == 'undefined')
		{
			this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setFormElements', sAdditionalErrorInformation: '_P.oFormElements.bUseSaveButton'});
		}
		else
		{
			this.bUseSaveButton = _P.oFormElements.bUseSaveButton;
		}

		if (typeof(_P.oFormElements.bUseSaveUnofficialButton) == 'undefined')
		{
			this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setFormElements', sAdditionalErrorInformation: '_P.oFormElements.bUseSaveButton'});
		}
		else
		{
			this.bUseSaveUnofficialButton = _P.oFormElements.bUseSaveUnofficialButton;
		}

		if (typeof(_P.oFormElements.bUseMergelButton) == 'undefined')
		{
			this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setFormElements', sAdditionalErrorInformation: '_P.oFormElements.bUseMergelButton'});
		}
		else
		{
			this.bUseMergelButton = _P.oFormElements.bUseMergelButton;
		}

		if (this.bUseSaveButton)
		{

			if (typeof(_P.oFormElements.oSaveRegisterButtonConfig.sIdSaveButtonElement) == 'undefined')
			{
				this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setFormElements', sAdditionalErrorInformation: '_P.oSaveRegisterButtonConfig.sIdSaveButtonElement'});
			}

			if (typeof(_P.oFormElements.oSaveRegisterButtonConfig.sSaveButtonContainerTDId) == 'undefined')
			{
				this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setFormElements', sAdditionalErrorInformation: '_P.oFormElements.oSaveRegisterButtonConfig.sSaveButtonContainerTDId'});
			}
		}

		if (this.bUseSaveUnofficialButton)
		{

			if (typeof(_P.oFormElements.oSaveUnofficialRegisterButtonConfig.sIdSaveUnofficialButtonElement) == 'undefined')
			{
				this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setFormElements', sAdditionalErrorInformation: '_P.oSaveUnofficialRegisterButtonConfig.sIdSaveUnofficialButtonElement'});
			}

			if (typeof(_P.oFormElements.oSaveUnofficialRegisterButtonConfig.sSaveUnofficialButtonContainerTDId) == 'undefined')
			{
				this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setFormElements', sAdditionalErrorInformation: '_P.oFormElements.oSaveUnofficialRegisterButtonConfig.sSaveUnofficialButtonContainerTDId'});
			}
		}

		if (typeof(_P.oFormElements.oShowRegisterButtonConfig.sIdShowRegisterElement) == 'undefined')
		{
			this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setFormElements', sAdditionalErrorInformation: '_P.oFormElements.oShowRegisterButtonConfig.sIdShowRegisterElement'});
		}

		if (typeof(_P.oFormElements.sButtonsClassId) == 'undefined')
		{
			this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setFormElements', sAdditionalErrorInformation: '_P.sButtonsClassId'});
		}

		if (typeof(_P.oFormElements.oShowRegisterButtonConfig.sShowRegisterButtonContainerTDId) == 'undefined')
		{
			this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setFormElements', sAdditionalErrorInformation: '_P.oFormElements.oShowRegisterButtonConfig.sShowRegisterButtonContainerTDId'});
		}



		if (typeof(_P.oFormElements.sButtonsContainerTDClassId) == 'undefined')
		{
			this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setFormElements', sAdditionalErrorInformation: '_P.sButtonsContainerTDClassId'});
		}

		if (typeof(_P.oFormElements.sIdFormElement) == 'undefined')
		{
			this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setFormElements', sAdditionalErrorInformation: '_P.sIdFormElement'});
		}


		if (typeof(_P.oFormElements.oaFiltersFormElements) == 'undefined')
		{
			this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setFormElements', sAdditionalErrorInformation: '_P.oaFiltersFormElements'});
		}

		this.sIdFormElement = _P.oFormElements.sIdFormElement;

		this.sIdShowRegisterElement = _P.oFormElements.oShowRegisterButtonConfig.sIdShowRegisterElement;
		this.sShowRegisterButtonContainerTDId = _P.oFormElements.oShowRegisterButtonConfig.sShowRegisterButtonContainerTDId;

		if (this.bUseSaveButton)
		{
			this.sIdSaveButtonElement = _P.oFormElements.oSaveRegisterButtonConfig.sIdSaveButtonElement;
	  	this.sSaveButtonContainerTDId = _P.oFormElements.oSaveRegisterButtonConfig.sSaveButtonContainerTDId;
		}

		if (this.bUseSaveUnofficialButton)
		{
			this.sIdSaveUnofficialButtonElement = _P.oFormElements.oSaveUnofficialRegisterButtonConfig.sIdSaveUnofficialButtonElement;
	  	this.sSaveUnofficialButtonContainerTDId = _P.oFormElements.oSaveUnofficialRegisterButtonConfig.sSaveUnofficialButtonContainerTDId;
		}

	  this.sButtonsContainerTDClassId = _P.oFormElements.sButtonsContainerTDClassId;
		this.sButtonsClassId = _P.oFormElements.sButtonsClassId;

		for (_L.iCountFilters = 0; _L.iCountFilters < _P.oFormElements.oaFiltersFormElements.length; _L.iCountFilters++)
		{
			_L.oFilterFormElement = _P.oFormElements.oaFiltersFormElements[_L.iCountFilters];

			if (typeof(_L.oFilterFormElement.sPublicFilterIdentifier) == 'undefined')
			{
				this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setFormElements', sAdditionalErrorInformation: '_P.oFormElements.oaFiltersFormElements[].sPublicFilterIdentifier'});
			}

			if (typeof(_L.oFilterFormElement.sIdFilterElement) == 'undefined')
			{
				this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setFormElements', sAdditionalErrorInformation: '_P.oFormElements.oaFiltersFormElements[].sIdFilterElement'});
			}

			if (typeof(_L.oFilterFormElement.sFilterType) == 'undefined')
			{
				this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setFormElements', sAdditionalErrorInformation: '_P.oFormElements.oaFiltersFormElements[].sFilterType'});
			}
			else
			{
				if (typeof(this.FILTER.oAvailablePublicFilters[_L.oFilterFormElement.sPublicFilterIdentifier])=='undefined')
				{
					this.ERR._throwDeveloperError({sMethod: '_setFilter', sAdditionalErrorInformation: 'filter unknown or not supported'});
				}
			}

			this.oFiltersFormElements[_L.oFilterFormElement.sPublicFilterIdentifier] = _L.oFilterFormElement;
		}
	}
	else
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setFormElements', sAdditionalErrorInformation: '_P.oFormElements'});
	}
}
// --------------------------------------------------
