
callNetsuite = function(sFetchUrl,succFunc,errFunc)
{
	$.ajax({
				type: "GET",
				url: sFetchUrl,
				data: {},
				dataType: 'json'
			}).then(function(oaXHR){ succFunc(oaXHR) }, function(oaXHR){ errFunc()});
}

callMoreTimesNetsuite = function(sFetchUrl,succFunc,errFunc, identifier)
{
	$.ajax({
				type: "GET",
				url: sFetchUrl,
				data: {},
				dataType: 'json'
			}).then(function(oaXHR){ succFunc(identifier,oaXHR) }, function(identifier,oaXHR){ errFunc()});
}

callNetsuiteForGetFileContent = function(sFetchUrl,succFunc,errFunc)
{
	$.ajax({
				type: "GET",
				url: sFetchUrl,
				data: {},
				context: document.body
			}).then(function(oaXHR){ succFunc(oaXHR) }, function(oaXHR){ errFunc()});
}