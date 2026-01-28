 
// **************************************************
// GESTISCE LA PROPAGAZIONE DEGLI EVENTI LEGANDOLI ALL'OGGETTO CHE LA ISTANZIA
// **************************************************
// Ad Esempio:
// Se ci si vuole agganciare all'evento mergestart da un UI che istanzia la classe VatRegisterClass

// Dentro classe VatRegisterClass
// oEventHandler = new EventHandlerClass()

// Da UI
// VatRegister = new VatRegisterClass();

// $(VatRegister.oEventHandler).on('mergestart', function ()
// {
//   $.unblockUI();
// });
// **************************************************

// ==================================================
// CONTEXT AVAILABILITY
// ==================================================
// Only Client Scripts
// --------------------------------------------------

// ==================================================
// @REQUIRES 
// ==================================================
// 	External Libraries
//    Jquery (trigger method) if not available, original errors will be thrown
// --------------------------------------------------

// ==================================================
// @METHODS 
// ==================================================
// _fireEvent: scatena un evento custom
// --------------------------------------------------

// ==================================================
// @SETTERS 
// ==================================================
// void
// --------------------------------------------------

// ==================================================
// @GETTERS 
// ==================================================
// void
// --------------------------------------------------
EventHandlerClass = function(_P)
{
  this.ERR = _P.oErrorHandler || new ErrorHandler({sCallerClassName: 'EventHandlerClass',
																									 sAdministratorEmail: 'a.rivetti@clustin.com',
																									 bSendNotificationToAdminOnError: true,
																									 sLogOnServerURL: null,
																									 bLogOnServerOnError: false});
																									 
	this.DEBUG = new DebugHandlerClass({sCallerClassName: 'EventHandlerClass',bIsDebugMode: _P.bIsDebugMode});
	this.LOG = this.DEBUG._logInConsole;
}

clu.cla.FW.classhelper.extend({oClassConstructor_Base: clu.cla.FW.Object,
                               oClassConstructor_Extend: EventHandlerClass});

// --------------------------------------------------  
// scatena un evento custom
// --------------------------------------------------
EventHandlerClass.prototype._fireEvent = function(_P)
{
	if (typeof(_P.sCustomEvent) != 'undefined')
	{
		this.DEBUG._logInConsole('_fireEvent','Firing: ' + _P.sCustomEvent)
		$(this).trigger(_P.sCustomEvent);
	}
	else
	{
		this.DEBUG._logInConsole('_fireEvent','Firing undefined_event')
		$(this).trigger('undefined_event');
	}
	
}
// --------------------------------------------------  