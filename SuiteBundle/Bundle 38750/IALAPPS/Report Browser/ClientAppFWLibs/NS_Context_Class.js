
NS_Context = function(_P)
{
	this.ERR = _P.oErrorHandler || new ErrorHandler({sCallerClassName: 'NS_Contexts',
																									 sAdministratorEmail: 'a.rivetti@clustin.com',
																									 bSendNotificationToAdminOnError: true,
																									 sLogOnServerURL: null,
																									 bLogOnServerOnError: false});
	
	this.oUserContext = null;
	this.oContext = null;
	
	if (parent)
	{
		this.NETSUITE = parent;
	}
	else
	{
		this.ERR._throwUnhandledConceptualError({sMethod: 'NS_Context Constructor', sAdditionalErrorInformation: ' parent not existent, context error'});
	}
	
	//this.DEBUG = new DebugHandlerClass({sCallerClassName: 'NS_Context',bIsDebugMode: true});
}

clu.cla.FW.classhelper.extend({oClassConstructor_Base: clu.cla.FW.Object,
                               oClassConstructor_Extend: NS_Context});

// --------------------------------------------------
// Inizializza lo User Context prendendo le informazioni dallo
// user context di Nestuite
// --------------------------------------------------	
NS_Context.prototype._initUserContext = function()
{
	
	var _L = {};
	
	_L.oContext = this.NETSUITE.nlapiGetContext();
	
	_L.sIdUserAccount = _L.oContext.getCompany();
	_L.sUserEmail = _L.oContext.getEmail();
	_L.sIdUser = _L.oContext.getUser();
	_L.sUserName = _L.oContext.getName();
	_L.sIdUserRole = _L.oContext.getRole();
	
	_L.sIdCulture = _L.oContext.getPreference('LANGUAGE');
	_L.sTimeZone = _L.oContext.getPreference('TIMEZONE');
	_L.sDateFormat = _L.oContext.getPreference('DATEFORMAT');
	_L.sTimeFormat = _L.oContext.getPreference('TIMEFORMAT');
	_L.sNumberFormat = _L.oContext.getPreference('NUMBERFORMAT');
	

	
	this._setContext({
													oUserContext: {
																					sIdUser: _L.sIdUser,
																					sIdUserAccount: _L.sIdUserAccount,
																					sUserEmail: _L.sUserEmail,
																					sIdUserRole: _L.sIdUserRole,
																					sUserName: _L.sUserName,
																					oPreferences: {
																													sIdCulture: _L.sIdCulture,
																													sTimeZone: _L.sTimeZone,
																													sDateFormat: _L.sDateFormat,
																													sTimeFormat: _L.sTimeFormat,
																													sNumberFormat: _L.sNumberFormat
																												}
																				},
													 oContext: _L.oContext
											 })
}


// --------------------------------------------------
// SETTER PER IL MEMBRO oUserContext
// --------------------------------------------------	
NS_Context.prototype._setContext = function(_P)
{
	if (typeof(_P.oUserContext) != 'undefined')
	{
		this.oUserContext = _P.oUserContext;
		this.oContext = _P.oContext;
	}
	else
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_changeMessageBoard', sAdditionalErrorInformation: '_P.oUserContext'});
	}
}

// --------------------------------------------------
// GETTER PER IL MEMBRO oUserContext
// --------------------------------------------------	
NS_Context.prototype._getUserContext = function(_P)
{
	
	if (this.oUserContext != null)
	{
		return this.oUserContext;
	}
	else
	{
		this._initUserContext();
		return this.oUserContext;
	}
	
}
// --------------------------------------------------s

// --------------------------------------------------
// GETTER PER IL MEMBRO oUserContext
// --------------------------------------------------	
NS_Context.prototype._getContext = function(_P)
{
	
	if (this.oContext != null)
	{
		return this.oContext;
	}
	else
	{
		this._initUserContext();
		return this.oContext;
	}
	
}
// --------------------------------------------------

// --------------------------------------------------
// Wrap _getTaskLink with HC sIdentifier parameter
// --------------------------------------------------	 
NS_Context.prototype._getTransactionLinkFromType = function(_P)
{
	var _L = {};
	
	if (typeof(_P.sTranType) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_getTransactionLinkFromType', sAdditionalErrorInformation: '_P.sTranType'});
	}
	
	switch(_P.sTranType)
	{
		case 'CashRfnd': // clu.tab.FW.Transaction.fields.Type.values.CashRefund
		_L.sIdentifier = 'EDIT_TRAN_CASHRFND';
		break;
		
		case 'CashSale': // clu.tab.FW.Transaction.fields.Type.values.CashSale
		_L.sIdentifier = 'EDIT_TRAN_CASHSALE';
		break;
		
		case 'CustCred': // clu.tab.FW.Transaction.fields.Type.values.CreditMemo
		_L.sIdentifier = 'EDIT_TRAN_CUSTCRED';
		break;
		
		case 'CustInvc': // clu.tab.FW.Transaction.fields.Type.values.Invoice
		_L.sIdentifier = 'EDIT_TRAN_CUSTINVC';
		break;
		
		case 'VendBill': // clu.tab.FW.Transaction.fields.Type.values.VendorBill
		_L.sIdentifier = 'EDIT_TRAN_VENDBILL';
		break;
		
		case 'VendCred': // clu.tab.FW.Transaction.fields.Type.values.VendorCredit
		_L.sIdentifier = 'EDIT_TRAN_VENDCRED';
		break;
		
		case 'Build':
			_L.sIdentifier = 'EDIT_TRAN_BUILD';
		break;
		
		case 'Unbuild':
			_L.sIdentifier = 'EDIT_TRAN_UNBUILD';
		break;
		
		case 'VendCard':
			_L.sIdentifier = 'EDIT_UNKNOWN';
		break;
		
		case 'VendPymt':
			_L.sIdentifier = 'EDIT_UNKNOWN';
		break;
		
		case 'BinWksht':
			_L.sIdentifier = 'EDIT_UNKNOWN';
		break;
		
		case 'BinTrnfr':
			_L.sIdentifier = 'EDIT_UNKNOWN';
		break;
		
		case 'CardRfnd':
			_L.sIdentifier = 'EDIT_UNKNOWN';
		break;
		
		case 'Check':
			_L.sIdentifier = 'EDIT_UNKNOWN';
		break;
		
		case 'Commissn':
			_L.sIdentifier = 'EDIT_UNKNOWN';
		break;
		
		case 'CardChrg':
			_L.sIdentifier = 'EDIT_UNKNOWN';
		break;
		
		case 'FxReval':
			_L.sIdentifier = 'EDIT_UNKNOWN';
		break;
		
		case 'CustDep':
			_L.sIdentifier = 'EDIT_UNKNOWN';
		break;
		
		case 'CustRfnd':
			_L.sIdentifier = 'EDIT_UNKNOWN';
		break;
		
		case 'Deposit':
			_L.sIdentifier = 'EDIT_UNKNOWN';
		break;
		
		case 'DepAppl':
			_L.sIdentifier = 'EDIT_UNKNOWN';
		break;
		
		case 'Estimate':
			_L.sIdentifier = 'EDIT_UNKNOWN';
		break;
		
		case 'ExpRept':
			_L.sIdentifier = 'EDIT_UNKNOWN';
		break;
		
		case 'InvAdjst':
			_L.sIdentifier = 'EDIT_UNKNOWN';
		break;
		
		case 'InvDistr':
			_L.sIdentifier = 'EDIT_UNKNOWN';
		break;
		
		case 'InvTrnfr':
			_L.sIdentifier = 'EDIT_UNKNOWN';
		break;
		
		case 'InvWksht':
			_L.sIdentifier = 'EDIT_UNKNOWN';
		break;
		
		case 'ItemShip':
			_L.sIdentifier = 'EDIT_UNKNOWN';
		break;
		
		case 'ItemRcpt':
			_L.sIdentifier = 'EDIT_UNKNOWN';
		break;
		
		case 'Journal':
			_L.sIdentifier = 'EDIT_UNKNOWN';
		break;
		
		case 'LiaAdjst':
			_L.sIdentifier = 'EDIT_UNKNOWN';
		break;
		
		case 'Opprtnty':
			_L.sIdentifier = 'EDIT_UNKNOWN';
		break;
		
		case 'Paycheck':
			_L.sIdentifier = 'EDIT_UNKNOWN';
		break;
		
		case 'CustPymt':
			_L.sIdentifier = 'EDIT_UNKNOWN';
		break;
		
		case 'YtdAdjst':
			_L.sIdentifier = 'EDIT_UNKNOWN';
		break;
		
		case 'LiabPymt':
			_L.sIdentifier = 'EDIT_UNKNOWN';
		break;
		
		case 'PurchOrd':
			_L.sIdentifier = 'EDIT_UNKNOWN';
		break;
		
		case 'RtnAuth':
			_L.sIdentifier = 'EDIT_UNKNOWN';
		break;
		
		case 'SalesOrd':
			_L.sIdentifier = 'EDIT_UNKNOWN';
		break;
		
		case 'TaxPymt':
			_L.sIdentifier = 'EDIT_UNKNOWN';
		break;
		
		case 'CustChrg':
			_L.sIdentifier = 'EDIT_UNKNOWN';
		break;
		
		case 'TaxLiab':
			_L.sIdentifier = 'EDIT_UNKNOWN';
		break;
		
		case 'Transfer':
			_L.sIdentifier = 'EDIT_UNKNOWN';
		break;
		
		case 'VendAuth':
			_L.sIdentifier = 'EDIT_UNKNOWN';
		break;
		
		case 'WorkOrd':
			_L.sIdentifier = 'EDIT_UNKNOWN';
		break;
		
		default:
			_L.sIdentifier = 'EDIT_UNKNOWN'
		break;
	}
	
  if (_L.sIdentifier != 'EDIT_UNKNOWN')
  {
    return this._getTaskLink({
															sIdentifier: _L.sIdentifier,
															sId: _P.sId
													 });
	}
  else
  {
    return _L.sIdentifier;
  }
}
// --------------------------------------------------

// --------------------------------------------------
// Wrap _resolveURL with HC sType, sDisplayMode parameters
// --------------------------------------------------	
NS_Context.prototype._getTaskLink = function(_P)
{
	
	return this._resolveURL({
														sType: 'TASKLINK',
														sIdentifier: _P.sIdentifier,
														sId: _P.sId,
														sDisplayMode: 'VIEW'
													});
	
}
// --------------------------------------------------

// --------------------------------------------------
// Wrap nlapiResolveURL
// --------------------------------------------------	
NS_Context.prototype._resolveURL = function(_P)
{
	var _L = {};
	
	if (typeof(_P.sType) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_resolveURL', sAdditionalErrorInformation: '_P.sType'});
	}
	
	if (typeof(_P.sIdentifier) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_resolveURL', sAdditionalErrorInformation: '_P.sIdentifier'});
	}
	
	if (typeof(_P.sId) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_resolveURL', sAdditionalErrorInformation: '_P.sId'});
	}
	
	if (typeof(_P.sDisplayMode) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_resolveURL', sAdditionalErrorInformation: '_P.sDisplayMode'});
	}
	
	try
	{
		_L.sResolvedNetsuiteUrl = this.NETSUITE.nlapiResolveURL(_P.sType,_P.sIdentifier,_P.sId,_P.sDisplayMode);	
	}
	catch(oErr)
	{
		_L.oInternalError = {};
		
		if (oErr instanceof this.NETSUITE.nlobjError)
		{
			_L.oInternalError.sCode = oErr.getCode();
			_L.oInternalError.sDescription = oErr.getDetails();
		}
		else
		{
			_L.oInternalError.sCode = oErr.message;
			_L.oInternalError.sDescription = oErr.toString();
		}
		
		this.ERR._throwNetsuiteError({sMethod: '_resolveURL', sAdditionalErrorInformation: 'NS_Context_Class.js -> 225 -> nlapiResolveURL', oDump: _L.oInternalError});
	}
	
	return _L.sResolvedNetsuiteUrl;

	
}

// --------------------------------------------------
// 
// --------------------------------------------------	
NS_Context.prototype.loadFile = function(_P)
{
	var _L = {};
	
	_L.oFile = this.NETSUITE.nlapiLoadFile(_P.nIdFile);
	_L.sFileUrl = _L.oFile.getURL()	
	_L.sSize = _L.oFile.getSize()
	_L.oClientAppFile = {
												sFileUrl:_L.sFileUrl,
												sSize: _L.sSize
											}
}
// --------------------------------------------------