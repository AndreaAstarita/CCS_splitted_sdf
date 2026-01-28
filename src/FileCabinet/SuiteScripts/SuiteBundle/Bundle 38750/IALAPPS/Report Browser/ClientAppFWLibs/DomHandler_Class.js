
// **************************************************
// Questa classe gestisce generalmente l'interazioe 
// di tutti gli input / output del DOM. 
// E' inoltre l'owner logico/concettuale di tutte le 
// operazioni logiche che poi derivano in un input/output del DOM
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
//	- ReportPagesHandlerClass
// 	- EventHandlerClass
// 	- GeneralConfigClass
//	- ClassInitializer
// JQUERY
//	- $().append
//	- $().html
//	- $().removeClass
//	- $().addClass
//	- $().hide
//	- $().show
// --------------------------------------------------

// ==================================================
// EVENTI PROPAGATI (tramite la EventHandlerClass) DALLA CLASSE
// ==================================================
//	- displayregisterstart: e' iniziato il processo di 
//			append al DOM delle pagine del registro/paginatore
//	- displayregisterstop: e' terminato il processo di 
//			append al DOM delle pagine del registro/paginatore
//	- beginrenderDOMtemplates: e' iniziato il processo di 
//			merging tra dati e templates per pagine e paginatore
//	- endrenderDOMtemplates: e' terminato il processo di 
//			merging tra dati e templates per pagine e paginatore
// --------------------------------------------------

// ==================================================
// MEMBRI DEL CONFIG UTILIZZATI (per maggiori informazioni 
// leggere la documentazione di GeneralConfigClass)
// ==================================================
//	sRegisterContainerNodeId
//	sPaginatorContainerNodeId
//	bUseBlockUIScreenLocker
// --------------------------------------------------

// ==================================================
// @METHODS 
// ==================================================
// - _displayRegisterAndPaginator: 
//			Visualizza il registro e il paginatore chiamando la 
// 			_SettingTimeouts_displayRegisterAndPaginator pagina per pagina
// - _SettingTimeouts_displayRegisterAndPaginator: 
// 			Inserisce nei nodi container di registro e paginatore
// 			il registro e paginatore completi eseguendo pagina per 
// 			pagina la funzione tramite set timeout per rendere libero il DOM
// - _displayPaginator: Vusualizza il paginatore [TODO_AR: TO DEPRECATE]
// - _checkIfOutputContainerElementExist: 
// 			WRAPPA _elementExist e serve per controllare che il nodo indicato
// 			in configurazione per la visualizzazione del registro esista
// - _checkIfOutputContainerElementExist: 
// 			WRAPPA _elementExist e serve per controllare che il nodo indicato
// 			in configurazione per la visualizzazione del registro esista
// - _checkIfPaginatorContainerElementExist: 
// 			WRAPPA _elementExist e serve per controllare che il nodo indicato
// 			in configurazione per la visualizzazione del paginatore esista
// - _setAllPaginatorPagesAsNotCurrent: 
// 			Applica lo stile 'notCurrentPage' e quindi nasconde tutte le pagine del registro
// - _hideAllPages: 
// 			Nasconde tutte le pagine del registro
// - _setPaginatorCurrentPage: 
// 			Mostra la porzione di html che rappresenta una pagina del paginatore registro
// - _showPage: 
// 			Mostra la porzione di html che rappresenta una pagina del registro
// - _elementExist: 
// 			Controlla tramite jquery ($('#' + _P.sElementId).length > 0) se esiste o no un elemento nel dom
// - _clearRegisterHTMLOutput: 
// 			Svuota i nodi contenutori di registro e paginatore 
// - _changeMessageBoard: 
// 			Modifica il contenuto di un nodo della pagina
// - _displayFirstRegisterPage: 
// 			Mostra la prima pagina di un sotto registro del registro chiamando la _displayPage, rende invisibili tutte le pagine del paginatore e,
// 			se richiesto (this.bPaginatorMonthsAlwaysVisible TRUE/FALSE), nasconde i MESI Visualizzati come filtri nel paginatore
// - _displayPage: 
// 			Mostra una pagina del registro, chiama la _showSetOfPaginatorPages per 
// 			mostrare il set di pagine del paginatore e chiama la _setPaginatorCurrentPage 
// 			per settare la pagina corrente nel paginatore
// - _displayFirstSectionalPage: 
// 			Mostra la prima pagina di un sezionale di un registro iva
// - _showSetOfPaginatorPages:
// 			Calcola e mostra il giusto set di pagine del paginatore
// - _appendContentToNode: 
// 			Applica l'append di jquery dati l'id di un nodo e html 
// 			(per documentazione aggiuntiva leggere jquery.append())
// - _showServerWorkStatusChangingBlockUIMessage:
// 			Mostra il messaggio che rappresenta il work status del server in blockui 
// - _changeBlockUIMessage: 
//			Cambia il messaggio al div dal quale block ui prende il messaggio
// --------------------------------------------------

// ==================================================
// @SETTERS 
// ==================================================
// _setPaginatorMonthsAlwaysVisible: _P.bPaginatorMonthsAlwaysVisible -> this.bPaginatorMonthsAlwaysVisible
// --------------------------------------------------

// ==================================================
// @GETTERS 
// ==================================================
// Void
// --------------------------------------------------

DomHandlerClass = function(_P)
{
  this.ERR = _P.oErrorHandler || new ErrorHandler({sCallerClassName: 'DomHandlerClass',
																									 sAdministratorEmail: 'a.rivetti@clustin.com',
																									 bSendNotificationToAdminOnError: true,
																									 sLogOnServerURL: null,
																									 bLogOnServerOnError: false});
																									 
	this.DEBUG = new DebugHandlerClass({sCallerClassName: 'DomHandlerClass',bIsDebugMode: _P.bIsDebugMode});
	this.LOG = this.DEBUG._logInConsole;
	
  this.bPaginatorMonthsAlwaysVisible = false;
	
	this.oPageTemplateElementConfig = {
																			sHeaderNodeId: null,
																			sBodyNodeId: null
																		}
	this.oPagerTemplateElementConfig = {
																			sPageNodeId: null,
																			sGroupByMonthNodeId: null,
																			sCurrentPageStyleClassId: null,
																			sNotCurrentPageStyleClassId: null
																		 }
	
	if (typeof(_P.oSuper) != 'undefined')
	{
		this.SUPER = _P.oSuper;
	}
	else
	{
		this.ERR._throwMissingMandatoryClassParameterError({sMethod: 'DomHandlerClass Constructor', sAdditionalErrorInformation: '_P.oSuper'});
	}
  
	if (typeof(_P.sClassInitializerInstanceId) != 'undefined')
	{
		this.sClassInitializerInstanceId = _P.sClassInitializerInstanceId;
	}
	else
	{
		this.ERR._throwMissingMandatoryClassParameterError({sMethod: 'DomHandlerClass Constructor', sAdditionalErrorInformation: '_P.sClassInitializerInstanceId'});
	}	
	
	this.oClassHandler = this.SUPER[this.sClassInitializerInstanceId].oMapOfClassesAliases; 
	
  if (typeof(_P.oPageTemplateElementConfig) == 'undefined')
  {
		this.ERR._throwMissingMandatoryClassParameterError({sMethod: 'DomHandlerClass Constructor', sAdditionalErrorInformation: '_P.oPageTemplateElementConfig'});
  }
	
  if (typeof(_P.oPagerTemplateElementConfig) == 'undefined')
  {
		this.ERR._throwMissingMandatoryClassParameterError({sMethod: 'DomHandlerClass Constructor', sAdditionalErrorInformation: '_P.oPagerTemplateElementConfig'});
  }
	
	this.oPageTemplateElementConfig = {
																			sHeaderNodeId: _P.oPageTemplateElementConfig.sHeaderNodeId||'page_header_',
																			sBodyNodeId: _P.oPageTemplateElementConfig.sBodyNodeId||'transactions_container_'
																		};
	this.oPagerTemplateElementConfig = {
																			sPageNodeId: _P.oPagerTemplateElementConfig.sPageNodeId||'paginator_page_',
																			sGroupByMonthNodeId: _P.oPagerTemplateElementConfig.sGroupByMonthNodeId||'paginator_regMonths_',
																			sCurrentPageStyleClassId: _P.oPagerTemplateElementConfig.sCurrentPageStyleClassId||'notCurrentPage',
																			sNotCurrentPageStyleClassId: _P.oPagerTemplateElementConfig.sNotCurrentPageStyleClassId||'currentPage'
																		 };
	
  if (typeof(_P.bPaginatorMonthsAlwaysVisible) != 'undefined')
  {
	  this._setPaginatorMonthsAlwaysVisible({bPaginatorMonthsAlwaysVisible: _P.bPaginatorMonthsAlwaysVisible})
  }
	else
	{
		this.ERR._throwMissingMandatoryClassParameterError({sMethod: 'DomHandlerClass Constructor', sAdditionalErrorInformation: '_P.bPaginatorMonthsAlwaysVisible'});
	}

}

clu.cla.FW.classhelper.extend({oClassConstructor_Base: clu.cla.FW.Object,
                               oClassConstructor_Extend: DomHandlerClass});

// --------------------------------------------------  
// INIT DELLA CLASSE
// -------------------------------------------------- 
DomHandlerClass.prototype._init = function(_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_init','Begin');
	
	// ***************************** CLASSES ALIAS *********************************
	this.PAGES = this.SUPER[this.oClassHandler['ReportPagesHandlerClass']];
	this.LANG = this.SUPER[this.oClassHandler['UICulturesHandler']];
	this.EVNT = this.SUPER[this.oClassHandler['EventHandlerClass']];
	this.GCONF = this.SUPER[this.oClassHandler['GeneralConfigClass']];
	this.PERIOD = this.SUPER[this.oClassHandler['ProcessingPeriodClass']];
	// *******************************************************************************
	
	
	
	this.DEBUG._logInConsole('_init','End');
}

// --------------------------------------------------  
// Visualizza il registro e il paginatore chiamando la 
// _SettingTimeouts_displayRegisterAndPaginator pagina per pagina
// --------------------------------------------------  
DomHandlerClass.prototype._displayRegisterAndPaginator = function(_P)
{
	var _L = {};
	this.EVNT._fireEvent({sCustomEvent: 'displayregisterstart'}); // tell lister that merge is ended 
	
	this.saPaginatorHtmlPages = [];
	this.sPaginatorHtmlOutput = '';
	
	for (_L.iCountPages = 0; _L.iCountPages < this.PAGES.oaPages.length; _L.iCountPages++ ) 
	{
		this._SettingTimeouts_displayRegisterAndPaginator({nPageIndex: _L.iCountPages});
	}
}
// --------------------------------------------------  

// --------------------------------------------------  
// Inserisce nei nodi container di registro e paginatore
// il registro e paginatore completi eseguendo pagina per 
// pagina la funzione tramite set timeout per rendere libero il DOM
// --------------------------------------------------  
DomHandlerClass.prototype._SettingTimeouts_displayRegisterAndPaginator = function(_P)
{
	var _L = {};

	setTimeout(function(){ 
													_L.oCurrentPage = this.PAGES.oaPages[_P.nPageIndex]
													
													this.saPaginatorHtmlPages[_P.nPageIndex] = _L.oCurrentPage.sPaginatorHtml;
													
													//this.sPaginatorHtmlOutput += _L.oCurrentPage.sPaginatorHtml;	
													
													this._changeBlockUIMessage({sMessage: this.LANG._getCommonLabel({sLabelKey: 'blockUI.DomHandlerClass.inserting_page'}) + ' ' + _P.nPageIndex + '/' + (this.PAGES.oaPages.length) + ' ' + this.LANG._getCommonLabel({sLabelKey: 'blockUI.DomHandlerClass.into_register_browser'})});
													
													if (_P.nPageIndex == 0)
													{
														$('#' + this.GCONF.sRegisterContainerNodeId).append($('<content/>', {
																																																	id: 'registerContentNode'
																																																 }))
																																																						
														/*$('#' + this.GCONF.sPaginatorContainerNodeId).append($('<content/>', {
																id: 'registerPagerContentNode'
														}))*/ // TODO_AR: Rimosso, il paginatore ha problemi ad essere "append" pezzettino per pezzettino
																																																						
														$('#registerContentNode').append(_L.oCurrentPage.sPageHtml);
														//$('#registerPagerContentNode').append(_L.oCurrentPage.sPaginatorHtml); TODO_AR: Rimosso, il paginatore ha problemi ad essere "append" pezzettino per pezzettino
														
													}
													
													$('#registerContentNode').append(_L.oCurrentPage.sPageHtml);
													
													// $('#registerPagerContentNode').append(_L.oCurrentPage.sPaginatorHtml); 
													// TODO_AR: Rimosso, il paginatore ha problemi ad essere "append" pezzettino per pezzettino
													
													if (_P.nPageIndex == (this.PAGES.oaPages.length-1))
													{
														// if this is the last page to process
														//this._displayRegister(); // display register [deprecated]
														this._displayPaginator(); // TODO_AR: Ripristinato, il paginatore ha problemi ad essere "append" pezzettino per pezzettino
														
														this._displayPage({nPageNumber: 1});
														this.EVNT._fireEvent({sCustomEvent: 'displayregisterstop'}); // tell lister that merge is ended 
														
														this.PERIOD._hideShowButtonsDependingOnYear();
													}
											}.bind(this), 0);
	
	
}
// --------------------------------------------------  

// --------------------------------------------------  
// Vusualizza il paginatore [TODO_AR: TO DEPRECATE]
// --------------------------------------------------  
DomHandlerClass.prototype._displayPaginator = function()
{
	this.DEBUG._logInConsole('_displayPaginator','Begin');
	this.sPaginatorHtmlOutput = this.saPaginatorHtmlPages.join('');
	$('#' + this.GCONF.sPaginatorContainerNodeId).html('<content>' + this.sPaginatorHtmlOutput + '</content>');

}
// --------------------------------------------------

// --------------------------------------------------  
// WRAPPA _elementExist e serve per controllare che il nodo indicato
// in configurazione per la visualizzazione del registro esista
// --------------------------------------------------  
DomHandlerClass.prototype._checkIfOutputContainerElementExist = function(_P)
{
	return this._elementExist({sElementId: _P.sRegisterContainerNodeId});
}
// --------------------------------------------------

// --------------------------------------------------  
// WRAPPA _elementExist e serve per controllare che il nodo indicato
// in configurazione per la visualizzazione del paginatore esista
// --------------------------------------------------  
DomHandlerClass.prototype._checkIfPaginatorContainerElementExist = function(_P)
{
	return this._elementExist({sElementId: _P.sPaginatorContainerNodeId});
}
// --------------------------------------------------  


// --------------------------------------------------  
// Mostra la porzione di html che rappresenta una pagina del paginatore registro
// --------------------------------------------------  
DomHandlerClass.prototype._setPaginatorCurrentPage = function(_P)
{
		// TODO_AR: capire come configurare questo, non e' bello che sia hardcodato nella classe
		this.DEBUG._logInConsole('_setPaginatorCurrentPage','SHOWING paginator page: ' + this.oPagerTemplateElementConfig.sPageNodeId + '' + _P.sCurrentRegister + '_' + _P.nPageNumber);
		
		$('#' + this.oPagerTemplateElementConfig.sPageNodeId + '' + _P.sCurrentRegister + "_" + _P.nPageNumber).removeClass(this.oPagerTemplateElementConfig.sNotCurrentPageStyleClassId).addClass(this.oPagerTemplateElementConfig.sCurrentPageStyleClassId);
}
// --------------------------------------------------


// --------------------------------------------------  
// Nasconde tutte le pagine del registro
// --------------------------------------------------  
DomHandlerClass.prototype._hideAllPages = function(_P)
{
	this.DEBUG._logInConsole('_hideAllPages','Begin')
	var _L = {};
	
		$('[id*=' + this.oPageTemplateElementConfig.sBodyNodeId + ']').hide();
		this._setAllPaginatorPagesAsNotCurrent();
		
}
// --------------------------------------------------  

// --------------------------------------------------  
// Applica lo stile 'notCurrentPage' e quindi nasconde tutte le pagine del registro
// --------------------------------------------------  
DomHandlerClass.prototype._setAllPaginatorPagesAsNotCurrent = function(_P)
{
	this.DEBUG._logInConsole('_setAllPaginatorPagesAsNotCurrent','Begin')
	var _L = {};
	
	$('[id*=' + this.oPagerTemplateElementConfig.sPageNodeId + ']').removeClass(this.oPagerTemplateElementConfig.sCurrentPageStyleClassId).addClass(this.oPagerTemplateElementConfig.sNotCurrentPageStyleClassId);
		
		
}
// --------------------------------------------------   

// --------------------------------------------------  
// Mostra la porzione di html che rappresenta una pagina del registro
// --------------------------------------------------  
DomHandlerClass.prototype._showPage = function(_P)
{
		// TODO_AR: capire come configurare questo, non e' bello che sia hardcodato nella classe
		this.DEBUG._logInConsole('_showPage','SHOWING page: ' + this.oPageTemplateElementConfig.sBodyNodeId + _P.nPageNumber)
		$('#' + this.oPageTemplateElementConfig.sBodyNodeId + '' + _P.nPageNumber).show();
		
}
// --------------------------------------------------


// --------------------------------------------------  
// Controlla tramite jquery ($('#' + _P.sElementId).length > 0) se esiste o no un elemento nel dom
// --------------------------------------------------  
DomHandlerClass.prototype._elementExist = function(_P)
{
	if ($('#' + _P.sElementId).length > 0)
	{
			return true;
	}
	else
	{
		return false;
	}
}
// --------------------------------------------------

// --------------------------------------------------  
// Svuota i nodi contenitori di registro e paginatore
// --------------------------------------------------  
DomHandlerClass.prototype._clearRegisterHTMLOutput = function(_P)
{
	this.DEBUG._logInConsole('_clearRegisterHTMLOutput','begin');
		
	$('#' + this.GCONF.sRegisterContainerNodeId).empty();
	$('#' + this.GCONF.sPaginatorContainerNodeId).empty();
	
	this.DEBUG._logInConsole('GeneralLedgerClass.clearRegisterHTMLOutput','Register cleared')

}
// --------------------------------------------------


// --------------------------------------------------  
// Modifica il contenuto di un nodo della pagina
// --------------------------------------------------  
DomHandlerClass.prototype._changeMessageBoard = function(_P) 
{
	var _L = {};
	this.DEBUG._logInConsole('_changeMessageBoard','Begin')
	
	if (typeof (_P.sNodeId) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_changeMessageBoard', sAdditionalErrorInformation: '_P.sNodeId'});
	}
	
	if (typeof (_P.sHtml) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_changeMessageBoard', sAdditionalErrorInformation: '_P.sHtml'});
	}
	
	if ($('#' + _P.sNodeId).length > 0)
	{
		$('#' + _P.sNodeId).html(_P.sHtml);
	}
}
// --------------------------------------------------

// --------------------------------------------------
// Mostra la prima pagina di un sotto registro del registro chiamando la _displayPage, 
// rende invisibili tutte le pagine del paginatore e, se richiesto 
// (this.bPaginatorMonthsAlwaysVisible TRUE/FALSE), nasconde i MESI Visualizzati come filtri nel paginatore
// --------------------------------------------------  
DomHandlerClass.prototype._setPaginatorMonthsAlwaysVisible = function(_P)
{
	var _L = {};
  
  this.bPaginatorMonthsAlwaysVisible = _P.bPaginatorMonthsAlwaysVisible;
  
}

// --------------------------------------------------  
// Mostra una pagina del registro, chiama la _showSetOfPaginatorPages per 
// mostrare il set di pagine del paginatore e chiama la _setPaginatorCurrentPage 
// per settare la pagina corrente nel paginatore
// --------------------------------------------------  
DomHandlerClass.prototype._displayPage = function(_P)
{
	this.DEBUG._logInConsole('_displayPage','page change request: _P.nPageNumber: ' + _P.nPageNumber)
	
	var _L = {};
	
	if (typeof(_P.nPageNumber) != 'undefined')
	{
		this.EVNT._fireEvent({sCustomEvent: 'beginrenderDOMtemplates'}); 
		this._hideAllPages();
		
		this._changeBlockUIMessage({sMessage: this.LANG._getCommonLabel({sLabelKey: 'blockUI.DomHandlerClass.rendering_page'}) + ' ' + _P.nPageNumber});
		
		this._showPage({nPageNumber: parseInt(_P.nPageNumber)});
		this.PAGES.nCurrentDisplayedPage = parseInt(_P.nPageNumber);
		
		_L.oPaginatorPagesRangeToShow = this.PAGES._getSetOfPaginatorPagesToShow();
		
		this._changeBlockUIMessage({sMessage: this.LANG._getCommonLabel({sLabelKey: 'blockUI.DomHandlerClass.rendering_paginator_pages_from'}) + ' ' + _L.oPaginatorPagesRangeToShow.nStartIndex + ' ' + this.LANG._getCommonLabel({sLabelKey: 'blockUI.DomHandlerClass.to'}) + ' ' + _L.oPaginatorPagesRangeToShow.nEndIndex});
		
		this._showSetOfPaginatorPages({oPaginatorPagesRangeToShow: _L.oPaginatorPagesRangeToShow});
		
		_L.sCurrentRegister = _L.oPaginatorPagesRangeToShow.sCurrentRegister;
		
		this._setPaginatorCurrentPage({nPageNumber: _P.nPageNumber, 
																	 sCurrentRegister: _L.sCurrentRegister});
		
		for (_L.iCountPageTransactions = 0; _L.iCountPageTransactions < this.PAGES.oaPages[parseInt(_P.nPageNumber)-1].oaPageTransactions.length; _L.iCountPageTransactions++)
		{
			_L.sMainColumnsRowWeigth = this.PAGES.oaPages[parseInt(_P.nPageNumber)-1].oaPageTransactions[_L.iCountPageTransactions].sMainColumnsRowWeigth;
			_L.sLineNumber = this.PAGES.oaPages[parseInt(_P.nPageNumber)-1].oaPageTransactions[_L.iCountPageTransactions].sLineNumber;
			_L.nIdTransazione = this.PAGES.oaPages[parseInt(_P.nPageNumber)-1].oaPageTransactions[_L.iCountPageTransactions].nIdTransazione;
			
			this.DEBUG._logInConsole('_displayPage', _L.nIdTransazione + '_' + _L.sLineNumber + '_' + _L.iCountPageTransactions + ') _L.sMainColumnsRowWeigth: ' + _L.sMainColumnsRowWeigth)
		}
																 
		this.EVNT._fireEvent({sCustomEvent: 'endrenderDOMtemplates'});
	}
	else
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_displayPage', sAdditionalErrorInformation: '_P.nPageNumber: ' + _P.nPageNumber});
	}
}
// --------------------------------------------------

// --------------------------------------------------  
// Mostra la prima pagina di un sezionale di un registro iva
// --------------------------------------------------  
DomHandlerClass.prototype._displayFirstSectionalPage = function(_P)
{
	this.DEBUG._logInConsole('_displayFirstSectionalPage','Begin, showing months and pages')
	
	if (!this.bPaginatorMonthsAlwaysVisible)
	{
			$("[id*=paginator_regMonths_]").hide();
	}
	$('[id*=' + this.oPagerTemplateElementConfig.sPageNodeId + ']').hide();
	
	if (!this.bPaginatorMonthsAlwaysVisible)
	{
    	$("[id*=" + this.oPagerTemplateElementConfig.sGroupByMonthNodeId  + _P.sRegistryType + "_" + _P.sSectionalType + "]").show();
	}
	$('[id*=' + this.oPagerTemplateElementConfig.sPageNodeId + '' + _P.sRegistryType + "]").show();
	
	this._displayPage({nPageNumber: _P.nPageNumber});

}
// -------------------------------------------------- 

// --------------------------------------------------
// Mostra la prima pagina di un sotto registro del registro chiamando la _displayPage, 
// rende invisibili tutte le pagine del paginatore e, se richiesto 
// (this.bPaginatorMonthsAlwaysVisible TRUE/FALSE), nasconde i MESI Visualizzati come filtri nel paginatore
// --------------------------------------------------  
DomHandlerClass.prototype._displayFirstRegisterPage = function(_P)
{
	var _L = {};

	if (typeof (_P.sRegistryType) != 'undefined')
	{
		
		_L.nRegisterFirstPageIndex = this.PAGES.oRegistersAdditionalData[_P.sRegistryType].nFirstPageIndex;
		
		if (!this.bPaginatorMonthsAlwaysVisible)
		{
			$("[id*=" + this.oPagerTemplateElementConfig.sGroupByMonthNodeId + "]").hide();
		}
		$('[id*=' + this.oPagerTemplateElementConfig.sPageNodeId + ']').hide();

		this._displayPage({nPageNumber: _L.nRegisterFirstPageIndex})
	}
	else
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_displayFirstRegisterPage', sAdditionalErrorInformation: '_P.sRegistryType'});
	}

}
// -------------------------------------------------- 

// --------------------------------------------------
// Calcola e mostra il giusto set di pagine del paginatore
// --------------------------------------------------  
DomHandlerClass.prototype._showSetOfPaginatorPages = function(_P)
{
	var _L = {};
	
	$('[id*=' + this.oPagerTemplateElementConfig.sPageNodeId + ']').hide();
	
	for (_L.iCountSetOfPagesToShow = _P.oPaginatorPagesRangeToShow.nStartIndex; _L.iCountSetOfPagesToShow <= _P.oPaginatorPagesRangeToShow.nEndIndex; _L.iCountSetOfPagesToShow++)
	{
		$('#' + this.oPagerTemplateElementConfig.sPageNodeId + '' + _P.oPaginatorPagesRangeToShow.sCurrentRegister + "_" + _L.iCountSetOfPagesToShow).show();
	}

}
// --------------------------------------------------  

// --------------------------------------------------
// Applica l'append di jquery dati l'id di un nodo e html 
// (per documentazione aggiuntiva leggere jquery.append())
// --------------------------------------------------  
DomHandlerClass.prototype._appendContentToNode = function(_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_appendContentToNode', 'Begin');
	
	this.DEBUG._logInConsole('_appendContentToNode', '$(#_P.sNodeId).length: ' + $('#' + _P.sNodeId).length);
	
	if ($('#' + _P.sNodeId).length > 0)
	{
		this.DEBUG._logInConsole('_appendContentToNode', 'try to append in ' + _P.sNodeId + ' element content ');
		
		$('#' + _P.sNodeId).append(_P.oContent);
	}

}
// --------------------------------------------------  

// --------------------------------------------------
// Cambia il testo contenuto in un nodo
// --------------------------------------------------  
DomHandlerClass.prototype._changeElementText = function(_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_appendContentToNode', 'Begin');
	
	if (typeof(_P.sNodeId) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_changeElementText', sAdditionalErrorInformation: '_P.sNodeId'});
	}
	
	if (typeof(_P.sText) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_changeElementText', sAdditionalErrorInformation: '_P.sText'});
	}
	
	if ($('#' + _P.sNodeId).length > 0)
	{
		this.DEBUG._logInConsole('_appendContentToNode', 'try to append in ' + _P.sNodeId + ' element content ');
		
		$('#' + _P.sNodeId).text(_P.sText);
	}

}
// --------------------------------------------------  

// --------------------------------------------------
// Applica il fade ad un elemento del DOM
// --------------------------------------------------  
DomHandlerClass.prototype._fadeImageTo = function(_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_appendContentToNode', 'Begin');
	
	if (typeof(_P.sImageId) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_fadeImageTo', sAdditionalErrorInformation: '_P.sImageId'});
	}
	
	if (typeof(_P.nFadeQty) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_fadeImageTo', sAdditionalErrorInformation: '_P.nFadeQty'});
	}
	
	if ($('#' + _P.sImageId).length > 0)
	{
		$('#' + _P.sImageId).fadeTo( "fast", _P.nFadeQty)
	}

}
// --------------------------------------------------  

// --------------------------------------------------
// Mostra il messaggio che rappresenta il work status del server in blockui 
// --------------------------------------------------
DomHandlerClass.prototype._showServerWorkStatusChangingBlockUIMessage = function(_P)
{
	var _L = {};
	
	if (typeof(_P.sStatusKey) != 'undefined' && _P.sStatusKey != null)
	{
		_L.sConditionalAdditionalInformations = _P.sAdditionalInformation||'';
		
		this._changeBlockUIMessage({sMessage: this.LANG._getCommonLabel({sLabelKey: 'blockUI.DomHandlerClass.server'}) 
																					+ ' ' + this.LANG._getCommonLabel({sLabelKey: _P.sStatusKey}) 
																					+ ' ' + _L.sConditionalAdditionalInformations
															 });
	}
	
}
// --------------------------------------------------  

// --------------------------------------------------
// Cambia il messaggio al div dal quale block ui prende il messaggio
// --------------------------------------------------
DomHandlerClass.prototype._preloadImages = function(_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_preloadImages', 'Begin');
	
	if (typeof(_P.saImagesUrls) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_preloadImages', sAdditionalErrorInformation: '_P.saImagesUrls'});
	}
	
	$(_P.saImagesUrls).each(function(){
		$('<img/>')[0].src = this;
	});
	
}

// --------------------------------------------------
// Cambia il messaggio al div dal quale block ui prende il messaggio
// --------------------------------------------------
DomHandlerClass.prototype._changeBlockUIMessage = function(_P)
{
	var _L = {};
	_L.sDefaultMessage = this.LANG._getCommonLabel({sLabelKey: 'blockUI.DomHandlerClass.generic_loading'});
	
	if (typeof(_P.sMessage) != 'undefined')
	{
		_L.sMessage = _P.sMessage;
		
	}
	else
	{
		_L.sMessage = _L.sDefaultMessage;
	}
	
	if (this.GCONF.bUseBlockUIScreenLocker != null)
	{
		if ($(".blockMsg").length > 0)
		{
			$(".blockMsg").css({"font-family":"Arial", "font-size":"14px"});
			$(".blockMsg").html('<div style="font-size: 14px; font-family: Arial;">' + _L.sMessage + '<BR /><img src="script=GetFileProxyURL&fileId=Resources/ajax_loader_BAR.gif" /></div>');
		}
	}
}
// --------------------------------------------------  