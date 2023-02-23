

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
//	- EventHandlerClass
//	- DomHandlerClass
//	- GeneralConfigClass
//	- ReportFiltersHandler
//	- ServerStatusHandlerClass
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
ReportPagesHandlerClass = function(_P)
{
	this.ERR = _P.oErrorHandler || new ErrorHandler({sCallerClassName: 'ReportPagesHandlerClass',
																									 sAdministratorEmail: 'a.rivetti@clustin.com',
																									 bSendNotificationToAdminOnError: true,
																									 sLogOnServerURL: null,
																									 bLogOnServerOnError: false});

	this.DEBUG = new DebugHandlerClass({sCallerClassName: 'ReportPagesHandlerClass',bIsDebugMode: _P.bIsDebugMode});
	this.LOG = this.DEBUG._logInConsole;

	this.bIsDebugMode = _P.bIsDebugMode;

	this.bUseMessageBoard = _P.bUseMessageBoard||false;
	this.sIdMessageBoard = this.bUseMessageBoard?_P.sIdMessageBoard||null:null;

	this.oPageTypes = {}
	this.oaPages = []; // contiene le pagine del registro
  this.nCurrentDisplayedPage = 0; // indica la pagina visualizzata in questo momento
  this.oRegistersAdditionalData = {}; // contiene il numero di pagine di ogni registro
	this.oCachedTranTypeLink = {} // contiene il link recuperato tramite la resolveURL per ogni tipo transazione

	if (typeof(_P.oSuper) != 'undefined')
	{
		this.SUPER = _P.oSuper;
	}
	else
	{
		this.ERR._throwMissingMandatoryClassParameterError({sMethod: 'ReportPagesHandlerClass Constructor', sAdditionalErrorInformation: '_P.oSuper'});
	}

	if (typeof(_P.sClassInitializerInstanceId) != 'undefined')
	{
		this.sClassInitializerInstanceId = _P.sClassInitializerInstanceId;
	}
	else
	{
		this.ERR._throwMissingMandatoryClassParameterError({sMethod: 'ReportPagesHandlerClass Constructor', sAdditionalErrorInformation: '_P.sClassInitializerInstanceId'});
	}

	this.oClassHandler = this.SUPER[this.sClassInitializerInstanceId].oMapOfClassesAliases;

	if(typeof(_P.sRegisterPagesFetchUrlKey) != 'undefined')
	{
		this.sRegisterPagesFetchUrlKey = _P.sRegisterPagesFetchUrlKey;
	}
	else
	{
		this.ERR._throwMissingMandatoryClassParameterError({sMethod: 'ReportPagesHandlerClass Constructor', sAdditionalErrorInformation: '_P.sRegisterPagesFetchUrlKey'});
	}

	this.bAllTransactionsAreCorrect = false;
}

clu.cla.FW.classhelper.extend({oClassConstructor_Base: clu.cla.FW.Object,
                               oClassConstructor_Extend: ReportPagesHandlerClass});

// --------------------------------------------------
// INIT DELLA CLASSE
// --------------------------------------------------
ReportPagesHandlerClass.prototype._init = function(_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_init','Begin');

	// ***************************** CLASSES ALIAS *********************************
	this.LANG = this.SUPER[this.oClassHandler['UICulturesHandler']];
	this.EVNT = this.SUPER[this.oClassHandler['EventHandlerClass']];
	this.DOM = this.SUPER[this.oClassHandler['DomHandlerClass']];
	this.GCONF = this.SUPER[this.oClassHandler['GeneralConfigClass']];
	this.FILTER = this.SUPER[this.oClassHandler['ReportFiltersHandler']];
	this.SRVSTAT = this.SUPER[this.oClassHandler['ServerStatusHandlerClass']];
	this.TMPL = this.SUPER[this.oClassHandler['TemplatesHandlerClass']];
	this.REC = this.SUPER[this.oClassHandler['RecordsHandlerClass']];
	this.PERIOD = this.SUPER[this.oClassHandler['ProcessingPeriodClass']];
	this.SUBS = this.SUPER[this.oClassHandler['ProcessingSubsidiaryClass']];
	// *******************************************************************************

	this.oNS_Context = new NS_Context({oErrorHandler: this.ERR});

	this.DEBUG._logInConsole('_init','End');
}

// --------------------------------------------------
// SETTER PER IL MEMBRO oaPages  , oRegistersAdditionalData, nRegisterTotalTransactions
// --------------------------------------------------
ReportPagesHandlerClass.prototype._setPages = function(_P)
{
	var _L = {};

	if (typeof(_P.oResultPages)!= 'undefined' && typeof(_P.oResultPages.oaPages)!= 'undefined' && typeof(_P.oResultPages.oRegistersAdditionalData)!= 'undefined')
	{
		this.oaPages = _P.oResultPages.oaPages;
		this.oRegistersAdditionalData = _P.oResultPages.oRegistersAdditionalData;
		this.nRegisterTotalTransactionsLines = parseInt(_P.oResultPages.nRegisterTotalTransactionsLines);
		this.oExcludedRegisterLinesMap = _P.oResultPages.oExcludedRegisterLinesMap;
		this.oWarningRegisterLinesMap = _P.oResultPages.oWarningRegisterLinesMap;

		this.bTransactionsCanBeExtracted = _P.oResultPages.bTransactionsCanBeExtracted;

		this.bAllTransactionsAreCorrect = true;
		this.bAllTransactionsHaveNoWarnings = true;

		if (this.oExcludedRegisterLinesMap.nNumberOfLinesInError > 0)
		{
			this.bAllTransactionsAreCorrect = false;
		}

		if (this.oWarningRegisterLinesMap.nNumberOfLinesInError > 0)
		{
			this.bAllTransactionsHaveNoWarnings = false;
		}

		if (this.bTransactionsCanBeExtracted && this.nRegisterTotalTransactionsLines > 0)
		{
			this.bMessageBoardCanBeShowed = true;
			this._showConditionalMessageBoard();
			this.EVNT._fireEvent({sCustomEvent: 'transactionarereadyformerge'});
		}
		else
		{
			this.bMessageBoardCanBeShowed = true;
			this._showConditionalMessageBoard();
			this.EVNT._fireEvent({sCustomEvent: 'transactionarenotreadyformerge'});
		}
	}
	else
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setPages', sAdditionalErrorInformation: ' _P.oResultPages OR _P.oResultPages.oaPages OR _P.oResultPages.oRegistersAdditionalData ', oDump: _P.oResultPages});
	}

	if (typeof(_P.oAdditionalPagesData)!= 'undefined')
	{
		this.oAdditionalPagesData = _P.oAdditionalPagesData;
	}
}
// --------------------------------------------------

// --------------------------------------------------
// SETTER PER IL MEMBRO oPageTypes
// --------------------------------------------------
ReportPagesHandlerClass.prototype._setReportPageTypes = function(_P)
{
	var _L = {};

	if(typeof(_P.oPageTypes) != 'undefined')
	{
		this.oPageTypes = _P.oPageTypes;
	}
	else
	{
		this.ERR._throwMissingMandatoryClassParameterError({sMethod: '_setReportPageTypes', sAdditionalErrorInformation: '_P.oPageTypes'});
	}
}
// --------------------------------------------------

// --------------------------------------------------
// SETTER PER IL MEMBRO oaTransactions
// --------------------------------------------------
ReportPagesHandlerClass.prototype._setReportPager = function(_P)
{
	var _L = {};

	if(typeof(_P.oPager) != 'undefined')
	{
		this.oPager = _P.oPager;
	}
	else
	{
		this.ERR._throwMissingMandatoryClassParameterError({sMethod: '_setReportPager', sAdditionalErrorInformation: '_P.oPager'});
	}
}
// --------------------------------------------------

// --------------------------------------------------
// se richiesto, mostra le informazioni della subsidiary nello spazio specidicato della UI
// --------------------------------------------------
ReportPagesHandlerClass.prototype._showConditionalMessageBoard = function()
{
	var _L = {};

	if (this.bUseMessageBoard && this.bMessageBoardCanBeShowed && this.sIdMessageBoard != null)
	{
		//TODO_AR: ADD mini templating util
		_L.sMsgHtml = '<table id="pagesMessageBoard">'

		_L.sMsgHtml += '<tr>'
		_L.sMsgHtml += '<td nowrap align="right" colspan="2"><b>' + this.LANG._getCommonLabel({sLabelKey: 'messageBoards.ReportPagesHandlerClass.register_informations'}) + '</b></td>'
		_L.sMsgHtml += '</tr>'

		for (_L.sRegistryType in this.oRegistersAdditionalData) // oRegistersAdditionalData[_L.sRegistryType].nNumberOfPages sRegisterName sSectionalName
		{
			_L.sJoinedSectionalNames = '';

			for (_L.sSectionalType in this.oRegistersAdditionalData[_L.sRegistryType].oSectionalsAdditionalData)
			{
				_L.sJoinedSectionalNames += this.oRegistersAdditionalData[_L.sRegistryType].oSectionalsAdditionalData[_L.sSectionalType].sSectionalName + ',';
			}

			// tolgo l'ultima virgola
			_L.sJoinedSectionalNames = _L.sJoinedSectionalNames.slice(0,-1)

			_L.sMsgHtml += '<tr>'
			_L.sMsgHtml += '<td nowrap><b>' + this.oRegistersAdditionalData[_L.sRegistryType].sRegisterName + ' ' + this.LANG._getCommonLabel({sLabelKey: 'messageBoards.ReportPagesHandlerClass.total_pages'}) + ': </b></td><td align="right">' + this.oRegistersAdditionalData[_L.sRegistryType].nNumberOfPages + '</td>'
			_L.sMsgHtml += '</tr>'

			/*_L.sMsgHtml += '<tr>'
			_L.sMsgHtml += '<td nowrap><b>' + this.oRegistersAdditionalData[_L.sRegistryType].sRegisterName + ' sectionals: </b></td><td>' + _L.sJoinedSectionalNames + '</td>'
			_L.sMsgHtml += '</tr>'*/
		}

		_L.sMsgHtml += '<tr>'
		_L.sMsgHtml += '<td><b>' + this.LANG._getCommonLabel({sLabelKey: 'messageBoards.ReportPagesHandlerClass.register_total_pages'}) + ': </b></td><td align="right">' + this.oaPages.length + '</td>'
		_L.sMsgHtml += '</tr>'

		// _L.sMsgHtml += '<tr>'
		// _L.sMsgHtml += '<td><b>' + this.LANG._getCommonLabel({sLabelKey: 'messageBoards.ReportPagesHandlerClass.register_total_transactions'}) + ': </b></td><td align="right">' + this.nRegisterTotalTransactions + '</td>'
		// _L.sMsgHtml += '</tr>'

		_L.sMsgHtml += '<tr>'
		_L.sMsgHtml += '<td><b>' + this.LANG._getCommonLabel({sLabelKey: 'messageBoards.ReportPagesHandlerClass.register_total_transactions_lines'}) + ': </b></td><td align="right">' + this.nRegisterTotalTransactionsLines + '</td>'
		_L.sMsgHtml += '</tr>'

		_L.sMsgHtml += '<tr>'
		_L.sMsgHtml += '<td valign="top"><b>' + this.LANG._getCommonLabel({sLabelKey: 'messageBoards.ReportPagesHandlerClass.register_transactions_errors'}) + ': </b></td><td align="right">' + this.oExcludedRegisterLinesMap.nNumberOfTransactionsInError + ' ' + this.LANG._getCommonLabel({sLabelKey: 'general.transactions'}) + '<BR>' + this.oExcludedRegisterLinesMap.nNumberOfLinesInError + ' ' + this.LANG._getCommonLabel({sLabelKey: 'general.lines'}) + '</td>'
		_L.sMsgHtml += '</tr>'

		_L.sMsgHtml += '<tr>'
		_L.sMsgHtml += '<td valign="top"><b>' + this.LANG._getCommonLabel({sLabelKey: 'messageBoards.ReportPagesHandlerClass.register_transactions_warnings'}) + ': </b></td><td align="right">' + this.oWarningRegisterLinesMap.nNumberOfTransactionsInError + ' ' + this.LANG._getCommonLabel({sLabelKey: 'general.transactions'}) + '<BR>' + this.oWarningRegisterLinesMap.nNumberOfLinesInError + ' ' + this.LANG._getCommonLabel({sLabelKey: 'general.lines'}) + '</td>'
		_L.sMsgHtml += '</tr>'

		if(!this.bTransactionsCanBeExtracted)
		{
			_L.sMsgHtml += '<tr>'
			_L.sMsgHtml += '<td colspan=2 style="color:red"><b>' + this.LANG._getCommonLabel({sLabelKey: 'messageBoards.ReportPagesHandlerClass.SubsidiaryNotEnabled'}) + '</b></td>'
			_L.sMsgHtml += '</tr>'
		}

		if (this.oWarningRegisterLinesMap.nNumberOfLinesInError > 0)
		{
			_L.sMsgHtml += '<tr>'
			_L.sMsgHtml += '<td colspan=2 style="color:orange"><b>' + this.LANG._getCommonLabel({sLabelKey: 'messageBoards.ReportPagesHandlerClass.warnings'}) + '</b><a href="#" id="hideWarnings" style="color:black;display:block;cursor:pointer"><b>' + this.LANG._getCommonLabel({sLabelKey: 'messageBoards.ReportPagesHandlerClass.hideWarnings'}) + '</b></a><a href="#" id="showWarnings" style="color:black;display:block;cursor:pointer"><b>' + this.LANG._getCommonLabel({sLabelKey: 'messageBoards.ReportPagesHandlerClass.showWarnings'}) + '</b></a></td>'
			_L.sMsgHtml += '</tr>'

			for (_L.sTransactionLinesInError in this.oWarningRegisterLinesMap.oLines)
			{
				_L.oaTransactionLinesInError = this.oWarningRegisterLinesMap.oLines[_L.sTransactionLinesInError]

				for (_L.iCountTransactionsLinesInError = 0; _L.iCountTransactionsLinesInError < _L.oaTransactionLinesInError.length; _L.iCountTransactionsLinesInError++)
				{

					_L.sTranLineInfo = _L.oaTransactionLinesInError[_L.iCountTransactionsLinesInError].nIdTransazione + ' on line # ' + _L.oaTransactionLinesInError[_L.iCountTransactionsLinesInError].sLineNumber

					if (typeof(this.oCachedTranTypeLink[_L.oaTransactionLinesInError[_L.iCountTransactionsLinesInError].sTranType]) != 'undefined')
					{
						_L.sTranLink = this.oCachedTranTypeLink[_L.oaTransactionLinesInError[_L.iCountTransactionsLinesInError].sTranType];
					}
					else
					{
						_L.sTranLink = this.oNS_Context._getTransactionLinkFromType({sTranType: _L.oaTransactionLinesInError[_L.iCountTransactionsLinesInError].sTranType, sId: _L.oaTransactionLinesInError[_L.iCountTransactionsLinesInError].nIdTransazione})
						this.oCachedTranTypeLink[_L.oaTransactionLinesInError[_L.iCountTransactionsLinesInError].sTranType] = _L.sTranLink;
					}

          if (_L.sTranLink != 'EDIT_UNKNOWN')
					{
            _L.sLinkWithParameters = _L.sTranLink + '?id=' + _L.oaTransactionLinesInError[_L.iCountTransactionsLinesInError].nIdTransazione;
            _L.sLinkWithParametersWithTag = '<a href="' + _L.sLinkWithParameters + '" target="_tab" style="color:black;">' + _L.sTranLineInfo + '</a>'
					}
          else
          {
            _L.sLinkWithParametersWithTag = _L.sTranLineInfo;
          }

					_L.sMsgHtml += '<tr class="TransactionsWarnings">'
					_L.sMsgHtml += '<td colspan=2 style="font-size:10px"><b>' + _L.sLinkWithParametersWithTag + ': </b>' + this.LANG._getCommonLabel({sLabelKey: _L.oaTransactionLinesInError[_L.iCountTransactionsLinesInError].sTransactionErrorReasonKey}) + '</td>'
					_L.sMsgHtml += '</tr>'
				}
			}

		}

		if (this.oExcludedRegisterLinesMap.nNumberOfLinesInError > 0)
		{
			_L.sMsgHtml += '<tr>'
			_L.sMsgHtml += '<td colspan=2 style="color:red"><b>' + this.LANG._getCommonLabel({sLabelKey: 'messageBoards.ReportPagesHandlerClass.errors'}) + '</b><a href="#" id="hideErrors" style="color:black;display:block;cursor:pointer"><b>' + this.LANG._getCommonLabel({sLabelKey: 'messageBoards.ReportPagesHandlerClass.hideErrors'}) + '</b></a><a href="#" id="showErrors" style="color:black;display:block;cursor:pointer"><b>' + this.LANG._getCommonLabel({sLabelKey: 'messageBoards.ReportPagesHandlerClass.showErrors'}) + '</b></a></td>'
			_L.sMsgHtml += '</tr>'

			_L.oaAllErrorsEditLinks = [];

			for (_L.sTransactionLinesInError in this.oExcludedRegisterLinesMap.oLines)
			{
				_L.oaTransactionLinesInError = this.oExcludedRegisterLinesMap.oLines[_L.sTransactionLinesInError]

				for (_L.iCountTransactionsLinesInError = 0; _L.iCountTransactionsLinesInError < _L.oaTransactionLinesInError.length; _L.iCountTransactionsLinesInError++)
				{

					_L.sTranLineInfo = _L.oaTransactionLinesInError[_L.iCountTransactionsLinesInError].nIdTransazione + ' on line # ' + _L.oaTransactionLinesInError[_L.iCountTransactionsLinesInError].sLineNumber

					if (typeof(this.oCachedTranTypeLink[_L.oaTransactionLinesInError[_L.iCountTransactionsLinesInError].sTranType]) != 'undefined')
					{
						_L.sTranLink = this.oCachedTranTypeLink[_L.oaTransactionLinesInError[_L.iCountTransactionsLinesInError].sTranType];
					}
					else
					{
						_L.sTranLink = this.oNS_Context._getTransactionLinkFromType({sTranType: _L.oaTransactionLinesInError[_L.iCountTransactionsLinesInError].sTranType, sId: _L.oaTransactionLinesInError[_L.iCountTransactionsLinesInError].nIdTransazione})
						this.oCachedTranTypeLink[_L.oaTransactionLinesInError[_L.iCountTransactionsLinesInError].sTranType] = _L.sTranLink;
					}

          if (_L.sTranLink != 'EDIT_UNKNOWN')
					{
            _L.sLinkWithParameters = _L.sTranLink + '?id=' + _L.oaTransactionLinesInError[_L.iCountTransactionsLinesInError].nIdTransazione;
            _L.sLinkWithParametersWithTag = '<a href="' + _L.sLinkWithParameters + '" target="_tab" style="color:black;">' + _L.sTranLineInfo + '</a>'
					}
          else
          {
            _L.sLinkWithParametersWithTag = _L.sTranLineInfo;
          }


					_L.sMsgHtml += '<tr class="TransactionsErrors">'
					_L.sMsgHtml += '<td colspan=2 style="font-size:10px"><b>' + _L.sLinkWithParametersWithTag + ': </b>' + this.LANG._getCommonLabel({sLabelKey: _L.oaTransactionLinesInError[_L.iCountTransactionsLinesInError].sTransactionErrorReasonKey}) + '</td>'
					_L.sMsgHtml += '</tr>'
				}

				_L.oaAllErrorsEditLinks.push(_L.sLinkWithParameters);
			}

			//_L.sMsgHtml += '<tr>'
			//_L.sMsgHtml += '<td colspan=2><b><a href="#" id="openAllErrors" style="color:black;">' + this.LANG._getCommonLabel({sLabelKey: 'messageBoards.ReportPagesHandlerClass.openAllErrorsLink'}) + '</a></b></td>'
			//_L.sMsgHtml += '</tr>'

			_L.sMsgHtml += '<tr>'
			_L.sMsgHtml += '<td colspan="2"><b><a href="#" id="reloadTranInfo" style="color:black;">' + this.LANG._getCommonLabel({sLabelKey: 'messageBoards.ReportPagesHandlerClass.ReloadTransactions'}) + '</a></b></td>'
			_L.sMsgHtml += '</tr>'
		}

		_L.sMsgHtml += '</table>'

		this.DOM._changeMessageBoard({sNodeId: this.sIdMessageBoard, sHtml: _L.sMsgHtml});

		var rows = $('#pagesMessageBoard tr');

		$('#openAllErrors').click(function() {
			for(_L.iCountLinksToOpen = 0; _L.iCountLinksToOpen < _L.oaAllErrorsEditLinks.length; _L.iCountLinksToOpen++)
			{
				window.open(_L.oaAllErrorsEditLinks[_L.iCountLinksToOpen]);
			}
		});

		if ($('#reloadTranInfo').length > 0)
		{
			var that = this

			$('#reloadTranInfo').click(function() {
																							that._reFetchRegisterPages()
																						});
		}

		$('#hideErrors').click(function() {

		rows.filter('.TransactionsErrors').hide();
		$('#hideErrors').hide();
		$('#showErrors').show();
		});

		$('#showErrors').click(function() {

		rows.filter('.TransactionsErrors').show();
		$('#showErrors').hide();
		$('#hideErrors').show();
		});

		rows.filter('.TransactionsErrors').hide();
		$('#hideErrors').hide();
		$('#showErrors').show();


		$('#hideWarnings').click(function() {

		rows.filter('.TransactionsWarnings').hide();
		$('#hideWarnings').hide();
		$('#showWarnings').show();
		});

		$('#showWarnings').click(function() {

		rows.filter('.TransactionsWarnings').show();
		$('#showWarnings').hide();
		$('#hideWarnings').show();
		});

		rows.filter('.TransactionsWarnings').hide();
		$('#hideWarnings').hide();
		$('#showWarnings').show();
	}


}
// --------------------------------------------------

// --------------------------------------------------
// RE FETCH DATI (wrappa _fetchRegisterPages)
// --------------------------------------------------
ReportPagesHandlerClass.prototype._reFetchRegisterPages = function (_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_reFetchRegisterPages','Begin');

	this._fetchRegisterPages();
}
// --------------------------------------------------

// --------------------------------------------------
// FETCH DATI PER I MEMBRI oRegisterPagesHandler
// --------------------------------------------------
ReportPagesHandlerClass.prototype._fetchRegisterPages = function ()
{
	var _L = {};
	this.DEBUG._logInConsole('_fetchRegisterPages','Begin');

	this.EVNT._fireEvent({sCustomEvent: 'transactionarenotreadyformerge'});

	if (this.bUseMessageBoard && this.sIdMessageBoard != null)
	{
		_L.sMsgHtml = '<table>'

		_L.sMsgHtml += '<tr>'
		_L.sMsgHtml += '<td nowrap align="center"><b></b></td>'
		_L.sMsgHtml += '</tr>'

		_L.sMsgHtml = '</table>'

		this.DOM._changeMessageBoard({sNodeId: this.sIdMessageBoard, sHtml: _L.sMsgHtml});
	}

	_L.bReportPagesCanBeFetched = true;


	_L.sFetchUrl = this.GCONF.oFetchUrls[this.sRegisterPagesFetchUrlKey];

	_L.oReportFilters = this.FILTER._getFilters()

	for (_L.oFilter in _L.oReportFilters)
	{
		_L.oFilterValue = _L.oReportFilters[_L.oFilter].oFilterHandler[_L.oReportFilters[_L.oFilter].sObjectFilterHandlerMemberName];

		if (this.FILTER._filterValueIsValid({oValue: _L.oFilterValue,
																				  sRule: _L.oReportFilters[_L.oFilter].sFilterIsInvalidIf,
                                          sPublicFilterIdentifier: _L.oReportFilters[_L.oFilter].sPublicFilterIdentifier
                                          })
				)
		{
			_L.sFetchUrl += '&' + _L.oReportFilters[_L.oFilter].sServerURLParamName + '=' + _L.oFilterValue;
		}
		else
		{
			_L.bReportPagesCanBeFetched = false;
			this.DEBUG._logInConsole('_fetchRegisterPages','Register Pages fetch aborted due to filter invalid value-' +_L.oReportFilters[_L.oFilter].sObjectFilterHandlerMemberName + '- : ' + _L.oFilterValue);
		}
	}

	// _L.bReportPagesCanBeFetched = false;

	_L.oSelectedPeriod = this.PERIOD.loadPeriodInformation();

	if (typeof(_L.oSelectedPeriod.bDefinitiveVersionCanBeLoaded) != 'undefined')
	{
		if (_L.oSelectedPeriod.bDefinitiveVersionCanBeLoaded && !_L.bReportPagesCanBeFetched)
		{
			this.DOM._clearRegisterHTMLOutput();

			this.REC.nIdRecord = parseInt(_L.oSelectedPeriod.nIdRecord)
			this.REC._requestDefinitiveVersionPDFs();
			return;
		}
	}

	if (_L.bReportPagesCanBeFetched && (APP.stateisvalid))
	{
		$.ajax({
			type: "GET",
			url: _L.sFetchUrl,
			data: {},
			dataType: 'json'
		}).then(
	    function(oaXHR_getVatRegisterPages){
				this.DOM._changeBlockUIMessage({sMessage: this.LANG._getCommonLabel({sLabelKey: 'blockUI.ReportPagesHandlerClass.processing_transactions_and_loading_register_pages'})});
				this.EVNT._fireEvent({sCustomEvent: 'requestextractionschedule_start'});
				this.SRVSTAT._setServerPollPolicy({bPollServerStatus: true});
				this.SRVSTAT._getServerWorkStatus({nIdSubsidiary: this.SUBS.nIdSubsidiary,
				                                   nIdTask: oaXHR_getVatRegisterPages.nIdTask,
				                                   nIdResultFile: oaXHR_getVatRegisterPages.nIdResultFile});
			}.bind(this),
	    function(oaXHR_getVatRegisterPages){
          this.ERR._throwFetchError({sMethod: '_fetchRegisterPages', sAdditionalErrorInformation: 'server error during vat register pages fetch', oDump: oaXHR_getVatRegisterPages});
			}.bind(this)
		);
	}
}
// --------------------------------------------------


ReportPagesHandlerClass.prototype._getSetOfPaginatorPagesToShow = function()
{
	var _L = {};

	_L.naPaginatorPagesToShow = [];
	_L.nPaginatorPagesSize = 9; // TODO_AR: prendere da config e confrontare con la lunghezza totale del registro corrente, se < esco da funzione

	_L.nNumberOfPagesToShowBeforeCurrent = (_L.nPaginatorPagesSize-1)/2;
	_L.nNumberOfPagesToShowAfterCurrent = _L.nNumberOfPagesToShowBeforeCurrent;

	_L.oMapOfFirstNumberOfPages = {};

	_L.sCurrentRegister = null;

	for (_L.sRegister in this.oRegistersAdditionalData)
	{
		_L.oMapOfFirstNumberOfPages[_L.sRegister] = {};
		_L.oMapOfFirstNumberOfPages[_L.sRegister].nNumberOfPages = parseInt(this.oRegistersAdditionalData[_L.sRegister].nNumberOfPages);

		if (_L.oMapOfFirstNumberOfPages[_L.sRegister].nNumberOfPages == 0)
		{
			_L.oMapOfFirstNumberOfPages[_L.sRegister].nFirstPageIndex = 0;
			_L.oMapOfFirstNumberOfPages[_L.sRegister].nLastPageIndex = 0;
		}
		else
		{
			_L.oMapOfFirstNumberOfPages[_L.sRegister].nFirstPageIndex = parseInt(this.oRegistersAdditionalData[_L.sRegister].nFirstPageIndex);
			_L.oMapOfFirstNumberOfPages[_L.sRegister].nLastPageIndex = (_L.oMapOfFirstNumberOfPages[_L.sRegister].nFirstPageIndex + _L.oMapOfFirstNumberOfPages[_L.sRegister].nNumberOfPages)-1;
		}

		_L.oMapOfFirstNumberOfPages[_L.sRegister].bCUrrentPageIsInThisRegister = false;

		if (parseInt(this.nCurrentDisplayedPage) >= _L.oMapOfFirstNumberOfPages[_L.sRegister].nFirstPageIndex &&
				parseInt(this.nCurrentDisplayedPage) <= _L.oMapOfFirstNumberOfPages[_L.sRegister].nLastPageIndex)
				{
					_L.oMapOfFirstNumberOfPages[_L.sRegister].bCUrrentPageIsInThisRegister = true;
					_L.sCurrentRegister = _L.sRegister;
				}
	}

	this.DEBUG._logInConsole('_getSetOfPaginatorPagesToShow','_L.sCurrentRegister: ' + _L.sCurrentRegister);
	this.DEBUG._logInConsole('_getSetOfPaginatorPagesToShow','_L.oMapOfFirstNumberOfPages: ' + JSON.stringify(_L.oMapOfFirstNumberOfPages));

	_L.nRegisterLowerBound = _L.oMapOfFirstNumberOfPages[_L.sCurrentRegister].nFirstPageIndex;
	_L.nRegisterUpperBound = _L.oMapOfFirstNumberOfPages[_L.sCurrentRegister].nLastPageIndex;

	_L.nNotShowablePagesBeforeCurrent = 0;
	_L.nNotShowablePagesAfterCurrent = 0;
	_L.nStartIndex = 0;
	_L.nEndIndex = 0;

	if (this.nCurrentDisplayedPage - _L.nNumberOfPagesToShowBeforeCurrent < _L.nRegisterLowerBound)
	{
		_L.nNotShowablePagesBeforeCurrent = _L.nRegisterLowerBound - this.nCurrentDisplayedPage - _L.nNumberOfPagesToShowBeforeCurrent;

	}

	if (this.nCurrentDisplayedPage + _L.nNumberOfPagesToShowAfterCurrent > _L.nRegisterUpperBound)
	{
		_L.nNotShowablePagesAfterCurrent = this.nCurrentDisplayedPage + _L.nNumberOfPagesToShowAfterCurrent;
	}

	if (_L.nNotShowablePagesBeforeCurrent == 0 && _L.nNotShowablePagesAfterCurrent == 0)
	{
		_L.nStartIndex = this.nCurrentDisplayedPage - _L.nNumberOfPagesToShowBeforeCurrent;
		_L.nEndIndex = this.nCurrentDisplayedPage + _L.nNumberOfPagesToShowAfterCurrent;
	}
	else
	{
		if (_L.nNotShowablePagesBeforeCurrent < 0)
		{
			_L.nStartIndex = _L.nRegisterLowerBound;
			_L.nEndIndex = _L.nStartIndex + _L.nPaginatorPagesSize;
		}
		else if (_L.nNotShowablePagesAfterCurrent > 0)
		{
			_L.nEndIndex = _L.nRegisterUpperBound;
			_L.nStartIndex = _L.nEndIndex - _L.nPaginatorPagesSize;
		}
		else
		{
			this.ERR._throwUnhandledConceptualError({sMethod: '_getSetOfPaginatorPagesToShow', sAdditionalErrorInformation: ' cannot determine showable pager pages' , oDump: _L});
		}
	}

	_L.oPaginatorPagesRangeToShow = {};
	_L.oPaginatorPagesRangeToShow.nStartIndex = _L.nStartIndex;
	_L.oPaginatorPagesRangeToShow.nEndIndex = _L.nEndIndex;
	_L.oPaginatorPagesRangeToShow.sCurrentRegister = _L.sCurrentRegister;

	this.DEBUG._logInConsole('_getSetOfPaginatorPagesToShow','_L.oPaginatorPagesRangeToShow: ' + JSON.stringify(_L.oPaginatorPagesRangeToShow));

	return _L.oPaginatorPagesRangeToShow;

}
// --------------------------------------------------