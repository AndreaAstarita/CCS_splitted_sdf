//region General Functions
(function(){function n(n){function t(t,r,e,u,i,o){for(;i>=0&&o>i;i+=n){var a=u?u[i]:i;e=r(e,t[a],a,t)}return e}return function(r,e,u,i){e=d(e,i,4);var o=!w(r)&&m.keys(r),a=(o||r).length,c=n>0?0:a-1;return arguments.length<3&&(u=r[o?o[c]:c],c+=n),t(r,e,u,o,c,a)}}function t(n){return function(t,r,e){r=b(r,e);for(var u=null!=t&&t.length,i=n>0?0:u-1;i>=0&&u>i;i+=n)if(r(t[i],i,t))return i;return-1}}function r(n,t){var r=S.length,e=n.constructor,u=m.isFunction(e)&&e.prototype||o,i="constructor";for(m.has(n,i)&&!m.contains(t,i)&&t.push(i);r--;)i=S[r],i in n&&n[i]!==u[i]&&!m.contains(t,i)&&t.push(i)}var e=this,u=e._,i=Array.prototype,o=Object.prototype,a=Function.prototype,c=i.push,l=i.slice,f=o.toString,s=o.hasOwnProperty,p=Array.isArray,h=Object.keys,v=a.bind,g=Object.create,y=function(){},m=function(n){return n instanceof m?n:this instanceof m?void(this._wrapped=n):new m(n)};"undefined"!=typeof exports?("undefined"!=typeof module&&module.exports&&(exports=module.exports=m),exports._=m):e._=m,m.VERSION="1.8.2";var d=function(n,t,r){if(t===void 0)return n;switch(null==r?3:r){case 1:return function(r){return n.call(t,r)};case 2:return function(r,e){return n.call(t,r,e)};case 3:return function(r,e,u){return n.call(t,r,e,u)};case 4:return function(r,e,u,i){return n.call(t,r,e,u,i)}}return function(){return n.apply(t,arguments)}},b=function(n,t,r){return null==n?m.identity:m.isFunction(n)?d(n,t,r):m.isObject(n)?m.matcher(n):m.property(n)};m.iteratee=function(n,t){return b(n,t,1/0)};var x=function(n,t){return function(r){var e=arguments.length;if(2>e||null==r)return r;for(var u=1;e>u;u++)for(var i=arguments[u],o=n(i),a=o.length,c=0;a>c;c++){var l=o[c];t&&r[l]!==void 0||(r[l]=i[l])}return r}},_=function(n){if(!m.isObject(n))return{};if(g)return g(n);y.prototype=n;var t=new y;return y.prototype=null,t},j=Math.pow(2,53)-1,w=function(n){var t=n&&n.length;return"number"==typeof t&&t>=0&&j>=t};m.each=m.forEach=function(n,t,r){t=d(t,r);var e,u;if(w(n))for(e=0,u=n.length;u>e;e++)t(n[e],e,n);else{var i=m.keys(n);for(e=0,u=i.length;u>e;e++)t(n[i[e]],i[e],n)}return n},m.map=m.collect=function(n,t,r){t=b(t,r);for(var e=!w(n)&&m.keys(n),u=(e||n).length,i=Array(u),o=0;u>o;o++){var a=e?e[o]:o;i[o]=t(n[a],a,n)}return i},m.reduce=m.foldl=m.inject=n(1),m.reduceRight=m.foldr=n(-1),m.find=m.detect=function(n,t,r){var e;return e=w(n)?m.findIndex(n,t,r):m.findKey(n,t,r),e!==void 0&&e!==-1?n[e]:void 0},m.filter=m.select=function(n,t,r){var e=[];return t=b(t,r),m.each(n,function(n,r,u){t(n,r,u)&&e.push(n)}),e},m.reject=function(n,t,r){return m.filter(n,m.negate(b(t)),r)},m.every=m.all=function(n,t,r){t=b(t,r);for(var e=!w(n)&&m.keys(n),u=(e||n).length,i=0;u>i;i++){var o=e?e[i]:i;if(!t(n[o],o,n))return!1}return!0},m.some=m.any=function(n,t,r){t=b(t,r);for(var e=!w(n)&&m.keys(n),u=(e||n).length,i=0;u>i;i++){var o=e?e[i]:i;if(t(n[o],o,n))return!0}return!1},m.contains=m.includes=m.include=function(n,t,r){return w(n)||(n=m.values(n)),m.indexOf(n,t,"number"==typeof r&&r)>=0},m.invoke=function(n,t){var r=l.call(arguments,2),e=m.isFunction(t);return m.map(n,function(n){var u=e?t:n[t];return null==u?u:u.apply(n,r)})},m.pluck=function(n,t){return m.map(n,m.property(t))},m.where=function(n,t){return m.filter(n,m.matcher(t))},m.findWhere=function(n,t){return m.find(n,m.matcher(t))},m.max=function(n,t,r){var e,u,i=-1/0,o=-1/0;if(null==t&&null!=n){n=w(n)?n:m.values(n);for(var a=0,c=n.length;c>a;a++)e=n[a],e>i&&(i=e)}else t=b(t,r),m.each(n,function(n,r,e){u=t(n,r,e),(u>o||u===-1/0&&i===-1/0)&&(i=n,o=u)});return i},m.min=function(n,t,r){var e,u,i=1/0,o=1/0;if(null==t&&null!=n){n=w(n)?n:m.values(n);for(var a=0,c=n.length;c>a;a++)e=n[a],i>e&&(i=e)}else t=b(t,r),m.each(n,function(n,r,e){u=t(n,r,e),(o>u||1/0===u&&1/0===i)&&(i=n,o=u)});return i},m.shuffle=function(n){for(var t,r=w(n)?n:m.values(n),e=r.length,u=Array(e),i=0;e>i;i++)t=m.random(0,i),t!==i&&(u[i]=u[t]),u[t]=r[i];return u},m.sample=function(n,t,r){return null==t||r?(w(n)||(n=m.values(n)),n[m.random(n.length-1)]):m.shuffle(n).slice(0,Math.max(0,t))},m.sortBy=function(n,t,r){return t=b(t,r),m.pluck(m.map(n,function(n,r,e){return{value:n,index:r,criteria:t(n,r,e)}}).sort(function(n,t){var r=n.criteria,e=t.criteria;if(r!==e){if(r>e||r===void 0)return 1;if(e>r||e===void 0)return-1}return n.index-t.index}),"value")};var A=function(n){return function(t,r,e){var u={};return r=b(r,e),m.each(t,function(e,i){var o=r(e,i,t);n(u,e,o)}),u}};m.groupBy=A(function(n,t,r){m.has(n,r)?n[r].push(t):n[r]=[t]}),m.indexBy=A(function(n,t,r){n[r]=t}),m.countBy=A(function(n,t,r){m.has(n,r)?n[r]++:n[r]=1}),m.toArray=function(n){return n?m.isArray(n)?l.call(n):w(n)?m.map(n,m.identity):m.values(n):[]},m.size=function(n){return null==n?0:w(n)?n.length:m.keys(n).length},m.partition=function(n,t,r){t=b(t,r);var e=[],u=[];return m.each(n,function(n,r,i){(t(n,r,i)?e:u).push(n)}),[e,u]},m.first=m.head=m.take=function(n,t,r){return null==n?void 0:null==t||r?n[0]:m.initial(n,n.length-t)},m.initial=function(n,t,r){return l.call(n,0,Math.max(0,n.length-(null==t||r?1:t)))},m.last=function(n,t,r){return null==n?void 0:null==t||r?n[n.length-1]:m.rest(n,Math.max(0,n.length-t))},m.rest=m.tail=m.drop=function(n,t,r){return l.call(n,null==t||r?1:t)},m.compact=function(n){return m.filter(n,m.identity)};var k=function(n,t,r,e){for(var u=[],i=0,o=e||0,a=n&&n.length;a>o;o++){var c=n[o];if(w(c)&&(m.isArray(c)||m.isArguments(c))){t||(c=k(c,t,r));var l=0,f=c.length;for(u.length+=f;f>l;)u[i++]=c[l++]}else r||(u[i++]=c)}return u};m.flatten=function(n,t){return k(n,t,!1)},m.without=function(n){return m.difference(n,l.call(arguments,1))},m.uniq=m.unique=function(n,t,r,e){if(null==n)return[];m.isBoolean(t)||(e=r,r=t,t=!1),null!=r&&(r=b(r,e));for(var u=[],i=[],o=0,a=n.length;a>o;o++){var c=n[o],l=r?r(c,o,n):c;t?(o&&i===l||u.push(c),i=l):r?m.contains(i,l)||(i.push(l),u.push(c)):m.contains(u,c)||u.push(c)}return u},m.union=function(){return m.uniq(k(arguments,!0,!0))},m.intersection=function(n){if(null==n)return[];for(var t=[],r=arguments.length,e=0,u=n.length;u>e;e++){var i=n[e];if(!m.contains(t,i)){for(var o=1;r>o&&m.contains(arguments[o],i);o++);o===r&&t.push(i)}}return t},m.difference=function(n){var t=k(arguments,!0,!0,1);return m.filter(n,function(n){return!m.contains(t,n)})},m.zip=function(){return m.unzip(arguments)},m.unzip=function(n){for(var t=n&&m.max(n,"length").length||0,r=Array(t),e=0;t>e;e++)r[e]=m.pluck(n,e);return r},m.object=function(n,t){for(var r={},e=0,u=n&&n.length;u>e;e++)t?r[n[e]]=t[e]:r[n[e][0]]=n[e][1];return r},m.indexOf=function(n,t,r){var e=0,u=n&&n.length;if("number"==typeof r)e=0>r?Math.max(0,u+r):r;else if(r&&u)return e=m.sortedIndex(n,t),n[e]===t?e:-1;if(t!==t)return m.findIndex(l.call(n,e),m.isNaN);for(;u>e;e++)if(n[e]===t)return e;return-1},m.lastIndexOf=function(n,t,r){var e=n?n.length:0;if("number"==typeof r&&(e=0>r?e+r+1:Math.min(e,r+1)),t!==t)return m.findLastIndex(l.call(n,0,e),m.isNaN);for(;--e>=0;)if(n[e]===t)return e;return-1},m.findIndex=t(1),m.findLastIndex=t(-1),m.sortedIndex=function(n,t,r,e){r=b(r,e,1);for(var u=r(t),i=0,o=n.length;o>i;){var a=Math.floor((i+o)/2);r(n[a])<u?i=a+1:o=a}return i},m.range=function(n,t,r){arguments.length<=1&&(t=n||0,n=0),r=r||1;for(var e=Math.max(Math.ceil((t-n)/r),0),u=Array(e),i=0;e>i;i++,n+=r)u[i]=n;return u};var O=function(n,t,r,e,u){if(!(e instanceof t))return n.apply(r,u);var i=_(n.prototype),o=n.apply(i,u);return m.isObject(o)?o:i};m.bind=function(n,t){if(v&&n.bind===v)return v.apply(n,l.call(arguments,1));if(!m.isFunction(n))throw new TypeError("Bind must be called on a function");var r=l.call(arguments,2),e=function(){return O(n,e,t,this,r.concat(l.call(arguments)))};return e},m.partial=function(n){var t=l.call(arguments,1),r=function(){for(var e=0,u=t.length,i=Array(u),o=0;u>o;o++)i[o]=t[o]===m?arguments[e++]:t[o];for(;e<arguments.length;)i.push(arguments[e++]);return O(n,r,this,this,i)};return r},m.bindAll=function(n){var t,r,e=arguments.length;if(1>=e)throw new Error("bindAll must be passed function names");for(t=1;e>t;t++)r=arguments[t],n[r]=m.bind(n[r],n);return n},m.memoize=function(n,t){var r=function(e){var u=r.cache,i=""+(t?t.apply(this,arguments):e);return m.has(u,i)||(u[i]=n.apply(this,arguments)),u[i]};return r.cache={},r},m.delay=function(n,t){var r=l.call(arguments,2);return setTimeout(function(){return n.apply(null,r)},t)},m.defer=m.partial(m.delay,m,1),m.throttle=function(n,t,r){var e,u,i,o=null,a=0;r||(r={});var c=function(){a=r.leading===!1?0:m.now(),o=null,i=n.apply(e,u),o||(e=u=null)};return function(){var l=m.now();a||r.leading!==!1||(a=l);var f=t-(l-a);return e=this,u=arguments,0>=f||f>t?(o&&(clearTimeout(o),o=null),a=l,i=n.apply(e,u),o||(e=u=null)):o||r.trailing===!1||(o=setTimeout(c,f)),i}},m.debounce=function(n,t,r){var e,u,i,o,a,c=function(){var l=m.now()-o;t>l&&l>=0?e=setTimeout(c,t-l):(e=null,r||(a=n.apply(i,u),e||(i=u=null)))};return function(){i=this,u=arguments,o=m.now();var l=r&&!e;return e||(e=setTimeout(c,t)),l&&(a=n.apply(i,u),i=u=null),a}},m.wrap=function(n,t){return m.partial(t,n)},m.negate=function(n){return function(){return!n.apply(this,arguments)}},m.compose=function(){var n=arguments,t=n.length-1;return function(){for(var r=t,e=n[t].apply(this,arguments);r--;)e=n[r].call(this,e);return e}},m.after=function(n,t){return function(){return--n<1?t.apply(this,arguments):void 0}},m.before=function(n,t){var r;return function(){return--n>0&&(r=t.apply(this,arguments)),1>=n&&(t=null),r}},m.once=m.partial(m.before,2);var F=!{toString:null}.propertyIsEnumerable("toString"),S=["valueOf","isPrototypeOf","toString","propertyIsEnumerable","hasOwnProperty","toLocaleString"];m.keys=function(n){if(!m.isObject(n))return[];if(h)return h(n);var t=[];for(var e in n)m.has(n,e)&&t.push(e);return F&&r(n,t),t},m.allKeys=function(n){if(!m.isObject(n))return[];var t=[];for(var e in n)t.push(e);return F&&r(n,t),t},m.values=function(n){for(var t=m.keys(n),r=t.length,e=Array(r),u=0;r>u;u++)e[u]=n[t[u]];return e},m.mapObject=function(n,t,r){t=b(t,r);for(var e,u=m.keys(n),i=u.length,o={},a=0;i>a;a++)e=u[a],o[e]=t(n[e],e,n);return o},m.pairs=function(n){for(var t=m.keys(n),r=t.length,e=Array(r),u=0;r>u;u++)e[u]=[t[u],n[t[u]]];return e},m.invert=function(n){for(var t={},r=m.keys(n),e=0,u=r.length;u>e;e++)t[n[r[e]]]=r[e];return t},m.functions=m.methods=function(n){var t=[];for(var r in n)m.isFunction(n[r])&&t.push(r);return t.sort()},m.extend=x(m.allKeys),m.extendOwn=m.assign=x(m.keys),m.findKey=function(n,t,r){t=b(t,r);for(var e,u=m.keys(n),i=0,o=u.length;o>i;i++)if(e=u[i],t(n[e],e,n))return e},m.pick=function(n,t,r){var e,u,i={},o=n;if(null==o)return i;m.isFunction(t)?(u=m.allKeys(o),e=d(t,r)):(u=k(arguments,!1,!1,1),e=function(n,t,r){return t in r},o=Object(o));for(var a=0,c=u.length;c>a;a++){var l=u[a],f=o[l];e(f,l,o)&&(i[l]=f)}return i},m.omit=function(n,t,r){if(m.isFunction(t))t=m.negate(t);else{var e=m.map(k(arguments,!1,!1,1),String);t=function(n,t){return!m.contains(e,t)}}return m.pick(n,t,r)},m.defaults=x(m.allKeys,!0),m.clone=function(n){return m.isObject(n)?m.isArray(n)?n.slice():m.extend({},n):n},m.tap=function(n,t){return t(n),n},m.isMatch=function(n,t){var r=m.keys(t),e=r.length;if(null==n)return!e;for(var u=Object(n),i=0;e>i;i++){var o=r[i];if(t[o]!==u[o]||!(o in u))return!1}return!0};var E=function(n,t,r,e){if(n===t)return 0!==n||1/n===1/t;if(null==n||null==t)return n===t;n instanceof m&&(n=n._wrapped),t instanceof m&&(t=t._wrapped);var u=f.call(n);if(u!==f.call(t))return!1;switch(u){case"[object RegExp]":case"[object String]":return""+n==""+t;case"[object Number]":return+n!==+n?+t!==+t:0===+n?1/+n===1/t:+n===+t;case"[object Date]":case"[object Boolean]":return+n===+t}var i="[object Array]"===u;if(!i){if("object"!=typeof n||"object"!=typeof t)return!1;var o=n.constructor,a=t.constructor;if(o!==a&&!(m.isFunction(o)&&o instanceof o&&m.isFunction(a)&&a instanceof a)&&"constructor"in n&&"constructor"in t)return!1}r=r||[],e=e||[];for(var c=r.length;c--;)if(r[c]===n)return e[c]===t;if(r.push(n),e.push(t),i){if(c=n.length,c!==t.length)return!1;for(;c--;)if(!E(n[c],t[c],r,e))return!1}else{var l,s=m.keys(n);if(c=s.length,m.keys(t).length!==c)return!1;for(;c--;)if(l=s[c],!m.has(t,l)||!E(n[l],t[l],r,e))return!1}return r.pop(),e.pop(),!0};m.isEqual=function(n,t){return E(n,t)},m.isEmpty=function(n){return null==n?!0:w(n)&&(m.isArray(n)||m.isString(n)||m.isArguments(n))?0===n.length:0===m.keys(n).length},m.isElement=function(n){return!(!n||1!==n.nodeType)},m.isArray=p||function(n){return"[object Array]"===f.call(n)},m.isObject=function(n){var t=typeof n;return"function"===t||"object"===t&&!!n},m.each(["Arguments","Function","String","Number","Date","RegExp","Error"],function(n){m["is"+n]=function(t){return f.call(t)==="[object "+n+"]"}}),m.isArguments(arguments)||(m.isArguments=function(n){return m.has(n,"callee")}),"function"!=typeof/./&&"object"!=typeof Int8Array&&(m.isFunction=function(n){return"function"==typeof n||!1}),m.isFinite=function(n){return isFinite(n)&&!isNaN(parseFloat(n))},m.isNaN=function(n){return m.isNumber(n)&&n!==+n},m.isBoolean=function(n){return n===!0||n===!1||"[object Boolean]"===f.call(n)},m.isNull=function(n){return null===n},m.isUndefined=function(n){return n===void 0},m.has=function(n,t){return null!=n&&s.call(n,t)},m.noConflict=function(){return e._=u,this},m.identity=function(n){return n},m.constant=function(n){return function(){return n}},m.noop=function(){},m.property=function(n){return function(t){return null==t?void 0:t[n]}},m.propertyOf=function(n){return null==n?function(){}:function(t){return n[t]}},m.matcher=m.matches=function(n){return n=m.extendOwn({},n),function(t){return m.isMatch(t,n)}},m.times=function(n,t,r){var e=Array(Math.max(0,n));t=d(t,r,1);for(var u=0;n>u;u++)e[u]=t(u);return e},m.random=function(n,t){return null==t&&(t=n,n=0),n+Math.floor(Math.random()*(t-n+1))},m.now=Date.now||function(){return(new Date).getTime()};var M={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#x27;","`":"&#x60;"},N=m.invert(M),I=function(n){var t=function(t){return n[t]},r="(?:"+m.keys(n).join("|")+")",e=RegExp(r),u=RegExp(r,"g");return function(n){return n=null==n?"":""+n,e.test(n)?n.replace(u,t):n}};m.escape=I(M),m.unescape=I(N),m.result=function(n,t,r){var e=null==n?void 0:n[t];return e===void 0&&(e=r),m.isFunction(e)?e.call(n):e};var B=0;m.uniqueId=function(n){var t=++B+"";return n?n+t:t},m.templateSettings={evaluate:/<%([\s\S]+?)%>/g,interpolate:/<%=([\s\S]+?)%>/g,escape:/<%-([\s\S]+?)%>/g};var T=/(.)^/,R={"'":"'","\\":"\\","\r":"r","\n":"n","\u2028":"u2028","\u2029":"u2029"},q=/\\|'|\r|\n|\u2028|\u2029/g,K=function(n){return"\\"+R[n]};m.template=function(n,t,r){!t&&r&&(t=r),t=m.defaults({},t,m.templateSettings);var e=RegExp([(t.escape||T).source,(t.interpolate||T).source,(t.evaluate||T).source].join("|")+"|$","g"),u=0,i="__p+='";n.replace(e,function(t,r,e,o,a){return i+=n.slice(u,a).replace(q,K),u=a+t.length,r?i+="'+\n((__t=("+r+"))==null?'':_.escape(__t))+\n'":e?i+="'+\n((__t=("+e+"))==null?'':__t)+\n'":o&&(i+="';\n"+o+"\n__p+='"),t}),i+="';\n",t.variable||(i="with(obj||{}){\n"+i+"}\n"),i="var __t,__p='',__j=Array.prototype.join,"+"print=function(){__p+=__j.call(arguments,'');};\n"+i+"return __p;\n";try{var o=new Function(t.variable||"obj","_",i)}catch(a){throw a.source=i,a}var c=function(n){return o.call(this,n,m)},l=t.variable||"obj";return c.source="function("+l+"){\n"+i+"}",c},m.chain=function(n){var t=m(n);return t._chain=!0,t};var z=function(n,t){return n._chain?m(t).chain():t};m.mixin=function(n){m.each(m.functions(n),function(t){var r=m[t]=n[t];m.prototype[t]=function(){var n=[this._wrapped];return c.apply(n,arguments),z(this,r.apply(m,n))}})},m.mixin(m),m.each(["pop","push","reverse","shift","sort","splice","unshift"],function(n){var t=i[n];m.prototype[n]=function(){var r=this._wrapped;return t.apply(r,arguments),"shift"!==n&&"splice"!==n||0!==r.length||delete r[0],z(this,r)}}),m.each(["concat","join","slice"],function(n){var t=i[n];m.prototype[n]=function(){return z(this,t.apply(this._wrapped,arguments))}}),m.prototype.value=function(){return this._wrapped},m.prototype.valueOf=m.prototype.toJSON=m.prototype.value,m.prototype.toString=function(){return""+this._wrapped},"function"==typeof define&&define.amd&&define("underscore",[],function(){return m})}).call(this);
var module = {id:''};

var _getAllResultsFromASearch = function (oSearch, schedScriptHandler, enableLogs) {
	var oaResults = [];
	var oaTmpResults = [];
	var oResultSet = oSearch.runSearch();
	oSearch = null;

	var nTotPagineEstratte = 0;
	do
	{
		if (enableLogs) {
			nlapiLogExecution('AUDIT', module.id + ' - [getAllResultsFromASearch]', 'Start Getting results for page: ' + nTotPagineEstratte);
		}
		oaTmpResults = oResultSet.getResults(nTotPagineEstratte * 1000,
			(nTotPagineEstratte + 1) * 1000);

		if (oaTmpResults == null) {
			oaTmpResults = [];
		}

		oaResults = oaResults.concat(oaTmpResults);
		nTotPagineEstratte++;
		if (typeof(schedScriptHandler) != 'undefined' && schedScriptHandler != null) {
			schedScriptHandler.checkIfICanContinueOrRescheduleScript();
		}
		if (enableLogs) {
			nlapiLogExecution('AUDIT', module.id + ' - [getAllResultsFromASearch]', 'End, got results for page: ' + nTotPagineEstratte);
		}
	}
	while (oaTmpResults.length >= 1000);
	oResultSet = null;
	return oaResults;
};

var _getResults = function (p) {
	if (p) {
		var recordtype = p.rectype || null,
			searchid = p.ssid || null,
			fieldmap = p.fields || null,
			SearchFilters = p.filters || null,
			schedScriptHandler = p.scheduledScriptHandler || null,
			formulaFieldsId = p.formulafields || null,
			additionalCols = p.cols || null,
			enableLogs = p.enableLogs || null;
	} else {
		throw 'function _getResults error: no object parameter has been defined'
	}
	if (enableLogs) {
		nlapiLogExecution('DEBUG', module.id + ' - [getResults]', 'parameters: ' + JSON.stringify(p));
	}

	var Srch;
	if (!searchid && (!additionalCols || !recordtype)) {
		throw 'function _getResults error: ssid parameter and (cols or rectype) are not defined'
	} else {
		var logLevel = 'DEBUG';
		if(enableLogs){
			logLevel = 'AUDIT'
		}
		if (searchid) {
			nlapiLogExecution(logLevel, module.id + ' - [getResults]', 'Loading searchid: ' + searchid);
			Srch = nlapiLoadSearch(recordtype, searchid);
		} else {
			nlapiLogExecution(logLevel, module.id + ' - [getResults]', 'Creating searchid: ' + recordtype);
			Srch = nlapiCreateSearch(recordtype, null, null)
		}
	}

	var LibLog = false;

	var newColumns = [];
	var col_name, col_join, col_summary;

	if (additionalCols) {
		for (var i = 0; i < additionalCols.length; i++) {
			col_join = null;
			col_summary = null;

			col_name = additionalCols[i].name;

			if (additionalCols[i].join) {
				col_join = additionalCols[i].join;
			}

			if (additionalCols[i].summary) {
				col_summary = additionalCols[i].summary;
			}

			newColumns.push(new nlobjSearchColumn(col_name, col_join, col_summary));
		}

		if (newColumns.length > 0) {
			Srch.addColumns(newColumns);
		}

	}
	// Call addColumns to add  columns to the existing search


	if (SearchFilters) {
		if (typeof SearchFilters.length != 'undefined') {
			Srch.addFilters(SearchFilters);
		}
		else {
			if (SearchFilters instanceof nlobjSearchFilter){
				Srch.addFilters([SearchFilters]);
			}
			if (typeof SearchFilters.expr != 'undefined') {
				Srch.setFilterExpression(SearchFilters.expr);
			}
		}
	}

	if (typeof __CloneSearchForDebugFilters != 'undefined') {

		if (typeof __CloneSearchForDebugFilters[searchid] != 'undefined') {

			var ClonedSrch = nlapiCreateSearch(Srch.getSearchType(), null, Srch.getColumns());

			var SrchFilterExpression = Srch.getFilterExpression();

			if (SearchFilters) {
				if (typeof SearchFilters.length != 'undefined') {
					ClonedSrch.addFilters(SearchFilters);
				}
				else {
					if (SearchFilters instanceof nlobjSearchFilter){
						ClonedSrch.addFilters([SearchFilters]);
					}
					if (typeof SearchFilters.expr != 'undefined') {
						ClonedSrch.setFilterExpression(SearchFilters.expr);
					}
				}
			}


			var newSearchName = searchid + '_' + getRandString(6, '#A');
			ClonedSrch.saveSearch(newSearchName, 'customsearch_' + getRandString(6, '#a'));
		}
	}

	var Rst = _getAllResultsFromASearch(Srch, schedScriptHandler);

	if (!fieldmap && Rst.length > 0) {
		var fields = Rst[0].getAllColumns();

		fieldmap = [];
		var crossColumnsCounter = 0;
		var ColumnsObjsMap = {};
		for (var i = 0; i < fields.length; i++) {

			var fielddefinition = {};
			if (fields[i].getFormula() && fields[i].getFormula() != '') {
				fielddefinition.formula = fields[i].getFormula();
			}
			if (fields[i].getFunction() && fields[i].getFunction() != '') {
				fielddefinition.function = fields[i].getFunction();
			}
			if (fields[i].getLabel() && fields[i].getLabel() != '') {
				fielddefinition.label = fields[i].getLabel();
			}
			var prefixForFormula = '';
			if (fielddefinition.formula) {
				prefixForFormula = 'formula_' + crossColumnsCounter;
				if (formulaFieldsId) {
					if (typeof formulaFieldsId[prefixForFormula] != 'undefined')
						prefixForFormula = formulaFieldsId[prefixForFormula];
				}

				crossColumnsCounter++;
				ColumnsObjsMap[prefixForFormula] = fields[i];
			}

			if (prefixForFormula) {
				fielddefinition.mapto = prefixForFormula;
				fielddefinition.prefixForFormula = prefixForFormula;
			}
			else {
				if (fields[i].getJoin() && fields[i].getJoin() != '') {
					fielddefinition.mapto = fields[i].getJoin() + '_' + fields[i].getName();
				}
				else {
					fielddefinition.mapto = fields[i].getName();
				}

				if (formulaFieldsId) {
					if (typeof formulaFieldsId[fielddefinition.mapto] != 'undefined')
						fielddefinition.mapto = formulaFieldsId[fielddefinition.mapto];
				}

				fielddefinition.prefixForFormula = '';
			}

			var crossColumnsCounterForSameIdFields = 0;
			for (var j = 0; j < fieldmap.length; j++) {
				if (fieldmap[j].mapto == fielddefinition.mapto) {
					fielddefinition.mapto = fielddefinition.mapto + '_' + crossColumnsCounterForSameIdFields;
					crossColumnsCounterForSameIdFields++;
					break;
				}
			}

			fielddefinition.getfrom = fields[i].getName();
			if (fields[i].getJoin() && fields[i].getJoin() != '') {
				fielddefinition.join = fields[i].getJoin();
			}
			if (fields[i].getSummary() && fields[i].getSummary() != '') {
				fielddefinition.aggrcriteria = fields[i].getSummary();
			}
			fieldmap.push(fielddefinition)
		}
	}

	var mappedRecords = _.map(Rst, function (Record, index) {
		var MappedRecord = {};
		var field;

		for (var i = 0; i < fieldmap.length; i++) {
			field = fieldmap[i];

			if (field.prefixForFormula) {
				MappedRecord[field.mapto] = Record.getValue(ColumnsObjsMap[field.prefixForFormula]);
			}
			else {
				if (typeof field.gettype != 'undefined') {
					if (field.gettype == 'text') {
						MappedRecord[field.mapto] = Record.getText(field.getfrom, field.join || null, field.aggrcriteria || null);
					}
					else {
						MappedRecord[field.mapto] = Record.getValue(field.getfrom, field.join || null, field.aggrcriteria || null);
						if (Record.getText(field.getfrom, field.join || null, field.aggrcriteria || null)) {
							MappedRecord[field.mapto + '_text'] = Record.getText(field.getfrom, field.join || null, field.aggrcriteria || null);
						}
					}
				}
				else {
					MappedRecord[field.mapto] = Record.getValue(field.getfrom, field.join || null, field.aggrcriteria || null);
					if (Record.getText(field.getfrom, field.join || null, field.aggrcriteria || null)) {
						MappedRecord[field.mapto + '_text'] = Record.getText(field.getfrom, field.join || null, field.aggrcriteria || null);
					}
				}
			}
		}

		MappedRecord['recordType'] = Record.getRecordType();
		MappedRecord['id'] = Record.getId();

		return MappedRecord;

	});
	if (enableLogs) {
		nlapiLogExecution('AUDIT', module.id + ' - [getResults]', 'End MappedRecord.length: ' + mappedRecords.length);
	}

	return mappedRecords;
};


var parseUTC_ISO8601 = function(param) {
	var sStringDate = param.sStringDate;
	if (sStringDate == null)
	{
		sStringDate = '';
	}
	if (sStringDate.length != param.sFormat.length)
	{
		throw 'La data specificata (__X__) non e\' nel formato UTC ISO8601 - sStringDate:' + sStringDate;
	}

	// trying parsing
	var oDate = null;
	switch (param.sFormat)
	{
		// -------------------------------------------------
		case 'yyyy-MM-ddTHH:mm:ssZ':
			var nAnno = parseInt(sStringDate.substr(0, 4), 10);
			var nMese = parseInt(sStringDate.substr(5, 2), 10);
			var nGiorno = parseInt(sStringDate.substr(8, 2), 10);
			var nOre = parseInt(sStringDate.substr(11, 2), 10);
			var nMinuti = parseInt(sStringDate.substr(14, 2), 10);
			var nSecondi = parseInt(sStringDate.substr(17, 2), 10);
			oDate = new Date(Date.UTC(nAnno,
				nMese-1,
				nGiorno,
				nOre,
				nMinuti,
				nSecondi));
			break;

		// -------------------------------------------------
		case 'yyyy-MM-ddTHH:mm:ss.SSSZ':
			var nAnno = parseInt(sStringDate.substr(0, 4), 10);
			var nMese = parseInt(sStringDate.substr(5, 2), 10);
			var nGiorno = parseInt(sStringDate.substr(8, 2), 10);
			var nOre = parseInt(sStringDate.substr(11, 2), 10);
			var nMinuti = parseInt(sStringDate.substr(14, 2), 10);
			var nSecondi = parseInt(sStringDate.substr(17, 2), 10);
			var nMillisecondi = parseInt(sStringDate.substr(20, 3), 10);
			var oDate = new Date(Date.UTC(nAnno,
				nMese-1,
				nGiorno,
				nOre,
				nMinuti,
				nSecondi,
				nMillisecondi));
			break;

		// -------------------------------------------------
		default:
			throw 'Il formato specificato per interpretare la data (__X__) non e\' di tipo valido per lo standard UTC ISO8601 - sFormat: ' + param.sFormat;
			break;
	}

	return oDate;
}

var utf8_decode = function( str_data ) {
	// http://kevin.vanzonneveld.net
	// +   original by: Webtoolkit.info (http://www.webtoolkit.info/)
	// +      input by: Aman Gupta
	// +   improved by: Kevin van Zonneveld (http://kevin.vanzonneveld.net)
	// +   improved by: Norman "zEh" Fuchs
	// +   bugfixed by: hitwork
	// +   bugfixed by: Onno Marsman
	// +      input by: Brett Zamir (http://brett-zamir.me)
	// +   bugfixed by: Kevin van Zonneveld (http://kevin.vanzonneveld.net)
	// *     example 1: utf8_decode('Kevin van Zonneveld');
	// *     returns 1: 'Kevin van Zonneveld'

	var tmp_arr = [], i = 0, ac = 0, c1 = 0, c2 = 0, c3 = 0;

	str_data += '';

	while ( i < str_data.length ) {
		c1 = str_data.charCodeAt(i);
		if (c1 < 128) {
			tmp_arr[ac++] = String.fromCharCode(c1);
			i++;
		} else if ((c1 > 191) && (c1 < 224)) {
			c2 = str_data.charCodeAt(i+1);
			tmp_arr[ac++] = String.fromCharCode(((c1 & 31) << 6) | (c2 & 63));
			i += 2;
		} else {
			c2 = str_data.charCodeAt(i+1);
			c3 = str_data.charCodeAt(i+2);
			tmp_arr[ac++] = String.fromCharCode(((c1 & 15) << 12) | ((c2 & 63) << 6) | (c3 & 63));
			i += 3;
		}
	}

	return tmp_arr.join('');
}
var utf8_encode = function( argString ) {
	// http://kevin.vanzonneveld.net
	// +   original by: Webtoolkit.info (http://www.webtoolkit.info/)
	// +   improved by: Kevin van Zonneveld (http://kevin.vanzonneveld.net)
	// +   improved by: sowberry
	// +    tweaked by: Jack
	// +   bugfixed by: Onno Marsman
	// +   improved by: Yves Sucaet
	// +   bugfixed by: Onno Marsman
	// +   bugfixed by: Ulrich
	// *     example 1: utf8_encode('Kevin van Zonneveld');
	// *     returns 1: 'Kevin van Zonneveld'

	var string = (argString+''); // .replace(/\r\n/g, "\n").replace(/\r/g, "\n");

	var utftext = "";
	var start, end;
	var stringl = 0;

	start = end = 0;
	stringl = string.length;
	for (var n = 0; n < stringl; n++) {
		var c1 = string.charCodeAt(n);
		var enc = null;

		if (c1 < 128) {
			end++;
		} else if (c1 > 127 && c1 < 2048) {
			enc = String.fromCharCode((c1 >> 6) | 192) + String.fromCharCode((c1 & 63) | 128);
		} else {
			enc = String.fromCharCode((c1 >> 12) | 224) + String.fromCharCode(((c1 >> 6) & 63) | 128) + String.fromCharCode((c1 & 63) | 128);
		}
		if (enc !== null) {
			if (end > start) {
				utftext += string.substring(start, end);
			}
			utftext += enc;
			start = end = n+1;
		}
	}

	if (end > start) {
		utftext += string.substring(start, string.length);
	}

	return utftext;
}

var serialize = function(mixed_value) {
	// http://kevin.vanzonneveld.net
	// +   original by: Arpad Ray (mailto:arpad@php.net)
	// +   improved by: Dino
	// +   bugfixed by: Andrej Pavlovic
	// +   bugfixed by: Garagoth
	// +      input by: DtTvB (http://dt.in.th/2008-09-16.string-length-in-bytes.html)
	// +   bugfixed by: Russell Walker (http://www.nbill.co.uk/)
	// +   bugfixed by: Jamie Beck (http://www.terabit.ca/)
	// +      input by: Martin (http://www.erlenwiese.de/)
	// +   bugfixed by: Kevin van Zonneveld (http://kevin.vanzonneveld.net)
	// +   improved by: Alessio Vezza -> differenziata gestione array/object
	// -    depends on: utf8_encode
	// %          note: We feel the main purpose of this function should be to ease the transport of data between php & js
	// %          note: Aiming for PHP-compatibility, we have to translate objects to arrays
	// *     example 1: serialize(['Kevin', 'van', 'Zonneveld']);
	// *     returns 1: 'a:3:{i:0;s:5:"Kevin";i:1;s:3:"van";i:2;s:9:"Zonneveld";}'
	// *     example 2: serialize({firstName: 'Kevin', midName: 'van', surName: 'Zonneveld'});
	// *     returns 2: 'a:3:{s:9:"firstName";s:5:"Kevin";s:7:"midName";s:3:"van";s:7:"surName";s:9:"Zonneveld";}'

	var _getType = function (inp) {
		var type = typeof inp, match;
		var key;
		if (type == 'object' && !inp) {
			return 'null';
		}
		if (type == "object") {
			if (!inp.constructor) {
				return 'object';
			}
			var cons = inp.constructor.toString();
			match = cons.match(/(\w+)\(/);
			if (match) {
				cons = match[1].toLowerCase();
			}
			var types = ["boolean", "number", "string", "array", "date"];
			for (key in types) {
				if (cons == types[key]) {
					type = types[key];
					break;
				}
			}
		}
		return type;
	};
	var type = _getType(mixed_value);
	var val, ktype = '';

	switch (type) {
		case "function":
			val = "";
			break;
		case "boolean":
			val = "b:" + (mixed_value ? "1" : "0");
			break;
		case "number":
			val = (Math.round(mixed_value) == mixed_value ? "i" : "d") + ":" + mixed_value;
			break;
		case "string":
			mixed_value = utf8_encode(mixed_value);
			val = "s:" + encodeURIComponent(mixed_value).replace(/%../g, 'x').length + ":\"" + mixed_value + "\"";
			break;
		case "date":
			var oDate = mixed_value;
			var nAnno = oDate.getUTCFullYear();
			var nMese = oDate.getUTCMonth() + 1;
			var nGiorno = oDate.getUTCDate();
			var nOre = oDate.getUTCHours();
			var nMinuti = oDate.getUTCMinutes();
			var nSecondi = oDate.getUTCSeconds();
			var nMilliSecondi = oDate.getUTCMilliseconds();
			mixed_value = ('0000' + nAnno).slice(-4)
				+ '-' + ('00' + nMese).slice(-2)
				+ '-' + ('00' + nGiorno).slice(-2)
				+ 'T' + ('00' + nOre).slice(-2)
				+ ':' + ('00' + nMinuti).slice(-2)
				+ ':' + ('00' + nSecondi).slice(-2)
				+ '.' + ('000' + nMilliSecondi).slice(-3)
				+ 'Z';
			val = "D:" + mixed_value.length + ":\"" + mixed_value + "\"";
			break;
		case "array":
		case "object":
			val = "a";
			if (type == "object")
			{
				val = "o";
			}
			/*
            if (type == "object") {
                var objname = mixed_value.constructor.toString().match(/(\w+)\(\)/);
                if (objname == undefined) {
                    return;
                }
                objname[1] = this.serialize(objname[1]);
                val = "O" + objname[1].substring(1, objname[1].length - 1);
            }
            */
			var count = 0;
			var vals = "";
			var okey;
			var key;
			for (key in mixed_value) {
				ktype = _getType(mixed_value[key]);
				if (ktype == "function") {
					continue;
				}

				okey = (key.match(/^[0-9]+$/) ? parseInt(key, 10) : key);
				vals += serialize(okey) +
					serialize(mixed_value[key]);
				count++;
			}
			val += ":" + count + ":{" + vals + "}";
			break;
		case "undefined": // Fall-through
		default: // if the JS object has a property which contains a null value, the string cannot be unserialized by PHP
			val = "N";
			break;
	}
	if (type != "object" && type != "array") {
		val += ";";
	}
	return val;
}
var unserialize = function(data) {
	// http://kevin.vanzonneveld.net
	// +     original by: Arpad Ray (mailto:arpad@php.net)
	// +     improved by: Pedro Tainha (http://www.pedrotainha.com)
	// +     bugfixed by: dptr1988
	// +      revised by: d3x
	// +     improved by: Kevin van Zonneveld (http://kevin.vanzonneveld.net)
	// +        input by: Brett Zamir (http://brett-zamir.me)
	// +     improved by: Kevin van Zonneveld (http://kevin.vanzonneveld.net)
	// +     improved by: Chris
	// +     improved by: James
	// +        input by: Martin (http://www.erlenwiese.de/)
	// +     bugfixed by: Kevin van Zonneveld (http://kevin.vanzonneveld.net)
	// +     improved by: Le Torbi
	// +     input by: kilops
	// +     bugfixed by: Brett Zamir (http://brett-zamir.me)
	// +     improved by: Alessio Vezza -> differenziata gestione array/object
	// +     improved by: Alessio Vezza -> se data e' vuoto, restituisco subito null
	// -      depends on: utf8_decode
	// %            note: We feel the main purpose of this function should be to ease the transport of data between php & js
	// %            note: Aiming for PHP-compatibility, we have to translate objects to arrays
	// *       example 1: unserialize('a:3:{i:0;s:5:"Kevin";i:1;s:3:"van";i:2;s:9:"Zonneveld";}');
	// *       returns 1: ['Kevin', 'van', 'Zonneveld']
	// *       example 2: unserialize('a:3:{s:9:"firstName";s:5:"Kevin";s:7:"midName";s:3:"van";s:7:"surName";s:9:"Zonneveld";}');
	// *       returns 2: {firstName: 'Kevin', midName: 'van', surName: 'Zonneveld'}

	if (!data)
	{
		data = '';
	}
	if (data == '')
	{
		return null;
	}

	var that = this;
	var utf8Overhead = function(chr) {
		// http://phpjs.org/functions/unserialize:571#comment_95906
		var code = chr.charCodeAt(0);
		if (code < 0x0080) {
			return 0;
		}
		if (code < 0x0800) {
			return 1;
		}
		return 2;
	};


	var error = function (type, msg, filename, line){
		var sBuiltMsg = '';
		if (type)
			sBuiltMsg += 'type = ' + type + '\n';
		if (msg)
			sBuiltMsg += 'message = ' + msg + '\n';
		if (filename)
			sBuiltMsg += 'fileName = ' + filename + '\n';
		if (line)
			sBuiltMsg += 'line = ' + line + '\n';
		if (sBuiltMsg == '')
			sBuiltMsg = 'serialize: unknown error';

		throw sBuiltMsg;
		//throw new that.window[type](msg, filename, line);
	};
	var read_until = function (data, offset, stopchr){
		var buf = [];
		var chr = data.slice(offset, offset + 1);
		var i = 2;
		while (chr != stopchr) {
			if ((i+offset) > data.length) {
				error('Error', 'Invalid');
			}
			buf.push(chr);
			chr = data.slice(offset + (i - 1),offset + i);
			i += 1;
		}
		return [buf.length, buf.join('')];
	};
	var read_chrs = function (data, offset, length){
		var buf;

		buf = [];
		for (var i = 0;i < length;i++){
			var chr = data.slice(offset + (i - 1),offset + i);
			buf.push(chr);
			length -= utf8Overhead(chr);
		}
		return [buf.length, buf.join('')];
	};
	var _unserialize = function (data, offset){
		var readdata;
		var readData;
		var chrs = 0;
		var ccount;
		var stringlength;
		var keyandchrs;
		var keys;

		if (!offset) {offset = 0;}
		//var dtype = (data.slice(offset, offset + 1)).toLowerCase();
		var dtype = (data.slice(offset, offset + 1));

		var dataoffset = offset + 2;
		var typeconvert = function(x) {return x;};

		switch (dtype){
			case 'i':
				typeconvert = function (x) {return parseInt(x, 10);};
				readData = read_until(data, dataoffset, ';');
				chrs = readData[0];
				readdata = readData[1];
				dataoffset += chrs + 1;
				break;
			case 'b':
				typeconvert = function (x) {return parseInt(x, 10) !== 0;};
				readData = read_until(data, dataoffset, ';');
				chrs = readData[0];
				readdata = readData[1];
				dataoffset += chrs + 1;
				break;
			case 'd':
				typeconvert = function (x) {return parseFloat(x);};
				readData = read_until(data, dataoffset, ';');
				chrs = readData[0];
				readdata = readData[1];
				dataoffset += chrs + 1;
				break;
			case 'N':
				readdata = null;
				break;
			case 's':
				ccount = read_until(data, dataoffset, ':');
				chrs = ccount[0];
				stringlength = ccount[1];
				dataoffset += chrs + 2;

				readData = read_chrs(data, dataoffset+1, parseInt(stringlength, 10));
				chrs = readData[0];
				readdata = readData[1];
				dataoffset += chrs + 2;
				if (chrs != parseInt(stringlength, 10) && chrs != readdata.length){
					error('SyntaxError', 'String length mismatch');
				}

				// Length was calculated on an utf-8 encoded string
				// so wait with decoding
				readdata = utf8_decode(readdata);
				break;
			case 'D':
				ccount = read_until(data, dataoffset, ':');
				chrs = ccount[0];
				stringlength = ccount[1];
				dataoffset += chrs + 2;

				readData = read_chrs(data, dataoffset+1, parseInt(stringlength, 10));
				chrs = readData[0];
				readdata = readData[1];
				dataoffset += chrs + 2;
				if (chrs != parseInt(stringlength, 10) && chrs != readdata.length){
					error('SyntaxError', 'Date length mismatch');
				}
				if (readdata.length != 'yyyy-MM-ddTHH:mm:ss.SSSZ'.length){
					error('SyntaxError', 'Unexpected date length');
				}

				readdata = parseUTC_ISO8601({sStringDate: readdata, sFormat: 'yyyy-MM-ddTHH:mm:ss.SSSZ'});
				break;
			case 'a':
			case 'o':
				readdata = {};
				if (dtype == 'a')
				{
					readdata = new Array();
				}

				keyandchrs = read_until(data, dataoffset, ':');
				chrs = keyandchrs[0];
				keys = keyandchrs[1];
				dataoffset += chrs + 2;

				for (var i = 0; i < parseInt(keys, 10); i++){
					var kprops = _unserialize(data, dataoffset);
					var kchrs = kprops[1];
					var key = kprops[2];
					dataoffset += kchrs;

					var vprops = _unserialize(data, dataoffset);
					var vchrs = vprops[1];
					var value = vprops[2];
					dataoffset += vchrs;

					readdata[key] = value;
				}

				dataoffset += 1;
				break;
			default:
				error('SyntaxError', 'Unknown / Unhandled data type(s): ' + dtype + '. Offset = ' + dataoffset);
				break;
		}
		return [dtype, dataoffset - offset, typeconvert(readdata)];
	};

	return _unserialize((data+''), 0)[2];
}

var setFieldValueIfDifferent = function(p_sFieldName, p_oValueToSet, p_bPropagate) {
	var oField = nlapiGetField(p_sFieldName);
	var oFieldValue = nlapiGetFieldValue(p_sFieldName);

	if (oField){
		if (oField.getType() == 'percent')
		{
			oFieldValue = parseFloat(('' + oFieldValue).replace('%',''));
		}
		else if (typeof(p_oValueToSet) == 'number')
		{
			oFieldValue = (parseFloat(oFieldValue));
		}
		else if (typeof(p_oValueToSet) == 'string')
		{
			oFieldValue = '' + oFieldValue;
		}
		if (oFieldValue != p_oValueToSet)
		{
			//alert(p_sFieldName + ' must be set (' + oFieldValue + ' !== ' + p_oValueToSet + ')');
			nlapiSetFieldValue(p_sFieldName, p_oValueToSet, p_bPropagate);
		}
	}
}


var isEmptyString = function(p_sString) {
	if (p_sString === null || p_sString === '')
	{
		return true;
	}
	else
	{
		return false;
	}
};
var isEmptyField = function(p_sFieldName) {
	var sVal = nlapiGetFieldValue(p_sFieldName);
	return isEmptyString(sVal);
};

var _arrotondaNumero = function (params) {
	var number = params.number;
	var decimali = params.decimali || 2;

	var potenza10 = 1;
	for (var i = 0; i < decimali; i++) {
		potenza10 *= 10;
	}

	var numberShifted = Math.round(number * potenza10);

	return numberShifted / potenza10;
};
var formatNumber = function (params) {
	var number = params.nNumber;         // numero da formattare
	var sepDecimale = params.sSepDecimale || ',';           // separatore decimale
	var sepMigliaia = params.sSepMigliaia || '.';           // separatore delle migliaia
	var decimali = params.nDecimali || 2;             // numero di cifre decimali
	var bArrotonda = params.bArrotonda || true;           // se vale true, il numero viene arrotondato, altrimenti troncato

	if (bArrotonda) {
		number = _arrotondaNumero({
			number: number,
			decimali: decimali
		});
	}

	// ----------------------------
	number = '' + parseFloat(number);
	// ----------------------------
	var saParti = number.split('.');
	// ----------------------------
	var parteDecimale = '';
	if (saParti.length > 1) {
		parteDecimale = saParti[1];
	}
	for (var i = 0; i < decimali; i++) {
		parteDecimale += '0';
	}
	parteDecimale = parteDecimale.substr(0, decimali);
	if (parteDecimale.length > 0) {
		parteDecimale = sepDecimale + parteDecimale;
	}
	// ----------------------------
	var parteIntera = saParti[0];
	if (sepMigliaia != '') {
		var regexp = /(\d+)(\d{3})/;
		while (regexp.test(parteIntera)) {
			parteIntera = parteIntera.replace(regexp, '$1' + sepMigliaia + '$2');
		}
	}
	// ----------------------------
	return parteIntera + parteDecimale;
};
var trimStr = function(param) {
	var sString = param.sString;
	if (!sString)
	{
		sString = '';
	}

	var b1stParamIsArray = (sString.constructor==Array);
	var saStrings = sString;
	if (!b1stParamIsArray)
	{
		saStrings = new Array(saStrings);
	}
	for (var iCount = 0; iCount < saStrings.length; iCount++)
	{
		saStrings[iCount] = saStrings[iCount].replace(/^\s+|\s+$/g, '');
	}

	if (!b1stParamIsArray)
	{
		return saStrings[0];
	}

	return saStrings;
}
//endregion

//region HTML WIDGET
var replaceAll = function(param) {
	var sRetVal = '';
	var sTemp = param.sStringa;
	var nIndex = sTemp.indexOf(param.sFind);
	while(nIndex != -1)
	{
		sRetVal += sTemp.substr(0, nIndex) + param.sReplace;
		sTemp = sTemp.substring(nIndex + param.sFind.length);
		nIndex = sTemp.indexOf(param.sFind);
	}

	sRetVal += sTemp;

	return sRetVal;
}
var formatForJs = function(param) {
	return replaceAll
	({
		sStringa: replaceAll
		({
			sStringa: replaceAll
			({
				sStringa: replaceAll
				({
					sStringa: replaceAll
					({
						sStringa: replaceAll
						({
							sStringa: param.sStringa,
							sFind: '\\',
							sReplace: '\\\\'
						}),
						sFind: '\"',
						sReplace: '\\\"'
					}),
					sFind: '\'',
					sReplace: '\\\''
				}),
				sFind: '\r\n',
				sReplace: '\\n'
			}),
			sFind: '\r',
			sReplace: '\\n'
		}),
		sFind: '\n',
		sReplace: '\\n'
	});
	//return _P.sStringa.replace('\\', '\\\\')
	//                  .replace('\"', '\\\"')
	//                  .replace('\'', '\\\'')
	//                  .replace('\r\n', '\\n')
	//                  .replace('\r', '\\n')
	//                  .replace('\n', '\\n');
}
var formatForHtml = function(param) {
	return replaceAll
	({
		sStringa: param.sStringa,
		sFind: '\"',
		sReplace: '&quot;'
	});
}
// =======================================================
// generates HTML code for the requested field type,
// considering the specified additional properties
// =======================================================
var getFieldHtml = function(params){
	// -------------------------------------------------------------------------------
	// init some variables
	// -------------------------------------------------------------------------------
	var sFieldShadowCopyId = params.sFieldId + '__clu_func_FW_simpleHtmlWidgets__SHADOW_COPY';
	var sFieldTypeId = params.sFieldId + '__clu_func_FW_simpleHtmlWidgets__TYPE';

	// -------------------------------------------------------------------------------
	// js code to be run on field change
	// -------------------------------------------------------------------------------
	var sJs_OnChange = '';

	// -------------------------------------------------------------------------------
	// adding js for validation
	// -------------------------------------------------------------------------------
	switch (params.sValidationType)
	{
		case 'number':
			sJs_OnChange += ' '
				+   'jQuery(\'#' + sFieldShadowCopyId + '\').val(jQuery(\'#' + params.sFieldId + '\').val());'
			break;

		case 'date':
			sJs_OnChange += ' '
				+   'jQuery(\'#' + sFieldShadowCopyId + '\').val(jQuery(\'#' + params.sFieldId + '\').val());'
			break;

		case '':
			sJs_OnChange += ' '
				+ (params.sFieldType == 'checkbox'
					? 'jQuery(\'#' + sFieldShadowCopyId + '\').val(jQuery(\'#' + params.sFieldId + '\').is(\':checked\')?\'' + 'T' + '\':\'' + 'F' + '\');'
					: 'jQuery(\'#' + sFieldShadowCopyId + '\').val(jQuery(\'#' + params.sFieldId + '\').val());')
				+ '';
			break;

		default:
			throw 'Tipo di validazione non riconosciuta:' + params.sValidationType;
			break;
	}

	// -------------------------------------------------------------------------------
	// adding js for normalization and normalizing default value
	// -------------------------------------------------------------------------------
	var sDefaultValue = params.sDefaultValue;

	// -------------------------------------------------------------------------------
	// additional js from API parameter
	// -------------------------------------------------------------------------------
	sJs_OnChange += ' ' + params.sJs_OnChange;

	// -------------------------------------------------------------------------------
	// definitive html of the widget
	// -------------------------------------------------------------------------------
	var sHtml = '';

	switch (params.sFieldType)
	{
		case 'text':
			sHtml += '<input type="text" value="' + formatForHtml({sStringa: sDefaultValue}) + '"';
			break;

		case 'checkbox':
			sHtml += '<input type="checkbox" value="' + params.sFieldId + '__checked"'
				+ (sDefaultValue=='T'?' checked="checked"':'');
			break;

		case 'select':
			sHtml += '<select';
			break;

		case 'inlinehtml':
			sHtml += '<div';
			break;

		default:
			throw 'Tipo di campo non riconosciuto: ' + params.sFieldType;
			break;
	}

	var sTypeDependingCss = '';
	if (params.sFieldType == 'inlinehtml')
	{
		sTypeDependingCss = ' display: block;'
			+ ' padding: 1px !important;'
			+ ' margin: 1px !important;';
	}
	else if (params.sFieldType == 'checkbox')
	{
		sTypeDependingCss = '';
	}
	else
	{
		sTypeDependingCss = ' text-align: ' + params.sTextAlign + ';'
			// OVERRIDES NS STYLES
			+ ' padding: 1px !important;'
			+ ' margin: 1px !important;'
			+ ' border: 1px solid #CCCCCC !important;';
	}

	sHtml += ' id="' + params.sFieldId + '"'
		+ ' style="' + params.sInlineCss + ';' + sTypeDependingCss + '"';

	if (params.sFieldType != 'inlinehtml')
	{
		sHtml += (params.bDisabled?' disabled="disabled"':'')
			+ ' onchange="' + formatForHtml({sStringa: sJs_OnChange}) + '"';
	}

	switch (params.sFieldType)
	{
		case 'text':
			sHtml += '></input>';
			break;

		case 'checkbox':
			sHtml += '></input>';
			break;

		case 'select':
			sHtml += '>';
			// -------------------------------------------------------------------------------
			// adding select options
			// -------------------------------------------------------------------------------
			sHtml += '</select>';
			break;

		case 'inlinehtml':
			sHtml += '>' + formatForHtml({sStringa: sDefaultValue}) + '</div>';
			break;

		default:
			throw 'Tipo di campo non riconosciuto: ' + params.sFieldType;
			break;
	}

	// -------------------------------------------------------------------------------
	// adding html for hidden shadow field and other properties fields
	// -------------------------------------------------------------------------------
	sHtml += '<input type="hidden" id="' + sFieldShadowCopyId + '" value="' + formatForHtml({sStringa: sDefaultValue}) + '"></input>';
	sHtml += '<input type="hidden" id="' + sFieldTypeId + '" value="' + formatForHtml({sStringa: params.sFieldType}) + '"></input>';

	return sHtml;
}
var client_AdaptToWindow = function(param) {
	var nNewHeight = Math.max(jQuery(document).height(), jQuery(window).height());
	var nNewWidth = Math.max(jQuery(document).width(),jQuery(window).width());
	jQuery('#clu_func_FW_simpleLightbox').height(nNewHeight).width(nNewWidth);
}
var client_ExtractFieldInfo = function(param){
	// -------------------------------------------------------------------------------
	// init some variables
	// -------------------------------------------------------------------------------
	var sFieldTypeId = param.sFieldId + '__clu_func_FW_simpleHtmlWidgets__TYPE';
	var sFieldType = jQuery('#' + sFieldTypeId).val();
	// ----------------------

	return {
		sFieldType: sFieldType
	};
}
var client_setFieldValue = function(param){
	// -------------------------------------------------------------------------------
	// init some variables
	// -------------------------------------------------------------------------------
	var sFieldShadowCopyId = param.sFieldId + '__clu_func_FW_simpleHtmlWidgets__SHADOW_COPY';
	// ----------------------
	var oFieldInfo = client_ExtractFieldInfo({sFieldId: param.sFieldId});
	// ----------------------

	// -------------------------------------------------------------------------------
	// normalizing field value
	// -------------------------------------------------------------------------------
	var sFieldValue = param.sFieldValue;

	// -------------------------------------------------------------------------------
	// setting field value
	// -------------------------------------------------------------------------------
	switch(oFieldInfo.sFieldType)
	{
		case 'checkbox':
			jQuery('#' + param.sFieldId).prop('checked', (sFieldValue=='T'));
			jQuery('#' + sFieldShadowCopyId).val(sFieldValue);
			break;

		case 'inlinehtml':
			jQuery('#' + param.sFieldId).html(sFieldValue);
			jQuery('#' + sFieldShadowCopyId).val(sFieldValue);
			break;

		default:
			jQuery('#' + param.sFieldId).val(sFieldValue);
			jQuery('#' + sFieldShadowCopyId).val(sFieldValue);
			break;
	}
}
var client_getFieldValue = function(param){
	// -------------------------------------------------------------------------------
	// init some variables
	// -------------------------------------------------------------------------------
	var oFieldInfo = client_ExtractFieldInfo({sFieldId: param.sFieldId});
	// ----------------------

	// -------------------------------------------------------------------------------
	// extracting field value
	// -------------------------------------------------------------------------------
	var sFieldValue = null;
	switch(oFieldInfo.sFieldType)
	{
		case 'checkbox':
			sFieldValue = (jQuery('#' + param.sFieldId).is(':checked')?'T':'F');
			break;

		case 'inlinehtml':
			sFieldValue = jQuery('#' + param.sFieldId).html();
			break;

		default:
			sFieldValue = jQuery('#' + param.sFieldId).val();
			break;
	}

	return sFieldValue;
}

var IsInitialized = false;
var IsVisible = false;
var client_Show = function(param) {
	if (!IsInitialized)
	{
		jQuery(window).resize(function() {
			if (IsVisible)
			{
				//alert('adapt!');
				client_AdaptToWindow();
			}
		});
		IsInitialized = true;
	}

	var sLinksHtml = '';
	for (var sLinkText in param.oMapLinksCallbacks)
	{
		sLinksHtml += '<div style="float: right;">&nbsp;&nbsp;</div>'
			+ '<div style="float: right; padding-top: 15px;">'
			+   '<a style="text-decoration: none; border: 1px solid #AAAAAA; padding: 4px; font-weight: bold; font-size: 11px;"'
			+     ' href="javascript:void(0);"'
			+     ' onmouseover="this.style.backgroundColor = \'#DDDDDD\'"'
			+     ' onmouseout="this.style.backgroundColor = \'transparent\'"'
			+     ' onclick="' + param.oMapLinksCallbacks[sLinkText] + '">'
			+     sLinkText
			+   '</a>'
			+ '</div>';
	}

	var nLinksContainer_HeigthPx = 40;
	if (sLinksHtml != '')
	{
		jQuery('#clu_func_FW_simpleLightbox__linksContainer').height(nLinksContainer_HeigthPx + 'px').html(sLinksHtml).show();
	}
	else
	{
		nLinksContainer_HeigthPx = 0;
		jQuery('#clu_func_FW_simpleLightbox__linksContainer').height('0px').html('').hide();
	}
	jQuery('#clu_func_FW_simpleLightbox__htmlContainer').height((param.nHeightPx-nLinksContainer_HeigthPx) + 'px').html(param.sInnerHtml);
	jQuery('#clu_func_FW_simpleLightbox__overlay').width(param.nWidthPx + 'px').height(param.nHeightPx + 'px');
	client_AdaptToWindow();
	jQuery('#clu_func_FW_simpleLightbox').fadeIn(100, function() {jQuery(document).scrollTop(0).scrollLeft(0);});
	IsVisible = true;
}
var client_Hide = function(param) {
	jQuery('#clu_func_FW_simpleLightbox').fadeOut(100, function() {});
	IsVisible = false;
}
var bInstallments_LightboxDatesModified = false;
var bInstallments_LightboxPercentsModified = false;
var lightbox_recalcManualInstallments = function (param) {
	var oInstallments = unserialize(nlapiGetFieldValue('custbody_clu_il40'));

	var oMap_ForcedPercents = {};
	var oMap_ForcedDates = {};
	var oMap_Term2RowNum = {};
	for (var iCount = 0; iCount < oInstallments.oaDueDates.length; iCount++) {
		var nIdTermDetail = parseInt(client_getFieldValue({sFieldId: 'EditInstallments_IdTermDetail_' + iCount}), 10);
		var sPercent_String = client_getFieldValue({sFieldId: 'EditInstallments_Percent_' + iCount});
		var sDate_String = client_getFieldValue({sFieldId: 'EditInstallments_Date_' + iCount});

		var nPercent = parseFloat(sPercent_String);
		if (nPercent <= 0) {
			alert('Verificare i valori inseriti alla riga' + (iCount + 1));
			return null;
		}

		oMap_ForcedPercents['' + nIdTermDetail] = nPercent;
		oMap_ForcedDates['' + nIdTermDetail] = sDate_String;
		oMap_Term2RowNum['' + nIdTermDetail] = iCount;
	}

	var oaDueDates = calcTransactionDueDates({
		sTransDate: nlapiGetFieldValue(sInstallments_StartingDate_FieldId),
		nIdTerm: nlapiGetFieldValue(sInstallments_Terms_FieldId),
		nTransactionTotal: parseFloat(nlapiGetFieldValue('total')),
		oMap_ForcedPercents: oMap_ForcedPercents,
		oMap_ForcedDates: oMap_ForcedDates
	});

	var oInstallments_NewStruct = {
		bDatesManuallyEdited: bInstallments_LightboxDatesModified,
		bPercentsManuallyEdited: bInstallments_LightboxPercentsModified,
		nIdTerm: nlapiGetFieldValue(sInstallments_Terms_FieldId),
		oaDueDates: oaDueDates
	};

	//alert('new due dates length = ' + clu.func.FW.string.formatNumber({nNumber: _L.oInstallments_NewStruct.oaDueDates[_L.iCount].amount}) + ' into row #' + _L.nRowNum);
	for (var iCount = 0; iCount < oInstallments_NewStruct.oaDueDates.length; iCount++) {
		//alert('setting ' + clu.func.FW.string.formatNumber({nNumber: _L.oInstallments_NewStruct.oaDueDates[_L.iCount].amount}) + ' into row #' + _L.nRowNum);
		var nRowNum = oMap_Term2RowNum['' + oInstallments_NewStruct.oaDueDates[iCount].idTermDetail];
		client_setFieldValue({
			sFieldId: 'EditInstallments_PercentNormalized_' + nRowNum,
			sFieldValue: formatNumber({nNumber: oInstallments_NewStruct.oaDueDates[iCount].percent})
		});
		client_setFieldValue({
			sFieldId: 'EditInstallments_Amount_' + nRowNum,
			sFieldValue: formatNumber({nNumber: oInstallments_NewStruct.oaDueDates[iCount].amount})
		});
	}

	return oInstallments_NewStruct;
}

var lightbox_BtnRecalc_Clicked = function (param) {
	lightbox_recalcManualInstallments();
}
var lightbox_BtnOK_Clicked = function (param) {

	// -------------------------------------------------------------------------
	// at least one field should have been edited
	// -------------------------------------------------------------------------
	if (!bInstallments_LightboxDatesModified
		&& !bInstallments_LightboxPercentsModified) {
		alert('Non e\' stata apportata alcuna modifica');
		return;
	}

	// -------------------------------------------------------------------------
	// force recalculation of installments
	// -------------------------------------------------------------------------
	var oInstallments_NewStruct = lightbox_recalcManualInstallments();

	// -------------------------------------------------------------------------
	// if null was returned, some entered values are not valid (an alert has
	// already been shown by the clu.form.IL.Transaction.func.lightbox_recalcManualInstallments)
	// -------------------------------------------------------------------------
	if (oInstallments_NewStruct == null) {
		return;
	}

	// -------------------------------------------------------------------------
	// ask for confirmation, with particular warning if one of the dates has
	// been modified
	// -------------------------------------------------------------------------
	var sConfirmMessage = '';
	if (bInstallments_LightboxDatesModified) {
		sConfirmMessage += 'Modificando manualmente le date delle scadenze, queste non verranno piu\' modificate automaticamente se la data della transazione viene modificata.' +
			'\n' +
			'Per riattivare nuovamente il calcolo automatico anche delle date, occorrera\' modificare il valore del campo "'+nlapiGetField(sInstallments_Terms_FieldId).getLabel()+'"';
	}
	sConfirmMessage += (sConfirmMessage != '' ? '\n\n' : '')
		+ 'Confermare le modifiche effettuate?';
	if (!confirm(sConfirmMessage)) {
		return;
	}

	// -------------------------------------------------------------------------
	// update the "[IL] Due Dates (Serialized)" field
	// -------------------------------------------------------------------------
	var serializedDD = serialize(oInstallments_NewStruct);
	setFieldValueIfDifferent('custbody_clu_il40', serializedDD, true);

	autoCalcDueDates_FieldChanged({
		sCustRecName: 'custbody_clu_il40'
	});
	// -------------------------------------------------------------------------
	// reset lightbox temp variables and close
	// -------------------------------------------------------------------------
	bInstallments_LightboxDatesModified = false;
	bInstallments_LightboxPercentsModified = false;
	client_Hide();
}
lightbox_FldPercent_Changed = function (param) {

	bInstallments_LightboxPercentsModified = true;

	// -------------------------------------------------------------------------
	// reset all amounts
	// -------------------------------------------------------------------------
	var oInstallments = unserialize(nlapiGetFieldValue('custbody_clu_il40'));
	for (var iCount = 0; iCount < oInstallments.oaDueDates.length; iCount++) {
		client_setFieldValue({
			sFieldId: 'EditInstallments_PercentNormalized_' + iCount,
			sFieldValue: ''
		});
		client_setFieldValue({
			sFieldId: 'EditInstallments_Amount_' + iCount,
			sFieldValue: ''
		});
	}

	// -------------------------------------------------------------------------
	// reformat percent field
	// -------------------------------------------------------------------------
	var sPercent_String = trimStr({sString: client_getFieldValue({sFieldId: param.sPercent_FieldId})});
	if (!isEmptyString(sPercent_String)) {
		sPercent_String = formatNumber
		({
			nNumber: parseFloat(sPercent_String)
		});
	}
	client_setFieldValue
	({
		sFieldId: param.sPercent_FieldId,
		sFieldValue: sPercent_String
	});

	//alert(clu.func.FW.simpleHtmlWidgets.client_getFieldValue({sFieldId: _P.sPercent_FieldId}));
}
//endregion

//region DueDate
var calcTransactionDueDates = function(param) {
	var sTransDate = param.sTransDate;
	var nIdTerm = param.nIdTerm;
	var nTransactionTotal = param.nTransactionTotal;
	var nWHTTotal = param.nWHTTotal || 0;
	var nSPLITPAYTotal = param.nSPLITPAYTotal || 0;
	var oMap_ForcedPercents = param.oMap_ForcedPercents || {};
	var oMap_ForcedDates = param.oMap_ForcedDates || {};

	// ----------------------------------------------------
	// inizializzazione variabili
	// ----------------------------------------------------
	var nTotalOfPercents = 0;
	var oaDueDates = new Array();

	if (!isEmptyString(sTransDate)
		&& !isEmptyString(nIdTerm))
	{
		// ----------------------------------------------------
		// estraggo tutti i term detail non inattivi associati
		// al term selezionato
		// ----------------------------------------------------
		var bTermError = false;
		var oaTermExtRst = _getResults({
			rectype: 'customrecord_clu_il1',
			filters: [new nlobjSearchFilter('custrecord_clu_il3', null, 'is', nIdTerm)],
			cols: [{name: 'custrecord_clu_il4'}, {name:'custrecord_clu_il5'}, {name:'internalid'}]
			//DaysOfDelayForEndOfMonthPayments, Postpone31_8and31_12Payments
		});

		if (oaTermExtRst.length != 1)
		{
			return null;
		}
		var oaTermDetailRst = _getResults({
			rectype: 'customrecord_clu_il2',
			filters: [new nlobjSearchFilter('custrecord_clu_il7', null, 'is', oaTermExtRst[0].internalid)],
			cols: [{name: 'internalid'},{name: 'custrecord_clu_il8'}, {name:'custrecord_clu_il9'}, {name:'custrecord_clu_il10'}]
			//NumberOfDays, EndOfMonth, PercentOfTotal
		});
		if (oaTermDetailRst.length <= 0)
		{
			return null;
		}

		// ----------------------------------------------------
		// loop sui term detail estratti
		// ----------------------------------------------------
		for (var iCount = 0; iCount < oaTermDetailRst.length; iCount++)
		{
			var oTermDetailRec = oaTermDetailRst[iCount];
			var nIdTermDetail = oTermDetailRec.internalid;

			// ----------------------------------------------------
			// calcolo la data del pagamento
			// ----------------------------------------------------
			var oDataPagamento = null;
			if(typeof oMap_ForcedDates[nIdTermDetail] != 'undefined'){
				oDataPagamento = nlapiStringToDate(oMap_ForcedDates[''+nIdTermDetail]);
			}
			else
			{
				oDataPagamento = nlapiStringToDate(sTransDate);
				var nNumberOfDays = parseFloat(oTermDetailRec['custrecord_clu_il8']);
				if (nNumberOfDays % 30 == 0)
				{
					// se il numero di giorni e' multiplo di 30, converto i giorni in mesi...
					oDataPagamento = nlapiAddMonths(oDataPagamento, nNumberOfDays / 30);
				}
				else
				{
					// ...altrimenti non converto i giorni, li aggiungo cosi'
					oDataPagamento = nlapiAddDays(oDataPagamento, nNumberOfDays);
				}
				if (oTermDetailRec['custrecord_clu_il9'] == 'T')
				{
					var iMese = new Date(oDataPagamento.getFullYear(), oDataPagamento.getMonth(), 1);
					oDataPagamento = nlapiAddDays(nlapiAddMonths(iMese, 1), -1);
					oDataPagamento = nlapiAddDays(oDataPagamento, parseFloat(oaTermExtRst[0]['custrecord_clu_il4']));
					if (oaTermExtRst[0]['custrecord_clu_il5'] == 'T')
					{
						if (oDataPagamento.getDate() == 31
							&& oDataPagamento.getMonth() == 7)
						{
							oDataPagamento = new Date(oDataPagamento.getFullYear(), 8, 10);
						}
						if (oDataPagamento.getDate() == 31
							&& oDataPagamento.getMonth() == 11)
						{
							oDataPagamento = new Date(oDataPagamento.getFullYear() + 1, 0, 10);
						}
					}
				}
			}

			// ----------------------------------------------------
			// memorizzo i valori calcolati
			// ----------------------------------------------------
			var nPercentOfTotal = 0;
			if(typeof oMap_ForcedPercents[nIdTermDetail] != 'undefined'){
				nPercentOfTotal = oMap_ForcedPercents[''+nIdTermDetail];
			}
			else
			{
				nPercentOfTotal = parseFloat(oTermDetailRec['custrecord_clu_il10']);
			}
			nTotalOfPercents += nPercentOfTotal;

			var sDateFormatted = ''; //YYYYMMDD
			var nAnno = oDataPagamento.getFullYear();
			var nMese = oDataPagamento.getMonth() + 1;
			var nGiorno = oDataPagamento.getDate();
			sDateFormatted = ('0000' + nAnno).slice(-4)
				+ ('00' + nMese).slice(-2)
				+ ('00' + nGiorno).slice(-2);

			oaDueDates.push
			({
				percent: nPercentOfTotal,
				percentOriginal: nPercentOfTotal,
				date: nlapiDateToString(oDataPagamento),
				dateYMD: sDateFormatted,
				idTermDetail: nIdTermDetail
			});
		}

		// ----------------------------------------------------
		// riordino oaDueDates per data crescente
		// ----------------------------------------------------
		oaDueDates = _.sortBy(oaDueDates, function(x){return x.dateYMD});
		//oaDueDates = bubbleSort({oaArray: oaDueDates,
			//sMemberToSortOn: 'dateYMD'});

		// ----------------------------------------------------
		// loop finale per settare correttamente i valori di oaDueDates
		// ----------------------------------------------------
		var nTotDueDatesAmounts = 0;
		var nTotWHTTotal = 0;
		var nTotSPLITPAYTotal = 0;
		for (var iCount = 0; iCount < oaDueDates.length; iCount++)
		{
			oaDueDates[iCount].percent = (oaDueDates[iCount].percent * 100) / nTotalOfPercents;
			if (iCount < (oaDueDates.length-1))
			{
				oaDueDates[iCount].amount = _arrotondaNumero({number: (oaDueDates[iCount].percent * nTransactionTotal) / 100});
				// WHTDueDates
				oaDueDates[iCount].nWHTTotal = _arrotondaNumero({number: (oaDueDates[iCount].percent * nWHTTotal) / 100});
				nTotWHTTotal += oaDueDates[iCount].nWHTTotal;

				oaDueDates[iCount].nSPLITPAYTotal = _arrotondaNumero({number: (oaDueDates[iCount].percent * nSPLITPAYTotal) / 100});
				nTotSPLITPAYTotal += oaDueDates[iCount].nSPLITPAYTotal;

				nTotDueDatesAmounts += oaDueDates[iCount].amount;

				oaDueDates[iCount].cumulativeAmount = _arrotondaNumero({number: nTotDueDatesAmounts});
			}
			else
			{
				oaDueDates[iCount].amount = _arrotondaNumero({number: nTransactionTotal - nTotDueDatesAmounts});
				// WHTDueDates
				oaDueDates[iCount].nWHTTotal = _arrotondaNumero({number: nWHTTotal - nTotWHTTotal});
				oaDueDates[iCount].nSPLITPAYTotal = _arrotondaNumero({number: nSPLITPAYTotal - nTotSPLITPAYTotal});
				// WHTDueDates
				oaDueDates[iCount].cumulativeAmount = _arrotondaNumero({number: nTransactionTotal});
			}
		}
	}

	return oaDueDates;
}


// ===================================================================================
// verifica che il campo standard "Due Date" contenga il valore calcolato
// dall'algoritmo IAL per la prima delle due date, ed eventualmente lo
// corregge;
// PARAMS:
// _P.bStartPolling : se viene valorizzato a true, la funzione viene
//                    schedulata per essere eseguita ogni secondo
//                    NOTA: se la funzione viene chiamata piu' volte con
//                    questo parametro a true, l'effettiva schedulazione
//                    avviene comunque solo la prima volta
// ===================================================================================
var autoCalcDueDates_CorrectStandardDueDateField__TIMEOUT = null;
var autoCalcDueDates_CorrectStandardDueDateField__COUNTER = 0;
autoCalcDueDates_CorrectStandardDueDateField = function (param) {
  	if(param){
      if (param.bStartPolling) {
          if (autoCalcDueDates_CorrectStandardDueDateField__TIMEOUT == null) {
              // inizio polling'
              autoCalcDueDates_CorrectStandardDueDateField__TIMEOUT =
                  setInterval(function () {
                      autoCalcDueDates_CorrectStandardDueDateField({bStartPolling: false, sInstallments_DueDate_FieldId: param.sInstallments_DueDate_FieldId, sInstallments_FirstDueDate:param.sInstallments_FirstDueDate});
                  }, 1000);
          }
      }
      else {
          try {
              autoCalcDueDates_CorrectStandardDueDateField__COUNTER++;
              setFieldValueIfDifferent(param.sInstallments_DueDate_FieldId, param.sInstallments_FirstDueDate, true);
          } catch (oExc) {
              // do nothing
          }
      }
    }
}
//endregion

// region FieldChange


var bInstallments_CalcEnabled = false;
var bInstallments_OverrideStdDueDate = false;
var sInstallments_StartingDate_FieldId = '';
var sInstallments_Terms_FieldId = '';
var sInstallments_DueDate_FieldId = '';
autoCalcDueDates_FieldChanged = function (param) {
	if (param.bIsPageInit) {
		var sTipoTransaction = nlapiGetRecordType();
		// ----------------------------------------------------
		// su page init, verifico se sono abilitati gli installments
		// ----------------------------------------------------
		switch (sTipoTransaction) {
			case 'invoice':
			case 'creditmemo':
			case 'vendorbill':
			case 'vendorcredit':
				bInstallments_CalcEnabled = true;
				bInstallments_OverrideStdDueDate = true;
				break;

			case 'estimate':
				if (oIALConfiguration.DueDate_Estimate_EnableInstallments == 'T') {
					bInstallments_CalcEnabled = true;
					if (oIALConfiguration.DueDate_Estimate_EnableStdDueDate == 'T') {
						bInstallments_OverrideStdDueDate = true;
					}
				}
				break;

			case 'salesorder':
				if (oIALConfiguration.DueDate_SalesOrder_EnableInstallments == 'T') {
					bInstallments_CalcEnabled = true;
					if (oIALConfiguration.DueDate_SalesOrder_EnableStdDueDate == 'T') {
						bInstallments_OverrideStdDueDate = true;
					}
				}
				break;

			case 'purchaseorder':
				if (oIALConfiguration.DueDate_PurchaseOrder_EnableInstallments == 'T') {
					bInstallments_CalcEnabled = true;
					if (oIALConfiguration.DueDate_PurchaseOrder_EnableStdDueDate == 'T') {
						bInstallments_OverrideStdDueDate = true;
					}
				}
				break;

			default:
				// do nothing
				break;
		}

		if (bInstallments_CalcEnabled) {
			// 'checking standard / custom fields id for terms and installment starting date'
			// ----------------------------------------------------
			// identifico l'id del campo data da cui partire per
			// il calcolo delle rate
			// ----------------------------------------------------
			sInstallments_StartingDate_FieldId = 'trandate';
			if (sTipoTransaction == 'purchaseorder' || sTipoTransaction == 'vendorbill' || sTipoTransaction == 'vendorcredit') {
				sInstallments_StartingDate_FieldId = 'custbody_clu_il7';
			}
			// 'the installments will be calculated starting from date specified in field "' + clu.form.IL.Transaction.vars.sInstallments_StartingDate_FieldId + '"'

			// ----------------------------------------------------
			// identifico l'id del campo "Terms"
			// ----------------------------------------------------
			sInstallments_Terms_FieldId = 'terms';
			if (sTipoTransaction == 'creditmemo' || sTipoTransaction == 'vendorcredit') {
				sInstallments_Terms_FieldId = 'custbody_clu_il24';
			}
			// 'the installments will be calculated with the terms specified in field "' + clu.form.IL.Transaction.vars.sInstallments_Terms_FieldId + '"'

			// ----------------------------------------------------
			// identifico l'id del campo "Due Date"
			// ----------------------------------------------------
			sInstallments_DueDate_FieldId = 'duedate';
			if (sTipoTransaction == 'salesorder' || sTipoTransaction == 'creditmemo' || sTipoTransaction == 'vendorcredit') {
				sInstallments_DueDate_FieldId = 'custbody_clu_il39';
			}
			// 'Due Date field has id = "' + clu.form.IL.Transaction.vars.sInstallments_DueDate_FieldId + '"'
		}
	}

	// ----------------------------------------------------
	// installments are enabled?
	// ----------------------------------------------------
	if (bInstallments_CalcEnabled) {
		// 'the Installments calculation is active on current transaction'

		// ----------------------------------------------------
		// se necessario, ricalcolo date pagamenti
		// ----------------------------------------------------
		if (param.bIsPageInit
			|| param.bIsSaveRec
			|| param.sCustRecName == sInstallments_StartingDate_FieldId
			|| param.sCustRecName == sInstallments_Terms_FieldId
			|| (param.bIsRecalc && (param.sType == 'item'
				|| param.sType == 'expense'
				|| param.sType == 'expcost'
				|| param.sType == 'itemcost'
				|| param.sType == 'time'))) {
			// 'campi triggering OK (' + _P.sType + ',' + _P.sCustRecName + ')'

			// ----------------------------------------------------
			// reload previously calculated / manually set due dates
			// ----------------------------------------------------
			var oMap_ForcedPercents = {};
			var oMap_ForcedDates = {};
			var bDatesManuallyEdited = false;
			var bPercentsManuallyEdited = false;
			var nIdTerm_OLD = '';
			var oInstallments_OLD = unserialize(nlapiGetFieldValue('custbody_clu_il40'));
			if (oInstallments_OLD != null) {
				nIdTerm_OLD = oInstallments_OLD.nIdTerm;
				if (oInstallments_OLD.bDatesManuallyEdited) {
					bDatesManuallyEdited = true;
					for (var iCount = 0; iCount < oInstallments_OLD.oaDueDates.length; iCount++) {
						oMap_ForcedDates[oInstallments_OLD.oaDueDates[iCount].idTermDetail] = oInstallments_OLD.oaDueDates[iCount].date;
					}
				}
				if (oInstallments_OLD.bPercentsManuallyEdited) {
					bPercentsManuallyEdited = true;
					for (var iCount = 0; iCount < oInstallments_OLD.oaDueDates.length; iCount++) {
						oMap_ForcedPercents[oInstallments_OLD.oaDueDates[iCount].idTermDetail] = oInstallments_OLD.oaDueDates[iCount].percentOriginal;
					}
				}
			}

			// ----------------------------------------------------
			// check if terms were changed, thus forcing complete
			// recalc of installments
			// ----------------------------------------------------
			var nIdTerm_Current = nlapiGetFieldValue(sInstallments_Terms_FieldId);
			if ('' + nIdTerm_Current != '' + nIdTerm_OLD) {
				// 'terms were changed, completely recalculating installments'
				oMap_ForcedPercents = {};
				oMap_ForcedDates = {};
				bDatesManuallyEdited = false;
				bPercentsManuallyEdited = false;
			}

			// ----------------------------------------------------
			// calcolo il piano dei pagamenti
			// ----------------------------------------------------
			var oaDueDates = calcTransactionDueDates({
				sTransDate: nlapiGetFieldValue(sInstallments_StartingDate_FieldId),
				nIdTerm: nIdTerm_Current,
				nTransactionTotal: parseFloat(nlapiGetFieldValue('total')),
				oMap_ForcedPercents: oMap_ForcedPercents,
				oMap_ForcedDates: oMap_ForcedDates
			});

			//'_L.oaDueDates = ' + clu.func.FW.debug.dumpProps({oObj: _L.oaDueDates})
			if (oaDueDates == null) {
				alert('Il termine selezionato contiene errori. Verificare il piano dei pagamenti associato o contattare l\'amministratore di sistema.');
				setFieldValueIfDifferent('custbody_clu_il40', serialize(null), true);
				return false;
			}
			//_L.oaDueDates not null, saving serialized data'
			var oInstallments = {
				bDatesManuallyEdited: bDatesManuallyEdited,
				bPercentsManuallyEdited: bPercentsManuallyEdited,
				nIdTerm: nIdTerm_Current,
				oaDueDates: oaDueDates
			};
			setFieldValueIfDifferent('custbody_clu_il40', serialize(oInstallments), true);
		}
	}
	else // if NOT (clu.form.IL.Transaction.vars.bInstallments_CalcEnabled)
	{
		if (param.bIsPageInit) {
			// ----------------------------------------------------
			// se non e' attiva la gestione degli installments,
			// su pageinit resetto il campo "[IL] Due Dates"
			// ----------------------------------------------------
			if (nlapiGetField('custbody_clu_il5') != null) {
				setFieldValueIfDifferent('custbody_clu_il5', '', true);
			}
			if (nlapiGetField('custbody_clu_il40') != null) {
				setFieldValueIfDifferent('custbody_clu_il40', serialize(null), true);
			}
		}
	}

	if (bInstallments_CalcEnabled) {
		// ----------------------------------------------------------------------
		// update fields depending on "[IL] Due Dates (Serialized)" field
		// ----------------------------------------------------------------------
		if (param.bIsPageInit
			|| param.sCustRecName == 'custbody_clu_il40') {
			// 'due dates were edited, updating connected fields'
			var oInstallments = unserialize(nlapiGetFieldValue('custbody_clu_il40'));
			if (oInstallments == null) {
				setFieldValueIfDifferent('custbody_clu_il5', '', true);
				if (bInstallments_OverrideStdDueDate) {
					// 'resetting "Due Date" field to empty string'
					setFieldValueIfDifferent(sInstallments_DueDate_FieldId, '', true);
					autoCalcDueDates_CorrectStandardDueDateField();//, sInstallments_DueDate_FieldId: sInstallments_DueDate_FieldId, sInstallments_FirstDueDate: sInstallments_FirstDueDate}); //TODO
				}
			}
			else {
				//'_L.oInstallments not null, calcolo la minore delle date e setto il campo "Due Date"; _L.oInstallments.oaDueDates = '

				// ----------------------------------------------------
				// memorizzo la minore e la maggiore delle date e salvo lo stato
				// serializzato
				// ----------------------------------------------------
				var oMinDate = null;
				var oMaxDate = null;
				for (var iCount = 0; iCount < oInstallments.oaDueDates.length; iCount++) {
					if (oMinDate == null) {
						oMinDate = nlapiStringToDate(oInstallments.oaDueDates[iCount].date);
					}
					else if (nlapiStringToDate(oInstallments.oaDueDates[iCount].date) < oMinDate) {
						oMinDate = nlapiStringToDate(oInstallments.oaDueDates[iCount].date);
					}
					if (oMaxDate == null) {
						oMaxDate = nlapiStringToDate(oInstallments.oaDueDates[iCount].date);
					}
					else if (nlapiStringToDate(oInstallments.oaDueDates[iCount].date) > oMaxDate) {
						oMaxDate = nlapiStringToDate(oInstallments.oaDueDates[iCount].date);
					}
				}
				var oInstallments_FirstDueDate_Date = oMinDate;
				var oInstallments_LastDueDate_Date = oMaxDate;
				var sInstallments_FirstDueDate = '';
				if (oMinDate != null) {
					//clu.form.IL.Transaction.func.verboseDebug({sTitle: 'autoCalcDueDates_FieldChanged',
					//                                           sMsg: 'the min due date is: ' + clu.func.FW.debug.dumpProps({oObj: oMinDate})});
					sInstallments_FirstDueDate = nlapiDateToString(oMinDate);
				}
				//'valore da settare su Due Date = ' + clu.form.IL.Transaction.vars.sInstallments_FirstDueDate

				if (bInstallments_OverrideStdDueDate) {
					// ----------------------------------------------------
					// verifico che il campo "Due Date" rimanga allineato
					// alla prima delle due date calcolate
					// ----------------------------------------------------
					//'verifico che Due Date (' + nlapiGetFieldValue(clu.form.IL.Transaction.vars.sInstallments_DueDate_FieldId) + ') non sia stato modificato rispetto al valore calcolato dallo script IAL (' + clu.form.IL.Transaction.vars.sInstallments_FirstDueDate + ')'

					setFieldValueIfDifferent(sInstallments_DueDate_FieldId, sInstallments_FirstDueDate, true);
					autoCalcDueDates_CorrectStandardDueDateField({sInstallments_DueDate_FieldId: sInstallments_DueDate_FieldId, sInstallments_FirstDueDate: sInstallments_FirstDueDate});
				}

				//'proseguo con il settaggio del campo textarea'

				// ----------------------------------------------------
				// setto campo "[IL] Due Dates"
				// ----------------------------------------------------
				var sDueDatesText = '';
				for (var iCount = 0; iCount < oInstallments.oaDueDates.length; iCount++) {
					var sFormattedDueDate = oInstallments.oaDueDates[iCount].date;
					var sFormattedAmount = formatNumber({nNumber: oInstallments.oaDueDates[iCount].amount});
					sDueDatesText += '- ' + sFormattedDueDate + ': ' + sFormattedAmount + '\n';
				}
				//'testo finale Due Dates = ' + _L.sDueDatesText
				setFieldValueIfDifferent('custbody_clu_il5', sDueDatesText, true);

			}
		}
	}
	// END
	return true;
}

//endregion

//region DUEDATE button
var lightbox_FldDate_Changed = function (param) {
	bInstallments_LightboxDatesModified = true;
}
var btnEditInstallments_Clicked = function (param) {

	if (isEmptyField(sInstallments_StartingDate_FieldId)
		|| isEmptyField(sInstallments_Terms_FieldId)) {
		alert('Prima di poter modificare le scadenze, occorre valorizzare i seguenti campi:'
			+'\n- ' + nlapiGetField(sInstallments_StartingDate_FieldId).getLabel()
			+'\n- ' + nlapiGetField(sInstallments_Terms_FieldId).getLabel());
		return;
	}

	var oInstallments_OLD = unserialize(nlapiGetFieldValue('custbody_clu_il40'));
	if (oInstallments_OLD == null) {
		alert('Prima di poter modificare le scadenze, occorre selezionare i dati necessari per calcolarle');
		return;
	}

	if (oInstallments_OLD.length <= 0) {
		alert('Prima di poter modificare le scadenze, occorre selezionare i dati necessari per calcolarle');
		return;
	}

	// -------------------------------------------------------------------------
	// init some variables
	// -------------------------------------------------------------------------
	// <td> tag basic style
	var sTdBasicStyle = 'border-bottom: 1px solid #BBBBBB; border-right: 1px solid #BBBBBB; padding: 10px;';
	// <td> tag style for header row
	var sTdHeaderStyle = 'background-color: #DDDDDD; color: #444444; font-weight: bold;';
	// hidden cells
	var sTdHiddenStyle = 'display: none;';
	// bold
	var sTdBoldStyle = 'font-weight: bold;';
	// basic style for <input type="text">
	var sTextboxBasicStyle = 'height: 20px; width: 100px; border: 1px solid #BBBBBB; font-size: 11px;';
	// style for <input type="text"> containing numbers
	var sTextboxNumberStyle = 'text-align: right;';
	// style for <input type="text"> containing dates
	var sTextboxDateStyle = 'text-align: center;';
	// id selected term
	var nIdTerm = nlapiGetFieldValue(sInstallments_Terms_FieldId);

	// -------------------------------------------------------------------------
	// building html to be shown in lightbox
	// -------------------------------------------------------------------------
	var sLightboxHtml = '';
	sLightboxHtml += '<div style="padding: 15px;">'
		+ '<table style="border-top: 1px solid #BBBBBB; border-left: 1px solid #BBBBBB; color: #000000; font-size: 11px; font-family: sans-serif; width: 100%;" cellpadding="0" cellspacing="0">'
		+ '<tr>'
		+ '<td style="' + sTdBasicStyle + ' ' + sTdHeaderStyle + ' ' + sTdHiddenStyle + '">'
		+ 'ID corresponding term detail'
		+ '</td>'
		+ '<td align="center" style="' + sTdBasicStyle + ' ' + sTdHeaderStyle + '">'
		+ '#'
		+ '</td>'
		+ '<td align="center" style="' + sTdBasicStyle + ' ' + sTdHeaderStyle + '">'
		+ 'Data'
		+ '</td>'
		+ '<td align="center" style="' + sTdBasicStyle + ' ' + sTdHeaderStyle + '">'
		+ 'Valore Rata'
		+ '</td>'
		+ '<td align="center" style="' + sTdBasicStyle + ' ' + sTdHeaderStyle + '">'
		+ 'Percentuale (normalizzata)'
		+ '</td>'
		+ '<td align="center" style="' + sTdBasicStyle + ' ' + sTdHeaderStyle + '">'
		+ 'Importo'
		+ '</td>'
		+ '</tr>';
	for (var iCount = 0; iCount < oInstallments_OLD.oaDueDates.length; iCount++) {
		var oDueDate = oInstallments_OLD.oaDueDates[iCount];
		var sDate_FieldId = 'EditInstallments_Date_' + iCount;
		var sPercent_FieldId = 'EditInstallments_Percent_' + iCount;
		sLightboxHtml += '<tr>'
			+ '<td style="' + sTdBasicStyle + ' ' + sTdHiddenStyle + '">'
			+ getFieldHtml({
				sFieldId: 'EditInstallments_IdTermDetail_' + iCount,
				sFieldType: 'text',
				sDefaultValue: '' + oDueDate.idTermDetail,
				sValidationType: '',
				sInlineCss: sTextboxBasicStyle
			})
			+ '</td>'
			+ '<td align="center" style="' + sTdBasicStyle + '">'
			+ (iCount + 1)
			+ '</td>'
			+ '<td align="center" style="' + sTdBasicStyle + '">'
			+ getFieldHtml({
				sFieldId: sDate_FieldId,
				sFieldType: 'text',
				sDefaultValue: oDueDate.date,
				sInlineCss: sTextboxBasicStyle + ' ' + sTextboxDateStyle,
				sValidationType: 'date',
				sJs_OnChange: 'lightbox_FldDate_Changed({sDate_FieldId: \'' + sDate_FieldId + '\'});'
			})
			+ '</td>'
			+ '<td align="center" style="' + sTdBasicStyle + '">'
			+ getFieldHtml({
				sFieldId: sPercent_FieldId,
				sFieldType: 'text',
				sDefaultValue: formatNumber({nNumber: oDueDate.percentOriginal}),
				sInlineCss: sTextboxBasicStyle + ' ' + sTextboxNumberStyle,
				sValidationType: 'number',
				sJs_OnChange: 'lightbox_FldPercent_Changed({sPercent_FieldId: \'' + sPercent_FieldId + '\'});'
			})
			+ ' %'
			+ '</td>'
			+ '<td align="center" style="' + sTdBasicStyle + '">'
			+ getFieldHtml({
				sFieldId: 'EditInstallments_PercentNormalized_' + iCount,
				sFieldType: 'text',
				sDefaultValue: formatNumber({nNumber: oDueDate.percent}),
				sInlineCss: sTextboxBasicStyle + ' ' + sTextboxNumberStyle,
				sValidationType: 'number',
				bDisabled: true
			})
			+ ' %'
			+ '</td>'
			+ '<td align="center" style="' + sTdBasicStyle + '">'
			+ getFieldHtml({
				sFieldId: 'EditInstallments_Amount_' + iCount,
				sFieldType: 'text',
				sDefaultValue: formatNumber({nNumber: oDueDate.amount}),
				sInlineCss: sTextboxBasicStyle + ' ' + sTextboxNumberStyle,
				sValidationType: '',
				bDisabled: true
			})
			+ '</td>'
			+ '</tr>';
	}
	sLightboxHtml += '<tr>'
		+ '<td style="' + sTdBasicStyle + ' ' + sTdHiddenStyle + '">'
		+ '&nbsp;'
		+ '</td>'
		+ '<td colspan="4" align="right" style="' + sTdBasicStyle + ' ' + sTdBoldStyle + '">'
		+ 'Importo totale'
		+ '</td>'
		+ '<td align="center" style="' + sTdBasicStyle + '">'
		+ getFieldHtml({
			sFieldId: 'EditInstallments_Amount_Total',
			sFieldType: 'text',
			sDefaultValue: formatNumber({nNumber: nlapiGetFieldValue('total')}),
			sValidationType: '',
			sInlineCss: sTextboxBasicStyle + ' ' + sTextboxNumberStyle,
			bDisabled: true
		})
		+ '</td>'
		+ '</tr>';
	sLightboxHtml += '</table>'
		+ '</div>';

	// -------------------------------------------------------------------------
	// map of lightbox buttons labels vs. related callbacks
	// -------------------------------------------------------------------------
	var oMapLinksCallbacks = {};
	oMapLinksCallbacks['Annulla'] = 'client_Hide();';
	oMapLinksCallbacks['Ricalcola'] = 'lightbox_BtnRecalc_Clicked();';
	oMapLinksCallbacks['OK'] = 'lightbox_BtnOK_Clicked();';

	// -------------------------------------------------------------------------
	// showing lightbox with its content
	// -------------------------------------------------------------------------
	client_Show({
		nWidthPx: 750,
		nHeightPx: 350,
		sInnerHtml: sLightboxHtml,
		oMapLinksCallbacks: oMapLinksCallbacks
	});
}
//endregion


var _cLog = function(logString){
	try{
		if (typeof console != 'undefined'){
			if (typeof console.log != 'undefined'){
				//console.log(logString);
			}
		}
	} catch(exc) {
		// avoiding not supported console.log related issues, better to avoid logging instead of blocking a customer sale
	}
};
var isOWCache = null;
var getIsOw = function () {

	if (!isOWCache){
		isOWCache = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');
	}

	return isOWCache;
}

var isSetupCompleted = null;

var oIALConfiguration;
var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');
function Duedate_pageInit(type){
	_cLog("DEBUG  -  PageInit  -  BEGIN");
	_cLog("DEBUG  -  PageInit  -  going to call nlapiGetFieldValue('custpage_issetupcompleted_client_use'");


	try {

		if (isSetupCompleted == null) {
			var isSetupCompletedFieldValue = nlapiGetFieldValue("custpage_issetupcompleted_client_use");
			if (isSetupCompletedFieldValue) {
				isSetupCompleted = (isSetupCompletedFieldValue == "T");
			}
		}

		if (!isSetupCompleted) {
			_cLog("AUDIT  -  PageInit  -  Setup Completed = FALSE, can't continue going to return;");
			return;
		}

		var ialConfigStr = '';
		var config2 = nlapiGetFieldValue('custpage_ial_configuration2');
		var config = nlapiGetFieldValue('custpage_ial_configuration');
		if(typeof config2 == 'string' && config2 != ''){
			ialConfigStr = config + config2;
		}else{
			ialConfigStr = config;
		}
		oIALConfiguration = JSON.parse(ialConfigStr);

		switch (type) {
			case 'create':
				if (oIALConfiguration.ExcludeFromIALScripts_OnCreate == 'T') {
					// 'excluding current transaction from IAL scripts (on create)
					return true;
				}
				break;
			default:
				if (oIALConfiguration.ExcludeFromIALScripts_OnOtherOperations == 'T') {
					// 'excluding current transaction from IAL scripts (on other operations: "' + clu.form.IL.Transaction.vars.sTipoOperazione + '")'
					return true;
				}
				break;
		}

		if(isOW) {
			var idSubs = nlapiGetFieldValue('subsidiary');
			if(idSubs) {
				var isIALSubs = nlapiLookupField('subsidiary', idSubs, 'custrecord_clu_il_subsidiary') == 'T';
			}
			oIALConfiguration.IALIsActiveOnCurrentSubsidiary = isIALSubs == true ? true : false;
		}else{
			oIALConfiguration.IALIsActiveOnCurrentSubsidiary = true;
		}

		if (oIALConfiguration.IALIsActiveOnCurrentSubsidiary) {
			autoCalcDueDates_FieldChanged({
				sType: null,
				sCustRecName: null,
				nLineNum: null,
				bIsPageInit: true
			});
		}

	}
	catch (oExc) {
		console.error('Page Init error - oExc: ' + JSON.stringify(oExc));
		return false;
	}
}

function Duedate_recalc(type){
	try{
		if (!isSetupCompleted) {
			_cLog("AUDIT  -  recalc  -  Setup Completed = FALSE, can't continue going to return;");
			//debugger;
			return true;
		}

		autoCalcDueDates_FieldChanged({
			sType: type,
			sCustRecName: null,
			nLineNum: null,
			bIsRecalc: true
		});

	}catch (oExc) {
		return false;
	}
}

function Duedate_SaveRecord(){

	if (!isSetupCompleted) {
		_cLog("AUDIT  -  saverecord  -  Setup Completed = FALSE, can't continue going to return;");
		return true;
	}

	try {
		return autoCalcDueDates_FieldChanged({
			sType: null,
			sCustRecName: null,
			nLineNum: null,
			bIsSaveRec: true
		})
	}catch(exc){
		return false;
	}
}

function Duedate_fieldChange(p_sType, p_sCustRecName, p_nLineNum){

	var tranType = nlapiGetRecordType();
	var tranId = nlapiGetRecordId();
    var queryString = window.location.search;
    var urlParams = new URLSearchParams(queryString);
  	var m = urlParams.get('memdoc');

	if(tranId == '') {
		if (p_sCustRecName == 'subsidiary' || p_sCustRecName == 'entity' && m == null) {
			var oParams = {};
			oParams.entity = nlapiGetFieldValue('entity');
			oParams.subsidiary = nlapiGetFieldValue('subsidiary');
			nlapiChangeCall(oParams);
		}
	}

	autoCalcDueDates_FieldChanged({
		sType: p_sType,
		sCustRecName: p_sCustRecName,
		nLineNum: p_nLineNum
	});
}