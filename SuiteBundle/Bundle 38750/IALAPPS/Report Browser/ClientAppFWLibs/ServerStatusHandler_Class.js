
// **************************************************
// GESTISCE LA LETTURA DELLO STATO DI LAVORO DEL SERVER
// **************************************************

// ==================================================
// CONTEXT AVAILABILITY
// ==================================================
// Only Client Scripts
// --------------------------------------------------

// ==================================================
// @REQUIRES 
// ==================================================
// Jquery (ajax method) if not available, original errors will be thrown
// Client need to instantiate these classes: 
//   - DomHandlerClass
//  - ClassInitializer
// --------------------------------------------------

// ==================================================
// @METHODS 
// ==================================================
// _getServerWorkStatus: Fetcha lo stato dal server durante un operazione server
//   inviandolo sempre alla DomHandlerClass._showServerWorkStatusChangingBlockUIMessage
// --------------------------------------------------

// ==================================================
// @SETTERS 
// ==================================================
// _setServerPollPolicy: _P.bPollServerStatus -> this.bPollServerStatus
//     true/false fetcha o no lo stato del server se settato (!= null)
// _setMillisecondsServerStatusPollClock: _P.nMillisecondsServerStatusPollClock -> this.nMillisecondsServerStatusPollClock
//    ogni quanti millisecondi fetcha lo stato del server, (2000 millisecondi se non settato)
// --------------------------------------------------

// ==================================================
// @GETTERS 
// ==================================================
// void
// --------------------------------------------------
ServerStatusHandlerClass = function(_P)
{
  this.ERR = _P.oErrorHandler || new ErrorHandler({sCallerClassName: 'ServerStatusHandlerClass',
                                                   sAdministratorEmail: 'a.rivetti@clustin.com',
                                                   bSendNotificationToAdminOnError: true,
                                                   sLogOnServerURL: null,
                                                   bLogOnServerOnError: false});
                                                   
  this.DEBUG = new DebugHandlerClass({sCallerClassName: 'ServerStatusHandlerClass',bIsDebugMode: _P.bIsDebugMode});
  this.LOG = this.DEBUG._logInConsole;
  
  this.sServerStatusFetchUrlId = null;
  this.bPollServerStatus = null; 
  this.bPollPdfCreationStatus = null; 
  
  if (typeof(_P.oSuper) != 'undefined')
  {
    this.SUPER = _P.oSuper;
  }
  else
  {
    this.ERR._throwMissingMandatoryClassParameterError({sMethod: 'ServerStatusHandlerClass Constructor', sAdditionalErrorInformation: '_P.oSuper'});
  }
    
  if (typeof(_P.sClassInitializerInstanceId) != 'undefined')
  {
    this.sClassInitializerInstanceId = _P.sClassInitializerInstanceId;
  }
  else
  {
    this.ERR._throwMissingMandatoryClassParameterError({sMethod: 'ServerStatusHandlerClass Constructor', sAdditionalErrorInformation: '_P.sClassInitializerInstanceId'});
  }  
  
  this.oClassHandler = this.SUPER[this.sClassInitializerInstanceId].oMapOfClassesAliases;
  
  if (typeof(_P.sServerStatusFetchUrlId) != 'undefined')
  {
    this.sServerStatusFetchUrlId = _P.sServerStatusFetchUrlId;
  }
  
  var _L = {};
  _L.oParameters = _P;
  
  delete _L.oParameters.oSuper;
  
  this._setMillisecondsServerStatusPollClock({nMillisecondsServerStatusPollClock: _P.nMillisecondsServerStatusPollClock||2000}); 

}

clu.cla.FW.classhelper.extend({oClassConstructor_Base: clu.cla.FW.Object,
                               oClassConstructor_Extend: ServerStatusHandlerClass});

// --------------------------------------------------  
// INIT DELLA CLASSE
// -------------------------------------------------- 
ServerStatusHandlerClass.prototype._init = function(_P)
{
  var _L = {};
  this.DEBUG._logInConsole('_init','Begin');
  
  // ***************************** CLASSES ALIAS *********************************
  this.DOM = this.SUPER[this.oClassHandler['DomHandlerClass']];
  this.GCONF = this.SUPER[this.oClassHandler['GeneralConfigClass']];
  this.REC = this.SUPER[this.oClassHandler['RecordsHandlerClass']];
  this.LANG = this.SUPER[this.oClassHandler['UICulturesHandler']];
  this.EVNT = this.SUPER[this.oClassHandler['EventHandlerClass']];
	this.PAGES = this.SUPER[this.oClassHandler['ReportPagesHandlerClass']];
  // *******************************************************************************
  
  this.DEBUG._logInConsole('_init','End');
}

// --------------------------------------------------
// FETCHA IL WORK STATUS DEL SERVER DURANTE LA CREAZIONE DELLE PAGINE
// --------------------------------------------------    
ServerStatusHandlerClass.prototype._getServerWorkStatus = function(_P)
{
  if (this.sServerStatusFetchUrlId != null && typeof(this.GCONF.oFetchUrls[this.sServerStatusFetchUrlId]) != 'undefined')
  {
    if (this.bPollServerStatus != null && this.bPollServerStatus)
    {
      $.ajax({
        type: "GET",
        url: this.GCONF.oFetchUrls[this.sServerStatusFetchUrlId] + '&nIdSubsidiary=' + _P.nIdSubsidiary + '&nIdTask=' + _P.nIdTask + '&nIdResultFile=' + _P.nIdResultFile,
        data: {},
        dataType: 'json'
      }).then(
        function(oaXHR_getServerWorkStatus) 
        {
          if (oaXHR_getServerWorkStatus != null)
          {
            this.DOM._changeBlockUIMessage({sMessage: this.LANG._getCommonLabel({sLabelKey: oaXHR_getServerWorkStatus.sStatusKey})});
            
            switch (oaXHR_getServerWorkStatus.sTaskStatus)
            {
              // ----------------------------------------------------------------------------------------
              case 'O':
                this.DEBUG._logInConsole('_getServerWorkStatus','fetch oaXHR_getServerWorkStatus done and scheduled task status = "O"');
                
                this.EVNT._fireEvent({sCustomEvent: 'requestextractionschedule_end'});
                this.PAGES._setPages(oaXHR_getServerWorkStatus);
                
                this._setServerPollPolicy({bPollServerStatus: false});
                break;
              
              // ----------------------------------------------------------------------------------------
              case 'E':
                this.EVNT._fireEvent({sCustomEvent: 'requestextractionschedule_end'});

                var enhErrorMessage = 'Not Successfull server operation during register pages creation';
                if (typeof oaXHR_getServerWorkStatus.sAdditionalInformation){
                  enhErrorMessage += ': ' + oaXHR_getServerWorkStatus.sAdditionalInformation
                }

                this.ERR._throwServerError({sMethod: '_getServerWorkStatus', sAdditionalErrorInformation: enhErrorMessage});
                break;
              
              // ----------------------------------------------------------------------------------------
              default:
                
                // rescheduling call to server status
                setTimeout(function (){ this._getServerWorkStatus({nIdSubsidiary: _P.nIdSubsidiary, nIdTask: _P.nIdTask, nIdResultFile: _P.nIdResultFile});   this.DEBUG._logInConsole('_getServerWorkStatus','scheduling again _getServerWorkStatus with timeout of (ms): ' + this.nMillisecondsServerStatusPollClock); }.bind(this),
                           this.nMillisecondsServerStatusPollClock);
                break;
              // ----------------------------------------------------------------------------------------
            }
          }
          else
          {
            this.EVNT._fireEvent({sCustomEvent: 'requestextractionschedule_end'});
            this.ERR._throwServerError({sMethod: '_getServerWorkStatus', sAdditionalErrorInformation: 'Not Successfull server operation during register pages creation, response is null'});
          }
        }.bind(this),
        function(oaXHR_getServerWorkStatus) 
        {
          this.ERR._throwFetchError({sMethod: '_getServerWorkStatus', sAdditionalErrorInformation: 'server error during scheduled vat register creation status fetch', oDump: oaXHR_getServerWorkStatus});
        }.bind(this)
      );
    }
  }
}
// -------------------------------------------------- 

// --------------------------------------------------
// SETTER PER IL MEMBRO bPollServerStatus DURANTE LA CREAZIONE DELLE PAGINE
// --------------------------------------------------  
ServerStatusHandlerClass.prototype._setServerPollPolicy = function(_P)
{
  
  if (typeof(_P.bPollServerStatus) != 'undefined')
  {
    this.DEBUG._logInConsole('_setServerPollPolicy','Begin, bPollServerStatus: ' + _P.bPollServerStatus);
    
    this.bPollServerStatus = _P.bPollServerStatus;
  }
}
 
// --------------------------------------------------
// SETTER PER IL MEMBRO nMillisecondsServerStatusPollClock
// --------------------------------------------------  
ServerStatusHandlerClass.prototype._setMillisecondsServerStatusPollClock = function(_P)
{
  this.DEBUG._logInConsole('_setMillisecondsServerStatusPollClock','Begin _P.nMillisecondsServerStatusPollClock: ' + _P.nMillisecondsServerStatusPollClock);
  if (typeof(_P.nMillisecondsServerStatusPollClock) != 'undefined')
  {
    this.nMillisecondsServerStatusPollClock = _P.nMillisecondsServerStatusPollClock;
  }
}

// --------------------------------------------------
// FETCHA LO STATUS DEL RECORD DEL REGISTRO IVA PER 
// SAPERE SE HA FINITO O NO DI CREARE I PDF
// --------------------------------------------------    
ServerStatusHandlerClass.prototype._getServerPDFCreationWorkStatus = function()
{
  var _L = {};
  
  if (this.sServerStatusFetchUrlId != null && typeof(this.GCONF.oFetchUrls[this.sServerStatusFetchUrlId]) != 'undefined')
  {
    if (this.bPollPdfCreationStatus != null && this.bPollPdfCreationStatus)
    {
      if (this.REC.nIdRecord > 0) 
      {
        _L.oVatRegister = {};
        _L.oVatRegister.nIdRecord = this.REC.nIdRecord;
        $.ajax({
                  type: "POST", //TODO_AR: cambiare in GET per ottenere errore di richiesta PDF WRK STATUS
                  url: this.GCONF.oFetchUrls['RegisterStatus'],
                  data: JSON.stringify(_L.oVatRegister),
                  contentType: "application/json; charset=utf-8",
                  dataType: 'json'
                }).then(
                      function(oaXHR_getPDFCreationServerWorkStatus) 
                      {
                        if (oaXHR_getPDFCreationServerWorkStatus.bIsSuccess)
                        {
                          this._managePdfCreationStatus(oaXHR_getPDFCreationServerWorkStatus);
                        }
                        else
                        {
                          this._setServerPDFCreationPollPolicy({bPollPdfCreationStatus: false});
                          this.ERR._throwFetchError({sMethod: '_getServerPDFCreationWorkStatus', sAdditionalErrorInformation: 'server error', oDump: oaXHR_getPDFCreationServerWorkStatus});
                        }
                      }.bind(this),
                      function(oaXHR_getPDFCreationServerWorkStatus) 
                      {
                          this._setServerPDFCreationPollPolicy({bPollPdfCreationStatus: false});
                          this.ERR._throwFetchError({sMethod: '_getServerPDFCreationWorkStatus', sAdditionalErrorInformation: 'server error', oDump: oaXHR_getPDFCreationServerWorkStatus});
                      }.bind(this)
                    )
        setTimeout(function (){ this._getServerPDFCreationWorkStatus();   this.DEBUG._logInConsole('_getServerPDFCreationWorkStatus','scheduling again _getServerPDFCreationWorkStatus with timeout of (ms): ' + 5000); }.bind(this), 5000);
      }
      else
      {
        this.ERR._throwUnexpectedNotValuedClassMember({sMethod: '_getServerPDFCreationWorkStatus', sAdditionalErrorInformation: 'this.REC.nIdRecord not > 0 ' + this.REC.nIdRecord});
      }
    }
  }
}
// -------------------------------------------------- 

// --------------------------------------------------
// SETTER PER IL MEMBRO bPollPdfCreationStatus DURANTE LA CREAZIONE DELLE PAGINE 
// --------------------------------------------------  
ServerStatusHandlerClass.prototype._managePdfCreationStatus = function(_P)
{
   if (_P.sStatus != 'CLU_IL_VATREGSTATUS__PRINTED_ERROR')
  {
    if (_P.sStatus == 'CLU_IL_VATREGSTATUS__PRINTED_OK')
    {
      this.DOM._changeBlockUIMessage({sMessage: this.LANG._getCommonLabel({sLabelKey: 'blockUI.ServerStatusHandlerClass.creationDone'}) });
      this._setServerPDFCreationPollPolicy({bPollPdfCreationStatus: false});
      
      this.REC._requestDefinitiveVersionPDFs();
    }
    else
    {
      this.DOM._changeBlockUIMessage({sMessage: this.LANG._getCommonLabel({sLabelKey: _P.sStatus}) });
    }
  }
  else
  {
    this._setServerPDFCreationPollPolicy({bPollPdfCreationStatus: false});
    this.ERR._throwFetchError({sMethod: '_managePdfCreationStatus', sAdditionalErrorInformation: 'server error - impossibile creare i PDF'});
  }
}

// --------------------------------------------------
// SETTER PER IL MEMBRO bPollPdfCreationStatus DURANTE LA CREAZIONE DELLE PAGINE 
// --------------------------------------------------  
ServerStatusHandlerClass.prototype._setServerPDFCreationPollPolicy = function(_P)
{
  
  if (typeof(_P.bPollPdfCreationStatus) != 'undefined')
  {
    this.DEBUG._logInConsole('_setServerPollPolicy','Begin, bPollPdfCreationStatus: ' + _P.bPollPdfCreationStatus);
    
    this.bPollPdfCreationStatus = _P.bPollPdfCreationStatus;
  }
}