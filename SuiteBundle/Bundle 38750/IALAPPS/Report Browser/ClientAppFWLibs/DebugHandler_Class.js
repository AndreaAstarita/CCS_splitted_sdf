
// **************************************************
// GESTISCE IL DEBUG ALL'INTERNO DI UNA CLASSE TRAMITE CONSOLE
// **************************************************

// ==================================================
// CONTEXT AVAILABILITY
// ==================================================
// Only Client Scripts
// --------------------------------------------------

// ==================================================
// @REQUIRES 
// ==================================================
// console.log: if not available, no errors will be thrown.
// --------------------------------------------------

// ==================================================
// @METHODS 
// ==================================================
// _logInConsole: Logga in console un messaggio
// --------------------------------------------------

// ==================================================
// @SETTERS 
// ==================================================
// _setDebugMode: _P.bIsDebugMode -> bIsDebugMode
// --------------------------------------------------

// ==================================================
// @GETTERS 
// ==================================================
// void
// --------------------------------------------------

DebugHandlerClass = function(_P)
{
  
	
	this.bIsDebugMode = typeof(_P)!='undefined'?_P.bIsDebugMode||false:false; // 'se true, la _logInConsole logga, altrimenti no'
	
	if (typeof(_P.sCallerClassName) != 'undefined')
	{
		this.sCallerClassName = _P.sCallerClassName;
	}
	else
	{
		this.sCallerClassName = 'unknow_class_caller';
	}
	
}

clu.cla.FW.classhelper.extend({oClassConstructor_Base: clu.cla.FW.Object,
                               oClassConstructor_Extend: DebugHandlerClass});
															 
// --------------------------------------------------
// Logga in console
// --------------------------------------------------
DebugHandlerClass.prototype._logInConsole = function(wholog,whichmessage)
{
	var _L = {};
	
	var oDate = new Date();
	var whenLog = oDate.getHours() + ':' + oDate.getMinutes() + ':' + oDate.getSeconds() + ',' + oDate.getMilliseconds()
	
	if (window)
	{
		if ( ! window.console ){
			console = { log: function(){} };
		}
	}
	
	if (this.bIsDebugMode)
	{
		console.log(' ' + whenLog + ': CLASS ' + this.sCallerClassName + ' METHOD ' + wholog + ' say: ' + whichmessage);
	}
	
}

// --------------------------------------------------
// Logga in console con formato errore
// --------------------------------------------------
DebugHandlerClass.prototype._logErrInConsole = function(wholog,whichmessage)
{
	var _L = {};
	
	var oDate = new Date();
	var whenLog = oDate.getHours() + ':' + oDate.getMinutes() + ':' + oDate.getSeconds() + ',' + oDate.getMilliseconds()
	
	if (window)
	{
		if ( ! window.console ){
			console = { error: function(){} };
		}
	}
	
	if (this.bIsDebugMode)
	{
		console.error('At ' + whenLog + ' CLASS:' + this.sCallerClassName + ' _ ' + wholog + ' says: ' + whichmessage);
	}
	
}

// --------------------------------------------------
// SETTER PER IL MEMBRO bIsDebugMode
// --------------------------------------------------	
DebugHandlerClass.prototype._setDebugMode = function(_P)
{
	this.bIsDebugMode = _P.bIsDebugMode;
}
// --------------------------------------------------  