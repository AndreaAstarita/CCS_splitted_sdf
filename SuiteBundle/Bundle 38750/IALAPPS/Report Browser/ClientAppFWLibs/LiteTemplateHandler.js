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

function getCompileFunction(sHtml)
{
	return tmpl(sHtml)
}

function getCompiledHtml(oCompileFunction, oData)
{
	return oCompileFunction(oData)
}

TaxCodeCollection = function(_P)
{
	this.oaTaxCodes = null;
}

clu.cla.FW.classhelper.extend({oClassConstructor_Base: clu.cla.FW.Object,
                               oClassConstructor_Extend: TaxCodeCollection});


TaxCodeCollection.prototype.setTaxCodes = function(_P)
{
	this.oaTaxCodes = _P.oaTaxCodes;
}

TaxCodeCollection.prototype.getTaxCodes = function(_P)
{
	if (this.oaTaxCodes != null)
	{
		return this.oaTaxCodes;
	}
	else
	{
		throw('TaxCode Not Setted')	
	}
}

