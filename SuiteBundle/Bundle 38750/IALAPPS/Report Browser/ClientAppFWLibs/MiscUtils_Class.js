
MiscUtils = function(_P)
{
	
}

clu.cla.FW.classhelper.extend({oClassConstructor_Base: clu.cla.FW.Object,
                               oClassConstructor_Extend: MiscUtils});

// --------------------------------------------------
// Retrieve GET Parameter
// --------------------------------------------------	
MiscUtils.prototype.getURLParameter = function(_P)
{
    var _L = {};
		
		_L.sPageURL = window.location.search.substring(1);
    _L.saURLVariables = _L.sPageURL.split('&');
    for (var i = 0; i < _L.saURLVariables.length; i++)
    {
        _L.saParameterName = _L.saURLVariables[i].split('=');
        if (_L.saParameterName[0] == _P.sParam)
        {
            return _L.saParameterName[1];
        }
    }
		
		return null;
}

// --------------------------------------------------
// TODO_AR
// --------------------------------------------------	
MiscUtils.prototype.getBlockUIStandardErrorConfig = function(_P)
{
	var _L = {};
	
	return {
						message: '<div style="font-size: 14px; font-family: Arial;">We are sorry but an error occurred <input type="submit" id="refreshPageOnError" value="Reload page"></div>', 
						css: { 
										border: 'none', 
										padding: '10px', 
										backgroundColor: '#FF0000', 
										'-webkit-border-radius': '6px', 
										'border-radius': '6px', 
										opacity: .9, 
										color: '#FFF',
										left: '180px'
									},
						overlayCSS: { backgroundColor: '#FFF', 
													opacity: .8 }
					}
}

// --------------------------------------------------
// TODO_AR
// --------------------------------------------------	
MiscUtils.prototype.getBlockUIStandardLoadingConfig = function(_P)
{
	var _L = {};
	
	return {
						message: '<div style="font-size: 14px; font-family: Arial;"><img src="script=GetFileProxyURL&fileId=Resources/ajax_loader_BAR.gif" /></div>', 
						css: { 
										border: 'none', 
										padding: '10px', 
										backgroundColor: '#5C7499', 
										'-webkit-border-radius': '6px', 
										'border-radius': '6px', 
										opacity: .9, 
										color: '#FFF',
										left: '180px'
									},
						overlayCSS: { backgroundColor: '#FFF', 
													opacity: .8 }
					}
}

// --------------------------------------------------
// TODO_AR
// --------------------------------------------------	
MiscUtils.prototype.getBlockUIStandardLoadingConfigWithIco = function(_P)
{
	var _L = {};
	
	return {
						message: '<div style="font-size: 14px; font-family: Arial;"><img src="script=GetFileProxyURL&fileId=Resources/ajax_loader_BAR.gif" /></div>', 
						css: { 
										border: 'none', 
										padding: '10px', 
										backgroundColor: '#5C7499', 
										'-webkit-border-radius': '6px', 
										'border-radius': '6px', 
										opacity: .9, 
										color: '#FFF',
										left: '180px'
									},
						overlayCSS: { backgroundColor: '#FFF', 
													opacity: .8 }
					}
}

