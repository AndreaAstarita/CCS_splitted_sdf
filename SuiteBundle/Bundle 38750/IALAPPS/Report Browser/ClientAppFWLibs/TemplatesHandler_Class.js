
// TODO_AR: documentation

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
//	- ReportPagesHandlerClass
// 	- EventHandlerClass
// 	- GeneralConfigClass
// 	- DomHandlerClass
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

TemplatesHandlerClass = function(_P)
{
	this.ERR = _P.oErrorHandler || new ErrorHandler({sCallerClassName: 'TemplatesHandlerClass',
																									 sAdministratorEmail: 'a.rivetti@clustin.com',
																									 bSendNotificationToAdminOnError: true,
																									 sLogOnServerURL: null,
																									 bLogOnServerOnError: false});
																									 
	this.DEBUG = new DebugHandlerClass({sCallerClassName: 'TemplatesHandlerClass',bIsDebugMode: _P.bIsDebugMode});
	this.LOG = this.DEBUG._logInConsole;
	
	if (typeof(_P.oSuper) != 'undefined')
	{
		this.SUPER = _P.oSuper;
	}
	else
	{
		this.ERR._throwMissingMandatoryClassParameterError({sMethod: 'TemplatesHandlerClass Constructor', sAdditionalErrorInformation: '_P.oSuper'});
	}
	  
	if (typeof(_P.sClassInitializerInstanceId) != 'undefined')
	{
		this.sClassInitializerInstanceId = _P.sClassInitializerInstanceId;
	}
	else
	{
		this.ERR._throwMissingMandatoryClassParameterError({sMethod: 'TemplatesHandlerClass Constructor', sAdditionalErrorInformation: '_P.sClassInitializerInstanceId'});
	}	
	
	this.oClassHandler = this.SUPER[this.sClassInitializerInstanceId].oMapOfClassesAliases;
	
	this.oPageTemplates = null;
}

clu.cla.FW.classhelper.extend({oClassConstructor_Base: clu.cla.FW.Object,
                               oClassConstructor_Extend: TemplatesHandlerClass});
															 
// --------------------------------------------------  
// INIT DELLA CLASSE
// -------------------------------------------------- 
TemplatesHandlerClass.prototype._init = function(_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_init','Begin');
	
	// ***************************** CLASSES ALIAS *********************************
	this.PAGES = this.SUPER[this.oClassHandler['ReportPagesHandlerClass']];
	this.LANG = this.SUPER[this.oClassHandler['UICulturesHandler']];
	this.EVNT = this.SUPER[this.oClassHandler['EventHandlerClass']];
	this.DOM = this.SUPER[this.oClassHandler['DomHandlerClass']];
	this.GCONF = this.SUPER[this.oClassHandler['GeneralConfigClass']];
	
	// *******************************************************************************
	
	this.DEBUG._logInConsole('_init','End');
}
// --------------------------------------------------  
// SETTER PER IL MEMBRO oPageTemplates
// --------------------------------------------------  
TemplatesHandlerClass.prototype._setTemplatesUrls = function(_P)
{
	var _L = {};
	
	this.oPageTemplates = {};
	this.oPageTemplates[this.PAGES.oPageTypes.sDefaultPageTemplatePath] =  null;
	
	if(typeof(this.PAGES.oPageTypes.oaAdditionalOutputPageTypes) != 'undefined')
	{
		for (_L.iCountAdditionalOutputPageTypes = 0; _L.iCountAdditionalOutputPageTypes < this.PAGES.oPageTypes.oaAdditionalOutputPageTypes.length; _L.iCountAdditionalOutputPageTypes++)
		{
			this.oPageTemplates[this.PAGES.oPageTypes.oaAdditionalOutputPageTypes[_L.iCountAdditionalOutputPageTypes].sTemplatePath] = null;
		}
	}
	
	this.oPageTemplates[this.PAGES.oPager.sPaginatorTemplatePath] = null;
	
	for (_L.sUrl  in this.oPageTemplates)
	{
		this._fetchTemplatesContent({sCurrentTemplateUrl: _L.sUrl});
	}

}
// --------------------------------------------------  
// EFFETTUA MERGE DI TEMPLATES (Pagina e Paginatore) con i dati
// --------------------------------------------------  
TemplatesHandlerClass.prototype._mergeTemplateWithDataAndCreateHtmlRegister = function(_P)
{
	var _L = {};
	
	this.EVNT._fireEvent({sCustomEvent: 'mergestart'});
	
	// la funzione tmpl (standard di Resig per template merging) restituisce una nuova funzione
	// bindata al template da mergiare;
	// In questo modo, creo quindi le funzioni di merge alle quale bastera' poi passare volta per 
	// volta l'oggetto con i dati per ottenere il risultato mergiato
	this.oCompileMethods = {};
	
	_L.sPagerTemplateContent = this.oPageTemplates[this.PAGES.oPager.sPaginatorTemplatePath];
	_L.sDefaultPageTemplateContent = this.oPageTemplates[this.PAGES.oPageTypes.sDefaultPageTemplatePath];
	
	if(typeof(this.PAGES.oPageTypes.oaAdditionalOutputPageTypes) != 'undefined')
	{
		for (_L.iCountAdditionalOutputPageTypes = 0; _L.iCountAdditionalOutputPageTypes < this.PAGES.oPageTypes.oaAdditionalOutputPageTypes.length; _L.iCountAdditionalOutputPageTypes++)
		{
			_L.sAdditionalTemplateContent = this.oPageTemplates[this.PAGES.oPageTypes.oaAdditionalOutputPageTypes[_L.iCountAdditionalOutputPageTypes].sTemplatePath]
			_L.sAdditionalTemplateType = this.PAGES.oPageTypes.oaAdditionalOutputPageTypes[_L.iCountAdditionalOutputPageTypes].sType;
			this.oCompileMethods[_L.sAdditionalTemplateType] = tmpl(_L.sAdditionalTemplateContent);
		}
	}
	
	this.oCompileMethods['defaultpage'] = tmpl(_L.sDefaultPageTemplateContent);
	
	this.oCompileMethods['pager'] = tmpl(_L.sPagerTemplateContent);
	
	this.DEBUG._logInConsole('_mergeTemplateWithDataAndCreateHtmlRegister','GOT compile_Page_template func');

	this.DEBUG._logInConsole('_mergeTemplateWithDataAndCreateHtmlRegister','Merging single pages templates');
	
	for (_L.iCountPages = 0; _L.iCountPages < this.PAGES.oaPages.length; _L.iCountPages++ ) 
	{
		this._SettingTimeouts_mergeCompiledTemplatAndPageData({nPageIndex: _L.iCountPages});
	}

}
// --------------------------------------------------

// --------------------------------------------------  
// EFFETTUA MERGE DI TEMPLATES (Pagina e Paginatore) con i dati e visualizza il registro
// --------------------------------------------------  
TemplatesHandlerClass.prototype._SettingTimeouts_mergeCompiledTemplatAndPageData = function(_P)
{
	var _L = {};
	setTimeout(function(){ 
													
													_L.oCurrentPage = this.PAGES.oaPages[_P.nPageIndex]
													_L.sPageTypeDiscriminant = this.PAGES.oPageTypes.sRecognizePageTypeFromPageAttributeId;
													
													if (typeof(this.PAGES.oaPages[_P.nPageIndex][_L.sPageTypeDiscriminant]) == 'undefined')
													{
														this.ERR._throwDeveloperError({sMethod: '_SettingTimeouts_mergeCompiledTemplatAndPageData', 
																													 sAdditionalErrorInformation: 'Cannot find this attribute into current page: ' + _L.sPageTypeDiscriminant + ' Probably you set the wrong attribute into sRecognizePageTypeFromPageAttributeId during config'});
													}
													
													_L.oMergeResults = this._mergeCompiledTemplatAndPageData({
																																											oCurrentPage: _L.oCurrentPage, 
																																											nPageIndex: _P.nPageIndex, 
																																											sPageTypeDiscriminant: this.PAGES.oaPages[_P.nPageIndex][_L.sPageTypeDiscriminant]
																																										});
													
													//_P.oaPages[_P.nPageIndex].sPageHtml = _L.oMergeResults.sPageHtml;
													
													_L.sToReplaceCharsHtml = _L.oMergeResults.sPageHtml
													
													_L.sReplacedCharsHtml = _L.sToReplaceCharsHtml.replace(/<!--(.*?)-->/g,'');
													_L.sReplacedCharsHtml = _L.sReplacedCharsHtml.replace(/\\n/g,'');
													_L.sReplacedCharsHtml = _L.sReplacedCharsHtml.replace(/nowrap="nowrap"/g,'style="white-space: nowrap"');
													
													if (this.PAGES.oaPages[_P.nPageIndex].bIsVatSettlementPage)
													{
														this.PAGES.oaPages[_P.nPageIndex].sEncodedPageHtml = $('<div/>').text(_L.sReplacedCharsHtml).html();
													
														this.PAGES.oaPages[_P.nPageIndex].sPageHtml = _L.oMergeResults.sPageHtml;
														this.PAGES.oaPages[_P.nPageIndex].sPaginatorHtml = _L.oMergeResults.sPaginatorHtml
													}
													else
													{
														this.PAGES.oaPages[_P.nPageIndex].sEncodedPageHtml = $('<div/>').text(_L.sReplacedCharsHtml).html();
														
														this.PAGES.oaPages[_P.nPageIndex].sPageHtml = _L.oMergeResults.sPageHtml;
														this.PAGES.oaPages[_P.nPageIndex].sPaginatorHtml = _L.oMergeResults.sPaginatorHtml
													}
													// -1 in quanto questa funzione viene lanciata in un for che va da
													// _L.iCountPages = 0; _L.iCountPages < _P.oaPages.length
													
													this.DOM._changeBlockUIMessage({sMessage: this.LANG._getCommonLabel({sLabelKey: 'blockUI.TemplatesHandlerClass.creating_page'}) + ' ' + _P.nPageIndex});
													
													if (_P.nPageIndex == (this.PAGES.oaPages.length-1))
													{
														this.EVNT._fireEvent({sCustomEvent: 'mergestop'}); // tell lister that merge is ended 
														this.DOM._displayRegisterAndPaginator();
													}
						
												}.bind(this), 0);
												
}
// -------------------------------------------------- 


// --------------------------------------------------  
// EFFETTUA MERGE DI TEMPLATES (Pagina e Paginatore) con i dati
// --------------------------------------------------  
TemplatesHandlerClass.prototype._mergeCompiledTemplatAndPageData = function(_P)
{
	var _L = {};
	
	_P.oCurrentPage.nTotalPages = this.PAGES.oaPages.length;
	
	if (!_P.oCurrentPage.bIsVatSettlementPage)
	{
		if (typeof(this.oCompileMethods[_P.sPageTypeDiscriminant]) != 'undefined')
		{
			_L.sPageHtml = this.oCompileMethods[_P.sPageTypeDiscriminant](_P.oCurrentPage);
		}
		else
		{
			_L.sPageHtml = this.oCompileMethods['defaultpage'](_P.oCurrentPage);
		}
	
		_L.sPaginatorHtml = this.oCompileMethods['pager'](_P.oCurrentPage);
	}
	else
	{
		_L.sPaginatorHtml = this.oCompileMethods['pager'](_P.oCurrentPage);
		
		_L.sPageHtml = _P.oCurrentPage.sVattSettlementsHTML;
	}
	
	return {sPageHtml: _L.sPageHtml, sPaginatorHtml: _L.sPaginatorHtml};

}
// --------------------------------------------------  

// --------------------------------------------------  
// Setta il contenuto di un template dato il suo identificativo (l'url stesso)
// --------------------------------------------------  
TemplatesHandlerClass.prototype._setTemplateContent = function(_P)
{
	var _L = {};
	
	this.oPageTemplates[_P.sTemplateUrl] = _P.sContent;

}
// --------------------------------------------------  

// --------------------------------------------------
// FETCH DATI PER IL MEMBRO
// oTemplatesHandler.sRegisterHtmlTemplate
// --------------------------------------------------  
TemplatesHandlerClass.prototype._fetchTemplatesContent = function (_P)
{
	var _L = {};
	
		this.DOM._changeBlockUIMessage({sMessage: this.LANG._getCommonLabel({sLabelKey: 'blockUI.TemplatesHandlerClass.loading_page_template'})})
		
		_L.sCurrentTemplateUrl = _P.sCurrentTemplateUrl;
		
		_L.sFetchUrl = this.GCONF.sUrlNetsuiteFileProxyService + '&fileId=' + _L.sCurrentTemplateUrl;
		
		$.ajax({
					type: "GET",
					url: _L.sFetchUrl,
					data: {},
					context: document.body,
					beforeSend: function(msg){
																			this.DOM._changeBlockUIMessage({sMessage: this.LANG._getCommonLabel({sLabelKey: 'blockUI.TemplatesHandlerClass.loading_page_template'})})
																		}.bind(this)
				}).then(
							function(oaXHR_TemplateContent) 
							{
									this._setTemplateContent({sTemplateUrl: _L.sCurrentTemplateUrl, 
																						sContent: oaXHR_TemplateContent});
							}.bind(this),
							function(oaXHR_TemplateContent) 
							{
								this.ERR._throwFetchError({sMethod: '_fetchPageTemplate', sAdditionalErrorInformation: 'page template', oDump: oaXHR_TemplateContent});
							}.bind(this)
						)
}
// --------------------------------------------------  

/*: Simple javascript templating
    Adapted from John Resig's microtemplates
    #takes @tm: sTemplate #string text of template
    #returns sMergedHtmlResult compiled template #function which takes a context as its only param
*/
function tmpl(sTemplate)
{
    // ATTENZIONE: Non utilizzare gli apici nel javascript dei template
	var sMergedHtmlResult;
    sMergedHtmlResult = new Function("obj","var p=[];(function(){ p.push('" +
        sTemplate.replace(/[\r\t]/g, " ")
            .replace(/[\n]/g, "\\n")
            //Allows @varname as a shortcut for <%=this.varname%>
            .replace(/@([\w]+)/g,"<%=this.$1%>")
            .split("<%").join("\t")
            .replace(/((^|%>)[^\t]*)'/g, "$1\r")
             // escape other single quotes
            .split("'").join("\\'")
            .replace(/\t=(.*?)%>/g, "',$1,'")
            .split("\t").join("');")
            .split("%>").join("p.push('")
            .split("\r").join("\\'")
        + "');}).call(obj); return p.join('');");
		
		return sMergedHtmlResult;
}