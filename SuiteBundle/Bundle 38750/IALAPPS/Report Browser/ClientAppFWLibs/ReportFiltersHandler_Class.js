
// **************************************************
// MANAGE REPORT FILTER
// **************************************************

// ==================================================
// CONTEXT AVAILABILITY
// ==================================================
// Only Client Scripts
// --------------------------------------------------

// ==================================================
// @REQUIRES 
// ==================================================
// Client need to instanciate these classes:
//	- ReportPagesHandlerClass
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

ReportFiltersHandler = function(_P)
{
	this.ERR = _P.oErrorHandler || new ErrorHandler({sCallerClassName: 'ReportFiltersHandler',
																									 sAdministratorEmail: 'a.rivetti@clustin.com',
																									 bSendNotificationToAdminOnError: true,
																									 sLogOnServerURL: null,
																									 bLogOnServerOnError: false});
															 
	this.DEBUG = new DebugHandlerClass({sCallerClassName: 'ReportFiltersHandler',bIsDebugMode: _P.bIsDebugMode});
	this.LOG = this.DEBUG._logInConsole;
	
	if (typeof(_P.oSuper) != 'undefined')
	{
		this.SUPER = _P.oSuper;
	}
	else
	{
		this.ERR._throwMissingMandatoryClassParameterError({sMethod: 'ReportFiltersHandler Constructor', sAdditionalErrorInformation: '_P.oSuper'});
	}
	
	if (typeof(_P.sClassInitializerInstanceId) != 'undefined')
	{
		this.sClassInitializerInstanceId = _P.sClassInitializerInstanceId;
	}
	else
	{
		this.ERR._throwMissingMandatoryClassParameterError({sMethod: 'ReportFiltersHandler Constructor', sAdditionalErrorInformation: '_P.sClassInitializerInstanceId'});
	}	
	
	this.oClassHandler = this.SUPER[this.sClassInitializerInstanceId].oMapOfClassesAliases;
	
	
  this.oReportFilters = {};
	this.oAvailableFilterValidityPolicies = {};
	
	this.oAvailableFilterValidityPolicies['equalToZero'] = {};
	this.oAvailableFilterValidityPolicies['minorOrEqualToZero'] = {};
	this.oAvailableFilterValidityPolicies['minorToZero'] = {};
	this.oAvailableFilterValidityPolicies['equalToNull'] = {};
	
	this.oAvailablePublicFilters = {};
	this.oAvailablePublicFilters['year'] = {};
	this.oAvailablePublicFilters['subsidiary'] = {};
	this.oAvailablePublicFilters['startmonth'] = {};
	this.oAvailablePublicFilters['endmonth'] = {};
}

clu.cla.FW.classhelper.extend({oClassConstructor_Base: clu.cla.FW.Object,
                               oClassConstructor_Extend: ReportFiltersHandler});

// --------------------------------------------------  
// INIT DELLA CLASSE
// -------------------------------------------------- 
ReportFiltersHandler.prototype._init = function(_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_init','Begin');
	
	// ***************************** CLASSES ALIAS *********************************
	this.PAGES = this.SUPER[this.oClassHandler['ReportPagesHandlerClass']];
	
	// *******************************************************************************
	
	this.DEBUG._logInConsole('_init','End');
}

// --------------------------------------------------  
// GET DEI MEMBRI: oReportFilters
// -------------------------------------------------- 
ReportFiltersHandler.prototype._getFilters = function(_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_setConfig', 'Begin');
	
	return this.oReportFilters;
	
}
// --------------------------------------------------  

// --------------------------------------------------  
// GET DEI MEMBRI: oReportFilters
// -------------------------------------------------- 
ReportFiltersHandler.prototype._filterValueIsValid = function(_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_filterValueIsValid', 'Begin');
	
	_L.bFilterRespectOwnCondition = false;
  
	this.DEBUG._logInConsole('_filterValueIsValid', 'going to check Non validity for filter: ' + _P.sPublicFilterIdentifier);	
  
	if (typeof(_P.oValue) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_filterValueIsValid', sAdditionalErrorInformation: '_P.oValue '});
	}
	
	if (typeof(_P.sRule) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_filterValueIsValid', sAdditionalErrorInformation: '_P.sRule '});
	}
	
	this.DEBUG._logInConsole('_filterValueIsValid', 'going to check Non validity for non validity rule: ' + _P.sRule);
	
	switch(_P.sRule)
	{
		case 'equalToZero':
			if (_P.oValue != 0)
			{
				this.DEBUG._logInConsole('_filterValueIsValid', 'Checked if Value != 0 bFilterRespectOwnCondition = true');
				
				_L.bFilterRespectOwnCondition = true;
			}
		break
		
		case 'minorOrEqualToZero':
			if (_P.oValue > 0)
			{
				this.DEBUG._logInConsole('_filterValueIsValid', 'Checked if Value > 0 bFilterRespectOwnCondition = true');
				
				_L.bFilterRespectOwnCondition = true;
			}
		break
		
		case 'minorToZero':
			if (_P.oValue >= 0)
			{
				this.DEBUG._logInConsole('_filterValueIsValid', 'Checked if Value >= 0 bFilterRespectOwnCondition = true');
				
				_L.bFilterRespectOwnCondition = true;
			}
		break		
		
		case 'equalToNull':
			if (_P.oValue != null)
			{
				this.DEBUG._logInConsole('_filterValueIsValid', 'Checked if Value != null bFilterRespectOwnCondition = true');
				
				_L.bFilterRespectOwnCondition = true;
			}
		break
		
		default:
			this.ERR._throwDeveloperError({sMethod: '_filterValueIsValid', sAdditionalErrorInformation: 'filter validity policy not supported '});
		break;	
	}
	
	return _L.bFilterRespectOwnCondition;
	
}
// --------------------------------------------------  

// --------------------------------------------------  
// CHIAMA IL SETTER PER IL MEMBRO DELLA CLASSE HANDLER SPECIFICA
// -------------------------------------------------- 
ReportFiltersHandler.prototype._setReportFilterValue = function(_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_setReportFilterValue', 'Begin');
	
	if (typeof(_P.sPublicFilterIdentifier) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setReportFilterValue', sAdditionalErrorInformation: '_P.sPublicFilterIdentifier '});
	}
	
	if (typeof(_P.oValue) == 'undefined')
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setReportFilterValue', sAdditionalErrorInformation: '_P.oValue '});
	}
	
	_L.oFilter = this.oReportFilters[_P.sPublicFilterIdentifier];
	
	_L.oSetterParam = {};
	_L.oSetterParam[_L.oFilter.sSetterMethodParamName] = _P.oValue;
	
	this.DEBUG._logInConsole('_setReportFilterValue', 'got setter obj: ' + JSON.stringify(_L.oSetterParam));
	
	this.DEBUG._logInConsole('_setReportFilterValue', 'calling oFilterHandler class setter method: ' + _L.oFilter.sSetterMethodName);
	
	// calling specified setter method for set filter value
	_L.oFilter.oFilterHandler[_L.oFilter.sSetterMethodName](_L.oSetterParam);
	
	this.PAGES._fetchRegisterPages();
}

// -------------------------------------------------- 
// SET DEI MEMBRI: oReportFilters
// -------------------------------------------------- 
ReportFiltersHandler.prototype._getFiltersInitialValues = function(_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_getFiltersInitialValues', 'Begin');
	
	for (_L.sPublicFilterIdentifier in this.oReportFilters)
	{
		this.DEBUG._logInConsole('_getFiltersInitialValues', 'getting values for : ' + _L.sPublicFilterIdentifier);
		
		_L.oFilter = this.oReportFilters[_L.sPublicFilterIdentifier]; 

		this.DEBUG._logInConsole('_setReportFilterValue', 'calling oFilterHandler class get init values method: ' + _L.oFilter.sGetInitialValuesMethodName);
		
		// calling specified setter method for set filter value
		_L.oFilter.oFilterHandler[_L.oFilter.sGetInitialValuesMethodName]();
	}
}

// -------------------------------------------------- 
// SET DEI MEMBRI: oReportFilters
// -------------------------------------------------- 
ReportFiltersHandler.prototype._setFilter = function(_P)
{
	var _L = {};
	this.DEBUG._logInConsole('_setFilter', 'Begin');
	
	if (typeof(_P.oFilter) != 'undefined')
	{
		if (typeof(_P.oFilter.sServerURLParamName) == 'undefined')
		{
			this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setFilter', sAdditionalErrorInformation: '_P.sServerURLParamName '});
		}
		
		if (typeof(_P.oFilter.sSetterMethodName) == 'undefined')
		{
			this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setFilter', sAdditionalErrorInformation: '_P.sSetterMethodName '});
		}
		
		if (typeof(_P.oFilter.sGetInitialValuesMethodName) == 'undefined')
		{
			this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setFilter', sAdditionalErrorInformation: '_P.sGetInitialValuesMethodName '});
		}		
		
		if (typeof(_P.oFilter.sSetterMethodParamName) == 'undefined')
		{
			this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setFilter', sAdditionalErrorInformation: '_P.sSetterMethodParamName '});
		}
		
		if (typeof(_P.oFilter.sIdFilterElement) == 'undefined')
		{
			this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setFilter', sAdditionalErrorInformation: '_P.sIdFilterElement '});
		}		
		
		if (typeof(_P.oFilter.sPublicFilterIdentifier) == 'undefined')
		{
			this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setFilter', sAdditionalErrorInformation: '_P.sPublicFilterIdentifier '});
		}
		else
		{
			if (typeof(this.oAvailablePublicFilters[_P.oFilter.sPublicFilterIdentifier]) == 'undefined')
			{
				this.ERR._throwDeveloperError({sMethod: '_setFilter', sAdditionalErrorInformation: 'filter unknown or not supported'});
			}
		}
		
		if (typeof(_P.oFilter.oFilterHandler) == 'undefined')
		{
			this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setFilter', sAdditionalErrorInformation: '_P.oFilterHandler '});
		}
		
		if (typeof(_P.oFilter.sObjectFilterHandlerMemberName) == 'undefined')
		{
			this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setFilter', sAdditionalErrorInformation: '_P.sObjectFilterHandlerMemberName '});
		}
		
		if (typeof(_P.oFilter.sFilterIsInvalidIf) == 'undefined')
		{
			this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setFilter', sAdditionalErrorInformation: '_P.sFilterIsInvalidIf '});
		}
		else
		{
			if (typeof(this.oAvailableFilterValidityPolicies[_P.oFilter.sFilterIsInvalidIf]) == 'undefined')
			{
				this.ERR._throwDeveloperError({sMethod: '_setFilter', sAdditionalErrorInformation: 'filter validity policy not supported '});
			}
		}
	}
	else
	{
		this.ERR._throwMissingMandatoryMethodParameterError({sMethod: '_setFilter', sAdditionalErrorInformation: '_P.nPageNumber: ' + _P.nPageNumber});
	}
	
	if (typeof(this.oReportFilters[_P.oFilter.sObjectFilterHandlerMemberName]) == 'undefined')
	{

		if (typeof(_P.oFilter.oFilterHandler) == 'undefined')
		{
			this.ERR._throwDeveloperError({sMethod: '_setFilter', sAdditionalErrorInformation: 'filter is invalid, filter handler is undefined '});
		}
		
		_L.oFilterValue = _P.oFilter.oFilterHandler[_P.oFilter.sObjectFilterHandlerMemberName];
		_L.oFilterHandlerMethod = _P.oFilter.oFilterHandler[_P.oFilter.sSetterMethodName];
		_L.oFilterHandlerInitValuesMethod = _P.oFilter.oFilterHandler[_P.oFilter.sGetInitialValuesMethodName];
		
		if (typeof(_L.oFilterValue) == 'undefined')
		{
			this.ERR._throwDeveloperError({sMethod: '_setFilter', sAdditionalErrorInformation: 'filter is invalid, filter handler specified member is undefined '});
		}
		
		if (typeof(_L.oFilterHandlerMethod) == 'undefined')
		{
			this.ERR._throwDeveloperError({sMethod: '_setFilter', sAdditionalErrorInformation: 'filter is invalid, filter handler specified setter method is undefined '});
		}
		
		if (typeof(_L.oFilterHandlerInitValuesMethod) == 'undefined')
		{
			this.ERR._throwDeveloperError({sMethod: '_setFilter', sAdditionalErrorInformation: 'filter is invalid, filter handler specified init values method is undefined '});
		}
		
		this.DEBUG._logInConsole('_setFilter', 'Ading new report filter: ' + _P.oFilter.sServerURLParamName);
		
		this.oReportFilters[_P.oFilter.sPublicFilterIdentifier] = _P.oFilter;
	}
	else
	{
		this.ERR._throwDeveloperError({sMethod: '_setFilter', sAdditionalErrorInformation: 'filter is already set '});
	}
	
}
// --------------------------------------------------   
