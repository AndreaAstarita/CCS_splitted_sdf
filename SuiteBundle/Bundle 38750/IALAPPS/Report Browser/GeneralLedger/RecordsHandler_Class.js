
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
//	- ProcessingPeriodClass
//	- ProcessingSubsidiaryClass 
//	- ReportPagesHandlerClass 
//	- GeneralConfigClass 
//	- DomHandlerClass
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

RecordsHandlerClass = function(_P)
{
	this.ERR = _P.oErrorHandler || new ErrorHandler({sCallerClassName: 'RecordsHandlerClass',
																									 sAdministratorEmail: 'a.rivetti@clustin.com',
																									 bSendNotificationToAdminOnError: true,
																									 sLogOnServerURL: null,
																									 bLogOnServerOnError: false});
																									 
	this.DEBUG = new DebugHandlerClass({sCallerClassName: 'RecordsHandlerClass',bIsDebugMode: _P.bIsDebugMode});
	this.LOG = this.DEBUG._logInConsole;
	
	if (typeof(_P.oSuper) != 'undefined')
	{
		this.SUPER = _P.oSuper;
	}
	else
	{
		this.ERR._throwMissingMandatoryClassParameterError({sMethod: 'RecordsHandlerClass Constructor', sAdditionalErrorInformation: '_P.oSuper'});
	}
	
	if (typeof(_P.sClassInitializerInstanceId) != 'undefined')
	{
		this.sClassInitializerInstanceId = _P.sClassInitializerInstanceId;
	}
	else
	{
		this.ERR._throwMissingMandatoryClassParameterError({sMethod: 'RecordsHandlerClass Constructor', sAdditionalErrorInformation: '_P.sClassInitializerInstanceId'});
	}	
	
	this.oClassHandler = this.SUPER[this.sClassInitializerInstanceId].oMapOfClassesAliases;
	
	this.nIdRecord = 0;
	this.sIdMessageBoardPDFVersion = 'PDFVersionFilesMessageBoard'
}

clu.cla.FW.classhelper.extend({oClassConstructor_Base: clu.cla.FW.Object,
                               oClassConstructor_Extend: RecordsHandlerClass});

// --------------------------------------------------  
// INIT DELLA CLASSE
// -------------------------------------------------- 
RecordsHandlerClass.prototype._init = function(_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_init','Begin');
	
	// ***************************** CLASSES ALIAS *********************************
	this.PAGES = this.SUPER[this.oClassHandler['ReportPagesHandlerClass']];
	this.LANG = this.SUPER[this.oClassHandler['UICulturesHandler']];
	this.DOM = this.SUPER[this.oClassHandler['DomHandlerClass']];
	this.GCONF = this.SUPER[this.oClassHandler['GeneralConfigClass']];
	this.PERIOD = this.SUPER[this.oClassHandler['ProcessingPeriodClass']];
	this.SUBS = this.SUPER[this.oClassHandler['ProcessingSubsidiaryClass']];
	this.SRVSTAT = this.SUPER[this.oClassHandler['ServerStatusHandlerClass']];
	this.EVNT = this.SUPER[this.oClassHandler['EventHandlerClass']];
	this.SMONTH = this.SUPER[this.oClassHandler['ProcessingStartMonthClass']];
	this.EMONTH = this.SUPER[this.oClassHandler['ProcessingEndMonthClass']];
	// *******************************************************************************
	
	this.DEBUG._logInConsole('_init','End');
}

// --------------------------------------------------  
// SALVA LA TESTATA DEL REGISTRO SU SERVER
// --------------------------------------------------  
RecordsHandlerClass.prototype._saveRegisterHeader = function(_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_saveRegisterHeader','begin');
	
	_L.oGeneralLedger = {};
	_L.oGeneralLedger.nYear = this.PERIOD.nYear;
	_L.oGeneralLedger.nIdSubsidiary = this.SUBS.nIdSubsidiary;
	_L.oGeneralLedger.nTotalPages = this.PAGES.oaPages.length;
	_L.oGeneralLedger.sRegisterType = _P.sRegisterType;
	_L.oGeneralLedger.sStartMonth = this.SMONTH.nStartMonth;
	_L.oGeneralLedger.sEndMonth = this.EMONTH.nEndMonth;

	this.DEBUG._logInConsole('_saveRegisterHeader','Got _L.oGeneralLedger, ready to send at this url: ' + this.GCONF.oFetchUrls['saveGeneralLedgerHeader']);
	
	return $.ajax({
				type: "POST",
				url: this.GCONF.oFetchUrls['saveGeneralLedgerHeader'],
				data: JSON.stringify(_L.oGeneralLedger),
				contentType: "application/json; charset=utf-8",
				dataType: 'json',
				beforeSend: function(msg){
																		this.DOM._changeBlockUIMessage({sMessage: this.LANG._getCommonLabel({sLabelKey: 'blockUI.RecordsHandlerClass.saving_register_container'})})
																	}.bind(this)
			}).then(
						function(oaXHR_saveRegisterHeader) 
						{
							this.DEBUG._logInConsole('_saveRegisterHeader','save results oaXHR_saveRegisterHeader');
							this.DOM._changeBlockUIMessage({sMessage: this.LANG._getCommonLabel({sLabelKey: 'blockUI.RecordsHandlerClass.going_to_save'}) +' ' + (this.PAGES.oaPages.length) + ' ' + this.LANG._getCommonLabel({sLabelKey: 'blockUI.RecordsHandlerClass.pages'})});
							this._headerSaveDoneOk(oaXHR_saveRegisterHeader);
						}.bind(this),
						function(oaXHR_saveRegisterHeader) 
						{
							this.ERR._throwSaveOnServerError({sMethod: '_saveRegisterHeader', oDump: oaXHR_saveRegisterHeader});
						}.bind(this)
					)
}
// --------------------------------------------------  

// --------------------------------------------------  
// SCRIVE AD UTENTE CHE IL SALVATAGGIO E' ANDATO A BUON FINE
// --------------------------------------------------  
RecordsHandlerClass.prototype._headerSaveDoneOk = function(_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_headerSaveDoneOk','begin: ' + _P.nIdGeneralLedgerHeader);
	
	if (typeof(_P.nIdGeneralLedgerHeader) == 'undefined')
	{
		this.ERR._throwSaveOnServerError({sMethod: '_headerSaveDoneOk', sAdditionalErrorInformation: ' _P.nIdGeneralLedgerHeader is undefined, probably something strange happened on server'});
	}
	else
	{
		this.nIdRecord = _P.nIdGeneralLedgerHeader;
	
	}
	this.nSavedPages = 0;
	this._saveRegisterPages({sRegisterType: _P.sRegisterType});
	
}
// --------------------------------------------------  

// --------------------------------------------------  
// SCRIVE AD UTENTE CHE IL SALVATAGGIO E' ANDATO A BUON FINE
// --------------------------------------------------  
RecordsHandlerClass.prototype._requestPrintOfDefinitiveVersion = function(_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_requestPrintOfDefinitiveVersion','begin');
	
	this.EVNT._fireEvent({sCustomEvent: 'requestprint_start'}); 
	
	if (this.nIdRecord > 0) 
	{
		_L.oGeneralLedger = {};
		_L.oGeneralLedger.nIdRecord = this.nIdRecord;
		
		return $.ajax({
					type: "POST",
					url: this.GCONF.oFetchUrls['requestGLPrint'],
					data: JSON.stringify(_L.oGeneralLedger),
					contentType: "application/json; charset=utf-8",
					dataType: 'json'
				}).then(
							function(oaXHR_requestPrintOfDefinitiveVersion) 
							{
								this.DEBUG._logInConsole('_requestPrintOfDefinitiveVersion','save results oaXHR_requestPrintOfDefinitiveVersion');
								if (oaXHR_requestPrintOfDefinitiveVersion.bIsSuccess)
								{
									this._printRequestDoneOk(oaXHR_requestPrintOfDefinitiveVersion);
								}
								else
								{
									this.SRVSTAT._setServerPDFCreationPollPolicy({bPollPdfCreationStatus: false});
									this.ERR._throwSaveOnServerError({sMethod: '_requestPrintOfDefinitiveVersion', oAdditionalData: ' _requestPrintOfDefinitiveVersion' ,oDump: oaXHR_requestPrintOfDefinitiveVersion});
								}
								
							}.bind(this),
							function(oaXHR_saveRegisterSetOfPages) 
							{
								this.SRVSTAT._setServerPDFCreationPollPolicy({bPollPdfCreationStatus: false});	
								this.ERR._throwSaveOnServerError({sMethod: '_requestPrintOfDefinitiveVersion', oAdditionalData: ' _requestPrintOfDefinitiveVersion' ,oDump: oaXHR_requestPrintOfDefinitiveVersion});
							}.bind(this)
						)
	}
	else
	{
		this.ERR._throwUnexpectedNotValuedClassMember({sMethod: '_requestPrintOfDefinitiveVersion', sAdditionalErrorInformation: 'this.nIdRecord not > 0 ' + this.nIdRecord});
	}
}

// --------------------------------------------------  
// SCRIVE AD UTENTE CHE IL SALVATAGGIO E' ANDATO A BUON FINE
// --------------------------------------------------  
RecordsHandlerClass.prototype._printRequestDoneOk = function(_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_printRequestDoneOk','begin');
	
	this.SRVSTAT._setServerPDFCreationPollPolicy({bPollPdfCreationStatus: true}); 
	this.SRVSTAT._getServerPDFCreationWorkStatus();
	
}
// --------------------------------------------------  

// --------------------------------------------------  
// SCRIVE AD UTENTE CHE IL SALVATAGGIO E' ANDATO A BUON FINE
// --------------------------------------------------  
RecordsHandlerClass.prototype._requestDefinitiveVersionPDFDoneOk = function(_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_requestDefinitiveVersionPDFDoneOk','begin');
	
	this.oMapCreatedPDFFiles = _P.oMapCreatedPDFFiles;
	
	this.EVNT._fireEvent({sCustomEvent: 'requestprint_end'});
	
	this.DEBUG._logInConsole('_requestDefinitiveVersionPDFDoneOk','this.oMapCreatedPDFFiles: ' + JSON.stringify(this.oMapCreatedPDFFiles));
	
	//TODO_AR: ADD mini templating util
	_L.sMsgHtml = '<table id="pdfPanel">'
	_L.sMsgHtml += '<tr>'
	_L.sMsgHtml += '<td nowrap align="right" colspan="3"><b>' + this.LANG._getCommonLabel({sLabelKey: 'messageBoards.RecordsHandlerClass.OficcialVatRegisterPDFFormat'}) + '</b></td>'
	_L.sMsgHtml += '</tr>'
	
	for (_L.sIdPdf in this.oMapCreatedPDFFiles)
	{
		_L.sMsgHtml += '<tr>'
		_L.sMsgHtml += '<td width="30px" align="left"><img src="script=GetFileProxyURL&fileId=Resources/pdfIcon.png" width="27" height="32" /></td><td nowrap align="left"><b><a target="_tab" href="' + this.oMapCreatedPDFFiles[_L.sIdPdf].sFileUrl + '">' + this.oMapCreatedPDFFiles[_L.sIdPdf].sPdfDocLabel + '</a></b></td><td align="right">' + Math.round(parseFloat(this.oMapCreatedPDFFiles[_L.sIdPdf].sSize) / 1024 *100 )/100 + ' Kb</td>'
		_L.sMsgHtml += '</tr>'
	}
	
	_L.sMsgHtml += '</table>'
	
	this.DOM._preloadImages({saImagesUrls: ['script=GetFileProxyURL&fileId=Resources/pdfIcon.png']});
	
	this.DOM._changeMessageBoard({sNodeId: this.sIdMessageBoardPDFVersion, sHtml: _L.sMsgHtml});
	/* $.colorbox({html: _L.sMsgHtml, 
							opacity: 0.6, 
							title: false,
							width: '100%',
							height: '100%'});*/
}
// --------------------------------------------------  

// --------------------------------------------------  
// SCRIVE AD UTENTE CHE IL SALVATAGGIO E' ANDATO A BUON FINE
// --------------------------------------------------  
RecordsHandlerClass.prototype._pageSaveDoneOk = function(_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_pageSaveDoneOk','begin');

	this.nSavedPages = this.nSavedPages + _P.nSavedPages;
	
	if (this.nSavedPages == this.PAGES.oaPages.length)
	{
		this._requestPrintOfDefinitiveVersion(); 
	}
	
	this.DOM._changeBlockUIMessage({sMessage: this.LANG._getCommonLabel({sLabelKey: 'blockUI.RecordsHandlerClass.save_of_page'}) +' ' + _P.nPageIndex + ' ' + this.LANG._getCommonLabel({sLabelKey: 'blockUI.RecordsHandlerClass.done_saved'}) + ' ' + this.nSavedPages + ' ' + this.LANG._getCommonLabel({sLabelKey: 'blockUI.RecordsHandlerClass.of'}) + ' ' + this.PAGES.oaPages.length + ' ' + this.LANG._getCommonLabel({sLabelKey: 'blockUI.RecordsHandlerClass.total'})});
}
// --------------------------------------------------    

// --------------------------------------------------  
// SALVA UNA PAGINA SU SERVER
// --------------------------------------------------  
RecordsHandlerClass.prototype._SettingTimeouts_saveRegisterPages = function(_P)
{
	var _L = {};

	setTimeout(function(){ this._saveRegisterSetOfPages({aaPagesChunk: _P.aaPagesChunk, sRegisterType: _P.sRegisterType}) }.bind(this), 0);
}
// -------------------------------------------------- 

// --------------------------------------------------  
// CREA n FUNZIONI ASINCRONE CON IL COMPITO DI SALVARE TUTTE LE PAGINE SU SERVER
// CHE RISPETTERANNO L'ORDINE DI SALVATAGGIO (ANCHE SE E' ININFLUENTE)
// --------------------------------------------------   
RecordsHandlerClass.prototype._saveRegisterPages = function(_P)
{
	var _L = {};
	
	_L.aaPagesChunks = []
	_L.nChunksize = 10;
	
	_L.oaFullSetOfPages = $.extend(true, [], this.PAGES.oaPages);
	// _L.oaFullSetOfPages = this.PAGES.oaPages;

	while (_L.oaFullSetOfPages.length > 0)
	{
    _L.aaPagesChunks.push(_L.oaFullSetOfPages.splice(0, _L.nChunksize));
	}
	
	for (_L.iCountPages = 0; _L.iCountPages < _L.aaPagesChunks.length; _L.iCountPages++ ) 
	{
		this._SettingTimeouts_saveRegisterPages({aaPagesChunk: _L.aaPagesChunks[_L.iCountPages],sRegisterType: _P.sRegisterType});
	}
}
// -------------------------------------------------- 

// --------------------------------------------------  
// SALVA IL REGISTRO SU SERVER
// --------------------------------------------------  
RecordsHandlerClass.prototype._saveRegisterSetOfPages = function(_P)
{
	this.DEBUG._logInConsole('_saveRegisterSetOfPages','begin');
	var _L = {};

	if (this.nIdRecord > 0) 
	{
		
		_L.oGeneralLedgerPage = {};
		_L.oGeneralLedgerPage.oaPages = [];
		
		for (_L.iCountPagesInChunk = 0; _L.iCountPagesInChunk < _P.aaPagesChunk.length; _L.iCountPagesInChunk++)
		{
			_L.oCurrentPage = _P.aaPagesChunk[_L.iCountPagesInChunk];
			
			_L.oCurrentGLPage = {};
			_L.oCurrentGLPage.oSerializedObject = _L.oCurrentPage;
			
			_L.oCurrentGLPage.nIdRecord = this.nIdRecord;
			if(_P.sRegisterType == 'CLU_OFFICIAL')
			{
				_L.oCurrentGLPage.oSerializedObject.sRegisterMainTitle = "LIBRO GIORNALE - VERSIONE DEFINITIVA";
				_L.oCurrentGLPage.oSerializedObject.sEncodedPageHtml = _L.oCurrentGLPage.oSerializedObject.sEncodedPageHtml.replace('LIBRO GIORNALE - VERSIONE PROVVISORIA','LIBRO GIORNALE - VERSIONE DEFINITIVA')
				_L.oCurrentGLPage.oSerializedObject.sPageHtml = _L.oCurrentGLPage.oSerializedObject.sPageHtml.replace('LIBRO GIORNALE - VERSIONE PROVVISORIA','LIBRO GIORNALE - VERSIONE DEFINITIVA')
			}
			else
			{
				_L.oCurrentGLPage.oSerializedObject.sRegisterMainTitle = "LIBRO GIORNALE - VERSIONE PROVVISORIA";
				_L.oCurrentGLPage.oSerializedObject.sEncodedPageHtml = _L.oCurrentGLPage.oSerializedObject.sEncodedPageHtml.replace('LIBRO GIORNALE - VERSIONE DEFINITIVA','LIBRO GIORNALE - VERSIONE PROVVISORIA')
				_L.oCurrentGLPage.oSerializedObject.sPageHtml = _L.oCurrentGLPage.oSerializedObject.sPageHtml.replace('LIBRO GIORNALE - VERSIONE DEFINITIVA','LIBRO GIORNALE - VERSIONE PROVVISORIA')
			}

			_L.oCurrentGLPage.sSubRegisterType = _L.oCurrentPage.sRegistryType;
			_L.oCurrentGLPage.sSectionalType = _L.oCurrentPage.sSectionalType_key;
			_L.oCurrentGLPage.sSubRegisterPageNumber = _L.oCurrentPage.nPageNumber;
			_L.oCurrentGLPage.sGeneralLedgerPageNumber = _L.oCurrentPage.nOverallIndex;
			_L.oCurrentGLPage.nMonth = _L.oCurrentPage.sMonthName;
			
			_L.oGeneralLedgerPage.oaPages.push(_L.oCurrentGLPage);
			
		}
		
		return $.ajax({
					type: "POST",
					url: this.GCONF.oFetchUrls['saveGeneralLedgerSetOfPages'],
					data: JSON.stringify(_L.oGeneralLedgerPage),
					contentType: "application/json; charset=utf-8",
					dataType: 'json'
				}).then(
							function(oaXHR_saveRegisterSetOfPages) 
							{
								this.DEBUG._logInConsole('_saveVatRegisterPage','save results oaXHR_saveRegisterSetOfPages');
								this._pageSaveDoneOk(oaXHR_saveRegisterSetOfPages);
							}.bind(this),
							function(oaXHR_saveRegisterSetOfPages) 
							{
								this.ERR._throwSaveOnServerError({sMethod: '_saveRegisterSetOfPages', oAdditionalData: ' _saveRegisterSetOfPages' ,oDump: oaXHR_saveRegisterSetOfPages});
							}.bind(this)
						)
	}
	else
	{
		this.ERR._throwUnexpectedNotValuedClassMember({sMethod: '_saveRegisterSetOfPages', sAdditionalErrorInformation: 'this.nIdRecord not > 0 ' + this.nIdRecord + ' or _P.nPageIndex is undefined: ' + _P.nPageIndex});
	}
}
// --------------------------------------------------  

// --------------------------------------------------  
// SALVA IL REGISTRO SU SERVER
// --------------------------------------------------  
RecordsHandlerClass.prototype._saveRegister = function(_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_saveRegister','begin');

	this._saveRegisterHeader({sRegisterType: 'CLU_OFFICIAL'});
}
// --------------------------------------------------  

// --------------------------------------------------  
// SALVA IL REGISTRO SU SERVER
// --------------------------------------------------  
RecordsHandlerClass.prototype._saveUnofficialRegister = function(_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_saveUnofficialRegister','begin');

	this._saveRegisterHeader({sRegisterType: 'CLU_UNOFFICIAL'});
}
// --------------------------------------------------  

// --------------------------------------------------  
// CARICA I REGISTRI DA SERVER TODO_AR: implementare
// --------------------------------------------------  
RecordsHandlerClass.prototype.loadRegisters = function(_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_saveRegister','begin');

	this._loadRegistersHeaders();
}
// --------------------------------------------------

// --------------------------------------------------  
// 
// --------------------------------------------------  
RecordsHandlerClass.prototype._requestDefinitiveVersionPDFs = function(_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_requestDefinitiveVersionPDFs','begin');
	
	if (this.nIdRecord > 0) 
	{
		_L.oGeneralLedger = {};
		_L.oGeneralLedger.nIdRecord = this.nIdRecord;
		
		return $.ajax({
					type: "POST",
					url: this.GCONF.oFetchUrls['GLOfficialDocuments'],
					data: JSON.stringify(_L.oGeneralLedger),
					contentType: "application/json; charset=utf-8",
					dataType: 'json',
					beforeSend: function(msg){
																			this.DOM._changeBlockUIMessage({sMessage: this.LANG._getCommonLabel({sLabelKey: 'blockUI.RecordsHandlerClass.Loading_PDF'})})
																	 }.bind(this)
				}).then(
							function(oaXHR_requestDefinitiveVersionPDFs) 
							{
								this.DEBUG._logInConsole('_requestDefinitiveVersionPDFs','save results oaXHR_requestDefinitiveVersionPDFs');
								if (oaXHR_requestDefinitiveVersionPDFs.bIsSuccess)
								{
									this._requestDefinitiveVersionPDFDoneOk(oaXHR_requestDefinitiveVersionPDFs);
								}
								else
								{
									this.ERR._throwSaveOnServerError({sMethod: '_requestDefinitiveVersionPDFs', oAdditionalData: ' _requestDefinitiveVersionPDFs' ,oDump: oaXHR_requestDefinitiveVersionPDFs});
								}
								
							}.bind(this),
							function(oaXHR_requestDefinitiveVersionPDFs) 
							{
								this.ERR._throwSaveOnServerError({sMethod: '_requestDefinitiveVersionPDFs', oAdditionalData: ' _requestDefinitiveVersionPDFs' ,oDump: oaXHR_requestDefinitiveVersionPDFs});
							}.bind(this)
						)
	}
	else
	{
		this.ERR._throwUnexpectedNotValuedClassMember({sMethod: '_requestDefinitiveVersionPDFs', sAdditionalErrorInformation: 'this.nIdRecord not > 0 ' + this.nIdRecord});
	}
}