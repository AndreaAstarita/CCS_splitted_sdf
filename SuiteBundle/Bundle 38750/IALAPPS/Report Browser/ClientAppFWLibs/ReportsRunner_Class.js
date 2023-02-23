
ReportsRunner = function()
{
	
}

clu.cla.FW.classhelper.extend({oClassConstructor_Base: clu.cla.FW.Object,
                               oClassConstructor_Extend: ReportsRunner});

// --------------------------------------------------
// Inizializza lo User Context prendendo le informazioni dallo
// user context di Nestuite
// --------------------------------------------------	
ReportsRunner.prototype.run = function(_P)
{
	var _L = {};
	_L.oErrorHandler = new ErrorHandler({sCallerClassName: _P.sClassToRun||'Not specified' + ' APP',
																			 	sAdministratorEmail: 'a.rivetti@clustin.com',
																			 	bSendNotificationToAdminOnError: true,
																			 	sLogOnServerURL: null,
																			 	bLogOnServerOnError: false});
	
	MiscUtil = new MiscUtils();
	
	APP.bWindowsIsOnError = false;
	APP.bWindowsIsFetchingServerStatus = false;
	APP.bWindowsIsFetchingPDFStatus = false;
	
	APP.oBlockUIErrorConfig = MiscUtil.getBlockUIStandardErrorConfig();
														
	APP.oBlockUIConfig = MiscUtil.getBlockUIStandardLoadingConfig();
	
	APP.oBlockUIConfig_withIco = MiscUtil.getBlockUIStandardLoadingConfigWithIco();
	
  $(window).error(
									function(errorMessage)
									{
										$('#loading', window.parent.document).hide();
										APP.bWindowsIsOnError = true;
										$.blockUI(APP.oBlockUIErrorConfig);
										
										var oError = errorMessage.originalEvent;
										var oLocalError = {};
										oLocalError.filename = oError.filename
										oLocalError.lineno = oError.lineno
										oLocalError.message = oError.message
										
										if (_L.oErrorHandler.oLastError != null)
										{
											oLocalError = _L.oErrorHandler.oLastError;
										}
										
										_L.oErrorHandler.traceError({oInternalErr: oLocalError});
										
										$('#refreshPageOnError').click( 
																										function(){ $.unblockUI();
																																location.reload(); 
																															 })
									
									}
																					);
	
	if (typeof(APP) == 'undefined')
	{
		_L.oErrorHandler._throwMissingMandatoryMethodParameterError({sMethod: 'ReportsRunner Constructor', sAdditionalErrorInformation: 'Cannot find APP object in document. Probably you forget to define a public var called APP'});
	}
	
	if (typeof(_P.sClassToRun) == 'undefined')
	{
		_L.oErrorHandler._throwMissingMandatoryMethodParameterError({sMethod: 'ReportsRunner Constructor', sAdditionalErrorInformation: '_P.sClassToRun'});
	}
	
	APP.sClassToRun = _P.sClassToRun;
	APP.oErrorHandler = _L.oErrorHandler;
	APP.nIdNetsuiteDataProxyService = MiscUtil.getURLParameter({sParam: 'dp'});
	APP.nIdNetsuiteFileProxyService = MiscUtil.getURLParameter({sParam: 'fp'});
	APP.nSessionId = MiscUtil.getURLParameter({sParam: 'sid'});
	
	if (APP.nIdNetsuiteDataProxyService == null)
	{
		_L.oErrorHandler._throwMissingMandatoryMethodParameterError({sMethod: 'ReportsRunner run', sAdditionalErrorInformation: 'nIdNetsuiteDataProxyService is null, probably you forget to define APP Render SUI Parameters'});
	}
	
	if (APP.nIdNetsuiteFileProxyService == null)
	{
		_L.oErrorHandler._throwMissingMandatoryMethodParameterError({sMethod: 'ReportsRunner run', sAdditionalErrorInformation: 'nIdNetsuiteFileProxyService is null, probably you forget to define APP Render SUI Parameters'});
	}
	
	if (APP.nSessionId == null)
	{
		_L.oErrorHandler._throwMissingMandatoryMethodParameterError({sMethod: 'ReportsRunner run', sAdditionalErrorInformation: 'nSessionId is null, probably you forget to define APP Render SUI Parameters'});
	}
	
	APP.sUrlNetsuiteFileProxyService = 'scriptlet.nl?script=' + APP.nIdNetsuiteFileProxyService + '&deploy=1'
	APP.sUrlNetsuiteDataProxyService = 'scriptlet.nl?script=' + APP.nIdNetsuiteDataProxyService + '&deploy=1'
	
	APP.oErrorHandler.sLogOnServerURL = APP.sUrlNetsuiteDataProxyService + '&ca=LogOnServer'||'' 
	APP.oErrorHandler.bLogOnServerOnError = true;
	APP.oErrorHandler.nSessionId = APP.nSessionId;
	
	$('#loading', window.parent.document).hide();
	
	$(document).ajaxStart(function () {
    if (!APP.bWindowsIsOnError && !APP.bWindowsIsFetchingServerStatus && !APP.bWindowsIsFetchingPDFStatus)$.blockUI(APP.oBlockUIConfig);
  });

  $(document).ajaxStop(function () {
    if(!APP.bWindowsIsOnError && !APP.bWindowsIsFetchingServerStatus && !APP.bWindowsIsFetchingPDFStatus)$.unblockUI();
  });
	
  APP[APP.sClassToRun + '_instance'] = new window[APP.sClassToRun]({sUrlNetsuiteFileProxyService: APP.sUrlNetsuiteFileProxyService,
																										 sUrlNetsuiteDataProxyService: APP.sUrlNetsuiteDataProxyService,
																										 oErrorHandler: APP.oErrorHandler});
																		
  if (!APP.bWindowsIsOnError)APP[APP.sClassToRun + '_instance']._init();

  $(APP[APP.sClassToRun + '_instance'].oReportHandler.oEventHandler).on('mergestart', function ()
  {
    $.blockUI(APP.oBlockUIConfig);
  });
  
  $(APP[APP.sClassToRun + '_instance'].oReportHandler.oEventHandler).on('displayregisterstop', function ()
  {
    if(!APP.bWindowsIsOnError)
		{
			$.unblockUI();
		}
  });
	
  $(APP[APP.sClassToRun + '_instance'].oReportHandler.oEventHandler).on('requestextractionschedule_start', function ()
  {
    APP.bWindowsIsFetchingServerStatus = true;
		$.blockUI(APP.oBlockUIConfig);
  });
	
  $(APP[APP.sClassToRun + '_instance'].oReportHandler.oEventHandler).on('requestextractionschedule_end', function ()
  {
    APP.bWindowsIsFetchingServerStatus = false;
    if(!APP.bWindowsIsOnError)
		{
			$.unblockUI();
		}
  });
	
  $(APP[APP.sClassToRun + '_instance'].oReportHandler.oEventHandler).on('requestprint_start', function ()
  {
    APP.bWindowsIsFetchingPDFStatus = true;
		$.blockUI(APP.oBlockUIConfig);
  });
	
  $(APP[APP.sClassToRun + '_instance'].oReportHandler.oEventHandler).on('requestprint_end', function ()
  {
    APP.bWindowsIsFetchingPDFStatus = false;
    if(!APP.bWindowsIsOnError)
		{
			$.unblockUI();
		}
		
		if ($('#saveStart').length > 0)
		{
			$("#saveStart").prop( "disabled", true );
		
			$('#saveStartTD').css("background-image", "linear-gradient(rgb(226, 226, 226) 2%, rgb(197, 197, 197) 100%);");
			$('#saveStartTD').removeClass('NSbuttonTD').addClass('NSbuttonTD_Disabled');
		}
		
		if ($('#saveUnofficialStart').length > 0)
		{
			$("#saveUnofficialStart").prop( "disabled", true );
		
			$('#saveUnofficialStartTD').css("background-image", "linear-gradient(rgb(226, 226, 226) 2%, rgb(197, 197, 197) 100%);");
			$('#saveUnofficialStartTD').removeClass('NSbuttonTD').addClass('NSbuttonTD_Disabled');
		}
		
  });
  
  $(APP[APP.sClassToRun + '_instance'].oReportHandler.oEventHandler).on('classready', function ()
  {
		
		$("#mergeStart").prop( "disabled", true );
		$('#mergeStartTD').removeClass('NSbuttonTD').addClass('NSbuttonTD_Disabled');
		
		if ($('#saveStart').length > 0)
		{
			$("#saveStart").prop( "disabled", true );
			$('#saveStartTD').removeClass('NSbuttonTD').addClass('NSbuttonTD_Disabled');
		}
		
		if ($('#saveUnofficialStart').length > 0)
		{
			$("#saveUnofficialStart").prop( "disabled", true );
			$('#saveUnofficialStartTD').removeClass('NSbuttonTD').addClass('NSbuttonTD_Disabled');
		}
		
		$('#entry_nIdSubsidiary').change(function () {
			$( "#entry_nIdSubsidiary option:selected" ).each(function() {
	
				var sIdSelectedValue = $( this ).val();
			
				APP[APP.sClassToRun + '_instance'].oReportHandler.setReportFilterValue({sFilterIdentifier: 'subsidiary',oValue: sIdSelectedValue})
			});
		}.bind(APP[APP.sClassToRun + '_instance']));
	
		$('#entry_nYear').change(function () {
			$( "#entry_nYear option:selected" ).each(function() {
	
				var sIdSelectedValue = $( this ).val();
			
				APP[APP.sClassToRun + '_instance'].oReportHandler.setReportFilterValue({sFilterIdentifier: 'year',oValue:sIdSelectedValue})
			});
		}.bind(APP[APP.sClassToRun + '_instance']));
	
		$('#entry_nYear').change(function () {
			$( "#entry_nYear option:selected" ).each(function() {
	
				var sIdSelectedValue = $( this ).val();
			
				APP[APP.sClassToRun + '_instance'].oReportHandler.setReportFilterValue({sFilterIdentifier: 'year',oValue:sIdSelectedValue})
			});
		}.bind(APP[APP.sClassToRun + '_instance']));
		
		$('#entry_nStartMonth').change(function () {
			$( "#entry_nStartMonth option:selected" ).each(function() {
	
				var sIdSelectedValue = $( this ).val();
			
				APP[APP.sClassToRun + '_instance'].oReportHandler.setReportFilterValue({sFilterIdentifier: 'startmonth',oValue:sIdSelectedValue})
			});
		}.bind(APP[APP.sClassToRun + '_instance']));
		
		$('#entry_nEndMonth').change(function () {
			$( "#entry_nEndMonth option:selected" ).each(function() {
	
				var sIdSelectedValue = $( this ).val();
			
				APP[APP.sClassToRun + '_instance'].oReportHandler.setReportFilterValue({sFilterIdentifier: 'endmonth',oValue:sIdSelectedValue})
			});
		}.bind(APP[APP.sClassToRun + '_instance']));

			$('#mergeStart').click(function () {
					APP[APP.sClassToRun + '_instance'].oReportHandler.createRegisterHTMLOutput();
				}.bind(APP[APP.sClassToRun + '_instance']));
		
		$(APP[APP.sClassToRun + '_instance'].oReportHandler.oEventHandler).on('transactionarereadyformerge', function ()
		{
			$("#mergeStart").prop( "disabled", false );
		
			$('#mergeStartTD').removeClass('NSbuttonTD_Disabled').addClass('NSbuttonTD');
	
		});
	
		$(APP[APP.sClassToRun + '_instance'].oReportHandler.oEventHandler).on('transactionarenotreadyformerge', function ()
		{
			$("#mergeStart").prop( "disabled", true );
			$('#mergeStartTD').removeClass('NSbuttonTD').addClass('NSbuttonTD_Disabled');
			
		});
		
		$(APP[APP.sClassToRun + '_instance'].oReportHandler.oEventHandler).on('displayregisterstop', function ()
		{
			
			$("#mergeStart").prop( "disabled", true );
			$('#mergeStartTD').removeClass('NSbuttonTD').addClass('NSbuttonTD_Disabled');
			
		});
	
		$(APP[APP.sClassToRun + '_instance'].oReportHandler.oEventHandler).on('transactionarenotreadyformerge', function ()
		{			
			if ($('#saveStart').length > 0)
			{
				$("#saveStart").prop( "disabled", true );
			
				$('#saveStartTD').css("background-image", "linear-gradient(rgb(226, 226, 226) 2%, rgb(197, 197, 197) 100%);");
				$('#saveStartTD').removeClass('NSbuttonTD').addClass('NSbuttonTD_Disabled');
			}
		});
		
		$(APP[APP.sClassToRun + '_instance'].oReportHandler.oEventHandler).on('mergedtemplateisready', function () {
			if(!APP.bWindowsIsOnError)
			{
				$.unblockUI();
			}
		});
		
		$( "#entry_nIdSubsidiary" ).trigger( "change" );
    $( "#entry_nYear" ).trigger( "change" );
		$( "#entry_nStartMonth" ).trigger( "change" );
		$( "#entry_nEndMonth" ).trigger( "change" );
  });
		
}

		