// -------------------------------------------------------------------------------
// source files tracked by: COMMIT="b695ad26a1f4abe677dab30754f1d06a53a42d04", TAG="b695ad26a1f4abe677dab30754f1d06a53a42d04"
//    C:\Projects\ExtLibraries\underscore\1.8.3\underscore.min.js
//    C:\Projects\ExtLibraries\almond\0.3.1\almond.min.js
//    C:\Projects\CLU_Libs\Logger\v1\SL_Log.js
//    C:\Projects\CLU_Libs\String\v1\SL_String.js
//    C:\Projects\CLU_Libs\StatusFile\v1\SL_StatusFile.js
//    C:\Projects\CLU_Libs\Format\v1\Format.js
//    C:\Projects\CLU_Libs\Searches\v3\CLU_Searches_v3.js
//    C:\Projects\CLU_Libs\Searches\v1\CLU_Searches.js
//    C:\Projects\CLU_Libs\JSONFileCacher\v1\CLU_JSONFileCacher.js
//    C:\Projects\CLU_Libs\TemplateMerger\v1\CLU_TemplateMerger.js
//    units\GeneralLedger\modules\IL_GeneralLedgerTemplate.js
//    C:\Projects\CLU_Libs\Logger\v3\SL_Log.js
//    units\GeneralLedger\modules\GeneralLedger.Model.js
//    C:\Projects\CLU_Libs\SublistUtil\v1\CLU_SublistUtil.js
//    units\GeneralLedger\modules\IL_SubsidiariesActiveFiscalYears.js
//    modules\CONFIG\modules\CONFIG_Model.js
//    units\Numbering\modules\IAL_numbering_setup.js
//    units\GeneralLedger\user_events\IL_ManageGeneralLedgerRecord.js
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

function replaceAll(string, find, replace) {
	return string.replace(new RegExp(escapeRegExp(find), 'g'), replace);
}

function escapeRegExp(string) {
	return string.replace(/([.*+?^=!:${}()|\[\]\/\\])/g, "\\$1");
}

String.prototype.toEncodedString = function(){var ostr=this.toString().replace(/\s+/g,'');if(ostr.length<3){alert("Password must be at least 3 characters long with no spaces.");return null;};var x,nstr='',len=ostr.length;for(x=0;x<len;++x){nstr+=(255-ostr.charCodeAt(x)).toString(36).toUpperCase().toPaddedString(2,'0');};return nstr;};
String.prototype.fromEncodedString = function(){var ostr=this.toString();var x,nstr='',len=ostr.length;for(x=0;x<len;x+=2){nstr+=String.fromCharCode(255-parseInt(ostr.substr(x,2),36));};return nstr;};
Number.prototype.toPaddedString = function(len,pad){len=(len)?Number(len):2;if(isNaN(len)){alert("Padded String 'length' argument is not numeric.");return null;};var dflt=(isNaN(this.toString()))?" ":"0";pad=(pad)?pad.toString().substr(0,1):dflt;var str=this.toString();if(dflt=="0"){while(str.length<len)str=pad+str;}else{while(str.length<len)str+=pad;}return str;};
String.prototype.toPaddedString = Number.prototype.toPaddedString;

///format string
function formatString(format) {
	var args = Array.prototype.slice.call(arguments, 1);
	return format.replace(/{(\d+)}/g, function(match, number) {
		return typeof args[number] != 'undefined'
			? args[number]
			: match
			;
	});
}

///generate a random alfanumeric string
function randomString(length) {
	var chars = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
	var result = '';
	for (var i = length; i > 0; --i)
		result += chars[Math.round(Math.random() * (chars.length - 1))];
	return result;
}

function getRandString(length, chars)
{
	var mask = '';
	if (chars.indexOf('a') > -1) mask += 'abcdefghijklmnopqrstuvwxyz';
	if (chars.indexOf('A') > -1) mask += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
	if (chars.indexOf('#') > -1) mask += '0123456789';
	if (chars.indexOf('!') > -1) mask += '~`!@#$%^&*()_+-={}[]:";\'<>?,./|\\';
	var result = '';
	for (var i = length; i > 0; --i) result += mask[Math.round(Math.random() * (mask.length - 1))];
	return result;
}

var _updateIALStatusFile = function(PrefixFileName, msgObj){
	var GLSchedStatusObj = _getIALSchedStatusLocation(PrefixFileName);

	var statusFile = nlapiCreateFile(GLSchedStatusObj.fileName, 'PLAINTEXT', JSON.stringify(msgObj));
	statusFile.setFolder(GLSchedStatusObj.folderId);

	var statusFileId = nlapiSubmitFile(statusFile);
};

var _createIALStatusFile = function(IALStatusFileName){

	nlapiLogExecution('AUDIT', '_createIALStatusFile', 'Beg in: ' + IALStatusFileName);

	if (nlapiGetContext().getCompany() != 'TSTDRV1191966'){
		var bundlePath = 'SuiteBundles/Bundle '+ nlapiGetContext().getBundleId();
	}
	else {
		var bundlePath = 'SuiteScripts';
	}

	var FolderSrch = nlapiSearchRecord('folder', null, [new nlobjSearchFilter('name', null, 'contains', bundlePath)],[new nlobjSearchColumn('internalid')]);

	var folderId;
	if (FolderSrch)
	{
		if (FolderSrch.length == 1)
		{
			folderId = FolderSrch[0].getId();
		}
		else{
			throw 'Impossibile trovare la cartella bundle IAL: ' + bundlePath;
		}
	} else {
		throw 'Impossibile trovare la cartella bundle IAL: ' + bundlePath;
	}

	var statusFile = nlapiCreateFile(IALStatusFileName, 'PLAINTEXT', '');
	statusFile.setFolder(folderId);
	var statusFileId = nlapiSubmitFile(statusFile);

	nlapiLogExecution('AUDIT', '_createIALStatusFile', 'End, file created: ' +statusFileId);

	return statusFileId;
};

var _getIALSchedStatusLocation = function(PrefixFileName){

	nlapiLogExecution('AUDIT', '_getIALSchedStatusLocation', 'Begin: ' + PrefixFileName);
	var IALStatusFileName = PrefixFileName + 'SchedStatus.json';

	var GLSchedStatusSrc = nlapiSearchRecord('file', null, [new nlobjSearchFilter("name", null, "is", IALStatusFileName)], [new nlobjSearchColumn('folder'), new nlobjSearchColumn('name')]);

	if (GLSchedStatusSrc) {
		if(GLSchedStatusSrc.length > 0) {
			var folderId = GLSchedStatusSrc[0].getValue('folder');
			var fileName = GLSchedStatusSrc[0].getValue('name');
			var fileId = GLSchedStatusSrc[0].getId();
			return {'folderId': folderId, 'fileId': fileId, 'fileName':fileName};
		} else {
			nlapiLogExecution('AUDIT', '_getIALSchedStatusLocation', 'File Not Existent');
			var fileId = _createIALStatusFile(IALStatusFileName);
			nlapiLogExecution('AUDIT', '_getIALSchedStatusLocation', 'File created: ' + fileId + ' calling again _getGLSchedStatusLocation');
			_getIALSchedStatusLocation(IALStatusFileName);
		}
	} else {
		nlapiLogExecution('AUDIT', '_getIALSchedStatusLocation', 'File Not Existent');
		var fileId = _createIALStatusFile(IALStatusFileName);
		nlapiLogExecution('AUDIT', '_getIALSchedStatusLocation', 'File created: ' + fileId + ' calling again _getGLSchedStatusLocation');
		_getIALSchedStatusLocation(IALStatusFileName);
	}

};


_formatNumber = function(params) {
	var number = params.number;         // numero da formattare
	var sepDecimale = params.sepDecimale||',';           // separatore decimale
	var sepMigliaia = params.sepMigliaia||'.';           // separatore delle migliaia
	var decimali = params.decimali||2;             // numero di cifre decimali
	var bArrotonda = true;            // se vale true, il numero viene arrotondato, altrimenti troncato
	var applicaSepMigliaia = true;           // se vale false, il separatore delle migliaia non viene applicato

	if(typeof params.bArrotonda != "undefined") {
		bArrotonda = params.bArrotonda;
	}

	if(typeof params.applicaSepMigliaia != "undefined") {
		applicaSepMigliaia = params.applicaSepMigliaia;
	}

	if (bArrotonda)
	{
		number = arrotondaNumero({
			number: number,
			decimali: decimali
		});
	}

	// ----------------------------
	number = '' + safeParseFloat(number);
	// ----------------------------
	var saParti = number.split('.');
	// ----------------------------
	var parteDecimale = '';
	if (saParti.length > 1)
	{
		parteDecimale = saParti[1];
	}
	for (var i = 0; i < decimali; i++)
	{
		parteDecimale += '0';
	}
	parteDecimale = parteDecimale.substr(0, decimali);
	if (parteDecimale.length > 0)
	{
		parteDecimale = sepDecimale + parteDecimale;
	}
	// ----------------------------
	var parteIntera = saParti[0];
	if ((sepMigliaia != '') && (applicaSepMigliaia != false))
	{
		var regexp = /(\d+)(\d{3})/;
		while (regexp.test(parteIntera))
		{
			parteIntera = parteIntera.replace(regexp, '$1' + sepMigliaia + '$2');
		}
	}
	// ----------------------------
	return parteIntera + parteDecimale;
};

var arrotondaNumero = function(params) {
	var number = params.number;
	var decimali = params.decimali||2;

	var potenza10 = 1;
	for (var i = 0; i < decimali; i++)
	{
		potenza10 *= 10;
	}

	var numberShifted = Math.round(number * potenza10);

	return numberShifted / potenza10;
};

var safeParseFloat = function(numberString) {
	if (numberString == null
		|| typeof(numberString) == 'undefined')
	{
		numberString = '';
	}

	var b1stParamIsArray = (typeof numberString == 'object');

	var saStrings = numberString;
	var numbers = new Array();
	if (!b1stParamIsArray)
	{
		saStrings = new Array(''+saStrings);
	}
	for (var i = 0; i < saStrings.length; i++)
	{
		var nFloat = parseFloat(''+saStrings[i], 10);
		if (isNaN(nFloat))
			nFloat = 0;
		numbers.push(nFloat);
	}

	if (!b1stParamIsArray)
	{
		return numbers[0];
	}

	return numbers;
};

var _formatDate = function(date, format) {

	var sDateFormatted = '';
	var nAnno = date.getFullYear();
	var nMese = date.getMonth() + 1;
	var nGiorno = date.getDate();
	var nOre = date.getHours();
	var nMinuti = date.getMinutes();
	var nSecondi = date.getSeconds();
	var nMillisecondi = date.getMilliseconds();
	switch (format) {
		case 'DDMMYY':
			sDateFormatted = ('00' + nGiorno).slice(-2)
				+ ('00' + nMese).slice(-2)
				+ ('00' + nAnno).slice(-2);
			break;

		case 'DDMMYYYY':
			sDateFormatted = ('00' + nGiorno).slice(-2)
				+ ('00' + nMese).slice(-2)
				+ ('0000' + nAnno).slice(-4);
			break;

		case 'DD/MM/YYYY':
			sDateFormatted = ('00' + nGiorno).slice(-2)
				+ '/'
				+ ('00' + nMese).slice(-2)
				+ '/'
				+ ('0000' + nAnno).slice(-4);
			break;

		case 'YYYYMMDD':
			sDateFormatted = ('0000' + nAnno).slice(-4)
				+ ('00' + nMese).slice(-2)
				+ ('00' + nGiorno).slice(-2);
			break;

		case 'YYYY-MM-DD':
			sDateFormatted = ('0000' + nAnno).slice(-4)
				+ '-'
				+ ('00' + nMese).slice(-2)
				+ '-'
				+ ('00' + nGiorno).slice(-2);
			break;

		case 'YYYYMMDDhhmmsszzz':
			sDateFormatted = ('0000' + nAnno).slice(-4)
				+ ('00' + nMese).slice(-2)
				+ ('00' + nGiorno).slice(-2)
				+ ('00' + nOre).slice(-2)
				+ ('00' + nMinuti).slice(-2)
				+ ('00' + nSecondi).slice(-2)
				+ ('000' + nMillisecondi).slice(-3);
			break;

		case 'YYYY-MM-DDThh:mm:ss':
			sDateFormatted = ('0000' + nAnno).slice(-4)
				+ '-'
				+ ('00' + nMese).slice(-2)
				+ '-'
				+ ('00' + nGiorno).slice(-2)
				+ 'T'
				+ ('00' + nOre).slice(-2)
				+ ':'
				+ ('00' + nMinuti).slice(-2)
				+ ':'
				+ ('00' + nSecondi).slice(-2);
			break;

		default:
			throw 'function _formatDate  formatodata: "' + format + '" non valido.';
			break;
	}
	return sDateFormatted;
};
define('CLU_Searches_v3', ['module'],
	function (module) {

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

		return {
			getResults: _getResults,
			getAllResultsFromASearch: _getAllResultsFromASearch
		}
	});
define('CLU_Searches_v1', ['module'],
	function (module) {
		var _getAllResultsFromASearch = function (oSearch, schedScriptHandler) {
			var oaResults = [];
			var oaTmpResults = [];
			var oResultSet = oSearch.runSearch();

			var nTotPagineEstratte = 0;
			do
			{
				nlapiLogExecution('AUDIT', '_getResults', 'Start Getting results for page: ' + nTotPagineEstratte);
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
				nlapiLogExecution('AUDIT', '_getResults', 'End, got results for page: ' + nTotPagineEstratte);
			}
			while (oaTmpResults.length >= 1000);

			return oaResults;
		};

		// fieldmap: array of objs {
		//      mapto: output field id,
		//      getfrom: ns fieldid,
		//      join: ns join id,
		//      aggrcriteria: ns aggregation creteria
		//      type: 'text'
		// }

		/*
        * _getResults object parameter {
        *   rectype: netsuite record type
        *   ssid: saved search internalid
        *   fields: field map
        *   filters: saved search filters
        *   scheduledScriptHandler: handler for scheduled scripts
        *   formulafields: formula Fields ids
        *   cols: additional columns for the saved search
        * }
        * */
		var _getResults = function (p) {
			if(p) {
				var recordtype = p.rectype||null,
					searchid = p.ssid||null,
					fieldmap = p.fields||null,
					SearchFilters = p.filters||null,
					schedScriptHandler = p.scheduledScriptHandler||null,
					formulaFieldsId = p.formulafields||null,
					additionalCols = p.cols||null;
			}else{
				throw 'function _getResults error: no object parameter has been defined'
			}

			if(!searchid){
				throw 'function _getResults error: no ssid key (saved search internalid) has been defined'
			}

			var LibLog = false;
			if (typeof __LogLibs != 'undefined') {
				if (typeof __LogLibs['_getResults'] != 'undefined') {
					LibLog = true;
					nlapiLogExecution('DEBUG', '_getResults', 'LibLog _getResults true');
				}
			}

			if (LibLog) nlapiLogExecution('DEBUG', '_getResults', 'Going to load search');

			nlapiLogExecution('AUDIT', '_getResults', 'Loading searchid: ' + searchid);
			var Srch = nlapiLoadSearch(recordtype, searchid);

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
					if (LibLog) nlapiLogExecution('DEBUG', '_getResults', 'Adding additional filters');
					Srch.addFilters(SearchFilters);
				}
				else {
					if (typeof SearchFilters.expr != 'undefined') {
						if (LibLog) nlapiLogExecution('DEBUG', '_getResults', 'Adding filter expressions');
						Srch.setFilterExpression(SearchFilters.expr);
					}
				}
			}

			if (typeof __CloneSearchForDebugFilters != 'undefined') {
				if (LibLog) nlapiLogExecution('DEBUG', '_getResults', '__CloneSearchForDebugFilters not undefined');

				if (typeof __CloneSearchForDebugFilters[searchid] != 'undefined') {
					if (LibLog) nlapiLogExecution('DEBUG', '_getResults', '__CloneSearchForDebugFilters not undefined for this searchid, going to clone search for debug filters: ' + searchid);

					var ClonedSrch = nlapiCreateSearch(Srch.getSearchType(), null, Srch.getColumns());

					var SrchFilterExpression = Srch.getFilterExpression();
					if (LibLog) nlapiLogExecution('DEBUG', '_getResults', 'SrchFilterExpression: ' + JSON.stringify(SrchFilterExpression));

					if (SearchFilters) {
						if (typeof SearchFilters.length != 'undefined') {
							if (LibLog) nlapiLogExecution('DEBUG', '_getResults', 'Adding additional filters to cloned search');
							ClonedSrch.addFilters(SearchFilters);
						}
						else {
							if (typeof SearchFilters.expr != 'undefined') {
								if (LibLog) nlapiLogExecution('DEBUG', '_getResults', 'Adding filter expressions to cloned search');
								ClonedSrch.setFilterExpression(SearchFilters.expr);
							}
						}
					}


					var newSearchName = searchid + '_' + getRandString(6, '#A');

					if (LibLog) nlapiLogExecution('DEBUG', '_getResults', 'Got new name for Saved Search (going to save search): ' + newSearchName);

					ClonedSrch.saveSearch(newSearchName, 'customsearch_' + getRandString(6, '#a'));
				}
			}

			if (LibLog) nlapiLogExecution('DEBUG', '_getResults', 'Going to _getAllResultsFromASearch');

			var Rst = _getAllResultsFromASearch(Srch, schedScriptHandler);

			if (LibLog) nlapiLogExecution('DEBUG', '_getResults', 'Rst: ' + Rst.length);


			if (!fieldmap && Rst.length > 0) {
				if (LibLog) nlapiLogExecution('DEBUG', '_getResults', 'auto discovering search fields');

				var fields = Rst[0].getAllColumns();

				if (LibLog) nlapiLogExecution('DEBUG', '_getResults', 'columns: ' + fields.length);

				fieldmap = [];
				var crossColumnsCounter = 0;
				var ColumnsObjsMap = {};
				for (var i = 0; i < fields.length; i++) {


					var fielddefinition = {};

					if (fields[i].getFormula() && fields[i].getFormula() != '') {
						fielddefinition.formula = fields[i].getFormula();

						if (LibLog) nlapiLogExecution('DEBUG', '_getResults', 'got formula: ' + fielddefinition.formula);
					}

					if (fields[i].getFunction() && fields[i].getFunction() != '') {
						fielddefinition.function = fields[i].getFunction();

						if (LibLog) nlapiLogExecution('DEBUG', '_getResults', 'got function: ' + fielddefinition.function);
					}

					if (fields[i].getLabel() && fields[i].getLabel() != '') {
						fielddefinition.label = fields[i].getLabel();

						if (LibLog) nlapiLogExecution('DEBUG', '_getResults', 'got label: ' + fielddefinition.label);
					}

					var prefixForFormula = '';
					if (fielddefinition.formula) {
						prefixForFormula = 'formula_' + crossColumnsCounter;

						if (formulaFieldsId) {
							if (typeof formulaFieldsId[prefixForFormula] != 'undefined')
								prefixForFormula = formulaFieldsId[prefixForFormula];
						}


						if (LibLog) nlapiLogExecution('DEBUG', '_getResults', 'Mapping prefixForFormula into ColumnsObjsMap: ' + prefixForFormula);

						crossColumnsCounter++;
						ColumnsObjsMap[prefixForFormula] = fields[i];
					}


					if (LibLog) nlapiLogExecution('DEBUG', '_getResults', 'got prefixForFormula: ' + prefixForFormula);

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

				if (LibLog) nlapiLogExecution('DEBUG', '_getResults', 'Record: ' + JSON.stringify(Record));

				for (var i = 0; i < fieldmap.length; i++) {
					field = fieldmap[i];

					if (LibLog && index == 0) {
						if (LibLog) nlapiLogExecution('DEBUG', '_getResults', 'field definition: ' + JSON.stringify(field));
					}

					if (field.prefixForFormula) {
						if (LibLog && index == 0) {

							nlapiLogExecution('DEBUG', '_getResults', 'getting value from formula for: ' + field.prefixForFormula);
						}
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

			nlapiLogExecution('AUDIT', '_getResults', 'End MappedRecord.length: ' + mappedRecords.length);

			return mappedRecords;
		};

		return {
			getResults: _getResults,
			getAllResultsFromASearch: _getAllResultsFromASearch
		}
	});
define('CLU_JSONFileCacher_v1', ['CLU_Searches_v1', 'module'],
	function (Search, module) {

		var _updateCached = function (params) {
			var newObj = params.newObj,
				oldObj = params.oldObj,
				fileName = params.fileName,
				folderId = params.folderId,
				removeKeys = params.removeKeys,
				removeTransactions = params.removeTransactions,
				ssid = params.ssid;

			var cachedObj = oldObj ? oldObj : this.getCached(fileName, ssid);

			var fileIds = _.pluck(Search.getResults({
				ssid: ssid,
				filters: [new nlobjSearchFilter('name', null, 'startswith', (fileName + '-'))]
			}), 'internalid');

			_.each(removeKeys, function (key) {
				cachedObj = _.omit(cachedObj, key);
				nlapiLogExecution('DEBUG', module.id, 'Deleted line ' + key + ' from cache');
			});
			_.each(removeTransactions, function (tranId) {
				var transactionLinesKeys = _.filter(_.keys(cachedObj), function(key){
					return key.indexOf(tranId + '_') == 0;
				});

				_.each(transactionLinesKeys, function(key){
					cachedObj = _.omit(cachedObj, key);
					nlapiLogExecution('DEBUG', module.id, 'Deleted line ' + key + ' from cache');
				});

			});
			cachedObj = _.extend(cachedObj, newObj);

			var updatedString = JSON.stringify(cachedObj);
			var chunk_msgs = [];
			var hop = 10000000;
			var start = 0;
			do {
				chunk_msgs.push(updatedString.slice(start, start += hop));
			} while (start < updatedString.length);

			var file;
			var fileId;
			_.each(chunk_msgs, function (chunk, index) {
				file = nlapiCreateFile(fileName + '-' + (index + 1), 'PLAINTEXT', chunk);
				file.setEncoding('UTF-8');
				file.setFolder(folderId);
				fileId = nlapiSubmitFile(file);
				fileIds = _.without(fileIds, fileId.toString());
				nlapiLogExecution('DEBUG', module.id, 'Submitted cache file: ' + fileName + '-' + (index + 1));
			});

			_.each(fileIds, function (id) {
				nlapiDeleteFile(id);
				nlapiLogExecution('DEBUG', module.id, 'Deleted cache file with internalid ' + id);
			});

			return JSON.parse(updatedString || '{}');
		};

		var _getCached = function (fileName, ssid) {
			var fileContent = '';
			var file;
			var fileIds = _.pluck(Search.getResults({
				ssid: ssid,
				filters: [new nlobjSearchFilter('name', null, 'startswith', (fileName + '-'))]
			}), 'internalid');

			_.each(fileIds, function (fileId) {
				file = nlapiLoadFile(fileId);
				fileContent += file.getValue();
				nlapiLogExecution('DEBUG', module.id, 'Loaded cached JSON file: ' + file.getName());
			});
			if (fileIds.length < 1) {
				nlapiLogExecution('DEBUG', module.id, 'No cached JSON files found with name: ' + fileName);
			}
			return JSON.parse(fileContent || '{}');
		};

		return {
			updateCached: _updateCached,
			getCached: _getCached
		}
	});
define('CLU_TemplateMerger_v1', ['module'],
	function (module) {
		var _mergePDF = function (template, bindObj) {
			var pdfString = _merge(template, bindObj);
			try {
				return nlapiXMLToPDF(pdfString);
			} catch (err) {
				throw 'Some error occurred while creating PDF: ' + err.toString();
			}
		};

		var _merge = function (template, bindObj) {
			var tmpl = _.template(template);
			return tmpl(bindObj);
		};

		return {
			merge: _merge,
			mergePDF: _mergePDF
		}
	});
define('IL_GeneralLedgerTemplate',
	function() {

		var TemplateSrch =  nlapiSearchRecord('file', null, [
				new nlobjSearchFilter("name", null, "is", 'IL_GeneralLedger.html')
			],
			[
				new nlobjSearchColumn('folder'), new nlobjSearchColumn('name')
			]);

		if (!TemplateSrch){
			throw 'GENLEDG001: Impossibile trovare il template IL_GeneralLedger.html, contattare l\'assistenza.'
		}

		var WhtTemplateId = TemplateSrch[0].getId();

		var HtmlFileContent = nlapiLoadFile(WhtTemplateId).getValue();

		return HtmlFileContent
	});
define('CLU_Log_v3', ['module'], function (module) {

	nlapiLogExecution = _.wrap(nlapiLogExecution, function (fn) {
		var adjustedArgs = _.toArray(arguments).slice(1);
		adjustedArgs[1] += '';

		if (typeof adjustedArgs[2] != 'undefined' && typeof adjustedArgs[2] == 'string') {
			var chunk_msgs = adjustedArgs[2].match(/.{1,3999}/g);

			if (chunk_msgs) {
				for (var i = 0; i < chunk_msgs.length; i++) {
					adjustedArgs[2] = chunk_msgs[i];
					fn.apply(this, adjustedArgs);
				}
			} else {
				nlapiLogExecution('ERROR', 'Avoiding wrong log', 'Avoiding wrong log');
			}

		}
		else {
			nlapiLogExecution('ERROR', 'nlapiLogExecution', 'Cannot log specified variable, type: ' + typeof adjustedArgs[2]);
		}

	});

	_LogJsonToFile2 = function (name, logstring, folderid, schedScriptHandler) {
		var LocalbEnableLogOnFile = false;

		if (typeof bEnableLogOnFile != 'undefined') {
			LocalbEnableLogOnFile = (bEnableLogOnFile == 'T')
		}

		try {
			if (LocalbEnableLogOnFile && (folderid > 0 || folderid == -15)) {

				nlapiLogExecution('DEBUG', '_LogJsonToFile2', 'Logging to file: bEnableLogOnFile: ' + LocalbEnableLogOnFile + ' folderIdForLogOnFile: ' + folderid)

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
			nlapiLogExecution('ERROR', '_LogJsonToFile2', 'Cannot save the log to file: ' + oExc.toString())
		}
	}

	_CreateJSONFile = function (fileName, logString, folderId) {
		if (typeof folderId == 'undefined') {
			folderId = -15;
		}

		try {
			if (!logString) {
				throw 'filename: ' + fileName + ', you must specify a string for save into JSON file, logString: ' + logString
			}

			var fileValue,
				maxFileSize,
				file,
				fileCount,
				i;
			i = 0;
			fileCount = 0;
			maxFileSize = 10 * 1024 * 1000;

			while (i < logString.length) {
				fileCount++;
				fileValue = logString.slice(i, i += maxFileSize);
				file = nlapiCreateFile(fileName + '_' + fileCount + '.json', 'PLAINTEXT', fileValue);
				file.setFolder(folderId);
				if (typeof schedScriptHandler != 'undefined') {
					schedScriptHandler.checkIfICanContinueOrRescheduleScript();
				}
				nlapiSubmitFile(file);
				nlapiLogExecution('DEBUG', module.id + ' - [createJSONFile]', 'Created file ' + fileName + '_' + fileCount + '.json');
			}
		}
		catch (oExc) {
			nlapiLogExecution('ERROR', '_LogToFile', 'Cannot save the log to file: ' + oExc.toString())
		}
	};

	return {
		createJSONFile: _CreateJSONFile,
		logJsonToFile2: _LogJsonToFile2
	}
});

var that = this;
define('GeneralLedger.Model', ['CLU_Searches_v3', 'CLU_JSONFileCacher_v1', 'CLU_TemplateMerger_v1', 'IL_GeneralLedgerTemplate', 'CLU_Log_v3', 'module'],
	function (Search, Cache, TemplateMerger, templateGeneralLedger, Log, module) {
		var IS_DEV_ENV = nlapiGetContext().getCompany() == 'TSTDRV1191966';
		var isEvisoProd = nlapiGetContext().getCompany() == '3660741';
		var IS_EVISO = nlapiGetContext().getCompany() == '3660741';
		var isV75Prod = nlapiGetContext().getCompany() == '4138857';
		var IS_PIKSEL = nlapiGetContext().getCompany() == '1015928';
		var IS_SEC = nlapiGetContext().getCompany() == '4540565';
		var MAX_LINES_PER_PAGE = 34;  //before it was 21
		if(isEvisoProd){
			MAX_LINES_PER_PAGE = 33;
		}
		if(isV75Prod){
			MAX_LINES_PER_PAGE = 33;
		}
		if(IS_PIKSEL){
			MAX_LINES_PER_PAGE = 33;
		}
		if(IS_SEC){
			MAX_LINES_PER_PAGE = 32;
		}
		var MAX_PAGES_PER_FILE = 1700;
		var FILE_SS = 'customsearch_clu_il_gl_files';

		//****************************************************
		// Inizio del codice che non andrebbe in questo modulo
		//****************************************************
		var _getBundleFolderPath = function (folderName) {
			nlapiLogExecution('DEBUG', '_getBundleFolderPath', 'Getting full path folder and going to get bundleid via context');
			var bundleId = nlapiGetContext().getBundleId();
			nlapiLogExecution('DEBUG', '_getBundleFolderPath', 'Got bundleId: ' + bundleId);
			if (!bundleId) {
				bundleId = '38749';
			}
			var FullPath = 'SuiteBundles/Bundle ' + bundleId + '/' + folderName;
			nlapiLogExecution('DEBUG', '_getBundleFolderPath', 'Got full path folder: ' + FullPath);
			return FullPath;
		};

		var _getTransactionTypeAdditionalInfoFromType = function (tranType) {
			var types = {
				"Estimate": "Offerta",
				"CustInvc": "Fattura vendita",
				"CustCred": "Nota credito cliente",
				"VendBill": "Fattura acquisto",
				"ItemShip": "Bolla di consegna cliente",
				"Journal": "Prima nota",
				"SalesOrd": "Ordine di vendita",
				"CashSale": "Corrispettivo",
				"CashRfnd": "Reso per cassa",
				"CustPymt": "Pagamento",
				"PurchOrd": "Ordine di acquisto",
				"CustRfnd": "Reso finanziario a cliente",
				"VendPymt": "Pagamento fattura acquisto",
				"VendCred": "Nota credito fornitore",
				"CustDep": "Deposito cliente",
				"Deposit": "Deposito",
				"DepAppl": "Deposito in acconto",
				"Build": "Distinta di assemblaggio / montaggio",
				"Unbuild": "Distinta di disassemblaggio / smontaggio",
				"VendCard": "Pagamento carta di credito aziendale",
				"BinWksht": "Lista ubicazioni di magazzino da trasferire",
				"BinTrnfr": "Trasferimento ubicazioni di magazzino",
				"CardRfnd": "Reso con carta di credito",
				"Check": "Assegno",
				"Commissn": "Provvigione",
				"CardChrg": "Carta di credito",
				"FxReval": "Rivalutazione divisa estera",
				"ExpRept": "Elenco spese",
				"InvAdjst": "Aggiornamento inventario",
				"InvDistr": "Distribuzione inventario",
				"InvTrnfr": "Trasferimento inventario",
				"InvWksht": "Scheda inventario",
				"ItemRcpt": "Bolla di consegna fornitore",
				"LiaAdjst": "Aggiornamento passivita'",
				"Opprtnty": "Opportunita'",
				"Paycheck": "Pagamento paghe",
				"YtdAdjst": "Aggiornamento paghe",
				"LiabPymt": "Verifica passivita' paghe",
				"RtnAuth": "Autorizzazione reso",
				"TaxPymt": "Pagamento tasse vendita",
				"CustChrg": "Estratto conto spese",
				"TaxLiab": "Pagamento tasse",
				"Transfer": "Trasferimento ",
				"VendAuth": "Autorizzazione reso a fornitore",
				"WorkOrd": "Ordine di produzione",
				"WOIssue": "Invio da ordine di lavoro",
				"WOClose": "Chiusura ordine di lavoro",
				"WOCompl": "Completamento ordine di lavoro",
				"GLAdj": "Prima Nota di Aggiustamento",
				"PEJrnl": "Prima Nota"
			};
			return types[tranType] || ('Prima Nota ' + tranType);
		};

		var _getSubsidiaryInfo = function (subsidiaryId) {
			var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');
			var subsidiaryRec;
			var retObj = {};

			//TODO!! Qui prendere iva di gruppo!

			var partitaIVAGruppoRecs = Search.getResults({
				rectype: 'customrecord_il_vat_group',
				cols: [
					{name: 'name'},
					{name: 'custrecord_il_vat_group_vat_numb'},
					{name: 'custrecord_il_vat_group_subsidiary'},
					{name: 'custrecord_il_vat_group_denomination'}
				]
			});

			retObj.vatRegNumber = '';
			retObj.vatRegNumberLabel = 'Partita Iva:';

			if (isOW) {
				try {
					subsidiaryRec = nlapiLoadRecord('subsidiary', subsidiaryId);
				}
				catch (exc) {
					throw 'Error loading subsidiary\'s information, subsidiary id: ' + subsidiaryId
				}
				retObj.vatRegNumber = nlapiEscapeXML(subsidiaryRec.getFieldValue('federalidnumber'));


				var subsidiaryPartitaIVAGruppo = _.find(partitaIVAGruppoRecs , function(rec) {
					return rec.custrecord_il_vat_group_subsidiary == subsidiaryId;
				});

				if(typeof subsidiaryPartitaIVAGruppo != 'undefined'){
					retObj.vatRegNumber = subsidiaryPartitaIVAGruppo.custrecord_il_vat_group_vat_numb;
					retObj.vatRegNumberLabel = 'Partita IVA di Gruppo IVA:';
				}
			}
			else {
				subsidiaryRec = nlapiLoadConfiguration('companyinformation');
				retObj.vatRegNumber = nlapiEscapeXML(subsidiaryRec.getFieldValue('employerid'));

				if(partitaIVAGruppoRecs.length>0){
					retObj.vatRegNumber = partitaIVAGruppoRecs[0].custrecord_il_vat_group_vat_numb;
					retObj.vatRegNumberLabel = 'Partita IVA di Gruppo IVA:';
				}

			}

			retObj.companyLegalName = nlapiEscapeXML(subsidiaryRec.getFieldValue('legalname'));
			retObj.fiscalCode = nlapiEscapeXML(subsidiaryRec.getFieldValue('custrecord_clu_il21'));
			retObj.atecoActivityCode = nlapiEscapeXML(subsidiaryRec.getFieldValue('custrecord_clu_il22'));
			retObj.atecoActivityDescription = nlapiEscapeXML(subsidiaryRec.getFieldValue('custrecord_clu_il23'));

			var address = subsidiaryRec.getFieldValue('custrecord_clu_il_address');
			var city = subsidiaryRec.getFieldValue('custrecord_clu_il_city');
			var zip = subsidiaryRec.getFieldValue('custrecord_clu_il_zip');
			var state = subsidiaryRec.getFieldValue('state');

			var companyAddress = address ? (address + ', ') : '';
			companyAddress += city ? (city + ' ') : '';
			companyAddress += zip ? (zip + ' - ') : '';
			companyAddress += state ? (state + ' ') : '';

			retObj.companyAddress = nlapiEscapeXML(companyAddress);

			return retObj;
		};

		var _sumKey = function (arr, key) {
			return _.reduce(
				_.pluck(arr, key),
				function (memo, num) {
					return parseFloat(memo || 0) + parseFloat(num || 0);
				});
		};

		var _roundNum = function (num) {
			return Math.round(num * 100) / 100;
		};

		var _getFolderId = function (folderName) {
			var FolderSrch = nlapiSearchRecord('folder', null, [
					new nlobjSearchFilter('name', null, 'contains', folderName)
				],
				[
					new nlobjSearchColumn('internalid')
				]);

			if (FolderSrch) {
				if (FolderSrch.length == 1) {
					return FolderSrch[0].getId();
				} else {
					throw 'Bundle is not configured, please contact support: got more results for folder ' + folderName
				}
			} else {
				throw 'Bundle is not configured, please contact support: got no results for folder ' + folderName
			}
		};
		//****************************************************
		// Fine del codice che non andrebbe in questo modulo
		//****************************************************

		var _updatePeriodRecord = function (period, valuesObj, schedScriptHandler) {
			var fields = [
				'custrecord_clu_il_final_credit_amount',
				'custrecord_clu_il_final_debit_amount',
				'custrecord_clu_il_final_page_number',
				'custrecord_clu_il_final_row_number',
				'custrecord_clu_il_last_cached',
				'custrecord_clu_il_last_refresh',
				'custrecord_clu_il_gl_last_pdf_creation',
				'custrecord_clu_il_gl_period_error'];
			var values = [
				valuesObj.finalCreditAmount,
				valuesObj.finalDebitAmount,
				valuesObj.finalPageNumber,
				valuesObj.finalRowNumber,
				valuesObj.lastCached,
				valuesObj.lastRefresh,
				valuesObj.lastPDFCreation,
				valuesObj.error];

			if (schedScriptHandler) {
				schedScriptHandler.checkIfICanContinueOrRescheduleScript();
			}

			nlapiSubmitField('customrecord_clu_il_gl_fiscal_periods', period.internalid, fields, values);
			nlapiLogExecution('AUDIT', module.id, 'Period ' + period.internalid + ' - Updated GL Fiscal Period Record');
			nlapiLogExecution('DEBUG', module.id, 'Period ' + period.internalid + ' - New values: ' + JSON.stringify(_.object(fields, values)));
		};

		var _generateAndSavePdf = function (bindObj, name, descr, deleteFilesBeforeCreate, schedScriptHandler, onlyUpdateDescr, index) {
			if (schedScriptHandler) {
				schedScriptHandler.checkIfICanContinueOrRescheduleScript();
			}

			if (index && index > 0) {//specificare index SOLO in caso sia una creazione di un aggragato "speciale", cioè causata da un numero eccessivo di pagine
				deleteFilesBeforeCreate = false;
			}

			var fileIds = _.pluck(Search.getResults({
				ssid: FILE_SS,
				filters: [new nlobjSearchFilter('name', null, 'startswith', name + '-')]
			}), 'internalid');
			var GLOutputFolderId = IS_DEV_ENV ? 2503 : _getFolderId('IL_GL2_PDF');

			if (onlyUpdateDescr && fileIds.length > 0) {
				_.each(fileIds, function (id, index) {
					if (schedScriptHandler) {
						schedScriptHandler.checkIfICanContinueOrRescheduleScript();
					}
					_saveFile(nlapiLoadFile(id), name + '-' + (index + 1) + '.pdf', descr, GLOutputFolderId, onlyUpdateDescr);
				});
			} else {
				_.each(fileIds, function (id) {

					if (deleteFilesBeforeCreate) {
						nlapiLogExecution('DEBUG', module.id, 'Deleting file with internalid ' + id);
						if (schedScriptHandler) {
							schedScriptHandler.checkIfICanContinueOrRescheduleScript();
						}
						nlapiDeleteFile(id);
					} else {
						nlapiLogExecution('DEBUG', module.id, 'Avoid deleting file with internalid ' + id);
					}
				});
				var i = 0;
				index = index ? index : 0;

				nlapiLogExecution('DEBUG', module.id, 'Going to process (for merging) ' + bindObj.pages.length + ' pages for file ' + name);

				while (i < bindObj.pages.length) {
					index++;
					var fileBindObj = {};
					bindObj.pages = bindObj.pages.slice(i);
					fileBindObj.pages = bindObj.pages.slice(0, MAX_PAGES_PER_FILE);
					i = MAX_PAGES_PER_FILE;
					fileBindObj.header = {};
					fileBindObj.header = bindObj.header;
					fileBindObj.maxlinesperpage = MAX_LINES_PER_PAGE;
					if (schedScriptHandler) {
						schedScriptHandler.checkIfICanContinueOrRescheduleScript();
					}

					var fullSpaceImgSrch = nlapiSearchRecord('file', null, ([new nlobjSearchFilter("name", null, "is", 'CLU_IL_Spacer.png')]));

					if (!fullSpaceImgSrch) {
						fullSpaceImgSrch = [];
					}

					if (fullSpaceImgSrch.length > 0) {
						var fullSpaceImgId = fullSpaceImgSrch[0].getId();
					} else {
						throw 'CLU_IL_Spacer.png missing in environment, please contact support'
					}

					fileBindObj.spacerImgURL = nlapiEscapeXML(nlapiLoadFile(fullSpaceImgId).getURL());

					var fileHtml = templateGeneralLedger;

					nlapiLogExecution('DEBUG', module.id, 'Going to process merge chunk of ' + fileBindObj.pages.length + ' pages for file ' + name);

					var file = TemplateMerger.mergePDF(fileHtml, {obj: fileBindObj});

					_saveFile(file, name + '-' + index + '.pdf', descr, GLOutputFolderId, onlyUpdateDescr);
					fullSpaceImgSrch = null;
					fileBindObj = null;
					fileHtml = null;
					file = null;
				}
			}
			return index
		};

		var _saveFile = function (file, name, descr, folder, onlyUpdateDescr) {
			file.setName(name);
			file.setDescription(descr);
			file.setFolder(folder);
			nlapiSubmitFile(file);
			file = null;
			nlapiLogExecution('AUDIT', module.id, 'Submitted file: ' + name + (onlyUpdateDescr ? ' (only update description)' : ''));
			return true;
		};

		var _getPeriodBindObjPages = function (periodLines, startPageNumber, startCreditAmount, startDebitAmount, period, periodActualRefresh) {
			var i = 0;
			var pages = [];
			while (i < periodLines.length) {
				pages.push(periodLines.slice(i, i += MAX_LINES_PER_PAGE));
			}

			var periodBindObjPages = [];
			var pageCreditAmount = 0;
			var pageDebitAmount = 0;
			var previousProgressivePageCreditAmount = startCreditAmount;
			var previousProgressivePageDebitAmount = startDebitAmount;
			var progressiveCreditAmount = startCreditAmount;
			var progressiveDebitAmount = startDebitAmount;

			var pageNum = period.startPageNumber;
			_.each(pages, function (pageLines) {
				pageNum++;
				var page = {};

				pageCreditAmount = _sumKey(pageLines, 'ca') || 0;
				pageDebitAmount = _sumKey(pageLines, 'da') || 0;

				page.lines = _.map(JSON.parse(JSON.stringify(pageLines)), function (line) {
					line.da = _formatNumber({number: line.da});
					line.ca = _formatNumber({number: line.ca});
					return line;
				});
				progressiveCreditAmount += pageCreditAmount;
				progressiveDebitAmount += pageDebitAmount;
				page.progressiveCreditAmount = _formatNumber({number: progressiveCreditAmount});
				page.progressiveDebitAmount = _formatNumber({number: progressiveDebitAmount});
				page.pageCreditAmount = _formatNumber({number: _roundNum(pageCreditAmount)});
				page.pageDebitAmount = _formatNumber({number: _roundNum(pageDebitAmount)});
				page.previousProgressivePageCreditAmount = _formatNumber({number: previousProgressivePageCreditAmount});
				page.previousProgressivePageDebitAmount = _formatNumber({number: previousProgressivePageDebitAmount});
				previousProgressivePageCreditAmount = progressiveCreditAmount;
				previousProgressivePageDebitAmount = progressiveDebitAmount;
				page.pageNumber = pageNum;
				page.lastRefreshDateTime = '';
				if(periodActualRefresh){
					page.lastRefreshDateTime = nlapiDateToString(new Date(periodActualRefresh), 'datetime');
				}
				periodBindObjPages.push(page);
			});
			if (period.updatePeriod) {
				period.finalPageNumber = pageNum;
			}
			return periodBindObjPages;
		};

		var _getMissingRecordsIdFilters = function (params, period, internalids) {
			var filterExp = [
				['custbody_clu_il46', 'is', 'F'],
				'AND', ['posting', 'is', 'T'],
				'AND', ['trandate', 'within', period.startDate, period.endDate]
			];
			if (params.subsidiary && params.isOW) {
				filterExp = filterExp.concat(['AND', ['subsidiary', 'anyof', params.subsidiary.toString()]]);
			}
			if (!params.includeCustomGL) {
				filterExp = filterExp.concat(['AND', ['customgl', 'is', 'F']]);
			}
			if (!params.includeZeroLines) {
				filterExp = filterExp.concat(['AND', [['creditamount', 'greaterthan', '0.00'], 'OR', ['debitamount', 'greaterthan', '0.00']]]);
			}
			if (!params.includeAdjustmentPeriods) {
				filterExp = filterExp.concat(['AND', ['accountingperiod.isadjust', 'is', 'F']]);
			}
			if (internalids && internalids.length > 0) {
				filterExp = filterExp.concat(['AND', ['internalid', 'anyof', internalids]]);
			}
			return {expr: filterExp};
		};

		var _getMissingRecordsId = function (params, period, internalids) {
			var srcRes = Search.getResults({
				rectype: 'transaction',
				ssid: 'customsearch_clu_il_gl_transactionids',
				filters: _getMissingRecordsIdFilters(params, period, internalids)
			});

			return _.difference(internalids, _.uniq(_.pluck(srcRes, 'internalid')));
		};

		var _getDeletedRecords = function (lastCached) {
			var date = new Date(lastCached);
			return Search.getResults({
				rectype: 'DeletedRecord',
				ssid: 'customsearch_clu_il_gl_deletedrecord',
				filters: [new nlobjSearchFilter('deleteddate', null, 'onorafter', nlapiDateToString(date, 'datetime'))]
			});
		};

		var _handleCache = function (period, periodLinesObj, params) {
			var cachedObj = null;
			var removeKeys = [];
			var heavyRealignRequired = false;

			if (period.lastCached) {
				var deletedRecords = _getDeletedRecords(period.lastCached);
				if (deletedRecords.length > 0) {
					nlapiLogExecution('DEBUG', module.id, 'Found ' + deletedRecords.length + ' deleted records since ' + nlapiDateToString(new Date(period.lastCached), 'datetime'));
					cachedObj = Cache.getCached('GL_cache_' + period.internalid, FILE_SS);
					var deletedIds = [];
					heavyRealignRequired = _.some(deletedRecords, function (deletedRec) { // _.some == _.each with break (return true)
						var lines = _.filter(cachedObj, function (line) {
							return line.t_tx == deletedRec.recordtype && line.tid == deletedRec.name.slice(deletedRec.name.indexOf('#') + 1); // sample deletedRec.name: 'Invoice #123456'
						});
						var delInternalids = _.uniq(_.pluck(lines, 'internalid'));
						if (delInternalids.length == 1) {
							deletedIds.push(delInternalids[0]);
							nlapiLogExecution('DEBUG', module.id, 'Period ' + period.internalid + ' - Found deleted record ' + deletedRec);
						} else if (delInternalids.length > 1) {
							nlapiLogExecution('AUDIT', module.id, 'Period ' + period.internalid + ' - Found ' + delInternalids.length + ' internalids for deleted record ' + deletedRec.name + '. Heavy cache realignment required.');
							return true;
						} else {
							nlapiLogExecution('DEBUG', module.id, 'Period ' + period.internalid + ' - No internalid found for deleted record ' + deletedRec.name);
						}
					});
					if (!heavyRealignRequired) {
						removeKeys = _.filter(_.keys(cachedObj), function (key) {
							return _.contains(deletedIds, key.split('_')[0]);
						});
					} else {
						nlapiLogExecution('AUDIT', module.id, 'Period ' + period.internalid + ' - Start heavy cache realignment for period');
						if (!cachedObj) {
							cachedObj = Cache.getCached('GL_cache_' + period.internalid, FILE_SS);
						}
						var misInternalids = _.uniq(_.pluck(cachedObj, 'internalid'));
						if (misInternalids.length > 0) {
							var missingIds = _getMissingRecordsId(params, period, misInternalids);
							nlapiLogExecution('DEBUG', module.id, 'Period ' + period.internalid + ' - Found ' + missingIds.length + ' missing internalids');
							removeKeys = _.filter(_.keys(cachedObj), function (key) {
								return _.contains(missingIds, key.split('_')[0]);
							});
						}
					}
				}

				var periodLinesIds = _.uniq(_.pluck(periodLinesObj, 'id'));
				nlapiLogExecution('AUDIT', 'TEST', 'periodLinesIds: ' + JSON.stringify(periodLinesIds));

				if (typeof periodLinesIds != 'undefined' && periodLinesIds.length > 0) {
					var transactionThatHaveChangedPostingPeriod = Search.getResults({
						rectype: 'transaction',
						filters: [
							new nlobjSearchFilter('internalid', null, 'anyof', periodLinesIds),
							new nlobjSearchFilter('mainline', null, 'is', 'T'),
							new nlobjSearchFilter('field', 'systemNotes', 'is', 'TRANDOC.KPERIOD'),//posting period
							new nlobjSearchFilter('oldvalue', 'systemNotes', 'isnotempty', null)
						],
						cols: [{name: 'oldvalue', join: 'systemNotes'}, {name: 'date', join: 'systemNotes'}]
					});
					nlapiLogExecution('AUDIT', 'TEST', 'transactionThatHaveChangedPostingPeriod: ' + JSON.stringify(transactionThatHaveChangedPostingPeriod));

					if (transactionThatHaveChangedPostingPeriod.length > 0) {
						nlapiLogExecution('AUDIT', module.id + '_deletedRecord sync', 'Found ' + transactionThatHaveChangedPostingPeriod.length + ' transaction that have changed posting period');

						transactionThatHaveChangedPostingPeriod = _.uniq(_.filter(transactionThatHaveChangedPostingPeriod, function (entry) {
							return nlapiStringToDate(entry.systemNotes_date).getTime() >= period.lastCached;
						}), function (entry) {
							return entry.systemNotes_oldvalue + '_' + entry.id;
						});

						var periodsNames = _.uniq(_.pluck(transactionThatHaveChangedPostingPeriod, 'systemNotes_oldvalue'));

						var groupedTransactions = _.groupBy(transactionThatHaveChangedPostingPeriod, 'systemNotes_oldvalue');

						var allPeriods = Search.getResults({
							rectype: 'customrecord_clu_il_gl_fiscal_periods',
							ssid: 'customsearch_clu_il_gl_fiscalperiodss',
							filters: [
								new nlobjSearchFilter('custrecord_clu_il_gl_subsidiary', 'custrecord_clu_il_par_gl_subs_fy', 'is', params.subsidiary)
							]
						});
						nlapiLogExecution('AUDIT', 'TEST', 'allPeriods: ' + allPeriods.length);
						var periods = _.filter(allPeriods, function (period) {
							return _.contains(periodsNames, period.custrecord_clu_il_fiscal_period_text)
						});
						nlapiLogExecution('AUDIT', 'TEST', 'periods: ' + JSON.stringify(periods));

						_.each(periods, function (period) {
							Cache.updateCached({
								fileName: 'GL_cache_' + period.internalid,
								folderId: IS_DEV_ENV ? 2502 : _getFolderId('IL_GL_cache'),
								removeTransactions: _.pluck(groupedTransactions[period.custrecord_clu_il_fiscal_period_text], 'id'),
								ssid: FILE_SS
							});
						});
					}
				}
			}

			if (!period.lastCached) {
				cachedObj = {}; // If there isn't a period.lastCached, overwrite cache
			}
			if (periodLinesObj && _.keys(periodLinesObj).length > 0) {
				periodLinesObj = Cache.updateCached({
					fileName: 'GL_cache_' + period.internalid,
					newObj: periodLinesObj,
					oldObj: cachedObj,
					folderId: IS_DEV_ENV ? 2502 : _getFolderId('IL_GL_cache'),
					removeKeys: removeKeys,
					ssid: FILE_SS
				});
			} else {
				if (cachedObj && cachedObj != {}) {
					periodLinesObj = cachedObj;
				} else {
					periodLinesObj = Cache.getCached('GL_cache_' + period.internalid, FILE_SS);
				}
			}

			cachedObj = null;
			return periodLinesObj;
		};

		var _mapPeriodLines = function (periodLinesObj, params, startRowNumber, period, accountNames) {
			var rowNum = startRowNumber;
			var lineInternalId = '';

			var periodLines = _.map(periodLinesObj, function (periodLine) {
				var accName = '';
				var accId = periodLine.a;
				if (accountNames[accId]) {
					if (accountNames[accId].name) {
						accName = accountNames[accId].name;
						if (accName.indexOf(' : ') > -1) {
							accName = _.last(accName.split(' : '));
						}
					}
					if (accountNames[accId].number) {

						if (accName.indexOf(accountNames[accId].number) == 0) {
							accName = accName.replace(accountNames[accId].number, '');
						}

						accName = accountNames[accId].number + ' ' + accName
					}
				}

				periodLine.a = accName;
				return periodLine
			});
			periodLines = _.sortBy(periodLines, function (entry) {
				var entryTime = nlapiStringToDate(entry.td).getTime();
				return entryTime + '_' + entry.tid + '_' + entry.id + '_' + entry.l;
			});

			periodLines = _.map(periodLines, function (periodLine) {
				_.each(params.fieldConfig, function (config, key) {
					if (periodLine[key]) {
						periodLine[key] = periodLine[key].toString().slice(0, config.maxChars);
					}
				});
				periodLine.a = nlapiEscapeXML(periodLine.a);
				periodLine.mn = nlapiEscapeXML(periodLine.mn);

				periodLine.tid = nlapiEscapeXML(periodLine.tid);
				periodLine.m = nlapiEscapeXML(periodLine.m);
				periodLine.t = nlapiEscapeXML(_getTransactionTypeAdditionalInfoFromType(periodLine.t)); //deprecato dopo l'aggiuynta di periodLine.m ma mantenuto per retroc

				if (params.increaseRowNumForEachTransaction && lineInternalId == periodLine.id) {
					periodLine.rown = '';
				} else {
					rowNum++;
					periodLine.rown = rowNum;
					lineInternalId = periodLine.id;
				}
				return periodLine;
			});
			if (period.updatePeriod) {
				period.finalRowNumber = rowNum;
			}
			return periodLines;
		};

		var _getGLLines = function (nsFilters) {
			var srcRes = Search.getResults({
				rectype: 'transaction',
				ssid: 'customsearch_clu_il_gl',
				filters: nsFilters
			});
			return _.map(srcRes, function (line) {
				var retObj = {
					id: line.internalid,
					l: line.line,
					td: line.trandate,
					tid: line.tranid,
					//t: line.type,
					t_tx: line.type_text,
					a: line.account,
					da: parseFloat(line.debitamount) || 0,
					ca: parseFloat(line.creditamount) || 0,
					mn: line.mainname_text ? line.mainname_text : line.entity_text,
					m: _getTransactionTypeAdditionalInfoFromType(line.type)
				};

				//if (includeMemo == true) {
				var memo = line.memo ? line.memo : line.memomain;
				retObj.m = retObj.m + (memo ? (' - ' + memo) : '');
				//}

				return retObj;
			});
		};

		var _getPeriodFilters = function (params, period) {
			var filterExp = [
				['custbody_clu_il46', 'is', 'F'],
				'AND', ['posting', 'is', 'T'],
				'AND', ['formulatext: {account}', 'isnotempty', ''],
				'AND', ['postingperiod', 'is', period.accountingPeriodId]
				//'AND', ['trandate', 'within', period.startDate, period.endDate]
			];

			if(period.startDate && period.endDate){
				filterExp = filterExp.concat(['AND', ['trandate', 'within', period.startDate, period.endDate]]);
			}

			if (!params.doNotUseCache && period.lastCached) {
				var periodLastCachedDate = nlapiDateToString(new Date(period.lastCached), 'datetime');
				filterExp = filterExp.concat(['AND', ['lastmodifieddate', 'onorafter', periodLastCachedDate]]);
			}
			if (params.subsidiary && params.isOW) {
				filterExp = filterExp.concat(['AND', ['subsidiary', 'anyof', params.subsidiary.toString()]]);
			}
			if (!params.includeCustomGL) {
				filterExp = filterExp.concat(['AND', ['customgl', 'is', 'F']]);
			}

			if (!params.includeZeroLines) {
				filterExp = filterExp.concat(['AND', [['creditamount', 'greaterthan', '0.00'], 'OR', ['debitamount', 'greaterthan', '0.00']]]);
			}

			if (params.accountingContext) {
				filterExp = filterExp.concat(['AND', ['account.accountingcontext', 'anyof', params.accountingContext]]);
			}

			/*if (!params.includeAdjustmentPeriods) {
             filterExp = filterExp.concat(['AND', ['accountingperiod.isadjust', 'is', 'F']]);
             }*/

			nlapiLogExecution('AUDIT', module.id, 'filterExpJ: ' + JSON.stringify(filterExp));

			return {expr: filterExp};
		};

		var _processPeriods = function (periods, glBindObj, params) {
			nlapiLogExecution('DEBUG', module.id, 'params.accountingContext: ' + params.accountingContext);
			var aggregateFileCount = 0;

			var accountNames = _.indexBy(Search.getResults({
				ssid: 'customsearch_clu_il_gl2_accounts'//,
				//filters: [new nlobjSearchFilter('accountingcontext', null, 'anyof', '1')]
			}), 'id');

			_.map(periods,
				function (period, index) {
					nlapiLogExecution('AUDIT', module.id, 'Period ' + period.internalid + ' - Going to process period');
					try {
						if (glBindObj.errors.length > 0) {
							throw 'An error has occurred in previous periods';
						}
						var startCreditAmount = period.isFirstInRange ? parseFloat(period.startCreditAmount || 0) : parseFloat(periods[index - 1].finalCreditAmount || 0);
						var startDebitAmount = period.isFirstInRange ? parseFloat(period.startDebitAmount || 0) : parseFloat(periods[index - 1].finalDebitAmount || 0);
						var startPageNumber = period.isFirstInRange ? parseInt(period.startPageNumber || 0) : parseInt(periods[index - 1].finalPageNumber || 0);
						var startRowNumber = period.isFirstInRange ? parseInt(period.startRowNumber || 0) : parseInt(periods[index - 1].finalRowNumber || 0);
						period.startPageNumber = startPageNumber;
						period.startRowNumber = startRowNumber;
						period.updatePeriod = (!period.isDefinitive || params.includeDefinitivePeriods);
						var periodLines = [];
						var periodActualRefresh = period.lastCached;
						//reset lastCached per forzare l'estarazione di tutti i dati e sovrascrivere il file di cache senza considerare quello precedente
						period.lastCached = 0;
						if (period.updatePeriod) {
							periodActualRefresh = new Date().getTime();
							if(isV75Prod){
								if(period.accountingPeriodId == '102'){
									var rangeDates = [
										['01/11/2018', '15/11/2018'],
										['16/11/2018', '17/11/2018'],
										['18/11/2018', '19/11/2018'],
										['20/11/2018', '21/11/2018'],
										['22/11/2018', '22/11/2018'],
										['23/11/2018', '23/11/2018'],
										['24/11/2018', '24/11/2018'],
										['25/11/2018', '25/11/2018'],
										['26/11/2018', '26/11/2018'],
										['27/11/2018', '27/11/2018'],
										['28/11/2018', '28/11/2018'],
										['29/11/2018', '29/11/2018'],
										['30/11/2018', '30/11/2018']
									];

									nlapiLogExecution('DEBUG', 'test extract data', 'Going to run search for ' + rangeDates.length + ' ranges!');
									_.each(rangeDates, function(range, id){
										period.startDate = range[0];
										period.endDate = range[1];
										nlapiLogExecution('DEBUG', 'test extract data', 'Range [' + (id +1) + '/' + rangeDates.length + ']: ' + period.startDate + '_' + period.endDate);
										var periodFilters = _getPeriodFilters(params, period);
										var tempPeriodLines = _getGLLines(periodFilters);
										nlapiLogExecution('DEBUG', 'test extract data', 'Range [' + (id +1) + '/' + rangeDates.length + ']: Extracted ' + tempPeriodLines.length + ' lines');
										periodLines = periodLines.concat(tempPeriodLines);
										nlapiLogExecution('DEBUG', 'test extract data', 'Range [' + (id +1) + '/' + rangeDates.length + ']: Total length ' + periodLines.length + ' lines');

										if(id == 6){
											nlapiLogExecution('DEBUG', 'test extract data', 'id = 7!! Going to reschedule script!');
											if (params.schedScriptHandler) {
												params.schedScriptHandler.yieldScript();
											}
										}

									})
								}else if(period.accountingPeriodId == '103'){
									var rangeDates = [
										['01/12/2018', '06/12/2018'],
										['07/12/2018', '13/12/2018'],
										['14/12/2018', '18/12/2018'],
										['19/12/2018', '21/12/2018'],
										['22/12/2018', '24/12/2018'],
										['25/12/2018', '27/12/2018'],
										['28/12/2018', '29/12/2018'],
										['30/12/2018', '30/12/2018'],
										['31/12/2018', '31/12/2018']
									];

									nlapiLogExecution('DEBUG', 'test extract data', 'Going to run search for ' + rangeDates.length + ' ranges!');
									_.each(rangeDates, function(range, id){
										period.startDate = range[0];
										period.endDate = range[1];
										nlapiLogExecution('DEBUG', 'test extract data', 'Range [' + (id +1) + '/' + rangeDates.length + ']: ' + period.startDate + '_' + period.endDate);
										var periodFilters = _getPeriodFilters(params, period);
										var tempPeriodLines = _getGLLines(periodFilters);
										nlapiLogExecution('DEBUG', 'test extract data', 'Range [' + (id +1) + '/' + rangeDates.length + ']: Extracted ' + tempPeriodLines.length + ' lines');
										periodLines = periodLines.concat(tempPeriodLines);
										nlapiLogExecution('DEBUG', 'test extract data', 'Range [' + (id +1) + '/' + rangeDates.length + ']: Total length ' + periodLines.length + ' lines');

										if(id == 6){
											nlapiLogExecution('DEBUG', 'test extract data', 'id = 7!! Going to reschedule script!');
											if (params.schedScriptHandler) {
												params.schedScriptHandler.yieldScript();
											}
										}

									})
								}else{
									var periodFilters = _getPeriodFilters(params, period);
									periodLines = _getGLLines(periodFilters);
								}
							}else {
								var periodFilters = _getPeriodFilters(params, period);
								periodLines = _getGLLines(periodFilters);
							}
						}
						nlapiLogExecution('AUDIT', module.id, 'Period ' + period.internalid + ' - ' + periodLines.length + ' lines extracted');
						var onlyUpdateDescr = periodLines.length < 1;
						var periodLinesObj = _.indexBy(periodLines, function (line) {
							return line.id + '_' + line.l
						});

						periodLines = null;

						if (!params.doNotUseCache) {
							periodLinesObj = _handleCache(period, periodLinesObj, params);
							period.lastCached = periodActualRefresh;
						}

						nlapiLogExecution('AUDIT', module.id, 'Period ' + period.internalid + ' - Going to process ' + _.keys(periodLinesObj).length + ' lines');

						periodLines = _mapPeriodLines(periodLinesObj, params, startRowNumber, period, accountNames);
						periodLinesObj = null;
						var periodBindObj = {};
						periodBindObj.header = JSON.parse(JSON.stringify(glBindObj.header));

						if (params.schedScriptHandler) {
							params.schedScriptHandler.checkIfICanContinueOrRescheduleScript();
						}
						periodBindObj.header.startDate = nlapiLookupField('accountingperiod', period.accountingPeriodId, 'startdate');

						if (params.schedScriptHandler) {
							params.schedScriptHandler.checkIfICanContinueOrRescheduleScript();
						}
						periodBindObj.header.endDate = nlapiLookupField('accountingperiod', period.accountingPeriodId, 'enddate');
						periodBindObj.header.isDefinitive = period.isDefinitive;
						periodBindObj.header.barEmptyLines = params.barEmptyLines;

						periodBindObj.pages = _getPeriodBindObjPages(periodLines, startPageNumber, startCreditAmount, startDebitAmount, period, periodActualRefresh);

						if (period.updatePeriod) {
							var periodCreditAmount = _sumKey(periodLines, 'ca');
							var periodDebitAmount = _sumKey(periodLines, 'da');

							periodLines = null;

							period.finalCreditAmount = startCreditAmount + (periodCreditAmount || 0);
							period.finalDebitAmount = startDebitAmount + (periodDebitAmount || 0);

							var descrObj = {
								startPeriod: period.accountingPeriodId,
								endPeriod: period.accountingPeriodId,
								lastRefresh: periodActualRefresh,
								isAuto: true
							};
							nlapiLogExecution('DEBUG', module.id, 'Period ' + period.internalid + ' - Finished bind object generation, going to create PDF file');

							// periodActualRefresh è il timestamp dell'esecuzione attuale, mentre il period.lastRefresh è il timestamp dell'ultima esecuzione andata a buon fine
							var PDFisExpired = (periodActualRefresh - (period.lastPDFCreation || 0)) > (params.pdfExpireTime || 0) && period.updatePeriod;
							if (params.forcePDFCreation) {
								onlyUpdateDescr = false;
								PDFisExpired = true;
							}
							nlapiLogExecution('DEBUG', module.id, 'periodActualRefresh ' + periodActualRefresh + ' - period.lastRefresh: ' + period.lastRefresh + ' - params.pdfExpireTime: ' + params.pdfExpireTime + ' - params.isDefinitive: ' + params.isDefinitive);
							nlapiLogExecution('AUDIT', module.id, 'Period ' + period.internalid + ' - updatePdf: ' + PDFisExpired + ' - onlyUpdateDescr: ' + onlyUpdateDescr);
							if (PDFisExpired) {
								_generateAndSavePdf(periodBindObj, 'GL-' + params.subsidiary + '-' + params.fiscalYear + '-' + period.accountingPeriodId, JSON.stringify(descrObj), params.deleteFilesBeforeCreate, params.schedScriptHandler/*, onlyUpdateDescr*/);
								//period.lastRefresh = periodActualRefresh;
								period.lastPDFCreation = periodActualRefresh;
								glBindObj.PDFisExpired = true;
							} else {
								nlapiLogExecution('DEBUG', module.id, 'Period ' + period.internalid + ' - PDF file not yet expired');
							}
						}
						if (period.isInRange && !params.doNotCreateAggregate) {
							glBindObj.pages = glBindObj.pages.concat(periodBindObj.pages);
							// valorizza il lastRefresh dell'aggregato se:
							// - non è ancora valorizzato
							// - il period che sto elaborando è definitivo (quindi vince il last refresh dell'ultimo period definitivo)
							// - il period che è passato prima era definitivo (ed ha impostato glBindObj.header.isDefinitive) ed adesso sto elaborando un period non definitivo (quindi vince il last refresh del primo period non definitivo)
							if (!glBindObj.lastRefresh || period.isDefinitive || (!period.isDefinitive && glBindObj.header.isDefinitive)) {
								glBindObj.lastRefresh = periodActualRefresh;
							}
							if (glBindObj.onlyUpdateDescr) {
								glBindObj.onlyUpdateDescr = onlyUpdateDescr;
							}
							if (glBindObj.header.isDefinitive) {
								glBindObj.header.isDefinitive = period.isDefinitive;
							}
						}
						periodLines = null;
						periodBindObj = null;

						period.lastRefresh = periodActualRefresh;

						var periodFieldsValues = {
							finalCreditAmount: period.finalCreditAmount,
							finalDebitAmount: period.finalDebitAmount,
							finalPageNumber: period.finalPageNumber,
							finalRowNumber: period.finalRowNumber,
							lastCached: params.doNotUseCache ? '' : period.lastCached, // reset period last cached in case of not caching data
							lastRefresh: period.lastRefresh,
							lastPDFCreation: period.lastPDFCreation,
							error: ''
						};

						_updatePeriodRecord(period, periodFieldsValues, params.schedScriptHandler);

						nlapiLogExecution('AUDIT', module.id, 'Period ' + period.internalid + ' - Period processed with success');

						if (index == (periods.length - 1) || (glBindObj.pages && glBindObj.pages.length > MAX_PAGES_PER_FILE)) {
							descrObj = {
								startPeriod: params.fromPeriod,
								endPeriod: params.toPeriod,
								lastRefresh: glBindObj.lastRefresh,
								isAuto: !!params.isAuto
							};
							var name = 'GL-' + params.subsidiary + '-' + params.fiscalYear + '-' + params.fromPeriod + '_' + params.toPeriod + (params.isAuto ? '-auto' : '');
							nlapiLogExecution('AUDIT', module.id, 'Going to create PDF file from period ' + params.fromPeriod + ' to ' + params.toPeriod + ' (' + name + ')');
							do {
								var fileBindObj = JSON.parse(JSON.stringify(glBindObj));
								fileBindObj.pages = glBindObj.pages.slice(0, MAX_PAGES_PER_FILE);
								glBindObj.pages = glBindObj.pages.slice(MAX_PAGES_PER_FILE);

								if (!params.doNotCreateAggregate && (glBindObj.PDFisExpired || !params.isAuto)) {
									aggregateFileCount = _generateAndSavePdf(fileBindObj, name, JSON.stringify(descrObj), params.deleteFilesBeforeCreate, params.schedScriptHandler, false, aggregateFileCount);
								}
							} while (glBindObj.pages.length > MAX_PAGES_PER_FILE)
						}

						return period;
					} catch (exc) {
						glBindObj.errors.push(exc.toString());
						nlapiLogExecution('ERROR', module.id, 'Period ' + period.internalid + ' - An error has occurred: ' + exc.toString() + ' at line: ' + exc.lineNumber || 'unknown');
						nlapiSubmitField('customrecord_clu_il_gl_fiscal_periods', period.internalid, 'custrecord_clu_il_gl_period_error', exc.toString() + ' at line: ' + exc.lineNumber || 'unknown');
					}
				}
			);
			return glBindObj;
		};

		var _syncGL = function (periods, params) {
			var glBindObj = {};
			glBindObj.pages = [];
			glBindObj.errors = [];
			glBindObj.header = {};
			glBindObj.header.subsidiaryInfo = _getSubsidiaryInfo(params.subsidiary);

			if (params.schedScriptHandler) {
				params.schedScriptHandler.checkIfICanContinueOrRescheduleScript();
			}
			glBindObj.header.startDate = nlapiLookupField('accountingperiod', params.fromPeriod, 'startdate');
			glBindObj.header.year = params.fiscalYearStr;

			if (params.schedScriptHandler) {
				params.schedScriptHandler.checkIfICanContinueOrRescheduleScript();
			}
			glBindObj.header.endDate = nlapiLookupField('accountingperiod', params.toPeriod, 'enddate');

			glBindObj.onlyUpdateDescr = true;
			glBindObj.header.isDefinitive = true;
			glBindObj.header.barEmptyLines = params.barEmptyLines;

			return _processPeriods(periods, glBindObj, params);
		};

		var _getPeriodsFilters = function (params) {
			var nsFilters = [];
			nsFilters.push(new nlobjSearchFilter('custrecord_clu_il_gl_fiscal_year_id', 'custrecord_clu_il_par_gl_subs_fy', 'is', params.fiscalYear));
			nsFilters.push(new nlobjSearchFilter('custrecord_clu_il_gl_subsidiary', 'custrecord_clu_il_par_gl_subs_fy', 'is', params.subsidiary));

			nlapiLogExecution('AUDIT', '_getPeriodsFilters', 'params.includeAdjustmentPeriods ' + params.includeAdjustmentPeriods);

			if (!params.includeAdjustmentPeriods) {
				nlapiLogExecution('DEBUG', '_getPeriodsFilters', 'Adding filter adj period = F');
				//nsFilters.push(new nlobjSearchFilter('isadjust', 'custrecord_clu_il_fiscal_period', 'is', 'F'));
			}

			return nsFilters;
		};

		var _getPeriods = function (params) {
			var nsFilters = _getPeriodsFilters(params);
			var periods = Search.getResults({
				rectype: 'customrecord_clu_il_gl_fiscal_periods',
				ssid: 'customsearch_clu_il_gl_fiscalperiodss',
				filters: nsFilters
			});

			if (!params.fromPeriod) {
				params.fromPeriod = periods[0].custrecord_clu_il_fiscal_period;
			}
			if (!params.toPeriod) {
				params.toPeriod = periods[periods.length - 1].custrecord_clu_il_fiscal_period;
			}

			return _.map(periods, function (period) {
				return {
					accountingPeriodId: period.custrecord_clu_il_fiscal_period,
					internalid: period.internalid,
					startDate: period.custrecord_clu_il_start_time,
					endDate: period.custrecord_clu_il_end_date,
					lastRefresh: parseFloat(period.custrecord_clu_il_last_refresh || 0),
					lastCached: parseFloat(period.custrecord_clu_il_last_cached || 0),
					lastPDFCreation: parseFloat(period.custrecord_clu_il_gl_last_pdf_creation || 0),
					finalCreditAmount: parseFloat(period.custrecord_clu_il_final_credit_amount || 0),
					finalDebitAmount: parseFloat(period.custrecord_clu_il_final_debit_amount || 0),
					finalPageNumber: parseInt(period.custrecord_clu_il_final_page_number || 0),
					finalRowNumber: parseInt(period.custrecord_clu_il_final_row_number || 0),
					isDefinitive: period.custrecord_clu_il_definitivo == 'T'
				}
			});
		};

		var _getPeriodsToProcess = function (params) {
			var periodsLines = _getPeriods(params);

			nlapiLogExecution('AUDIT', '_getPeriodsToProcess', 'periodsLines ' + JSON.stringify(periodsLines));

			if (_.findWhere(periodsLines, {accountingPeriodId: params.fromPeriod}) && _.findWhere(periodsLines, {accountingPeriodId: params.toPeriod})) {
				var isInRange = false;
				_.map(periodsLines, function (period, i) {
					if (period.accountingPeriodId == params.fromPeriod) {
						isInRange = true;
						period.isFirstInRange = true;
						period.startCreditAmount = i > 0 ? periodsLines[i - 1].finalCreditAmount : 0;
						period.startDebitAmount = i > 0 ? periodsLines[i - 1].finalDebitAmount : 0;
						period.startPageNumber = i > 0 ? periodsLines[i - 1].finalPageNumber : 0;
						period.startRowNumber = i > 0 ? periodsLines[i - 1].finalRowNumber : 0;
					}
					period.isInRange = isInRange;
					if (period.accountingPeriodId == params.toPeriod) {
						isInRange = false;
					}
					return period;
				});
				return _.rest(periodsLines, _.indexOf(periodsLines, _.findWhere(periodsLines, {isFirstInRange: true})));
			} else {
				throw 'You must specify valid periods range. Probably fiscal year has changed after you setupped it'
			}
		};

		var _checkParams = function (params) {
			var ctx = nlapiGetContext();
			if (!params.fiscalYear) {
				throw 'You must specify mandatory param: fiscalYear'
			}

			/*if (!(params.fromPeriod && params.toPeriod)) {
             throw 'You must specify mandatory params: fromPeriod and toPeriod'
             }*/

			if (typeof params.doNotUseCache == 'undefined') {
				throw 'You must specify mandatory param: doNotUseCache'
			}

			if (typeof params.deleteFilesBeforeCreate == 'undefined') {
				throw 'You must specify mandatory param: deleteFilesBeforeCreate'
			}

			if (ctx.getFeature('subsidiaries')) {
				params.isOW = true;
				if (!params.subsidiary) {
					throw 'You must specify subsidiary mandatory filter: subsidiary'
				}
			} else {
				params.isOW = false;
				/*if (params.subsidiary) {
                 throw 'You can\'t specify subsidiary filter in Non One World account'
                 }*/
			}
			if (params.includeCustomGL) {
				if (!ctx.getFeature('customgllines')) {
					throw 'You can\'t include Custom GL Lines in this account'
				}
			}
			if (typeof params.includeAdjustmentPeriods == 'undefined') {
				throw 'You must specify mandatory param: includeAdjustmentPeriods '
			}

			return params;
		};

		var _getGLBindObj = function (params) {
			params = _checkParams(params);
			nlapiLogExecution('DEBUG', 'request _getGLBindObj', 'params: ' + JSON.stringify(params));
			var periods = _getPeriodsToProcess(params);
			nlapiLogExecution('AUDIT', module.id, 'Going to process ' + periods.length + ' periods');
			nlapiLogExecution('DEBUG', module.id, 'periods: ' + JSON.stringify(periods));
			return _syncGL(periods, params);
		};

		var _generateGL = function (params) {
			nlapiLogExecution('AUDIT', module.id, 'START generating General Ledger');
			params = _checkParams(params);
			nlapiLogExecution('DEBUG', 'request _getGLBindObj', 'params: ' + JSON.stringify(params));

			if(params.maxLinesPerPage){
				MAX_LINES_PER_PAGE = parseInt(params.maxLinesPerPage, 10);
			}

			var periods = _getPeriodsToProcess(params);
			nlapiLogExecution('AUDIT', module.id, 'Going to process ' + periods.length + ' periods');
			nlapiLogExecution('DEBUG', module.id, 'periods: ' + JSON.stringify(periods));
			var glBindObj = _syncGL(periods, params);
			nlapiLogExecution('AUDIT', module.id, 'END generating General Ledger');
			var errors = glBindObj.errors;
			glBindObj = null;
			return {errors: errors};
		};

		return {
			generateGL: _generateGL
		}
	});
define('CLU_SublistUtil_v1', ['module'], function (module) {

	var _getSublist = function (rec, sublistId, ReducedFieldsSetParam, enableLogs) {

		var sublistflds = rec.getAllLineItemFields(sublistId);
		var lineCount = rec.getLineItemCount(sublistId);

		if(enableLogs) {
			nlapiLogExecution('DEBUG', module.id + ' - [_getSublist]', 'ReducedFieldsSetParam: ' + JSON.stringify(ReducedFieldsSetParam));
		}

		var ReducedFieldsSet = [];
		if (typeof ReducedFieldsSetParam != 'undefined') {

			//nlapiLogExecution('DEBUG', '_getSublist', 'sublistflds: ' + JSON.stringify(sublistflds));

			for (var i = 0; i < sublistflds.length; i++) {

				//nlapiLogExecution('DEBUG', '_getSublist','sublistflds[i]: ' + sublistflds[i] +  ' sublistflds: found at char: ' + ReducedFieldsSetParam.indexOf(sublistflds[i]));

				if (ReducedFieldsSetParam.indexOf(sublistflds[i]) > -1) {
					ReducedFieldsSet.push(sublistflds[i]);
				}
			}
		} else {
			ReducedFieldsSet = sublistflds;
		}
		sublistflds = null;
		ReducedFieldsSetParam = null;

		//nlapiLogExecution('DEBUG', '_getSublist', 'ReducedFieldsSet: ' + JSON.stringify(ReducedFieldsSet));

		var Sublist = [];

		for (var j = 1; j <= lineCount; j++) {
			var SublistLine = {};
			for (var i = 0; i < ReducedFieldsSet.length; i++) {
				if (ReducedFieldsSet[i] != 'recordischanged') {
					var FieldValue = rec.getLineItemValue(sublistId, ReducedFieldsSet[i], j);
					if(enableLogs) {
						nlapiLogExecution('DEBUG', module.id + ' - [_getSublist]', 'FieldValue: ' + FieldValue);
						nlapiLogExecution('DEBUG', module.id + ' - [_getSublist]', 'ReducedFieldsSet[i]: ' + ReducedFieldsSet[i]);
					}
					if (FieldValue) {
						var FieldText = rec.getLineItemText(sublistId, ReducedFieldsSet[i], j);
						SublistLine[ReducedFieldsSet[i]] = FieldValue;

						if (FieldText) {
							SublistLine[ReducedFieldsSet[i] + '_text'] = FieldText;
						}
					}
				}
			}
			Sublist.push(SublistLine);
		}
		rec = null;

		return Sublist;
	};

	var _getSublistDefinition = function (rec, sublistId) {
		return rec.getAllLineItemFields(sublistId);
	};

	var _getSublistValues_CLI = function (sublistId, sublistDefinition) {

		var sublistflds = sublistDefinition;
		var lineCount = nlapiGetLineItemCount(sublistId);

		var Sublist = [];

		for (var j = 1; j <= lineCount; j++) {
			var SublistLine = {};
			for (var i = 0; i < sublistflds.length; i++) {
				if (sublistflds[i] != 'recordischanged' && sublistflds[i] != 'owner') {
					var FieldValue = nlapiGetLineItemValue(sublistId, sublistflds[i], j);
					if (FieldValue) {
						var FieldText = nlapiGetLineItemText(sublistId, sublistflds[i], j);
						SublistLine[sublistflds[i]] = FieldValue;

						if (FieldText) {
							SublistLine[sublistflds[i] + '_text'] = FieldText;
						}
					}
				}
			}
			Sublist.push(SublistLine);
		}
		sublistflds = null;

		return Sublist;
	};

	return {
		getSublist: _getSublist,
		getSublistValues_CLI: _getSublistValues_CLI,
		getSublistDefinition: _getSublistDefinition
	}
});



define('IL_SubsidiariesActiveFiscalYearsTmpl',
	function() {

		var TemplateSrch =  nlapiSearchRecord('file', null, [
				new nlobjSearchFilter("name", null, "is", 'IL_SubsidiariesActiveFiscalYears.html')
			],
			[
				new nlobjSearchColumn('folder'), new nlobjSearchColumn('name')
			]);

		if (!TemplateSrch){
			throw 'GENLEDG001: Impossibile trovare il template IL_SubsidiariesActiveFiscalYears.html, contattare l\'assistenza.'
		}

		var WhtTemplateId = TemplateSrch[0].getId();

		var HtmlFileContent = nlapiLoadFile(WhtTemplateId).getValue();

		return HtmlFileContent
	});

define('IL_Config', ['CLU_Searches_v3'],
	function (Search) {

		var CachedRecords = {};
		var CachedRecords_2 = {};

		function _ExtractConfigRecords(UseCached){

			if (!UseCached){
				UseCached = false;
			}

			var ialSubsConfig;
			var ialBaseConfig;
			if (!UseCached){

				var StartConfigTime = new Date();

				ialSubsConfig = Search.getResults({
					'ssid': 'customsearch_clu_il_get_ial_base_config',
					'filters': [new nlobjSearchFilter('custrecord_clu_fw6_1', null, 'is', ''), new nlobjSearchFilter('isinactive', null, 'is', 'F')]
				});

				var EndConfigTime = new Date();

				nlapiLogExecution('AUDIT', 'performance _GetILSubsidiariesConfig','Extracted SUB CONF UseCached ('+UseCached+') ConfigTime: ' + (EndConfigTime-StartConfigTime));

				var StartConfigTime = new Date();

				ialBaseConfig = Search.getResults({
					'ssid': 'customsearch_clu_il_get_ial_base_config',
					'filters': [new nlobjSearchFilter('custrecord_clu_fw6_1', null, 'is', 'CLU_IL_BASE'), new nlobjSearchFilter('isinactive', null, 'is', 'F')]
				});

				var EndConfigTime = new Date();

				nlapiLogExecution('AUDIT', 'performance _GetILSubsidiariesConfig','Extracted BASE CONF UseCached ('+UseCached+') ConfigTime: ' + (EndConfigTime-StartConfigTime));

				CachedRecords.ialSubsConfig = ialSubsConfig;
				CachedRecords.ialBaseConfig = ialBaseConfig;

			} else {

				if (typeof CachedRecords.ialSubsConfig == 'undefined'){

					var StartConfigTime = new Date();

					ialSubsConfig = Search.getResults({
						'ssid': 'customsearch_clu_il_get_ial_base_config',
						'filters': [new nlobjSearchFilter('custrecord_clu_fw6_1', null, 'is', ''), new nlobjSearchFilter('isinactive', null, 'is', 'F')]
					});

					var EndConfigTime = new Date();

					nlapiLogExecution('AUDIT', 'performance _GetILSubsidiariesConfig','Extracted SUBS CONF UseCached ('+UseCached+') ConfigTime: ' + (EndConfigTime-StartConfigTime));

					CachedRecords.ialSubsConfig = ialSubsConfig;
				} else {

					nlapiLogExecution('AUDIT', 'performance _GetILSubsidiariesConfig','Extracted (cached) SUBS CONF UseCached ('+UseCached+') ConfigTime: ' + (EndConfigTime-StartConfigTime));

					ialSubsConfig = CachedRecords.ialSubsConfig;
				}

				if (typeof CachedRecords.ialBaseConfig == 'undefined'){

					var StartConfigTime = new Date();

					ialBaseConfig = Search.getResults({
						'ssid': 'customsearch_clu_il_get_ial_base_config',
						'filters': [new nlobjSearchFilter('custrecord_clu_fw6_1', null, 'is', 'CLU_IL_BASE'), new nlobjSearchFilter('isinactive', null, 'is', 'F')]
					});

					var EndConfigTime = new Date();

					nlapiLogExecution('AUDIT', 'performance _GetILSubsidiariesConfig','Extracted BASE CONF UseCached ('+UseCached+') ConfigTime: ' + (EndConfigTime-StartConfigTime));

					CachedRecords.ialBaseConfig = ialBaseConfig;
				} else {

					nlapiLogExecution('AUDIT', 'performance _GetILSubsidiariesConfig','Extracted (cached) BASE CONF UseCached ('+UseCached+') ConfigTime: ' + (EndConfigTime-StartConfigTime));

					ialBaseConfig = CachedRecords.ialBaseConfig;
				}
			}

			return {
				ialSubsConfig: ialSubsConfig,
				ialBaseConfig: ialBaseConfig
			}

		};

		function _ExtractConfigRecords_2(UseCached){

			if (!UseCached){
				UseCached = false;
			}

			var ialBaseConfig;
			if (!UseCached){


				var StartConfigTime = new Date();

				ialBaseConfig = Search.getResults({
					'ssid': 'customsearch_clu_il_get_ial_base_config',
					'filters': [new nlobjSearchFilter('custrecord_clu_fw6_1', null, 'is', 'CLU_IL_BASE'), new nlobjSearchFilter('isinactive', null, 'is', 'F')]
				});

				var EndConfigTime = new Date();

				nlapiLogExecution('AUDIT', 'performance _GetILBaseConfig','Extracted BASE CONF UseCached ('+UseCached+') ConfigTime: ' + (EndConfigTime-StartConfigTime));

				CachedRecords_2.ialBaseConfig = ialBaseConfig;

			} else {

				if (typeof CachedRecords_2.ialBaseConfig == 'undefined'){

					var StartConfigTime = new Date();

					ialBaseConfig = Search.getResults({
						'ssid': 'customsearch_clu_il_get_ial_base_config',
						'filters': [new nlobjSearchFilter('custrecord_clu_fw6_1', null, 'is', 'CLU_IL_BASE'), new nlobjSearchFilter('isinactive', null, 'is', 'F')]
					});

					var EndConfigTime = new Date();

					nlapiLogExecution('AUDIT', 'performance _GetILBaseConfig','Extracted BASE CONF UseCached ('+UseCached+') ConfigTime: ' + (EndConfigTime-StartConfigTime));

					CachedRecords_2.ialBaseConfig = ialBaseConfig;
				} else {

					nlapiLogExecution('AUDIT', 'performance _GetILBaseConfig','Extracted (cached) BASE CONF UseCached ('+UseCached+') ConfigTime: ' + (EndConfigTime-StartConfigTime));

					ialBaseConfig = CachedRecords_2.ialBaseConfig;
				}
			}

			return  ialBaseConfig
		};

		function _shouldIRunByDate(version, tranDate){

			if(tranDate) {
				var tranDateObj = nlapiStringToDate(tranDate);
				var tranYear = tranDateObj.getFullYear();
				if (tranYear < 2018) {
					if (version == 'OLD') {
						return true;
					} else {
						return false;
					}
				}
				else {
					if (version == 'OLD') {
						return false;
					} else {
						return true;
					}
				}
			}
		}

		function _shouldIRunModule(moduleId, params){

			var shouldIRun = false;

			switch (moduleId){
				case 'OLD_RCH':
					if (typeof params.tranDate == 'undefined'){
						throw 'ERR_CONF_001: Transaction Date is mandatory, please contact immediately support';
					}

					shouldIRun = _shouldIRunByDate('OLD',params.tranDate);
					break;

				case 'NEW_RCH':
					if (typeof params.tranDate == 'undefined'){
						throw 'ERR_CONF_002: Transaction Date is mandatory, please contact immediately support';
					}
					shouldIRun = _shouldIRunByDate('NEW',params.tranDate);
					break;

				case 'OLD_NUMB':
					if (typeof params.tranDate == 'undefined'){
						throw 'ERR_CONF_003: Transaction Date is mandatory, please contact immediately support';
					}
					shouldIRun = _shouldIRunByDate('OLD',params.tranDate);
					break;

				case 'NEW_NUMB':
					if (typeof params.tranDate == 'undefined'){
						throw 'ERR_CONF_004: Transaction Date is mandatory, please contact immediately support';
					}
					shouldIRun = _shouldIRunByDate('NEW',params.tranDate);
					break;

				case 'OLD_TAXS':
					if (typeof params.tranDate == 'undefined'){
						throw 'ERR_CONF_005: Transaction Date is mandatory, please contact immediately support';
					}
					shouldIRun = _shouldIRunByDate('OLD',params.tranDate);
					break;

				case 'NEW_TAXS':
					if (typeof params.tranDate == 'undefined'){
						throw 'ERR_CONF_006: Transaction Date is mandatory, please contact immediately support';
					}
					shouldIRun = _shouldIRunByDate('NEW',params.tranDate);
					break;
			}

			return shouldIRun;

		}

		function _GetILSubsidiariesConfig(UseCached){

			if (!UseCached){
				UseCached = false
			}

			var StartConfigTime = new Date();

			var ConfigRecords = _ExtractConfigRecords(UseCached);

			var EndConfigTime = new Date();

			nlapiLogExecution('AUDIT', 'performance _GetILSubsidiariesConfig','_ExtractConfigRecords UseCached ('+UseCached+') ConfigTime: ' + (EndConfigTime-StartConfigTime));

			var StartConfigTime = new Date();


			var ialSubsConfig = ConfigRecords.ialSubsConfig;
			var ialBaseConfig = ConfigRecords.ialBaseConfig;

			nlapiLogExecution('DEBUG', '_GetILSubsidiariesConfig', 'ConfigRecords: ' + JSON.stringify(ConfigRecords));

			var IALSubsidiariesDataMap = {};
			var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');

			if(!isOW) {
				if (ialBaseConfig.length > 0) {
					for (var i=0; i<ialBaseConfig.length; i++){
						var BaseConfigValues = JSON.parse(ialBaseConfig[i].custrecord_clu_fw9);
						var SetupIsComplete = (ialBaseConfig[i].custrecord_clu_fw6_setup_complete == 'T');

						if (BaseConfigValues) {
							var SubsidiaryId = 1;//fieldsObj.SubsidiaryId.value;

							if (SubsidiaryId) {
								IALSubsidiariesDataMap[SubsidiaryId] = {};
								IALSubsidiariesDataMap[SubsidiaryId].BaseConfigValues = BaseConfigValues;
								IALSubsidiariesDataMap[SubsidiaryId].SetupComplete = SetupIsComplete;
								IALSubsidiariesDataMap[SubsidiaryId].IdRecord = ialBaseConfig[i].id;
							}
						}
						else {
							throw 'ERR_CONF_BASE_001: Empty base config';
						}
					}
				} else {
					throw 'ERR_CONF_BASE_002: Base config not found';
				}
			}
			else{
				if (ialBaseConfig.length > 0) {
					for (var i=0; i<ialBaseConfig.length; i++){
						var BaseConfigValues = JSON.parse(ialBaseConfig[i].custrecord_clu_fw9);
						var SetupIsComplete = (ialBaseConfig[i].custrecord_clu_fw6_setup_complete == 'T');

						if (!BaseConfigValues) {
							throw 'ERR_CONF_BASE_003: Empty base config ID: ' + ialBaseConfig[i].getId();
						}
					}
				} else {
					throw 'ERR_CONF_BASE_004: Base config not found';
				}

				if (ialSubsConfig.length > 0) {

					for (var i=0; i<ialSubsConfig.length; i++){
						var SubsidiaryConfigValues = JSON.parse(ialSubsConfig[i].custrecord_clu_fw9);
						var SubsidiaryId = SubsidiaryConfigValues.SubsidiaryId.value;

						if (SubsidiaryConfigValues) {

							if (SubsidiaryId) {
								IALSubsidiariesDataMap[SubsidiaryId] = {};
								IALSubsidiariesDataMap[SubsidiaryId].SubsidiaryConfigValues = SubsidiaryConfigValues;
								IALSubsidiariesDataMap[SubsidiaryId].BaseConfigValues = BaseConfigValues;
								IALSubsidiariesDataMap[SubsidiaryId].SetupComplete = SetupIsComplete;
								IALSubsidiariesDataMap[SubsidiaryId].IdRecord = ialSubsConfig[i].id;
							} else {
								throw 'ERR_CONF_SUB_001: Incomplete subsidiary config, missing subsidiary ID: ' + ialSubsConfig[i].getId();
							}
						}
						else {
							throw 'ERR_CONF_SUB_002: Empty subsidiary config, ID: ' + ialSubsConfig[i].getId();
						}
					}
				}
			}

			var EndConfigTime = new Date();

			nlapiLogExecution('AUDIT', 'performance _GetILSubsidiariesConfig','Data mapping UseCached ('+UseCached+') ConfigTime: ' + (EndConfigTime-StartConfigTime));

			nlapiLogExecution('DEBUG', 'performance _GetILSubsidiariesConfig', 'IALSubsidiaries: ' + JSON.stringify(IALSubsidiariesDataMap));

			return IALSubsidiariesDataMap;

		};

		function _GetILBaseConfig(UseCached) {

			if (!UseCached) {
				UseCached = false
			}

			var StartConfigTime = new Date();

			var ialBaseConfig = _ExtractConfigRecords_2(UseCached);

			var EndConfigTime = new Date();

			nlapiLogExecution('AUDIT', 'performance _GetILBaseConfig', '_ExtractConfigRecords UseCached (' + UseCached + ') ConfigTime: ' + (EndConfigTime - StartConfigTime));

			var StartConfigTime = new Date();

			nlapiLogExecution('DEBUG', '_GetILBaseConfig', 'ialBaseConfig: ' + JSON.stringify(ialBaseConfig));

			var IALBaseData = {};
			if (ialBaseConfig.length > 0) {
				for (var i = 0; i < ialBaseConfig.length; i++) {
					var BaseConfigValues = JSON.parse(ialBaseConfig[i].custrecord_clu_fw9);
					var SetupIsComplete = (ialBaseConfig[i].custrecord_clu_fw6_setup_complete == 'T');

					if (BaseConfigValues) {
						var SubsidiaryId = 1;//fieldsObj.SubsidiaryId.value;

						if (SubsidiaryId) {
							IALBaseData = {};
							IALBaseData.BaseConfigValues = BaseConfigValues;
							IALBaseData.SetupComplete = SetupIsComplete;
							IALBaseData.IdRecord = ialBaseConfig[i].id;
						}
					}
					else {
						throw 'ERR_CONF_BASE_001: Empty base config';
					}
				}
			} else {
				throw 'ERR_CONF_BASE_002: Base config not found';
			}

			var EndConfigTime = new Date();

			nlapiLogExecution('AUDIT', 'performance _GetILBaseConfig', 'Data mapping UseCached (' + UseCached + ') ConfigTime: ' + (EndConfigTime - StartConfigTime));

			nlapiLogExecution('DEBUG', '_GetILBaseConfig', 'IALBaseData: ' + JSON.stringify(IALBaseData));

			return IALBaseData;

		};

		return {
			GetILSubsidiariesConfig: _GetILSubsidiariesConfig,
			GetILBaseConfig: _GetILBaseConfig,
			shouldIRunModule: _shouldIRunModule
		}
	});



define('IL_Numbering_Setup', ['module', 'CLU_Searches_v3', 'IL_Config'],
	function (module, Search, IL_Config) {

		var currentLanguage = nlapiGetContext().getPreference('LANGUAGE');

		var LocalDictionary = {};
		LocalDictionary['other_Lang'] = {};
		LocalDictionary['other_Lang'].NoRegister = 'ERRVATSYNC1: Default register not exist';
		LocalDictionary['other_Lang'].NoSubsectional = 'ERRVATSYNC2: Default sub sectional not exist';
		LocalDictionary['other_Lang'].MultipleRegister = 'ERRVATSYNC3: Found multiple Default registers';
		LocalDictionary['other_Lang'].MultipleSubSectional = 'ERRVATSYNC4: Found multiple Default sub sectional';
		LocalDictionary['other_Lang'].NoSectionalType = 'ERRVATSYNC5: Sectional types not existent';
		LocalDictionary['other_Lang'].NoSectional = 'ERRVATSYNC6: Missing sectional for sectional type';

		LocalDictionary['it_IT'] = JSON.parse(JSON.stringify(LocalDictionary['other_Lang']));
		LocalDictionary['it_IT'].NoRegister = 'ERRVATSYNC1: Registro di default non esistente';
		LocalDictionary['it_IT'].NoSubsectional = 'ERRVATSYNC2: Sotto sezionale di default non esistente';
		LocalDictionary['it_IT'].MultipleRegister = 'ERRVATSYNC3: Trovati registri default multipli';
		LocalDictionary['it_IT'].MultipleSubSectional = 'ERRVATSYNC4: Trovati sotto sezionali default multipli';
		LocalDictionary['it_IT'].NoSectionalType = 'ERRVATSYNC5: Tipi sezionali non esistenti';
		LocalDictionary['it_IT'].NoSectional = 'ERRVATSYNC6: sezionale mancante per il sectional type';

		var Dictionary = {};

		if(currentLanguage == "it_IT") {
			Dictionary = LocalDictionary['it_IT']
		} else {
			Dictionary = LocalDictionary['other_Lang']
		}

		var _getIALSubsidiaries = function () {
			//$SSHCHECK$
			return Search.getResults({
				rectype: 'subsidiary',
				filters: [new nlobjSearchFilter('custrecord_clu_il_subsidiary', null, 'is', 'T')],
				cols: [{name: 'internalid'}, {name: 'name'}]
			});
		};

		var _CheckAllSubsidiariesShouldBeSynced = function () {

			var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');

			var SyncResults = {};


			// temporary fixing QC Terme issue hardcoding 2019 year waiting for a smarter solution

			var currentYear = (new Date()).getFullYear();
			var previousYear = currentYear-1;
			var nextYear = currentYear+1;


			var SolarYearsFilters = [];
			SolarYearsFilters.push(new nlobjSearchFilter('custrecord_clu_il_vat_solaryear', null, 'within', [currentYear, nextYear]));

			var SolarYears = Search.getResults({
				ssid:'customsearch_clu_il_vat_subs_solaryear',
				filters: SolarYearsFilters,
				cols: [{name: 'custrecord_clu_il_vat_subsidiary'}]
			});

			var solarYearsGrpBySubsidiary = _.groupBy(SolarYears, 'custrecord_clu_il_vat_subsidiary');


			var idSectionalTypesFilters = [];
			idSectionalTypesFilters.push(new nlobjSearchFilter('internalid', null, 'noneof', [8,16,17]));
			var sectionalTypesSrch = Search.getResults({
				ssid:'customsearch_clu_il_sequence_number_sect',
				filters: idSectionalTypesFilters
			});


			var Regfilters = [];
			Regfilters.push(new nlobjSearchFilter('name', null, 'is', 'Default'));
			// DONE MultiselectVSSubsidiary register  SUB FILTER
			var registersSrch = Search.getResults({
				ssid:'customsearch_clu_il_vat_registers',
				filters: Regfilters,
				cols: [{name: 'custrecord_clu_il_vatregisters_subs'}]
			});

			var registersGrpBySubsidiary = _.groupBy(registersSrch, 'custrecord_clu_il_vatregisters_subs');


			var SubFilters = [];
			SubFilters.push(new nlobjSearchFilter('name', null, 'is', 'Default'));
			//SubFilters.push(new nlobjSearchFilter('custrecord_clu_il_subsec_dim_avail_regis', null, 'is', idDefaultRegister));
			// DONE Multiselect VSSubsidiary register SUB FILTER
			if(isOW){
				//SubFilters.push( new nlobjSearchFilter('custrecord_clu_il_subsec_dim_avail_subs', null, 'is', SubsidiaryId));
			}

			var sectionalSubDimSrch = Search.getResults({
				ssid:'customsearch_clu_il_sectional_subdims',
				filters: SubFilters
			});

          	//var subSectionalsGrpBySubsReg = _.each(sectionalSubDimSrch, function)
			//var sectionalSubDimGrpBySubsidiaryRegister = _.groupBy(sectionalSubDimSrch, function(subSect){
			//	return subSect.custrecord_clu_il_subsec_dim_avail_subs + '_' + subSect.custrecord_clu_il_subsec_dim_avail_regis;
			//});
			var sectionalSubDimGrpBySubsidiaryRegister = {};
            _.each(sectionalSubDimSrch, function(subSect){
                subSect.custrecord_clu_il_subsec_dim_avail_regis = _getValuesArrayFromMultiselectString(subSect.custrecord_clu_il_subsec_dim_avail_regis);
                _.each(subSect.custrecord_clu_il_subsec_dim_avail_regis, function(register){
                    sectionalSubDimGrpBySubsidiaryRegister[subSect.custrecord_clu_il_subsec_dim_avail_subs+'_'+register] = [subSect];
			});
            });
			if (isOW){
				nlapiLogExecution('DEBUG', 'remaining units' , 'start : ' + nlapiGetContext().getRemainingUsage() );

				var IALSubsidiaries = _getIALSubsidiaries();

				nlapiLogExecution('DEBUG', 'remaining units' , 'got IAL subsidiaries : ' + nlapiGetContext().getRemainingUsage() );

				var SubsidiaryCounter = 0;


				_.each(IALSubsidiaries ,function(IALSubsidiary){


					if (nlapiGetContext().getRemainingUsage() > 100){

						SubsidiaryCounter++;
						var SubsidiaryId =  IALSubsidiary.internalid;
						var SubsidiaryName =  IALSubsidiary.name;

						// var SolarYearsFilters = [];
						// SolarYearsFilters.push(new nlobjSearchFilter('custrecord_clu_il_vat_solaryear', null, 'within', [currentYear, nextYear]));
						// SolarYearsFilters.push(new nlobjSearchFilter('custrecord_clu_il_vat_subsidiary', null, 'is', SubsidiaryId));
						//
						// var SolarYears = Search.getResults({
						//     ssid:'customsearch_clu_il_vat_subs_solaryear',
						//     filters: SolarYearsFilters
						// });

						nlapiLogExecution('DEBUG', 'remaining units' , 'got SolarYears : ' + nlapiGetContext().getRemainingUsage() );
						// var SolarYearCounter = 0;
						// _.each(SolarYears ,function(currentSolarYear) {
						//     SolarYearCounter++;
						//     var SolarYearId = currentSolarYear.id;
						//     nlapiLogExecution('DEBUG', 'remaining units' , 'sectionalSrch length processing sub ('+SubsidiaryCounter+') processing year ('+SolarYearCounter+')  : ' + nlapiGetContext().getRemainingUsage() );
						//     SyncResults[SubsidiaryId + '_' + SolarYearId] = _VATSetupShouldBeSynced(SolarYearId, SubsidiaryId, false);
						//     nlapiLogExecution('DEBUG', 'remaining units' , 'sectionalSrch length processed sub ('+SubsidiaryCounter+') processed year ('+SolarYearCounter+')  : ' + nlapiGetContext().getRemainingUsage() );
						//
						// });

						var SolarYearCounter = 0;
						_.each(solarYearsGrpBySubsidiary[SubsidiaryId], function(solarYear){
							SolarYearCounter++;
							var SolarYearId = solarYear.id;
							nlapiLogExecution('DEBUG', 'remaining units' , 'sectionalSrch length processing sub ('+SubsidiaryCounter+') processing year ('+SolarYearCounter+')  : ' + nlapiGetContext().getRemainingUsage() );
							SyncResults[SubsidiaryId + '_' + SolarYearId] = _VATSetupShouldBeSynced(SolarYearId, SubsidiaryId, false, sectionalTypesSrch, registersGrpBySubsidiary, sectionalSubDimGrpBySubsidiaryRegister);
							nlapiLogExecution('DEBUG', 'remaining units' , 'sectionalSrch length processed sub ('+SubsidiaryCounter+') processed year ('+SolarYearCounter+')  : ' + nlapiGetContext().getRemainingUsage() );
						});

					} else {
						nlapiLogExecution('ERROR', 'remaining units' , 'Skipping because dont have enougth units');

					}


				});
			} else {

				var SolarYearsFilters = [];
				SolarYearsFilters.push(new nlobjSearchFilter('custrecord_clu_il_vat_solaryear', null, 'within', [currentYear, nextYear]));

				var SolarYears = Search.getResults({
					ssid:'customsearch_clu_il_vat_subs_solaryear',
					filters: SolarYearsFilters
				});

				_.each(SolarYears ,function(currentSolarYear) {

					var SolarYearId = currentSolarYear.id;
					SyncResults[1 + '_' + SolarYearId] = _VATSetupShouldBeSynced(SolarYearId, 1, false, sectionalTypesSrch, registersGrpBySubsidiary, sectionalSubDimGrpBySubsidiaryRegister);

				});

			}

			return SyncResults
		};

		var _VATSetupShouldBeSynced = function(solarYearId, SubsidiaryId, useSmallUnityUsageMethod, sectionalTypesSrch, registersGrpBySubsidiary, sectionalSubDimGrpBySubsidiaryRegister){

			var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');

			if (!solarYearId){
				throw 'solarYearId is mandatory'
			}

			if (isOW && (!SubsidiaryId)){
				throw 'SubsidiaryId is mandatory'
			}

			var isToSyncBecauseReasons = [];
			var isSynced = true;
			var isBlockingAutoSync = false;

			if (!useSmallUnityUsageMethod){

				if (!isBlockingAutoSync && isSynced){
					var idSectionalTypes = [];


					if(sectionalTypesSrch.length > 0){
						var idSectionalTypes = _.pluck(sectionalTypesSrch, 'id');
						var sectionalTypesGrpById = _.groupBy(sectionalTypesSrch, 'id');
					}else {
						isToSyncBecauseReasons.push(Dictionary.NoSectionalType);
						isSynced = false;
						isBlockingAutoSync = true;
					}
				}

				var registersSrch = registersGrpBySubsidiary[SubsidiaryId];

              	if(registersSrch){
                  if(registersSrch.length == 0){
                      isToSyncBecauseReasons.push(Dictionary.NoRegister);
                      isSynced = false;
                  } else {
                      if(registersSrch.length > 1){
                          isToSyncBecauseReasons.push(Dictionary.MultipleRegister);
                          isSynced = false;
                          isBlockingAutoSync = true;
                      }
                  }
                }else{
                  isToSyncBecauseReasons.push(Dictionary.NoRegister);
                  isSynced = false;
                }

				if (!isBlockingAutoSync && isSynced){

					var idDefaultRegister = registersSrch[0].id;

					var sectionalSubDimSrch = sectionalSubDimGrpBySubsidiaryRegister[SubsidiaryId+'_'+idDefaultRegister];

                  	if(sectionalSubDimSrch){
                      if(sectionalSubDimSrch.length == 0){
                          isToSyncBecauseReasons.push(Dictionary.NoSubsectional);
                          isSynced = false;
                      } else {
                          if(sectionalSubDimSrch.length > 1){
                              isToSyncBecauseReasons.push(Dictionary.MultipleSubSectional);
                              isSynced = false;
                              isBlockingAutoSync = true;
                          }
                      }
                    }else{
                      isToSyncBecauseReasons.push(Dictionary.NoSubsectional);
                      isSynced = false;
                    }
				}

				// check there are all sectionals only if no blocking issues are found
				// else we return which there are blocking issues
				if (!isBlockingAutoSync && isSynced){

					var idDefaultSubsectional = sectionalSubDimSrch[0].id;

					var sectionalSrchFilters = [];
					if (isOW){
						sectionalSrchFilters.push(new nlobjSearchFilter('custrecord_clu_il_sectionals_sub', null, 'anyof', [SubsidiaryId]));
					}
					sectionalSrchFilters.push(new nlobjSearchFilter('custrecord_clu_il_sectionals_solaryear', null, 'anyof', [solarYearId]));
					sectionalSrchFilters.push(new nlobjSearchFilter('custrecord_clu_il_sectionals_subsect', null, 'anyof', [idDefaultSubsectional]));
					sectionalSrchFilters.push(new nlobjSearchFilter('custrecord_clu_il_sectional_registers', null, 'anyof', [idDefaultRegister]));

					var sectionalSrch = Search.getResults({
						ssid:'customsearch_clu_il_vat_sectionals',
						filters: sectionalSrchFilters
					});

					nlapiLogExecution('DEBUG', '[Numbering][setup][sectionalsToCreate]', 'sectionalSrch length: ' + sectionalSrch.length);

					var sectionalGrpBySectionalType = _.groupBy(sectionalSrch, 'custrecord_clu_il_sectionals_type');

					_.each(idSectionalTypes, function(sectionalType){

						if (typeof sectionalGrpBySectionalType[sectionalType] == 'undefined'){
							isToSyncBecauseReasons.push(Dictionary.NoSectional + ' id: ' + sectionalType);
							isSynced = false;
						}
					});

				}
			} else {
				var Regfilters = [];
				Regfilters.push(new nlobjSearchFilter('name', null, 'is', 'Default'));
				// DONE MultiselectVSSubsidiary register  SUB FILTER
				if(isOW){
					Regfilters.push( new nlobjSearchFilter('custrecord_clu_il_vatregisters_subs', null, 'is', SubsidiaryId));
				}
				var registersSrch = Search.getResults({
					ssid:'customsearch_clu_il_vat_registers',
					filters: Regfilters
				});

				if(registersSrch.length == 0){
					isToSyncBecauseReasons.push(Dictionary.NoRegister);
					isSynced = false;
				} else {
					if(registersSrch.length > 1){
						isToSyncBecauseReasons.push(Dictionary.MultipleRegister);
						isSynced = false;
						isBlockingAutoSync = true;
					}
				}
			}

			var retObj = {
				solarYearId: solarYearId,
				SubsidiaryId: SubsidiaryId,
				isSynced: isSynced,
				isBlockingAutoSync: isBlockingAutoSync,
				isToSyncBecauseReasons: isToSyncBecauseReasons
			};

			nlapiLogExecution('AUDIT', 'autosetup', 'retObj: ' + JSON.stringify(retObj));

			return retObj;
		};

		var _setup = function(solarYearId, SubsidiaryId){
			var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');

			// BEGIN GET IAL CONFIGURATION
			var AllConfig = IL_Config.GetILSubsidiariesConfig();
			var ILConfig = {};
			if (!isOW) {
				nlapiLogExecution('AUDIT', 'IL_config_numbering', 'Env is not OW, going to GetILSubsidiariesConfig');
				ILConfig = AllConfig[1]; // 1 = riferimento al record base
			} else {
				nlapiLogExecution('AUDIT', 'IL_config_numbering', 'Env is OW, going to GetILSubsidiariesConfig, currentSubsidiary: ' + SubsidiaryId);

				if (typeof AllConfig[SubsidiaryId] != 'undefined') {
					ILConfig = AllConfig[SubsidiaryId];
				} else {
					nlapiLogExecution('ERROR', 'SetupCustomSectionals', 'Unable to find the configuration of the following subsidiary, id: ' + SubsidiaryId);
					throw 'Unable to find the configuration of the following subsidiary, id: ' + SubsidiaryId;
				}
			}

			var idFWConfig = ILConfig.IdRecord;
			nlapiLogExecution('DEBUG', '_setupCustomSectionals', 'FWConfig rec Id: ' + idFWConfig);

			var FWConfigJSON = JSON.parse(nlapiLookupField('customrecord_clu_fw6',idFWConfig,'custrecord_clu_fw9'));
			var numeringFWConfigJSON = FWConfigJSON.numberingConf;
			nlapiLogExecution('DEBUG', '[Numbering][setup][sectionalsToCreate]', 'numeringFWConfigJSON: ' + JSON.stringify(numeringFWConfigJSON));

			var idSectionalTypes = [];
			var idSectionalTypesFilters = [];
			idSectionalTypesFilters.push(new nlobjSearchFilter('internalid', null, 'noneof', [8,16,17]));

			var sectionalTypesSrch = Search.getResults({
				ssid:'customsearch_clu_il_sequence_number_sect',
				filters: idSectionalTypesFilters
			});

			var sectionalTypesGrpById = _.groupBy(sectionalTypesSrch, 'id');

			if(sectionalTypesSrch.length > 0){
				idSectionalTypes = _.pluck(sectionalTypesSrch, 'id')
			}else {
				nlapiLogExecution('ERROR', '[Numbering][setup][sectionalTypes]', 'There is no SectionalTypes in the system, contact Administrator');
				throw 'There is no SectionalTypes in the system, contact Administrator'
			}

			var Regfilters = [];
			Regfilters.push(new nlobjSearchFilter('name', null, 'is', 'Default'));

			// DONE Multiselect VSSubsidiary register SUB FILTER
			if(isOW){
				Regfilters.push(new nlobjSearchFilter('custrecord_clu_il_vatregisters_subs', null, 'is', SubsidiaryId));
			}

			var registersSrch = Search.getResults({
				ssid:'customsearch_clu_il_vat_registers',
				filters: Regfilters
			});


			var idDefaultRegister;
			if(registersSrch.length>0){
				idDefaultRegister = registersSrch[0].id;
			} else {

				// TODO_MultiselectVSSubsidiary register

				var defaultRegisterRec = nlapiCreateRecord('customrecord_clu_il_vatregisters');
				defaultRegisterRec.setFieldValue('name', 'Default');

				// DONE Multiselect VSSubsidiary register SET SUB
				defaultRegisterRec.setFieldValue('custrecord_clu_il_vatregisters_subs', SubsidiaryId);

				idDefaultRegister = nlapiSubmitRecord(defaultRegisterRec);
				nlapiLogExecution('AUDIT', '[Numbering][setup][subsidiaries]', 'Created Default Register - id: ' + idDefaultRegister);
			}

			var SubFilters = [];
			SubFilters.push(new nlobjSearchFilter('name', null, 'is', 'Default'));
			SubFilters.push(new nlobjSearchFilter('custrecord_clu_il_subsec_dim_avail_regis', null, 'is', idDefaultRegister));
			// DONE Multiselect VSSubsidiary subsectional SUB FILTER
			if(isOW){
				SubFilters.push( new nlobjSearchFilter('custrecord_clu_il_subsec_dim_avail_subs', null, 'is', SubsidiaryId));
			}

			var sectionalSubDimSrch = Search.getResults({
				ssid:'customsearch_clu_il_sectional_subdims',
				filters: SubFilters
			});

			var idDefaultSubsectional;
			var registersOnDefaultSubSectional = [];
			if(sectionalSubDimSrch.length>0){
				idDefaultSubsectional = sectionalSubDimSrch[0].id;
				registersOnDefaultSubSectional = _getValuesArrayFromMultiselectString(sectionalSubDimSrch[0].custrecord_clu_il_subsec_dim_avail_regis);
			} else {
				// DONE MultiselectVSSubsidiary register
				var defaultSubsectionalRec = nlapiCreateRecord('customrecord_clu_il_subsectional_dim');
				defaultSubsectionalRec.setFieldValue('name', 'Default');

				// DONE Multiselect VSSubsidiary register SET SUB
				defaultSubsectionalRec.setFieldValue('custrecord_clu_il_subsec_dim_avail_subs', SubsidiaryId);
				if(idDefaultRegister) {
					registersOnDefaultSubSectional.push(idDefaultRegister);
					idDefaultRegister = parseInt(idDefaultRegister);
				}
				defaultSubsectionalRec.setFieldValue('custrecord_clu_il_subsec_dim_avail_regis', idDefaultRegister);
				defaultSubsectionalRec.setFieldValues('custrecord_clu_il_subsec_dim_applytype', idSectionalTypes);

				idDefaultSubsectional = nlapiSubmitRecord(defaultSubsectionalRec);
				nlapiLogExecution('AUDIT', '[Numbering][setup][subsidiaries]', 'Created Default Register - id: ' + idDefaultSubsectional);
			}

			var sectionalSrchFilters = [];
			if (isOW){
				sectionalSrchFilters.push(new nlobjSearchFilter('custrecord_clu_il_sectionals_sub', null, 'anyof', [SubsidiaryId]));
			}
			sectionalSrchFilters.push(new nlobjSearchFilter('custrecord_clu_il_sectionals_solaryear', null, 'anyof', [solarYearId]));
			sectionalSrchFilters.push(new nlobjSearchFilter('custrecord_clu_il_sectionals_subsect', null, 'anyof', [idDefaultSubsectional]));
			//sectionalSrchFilters.push(new nlobjSearchFilter('custrecord_clu_il_sectional_registers', null, 'anyof', [idDefaultRegister]));

			var sectionalSrch = Search.getResults({
				ssid:'customsearch_clu_il_vat_sectionals',
				filters: sectionalSrchFilters
			});

			nlapiLogExecution('DEBUG', '[Numbering][setup][sectionalsToCreate]', 'sectionalSrch length: ' + sectionalSrch.length);

			var sectionalGrpBySectionalType = _.groupBy(sectionalSrch, 'custrecord_clu_il_sectionals_type');

			var currentYear = parseInt(nlapiLookupField('customrecord_clu_il_subsid_solaryear', solarYearId, 'custrecord_clu_il_vat_solaryear'), 10);
			var previousYear = currentYear-1;

			var sectionalsPreviousYear = Search.getResults({
				rectype: 'customrecord_il_seqnum_sectionals',
				cols: [
					{name: 'name'},
					{name: 'internalid'},
					{name: 'custrecord_clu_il_sectionals_yearn'},
					{name: 'custrecord_clu_il_sectionals_sub'},
					{name: 'custrecord_clu_il_sectionals_subsect'},
					{name: 'custrecord_clu_il_sectionals_type'},
					{name: 'custrecord_clu_il_sectional_registers'}
				],
				filters: [
					new nlobjSearchFilter('custrecord_clu_il_sectionals_yearn', null, 'equalto', previousYear),
					new nlobjSearchFilter('custrecord_clu_il_sectionals_sub', null, 'is', SubsidiaryId)
				]
			});
			nlapiLogExecution('DEBUG', '[Numbering][setup][sectionalsToCreate]', 'sectionalsPreviousYear.length: ' + sectionalsPreviousYear.length);
			var groupedSectionalsPreviousYear = {};
			if(sectionalsPreviousYear.length>0) {
				groupedSectionalsPreviousYear = _.groupBy(sectionalsPreviousYear, function (sectionalPreviousYear) {
					var sectionalName = sectionalPreviousYear.name;
					var sectSubsidiary = sectionalPreviousYear.custrecord_clu_il_sectionals_sub;
					var sectRegister = sectionalPreviousYear.custrecord_clu_il_sectional_registers;
					var sectYear = sectionalPreviousYear.custrecord_clu_il_sectionals_yearn;
					return sectionalName + '_' + sectSubsidiary + '_' + sectRegister + '_' + sectYear;
				});
			}
			var fwConfigModified = false;
			// DONE MultiselectVSSubsidiary subsectional (NOTHING TO DO, setup is for single subsidiary)
			_.each(registersOnDefaultSubSectional, function(idRegister) {
				_.each(idSectionalTypes, function (sectionalType) {

					if (typeof sectionalGrpBySectionalType[sectionalType] == 'undefined') {
						var sectionalName = sectionalTypesGrpById[sectionalType][0].name + ' Default';
						var newSectionalRec = nlapiCreateRecord('customrecord_il_seqnum_sectionals');
						newSectionalRec.setFieldValue('name', sectionalName);
						newSectionalRec.setFieldValue('custrecord_clu_il_sectionals_sub', SubsidiaryId);
						newSectionalRec.setFieldValue('custrecord_clu_il_sectionals_type', sectionalType);
						newSectionalRec.setFieldValue('custrecord_clu_il_sectionals_subsect', idDefaultSubsectional);
						newSectionalRec.setFieldValue('custrecord_clu_il_sectionals_solaryear', solarYearId);
						newSectionalRec.setFieldValue('custrecord_clu_il_startfrom', 0);
						newSectionalRec.setFieldValue('custrecord_clu_il_sectional_registers', idRegister);

						var idSectional = nlapiSubmitRecord(newSectionalRec);
						var prevYearSectKey = sectionalName + '_' + SubsidiaryId + '_' + idRegister + '_' + previousYear;
						nlapiLogExecution('DEBUG', '[Numbering][setup][sectionalsToCreate]', 'prevYearSectKey: ' + prevYearSectKey);

						if(typeof groupedSectionalsPreviousYear[prevYearSectKey] != 'undefined'){
							var prevYearSectional = groupedSectionalsPreviousYear[prevYearSectKey][0].id;
							nlapiLogExecution('DEBUG', '[Numbering][setup][sectionalsToCreate]', 'prevYearSectional: ' + prevYearSectional);

							var previousYearSectionalNumberingConfig = numeringFWConfigJSON[prevYearSectional];
                            previousYearSectionalNumberingConfig.sectionalId = idSectional;

							nlapiLogExecution('DEBUG', '[Numbering][setup][sectionalsToCreate]', 'previousYearSectionalNumberingConfig: ' + JSON.stringify(previousYearSectionalNumberingConfig));
							numeringFWConfigJSON[idSectional] = previousYearSectionalNumberingConfig;
							fwConfigModified = true;
						}

						//nlapiLogExecution('DEBUG', '[Numbering][setup][sectionalsToCreate]', 'Created Sectional for sectional Type: ' + sectionalType);
					}
				});
			});

			FWConfigJSON.numberingConf = numeringFWConfigJSON;
			if(fwConfigModified) {
				nlapiLogExecution('DEBUG', '[Numbering][setup][sectionalsToCreate]', 'Going to submit to fwconfig');
				nlapiSubmitField('customrecord_clu_fw6', idFWConfig, ['custrecord_clu_fw9'], [JSON.stringify(FWConfigJSON)]);
			}

		};

		var _setupCustomSectionals = function(solarYearId, SubsidiaryId, subSectionals){
			var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');

			if(subSectionals.length > 0) {
				// BEGIN GET IAL CONFIGURATION
				var AllConfig = IL_Config.GetILSubsidiariesConfig();
				var ILConfig = {};
				if (!isOW) {
					nlapiLogExecution('AUDIT', 'IL_config_numbering', 'Env is not OW, going to GetILSubsidiariesConfig');
					ILConfig = AllConfig[1]; // 1 = riferimento al record base
				} else {
					nlapiLogExecution('AUDIT', 'IL_config_numbering', 'Env is OW, going to GetILSubsidiariesConfig, currentSubsidiary: ' + SubsidiaryId);

					if (typeof AllConfig[SubsidiaryId] != 'undefined') {
						ILConfig = AllConfig[SubsidiaryId];
					} else {
						nlapiLogExecution('ERROR', 'SetupCustomSectionals', 'Unable to find the configuration of the following subsidiary, id: ' + SubsidiaryId);
						throw 'Unable to find the configuration of the following subsidiary, id: ' + SubsidiaryId;
					}
				}

				var idSectionalTypes = [];
				var idSectionalTypesFilters = [];
				idSectionalTypesFilters.push(new nlobjSearchFilter('internalid', null, 'noneof', [8, 16, 17]));

				var sectionalTypesSrch = Search.getResults({
					ssid: 'customsearch_clu_il_sequence_number_sect',
					filters: idSectionalTypesFilters
				});

				var sectionalTypesGrpById = _.groupBy(sectionalTypesSrch, 'id');

				if (sectionalTypesSrch.length > 0) {
					idSectionalTypes = _.pluck(sectionalTypesSrch, 'id')
				} else {
					nlapiLogExecution('ERROR', '[Numbering][setup][sectionalTypes]', 'There is no SectionalTypes in the system, contact Administrator');
					throw 'There is no SectionalTypes in the system, contact Administrator'
				}


				var Regfilters = [];

				// DONE Multiselect VSSubsidiary register SUB FILTER
				if (isOW) {
					Regfilters.push(new nlobjSearchFilter('custrecord_clu_il_vatregisters_subs', null, 'is', SubsidiaryId));
				}

				var registersSrch = Search.getResults({
					ssid: 'customsearch_clu_il_vat_registers',
					filters: Regfilters
				});//registersSrch[0].id;

				var idRegisters = [];
				if (registersSrch.length > 0) {
					idRegisters = _.pluck(registersSrch, 'id')
				} else {
					nlapiLogExecution('ERROR', '[Numbering][setup][Registers]', 'There is no Registers in the system, contact Administrator');
					throw 'There is no Registers in the system, contact Administrator'
				}
				nlapiLogExecution('DEBUG', '_setupCustomSectionals', 'idRegisters.length: ' + idRegisters.length);

				var idFWConfig = ILConfig.IdRecord;
				nlapiLogExecution('DEBUG', '_setupCustomSectionals', 'FWConfig rec Id: ' + idFWConfig);

				var FWConfigJSON = JSON.parse(nlapiLookupField('customrecord_clu_fw6',idFWConfig,'custrecord_clu_fw9'));
				var numeringFWConfigJSON = FWConfigJSON.numberingConf;
				nlapiLogExecution('DEBUG', '[Numbering][setup][sectionalsToCreate]', 'numeringFWConfigJSON: ' + JSON.stringify(numeringFWConfigJSON));

				var currentYear = parseInt(nlapiLookupField('customrecord_clu_il_subsid_solaryear', solarYearId, 'custrecord_clu_il_vat_solaryear'), 10);
				var previousYear = currentYear-1;

				var newSectionals = [];
				_.each(idRegisters, function(idRegister) {
					_.each(idSectionalTypes, function (sectionalType) {
						_.each(subSectionals, function(subSectional) {
							var sectionalTypesToUse = subSectional.custrecord_clu_il_subsec_dim_applytype.split(',');
							var registersToUse = subSectional.custrecord_clu_il_subsec_dim_avail_regis.split(',');

							if(sectionalTypesToUse.indexOf(sectionalType)>=0 && registersToUse.indexOf(idRegister)>=0) {
								var sectionalName = sectionalTypesGrpById[sectionalType][0].name + ' ' + subSectional.name;
								var sectionalObj = {};
								nlapiLogExecution('DEBUG', '[Numbering][setup][sectionalsToCreate]', 'Going to create Sectional for sectional Type: ' + sectionalType + ' and subsectional ' + subSectional.name + ' and register ' + idRegister);
								var newSectionalRec = nlapiCreateRecord('customrecord_il_seqnum_sectionals');
								newSectionalRec.setFieldValue('name', sectionalName);
								newSectionalRec.setFieldValue('custrecord_clu_il_sectionals_sub', SubsidiaryId);
								newSectionalRec.setFieldValue('custrecord_clu_il_sectionals_type', sectionalType);
								newSectionalRec.setFieldValue('custrecord_clu_il_sectionals_subsect', subSectional.id);
								newSectionalRec.setFieldValue('custrecord_clu_il_sectionals_solaryear', solarYearId);
								newSectionalRec.setFieldValue('custrecord_clu_il_startfrom', 0);
								newSectionalRec.setFieldValue('custrecord_clu_il_sectional_registers', idRegister);
								var idRecord = nlapiSubmitRecord(newSectionalRec);
								nlapiLogExecution('DEBUG', '[Numbering][setup][sectionalsToCreate]', 'idRecord: ' + idRecord);

								sectionalObj.name = sectionalName;
								sectionalObj.subsidiary = SubsidiaryId;
								sectionalObj.register = idRegister;
								sectionalObj.year = currentYear;
								sectionalObj.idRecord = idRecord;
								newSectionals.push(sectionalObj);

								nlapiLogExecution('DEBUG', '[Numbering][setup][sectionalsToCreate]', 'Created Sectional for sectional Type: ' + sectionalType + ' and subsectional ' + subSectional.name);
							}
						});
					});
				});

				var sectionalsPreviousYear = Search.getResults({
					rectype: 'customrecord_il_seqnum_sectionals',
					cols: [
						{name: 'name'},
						{name: 'internalid'},
						{name: 'custrecord_clu_il_sectionals_yearn'},
						{name: 'custrecord_clu_il_sectionals_sub'},
						{name: 'custrecord_clu_il_sectionals_subsect'},
						{name: 'custrecord_clu_il_sectionals_type'},
						{name: 'custrecord_clu_il_sectional_registers'}
					],
					filters: [
						new nlobjSearchFilter('custrecord_clu_il_sectionals_yearn', null, 'equalto', previousYear),
						new nlobjSearchFilter('custrecord_clu_il_sectionals_sub', null, 'is', SubsidiaryId)
					]
				});

				if(sectionalsPreviousYear.length>0){
					var groupedSectionalsPreviousYear = _.groupBy(sectionalsPreviousYear, function(sectionalPreviousYear){
						var sectionalName = sectionalPreviousYear.name;
						var sectSubsidiary = sectionalPreviousYear.custrecord_clu_il_sectionals_sub;
						var sectRegister = sectionalPreviousYear.custrecord_clu_il_sectional_registers;
						var sectYear = sectionalPreviousYear.custrecord_clu_il_sectionals_yearn;
						return sectionalName + '_' + sectSubsidiary + '_' + sectRegister + '_' + sectYear;
					});

					_.each(newSectionals, function(sectionalCurrentYear){
						var sectionalName = sectionalCurrentYear.name;
						var sectSubsidiary = sectionalCurrentYear.subsidiary;
						var sectRegister = sectionalCurrentYear.register;

						var prevYearSectKey = sectionalName + '_' + sectSubsidiary + '_' + sectRegister + '_' + previousYear;

						if(typeof groupedSectionalsPreviousYear[prevYearSectKey] != 'undefined'){
							sectionalCurrentYear.prevYearSectional = groupedSectionalsPreviousYear[prevYearSectKey][0].id;
							nlapiLogExecution('DEBUG', '[Numbering][setup][sectionalsToCreate]', 'sectionalCurrentYear.prevYearSectional: ' + sectionalCurrentYear.prevYearSectional);

							var previousYearSectionalNumberingConfig = numeringFWConfigJSON[sectionalCurrentYear.prevYearSectional];
                            previousYearSectionalNumberingConfig.sectionalId = sectionalCurrentYear.idRecord;

							numeringFWConfigJSON[sectionalCurrentYear.idRecord] = previousYearSectionalNumberingConfig;
							nlapiLogExecution('DEBUG', '[Numbering][setup][sectionalsToCreate]', 'Added prev year config to current sectional config: ' + sectionalCurrentYear.idRecord);
						}
					});


					FWConfigJSON.numberingConf = numeringFWConfigJSON;
					nlapiLogExecution('DEBUG', '[Numbering][setup][sectionalsToCreate]', 'Going to submit to fwconfig');
					nlapiSubmitField('customrecord_clu_fw6',idFWConfig,['custrecord_clu_fw9'],[JSON.stringify(FWConfigJSON)]);


				}



			}

		};

		var _checkAllSolarYearsCustomSectionalsAreCreated = function(SubsidiariesSolarYears){
			var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');
			var SyncResults = {};

			var sectionals = Search.getResults({
				rectype: 'customrecord_il_seqnum_sectionals',
				cols: [
					{name: 'name'},
					{name: 'internalid'},
					{name: 'custrecord_clu_il_sectionals_yearn'},
					{name: 'custrecord_clu_il_sectionals_sub'},
					{name: 'custrecord_clu_il_sectionals_subsect'},
					{name: 'custrecord_clu_il_sectionals_type'},
					{name: 'custrecord_clu_il_sectional_registers'},
					{name: 'custrecord_clu_il_sectionals_solaryear'}
				]
			});

			var sectionalsGrpBySubsidiaryAndSolarYear = _.groupBy(sectionals, function(sectional){
				return sectional.custrecord_clu_il_sectionals_sub+'_'+sectional.custrecord_clu_il_sectionals_solaryear
			});

			var subSectionals = Search.getResults({
				rectype: 'customrecord_clu_il_subsectional_dim',
				cols: [{name: 'name'}, {name: 'internalid'}, {name: 'custrecord_clu_il_subsec_dim_applytype'}, {name: 'custrecord_clu_il_subsec_dim_avail_regis'}, {name: 'custrecord_clu_il_subsec_dim_avail_subs'}]
			});

			var subSectionalsGrpBySubsidiary = _.groupBy(subSectionals, 'custrecord_clu_il_subsec_dim_avail_subs');

			_.each(SubsidiariesSolarYears, function(subsidiarySolarYear){
				var solarYearId = subsidiarySolarYear.id;
				var subsidiaryId = subsidiarySolarYear.custrecord_clu_il_vat_subsidiary;
				if(typeof SyncResults[solarYearId] == 'undefined'){
					SyncResults[solarYearId] = {};
				}

				SyncResults[solarYearId].isSynced = true;

				var currSectionals = sectionalsGrpBySubsidiaryAndSolarYear[subsidiaryId+'_'+solarYearId];
				var currSubSectional = subSectionalsGrpBySubsidiary[subsidiaryId];


				var allSubSectionals = _.uniq(_.pluck(currSubSectional, 'internalid'));
				var alreadyExistingSubSectionals = _.uniq(_.pluck(currSectionals, 'custrecord_clu_il_sectionals_subsect'));

				var subsectionalsToCreate = _.difference(allSubSectionals, alreadyExistingSubSectionals);

				if(subsectionalsToCreate.length > 0){
					SyncResults[solarYearId].isSynced = false;
				}
			});

			return SyncResults;

		};


		var _getValuesArrayFromMultiselectString = function (multiselectValue) {

			var MultiselectValues = [];
			var PipeSplitString = String.fromCharCode(5);
			var CommaSplitString = ',';

			if(multiselectValue) {
				if (multiselectValue.indexOf(PipeSplitString) > -1 || multiselectValue.indexOf(CommaSplitString) > -1) {
					if (multiselectValue.indexOf(PipeSplitString) > -1) {
						MultiselectValues = multiselectValue.split(PipeSplitString)
					} else {
						MultiselectValues = multiselectValue.split(CommaSplitString)
					}
				} else {
					MultiselectValues.push(multiselectValue)
				}
			}

			return MultiselectValues;
		};
		return {
			setupCustomSectionals: _setupCustomSectionals,
			setup: _setup,
			VATSetupShouldBeSynced: _VATSetupShouldBeSynced,
			CheckAllSubsidiariesShouldBeSynced: _CheckAllSubsidiariesShouldBeSynced,
			checkAllSolarYearsCustomSectionalsAreCreated: _checkAllSolarYearsCustomSectionalsAreCreated
		}

	});





var Dictionary = {};
var currentLanguage = nlapiGetContext().getPreference('LANGUAGE');

var LocalDictionary = {};
LocalDictionary['other_Lang'] = {};
LocalDictionary['other_Lang'].subsidiaryHeader = 'Subsidiary';
LocalDictionary['other_Lang'].fiscalYearHeader = 'Fiscal Year';
LocalDictionary['other_Lang'].generalLedgerHeader = '';
LocalDictionary['other_Lang'].vatManagementHeader = '';
LocalDictionary['other_Lang'].sectionalManagementHeader = '';
LocalDictionary['other_Lang'].spesometroManagementHeader = '';
LocalDictionary['other_Lang'].numberingConfigHeader = '';
LocalDictionary['other_Lang'].performConfigBtn = 'Auto setup sectionals';
LocalDictionary['other_Lang'].setupCustomSectionalsBtn = 'Auto setup custom sectionals';
LocalDictionary['other_Lang'].contactSupportBtn = 'Contact support';
LocalDictionary['other_Lang'].deleteBtn = 'DELETE';
LocalDictionary['other_Lang'].addNewYearBtn = 'Add new year';
LocalDictionary['other_Lang'].groupSubsidiaryFiscalYearTable = 'Active subsidiaries fiscal years';
LocalDictionary['other_Lang'].groupConfigureSubsFiscalYear = 'Subsidiary fiscal year configuration';
LocalDictionary['other_Lang'].groupGLOptions = 'General Ledger Options';
LocalDictionary['other_Lang'].groupVATOptions = 'VAT Options';
LocalDictionary['other_Lang'].createFY = 'Create Fiscal Year';
LocalDictionary['other_Lang'].selectFY = 'Fiscal year';
LocalDictionary['other_Lang'].selectAccContext = 'Accounting Context';
LocalDictionary['other_Lang'].SelectFY = 'Select the subsidiary first';
LocalDictionary['other_Lang'].GLOptionInclGLLines = 'Include custom GL Lines';
LocalDictionary['other_Lang'].GLOptionInclAdjPeriods = 'Include Adjustment periods';
LocalDictionary['other_Lang'].GLOptionInclZeroLines = 'Include Zero Lines';
LocalDictionary['other_Lang'].GLOptionBarEmptyLines = 'Bar Empty Lines';
LocalDictionary['other_Lang'].GLOptionIncreaseRowNumber = 'Increase Row Number for each Transaction';
LocalDictionary['other_Lang'].SelectFY = 'Select the subsidiary first';
LocalDictionary['other_Lang'].viewBtn = 'VIEW';
LocalDictionary['other_Lang'].GeneralLedgerBtn = 'General Ledger';
LocalDictionary['other_Lang'].SectionalsBtn = 'Sectionals and numbering';
LocalDictionary['other_Lang'].VATmanagementBtn = 'VAT management';
LocalDictionary['other_Lang'].SpesometroBtn = 'Spesometro';
LocalDictionary['other_Lang'].configSectionalBtn = 'VIEW';


LocalDictionary['it_IT'] = {};
LocalDictionary['it_IT'].subsidiaryHeader = 'Subsidiary';
LocalDictionary['it_IT'].fiscalYearHeader = 'Anno Fiscale';
LocalDictionary['it_IT'].generalLedgerHeader = '';
LocalDictionary['it_IT'].vatManagementHeader = '';
LocalDictionary['it_IT'].sectionalManagementHeader = '';
LocalDictionary['it_IT'].spesometroManagementHeader = '';
LocalDictionary['it_IT'].numberingConfigHeader = '';
LocalDictionary['it_IT'].performConfigBtn = 'Setup automatico sezionali';
LocalDictionary['it_IT'].setupCustomSectionalsBtn = 'Setup automatico sezionali custom';
LocalDictionary['it_IT'].contactSupportBtn = 'Contatta supporto';
LocalDictionary['it_IT'].deleteBtn = 'CANCELLA';
LocalDictionary['it_IT'].addNewYearBtn = 'Aggiungi nuovo anno';
LocalDictionary['it_IT'].groupSubsidiaryFiscalYearTable = 'Anni fiscali subsidiaries attivi';
LocalDictionary['it_IT'].groupConfigureSubsFiscalYear = 'Configurazione anni fiscali subsidiaries';
LocalDictionary['it_IT'].groupGLOptions = 'Opzioni libro giornale';
LocalDictionary['it_IT'].groupVATOptions = 'Opzioni IVA';
LocalDictionary['it_IT'].createFY = 'Crea Anno Fiscale';
LocalDictionary['it_IT'].selectFY = 'Anno fiscale';
LocalDictionary['it_IT'].selectAccContext = 'Accounting Context';
LocalDictionary['it_IT'].SelectFY = 'Selezionare prima la subsidiary';
LocalDictionary['it_IT'].GLOptionInclGLLines = 'Includi linee custom GL';
LocalDictionary['it_IT'].GLOptionInclAdjPeriods = 'Includi Adjustment periods';
LocalDictionary['it_IT'].GLOptionInclZeroLines = 'Includi Linee a Zero';
LocalDictionary['it_IT'].GLOptionBarEmptyLines = 'Barra Linee Vuote';
LocalDictionary['it_IT'].GLOptionIncreaseRowNumber = 'Aumenta progressivo registro per ogni transazione';
LocalDictionary['it_IT'].viewBtn = 'APRI';
LocalDictionary['it_IT'].GeneralLedgerBtn = 'General Ledger';
LocalDictionary['it_IT'].SectionalsBtn = 'Sezionali e numerazione';
LocalDictionary['it_IT'].VATmanagementBtn = 'Gestione IVA';
LocalDictionary['it_IT'].SpesometroBtn = 'Spesometro';
LocalDictionary['it_IT'].configSectionalBtn = 'CONFIGURA';

if (currentLanguage == "it_IT") {
	Dictionary = LocalDictionary['it_IT']
} else {
	Dictionary = LocalDictionary['other_Lang']
}

define('ManageGeneralLedgerRecord', ['GeneralLedger.Model', 'CLU_Searches_v3', 'CLU_SublistUtil_v1', 'IL_SubsidiariesActiveFiscalYearsTmpl','IL_Config','IL_Numbering_Setup'],
	function (GeneralLedger, search, SublistUtil, IL_SubsidiariesActiveFiscalYearsTmpl, IL_config, IL_Numbering_Setup) {


		function _beforeLoad(type, form, request) {
			if (type == 'create' && nlapiGetContext().getExecutionContext() == 'userinterface') {
				throw 'Non è possibile creare nuove istanze di General Ledger Handler';
			}

			var button = form.getButton('edit');
			if(button) {
				button.setLabel(Dictionary.addNewYearBtn);
			}


			form.addFieldGroup('cust_fldgrp_filter', Dictionary.groupConfigureSubsFiscalYear);
			form.addFieldGroup('cust_fldgrp_glfilter', Dictionary.groupGLOptions);
			form.addFieldGroup('cust_fldgrp_vatfilter', Dictionary.groupVATOptions);
			form.addFieldGroup('cust_fldgrp_output', Dictionary.groupSubsidiaryFiscalYearTable);

			var CurrentRecord;
			nlapiLogExecution('DEBUG', 'beforeLoad', 'type: ' + type);
			nlapiLogExecution('AUDIT', 'beforeLoad', 'going to load current record - type: ' + nlapiGetRecordType() + ' - id: ' + nlapiGetRecordId());

			if (type == "view" || type == "xedit") {
				CurrentRecord = nlapiLoadRecord(nlapiGetRecordType(), nlapiGetRecordId());
			} else {
				CurrentRecord = nlapiGetNewRecord();
			}

			var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');
			nlapiLogExecution('AUDIT', 'beforeLoad', 'isOW: ' + isOW);

			if (type == 'edit' || type == 'xedit') {
				var featureCustomGlLines = nlapiGetContext().getFeature('customgllines') == true;
				nlapiLogExecution('DEBUG', 'beforeLoad', 'featureCustomGlLines: ' + featureCustomGlLines);
				var beforeLoadDataFld = form.addField('custpage_befloaddata', 'longtext', '', null, 'cust_fldgrp_filter');
				beforeLoadDataFld.setDisplayType('hidden');
				var commandFld = form.addField('custpage_command', 'longtext', '', null, 'cust_fldgrp_filter');
				commandFld.setDisplayType('hidden');

				var subsidiaryField = form.addField('custpage_selectsubsidiary', 'select', 'Subsidiary', null, 'cust_fldgrp_filter');

				var IALSubsidiaries = _getILSubsidiaries();

				var subsidiaryInformationSrc = [];
				var subsidiariesFiscalCalendarsIds = [];
				if (isOW) {
					if (IALSubsidiaries.length > 0) {
						nlapiLogExecution('AUDIT', 'beforeLoad', 'going to load search which id is customsearch_clu_il_subsidiaries_info');
						subsidiaryInformationSrc = search.getResults({
							'ssid': 'customsearch_clu_il_subsidiaries_info',
							'filters': [new nlobjSearchFilter('internalid', null, 'anyof', IALSubsidiaries)]
						});
						nlapiLogExecution('DEBUG', 'beforeLoad', 'subsidiaryInformationSrc: ' + JSON.stringify(subsidiaryInformationSrc));
					}
					subsidiaryField.addSelectOption('', '', true);
					_.each(subsidiaryInformationSrc, function (subsidiary) {
						subsidiaryField.addSelectOption(subsidiary.id, subsidiary.name, false);
					});

					subsidiariesFiscalCalendarsIds = _.uniq(_.pluck(subsidiaryInformationSrc, 'fiscalcalendar'));
				} else {
					subsidiaryField.addSelectOption('', '', true);
					subsidiaryField.addSelectOption(1, 'Company', false);
				}

				var fiscalYearField = form.addField('custpage_selectfiscalyear', 'select', Dictionary.selectFY, null, 'cust_fldgrp_filter');
				if (featureCustomGlLines) {
					var CustomGlLinesField = form.addField('custpage_include_customgl_lines', 'checkbox', Dictionary.GLOptionInclGLLines, null, 'cust_fldgrp_glfilter');
					CustomGlLinesField.setDefaultValue('T');
				}

				var AdjPeriodsField = form.addField('custpage_include_adjustment_periods', 'checkbox', Dictionary.GLOptionInclAdjPeriods, null, 'cust_fldgrp_glfilter');
				AdjPeriodsField.setDefaultValue('T');

				var ZeroLinesField = form.addField('custpage_include_zero_lines', 'checkbox', Dictionary.GLOptionInclZeroLines, null, 'cust_fldgrp_glfilter');
				ZeroLinesField.setDefaultValue('T');
				//fiscalYearField.setMandatory(true);

				var BarEmptyLines = form.addField('custpage_bar_empty_lines', 'checkbox', Dictionary.GLOptionBarEmptyLines, null, 'cust_fldgrp_glfilter');
				BarEmptyLines.setDefaultValue('F');

				var accountingCtxFld = form.addField('custpage_accounting_ctx', 'select', Dictionary.selectAccContext, 'accountingcontext', 'cust_fldgrp_filter');

				var IncreaseRowNumForEachTransaction = form.addField('custpage_increase_rown_trans', 'checkbox', Dictionary.GLOptionIncreaseRowNumber, null, 'cust_fldgrp_glfilter');
				IncreaseRowNumForEachTransaction.setDefaultValue('F');

				nlapiLogExecution('AUDIT', 'beforeLoad', 'going to load search which id is customsearch_clu_il_fiscal_periods_years');
				var fiscalYearsRes;
				if (subsidiariesFiscalCalendarsIds.length > 0 && (nlapiGetContext().getSetting('FEATURE', 'multiplecalendars') == 'T')) {
					fiscalYearsRes = search.getResults({
						'ssid': 'customsearch_clu_il_fiscal_periods_years',
						'filters': [new nlobjSearchFilter('fiscalcalendar', null, 'anyof', subsidiariesFiscalCalendarsIds)]
					});
				} else {
					if (isOW) {
						for (var i = 0; i < IALSubsidiaries.length; i++) {
							subsidiaryInformationSrc.push({'id': IALSubsidiaries[i]});
						}
					} else {
						subsidiaryInformationSrc = [{'id': 1}];
					}
					fiscalYearsRes = search.getResults({
						'ssid': 'customsearch_clu_il_fiscal_periods_years'
					});
				}
				nlapiLogExecution('DEBUG', 'beforeLoad', 'fiscalYearsRes: ' + JSON.stringify(fiscalYearsRes));

				var fiscalYearGrpByFiscalCalendar = _.groupBy(fiscalYearsRes, 'fiscalcalendar');

				_.each(subsidiaryInformationSrc, function (subsidiary) {
					var subsidiaryId = subsidiary.id;
					var fiscalCalendarId = subsidiary.fiscalcalendar;
					if (fiscalCalendarId) {
						subsidiary.fiscalYears = fiscalYearGrpByFiscalCalendar[fiscalCalendarId];
					} else {
						subsidiary.fiscalYears = fiscalYearGrpByFiscalCalendar[undefined];
					}
				});

				var subsidiaryInformationGrpById = _.groupBy(subsidiaryInformationSrc, 'id');

				beforeLoadDataFld.setDefaultValue(JSON.stringify({'subsidiaryInformationGrpById': subsidiaryInformationGrpById}));

				fiscalYearField.addSelectOption('', Dictionary.SelectFY, false);

				form.addButton('custpage_create_fy', Dictionary.createFY, 'createFiscalYear()');
			}

			if (form.getSubList('recmachcustrecord_clu_il_parent_general_ledger')) {
				form.getSubList('recmachcustrecord_clu_il_parent_general_ledger').setDisplayType('hidden');
			}

			if (form.getSubList('recmachcustrecord_clu_il_vat_parent_ial2')) {
				form.getSubList('recmachcustrecord_clu_il_vat_parent_ial2').setDisplayType('hidden');
			}

			nlapiLogExecution('AUDIT', 'beforeLoad', 'getting SubsidiariesFiscalYears sublist');
			var SubsidiariesFiscalYears = SublistUtil.getSublist(CurrentRecord, 'recmachcustrecord_clu_il_parent_general_ledger');
			nlapiLogExecution('DEBUG', 'beforeLoad Fiscal configEnabled', 'SubsidiariesFiscalYears: ' + JSON.stringify(SubsidiariesFiscalYears));

			nlapiLogExecution('AUDIT', 'beforeLoad', 'getting SubsidiariesSolarYears sublist');
			var SubsidiariesSolarYears = SublistUtil.getSublist(CurrentRecord, 'recmachcustrecord_clu_il_vat_parent_ial2');
			nlapiLogExecution('DEBUG', 'beforeLoad Solar configEnabled', 'SubsidiariesSolarYears: ' + JSON.stringify(SubsidiariesSolarYears));

			SubsidiariesSolarYears = _.sortBy(SubsidiariesSolarYears, function (SubsidiariesSolarYear) {


				var RetObj = SubsidiariesSolarYear;

				RetObj.solaryear = parseInt(SubsidiariesSolarYear.custrecord_clu_il_vat_solaryear,10);
				RetObj.numberingConfEnabled = false;

				nlapiLogExecution('DEBUG', 'beforeLoad configEnabled', 'custrecord_clu_il_vat_solaryear: ' + SubsidiariesSolarYear.custrecord_clu_il_vat_solaryear);
				nlapiLogExecution('DEBUG', 'beforeLoad configEnabled', 'solaryear: ' + RetObj.solaryear);
				if (RetObj.solaryear >= 2018){
					RetObj.numberingConfEnabled = true;
				}

				return RetObj
			});

			SubsidiariesSolarYears = _.sortBy(SubsidiariesSolarYears, function (SubsidiariesSolarYear) {
				return SubsidiariesSolarYear.custrecord_clu_il_vat_subsidiary + '_' + SubsidiariesSolarYear.custrecord_clu_il_vat_fiscal_year
			});

			SubsidiariesFiscalYears = _.sortBy(SubsidiariesFiscalYears, function (SubsidiariesFiscalYear) {
				return SubsidiariesFiscalYear.custrecord_clu_il_gl_fiscal_year + '_' + SubsidiariesFiscalYear.custrecord_clu_il_gl_subsidiary_text
			}).reverse();

			var SubsidiariesSolarYears_GrpByFiscalYearIdAndSubId = _.groupBy(SubsidiariesSolarYears, function (SubsidiariesSolarYear) {
				return SubsidiariesSolarYear.custrecord_clu_il_vat_subsidiary + '_' + SubsidiariesSolarYear.custrecord_clu_il_vat_fiscal_year_id
			});
			nlapiLogExecution('DEBUG', 'beforeLoad', 'SubsidiariesSolarYears_GrpByFiscalYearIdAndSubId: ' + JSON.stringify(SubsidiariesSolarYears_GrpByFiscalYearIdAndSubId));

			var TemplateData = {};

			if(!isOW){
				var ILBaseConfig = IL_config.GetILSubsidiariesConfig(true);

				var ILConfig = ILBaseConfig;
			} else {
				var ILSubsidiariesConfig = IL_config.GetILSubsidiariesConfig(true);

				var ILConfig = ILSubsidiariesConfig;
			}
			var numberingSetupStatus = IL_Numbering_Setup.CheckAllSubsidiariesShouldBeSynced();
			var customSectionalsSetupStatus = IL_Numbering_Setup.checkAllSolarYearsCustomSectionalsAreCreated(SubsidiariesSolarYears);
			nlapiLogExecution('DEBUG', 'beforeLoad', 'numberingSetupStatus: ' + JSON.stringify(numberingSetupStatus));

			var ILBaseConfiguration = IL_config.GetILBaseConfig(true);
			TemplateData.SubsidiariesSolarYears_GrpByFiscalYearIdAndSubId = SubsidiariesSolarYears_GrpByFiscalYearIdAndSubId;
			TemplateData.SubsidiariesFiscalYears = SubsidiariesFiscalYears;
			TemplateData.SubsidiariesFiscalPeriodsUrl = nlapiResolveURL('RECORD', 'customrecord_clu_il_gl_subsid_fiscalyear', 1, 'EDIT');
			TemplateData.SubsidiariesFiscalPeriodsUrl = TemplateData.SubsidiariesFiscalPeriodsUrl.replace('&id=1', '');

			TemplateData.SubsidiariesSolarPeriodsUrl = nlapiResolveURL('RECORD', 'customrecord_clu_il_subsid_solaryear', 1, 'EDIT');
			TemplateData.SubsidiariesSolarPeriodsUrl = TemplateData.SubsidiariesSolarPeriodsUrl.replace('&id=1', '');

			TemplateData.ConfigUrl = nlapiResolveURL('RECORD', 'customrecord_clu_fw6', 1, 'EDIT');
			TemplateData.ConfigUrl = TemplateData.ConfigUrl.replace('&id=1', '&id='+ILBaseConfiguration.IdRecord).replace('id=1', 'id='+ILBaseConfiguration.IdRecord);

			TemplateData.Configs = ILConfig;

			TemplateData.NumberingSetupServiceUrl = nlapiResolveURL('SUITELET', 'customscript_clu_il_numberingsetupser', 'customdeploy_clu_il_numberingsetupser', false, null);
			TemplateData.AutoSetupCustomSectionalsUrl = nlapiResolveURL('SUITELET', 'customscript_il_mng_auto_setp_cust_sects', 'customdeploy_il_mng_auto_setp_cust_sects', false, null);
			TemplateData.ConfigSectionalUrl = nlapiResolveURL('SUITELET', 'customscript_clu_il_manage_numb_conf', 'customdeploy_clu_il_manage_numb_conf', false, null);

			TemplateData.isView = (type == "view");
			var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');
			TemplateData.isOW = isOW;
			TemplateData.deleteRecordSuiUrl = nlapiResolveURL('SUITELET', 'customscript_clu_il_sched_status_reader', 'customdeploy_clu_il_sched_status_reader');
			TemplateData.currentRecordId = nlapiGetRecordId();

			TemplateData.ConfigLink = nlapiResolveURL('SUITELET', 'customscript_clu_il_manage_numb_conf', 'customdeploy_clu_il_manage_numb_conf', false, null);// + '&recId=' + SubsidiarySolarYear;
			TemplateData.NumberingSetupStatusGrpBySolarYearId = numberingSetupStatus;
			TemplateData.customSectionalsSetupStatusGrpBySolarYearId = customSectionalsSetupStatus;
			TemplateData.isAdminUser = true; //nlapiGetContext().getRole() == 3; // Administrator role id: 3
			TemplateData.isClustinDeloitteUser = nlapiGetContext().getEmail().indexOf('clustin.com')>-1 || nlapiGetContext().getEmail().indexOf('deloitte.it')>-1; // Administrator role id: 3
			TemplateData.actionStatus = request.getParameter('actionStatus');
			TemplateData.actionLog = request.getParameter('actionLog');

			var buildListHtmlLayout = _.template(IL_SubsidiariesActiveFiscalYearsTmpl);
			TemplateData.Dictionary = Dictionary;
			var mergedListHtmlLayout = buildListHtmlLayout(TemplateData);

			form.addButton('custpage_goto_config', 'Config', "location.href='" + TemplateData.ConfigUrl + "'");

			var SubsidiariesFiscalYearsHtmlviewField = form.addField('custpage_subfiscyearhtmlview', 'inlinehtml', '', null, 'cust_fldgrp_output');
			SubsidiariesFiscalYearsHtmlviewField.setDefaultValue(mergedListHtmlLayout);
		};

		function _beforeSubmit(type) {
			nlapiLogExecution('DEBUG', 'beforeSubmit', 'start');
			nlapiLogExecution('DEBUG', 'beforeSubmit', 'type: ' + type);
			var beforeLoadData = nlapiGetFieldValue('custpage_befloaddata');
			var command = nlapiGetFieldValue('custpage_command');
			if (beforeLoadData) {
				beforeLoadData = JSON.parse(beforeLoadData);
			} else {
				beforeLoadData = {};
			}

			var CurrentRecord;

			if (type == 'create' || type == 'edit' || type == 'xedit') {
				if (command == 'CREATE_FISCAL_YEAR') {

					if (type == 'xedit') {
						CurrentRecord = nlapiLoadRecord(nlapiGetRecordType(), nlapiGetRecordId());
					} else {
						CurrentRecord = nlapiGetNewRecord();
					}
					var selectedSubsidiary = CurrentRecord.getFieldValue('custpage_selectsubsidiary');
					var selectedFiscalYear = CurrentRecord.getFieldValue('custpage_selectfiscalyear');
					var includeCustomGLLines = CurrentRecord.getFieldValue('custpage_include_customgl_lines');
					var includeAdjustmentPeriods = CurrentRecord.getFieldValue('custpage_include_adjustment_periods');
					var includeZeroLines = CurrentRecord.getFieldValue('custpage_include_zero_lines');
					var barEmtyLines = CurrentRecord.getFieldValue('custpage_bar_empty_lines');
					var accountingCtx = CurrentRecord.getFieldValue('custpage_accounting_ctx');
					var increaseRowNumForEachTransaction = CurrentRecord.getFieldValue('custpage_increase_rown_trans');
					nlapiLogExecution('DEBUG', '_beforeSubmit', 'selectedSubsidiary: ' + selectedSubsidiary + ' - selectedFiscalYear: ' + selectedFiscalYear);
					var recAlreadyExist = checkIfRecordAlreadyExist(CurrentRecord, selectedSubsidiary, selectedFiscalYear);
					nlapiLogExecution('DEBUG', '_beforeSubmit', 'recAlreadyExist: ' + recAlreadyExist);

					if (recAlreadyExist == true) {
						nlapiLogExecution('ERROR', '_beforeSubmit deb', 'cannot save record because it already exists ' + ' - selectedSubsidiary: ' + selectedSubsidiary + ' - selectedFiscalYear: ' + selectedFiscalYear);
						throw 'Il record corrispondente alla subsidiary e all\'anno fiscale selezionati è già esistente'
					}

					nlapiLogExecution('DEBUG', 'beforeSubmit', 'going to create GL Subsidiary Fiscal Year record');
					nlapiSelectNewLineItem('recmachcustrecord_clu_il_parent_general_ledger');
					nlapiSetCurrentLineItemValue('recmachcustrecord_clu_il_parent_general_ledger', 'custrecord_clu_il_gl_subsidiary', selectedSubsidiary);
					nlapiSetCurrentLineItemValue('recmachcustrecord_clu_il_parent_general_ledger', 'custrecord_clu_il_include_customgl_lines', includeCustomGLLines);
					nlapiSetCurrentLineItemValue('recmachcustrecord_clu_il_parent_general_ledger', 'custrecord_clu_il_incld_adjust_periods', includeAdjustmentPeriods);
					nlapiSetCurrentLineItemValue('recmachcustrecord_clu_il_parent_general_ledger', 'custrecord_clu_il_include_zero_lines', includeZeroLines);
					nlapiSetCurrentLineItemValue('recmachcustrecord_clu_il_parent_general_ledger', 'custrecord_clu_il_gl_baremptylines', barEmtyLines);
					nlapiSetCurrentLineItemValue('recmachcustrecord_clu_il_parent_general_ledger', 'custrecord_clu_il_gl_accountingctx', accountingCtx);
					nlapiSetCurrentLineItemValue('recmachcustrecord_clu_il_parent_general_ledger', 'custrecord_clu_il_gl_increaserownfortran', increaseRowNumForEachTransaction);
					nlapiSetCurrentLineItemValue('recmachcustrecord_clu_il_parent_general_ledger', 'custrecord_clu_il_gl_fiscal_year_id', selectedFiscalYear);
					nlapiSetCurrentLineItemValue('recmachcustrecord_clu_il_parent_general_ledger', 'custrecord_clu_il_gl_fiscal_year', nlapiLookupField('accountingperiod', selectedFiscalYear, 'periodname'));
					nlapiSetCurrentLineItemValue('recmachcustrecord_clu_il_parent_general_ledger', 'custrecord_clu_il_parent_general_ledger', CurrentRecord.getId());
					var lineIndex = nlapiGetCurrentLineItemIndex('recmachcustrecord_clu_il_parent_general_ledger');
					nlapiCommitLineItem('recmachcustrecord_clu_il_parent_general_ledger');
					beforeLoadData.lineIdCreated = lineIndex;

					_createSolarYearRecord(selectedSubsidiary, selectedFiscalYear);

					beforeLoadData.lineIdCreatedVAT = nlapiGetCurrentLineItemIndex('recmachcustrecord_clu_il_vat_parent_ial2');

					nlapiSetFieldValue('custpage_befloaddata', JSON.stringify(beforeLoadData));
				}
			}

		};

		function _afterSubmit(type) {
			if (type == 'edit') {
				var beforeLoadData = nlapiGetFieldValue('custpage_befloaddata');
				if (beforeLoadData) {
					beforeLoadData = JSON.parse(beforeLoadData);
				} else {
					beforeLoadData = {};
				}

				var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');
				var CurrentRecord = nlapiLoadRecord(nlapiGetRecordType(), nlapiGetRecordId());

				if (beforeLoadData.lineIdCreated) {
					var glCount = nlapiGetLineItemCount("recmachcustrecord_clu_il_parent_general_ledger");
					var idSubsFYRecord = CurrentRecord.getLineItemValue('recmachcustrecord_clu_il_parent_general_ledger', 'id', beforeLoadData.lineIdCreated);
					nlapiLogExecution('DEBUG', 'afterSubmit', 'type: ' + type);
					nlapiLogExecution('DEBUG', 'afterSubmit', 'glCount: ' + glCount);
					nlapiLogExecution('DEBUG', 'afterSubmit', 'idSubsFYRecord: ' + idSubsFYRecord);

					if (beforeLoadData.subsidiaryInformationGrpById) {
						var SubsFYRecord = nlapiLoadRecord('customrecord_clu_il_gl_subsid_fiscalyear', idSubsFYRecord);
						var fiscalYearId = SubsFYRecord.getFieldValue('custrecord_clu_il_gl_fiscal_year_id');
						var subsidiaryId = SubsFYRecord.getFieldValue('custrecord_clu_il_gl_subsidiary');
						var fiscalCalendar = beforeLoadData.subsidiaryInformationGrpById[subsidiaryId][0].fiscalcalendar;

						var useMultipleCalendars = (nlapiGetContext().getSetting('FEATURE', 'multiplecalendars') == 'T');

						if (useMultipleCalendars) {
							var fiscalPeriods = search.getResults({
								'ssid': 'customsearch_clu_il_fiscal_perio_by_year',
								'filters': [(new nlobjSearchFilter('isinactive', null, 'is', 'F')), (new nlobjSearchFilter('parent', null, 'anyof', fiscalYearId)), (new nlobjSearchFilter('fiscalcalendar', null, 'is', fiscalCalendar))]
							});
						} else {
							var fiscalPeriods = search.getResults({
								'ssid': 'customsearch_clu_il_fiscal_perio_by_year',
								'filters': [(new nlobjSearchFilter('isinactive', null, 'is', 'F')), (new nlobjSearchFilter('parent', null, 'anyof', fiscalYearId))]
							});
						}

						for (var i = 0; i < fiscalPeriods.length; i++) {
							SubsFYRecord.selectNewLineItem('recmachcustrecord_clu_il_par_gl_subs_fy');
							SubsFYRecord.setCurrentLineItemValue('recmachcustrecord_clu_il_par_gl_subs_fy', 'custrecord_clu_il_fiscal_period', fiscalPeriods[i].id);
							SubsFYRecord.commitLineItem('recmachcustrecord_clu_il_par_gl_subs_fy');
						}
						nlapiSubmitRecord(SubsFYRecord);
					} else {
						nlapiLogExecution('ERROR', 'afterSubmit', 'subsidiaryInformationGrpById not found on beforeLoadData obj, JSON.stringify(beforeLoadData): ' + JSON.stringify(beforeLoadData));
					}
					nlapiLogExecution('DEBUG', 'afterSubmit', 'beforeLoadData.lineIdCreated: ' + beforeLoadData.lineIdCreated);

					var idRecCreated = nlapiGetLineItemValue('recmachcustrecord_clu_il_parent_general_ledger', 'id', beforeLoadData.lineIdCreated);
					if (!idRecCreated) {
						CurrentRecord.getLineItemValue('recmachcustrecord_clu_il_parent_general_ledger', 'id', beforeLoadData.lineIdCreated);
						nlapiLogExecution('DEBUG', 'afterSubmit', 'idRecCreated: ' + idRecCreated);
					}
					nlapiLogExecution('DEBUG', 'afterSubmit', 'idRecCreated: ' + idRecCreated);

				}

				var idSubsSYRecord = CurrentRecord.getLineItemValue('recmachcustrecord_clu_il_vat_parent_ial2', 'id', beforeLoadData.lineIdCreatedVAT);
				_createSolarYearTaxPeriods(beforeLoadData.subsidiaryInformationGrpById, idSubsSYRecord);
				_createSolarYearVatDeclarations(beforeLoadData.subsidiaryInformationGrpById, idSubsSYRecord);
			}

			nlapiSetRedirectURL('RECORD', nlapiGetRecordType(), nlapiGetRecordId(), 'VIEW');
		};

		function _createSolarYearRecord(selectedSubsidiary, selectedFiscalYear) {
			nlapiLogExecution('DEBUG', 'beforeSubmit', 'going to create GL Subsidiary Fiscal Year record');
			nlapiSelectNewLineItem('recmachcustrecord_clu_il_vat_parent_ial2');
			nlapiSetCurrentLineItemValue('recmachcustrecord_clu_il_vat_parent_ial2', 'custrecord_clu_il_vat_subsidiary', selectedSubsidiary);
			nlapiSetCurrentLineItemValue('recmachcustrecord_clu_il_vat_parent_ial2', 'custrecord_clu_il_vat_fiscal_year', nlapiLookupField('accountingperiod', selectedFiscalYear, 'periodname'));
			nlapiSetCurrentLineItemValue('recmachcustrecord_clu_il_vat_parent_ial2', 'custrecord_clu_il_vat_fiscal_year_id', selectedFiscalYear);

			var solarYear = nlapiStringToDate(nlapiLookupField('accountingperiod', selectedFiscalYear, 'enddate')).getFullYear();
			nlapiSetCurrentLineItemValue('recmachcustrecord_clu_il_vat_parent_ial2', 'custrecord_clu_il_vat_solaryear', solarYear);

			var ILSubsidiariesConfigFields = _getILSubsidiariesConfigVatRelatedFields();
			var vatIsMonthly = ILSubsidiariesConfigFields[selectedSubsidiary].IsMonthly;
			if(typeof vatIsMonthly != "undefined") {
				if (vatIsMonthly == 'F') {
					nlapiSetCurrentLineItemValue('recmachcustrecord_clu_il_vat_parent_ial2', 'custrecord_clu_il_solaryear_istrimestral', 'T');
				} else {
					nlapiSetCurrentLineItemValue('recmachcustrecord_clu_il_vat_parent_ial2', 'custrecord_clu_il_solaryear_istrimestral', 'F');
				}
			}else{
				throw "CONFIG001: ERRORE, la configurazione IAL è incompleta, si prega di completare la configurazione sul record [FW] config e riprovare,"
			}
			nlapiCommitLineItem('recmachcustrecord_clu_il_vat_parent_ial2');
		};

		function _createSolarYearVatDeclarations(subsidiaryInformationGrpById, idSubsSYRecord) {
			if (idSubsSYRecord) {
				if (subsidiaryInformationGrpById) {
					var SubsSYRecord = nlapiLoadRecord('customrecord_clu_il_subsid_solaryear', idSubsSYRecord);
					var SolarYear = SubsSYRecord.getFieldValue('custrecord_clu_il_vat_solaryear');
					var subsidiaryId = SubsSYRecord.getFieldValue('custrecord_clu_il_vat_subsidiary');
					var vatIsQuarterly = SubsSYRecord.getFieldValue('custrecord_clu_il_solaryear_istrimestral') == 'T';
					var fiscalCalendar = subsidiaryInformationGrpById[subsidiaryId][0].taxfiscalcalendar;

					var SolarYear_Sdate = '1/1/' + SolarYear;
					var SolarYear_Edate = '31/12/' + SolarYear;

					var filters = [new nlobjSearchFilter('isinactive', null, 'is', 'F'), new nlobjSearchFilter('startdate', null, 'within', [SolarYear_Sdate, SolarYear_Edate])]
					var useMultipleCalendars = (nlapiGetContext().getSetting('FEATURE', 'multiplecalendars') == 'T');

					if (useMultipleCalendars) {
						filters.push(new nlobjSearchFilter('fiscalcalendar', null, 'is', fiscalCalendar))
					}

					if (vatIsQuarterly) {
						filters.push(new nlobjSearchFilter('isquarter', null, 'is', 'T'));
						var VTDPeriods = _getTaxPeriods(filters);

						for (var i = 0; i < VTDPeriods.length; i++) {
							SubsSYRecord.selectNewLineItem('recmachcustrecord_clu_il_vtd_par_sub_solaryear');
							SubsSYRecord.setCurrentLineItemValue('recmachcustrecord_clu_il_vtd_par_sub_solaryear', 'custrecord_clu_il_vtd_taxperiod', VTDPeriods[i].id);
							SubsSYRecord.setCurrentLineItemValue('recmachcustrecord_clu_il_vtd_par_sub_solaryear', 'custrecord_clu_il_vtd_subsidiary', subsidiaryId);
							SubsSYRecord.setCurrentLineItemValue('recmachcustrecord_clu_il_vtd_par_sub_solaryear', 'custrecord_clu_il_vtd_vatconf_isquarter', 'T');

							SubsSYRecord.commitLineItem('recmachcustrecord_clu_il_vtd_par_sub_solaryear');
						}
					}
					else {
						var VTDPeriods = _getTaxPeriods(filters);

						var quarters = {};
						for (var i = 0; i < VTDPeriods.length; i++) {
							var periodId = VTDPeriods[i].id
							var isquarter = VTDPeriods[i].isquarter == 'T';

							if (isquarter) {
								quarters[periodId] = [];
							}
						}

						for (var i = 0; i < VTDPeriods.length; i++) {
							var periodId = VTDPeriods[i].id
							var isquarter = VTDPeriods[i].isquarter == 'T';
							var quarterId = VTDPeriods[i].parent;

							if (!isquarter) {
								quarters[quarterId].push(periodId);
							}
						}

						for (var quarterId in quarters) {

							var taxPeriodsIds = quarters[quarterId].join(',');

							SubsSYRecord.selectNewLineItem('recmachcustrecord_clu_il_vtd_par_sub_solaryear');
							SubsSYRecord.setCurrentLineItemValue('recmachcustrecord_clu_il_vtd_par_sub_solaryear', 'custrecord_clu_il_vtd_taxperiod', taxPeriodsIds);
							SubsSYRecord.setCurrentLineItemValue('recmachcustrecord_clu_il_vtd_par_sub_solaryear', 'custrecord_clu_il_vtd_subsidiary', subsidiaryId);
							SubsSYRecord.setCurrentLineItemValue('recmachcustrecord_clu_il_vtd_par_sub_solaryear', 'custrecord_clu_il_vtd_vatconf_isquarter', 'F');

							SubsSYRecord.commitLineItem('recmachcustrecord_clu_il_vtd_par_sub_solaryear');
						}
					}

					nlapiSubmitRecord(SubsSYRecord);
				} else {
					nlapiLogExecution('ERROR', 'afterSubmit', 'subsidiaryInformationGrpById not found on beforeLoadData obj, JSON.stringify(beforeLoadData): ' + JSON.stringify(beforeLoadData));
				}
			}
		};

		function _createSolarYearTaxPeriods(subsidiaryInformationGrpById, idSubsSYRecord) {
			if (idSubsSYRecord) {

				if (subsidiaryInformationGrpById) {
					var SubsSYRecord = nlapiLoadRecord('customrecord_clu_il_subsid_solaryear', idSubsSYRecord);
					var SolarYear = SubsSYRecord.getFieldValue('custrecord_clu_il_vat_solaryear');
					var subsidiaryId = SubsSYRecord.getFieldValue('custrecord_clu_il_vat_subsidiary');
					var vatIsQuarterly = SubsSYRecord.getFieldValue('custrecord_clu_il_solaryear_istrimestral') == 'T';
					var fiscalCalendar = subsidiaryInformationGrpById[subsidiaryId][0].taxfiscalcalendar;

					var SolarYear_Sdate = '1/1/' + SolarYear;
					var SolarYear_Edate = '31/12/' + SolarYear;

					var filters = [new nlobjSearchFilter('isinactive', null, 'is', 'F'), new nlobjSearchFilter('startdate', null, 'within', [SolarYear_Sdate, SolarYear_Edate])]
					var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');
					var useMultipleCalendars = (nlapiGetContext().getSetting('FEATURE', 'multiplecalendars') == 'T');

					if (useMultipleCalendars) {
						filters.push(new nlobjSearchFilter('fiscalcalendar', null, 'is', fiscalCalendar))
					}

					if (vatIsQuarterly) {
						filters.push(new nlobjSearchFilter('isquarter', null, 'is', 'T'));
					}
					else {
						filters.push(new nlobjSearchFilter('isquarter', null, 'is', 'F'));
					}

					var taxPeriods = _getTaxPeriods(filters);

					nlapiLogExecution('ERROR', 'afterSubmit', 'taxPeriods: ' + JSON.stringify(taxPeriods));

					for (var i = 0; i < taxPeriods.length; i++) {
						SubsSYRecord.selectNewLineItem('recmachcustrecord_clu_il_par_sub_solaryear');
						SubsSYRecord.setCurrentLineItemValue('recmachcustrecord_clu_il_par_sub_solaryear', 'custrecord_clu_il_taxperiod', taxPeriods[i].id);
						SubsSYRecord.setCurrentLineItemValue('recmachcustrecord_clu_il_par_sub_solaryear', 'custrecord_clu_il_solarperiod_startdate', taxPeriods[i].startdate);
						SubsSYRecord.setCurrentLineItemValue('recmachcustrecord_clu_il_par_sub_solaryear', 'custrecord_clu_il_solarperiod_enddate', taxPeriods[i].enddate);
						SubsSYRecord.setCurrentLineItemValue('recmachcustrecord_clu_il_par_sub_solaryear', 'custrecord_clu_il_solarperiod_isquarter', taxPeriods[i].isquarter);
						SubsSYRecord.setCurrentLineItemValue('recmachcustrecord_clu_il_par_sub_solaryear', 'custrecord_clu_il_taxperiodname', taxPeriods[i].periodname);

						SubsSYRecord.commitLineItem('recmachcustrecord_clu_il_par_sub_solaryear');
					}
					nlapiSubmitRecord(SubsSYRecord);
				} else {
					nlapiLogExecution('ERROR', 'afterSubmit', 'subsidiaryInformationGrpById not found on beforeLoadData obj, JSON.stringify(beforeLoadData): ' + JSON.stringify(beforeLoadData));
				}
			}
		};

		function _getTaxPeriods(filters) {

			var Columns = [
				new nlobjSearchColumn('startdate'),
				new nlobjSearchColumn('enddate'),
				new nlobjSearchColumn('isquarter'),
				new nlobjSearchColumn('periodname'),
				new nlobjSearchColumn('parent')
			];

			filters.push(new nlobjSearchFilter('isyear', null, 'is', 'F'));
			filters.push(new nlobjSearchFilter('isadjust', null, 'is', 'F'));

			var TaxPeriods = nlapiSearchRecord('taxperiod', null, filters, Columns);

			var MappedTaxPeriods = [];
			if (TaxPeriods) {
				for (var i = 0; i < TaxPeriods.length; i++) {
					MappedTaxPeriods.push({
						id: TaxPeriods[i].getId(),
						recordType: TaxPeriods[i].getRecordType(),
						startdate: TaxPeriods[i].getValue('startdate'),
						enddate: TaxPeriods[i].getValue('enddate'),
						isquarter: TaxPeriods[i].getValue('isquarter'),
						periodname: TaxPeriods[i].getValue('periodname'),
						parent: TaxPeriods[i].getValue('parent'),
						parent_text: TaxPeriods[i].getValue('parent')
					});
				}
			}

			MappedTaxPeriods = _.sortBy(MappedTaxPeriods, function (MappedTaxPeriod) {
				return parseInt(MappedTaxPeriod.id,10);
			});

			return MappedTaxPeriods;
		};

		function _getILSubsidiaries() {

			nlapiLogExecution('AUDIT', '_getILSubsidiaries', 'going to load search which id is customsearch_clu_il_get_ial_base_config');

			var ialBaseConfig = search.getResults({
				'ssid': 'customsearch_clu_il_get_ial_base_config',
				'filters': [new nlobjSearchFilter('custrecord_clu_fw6_1', null, 'is', '')]
			});

			nlapiLogExecution('DEBUG', '_getILSubsidiaries', 'ialBaseConfig: ' + JSON.stringify(ialBaseConfig));

			var IALSubsidiaries = [];
			var subsidiaryInformationSrc;

			var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');

			if (isOW) {
				if (ialBaseConfig.length > 0) {
					for (var i = 0; i < ialBaseConfig.length; i++) {
						var fieldsObj = JSON.parse(ialBaseConfig[i].custrecord_clu_fw9);

						if (fieldsObj) {
							var SubsidiaryId = fieldsObj.SubsidiaryId.value;
							if (SubsidiaryId) {
								IALSubsidiaries.push(SubsidiaryId);
							}
						}
					}
				}
			}

			nlapiLogExecution('DEBUG', '_getILSubsidiaries', 'IALSubsidiaries: ' + JSON.stringify(IALSubsidiaries));

			return IALSubsidiaries;

		};

		function _getILSubsidiariesConfigVatRelatedFields() {

			nlapiLogExecution('AUDIT', '_getILSubsidiariesConfig', 'going to load search which id is customsearch_clu_il_get_ial_base_config');

			var ialBaseConfig = search.getResults({
				'ssid': 'customsearch_clu_il_get_ial_base_config',
				'filters': [new nlobjSearchFilter('custrecord_clu_fw6_1', null, 'is', '')]
			});

			var ialSubsConfig = search.getResults({
				'ssid': 'customsearch_clu_il_get_ial_base_config',
				'filters': [new nlobjSearchFilter('custrecord_clu_fw6_1', null, 'is', 'CLU_IL_BASE')]
			});

			nlapiLogExecution('DEBUG', '_getILSubsidiariesConfig', 'ialBaseConfig: ' + JSON.stringify(ialBaseConfig));

			var IALSubsidiariesDataMap = {};

			var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');

			if (isOW) {
				if (ialBaseConfig.length > 0) {
					for (var i = 0; i < ialBaseConfig.length; i++) {
						var fieldsObj = JSON.parse(ialBaseConfig[i].custrecord_clu_fw9);

						if (fieldsObj) {
							var SubsidiaryId = fieldsObj.SubsidiaryId.value;
							if (SubsidiaryId) {
								IALSubsidiariesDataMap[SubsidiaryId] = {};
							}
							if(typeof fieldsObj.VatStm_Monthly != "undefined"){
								IALSubsidiariesDataMap[SubsidiaryId].IsMonthly = fieldsObj.VatStm_Monthly.value;
							}
						}
					}
				}
			}
			else {
				if (ialSubsConfig.length > 0) {
					for (var i = 0; i < ialSubsConfig.length; i++) {
						var fieldsObj = JSON.parse(ialSubsConfig[i].custrecord_clu_fw9);

						if (fieldsObj) {
							var SubsidiaryId = 1;
							if (SubsidiaryId) {
								IALSubsidiariesDataMap[SubsidiaryId] = {};
							}
							if(typeof fieldsObj.VatStm_Monthly != "undefined"){
								IALSubsidiariesDataMap[SubsidiaryId].IsMonthly = fieldsObj.VatStm_Monthly.value;
							}
						}
					}
				}
			}

			nlapiLogExecution('DEBUG', '_getILSubsidiariesConfig', 'IALSubsidiaries: ' + JSON.stringify(IALSubsidiariesDataMap));

			return IALSubsidiariesDataMap;

		};

		return {
			beforeLoad: _beforeLoad,
			beforeSubmit: _beforeSubmit,
			afterSubmit: _afterSubmit
		}
	}
);


var checkIfRecordAlreadyExist = function (rec, subsidiaryId, fiscalYear) {
	var lineCount = rec.getLineItemCount("recmachcustrecord_clu_il_parent_general_ledger");
	var exist = false;
	for (var i = 1; i <= lineCount; i++) {
		var subsId = rec.getLineItemValue("recmachcustrecord_clu_il_parent_general_ledger", 'custrecord_clu_il_gl_subsidiary', i);
		var fy = rec.getLineItemValue("recmachcustrecord_clu_il_parent_general_ledger", 'custrecord_clu_il_gl_fiscal_year_id', i);
		if (subsId == subsidiaryId && fy == fiscalYear) {
			exist = true;
			break;
		}
	}
	return exist;
};

beforeLoad = function (type, form) {
	return require('ManageGeneralLedgerRecord').beforeLoad(type, form, request);
};

beforeSubmit = function (type) {
	return require('ManageGeneralLedgerRecord').beforeSubmit(type);
};

afterSubmit = function (type) {
	return require('ManageGeneralLedgerRecord').afterSubmit(type);
};