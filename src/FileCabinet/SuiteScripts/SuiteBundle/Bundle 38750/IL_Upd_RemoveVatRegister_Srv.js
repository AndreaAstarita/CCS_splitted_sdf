// -------------------------------------------------------------------------------
// source files tracked by: COMMIT="b695ad26a1f4abe677dab30754f1d06a53a42d04", TAG="b695ad26a1f4abe677dab30754f1d06a53a42d04"
//    C:\Projects\ExtLibraries\underscore\1.8.3\underscore.min.js
//    C:\Projects\ExtLibraries\almond\0.3.1\almond.min.js
//    C:\Projects\CLU_Libs\Logger\v1\SL_Log.js
//    js\raw\Framework\conf\FW_Constants.js
//    js\raw\Framework\func\FW_Func_Array.js
//    js\raw\Framework\func\FW_Func_Crypto.js
//    js\raw\Framework\func\FW_Func_Number.js
//    js\raw\Framework\func\FW_Func_VerboseDebug.js
//    js\raw\Framework\func\FW_Func_String.js
//    js\raw\Framework\func\FW_Func_DateTime.js
//    js\raw\Framework\func\FW_Func_Serialization.js
//    js\raw\Framework\func\FW_Func_SerializerEngine.js
//    js\raw\Framework\func\FW_Func_Record.js
//    js\raw\Framework\tab\FW_Config.js
//    js\raw\Framework\func\FW_Func_Config.js
//    js\raw\Framework\func\FW_Func_Debug.js
//    js\raw\Framework\func\FW_Func_Email.js
//    js\raw\Framework\tab\FW_Entity.js
//    js\raw\Framework\tab\FW_Translation.js
//    js\raw\Framework\func\FW_Func_Translation.js
//    js\raw\Framework\func\FW_Func_Common.js
//    js\raw\ItalianAccountingLocalization\conf\IL_Constants.js
//    js\raw\ItalianAccountingLocalization\tab\IL_VAT_Register_PDF_File.js
//    js\raw\ItalianAccountingLocalization\tab\IL_VAT_Register.js
//    js\raw\ItalianAccountingLocalization\tab\IL_VAT_Register_Page.js
//    js\raw\Framework\tab\FW_Subsidiary.js
//    js\raw\Framework\tab\FW_Term.js
//    js\raw\ItalianAccountingLocalization\func\IL_Func_Licensing_Libs.js
//    js\raw\ItalianAccountingLocalization\func\IL_Func_licencing.js
//    js\raw\ItalianAccountingLocalization\func\IL_Func_FWConfig.js
//    js\raw\Framework\tab\FW_ScheduledTask.js
//    js\raw\Framework\tab\FW_ScheduledTaskType.js
//    js\raw\Framework\func\FW_Func_SchScript.js
//    js\raw\Framework\func\FW_Func_SchTasks.js
//    js\raw\ItalianAccountingLocalization\func\IL_Func_SchTasks.js
//    js\raw\Framework\func\FW_Func_Print.js
//    js\raw\ItalianAccountingLocalization\func\IL_Func_PrintVatRegister.js
//    js\raw\ItalianAccountingLocalization\func\IL_Func_RemoveVatRegister.js
//    js\raw\ItalianAccountingLocalization\upd\IL_Upd_RemoveVatRegister_Srv.js
// -------------------------------------------------------------------------------
//     Underscore.js 1.8.3
//     http://underscorejs.org
//     (c) 2009-2015 Jeremy Ashkenas, DocumentCloud and Investigative Reporters & Editors
//     Underscore may be freely distributed under the MIT license.
;(function(){function n(n){function t(t,r,e,u,i,o){for(;i>=0&&o>i;i+=n){var a=u?u[i]:i;e=r(e,t[a],a,t)}return e}return function(r,e,u,i){e=b(e,i,4);var o=!k(r)&&m.keys(r),a=(o||r).length,c=n>0?0:a-1;return arguments.length<3&&(u=r[o?o[c]:c],c+=n),t(r,e,u,o,c,a)}}function t(n){return function(t,r,e){r=x(r,e);for(var u=O(t),i=n>0?0:u-1;i>=0&&u>i;i+=n)if(r(t[i],i,t))return i;return-1}}function r(n,t,r){return function(e,u,i){var o=0,a=O(e);if("number"==typeof i)n>0?o=i>=0?i:Math.max(i+a,o):a=i>=0?Math.min(i+1,a):i+a+1;else if(r&&i&&a)return i=r(e,u),e[i]===u?i:-1;if(u!==u)return i=t(l.call(e,o,a),m.isNaN),i>=0?i+o:-1;for(i=n>0?o:a-1;i>=0&&a>i;i+=n)if(e[i]===u)return i;return-1}}function e(n,t){var r=I.length,e=n.constructor,u=m.isFunction(e)&&e.prototype||a,i="constructor";for(m.has(n,i)&&!m.contains(t,i)&&t.push(i);r--;)i=I[r],i in n&&n[i]!==u[i]&&!m.contains(t,i)&&t.push(i)}var u=this,i=u._,o=Array.prototype,a=Object.prototype,c=Function.prototype,f=o.push,l=o.slice,s=a.toString,p=a.hasOwnProperty,h=Array.isArray,v=Object.keys,g=c.bind,y=Object.create,d=function(){},m=function(n){return n instanceof m?n:this instanceof m?void(this._wrapped=n):new m(n)};"undefined"!=typeof exports?("undefined"!=typeof module&&module.exports&&(exports=module.exports=m),exports._=m):u._=m,m.VERSION="1.8.3";var b=function(n,t,r){if(t===void 0)return n;switch(null==r?3:r){case 1:return function(r){return n.call(t,r)};case 2:return function(r,e){return n.call(t,r,e)};case 3:return function(r,e,u){return n.call(t,r,e,u)};case 4:return function(r,e,u,i){return n.call(t,r,e,u,i)}}return function(){return n.apply(t,arguments)}},x=function(n,t,r){return null==n?m.identity:m.isFunction(n)?b(n,t,r):m.isObject(n)?m.matcher(n):m.property(n)};m.iteratee=function(n,t){return x(n,t,1/0)};var _=function(n,t){return function(r){var e=arguments.length;if(2>e||null==r)return r;for(var u=1;e>u;u++)for(var i=arguments[u],o=n(i),a=o.length,c=0;a>c;c++){var f=o[c];t&&r[f]!==void 0||(r[f]=i[f])}return r}},j=function(n){if(!m.isObject(n))return{};if(y)return y(n);d.prototype=n;var t=new d;return d.prototype=null,t},w=function(n){return function(t){return null==t?void 0:t[n]}},A=Math.pow(2,53)-1,O=w("length"),k=function(n){var t=O(n);return"number"==typeof t&&t>=0&&A>=t};m.each=m.forEach=function(n,t,r){t=b(t,r);var e,u;if(k(n))for(e=0,u=n.length;u>e;e++)t(n[e],e,n);else{var i=m.keys(n);for(e=0,u=i.length;u>e;e++)t(n[i[e]],i[e],n)}return n},m.map=m.collect=function(n,t,r){t=x(t,r);for(var e=!k(n)&&m.keys(n),u=(e||n).length,i=Array(u),o=0;u>o;o++){var a=e?e[o]:o;i[o]=t(n[a],a,n)}return i},m.reduce=m.foldl=m.inject=n(1),m.reduceRight=m.foldr=n(-1),m.find=m.detect=function(n,t,r){var e;return e=k(n)?m.findIndex(n,t,r):m.findKey(n,t,r),e!==void 0&&e!==-1?n[e]:void 0},m.filter=m.select=function(n,t,r){var e=[];return t=x(t,r),m.each(n,function(n,r,u){t(n,r,u)&&e.push(n)}),e},m.reject=function(n,t,r){return m.filter(n,m.negate(x(t)),r)},m.every=m.all=function(n,t,r){t=x(t,r);for(var e=!k(n)&&m.keys(n),u=(e||n).length,i=0;u>i;i++){var o=e?e[i]:i;if(!t(n[o],o,n))return!1}return!0},m.some=m.any=function(n,t,r){t=x(t,r);for(var e=!k(n)&&m.keys(n),u=(e||n).length,i=0;u>i;i++){var o=e?e[i]:i;if(t(n[o],o,n))return!0}return!1},m.contains=m.includes=m.include=function(n,t,r,e){return k(n)||(n=m.values(n)),("number"!=typeof r||e)&&(r=0),m.indexOf(n,t,r)>=0},m.invoke=function(n,t){var r=l.call(arguments,2),e=m.isFunction(t);return m.map(n,function(n){var u=e?t:n[t];return null==u?u:u.apply(n,r)})},m.pluck=function(n,t){return m.map(n,m.property(t))},m.where=function(n,t){return m.filter(n,m.matcher(t))},m.findWhere=function(n,t){return m.find(n,m.matcher(t))},m.max=function(n,t,r){var e,u,i=-1/0,o=-1/0;if(null==t&&null!=n){n=k(n)?n:m.values(n);for(var a=0,c=n.length;c>a;a++)e=n[a],e>i&&(i=e)}else t=x(t,r),m.each(n,function(n,r,e){u=t(n,r,e),(u>o||u===-1/0&&i===-1/0)&&(i=n,o=u)});return i},m.min=function(n,t,r){var e,u,i=1/0,o=1/0;if(null==t&&null!=n){n=k(n)?n:m.values(n);for(var a=0,c=n.length;c>a;a++)e=n[a],i>e&&(i=e)}else t=x(t,r),m.each(n,function(n,r,e){u=t(n,r,e),(o>u||1/0===u&&1/0===i)&&(i=n,o=u)});return i},m.shuffle=function(n){for(var t,r=k(n)?n:m.values(n),e=r.length,u=Array(e),i=0;e>i;i++)t=m.random(0,i),t!==i&&(u[i]=u[t]),u[t]=r[i];return u},m.sample=function(n,t,r){return null==t||r?(k(n)||(n=m.values(n)),n[m.random(n.length-1)]):m.shuffle(n).slice(0,Math.max(0,t))},m.sortBy=function(n,t,r){return t=x(t,r),m.pluck(m.map(n,function(n,r,e){return{value:n,index:r,criteria:t(n,r,e)}}).sort(function(n,t){var r=n.criteria,e=t.criteria;if(r!==e){if(r>e||r===void 0)return 1;if(e>r||e===void 0)return-1}return n.index-t.index}),"value")};var F=function(n){return function(t,r,e){var u={};return r=x(r,e),m.each(t,function(e,i){var o=r(e,i,t);n(u,e,o)}),u}};m.groupBy=F(function(n,t,r){m.has(n,r)?n[r].push(t):n[r]=[t]}),m.indexBy=F(function(n,t,r){n[r]=t}),m.countBy=F(function(n,t,r){m.has(n,r)?n[r]++:n[r]=1}),m.toArray=function(n){return n?m.isArray(n)?l.call(n):k(n)?m.map(n,m.identity):m.values(n):[]},m.size=function(n){return null==n?0:k(n)?n.length:m.keys(n).length},m.partition=function(n,t,r){t=x(t,r);var e=[],u=[];return m.each(n,function(n,r,i){(t(n,r,i)?e:u).push(n)}),[e,u]},m.first=m.head=m.take=function(n,t,r){return null==n?void 0:null==t||r?n[0]:m.initial(n,n.length-t)},m.initial=function(n,t,r){return l.call(n,0,Math.max(0,n.length-(null==t||r?1:t)))},m.last=function(n,t,r){return null==n?void 0:null==t||r?n[n.length-1]:m.rest(n,Math.max(0,n.length-t))},m.rest=m.tail=m.drop=function(n,t,r){return l.call(n,null==t||r?1:t)},m.compact=function(n){return m.filter(n,m.identity)};var S=function(n,t,r,e){for(var u=[],i=0,o=e||0,a=O(n);a>o;o++){var c=n[o];if(k(c)&&(m.isArray(c)||m.isArguments(c))){t||(c=S(c,t,r));var f=0,l=c.length;for(u.length+=l;l>f;)u[i++]=c[f++]}else r||(u[i++]=c)}return u};m.flatten=function(n,t){return S(n,t,!1)},m.without=function(n){return m.difference(n,l.call(arguments,1))},m.uniq=m.unique=function(n,t,r,e){m.isBoolean(t)||(e=r,r=t,t=!1),null!=r&&(r=x(r,e));for(var u=[],i=[],o=0,a=O(n);a>o;o++){var c=n[o],f=r?r(c,o,n):c;t?(o&&i===f||u.push(c),i=f):r?m.contains(i,f)||(i.push(f),u.push(c)):m.contains(u,c)||u.push(c)}return u},m.union=function(){return m.uniq(S(arguments,!0,!0))},m.intersection=function(n){for(var t=[],r=arguments.length,e=0,u=O(n);u>e;e++){var i=n[e];if(!m.contains(t,i)){for(var o=1;r>o&&m.contains(arguments[o],i);o++);o===r&&t.push(i)}}return t},m.difference=function(n){var t=S(arguments,!0,!0,1);return m.filter(n,function(n){return!m.contains(t,n)})},m.zip=function(){return m.unzip(arguments)},m.unzip=function(n){for(var t=n&&m.max(n,O).length||0,r=Array(t),e=0;t>e;e++)r[e]=m.pluck(n,e);return r},m.object=function(n,t){for(var r={},e=0,u=O(n);u>e;e++)t?r[n[e]]=t[e]:r[n[e][0]]=n[e][1];return r},m.findIndex=t(1),m.findLastIndex=t(-1),m.sortedIndex=function(n,t,r,e){r=x(r,e,1);for(var u=r(t),i=0,o=O(n);o>i;){var a=Math.floor((i+o)/2);r(n[a])<u?i=a+1:o=a}return i},m.indexOf=r(1,m.findIndex,m.sortedIndex),m.lastIndexOf=r(-1,m.findLastIndex),m.range=function(n,t,r){null==t&&(t=n||0,n=0),r=r||1;for(var e=Math.max(Math.ceil((t-n)/r),0),u=Array(e),i=0;e>i;i++,n+=r)u[i]=n;return u};var E=function(n,t,r,e,u){if(!(e instanceof t))return n.apply(r,u);var i=j(n.prototype),o=n.apply(i,u);return m.isObject(o)?o:i};m.bind=function(n,t){if(g&&n.bind===g)return g.apply(n,l.call(arguments,1));if(!m.isFunction(n))throw new TypeError("Bind must be called on a function");var r=l.call(arguments,2),e=function(){return E(n,e,t,this,r.concat(l.call(arguments)))};return e},m.partial=function(n){var t=l.call(arguments,1),r=function(){for(var e=0,u=t.length,i=Array(u),o=0;u>o;o++)i[o]=t[o]===m?arguments[e++]:t[o];for(;e<arguments.length;)i.push(arguments[e++]);return E(n,r,this,this,i)};return r},m.bindAll=function(n){var t,r,e=arguments.length;if(1>=e)throw new Error("bindAll must be passed function names");for(t=1;e>t;t++)r=arguments[t],n[r]=m.bind(n[r],n);return n},m.memoize=function(n,t){var r=function(e){var u=r.cache,i=""+(t?t.apply(this,arguments):e);return m.has(u,i)||(u[i]=n.apply(this,arguments)),u[i]};return r.cache={},r},m.delay=function(n,t){var r=l.call(arguments,2);return setTimeout(function(){return n.apply(null,r)},t)},m.defer=m.partial(m.delay,m,1),m.throttle=function(n,t,r){var e,u,i,o=null,a=0;r||(r={});var c=function(){a=r.leading===!1?0:m.now(),o=null,i=n.apply(e,u),o||(e=u=null)};return function(){var f=m.now();a||r.leading!==!1||(a=f);var l=t-(f-a);return e=this,u=arguments,0>=l||l>t?(o&&(clearTimeout(o),o=null),a=f,i=n.apply(e,u),o||(e=u=null)):o||r.trailing===!1||(o=setTimeout(c,l)),i}},m.debounce=function(n,t,r){var e,u,i,o,a,c=function(){var f=m.now()-o;t>f&&f>=0?e=setTimeout(c,t-f):(e=null,r||(a=n.apply(i,u),e||(i=u=null)))};return function(){i=this,u=arguments,o=m.now();var f=r&&!e;return e||(e=setTimeout(c,t)),f&&(a=n.apply(i,u),i=u=null),a}},m.wrap=function(n,t){return m.partial(t,n)},m.negate=function(n){return function(){return!n.apply(this,arguments)}},m.compose=function(){var n=arguments,t=n.length-1;return function(){for(var r=t,e=n[t].apply(this,arguments);r--;)e=n[r].call(this,e);return e}},m.after=function(n,t){return function(){return--n<1?t.apply(this,arguments):void 0}},m.before=function(n,t){var r;return function(){return--n>0&&(r=t.apply(this,arguments)),1>=n&&(t=null),r}},m.once=m.partial(m.before,2);var M=!{toString:null}.propertyIsEnumerable("toString"),I=["valueOf","isPrototypeOf","toString","propertyIsEnumerable","hasOwnProperty","toLocaleString"];m.keys=function(n){if(!m.isObject(n))return[];if(v)return v(n);var t=[];for(var r in n)m.has(n,r)&&t.push(r);return M&&e(n,t),t},m.allKeys=function(n){if(!m.isObject(n))return[];var t=[];for(var r in n)t.push(r);return M&&e(n,t),t},m.values=function(n){for(var t=m.keys(n),r=t.length,e=Array(r),u=0;r>u;u++)e[u]=n[t[u]];return e},m.mapObject=function(n,t,r){t=x(t,r);for(var e,u=m.keys(n),i=u.length,o={},a=0;i>a;a++)e=u[a],o[e]=t(n[e],e,n);return o},m.pairs=function(n){for(var t=m.keys(n),r=t.length,e=Array(r),u=0;r>u;u++)e[u]=[t[u],n[t[u]]];return e},m.invert=function(n){for(var t={},r=m.keys(n),e=0,u=r.length;u>e;e++)t[n[r[e]]]=r[e];return t},m.functions=m.methods=function(n){var t=[];for(var r in n)m.isFunction(n[r])&&t.push(r);return t.sort()},m.extend=_(m.allKeys),m.extendOwn=m.assign=_(m.keys),m.findKey=function(n,t,r){t=x(t,r);for(var e,u=m.keys(n),i=0,o=u.length;o>i;i++)if(e=u[i],t(n[e],e,n))return e},m.pick=function(n,t,r){var e,u,i={},o=n;if(null==o)return i;m.isFunction(t)?(u=m.allKeys(o),e=b(t,r)):(u=S(arguments,!1,!1,1),e=function(n,t,r){return t in r},o=Object(o));for(var a=0,c=u.length;c>a;a++){var f=u[a],l=o[f];e(l,f,o)&&(i[f]=l)}return i},m.omit=function(n,t,r){if(m.isFunction(t))t=m.negate(t);else{var e=m.map(S(arguments,!1,!1,1),String);t=function(n,t){return!m.contains(e,t)}}return m.pick(n,t,r)},m.defaults=_(m.allKeys,!0),m.create=function(n,t){var r=j(n);return t&&m.extendOwn(r,t),r},m.clone=function(n){return m.isObject(n)?m.isArray(n)?n.slice():m.extend({},n):n},m.tap=function(n,t){return t(n),n},m.isMatch=function(n,t){var r=m.keys(t),e=r.length;if(null==n)return!e;for(var u=Object(n),i=0;e>i;i++){var o=r[i];if(t[o]!==u[o]||!(o in u))return!1}return!0};var N=function(n,t,r,e){if(n===t)return 0!==n||1/n===1/t;if(null==n||null==t)return n===t;n instanceof m&&(n=n._wrapped),t instanceof m&&(t=t._wrapped);var u=s.call(n);if(u!==s.call(t))return!1;switch(u){case"[object RegExp]":case"[object String]":return""+n==""+t;case"[object Number]":return+n!==+n?+t!==+t:0===+n?1/+n===1/t:+n===+t;case"[object Date]":case"[object Boolean]":return+n===+t}var i="[object Array]"===u;if(!i){if("object"!=typeof n||"object"!=typeof t)return!1;var o=n.constructor,a=t.constructor;if(o!==a&&!(m.isFunction(o)&&o instanceof o&&m.isFunction(a)&&a instanceof a)&&"constructor"in n&&"constructor"in t)return!1}r=r||[],e=e||[];for(var c=r.length;c--;)if(r[c]===n)return e[c]===t;if(r.push(n),e.push(t),i){if(c=n.length,c!==t.length)return!1;for(;c--;)if(!N(n[c],t[c],r,e))return!1}else{var f,l=m.keys(n);if(c=l.length,m.keys(t).length!==c)return!1;for(;c--;)if(f=l[c],!m.has(t,f)||!N(n[f],t[f],r,e))return!1}return r.pop(),e.pop(),!0};m.isEqual=function(n,t){return N(n,t)},m.isEmpty=function(n){return null==n?!0:k(n)&&(m.isArray(n)||m.isString(n)||m.isArguments(n))?0===n.length:0===m.keys(n).length},m.isElement=function(n){return!(!n||1!==n.nodeType)},m.isArray=h||function(n){return"[object Array]"===s.call(n)},m.isObject=function(n){var t=typeof n;return"function"===t||"object"===t&&!!n},m.each(["Arguments","Function","String","Number","Date","RegExp","Error"],function(n){m["is"+n]=function(t){return s.call(t)==="[object "+n+"]"}}),m.isArguments(arguments)||(m.isArguments=function(n){return m.has(n,"callee")}),"function"!=typeof/./&&"object"!=typeof Int8Array&&(m.isFunction=function(n){return"function"==typeof n||!1}),m.isFinite=function(n){return isFinite(n)&&!isNaN(parseFloat(n))},m.isNaN=function(n){return m.isNumber(n)&&n!==+n},m.isBoolean=function(n){return n===!0||n===!1||"[object Boolean]"===s.call(n)},m.isNull=function(n){return null===n},m.isUndefined=function(n){return n===void 0},m.has=function(n,t){return null!=n&&p.call(n,t)},m.noConflict=function(){return u._=i,this},m.identity=function(n){return n},m.constant=function(n){return function(){return n}},m.noop=function(){},m.property=w,m.propertyOf=function(n){return null==n?function(){}:function(t){return n[t]}},m.matcher=m.matches=function(n){return n=m.extendOwn({},n),function(t){return m.isMatch(t,n)}},m.times=function(n,t,r){var e=Array(Math.max(0,n));t=b(t,r,1);for(var u=0;n>u;u++)e[u]=t(u);return e},m.random=function(n,t){return null==t&&(t=n,n=0),n+Math.floor(Math.random()*(t-n+1))},m.now=Date.now||function(){return(new Date).getTime()};var B={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#x27;","`":"&#x60;"},T=m.invert(B),R=function(n){var t=function(t){return n[t]},r="(?:"+m.keys(n).join("|")+")",e=RegExp(r),u=RegExp(r,"g");return function(n){return n=null==n?"":""+n,e.test(n)?n.replace(u,t):n}};m.escape=R(B),m.unescape=R(T),m.result=function(n,t,r){var e=null==n?void 0:n[t];return e===void 0&&(e=r),m.isFunction(e)?e.call(n):e};var q=0;m.uniqueId=function(n){var t=++q+"";return n?n+t:t},m.templateSettings={evaluate:/<%([\s\S]+?)%>/g,interpolate:/<%=([\s\S]+?)%>/g,escape:/<%-([\s\S]+?)%>/g};var K=/(.)^/,z={"'":"'","\\":"\\","\r":"r","\n":"n","\u2028":"u2028","\u2029":"u2029"},D=/\\|'|\r|\n|\u2028|\u2029/g,L=function(n){return"\\"+z[n]};m.template=function(n,t,r){!t&&r&&(t=r),t=m.defaults({},t,m.templateSettings);var e=RegExp([(t.escape||K).source,(t.interpolate||K).source,(t.evaluate||K).source].join("|")+"|$","g"),u=0,i="__p+='";n.replace(e,function(t,r,e,o,a){return i+=n.slice(u,a).replace(D,L),u=a+t.length,r?i+="'+\n((__t=("+r+"))==null?'':_.escape(__t))+\n'":e?i+="'+\n((__t=("+e+"))==null?'':__t)+\n'":o&&(i+="';\n"+o+"\n__p+='"),t}),i+="';\n",t.variable||(i="with(obj||{}){\n"+i+"}\n"),i="var __t,__p='',__j=Array.prototype.join,"+"print=function(){__p+=__j.call(arguments,'');};\n"+i+"return __p;\n";try{var o=new Function(t.variable||"obj","_",i)}catch(a){throw a.source=i,a}var c=function(n){return o.call(this,n,m)},f=t.variable||"obj";return c.source="function("+f+"){\n"+i+"}",c},m.chain=function(n){var t=m(n);return t._chain=!0,t};var P=function(n,t){return n._chain?m(t).chain():t};m.mixin=function(n){m.each(m.functions(n),function(t){var r=m[t]=n[t];m.prototype[t]=function(){var n=[this._wrapped];return f.apply(n,arguments),P(this,r.apply(m,n))}})},m.mixin(m),m.each(["pop","push","reverse","shift","sort","splice","unshift"],function(n){var t=o[n];m.prototype[n]=function(){var r=this._wrapped;return t.apply(r,arguments),"shift"!==n&&"splice"!==n||0!==r.length||delete r[0],P(this,r)}}),m.each(["concat","join","slice"],function(n){var t=o[n];m.prototype[n]=function(){return P(this,t.apply(this._wrapped,arguments))}}),m.prototype.value=function(){return this._wrapped},m.prototype.valueOf=m.prototype.toJSON=m.prototype.value,m.prototype.toString=function(){return""+this._wrapped},"function"==typeof define&&define.amd&&define("underscore",[],function(){return m})}).call(this);
if (typeof require == 'undefined'){
    var requirejs,require,define;!function(e){function n(e,n){return y.call(e,n)}function r(e,n){var r,i,t,o,u,f,l,c,s,p,a,d=n&&n.split("/"),g=h.map,m=g&&g["*"]||{};if(e&&"."===e.charAt(0))if(n){for(e=e.split("/"),u=e.length-1,h.nodeIdCompat&&v.test(e[u])&&(e[u]=e[u].replace(v,"")),e=d.slice(0,d.length-1).concat(e),s=0;s<e.length;s+=1)if(a=e[s],"."===a)e.splice(s,1),s-=1;else if(".."===a){if(1===s&&(".."===e[2]||".."===e[0]))break;s>0&&(e.splice(s-1,2),s-=2)}e=e.join("/")}else 0===e.indexOf("./")&&(e=e.substring(2));if((d||m)&&g){for(r=e.split("/"),s=r.length;s>0;s-=1){if(i=r.slice(0,s).join("/"),d)for(p=d.length;p>0;p-=1)if(t=g[d.slice(0,p).join("/")],t&&(t=t[i])){o=t,f=s;break}if(o)break;!l&&m&&m[i]&&(l=m[i],c=s)}!o&&l&&(o=l,f=c),o&&(r.splice(0,f,o),e=r.join("/"))}return e}function i(n,r){return function(){var i=j.call(arguments,0);return"string"!=typeof i[0]&&1===i.length&&i.push(null),s.apply(e,i.concat([n,r]))}}function t(e){return function(n){return r(n,e)}}function o(e){return function(n){d[e]=n}}function u(r){if(n(g,r)){var i=g[r];delete g[r],m[r]=!0,c.apply(e,i)}if(!n(d,r)&&!n(m,r))throw new Error("No "+r);return d[r]}function f(e){var n,r=e?e.indexOf("!"):-1;return r>-1&&(n=e.substring(0,r),e=e.substring(r+1,e.length)),[n,e]}function l(e){return function(){return h&&h.config&&h.config[e]||{}}}var c,s,p,a,d={},g={},h={},m={},y=Object.prototype.hasOwnProperty,j=[].slice,v=/\.js$/;p=function(e,n){var i,o=f(e),l=o[0];return e=o[1],l&&(l=r(l,n),i=u(l)),l?e=i&&i.normalize?i.normalize(e,t(n)):r(e,n):(e=r(e,n),o=f(e),l=o[0],e=o[1],l&&(i=u(l))),{f:l?l+"!"+e:e,n:e,pr:l,p:i}},a={require:function(e){return i(e)},exports:function(e){var n=d[e];return"undefined"!=typeof n?n:d[e]={}},module:function(e){return{id:e,uri:"",exports:d[e],config:l(e)}}},c=function(r,t,f,l){var c,s,h,y,j,v,x=[],b=typeof f;if(l=l||r,"undefined"===b||"function"===b){for(t=!t.length&&f.length?["require","exports","module"]:t,j=0;j<t.length;j+=1)if(y=p(t[j],l),s=y.f,"require"===s)x[j]=a.require(r);else if("exports"===s)x[j]=a.exports(r),v=!0;else if("module"===s)c=x[j]=a.module(r);else if(n(d,s)||n(g,s)||n(m,s))x[j]=u(s);else{if(!y.p)throw new Error(r+" missing "+s);y.p.load(y.n,i(l,!0),o(s),{}),x[j]=d[s]}h=f?f.apply(d[r],x):void 0,r&&(c&&c.exports!==e&&c.exports!==d[r]?d[r]=c.exports:h===e&&v||(d[r]=h))}else r&&(d[r]=f)},requirejs=require=s=function(n,r,i,t,o){if("string"==typeof n)return a[n]?a[n](r):u(p(n,r).f);if(!n.splice){if(h=n,h.deps&&s(h.deps,h.callback),!r)return;r.splice?(n=r,r=i,i=null):n=e}return r=r||function(){},"function"==typeof i&&(i=t,t=o),t?c(e,n,r,i):setTimeout(function(){c(e,n,r,i)},4),s},s.config=function(e){return s(e)},requirejs._defined=d,define=function(e,r,i){if("string"!=typeof e)throw new Error("See almond README: incorrect module build, no module name");r.splice||(i=r,r=[]),n(d,e)||n(g,e)||(g[e]=[e,r,i])},define.amd={jQuery:!0}}();
}

nlapiLogExecution = _.wrap(nlapiLogExecution, function (fn) {
    var adjustedArgs = _.toArray(arguments).slice(1);
    adjustedArgs[1] += '';

    if (typeof adjustedArgs[2] != 'undefined' && typeof adjustedArgs[2] == 'string')
    {
        var chunk_msgs = adjustedArgs[2].match(/.{1,3999}/g);
        for (var i = 0; i < chunk_msgs.length; i++) {
            adjustedArgs[2] = chunk_msgs[i];
            fn.apply(this, adjustedArgs);
        }
    }
    else
    {
        nlapiLogExecution('ERROR','nlapiLogExecution', 'Cannot log specified variable, type: ' + typeof adjustedArgs[2])
    }

});

_LogJsonToFile = function (name, logstring, folderid, schedScriptHandler) {
    var LocalbEnableLogOnFile = false;

    if (typeof bEnableLogOnFile != 'undefined') {
        LocalbEnableLogOnFile = (bEnableLogOnFile == 'T')
    }

    try {
        if (LocalbEnableLogOnFile && folderid > 0) {

            nlapiLogExecution('DEBUG', '_LogToFile', 'Logging to file: bEnableLogOnFile: ' + LocalbEnableLogOnFile + ' folderIdForLogOnFile: ' + folderid)

            if (typeof schedScriptHandler != 'undefined') {
                schedScriptHandler.checkIfICanContinueOrRescheduleScript();
            }

            var File = nlapiCreateFile(name + '.json', 'PLAINTEXT', logstring);
            var folderIdForLogOnFile = parseInt(folderid);
            File.setFolder(folderIdForLogOnFile);

            nlapiSubmitFile(File);
        }
    }
    catch (oExc) {
        nlapiLogExecution('ERROR', '_LogToFile', 'Cannot save the log to file: ' + oExc.toString())
    }
}

_CreateJSONFile = function (name, logstring) {
    'use strict'

    if (typeof folderidForSaveJSONStaticResources == 'undefined')
    {
      var folderidForSaveJSONStaticResources = -15;
    }

    try {

        if (!logstring) {
            throw 'filename: ' + name + ' ,you must specify a string for save into JSON file, logstring: ' + logstring
        }

        var size = 5120000;
        if (logstring.length > size)// 5120000 = 5000 * 1014     5120 is 5Mb, using 5000 is only for security bound
        {

            var sRemainingMessage = logstring;
            var bOneLogWritten = false;
            var iCount = 0;
            while (sRemainingMessage.length > 0 || !bOneLogWritten) {
                var sLoggingPart = sRemainingMessage.substr(0, size);
                sRemainingMessage = sRemainingMessage.substr(size);

                if (typeof schedScriptHandler != 'undefined') {
                    schedScriptHandler.checkIfICanContinueOrRescheduleScript();
                }

                var filename = name + '_' + iCount + '.json';

                var File = nlapiCreateFile(filename, 'PLAINTEXT', sLoggingPart);

                File.setFolder(folderidForSaveJSONStaticResources);

                nlapiSubmitFile(File);
                nlapiLogExecution('DEBUG', 'run', 'File ' + iCount + ' created: ' + name);

                iCount++;
                bOneLogWritten = true;
            }


        }
        else {
            if (typeof schedScriptHandler != 'undefined') {
                schedScriptHandler.checkIfICanContinueOrRescheduleScript();
            }

            var File = nlapiCreateFile(name + '_0.json', 'PLAINTEXT', logstring);
            var folderIdForLogOnFile = folderidForSaveJSONStaticResources;
            File.setFolder(folderIdForLogOnFile);

            nlapiSubmitFile(File);
            nlapiLogExecution('DEBUG', 'run', 'File created: ' + name);
        }


    }
    catch (oExc) {
        nlapiLogExecution('ERROR', '_LogToFile', 'Cannot save the log to file: ' + oExc.toString())
    }
}
var clu = {};
// --- costanti
clu.cnst = {};
clu.cnst.FW = {};
// --- funzioni
clu.func = {};
clu.func.FW = {};
// --- classi
clu.cla = {};
clu.cla.FW = {};
// --- tipi di record/field
clu.tab = {};
clu.tab.FW = {};
clu.entfld = {};
clu.entfld.FW = {};
clu.tranbodyfld = {};
clu.tranbodyfld.bundle = {};
clu.tranbodyfld.FW = {};
clu.trancolfld = {};
clu.trancolfld.FW = {};
clu.otherfld = {};
clu.otherfld.FW = {};
clu.itemfld = {};
clu.itemfld.FW = {};
clu.crmfld = {};
clu.crmfld.FW = {};
// --- tipi di script
// CLIENT / UE
clu.form = {};
clu.form.FW = {};
// SCHEDULED
clu.proc = {};
clu.proc.FW = {};
// WIZARD (suitelet)
clu.wiz = {};
clu.wiz.FW = {};
// PORTLET
clu.por = {};
clu.por.FW = {};
// SUITELET
clu.sui = {};
clu.sui.FW = {};
// MASS UPDATE
clu.upd = {};
clu.upd.FW = {};
// --- ricerche/report
clu.search = {};
clu.search.FW = {};
// INSTALL SCRIPT
clu.inst = {};
clu.inst.FW = {};
// RESTLET
clu.rest = {};
clu.rest.FW = {};




// ----------------------------------------------------------
// ALTRE COSTANTI
// ----------------------------------------------------------
clu.cnst.checkbox = {};
clu.cnst.checkbox.checked = 'T';
clu.cnst.checkbox.unchecked = 'F';

clu.cnst.pageOp = {};
clu.cnst.pageOp.view = 'view';
clu.cnst.pageOp.edit = 'edit';
clu.cnst.pageOp.create = 'create';
clu.cnst.pageOp.copy = 'copy';
clu.cnst.pageOp.directListEdit = 'xedit';
clu.cnst.pageOp.del = 'delete';
clu.cnst.pageOp.print = 'print';
clu.cnst.pageOp.email = 'email';
clu.cnst.pageOp.approve = 'approve';
clu.cnst.pageOp.pack = 'pack';
clu.cnst.pageOp.ship = 'ship';

clu.cnst.debug = {};
clu.cnst.debug.all = false;
clu.cnst.debug.none = false;
clu.cnst.debug.FW = {};
clu.cnst.debug.FW.all = false;
clu.cnst.debug.FW.none = false;

clu.cnst.adminEmails = ['diagnostic@clustin.com'];

// ----------------------------------------------------------
// DATI CLUSTIN
// ----------------------------------------------------------
clu.cnst.clustinData = {};
clu.cnst.clustinData.FiscalCode = '03405810049';


// ----------------------------------------------------------
// BUNDLE TRANSACTION BODY FIELDS
// ----------------------------------------------------------
// International Tax Reports
clu.tranbodyfld.bundle.ITR_NatureOfTransactionCode = {};
clu.tranbodyfld.bundle.ITR_NatureOfTransactionCode = 'custbody_notc';
clu.tranbodyfld.bundle.ITR_DeliveryTerms = {};
clu.tranbodyfld.bundle.ITR_DeliveryTerms = 'custbody_delivery_terms';
clu.tranbodyfld.bundle.ITR_TaxCodeNonDeductible = {};
clu.tranbodyfld.bundle.ITR_TaxCodeNonDeductible.id = 'custrecord_4110_non_deductible';
// Withholding Tax
clu.tranbodyfld.bundle.WHT_PaymentInternalIDSourcePayment = {};
clu.tranbodyfld.bundle.WHT_PaymentInternalIDSourcePayment = 'custbody_4601_pymnt_ref_id';
clu.tranbodyfld.bundle.WHT_ReferenceDocumentInternalID = {};
clu.tranbodyfld.bundle.WHT_ReferenceDocumentInternalID = 'custbody_4601_doc_ref_id';


// ----------------------------------------------------------
// MASCHERE
// ----------------------------------------------------------

// --- MASCHERA "[FW] Config"
clu.form.FW.Config = {};
clu.form.FW.Config.vars = {};
clu.form.FW.Config.func = {};



// ----------------------------------------------------------
// SUITELET
// ----------------------------------------------------------

// SUITELET FW Serialization
clu.sui.FW.Serialization = {};
clu.sui.FW.Serialization.func = {};
clu.sui.FW.Serialization.vars = {};
// script legati alla suitelet
clu.sui.FW.Serialization.script = {};
clu.sui.FW.Serialization.script.SRV = {};
clu.sui.FW.Serialization.script.SRV.id = 'customscript_clu_fw1';
clu.sui.FW.Serialization.script.CLI = {};
clu.sui.FW.Serialization.script.CLI.id = 'customscript_clu_fw2';

// SUITELET FW Config
clu.sui.FW.Config = {};
clu.sui.FW.Config.func = {};
clu.sui.FW.Config.vars = {};
// script legati alla suitelet
clu.sui.FW.Config.script = {};
clu.sui.FW.Config.script.SRV = {};
clu.sui.FW.Config.script.SRV.id = 'customscript_clu_fw5';
clu.sui.FW.Config.script.CLI = {};
clu.sui.FW.Config.script.CLI.id = 'customscript_clu_fw6';

// SUITELET FW Submit Field
clu.sui.FW.SubmitField = {};
clu.sui.FW.SubmitField.func = {};
clu.sui.FW.SubmitField.vars = {};


// ----------------------------------------------------------
// SCHEDULED
// ----------------------------------------------------------

// ---
// SCHEDULED FW Scheduled Tasks
// ---
clu.proc.FW.SchTasks = {};
clu.proc.FW.SchTasks.func = {};
clu.proc.FW.SchTasks.vars = {};
// script legati allo scheduled task
clu.proc.FW.SchTasks.script = {};
clu.proc.FW.SchTasks.script.SRV = {};
clu.proc.FW.SchTasks.script.SRV.id = 'customscript_clu_fwXXXXXXXXXXXX';
clu.proc.FW.SchTasks.script.SRV.deployments = {};
clu.proc.FW.SchTasks.script.SRV.deployments.SchTasks_NotScheduled = {};
clu.proc.FW.SchTasks.script.SRV.deployments.SchTasks_NotScheduled.id = 'customdeploy_clu_fwXXXXXXX_XXXXXXXX';
clu.proc.FW.SchTasks.script.SRV.params = {};
clu.proc.FW.SchTasks.script.SRV.params.LivelloVerboseDebug = {};
clu.proc.FW.SchTasks.script.SRV.params.LivelloVerboseDebug.id = 'custscript_clu_fwXXXXXXXXXX_XXXXXXXXX';


// ----------------------------------------------------------
// MASS UPDATES
// ----------------------------------------------------------
// update per aggiornamento campi non aggiornabili da interfaccia NS
clu.upd.FW.SetFields = {};
clu.upd.FW.SetFields.func = {};
clu.upd.FW.SetFields.vars = {};
// script legati all'update
clu.upd.FW.SetFields.script = {};
clu.upd.FW.SetFields.script.SRV = {};
clu.upd.FW.SetFields.script.SRV.id = 'customscript_clu_fw8';
clu.upd.FW.SetFields.script.SRV.params = {};
clu.upd.FW.SetFields.script.SRV.params.FieldId = {};
clu.upd.FW.SetFields.script.SRV.params.FieldId.id = 'custscript_clu_fw8_1';
clu.upd.FW.SetFields.script.SRV.params.FieldValue = {};
clu.upd.FW.SetFields.script.SRV.params.FieldValue.id = 'custscript_clu_fw8_2';
clu.upd.FW.SetFields.script.SRV.params.UseLoadRecord = {};
clu.upd.FW.SetFields.script.SRV.params.UseLoadRecord.id = 'custscript_clu_fw8_3';
clu.upd.FW.SetFields.script.SRV.params.InterruptUpdate = {};
clu.upd.FW.SetFields.script.SRV.params.InterruptUpdate.id = 'custscript_clu_fw8_4';
// ----------------------------------------------------------



// ----------------------------------------------------------
// SAVED SEARCH
// ----------------------------------------------------------
clu.search.FW.ScheduledTask_AscendingQueue = {};
clu.search.FW.ScheduledTask_AscendingQueue.id = 'customsearch_clu_fw1';
// ----------------------------------------------------------
clu.search.FW.AggregateLock_DescendingQueue = {};
clu.search.FW.AggregateLock_DescendingQueue.id = 'customsearch_clu_fw2';
// ----------------------------------------------------------
clu.search.FW.AggregateWorkflow_DescendingQueue = {};
clu.search.FW.AggregateWorkflow_DescendingQueue.id = 'customsearch_clu_fw3';
// ----------------------------------------------------------

clu.func.FW.array = new Object();

clu.func.FW.array.indexOf = function(p_oaArray, // array in cui cercare
                                     p_oObj,  // oggetto da cercare
                                     p_bCompareAsStrings // se vale true, viene eseguita una conversione
                                                         // a stringa di ogni elemento e di quello da cercare,
                                                         // prima della comparazione
                                     ) {
  // -----------------------------------------------
  var oObjToCompareWith = null;
  var oObjToLookFor = p_oObj;
  // -----------------------------------------------
  if (p_bCompareAsStrings)
  {
    oObjToLookFor = ''+oObjToLookFor;
  }
  // -----------------------------------------------
  for (var iCount = 0; iCount < p_oaArray.length; iCount++)
  {
    oObjToCompareWith = p_oaArray[iCount];
    // -----------------------------------------------
    if (p_bCompareAsStrings)
    {
      oObjToCompareWith = ''+oObjToCompareWith;
    }
    // -----------------------------------------------
    if (oObjToCompareWith == oObjToLookFor)
    {
      return iCount;
    }
    // -----------------------------------------------
  }
  // -----------------------------------------------
  return -1;
}

clu.func.FW.array.isArray = function(p_oObj) {
    if (!p_oObj)
      return false;
    
    return p_oObj.constructor == Array;
}

clu.func.FW.array.containsKey = function (_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oMap'}, // hashtable in cui cercare
                            {id: 'oKey'}, // chiave da cercare
                            {id: 'bCompareAsString'} // se vale true, viene eseguita una conversione
                                                     // a stringa di ogni chiave e di quella da cercare
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.oaAllKeys = clu.func.FW.array.getAllKeys({oMap: _P.oMap});
  
  return (clu.func.FW.array.indexOf(_L.oaAllKeys, _P.oKey, _P.bCompareAsString) >= 0);
}

// ---------------------------------------------------------
// restituisce true se in _P.oMap sono presenti tutte le chiavi
// specificate in _P.oaKeys
// ---------------------------------------------------------
clu.func.FW.array.containsAllKeys = function (_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oMap'}, // hashtable in cui cercare
                            {id: 'oaKeys'}, // array di chiavi da cercare
                            {id: 'bCompareAsString'} // se vale true, viene eseguita una conversione
                                                     // a stringa di ogni chiave e di quelle da cercare
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.oaAllKeys = clu.func.FW.array.getAllKeys({oMap: _P.oMap});
  
  for (_L.iCount = 0; _L.iCount < _P.oaKeys.length; _L.iCount++)
  {
    _L.oKeyToFind = _P.oaKeys[_L.iCount];
    if (clu.func.FW.array.indexOf(_L.oaAllKeys, _L.oKeyToFind, _P.bCompareAsString) < 0)
    {
      return false;
    }
  }
  
  return true;
}

// ---------------------------------------------------------
// restituisce true se in _P.oMap e' presente almeno una chiave
// tra quelle specificate in _P.oaKeys
// ---------------------------------------------------------
clu.func.FW.array.containsAtLeastOneKey = function (_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oMap'}, // hashtable in cui cercare
                            {id: 'oaKeys'}, // array di chiavi da cercare
                            {id: 'bCompareAsString'} // se vale true, viene eseguita una conversione
                                                     // a stringa di ogni chiave e di quelle da cercare
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.oaAllKeys = clu.func.FW.array.getAllKeys({oMap: _P.oMap});
  
  for (_L.iCount = 0; _L.iCount < _P.oaKeys.length; _L.iCount++)
  {
    _L.oKeyToFind = _P.oaKeys[_L.iCount];
    if (clu.func.FW.array.indexOf(_L.oaAllKeys, _L.oKeyToFind, _P.bCompareAsString) >= 0)
    {
      return true;
    }
  }
  
  return false;
}

clu.func.FW.array.getAllKeys = function (_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oMap'});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.saKeys = new Array();
  for (_L.sKey in _P.oMap)
  {
    if (_P.oMap.hasOwnProperty(_L.sKey))
    {
      _L.saKeys.push(_L.sKey);
    }
  }
  return _L.saKeys;
}

clu.func.FW.array.getAllValues = function (_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oMap'});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.oaValues = new Array();
  for (_L.sKey in _P.oMap)
  {
    if (_P.oMap.hasOwnProperty(_L.sKey))
    {
      _L.oaValues.push(_P.oMap[_L.sKey]);
    }
  }
  return _L.oaValues;
}

clu.func.FW.array.keyCount = function (_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oMap'});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.saAllKeys = clu.func.FW.array.getAllKeys({oMap: _P.oMap});
  return _L.saAllKeys.length;
  
  //_L.nKeyCount = 0;
  //for (_L.sKey in _P.oMap)
  //{
  //  if (_P.oMap.hasOwnProperty(_L.sKey))
  //  {
  //    _L.nKeyCount++;
  //  }
  //}
  //return _L.nKeyCount;
}

clu.func.FW.array.removeByElement = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oaArray'},
                            {id: 'oElement'});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.oaArray = _P.oaArray;
  
  for(_L.iCount = 0; _L.iCount < _L.oaArray.length; _L.iCount++)
  {
    if (_L.oaArray[_L.iCount] == _P.oElement)
    {
      _L.oaArray.splice(_L.iCount, 1);
      break;
    }
  }
  return _L.oaArray;
}

clu.func.FW.array.containsElement = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oaArray'},
                            {id: 'oElement'});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  //_L.oaArray = _P.oaArray;
  //
  //for(_L.iCount = 0; _L.iCount < _L.oaArray.length; _L.iCount++)
  //{
  //  if (_L.oaArray[_L.iCount] == _P.oElement)
  //  {
  //    return true;
  //  }
  //}
  //return false;
  return (_P.oaArray.indexOf(_P.oElement) >= 0);
}

clu.func.FW.array.removeMapElementsByKey = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oMap'},
                            {id: 'oaKeyToRemove'});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.oMapToRet = new Array();
  
  for (_L.oKey in _P.oMap)
  {
    if (clu.func.FW.array.indexOf(_P.oaKeyToRemove, _L.oKey) == -1)
    {
      _L.oMapToRet[_L.oKey] = _P.oMap[_L.oKey];
    }
  }
  
  return _L.oMapToRet;
}

// ---------------------------------------------------------
// dato l'array _P.oaArray, restituisce un'hashtable cosi' composta:
// - chiave: valore dell'elemento duplicato (_P.oaArray[idx])
// - valore: object composto da:
//           .nCount = numero di occorrenze dell'elemento
// ---------------------------------------------------------
clu.func.FW.array.getDuplicateElements = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oaArray'});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.oMapElementsCount = new Array();
  
  for (_L.iCount = 0; _L.iCount < _P.oaArray.length; _L.iCount++)
  {
    _L.oElementValue = _P.oaArray[_L.iCount];
    if (typeof(_L.oMapElementsCount[_L.oElementValue]) == 'undefined')
    {
      _L.oMapElementsCount[_L.oElementValue] =
      {
        nCount: 0
      };
    }
    _L.oMapElementsCount[_L.oElementValue].nCount++;
  }
  
  _L.oMapDuplicateElements = new Array();
  for (_L.oElementValue in _L.oMapElementsCount)
  {
    if (_L.oMapElementsCount[_L.oElementValue].nCount > 1)
    {
      _L.oMapDuplicateElements[_L.oElementValue] = _L.oMapElementsCount[_L.oElementValue];
    }
  }
  
  return _L.oMapDuplicateElements;
}

// ---------------------------------------------------------
// aggiunge l'elemento _P.oElement all'array _P.oaArray se
// non ancora presente
// ATTENZIONE: VIENE MODIFICATO L'ARRAY ORIGINALE
// ---------------------------------------------------------
clu.func.FW.array.pushIfNotExists = function(_P)
{
  var _L = {};
  _L.oaParDescr = [{id: 'oaArray'},
                   {id: 'oElement'},
                   {id: 'bCompareAsStrings', defVal: false}];
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.bExists = false;
  
  if (_P.bCompareAsStrings)
  {
    _L.bExists = (clu.func.FW.array.indexOf(_P.oaArray, _P.oElement, _P.bCompareAsStrings) != -1);
  }
  else
  {
    _L.bExists = (_P.oaArray.indexOf(_P.oElement) != -1);
  }
  
  if (!_L.bExists)
  {
    _P.oaArray.push(_P.oElement);
  }
}

// ---------------------------------------------------------
// checks if two arrays are equal, in a shallow way:
// - it does not go recursively if elemnts of the arrays
//   are arrays themselves (this can be enhanced, addind a
//   new parameter)
// - if different instances of objects with same members
//   result in being different (in general, {b:1} != {b:1})
// - the arrays elements mush have the same order (it can be
//   implemented to behave differently adding a new
//   parameter)
// 
// NOTE: if both arrays are null, true is returned
// ---------------------------------------------------------
clu.func.FW.array.equal = function(_P)
{
  var _L = {
    sFunctionName: 'clu.func.FW.array.equal',
    oaParDescr: [{id: 'oaArray1'},
                 {id: 'oaArray2'}
                ]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  if (_P.oaArray1 == null
      && _P.oaArray2 == null)
  {
    return true;
  }
  
  // if one of the arrays is null,
  // but not both, then they are different
  if (_P.oaArray1 == null
      || _P.oaArray2 == null)
  {
    return false;
  }
  
  // length must be the same
  if (_P.oaArray1.length != _P.oaArray2.length)
  {
    return false;
  }
  
  // checking element by element
  for (_L.iCount = 0; _L.iCount < _P.oaArray1.length; _L.iCount++)
  {
    if (_P.oaArray1[_L.iCount] != _P.oaArray2[_L.iCount])
    {
      return false;
    }
  }
  
  return true;
}

// ---------------------------------------------------------
// checks if two hashtables have exactly the same keys
// ---------------------------------------------------------
clu.func.FW.array.haveSameKeys = function (_P) {
  var _L = {
    sFunctionName: 'clu.func.FW.array.haveSameKeys',
    oaParDescr: [{id: 'oMap1'}, // hashtable 1
                 {id: 'oMap2'} // hashtable 2
                ]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  if (clu.func.FW.array.keyCount({oMap: _P.oMap1}) != clu.func.FW.array.keyCount({oMap: _P.oMap2}))
  {
    return false;
  }
  
  for (_L.oKey_Map1 in _P.oMap1)
  {
    if (typeof(_P.oMap2[_L.oKey_Map1]) == 'undefined')
    {
      return false;
    }
  }
  
  return true;
}

// ---------------------------------------------------------
// extracts the element corresponding to the given key in
// the given hashtable
// ---------------------------------------------------------
clu.func.FW.array.getByKey = function (_P) {
  var _L = {
    sFunctionName: 'clu.func.FW.array.getByKey',
    oaParDescr: [{id: 'oMap'}, // hashtable where to look for
                 {id: 'oKey'}, // key to look for
                 {id: 'bCompareAsString'} // if true, _P.oKey and every key in the
                                          // hashtable are casted to string before
                                          // being compared
                ]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.oKey_ToLookFor = _P.oKey;
  if (_P.bCompareAsString)
  {
    _L.oKey_ToLookFor = ''+_L.oKey_ToLookFor;
  }
  for (_L.oKey_Current in _P.oMap)
  {
    _L.oElem_Current = _P.oMap[_L.oKey_Current];
    if (_P.bCompareAsString)
    {
      _L.oKey_Current = ''+_L.oKey_Current;
    }
    
    if (_L.oKey_Current == _L.oKey_ToLookFor)
    {
      return _L.oElem_Current;
    }
  }
  
  return null;
}



clu.func.FW.crypto = new Object();
clu.func.FW.crypto.vars = new Object();
clu.func.FW.crypto.func = new Object();


// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// UTF-8
// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
clu.func.FW.crypto.utf8_encode = function( argString ) {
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

clu.func.FW.crypto.utf8_decode = function( str_data ) {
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


// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// MD5
// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
clu.func.FW.crypto.md5 = function(str) {
    // http://kevin.vanzonneveld.net
    // +   original by: Webtoolkit.info (http://www.webtoolkit.info/)
    // + namespaced by: Michael White (http://getsprink.com)
    // +    tweaked by: Jack
    // +   improved by: Kevin van Zonneveld (http://kevin.vanzonneveld.net)
    // +      input by: Brett Zamir (http://brett-zamir.me)
    // +   bugfixed by: Kevin van Zonneveld (http://kevin.vanzonneveld.net)
    // -    depends on: utf8_encode
    // *     example 1: md5('Kevin van Zonneveld');
    // *     returns 1: '6e658d4bfcb59cc13f96c14450ac40b9'
 
    var xl;
 
    var rotateLeft = function (lValue, iShiftBits) {
        return (lValue<<iShiftBits) | (lValue>>>(32-iShiftBits));
    };
 
    var addUnsigned = function (lX,lY) {
        var lX4,lY4,lX8,lY8,lResult;
        lX8 = (lX & 0x80000000);
        lY8 = (lY & 0x80000000);
        lX4 = (lX & 0x40000000);
        lY4 = (lY & 0x40000000);
        lResult = (lX & 0x3FFFFFFF)+(lY & 0x3FFFFFFF);
        if (lX4 & lY4) {
            return (lResult ^ 0x80000000 ^ lX8 ^ lY8);
        }
        if (lX4 | lY4) {
            if (lResult & 0x40000000) {
                return (lResult ^ 0xC0000000 ^ lX8 ^ lY8);
            } else {
                return (lResult ^ 0x40000000 ^ lX8 ^ lY8);
            }
        } else {
            return (lResult ^ lX8 ^ lY8);
        }
    };
 
    var _F = function (x,y,z) { return (x & y) | ((~x) & z); };
    var _G = function (x,y,z) { return (x & z) | (y & (~z)); };
    var _H = function (x,y,z) { return (x ^ y ^ z); };
    var _I = function (x,y,z) { return (y ^ (x | (~z))); };
 
    var _FF = function (a,b,c,d,x,s,ac) {
        a = addUnsigned(a, addUnsigned(addUnsigned(_F(b, c, d), x), ac));
        return addUnsigned(rotateLeft(a, s), b);
    };
 
    var _GG = function (a,b,c,d,x,s,ac) {
        a = addUnsigned(a, addUnsigned(addUnsigned(_G(b, c, d), x), ac));
        return addUnsigned(rotateLeft(a, s), b);
    };
 
    var _HH = function (a,b,c,d,x,s,ac) {
        a = addUnsigned(a, addUnsigned(addUnsigned(_H(b, c, d), x), ac));
        return addUnsigned(rotateLeft(a, s), b);
    };
 
    var _II = function (a,b,c,d,x,s,ac) {
        a = addUnsigned(a, addUnsigned(addUnsigned(_I(b, c, d), x), ac));
        return addUnsigned(rotateLeft(a, s), b);
    };
 
    var convertToWordArray = function (str) {
        var lWordCount;
        var lMessageLength = str.length;
        var lNumberOfWords_temp1=lMessageLength + 8;
        var lNumberOfWords_temp2=(lNumberOfWords_temp1-(lNumberOfWords_temp1 % 64))/64;
        var lNumberOfWords = (lNumberOfWords_temp2+1)*16;
        var lWordArray=new Array(lNumberOfWords-1);
        var lBytePosition = 0;
        var lByteCount = 0;
        while ( lByteCount < lMessageLength ) {
            lWordCount = (lByteCount-(lByteCount % 4))/4;
            lBytePosition = (lByteCount % 4)*8;
            lWordArray[lWordCount] = (lWordArray[lWordCount] | (str.charCodeAt(lByteCount)<<lBytePosition));
            lByteCount++;
        }
        lWordCount = (lByteCount-(lByteCount % 4))/4;
        lBytePosition = (lByteCount % 4)*8;
        lWordArray[lWordCount] = lWordArray[lWordCount] | (0x80<<lBytePosition);
        lWordArray[lNumberOfWords-2] = lMessageLength<<3;
        lWordArray[lNumberOfWords-1] = lMessageLength>>>29;
        return lWordArray;
    };
 
    var wordToHex = function (lValue) {
        var wordToHexValue="",wordToHexValue_temp="",lByte,lCount;
        for (lCount = 0;lCount<=3;lCount++) {
            lByte = (lValue>>>(lCount*8)) & 255;
            wordToHexValue_temp = "0" + lByte.toString(16);
            wordToHexValue = wordToHexValue + wordToHexValue_temp.substr(wordToHexValue_temp.length-2,2);
        }
        return wordToHexValue;
    };
 
    var x=[],
        k,AA,BB,CC,DD,a,b,c,d,
        S11=7, S12=12, S13=17, S14=22,
        S21=5, S22=9 , S23=14, S24=20,
        S31=4, S32=11, S33=16, S34=23,
        S41=6, S42=10, S43=15, S44=21;
 
    str = clu.func.FW.crypto.utf8_encode(str);
    x = convertToWordArray(str);
    a = 0x67452301; b = 0xEFCDAB89; c = 0x98BADCFE; d = 0x10325476;
    
    xl = x.length;
    for (k=0;k<xl;k+=16) {
        AA=a; BB=b; CC=c; DD=d;
        a=_FF(a,b,c,d,x[k+0], S11,0xD76AA478);
        d=_FF(d,a,b,c,x[k+1], S12,0xE8C7B756);
        c=_FF(c,d,a,b,x[k+2], S13,0x242070DB);
        b=_FF(b,c,d,a,x[k+3], S14,0xC1BDCEEE);
        a=_FF(a,b,c,d,x[k+4], S11,0xF57C0FAF);
        d=_FF(d,a,b,c,x[k+5], S12,0x4787C62A);
        c=_FF(c,d,a,b,x[k+6], S13,0xA8304613);
        b=_FF(b,c,d,a,x[k+7], S14,0xFD469501);
        a=_FF(a,b,c,d,x[k+8], S11,0x698098D8);
        d=_FF(d,a,b,c,x[k+9], S12,0x8B44F7AF);
        c=_FF(c,d,a,b,x[k+10],S13,0xFFFF5BB1);
        b=_FF(b,c,d,a,x[k+11],S14,0x895CD7BE);
        a=_FF(a,b,c,d,x[k+12],S11,0x6B901122);
        d=_FF(d,a,b,c,x[k+13],S12,0xFD987193);
        c=_FF(c,d,a,b,x[k+14],S13,0xA679438E);
        b=_FF(b,c,d,a,x[k+15],S14,0x49B40821);
        a=_GG(a,b,c,d,x[k+1], S21,0xF61E2562);
        d=_GG(d,a,b,c,x[k+6], S22,0xC040B340);
        c=_GG(c,d,a,b,x[k+11],S23,0x265E5A51);
        b=_GG(b,c,d,a,x[k+0], S24,0xE9B6C7AA);
        a=_GG(a,b,c,d,x[k+5], S21,0xD62F105D);
        d=_GG(d,a,b,c,x[k+10],S22,0x2441453);
        c=_GG(c,d,a,b,x[k+15],S23,0xD8A1E681);
        b=_GG(b,c,d,a,x[k+4], S24,0xE7D3FBC8);
        a=_GG(a,b,c,d,x[k+9], S21,0x21E1CDE6);
        d=_GG(d,a,b,c,x[k+14],S22,0xC33707D6);
        c=_GG(c,d,a,b,x[k+3], S23,0xF4D50D87);
        b=_GG(b,c,d,a,x[k+8], S24,0x455A14ED);
        a=_GG(a,b,c,d,x[k+13],S21,0xA9E3E905);
        d=_GG(d,a,b,c,x[k+2], S22,0xFCEFA3F8);
        c=_GG(c,d,a,b,x[k+7], S23,0x676F02D9);
        b=_GG(b,c,d,a,x[k+12],S24,0x8D2A4C8A);
        a=_HH(a,b,c,d,x[k+5], S31,0xFFFA3942);
        d=_HH(d,a,b,c,x[k+8], S32,0x8771F681);
        c=_HH(c,d,a,b,x[k+11],S33,0x6D9D6122);
        b=_HH(b,c,d,a,x[k+14],S34,0xFDE5380C);
        a=_HH(a,b,c,d,x[k+1], S31,0xA4BEEA44);
        d=_HH(d,a,b,c,x[k+4], S32,0x4BDECFA9);
        c=_HH(c,d,a,b,x[k+7], S33,0xF6BB4B60);
        b=_HH(b,c,d,a,x[k+10],S34,0xBEBFBC70);
        a=_HH(a,b,c,d,x[k+13],S31,0x289B7EC6);
        d=_HH(d,a,b,c,x[k+0], S32,0xEAA127FA);
        c=_HH(c,d,a,b,x[k+3], S33,0xD4EF3085);
        b=_HH(b,c,d,a,x[k+6], S34,0x4881D05);
        a=_HH(a,b,c,d,x[k+9], S31,0xD9D4D039);
        d=_HH(d,a,b,c,x[k+12],S32,0xE6DB99E5);
        c=_HH(c,d,a,b,x[k+15],S33,0x1FA27CF8);
        b=_HH(b,c,d,a,x[k+2], S34,0xC4AC5665);
        a=_II(a,b,c,d,x[k+0], S41,0xF4292244);
        d=_II(d,a,b,c,x[k+7], S42,0x432AFF97);
        c=_II(c,d,a,b,x[k+14],S43,0xAB9423A7);
        b=_II(b,c,d,a,x[k+5], S44,0xFC93A039);
        a=_II(a,b,c,d,x[k+12],S41,0x655B59C3);
        d=_II(d,a,b,c,x[k+3], S42,0x8F0CCC92);
        c=_II(c,d,a,b,x[k+10],S43,0xFFEFF47D);
        b=_II(b,c,d,a,x[k+1], S44,0x85845DD1);
        a=_II(a,b,c,d,x[k+8], S41,0x6FA87E4F);
        d=_II(d,a,b,c,x[k+15],S42,0xFE2CE6E0);
        c=_II(c,d,a,b,x[k+6], S43,0xA3014314);
        b=_II(b,c,d,a,x[k+13],S44,0x4E0811A1);
        a=_II(a,b,c,d,x[k+4], S41,0xF7537E82);
        d=_II(d,a,b,c,x[k+11],S42,0xBD3AF235);
        c=_II(c,d,a,b,x[k+2], S43,0x2AD7D2BB);
        b=_II(b,c,d,a,x[k+9], S44,0xEB86D391);
        a=addUnsigned(a,AA);
        b=addUnsigned(b,BB);
        c=addUnsigned(c,CC);
        d=addUnsigned(d,DD);
    }
 
    var temp = wordToHex(a)+wordToHex(b)+wordToHex(c)+wordToHex(d);
 
    return temp.toLowerCase();
}


// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// BASE64
// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
clu.func.FW.crypto.vars.base64_keyStr = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=';
clu.func.FW.crypto.base64_encode = function (input) {
    var output = '';
    var chr1, chr2, chr3, enc1, enc2, enc3, enc4;
    var i = 0;

    input = clu.func.FW.crypto.utf8_encode(input);

    while (i < input.length) {

        chr1 = input.charCodeAt(i++);
        chr2 = input.charCodeAt(i++);
        chr3 = input.charCodeAt(i++);

        enc1 = chr1 >> 2;
        enc2 = ((chr1 & 3) << 4) | (chr2 >> 4);
        enc3 = ((chr2 & 15) << 2) | (chr3 >> 6);
        enc4 = chr3 & 63;

        if (isNaN(chr2)) {
            enc3 = enc4 = 64;
        } else if (isNaN(chr3)) {
            enc4 = 64;
        }

        output = output +
        clu.func.FW.crypto.vars.base64_keyStr.charAt(enc1) + clu.func.FW.crypto.vars.base64_keyStr.charAt(enc2) +
        clu.func.FW.crypto.vars.base64_keyStr.charAt(enc3) + clu.func.FW.crypto.vars.base64_keyStr.charAt(enc4);

    }

    return output;
},

clu.func.FW.crypto.base64_decode = function (input) {
    var output = '';
    var chr1, chr2, chr3;
    var enc1, enc2, enc3, enc4;
    var i = 0;

    input = input.replace(/[^A-Za-z0-9\+\/\=]/g, '');

    while (i < input.length) {

        enc1 = clu.func.FW.crypto.vars.base64_keyStr.indexOf(input.charAt(i++));
        enc2 = clu.func.FW.crypto.vars.base64_keyStr.indexOf(input.charAt(i++));
        enc3 = clu.func.FW.crypto.vars.base64_keyStr.indexOf(input.charAt(i++));
        enc4 = clu.func.FW.crypto.vars.base64_keyStr.indexOf(input.charAt(i++));

        chr1 = (enc1 << 2) | (enc2 >> 4);
        chr2 = ((enc2 & 15) << 4) | (enc3 >> 2);
        chr3 = ((enc3 & 3) << 6) | enc4;

        output = output + String.fromCharCode(chr1);

        if (enc3 != 64) {
            output = output + String.fromCharCode(chr2);
        }
        if (enc4 != 64) {
            output = output + String.fromCharCode(chr3);
        }

    }

    output = clu.func.FW.crypto.utf8_decode(output);

    return output;

}

// =============================================================
// Convert a raw string to a hex string
// =============================================================
clu.func.FW.crypto.rstr2hex = function(input)
{
  try { hexcase } catch(e) { hexcase=0; }
  var hex_tab = hexcase ? "0123456789ABCDEF" : "0123456789abcdef";
  var output = "";
  var x;
  for(var i = 0; i < input.length; i++)
  {
    x = input.charCodeAt(i);
    output += hex_tab.charAt((x >>> 4) & 0x0F)
           +  hex_tab.charAt( x        & 0x0F);
  }
  return output;
}

// =============================================================
// Encode a string as utf-8.
// For efficiency, this assumes the input is valid utf-16.
// =============================================================
clu.func.FW.crypto.str2rstr_utf8 = function(input)
{
  var output = "";
  var i = -1;
  var x, y;

  while(++i < input.length)
  {
    /* Decode utf-16 surrogate pairs */
    x = input.charCodeAt(i);
    y = i + 1 < input.length ? input.charCodeAt(i + 1) : 0;
    if(0xD800 <= x && x <= 0xDBFF && 0xDC00 <= y && y <= 0xDFFF)
    {
      x = 0x10000 + ((x & 0x03FF) << 10) + (y & 0x03FF);
      i++;
    }

    /* Encode output as utf-8 */
    if(x <= 0x7F)
      output += String.fromCharCode(x);
    else if(x <= 0x7FF)
      output += String.fromCharCode(0xC0 | ((x >>> 6 ) & 0x1F),
                                    0x80 | ( x         & 0x3F));
    else if(x <= 0xFFFF)
      output += String.fromCharCode(0xE0 | ((x >>> 12) & 0x0F),
                                    0x80 | ((x >>> 6 ) & 0x3F),
                                    0x80 | ( x         & 0x3F));
    else if(x <= 0x1FFFFF)
      output += String.fromCharCode(0xF0 | ((x >>> 18) & 0x07),
                                    0x80 | ((x >>> 12) & 0x3F),
                                    0x80 | ((x >>> 6 ) & 0x3F),
                                    0x80 | ( x         & 0x3F));
  }
  return output;
}


clu.func.FW.number = new Object();

// fa il parse della stringa convertendola in un numero decimale
// restituisce un oggetto dello stesso tipo del primo parametro:
// - se il primo parametro e' una stringa, restituisce un number
// - se il primo parametro e' un array di stringhe, restituisce un
//   array di number
clu.func.FW.number.safeParseFloat = function(p_sString) {
  if (p_sString == null
      || typeof(p_sString) == 'undefined')
  {
    p_sString = '';
  }
  
  var b1stParamIsArray = (p_sString.constructor==Array);
  
  var saStrings = p_sString;
  var naNumbers = new Array();
  if (!b1stParamIsArray)
  {
    saStrings = new Array(''+saStrings);
  }
  for (var iCount = 0; iCount < saStrings.length; iCount++)
  {
    var nFloat = parseFloat(''+saStrings[iCount], 10);
    if (isNaN(nFloat))
      nFloat = 0;
    naNumbers.push(nFloat);
  }

  if (!b1stParamIsArray)
  {
    return naNumbers[0];
  }
  
  return naNumbers;
}

// fa il parse della stringa convertendola in un numero intero
// restituisce un oggetto dello stesso tipo del primo parametro:
// - se il primo parametro e' una stringa, restituisce un number
// - se il primo parametro e' un array di stringhe, restituisce un
//   array di number
clu.func.FW.number.safeParseInt = function(p_sString) {
  if (p_sString == null
      || typeof(p_sString) == 'undefined')
  {
    p_sString = '';
  }
  
  var b1stParamIsArray = (p_sString.constructor==Array);
  
  var saStrings = p_sString;
  var naNumbers = new Array();
  if (!b1stParamIsArray)
  {
    saStrings = new Array(''+saStrings);
  }
  for (var iCount = 0; iCount < saStrings.length; iCount++)
  {
    var nInt = parseInt(''+saStrings[iCount], 10);
    if (isNaN(nInt))
      nInt = 0;
    naNumbers.push(nInt);
  }

  if (!b1stParamIsArray)
  {
    return naNumbers[0];
  }
  
  return naNumbers;
}

clu.func.FW.number.convertiPercInNum = function(p_sPerc) {
  var nNum = 0.0;
  if (!clu.func.FW.string.isEmptyString(p_sPerc))
  {
    nNum = clu.func.FW.number.safeParseFloat(p_sPerc.replace('%',''));
  }
  return nNum;
}

// arrotonda il numero nNumber, lasciando il numero di cifre decimali specificate
clu.func.FW.number.arrotonda = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'nNumber'},
                            {id: 'nDecimali', defVal: 2});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.nPotenza10 = 1;
  for (_L.iCount = 0; _L.iCount < _P.nDecimali; _L.iCount++)
  {
    _L.nPotenza10 *= 10;
  }
  
  _L.nNumberShifted = Math.round(_P.nNumber * _L.nPotenza10);
  
  return _L.nNumberShifted / _L.nPotenza10;
}


clu.func.FW.verbosedebug = {};
clu.func.FW.verbosedebug.func = {};

// ------------------------------------
// costanti per parametri funzioni libreria
// ------------------------------------
clu.func.FW.verbosedebug.cnst = {};
// ------------------------------------
clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG = '__UID_CALLER__NO_DEBUG';
// ------------------------------------
clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERBOSE_DEBUG = 'VD';
clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG = 'VVD';
// ------------------------------------

// ------------------------------------
// variabili interne alla libreria
// ------------------------------------
clu.func.FW.verbosedebug.vars = {};
// ------------------------------------
clu.func.FW.verbosedebug.vars.oMap_Callers_DebugActive = {}; // hashtable composta da:
                                                             // - key: UID caller
                                                             // - value: boolean che indica se il Verbose Debug e' attivo per il Caller
clu.func.FW.verbosedebug.vars.oMap_Callers_DebugLevel = {}; // hashtable composta da:
                                                            // - key: UID caller
                                                            // - value: string contenente il livello di debug per il caller
clu.func.FW.verbosedebug.vars.oMap_Callers_MsgLogPrefix = {}; // hashtable composta da:
                                                              // - key: UID caller
                                                              // - value: string contenente il prefisso da aggiungere davanti al parametro _P.sMsg ad ogni chiamata di log
clu.func.FW.verbosedebug.vars.oMap_Callers_ClientLogInTextarea = {}; // hashtable composta da:
                                                                     // - key: UID caller
                                                                     // - value: id della textarea client side in cui aggiungere i messaggi di log.
                                                                     // Per gli UID caller per cui non esiste un'entry in questa hashtable, verra' utilizzato
                                                                     // semplicemente nlapiLogExecution
// ------------------------------------

// ======================================================================
// inizializza il livello di debug per il Caller specificato
// ======================================================================
clu.func.FW.verbosedebug.init = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sUIDCaller'}, // UID del chiamante
                            {id: 'sVerboseDebugLevel'}, // accetta una delle costanti clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__*
                                                       // se il valore non e' riconosciuto, viene impostato a ''
                            {id: 'sLimitToEmailsCSV', defVal: ''}, // stringa CSV che contiene le email degli utenti a cui limitare il verbose debug
                            {id: 'bPrefixMsgWithGUID', defVal: true} // se impostato a true, aggiunge una stringa che individua la sessione e il contesto
                                                                     // davanti al parametro _P.sMsg, ad ogni chiamata di log
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  if (_P.sUIDCaller == clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG)
  {
    return;
  }
  
  _L.bVerboseDebugActive = true;
  _L.sVerboseDebugLevel = _P.sVerboseDebugLevel;
  if (_L.sVerboseDebugLevel != clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERBOSE_DEBUG
      && _L.sVerboseDebugLevel != clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG)
  {
    _L.bVerboseDebugActive = false;
    _L.sVerboseDebugLevel = '';
  }
  
  if (_L.bVerboseDebugActive)
  {
    _L.saLimitToEmails = clu.func.FW.string.split(_P.sLimitToEmailsCSV, ',');
    if (_L.saLimitToEmails.length > 0)
    {
      _L.sCurrUsrEmail = nlapiGetContext().getEmail();
      if (clu.func.FW.array.indexOf(_L.saLimitToEmails, _L.sCurrUsrEmail) < 0)
      {
        _L.bVerboseDebugActive = false;
        _L.sVerboseDebugLevel = '';
      }
    }
  }
  
  clu.func.FW.verbosedebug.vars.oMap_Callers_DebugActive[_P.sUIDCaller] = _L.bVerboseDebugActive;
  clu.func.FW.verbosedebug.vars.oMap_Callers_DebugLevel[_P.sUIDCaller] = _L.sVerboseDebugLevel;
  clu.func.FW.verbosedebug.vars.oMap_Callers_MsgLogPrefix[_P.sUIDCaller] = '';
  if (_P.bPrefixMsgWithGUID)
  {
    clu.func.FW.verbosedebug.vars.oMap_Callers_MsgLogPrefix[_P.sUIDCaller] = clu.func.FW.verbosedebug.func.getRandStr_ForVerboseDebugPfx();
  }
  
  // ---------------------------------------
  // log init per caller
  // ---------------------------------------
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sUIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERBOSE_DEBUG,
                                sTitle: 'VerboseDebug init for ' + _P.sUIDCaller,
                                sMsg: 'VerboseDebug init for ' + _P.sUIDCaller});
}

// ===========================================================================================
// This API should be called after the clu.func.FW.verbosedebug.init API,
// for adding some UI objects for client side logging.
// 
// If this API is not called server side, client side the clu.func.FW.verbosedebug.log
// API will try to log through nlapiLogExecution
// ===========================================================================================
clu.func.FW.verbosedebug.server_InitForClient = function(_P)
{
  var _L =
  {
    sFunctionName: 'clu.func.FW.verbosedebug.server_InitForClient',
    oaParDescr: [{id: 'sUIDCaller'}, // caller's UID
                 {id: 'oNSUIObject'} // specifies a NS object for adding an hidden field for
                                     // client side logging (nlobjForm, nlobjAssistant, etc.)
                ]
  }
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sUIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: 'begin'
                                    + '; _P.sUIDCaller = ' + _P.sUIDCaller
                                    + '; _P.oNSUIObject = ' + _P.oNSUIObject});
  
  // ---------------------------------------------
  // checking if log the specified level of log
  // should be actually enabled
  // ---------------------------------------------
  if (_P.sUIDCaller == clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG)
  {
    return;
  }
  
  if (typeof(clu.func.FW.verbosedebug.vars.oMap_Callers_DebugLevel[_P.sUIDCaller]) == 'undefined')
  {
    clu.func.FW.debug.logExecution('DEBUG',
                                   _L.sFunctionName,
                                   'undefined _P.sUIDCaller: ' + _P.sUIDCaller);
    return;
  }
  
  if (!clu.func.FW.verbosedebug.vars.oMap_Callers_DebugActive[_P.sUIDCaller])
  {
    return;
  }
  
  // ---------------------------------------------
  // adding objects to the UI
  // ---------------------------------------------
  _L.sDebugProperties_FieldId = '__' + _P.sUIDCaller + '__verbosedebugproperties_client';
  _L.sDebugContainer_FieldId = '__' + _P.sUIDCaller + '__verbosedebugcontainer_client';
  _L.sNS_UI_FieldId = 'custpage_inlinehtml_' + clu.func.FW.string.replaceAll({sStringa: _L.sDebugContainer_FieldId,
                                                                              sFind: '.',
                                                                              sReplace : '_'}).toLowerCase();
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sUIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: 'adding objects to the UI'
                                    + '; _L.sDebugProperties_FieldId = ' + _L.sDebugProperties_FieldId
                                    + '; _L.sDebugContainer_FieldId = ' + _L.sDebugContainer_FieldId
                                    + '; _L.sNS_UI_FieldId = ' + _L.sNS_UI_FieldId});
  
  _L.oDebugProperties = {
    sVerboseDebugLevel: clu.func.FW.verbosedebug.vars.oMap_Callers_DebugLevel[_P.sUIDCaller]
  };
  _P.oNSUIObject.addField(_L.sNS_UI_FieldId,
                          'inlinehtml',
                          _L.sNS_UI_FieldId)
                 .setDefaultValue('<div style="border: 4px solid #AAAAAA; font-size: 10px; margin: 10px; padding: 10px; width: 900px;">'
                                + '<span style="font-size: 13px;">VERBOSE DEBUG TOOLS</span>'
                                + '<br />'
                                + '<input type="text" id="' + _L.sDebugProperties_FieldId + '" value="' + clu.func.FW.string.formatForHtml({sStringa: JSON.stringify(_L.oDebugProperties)}) + '" style="display:none;"></input>'
                                + '<a href="javascript:void(0);"'
                                +   ' onclick="if (document.getElementById(\'' + _L.sDebugContainer_FieldId + '\').style.display == \'block\')'
                                +            ' {'
                                +              ' document.getElementById(\'' + _L.sDebugContainer_FieldId + '\').style.display = \'none\';'
                                +            ' }'
                                +            ' else'
                                +            ' {'
                                +              ' document.getElementById(\'' + _L.sDebugContainer_FieldId + '\').style.display = \'block\';'
                                +            ' }'
                                +            ' return false;'
                                +            '">'
                                +   'SHOW / HIDE LOG'
                                + '</a>'
                                + '&nbsp;&nbsp;'
                                + '<a href="javascript:void(0);"'
                                +   ' onclick="document.getElementById(\'' + _L.sDebugContainer_FieldId + '\').value = \'\';'
                                +            ' return false;'
                                +            '">'
                                +   'CLEAR LOG'
                                + '</a>'
                                + '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'
                                + 'MAX BUFFER (CHARS): <input type="text" id="' + _L.sDebugContainer_FieldId + '__maxbuf" style="width: 70px" value="10000" />'
                                + '<br />'
                                + '<textarea id="' + _L.sDebugContainer_FieldId + '" style="border: 1px solid black; display: none; width: 98%; height: 250px; margin: 5px; overflow: scroll;"></textarea>'
                                + '</div>');
  
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sUIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: 'end'});
}

// ===========================================================================================
// This API should be called client side to init verbose logging engine.
// If it finds a field that was initialized server side for client side logging, then the 
// clu.func.FW.verbosedebug.log API will add the log messages to this field, otherwise it
// will try to use the nlapiLogExecution API.
// 
// If this API is not called in a client entry point init function, then the
// clu.func.FW.verbosedebug.log API will just write the logs with nlapiLogExecution.
// ===========================================================================================
clu.func.FW.verbosedebug.client_InitFromServer = function(_P)
{
  var _L =
  {
    sFunctionName: 'clu.func.FW.verbosedebug.client_InitFromServer',
    oaParDescr: [{id: 'sUIDCaller'} // caller's UID; should be the same as specified in the
                                    // server API clu.func.FW.verbosedebug.server_InitForClient
                ]
  }
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.sVerboseDebugLevel = '';

  _L.sDebugProperties_FieldId = '__' + _P.sUIDCaller + '__verbosedebugproperties_client';
  _L.sDebugContainer_FieldId = '__' + _P.sUIDCaller + '__verbosedebugcontainer_client';

  clu.func.FW.verbosedebug.vars.oMap_Callers_ClientLogInTextarea[_P.sUIDCaller] = '';

  _L.oField_VerboseDebugProperties = document.getElementById(_L.sDebugProperties_FieldId);
  if (_L.oField_VerboseDebugProperties)
  {
    _L.oDebugProperties = JSON.parse(_L.oField_VerboseDebugProperties.value);
    _L.sVerboseDebugLevel = _L.oDebugProperties.sVerboseDebugLevel;
    clu.func.FW.verbosedebug.vars.oMap_Callers_ClientLogInTextarea[_P.sUIDCaller] = _L.sDebugContainer_FieldId;
  }

  clu.func.FW.verbosedebug.init({sUIDCaller: _P.sUIDCaller,
                                 sVerboseDebugLevel: _L.sVerboseDebugLevel,
                                 sLimitToEmailsCSV: '',
                                 bPrefixMsgWithGUID: false});
}

// ======================================================================
// Executes the log for the specified sUIDCaller.
// 
// If title and/or message parameters are functions, it means that their
// value should be extracted calling that function.
// This will be done only after checked that the log has actually to be
// written.
// This way the function can avoid useless overhead for not-to-be-written
// logs (e.g. when the verbose debug is off) when the log title and / or
// message is composed by object dumps or other strings that need some
// processing to be built.
// ======================================================================
clu.func.FW.verbosedebug.log = function(_P)
{
  var _L = {
    sFunctionName: 'clu.func.FW.verbosedebug.log',
    oaParDescr: [{id: 'sUIDCaller'}, // caller's UID
                 {id: 'sVerboseDebugLevel'}, // log level; accepts values defined by
                                             // clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__*
                 {id: 'sMsg'}, // the message to be written
                 {id: 'sTitle', defVal: 'Verbose debug'}
                ]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  // ---------------------------------------------
  // checking if log has actually to be written
  // ---------------------------------------------
  if (_P.sUIDCaller == clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG)
  {
    return;
  }
  
  if (typeof(clu.func.FW.verbosedebug.vars.oMap_Callers_DebugActive[_P.sUIDCaller]) == 'undefined')
  {
    clu.func.FW.debug.logExecution('DEBUG',
                                   'undefined sUIDCaller',
                                   'undefined sUIDCaller: ' + _P.sUIDCaller);
    return;
  }
  
  if (!clu.func.FW.verbosedebug.vars.oMap_Callers_DebugActive[_P.sUIDCaller])
  {
    return;
  }
  
  if (clu.func.FW.verbosedebug.vars.oMap_Callers_DebugLevel[_P.sUIDCaller] == clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERBOSE_DEBUG)
  {
    if (_P.sVerboseDebugLevel != clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERBOSE_DEBUG)
    {
      return;
    }
  }
  
  if (clu.func.FW.verbosedebug.vars.oMap_Callers_DebugLevel[_P.sUIDCaller] == clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG)
  {
    if (_P.sVerboseDebugLevel != clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERBOSE_DEBUG
        && _P.sVerboseDebugLevel != clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG)
    {
      return;
    }
  }

  if (typeof(clu.func.FW.verbosedebug.vars.oMap_Callers_ClientLogInTextarea[_P.sUIDCaller]) != 'undefined')
  {
    if (clu.func.FW.string.isEmptyString(clu.func.FW.verbosedebug.vars.oMap_Callers_ClientLogInTextarea[_P.sUIDCaller]))
    {
      return;
    }
  }

  // ---------------------------------------------
  // getting value for message
  // ---------------------------------------------
  _L.sMsg = _P.sMsg;
  if (typeof(_L.sMsg) == 'function')
  {
    _L.sMsg = _L.sMsg();
  }
    
  // ---------------------------------------------
  // getting value for title
  // ---------------------------------------------
  _L.sTitle = _P.sTitle;
  if (typeof(_L.sTitle) == 'function')
  {
    _L.sTitle = _L.sTitle();
  }
  
  // ---------------------------------------------
  // writing final log
  // ---------------------------------------------
  _L.sMsgLogPrefix = clu.func.FW.verbosedebug.vars.oMap_Callers_MsgLogPrefix[_P.sUIDCaller];
  _L.sLogMsg_Final = '[' + nlapiGetContext().getRemainingUsage() + ' - ' + _P.sVerboseDebugLevel + ']'
                   + '[' + clu.func.FW.datetime.getUTC_ISO8601({sFormat: 'yyyy-MM-ddTHH:mm:ss.SSSZ'}) + ']'
                   + (_L.sMsgLogPrefix==''?'':' [' + _L.sMsgLogPrefix + ']')
                   + ' ' + _L.sMsg;
  if (typeof(clu.func.FW.verbosedebug.vars.oMap_Callers_ClientLogInTextarea[_P.sUIDCaller]) != 'undefined')
  {
    // -------------------------------------------------------------------------------------
    _L.sDebugContainer_FieldId = clu.func.FW.verbosedebug.vars.oMap_Callers_ClientLogInTextarea[_P.sUIDCaller];
    _L.sDebugContainer_MaxBuf_FieldId = _L.sDebugContainer_FieldId + '__maxbuf';
    // -------------------------------------------------------------------------------------
    _L.sOldDebug = document.getElementById(_L.sDebugContainer_FieldId).value;
    _L.sAdditionalDebug = '[-LOG-ROW-]' + _L.sTitle + ' [->] ' + _L.sLogMsg_Final + '\r\n';
    _L.nNewDebug_MaxLength = clu.func.FW.number.safeParseInt(document.getElementById(_L.sDebugContainer_MaxBuf_FieldId).value);
    _L.nNewDebug_TotLength = _L.sOldDebug.length + _L.sAdditionalDebug.length;
    _L.nNewDebug_ResizeNeeded = Math.max(0, _L.nNewDebug_TotLength - _L.nNewDebug_MaxLength);
    // -------------------------------------------------------------------------------------
    _L.nOldDebug_OffsetStart = 0;
    _L.nAdditionalDebug_OffsetStart = 0;
    if (_L.nNewDebug_ResizeNeeded <= _L.sOldDebug.length)
    {
      _L.nOldDebug_OffsetStart = _L.nNewDebug_ResizeNeeded;
    }
    else
    {
      _L.nOldDebug_OffsetStart = _L.sOldDebug.length;
      _L.nAdditionalDebug_OffsetStart = _L.nNewDebug_ResizeNeeded - _L.nOldDebug_OffsetStart;
    }
    // -------------------------------------------------------------------------------------
    document.getElementById(_L.sDebugContainer_FieldId).value = _L.sOldDebug.substr(_L.nOldDebug_OffsetStart) + _L.sAdditionalDebug.substr(_L.nAdditionalDebug_OffsetStart);
    // -------------------------------------------------------------------------------------
  }
  else
  {
    clu.func.FW.debug.logExecution('DEBUG',
                                   _L.sTitle,
                                   _L.sLogMsg_Final);
  }
}

// ======================================================================
// restituisce la stringa univoca relativa a _P.sUIDCaller, generata dalla
// clu.func.FW.verbosedebug.func.getRandStr_ForVerboseDebugPfx
// ======================================================================
clu.func.FW.verbosedebug.getVerboseDebugPrefix = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sUIDCaller'}, // UID del chiamante
                            {id: 'sPrefixPart', defVal: 'session_context'} // puo' valere:
                                                                           // - session_context = indica che la funzione deve restituire il prefisso completo
                                                                           // - session = indica che la funzione deve restituire solo la parte di prefisso che individua la session
                                                                           // - context = indica che la funzione deve restituire solo la parte di prefisso che individua il context
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.sPrefix = clu.func.FW.verbosedebug.vars.oMap_Callers_MsgLogPrefix[_P.sUIDCaller];
  _L.sReturnValue = null;
  switch(_P.sPrefixPart)
  {
    case 'session_context':
      _L.sReturnValue = _L.sPrefix;
      break;
    
    case 'session':
      _L.saPrefix_Parts = clu.func.FW.string.split(_L.sPrefix, '_');
      _L.sReturnValue = _L.saPrefix_Parts[0];
      break;
    
    case 'context':
      _L.saPrefix_Parts = clu.func.FW.string.split(_L.sPrefix, '_');
      _L.sReturnValue = _L.saPrefix_Parts[1];
      break;
    
    default:
      clu.func.FW.common.throwExc('clu.func.FW.verbosedebug.getVerboseDebugPrefix - unknown _P.sPrefixPart specified = ' + _P.sPrefixPart);
      break;
  }
  
  return _L.sReturnValue;
}


// =======================================================================================
// FUNZIONE INTERNE ALLA LIBRERIA
// =======================================================================================

// ------------------------------------------------
// genera una stringa random composta da due parti:
// - una parte viene generata dinamicamente ad ogni chiamata
// - una parte viene generata dinamicamente solo se non e'
//   ancora presente in sessione
// ------------------------------------------------
clu.func.FW.verbosedebug.func.getRandStr_ForVerboseDebugPfx = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array();
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.sString_ContextPart = clu.func.FW.string.randomAlphaNum({nLength: 5});
  _L.sString_SessionPart = nlapiGetContext().getSessionObject('clu.func.FW.verbosedebug.func.getRandStr_ForVerboseDebugPfx__STRING_SESSION_PART');
  if (_L.sString_SessionPart == null)
  {
    _L.sString_SessionPart = clu.func.FW.string.randomAlphaNum({nLength: 5});
    nlapiGetContext().setSessionObject('clu.func.FW.verbosedebug.func.getRandStr_ForVerboseDebugPfx__STRING_SESSION_PART',
                                       _L.sString_SessionPart);
  }
  
  return _L.sString_SessionPart + '_' + _L.sString_ContextPart;
}


clu.func.FW.string = new Object();

clu.func.FW.string.isEmptyString = function(p_sString) {
  if (p_sString === null || p_sString === '')
  {
    return true;
  }
  else
  {
    return false;
  }
}

clu.func.FW.string.isSpesometroInValidCFiscPIva = function(p_sString) {
  if (p_sString === null) {
    return true;
  }
  else {
    if (p_sString) {
      if (p_sString.length < 10) {
        return true;
      }
      else {
        return false;
      }
    }
    else {
      return true;
    }
  }
}

// sovrascrivo la split di javasript base, che mi ritornerebbe un array
// da un elemento vuoto anche se gli passo stringa vuota
// (mentre io voglio un array da 0 elementi se splitto una stringa vuota)
// se p_bExcludeEmptyElements = true, l'array restituito contiene solo elementi non vuoti
clu.func.FW.string.split = function(p_sString, p_sSeparator, p_bTrimElements, p_bExcludeEmptyElements) {
  if (clu.func.FW.string.isEmptyString(p_sString))
  {
    return new Array();
  }

  var oRetArray_TEMP = (''+p_sString).split(p_sSeparator);

  if (p_bTrimElements)
  {
    for (var iCount = 0; iCount < oRetArray_TEMP.length; iCount++)
    {
      oRetArray_TEMP[iCount] = clu.func.FW.string.trim({sString: oRetArray_TEMP[iCount]});
    }
  }

  var oRetArray = oRetArray_TEMP;
  if (p_bExcludeEmptyElements)
  {
    oRetArray = new Array();
    for (var iCount = 0; iCount < oRetArray_TEMP.length; iCount++)
    {
      if (oRetArray_TEMP[iCount] != '')
      {
        oRetArray.push(oRetArray_TEMP[iCount]);
      }
    }
  }

  return oRetArray;
}

clu.func.FW.string.plainTextToHTML = function(p_sString) {
  var sRetString = p_sString;
  sRetString = sRetString.replace(/\r\n/g,'\n');
  sRetString = sRetString.replace(/\r/g,'\n');
  sRetString = sRetString.replace(/\n/g,'<br>');
  return sRetString;
}

clu.func.FW.string.estraiVocaliConsonanti = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sStringa'}, // stringa da cui estrarre i valori
                            {id: 'bVocali'}); // se vale true, estrae le vocali, se vale false, estrae le consonanti
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.sVocali = 'AEIOU';
  _L.sRetString = '';

  for (_L.iCount = 0; _L.iCount < _P.sStringa.length; _L.iCount++)
  {
    _L.sCar = _P.sStringa.substr(_L.iCount, 1);
    if (_L.sVocali.indexOf(_L.sCar.toUpperCase()) >= 0)
    {
      if (_P.bVocali)
      {
        _L.sRetString += '' + _L.sCar;
      }
    }
    else
    {
      if (!_P.bVocali)
      {
        _L.sRetString += '' + _L.sCar;
      }
    }
  }

  return _L.sRetString;
}

// riformatta una stringa JS per l'inclusione all'interno di uno script scritto sotto forma di stringa su cui fare eval
// esempio:
// sCodeToEval = 'alert(\'' + clu.func.FW.string.formatForJs('l\'apostrofo e\' una cosa noiosa') + '\');'
//       EQUIVALE A SCRIVERE
// sCodeToEval = 'alert(\'l\\\'apostrofo e\\\' una cosa noiosa') + '\');'
clu.func.FW.string.formatForJs = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sStringa'}); // stringa da riformattare
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  return clu.func.FW.string.replaceAll
  ({
    sStringa: clu.func.FW.string.replaceAll
    ({
      sStringa: clu.func.FW.string.replaceAll
      ({
        sStringa: clu.func.FW.string.replaceAll
        ({
          sStringa: clu.func.FW.string.replaceAll
          ({
            sStringa: clu.func.FW.string.replaceAll
            ({
              sStringa: _P.sStringa,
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

clu.func.FW.string.formatForHtml = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sStringa'}); // stringa da riformattare
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  return clu.func.FW.string.replaceAll
  ({
    sStringa: _P.sStringa,
    sFind: '\"',
    sReplace: '&quot;'
  });
}

// necessaria perche' la replace base di javascript non prevede la sostituzione completa se non con le espressioni regolari
clu.func.FW.string.replaceAll = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sStringa'}, // stringa su cui cercare
                            {id: 'sFind'}, // stringa da cercare e sostituire
                            {id: 'sReplace'} // stringa da usare come sostitutiva
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.sRetVal = '';
  _L.sTemp = _P.sStringa;
  _L.nIndex = _L.sTemp.indexOf(_P.sFind);
  while(_L.nIndex != -1)
  {
    _L.sRetVal += _L.sTemp.substr(0, _L.nIndex) + _P.sReplace;
    _L.sTemp = _L.sTemp.substring(_L.nIndex + _P.sFind.length);
    _L.nIndex = _L.sTemp.indexOf(_P.sFind);
  }

  _L.sRetVal += _L.sTemp;

  return _L.sRetVal;
}

/***
 * Replace from sStringa every string that begin with sFindStart and
 * finish with sFindEnd, and put the sReplace string.
 * @param _P
 * @type {{sStringa: string, sFindStart: string, sFindEnd: string, sReplace: string}}
 * @returns {string}
 * @constructor
 */
clu.func.FW.string.replaceAllByStringBounds = function (_P)
{
  var _L = {};
  _L.oaParDescr = [{id: 'sStringa'}, // stringa su cui cercare
                   {id: 'sFindStart'}, // inizio stringa da cercare e sostituire
                   {id: 'sFindEnd'}, // fine stringa da cercare e sostituire
                   {id: 'sReplace'} // stringa da usare come sostitutiva
                  ];
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.sRetVal = '';
  _L.sTemp = _P.sStringa;
  _L.nIndex = _L.sTemp.indexOf(_P.sFindStart);
  while(_L.nIndex != -1)
  {
    _L.sRetVal += _L.sTemp.substr(0, _L.nIndex) + _P.sReplace;
    _L.sTemp = _L.sTemp.substring(_L.nIndex);
    _L.sTemp = _L.sTemp.substring(_L.sTemp.indexOf(_P.sFindEnd) + _P.sFindEnd.length);
    _L.nIndex = _L.sTemp.indexOf(_P.sFindStart);
  }

  _L.sRetVal += _L.sTemp;

  return _L.sRetVal;
}

// formatta il numero in una stringa con separatore decimale e delle migliaia
clu.func.FW.string.formatNumber = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'nNumber'}, // numero da formattare
                            {id: 'sSepDecimale', defVal: ','}, // separatore decimale
                            {id: 'sSepMigliaia', defVal: '.'}, // separatore delle migliaia
                            {id: 'nDecimali', defVal: 2}, // numero di cifre decimali
                            {id: 'bArrotonda', defVal: true} // se vale true, il numero viene arrotondato, altrimenti troncato
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  // ----------------------------
  _L.nNumber = _P.nNumber;
  if (_P.bArrotonda)
  {
    _L.nNumber = clu.func.FW.number.arrotonda({nNumber: _P.nNumber,
                                               nDecimali: _P.nDecimali});
  }
  // ----------------------------
  _L.sNumber = '' + clu.func.FW.number.safeParseFloat(_L.nNumber);
  // ----------------------------
  _L.saParti = _L.sNumber.split('.');
  // ----------------------------
  _L.sParteDecimale = '';
  if (_L.saParti.length > 1)
  {
    _L.sParteDecimale = _L.saParti[1];
  }
  for (_L.iCount = 0; _L.iCount < _P.nDecimali; _L.iCount++)
  {
    _L.sParteDecimale += '0';
  }
  _L.sParteDecimale = _L.sParteDecimale.substr(0, _P.nDecimali);
  if (_L.sParteDecimale.length > 0)
  {
    _L.sParteDecimale = _P.sSepDecimale + _L.sParteDecimale;
  }
  // ----------------------------
  _L.sParteIntera = _L.saParti[0];
  if (_P.sSepMigliaia != '')
  {
    _L.oRegEx = /(\d+)(\d{3})/;
    while (_L.oRegEx.test(_L.sParteIntera))
    {
      _L.sParteIntera = _L.sParteIntera.replace(_L.oRegEx, '$1' + _P.sSepMigliaia + '$2');
    }
  }
  // ----------------------------
  return _L.sParteIntera + _L.sParteDecimale;
}

// =======================================================
// parses the specified string into a number and returns it
// =======================================================
clu.func.FW.string.parseNumber = function(_P) {
  var _L =
  {
    sFunctionName: 'clu.func.FW.validate.number',
    oaParDescr: [{id: 'sString'},
                 {id: 'sDecimalSep', defVal: ','},
                 {id: 'sThousandsSep', defVal: '.'}
                 ]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.sNormalizedString = clu.func.FW.string.replaceAll({sStringa: _P.sString,
                                                        sFind: _P.sThousandsSep,
                                                        sReplace: ''});
  _L.sNormalizedString = clu.func.FW.string.replaceAll({sStringa: _L.sNormalizedString,
                                                        sFind: _P.sDecimalSep,
                                                        sReplace: '.'});
  return clu.func.FW.number.safeParseFloat(_L.sNormalizedString);
}

// equivalente di Left in VB
clu.func.FW.string.left = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sString'}, // stringa di cui estrarre la parte
                            {id: 'nChars'} // numero di caratteri da estrarre
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

	if (_P.nChars <= 0)
	    return '';
	else if (_P.nChars > String(_P.sString).length)
	    return _P.sString;
	else
	    return String(_P.sString).substring(0, _P.nChars);
}
// equivalente di Right in VB
clu.func.FW.string.right = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sString'}, // stringa di cui estrarre la parte
                            {id: 'nChars'} // numero di caratteri da estrarre
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

    if (_P.nChars <= 0)
       return '';
    else if (_P.nChars > String(_P.sString).length)
       return _P.sString;
    else
    {
       _L.nLen = String(_P.sString).length;
       return String(_P.sString).substring(_L.nLen, _L.nLen - _P.nChars);
    }
}

// esegue trim di una stringa
// restituisce un oggetto dello stesso tipo del primo parametro:
// - se il primo parametro e' una stringa, restituisce una stringa "trimmata"
// - se il primo parametro e' un array di stringhe, restituisce un
//   array di stringhe "trimmate"
clu.func.FW.string.trim = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sString'} // stringa da "trimmare"; puo' essere di tipo String o Array
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.sString = _P.sString;
  if (!_L.sString)
  {
    _L.sString = '';
  }

  _L.b1stParamIsArray = (_L.sString.constructor==Array);
  _L.saStrings = _L.sString;
  if (!_L.b1stParamIsArray)
  {
    _L.saStrings = new Array(_L.saStrings);
  }
  for (_L.iCount = 0; _L.iCount < _L.saStrings.length; _L.iCount++)
  {
    _L.saStrings[_L.iCount] = _L.saStrings[_L.iCount].replace(/^\s+|\s+$/g, '');
  }

  if (!_L.b1stParamIsArray)
  {
    return _L.saStrings[0];
  }

  return _L.saStrings;
}

// se la stringa contiene solo caratteri
// alfanumerici restituisce true, altrimenti false
clu.func.FW.string.isAlphaNum = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sString'}, // stringa da verificare
                            {id: 'bRetTrueIfEmpty', defVal: true} // se vale true, la funzione restituisce
                                                                  // true anche in caso di stringa vuota;
                                                                  // se viene settato a false, la stringa
                                                                  // vuota viene considerata come NON alfanumerica
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  if (_P.bRetTrueIfEmpty && clu.func.FW.string.isEmptyString(_P.sString))
  {
    return true;
  }

  return /^[a-z0-9]+$/i.test(_P.sString);
}

//se la stringa contiene solo caratteri numerici
//restituisce true, altrimenti false
clu.func.FW.string.isNumeric = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sString'}, // stringa da verificare
                            {id: 'bRetTrueIfEmpty', defVal: true} // se vale true, la funzione restituisce
                                                                 // true anche in caso di stringa vuota;
                                                                 // se viene settato a false, la stringa
                                                                 // vuota viene considerata come NON numerica
                           );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  if (_P.bRetTrueIfEmpty && clu.func.FW.string.isEmptyString(_P.sString))
  {
    return true;
  }

  return /^[0-9]+$/i.test(_P.sString);
}

clu.func.FW.string.urlEncodeMap = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oParamMap'} // array associativo contenente le coppie chiave/valore da codificare
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.sEncodedString = '';
  for (_L.sMapIdx in _P.oParamMap)
  {
    if (_L.sEncodedString != '')
    {
      _L.sEncodedString += '&';
    }
    _L.sEncodedString += clu.func.FW.string.urlEncode({sString: ''+_L.sMapIdx}) + '=' + clu.func.FW.string.urlEncode({sString: ''+_P.oParamMap[_L.sMapIdx]});
  }
  return _L.sEncodedString;
}

clu.func.FW.string.urlEncode = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sString'} // stringa da decodificare
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.sEncodedUrl = encodeURIComponent(_P.sString);
  return _L.sEncodedUrl.replace(/\%20/g, '+')
                       .replace(/!/g, '%21')
                       .replace(/'/g, '%27')
                       .replace(/\(/g, '%28')
                       .replace(/\)/g, '%29')
                       .replace(/\*/g, '%2A')
                       .replace(/\~/g, '%7E');
}

clu.func.FW.string.urlDecode = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sString'} // stringa da decodificare
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  return decodeURIComponent(_P.sString.replace(/\+/g, '%20')
                                      .replace(/\%21/g, '!')
                                      .replace(/\%27/g, "'")
                                      .replace(/\%28/g, '(')
                                      .replace(/\%29/g, ')')
                                      .replace(/\%2A/g, '*')
                                      .replace(/\%7E/g, '~'));
}

clu.func.FW.string.stringPadding = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sValue'},                     // valore da paddare
                            {id: 'nLength'},                    // lunghezza della stringa finale
                            {id: 'sFillerChar', defVal: ' '},   // carattere filler
                            {id: 'sValueAlign', defVal: 'left'} // allineamento valore (valori possibili: left, right)
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  // Converte il valore da paddare in stringa
  _L.sValue = '' + _P.sValue;

  // Genera la stringa di padding
  _L.sRet = '';
  for (_L.iCount = 0; _L.iCount < _P.nLength; _L.iCount++)
  {
    _L.sRet += _P.sFillerChar;
  }

  // Convatena il valore da paddare alla stringa di padding in base all'allineamento indicato
  switch (_P.sValueAlign)
  {
    case 'left':
      _L.sRet = clu.func.FW.string.left({sString: _L.sValue + _L.sRet,
                                         nChars: _P.nLength});
    break;

    case 'right':
      _L.sRet = clu.func.FW.string.right({sString: _L.sRet + _L.sValue,
                                          nChars: _P.nLength});
    break;

    default:
      clu.func.FW.common.throwExc('clu.func.FW.string.stringPadding - Valore parametro sValueAlign->' + _P.sValueAlign + ' non valido. Valori ammessi: "left" o "right".');
    break;
  }

  return _L.sRet;
}

clu.func.FW.string.numericPadding = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sValue'},                      // valore da paddare
                            {id: 'nLength'},                     // lunghezza della stringa finale
                            {id: 'sFillerChar', defVal: '0'},    // carattere filler
                            {id: 'sValueAlign', defVal: 'right'} // allineamento valore (valori possibili: vedi clu.func.FW.string.stringPadding)
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  return clu.func.FW.string.stringPadding({sValue: '' + _P.sValue,
                                           nLength: _P.nLength,
                                           sFillerChar: _P.sFillerChar,
                                           sValueAlign: _P.sValueAlign});
}

// ===========================================================
// genera una stringa alfanumerica random di nLength caratteri
// ===========================================================
clu.func.FW.string.randomAlphaNum = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'nLength'}, // lunghezza della stringa da generare
                            {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG} // UID chiamante, relativo alla FW_Func_VerboseDebug
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  return clu.func.FW.string.randomString({saPossibleCharsSets: new Array('ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'),
                                          naLength: [_P.nLength], // e' necessario utilizzare la notazione breve per l'array, altrimenti crea un array di _P.nLength elementi
                                          sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});
}

// ===========================================================
// genera una stringa random di N caratteri, dove N = somma di
// tutti i valori contenuti nel parametro _P.naLength
// ===========================================================
clu.func.FW.string.randomString = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'saPossibleCharsSets'}, // array di set di caratteri con cui generare la stringa random
                            {id: 'naLength'}, // array di lunghezze che indicano, per ognuno dei charset, quanti caratteri
                                              // devono essere utilizzati
                                              // NOTA: deve avere la stessa lunghezza dell'array _P.saPossibleCharsSets
                            {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG} // UID chiamante, relativo alla FW_Func_VerboseDebug
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: 'clu.func.FW.string.randomString',
                                sMsg: 'begin'
                                    + '; _P.saPossibleCharsSets = [' + _P.saPossibleCharsSets + ']'
                                    + '; _P.naLength = [' + _P.naLength + ']'});

  if (_P.saPossibleCharsSets.length != _P.naLength.length)
  {
    clu.func.FW.common.throwExc('clu.func.FW.string.randomString - bad parameters: _P.saPossibleCharsSets.length (' + _P.saPossibleCharsSets.length + ') != _P.naLength.length (' + _P.naLength.length + ')');
  }

  // ---------------------------------------------------------
  // init variabili
  // ---------------------------------------------------------
  // mappa contenente la lunghezza raggiunta per ognuno dei
  // charset con cui comporre la stringa
  _L.naBuiltStrings_Length = new Array();
  // lunghezza totale della stringa finale da comporre
  _L.nTotLength = 0;
  for (_L.iCount_Lengths = 0; _L.iCount_Lengths < _P.naLength.length; _L.iCount_Lengths++)
  {
    _L.nTotLength += _P.naLength[_L.iCount_Lengths];
    _L.naBuiltStrings_Length.push(0);
  }

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: 'clu.func.FW.string.randomString',
                                sMsg: '_L.naBuiltStrings_Length = [' + _L.naBuiltStrings_Length + ']'
                                    + '; _L.nTotLength = ' + _L.nTotLength});

  // ---------------------------------------------------------
  // loop finale per costruzione stringa random
  // ---------------------------------------------------------
  _L.sRandomString = '';
  for (_L.iCount_TotLen = 0; _L.iCount_TotLen < _L.nTotLength; _L.iCount_TotLen++)
  {
    // ---------------------------------------------------------
    _L.nIndex_SelectedCharset = -1;
    _L.bRandomCharSetIsComplete = true;
    // ---------------------------------------------------------
    while (_L.bRandomCharSetIsComplete)
    {
      _L.nIndex_SelectedCharset = Math.floor(Math.random() * _P.saPossibleCharsSets.length);
      if (_L.naBuiltStrings_Length[_L.nIndex_SelectedCharset] < _P.naLength[_L.nIndex_SelectedCharset])
      {
        _L.bRandomCharSetIsComplete = false;
      }
    }
    // ---------------------------------------------------------
    _L.nPossibleCharsLength = _P.saPossibleCharsSets[_L.nIndex_SelectedCharset].length;
    _L.sRandomString += _P.saPossibleCharsSets[_L.nIndex_SelectedCharset].charAt(Math.floor(Math.random() * _L.nPossibleCharsLength));
    _L.naBuiltStrings_Length[_L.nIndex_SelectedCharset] = _L.naBuiltStrings_Length[_L.nIndex_SelectedCharset] + 1;
    // ---------------------------------------------------------
    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                  sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                  sTitle: 'clu.func.FW.string.randomString',
                                  sMsg: '_L.iCount_TotLen = ' + _L.iCount_TotLen
                                      + '; _L.nIndex_SelectedCharset = ' + _L.nIndex_SelectedCharset
                                      + '; _L.nPossibleCharsLength = ' + _L.nPossibleCharsLength
                                      + '; _L.sRandomString = ' + _L.sRandomString
                                      + '; _L.naBuiltStrings_Length = [' + _L.naBuiltStrings_Length + ']'});
  }
  // ---------------------------------------------------------
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: 'clu.func.FW.string.randomString',
                                sMsg: 'end'
                                    + '; _L.sRandomString = ' + _L.sRandomString});

  return _L.sRandomString;
}

// ===========================================================
// converte la stringa specificata in un array di byte
// ===========================================================
clu.func.FW.string.toByteArray = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sString'} // stringa da convertire
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.oaBytes = new Array();
  for(_L.iCount = 0; _L.iCount < _P.sString.length; _L.iCount++)
  {
    _L.oaBytes.push(_P.sString.charCodeAt(_L.iCount));
  }
  return _L.oaBytes;
}

// ===========================================================
// restituisce true se _P.sString termina con _P.sFind
// ===========================================================
clu.func.FW.string.endsWith = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sString'}, // stringa in cui cercare
                            {id: 'sFind'}, // stringa da cercare alla fine di _P.sString
                            {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG} // UID chiamante, relativo alla FW_Func_VerboseDebug
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: 'clu.func.FW.string.endsWith',
                                sMsg: 'begin'
                                    + '; _P.sString = ' + _P.sString
                                    + '; _P.sFind = ' + _P.sFind});

  _L.bEndsWith = false;
  if (_P.sString.length >= _P.sFind.length)
  {
    _L.sExtractedString = _P.sString.substr(_P.sString.length - _P.sFind.length);
    if (_L.sExtractedString == _P.sFind)
    {
      _L.bEndsWith = true;
    }
  }

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: 'clu.func.FW.string.endsWith',
                                sMsg: 'begin'
                                    + '; _L.bEndsWith = ' + (_L.bEndsWith?'true':'false')});

  return _L.bEndsWith;
};

// ===========================================================
// suddivide _P.sString in chunk di lunghezza _P.nSize (o inferiore)
// se la stringa e' vuota viene ritornato un array vuoto
// ===========================================================
clu.func.FW.string.chunk = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = [{id: 'sString'}, // stringa da splittare
                   {id: 'nSize'} // lunghezza del chunk
                  ];
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.saChunks = [];
  clu.func.FW.string.chunkCallback({sString: _P.sString,
                                    nSize: _P.nSize,
                                    oCallback: function(_P) {
                                      _L.saChunks.push(_P.sChunk);
                                    }});
  return _L.saChunks;
};

// ===========================================================
// Suddivide _P.sString in chunk di lunghezza _P.nSize (o inferiore)
// e per ogni chuck chiama una funzione di callback con come
// parametro il chunk stesso, senza occupare la memoria
// con l'intero array di chunk.
// Non restituisce alcun valore
// ===========================================================
clu.func.FW.string.chunkCallback = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = [{id: 'sString'}, // stringa da splittare
                   {id: 'nSize'}, // lunghezza del chunk
                   {id: 'oCallback'} // funzione di callback, che verra'
                                     // chiamata con come unico parametro
                                     // un oggetto contenente i seguenti
                                     // membri:
                                     // .sChunk (il chunk corrente)
                                     // .iCount (la posizione zero-based
                                     //  del chunk corrente, da 0 a N-1,
                                     //  dove N e' il numero totale di
                                     //  chunk)
                  ];
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.sString_Remaining = _P.sString;
  _L.iCount = 0;
  while (!clu.func.FW.string.isEmptyString(_L.sString_Remaining))
  {
    _L.nNextStop = Math.min(_L.sString_Remaining.length, _P.nSize);
    _P.oCallback({
      sChunk: _L.sString_Remaining.substring(0, _L.nNextStop),
      iCount: _L.iCount
    });
    _L.sString_Remaining = _L.sString_Remaining.substring(_L.nNextStop);
    _L.iCount++;
  }
};

/**
 * Count the bytes in the string param
 * @param _P
 * @type {{str:string}}
 * @returns {number} //Bytes
 */
clu.func.FW.string.countUtf8 = function(_P) {
  var _L =
  {
    sFunctionName: 'clu.func.FW.string.countUtf8',
    oaParDescr: [{id: 'str'}]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  _L.result = 0;
  for (_L.n = 0; _L.n < _P.str.length; _L.n++) {
    _L.charCode = clu.func.FW.string.fixedCharCodeAt({str:_P.str,idx: _L.n});
    if (typeof _L.charCode === "number") {
      if (_L.charCode < 128) {
        _L.result = _L.result + 1;
      } else if (_L.charCode < 2048) {
        _L.result = _L.result + 2;
      } else if (_L.charCode < 65536) {
        _L.result = _L.result + 3;
      } else if (_L.charCode < 2097152) {
        _L.result = _L.result + 4;
      } else if (_L.charCode < 67108864) {
        _L.result = _L.result + 5;
      } else {
        _L.result = _L.result + 6;
      }
    }
  }
  return _L.result;
}

/**
 * @note The character "Euro" has a length of 3 bytes (24bit). Javascript does interpret it as 2 characters, because in JS, a character is a 16 bit block
 * @param str
 * @param idx
 * @returns {*}
 */
clu.func.FW.string.fixedCharCodeAt = function(_P) {
  var _L =
  {
    sFunctionName: 'clu.func.FW.string.fixedCharCodeAt',
    oaParDescr: [{id: 'str'},
                {id: 'idx'}]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _P.idx = _P.idx || 0;
  _L.code = _P.str.charCodeAt(_P.idx);

  if (0xD800 <= _L.code && _L.code <= 0xDBFF) { // High surrogate (could change last hex to 0xDB7F to treat high private surrogates as single characters)
    _L.hi = _L.code;
    _L.low = _P.str.charCodeAt(_P.idx + 1);
    if (isNaN(_L.low)) {
      throw 'No valid characters or memory error!';
    }
    return ((_L.hi - 0xD800) * 0x400) + (_L.low - 0xDC00) + 0x10000;
  }
  if (0xDC00 <= _L.code && _L.code <= 0xDFFF) { // Low surrogate
    // We return false to allow loops to skip this iteration since should have already handled high surrogate above in the previous iteration
    return false;
  }
  return _L.code;
}


clu.func.FW.datetime = new Object();

clu.func.FW.datetime.getCurrDateStr = function() {
  return nlapiDateToString(new Date(), 'date');
}

clu.func.FW.datetime.getCurrTimeStr = function() {
  return nlapiDateToString(new Date(), 'timeofday');
}

// crea un oggetto date javascript, partendo da due campi netsuite, uno la data, l'altro l'ora
clu.func.FW.datetime.mergeDateAndTime = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sDate'},
                            {id: 'sTime'});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.oTime = nlapiStringToDate(_P.sTime);
  _L.oRetDate = clu.func.FW.datetime.add({oDate: nlapiStringToDate(_P.sDate),
                                          nMinutes: _L.oTime.getMinutes(),
                                          nHours: _L.oTime.getHours()});
  
  return _L.oRetDate;
}

// Calcola la  differenza in ANNI tra due date confrontando mese e giorno.
//  Esempi:
//    differenza tra 15/07/2010 e 14/07/2012 = 1
//    differenza tra 15/07/2010 e 15/07/2012 = 2
//    differenza tra 15/07/2010 e 16/07/2012 = 2
//    differenza tra 15/07/2010 e 02/08/2012 = 2
//    differenza tra 29/02/2012 e 28/02/2013 = 0
//    differenza tra 29/02/2012 e 01/03/2013 = 1
//    differenza tra 01/03/2013 e 29/02/2012 = -1
// Parametri di ingresso:
//   .oDate1: Data "sottraendo"
//   .oDate2: Data "minuendo"
// Restituisce:
//   differenza in ANNI tra le due date (= oDate2 - oDate1)
clu.func.FW.datetime.dateDiff = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oDate1'},
                            {id: 'oDate2'});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  if (_P.oDate1 == null || _P.oDate2 == null)
  {
    clu.func.FW.common.throwExc(clu.func.FW.common.getLbl('Per poter calcolare la differenza entrambe le date devono essere valorizzate'));
  }
  
  _L.oDate1 = _P.oDate1;
  _L.oDate2 = _P.oDate2;
  _L.bInvertiDate = false;
  _L.nDateDiff = 0;
  
  if (_L.oDate1 > _L.oDate2)
  {
    _L.bInvertiDate = true;
    _L.oDate1 = _P.oDate2;
    _L.oDate2 = _P.oDate1;
  }
  
  if (
       (_L.oDate2.getMonth() > _L.oDate1.getMonth()) ||
       (
         (_L.oDate2.getMonth() == _L.oDate1.getMonth()) && 
         (_L.oDate2.getDate() >= _L.oDate1.getDate())
       )
     )
  {
    _L.nDateDiff = _L.oDate2.getFullYear() - _L.oDate1.getFullYear();
  }
  else
  {
    _L.nDateDiff = _L.oDate2.getFullYear() - _L.oDate1.getFullYear() - 1;
  }
  
  if (_L.bInvertiDate == true)
  {
    _L.nDateDiff = _L.nDateDiff * -1;
  }
  
  return _L.nDateDiff;
}


// aggiunge l'unita' di tempo all'oggetto Date/time specificato
// restituisce la data risultante
clu.func.FW.datetime.add = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oDate'},
                            {id: 'nMilliseconds', defVal: 0},
                            {id: 'nSeconds', defVal: 0},
                            {id: 'nMinutes', defVal: 0},
                            {id: 'nHours', defVal: 0},
                            {id: 'nDays', defVal: 0},
                            {id: 'nMonths', defVal: 0},
                            {id: 'nYears', defVal: 0});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.nMillisecondi = _P.oDate.getMilliseconds();
  _L.nSecondi = _P.oDate.getSeconds();
  _L.nMinuti = _P.oDate.getMinutes();
  _L.nOre = _P.oDate.getHours();
  _L.nGiorni = _P.oDate.getDate();
  _L.nGiorniAggiuntivi = 0;
  _L.nMesi = _P.oDate.getMonth();
  _L.nAnni = _P.oDate.getFullYear();
  // millisecondi
  _L.nMillisecondi += _P.nMilliseconds;
  while (_L.nMillisecondi >= 1000)
  {
    _L.nMillisecondi -= 1000;
    _L.nSecondi += 1;
  }
  while (_L.nMillisecondi < 0)
  {
    _L.nMillisecondi += 1000;
    _L.nSecondi -= 1;
  }
  // secondi
  _L.nSecondi += _P.nSeconds;
  while (_L.nSecondi >= 60)
  {
    _L.nSecondi -= 60;
    _L.nMinuti += 1;
  }
  while (_L.nSecondi < 0)
  {
    _L.nSecondi += 60;
    _L.nMinuti -= 1;
  }
  // minuti
  _L.nMinuti += _P.nMinutes;
  while (_L.nMinuti >= 60)
  {
    _L.nMinuti -= 60;
    _L.nOre += 1;
  }
  while (_L.nMinuti < 0)
  {
    _L.nMinuti += 60;
    _L.nOre -= 1;
  }
  // ore
  _L.nOre += _P.nHours;
  while (_L.nOre >= 24)
  {
    _L.nOre -= 24;
    _L.nGiorniAggiuntivi += 1;
  }
  while (_L.nOre < 0)
  {
    _L.nOre += 24;
    _L.nGiorniAggiuntivi -= 1;
  }
  // inizializzo l'oggetto data
  _L.oRetDate = new Date(_L.nAnni, _L.nMesi, _L.nGiorni, _L.nOre, _L.nMinuti, _L.nSecondi, _L.nMillisecondi);
  // aggiungo giorni
  _L.oRetDate = nlapiAddDays(_L.oRetDate, _P.nDays + _L.nGiorniAggiuntivi);
  // aggiungo mesi
  _L.oRetDate = nlapiAddMonths(_L.oRetDate, _P.nMonths);
  // aggiungo anni
  _L.oRetDate = new Date(_L.oRetDate.getFullYear() + _P.nYears, _L.oRetDate.getMonth(), _L.oRetDate.getDate(), _L.oRetDate.getHours(), _L.oRetDate.getMinutes(), _L.oRetDate.getSeconds(), _L.oRetDate.getMilliseconds());

  return _L.oRetDate;
}

clu.func.FW.datetime.getDataOdierna = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array();
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.oOggi = new Date();
  return new Date(_L.oOggi.getFullYear(), _L.oOggi.getMonth(), _L.oOggi.getDate());
}

clu.func.FW.datetime.getDataInizioMeseCorrente = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array();
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.oOggi = new Date();
  _L.oInizioMese = new Date(_L.oOggi.getFullYear(), _L.oOggi.getMonth(), 1);
  return _L.oInizioMese;
}

clu.func.FW.datetime.getDataInizioMesePrecedente = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array();
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  return nlapiAddMonths(clu.func.FW.datetime.getDataInizioMeseCorrente(), -1);
}

clu.func.FW.datetime.getDataFineMesePrecedente = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array();
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  return nlapiAddDays(clu.func.FW.datetime.getDataInizioMeseCorrente(), -1);
}

clu.func.FW.datetime.getInizioMese = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oData'});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.oInizioMese = new Date(_P.oData.getFullYear(), _P.oData.getMonth(), 1);
  return _L.oInizioMese;
}

clu.func.FW.datetime.getFineMese = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oData'});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  return nlapiAddDays(nlapiAddMonths(clu.func.FW.datetime.getInizioMese({oData: _P.oData}), 1), -1);
}

clu.func.FW.datetime.min = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oDate1'},
                            {id: 'oDate2'});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  if (_P.oDate1 > _P.oDate2)
  {
    return _P.oDate2;
  }
  
  return _P.oDate1;
}

// =======================================================================================
// RESTITUISCE UNA STRINGA CON LA DATA FORMATTATA NEL FORMATO SPECIFICATO
// =======================================================================================
// PARAMETRI:
//   oDate = Data da formattare
//   sFormatString = Formattazione della data da ottenere
//                   Stringhe ammesse:
//                     - DDMMYY: Giorno 2 cifre, mese 2 cifre, anno 2 cifre (senza separatori)
//                     - DDMMYYYY: Giorno 2 cifre, mese 2 cifre, anno 4 cifre (senza separatori)
//                     - DD/MM/YYYY: Giorno 2 cifre, mese 2 cifre, anno 4 cifre (con separatore "/")
//                     - YYYYMMDD: Anno 4 cifre, mese 2 cifre, giorno 2 cifre (senza separatori)
//                     - YYYY-MM-DD: Anno 4 cifre, mese 2 cifre, giorno 2 cifre(con separatore "-")
//                     - YYYYMMDDhhmmsszzz: Anno 4 cifre, mese 2 cifre, giorno 2 cifre, ore 2 cifre, minuti 2 cifre, secondi 2 cifre, millisecondi 3 cifre(senza separatori)
//                     - YYYY-MM-DDThh:mm:ss: Anno 4 cifre, mese 2 cifre, giorno 2 cifre, ore 2 cifre, minuti 2 cifre, secondi 2 cifre(con separatore data "-", separatore data/ora "T" e separatore ora ":")
// RETURN:
//   sRet = Data in formato stringa formattata nel formato specificato
// =======================================================================================
clu.func.FW.datetime.format = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oDate'},
                            {id: 'sFormatString'});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.sDateFormatted = '';
  _L.nAnno = _P.oDate.getFullYear();
  _L.nMese = _P.oDate.getMonth() + 1;
  _L.nGiorno = _P.oDate.getDate();
  _L.nOre = _P.oDate.getHours();
  _L.nMinuti = _P.oDate.getMinutes();
  _L.nSecondi = _P.oDate.getSeconds();
  _L.nMillisecondi = _P.oDate.getMilliseconds();
  switch (_P.sFormatString)
  {
    case 'DDMMYY':
      _L.sDateFormatted = ('00' + _L.nGiorno).slice(-2)
                        + ('00' + _L.nMese).slice(-2)
                        + ('00' + _L.nAnno).slice(-2);
    break;
    
    case 'DDMMYYYY':
      _L.sDateFormatted = ('00' + _L.nGiorno).slice(-2)
                        + ('00' + _L.nMese).slice(-2)
                        + ('0000' + _L.nAnno).slice(-4);
    break;
    
    case 'DD/MM/YYYY':
      _L.sDateFormatted = ('00' + _L.nGiorno).slice(-2)
                        + '/'
                        + ('00' + _L.nMese).slice(-2)
                        + '/'
                        + ('0000' + _L.nAnno).slice(-4);
    break;
    
    case 'YYYYMMDD':
      _L.sDateFormatted = ('0000' + _L.nAnno).slice(-4)
                        + ('00' + _L.nMese).slice(-2)
                        + ('00' + _L.nGiorno).slice(-2);
    break;
    
    case 'YYYY-MM-DD':
      _L.sDateFormatted = ('0000' + _L.nAnno).slice(-4)
                        + '-'
                        + ('00' + _L.nMese).slice(-2)
                        + '-'
                        + ('00' + _L.nGiorno).slice(-2);
    break;
    
    case 'YYYYMMDDhhmmsszzz':
      _L.sDateFormatted = ('0000' + _L.nAnno).slice(-4)
                        + ('00' + _L.nMese).slice(-2)
                        + ('00' + _L.nGiorno).slice(-2)
                        + ('00' + _L.nOre).slice(-2)
                        + ('00' + _L.nMinuti).slice(-2)
                        + ('00' + _L.nSecondi).slice(-2)
                        + ('000' + _L.nMillisecondi).slice(-3);
    break;
    
    case 'YYYY-MM-DDThh:mm:ss':
      _L.sDateFormatted = ('0000' + _L.nAnno).slice(-4)
                        + '-'
                        + ('00' + _L.nMese).slice(-2)
                        + '-'
                        + ('00' + _L.nGiorno).slice(-2)
                        + 'T'
                        + ('00' + _L.nOre).slice(-2)
                        + ':'
                        + ('00' + _L.nMinuti).slice(-2)
                        + ':'
                        + ('00' + _L.nSecondi).slice(-2);
    break;
    
    default:
      clu.func.FW.common.throwExc('clu.func.FW.datetime.format - Valore parametro sFormatString="' + _P.sFormatString + '" non valido.');
    break;
  }
  
  return _L.sDateFormatted;
}

// =======================================================================================
// RESTITUISCE OGGETTO DATE DOPO AVER TENTATO IL PARSING CON IL FORMATO SPECIFICATO
// =======================================================================================
// PARAMETRI:
//   sStringDate = data in formato string (da parsare)
//   sFormatString = Formattazione della data ipotizzata nella stringa
//                   Stringhe ammesse:
//                     - YYYYMMDD: Anno 4 cifre, mese 2 cifre, giorno 2 cifre (senza separatori)
// RETURN:
//   oggetto Data ottenuto dalla stringa richiesta
// THROWS:
//   lancia eccezione se la stringa di input non e' nel formato corretto
// =======================================================================================
clu.func.FW.datetime.parse = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sStringDate'},
                            {id: 'sFormatString'});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.sStringDate = _P.sStringDate;
  if (_L.sStringDate == null)
  {
    _L.sStringDate = '';
  }
  if (_L.sStringDate.length != _P.sFormatString.length)
  {
    clu.func.FW.common.throwExc('clu.func.FW.datetime.parse - '
                              + clu.func.FW.common.getLbl({sLbl: 'La data specificata (__X__) non e\' nel formato previsto (__Y__)',
                                                           sReplace_X: _L.sStringDate,
                                                           sReplace_Y: _P.sFormatString}));
  }
  _L.oDate = null;
  switch (_P.sFormatString)
  {
    case 'YYYYMMDD':
      _L.nAnno = clu.func.FW.number.safeParseInt(_L.sStringDate.substr(0, 4));
      _L.nMese = clu.func.FW.number.safeParseInt(_L.sStringDate.substr(4, 2));
      _L.nGiorno = clu.func.FW.number.safeParseInt(_L.sStringDate.substr(6, 2));
    
      _L.oDate = new Date(_L.nAnno,
                          _L.nMese-1,
                          _L.nGiorno);
      break;
    
    default:
      clu.func.FW.common.throwExc('clu.func.FW.datetime.parse - '
                                + clu.func.FW.common.getLbl({sLbl: 'Formato richiesto non valido (__X__)',
                                                             sReplace_X: _P.sFormatString}));
      break;
  }
  
  return _L.oDate;
}

// =======================================================================================
// restituisce una stringa contenente la data/ora _P.oDate utc, formattata nel formato iso 8601
// =======================================================================================
clu.func.FW.datetime.getUTC_ISO8601 = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oDate', defVal: new Date()},
                            {id: 'sFormat', defVal: 'yyyy-MM-ddTHH:mm:ssZ'}
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.oDate = _P.oDate;
  _L.nAnno = _L.oDate.getUTCFullYear();
  _L.nMese = _L.oDate.getUTCMonth() + 1;
  _L.nGiorno = _L.oDate.getUTCDate();
  _L.nOre = _L.oDate.getUTCHours();
  _L.nMinuti = _L.oDate.getUTCMinutes();
  _L.nSecondi = _L.oDate.getUTCSeconds();
  _L.nMilliSecondi = _L.oDate.getUTCMilliseconds();

  // -------------------------------------------------
  // FORMATTA IN UNO DEI FORMATI ACCETTATI
  // -------------------------------------------------
  switch (_P.sFormat)
  {
    // -------------------------------------------------
    case 'yyyy-MM-ddTHH:mm:ssZ':
    _L.sDateFormatted = ('0000' + _L.nAnno).slice(-4)
                      + '-' + ('00' + _L.nMese).slice(-2)
                      + '-' + ('00' + _L.nGiorno).slice(-2)
                      + 'T' + ('00' + _L.nOre).slice(-2)
                      + ':' + ('00' + _L.nMinuti).slice(-2)
                      + ':' + ('00' + _L.nSecondi).slice(-2)
                      + 'Z';
      break;
    
    // -------------------------------------------------
    case 'yyyy-MM-ddTHH:mm:ss.SSSZ':
    _L.sDateFormatted = ('0000' + _L.nAnno).slice(-4)
                      + '-' + ('00' + _L.nMese).slice(-2)
                      + '-' + ('00' + _L.nGiorno).slice(-2)
                      + 'T' + ('00' + _L.nOre).slice(-2)
                      + ':' + ('00' + _L.nMinuti).slice(-2)
                      + ':' + ('00' + _L.nSecondi).slice(-2)
                      + '.' + ('000' + _L.nMilliSecondi).slice(-3)
                      + 'Z';
      break;
    
    // -------------------------------------------------
    default:
      clu.func.FW.common.throwExc(clu.func.FW.common.getLbl({sLbl: 'Il formato specificato per rappresentare la data (__X__) non e\' di tipo valido per lo standard UTC ISO8601',
                                                             sReplace_X: _P.sFormat}));
      break;
  }
  
  return _L.sDateFormatted;
}

// =======================================================================================
// restituisce un oggetto Date contenente la data/ora estratta dalla stringa, in formato iso 8601
// =======================================================================================
clu.func.FW.datetime.parseUTC_ISO8601 = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sStringDate'},
                            {id: 'sFormat', defVal: 'yyyy-MM-ddTHH:mm:ssZ'}
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.sStringDate = _P.sStringDate;
  if (_L.sStringDate == null)
  {
    _L.sStringDate = '';
  }
  if (_L.sStringDate.length != _P.sFormat.length)
  {
    clu.func.FW.common.throwExc(clu.func.FW.common.getLbl({sLbl: 'La data specificata (__X__) non e\' nel formato UTC ISO8601',
                                                           sReplace_X: _L.sStringDate}));
  }
  
  // trying parsing
  _L.oDate = null;
  switch (_P.sFormat)
  {
    // -------------------------------------------------
    case 'yyyy-MM-ddTHH:mm:ssZ':
      _L.nAnno = clu.func.FW.number.safeParseInt(_L.sStringDate.substr(0, 4));
      _L.nMese = clu.func.FW.number.safeParseInt(_L.sStringDate.substr(5, 2));
      _L.nGiorno = clu.func.FW.number.safeParseInt(_L.sStringDate.substr(8, 2));
      _L.nOre = clu.func.FW.number.safeParseInt(_L.sStringDate.substr(11, 2));
      _L.nMinuti = clu.func.FW.number.safeParseInt(_L.sStringDate.substr(14, 2));
      _L.nSecondi = clu.func.FW.number.safeParseInt(_L.sStringDate.substr(17, 2));
      _L.oDate = new Date(Date.UTC(_L.nAnno,
                                   _L.nMese-1,
                                   _L.nGiorno,
                                   _L.nOre,
                                   _L.nMinuti,
                                   _L.nSecondi));
      break;
    
    // -------------------------------------------------
    case 'yyyy-MM-ddTHH:mm:ss.SSSZ':
      _L.nAnno = clu.func.FW.number.safeParseInt(_L.sStringDate.substr(0, 4));
      _L.nMese = clu.func.FW.number.safeParseInt(_L.sStringDate.substr(5, 2));
      _L.nGiorno = clu.func.FW.number.safeParseInt(_L.sStringDate.substr(8, 2));
      _L.nOre = clu.func.FW.number.safeParseInt(_L.sStringDate.substr(11, 2));
      _L.nMinuti = clu.func.FW.number.safeParseInt(_L.sStringDate.substr(14, 2));
      _L.nSecondi = clu.func.FW.number.safeParseInt(_L.sStringDate.substr(17, 2));
      _L.nMillisecondi = clu.func.FW.number.safeParseInt(_L.sStringDate.substr(20, 3));
      _L.oDate = new Date(Date.UTC(_L.nAnno,
                                   _L.nMese-1,
                                   _L.nGiorno,
                                   _L.nOre,
                                   _L.nMinuti,
                                   _L.nSecondi,
                                   _L.nMillisecondi));
      break;
    
    // -------------------------------------------------
    default:
      clu.func.FW.common.throwExc(clu.func.FW.common.getLbl({sLbl: 'Il formato specificato per interpretare la data (__X__) non e\' di tipo valido per lo standard UTC ISO8601',
                                                             sReplace_X: _P.sFormat}));
      break;
  }

  return _L.oDate;
}


// --------------------------------------------------------------------------
// RICHIEDE:
// - Framework/func/FW_Func_Crypto.js
// --------------------------------------------------------------------------
clu.func.FW.serialization = new Object();

clu.func.FW.serialization.serialize = function(mixed_value) {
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
            mixed_value = clu.func.FW.crypto.utf8_encode(mixed_value);
            val = "s:" + encodeURIComponent(mixed_value).replace(/%../g, 'x').length + ":\"" + mixed_value + "\"";
            break;
        case "date":
            mixed_value = clu.func.FW.datetime.getUTC_ISO8601({oDate: mixed_value, sFormat: 'yyyy-MM-ddTHH:mm:ss.SSSZ'});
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
                vals += this.serialize(okey) +
                        this.serialize(mixed_value[key]);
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

clu.func.FW.serialization.unserialize = function(data) {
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
        sBuiltMsg = 'clu.func.FW.serialization.serialize: unknown error';

      clu.func.FW.common.throwExc(sBuiltMsg);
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
                readdata = clu.func.FW.crypto.utf8_decode(readdata);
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

                readdata = clu.func.FW.datetime.parseUTC_ISO8601({sStringDate: readdata, sFormat: 'yyyy-MM-ddTHH:mm:ss.SSSZ'});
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


clu.func.FW.serializerengine = {};

clu.func.FW.serializerengine.objectToString = function(_P)
{
  var _L =
  {
    sFunctionName: 'clu.func.FW.serializerengine.objectToString',
    oaParDescr: [{id: 'oData'},
                 {id: 'sSerializerEngine', defVal: ''}
                ]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.sReturnValue = '';
  _L.sSerializerEngine = ((_P.sSerializerEngine != null) ? _P.sSerializerEngine : '').toLowerCase();
  
  switch (_L.sSerializerEngine)
  {
    case 'json':
      _L.sReturnValue = JSON.stringify(_P.oData);
      break;
    
    case 'fw':
    default:
      _L.sReturnValue = clu.func.FW.serialization.serialize(_P.oData);
      break;
  }
  
  return _L.sReturnValue;
}

clu.func.FW.serializerengine.stringToObject = function(_P)
{
  var _L =
  {
    sFunctionName: 'clu.proc.IL.Intrastat.func.stringToObject',
    oaParDescr: [{id: 'sString'},
                 {id: 'sSerializerEngine', defVal: ''}
                ]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.oReturnValue = null;
  _L.sSerializerEngine = ((_P.sSerializerEngine != null) ? _P.sSerializerEngine : '').toLowerCase();
  
  switch (_L.sSerializerEngine)
  {
    case 'json':
      _L.oReturnValue = JSON.parse(_P.sString);
      break;
    
    case 'fw':
    default:
      _L.oReturnValue = clu.func.FW.serialization.unserialize(_P.sString);
      break;
  }
  
  return _L.oReturnValue;
}


// --------------------------------------------------------------------------
// RICHIEDE:
// - Framework/func/FW_Func_String.js
// --------------------------------------------------------------------------
clu.func.FW.record = {};
clu.func.FW.record.cnst = {};
clu.func.FW.record.cnst.FILTERS__VALUE__NONE = '@NONE@';

// utilizzata nelle funzioni proxy.getRecord per specificare filtri aggiuntivi non
// presenti sulla tabella di base (es: custom column su tabelle standard NetSuite)
clu.func.FW.record.prepareAdditionalFilters = function(_P) {
  var _L = {};
  _L.oaParDescr = [{id: 'oaAdditionalFilters'}, // array di Object ognuno dei quali composto da:
                                                //       .sIdColumn (OBBLIGATORIO) = id colonna della tabella a cui e' collegato il filtro
                                                //       .oValue (OBBLIGATORIO) = valore da impostare sul filtro
                                                //       .sOperator (facoltativo) = operatore da utilizzare per il filtro; se non
                                                //                                  specificato (= undefined) viene utilizzato quello di
                                                //                                  default interno alla clu.func.FW.record.getRawRecords
                                                //       .sJoin (facoltativo) = campo di join da utilizzare per il filtro; se non
                                                //                              specificato (= undefined) viene utilizzato quello di
                                                //                              default interno alla clu.func.FW.record.getRawRecords
                                                //       .sFormula (facoltativo) = valore da settare come formula sul filtro
                   {id: 'oMapFiltersColumns_ORIGINAL'}, // hashtable originale per corrispondenza idFiltro -> idColonnaTabella
                   {id: 'oMapFiltersValues_ORIGINAL'}, // hashtable originale per corrispondenza idFiltro -> valore da impostare sul filtro
                   {id: 'oMapFiltersOperators_ORIGINAL', defVal: []}, // hashtable originale per corrispondenza idFiltro -> operatore (is, anyof, ...)
                   {id: 'oMapFiltersJoins_ORIGINAL', defVal: []}, // hashtable originale per corrispondenza idFiltro -> idTabellaJoin
                   {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG} // UID chiamante, relativo alla FW_Func_VerboseDebug
                  ];

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: 'clu.func.FW.record.prepareAdditionalFilters',
                                sMsg: 'begin'
                                    + '; _P.oaAdditionalFilters = ' + clu.func.FW.debug.dumpProps({oObj: _P.oaAdditionalFilters})
                                    + '; _P.oMapFiltersColumns_ORIGINAL = ' + clu.func.FW.debug.dumpProps({oObj: _P.oMapFiltersColumns_ORIGINAL})
                                    + '; _P.oMapFiltersValues_ORIGINAL = ' + clu.func.FW.debug.dumpProps({oObj: _P.oMapFiltersValues_ORIGINAL})
                                    + '; _P.oMapFiltersOperators_ORIGINAL = ' + clu.func.FW.debug.dumpProps({oObj: _P.oMapFiltersOperators_ORIGINAL})
                                    + '; _P.oMapFiltersJoins_ORIGINAL = ' + clu.func.FW.debug.dumpProps({oObj: _P.oMapFiltersJoins_ORIGINAL})
                                    });

  _L.oMapFiltersColumns = _P.oMapFiltersColumns_ORIGINAL;
  _L.oMapFiltersValues = _P.oMapFiltersValues_ORIGINAL;
  _L.oMapFiltersOperators = _P.oMapFiltersOperators_ORIGINAL;
  _L.oMapFiltersJoins = _P.oMapFiltersJoins_ORIGINAL;
  _L.oMapFiltersFormulas = [];
  for (_L.iCount_AddFilters = 0; _L.iCount_AddFilters < _P.oaAdditionalFilters.length; _L.iCount_AddFilters++)
  {
    _L.sIdFiltro = 'oAddFilter_' + _L.iCount_AddFilters;
    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                  sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                  sTitle: 'clu.func.FW.record.prepareAdditionalFilters',
                                  sMsg: 'adding new filter with ID = ' + _L.sIdFiltro});
    _L.oMapFiltersColumns[_L.sIdFiltro] = _P.oaAdditionalFilters[_L.iCount_AddFilters].sIdColumn;
    _L.oMapFiltersValues[_L.sIdFiltro] = _P.oaAdditionalFilters[_L.iCount_AddFilters].oValue;
    if (typeof _P.oaAdditionalFilters[_L.iCount_AddFilters].sOperator != 'undefined')
    {
      _L.oMapFiltersOperators[_L.sIdFiltro] = _P.oaAdditionalFilters[_L.iCount_AddFilters].sOperator;
    }
    if (typeof _P.oaAdditionalFilters[_L.iCount_AddFilters].sJoin != 'undefined')
    {
      _L.oMapFiltersJoins[_L.sIdFiltro] = _P.oaAdditionalFilters[_L.iCount_AddFilters].sJoin;
    }
    if (typeof _P.oaAdditionalFilters[_L.iCount_AddFilters].sFormula != 'undefined')
    {
      _L.oMapFiltersFormulas[_L.sIdFiltro] = _P.oaAdditionalFilters[_L.iCount_AddFilters].sFormula;
    }
  }

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: 'clu.func.FW.record.prepareAdditionalFilters',
                                sMsg: 'end'});

  // NOTA: la parentesi graffa aperta dopo il return non deve essere
  //       messa a capo, altrimenti viene generato un errore di sintassi
  return {
    oMapFiltersColumns: _L.oMapFiltersColumns,
    oMapFiltersValues: _L.oMapFiltersValues,
    oMapFiltersOperators: _L.oMapFiltersOperators,
    oMapFiltersJoins: _L.oMapFiltersJoins,
    oMapFiltersFormulas: _L.oMapFiltersFormulas
  };
}

// NOTA: le chiavi presenti in _P.oMapFiltersColumns devono esistere tutte in _P.oMapFiltersValues
// (anche se con valore null, che specifica che non devono essere considerati), altrimenti
// viene lanciata eccezione
clu.func.FW.record.buildFilters = function(_P) {
  var _L = {};
  _L.oaParDescr = [{id: 'oMapFiltersColumns'}, // mappa in cui ogni elemento e':
                                               //    - chiave: id filtro passato da parametro
                                               //    - valore: id colonna a cui e' associato il filtro (chiave)
                                               // es: 'nIdRigaMarginalita' -> 'custrecXXX'
                   {id: 'oMapFiltersValues'}, // mappa in cui ogni elemento e':
                                              //    - chiave: id filtro
                                              //    - valore: valore filtro (se vale null, il filtro non verra' inserito)
                                              // es: 'nIdRigaMarginalita' -> new Array(37, 45, 109)
                   {id: 'oMapFiltersOperators', defVal: []}, // mappa in cui ogni elemento e':
                                                             //    - chiave: id filtro
                                                             //    - valore: operatore filtro
                                                             // es: 'nIdRigaMarginalita' -> 'anyof'
                   {id: 'oMapFiltersJoins', defVal: []}, // mappa in cui ogni elemento e':
                                                         //    - chiave: id filtro
                                                         //    - valore: tabella di join
                                                         // es: 'nIdRigaMarginalita' -> 'customrecordXXX'
                   {id: 'oMapFiltersFormulas', defVal: []}, // mappa in cui ogni elemento e':
                                                            //    - chiave: id filtro
                                                            //    - valore: formula da settare sul filtro
                                                            // es: 'nIdRigaMarginalita' -> '{enddate}-(ADD_MONTHS({startdate}, 1)-1)'
                   {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG} // UID chiamante, relativo alla FW_Func_VerboseDebug
                  ];
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: 'clu.func.FW.record.buildFilters',
                                sMsg: 'begin'
                                    + '; _P.oMapFiltersColumns = ' + clu.func.FW.debug.dumpProps({oObj: _P.oMapFiltersColumns})
                                    + '; _P.oMapFiltersValues = ' + clu.func.FW.debug.dumpProps({oObj: _P.oMapFiltersValues})
                                    + '; _P.oMapFiltersOperators = ' + clu.func.FW.debug.dumpProps({oObj: _P.oMapFiltersOperators})
                                    + '; _P.oMapFiltersJoins = ' + clu.func.FW.debug.dumpProps({oObj: _P.oMapFiltersJoins})
                                    + '; _P.oMapFiltersFormulas = ' + clu.func.FW.debug.dumpProps({oObj: _P.oMapFiltersFormulas})
                                    });

  _L.oaFiltersToReturn = [];

  for (_L.sIdFiltro in _P.oMapFiltersColumns)
  {
    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                  sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                  sTitle: 'clu.func.FW.record.buildFilters',
                                  sMsg: 'going to process filter with id = ' + _L.sIdFiltro + ', associated to column with id = ' + _P.oMapFiltersColumns[_L.sIdFiltro]});
    if (typeof(_P.oMapFiltersValues[_L.sIdFiltro]) == 'undefined')
    {
      clu.func.FW.common.throwExc('clu.func.FW.record.buildFilters: chiave ' + _L.sIdFiltro
                                    + ' non specificata in _P.oMapFiltersValues (ma presente in _P.oMapFiltersColumns)');
    }

    if (_P.oMapFiltersValues[_L.sIdFiltro] === null && _P.oMapFiltersValues[_L.sIdFiltro] !== '' && _P.oMapFiltersValues[_L.sIdFiltro] !== 0)
    {
      // il filtro non deve essere utilizzato
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                    sTitle: 'clu.func.FW.record.buildFilters',
                                    sMsg: 'filter with id = ' + _L.sIdFiltro + ' shouldn\'t be used'});
    }
    else
    {
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                    sTitle: 'clu.func.FW.record.buildFilters',
                                    sMsg: 'filter with id = ' + _L.sIdFiltro + ' is used: going to set filter parameters'});
      // Recupera la tabella di join da usare nel filtro
      _L.sJoin = null;
      if (typeof(_P.oMapFiltersJoins[_L.sIdFiltro]) != 'undefined')
      {
        _L.sJoin = _P.oMapFiltersJoins[_L.sIdFiltro];
      }
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                    sTitle: 'clu.func.FW.record.buildFilters',
                                    sMsg: 'filter with id = ' + _L.sIdFiltro + ': _L.sJoin = ' + _L.sJoin});

      _L.sOperator = 'is';
      if (typeof(_P.oMapFiltersOperators[_L.sIdFiltro]) != 'undefined')
      {
        _L.sOperator = _P.oMapFiltersOperators[_L.sIdFiltro];
      }
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                    sTitle: 'clu.func.FW.record.buildFilters',
                                    sMsg: 'filter with id = ' + _L.sIdFiltro + ': _L.sOperator = ' + _L.sOperator});
      // nlapiLogExecution('DEBUG',
      //                   'creo filtro',
      //                   'id = ' + _L.sIdFiltro
      //                         + ', colonna = ' + _P.oMapFiltersColumns[_L.sIdFiltro]
      //                         + ', valore = ' + _P.oMapFiltersValues[_L.sIdFiltro]);
      // per l'operatore is, se il valore del filtro e' un array, cambio l'operatore in anyof
      if (clu.func.FW.array.isArray(_P.oMapFiltersValues[_L.sIdFiltro])
          && _L.sOperator == 'is')
      {
        _L.sOperator = 'anyof';
      }
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                    sTitle: 'clu.func.FW.record.buildFilters',
                                    sMsg: 'filter with id = ' + _L.sIdFiltro + ': _L.sOperator (definitive) = ' + _L.sOperator});
      // per l'operatore within, il valore dev'essere un array di due elementi string, indicanti le due date limite di estrazione
      if (_L.sOperator == 'within')
      {
        if (!clu.func.FW.array.isArray(_P.oMapFiltersValues[_L.sIdFiltro]))
        {
          clu.func.FW.common.throwExc('clu.func.FW.record.buildFilters: per il filtro ' + _L.sIdFiltro
                                    + ' e\' specificato l\'operatore within, ma il valore non e\' compatibile (' + clu.func.FW.debug.dumpProps({oObj: _P.oMapFiltersValues[_L.sIdFiltro]}) + ')');
        }
        if (_P.oMapFiltersValues[_L.sIdFiltro].length != 2)
        {
          clu.func.FW.common.throwExc('clu.func.FW.record.buildFilters: per il filtro ' + _L.sIdFiltro
                                    + ' e\' specificato l\'operatore within, ma il valore non e\' compatibile (' + clu.func.FW.debug.dumpProps({oObj: _P.oMapFiltersValues[_L.sIdFiltro]}) + ')');
        }
      }
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                    sTitle: 'clu.func.FW.record.buildFilters',
                                    sMsg: 'filter with id = ' + _L.sIdFiltro + ': going to create nlobjFilter for value ('
                                          + typeof(_P.oMapFiltersValues[_L.sIdFiltro]) + ') = ' + _P.oMapFiltersValues[_L.sIdFiltro]});
      _L.oaFilters = [];
      // per l'operatore isnot, se il valore del filtro e' un array, devo splittarlo in vari filtri
      if (clu.func.FW.array.isArray(_P.oMapFiltersValues[_L.sIdFiltro])
          && _L.sOperator == 'isnot')
      {
        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                      sTitle: 'clu.func.FW.record.buildFilters',
                                      sMsg: 'filter with id = ' + _L.sIdFiltro + ': splitting filters for "isnot" operator'});
        _L.oaArrayValori = _P.oMapFiltersValues[_L.sIdFiltro];
        for (_L.iCount = 0; _L.iCount < _L.oaArrayValori.length; _L.iCount++)
        {
          _L.oaFilters.push(new nlobjSearchFilter(_P.oMapFiltersColumns[_L.sIdFiltro], _L.sJoin, _L.sOperator, _L.oaArrayValori[_L.iCount]));
        }
        // nlapiLogExecution('DEBUG',
        //                   'filtro creato',
        //                   'id = ' + _L.sIdFiltro);
      }
      // per l'operatore within, utilizzo il costruttore nlobjSearchFilter con il parametro value2
      else if (_L.sOperator == 'within')
      {
        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                      sTitle: 'clu.func.FW.record.buildFilters',
                                      sMsg: 'filter with id = ' + _L.sIdFiltro + ': setting up second value for operator "within"'});
        _L.oaFilters.push(new nlobjSearchFilter(_P.oMapFiltersColumns[_L.sIdFiltro], _L.sJoin, _L.sOperator, _P.oMapFiltersValues[_L.sIdFiltro][0], _P.oMapFiltersValues[_L.sIdFiltro][1]));
        // nlapiLogExecution('DEBUG',
        //                   'filtro creato',
        //                   'id = ' + _L.sIdFiltro);
      }
      else
      {
        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                      sTitle: 'clu.func.FW.record.buildFilters',
                                      sMsg: 'filter with id = ' + _L.sIdFiltro + ': adding basic filter'});
        _L.oaFilters.push(new nlobjSearchFilter(_P.oMapFiltersColumns[_L.sIdFiltro], _L.sJoin, _L.sOperator, _P.oMapFiltersValues[_L.sIdFiltro]));
        // nlapiLogExecution('DEBUG',
        //                   'filtro creato',
        //                   'id = ' + _L.sIdFiltro);
      }
      // -------------------------------------------------------------------
      if (typeof(_P.oMapFiltersFormulas[_L.sIdFiltro]) != 'undefined')
      {
        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                      sTitle: 'clu.func.FW.record.buildFilters',
                                      sMsg: 'filter with id = ' + _L.sIdFiltro + ': calling setFormula with value = ' + _P.oMapFiltersFormulas[_L.sIdFiltro]});
        for (_L.iCount = 0; _L.iCount < _L.oaFilters.length; _L.iCount++)
        {
          _L.oaFilters[_L.iCount].setFormula(_P.oMapFiltersFormulas[_L.sIdFiltro]);
        }
      }
      // -------------------------------------------------------------------
      _L.oaFiltersToReturn = _L.oaFiltersToReturn.concat(_L.oaFilters);
    }
  }

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: 'clu.func.FW.record.buildFilters',
                                sMsg: 'end'
                                    + '; _L.oaFiltersToReturn = [' + _L.oaFiltersToReturn + ']'
                                    });

  return _L.oaFiltersToReturn;
}

clu.func.FW.record.getRawRecords = function(_P) {
  var _L =
  {
    sFunctionName: 'clu.func.FW.record.getRawRecords',
    oaParDescr: [{id: 'sIdTabella'},
                 {id: 'oMapFiltersColumns'}, // [vedi parametro oMapFiltersColumns di clu.func.FW.record.buildFilters]
                 {id: 'oMapFiltersValues'}, // [vedi parametro oMapFiltersValues di clu.func.FW.record.buildFilters]
                 {id: 'oMapFiltersOperators', defVal: []}, // [vedi parametro oMapFiltersOperators di clu.func.FW.record.buildFilters]
                 {id: 'oMapFiltersJoins', defVal: []}, // [vedi parametro oMapFiltersJoins di clu.func.FW.record.buildFilters]
                 {id: 'saIdColonneEstrazione', defVal: []},
                 {id: 'oMapIdColonneJoin', defVal: []}, // hashtable utile ad indicare, per le colonne specificate in
                                                        // _P.saIdColonneEstrazione, se devono essere utilizzate join
                 {id: 'oMapIdColonneAggregate', defVal: []}, // hashtable utile ad indicare, per le colonne specificate in
                                                             // _P.saIdColonneEstrazione, se devono essere utilizzate funzioni
                                                             // di aggregazione
                 {id: 'oMapIdColonneOrderBy', defVal: []},
                 {id: 'bEstraiAncheInactive', defVal: false},
                 {id: 'bForceAddCheck', defVal: false},
                 {id: 'sSavedSearchId', defVal: null},
                 {id: 'bSavedSearch_ResetFilters', defVal: false},
                 {id: 'bSavedSearch_ResetColumns', defVal: false},
                 {id: 'nMaxResults', defVal: null},
                 {id: 'oaAdditionalFilters', defVal: []}, // indica eventuali filtri aggiuntivi da aggiungere alla ricerca;
                                                          // utilizzato quando da un livello client si vogliono aggiungere filtri
                                                          // di ricerca su una tabella standard netsuite, ma su campi custom
                                                          // disponibili solo nel modulo chiamante;
                                                          // per definizione oggetto, vedi clu.func.FW.record.prepareAdditionalFilters
                 {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG} // UID chiamante, relativo alla FW_Func_VerboseDebug
                ]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: function() {
                                  return 'begin'
                                    + '; _P.sIdTabella = ' + _P.sIdTabella
                                    + '; _P.oMapFiltersColumns = ' + clu.func.FW.debug.dumpProps({oObj: _P.oMapFiltersColumns})
                                    + '; _P.oMapFiltersValues = ' + clu.func.FW.debug.dumpProps({oObj: _P.oMapFiltersValues})
                                    + '; _P.oMapFiltersOperators = ' + clu.func.FW.debug.dumpProps({oObj: _P.oMapFiltersOperators})
                                    + '; _P.oMapFiltersJoins = ' + clu.func.FW.debug.dumpProps({oObj: _P.oMapFiltersJoins})
                                    + '; _P.saIdColonneEstrazione = ' + clu.func.FW.debug.dumpProps({oObj: _P.saIdColonneEstrazione})
                                    + '; _P.oMapIdColonneJoin = ' + clu.func.FW.debug.dumpProps({oObj: _P.oMapIdColonneJoin})
                                    + '; _P.oMapIdColonneAggregate = ' + clu.func.FW.debug.dumpProps({oObj: _P.oMapIdColonneAggregate})
                                    + '; _P.oMapIdColonneOrderBy = ' + clu.func.FW.debug.dumpProps({oObj: _P.oMapIdColonneOrderBy})
                                    + '; _P.bEstraiAncheInactive = ' + (_P.bEstraiAncheInactive?'true':'false')
                                    + '; _P.bForceAddCheck = ' + (_P.bForceAddCheck?'true':'false')
                                    + '; _P.sSavedSearchId = ' + _P.sSavedSearchId
                                    + '; _P.bSavedSearch_ResetFilters = ' + (_P.bSavedSearch_ResetFilters?'true':'false')
                                    + '; _P.bSavedSearch_ResetColumns = ' + (_P.bSavedSearch_ResetColumns?'true':'false')
                                    + '; _P.nMaxResults = ' + _P.nMaxResults
                                    + '; _P.oaAdditionalFilters = ' + clu.func.FW.debug.dumpProps({oObj: _P.oaAdditionalFilters});
                                }});

  _L.oFinalFilters = clu.func.FW.record.prepareAdditionalFilters({oaAdditionalFilters: _P.oaAdditionalFilters,
                                                                  oMapFiltersColumns_ORIGINAL: _P.oMapFiltersColumns,
                                                                  oMapFiltersValues_ORIGINAL: _P.oMapFiltersValues,
                                                                  oMapFiltersOperators_ORIGINAL: _P.oMapFiltersOperators,
                                                                  oMapFiltersJoins_ORIGINAL: _P.oMapFiltersJoins,
                                                                  sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: function() {
                                  return '_L.oFinalFilters = ' + clu.func.FW.debug.dumpProps({oObj: _L.oFinalFilters});
                                }});

  _L.oaFilters = clu.func.FW.record.buildFilters({oMapFiltersColumns: _L.oFinalFilters.oMapFiltersColumns,
                                                  oMapFiltersValues: _L.oFinalFilters.oMapFiltersValues,
                                                  oMapFiltersOperators: _L.oFinalFilters.oMapFiltersOperators,
                                                  oMapFiltersJoins: _L.oFinalFilters.oMapFiltersJoins,
                                                  oMapFiltersFormulas: _L.oFinalFilters.oMapFiltersFormulas,
                                                  sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg:  function() {
                                  return '_L.oaFilters = ' + clu.func.FW.debug.dumpProps({oObj: _L.oaFilters});
                                }});

  _L.oaColumns = [];
  _L.oMapIdColumns = [];
  for (_L.iCount = 0; _L.iCount < _P.saIdColonneEstrazione.length; _L.iCount++)
  {
    _L.sJoin = null;
    if (typeof(_P.oMapIdColonneJoin[_P.saIdColonneEstrazione[_L.iCount]]) !== 'undefined')
    {
      _L.sJoin = _P.oMapIdColonneJoin[_P.saIdColonneEstrazione[_L.iCount]];
    }
    _L.sAggregateFunction = null;
    if (typeof(_P.oMapIdColonneAggregate[_P.saIdColonneEstrazione[_L.iCount]]) !== 'undefined')
    {
      _L.sAggregateFunction = _P.oMapIdColonneAggregate[_P.saIdColonneEstrazione[_L.iCount]];
    }
    _L.oColumn = new nlobjSearchColumn(_P.saIdColonneEstrazione[_L.iCount],
                                       _L.sJoin,
                                       _L.sAggregateFunction);
    if (typeof(_P.oMapIdColonneOrderBy[_P.saIdColonneEstrazione[_L.iCount]]) !== 'undefined')
    {
      _L.sOrderBy = ('' + _P.oMapIdColonneOrderBy[_P.saIdColonneEstrazione[_L.iCount]]).toUpperCase();
      if (_L.sOrderBy != 'ASC' && _L.sOrderBy != 'DESC')
      {
        clu.func.FW.common.throwExc(_L.sFunctionName + ': to a specified orderby column (' + _P.saIdColonneEstrazione[_L.iCount] + ') wasn\'t specified the ASC or DESC order');
      }
      _L.oColumn.setSort(_L.sOrderBy=='DESC');
    }
    _L.oMapIdColumns[_P.saIdColonneEstrazione[_L.iCount]] = _L.oColumn;
    _L.oaColumns.push(_L.oColumn);
  }

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg:  function() {
                                  return '_L.oaColumns = ' + clu.func.FW.debug.dumpProps({oObj: _L.oaColumns})
                                }});

  for (_L.sMapKey in _P.oMapIdColonneJoin)
  {
    if (typeof(_L.oMapIdColumns[_L.sMapKey]) === 'undefined')
    {
      clu.func.FW.common.throwExc(_L.sFunctionName + ': a specified join column (' + _L.sMapKey + ') was not added to results columns');
    }
  }

  for (_L.sMapKey in _P.oMapIdColonneAggregate)
  {
    if (typeof(_L.oMapIdColumns[_L.sMapKey]) === 'undefined')
    {
      clu.func.FW.common.throwExc(_L.sFunctionName + ': a specified aggregate column (' + _L.sMapKey + ') was not added to results columns');
    }
  }

  for (_L.sMapKey in _P.oMapIdColonneOrderBy)
  {
    if (typeof(_L.oMapIdColumns[_L.sMapKey]) === 'undefined')
    {
      clu.func.FW.common.throwExc(_L.sFunctionName + ': a specified orderby column (' + _L.sMapKey + ') was not added to results columns');
    }
  }

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: 'going to call safeSearchRecord'
                                    + '; _P.sIdTabella = ' + _P.sIdTabella
                                    + '; _P.sSavedSearchId = ' + _P.sSavedSearchId
                                    + '; _P.bSavedSearch_ResetFilters = ' + _P.bSavedSearch_ResetFilters
                                    + '; _P.bSavedSearch_ResetColumns = ' + _P.bSavedSearch_ResetColumns
                                    + '; _L.oaFilters = ' + _L.oaFilters
                                    + '; _L.oaColumns = ' + _L.oaColumns
                                    + '; _P.bForceAddCheck = ' + (_P.bForceAddCheck?'true':'false')
                                    + '; _P.bEstraiAncheInactive = ' + (_P.bEstraiAncheInactive?'true':'false')
                                    + '; _P.nMaxResults = ' + _P.nMaxResults});

  _L.oaRecords = clu.func.FW.record.safeSearchRecord(_P.sIdTabella,
                                                     _P.sSavedSearchId,
                                                     _L.oaFilters,
                                                     _L.oaColumns,
                                                     _P.bForceAddCheck,
                                                     _P.bEstraiAncheInactive,
                                                     _P.sVerboseDebug_UIDCaller,
                                                     _P.nMaxResults,
                                                     _P.bSavedSearch_ResetFilters,
                                                     _P.bSavedSearch_ResetColumns);

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: 'end'
                                    + '; _L.oaRecords.length = ' + _L.oaRecords.length});

  return _L.oaRecords;
}

clu.func.FW.record.safeSearchRecord = function(p_sRecType,
                                               p_sSearchId,
                                               p_oaFilters,
                                               p_oaColumns,
                                               p_bForceAddCheck,
                                               p_bEstraiAncheInactive,
                                               p_sVerboseDebug_UIDCaller,
                                               p_nMaxResults,
                                               p_bSavedSearch_ResetFilters,
                                               p_bSavedSearch_ResetColumns) {
  if (!p_sVerboseDebug_UIDCaller)
    p_sVerboseDebug_UIDCaller = clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG;
  if (!p_nMaxResults)
    p_nMaxResults = 0;
  clu.func.FW.verbosedebug.log({sUIDCaller: p_sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: 'clu.func.FW.record.safeSearchRecord',
                                sMsg: 'begin'
                                    + '; p_sRecType = ' + p_sRecType
                                    + '; p_sSearchId = ' + p_sSearchId
                                    + '; p_oaFilters = ' + p_oaFilters
                                    + '; p_oaColumns = ' + p_oaColumns
                                    + '; p_bForceAddCheck = ' + p_bForceAddCheck
                                    + '; p_bEstraiAncheInactive = ' + p_bEstraiAncheInactive
                                    + '; p_nMaxResults = ' + p_nMaxResults
                                    + '; p_bSavedSearch_ResetFilters = ' + p_bSavedSearch_ResetFilters
                                    + '; p_bSavedSearch_ResetColumns = ' + p_bSavedSearch_ResetColumns
                                    });

  var oCurrRecord;
  var oCurrFilter;
  var oCurrCol;
  var iRecordCount
  var iFilterCount;
  var iColCount;
  var bAddCurrRecord;
  var bFound;

  var oaFilters = p_oaFilters;
  var oaColumns = p_oaColumns;

  if (!p_bEstraiAncheInactive
      && p_sRecType != 'transaction'
      && p_sRecType != 'vendorbill'
      && p_sRecType != 'estimate'
      && p_sRecType != 'salesorder'
      && p_sRecType != 'custinvc'
      && p_sRecType != 'customerpayment'
      && p_sRecType != 'nexus'
      && p_sRecType != 'journalentry')
  {
    // filtro solo i record non Inactive
    //oaColumns.push(new nlobjSearchColumn('isinactive'));
    oaFilters.push(new nlobjSearchFilter('isinactive', null, 'is', clu.cnst.checkbox.unchecked));
  }

  if (p_bForceAddCheck && oaFilters != null && oaColumns != null)
  {
    // aggiungo i filtri alle colonne da estrarre per poterle verificare dopo
    for (iFilterCount = 0; iFilterCount < oaFilters.length; iFilterCount++)
    {
      oCurrFilter = oaFilters[iFilterCount];
      bFound = false;
      for (iColCount = 0; iColCount < oaColumns.length; iColCount++)
      {
        oCurrCol = oaColumns[iColCount];
        if (oCurrFilter.getName() == oCurrCol.getName())
        {
          bFound = true;
          break;
        }
      }
      if (!bFound)
      {
        // se non esiste ancora una colonna con lo stesso nome del filtro corrente,
        // lo aggiungo alle colonne per la ricerca
        oaColumns.push(new nlobjSearchColumn(oCurrFilter.getName()));
      }
    }
  }

  clu.func.FW.verbosedebug.log({sUIDCaller: p_sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: 'clu.func.FW.record.safeSearchRecord',
                                sMsg: 'going to call nlapiSearchRecord'
                                    + ': p_sRecType = ' + p_sRecType
                                    + '; p_sSearchId = ' + p_sSearchId
                                    + '; p_bSavedSearch_ResetFilters = ' + p_bSavedSearch_ResetFilters
                                    + '; p_bSavedSearch_ResetColumns = ' + p_bSavedSearch_ResetColumns
                                    + '; oaFilters = ' + clu.func.FW.debug.dumpProps({oObj: oaFilters})
                                    + '; oaColumns = ' + clu.func.FW.debug.dumpProps({oObj: oaColumns})});
// for (var idxFlt = 0; idxFlt < oaFilters.length; idxFlt++)
// {
//   nlapiLogExecution('DEBUG', 'Filtro', 'field: ' + oaFilters[idxFlt].getName() + ', operator: ' + oaFilters[idxFlt].getOperator());
// }

  // ---------------------------------------------------------
  // carico coggetto nlobjSearch
  // ---------------------------------------------------------
  var oSearch = null;
  if (p_sSearchId != null)
  {
    clu.func.FW.verbosedebug.log({sUIDCaller: p_sVerboseDebug_UIDCaller,
                                  sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                  sTitle: 'clu.func.FW.record.safeSearchRecord',
                                  sMsg: 'loading saved search'});
    oSearch = nlapiLoadSearch(p_sRecType, p_sSearchId);
    if (p_bSavedSearch_ResetFilters)
    {
      oSearch.setFilters(null);
    }
    oSearch.addFilters(oaFilters);
    if (p_bSavedSearch_ResetColumns)
    {
      oSearch.setColumns(null);
    }
    oSearch.addColumns(oaColumns);
  }
  else
  {
    clu.func.FW.verbosedebug.log({sUIDCaller: p_sVerboseDebug_UIDCaller,
                                  sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                  sTitle: 'clu.func.FW.record.safeSearchRecord',
                                  sMsg: 'creating runtime search'});
    oSearch = nlapiCreateSearch(p_sRecType, oaFilters, oaColumns);
  }

  // ---------------------------------------------------------
  // le ricerce restituiscono max 1000 record per volta: devo
  // gestire la paginazione
  // ---------------------------------------------------------
  var oaResult = [];
  var oaTmpResults = [];
  var oResultSet = oSearch.runSearch();
  var nTotPagineEstratte = 0;
  do
  {
    clu.func.FW.verbosedebug.log({sUIDCaller: p_sVerboseDebug_UIDCaller,
                                  sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                  sTitle: 'clu.func.FW.record.safeSearchRecord',
                                  sMsg: 'extracting results page #' + (nTotPagineEstratte+1)});
    var nNextStop = (nTotPagineEstratte + 1) * 1000;
    if (p_nMaxResults > 0)
    {
      if (nNextStop > p_nMaxResults)
      {
        nNextStop = p_nMaxResults;
      }
    }
    oaTmpResults = oResultSet.getResults(nTotPagineEstratte * 1000,
                                         nNextStop);
    if (oaTmpResults == null)
    {
      oaTmpResults = [];
    }
    oaResult = oaResult.concat(oaTmpResults);
    nTotPagineEstratte++;
    if (p_nMaxResults > 0
        && oaResult.length >= p_nMaxResults)
    {
      break;
    }
  }
  while (oaTmpResults.length >= 1000);

  // ---------------------------------------------------------
  // creo l'oggetto finale da restituire
  // ---------------------------------------------------------
  //var oaResult = nlapiSearchRecord(p_sRecType, p_sSearchId, oaFilters, oaColumns);
  var oaResultToReturn = oaResult;

  // ---------------------------------------------------------
  // se richiesto, eseguo la verifica aggiuntiva dei filtri
  // sui risultati estratti
  // ---------------------------------------------------------
  if (p_bForceAddCheck && oaResult != null)
  {
    clu.func.FW.verbosedebug.log({sUIDCaller: p_sVerboseDebug_UIDCaller,
                                  sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                  sTitle: 'clu.func.FW.record.safeSearchRecord',
                                  sMsg: 'going to execute additional check'});
    oaResultToReturn = [];
    for (iRecordCount = 0; iRecordCount < oaResult.length; iRecordCount++)
    {
      oCurrRecord = oaResult[iRecordCount];
      bAddCurrRecord = true;
      for (iFilterCount = 0; iFilterCount < oaFilters.length; iFilterCount++)
      {
        oCurrFilter = oaFilters[iFilterCount];
        if (oCurrFilter.getOperator() == 'is')
        {
          if (oCurrFilter.values[0] != oCurrRecord.getValue(oCurrFilter.getName()))
          {
            bAddCurrRecord = false;
            break;
          }
        }
      }
      if (bAddCurrRecord)
      {
        oaResultToReturn.push(oCurrRecord);
      }
    }
  }

  if (oaResultToReturn === null)
    oaResultToReturn = [];

  clu.func.FW.verbosedebug.log({sUIDCaller: p_sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: 'clu.func.FW.record.safeSearchRecord',
                                sMsg: 'end'
                                    + '; oaResultToReturn.length = ' + oaResultToReturn.length});

  return oaResultToReturn;
}

// tenta di estrarre tutti i campi di un custom record
// return hashtable composta da:
//    - chiave = id campo (es: 'custrecord324')
//    - valore = object composto da:
//          . label = label del campo
//          . type = type del campo
clu.func.FW.record.getAllFields = function(p_sRecType) {
  //var oaResult = nlapiSearchGlobal(p_sRecType);
  var oaResult = nlapiSearchRecord(p_sRecType);
  if (!oaResult)
  {
    oaResult = [];
  }
  var nRecId;
  if (oaResult.length <= 0)
  {
    var oRec = nlapiCreateRecord(p_sRecType);
    oRec.setFieldValue('isinactive', clu.cnst.checkbox.checked);
    nRecId = nlapiSubmitRecord(oRec, false, true);
  }
  else
  {
    nRecId = oaResult[0].getId();
  }
  var oRecord = nlapiLoadRecord(p_sRecType, nRecId);
  var saAllFieldsId = oRecord.getAllFields();
  var oaFields = [];
  var oField;
  var iCount;
  //var bFieldXtracted;
  var oFieldDescr;
  for (iCount = 0; iCount < saAllFieldsId.length; iCount++)
  {
    oField = oRecord.getField(saAllFieldsId[iCount]);
    oFieldDescr = {};
    oFieldDescr.type = oField.getType();
    oFieldDescr.label = oField.getLabel();

    // se non ha nessuna label associata, metto l'id stesso come label
    if (clu.func.FW.string.isEmptyString(oFieldDescr.label))
      oFieldDescr.label = saAllFieldsId[iCount];

    oaFields[saAllFieldsId[iCount]] = oFieldDescr;
  }
  return oaFields;
}

// crea un nuovo record con i parametri specificati
// restituisce l'id del record creato
clu.func.FW.record.newRecord = function(_P) {
  var _L = {};
  _L.oaParDescr = [{id: 'sIdTabella'},
                   {id: 'oMapParamsColumns'},
                   {id: 'oMapParamsValues'},
                   {id: 'oMapParamsTexts', defVal: {}}, // hashtable che indica le colonne per le quali usare nlobjRecord.setFieldText(s) anziche' nlobjRecord.setFieldValue(s)
                                                        // - chiave = id colonna dichiarata in oMapParamsColumns
                                                        // - valore (boolean) = true indica di usare nlobjRecord.setFieldText(s);
                                                        //                      false o undefined indica di usare nlobjRecord.setFieldValue(s);
                   {id: 'oaAdditionalValues', defVal: []}, // array di Object ognuno dei quali composto da:
                                                           //       .sIdColumn (OBBLIGATORIO) = id colonna della tabella in cui inserrire il valore
                                                           //       .oValue (OBBLIGATORIO) = valore da inserire nella colonna
                   {id: 'oMapSublists', defVal: []}, // hashtable che mette in relazione le sublist con i valori da inserire in esse, cosi' composta:
                                                     // - chiave = id sublist
                                                     // - valore = array di Object in cui ogni elemento individua una linea della sublist, ed e' composto da:
                                                     //            .oMapValues = hashtable con i valori da inserire, in cui:
                                                     //                          - chiave = id della colonna nella sublist
                                                     //                          - valore = valore da inserire nella colonna
                   {id: 'bIgnoreMandatoryFields', defVal: false}, // passata come parametro alla nlapiSubmitRecord
                   {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG} // UID chiamante, relativo alla FW_Func_VerboseDebug
                  ];
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: 'clu.func.FW.record.newRecord',
                                sMsg: 'begin'
                                    + '; CURRENT TIMESTAMP = ' + new Date()
                                    + '; _P.sIdTabella = ' + _P.sIdTabella
                                    });

  _L.oNewRec = nlapiCreateRecord(_P.sIdTabella);

  // ---------------------------------
  // colonne base
  // ---------------------------------
  for (_L.sIdParam in _P.oMapParamsColumns)
  {
    if (typeof(_P.oMapParamsValues[_L.sIdParam]) == 'undefined')
    {
      // la colonna non deve essere utilizzata
    }
    else if (_P.oMapParamsValues[_L.sIdParam] === null && _P.oMapParamsValues[_L.sIdParam] !== '' && _P.oMapParamsValues[_L.sIdParam] !== 0)
    {
      // la colonna non deve essere utilizzata
    }
    else
    {
      // Determina se usare nlobjRecord.setFieldText(s) anziche' nlobjRecord.setFieldValue(s)
      _L.bIsTextValue = false;
      if (typeof(_P.oMapParamsTexts[_L.sIdParam]) != 'undefined')
      {
        _L.bIsTextValue = _P.oMapParamsTexts[_L.sIdParam];
      }

      if (clu.func.FW.array.isArray(_P.oMapParamsValues[_L.sIdParam]))
      {
        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                      sTitle: 'clu.func.FW.record.newRecord',
                                      sMsg: 'calling setFieldValues for MULTISELECT field id = ' + _P.oMapParamsColumns[_L.sIdParam] + ', value = ' + _P.oMapParamsValues[_L.sIdParam]});
        if (_L.bIsTextValue)
        {
          _L.oNewRec.setFieldTexts(_P.oMapParamsColumns[_L.sIdParam], _P.oMapParamsValues[_L.sIdParam]);
        }
        else
        {
          _L.oNewRec.setFieldValues(_P.oMapParamsColumns[_L.sIdParam], _P.oMapParamsValues[_L.sIdParam]);
        }
      }
      else
      {
        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                      sTitle: 'clu.func.FW.record.newRecord',
                                      sMsg: 'calling setFieldValue for other type field id = ' + _P.oMapParamsColumns[_L.sIdParam]});
        if (_L.bIsTextValue)
        {
          _L.oNewRec.setFieldText(_P.oMapParamsColumns[_L.sIdParam], _P.oMapParamsValues[_L.sIdParam]);
        }
        else
        {
          _L.oNewRec.setFieldValue(_P.oMapParamsColumns[_L.sIdParam], _P.oMapParamsValues[_L.sIdParam]);
        }
      }
    }
  }

  // ---------------------------------
  // colonne aggiuntive
  // ---------------------------------
  for (_L.iCount = 0; _L.iCount < _P.oaAdditionalValues.length; _L.iCount++)
  {
    if (clu.func.FW.array.isArray(_P.oaAdditionalValues[_L.iCount].oValue))
    {
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                    sTitle: 'clu.func.FW.record.newRecord',
                                    sMsg: 'calling setFieldValues for MULTISELECT field id = ' + _P.oaAdditionalValues[_L.iCount].sIdColumn + ', value = ' + _P.oaAdditionalValues[_L.iCount].oValue});
      _L.oNewRec.setFieldValues(_P.oaAdditionalValues[_L.iCount].sIdColumn, _P.oaAdditionalValues[_L.iCount].oValue);
    }
    else
    {
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                    sTitle: 'clu.func.FW.record.newRecord',
                                    sMsg: 'calling setFieldValue for other type field id = ' + _P.oaAdditionalValues[_L.iCount].sIdColumn});
      _L.oNewRec.setFieldValue(_P.oaAdditionalValues[_L.iCount].sIdColumn, _P.oaAdditionalValues[_L.iCount].oValue);
    }
  }

  // ---------------------------------
  // sublist
  // ---------------------------------
  for (_L.sIdSublist in _P.oMapSublists)
  {
    _L.oaLines = _P.oMapSublists[_L.sIdSublist];
    for (_L.iCount = 0; _L.iCount < _L.oaLines.length; _L.iCount++)
    {
      _L.oMapCurrentLineValues = _L.oaLines[_L.iCount].oMapValues;
      if (!_L.oMapCurrentLineValues)
      {
        // oMapValues e' obbligatorio
        clu.func.FW.common.throwExc('clu.func.FW.record.newRecord: oMapValues non specificata per sublist ' + _L.sIdSublist);
      }

      // proseguo con inserimento linea nella sublist
      for (_L.sIdColumn in _L.oMapCurrentLineValues)
      {
        _L.oNewRec.setLineItemValue(_L.sIdSublist,
                                    _L.sIdColumn,
                                    (_L.iCount+1),
                                    _L.oMapCurrentLineValues[_L.sIdColumn]);
      }
    }
  }

  _L.nIdRecord = nlapiSubmitRecord(_L.oNewRec, false, _P.bIgnoreMandatoryFields);

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: 'clu.func.FW.record.newRecord',
                                sMsg: 'End'
                                    + '; CURRENT TIMESTAMP = ' + new Date()
                                    + '; _P.sIdTabella = ' + _P.sIdTabella
                                    });

  return _L.nIdRecord;
}

// aggiorna il record con i parametri specificati
// restituisce l'id del record aggiornato
clu.func.FW.record.updateRecord = function(_P) {
  var _L = {
    sFunctionName: 'clu.func.FW.record.updateRecord',
    oaParDescr: [{id: 'sIdTabella'},
                 {id: 'nIdRecord'},
                 {id: 'oRecord', defVal: null}, // se e' specificato _P.oRecord, il valore di _P.nIdRecord non viene considerato
                 {id: 'oMapParamsColumns'},
                 {id: 'oMapParamsValues'},
                 {id: 'oMapParamsTexts', defVal: {}}, // hashtable che indica le colonne per le quali usare nlobjRecord.setFieldText(s) anziche' nlobjRecord.setFieldValue(s)
                                                      // - chiave = id colonna dichiarata in oMapParamsColumns
                                                      // - valore (boolean) = true indica di usare nlobjRecord.setFieldText(s);
                                                      //                      false o undefined indica di usare nlobjRecord.setFieldValue(s);
                 {id: 'oaAdditionalValues', defVal: []}, // array di Object ognuno dei quali composto da:
                                                         //       .sIdColumn (OBBLIGATORIO) = id colonna della tabella in cui inserrire il valore
                                                         //       .oValue (OBBLIGATORIO) = valore da inserire nella colonna
                 {id: 'oMapSublists', defVal: {}}, // hashtable che mette in relazione le sublist con i valori da aggiornare / inserire in esse, cosi' composta:
                                                   // - chiave = id sublist
                                                   // - valore = array di Object in cui ogni elemento individua una linea della sublist, ed e' composto da:
                                                   //            .oMapFilters = hashtable con i valori necessari a capire se la linea e' da inserire o da aggiornare, cosi' composta:
                                                   //                           - chiave = id della colonna da usare come filtro
                                                   //                           - valore = valore da confrontare come filtro
                                                   //                           NOTA: se oMapFilters e' vuota o non definita, oppure nessuna linea nella sublist rispetta i filtri indicati,
                                                   //                                 la linea viene inserita; se invece esiste una linea che abbia i valori associati alle
                                                   //                                 colonne specificate, tale linea viene aggiornata
                                                   //            .oMapValues = hashtable con i valori da inserire / aggiornare, in cui:
                                                   //                          - chiave = id della colonna nella sublist
                                                   //                          - valore = valore da inserire nella colonna
                 {id: 'oMapSublists_ThrowExc_OnUpdFilterNotFound', defVal: {}}, // hashtable (strettamente collegata al parametro _P.oMapSublists) che indica in quali sublist devono
                                                   // essere esclusivamente individuate linee da aggiornare, come da filtri specificati nel membro .oMapFilters degli oggetti
                                                   // nell'hashtable _P.oMapSublists. Se per una data sublist viene specificato il valore true nell'hashtable
                                                   // _P.oMapSublists_ThrowExc_OnUpdFilterNotFound, e durante la ricerca di una linea da aggiornare il membro .oMapFilters e'
                                                   // specificato (e la sublist non e' specificata a true in _P.oMapSublists_Override) ma non permette di individuare alcuna linea,
                                                   // allora la funzione lancia eccezione.
                                                   // _P.oMapSublists_ThrowExc_OnUpdFilterNotFound e' composta da:
                                                   // - chiave = id sublist
                                                   // - valore = valore boolean che, se vale true, specifica che nella sublist (chiave) devono essere esclusivamente individuate
                                                   //            linee da aggiornare
                 {id: 'oMapSublists_Override', defVal: {}}, // hashtable che individua le sublist da cancellare e reinserire completamente:
                                                            // - chiave = id sublist
                                                            // - valore = valore boolean che, se vale true, determina la cancellazione degli elementi della sublist
                                                            //            (chiave) prima del re-inserimento; per una data sublist, se non e' presente la relativa
                                                            //            chiave in _P.oMapSublists_Override (o se vale false), la funzione tenta di fare update in
                                                            //            base ai filtri specificati nel parametro _P.oMapSublists
                 {id: 'bIgnoreMandatoryFields', defVal: false}, // passata come parametro alla nlapiSubmitRecord
                 {id: 'bSubmitRecord_EvenIfWasSpecified', defVal: false}, // se vale true, il record _P.oRecord viene committato su DB se e' stato specificato.
                                                            // Se vale false, il record viene committato solo se e' stato caricato all'interno di questa funzione
                                                            // tramite una chiamata a nlapiLoadRecord(_P.sIdTabella, _P.nIdRecord)
                 {id: 'bDisapplyAndReApply', defVal: false},
                 {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG}
                ]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: function() {
                                  return 'begin'
                                       + '; _P.sIdTabella = ' + _P.sIdTabella
                                       + '; _P.nIdRecord = ' + _P.nIdRecord
                                       + '; _P.oRecord = ' + _P.oRecord
                                       + '; _P.oMapParamsColumns = ' + clu.func.FW.debug.dumpProps({oObj: _P.oMapParamsColumns})
                                       + '; _P.oMapParamsValues = ' + clu.func.FW.debug.dumpProps({oObj: _P.oMapParamsValues})
                                       + '; _P.oaAdditionalValues = ' + clu.func.FW.debug.dumpProps({oObj: _P.oaAdditionalValues})
                                       + '; _P.oMapSublists = ' + clu.func.FW.debug.dumpProps({oObj: _P.oMapSublists})
                                       + '; _P.oMapSublists_ThrowExc_OnUpdFilterNotFound = ' + clu.func.FW.debug.dumpProps({oObj: _P.oMapSublists_ThrowExc_OnUpdFilterNotFound})
                                       + '; _P.oMapSublists_Override = ' + clu.func.FW.debug.dumpProps({oObj: _P.oMapSublists_Override})
                                       + '; _P.bIgnoreMandatoryFields = ' + (_P.bIgnoreMandatoryFields?'true':'false')
                                       + '; _P.bSubmitRecord_EvenIfWasSpecified = ' + (_P.bSubmitRecord_EvenIfWasSpecified?'true':'false');
                                }});

  _L.oRecToUpdate = _P.oRecord;
  if (_L.oRecToUpdate == null)
  {
    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                  sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                  sTitle: _L.sFunctionName,
                                  sMsg: 'caricamento record da DB'});
    _L.oRecToUpdate = nlapiLoadRecord(_P.sIdTabella, _P.nIdRecord);
  }

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: 'typeof(_L.oRecToUpdate) = ' + typeof(_L.oRecToUpdate)});

  // ---------------------------------
  // colonne base
  // ---------------------------------
  for (_L.sIdParam in _P.oMapParamsColumns)
  {
    if (typeof(_P.oMapParamsValues[_L.sIdParam]) == 'undefined')
    {
      // il filtro non deve essere utilizzato
    }
    else if (_P.oMapParamsValues[_L.sIdParam] === null && _P.oMapParamsValues[_L.sIdParam] !== '' && _P.oMapParamsValues[_L.sIdParam] !== 0)
    {
      // il filtro non deve essere utilizzato
    }
    else
    {
      // Determina se usare nlobjRecord.setFieldText(s) anziche' nlobjRecord.setFieldValue(s)
      _L.bIsTextValue = false;
      if (typeof(_P.oMapParamsTexts[_L.sIdParam]) != 'undefined')
      {
        _L.bIsTextValue = _P.oMapParamsTexts[_L.sIdParam];
      }

      if (clu.func.FW.array.isArray(_P.oMapParamsValues[_L.sIdParam]))
      {
        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                      sTitle: _L.sFunctionName,
                                      sMsg: 'calling setFieldValues for MULTISELECT field id = ' + _P.oMapParamsColumns[_L.sIdParam] + ', value = ' + _P.oMapParamsValues[_L.sIdParam]});
        if (_L.bIsTextValue)
        {
          _L.oRecToUpdate.setFieldTexts(_P.oMapParamsColumns[_L.sIdParam], _P.oMapParamsValues[_L.sIdParam]);
        }
        else
        {
          _L.oRecToUpdate.setFieldValues(_P.oMapParamsColumns[_L.sIdParam], _P.oMapParamsValues[_L.sIdParam]);
        }
      }
      else
      {
        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                      sTitle: _L.sFunctionName,
                                      sMsg: 'calling setFieldValue for other type field id = ' + _P.oMapParamsColumns[_L.sIdParam]});
        if (_L.bIsTextValue)
        {
          _L.oRecToUpdate.setFieldText(_P.oMapParamsColumns[_L.sIdParam], _P.oMapParamsValues[_L.sIdParam]);
        }
        else
        {
          _L.oRecToUpdate.setFieldValue(_P.oMapParamsColumns[_L.sIdParam], _P.oMapParamsValues[_L.sIdParam]);
        }
      }
    }
  }

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: 'settati valori su colonne base da aggiornare'});

  // ---------------------------------
  // colonne aggiuntive
  // ---------------------------------
  for (_L.iCount = 0; _L.iCount < _P.oaAdditionalValues.length; _L.iCount++)
  {
    if (clu.func.FW.array.isArray(_P.oaAdditionalValues[_L.iCount].oValue))
    {
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                    sTitle: _L.sFunctionName,
                                    sMsg: 'calling setFieldValues for MULTISELECT field id = ' + _P.oaAdditionalValues[_L.iCount].sIdColumn} + ', value = ' + _P.oaAdditionalValues[_L.iCount].oValue);
      _L.oRecToUpdate.setFieldValues(_P.oaAdditionalValues[_L.iCount].sIdColumn, _P.oaAdditionalValues[_L.iCount].oValue);
    }
    else
    {
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                    sTitle: _L.sFunctionName,
                                    sMsg: 'calling setFieldValue for other type field id = ' + _P.oaAdditionalValues[_L.iCount].sIdColumn});
      _L.oRecToUpdate.setFieldValue(_P.oaAdditionalValues[_L.iCount].sIdColumn, _P.oaAdditionalValues[_L.iCount].oValue);
    }
  }

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: 'settati valori su colonne aggiuntive da aggiornare'});

  // ---------------------------------
  // sublist
  // ---------------------------------
  for (_L.sIdSublist in _P.oMapSublists)
  {
    _L.oaLines = _P.oMapSublists[_L.sIdSublist];

    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                  sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                  sTitle: _L.sFunctionName,
                                  sMsg: 'sublist upd/ins - processing sublist "' + _L.sIdSublist + '"'});
    // -----------------------------------------------------------------------------------------------
    // se _L.bOverrideSublist e' true, elimino prima tutti gli elementi dalla sublist
    // -----------------------------------------------------------------------------------------------
    _L.bOverrideSublist = false;
    if (typeof(_P.oMapSublists_Override[_L.sIdSublist]) != 'undefined')
    {
      _L.bOverrideSublist = _P.oMapSublists_Override[_L.sIdSublist];
    }
    if (_L.bOverrideSublist)
    {
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                    sTitle: _L.sFunctionName,
                                    sMsg: 'sublist upd/ins - sublist will be overridden'});
      _L.nNumItems = _L.oRecToUpdate.getLineItemCount(_L.sIdSublist);
      for (_L.iCount_Item = 1; _L.iCount_Item <= _L.nNumItems; _L.iCount_Item++)
      {
        _L.oRecToUpdate.removeLineItem(_L.sIdSublist, 1);
      }
    }

    // -----------------------------------------------------------------------------------------------
    // scorro le linee da aggiornare / inserire
    // -----------------------------------------------------------------------------------------------
    for (_L.iCount_NewLines = 0; _L.iCount_NewLines < _L.oaLines.length; _L.iCount_NewLines++)
    {
      _L.oMapCurrentLineFilters = _L.oaLines[_L.iCount_NewLines].oMapFilters;
      if (!_L.oMapCurrentLineFilters)
      {
        // oMapFilters e' facoltativo
        _L.oMapCurrentLineFilters = [];
      }
      _L.oMapCurrentLineValues = _L.oaLines[_L.iCount_NewLines].oMapValues;
      if (!_L.oMapCurrentLineValues)
      {
        // oMapValues e' obbligatorio
        clu.func.FW.common.throwExc(_L.sFunctionName + ': oMapValues was not specified for sublist "' + _L.sIdSublist + '"');
      }

      _L.nLineItemCount = _L.oRecToUpdate.getLineItemCount(_L.sIdSublist);

      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                    sTitle: _L.sFunctionName,
                                    sMsg: function() {
                                      return 'sublist upd/ins - line #' + _L.iCount_NewLines
                                           + '; _L.oMapCurrentLineFilters = ' + JSON.stringify(_L.oMapCurrentLineFilters)
                                           + '; _L.oMapCurrentLineValues = ' + JSON.stringify(_L.oMapCurrentLineValues)
                                           + '; _L.nLineItemCount = ' + _L.nLineItemCount;
                                    }});

      // -----------------------------------------------------------------------------------------------
      // inizializzo l'indice su cui andro' ad aggiungere la riga, come se fosse una nuova linea;
      // in seguito, se necessario, scorro tutte le linee presenti nella sublist per verificare
      // se esiste una linea da aggiornare; se la trovo, aggiorno _L.nIndexLineToUpdOrIns all'indice della
      // linea da aggiornare
      // -----------------------------------------------------------------------------------------------
      _L.nIndexLineToUpdOrIns = _L.nLineItemCount + 1;
      if (clu.func.FW.array.keyCount({oMap: _L.oMapCurrentLineFilters}) > 0
          && !_L.bOverrideSublist)
      {
        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                      sTitle: _L.sFunctionName,
                                      sMsg: function() {
                                        return 'sublist upd/ins - line #' + _L.iCount_NewLines
                                             + '; looking for line to update';
                                      }});
        // -----------------------------------------------------------------------------------------------
        // se sono stati specificati filtri per la linea corrente, scorro tutte le linee
        // attuali della sublist e verifico se esiste la linea da aggiornare
        // -----------------------------------------------------------------------------------------------
        _L.bCurrentLineIsToUpdate = false;
        for (_L.iCount_OldLines = 1; _L.iCount_OldLines <= _L.nLineItemCount; _L.iCount_OldLines++)
        {
          _L.bCurrentLineIsToUpdate = true;

          for (_L.sIdFilterColumn_CurrentLine in _L.oMapCurrentLineFilters)
          {
            _L.oFilterValue_CurrentLine = _L.oMapCurrentLineFilters[_L.sIdFilterColumn_CurrentLine];
            _L.oActualValue_CurrentLine = _L.oRecToUpdate.getLineItemValue(_L.sIdSublist,
                                                                           _L.sIdFilterColumn_CurrentLine,
                                                                           _L.iCount_OldLines);
            if (_L.oActualValue_CurrentLine != _L.oFilterValue_CurrentLine)
            {
              // -----------------------------------------------------------------------------------------------
              // se il filtro sulla colonna corrente non e' rispettato, esco dal loop sui
              // filtri, indicando che la linea corrente non e' da aggiornare
              // -----------------------------------------------------------------------------------------------
              _L.bCurrentLineIsToUpdate = false;
              break;
            }
          }

          if (_L.bCurrentLineIsToUpdate)
          {
            // -----------------------------------------------------------------------------------------------
            // se la linea corrente e' da aggiornare, esco dal loop sull'attuale sublist
            // del record, dopo aver memorizzato l'indice della linea da aggiornare
            // -----------------------------------------------------------------------------------------------
            _L.nIndexLineToUpdOrIns = _L.iCount_OldLines;
            break;
          }
        }

        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                      sTitle: _L.sFunctionName,
                                      sMsg: function() {
                                        return 'sublist upd/ins - line #' + _L.iCount_NewLines
                                             + '; finished looking for line to update'
                                             + '; _L.nIndexLineToUpdOrIns = ' + _L.nIndexLineToUpdOrIns;
                                      }});

        // -----------------------------------------------------------------------------------------------
        // se non ho trovato la linea da aggiornare ma per la sublist corrente e' richiesto l'update e
        // non l'inserimento, lancio eccezione
        // -----------------------------------------------------------------------------------------------
        if (!_L.bCurrentLineIsToUpdate
            && _P.oMapSublists_ThrowExc_OnUpdFilterNotFound[_L.sIdSublist])
        {
          _L.sExcMessage = _L.sFunctionName + ': no line to update was found in record "' + _L.oRecToUpdate.getRecordType() + '", ID = ' + _L.oRecToUpdate.getId() + ', sublist "' + _L.sIdSublist + '"'
                        + '. Filters used to extract line: ' + JSON.stringify(_L.oMapCurrentLineFilters);
          clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                        sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                        sTitle: _L.sFunctionName,
                                        sMsg: function() {
                                          return 'sublist upd/ins - line #' + _L.iCount_NewLines
                                               + '; throwing exception: ' + _L.sExcMessage;
                                        }});
          clu.func.FW.common.throwExc(_L.sExcMessage);
        }
      }

      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                    sTitle: _L.sFunctionName,
                                    sMsg: function() {
                                      return 'sublist upd/ins - line #' + _L.iCount_NewLines
                                           + '; going to update / insert line'
                                           + '; _L.nLineItemCount = ' + _L.nLineItemCount
                                           + '; _L.nIndexLineToUpdOrIns = ' + _L.nIndexLineToUpdOrIns;
                                    }});
      // -----------------------------------------------------------------------------------------------
      // inserisco / aggiorno la linea corrente
      // -----------------------------------------------------------------------------------------------
      for (_L.sIdColumn in _L.oMapCurrentLineValues)
      {
        _L.oRecToUpdate.setLineItemValue(_L.sIdSublist,
                                         _L.sIdColumn,
                                         _L.nIndexLineToUpdOrIns,
                                         _L.oMapCurrentLineValues[_L.sIdColumn]);
      }
    }
  }


  if (_P.bDisapplyAndReApply){
    nlapiLogExecution('DEBUG','DELETE ME DefectRelTransactions','Going to de apply and reapply T options');
    var ApplyLineItemsCount = _L.oRecToUpdate.getLineItemCount('apply')

    for (var jj=1; jj <= ApplyLineItemsCount; jj++){

      var currApplyValue = _L.oRecToUpdate.getLineItemValue('apply','apply',jj);

      nlapiLogExecution('DEBUG','DELETE ME DefectRelTransactions','currApplyValue: ' + currApplyValue);

      if (currApplyValue == 'T'){
        nlapiLogExecution('DEBUG','DELETE ME DefectRelTransactions','Disapplying line: ' + jj);
        _L.oRecToUpdate.setLineItemValue('apply',
          'apply',
          jj,
          'F');

        nlapiLogExecution('DEBUG','DELETE ME DefectRelTransactions','Reapplying line: ' + jj);

        _L.oRecToUpdate.setLineItemValue('apply',
          'apply',
          jj,
          'T');
      }


    }
  }

  // -----------------------------------------------------------------------------------------------
  // se da parametro mi e' stato passato l'oggetto record gia' caricato, e
  // _P.bSubmitRecord_EvenIfWasSpecified vale false, NON eseguo submit
  // -----------------------------------------------------------------------------------------------
  _L.nIdRecord = _P.nIdRecord;
  if (_P.oRecord == null
      || _P.bSubmitRecord_EvenIfWasSpecified)
  {
    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                  sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                  sTitle: _L.sFunctionName,
                                  sMsg: 'Eseguo la nlapiSubmitRecord'});

    _L.nIdRecord = nlapiSubmitRecord(_L.oRecToUpdate, false, _P.bIgnoreMandatoryFields);
  }

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: 'end'
                                    + '; _L.nIdRecord = ' + _L.nIdRecord});

  return _L.nIdRecord;
}

// dato un oggetto nlobjSearchResultset, lo converte in un'hastable in cui ogni
// elemento e' composto da:
// - chiave = id record
// - valore = nlobjSearchResult corrispondente alla chiave
clu.func.FW.record.searchResultSetToMap = function(_P)
{
  var _L = {};
  _L.oaParDescr = [{id: 'oaSearchResultSet'}];
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.oMapReturnValue = {};
  if (_P.oaSearchResultSet != null)
  {
    for (_L.iCount = 0; _L.iCount < _P.oaSearchResultSet.length; _L.iCount++)
    {
      _L.nIdRecord = clu.func.FW.number.safeParseInt(_P.oaSearchResultSet[_L.iCount].getId());
      if (typeof(_L.oMapReturnValue[_L.nIdRecord]) != 'undefined')
      {
        clu.func.FW.common.throwExc(clu.func.FW.common.getLbl({sLbl: 'clu.func.FW.record.searchResultSetToMap - Id record "__X__" gia\' esistente nella hashtable.',
                                                               sReplace_X: _L.nIdRecord}));
      }
      _L.oMapReturnValue[_L.nIdRecord] = _P.oaSearchResultSet[_L.iCount];
    }
  }

  return _L.oMapReturnValue;
}

// Dato un nlobjSearchResult, lo trasforma in un array associativo.
// Questa funzione e' stata creata per poter serializzare i risultati delle ricerche effettuare con la nlapiSearchRecord
// Parametri di ingresso:
//   .oSearchResult: record da convetire restituito da nlapiSearchRecord
// Restituisce:
//   .oaRetFields[key] = value: array associativo che contiene l'oggetto nlobjSearchResult convertito. Ogni elemento dell'array contiene i dati di un campo dell'oggetto nlobjSearchResult
//     key: nome del campo
//     value: contiene i dati del campo con la seguente struttura:
//       .sId: nome del campo
//       .sValue: valore del campo (nlapiSearchRecord.getValue())
//       .sText: text del campo (nlapiSearchRecord.getText())
clu.func.FW.record.searchResultToMap = function(_P)
{
  var _L = {};
  _L.oaParDescr = [{id: 'oSearchResult'}];
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.oMapRetFields = {};

  _L.oaSearchColumns = _P.oSearchResult.getAllColumns();
  for (_L.iCount = 0; _L.iCount < _L.oaSearchColumns.length; _L.iCount++)
  {
    _L.oColumn = _L.oaSearchColumns[_L.iCount];
    _L.sFieldName = _L.oColumn.getName();
    _L.oMapRetFields[_L.sFieldName] = {sId: _L.sFieldName,
                                       sValue: _P.oSearchResult.getValue(_L.oColumn),
                                       sText: _P.oSearchResult.getText(_L.oColumn)};
  }
  if (typeof(_L.oMapRetFields['internalid']) == 'undefined')
  {
    _L.oMapRetFields['internalid'] = {sId: 'internalid',
                                      sValue: _P.oSearchResult.getId(),
                                      sText: null};
  }

  return _L.oMapRetFields;
}

// dato un oggetto nlobjSearchResultset, lo converte in un array in cui ogni
// elemento e' un nlobjSearchResult convertito in hastable tramite la searchResultToMap
clu.func.FW.record.searchResultsetToArrayOfMaps = function(_P)
{
  var _L = {};
  _L.oaParDescr = [{id: 'oaSearchResultSet'}];
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.oRetArray = [];
  if (_P.oaSearchResultSet != null)
  {
    for (_L.iCount = 0; _L.iCount < _P.oaSearchResultSet.length; _L.iCount++)
    {
      _L.oRetArray.push(clu.func.FW.record.searchResultToMap({oSearchResult: _P.oaSearchResultSet[_L.iCount]}));
    }
  }

  return _L.oRetArray;
}

// dato un oggetto nlobjSearchResultset, lo converte in un'hastable in cui ogni
// elemento e' composto da:
// - chiave = id record
// - valore = nlobjSearchResult corrispondente alla chiave, convertito in hastable tramite la searchResultToMap
clu.func.FW.record.searchResultsetToMapOfMaps = function(_P)
{
  var _L = {};
  _L.oaParDescr = [{id: 'oaSearchResultSet'},
                   {id: 'bThrowExcIfFindDuplicates', defVal: true} // lancia eccezione se trova 2 volte lo stesso ID record estratto
                  ];
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.oRetMap = {};
  if (_P.oaSearchResultSet != null)
  {
    for (_L.iCount = 0; _L.iCount < _P.oaSearchResultSet.length; _L.iCount++)
    {
      _L.nIdRecord = clu.func.FW.number.safeParseInt(_P.oaSearchResultSet[_L.iCount].getId());
      if (typeof(_L.oRetMap[_L.nIdRecord]) != 'undefined')
      {
        if (_P.bThrowExcIfFindDuplicates)
        {
          clu.func.FW.common.throwExc('clu.func.FW.record.searchResultsetToMapOfMaps - Id record ' + _L.nIdRecord + ' gia\' esistente nella hashtable.');
        }
      }
      _L.oRetMap[_L.nIdRecord] = clu.func.FW.record.searchResultToMap({oSearchResult: _P.oaSearchResultSet[_L.iCount]});
    }
  }

  return _L.oRetMap;
}

// Dato un nlobjRecord, lo trasforma in un array associativo.
// Questa funzione e' stata creata per poter serializzare i risultati
// di un oggetto nlobjRecord (caricato ad esempio con nlapiLoadRecord).
// Parametri di ingresso:
//   .oRecord: record da convetire
// Restituisce:
//   .oaRetFields[key] = value: array associativo che contiene l'oggetto nlobjRecord convertito. Ogni elemento dell'array contiene i dati di un campo dell'oggetto nlobjRecord
//     key: nome del campo
//     value: contiene i dati del campo con la seguente struttura:
//       .sId: nome del campo
//       .sValue: valore del campo (nlobjRecord.getFieldValue())
//       .sText: text del campo (nlobjRecord.getFieldText())
clu.func.FW.record.recordToMap = function(_P)
{
  var _L = {};
  _L.oaParDescr = [{id: 'oRecord'}];
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.oaRetFields = [];

  _L.saIdFields = _P.oRecord.getAllFields();
  for (_L.iCount = 0; _L.iCount < _L.saIdFields.length; _L.iCount++)
  {
    _L.oaRetFields[_L.saIdFields[_L.iCount]] = {sId: _L.saIdFields[_L.iCount],
                                                sValue: _P.oRecord.getFieldValue(_L.saIdFields[_L.iCount]),
                                                sText: _P.oRecord.getFieldText(_L.saIdFields[_L.iCount])};
  }
  _L.oaRetFields['internalid'] = {sId: 'internalid',
                                  sValue: _P.oRecord.getId(),
                                  sText: null};

  return _L.oaRetFields;
}

// --------------------------------------------------------------------------
// verifica le differenze tra due record appartenenti alla stessa tabella,
// restituisce un array contenente gli id dei campi differenti
// --------------------------------------------------------------------------
clu.func.FW.record.getDifferentFields = function(_P)
{
  var _L = {};
  _L.oaParDescr = [{id: 'oRecord1'}, // oggetto nlobjRecord
                   {id: 'oRecord2'} // oggetto nlobjRecord
                  ];
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.saIdAllFields = _P.oRecord1.getAllFields();
  _L.saIdDifferentFields = [];
  for (_L.iCount = 0; _L.iCount < _L.saIdAllFields.length; _L.iCount++)
  {
    _L.oValue1 = _P.oRecord1.getFieldValue(_L.saIdAllFields[_L.iCount]);
    _L.oValue2 = _P.oRecord2.getFieldValue(_L.saIdAllFields[_L.iCount]);
    if (_L.oValue1 != _L.oValue2)
    {
      _L.saIdDifferentFields.push(_L.saIdAllFields[_L.iCount]);
    }
  }

  return _L.saIdDifferentFields;
}


// --------------------------------------------------------------------------
// Estrae l'oggetto nlobjSearchColumn di un resultset usando la label come
// identificativo.
// La funzione restituisce:
//   - null: se il resultset e' vuoto
//   - nlobjSearchColumn: se viene trovata la colonna
//   - exception: se il resultset non e' vuoto e la colonna non e' stata trovata
// --------------------------------------------------------------------------
clu.func.FW.record.getColumnFromLabel = function(_P)
{
  var _L = {};
  _L.oaParDescr = [{id: 'oaResultSet'}, // resultset restituito dalla funzione clu.func.FW.record.getRawRecords
                   {id: 'sColumnLabel'} // label della colonna da cercare
                  ];
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.oRet = null;

  if (_P.oaResultSet != null)
  {
    if (_P.oaResultSet.length > 0)
    {
      _L.oaCols = _P.oaResultSet[0].getAllColumns();
      for (_L.iCount = 0; _L.iCount < _L.oaCols.length; _L.iCount++)
      {
        if (_L.oaCols[_L.iCount].getLabel() == _P.sColumnLabel)
        {
          _L.oRet = _L.oaCols[_L.iCount];
          break;
        }
      }

      if (_L.oRet == null)
      {
        clu.func.FW.common.throwExc(clu.func.FW.common.getLbl({sLbl: 'Column "__X__" not found in recordset.',
                                                               sReplace_X: _P.sColumnLabel}));
      }
    }
  }

  return _L.oRet;
}

// --------------------------------------------------------------------------
// in contesto BeforeLoad, estrae il valore di un campo del record corrente
// dopo l'eventuale aggiornamento dello stesso, secondo la seguente logica:
// - se l'operazione e' uguale a DELETE, allora viene restituito NULL
// - se l'operazione e' uguale a EDIT o XEDIT, allora
//      - se il campo e' stato postato (e' presente tra i campi dell'oggetto
//        restituito dalla nlapiGetNewRecord()), allora il valore viene letto
//        dal nuovo record
//      - se il campo NON e' stato postato (NON e' presente tra i campi
//        dell'oggetto restituito dalla nlapiGetNewRecord()), allora il
//        valore viene letto dal vecchio record
// - se l'operazione e' uguale a CREATE o COPY, allora il valore viene letto
//   dal nuovo record (nlapiGetNewRecord())
// - negli altri casi il valore viene letto dal vecchio record (nlapiLoadRecord())
// --------------------------------------------------------------------------
clu.func.FW.record.beforeLoad_getNewFieldValue = function(_P)
{
  var _L = {};
  _L.oaParDescr = [{id: 'sOperation'}, // tipo di operazione (create, edit, ...)
                   {id: 'sFieldId'} // id campo di cui estrarre il valore
                  ];
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.oReturnValue = null;
  if (_P.sOperation == clu.cnst.pageOp.del)
  {
    _L.oReturnValue = null;
  }
  else if (_P.sOperation == clu.cnst.pageOp.edit
        || _P.sOperation == clu.cnst.pageOp.directListEdit)
  {
    _L.oNewRecord = nlapiGetNewRecord();
    _L.saId_PostedFields = _L.oNewRecord.getAllFields();
    if (_L.saId_PostedFields.indexOf(_P.sFieldId) >= 0)
    {
      _L.oReturnValue = _L.oNewRecord.getFieldValue(_P.sFieldId);
    }
    else
    {
      _L.oOldRecord = nlapiGetOldRecord();
      _L.oReturnValue = _L.oOldRecord.getFieldValue(_P.sFieldId);
    }
  }
  else if (_P.sOperation == clu.cnst.pageOp.create
        || _P.sOperation == clu.cnst.pageOp.copy)
  {
    _L.oNewRecord = nlapiGetNewRecord();
    _L.oReturnValue = _L.oNewRecord.getFieldValue(_P.sFieldId);
  }
  else
  {
    _L.oOldRecord = nlapiLoadRecord(nlapiGetRecordType(), nlapiGetRecordId());
    _L.oReturnValue = _L.oOldRecord.getFieldValue(_P.sFieldId);
  }

  return _L.oReturnValue;
}

/************************************************************
 * @param _P{oParentRecord, sParentRecordFieldID, oaSublistData}
 *          -oParentRecord: Record which has the sublist
 *          -sParentRecordFieldID: Internal ID of the parent field for the CustomChildRecordSublist that appear as children on Parent records
 *          -oaSublistData: Array of objects:   -sItemName: Name of the Item
 *                                              -aItemValues: Array of objects: -sSublistItemFieldID: Internal ID of sublist field value
 *                                                                              -oSublistItemFieldValue: field value
 * @type {{oParentRecord: nlobjRecord, sParentRecordFieldID: string, sVerboseDebug_UIDCaller: string,oaSublistData: *[] }}
 * @returns {string|ID_Record}
 * @constructor
 * @note: A custom child record sublist is unique only because it is not identified by a standard sublist internal ID,
 * nor does it contain a standard set of field IDs.
 * The first line number (linenum) for all sublists is 1, not 0.
 * @Important: Be aware that you cannot execute validate line functions on custom child record sublists.
 * Validate line functions are executed when a client event occurs prior to a line being added to a sublist.
 */
clu.func.FW.record.AddChildRecord = function(_P) {
  var _L = {
    oaParDescr : [{id: 'oParentRecord'},
                  {id: 'sParentRecordFieldID'},
                  {id: 'sVerboseDebug_UIDCaller'},
                  {id: 'oaSublistData'}],
    sFunctionName : 'clu.func.FW.record.AddChildRecord'};

  //Check if the function received all right parameters
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  if(_P.sParentRecordFieldID === ''){
    clu.func.FW.common.throwExc(clu.func.FW.common.getLbl('clu.func.FW.record.AddChildRecord: sParentRecordFieldID is empty')
      + '\nPARAMS DESC: ' + clu.func.FW.debug.dumpProps({oObj: _P}));
  }

  //The internal ID for a custom child record sublist is recmach + field_id_for_the_parent_field (for example: recmachcustrecord112).
  _L.parentFiledID = 'recmach'+ _P.sParentRecordFieldID;

  for (_L.iCount = 0; _L.iCount < _P.oaSublistData.length; _L.iCount++) {
    _P.oParentRecord.selectNewLineItem(_L.parentFiledID);
    _P.oParentRecord.setCurrentLineItemValue(_L.parentFiledID, 'name', _P.oaSublistData[_L.iCount].sItemName);
    if(_P.oaSublistData[_L.iCount].aItemValues.length === 0){
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
        sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
        sTitle: _L.sFunctionName,
        sMsg: 'There is not field values'});
    }
    for (_L.iFieldsCount = 0 ; _L.iFieldsCount < _P.oaSublistData[_L.iCount].aItemValues.length;_L.iFieldsCount++){
      _P.oParentRecord.setCurrentLineItemValue(_L.parentFiledID, _P.oaSublistData[_L.iCount].aItemValues[_L.iFieldsCount].sSublistItemFieldID, _P.oaSublistData[_L.iCount].aItemValues[_L.iFieldsCount].oSublistItemFieldValue);

      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
        sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
        sTitle: _L.sFunctionName,
        sMsg: 'parentFiledID: ' + _L.parentFiledID +', Line data (Name):' + _P.oaSublistData[_L.iCount].sItemName + ' ItemFieldID:' + _P.oaSublistData[_L.iCount].aItemValues[_L.iFieldsCount].sSublistItemFieldID +', FieldValue: '+ _P.oaSublistData[_L.iCount].aItemValues[_L.iFieldsCount].oSublistItemFieldValue});
    }
    _P.oParentRecord.commitLineItem(_L.parentFiledID);

    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
      sTitle: _L.sFunctionName,
      sMsg: 'Record Child Num: ' + _L.iCount +' Commited'});
  }
  _L.nIdRecord = nlapiSubmitRecord(_P.oParentRecord,true);

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
    sTitle: _L.sFunctionName,
    sMsg: 'Record Submited'});

  return _L.nIdRecord;
}

/***
 * This function remove all records from the sublist
 * @param _P{oParentRecord, sParentRecordFieldID}
 * @constructor
 * @return ID of the updated record. If it isn't any sublist line to remove return 0
 */
clu.func.FW.record.RemoveAllChildrenRecords = function(_P) {
  var _L = {
    oaParDescr : [{id: 'oParentRecord'},
                  {id: 'sParentRecordFieldID'}],
    sFunctionName : 'clu.func.FW.record.RemoveAllChildrenRecords'};

  _L.nIdRecord = 0;

  //Check if the function received all right parameters
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  if(_P.sParentRecordFieldID === ''){
    clu.func.FW.common.throwExc(clu.func.FW.common.getLbl('clu.func.FW.record.RemoveAllChildrenRecords: sParentRecordFieldID is empty')
      + '\nPARAMS DESC: ' + clu.func.FW.debug.dumpProps({oObj: _P}));
  }

  //The internal ID for a custom child record sublist is recmach + field_id_for_the_parent_field (for example: recmachcustrecord112).
  _L.parentFiledID = 'recmach'+ _P.sParentRecordFieldID;

  _L.nLineItemCount = _P.oParentRecord.getLineItemCount(_L.parentFiledID);

  if(_L.nLineItemCount > 0) {
    for (_L.iCount = _L.nLineItemCount; _L.iCount > 0; _L.iCount--) {
      _P.oParentRecord.removeLineItem(_L.parentFiledID, _L.iCount);
    }
    _L.nIdRecord = nlapiSubmitRecord(_P.oParentRecord);
  }

  return _L.nIdRecord;
}



// ------------------------
// DEFINIZIONE TABELLA
// ------------------------
clu.tab.FW.Config = new Object();
clu.tab.FW.Config.id = 'customrecord_clu_fw6';

// ------------------------
// CAMPI TABELLA
// ------------------------
clu.tab.FW.Config.fields = new Object();
clu.tab.FW.Config.fields.id = new Object();
clu.tab.FW.Config.fields.id.id = 'internalid';
clu.tab.FW.Config.fields.name = new Object();
clu.tab.FW.Config.fields.name.id = 'name';
clu.tab.FW.Config.fields.Inactive = new Object();
clu.tab.FW.Config.fields.Inactive.id = 'isinactive';
clu.tab.FW.Config.fields.UID = new Object();
clu.tab.FW.Config.fields.UID.id = 'custrecord_clu_fw6_1';
clu.tab.FW.Config.fields.FieldsDescriptor = new Object();
clu.tab.FW.Config.fields.FieldsDescriptor.id = 'custrecord_clu_fw8';
clu.tab.FW.Config.fields.FieldsValues = new Object();
clu.tab.FW.Config.fields.FieldsValues.id = 'custrecord_clu_fw9';
clu.tab.FW.Config.fields.SerializerEngine = new Object();
clu.tab.FW.Config.fields.SerializerEngine.id = 'custrecord_clu_fw6_2';


// ------------------------
// FUNZIONI PER ACCESSO AI DATI
// ------------------------
clu.tab.FW.Config.proxy = new Object();

// estrae tutti i record con i parametri specificati
clu.tab.FW.Config.proxy.getRecord = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'saIdColonneEstrazione', defVal: clu.func.FW.common.getAllColsIdFromTabStruct({oTabStruct: clu.tab.FW.Config.fields})},
                            {id: 'nIdRecord', defVal: null},
                            {id: 'sUID', defVal: null});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  return clu.func.FW.record.getRawRecords({sIdTabella: clu.tab.FW.Config.id,
                                           oMapFiltersColumns: {nIdRecord: clu.tab.FW.Config.fields.id.id,
                                                                sUID: clu.tab.FW.Config.fields.UID.id},
                                           oMapFiltersValues: _P,
                                           saIdColonneEstrazione: _P.saIdColonneEstrazione});
}


clu.func.FW.config = {};

// variabili interne alla libreria
clu.func.FW.config.vars = {};
// hashtable in cui vengono memorizzate le configurazioni estratte dal custom record "FW Config"
clu.func.FW.config.vars.oMapConfig = {};

// ============================================================================================
// FUNZIONI GENERICHE PER LA GESTIONE DEI RECORD SULLA TABELLA "[FW] Config"
// ============================================================================================

// --------------------------------------------------------------------------------
// richiama la clu.func.FW.config.getConfigValuesMap_FromSerializedValues, dopo aver
// caricato i parametri necessari dal record Config specificato
// --------------------------------------------------------------------------------
clu.func.FW.config.getConfigValuesMap_FromIdRec = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'nIdRecConfig'});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.oaRstConfig = clu.tab.FW.Config.proxy.getRecord({saIdColonneEstrazione: [clu.tab.FW.Config.fields.FieldsDescriptor.id,
                                                                              clu.tab.FW.Config.fields.FieldsValues.id,
                                                                              clu.tab.FW.Config.fields.SerializerEngine.id],
                                                      nIdRecord: _P.nIdRecConfig});
  
  if (_L.oaRstConfig.length != 1)
  {
    nlapiLogExecution('ERROR', 'errore configurazione [FW] Config', 'sono stati estratti "' + _L.oaRstConfig.length + '" record di parametrazione con internalid="' + _P.nIdRecConfig + '"');
    clu.func.FW.common.throwExc(clu.func.FW.common.getLbl('I parametri di configurazione dell\'ambiente non sono impostati correttamente. Contattare l\'amministratore di sistema.'));
  }
  
  return clu.func.FW.config.getConfigValuesMap_FromSerializedValues({sFieldsDescriptor_Serialized: _L.oaRstConfig[0].getValue(clu.tab.FW.Config.fields.FieldsDescriptor.id),
                                                                     sFieldsValues_Serialized: _L.oaRstConfig[0].getValue(clu.tab.FW.Config.fields.FieldsValues.id),
                                                                     sSerializerEngine: _L.oaRstConfig[0].getValue(clu.tab.FW.Config.fields.SerializerEngine.id)});
}

// --------------------------------------------------------------------------------
// restituisce un'hashtable contenente l'associazione parametri / valori estratti
// dal record "[FW] Config" specificato;
// se per un parametro non e' disponibile il valore, lo carica dal defaultValue
// --------------------------------------------------------------------------------
clu.func.FW.config.getConfigValuesMap_FromSerializedValues = function(_P) {
  var _L = {
    sFunctionName: 'clu.func.FW.config.getConfigValuesMap_FromSerializedValues',
    oaParDescr: [{id: 'sFieldsDescriptor_Serialized'},
                 {id: 'sFieldsValues_Serialized'},
                 {id: 'sSerializerEngine', defVal: ''}
                ]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.oaDescriptor = clu.func.FW.serializerengine.stringToObject({sString: _P.sFieldsDescriptor_Serialized, sSerializerEngine: _P.sSerializerEngine});
  _L.oMapValues = clu.func.FW.serializerengine.stringToObject({sString: _P.sFieldsValues_Serialized, sSerializerEngine: _P.sSerializerEngine});
  
  _L.oMapFinalValues = {};
  for (_L.iCount_Descriptor = 0; _L.iCount_Descriptor < _L.oaDescriptor.length; _L.iCount_Descriptor++)
  {
    if (_L.oaDescriptor[_L.iCount_Descriptor].type == '_fieldgroup'
        || _L.oaDescriptor[_L.iCount_Descriptor].type == '_tab')
    {
      // scarto oggetti che non rappresentano un campo UI
      continue;
    }

    _L.sParamId = _L.oaDescriptor[_L.iCount_Descriptor].id;
    _L.sParamValue = _L.oaDescriptor[_L.iCount_Descriptor].defaultValue;
    if (typeof _L.oMapValues[_L.sParamId] != 'undefined')
    {
      _L.sParamValue = _L.oMapValues[_L.sParamId].value;
    }
    
    _L.oMapFinalValues[_L.sParamId] = _L.sParamValue;
  }
  
  return _L.oMapFinalValues;
}

// --------------------------------------------------------------------------------
// restituisce un'hashtable contenente l'associazione parametri / valori estratti
// dal record "[FW] Config" con UID specificato;
// --------------------------------------------------------------------------------
clu.func.FW.config.getConfigValuesMap_FromUID = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sUID'},
                            {id: 'bThrowExc_IfUIDNotFound', defVal: true},
                            {id: 'oCallback_VerboseDebug', defVal: function(){}} // funzione di callback per il verbose debug;
                                                                                 // i parametri che vengono passati alla funzione specificata sono:
                                                                                 // - sTitle: il titolo del messaggio di debug
                                                                                 // - sMsg: il messaggio di debug
  );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _P.oCallback_VerboseDebug({sTitle: 'FW.config.getConfigByUID',
                             sMsg: 'begin'});

  _P.oCallback_VerboseDebug({sTitle: 'FW.config.getConfigByUID',
                             sMsg: 'caricamento configurazione con UID="' + _P.sUID + '"'});
                             
  if (typeof(clu.func.FW.config.vars.oMapConfig[_P.sUID]) != 'undefined')
  {
    _P.oCallback_VerboseDebug({sTitle: 'FW.config.getConfigByUID',
                               sMsg: 'record gia\' estratto'});
    return clu.func.FW.config.vars.oMapConfig[_P.sUID];
  }
  
  clu.func.FW.config.vars.oMapConfig[_P.sUID] = null;
  
  _P.oCallback_VerboseDebug({sTitle: 'FW.config.getConfigByUID',
                             sMsg: 'eseguo ricerca record configurazione con UID="' + _P.sUID + '"'});

  _L.oaRstConfig = clu.tab.FW.Config.proxy.getRecord({sUID: _P.sUID});
  
  if (_L.oaRstConfig.length > 1)
  {
    nlapiLogExecution('ERROR', 'errore configurazione [FW] Config', 'sono stati estratti ' + _L.oaRstConfig.length + ' record di parametrazione con UID="' + _P.sUID + '"');
    clu.func.FW.common.throwExc(clu.func.FW.common.getLbl('I parametri di configurazione dell\'ambiente non sono impostati correttamente. Contattare l\'amministratore di sistema.'));
  }
  
  if ((_P.bThrowExc_IfUIDNotFound == true)
   && (_L.oaRstConfig.length == 0))
  {
    nlapiLogExecution('ERROR', 'errore configurazione [FW] Config', 'record di parametrazione con UID="' + _P.sUID + '" non trovato');
    clu.func.FW.common.throwExc(clu.func.FW.common.getLbl('I parametri di configurazione dell\'ambiente non sono impostati correttamente. Contattare l\'amministratore di sistema.'));
  }
  
  if (_L.oaRstConfig.length == 1)
  {
    _P.oCallback_VerboseDebug({sTitle: 'FW.config.getConfigByUID',
                               sMsg: 'normalizzo record configurazione'});

    clu.func.FW.config.vars.oMapConfig[_P.sUID] =
            clu.func.FW.config.getConfigValuesMap_FromSerializedValues({sFieldsDescriptor_Serialized: _L.oaRstConfig[0].getValue(clu.tab.FW.Config.fields.FieldsDescriptor.id),
                                                                        sFieldsValues_Serialized: _L.oaRstConfig[0].getValue(clu.tab.FW.Config.fields.FieldsValues.id),
                                                                        sSerializerEngine: _L.oaRstConfig[0].getValue(clu.tab.FW.Config.fields.SerializerEngine.id)});
  }
  
  _P.oCallback_VerboseDebug({sTitle: 'FW.config.getConfigByUID',
                             sMsg: 'end'});

  return clu.func.FW.config.vars.oMapConfig[_P.sUID];
}

// --------------------------------------------------------------------------------
// verifica lo stato di un record FW Config:
// - verifica se esiste
// - verifica se il field descriptor e' aggiornato
// - verifica se i parametri obbligatori sono valorizzati
// restituisce un array di stringhe che rappresentano gli errori riscontrati
// --------------------------------------------------------------------------------
clu.func.FW.config.checkConfigRecord = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sUID'}, // UID del record
                            {id: 'oCallback_GetFieldDescriptor'}, // funzione di callback da chiamare per ottenere il descrittore dei campi
                            {id: 'bConcatUIDAsPrefix', defVal: true}, // se vale true, alle stringhe di warning restituite viene concatenato il prefisso '[UID=' + _P.sUID + '] '
                            {id: 'oCallback_VerboseDebug', defVal: function(){}} // funzione di callback per il verbose debug;
                                                                                 // i parametri che vengono passati alla funzione specificata sono:
                                                                                 // - sTitle: il titolo del messaggio di debug
                                                                                 // - sMsg: il messaggio di debug
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  // -----------------------------------------------------------
  // init variabili
  // -----------------------------------------------------------
  _L.saWarnings = new Array();

  // -----------------------------------------------------------
  // estrazione record da UID
  // -----------------------------------------------------------
  _P.oCallback_VerboseDebug({sTitle: 'func.checkConfigRecords',
                             sMsg: 'estrazione record con UID = ' + _P.sUID});
  _L.oaRstConfig = clu.tab.FW.Config.proxy.getRecord({sUID: _P.sUID});
  if (_L.oaRstConfig.length != 1)
  {
    _P.oCallback_VerboseDebug({sTitle: 'func.checkConfigRecords',
                               sMsg: 'estratti ' + _L.oaRstConfig.length + ' record di configurazione con UID = ' + _P.sUID});
    _L.saWarnings.push(clu.func.FW.common.getLbl({sLbl: 'Sono stati estratti __X__ record di configurazione',
                                                  sReplace_X: _L.oaRstConfig.length}));
  }

  // -----------------------------------------------------------
  // proseguo solo se c'e' un unico record
  // -----------------------------------------------------------
  if (_L.oaRstConfig.length == 1)
  {
    // -----------------------------------------------------------
    // verifico che il descrittore dei parametri estratto dal record
    // sia uguale a quello restituito dalla funzione specificata
    // -----------------------------------------------------------
    _P.oCallback_VerboseDebug({sTitle: 'func.checkConfigRecords',
                               sMsg: 'verifica descrittore parametri'});
    _L.sSerializerEngine = _L.oaRstConfig[0].getValue(clu.tab.FW.Config.fields.SerializerEngine.id);
    _P.oCallback_VerboseDebug({sTitle: 'func.checkConfigRecords',
                               sMsg: 'sSerializerEngine: ' + _L.sSerializerEngine});
    _L.sSerializedDescr_FromRecord = _L.oaRstConfig[0].getValue(clu.tab.FW.Config.fields.FieldsDescriptor.id);
    _P.oCallback_VerboseDebug({sTitle: 'func.checkConfigRecords',
                               sMsg: 'sSerializedDescr_FromRecord: ' + _L.sSerializedDescr_FromRecord});
    _L.sSerializedDescr_FromFunction = clu.func.FW.serializerengine.objectToString({oData: _P.oCallback_GetFieldDescriptor(), sSerializerEngine: _L.sSerializerEngine});
    _P.oCallback_VerboseDebug({sTitle: 'func.checkConfigRecords',
                               sMsg: 'sSerializedDescr_FromFunction: ' + _L.sSerializedDescr_FromFunction});
    if (_L.sSerializedDescr_FromRecord != _L.sSerializedDescr_FromFunction)
    {
      _P.oCallback_VerboseDebug({sTitle: 'func.checkConfigRecords',
                                 sMsg: 'decrittore non aggiornato'});
      _L.saWarnings.push(clu.func.FW.common.getLbl('Il descrittore dei campi estratto da record non coincide con quello ottenuto dalla funzione'));
    }

    // -----------------------------------------------------------
    // verifico che i parametri obbligatori siano valorizzati
    // -----------------------------------------------------------
    _P.oCallback_VerboseDebug({sTitle: 'func.checkConfigRecords',
                               sMsg: 'verifica parametri obbligatori'});
    _L.saPrametriObbligatoriNonSpecificati = new Array();
    _L.oaDescriptor = clu.func.FW.serializerengine.stringToObject({sString: _L.sSerializedDescr_FromRecord, sSerializerEngine: _L.sSerializerEngine});
    _L.oMapValues = clu.func.FW.serializerengine.stringToObject({sString: _L.oaRstConfig[0].getValue(clu.tab.FW.Config.fields.FieldsValues.id), sSerializerEngine: _L.sSerializerEngine});
    for (_L.iCount_Descriptor = 0; _L.iCount_Descriptor < _L.oaDescriptor.length; _L.iCount_Descriptor++)
    {
      _L.sParamId = _L.oaDescriptor[_L.iCount_Descriptor].id;
      _P.oCallback_VerboseDebug({sTitle: 'func.checkConfigRecords',
                                 sMsg: 'verifico oggetto con id = ' + _L.sParamId});
      if (_L.oaDescriptor[_L.iCount_Descriptor].type == '_fieldgroup'
          || _L.oaDescriptor[_L.iCount_Descriptor].type == '_tab')
      {
        // ------------------------------------------------
        // scarto oggetti che non rappresentano un campo UI
        // ------------------------------------------------
        _P.oCallback_VerboseDebug({sTitle: 'func.checkConfigRecords',
                                   sMsg: 'scarto oggetto perche\' di tipo = ' + _L.oaDescriptor[_L.iCount_Descriptor].type});
        continue;
      }
  
      if (_L.oaDescriptor[_L.iCount_Descriptor].mandatory)
      {
        _P.oCallback_VerboseDebug({sTitle: 'func.checkConfigRecords',
                                   sMsg: 'mandatory = true'});
        if (typeof _L.oMapValues[_L.sParamId] == 'undefined')
        {
          _P.oCallback_VerboseDebug({sTitle: 'func.checkConfigRecords',
                                     sMsg: 'nella mappa valori e\' undefined'});
          _L.saPrametriObbligatoriNonSpecificati.push(_L.sParamId);
        }
        else
        {
          _L.sParamValue = _L.oMapValues[_L.sParamId].value;
          if (clu.func.FW.string.isEmptyString(_L.sParamValue))
          {
            _P.oCallback_VerboseDebug({sTitle: 'func.checkConfigRecords',
                                       sMsg: 'il valore del parametro e\' vuoto (' + _L.sParamValue + ')'});
            _L.saPrametriObbligatoriNonSpecificati.push(_L.sParamId);
          }
          else
          {
            _P.oCallback_VerboseDebug({sTitle: 'func.checkConfigRecords',
                                       sMsg: 'il valore del parametro e\' valorizzato correttamente'});
          }
        }
      }
    }
    // ------------------------------------------------
    // se esistono parametri non specificati, concateno
    // il warning relativo
    // ------------------------------------------------
    if (_L.saPrametriObbligatoriNonSpecificati.length > 0)
    {
      _L.sStringListOfParams = _L.saPrametriObbligatoriNonSpecificati.join(',');
      _P.oCallback_VerboseDebug({sTitle: 'func.checkConfigRecords',
                                 sMsg: 'trovati parametri non valorizzati: ' + _L.sStringListOfParams});
      _L.saWarnings.push(clu.func.FW.common.getLbl('I seguenti parametri obbligatori non sono valorizzati')
                         + ': ' + _L.sStringListOfParams);
    }
  }
  
  // ------------------------------------------------
  // se richiesto, concateno l'UID come prefisso
  // ------------------------------------------------
  if (_P.bConcatUIDAsPrefix)
  {
    for (_L.iCount = 0; _L.iCount < _L.saWarnings.length; _L.iCount++)
    {
      _L.saWarnings[_L.iCount] = '[UID=' + _P.sUID + '] ' + _L.saWarnings[_L.iCount];
    }
  }
  
  return _L.saWarnings;
}



// ============================================================================================
// FUNZIONI PER LA GESTIONE DEL RECORD DI CONFIGURAZIONE "FW Debug"
// ============================================================================================

// ----------------------------------------------------
// genera la struttura dei campi di configurazione per il
// record "FW Debug" sulla FW_Config
// NOTA: per essere correttamente gestito, il record "FW Debug",
//       una volta creato, deve essere aggiornato andando ad
//       impostare nel campo "UID" il valore "CLU_FW_DEBUG"
// ----------------------------------------------------
clu.func.FW.config.getConfigRec_FW_Debug = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array();
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  return new Array
  (
    //===============================================================
    {
      id: 'VerboseLog',
      type: 'checkbox',
      label: 'Verbose Log',
      defaultValue: clu.cnst.checkbox.unchecked
    },
    //===============================================================
    {
      id: 'DebugViews',
      type: 'textarea',
      label: 'Debug Views',
      defaultValue: ''
    }
    //===============================================================
  );
}

// --------------------------------------------------------------------------------
// se esiste ed e' unico, estrae il record di configurazione "FW Debug", cercandolo
// attraverso il campo UID che deve essere valorizzato con "CLU_FW_DEBUG"
// --------------------------------------------------------------------------------
clu.func.FW.config.getRec_FWDebug_Normalized = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array();
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  //clu.func.FW.config.vars.oRec_FWDebug_Normalized = null;
  if (typeof(clu.func.FW.config.vars.oRec_FWDebug_Normalized) != 'undefined')
  {
    return clu.func.FW.config.vars.oRec_FWDebug_Normalized;
  }
  
  clu.func.FW.config.vars.oRec_FWDebug_Normalized = null;
  
  _L.oaRstConfig = clu.tab.FW.Config.proxy.getRecord({sUID: 'CLU_FW_DEBUG'});
  if (_L.oaRstConfig.length == 1)
  {
    clu.func.FW.config.vars.oRec_FWDebug_Normalized =
            clu.func.FW.config.getConfigValuesMap_FromSerializedValues({sFieldsDescriptor_Serialized: _L.oaRstConfig[0].getValue(clu.tab.FW.Config.fields.FieldsDescriptor.id),
                                                                        sFieldsValues_Serialized: _L.oaRstConfig[0].getValue(clu.tab.FW.Config.fields.FieldsValues.id),
                                                                        sSerializerEngine: _L.oaRstConfig[0].getValue(clu.tab.FW.Config.fields.SerializerEngine.id)});
  }

  return clu.func.FW.config.vars.oRec_FWDebug_Normalized;
}

// --------------------------------------------------------------------------------
// estrae il valore di un parametro dal record config "FW Debug"
// --------------------------------------------------------------------------------
clu.func.FW.config.getParam_FWDebug = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sIdParam'});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.oRec_FWDebug_Normalized = clu.func.FW.config.getRec_FWDebug_Normalized();
  
  if (_L.oRec_FWDebug_Normalized == null)
  {
    return null;
  }
  
  if (typeof(_L.oRec_FWDebug_Normalized[_P.sIdParam]) == 'undefined')
  {
    return null;
  }
  
  return _L.oRec_FWDebug_Normalized[_P.sIdParam];
}


clu.func.FW.debug = new Object();

// variabili interne alla libreria
clu.func.FW.debug.vars = new Object();

// esegue il dump di un oggetto di tipo nlobjRecord
clu.func.FW.debug.dumpObjRecord = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oObjRecord'} // obbl, oggetto di tipo nlobjRecord
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.saIdFields = _P.oObjRecord.getAllFields();
  _L.sDumpString = '';
  for (_L.iCount = 0; _L.iCount < _L.saIdFields.length; _L.iCount++)
  {
    if (!clu.func.FW.string.isEmptyString(_L.sDumpString))
    {
      _L.sDumpString += ', ';
    }
    _L.sDumpString += _L.saIdFields[_L.iCount] + '=' + _P.oObjRecord.getFieldValue(_L.saIdFields[_L.iCount]);
  }
}

clu.func.FW.debug.dumpProps = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oObj'}, // obbl, obj to dump
                            {id: 'nRecursionMaxLevel', defVal: -1}, // fac, massimo livello di ricorsione, -1 se non c'e' limite
                            {id: 'bLogOnClient', defVal: false}, // fac, specifica se loggare il dump client side con uno o piu' alert
                            {id: 'bLogOnServer', defVal: false}, // fac, specifica se loggare il dump sul server con nlapiLogExecution
                            {id: 'sLogLevel', defVal: 'DEBUG'}, // fac, puo' valere: 'DEBUG' (default), 'AUDIT', 'ERROR', 'EMERGENCY'; ha senso solo se _P.bLogOnServer = true
                            {id: 'bDumpOneString', defVal: true}, // fac, specifica se il dump dell'oggetto e' rappresentato da un'unica
                                                                //         stringa o da tanti log e/o alert (a seconda dei parametri
                                                                //         _P.bLogOnClient e _P.bLogOnServer)
                            {id: 'sPrefix', defVal: ''}, // NON USARE, utilizzato internamente dalla ricorsione
                            {id: 'nCurrLvl', defVal: 0} // NON USARE, utilizzato internamente dalla ricorsione
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.sIndentation = '--';
  _L.sDumpString = '';
  _L.sCurrLvlIntentation = '';
  _L.bDebuggingThisFunc = false;

  if (_P.nRecursionMaxLevel >= 0)
  {
    clu.func.FW.debug.logIf('DEBUG', _P.nCurrLvl + ' -> ' + _P.nRecursionMaxLevel + '?', _P.nCurrLvl + ' -> ' + _P.nRecursionMaxLevel + '?', _L.bDebuggingThisFunc);
    if (_P.nCurrLvl > _P.nRecursionMaxLevel)
    {
      clu.func.FW.debug.logIf('DEBUG', _P.nCurrLvl + ' -> ' + 'si\', ritorno...', _P.nCurrLvl + ' -> ' + 'si\', ritorno...', _L.bDebuggingThisFunc);
      // max recursion reached
      return '';
    }
    clu.func.FW.debug.logIf('DEBUG', _P.nCurrLvl + ' -> ' + 'no, proseguo!', _P.nCurrLvl + ' -> ' + 'no, proseguo!', _L.bDebuggingThisFunc);
  }

  for (_L.iCount = 0; _L.iCount < _P.nCurrLvl; _L.iCount++)
  {
    _L.sCurrLvlIntentation += _L.sIndentation;
  }

  if (_P.nCurrLvl == 0)
  {
    if (!_P.bDumpOneString)
    {
      var sObjName = _P.oObj;
      try {
        sObjName = _P.oObj.toString();
      } catch(oExc) {
        // do nothing
      }
      _L.sMsg = 'Inizio dump oggetto: ' + sObjName;
      if (_P.bLogOnServer)
      {
        nlapiLogExecution(_P.sLogLevel, _L.sMsg, _L.sMsg);
      }
      if (_P.bLogOnClient)
      {
        alert(_L.sMsg);
      }
    }
  }
  
  clu.func.FW.debug.logIf('DEBUG', _P.nCurrLvl + ' -> ' + 'inizio loop membri', _P.nCurrLvl + ' -> ' + 'inizio loop membri', _L.bDebuggingThisFunc);

  // Go through all the properties of the passed-in object
  for (var iObjIxd in _P.oObj) {
    clu.func.FW.debug.logIf('DEBUG', _P.nCurrLvl + ' -> ' + 'inizio gestione membro ' + iObjIxd, _P.nCurrLvl + ' -> ' + 'inizio gestione membro ' + iObjIxd, _L.bDebuggingThisFunc);
    
    _L.sObjType = '(unknown)';
    if (iObjIxd == 'class')
    {
      _L.sObjType = '(class definition)';
    }
    else
    {
      _L.sObjType = typeof _P.oObj[iObjIxd];
    }
    clu.func.FW.debug.logIf('DEBUG', _P.nCurrLvl + ' -> ' + 'typeof = ' + _L.sObjType, _P.nCurrLvl + ' -> ' + 'typeof = ' + _L.sObjType, _L.bDebuggingThisFunc);
    
    // if a prefix (2nd parameter) was passed in, then use that to
    // build the message. Message includes iObjIxd (the object's property name)
    // then the object's property value on a new line
    _L.sMsg = (_P.sPrefix?_P.sPrefix+'.':'') + iObjIxd + " = ";
    if (iObjIxd == 'class')
    {
      _L.sMsg += '(class definition)';
    }
    else
    {
      _L.oConstructor = null;
      try {_L.oConstructor = _P.oObj[iObjIxd].constructor;} catch(oExc) {};
      if (_L.oConstructor == nlobjSearchFilter)
      {
        _L.sMsg += '[object nlobjSearchFilter -name="' + _P.oObj[iObjIxd].getName() + '"'
                 + ',operator="' + _P.oObj[iObjIxd].getOperator() + '"'
                 + ',formula="' + _P.oObj[iObjIxd].getFormula() + '"'
                 + ',join="' + _P.oObj[iObjIxd].getJoin() + '"-]';
      }
      else if (_L.oConstructor == nlobjSearchColumn)
      {
        _L.sMsg += '[object nlobjSearchColumn -name="' + _P.oObj[iObjIxd].getName() + '"'
                 + ',join="' + _P.oObj[iObjIxd].getJoin() + '"'
                 + ',summary="' + _P.oObj[iObjIxd].getSummary() + '"-]';
      }
      else
      {
        _L.sMsg += _P.oObj[iObjIxd];
        //_L.sConstructor = '';
        //try {_L.sConstructor = ''+_P.oObj[iObjIxd].constructor;} catch(oExc) {}
        //_L.sMsg += '[object type ' + _L.sObjType + ', constructor ' + _L.sConstructor + ' -toString="' + _P.oObj[iObjIxd] + '"-]';
      }
    }

    if (!_P.bDumpOneString)
    {
      if (_P.bLogOnServer)
      {
        nlapiLogExecution(_P.sLogLevel, _P.nCurrLvl + ' -> ' + _L.sMsg, _P.nCurrLvl + ' -> ' + _L.sMsg);
      }
      if (_P.bLogOnClient)
      {
        // Display the message. If the user clicks "OK", then continue. If they
        // click "CANCEL" then quit this level of recursion
        if (!confirm(_L.sMsg))
          return;
      }
    }
    else
    {
      _L.sDumpString += (_L.sDumpString==''?'':'\n') + _L.sCurrLvlIntentation + _L.sMsg;
    }
    
    // If this property (iObjIxd) is an object, then recursively process the object
    if (_L.sObjType.toLowerCase() == 'object'
        || _L.sObjType.toLowerCase() == 'array')
    {
      clu.func.FW.debug.logIf('DEBUG', _P.nCurrLvl + ' -> ' + 'ricorsione!!', _P.nCurrLvl + ' -> ' + 'ricorsione!!', _L.bDebuggingThisFunc);
      _L.sNextLvlDumpString = 
            clu.func.FW.debug.dumpProps({oObj: _P.oObj[iObjIxd],
                                         nRecursionMaxLevel: _P.nRecursionMaxLevel,
                                         bLogOnClient: _P.bLogOnClient,
                                         bLogOnServer: _P.bLogOnServer,
                                         sLogLevel: _P.sLogLevel,
                                         bDumpOneString: _P.bDumpOneString,
                                         sPrefix: (_P.sPrefix?_P.sPrefix+'.':'')+iObjIxd,
                                         nCurrLvl: _P.nCurrLvl+1});
      _L.bStringReturned = (_L.sNextLvlDumpString=='');
      _L.sDumpString += (_L.bStringReturned?'':'\n'+_L.sCurrLvlIntentation+'(\n')
                   + _L.sNextLvlDumpString
                   + (_L.bStringReturned?'':'\n'+_L.sCurrLvlIntentation+')');

      clu.func.FW.debug.logIf('DEBUG', _P.nCurrLvl + ' -> ' + 'tornato da ricorsione', _P.nCurrLvl + ' -> ' + 'tornato da ricorsione', _L.bDebuggingThisFunc);
    }
    else
    {
      clu.func.FW.debug.logIf('DEBUG', _P.nCurrLvl + ' -> ' + 'non vado in ricorsione (type = ' + _L.sObjType + ')', _P.nCurrLvl + ' -> ' + 'non vado in ricorsione (type = ' + _L.sObjType + ')', _L.bDebuggingThisFunc);
    }
  }

  clu.func.FW.debug.logIf('DEBUG', _P.nCurrLvl + ' -> ' + 'fine loop membri', _P.nCurrLvl + ' -> ' + 'fine loop membri', _L.bDebuggingThisFunc);

  if (_P.nCurrLvl == 0)
  {
    var sObjName = _P.oObj;
    try {
      sObjName = _P.oObj.toString();
    } catch(oExc) {
      // do nothing
    }

    if (!_P.bDumpOneString)
    {
      _L.sMsg = 'Fine dump oggetto: ' + sObjName;
      if (_P.bLogOnServer)
      {
        nlapiLogExecution(_P.sLogLevel, _L.sMsg, _L.sMsg);
      }
      if (_P.bLogOnClient)
      {
        alert(_L.sMsg);
      }
    }
    else
    {
      _L.sMsg = 'Dump oggetto: ' + sObjName;
      if (_P.bLogOnServer)
      {
        _L.sRemainingDumpStr = _L.sDumpString;
        _L.bOneLogWritten = false;
        _L.iCount = 0;
        while (_L.sRemainingDumpStr.length > 0 || !_L.bOneLogWritten)
        {
          _L.sLoggingPart = _L.sRemainingDumpStr.substr(0, 4000);
          _L.sRemainingDumpStr = _L.sRemainingDumpStr.substr(4000);
          nlapiLogExecution(_P.sLogLevel, '(' + _L.iCount + ') ' + _L.sMsg, _L.sLoggingPart);

          _L.iCount++;
          _L.bOneLogWritten = true;
        }
      }
      if (_P.bLogOnClient)
      {
        alert(_L.sMsg + '\n----------\n\n' + _L.sDumpString);
      }
    }
  }
  
  return _L.sDumpString;
}

// -------------------------------------------------------
// chiama la nlapiLogExecution con i parametri specificati,
// solo se p_bLog vale true
// -------------------------------------------------------
clu.func.FW.debug.logIf = function(p_sLogLevel, p_sTitle, p_sDetails, p_bLog) {
  if (p_bLog)
    nlapiLogExecution(p_sLogLevel, p_sTitle, p_sDetails);
}

// -------------------------------------------------------
// richiama la nlapiLogExecution, andando a splittare il
// messaggio da loggare in piu' log se supera i 4000 caratteri
// -------------------------------------------------------
clu.func.FW.debug.logExecution = function(p_sLevel, p_sTitle, p_sMsg)
{
  var _L = new Object();
  
  if (!p_sMsg)
  {
    p_sMsg = '';
  }
  
  _L.MaxCharsPerLog = 3950;
  
  if (p_sMsg.length <= _L.MaxCharsPerLog)
  {
    nlapiLogExecution(p_sLevel, p_sTitle, p_sMsg);
  }
  else
  {
    _L.sRemainingMessage = p_sMsg;
    _L.bOneLogWritten = false;
    _L.iCount = 0;
    while (_L.sRemainingMessage.length > 0 || !_L.bOneLogWritten)
    {
      _L.sLoggingPart = _L.sRemainingMessage.substr(0, _L.MaxCharsPerLog);
      _L.sRemainingMessage = _L.sRemainingMessage.substr(_L.MaxCharsPerLog);
      nlapiLogExecution(p_sLevel, (_L.iCount<=0?'':'(' + _L.iCount + ') ') + p_sTitle, _L.sLoggingPart);
  
      _L.iCount++;
      _L.bOneLogWritten = true;
    }
  }
}

// -------------------------------------------------------
// Simile alla clu.func.FW.debug.logExecution, ma esegue
// il logging solo se il parametro di configurazione
// "VerboseLog" sul record "FW - Debug" e' checked.
// 
// Il parametro p_oAddLoggingInfo e' un object con i
// seguenti membri:
// .sVerboseLogGUID = id univoco che individua la linea di
//           codice relativamente alla quale e' stato
//           inserito il verbose log
//           NOTA: puo' essere composto solo da numeri e lettere
// .oLocVars = variabile _L della funzione chiamante
//            (puo' essere undefined)
// .oParams = variabile _P della funzione chiamante
//           (puo' essere undefined)
// -------------------------------------------------------
clu.func.FW.debug.verboseLog = function(p_sTitle,
                                        p_sMsg,
                                        p_sLevel,
                                        p_oAddLoggingInfo)
{
  var _L = new Object();
  
  if (!p_sMsg)
  {
    p_sMsg = '';
  }
  if (!p_sLevel)
  {
    p_sLevel = 'DEBUG';
  }
  
  if (clu.func.FW.config.getParam_FWDebug({sIdParam: 'VerboseLog'}) == clu.cnst.checkbox.checked)
  {
    _L.sMsg = p_sMsg;
    if (p_oAddLoggingInfo)
    {
      _L.oDebugViews = clu.func.FW.debug.verboseLog_getDebugViews();
      
      // verifico se nel parametro di config e' presente la GUID specificata
      if (typeof(_L.oDebugViews[p_oAddLoggingInfo.sVerboseLogGUID]) != 'undefined')
      {
        if (_L.oDebugViews[p_oAddLoggingInfo.sVerboseLogGUID] == null)
        {
          _L.sMsg += '\n(unrecognized view specs)';
        }
        else
        {
          _L.sMsg += '\n--- DEBUG VIEWS ---';
          for (_L.iCount_Views = 0; _L.iCount_Views < _L.oDebugViews[p_oAddLoggingInfo.sVerboseLogGUID].length; _L.iCount_Views++)
          {
            _L.oView = _L.oDebugViews[p_oAddLoggingInfo.sVerboseLogGUID][_L.iCount_Views];
            // -------------------------------------------------
            // estraggo tipo variabile
            // -------------------------------------------------
            _L.sVarType = '';
            try {
              eval('_L.sVarType = ' + _L.oView.sTypeToBeRead + ';');
            } catch(oExc) {
              _L.sVarType = '(error: ' + clu.func.FW.common.exceptionToString(oExc) + ')';
            }
            // -------------------------------------------------
            // estraggo valore variabile
            // -------------------------------------------------
            _L.sVarValue = '';
            try {
              eval('_L.sVarValue = ' + _L.oView.sValueToBeRead + ';');
            } catch(oExc) {
              _L.sVarValue = '(error: ' + clu.func.FW.common.exceptionToString(oExc) + ')';
            }
            // -------------------------------------------------
            // messaggio finale da loggare
            // -------------------------------------------------
            _L.sMsg += '\n\n' + _L.oView.sNomeVar + ' ='
                     + '\ntype = ' + _L.sVarType
                     + '\nvalue = ' + _L.sVarValue;
          }
        }
      }
    }
    
    clu.func.FW.debug.logExecution(p_sLevel,
                                   p_sTitle,
                                   _L.sMsg);
  }
}

// --------------------------------------------------------------------------------------------------------------
// Carica, in una struct di facile accesso, il valore del parametro "DebugViews" sul record "[FW] Config" - "FW Debug".
// Il paramtero e' contenuto in una textarea composta da una serie di linee, ognuna delle quali e' una stringa di questo tipo:
// "GUID_RIGA:LISTA_CSV", dove la parte "LISTA_CSV" e' un elenco di stringhe separate da virgola che possono essere:
// - il nome di una variabile (locale o parametro)
// - il nome di una variabile + "&" + una stringa che indica come deve essere stampata; i valori possibili sono:
//                  - string (default se non specificato) -> concatena la variabile al messaggio di log, facendo cast implicito a stringa
//                  - dump -> esegue il dumpProps della variabile
// 
// ESEMPI:
// - "6E6BC4E49DD477EBC98EF4046C067B5F:_L.sNomePartner&string,_L.oMapClienti&dump"
// - "427ADE9C15EC643751860EBA9899355B:_L.sCodiceFiscale,_P.sCodiceCatasto,_P.nAnnoNascita"
// --------------------------------------------------------------------------------------------------------------
clu.func.FW.debug.verboseLog_getDebugViews = function()
{
  var _L = new Object();
  
  // ------------------------------------------
  // se non ho ancora creato la struct per accesso
  // rapido ai valori contenuti nel parametro, lo faccio ora
  // ------------------------------------------
  if (typeof(clu.func.FW.debug.vars.verboseLog_DebugViews) == 'undefined')
  {
    clu.func.FW.debug.vars.verboseLog_DebugViews = new Array();

    // ------------------------------------------
    // carico il parametro dal record config "FW Debug"
    // ------------------------------------------
    _L.sDebugViews_Raw = clu.func.FW.string.trim({sString: clu.func.FW.config.getParam_FWDebug({sIdParam: 'DebugViews'})});
    _L.saLines = clu.func.FW.string.split(_L.sDebugViews_Raw, '\n');
    for (_L.iCount_Lines = 0; _L.iCount_Lines < _L.saLines.length; _L.iCount_Lines++)
    {
      _L.saLineParts = clu.func.FW.string.split(_L.saLines[_L.iCount_Lines], ':');
      // ------------------------------------------
      // scarto le righe con sistassi non riconosciuta
      // ------------------------------------------
      if (_L.saLineParts.length == 2)
      {
        _L.sGUID = _L.saLineParts[0];
        clu.func.FW.debug.vars.verboseLog_DebugViews[_L.sGUID] = null;
        _L.saViews = clu.func.FW.string.split(_L.saLineParts[1], ',');
        for (_L.iCount_Views = 0; _L.iCount_Views < _L.saViews.length; _L.iCount_Views++)
        {
          _L.saViewParts = clu.func.FW.string.split(_L.saViews[_L.iCount_Views], '&');
          if (_L.saViewParts.length > 0)
          {
            _L.sView_NomeVar = _L.saViewParts[0];
            // ------------------------------------------
            // verifico che la variabile su cui aprire una vista
            // sia composta solo da caratteri alfanumerici, punti
            // o underscore
            // ------------------------------------------
            if (/^[a-z0-9_\.]+$/i.test(_L.sView_NomeVar))
            {
              // ------------------------------------------
              // accetto view solo su _P o _L
              // ------------------------------------------
              if (_L.sView_NomeVar.indexOf('_P.') == 0
                  || _L.sView_NomeVar.indexOf('_L.') == 0)
              {
                _L.sViewType = 'string';
                if (_L.saViewParts.length > 1)
                {
                  _L.sViewType = _L.saViewParts[1];
                }

                if (_L.sViewType == 'dump'
                    || _L.sViewType == 'string')
                {
                  // ------------------------------------------
                  // la view e' corretta, la carico nella mappa
                  // ------------------------------------------
                  if (clu.func.FW.debug.vars.verboseLog_DebugViews[_L.sGUID] == null)
                  {
                    clu.func.FW.debug.vars.verboseLog_DebugViews[_L.sGUID] = new Array();
                  }
                  // ------------------------------------------
                  _L.sView_ValueToBeRead = 'null';
                  _L.sView_TypeToBeRead = 'null';
                  // ------------------------------------------
                  if (_L.sView_NomeVar.indexOf('_P.') == 0)
                  {
                    _L.sView_ValueToBeRead = _L.sView_NomeVar.replace('_P', 'p_oAddLoggingInfo.oParams');
                  }
                  else if (_L.sView_NomeVar.indexOf('_L.') == 0)
                  {
                    _L.sView_ValueToBeRead = _L.sView_NomeVar.replace('_L', 'p_oAddLoggingInfo.oLocVars');
                  }
                  // ------------------------------------------
                  _L.sView_TypeToBeRead = 'typeof(' + _L.sView_ValueToBeRead + ')';
                  // ------------------------------------------
                  if (_L.sViewType == 'dump')
                  {
                    _L.sView_ValueToBeRead = 'clu.func.FW.debug.dumpProps({oObj: ' + _L.sView_ValueToBeRead + '})';
                  }
                  // ------------------------------------------
                  clu.func.FW.debug.vars.verboseLog_DebugViews[_L.sGUID].push({sNomeVar: _L.sView_NomeVar,
                                                                               sValueToBeRead: _L.sView_ValueToBeRead,
                                                                               sTypeToBeRead: _L.sView_TypeToBeRead});
                  // ------------------------------------------
                }
              }
            }
          }
        }
      }
    }
  }
  
  return clu.func.FW.debug.vars.verboseLog_DebugViews;
}

clu.func.FW.email = new Object();

// ----------------------------------------------------------------------
// invia una mail alle email administrator
// ----------------------------------------------------------------------
clu.func.FW.email.sendEmailToAdmins = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sSubject'}, // subject aggiuntivo della mail da inviare
                            {id: 'sMessage'}, // messaggio della mail da inviare
                            {id: 'saEmailTo', defVal: clu.cnst.adminEmails}, // array contenente gli indirizzi email da impostare come "To" del mesaggio
                            {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG} // UID chiamante, relativo alla FW_Func_VerboseDebug
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: 'clu.func.FW.email.sendEmailToAdmins',
                                sMsg: 'begin'
                                    + '; _P.sSubject = ' + _P.sSubject
                                    + '; _P.saEmailTo = [' + _P.saEmailTo + ']'});
  
  nlapiSendEmail(-5,
                 _P.saEmailTo.join(),
                 '[NS#' + nlapiGetContext().getCompany() + ' ADMIN MESSAGE] ' + _P.sSubject,
                 _P.sMessage);
  
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: 'clu.func.FW.email.sendEmailToAdmins',
                                sMsg: 'end'});
}



// ------------------------
// DEFINIZIONE TABELLA
// ------------------------
clu.tab.FW.Entity = {};
clu.tab.FW.Entity.id = 'entity';

// ------------------------
// CAMPI TABELLA
// ------------------------
clu.tab.FW.Entity.fields = {};
clu.tab.FW.Entity.fields.id = {};
clu.tab.FW.Entity.fields.id.id = 'internalid';
clu.tab.FW.Entity.fields.Name_ID = {};
clu.tab.FW.Entity.fields.Name_ID.id = 'entityid';
clu.tab.FW.Entity.fields.CustomForm = {};
clu.tab.FW.Entity.fields.CustomForm.id = 'customform';
clu.tab.FW.Entity.fields.Type = {};
clu.tab.FW.Entity.fields.Type.id = 'type';
clu.tab.FW.Entity.fields.IsPerson = {};
clu.tab.FW.Entity.fields.IsPerson.id = 'isperson';
clu.tab.FW.Entity.fields.FirstName = {};
clu.tab.FW.Entity.fields.FirstName.id = 'firstname';
clu.tab.FW.Entity.fields.LastName = {};
clu.tab.FW.Entity.fields.LastName.id = 'lastname';
clu.tab.FW.Entity.fields.CompanyName = {};
clu.tab.FW.Entity.fields.CompanyName.id = 'companyname';
clu.tab.FW.Entity.fields.Email = {};
clu.tab.FW.Entity.fields.Email.id = 'email';
clu.tab.FW.Entity.fields.Phone = {};
clu.tab.FW.Entity.fields.Phone.id = 'phone';
clu.tab.FW.Entity.fields.MobilePhone = {};
clu.tab.FW.Entity.fields.MobilePhone.id = 'mobilephone';
clu.tab.FW.Entity.fields.VatRegNumber = {};
clu.tab.FW.Entity.fields.VatRegNumber.id = 'vatregnumber';
clu.tab.FW.Entity.fields.Subsidiary = {};
clu.tab.FW.Entity.fields.Subsidiary.id = 'subsidiary';
clu.tab.FW.Entity.fields.Address1 = {};
clu.tab.FW.Entity.fields.Address1.id = 'address1';
clu.tab.FW.Entity.fields.Address2 = {};
clu.tab.FW.Entity.fields.Address2.id = 'address2';
clu.tab.FW.Entity.fields.Address3 = {};
clu.tab.FW.Entity.fields.Address3.id = 'address3';
clu.tab.FW.Entity.fields.AddressId = {};
clu.tab.FW.Entity.fields.AddressId.id = 'addressinternalid';
clu.tab.FW.Entity.fields.Country = {};
clu.tab.FW.Entity.fields.Country.id = 'country';
clu.tab.FW.Entity.fields.ZipCode = {};
clu.tab.FW.Entity.fields.ZipCode.id = 'zipcode';
clu.tab.FW.Entity.fields.IsDefaultBilling = {};
clu.tab.FW.Entity.fields.IsDefaultBilling.id = 'isdefaultbilling';
clu.tab.FW.Entity.fields.Language = {};
clu.tab.FW.Entity.fields.Language.id = 'language';
clu.tab.FW.Entity.fields.BillCity = {};
clu.tab.FW.Entity.fields.BillCity.id = 'billcity';
clu.tab.FW.Entity.fields.BillCountry = {};
clu.tab.FW.Entity.fields.BillCountry.id = 'billcountry';
clu.tab.FW.Entity.fields.BillAddress1 = {};
clu.tab.FW.Entity.fields.BillAddress1.id = 'billaddress1';
clu.tab.FW.Entity.fields.BillAddress2 = {};
clu.tab.FW.Entity.fields.BillAddress2.id = 'billaddress2';
clu.tab.FW.Entity.fields.BillAddress3 = {};
clu.tab.FW.Entity.fields.BillAddress3.id = 'billaddress3';
clu.tab.FW.Entity.fields.QuantityOnOrdered = {};
clu.tab.FW.Entity.fields.QuantityOnOrdered.id = 'quantityonorder';
clu.tab.FW.Entity.fields.QuantityOnHand = {};
clu.tab.FW.Entity.fields.QuantityOnHand.id = 'quantityonhand';

// ------------------------
// VALORI POSSIBILI PER I CAMPI
// ------------------------
clu.tab.FW.Entity.fields.Type.values = {};
clu.tab.FW.Entity.fields.Type.values.Customer = 'CustJob';
clu.tab.FW.Entity.fields.Type.values.Vendor = 'Vendor';
clu.tab.FW.Entity.fields.Type.values.Partner = 'Partner';

// ------------------------
// SUBLIST
// ------------------------
clu.tab.FW.Entity.list = {};
// ------------------------
clu.tab.FW.Entity.list.AddressBook = {};
clu.tab.FW.Entity.list.AddressBook.id = 'addressbook';
// CAMPI SUBLIST TABELLA
clu.tab.FW.Entity.list.AddressBook.fields = {};
clu.tab.FW.Entity.list.AddressBook.fields.DefaultShipping = {};
clu.tab.FW.Entity.list.AddressBook.fields.DefaultShipping.id = 'defaultshipping';
clu.tab.FW.Entity.list.AddressBook.fields.DefaultBilling = {};
clu.tab.FW.Entity.list.AddressBook.fields.DefaultBilling.id = 'defaultbilling';
clu.tab.FW.Entity.list.AddressBook.fields.ZipCode = {};
clu.tab.FW.Entity.list.AddressBook.fields.ZipCode.id = 'zip';
clu.tab.FW.Entity.list.AddressBook.fields.Addr1 = {};
clu.tab.FW.Entity.list.AddressBook.fields.Addr1.id = 'addr1';
clu.tab.FW.Entity.list.AddressBook.fields.City = {};
clu.tab.FW.Entity.list.AddressBook.fields.City.id = 'city';
clu.tab.FW.Entity.list.AddressBook.fields.StateProv = {};
clu.tab.FW.Entity.list.AddressBook.fields.StateProv.id = 'state';
clu.tab.FW.Entity.list.AddressBook.fields.Country = {};
clu.tab.FW.Entity.list.AddressBook.fields.Country.id = 'country';
clu.tab.FW.Entity.list.AddressBook.fields.Phone = {};
clu.tab.FW.Entity.list.AddressBook.fields.Phone.id = 'phone';
// ------------------------


// ------------------------
// FUNZIONI PER ACCESSO AI DATI
// ------------------------
clu.tab.FW.Entity.proxy = {};

// estrae tutti i record con i parametri specificati
clu.tab.FW.Entity.proxy.getRecord = function(_P) {
  var _L = {
    oaParDescr: [{id: 'saIdColonneEstrazione', defVal: clu.func.FW.common.getAllColsIdFromTabStruct({oTabStruct: clu.tab.FW.Entity.fields})},
                 {id: 'nIdRecord', defVal: null},
                 {id: 'nIdSubsidiary', defVal: null},
                 {id: 'sCountryCode', defVal: null},
                 {id: 'sDefaultBilling', defVal: null},
                 {id: 'sType', defVal: null},
                 {id: 'nIdRecordNoneOf', defVal: null},
                 {id: 'bEstraiAncheInactive', defVal: false},
                 {id: 'sSavedSearchId', defVal: null},
                 {id: 'oaAdditionalFilters', defVal: []}, // vedi definizione in clu.func.FW.record.prepareAdditionalFilters
                 {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG}
                ]
  }
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.saIdColonneEstrazione = _P.saIdColonneEstrazione;
  
  // tolgo le colonne che non sono search column
  _L.saIdColonneEstrazione = clu.func.FW.array.removeByElement({oaArray: _L.saIdColonneEstrazione,
                                                                oElement: clu.tab.FW.Entity.fields.CustomForm.id});
  _L.saIdColonneEstrazione = clu.func.FW.array.removeByElement({oaArray: _L.saIdColonneEstrazione,
                                                                oElement: clu.tab.FW.Entity.fields.IsPerson.id});
  _L.saIdColonneEstrazione = clu.func.FW.array.removeByElement({oaArray: _L.saIdColonneEstrazione,
                                                                oElement: clu.tab.FW.Entity.fields.FirstName.id});
  _L.saIdColonneEstrazione = clu.func.FW.array.removeByElement({oaArray: _L.saIdColonneEstrazione,
                                                                oElement: clu.tab.FW.Entity.fields.LastName.id});
  _L.saIdColonneEstrazione = clu.func.FW.array.removeByElement({oaArray: _L.saIdColonneEstrazione,
                                                                oElement: clu.tab.FW.Entity.fields.CompanyName.id});
  _L.saIdColonneEstrazione = clu.func.FW.array.removeByElement({oaArray: _L.saIdColonneEstrazione,
                                                                oElement: clu.tab.FW.Entity.fields.MobilePhone.id});
  _L.saIdColonneEstrazione = clu.func.FW.array.removeByElement({oaArray: _L.saIdColonneEstrazione,
                                                                oElement: clu.tab.FW.Entity.fields.VatRegNumber.id});

  return clu.func.FW.record.getRawRecords({sIdTabella: clu.tab.FW.Entity.id,
                                           oMapFiltersColumns: {nIdRecord: clu.tab.FW.Entity.fields.id.id,
                                                                nIdSubsidiary: clu.tab.FW.Entity.fields.Subsidiary.id,
                                                                sCountryCode: clu.tab.FW.Entity.fields.Country.id,
                                                                sDefaultBilling: clu.tab.FW.Entity.fields.IsDefaultBilling.id,
                                                                sType: clu.tab.FW.Entity.fields.Type.id,
                                                                nIdRecordNoneOf: clu.tab.FW.Entity.fields.id.id},
                                           oMapFiltersValues: _P,
                                           oMapFiltersOperators: {nIdRecordNoneOf: 'noneof'},
                                           saIdColonneEstrazione: _L.saIdColonneEstrazione,
                                           bEstraiAncheInactive: _P.bEstraiAncheInactive,
                                           sSavedSearchId: _P.sSavedSearchId,
                                           oaAdditionalFilters: _P.oaAdditionalFilters,
                                           sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});
}



// ------------------------
// DEFINIZIONE TABELLA
// ------------------------
clu.tab.FW.Translation = new Object();
clu.tab.FW.Translation.id = 'customrecord_clu_fw16';

// ------------------------
// CAMPI TABELLA
// ------------------------
clu.tab.FW.Translation.fields = new Object();
clu.tab.FW.Translation.fields.id = new Object();
clu.tab.FW.Translation.fields.id.id = 'internalid';
clu.tab.FW.Translation.fields.Inactive = new Object();
clu.tab.FW.Translation.fields.Inactive.id = 'isinactive';
clu.tab.FW.Translation.fields.Module = new Object();
clu.tab.FW.Translation.fields.Module.id = 'custrecord_clu_fw16_1';
clu.tab.FW.Translation.fields.ModuleUID = new Object();
clu.tab.FW.Translation.fields.ModuleUID.id = 'custrecord_clu_fw16_2';
clu.tab.FW.Translation.fields.LabelUID = new Object();
clu.tab.FW.Translation.fields.LabelUID.id = 'custrecord_clu_fw16_3';
clu.tab.FW.Translation.fields.NSLangCode = new Object();
clu.tab.FW.Translation.fields.NSLangCode.id = 'custrecord_clu_fw16_4';
clu.tab.FW.Translation.fields.Translation = new Object();
clu.tab.FW.Translation.fields.Translation.id = 'custrecord_clu_fw16_5';

// ------------------------
// FUNZIONI PER ACCESSO AI DATI
// ------------------------
clu.tab.FW.Translation.proxy = new Object();

// estrae tutti i record con i parametri specificati
clu.tab.FW.Translation.proxy.getRecord = function(_P) {
  var _L = {
    oaParDescr: [{id: 'saIdColonneEstrazione', defVal: clu.func.FW.common.getAllColsIdFromTabStruct({oTabStruct: clu.tab.FW.Translation.fields})},
                 {id: 'sModuleUID', defVal: null},
                 {id: 'sLangCode', defVal: null},
                 {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG}
                ]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  
  return clu.func.FW.record.getRawRecords({sIdTabella: clu.tab.FW.Translation.id,
                                           oMapFiltersColumns: {sModuleUID: clu.tab.FW.Translation.fields.ModuleUID.id,
                                                                sLangCode: clu.tab.FW.Translation.fields.NSLangCode.id},
                                           oMapFiltersValues: _P,
                                           saIdColonneEstrazione: _P.saIdColonneEstrazione,
                                           sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});
}



clu.func.FW.translation = {};
clu.func.FW.translation.vars = {};
clu.func.FW.translation.func = {};
clu.func.FW.translation.cnst = {};

clu.func.FW.translation.cnst.ModuleLangSeparator = '/_/';
clu.func.FW.translation.cnst.TranslationsSerializedFields_Prefix = 'custpage_clu_fw_translation_datastructure_';

// -------------------------------------------------------------------------
// These singleton vars contain the engine init parameters.
// In particular, the object clu.func.FW.translation.vars.oTranslations
// is an object with the following members:
// .oMap_Modules_LblCount = hashtable composed by:
//         - key = module UID (e.g.: CLU_CFG)
//         - value = count of the labels in the module specified in the key
// .oMap_ModulesLangs_LblCount = hashtable composed by:
//         - key = string containing the pair ModuleUID/LangCode in the form
//                 ModuleUID
//                 + clu.func.FW.translation.cnst.ModuleLangSeparator
//                 + LangCode
//         - value = count of the labels in the section 
// .oMap_Labels = hashtable composed by:
//         - key = module UID (e.g.: CLU_CFG)
//         - value = hashtable composed by:
//                   - key = lang code (in the form <language>_<territory>)
//                   - value = hashtable composed by:
//                             - key = label UID
//                             - value = translation
// -------------------------------------------------------------------------
clu.func.FW.translation.vars.bInitialized = false;
clu.func.FW.translation.vars.bLoadedByServer = false;
clu.func.FW.translation.vars.saModulesUID = null;
clu.func.FW.translation.vars.saLangCodes = null;
clu.func.FW.translation.vars.oTranslations = null;

// -------------------------------------------------------------------------
// If the engine was initialized (calling clu.func.FW.translation.serverInit
// or clu.func.FW.translation.clientInit depending on the script type), it
// will look for the specified label among the pre-loaded ones
//   - if it finds it, then it returns it
//   - otherwise it returns the original value
// 
// If the engine was not initialized, the original label passed as parameter
// is returned, without translation
// -------------------------------------------------------------------------
clu.func.FW.translation.translate = function(_P)
{
  var _L = {
    sFunctionName: 'clu.func.FW.translation.translate',
    oaParDescr: [{id: 'sLblUID'} // UID label
                ]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  if (!clu.func.FW.translation.vars.bInitialized)
  {
    // engine not initialized, returning original value
    return _P.sLblUID;
  }
  
  if (clu.func.FW.translation.vars.saModulesUID.length != 1
      || clu.func.FW.translation.vars.saLangCodes.length != 1)
  {
    // currently not implemented; when it'll be, the variables _L.sModuleUID and _L.sLangCode
    // can be initialized in a different way, e.g. if additional parameters are passed to the function
    clu.func.FW.common.throwExc('clu.func.FW.translation.translate - unimplemented (saModulesUID or saLangCodes length is != 1)');
  }
  
  // getting the module to look in for the label
  _L.sModuleUID = clu.func.FW.translation.vars.saModulesUID[0];
  // getting the language to use for the translation
  _L.sLangCode = clu.func.FW.translation.vars.saLangCodes[0];
  
  // trying to lad translation
  _L.sTranslation = _P.sLblUID;
  if (typeof(clu.func.FW.translation.vars.oTranslations.oMap_Labels[_L.sModuleUID]) != 'undefined')
  {
    if (typeof(clu.func.FW.translation.vars.oTranslations.oMap_Labels[_L.sModuleUID][_L.sLangCode]) != 'undefined')
    {
      if (typeof(clu.func.FW.translation.vars.oTranslations.oMap_Labels[_L.sModuleUID][_L.sLangCode][_P.sLblUID]) != 'undefined')
      {
        _L.sTranslation = clu.func.FW.translation.vars.oTranslations.oMap_Labels[_L.sModuleUID][_L.sLangCode][_P.sLblUID];
      }
    }
  }
  
  return _L.sTranslation;
}

//// -------------------------------------------------------------------------
//// utility API for getting preferred language code given a user internal ID
//// (parameter "_P.nUserId")
//// -------------------------------------------------------------------------
//clu.func.FW.translation.getUserLangCode = function(_P)
//{
//  var _L = {
//    sFunctionName: 'clu.func.FW.translation.getUserLangCode',
//    oaParDescr: [{id: 'nUserId'},
//                 {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG} // UID chiamante, relativo alla FW_Func_VerboseDebug
//                ]
//  };
//  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
//  
//  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
//                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
//                                sTitle: _L.sFunctionName,
//                                sMsg: 'begin'
//                                    + '; _P.nUserId = ' + _P.nUserId});
//  
//  _L.sLangCode = 'en_US'; // default
//  _L.oaRst_Entity = clu.tab.FW.Entity.proxy.getRecord({nIdRecord: _P.nUserId,
//                                                       saIdColonneEstrazione: [clu.tab.FW.Entity.fields.Language.id]});
//  if (_L.oaRst_Entity.length == 1)
//  {
//    _L.sLangCode = _L.oaRst_Entity[0].getValue(clu.tab.FW.Entity.fields.Language.id);
//    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
//                                  sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
//                                  sTitle: _L.sFunctionName,
//                                  sMsg: 'extracted one record, lang code = ' + _L.sLangCode});
//    if (clu.func.FW.string.isEmptyString(_L.sLangCode))
//    {
//      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
//                                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
//                                    sTitle: _L.sFunctionName,
//                                    sMsg: 'lang code empty, resetting back to default'});
//      _L.sLangCode = 'en_US';
//    }
//  }
//  else
//  {
//    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
//                                  sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
//                                  sTitle: _L.sFunctionName,
//                                  sMsg: 'warning: extracted #' + _L.oaRst_Entity.length + ' records given user id ' + _P.nUserId});
//  }
//  
//  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
//                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
//                                sTitle: _L.sFunctionName,
//                                sMsg: 'end'
//                                    + '; _L.sLangCode = ' + _L.sLangCode});
//  return _L.sLangCode;
//}

// -------------------------------------------------------------------------
// This API should be called in the init function of server scripts entry
// points, when the translation engine is needed.
// 
// The mandatory parameter "_P.saModulesUID" contains the list of the
// modules whose labels the init function should extract.
// NOTE: in this first implementation the parameter MUST have lenght = 1,
// otherwise an exception is thrown. For having the engine correctly working
// after extracting several modules' labels, we should define how to manage
// different modules having a common label ID, since at this moment the
// clu.func.FW.common.getLbl API does not provide a "_P.sModuleUID"
// parameter to specify a unique Label UID / Module UID pair.
// 
// The mandatory parameter "_P.saLangCodes" contains the list of language
// codes whose labels the init function should extract.
// NOTE: in this first implementation the parameter MUST have lenght = 1,
// otherwise an exception is thrown. The type of the parameter is set to
// array for future implementation, e.g. when it's needed also for the
// clu.func.FW.common.getLbl API to extract specifying a language parameter,
// for having multiple languages translations in the same script context
// excecution.
// 
// If there's a client script paired with the server script calling this
// API, then the API should be called passing the page renderer object as
// the "_P.oPageObj" parameter (nlobjForm, nlobjAssistant, etc.), so that
// the extracted data during the init operation will be available client
// side without extracting again from the DB.
// 
// NOTE: if the function is called more than once in the same script
//       execution, it will behave as follows:
//       - if it's called with the same parameters "_P.saModulesUID" and
//         "_P.saLangCodes" as the first time it was called, then it just
//         returns doing nothing
//       - if it's called with different parameters, then an exception is
//         thrown, to avoid boring hard-to-find bugs
// -------------------------------------------------------------------------
clu.func.FW.translation.serverInit = function(_P)
{
  var _L = {
    sFunctionName: 'clu.func.FW.translation.serverInit',
    oaParDescr: [{id: 'saModulesUID'},
                 {id: 'saLangCodes'},
                 {id: 'oPageObj', defVal: null},
                 {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG} // UID chiamante, relativo alla FW_Func_VerboseDebug
                ]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: 'begin'
                                    + '; _P.saModulesUID = ' + _P.saModulesUID
                                    + '; _P.saLangCodes = ' + _P.saLangCodes
                                    + '; _P.oPageObj = ' + _P.oPageObj});
  
  // ---------------------------------------------------------------------
  // checking multiple initialization
  // ---------------------------------------------------------------------
  if (clu.func.FW.translation.func.checkMultipleInit({saModulesUID: _P.saModulesUID,
                                                      saLangCodes: _P.saLangCodes,
                                                      sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller}))
  {
    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                  sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                  sTitle: _L.sFunctionName,
                                  sMsg: 'the engine has already been initialized, returning'});
    return;
  }
  
  // ---------------------------------------------------------------------
  // initialize library variables, loading data from DB
  // ---------------------------------------------------------------------
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: 'initializing variables'});
  
  clu.func.FW.translation.vars.saModulesUID = _P.saModulesUID;
  clu.func.FW.translation.vars.saLangCodes = _P.saLangCodes;
  clu.func.FW.translation.vars.oTranslations =
          clu.func.FW.translation.func.loadTranslations({saModulesUID: _P.saModulesUID,
                                                         saLangCodes: _P.saLangCodes,
                                                         sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});
  clu.func.FW.translation.vars.bInitialized = true;
  clu.func.FW.translation.vars.bLoadedByServer = true;
  
  // ---------------------------------------------------------------------
  // check if page object was specified
  // ---------------------------------------------------------------------
  if (_P.oPageObj != null)
  {
    clu.func.FW.translation.serverWriteToPage({oPageObj: _P.oPageObj,
                                               sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});
  }
  
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: 'end'});
}

// -------------------------------------------------------------------------
// This API should be called in the pageInit function of client scripts,
// when the translation engine is needed client side
// 
// The optional parameter "_P.saModulesUID" contains the list of the
// modules whose labels the init function should extract.
// NOTE: in this first implementation the parameter MUST have lenght = 1,
// otherwise an exception is thrown. For having the engine correctly working
// after extracting several modules' labels, we should define how to manage
// different modules having a common label ID, since at this moment the
// clu.func.FW.common.getLbl API does not provide a "_P.sModuleUID"
// parameter to specify a unique Label UID / Module UID pair
// 
// The optional parameter "_P.saLangCodes" contains the list of language
// codes whose labels the init function should extract.
// NOTE: in this first implementation the parameter MUST have lenght = 1,
// otherwise an exception is thrown. The type of the parameter is set to
// array for future implementation, e.g. when it's needed also for the
// clu.func.FW.common.getLbl API to extract specifying a language parameter,
// for having multiple languages translations in the same script context
// excecution.
// 
// IMPORTANT: the parameters "_P.saModulesUID" and "_P.saLangCodes" are not
// mandatory because, if the engine init has been done through server-side
// preloaded data unserialization, they have already been specified
// server-side during data extraction
// 
// The function loads the labels data structure according to the following
// logic:
// - if a series of dinamically added custom fields can be found in the
//   page, having ID =
//   clu.func.FW.translation.cnst.TranslationsSerializedFields_Prefix + "X"
//   (with X >= 0), then the data structure is created unserializing their
//   joint content
// - otherwise:
//     - the parameters "_P.saModulesUID" and "_P.saLangCodes" must
//       be != null, otherwise an error is thrown
//     - the data structure is loaded directly from the DB, using the same
//       function also used to load the data by the
//       clu.func.FW.translation.serverInit API
// 
// NOTE: if the function is called more than once in the same script
//       execution, or if the init is done unserializing the data previously
//       extracted server side, it will behave as follows:
//       - if it's called with the same parameters "_P.saModulesUID" and
//         "_P.saLangCodes" as the first time it was called, then it just
//         returns doing nothing
//       - if it's called with different parameters, then an exception is
//         thrown, to avoid boring hard-to-find bugs
// -------------------------------------------------------------------------
clu.func.FW.translation.clientInit = function(_P)
{
  var _L = {
    sFunctionName: 'clu.func.FW.translation.clientInit',
    oaParDescr: [{id: 'saModulesUID', defVal: null},
                 {id: 'saLangCodes', defVal: null}
                ]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  // ---------------------------------------------------------------------
  // params must be both null, or no-one
  // ---------------------------------------------------------------------
  if ((_P.saModulesUID == null || _P.saLangCodes == null)
      && _P.saModulesUID != _P.saLangCodes)
  {
    clu.func.FW.common.throwExc(_L.sFunctionName + ' -'
                              + ' the parameters _P.saModulesUID and _P.saLangCodes must be both null or no-one null');
  }
  
  // ---------------------------------------------------------------------
  // checking multiple initialization
  // ---------------------------------------------------------------------
  if (clu.func.FW.translation.func.checkMultipleInit({saModulesUID: _P.saModulesUID,
                                                      saLangCodes: _P.saLangCodes}))
  {
    return;
  }
  
  // ---------------------------------------------------------------------
  // check if there are client side fields containing preloaded serialized
  // data
  // ---------------------------------------------------------------------
  _L.sTranslationsVars_Serialized = '';
  _L.iCount = 0;
  _L.oField = nlapiGetField(clu.func.FW.translation.cnst.TranslationsSerializedFields_Prefix + _L.iCount);
  while (_L.oField != null)
  {
    // looping until the last available field
    _L.sTranslationsVars_Serialized += nlapiGetFieldValue(clu.func.FW.translation.cnst.TranslationsSerializedFields_Prefix + _L.iCount);
    _L.iCount++;
    _L.oField = nlapiGetField(clu.func.FW.translation.cnst.TranslationsSerializedFields_Prefix + _L.iCount);
  }
  // ---------------------------------------------------------------------
  if (_L.sTranslationsVars_Serialized != '')
  {
    // ---------------------------------------------------------------------
    // using preloaded serialized data to init engine
    // ---------------------------------------------------------------------
    _L.oTranslationsVars = JSON.parse(_L.sTranslationsVars_Serialized);
    clu.func.FW.translation.vars.saModulesUID = _L.oTranslationsVars.saModulesUID;
    clu.func.FW.translation.vars.saLangCodes = _L.oTranslationsVars.saLangCodes;
    clu.func.FW.translation.vars.oTranslations = _L.oTranslationsVars.oTranslations;
    clu.func.FW.translation.vars.bInitialized = true;
    clu.func.FW.translation.vars.bLoadedByServer = true;
    
    // ---------------------------------------------------------------------
    // checking compatibility with server-side preloaded initialization
    // ---------------------------------------------------------------------
    clu.func.FW.translation.func.checkMultipleInit({saModulesUID: _P.saModulesUID,
                                                    saLangCodes: _P.saLangCodes});
  }
  else
  {
    // ---------------------------------------------------------------------
    // params must be both specified
    // ---------------------------------------------------------------------
    if (_P.saModulesUID == null
        || _P.saLangCodes == null)
    {
      clu.func.FW.common.throwExc(_L.sFunctionName + ' -'
                                + ' the parameters _P.saModulesUID and _P.saLangCodes must be specified since no preloaded serialized data was found');
    }
    
    // ---------------------------------------------------------------------
    // initialize library variables, loading data from DB
    // ---------------------------------------------------------------------
    clu.func.FW.translation.vars.saModulesUID = _P.saModulesUID;
    clu.func.FW.translation.vars.saLangCodes = _P.saLangCodes;
    clu.func.FW.translation.vars.oTranslations =
            clu.func.FW.translation.func.loadTranslations({saModulesUID: _P.saModulesUID,
                                                           saLangCodes: _P.saLangCodes});
    clu.func.FW.translation.vars.bInitialized = true;
    clu.func.FW.translation.vars.bLoadedByServer = false;
  }
  // ---------------------------------------------------------------------
}

// -------------------------------------------------------------------------
// This API will serialize the engine init status to the page object
// specified (parameter "_P.oPageObj"), so that it will be automatically
// loaded client-side calling clu.func.FW.translation.clientInit.
// If the clu.func.FW.translation.serverInit is called specifying the
// _P.oPageObj parameter, this function must not be called anymore,
// otherwise an error is thrown by the platform, specifying that the added
// fields ID are duplicated
// -------------------------------------------------------------------------
clu.func.FW.translation.serverWriteToPage = function(_P)
{
  var _L = {
    sFunctionName: 'clu.func.FW.translation.serverWriteToPage',
    oaParDescr: [{id: 'oPageObj', defVal: null},
                 {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG} // UID chiamante, relativo alla FW_Func_VerboseDebug
                ]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: 'begin'
                                    + '; _P.oPageObj = ' + _P.oPageObj});
  
  if (!clu.func.FW.translation.vars.bInitialized)
  {
    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                  sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                  sTitle: _L.sFunctionName,
                                  sMsg: 'warning: engine not initialized, returning'});
    return;
  }
  
  _L.oTranslationsVars = {
    saModulesUID: clu.func.FW.translation.vars.saModulesUID,
    saLangCodes: clu.func.FW.translation.vars.saLangCodes,
    oTranslations: clu.func.FW.translation.vars.oTranslations
  };
  _L.sTranslationsVars_Serialized = JSON.stringify(_L.oTranslationsVars);
  _L.oPageObj = _P.oPageObj;
  clu.func.FW.string.chunkCallback({sString: _L.sTranslationsVars_Serialized,
                                    nSize: 90000,
                                    oCallback: function(_P) {
                                      _L.sFieldId = clu.func.FW.translation.cnst.TranslationsSerializedFields_Prefix + _P.iCount;
                                      _L.oPageObj.addField(_L.sFieldId, 'longtext', _L.sFieldId)
                                                 .setDisplayType('hidden')
                                                 .setDefaultValue(_P.sChunk);
                                    }});
  
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: 'end'});
}




// ************************************************************************************************************************
// PRIVATE FUNCTIONS
// ************************************************************************************************************************

// -------------------------------------------------------------------------
// Checks if the engine init function has already been called: in that case
// checks if the new parameters are the same as the previously used,
// otherwise it throws an error.
// 
// Returns true if the engine has already been initialized before,
// false otherwise.
// -------------------------------------------------------------------------
clu.func.FW.translation.func.checkMultipleInit = function(_P)
{
  var _L = {
    sFunctionName: 'clu.func.FW.translation.func.checkMultipleInit',
    oaParDescr: [{id: 'saModulesUID'},
                 {id: 'saLangCodes'},
                 {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG} // UID chiamante, relativo alla FW_Func_VerboseDebug
                ]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: 'begin'
                                    + '; _P.saModulesUID = ' + _P.saModulesUID
                                    + '; _P.saLangCodes = ' + _P.saLangCodes});
  
  if (clu.func.FW.translation.vars.bInitialized)
  {
    if (_P.saModulesUID == null && _P.saLangCodes == null)
    {
      // it's a client-side init, and the init has been done
      // through unserialization of server-side preloaded data
      return true;
    }
    
    // checking saModulesUID param
    if (!clu.func.FW.array.equal({oaArray1: _P.saModulesUID,
                                  oaArray2: clu.func.FW.translation.vars.saModulesUID}))
    {
      clu.func.FW.common.throwExc(_L.sFunctionName + ' -'
                                + ' multiple initialization with different params (_P.saModulesUID = [' + _P.saModulesUID.join(',') + ']'
                                + ', clu.func.FW.translation.vars.saModulesUID = [' + clu.func.FW.translation.vars.saModulesUID.join() + '])');
    }
    // checking saLangCodes param
    if (!clu.func.FW.array.equal({oaArray1: _P.saLangCodes,
                                  oaArray2: clu.func.FW.translation.vars.saLangCodes}))
    {
      clu.func.FW.common.throwExc(_L.sFunctionName + ' -'
                                + ' multiple initialization with different params (_P.saLangCodes = [' + _P.saLangCodes.join(',') + ']'
                                + ', clu.func.FW.translation.vars.saLangCodes = [' + clu.func.FW.translation.vars.saLangCodes.join() + '])');
    }
    
    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                  sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                  sTitle: _L.sFunctionName,
                                  sMsg: 'the engine has already been initialized, returning true'});
    return true;
  }
  
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: 'end, returning false'});
  return false;
}

// -------------------------------------------------------------------------
// loads the labels from DB and returns a data struct ready to be stored
// into clu.func.FW.translation.vars.oTranslations
// -------------------------------------------------------------------------
clu.func.FW.translation.func.loadTranslations = function(_P)
{
  var _L = {
    sFunctionName: 'clu.func.FW.translation.func.loadTranslations',
    oaParDescr: [{id: 'saModulesUID'},
                 {id: 'saLangCodes'},
                 {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG} // UID chiamante, relativo alla FW_Func_VerboseDebug
                ]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: 'begin'
                                    + '; _P.saModulesUID = ' + _P.saModulesUID
                                    + '; _P.saLangCodes = ' + _P.saLangCodes});
  
  if (_P.saModulesUID.length != 1
      || _P.saLangCodes.length != 1)
  {
    clu.func.FW.common.throwExc(_L.sFunctionName + ' - unimplemented: saModulesUID or saLangCodes length is != 1'
                              + ' (_P.saModulesUID = [' + _P.saModulesUID + '], _P.saLangCodes = [' + _P.saLangCodes + '])');
  }
  
  // ---------------------------------------------------------------------
  // init variables for data extraction
  // ---------------------------------------------------------------------
  _L.sModuleUID = _P.saModulesUID[0];
  _L.sLangCode = _P.saLangCodes[0];
  
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: 'params OK, going to extract data'});
  // ---------------------------------------------------------------------
  // load translations from DB
  // ---------------------------------------------------------------------
  _L.oaRst_Translation = clu.tab.FW.Translation.proxy.getRecord({sModuleUID: _L.sModuleUID,
                                                                 sLangCode: _L.sLangCode});
  
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: 'extracted records length = ' + _L.oaRst_Translation.length});
  
  // ---------------------------------------------------------------------
  // building final struct
  // ---------------------------------------------------------------------
  _L.oTranslations = {
    oMap_Modules_LblCount: {},
    oMap_ModulesLangs_LblCount: {},
    oMap_Labels: {}
  };
  for (_L.iCount = 0; _L.iCount < _L.oaRst_Translation.length; _L.iCount++)
  {
    // ---------------------------------------------------------------------
    // read values from DB
    // ---------------------------------------------------------------------
    _L.sModuleUID = _L.oaRst_Translation[_L.iCount].getValue(clu.tab.FW.Translation.fields.ModuleUID.id);
    _L.sLangCode = _L.oaRst_Translation[_L.iCount].getValue(clu.tab.FW.Translation.fields.NSLangCode.id);
    _L.sLabelUID = _L.oaRst_Translation[_L.iCount].getValue(clu.tab.FW.Translation.fields.LabelUID.id);
    _L.sTranslation = _L.oaRst_Translation[_L.iCount].getValue(clu.tab.FW.Translation.fields.Translation.id);
    _L.sModuleLang_Key = _L.sModuleUID + clu.func.FW.translation.cnst.ModuleLangSeparator + _L.sLangCode;
    
    // ---------------------------------------------------------------------
    // build oMap_Modules_LblCount member
    // ---------------------------------------------------------------------
    if (typeof(_L.oTranslations.oMap_Modules_LblCount[_L.sModuleUID]) == 'undefined')
    {
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                    sTitle: _L.sFunctionName,
                                    sMsg: 'oMap_Modules_LblCount - creating entry for module "' + _L.sModuleUID + '"'});
      _L.oTranslations.oMap_Modules_LblCount[_L.sModuleUID] = 0;
    }
    // ---------------------------------------------------------------------
    
    // ---------------------------------------------------------------------
    // build oMap_ModulesLangs_LblCount member
    // ---------------------------------------------------------------------
    if (typeof(_L.oTranslations.oMap_ModulesLangs_LblCount[_L.sModuleLang_Key]) == 'undefined')
    {
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                    sTitle: _L.sFunctionName,
                                    sMsg: 'oMap_ModulesLangs_LblCount - creating entry for module/lang pair "' + _L.sModuleLang_Key + '"'});
      _L.oTranslations.oMap_ModulesLangs_LblCount[_L.sModuleLang_Key] = 0;
    }
    // ---------------------------------------------------------------------
    
    // ---------------------------------------------------------------------
    // build oMap_Labels member
    // ---------------------------------------------------------------------
    if (typeof(_L.oTranslations.oMap_Labels[_L.sModuleUID]) == 'undefined')
    {
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                    sTitle: _L.sFunctionName,
                                    sMsg: 'oMap_Labels - creating entry for module "' + _L.sModuleUID + '"'});
      _L.oTranslations.oMap_Labels[_L.sModuleUID] = {};
    }
    // ---------------------------------------------------------------------
    if (typeof(_L.oTranslations.oMap_Labels[_L.sModuleUID][_L.sLangCode]) == 'undefined')
    {
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                    sTitle: _L.sFunctionName,
                                    sMsg: 'oMap_Labels - creating entry for module "' + _L.sModuleUID + '", lang code = "' + _L.sLangCode + '"'});
      _L.oTranslations.oMap_Labels[_L.sModuleUID][_L.sLangCode] = {};
    }
    // ---------------------------------------------------------------------
    if (typeof(_L.oTranslations.oMap_Labels[_L.sModuleUID][_L.sLangCode][_L.sLabelUID]) != 'undefined')
    {
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                    sTitle: _L.sFunctionName,
                                    sMsg: 'oMap_Labels - warning: multiple records found for'
                                        + ' _L.sModuleUID = ' + _L.sModuleUID
                                        + ', _L.sLangCode = ' + _L.sLangCode
                                        + ', _L.sLabelUID = ' + _L.sLabelUID});
    }
    else
    {
      _L.oTranslations.oMap_Modules_LblCount[_L.sModuleUID]++;
      _L.oTranslations.oMap_ModulesLangs_LblCount[_L.sModuleLang_Key]++;
    }
    // ---------------------------------------------------------------------
    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                  sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                  sTitle: _L.sFunctionName,
                                  sMsg: 'oMap_Labels - setting definitive translation'
                                      + ' _L.sModuleUID = ' + _L.sModuleUID
                                      + ', _L.sLangCode = ' + _L.sLangCode
                                      + ', _L.sLabelUID = ' + _L.sLabelUID
                                      + ', _L.sTranslation = ' + _L.sTranslation});
    _L.oTranslations.oMap_Labels[_L.sModuleUID][_L.sLangCode][_L.sLabelUID] = _L.sTranslation;
    // ---------------------------------------------------------------------
  }
  
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: 'end'
                                    + '; _L.oTranslations.oMap_Modules_LblCount = ' + JSON.stringify(_L.oTranslations.oMap_Modules_LblCount)
                                    + '; _L.oTranslations.oMap_ModulesLangs_LblCount = ' + JSON.stringify(_L.oTranslations.oMap_ModulesLangs_LblCount)});
  
  return _L.oTranslations;
}


clu.func.FW.common = new Object();

// -----------------------------------------------------------
// come la buildObjectStruct, ma utilizzata esclusivamente per
// la costruzione dell'oggetto _P all'ingresso delle funzioni
// TODO_AV: ELIMINARE IL PARAMETRO p_bRestituisciTuttiParamOriginali
// -----------------------------------------------------------
clu.func.FW.common.buildParamStruct = function(p_oOrigParamMap,
                                               p_oaParamsDescriptor,
                                               p_bRestituisciTuttiParamOriginali) {
  return clu.func.FW.common.buildObjectStruct(p_oOrigParamMap, p_oaParamsDescriptor, p_bRestituisciTuttiParamOriginali);
}

// -----------------------------------------------------------
// p_oOrigParamMap = hashtable in cui ogni coppia e' composta da:
//                        - chiave = id parametro
//                        - valore = valore parametro
// p_oaParamsDescriptor = array di Object composti ognuno da:
//                        . id = id parametro
//                        . defVal = valore di default per il parametro
//                                    (se default non specificato, il
//                                    parametro e' obbligatorio e verra'
//                                    lanciata un'eccezione se non e'
//                                    contenuto in p_oOrigParamMap)
// p_bRestituisciTuttiParamOriginali = se impostata a true, la struct
//                                    restituita conterra' anche i
//                                    membri originali presenti in
//                                    p_oOrigParamMap, ma non specificati
//                                    in p_oaParamsDescriptor
// 
// restituisce una struct simile a p_oOrigParamMap, ma con solo i
// parametri specificati in p_oaParamsDescriptor (se
// p_bRestituisciTuttiParamOriginali vale false o non e' valorizzato);
// se i parametri non obbligatori non sono stati specificati in
// p_oOrigParamMap, vengono caricati con il valore di default preso da
// p_oaParamsDescriptor
// -----------------------------------------------------------
clu.func.FW.common.buildObjectStruct = function(p_oOrigParamMap,
                                                p_oaParamsDescriptor,
                                                p_bRestituisciTuttiParamOriginali) {
  // se la funzione non ha parametri, evito che mi siano passati valori null
  if (typeof(p_oOrigParamMap) === 'undefined' || p_oOrigParamMap === null)
  {
    p_oOrigParamMap = new Object();
  }
  if (typeof(p_oaParamsDescriptor) === 'undefined' || p_oaParamsDescriptor === null)
  {
    p_oaParamsDescriptor = new Object();
  }
  
  var _L = new Object();
  _L.oReturnMap = new Object();
  
  for (_L.iCount = 0; _L.iCount < p_oaParamsDescriptor.length; _L.iCount++)
  {
    _L.oParamVal = null;

    if (typeof(p_oOrigParamMap[p_oaParamsDescriptor[_L.iCount].id]) === 'undefined')
    {
      // il parametro NON e' stato passato alla funzione: verifico se esiste un valore di default
      if (typeof(p_oaParamsDescriptor[_L.iCount].defVal) === 'undefined')
      {
        // non esiste un valore di default => errore
        clu.func.FW.common.throwExc(clu.func.FW.common.getLbl('Parametro obbligatorio non specificato') + ': ' + p_oaParamsDescriptor[_L.iCount].id
                                  + '\nPARAMS DESC: ' + clu.func.FW.debug.dumpProps({oObj: p_oaParamsDescriptor}));
      }
      
      _L.oParamVal = p_oaParamsDescriptor[_L.iCount].defVal;
    }
    else
    {
      // il parametro e' stato passato alla funzione: carico quel valore
      _L.oParamVal = p_oOrigParamMap[p_oaParamsDescriptor[_L.iCount].id];
    }
    
    // associo parametro -> valore
    _L.oReturnMap[p_oaParamsDescriptor[_L.iCount].id] = _L.oParamVal;
  }
  
  // se richiesto, aggiungo anche i membri nella struct originale,
  // ma non specificati in p_oaParamsDescriptor
  if (p_bRestituisciTuttiParamOriginali)
  {
    for (_L.sKey in p_oOrigParamMap)
    {
      if (typeof(_L.oReturnMap[_L.sKey]) === 'undefined')
      {
        _L.oReturnMap[_L.sKey] = p_oOrigParamMap[_L.sKey];
      }
    }
  }
  
  return _L.oReturnMap;
}

clu.func.FW.common.getLbl_DEPRECATED = function(p_sIdLbl) {
  return clu.func.FW.common.getLbl({sLbl: p_sIdLbl});
}

clu.func.FW.common.getLbl = function(_P) {
  // NOTA: le seguenti prime righe di codice sono utilizzate
  //       per permettere la chiamata "rapida" alla funzione
  //       (cioe' con unico parametro = ID label)
  if (typeof(_P) == 'string')
  {
    return clu.func.FW.common.getLbl_DEPRECATED(_P);
  }

  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sLbl'}, // id label da estrarre
                            {id: 'sReplace_X', defVal: null}, // prima di restituire la stringa, sostituisce tutte
                                                             // le occorrenze della stringa '__X__' con il valore
                                                             // specificato
                            {id: 'sReplace_Y', defVal: null}, // prima di restituire la stringa, sostituisce tutte
                                                             // le occorrenze della stringa '__Y__' con il valore
                                                             // specificato
                            {id: 'sReplace_Z', defVal: null}, // prima di restituire la stringa, sostituisce tutte
                                                             // le occorrenze della stringa '__Z__' con il valore
                                                             // specificato
                            {id: 'sReplace_A', defVal: null}, // prima di restituire la stringa, sostituisce tutte
                                                             // le occorrenze della stringa '__A__' con il valore
                                                             // specificato
                            {id: 'sReplace_B', defVal: null}, // prima di restituire la stringa, sostituisce tutte
                                                             // le occorrenze della stringa '__B__' con il valore
                                                             // specificato
                            {id: 'sReplace_C', defVal: null}, // prima di restituire la stringa, sostituisce tutte
                                                             // le occorrenze della stringa '__C__' con il valore
                                                             // specificato
                            {id: 'oaReplacePars', defVal: []} // prima di restituire la label, sostituisce tutti i parametri specificati;
                                                              // oaReplacePars e' array di object in cui ogni elemento e' costituito da:
                                                              //    ._find (puo' essere una normale stringa o un'espressione regolare)
                                                              //    ._replace
                                                              //    NOTA: l'underscore nei nomi dei membri e' necessario per non
                                                              //          sovrascrivere funzioni/proprieta' standard di javascript
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.sLabel = clu.func.FW.translation.translate({sLblUID: _P.sLbl});
  
  // prima di restituire la label, eseguo il replace dei parametri specificati
  for (_L.iCount_RepPars = 0; _L.iCount_RepPars < _P.oaReplacePars.length; _L.iCount_RepPars++)
  {
    _L.sLabel = _L.sLabel.replace(_P.oaReplacePars[_L.iCount_RepPars]._find,
                                  _P.oaReplacePars[_L.iCount_RepPars]._replace);
  }
  
  // eseguo il replace di '__X__'
  if (_P.sReplace_X != null)
  {
    _L.sLabel = _L.sLabel.replace(/__X__/g, _P.sReplace_X);
  }
  
  // eseguo il replace di '__Y__'
  if (_P.sReplace_Y != null)
  {
    _L.sLabel = _L.sLabel.replace(/__Y__/g, _P.sReplace_Y);
  }

  // eseguo il replace di '__Z__'
  if (_P.sReplace_Z != null)
  {
    _L.sLabel = _L.sLabel.replace(/__Z__/g, _P.sReplace_Z);
  }

  // eseguo il replace di '__A__'
  if (_P.sReplace_A != null)
  {
    _L.sLabel = _L.sLabel.replace(/__A__/g, _P.sReplace_A);
  }

  // eseguo il replace di '__B__'
  if (_P.sReplace_B != null)
  {
    _L.sLabel = _L.sLabel.replace(/__B__/g, _P.sReplace_B);
  }

  // eseguo il replace di '__C__'
  if (_P.sReplace_C != null)
  {
    _L.sLabel = _L.sLabel.replace(/__C__/g, _P.sReplace_C);
  }

  return _L.sLabel;
}

clu.func.FW.common.throwExc = function(p_sMessage, p_sCode) {
  if (!p_sCode)
    p_sCode = '-1';

  var oExc = nlapiCreateError(p_sCode, p_sMessage);
  //if (!oExc.toString)
  //{
  //  oExc.toString = function() {
  //    return this.getDetails();
  //  }
  //}
  throw oExc;
}

clu.func.FW.common.exceptionToString = function(p_oExc) {
  try {
    return p_oExc.getCode != null ? p_oExc.getCode() + ': ' + p_oExc.getDetails() : 'Error: ' + (p_oExc.message != null ? p_oExc.message : p_oExc);
  } catch (oExc1) {
    try {
      return p_oExc.toString();
    } catch (oExc2) {
      return '' + p_oExc;
    }
  }
}

clu.func.FW.common.getExceptionMessage = function(p_oExc) {
  try {
    return p_oExc.getDetails != null ? p_oExc.getDetails() : 'Error: ' + (p_oExc.message != null ? p_oExc.message : ''+p_oExc.toString());
  } catch (oExc1) {
    try {
      return p_oExc.toString();
    } catch (oExc2) {
      return '' + p_oExc;
    }
  }
}

clu.func.FW.common.getExceptionCode = function(p_oExc) {
  var sCode = '-1';
  try {
    sCode = p_oExc.getCode();
  } catch (oExc1) {
  }
  return sCode;
}

clu.func.FW.common.gestisciExcEvt = function(p_oExc, p_bDebug, p_bSuppressRethrowExc, p_bSendMailToAdmins) {
  var oExc;
  var sMsg = null;
  
  // per esecuzioni da UI
  try { alert(clu.func.FW.common.getLbl('Eccezione non gestita. Contattare l\'amministratore di sistema.')); } catch (oExc) { }
  // per esecuzioni in background
  try { nlapiLogExecution('ERROR', clu.func.FW.common.getLbl('Eccezione non gestita. Contattare l\'amministratore di sistema.'), ''); } catch (oExc) { }
  sMsg = '';
  try {
    sMsg = p_oExc.getCode != null ? p_oExc.getCode() + ': ' + p_oExc.getDetails() : 'Error: ' + (p_oExc.message != null ? p_oExc.message : p_oExc);
    //sMsg = p_oExc.getCode() + '\n' + p_oExc.getDetails();
  } catch (oExc0) {
    try {
      sMsg = clu.func.FW.debug.dumpProps({oObj: p_oExc,
                                          nRecursionMaxLevel: 0,
                                          bLogOnServer: true,
                                          sLogLevel: 'ERROR'});
    } catch (oExc1) {
      try {
        sMsg = p_oExc.toString();
      } catch (oExc2) {
        try {
          sMsg = p_oExc.stackTrace.toString();
        } catch (oExc3) {
          try {
            sMsg = p_oExc.stackTrace;
          } catch (oExc4) {
            sMsg = null;
          }
        }
      }
    }
  }
  if (sMsg == null || sMsg == 'undefined')
  {
    sMsg = 'unknown exception';
  }
  nlapiLogExecution('ERROR', 'exception details', sMsg);
  
  if (p_bSendMailToAdmins)
  {
    var sEmailSubject = 'unhandled exception';
    try { sEmailSubject += ', in execution context = ' + nlapiGetContext().getExecutionContext(); } catch (oExc) { }
    try { sEmailSubject += ', in script ID = ' + nlapiGetContext().getScriptId(); } catch (oExc) { }
    try { sEmailSubject += ', in deployment ID = ' + nlapiGetContext().getDeploymentId(); } catch (oExc) { }
    clu.func.FW.email.sendEmailToAdmins({sSubject: sEmailSubject,
                                         sMessage: sMsg});
  }

  if (typeof(p_bDebug) !== 'undefined' && p_bDebug === true)
  {
    // per esecuzioni da UI
    try {
      clu.func.FW.debug.dumpProps({oObj: p_oExc,
                                   nRecursionMaxLevel: 1,
                                   bLogOnClient: true});
    } catch (oExc) {
      // do nothing
    }
  }

  if (!p_bSuppressRethrowExc)
  {
    // rilancio eccezione
    clu.func.FW.common.throwExc('unhandled error');
  }
}

clu.func.FW.common.gestisciExcSchTask = function(p_oExc, p_bDebug) {
  clu.func.FW.common.gestisciExcEvt(p_oExc, p_bDebug, true, true);
}

// funzione init per il framework, da richiamare all'inizio di qualisasi
// funzione evento (tranne per quelli client, per cui chiamare solo in PageInit)
clu.func.FW.common.init__ALREADY_INVOKED = false;
clu.func.FW.common.init = function() {
  if (clu.func.FW.common.init__ALREADY_INVOKED)
  {
    return;
  }
  
  clu.func.FW.common.initDbgStruct();
  clu.func.FW.common.init__ALREADY_INVOKED = true;
}

// inizializza la struttura clu.cnst.debug
// tutti i parametri sono utilizzati dalla ricorsione,
// quindi occorre chiamarla senza arguments
clu.func.FW.common.initDbgStruct = function(p_oCurrNode, p_baConvAll) {
  if (!p_oCurrNode)
  {
    p_oCurrNode = clu.cnst.debug;
  }
  
  var bConvAllTrue = false;
  if (typeof(p_oCurrNode.all) !== 'undefined')
  {
    if (p_oCurrNode.all === true)
    {
      //nlapiLogExecution('DEBUG', 'clu.func.FW.common.initDbgStruct -> p_oCurrNode.all=true', '');
      bConvAllTrue = true;
    }
  }
  var bConvAllFalse = false;
  if (typeof(p_oCurrNode.none) !== 'undefined')
  {
    if (p_oCurrNode.none === true)
    {
      //nlapiLogExecution('DEBUG', 'clu.func.FW.common.initDbgStruct -> p_oCurrNode.none=true', '');
      bConvAllFalse = true;
    }
  }
  if (p_baConvAll != null)
  {
    if (p_baConvAll[0])
    {
      //nlapiLogExecution('DEBUG', 'clu.func.FW.common.initDbgStruct -> p_baConvAll[0]=true', '');
      bConvAllTrue = true;
    }
    if (p_baConvAll[1])
    {
      //nlapiLogExecution('DEBUG', 'clu.func.FW.common.initDbgStruct -> p_baConvAll[1]=true', '');
      bConvAllFalse = true;
    }
  }
  
  for (var sCurrIndex in p_oCurrNode)
  {
    // puo' essere un object o un boolean
    if (typeof(p_oCurrNode[sCurrIndex]) === 'object')
    {
      //nlapiLogExecution('DEBUG', 'clu.func.FW.common.initDbgStruct -> scendo di un livello di ricorsione', '');
      // ricorsione
      p_oCurrNode[sCurrIndex] = clu.func.FW.common.initDbgStruct(p_oCurrNode[sCurrIndex], new Array(bConvAllTrue, bConvAllFalse));
    }
    else if (typeof(p_oCurrNode[sCurrIndex]) === 'boolean' && (bConvAllTrue || bConvAllFalse))
    {
      //nlapiLogExecution('DEBUG', 'clu.func.FW.common.initDbgStruct -> analizzo elemento corrente: ' + sCurrIndex + '=' + p_oCurrNode[sCurrIndex], '');

      if (bConvAllTrue)
        p_oCurrNode[sCurrIndex] = true;
      else if (bConvAllFalse)
        p_oCurrNode[sCurrIndex] = false;

      //nlapiLogExecution('DEBUG', 'clu.func.FW.common.initDbgStruct -> elemento corrente analizzato: ' + sCurrIndex + '=' + p_oCurrNode[sCurrIndex], '');
    }
    else
    {
      //nlapiLogExecution('DEBUG', 'clu.func.FW.common.initDbgStruct -> qualcosa non va: ' + p_oCurrNode[sCurrIndex] + '=' + typeof(p_oCurrNode[sCurrIndex]), '');
      // do nothing
    }
  }
  
  //nlapiLogExecution('DEBUG', 'clu.func.FW.common.initDbgStruct -> salgo di un livello di ricorsione', '');
  return p_oCurrNode;
}

clu.func.FW.common.isNull = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oObj2Check'});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  if (_P.oObj2Check === null && _P.oObj2Check !== '' && _P.oObj2Check !== 0)
  {
    return true;
  }
  
  return false;
}

clu.func.FW.common.getAllColsIdFromTabStruct = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oTabStruct'});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.saAllColsId = new Array();
  
  for (_L.sColIdx in _P.oTabStruct)
  {
    _L.saAllColsId.push(_P.oTabStruct[_L.sColIdx].id);
  }
  
  return _L.saAllColsId;
}


//// =====================================================================
//// (RI)DEFINIZIONE DI ALCUNE FUNZIONI SU OGGETTI JS / NS
//// =====================================================================
//if (!nlobjResponse.prototype.toString)
//{
//  nlobjResponse.prototype.toString = function()
//  {
//    var sToString = 'HTTP ' + this.getCode() + '\r\n';
//    var saHeaders = this.getAllHeaders();
//    for (var iCount_Headers = 0; iCount_Headers < saHeaders.length; iCount_Headers++)
//    {
//      var saHeadersValues = this.getHeaders(saHeaders[iCount_Headers]);
//      for (var iCount_HeadersValues = 0; iCount_HeadersValues < saHeadersValues.length; iCount_HeadersValues++)
//      {
//        sToString += saHeaders[iCount_Headers] + ': ' + saHeadersValues[iCount_HeadersValues] + '\r\n';
//      }
//    }
//
//    sToString += '\r\n' + this.getBody();
//    
//    return sToString;
//  };
//}




// =====================================================================
// FUNZIONI DA DEFINIRE MEGLIO
// =====================================================================
// -------------------------------------------------------
// al momento viene utilizzata in tutti qegli script che non
// hanno un parametro specifico di VerboseDebug, quindi
// caricano la varibile .bVerboseDebug con il valore
// restituito da questa funzione
// -------------------------------------------------------
clu.func.FW.common.getGlobalVerboseDebug = function()
{
  var _L = new Object();
  
  return clu.func.FW.common.isCluAdminEmail(nlapiGetContext().getEmail());
}
// -------------------------------------------------------
// restituisce true se l'indirizzo email specificato e' tra
// quelli "global admin"
// -------------------------------------------------------
clu.func.FW.common.isCluAdminEmail = function(p_sEmail)
{
  var _L = new Object();
  
  _L.sEmail = p_sEmail;
  if (!_L.sEmail)
  {
    _L.sEmail = '';
  }
  
  return ((_L.sEmail.indexOf('@clustin.com') > 0) || (_L.sEmail.indexOf('@glowest.it') > 0));
}

clu.cnst.IL = {};
clu.func.IL = {};
clu.tab.IL = {};
clu.form.IL = {};
clu.proc.IL = {};
clu.wiz.IL = {};
clu.por.IL = {};
clu.sui.IL = {};
clu.upd.IL = {};
clu.entfld.IL = {};
clu.itemfld.IL = {};
clu.tranbodyfld.IL = {};
clu.trancolfld.IL = {};
clu.otherfld.IL = {};
clu.inst.IL = {};


// ----------------------------------------------------------
// ALTRE COSTANTI
// ----------------------------------------------------------
clu.cnst.debug.IL = {};
clu.cnst.debug.IL.all = false;
clu.cnst.debug.IL.none = false;
clu.cnst.debug.IL.Transaction = true;
clu.cnst.debug.IL.Entity = true;
clu.cnst.debug.IL.SalesTaxItem = true;
clu.cnst.debug.IL.WizardBankFlows = true;
clu.cnst.debug.IL.WizardOutstandingDebt = true;
clu.cnst.debug.IL.WizardVatSettlement = true;
clu.cnst.debug.IL.WizardBillSalesOrders = true;
clu.cnst.debug.IL.WizardBlacklist = true;
clu.cnst.debug.IL.WizardWhtDeclaration = true;
clu.cnst.debug.IL.WizardAnnualTranDecl = true;
clu.cnst.debug.IL.WizardIntra = true;
clu.cnst.debug.IL.BSReclassification = true;
clu.cnst.debug.IL.SuiPrinBalanceSheet = true;
// ----------------------------------------------------------
// SOVRASCRITTURA COSTANTI ALTRI LIVELLI
// ----------------------------------------------------------
clu.cnst.loadLabels = false;



// ----------------------------------------------------------
// CUSTOM ENTITY FIELDS
// ----------------------------------------------------------
clu.entfld.IL.FiscalCode = {};
clu.entfld.IL.FiscalCode.id = 'custentity_clu_il1';
clu.entfld.IL.BankDetails = {};
clu.entfld.IL.BankDetails.id = 'custentity_clu_il2';
clu.entfld.IL.SubjectToVAT = {};
clu.entfld.IL.SubjectToVAT.id = 'custentity_clu_il3';
clu.entfld.IL.LastName_LR = {};
clu.entfld.IL.LastName_LR.id = 'custentity_clu_il7';
clu.entfld.IL.FirstName_LR = {};
clu.entfld.IL.FirstName_LR.id = 'custentity_clu_il8';
clu.entfld.IL.FiscalCode_LR = {};
clu.entfld.IL.FiscalCode_LR.id = 'custentity_clu_il9';
clu.entfld.IL.Gender_LR = {};
clu.entfld.IL.Gender_LR.id = 'custentity_clu_il4';
clu.entfld.IL.PlaceOfBirth_LR = {};
clu.entfld.IL.PlaceOfBirth_LR.id = 'custentity_clu_il6';
clu.entfld.IL.DateOfBirth_LR = {};
clu.entfld.IL.DateOfBirth_LR.id = 'custentity_clu_il5';
clu.entfld.IL.CompanyBank = {};
clu.entfld.IL.CompanyBank.id = 'custentity_clu_il12';
// Campi per discriminare form individual o company
clu.entfld.IL.DefaultFormCompany = {};
clu.entfld.IL.DefaultFormCompany.id = 'custentity_clu_il10';
clu.entfld.IL.DefaultFormIndividual = {};
clu.entfld.IL.DefaultFormIndividual.id = 'custentity_clu_il11';
//Fields to the representative of the company
clu.entfld.IL.IsRepresentativeOfCompany = {};
clu.entfld.IL.IsRepresentativeOfCompany.id = 'custentity_clu_il18';
clu.entfld.IL.PositionCode_ROC = {};
clu.entfld.IL.PositionCode_ROC.id = 'custentity_clu_il19';
clu.entfld.IL.StartDateOfProcedure_ROC = {};
clu.entfld.IL.StartDateOfProcedure_ROC.id = 'custentity_clu_il20';
clu.entfld.IL.EndDateOfProcedure_ROC = {};
clu.entfld.IL.EndDateOfProcedure_ROC.id = 'custentity_clu_il21';
clu.entfld.IL.PositionCodeDescription_ROC = {};
clu.entfld.IL.PositionCodeDescription_ROC.id = 'custentity_clu_il22';
clu.entfld.IL.EditableByAdmin = {};
clu.entfld.IL.EditableByAdmin.id = 'custentity_clu_il23';
clu.entfld.IL.EntityBank = {};
clu.entfld.IL.EntityBank.id = 'custentity_clu_il24';
clu.entfld.IL.PaymentMethodExt = {};
clu.entfld.IL.PaymentMethodExt.id = 'custentity_clu_il25';
clu.entfld.IL.BankFlowAuthorisation = {};
clu.entfld.IL.BankFlowAuthorisation.id = 'custentity_clu_il26';
clu.entfld.IL.BankFlowNotificationEmail = {};
clu.entfld.IL.BankFlowNotificationEmail.id = 'custentity_clu_il27';
clu.entfld.IL.IncludeInIntrastatDeclaration = {};
clu.entfld.IL.IncludeInIntrastatDeclaration.id = 'custentity_clu_il28';
clu.entfld.IL.isIndividualCompany = {};
clu.entfld.IL.isIndividualCompany.id = 'custentity_clu_il_is_individual_company';
clu.entfld.IL.excludeFromSpesometro = {};
clu.entfld.IL.excludeFromSpesometro.id = 'custentity_clu_il_excludefromspesometro';
clu.entfld.IL.tipologiaReddWht = {};
clu.entfld.IL.tipologiaReddWht.id = 'custentity_clu_il_tipologiareddwht';
clu.entfld.IL.isShippingCarrier = {};
clu.entfld.IL.isShippingCarrier.id = 'custentity_clu_il_is_shipping_carrier';
clu.entfld.IL.thirdIntEoriCode = {};
clu.entfld.IL.thirdIntEoriCode.id = 'custentity_clu_il_thirdint_eoricode';
clu.entfld.IL.thirdIntLastName = {};
clu.entfld.IL.thirdIntLastName.id = 'custentity_clu_il_thirdint_lastname';
clu.entfld.IL.thirdIntName = {};
clu.entfld.IL.thirdIntName.id = 'custentity_clu_il_thirdint_name';
clu.entfld.IL.thirdIntCompanyName = {};
clu.entfld.IL.thirdIntCompanyName.id = 'custentity_clu_il_thirdint_companyname';
clu.entfld.IL.thirdIntFiscalCode = {};
clu.entfld.IL.thirdIntFiscalCode.id = 'custentity_clu_il_thirdint_fiscalcode';
clu.entfld.IL.thirdIntVatRegNum = {};
clu.entfld.IL.thirdIntVatRegNum.id = 'custentity_clu_il_thirdint_vatregnumber';
clu.entfld.IL.thirdIntCountry = {};
clu.entfld.IL.thirdIntCountry.id = 'custentity_clu_il_thirdint_country';
clu.entfld.IL.fiscalReportLastName = {};
clu.entfld.IL.fiscalReportLastName.id = 'custentity_clu_il_fiscalrepr_last_name';
clu.entfld.IL.fiscalReportName = {};
clu.entfld.IL.fiscalReportName.id = 'custentity_clu_il_fiscalrepr_name';
clu.entfld.IL.fiscalReportCompanyName = {};
clu.entfld.IL.fiscalReportCompanyName.id = 'custentity_clu_il_fiscalrepr_companyname';
clu.entfld.IL.fiscalReportVatRegNum = {};
clu.entfld.IL.fiscalReportVatRegNum.id = 'custentity_clu_il_fiscalrepres_vatregnum';
clu.entfld.IL.stableOrganizationCountry = {};
clu.entfld.IL.stableOrganizationCountry.id = 'custentity_clu_il_stable_org_country';
clu.entfld.IL.stableOrganizationState = {};
clu.entfld.IL.stableOrganizationState.id = 'custentity_clu_il_stable_org_state';
clu.entfld.IL.stableOrganizationZip = {};
clu.entfld.IL.stableOrganizationZip.id = 'custentity_clu_il_stable_org_zip';
clu.entfld.IL.stableOrganizationCity = {};
clu.entfld.IL.stableOrganizationCity.id = 'custentity_clu_il_stable_org_city';
clu.entfld.IL.stableOrganizationAddress = {};
clu.entfld.IL.stableOrganizationAddress.id = 'custentity_clu_il_stable_org_address';
clu.entfld.IL.subjectToETransaction = {};
clu.entfld.IL.subjectToETransaction.id = 'custentity_clu_il_subject_to_etrans';
clu.entfld.IL.thirdIntermediate = {};
clu.entfld.IL.thirdIntermediate.id = 'custentity_clu_il_is_thirdintermediate';
clu.entfld.IL.fiscalRepresentative = {};
clu.entfld.IL.fiscalRepresentative.id = 'custentityclu_il_fiscal_representative';
clu.entfld.IL.stableOrganization = {};
clu.entfld.IL.stableOrganization.id = 'custentity_clu_il_stable_organization';
clu.entfld.IL.pec = {};
clu.entfld.IL.pec.id = 'custentity_clu_il_pec';
clu.entfld.IL.dontShowVatOnPrint = {};
clu.entfld.IL.dontShowVatOnPrint.id = 'custentity_clu_il_donotshowvat';
clu.entfld.IL.SDICode = {};
clu.entfld.IL.SDICode.id = 'custentity_clu_il_sdi_code';
clu.entfld.IL.EROICode = {};
clu.entfld.IL.EROICode.id = 'custentity_il_eori_code';
clu.entfld.IL.IPACode = {};
clu.entfld.IL.IPACode.id = 'custentity_clu_il_ipa_code';
clu.entfld.IL.vandorCategoryExt = {};
clu.entfld.IL.vandorCategoryExt.id = 'custentity_clu_aa1';
clu.entfld.IL.isCustomsVendor = {};
clu.entfld.IL.isCustomsVendor.id = 'custentity_clu_aa2';
clu.entfld.IL.ribaPayment = {};
clu.entfld.IL.ribaPayment.id = 'custentity_clu_il13';



// ----------------------------------------------------------
// CUSTOM ITEM FIELDS
// ----------------------------------------------------------
clu.itemfld.IL.GoodsServices = {};
clu.itemfld.IL.GoodsServices.id = 'custitem_clu_il1';
clu.itemfld.IL.CommodityServiceCode = {};
clu.itemfld.IL.CommodityServiceCode.id = 'custitem_clu_il2';
clu.itemfld.IL.IntrastatSuppUnitConvFactor = {};
clu.itemfld.IL.IntrastatSuppUnitConvFactor.id = 'custitem_clu_il3';
clu.itemfld.IL.ProductionPlace = {};
clu.itemfld.IL.ProductionPlace.id = 'custitem_clu_il4';



// ----------------------------------------------------------
// CUSTOM TRANSACTION BODY FIELDS
// ----------------------------------------------------------
clu.tranbodyfld.IL.FiscalCode = {};
clu.tranbodyfld.IL.FiscalCode.id = 'custbody_clu_il1';
clu.tranbodyfld.IL.DueDates = {};
clu.tranbodyfld.IL.DueDates.id = 'custbody_clu_il5';
clu.tranbodyfld.IL.DueDates_SerializedJSON = {};
clu.tranbodyfld.IL.DueDates_SerializedJSON.id = 'custbody_clu_il77';
clu.tranbodyfld.IL.ReferenceDate = {};
clu.tranbodyfld.IL.ReferenceDate.id = 'custbody_clu_il7';
clu.tranbodyfld.IL.ReferenceNum = {};
clu.tranbodyfld.IL.ReferenceNum.id = 'custbody_clu_il8';
clu.tranbodyfld.IL.ProgressiveNumWithinYear = {};
clu.tranbodyfld.IL.ProgressiveNumWithinYear.id = 'custbody_clu_il6';
clu.tranbodyfld.IL.IsDeliveryNote = {};
clu.tranbodyfld.IL.IsDeliveryNote.id = 'custbody_clu_il9';
clu.tranbodyfld.IL.IsShippingInvoice = {};
clu.tranbodyfld.IL.IsShippingInvoice.id = 'custbody_clu_il15';
clu.tranbodyfld.IL.RelatedDeliveryNotes = {};
clu.tranbodyfld.IL.RelatedDeliveryNotes.id = 'custbody_clu_il17';
clu.tranbodyfld.IL.CreditRelatedTransactions = {};
clu.tranbodyfld.IL.CreditRelatedTransactions.id = 'custbody_clu_il18';
clu.tranbodyfld.IL.RelatedDeliveryNotes_Print = {};
clu.tranbodyfld.IL.RelatedDeliveryNotes_Print.id = 'custbody_clu_il19';
clu.tranbodyfld.IL.TaxSummary = {};
clu.tranbodyfld.IL.TaxSummary.id = 'custbody_clu_il20';
clu.tranbodyfld.IL.TaxSummary_Serialized = {};
clu.tranbodyfld.IL.TaxSummary_Serialized.id = 'custbody_clu_il71';
clu.tranbodyfld.IL.IsECPurchase = {};
clu.tranbodyfld.IL.IsECPurchase.id = 'custbody_clu_il21';
clu.tranbodyfld.IL.IsNonECPurchase = {};
clu.tranbodyfld.IL.IsNonECPurchase.id = 'custbody_clu_il22';
clu.tranbodyfld.IL.Vendor_NonNationalPurchase = {};
clu.tranbodyfld.IL.Vendor_NonNationalPurchase.id = 'custbody_clu_il23';
clu.tranbodyfld.IL.Terms_Custom = {};
clu.tranbodyfld.IL.Terms_Custom.id = 'custbody_clu_il24';
clu.tranbodyfld.IL.IsECVendCred = {};
clu.tranbodyfld.IL.IsECVendCred.id = 'custbody_clu_il25';
clu.tranbodyfld.IL.IsNonECVendCred = {};
clu.tranbodyfld.IL.IsNonECVendCred.id = 'custbody_clu_il26';
clu.tranbodyfld.IL.EntityBank = {};
clu.tranbodyfld.IL.EntityBank.id = 'custbody_clu_il27';
clu.tranbodyfld.IL.CompanyBank = {};
clu.tranbodyfld.IL.CompanyBank.id = 'custbody_clu_il28';
clu.tranbodyfld.IL.IsRevChTransaction = {};
clu.tranbodyfld.IL.IsRevChTransaction.id = 'custbody_clu_il29';
clu.tranbodyfld.IL.MasterTranOfRevChGroup = {};
clu.tranbodyfld.IL.MasterTranOfRevChGroup.id = 'custbody_clu_il30';
clu.tranbodyfld.IL.Weight_Kg = {};
clu.tranbodyfld.IL.Weight_Kg.id = 'custbody_clu_il12';
clu.tranbodyfld.IL.NumberOfPackages = {};
clu.tranbodyfld.IL.NumberOfPackages.id = 'custbody_clu_il11';
clu.tranbodyfld.IL.TransportReason = {};
clu.tranbodyfld.IL.TransportReason.id = 'custbody_clu_il10';
clu.tranbodyfld.IL.VatSettlement = {};
clu.tranbodyfld.IL.VatSettlement.id = 'custbody_clu_il31';
clu.tranbodyfld.IL.ReverseChargeSchedTaskRef = {};
clu.tranbodyfld.IL.ReverseChargeSchedTaskRef.id = 'custbody_clu_il32';
clu.tranbodyfld.IL.ReverseChargeProcessing = {};
clu.tranbodyfld.IL.ReverseChargeProcessing.id = 'custbody_clu_il33';
clu.tranbodyfld.IL.NotificationMessages = {};
clu.tranbodyfld.IL.NotificationMessages.id = 'custbody_clu_il34';
clu.tranbodyfld.IL.IsCustomsBillOfEntry = {};
clu.tranbodyfld.IL.IsCustomsBillOfEntry.id = 'custbody_clu_il36';
clu.tranbodyfld.IL.SenderVendor = {};
clu.tranbodyfld.IL.SenderVendor.id = 'custbody_clu_il37';
clu.tranbodyfld.IL.CustomsBillOfEntryRef = {};
clu.tranbodyfld.IL.CustomsBillOfEntryRef.id = 'custbody_clu_il38';
clu.tranbodyfld.IL.DueDate_Custom = {};
clu.tranbodyfld.IL.DueDate_Custom.id = 'custbody_clu_il39';
clu.tranbodyfld.IL.DueDates_Serialized = {};
clu.tranbodyfld.IL.DueDates_Serialized.id = 'custbody_clu_il40';
clu.tranbodyfld.IL.ExcludeFromIALScripts_OnCreate = {};
clu.tranbodyfld.IL.ExcludeFromIALScripts_OnCreate.id = 'custbody_clu_il41';
clu.tranbodyfld.IL.ExcludeFromIALScripts_OnOther = {};
clu.tranbodyfld.IL.ExcludeFromIALScripts_OnOther.id = 'custbody_clu_il43';
clu.tranbodyfld.IL.ExcludeFromProtocolSearch = {};
clu.tranbodyfld.IL.ExcludeFromProtocolSearch.id = 'custbody_clu_il42';
clu.tranbodyfld.IL.ExcludeFromAnnualTranDecl = {};
clu.tranbodyfld.IL.ExcludeFromAnnualTranDecl.id = 'custbody_clu_il58';
clu.tranbodyfld.IL.ExcludeFromIntrastat = {};
clu.tranbodyfld.IL.ExcludeFromIntrastat.id = 'custbody_clu_il72';
clu.tranbodyfld.IL.ExcludeFromBlacklist = {};
clu.tranbodyfld.IL.ExcludeFromBlacklist.id = 'custbody_clu_il78';
clu.tranbodyfld.IL.TransactionCounterLink = {};
clu.tranbodyfld.IL.TransactionCounterLink.id = 'custbody_clu_il44';
clu.tranbodyfld.IL.EntityLastName = {};
clu.tranbodyfld.IL.EntityLastName.id = 'custbody_clu_il49';
clu.tranbodyfld.IL.EntityFirstName = {};
clu.tranbodyfld.IL.EntityFirstName.id = 'custbody_clu_il50';
clu.tranbodyfld.IL.EntityCompanyName = {};
clu.tranbodyfld.IL.EntityCompanyName.id = 'custbody_clu_il51';
clu.tranbodyfld.IL.EntityIsPerson = {};
clu.tranbodyfld.IL.EntityIsPerson.id = 'custbody_clu_il52';
clu.tranbodyfld.IL.EntityBillingCountryCode = {};
clu.tranbodyfld.IL.EntityBillingCountryCode.id = 'custbody_clu_il48';
clu.tranbodyfld.IL.EntityBillingCity = {};
clu.tranbodyfld.IL.EntityBillingCity.id = 'custbody_clu_il53';
clu.tranbodyfld.IL.EntityBillingAddress1 = {};
clu.tranbodyfld.IL.EntityBillingAddress1.id = 'custbody_clu_il54';
clu.tranbodyfld.IL.EntityBillingAddress2 = {};
clu.tranbodyfld.IL.EntityBillingAddress2.id = 'custbody_clu_il55';
clu.tranbodyfld.IL.EntityTaxRegNumber = {};
clu.tranbodyfld.IL.EntityTaxRegNumber.id = 'custbody_clu_il47';
clu.tranbodyfld.IL.EntityDateOfBirth_LR = {};
clu.tranbodyfld.IL.EntityDateOfBirth_LR.id = 'custbody_clu_il56';
clu.tranbodyfld.IL.EntityPlaceOfBirth_LR = {};
clu.tranbodyfld.IL.EntityPlaceOfBirth_LR.id = 'custbody_clu_il57';
clu.tranbodyfld.IL.ExcludeFromVatReports = {};
clu.tranbodyfld.IL.ExcludeFromVatReports.id = 'custbody_clu_il45';
clu.tranbodyfld.IL.ExcludeFromGeneralLedger = {};
clu.tranbodyfld.IL.ExcludeFromGeneralLedger.id = 'custbody_clu_il46';
clu.tranbodyfld.IL.PaymentMethodExt = {};
clu.tranbodyfld.IL.PaymentMethodExt.id = 'custbody_clu_il59';
clu.tranbodyfld.IL.PaymentMethodTypeUID = {};
clu.tranbodyfld.IL.PaymentMethodTypeUID.id = 'custbody_clu_il60';
clu.tranbodyfld.IL.SDDMandate = {};
clu.tranbodyfld.IL.SDDMandate.id = 'custbody_clu_il61';
clu.tranbodyfld.IL.SDDMandateDateOfSignature = {};
clu.tranbodyfld.IL.SDDMandateDateOfSignature.id = 'custbody_clu_il62';
clu.tranbodyfld.IL.SDDMandateExpiryDate = {};
clu.tranbodyfld.IL.SDDMandateExpiryDate.id = 'custbody_clu_il63';
clu.tranbodyfld.IL.SDDMandateSequenceTypeUID = {};
clu.tranbodyfld.IL.SDDMandateSequenceTypeUID.id = 'custbody_clu_il64';
clu.tranbodyfld.IL.PaymentMethodIsIncoming = {};
clu.tranbodyfld.IL.PaymentMethodIsIncoming.id = 'custbody_clu_il65';
clu.tranbodyfld.IL.CIG = {};
clu.tranbodyfld.IL.CIG.id = 'custbody_clu_il66';
clu.tranbodyfld.IL.CIGCode = {};
clu.tranbodyfld.IL.CIGCode.id = 'custbody_clu_il68';
clu.tranbodyfld.IL.CUP = {};
clu.tranbodyfld.IL.CUP.id = 'custbody_clu_il67';
clu.tranbodyfld.IL.CUPCode = {};
clu.tranbodyfld.IL.CUPCode.id = 'custbody_clu_il69';
clu.tranbodyfld.IL.IsETransaction = {};
clu.tranbodyfld.IL.IsETransaction.id = 'custbody_clu_il70';
clu.tranbodyfld.IL.IsVatMossTransaction = {};
clu.tranbodyfld.IL.IsVatMossTransaction.id = 'custbody_clu_il79';
clu.tranbodyfld.IL.IntrastatTransportMode = {};
clu.tranbodyfld.IL.IntrastatTransportMode.id = 'custbody_clu_il73';
clu.tranbodyfld.IL.IntrastatStatValueCorrection = {};
clu.tranbodyfld.IL.IntrastatStatValueCorrection.id = 'custbody_clu_il74';
clu.tranbodyfld.IL.NumberingProcessing = {};
clu.tranbodyfld.IL.NumberingProcessing.id = 'custbody_clu_il75';
clu.tranbodyfld.IL.IncludeInIntrastatDeclaration = {};
clu.tranbodyfld.IL.IncludeInIntrastatDeclaration.id = 'custbody_clu_il76';
clu.tranbodyfld.IL.whtRegimeMinimi = {};
clu.tranbodyfld.IL.whtRegimeMinimi.id = 'custbody_clu_il_includewhtifescluded';
clu.tranbodyfld.IL.dontShowVatOnPrint = {};
clu.tranbodyfld.IL.dontShowVatOnPrint.id = 'custbody_clu_il_donotshowvat';
clu.tranbodyfld.IL.tipologiaRedditualeWht = {};
clu.tranbodyfld.IL.tipologiaRedditualeWht.id = 'custbody_clu_il_tipologiareddwht';
clu.tranbodyfld.IL.descriptionOfGoods = {};
clu.tranbodyfld.IL.descriptionOfGoods.id = 'custbody_clu_il13';
clu.tranbodyfld.IL.shipHour = {};
clu.tranbodyfld.IL.shipHour.id = 'custbody_clu_il14';
clu.tranbodyfld.IL.subjectToStamp = {};
clu.tranbodyfld.IL.subjectToStamp.id = 'custbody_clu_il_subject_to_stamp';
clu.tranbodyfld.IL.admionistratorReference = {};
clu.tranbodyfld.IL.admionistratorReference.id = 'custbody_il_riferim_amministrazione';
clu.tranbodyfld.IL.SDICode = {};
clu.tranbodyfld.IL.SDICode.id = 'custbody_clu_il_sdi_code';
clu.tranbodyfld.IL.IPACode = {};
clu.tranbodyfld.IL.IPACode.id = 'custbody_clu_il_ipa_code';
clu.tranbodyfld.IL.lastETransaction = {};
clu.tranbodyfld.IL.lastETransaction.id = 'custbody_clu_il_last_etransaction';
clu.tranbodyfld.IL.alreadyPrinted = {};
clu.tranbodyfld.IL.alreadyPrinted.id = 'custbody_clu_il_is_already_printed';
clu.tranbodyfld.IL.shippingCarrier = {};
clu.tranbodyfld.IL.shippingCarrier.id = 'custbody_clu_il_shipping_carrier';
clu.tranbodyfld.IL.iban = {};
clu.tranbodyfld.IL.iban.id = 'custbody_clu_il4';
clu.tranbodyfld.IL.formatDetails = {};
clu.tranbodyfld.IL.formatDetails.id = 'custbody_clu_il3';
clu.tranbodyfld.IL.bankDetails = {};
clu.tranbodyfld.IL.bankDetails.id = 'custbody_clu_il2';
clu.tranbodyfld.IL.relatedDueDate = {};
clu.tranbodyfld.IL.relatedDueDate.id = 'custbody_clu_il16';
clu.tranbodyfld.IL.isCreatedFromTransferOrder = {};
clu.tranbodyfld.IL.isCreatedFromTransferOrder.id = 'custbody_clu_il_iscreatedfromto';
clu.tranbodyfld.IL.vendorCategoryExt = {};
clu.tranbodyfld.IL.vendorCategoryExt.id = 'custbody_clu_aa1';



// ----------------------------------------------------------
// CUSTOM TRANSACTION COLUMN FIELDS
// ----------------------------------------------------------
clu.trancolfld.IL.TotalVATRate = {};
clu.trancolfld.IL.TotalVATRate.id = 'custcol_clu_il1';
clu.trancolfld.IL.VATNonDeductiblePart = {};
clu.trancolfld.IL.VATNonDeductiblePart.id = 'custcol_clu_il2';
clu.trancolfld.IL.DeductibleVATRate = {};
clu.trancolfld.IL.DeductibleVATRate.id = 'custcol_clu_il4';
clu.trancolfld.IL.VATBaseAmount = {};
clu.trancolfld.IL.VATBaseAmount.id = 'custcol_clu_il3';
clu.trancolfld.IL.IntrastatDeclaration = {};
clu.trancolfld.IL.IntrastatDeclaration.id = 'custcol_clu_il5';
clu.trancolfld.IL.IntrastatRow = {};
clu.trancolfld.IL.IntrastatRow.id = 'custcol_clu_il6';



// ----------------------------------------------------------
// CUSTOM OTHER FIELDS
// ----------------------------------------------------------
clu.otherfld.IL.TotalVATRate = {};
clu.otherfld.IL.TotalVATRate.id = 'custrecord_clu_il1';
clu.otherfld.IL.VATNonDeductiblePart = {};
clu.otherfld.IL.VATNonDeductiblePart.id = 'custrecord_clu_il2';
clu.otherfld.IL.DeductibleVATRate = {};
clu.otherfld.IL.DeductibleVATRate.id = 'custrecord_clu_il16';
clu.otherfld.IL.NonECCode = {};
clu.otherfld.IL.NonECCode.id = 'custrecord_clu_il15';
clu.otherfld.IL.TaxFree = {};
clu.otherfld.IL.TaxFree.id = 'custrecord_clu_il17';
clu.otherfld.IL.CashBasisVATCode = {}; // Tax Code
clu.otherfld.IL.CashBasisVATCode.id = 'custrecord_clu_il18';
clu.otherfld.IL.BlacklistTaxType = {}; // Tax Code
clu.otherfld.IL.BlacklistTaxType.id = 'custrecord_clu_il37';
clu.otherfld.IL.AnnualTranDeclTaxType = {}; // Tax Code
clu.otherfld.IL.AnnualTranDeclTaxType.id = 'custrecord_clu_il41';
clu.otherfld.IL.GoodsServices = {};
clu.otherfld.IL.GoodsServices.id = 'custrecord_clu_il20';
clu.otherfld.IL.FiscalCode = {}; // Subsidiary
clu.otherfld.IL.FiscalCode.id = 'custrecord_clu_il21';
clu.otherfld.IL.ATECOActivityCode	  = {}; // Subsidiary
clu.otherfld.IL.ATECOActivityCode.id = 'custrecord_clu_il22';
clu.otherfld.IL.ATECOActivityDescription = {}; // Subsidiary
clu.otherfld.IL.ATECOActivityDescription.id = 'custrecord_clu_il23';
clu.otherfld.IL.SubsidiaryIsPerson = {}; // Subsidiary
clu.otherfld.IL.SubsidiaryIsPerson.id = 'custrecord_clu_il24';
clu.otherfld.IL.SubsidiaryFirstName = {}; // Subsidiary
clu.otherfld.IL.SubsidiaryFirstName.id = 'custrecord_clu_il25';
clu.otherfld.IL.SubsidiaryLastName = {}; // Subsidiary
clu.otherfld.IL.SubsidiaryLastName.id = 'custrecord_clu_il26';
clu.otherfld.IL.SubsidiaryGender = {}; // Subsidiary
clu.otherfld.IL.SubsidiaryGender.id = 'custrecord_clu_il27';
clu.otherfld.IL.SubsidiaryDateOfBirth = {}; // Subsidiary
clu.otherfld.IL.SubsidiaryDateOfBirth.id = 'custrecord_clu_il28';
clu.otherfld.IL.SubsidiaryPlaceOfBirth = {}; // Subsidiary
clu.otherfld.IL.SubsidiaryPlaceOfBirth.id = 'custrecord_clu_il29';
clu.otherfld.IL.SubsidiaryProvinceOfBirth = {}; // Subsidiary
clu.otherfld.IL.SubsidiaryProvinceOfBirth.id = 'custrecord_clu_il30';
clu.otherfld.IL.SubsidiaryPhoneNumber = {}; // Subsidiary
clu.otherfld.IL.SubsidiaryPhoneNumber.id = 'custrecord_clu_il31';
clu.otherfld.IL.TaxRule = {}; // Subsidiary
clu.otherfld.IL.TaxRule.id = 'custrecord_clu_il32';
clu.otherfld.IL.EORICode = {}; // Subsidiary
clu.otherfld.IL.EORICode.id = 'custrecord_clu_il33';
clu.otherfld.IL.CompanyRegistrationNumberREA = {}; // Subsidiary
clu.otherfld.IL.CompanyRegistrationNumberREA.id = 'custrecord_clu_il34';
clu.otherfld.IL.Shareholder = {}; // Subsidiary
clu.otherfld.IL.Shareholder.id = 'custrecord_clu_il35';
clu.otherfld.IL.Liquidation = {}; // Subsidiary
clu.otherfld.IL.Liquidation.id = 'custrecord_clu_il36';
clu.otherfld.IL.OfficeREA = {}; // Subsidiary
clu.otherfld.IL.OfficeREA.id = 'custrecord_clu_il38';
clu.otherfld.IL.SharedCapitalAmount = {}; // Subsidiary
clu.otherfld.IL.SharedCapitalAmount.id = 'custrecord_clu_il39';
clu.otherfld.IL.SubsidiaryCodeHeadquarters = {}; // Subsidiary
clu.otherfld.IL.SubsidiaryCodeHeadquarters.id = 'custrecord_clu_il40';
clu.otherfld.IL.SEPACreditorID = {}; // Subsidiary
clu.otherfld.IL.SEPACreditorID.id = 'custrecord_clu_il42';
clu.otherfld.IL.ReverseChargeSubstituteTaxCode = {}; // Tax Code
clu.otherfld.IL.ReverseChargeSubstituteTaxCode.id = 'custrecord_clu_il43';
clu.otherfld.IL.SplitPayment = {}; // Tax Code
clu.otherfld.IL.SplitPayment.id = 'custrecord_clu_il19';
clu.otherfld.IL.IntrastatCustomsCode = {}; // Tax Code
clu.otherfld.IL.IntrastatCustomsCode.id = 'custrecord_clu_il44';
clu.otherfld.IL.isNonOneWorld = {}; // Tax Code
clu.otherfld.IL.isNonOneWorld.id = 'custrecord_clu_il_is_non_one_world';
clu.otherfld.IL.stableOrganization = {}; // Tax Code
clu.otherfld.IL.stableOrganization.id = 'custrecord_clu_il_stable_organization';
clu.otherfld.IL.PecEmailCompany = {}; // Tax Code
clu.otherfld.IL.PecEmailCompany.id = 'custrecord_clu_il_pec_email_company';
clu.otherfld.IL.fiscalRepresentative = {}; // Tax Code
clu.otherfld.IL.fiscalRepresentative.id = 'custrecord_clu_il_fiscal_representative';
clu.otherfld.IL.companyAdministrationReference = {}; // Tax Code
clu.otherfld.IL.companyAdministrationReference.id = 'custrecord_clu_il_administration_ref';
clu.otherfld.IL.address = {}; // Tax Code
clu.otherfld.IL.address.id = 'custrecord_clu_il_address';
clu.otherfld.IL.zip = {}; // Tax Code
clu.otherfld.IL.zip.id = 'custrecord_clu_il_zip';
clu.otherfld.IL.city = {}; // Tax Code
clu.otherfld.IL.city.id = 'custrecord_clu_il_city';
clu.otherfld.IL.natura = {}; // Tax Code
clu.otherfld.IL.natura.id = 'custrecord_clu_il_natura';

// ----------------------------------------------------------
// MASCHERE
// ----------------------------------------------------------

// --- MASCHERA "[IL] Term"
clu.form.IL.Term = {};
clu.form.IL.Term.vars = {};
clu.form.IL.Term.func = {};

// --- MASCHERA "[IL] Term Ext"
clu.form.IL.TermExt = {};
clu.form.IL.TermExt.vars = {};
clu.form.IL.TermExt.func = {};
// SUBLIST
clu.form.IL.TermExt.list = {};
clu.form.IL.TermExt.list.TermDetails = {};
clu.form.IL.TermExt.list.TermDetails.id = 'recmachcustrecord_clu_il7';
// BUTTONS SUBLIST
clu.form.IL.TermExt.list.TermDetails.btn = {};
clu.form.IL.TermExt.list.TermDetails.btn.AttachRecord = {};
clu.form.IL.TermExt.list.TermDetails.btn.AttachRecord.id = 'attach';

// --- MASCHERA "[IL] Transaction"
clu.form.IL.Transaction = {};
clu.form.IL.Transaction.vars = {};
clu.form.IL.Transaction.func = {};
// campi aggiunti alla maschera da script
clu.form.IL.Transaction.fields = {};
clu.form.IL.Transaction.fields.IALConfiguration = {};
clu.form.IL.Transaction.fields.IALConfiguration.id = 'custpage_ial_configuration';
clu.form.IL.Transaction.fields.IALForms = {};
clu.form.IL.Transaction.fields.IALForms.id = 'custpage_ial_forms';
clu.form.IL.Transaction.fields.VerboseDebugContainer = {};
clu.form.IL.Transaction.fields.VerboseDebugContainer.id = 'custpage_verbosedebugcontainer';
// script legati alla maschera
clu.form.IL.Transaction.script = {};
clu.form.IL.Transaction.script.SRV = {};
clu.form.IL.Transaction.script.SRV.id = 'customscript_clu_il4';
clu.form.IL.Transaction.script.SRV.params = {};
clu.form.IL.Transaction.script.SRV.params.VerboseDebug_EnabledFor = {};
clu.form.IL.Transaction.script.SRV.params.VerboseDebug_EnabledFor.id = 'custscript_clu_il20';
clu.form.IL.Transaction.script.SRV.params.SerializedFakeConfig = {};
clu.form.IL.Transaction.script.SRV.params.SerializedFakeConfig.id = 'custscript_clu_il21';
clu.form.IL.Transaction.script.SRV.params.IdSubs_ForceDynamicLoad = {};
clu.form.IL.Transaction.script.SRV.params.IdSubs_ForceDynamicLoad.id = 'custscript_clu_il22';
clu.form.IL.Transaction.script.CLI = {};
clu.form.IL.Transaction.script.CLI.id = 'customscript_clu_il3';

// --- MASCHERA "[IL] Entity"
clu.form.IL.Entity = {};
clu.form.IL.Entity.vars = {};
clu.form.IL.Entity.func = {};
// campi aggiunti alla maschera da script
clu.form.IL.Entity.fields = {};
clu.form.IL.Entity.fields.IALConfiguration = {};
clu.form.IL.Entity.fields.IALConfiguration.id = 'custpage_ial_configuration';
clu.form.IL.Entity.fields.IALForms = {};
clu.form.IL.Entity.fields.IALForms.id = 'custpage_ial_forms';
clu.form.IL.Entity.fields.VerboseDebugContainer = {};
clu.form.IL.Entity.fields.VerboseDebugContainer.id = 'custpage_verbosedebugcontainer';
clu.form.IL.Entity.fields.DisableFieldIsPerson = {};
clu.form.IL.Entity.fields.DisableFieldIsPerson.id = 'custpage_disablefieldisperson';
clu.form.IL.Entity.fields.FieldIsPerson_DefaultValue = {};
clu.form.IL.Entity.fields.FieldIsPerson_DefaultValue.id = 'custpage_fieldisperson_defaultvalue';
// script legati alla maschera
clu.form.IL.Entity.script = {};
clu.form.IL.Entity.script.SRV = {};
clu.form.IL.Entity.script.SRV.id = 'customscript_clu_il5';
clu.form.IL.Entity.script.SRV.params = {};

// --- MASCHERA "[IL] Sales Tax Item"
clu.form.IL.SalesTaxItem = {};
clu.form.IL.SalesTaxItem.vars = {};
clu.form.IL.SalesTaxItem.func = {};
// campi aggiunti alla maschera da script
clu.form.IL.SalesTaxItem.fields = {};
clu.form.IL.SalesTaxItem.fields.IALConfiguration = {};
clu.form.IL.SalesTaxItem.fields.IALConfiguration.id = 'custpage_ial_configuration';
clu.form.IL.SalesTaxItem.fields.IsItalianTaxCode = {};
clu.form.IL.SalesTaxItem.fields.IsItalianTaxCode.id = 'custpage_isitaliantaxcode';
// script legati alla maschera
clu.form.IL.SalesTaxItem.script = {};
clu.form.IL.SalesTaxItem.script.SRV = {};
clu.form.IL.SalesTaxItem.script.SRV.id = 'customscript_clu_il6';
clu.form.IL.SalesTaxItem.script.SRV.params = {};
clu.form.IL.SalesTaxItem.script.SRV.params.VerboseDebug = {};
clu.form.IL.SalesTaxItem.script.SRV.params.VerboseDebug.id = 'custscript_clu_il18';

// --- MASCHERA "[IL] BS Reclassification Link"
clu.form.IL.BSReclassificationLink = {};
clu.form.IL.BSReclassificationLink.vars = {};
clu.form.IL.BSReclassificationLink.func = {};
// campi aggiunti alla maschera da script
clu.form.IL.BSReclassificationLink.fields = {};
clu.form.IL.BSReclassificationLink.fields.VerboseDebugContainer = {};
clu.form.IL.BSReclassificationLink.fields.VerboseDebugContainer.id = 'custpage_verbosedebugcontainer';
clu.form.IL.BSReclassificationLink.fields.AccountSelection = {};
clu.form.IL.BSReclassificationLink.fields.AccountSelection.id = 'custpage_accountselection';
clu.form.IL.BSReclassificationLink.fields.AccountsDataSerialized_1 = {};
clu.form.IL.BSReclassificationLink.fields.AccountsDataSerialized_1.id = 'custpage_accountsdataserialized_1';
clu.form.IL.BSReclassificationLink.fields.AccountsDataSerialized_2 = {};
clu.form.IL.BSReclassificationLink.fields.AccountsDataSerialized_2.id = 'custpage_accountsdataserialized_2';
clu.form.IL.BSReclassificationLink.fields.AccountsDataSerialized_3 = {};
clu.form.IL.BSReclassificationLink.fields.AccountsDataSerialized_3.id = 'custpage_accountsdataserialized_3';
clu.form.IL.BSReclassificationLink.fields.AccountsDataSerialized_4 = {};
clu.form.IL.BSReclassificationLink.fields.AccountsDataSerialized_4.id = 'custpage_accountsdataserialized_4';
clu.form.IL.BSReclassificationLink.fields.AccountsDataSerialized_5 = {};
clu.form.IL.BSReclassificationLink.fields.AccountsDataSerialized_5.id = 'custpage_accountsdataserialized_5';

// --- MASCHERA "[IL] BankFlows Sched Task"
clu.form.IL.BankFlowsSchedTask = {};
clu.form.IL.BankFlowsSchedTask.vars = {};
clu.form.IL.BankFlowsSchedTask.func = {};
// script legati alla maschera
clu.form.IL.BankFlowsSchedTask.script = {};
clu.form.IL.BankFlowsSchedTask.script.SRV = {};
clu.form.IL.BankFlowsSchedTask.script.SRV.id = 'customscript_clu_il43';
clu.form.IL.BankFlowsSchedTask.script.SRV.params = {};
clu.form.IL.BankFlowsSchedTask.script.SRV.params.LivelloVerboseDebug = {};
clu.form.IL.BankFlowsSchedTask.script.SRV.params.LivelloVerboseDebug.id = 'custscript_clu_il43_1';
clu.form.IL.BankFlowsSchedTask.script.SRV.params.LimitaVerboseDebugA = {};
clu.form.IL.BankFlowsSchedTask.script.SRV.params.LimitaVerboseDebugA.id = 'custscript_clu_il43_2';

// --- MASCHERA "[IL] Payment Method"
clu.form.IL.PaymentMethod = {};
clu.form.IL.PaymentMethod.func = {};
// form tabs added by script
clu.form.IL.PaymentMethod.tabs = {};
clu.form.IL.PaymentMethod.tabs.PaymentMethodExt = {};
clu.form.IL.PaymentMethod.tabs.PaymentMethodExt.id = 'custpage_clu_ilpaymentmethod';
// form fields added by script
clu.form.IL.PaymentMethod.fields = {};
clu.form.IL.PaymentMethod.fields.PaymentMethodType = {};
clu.form.IL.PaymentMethod.fields.PaymentMethodType.id = 'custpage_clu_ilpaymentmethodtype';
clu.form.IL.PaymentMethod.fields.IsIncoming = {};
clu.form.IL.PaymentMethod.fields.IsIncoming.id = 'custpage_clu_isincoming';
// form script
clu.form.IL.PaymentMethod.script = {};
clu.form.IL.PaymentMethod.script.SRV = {};
clu.form.IL.PaymentMethod.script.SRV.id = 'customscript_clu_il52';

// --- MASCHERA "[IL] Subsidiary"
clu.form.IL.Subsidiary = {};
clu.form.IL.Subsidiary.func = {};
// form tabs added by script
/*clu.form.IL.Subsidiary.tabs = {};

// form fields added by script
clu.form.IL.Subsidiary.fields = {};

clu.form.IL.Subsidiary.fields.IsIncoming = {};
clu.form.IL.Subsidiary.fields.IsIncoming.id = '';
// form script
clu.form.IL.Subsidiary.script = {};
clu.form.IL.Subsidiary.script.SRV = {};
clu.form.IL.Subsidiary.script.SRV.id = '';*/

// ----------------------------------------------------------
// PORTLET
// ----------------------------------------------------------
//clu.por.IL.BasicFunctions = {};
//clu.por.IL.BasicFunctions.func = {};
// ----------------------------------------------------------
clu.por.IL.BasicFunctions_Ita = {};
clu.por.IL.BasicFunctions_Ita.func = {};
// ----------------------------------------------------------
clu.por.IL.BasicFunctions_Std = {};
clu.por.IL.BasicFunctions_Std.func = {};
// ----------------------------------------------------------

// ----------------------------------------------------------
// SCHEDULED
// ----------------------------------------------------------

// ---
// SCHEDULED IL Flussi Bancari
// ---
clu.proc.IL.BankFlows = {};
clu.proc.IL.BankFlows.func = {};
clu.proc.IL.BankFlows.vars = {};
// script legati allo scheduled task
clu.proc.IL.BankFlows.script = {};
clu.proc.IL.BankFlows.script.SRV = {};
clu.proc.IL.BankFlows.script.SRV.id = 'customscript_clu_il14';
clu.proc.IL.BankFlows.script.SRV.deployments = {};
clu.proc.IL.BankFlows.script.SRV.deployments.BankFlows = {};
clu.proc.IL.BankFlows.script.SRV.deployments.BankFlows.id = 'customdeploy_clu_il14_1';
clu.proc.IL.BankFlows.script.SRV.params = {};
clu.proc.IL.BankFlows.script.SRV.params.VerboseDebug = {};
clu.proc.IL.BankFlows.script.SRV.params.VerboseDebug.id = 'custscript_clu_il14_1';

// ---
// SCHEDULED IL Reverse Charge
// ---
clu.proc.IL.ReverseCharge = {};
clu.proc.IL.ReverseCharge.func = {};
clu.proc.IL.ReverseCharge.vars = {};
// script legati allo scheduled task
clu.proc.IL.ReverseCharge.script = {};
clu.proc.IL.ReverseCharge.script.SRV = {};
clu.proc.IL.ReverseCharge.script.SRV.id = 'customscript_clu_il32';
clu.proc.IL.ReverseCharge.script.SRV.deployments = {};
clu.proc.IL.ReverseCharge.script.SRV.deployments.ReverseCharge_NotScheduled = {};
clu.proc.IL.ReverseCharge.script.SRV.deployments.ReverseCharge_NotScheduled.id = 'customdeploy_clu_il32_1';
clu.proc.IL.ReverseCharge.script.SRV.params = {};
clu.proc.IL.ReverseCharge.script.SRV.params.LivelloVerboseDebug = {};
clu.proc.IL.ReverseCharge.script.SRV.params.LivelloVerboseDebug.id = 'custscript_clu_il32_1';
/***
 * SCHEDULED IL Print VAT Register
 * @type {{vars:{},script:{SRV:{id: string,deployments:{PrintVatRegister_NotScheduled:{id:string}},params:{LivelloVerboseDebug:{id:string}}}}}}
 */
clu.proc.IL.PrintVatRegister = {};
clu.proc.IL.PrintVatRegister.vars = {};
clu.proc.IL.PrintVatRegister.script = {};
clu.proc.IL.PrintVatRegister.script.SRV = {};
clu.proc.IL.PrintVatRegister.script.SRV.id = 'customscript_clu_il36';
clu.proc.IL.PrintVatRegister.script.SRV.deployments = {};
clu.proc.IL.PrintVatRegister.script.SRV.deployments.PrintVatRegister_NotScheduled = {};
clu.proc.IL.PrintVatRegister.script.SRV.deployments.PrintVatRegister_NotScheduled.id = 'customdeploy_clu_il36_1';
clu.proc.IL.PrintVatRegister.script.SRV.params = {};
clu.proc.IL.PrintVatRegister.script.SRV.params.LivelloVerboseDebug = {};
clu.proc.IL.PrintVatRegister.script.SRV.params.LivelloVerboseDebug.id = 'custscript_clu_il36_1';
/***
 * SCHEDULED IL VAT Register Load Data to Browser
 * @type {{vars:{},script:{SRV:{id: string,deployments:{VatRegisterDataProxy_NotScheduled:{id:string}},params:{LivelloVerboseDebug:{id:string}}}}}}
 */
clu.proc.IL.VatRegisterDataProxy = {};
clu.proc.IL.VatRegisterDataProxy.vars = {};
clu.proc.IL.VatRegisterDataProxy.script = {};
clu.proc.IL.VatRegisterDataProxy.script.SRV={};
clu.proc.IL.VatRegisterDataProxy.script.SRV.id ='customscript_clu_il39';
clu.proc.IL.VatRegisterDataProxy.script.SRV.deployments={};
clu.proc.IL.VatRegisterDataProxy.script.SRV.deployments.VatRegisterDataProxy_NotScheduled={};
clu.proc.IL.VatRegisterDataProxy.script.SRV.deployments.VatRegisterDataProxy_NotScheduled.id='customdeploy_clu_il39_1';
clu.proc.IL.VatRegisterDataProxy.script.SRV.params = {};
clu.proc.IL.VatRegisterDataProxy.script.SRV.params.LivelloVerboseDebug = {};
clu.proc.IL.VatRegisterDataProxy.script.SRV.params.LivelloVerboseDebug.id = 'custscript_clu_il39_1';
/***
 * SCHEDULED IL Print General Ledger
 * @type {{vars:{sVerboseDebug_UIDCaller:string},script:{SRV:{id: string,deployments:{PrintPrintGeneralLedger_NotScheduled:{id:string}},params:{LivelloVerboseDebug:{id:string}}}}}}
 */
clu.proc.IL.PrintGeneralLedger = {};
clu.proc.IL.PrintGeneralLedger.vars = {};
clu.proc.IL.PrintGeneralLedger.script = {};
clu.proc.IL.PrintGeneralLedger.script.SRV = {};
clu.proc.IL.PrintGeneralLedger.script.SRV.id = 'customscript_clu_il40';
clu.proc.IL.PrintGeneralLedger.script.SRV.deployments = {};
clu.proc.IL.PrintGeneralLedger.script.SRV.deployments.PrintPrintGeneralLedger_NotScheduled = {};
clu.proc.IL.PrintGeneralLedger.script.SRV.deployments.PrintPrintGeneralLedger_NotScheduled.id = 'customdeploy_clu_il40_1';
clu.proc.IL.PrintGeneralLedger.script.SRV.params = {};
clu.proc.IL.PrintGeneralLedger.script.SRV.params.LivelloVerboseDebug = {};
clu.proc.IL.PrintGeneralLedger.script.SRV.params.LivelloVerboseDebug.id = 'custscript_clu_il40_1';
/***
 * SCHEDULED IL General Ledger Load Data to Browser
 * @type {{vars:{sVerboseDebug_UIDCaller:string},script:{SRV:{id: string,deployments:{GeneralLedgerDataProxy_NotScheduled:{id:string}},params:{LivelloVerboseDebug:{id:string}}}},func:{},cnst:{sVerboseDebug_UIDCaller:string}}}
 */
clu.proc.IL.GeneralLedgerDataProxy = {};
clu.proc.IL.GeneralLedgerDataProxy.vars = {};
clu.proc.IL.GeneralLedgerDataProxy.script = {};
clu.proc.IL.GeneralLedgerDataProxy.script.SRV={};
clu.proc.IL.GeneralLedgerDataProxy.script.SRV.id ='customscript_clu_il42';
clu.proc.IL.GeneralLedgerDataProxy.script.SRV.deployments={};
clu.proc.IL.GeneralLedgerDataProxy.script.SRV.deployments.GeneralLedgerDataProxy_NotScheduled={};
clu.proc.IL.GeneralLedgerDataProxy.script.SRV.deployments.GeneralLedgerDataProxy_NotScheduled.id='customdeploy_clu_il42_1';
clu.proc.IL.GeneralLedgerDataProxy.script.SRV.params = {};
clu.proc.IL.GeneralLedgerDataProxy.script.SRV.params.LivelloVerboseDebug = {};
clu.proc.IL.GeneralLedgerDataProxy.script.SRV.params.LivelloVerboseDebug.id = 'custscript_clu_il42_1';
/***
 * SHEDULED IL WHT Declaration
 * @type {{vars:{sVerboseDebug_UIDCaller: string, nIdSubsidiary: number},cnst:{nWhtDcl_MaxNumRowFile:number,nWhtDcl_MaxFileSize:number,nWhtDcl_FolderId:number},script:{SRV:{id: string,deployments:{WhtDeclaration_NotScheduled:{id:string}},params:{LivelloVerboseDebug:{id:string}}}}}}
 */
clu.proc.IL.WhtDeclaration = {};
clu.proc.IL.WhtDeclaration.vars = {};
clu.proc.IL.WhtDeclaration.cnst = {};
clu.proc.IL.WhtDeclaration.script = {};
clu.proc.IL.WhtDeclaration.script.SRV={};
clu.proc.IL.WhtDeclaration.script.SRV.id ='customscript_clu_il47';
clu.proc.IL.WhtDeclaration.script.SRV.deployments={};
clu.proc.IL.WhtDeclaration.script.SRV.deployments.WhtDeclaration_NotScheduled={};
clu.proc.IL.WhtDeclaration.script.SRV.deployments.WhtDeclaration_NotScheduled.id='customdeploy_clu_il47_1';
clu.proc.IL.WhtDeclaration.script.SRV.params = {};
clu.proc.IL.WhtDeclaration.script.SRV.params.LivelloVerboseDebug = {};
clu.proc.IL.WhtDeclaration.script.SRV.params.LivelloVerboseDebug.id = 'custscript_clu_il47_1';
// ---
// SCHEDULED IL Annual Transaction Declaration
// ---
clu.proc.IL.AnnualTranDecl = {};
clu.proc.IL.AnnualTranDecl.func = {};
clu.proc.IL.AnnualTranDecl.vars = {};
// script legati allo scheduled task
clu.proc.IL.AnnualTranDecl.script = {};
clu.proc.IL.AnnualTranDecl.script.SRV = {};
clu.proc.IL.AnnualTranDecl.script.SRV.id = 'customscript_clu_il48';
clu.proc.IL.AnnualTranDecl.script.SRV.deployments = {};
clu.proc.IL.AnnualTranDecl.script.SRV.deployments.AnnualTranDeclaration_NotScheduled = {};
clu.proc.IL.AnnualTranDecl.script.SRV.deployments.AnnualTranDeclaration_NotScheduled.id = 'customdeploy_clu_il48_1';
clu.proc.IL.AnnualTranDecl.script.SRV.params = {};
clu.proc.IL.AnnualTranDecl.script.SRV.params.LivelloVerboseDebug = {};
clu.proc.IL.AnnualTranDecl.script.SRV.params.LivelloVerboseDebug.id = 'custscript_clu_il48_1';
// ---
// SCHEDULED IL Intrastat Declaration
// ---
clu.proc.IL.Intrastat = {};
clu.proc.IL.Intrastat.func = {};
clu.proc.IL.Intrastat.vars = {};
// script legati allo scheduled task
clu.proc.IL.Intrastat.script = {};
clu.proc.IL.Intrastat.script.SRV = {};
clu.proc.IL.Intrastat.script.SRV.id = 'customscript_clu_il54';
clu.proc.IL.Intrastat.script.SRV.deployments = {};
clu.proc.IL.Intrastat.script.SRV.deployments.Intrastat_NotScheduled = {};
clu.proc.IL.Intrastat.script.SRV.deployments.Intrastat_NotScheduled.id = 'customdeploy_clu_il54_1';
// ---
// SCHEDULED IL Liquidazione IVA
// ---
clu.proc.IL.VatSettlement = {};
clu.proc.IL.VatSettlement.func = {};
clu.proc.IL.VatSettlement.vars = {};
// script legati allo scheduled task
clu.proc.IL.VatSettlement.script = {};
clu.proc.IL.VatSettlement.script.SRV = {};
clu.proc.IL.VatSettlement.script.SRV.id = 'customscript_clu_il51';
clu.proc.IL.VatSettlement.script.SRV.deployments = {};
clu.proc.IL.VatSettlement.script.SRV.deployments.VatSettlement_NotScheduled = {};
clu.proc.IL.VatSettlement.script.SRV.deployments.VatSettlement_NotScheduled.id = 'customdeploy_clu_il51_1';
clu.proc.IL.VatSettlement.script.SRV.params = {};
clu.proc.IL.VatSettlement.script.SRV.params.LivelloVerboseDebug = {};
clu.proc.IL.VatSettlement.script.SRV.params.LivelloVerboseDebug.id = 'custscript_clu_il51_1';
// ---
// SCHEDULED IL Transaction Numbering
// ---
clu.proc.IL.TransactionNumbering = {};
clu.proc.IL.TransactionNumbering.func = {};
clu.proc.IL.TransactionNumbering.vars = {};
// script legati allo scheduled task
clu.proc.IL.TransactionNumbering.script = {};
clu.proc.IL.TransactionNumbering.script.SRV = {};
clu.proc.IL.TransactionNumbering.script.SRV.id = 'customscript_clu_il57';
clu.proc.IL.TransactionNumbering.script.SRV.deployments = {};
clu.proc.IL.TransactionNumbering.script.SRV.deployments.TransactionNumbering_NotScheduled = {};
clu.proc.IL.TransactionNumbering.script.SRV.deployments.TransactionNumbering_NotScheduled.id = 'customdeploy_clu_il57_1';

// ----------------------------------------------------------
// MASS UPDATES
// ----------------------------------------------------------
// update schedulato per valorizzare il campo CumulativeAmount delle Due Date
clu.upd.IL.DueDate_Set_CumAmount = {};
clu.upd.IL.DueDate_Set_CumAmount.func = {};
clu.upd.IL.DueDate_Set_CumAmount.vars = {};
// script legati all'update
clu.upd.IL.DueDate_Set_CumAmount.script = {};
clu.upd.IL.DueDate_Set_CumAmount.script.SRV = {};
clu.upd.IL.DueDate_Set_CumAmount.script.SRV.id = 'customscript_clu_il24';
clu.upd.IL.DueDate_Set_CumAmount.script.SRV.deployments = {};
clu.upd.IL.DueDate_Set_CumAmount.script.SRV.deployments.DueDate_Set_CumAmount = {};
clu.upd.IL.DueDate_Set_CumAmount.script.SRV.deployments.DueDate_Set_CumAmount.id = 'customdeploy_clu_il24_1';

/***
 * Permette di eliminare i VatRegister (testa, figli e file PDF)
 * @type {{func:{},vars:{}, script:{SRV:{id:string, deployments:{id:string},params:{LivelloVerboseDebug:{id:string},LimitaVerboseDebugA:{id:string}}}},remove:function(p_sRecType, p_sRecId)}}
 */
clu.upd.IL.Remove_VatRegister = {};
clu.upd.IL.Remove_VatRegister.func = {};
clu.upd.IL.Remove_VatRegister.vars = {};
clu.upd.IL.Remove_VatRegister.script = {};
clu.upd.IL.Remove_VatRegister.script.SRV = {};
clu.upd.IL.Remove_VatRegister.script.SRV.id= 'customscript_clu_il37';
clu.upd.IL.Remove_VatRegister.script.SRV.deployments={};
clu.upd.IL.Remove_VatRegister.script.SRV.deployments.id='customdeploy_clu_il37_1';
clu.upd.IL.Remove_VatRegister.script.SRV.params={};
clu.upd.IL.Remove_VatRegister.script.SRV.params.LivelloVerboseDebug= {};
clu.upd.IL.Remove_VatRegister.script.SRV.params.LivelloVerboseDebug.id='custscript_clu_il37_1';
clu.upd.IL.Remove_VatRegister.script.SRV.params.LimitaVerboseDebugA = {};
clu.upd.IL.Remove_VatRegister.script.SRV.params.LimitaVerboseDebugA.id = 'custscript_clu_il37_2';

/***
 * Permette di eliminare i GeneralLedger (testa, figli e file PDF)
 * @type {{func:{},vars:{}, script:{SRV:{id:string, deployments:{id:string},params:{LivelloVerboseDebug:{id:string},LimitaVerboseDebugA:{id:string}}}},remove:function(p_sRecType, p_sRecId)}}
 */
clu.upd.IL.Remove_GeneralLedger = {};
clu.upd.IL.Remove_GeneralLedger.func = {};
clu.upd.IL.Remove_GeneralLedger.vars = {};
clu.upd.IL.Remove_GeneralLedger.script = {};
clu.upd.IL.Remove_GeneralLedger.script.SRV = {};
clu.upd.IL.Remove_GeneralLedger.script.SRV.id= 'customscript_clu_il44';
clu.upd.IL.Remove_GeneralLedger.script.SRV.deployments={};
clu.upd.IL.Remove_GeneralLedger.script.SRV.deployments.id='customdeploy_clu_il44_1';
clu.upd.IL.Remove_GeneralLedger.script.SRV.params={};
clu.upd.IL.Remove_GeneralLedger.script.SRV.params.LivelloVerboseDebug= {};
clu.upd.IL.Remove_GeneralLedger.script.SRV.params.LivelloVerboseDebug.id='custscript_clu_il44_1';
clu.upd.IL.Remove_GeneralLedger.script.SRV.params.LimitaVerboseDebugA = {};
clu.upd.IL.Remove_GeneralLedger.script.SRV.params.LimitaVerboseDebugA.id = 'custscript_clu_il44_2';

// ----------------------------------------------------------
// SUITELET
// ----------------------------------------------------------

// SUITELET IL PrintBalanceSheet
clu.sui.IL.PrintBalanceSheet = {};
clu.sui.IL.PrintBalanceSheet.func = {};
// script / deployments legati alla suitelet
clu.sui.IL.PrintBalanceSheet.script = {};
clu.sui.IL.PrintBalanceSheet.script.SRV = {};
clu.sui.IL.PrintBalanceSheet.script.SRV.id = 'customscript_clu_il19';
clu.sui.IL.PrintBalanceSheet.script.SRV.deployments = {};
clu.sui.IL.PrintBalanceSheet.script.SRV.deployments.PrintBalanceSheet = {};
clu.sui.IL.PrintBalanceSheet.script.SRV.deployments.PrintBalanceSheet.id = 'customdeploy_clu_il19_1';

// SUITELET IL Rev Ch Proxy
clu.sui.IL.RevChProxy = {};
clu.sui.IL.RevChProxy.func = {};
// script / deployments legati alla suitelet
clu.sui.IL.RevChProxy.script = {};
clu.sui.IL.RevChProxy.script.SRV = {};
clu.sui.IL.RevChProxy.script.SRV.id = 'customscript_clu_il29';
clu.sui.IL.RevChProxy.script.SRV.deployments = {};
clu.sui.IL.RevChProxy.script.SRV.deployments.CtxExecProxy = {};
clu.sui.IL.RevChProxy.script.SRV.deployments.CtxExecProxy.id = 'customdeploy_clu_il29_1';

// ----------------------------------------------------------
// WIZARD
// ----------------------------------------------------------

// ---
// WIZARD IL Flussi Bancari
// ---
clu.wiz.IL.BankFlows = {};
clu.wiz.IL.BankFlows.func = {};
clu.wiz.IL.BankFlows.vars = {};
// script legati al wizard
clu.wiz.IL.BankFlows.script = {};
clu.wiz.IL.BankFlows.script.SRV = {};
clu.wiz.IL.BankFlows.script.SRV.id = 'customscript_clu_il9';
clu.wiz.IL.BankFlows.script.SRV.deployments = {};
clu.wiz.IL.BankFlows.script.SRV.deployments.BankFlows = {};
clu.wiz.IL.BankFlows.script.SRV.deployments.BankFlows.id = 'customdeploy_clu_il9_1';
clu.wiz.IL.BankFlows.script.SRV.params = {};
clu.wiz.IL.BankFlows.script.SRV.params.VerboseDebug = {};
clu.wiz.IL.BankFlows.script.SRV.params.VerboseDebug.id = 'custscript_clu_il9_1';
clu.wiz.IL.BankFlows.script.CLI = {};
clu.wiz.IL.BankFlows.script.CLI.id = 'customscript_clu_il12';
// ---
// CAMPI COMUNI
// ---
clu.wiz.IL.BankFlows.fields = {};
clu.wiz.IL.BankFlows.fields.IdCurrentStep = {};
clu.wiz.IL.BankFlows.fields.IdCurrentStep.id = 'custpage_current_step_client';
clu.wiz.IL.BankFlows.fields.UserEmail = {};
clu.wiz.IL.BankFlows.fields.UserEmail.id = 'custpage_user_email_client';
clu.wiz.IL.BankFlows.fields.ClientData = {};
clu.wiz.IL.BankFlows.fields.ClientData.id = 'custpage_clientdata_client';
clu.wiz.IL.BankFlows.fields.VerboseDebug_Viewer = {};
clu.wiz.IL.BankFlows.fields.VerboseDebug_Viewer.id = 'custpage_verbosedebugviewer_client';
// ---
// STEP
// ---
clu.wiz.IL.BankFlows.step = {};
clu.wiz.IL.BankFlows.step.ParametriDiRicerca = {};
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.id = 'parametriricerca';
clu.wiz.IL.BankFlows.step.SelezioneRate = {};
clu.wiz.IL.BankFlows.step.SelezioneRate.id = 'selezionerate';
// ---
// CAMPI STEP
// ---
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields = {};
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.Subsidiary = {};
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.Subsidiary.id = 'custpage_subsidiary';
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.PaymentMethodType = {};
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.PaymentMethodType.id = 'custpage_paymentmethodtype';
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.SDDSequenceType = {};
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.SDDSequenceType.id = 'custpage_sddsequencetype';
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.SendNotificationEmail = {};
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.SendNotificationEmail.id = 'custpage_sendnotificationemail';
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.NotificationSender = {};
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.NotificationSender.id = 'custpage_notificationsender';
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.BancaAzienda = {};
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.BancaAzienda.id = 'custpage_companybank';
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.BancaAzienda_BeforeLoad = {};
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.BancaAzienda_BeforeLoad.id = 'custpage_companybank_beforeload';
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.DataInizio = {};
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.DataInizio.id = 'custpage_startdate';
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.DataFine = {};
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.DataFine.id = 'custpage_enddate';
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.DataRegistrazionePagamento = {};
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.DataRegistrazionePagamento.id = 'custpage_paymentregdate';
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.CIG = {};
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.CIG.id = 'custpage_cig';
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.CUP = {};
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.CUP.id = 'custpage_cup';
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.CurrencyOfTransfer = {};
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.CurrencyOfTransfer.id = 'custpage_transfercurrency';
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.Rate = {};
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.Rate.id = 'custpage_rete';
clu.wiz.IL.BankFlows.step.SelezioneRate.fields = {};
clu.wiz.IL.BankFlows.step.SelezioneRate.fields.DataFromClient = {};
clu.wiz.IL.BankFlows.step.SelezioneRate.fields.DataFromClient.id = 'custpage_datafromclient';
clu.wiz.IL.BankFlows.step.SelezioneRate.fields.ElencoRate = {};
clu.wiz.IL.BankFlows.step.SelezioneRate.fields.ElencoRate.id = 'custpage_duedate_list';

// ---
// WIZARD IL Insoluti
// ---
clu.wiz.IL.OutstandingDebt = {};
clu.wiz.IL.OutstandingDebt.func = {};
clu.wiz.IL.OutstandingDebt.vars = {};
// script legati al wizard
clu.wiz.IL.OutstandingDebt.script = {};
clu.wiz.IL.OutstandingDebt.script.SRV = {};
clu.wiz.IL.OutstandingDebt.script.SRV.id = 'customscript_clu_il22';
clu.wiz.IL.OutstandingDebt.script.SRV.deployments = {};
clu.wiz.IL.OutstandingDebt.script.SRV.deployments.OutstandingDebt = {};
clu.wiz.IL.OutstandingDebt.script.SRV.deployments.OutstandingDebt.id = 'customdeploy_clu_il22_1';
clu.wiz.IL.OutstandingDebt.script.SRV.params = {};
clu.wiz.IL.OutstandingDebt.script.SRV.params.VerboseDebug_EnabledFor = {};
clu.wiz.IL.OutstandingDebt.script.SRV.params.VerboseDebug_EnabledFor.id = 'custscript_clu_il22_1';
clu.wiz.IL.OutstandingDebt.script.CLI = {};
clu.wiz.IL.OutstandingDebt.script.CLI.id = 'customscript_clu_il23';
// ---
// CAMPI COMUNI
// ---
clu.wiz.IL.OutstandingDebt.fields = {};
clu.wiz.IL.OutstandingDebt.fields.IdCurrentStep = {};
clu.wiz.IL.OutstandingDebt.fields.IdCurrentStep.id = 'custpage_current_step_client';
clu.wiz.IL.OutstandingDebt.fields.UserEmail = {};
clu.wiz.IL.OutstandingDebt.fields.UserEmail.id = 'custpage_user_email_client';
clu.wiz.IL.OutstandingDebt.fields.ClientData = {};
clu.wiz.IL.OutstandingDebt.fields.ClientData.id = 'custpage_clientdata_client';
clu.wiz.IL.OutstandingDebt.fields.VerboseDebug_Viewer = {};
clu.wiz.IL.OutstandingDebt.fields.VerboseDebug_Viewer.id = 'custpage_verbosedebugviewer_client';
// ---
// STEP
// ---
clu.wiz.IL.OutstandingDebt.step = {};
clu.wiz.IL.OutstandingDebt.step.ParametriDiRicerca_E_DatiRegInsoluti = {};
clu.wiz.IL.OutstandingDebt.step.ParametriDiRicerca_E_DatiRegInsoluti.id = 'parametriricerca_datireginsoluti';
clu.wiz.IL.OutstandingDebt.step.SelezionePagamenti = {};
clu.wiz.IL.OutstandingDebt.step.SelezionePagamenti.id = 'selezionepagamenti';
// ---
// CAMPI STEP
// ---
clu.wiz.IL.OutstandingDebt.step.ParametriDiRicerca_E_DatiRegInsoluti.fields = {};
clu.wiz.IL.OutstandingDebt.step.ParametriDiRicerca_E_DatiRegInsoluti.fields.Subsidiary = {};
clu.wiz.IL.OutstandingDebt.step.ParametriDiRicerca_E_DatiRegInsoluti.fields.Subsidiary.id = 'custpage_subsidiary';
clu.wiz.IL.OutstandingDebt.step.ParametriDiRicerca_E_DatiRegInsoluti.fields.PaymentMethodType = {};
clu.wiz.IL.OutstandingDebt.step.ParametriDiRicerca_E_DatiRegInsoluti.fields.PaymentMethodType.id = 'custpage_paymentmethodtype';
clu.wiz.IL.OutstandingDebt.step.ParametriDiRicerca_E_DatiRegInsoluti.fields.ContoBancaRegInsoluti = {};
clu.wiz.IL.OutstandingDebt.step.ParametriDiRicerca_E_DatiRegInsoluti.fields.ContoBancaRegInsoluti.id = 'custpage_accountbankregunpaid';
clu.wiz.IL.OutstandingDebt.step.ParametriDiRicerca_E_DatiRegInsoluti.fields.ContoBancaRegInsoluti_BeforeLoad = {};
clu.wiz.IL.OutstandingDebt.step.ParametriDiRicerca_E_DatiRegInsoluti.fields.ContoBancaRegInsoluti_BeforeLoad.id = 'custpage_accountbankregunpaid_beforeload';
clu.wiz.IL.OutstandingDebt.step.ParametriDiRicerca_E_DatiRegInsoluti.fields.FiltraPerData = {};
clu.wiz.IL.OutstandingDebt.step.ParametriDiRicerca_E_DatiRegInsoluti.fields.FiltraPerData.id = 'custpage_filterdatefor';
clu.wiz.IL.OutstandingDebt.step.ParametriDiRicerca_E_DatiRegInsoluti.fields.DataInizio = {};
clu.wiz.IL.OutstandingDebt.step.ParametriDiRicerca_E_DatiRegInsoluti.fields.DataInizio.id = 'custpage_startdate';
clu.wiz.IL.OutstandingDebt.step.ParametriDiRicerca_E_DatiRegInsoluti.fields.DataFine = {};
clu.wiz.IL.OutstandingDebt.step.ParametriDiRicerca_E_DatiRegInsoluti.fields.DataFine.id = 'custpage_enddate';
clu.wiz.IL.OutstandingDebt.step.ParametriDiRicerca_E_DatiRegInsoluti.fields.DataRegistrazioneInsoluto = {};
clu.wiz.IL.OutstandingDebt.step.ParametriDiRicerca_E_DatiRegInsoluti.fields.DataRegistrazioneInsoluto.id = 'custpage_outstandingdebtregdate';
clu.wiz.IL.OutstandingDebt.step.SelezionePagamenti.fields = {};
clu.wiz.IL.OutstandingDebt.step.SelezionePagamenti.fields.ElencoPagamentiChecked_CSV = {};
clu.wiz.IL.OutstandingDebt.step.SelezionePagamenti.fields.ElencoPagamentiChecked_CSV.id = 'custpage_payments_checked_csv';
clu.wiz.IL.OutstandingDebt.step.SelezionePagamenti.fields.ElencoPagamenti = {};
clu.wiz.IL.OutstandingDebt.step.SelezionePagamenti.fields.ElencoPagamenti.id = 'custpage_payments_list';
// ---
// VALORI CAMPI STEP
// ---
clu.wiz.IL.OutstandingDebt.step.ParametriDiRicerca_E_DatiRegInsoluti.fields.FiltraPerData.values = {};
clu.wiz.IL.OutstandingDebt.step.ParametriDiRicerca_E_DatiRegInsoluti.fields.FiltraPerData.values.Payment_Date = 'PAYMENT_DATE';
clu.wiz.IL.OutstandingDebt.step.ParametriDiRicerca_E_DatiRegInsoluti.fields.FiltraPerData.values.DueDate_Date = 'DUEDATE_DATE';

// ---
// WIZARD IL Stampa Del Bilancio
// ---
clu.wiz.IL.PrintBalanceSheet = {};
clu.wiz.IL.PrintBalanceSheet.func = {};
clu.wiz.IL.PrintBalanceSheet.vars = {};
// script legati al wizard
clu.wiz.IL.PrintBalanceSheet.script = {};
clu.wiz.IL.PrintBalanceSheet.script.SRV = {};
clu.wiz.IL.PrintBalanceSheet.script.SRV.id = 'customscript_clu_il17';
clu.wiz.IL.PrintBalanceSheet.script.SRV.deployments = {};
clu.wiz.IL.PrintBalanceSheet.script.SRV.deployments.PrintBalanceSheet = {};
clu.wiz.IL.PrintBalanceSheet.script.SRV.deployments.PrintBalanceSheet.id = 'customdeploy_clu_il17_1';
clu.wiz.IL.PrintBalanceSheet.script.SRV.params = {};
clu.wiz.IL.PrintBalanceSheet.script.SRV.params.VerboseDebug = {};
clu.wiz.IL.PrintBalanceSheet.script.SRV.params.VerboseDebug.id = 'custscript_clu_il17_1';
clu.wiz.IL.PrintBalanceSheet.script.CLI = {};
clu.wiz.IL.PrintBalanceSheet.script.CLI.id = 'customscript_clu_il18';
// ---
// CAMPI COMUNI
// ---
clu.wiz.IL.PrintBalanceSheet.fields = {};
clu.wiz.IL.PrintBalanceSheet.fields.IdCurrentStep = {};
clu.wiz.IL.PrintBalanceSheet.fields.IdCurrentStep.id = 'custpage_current_step_client';
clu.wiz.IL.PrintBalanceSheet.fields.VerboseDebug_Viewer = {};
clu.wiz.IL.PrintBalanceSheet.fields.VerboseDebug_Viewer.id = 'custpage_verbosedebugviewer_client';
// ---
// STEP
// ---
clu.wiz.IL.PrintBalanceSheet.step = {};
clu.wiz.IL.PrintBalanceSheet.step.ParametriEleborazione = {};
clu.wiz.IL.PrintBalanceSheet.step.ParametriEleborazione.id = 'parametrielaborazione';
clu.wiz.IL.PrintBalanceSheet.step.RisultatoElaborazione = {};
clu.wiz.IL.PrintBalanceSheet.step.RisultatoElaborazione.id = 'risultatoelaborazione';
// ---
// CAMPI STEP
// ---
// ParametriEleborazione
clu.wiz.IL.PrintBalanceSheet.step.ParametriEleborazione.fields = {};
clu.wiz.IL.PrintBalanceSheet.step.ParametriEleborazione.fields.ReclassifiedBS = {};
clu.wiz.IL.PrintBalanceSheet.step.ParametriEleborazione.fields.ReclassifiedBS.id = 'custpage_reclassifiedbs';
clu.wiz.IL.PrintBalanceSheet.step.ParametriEleborazione.fields.BSReclassification = {};
clu.wiz.IL.PrintBalanceSheet.step.ParametriEleborazione.fields.BSReclassification.id = 'custpage_bsreclassification';
clu.wiz.IL.PrintBalanceSheet.step.ParametriEleborazione.fields.BSReclassification_BeforeLoad = {};
clu.wiz.IL.PrintBalanceSheet.step.ParametriEleborazione.fields.BSReclassification_BeforeLoad.id = 'custpage_bsreclassification_beforeload';
clu.wiz.IL.PrintBalanceSheet.step.ParametriEleborazione.fields.StartPeriod = {};
clu.wiz.IL.PrintBalanceSheet.step.ParametriEleborazione.fields.StartPeriod.id = 'custpage_startperiod';
clu.wiz.IL.PrintBalanceSheet.step.ParametriEleborazione.fields.EndPeriod = {};
clu.wiz.IL.PrintBalanceSheet.step.ParametriEleborazione.fields.EndPeriod.id = 'custpage_endperiod';
clu.wiz.IL.PrintBalanceSheet.step.ParametriEleborazione.fields.Subsidiary = {};
clu.wiz.IL.PrintBalanceSheet.step.ParametriEleborazione.fields.Subsidiary.id = 'custpage_subsidiary';
clu.wiz.IL.PrintBalanceSheet.step.ParametriEleborazione.fields.TemplateXML = {};
clu.wiz.IL.PrintBalanceSheet.step.ParametriEleborazione.fields.TemplateXML.id = 'custpage_templatexml';
clu.wiz.IL.PrintBalanceSheet.step.ParametriEleborazione.fields.TemplateXML_BeforeLoad = {};
clu.wiz.IL.PrintBalanceSheet.step.ParametriEleborazione.fields.TemplateXML_BeforeLoad.id = 'custpage_templatexml_beforeload';
// RisultatoElaborazione
clu.wiz.IL.PrintBalanceSheet.step.RisultatoElaborazione.fields = {};
clu.wiz.IL.PrintBalanceSheet.step.RisultatoElaborazione.fields.HtmlResults = {};
clu.wiz.IL.PrintBalanceSheet.step.RisultatoElaborazione.fields.HtmlResults.id = 'custpage_htmlresults';


// ---------------------------------------------------------------------------------------------------------
// WIZARD IL Bill Sales Orders
// ---------------------------------------------------------------------------------------------------------
clu.wiz.IL.BillSalesOrders = {};
clu.wiz.IL.BillSalesOrders.func = {};
clu.wiz.IL.BillSalesOrders.vars = {};
// script legati al wizard
clu.wiz.IL.BillSalesOrders.script = {};
clu.wiz.IL.BillSalesOrders.script.SRV = {};
clu.wiz.IL.BillSalesOrders.script.SRV.id = 'customscript_clu_il27';
clu.wiz.IL.BillSalesOrders.script.SRV.deployments = {};
clu.wiz.IL.BillSalesOrders.script.SRV.deployments.BillSalesOrders = {};
clu.wiz.IL.BillSalesOrders.script.SRV.deployments.BillSalesOrders.id = 'customdeploy_clu_il27_1';
clu.wiz.IL.BillSalesOrders.script.SRV.params = {};
clu.wiz.IL.BillSalesOrders.script.SRV.params.LivelloVerboseDebug = {};
clu.wiz.IL.BillSalesOrders.script.SRV.params.LivelloVerboseDebug.id = 'custscript_clu_il27_1';
clu.wiz.IL.BillSalesOrders.script.SRV.params.LimitaVerboseDebugA = {};
clu.wiz.IL.BillSalesOrders.script.SRV.params.LimitaVerboseDebugA.id = 'custscript_clu_il27_2';
clu.wiz.IL.BillSalesOrders.script.CLI = {};
clu.wiz.IL.BillSalesOrders.script.CLI.id = 'customscript_clu_il28';
// ---
// CAMPI COMUNI
// ---
clu.wiz.IL.BillSalesOrders.fields = {};
clu.wiz.IL.BillSalesOrders.fields.IdCurrentStep = {};
clu.wiz.IL.BillSalesOrders.fields.IdCurrentStep.id = 'custpage_current_step_client';
clu.wiz.IL.BillSalesOrders.fields.VerboseDebug_Viewer = {};
clu.wiz.IL.BillSalesOrders.fields.VerboseDebug_Viewer.id = 'custpage_verbosedebugviewer_client';
// ---
// STEP
// ---
clu.wiz.IL.BillSalesOrders.step = {};
clu.wiz.IL.BillSalesOrders.step.ParametriRicerca = {};
clu.wiz.IL.BillSalesOrders.step.ParametriRicerca.id = 'parametriricerca';
clu.wiz.IL.BillSalesOrders.step.AnteprimaOperazione = {};
clu.wiz.IL.BillSalesOrders.step.AnteprimaOperazione.id = 'anteprimaoperazione';
// ---
// CAMPI STEP
// ---
// ParametriRicerca
clu.wiz.IL.BillSalesOrders.step.ParametriRicerca.fields = {};
clu.wiz.IL.BillSalesOrders.step.ParametriRicerca.fields.RicercaPerEstrazione = {};
clu.wiz.IL.BillSalesOrders.step.ParametriRicerca.fields.RicercaPerEstrazione.id = 'custpage_ricercaperestrazione';
// AnteprimaOperazione
clu.wiz.IL.BillSalesOrders.step.AnteprimaOperazione.fields = {};
clu.wiz.IL.BillSalesOrders.step.AnteprimaOperazione.fields.HtmlResults = {};
clu.wiz.IL.BillSalesOrders.step.AnteprimaOperazione.fields.HtmlResults.id = 'custpage_htmlresults';


// ---------------------------------------------------------------------------------------------------------
// WIZARD IL Liquidazione IVA
// ---------------------------------------------------------------------------------------------------------
clu.wiz.IL.VatSettlement = {};
clu.wiz.IL.VatSettlement.func = {};
clu.wiz.IL.VatSettlement.vars = {};
clu.wiz.IL.VatSettlement.cnst = {};
// costanti legate al wizard
clu.wiz.IL.VatSettlement.cnst.ViewVatSettlement = 'viewvatsettlement';
clu.wiz.IL.VatSettlement.cnst.CalculateProvisionalVatSettlement = 'calculateprovisionalvatsettlement';
clu.wiz.IL.VatSettlement.cnst.CalculateDefinitiveVatSettlement = 'calculatedefinitivevatsettlement';
clu.wiz.IL.VatSettlement.cnst.CalculateAnnualVatSettlement = 'calculateannualvatsettlement';
// script legati al wizard
clu.wiz.IL.VatSettlement.script = {};
clu.wiz.IL.VatSettlement.script.SRV = {};
clu.wiz.IL.VatSettlement.script.SRV.id = 'customscript_clu_il25';
clu.wiz.IL.VatSettlement.script.SRV.deployments = {};
clu.wiz.IL.VatSettlement.script.SRV.deployments.VatSettlement = {};
clu.wiz.IL.VatSettlement.script.SRV.deployments.VatSettlement.id = 'customdeploy_clu_il25_1';
clu.wiz.IL.VatSettlement.script.SRV.params = {};
clu.wiz.IL.VatSettlement.script.SRV.params.LivelloVerboseDebug = {};
clu.wiz.IL.VatSettlement.script.SRV.params.LivelloVerboseDebug.id = 'custscript_clu_il25_1';
clu.wiz.IL.VatSettlement.script.SRV.params.LimitaVerboseDebugA = {};
clu.wiz.IL.VatSettlement.script.SRV.params.LimitaVerboseDebugA.id = 'custscript_clu_il25_2';
clu.wiz.IL.VatSettlement.script.CLI = {};
clu.wiz.IL.VatSettlement.script.CLI.id = 'customscript_clu_il26';

// ---
// CAMPI COMUNI
// ---
clu.wiz.IL.VatSettlement.fields = {};
clu.wiz.IL.VatSettlement.fields.IdCurrentStep = {};
clu.wiz.IL.VatSettlement.fields.IdCurrentStep.id = 'custpage_current_step_client';
clu.wiz.IL.VatSettlement.fields.UserEmail = {};
clu.wiz.IL.VatSettlement.fields.UserEmail.id = 'custpage_user_email_client';
clu.wiz.IL.VatSettlement.fields.ClientData = {};
clu.wiz.IL.VatSettlement.fields.ClientData.id = 'custpage_clientdata_client';
clu.wiz.IL.VatSettlement.fields.VerboseDebug_Viewer = {};
clu.wiz.IL.VatSettlement.fields.VerboseDebug_Viewer.id = 'custpage_verbosedebugviewer_client';
// ---
// STEP
// ---
clu.wiz.IL.VatSettlement.step = {};
clu.wiz.IL.VatSettlement.step.SelectFilter = {};
clu.wiz.IL.VatSettlement.step.SelectFilter.id = 'selectfilter';
clu.wiz.IL.VatSettlement.step.SelectTaxPeriod = {};
clu.wiz.IL.VatSettlement.step.SelectTaxPeriod.id = 'selecttaxperiod';
clu.wiz.IL.VatSettlement.step.WaitExtractData = {};
clu.wiz.IL.VatSettlement.step.WaitExtractData.id = 'waitextractdata';
clu.wiz.IL.VatSettlement.step.PeriodData = {};
clu.wiz.IL.VatSettlement.step.PeriodData.id = 'perioddata';
clu.wiz.IL.VatSettlement.step.VatCompensation = {};
clu.wiz.IL.VatSettlement.step.VatCompensation.id = 'vatcompensation';
clu.wiz.IL.VatSettlement.step.ViewVatSettlement = {};
clu.wiz.IL.VatSettlement.step.ViewVatSettlement.id = 'viewvatsettlement';
// ---
// CAMPI STEP
// ---
clu.wiz.IL.VatSettlement.step.SelectFilter.fields = {};
clu.wiz.IL.VatSettlement.step.SelectFilter.fields.Subsidiary = {};
clu.wiz.IL.VatSettlement.step.SelectFilter.fields.Subsidiary.id = 'custpage_subsidiary';
clu.wiz.IL.VatSettlement.step.SelectFilter.fields.Operation = {};
clu.wiz.IL.VatSettlement.step.SelectFilter.fields.Operation.id = 'custpage_operation';
clu.wiz.IL.VatSettlement.step.SelectTaxPeriod.fields = {};
clu.wiz.IL.VatSettlement.step.SelectTaxPeriod.fields.TaxPeriod = {};
clu.wiz.IL.VatSettlement.step.SelectTaxPeriod.fields.TaxPeriod.id = 'custpage_taxperiod';
clu.wiz.IL.VatSettlement.step.WaitExtractData.fields = {};
clu.wiz.IL.VatSettlement.step.WaitExtractData.fields.ExtractDataComplete = {};
clu.wiz.IL.VatSettlement.step.WaitExtractData.fields.ExtractDataComplete.id = 'custpage_extractdatacomplete';
clu.wiz.IL.VatSettlement.step.WaitExtractData.fields.VATSettlementName = {};
clu.wiz.IL.VatSettlement.step.WaitExtractData.fields.VATSettlementName.id = 'custpage_vatsettlementname';
clu.wiz.IL.VatSettlement.step.WaitExtractData.fields.VATSettlementStatusName = {};
clu.wiz.IL.VatSettlement.step.WaitExtractData.fields.VATSettlementStatusName.id = 'custpage_vatsettlementstatusname';
clu.wiz.IL.VatSettlement.step.WaitExtractData.fields.VATSettlementSchedTaskLogMsg = {};
clu.wiz.IL.VatSettlement.step.WaitExtractData.fields.VATSettlementSchedTaskLogMsg.id = 'custpage_vatsettlementschedtasklogmsg';
clu.wiz.IL.VatSettlement.step.PeriodData.fields = {};
clu.wiz.IL.VatSettlement.step.PeriodData.fields.PeriodDataHTML = {};
clu.wiz.IL.VatSettlement.step.PeriodData.fields.PeriodDataHTML.id = 'custpage_perioddatahtml';
clu.wiz.IL.VatSettlement.step.VatCompensation.fields = {};
clu.wiz.IL.VatSettlement.step.VatCompensation.fields.ViewHTML = {};
clu.wiz.IL.VatSettlement.step.VatCompensation.fields.ViewHTML.id = 'custpage_viewhtml';
clu.wiz.IL.VatSettlement.step.VatCompensation.fields.VatCompensationAdditionalClientData = {};
clu.wiz.IL.VatSettlement.step.VatCompensation.fields.VatCompensationAdditionalClientData.id = 'custpage_vatcompensationadditionalclientdata';
clu.wiz.IL.VatSettlement.step.ViewVatSettlement.fields = {};
clu.wiz.IL.VatSettlement.step.ViewVatSettlement.fields.ViewHTML = {};
clu.wiz.IL.VatSettlement.step.ViewVatSettlement.fields.ViewHTML.id = 'custpage_viewhtml';


// ---------------------------------------------------------------------------------------------------------
// WIZARD IL Blacklist
// ---------------------------------------------------------------------------------------------------------
clu.wiz.IL.Blacklist = {};
clu.wiz.IL.Blacklist.func = {};
clu.wiz.IL.Blacklist.vars = {};
clu.wiz.IL.Blacklist.cnst = {};
// script legati al wizard
clu.wiz.IL.Blacklist.script = {};
clu.wiz.IL.Blacklist.script.SRV = {};
clu.wiz.IL.Blacklist.script.SRV.id = 'customscript_clu_il30';
clu.wiz.IL.Blacklist.script.SRV.deployments = {};
clu.wiz.IL.Blacklist.script.SRV.deployments.Blacklist = {};
clu.wiz.IL.Blacklist.script.SRV.deployments.Blacklist.id = 'customdeploy_clu_il30_1';
clu.wiz.IL.Blacklist.script.SRV.params = {};
clu.wiz.IL.Blacklist.script.SRV.params.LivelloVerboseDebug = {};
clu.wiz.IL.Blacklist.script.SRV.params.LivelloVerboseDebug.id = 'custscript_clu_il30_1';
clu.wiz.IL.Blacklist.script.SRV.params.LimitaVerboseDebugA = {};
clu.wiz.IL.Blacklist.script.SRV.params.LimitaVerboseDebugA.id = 'custscript_clu_il30_2';
clu.wiz.IL.Blacklist.script.CLI = {};
clu.wiz.IL.Blacklist.script.CLI.id = 'customscript_clu_il31';
// ---
// CAMPI COMUNI
// ---
clu.wiz.IL.Blacklist.fields = {};
clu.wiz.IL.Blacklist.fields.IdCurrentStep = {};
clu.wiz.IL.Blacklist.fields.IdCurrentStep.id = 'custpage_current_step_client';
clu.wiz.IL.Blacklist.fields.UserEmail = {};
clu.wiz.IL.Blacklist.fields.UserEmail.id = 'custpage_user_email_client';
clu.wiz.IL.Blacklist.fields.ClientData = {};
clu.wiz.IL.Blacklist.fields.ClientData.id = 'custpage_clientdata_client';
clu.wiz.IL.Blacklist.fields.VerboseDebug_Viewer = {};
clu.wiz.IL.Blacklist.fields.VerboseDebug_Viewer.id = 'custpage_verbosedebugviewer_client';
// ---
// STEP
// ---
clu.wiz.IL.Blacklist.step = {};
clu.wiz.IL.Blacklist.step.SelectFilter = {};
clu.wiz.IL.Blacklist.step.SelectFilter.id = 'selectfilter';
clu.wiz.IL.Blacklist.step.SelectData = {};
clu.wiz.IL.Blacklist.step.SelectData.id = 'selectdata';
clu.wiz.IL.Blacklist.step.AdditionalData = {};
clu.wiz.IL.Blacklist.step.AdditionalData.id = 'additionaldata';
// ---
// CAMPI STEP
// ---
clu.wiz.IL.Blacklist.step.SelectFilter.fields = {};
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Subsidiary = {};
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Subsidiary.id = 'custpage_subsidiary';
clu.wiz.IL.Blacklist.step.SelectFilter.fields.BlacklistCountry = {};
clu.wiz.IL.Blacklist.step.SelectFilter.fields.BlacklistCountry.id = 'custpage_blacklistcountry';
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Period = {};
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Period.id = 'custpage_period';
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Year = {};
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Year.id = 'custpage_year';
clu.wiz.IL.Blacklist.step.SelectData.fields = {};
clu.wiz.IL.Blacklist.step.SelectData.fields.SelectDataHTML = {};
clu.wiz.IL.Blacklist.step.SelectData.fields.SelectDataHTML.id = 'custpage_selectdatahtml';
clu.wiz.IL.Blacklist.step.SelectData.fields.DataFromClient = {};
clu.wiz.IL.Blacklist.step.SelectData.fields.DataFromClient.id = 'custpage_datafromclient';
clu.wiz.IL.Blacklist.step.AdditionalData.fields = {};
clu.wiz.IL.Blacklist.step.AdditionalData.fields.DeclarationSenderType = {};
clu.wiz.IL.Blacklist.step.AdditionalData.fields.DeclarationSenderType.id = 'custpage_declarationsendertype';
clu.wiz.IL.Blacklist.step.AdditionalData.fields.DeclarationType = {};
clu.wiz.IL.Blacklist.step.AdditionalData.fields.DeclarationType.id = 'custpage_declarationtype';
clu.wiz.IL.Blacklist.step.AdditionalData.fields.CommunicationNumber = {};
clu.wiz.IL.Blacklist.step.AdditionalData.fields.CommunicationNumber.id = 'custpage_communicationnumber';
clu.wiz.IL.Blacklist.step.AdditionalData.fields.DocumentNumber = {};
clu.wiz.IL.Blacklist.step.AdditionalData.fields.DocumentNumber.id = 'custpage_documentnumber';
clu.wiz.IL.Blacklist.step.AdditionalData.fields.RepresentativeOfCompany = {};
clu.wiz.IL.Blacklist.step.AdditionalData.fields.RepresentativeOfCompany.id = 'custpage_representativeofcompany';
clu.wiz.IL.Blacklist.step.AdditionalData.fields.IntermediateFiscalCode = {};
clu.wiz.IL.Blacklist.step.AdditionalData.fields.IntermediateFiscalCode.id = 'custpage_intermediatefiscalcode';
clu.wiz.IL.Blacklist.step.AdditionalData.fields.IntermediateCAFNumber = {};
clu.wiz.IL.Blacklist.step.AdditionalData.fields.IntermediateCAFNumber.id = 'custpage_intermediatecafnumber';
clu.wiz.IL.Blacklist.step.AdditionalData.fields.IntermediateContractDate = {};
clu.wiz.IL.Blacklist.step.AdditionalData.fields.IntermediateContractDate.id = 'custpage_intermediatecontractdate';
clu.wiz.IL.Blacklist.step.AdditionalData.fields.DeclarationPromise = {};
clu.wiz.IL.Blacklist.step.AdditionalData.fields.DeclarationPromise.id = 'custpage_declarationpromise';
clu.wiz.IL.Blacklist.step.AdditionalData.fields.SoftwareProducerFiscalCode = {};
clu.wiz.IL.Blacklist.step.AdditionalData.fields.SoftwareProducerFiscalCode.id = 'custpage_softwareproducerfiscalcode';
// ---
// VALORI CAMPI STEP
// ---
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Period.values = {};
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Period.values.January = '01';
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Period.values.February = '02';
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Period.values.March = '03';
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Period.values.April = '04';
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Period.values.May = '05';
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Period.values.June = '06';
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Period.values.July = '07';
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Period.values.August = '08';
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Period.values.September = '09';
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Period.values.October = '10';
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Period.values.November = '11';
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Period.values.December = '12';
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Period.values.Quarter1 = 'T1';
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Period.values.Quarter2 = 'T2';
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Period.values.Quarter3 = 'T3';
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Period.values.Quarter4 = 'T4';
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Period.values.Annual = 'ANNUAL';
clu.wiz.IL.Blacklist.step.AdditionalData.fields.DeclarationSenderType.values = {};
clu.wiz.IL.Blacklist.step.AdditionalData.fields.DeclarationSenderType.values.IdDeclarationSentByCompanyContributor = 1;
clu.wiz.IL.Blacklist.step.AdditionalData.fields.DeclarationSenderType.values.IdDeclarationSentByIntermediateOrCAF = 10;
clu.wiz.IL.Blacklist.step.AdditionalData.fields.DeclarationType.values = {};
clu.wiz.IL.Blacklist.step.AdditionalData.fields.DeclarationType.values.IdStandardDeclaration = 1;
clu.wiz.IL.Blacklist.step.AdditionalData.fields.DeclarationType.values.IdSubstituteDeclaration = 2;
clu.wiz.IL.Blacklist.step.AdditionalData.fields.DeclarationType.values.IdCancellationDeclaration = 3;
clu.wiz.IL.Blacklist.step.AdditionalData.fields.DeclarationPromise.values = {};
clu.wiz.IL.Blacklist.step.AdditionalData.fields.DeclarationPromise.values.IdDeclarationMadeByCompanyContributor = 0;
clu.wiz.IL.Blacklist.step.AdditionalData.fields.DeclarationPromise.values.IdDeclarationMadeByIntermediate = 1;


// ---------------------------------------------------------------------------------------------------------
// WIZARD IL Withholding Tax Declaration
// ---------------------------------------------------------------------------------------------------------
clu.wiz.IL.WhtDeclaration = {};
clu.wiz.IL.WhtDeclaration.func = {};
clu.wiz.IL.WhtDeclaration.vars = {};
clu.wiz.IL.WhtDeclaration.cnst = {};
// script legati al wizard
clu.wiz.IL.WhtDeclaration.script = {};
clu.wiz.IL.WhtDeclaration.script.SRV = {};
clu.wiz.IL.WhtDeclaration.script.SRV.id = 'customscript_clu_il45';
clu.wiz.IL.WhtDeclaration.script.SRV.deployments = {};
clu.wiz.IL.WhtDeclaration.script.SRV.deployments.WhtDeclaration = {};
clu.wiz.IL.WhtDeclaration.script.SRV.deployments.WhtDeclaration.id = 'customdeploy_clu_il45_1';
clu.wiz.IL.WhtDeclaration.script.SRV.params = {};
clu.wiz.IL.WhtDeclaration.script.SRV.params.LivelloVerboseDebug = {};
clu.wiz.IL.WhtDeclaration.script.SRV.params.LivelloVerboseDebug.id = 'custscript_clu_il45_1';
clu.wiz.IL.WhtDeclaration.script.SRV.params.LimitaVerboseDebugA = {};
clu.wiz.IL.WhtDeclaration.script.SRV.params.LimitaVerboseDebugA.id = 'custscript_clu_il45_2';
clu.wiz.IL.WhtDeclaration.script.CLI = {};
clu.wiz.IL.WhtDeclaration.script.CLI.id = 'customscript_clu_il46';
// ---
// CAMPI COMUNI
// ---
clu.wiz.IL.WhtDeclaration.fields = {};
clu.wiz.IL.WhtDeclaration.fields.IdCurrentStep = {};
clu.wiz.IL.WhtDeclaration.fields.IdCurrentStep.id = 'custpage_current_step_client';
clu.wiz.IL.WhtDeclaration.fields.UserEmail = {};
clu.wiz.IL.WhtDeclaration.fields.UserEmail.id = 'custpage_user_email_client';
clu.wiz.IL.WhtDeclaration.fields.ClientData = {};
clu.wiz.IL.WhtDeclaration.fields.ClientData.id = 'custpage_clientdata_client';
clu.wiz.IL.WhtDeclaration.fields.VerboseDebug_Viewer = {};
clu.wiz.IL.WhtDeclaration.fields.VerboseDebug_Viewer.id = 'custpage_verbosedebugviewer_client';
// ---
// STEP
// ---
clu.wiz.IL.WhtDeclaration.step = {};
clu.wiz.IL.WhtDeclaration.step.SelectFilter = {};
clu.wiz.IL.WhtDeclaration.step.SelectFilter.id = 'selectfilter';
clu.wiz.IL.WhtDeclaration.step.SelectData = {};
clu.wiz.IL.WhtDeclaration.step.SelectData.id = 'selectdata';
clu.wiz.IL.WhtDeclaration.step.AdditionalData = {};
clu.wiz.IL.WhtDeclaration.step.AdditionalData.id = 'additionaldata';
// ---
// CAMPI STEP
// ---
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields = {};
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Subsidiary = {};
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Subsidiary.id = 'custpage_subsidiary';
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Period = {};
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Period.id = 'custpage_period';
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Year = {};
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Year.id = 'custpage_year';
clu.wiz.IL.WhtDeclaration.step.SelectData.fields = {};
clu.wiz.IL.WhtDeclaration.step.SelectData.fields.SelectDataHTML = {};
clu.wiz.IL.WhtDeclaration.step.SelectData.fields.SelectDataHTML.id = 'custpage_selectdatahtml';
clu.wiz.IL.WhtDeclaration.step.SelectData.fields.DataFromClient = {};
clu.wiz.IL.WhtDeclaration.step.SelectData.fields.DataFromClient.id = 'custpage_datafromclient';
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields = {};
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.DeclarationSenderType = {};
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.DeclarationSenderType.id = 'custpage_declarationsendertype';
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.DeclarationType = {};
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.DeclarationType.id = 'custpage_declarationtype';
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.CommunicationNumber = {};
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.CommunicationNumber.id = 'custpage_communicationnumber';
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.DocumentNumber = {};
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.DocumentNumber.id = 'custpage_documentnumber';
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.Anticipation = {};
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.Anticipation.id = 'custpage_anticipation';
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.RepresentativeOfCompany = {};
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.RepresentativeOfCompany.id = 'custpage_representativeofcompany';
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.IntermediateFiscalCode = {};
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.IntermediateFiscalCode.id = 'custpage_intermediatefiscalcode';
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.IntermediateCAFNumber = {};
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.IntermediateCAFNumber.id = 'custpage_intermediatecafnumber';
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.IntermediateContractDate = {};
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.IntermediateContractDate.id = 'custpage_intermediatecontractdate';
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.IntermediateSignature = {};
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.IntermediateSignature.id = 'custpage_intermediatesignature';
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.CompanySignature = {};
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.CompanySignature.id = 'custpage_companysignature';
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.CompanySignatureDate = {};
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.CompanySignatureDate.id = 'custpage_companysignaturedate';
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.DeclarationPromise = {};
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.DeclarationPromise.id = 'custpage_declarationpromise';
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.SoftwareProducerFiscalCode = {};
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.SoftwareProducerFiscalCode.id = 'custpage_softwareproducerfiscalcode';
// ---
// VALORI CAMPI STEP
// ---
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Period.values = {};
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Period.values.January = '01';
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Period.values.February = '02';
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Period.values.March = '03';
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Period.values.April = '04';
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Period.values.May = '05';
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Period.values.June = '06';
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Period.values.July = '07';
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Period.values.August = '08';
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Period.values.September = '09';
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Period.values.October = '10';
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Period.values.November = '11';
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Period.values.December = '12';
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Period.values.Quarter1 = 'T1';
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Period.values.Quarter2 = 'T2';
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Period.values.Quarter3 = 'T3';
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Period.values.Quarter4 = 'T4';
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Period.values.Annual = 'AA';
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.DeclarationSenderType.values = {};
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.DeclarationSenderType.values.IdDeclarationSentByCompanyContributor = 1;
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.DeclarationSenderType.values.IdDeclarationSentByIntermediateOrCAF = 10;
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.DeclarationType.values = {};
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.DeclarationType.values.IdStandardDeclaration = 1;
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.DeclarationType.values.IdSubstituteDeclaration = 2;
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.DeclarationType.values.IdCancellationDeclaration = 3;
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.Anticipation.values = {};
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.Anticipation.values.No = 0;
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.Anticipation.values.Yes = 1;
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.IntermediateSignature.values = {};
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.IntermediateSignature.values.NotSigned = 0;
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.IntermediateSignature.values.Signed = 1;
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.CompanySignature.values = {};
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.CompanySignature.values.NotSigned = 0;
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.CompanySignature.values.Signed = 1;
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.DeclarationPromise.values = {};
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.DeclarationPromise.values.IdDeclarationMadeAndSentByTaxPayer = 0;
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.DeclarationPromise.values.IdDeclarationMadeByTaxPayerAndSentByIntermediate = 1;
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.DeclarationPromise.values.IdDeclarationMadeAndSentByIntermediate = 2;


// ---------------------------------------------------------------------------------------------------------
// WIZARD IL Annual Transaction Declaration
// ---------------------------------------------------------------------------------------------------------
clu.wiz.IL.AnnualTranDecl = {};
clu.wiz.IL.AnnualTranDecl.func = {};
clu.wiz.IL.AnnualTranDecl.vars = {};
clu.wiz.IL.AnnualTranDecl.cnst = {};
// script legati al wizard
clu.wiz.IL.AnnualTranDecl.script = {};
clu.wiz.IL.AnnualTranDecl.script.SRV = {};
clu.wiz.IL.AnnualTranDecl.script.SRV.id = 'customscript_clu_il49';
clu.wiz.IL.AnnualTranDecl.script.SRV.deployments = {};
clu.wiz.IL.AnnualTranDecl.script.SRV.deployments.AnnualTranDecl = {};
clu.wiz.IL.AnnualTranDecl.script.SRV.deployments.AnnualTranDecl.id = 'customdeploy_clu_il49_1';
clu.wiz.IL.AnnualTranDecl.script.SRV.params = {};
clu.wiz.IL.AnnualTranDecl.script.SRV.params.LivelloVerboseDebug = {};
clu.wiz.IL.AnnualTranDecl.script.SRV.params.LivelloVerboseDebug.id = 'custscript_clu_il49_1';
clu.wiz.IL.AnnualTranDecl.script.SRV.params.LimitaVerboseDebugA = {};
clu.wiz.IL.AnnualTranDecl.script.SRV.params.LimitaVerboseDebugA.id = 'custscript_clu_il49_2';
clu.wiz.IL.AnnualTranDecl.script.CLI = {};
clu.wiz.IL.AnnualTranDecl.script.CLI.id = 'customscript_clu_il50';
// ---
// CAMPI COMUNI
// ---
clu.wiz.IL.AnnualTranDecl.fields = {};
clu.wiz.IL.AnnualTranDecl.fields.IdCurrentStep = {};
clu.wiz.IL.AnnualTranDecl.fields.IdCurrentStep.id = 'custpage_current_step_client';
clu.wiz.IL.AnnualTranDecl.fields.UserEmail = {};
clu.wiz.IL.AnnualTranDecl.fields.UserEmail.id = 'custpage_user_email_client';
clu.wiz.IL.AnnualTranDecl.fields.ClientData = {};
clu.wiz.IL.AnnualTranDecl.fields.ClientData.id = 'custpage_clientdata_client';
clu.wiz.IL.AnnualTranDecl.fields.VerboseDebug_Viewer = {};
clu.wiz.IL.AnnualTranDecl.fields.VerboseDebug_Viewer.id = 'custpage_verbosedebugviewer_client';
// ---
// STEP
// ---
clu.wiz.IL.AnnualTranDecl.step = {};
clu.wiz.IL.AnnualTranDecl.step.SelectFilter = {};
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.id = 'selectfilter';
clu.wiz.IL.AnnualTranDecl.step.AdditionalData = {};
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.id = 'additionaldata';
// ---
// CAMPI STEP
// ---
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields = {};
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Subsidiary = {};
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Subsidiary.id = 'custpage_subsidiary';
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Period = {};
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Period.id = 'custpage_period';
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Year = {};
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Year.id = 'custpage_year';
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.TypeOperation = {};
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.TypeOperation.id = 'custpage_typeoperation';
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields = {};
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.DeclarationSenderType = {};
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.DeclarationSenderType.id = 'custpage_declarationsendertype';
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.DeclarationType = {};
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.DeclarationType.id = 'custpage_declarationtype';
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.CommunicationNumber = {};
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.CommunicationNumber.id = 'custpage_communicationnumber';
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.DocumentNumber = {};
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.DocumentNumber.id = 'custpage_documentnumber';
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.RepresentativeOfCompany = {};
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.RepresentativeOfCompany.id = 'custpage_representativeofcompany';
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.IntermediateFiscalCode = {};
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.IntermediateFiscalCode.id = 'custpage_intermediatefiscalcode';
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.IntermediateCAFNumber = {};
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.IntermediateCAFNumber.id = 'custpage_intermediatecafnumber';
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.IntermediateContractDate = {};
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.IntermediateContractDate.id = 'custpage_intermediatecontractdate';
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.DeclarationPromise = {};
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.DeclarationPromise.id = 'custpage_declarationpromise';
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.SoftwareProducerFiscalCode = {};
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.SoftwareProducerFiscalCode.id = 'custpage_softwareproducerfiscalcode';
// ---
// VALORI CAMPI STEP
// ---
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Period.values = {};
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Period.values.January = '01';
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Period.values.February = '02';
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Period.values.March = '03';
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Period.values.April = '04';
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Period.values.May = '05';
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Period.values.June = '06';
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Period.values.July = '07';
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Period.values.August = '08';
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Period.values.September = '09';
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Period.values.October = '10';
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Period.values.November = '11';
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Period.values.December = '12';
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Period.values.Quarter1 = 'T1';
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Period.values.Quarter2 = 'T2';
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Period.values.Quarter3 = 'T3';
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Period.values.Quarter4 = 'T4';
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Period.values.Annual = 'AA';
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.TypeOperation.values = {};
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.TypeOperation.values.CheckData = 'CLU_IL__WIZ_ANNUALTRANDECL__TYPEOPERATION__CHECKDATA';
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.TypeOperation.values.GenerateFile = 'CLU_IL__WIZ_ANNUALTRANDECL__TYPEOPERATION__GENERATEFILE';
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.DeclarationSenderType.values = {};
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.DeclarationSenderType.values.IdDeclarationSentByCompanyContributor = 1;
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.DeclarationSenderType.values.IdDeclarationSentByIntermediateOrCAF = 10;
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.DeclarationType.values = {};
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.DeclarationType.values.IdStandardDeclaration = 1;
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.DeclarationType.values.IdSubstituteDeclaration = 2;
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.DeclarationType.values.IdCancellationDeclaration = 3;
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.DeclarationPromise.values = {};
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.DeclarationPromise.values.IdDeclarationMadeByCompanyContributor = 0;
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.DeclarationPromise.values.IdDeclarationMadeByIntermediate = 1;


// ---------------------------------------------------------------------------------------------------------
// WIZARD IL Intrastat
// ---------------------------------------------------------------------------------------------------------
clu.wiz.IL.Intrastat = {};
clu.wiz.IL.Intrastat.func = {};
clu.wiz.IL.Intrastat.vars = {};
clu.wiz.IL.Intrastat.cnst = {};
// script legati al wizard
clu.wiz.IL.Intrastat.script = {};
clu.wiz.IL.Intrastat.script.SRV = {};
clu.wiz.IL.Intrastat.script.SRV.id = 'customscript_clu_il55';
clu.wiz.IL.Intrastat.script.SRV.deployments = {};
clu.wiz.IL.Intrastat.script.SRV.deployments.Intrastat = {};
clu.wiz.IL.Intrastat.script.SRV.deployments.Intrastat.id = 'customdeploy_clu_il55_1';
clu.wiz.IL.Intrastat.script.SRV.params = {};
clu.wiz.IL.Intrastat.script.SRV.params.LivelloVerboseDebug = {};
clu.wiz.IL.Intrastat.script.SRV.params.LivelloVerboseDebug.id = 'custscript_clu_il55_1';
clu.wiz.IL.Intrastat.script.SRV.params.LimitaVerboseDebugA = {};
clu.wiz.IL.Intrastat.script.SRV.params.LimitaVerboseDebugA.id = 'custscript_clu_il55_2';
clu.wiz.IL.Intrastat.script.CLI = {};
clu.wiz.IL.Intrastat.script.CLI.id = 'customscript_clu_il56';
// ---
// CAMPI COMUNI
// ---
clu.wiz.IL.Intrastat.fields = {};
clu.wiz.IL.Intrastat.fields.IdCurrentStep = {};
clu.wiz.IL.Intrastat.fields.IdCurrentStep.id = 'custpage_current_step_client';
clu.wiz.IL.Intrastat.fields.UserEmail = {};
clu.wiz.IL.Intrastat.fields.UserEmail.id = 'custpage_user_email_client';
clu.wiz.IL.Intrastat.fields.ClientData = {};
clu.wiz.IL.Intrastat.fields.ClientData.id = 'custpage_clientdata_client';
clu.wiz.IL.Intrastat.fields.VerboseDebug_Viewer = {};
clu.wiz.IL.Intrastat.fields.VerboseDebug_Viewer.id = 'custpage_verbosedebugviewer_client';
// ---
// STEP
// ---
clu.wiz.IL.Intrastat.step = {};
clu.wiz.IL.Intrastat.step.SelectFilter = {};
clu.wiz.IL.Intrastat.step.SelectFilter.id = 'selectfilter';
clu.wiz.IL.Intrastat.step.AdditionalData = {};
clu.wiz.IL.Intrastat.step.AdditionalData.id = 'additionaldata';
// ---
// CAMPI STEP
// ---
clu.wiz.IL.Intrastat.step.SelectFilter.fields = {};
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Subsidiary = {};
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Subsidiary.id = 'custpage_subsidiary';
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Period = {};
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Period.id = 'custpage_period';
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Year = {};
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Year.id = 'custpage_year';
clu.wiz.IL.Intrastat.step.SelectFilter.fields.TypeOperation = {};
clu.wiz.IL.Intrastat.step.SelectFilter.fields.TypeOperation.id = 'custpage_typeoperation';
clu.wiz.IL.Intrastat.step.AdditionalData.fields = {};
clu.wiz.IL.Intrastat.step.AdditionalData.fields.DeclarationSenderType = {};
clu.wiz.IL.Intrastat.step.AdditionalData.fields.DeclarationSenderType.id = 'custpage_declarationsendertype';
clu.wiz.IL.Intrastat.step.AdditionalData.fields.DeclarationType = {};
clu.wiz.IL.Intrastat.step.AdditionalData.fields.DeclarationType.id = 'custpage_declarationtype';
clu.wiz.IL.Intrastat.step.AdditionalData.fields.DeclarationNumberSales = {};
clu.wiz.IL.Intrastat.step.AdditionalData.fields.DeclarationNumberSales.id = 'custpage_declarationnumbersales';
clu.wiz.IL.Intrastat.step.AdditionalData.fields.DeclarationNumberPurchase = {};
clu.wiz.IL.Intrastat.step.AdditionalData.fields.DeclarationNumberPurchase.id = 'custpage_declarationnumberpurchase';
clu.wiz.IL.Intrastat.step.AdditionalData.fields.DelegateSubjectVATRegNumber = {};
clu.wiz.IL.Intrastat.step.AdditionalData.fields.DelegateSubjectVATRegNumber.id = 'custpage_delegatesubjectvatregnumber';
clu.wiz.IL.Intrastat.step.AdditionalData.fields.ChangePeriodicity = {};
clu.wiz.IL.Intrastat.step.AdditionalData.fields.ChangePeriodicity.id = 'custpage_changepriodicity';
clu.wiz.IL.Intrastat.step.AdditionalData.fields.FirstDeclaration = {};
clu.wiz.IL.Intrastat.step.AdditionalData.fields.FirstDeclaration.id = 'custpage_firstdeclaration';
clu.wiz.IL.Intrastat.step.AdditionalData.fields.CheckSalesMandatoryField = {};
clu.wiz.IL.Intrastat.step.AdditionalData.fields.CheckSalesMandatoryField.id = 'custpage_checksalesmandatoryfield';
clu.wiz.IL.Intrastat.step.AdditionalData.fields.CheckPurchaseMandatoryField = {};
clu.wiz.IL.Intrastat.step.AdditionalData.fields.CheckPurchaseMandatoryField.id = 'custpage_checkpurchasemandatoryfield';
clu.wiz.IL.Intrastat.step.AdditionalData.fields.CustomsCode = {};
clu.wiz.IL.Intrastat.step.AdditionalData.fields.CustomsCode.id = 'custpage_customscode';

// ---
// VALORI CAMPI STEP
// ---
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Period.values = {};
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Period.values.January = '01';
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Period.values.February = '02';
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Period.values.March = '03';
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Period.values.April = '04';
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Period.values.May = '05';
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Period.values.June = '06';
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Period.values.July = '07';
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Period.values.August = '08';
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Period.values.September = '09';
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Period.values.October = '10';
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Period.values.November = '11';
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Period.values.December = '12';
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Period.values.Quarter1 = 'Q1';
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Period.values.Quarter2 = 'Q2';
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Period.values.Quarter3 = 'Q3';
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Period.values.Quarter4 = 'Q4';
clu.wiz.IL.Intrastat.step.SelectFilter.fields.TypeOperation.values = {};
clu.wiz.IL.Intrastat.step.SelectFilter.fields.TypeOperation.values.CheckData = 'CLU_IL__WIZ_INTRASTAT__TYPEOPERATION__CHECKDATA';
clu.wiz.IL.Intrastat.step.SelectFilter.fields.TypeOperation.values.GenerateFile = 'CLU_IL__WIZ_INTRASTAT__TYPEOPERATION__GENERATEFILE';
clu.wiz.IL.Intrastat.step.SelectFilter.fields.TypeOperation.values.EnterPreviousDeclaration = 'CLU_IL__WIZ_INTRASTAT__TYPEOPERATION__ENTERPREVIOUSDECLARATION';
clu.wiz.IL.Intrastat.step.AdditionalData.fields.DeclarationSenderType.values = {};
clu.wiz.IL.Intrastat.step.AdditionalData.fields.DeclarationSenderType.values.IdDeclarationSentByCompanyContributor = 1;
clu.wiz.IL.Intrastat.step.AdditionalData.fields.DeclarationSenderType.values.IdDeclarationSentByDelegateSubject = 2;
clu.wiz.IL.Intrastat.step.AdditionalData.fields.DeclarationType.values = {};
clu.wiz.IL.Intrastat.step.AdditionalData.fields.DeclarationType.values.IdStandardDeclaration = 1;
clu.wiz.IL.Intrastat.step.AdditionalData.fields.DeclarationType.values.IdCorrectiveDeclaration = 2;
clu.wiz.IL.Intrastat.step.AdditionalData.fields.ChangePeriodicity.values = {};
clu.wiz.IL.Intrastat.step.AdditionalData.fields.ChangePeriodicity.values.FullQuarter = 0;
clu.wiz.IL.Intrastat.step.AdditionalData.fields.ChangePeriodicity.values.FirstMonth = 8;
clu.wiz.IL.Intrastat.step.AdditionalData.fields.ChangePeriodicity.values.FirstAndSecondMonth = 9;
clu.wiz.IL.Intrastat.step.AdditionalData.fields.FirstDeclaration.values = {};
clu.wiz.IL.Intrastat.step.AdditionalData.fields.FirstDeclaration.values.StandardDeclation = 0;
clu.wiz.IL.Intrastat.step.AdditionalData.fields.FirstDeclaration.values.FirstDeclaration = 7;
clu.wiz.IL.Intrastat.step.AdditionalData.fields.FirstDeclaration.values.VATChangendOrActivityClosed = 8;
clu.wiz.IL.Intrastat.step.AdditionalData.fields.FirstDeclaration.values.FirstDeclarationPostVATChanged = 9;




// *********************************************************************************************************
// IL CLIENT REPORTS
// *********************************************************************************************************

// ---------------------------------------------------------------------------------------------------------
// VAT REGISTER DATA PROXY
// ---------------------------------------------------------------------------------------------------------
clu.sui.IL.VatRegisterReportDataProxy = {};
// ---------------------------------------------------------------------------------------------------------

// ---------------------------------------------------------------------------------------------------------
// GENERAL LEDGER DATA PROXY
// ---------------------------------------------------------------------------------------------------------
clu.sui.IL.GLReportDataProxy = {};
// ---------------------------------------------------------------------------------------------------------

// ---------------------------------------------------------------------------------------------------------
// TRANSACTIONS EXTRACTOR
// ---------------------------------------------------------------------------------------------------------
clu.sui.IL.VatRegisterPagesCreator = {};
// ---------------------------------------------------------------------------------------------------------
// SCRIPT
clu.sui.IL.VatRegisterPagesCreator.script = {};
clu.sui.IL.VatRegisterPagesCreator.script.SRV = {};
clu.sui.IL.VatRegisterPagesCreator.script.SRV.id = 'customscript_clu_il37';
clu.sui.IL.VatRegisterPagesCreator.script.SRV.deployments = {};
clu.sui.IL.VatRegisterPagesCreator.script.SRV.deployments.VatRegisterPagesCreator = {};
clu.sui.IL.VatRegisterPagesCreator.script.SRV.deployments.VatRegisterPagesCreator.id = 'customdeploy_clu_il37_1';

// ---------------------------------------------------------------------------------------------------------
// FILE PROXY
// ---------------------------------------------------------------------------------------------------------
clu.sui.IL.AppsFileProxy = {};
// ---------------------------------------------------------------------------------------------------------
// SCRIPT
clu.sui.IL.AppsFileProxy.script = {};
clu.sui.IL.AppsFileProxy.script.SRV = {};
clu.sui.IL.AppsFileProxy.script.SRV.id = 'customscript_clu_il35';
clu.sui.IL.AppsFileProxy.script.SRV.deployments = {};
clu.sui.IL.AppsFileProxy.script.SRV.deployments.AppsFileProxy = {};
clu.sui.IL.AppsFileProxy.script.SRV.deployments.AppsFileProxy.id = 'customdeploy_clu_il35_1';


// ---------------------------------------------------------------------------------------------------------
// APP RUNNER
// ---------------------------------------------------------------------------------------------------------
clu.sui.IL.AppsRunner = {};
// ---------------------------------------------------------------------------------------------------------

// SCRIPT
clu.sui.IL.AppsRunner.script = {};
clu.sui.IL.AppsRunner.script.SRV = {};
clu.sui.IL.AppsRunner.script.SRV.id = 'customscript_clu_il33';
clu.sui.IL.AppsRunner.script.SRV.deployments = {};
clu.sui.IL.AppsRunner.script.SRV.deployments.AppsRunner = {};
clu.sui.IL.AppsRunner.script.SRV.deployments.AppsRunner.id = 'customdeploy_clu_il33_1';
clu.sui.IL.AppsRunner.script.SRV.params = {};
clu.sui.IL.AppsRunner.script.SRV.params.FileProxyScriptId = {};
clu.sui.IL.AppsRunner.script.SRV.params.FileProxyScriptId.id = 'custscript_clu_il33_2';
clu.sui.IL.AppsRunner.script.SRV.params.DataProxyScriptId = {};
clu.sui.IL.AppsRunner.script.SRV.params.DataProxyScriptId.id = 'custscript_clu_il33_1';
clu.sui.IL.AppsRunner.script.SRV.params.IsDebugMode = {};
clu.sui.IL.AppsRunner.script.SRV.params.IsDebugMode.id = 'custscript_clu_il33_3';

// FORM FIELDS
clu.sui.IL.AppsRunner.fields = {};
clu.sui.IL.AppsRunner.fields.AppRunnerIFrame = 'custpage_iframe';
// ---------------------------------------------------------------------------------------------------------

// *********************************************************************************************************
// END IL CLIENT REPORTS
// *********************************************************************************************************

/***
 * SAVED SEARCH
 * @type {{MaximumInvoiceDate:{id:string}, MaximumBillDate:{id:string}, MaximumInvoiceAndCreditMemoDate:{id:string},MaximumCreditMemoDate:{id:string}, MaximumCreditMemoDate:{id:string},MaximumDeliveryNoteDate:{id:string},MaximumItemFulfillmentDate:{id:string},MaximumECPurchaseDate:{id:string},MaximumNonECPurchaseDate:{id:string},MaximumInvoiceAndCreditMemoDateForRevCh_ECPurchase:{id:string},MaximumInvoiceAndCreditMemoDateForRevCh_NonECPurchase:{id:string},MaximumInvoiceAndCreditMemoDateForRevCh_NationalPurchase:{id:string},MaximumInvoiceAndCreditMemoDateForRevCh_NationalAndNonECPurchase:{id:string},AllInvoices:{id:string}}}
 */
clu.search.IL = {};
clu.search.IL.MaximumInvoiceDate = {};
clu.search.IL.MaximumInvoiceDate.id = 'customsearch_clu_il38';
clu.search.IL.MaximumBillDate = {};
clu.search.IL.MaximumBillDate.id = 'customsearch_clu_il_max_bill_billcredit';
clu.search.IL.MaximumBillDateRevCh = {};
clu.search.IL.MaximumBillDateRevCh.id = 'customsearch_clu_il_max_bill_billcred_rc';
clu.search.IL.MaximumBillDateNonRevCh = {};
clu.search.IL.MaximumBillDateNonRevCh.id = 'customsearch_clu_il35';
clu.search.IL.MaximumInvoiceAndCreditMemoDate = {};
clu.search.IL.MaximumInvoiceAndCreditMemoDate.id = 'customsearch_clu_il40';
clu.search.IL.MaximumCreditMemoDate = {};
clu.search.IL.MaximumCreditMemoDate.id = 'customsearch_clu_il39';
clu.search.IL.MaximumDeliveryNoteDate = {};
clu.search.IL.MaximumDeliveryNoteDate.id = 'customsearch_clu_il6';
clu.search.IL.MaximumItemFulfillmentDate = {};
clu.search.IL.MaximumItemFulfillmentDate.id = 'customsearch_clu_il7';
clu.search.IL.MaximumECPurchaseDate = {};
clu.search.IL.MaximumECPurchaseDate.id = 'customsearch_clu_il36';
clu.search.IL.MaximumNonECPurchaseDate = {};
clu.search.IL.MaximumNonECPurchaseDate.id = 'customsearch_clu_il37';
clu.search.IL.MaximumInvoiceAndCreditMemoDateForRevCh_ECPurchase = {};
clu.search.IL.MaximumInvoiceAndCreditMemoDateForRevCh_ECPurchase.id = 'customsearch_clu_il41';
clu.search.IL.MaximumInvoiceAndCreditMemoDateForRevCh_NonECPurchase = {};
clu.search.IL.MaximumInvoiceAndCreditMemoDateForRevCh_NonECPurchase.id = 'customsearch_clu_il42';
clu.search.IL.MaximumInvoiceAndCreditMemoDateForRevCh_NationalPurchase = {};
clu.search.IL.MaximumInvoiceAndCreditMemoDateForRevCh_NationalPurchase.id = 'customsearch_clu_il43';
clu.search.IL.MaximumInvoiceAndCreditMemoDateForRevCh_NationalAndNonECPurchase = {};
clu.search.IL.MaximumInvoiceAndCreditMemoDateForRevCh_NationalAndNonECPurchase.id = 'customsearch_clu_il46';
clu.search.IL.MaximumEInvoiceDate = {};
clu.search.IL.MaximumEInvoiceDate.id = 'customsearch_clu_il77';
clu.search.IL.MaximumECreditMemoDate = {};
clu.search.IL.MaximumECreditMemoDate.id = 'customsearch_clu_il78';
clu.search.IL.MaximumEInvoiceAndECreditMemoDate = {};
clu.search.IL.MaximumEInvoiceAndECreditMemoDate.id = 'customsearch_clu_il79';
clu.search.IL.MaximumVatMossInvoiceDate = {};
clu.search.IL.MaximumVatMossInvoiceDate.id = 'customsearch_clu_il85';
clu.search.IL.MaximumVatMossCreditMemoDate = {};
clu.search.IL.MaximumVatMossCreditMemoDate.id = 'customsearch_clu_il86';
clu.search.IL.MaximumVatMossInvoiceAndVatMossCreditMemoDate = {};
clu.search.IL.MaximumVatMossInvoiceAndVatMossCreditMemoDate.id = 'customsearch_clu_il87';
clu.search.IL.MaximumVatMossCashSaleDate = {};
clu.search.IL.MaximumVatMossCashSaleDate.id = 'customsearch_clu_il88';
clu.search.IL.MaximumVatMossCashRefundDate = {};
clu.search.IL.MaximumVatMossCashRefundDate.id = 'customsearch_clu_il89';
clu.search.IL.AllInvoices = {};
clu.search.IL.AllInvoices.id = 'customsearch_clu_il10';
clu.search.IL.AllBills_JournalEntry = {};
clu.search.IL.AllBills_JournalEntry.id = 'customsearch_clu_il66';
clu.search.IL.AllBills_VendorBill = {};
clu.search.IL.AllBills_VendorBill.id = 'customsearch_clu_il67';
clu.search.IL.AllDeliveryNotes = {};
clu.search.IL.AllDeliveryNotes.id = 'customsearch_clu_il9';
clu.search.IL.NationalBills = {};
clu.search.IL.NationalBills.id = 'customsearch_clu_il44';
clu.search.IL.NationalVendorCredits = {};
clu.search.IL.NationalVendorCredits.id = 'customsearch_clu_il45';
clu.search.IL.EcBills = {};
clu.search.IL.EcBills.id = 'customsearch_clu_il14';
clu.search.IL.EcVendorCredits = {};
clu.search.IL.EcVendorCredits.id = 'customsearch_clu_il17';
clu.search.IL.ExtraEcBills = {};
clu.search.IL.ExtraEcBills.id = 'customsearch_clu_il15';
clu.search.IL.ExtraEcVendorCredits = {};
clu.search.IL.ExtraEcVendorCredits.id = 'customsearch_clu_il18';
clu.search.IL.DeliveryNotes = {};
clu.search.IL.DeliveryNotes.id = 'customsearch_clu_il19';
clu.search.IL.ShippingInvoices = {};
clu.search.IL.ShippingInvoices.id = 'customsearch_clu_il20';
clu.search.IL.BSAccountsAmount = {};
clu.search.IL.BSAccountsAmount.id = 'customsearch_clu_il21';
clu.search.IL.LocateDuplicatedAccount = {};
clu.search.IL.LocateDuplicatedAccount.id = 'customsearch_clu_il22';
clu.search.IL.LocateDuplicatedCodes  = {};
clu.search.IL.LocateDuplicatedCodes.id = 'customsearch_clu_il23';
clu.search.IL.LocateMultipleSources_NegativeItem  = {};
clu.search.IL.LocateMultipleSources_NegativeItem.id = 'customsearch_clu_il24';
clu.search.IL.LocateMultipleSources_PositiveItem  = {};
clu.search.IL.LocateMultipleSources_PositiveItem.id = 'customsearch_clu_il26';
clu.search.IL.LocateSourceItemsMultipleDestinations  = {};
clu.search.IL.LocateSourceItemsMultipleDestinations.id = 'customsearch_clu_il25';
clu.search.IL.LocateDuplicatedSourceItems = {};
clu.search.IL.LocateDuplicatedSourceItems.id = 'customsearch_clu_il27';
clu.search.IL.ListSchedTaskOutstandingDebt = {};
clu.search.IL.ListSchedTaskOutstandingDebt.id = 'customsearch_clu_il29';
clu.search.IL.ListPaymentCreateFromRiBaWizard = {};
clu.search.IL.ListPaymentCreateFromRiBaWizard.id = 'customsearch_clu_il30';
clu.search.IL.ListOutstandingDebtCreatedFromWizard = {};
clu.search.IL.ListOutstandingDebtCreatedFromWizard.id = 'customsearch_clu_il31';
clu.search.IL.TransactionMainLine = {};
clu.search.IL.TransactionMainLine.id = 'customsearch_clu_il33';
clu.search.IL.VatSettlementDetailsAmount = {};
clu.search.IL.VatSettlementDetailsAmount.id = 'customsearch_clu_il34';
clu.search.IL.VATSettlementCashAccountingTransactions = {};
clu.search.IL.VATSettlementCashAccountingTransactions.id = 'customsearch_clu_il47';
clu.search.IL.BlacklistEntity = {};
clu.search.IL.BlacklistEntity.id = 'customsearch_clu_il52';
clu.search.IL.BlacklistTransaction = {};
clu.search.IL.BlacklistTransaction.id = 'customsearch_clu_il53';
clu.search.IL.VATRegisterPeges = {};
clu.search.IL.VATRegisterPeges.id = 'customsearch_clu_il50';
clu.search.IL.VATRegister = {};
clu.search.IL.VATRegister.id = 'customsearch_clu_il80';
clu.search.IL.VATRegisterRegistersStructure = {};
clu.search.IL.VATRegisterRegistersStructure.id = 'customsearch_clu_il81';
clu.search.IL.VATRegisterPDFDocuments = {};
clu.search.IL.VATRegisterPDFDocuments.id = 'customsearch_clu_il51';
clu.search.IL.VATRegisterFindOrphansPDFDocuments = {};
clu.search.IL.VATRegisterFindOrphansPDFDocuments.id = 'customsearch_clu_il56';
clu.search.IL.VATRegisterPrintingProcess = {};
clu.search.IL.VATRegisterPrintingProcess.id = 'customsearch_clu_il58';
clu.search.IL.VATRegisterPDFLinks = {};
clu.search.IL.VATRegisterPDFLinks.id = 'customsearch_clu_il59';
clu.search.IL.GeneralLedgerPrintingProcess = {};
clu.search.IL.GeneralLedgerPrintingProcess.id = 'customsearch_clu_il64';
clu.search.IL.GeneralLedgerPDFLinks = {};
clu.search.IL.GeneralLedgerPDFLinks.id = 'customsearch_clu_il63';
clu.search.IL.GeneralLedgerPeges = {};
clu.search.IL.GeneralLedgerPeges.id = 'customsearch_clu_il60';
clu.search.IL.GeneralLedger = {};
clu.search.IL.GeneralLedger.id = 'customsearch_clu_il61';
clu.search.IL.GeneralLedgerStructure = {};
clu.search.IL.GeneralLedgerStructure.id = 'customsearch_clu_il62';
clu.search.IL.BlackListFiles = {};
clu.search.IL.BlackListFiles.id = 'customsearch_clu_il65';
clu.search.IL.WhtDeclarationEntity = {};
clu.search.IL.WhtDeclarationEntity.id = 'customsearch_clu_il68';
clu.search.IL.WhtDeclarationTransaction = {};
clu.search.IL.WhtDeclarationTransaction.id = 'customsearch_clu_il69';
clu.search.IL.WhtDeclarationFiles = {};
clu.search.IL.WhtDeclarationFiles.id = 'customsearch_clu_il70';
clu.search.IL.WhtDeclarationPrintingProcess = {};
clu.search.IL.WhtDeclarationPrintingProcess.id = 'customsearch_clu_il71';
clu.search.IL.TransactionConsolidatedExchangeRateNone = {};
clu.search.IL.TransactionConsolidatedExchangeRateNone.id = 'customsearch_clu_il72';
clu.search.IL.AnnualTranDeclTransaction = {};
clu.search.IL.AnnualTranDeclTransaction.id = 'customsearch_clu_il73';
clu.search.IL.AnnualTranDeclStatus = {};
clu.search.IL.AnnualTranDeclStatus.id = 'customsearch_clu_il74';
clu.search.IL.AnnualTranDeclFile = {};
clu.search.IL.AnnualTranDeclFile.id = 'customsearch_clu_il75';
clu.search.IL.ListSchedTaskBankFlow = {};
clu.search.IL.ListSchedTaskBankFlow.id = 'customsearch_clu_il76';
clu.search.IL.IntrastatTransaction = {};
clu.search.IL.IntrastatTransaction.id = 'customsearch_clu_il82';
clu.search.IL.IntrastatDeclarationStatus = {};
clu.search.IL.IntrastatDeclarationStatus.id = 'customsearch_clu_il83';
// ----------------------------------------------------------
// INSTALL SCRIPT
// ----------------------------------------------------------
clu.inst.IL.MainInstall = {};
clu.inst.IL.MainInstall.func = {};
clu.inst.IL.MainInstall.vars = {};
// ----------------------------------------------------------

/**
 * Created by Gabriel on 7/22/2014.
 */


// ------------------------
// Table Definition
// ------------------------
clu.tab.IL.VATRegisterPdfFile = {};
clu.tab.IL.VATRegisterPdfFile.id = 'customrecord_clu_il24';

// ------------------------
// Table fields
// ------------------------
clu.tab.IL.VATRegisterPdfFile.fields = {};
clu.tab.IL.VATRegisterPdfFile.fields.id = {};
clu.tab.IL.VATRegisterPdfFile.fields.id.id = 'internalid';
clu.tab.IL.VATRegisterPdfFile.fields.name = {};
clu.tab.IL.VATRegisterPdfFile.fields.name.id = 'name';
clu.tab.IL.VATRegisterPdfFile.fields.VatRegister = {};
clu.tab.IL.VATRegisterPdfFile.fields.VatRegister.id = 'custrecord_clu_il24_1';
clu.tab.IL.VATRegisterPdfFile.fields.PdfDocument = {};
clu.tab.IL.VATRegisterPdfFile.fields.PdfDocument.id = 'custrecord_clu_il24_2';
// ------------------------
// Data Access Functions
// ------------------------
clu.tab.IL.VATRegisterPdfFile.proxy = {};
//Return Value: nlobjSearchResult[]
clu.tab.IL.VATRegisterPdfFile.proxy.getRecord = function(_P) {
  var _L = {};
  _L.oaParDescr = [{id: 'saIdColonneEstrazione', defVal: clu.func.FW.common.getAllColsIdFromTabStruct({oTabStruct: clu.tab.IL.VATRegisterPdfFile.fields})},
                   {id: 'sSavedSearchId', defVal: null},
                   {id: 'nIdRecordVatRegister', defVal: null},
                   {id: 'nIdRecord', defVal: null}];
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  return clu.func.FW.record.getRawRecords({sIdTabella: clu.tab.IL.VATRegisterPdfFile.id,
                                           oMapFiltersColumns: {nIdRecordVatRegister: clu.tab.IL.VATRegisterPdfFile.fields.VatRegister.id,
                                                                nIdRecord: clu.tab.IL.VATRegisterPdfFile.fields.id.id},
                                           oMapFiltersValues: _P,
                                           sSavedSearchId: _P.sSavedSearchId,
                                           saIdColonneEstrazione: _P.saIdColonneEstrazione});
  }

/**
 * Return a record with Id = nIdRecord
 * @param _P
 * @type {{nIdRecord:number}}
 * @returns {{nlobjRecord}} NetSuite record object
 */
clu.tab.IL.VATRegisterPdfFile.proxy.loadRecord = function(_P) {
  var _L = {
    oaParDescr : [ {id: 'nIdRecord'}]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  /** @type nlobjRecord */
  _L.oRecord = nlapiLoadRecord(clu.tab.IL.VATRegisterPdfFile.id,_P.nIdRecord)

  return _L.oRecord;
}


// ------------------------
// DEFINIZIONE TABELLA
// ------------------------

clu.tab.IL.VATRegister = {};
clu.tab.IL.VATRegister.id = 'customrecord_clu_il20';
// ------------------------
// CAMPI TABELLA
// ------------------------
clu.tab.IL.VATRegister.fields = {};
clu.tab.IL.VATRegister.fields.id = {};
clu.tab.IL.VATRegister.fields.id.id = 'internalid';
clu.tab.IL.VATRegister.fields.name = {};
clu.tab.IL.VATRegister.fields.name.id = 'name';
clu.tab.IL.VATRegister.fields.Inactive = {};
clu.tab.IL.VATRegister.fields.Inactive.id = 'isinactive';
clu.tab.IL.VATRegister.fields.Year = {};
clu.tab.IL.VATRegister.fields.Year.id = 'custrecord_clu_il20_1';
clu.tab.IL.VATRegister.fields.SerializedObject = {};
clu.tab.IL.VATRegister.fields.SerializedObject.id = 'custrecord_clu_il20_2';
clu.tab.IL.VATRegister.fields.Subsidiary = {};
clu.tab.IL.VATRegister.fields.Subsidiary.id = 'custrecord_clu_il20_3';
clu.tab.IL.VATRegister.fields.TotalPages = {};
clu.tab.IL.VATRegister.fields.TotalPages.id = 'custrecord_clu_il20_4';
/***
 * @type {{id: string, values: {Creating:string, OnHold: string, Printing: string, PrintedOK: string, PrintedError: string, Deleting: string, DeletedError:string}}}
 */
clu.tab.IL.VATRegister.fields.Status = {};
clu.tab.IL.VATRegister.fields.Status.id = 'custrecord_clu_il20_5'; 
clu.tab.IL.VATRegister.fields.ScheduledTask = {};
clu.tab.IL.VATRegister.fields.ScheduledTask.id = 'custrecord_clu_il20_6';
clu.tab.IL.VATRegister.fields.ScheduledTaskTime = {};
clu.tab.IL.VATRegister.fields.ScheduledTaskTime.id = 'custrecord_clu_il20_7';
clu.tab.IL.VATRegister.fields.StartMonth = {};
clu.tab.IL.VATRegister.fields.StartMonth.id = 'custrecord_clu_il20_8';
clu.tab.IL.VATRegister.fields.EndMonth = {};
clu.tab.IL.VATRegister.fields.EndMonth.id = 'custrecord_clu_il20_9';
clu.tab.IL.VATRegister.fields.Notes = {};
clu.tab.IL.VATRegister.fields.Notes.id = 'custrecord_clu_il20_10';
/***
 * @type {{id: string, values: {Official:string, UnOfficial: string, Temporary: string}}}
 */
clu.tab.IL.VATRegister.fields.Type = {};
clu.tab.IL.VATRegister.fields.Type.id = 'custrecord_clu_il20_11';

// ------------------------
// VALORI POSSIBILI PER I CAMPI
// ------------------------

clu.tab.IL.VATRegister.fields.Status.values = {}
clu.tab.IL.VATRegister.fields.Status.values.Creating = 'CLU_IL_VATREGSTATUS__CREATING';
clu.tab.IL.VATRegister.fields.Status.values.OnHold = 'CLU_IL_VATREGSTATUS__ON_HOLD';
clu.tab.IL.VATRegister.fields.Status.values.Printing = 'CLU_IL_VATREGSTATUS__PRINTING';
clu.tab.IL.VATRegister.fields.Status.values.PrintedOK = 'CLU_IL_VATREGSTATUS__PRINTED_OK';
clu.tab.IL.VATRegister.fields.Status.values.PrintedError = 'CLU_IL_VATREGSTATUS__PRINTED_ERROR';
clu.tab.IL.VATRegister.fields.Status.values.Deleting = 'CLU_IL_VATREGSTATUS__DELETING';
clu.tab.IL.VATRegister.fields.Status.values.DeletedError = 'CLU_IL_VATREGSTATUS__DELETED_ERROR';

clu.tab.IL.VATRegister.fields.Type.values = {};
clu.tab.IL.VATRegister.fields.Type.values.Official = 'CLU_IL_VATREGTYPE_OFFICIAL';
clu.tab.IL.VATRegister.fields.Type.values.UnOfficial = 'CLU_IL_VATREGTYPE_UNOFFICIAL';
clu.tab.IL.VATRegister.fields.Type.values.Temporary = 'CLU_IL_VATREGTYPE_TEMPORARY';

// ------------------------
// FUNZIONI PER ACCESSO AI DATI
// ------------------------
clu.tab.IL.VATRegister.proxy={};
/***
 * estrae tutti i record con i parametri specificati
 * @param _P
 * @type {{saIdColonneEstrazione: string[], sSavedSearchId: string, nIdRecord:numeric}}
 * @returns {nlobjSearchResult[]}
 */
clu.tab.IL.VATRegister.proxy.getRecord = function(_P) {
    var _L = {
        oaParDescr : [{id: 'saIdColonneEstrazione', defVal: clu.func.FW.common.getAllColsIdFromTabStruct({oTabStruct: clu.tab.IL.VATRegister.fields})},
                    {id: 'sSavedSearchId', defVal: null},
                    {id: 'nIdRecord', defVal: null}]
    };
    _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

    return clu.func.FW.record.getRawRecords({sIdTabella: clu.tab.IL.VATRegister.id,
                                            oMapFiltersColumns: {nIdRecord: clu.tab.IL.VATRegister.fields.id.id},
                                            oMapFiltersValues: _P,
                                            sSavedSearchId: _P.sSavedSearchId,
                                            saIdColonneEstrazione: _P.saIdColonneEstrazione});
}

/**
 * Return a record with Id = nIdRecord
 * @param _P
 * @type {{nIdRecord:numeric}}
 * @returns {nlobjRecord} NetSuite record object
 */
clu.tab.IL.VATRegister.proxy.loadRecord = function(_P) {
    var _L = {
        oaParDescr : [ {id: 'nIdRecord'}]
    };
    _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  /** @type nlobjRecord */
    _L.oRecord = nlapiLoadRecord(clu.tab.IL.VATRegister.id,_P.nIdRecord)

    return _L.oRecord;
}

/**
 * Created by Gabriel on 7/11/2014.
 */


/***
 * Table Definition
 * @type {{id:string,fields:{},proxi:{getRecord:function({saIdColonneEstrazione:string[],sSavedSearchId:string,nIdRecordVatRegister:string, nVatRegisterPageNumber: string, nIdRecord: string}),loadRecord:function({nIdRecord:string})}}}
 */
clu.tab.IL.VATRegisterPage = {};
clu.tab.IL.VATRegisterPage.id = 'customrecord_clu_il21';

// ------------------------
// Table Fields
// ------------------------
clu.tab.IL.VATRegisterPage.fields = {};
clu.tab.IL.VATRegisterPage.fields.id = {};
clu.tab.IL.VATRegisterPage.fields.id.id = 'internalid';
clu.tab.IL.VATRegisterPage.fields.name = {};
clu.tab.IL.VATRegisterPage.fields.name.id = 'name';
clu.tab.IL.VATRegisterPage.fields.Inactive = {};
clu.tab.IL.VATRegisterPage.fields.Inactive.id = 'isinactive';
clu.tab.IL.VATRegisterPage.fields.VatRegister = {};
clu.tab.IL.VATRegisterPage.fields.VatRegister.id = 'custrecord_clu_il21_1';
clu.tab.IL.VATRegisterPage.fields.SerializedObject = {};
clu.tab.IL.VATRegisterPage.fields.SerializedObject.id = 'custrecord_clu_il21_2';
clu.tab.IL.VATRegisterPage.fields.SubRegisterType = {};
clu.tab.IL.VATRegisterPage.fields.SubRegisterType.id = 'custrecord_clu_il21_3';
clu.tab.IL.VATRegisterPage.fields.SectionalType = {};
clu.tab.IL.VATRegisterPage.fields.SectionalType.id = 'custrecord_clu_il21_4';
clu.tab.IL.VATRegisterPage.fields.SubRegisterPageNumber = {};
clu.tab.IL.VATRegisterPage.fields.SubRegisterPageNumber.id = 'custrecord_clu_il21_5';
clu.tab.IL.VATRegisterPage.fields.VatRegisterPageNumber = {};
clu.tab.IL.VATRegisterPage.fields.VatRegisterPageNumber.id = 'custrecord_clu_il21_6';
clu.tab.IL.VATRegisterPage.fields.Month = {};
clu.tab.IL.VATRegisterPage.fields.Month.id = 'custrecord_clu_il21_7';
clu.tab.IL.VATRegisterPage.fields.SerializedHTMLEncoded = {};
clu.tab.IL.VATRegisterPage.fields.SerializedHTMLEncoded.id = 'custrecord_clu_il21_8';
clu.tab.IL.VATRegisterPage.fields.SerializedHTMLVersion = {};
clu.tab.IL.VATRegisterPage.fields.SerializedHTMLVersion.id = 'custrecord_clu_il21_9';
clu.tab.IL.VATRegisterPage.fields.HTMLPageRenderer = {};
clu.tab.IL.VATRegisterPage.fields.HTMLPageRenderer.id = 'custrecord_clu_il21_10';
/***
 *
 * @type {{getRecord:function(),loadRecord:function({nIdRecord:number})}}
 */
clu.tab.IL.VATRegisterPage.proxy={};
// Get all records with the parameters specified
clu.tab.IL.VATRegisterPage.proxy.getRecord = function(_P) {
    var _L = {
        oaParDescr : [{id: 'saIdColonneEstrazione', defVal: clu.func.FW.common.getAllColsIdFromTabStruct({oTabStruct: clu.tab.IL.VATRegisterPage.fields})},
                      {id: 'sSavedSearchId', defVal: null},
                      {id: 'nIdRecordVatRegister', defVal: null},
                      {id: 'nVatRegisterPageNumber', defVal: null},
                      {id: 'nIdRecord', defVal: null}]
    };
    _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

    return clu.func.FW.record.getRawRecords({sIdTabella: clu.tab.IL.VATRegisterPage.id,
                                             oMapFiltersColumns: {nIdRecordVatRegister: clu.tab.IL.VATRegisterPage.fields.VatRegister.id,
                                                                  nVatRegisterPageNumber: clu.tab.IL.VATRegisterPage.fields.VatRegisterPageNumber.id,
                                                                  nIdRecord: clu.tab.IL.VATRegisterPage.fields.id.id},
                                             //oMapFiltersOperators: _P.oMapFiltersOperators,
                                             oMapFiltersValues: _P,
                                             sSavedSearchId: _P.sSavedSearchId,
                                             saIdColonneEstrazione: _P.saIdColonneEstrazione});//if you want to use the researce saved use = clu.search.IL.VATRegisterPeges.id
}
/**
 * Return a record with Id = nIdRecord
 * @param _P
 * @type {{nIdRecord:number}}
 * @returns {{nlobjRecord}} NetSuite record object
 */
clu.tab.IL.VATRegisterPage.proxy.loadRecord = function(_P) {
  var _L = {
    oaParDescr : [ {id: 'nIdRecord'}]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  /** @type nlobjRecord */
  _L.oRecord = nlapiLoadRecord(clu.tab.IL.VATRegisterPage.id,_P.nIdRecord)

  return _L.oRecord;
}


// ------------------------
// DEFINIZIONE TABELLA
// ------------------------
clu.tab.FW.Subsidiary = {};
clu.tab.FW.Subsidiary.id = 'subsidiary';

// ------------------------
// CAMPI TABELLA
// ------------------------
clu.tab.FW.Subsidiary.fields = {};
clu.tab.FW.Subsidiary.fields.id = {};
clu.tab.FW.Subsidiary.fields.id.id = 'internalid';
clu.tab.FW.Subsidiary.fields.name = {};
clu.tab.FW.Subsidiary.fields.name.id = 'name';
clu.tab.FW.Subsidiary.fields.NameNoHierarchy = {};
clu.tab.FW.Subsidiary.fields.NameNoHierarchy.id = 'namenohierarchy';
clu.tab.FW.Subsidiary.fields.PartitaIva = {};
clu.tab.FW.Subsidiary.fields.PartitaIva.id = 'federalidnumber'; // Da usare per recuperare la Partita Iva da un oggetto nlObjRecord
clu.tab.FW.Subsidiary.fields.PartitaIva_Search = {};
clu.tab.FW.Subsidiary.fields.PartitaIva_Search.id = 'taxidnum'; // Da usare per recuperare la Partita Iva da un oggetto nlobjSearchResult
clu.tab.FW.Subsidiary.fields.Address1 = {};
clu.tab.FW.Subsidiary.fields.Address1.id = 'addr1';              // Da usare per recuperare l'indirizzo1 da un oggetto nlObjRecord
clu.tab.FW.Subsidiary.fields.Address1_Search = {};
clu.tab.FW.Subsidiary.fields.Address1_Search.id = 'address1';    // Da usare per recuperare l'indirizzo1 da un oggetto nlobjSearchResult
clu.tab.FW.Subsidiary.fields.Address2 = {};
clu.tab.FW.Subsidiary.fields.Address2.id = 'addr2';              // Da usare per recuperare l'indirizzo1 da un oggetto nlObjRecord
clu.tab.FW.Subsidiary.fields.Address3 = {};
clu.tab.FW.Subsidiary.fields.Address3.id = 'addr3';              // Da usare per recuperare l'indirizzo1 da un oggetto nlObjRecord
clu.tab.FW.Subsidiary.fields.City = {};
clu.tab.FW.Subsidiary.fields.City.id = 'city';
clu.tab.FW.Subsidiary.fields.Country = {};
clu.tab.FW.Subsidiary.fields.Country.id = 'country';
clu.tab.FW.Subsidiary.fields.State = {};
clu.tab.FW.Subsidiary.fields.State.id = 'state';
clu.tab.FW.Subsidiary.fields.Zip = {};
clu.tab.FW.Subsidiary.fields.Zip.id = 'zip';
clu.tab.FW.Subsidiary.fields.Currency = {};
clu.tab.FW.Subsidiary.fields.Currency.id = 'currency';
clu.tab.FW.Subsidiary.fields.FiscalCalendar = {};
clu.tab.FW.Subsidiary.fields.FiscalCalendar.id = 'fiscalcalendar';
clu.tab.FW.Subsidiary.fields.Legalname = {};
clu.tab.FW.Subsidiary.fields.Legalname.id = 'legalname';
clu.tab.FW.Subsidiary.fields.Inactive = {};
clu.tab.FW.Subsidiary.fields.Inactive.id = 'isinactive';
clu.tab.FW.Subsidiary.fields.Fax = {};
clu.tab.FW.Subsidiary.fields.Fax.id = 'fax';
clu.tab.FW.Subsidiary.fields.Email = {};
clu.tab.FW.Subsidiary.fields.Email.id = 'email';

// ------------------------
// FUNZIONI PER ACCESSO AI DATI
// ------------------------
clu.tab.FW.Subsidiary.proxy = {};
// estrae tutti i record con i parametri specificati
clu.tab.FW.Subsidiary.proxy.getRecord = function(_P) {
  var _L = {};
  _L.oaParDescr = [{id: 'saIdColonneEstrazione', defVal: clu.func.FW.common.getAllColsIdFromTabStruct({oTabStruct: clu.tab.FW.Subsidiary.fields})},
                   {id: 'nIdRecord', defVal: null}];
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.saIdColonneEstrazione = _P.saIdColonneEstrazione;
  
  // tolgo le colonne non supportate dall'oggetto nlobjSearchResult
  _L.saIdColonneEstrazione = clu.func.FW.array.removeByElement({oaArray: _L.saIdColonneEstrazione,
                                                                oElement: clu.tab.FW.Subsidiary.fields.PartitaIva.id});
  _L.saIdColonneEstrazione = clu.func.FW.array.removeByElement({oaArray: _L.saIdColonneEstrazione,
                                                                oElement: clu.tab.FW.Subsidiary.fields.Address1.id});
  _L.saIdColonneEstrazione = clu.func.FW.array.removeByElement({oaArray: _L.saIdColonneEstrazione,
                                                                oElement: clu.tab.FW.Subsidiary.fields.Address2.id});
  _L.saIdColonneEstrazione = clu.func.FW.array.removeByElement({oaArray: _L.saIdColonneEstrazione,
                                                                oElement: clu.tab.FW.Subsidiary.fields.Address3.id});
  _L.saIdColonneEstrazione = clu.func.FW.array.removeByElement({oaArray: _L.saIdColonneEstrazione,
                                                                oElement: clu.tab.FW.Subsidiary.fields.FiscalCalendar.id});
  
  return clu.func.FW.record.getRawRecords({sIdTabella: clu.tab.FW.Subsidiary.id,
                                           oMapFiltersColumns: {nIdRecord: clu.tab.FW.Subsidiary.fields.id.id},
                                           oMapFiltersValues: _P,
                                           saIdColonneEstrazione: _L.saIdColonneEstrazione});
}



// ------------------------
// DEFINIZIONE TABELLA
// ------------------------
clu.tab.FW.Term = new Object();
clu.tab.FW.Term.id = 'term';

// ------------------------
// CAMPI TABELLA
// ------------------------
clu.tab.FW.Term.fields = new Object();
clu.tab.FW.Term.fields.id = new Object();
clu.tab.FW.Term.fields.id.id = 'internalid';
clu.tab.FW.Term.fields.name = new Object();
clu.tab.FW.Term.fields.name.id = 'name';
clu.tab.FW.Term.fields.Inactive = new Object();
clu.tab.FW.Term.fields.Inactive.id = 'isinactive';


// ------------------------
// FUNZIONI PER ACCESSO AI DATI
// ------------------------
clu.tab.FW.Term.proxy = new Object();

//     Underscore.js 1.8.3
//     http://underscorejs.org
//     (c) 2009-2015 Jeremy Ashkenas, DocumentCloud and Investigative Reporters & Editors
//     Underscore may be freely distributed under the MIT license.
;(function(){function n(n){function t(t,r,e,u,i,o){for(;i>=0&&o>i;i+=n){var a=u?u[i]:i;e=r(e,t[a],a,t)}return e}return function(r,e,u,i){e=b(e,i,4);var o=!k(r)&&m.keys(r),a=(o||r).length,c=n>0?0:a-1;return arguments.length<3&&(u=r[o?o[c]:c],c+=n),t(r,e,u,o,c,a)}}function t(n){return function(t,r,e){r=x(r,e);for(var u=O(t),i=n>0?0:u-1;i>=0&&u>i;i+=n)if(r(t[i],i,t))return i;return-1}}function r(n,t,r){return function(e,u,i){var o=0,a=O(e);if("number"==typeof i)n>0?o=i>=0?i:Math.max(i+a,o):a=i>=0?Math.min(i+1,a):i+a+1;else if(r&&i&&a)return i=r(e,u),e[i]===u?i:-1;if(u!==u)return i=t(l.call(e,o,a),m.isNaN),i>=0?i+o:-1;for(i=n>0?o:a-1;i>=0&&a>i;i+=n)if(e[i]===u)return i;return-1}}function e(n,t){var r=I.length,e=n.constructor,u=m.isFunction(e)&&e.prototype||a,i="constructor";for(m.has(n,i)&&!m.contains(t,i)&&t.push(i);r--;)i=I[r],i in n&&n[i]!==u[i]&&!m.contains(t,i)&&t.push(i)}var u=this,i=u._,o=Array.prototype,a=Object.prototype,c=Function.prototype,f=o.push,l=o.slice,s=a.toString,p=a.hasOwnProperty,h=Array.isArray,v=Object.keys,g=c.bind,y=Object.create,d=function(){},m=function(n){return n instanceof m?n:this instanceof m?void(this._wrapped=n):new m(n)};"undefined"!=typeof exports?("undefined"!=typeof module&&module.exports&&(exports=module.exports=m),exports._=m):u._=m,m.VERSION="1.8.3";var b=function(n,t,r){if(t===void 0)return n;switch(null==r?3:r){case 1:return function(r){return n.call(t,r)};case 2:return function(r,e){return n.call(t,r,e)};case 3:return function(r,e,u){return n.call(t,r,e,u)};case 4:return function(r,e,u,i){return n.call(t,r,e,u,i)}}return function(){return n.apply(t,arguments)}},x=function(n,t,r){return null==n?m.identity:m.isFunction(n)?b(n,t,r):m.isObject(n)?m.matcher(n):m.property(n)};m.iteratee=function(n,t){return x(n,t,1/0)};var _=function(n,t){return function(r){var e=arguments.length;if(2>e||null==r)return r;for(var u=1;e>u;u++)for(var i=arguments[u],o=n(i),a=o.length,c=0;a>c;c++){var f=o[c];t&&r[f]!==void 0||(r[f]=i[f])}return r}},j=function(n){if(!m.isObject(n))return{};if(y)return y(n);d.prototype=n;var t=new d;return d.prototype=null,t},w=function(n){return function(t){return null==t?void 0:t[n]}},A=Math.pow(2,53)-1,O=w("length"),k=function(n){var t=O(n);return"number"==typeof t&&t>=0&&A>=t};m.each=m.forEach=function(n,t,r){t=b(t,r);var e,u;if(k(n))for(e=0,u=n.length;u>e;e++)t(n[e],e,n);else{var i=m.keys(n);for(e=0,u=i.length;u>e;e++)t(n[i[e]],i[e],n)}return n},m.map=m.collect=function(n,t,r){t=x(t,r);for(var e=!k(n)&&m.keys(n),u=(e||n).length,i=Array(u),o=0;u>o;o++){var a=e?e[o]:o;i[o]=t(n[a],a,n)}return i},m.reduce=m.foldl=m.inject=n(1),m.reduceRight=m.foldr=n(-1),m.find=m.detect=function(n,t,r){var e;return e=k(n)?m.findIndex(n,t,r):m.findKey(n,t,r),e!==void 0&&e!==-1?n[e]:void 0},m.filter=m.select=function(n,t,r){var e=[];return t=x(t,r),m.each(n,function(n,r,u){t(n,r,u)&&e.push(n)}),e},m.reject=function(n,t,r){return m.filter(n,m.negate(x(t)),r)},m.every=m.all=function(n,t,r){t=x(t,r);for(var e=!k(n)&&m.keys(n),u=(e||n).length,i=0;u>i;i++){var o=e?e[i]:i;if(!t(n[o],o,n))return!1}return!0},m.some=m.any=function(n,t,r){t=x(t,r);for(var e=!k(n)&&m.keys(n),u=(e||n).length,i=0;u>i;i++){var o=e?e[i]:i;if(t(n[o],o,n))return!0}return!1},m.contains=m.includes=m.include=function(n,t,r,e){return k(n)||(n=m.values(n)),("number"!=typeof r||e)&&(r=0),m.indexOf(n,t,r)>=0},m.invoke=function(n,t){var r=l.call(arguments,2),e=m.isFunction(t);return m.map(n,function(n){var u=e?t:n[t];return null==u?u:u.apply(n,r)})},m.pluck=function(n,t){return m.map(n,m.property(t))},m.where=function(n,t){return m.filter(n,m.matcher(t))},m.findWhere=function(n,t){return m.find(n,m.matcher(t))},m.max=function(n,t,r){var e,u,i=-1/0,o=-1/0;if(null==t&&null!=n){n=k(n)?n:m.values(n);for(var a=0,c=n.length;c>a;a++)e=n[a],e>i&&(i=e)}else t=x(t,r),m.each(n,function(n,r,e){u=t(n,r,e),(u>o||u===-1/0&&i===-1/0)&&(i=n,o=u)});return i},m.min=function(n,t,r){var e,u,i=1/0,o=1/0;if(null==t&&null!=n){n=k(n)?n:m.values(n);for(var a=0,c=n.length;c>a;a++)e=n[a],i>e&&(i=e)}else t=x(t,r),m.each(n,function(n,r,e){u=t(n,r,e),(o>u||1/0===u&&1/0===i)&&(i=n,o=u)});return i},m.shuffle=function(n){for(var t,r=k(n)?n:m.values(n),e=r.length,u=Array(e),i=0;e>i;i++)t=m.random(0,i),t!==i&&(u[i]=u[t]),u[t]=r[i];return u},m.sample=function(n,t,r){return null==t||r?(k(n)||(n=m.values(n)),n[m.random(n.length-1)]):m.shuffle(n).slice(0,Math.max(0,t))},m.sortBy=function(n,t,r){return t=x(t,r),m.pluck(m.map(n,function(n,r,e){return{value:n,index:r,criteria:t(n,r,e)}}).sort(function(n,t){var r=n.criteria,e=t.criteria;if(r!==e){if(r>e||r===void 0)return 1;if(e>r||e===void 0)return-1}return n.index-t.index}),"value")};var F=function(n){return function(t,r,e){var u={};return r=x(r,e),m.each(t,function(e,i){var o=r(e,i,t);n(u,e,o)}),u}};m.groupBy=F(function(n,t,r){m.has(n,r)?n[r].push(t):n[r]=[t]}),m.indexBy=F(function(n,t,r){n[r]=t}),m.countBy=F(function(n,t,r){m.has(n,r)?n[r]++:n[r]=1}),m.toArray=function(n){return n?m.isArray(n)?l.call(n):k(n)?m.map(n,m.identity):m.values(n):[]},m.size=function(n){return null==n?0:k(n)?n.length:m.keys(n).length},m.partition=function(n,t,r){t=x(t,r);var e=[],u=[];return m.each(n,function(n,r,i){(t(n,r,i)?e:u).push(n)}),[e,u]},m.first=m.head=m.take=function(n,t,r){return null==n?void 0:null==t||r?n[0]:m.initial(n,n.length-t)},m.initial=function(n,t,r){return l.call(n,0,Math.max(0,n.length-(null==t||r?1:t)))},m.last=function(n,t,r){return null==n?void 0:null==t||r?n[n.length-1]:m.rest(n,Math.max(0,n.length-t))},m.rest=m.tail=m.drop=function(n,t,r){return l.call(n,null==t||r?1:t)},m.compact=function(n){return m.filter(n,m.identity)};var S=function(n,t,r,e){for(var u=[],i=0,o=e||0,a=O(n);a>o;o++){var c=n[o];if(k(c)&&(m.isArray(c)||m.isArguments(c))){t||(c=S(c,t,r));var f=0,l=c.length;for(u.length+=l;l>f;)u[i++]=c[f++]}else r||(u[i++]=c)}return u};m.flatten=function(n,t){return S(n,t,!1)},m.without=function(n){return m.difference(n,l.call(arguments,1))},m.uniq=m.unique=function(n,t,r,e){m.isBoolean(t)||(e=r,r=t,t=!1),null!=r&&(r=x(r,e));for(var u=[],i=[],o=0,a=O(n);a>o;o++){var c=n[o],f=r?r(c,o,n):c;t?(o&&i===f||u.push(c),i=f):r?m.contains(i,f)||(i.push(f),u.push(c)):m.contains(u,c)||u.push(c)}return u},m.union=function(){return m.uniq(S(arguments,!0,!0))},m.intersection=function(n){for(var t=[],r=arguments.length,e=0,u=O(n);u>e;e++){var i=n[e];if(!m.contains(t,i)){for(var o=1;r>o&&m.contains(arguments[o],i);o++);o===r&&t.push(i)}}return t},m.difference=function(n){var t=S(arguments,!0,!0,1);return m.filter(n,function(n){return!m.contains(t,n)})},m.zip=function(){return m.unzip(arguments)},m.unzip=function(n){for(var t=n&&m.max(n,O).length||0,r=Array(t),e=0;t>e;e++)r[e]=m.pluck(n,e);return r},m.object=function(n,t){for(var r={},e=0,u=O(n);u>e;e++)t?r[n[e]]=t[e]:r[n[e][0]]=n[e][1];return r},m.findIndex=t(1),m.findLastIndex=t(-1),m.sortedIndex=function(n,t,r,e){r=x(r,e,1);for(var u=r(t),i=0,o=O(n);o>i;){var a=Math.floor((i+o)/2);r(n[a])<u?i=a+1:o=a}return i},m.indexOf=r(1,m.findIndex,m.sortedIndex),m.lastIndexOf=r(-1,m.findLastIndex),m.range=function(n,t,r){null==t&&(t=n||0,n=0),r=r||1;for(var e=Math.max(Math.ceil((t-n)/r),0),u=Array(e),i=0;e>i;i++,n+=r)u[i]=n;return u};var E=function(n,t,r,e,u){if(!(e instanceof t))return n.apply(r,u);var i=j(n.prototype),o=n.apply(i,u);return m.isObject(o)?o:i};m.bind=function(n,t){if(g&&n.bind===g)return g.apply(n,l.call(arguments,1));if(!m.isFunction(n))throw new TypeError("Bind must be called on a function");var r=l.call(arguments,2),e=function(){return E(n,e,t,this,r.concat(l.call(arguments)))};return e},m.partial=function(n){var t=l.call(arguments,1),r=function(){for(var e=0,u=t.length,i=Array(u),o=0;u>o;o++)i[o]=t[o]===m?arguments[e++]:t[o];for(;e<arguments.length;)i.push(arguments[e++]);return E(n,r,this,this,i)};return r},m.bindAll=function(n){var t,r,e=arguments.length;if(1>=e)throw new Error("bindAll must be passed function names");for(t=1;e>t;t++)r=arguments[t],n[r]=m.bind(n[r],n);return n},m.memoize=function(n,t){var r=function(e){var u=r.cache,i=""+(t?t.apply(this,arguments):e);return m.has(u,i)||(u[i]=n.apply(this,arguments)),u[i]};return r.cache={},r},m.delay=function(n,t){var r=l.call(arguments,2);return setTimeout(function(){return n.apply(null,r)},t)},m.defer=m.partial(m.delay,m,1),m.throttle=function(n,t,r){var e,u,i,o=null,a=0;r||(r={});var c=function(){a=r.leading===!1?0:m.now(),o=null,i=n.apply(e,u),o||(e=u=null)};return function(){var f=m.now();a||r.leading!==!1||(a=f);var l=t-(f-a);return e=this,u=arguments,0>=l||l>t?(o&&(clearTimeout(o),o=null),a=f,i=n.apply(e,u),o||(e=u=null)):o||r.trailing===!1||(o=setTimeout(c,l)),i}},m.debounce=function(n,t,r){var e,u,i,o,a,c=function(){var f=m.now()-o;t>f&&f>=0?e=setTimeout(c,t-f):(e=null,r||(a=n.apply(i,u),e||(i=u=null)))};return function(){i=this,u=arguments,o=m.now();var f=r&&!e;return e||(e=setTimeout(c,t)),f&&(a=n.apply(i,u),i=u=null),a}},m.wrap=function(n,t){return m.partial(t,n)},m.negate=function(n){return function(){return!n.apply(this,arguments)}},m.compose=function(){var n=arguments,t=n.length-1;return function(){for(var r=t,e=n[t].apply(this,arguments);r--;)e=n[r].call(this,e);return e}},m.after=function(n,t){return function(){return--n<1?t.apply(this,arguments):void 0}},m.before=function(n,t){var r;return function(){return--n>0&&(r=t.apply(this,arguments)),1>=n&&(t=null),r}},m.once=m.partial(m.before,2);var M=!{toString:null}.propertyIsEnumerable("toString"),I=["valueOf","isPrototypeOf","toString","propertyIsEnumerable","hasOwnProperty","toLocaleString"];m.keys=function(n){if(!m.isObject(n))return[];if(v)return v(n);var t=[];for(var r in n)m.has(n,r)&&t.push(r);return M&&e(n,t),t},m.allKeys=function(n){if(!m.isObject(n))return[];var t=[];for(var r in n)t.push(r);return M&&e(n,t),t},m.values=function(n){for(var t=m.keys(n),r=t.length,e=Array(r),u=0;r>u;u++)e[u]=n[t[u]];return e},m.mapObject=function(n,t,r){t=x(t,r);for(var e,u=m.keys(n),i=u.length,o={},a=0;i>a;a++)e=u[a],o[e]=t(n[e],e,n);return o},m.pairs=function(n){for(var t=m.keys(n),r=t.length,e=Array(r),u=0;r>u;u++)e[u]=[t[u],n[t[u]]];return e},m.invert=function(n){for(var t={},r=m.keys(n),e=0,u=r.length;u>e;e++)t[n[r[e]]]=r[e];return t},m.functions=m.methods=function(n){var t=[];for(var r in n)m.isFunction(n[r])&&t.push(r);return t.sort()},m.extend=_(m.allKeys),m.extendOwn=m.assign=_(m.keys),m.findKey=function(n,t,r){t=x(t,r);for(var e,u=m.keys(n),i=0,o=u.length;o>i;i++)if(e=u[i],t(n[e],e,n))return e},m.pick=function(n,t,r){var e,u,i={},o=n;if(null==o)return i;m.isFunction(t)?(u=m.allKeys(o),e=b(t,r)):(u=S(arguments,!1,!1,1),e=function(n,t,r){return t in r},o=Object(o));for(var a=0,c=u.length;c>a;a++){var f=u[a],l=o[f];e(l,f,o)&&(i[f]=l)}return i},m.omit=function(n,t,r){if(m.isFunction(t))t=m.negate(t);else{var e=m.map(S(arguments,!1,!1,1),String);t=function(n,t){return!m.contains(e,t)}}return m.pick(n,t,r)},m.defaults=_(m.allKeys,!0),m.create=function(n,t){var r=j(n);return t&&m.extendOwn(r,t),r},m.clone=function(n){return m.isObject(n)?m.isArray(n)?n.slice():m.extend({},n):n},m.tap=function(n,t){return t(n),n},m.isMatch=function(n,t){var r=m.keys(t),e=r.length;if(null==n)return!e;for(var u=Object(n),i=0;e>i;i++){var o=r[i];if(t[o]!==u[o]||!(o in u))return!1}return!0};var N=function(n,t,r,e){if(n===t)return 0!==n||1/n===1/t;if(null==n||null==t)return n===t;n instanceof m&&(n=n._wrapped),t instanceof m&&(t=t._wrapped);var u=s.call(n);if(u!==s.call(t))return!1;switch(u){case"[object RegExp]":case"[object String]":return""+n==""+t;case"[object Number]":return+n!==+n?+t!==+t:0===+n?1/+n===1/t:+n===+t;case"[object Date]":case"[object Boolean]":return+n===+t}var i="[object Array]"===u;if(!i){if("object"!=typeof n||"object"!=typeof t)return!1;var o=n.constructor,a=t.constructor;if(o!==a&&!(m.isFunction(o)&&o instanceof o&&m.isFunction(a)&&a instanceof a)&&"constructor"in n&&"constructor"in t)return!1}r=r||[],e=e||[];for(var c=r.length;c--;)if(r[c]===n)return e[c]===t;if(r.push(n),e.push(t),i){if(c=n.length,c!==t.length)return!1;for(;c--;)if(!N(n[c],t[c],r,e))return!1}else{var f,l=m.keys(n);if(c=l.length,m.keys(t).length!==c)return!1;for(;c--;)if(f=l[c],!m.has(t,f)||!N(n[f],t[f],r,e))return!1}return r.pop(),e.pop(),!0};m.isEqual=function(n,t){return N(n,t)},m.isEmpty=function(n){return null==n?!0:k(n)&&(m.isArray(n)||m.isString(n)||m.isArguments(n))?0===n.length:0===m.keys(n).length},m.isElement=function(n){return!(!n||1!==n.nodeType)},m.isArray=h||function(n){return"[object Array]"===s.call(n)},m.isObject=function(n){var t=typeof n;return"function"===t||"object"===t&&!!n},m.each(["Arguments","Function","String","Number","Date","RegExp","Error"],function(n){m["is"+n]=function(t){return s.call(t)==="[object "+n+"]"}}),m.isArguments(arguments)||(m.isArguments=function(n){return m.has(n,"callee")}),"function"!=typeof/./&&"object"!=typeof Int8Array&&(m.isFunction=function(n){return"function"==typeof n||!1}),m.isFinite=function(n){return isFinite(n)&&!isNaN(parseFloat(n))},m.isNaN=function(n){return m.isNumber(n)&&n!==+n},m.isBoolean=function(n){return n===!0||n===!1||"[object Boolean]"===s.call(n)},m.isNull=function(n){return null===n},m.isUndefined=function(n){return n===void 0},m.has=function(n,t){return null!=n&&p.call(n,t)},m.noConflict=function(){return u._=i,this},m.identity=function(n){return n},m.constant=function(n){return function(){return n}},m.noop=function(){},m.property=w,m.propertyOf=function(n){return null==n?function(){}:function(t){return n[t]}},m.matcher=m.matches=function(n){return n=m.extendOwn({},n),function(t){return m.isMatch(t,n)}},m.times=function(n,t,r){var e=Array(Math.max(0,n));t=b(t,r,1);for(var u=0;n>u;u++)e[u]=t(u);return e},m.random=function(n,t){return null==t&&(t=n,n=0),n+Math.floor(Math.random()*(t-n+1))},m.now=Date.now||function(){return(new Date).getTime()};var B={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#x27;","`":"&#x60;"},T=m.invert(B),R=function(n){var t=function(t){return n[t]},r="(?:"+m.keys(n).join("|")+")",e=RegExp(r),u=RegExp(r,"g");return function(n){return n=null==n?"":""+n,e.test(n)?n.replace(u,t):n}};m.escape=R(B),m.unescape=R(T),m.result=function(n,t,r){var e=null==n?void 0:n[t];return e===void 0&&(e=r),m.isFunction(e)?e.call(n):e};var q=0;m.uniqueId=function(n){var t=++q+"";return n?n+t:t},m.templateSettings={evaluate:/<%([\s\S]+?)%>/g,interpolate:/<%=([\s\S]+?)%>/g,escape:/<%-([\s\S]+?)%>/g};var K=/(.)^/,z={"'":"'","\\":"\\","\r":"r","\n":"n","\u2028":"u2028","\u2029":"u2029"},D=/\\|'|\r|\n|\u2028|\u2029/g,L=function(n){return"\\"+z[n]};m.template=function(n,t,r){!t&&r&&(t=r),t=m.defaults({},t,m.templateSettings);var e=RegExp([(t.escape||K).source,(t.interpolate||K).source,(t.evaluate||K).source].join("|")+"|$","g"),u=0,i="__p+='";n.replace(e,function(t,r,e,o,a){return i+=n.slice(u,a).replace(D,L),u=a+t.length,r?i+="'+\n((__t=("+r+"))==null?'':_.escape(__t))+\n'":e?i+="'+\n((__t=("+e+"))==null?'':__t)+\n'":o&&(i+="';\n"+o+"\n__p+='"),t}),i+="';\n",t.variable||(i="with(obj||{}){\n"+i+"}\n"),i="var __t,__p='',__j=Array.prototype.join,"+"print=function(){__p+=__j.call(arguments,'');};\n"+i+"return __p;\n";try{var o=new Function(t.variable||"obj","_",i)}catch(a){throw a.source=i,a}var c=function(n){return o.call(this,n,m)},f=t.variable||"obj";return c.source="function("+f+"){\n"+i+"}",c},m.chain=function(n){var t=m(n);return t._chain=!0,t};var P=function(n,t){return n._chain?m(t).chain():t};m.mixin=function(n){m.each(m.functions(n),function(t){var r=m[t]=n[t];m.prototype[t]=function(){var n=[this._wrapped];return f.apply(n,arguments),P(this,r.apply(m,n))}})},m.mixin(m),m.each(["pop","push","reverse","shift","sort","splice","unshift"],function(n){var t=o[n];m.prototype[n]=function(){var r=this._wrapped;return t.apply(r,arguments),"shift"!==n&&"splice"!==n||0!==r.length||delete r[0],P(this,r)}}),m.each(["concat","join","slice"],function(n){var t=o[n];m.prototype[n]=function(){return P(this,t.apply(this._wrapped,arguments))}}),m.prototype.value=function(){return this._wrapped},m.prototype.valueOf=m.prototype.toJSON=m.prototype.value,m.prototype.toString=function(){return""+this._wrapped},"function"==typeof define&&define.amd&&define("underscore",[],function(){return m})}).call(this);
//# sourceMappingURL=underscore-min.map
var requirejs,require,define;!function(e){function n(e,n){return y.call(e,n)}function r(e,n){var r,i,t,o,u,f,l,c,s,p,a,d=n&&n.split("/"),g=h.map,m=g&&g["*"]||{};if(e&&"."===e.charAt(0))if(n){for(e=e.split("/"),u=e.length-1,h.nodeIdCompat&&v.test(e[u])&&(e[u]=e[u].replace(v,"")),e=d.slice(0,d.length-1).concat(e),s=0;s<e.length;s+=1)if(a=e[s],"."===a)e.splice(s,1),s-=1;else if(".."===a){if(1===s&&(".."===e[2]||".."===e[0]))break;s>0&&(e.splice(s-1,2),s-=2)}e=e.join("/")}else 0===e.indexOf("./")&&(e=e.substring(2));if((d||m)&&g){for(r=e.split("/"),s=r.length;s>0;s-=1){if(i=r.slice(0,s).join("/"),d)for(p=d.length;p>0;p-=1)if(t=g[d.slice(0,p).join("/")],t&&(t=t[i])){o=t,f=s;break}if(o)break;!l&&m&&m[i]&&(l=m[i],c=s)}!o&&l&&(o=l,f=c),o&&(r.splice(0,f,o),e=r.join("/"))}return e}function i(n,r){return function(){var i=j.call(arguments,0);return"string"!=typeof i[0]&&1===i.length&&i.push(null),s.apply(e,i.concat([n,r]))}}function t(e){return function(n){return r(n,e)}}function o(e){return function(n){d[e]=n}}function u(r){if(n(g,r)){var i=g[r];delete g[r],m[r]=!0,c.apply(e,i)}if(!n(d,r)&&!n(m,r))throw new Error("No "+r);return d[r]}function f(e){var n,r=e?e.indexOf("!"):-1;return r>-1&&(n=e.substring(0,r),e=e.substring(r+1,e.length)),[n,e]}function l(e){return function(){return h&&h.config&&h.config[e]||{}}}var c,s,p,a,d={},g={},h={},m={},y=Object.prototype.hasOwnProperty,j=[].slice,v=/\.js$/;p=function(e,n){var i,o=f(e),l=o[0];return e=o[1],l&&(l=r(l,n),i=u(l)),l?e=i&&i.normalize?i.normalize(e,t(n)):r(e,n):(e=r(e,n),o=f(e),l=o[0],e=o[1],l&&(i=u(l))),{f:l?l+"!"+e:e,n:e,pr:l,p:i}},a={require:function(e){return i(e)},exports:function(e){var n=d[e];return"undefined"!=typeof n?n:d[e]={}},module:function(e){return{id:e,uri:"",exports:d[e],config:l(e)}}},c=function(r,t,f,l){var c,s,h,y,j,v,x=[],b=typeof f;if(l=l||r,"undefined"===b||"function"===b){for(t=!t.length&&f.length?["require","exports","module"]:t,j=0;j<t.length;j+=1)if(y=p(t[j],l),s=y.f,"require"===s)x[j]=a.require(r);else if("exports"===s)x[j]=a.exports(r),v=!0;else if("module"===s)c=x[j]=a.module(r);else if(n(d,s)||n(g,s)||n(m,s))x[j]=u(s);else{if(!y.p)throw new Error(r+" missing "+s);y.p.load(y.n,i(l,!0),o(s),{}),x[j]=d[s]}h=f?f.apply(d[r],x):void 0,r&&(c&&c.exports!==e&&c.exports!==d[r]?d[r]=c.exports:h===e&&v||(d[r]=h))}else r&&(d[r]=f)},requirejs=require=s=function(n,r,i,t,o){if("string"==typeof n)return a[n]?a[n](r):u(p(n,r).f);if(!n.splice){if(h=n,h.deps&&s(h.deps,h.callback),!r)return;r.splice?(n=r,r=i,i=null):n=e}return r=r||function(){},"function"==typeof i&&(i=t,t=o),t?c(e,n,r,i):setTimeout(function(){c(e,n,r,i)},4),s},s.config=function(e){return s(e)},requirejs._defined=d,define=function(e,r,i){if("string"!=typeof e)throw new Error("See almond README: incorrect module build, no module name");r.splice||(i=r,r=[]),n(d,e)||n(g,e)||(g[e]=[e,r,i])},define.amd={jQuery:!0}}();
;(function () {
    'use strict';

    var root = this;

    var _NS = root._NS ? root._NS : {};

    _NS.executePagedTask = function (entries, fnTask, schedScriptHandler, pageSize) {
        var nIterations = 1;
        entries.forEach(function (entry) {
            fnTask(entry);
            if ((nIterations % pageSize) === 0) {
                schedScriptHandler.checkIfICanContinueOrRescheduleScript();
            }
            nIterations++;
        });
    };

    _NS.log2File = function (name, logstring, options) {
        try {
            var fileName = options && options.reuse ? name : name + (new Date()).getTime();
            var folderId = options && options.folderId ? options.folderId : parseInt(8971);
            var File = nlapiCreateFile(fileName + '.json', 'PLAINTEXT', logstring);
            File.setFolder(folderId);
            nlapiSubmitFile(File);
        }
        catch (oExc) {
            nlapiLogExecution('ERROR', '_logToFile', 'Cannot save the log to file')
        }
    };

    _NS.ensureScriptParameter = function (paramId) {
        var settingValue = nlapiGetContext().getSetting('SCRIPT', paramId);
        if (settingValue) {
            return settingValue;
        }
        throw new Error('Missing required Script parameter: ' + paramId);
    };

    _NS.formatTextToHtml = function (text) {
        var result = '';
        if (text && typeof text !== 'undefined') {
            result = text.replace(/\u0005/g, '<br>');
        }
        return result;
    };

    _NS.loadConfigSettings = function (scriptParamId) {
        var settings = nlapiGetContext().getSetting('SCRIPT', scriptParamId);
        if (settings) {
            require.config(JSON.parse(settings));
            return;
        }
        throw new Error('Missing settings for: ' + scriptParamId);
    };

    _NS.instrumentedEntry = function (fnEntry, fnStopDebug, fnEmpty, fnIf) {
        root._dbgStop = function dbgDebug() {
            fnStopDebug.apply(this, arguments);
        };
        root._dbgEmpty = function dbgEmpty(target) {
            if ((Array.isArray(target) && target.length==0) || !target) {
                fnEmpty.apply(this, arguments);
            }
        };
        root._dbgIf = function dbgIf(condition) {
            if (condition) {
                fnIf.apply(this, arguments);
            }
        };
        return fnEntry;
    };

    /**
     * @enum { String }
     */
    root._LOGLEVELS = {
        TIME: {route: 'DEBUG', type: 'log'},
        TRACE: {route: 'DEBUG', type: 'log'},
        DEBUG: {route: 'DEBUG', type: 'log'},
        INFO: {route: 'AUDIT', type: 'log'},
        ERROR: {route: 'ERROR', type: 'log'},
        FATAL: {route: 'EMERGENCY', type: 'log'},
    }

    /**
     *
     * @param {_LOGLEVELS} severity
     * @param title
     * @param details
     * @param [bag]
     */
    root.____log = function log(severity, title, details, bag) {
        if (severity.type != 'log') {
            throw new Error('Invalid log severity!');
        }
        else if (severity === _LOGLEVELS.TRACE) {//TODO!!!
            return;
        }
        else if (severity === _LOGLEVELS.TIME) {
            root.nlapiLogExecution(severity.route, 'T> ' + title, details);
        }
        else {
            var adjDetails = bag ? details + ' --> ' + JSON.stringify(bag) : details;
            root.nlapiLogExecution(severity.route, 'L> ' + title, adjDetails);
        }
    };

    /**
     * @enum { String }
     */
    root._AUDITLEVELS = {
        INFO: {route: 'AUDIT', type: 'audit'},
        WARNING: {route: 'AUDIT', type: 'audit'},
        ERROR: {route: 'ERROR', type: 'audit'},
        EMERGENCY: {route: 'EMERGENCY', type: 'audit'}
    }

    /**
     *
     * @param {_AUDITLEVELS} severity
     * @param title
     * @param details
     */
    root._audit = function audit(severity, title, details) {
        if (severity.type != 'audit') {
            throw new Error('Invalid audit severity!');
        }
        root.nlapiLogExecution(severity.route, 'A> ' + title, details);
    };

    var _timers = {};

    root.____time = function (label) {
        _timers[label] = (new Date()).getTime();
    };

    root.____timeEnd = function (label) {
        if (_timers[label]) {
            var elapsed = (new Date()).getTime() - _timers[label];
            root.____log(_LOGLEVELS.TIME, 'Perf (' + label + ')', elapsed + ' ms');
        }
    };

// =========================================================================================
// Require \Libraries\Object.js
// =========================================================================================
    var SchedScriptHandler = function (myGovernanceThreshold, myDurationThreshold) {
        this.init(myGovernanceThreshold, myDurationThreshold);
    };

    SchedScriptHandler.prototype.init = function (myGovernanceThreshold, myDurationThreshold) {
        this.myGovernanceThreshold = myGovernanceThreshold || 100;
        this.myDurationThreshold = 60000 * myDurationThreshold || 60000 * 59; // 59 minutes and then reschedule

        if (isNaN(this.myDurationThreshold))this.myDurationThreshold = 60000 * 59;

        this.oScriptStartDateTime = new Date();
    };

    SchedScriptHandler.prototype.setRecoveryPoint = function () {

        var state = nlapiSetRecoveryPoint(); //100 point governance
        if (state.status == 'SUCCESS') nlapiLogExecution("AUDIT", "setRecoveryPoint", "new recovery point successfully create");
        if (state.status == 'RESUME') //a recovery point was previously set, we are resuming due to some unforeseen error
        {
            nlapiLogExecution("AUDIT", "setRecoveryPoint", "Resuming script because of " + state.reason + ".  Size = " + state.size);
            this.handleScriptRecovery();
        }
        else if (state.status == 'FAILURE')  //we failed to create a new recovery point
        {
            nlapiLogExecution("ERROR", "setRecoveryPoint", "Failed to create recovery point. Reason = " + state.reason + " / Size = " + state.size);
            this.handleRecoveryFailure(state);
        }

    };

    SchedScriptHandler.prototype.handleScriptRecovery = function () {

    };

    SchedScriptHandler.prototype.checkIfICanContinueOrRescheduleScript = function () {
        var myRemainingUnits = this._checkGovernance();
        var elapsedMilliseconds = this._checkDuration();
    };

    SchedScriptHandler.prototype.setProgressPercent = function (pct) {
        nlapiGetContext().setPercentComplete(pct);
    };

    SchedScriptHandler.prototype._checkDuration = function () {
        var oCurrentDateTime = new Date();

        var elapsedMilliseconds = oCurrentDateTime - this.oScriptStartDateTime;

        var myDurationThreshold = this.myDurationThreshold || 60000 * 59;

        if (elapsedMilliseconds > myDurationThreshold) {
            nlapiLogExecution('DEBUG', '_checkDuration', 'Going to yield script elapsedMilliseconds [' + elapsedMilliseconds + '] is minor than myDurationThreshold: ' + myDurationThreshold);

            this.yieldScript();

        }

        return elapsedMilliseconds;

    };

    SchedScriptHandler.prototype._checkGovernance = function () {
        var myGovernanceThreshold = this.myGovernanceThreshold || 100;
        var myRemainingUnits = nlapiGetContext().getRemainingUsage();

        if (myRemainingUnits < myGovernanceThreshold) {
            nlapiLogExecution('DEBUG', 'Going to yield script', 'nlapiGetContext().getRemainingUsage() [' + nlapiGetContext().getRemainingUsage() + '] is minor than myGovernanceThreshold: ' + myGovernanceThreshold);
            this.yieldScript();

        }

        return myRemainingUnits;
    };

    SchedScriptHandler.prototype.yieldScript = function () {
        var state = nlapiYieldScript();
        if (state.status == 'FAILURE') {
            nlapiLogExecution("ERROR", "yieldScript", "Failed to yield script, exiting: Reason = " + state.reason + " / Size = " + state.size);
            throw "Failed to yield script";
        }
        else if (state.status == 'RESUME') {
            nlapiLogExecution("AUDIT", "yieldScript", "RESUME Resuming script because of " + state.reason + ".  Size = " + state.size);
        }
        else if (state.status == 'SUCCESS') {
            nlapiLogExecution("AUDIT", "yieldScript", "SUCCESS Resuming script because of " + state.reason + ".  Size = " + state.size);
        }
        nlapiLogExecution("DEBUG", "yieldScript", "refreshing start date");

        this.oScriptStartDateTime = new Date();

        nlapiLogExecution("DEBUG", "yieldScript", "new start date: " + this.oScriptStartDateTime);

    };

    SchedScriptHandler.prototype.handleRecoveryFailure = function (failure) {
        if (failure.reason == 'SS_MAJOR_RELEASE') throw "Major Update of NetSuite in progress, shutting down all processes";
        if (failure.reason == 'SS_CANCELLED') throw "Script Cancelled due to UI interaction";
        if (failure.reason == 'SS_EXCESSIVE_MEMORY_FOOTPRINT') {
            this.cleanUpMemory();
            this.setRecoveryPoint();
        }//avoid infinite loop
        if (failure.reason == 'SS_DISALLOWED_OBJECT_REFERENCE') throw "Could not set recovery point because of a reference to a non-recoverable object: " + failure.information;
    };

    SchedScriptHandler.prototype.cleanUpMemory = function () {

    };

    _NS.schedHandler = SchedScriptHandler;

    root._NS = _NS;

}).call(this);





/**
 * Created by Damiano on 03/10/2016.
 */

define('CLU_ProductsManagerAPI_v1', ['module'],
    function (module) {

        const TOKEN_VERSION = 'v1',
            TOKEN_PATH = 'path',
            TOKEN_DEPLOYS = 'deploys',
            TOKEN_QUERY = 'q',
            _AVAILABLEQUERIES = {
                LICSTATUS: 'licStatus'
            },
            _PROPERTIES = {
                PATH:TOKEN_PATH,
                PRODUCT: 'product',
                DEPLOY: 'deploy',
                QUERY: TOKEN_QUERY
            };

        _addQuery = function (token, query) {
            if (query) return token + '&' + TOKEN_QUERY + '=' + query;
            return token;
        };

        _getProductUrlToken = function (productName, query) {
            var ret = TOKEN_VERSION + '/' + productName;

            _addQuery(ret, query);
        };

        _getProductDeployUrlToken = function (productName, deployId, query) {
            var ret = TOKEN_VERSION + '/' + productName + '/' + TOKEN_DEPLOYS + '/' + deployId;

            return _addQuery(ret, query);
        };

        _parseObj = function (obj) {
            var parsedObj = {},
                path = obj[TOKEN_PATH],
                query = obj[TOKEN_QUERY],
                pathTokens = path.split('/');
            parsedObj[_PROPERTIES.PRODUCT] = pathTokens[1];
            parsedObj[_PROPERTIES.DEPLOY] = pathTokens[3];
            parsedObj[_PROPERTIES.QUERY] = query;

            return parsedObj;
        };

        _parseRequest = function (request) {
            var parsedObj = {},
                path = request.getParameter(TOKEN_PATH),
                query = request.getParameter(TOKEN_QUERY),
                pathTokens = path.split('/');
            parsedObj[_PROPERTIES.PRODUCT] = pathTokens[1];
            parsedObj[_PROPERTIES.DEPLOY] = pathTokens[3];
            parsedObj[_PROPERTIES.QUERY] = query;

            return parsedObj;
        };

        return {
            PROPERTIES: _PROPERTIES,
            get: {
                getProductUrlToken: _getProductUrlToken,
                getProductDeployUrlToken: _getProductDeployUrlToken,
                parseObj: _parseObj,
                parseRequest: _parseRequest,
                AVAILABLEQUERIES: _AVAILABLEQUERIES
            }
        };
    }
);
define('Crypto', ['module'],
    function (module) {
        var _s = '4CCF511FB32EAA41468DFF1222348498';

        var _encrypt = function _encrypt(value) {
            return nlapiEncrypt(value, 'aes', _s);
        };

        var _isGenuine = function _isGenuine(envelop) {
            return _encrypt(JSON.stringify(envelop.info)) == envelop.token;
        };

        return {
            encrypt: _encrypt,
            isGenuine: _isGenuine
        };
    }
);


define('CLU_ProductsManagerProxy', ['CLU_ProductsManagerAPI_v1', 'module'],
    function (API, module) {

        var _cfg = module.config(),
            _baseUrl = _cfg.baseUrl;//questa te la deve passare lo IAL che fa da host chiamando require.config(.....CLU_ProductsManagerProxy......) !!!

        _getUrl = function (pmPart) {
            return _baseUrl + '&' + API.PROPERTIES.PATH + '=' + pmPart;
        };

        _queryProduct = function (productName, query) {
            var url = _getUrl(API.get.getProductUrlToken(productName, query));
            return _handleRequest(url);
        };

        _queryProductDeploy = function (productName, deployID, query) {
            var url = _getUrl(API.get.getProductDeployUrlToken(productName, deployID, query));
            return _handleRequest(url);
        };

        function _handleRequest(url) {
            var response, status = 500, isSuccess = false, error;
            try {
                response = nlapiRequestURL(url);
                status = response.getHeader('Custom-Header-Status')
                isSuccess = (status == 200);
                if (isSuccess) {
                    return JSON.parse(response.getBody());
                }
                else {
                    error = JSON.parse(response.getBody());
                    throw {
                        code:error.errorCode,
                        message:error.errorMessage
                    };
                }
            }
            catch (e) {
                throw e;
            }
        }

        return {
            queryProduct: _queryProduct,
            queryProductDeploy: _queryProductDeploy,
            API: API
        }
    }
);

/*
 var __cfg = {
 "config": {
 "CLU_ProductsManagerProxy": {
 "productManagerRemote":"https://forms.sandbox.netsuite.com/app/site/hosting/scriptlet.nl?script=1238&deploy=1&compid=3294777&h=c1a91dfb0c364cf69d13&api_version=1.0"
 }
 }
 };
 */
define('CLU_LicenseClient', ['CLU_ProductsManagerProxy', 'Crypto', 'module'],
    function (productManager, Crypto, module) {
        'use strict';

        // storage strategy
        function _fnStorage(licFilePath, licFileName) {

            var _getFile = function _getFile() {
                return nlapiLoadFile(licFilePath);
            };

            return {
                setValue: function (value) {
                    var licFile,
                        licFolderId;
                    licFile = _getFile();
                    licFolderId = licFile.getFolder();
                    licFile = nlapiCreateFile(licFileName, 'PLAINTEXT', value);
                    licFile.setFolder(licFolderId);
                    return nlapiSubmitFile(licFile);
                },

                getValue: function () {
                    var licFile;
                    licFile = _getFile();
                    return licFile.getValue();
                }
            }
        }

        try {
            var _cfg = module.config();

            var Storage = _fnStorage(_cfg.licFilePath, _cfg.licFileName),
                licContent = Storage.getValue(), actualStorageContent = licContent,
                envLic,
                licOutcome = false,
                localLicDurationInMilliseconds = _cfg.localLicDurationInMilliseconds,
                ctx = nlapiGetContext(),
                deployId = _cfg.productName + '-' + ctx.getCompany() + '-' + ctx.getEnvironment();

            if (!licContent) {
                //<editor-fold desc="log">
                //____log(_LOGLEVELS.DEBUG, module.id, 'licContent empty');
                //</editor-fold>
                envLic = _refreshLicenseStatus();
            }
            else {
                //<editor-fold desc="log">
                //____log(_LOGLEVELS.DEBUG, module.id, 'licContent not empty');
                //</editor-fold>
                envLic = JSON.parse(licContent);
            }

            if (Crypto.isGenuine(envLic)) {
                //<editor-fold desc="log">
                //____log(_LOGLEVELS.DEBUG, module.id, 'licContent genuine');
                //</editor-fold>
                if (_isElapsedLocalVersion(envLic.info.lastRefresh)) {
                    //<editor-fold desc="log">
                    //____log(_LOGLEVELS.DEBUG, module.id, 'info elapsed');
                    //</editor-fold>
                    envLic = _refreshLicenseStatus();
                    //<editor-fold desc="log">
                    //____log(_LOGLEVELS.DEBUG, module.id, 'after refresh info');
                    //</editor-fold>
                }
                licOutcome = {genuine: true, info: envLic.info};
            }
            else {
                //<editor-fold desc="log">
                //____log(_LOGLEVELS.DEBUG, module.id, 'licContent corrupted!!!');
                //</editor-fold>
                licOutcome = {genuine: false};
            }
        }
        catch (e) {
            //<editor-fold desc="log">
            //____log(_LOGLEVELS.DEBUG, module.id, 'general catch valorizing licOutcome' ,e.toString());
            //</editor-fold>
            licOutcome = {
                error: e
            };
        }

        function _isElapsedLocalVersion(lastRefresh) {

            //<editor-fold desc="log">
            ____log(_LOGLEVELS.DEBUG, module.id, '_isElapsedLocalVersion info: Date.now() = ' + Date.now() + ' lastRefresh = ' + lastRefresh + ' (Date.now() - lastRefresh) = ' + (Date.now() - lastRefresh) + ' localLicDurationInMilliseconds = ' + localLicDurationInMilliseconds);
            //</editor-fold>
            return (Date.now() - lastRefresh) > localLicDurationInMilliseconds;
        }

        function _refreshLicenseStatus() {
            var newLicContent = _getLicenseStatus();
            try {
                //<editor-fold desc="log">
                //____log(_LOGLEVELS.DEBUG, module.id, 'pre storage.set');
                //</editor-fold>
                Storage.setValue(JSON.stringify(newLicContent));
                //<editor-fold desc="log">
                //____log(_LOGLEVELS.DEBUG, module.id, 'after storage.set');
                //</editor-fold>
            }
            catch (e) {
                throw e;
            }
            return newLicContent;
        }

        function _getLicenseStatus() {
            return productManager.queryProductDeploy(_cfg.productName, deployId, productManager.API.get.AVAILABLEQUERIES.LICSTATUS);
        }

        function _checkFeatureBehaviour(productStatus, feature) {
            var licFeaturesRules = _cfg.licFeaturesRules,
                featureInfo, statusCfg;

            statusCfg = licFeaturesRules.statuses[productStatus];
            if (!statusCfg) {
                return {
                    error: _handleError('UNRECOGNIZED_STATUS')
                };
            }
            featureInfo = statusCfg.features[feature];
            if (!featureInfo) {
                return {
                    error: _handleError('UNRECOGNIZED_FEATURE')
                };
            }
            if (featureInfo.severity > 0) {
                return {
                    error: _handleError(featureInfo.behaviour, licFeaturesRules.features[feature].description + ': ' + featureInfo.description)
                };
            }
            return true;
        }

        function _handleError(code, msg, inner) {
            return new _exc(code, msg, inner);
        }

        function _exc(code, message, inner) {
            this.code = code;
            this.message = message;
            this.inner = inner;
        }

        return {
            checkLicense: function (feature) {
                var productStatus, behaviorException = false, bRet, lastEnvLic, handledError;
                try {
                    if (!licOutcome.error) {
                        //<editor-fold desc="log">
                        //____log(_LOGLEVELS.DEBUG, module.id, 'checkLicense valid');
                        //</editor-fold>
                        if (licOutcome.genuine) {
                            //<editor-fold desc="log">
                            //____log(_LOGLEVELS.DEBUG, module.id, 'checkLicense valid and genuine');
                            //</editor-fold>
                            productStatus = licOutcome.info.status;
                            //<editor-fold desc="log">
                            //____log(_LOGLEVELS.DEBUG, module.id, 'checkLicense pre _checkFeatureBehaviour');
                            //</editor-fold>
                            bRet = _checkFeatureBehaviour(productStatus, feature);
                            //<editor-fold desc="log">
                            //____log(_LOGLEVELS.DEBUG, module.id, 'checkLicense after _checkFeatureBehaviour',bRet);
                            //</editor-fold>
                            if (bRet.error) {
                                behaviorException = true;
                            }
                            else {
                                return true;
                            }
                        }
                        else {
                            //<editor-fold desc="log">
                            //____log(_LOGLEVELS.DEBUG, module.id, 'checkLicense not genuine');
                            //</editor-fold>
                            handledError = _handleError('CLU_CORRUPTED_LICENSE_ERROR', 'security exception');
                        }
                    }
                    else {
                        //<editor-fold desc="log">
                        //____log(_LOGLEVELS.DEBUG, module.id, 'checkLicense in error');
                        //</editor-fold>
                        if (licOutcome.error.code == 'ERR_DEPLOY_NOT_FOUND' ||
                            licOutcome.error.code == 'PRODUCT_MISMATCH' ||
                            licOutcome.error.code == 'LICENSE_STATUS_ERROR' ||
                            licOutcome.error.code == 'UNHANDLED_QUERY' ||
                            licOutcome.error.code == 'ERR_URL_FORMAT') {

                            var ErrorMessage = licOutcome.error.code;
                            if (licOutcome.error.code == 'LICENSE_STATUS_ERROR'){
                                ErrorMessage = 'Status Error'
                            }
                            nlapiLogExecution("DEBUG","checkStatusLevel","error.code: " + ErrorMessage);

                            throw _handleError('UNHANDLED_ERROR',ErrorMessage);
                        }

                        if (actualStorageContent) {
                            try {
                                lastEnvLic = JSON.parse(actualStorageContent);
                                if (Crypto.isGenuine(lastEnvLic)) {
                                    productStatus = lastEnvLic.info.status;
                                    bRet = _checkFeatureBehaviour(productStatus, feature);
                                    if (bRet.error) {
                                        behaviorException = true;
                                    }
                                }
                                else {
                                    handledError = _handleError('CLU_CORRUPTED_LICENSE_ERROR', 'security exception');
                                }
                            }
                            catch (e) {
                                throw _handleError('UNHANDLED_ERROR', '', licOutcome.error);
                            }
                        }
                        else {
                            throw _handleError('UNHANDLED_ERROR', '', licOutcome.error);
                        }
                    }
                }
                catch (e) {
                    throw _handleError('UNHANDLED_ERROR', '-', e);
                }

                if(handledError){
                    throw handledError;
                }

                if (behaviorException) {
                    throw _handleError(bRet.error.code, bRet.error.message, bRet.error);
                }
            }
        }
    }
);

/*
 var __cfg = {
 "config": {
 "LicenseManager": {
 "productCode":"IAL",
 "licFilePath":"TODO",
 "licFileName":"TODO",
 "localLicDurationInMilliseconds":300000
 "licFeaturesRules":"TODO"
 }
 }
 };
 */


var EnvironmentPath = 'SuiteScripts';
var environmentInstalledFromDEV11 = ['TSTDRV1191650','TSTDRV1153667', 'TSTDRV1188717', 'TSTDRV1151606', 'TSTDRV1749257'];
//                                  [QA4, QA1, QA5, QA2, QAG]
var companyEnvId = nlapiGetContext().getCompany();
if (companyEnvId != 'TSTDRV1191966')
{
    if (environmentInstalledFromDEV11.indexOf(companyEnvId) > -1)
    {
        EnvironmentPath = 'SuiteBundles/Bundle 38749'
    }
    else
    {
        EnvironmentPath = 'SuiteBundles/Bundle 38750'
    }
}

//--------------------------------------------------------------------------

var loadLicenceRequireConfig = function(UserContext,functionality){

  var RequireJSONFWConfigParam = {};

  try{
    var oaFilters = [];
    oaFilters.push(new nlobjSearchFilter('custrecord_clu_fw6_1', null, 'is', 'CLU_IL_BASE'));
    oaFilters.push(new nlobjSearchFilter('isinactive', null, 'is', 'F'));

    var oaColumns = [];
    oaColumns.push(new nlobjSearchColumn('internalid'));
    oaColumns.push(new nlobjSearchColumn('custrecord_clu_fw6_1'));
    oaColumns.push(new nlobjSearchColumn('custrecord_clu_fw9'));

    var Srch = nlapiSearchRecord('customrecord_clu_fw6',null,oaFilters,oaColumns)

    if (!Srch) {
      throw 'Record di configurazione non presente, contattare l\'assistenza'
    }

    var configValue = Srch[0].getValue('custrecord_clu_fw9');

    var configValueOBJ = JSON.parse(configValue)

    var LicenceRequireConfig = configValueOBJ.LicenceRequireConfig.value;

    nlapiLogExecution('DEBUG','loadStateRequireConfig','going to load state config' );

    var RequireJSONFWConfigParam = JSON.parse(LicenceRequireConfig);

    if (!RequireJSONFWConfigParam) {
      throw 'Record di configurazione vuoto, contattare l\'assistenza'
    }
    if (!RequireJSONFWConfigParam.CLU_LicenseClient.licFileName) {
      throw 'Record di configurazione, parametro FileName vuoto, contattare l\'assistenza'
    }
    if (!RequireJSONFWConfigParam.CLU_LicenseClient.localLicDurationInMilliseconds) {
      throw 'Record di configurazione, parametro LocalDuration vuoto, contattare l\'assistenza'
    }
    if (!RequireJSONFWConfigParam.CLU_LicenseClient.baseUrl) {
      throw 'Record di configurazione vuoto, parametro Url vuoto, contattare l\'assistenza'
    }
    // search record where UID = BASE
    // read require config parameter (should be hide in config)
    // ritorna oggetto

    //RequireJSONFWConfigParam.licFileName = ;
    //RequireJSONFWConfigParam.localLicDurationInMilliseconds = ;
    //RequireJSONFWConfigParam.baseUrl = ;

    return RequireJSONFWConfigParam.CLU_LicenseClient;
  }
  catch(exc){

    nlapiLogExecution('DEBUG','loadStateRequireConfig','exc: ' + exc.toString() + ' on line: ' + exc.lineNumber||'unknown' );

    RequireJSONFWConfigParam.licFileName = 'IALLic.json';
    RequireJSONFWConfigParam.localLicDurationInMilliseconds = 10000;
    RequireJSONFWConfigParam.baseUrl = 'https://forms.eu2.netsuite.com/app/site/hosting/scriptlet.nl?script=1274&deploy=1&compid=3294777&h=fdcafca2365587cf7d1b';

    return RequireJSONFWConfigParam;
  }
};
//--------------------------------------------------------------------------

var getLicenceLevelStatus = function(functionality){
    var gestioneLicenzeAttiva = false;

    if(gestioneLicenzeAttiva == true) {

        var config = {};
        config.IALisActive = true;

        var UserContext = {};
        var ctx = nlapiGetContext();

        // TAGETIK , APTOS, Deltatre , Ex Libris (perpetual licence)
        if (ctx) {
            if (ctx.getCompany()) {
                if (ctx.getCompany().indexOf('4085699') > -1 || ctx.getCompany().indexOf('4294167') > -1 || ctx.getCompany().indexOf('4710799') > -1 || ctx.getCompany().indexOf('3379203') > -1) {
                    return true;
                }
            }
        }

        UserContext.getEmail = ctx.getEmail();
        UserContext.getRole = ctx.getRole();
        UserContext.getRoleId = ctx.getRoleId();
        UserContext.getRoleCenter = ctx.getRoleCenter();
        UserContext.getUser = ctx.getUser();
        UserContext.getCompany = ctx.getCompany();
        UserContext.getExecutionContext = ctx.getExecutionContext();
        UserContext.getEnvironment = ctx.getEnvironment();
        UserContext.functionality = functionality;

        nlapiLogExecution('DEBUG', 'getStatusLevel', 'Going to load state info');

        var RequireJSONFWConfigParam = loadLicenceRequireConfig(UserContext);

        // TODO: commentare log
        //nlapiLogExecution('DEBUG','getStatusLevel','RequireJSONFWConfigParam: ' + JSON.stringify(RequireJSONFWConfigParam));

        require.config({
            config: {
                CLU_LicenseClient: {
                    productName: 'IAL',
                    licFilePath: EnvironmentPath + '/' + RequireJSONFWConfigParam.licFileName,
                    licFileName: RequireJSONFWConfigParam.licFileName,
                    localLicDurationInMilliseconds: RequireJSONFWConfigParam.localLicDurationInMilliseconds,
                    licFeaturesRules: JSON.parse('{"features":{"VatSettlement":{"description":"Liquidazione IVA"},"GeneralLedger":{"description":"Libro giornale"},"VatRegister":{"description":"Registri IVA"},"BlackList":{"description":"Black List"},"WhtDeclaration":{"description":"Certificazione Unica"},"AnnualDeclaration":{"description":"Spesometro"},"Intrastat":{"description":"Intrastat"},"BankFLows":{"description":"Bank Flow Management"},"BOEFLows":{"description":"BOE Failed Management"},"Forms":{"description":"Funzioni gestionali (Due dates, Numerazione, RCH, varie)"},"EInvoice":{"description":"Fattura PA"}},"statuses":{"STATUS_0":{"description":"Disdetta NS e IAL","features":{"Forms":{"behaviour":"BLOCKED","severity":2},"VatSettlement":{"behaviour":"BLOCKED","severity":2},"GeneralLedger":{"behaviour":"BLOCKED","severity":2},"VatRegister":{"behaviour":"BLOCKED","severity":2},"BlackList":{"behaviour":"BLOCKED","severity":2},"WhtDeclaration":{"behaviour":"BLOCKED","severity":2},"AnnualDeclaration":{"behaviour":"BLOCKED","severity":2},"Intrastat":{"behaviour":"BLOCKED","severity":2},"BankFLows":{"behaviour":"BLOCKED","severity":2},"BOEFLows":{"behaviour":"BLOCKED","severity":2},"EInvoice":{"behaviour":"BLOCKED","severity":2}}},"STATUS_1":{"description":"Disdetta IAL e cambio fornitore","features":{"Forms":{"behaviour":"BLOCKED","severity":2},"VatSettlement":{"behaviour":"PARTLY_ACTIVE_ONLY_VIEW","description":"Solo Visuallizzazione documenti creati","severity":1},"GeneralLedger":{"behaviour":"PARTLY_ACTIVE_LIST_PRINT_LIST_PDF","description":"List Print e List PDF","severity":1},"VatRegister":{"behaviour":"PARTLY_ACTIVE_LIST_PRINT_LIST_PDF","description":"List Print e List PDF","severity":1},"BlackList":{"behaviour":"PARTLY_ACTIVE_FILE_LIST","description":"File List","severity":1},"WhtDeclaration":{"behaviour":"PARTLY_ACTIVE_DECLARATION_LIST_FILE_LIST","description":"Declaration List e File List","severity":1},"AnnualDeclaration":{"behaviour":"PARTLY_ACTIVE_DECLARATION_LIST_FILE_LIST","description":"Declaration List e File List","severity":1},"Intrastat":{"behaviour":"PARTLY_ACTIVE_DECLARATION_LIST","description":"Declaration List","severity":1},"BankFLows":{"behaviour":"PARTLY_ACTIVE_BANK_FLOW_CREATED_LIST_AND_PAYED","description":"Bank Flow Created List e Bank Flow Payed","severity":1},"BOEFLows":{"behaviour":"PARTLY_ACTIVE_BOE_FAILED_CREATED_AND_LIST_POSTING","description":"BOE failed Created e BOE failed list posting","severity":1},"EInvoice":{"behaviour":"PARTLY_ACTIVE_ONLY_VIEW","description":"Solo Visuallizzazione documenti creati","severity":1}}},"STATUS_2":{"description":"Cliente Insolvente","features":{"Forms":{"behaviour":"ACTIVE","severity":0},"VatSettlement":{"behaviour":"PARTLY_ACTIVE_ONLY_VIEW","description":"Solo Visuallizzazione documenti creati","severity":1},"GeneralLedger":{"behaviour":"PARTLY_ACTIVE_LIST_PRINT_LIST_PDF","description":"List Print e List PDF","severity":1},"VatRegister":{"behaviour":"PARTLY_ACTIVE_LIST_PRINT_LIST_PDF","description":"List Print e List PDF","severity":1},"BlackList":{"behaviour":"PARTLY_ACTIVE_FILE_LIST","description":"File List","severity":1},"WhtDeclaration":{"behaviour":"PARTLY_ACTIVE_DECLARATION_LIST_FILE_LIST","description":"Declaration List e File List","severity":1},"AnnualDeclaration":{"behaviour":"PARTLY_ACTIVE_DECLARATION_LIST_FILE_LIST","description":"Declaration List e File List","severity":1},"Intrastat":{"behaviour":"PARTLY_ACTIVE_DECLARATION_LIST","description":"Declaration List","severity":1},"BankFLows":{"behaviour":"PARTLY_ACTIVE_BANK_FLOW_CREATED_LIST_AND_PAYED","description":"Bank Flow Created List e Bank Flow Payed","severity":1},"BOEFLows":{"behaviour":"PARTLY_ACTIVE_BOE_FAILED_CREATED_AND_LIST_POSTING","description":"BOE failed Created e BOE failed list posting","severity":1},"EInvoice":{"behaviour":"PARTLY_ACTIVE_ONLY_VIEW","description":"Solo Visuallizzazione documenti creati","severity":1}}},"STATUS_3":{"description":"Attivo","features":{"Forms":{"behaviour":"ACTIVE","severity":0},"VatSettlement":{"behaviour":"ACTIVE","severity":0},"GeneralLedger":{"behaviour":"ACTIVE","severity":0},"VatRegister":{"behaviour":"ACTIVE","severity":0},"BlackList":{"behaviour":"ACTIVE","severity":0},"WhtDeclaration":{"behaviour":"ACTIVE","severity":0},"AnnualDeclaration":{"behaviour":"ACTIVE","severity":0},"Intrastat":{"behaviour":"ACTIVE","severity":0},"BankFLows":{"behaviour":"ACTIVE","severity":0},"BOEFLows":{"behaviour":"ACTIVE","severity":0},"EInvoice":{"behaviour":"ACTIVE","severity":0}}}}}')
                },
                CLU_ProductsManagerProxy: {
                    baseUrl: RequireJSONFWConfigParam.baseUrl
                }
            }
        });

        // API Integration
        var licClient = require('CLU_LicenseClient');

        var LicenceLevel = 0;

        try {
            nlapiLogExecution('DEBUG', 'getStatusLevel', 'Going to check state');

            licClient.checkLicense(functionality);
        } catch (e) {
            nlapiLogExecution('DEBUG', 'getStatusLevel', 'Status is wrong');

            try {
                nlapiLogExecution('ERROR', 'getStatusLevel', 'err: ' + JSON.stringify(e));

            } catch (err) {
                nlapiLogExecution('ERROR', 'getStatusLevel', 'cannot stringify error, trying to err.toString: ' + e.toString());
            }

            if (e.code) {
                var errCode = e.code;

                nlapiLogExecution('ERROR', 'getStatusLevel', 'errCode: ' + errCode);

                //errCode = 'UNHANDLED_ERROR'

                switch (errCode) {
                    case 'BLOCKED':
                        LicenceLevel = 2;
                        break;

                    case 'PARTLY_ACTIVE_ONLY_VIEW':
                        LicenceLevel = 1;
                        break;

                    case 'PARTLY_ACTIVE_LIST_PRINT_LIST_PDF':
                        LicenceLevel = 1;
                        break;

                    case 'PARTLY_ACTIVE_FILE_LIST':
                        LicenceLevel = 1;
                        break;

                    case 'PARTLY_ACTIVE_DECLARATION_LIST_FILE_LIST':
                        LicenceLevel = 1;
                        break;

                    case 'PARTLY_ACTIVE_DECLARATION_LIST':
                        LicenceLevel = 1;
                        break;

                    case 'PARTLY_ACTIVE_BANK_FLOW_CREATED_LIST_AND_PAYED':
                        LicenceLevel = 1;
                        break;

                    case 'PARTLY_ACTIVE_BOE_FAILED_CREATED_AND_LIST_POSTING':
                        LicenceLevel = 1;
                        break;

                    case 'CLU_CORRUPTED_LICENSE_ERROR':
                        try {
                            sendUrgentNotification(e, UserContext)
                        } catch (innerexc) {
                            nlapiLogExecution('ERROR', 'loadStateRequireConfig', 'innerexc: ' + JSON.stringify(innerexc) + ' - original exception: ' + JSON.stringify(e) + ' - UserContext: ' + JSON.stringify(UserContext));
                        }
                        throw 'State Error, please contact support';
                        break;

                    case 'UNRECOGNIZED_FEATURE':
                    case 'UNRECOGNIZED_STATUS':
                    case 'UNHANDLED_ERROR':

                        try {
                            sendUrgentNotification(e, UserContext)
                        } catch (innerexc) {
                            nlapiLogExecution('ERROR', 'loadStateRequireConfig', 'innerexc: ' + JSON.stringify(innerexc) + ' - original exception: ' + JSON.stringify(e) + ' - UserContext: ' + JSON.stringify(UserContext));
                        }

                        break;
                }
            } else {
                nlapiLogExecution('ERROR', 'invalidstate', 'Feature: ' + feature + ' unexpected error: ' + JSON.stringify(e));
                // in questo caso, la licenza deve essere considerata valida

            }
        }
        // dato che queste funzionalita' si comportano solo in 2 modi attualmente (accese / spente), trasformo 2 stati in false e 1 in true in modo
        // che gli utilizzatori di questa funzione gestiscano i 2 casi acceso/spento e basta
        switch (functionality) {
            case 'VatSettlement':
                return LicenceLevel;
                break;
            case 'BlackList':
            case 'WhtDeclaration':
            case 'AnnualDeclaration':
            case 'Intrastat':
            case 'BankFLows':
            case 'BOEFLows':
            case 'VatRegister':
            case 'GeneralLedger':

                if (LicenceLevel == 0) {
                    return true;
                } else {
                    return false;
                }

                break;

            case 'Forms':
            case 'Rch':
            case 'Numbering':

                if (LicenceLevel == 0 || LicenceLevel == 1) {
                    return true;
                } else {
                    return false;
                }

                break;

            case 'EInvoice':
                if (LicenceLevel == 0) {
                    return true;
                } else {
                    return false;
                }
                break;
        }
    }else{
        if(functionality == 'VatSettlement'){
            return 1;
        }else{
            return true;
        }
    }
}

var sendUrgentNotification = function (errore, UserContext) {
  var emailBody = "ERROR:\n" +  JSON.stringify(errore) + '\n' + 'Details:\n ' + JSON.stringify(UserContext);
  var emailSubject = 'LoadFwConfig.Licence -' + UserContext.getCompany +'_' + UserContext.getEnvironment + '-' +  UserContext.functionality

  nlapiSendEmail(-5, 'ial_diagnostic@clustin.com', emailSubject, emailBody);
};

// funzione che restituisce il descrittore per un field dato in basto all API del framework che disegna i wizards.
// in questo modo, in tutti i wizards, la logica di disattivazione viene centralizzata
var getWizardIALLicenceInactiveSTDField = function(functionality,level){

    var FieldDescriptor = {
        sType: 'field',
        sId: 'custpage_iallicencenotactive',
        sLabel: '',
        sFldType: 'text',
        sFldDisplayType: 'inline',
        oCallback_DefaultValue: {}
    };


    FieldDescriptor.oCallback_DefaultValue = function(){
        return getInactiveLicenceSentence(functionality,level);
    };

    return FieldDescriptor
};

// restituisce la frase da mostrare a schermo, a seconda della funzionalita'
var getInactiveLicenceSentence = function(functionality,level){

    if (!level)
    {
        level = 0;
    }

    var userLanguage = 'it_IT';
    try
    {
        userLanguage = nlapiGetContext().getPreference('LANGUAGE');
    }
    catch (exc)
    {
        nlapiLogExecution('ERROR','getInactiveLicenceSentence','cannot get user language: ' + exc.toString())
    }

    var disableMessage = '';
    if (userLanguage == 'it_IT')
    {
        switch(functionality)
        {
            case 'VatSettlement':
                disableMessage = 'Elaborazione provvisoria e definitiva non disponibili,  contattare l\'Account Manager di riferimento';
                if (level == 1)
                {
                    disableMessage = 'Elaborazione provvisoria e definitiva non disponibili,  contattare l\'Account Manager di riferimento';
                }

                if (level == 2)
                {
                    disableMessage = 'Elaborazione non disponibile, contattare l\'Account Manager di riferimento';
                }
                break;

            case 'BlackList':
            case 'WhtDeclaration':
            case 'AnnualDeclaration':
            case 'Intrastat':
            case 'BankFLows':
            case 'BOEFLows':
            case 'VatRegister':
            case 'GeneralLedger':
            case 'EInvoice':
                disableMessage = 'Elaborazione non disponibile, contattare l\'Account Manager di riferimento';
                break;

            case 'Forms':
            case 'Rch':
            case 'Numbering':

              disableMessage = 'Elaborazione non disponibile, contattare l\'Account Manager di riferimento';

            break;
        }
    }
    else
    {
        switch(functionality)
        {
            case 'VatSettlement':
                disableMessage = 'Provisional and Definitive elaborations not available,  please contact your Account Manager ';
                if (level == 1)
                {
                    disableMessage = 'Provisional and Definitive elaborations not available,  please contact your Account Manager ';
                }

                if (level == 2)
                {
                    disableMessage = 'Elaboration not available,  please contact your Account Manager';
                }
                break;

            case 'BlackList':
            case 'WhtDeclaration':
            case 'AnnualDeclaration':
            case 'Intrastat':
            case 'BankFLows':
            case 'BOEFLows':
            case 'VatRegister':
            case 'GeneralLedger':
            case 'EInvoice':
                disableMessage = 'Elaboration not available,  please contact your Account Manager';
                break;

            case 'Forms':
            case 'Rch':
            case 'Numbering':
              disableMessage = 'Elaboration not available,  please contact your Account Manager';
              break;
        }
    }

    disableMessage = '<div style="border: 1px #ff3021 solid; padding: 5px; font-weight: bold;">' + disableMessage + '</div>';

    return disableMessage;
};


clu.func.IL.fwconfig = new Object();

// variabili interne alla libreria
clu.func.IL.fwconfig.vars = new Object();

// ----------------------------------------------------
// estrae i record di parametrazione dello IAL e li carica
// in una struct utilizzabile direttamente nel codice;
// la struct restituita e' cosi' composta:
//   .oRecIALBase = hashtable che contiene i parametri (ed i relativi valori)
//                  estratti dal record base di configurazione dello IAL
//   .oMapRecIALSubsidiaries = hashtable cosi' composta:
//         - chiave -> id subsidiary
//         - valore -> hashtable che contine i parametri (ed i relativi valori)
//                     estratti dal record "IAL - Subsidiary XYZ" che
//                     parametrizza la subsidiary individuata dalla chiave
//   .naIdSubsidiaries = array contenente tutti gli id subsidiary estratti
//
// NOTA: il membro oMapRecIALSubsidiaries e' valorizzato solo se nel record IAL
//       base il parametro "UseOneWorld" e' checked
// ----------------------------------------------------
clu.func.IL.fwconfig.getConfigRecs_Normalized = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sFieldsDescriptor_Serialized'},
                            {id: 'sFieldsValues_Serialized'},
                            {id: 'sSerializerEngine'},
                            {id: 'oCallback_VerboseDebug', defVal: function(){}} // funzione di callback per il verbose debug;
                                                                                 // i parametri che vengono passati alla funzione specificata sono:
                                                                                 // - sTitle: il titolo del messaggio di debug
                                                                                 // - sMsg: il messaggio di debug
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _P.oCallback_VerboseDebug({sTitle: 'fwconfig.getConfigRecs_Normalized',
                             sMsg: 'begin'});

  // -----------------------------------------------
  // estraggo record principale
  // -----------------------------------------------
  _L.oMapValues_IAL_Base =
          clu.func.FW.config.getConfigValuesMap_FromSerializedValues({sFieldsDescriptor_Serialized: _P.sFieldsDescriptor_Serialized,
                                                                      sFieldsValues_Serialized: _P.sFieldsValues_Serialized,
                                                                      sSerializerEngine: _P.sSerializerEngine});

  _P.oCallback_VerboseDebug({sTitle: 'fwconfig.getConfigRecs_Normalized',
                             sMsg: 'caricato _L.oMapValues_IAL_Base = ' + clu.func.FW.debug.dumpProps({oObj: _L.oMapValues_IAL_Base})});

  _L.oMapRecIALSubsidiaries = null;
  _L.naIdSubsidiaries = null;
  if (_L.oMapValues_IAL_Base['UseOneWorld'] == clu.cnst.checkbox.checked)
  {
    _P.oCallback_VerboseDebug({sTitle: 'fwconfig.getConfigRecs_Normalized',
                               sMsg: 'UseOneWorld = checked'});

    _L.naIdRecConfigSubsidiaries = clu.func.FW.string.split(_L.oMapValues_IAL_Base['SubsidiariesConfigList'], String.fromCharCode(5));
    _P.oCallback_VerboseDebug({sTitle: 'fwconfig.getConfigRecs_Normalized',
                               sMsg: '_L.naIdRecConfigSubsidiaries = "' + _L.naIdRecConfigSubsidiaries + '" (length = ' + _L.naIdRecConfigSubsidiaries.length + ')'});
    _L.oaRstConfigSubsidiaries = [];
    if (_L.naIdRecConfigSubsidiaries.length > 0)
    {
      _L.oaRstConfigSubsidiaries = clu.tab.FW.Config.proxy.getRecord({nIdRecord: _L.naIdRecConfigSubsidiaries});
    }
    _P.oCallback_VerboseDebug({sTitle: 'fwconfig.getConfigRecs_Normalized',
                               sMsg: '_L.oaRstConfigSubsidiaries: record estratti = ' + _L.oaRstConfigSubsidiaries.length});
    _L.oMapRecIALSubsidiaries = new Array();
    _L.naIdSubsidiaries = new Array();
    // -----------------------------------------------
    // estraggo elenco record subsidiaries
    // -----------------------------------------------
    for (_L.iCount_Subsidiaries = 0; _L.iCount_Subsidiaries < _L.oaRstConfigSubsidiaries.length; _L.iCount_Subsidiaries++)
    {
      _P.oCallback_VerboseDebug({sTitle: 'fwconfig.getConfigRecs_Normalized',
                                 sMsg: 'inizio estrazione subsidiary da record config con id = ' + _L.oaRstConfigSubsidiaries[_L.iCount_Subsidiaries].getId()});
      _L.oMapValues_IAL_Subsidiary =
          clu.func.FW.config.getConfigValuesMap_FromSerializedValues({sFieldsDescriptor_Serialized: _L.oaRstConfigSubsidiaries[_L.iCount_Subsidiaries].getValue(clu.tab.FW.Config.fields.FieldsDescriptor.id),
                                                                      sFieldsValues_Serialized: _L.oaRstConfigSubsidiaries[_L.iCount_Subsidiaries].getValue(clu.tab.FW.Config.fields.FieldsValues.id),
                                                                      sSerializerEngine: _L.oaRstConfigSubsidiaries[_L.iCount_Subsidiaries].getValue(clu.tab.FW.Config.fields.SerializerEngine.id)});
      _P.oCallback_VerboseDebug({sTitle: 'fwconfig.getConfigRecs_Normalized',
                                 sMsg: 'mappa estratta = ' + clu.func.FW.debug.dumpProps({oObj: _L.oMapValues_IAL_Subsidiary})});
      _L.nSubsidiaryId = clu.func.FW.number.safeParseFloat(_L.oMapValues_IAL_Subsidiary['SubsidiaryId']);
      _L.oMapRecIALSubsidiaries[_L.nSubsidiaryId] = _L.oMapValues_IAL_Subsidiary;
      _L.naIdSubsidiaries.push(_L.nSubsidiaryId);
    }
  }

  _P.oCallback_VerboseDebug({sTitle: 'fwconfig.getConfigRecs_Normalized',
                             sMsg: 'end'});

  return {
    oRecIALBase: _L.oMapValues_IAL_Base,
    oMapRecIALSubsidiaries: _L.oMapRecIALSubsidiaries,
    naIdSubsidiaries: _L.naIdSubsidiaries
  };
}

// ----------------------------------------------------
// restituisce un oggetto che contiene i parametri di
// configurazione dello IAL; i parametri vengono estratti
// dal record con GUID "CLU_IL_BASE"
// (se non viene trovato la funzione lancia eccezione)
//
// i parametri sono gia' normalizzati in base
// alla subsidiary specificata.
//
// se la subsidiary non e' specificata, vengono caricati
// tutti i valori di default dal record base, altrimenti
// i parametri "sovrascrivibili" vengono caricati dal
// record di configurazione della subsidiary specificata.
//
// NOTA: i parametri checkbox vengono convertiti in valori
//       booleani, per un accesso piu' rapido via codice;
//       i parametri multiselect  vengono convertiti in array
//       per lo stesso motivo
//
// l'oggetto restituito e' cosi' composto:
// .bExcludeFromIALScripts_OnCreate                     (boolean)  ==> questo membro conterra' lo stesso valore che ha il parametro _P.bExcludeFromIALScripts_OnCreate
// .bExcludeFromIALScripts_OnOtherOperations            (boolean)  ==> questo membro conterra' lo stesso valore che ha il parametro _P.bExcludeFromIALScripts_OnOtherOperations
// .bBigDataHandling_ForProtocolCalculation             (boolean)
// .sEnt_FiscalCodeFieldId                              (string)
// .sTran_FiscalCodeFieldId                             (string)
// .bTran_VATFisCodeMandatory                           (boolean)
// .bDeactiveOldNumbering                               (boolean)
// .bActiveIntraControlsOnTransactions                   (boolean)
// .nIdTran_DefaultTerm                                 (integer)
// .bTran_InvcCreditMemoSameProgressive                 (boolean)
// .bUseNonDeductibleAlgorithms                         (boolean)
// .sTranIDMask_Invoice                                 (string)
// .nTranProgLen_Invoice                                (integer)
// .sTranIDMask_CreditMemo                              (string)
// .nTranProgLen_CreditMemo                             (integer)
// .sTranIDMask_eInvoice                                (string)
// .nTranProgLen_eInvoice                               (integer)
// .sTranIDMask_eCreditMemo                             (string)
// .nTranProgLen_eCreditMemo                            (integer)
// .sTranIDMask_vatMossInvoice                          (string)
// .nTranProgLen_vatMossInvoice                         (integer)
// .sTranIDMask_vatMossCreditMemo                       (string)
// .nTranProgLen_vatMossCreditMemo                      (integer)
// .sTranIDMask_vatMossCashSales                        (string)
// .nTranProgLen_vatMossCashSales                       (integer)
// .sTranIDMask_vatMossCashRefund                       (string)
// .nTranProgLen_vatMossCashRefund                      (integer)
// .sTranIDMask_Bill                                    (string)
// .nTranProgLen_Bill                                   (integer)
// .sTranIDMask_DDT                                     (string)
// .nTranProgLen_DDT                                    (integer)
// .sTranIDMask_ECBill                                  (string)
// .nTranProgLen_ECBill                                 (integer)
// .sTranIDMask_NonECBill                               (string)
// .nTranProgLen_NonECBill                              (integer)
// .sEntity_VisibleFiscalCodeFieldID                    (string)
// .sEntity_VisibleGenderFieldID                        (string)
// .sEntity_VisibleDateOfBirthFieldID                   (string)
// .sEntity_VisiblePlaceOfBirthFieldID                  (string)
// .bDueDate_Estimate_EnableInstallments                (boolean)
// .bDueDate_Estimate_EnableStdDueDate                  (boolean)
// .bDueDate_SalesOrder_EnableInstallments              (boolean)
// .bDueDate_SalesOrder_EnableStdDueDate                (boolean)
// .bDueDate_PurchaseOrder_EnableInstallments           (boolean)
// .bDueDate_PurchaseOrder_EnableStdDueDate             (boolean)
// .bUseOneWorld                                        (boolean)
// .naIdSubsidiaries                                    (array di integer)
// .bDisableTranid_NonIAL_Invoices                      (boolean)
// .bDisableTranid_NonIAL_CreditMemos                   (boolean)
// .bDisableTranid_NonIAL_ItemFulfillments              (boolean)
// .bDisableTranid_NonIAL_CashSales                     (boolean)
// .bDisableTranid_NonIAL_CashRefund                    (boolean)
// .nIdRevCh_InvoiceCustomer                            (integer)
// .nIdRevCh_InvoiceItem                                (integer)
// .nIdRevCh_InvoiceLocation                            (integer)
// .nIdRevCh_InvoiceDepartment                          (integer)
// .nIdRevCh_InvoiceClass                               (integer)
// .sRevCh_Invoice_TranIDMask_NazBill                   (string)
// .nRevCh_Invoice_TranProgLen_NazBill                  (integer)
// .sRevCh_TranIDMask_NazBill                           (string)
// .nRevCh_TranProgLen_NazBill                          (integer)
// .bRevCh_Bill_UseForNazBillSameNotationOfBill         (boolean)
// .bRevCh_Invoice_UseForNonECBillSameNotationOfNazBill (boolean)
// .nIdRevCh_InterCompJEBalanceAccount                  (integer)
// .bRevCh_AutoCloseContraEntryVendorBill               (boolean)
// .bRevCh_AutoCloseContraEntryVendorCredit             (boolean)
// .bVatStm_Monthly                                     (boolean)
// .bVatStm_notApplyInterests                           (boolean)
// .nIdVatStm_TemplateHtml                              (integer)
// .nIdVatStm_TemplateExcel                             (integer)
// .nIdVatStm_TemplatePdf                               (integer)
// .nVatStm_FolderId                                    (integer)
// .nVatStm_VatLiabilityAccount                         (integer)
// .nVatStm_AdvanceVatAccount                           (integer)
// .nVatStm_AnnualVatCreditAccount                      (integer)
// .nVatStm_InterestVatSettlementQuarterlyAccount       (integer)
// .nVatStm_VatCredit                                   (integer)
// .nVatStm_VatDebit                                    (integer)
// .sVatStm_Search_AllTransactions_AccrualBasis         (string) TODO_FM: DEPRECATED: Da Rimuovere
// .nVatReg_FolderId                                    (integer)
// .nVatReg_MaxNumPages                                 (integer)
// .sVatReg_RootFolder_ClientApp                        (string)
// .nVatRegisterNumberOfLinesPerPage                    (integer)
// .sVatReg_Search_AllTransactions                      (string)
// .sVatReg_Search_RegisterStructure                    (string)
// .bVatReg_AllowFutureYear                             (boolean)
// .bVatReg_AllowCurrentYear                            (boolean)
// .nVatReg_MaxNumLines                                 (integer)
// .nVatReg_StartPagePurchases                          (integer)
// .nVatReg_StartPageSales                              (integer)
// .nVatReg_StartPageEInvoice                           (integer)
// .nVatReg_StartPageVatMoss                            (integer)
// .nVatReg_StartPageCashSales                          (integer)
// .nGenLedg_FolderId                                   (integer)
// .nGenLedg_MaxNumPages                                (integer)
// .sGenLedg_RootFolder_ClientApp                       (string)
// .sGenLedg_NumberOfLinesPerPage                       (integer)
// .sGenLedg_Search_AllTransactions                     (string)
// .sGenLedg_Search_RegisterStructure                   (string)
// .bGenLedg_AllowFutureYear                            (boolean)
// .bGenLedg_AllowCurrentYear                           (boolean)
// .nGenLedg_MaxNumLines                                (integer)
// .bGenLedg_IncrementNumerationPerTransaction          (boolean)
// .bGenLedg_ExcludeZeroAmountTransactions              (boolean)
// .nGenLedg_StartFromPageNumber                        (integer)
// .nGenLedg_StartNumerationFromLineNumber              (integer)
// .nGenLedg_StartTotalPageAmountFromAmount             (float)
// .nIdCurrentSubsidiary                                (integer)
// .nBL_FolderId                                        (integer)
// .nBL_MaxNumRowFile                                   (integer)
// .nBL_MaxFileSize                                     (integer)
// .bIALIsActiveOnCurrentSubsidiary                     (boolean)
//
// ATTENZIONE: se il record "IAL Base" ha il flag
//             "UseOneWorld" checked, ma l'id subsidiary
//             passata come parametro non e' presente
//             tra quelle estratte dal record di
//             configurazione (oppure non viene proprio
//             passato il parametro nIdSubsidiary),
//             viene restituita una struct con i
//             parametri di configurazione del record "IAL Base";
//             il membro che indica se sulla subsidiary
//             indicata e' attivo lo IAL e' ".bIALIsActiveOnCurrentSubsidiary"
// ----------------------------------------------------
clu.func.IL.fwconfig.getIALConfiguration = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'nIdSubsidiary', defVal: 0},
                            {id: 'bExcludeFromIALScripts_OnCreate', defVal: false}, // questo parametro non viene utilizzato nella funzione, ma verra'
                                                                                    // semplicemente aggiunto come membro nell'oggetto restituito
                            {id: 'bExcludeFromIALScripts_OnOtherOperations', defVal: false}, // questo parametro non viene utilizzato nella funzione, ma verra'
                                                                                             // semplicemente aggiunto come membro nell'oggetto restituito
                            {id: 'oCallback_VerboseDebug', defVal: function(){}}, // funzione di callback per il verbose debug;
                                                                                 // i parametri che vengono passati alla funzione specificata sono:
                                                                                 // - sTitle: il titolo del messaggio di debug
                                                                                 // - sMsg: il messaggio di debug
                            {id: 'sSerializedFakeConfig', defVal: ''}, // se specificato, la configurazione non verra' caricata da DB ma deserializzando tale parametro (formato JSON)
                            {id: 'naIdSubs_ForceDynamicLoad', defVal: []} // array di subsidiary per cui, anche se e' specificato il parametro _P.sSerializedFakeConfig,
                                                                          // la configurazione verra' comunque caricata dinamicamente da DB
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _P.oCallback_VerboseDebug({sTitle: 'fwconfig.getIALConfiguration',
                             sMsg: 'begin'
                                 + '; _P.sSerializedFakeConfig = ' + _P.sSerializedFakeConfig
                                 + '; _P.nIdSubsidiary = ' + _P.nIdSubsidiary
                                 + '; _P.naIdSubs_ForceDynamicLoad= ' + _P.naIdSubs_ForceDynamicLoad});

  _L.bUseDynamicConfiguration = clu.func.FW.array.indexOf(_P.naIdSubs_ForceDynamicLoad,_P.nIdSubsidiary, true) > -1;

  if(!clu.func.FW.string.isEmptyString(_P.sSerializedFakeConfig) && !_L.bUseDynamicConfiguration ){

    _P.oCallback_VerboseDebug({sTitle: 'fwconfig.getIALConfiguration',
                               sMsg: 'going to deserialize static configuration'});

    _L.oRetObj = JSON.parse(_P.sSerializedFakeConfig);

    _L.oRetObj.nIdCurrentSubsidiary =  _P.nIdSubsidiary;
    _L.oRetObj.bExcludeFromIALScripts_OnCreate =  _P.bExcludeFromIALScripts_OnCreate;
    _L.oRetObj.bExcludeFromIALScripts_OnOtherOperations =  _P.bExcludeFromIALScripts_OnOtherOperations;

    _P.oCallback_VerboseDebug({sTitle: 'fwconfig.getIALConfiguration',
                                sMsg: 'FAKE config IAL normalized = ' + clu.func.FW.debug.dumpProps({oObj: _L.oRetObj})});

    return _L.oRetObj;
  }

  _P.oCallback_VerboseDebug({sTitle: 'fwconfig.getIALConfiguration',
                              sMsg: 'loading dynamic configuration'});

  _L.sFW_Config_UID = 'CLU_IL_BASE';
  _L.oaRstConfig = clu.tab.FW.Config.proxy.getRecord({sUID: _L.sFW_Config_UID});

  if (_L.oaRstConfig.length != 1)
  {
    nlapiLogExecution('ERROR', 'getIALConfiguration', 'sono stati estratti ' + _L.oaRstConfig.length + ' record di parametrazione con UID = ' + _L.sFW_Config_UID);
    clu.func.FW.common.throwExc(clu.func.FW.common.getLbl('I parametri di configurazione dell\'ambiente non sono impostati correttamente. Contattare l\'amministratore di sistema.'));
  }

  _L.oConfigRecs_Normalized = clu.func.IL.fwconfig.getConfigRecs_Normalized({sFieldsDescriptor_Serialized: _L.oaRstConfig[0].getValue(clu.tab.FW.Config.fields.FieldsDescriptor.id),
                                                                             sFieldsValues_Serialized: _L.oaRstConfig[0].getValue(clu.tab.FW.Config.fields.FieldsValues.id),
                                                                             sSerializerEngine: _L.oaRstConfig[0].getValue(clu.tab.FW.Config.fields.SerializerEngine.id),
                                                                             oCallback_VerboseDebug: _P.oCallback_VerboseDebug});

  _P.oCallback_VerboseDebug({sTitle: 'fwconfig.getIALConfiguration',
                             sMsg: 'config IAL normalized = ' + clu.func.FW.debug.dumpProps({oObj: _L.oConfigRecs_Normalized})});

  var bIALIsActiveOnCurrentSubsidiaryAndLicenced = true;

  try {
    bIALIsActiveOnCurrentSubsidiaryAndLicenced = getLicenceLevelStatus('Forms');
  }
  catch(exc){
    nlapiLogExecution('ERROR', 'beforeLoad', 'cannot understand if IALIsActiveOnCurrentSubsidiaryAndLicenced: ' + exc.toString());
  }

  nlapiLogExecution('AUDIT', 'beforeLoad', 'bIALIsActiveOnCurrentSubsidiaryAndLicenced: ' + bIALIsActiveOnCurrentSubsidiaryAndLicenced);

  _L.oRetObj =
  {
    bExcludeFromIALScripts_OnCreate: _P.bExcludeFromIALScripts_OnCreate,
    bExcludeFromIALScripts_OnOtherOperations: _P.bExcludeFromIALScripts_OnOtherOperations,
    bBigDataHandling_ForProtocolCalculation: (_L.oConfigRecs_Normalized.oRecIALBase['BigDataHandling_ForProtocolCalculation'] == clu.cnst.checkbox.checked),
    sEnt_FiscalCodeFieldId: _L.oConfigRecs_Normalized.oRecIALBase['Ent_FiscalCodeFieldId'],
    sTran_FiscalCodeFieldId: _L.oConfigRecs_Normalized.oRecIALBase['Tran_FiscalCodeFieldId'],
    bTran_VATFisCodeMandatory: (_L.oConfigRecs_Normalized.oRecIALBase['Tran_VATFisCodeMandatory'] == clu.cnst.checkbox.checked),
    bDeactiveOldNumbering: (_L.oConfigRecs_Normalized.oRecIALBase['deactiveOldNumbering'] == clu.cnst.checkbox.checked),
    bActiveIntraControlsOnTransactions: (_L.oConfigRecs_Normalized.oRecIALBase['activeIntraControlsOnTransactions'] == clu.cnst.checkbox.checked),
    nIdTran_DefaultTerm: clu.func.FW.number.safeParseFloat(_L.oConfigRecs_Normalized.oRecIALBase['Tran_DefaultTerm']),
    bTran_InvcCreditMemoSameProgressive: (_L.oConfigRecs_Normalized.oRecIALBase['Tran_InvcCreditMemoSameProgressive'] == clu.cnst.checkbox.checked),
    bUseNonDeductibleAlgorithms: (_L.oConfigRecs_Normalized.oRecIALBase['UseNonDeductibleAlgorithms'] == clu.cnst.checkbox.checked),
    sTranIDMask_Invoice: _L.oConfigRecs_Normalized.oRecIALBase['TranIDMask_Invoice'],
    nTranProgLen_Invoice: clu.func.FW.number.safeParseFloat(_L.oConfigRecs_Normalized.oRecIALBase['TranProgLen_Invoice']),
    sTranIDMask_CreditMemo: _L.oConfigRecs_Normalized.oRecIALBase['TranIDMask_CreditMemo'],
    nTranProgLen_CreditMemo: clu.func.FW.number.safeParseFloat(_L.oConfigRecs_Normalized.oRecIALBase['TranProgLen_CreditMemo']),
    sTranIDMask_eInvoice: _L.oConfigRecs_Normalized.oRecIALBase['TranIDMask_eInvoice'],
    nTranProgLen_eInvoice: clu.func.FW.number.safeParseFloat(_L.oConfigRecs_Normalized.oRecIALBase['TranProgLen_eInvoice']),
    sTranIDMask_eCreditMemo: _L.oConfigRecs_Normalized.oRecIALBase['TranIDMask_eCreditMemo'],
    nTranProgLen_eCreditMemo: clu.func.FW.number.safeParseFloat(_L.oConfigRecs_Normalized.oRecIALBase['TranProgLen_eCreditMemo']),
    sTranIDMask_vatMossInvoice: _L.oConfigRecs_Normalized.oRecIALBase['TranIDMask_vatMossInvoice'],
    nTranProgLen_vatMossInvoice: clu.func.FW.number.safeParseFloat(_L.oConfigRecs_Normalized.oRecIALBase['TranProgLen_vatMossInvoice']),
    sTranIDMask_vatMossCreditMemo: _L.oConfigRecs_Normalized.oRecIALBase['TranIDMask_vatMossCreditMemo'],
    nTranProgLen_vatMossCreditMemo: clu.func.FW.number.safeParseFloat(_L.oConfigRecs_Normalized.oRecIALBase['TranProgLen_vatMossCreditMemo']),
    sTranIDMask_vatMossCashSales: _L.oConfigRecs_Normalized.oRecIALBase['TranIDMask_vatMossCashSales'],
    nTranProgLen_vatMossCashSales: clu.func.FW.number.safeParseFloat(_L.oConfigRecs_Normalized.oRecIALBase['TranProgLen_vatMossCashSales']),
    sTranIDMask_vatMossCashRefund: _L.oConfigRecs_Normalized.oRecIALBase['TranIDMask_vatMossCashRefund'],
    nTranProgLen_vatMossCashRefund: clu.func.FW.number.safeParseFloat(_L.oConfigRecs_Normalized.oRecIALBase['TranProgLen_vatMossCashRefund ']),
    sTranIDMask_Bill: _L.oConfigRecs_Normalized.oRecIALBase['TranIDMask_Bill'],
    nTranProgLen_Bill: clu.func.FW.number.safeParseFloat(_L.oConfigRecs_Normalized.oRecIALBase['TranProgLen_Bill']),
    sTranIDMask_DDT: _L.oConfigRecs_Normalized.oRecIALBase['TranIDMask_DDT'],
    nTranProgLen_DDT: clu.func.FW.number.safeParseFloat(_L.oConfigRecs_Normalized.oRecIALBase['TranProgLen_DDT']),
    sTranIDMask_ECBill: _L.oConfigRecs_Normalized.oRecIALBase['TranIDMask_ECBill'],
    nTranProgLen_ECBill: clu.func.FW.number.safeParseFloat(_L.oConfigRecs_Normalized.oRecIALBase['TranProgLen_ECBill']),
    sTranIDMask_NonECBill: _L.oConfigRecs_Normalized.oRecIALBase['TranIDMask_NonECBill'],
    nTranProgLen_NonECBill: clu.func.FW.number.safeParseFloat(_L.oConfigRecs_Normalized.oRecIALBase['TranProgLen_NonECBill']),
    sEntity_VisibleFiscalCodeFieldID: _L.oConfigRecs_Normalized.oRecIALBase['Entity_VisibleFiscalCodeFieldID'],
    sEntity_VisibleGenderFieldID: _L.oConfigRecs_Normalized.oRecIALBase['Entity_VisibleGenderFieldID'],
    sEntity_VisibleDateOfBirthFieldID: _L.oConfigRecs_Normalized.oRecIALBase['Entity_VisibleDateOfBirthFieldID'],
    sEntity_VisiblePlaceOfBirthFieldID: _L.oConfigRecs_Normalized.oRecIALBase['Entity_VisiblePlaceOfBirthFieldID'],
    bDueDate_Estimate_EnableInstallments: (_L.oConfigRecs_Normalized.oRecIALBase['DueDate_Estimate_EnableInstallments'] == clu.cnst.checkbox.checked),
    bDueDate_Estimate_EnableStdDueDate: (_L.oConfigRecs_Normalized.oRecIALBase['DueDate_Estimate_EnableStdDueDate'] == clu.cnst.checkbox.checked),
    bDueDate_SalesOrder_EnableInstallments: (_L.oConfigRecs_Normalized.oRecIALBase['DueDate_SalesOrder_EnableInstallments'] == clu.cnst.checkbox.checked),
    bDueDate_SalesOrder_EnableStdDueDate: (_L.oConfigRecs_Normalized.oRecIALBase['DueDate_SalesOrder_EnableStdDueDate'] == clu.cnst.checkbox.checked),
    bDueDate_PurchaseOrder_EnableInstallments: (_L.oConfigRecs_Normalized.oRecIALBase['DueDate_PurchaseOrder_EnableInstallments'] == clu.cnst.checkbox.checked),
    bDueDate_PurchaseOrder_EnableStdDueDate: (_L.oConfigRecs_Normalized.oRecIALBase['DueDate_PurchaseOrder_EnableStdDueDate'] == clu.cnst.checkbox.checked),
    bUseOneWorld: (_L.oConfigRecs_Normalized.oRecIALBase['UseOneWorld'] == clu.cnst.checkbox.checked),
    naIdSubsidiaries: _L.oConfigRecs_Normalized.naIdSubsidiaries,
    bDisableTranid_NonIAL_Invoices: (_L.oConfigRecs_Normalized.oRecIALBase['DisableTranid_NonIAL_Invoices'] == clu.cnst.checkbox.checked),
    bDisableTranid_NonIAL_CreditMemos: (_L.oConfigRecs_Normalized.oRecIALBase['DisableTranid_NonIAL_CreditMemos'] == clu.cnst.checkbox.checked),
    bDisableTranid_NonIAL_ItemFulfillments: (_L.oConfigRecs_Normalized.oRecIALBase['DisableTranid_NonIAL_ItemFulfillments'] == clu.cnst.checkbox.checked),
    bDisableTranid_NonIAL_CashSales: (_L.oConfigRecs_Normalized.oRecIALBase['DisableTranid_NonIAL_CashSales'] == clu.cnst.checkbox.checked),
    bDisableTranid_NonIAL_CashRefund: (_L.oConfigRecs_Normalized.oRecIALBase['DisableTranid_NonIAL_CashRefund'] == clu.cnst.checkbox.checked),
    nIdRevCh_InvoiceCustomer: clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oRecIALBase['RevCh_InvoiceCustomer']),
    nIdRevCh_InvoiceItem: clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oRecIALBase['RevCh_InvoiceItem']),
    nIdRevCh_InvoiceLocation: clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oRecIALBase['RevCh_InvoiceLocation']),
    nIdRevCh_InvoiceDepartment: clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oRecIALBase['RevCh_InvoiceDepartment']),
    nIdRevCh_InvoiceClass: clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oRecIALBase['RevCh_InvoiceClass']),
    sRevCh_Invoice_TranIDMask_NazBill: _L.oConfigRecs_Normalized.oRecIALBase['RevCh_Invoice_TranIDMask_NazBill'],
    nRevCh_Invoice_TranProgLen_NazBill: clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oRecIALBase['RevCh_Invoice_TranProgLen_NazBill']),
    sRevCh_TranIDMask_NazBill: _L.oConfigRecs_Normalized.oRecIALBase['RevCh_TranIDMask_NazBill'],
    nRevCh_TranProgLen_NazBill: clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oRecIALBase['RevCh_TranProgLen_NazBill']),
    bRevCh_Invoice_UseForNonECBillSameNotationOfNazBill: (_L.oConfigRecs_Normalized.oRecIALBase['RevCh_Invoice_UseForNonECBillSameNotationOfNazBill'] == clu.cnst.checkbox.checked),
    bRevCh_Bill_UseForNazBillSameNotationOfBill: (_L.oConfigRecs_Normalized.oRecIALBase['RevCh_Bill_UseForNazBillSameNotationOfBill'] == clu.cnst.checkbox.checked),
    nIdRevCh_InterCompJEBalanceAccount: clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oRecIALBase['RevCh_InterCompJEBalanceAccount']),
    bRevCh_AutoCloseContraEntryVendorBill: (_L.oConfigRecs_Normalized.oRecIALBase['RevCh_AutoCloseContraEntryVendorBill'] == clu.cnst.checkbox.checked),
    bRevCh_AutoCloseContraEntryVendorCredit: (_L.oConfigRecs_Normalized.oRecIALBase['RevCh_AutoCloseContraEntryVendorCredit'] == clu.cnst.checkbox.checked),
    bVatStm_Monthly: (_L.oConfigRecs_Normalized.oRecIALBase['VatStm_Monthly'] == clu.cnst.checkbox.checked),
    bVatStm_notApplyInterests: (_L.oConfigRecs_Normalized.oRecIALBase['VatStm_notApplyInterests'] == clu.cnst.checkbox.checked),
    nIdVatStm_TemplateHtml: clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oRecIALBase['VatStm_TemplateHtml']),
    nIdVatStm_TemplateExcel: clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oRecIALBase['VatStm_TemplateExcel']),
    nIdVatStm_TemplatePdf: clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oRecIALBase['VatStm_TemplatePdf']),
    nVatStm_FolderId: clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oRecIALBase['VatStm_FolderId']),
    nVatStm_VatLiabilityAccount: clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oRecIALBase['VatStm_VatLiabilityAccount']),
    nVatStm_AdvanceVatAccount: clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oRecIALBase['VatStm_AdvanceVatAccount']),
    nVatStm_AnnualVatCreditAccount: clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oRecIALBase['VatStm_AnnualVatCreditAccount']),
    nVatStm_InterestVatSettlementQuarterlyAccount: clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oRecIALBase['VatStm_InterestVatSettlementQuarterlyAccount']),
    nVatStm_VatCredit: clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oRecIALBase['VatStm_VatCredit']),
    nVatStm_VatDebit: clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oRecIALBase['VatStm_VatDebit']),
    sVatStm_Search_AllTransactions_AccrualBasis: _L.oConfigRecs_Normalized.oRecIALBase['VatStm_Search_AllTransactions_AccrualBasis'],
    nVatReg_FolderId: clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oRecIALBase['VatReg_FolderId']),
    nVatReg_MaxNumPages: clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oRecIALBase['VatReg_MaxNumPages']),
    sVatReg_RootFolder_ClientApp: _L.oConfigRecs_Normalized.oRecIALBase['VatReg_RootFolder_ClientApp'],
    nVatRegisterNumberOfLinesPerPage: clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oRecIALBase['VatRegisterNumberOfLinesPerPage']),
    sVatReg_Search_AllTransactions: _L.oConfigRecs_Normalized.oRecIALBase['VatReg_Search_AllTransactions'],
    sVatReg_Search_RegisterStructure: _L.oConfigRecs_Normalized.oRecIALBase['VatReg_Search_RegisterStructure'],
    bVatReg_AllowFutureYear: (_L.oConfigRecs_Normalized.oRecIALBase['VatReg_AllowFutureYear'] == clu.cnst.checkbox.checked),
    bVatReg_AllowCurrentYear: (_L.oConfigRecs_Normalized.oRecIALBase['VatReg_AllowCurrentYear'] == clu.cnst.checkbox.checked),
    nVatReg_MaxNumLines: clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oRecIALBase['VatReg_MaxNumLines']),
    nVatReg_StartPagePurchases: clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oRecIALBase['VatReg_StartPagePurchases']),
    nVatReg_StartPageSales: clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oRecIALBase['VatReg_StartPageSales']),
    nVatReg_StartPageEInvoice: clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oRecIALBase['VatReg_StartPageEInvoice']),
    nVatReg_StartPageVatMoss: clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oRecIALBase['VatReg_StartPageVatMoss']),
    nVatReg_StartPageCashSales: clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oRecIALBase['VatReg_StartPageCashSales']),
    nGenLedg_FolderId:clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oRecIALBase['GenLedg_FolderId']),
    nGenLedg_MaxNumPages:clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oRecIALBase['GenLedg_MaxNumPages']),
    sGenLedg_RootFolder_ClientApp:_L.oConfigRecs_Normalized.oRecIALBase['GenLedg_RootFolder_ClientApp'],
    sGenLedg_NumberOfLinesPerPage:_L.oConfigRecs_Normalized.oRecIALBase['GenLedg_NumberOfLinesPerPage'],
    sGenLedg_Search_AllTransactions:_L.oConfigRecs_Normalized.oRecIALBase['GenLedg_Search_AllTransactions'],
    sGenLedg_Search_RegisterStructure:_L.oConfigRecs_Normalized.oRecIALBase['GenLedg_Search_RegisterStructure'],
    bGenLedg_AllowFutureYear: (_L.oConfigRecs_Normalized.oRecIALBase['GenLedg_AllowFutureYear'] == clu.cnst.checkbox.checked),
    bGenLedg_AllowCurrentYear: (_L.oConfigRecs_Normalized.oRecIALBase['GenLedg_AllowCurrentYear'] == clu.cnst.checkbox.checked),
    nGenLedg_MaxNumLines: clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oRecIALBase['GenLedg_MaxNumLines']),
    bGenLedg_IncrementNumerationPerTransaction: (_L.oConfigRecs_Normalized.oRecIALBase['GenLedg_IncrementNumerationPerTransaction'] == clu.cnst.checkbox.checked),
    bGenLedg_ExcludeZeroAmountTransactions: (_L.oConfigRecs_Normalized.oRecIALBase['GenLedg_ExcludeZeroAmountTransactions'] == clu.cnst.checkbox.checked),
    nGenLedg_StartFromPageNumber: clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oRecIALBase['GenLedg_StartFromPageNumber']),
    nGenLedg_StartNumerationFromLineNumber: clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oRecIALBase['GenLedg_StartNumerationFromLineNumber']),
    nGenLedg_StartTotalPageAmountFromAmount: clu.func.FW.number.safeParseFloat(_L.oConfigRecs_Normalized.oRecIALBase['GenLedg_StartTotalPageAmountFromAmount']),
    nBL_FolderId: clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oRecIALBase['BL_FolderId']),
    nBL_MaxNumRowFile: clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oRecIALBase['BL_MaxNumRowFile']),
    nBL_MaxFileSize: clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oRecIALBase['BL_MaxFileSize']),
    nIdCurrentSubsidiary: 0,
    bIALIsActiveOnCurrentSubsidiary: bIALIsActiveOnCurrentSubsidiaryAndLicenced
  };

  nlapiLogExecution('AUDIT', 'beforeLoad', 'bIALIsActiveOnCurrentSubsidiaryAndLicenced 2: ' + bIALIsActiveOnCurrentSubsidiaryAndLicenced);

  nlapiLogExecution('AUDIT', 'beforeLoad', '_L.oRetObj: ' + JSON.stringify(_L.oRetObj));

  _P.oCallback_VerboseDebug({sTitle: 'fwconfig.getIALConfiguration',
                             sMsg: '_L.oRetObj parziale = ' + clu.func.FW.debug.dumpProps({oObj: _L.oRetObj})});

  if (_L.oRetObj.bUseOneWorld)
  {

    nlapiLogExecution("DEBUG","SelfImpl_BeforeLoad",'UseOneWorld = true, cerco configurazione per subsidiary ID = ' + _P.nIdSubsidiary + ' (_P.nIdSubsidiary)');

    if (_P.nIdSubsidiary <= 0)
    {
      _P.oCallback_VerboseDebug({sTitle: 'fwconfig.getIALConfiguration',
                                 sMsg: '_P.nIdSubsidiary < 0, exiting...'});
      _L.oRetObj.nIdCurrentSubsidiary = _P.nIdSubsidiary;
      _L.oRetObj.bIALIsActiveOnCurrentSubsidiary = false;
      return _L.oRetObj;
    }

    if (clu.func.FW.array.indexOf(_L.oRetObj.naIdSubsidiaries, _P.nIdSubsidiary) < 0)
    {
      _P.oCallback_VerboseDebug({sTitle: 'fwconfig.getIALConfiguration',
                                 sMsg: '_P.nIdSubsidiary non trovato nella configurazione dello IAL, exiting...'});
      _L.oRetObj.nIdCurrentSubsidiary = _P.nIdSubsidiary;
      _L.oRetObj.bIALIsActiveOnCurrentSubsidiary = false;
      return _L.oRetObj;
    }

    _L.oRetObj.sTranIDMask_Invoice = _L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['TranIDMask_Invoice'];
    _L.oRetObj.nTranProgLen_Invoice = clu.func.FW.number.safeParseFloat(_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['TranProgLen_Invoice']);
    _L.oRetObj.sTranIDMask_CreditMemo = _L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['TranIDMask_CreditMemo'];
    _L.oRetObj.nTranProgLen_CreditMemo = clu.func.FW.number.safeParseFloat(_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['TranProgLen_CreditMemo']);
    _L.oRetObj.sTranIDMask_eInvoice = _L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['TranIDMask_eInvoice'];
    _L.oRetObj.nTranProgLen_eInvoice = clu.func.FW.number.safeParseFloat(_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['TranProgLen_eInvoice']);
    _L.oRetObj.sTranIDMask_eCreditMemo = _L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['TranIDMask_eCreditMemo'];
    _L.oRetObj.nTranProgLen_eCreditMemo = clu.func.FW.number.safeParseFloat(_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['TranProgLen_eCreditMemo']);
    _L.oRetObj.sTranIDMask_vatMossInvoice = _L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['TranIDMask_vatMossInvoice'];
    _L.oRetObj.nTranProgLen_vatMossInvoice = clu.func.FW.number.safeParseFloat(_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['TranProgLen_vatMossInvoice']);
    _L.oRetObj.sTranIDMask_vatMossCreditMemo = _L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['TranIDMask_vatMossCreditMemo'];
    _L.oRetObj.nTranProgLen_vatMossCreditMemo = clu.func.FW.number.safeParseFloat(_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['TranProgLen_vatMossCreditMemo']);
    _L.oRetObj.sTranIDMask_vatMossCashSales = _L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['TranIDMask_vatMossCashSales'];
    _L.oRetObj.nTranProgLen_vatMossCashSales = clu.func.FW.number.safeParseFloat(_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['TranProgLen_vatMossCashSales']);
    _L.oRetObj.sTranIDMask_vatMossCashRefund = _L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['TranIDMask_vatMossCashRefund'];
    _L.oRetObj.nTranProgLen_vatMossCashRefund = clu.func.FW.number.safeParseFloat(_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['TranProgLen_vatMossCashRefund']);
    _L.oRetObj.sTranIDMask_Bill = _L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['TranIDMask_Bill'];
    _L.oRetObj.nTranProgLen_Bill = clu.func.FW.number.safeParseFloat(_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['TranProgLen_Bill']);
    _L.oRetObj.sTranIDMask_DDT = _L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['TranIDMask_DDT'];
    _L.oRetObj.nTranProgLen_DDT = clu.func.FW.number.safeParseFloat(_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['TranProgLen_DDT']);
    _L.oRetObj.sTranIDMask_ECBill = _L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['TranIDMask_ECBill'];
    _L.oRetObj.nTranProgLen_ECBill = clu.func.FW.number.safeParseFloat(_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['TranProgLen_ECBill']);
    _L.oRetObj.sTranIDMask_NonECBill = _L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['TranIDMask_NonECBill'];
    _L.oRetObj.nTranProgLen_NonECBill = clu.func.FW.number.safeParseFloat(_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['TranProgLen_NonECBill']);
    _L.oRetObj.nIdRevCh_InvoiceCustomer = clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['RevCh_InvoiceCustomer']);
    _L.oRetObj.nIdRevCh_InvoiceItem = clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['RevCh_InvoiceItem']);
    _L.oRetObj.nIdRevCh_InvoiceLocation = clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['RevCh_InvoiceLocation']);
    _L.oRetObj.nIdRevCh_InvoiceDepartment = clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['RevCh_InvoiceDepartment']);
    _L.oRetObj.nIdRevCh_InvoiceClass = clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['RevCh_InvoiceClass']);
    _L.oRetObj.sRevCh_Invoice_TranIDMask_NazBill = _L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['RevCh_Invoice_TranIDMask_NazBill'];
    _L.oRetObj.nRevCh_Invoice_TranProgLen_NazBill = clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['RevCh_Invoice_TranProgLen_NazBill']);
    _L.oRetObj.sRevCh_TranIDMask_NazBill = _L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['RevCh_TranIDMask_NazBill'];
    _L.oRetObj.nRevCh_TranProgLen_NazBill = clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['RevCh_TranProgLen_NazBill']);
    _L.oRetObj.bRevCh_Bill_UseForNazBillSameNotationOfBill = (_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['RevCh_Bill_UseForNazBillSameNotationOfBill'] == clu.cnst.checkbox.checked);
    _L.oRetObj.bRevCh_Invoice_UseForNonECBillSameNotationOfNazBill = (_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['RevCh_Invoice_UseForNonECBillSameNotationOfNazBill'] == clu.cnst.checkbox.checked);
    _L.oRetObj.nIdRevCh_InterCompJEBalanceAccount = clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['RevCh_InterCompJEBalanceAccount']);
    _L.oRetObj.bRevCh_AutoCloseContraEntryVendorBill = (_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['RevCh_AutoCloseContraEntryVendorBill'] == clu.cnst.checkbox.checked);
    _L.oRetObj.bRevCh_AutoCloseContraEntryVendorCredit = (_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['RevCh_AutoCloseContraEntryVendorCredit'] == clu.cnst.checkbox.checked);
    _L.oRetObj.bVatStm_Monthly = (_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['VatStm_Monthly'] == clu.cnst.checkbox.checked);
    _L.oRetObj.bVatStm_notApplyInterests = (_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['VatStm_notApplyInterests'] == clu.cnst.checkbox.checked);
    _L.oRetObj.nIdVatStm_TemplateHtml = clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['VatStm_TemplateHtml']);
    _L.oRetObj.nIdVatStm_TemplateExcel = clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['VatStm_TemplateExcel']);
    _L.oRetObj.nIdVatStm_TemplatePdf = clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['VatStm_TemplatePdf']);
    _L.oRetObj.nVatStm_FolderId = clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['VatStm_FolderId']);
    _L.oRetObj.nVatStm_VatLiabilityAccount = clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['VatStm_VatLiabilityAccount']);
    _L.oRetObj.nVatStm_AdvanceVatAccount = clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['VatStm_AdvanceVatAccount']);
    _L.oRetObj.nVatStm_AnnualVatCreditAccount = clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['VatStm_AnnualVatCreditAccount']);
    _L.oRetObj.nVatStm_InterestVatSettlementQuarterlyAccount = clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['VatStm_InterestVatSettlementQuarterlyAccount']);
    _L.oRetObj.nVatStm_VatCredit = clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['VatStm_VatCredit']);
    _L.oRetObj.nVatStm_VatDebit = clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['VatStm_VatDebit']);
    _L.oRetObj.nVatReg_FolderId = clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['VatReg_FolderId']);
    _L.oRetObj.nVatReg_StartPagePurchases = clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['VatReg_StartPagePurchases']);
    _L.oRetObj.nVatReg_StartPageSales = clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['VatReg_StartPageSales']);
    _L.oRetObj.nVatReg_StartPageEInvoice = clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['VatReg_StartPageEInvoice']);
    _L.oRetObj.nVatReg_StartPageVatMoss = clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['VatReg_StartPageVatMoss']);
    _L.oRetObj.nVatReg_StartPageCashSales = clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['VatReg_StartPageCashSales']);
    _L.oRetObj.nGenLedg_FolderId = clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['GenLedg_FolderId']);
    _L.oRetObj.nGenLedg_StartFromPageNumber = clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['GenLedg_StartFromPageNumber']);
    _L.oRetObj.nGenLedg_StartNumerationFromLineNumber = clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['GenLedg_StartNumerationFromLineNumber']);
    _L.oRetObj.nGenLedg_StartTotalPageAmountFromAmount = clu.func.FW.number.safeParseFloat(_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['GenLedg_StartTotalPageAmountFromAmount']);
    _L.oRetObj.nBL_FolderId = clu.func.FW.number.safeParseInt(_L.oConfigRecs_Normalized.oMapRecIALSubsidiaries[_P.nIdSubsidiary]['BL_FolderId']);
    _L.oRetObj.nIdCurrentSubsidiary = _P.nIdSubsidiary;

    _P.oCallback_VerboseDebug({sTitle: 'fwconfig.getIALConfiguration',
                               sMsg: '_L.oRetObj finale (dopo modifiche OW) = ' + clu.func.FW.debug.dumpProps({oObj: _L.oRetObj})});
  }

  _P.oCallback_VerboseDebug({sTitle: 'fwconfig.getIALConfiguration',
                             sMsg: 'end'});

  return _L.oRetObj;
}

// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

//NON UTILIZZATO (SOLO DA SCRIPT POST INSTALL CHE AL MOMENTO NON E' IN BUNDLE)
// ----------------------------------------------------
// genera la struttura dei campi di configurazione per il
// record "IAL Base" sulla FW_Config
// ----------------------------------------------------
clu.func.IL.fwconfig.getConfigRec_IAL_Base = function(_P) {

  var ConfigRec_IAL_Base = new Array
  (
      //===============================================================
      {
        id: 'fldgrp_informazioni_transaction',
        type: '_tab',
        label: 'Gestione transazioni'
      },
      //===============================================================
      {
        id: 'LicenceRequireConfig',
        type: 'text',
        label: 'Licencing',
        defaultValue: '{"CLU_LicenseClient":{"licFileName":"IALLic.json","localLicDurationInMilliseconds":"14400000","baseUrl":"https://forms.eu2.netsuite.com/app/site/hosting/scriptlet.nl?script=1274&deploy=1&compid=3294777&h=fdcafca2365587cf7d1b"}}',
        container: 'fldgrp_informazioni_transaction',
        displayType: 'hidden',
        onlyForAdmin : true
      },
      //===============================================================
      {
        id: 'BigDataHandling_ForProtocolCalculation',
        type: 'checkbox',
        label: 'Utilizza algoritmi "Big Data" per controlli di sequenzialita\' e calcolo numeri di protocollo',
        defaultValue: 'F',
        container: 'fldgrp_informazioni_transaction',
        displayType: 'hidden',
        onlyForAdmin : true
      },
      //===============================================================
      {
        id: 'Ent_FiscalCodeFieldId',
        type: 'text',
        label: 'ID campo utilizzato per reperire il codice fiscale dalle entita\', durante le verifiche sulle transazioni',
        defaultValue: 'custentity_clu_il1',
        container: 'fldgrp_informazioni_transaction',
        mandatory: true,
        displayType: 'hidden',
        onlyForAdmin : true
      },
      //===============================================================
      {
        id: 'Tran_FiscalCodeFieldId',
        type: 'text',
        label: 'ID campo utilizzato per gestire il codice fiscale sulle transazioni',
        defaultValue: 'custbody_clu_il1',
        container: 'fldgrp_informazioni_transaction',
        mandatory: true,
        displayType: 'hidden',
        onlyForAdmin : true
      },
      //===============================================================
      {
        id: 'Tran_VATFisCodeMandatory',
        type: 'checkbox',
        label: 'Il C.F. e la P.IVA sono obbligatori sulle entita\', per poter emettere una transazione collegata',
        defaultValue: 'T',
        container: 'fldgrp_informazioni_transaction'
      },
      //===============================================================
      {
        id: 'Tran_DefaultTerm',
        type: 'select',
        label: 'Termine di pagamento di default sulle transazioni',
        defaultValue: '',
        container: 'fldgrp_informazioni_transaction',
        recType: 'term'
      },
      //===============================================================
      {
        id: 'Tran_InvcCreditMemoSameProgressive',
        type: 'checkbox',
        label: 'Fatture di vendita e note di credito utilizzano lo stesso protocollo',
        defaultValue: 'F',
        container: 'fldgrp_informazioni_transaction'
      },
      //===============================================================
      {
        id: 'UseNonDeductibleAlgorithms',
        type: 'checkbox',
        label: 'Utilizza gli algoritmi per la gestione dell\'IVA indeducibile',
        defaultValue: 'F',
        container: 'fldgrp_informazioni_transaction',
        displayType: 'hidden',
        onlyForAdmin : true
      },
      //===============================================================
      {
        id: 'fldgrp_informazioni_entity',
        type: '_tab',
        label: 'Parametri per la gestione delle entita\''
      },
      //===============================================================
      {
        id: 'Entity_VisibleFiscalCodeFieldID',
        type: 'text',
        label: 'ID campo visualizzato per la gestione del codice fiscale',
        defaultValue: 'custentity_clu_il1',
        container: 'fldgrp_informazioni_entity',
        mandatory: true,
        displayType: 'hidden',
        onlyForAdmin : true
      },
      //===============================================================
      {
        id: 'Entity_VisibleGenderFieldID',
        type: 'text',
        label: 'ID campo visualizzato per la gestione del sesso',
        defaultValue: 'custentity_clu_il4',
        container: 'fldgrp_informazioni_entity',
        mandatory: true,
        displayType: 'hidden',
        onlyForAdmin : true
      },
      //===============================================================
      {
        id: 'Entity_VisibleDateOfBirthFieldID',
        type: 'text',
        label: 'ID campo visualizzato per la gestione della data di nascita',
        defaultValue: 'custentity_clu_il5',
        container: 'fldgrp_informazioni_entity',
        mandatory: true,
        displayType: 'hidden',
        onlyForAdmin : true
      },
      //===============================================================
      {
        id: 'Entity_VisiblePlaceOfBirthFieldID',
        type: 'text',
        label: 'ID campo visualizzato per la gestione del luogo di nascita',
        defaultValue: 'custentity_clu_il6',
        container: 'fldgrp_informazioni_entity',
        mandatory: true,
        displayType: 'hidden',
        onlyForAdmin : true
      },
      //===============================================================
      {
        id: 'fldgrp_installments',
        type: '_tab',
        label: 'Scadenziario Pagamenti'
      },
      //===============================================================
      {
        id: 'DueDate_Estimate_EnableInstallments',
        type: 'checkbox',
        label: 'Abilita la gestione delle scadenze pagamenti sulle Estimate',
        defaultValue: 'T',
        container: 'fldgrp_installments'
      },
      //===============================================================
      {
        id: 'DueDate_Estimate_EnableStdDueDate',
        type: 'checkbox',
        label: 'Sulle Estimate, allinea del campo standard "Due Date" alla prima delle scadenze',
        defaultValue: 'F',
        container: 'fldgrp_installments'
      },
      //===============================================================
      {
        id: 'DueDate_SalesOrder_EnableInstallments',
        type: 'checkbox',
        label: 'Abilita la gestione delle scadenze pagamenti sui Sales Order',
        defaultValue: 'F',
        container: 'fldgrp_installments'
      },
      //===============================================================
      {
        id: 'DueDate_SalesOrder_EnableStdDueDate',
        type: 'checkbox',
        label: 'Sui Sales Order, allinea del campo standard "Due Date" alla prima delle scadenze',
        defaultValue: 'F',
        container: 'fldgrp_installments'
      },
      //===============================================================
      {
        id: 'DueDate_PurchaseOrder_EnableInstallments',
        type: 'checkbox',
        label: 'Abilita la gestione delle scadenze pagamenti sui Purchase Order',
        defaultValue: 'F',
        container: 'fldgrp_installments'
      },
      //===============================================================
      {
        id: 'DueDate_PurchaseOrder_EnableStdDueDate',
        type: 'checkbox',
        label: 'Sui Purchase Order, allinea del campo standard "Due Date" alla prima delle scadenze',
        defaultValue: 'F',
        container: 'fldgrp_installments'
      },
      //===============================================================
      {
        id: 'fldgrp_informazioni_no_one_world',
        type: '_tab',
        label: 'Numerazione'
      },
      //===============================================================
      {
        id: 'TranIDMask_Invoice',
        type: 'text',
        label: 'Maschera per il numero di protocollo per le fatture di vendita',
        defaultValue: '$Y$/$N$',
        container: 'fldgrp_informazioni_no_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranProgLen_Invoice',
        type: 'integer',
        label: 'Lunghezza del progressivo nel numero di protocollo delle fatture di vendita',
        defaultValue: 4,
        container: 'fldgrp_informazioni_no_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranIDMask_CreditMemo',
        type: 'text',
        label: 'Maschera per il numero di protocollo per le note di credito di vendita',
        defaultValue: '$Y$/$N$',
        container: 'fldgrp_informazioni_no_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranProgLen_CreditMemo',
        type: 'integer',
        label: 'Lunghezza del progressivo nel numero di protocollo delle note di credito di vendita',
        defaultValue: 4,
        container: 'fldgrp_informazioni_no_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranIDMask_eInvoice',
        type: 'text',
        label: 'Maschera per il numero di protocollo per le fatture di vendita elettroniche',
        defaultValue: '$Y$/$N$/E',
        container: 'fldgrp_informazioni_no_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranProgLen_eInvoice',
        type: 'integer',
        label: 'Lunghezza del progressivo nel numero di protocollo delle fatture di vendita elettroniche',
        defaultValue: 4,
        container: 'fldgrp_informazioni_no_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranIDMask_eCreditMemo',
        type: 'text',
        label: 'Maschera per il numero di protocollo per le note di credito di vendita elettroniche',
        defaultValue: '$Y$/$N$/E',
        container: 'fldgrp_informazioni_no_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranProgLen_eCreditMemo',
        type: 'integer',
        label: 'Lunghezza del progressivo nel numero di protocollo delle note di credito di vendita elettroniche',
        defaultValue: 4,
        container: 'fldgrp_informazioni_no_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranIDMask_vatMossInvoice',
        type: 'text',
        label: 'Maschera per il numero di protocollo per le fatture vat moss',
        defaultValue: '$Y$/$N$/MOSS',
        container: 'fldgrp_informazioni_no_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranProgLen_vatMossInvoice',
        type: 'integer',
        label: 'Lunghezza del progressivo nel numero di protocollo delle fatture vat moss',
        defaultValue: 4,
        container: 'fldgrp_informazioni_no_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranIDMask_vatMossCreditMemo',
        type: 'text',
        label: 'Maschera per il numero di protocollo per le note di credito vat moss',
        defaultValue: '$Y$/$N$/MOSS',
        container: 'fldgrp_informazioni_no_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranProgLen_vatMossCreditMemo',
        type: 'integer',
        label: 'Lunghezza del progressivo nel numero di protocollo delle note di credito vat moss',
        defaultValue: 4,
        container: 'fldgrp_informazioni_no_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranIDMask_vatMossCashSales',
        type: 'text',
        label: 'Maschera per il numero di protocollo per le cash sales vat moss',
        defaultValue: '$Y$/$N$/MOSS',
        container: 'fldgrp_informazioni_no_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranProgLen_vatMossCashSales',
        type: 'integer',
        label: 'Lunghezza del progressivo nel numero di protocollo delle cash sales vat moss',
        defaultValue: 4,
        container: 'fldgrp_informazioni_no_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranIDMask_vatMossCashRefund',
        type: 'text',
        label: 'Maschera per il numero di protocollo per le cash refund vat moss',
        defaultValue: '$Y$/$N$/MOSS',
        container: 'fldgrp_informazioni_no_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranProgLen_vatMossCashRefund',
        type: 'integer',
        label: 'Lunghezza del progressivo nel numero di protocollo delle cash refund vat moss',
        defaultValue: 4,
        container: 'fldgrp_informazioni_no_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranIDMask_Bill',
        type: 'text',
        label: 'Maschera per il numero di protocollo per le fatture / note di credito di acquisto nazionali',
        defaultValue: '$Y$/$N$',
        container: 'fldgrp_informazioni_no_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranProgLen_Bill',
        type: 'integer',
        label: 'Lunghezza del progressivo nel numero di protocollo delle fatture / note di credito di acquisto nazionali',
        defaultValue: 4,
        container: 'fldgrp_informazioni_no_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranIDMask_DDT',
        type: 'text',
        label: 'Maschera per il numero di protocollo per i DDT',
        defaultValue: '$Y$/$N$',
        container: 'fldgrp_informazioni_no_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranProgLen_DDT',
        type: 'integer',
        label: 'Lunghezza del progressivo nel numero di protocollo dei DDT',
        defaultValue: 4,
        container: 'fldgrp_informazioni_no_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranIDMask_ECBill',
        type: 'text',
        label: 'Maschera per il numero di protocollo per le fatture / note di credito di acquisto UE',
        defaultValue: '$Y$/$N$/UE',
        container: 'fldgrp_informazioni_no_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranProgLen_ECBill',
        type: 'integer',
        label: 'Lunghezza del progressivo nel numero di protocollo delle fatture / note di credito di acquisto UE',
        defaultValue: 4,
        container: 'fldgrp_informazioni_no_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranIDMask_NonECBill',
        type: 'text',
        label: 'Maschera per il numero di protocollo per le fatture / note di credito di acquisto Extra-UE',
        defaultValue: '$Y$/$N$/AU',
        container: 'fldgrp_informazioni_no_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranProgLen_NonECBill',
        type: 'integer',
        label: 'Lunghezza del progressivo nel numero di protocollo delle fatture / note di credito di acquisto Extra-UE',
        defaultValue: 4,
        container: 'fldgrp_informazioni_no_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'fldgrp_informazioni_one_world',
        type: '_tab',
        label: 'Subsidiaries non IAL'
      },
      //===============================================================
      {
        id: 'UseOneWorld',
        type: 'checkbox',
        label: 'Utilizza modulo OneWorld (sovrascrive parametri non OneWorld)',
        defaultValue: 'F',
        container: 'fldgrp_informazioni_one_world',
        displayType: 'hidden',
        onlyForAdmin : true
      },
      //===============================================================
      {
        id: 'SubsidiariesConfigList',
        type: 'multiselect',
        label: 'Elenco record di configurazione Subsidiary (solo se "Utilizza Subsidiary" e\' selezionato)',
        defaultValue: '',
        container: 'fldgrp_informazioni_one_world',
        recType: 'customrecord_clu_fw6',
        displayType: 'hidden',
        onlyForAdmin : true
      },
      //===============================================================
      {
        id: 'DisableTranid_NonIAL_Invoices',
        type: 'checkbox',
        label: 'Per le Invoice, disabilita il campo "Number" sulle subsidiary non IAL',
        defaultValue: 'F',
        container: 'fldgrp_informazioni_one_world'
      },
      //===============================================================
      {
        id: 'DisableTranid_NonIAL_CreditMemos',
        type: 'checkbox',
        label: 'Per le Credit Memo, disabilita il campo "Number" sulle subsidiary non IAL',
        defaultValue: 'F',
        container: 'fldgrp_informazioni_one_world'
      },
      //===============================================================
      {
        id: 'DisableTranid_NonIAL_ItemFulfillments',
        type: 'checkbox',
        label: 'Per gli Item Fulfillment, disabilita il campo "Number" sulle subsidiary non IAL',
        defaultValue: 'F',
        container: 'fldgrp_informazioni_one_world'
      },
      //===============================================================
      {
        id: 'DisableTranid_NonIAL_CashSales',
        type: 'checkbox',
        label: 'Per le Cash Sales, disabilita il campo "Number" sulle subsidiary non IAL',
        defaultValue: 'F',
        container: 'fldgrp_informazioni_one_world'
      },
      //===============================================================
      {
        id: 'DisableTranid_NonIAL_CashRefund',
        type: 'checkbox',
        label: 'Per le Cash Refund, disabilita il campo "Number" sulle subsidiary non IAL',
        defaultValue: 'F',
        container: 'fldgrp_informazioni_one_world'
      },
      //===============================================================
      {
        id: 'fldgrp_informazioni_reverse_charge',
        type: '_tab',
        label: 'Reverse Charge'
      },
      //===============================================================
      {
        id: 'RevCh_InvoiceCustomer',
        type: 'select',
        label: 'Cliente fatture di vendita',
        defaultValue: '',
        container: 'fldgrp_informazioni_reverse_charge',
        mandatory: true,
        recType: 'customer'
      },
      //===============================================================
      {
        id: 'RevCh_InvoiceItem',
        type: 'select',
        label: 'Articolo fatture di vendita',
        defaultValue: '',
        container: 'fldgrp_informazioni_reverse_charge',
        mandatory: true,
        recType: 'noninventoryitem'
      },
      //===============================================================
      {
        id: 'RevCh_InvoiceLocation',
        type: 'select',
        label: 'Location fatture di vendita',
        defaultValue: '',
        container: 'fldgrp_informazioni_reverse_charge',
        recType: 'location'
      },
      //===============================================================
      {
        id: 'RevCh_InvoiceDepartment',
        type: 'select',
        label: 'Department fatture di vendita',
        defaultValue: '',
        container: 'fldgrp_informazioni_reverse_charge',
        recType: 'department'
      },
      //===============================================================
      {
        id: 'RevCh_InvoiceClass',
        type: 'select',
        label: 'Class fatture di vendita',
        defaultValue: '',
        container: 'fldgrp_informazioni_reverse_charge',
        recType: 'classification'
      },
      //===============================================================
      {
        id: 'RevCh_Invoice_TranIDMask_NazBill',
        type: 'text',
        label: 'Maschera per il numero di protocollo delle fatture di vendita per acquisti nazionali',
        defaultValue: '$Y$/$N$/AUTO_REVCH',
        container: 'fldgrp_informazioni_reverse_charge',
        mandatory: true
      },
      //===============================================================
      {
        id: 'RevCh_Invoice_TranProgLen_NazBill',
        type: 'integer',
        label: 'Lunghezza del progressivo nel numero di protocollo delle fatture di vendita per acquisti nazionali',
        defaultValue: 4,
        container: 'fldgrp_informazioni_reverse_charge',
        mandatory: true
      },
      //===============================================================
      {
        id: 'RevCh_Invoice_UseForNonECBillSameNotationOfNazBill',
        type: 'checkbox',
        label: 'Usa configurazione delle fatture di vendita per acquisti nazionali anche per acquisti Extra UE',
        defaultValue: 'F',
        container: 'fldgrp_informazioni_reverse_charge'
      },
      //===============================================================
      {
        id: 'RevCh_InterCompJEBalanceAccount',
        type: 'select',
        label: 'Conto di compensazione journal entry intercompany',
        defaultValue: '',
        container: 'fldgrp_informazioni_reverse_charge',
        recType: 'account'
      },
      //===============================================================
      {
        id: 'RevCh_AutoCloseContraEntryVendorBill',
        type: 'checkbox',
        label: 'Chiusura automatica partite vendor bill con la journal entry di giroconto',
        defaultValue: 'T',
        container: 'fldgrp_informazioni_reverse_charge'
      },
      //===============================================================
      {
        id: 'RevCh_AutoCloseContraEntryVendorCredit',
        type: 'checkbox',
        label: 'Chiusura automatica partite vendor credit con la journal entry di giroconto',
        defaultValue: 'T',
        container: 'fldgrp_informazioni_reverse_charge'
      },
      //===============================================================
      {
        id: 'fldgrp_vat_settlement',
        type: '_tab',
        label: 'Liquidazione Iva'
      },
      //===============================================================
      {
        id: 'VatStm_Monthly',
        type: 'checkbox',
        label: 'Liquidazione iva mensile (unchecked = trimestrale)',
        defaultValue: 'F',
        container: 'fldgrp_vat_settlement'
      },
      //===============================================================
      {
        id: 'VatStm_TemplateHtml',
        type: 'select',
        label: 'Template liquidazione iva Html',
        defaultValue: '',
        container: 'fldgrp_vat_settlement',
        mandatory: true,
        recType: 'customrecord_clu_fw7',
        displayType: 'hidden',
        onlyForAdmin : true
      },
      //===============================================================
      {
        id: 'VatStm_TemplateExcel',
        type: 'select',
        label: 'Template liquidazione iva Excel',
        defaultValue: '',
        container: 'fldgrp_vat_settlement',
        mandatory: true,
        recType: 'customrecord_clu_fw7',
        displayType: 'hidden',
        onlyForAdmin : true
      },
      //===============================================================
      {
        id: 'VatStm_TemplatePdf',
        type: 'select',
        label: 'Template liquidazione iva Pdf',
        defaultValue: '',
        container: 'fldgrp_vat_settlement',
        mandatory: true,
        recType: 'customrecord_clu_fw7',
        displayType: 'hidden',
        onlyForAdmin : true
      },
      //===============================================================
      {
        id: 'VatStm_FolderId',
        type: 'integer',
        label: 'Cartella in cui salvare i file excel e pdf generati',
        defaultValue: '',
        container: 'fldgrp_vat_settlement',
        mandatory: true,
        displayType: 'normal',
        onlyForAdmin : true
      },
      //===============================================================
      {
        id: 'VatStm_VatLiabilityAccount',
        type: 'select',
        label: 'Conto "Erario conto iva"',
        defaultValue: '',
        container: 'fldgrp_vat_settlement',
        mandatory: true,
        recType: 'account'
      },
      //===============================================================
      {
        id: 'VatStm_AdvanceVatAccount',
        type: 'select',
        label: 'Conto "Acconto iva"',
        defaultValue: '',
        container: 'fldgrp_vat_settlement',
        mandatory: true,
        recType: 'account'
      },
      //===============================================================
      {
        id: 'VatStm_AnnualVatCreditAccount',
        type: 'select',
        label: 'Conto "Credito iva annuale"',
        defaultValue: '',
        container: 'fldgrp_vat_settlement',
        mandatory: true,
        recType: 'account'
      },
      //===============================================================
      {
        id: 'VatStm_InterestVatSettlementQuarterlyAccount',
        type: 'select',
        label: 'Conto "Interessi iva trimestrale"',
        defaultValue: '',
        container: 'fldgrp_vat_settlement',
        mandatory: true,
        recType: 'account'
      },
      //===============================================================
      {
        id: 'VatStm_VatCredit',
        type: 'select',
        label: 'Conto "Iva a credito"',
        defaultValue: '',
        container: 'fldgrp_vat_settlement',
        mandatory: true,
        recType: 'account'
      },
      //===============================================================
      {
        id: 'VatStm_VatDebit',
        type: 'select',
        label: 'Conto "Iva a debito"',
        defaultValue: '',
        container: 'fldgrp_vat_settlement',
        mandatory: true,
        recType: 'account'
      },
      //===============================================================
      {
        id: 'VatStm_Search_AllTransactions_AccrualBasis',
        type: 'text',
        label: 'Ricerca per l\'estrazione delle transazioni (per competenza)',
        defaultValue: '',
        container: 'fldgrp_vat_settlement',
        mandatory: false,
        displayType: 'hidden',
        onlyForAdmin : true
      },
      //===============================================================
      {
        id: 'fldgrp_informazioni_registri',
        type: '_tab',
        label: 'Libri obbligatori'
      },
      //===============================================================
      {
        id: 'fldgrp_informazioni_vat_register',
        type: '_fieldgroup',
        label: 'Parametri Registro IVA',
        container: 'fldgrp_informazioni_registri'
      },
      //===============================================================
      {
        id: 'VatReg_FolderId',
        type: 'integer',
        label: 'Cartella in cui salvare i registri iva generati (pdf)',
        defaultValue: '',
        container: 'fldgrp_informazioni_vat_register',
        mandatory: true
      },
      //===============================================================
      {
        id: 'VatReg_MaxNumPages',
        type: 'integer',
        label: 'Nunero massimo di pagine per file pdf',
        defaultValue: 300,
        container: 'fldgrp_informazioni_vat_register',
        mandatory: true,
        displayType: 'hidden',
        onlyForAdmin : true
      },
      //===============================================================
      {
        id: 'VatReg_RootFolder_ClientApp',
        type: 'text',
        label: 'Root folder per client app',
        defaultValue: 'IAL - Documents/Report Browser/',
        container: 'fldgrp_informazioni_vat_register',
        mandatory: true,
        displayType: 'hidden',
        onlyForAdmin : true
      },
      //===============================================================
      {
        id: 'VatRegisterNumberOfLinesPerPage',
        type: 'integer',
        label: 'Numero massimo di linee in ogni pagina',
        defaultValue: 68,
        container: 'fldgrp_informazioni_vat_register',
        mandatory: true,
        displayType: 'hidden',
        onlyForAdmin : true
      },
      //===============================================================
      {
        id: 'VatReg_Search_AllTransactions',
        type: 'text',
        label: 'Ricerca per l\'estrazione delle transazioni',
        defaultValue: '',
        container: 'fldgrp_informazioni_vat_register',
        mandatory: false,
        displayType: 'hidden',
        onlyForAdmin : true
      },
      //===============================================================
      {
        id: 'VatReg_Search_RegisterStructure',
        type: 'text',
        label: 'Ricerca per l\'estrazione della struttura del registro',
        defaultValue: '',
        container: 'fldgrp_informazioni_vat_register',
        mandatory: false,
        displayType: 'hidden',
        onlyForAdmin : true
      },
      //===============================================================
      {
        id: 'VatReg_AllowFutureYear',
        type: 'checkbox',
        label: 'Abilita stampa anni futuri',
        defaultValue: 'F',
        container: 'fldgrp_informazioni_vat_register'
      },
      //===============================================================
      {
        id: 'VatReg_AllowCurrentYear',
        type: 'checkbox',
        label: 'Abilita stampa anno corrente',
        defaultValue: 'F',
        container: 'fldgrp_informazioni_vat_register'
      },
      //===============================================================
      {
        id: 'VatReg_MaxNumLines',
        type: 'integer',
        label: 'Numero massimo di line caricabile in modo sincrono',
        defaultValue: 500,
        container: 'fldgrp_informazioni_vat_register',
        displayType: 'hidden',
        onlyForAdmin : true
      },
      //===============================================================
      {
        id: 'fldgrp_informazioni_general_ledger',
        type: '_fieldgroup',
        label: 'Parametri Libro Giornale',
        container: 'fldgrp_informazioni_registri'
      },
      //===============================================================
      {
        id: 'GenLedg_FolderId',
        type: 'integer',
        label: 'Cartella in cui salvare i general ledger generati (pdf)',
        defaultValue: '',
        container: 'fldgrp_informazioni_general_ledger',
        mandatory: true,
        displayType: 'normal',
        onlyForAdmin : true
      },
      //===============================================================
      {
        id: 'GenLedg_MaxNumPages',
        type: 'integer',
        label: 'Nunero massimo di pagine per file pdf',
        defaultValue: 300,
        container: 'fldgrp_informazioni_general_ledger',
        mandatory: true,
        displayType: 'hidden',
        onlyForAdmin : true
      },
      //===============================================================
      {
        id: 'GenLedg_RootFolder_ClientApp',
        type: 'text',
        label: 'Root folder per client app',
        defaultValue: 'IAL - Documents/Report Browser/',
        container: 'fldgrp_informazioni_general_ledger',
        mandatory: true,
        displayType: 'hidden',
        onlyForAdmin : true
      },
      //===============================================================
      {
        id: 'GenLedg_NumberOfLinesPerPage',
        type: 'integer',
        label: 'Numero massimo di linee in ogni pagina',
        defaultValue: 68,
        container: 'fldgrp_informazioni_general_ledger',
        mandatory: true,
        displayType: 'hidden',
        onlyForAdmin : true
      },
      //===============================================================
      {
        id: 'GenLedg_Search_AllTransactions',
        type: 'text',
        label: 'Ricerca per l\'estrazione delle transazioni',
        defaultValue: '',
        container: 'fldgrp_informazioni_general_ledger',
        mandatory: false,
        displayType: 'hidden',
        onlyForAdmin : true
      },//===============================================================
      {
        id: 'GenLedg_Search_RegisterStructure',
        type: 'text',
        label: 'Ricerca per l\'estrazione della struttura del registro',
        defaultValue: '',
        container: 'fldgrp_informazioni_general_ledger',
        mandatory: false,
        displayType: 'hidden',
        onlyForAdmin : true
      },
      //===============================================================
      {
        id: 'GenLedg_AllowFutureYear',
        type: 'checkbox',
        label: 'Abilita stampa anni futuri',
        defaultValue: 'F',
        container: 'fldgrp_informazioni_general_ledger'
      },
      //===============================================================
      {
        id: 'GenLedg_AllowCurrentYear',
        type: 'checkbox',
        label: 'Abilita stampa anno corrente',
        defaultValue: 'F',
        container: 'fldgrp_informazioni_general_ledger'
      },
      //===============================================================
      {
        id: 'GenLedg_MaxNumLines',
        type: 'integer',
        label: 'Numero massimo di line caricabile in modo sincrono',
        defaultValue: 500,
        container: 'fldgrp_informazioni_general_ledger',
        displayType: 'hidden',
        onlyForAdmin : true
      },
      //===============================================================
      {
        id: 'GenLedg_IncrementNumerationPerTransaction',
        type: 'checkbox',
        label: 'Incrementa progressivo per ogni transazione (unchecked = per ogni linea)',
        defaultValue: 'T',
        container: 'fldgrp_informazioni_general_ledger'
      },
      //===============================================================
      {
        id: 'GenLedg_ExcludeZeroAmountTransactions',
        type: 'checkbox',
        label: 'Escludi transazioni con Amount = 0',
        defaultValue: 'T',
        container: 'fldgrp_informazioni_general_ledger'
      },
      //===============================================================
      {
        id: 'GenLedg_StartFromPageNumber',
        type: 'integer',
        label: 'Comincia numerazione pagine da',
        defaultValue: 1,
        container: 'fldgrp_informazioni_general_ledger'
      },
      //===============================================================
      {
        id: 'GenLedg_StartNumerationFromLineNumber',
        type: 'integer',
        label: 'Comincia numerazione registro da',
        defaultValue: 1,
        container: 'fldgrp_informazioni_general_ledger'
      },
      //===============================================================
      {
        id: 'GenLedg_StartTotalPageAmountFromAmount',
        type: 'float',
        label: 'Comincia totale riporto pagina da',
        defaultValue: 0,
        container: 'fldgrp_informazioni_general_ledger'
      },
      //===============================================================
      {
        id: 'fldgrp_informazioni_Electronic_Declarations',
        type: '_tab',
        label: 'Comunicazioni Telematiche'
      },
      //===============================================================
      {
        id: 'fldgrp_informazioni_BlackList',
        type: '_fieldgroup',
        label: 'Black List',
        container: 'fldgrp_informazioni_Electronic_Declarations'
      },
      //===============================================================
      {
        id: 'BL_FolderId',
        type: 'integer',
        label: 'Cartella in cui salvare i File Black List',
        defaultValue: '',
        container: 'fldgrp_informazioni_BlackList',
        mandatory: true,
        displayType: 'normal',
        onlyForAdmin : true
      },
      //===============================================================
      {
        id: 'BL_MaxNumRowFile',
        type: 'integer',
        label: 'Numero massimo di linee per ogni File Black List',
        defaultValue: 40000,
        container: 'fldgrp_informazioni_BlackList',
        mandatory: true,
        displayType: 'normal',
        onlyForAdmin : true
      },
      //===============================================================
      {
        id: 'BL_MaxFileSize',
        type: 'integer',
        label: 'Dimensione massima File Black List (Bytes)',
        defaultValue: 5000000,
        container: 'fldgrp_informazioni_BlackList',
        mandatory: true,
        displayType: 'hidden',
        onlyForAdmin : true
      }
  );

  return ConfigRec_IAL_Base;
};

//NON UTILIZZATO (SOLO DA SCRIPT POST INSTALL CHE AL MOMENTO NON E' IN BUNDLE)
// ----------------------------------------------------
// genera la struttura dei campi di configurazione per il
// record "IAL Subsidiary XYZ" sulla FW_Config
// ----------------------------------------------------
clu.func.IL.fwconfig.getConfigRec_IAL_Subsidiary_XYZ = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array();
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  var ConfigRec_IAL_Subsidiary_XYZ = new Array
  (
      //===============================================================
      {
        id: 'SubsidiaryId',
        type: 'select',
        label: 'Subsidiary',
        defaultValue: '',
        mandatory: true,
        recType: 'subsidiary'
      },
      //===============================================================
      {
        id: 'fldgrp_informazioni_one_world',
        type: '_tab',
        label: 'Subsidiaries non IAL'
      },
      //===============================================================
      {
        id: 'TranIDMask_Invoice',
        type: 'text',
        label: 'Maschera per il numero di protocollo per le fatture di vendita',
        defaultValue: 'SUBSIDIARY_CODE/$Y$/$N$',
        container: 'fldgrp_informazioni_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranProgLen_Invoice',
        type: 'integer',
        label: 'Lunghezza del progressivo nel numero di protocollo delle fatture di vendita',
        defaultValue: 4,
        container: 'fldgrp_informazioni_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranIDMask_CreditMemo',
        type: 'text',
        label: 'Maschera per il numero di protocollo per le note di credito di vendita',
        defaultValue: 'SUBSIDIARY_CODE/$Y$/$N$',
        container: 'fldgrp_informazioni_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranProgLen_CreditMemo',
        type: 'integer',
        label: 'Lunghezza del progressivo nel numero di protocollo delle note di credito di vendita',
        defaultValue: 4,
        container: 'fldgrp_informazioni_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranIDMask_eInvoice',
        type: 'text',
        label: 'Maschera per il numero di protocollo per le fatture di vendita elettroniche',
        defaultValue: 'SUBSIDIARY_CODE/$Y$/$N$/E',
        container: 'fldgrp_informazioni_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranProgLen_eInvoice',
        type: 'integer',
        label: 'Lunghezza del progressivo nel numero di protocollo delle fatture di vendita elettroniche',
        defaultValue: 4,
        container: 'fldgrp_informazioni_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranIDMask_eCreditMemo',
        type: 'text',
        label: 'Maschera per il numero di protocollo per le note di credito di vendita elettroniche',
        defaultValue: 'SUBSIDIARY_CODE/$Y$/$N$/E',
        container: 'fldgrp_informazioni_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranProgLen_eCreditMemo',
        type: 'integer',
        label: 'Lunghezza del progressivo nel numero di protocollo delle note di credito di vendita elettroniche',
        defaultValue: 4,
        container: 'fldgrp_informazioni_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranIDMask_vatMossInvoice',
        type: 'text',
        label: 'Maschera per il numero di protocollo per le fatture vat moss',
        defaultValue: 'SUBSIDIARY_CODE/$Y$/$N$/MOSS',
        container: 'fldgrp_informazioni_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranProgLen_vatMossInvoice',
        type: 'integer',
        label: 'Lunghezza del progressivo nel numero di protocollo delle fatture vat moss',
        defaultValue: 4,
        container: 'fldgrp_informazioni_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranIDMask_vatMossCreditMemo',
        type: 'text',
        label: 'Maschera per il numero di protocollo per le note di credito vat moss',
        defaultValue: 'SUBSIDIARY_CODE/$Y$/$N$/MOSS',
        container: 'fldgrp_informazioni_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranProgLen_vatMossCreditMemo',
        type: 'integer',
        label: 'Lunghezza del progressivo nel numero di protocollo delle note di credito vat moss',
        defaultValue: 4,
        container: 'fldgrp_informazioni_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranIDMask_vatMossCashSales',
        type: 'text',
        label: 'Maschera per il numero di protocollo per le cash sales vat moss',
        defaultValue: 'SUBSIDIARY_CODE/$Y$/$N$/MOSS',
        container: 'fldgrp_informazioni_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranProgLen_vatMossCashSales',
        type: 'integer',
        label: 'Lunghezza del progressivo nel numero di protocollo delle cash sales vat moss',
        defaultValue: 4,
        container: 'fldgrp_informazioni_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranIDMask_vatMossCashRefund',
        type: 'text',
        label: 'Maschera per il numero di protocollo per le cash refund vat moss',
        defaultValue: 'SUBSIDIARY_CODE/$Y$/$N$/MOSS',
        container: 'fldgrp_informazioni_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranProgLen_vatMossCashRefund',
        type: 'integer',
        label: 'Lunghezza del progressivo nel numero di protocollo delle cash refund vat moss',
        defaultValue: 4,
        container: 'fldgrp_informazioni_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranIDMask_Bill',
        type: 'text',
        label: 'Maschera per il numero di protocollo per le fatture / note di credito di acquisto nazionali',
        defaultValue: 'SUBSIDIARY_CODE/$Y$/$N$',
        container: 'fldgrp_informazioni_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranProgLen_Bill',
        type: 'integer',
        label: 'Lunghezza del progressivo nel numero di protocollo delle fatture / note di credito di acquisto nazionali',
        defaultValue: 4,
        container: 'fldgrp_informazioni_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranIDMask_DDT',
        type: 'text',
        label: 'Maschera per il numero di protocollo per i DDT',
        defaultValue: 'SUBSIDIARY_CODE/$Y$/$N$',
        container: 'fldgrp_informazioni_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranProgLen_DDT',
        type: 'integer',
        label: 'Lunghezza del progressivo nel numero di protocollo dei DDT',
        defaultValue: 4,
        container: 'fldgrp_informazioni_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranIDMask_ECBill',
        type: 'text',
        label: 'Maschera per il numero di protocollo per le fatture / note di credito di acquisto UE',
        defaultValue: 'SUBSIDIARY_CODE/$Y$/$N$/UE',
        container: 'fldgrp_informazioni_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranProgLen_ECBill',
        type: 'integer',
        label: 'Lunghezza del progressivo nel numero di protocollo delle fatture / note di credito di acquisto UE',
        defaultValue: 4,
        container: 'fldgrp_informazioni_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranIDMask_NonECBill',
        type: 'text',
        label: 'Maschera per il numero di protocollo per le fatture / note di credito di acquisto Extra-UE',
        defaultValue: 'SUBSIDIARY_CODE/$Y$/$N$/AU',
        container: 'fldgrp_informazioni_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'TranProgLen_NonECBill',
        type: 'integer',
        label: 'Lunghezza del progressivo nel numero di protocollo delle fatture / note di credito di acquisto Extra-UE',
        defaultValue: 4,
        container: 'fldgrp_informazioni_one_world',
        mandatory: true
      },
      //===============================================================
      {
        id: 'fldgrp_informazioni_reverse_charge',
        type: '_tab',
        label: 'Reverse Charge'
      },
      //===============================================================
      {
        id: 'RevCh_InvoiceCustomer',
        type: 'select',
        label: 'Cliente fatture di vendita',
        defaultValue: '',
        container: 'fldgrp_informazioni_reverse_charge',
        mandatory: true,
        recType: 'customer'
      },
      //===============================================================
      {
        id: 'RevCh_InvoiceItem',
        type: 'select',
        label: 'Articolo fatture di vendita',
        defaultValue: '',
        container: 'fldgrp_informazioni_reverse_charge',
        mandatory: true,
        recType: 'noninventoryitem'
      },
      //===============================================================
      {
        id: 'RevCh_InvoiceLocation',
        type: 'select',
        label: 'Location fatture di vendita',
        defaultValue: '',
        container: 'fldgrp_informazioni_reverse_charge',
        recType: 'location'
      },
      //===============================================================
      {
        id: 'RevCh_InvoiceDepartment',
        type: 'select',
        label: 'Department fatture di vendita',
        defaultValue: '',
        container: 'fldgrp_informazioni_reverse_charge',
        recType: 'department'
      },
      //===============================================================
      {
        id: 'RevCh_InvoiceClass',
        type: 'select',
        label: 'Class fatture di vendita',
        defaultValue: '',
        container: 'fldgrp_informazioni_reverse_charge',
        recType: 'classification'
      },
      //===============================================================
      {
        id: 'RevCh_Invoice_TranIDMask_NazBill',
        type: 'text',
        label: 'Maschera per il numero di protocollo delle fatture di vendita per acquisti nazionali',
        defaultValue: 'SUBSIDIARY_CODE/$Y$/$N$/AUTO_REVCH',
        container: 'fldgrp_informazioni_reverse_charge',
        mandatory: true
      },
      //===============================================================
      {
        id: 'RevCh_Invoice_TranProgLen_NazBill',
        type: 'integer',
        label: 'Lunghezza del progressivo nel numero di protocollo delle fatture di vendita per acquisti nazionali',
        defaultValue: 4,
        container: 'fldgrp_informazioni_reverse_charge',
        mandatory: true
      },
      //===============================================================
      {
        id: 'RevCh_Invoice_UseForNonECBillSameNotationOfNazBill',
        type: 'checkbox',
        label: 'Usa configurazione delle fatture di vendita per acquisti nazionali anche per acquisti Extra UE',
        defaultValue: 'F',
        container: 'fldgrp_informazioni_reverse_charge'
      },
      //===============================================================
      {
        id: 'RevCh_InterCompJEBalanceAccount',
        type: 'select',
        label: 'Conto di compensazione journal entry intercompany',
        defaultValue: '',
        container: 'fldgrp_informazioni_reverse_charge',
        recType: 'account'
      },
      //===============================================================
      {
        id: 'RevCh_AutoCloseContraEntryVendorBill',
        type: 'checkbox',
        label: 'Chiusura automatica partite vendor bill con la journal entry di giroconto',
        defaultValue: 'T',
        container: 'fldgrp_informazioni_reverse_charge'
      },
      //===============================================================
      {
        id: 'RevCh_AutoCloseContraEntryVendorCredit',
        type: 'checkbox',
        label: 'Chiusura automatica partite vendor credit con la journal entry di giroconto',
        defaultValue: 'T',
        container: 'fldgrp_informazioni_reverse_charge'
      },
      //===============================================================
      {
        id: 'fldgrp_vat_settlement',
        type: '_tab',
        label: 'Liquidazione Iva'
      },
      //===============================================================
      {
        id: 'VatStm_Monthly',
        type: 'checkbox',
        label: 'Liquidazione iva mensile (unchecked = trimestrale)',
        defaultValue: 'F',
        container: 'fldgrp_vat_settlement'
      },
      //===============================================================
      {
        id: 'VatStm_TemplateHtml',
        type: 'select',
        label: 'Template liquidazione iva Html',
        defaultValue: '',
        container: 'fldgrp_vat_settlement',
        mandatory: true,
        recType: 'customrecord_clu_fw7',
        displayType: 'hidden',
        onlyForAdmin : true
      },
      //===============================================================
      {
        id: 'VatStm_TemplateExcel',
        type: 'select',
        label: 'Template liquidazione iva Excel',
        defaultValue: '',
        container: 'fldgrp_vat_settlement',
        mandatory: true,
        recType: 'customrecord_clu_fw7',
        displayType: 'hidden',
        onlyForAdmin : true
      },
      //===============================================================
      {
        id: 'VatStm_TemplatePdf',
        type: 'select',
        label: 'Template liquidazione iva Pdf',
        defaultValue: '',
        container: 'fldgrp_vat_settlement',
        mandatory: true,
        recType: 'customrecord_clu_fw7',
        displayType: 'hidden',
        onlyForAdmin : true
      },
      //===============================================================
      {
        id: 'VatStm_FolderId',
        type: 'integer',
        label: 'Cartella in cui salvare i file excel e pdf generati',
        defaultValue: '',
        container: 'fldgrp_vat_settlement',
        mandatory: true,
        displayType: 'normal',
        onlyForAdmin : true
      },
      //===============================================================
      {
        id: 'VatStm_VatLiabilityAccount',
        type: 'select',
        label: 'Conto "Erario conto iva"',
        defaultValue: '',
        container: 'fldgrp_vat_settlement',
        mandatory: true,
        displayType: 'hidden',
        onlyForAdmin : true
      },
      //===============================================================
      {
        id: 'VatStm_AdvanceVatAccount',
        type: 'select',
        label: 'Conto "Acconto iva"',
        defaultValue: '',
        container: 'fldgrp_vat_settlement',
        mandatory: true,
        recType: 'account'
      },
      //===============================================================
      {
        id: 'VatStm_AnnualVatCreditAccount',
        type: 'select',
        label: 'Conto "Credito iva annuale"',
        defaultValue: '',
        container: 'fldgrp_vat_settlement',
        mandatory: true,
        recType: 'account'
      },
      //===============================================================
      {
        id: 'VatStm_InterestVatSettlementQuarterlyAccount',
        type: 'select',
        label: 'Conto "Interessi iva trimestrale"',
        defaultValue: '',
        container: 'fldgrp_vat_settlement',
        mandatory: true,
        recType: 'account'
      },
      //===============================================================
      {
        id: 'VatStm_VatCredit',
        type: 'select',
        label: 'Conto "Iva a credito"',
        defaultValue: '',
        container: 'fldgrp_vat_settlement',
        mandatory: true,
        recType: 'account'
      },
      //===============================================================
      {
        id: 'VatStm_VatDebit',
        type: 'select',
        label: 'Conto "Iva a debito"',
        defaultValue: '',
        container: 'fldgrp_vat_settlement',
        mandatory: true,
        recType: 'account'
      },
      //===============================================================
      {
        id: 'fldgrp_informazioni_registri',
        type: '_tab',
        label: 'Libri obbligatori'
      },
      //===============================================================
      {
        id: 'fldgrp_informazioni_vat_register',
        type: '_fieldgroup',
        label: 'Parametri Registro IVA',
        container: 'fldgrp_informazioni_registri'
      },
      //===============================================================
      {
        id: 'VatReg_FolderId',
        type: 'integer',
        label: 'Cartella in cui salvare i registri iva generati (pdf)',
        defaultValue: '',
        container: 'fldgrp_informazioni_vat_register',
        mandatory: true
      },
      //===============================================================
      {
        id: 'fldgrp_informazioni_general_ledger',
        type: '_fieldgroup',
        label: 'Parametri Libro Giornale',
        container: 'fldgrp_informazioni_registri'
      },
      //===============================================================
      {
        id: 'GenLedg_FolderId',
        type: 'integer',
        label: 'Cartella in cui salvare i general ledger generati (pdf)',
        defaultValue: '',
        container: 'fldgrp_informazioni_general_ledger',
        mandatory: true
      },
      //===============================================================
      {
        id: 'GenLedg_StartFromPageNumber',
        type: 'integer',
        label: 'Comincia numerazione pagine da',
        defaultValue: 1,
        container: 'fldgrp_informazioni_general_ledger'
      },
      //===============================================================
      {
        id: 'GenLedg_StartNumerationFromLineNumber',
        type: 'integer',
        label: 'Comincia numerazione registro da',
        defaultValue: 1,
        container: 'fldgrp_informazioni_general_ledger'
      },
      //===============================================================
      {
        id: 'GenLedg_StartTotalPageAmountFromAmount',
        type: 'float',
        label: 'Comincia totale riporto pagina da',
        defaultValue: 0,
        container: 'fldgrp_informazioni_general_ledger'
      },
      //===============================================================
      {
        id: 'fldgrp_informazioni_Electronic_Declarations',
        type: '_tab',
        label: 'Comunicazioni Telematiche'
      },
      //===============================================================
      {
        id: 'fldgrp_informazioni_BlackList',
        type: '_fieldgroup',
        label: 'Black List',
        container: 'fldgrp_informazioni_Electronic_Declarations'
      },
      //===============================================================
      {
        id: 'BL_FolderId',
        type: 'integer',
        label: 'Cartella in cui salvare i File Black List',
        defaultValue: '',
        container: 'fldgrp_informazioni_BlackList',
        mandatory: true
      }
  );

  return ConfigRec_IAL_Subsidiary_XYZ;
};

// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

//NON UTILIZZATO (SOLO DA SCRIPT POST INSTALL CHE AL MOMENTO NON E' IN BUNDLE)
// ----------------------------------------------------
// genera la struttura dei campi di configurazione per il
// record "IAL Forms" sulla FW_Config
// ----------------------------------------------------
clu.func.IL.fwconfig.getConfigRec_IAL_Forms = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array();
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  return new Array
  (
    //+++++++++++++++++++++++++++++++++++++++++++++++++++++
    // GENERALI
    //+++++++++++++++++++++++++++++++++++++++++++++++++++++
    {
      id: 'UseCustomForm',
      type: 'checkbox',
      label: 'Utilizza algoritmo di redirect sui form',
      defaultValue: 'T'
    },
    {
      id: 'ExcludedTransactionForms',
      type: 'multiselect',
      label: 'Non eseguire redirect su questi transaction form',
      defaultValue: '',
      displaySize: {width: 60, height: 10},
      recType: '-171'
    },
    {
      id: 'ExcludedEntryForms',
      type: 'multiselect',
      label: 'Non eseguire redirect su questi entity form',
      defaultValue: '',
      displaySize: {width: 60, height: 10},
      recType: '-167'
    },
    //===============================================================
    //+++++++++++++++++++++++++++++++++++++++++++++++++++++
    // TRANSACTION
    //+++++++++++++++++++++++++++++++++++++++++++++++++++++
    {
      id: 'fldgrp_form_transaction',
      type: '_tab',
      label: 'Form per le transazioni'
    },
    ///////////////////////////////////////////
    // BILL
    ///////////////////////////////////////////
    // Standard Vendor Bill
    {
      id: 'VendorBill_Standard',
      type: 'select',
      label: 'Standard Vendor Bill Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    // Italian Vendor Bill (National)
    {
      id: 'VendorBill_Italian',
      type: 'select',
      label: 'Italian Vendor Bill Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    ///////////////////////////////////////////
    // BILL CREDIT
    ///////////////////////////////////////////
    // Standard Vendor Credit
    {
      id: 'VendorCredit_Standard',
      type: 'select',
      label: 'Standard Vendor Credit Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    // Italian Vendor Credit (National)
    {
      id: 'VendorCredit_Italian',
      type: 'select',
      label: 'Italian Vendor Credit Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    ///////////////////////////////////////////
    // BILL PAYMENT
    ///////////////////////////////////////////
    // Standard Bill Payment
    {
      id: 'BillPayment_Standard',
      type: 'select',
      label: 'Standard Bill Payment Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    ///////////////////////////////////////////
    // CASH REFUND
    ///////////////////////////////////////////
    // Standard Cash Refund
    {
      id: 'CashRefund_Standard',
      type: 'select',
      label: 'Standard Cash Refund Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    ///////////////////////////////////////////
    // CASH SALE
    ///////////////////////////////////////////
    // Standard Cash Sale
    {
      id: 'CashSale_Standard',
      type: 'select',
      label: 'Standard Cash Sale Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    ///////////////////////////////////////////
    // CHEQUE
    ///////////////////////////////////////////
    // Standard Cheque
    {
      id: 'Cheque_Standard',
      type: 'select',
      label: 'Standard Cheque Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    ///////////////////////////////////////////
    // CREDIT CARD
    ///////////////////////////////////////////
    // Standard Credit Card Charge
    {
      id: 'CreditCard_Standard_Charge',
      type: 'select',
      label: 'Standard Credit Card Charge Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    ///////////////////////////////////////////
    // CREDIT MEMO
    ///////////////////////////////////////////
    // Standard credit memo
    {
      id: 'CreditMemo_Standard',
      type: 'select',
      label: 'Standard Credit Memo Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    // Italian Credit Memo
    {
      id: 'CreditMemo_Italian',
      type: 'select',
      label: 'Italian Credit Memo Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    ///////////////////////////////////////////
    // CUSTOMER DEPOSIT
    ///////////////////////////////////////////
    // Standard Customer Deposit
    {
      id: 'CustomerDeposit_Standard',
      type: 'select',
      label: 'Standard Customer Deposit Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    ///////////////////////////////////////////
    // CUSTOMER REFUND
    ///////////////////////////////////////////
    // Standard Customer Refund
    {
      id: 'CustomerRefund_Standard',
      type: 'select',
      label: 'Standard Customer Refund Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    ///////////////////////////////////////////
    // DEPOSIT
    ///////////////////////////////////////////
    // Standard Deposit
    {
      id: 'Deposit_Standard',
      type: 'select',
      label: 'Standard Deposit Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    ///////////////////////////////////////////
    // ESTIMATES
    ///////////////////////////////////////////
    // Standard Estimate
    {
      id: 'Estimate_Standard',
      type: 'select',
      label: 'Standard Estimate Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    // Italian Estimate
    {
      id: 'Estimate_Italian',
      type: 'select',
      label: 'Italian Estimate Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    ///////////////////////////////////////////
    // ESTIMATES (external)
    ///////////////////////////////////////////
    // Standard online Estimate
    {
      id: 'EstimateExternal_Standard',
      type: 'select',
      label: 'Standard Online Estimate Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    ///////////////////////////////////////////
    // EXPENSE REPORT
    ///////////////////////////////////////////
    // Standard Expense Report
    {
      id: 'ExpenseReport_Standard',
      type: 'select',
      label: 'Standard Expense Report Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    ///////////////////////////////////////////
    // INVENTORY ADJUSTMENT
    ///////////////////////////////////////////
    // Standard Inventory Adjustment
    {
      id: 'Inventory_Adjustment',
      type: 'select',
      label: 'Standard Inventory Adjustment Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    ///////////////////////////////////////////
    // INVENTORY COST REVALUATION
    ///////////////////////////////////////////
    // Standard Cost Revaluation
    {
      id: 'InventoryCostRevaluation_Standard',
      type: 'select',
      label: 'Standard Inventory Cost Revaluation Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    ///////////////////////////////////////////
    // INVENTORY WORKSHEET
    ///////////////////////////////////////////
    // Standard Inventory Worksheet
    {
      id: 'InventoryWorksheet_Standard',
      type: 'select',
      label: 'Standard Inventory Worksheet Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    ///////////////////////////////////////////
    // INVOICE
    ///////////////////////////////////////////
    // Standard Product Invoice
    {
      id: 'Invoice_Standard_Product',
      type: 'select',
      label: 'Standard Product Invoice Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    // Italian Product Invoice
    {
      id: 'Invoice_Italian_Product',
      type: 'select',
      label: 'Italian Product Invoice Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    // Italian Service Invoice
    {
      id: 'Invoice_Italian_Service',
      type: 'select',
      label: 'Italian Service Invoice Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    // Italian Finance Charge Invoice
    {
      id: 'Invoice_Italian_FinanceCharge',
      type: 'select',
      label: 'Italian Finance Charge Invoice Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    // Italian Professional Invoice
    {
      id: 'Invoice_Italian_Professional',
      type: 'select',
      label: 'Italian Professional Invoice Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    // Italian Progress Invoice
    {
      id: 'Invoice_Italian_Progress',
      type: 'select',
      label: 'Italian Progress Invoice Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    // Italian Product Shipping Invoice
    {
      id: 'Invoice_Italian_ProductShipping',
      type: 'select',
      label: 'Italian Product Shipping Invoice Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    ///////////////////////////////////////////
    // ITEM FULLFILLMENT
    ///////////////////////////////////////////
    // Standard Item Fullfillment
    {
      id: 'ItemFullfillment_Standard',
      type: 'select',
      label: 'Standard Item Fullfillment Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    // Italian Item Fullfillment
    {
      id: 'ItemFullfillment_Italian',
      type: 'select',
      label: 'Italian Item Fullfillment Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    // Italian Delivery Note
    {
      id: 'ItemFullfillment_Italian_DeliveryNote',
      type: 'select',
      label: 'Italian Delivery Note Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    ///////////////////////////////////////////
    // ITEM RECEIPT
    ///////////////////////////////////////////
    // Standard Item Receipt
    {
      id: 'ItemReceipt_Standard',
      type: 'select',
      label: 'Standard Item Receipt Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    ///////////////////////////////////////////
    // JOURNALENTRY
    ///////////////////////////////////////////
    // Standard Journal Entry
    {
      id: 'JournalEntry_Standard',
      type: 'select',
      label: 'Standard Journal Entry Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    // Italian Vendor Bill (Intra-UE)
    {
      id: 'JournalEntry_Italian_VendorBill_InUe',
      type: 'select',
      label: 'Italian Vendor Bill (Intra-UE) Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    // Italian Vendor Credit (Intra-UE)
    {
      id: 'JournalEntry_Italian_VendorCredit_InUe',
      type: 'select',
      label: 'Italian Vendor Credit (Intra-UE) Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    // Italian Vendor Bill (Extra-UE)
    {
      id: 'JournalEntry_Italian_VendorBill_ExUe',
      type: 'select',
      label: 'Italian Vendor Bill (Extra-UE) Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    // Italian Vendor Credit (Extra-UE)
    {
      id: 'JournalEntry_Italian_VendorCredit_ExUe',
      type: 'select',
      label: 'Italian Vendor Credit (Extra-UE) Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    ///////////////////////////////////////////
    // OPPORTUNITY
    ///////////////////////////////////////////
    // Standard Opportunity
    {
      id: 'Opportunity_Standard',
      type: 'select',
      label: 'Standard Opportunity Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    ///////////////////////////////////////////
    // PAYMENT
    ///////////////////////////////////////////
    // Standard Customer Payment
    {
      id: 'CustomerPayment_Standard',
      type: 'select',
      label: 'Standard Customer Payment Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    ///////////////////////////////////////////
    // PAYMENT (External)
    ///////////////////////////////////////////
    // Standard Online Payment
    {
      id: 'PaymentExternal_Standard',
      type: 'select',
      label: 'Standard Online Payment Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    ///////////////////////////////////////////
    // PURCHASE ORDER
    ///////////////////////////////////////////
    // Standard Purchase Order
    {
      id: 'PurchaseOrder_Standard',
      type: 'select',
      label: 'Standard Purchase Order Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    ///////////////////////////////////////////
    // RETURN AUTHORISATION
    ///////////////////////////////////////////
    // Standard Return Authorization Cash
    {
      id: 'ReturnAuthorisation_Standard_Cash',
      type: 'select',
      label: 'Standard Return Authorization Cash Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    ///////////////////////////////////////////
    // RETURN AUTHORISATION (External)
    ///////////////////////////////////////////
    // Standard Return Request Cash
    {
      id: 'ReturnAuthorisationExternal_Standard_Cash',
      type: 'select',
      label: 'Standard Return Request Cash Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    ///////////////////////////////////////////
    // SALESORDER
    ///////////////////////////////////////////
    // Standard Sales Order
    {
      id: 'SalesOrder_Standard',
      type: 'select',
      label: 'Standard Sales Order Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    // Italian Sales Order
    {
      id: 'SalesOrder_Italian',
      type: 'select',
      label: 'Italian Sales Order Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    // Italian Sales Order Progr. Billing
    {
      id: 'SalesOrder_Italian_ProgrBilling',
      type: 'select',
      label: 'Italian Sales Order Form - Progr. Billing',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    // Italian Sales Order Invoice
    {
      id: 'SalesOrder_Italian_Invoice',
      type: 'select',
      label: 'Italian Sales Order Form - Invoice',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    // Italian Sales Order Cash Sale
    {
      id: 'SalesOrder_Italian_CashSale',
      type: 'select',
      label: 'Italian Sales Order Form - Cash Sale',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    ///////////////////////////////////////////
    // ASSEMBLY
    ///////////////////////////////////////////
    // Standard Assembly Build
    {
      id: 'Assembly_Standard_Build',
      type: 'select',
      label: 'Standard Assembly build Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    // Standard Assembly Unbuild
    {
      id: 'Assembly_Standard_Unbuild',
      type: 'select',
      label: 'Standard Assembly unbuild Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    ///////////////////////////////////////////
    // TRANSFER ORDER
    ///////////////////////////////////////////
    // Standard Transfer Order
    {
      id: 'TransferOrder_Standard',
      type: 'select',
      label: 'Standard Transfer Order Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    ///////////////////////////////////////////
    // WORK ORDER
    ///////////////////////////////////////////
    // Standard Work Order
    {
      id: 'WorkOrder_Standard',
      type: 'select',
      label: 'Standard Work Order Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    ///////////////////////////////////////////
    // VENDOR RETURN AUTHORISATION
    ///////////////////////////////////////////
    // Standard Vendor Return Authorization
    {
      id: 'VendorReturnAuthorisation_Standard',
      type: 'select',
      label: 'Standard Vendor Return Authorization Form',
      defaultValue: '',
      container: 'fldgrp_form_transaction',
      mandatory: true,
      recType: '-171'
    },
    //===============================================================
    //+++++++++++++++++++++++++++++++++++++++++++++++++++++
    // ENTITY
    //+++++++++++++++++++++++++++++++++++++++++++++++++++++
    {
      id: 'fldgrp_form_entity',
      type: '_tab',
      label: 'Form per le anagrafiche (entity)'
    },
    ///////////////////////////////////////////
    // VENDOR
    ///////////////////////////////////////////
    // standard Vendor
    {
      id: 'Entity_Standard_Vendor',
      type: 'select',
      label: 'Standard Vendor Form',
      defaultValue: '',
      container: 'fldgrp_form_entity',
      mandatory: true,
      recType: '-167'
    },
    //===============================================================
    // italian Company Vendor
    {
      id: 'Entity_Italian_Vendor_Company',
      type: 'select',
      label: 'Italian Company Vendor Form',
      defaultValue: '',
      container: 'fldgrp_form_entity',
      mandatory: true,
      recType: '-167'
    },
    //===============================================================
    // italian Individual Vendor
    {
      id: 'Entity_Italian_Vendor_Individual',
      type: 'select',
      label: 'Italian Individual Vendor Form',
      defaultValue: '',
      container: 'fldgrp_form_entity',
      mandatory: true,
      recType: '-167'
    },
    //===============================================================
    ///////////////////////////////////////////
    // CUSTOMER
    ///////////////////////////////////////////
    // standard Customer
    {
      id: 'Entity_Standard_Customer',
      type: 'select',
      label: 'Standard Customer Form',
      defaultValue: '',
      container: 'fldgrp_form_entity',
      mandatory: true,
      recType: '-167'
    },
    //===============================================================
    // italian Company Customer
    {
      id: 'Entity_Italian_Customer_Company',
      type: 'select',
      label: 'Italian Company Customer Form',
      defaultValue: '',
      container: 'fldgrp_form_entity',
      mandatory: true,
      recType: '-167'
    },
    //===============================================================
    // italian Individual Customer
    {
      id: 'Entity_Italian_Customer_Individual',
      type: 'select',
      label: 'Italian Individual Customer Form',
      defaultValue: '',
      container: 'fldgrp_form_entity',
      mandatory: true,
      recType: '-167'
    },
    //===============================================================
    ///////////////////////////////////////////
    // PARTNER
    ///////////////////////////////////////////
    // Standard Partner
    {
      id: 'Entity_Standard_Partner',
      type: 'select',
      label: 'Standard Partner Form',
      defaultValue: '',
      container: 'fldgrp_form_entity',
      mandatory: true,
      recType: '-167'
    },
    //===============================================================
    // Italian Partner
    {
      id: 'Entity_Italian_Partner',
      type: 'select',
      label: 'Italian Partner Form',
      defaultValue: '',
      container: 'fldgrp_form_entity',
      mandatory: true,
      recType: '-167'
    }
    //===============================================================
  );
}

//NON UTILIZZATO (SOLO DA SCRIPT POST INSTALL CHE AL MOMENTO NON E' IN BUNDLE)
// ----------------------------------------------------
// genera la struttura dei campi di configurazione per il
// record "IAL BankFlows" sulla FW_Config
// ----------------------------------------------------
clu.func.IL.fwconfig.getConfigRec_IAL_BankFlows = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array();
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  return new Array
  (
    //===============================================================
    {
      id: 'fldgrp_bankflow_parameter',
      type: '_tab',
      label: 'Parametri Bank Flow'
    },
    //===============================================================
    {
      id: 'fldgrp_bankflow_general_parameter',
      type: '_fieldgroup',
      label: 'Parametri generali',
      container: 'fldgrp_bankflow_parameter'
    },
    //===============================================================
    {
      id: 'RiBa_FolderId',
      type: 'integer',
      label: 'Cartella in cui salvare i file',
      defaultValue: '',
      container: 'fldgrp_bankflow_general_parameter',
      mandatory: true
    },
    //===============================================================
    {
      id: 'fldgrp_bankflow_sepadd_parameter',
      type: '_fieldgroup',
      label: 'Parametri SEPA Direct Debit',
      container: 'fldgrp_bankflow_parameter'
    },
    //===============================================================
    {
      id: 'BankFlow_SDDSenderNotificationEmployeeId',
      type: 'select',
      label: 'Mittente notifiche email SEPA DD',
      defaultValue: '',
      container: 'fldgrp_bankflow_sepadd_parameter',
      mandatory: true,
      recType: 'employee'
    }
    //===============================================================
  );
}

// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

// ----------------------------------------------------
// estrae il record di parametrazione dello IAL relativo ai BankFlows;
// restituisce un'hashtable che contiene i parametri (ed i relativi valori)
// estratti dal record con GUID "CLU_IL_BANKFLOWS"
// ----------------------------------------------------
clu.func.IL.fwconfig.getConfigBankFlows = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oCallback_VerboseDebug', defVal: function(){}} // funzione di callback per il verbose debug;
      // i parametri che vengono passati alla funzione specificata sono:
      // - sTitle: il titolo del messaggio di debug
      // - sMsg: il messaggio di debug
  );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  return clu.func.FW.config.getConfigValuesMap_FromUID({sUID: 'CLU_IL_BANKFLOWS',
    oCallback_VerboseDebug: _P.oCallback_VerboseDebug});
}

// ----------------------------------------------------
// estrae il record di parametrazione dello IAL relativo ai form;
// restituisce un'hashtable che contiene i parametri (ed i relativi valori)
// estratti dal record con GUID "CLU_IL_FORMS"
// ----------------------------------------------------
clu.func.IL.fwconfig.getConfigForms = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oCallback_VerboseDebug', defVal: function(){}} // funzione di callback per il verbose debug;
      // i parametri che vengono passati alla funzione specificata sono:
      // - sTitle: il titolo del messaggio di debug
      // - sMsg: il messaggio di debug
  );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _P.oCallback_VerboseDebug({sTitle: 'fwconfig.getConfigForms',
    sMsg: 'begin'});

  if (typeof(clu.func.IL.fwconfig.vars.oRec_IALForms_Normalized) != 'undefined')
  {
    _P.oCallback_VerboseDebug({sTitle: 'fwconfig.getConfigForms',
      sMsg: 'record gia\' estratto'});
    return clu.func.IL.fwconfig.vars.oRec_IALForms_Normalized;
  }

  clu.func.IL.fwconfig.vars.oRec_IALForms_Normalized = null;

  _P.oCallback_VerboseDebug({sTitle: 'fwconfig.getConfigForms',
    sMsg: 'eseguo ricerca record configurazione'});

  _L.oaRstConfig = clu.tab.FW.Config.proxy.getRecord({sUID: 'CLU_IL_FORMS'});

  if (_L.oaRstConfig.length != 1)
  {
    nlapiLogExecution('ERROR', 'errore configurazione IAL Forms', 'sono stati estratti ' + _L.oaRstConfig.length + ' record di parametrazione dei form');
    clu.func.FW.common.throwExc(clu.func.FW.common.getLbl('I parametri di configurazione dell\'ambiente non sono impostati correttamente. Contattare l\'amministratore di sistema.'));
  }

  _P.oCallback_VerboseDebug({sTitle: 'fwconfig.getConfigForms',
    sMsg: 'normalizzo record configurazione'});

  clu.func.IL.fwconfig.vars.oRec_IALForms_Normalized =
      clu.func.FW.config.getConfigValuesMap_FromSerializedValues({sFieldsDescriptor_Serialized: _L.oaRstConfig[0].getValue(clu.tab.FW.Config.fields.FieldsDescriptor.id),
        sFieldsValues_Serialized: _L.oaRstConfig[0].getValue(clu.tab.FW.Config.fields.FieldsValues.id),
        sSerializerEngine: _L.oaRstConfig[0].getValue(clu.tab.FW.Config.fields.SerializerEngine.id)});

  _P.oCallback_VerboseDebug({sTitle: 'fwconfig.getConfigForms',
    sMsg: 'end'});

  return clu.func.IL.fwconfig.vars.oRec_IALForms_Normalized;
}


// ------------------------
// DEFINIZIONE TABELLA
// ------------------------
clu.tab.FW.ScheduledTask = new Object();
clu.tab.FW.ScheduledTask.id = 'customrecord_clu_fw8';

// ------------------------
// CAMPI TABELLA
// ------------------------
clu.tab.FW.ScheduledTask.fields = new Object();
clu.tab.FW.ScheduledTask.fields.id = new Object();
clu.tab.FW.ScheduledTask.fields.id.id = 'internalid';
clu.tab.FW.ScheduledTask.fields.DateCreated = new Object();
clu.tab.FW.ScheduledTask.fields.DateCreated.id = 'created';
clu.tab.FW.ScheduledTask.fields.Type = new Object();
clu.tab.FW.ScheduledTask.fields.Type.id = 'custrecord_clu_fw8_1';
clu.tab.FW.ScheduledTask.fields.Status = new Object();
clu.tab.FW.ScheduledTask.fields.Status.id = 'custrecord_clu_fw8_2';
clu.tab.FW.ScheduledTask.fields.LogMessage = new Object();
clu.tab.FW.ScheduledTask.fields.LogMessage.id = 'custrecord_clu_fw8_3';
clu.tab.FW.ScheduledTask.fields.UpdateToScheduledIsManagedByClient = new Object();
clu.tab.FW.ScheduledTask.fields.UpdateToScheduledIsManagedByClient.id = 'custrecord_clu_fw8_6';
clu.tab.FW.ScheduledTask.fields.CreatedDateTime_UTC_ISO8601 = new Object();
clu.tab.FW.ScheduledTask.fields.CreatedDateTime_UTC_ISO8601.id = 'custrecord_clu_fw8_12';
clu.tab.FW.ScheduledTask.fields.ScheduledDateTime_UTC_ISO8601 = new Object();
clu.tab.FW.ScheduledTask.fields.ScheduledDateTime_UTC_ISO8601.id = 'custrecord_clu_fw8_4';
clu.tab.FW.ScheduledTask.fields.StartedDateTime_UTC_ISO8601 = new Object();
clu.tab.FW.ScheduledTask.fields.StartedDateTime_UTC_ISO8601.id = 'custrecord_clu_fw8_5';
clu.tab.FW.ScheduledTask.fields.Params_1 = new Object();
clu.tab.FW.ScheduledTask.fields.Params_1.id = 'custrecord_clu_fw8_7';
clu.tab.FW.ScheduledTask.fields.Params_2 = new Object();
clu.tab.FW.ScheduledTask.fields.Params_2.id = 'custrecord_clu_fw8_8';
clu.tab.FW.ScheduledTask.fields.Params_3 = new Object();
clu.tab.FW.ScheduledTask.fields.Params_3.id = 'custrecord_clu_fw8_9';
clu.tab.FW.ScheduledTask.fields.Params_4 = new Object();
clu.tab.FW.ScheduledTask.fields.Params_4.id = 'custrecord_clu_fw8_10';
clu.tab.FW.ScheduledTask.fields.Params_5 = new Object();
clu.tab.FW.ScheduledTask.fields.Params_5.id = 'custrecord_clu_fw8_11';
clu.tab.FW.ScheduledTask.fields.TypeUID = {};
clu.tab.FW.ScheduledTask.fields.TypeUID.id = 'custrecord_clu_fw8_13';

// ------------------------
// VALORI POSSIBILI PER I CAMPI
// ------------------------
clu.tab.FW.ScheduledTask.fields.Status.values = new Object();
clu.tab.FW.ScheduledTask.fields.Status.values.Waiting = 'W'; // primo stato in cui viene inserito un record [FW] Sch Task
clu.tab.FW.ScheduledTask.fields.Status.values.Scheduled = 'S'; // stato in cui passa il record quando viene schedulato dalla FW_Proc_SchTasks
clu.tab.FW.ScheduledTask.fields.Status.values.Running = 'R'; // stato in cui deve essere impostato il record quando lo script client inizia
                                                             // l'esecuzione
clu.tab.FW.ScheduledTask.fields.Status.values.OK = 'O'; // stato in cui deve essere impostato il record quando lo script client termina
                                                        // l'esecuzione correttamente
clu.tab.FW.ScheduledTask.fields.Status.values.Error = 'E'; // stato in cui deve essere impostato il record quando lo script client termina
                                                           // l'esecuzione con un errore
clu.tab.FW.ScheduledTask.fields.Status.values.Deleted = 'D'; // task deleted
clu.tab.FW.ScheduledTask.fields.Status.values.Warning = 'A'; // task not in error, but with warning message


// ------------------------
// FUNZIONI PER ACCESSO AI DATI
// ------------------------
clu.tab.FW.ScheduledTask.proxy = new Object();

// ======================================================================
// estrae tutti i record con i parametri specificati
// ======================================================================
clu.tab.FW.ScheduledTask.proxy.getRecord = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'saIdColonneEstrazione', defVal: clu.func.FW.common.getAllColsIdFromTabStruct({oTabStruct: clu.tab.FW.ScheduledTask.fields})},
                            {id: 'oMapIdColonneOrderBy', defVal: new Array()},
                            {id: 'sSavedSearchId', defVal: null},
                            {id: 'nMaxResults', defVal: null},
                            {id: 'nIdRecord', defVal: null},
                            {id: 'nIdTaskType', defVal: null},
                            {id: 'sStatus', defVal: null},
                            {id: 'sStatus_IsNot', defVal: null},
                            {id: 'sStatus_IsNot2', defVal: null}, // uguale a _P.sStatus_IsNot, per specificare un filtro aggiuntivo in AND
                            {id: 'sUpdateToScheduledIsManagedByClient', defVal: null},
                            {id: 'sParams1_Contains', defVal: null},
                            {id: 'sParams1_Contains2', defVal: null}, // uguale a _P.sParams1_Contains, per specificare un filtro aggiuntivo in AND
                            {id: 'sParams1_Contains3', defVal: null} // uguale a _P.sParams1_Contains, per specificare un filtro aggiuntivo in AND
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  return clu.func.FW.record.getRawRecords({sIdTabella: clu.tab.FW.ScheduledTask.id,
                                           oMapFiltersColumns: {nIdRecord: clu.tab.FW.ScheduledTask.fields.id.id,
                                                                nIdTaskType: clu.tab.FW.ScheduledTask.fields.Type.id,
                                                                sStatus: clu.tab.FW.ScheduledTask.fields.Status.id,
                                                                sStatus_IsNot: clu.tab.FW.ScheduledTask.fields.Status.id,
                                                                sStatus_IsNot2: clu.tab.FW.ScheduledTask.fields.Status.id,
                                                                sUpdateToScheduledIsManagedByClient: clu.tab.FW.ScheduledTask.fields.UpdateToScheduledIsManagedByClient.id,
                                                                sParams1_Contains: clu.tab.FW.ScheduledTask.fields.Params_1.id,
                                                                sParams1_Contains2: clu.tab.FW.ScheduledTask.fields.Params_1.id,
                                                                sParams1_Contains3: clu.tab.FW.ScheduledTask.fields.Params_1.id},
                                           oMapFiltersValues: _P,
                                           oMapFiltersOperators: {sStatus_IsNot: 'isnot',
                                                                  sStatus_IsNot2: 'isnot',
                                                                  sParams1_Contains: 'contains',
                                                                  sParams1_Contains2: 'contains',
                                                                  sParams1_Contains3: 'contains'},
                                           saIdColonneEstrazione: _P.saIdColonneEstrazione,
                                           sSavedSearchId: _P.sSavedSearchId,
                                           nMaxResults: _P.nMaxResults,
                                           oMapIdColonneOrderBy: _P.oMapIdColonneOrderBy});
}

// ======================================================================
// crea un nuovo record con i parametri specificati
// restituisce l'id del record creato
// ======================================================================
clu.tab.FW.ScheduledTask.proxy.newRecord = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'nIdType', defVal: null},
                            {id: 'sStatus', defVal: null},
                            {id: 'sUpdateToScheduledIsManagedByClient', defVal: null},
                            {id: 'sCreatedDateTime_UTC_ISO8601', defVal: null},
                            {id: 'sScheduledDateTime_UTC_ISO8601', defVal: null},
                            {id: 'sStartedDateTime_UTC_ISO8601', defVal: null},
                            {id: 'sParams_1', defVal: null},
                            {id: 'sParams_2', defVal: null},
                            {id: 'sParams_3', defVal: null},
                            {id: 'sParams_4', defVal: null},
                            {id: 'sParams_5', defVal: null}
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  return clu.func.FW.record.newRecord({sIdTabella: clu.tab.FW.ScheduledTask.id,
                                       oMapParamsColumns: {nIdType: clu.tab.FW.ScheduledTask.fields.Type.id,
                                                           sStatus: clu.tab.FW.ScheduledTask.fields.Status.id,
                                                           sUpdateToScheduledIsManagedByClient: clu.tab.FW.ScheduledTask.fields.UpdateToScheduledIsManagedByClient.id,
                                                           sCreatedDateTime_UTC_ISO8601: clu.tab.FW.ScheduledTask.fields.CreatedDateTime_UTC_ISO8601.id,
                                                           sScheduledDateTime_UTC_ISO8601: clu.tab.FW.ScheduledTask.fields.ScheduledDateTime_UTC_ISO8601.id,
                                                           sStartedDateTime_UTC_ISO8601: clu.tab.FW.ScheduledTask.fields.StartedDateTime_UTC_ISO8601.id,
                                                           sParams_1: clu.tab.FW.ScheduledTask.fields.Params_1.id,
                                                           sParams_2: clu.tab.FW.ScheduledTask.fields.Params_2.id,
                                                           sParams_3: clu.tab.FW.ScheduledTask.fields.Params_3.id,
                                                           sParams_4: clu.tab.FW.ScheduledTask.fields.Params_4.id,
                                                           sParams_5: clu.tab.FW.ScheduledTask.fields.Params_5.id},
                                       oMapParamsValues: _P});
}



// ------------------------
// DEFINIZIONE TABELLA
// ------------------------
clu.tab.FW.ScheduledTaskType = new Object();
clu.tab.FW.ScheduledTaskType.id = 'customrecord_clu_fw9';

// ------------------------
// CAMPI TABELLA
// ------------------------
clu.tab.FW.ScheduledTaskType.fields = new Object();
clu.tab.FW.ScheduledTaskType.fields.id = new Object();
clu.tab.FW.ScheduledTaskType.fields.id.id = 'internalid';
clu.tab.FW.ScheduledTaskType.fields.name = new Object();
clu.tab.FW.ScheduledTaskType.fields.name.id = 'name';
clu.tab.FW.ScheduledTaskType.fields.UID = new Object();
clu.tab.FW.ScheduledTaskType.fields.UID.id = 'custrecord_clu_fw9_1';
clu.tab.FW.ScheduledTaskType.fields.ScriptID = new Object();
clu.tab.FW.ScheduledTaskType.fields.ScriptID.id = 'custrecord_clu_fw9_2';
clu.tab.FW.ScheduledTaskType.fields.DeploymentID = new Object();
clu.tab.FW.ScheduledTaskType.fields.DeploymentID.id = 'custrecord_clu_fw9_3';
clu.tab.FW.ScheduledTaskType.fields.BlockQueueWhenTaskIsOnError = new Object();
clu.tab.FW.ScheduledTaskType.fields.BlockQueueWhenTaskIsOnError.id = 'custrecord_clu_fw9_4';
clu.tab.FW.ScheduledTaskType.fields.QueueIsManuallyBlocked = new Object();
clu.tab.FW.ScheduledTaskType.fields.QueueIsManuallyBlocked.id = 'custrecord_clu_fw9_5';


// ------------------------
// FUNZIONI PER ACCESSO AI DATI
// ------------------------
clu.tab.FW.ScheduledTaskType.proxy = new Object();

// estrae tutti i record con i parametri specificati
clu.tab.FW.ScheduledTaskType.proxy.getRecord = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'saIdColonneEstrazione', defVal: clu.func.FW.common.getAllColsIdFromTabStruct({oTabStruct: clu.tab.FW.ScheduledTaskType.fields})},
                            {id: 'nIdRecord', defVal: null},
                            {id: 'sUID', defVal: null}
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  return clu.func.FW.record.getRawRecords({sIdTabella: clu.tab.FW.ScheduledTaskType.id,
                                           oMapFiltersColumns: {nIdRecord: clu.tab.FW.ScheduledTaskType.fields.id.id,
                                                                sUID: clu.tab.FW.ScheduledTaskType.fields.UID.id},
                                           oMapFiltersValues: _P,
                                           saIdColonneEstrazione: _P.saIdColonneEstrazione});
}


clu.func.FW.schscript = {};
clu.func.FW.schscript.func = {};
clu.func.FW.schscript.vars = {};

/***
 * Check if the script context have enough governance units.
 * If not, set recovery point and Yield Script to re starting a new loop with
 * all governance script units from the last execution point
 * @param _P
 * @type {{nMyGovernanceThreshold: number, sVerboseDebug_UIDCaller: string}}
 */
clu.func.FW.schscript.checkGovernanceAndYield = function (_P)
{
  /***
   * @type {{sFunctionName: string, oaParDescr: {id: string, defVal: null}[], oYieldState: {status: string, reason: string, size: number, information: string}, oContext: nlobjContext}}
   * @private
   */
  var _L =
  {
    sFunctionName: 'clu.func.FW.schscript.checkGovernance',
    oaParDescr: [{id: 'nMyGovernanceThreshold'},
                 {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG}
                ]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.oContext = nlapiGetContext();
  if (_L.oContext.getRemainingUsage() <= _P.nMyGovernanceThreshold)
  {
    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller, sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                  sTitle: _L.sFunctionName, sMsg: 'Under the threshold="' + _L.oContext.getRemainingUsage() + '"'});

    clu.func.FW.schscript.func.setRecoveryPoint({sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});

    _L.oYieldState = nlapiYieldScript();
    
    if(_L.oYieldState.status == 'FAILURE')
    {
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller, sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                    sTitle: _L.sFunctionName, sMsg: 'Failed to yield script, exiting: Reason="' + _L.oYieldState.reason + '" Size="' + _L.oYieldState.size + '"'});

      clu.func.FW.common.throwExc(clu.func.FW.common.getLbl({sLbl: 'Errore durante la rischedulazione dello script'}));
    }
    else if (_L.oYieldState.status == 'RESUME')
    {
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller, sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                    sTitle: _L.sFunctionName, sMsg: 'Resuming script because of "' + _L.oYieldState.reason + '". Size="' + _L.oYieldState.size + '"'});
    }
    // _L.oYieldState.status will never be SUCCESS because a success would imply a yield has occurred.  The equivalent response would be yield
  }
}

/**
 * Creates a recovery point saving the state of the script's execution
 * and manage the result
 * @param _P
 * @type {{sVerboseDebug_UIDCaller: string}}
 */
clu.func.FW.schscript.func.setRecoveryPoint = function (_P)
{
  /***
   * @type {{sFunctionName: string, oaParDescr: {id: string, defVal: null}[], oRecoveryState: {status: string, reason: string, size: number, information: string}}}
   * @private
   */
  var _L =
  {
    sFunctionName: 'clu.func.FW.schscript.func.setRecoveryPoint',
    oaParDescr: [{id: 'sVerboseDebug_UIDCaller', defVal: null}
                ]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.oRecoveryState = nlapiSetRecoveryPoint();

  if(_L.oRecoveryState.status == 'SUCCESS') // we successfully create a new recovery point
  {
    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller, sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                  sTitle: _L.sFunctionName, sMsg: 'Recovery success.'});
    return;
  }
  if (_L.oRecoveryState.status == 'RESUME') // a recovery point was previously set, we are resuming due to some unforeseen error
  {
    _L.sMsg = clu.func.FW.common.getLbl({sLbl: 'Errore durante il recupero dello stato dello script. Codice di errore: "__X__". Dimensione stato dello script="__Y__". Descrizione dell\'errore="__Z__"',
                                         sReplace_X: _L.oRecoveryState.reason, sReplace_Y: _L.oRecoveryState.size, sReplace_Z: _L.oRecoveryState.information});

    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller, sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                  sTitle: _L.sFunctionName, sMsg: _L.sMsg});

    clu.func.FW.common.throwExc(_L.sMsg);
  }
  else if (_L.oRecoveryState.status == 'FAILURE') // we failed to create a new recovery point
  {
    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller, sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                  sTitle: _L.sFunctionName, sMsg: 'Failed to create recovery point. Reason="' + _L.oRecoveryState.reason + '" / Size="' + _L.oRecoveryState.size + '"'});
    
    clu.func.FW.common.throwExc(_L.oRecoveryState.reason + ': ' + _L.oRecoveryState.information);
  }
}


clu.func.FW.schtasks = {};
clu.func.FW.schtasks.func = {};
clu.func.FW.schtasks.vars = {};

// ======================================================================
// estrae i prossimi task in stato waiting che devono essere messi in esecuzione,
// in ordine dal piu' vecchio al piu' recente;
// se ci sono task gia' in stato Scheduled oppure Running, restituisce null
// (oltre ad effettuare una verifica se questi ultimi sono in tale stato da
// troppo tempo)
// se invece ha estratto dei task pronti ad essere eseguiti, restituisce un
// object composto da:
// .oaRst_SchTasks_ToManage = recordset dei task pronti per essere eseguiti
// .bBlockQueueWhenTaskIsOnError = vale true se la procedura si deve interrompere
//                                 al primo task che va in errore
// ======================================================================
clu.func.FW.schtasks.GetNextWaitingTasks = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'saTaskTypesUID', defVal: null}, // contiene gli UID dei task a cui limitare la ricerca; se specificato, deve avere almeno un elemento
                            {id: 'sUpdateToScheduledIsManagedByClient', defVal: clu.cnst.checkbox.unchecked}, // 'T' indica che devono essere estratti i task in Scheduled
                                                                                                              // 'F' indica che devono essere estratti i task in Waiting
                            {id: 'nMaxResults', defVal: null},
                            {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG} // UID chiamante, relativo alla FW_Func_VerboseDebug
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                      sTitle: 'clu.func.FW.schtasks.GetNextWaitingTasks',
                      sMsg: 'begin'
                          + '; _P.saTaskTypesUID = [' + _P.saTaskTypesUID + ']'
                          + '; _P.sUpdateToScheduledIsManagedByClient = ' + _P.sUpdateToScheduledIsManagedByClient
                          + '; _P.nMaxResults = ' + _P.nMaxResults});
  
  // -------------------------------------------------------
  // init di alcune variabili
  // -------------------------------------------------------
  _L.bBlockQueueWhenTaskIsOnError = false;
  _L.bQueueIsManuallyBlocked = false;
  
  // -------------------------------------------------------
  // verifico se limitare estrazione ad alcuni tipi di task
  // -------------------------------------------------------
  _L.naIdTaskTypes = null;
  _L.saTaskTypesUID = _P.saTaskTypesUID;
  if (_L.saTaskTypesUID == null)
  {
    _L.saTaskTypesUID = new Array();
  }
  else
  {
    // -------------------------------------------------------
    // verifica correttezza parametri
    // -------------------------------------------------------
    if (_L.saTaskTypesUID.length < 1)
    {
      clu.func.FW.debug.logExecution('ERROR',
                                     'clu.func.FW.schtasks.GetNextWaitingTasks',
                                     'parameter _P.saTaskTypesUID, if specified, must contain at least 1 element');
      clu.func.FW.common.throwExc(clu.func.FW.common.getLbl('Eccezione non gestita. Contattare l\'amministratore di sistema.'));
    }
    
    // -------------------------------------------------------
    // estraggo internal ID numerico (e altre proprieta')
    // dai task type
    // -------------------------------------------------------
    _L.naIdTaskTypes = new Array();
    for (_L.iCount_TaskType = 0; _L.iCount_TaskType < _L.saTaskTypesUID.length; _L.iCount_TaskType++)
    {
      _L.oMap_Rec_TaskType = clu.func.FW.schtasks.LoadTaskType({sTaskTypeUID: _L.saTaskTypesUID[_L.iCount_TaskType]});
      // -------------------------------------------------------
      _L.naIdTaskTypes.push(_L.oMap_Rec_TaskType[clu.tab.FW.ScheduledTaskType.fields.id.id].sValue);
      // -------------------------------------------------------
      if (_L.oMap_Rec_TaskType[clu.tab.FW.ScheduledTaskType.fields.BlockQueueWhenTaskIsOnError.id].sValue == clu.cnst.checkbox.checked)
      {
        _L.bBlockQueueWhenTaskIsOnError = true;
      }
      // -------------------------------------------------------
      if (_L.oMap_Rec_TaskType[clu.tab.FW.ScheduledTaskType.fields.QueueIsManuallyBlocked.id].sValue == clu.cnst.checkbox.checked)
      {
        _L.bQueueIsManuallyBlocked = true;
      }
      // -------------------------------------------------------
    }
  }
  
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                      sTitle: 'clu.func.FW.schtasks.GetNextWaitingTasks',
                      sMsg: '_L.bBlockQueueWhenTaskIsOnError = ' + (_L.bBlockQueueWhenTaskIsOnError?'true':'false')
                          + '_L.bQueueIsManuallyBlocked = ' + (_L.bQueueIsManuallyBlocked?'true':'false')});
  
  // --------------------------------------------------------
  // se _L.bQueueIsManuallyBlocked = true, blocco l'esecuzione
  // --------------------------------------------------------
  if (_L.bQueueIsManuallyBlocked)
  {
    _L.sMessage = clu.func.FW.common.getLbl({sLbl: 'Non e\' possibile eseguire alcun ulteriore task, perche\' la coda e\' stata bloccata manualmente per uno o piu\' dei seguenti tipi di task: __X__ (__Y__).',
                                             sReplace_X: _L.naIdTaskTypes.join(','),
                                             sReplace_Y: _L.saTaskTypesUID.join(',')})
    try
    {
      clu.func.FW.email.sendEmailToAdmins({sSubject: '[TASK ' + _L.saTaskTypesUID.join(',') + '] errore nell\'inizializzazione della procedura per l\'esecuzione dei task con id = [' + _L.naIdTaskTypes.join(',') + ']',
                                           sMessage: _L.sMessage,
                                           sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});
    } catch (oExc) {
      // do nothing
    }
    clu.func.FW.common.throwExc(_L.sMessage);
  }
  
  // --------------------------------------------------------
  // se _L.bBlockQueueWhenTaskIsOnError = true, verifico se
  // ci sono task in errore
  // --------------------------------------------------------
  if (_L.bBlockQueueWhenTaskIsOnError)
  {
    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                        sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                        sTitle: 'clu.func.FW.schtasks.GetNextWaitingTasks',
                        sMsg: 'extracting tasks in error status: retrieving tasks in status = "' + clu.tab.FW.ScheduledTask.fields.Status.values.Error + '"'});
    _L.oaRstSchTasks_Error = clu.tab.FW.ScheduledTask.proxy.getRecord({sStatus: clu.tab.FW.ScheduledTask.fields.Status.values.Error,
                                                                       nIdTaskType: _L.naIdTaskTypes});
    if (_L.oaRstSchTasks_Error.length > 0)
    {
      _L.sMessage = clu.func.FW.common.getLbl({sLbl: 'Non e\' possibile eseguire alcun ulteriore task, perche\' esistono __X__ task in stato di errore dei seguenti tipi: __Y__ (__Z__).',
                                               sReplace_X: _L.oaRstSchTasks_Error.length,
                                               sReplace_Y: _L.naIdTaskTypes.join(','),
                                               sReplace_Z: _L.saTaskTypesUID.join(',')})
      try
      {
        clu.func.FW.email.sendEmailToAdmins({sSubject: '[TASK ' + _L.saTaskTypesUID.join(',') + '] errore nell\'inizializzazione della procedura per l\'esecuzione dei task con id = [' + _L.naIdTaskTypes.join(',') + ']',
                                             sMessage: _L.sMessage,
                                             sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});
      } catch (oExc) {
        // do nothing
      }
      clu.func.FW.common.throwExc(_L.sMessage);
    }
  }
  
  // -------------------------------------------------------
  // verifico se ci sono task in stati per cui non e' possibile
  // fare azioni sui task in waiting
  // -------------------------------------------------------
  _L.saBlockingStatuses = [clu.tab.FW.ScheduledTask.fields.Status.values.Running];
  if (_P.sUpdateToScheduledIsManagedByClient != clu.cnst.checkbox.checked)
  {
    _L.saBlockingStatuses.push(clu.tab.FW.ScheduledTask.fields.Status.values.Scheduled);
  }
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                      sTitle: 'clu.func.FW.schtasks.GetNextWaitingTasks',
                      sMsg: 'checking blocking statuses: [' + _L.saBlockingStatuses + ']'});
  for (_L.iCount_Status = 0; _L.iCount_Status < _L.saBlockingStatuses.length; _L.iCount_Status++)
  {
    _L.sStatusToCheck = _L.saBlockingStatuses[_L.iCount_Status];
    
    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                        sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                        sTitle: 'clu.func.FW.schtasks.GetNextWaitingTasks',
                        sMsg: 'extracting tasks that can block execution: retrieving tasks in status = "' + _L.sStatusToCheck + '"'});
    // -------------------------------------------------------
    // estrazione scheduled tasks in stato _L.sStatusToCheck
    // -------------------------------------------------------
    _L.oaRstSchTasks_Blocking = clu.tab.FW.ScheduledTask.proxy.getRecord({sStatus: _L.sStatusToCheck,
                                                                          nIdTaskType: _L.naIdTaskTypes});
    if (_L.oaRstSchTasks_Blocking.length > 0)
    {
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                          sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                          sTitle: 'clu.func.FW.schtasks.GetNextWaitingTasks',
                          sMsg: 'trovati ' + _L.oaRstSchTasks_Blocking.length + ' task in stato "' + _L.sStatusToCheck + '"'});
  
      _L.nMaxMinutiEsecuzione = 6;
      _L.naIdTask = new Array();
      for (_L.iCount_Task = 0; _L.iCount_Task < _L.oaRstSchTasks_Blocking.length; _L.iCount_Task++)
      {
        _L.naIdTask.push(_L.oaRstSchTasks_Blocking[_L.iCount_Task].getId());
  
        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                            sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                            sTitle: 'clu.func.FW.schtasks.GetNextWaitingTasks',
                            sMsg: 'verifico se task con id = ' + _L.oaRstSchTasks_Blocking[_L.iCount_Task].getId() + ' e\' in esecuzione da piu\' di ' + _L.nMaxMinutiEsecuzione + ' minuti'});

        // -------------------------------------------------------
        // per ognuo dei task in stato _L.sStatusToCheck => se e' da piu'
        // di tot minuti in tale stato, manda una mail all'admin
        // -------------------------------------------------------
        _L.sIdFieldDateToExtract = null;
        if (_L.sStatusToCheck == clu.tab.FW.ScheduledTask.fields.Status.values.Scheduled)
        {
          _L.sIdFieldDateToExtract = clu.tab.FW.ScheduledTask.fields.ScheduledDateTime_UTC_ISO8601.id;
        }
        else if (_L.sStatusToCheck == clu.tab.FW.ScheduledTask.fields.Status.values.Running)
        {
          _L.sIdFieldDateToExtract = clu.tab.FW.ScheduledTask.fields.StartedDateTime_UTC_ISO8601.id;
        }
        if (_L.sIdFieldDateToExtract == null)
        {
          clu.func.FW.debug.logExecution('ERROR',
                                         'clu.func.FW.schtasks.GetNextWaitingTasks',
                                         'unable to map date field to extract for status = "' + _L.sStatusToCheck + '"');
          clu.func.FW.common.throwExc(clu.func.FW.common.getLbl('Eccezione non gestita. Contattare l\'amministratore di sistema.'));
        }
        _L.sDataOra_Inizio = _L.oaRstSchTasks_Blocking[_L.iCount_Task].getValue(_L.sIdFieldDateToExtract);
        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                            sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                            sTitle: 'clu.func.FW.schtasks.GetNextWaitingTasks',
                            sMsg: '_L.oaRstSchTasks_Blocking[_L.iCount_Task].getValue("' + _L.sIdFieldDateToExtract + '") = ' + _L.sDataOra_Inizio});
        _L.oDataOra_Inizio = clu.func.FW.datetime.parseUTC_ISO8601({sStringDate: _L.sDataOra_Inizio});
        _L.oDataLimite = clu.func.FW.datetime.add({oDate: _L.oDataOra_Inizio,
                                                   nMinutes: _L.nMaxMinutiEsecuzione});
        if (_L.oDataLimite < new Date())
        {
          _L.sMsg = 'ATTENZIONE: task in stato "' + _L.sStatusToCheck + '" da piu\' di ' + _L.nMaxMinutiEsecuzione + ' minuti (id = ' + _L.oaRstSchTasks_Blocking[_L.iCount_Task].getId() + ')';
          clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                              sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                              sTitle: 'clu.func.FW.schtasks.GetNextWaitingTasks',
                              sMsg: _L.sMsg});
          clu.func.FW.email.sendEmailToAdmins({sSubject: '[TASK ' + _L.saTaskTypesUID.join(',') + '] ' + _L.sMsg,
                                               sMessage: _L.sMsg,
                                               sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});
        }
      }
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                          sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                          sTitle: 'clu.func.FW.schtasks.GetNextWaitingTasks',
                          sMsg: 'uscita forzata: esistono i seguenti task in stato "' + _L.sStatusToCheck + '": ' + _L.naIdTask.join()});
  
      // -------------------------------------------------------
      // ci sono task in stato bloccante => return senza fare nulla
      // -------------------------------------------------------
      return null;
    }
  }
  
  // -------------------------------------------------------
  // estrazione e schedulazione scheduled tasks in stato
  // Scheduled (oppure in stato Waiting se
  // _P.sUpdateToScheduledIsManagedByClient = 'T')
  // -------------------------------------------------------
  //_L.oMapIdColonneOrderBy = new Object();
  //_L.oMapIdColonneOrderBy[clu.tab.FW.ScheduledTask.fields.DateCreated.id] = 'ASC';
  //_L.oMapIdColonneOrderBy[clu.tab.FW.ScheduledTask.fields.id.id] = 'ASC';
  _L.sStatus_SearchFor = clu.tab.FW.ScheduledTask.fields.Status.values.Scheduled;
  if (_P.sUpdateToScheduledIsManagedByClient == clu.cnst.checkbox.checked)
  {
    _L.sStatus_SearchFor = clu.tab.FW.ScheduledTask.fields.Status.values.Waiting;
  }
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                      sTitle: 'clu.func.FW.schtasks.GetNextWaitingTasks',
                      sMsg: 'extracting tasks to be managed: retrieving tasks in status = "' + _L.sStatus_SearchFor + '"'});
  _L.oaRst_SchTasks_ToManage = clu.tab.FW.ScheduledTask.proxy.getRecord({sStatus: _L.sStatus_SearchFor,
                                                                         nIdTaskType: _L.naIdTaskTypes,
                                                                         sSavedSearchId: clu.search.FW.ScheduledTask_AscendingQueue.id,
                                                                         nMaxResults: _P.nMaxResults
                                                                         // oMapIdColonneOrderBy: _L.oMapIdColonneOrderBy
                                                                         });
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                      sTitle: 'clu.func.FW.schtasks.GetNextWaitingTasks',
                      sMsg: 'end; trovati ' + _L.oaRst_SchTasks_ToManage.length + ' task in stato "' + _L.sStatus_SearchFor + '"'});
  
  return {
    bBlockQueueWhenTaskIsOnError: _L.bBlockQueueWhenTaskIsOnError,
    oaRst_SchTasks_ToManage: _L.oaRst_SchTasks_ToManage
  };
}

// ======================================================================
// restituisce il numero dei task che ha schedulato o eseguito
// ======================================================================
clu.func.FW.schtasks.ManageWaitingTasks = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oaAggregateTasks_Data'}, // vedi membro .oaAggregateTasks_Data del valore di ritorno della funzione
                                                           // clu.func.FW.schtasks.buildAggregatesStruct
                            {id: 'bBlockQueueWhenTaskIsOnError'}, // se vale true, la procedura si deve interrompere
                                                                  // al primo task che va in errore
                            {id: 'bSchedule'}, // se vale true, i task vengono solo schedulati, altrimenti vengono eseguiti
                            {id: 'oaCallbackDescr_RunTask', defVal: null}, // NOTA: se _P.bSchedule = false, il parametro e' obbligatorio.
                                                                           // array di oggetti che contiene le informazioni necessarie per lanciare la
                                                                           // sequenza di callback di esecuzione per ogni task (o aggregate di task);
                                                                           // ogni elemento dell'array e' composto da:
                                                                           //   .bAbbregate = deve valere true se la callback deve essere lanciata una sola
                                                                           //                 volta per tutti i task nell'aggregate corrente, false se deve
                                                                           //                 essere chiamata singolarmente per ogni task
                                                                           //   .oCallback = funzione di callback da lanciare
                                                                           //                A - se .bAbbregate = false, deve esporre i seguenti parametri:
                                                                           //                       - nIdTask = id del task per cui e' chiamata l'esecuzione
                                                                           //                       - oTaskParams = oggetto contenente i parametri gia' deserializzati del task
                                                                           //                       - sVerboseDebug_UIDCaller = UID chiamante, relativo alla FW_Func_VerboseDebug
                                                                           //                B - se .bAbbregate = true, deve esporre i seguenti parametri:
                                                                           //                       - naIdTask = array degli ID task, nell'ordine in cui devono essere eseguiti
                                                                           //                       - oMap_TaskParams = hashtable delle accoppiate id / parametri dei task dell'aggregate
                                                                           //                                           per cui e' chiamata l'esecuzione
                                                                           //                       - sVerboseDebug_UIDCaller = UID chiamante, relativo alla FW_Func_VerboseDebug
                                                                           //                la funzione deve restituire un object composto dai seguenti membri:
                                                                           //                  .sStatus = stato dell'esecuzione (una delle costanti clu.tab.FW.ScheduledTask.fields.Status.values.*)
                                                                           //                  .sLogMessage = log restituito dall'esecuzione, da memorizzare sul task
                                                                           //                NOTA: se lo status restituito dalla callback e' Error, allora abbiamo due situazioni:
                                                                           //                      A - se .bAbbregate = false, il task corrente viene impostato a Error
                                                                           //                          e rimosso dall'aggregate corrente, che continua la sua esecuzione
                                                                           //                      B - se .bAbbregate = true, tutti i task nell'aggregate corrente vengono
                                                                           //                          impostati a Error e si passa all'aggregate successivo
                            {id: 'oCallback_CheckTasksToBeExecuted', defVal: null}, // callback che viene chiamata una volta all'inizio dell'esecuzione di ogni aggregate, per verificare quali task
                                                                                    // devono effettivamente essere eseguiti; deve esporre i seguenti parametri:
                                                                                    //      - naIdTask = array degli ID task, nell'ordine in cui devono essere eseguiti
                                                                                    //      - oMap_TaskParams = hashtable delle accoppiate id / parametri dei task dell'aggregate
                                                                                    //                          per cui e' chiamata l'esecuzione
                                                                                    //      - sVerboseDebug_UIDCaller = UID chiamante, relativo alla FW_Func_VerboseDebug
                                                                                    // deve restituire un array contenente gli id dei task che devono effettivamente essere eseguiti;
                                                                                    // se non viene specificata, vengono eseguiti tutti i task dell'aggregate
                            {id: 'oCallback_AfterRun', defVal: null}, // callback che viene chiamata una volta alla fine dell'esecuzione di ogni aggregate;
                                                                      // deve esporre i seguenti parametri:
                                                                      //      - naIdTask = array degli ID task, nell'ordine in cui devono essere eseguiti
                                                                      //      - oMap_TaskParams = hashtable delle accoppiate id / parametri dei task dell'aggregate
                                                                      //                          per cui e' chiamata l'esecuzione
                                                                      //      - oMap_ReturnStatus = hashtable contenente gli stati dei task dell'aggregate, composta da:
                                                                      //                            - chiave = id task
                                                                      //                            - valore = oggetto restituito dall'esecuzione del task (contenente status e log message)
                                                                      //      - sVerboseDebug_UIDCaller = UID chiamante, relativo alla FW_Func_VerboseDebug
                            {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG} // UID chiamante, relativo alla FW_Func_VerboseDebug
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                      sTitle: 'clu.func.FW.schtasks.ManageWaitingTasks',
                      sMsg: 'begin'
                          + '; _P.oaAggregateTasks_Data.length = ' + _P.oaAggregateTasks_Data.length
                          + '; _P.bBlockQueueWhenTaskIsOnError = ' + (_P.bBlockQueueWhenTaskIsOnError?'true':'false')
                          + '; _P.bSchedule = ' + (_P.bSchedule?'true':'false')});
  
  if (_P.bSchedule)
  {
    clu.func.FW.common.throwExc('clu.func.FW.schtasks.ManageWaitingTasks - unimplemented - il parametro _P.bSchedule = true non e\' attualmente gestito');
  }
  if (_P.bBlockQueueWhenTaskIsOnError)
  {
    if (_P.oaAggregateTasks_Data.length > 1)
    {
      clu.func.FW.common.throwExc('clu.func.FW.schtasks.ManageWaitingTasks - unimplemented - il parametro _P.bBlockQueueWhenTaskIsOnError = true non e\' attualmente gestito');
    }
    if (_P.oaAggregateTasks_Data.length == 1)
    {
      if (_P.oaAggregateTasks_Data[0].naIdTask.length > 1)
      {
        clu.func.FW.common.throwExc('clu.func.FW.schtasks.ManageWaitingTasks - unimplemented - il parametro _P.bBlockQueueWhenTaskIsOnError = true non e\' attualmente gestito');
      }
    }
  }
  
  // -------------------------------------------------------
  // init variabili
  // -------------------------------------------------------
  _L.nTaskGestiti = 0;
  
  // -------------------------------------------------------
  // loop sugli aggregate per l'esecuzione effettiva
  // -------------------------------------------------------
  for (_L.iCount_Aggregate = 0; _L.iCount_Aggregate < _P.oaAggregateTasks_Data.length; _L.iCount_Aggregate++)
  {
    _L.oSchTasks_CurrAggregate__COMPLETE = _P.oaAggregateTasks_Data[_L.iCount_Aggregate];
    
    // -------------------------------------------------------
    // se richiesto, chiamo callback per verificare quali task
    // devono effettivamente essere eseguiti
    // -------------------------------------------------------
    if (_P.oCallback_CheckTasksToBeExecuted != null)
    {
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                          sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                          sTitle: 'clu.func.FW.schtasks.ManageWaitingTasks',
                          sMsg: 'verifico tramite _P.oCallback_CheckTasksToBeExecuted quali task devono essere effettivamente eseguiti'});
      _L.naIdTasks_ToExecute = _P.oCallback_CheckTasksToBeExecuted({naIdTask: _L.oSchTasks_CurrAggregate__COMPLETE.naIdTask,
                                                                    oMap_TaskParams: _L.oSchTasks_CurrAggregate__COMPLETE.oMap_TaskParams,
                                                                    sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                          sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                          sTitle: 'clu.func.FW.schtasks.ManageWaitingTasks',
                          sMsg: 'valore restituito da _P.oCallback_CheckTasksToBeExecuted: _L.naIdTasks_ToExecute = [' + _L.naIdTasks_ToExecute + ']'});
      _L.oSchTasks_CurrAggregate__OLD = _L.oSchTasks_CurrAggregate__COMPLETE;
      _L.oSchTasks_CurrAggregate__COMPLETE = {naIdTask: [],
                                              oMap_TaskParams: {}};
      for (_L.iCount_Task = 0; _L.iCount_Task < _L.oSchTasks_CurrAggregate__OLD.naIdTask.length; _L.iCount_Task++)
      {
        _L.nIdTask_ToCheck = _L.oSchTasks_CurrAggregate__OLD.naIdTask[_L.iCount_Task];
        if (clu.func.FW.array.indexOf(_L.naIdTasks_ToExecute, _L.nIdTask_ToCheck) >= 0)
        {
          _L.oSchTasks_CurrAggregate__COMPLETE.naIdTask.push(_L.nIdTask_ToCheck);
          _L.oSchTasks_CurrAggregate__COMPLETE.oMap_TaskParams[_L.nIdTask_ToCheck] = _L.oSchTasks_CurrAggregate__OLD.oMap_TaskParams[_L.nIdTask_ToCheck];
        }
      }
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                          sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                          sTitle: 'clu.func.FW.schtasks.ManageWaitingTasks',
                          sMsg: 'risultato finale dopo _P.oCallback_CheckTasksToBeExecuted: _L.oSchTasks_CurrAggregate__COMPLETE = ' + clu.func.FW.debug.dumpProps({oObj: _L.oSchTasks_CurrAggregate__COMPLETE})});
    }
    
    // -------------------------------------------------------
    // verifico se nell'aggregate corrente ci sono task da eseguire
    // -------------------------------------------------------
    if (_L.oSchTasks_CurrAggregate__COMPLETE.naIdTask.length <= 0)
    {
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                          sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                          sTitle: 'clu.func.FW.schtasks.ManageWaitingTasks',
                          sMsg: 'nell\'aggregate corrente non ci sono task da gestire, passo a quello successivo'});
      continue;
    }
    
    // -------------------------------------------------------
    // init mappa dei return status per aggregate corrente
    // -------------------------------------------------------
    _L.oMap_ReturnStatus_CurrAggregate = {};
    
    // -------------------------------------------------------
    // cambio stato task a Running
    // -------------------------------------------------------
    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                        sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                        sTitle: 'clu.func.FW.schtasks.ManageWaitingTasks',
                        sMsg: 'cambio stato a running per i task dell\'aggregate corrente'});
    for (_L.iCount_Task = 0; _L.iCount_Task < _L.oSchTasks_CurrAggregate__COMPLETE.naIdTask.length; _L.iCount_Task++)
    {
      clu.func.FW.schtasks.updateTask({nIdTask: _L.oSchTasks_CurrAggregate__COMPLETE.naIdTask[_L.iCount_Task],
                                       sStatus: clu.tab.FW.ScheduledTask.fields.Status.values.Running,
                                       sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});
    }
    _L.nTaskGestiti = _L.nTaskGestiti + _L.oSchTasks_CurrAggregate__COMPLETE.naIdTask.length;
    
    // -------------------------------------------------------
    // loop su descrittori callback per aggregate corrente
    // -------------------------------------------------------
    for (_L.iCount_Callback = 0; _L.iCount_Callback < _P.oaCallbackDescr_RunTask.length; _L.iCount_Callback++)
    {
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                          sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                          sTitle: 'clu.func.FW.schtasks.ManageWaitingTasks',
                          sMsg: 'verifico quali task devono essere gestiti alla callback #' + (_L.iCount_Callback+1)});
      // -------------------------------------------------------
      // verifico quali task possono effettivamente ancora essere
      // eseguiti perche' non in errore
      // -------------------------------------------------------
      _L.oSchTasks_CurrAggregate__TO_BE_MANAGED = {naIdTask: [],
                                                   oMap_TaskParams: {}};
      for (_L.iCount_Task = 0; _L.iCount_Task < _L.oSchTasks_CurrAggregate__COMPLETE.naIdTask.length; _L.iCount_Task++)
      {
        _L.bTaskCanBeExecuted = false;
        if (typeof(_L.oMap_ReturnStatus_CurrAggregate[_L.oSchTasks_CurrAggregate__COMPLETE.naIdTask[_L.iCount_Task]]) != 'undefined')
        {
          if (_L.oMap_ReturnStatus_CurrAggregate[_L.oSchTasks_CurrAggregate__COMPLETE.naIdTask[_L.iCount_Task]].sStatus == clu.tab.FW.ScheduledTask.fields.Status.values.OK)
          {
            _L.bTaskCanBeExecuted = true;
          }
        }
        else
        {
          _L.bTaskCanBeExecuted = true;
        }
        if (_L.bTaskCanBeExecuted)
        {
          _L.oSchTasks_CurrAggregate__TO_BE_MANAGED.naIdTask.push(_L.oSchTasks_CurrAggregate__COMPLETE.naIdTask[_L.iCount_Task]);
          _L.oSchTasks_CurrAggregate__TO_BE_MANAGED.oMap_TaskParams[_L.oSchTasks_CurrAggregate__COMPLETE.naIdTask[_L.iCount_Task]] = _L.oSchTasks_CurrAggregate__COMPLETE.oMap_TaskParams[_L.oSchTasks_CurrAggregate__COMPLETE.naIdTask[_L.iCount_Task]];
        }
      }
      if (_L.oSchTasks_CurrAggregate__TO_BE_MANAGED.naIdTask.length <= 0)
      {
        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                            sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                            sTitle: 'clu.func.FW.schtasks.ManageWaitingTasks',
                            sMsg: 'non esistono piu\' task da poter eseguire alla callback #' + (_L.iCount_Callback+1)});
        break;
      }
      
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                          sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                          sTitle: 'clu.func.FW.schtasks.ManageWaitingTasks',
                          sMsg: 'posso proseguire ed eseguire callback #' + (_L.iCount_Callback+1)});
      _L.oCallbackDescr_RunTask = _P.oaCallbackDescr_RunTask[_L.iCount_Callback];
      if (_L.oCallbackDescr_RunTask.bAggregate)
      {
        // ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
        // ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
        // esecuzione callback su aggregate
        // ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
        // ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                            sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                            sTitle: 'clu.func.FW.schtasks.ManageWaitingTasks',
                            sMsg: 'sto per chiamare callback su aggregate con i seguenti ID task = [' + _L.oSchTasks_CurrAggregate__TO_BE_MANAGED.naIdTask + ']'});
        try {
          // -------------------------------------------------------
          // chiamo callback su aggregate
          // -------------------------------------------------------
          _L.oTaskReturnStruct_ToCheck = _L.oCallbackDescr_RunTask.oCallback({naIdTask: _L.oSchTasks_CurrAggregate__TO_BE_MANAGED.naIdTask,
                                                                              oMap_TaskParams: _L.oSchTasks_CurrAggregate__TO_BE_MANAGED.oMap_TaskParams,
                                                                              sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});
          clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                              sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                              sTitle: 'clu.func.FW.schtasks.ManageWaitingTasks',
                              sMsg: 'callback su aggregate, _L.oTaskReturnStruct_ToCheck = ' + clu.func.FW.debug.dumpProps({oObj: _L.oTaskReturnStruct_ToCheck})});
          
          // -------------------------------------------------------
          // verifico correttezza oggetto restituito
          // -------------------------------------------------------
          try
          {
            _L.oTaskReturnStruct = clu.func.FW.common.buildObjectStruct(_L.oTaskReturnStruct_ToCheck,
                                                                        new Array
                                                                        (
                                                                          {id: 'sStatus'},
                                                                          {id: 'sLogMessage'}
                                                                        ));
          } catch(oExc_CheckRetVal) {
            clu.func.FW.common.throwExc(clu.func.FW.common.getLbl({sLbl: 'La funzione di callback "__X__" ha restituito un valore inatteso.',
                                                                   sReplace_X: 'oCallback'})
                               + '\n' + clu.func.FW.common.getLbl({sLbl: 'Dettaglio errore: __X__',
                                                                   sReplace_X: clu.func.FW.common.exceptionToString(oExc_CheckRetVal)}));
          }
          
          // -------------------------------------------------------
          // aggiorno mappa degli stati per aggregate corrente
          // -------------------------------------------------------
          for (_L.iCount_Task = 0; _L.iCount_Task < _L.oSchTasks_CurrAggregate__TO_BE_MANAGED.naIdTask.length; _L.iCount_Task++)
          {
            _L.oMap_ReturnStatus_CurrAggregate[_L.oSchTasks_CurrAggregate__TO_BE_MANAGED.naIdTask[_L.iCount_Task]] = _L.oTaskReturnStruct;
          }
          
          // -------------------------------------------------------
          // verifico status restituito
          // -------------------------------------------------------
          switch (_L.oTaskReturnStruct.sStatus)
          {
            case clu.tab.FW.ScheduledTask.fields.Status.values.OK:
            case clu.tab.FW.ScheduledTask.fields.Status.values.Warning:
              // -------------------------------------------------------
              // stato OK o Warning: non faccio nulla
              // -------------------------------------------------------
              break;
          
            case clu.tab.FW.ScheduledTask.fields.Status.values.Error:
              // -------------------------------------------------------
              // loggo stato di errore e mando mail a admin
              // -------------------------------------------------------
              clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                  sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                  sTitle: 'clu.func.FW.schtasks.ManageWaitingTasks',
                                  sMsg: 'status di errore restituito durante la gestione di un aggregate: imposto status sui task'});
              _L.sExcMessage = 'returned log message: ' + _L.oTaskReturnStruct.sLogMessage;
              for (_L.iCount_Task = 0; _L.iCount_Task < _L.oSchTasks_CurrAggregate__TO_BE_MANAGED.naIdTask.length; _L.iCount_Task++)
              {
                _L.sExcSubject = 'error status returned while executing task with ID = ' + _L.oSchTasks_CurrAggregate__TO_BE_MANAGED.naIdTask[_L.iCount_Task];
                // -------------------------------------------------------
                // cambio stato task a Error
                // -------------------------------------------------------
                clu.func.FW.schtasks.updateTask({nIdTask: _L.oSchTasks_CurrAggregate__TO_BE_MANAGED.naIdTask[_L.iCount_Task],
                                                 sStatus: clu.tab.FW.ScheduledTask.fields.Status.values.Error,
                                                 sLogMsg: _L.sExcMessage,
                                                 sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});
          
                // -------------------------------------------------------
                // loggo eccezione e mando mail a admin
                // -------------------------------------------------------
                clu.func.FW.debug.logExecution('ERROR',
                                               'clu.func.FW.schtasks.ManageWaitingTasks',
                                               _L.sExcSubject + ' - ' + _L.sExcMessage);
                clu.func.FW.email.sendEmailToAdmins({sSubject: _L.sExcSubject,
                                                     sMessage: _L.sExcMessage,
                                                     sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});
              }
              break;
              
            default:
              // -------------------------------------------------------
              // resturn status non riconosciuto
              // -------------------------------------------------------
              clu.func.FW.debug.logExecution('ERROR',
                                             'clu.func.FW.schtasks.ManageWaitingTasks',
                                             'unhandled task return status = ' + _L.oTaskReturnStruct.sStatus);
              clu.func.FW.common.throwExc(clu.func.FW.common.getLbl('Eccezione non gestita. Contattare l\'amministratore di sistema.'));
              break;
          }
        } catch (oExc) {
          clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                              sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                              sTitle: 'clu.func.FW.schtasks.ManageWaitingTasks',
                              sMsg: 'eccezione non gestita durante la gestione di un aggregate: imposto status sui task'});
          
          _L.sExcMessage = 'exception details: ' + clu.func.FW.common.exceptionToString(oExc);
          // -------------------------------------------------------
          // aggiorno mappa degli stati per aggregate corrente e imposto
          // in stato di errore
          // -------------------------------------------------------
          for (_L.iCount_Task = 0; _L.iCount_Task < _L.oSchTasks_CurrAggregate__TO_BE_MANAGED.naIdTask.length; _L.iCount_Task++)
          {
            _L.oMap_ReturnStatus_CurrAggregate[_L.oSchTasks_CurrAggregate__TO_BE_MANAGED.naIdTask[_L.iCount_Task]] = {sStatus: clu.tab.FW.ScheduledTask.fields.Status.values.Error,
                                                                                                                      sLogMessage: _L.sExcMessage};
            _L.sExcSubject = 'unhandled exception while executing task with ID = ' + _L.oSchTasks_CurrAggregate__TO_BE_MANAGED.naIdTask[_L.iCount_Task];
            // -------------------------------------------------------
            // cambio stato task a Error
            // -------------------------------------------------------
            clu.func.FW.schtasks.updateTask({nIdTask: _L.oSchTasks_CurrAggregate__TO_BE_MANAGED.naIdTask[_L.iCount_Task],
                                             sStatus: clu.tab.FW.ScheduledTask.fields.Status.values.Error,
                                             sLogMsg: _L.sExcMessage,
                                             sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});
      
            // -------------------------------------------------------
            // loggo eccezione e mando mail a admin
            // -------------------------------------------------------
            clu.func.FW.debug.logExecution('ERROR',
                                           'clu.func.FW.schtasks.ManageWaitingTasks',
                                           _L.sExcSubject + ' - ' + _L.sExcMessage);
            clu.func.FW.email.sendEmailToAdmins({sSubject: _L.sExcSubject,
                                                 sMessage: _L.sExcMessage,
                                                 sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});
          }
        }
      }
      else
      {
        // ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
        // ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
        // esecuzione callback su singoli task
        // ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
        // ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                            sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                            sTitle: 'clu.func.FW.schtasks.ManageWaitingTasks',
                            sMsg: 'mi preparo ad eseguire callback su singoli task (length = ' + _L.oSchTasks_CurrAggregate__TO_BE_MANAGED.naIdTask.length + ')'});
        for (_L.iCount_Task = 0; _L.iCount_Task < _L.oSchTasks_CurrAggregate__TO_BE_MANAGED.naIdTask.length; _L.iCount_Task++)
        {
          _L.nIdTask = _L.oSchTasks_CurrAggregate__TO_BE_MANAGED.naIdTask[_L.iCount_Task];
          clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                              sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                              sTitle: 'clu.func.FW.schtasks.ManageWaitingTasks',
                              sMsg: 'sto per chiamare callback su task con ID = ' + _L.nIdTask});
          try {
            // -------------------------------------------------------
            // chiamo callback su singolo task
            // -------------------------------------------------------
            _L.oTaskReturnStruct_ToCheck = _L.oCallbackDescr_RunTask.oCallback({nIdTask: _L.nIdTask,
                                                                                oTaskParams: _L.oSchTasks_CurrAggregate__TO_BE_MANAGED.oMap_TaskParams[_L.nIdTask],
                                                                                sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});
            
            clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: 'clu.func.FW.schtasks.ManageWaitingTasks',
                                sMsg: 'callback su singolo task, _L.oTaskReturnStruct_ToCheck = ' + clu.func.FW.debug.dumpProps({oObj: _L.oTaskReturnStruct_ToCheck})});
            
            // -------------------------------------------------------
            // verifico correttezza oggetto restituito
            // -------------------------------------------------------
            try
            {
              _L.oTaskReturnStruct = clu.func.FW.common.buildObjectStruct(_L.oTaskReturnStruct_ToCheck,
                                                                          new Array
                                                                          (
                                                                            {id: 'sStatus'},
                                                                            {id: 'sLogMessage'}
                                                                          ));
            } catch(oExc_CheckRetVal) {
              clu.func.FW.common.throwExc(clu.func.FW.common.getLbl({sLbl: 'La funzione di callback "__X__" ha restituito un valore inatteso.',
                                                                     sReplace_X: 'oCallback'})
                                 + '\n' + clu.func.FW.common.getLbl({sLbl: 'Dettaglio errore: __X__',
                                                                     sReplace_X: clu.func.FW.common.exceptionToString(oExc_CheckRetVal)}));
            }
            
            // -------------------------------------------------------
            // aggiorno mappa degli stati per task corrente
            // -------------------------------------------------------
            _L.oMap_ReturnStatus_CurrAggregate[_L.nIdTask] = _L.oTaskReturnStruct;
            
            // -------------------------------------------------------
            // verifico status restituito
            // -------------------------------------------------------
            switch (_L.oTaskReturnStruct.sStatus)
            {
              case clu.tab.FW.ScheduledTask.fields.Status.values.OK:
              case clu.tab.FW.ScheduledTask.fields.Status.values.Warning:
                // -------------------------------------------------------
                // stato OK o Warning: non faccio nulla
                // -------------------------------------------------------
                break;
            
              case clu.tab.FW.ScheduledTask.fields.Status.values.Error:
                // -------------------------------------------------------
                // loggo stato di errore e mando mail a admin
                // -------------------------------------------------------
                clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                    sTitle: 'clu.func.FW.schtasks.ManageWaitingTasks',
                                    sMsg: 'status di errore restituito durante la gestione di un task: imposto status'});
                _L.sExcMessage = 'returned log message: ' + _L.oTaskReturnStruct.sLogMessage;
                _L.sExcSubject = 'error status returned while executing task with ID = ' + _L.nIdTask;
                // -------------------------------------------------------
                // cambio stato task a Error
                // -------------------------------------------------------
                clu.func.FW.schtasks.updateTask({nIdTask: _L.nIdTask,
                                                 sStatus: clu.tab.FW.ScheduledTask.fields.Status.values.Error,
                                                 sLogMsg: _L.sExcMessage,
                                                 sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});
          
                // -------------------------------------------------------
                // loggo eccezione e mando mail a admin
                // -------------------------------------------------------
                clu.func.FW.debug.logExecution('ERROR',
                                               'clu.func.FW.schtasks.ManageWaitingTasks',
                                               _L.sExcSubject + ' - ' + _L.sExcMessage);
                clu.func.FW.email.sendEmailToAdmins({sSubject: _L.sExcSubject,
                                                     sMessage: _L.sExcMessage,
                                                     sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});
                break;
                
              default:
                // -------------------------------------------------------
                // resturn status non riconosciuto
                // -------------------------------------------------------
                clu.func.FW.debug.logExecution('ERROR',
                                               'clu.func.FW.schtasks.ManageWaitingTasks',
                                               'unhandled task return status = ' + _L.oTaskReturnStruct.sStatus);
                clu.func.FW.common.throwExc(clu.func.FW.common.getLbl('Eccezione non gestita. Contattare l\'amministratore di sistema.'));
                break;
            }
          } catch (oExc) {
            clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: 'clu.func.FW.schtasks.ManageWaitingTasks',
                                sMsg: 'eccezione non gestita durante la gestione di un task: imposto status'});
            
            _L.sExcMessage = 'exception details: ' + clu.func.FW.common.exceptionToString(oExc);
            // -------------------------------------------------------
            // aggiorno mappa degli stati per task corrente e imposto
            // in stato di errore
            // -------------------------------------------------------
            _L.oMap_ReturnStatus_CurrAggregate[_L.nIdTask] = {sStatus: clu.tab.FW.ScheduledTask.fields.Status.values.Error,
                                                              sLogMessage: _L.sExcMessage};
            _L.sExcSubject = 'unhandled exception while executing task with ID = ' + _L.nIdTask;
            // -------------------------------------------------------
            // cambio stato task a Error
            // -------------------------------------------------------
            clu.func.FW.schtasks.updateTask({nIdTask: _L.nIdTask,
                                             sStatus: clu.tab.FW.ScheduledTask.fields.Status.values.Error,
                                             sLogMsg: _L.sExcMessage,
                                             sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});
      
            // -------------------------------------------------------
            // loggo eccezione e mando mail a admin
            // -------------------------------------------------------
            clu.func.FW.debug.logExecution('ERROR',
                                           'clu.func.FW.schtasks.ManageWaitingTasks',
                                           _L.sExcSubject + ' - ' + _L.sExcMessage);
            clu.func.FW.email.sendEmailToAdmins({sSubject: _L.sExcSubject,
                                                 sMessage: _L.sExcMessage,
                                                 sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});
          }
        }
      }
    }
    
    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                        sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                        sTitle: 'clu.func.FW.schtasks.ManageWaitingTasks',
                        sMsg: 'terminata l\'esecuzione dell\'aggregate corrente, verifico _L.oMap_ReturnStatus_CurrAggregate = ' + clu.func.FW.debug.dumpProps({oObj: _L.oMap_ReturnStatus_CurrAggregate})});
    
    // -------------------------------------------------------
    // eseguo ultimo loop su aggregate per impostare lo stato
    // sui task che non sono ancora stati aggiornati
    // -------------------------------------------------------
    for (_L.iCount_Task = 0; _L.iCount_Task < _L.oSchTasks_CurrAggregate__COMPLETE.naIdTask.length; _L.iCount_Task++)
    {
      _L.nIdTask = _L.oSchTasks_CurrAggregate__COMPLETE.naIdTask[_L.iCount_Task];
      if (typeof(_L.oMap_ReturnStatus_CurrAggregate[_L.nIdTask]) == 'undefined')
      {
        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                            sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                            sTitle: 'clu.func.FW.schtasks.ManageWaitingTasks',
                            sMsg: 'impossibile estrarre lo stato per il task con id = "' + _L.nIdTask + '": imposto status a Error'});
        
        _L.sExcMessage = 'exception details: unable to extract a return status for the task';
        // -------------------------------------------------------
        // aggiorno mappa degli stati per task corrente e imposto
        // in stato di errore
        // -------------------------------------------------------
        _L.oMap_ReturnStatus_CurrAggregate[_L.nIdTask] = {sStatus: clu.tab.FW.ScheduledTask.fields.Status.values.Error,
                                                          sLogMessage: _L.sExcMessage};
        _L.sExcSubject = 'unhandled exception while executing task with ID = ' + _L.nIdTask;
  
        // -------------------------------------------------------
        // loggo eccezione e mando mail a admin
        // -------------------------------------------------------
        clu.func.FW.debug.logExecution('ERROR',
                                       'clu.func.FW.schtasks.ManageWaitingTasks',
                                       _L.sExcSubject + ' - ' + _L.sExcMessage);
        clu.func.FW.email.sendEmailToAdmins({sSubject: _L.sExcSubject,
                                             sMessage: _L.sExcMessage,
                                             sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});
        
        // -------------------------------------------------------
        // aggiorno mappa con stato task corrente
        // -------------------------------------------------------
        _L.oMap_ReturnStatus_CurrAggregate[_L.nIdTask] = {
          sStatus: clu.tab.FW.ScheduledTask.fields.Status.values.Error,
          sLogMessage: _L.sExcMessage
        };
        
        // -------------------------------------------------------
        // cambio stato task a Error
        // -------------------------------------------------------
        clu.func.FW.schtasks.updateTask({nIdTask: _L.nIdTask,
                                         sStatus: _L.oMap_ReturnStatus_CurrAggregate[_L.nIdTask].sStatus,
                                         sLogMsg: _L.oMap_ReturnStatus_CurrAggregate[_L.nIdTask].sLogMessage,
                                         sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});
      }
      else
      {
        if (_L.oMap_ReturnStatus_CurrAggregate[_L.nIdTask].sStatus != clu.tab.FW.ScheduledTask.fields.Status.values.Error)
        {
          // -------------------------------------------------------
          // aggiorno stato task
          // -------------------------------------------------------
          clu.func.FW.schtasks.updateTask({nIdTask: _L.nIdTask,
                                           sStatus: _L.oMap_ReturnStatus_CurrAggregate[_L.nIdTask].sStatus,
                                           sLogMsg: _L.oMap_ReturnStatus_CurrAggregate[_L.nIdTask].sLogMessage,
                                           sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});
        }
      }
    }
    
    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                        sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                        sTitle: 'clu.func.FW.schtasks.ManageWaitingTasks',
                        sMsg: 'verificato _L.oMap_ReturnStatus_CurrAggregate, controllo se esiste callback after run (type="' + typeof(_P.oCallback_AfterRun) + '")'});
    
    if (_P.oCallback_AfterRun != null)
    {
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                          sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                          sTitle: 'clu.func.FW.schtasks.ManageWaitingTasks',
                          sMsg: 'chiamo callback after run per aggregate corrente'});
      _P.oCallback_AfterRun({naIdTask: _L.oSchTasks_CurrAggregate__COMPLETE.naIdTask,
                             oMap_TaskParams: _L.oSchTasks_CurrAggregate__COMPLETE.oMap_TaskParams,
                             oMap_ReturnStatus: _L.oMap_ReturnStatus_CurrAggregate,
                             sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});
    }
  }
  
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                      sTitle: 'clu.func.FW.schtasks.ManageWaitingTasks',
                      sMsg: 'end; number of tasks that were succesfully managed = ' + _L.nTaskGestiti});
  
  return _L.nTaskGestiti;
}

// ======================================================================
// aggiorna lo stato del task (tabella [FW] Sch Task) come da parametri
// ======================================================================
clu.func.FW.schtasks.updateTask = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'nIdTask'}, // id del task da aggiornare
                            {id: 'sStatus'}, // stato a cui aggiornarlo
                            {id: 'sLogMsg', defVal: null}, // eventuale messaggio di log da impostare
                            {id: 'oParamStruct', defVal: null}, // struttura parametri da serializzare all'interno del task; se null non viene aggiornata
                            {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG} // UID chiamante, relativo alla FW_Func_VerboseDebug
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                      sTitle: 'clu.func.FW.schtasks.updateTask',
                      sMsg: 'begin'
                          + '; _P.nIdTask = ' + _P.nIdTask
                          + '; _P.sStatus = ' + _P.sStatus
                          + '; _P.sLogMsg = ' + _P.sLogMsg
                          + '; _P.oParamStruct = ' + _P.oParamStruct});
  
  // ----------------------------------------------------------------------------------------
  _L.oRec = nlapiLoadRecord(clu.tab.FW.ScheduledTask.id, _P.nIdTask);
  _L.oRec.setFieldValue(clu.tab.FW.ScheduledTask.fields.Status.id,
                        _P.sStatus);
  // ----------------------------------------------------------------------------------------
  if (_P.sLogMsg != null)
  {
    _L.oRec.setFieldValue(clu.tab.FW.ScheduledTask.fields.LogMessage.id,
                          _P.sLogMsg);
  }
  // ----------------------------------------------------------------------------------------
  if (_P.oParamStruct != null)
  {
    // -------------------------------------------------------
    // splitto i parametri serializzati
    // -------------------------------------------------------
    _L.sSerializedParams = clu.func.FW.serialization.serialize(_P.oParamStruct);
    _L.saSerializedParamsParts = new Array('', '', '', '', '');
    _L.nMaximumAcceptedLength = (_L.saSerializedParamsParts.length * 100000);
    if (_L.sSerializedParams.length > _L.nMaximumAcceptedLength)
    {
      clu.func.FW.debug.logExecution('ERROR',
                                     'clu.func.FW.schtasks.updateTask',
                                     '_L.sSerializedParams.length (= ' + _L.sSerializedParams.length + ') is greater than maximum accepted length (= ' + _L.nMaximumAcceptedLength + ')');
      clu.func.FW.common.throwExc(clu.func.FW.common.getLbl('Eccezione non gestita. Contattare l\'amministratore di sistema.'));
    }
    _L.nSerializedParamsFilledParts = 0;
    for (_L.iCount_Parts = 0; _L.iCount_Parts < _L.saSerializedParamsParts.length; _L.iCount_Parts++)
    {
      if (_L.sSerializedParams.length > (_L.iCount_Parts * 100000))
      {
        _L.nSerializedParamsFilledParts++;
        _L.saSerializedParamsParts[_L.iCount_Parts] = _L.sSerializedParams.substr((_L.iCount_Parts * 100000), 100000)
      }
    }
  
    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                        sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                        sTitle: 'clu.func.FW.schtasks.updateTask',
                        sMsg: '_L.nSerializedParamsFilledParts = ' + _L.nSerializedParamsFilledParts});
  
    // -------------------------------------------------------
    // setto i campi contenenti i parametri
    // -------------------------------------------------------
    _L.oRec.setFieldValue(clu.tab.FW.ScheduledTask.fields.Params_1.id,
                          _L.saSerializedParamsParts[0]);
    _L.oRec.setFieldValue(clu.tab.FW.ScheduledTask.fields.Params_2.id,
                          _L.saSerializedParamsParts[1]);
    _L.oRec.setFieldValue(clu.tab.FW.ScheduledTask.fields.Params_3.id,
                          _L.saSerializedParamsParts[2]);
    _L.oRec.setFieldValue(clu.tab.FW.ScheduledTask.fields.Params_4.id,
                          _L.saSerializedParamsParts[3]);
    _L.oRec.setFieldValue(clu.tab.FW.ScheduledTask.fields.Params_5.id,
                          _L.saSerializedParamsParts[4]);
  }
  // ----------------------------------------------------------------------------------------
  if (_P.sStatus == clu.tab.FW.ScheduledTask.fields.Status.values.Scheduled)
  {
    // se lo stato e' impostato a "Scheduled", inserisco/aggiorno anche data/ora schedulazione
    _L.oRec.setFieldValue(clu.tab.FW.ScheduledTask.fields.ScheduledDateTime_UTC_ISO8601.id,
                          clu.func.FW.datetime.getUTC_ISO8601());
  }
  else if (_P.sStatus == clu.tab.FW.ScheduledTask.fields.Status.values.Running)
  {
    // se lo stato e' impostato a "Running", inserisco/aggiorno anche data/ora inizio esecuzione
    _L.oRec.setFieldValue(clu.tab.FW.ScheduledTask.fields.StartedDateTime_UTC_ISO8601.id,
                          clu.func.FW.datetime.getUTC_ISO8601());
  }
  // ----------------------------------------------------------------------------------------
  nlapiSubmitRecord(_L.oRec);
  // ----------------------------------------------------------------------------------------

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                      sTitle: 'clu.func.FW.schtasks.updateTask',
                      sMsg: 'end'});
}

// ======================================================================
// inserisce un nuovo record sulla tabella [FW] Sch Task
// restituisce un object contenente:
//     .nIdRecScheduledTask = ID del record creato
// ======================================================================
clu.func.FW.schtasks.insertTask = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sTaskTypeUID'}, // UID del tipo di task da inserire
                            {id: 'oParamStruct'}, // struttura parametri da serializzare all'interno del task
                            {id: 'sUpdateToScheduledIsManagedByClient'}, // 'T' indica che l'aggiornamento allo stato Scheduled dovra' essere a carico dello script client,
                                                                         // 'F' indica che sara' la FW_Proc_SchTasks a cambiare lo stato del task
                                                                         // a Scheduled e lanciare lo scheduled script client che gestira' il task
                            {id: 'bScheduleScriptNow'}, // se vale true, lo scheduled script client viene subito schedulato con la nlapiScheduleScript
                            {id: 'sStatus', defVal: clu.tab.FW.ScheduledTask.fields.Status.values.Waiting}, // puo' valere uno dei possibili valori del campo Status.
                                                                                                            // NOTA: se si imposta status != "Waiting", il parametro
                                                                                                            //       _P.bScheduleScriptNow non puo' valere true, altrimenti
                                                                                                            //       viene lanciata eccezione
                            {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG} // UID chiamante, relativo alla FW_Func_VerboseDebug
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                      sTitle: 'clu.func.FW.schtasks.insertTask',
                      sMsg: 'begin'
                          + '; _P.sTaskTypeUID = ' + _P.sTaskTypeUID
                          + '; _P.oParamStruct = ' + _P.oParamStruct
                          + '; _P.sUpdateToScheduledIsManagedByClient = ' + _P.sUpdateToScheduledIsManagedByClient
                          + '; _P.bScheduleScriptNow = ' + (_P.bScheduleScriptNow?'true':'false')
                          + '; _P.sStatus = ' + _P.sStatus});
  
  // -------------------------------------------------------
  // verifica parametri
  // -------------------------------------------------------
  if (_P.sStatus != clu.tab.FW.ScheduledTask.fields.Status.values.Waiting)
  {
    if (_P.bScheduleScriptNow)
    {
      clu.func.FW.common.throwExc(clu.func.FW.common.getLbl({sLbl: 'Se lo stato del task impostato e\' "__X__", non puo\' essere richiesta la schedulazione dello script.',
                                                             sReplace_X: clu.tab.FW.ScheduledTask.fields.Status.values.Waiting}));
    }
  }
  
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                      sTitle: 'clu.func.FW.schtasks.insertTask',
                      sMsg: 'going to extract task type internal ID from UID = ' + _P.sTaskTypeUID});
  
  // -------------------------------------------------------
  // estraggo il task type, che deve essere uno e uno solo
  // -------------------------------------------------------
  _L.oMap_Rec_TaskType = clu.func.FW.schtasks.LoadTaskType({sTaskTypeUID: _P.sTaskTypeUID});
  
  _L.nIdTaskType = _L.oMap_Rec_TaskType[clu.tab.FW.ScheduledTaskType.fields.id.id].sValue;
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                      sTitle: 'clu.func.FW.schtasks.insertTask',
                      sMsg: '_L.nIdTaskType = ' + _L.nIdTaskType});

  // -------------------------------------------------------
  // splitto i parametri serializzati
  // -------------------------------------------------------
  _L.sSerializedParams = clu.func.FW.serialization.serialize(_P.oParamStruct);
  _L.saSerializedParamsParts = new Array('', '', '', '', '');
  _L.nMaximumAcceptedLength = (_L.saSerializedParamsParts.length * 100000);
  if (_L.sSerializedParams.length > _L.nMaximumAcceptedLength)
  {
    clu.func.FW.debug.logExecution('ERROR',
                                   'clu.func.FW.schtasks.insertTask',
                                   '_L.sSerializedParams.length (= ' + _L.sSerializedParams.length + ') is greater than maximum accepted length (= ' + _L.nMaximumAcceptedLength + ')');
    clu.func.FW.common.throwExc(clu.func.FW.common.getLbl('Eccezione non gestita. Contattare l\'amministratore di sistema.'));
  }
  _L.nSerializedParamsFilledParts = 0;
  for (_L.iCount_Parts = 0; _L.iCount_Parts < _L.saSerializedParamsParts.length; _L.iCount_Parts++)
  {
    if (_L.sSerializedParams.length > (_L.iCount_Parts * 100000))
    {
      _L.nSerializedParamsFilledParts++;
      _L.saSerializedParamsParts[_L.iCount_Parts] = _L.sSerializedParams.substr((_L.iCount_Parts * 100000), 100000)
    }
  }

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                      sTitle: 'clu.func.FW.schtasks.insertTask',
                      sMsg: '_L.nSerializedParamsFilledParts = ' + _L.nSerializedParamsFilledParts});

  // -------------------------------------------------------
  // creo il record task
  // -------------------------------------------------------
  _L.oParams_NewTask = {nIdType: _L.nIdTaskType,
                        sStatus: _P.sStatus,
                        sUpdateToScheduledIsManagedByClient: _P.sUpdateToScheduledIsManagedByClient,
                        sCreatedDateTime_UTC_ISO8601: clu.func.FW.datetime.getUTC_ISO8601(),
                        sParams_1: _L.saSerializedParamsParts[0],
                        sParams_2: _L.saSerializedParamsParts[1],
                        sParams_3: _L.saSerializedParamsParts[2],
                        sParams_4: _L.saSerializedParamsParts[3],
                        sParams_5: _L.saSerializedParamsParts[4]};
  // ----------------------------------------------------------------------------------------
  if (_P.sStatus == clu.tab.FW.ScheduledTask.fields.Status.values.Scheduled)
  {
    // se lo stato e' impostato a "Scheduled", inserisco anche data/ora schedulazione
    _L.oParams_NewTask.sScheduledDateTime_UTC_ISO8601 = clu.func.FW.datetime.getUTC_ISO8601();
  }
  else if (_P.sStatus == clu.tab.FW.ScheduledTask.fields.Status.values.Running)
  {
    // se lo stato e' impostato a "Running", inserisco anche data/ora inizio esecuzione
    _L.oParams_NewTask.sStartedDateTime_UTC_ISO8601 = clu.func.FW.datetime.getUTC_ISO8601();
  }
  // ----------------------------------------------------------------------------------------
  _L.nIdRecScheduledTask = clu.tab.FW.ScheduledTask.proxy.newRecord(_L.oParams_NewTask);
  
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                      sTitle: 'clu.func.FW.schtasks.insertTask',
                      sMsg: 'created task with id = ' + _L.nIdRecScheduledTask});
  
  if (_P.bScheduleScriptNow)
  {
    // -------------------------------------------------------
    // estraggo i dati necessari per schedulare il task
    // -------------------------------------------------------
    _L.sScriptID_ToSchedule = _L.oMap_Rec_TaskType[clu.tab.FW.ScheduledTaskType.fields.ScriptID.id].sValue;
    _L.sDeploymentID_ToSchedule = _L.oMap_Rec_TaskType[clu.tab.FW.ScheduledTaskType.fields.DeploymentID.id].sValue;
    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                        sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                        sTitle: 'clu.func.FW.schtasks.insertTask',
                        sMsg: 'scheduling client script (_L.sScriptID_ToSchedule = ' + _L.sScriptID_ToSchedule + ', _L.sDeploymentID_ToSchedule = ' + _L.sDeploymentID_ToSchedule + ')'});

    // -------------------------------------------------------
    // tento schedulazione dello script
    // -------------------------------------------------------
    _L.bSchedulingWasSuccessful = false;
    _L.sNSScheduleStatus = nlapiScheduleScript(_L.sScriptID_ToSchedule, _L.sDeploymentID_ToSchedule);
    switch (_L.sNSScheduleStatus)
    {
      case 'QUEUED':
      case 'INQUEUE':
      case 'INPROGRESS':
      case 'SCHEDULED':
        _L.bSchedulingWasSuccessful = true;
        break;

      default:
        clu.func.FW.debug.logExecution('ERROR',
                                       'clu.func.FW.schtasks.insertTask',
                                       'unhandled return status from nlapiScheduleScript = ' + _L.sNSScheduleStatus);
        clu.func.FW.common.throwExc(clu.func.FW.common.getLbl('Eccezione non gestita. Contattare l\'amministratore di sistema.'));
        break;
    }
    if (!_L.bSchedulingWasSuccessful)
    {
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                          sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                          sTitle: 'clu.func.FW.schtasks.insertTask',
                          sMsg: 'la schedulazione dello script non e\' andata a buon fine'});
    }
  }
  
  _L.oRetObj =
  {
    nIdRecScheduledTask: _L.nIdRecScheduledTask
  };

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                      sTitle: 'clu.func.FW.schtasks.insertTask',
                      sMsg: 'end'
                          + '_L.oRetObj = ' + clu.func.FW.debug.dumpProps({oObj: _L.oRetObj})});
  
  return _L.oRetObj;
}

// ======================================================================
// dato l'UID di un task type, restituisce un'hashtable contenente i
// dati del record relativo a tale UID
// ======================================================================
clu.func.FW.schtasks.vars.LoadTaskType__Map_UID_ExtractedRecs = null;
clu.func.FW.schtasks.vars.LoadTaskType__Map_InternalID_ExtractedRecs = null;
clu.func.FW.schtasks.LoadTaskType = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sTaskTypeUID', defVal: null}, // contiene l'UID del task type di cui estrarre il record
                            {id: 'nIdTaskType', defVal: null}, // contiene l'internal ID del task type di cui estrarre il record
                            {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG} // UID chiamante, relativo alla FW_Func_VerboseDebug
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                      sTitle: 'clu.func.FW.schtasks.LoadTaskType',
                      sMsg: 'begin'
                          + '; _P.sTaskTypeUID = ' + _P.sTaskTypeUID
                          + '; _P.nIdTaskType = ' + _P.nIdTaskType});
  
  if ((_P.sTaskTypeUID == null && _P.nIdTaskType == null)
      || (_P.sTaskTypeUID != null && _P.nIdTaskType != null))
  {
    clu.func.FW.common.throwExc(clu.func.FW.common.getLbl({sLbl: 'Uno ed uno solo tra i seguenti parametri deve essere valorizzato: [__X__]. I valori ricevuti in input sono rispettivamente [__Y__]',
                                                           sReplace_X: '_P.sTaskTypeUID,_P.nIdTaskType',
                                                           sReplace_X: _P.sTaskTypeUID + ',' + _P.nIdTaskType}));
  }
  
  if (clu.func.FW.schtasks.vars.LoadTaskType__Map_UID_ExtractedRecs == null)
  {
    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                        sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                        sTitle: 'clu.func.FW.schtasks.LoadTaskType',
                        sMsg: 'task type data not extracted yet, going to search on DB'});
    // -------------------------------------------------------
    clu.func.FW.schtasks.vars.LoadTaskType__Map_UID_ExtractedRecs = new Object();
    clu.func.FW.schtasks.vars.LoadTaskType__Map_InternalID_ExtractedRecs = new Object();
    _L.oaRstTaskType = clu.tab.FW.ScheduledTaskType.proxy.getRecord();
    // -------------------------------------------------------
    for (_L.iCount_TaskType = 0; _L.iCount_TaskType < _L.oaRstTaskType.length; _L.iCount_TaskType++)
    {
      _L.oMap_Rec_TaskType = clu.func.FW.record.searchResultToMap({oSearchResult: _L.oaRstTaskType[_L.iCount_TaskType]});
      _L.sTaskTypeUID_CURRENT = _L.oMap_Rec_TaskType[clu.tab.FW.ScheduledTaskType.fields.UID.id].sValue;
      if (typeof(clu.func.FW.schtasks.vars.LoadTaskType__Map_UID_ExtractedRecs[_L.sTaskTypeUID_CURRENT]) != 'undefined')
      {
        clu.func.FW.common.throwExc(clu.func.FW.common.getLbl({sLbl: 'Impossibile estrarre un record univoco dalla tabella "__X__": dato l\'UID "__Y__", esistono piu\' record.',
                                                               sReplace_X: clu.tab.FW.ScheduledTaskType.id,
                                                               sReplace_Y: _L.sTaskTypeUID_CURRENT}));
      }
      clu.func.FW.schtasks.vars.LoadTaskType__Map_UID_ExtractedRecs[_L.sTaskTypeUID_CURRENT] = _L.oMap_Rec_TaskType;
      clu.func.FW.schtasks.vars.LoadTaskType__Map_InternalID_ExtractedRecs[_L.oaRstTaskType[_L.iCount_TaskType].getId()] = _L.oMap_Rec_TaskType;
    }
  }
  
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                      sTitle: 'clu.func.FW.schtasks.LoadTaskType',
                      sMsg: 'going to extract task type record from cached map'});
  _L.oMap_Rec_TaskType__RETURN = null;
  if (_P.sTaskTypeUID != null)
  {
    if (typeof(clu.func.FW.schtasks.vars.LoadTaskType__Map_UID_ExtractedRecs[_P.sTaskTypeUID]) == 'undefined')
    {
      clu.func.FW.common.throwExc(clu.func.FW.common.getLbl({sLbl: 'Impossibile estrarre un record univoco dalla tabella "__X__": dato l\'UID "__Y__", non esiste alcun record.',
                                                             sReplace_X: clu.tab.FW.ScheduledTaskType.id,
                                                             sReplace_Y: _P.sTaskTypeUID}));
    }
    _L.oMap_Rec_TaskType__RETURN = clu.func.FW.schtasks.vars.LoadTaskType__Map_UID_ExtractedRecs[_P.sTaskTypeUID];
  }
  else if (_P.nIdTaskType != null)
  {
    if (typeof(clu.func.FW.schtasks.vars.LoadTaskType__Map_InternalID_ExtractedRecs[_P.nIdTaskType]) == 'undefined')
    {
      clu.func.FW.common.throwExc(clu.func.FW.common.getLbl({sLbl: 'Impossibile estrarre un record univoco dalla tabella "__X__": dato l\'internal ID "__Y__", non esiste alcun record.',
                                                             sReplace_X: clu.tab.FW.ScheduledTaskType.id,
                                                             sReplace_Y: _P.nIdTaskType}));
    }
    _L.oMap_Rec_TaskType__RETURN = clu.func.FW.schtasks.vars.LoadTaskType__Map_InternalID_ExtractedRecs[_P.nIdTaskType];
  }
  
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                      sTitle: 'clu.func.FW.schtasks.LoadTaskType',
                      sMsg: 'end'
                          + '_L.oMap_Rec_TaskType__RETURN = ' + clu.func.FW.debug.dumpProps({oObj: _L.oMap_Rec_TaskType__RETURN})});
  
  return _L.oMap_Rec_TaskType__RETURN;
}

// ======================================================================
// dato un array di UID di task type, restituisce un array di internal
// ID corrispondenti
// ======================================================================
clu.func.FW.schtasks.getTaskTypesID = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'saTaskTypeUID'}, // array contenente gli UID dei task type di cui estrarre gli ID
                            {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG} // UID chiamante, relativo alla FW_Func_VerboseDebug
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                      sTitle: 'clu.func.FW.schtasks.getTaskTypesID',
                      sMsg: 'begin'
                          + '; _P.saTaskTypeUID = ' + _P.saTaskTypeUID});
  
  _L.naIdTaskType = new Array();
  for (_L.iCount_TaskType = 0; _L.iCount_TaskType < _P.saTaskTypeUID.length; _L.iCount_TaskType++)
  {
    _L.oMap_Rec_TaskType = clu.func.FW.schtasks.LoadTaskType({sTaskTypeUID: _P.saTaskTypeUID[_L.iCount_TaskType]});
    _L.naIdTaskType.push(_L.oMap_Rec_TaskType[clu.tab.FW.ScheduledTaskType.fields.id.id].sValue);
  }
  
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                      sTitle: 'clu.func.FW.schtasks.getTaskTypesID',
                      sMsg: 'end; _L.naIdTaskType = [' + _L.naIdTaskType + ']'});
  
  return _L.naIdTaskType;
}

// ======================================================================
// dato l'array di task da eseguire, crea un oggetto che descrive gli
// aggregates di task per l'esecuzione
// restituisce un oggetto composto da:
//   .oaAggregateTasks_Data = array di oggetti, tanti quanti sono gli aggregates
//                            creati, ognuno dei quali composto da:
//                               .naIdTask = array degli id task presenti nell'aggregate,
//                                           nell'ordine in cui devono essere eseguiti
//                               .oMap_TaskParams = hashtable composta da:
//                                            - chiave = id task
//                                            - valore = oggetto "parametri" relativo al
//                                                       task in chiave
//   .oaPlainTasks_Data = array di oggetti, tanti quanti sono i task presenti
//                        in _P.oaRst_SchTasks_ToManage, ognuno dei quali composto
//                        da:
//                           .nIdTask = id task 
//                           .oTaskParams = oggetto "parametri" relativo al task in .nIdTask
// ======================================================================
clu.func.FW.schtasks.buildAggregatesStruct = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oaRst_SchTasks_ToManage'}, // recordset dei task in stato waiting o scheduled
                            {id: 'nAggregateTasks', defVal: 1}, // numero di task che devono essere considerati in maniera aggregata per ogni esecuzione
                                                                // quando vengono presi in considerazione, vengono impostati tutti a Running
                            {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG} // UID chiamante, relativo alla FW_Func_VerboseDebug
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                      sTitle: 'clu.func.FW.schtasks.buildAggregatesStruct',
                      sMsg: 'begin'
                          + '; _P.oaRst_SchTasks_ToManage.length = ' + _P.oaRst_SchTasks_ToManage.length
                          + '; _P.nAggregateTasks = ' + _P.nAggregateTasks});
  
  if (_P.oaRst_SchTasks_ToManage.length <= 0)
  {
    clu.func.FW.common.throwExc(clu.func.FW.common.getLbl({sLbl: 'Il numero di task da eseguire deve essere maggiore di 0.'}));
  }
  
  // -------------------------------------------------------
  // preparo gli aggregate di task
  // -------------------------------------------------------
  _L.saIdFieldsParams = new Array(clu.tab.FW.ScheduledTask.fields.Params_1.id,
                                  clu.tab.FW.ScheduledTask.fields.Params_2.id,
                                  clu.tab.FW.ScheduledTask.fields.Params_3.id,
                                  clu.tab.FW.ScheduledTask.fields.Params_4.id,
                                  clu.tab.FW.ScheduledTask.fields.Params_5.id);
  _L.oaAggregateTasks_Data = [];
  _L.oaPlainTasks_Data = [];
  _L.iCount_Task = 0;
  _L.oSchTasks_CurrAggregate = {naIdTask: [],
                                oMap_TaskParams: {}};
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                      sTitle: 'clu.func.FW.schtasks.buildAggregatesStruct',
                      sMsg: 'inizio loop per preparazione task da gestire (length = ' + _P.oaRst_SchTasks_ToManage.length + ')'});
  do
  {
    _L.oRes_Task = _P.oaRst_SchTasks_ToManage[_L.iCount_Task];
    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                        sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                        sTitle: 'clu.func.FW.schtasks.buildAggregatesStruct',
                        sMsg: 'caricamento dati task id = ' + _L.oRes_Task.getId()});
    // -------------------------------------------------------
    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                        sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                        sTitle: 'clu.func.FW.schtasks.buildAggregatesStruct',
                        sMsg: 'deserializzazione parametri task id = ' + _L.oRes_Task.getId()});
    _L.sSerializedParams = '';
    _L.oRec_Task = nlapiLoadRecord(clu.tab.FW.ScheduledTask.id,
                                   _L.oRes_Task.getId());
    for (_L.iCount_Parts = 0; _L.iCount_Parts < _L.saIdFieldsParams.length; _L.iCount_Parts++)
    {
      _L.sSerializedParams_Part = _L.oRec_Task.getFieldValue(_L.saIdFieldsParams[_L.iCount_Parts]);
      if (_L.sSerializedParams_Part == null)
      {
        _L.sSerializedParams_Part = '';
      }
      _L.sSerializedParams += _L.sSerializedParams_Part;
    }
    _L.oTaskParams = clu.func.FW.serialization.unserialize(_L.sSerializedParams);
    // -------------------------------------------------------
    _L.oSchTasks_CurrAggregate.naIdTask.push(_L.oRes_Task.getId());
    _L.oSchTasks_CurrAggregate.oMap_TaskParams[_L.oRes_Task.getId()] = _L.oTaskParams;
    // -------------------------------------------------------
    _L.oaPlainTasks_Data.push({nIdTask: _L.oRes_Task.getId(),
                               oTaskParams: _L.oTaskParams});
    // -------------------------------------------------------
    _L.iCount_Task++;
    if ((_L.oSchTasks_CurrAggregate.naIdTask.length >= _P.nAggregateTasks)
        || (_L.iCount_Task >= _P.oaRst_SchTasks_ToManage.length))
    {
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                          sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                          sTitle: 'clu.func.FW.schtasks.buildAggregatesStruct',
                          sMsg: 'aggiungo aggregate # = ' + (_L.oaAggregateTasks_Data.length+1)});
      _L.oaAggregateTasks_Data.push(_L.oSchTasks_CurrAggregate);
      _L.oSchTasks_CurrAggregate = {naIdTask: [],
                                    oMap_TaskParams: {}};
    }
  }
  while (_L.iCount_Task < _P.oaRst_SchTasks_ToManage.length);
  
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                      sTitle: 'clu.func.FW.schtasks.buildAggregatesStruct',
                      sMsg: 'end'
                          + '; _L.oaAggregateTasks_Data = ' + clu.func.FW.debug.dumpProps({oObj: _L.oaAggregateTasks_Data})});
  
  return {
    oaAggregateTasks_Data: _L.oaAggregateTasks_Data,
    oaPlainTasks_Data: _L.oaPlainTasks_Data
  };
}

/***
 * This function check the TaskParam object structure.
 * The function search in to the TaskParam object all aoParamsID's elements.
 * @param _P {oTaskParams, aoParamsID, sVerboseDebug_UIDCaller}
 * 						aoParamsID = [{id: 'Param1'}, {id: 'Param2'},...,{id: 'ParamN', defVal: null}]
 * @returns {{sStatus: string, sLogMessage: string}|*|_L.oReturnValue}
 */
clu.func.FW.schtasks.buildTaskParams = function(_P) {
	var _L =
	{
		sFunctionName: 'clu.func.FW.schtasks.buildTaskParams',
		oaParDescr: [
			{id: 'oTaskParams'},
			{id: 'aoParamsID'},
			{id: 'sVerboseDebug_UIDCaller'}
		]
	};
	_P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

	clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
		sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
		sTitle: _L.sFunctionName,
		sMsg: 'begin'
			+ '; _P.oTaskParams = ' + clu.func.FW.debug.dumpProps({oObj: _P.oTaskParams})});

	_L.oReturnValue = null;
	try {
		_L.oReturnValue = clu.func.FW.common.buildObjectStruct(_P.oTaskParams, _P.aoParamsID);
	}
	catch (oExc) {
		clu.func.FW.common.throwExc(clu.func.FW.common.getLbl({sLbl: 'Parametri del task non validi. Dettagli dell\'eccezione: __X__',
			sReplace_X: clu.func.FW.common.exceptionToString(oExc)}));
	}
	clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
		sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
		sTitle: _L.sFunctionName,
		sMsg: 'end'
			+ '; _L.oReturnValue = ' + clu.func.FW.debug.dumpProps({oObj: _L.oReturnValue})});
	return _L.oReturnValue;
}

/***
 * Check if the script context have enough governance units.
 * If not, set recovery point and Yield Script to re starting a new loop with
 * all governance script units from the last execution point
 * @param _P
 * @type {{nMyGovernanceThreshold: number, nIdTask: number, sVerboseDebug_UIDCaller: string}}
 */
clu.func.FW.schtasks.checkGovernanceAndYield = function(_P)
{
  /***
   * @type {{sFunctionName: string, oaParDescr: {id: string, defVal: null}[]}}
   * @private
   */
  var _L =
  {
    sFunctionName: 'clu.func.FW.schtasks.checkGovernanceAndYield',
    oaParDescr: [{id: 'nMyGovernanceThreshold'},
                 {id: 'nIdTask'},
                 {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG}
                ]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller, sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                      sTitle: _L.sFunctionName, sMsg: 'Called on taskid="' + _P.nIdTask + '"'});
  
  clu.func.FW.schscript.checkGovernanceAndYield({nMyGovernanceThreshold: _P.nMyGovernanceThreshold,
                                                 sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});
}


/***
 * Scheduled Task Library
 * @type {{func:{},vars:{},cnst:{SCHTASKTYPE__IL_REVERSE_CHARGE_QUEUE:string,SCHTASKTYPE__IL_PRINT_VAT_REGISTE_QUEUE:string,SCHTASKTYPE__IL_REMOVE_VAT_REGISTE_QUEUE:string,SCHTASKTYPE__IL_PRINT_VAT_REGISTER_QUEUE:string,SCHTASKTYPE__IL_VAT_REGISTER_DATA_PROXY_QUEUE:string,SCHTASKTYPE__IL_PRINT_GENERAL_LEDGER_QUEUE:string, SCHTASKTYPE__IL_GENERAL_LEDGER_DATA_PROXY_QUEUE:string,SCHTASKTYPE__IL_WHTDECLARATION_QUEUE:string}}}
 */
clu.func.IL.schtasks = {};
clu.func.IL.schtasks.func = {};
clu.func.IL.schtasks.vars = {};

// ------------------------------------
// costanti per parametri funzioni libreria
// ------------------------------------
clu.func.IL.schtasks.cnst = {};
// ------------------------------------
clu.func.IL.schtasks.cnst.SCHTASKTYPE__IL_REVERSE_CHARGE_QUEUE = 'CLU_IL_REVERSE_CHARGE_QUEUE'; // coda delle transazioni di cui gestire il reverse charge
// ------------------------------------
clu.func.IL.schtasks.cnst.SCHTASKTYPE__IL_PRINT_VAT_REGISTER_QUEUE = 'CLU_IL_PRINT_VAT_REGISTER_QUEUE'; // coda delle transazioni di cui gestire la stampa del registro IVA
// ------------------------------------
clu.func.IL.schtasks.cnst.SCHTASKTYPE__IL_VAT_REGISTER_DATA_PROXY_QUEUE = 'CLU_IL_VAT_REGISTER_DATA_PROXY_QUEUE'; // queue for VAT register data extraction and pages structure creation
// ------------------------------------
clu.func.IL.schtasks.cnst.SCHTASKTYPE__IL_REMOVE_VAT_REGISTE_QUEUE = 'CLU_IL_REMOVE_VAT_REGISTER_QUEUE';// coda per gestire la rimozione dei record del vat register
// ------------------------------------
clu.func.IL.schtasks.cnst.SCHTASKTYPE__IL_PRINT_GENERAL_LEDGER_QUEUE = 'CLU_IL_PRINT_GENERAL_LEDGER_QUEUE'; // coda delle transazioni di cui gestire la stampa del General Ledger
// ------------------------------------
clu.func.IL.schtasks.cnst.SCHTASKTYPE__IL_GENERAL_LEDGER_DATA_PROXY_QUEUE = 'CLU_IL_GENERAL_LEDGER_DATA_PROXY_QUEUE'; // queue for General Ledger data extraction and pages structure creation
// ------------------------------------
clu.func.IL.schtasks.cnst.SCHTASKTYPE__IL_WHTDECLARATION_QUEUE = 'CLU_IL_WHTDECLARATION_QUEUE'; // queue for Withholding Tax Declaration
// ------------------------------------
clu.func.IL.schtasks.cnst.SCHTASKTYPE__IL_ANNUAL_TRANSACTION_DECLARATION_QUEUE = 'CLU_IL_ANNUAL_TRANSACTION_DECLARATION_QUEUE'; // queue for Annual Transaction Declaration
// ------------------------------------
clu.func.IL.schtasks.cnst.SCHTASKTYPE__IL_VAT_SETTLEMENT_QUEUE = 'CLU_IL_VAT_SETTLEMENT_QUEUE'; // queue for Vat Settlement
// ------------------------------------
clu.func.IL.schtasks.cnst.SCHTASKTYPE__IL_INTRASTAT_DECLARATION_QUEUE = 'CLU_IL_INTRASTAT_DECLARATION_QUEUE'; // queue for Intrastat Declaration



clu.func.FW.print = {};
/***
 *
 * @param _P
 * @type {{sHTML: string,sStyle: string}}
 * 				.sHTML : HTML string that you have to print
 *				.sStyle : Style to apply to PDF
 * @returns {nlobjFile}
 * @constructor
 */
clu.func.FW.print.printFromBFO = function (_P) {
	var _L = {
		oaParDescr : [{id: 'sHTML'}, // string to print
			{id: 'sStyle', defVal: null} // CSS content
		],
		sFunctionName : 'clu.func.FW.print.printFromBFO'
	};
	//Check if the function received all right parameters
	_P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
	_L.sXMLHTML = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<!DOCTYPE pdf PUBLIC \"-//big.faceless.org//report\" \"report-1.1.dtd\">\n<pdf>\n<head>\n";

	if(_P.sStyle != null) {
		var style = "<style>\n";
		style += _P.sStyle;
		style += " </style>\n";
		_L.sXMLHTML += style;
	}
	_L.sXMLHTML +="</head>\n";
	_L.sXMLHTML +="<body>\n";
	_L.sXMLHTML += _P.sHTML;
	_L.sXMLHTML += "\n</body>\n</pdf>";
	_L.nlobjFile = nlapiXMLToPDF( _L.sXMLHTML );
	return _L.nlobjFile;
}



clu.func.IL.PrintVatRegister = {};
clu.func.IL.PrintVatRegister.func = {};

/***
 * API Entry point
 * @param _P
 * @type {{nVatRegisterID: number,sParentUIDCaller: string, bRunWithOutSchedul: bool, nIdTask: numeric}}
 */
clu.func.IL.PrintVatRegister.print= function (_P) {
  var _L = {
    oaParDescr : [{id: 'nVatRegisterID'}, //VatRegister record ID that would print
      {id: 'sParentUIDCaller'},
      {id: 'bRunWithOutSchedul', defVal: clu.cnst.checkbox.unchecked },//Useful when yuo want to run this API with out Scheduled script
      {id: 'nIdTask', defVal: null }// useful when called by scheduled script
    ],
    sFunctionName : 'clu.func.IL.PrintVatRegister.print'};
  try {
    //Check if the function received all right parameters
    _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

    if(_P.bRunWithOutSchedul == clu.cnst.checkbox.checked ||
        _P.nIdTask != null){
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sParentUIDCaller,sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,sTitle: _L.sFunctionName,
        sMsg: 'Printing Actions'});

      clu.func.IL.PrintVatRegister.func.printer({sParentUIDCaller : _P.sParentUIDCaller,
        nVatRegisterID : _P.nVatRegisterID, nIdTask: _P.nIdTask});
    }
    else{
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sParentUIDCaller,sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,  sTitle: _L.sFunctionName,
        sMsg: 'Scheduled Actions'});

      clu.func.IL.PrintVatRegister.func.ScheduleManager({sParentUIDCaller : _P.sParentUIDCaller,
        nVatRegisterID : _P.nVatRegisterID});
    }
  }
  catch (oExc)
  {
    _L.Msg = 'Error: ' + clu.func.FW.common.exceptionToString(oExc);

    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sParentUIDCaller,
      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
      sTitle: _L.sFunctionName,
      sMsg: _L.Msg});

    clu.func.IL.PrintVatRegister.func.UpdateProgress({nVatRegisterID: _P.nVatRegisterID,sStatus:clu.tab.IL.VATRegister.fields.Status.values.PrintedError,sNoteMsg:'clu.func.IL.PrintVatRegister.print, ' +_L.Msg});

    clu.func.FW.common.throwExc(clu.func.FW.common.getLbl('clu.func.IL.PrintVatRegister.print: '+ clu.func.FW.common.exceptionToString(oExc)));
  }
}
//-----------------------------------------------------------------
//Support Functions
//-----------------------------------------------------------------
/***
 *
 * @param _P
 * @type {{nVatRegisterID: number,vsParentUIDCaller: string, sMonth: string, nIdTask: number}}
 *         nVatRegisterID : VatRegister record ID that would print
 *        sMonth : if not null will be possible print only one month
 *@private
 *@note: To create and save each file you spend 30 units.
 *        Then the maximum number of file that can be create is 30.
 * @returns {boolean}
 */
clu.func.IL.PrintVatRegister.func.printer= function (_P) {
  /***
   * Generate PDF file/s for the VatRegister record
   * @type {{oaParDescr: *[], sFunctionName: string, aoSublistData: Array, sVATRegPageNumFrom: string, sVATRegPageNumTo: string, nPrintedPages: number, nIdOutFolder: number, nMaxPagesNum: number, nSrcIdFile: number}}
   * @private
   */
  var _L = {
    oaParDescr : [{id: 'nVatRegisterID'}, //VatRegister record ID that would print
      {id: 'sParentUIDCaller', defVal: null },
      {id: 'nIdTask', defVal: null }// useful when called by scheduled script
    ],
    sFunctionName : 'clu.func.IL.PrintVatRegister.func.printer',
    aoSublistData : [],// Array with data to save in child sublist
    sVATRegPageNumFrom :'',//number of the first page in the PDF document
    sVATRegPageNumTo:'',//number of the last page in the PDF document
    nPrintedPages :0,
    nIdOutFolder: 0,
    nMaxPagesNum:0,
    nSrcIdFile:0,
    sVATRegisterType : '',//Record Type (OFFICIAL, UNOFFICIAL, TEMPORARY)
    sStartMonth:'',
    sEndMonth:'',
    oContext: {}
  };
  try {
    //Check if the function received all right parameters
    _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

    //Load VarRegister Record
    _L.oRstVatReg = clu.tab.IL.VATRegister.proxy.loadRecord({ nIdRecord:_P.nVatRegisterID});

    if(_L.oRstVatReg == 'undefined') {
      _L.Msg = ' Error: Missing VatRegister, Id:' + _P.nVatRegisterID;

      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sParentUIDCaller, sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG, sTitle: _L.sFunctionName,
        sMsg: _L.Msg});

      return false;
    }

    _L.sVATRegisterType = _L.oRstVatReg.getFieldValue(clu.tab.IL.VATRegister.fields.Type.id);

    if(typeof(_L.sVATRegisterType) === 'undefined' || _L.sVATRegisterType === null || _L.sVATRegisterType == '') {
      _L.sVATRegisterType = clu.tab.IL.VATRegister.fields.Type.values.Official;
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sParentUIDCaller, sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG, sTitle: _L.sFunctionName, sMsg: 'VAT Register Type is undefined'});
    }

    if(_L.sVATRegisterType == clu.tab.IL.VATRegister.fields.Type.values.Temporary){
      _L.Msg = 'Operation not allowed. You can not print a Temporary VatRegister record';
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sParentUIDCaller, sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG, sTitle: _L.sFunctionName,
        sMsg: _L.Msg});
      return false;
    }

    _L.nYear = _L.oRstVatReg.getFieldValue(clu.tab.IL.VATRegister.fields.Year.id);
    _L.nIdSubsidiary = _L.oRstVatReg.getFieldValue(clu.tab.IL.VATRegister.fields.Subsidiary.id);
    _L.sStartMonth = _L.oRstVatReg.getFieldValue(clu.tab.IL.VATRegister.fields.StartMonth.id);
    _L.sEndMonth = _L.oRstVatReg.getFieldValue(clu.tab.IL.VATRegister.fields.EndMonth.id);

    //Load Vat Register Configuration INI
    _L.oConfiguration = clu.func.IL.PrintVatRegister.func.getIALConfiguration({nIdSubsidiary: _L.nIdSubsidiary,
      sVerboseDebug_UIDCaller: _P.sParentUIDCaller});

    _L.nIdOutFolder = _L.oConfiguration.nVatReg_FolderId;

    _L.nMaxPagesNum = _L.oConfiguration.nVatReg_MaxNumPages;
    //Load Vat Register Configuration END

    _L.oRstVatReg.setFieldValue(clu.tab.IL.VATRegister.fields.Status.id, clu.tab.IL.VATRegister.fields.Status.values.Printing);
    _L.oRstVatReg = clu.tab.IL.VATRegister.proxy.loadRecord({ nIdRecord: nlapiSubmitRecord(_L.oRstVatReg)});

    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sParentUIDCaller,
                                  sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                  sTitle: _L.sFunctionName,
                                  sMsg: 'Configration loaded'});

    //Load VatRegister Pages through Saved Search
    _L.oRstVatRegPages = clu.tab.IL.VATRegisterPage.proxy.getRecord({saIdColonneEstrazione: [clu.tab.IL.VATRegisterPage.fields.SerializedHTMLVersion.id,
      clu.tab.IL.VATRegisterPage.fields.VatRegisterPageNumber.id],
      sSavedSearchId: clu.search.IL.VATRegisterPeges.id,
      nIdRecordVatRegister:_P.nVatRegisterID});

    if(_L.oRstVatRegPages.length == 0)
    {
      _L.Msg = ' Error: Missing Vat Register Pages for register Id ' + _P.nVatRegisterID;

      clu.func.IL.PrintVatRegister.func.UpdateProgress({nVatRegisterID: _P.nVatRegisterID,sStatus:clu.tab.IL.VATRegister.fields.Status.values.PrintedError,sNoteMsg:_L.Msg});

      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sParentUIDCaller,
        sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
        sTitle: _L.sFunctionName,
        sMsg: _L.Msg });
      return false;
    }

    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sParentUIDCaller,
      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
      sTitle: _L.sFunctionName,
      sMsg: 'Numero di pagine: ' + _L.oRstVatRegPages.length});

    //Load HTML Styles
    _L.sXMLHTML = '';

    clu.func.IL.PrintVatRegister.func.DeleteAllPrintedDocuments({oParentRecord: _L.oRstVatReg,
                                      sParentRecordFieldID: clu.tab.IL.VATRegisterPdfFile.fields.VatRegister.id,
                                      sVerboseDebug_UIDCaller: _P.sParentUIDCaller,
                                      nIdTask:_P.nIdTask });

    _L.nIdRecord = clu.func.FW.record.RemoveAllChildrenRecords({oParentRecord: _L.oRstVatReg,
                                                                sParentRecordFieldID: clu.tab.IL.VATRegisterPdfFile.fields.VatRegister.id});

    if(_L.nIdRecord > 0){
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sParentUIDCaller,
        sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
        sTitle: _L.sFunctionName,
        sMsg: 'After delete list'});
      _L.oRstVatReg = clu.tab.IL.VATRegister.proxy.loadRecord({ nIdRecord:_P.nVatRegisterID});
    }

    //Create files and fill support array (_L.aoSublistData)
    for (_L.iCount = 0; _L.iCount < _L.oRstVatRegPages.length; _L.iCount++) {
      _L.oVATRegPage = _L.oRstVatRegPages[_L.iCount];
      _L.sVATRegPageNumTo = _L.oVATRegPage.getValue(clu.tab.IL.VATRegisterPage.fields.VatRegisterPageNumber.id).toString();
      if (_L.sVATRegPageNumFrom == '') {
        _L.sVATRegPageNumFrom = _L.sVATRegPageNumTo;
      }
      _L.nPrintedPages++;
      _L.sHTMLtmp = _L.oVATRegPage.getValue(clu.tab.IL.VATRegisterPage.fields.SerializedHTMLVersion.id);

      _L.bIsLastPage = clu.cnst.checkbox.unchecked;
      _L.sPageBreaker = '\<PBR></PBR>';

      if (_L.nPrintedPages == _L.nMaxPagesNum || _L.sVATRegPageNumTo == _L.oRstVatRegPages.length){
        _L.bIsLastPage = clu.cnst.checkbox.checked;
        _L.sPageBreaker = '';
      }
      _L.sXMLHTML += clu.func.IL.PrintVatRegister.func.CheckHTMLContent({sHTML: _L.sHTMLtmp, sVerboseDebug_UIDCaller: _P.sParentUIDCaller, bIsLastPage: _L.bIsLastPage});

      _L.sXMLHTML += _L.sPageBreaker;

      if (_L.nPrintedPages == _L.nMaxPagesNum || _L.sVATRegPageNumTo == _L.oRstVatRegPages.length) {
        // to create and save each file we need 30 units, for safety I set the threshold to 100
        clu.func.FW.schtasks.checkGovernanceAndYield({sVerboseDebug_UIDCaller:_P.sParentUIDCaller,nIdTask:_P.nIdTask, nMyGovernanceThreshold: 100});

       /* clu.func.FW.verbosedebug.log({sUIDCaller: _P.sParentUIDCaller,
          sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
          sTitle: _L.sFunctionName,
          sMsg: 'HTML content: ' + _L.sXMLHTML});*/

        _L.FileName = clu.func.IL.PrintVatRegister.func.FileNameBuilder({sVATRegisterType: _L.sVATRegisterType,
          nVatRegisterID:_P.nVatRegisterID,
          sYear: _L.nYear,
          sSubsidiaryID: _L.nIdSubsidiary,
          sPageFrom: _L.sVATRegPageNumFrom,
          sPageTo: _L.sVATRegPageNumTo,
          sStartMonth: _L.sStartMonth,
          sEndMonth: _L.sEndMonth});

        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sParentUIDCaller,
          sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
          sTitle: _L.sFunctionName,
          sMsg: 'PDF File Name: ' + _L.FileName});

        _L.oTmpFile = clu.func.FW.print.printFromBFO({sHTML: _L.sXMLHTML,
          sStyle: StyleTemplate});

        if(typeof(_L.oTmpFile) === 'undefined' || _L.oTmpFile === null){
          clu.func.FW.common.throwExc(clu.func.FW.common.getLbl('PrintVatRegister.printer: Error printing file: ')
            + _L.FileName);
        }
        //Add the PDF File into the cabinet
        _L.oFile = nlapiCreateFile(_L.FileName, 'PDF', _L.oTmpFile.getValue());
        _L.oFile.setFolder(_L.nIdOutFolder);
        _L.nIdFile = nlapiSubmitFile(_L.oFile);

        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sParentUIDCaller,
          sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
          sTitle: _L.sFunctionName,
          sMsg: 'FileID: ' + _L.nIdFile});

        _L.aoSublistData.push({ sItemName:_L.FileName,
            aItemValues:[{  sSublistItemFieldID: clu.tab.IL.VATRegisterPdfFile.fields.PdfDocument.id,
              oSublistItemFieldValue: _L.nIdFile}]
          }
        );

        _L.nPrintedPages = 0;
        _L.sVATRegPageNumFrom = '';
        _L.sXMLHTML = '';
      }
    }

    _L.nIdRecord = clu.func.FW.record.AddChildRecord({oParentRecord: _L.oRstVatReg,
                                                      sParentRecordFieldID: clu.tab.IL.VATRegisterPdfFile.fields.VatRegister.id,
                                                      sVerboseDebug_UIDCaller: _P.sParentUIDCaller,
                                                      oaSublistData: _L.aoSublistData});

  }
  catch (oExc)
  {
    _L.Msg = ' Error: ' + clu.func.FW.common.exceptionToString(oExc);

    clu.func.IL.PrintVatRegister.func.UpdateProgress({nVatRegisterID: _P.nVatRegisterID,sStatus:clu.tab.IL.VATRegister.fields.Status.values.PrintedError,sNoteMsg:_L.sFunctionName +_L.Msg});

    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sParentUIDCaller,
      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
      sTitle: _L.sFunctionName,
      sMsg: _L.Msg});

    clu.func.FW.common.throwExc(clu.func.FW.common.getLbl('clu.func.IL.PrintVatRegister.func.printer: '+ clu.func.FW.common.exceptionToString(oExc)));
  }

  _L.Msg = 'Print was completed successfully';

  clu.func.IL.PrintVatRegister.func.UpdateProgress({nVatRegisterID: _P.nVatRegisterID,sStatus: clu.tab.IL.VATRegister.fields.Status.values.PrintedOK, sNoteMsg: _L.Msg});

}

/***
 * Create a new scheduled task with type 'CLU_IL_PRINT_VAT_REGISTER_QUEUE' and update VAtRegister field (clu.tab.IL.VATRegister.fields.ScheduledTask.id)
 * with the new task id
 * @param _P
 * @type {{nVatRegisterID: number,vsParentUIDCaller: string, sMonth: string}}
 * @returns {boolean}
 * @constructor
 */
clu.func.IL.PrintVatRegister.func.ScheduleManager = function(_P){
  var _L = {
    oaParDescr : [{id: 'nVatRegisterID'}, //VatRegister record ID that would print
      {id: 'sParentUIDCaller', defVal: null },
      {id:  'sMonth', defVal: null } //if not null will be possible print only one month
    ],
    sFunctionName : 'clu.func.IL.PrintVatRegister.func.ScheduleManager'
  };
  try {
    _L.Msg = 'Printing scheduled';

    clu.func.IL.PrintVatRegister.func.UpdateProgress({nVatRegisterID: _P.nVatRegisterID,sStatus:clu.tab.IL.VATRegister.fields.Status.values.OnHold,sNoteMsg:_L.Msg});

    _L.nIdSchedTask = clu.func.FW.number.safeParseInt(nlapiLookupField(clu.tab.IL.VATRegister.id, _P.nVatRegisterID, clu.tab.IL.VATRegister.fields.ScheduledTask.id));

    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sParentUIDCaller, sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG, sTitle: _L.sFunctionName, sMsg: 'VatRegister Scheduled Task ID ' + _L.nIdSchedTask});

    _L.sSchedTaskStatus = '';
    if (_L.nIdSchedTask != 0) {
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sParentUIDCaller, sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG, sTitle: _L.sFunctionName, sMsg: 'Print VATRegister: Trovato il task con id= "' + _L.nIdSchedTask + '". Recupero lo stato...'});
      _L.sSchedTaskStatus = nlapiLookupField(clu.tab.FW.ScheduledTask.id, _L.nIdSchedTask, clu.tab.FW.ScheduledTask.fields.Status.id);
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sParentUIDCaller, sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG, sTitle: _L.sFunctionName, sMsg: 'Print VATRegister: Stato del task= "' + _L.sSchedTaskStatus + '".'});

      if (_L.sSchedTaskStatus == clu.tab.FW.ScheduledTask.fields.Status.values.Waiting ||
        _L.sSchedTaskStatus == clu.tab.FW.ScheduledTask.fields.Status.values.Scheduled ||
        _L.sSchedTaskStatus == clu.tab.FW.ScheduledTask.fields.Status.values.Running) {
        return false;
      }
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sParentUIDCaller, sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG, sTitle: _L.sFunctionName, sMsg: 'Print VATRegister: Removing Task ID= "' + _L.nIdSchedTask + '" link.'});
      nlapiSubmitField(clu.tab.IL.VATRegister.id,
        _P.nVatRegisterID,
        clu.tab.IL.VATRegister.fields.ScheduledTask.id,
        '');
      _L.nIdSchedTask = 0;
    }
    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sParentUIDCaller, sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG, sTitle: _L.sFunctionName, sMsg: 'VatRegister Scheduled Printer : Added new Task'});

    _L.oSchedTask = clu.func.FW.schtasks.insertTask({sTaskTypeUID: clu.func.IL.schtasks.cnst.SCHTASKTYPE__IL_PRINT_VAT_REGISTER_QUEUE,
      oParamStruct: {  nVatRegisterID: _P.nVatRegisterID},
      sUpdateToScheduledIsManagedByClient: clu.cnst.checkbox.checked,
      bScheduleScriptNow: true});
    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sParentUIDCaller, sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG, sTitle: _L.sFunctionName, sMsg: 'Print VATRegister: imposta campo "Printer Scheduled task."="' + _L.oSchedTask.nIdRecScheduledTask + '"'});
    nlapiSubmitField(clu.tab.IL.VATRegister.id,
      _P.nVatRegisterID,
      clu.tab.IL.VATRegister.fields.ScheduledTask.id,
      _L.oSchedTask.nIdRecScheduledTask);
  }
  catch (oExc)
  {
    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sParentUIDCaller, sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG, sTitle: _L.sFunctionName, sMsg: 'Error: ' + clu.func.FW.common.exceptionToString(oExc)});

    nlapiSubmitField(clu.tab.IL.VATRegister.id,
      _P.nVatRegisterID,
      clu.tab.IL.VATRegister.fields.Status.id,
      clu.tab.IL.VATRegister.fields.Status.values.PrintedError);
  }
}

/***
 * Delete all pfd documents, included in the sublist from the file cabinet
 * @param _P
 * @type {{oParentRecord: nlobjRecord, sParentRecordFieldID: string, sVerboseDebug_UIDCaller: string, nIdTask: number }}
 * @constructor
 * @note: Usage metering allowed for this function is 20 units for each file
 */
clu.func.IL.PrintVatRegister.func.DeleteAllPrintedDocuments= function(_P) {
  var _L = {
    oaParDescr: [
      {id: 'oParentRecord'},
      {id: 'sVerboseDebug_UIDCaller'},
      {id: 'sParentRecordFieldID'},
      {id: 'nIdTask'}
    ],
    sFunctionName: 'clu.func.IL.PrintVatRegister.func.DeleteAllPrintedDocuments'};
  //Check if the function received all right parameters
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  if(_P.sParentRecordFieldID === ''){
    clu.func.FW.common.throwExc(clu.func.FW.common.getLbl('DeleteAllPrintedDocuments: sParentRecordFieldID is empty')
      + '\nPARAMS DESC: ' + clu.func.FW.debug.dumpProps({oObj: _P}));
  }
  //The internal ID for a custom child record sublist is recmach + field_id_for_the_parent_field (for example: recmachcustrecord112).
  _L.parentFiledID = 'recmach'+ _P.sParentRecordFieldID;

  _L.nLineItemCount = _P.oParentRecord.getLineItemCount(_L.parentFiledID);

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
    sTitle: _L.sFunctionName,
    sMsg: 'Files to be removed: ' + _L.nLineItemCount});

  if(_L.nLineItemCount > 0) {
    for (_L.iCount = 1; _L.iCount <= _L.nLineItemCount; _L.iCount++) {
      _L.FileID = _P.oParentRecord.getLineItemValue(_L.parentFiledID,clu.tab.IL.VATRegisterPdfFile.fields.PdfDocument.id,_L.iCount);

      // to remove each file we need 20 units, for safety I set the threshold to 100
      clu.func.FW.schtasks.checkGovernanceAndYield({sVerboseDebug_UIDCaller:_P.sVerboseDebug_UIDCaller, nIdTask:_P.nIdTask, nMyGovernanceThreshold: 100});

      if(_L.FileID){
        _L.RemovedFileID = nlapiDeleteFile(_L.FileID);
        _L.oContext = nlapiGetContext();
        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
          sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
          sTitle: _L.sFunctionName,
          sMsg: 'Removed File ID: ' + _L.RemovedFileID + ', remaining governance units:'+_L.oContext.getRemainingUsage()});
      }
    }
  }
}


/*****
 * Concat function parameters and build the PDF file name
 * @param _P
 * @type {{sVATRegisterType: string, nVatRegisterID: number, sYear: string,sSubsidiaryID: string, sPageFrom: string, sPageTo: number, sStartMonth: string, sEndMonth: string}}
 * @returns {string}
 * @constructor
 */
clu.func.IL.PrintVatRegister.func.FileNameBuilder = function (_P) {
  var _L = {
    oaParDescr : [{id: 'sVATRegisterType', defval: clu.tab.IL.VATRegister.fields.Type.values.Official },
      {id: 'nVatRegisterID'},
      {id: 'sYear'},
      {id: 'sSubsidiaryID'},
      {id: 'sPageFrom'},
      {id: 'sPageTo' },
      {id: 'sStartMonth', defval: null},
      {id: 'sEndMonth', defval: null}
    ],
    sFunctionName : 'clu.func.IL.PrintVatRegister.func.FileNameBuilder'};
  //Check if the function received all right parameters
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.sfileName = 'Official_VR';

  _L.sPeriod = '';

  if(_P.sVATRegisterType == clu.tab.IL.VATRegister.fields.Type.values.UnOfficial){
    _L.sfileName = 'UnOfficial_VR' + _P.nVatRegisterID + '_';
  }
  if(_P.sEndMonth != null && _P.sStartMonth != null){
    _L.sPeriod = _P.sStartMonth+'_'+_P.sEndMonth;
  }
  _L.sfileName += _P.sYear+_L.sPeriod+'_S'+_P.sSubsidiaryID+'_Pg'+_P.sPageFrom + '-'+ _P.sPageTo+'.pdf';

  return  _L.sfileName;
}

/***=====================================================================================
 * recupera la configurazione IAL e controlla che i parametri del reverse charge
 * siano configurati correttamente
 * =======================================================================================
 * @param _P
 * @type {{nIdSubsidiary: number, sVerboseDebug_UIDCaller: string}}
 *   nIdSubsidiary: id della master transaction (vendor bill/credit)
 * @private
 * @return:
 *   Restituisce l'oggetto di configurazione IAL restituito dalla clu.func.IL.fwconfig.getIALConfiguration
 *   per la subsidiary specificata
 * @exception: Se non trova la subsidiary nel file di configurazione
 * =======================================================================================
 */
clu.func.IL.PrintVatRegister.func.getIALConfiguration = function(_P){
  var _L =
  {
    sFunctionName: 'clu.func.IL.PrintVatRegister.func.getIALConfiguration',
    oaParDescr: [{id: 'nIdSubsidiary', defVal: 0},
      {id: 'sVerboseDebug_UIDCaller'}
    ]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.UIDCaller = _P.sVerboseDebug_UIDCaller;

  clu.func.FW.verbosedebug.log({sUIDCaller: _L.UIDCaller,
    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
    sTitle: _L.sFunctionName,
    sMsg: 'begin'
      + '; _P.nIdSubsidiary = ' + _P.nIdSubsidiary});

  _L.oReturnValue = clu.func.IL.fwconfig.getIALConfiguration({nIdSubsidiary: _P.nIdSubsidiary,
    oCallback_VerboseDebug: function(_P)
    {
      clu.func.FW.verbosedebug.log({sUIDCaller: _L.UIDCaller,
        sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
        sTitle: _P.sTitle,
        sMsg: _P.sMsg});
    }});

  // Controlla che i parametri di configurazione del PrintVatRegister siano impostati correttamente
  clu.func.FW.verbosedebug.log({sUIDCaller: _L.UIDCaller,
    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
    sTitle: _L.sFunctionName,
    sMsg: 'Controllo configurazione parametri Print VAT Register'
      + '; bUseOneWorld = ' + _L.oReturnValue.bUseOneWorld
      + '; nVatReg_FolderId = ' + _L.oReturnValue.nVatReg_FolderId
      + '; nVatReg_MaxNumPages = ' + _L.oReturnValue.nVatReg_MaxNumPages});
  if ((_L.oReturnValue.nVatReg_FolderId < 1) || typeof(_L.oReturnValue.nVatReg_FolderId) === 'undefined')
  {
    clu.func.FW.common.throwExc(clu.func.FW.common.getLbl('PrintVatRegister: I parametri di configurazione dell\'ambiente non sono impostati correttamente.\ Manca definizione VatReg_FolderId. Contattare l\'amministratore di sistema.'));
  }

  if ((_L.oReturnValue.nVatReg_MaxNumPages < 1) || typeof(_L.oReturnValue.nVatReg_MaxNumPages) === 'undefined')
  {
    clu.func.FW.common.throwExc(clu.func.FW.common.getLbl('PrintVatRegister: I parametri di configurazione dell\'ambiente non sono impostati correttamente.\ Manca definizione VatReg_MaxNumPages. Contattare l\'amministratore di sistema.'));
  }

  if  (!_L.oReturnValue.bIALIsActiveOnCurrentSubsidiary) {
    clu.func.FW.common.throwExc(clu.func.FW.common.getLbl('clu.func.IL.PrintVatRegister.func.getIALConfiguration: Subsidiary non trovata nella configurazione dello IAL'));
  }

  return _L.oReturnValue;
}
/**
 * Useful to remove all clu.tab.IL.VATRegisterPdfFile records that haven't parent clu.tab.IL.VATRegister record
 * @param _P
 * @type {{saIdColonneEstrazione: string,sVerboseDebug_UIDCaller: string,nIdRecord: number}}
 * @private
 * @constructor
 */
clu.func.IL.PrintVatRegister.func.RemoveAllOrphans= function(_P) {
  var _L = {};
  _L.oaParDescr = [
    {id: 'saIdColonneEstrazione', defVal: clu.func.FW.common.getAllColsIdFromTabStruct({oTabStruct: clu.tab.IL.VATRegisterPdfFile.fields})},
    {id: 'sVerboseDebug_UIDCaller'},
    {id: 'nIdRecord', defVal: null}
  ];
  _L.sFunctionName = 'clu.func.IL.PrintVatRegister.func.RemoveAllOrphans';
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.oaRst = clu.tab.IL.VATRegisterPdfFile.proxy.getRecord({sSavedSearchId: clu.search.IL.VATRegisterFindOrphansPDFDocuments.id});

  _L.nNumRecords = _L.oaRst.length;

  if (_L.nNumRecords > 0) {
    for(_L.count =  _L.nNumRecords - 1; _L.count >= 0; _L.count--){
      _L.nRecordID = _L.oaRst[_L.count].getValue('id');

      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
        sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
        sTitle: _L.sFunctionName,
        sMsg: 'Record ID: ' + _L.nRecordID});

      nlapiDeleteRecord(clu.tab.IL.VATRegisterPdfFile.id, _L.oaRst[_L.count].getId());
    }
  }
}
/***
 * Se lo usi non ti stimo !!!!
 * @param _P
 * @type {{sHTML: string, bIsLastPage: boolean, sVerboseDebug_UIDCaller: string}}
 * @private
 * @returns {string|HTML content}
 * @constructor
 */
clu.func.IL.PrintVatRegister.func.CheckHTMLContent = function(_P){
  var _L = {
    oaParDescr : [{id: 'sHTML'}, // string to Check
      {id: 'bIsLastPage', defval: clu.cnst.checkbox.unchecked},
      {id: 'sVerboseDebug_UIDCaller'}
    ],
    sFunctionName : 'clu.func.IL.PrintVatRegister.func.CheckHTMLContent'
  };
  //Check if the function received all right parameters
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.tmp1 = _P.sHTML.replace(/-->\\n"/g,'-->');//rimuove virgolette fondo pagina
  if(_L.tmp1[_L.tmp1.length-1]== '"')
  {
    _L.tmp1 = _L.tmp1.substring(0,_L.tmp1.length-1);
  }
  _L.tmp1 = _L.tmp1.replace(/table>"/g,'table>');//rimuove virgolette fondo pagina x Liquidazione IVA

  _L.tmp1 = _L.tmp1.trim();
  if(_L.tmp1.substring(0,1)== '"'){
    _L.tmp1 = _L.tmp1.substring(1);
  }

  _L.tmp1 = _L.tmp1.replace(/\\n/g,'');
  _L.tmp1 = _L.tmp1.replace(/\\"/g,'"');
  _L.tmp1 = _L.tmp1.replace(/nowrap="nowrap"/g,'style="white-space: nowrap"');

  _L.tmp1 = _L.tmp1.replace(/ & /g,' &#38; ');

  _L.tmp1 = clu.func.FW.string.replaceAllByStringBounds({sStringa: _L.tmp1,sFindStart: '<div',sFindEnd:'>',sReplace: ''});

  _L.tmp1 = clu.func.FW.string.replaceAllByStringBounds({sStringa: _L.tmp1,sFindStart: 'onclick=',sFindEnd:'});"',sReplace: ''});

  //_L.tmp1 = _L.tmp1.replace('<span class="pageSpacers"></span>','<PBR></PBR>');
 /* _L.tmp1 = _L.tmp1.replace(/<div>/g,'');
  _L.tmp1 = _L.tmp1.replace(/<div align="center" style="font-weight:bold; width:10%; float:left;">/g,'');
  _L.tmp1 = _L.tmp1.replace(/<div align="right" style="font-weight:bold; width:90%">/g,'');
  _L.tmp1 = _L.tmp1.replace(/<div style="font-weight:bold; width:10%; float:left;">/g,'');
  _L.tmp1 = _L.tmp1.replace(/<div style="font-weight:bold; width:90%;">/g,'');
  _L.tmp1 = _L.tmp1.replace(/<div align="left" style="width:10%; float:left;">/g,'');
  _L.tmp1 = _L.tmp1.replace(/<div style="font-weight:bold; width:90%">/g,'');
  _L.tmp1 = _L.tmp1.replace(/<div style="width:10%; float:left;">/g,'');
  _L.tmp1 = _L.tmp1.replace(/<div style="width:90%">/g,'');*/
  _L.tmp1 = _L.tmp1.replace(/<\/div>/g,'');

  _L.tmp1 = _L.tmp1.replace(
  new RegExp( "<content xmlns:clu_fw_xmltemplate=\"http://www.clustin.com/fw_xmltemplate/1.0\">", "g" ),
  ''
  );
  _L.tmp1 = _L.tmp1.replace(/<\/content>/g,'');
  _L.tmp1 = _L.tmp1.replace(/<tbody>/g,'');
  _L.tmp1 = _L.tmp1.replace(/<\/tbody>/g,'');
  _L.CheckedString =  _L.tmp1;

  return _L.CheckedString;
}
/***
 *
 * @param _P
 * @returns {*}
 * @constructor
 */
clu.func.IL.PrintVatRegister.func.CustomReplace = function(_P) {
  var _L = {
  oaParDescr : [
    {id: 'sParentUIDCaller', defVal: null },
    {id: 'sOriginalString'}, // stringa su cui cercare
    {id: 'sStartSubStringMarker'}, // inizio stringa da estrarre(posso pasare un carattere o anche una stringa con cui inizia la substring che voglio estrarre)
    {id: 'sStopSubStringMarker'}, // fine stringa da estrarre(posso pasare un carattere o anche una stringa con cui inizia la substring che voglio estrarre)
    {id: 'sOldStringToReplace'},
    {id: 'sNewStringToReplaceWith'}
  ],
    sFunctionName : 'clu.func.IL.PrintVatRegister.func.CustomReplace'};

  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.sRetVal = '';

  _L.nIndex = _P.sOriginalString.indexOf(_P.sStartSubStringMarker);

  _L.count = 5;
  while(_L.nIndex != -1 && _L.count > 0) {
    _L.count--;

    _L.sOldSubString = _P.sOriginalString.substr(_L.nIndex);

    _L.sOldSubString = _L.sOldSubString.substring(0, _L.sOldSubString.indexOf(_P.sStopSubStringMarker));

    _L.oRegExp = new RegExp(_P.sOldStringToReplace, 'g');

    _L.sNewSubString = _L.sOldSubString.replace(_L.oRegExp, _P.sNewStringToReplaceWith);

    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sParentUIDCaller,
      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
      sTitle: _L.sFunctionName,
      sMsg: "sOldSubString: " + _L.sOldSubString});

    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sParentUIDCaller,
      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
      sTitle: _L.sFunctionName,
      sMsg: "sNewSubString: " + _L.sNewSubString});

    _L.oRegExp = new RegExp(_L.sOldSubString, 'g');

    _P.sTmp = _P.sOriginalString.replace(_L.oRegExp, _L.sNewSubString);

    _P.sOriginalString = _P.sTmp;

    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sParentUIDCaller,
      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
      sTitle: _L.sFunctionName,
      sMsg: "OLD Index: " + _L.nIndex});

    _L.nIndex = _P.sOriginalString.indexOf(_P.sStartSubStringMarker,_L.nIndex+_P.sStartSubStringMarker.length);

    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sParentUIDCaller,
      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
      sTitle: _L.sFunctionName,
      sMsg: "new Index: " + _L.nIndex});

  }

  return _P.sOriginalString;
}

/***
 *
 * @param _P
 * @type {{nVatRegisterID: integer, sStatus: {Creating:string, OnHold: string, Printing: string, PrintedOK: string, PrintedError: string},sNoteMsg: string}}
 * @constructor
 */
clu.func.IL.PrintVatRegister.func.UpdateProgress = function (_P) {
  var _L = {
    oaParDescr : [{id: 'nVatRegisterID'}, //VatRegister record ID
      {id:  'sStatus'},//Print process status
      {id:  'sNoteMsg', defVal: null } //message to save in Note field
    ],
    InfoFields : [],
    InfoFieldsValues : []
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.InfoFields[0] = clu.tab.IL.VATRegister.fields.Status.id;
  _L.InfoFields[1] = clu.tab.IL.VATRegister.fields.Notes.id;
  _L.InfoFieldsValues[0] = _P.sStatus;
  if(_P.sNoteMsg != null)
    _L.sNoteMsgNorm = _P.sNoteMsg.substr(0,300);
  _L.InfoFieldsValues[1] = _L.sNoteMsgNorm;

  nlapiSubmitField(clu.tab.IL.VATRegister.id,
    _P.nVatRegisterID,
    _L.InfoFields,
    _L.InfoFieldsValues);
}

var StyleTemplate = 'body { '+
    '	size:A4; '+
    '	padding:10mm; '+
    '	font-family:"Courier New", Courier, monospace;	'+
    '	font-size:10px;  '+
    '}'+
    ''+
    '#regTitle{'+
    '	font-family:"Courier New", Courier, monospace;'+
    '	font-size:14px;'+
    '	align:center;'+
    '	font-weight:bold;'+
    '}'+
    ''+
    '.page_header{'+
    '		align:center;'+
    '	}'+
    ''+
    '.sectionTitle{'+
    '  border-top:1px solid #333;'+
    '  border-bottom:1px solid #333;'+
    '	font-family:"Courier New", Courier, monospace;'+
    '	font-size:14px;'+
    '	align:center;'+
    '	font-weight:bold;'+
    '}'+
    ''+
    '.notFirstPageHeader{'+
    '  border-bottom:1px solid #333;'+
    '	font-family:"Courier New", Courier, monospace;'+
    '  text-align:right;'+
    '  justification-ratio:0;'+
    '}'+
    ''+
    '.sectionTitle_screen{'+
    '	display:none;'+
    '}'+
    ''+
    '#pageInfoContainer{'+
    '	align:right;'+
    '}'+
    ''+
    'table'+
    '{'+
    '	width: 670px;'+
    '}'+
    'td .numbers{'+
    '	align:right;'+
    '}'+
    ''+
    'td {'+
    '	vertical-align:top;'+
    '}'+
    '.borderRigth'+
    '{'+
    '	border-right:1px solid #333;'+
    '}'+
    ''+
    '.borderTop'+
    '{'+
    '	border-top:1px solid #333;'+
    '}'+
    ''+
    '.transactions_container'+
    '{'+
    ''+
    '}'+
    ''+
    '.transactions_container tr'+
    '{	'+
    '  font-size:8px;'+
    '  line-height:8px;'+
    '  text-align:left;'+
    '}'+
    '.nowrapVertical'+
    '{'+
    ' overflow:visible; '+
    ' height: 5mm;'+
    '}'+
    ''+
    'label {'+
    '    display: inline-block;'+
    '}'+
    '.pageSpacers '+
    '{'+
    '	page-break-after:always;'+
    '}'+
    '#BlockUiMessageDiv'+
    '{'+
    '	font-family:"Courier New", Courier, monospace;'+
    '	font-size:24px;'+
    '	color:#0099FF;'+
    '	align:center;'+
    '	font-weight:bold;'+
    '	background-color:#CCC;'+
    '}'+
    '.dataRow td'+
    '{'+
    '	white-space: forced;'+
    '}';

/***
 * 
 * @type {{func:{}}}
 */
clu.func.IL.RemoveVatRegister = {};
/***
 * Remove All VatRegister record with Type=UnOfficial
 * it will be called for each VatRegister_PDF_File record and the PDF file from the file cabinet,
 * at the last one function will delete all VatRegister_Page and finally father record VatRegister
 * @param _P
 * @type {{sRecordType:string, nVatRegisterPDFFileIdRecord: number, sParentUIDCaller:string}}
 *        sRecordType = clu.tab.IL.VATRegisterPdfFile.id
 */
clu.func.IL.RemoveVatRegister.RemoveUnOfficial= function(_P){
  var _L = {
    oaParDescr : [{id:'sRecordType'},
      {id: 'nVatRegisterPDFFileIdRecord'},// Record ID (VatRegister_PDF_File)
      {id: 'sParentUIDCaller'}
    ],
    sFunctionName : 'clu.func.IL.RemoveVatRegister.RemoveUnOfficial',
    saInfoFields : [],
    saInfoFieldsValues : []
  };

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sParentUIDCaller,
    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
    sTitle: _L.sFunctionName,
    sMsg: 'Init RemoveUnOfficial'});

  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  _L.StartTime = new Date();
  _L.oRstPdfFile = clu.tab.IL.VATRegisterPdfFile.proxy.loadRecord({ nIdRecord:_P.nVatRegisterPDFFileIdRecord});
  _L.nVatRegisterIdRecord = _L.oRstPdfFile.getFieldValue(clu.tab.IL.VATRegisterPdfFile.fields.VatRegister.id);
  _L.oRstVatReg = clu.tab.IL.VATRegister.proxy.loadRecord({ nIdRecord:_L.nVatRegisterIdRecord});
  _L.bIsInactive = _L.oRstVatReg.getFieldValue('isinactive');

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sParentUIDCaller,
    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
    sTitle: _L.sFunctionName,
    sMsg: 'Before disable record'});

  if(_L.bIsInactive == clu.cnst.checkbox.unchecked){
    _L.saInfoFields[0] = clu.tab.IL.VATRegister.fields.Status.id;
    _L.saInfoFields[1] = 'isinactive';
    _L.saInfoFieldsValues[0] = clu.tab.IL.VATRegister.fields.Status.values.Deleting;
    _L.saInfoFieldsValues[1] = clu.cnst.checkbox.checked;

    nlapiSubmitField(clu.tab.IL.VATRegister.id,
      _L.nVatRegisterIdRecord,
      _L.saInfoFields,
      _L.saInfoFieldsValues);
  }

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sParentUIDCaller,
    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
    sTitle: _L.sFunctionName,
    sMsg: 'Before deleting record'});

  _L.FileID = _L.oRstPdfFile.getFieldValue(clu.tab.IL.VATRegisterPdfFile.fields.PdfDocument.id);
  if(_L.FileID){
    _L.RemovedFileID = nlapiDeleteFile(_L.FileID);

    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sParentUIDCaller,
      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
      sTitle: _L.sFunctionName,
      sMsg: 'Removed File ID: ' + _L.RemovedFileID});
  }
  nlapiDeleteRecord(_P.sRecordType, _P.nVatRegisterPDFFileIdRecord);

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sParentUIDCaller,
    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
    sTitle: _L.sFunctionName,
    sMsg: 'VATRegisterPdfFile record ID: ' + _P.nVatRegisterPDFFileIdRecord +' has been deleted'});

  _L.VatRegisterPdfFiledID = 'recmach'+ clu.tab.IL.VATRegisterPdfFile.fields.VatRegister.id;

  _L.nPdfFileItemCount = clu.func.FW.number.safeParseInt(_L.oRstVatReg.getLineItemCount(_L.VatRegisterPdfFiledID));

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sParentUIDCaller,
    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
    sTitle: _L.sFunctionName,
    sMsg: 'VATRegisterPdfFile Num Records: ' + _L.nPdfFileItemCount });

  if(_L.nPdfFileItemCount == 1) {
    //per essere sicuro di aver eliminato tutti i record VATRegisterPdfFile
    _L.oRstVatReg = clu.tab.IL.VATRegister.proxy.loadRecord({ nIdRecord:_L.nVatRegisterIdRecord});
    _L.nPdfFileItemCount = clu.func.FW.number.safeParseInt(_L.oRstVatReg.getLineItemCount(_L.VatRegisterPdfFiledID));

    if(_L.nPdfFileItemCount == 0) {
      clu.func.FW.record.RemoveAllChildrenRecords({oParentRecord: _L.oRstVatReg,
        sParentRecordFieldID: clu.tab.IL.VATRegisterPage.fields.VatRegister.id});

      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sParentUIDCaller,
        sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
        sTitle: _L.sFunctionName,
        sMsg: 'VATRegister record ID: ' + _L.nVatRegisterIdRecord + ', all pages have been deleted'});

      nlapiDeleteRecord(clu.tab.IL.VATRegister.id, _L.nVatRegisterIdRecord);

      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sParentUIDCaller,
        sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
        sTitle: _L.sFunctionName,
        sMsg: 'VATRegister record ID: ' + _L.nVatRegisterIdRecord + ' has been deleted'});
    }
    else{
      clu.func.FW.common.throwExc(clu.func.FW.common.getLbl('clu.func.IL.RemoveVatRegister.RemoveUnOfficial: Error Deleting VatRegister record ID: ')
        + _L.nVatRegisterIdRecord);
    }
  }
  _L.EndTime = new Date();
  _L.TotTime = _L.EndTime.getTime() - _L.StartTime.getTime();
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sParentUIDCaller,
    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
    sTitle: _L.sFunctionName,
    sMsg: 'Task Finish, Final Units= '+ nlapiGetContext().getRemainingUsage() + 'Total time: ' + _L.TotTime});
}

/***
 * Remove All VatRegister record with Type=Temporary
 * @param _P
 * @type {{sRecordType:string, nIdRecord:string, sParentUIDCaller: string }}
 *        sRecordType = clu.tab.IL.VATRegister.id
 */
clu.func.IL.RemoveVatRegister.RemoveTemporary = function (_P) {
  /***
   *
   * @type {{oaParDescr: {id: string}[], sFunctionName: string, saInfoFields: Array, saInfoFieldsValues: Array,oRstPage:VATRegisterPage,oRstVatReg:VATRegister, nVatRegisterIdRecord:number, saIdColonneEstrazione:string[], nNumPageRecords: number}}
   * @private
   */
  var _L = {
    oaParDescr : [{id:'sRecordType'},
      {id:  'nIdRecord'},// Record ID (VatRegister_Page)
      {id: 'sParentUIDCaller'}
    ],
    sFunctionName : 'clu.func.IL.RemoveVatRegister.RemoveTemporary',
    saInfoFields : [],
    saInfoFieldsValues : []
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  _L.StartTime = new Date();
  _L.oRstVatReg = clu.tab.IL.VATRegister.proxy.loadRecord({ nIdRecord:_P.nIdRecord});
  _L.bIsInactive = _L.oRstVatReg.getFieldValue('isinactive');
  _L.VatRegisterPdfFiledID = 'recmach'+ clu.tab.IL.VATRegisterPdfFile.fields.VatRegister.id;
  _L.nPdfFileItemCount = clu.func.FW.number.safeParseInt(_L.oRstVatReg.getLineItemCount(_L.VatRegisterPdfFiledID));

  if(_L.nPdfFileItemCount > 0){
    _L.saInfoFields[0] = clu.tab.IL.VATRegister.fields.Status.id;
    _L.saInfoFields[1] = clu.tab.IL.VATRegister.fields.Notes.id;
    _L.saInfoFieldsValues[0] = clu.tab.IL.VATRegister.fields.Status.values.DeletedError;
    _L.saInfoFieldsValues[1] = 'Error: VAT Register with Type=Temporary and PDF file records is not allowed ';

    nlapiSubmitField(_P.sRecordType,
      _P.nIdRecord,
      _L.saInfoFields,
      _L.saInfoFieldsValues);

    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sParentUIDCaller,
      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
      sTitle: _L.sFunctionName,
      sMsg: 'Error: Temporary VATRegister record ID: ' + _P.nIdRecord + ' contains PDF files'});
  }
  else{
    if(_L.bIsInactive == clu.cnst.checkbox.unchecked){
      _L.saInfoFields[0] = clu.tab.IL.VATRegister.fields.Status.id;
      _L.saInfoFields[1] = 'isinactive';
      _L.saInfoFieldsValues[0] = clu.tab.IL.VATRegister.fields.Status.values.Deleting;
      _L.saInfoFieldsValues[1] = clu.cnst.checkbox.checked;

      nlapiSubmitField(_P.sRecordType,
        _P.nIdRecord,
        _L.saInfoFields,
        _L.saInfoFieldsValues);
    }
    _L.oRstVatReg = clu.tab.IL.VATRegister.proxy.loadRecord({ nIdRecord:_P.nIdRecord});

    _L.nIdRecord = clu.func.FW.record.RemoveAllChildrenRecords({oParentRecord: _L.oRstVatReg,
                                      sParentRecordFieldID: clu.tab.IL.VATRegisterPage.fields.VatRegister.id});

    nlapiDeleteRecord(_P.sRecordType, _P.nIdRecord);

    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sParentUIDCaller,
      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
      sTitle: _L.sFunctionName,
      sMsg: 'VATRegister record ID: ' + _L.nVatRegisterIdRecord + ' has been deleted'});

    _L.EndTime = new Date();
    _L.TotTime = _L.EndTime.getTime() - _L.StartTime.getTime();
    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sParentUIDCaller,
      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
      sTitle: _L.sFunctionName,
      sMsg: 'Task Finish, Final Units= '+ nlapiGetContext().getRemainingUsage() + 'Total time: ' + _L.TotTime});
  }
}

clu.upd.IL.Remove_VatRegister.vars.sUnOfficial_VerboseDebug_UIDCaller = 'clu.upd.IL.Remove_VatRegister.UnOfficial';
clu.upd.IL.Remove_VatRegister.vars.sTemporary_VerboseDebug_UIDCaller = 'clu.upd.IL.Remove_VatRegister.Temporary';

clu.upd.IL.Remove_VatRegister.UnOfficial = function(p_sRecType, p_sRecId) {
  try {
    clu.func.FW.common.init();
    var _L ={
      sFunctionName: 'clu.upd.IL.Remove_VatRegister.UnOfficial'
    };
    clu.func.FW.verbosedebug.init({sUIDCaller: clu.upd.IL.Remove_VatRegister.vars.sUnOfficial_VerboseDebug_UIDCaller,
      sVerboseDebugLevel: nlapiGetContext().getSetting('SCRIPT', clu.upd.IL.Remove_VatRegister.script.SRV.params.LivelloVerboseDebug.id),
      sLimitToEmailsCSV:  nlapiGetContext().getSetting('SCRIPT', clu.upd.IL.Remove_VatRegister.script.SRV.params.LimitaVerboseDebugA.id)});

    if(clu.tab.IL.VATRegisterPdfFile.id != p_sRecType){
      clu.func.FW.common.throwExc('Mass Update script has been deployed with wrong custom record type. Type must be ' + clu.tab.IL.VATRegisterPdfFile.id);
    }

    clu.func.IL.RemoveVatRegister.RemoveUnOfficial({ sRecordType:p_sRecType , nVatRegisterPDFFileIdRecord: p_sRecId, sParentUIDCaller: clu.upd.IL.Remove_VatRegister.vars.sUnOfficial_VerboseDebug_UIDCaller });

  } catch(oExc) {
    var sException = clu.func.FW.common.exceptionToString(oExc);
    nlapiLogExecution('ERROR', 'clu.upd.IL.Remove_VatRegister.UnOfficial, errore elaborazione record con id = ' + p_sRecId, 'dettaglio: ' + sException);
    clu.func.FW.common.throwExc('VatReg: errore elaborazione record con id = ' + p_sRecId + '; dettaglio: ' + sException);
  }
}
clu.upd.IL.Remove_VatRegister.Temporary = function(p_sRecType, p_sRecId) {
  try {
    clu.func.FW.common.init();
    var _L ={
      sFunctionName: 'clu.upd.IL.Remove_VatRegister.Temporary'
    };
    clu.func.FW.verbosedebug.init({sUIDCaller: clu.upd.IL.Remove_VatRegister.vars.sTemporary_VerboseDebug_UIDCaller,
      sVerboseDebugLevel: nlapiGetContext().getSetting('SCRIPT', clu.upd.IL.Remove_VatRegister.script.SRV.params.LivelloVerboseDebug.id),
      sLimitToEmailsCSV:  nlapiGetContext().getSetting('SCRIPT', clu.upd.IL.Remove_VatRegister.script.SRV.params.LimitaVerboseDebugA.id)});

    if(clu.tab.IL.VATRegister.id != p_sRecType){
      clu.func.FW.common.throwExc('Mass Update script has been deployed with wrong custom record type. Type must be ' + clu.tab.IL.VATRegister.id);
    }

    clu.func.IL.RemoveVatRegister.RemoveTemporary({ sRecordType:p_sRecType , nIdRecord: p_sRecId, sParentUIDCaller: clu.upd.IL.Remove_VatRegister.vars.sTemporary_VerboseDebug_UIDCaller });

  } catch(oExc) {
    var sException = clu.func.FW.common.exceptionToString(oExc);
    nlapiLogExecution('ERROR', 'clu.upd.IL.Remove_VatRegister.Temporary, errore elaborazione record con id = ' + p_sRecId, 'dettaglio: ' + sException);
    clu.func.FW.common.throwExc('VatReg: errore elaborazione record con id = ' + p_sRecId + '; dettaglio: ' + sException);
  }
}