
// **************************************************
// MANAGE CORE NETSUITE EMVIRONMENT CONFIG 
// (if is one world / feature enabled/disabled)
// **************************************************

// ==================================================
// CONTEXT AVAILABILITY
// ==================================================
// Only Client Scripts
// --------------------------------------------------

// ==================================================
// @REQUIRES 
// ==================================================
// void
// --------------------------------------------------

// ==================================================
// @METHODS 
// ==================================================
// void
// --------------------------------------------------

// ==================================================
// @SETTERS 
// ==================================================
// _setConfig - > _P.oNSConfig.bIsOneWorld - > this.bIsOneWorld
// --------------------------------------------------

// ==================================================
// @GETTERS 
// ==================================================
// _getConfig - > {bIsOneWorld: this.bIsOneWorld}
// --------------------------------------------------

// **************************************************
NSConfigHandler = function(_P)
{
	this.ERR = _P.oErrorHandler || new ErrorHandler({sCallerClassName: 'NSConfigHandler',
																									 sAdministratorEmail: 'a.rivetti@clustin.com',
																									 bSendNotificationToAdminOnError: true,
																									 sLogOnServerURL: null,
																									 bLogOnServerOnError: false});
																									 
	this.DEBUG = new DebugHandlerClass({sCallerClassName: 'NSConfigHandler',bIsDebugMode: _P.bIsDebugMode});
	this.LOG = this.DEBUG._logInConsole;
	
	if (typeof(_P.oSuper) != 'undefined')
	{
		this.SUPER = _P.oSuper;
	}
	else
	{
		this.ERR._throwMissingMandatoryClassParameterError({sMethod: 'NSConfigHandler Constructor', sAdditionalErrorInformation: '_P.oSuper'});
	}
	  
	if (typeof(_P.sClassInitializerInstanceId) != 'undefined')
	{
		this.sClassInitializerInstanceId = _P.sClassInitializerInstanceId;
	}
	else
	{
		this.ERR._throwMissingMandatoryClassParameterError({sMethod: 'NSConfigHandler Constructor', sAdditionalErrorInformation: '_P.sClassInitializerInstanceId'});
	}
	
	this.oClassHandler = this.SUPER[this.sClassInitializerInstanceId].oMapOfClassesAliases;
	
	
  this.bIsOneWorld = null;

}

clu.cla.FW.classhelper.extend({oClassConstructor_Base: clu.cla.FW.Object,
                               oClassConstructor_Extend: NSConfigHandler});
														
// --------------------------------------------------  
// INIT DELLA CLASSE
// -------------------------------------------------- 
NSConfigHandler.prototype._init = function(_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_init','Begin');
	
	// ***************************** CLASSES ALIAS *********************************

	// *******************************************************************************
	
	this.DEBUG._logInConsole('_init','End');
}
															 
// --------------------------------------------------  
// SET DEI MEMBRI: bIsOneWorld
// -------------------------------------------------- 
NSConfigHandler.prototype._setConfig = function(_P)
{
	this.DEBUG._logInConsole('_setConfig', 'Begin');
	
	if (typeof(_P.oNSConfig.bIsOneWorld) != 'undefined')
	{
		this.bIsOneWorld = _P.oNSConfig.bIsOneWorld;
	}
}
// --------------------------------------------------   

// --------------------------------------------------  
// LEGGE I MEMBRI: bIsOneWorld
// --------------------------------------------------
NSConfigHandler.prototype._getConfig = function(_P)
{
	this.DEBUG._logInConsole('_getConfig', 'Begin');
	
	return {bIsOneWorld: this.bIsOneWorld}
}
// -------------------------------------------------- 

