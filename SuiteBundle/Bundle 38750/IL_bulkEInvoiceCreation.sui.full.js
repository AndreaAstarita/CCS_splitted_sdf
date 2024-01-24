// -------------------------------------------------------------------------------
// source files tracked by: COMMIT="b695ad26a1f4abe677dab30754f1d06a53a42d04", TAG="b695ad26a1f4abe677dab30754f1d06a53a42d04"
//    C:\Workspace\ExtLibraries\almond\0.3.1\almond.min.js
//    C:\Workspace\ExtLibraries\underscore\1.8.3\underscore.min.js
//    C:\Workspace\CLU_Libs\Logger\v1\SL_Log.js
//    \js\raw\ItalianAccountingLocalization\func\IL_Func_Licensing_Libs.js
//    \js\raw\ItalianAccountingLocalization\func\IL_Func_licencing.js
//    C:\Workspace\CLU_Libs\CLUCORE\SRV Libs\SL_xml2json.js
//    C:\Workspace\CLU_Libs\Lele\SuiteScript\1.0\CLU_Query.js
//    \units\EInvoice\modules\IL_Sequence_Number.js
//    C:\Workspace\CLU_Libs\Searches\v3\CLU_Searches_v3.js
//    C:\Workspace\CLU_Libs\SublistUtil\v1\CLU_SublistUtil.js
//    C:\Workspace\CLU_Libs\TemplateProvider\v2\CLU_TemplateProvider_v2.js
//    \units\EInvoice\suitelets\IL_Get_EDocumentsValues.js
//    \units\EInvoice\modules\IL_EInvoice.Model.js
//    \units\EInvoice\modules\IL_GenerateSuiteletFormFilters.js
//    \units\EInvoice\templates\IL_EInvoiceTransactionsList.js
//    \units\EInvoice\suitelets\IL_Get_EDocumentsValues2022.js
//    \units\EInvoice\modules\IL_EInvoice2022.Model.js
//    \units\EInvoice\suitelets\IL_bulkEInvoiceCreation.sui.full.js
// -------------------------------------------------------------------------------

var isClient = (typeof nlapiLoadFile == 'undefined');
if (typeof require == 'undefined' || typeof define == 'undefined'){
    if (!isClient){
        var requirejs,require,define;!function(e){function n(e,n){return y.call(e,n)}function r(e,n){var r,i,t,o,u,f,l,c,s,p,a,d=n&&n.split("/"),g=h.map,m=g&&g["*"]||{};if(e&&"."===e.charAt(0))if(n){for(e=e.split("/"),u=e.length-1,h.nodeIdCompat&&v.test(e[u])&&(e[u]=e[u].replace(v,"")),e=d.slice(0,d.length-1).concat(e),s=0;s<e.length;s+=1)if(a=e[s],"."===a)e.splice(s,1),s-=1;else if(".."===a){if(1===s&&(".."===e[2]||".."===e[0]))break;s>0&&(e.splice(s-1,2),s-=2)}e=e.join("/")}else 0===e.indexOf("./")&&(e=e.substring(2));if((d||m)&&g){for(r=e.split("/"),s=r.length;s>0;s-=1){if(i=r.slice(0,s).join("/"),d)for(p=d.length;p>0;p-=1)if(t=g[d.slice(0,p).join("/")],t&&(t=t[i])){o=t,f=s;break}if(o)break;!l&&m&&m[i]&&(l=m[i],c=s)}!o&&l&&(o=l,f=c),o&&(r.splice(0,f,o),e=r.join("/"))}return e}function i(n,r){return function(){var i=j.call(arguments,0);return"string"!=typeof i[0]&&1===i.length&&i.push(null),s.apply(e,i.concat([n,r]))}}function t(e){return function(n){return r(n,e)}}function o(e){return function(n){d[e]=n}}function u(r){if(n(g,r)){var i=g[r];delete g[r],m[r]=!0,c.apply(e,i)}if(!n(d,r)&&!n(m,r))throw new Error("No "+r);return d[r]}function f(e){var n,r=e?e.indexOf("!"):-1;return r>-1&&(n=e.substring(0,r),e=e.substring(r+1,e.length)),[n,e]}function l(e){return function(){return h&&h.config&&h.config[e]||{}}}var c,s,p,a,d={},g={},h={},m={},y=Object.prototype.hasOwnProperty,j=[].slice,v=/\.js$/;p=function(e,n){var i,o=f(e),l=o[0];return e=o[1],l&&(l=r(l,n),i=u(l)),l?e=i&&i.normalize?i.normalize(e,t(n)):r(e,n):(e=r(e,n),o=f(e),l=o[0],e=o[1],l&&(i=u(l))),{f:l?l+"!"+e:e,n:e,pr:l,p:i}},a={require:function(e){return i(e)},exports:function(e){var n=d[e];return"undefined"!=typeof n?n:d[e]={}},module:function(e){return{id:e,uri:"",exports:d[e],config:l(e)}}},c=function(r,t,f,l){var c,s,h,y,j,v,x=[],b=typeof f;if(l=l||r,"undefined"===b||"function"===b){for(t=!t.length&&f.length?["require","exports","module"]:t,j=0;j<t.length;j+=1)if(y=p(t[j],l),s=y.f,"require"===s)x[j]=a.require(r);else if("exports"===s)x[j]=a.exports(r),v=!0;else if("module"===s)c=x[j]=a.module(r);else if(n(d,s)||n(g,s)||n(m,s))x[j]=u(s);else{if(!y.p)throw new Error(r+" missing "+s);y.p.load(y.n,i(l,!0),o(s),{}),x[j]=d[s]}h=f?f.apply(d[r],x):void 0,r&&(c&&c.exports!==e&&c.exports!==d[r]?d[r]=c.exports:h===e&&v||(d[r]=h))}else r&&(d[r]=f)},requirejs=require=s=function(n,r,i,t,o){if("string"==typeof n)return a[n]?a[n](r):u(p(n,r).f);if(!n.splice){if(h=n,h.deps&&s(h.deps,h.callback),!r)return;r.splice?(n=r,r=i,i=null):n=e}return r=r||function(){},"function"==typeof i&&(i=t,t=o),t?c(e,n,r,i):setTimeout(function(){c(e,n,r,i)},4),s},s.config=function(e){return s(e)},requirejs._defined=d,define=function(e,r,i){if("string"!=typeof e)throw new Error("See almond README: incorrect module build, no module name");r.splice||(i=r,r=[]),n(d,e)||n(g,e)||(g[e]=[e,r,i])},define.amd={jQuery:!0}}();
    }
}

//     Underscore.js 1.8.3
//     http://underscorejs.org
//     (c) 2009-2015 Jeremy Ashkenas, DocumentCloud and Investigative Reporters & Editors
//     Underscore may be freely distributed under the MIT license.
;(function(){function n(n){function t(t,r,e,u,i,o){for(;i>=0&&o>i;i+=n){var a=u?u[i]:i;e=r(e,t[a],a,t)}return e}return function(r,e,u,i){e=b(e,i,4);var o=!k(r)&&m.keys(r),a=(o||r).length,c=n>0?0:a-1;return arguments.length<3&&(u=r[o?o[c]:c],c+=n),t(r,e,u,o,c,a)}}function t(n){return function(t,r,e){r=x(r,e);for(var u=O(t),i=n>0?0:u-1;i>=0&&u>i;i+=n)if(r(t[i],i,t))return i;return-1}}function r(n,t,r){return function(e,u,i){var o=0,a=O(e);if("number"==typeof i)n>0?o=i>=0?i:Math.max(i+a,o):a=i>=0?Math.min(i+1,a):i+a+1;else if(r&&i&&a)return i=r(e,u),e[i]===u?i:-1;if(u!==u)return i=t(l.call(e,o,a),m.isNaN),i>=0?i+o:-1;for(i=n>0?o:a-1;i>=0&&a>i;i+=n)if(e[i]===u)return i;return-1}}function e(n,t){var r=I.length,e=n.constructor,u=m.isFunction(e)&&e.prototype||a,i="constructor";for(m.has(n,i)&&!m.contains(t,i)&&t.push(i);r--;)i=I[r],i in n&&n[i]!==u[i]&&!m.contains(t,i)&&t.push(i)}var u=this,i=u._,o=Array.prototype,a=Object.prototype,c=Function.prototype,f=o.push,l=o.slice,s=a.toString,p=a.hasOwnProperty,h=Array.isArray,v=Object.keys,g=c.bind,y=Object.create,d=function(){},m=function(n){return n instanceof m?n:this instanceof m?void(this._wrapped=n):new m(n)};"undefined"!=typeof exports?("undefined"!=typeof module&&module.exports&&(exports=module.exports=m),exports._=m):u._=m,m.VERSION="1.8.3";var b=function(n,t,r){if(t===void 0)return n;switch(null==r?3:r){case 1:return function(r){return n.call(t,r)};case 2:return function(r,e){return n.call(t,r,e)};case 3:return function(r,e,u){return n.call(t,r,e,u)};case 4:return function(r,e,u,i){return n.call(t,r,e,u,i)}}return function(){return n.apply(t,arguments)}},x=function(n,t,r){return null==n?m.identity:m.isFunction(n)?b(n,t,r):m.isObject(n)?m.matcher(n):m.property(n)};m.iteratee=function(n,t){return x(n,t,1/0)};var _=function(n,t){return function(r){var e=arguments.length;if(2>e||null==r)return r;for(var u=1;e>u;u++)for(var i=arguments[u],o=n(i),a=o.length,c=0;a>c;c++){var f=o[c];t&&r[f]!==void 0||(r[f]=i[f])}return r}},j=function(n){if(!m.isObject(n))return{};if(y)return y(n);d.prototype=n;var t=new d;return d.prototype=null,t},w=function(n){return function(t){return null==t?void 0:t[n]}},A=Math.pow(2,53)-1,O=w("length"),k=function(n){var t=O(n);return"number"==typeof t&&t>=0&&A>=t};m.each=m.forEach=function(n,t,r){t=b(t,r);var e,u;if(k(n))for(e=0,u=n.length;u>e;e++)t(n[e],e,n);else{var i=m.keys(n);for(e=0,u=i.length;u>e;e++)t(n[i[e]],i[e],n)}return n},m.map=m.collect=function(n,t,r){t=x(t,r);for(var e=!k(n)&&m.keys(n),u=(e||n).length,i=Array(u),o=0;u>o;o++){var a=e?e[o]:o;i[o]=t(n[a],a,n)}return i},m.reduce=m.foldl=m.inject=n(1),m.reduceRight=m.foldr=n(-1),m.find=m.detect=function(n,t,r){var e;return e=k(n)?m.findIndex(n,t,r):m.findKey(n,t,r),e!==void 0&&e!==-1?n[e]:void 0},m.filter=m.select=function(n,t,r){var e=[];return t=x(t,r),m.each(n,function(n,r,u){t(n,r,u)&&e.push(n)}),e},m.reject=function(n,t,r){return m.filter(n,m.negate(x(t)),r)},m.every=m.all=function(n,t,r){t=x(t,r);for(var e=!k(n)&&m.keys(n),u=(e||n).length,i=0;u>i;i++){var o=e?e[i]:i;if(!t(n[o],o,n))return!1}return!0},m.some=m.any=function(n,t,r){t=x(t,r);for(var e=!k(n)&&m.keys(n),u=(e||n).length,i=0;u>i;i++){var o=e?e[i]:i;if(t(n[o],o,n))return!0}return!1},m.contains=m.includes=m.include=function(n,t,r,e){return k(n)||(n=m.values(n)),("number"!=typeof r||e)&&(r=0),m.indexOf(n,t,r)>=0},m.invoke=function(n,t){var r=l.call(arguments,2),e=m.isFunction(t);return m.map(n,function(n){var u=e?t:n[t];return null==u?u:u.apply(n,r)})},m.pluck=function(n,t){return m.map(n,m.property(t))},m.where=function(n,t){return m.filter(n,m.matcher(t))},m.findWhere=function(n,t){return m.find(n,m.matcher(t))},m.max=function(n,t,r){var e,u,i=-1/0,o=-1/0;if(null==t&&null!=n){n=k(n)?n:m.values(n);for(var a=0,c=n.length;c>a;a++)e=n[a],e>i&&(i=e)}else t=x(t,r),m.each(n,function(n,r,e){u=t(n,r,e),(u>o||u===-1/0&&i===-1/0)&&(i=n,o=u)});return i},m.min=function(n,t,r){var e,u,i=1/0,o=1/0;if(null==t&&null!=n){n=k(n)?n:m.values(n);for(var a=0,c=n.length;c>a;a++)e=n[a],i>e&&(i=e)}else t=x(t,r),m.each(n,function(n,r,e){u=t(n,r,e),(o>u||1/0===u&&1/0===i)&&(i=n,o=u)});return i},m.shuffle=function(n){for(var t,r=k(n)?n:m.values(n),e=r.length,u=Array(e),i=0;e>i;i++)t=m.random(0,i),t!==i&&(u[i]=u[t]),u[t]=r[i];return u},m.sample=function(n,t,r){return null==t||r?(k(n)||(n=m.values(n)),n[m.random(n.length-1)]):m.shuffle(n).slice(0,Math.max(0,t))},m.sortBy=function(n,t,r){return t=x(t,r),m.pluck(m.map(n,function(n,r,e){return{value:n,index:r,criteria:t(n,r,e)}}).sort(function(n,t){var r=n.criteria,e=t.criteria;if(r!==e){if(r>e||r===void 0)return 1;if(e>r||e===void 0)return-1}return n.index-t.index}),"value")};var F=function(n){return function(t,r,e){var u={};return r=x(r,e),m.each(t,function(e,i){var o=r(e,i,t);n(u,e,o)}),u}};m.groupBy=F(function(n,t,r){m.has(n,r)?n[r].push(t):n[r]=[t]}),m.indexBy=F(function(n,t,r){n[r]=t}),m.countBy=F(function(n,t,r){m.has(n,r)?n[r]++:n[r]=1}),m.toArray=function(n){return n?m.isArray(n)?l.call(n):k(n)?m.map(n,m.identity):m.values(n):[]},m.size=function(n){return null==n?0:k(n)?n.length:m.keys(n).length},m.partition=function(n,t,r){t=x(t,r);var e=[],u=[];return m.each(n,function(n,r,i){(t(n,r,i)?e:u).push(n)}),[e,u]},m.first=m.head=m.take=function(n,t,r){return null==n?void 0:null==t||r?n[0]:m.initial(n,n.length-t)},m.initial=function(n,t,r){return l.call(n,0,Math.max(0,n.length-(null==t||r?1:t)))},m.last=function(n,t,r){return null==n?void 0:null==t||r?n[n.length-1]:m.rest(n,Math.max(0,n.length-t))},m.rest=m.tail=m.drop=function(n,t,r){return l.call(n,null==t||r?1:t)},m.compact=function(n){return m.filter(n,m.identity)};var S=function(n,t,r,e){for(var u=[],i=0,o=e||0,a=O(n);a>o;o++){var c=n[o];if(k(c)&&(m.isArray(c)||m.isArguments(c))){t||(c=S(c,t,r));var f=0,l=c.length;for(u.length+=l;l>f;)u[i++]=c[f++]}else r||(u[i++]=c)}return u};m.flatten=function(n,t){return S(n,t,!1)},m.without=function(n){return m.difference(n,l.call(arguments,1))},m.uniq=m.unique=function(n,t,r,e){m.isBoolean(t)||(e=r,r=t,t=!1),null!=r&&(r=x(r,e));for(var u=[],i=[],o=0,a=O(n);a>o;o++){var c=n[o],f=r?r(c,o,n):c;t?(o&&i===f||u.push(c),i=f):r?m.contains(i,f)||(i.push(f),u.push(c)):m.contains(u,c)||u.push(c)}return u},m.union=function(){return m.uniq(S(arguments,!0,!0))},m.intersection=function(n){for(var t=[],r=arguments.length,e=0,u=O(n);u>e;e++){var i=n[e];if(!m.contains(t,i)){for(var o=1;r>o&&m.contains(arguments[o],i);o++);o===r&&t.push(i)}}return t},m.difference=function(n){var t=S(arguments,!0,!0,1);return m.filter(n,function(n){return!m.contains(t,n)})},m.zip=function(){return m.unzip(arguments)},m.unzip=function(n){for(var t=n&&m.max(n,O).length||0,r=Array(t),e=0;t>e;e++)r[e]=m.pluck(n,e);return r},m.object=function(n,t){for(var r={},e=0,u=O(n);u>e;e++)t?r[n[e]]=t[e]:r[n[e][0]]=n[e][1];return r},m.findIndex=t(1),m.findLastIndex=t(-1),m.sortedIndex=function(n,t,r,e){r=x(r,e,1);for(var u=r(t),i=0,o=O(n);o>i;){var a=Math.floor((i+o)/2);r(n[a])<u?i=a+1:o=a}return i},m.indexOf=r(1,m.findIndex,m.sortedIndex),m.lastIndexOf=r(-1,m.findLastIndex),m.range=function(n,t,r){null==t&&(t=n||0,n=0),r=r||1;for(var e=Math.max(Math.ceil((t-n)/r),0),u=Array(e),i=0;e>i;i++,n+=r)u[i]=n;return u};var E=function(n,t,r,e,u){if(!(e instanceof t))return n.apply(r,u);var i=j(n.prototype),o=n.apply(i,u);return m.isObject(o)?o:i};m.bind=function(n,t){if(g&&n.bind===g)return g.apply(n,l.call(arguments,1));if(!m.isFunction(n))throw new TypeError("Bind must be called on a function");var r=l.call(arguments,2),e=function(){return E(n,e,t,this,r.concat(l.call(arguments)))};return e},m.partial=function(n){var t=l.call(arguments,1),r=function(){for(var e=0,u=t.length,i=Array(u),o=0;u>o;o++)i[o]=t[o]===m?arguments[e++]:t[o];for(;e<arguments.length;)i.push(arguments[e++]);return E(n,r,this,this,i)};return r},m.bindAll=function(n){var t,r,e=arguments.length;if(1>=e)throw new Error("bindAll must be passed function names");for(t=1;e>t;t++)r=arguments[t],n[r]=m.bind(n[r],n);return n},m.memoize=function(n,t){var r=function(e){var u=r.cache,i=""+(t?t.apply(this,arguments):e);return m.has(u,i)||(u[i]=n.apply(this,arguments)),u[i]};return r.cache={},r},m.delay=function(n,t){var r=l.call(arguments,2);return setTimeout(function(){return n.apply(null,r)},t)},m.defer=m.partial(m.delay,m,1),m.throttle=function(n,t,r){var e,u,i,o=null,a=0;r||(r={});var c=function(){a=r.leading===!1?0:m.now(),o=null,i=n.apply(e,u),o||(e=u=null)};return function(){var f=m.now();a||r.leading!==!1||(a=f);var l=t-(f-a);return e=this,u=arguments,0>=l||l>t?(o&&(clearTimeout(o),o=null),a=f,i=n.apply(e,u),o||(e=u=null)):o||r.trailing===!1||(o=setTimeout(c,l)),i}},m.debounce=function(n,t,r){var e,u,i,o,a,c=function(){var f=m.now()-o;t>f&&f>=0?e=setTimeout(c,t-f):(e=null,r||(a=n.apply(i,u),e||(i=u=null)))};return function(){i=this,u=arguments,o=m.now();var f=r&&!e;return e||(e=setTimeout(c,t)),f&&(a=n.apply(i,u),i=u=null),a}},m.wrap=function(n,t){return m.partial(t,n)},m.negate=function(n){return function(){return!n.apply(this,arguments)}},m.compose=function(){var n=arguments,t=n.length-1;return function(){for(var r=t,e=n[t].apply(this,arguments);r--;)e=n[r].call(this,e);return e}},m.after=function(n,t){return function(){return--n<1?t.apply(this,arguments):void 0}},m.before=function(n,t){var r;return function(){return--n>0&&(r=t.apply(this,arguments)),1>=n&&(t=null),r}},m.once=m.partial(m.before,2);var M=!{toString:null}.propertyIsEnumerable("toString"),I=["valueOf","isPrototypeOf","toString","propertyIsEnumerable","hasOwnProperty","toLocaleString"];m.keys=function(n){if(!m.isObject(n))return[];if(v)return v(n);var t=[];for(var r in n)m.has(n,r)&&t.push(r);return M&&e(n,t),t},m.allKeys=function(n){if(!m.isObject(n))return[];var t=[];for(var r in n)t.push(r);return M&&e(n,t),t},m.values=function(n){for(var t=m.keys(n),r=t.length,e=Array(r),u=0;r>u;u++)e[u]=n[t[u]];return e},m.mapObject=function(n,t,r){t=x(t,r);for(var e,u=m.keys(n),i=u.length,o={},a=0;i>a;a++)e=u[a],o[e]=t(n[e],e,n);return o},m.pairs=function(n){for(var t=m.keys(n),r=t.length,e=Array(r),u=0;r>u;u++)e[u]=[t[u],n[t[u]]];return e},m.invert=function(n){for(var t={},r=m.keys(n),e=0,u=r.length;u>e;e++)t[n[r[e]]]=r[e];return t},m.functions=m.methods=function(n){var t=[];for(var r in n)m.isFunction(n[r])&&t.push(r);return t.sort()},m.extend=_(m.allKeys),m.extendOwn=m.assign=_(m.keys),m.findKey=function(n,t,r){t=x(t,r);for(var e,u=m.keys(n),i=0,o=u.length;o>i;i++)if(e=u[i],t(n[e],e,n))return e},m.pick=function(n,t,r){var e,u,i={},o=n;if(null==o)return i;m.isFunction(t)?(u=m.allKeys(o),e=b(t,r)):(u=S(arguments,!1,!1,1),e=function(n,t,r){return t in r},o=Object(o));for(var a=0,c=u.length;c>a;a++){var f=u[a],l=o[f];e(l,f,o)&&(i[f]=l)}return i},m.omit=function(n,t,r){if(m.isFunction(t))t=m.negate(t);else{var e=m.map(S(arguments,!1,!1,1),String);t=function(n,t){return!m.contains(e,t)}}return m.pick(n,t,r)},m.defaults=_(m.allKeys,!0),m.create=function(n,t){var r=j(n);return t&&m.extendOwn(r,t),r},m.clone=function(n){return m.isObject(n)?m.isArray(n)?n.slice():m.extend({},n):n},m.tap=function(n,t){return t(n),n},m.isMatch=function(n,t){var r=m.keys(t),e=r.length;if(null==n)return!e;for(var u=Object(n),i=0;e>i;i++){var o=r[i];if(t[o]!==u[o]||!(o in u))return!1}return!0};var N=function(n,t,r,e){if(n===t)return 0!==n||1/n===1/t;if(null==n||null==t)return n===t;n instanceof m&&(n=n._wrapped),t instanceof m&&(t=t._wrapped);var u=s.call(n);if(u!==s.call(t))return!1;switch(u){case"[object RegExp]":case"[object String]":return""+n==""+t;case"[object Number]":return+n!==+n?+t!==+t:0===+n?1/+n===1/t:+n===+t;case"[object Date]":case"[object Boolean]":return+n===+t}var i="[object Array]"===u;if(!i){if("object"!=typeof n||"object"!=typeof t)return!1;var o=n.constructor,a=t.constructor;if(o!==a&&!(m.isFunction(o)&&o instanceof o&&m.isFunction(a)&&a instanceof a)&&"constructor"in n&&"constructor"in t)return!1}r=r||[],e=e||[];for(var c=r.length;c--;)if(r[c]===n)return e[c]===t;if(r.push(n),e.push(t),i){if(c=n.length,c!==t.length)return!1;for(;c--;)if(!N(n[c],t[c],r,e))return!1}else{var f,l=m.keys(n);if(c=l.length,m.keys(t).length!==c)return!1;for(;c--;)if(f=l[c],!m.has(t,f)||!N(n[f],t[f],r,e))return!1}return r.pop(),e.pop(),!0};m.isEqual=function(n,t){return N(n,t)},m.isEmpty=function(n){return null==n?!0:k(n)&&(m.isArray(n)||m.isString(n)||m.isArguments(n))?0===n.length:0===m.keys(n).length},m.isElement=function(n){return!(!n||1!==n.nodeType)},m.isArray=h||function(n){return"[object Array]"===s.call(n)},m.isObject=function(n){var t=typeof n;return"function"===t||"object"===t&&!!n},m.each(["Arguments","Function","String","Number","Date","RegExp","Error"],function(n){m["is"+n]=function(t){return s.call(t)==="[object "+n+"]"}}),m.isArguments(arguments)||(m.isArguments=function(n){return m.has(n,"callee")}),"function"!=typeof/./&&"object"!=typeof Int8Array&&(m.isFunction=function(n){return"function"==typeof n||!1}),m.isFinite=function(n){return isFinite(n)&&!isNaN(parseFloat(n))},m.isNaN=function(n){return m.isNumber(n)&&n!==+n},m.isBoolean=function(n){return n===!0||n===!1||"[object Boolean]"===s.call(n)},m.isNull=function(n){return null===n},m.isUndefined=function(n){return n===void 0},m.has=function(n,t){return null!=n&&p.call(n,t)},m.noConflict=function(){return u._=i,this},m.identity=function(n){return n},m.constant=function(n){return function(){return n}},m.noop=function(){},m.property=w,m.propertyOf=function(n){return null==n?function(){}:function(t){return n[t]}},m.matcher=m.matches=function(n){return n=m.extendOwn({},n),function(t){return m.isMatch(t,n)}},m.times=function(n,t,r){var e=Array(Math.max(0,n));t=b(t,r,1);for(var u=0;n>u;u++)e[u]=t(u);return e},m.random=function(n,t){return null==t&&(t=n,n=0),n+Math.floor(Math.random()*(t-n+1))},m.now=Date.now||function(){return(new Date).getTime()};var B={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#x27;","`":"&#x60;"},T=m.invert(B),R=function(n){var t=function(t){return n[t]},r="(?:"+m.keys(n).join("|")+")",e=RegExp(r),u=RegExp(r,"g");return function(n){return n=null==n?"":""+n,e.test(n)?n.replace(u,t):n}};m.escape=R(B),m.unescape=R(T),m.result=function(n,t,r){var e=null==n?void 0:n[t];return e===void 0&&(e=r),m.isFunction(e)?e.call(n):e};var q=0;m.uniqueId=function(n){var t=++q+"";return n?n+t:t},m.templateSettings={evaluate:/<%([\s\S]+?)%>/g,interpolate:/<%=([\s\S]+?)%>/g,escape:/<%-([\s\S]+?)%>/g};var K=/(.)^/,z={"'":"'","\\":"\\","\r":"r","\n":"n","\u2028":"u2028","\u2029":"u2029"},D=/\\|'|\r|\n|\u2028|\u2029/g,L=function(n){return"\\"+z[n]};m.template=function(n,t,r){!t&&r&&(t=r),t=m.defaults({},t,m.templateSettings);var e=RegExp([(t.escape||K).source,(t.interpolate||K).source,(t.evaluate||K).source].join("|")+"|$","g"),u=0,i="__p+='";n.replace(e,function(t,r,e,o,a){return i+=n.slice(u,a).replace(D,L),u=a+t.length,r?i+="'+\n((__t=("+r+"))==null?'':_.escape(__t))+\n'":e?i+="'+\n((__t=("+e+"))==null?'':__t)+\n'":o&&(i+="';\n"+o+"\n__p+='"),t}),i+="';\n",t.variable||(i="with(obj||{}){\n"+i+"}\n"),i="var __t,__p='',__j=Array.prototype.join,"+"print=function(){__p+=__j.call(arguments,'');};\n"+i+"return __p;\n";try{var o=new Function(t.variable||"obj","_",i)}catch(a){throw a.source=i,a}var c=function(n){return o.call(this,n,m)},f=t.variable||"obj";return c.source="function("+f+"){\n"+i+"}",c},m.chain=function(n){var t=m(n);return t._chain=!0,t};var P=function(n,t){return n._chain?m(t).chain():t};m.mixin=function(n){m.each(m.functions(n),function(t){var r=m[t]=n[t];m.prototype[t]=function(){var n=[this._wrapped];return f.apply(n,arguments),P(this,r.apply(m,n))}})},m.mixin(m),m.each(["pop","push","reverse","shift","sort","splice","unshift"],function(n){var t=o[n];m.prototype[n]=function(){var r=this._wrapped;return t.apply(r,arguments),"shift"!==n&&"splice"!==n||0!==r.length||delete r[0],P(this,r)}}),m.each(["concat","join","slice"],function(n){var t=o[n];m.prototype[n]=function(){return P(this,t.apply(this._wrapped,arguments))}}),m.prototype.value=function(){return this._wrapped},m.prototype.valueOf=m.prototype.toJSON=m.prototype.value,m.prototype.toString=function(){return""+this._wrapped},"function"==typeof define&&define.amd&&define("underscore",[],function(){return m})}).call(this);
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

/*
 Copyright 2011-2013 Abdulla Abdurakhmanov
 Original sources are available at https://code.google.com/p/x2js/

 Licensed under the Apache License, Version 2.0 (the "License");
 you may not use this file except in compliance with the License.
 You may obtain a copy of the License at

 http://www.apache.org/licenses/LICENSE-2.0

 Unless required by applicable law or agreed to in writing, software
 distributed under the License is distributed on an "AS IS" BASIS,
 WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 See the License for the specific language governing permissions and
 limitations under the License.
 */

function X2JS(config) {
	'use strict';

	var VERSION = "1.1.5";

	config = config || {};
	initConfigDefaults();
	initRequiredPolyfills();

	function initConfigDefaults() {
		if(config.escapeMode === undefined) {
			config.escapeMode = true;
		}
		config.attributePrefix = config.attributePrefix || "_";
		config.arrayAccessForm = config.arrayAccessForm || "none";
		config.emptyNodeForm = config.emptyNodeForm || "text";
		if(config.enableToStringFunc === undefined) {
			config.enableToStringFunc = true;
		}
		config.arrayAccessFormPaths = config.arrayAccessFormPaths || [];
		if(config.skipEmptyTextNodesForObj === undefined) {
			config.skipEmptyTextNodesForObj = true;
		}
		if(config.stripWhitespaces === undefined) {
			config.stripWhitespaces = true;
		}
		config.datetimeAccessFormPaths = config.datetimeAccessFormPaths || [];
	}

	var DOMNodeTypes = {
		ELEMENT_NODE 	   : 1,
		TEXT_NODE    	   : 3,
		CDATA_SECTION_NODE : 4,
		COMMENT_NODE	   : 8,
		DOCUMENT_NODE 	   : 9
	};

	function initRequiredPolyfills() {
		function pad(number) {
	      var r = String(number);
	      if ( r.length === 1 ) {
	        r = '0' + r;
	      }
	      return r;
	    }
		// Hello IE8-
		if(typeof String.prototype.trim !== 'function') {
			String.prototype.trim = function() {
				return this.replace(/^\s+|^\n+|(\s|\n)+$/g, '');
			}
		}
		if(typeof Date.prototype.toISOString !== 'function') {
			// Implementation from http://stackoverflow.com/questions/2573521/how-do-i-output-an-iso-8601-formatted-string-in-javascript
			Date.prototype.toISOString = function() {
		      return this.getUTCFullYear()
		        + '-' + pad( this.getUTCMonth() + 1 )
		        + '-' + pad( this.getUTCDate() )
		        + 'T' + pad( this.getUTCHours() )
		        + ':' + pad( this.getUTCMinutes() )
		        + ':' + pad( this.getUTCSeconds() )
		        + '.' + String( (this.getUTCMilliseconds()/1000).toFixed(3) ).slice( 2, 5 )
		        + 'Z';
		    };
		}
	}

	function getNodeLocalName( node ) {
		var nodeLocalName = node.localName;
		if(nodeLocalName == null) // Yeah, this is IE!!
			nodeLocalName = node.baseName;
		if(nodeLocalName == null || nodeLocalName=="") // =="" is IE too
			nodeLocalName = node.nodeName;
		return nodeLocalName;
	}

	function getNodePrefix(node) {
		return node.prefix;
	}

	function escapeXmlChars(str) {
		if(typeof(str) == "string")
			return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#x27;').replace(/\//g, '&#x2F;');
		else
			return str;
	}

	function unescapeXmlChars(str) {
		return str.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#x2F;/g, '\/');
	}

	function toArrayAccessForm(obj, childName, path) {
		switch(config.arrayAccessForm) {
		case "property":
			if(!(obj[childName] instanceof Array))
				obj[childName+"_asArray"] = [obj[childName]];
			else
				obj[childName+"_asArray"] = obj[childName];
			break;
		/*case "none":
			break;*/
		}

		if(!(obj[childName] instanceof Array) && config.arrayAccessFormPaths.length > 0) {
			var idx = 0;
			for(; idx < config.arrayAccessFormPaths.length; idx++) {
				var arrayPath = config.arrayAccessFormPaths[idx];
				if( typeof arrayPath === "string" ) {
					if(arrayPath == path)
						break;
				}
				else
				if( arrayPath instanceof RegExp) {
					if(arrayPath.test(path))
						break;
				}
				else
				if( typeof arrayPath === "function") {
					if(arrayPath(obj, childName, path))
						break;
				}
			}
			if(idx!=config.arrayAccessFormPaths.length) {
				obj[childName] = [obj[childName]];
			}
		}
	}

	function fromXmlDateTime(prop) {
		// Implementation based up on http://stackoverflow.com/questions/8178598/xml-datetime-to-javascript-date-object
		// Improved to support full spec and optional parts
		var bits = prop.split(/[-T:+Z]/g);

		var d = new Date(bits[0], bits[1]-1, bits[2]);
		var secondBits = bits[5].split("\.");
		d.setHours(bits[3], bits[4], secondBits[0]);
		if(secondBits.length>1)
			d.setMilliseconds(secondBits[1]);

		// Get supplied time zone offset in minutes
		if(bits[6] && bits[7]) {
			var offsetMinutes = bits[6] * 60 + Number(bits[7]);
			var sign = /\d\d-\d\d:\d\d$/.test(prop)? '-' : '+';

			// Apply the sign
			offsetMinutes = 0 + (sign == '-'? -1 * offsetMinutes : offsetMinutes);

			// Apply offset and local timezone
			d.setMinutes(d.getMinutes() - offsetMinutes - d.getTimezoneOffset())
		}
		else
			if(prop.indexOf("Z", prop.length - 1) !== -1) {
				d = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), d.getHours(), d.getMinutes(), d.getSeconds(), d.getMilliseconds()));
			}

		// d is now a local time equivalent to the supplied time
		return d;
	}

	function checkFromXmlDateTimePaths(value, childName, fullPath) {
		if(config.datetimeAccessFormPaths.length > 0) {
			var path = fullPath.split("\.#")[0];
			var idx = 0;
			for(; idx < config.datetimeAccessFormPaths.length; idx++) {
				var dtPath = config.datetimeAccessFormPaths[idx];
				if( typeof dtPath === "string" ) {
					if(dtPath == path)
						break;
				}
				else
				if( dtPath instanceof RegExp) {
					if(dtPath.test(path))
						break;
				}
				else
				if( typeof dtPath === "function") {
					if(dtPath(obj, childName, path))
						break;
				}
			}
			if(idx!=config.datetimeAccessFormPaths.length) {
				return fromXmlDateTime(value);
			}
			else
				return value;
		}
		else
			return value;
	}

	function parseDOMChildren( node, path ) {
		if(node.nodeType == DOMNodeTypes.DOCUMENT_NODE) {
			var result = new Object;
			var nodeChildren = node.childNodes;
			// Alternative for firstElementChild which is not supported in some environments
			for(var cidx=0; cidx <nodeChildren.length; cidx++) {
				var child = nodeChildren.item(cidx);
				if(child.nodeType == DOMNodeTypes.ELEMENT_NODE) {
					var childName = getNodeLocalName(child);
					result[childName] = parseDOMChildren(child, childName);
				}
			}
			return result;
		}
		else
		if(node.nodeType == DOMNodeTypes.ELEMENT_NODE) {
			var result = new Object;
			result.__cnt=0;

			var nodeChildren = node.childNodes;

			// Children nodes
			for(var cidx=0; cidx <nodeChildren.length; cidx++) {
				var child = nodeChildren.item(cidx); // nodeChildren[cidx];
				var childName = getNodeLocalName(child);

				if(child.nodeType!= DOMNodeTypes.COMMENT_NODE) {
					result.__cnt++;
					if(result[childName] == null) {
						result[childName] = parseDOMChildren(child, path+"."+childName);
						toArrayAccessForm(result, childName, path+"."+childName);
					}
					else {
						if(result[childName] != null) {
							if( !(result[childName] instanceof Array)) {
								result[childName] = [result[childName]];
								toArrayAccessForm(result, childName, path+"."+childName);
							}
						}
						(result[childName])[result[childName].length] = parseDOMChildren(child, path+"."+childName);
					}
				}
			}

			// Attributes
			for(var aidx=0; aidx <node.attributes.length; aidx++) {
				var attr = node.attributes.item(aidx); // [aidx];
				result.__cnt++;
				result[config.attributePrefix+attr.name]=attr.value;
			}

			// Node namespace prefix
			var nodePrefix = getNodePrefix(node);
			if(nodePrefix!=null && nodePrefix!="") {
				result.__cnt++;
				result.__prefix=nodePrefix;
			}

			if(result["#text"]!=null) {
				result.__text = result["#text"];
				if(result.__text instanceof Array) {
					result.__text = result.__text.join("\n");
				}
				if(config.escapeMode)
					result.__text = unescapeXmlChars(result.__text);
				if(config.stripWhitespaces)
					result.__text = result.__text.trim();
				delete result["#text"];
				if(config.arrayAccessForm=="property")
					delete result["#text_asArray"];
				result.__text = checkFromXmlDateTimePaths(result.__text, childName, path+"."+childName);
			}
			if(result["#cdata-section"]!=null) {
				result.__cdata = result["#cdata-section"];
				delete result["#cdata-section"];
				if(config.arrayAccessForm=="property")
					delete result["#cdata-section_asArray"];
			}

			if( result.__cnt == 1 && result.__text!=null  ) {
				result = result.__text;
			}
			else
			if( result.__cnt == 0 && config.emptyNodeForm=="text" ) {
				result = '';
			}
			else
			if ( result.__cnt > 1 && result.__text!=null && config.skipEmptyTextNodesForObj) {
				if( (config.stripWhitespaces && result.__text=="") || (result.__text.trim()=="")) {
					delete result.__text;
				}
			}
			delete result.__cnt;

			if( config.enableToStringFunc && (result.__text!=null || result.__cdata!=null )) {
				result.toString = function() {
					return (this.__text!=null? this.__text:'')+( this.__cdata!=null ? this.__cdata:'');
				};
			}

			return result;
		}
		else
		if(node.nodeType == DOMNodeTypes.TEXT_NODE || node.nodeType == DOMNodeTypes.CDATA_SECTION_NODE) {
			return node.nodeValue;
		}
	}

	function startTag(jsonObj, element, attrList, closed) {
		var resultStr = "<"+ ( (jsonObj!=null && jsonObj.__prefix!=null)? (jsonObj.__prefix+":"):"") + element;
		if(attrList!=null) {
			for(var aidx = 0; aidx < attrList.length; aidx++) {
				var attrName = attrList[aidx];
				var attrVal = jsonObj[attrName];
				if(config.escapeMode)
					attrVal=escapeXmlChars(attrVal);
				resultStr+=" "+attrName.substr(config.attributePrefix.length)+"='"+attrVal+"'";
			}
		}
		if(!closed)
			resultStr+=">";
		else
			resultStr+="/>";
		return resultStr;
	}

	function endTag(jsonObj,elementName) {
		return "</"+ (jsonObj.__prefix!=null? (jsonObj.__prefix+":"):"")+elementName+">";
	}

	function endsWith(str, suffix) {
	    return str.indexOf(suffix, str.length - suffix.length) !== -1;
	}

	function jsonXmlSpecialElem ( jsonObj, jsonObjField ) {
		if((config.arrayAccessForm=="property" && endsWith(jsonObjField.toString(),("_asArray")))
				|| jsonObjField.toString().indexOf(config.attributePrefix)==0
				|| jsonObjField.toString().indexOf("__")==0
				|| (jsonObj[jsonObjField] instanceof Function) )
			return true;
		else
			return false;
	}

	function jsonXmlElemCount ( jsonObj ) {
		var elementsCnt = 0;
		if(jsonObj instanceof Object ) {
			for( var it in jsonObj  ) {
				if(jsonXmlSpecialElem ( jsonObj, it) )
					continue;
				elementsCnt++;
			}
		}
		return elementsCnt;
	}

	function parseJSONAttributes ( jsonObj ) {
		var attrList = [];
		if(jsonObj instanceof Object ) {
			for( var ait in jsonObj  ) {
				if(ait.toString().indexOf("__")== -1 && ait.toString().indexOf(config.attributePrefix)==0) {
					attrList.push(ait);
				}
			}
		}
		return attrList;
	}

	function parseJSONTextAttrs ( jsonTxtObj ) {
		var result ="";

		if(jsonTxtObj.__cdata!=null) {
			result+="<![CDATA["+jsonTxtObj.__cdata+"]]>";
		}

		if(jsonTxtObj.__text!=null) {
			if(config.escapeMode)
				result+=escapeXmlChars(jsonTxtObj.__text);
			else
				result+=jsonTxtObj.__text;
		}
		return result;
	}

	function parseJSONTextObject ( jsonTxtObj ) {
		var result ="";

		if( jsonTxtObj instanceof Object ) {
			result+=parseJSONTextAttrs ( jsonTxtObj );
		}
		else
			if(jsonTxtObj!=null) {
				if(config.escapeMode)
					result+=escapeXmlChars(jsonTxtObj);
				else
					result+=jsonTxtObj;
			}

		return result;
	}

	function parseJSONArray ( jsonArrRoot, jsonArrObj, attrList ) {
		var result = "";
		if(jsonArrRoot.length == 0) {
			result+=startTag(jsonArrRoot, jsonArrObj, attrList, true);
		}
		else {
			for(var arIdx = 0; arIdx < jsonArrRoot.length; arIdx++) {
				result+=startTag(jsonArrRoot[arIdx], jsonArrObj, parseJSONAttributes(jsonArrRoot[arIdx]), false);
				result+=parseJSONObject(jsonArrRoot[arIdx]);
				result+=endTag(jsonArrRoot[arIdx],jsonArrObj);
			}
		}
		return result;
	}

	function parseJSONObject ( jsonObj ) {
		var result = "";

		var elementsCnt = jsonXmlElemCount ( jsonObj );

		if(elementsCnt > 0) {
			for( var it in jsonObj ) {

				if(jsonXmlSpecialElem ( jsonObj, it) )
					continue;

				var subObj = jsonObj[it];

				var attrList = parseJSONAttributes( subObj )

				if(subObj == null || subObj == undefined) {
					result+=startTag(subObj, it, attrList, true);
				}
				else
				if(subObj instanceof Object) {

					if(subObj instanceof Array) {
						result+=parseJSONArray( subObj, it, attrList );
					}
					else if(subObj instanceof Date) {
						result+=startTag(subObj, it, attrList, false);
						result+=subObj.toISOString();
						result+=endTag(subObj,it);
					}
					else {
						var subObjElementsCnt = jsonXmlElemCount ( subObj );
						if(subObjElementsCnt > 0 || subObj.__text!=null || subObj.__cdata!=null) {
							result+=startTag(subObj, it, attrList, false);
							result+=parseJSONObject(subObj);
							result+=endTag(subObj,it);
						}
						else {
							result+=startTag(subObj, it, attrList, true);
						}
					}
				}
				else {
					result+=startTag(subObj, it, attrList, false);
					result+=parseJSONTextObject(subObj);
					result+=endTag(subObj,it);
				}
			}
		}
		result+=parseJSONTextObject(jsonObj);

		return result;
	}

	this.parseXmlString = function(xmlDocStr) {
		var isIEParser = window.ActiveXObject || "ActiveXObject" in window;
		if (xmlDocStr === undefined) {
			return null;
		}
		var xmlDoc;
		if (window.DOMParser) {
			var parser=new window.DOMParser();
			var parsererrorNS = null;
			// IE9+ now is here
			if(!isIEParser) {
				try {
					parsererrorNS = parser.parseFromString("INVALID", "text/xml").childNodes[0].namespaceURI;
				}
				catch(err) {
					parsererrorNS = null;
				}
			}
			try {
				xmlDoc = parser.parseFromString( xmlDocStr, "text/xml" );
				if( parsererrorNS!= null && xmlDoc.getElementsByTagNameNS(parsererrorNS, "parsererror").length > 0) {
					//throw new Error('Error parsing XML: '+xmlDocStr);
					xmlDoc = null;
				}
			}
			catch(err) {
				xmlDoc = null;
			}
		}
		else {
			// IE :(
			if(xmlDocStr.indexOf("<?")==0) {
				xmlDocStr = xmlDocStr.substr( xmlDocStr.indexOf("?>") + 2 );
			}
			xmlDoc=new ActiveXObject("Microsoft.XMLDOM");
			xmlDoc.async="false";
			xmlDoc.loadXML(xmlDocStr);
		}
		return xmlDoc;
	};

	this.asArray = function(prop) {
		if(prop instanceof Array)
			return prop;
		else
			return [prop];
	};

	this.toXmlDateTime = function(dt) {
		if(dt instanceof Date)
			return dt.toISOString();
		else
		if(typeof(dt) === 'number' )
			return new Date(dt).toISOString();
		else
			return null;
	};

	this.asDateTime = function(prop) {
		if(typeof(prop) == "string") {
			return fromXmlDateTime(prop);
		}
		else
			return prop;
	};

	this.xml2json = function (xmlDoc) {
		return parseDOMChildren ( xmlDoc );
	};

	this.xml_str2json = function (xmlDocStr) {
		var xmlDoc = this.parseXmlString(xmlDocStr);
		if(xmlDoc!=null)
			return this.xml2json(xmlDoc);
		else
			return null;
	};

	this.json2xml_str = function (jsonObj) {
		return parseJSONObject ( jsonObj );
	};

	this.json2xml = function (jsonObj) {
		var xmlDocStr = this.json2xml_str (jsonObj);
		return this.parseXmlString(xmlDocStr);
	};

	this.getVersion = function () {
		return VERSION;
	};

}

//depends on underscore
;(function () {
    'use strict';

    var root = this;

    var _NS = root._NS ? root._NS : {};

    var _getObjFromNative = function (nativeFn) {
        return function (col) {
            var obj = {};
            obj[_.isString(col) ? col : ((col.getLabel() && !col.getFormula()) ? col.getLabel() : col.getName())] = nativeFn(col);
            return obj;
        };
    };

    _NS.nlRecordToObj = function (nlRec) {
        return _getObjFromNative(function (col) {
            return _.isString(col) ? nlRec.getFieldValue(col) : nlRec.getFieldValue(col.getName());
        })
    };

    _NS.nlSearchResultToObj = function (nlRes) {
        return _getObjFromNative(function (col) {
            return _.isString(col) ? nlRes.getValue(col) : nlRes.getValue(col.getName(), col.getJoin() || null, col.getSummary() || null);
        })
    };

    _NS.nlRecordExtendMemo = function (nlRec) {
        return function (memo, col) {
            return _.extend(memo, _NS.nlRecordToObj(nlRec)(col))
        };
    };

    _NS.nlSearchResultExtendMemo = function (nlRes) {
        return function (memo, col) {
            return _.extend(memo, _NS.nlSearchResultToObj(nlRes)(col))
        };
    };

    _NS.nlSearchResultsToObjectsArray = function (nlResults, cols, singleResultCallback) {
        if (singleResultCallback) {
            return _.map(nlResults, function (nlRes) {
                var obj = _.reduce(cols, _NS.nlSearchResultExtendMemo(nlRes), {});
                if (singleResultCallback(obj, nlRes)) {//passing both map & nlSearchResult to the callback !!! for performance !!!
                    return obj;
                }
                return false;
            });
        }
        else {
            return _.map(nlResults, function (nlRes) {
                return _.reduce(cols, _NS.nlSearchResultExtendMemo(nlRes), {});
            });
        }
    };

    _NS.nlSearchResultsToDictionaryByInternalId = function (nlResults, cols) {
        return _.reduce(nlResults, function (memo, nlRes) {
            return _.extend(memo, _.reduce(cols, _NS.nlSearchResultExtendMemo(nlRes), {}));
        }, {});
    };

    _NS.setRecordValues = function (nlRec, obj) {
        return _.map(obj, function (value, key) {
            nlRec.setFieldValue(key, value);
        });
    };

    _NS.fetchAllSearchResults = function (oSearch, schedScriptHandler) {
        var oaResults = [];
        var oaTmpResults = [];
        var oResultSet = oSearch.runSearch();

        var nTotPagineEstratte = 0;
        do
        {
            oaTmpResults = oResultSet.getResults(nTotPagineEstratte * 1000,
                (nTotPagineEstratte + 1) * 1000);

            if (oaTmpResults == null) {
                oaTmpResults = [];
            }

            oaResults = oaResults.concat(oaTmpResults);
            nTotPagineEstratte++;

            if (typeof(schedScriptHandler) != 'undefined') {
                schedScriptHandler.checkIfICanContinueOrRescheduleScript();
            }

        }
        while (oaTmpResults.length >= 1000);

        return oaResults;
    };

    _NS.getColumnNames = function (nlSearch) {
        return _.map(nlSearch.getColumns(), function (nlCol) {
            return nlCol.getName();
        });
    };

    _NS.filters = {
        isActive: new nlobjSearchFilter('isinactive',
            null,
            'is',
            'F'
        )
    };

    _NS.internalidSearchColumn = new nlobjSearchColumn('internalid');

    root._NS = _NS;

}).call(this);





/**
 * Created by Yassine on 20/12/2016.
 */
define('IL_SequenceNumber', ['module'],
    function (module) {

        _paddd = function(n, width, z){
            z = z || '0';
            n = n + '';
            return n.length >= width ? n : new Array(width - n.length + 1).join(z) + n;
        };

         var randomString = function(len, an) {
            an = an && an.toLowerCase();
            var str = "",
            i = 0,
            min = an == "a" ? 10 : 0,
            max = an == "n" ? 10 : 62;
            for (; i++ < len;) {
            var r = Math.random() * (max - min) + min << 0;
            str += String.fromCharCode(r += r > 9 ? r < 36 ? 55 : 61 : 48);
            }
            return str;
        }
        
        var generateSequentialUniqueFileCode = function() {
            var isErrorSequentialUniqueFileCode = false;
            var counterAttemptSequentialUniqueFileCode = 0;
            do {
                try {
                    var sequentialUniqueFileCodeRecord = nlapiCreateRecord('customrecord_clu_il_seqnumb_einvname');
                    var ramdonStringSequentialUniqueFileCode = randomString(5);
                    sequentialUniqueFileCodeRecord.setFieldValue('externalid', ramdonStringSequentialUniqueFileCode);
                    var sequentialUniqueFileCodeRecordId = nlapiSubmitRecord(sequentialUniqueFileCodeRecord);
                    nlapiLogExecution('DEBUG', 'ramdonStringSequentialUniqueFileCode', 'ramdonStringSequentialUniqueFileCode: ' + ramdonStringSequentialUniqueFileCode);
                    return ramdonStringSequentialUniqueFileCode;
                } catch (error) {
                    isErrorSequentialUniqueFileCode = true;
                    counterAttemptSequentialUniqueFileCode++;
                    if (counterAttemptSequentialUniqueFileCode == 10) {
                        throw error;
                    }
                }
            } while (isErrorSequentialUniqueFileCode && counterAttemptSequentialUniqueFileCode <= 10);
        }
  

        return{
            generateSequentialUniqueFileCode: generateSequentialUniqueFileCode,
            paddd : function(n, width, z){
                _paddd(n, width, z)
            },
            getAndCreateSequenceNumber : function(recordId, savedSearchId, padNumber){
                var NewRec = nlapiCreateRecord(recordId);
                var tries = 0;
                var padincrementedNumber = 0;
                var id;
                do {
                    try {
                        var isError = false;
                        var LastNumber = 0;
                        var incrementedNumber;
                        var LastNumberRes = nlapiLoadSearch(null, savedSearchId, null, null);
                        var resultSet = LastNumberRes.runSearch();
                        var LastNumberSrc = resultSet.getResults(0, 10);
                        if (LastNumberSrc){
                            LastNumber = LastNumberSrc[0].getValue('externalid',null,'max');
                        }
                        if (!LastNumber){
                            LastNumber = 0;
                        }

                        if(!padNumber || isNaN(parseInt(padNumber, 10))) {
                            padNumber = 1;
                        }
                        incrementedNumber = parseInt(LastNumber,10) + 1;
                        padincrementedNumber = _paddd(incrementedNumber, padNumber);
                        nlapiLogExecution('DEBUG', 'getAndCreateSequenceNumber', 'recordId: ' + recordId + ' - LastNumber: ' + LastNumber + ' - padincrementedNumber: ' + padincrementedNumber);

                        tries++;
                        NewRec.setFieldValue('externalid', padincrementedNumber);
                        id = nlapiSubmitRecord(NewRec);
                    }
                    catch(exc){
                        padincrementedNumber = 0;
                        nlapiLogExecution('DEBUG', 'getAndCreateSequenceNumber', 'isError - exc: ' + exc);
                        isError = true;
                    }
                }while(isError && tries < 10);

                if(padincrementedNumber != 0){
                    return padincrementedNumber;
                }else{
                    throw 'DUPLICATE_NUMBER: in function getAndCreateSequenceNumber, ' + recordId;
                }
            }
        };
    }
);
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


define('CLU_TemplateProvider_v2', ['module'],
    function(module) {
        var _getTemplateFromName = function(fileName){
            var templateFileSrch =  nlapiSearchRecord('file', null, [
                    new nlobjSearchFilter("name", null, "is", fileName)
                ],
                [
                    new nlobjSearchColumn('folder'), new nlobjSearchColumn('name')
                ]);

            if (!templateFileSrch){
                throw 'Impossibile trovare il layout ' + fileName + ', contattare l\'assistenza.'
            }

            var templateFileId = templateFileSrch[0].getId();

            return nlapiLoadFile(templateFileId).getValue();
        };

        var _getTemplateFromId = function(templateFileId){

            return nlapiLoadFile(templateFileId).getValue();
        };

        return {
            getTemplateFromName: _getTemplateFromName,
            getTemplateFromId: _getTemplateFromId
        }
    });

var CLU_TemplateProvider_v2 = require('CLU_TemplateProvider_v2');


// questa libreria contiene tutte le funzioni utili a ricavare i valori numerici di una fattura / nota di credito
// in ambito fatturazione elettronica

define('IL_EdocumentNumbersExtractor', ['module', 'CLU_Searches_v3', 'CLU_SublistUtil_v1', 'CLU_TemplateProvider_v2'],
    function (module, Search, SublistUtil, TemplateProvider_v2) {

        var evaluateArrotondamento = false;

        var SogliaPossibileArrotondamento_ScontiRiga = 0.01;
        var SogliaPossibileArrotondamento_Iva = 0.01;
        var SogliaPossibileArrotondamento_Documento = 0.01;

        // IMPLEMENTATO COME IN SPESOMETRO
        // GESTIONE CHE SAREBBE POI DA RIFARE IN ENTRAMBI MODULI
        // MA NEL FRATTEMPO IMPORTANTE E' CHE SIA UGUALE cross modulo


        var getNatures = function () {
            var customlist_clu_il_naturaSearch = nlapiSearchRecord("customlist_clu_il_natura", null,
                [],
                [
                    new nlobjSearchColumn("internalid").setSort(false),
                    new nlobjSearchColumn("name")
                ]
            );
            customlist_clu_il_naturaSearch
            var nature = {
                0: ""
            };
            for (var i = 0; i < customlist_clu_il_naturaSearch.length; i++) {
                nature[customlist_clu_il_naturaSearch[i].getValue('internalid')] = customlist_clu_il_naturaSearch[i].getValue('name').split(' ')[0]
            }
            return nature;
        }

        var NATURA_CODES = getNatures();

        var isDebugGlobal = false;
        var transactionTypeInternal = null;
        var LocalConfig = null;
        var cassaPrevidenzaConfig = null;
        var cassaPrevidenzaIsEnabled = false;
        var cassaPrevidenzaWorkInNegative = false;

        var _CassaPrevidenza = {};
        _CassaPrevidenza.TipoCassa = '';
        _CassaPrevidenza.AlCassa = 0;
        _CassaPrevidenza.ImportoContributoCassa = 0;
        _CassaPrevidenza.ImponibileCassa = 0;
        _CassaPrevidenza.AliquotaIVA = null;


        var __WHTAmount = 0;

        var ValueToBeEmailed = null;

        // ******** FUNZIONE PER CONVERTIRE LE DATE DI MOTORK (esempio 5/2019)
        var _castStringToDate = function (stringa, inizio) {
            //Il secondo parametro ci indica se il giorno del mese sarà il primo o l'ultimo.
            var dateComponents = stringa.split('/');
            var mese = dateComponents[0];
            if (mese.length == 1) {
                mese = '0' + mese;
            }
            var anno = dateComponents[1];
            var giorno;
            if (inizio) {
                giorno = '01';
            } else {
                giorno = new Date(anno, mese, 0).getDate();
            }

            return anno + '-' + mese + '-' + giorno;
        };
        // ++++++++ FUNZIONE PER CONVERTIRE LE DATE DI MOTORK (esempio 5/2019)

        // ******** FUNZIONE MAIN
        var _getDocumentNumericValues = function (currentTransaction, transactionId, isDebug, schedScriptHandler, isRappresentanzaFiscaleConFatturaBivalente) {
            isDebugGlobal = isDebug;

            // get item sublist lines
            // get billable items lines
            // get billable time lines
            // get billable expenses lines
            // get multiple shipping routes lines

            var Documento = {};
            if (schedScriptHandler) {
                schedScriptHandler.checkIfICanContinueOrRescheduleScript()
            }
            var transactionTypeSrch = Search.getResults({
                rectype: 'transaction',
                filters: [
                    new nlobjSearchFilter('internalid', null, 'anyof', transactionId),
                    new nlobjSearchFilter('mainline', null, 'is', 'T')
                ],
                cols: [{name: 'type'}, {name: 'internalid'}]
            });


            var is2022Einv = false;
            try {
                var tranDate = currentTransaction.getFieldValue('trandate');
                tranDate = nlapiStringToDate(tranDate);
                var tranYear = tranDate.getFullYear();
                is2022Einv = tranYear > 2021;
            }catch(exc){
                nlapiLogExecution('ERROR', 'isEinv2022', 'An error occured while get transaction date - exc: ' + exc.toString());
            }


            var transactionType = transactionTypeSrch[0].type;

            switch (transactionType) {
                case 'CustInvc':
                    transactionTypeInternal = 'invoice';
                    break;

                case 'CustCred':
                    transactionTypeInternal = 'creditmemo';
                    break;

                default:
                    throw 'unsupported record type: ' + transactionType
            }

            // 1) ESTRAIAMO TUTTI I VALORI DELLE POSSIBILI SUBLIST DI UN DOCUMENTO
            if (schedScriptHandler) {
                schedScriptHandler.checkIfICanContinueOrRescheduleScript()
            }
            var TransactionRecord;
            if (!currentTransaction) {
                TransactionRecord = nlapiLoadRecord(transactionTypeInternal, transactionId);
            } else {
                TransactionRecord = currentTransaction;
            }
            nlapiLogExecution('DEBUG', 'TransactionRecord', JSON.stringify(TransactionRecord));

            // gestione config locale ambiente: attualmente utilizzato solo per Mazars / cassa previdenza
            var debugConfig = 1;
            var Config = _LoadConfigFileIfExistent();
            var OverrideRiferimentoAmministrazione = false;
            var IdFieldOverrideRiferimentoAmministrazione = '';
            var IdFieldOverrideNumeroLinea = '';

            nlapiLogExecution('DEBUG', 'LocalConfig in _getDocumentNumericValues', JSON.stringify(Config));

            if (Config) {
                LocalConfig = Config;

                if (LocalConfig) {
                    var debugConfig = 1;
                    var currentSubsidiary = TransactionRecord.getFieldValue('subsidiary');
                    var currentSubsidiaryIsEnabledToLocalConfigOverride = true;

                    if (currentSubsidiary) {
                        if (typeof LocalConfig.enabledSubsidiaries != 'undefined') {
                            currentSubsidiaryIsEnabledToLocalConfigOverride = LocalConfig.enabledSubsidiaries.indexOf(currentSubsidiary) > -1;
                        }
                    }

                    if (typeof LocalConfig.cassaPrevidenzaIsEnabled != 'undefined') {
                        if (LocalConfig.cassaPrevidenzaIsEnabled && currentSubsidiaryIsEnabledToLocalConfigOverride) {
                            cassaPrevidenzaConfig = LocalConfig.cassaPrevidenzaConfig;

                            if (typeof cassaPrevidenzaConfig.idColFieldPerIsSubjectToCassaRow != 'undefined') {
                                if (typeof cassaPrevidenzaConfig.idColFieldPerIsCassaPrevidenzaRow != 'undefined') {
                                    if (typeof cassaPrevidenzaConfig.tipoCassa != 'undefined') {
                                        if (typeof cassaPrevidenzaConfig.AlCassa != 'undefined') {
                                            cassaPrevidenzaIsEnabled = true;

                                            // se è mazars, funziona al contrario la determinazione delle linee
                                            // loro checckano quelle escluse dalla cassa previdenza
                                            if (nlapiGetContext().getCompany().indexOf('3592872') > -1) {
                                                cassaPrevidenzaWorkInNegative = true;
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                    if (typeof LocalConfig.overridedFields != 'undefined') {
                        if (typeof LocalConfig.OverrideRiferimentoAmministrazione != 'undefined') {
                            if (typeof LocalConfig.overridedFields.IdFieldOverrideRiferimentoAmministrazione != 'undefined') {
                                if (LocalConfig.overridedFields.IdFieldOverrideRiferimentoAmministrazione) {
                                    OverrideRiferimentoAmministrazione = true;
                                    IdFieldOverrideRiferimentoAmministrazione = LocalConfig.overridedFields.IdFieldOverrideRiferimentoAmministrazione;
                                }
                            }
                        }
                    }
                }
            }

            // ESTRAZIONE E MAPPATURA DELLA SUBLIST ITEM
            var FieldsToExtract_ItemsSublist = _getItemsSublistConfig();
            var ItemsSublist = _getItemsLinesFromSublistId(TransactionRecord, 'item', FieldsToExtract_ItemsSublist);
            var ItemsSublist_AllCols = _getItemsLinesFromSublistId(TransactionRecord, 'item', []);
            //aggiungo il campo di testata da mettere solo negli elementi della ItemsSublist (IdFieldToBeEmailed)
            if (LocalConfig) {
                if (typeof LocalConfig.IdFieldToBeEmailed != 'undefined') {
                    _.each(ItemsSublist, function (elem) {
                        elem._ToBeEmailed = TransactionRecord.getFieldValue(LocalConfig.IdFieldToBeEmailed);
                    });
                }
            }

            // ESTRAZIONE E MAPPATURA DELLA SUBLIST BILLABLE ITEM
            var FieldsToExtract_BillableItemsSublist = _getBillableItemsSublistConfig();
            var BillableItemsSublist = _getItemsLinesFromSublistId(TransactionRecord, 'itemcost', FieldsToExtract_BillableItemsSublist);
            var BillableItemsSublist_AllCols = _getItemsLinesFromSublistId(TransactionRecord, 'itemcost', []);

            // ESTRAZIONE E MAPPATURA DELLA SUBLIST BILLABLE EXPENSES
            var FieldsToExtract_BillableExpensesSublist = _getBillableExpensesSublistConfig();
            var BillableExpensesSublist = _getItemsLinesFromSublistId(TransactionRecord, 'expcost', FieldsToExtract_BillableExpensesSublist);
            var BillableExpensesSublist_AllCols = _getItemsLinesFromSublistId(TransactionRecord, 'expcost', []);

            // ESTRAZIONE E MAPPATURA DELLA SUBLIST BILLABLE TIME
            var FieldsToExtract_BillableTimeSublist = _getBillableTimeSublistConfig();
            var BillableTimeSublist = _getItemsLinesFromSublistId(TransactionRecord, 'time', FieldsToExtract_BillableTimeSublist);
            var BillableTimeSublist_AllCols = _getItemsLinesFromSublistId(TransactionRecord, 'time', []);

            if (schedScriptHandler) {
                schedScriptHandler.checkIfICanContinueOrRescheduleScript()
            }
            var transactionDetailsSrch = Search.getResults({
                ssid: 'customsearch_il_ei_transaction_add_data',
                filters: [
                    new nlobjSearchFilter('internalid', null, 'anyof', transactionId)
                ]
            });

            if (schedScriptHandler) {
                schedScriptHandler.checkIfICanContinueOrRescheduleScript()
            }
            var transactionTaxLinesSrch = Search.getResults({
                ssid: 'customsearch_il_ei_transaction_taxes',
                filters: [
                    new nlobjSearchFilter('internalid', null, 'anyof', transactionId)
                ]
            });

            // check if all tax codes with aliquota 0% have mandatory field (natura) valued
            // e per tutti i tax codes prendere is Split / is Cash
            var DatiRiepilogoFromTaxLines = {};
            _.each(transactionTaxLinesSrch, function (transactionTaxLine) {
                var NaturaId = transactionTaxLine.taxItem_custrecord_clu_il_natura;
                var TaxRateString = transactionTaxLine.taxItem_rate;
                var TaxRiferimentoNormativo = transactionTaxLine.taxItem_custrecord_il_rif_normativa_tax_code;
                var TaxRate = parseFloat(TaxRateString);
                var TaxName = transactionTaxLine.taxcode_text;
                var TaxId = transactionTaxLine.taxcode;
                var TaxAmount = parseFloat(transactionTaxLine.amount);

                if (!(TaxRate > 0) && (!NaturaId || !TaxRiferimentoNormativo)) {
                    throw 'Trovato un tax code con aliquota pari a 0.00 e senza natura o riferimento normativo valorizzati: Tax Code (ID ' + TaxId + ') ' + TaxName + ' natura (ID): ' + NaturaId + ' riferimento normativo: ' + TaxRiferimentoNormativo
                }

                var Natura = NATURA_CODES[NaturaId];

                var RiepilogoIvaKey = _getRiepilogoIvaKeyFromCurrentLine(TaxRate, Natura);

                if (typeof DatiRiepilogoFromTaxLines[RiepilogoIvaKey] == 'undefined') {
                    DatiRiepilogoFromTaxLines[RiepilogoIvaKey] = {};
                    DatiRiepilogoFromTaxLines[RiepilogoIvaKey].Imposta = 0;
                    DatiRiepilogoFromTaxLines[RiepilogoIvaKey].RiferimentoNormativo = [];
                }
                
                if (DatiRiepilogoFromTaxLines[RiepilogoIvaKey]) {
                    if ((DatiRiepilogoFromTaxLines[RiepilogoIvaKey].RiferimentoNormativo).indexOf(TaxRiferimentoNormativo) == -1) {
                        DatiRiepilogoFromTaxLines[RiepilogoIvaKey].RiferimentoNormativo.push(TaxRiferimentoNormativo);
                    }
                }

                // se la transazione è una credit memo bisogna invertire il segno del numero letto in quanto i test hanno restituito questi risultati:
                // i valori positivi dell'IVA in una invoice, sono positivi
                // i valori positivi dell'IVA in una credit memo, sono negativi
                // se un tax code ha una prevalenza di linee negative (quindi ha un valore negativo):
                // il valore è negativo in una invoice e positivo in una credit memo (quindi concetti invertiti).
                // per questo motivo è lecito cambiare sempre il segno in caso di credit memo

                if (transactionTypeInternal == 'creditmemo') {
                    TaxAmount = TaxAmount * -1;
                }

                DatiRiepilogoFromTaxLines[RiepilogoIvaKey].Imposta += TaxAmount;

            });
            //
            var transactionTaxLinesSrch_GrpByTaxCODEID = _.indexBy(transactionTaxLinesSrch, 'taxcode');


            var FieldsToGetFromSrc = [{
                nsFieldId: 'linesequencenumber',
                mapOnFieldId: 'NumeroLinea',
                formatAs: 'IntNumber'
            },
                {nsFieldId: 'item_type', mapOnFieldId: '_ItemType'},
                {nsFieldId: 'taxItem_custrecord_clu_il_natura', mapOnFieldId: 'NaturaId', formatAs: 'IntNumber'},
                {nsFieldId: 'taxItem_custrecord_clu_il18', mapOnFieldId: 'isCashBasis', formatAs: 'Boolean'},
                {nsFieldId: 'taxItem_custrecord_clu_il19', mapOnFieldId: 'isSplitPayment', formatAs: 'Boolean'},
                {nsFieldId: 'taxItem_custrecord_il_tax_code_is_invcont', mapOnFieldId: 'isInvcont', formatAs: 'Boolean'},
                {
                    nsFieldId: 'taxItem_custrecord_clu_il_natura_text',
                    mapOnFieldId: 'Natura',
                    evaluateByCallback: function (SublistLine) {

                        var NaturaId = SublistLine.NaturaId;

                        if (NaturaId) {
                            if (NaturaId > 0) {
                                return NATURA_CODES[NaturaId];
                            } else {
                                return ''
                            }
                        } else {
                            return ''
                        }

                    }
                }
            ]; // capire cosa sia da indicare nel documento
            // 2) ESTRAZIONE CAMPI DEL TRACCIATO CHE NON SONO DISPONIBILI SU TRANSAZIONE MA DEVONO ESSERE ESRTATTI DA RICERCA

            // AGGIUNTA CAMPI DA RICERCA SALVATA SULLE LINEE DELLA TRANSAZIONE
            ItemsSublist = _addTransactionNotAvailableDataFromTransactionSrc(ItemsSublist, transactionDetailsSrch, FieldsToGetFromSrc);
            BillableItemsSublist = _addTransactionNotAvailableDataFromTransactionSrc(BillableItemsSublist, transactionDetailsSrch, FieldsToGetFromSrc);
            BillableExpensesSublist = _addTransactionNotAvailableDataFromTransactionSrc(BillableExpensesSublist, transactionDetailsSrch, FieldsToGetFromSrc);
            BillableTimeSublist = _addTransactionNotAvailableDataFromTransactionSrc(BillableTimeSublist, transactionDetailsSrch, FieldsToGetFromSrc);

            // COME DA NOME FUNZIONE

            _CassaPrevidenza.ImponibileCassa = 0;
            ItemsSublist = _addTransactionLineTypeData_RemoveUselessLines_EvaluateMissingMandatoryFields(ItemsSublist, TransactionRecord);
            BillableItemsSublist = _addTransactionLineTypeData_RemoveUselessLines_EvaluateMissingMandatoryFields(BillableItemsSublist, TransactionRecord);
            BillableExpensesSublist = _addTransactionLineTypeData_RemoveUselessLines_EvaluateMissingMandatoryFields(BillableExpensesSublist, TransactionRecord);
            BillableTimeSublist = _addTransactionLineTypeData_RemoveUselessLines_EvaluateMissingMandatoryFields(BillableTimeSublist, TransactionRecord);
            // da questo punto abbiamo lo stesso numero di righe dichiarate in XML

            var exchangeRate = TransactionRecord.getFieldValue('exchangerate');

            nlapiLogExecution('DEBUG', 'einv 2022', 'start calculating imponibileimporto');
            var imponibileImporto = 0;
            var itemSublGrpByTaxId = {};
            var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');
            if(is2022Einv) {//if 2022
                _.each(ItemsSublist, function (elem) {
                    var taxCodeId = elem._TaxCodeId;
                    if (typeof (itemSublGrpByTaxId[taxCodeId]) == 'undefined') {
                        itemSublGrpByTaxId[taxCodeId] = {};
                        itemSublGrpByTaxId[taxCodeId].amounts = [];
                        itemSublGrpByTaxId[taxCodeId].taxRate = 0;
                    }
                    itemSublGrpByTaxId[taxCodeId].amounts.push(elem.PrezzoTotale);
                    itemSublGrpByTaxId[taxCodeId].taxRate = elem.AliquotaIVA;
                });
                nlapiLogExecution('DEBUG', 'einv 2022', 'ItemsSublist: ' + JSON.stringify(ItemsSublist));
                _.each(BillableItemsSublist, function (elem) {
                    var taxCodeId = elem._TaxCodeId;
                    if (typeof (itemSublGrpByTaxId[taxCodeId]) == 'undefined') {
                        itemSublGrpByTaxId[taxCodeId] = {};
                        itemSublGrpByTaxId[taxCodeId].amounts = [];
                        itemSublGrpByTaxId[taxCodeId].taxRate = 0;
                    }
                    itemSublGrpByTaxId[taxCodeId].amounts.push(elem.PrezzoTotale);
                    itemSublGrpByTaxId[taxCodeId].taxRate = elem.AliquotaIVA;
                });
                nlapiLogExecution('DEBUG', 'einv 2022', 'BillableItemsSublist: ' + JSON.stringify(BillableItemsSublist));
                _.each(BillableTimeSublist, function (elem) {
                    var taxCodeId = elem._TaxCodeId;
                    if (typeof (itemSublGrpByTaxId[taxCodeId]) == 'undefined') {
                        itemSublGrpByTaxId[taxCodeId] = {};
                        itemSublGrpByTaxId[taxCodeId].amounts = [];
                        itemSublGrpByTaxId[taxCodeId].taxRate = 0;
                    }
                    itemSublGrpByTaxId[taxCodeId].amounts.push(elem.PrezzoTotale);
                    itemSublGrpByTaxId[taxCodeId].taxRate = elem.AliquotaIVA;
                });
                nlapiLogExecution('DEBUG', 'einv 2022', 'BillableTimeSublist: ' + JSON.stringify(BillableTimeSublist));
                nlapiLogExecution('DEBUG', 'einv 2022', 'itemSublGrpByTaxId: ' + JSON.stringify(itemSublGrpByTaxId));
                _.each(itemSublGrpByTaxId, function (taxCodeData, taxCodeId) {
                    var amount = _.reduce(taxCodeData.amounts, function (accum, amount) {
                        return accum + amount
                    });
                    var taxRate = taxCodeData.taxRate;

                    imponibileImporto += amount + ((amount * taxRate) / 100);
                });
            }//end if 2022
            // 1) FINE - ESTRAIAMO TUTTI I VALORI DELLE POSSIBILI SUBLIST DI UN DOCUMENTO

            // 2) ESTRAZIONE CAMPI DEL TRACCIATO CHE NON SONO DISPONIBILI SU TRANSAZIONE MA DEVONO ESSERE ESRTATTI DA RICERCA
            // si appoggia su una ricerca salvata mettendo come unico filtro ID della transazione
            // qualunque colonna aggiunta alla transazione, è una colonna accessibile dalla quale posso prendere valori e aggiungerli alla linea della sublist
            // configurando la variabile FieldsToGetFromSrc

            // TESTATA DOCUMENTO
            Documento.DatiGeneraliDocumento = {};
            // RITENUTA ACCONTO
            // QUESTA VARIABILE "__WHTAmount" VIENE VALORIZZATA ALL'INTERNO DELLA FUNZIONE _addTransactionLineTypeData_RemoveUselessLines_EvaluateMissingMandatoryFields
            // IN QUANTO tra le altre cose vengono anche determinate le linee di WHT Tax Line

            Documento.DatiGeneraliDocumento._WHTAmount = __WHTAmount;
            if (__WHTAmount > 0 && transactionTypeInternal == 'creditmemo') {
                throw 'Utilizzo di ritenuta acconto in Credit Memo non consentito. Rimuoverlo per proseguire'
            }
            // RITENUTA ACCONTO
            //if 2022 -- not useful here
            var isMulticurrency = (nlapiGetContext().getSetting('FEATURE', 'MULTICURRENCY') === 'T');
            if(isMulticurrency) {
                var currencyId = TransactionRecord.getFieldValue('currency');
                var currencyText = nlapiLookupField('currency', currencyId, 'symbol');
                Documento.DatiGeneraliDocumento.Divisa = currencyText;
            } else {
                Documento.DatiGeneraliDocumento.Divisa = 'EUR';
            }
            //end if 2022 Documento.DatiGeneraliDocumento.Divisa = 'EUR';

            // gestione cassa previdenza Mazars
            // questa gestione è parametrica e guidata dal config (LocalConfig) in quanto è una customizzazione cliente
            // con ID cliente e non inclusa nello IAL. In questo modo, sarà anche implementabile nei casi futuri su altre customizzazioni cliente
            //nlapiLogExecution('DEBUG', '_CassaPrevidenza.AliquotaIVA', JSON.stringify(_CassaPrevidenza.AliquotaIVA));
            if (_CassaPrevidenza.AliquotaIVA != null) {
                Documento.DatiGeneraliDocumento.CassaPrevidenza = _CassaPrevidenza;
                Documento.DatiGeneraliDocumento.CassaPrevidenza.ImponibileCassa = Documento.DatiGeneraliDocumento.CassaPrevidenza.ImponibileCassa.toFixed(2);
                Documento.DatiGeneraliDocumento.CassaPrevidenza.ImportoContributoCassa = Documento.DatiGeneraliDocumento.CassaPrevidenza.ImportoContributoCassa.toFixed(2);
                Documento.DatiGeneraliDocumento.CassaPrevidenza.AliquotaIVA = Documento.DatiGeneraliDocumento.CassaPrevidenza.AliquotaIVA.toFixed(2);
                if (OverrideRiferimentoAmministrazione == true) {
                    Documento.DatiGeneraliDocumento.CassaPrevidenza.RiferimentoAmministrazione = TransactionRecord.getFieldValue(IdFieldOverrideRiferimentoAmministrazione);
                }
            }


            // DATI BOLLO
            var DatiBollo = _getDatiBolloFromItemsSublist(ItemsSublist);
            if (DatiBollo) {
                Documento.DatiGeneraliDocumento.DatiBollo = DatiBollo;
            }
            // DATI BOLLO

            Documento.DatiGeneraliDocumento.ImportoTotaleDocumento = !isNaN(parseFloat(TransactionRecord.getFieldValue('total'))) ? parseFloat(TransactionRecord.getFieldValue('total')) : 0;

            Documento.DatiGeneraliDocumento._TaxTotal = !isNaN(parseFloat(TransactionRecord.getFieldValue('taxtotal'))) ? parseFloat(TransactionRecord.getFieldValue('taxtotal')) : 0;
            Documento.DatiGeneraliDocumento._SubtotalNoShippingNoHandling = !isNaN(parseFloat(TransactionRecord.getFieldValue('subtotal'))) ? parseFloat(TransactionRecord.getFieldValue('subtotal')) : 0;

            // GESTIONE HANDLING COSTS
            Documento.DatiGeneraliDocumento._HandlingCost = !isNaN(parseFloat(TransactionRecord.getFieldValue('althandlingcost'))) ? parseFloat(TransactionRecord.getFieldValue('althandlingcost')) : 0;
            Documento.DatiGeneraliDocumento._HandlingTaxAmount = !isNaN(parseFloat(TransactionRecord.getFieldValue('handlingtax1amt'))) ? parseFloat(TransactionRecord.getFieldValue('handlingtax1amt')) : 0;
            Documento.DatiGeneraliDocumento._HandlingAliquota = !isNaN(parseFloat(TransactionRecord.getFieldValue('handlingtax1rate'))) ? parseFloat(TransactionRecord.getFieldValue('handlingtax1rate')) : -1;
            Documento.DatiGeneraliDocumento._HandlingTaxCodeId = !isNaN(parseInt(TransactionRecord.getFieldValue('handlingtaxcode'))) ? parseInt(TransactionRecord.getFieldValue('handlingtaxcode')) : -1;
            Documento.DatiGeneraliDocumento._HandlingTaxCodeNaturaID = '';
            Documento.DatiGeneraliDocumento._HandlingTaxCodeNatura = '';
            Documento.DatiGeneraliDocumento._HandlingTaxCodeIsSplitPayment = false;
            Documento.DatiGeneraliDocumento._HandlingTaxCodeIsCashBasis = false;

            if (typeof transactionTaxLinesSrch_GrpByTaxCODEID[Documento.DatiGeneraliDocumento._HandlingTaxCodeId] != 'undefined') {


                Documento.DatiGeneraliDocumento._HandlingTaxCodeNaturaID = transactionTaxLinesSrch_GrpByTaxCODEID[Documento.DatiGeneraliDocumento._HandlingTaxCodeId].taxItem_custrecord_clu_il_natura;
                Documento.DatiGeneraliDocumento._HandlingTaxCodeIsCashBasis = transactionTaxLinesSrch_GrpByTaxCODEID[Documento.DatiGeneraliDocumento._HandlingTaxCodeId].taxItem_custrecord_clu_il18 == 'T';
                Documento.DatiGeneraliDocumento._HandlingTaxCodeIsSplitPayment = transactionTaxLinesSrch_GrpByTaxCODEID[Documento.DatiGeneraliDocumento._HandlingTaxCodeId].taxItem_custrecord_clu_il19 == 'T';


                if (!isNaN(parseInt(Documento.DatiGeneraliDocumento._HandlingTaxCodeNaturaID, 10))) {
                    Documento.DatiGeneraliDocumento._HandlingTaxCodeNatura = NATURA_CODES[parseInt(Documento.DatiGeneraliDocumento._HandlingTaxCodeNaturaID, 10)];
                    Documento.DatiGeneraliDocumento._HandlingTaxCodeNatura = NATURA_CODES[parseInt(Documento.DatiGeneraliDocumento._HandlingTaxCodeNaturaID, 10)];
                }
            }
            // GESTIONE HANDLING COSTS

            // GESTIONE SHIPPING COSTS
            Documento.DatiGeneraliDocumento._ShippingCost = !isNaN(parseFloat(TransactionRecord.getFieldValue('altshippingcost'))) ? parseFloat(TransactionRecord.getFieldValue('altshippingcost')) : 0;
            Documento.DatiGeneraliDocumento._ShippingTaxAmount = !isNaN(parseFloat(TransactionRecord.getFieldValue('shippingtax1amt'))) ? parseFloat(TransactionRecord.getFieldValue('shippingtax1amt')) : 0;
            Documento.DatiGeneraliDocumento._ShippingAliquota = !isNaN(parseFloat(TransactionRecord.getFieldValue('shippingtax1rate'))) ? parseFloat(TransactionRecord.getFieldValue('shippingtax1rate')) : -1;
            Documento.DatiGeneraliDocumento._ShippingTaxCodeId = !isNaN(parseInt(TransactionRecord.getFieldValue('shippingtaxcode'))) ? parseInt(TransactionRecord.getFieldValue('shippingtaxcode')) : -1;
            Documento.DatiGeneraliDocumento._ShippingTaxCodeNaturaID = '';
            Documento.DatiGeneraliDocumento._ShippingTaxCodeNatura = '';
            Documento.DatiGeneraliDocumento._ShippingTaxCodeIsSplitPayment = false;
            Documento.DatiGeneraliDocumento._ShippingTaxCodeIsCashBasis = false;

            if (typeof transactionTaxLinesSrch_GrpByTaxCODEID[Documento.DatiGeneraliDocumento._ShippingTaxCodeId] != 'undefined') {

                Documento.DatiGeneraliDocumento._ShippingTaxCodeNaturaID = transactionTaxLinesSrch_GrpByTaxCODEID[Documento.DatiGeneraliDocumento._ShippingTaxCodeId].taxItem_custrecord_clu_il_natura;
                Documento.DatiGeneraliDocumento._ShippingTaxCodeIsCashBasis = transactionTaxLinesSrch_GrpByTaxCODEID[Documento.DatiGeneraliDocumento._ShippingTaxCodeId].taxItem_custrecord_clu_il18 == 'T';
                Documento.DatiGeneraliDocumento._ShippingTaxCodeIsSplitPayment = transactionTaxLinesSrch_GrpByTaxCODEID[Documento.DatiGeneraliDocumento._ShippingTaxCodeId].taxItem_custrecord_clu_il19 == 'T';

                if (!isNaN(parseInt(Documento.DatiGeneraliDocumento._ShippingTaxCodeNaturaID, 10))) {
                    Documento.DatiGeneraliDocumento._ShippingTaxCodeNatura = NATURA_CODES[parseInt(Documento.DatiGeneraliDocumento._ShippingTaxCodeNaturaID, 10)];
                }
            }
            // GESTIONE SHIPPING COSTS
            Documento.DatiGeneraliDocumento.Arrotondamento = 0;
            // TESTATA DOCUMENTO


            //Gestione Bivalente
            nlapiLogExecution('DEBUG', 'Gestione Bivalente ItemsSublist', JSON.stringify(ItemsSublist));
            if (isRappresentanzaFiscaleConFatturaBivalente) {
                var succNumLinea = 1;
                var ItemsSublistAppoggio = [];
                _.each(ItemsSublist, function (linea) {
                    linea.NumeroLinea = succNumLinea;
                    succNumLinea++;

                    var LineaGestioneBivalente = JSON.parse(JSON.stringify(linea));
                    LineaGestioneBivalente.AliquotaIVA = 0.00;
                    LineaGestioneBivalente.Natura = 'N1';
                    LineaGestioneBivalente.PrezzoUnitario = linea.PrezzoUnitario * linea.AliquotaIVA / 100;
                    LineaGestioneBivalente.PrezzoTotale = (linea.PrezzoTotale * linea.AliquotaIVA / 100);
                    LineaGestioneBivalente.NumeroLinea = succNumLinea;

                    linea.AliquotaIVA = 0.00;
                    linea.Natura = 'N3.2';

                    ItemsSublistAppoggio.push(linea); //linea corrente
                    succNumLinea++;
                    ItemsSublistAppoggio.push(LineaGestioneBivalente); //nuova linea
                });
                ItemsSublist = JSON.parse(JSON.stringify(ItemsSublistAppoggio));
            }
            //end Gestione Bivalente


            // DATI RIEPILOGO
            Documento.DatiRiepilogo = [];
            // RAGGRUPPARE I VALORI PER OGNI TAX CODE PER OTTENERE I DATI RIEPILOGO
            var DatiRiepilogo = {};
            nlapiLogExecution('DEBUG', 'ItemsSublist before eval', JSON.stringify(ItemsSublist));
            _evaluateDatiRiepilogoFromSublist(DatiRiepilogo, ItemsSublist);
            _evaluateDatiRiepilogoFromSublist(DatiRiepilogo, BillableItemsSublist);
            _evaluateDatiRiepilogoFromSublist(DatiRiepilogo, BillableExpensesSublist);
            _evaluateDatiRiepilogoFromSublist(DatiRiepilogo, BillableTimeSublist);

            // aggiungo il valore dell'IVA dello handling cost al riepilogo IVA
            if (Documento.DatiGeneraliDocumento._HandlingAliquota >= 0) {
                _addHandlingCostInDatiRiepilogo(DatiRiepilogo, Documento.DatiGeneraliDocumento, exchangeRate);
            }

            // aggiungo il valore dell'IVA dello shipping item al riepilogo IVA
            if (Documento.DatiGeneraliDocumento._ShippingAliquota >= 0) {
                _addShippingCostInDatiRiepilogo(DatiRiepilogo, Documento.DatiGeneraliDocumento, exchangeRate);
            }

            var _EvaluatedVatTotal = 0;
            var _EvaluatedAmountTotal = 0;
            for (var RiepilogoIvaKey in DatiRiepilogo) {

                var currentAliquotaIvaData = DatiRiepilogo[RiepilogoIvaKey];


                var Imponibile = !isNaN(currentAliquotaIvaData.Imponibile) ? currentAliquotaIvaData.Imponibile : 0;
                var SpeseAccessorie = !isNaN(currentAliquotaIvaData.SpeseAccessorie) ? currentAliquotaIvaData.SpeseAccessorie : 0;
                var Imposta = !isNaN(currentAliquotaIvaData.Imposta) ? currentAliquotaIvaData.Imposta : 0;

                if (SpeseAccessorie > 0) {
                    var debugSpeseAccessiore = 1;
                }

                _EvaluatedVatTotal = _EvaluatedVatTotal + Imposta;
                _EvaluatedAmountTotal = _EvaluatedAmountTotal + Imponibile;
                _EvaluatedAmountTotal = _EvaluatedAmountTotal + SpeseAccessorie;

                var Arrotondamento = 0;
                var RiferimentoNormativo = '';

                if (typeof DatiRiepilogoFromTaxLines[RiepilogoIvaKey] != 'undefined') {
                    RiferimentoNormativo = DatiRiepilogoFromTaxLines[RiepilogoIvaKey].RiferimentoNormativo;
                }

                if (typeof DatiRiepilogoFromTaxLines[RiepilogoIvaKey] != 'undefined' && evaluateArrotondamento) {
                    var FromLinesImposta = round_number(Imposta, 2);
                    var FromTaxGLLinesImposta = round_number(DatiRiepilogoFromTaxLines[RiepilogoIvaKey].Imposta, 2);
                    var differenzaIVA_Calcolata_LettaDaGL = (FromLinesImposta - FromTaxGLLinesImposta);
                    if (Math.abs(differenzaIVA_Calcolata_LettaDaGL) >= SogliaPossibileArrotondamento_Iva) {
                        Arrotondamento = Math.abs(differenzaIVA_Calcolata_LettaDaGL);
                    }
                }

                if (currentAliquotaIvaData.Natura) {
                    //DatiRiepilogoObj.Natura = currentAliquotaIvaData.Natura;

                    DatiRiepilogoObj = {
                        AliquotaIVA: currentAliquotaIvaData.taxCodeAliquota ? currentAliquotaIvaData.taxCodeAliquota : 0,
                        Natura: currentAliquotaIvaData.Natura,
                        SpeseAccessorie: currentAliquotaIvaData.SpeseAccessorie ? currentAliquotaIvaData.SpeseAccessorie : 0,
                        Arrotondamento: Arrotondamento ? Arrotondamento : 0,
                        ImponibileImporto: Imponibile ? Imponibile : 0,
                        Imposta: Imposta ? Imposta : 0
                    };

                    //Gestione Bivalente
                    nlapiLogExecution('DEBUG', 'DatiRiepilogoObj.AliquotaIVA', JSON.stringify(DatiRiepilogoObj.AliquotaIVA));
                    if (isRappresentanzaFiscaleConFatturaBivalente && DatiRiepilogoObj.AliquotaIVA == 0) {
                        DatiRiepilogoObj.Imposta = 0;
                    }
                    //end Gestione Bivalente

                } else {
                    var DatiRiepilogoObj = {
                        AliquotaIVA: currentAliquotaIvaData.taxCodeAliquota ? currentAliquotaIvaData.taxCodeAliquota : 0,
                        SpeseAccessorie: currentAliquotaIvaData.SpeseAccessorie ? currentAliquotaIvaData.SpeseAccessorie : 0,
                        Arrotondamento: Arrotondamento ? Arrotondamento : 0,
                        ImponibileImporto: Imponibile ? Imponibile : 0,
                        Imposta: Imposta ? Imposta : 0
                    };
                }
                //if 2022
                if(is2022Einv) {
                    var imposta = ((parseFloat(DatiRiepilogoObj.ImponibileImporto) * parseFloat(DatiRiepilogoObj.AliquotaIVA)) / 100);
                    if (isNaN(imposta)) {
                        imposta = 0;
                    }
                    DatiRiepilogoObj.Imposta = imposta;
                }
                //end if 2022
                DatiRiepilogoObj.AliquotaIVA = DatiRiepilogoObj.AliquotaIVA.toFixed(2);

                DatiRiepilogoObj.SpeseAccessorie = DatiRiepilogoObj.SpeseAccessorie.toFixed(2);
                DatiRiepilogoObj.Arrotondamento = DatiRiepilogoObj.Arrotondamento.toFixed(4);
                DatiRiepilogoObj.ImponibileImporto = DatiRiepilogoObj.ImponibileImporto.toFixed(2);
                DatiRiepilogoObj.Imposta = DatiRiepilogoObj.Imposta.toFixed(2);

                var EsigibilitaIVA = _getEsigibilitaIVA(currentAliquotaIvaData._isSplitPayment, currentAliquotaIvaData._isCashBasis, currentAliquotaIvaData.Natura)

                if (EsigibilitaIVA) {
                    DatiRiepilogoObj.EsigibilitaIVA = EsigibilitaIVA
                }

                if (RiferimentoNormativo) {
                    DatiRiepilogoObj.RiferimentoNormativo = RiferimentoNormativo.join(';').substring(0, 100);;
                }

                Documento.DatiRiepilogo.push(DatiRiepilogoObj);
            }

            var _EvaluatedImportoTotaleDocumento = _EvaluatedVatTotal + _EvaluatedAmountTotal;

            Documento.DatiGeneraliDocumento._EvaluatedVatTotal = _EvaluatedVatTotal;
            Documento.DatiGeneraliDocumento._EvaluatedAmountTotal = _EvaluatedAmountTotal;
            Documento.DatiGeneraliDocumento._EvaluatedImportoTotaleDocumento = _EvaluatedImportoTotaleDocumento;

            var _DifferenceFrom_ReadFromTransactionTotaleDocumento_and_EvaluatedImportoTotaleDocumento = round_number(Documento.DatiGeneraliDocumento._EvaluatedImportoTotaleDocumento, 2) - round_number(Documento.DatiGeneraliDocumento.ImportoTotaleDocumento, 2);

            if (Math.abs(_DifferenceFrom_ReadFromTransactionTotaleDocumento_and_EvaluatedImportoTotaleDocumento) >= SogliaPossibileArrotondamento_Documento) {
                Documento.DatiGeneraliDocumento._Arrotondamento = _DifferenceFrom_ReadFromTransactionTotaleDocumento_and_EvaluatedImportoTotaleDocumento;
            }
            Documento.DatiGeneraliDocumento._DifferenceFrom_ReadFromTransactionTotaleDocumento_and_EvaluatedImportoTotaleDocumento = _DifferenceFrom_ReadFromTransactionTotaleDocumento_and_EvaluatedImportoTotaleDocumento;


            // DATI RIEPILOGO
            Documento.DettaglioLinee = [];
            // DETTAGLIO LINEE

            nlapiLogExecution('DEBUG', 'ItemsSublist', JSON.stringify(ItemsSublist));
            nlapiLogExecution('DEBUG', 'BillableItemsSublist', JSON.stringify(BillableItemsSublist));
            nlapiLogExecution('DEBUG', 'BillableExpensesSublist', JSON.stringify(BillableExpensesSublist));
            nlapiLogExecution('DEBUG', 'BillableTimeSublist', JSON.stringify(BillableTimeSublist));

            _addSublistToDettaglioLinee(ItemsSublist, Documento.DettaglioLinee, TransactionRecord, isRappresentanzaFiscaleConFatturaBivalente);
            _addSublistToDettaglioLinee(BillableItemsSublist, Documento.DettaglioLinee, TransactionRecord, isRappresentanzaFiscaleConFatturaBivalente);
            _addSublistToDettaglioLinee(BillableExpensesSublist, Documento.DettaglioLinee, TransactionRecord, isRappresentanzaFiscaleConFatturaBivalente);
            _addSublistToDettaglioLinee(BillableTimeSublist, Documento.DettaglioLinee, TransactionRecord, isRappresentanzaFiscaleConFatturaBivalente);

            // come ultima cosa, aggiungo lo shipping item come item di spedizione, stessa cosa per handling cost
            if (Documento.DatiGeneraliDocumento._HandlingAliquota >= 0) {

                var ShippingItemSublist = [];

                var prezzoUnitario = Documento.DatiGeneraliDocumento._HandlingCost;
                //if 2022
                if(is2022Einv) {
                    if (prezzoUnitario != '') {
                        prezzoUnitario = parseFloat(prezzoUnitario) * parseFloat(exchangeRate);
                        prezzoUnitario = prezzoUnitario.toFixed(2);
                    }
                }
                //end if 2022
                if (Documento.DatiGeneraliDocumento._HandlingTaxCodeNatura) {
                    var ShippingItemObj = {
                        //CodiceArticolo: TransactionRecord.getFieldValue('shipmethod'),
                        CodiceTipo: 'Codice Art. fornitore',
                        CodiceValore: 'Handling Cost',
                        Descrizione: 'Spese di gestione',
                        Quantita: 1,
                        PrezzoUnitario: prezzoUnitario,
                        PrezzoTotale: prezzoUnitario,
                        AliquotaIVA: Documento.DatiGeneraliDocumento._HandlingAliquota,
                        Natura: Documento.DatiGeneraliDocumento._HandlingTaxCodeNatura
                    };
                } else {
                    var ShippingItemObj = {
                        //CodiceArticolo: TransactionRecord.getFieldValue('shipmethod'),
                        CodiceTipo: 'Codice Art. fornitore',
                        CodiceValore: 'Handling Cost',
                        Descrizione: 'Spese di gestione',
                        Quantita: 1,
                        PrezzoUnitario: prezzoUnitario,
                        PrezzoTotale: prezzoUnitario,
                        AliquotaIVA: Documento.DatiGeneraliDocumento._HandlingAliquota
                    };
                }

                ShippingItemSublist.push(ShippingItemObj);
                _addSublistToDettaglioLinee(ShippingItemSublist, Documento.DettaglioLinee, TransactionRecord, isRappresentanzaFiscaleConFatturaBivalente);
            }

            if (Documento.DatiGeneraliDocumento._ShippingAliquota >= 0) {

                var ShippingItemSublist = [];

                var prezzoUnitario = Documento.DatiGeneraliDocumento._ShippingCost;
                //if 2022
                if(is2022Einv) {
                    if (prezzoUnitario != '') {
                        prezzoUnitario = parseFloat(prezzoUnitario) * parseFloat(exchangeRate);
                        prezzoUnitario = prezzoUnitario.toFixed(2);
                    }
                }
                //end if 2022
                if (Documento.DatiGeneraliDocumento._ShippingTaxCodeNatura) {
                    var ShippingItemObj = {
                        //CodiceArticolo: TransactionRecord.getFieldValue('shipmethod'),
                        CodiceTipo: 'Codice Art. fornitore',
                        CodiceValore: 'Shipping Cost',
                        Descrizione: 'Spese di spedizione',
                        Quantita: 1,
                        PrezzoUnitario: prezzoUnitario,
                        PrezzoTotale: prezzoUnitario,
                        AliquotaIVA: Documento.DatiGeneraliDocumento._ShippingAliquota,
                        Natura: Documento.DatiGeneraliDocumento._ShippingTaxCodeNatura
                    };
                } else {
                    var ShippingItemObj = {
                        //CodiceArticolo: TransactionRecord.getFieldValue('shipmethod'),
                        CodiceTipo: 'Codice Art. fornitore',
                        CodiceValore: 'Shipping Cost',
                        Descrizione: 'Spese di spedizione',
                        Quantita: 1,
                        PrezzoUnitario: prezzoUnitario,
                        PrezzoTotale: prezzoUnitario,
                        AliquotaIVA: Documento.DatiGeneraliDocumento._ShippingAliquota
                    };
                }

                ShippingItemSublist.push(ShippingItemObj);
                _addSublistToDettaglioLinee(ShippingItemSublist, Documento.DettaglioLinee, TransactionRecord, isRappresentanzaFiscaleConFatturaBivalente);
            }

            // confrontare totale documento calcolato con totale documento Netsuite
            // confrontare totale IVA calcolato con totale IVA Netsuite
            // confrontare importo prima delle tasse calcolato con importo prima delle tasse Netsuite
            // questi 3 concetti chiedere in quale field ID sono compresi
            // - raccogliere eventuali arrotondamenti su totale documento

            var DiscountItem = TransactionRecord.getFieldValue('discountitem');

            if (DiscountItem) {
                var DiscountRate_IsPercent = TransactionRecord.getFieldValue('discountrate').indexOf('%') > -1;
                var DiscountRate = parseFloat(TransactionRecord.getFieldValue('discountrate'));
                var DiscountTotal = parseFloat(TransactionRecord.getFieldValue('discounttotal'));

                Documento.DatiGeneraliDocumento.ScontoMaggiorazione = {};

                if (DiscountRate < 0) {
                    Documento.DatiGeneraliDocumento.ScontoMaggiorazione.Tipo = 'SC';
                } else {
                    Documento.DatiGeneraliDocumento.ScontoMaggiorazione.Tipo = 'MG';
                }

                if (DiscountRate_IsPercent) {
                    Documento.DatiGeneraliDocumento.ScontoMaggiorazione.Percentuale = DiscountRate.toFixed(2);
                    if (Documento.DatiGeneraliDocumento.ScontoMaggiorazione.Percentuale < 0) { //la percentuale deve essere positiva
                        Documento.DatiGeneraliDocumento.ScontoMaggiorazione.Percentuale = (-1 * Documento.DatiGeneraliDocumento.ScontoMaggiorazione.Percentuale).toFixed(2);
                    }
                    Documento.DatiGeneraliDocumento.ScontoMaggiorazione.Importo = DiscountTotal.toFixed(2);
                } else {
                    Documento.DatiGeneraliDocumento.ScontoMaggiorazione.Importo = DiscountTotal.toFixed(2);
                    //Documento.DatiGeneraliDocumento.ScontoMaggiorazione.Percentuale = DiscountRate
                }


                // <ScontoMaggiorazione>
                //     <Tipo>SC</Tipo>
                //     <Importo>10.00</Importo>
                //     </ScontoMaggiorazione>

                // <discountistaxable>F</discountistaxable>
                //     <discountitem>1104</discountitem>
                //     <discountrate>-3.00%</discountrate>
                //     <discounttotal>-24.00</discounttotal>


            }

            if (isDebug) {
                return {
                    debugData: {
                        ItemsSublist: ItemsSublist,
                        BillableItemsSublist: BillableItemsSublist,
                        BillableExpensesSublist: BillableExpensesSublist,
                        BillableTimeSublist: BillableTimeSublist,
                        ItemsSublist_AllCols: ItemsSublist_AllCols,
                        BillableItemsSublist_AllCols: BillableItemsSublist_AllCols,
                        BillableExpensesSublist_AllCols: BillableExpensesSublist_AllCols,
                        BillableTimeSublist_AllCols: BillableTimeSublist_AllCols,
                    },
                    transactionData: {
                        transactionType: transactionType,
                        transactionId: transactionId,
                        Documento: Documento,
                        DatiRiepilogoFromTaxLines: DatiRiepilogoFromTaxLines
                    }

                }
            } else {
                return {
                    Documento: Documento
                }
            }

        };
        // ++++++++ FUNZIONE MAIN

        // ******** FUNZIONE PER CREAZIONE DETTAGLIO LINEE
        var _addSublistToDettaglioLinee = function (Sublist, DettaglioLinee, transactionRecord, isRappresentanzaFiscaleConFatturaBivalente) {
            var CurrentSublistLine;
            var exchangeRate = transactionRecord.getFieldValue('exchangerate');
            var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') === 'T');
            for (var iCountCurrentSublistItems = 0; iCountCurrentSublistItems < Sublist.length; iCountCurrentSublistItems++) {
                CurrentSublistLine = Sublist[iCountCurrentSublistItems];

                var Linea = {};
                var SpiralitBolloRequestIsEnabled = false;
                if (LocalConfig) {
                    if (typeof LocalConfig.overridedFields != 'undefined') {
                        if (typeof LocalConfig.OverrideRiferimentoNumeroLinea_DDT != 'undefined') {
                            if (LocalConfig.OverrideRiferimentoNumeroLinea_DDT) {
                                if (LocalConfig.overridedFields.IdFieldRiferimentoNumeroLinea_DDT
                                    && typeof LocalConfig.overridedFields.IdFieldRiferimentoNumeroLinea_DDT != 'undefined'){
                                    Linea.NumeroLinea = CurrentSublistLine.IdFieldRiferimentoNumeroLinea_DDT;
                                } else {
                                    Linea.NumeroLinea =  DettaglioLinee.length+1;
                                }
                            }
                        } else {
                            Linea.NumeroLinea = DettaglioLinee.length + 1;
                        }
                    } else {
                        Linea.NumeroLinea = DettaglioLinee.length + 1;
                    }

                } else {
                    Linea.NumeroLinea = DettaglioLinee.length + 1;
                }


                if (CurrentSublistLine.TipoCessionePrestazione) {
                    Linea.TipoCessionePrestazione = CurrentSublistLine.TipoCessionePrestazione;
                }

                if (CurrentSublistLine._LineUniqueKey) {
                    Linea.LineUniqueKey = CurrentSublistLine._LineUniqueKey;
                }

                if (CurrentSublistLine.CodiceValore) {
                    Linea.CodiceArticolo = {};
                    Linea.CodiceArticolo.CodiceTipo = CurrentSublistLine.CodiceTipo;
                    Linea.CodiceArticolo.CodiceValore = CurrentSublistLine.CodiceValore;

                    if (Linea.CodiceArticolo.CodiceValore) {
                        if (Linea.CodiceArticolo.CodiceValore.indexOf(' : ') > -1) {
                            var LineaDescrizioneParts = Linea.CodiceArticolo.CodiceValore.split(' : ');
                            Linea.CodiceArticolo.CodiceValore = LineaDescrizioneParts[LineaDescrizioneParts.length - 1];
                        }

                        Linea.CodiceArticolo.CodiceValore = Linea.CodiceArticolo.CodiceValore.substring(0, 35);
                    }
                }

                if (CurrentSublistLine.Descrizione) {
                    Linea.Descrizione = CurrentSublistLine.Descrizione;
                }

                if (CurrentSublistLine.Quantita || CurrentSublistLine.Quantita == 0) {
                    Linea.Quantita = CurrentSublistLine.Quantita.toFixed(8);
                }

                if (CurrentSublistLine.UnitaMisura) {
                    Linea.UnitaMisura = CurrentSublistLine.UnitaMisura;
                }

                if (CurrentSublistLine.DataInizioPeriodo && CurrentSublistLine.DataFinePeriodo) {
                    //devono essere inserite assieme, altrimenti non ha senso
                    Linea.DataInizioPeriodo = _castStringToDate(CurrentSublistLine.DataInizioPeriodo, true);
                    Linea.DataFinePeriodo = _castStringToDate(CurrentSublistLine.DataFinePeriodo, false);
                }

                if (CurrentSublistLine.PrezzoUnitario || CurrentSublistLine.PrezzoUnitario == 0) {
                    Linea.PrezzoUnitario = parseFloat(CurrentSublistLine.PrezzoUnitario).toFixed(8);
                    // if(isOW) {
                    //     var prezzoUnitario = CurrentSublistLine.PrezzoUnitario;
                    //     if (typeof prezzoUnitario != 'number') {
                    //         prezzoUnitario = parseFloat(prezzoUnitario);
                    //     }
                    //     prezzoUnitario = prezzoUnitario * parseFloat(exchangeRate);
                    //     CurrentSublistLine.PrezzoUnitario = Linea.PrezzoUnitario;
                    //     Linea.PrezzoUnitario = prezzoUnitario.toFixed(8);
                    // }else{
                    //     Linea.PrezzoUnitario = CurrentSublistLine.PrezzoUnitario.toFixed(8);
                    // }
                }

                var ScontoMaggiorazionePercentuale = !isNaN(CurrentSublistLine._ScontoMaggiorazione_Percentuale) ? CurrentSublistLine._ScontoMaggiorazione_Percentuale : 0;
                if (ScontoMaggiorazionePercentuale > 0) {
                    Linea.ScontoMaggiorazione = {};
                    Linea.ScontoMaggiorazione.Tipo = CurrentSublistLine._ScontoMaggiorazione_Tipo;
                    Linea.ScontoMaggiorazione.Percentuale = ScontoMaggiorazionePercentuale.toFixed(2);
                    //Linea.ScontoMaggiorazione.Importo = !isNaN(CurrentSublistLine._ScontoMaggiorazione_Importo)?CurrentSublistLine._ScontoMaggiorazione_Importo.toFixed(2):0;
                }

                if (CurrentSublistLine.PrezzoTotale || CurrentSublistLine.PrezzoTotale == 0) {
                    Linea.PrezzoTotale = parseFloat(CurrentSublistLine.PrezzoTotale).toFixed(2);
                    // if(isOW) {
                    //     var prezzoTotale = CurrentSublistLine.PrezzoTotale;
                    //     if (typeof prezzoTotale != 'number') {
                    //         prezzoTotale = parseFloat(prezzoTotale);
                    //     }
                    //     prezzoTotale = prezzoTotale * parseFloat(exchangeRate);
                    //     CurrentSublistLine.PrezzoTotale = Linea.PrezzoTotale;
                    //     Linea.PrezzoTotale = prezzoTotale.toFixed(2);
                    // }else{
                    //     Linea.PrezzoTotale =  CurrentSublistLine.PrezzoTotale.toFixed(2);
                    // }
                }

                if (CurrentSublistLine.AliquotaIVA || CurrentSublistLine.AliquotaIVA == 0) {
                    Linea.AliquotaIVA = CurrentSublistLine.AliquotaIVA.toFixed(2);
                }

                if (CurrentSublistLine._IsWHTLine) {
                    Linea.Ritenuta = 'SI';
                }

                if (CurrentSublistLine.Natura) {
                    Linea.Natura = CurrentSublistLine.Natura;
                }

                if (CurrentSublistLine.RiferimentoAmministrazione) {
                    Linea.RiferimentoAmministrazione = CurrentSublistLine.RiferimentoAmministrazione;
                }
                // AA
                
                if (CurrentSublistLine.custcol_ccs_valuta_sapi) {
                    Linea.custcol_ccs_valuta_sapi = CurrentSublistLine.custcol_ccs_valuta_sapi;
                }

                Linea.AltriDatiGestionali = [];
                // AA: setto il valore dei campi all'interno di AltriDatiGestionali a prescindere da tutte le condizioni esterne
                
                var singleElement = {};
                    singleElement.TipoDato = '';
                    singleElement.RiferimentoTesto = '';
                    singleElement.RiferimentoNumero = 0.00;
                    Linea.AltriDatiGestionali.push(singleElement);
            
                    // --------------------------------------------- //
                if (CurrentSublistLine._CentroDiCosto) {
                    var singleElement = {};
                    singleElement.TipoDato = 'CentroCost';
                    singleElement.RiferimentoTesto = CurrentSublistLine._CentroDiCosto.substr(0, 60);
                    Linea.AltriDatiGestionali.push(singleElement);
                }
                
                if (CurrentSublistLine.isInvcont) {
                    var singleElement = {};
                    singleElement.TipoDato = 'INVCONT';
                    //singleElement.RiferimentoTesto = 'INVCONT';
                    Linea.AltriDatiGestionali.push(singleElement);
                }

                if (typeof CurrentSublistLine._ToBeEmailed != 'undefined') {
                    var singleElement = {};
                    singleElement.TipoDato = 'ToBeEmail';
                    singleElement.RiferimentoTesto = CurrentSublistLine._ToBeEmailed.substr(0, 60);
                    if (singleElement.RiferimentoTesto != null) {
                        Linea.AltriDatiGestionali.push(singleElement);
                    }
                }

                // vengono aggiunte solo le linee che hanno il flag APPLY = CHECKED, qualora la sublist gestisse questo concetto
                if (typeof CurrentSublistLine._IsApplied != 'undefined') {
                    if (CurrentSublistLine._IsApplied) {
                        DettaglioLinee.push(Linea);
                    }
                } else {
                    // se non sono linee con il concetto di apply, non aggiungiamo
                    // SOLAMENTE LE LINEE DI CASSA PREVIDENZA
                    if (!CurrentSublistLine._isCassaPrevidenzaRow) {
                        DettaglioLinee.push(Linea);


                    }

                }

            }
        };
        // ++++++++ FUNZIONE PER CREAZIONE DETTAGLIO LINEE

        // ******** FUNZIONI DI MAPPATURA SUBLISTS
        var _getItemsSublistConfig = function () {

            var ItemsSublistConfig = [
                {nsFieldId: 'item', mapOnFieldId: '_ItemId', formatAs: 'IntNumber'},
                {nsFieldId: 'lineuniquekey', mapOnFieldId: '_LineUniqueKey'},
                {nsFieldId: 'taxcode', mapOnFieldId: '_TaxCodeId', formatAs: 'IntNumber', defValue: -1},
                {nsFieldId: 'taxcode_display', mapOnFieldId: '_TaxCodeName'},
                {nsFieldId: 'line', mapOnFieldId: '_LineId', formatAs: 'IntNumber'}, // da mappare dopo ricerca con line uniqueId
                {nsFieldId: 'UndefinedNodeAsDefault', mapOnFieldId: 'TipoCessionePrestazione', setAsUndefinedIfNullOrEmpty: true}, // da capire con Fabio Rosso cosa mappare in questo campo oppure da rimuovere
                {nsFieldId: null, mapOnFieldId: 'CodiceTipo', setAsUndefinedIfNullOrEmpty: true, defValue: 'Codice Art. fornitore'},
                {nsFieldId: 'item_display', mapOnFieldId: 'CodiceValore', setAsUndefinedIfNullOrEmpty: true, defValue: 'Generic Item'},
                {nsFieldId: 'description', mapOnFieldId: 'Descrizione', setAsUndefinedIfNullOrEmpty: true, defValue: 'Generic Item Description'}, // forse è più corretto 'item_display'
                {nsFieldId: 'quantity', mapOnFieldId: 'Quantita', formatAs: 'FloatNumber', defValue: 1},
                {nsFieldId: 'units_display', mapOnFieldId: 'UnitaMisura', setAsUndefinedIfNullOrEmpty: true},
                {nsFieldId: 'custcol_mtk_competence_start', mapOnFieldId: 'DataInizioPeriodo'},
                {nsFieldId: 'custcol_mtk_competence_end', mapOnFieldId: 'DataFinePeriodo'},
                {nsFieldId: 'rate', mapOnFieldId: 'PrezzoUnitario', formatAs: 'FloatNumber'},
                {nsFieldId: null, mapOnFieldId: '_ScontoMaggiorazione_Importo', defValue: 0}, // da mappare dopo ricerca con amount Discount
                {nsFieldId: 'amount', mapOnFieldId: 'PrezzoTotale', formatAs: 'FloatNumber'},
                {nsFieldId: 'taxrate1', mapOnFieldId: 'AliquotaIVA', formatAs: 'FloatNumber'}, // da Parsare
                {nsFieldId: null, mapOnFieldId: 'Natura', setAsUndefinedIfNullOrEmpty: true}, // da estrarre da ricerca su tax codes
                //{nsFieldId: null, mapOnFieldId: 'RiferimentoAmministrazione'}, // da capire con Fabio Rosso cosa mappare in questo campo oppure da rimuovere
                {nsFieldId: null, mapOnFieldId: 'AltriDatiGestionali'},
                {nsFieldId: 'tax1amt', mapOnFieldId: 'TaxAmount', formatAs: 'FloatNumber'},
                {nsFieldId: 'grossamt', mapOnFieldId: '_PrezzoTotaleConIVA', formatAs: 'FloatNumber'},
                {nsFieldId: 'custcol_il_ei_is_stamp', mapOnFieldId: '_isStamp'},
                {nsFieldId: 'custcol_il_ei_spesa_accessoria', mapOnFieldId: '_isSpesaAccessoria'},
                {nsFieldId: 'custcol_il_ei_is_premio', mapOnFieldId: '_isPremio'},
                {nsFieldId: 'custcol_il_ei_is_abbuono', mapOnFieldId: '_isAbbuono'},
                {nsFieldId: 'custcol_4601_witaxapplies', mapOnFieldId: '_IsWHTLine', formatAs: 'Boolean'},
                {nsFieldId: 'custcol_4601_witaxline', mapOnFieldId: '_IsWHTtaxLine', formatAs: 'Boolean'},
                // AA: aggiungo il mio campo custom nella mappatura della sublist:
                {nsFieldId: 'custcol_ccs_valuta_sapi', mapOnFieldId: 'custcol_ccs_valuta_sapi', formatAs: 'FloatNumber'}

            ];

            nlapiLogExecution('DEBUG', 'LocalConfig in _getItemsSublistConfig', JSON.stringify(LocalConfig));

            if (LocalConfig) {
                if (typeof LocalConfig.overridedFields != 'undefined') {
                    if (typeof LocalConfig.OverrideRiferimentoNumeroLinea_DDT != 'undefined') {
                        if (LocalConfig.OverrideRiferimentoNumeroLinea_DDT) {
                            if (LocalConfig.overridedFields.IdFieldRiferimentoNumeroLinea_DDT) {
                                ItemsSublistConfig.push({
                                    nsFieldId: LocalConfig.overridedFields.IdFieldRiferimentoNumeroLinea_DDT,
                                    mapOnFieldId: 'IdFieldRiferimentoNumeroLinea_DDT'
                                });
                            }
                        }
                    }
                }
            }

            if (cassaPrevidenzaIsEnabled) {
                if (cassaPrevidenzaConfig.tipoCassa) {
                    ItemsSublistConfig.push({
                        nsFieldId: cassaPrevidenzaConfig.idColFieldPerIsCassaPrevidenzaRow,
                        mapOnFieldId: '_isCassaPrevidenzaRow',
                        formatAs: 'Boolean'
                    });
                    ItemsSublistConfig.push({
                        nsFieldId: cassaPrevidenzaConfig.idColFieldPerIsSubjectToCassaRow,
                        mapOnFieldId: '_isSubjectToCassaPrevidenzaRow',
                        formatAs: 'Boolean'
                    });
                }
            }

            if (LocalConfig) {
                if (LocalConfig.centroDiCostoInAltriDatiGestionali) {
                    if (typeof LocalConfig.IdFieldCentroDiCostoInAltriDatiGestionali != 'undefined') {
                        ItemsSublistConfig.push({
                            nsFieldId: LocalConfig.IdFieldCentroDiCostoInAltriDatiGestionali,
                            mapOnFieldId: '_CentroDiCosto'
                        });
                    }
                }
            }

            return ItemsSublistConfig;
        };
        var _getBillableItemsSublistConfig = function () {
            return [
                {nsFieldId: 'item', mapOnFieldId: '_ItemId', formatAs: 'IntNumber'},
                {nsFieldId: 'lineuniquekey', mapOnFieldId: '_LineUniqueKey'},
                {nsFieldId: 'taxcode', mapOnFieldId: '_TaxCodeId', formatAs: 'IntNumber', defValue: -1},
                {nsFieldId: 'taxcode', mapOnFieldId: '_TaxCodeName', getText: true},
                {nsFieldId: 'line', mapOnFieldId: '_LineId', formatAs: 'IntNumber'}, // da mappare dopo ricerca con line uniqueId
                {nsFieldId: 'UndefinedNodeAsDefault', mapOnFieldId: 'TipoCessionePrestazione', setAsUndefinedIfNullOrEmpty: true},
                {nsFieldId: null, mapOnFieldId: 'CodiceTipo', setAsUndefinedIfNullOrEmpty: true, defValue: 'Codice Art. fornitore'},
                {nsFieldId: 'item_display', mapOnFieldId: 'CodiceValore', setAsUndefinedIfNullOrEmpty: true, defValue: 'Billable Item'},
                {nsFieldId: 'memo', mapOnFieldId: 'Descrizione', setAsUndefinedIfNullOrEmpty: true, defValue: 'Billable Item Description'}, // forse è più corretto 'item_display'
                {nsFieldId: 'itemcostcount', mapOnFieldId: 'Quantita', formatAs: 'FloatNumber', defValue: 1},
                {nsFieldId: 'unitdisp', mapOnFieldId: 'UnitaMisura', setAsUndefinedIfNullOrEmpty: true},
                {nsFieldId: 'custcol_mtk_competence_start', mapOnFieldId: 'DataInizioPeriodo'},
                {nsFieldId: 'custcol_mtk_competence_end', mapOnFieldId: 'DataFinePeriodo'},
                {nsFieldId: 'cost', mapOnFieldId: 'PrezzoUnitario', formatAs: 'FloatNumber'},
                {nsFieldId: null, mapOnFieldId: '_ScontoMaggiorazione_Importo'}, // da mappare dopo ricerca con amount Discount
                {nsFieldId: 'amount', mapOnFieldId: 'PrezzoTotale', formatAs: 'FloatNumber'},
                {nsFieldId: 'taxrate1', mapOnFieldId: 'AliquotaIVA', formatAs: 'FloatNumber'}, // da Parsare
                {nsFieldId: null, mapOnFieldId: 'Natura', setAsUndefinedIfNullOrEmpty: true}, // da estrarre da ricerca su tax codes
                //{nsFieldId: null, mapOnFieldId: 'RiferimentoAmministrazione'}, // da estrarre da ricerca su tax codes
                {nsFieldId: null, mapOnFieldId: 'AltriDatiGestionali'},
                {nsFieldId: 'tax1amt', mapOnFieldId: 'TaxAmount', formatAs: 'FloatNumber'},
                {nsFieldId: 'grossamt', mapOnFieldId: '_PrezzoTotaleConIVA', formatAs: 'FloatNumber'},
                {nsFieldId: 'custcol_4601_witaxapplies', mapOnFieldId: '_IsWHTLine', formatAs: 'Boolean'},
                {nsFieldId: 'apply', mapOnFieldId: '_IsApplied', formatAs: 'Boolean'}
            ];
        };
        var _getBillableExpensesSublistConfig = function () {
            return [
                {nsFieldId: null, mapOnFieldId: '_ItemId', formatAs: 'IntNumber', defValue: -1},
                {nsFieldId: 'lineuniquekey', mapOnFieldId: '_LineUniqueKey'},
                {nsFieldId: 'taxcode', mapOnFieldId: '_TaxCodeId', formatAs: 'IntNumber'},
                {nsFieldId: 'taxcode', mapOnFieldId: '_TaxCodeName', getText: true},
                {nsFieldId: 'line', mapOnFieldId: '_LineId', formatAs: 'IntNumber'}, // da mappare dopo ricerca con line uniqueId
                {nsFieldId: 'UndefinedNodeAsDefault', mapOnFieldId: 'TipoCessionePrestazione', setAsUndefinedIfNullOrEmpty: true},
                {nsFieldId: null, mapOnFieldId: 'CodiceTipo', setAsUndefinedIfNullOrEmpty: true, defValue: 'Codice Art. fornitore'},
                {nsFieldId: 'item_display', mapOnFieldId: 'CodiceValore', setAsUndefinedIfNullOrEmpty: true, defValue: 'Billable Expense'},
                {nsFieldId: 'memo', mapOnFieldId: 'Descrizione', setAsUndefinedIfNullOrEmpty: true, defValue: 'Billable Expense Description'}, // forse è più corretto 'item_display'
                {nsFieldId: 'UnmappedQty', mapOnFieldId: 'Quantita', formatAs: 'FloatNumber', defValue: 1},
                {nsFieldId: null, mapOnFieldId: 'UnitaMisura', setAsUndefinedIfNullOrEmpty: true},
                {nsFieldId: 'custcol_mtk_competence_start', mapOnFieldId: 'DataInizioPeriodo'},
                {nsFieldId: 'custcol_mtk_competence_end', mapOnFieldId: 'DataFinePeriodo'},
                {nsFieldId: 'UnmappedRate', mapOnFieldId: 'PrezzoUnitario', formatAs: 'FloatNumber'},
                {nsFieldId: null, mapOnFieldId: '_ScontoMaggiorazione_Importo'}, // da mappare dopo ricerca con amount Discount
                {nsFieldId: 'amount', mapOnFieldId: 'PrezzoTotale', formatAs: 'FloatNumber'},
                {nsFieldId: 'taxrate1', mapOnFieldId: 'AliquotaIVA', formatAs: 'FloatNumber'}, // da Parsare
                {nsFieldId: null, mapOnFieldId: 'Natura', setAsUndefinedIfNullOrEmpty: true}, // da estrarre da ricerca su tax codes
                //{nsFieldId: null, mapOnFieldId: 'RiferimentoAmministrazione'}, // da estrarre da ricerca su tax codes
                {nsFieldId: null, mapOnFieldId: 'AltriDatiGestionali'},
                {nsFieldId: 'tax1amt', mapOnFieldId: 'TaxAmount', formatAs: 'FloatNumber'},
                {nsFieldId: 'grossamt', mapOnFieldId: '_PrezzoTotaleConIVA', formatAs: 'FloatNumber'},
                {nsFieldId: 'custcol_4601_witaxapplies', mapOnFieldId: '_IsWHTLine', formatAs: 'Boolean'},
                {nsFieldId: 'apply', mapOnFieldId: '_IsApplied', formatAs: 'Boolean'}
            ];
        };
        var _getBillableTimeSublistConfig = function () {
            return [
                {nsFieldId: 'item', mapOnFieldId: '_ItemId', formatAs: 'IntNumber'},
                {nsFieldId: 'lineuniquekey', mapOnFieldId: '_LineUniqueKey'},
                {nsFieldId: 'taxcode', mapOnFieldId: '_TaxCodeId', formatAs: 'IntNumber', defValue: -1},
                {nsFieldId: 'taxcode', mapOnFieldId: '_TaxCodeName', getText: true},
                {nsFieldId: 'line', mapOnFieldId: '_LineId', formatAs: 'IntNumber'}, // da mappare dopo ricerca con line uniqueId
                {nsFieldId: 'UndefinedNodeAsDefault', mapOnFieldId: 'TipoCessionePrestazione', setAsUndefinedIfNullOrEmpty: true},
                {nsFieldId: null, mapOnFieldId: 'CodiceTipo', setAsUndefinedIfNullOrEmpty: true, defValue: 'Codice Art. fornitore'},
                {nsFieldId: 'item_display', mapOnFieldId: 'CodiceValore', setAsUndefinedIfNullOrEmpty: true, defValue: 'Billable Time'},
                {nsFieldId: 'memo', mapOnFieldId: 'Descrizione', setAsUndefinedIfNullOrEmpty: true, defValue: 'Billable Time Description'}, // forse è più corretto 'item_display'
                {nsFieldId: 'quantity', mapOnFieldId: 'Quantita', formatAs: 'FloatNumber', defValue: 1},
                {nsFieldId: null, mapOnFieldId: 'UnitaMisura', setAsUndefinedIfNullOrEmpty: true},
                {nsFieldId: 'custcol_mtk_competence_start', mapOnFieldId: 'DataInizioPeriodo'},
                {nsFieldId: 'custcol_mtk_competence_end', mapOnFieldId: 'DataFinePeriodo'},
                {nsFieldId: 'rate', mapOnFieldId: 'PrezzoUnitario', formatAs: 'FloatNumber'},
                {nsFieldId: null, mapOnFieldId: '_ScontoMaggiorazione_Importo'}, // da mappare dopo ricerca con amount Discount
                {nsFieldId: 'amount', mapOnFieldId: 'PrezzoTotale', formatAs: 'FloatNumber'},
                {nsFieldId: 'taxrate1', mapOnFieldId: 'AliquotaIVA', formatAs: 'FloatNumber'}, // da Parsare
                {nsFieldId: null, mapOnFieldId: 'Natura', setAsUndefinedIfNullOrEmpty: true}, // da estrarre da ricerca su tax codes
                //{nsFieldId: null, mapOnFieldId: 'RiferimentoAmministrazione'}, // da estrarre da ricerca su tax codes
                {nsFieldId: null, mapOnFieldId: 'AltriDatiGestionali'},
                {nsFieldId: 'tax1amt', mapOnFieldId: 'TaxAmount', formatAs: 'FloatNumber'},
                {nsFieldId: 'grossamt', mapOnFieldId: '_PrezzoTotaleConIVA', formatAs: 'FloatNumber'},
                {nsFieldId: 'custcol_4601_witaxapplies', mapOnFieldId: '_IsWHTLine', formatAs: 'Boolean'},
                {nsFieldId: 'apply', mapOnFieldId: '_IsApplied', formatAs: 'Boolean'}
            ];
        };
        // ++++++++ FUNZIONI DI MAPPATURA SUBLISTS

        // ******** FUNZIONI ESTRAZIONE VALORI SUBLIST DI UNA TRANSAZIONE
        // creare una funzione che dato l'ID di una sublist, restituisca un array di linee
        // che comprendono i valori di:
        // - item,
        // - descrizione
        // - quantità
        // - prezzo unitario
        // - prezzo totale
        // - aliquota IVA
        // - tax code ID
        // - valore ritenuta
        // - item type: var itemType = invoiceOrCashSaleRec.getLineItemValue('item', 'itemtype', iCount_line);
        var _getItemsLinesFromSublistId = function (TransactionRecord, currentSublistId, FieldsToExtract) {

            var Lines = [];
            if (FieldsToExtract.length == 0) {
                Lines = SublistUtil.getSublist(TransactionRecord, currentSublistId);
            } else {
                var totalLineCount = TransactionRecord.getLineItemCount(currentSublistId);

                for (var iCount_Lines = 1; iCount_Lines <= totalLineCount; iCount_Lines++) {
                    var LineObj = {};
                    for (var iCountFieldsToExtract = 0; iCountFieldsToExtract < FieldsToExtract.length; iCountFieldsToExtract++) {
                        if (!FieldsToExtract[iCountFieldsToExtract].getText) {
                            if (FieldsToExtract[iCountFieldsToExtract].nsFieldId) {

                                if (FieldsToExtract[iCountFieldsToExtract].mapOnFieldId == 'Descrizione') {
                                    var debugDescrizione = 1;
                                }

                                if (FieldsToExtract[iCountFieldsToExtract].mapOnFieldId == '_isCassaPrevidenzaRow') {
                                    var debugCassa = 1;
                                }

                                if (FieldsToExtract[iCountFieldsToExtract].mapOnFieldId == '_isSubjectToCassaPrevidenzaRow') {
                                    var debugSubjectToCassa = 1;
                                }

                                LineObj[FieldsToExtract[iCountFieldsToExtract].mapOnFieldId] = TransactionRecord.getLineItemValue(currentSublistId, FieldsToExtract[iCountFieldsToExtract].nsFieldId, iCount_Lines);
                                if (FieldsToExtract[iCountFieldsToExtract].formatAs) {
                                    if (FieldsToExtract[iCountFieldsToExtract].formatAs == 'IntNumber') {
                                        LineObj[FieldsToExtract[iCountFieldsToExtract].mapOnFieldId] = parseInt(LineObj[FieldsToExtract[iCountFieldsToExtract].mapOnFieldId], 10);

                                        if (isNaN(LineObj[FieldsToExtract[iCountFieldsToExtract].mapOnFieldId])) {
                                            var debugHere = 1
                                            LineObj[FieldsToExtract[iCountFieldsToExtract].mapOnFieldId] = 0;
                                        }
                                    }

                                    if (FieldsToExtract[iCountFieldsToExtract].formatAs == 'FloatNumber') {
                                        LineObj[FieldsToExtract[iCountFieldsToExtract].mapOnFieldId] = parseFloat(LineObj[FieldsToExtract[iCountFieldsToExtract].mapOnFieldId]);

                                        if (isNaN(LineObj[FieldsToExtract[iCountFieldsToExtract].mapOnFieldId])) {
                                            var debugHere = 1
                                            LineObj[FieldsToExtract[iCountFieldsToExtract].mapOnFieldId] = 0;
                                        }
                                    }

                                    if (FieldsToExtract[iCountFieldsToExtract].formatAs == 'Boolean') {
                                        LineObj[FieldsToExtract[iCountFieldsToExtract].mapOnFieldId] = LineObj[FieldsToExtract[iCountFieldsToExtract].mapOnFieldId] == 'T';
                                    }
                                }
                            } else {
                                if (isDebugGlobal) {
                                    LineObj[FieldsToExtract[iCountFieldsToExtract].mapOnFieldId] = 'UNMAPPED';
                                }

                            }
                        } else {
                            if (FieldsToExtract[iCountFieldsToExtract].nsFieldId) {
                                LineObj[FieldsToExtract[iCountFieldsToExtract].mapOnFieldId] = TransactionRecord.getLineItemText(currentSublistId, FieldsToExtract[iCountFieldsToExtract].nsFieldId, iCount_Lines);
                            } else {
                                if (isDebugGlobal) {
                                    LineObj[FieldsToExtract[iCountFieldsToExtract].mapOnFieldId] = 'UNMAPPED';
                                }
                            }
                        }

                        if (FieldsToExtract[iCountFieldsToExtract].defValue && !LineObj[FieldsToExtract[iCountFieldsToExtract].mapOnFieldId]) {
                            LineObj[FieldsToExtract[iCountFieldsToExtract].mapOnFieldId] = FieldsToExtract[iCountFieldsToExtract].defValue;
                        }

                        if (FieldsToExtract[iCountFieldsToExtract].setAsUndefinedIfNullOrEmpty) {
                            if (LineObj[FieldsToExtract[iCountFieldsToExtract].mapOnFieldId] == null || LineObj[FieldsToExtract[iCountFieldsToExtract].mapOnFieldId] == '') {
                                LineObj[FieldsToExtract[iCountFieldsToExtract].mapOnFieldId] = undefined;
                                delete LineObj[FieldsToExtract[iCountFieldsToExtract].mapOnFieldId];
                            }
                        }

                    }
                    Lines.push(LineObj);
                }
            }

            return Lines
        };
        // ++++++++ FUNZIONI ESTRAZIONE VALORI SUBLIST DI UNA TRANSAZIONE

        // ******** FUNZIONI AGGIUNTA DATI DA RICERCA SU TRANSAZIONE
        var _addTransactionNotAvailableDataFromTransactionSrc = function (SublistLines, transactionDetailsSrch, FieldsToGetFromSrc) {
            var transactionDetailsSrch_indexBy = _.indexBy(transactionDetailsSrch, 'lineuniquekey');

            //nlapiLogExecution('AUDIT','core _addTransactionNotAvailableDataFromTransactionSrc', 'transactionDetailsSrch_indexBy: ' + JSON.stringify(transactionDetailsSrch_indexBy));

            _.each(SublistLines, function (SublistLine) {
                var lineuniquekey = SublistLine._LineUniqueKey;

                //nlapiLogExecution('AUDIT','core _addTransactionNotAvailableDataFromTransactionSrc', 'lineuniquekey: ' + lineuniquekey);

                if (typeof transactionDetailsSrch_indexBy[lineuniquekey] != 'undefined') {

                    //nlapiLogExecution('AUDIT','core _addTransactionNotAvailableDataFromTransactionSrc', 'Adding data');

                    var TransactionNotAvailableData = transactionDetailsSrch_indexBy[lineuniquekey];

                    for (var iCountFieldsToGetFromSrc = 0; iCountFieldsToGetFromSrc < FieldsToGetFromSrc.length; iCountFieldsToGetFromSrc++) {
                        SublistLine[FieldsToGetFromSrc[iCountFieldsToGetFromSrc].mapOnFieldId] = TransactionNotAvailableData[FieldsToGetFromSrc[iCountFieldsToGetFromSrc].nsFieldId];

                        if (FieldsToGetFromSrc[iCountFieldsToGetFromSrc].formatAs) {
                            if (FieldsToGetFromSrc[iCountFieldsToGetFromSrc].formatAs == 'IntNumber') {
                                SublistLine[FieldsToGetFromSrc[iCountFieldsToGetFromSrc].mapOnFieldId] = parseInt(SublistLine[FieldsToGetFromSrc[iCountFieldsToGetFromSrc].mapOnFieldId], 10);

                                if (isNaN(SublistLine[FieldsToGetFromSrc[iCountFieldsToGetFromSrc].mapOnFieldId])) {
                                    var debugHere = 1
                                    SublistLine[FieldsToGetFromSrc[iCountFieldsToGetFromSrc].mapOnFieldId] = 0;
                                }
                            }

                            if (FieldsToGetFromSrc[iCountFieldsToGetFromSrc].formatAs == 'FloatNumber') {
                                SublistLine[FieldsToGetFromSrc[iCountFieldsToGetFromSrc].mapOnFieldId] = parseFloat(SublistLine[FieldsToGetFromSrc[iCountFieldsToGetFromSrc].mapOnFieldId]);

                                if (isNaN(SublistLine[FieldsToGetFromSrc[iCountFieldsToGetFromSrc].mapOnFieldId])) {
                                    var debugHere = 1
                                    SublistLine[FieldsToGetFromSrc[iCountFieldsToGetFromSrc].mapOnFieldId] = 0;
                                }
                            }

                            if (FieldsToGetFromSrc[iCountFieldsToGetFromSrc].formatAs == 'Boolean') {
                                SublistLine[FieldsToGetFromSrc[iCountFieldsToGetFromSrc].mapOnFieldId] = SublistLine[FieldsToGetFromSrc[iCountFieldsToGetFromSrc].mapOnFieldId] == 'T';
                            }
                        }

                        if (FieldsToGetFromSrc[iCountFieldsToGetFromSrc].evaluateByCallback) {
                            SublistLine[FieldsToGetFromSrc[iCountFieldsToGetFromSrc].mapOnFieldId] = FieldsToGetFromSrc[iCountFieldsToGetFromSrc].evaluateByCallback(SublistLine)
                        }
                    }
                }
            });

            return SublistLines;
        };
        // ++++++++ FUNZIONI AGGIUNTA DATI DA RICERCA SU TRANSAZIONE

        // ******** FUNZIONE CORE PER DETERMINAZIONE TIPO LINEE, RIMOZIONE LINEE NON UTILI, CALCOLO CAMPI MANCANTI
        var _addTransactionLineTypeData_RemoveUselessLines_EvaluateMissingMandatoryFields = function (SublistLines, transactionRecord) {

            var SublistLinesToConsider = [];

            var is2022Einv = false;
            try {
                var tranDate = transactionRecord.getFieldValue('trandate');
                tranDate = nlapiStringToDate(tranDate);
                var tranYear = tranDate.getFullYear();
                is2022Einv = tranYear > 2021;
            }catch(exc){
                nlapiLogExecution('ERROR', 'isEinv2022', 'An error occured while get transaction date - exc: ' + exc.toString());
            }

            var exchangeRate = transactionRecord.getFieldValue('exchangerate');
            var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') === 'T');
            var currentSublistLine;
            for (var iCountSublistLines = 0; iCountSublistLines < SublistLines.length; iCountSublistLines++) {
                currentSublistLine = SublistLines[iCountSublistLines];
                currentSublistLine._isTestataOrCorpoDiscount = false; // gestito
                currentSublistLine._isRowDiscountOrMarkup = false; // gestito
                currentSublistLine._isBolloRow = currentSublistLine._isStamp == 'T' ? true : false;
                currentSublistLine._isSpesaAccessorieRow = currentSublistLine._isSpesaAccessoria == 'T' ? true : false;
                currentSublistLine._isPremioRow = currentSublistLine._isPremio == 'T' ? true : false;
                currentSublistLine._isAbbuonoRow = currentSublistLine._isAbbuono == 'T' ? true : false;
                currentSublistLine._isHandlingCostRow = false; // messo to do poco sotto
                currentSublistLine._isShipppingRow = false; // messo to do poco sotto
                currentSublistLine._isItemRow = false; // gestito
                currentSublistLine._IsWHTtaxLine = currentSublistLine._IsWHTtaxLine; // gestito
                currentSublistLine._ScontoMaggiorazione_Importo = 0;
                currentSublistLine._EvaluedAmount = 0;
                currentSublistLine._ScontoMaggiorazione_Tipo = 'NESSUNO';
                currentSublistLine._ActualAndStoredAmountDifference = 0;

                // Gestire i casi di Markup (anche negativi quindi discounts) / discount (anche positivi quindi markup)/ premi / abbuoni
                // da indicazioni di Fabio Rosso
                // I markup vengono gestiti come righe normali
                // le credit memo che contengono sconti e/o markups diamo errore

                if (currentSublistLine._ItemType == 'Discount') {

                    if (transactionTypeInternal == 'creditmemo') {
                        throw 'Utilizzo un item di tipo sconto in una Credit Memo non consentito. Rimuoverlo per proseguire'
                    }

                    currentSublistLine._isTestataOrCorpoDiscount = true;
                    currentSublistLine.TipoCessionePrestazione = 'SC';
                } else {
                    if (currentSublistLine._isSpesaAccessorieRow) {
                        currentSublistLine.TipoCessionePrestazione = 'AC';
                    } else {

                        if (currentSublistLine._isAbbuonoRow) {
                            currentSublistLine.TipoCessionePrestazione = 'AB';
                        } else {
                            if (currentSublistLine._isPremioRow) {
                                currentSublistLine.TipoCessionePrestazione = 'PR';
                            }
                        }

                        if (currentSublistLine._ItemType == 'Markup') {
                            if (transactionTypeInternal == 'creditmemo') {
                                throw 'Utilizzo un item di tipo Markup in una Credit Memo non consentito. Rimuoverlo per proseguire'
                            }
                        }

                    }
                }

                // dato che il rate in caso di sconto indica la percentuale di sconto, (10) annulliamo il valore di rate
                if (currentSublistLine._isTestataOrCorpoDiscount || currentSublistLine._ItemType == 'Markup') {
                    currentSublistLine.PrezzoUnitario = null;
                }

                if (!currentSublistLine.PrezzoUnitario) {
                    //if 2022
                    if(is2022Einv) {
                        var tempPrezzoTotale = currentSublistLine.PrezzoTotale * parseFloat(exchangeRate);
                        currentSublistLine.PrezzoUnitario = tempPrezzoTotale / currentSublistLine.Quantita;
                    }else{
                        currentSublistLine.PrezzoUnitario = currentSublistLine.PrezzoTotale / currentSublistLine.Quantita;
                    }//end if 2022
                    currentSublistLine.PrezzoUnitario = round_number(currentSublistLine.PrezzoUnitario,8);
                }else{
                    //if 2022
                    if(is2022Einv) {
                        var tempPrezzoUnitario = currentSublistLine.PrezzoUnitario * parseFloat(exchangeRate);
                        currentSublistLine.PrezzoUnitario = round_number(tempPrezzoUnitario, 8);
                    }
                    //end if 2022
                }

                //if 2022
                if(is2022Einv) {
                    var tempPrezzoTotale = currentSublistLine.PrezzoTotale * parseFloat(exchangeRate);
                    currentSublistLine.PrezzoTotale = round_number(tempPrezzoTotale, 8);
                }
                //end if 2022

                // a questo punto, avendo sicuramente:
                // - la quantity (messa di default a 1 se non valorizzato)
                // - il rate (se è vuoto, viene calcolato righe sopra)
                // - calcolo l'amount reale della linea, con obiettivo di capire se ci siano stati:
                //    - arrotondamenti (matematica standard su carta / integrazioni con scorporo IVA)
                //    - o sconti in linea (la differenza tra amount calcolato e amount effettivo è più grande di un possibile arrotondamento
                currentSublistLine._EvaluedAmount = currentSublistLine.Quantita * currentSublistLine.PrezzoUnitario;

                // se amount calcolato e amount memorizzato sono diversi
                if (currentSublistLine._EvaluedAmount != currentSublistLine.PrezzoTotale) {

                    currentSublistLine._ActualAndStoredAmountDifference = currentSublistLine.PrezzoTotale - currentSublistLine._EvaluedAmount;


                    // se la loro differenza è > del valore che riteniamo il massimo arrotondamento possibile
                    // (trattato poi in algoritmo ad hoc di confronto con tax lines di GL impact)
                    // allora è uno sconto in riga
                    if (Math.abs(currentSublistLine._ActualAndStoredAmountDifference) > SogliaPossibileArrotondamento_ScontiRiga) {
                        currentSublistLine._ScontoMaggiorazione_Importo = Math.abs(currentSublistLine._ActualAndStoredAmountDifference);

                        if (currentSublistLine._EvaluedAmount > currentSublistLine.PrezzoTotale) {
                            currentSublistLine._ScontoMaggiorazione_Tipo = 'SC';
                            currentSublistLine._ScontoMaggiorazione_Percentuale = (currentSublistLine._EvaluedAmount - currentSublistLine.PrezzoTotale) / currentSublistLine._EvaluedAmount * 100;
                        } else {
                            currentSublistLine._ScontoMaggiorazione_Tipo = 'MG';
                            currentSublistLine._ScontoMaggiorazione_Percentuale = (currentSublistLine.PrezzoTotale - currentSublistLine._EvaluedAmount) / currentSublistLine._EvaluedAmount * 100;
                        }

                        currentSublistLine._isRowDiscountOrMarkup = true;
                    } else {
                        // TODO in questo caso, è un arrotondamento di linea? Non gestibile fino a quando funzionalmente non verranno
                        // compresi e censiti tutti i casi
                    }


                }

                if (typeof currentSublistLine._IsApplied != 'undefined') {
                    if (!currentSublistLine._IsApplied) {
                        continue;
                    }
                }

                var prezzoTotaleParsed = !isNaN(parseFloat(currentSublistLine.PrezzoTotale)) ? parseFloat(currentSublistLine.PrezzoTotale) : 0;

                // nlapiLogExecution('DEBUG', 'ImponibileCassa - currentSublistLine.PrezzoTotale', "PrezzoTotale: " + currentSublistLine.PrezzoTotale);
                // nlapiLogExecution('DEBUG', 'ImponibileCassa - typeof currentSublistLine.PrezzoTotale', typeof currentSublistLine.PrezzoTotale);
                nlapiLogExecution('DEBUG', 'ImponibileCassa - prezzoTotaleParsed', "prezzoTotaleParsed: " + prezzoTotaleParsed);
                nlapiLogExecution('DEBUG', 'ImponibileCassa - typeof prezzoTotaleParsed', typeof prezzoTotaleParsed);

                if (!cassaPrevidenzaWorkInNegative) {
                    if (currentSublistLine._isSubjectToCassaPrevidenzaRow) {
                        _CassaPrevidenza.TipoCassa = cassaPrevidenzaConfig.tipoCassa;
                        _CassaPrevidenza.AlCassa = cassaPrevidenzaConfig.AlCassa;
                        _CassaPrevidenza.ImportoContributoCassa = 0;
                        _CassaPrevidenza.ImponibileCassa = parseFloat(_CassaPrevidenza.ImponibileCassa) + parseFloat(prezzoTotaleParsed);
                        _CassaPrevidenza.AliquotaIVA = currentSublistLine.AliquotaIVA;
                    }

                    if (currentSublistLine._isCassaPrevidenzaRow) {
                        _CassaPrevidenza.ImportoContributoCassa = prezzoTotaleParsed;
                    }

                } else {
                    if (!currentSublistLine._isSubjectToCassaPrevidenzaRow && !currentSublistLine._isCassaPrevidenzaRow) {
                        _CassaPrevidenza.TipoCassa = cassaPrevidenzaConfig.tipoCassa;
                        _CassaPrevidenza.AlCassa = cassaPrevidenzaConfig.AlCassa;
                        _CassaPrevidenza.ImportoContributoCassa = 0;
                        _CassaPrevidenza.ImponibileCassa = parseFloat(_CassaPrevidenza.ImponibileCassa) + parseFloat(prezzoTotaleParsed);
                        _CassaPrevidenza.AliquotaIVA = currentSublistLine.AliquotaIVA;
                    }

                    if (currentSublistLine._isCassaPrevidenzaRow) {
                        _CassaPrevidenza.ImportoContributoCassa = prezzoTotaleParsed;
                    }
                }


                if (currentSublistLine._IsWHTtaxLine) {
                    __WHTAmount = !isNaN(parseFloat(currentSublistLine.PrezzoTotale)) ? parseFloat(currentSublistLine.PrezzoTotale).toFixed(2) : 0;
                    __WHTAmount = Math.abs(__WHTAmount);
                }

                if (currentSublistLine._ItemType != 'Description' && currentSublistLine._ItemType != 'Subtotal' && currentSublistLine._ItemType != 'TaxItem' && !currentSublistLine._IsWHTtaxLine) {
                    if (!currentSublistLine._isTestataOrCorpoDiscount &&
                        !currentSublistLine._isBolloRow &&
                        !currentSublistLine._isHandlingCostRow &&
                        !currentSublistLine._isShipppingRow &&
                        !currentSublistLine._isSpesaAccessorieRow) {
                        currentSublistLine._isItemRow = true;
                    }

                    SublistLinesToConsider.push(currentSublistLine);
                }
            }

            return SublistLinesToConsider;
        };

        // ++++++++ FUNZIONE CORE PER DETERMINAZIONE TIPO LINEE, RIMOZIONE LINEE NON UTILI, CALCOLO CAMPI MANCANTI

        // ******** FUNZIONI PER IL CALCOLO DI SHIPPING / HANDLING COSTS
        var _addHandlingCostInDatiRiepilogo = function (DatiRiepilogo, DatiGeneraliDocumento, exchangeRate) {

            var CurrentTaxCodeAliquota = parseFloat(DatiGeneraliDocumento._HandlingAliquota);
            var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');

            var is2022Einv = false;
            try {
                var tranYear = parseInt(DatiGeneraliDocumento.Data.split('-')[0], 10);
                is2022Einv = tranYear > 2021;
            }catch(exc){
                nlapiLogExecution('ERROR', 'isEinv2022', 'An error occured while get transaction date - exc: ' + exc.toString());
            }

            var RiepilogoIvaKey = _getRiepilogoIvaKeyFromCurrentLine(CurrentTaxCodeAliquota, DatiGeneraliDocumento._HandlingTaxCodeNaturaID);

            if (typeof DatiRiepilogo[RiepilogoIvaKey] == 'undefined') {
                DatiRiepilogo[RiepilogoIvaKey] = {};
                DatiRiepilogo[RiepilogoIvaKey].taxCodeAliquota = CurrentTaxCodeAliquota;
                if (DatiGeneraliDocumento._HandlingTaxCodeNatura) {
                    DatiRiepilogo[RiepilogoIvaKey].Natura = DatiGeneraliDocumento._HandlingTaxCodeNatura;
                }
                DatiRiepilogo[RiepilogoIvaKey].Imponibile = 0;
                DatiRiepilogo[RiepilogoIvaKey].Imposta = 0;
                DatiRiepilogo[RiepilogoIvaKey].SpeseAccessorie = 0;
                DatiRiepilogo[RiepilogoIvaKey].Arrotondamento = 0;
                DatiRiepilogo[RiepilogoIvaKey]._isCashBasis = DatiGeneraliDocumento._HandlingTaxCodeIsCashBasis;
                DatiRiepilogo[RiepilogoIvaKey]._isSplitPayment = DatiGeneraliDocumento._HandlingTaxCodeIsSplitPayment;
                DatiRiepilogo[RiepilogoIvaKey]._RiepilogoIvaKey = RiepilogoIvaKey;
            }

            var Imposta = DatiGeneraliDocumento._HandlingTaxAmount;
            var Imponibile = DatiGeneraliDocumento._HandlingCost;
            //if 2022
            if(is2022Einv) {
                Imponibile = parseFloat(Imponibile) * parseFloat(exchangeRate);
                Imponibile = parseFloat(Imponibile.toFixed(2));
            }
            //end if 2022
            // aggiungo IVA e imponibile di handling cost a riepilogo IVA
            DatiRiepilogo[RiepilogoIvaKey].SpeseAccessorie += Imponibile;
            DatiRiepilogo[RiepilogoIvaKey].Imponibile += Imponibile;
            DatiRiepilogo[RiepilogoIvaKey].Imposta += Imposta;
        };
        var _addShippingCostInDatiRiepilogo = function (DatiRiepilogo, DatiGeneraliDocumento, exchangeRate) {

            var CurrentTaxCodeAliquota = parseFloat(DatiGeneraliDocumento._ShippingAliquota);
            var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');

            var is2022Einv = false;
            try {
                var tranYear = parseInt(DatiGeneraliDocumento.Data.split('-')[0], 10);
                is2022Einv = tranYear > 2021;
            }catch(exc){
                nlapiLogExecution('ERROR', 'isEinv2022', 'An error occured while get transaction date - exc: ' + exc.toString());
            }
            var RiepilogoIvaKey = _getRiepilogoIvaKeyFromCurrentLine(CurrentTaxCodeAliquota, DatiGeneraliDocumento._ShippingTaxCodeNatura);

            if (typeof DatiRiepilogo[RiepilogoIvaKey] == 'undefined') {
                DatiRiepilogo[RiepilogoIvaKey] = {};
                DatiRiepilogo[RiepilogoIvaKey].taxCodeAliquota = CurrentTaxCodeAliquota;
                if (DatiGeneraliDocumento._ShippingTaxCodeNatura) {
                    DatiRiepilogo[RiepilogoIvaKey].Natura = DatiGeneraliDocumento._ShippingTaxCodeNatura;
                }

                DatiRiepilogo[RiepilogoIvaKey].Imponibile = 0;
                DatiRiepilogo[RiepilogoIvaKey].Imposta = 0;
                DatiRiepilogo[RiepilogoIvaKey].SpeseAccessorie = 0;
                DatiRiepilogo[RiepilogoIvaKey].Arrotondamento = 0;
                DatiRiepilogo[RiepilogoIvaKey]._isCashBasis = DatiGeneraliDocumento._ShippingTaxCodeIsCashBasis;
                DatiRiepilogo[RiepilogoIvaKey]._isSplitPayment = DatiGeneraliDocumento._ShippingTaxCodeIsSplitPayment;
                DatiRiepilogo[RiepilogoIvaKey]._RiepilogoIvaKey = RiepilogoIvaKey;
            }

            var Imposta = DatiGeneraliDocumento._ShippingTaxAmount;
            var Imponibile = DatiGeneraliDocumento._ShippingCost;

            //if 2022
            if(is2022Einv) {
                Imponibile = parseFloat(Imponibile) * parseFloat(exchangeRate);
                Imponibile = parseFloat(Imponibile.toFixed(2));
            }
            //end if 2022
            // aggiungo il valore dell'IVA dello shipping item al riepilogo IVA
            DatiRiepilogo[RiepilogoIvaKey].Imponibile += Imponibile;
            DatiRiepilogo[RiepilogoIvaKey].Imposta += Imposta;
        };
        // ++++++++ FUNZIONI PER IL CALCOLO DI SHIPPING / HANDLING COSTS

        // ******** FUNZIONE PER CALCOLO DATI RIEPILOGO / IVA
        var _evaluateDatiRiepilogoFromSublist = function (DatiRiepilogo, SublistLines) {

            var CurrentLine;
            var CurrentTaxCodeAliquota;
            nlapiLogExecution('DEBUG', 'SublistLines', JSON.stringify(SublistLines));
            for (var iCountLines = 0; iCountLines < SublistLines.length; iCountLines++) {
                CurrentLine = SublistLines[iCountLines];
                CurrentTaxCodeAliquota = CurrentLine.AliquotaIVA;

                if (typeof CurrentLine._IsApplied != 'undefined') {
                    if (!CurrentLine._IsApplied) {
                        continue;
                    }
                }

                var RiepilogoIvaKey = _getRiepilogoIvaKeyFromCurrentLine(CurrentTaxCodeAliquota, CurrentLine.Natura);
                nlapiLogExecution('DEBUG', 'RiepilogoIvaKey', JSON.stringify(RiepilogoIvaKey));

                if (typeof DatiRiepilogo[RiepilogoIvaKey] == 'undefined') {
                    DatiRiepilogo[RiepilogoIvaKey] = {};
                    DatiRiepilogo[RiepilogoIvaKey].taxCodeAliquota = CurrentTaxCodeAliquota;

                    if (CurrentLine.Natura) {
                        DatiRiepilogo[RiepilogoIvaKey].Natura = CurrentLine.Natura;
                    }
                    DatiRiepilogo[RiepilogoIvaKey].Imponibile = 0;
                    DatiRiepilogo[RiepilogoIvaKey].Imposta = 0;
                    DatiRiepilogo[RiepilogoIvaKey].SpeseAccessorie = 0;
                    DatiRiepilogo[RiepilogoIvaKey].Arrotondamento = 0;
                    DatiRiepilogo[RiepilogoIvaKey]._isSplitPayment = CurrentLine.isSplitPayment;
                    DatiRiepilogo[RiepilogoIvaKey]._isCashBasis = CurrentLine.isCashBasis;
                    DatiRiepilogo[RiepilogoIvaKey]._RiepilogoIvaKey = RiepilogoIvaKey;
                }

                if (CurrentLine._isSpesaAccessorieRow) {
                    DatiRiepilogo[RiepilogoIvaKey].SpeseAccessorie += CurrentLine.PrezzoTotale;
                    DatiRiepilogo[RiepilogoIvaKey].Imponibile += CurrentLine.PrezzoTotale;
                } else {
                    DatiRiepilogo[RiepilogoIvaKey].Imponibile += CurrentLine.PrezzoTotale;
                }
                DatiRiepilogo[RiepilogoIvaKey].Imposta += CurrentLine.TaxAmount;
            }
        };

        var _getEsigibilitaIVA = function (isSplitPayment, isCashBasis, naturaCode) {

            // SplitPayment=N + CashBasis=N allora tagXML= I
            //
            // SplitPayment=N + CashBasis=Y allora tagXML= D
            //
            // SplitPayment=Y + CashBasis=N allora TagXML= S
            //
            // SplitPayment=Y + CashBasis=Y allora TagXML= S come specificato dalla circolare 27/E dell’Ag.Entrate
            //
            // Se [IL] Natura=N6 allora TagXML= I

            var ComposedKey = (isSplitPayment ? 'S-Y' : 'S-N') + '_' + (isCashBasis ? 'C-Y' : 'C-N');

            var esigibilita = "I"
            //nlapiLogExecution('DEBUG', 'EsigibilitaIVA', 'ComposedKey=' + JSON.stringify(ComposedKey));
            switch (ComposedKey) {
                case 'S-N_C-N':
                    esigibilita = "I";
                    break;

                case 'S-N_C-Y':
                    esigibilita = "D";
                    break;

                case 'S-Y_C-N':
                    esigibilita = "S";
                    break;

                case 'S-Y_C-Y':
                    esigibilita = "S";
                    break;
            }

            if (naturaCode == "N6" ||
                naturaCode == "N6.1" ||
                naturaCode == "N6.2" ||
                naturaCode == "N6.3" ||
                naturaCode == "N6.4" ||
                naturaCode == "N6.5" ||
                naturaCode == "N6.6" ||
                naturaCode == "N6.7" ||
                naturaCode == "N6.8" ||
                naturaCode == "N6.9") {
                esigibilita = "I"
            }

            return esigibilita;
        };

        var _getRiepilogoIvaKeyFromCurrentLine = function (AliquotaIVA, Natura) {

            var RiepilogoIvaKey = 'NO';

            if (AliquotaIVA == 0) {
                RiepilogoIvaKey = Natura
            }

            RiepilogoIvaKey = AliquotaIVA + '_' + RiepilogoIvaKey

            return RiepilogoIvaKey;
        }

        // ++++++++ FUNZIONE PER CALCOLO DATI RIEPILOGO

        // ******** FUNZIONE PER RICAVARE INFORMAZIONI BOLLO SE ESISTENTE
        var _getDatiBolloFromItemsSublist = function (ItemsSublist) {
            var CurrentLine;
            var CurrentBollo;
            var CurrentLineBolloRowId;
            var AlreadyFoundBollo = false;
            var AlreadyFoundBolloRowId = false;

            for (var iCountLines = 0; iCountLines < ItemsSublist.length; iCountLines++) {
                CurrentLine = ItemsSublist[iCountLines];
                CurrentLineBolloRowId = CurrentLine.NumeroLinea;
                if (CurrentLine._isBolloRow) {

                    if (!AlreadyFoundBollo) {
                        AlreadyFoundBollo = true;
                        AlreadyFoundBolloRowId = CurrentLineBolloRowId;
                        CurrentBollo = {
                            BolloVirtuale: 'SI',
                            ImportoBollo: CurrentLine.PrezzoTotale
                        }
                    } else {
                        throw 'MULTIPLE BOLLO ROWS FOUND. Found one bollo row on line ' + CurrentLineBolloRowId + ' and another on line ' + AlreadyFoundBolloRowId;
                    }
                }
            }

            return CurrentBollo;
        };
        // ++++++++ FUNZIONE PER RICAVARE INFORMAZIONI BOLLO SE ESISTENTE

        var round_number = function (num, dec) {
            return Math.round(num * Math.pow(10, dec)) / Math.pow(10, dec);
        }

        var _LoadConfigFileIfExistent = function () {

            var config = null;
            try {
                var configStr = TemplateProvider_v2.getTemplateFromName('IL_IE_config.json')
                config = JSON.parse(configStr);
            } catch (exc) {

                //'AUDIT','core _LoadConfigFileIfExistent', 'cant load config: ' + exc.toString());
            }

            return config
        };

        return {
            getDocumentNumericValues: _getDocumentNumericValues,
            LoadConfigFileIfExistent: _LoadConfigFileIfExistent
        }
    }
);

define('IL_EInvoiceModel', ['IL_SequenceNumber', 'IL_EdocumentNumbersExtractor', 'module'],
    function (sequenceNumber, eDocumentNumbersExtractor, module) {

        var result = {};
        result.additionalData = {};
        var extTran;
        var uniqueTransactionLine = {};

        var isGruppoIva = false;

        var accountNumber = nlapiGetContext().getCompany();

        if (accountNumber == '5076993' || accountNumber.indexOf('5076993_') >= 0) {
            //isGruppoIva = true;
        }

        var _getTranObjFromRecord2021 = function (Config, tran, subRec, schedScriptHandler) {
            extTran = tran;
            //TODO: aggiungere checkbox nel fw-config per determinare se la fattura PA è attiva o no
            //var ExcludeHandlingCostLines = false;

            //nlapiLogExecution('DEBUG', '_getTranObjFromRecord', 'START');
            //nlapiLogExecution('AUDIT', '_getTranObjFromRecord', 'Transcation\'s id: ' + tran.transaction.Internalid);
            var currentTransaction;
            if (tran.transaction.TipoDocumento == 'CustInvc') {
                currentTransaction = nlapiLoadRecord('invoice', tran.transaction.Internalid);
            } else {
                currentTransaction = nlapiLoadRecord('creditmemo', tran.transaction.Internalid);
            }

            var isDebug = false;

            var OverrideRiferimentoNumeroLinea = false;
            var OverrideNumItem = false;
            var OverrideRiferimentoAmministrazione = false;
            var OverrideRiferimentoNumeroLinea_DDT = false;

            var IdFieldOverrideNumeroLinea = '';
            var IdFieldOverrideNumItem = '';
            var IdFieldOverrideRiferimentoAmministrazione = '';
            var IdFieldRiferimentoNumeroLinea_DDT = '';



            //Informazioni Rappresentanze Fiscali e Fattura Bivalente
            var isRappresentanzaFiscaleConFatturaBivalente = false;
            var VatRegisterId = currentTransaction.getFieldValue('custbody_clu_il_register');
            var sf = [];
            sf.push(new nlobjSearchFilter('internalid', null, 'is', VatRegisterId));
            var cols = [];
            cols.push(new nlobjSearchColumn('custrecord_clu_il_reg_rappr_fiscale'));
            cols.push(new nlobjSearchColumn('custrecord_clu_il_piva_rappr_fiscale'));
            cols.push(new nlobjSearchColumn('custrecord_clu_il_reg_fatture_bivalenti'));

            var registers = nlapiSearchRecord('customrecord_clu_il_vatregisters', null, sf, cols);

            if (registers) {
                if (registers.length > 0) {
                    var chkRappresentanzaFiscale = registers[0].getValue('custrecord_clu_il_reg_rappr_fiscale');
                    var chkFattureBivalenti = registers[0].getValue('custrecord_clu_il_reg_fatture_bivalenti');

                    if (chkRappresentanzaFiscale == 'T' && chkFattureBivalenti == 'T') {
                        isRappresentanzaFiscaleConFatturaBivalente = true;
                    }

                } else {
                    throw 'Registro non presente in fattura.';
                }
            }

            nlapiLogExecution('DEBUG', 'VatRegisterId', JSON.stringify(VatRegisterId));
            nlapiLogExecution('DEBUG', 'isRappresentanzaFiscaleConFatturaBivalente', JSON.stringify(isRappresentanzaFiscaleConFatturaBivalente));
            nlapiLogExecution('DEBUG', 'registers.length', JSON.stringify(registers.length));

            var LocalConfig;

            if (Config) {
                LocalConfig = Config;
                //nlapiLogExecution('DEBUG', 'LocalConfig', JSON.stringify(LocalConfig));
                if (LocalConfig) {

                    if (typeof LocalConfig.overridedFields != 'undefined') {
                        if (typeof LocalConfig.OverrideRiferimentoNumeroLinea_DDT != 'undefined') {
                            if (typeof LocalConfig.overridedFields.IdFieldRiferimentoNumeroLinea_DDT != 'undefined') {
                                if (LocalConfig.overridedFields.IdFieldRiferimentoNumeroLinea_DDT) {
                                    OverrideRiferimentoNumeroLinea_DDT = true;
                                    IdFieldRiferimentoNumeroLinea_DDT = LocalConfig.overridedFields.IdFieldRiferimentoNumeroLinea_DDT;
                                }
                            }
                        }

                        if (typeof LocalConfig.OverrideRiferimentoNumeroLinea != 'undefined') {
                            if (typeof LocalConfig.overridedFields.IdFieldOverrideNumeroLinea != 'undefined') {
                                if (LocalConfig.overridedFields.IdFieldOverrideNumeroLinea) {
                                    OverrideRiferimentoNumeroLinea = true;
                                    IdFieldOverrideNumeroLinea = LocalConfig.overridedFields.IdFieldOverrideNumeroLinea;
                                }
                            }
                        }

                        if (typeof LocalConfig.OverrideRiferimentoAmministrazione != 'undefined') {
                            if (typeof LocalConfig.overridedFields.IdFieldOverrideRiferimentoAmministrazione != 'undefined') {
                                if (LocalConfig.overridedFields.IdFieldOverrideRiferimentoAmministrazione) {
                                    OverrideRiferimentoAmministrazione = true;
                                    IdFieldOverrideRiferimentoAmministrazione = LocalConfig.overridedFields.IdFieldOverrideRiferimentoAmministrazione;
                                }
                            }
                        }

                        if (typeof LocalConfig.OverrideNumItem != 'undefined') {
                            if (typeof LocalConfig.overridedFields.IdFieldOverrideNumItem != 'undefined') {
                                if (LocalConfig.overridedFields.IdFieldOverrideNumItem) {
                                    OverrideNumItem = true;
                                    IdFieldOverrideNumItem = LocalConfig.overridedFields.IdFieldOverrideNumItem;
                                }
                            }
                        }
                    }



                }
            }

            try {
                var datiTransazione = eDocumentNumbersExtractor.getDocumentNumericValues(currentTransaction, tran.transaction.Internalid, isDebug, schedScriptHandler, isRappresentanzaFiscaleConFatturaBivalente);
            } catch (err) {
                nlapiLogExecution('ERROR', 'err 1', 'error: ' + JSON.stringify(err));
                if (typeof result.additionalData[extTran.transaction.Numero + '_' + extTran.transaction.Internalid] == 'undefined') {
                    result.additionalData[extTran.transaction.Numero + '_' + extTran.transaction.Internalid] = [];
                }
                result.additionalData[extTran.transaction.Numero + '_' + extTran.transaction.Internalid].push('Error calling getDocumentNumericValues() function: ' + err.toString());
                return result;
            }

            nlapiLogExecution('DEBUG', 'datiTransazione', JSON.stringify(datiTransazione));

            if (typeof tran.subsidiary == 'undefined') {
                tran.subsidiary = {};
            }


            try {
                //#SALVOFIX
                //Se si tratta di Autofattura, modifico la subsidiary impostando quella del vendor [IL] Fornitori Autofattura.
                var isAutofatturaTipoDocument = tran.transaction.isTipoDocumentoAutofattura == "T";
                var isAutofattura = false;
                var fornitoreAutofattura;

                if (tran.transaction.TipoDocumento == "CustInvc" &&
                    tran.transaction.CausaleAutofattura && typeof tran.transaction.CausaleAutofattura != "undefined" &&
                    tran.transaction.FornitoriAutofattura && typeof tran.transaction.FornitoriAutofattura != "undefined" &&
                    (tran.transaction.TipoDocumentoAutofattura && (tran.transaction.TipoDocumentoAutofattura.indexOf("TD20 Autofattura per regolarizzazione") == 0)) &&
                    tran.transaction.CausaleAutofattura == "Autofattura per mancato ricevimento fattura ai sensi dell’art. 6, cc. 8 e 9 del D.Lgs. 471/97") {
                    nlapiLogExecution('DEBUG', 'tran.transaction.FornitoriAutofattura', tran.transaction.FornitoriAutofattura);
                    nlapiLogExecution('DEBUG', 'Autofattura', 'Trattasi di AUTOFATTURA');
                    //recupero i dati del vendor [IL] Fornitori Autofattura
                    isAutofattura = true;
                    var fields = ['internalid', 'billcountry', 'vatregnumber', 'custentity_clu_il1', 'isperson', 'companyname',
                        'firstname', 'lastname', 'custentity_il_eori_code', 'address.address1', 'address.zipcode',
                        'address.city', 'address.state', 'address.country'
                    ];
                    fornitoreAutofattura = nlapiLookupField('vendor', tran.transaction.FornitoriAutofattura, fields);
                    //subRec = nlapiLoadRecord('subsidiary', fornitoreAutofattura.subsidiary);
                } else if (tran.transaction.TipoDocumento == "CustInvc" && isAutofatturaTipoDocument &&
                    (!tran.transaction.CausaleAutofattura || tran.transaction.CausaleAutofattura == "undefined")) {
                    throw 'Field [IL] AUTOFATTURA must be populated.';
                } else if (tran.transaction.TipoDocumento == "CustInvc" &&
                    (!tran.transaction.FornitoriAutofattura || tran.transaction.FornitoriAutofattura == "undefined")
                    && (tran.transaction.TipoDocumentoAutofattura && (tran.transaction.TipoDocumentoAutofattura.indexOf("TD20 Autofattura per regolarizzazione") == 0))
                    && tran.transaction.CausaleAutofattura == "Autofattura per mancato ricevimento fattura ai sensi dell’art. 6, cc. 8 e 9 del D.Lgs. 471/97") {
                    throw 'Field [IL] FORNITORI (AUTOFATTURA) must be populated.';
                }
                //end Se si tratta di Autofattura, ...
                //#SALVOFIX

                var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');
                //#region subsidiary fields
                var subsidiaryId = tran.transaction.subsidiaryId;
                //nlapiLogExecution('DEBUG', '_getTranObjFromRecord', 'subsidiary fields');
                tran.subsidiary.IdPaese = subRec.getFieldValue('country');
                tran.subsidiary.IdCodice = subRec.getFieldValue('custrecord_clu_il21');
                tran.subsidiary.Telefono = subRec.getFieldValue('custrecord_clu_il31');
                tran.subsidiary.Email = subRec.getFieldValue('email');
                tran.subsidiary.isPerson = subRec.getFieldValue('custrecord_clu_il24');
                tran.subsidiary.Denominazione = subRec.getFieldValue('legalname');
                tran.subsidiary.Nome = subRec.getFieldValue('custrecord_clu_il25');
                tran.subsidiary.Cognome = subRec.getFieldValue('custrecord_clu_il26');
                tran.subsidiary.CodEORI = subRec.getFieldValue('custrecord_clu_il33');
                if (schedScriptHandler) {
                    schedScriptHandler.checkIfICanContinueOrRescheduleScript();
                }
                var subsTaxRule = subRec.getFieldValue('custrecord_clu_il32');
                if (subsTaxRule) {
                    tran.subsidiary.RegimeFiscale = nlapiLookupField('customrecord_clu_il33', subsTaxRule, 'custrecord_clu_il33_1');
                } else {
                    throw 'Field Tax Rule for the Subsidiary is not populated'
                }
                tran.subsidiary.Indirizzo = subRec.getFieldValue('addr1');
                if (isOW) {
                    tran.subsidiary.CAP = subRec.getFieldValue('zip');
                    tran.subsidiary.Indirizzo = subRec.getFieldValue('addr1');
                    tran.subsidiary.Comune = subRec.getFieldValue('city');
                } else {
                    tran.subsidiary.CAP = subRec.getFieldValue('custrecord_clu_il_zip');
                    tran.subsidiary.Indirizzo = subRec.getFieldValue('custrecord_clu_il_address');
                    tran.subsidiary.Comune = subRec.getFieldValue('custrecord_clu_il_city');
                }
                tran.subsidiary.Provincia = subRec.getFieldValue('state');
                tran.subsidiary.Ufficio = subRec.getFieldValue('custrecord_clu_il38');
                tran.subsidiary.NumeroREA = subRec.getFieldValue('custrecord_clu_il34');
                tran.subsidiary.CapitaleSociale = subRec.getFieldValue('custrecord_clu_il39');
                tran.subsidiary.SocioUnico = subRec.getFieldValue('custrecord_clu_il35');
                tran.subsidiary.StatoLiquidazione = subRec.getFieldValue('custrecord_clu_il36');
                tran.subsidiary.Fax = subRec.getFieldValue('fax');
                tran.subsidiary.StableOrganization = subRec.getFieldValue('custrecord_clu_il_stable_organization');
                tran.subsidiary.FiscalRepresentative = subRec.getFieldValue('custrecord_clu_il_fiscal_representative');
                tran.subsidiary.CodiceFiscale = tran.subsidiary.IdCodice;
                if (isOW) {
                    tran.subsidiary.vatRegNumber = subRec.getFieldValue('federalidnumber');
                } else {
                    tran.subsidiary.vatRegNumber = subRec.getFieldValue('employerid');
                }
                tran.subsidiary.RiferimentoAmministrazione = subRec.getFieldValue('custrecord_clu_il_administration_ref');
                tran.subsidiary.ParentSubsidiary = subRec.getFieldValue('parent');

                tran.subsidiary.ReturnAddress = subRec.getFieldValue('returnaddress1');
                tran.subsidiary.ReturnZip = subRec.getFieldValue('returnzip');
                tran.subsidiary.ReturnCity = subRec.getFieldValue('returncity');
                tran.subsidiary.ReturnState = subRec.getFieldValue('returnstate');
                tran.subsidiary.ReturnCountry = subRec.getFieldValue('returncountry');

                //nlapiLogExecution('DEBUG', 'deb subsidiary fields', JSON.stringify(tran.subsidiary));
                //#endregion

                //#region customer fields
                //nlapiLogExecution('DEBUG', '_getTranObjFromRecord', 'customer fields');
                var customerRec = nlapiLoadRecord('customer', tran.customer.InternalId);
                tran.customer.PECDestinatario = customerRec.getFieldValue('custentity_clu_il_pec') || '';
                tran.customer.VatRegNumber = customerRec.getFieldValue('vatregnumber') || '';
                tran.customer.IsPerson = customerRec.getFieldValue('isperson') || '';
                tran.customer.IdPaese =  customerRec.getFieldValue('billcountry') || tran.transaction.BillCountry || '';
                tran.customer.InternalId = customerRec.getId();
                tran.customer.CodiceFiscale = customerRec.getFieldValue('custentity_clu_il1') ? customerRec.getFieldValue('custentity_clu_il1').toUpperCase() : '';
                tran.customer.Denominazione = customerRec.getFieldValue('companyname') || '';
                tran.customer.Nome = customerRec.getFieldValue('firstname') || '';
                tran.customer.Cognome = customerRec.getFieldValue('lastname') || '';
                tran.customer.CodEORI = customerRec.getFieldValue('custentity_il_eori_code') || '';

                tran.customer.Indirizzo = tran.transaction.BillAddress1 || '';
                tran.customer.CAP = tran.transaction.BillZip || '';
                tran.customer.Comune = tran.transaction.BillCity || '';
                tran.customer.Provincia = tran.transaction.BillState || '';
                tran.customer.Nazione = tran.transaction.BillCountry || '';

                tran.customer.StableOrganization = customerRec.getFieldValue('custentity_clu_il_stable_organization') || '';
                tran.customer.StableOrgAddress = customerRec.getFieldValue('custentity_clu_il_stable_org_address') || '';
                tran.customer.StableOrgZIP = customerRec.getFieldValue('custentity_clu_il_stable_org_zip') || '';
                tran.customer.StableOrgCity = customerRec.getFieldValue('custentity_clu_il_stable_org_city') || '';
                tran.customer.StableOrgState = customerRec.getFieldValue('custentity_clu_il_stable_org_state') || '';
                tran.customer.StableOrgCountry = customerRec.getFieldValue('custentity_clu_il_stable_org_country') || '';
                tran.customer.FiscalRepresentative = customerRec.getFieldValue('custentityclu_il_fiscal_representative') || '';
                tran.customer.FiscalRepresVATRegNumb = customerRec.getFieldValue('custentity_clu_il_fiscalrepres_vatregnum') || '';
                tran.customer.FiscalRepresCompanyName = customerRec.getFieldValue('custentity_clu_il_fiscalrepr_companyname') || '';
                tran.customer.FiscalRepresName = customerRec.getFieldValue('custentity_clu_il_fiscalrepr_name') || '';
                tran.customer.FiscalRepresLastName = customerRec.getFieldValue('custentity_clu_il_fiscalrepr_last_name') || '';
                //#endregion

                var formatoTrasmissione = "";
                if (tran.transaction.IPACode != "" || tran.transaction.IPACode == "999999") {
                    formatoTrasmissione = "FPA12";
                } else if (tran.transaction.SDICode != "" || tran.transaction.SDICode == "0000000") {
                    formatoTrasmissione = "FPR12";
                } else {
                    if (typeof result.additionalData[tran.transaction.Numero + '_' + tran.transaction.Internalid] == 'undefined') {
                        result.additionalData[tran.transaction.Numero + '_' + tran.transaction.Internalid] = [];
                    }
                    result.additionalData[tran.transaction.Numero + '_' + tran.transaction.Internalid].push("The customer doesn't have the SDI Code or the IPA Code");
                }

                result.tranObj = {};
                var tranObj = result.tranObj;

                tranObj.FatturaElettronicaHeader = {};
                tranObj.FatturaElettronicaHeader.DatiTrasmissione = {};
                tranObj.FatturaElettronicaHeader.DatiTrasmissione.IdTrasmittente = {};
                tranObj.FatturaElettronicaHeader.DatiTrasmissione.IdTrasmittente.IdPaese = tran.subsidiary.IdPaese;
                if (isGruppoIva) {
                    tranObj.FatturaElettronicaHeader.DatiTrasmissione.IdTrasmittente.IdCodice = tran.subsidiary.vatRegNumber ? tran.subsidiary.vatRegNumber.replace(/^\D{0,2}/g, '') : '';
                } else {
                    tranObj.FatturaElettronicaHeader.DatiTrasmissione.IdTrasmittente.IdCodice = tran.subsidiary.IdCodice; //tran.subsidiary.vatRegNumber ? tran.subsidiary.vatRegNumber.replace(/^\D{0,2}/g, '') : '';
                }
                //tranObj.FatturaElettronicaHeader.DatiTrasmissione.IdTrasmittente.IdCodice = tran.subsidiary.IdCodice;//tran.subsidiary.vatRegNumber ? tran.subsidiary.vatRegNumber.replace(/^\D{0,2}/g, '') : '';
                tranObj.FatturaElettronicaHeader.DatiTrasmissione.IdTrasmittente.required = ["IdPaese", "IdCodice"];
                tranObj.FatturaElettronicaHeader.DatiTrasmissione.ProgressivoInvio = sequenceNumber.getAndCreateSequenceNumber('customrecord_clu_il_seqnumb_einvprogress', 'customsearch_clu_il_greatseqnumb_einvpro', 10);
                tranObj.FatturaElettronicaHeader.DatiTrasmissione.FormatoTrasmissione = formatoTrasmissione;
                tranObj.FatturaElettronicaHeader.DatiTrasmissione.CodiceDestinatario = formatoTrasmissione == "FPA12" ? tran.transaction.IPACode : tran.transaction.SDICode;
                tranObj.FatturaElettronicaHeader.DatiTrasmissione.required = ["ProgressivoInvio", "FormatoTrasmissione", "CodiceDestinatario"];

                if(tran.subsidiary.Telefono || tran.subsidiary.Email){
                    tranObj.FatturaElettronicaHeader.DatiTrasmissione.ContattiTrasmittente = {};
                    if(tran.subsidiary.Telefono){
                        tranObj.FatturaElettronicaHeader.DatiTrasmissione.ContattiTrasmittente.Telefono = tran.subsidiary.Telefono;
                    }
                    if(tran.subsidiary.Email){
                        tranObj.FatturaElettronicaHeader.DatiTrasmissione.ContattiTrasmittente.Email = tran.subsidiary.Email;
                    }
                }
                if (tran.customer.PECDestinatario) {
                    tranObj.FatturaElettronicaHeader.DatiTrasmissione.PECDestinatario = tran.customer.PECDestinatario;
                }
                nlapiLogExecution('DEBUG', '_getTranObjFromRecord', 'Dati Trasmissione');

                tranObj.FatturaElettronicaHeader.CedentePrestatore = {};
                tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici = {};
                tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.IdFiscaleIVA = {};

                tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.IdFiscaleIVA.required = ["IdPaese", "IdCodice"];

                var Subsidiary_isPerson;
                if (isAutofattura) {
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.IdFiscaleIVA.IdPaese = fornitoreAutofattura.billcountry;
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.IdFiscaleIVA.IdCodice = fornitoreAutofattura.vatregnumber ? fornitoreAutofattura.vatregnumber.replace(/^\D{0,2}/g, '') : '';
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.CodiceFiscale = fornitoreAutofattura.custentity_clu_il1;
                    Subsidiary_isPerson = (fornitoreAutofattura.isperson == "T");
                } else {

                    tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.IdFiscaleIVA.IdPaese = tran.subsidiary.IdPaese;
                    if (isGruppoIva) {
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.IdFiscaleIVA.IdCodice = tran.subsidiary.IdCodice;
                    } else {
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.IdFiscaleIVA.IdCodice = tran.subsidiary.vatRegNumber ? tran.subsidiary.vatRegNumber.replace(/^\D{0,2}/g, '') : '';
                    }
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.IdFiscaleIVA.required = ["IdPaese", "IdCodice"];
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.IdFiscaleIVA.enhancedDiagnosticMessage = ["IdPaese (cedente prestatore)", "IdCodice (cedente prestatore)"];
                    if (isGruppoIva) {
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.CodiceFiscale = tran.subsidiary.vatRegNumber ? tran.subsidiary.vatRegNumber.replace(/^\D{0,2}/g, '') : '';
                    } else {
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.CodiceFiscale = tran.subsidiary.IdCodice;
                    }
                    Subsidiary_isPerson = (tran.subsidiary.isPerson == "T");
                }

                tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.Anagrafica = {};

                if (isAutofattura) {
                    if (!Subsidiary_isPerson) {
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.Anagrafica.Denominazione = fornitoreAutofattura.companyname.substr(0, 80);
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.Anagrafica.required = ["Denominazione"];
                    } else {
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.Anagrafica.Nome = fornitoreAutofattura.firstname;
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.Anagrafica.Cognome = fornitoreAutofattura.lastname;
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.Anagrafica.required = ["Nome", "Cognome"];
                    }
                } else {
                    if (!Subsidiary_isPerson) {
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.Anagrafica.Denominazione = tran.subsidiary.Denominazione.substr(0, 80);
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.Anagrafica.required = ["Denominazione"];
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.Anagrafica.enhancedDiagnosticMessage = ["Denominazione (cedente prestatore)"];
                    } else {
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.Anagrafica.Nome = tran.subsidiary.Nome;
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.Anagrafica.Cognome = tran.subsidiary.Cognome;
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.Anagrafica.required = ["Nome", "Cognome"];
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.Anagrafica.enhancedDiagnosticMessage = ["Nome (cedente prestatore)", "Cognome (cedente prestatore)"];
                    }
                }

                if (isAutofattura) {
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.Anagrafica.CodEORI = fornitoreAutofattura.custentity_il_eori_code;
                } else {
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.Anagrafica.CodEORI = tran.subsidiary.CodEORI;
                }

                if (!tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.Anagrafica.CodEORI) {
                    delete tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.Anagrafica.CodEORI;
                }

                tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.RegimeFiscale = tran.subsidiary.RegimeFiscale;
                if (!isAutofattura) {
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.required = ["CodiceFiscale", "RegimeFiscale"];
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.enhancedDiagnosticMessage = ["CodiceFiscale (cedente prestatore)", "RegimeFiscale (cedente prestatore)"];
                }
                tranObj.FatturaElettronicaHeader.CedentePrestatore.Sede = {};
                var isSubsStableOrganization = (tran.subsidiary.StableOrganization == "T");
                var isSubsFiscalRepresentative = (tran.subsidiary.FiscalRepresentative == "T");
                if (isSubsStableOrganization || isSubsFiscalRepresentative) {
                    if (schedScriptHandler) {
                        schedScriptHandler.checkIfICanContinueOrRescheduleScript();
                    }
                    if (tran.subsidiary.ParentSubsidiary) {
                        var parentSubsidaryRecord = nlapiLoadRecord('subsidiary', tran.subsidiary.ParentSubsidiary);
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.Sede.Indirizzo = parentSubsidaryRecord.getFieldValue('addr1');
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.Sede.CAP = parentSubsidaryRecord.getFieldValue('zip');
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.Sede.Comune = parentSubsidaryRecord.getFieldValue('city');
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.Sede.Provincia = parentSubsidaryRecord.getFieldValue('state') == 'Cuneo' ? 'CN' : parentSubsidaryRecord.getFieldValue('state');
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.Sede.Nazione = parentSubsidaryRecord.getFieldValue('country');
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.Sede.required = ["Indirizzo", "CAP", "Comune", "Nazione"];
                        if (tranObj.FatturaElettronicaHeader.CedentePrestatore.Sede.Nazione == "IT") tranObj.FatturaElettronicaHeader.CedentePrestatore.Sede.required.push("Provincia");
                    } else {
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.Sede.Indirizzo = tran.subsidiary.Indirizzo;
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.Sede.CAP = tran.subsidiary.CAP;
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.Sede.Comune = tran.subsidiary.Comune;
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.Sede.Provincia = tran.subsidiary.Provincia == 'Cuneo' ? 'CN' : tran.subsidiary.Provincia;
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.Sede.Nazione = tran.subsidiary.IdPaese;
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.Sede.required = ["Indirizzo", "CAP", "Comune", "Nazione"];
                        if (tran.subsidiary.IdPaese == "IT") tranObj.FatturaElettronicaHeader.CedentePrestatore.Sede.required.push("Provincia");
                    }
                } else {
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.Sede.Indirizzo = tran.subsidiary.Indirizzo;
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.Sede.CAP = tran.subsidiary.CAP;
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.Sede.Comune = tran.subsidiary.Comune;
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.Sede.Provincia = tran.subsidiary.Provincia == 'Cuneo' ? 'CN' : tran.subsidiary.Provincia;
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.Sede.Nazione = tran.subsidiary.IdPaese;
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.Sede.required = ["Indirizzo", "CAP", "Comune", "Nazione"];
                    if (tran.subsidiary.IdPaese == "IT") tranObj.FatturaElettronicaHeader.CedentePrestatore.Sede.required.push("Provincia");
                }
                if (isAutofattura) {
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.Sede.Indirizzo = fornitoreAutofattura['address.address1'];
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.Sede.Comune = fornitoreAutofattura['address.city'];
                    if (fornitoreAutofattura && fornitoreAutofattura['address.country'] == "IT"){
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.Sede.CAP = fornitoreAutofattura['address.zipcode'];
                    } else {
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.Sede.CAP = '00000';
                    }
                    if (fornitoreAutofattura && fornitoreAutofattura['address.country'] == "IT"){
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.Sede.Provincia;
                    } else {
                        delete tranObj.FatturaElettronicaHeader.CedentePrestatore.Sede['Provincia'];
                    }
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.Sede.Nazione = fornitoreAutofattura['address.country'];
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.Sede.required = ["Indirizzo", "CAP", "Comune", "Nazione"];
                    if (fornitoreAutofattura && fornitoreAutofattura['address.country'] == "IT"){
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.Sede.required.push("Provincia");
                    }
                }

                if (isSubsStableOrganization) {
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.StabileOrganizzazione = {};
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.StabileOrganizzazione.Indirizzo = tran.subsidiary.Indirizzo;
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.StabileOrganizzazione.CAP = tran.subsidiary.CAP;
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.StabileOrganizzazione.Comune = tran.subsidiary.Comune;
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.StabileOrganizzazione.Provincia = tran.subsidiary.Provincia == 'Cuneo' ? 'CN' : tran.subsidiary.Provincia;
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.StabileOrganizzazione.Nazione = tran.subsidiary.Nazione;
                    if (tran.transaction.Nazione == "IT") tranObj.FatturaElettronicaHeader.CedentePrestatore.Sede.required.push("Provincia");
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.StabileOrganizzazione.required = ["Indirizzo", "CAP", "Comune", "Nazione"];
                }

                if (tran.subsidiary.Ufficio && !isAutofattura) {
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.IscrizioneREA = {};
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.IscrizioneREA.Ufficio = tran.subsidiary.Ufficio;
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.IscrizioneREA.NumeroREA = tran.subsidiary.NumeroREA;
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.IscrizioneREA.CapitaleSociale = tran.subsidiary.CapitaleSociale;
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.IscrizioneREA.SocioUnico = tran.subsidiary.SocioUnico ? (tran.subsidiary.SocioUnico == "1") ? "SU" : "SM" : "";
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.IscrizioneREA.StatoLiquidazione = tran.subsidiary.StatoLiquidazione ? (tran.subsidiary.StatoLiquidazione == "1") ? "LS" : "LN" : "";
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.IscrizioneREA.required = ["Ufficio", "NumeroREA", "CapitaleSociale", "SocioUnico", "StatoLiquidazione"];
                }

                if (!isAutofattura && (tran.subsidiary.Telefono || tran.subsidiary.Fax || tran.subsidiary.Email)) {
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.Contatti = {};
                    if(tran.subsidiary.Telefono){
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.Contatti.Telefono = tran.subsidiary.Telefono;
                    }
                    if(tran.subsidiary.Fax){
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.Contatti.Fax = tran.subsidiary.Fax;
                    }
                    if(tran.subsidiary.Email){
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.Contatti.Email = tran.subsidiary.Email;
                    }
                    // if (tran.subsidiary.RiferimentoAmministrazione) {
                    //     tranObj.FatturaElettronicaHeader.CedentePrestatore.RiferimentoAmministrazione = tran.subsidiary.RiferimentoAmministrazione;
                    // }
                }

                if (!OverrideRiferimentoAmministrazione) {
                    if (tran.transaction.RiferimentoAmministrazione) {
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.RiferimentoAmministrazione = tran.transaction.RiferimentoAmministrazione.substr(0, 20);
                    }
                } else {
                    if (currentTransaction.getFieldValue(IdFieldOverrideRiferimentoAmministrazione)) {
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.RiferimentoAmministrazione = currentTransaction.getFieldValue(IdFieldOverrideRiferimentoAmministrazione);
                    }
                }


                //nlapiLogExecution('DEBUG', '_getTranObjFromRecord', 'Cedente Prestatore');
                if (isSubsFiscalRepresentative) {
                    tranObj.FatturaElettronicaHeader.RappresentanteFiscale = {};
                    tranObj.FatturaElettronicaHeader.RappresentanteFiscale.DatiAnagrafici = {};
                    tranObj.FatturaElettronicaHeader.RappresentanteFiscale.DatiAnagrafici.IdFiscaleIVA = {};
                    tranObj.FatturaElettronicaHeader.RappresentanteFiscale.DatiAnagrafici.IdFiscaleIVA.IdPaese = tran.subsidiary.IdPaese;
                    tranObj.FatturaElettronicaHeader.RappresentanteFiscale.DatiAnagrafici.IdFiscaleIVA.IdCodice = tran.subsidiary.IdCodice ? tran.subsidiary.IdCodice.replace(/^\D{0,2}/g, '') : '';
                    tranObj.FatturaElettronicaHeader.RappresentanteFiscale.DatiAnagrafici.IdFiscaleIVA.required = ["IdPaese", "IdCodice"];
                    tranObj.FatturaElettronicaHeader.RappresentanteFiscale.DatiAnagrafici.IdFiscaleIVA.enhancedDiagnosticMessage = ["IdPaese (rappresentante fiscale)", "IdCodice (rappresentante fiscale)"];
                    tranObj.FatturaElettronicaHeader.RappresentanteFiscale.DatiAnagrafici.CodiceFiscale = tran.subsidiary.CodiceFiscale;
                    tranObj.FatturaElettronicaHeader.RappresentanteFiscale.DatiAnagrafici.Anagrafica = {};
                    if (!Subsidiary_isPerson) {
                        tranObj.FatturaElettronicaHeader.RappresentanteFiscale.DatiAnagrafici.Anagrafica.Denominazione = tran.subsidiary.Denominazione.substr(0, 80);
                        tranObj.FatturaElettronicaHeader.RappresentanteFiscale.DatiAnagrafici.Anagrafica.required = ["Denominazione"];
                        tranObj.FatturaElettronicaHeader.RappresentanteFiscale.DatiAnagrafici.Anagrafica.enhancedDiagnosticMessage = ["Denominazione (rappresentante fiscale)"];
                    } else {
                        tranObj.FatturaElettronicaHeader.RappresentanteFiscale.DatiAnagrafici.Anagrafica.Nome = tran.subsidiary.Nome;
                        tranObj.FatturaElettronicaHeader.RappresentanteFiscale.DatiAnagrafici.Anagrafica.Cognome = tran.subsidiary.Cognome;
                        tranObj.FatturaElettronicaHeader.RappresentanteFiscale.DatiAnagrafici.Anagrafica.required = ["Nome", "Cognome"];
                        tranObj.FatturaElettronicaHeader.RappresentanteFiscale.DatiAnagrafici.Anagrafica.enhancedDiagnosticMessage = ["Nome (rappresentante fiscale)", "Cognome (rappresentante fiscale)"];
                    }
                    tranObj.FatturaElettronicaHeader.RappresentanteFiscale.DatiAnagrafici.Anagrafica.CodEORI = tran.subsidiary.CodEORI;
                    tranObj.FatturaElettronicaHeader.RappresentanteFiscale.DatiAnagrafici.Anagrafica.required.push("CodEORI");
                    if (!tranObj.FatturaElettronicaHeader.RappresentanteFiscale.DatiAnagrafici.Anagrafica.CodEORI) {
                        delete tranObj.FatturaElettronicaHeader.RappresentanteFiscale.DatiAnagrafici.Anagrafica.CodEORI;
                    }
                    tranObj.FatturaElettronicaHeader.RappresentanteFiscale.DatiAnagrafici.Anagrafica.enhancedDiagnosticMessage.push("CodEORI (rappresentante fiscale)");
                }

                if (schedScriptHandler) {
                    schedScriptHandler.checkIfICanContinueOrRescheduleScript();
                }
                var VatRegNumber = tran.customer.VatRegNumber;
                VatRegNumber = VatRegNumber ? VatRegNumber.replace(/^\D{0,2}/g, '') : '';

                var Customer_isPerson = (tran.customer.IsPerson == "T");
                tranObj.FatturaElettronicaHeader.CessionarioCommittente = {};
                tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici = {};
                tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.required = [];
                var skipIdPaeseIdCodice = false;
                if(tran.customer.IdPaese == "IT") {
                    if (VatRegNumber.indexOf('8') == 0 || VatRegNumber.indexOf('9') == 0) {
                        skipIdPaeseIdCodice = true;
                    }
                }
                if (skipIdPaeseIdCodice == false) {
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.IdFiscaleIVA = {};
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.IdFiscaleIVA.IdPaese = tran.customer.IdPaese;
                    //nlapiLogExecution('AUDIT', 'shipItems', 'VatRegNumber tran.customer.InternalId: ' + tran.customer.InternalId);
                    //nlapiLogExecution('AUDIT', 'CessionarioCommittente Customer_isPerson', JSON.stringify(Customer_isPerson));
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.IdFiscaleIVA.IdCodice = VatRegNumber;
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.IdFiscaleIVA.required = [];
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.required = [];
                    if (!Customer_isPerson) {
                        tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.IdFiscaleIVA.required = ['IdPaese', 'IdCodice'];
                    }

                    if (tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.IdFiscaleIVA.IdCodice == "" && tran.customer.IdPaese == "IT") {
                        delete tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.IdFiscaleIVA;
                        tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.required.push("CodiceFiscale");
                    } else {
                        tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.IdFiscaleIVA.required.push("IdCodice");
                    }
                }
                tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.CodiceFiscale = tran.customer.CodiceFiscale;

                tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.Anagrafica = {};
                if (!Customer_isPerson) {
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.Anagrafica.Denominazione = tran.customer.Denominazione.substr(0, 80);
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.Anagrafica.required = ["Denominazione"];
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.Anagrafica.enhancedDiagnosticMessage = ["Denominazione (cessionario committente)"];
                } else {
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.Anagrafica.Nome = tran.customer.Nome;
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.Anagrafica.Cognome = tran.customer.Cognome;
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.Anagrafica.required = ["Nome", "Cognome"];
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.Anagrafica.enhancedDiagnosticMessage = ["Nome (cessionario committente)", "Cognome (cessionario committente)"];
                }
                tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.Anagrafica.CodEORI = tran.customer.CodEORI;
                if (!tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.Anagrafica.CodEORI) {
                    delete tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.Anagrafica.CodEORI;
                }
                tranObj.FatturaElettronicaHeader.CessionarioCommittente.Sede = {};
                tranObj.FatturaElettronicaHeader.CessionarioCommittente.Sede.Indirizzo = tran.customer.Indirizzo;
                var normalizeZipCode = tran.customer.Nazione == 'IT' ? tran.customer.CAP : '00000';
                tranObj.FatturaElettronicaHeader.CessionarioCommittente.Sede.CAP = normalizeZipCode;
                tranObj.FatturaElettronicaHeader.CessionarioCommittente.Sede.Comune = tran.customer.Comune;
                if (tran.customer.Nazione == 'IT') {
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.Sede.Provincia = tran.customer.Provincia == 'Cuneo' ? 'CN' : tran.customer.Provincia;
                }
                tranObj.FatturaElettronicaHeader.CessionarioCommittente.Sede.Nazione = tran.customer.Nazione;
                tranObj.FatturaElettronicaHeader.CessionarioCommittente.Sede.required = ['Indirizzo', 'CAP', 'Comune', 'Nazione'];
                if (tran.customer.IdPaese == 'IT') tranObj.FatturaElettronicaHeader.CessionarioCommittente.Sede.required.push('Provincia');
                //TODO PRDIL-1447 (StabileOrganizzazione)
                if (formatoTrasmissione == "FPR12" && tran.customer.StableOrganization == "T") {
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.StabileOrganizzazione = {};
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.StabileOrganizzazione.Indirizzo = tran.customer.StableOrgAddress;
                    var normalizeZipCodeStableOrg = tran.customer.StableOrgCountry == 'IT' ? tran.customer.StableOrgZIP : '00000';
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.StabileOrganizzazione.CAP = normalizeZipCodeStableOrg;
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.StabileOrganizzazione.Comune = tran.customer.StableOrgCity;
                    if (tran.customer.Nazione == 'IT') {
                        tranObj.FatturaElettronicaHeader.CessionarioCommittente.StabileOrganizzazione.Provincia = tran.customer.StableOrgState == 'Cuneo' ? 'CN' : tran.customer.StableOrgState;
                    }
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.StabileOrganizzazione.Nazione = tran.customer.StableOrgCountry;
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.StabileOrganizzazione.required = ['Indirizzo', 'CAP', 'Comune', 'Nazione'];
                    if (tran.customer.StableOrgCountry == 'IT') tranObj.FatturaElettronicaHeader.CessionarioCommittente.StabileOrganizzazione.required.push('Provincia')
                }
                /******************************************/
                //TODO PRDIL-1447 (RappresentanteFiscale)
                if (formatoTrasmissione == "FPR12" && tran.customer.FiscalRepresentative == "T" && tran.customer.FiscalRepresVATRegNumb != '') {
                    var FiscalRepresVATRegNumb = tran.customer.FiscalRepresVATRegNumb;
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.RappresentanteFiscale = {};
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.RappresentanteFiscale.IdFiscaleIVA = {};
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.RappresentanteFiscale.IdFiscaleIVA.IdPaese = FiscalRepresVATRegNumb.substring(0,2);

                    FiscalRepresVATRegNumb = FiscalRepresVATRegNumb ? FiscalRepresVATRegNumb.replace(/^\D{0,2}/g, '') : '';

                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.RappresentanteFiscale.IdFiscaleIVA.IdCodice = FiscalRepresVATRegNumb;
                    if (!tran.subsidiary.isPerson) tranObj.FatturaElettronicaHeader.CessionarioCommittente.RappresentanteFiscale.IdFiscaleIVA.required = ['IdPaese', 'IdCodice'];
                    if (tran.customer.FiscalRepresCompanyName) {
                        tranObj.FatturaElettronicaHeader.CessionarioCommittente.RappresentanteFiscale.Denominazione = tran.customer.FiscalRepresCompanyName.substr(0, 80);
                        tranObj.FatturaElettronicaHeader.CessionarioCommittente.RappresentanteFiscale.required = ['Denominazione'];
                    } else {
                        tranObj.FatturaElettronicaHeader.CessionarioCommittente.RappresentanteFiscale.Nome = tran.customer.FiscalRepresName;
                        tranObj.FatturaElettronicaHeader.CessionarioCommittente.RappresentanteFiscale.Cognome = tran.customer.FiscalRepresLastName;
                        tranObj.FatturaElettronicaHeader.CessionarioCommittente.RappresentanteFiscale.required = ['Nome', 'Cognome'];
                    }
                }
                /******************************************/

                //IAL3STD-561 FT a privato estero autofattura
                if (fornitoreAutofattura && fornitoreAutofattura.billcountry != 'IT' && isAutofattura) {
                    var fiscalCodeAutofattura = fornitoreAutofattura.custentity_clu_il1;
                    var vatregnumberAutofattura = fornitoreAutofattura.vatregnumber;
                    vatregnumberAutofattura = vatregnumberAutofattura ? vatregnumberAutofattura.replace(/^\D{0,2}/g, '') : '';
                    var paddedCodiceFiscaleAutofattura = '';
                    if (fiscalCodeAutofattura) {
                        paddedCodiceFiscaleAutofattura = _padRightString(fiscalCodeAutofattura, 11, '0');
                    }
                    if (fornitoreAutofattura.isperson == "T") {
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.IdFiscaleIVA = {};
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.IdFiscaleIVA.IdPaese = fornitoreAutofattura.billcountry;
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.IdFiscaleIVA.IdCodice = vatregnumberAutofattura ? vatregnumberAutofattura : (fiscalCodeAutofattura ? paddedCodiceFiscaleAutofattura : '99999999999');
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.CodiceFiscale = vatregnumberAutofattura ? vatregnumberAutofattura : (fiscalCodeAutofattura ? paddedCodiceFiscaleAutofattura : '99999999999');
                    } else {
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.IdFiscaleIVA = {};
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.IdFiscaleIVA.IdPaese = fornitoreAutofattura.billcountry;
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.IdFiscaleIVA.IdCodice = vatregnumberAutofattura ? vatregnumberAutofattura : (fiscalCodeAutofattura ? paddedCodiceFiscaleAutofattura : '99999999999');
                    }
                    var keysOrder = [
                        'IdFiscaleIVA',
                        'CodiceFiscale'
                    ];
                    var nodoToOrder = tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici;
                    var newOrderNode = orderNodes({
                        nodoToOrder: nodoToOrder,
                        keysOrder: keysOrder
                    });
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici = newOrderNode;
                }
                /******************************************/

                /******************************************/
                //IAL3STD-561 FT a privato estero
                if(tranObj.FatturaElettronicaHeader.CessionarioCommittente.Sede.Nazione != 'IT' && !isAutofattura){
                    var fiscalCode = tran.customer.CodiceFiscale;
                    var paddedCodiceFiscale = '';
                    if (fiscalCode) {
                        paddedCodiceFiscale = _padRightString(fiscalCode, 11, '0');
                    }
                    if (Customer_isPerson) {
                        tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.IdFiscaleIVA = {};
                        tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.IdFiscaleIVA.IdPaese = tran.customer.IdPaese;
                        tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.IdFiscaleIVA.IdCodice = VatRegNumber ? VatRegNumber : (fiscalCode ? paddedCodiceFiscale : '99999999999');
                    } else {
                        tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.IdFiscaleIVA = {};
                        tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.IdFiscaleIVA.IdPaese = tran.customer.IdPaese;
                        tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.IdFiscaleIVA.IdCodice = VatRegNumber ? VatRegNumber : (fiscalCode ? paddedCodiceFiscale : '99999999999');
                    }
                    var keysOrder = [
                        'IdFiscaleIVA',
                        'CodiceFiscale'
                    ];
                    var nodoToOrder = tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici;
                    var newOrderNode = orderNodes({
                        nodoToOrder: nodoToOrder,
                        keysOrder: keysOrder
                    });
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici = newOrderNode;
                }
                /******************************************/
                if (schedScriptHandler) {
                    schedScriptHandler.checkIfICanContinueOrRescheduleScript();
                }
                //TODO PRDIL-1447 (TerzoIntermediarioOSoggettoEmittente)
                var isThirdIntermediate = false;
                var idArrThirdIntermediate;
                if (subsidiaryId) {
                    var thirdIntermediateSrch = nlapiLoadSearch(null, 'customsearch_clu_il_getthirdintermediate');
                    thirdIntermediateSrch.addFilter(new nlobjSearchFilter('subsidiary', '', 'anyof', subsidiaryId));
                    var oResultSet = thirdIntermediateSrch.runSearch();
                    var oaTmpThirdIntermediateResults = oResultSet.getResults(0, 10);
                    if (oaTmpThirdIntermediateResults) {
                        if (oaTmpThirdIntermediateResults.length > 0) {
                            idArrThirdIntermediate = 0;
                            isThirdIntermediate = true;
                        }
                    }
                }
                if (isThirdIntermediate) {
                    tranObj.FatturaElettronicaHeader.TerzoIntermediarioOSoggettoEmittente = {};
                    tranObj.FatturaElettronicaHeader.TerzoIntermediarioOSoggettoEmittente.DatiAnagrafici = {};
                    tranObj.FatturaElettronicaHeader.TerzoIntermediarioOSoggettoEmittente.DatiAnagrafici.IdFiscaleIVA = {};

                    var thirdIntCountrySavedSearch = nlapiCreateSearch('customrecord_clu_fw10', [new nlobjSearchFilter('custrecord_clu_fw10_1', null, 'is', oaTmpThirdIntermediateResults[idArrThirdIntermediate].getValue('custentity_clu_il_thirdint_country'))], [new nlobjSearchColumn('custrecord_clu_fw10_1'), new nlobjSearchColumn('custrecord_clu_fw10_5')]);
                    var thirdIntCountryResultset = thirdIntCountrySavedSearch.runSearch();
                    var thirdIntCountryRes = thirdIntCountryResultset.getResults(0, 1);


                    tranObj.FatturaElettronicaHeader.TerzoIntermediarioOSoggettoEmittente.DatiAnagrafici.IdFiscaleIVA.IdPaese = thirdIntCountryRes[0].getValue('custrecord_clu_fw10_5');

                    var TerzoIntermediarioVatRegNumber = oaTmpThirdIntermediateResults[idArrThirdIntermediate].getValue('custentity_clu_il_thirdint_vatregnumber');
                    TerzoIntermediarioVatRegNumber = TerzoIntermediarioVatRegNumber ? TerzoIntermediarioVatRegNumber.replace(/^\D{0,2}/g, '') : '';

                    tranObj.FatturaElettronicaHeader.TerzoIntermediarioOSoggettoEmittente.DatiAnagrafici.IdFiscaleIVA.IdCodice = TerzoIntermediarioVatRegNumber;
                    tranObj.FatturaElettronicaHeader.TerzoIntermediarioOSoggettoEmittente.DatiAnagrafici.IdFiscaleIVA.required = ["IdPaese", "IdCodice"];
                    tranObj.FatturaElettronicaHeader.TerzoIntermediarioOSoggettoEmittente.DatiAnagrafici.CodiceFiscale = oaTmpThirdIntermediateResults[idArrThirdIntermediate].getValue('custentity_clu_il_thirdint_fiscalcode');

                    tranObj.FatturaElettronicaHeader.TerzoIntermediarioOSoggettoEmittente.DatiAnagrafici.Anagrafica = {};
                    var idThirdInterm = oaTmpThirdIntermediateResults[idArrThirdIntermediate].getId();
                    if (schedScriptHandler) {
                        schedScriptHandler.checkIfICanContinueOrRescheduleScript();
                    }
                    var isPerson = nlapiLookupField('vendor', idThirdInterm, 'isperson') == 'T'; //TODO!! Verificare perché si usa id del record dell'other name che rappresenta il third intermediate per cercare il vendor!
                    if (isPerson) {
                        tranObj.FatturaElettronicaHeader.TerzoIntermediarioOSoggettoEmittente.DatiAnagrafici.Anagrafica.Nome = oaTmpThirdIntermediateResults[idArrThirdIntermediate].getValue('custentity_clu_il_thirdint_name');
                        tranObj.FatturaElettronicaHeader.TerzoIntermediarioOSoggettoEmittente.DatiAnagrafici.Anagrafica.Cognome = oaTmpThirdIntermediateResults[idArrThirdIntermediate].getValue('custentity_clu_il_thirdint_lastname');
                        tranObj.FatturaElettronicaHeader.TerzoIntermediarioOSoggettoEmittente.DatiAnagrafici.Anagrafica.required = ["Nome", "Cognome"];
                        tranObj.FatturaElettronicaHeader.TerzoIntermediarioOSoggettoEmittente.DatiAnagrafici.Anagrafica.enhancedDiagnosticMessage = ["Nome (terzo intermediario o soggetto emittente)", "Cognome (terzo intermediario o soggetto emittente)"];
                    } else {
                        tranObj.FatturaElettronicaHeader.TerzoIntermediarioOSoggettoEmittente.DatiAnagrafici.Anagrafica.Denominazione = oaTmpThirdIntermediateResults[idArrThirdIntermediate].getValue('custentity_clu_il_thirdint_companyname').substr(0, 80);
                        tranObj.FatturaElettronicaHeader.TerzoIntermediarioOSoggettoEmittente.DatiAnagrafici.Anagrafica.required = ["Denominazione"];
                        tranObj.FatturaElettronicaHeader.TerzoIntermediarioOSoggettoEmittente.DatiAnagrafici.Anagrafica.enhancedDiagnosticMessage = ["Denominazione (terzo intermediario o soggetto emittente)"];
                    }
                    tranObj.FatturaElettronicaHeader.TerzoIntermediarioOSoggettoEmittente.DatiAnagrafici.Anagrafica.CodEORI = oaTmpThirdIntermediateResults[idArrThirdIntermediate].getValue('custentity_clu_il_thirdint_eoricode');
                    if (!tranObj.FatturaElettronicaHeader.TerzoIntermediarioOSoggettoEmittente.DatiAnagrafici.Anagrafica.CodEORI) {
                        delete tranObj.FatturaElettronicaHeader.TerzoIntermediarioOSoggettoEmittente.DatiAnagrafici.Anagrafica.CodEORI;
                    }
                    tranObj.FatturaElettronicaHeader.TerzoIntermediarioOSoggettoEmittente.DatiAnagrafici.required = ["CodiceFiscale"];
                    tranObj.FatturaElettronicaHeader.TerzoIntermediarioOSoggettoEmittente.DatiAnagrafici.enhancedDiagnosticMessage = ["CodiceFiscale (terzo intermediario o soggetto emittente)"];
                }


                //tranObj.FatturaElettronicaHeader.SoggettoEmittente = (isThirdIntermediate ? "TZ" : "CC");

                if (isThirdIntermediate) {
                    tranObj.FatturaElettronicaHeader.SoggettoEmittente = "TZ";
                } else if (isAutofattura) {
                    tranObj.FatturaElettronicaHeader.SoggettoEmittente = "CC";
                } //se non è Autofattura e non è ThirdIntermediate, il tag non deve esserci.



                //nlapiLogExecution('DEBUG', 'FatturaElettronicaHeader', JSON.stringify(tranObj.FatturaElettronicaHeader));

                tranObj.FatturaElettronicaBody = {};
                tranObj.FatturaElettronicaBody.DatiGenerali = {};
                tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento = {};


                //#SALVOFIX
                var tipoDocumento = "";
                var regexGetTipoDocumento = /^[^\s]+/g;
                if(tran.transaction.TipoDocumentoAutofattura && typeof tran.transaction.TipoDocumentoAutofattura != "undefined"){
                    tipoDocumento = tran.transaction.TipoDocumentoAutofattura.match(regexGetTipoDocumento);
                }
                if(tipoDocumento) {
                    tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.TipoDocumento = tipoDocumento;
                } else if (tran.transaction.TipoDocumento == "CustInvc") {
                    //Invoice
                    tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.TipoDocumento = 'TD01';
                } else if (tran.transaction.TipoDocumento == "CustCred") {
                    //Credit Memo
                    tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.TipoDocumento = 'TD04';
                }
                //#SALVOFIX



                if (schedScriptHandler) {
                    schedScriptHandler.checkIfICanContinueOrRescheduleScript();
                }
                //tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.Divisa = nlapiLookupField('currency', tran.transaction.Divisa, 'symbol');
                tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.Divisa = datiTransazione.Documento.DatiGeneraliDocumento.Divisa;
                tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.Data = _formatDate(tran.transaction.Data);
                tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.Numero = tran.transaction.Numero;

                var is2022Einv = false;
                try {
                    var tranYear = parseInt(tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.Data.split('-')[0], 10);
                    is2022Einv = tranYear > 2021;
                }catch(exc){
                    nlapiLogExecution('ERROR', 'isEinv2022', 'An error occured while get transaction date - exc: ' + exc.toString());
                }


                //var valueHandlingCost = isNaN(parseFloat(tran.transaction.HandlingCost)) ? 0 : parseFloat(tran.transaction.HandlingCost);
                //var valueShippingCost = isNaN(parseFloat(tran.transaction.ShippingCost)) ? 0 : parseFloat(tran.transaction.ShippingCost);

                // TODO_1 tutti i dati di testata "numerici" (guardare quelli disponibili) saranno
                // rimpiazzati dall'oggetto restituito dal modulo IL_EdocumentNumbersExtractor.Documento.DatiGeneraliDocumento

                // Una volta disponibile la variabile che contiene tutti i dati numerici del documento
                // questo pezzo di codice dovrebbe diventare:


                //--------------RIP QUI PRIMA C'ERA LO SCONTRO DI TESTATA---------------------------------


                //RITENUTA D'ACCONTO (DI TESTATA)
                // TODO_4 rimuovere la parte di ritenuta acconto in quanto è già restituita da DocumentoXML_ValoriNumerici.Documento.DatiGeneraliDocumento

                var whtCodeFound = '';
                var importoRitenuta = 0; //somma dei "WH TAX AMOUNT" (ID = custcol_4601_witaxamount)
                var aliquotaRitenuta = 0;
                var tipologiaReddituale = '';

                //Scorre tutti i tax code WHT della transazione. QUELLO CON ALIQUOTA PIU GRANDE è quello che viene utilizzato per comporre tutte le parti di fattura elettronica riguardanti WHT.
                var WHTaxRate_massimo = 0;
                _.each(tran.transaction.linee, function (linea) {
                    if (linea.ApplyWHTax == 'T' && linea.WHTaxRate.replace('%', '') > WHTaxRate_massimo) {
                        WHTaxRate_massimo = linea.WHTaxRate;
                        whtCodeFound = linea.WHTaxCode;
                        aliquotaRitenuta = linea.WHTaxRate;
                        importoRitenuta = linea.WHTaxAmount;
                        tipologiaReddituale = linea.TipologiaReddituale;
                    }
                });


                //nlapiLogExecution('DEBUG', 'whtCodeFound', JSON.stringify(whtCodeFound));
                if (whtCodeFound != '') {
                    tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.DatiRitenuta = {};
                    //nlapiLogExecution('DEBUG', 'WHT TESTATA', 'whtCodeFound >> ' + whtCodeFound);
                    var whtCode = nlapiLoadRecord('customrecord_4601_witaxcode', whtCodeFound);
                    //nlapiLogExecution('DEBUG', 'WHT TESTATA', 'whtCode >> ' + whtCode.getFieldValue('custrecord_4601_wtc_witaxtype'));
                    if (whtCode == undefined) {
                        throw 'Withholding Tax Code non trovato.';
                    }
                    //recupero il wht type associato al wht code estratto
                    var whtType = nlapiLoadRecord('customrecord_4601_witaxtype', whtCode.getFieldValue('custrecord_4601_wtc_witaxtype'));
                    //nlapiLogExecution('DEBUG', 'WHT TESTATA', 'whtType >> ' + whtType.getFieldValue('custrecord_4601_wtt_name'));
                    if (whtType == undefined) {
                        throw 'Withholding Tax Type non trovato per il Withholding Tax Code ' + whtCode.getFieldValue('custrecord_4601_wtc_name');
                    }

                    tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.DatiRitenuta.TipoRitenuta = whtType.getFieldValue('custrecord_4601_wtt_name');
                    //tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.DatiRitenuta.ImportoRitenuta = importoRitenuta.toFixed(2);
                    tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.DatiRitenuta.ImportoRitenuta = datiTransazione.Documento.DatiGeneraliDocumento._WHTAmount.toFixed('2');
                    tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.DatiRitenuta.AliquotaRitenuta = Number(aliquotaRitenuta.replace('%', '')).toFixed('2');
                    if (tipologiaReddituale == undefined || tipologiaReddituale == '') {
                        throw 'Tipologia Reddituale non valorizzata.';
                    } else {
                        tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.DatiRitenuta.CausalePagamento = nlapiLoadRecord('customrecord_clu_il_wht_type_income', tipologiaReddituale).getFieldValue('name');
                    }
                }
                //end RITENUTA D'ACCONTO (DI TESTATA)


                //DATI BOLLO
                // if (DocumentoXML_ValoriNumerici.Documento.DatiGeneraliDocumento.DatiBollo && tran.transaction.SoggettaABollo == "T"){
                //     tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.DatiBollo = {};
                //     tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.DatiBollo.BolloVirtuale = DocumentoXML_ValoriNumerici.Documento.DatiGeneraliDocumento.DatiBollo.BolloVirtuale;
                //     tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.DatiBollo.ImportoBollo  = DocumentoXML_ValoriNumerici.Documento.DatiGeneraliDocumento.DatiBollo.ImportoBollo;
                // }

                // DocumentoXML_ValoriNumerici.Documento.DatiGeneraliDocumento.DatiBollo.ImportoBollo
                if (tran.transaction.SoggettaABollo == "T") {
                    tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.DatiBollo = {};
                    //tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.DatiBollo.BolloVirtuale = "SI";
                    tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.DatiBollo.BolloVirtuale = datiTransazione.Documento.DatiGeneraliDocumento.DatiBollo.BolloVirtuale;

                    /*VECCHIA LOGICA DEL BOLLO*/ //tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.DatiBollo.ImportoBollo = _formatNumber(tran.transaction.HandlingCost, null, 'DatiBollo.ImportoBollo');

                    //NUOVA LOGICA BOLLO
                    _.each(tran.transaction.linee, function (linea) {
                        if (linea.IsStamp == 'T') {
                            //tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.DatiBollo.ImportoBollo = linea.PrezzoUnitario;
                            tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.DatiBollo.ImportoBollo = _formatNumber(datiTransazione.Documento.DatiGeneraliDocumento.DatiBollo.ImportoBollo, null, 'DatiBollo.ImportoBollo');
                        }
                    });
                    //end NUOVA LOGICA BOLLO

                    tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.DatiBollo.required = ['BolloVirtuale', 'ImportoBollo'];
                    //ExcludeHandlingCostLines = true;
                }
                //end DATI BOLLO

                //nlapiLogExecution('DEBUG', 'CassaPrevidenza', JSON.stringify(datiTransazione.Documento.DatiGeneraliDocumento.CassaPrevidenza));
                if (datiTransazione.Documento.DatiGeneraliDocumento.CassaPrevidenza) {
                    tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.DatiCassaPrevidenziale = datiTransazione.Documento.DatiGeneraliDocumento.CassaPrevidenza;
                }

                if (datiTransazione.Documento.DatiGeneraliDocumento.ScontoMaggiorazione) {
                    tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.ScontoMaggiorazione = datiTransazione.Documento.DatiGeneraliDocumento.ScontoMaggiorazione;
                }

                //tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.ImportoTotaleDocumento = _formatNumber(tran.transaction.ImportoTotale, null, 'DatiGeneraliDocumento.ImportoTotaleDocumento');
                tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.ImportoTotaleDocumento = _formatNumber(datiTransazione.Documento.DatiGeneraliDocumento.ImportoTotaleDocumento, null, 'DatiGeneraliDocumento.ImportoTotaleDocumento');

                if (datiTransazione.Documento.DatiGeneraliDocumento.Arrotondamento > 0) {
                    tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.Arrotondamento = _formatNumber(datiTransazione.Documento.DatiGeneraliDocumento.Arrotondamento, null, 'DatiGeneraliDocumento.Arrotondamento');
                }

                tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.Causale = tran.transaction.TipoDocumento == 'CustInvc' ? 'Fattura' + " - " + tran.transaction.Causale : 'Nota di credito' + " - " + tran.transaction.Causale;
                if(tran.transaction.TipoDocumentoAutofattura && (tran.transaction.TipoDocumentoAutofattura.indexOf("TD20 Autofattura per regolarizzazione") == 0)){
                    tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.Causale = tran.transaction.CausaleAutofattura.replace('’','\'');
                }

                tran.transaction.otherRefNum = nlapiLookupField(tran.transaction.TipoDocumento == 'CustInvc' ? 'invoice' : 'creditmemo', tran.transaction.Internalid, 'otherrefnum');

                tranObj.FatturaElettronicaBody.DatiGenerali.DatiOrdineAcquisto = [];

                _.each(tran.transaction.linee, function (linea) {
                    var CurrentOrdineActuisto = {};

                    if (OverrideRiferimentoNumeroLinea) {
                        CurrentOrdineActuisto.RiferimentoNumeroLinea = linea[IdFieldOverrideNumeroLinea];
                        if (typeof CurrentOrdineActuisto.RiferimentoNumeroLinea == 'undefined') {
                            delete CurrentOrdineActuisto['RiferimentoNumeroLinea'];
                        }
                    }

                    if (tran.transaction.otherRefNum) {
                        CurrentOrdineActuisto.IdDocumento = tran.transaction.otherRefNum;
                    } else {
                        CurrentOrdineActuisto.IdDocumento = '0';
                    }
                    if (OverrideNumItem) {
                        CurrentOrdineActuisto.NumItem = linea[IdFieldOverrideNumItem];
                        if (typeof CurrentOrdineActuisto.NumItem == 'undefined') {
                            delete CurrentOrdineActuisto['NumItem'];
                        }
                    }

                    if (LocalConfig) {
                        if (typeof LocalConfig.codiceCommessaConvenzione != 'undefined') {
                            if (LocalConfig.codiceCommessaConvenzione) {
                                CurrentOrdineActuisto.CodiceCommessaConvenzione = tran.transaction.CodiceCommessaConvenzione;
                            }
                        }
                    }

                    CurrentOrdineActuisto.CodiceCUP = tran.transaction.CodiceCUP;
                    CurrentOrdineActuisto.CodiceCIG = tran.transaction.CodiceCIG;

                    if (OverrideRiferimentoNumeroLinea) {
                        if (CurrentOrdineActuisto.RiferimentoNumeroLinea) {
                            tranObj.FatturaElettronicaBody.DatiGenerali.DatiOrdineAcquisto.push(CurrentOrdineActuisto);
                        }
                    } else {
                        tranObj.FatturaElettronicaBody.DatiGenerali.DatiOrdineAcquisto.push(CurrentOrdineActuisto);
                    }

                });


                //#SALVOFIX
                //if (tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.TipoDocumento == "TD04" && tran.transaction.CreatedFromType == "CustInvc") {
                if (tran.transaction.TipoDocumento == "CustCred" && tran.transaction.CreatedFromType == "CustInvc") {
                    tranObj.FatturaElettronicaBody.DatiGenerali.DatiFattureCollegate = {};
                    tranObj.FatturaElettronicaBody.DatiGenerali.DatiFattureCollegate.IdDocumento = tran.transaction.CreatedFromNumber;
                    tranObj.FatturaElettronicaBody.DatiGenerali.DatiFattureCollegate.Data = _formatDate(tran.transaction.CreatedFromDate);
                    tranObj.FatturaElettronicaBody.DatiGenerali.DatiFattureCollegate.CodiceCUP = tran.transaction.CreatedFromCodiceCUP;
                    tranObj.FatturaElettronicaBody.DatiGenerali.DatiFattureCollegate.CodiceCIG = tran.transaction.CreatedFromCodiceCIG;
                }


                //Valorizzazione dei DatiDDT [VECCHIA]
                // if (tran.transaction.CreatedFromInternalId) {
                //     tranObj.FatturaElettronicaBody.DatiGenerali.DatiDDT = [];
                //     if (schedScriptHandler) {
                //         schedScriptHandler.checkIfICanContinueOrRescheduleScript();
                //     }
                //     var relatedDDTSrch = nlapiLoadSearch(null, 'customsearch_clu_il_ddt_from_sales_order');
                //     //nlapiLogExecution('DEBUG', 'nlobjSearchFilter 579', 'pre');
                //     relatedDDTSrch.addFilter(new nlobjSearchFilter('internalid', 'createdfrom', 'anyof', tran.transaction.CreatedFromInternalId));
                //     //nlapiLogExecution('DEBUG', 'nlobjSearchFilter 579', 'post');
                //     var oResultDDTSet = relatedDDTSrch.runSearch();
                //     var results = oResultDDTSet.getResults(0, 1000);
                //
                //     _.each(results, function (ddt) {
                //         var ddtObj = {};
                //         ddtObj.NumeroDDT = ddt.getValue('tranid');
                //         ddtObj.DataDDT = _formatDate(ddt.getValue('trandate'));
                //         tranObj.FatturaElettronicaBody.DatiGenerali.DatiDDT.push(ddtObj);
                //     });
                // }
                //end Valorizzazione dei DatiDDT [VECCHIA]

                //Valorizzazione DatiDDT
                //currentTransaction.getLineItemValue('item','custcol_clu_ddtref_relatedddt', '1')

                var ddtData = [];
                var NumberOfTransactionLines = currentTransaction.getLineItemCount('item');

                //nlapiLogExecution('DEBUG', 'RelatedDDT', 'NumberOfTransactionLines: ' + NumberOfTransactionLines);

                for (var iCountItemLines = 1; iCountItemLines <= NumberOfTransactionLines; iCountItemLines++) {
                    var CurrentDDTRefJson = currentTransaction.getLineItemValue('item', 'custcol_clu_ddtref_relatedddt', iCountItemLines);

                    if (CurrentDDTRefJson) {

                        //nlapiLogExecution('DEBUG', 'RelatedDDT', 'CurrentDDTRefJson: ' + JSON.stringify(CurrentDDTRefJson));

                        _.each(JSON.parse(CurrentDDTRefJson), function (elem) {

                            var ddtObj = {};

                            ddtObj.NumeroDDT = elem.name;
                            ddtObj.DataDDT = _formatDate(elem.date);

                            if (OverrideRiferimentoNumeroLinea_DDT) {
                                var OverrideNumeroLine = currentTransaction.getLineItemValue('item', IdFieldRiferimentoNumeroLinea_DDT, iCountItemLines);

                                //nlapiLogExecution('DEBUG', 'RelatedDDT adding Line Number', OverrideNumeroLine);

                                ddtObj.RiferimentoNumeroLinea = OverrideNumeroLine;
                            } else {

                                //nlapiLogExecution('DEBUG', 'RelatedDDT adding Line Number', iCountItemLines);

                                ddtObj.RiferimentoNumeroLinea = iCountItemLines; // valore preso da fattura [spr] line number
                            }
                            ddtData.push(ddtObj);
                        });
                    }
                }

                if (ddtData.length > 0) {
                    tranObj.FatturaElettronicaBody.DatiGenerali.DatiDDT = JSON.parse(JSON.stringify(ddtData));
                }

                //nlapiLogExecution('DEBUG', 'RelatedDDT', 'shouldInsertDDT: ' + JSON.stringify(tranObj.FatturaElettronicaBody.DatiGenerali.DatiDDT));

                //end Valorizzazione DatiDDT

                tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto = {};
                if (tran.transaction.VettoreId) {
                    tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.DatiAnagraficiVettore = {};
                    tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.DatiAnagraficiVettore.IdFiscaleIVA = {};
                    tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.DatiAnagraficiVettore.IdFiscaleIVA.IdPaese = tran.transaction.VettoreNazione;

                    if (schedScriptHandler) {
                        schedScriptHandler.checkIfICanContinueOrRescheduleScript();
                    }
                    var VendVatRegNumber = nlapiLookupField('vendor', tran.transaction.VettoreId, 'vatregnumber');
                    VendVatRegNumber = VendVatRegNumber ? VendVatRegNumber.replace(/^\D{0,2}/g, '') : '';

                    tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.DatiAnagraficiVettore.IdFiscaleIVA.IdCodice = VendVatRegNumber;

                    tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.DatiAnagraficiVettore.CodiceFiscale = tran.transaction.VettoreCodiceFiscale;

                    tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.DatiAnagraficiVettore.Anagrafica = {};
                    tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.DatiAnagraficiVettore.Anagrafica.Denominazione = tran.transaction.Vettore.substr(0, 80);
                    tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.DatiAnagraficiVettore.IdFiscaleIVA.required = ['IdPaese', 'IdCodice'];
                    tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.DatiAnagraficiVettore.Anagrafica.required = ['Denominazione'];
                }

                tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.CausaleTrasporto = tran.transaction.CausaleTrasporto;
                tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.NumeroColli = tran.transaction.NumeroColli;
                tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.Descrizione = tran.transaction.DescrizioneVettore;
                tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.PesoLordo = tran.transaction.PesoLordo ? _formatNumber(tran.transaction.PesoLordo, null, 'FatturaElettronicaBody.DatiGenerali.DatiTrasporto.PesoLordo') : '';
                // tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.DataOraRitiro = tran.transaction.DataOraRitiro;
                // tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.TipoResa = tran.transaction.TipoResa;


                // if (tran.transaction.Indirizzo) {
                //     tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.IndirizzoResa = {};
                //     tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.IndirizzoResa.Indirizzo = tran.transaction.Indirizzo;
                //     tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.IndirizzoResa.CAP = tran.transaction.CAP;
                //     tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.IndirizzoResa.Comune = tran.transaction.Comune;
                //     tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.IndirizzoResa.Provincia = tran.transaction.Provincia == 'Cuneo' ? 'CN' : tran.transaction.Provincia;
                //     tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.IndirizzoResa.Nazione = tran.transaction.Nazione;
                //     tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.IndirizzoResa.required = ['Indirizzo', 'CAP', 'Comune', 'Nazione'];
                //     if (tran.transaction.Nazione == 'IT') tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.IndirizzoResa.required.push('Provincia');
                // }

                var sf = [];
                sf.push(new nlobjSearchFilter('internalid', null, 'is', tran.transaction.LocationId));

                var cols = [];
                cols.push(new nlobjSearchColumn('internalid'));
                cols.push(new nlobjSearchColumn('name'));
                cols.push(new nlobjSearchColumn('address1', 'returnaddress'));
                cols.push(new nlobjSearchColumn('zip', 'returnaddress'));
                cols.push(new nlobjSearchColumn('city', 'returnaddress'));
                cols.push(new nlobjSearchColumn('state', 'returnaddress'));
                cols.push(new nlobjSearchColumn('countrycode', 'returnaddress'));

                if (tran.transaction.LocationId != '' && tran.transaction.LocationId != undefined) {
                    var locations = nlapiSearchRecord('location', null, sf, cols);

                    if (locations.length > 0 && (locations[0].getValue('countrycode', 'returnaddress') != '')) {
                        //nlapiLogExecution('DEBUG', 'IndirizzoResa', 'IndirizzoResa, quello della Location');
                        tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.IndirizzoResa = {};
                        tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.IndirizzoResa.Indirizzo = locations[0].getValue('address1', 'returnaddress');
                        tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.IndirizzoResa.CAP = locations[0].getValue('zip', 'returnaddress');
                        tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.IndirizzoResa.Comune = locations[0].getValue('city', 'returnaddress');
                        tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.IndirizzoResa.Provincia = locations[0].getValue('state', 'returnaddress');
                        tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.IndirizzoResa.Nazione = locations[0].getValue('countrycode', 'returnaddress');
                        tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.IndirizzoResa.required = ['Indirizzo', 'CAP', 'Comune', 'Nazione'];
                        if (tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.IndirizzoResa.Nazione == 'IT') tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.IndirizzoResa.required.push('Provincia');
                    } else if (locations[0].getValue('countrycode', 'returnaddress') == '') {
                        //nlapiLogExecution('DEBUG', 'IndirizzoResa', 'IndirizzoResa, quello della Subsidiary');
                        //se non c'è un return address per la Location, allora lo prendo dalla Subsidiary
                        tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.IndirizzoResa = {};
                        tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.IndirizzoResa.Indirizzo = tran.subsidiary.ReturnAddress;
                        tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.IndirizzoResa.CAP = tran.subsidiary.ReturnZip;
                        tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.IndirizzoResa.Comune = tran.subsidiary.ReturnCity;
                        tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.IndirizzoResa.Provincia = tran.subsidiary.ReturnState;
                        tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.IndirizzoResa.Nazione = tran.subsidiary.ReturnCountry;
                        tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.IndirizzoResa.required = ['Indirizzo', 'CAP', 'Comune', 'Nazione'];
                        if (tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.IndirizzoResa.Nazione == 'IT') tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.IndirizzoResa.required.push('Provincia');
                    } else {
                        //nlapiLogExecution('DEBUG', 'IndirizzoResa', 'No IndirizzoResa');
                    }

                } else {
                    //nlapiLogExecution('DEBUG', 'IndirizzoResa', 'IndirizzoResa, quello della Subsidiary');
                    //se la Location non è valorizzata, allora lo prendo dalla Subsidiary
                    tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.IndirizzoResa = {};
                    tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.IndirizzoResa.Indirizzo = tran.subsidiary.ReturnAddress;
                    tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.IndirizzoResa.CAP = tran.subsidiary.ReturnZip;
                    tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.IndirizzoResa.Comune = tran.subsidiary.ReturnCity;
                    tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.IndirizzoResa.Provincia = tran.subsidiary.ReturnState;
                    tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.IndirizzoResa.Nazione = tran.subsidiary.ReturnCountry;
                    tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.IndirizzoResa.required = ['Indirizzo', 'CAP', 'Comune', 'Nazione'];
                    if (tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.IndirizzoResa.Nazione == 'IT') tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.IndirizzoResa.required.push('Provincia');
                }
                //nlapiLogExecution('DEBUG', 'IndirizzoResa', JSON.stringify(tranObj.FatturaElettronicaBody.DatiGenerali.DatiTrasporto.IndirizzoResa));


                tranObj.FatturaElettronicaBody.DatiBeniServizi = {};
                tranObj.FatturaElettronicaBody.DatiBeniServizi.DettaglioLinee = [];
                var PresenceOfNatura = {};
                PresenceOfNatura.atLeastOneHasNatura = false;
                var DatiRiepilogoIndex = {};
                var newCausale = '';

                // ******** Recupero le informazioni relative alla LETTERA DI INTENTI; esse saranno da inserire solo nel primo item, ecco perché non le mappo nelle sublist.
                try {
                    var sf = [];
                    sf.push(new nlobjSearchFilter('internalid', null, 'anyof', tran.transaction.Internalid));
                    var cols = [];
                    cols.push(new nlobjSearchColumn('internalid'));
                    cols.push(new nlobjSearchColumn('custbody_clu_lint_letterofintent'));
                    cols.push(new nlobjSearchColumn('custrecord_clu_lint_letintdate', 'custbody_clu_lint_letterofintent'));
                    cols.push(new nlobjSearchColumn('custrecord_clu_lint_letintnumber', 'custbody_clu_lint_letterofintent'));
                    cols.push(new nlobjSearchColumn('custrecord_clu_lint_first_block_prot_n', 'custbody_clu_lint_letterofintent'));
                    cols.push(new nlobjSearchColumn('custrecord_clu_lint_second_block_prot_n', 'custbody_clu_lint_letterofintent'));
                    cols.push(new nlobjSearchColumn('custrecord_clu_lint_data_protocoll_telem', 'custbody_clu_lint_letterofintent'));
                    var letterOfIntentData = nlapiSearchRecord('transaction', null, sf, cols);
                    //nlapiLogExecution('DEBUG', 'custbody_clu_lint_letterofintent', JSON.stringify(letterOfIntentData[0].getValue('custbody_clu_lint_letterofintent')));
                    if (letterOfIntentData[0].getValue('custbody_clu_lint_letterofintent') != '') {
                        var intentNum = letterOfIntentData[0].getValue('custrecord_clu_lint_letintnumber', 'custbody_clu_lint_letterofintent');
                        var intentDate = letterOfIntentData[0].getValue('custrecord_clu_lint_letintdate', 'custbody_clu_lint_letterofintent');
                        var protN = letterOfIntentData[0].getValue('custrecord_clu_lint_first_block_prot_n', 'custbody_clu_lint_letterofintent');
                        var protNs = letterOfIntentData[0].getValue('custrecord_clu_lint_second_block_prot_n', 'custbody_clu_lint_letterofintent');
                        var date = letterOfIntentData[0].getValue('custrecord_clu_lint_data_protocoll_telem', 'custbody_clu_lint_letterofintent');

                        if(is2022Einv){//if 2022
                            var _LetteraIntento = {};
                            _LetteraIntento.TipoDato = 'INTENTO';
                            _LetteraIntento.RiferimentoTesto = (protN ? protN : '') + "-" + (protNs ? protNs : '');
                            _LetteraIntento.RiferimentoData = date ? _formatDate(date, 'Data Protocollo Telematico') : '';
                            datiTransazione.Documento.DettaglioLinee[0].AltriDatiGestionali.push(_LetteraIntento);
                            newCausale = "Dichiar. intento prot. " + (protN ? protN : '') + "-" + (protNs ? protNs : '');
                        }else{
                            var _LetteraIntento = {};
                            _LetteraIntento.TipoDato = 'D.Intento';
                            _LetteraIntento.RiferimentoTesto = 'Dichiarazione di Intento';
                            _LetteraIntento.RiferimentoNumero = intentNum ? intentNum + '.00' : '';
                            _LetteraIntento.RiferimentoData = intentDate ? _formatDate(intentDate, 'letterOfIntentData[0].getValue(\'custrecord_clu_lint_letintdate\', \'custbody_clu_lint_letterofintent\')') : '';
                            datiTransazione.Documento.DettaglioLinee[0].AltriDatiGestionali.push(_LetteraIntento);
                            newCausale = "Dichiar. intento prot. " + (protN ? protN : '') + "-" + (protNs ? protNs : '');
                        }
                    }

                } catch (exc) {
                    //nlapiLogExecution('DEBUG', 'exception', 'Manca il bundle della lettera di intenti.');
                }
                // ++++++++ Recupero le informazioni relative alla lettera di intenti...
                if(newCausale != '') {
                    var causale = tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.Causale.replace('Fattura - ', '').replace('Nota di credito - ', '');
                    causale = causale + ' - ' + newCausale;
                    tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento['Causale'] = causale;
                }

                //nlapiLogExecution('DEBUG', 'DettaglioLinee', JSON.stringify(datiTransazione.Documento.DettaglioLinee));
                tranObj.FatturaElettronicaBody.DatiBeniServizi.DettaglioLinee = datiTransazione.Documento.DettaglioLinee;

                /*EINVOICE 2022 - YASS divisa != EUR*/
                var currency = tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.Divisa;
                var exchRate = nlapiLookupField(tran.transaction.TipoDocumento == 'CustInvc' ? 'invoice' : 'creditmemo', tran.transaction.Internalid, 'exchangerate');
                if (is2022Einv && currency != 'EUR') {//if 2022
                    for (var i = 0; i < tranObj.FatturaElettronicaBody.DatiBeniServizi.DettaglioLinee.length; i++) {
                        exchRate = parseFloat(exchRate);
                        if(exchRate == 1){
                            exchRate = exchRate.toFixed(8);
                        }
                        var altriDatiGestione = {};
                        altriDatiGestione.TipoDato = 'TC';
                        altriDatiGestione.RiferimentoTesto = 'Tasso di cambio applicato a imponibile, imposta e riepilogo';
                        altriDatiGestione.RiferimentoNumero = exchRate;
                        altriDatiGestione.RiferimentoData = tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.Data;

                        if(tranObj.FatturaElettronicaBody.DatiBeniServizi.DettaglioLinee[i].AltriDatiGestionali) {
                            if (!Array.isArray(tranObj.FatturaElettronicaBody.DatiBeniServizi.DettaglioLinee[i].AltriDatiGestionali)) {
                                tranObj.FatturaElettronicaBody.DatiBeniServizi.DettaglioLinee[i].AltriDatiGestionali = [tranObj.FatturaElettronicaBody.DatiBeniServizi.DettaglioLinee[i].AltriDatiGestionali];
                            }
                        }else{
                            tranObj.FatturaElettronicaBody.DatiBeniServizi.DettaglioLinee[i].AltriDatiGestionali = [];
                        }
                        tranObj.FatturaElettronicaBody.DatiBeniServizi.DettaglioLinee[i].AltriDatiGestionali.push(altriDatiGestione);
                    }
                }

                //nlapiLogExecution('DEBUG', 'DatiRiepilogo', JSON.stringify(datiTransazione.Documento.DatiRiepilogo));
                tranObj.FatturaElettronicaBody.DatiBeniServizi.DatiRiepilogo = datiTransazione.Documento.DatiRiepilogo;


                var dueDatesObj = JSON.parse(tran.transaction.DueDatesJSON);
                var numberOfDueDates = 0;
                if (dueDatesObj.oaDueDates) {
                    numberOfDueDates = dueDatesObj.oaDueDates.length;
                }

                if (numberOfDueDates > 0) {
                    tranObj.FatturaElettronicaBody.DatiPagamento = {};
                    // CondizioniPagamento, valori ammessi:
                    // [TP01]: pagamento a rate
                    // [TP02]: pagamento completo
                    // [TP03]: anticipo
                    tranObj.FatturaElettronicaBody.DatiPagamento.CondizioniPagamento = numberOfDueDates == 1 ? "TP02" : numberOfDueDates > 1 ? "TP01" : "TP03";
                    if (numberOfDueDates > 1) {
                        tranObj.FatturaElettronicaBody.DatiPagamento.DettaglioPagamento = [];
                        var modalitaPagamento = _getModalitaPagamento(tran.transaction.MetodoPagamento);
                        _.each(dueDatesObj.oaDueDates, function (duedate, id) {
                            var dettaglioPagamentoObj = {};
                            dettaglioPagamentoObj.ModalitaPagamento = modalitaPagamento;
                            dettaglioPagamentoObj.DataScadenzaPagamento = _formatDate_duedate(duedate.dateYMD);
                            dettaglioPagamentoObj.ImportoPagamento = _formatNumber(duedate.amount, null, 'dettaglioPagamentoObj.ImportoPagamento');
                            dettaglioPagamentoObj.IBAN = tran.transaction.CompanyBank ? tran.transaction.CompanyBankIBAN : "";
                            if (!dettaglioPagamentoObj.IBAN) {
                                dettaglioPagamentoObj.ABI = tran.transaction.CompanyBankABI;
                                dettaglioPagamentoObj.CAB = tran.transaction.CompanyBankCAB;
                            }
                            tranObj.FatturaElettronicaBody.DatiPagamento.DettaglioPagamento.push(dettaglioPagamentoObj);
                        });
                    } else if (numberOfDueDates == 1) {
                        tranObj.FatturaElettronicaBody.DatiPagamento.DettaglioPagamento = {};
                        tranObj.FatturaElettronicaBody.DatiPagamento.DettaglioPagamento.ModalitaPagamento = _getModalitaPagamento(tran.transaction.MetodoPagamento);
                        tranObj.FatturaElettronicaBody.DatiPagamento.DettaglioPagamento.DataScadenzaPagamento = _formatDate_duedate(dueDatesObj.oaDueDates[0].dateYMD);
                        tranObj.FatturaElettronicaBody.DatiPagamento.DettaglioPagamento.ImportoPagamento = _formatNumber(dueDatesObj.oaDueDates[0].amount, null, 'DettaglioPagamento.ImportoPagamento');
                        tranObj.FatturaElettronicaBody.DatiPagamento.DettaglioPagamento.IBAN = tran.transaction.CompanyBank ? tran.transaction.CompanyBankIBAN : "";
                        if (!tranObj.FatturaElettronicaBody.DatiPagamento.DettaglioPagamento.IBAN) {
                            tranObj.FatturaElettronicaBody.DatiPagamento.DettaglioPagamento.ABI = tran.transaction.CompanyBankABI;
                            tranObj.FatturaElettronicaBody.DatiPagamento.DettaglioPagamento.CAB = tran.transaction.CompanyBankCAB;
                        }
                    }

                    tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.required = ['TipoDocumento', 'Divisa', 'Data', 'Numero'];
                }

                //START GESTIONE ALLEGATI

                /*
                <Allegati>
                    <NomeAttachment></NomeAttachment>
                    <FormatoAttachment></FormatoAttachment>
                    <DescrizioneAttachment></DescrizioneAttachment>
                    <Attachment></Attachment>
                </Allegati>*/

                var numberOfAttachments = currentTransaction.getLineItemCount('recmachcustrecord_il_transaction_attach');

                if (numberOfAttachments > 0) {
                    var attachments = [];
                    for (var i = 1; i <= numberOfAttachments; i++) {
                        var attachmentId = currentTransaction.getLineItemValue('recmachcustrecord_il_transaction_attach', 'custrecord_il_einvoice_attachment', i);
                        var attachmentFile = nlapiLoadFile(attachmentId);
                        var attachment = {};
                        attachment.NomeAttachment = attachmentFile.getName();

                        var extension = 'PDF';
                        if (attachment.NomeAttachment.indexOf('.') > -1) {
                            extension = attachment.NomeAttachment.substring(attachment.NomeAttachment.lastIndexOf(".") + 1);
                        }

                        attachment.FormatoAttachment = extension.toUpperCase();
                        attachment.DescrizioneAttachment = attachment.NomeAttachment;
                        attachment.Attachment = attachmentFile.getValue();

                        attachments.push(attachment);
                    }

                    tranObj.FatturaElettronicaBody.Allegati = attachments;
                }



                var validationObj = _validateObj(tranObj);

                if (!validationObj.valid) {
                    if (typeof result.additionalData[tran.transaction.Numero + '_' + tran.transaction.Internalid] == 'undefined') {
                        result.additionalData[tran.transaction.Numero + '_' + tran.transaction.Internalid] = [];
                    }
                    result.additionalData[tran.transaction.Numero + '_' + tran.transaction.Internalid].push("Campi obbligatori mancanti: " + validationObj.missingFields.join(", "));
                }
            } catch (err) {
                nlapiLogExecution('ERROR', 'err 2', 'error: ' + JSON.stringify(err));
                if (typeof result.additionalData[extTran.transaction.Numero + '_' + extTran.transaction.Internalid] == 'undefined') {
                    result.additionalData[extTran.transaction.Numero + '_' + extTran.transaction.Internalid] = [];
                }
                result.additionalData[extTran.transaction.Numero + '_' + extTran.transaction.Internalid].push('ERROR: ' + err.toString());
            }

            return result;
        };

        var _getEsigibilita = function (splitPayment, cashBasis, natura) {
            var esigibilita;

            if (splitPayment == "T") {
                esigibilita = "S"
            } else if (cashBasis == "T") {
                esigibilita = "D"
            } else {
                esigibilita = "I"
            }

            if (natura == "N6") {
                esigibilita = "I"
            }

            return esigibilita;
        };

        var _getModalitaPagamento = function (metodoPagamento, duedate) {

            if (metodoPagamento) {
                var paymentMethodRecord = nlapiLoadRecord('customrecord_clu_il53', metodoPagamento);
                var paymentMethodCode = paymentMethodRecord.getFieldText('custrecord_clu_il_etranpmntmethodcode');
                //nlapiLogExecution('DEBUG', 'deb Yass', 'paymentMethodCode: ' + paymentMethodCode);
                if (paymentMethodCode) {
                    return paymentMethodCode;
                } else {
                    if (typeof result.additionalData[extTran.transaction.Numero + '_' + extTran.transaction.Internalid] == 'undefined') {
                        result.additionalData[extTran.transaction.Numero + '_' + extTran.transaction.Internalid] = [];
                    }
                    result.additionalData[extTran.transaction.Numero + '_' + extTran.transaction.Internalid].push('No E-Transaction Payment Method Code found. Please choose a code in the payment method');
                    //nlapiLogExecution('DEBUG', 'deb Yass', 'metodoPagamento: ' + metodoPagamento);
                    return '';
                }

            } else {
                if (typeof result.additionalData[extTran.transaction.Numero + '_' + extTran.transaction.Internalid] == 'undefined') {
                    result.additionalData[extTran.transaction.Numero + '_' + extTran.transaction.Internalid] = [];
                }
                result.additionalData[extTran.transaction.Numero + '_' + extTran.transaction.Internalid].push('No Payment Method was selected for the Transaction');
                return '';
            }
        };

        // TODO AR: questa funzione, da dove l'abbiamo presa???
        // non formatta gli 0 (perche' if (0) è false,
        // in caso di errore, ritorna undefined e non logga niente!
        // se poi si aspetta un numero, cosa ci fa una parsefloat dentro?
        // E se si aspetta sia un numero che una stringa, perche' testa if(number) e in caso contrario restituisce stringa vuota?
        var _formatNumber = function (number, decimals, what) {

            if (!decimals) {
                decimals = 2;
            }

            if (number != Infinity) {
                if (typeof number != 'number') {
                    number = number.replace(/[^0-9.,]+/g, '');
                    try {
                        number = parseFloat(number, 10);
                    } catch (exc) {
                        //nlapiLogExecution('ERROR', 'shipItems', 'caller: ' + what + ' cannot parsefloat: ' + exc.toString());
                        if (typeof result.additionalData[extTran.transaction.Numero + '_' + extTran.transaction.Internalid] == 'undefined') {
                            result.additionalData[extTran.transaction.Numero + '_' + extTran.transaction.Internalid] = [];
                        }
                        result.additionalData[extTran.transaction.Numero + '_' + extTran.transaction.Internalid].push('formatNumber function has failed because "' + number + '" is not a valid number');
                        return '0.00';
                    }
                }

                var w = number.toFixed(decimals),
                    k = w | 0,
                    b = number < 0 ? 1 : 0,
                    u = Math.abs(w - k),
                    d = ('' + u.toFixed(decimals)).substr(2, decimals),
                    s = '' + k,
                    i = s.length,
                    r = '';

                var returnValue = s.substr(0, i + 3) + r + (d ? '.' + d : '');
                return returnValue;
            } else {
                //nlapiLogExecution('DEBUG', 'formatNumber', 'caller: ' + what + ' specificato un numero non valido (' + number + ') returning 0.00');
                return '0.00';
            }
        };

        var _formatDate = function (data, identif) {
            var parsedData;
            try {
                if (typeof data != 'object') {
                    parsedData = nlapiStringToDate(data);
                }

                var month = parsedData.getMonth() + 1;
                month = month < 10 ? '0' + month : month;
                var day = parsedData.getDate();
                day = day < 10 ? '0' + day : day;
                return parsedData.getFullYear() + '-' + month + '-' + day;
            } catch (err) {
                if (typeof result.additionalData[extTran.transaction.Numero + '_' + extTran.transaction.Internalid] == 'undefined') {
                    result.additionalData[extTran.transaction.Numero + '_' + extTran.transaction.Internalid] = [];
                }
                result.additionalData[extTran.transaction.Numero + '_' + extTran.transaction.Internalid].push('The date has a wrong format (' + data + ') - tag: ' + identif)
            }
        };
        var _formatDate_duedate = function (data, identif) {

            try {

                var year = data.substring(0, 4);
                var month = data.substring(4, 6);
                var day = data.substring(6, 8);
                return year + '-' + month + '-' + day;
            } catch (err) {
                if (typeof result.additionalData[extTran.transaction.Numero + '_' + extTran.transaction.Internalid] == 'undefined') {
                    result.additionalData[extTran.transaction.Numero + '_' + extTran.transaction.Internalid] = [];
                }
                result.additionalData[extTran.transaction.Numero + '_' + extTran.transaction.Internalid].push('The date has a wrong format (' + data + ') - tag: ' + identif);
            }
        };
        var _getTipoCessionePrestazione = function (itemType, amount) {

            //nlapiLogExecution('DEBUG', 'shipItems', 'itemType: ' + itemType);

            if (itemType == "discountitem") {
                return "SC"
            } else if (itemType == "OthCharge" && amount >= 0) {
                return "AC"
            } else if (itemType == "OthCharge" && amount < 0) {
                return "AB"
            }
        };

        var _validateObj = function (obj, missingFields) {
            ////nlapiLogExecution('DEBUG', 'oggetto da validare', JSON.stringify(obj));
            if (!missingFields) {
                missingFields = [];
            }
            _.each(obj, function (subObj, key) {
                if (subObj && typeof subObj === 'object') {
                    _.each(subObj, function (ob, key) {
                        if (ob == "") {
                            delete subObj[key];
                        }
                    });


                    if (subObj.required && subObj.required.length > 0) {

                        if (typeof subObj.enhancedDiagnosticMessage != 'undefined') {
                            _.each(subObj.required, function (requiredValue, index) {
                                if (!subObj[requiredValue]) {
                                    var enhancedDiagnosticMessage = null;

                                    if (typeof subObj.enhancedDiagnosticMessage[index] != 'undefined') {
                                        enhancedDiagnosticMessage = subObj.enhancedDiagnosticMessage[index];

                                        var chiave = key;
                                        if (!isNaN(parseInt(key, 10))) {
                                            chiave = 'Linea ' + parseInt(key, 10) + 1;
                                        }
                                        missingFields.push(chiave + '.' + enhancedDiagnosticMessage);
                                    } else {
                                        var chiave = key;
                                        if (!isNaN(parseInt(key, 10))) {
                                            chiave = 'Linea ' + parseInt(key, 10) + 1;
                                        }
                                        missingFields.push(chiave + '.' + requiredValue);
                                    }

                                }
                            });
                            delete subObj.required;
                            delete subObj.enhancedDiagnosticMessage;
                        } else {
                            _.each(subObj.required, function (requiredValue) {
                                if (!subObj[requiredValue]) {
                                    var chiave = key;
                                    if (!isNaN(parseInt(key, 10))) {
                                        chiave = 'Linea ' + parseInt(key, 10) + 1;
                                    }
                                    missingFields.push(chiave + '.' + requiredValue);
                                }
                            });
                            delete subObj.required;
                        }


                    }


                    _validateObj(subObj, missingFields);
                }
            });
            return missingFields.length > 0 ? {
                valid: false,
                missingFields: missingFields
            } : {
                valid: true
            };
        };

        var _getXMLEInvoice = function (idTransactionArr, schedScriptHandler) {

            var Config = eDocumentNumbersExtractor.LoadConfigFileIfExistent();
            //nlapiLogExecution('DEBUG', 'Config', JSON.stringify(Config));
            var DefaultSSId = 'customsearch_clu_il_einvoice';

            //nlapiLogExecution('DEBUG', 'Config search default', DefaultSSId);

            if (Config) {

                //nlapiLogExecution('DEBUG', 'Config search overrideWithSSID', Config.overrideWithSSID);

                if (typeof Config.overrideWithSSID != 'undefined') {
                    DefaultSSId = Config.overrideWithSSID;
                }
            }

            //nlapiLogExecution('DEBUG', 'Config search', DefaultSSId);

            var src = nlapiLoadSearch(null, DefaultSSId);
            src.addFilter(new nlobjSearchFilter('internalid', null, 'anyof', idTransactionArr));
            var nlSearchResults = _NS.fetchAllSearchResults(src);
            var searchResults = _NS.nlSearchResultsToObjectsArray(nlSearchResults, src.getColumns());
            //nlapiLogExecution('DEBUG', 'searchResults', JSON.stringify(searchResults));

            var transactions = [];

            var groupedEntries = _.groupBy(searchResults, function (entry) {
                return entry.Internalid;
            });

            _.each(groupedEntries, function (entries, idTran) {
                var transaction = entries[0];
                //_.findWhere(entries, {"LineID": "1"});
                transaction.linee = entries;
                transactions.push(_splitObj(transaction));
            });

            var retObj = {};
            retObj.EInvoices = {};
            retObj.Errors = {};
            var tranXMLObj = {};
            var x2js = new X2JS();

            var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');

            var subRec;

            // transactions è l'insieme delle transazioni che bisogna processare:
            _.each(transactions, function (transaction) {

                // transaction è composto da questi 2 elementi
                // - .customer: contiene tutti i dati del customer
                // - .transaction: contiene tutti i dati della transazione

                var subsidiaryId = transaction.transaction.subsidiaryId;
                if (schedScriptHandler) {
                    schedScriptHandler.checkIfICanContinueOrRescheduleScript();
                }
                if (!isOW) {
                    subRec = nlapiLoadConfiguration('companyinformation');
                } else {
                    subRec = nlapiLoadRecord('subsidiary', subsidiaryId);
                }


                var formatoTrasmissione;
                if (transaction.transaction.IPACode != "" || transaction.transaction.IPACode == "999999") {
                    formatoTrasmissione = "FPA12";
                } else if (transaction.transaction.SDICode != "" || transaction.transaction.SDICode == "0000000") {
                    formatoTrasmissione = "FPR12";
                }


                var xmlString = '<?xml version="1.0" encoding="utf-8"?><p:FatturaElettronica xmlns:ds="http://www.w3.org/2000/09/xmldsig#" xmlns:p="http://ivaservizi.agenziaentrate.gov.it/docs/xsd/fatture/v1.2" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" versione="' + formatoTrasmissione + '" xsi:schemaLocation="http://ivaservizi.agenziaentrate.gov.it/docs/xsd/fatture/v1.2 http://www.fatturapa.gov.it/export/fatturazione/sdi/fatturapa/v1.2/Schema_del_file_xml_FatturaPA_versione_1.2.xsd">';
                //xmlString= xmlString+ '<p:import namespace="http://www.w3.org/2000/09/xmldsig#" schemaLocation="xmldsig-core-schema.xsd"/>'


                //nlapiLogExecution('DEBUG', '_getXMLEInvoice!!', 'getExecutionContext: ' + nlapiGetContext().getExecutionContext());
                var resTrans = _getTranObjFromRecord2021(Config, transaction, subRec, schedScriptHandler);
                var tranObj = resTrans.tranObj;
                var additionalData = resTrans.additionalData;
                /**SALVO INIT*/
                nlapiLogExecution('DEBUG', 'tranObj original', JSON.stringify(tranObj));
                var customerId = transaction.customer.InternalId;
                var responseBody = {};
                var enrichJsonTemplateIdCustomer = nlapiLookupField('customer', customerId, 'custentity_il_customer_einvoice_template');
                var enrichJsonTemplateIdSubsidiary;
                enrichJsonTemplateIdSubsidiary = subRec.getFieldValue('custrecord_il_sub_einvoice_template');
                if (isOW && !enrichJsonTemplateIdSubsidiary) {
                    var companyInformation = nlapiLoadConfiguration('companyinformation');
                    enrichJsonTemplateIdCompanyInformation = companyInformation.getFieldValue('custrecord_il_sub_einvoice_template');
                    enrichJsonTemplateIdSubsidiary = enrichJsonTemplateIdSubsidiary ? enrichJsonTemplateIdSubsidiary : enrichJsonTemplateIdCompanyInformation;
                }
                var enrichJsonTemplateId = enrichJsonTemplateIdCustomer ? enrichJsonTemplateIdCustomer : enrichJsonTemplateIdSubsidiary;
                if (enrichJsonTemplateId) {
                    var url = nlapiResolveURL('SUITELET', 'customscript_il_dispatcher_einvoice_su', 'customdeploy_il_dispatcher_einvoice_su', true);
                    var payload = {
                        customerId: customerId,
                        transactionId: transaction.transaction.Internalid,
                        transactionType: transaction.transaction.TipoDocumento,
                        subsidiaryId: transaction.transaction.subsidiaryId,
                        tranObj: tranObj,
                        enrichJsonTemplateId: enrichJsonTemplateId
                    };
                    var response = nlapiRequestURL(url, JSON.stringify(payload), null, "POST");
                    var responseBodyString = response.getBody();
                    if (responseBodyString) {
                        responseBody = JSON.parse(responseBodyString);
                        if (!responseBody.error) {
                            tranObj = responseBody.tranObj;
                        }
                    } else {
                        responseBody.error = 'Missing response body.';
                    }
                }
                if (!responseBody.error && tranObj) {
                    tranObj.FatturaElettronicaBody.DatiBeniServizi.DettaglioLinee.forEach(function (element) {
                        if (element.LineUniqueKey) {
                            delete element.LineUniqueKey;
                        }
                    });
                } else {
                    if (typeof additionalData[transaction.transaction.Numero + '_' + transaction.transaction.Internalid] == 'undefined') {
                        additionalData[transaction.transaction.Numero + '_' + transaction.transaction.Internalid] = [];
                    }
                    additionalData[transaction.transaction.Numero + '_' + transaction.transaction.Internalid].push('ERROR_ENRINCH_JSON_CUSTOM_TEMPLATE: ' + JSON.stringify(responseBody.error));
                }
                /**SALVO FINAL*/
                if (typeof additionalData[transaction.transaction.Numero + '_' + transaction.transaction.Internalid] != 'undefined') {
                    retObj.Errors[transaction.transaction.Numero + '_' + transaction.transaction.Internalid] = additionalData[transaction.transaction.Numero + '_' + transaction.transaction.Internalid];
                } else {
                    nlapiLogExecution('DEBUG', '_getXMLEInvoice!!', '_.size(additionalData): ' + _.size(additionalData));
                    nlapiLogExecution('DEBUG', '_getXMLEInvoice!!', 'additionalData: ' + JSON.stringify(additionalData));
                    nlapiLogExecution('DEBUG', '_getXMLEInvoice!!', 'retObj.Errors: ' + JSON.stringify(retObj.Errors));
                    xmlString += x2js.json2xml_str(tranObj);
                    xmlString += '</p:FatturaElettronica>';
                    nlapiLogExecution('DEBUG', 'xmlString', xmlString);
                    try {
                        //load an XSD document from the file cabinet
                        var xsdFile;
                        var pathFolderSchema;
                        try {
                            xsdFile = nlapiLoadFile('SuiteBundles/Bundle 38750/IL_xmlSchemaEInvoice/Schema_VFPR12_29052020.xsd');
                            pathFolderSchema = 'SuiteBundles/Bundle 38750/IL_xmlSchemaEInvoice'
                        } catch (error) {
                            try {
                                xsdFile = nlapiLoadFile('SuiteScripts/IL_xmlSchemaEInvoice/Schema_VFPR12_29052020.xsd');
                                pathFolderSchema = 'SuiteScripts/IL_xmlSchemaEInvoice'
                            } catch (error) {
                                xsdFile = nlapiLoadFile('SuiteBundles/Bundle 38749/IL_xmlSchemaEInvoice/Schema_VFPR12_29052020.xsd');
                                pathFolderSchema = 'SuiteBundles/Bundle 38749/IL_xmlSchemaEInvoice'
                            }
                        }

                        var xsdDocument = nlapiStringToXML(xsdFile.getValue());
                        //validate that the XML document conforms to the schema
                        nlapiValidateXML(nlapiStringToXML(xmlString), xsdDocument, pathFolderSchema);
                        tranXMLObj[transaction.transaction.Internalid + '_' + transaction.transaction.TipoDocumento] = {};
                        tranXMLObj[transaction.transaction.Internalid + '_' + transaction.transaction.TipoDocumento] = xmlString;
                    } catch (e) {
                        if (typeof additionalData[transaction.transaction.Numero + '_' + transaction.transaction.Internalid] == 'undefined') {
                            additionalData[transaction.transaction.Numero + '_' + transaction.transaction.Internalid] = [];
                        }
                        additionalData[transaction.transaction.Numero + '_' + transaction.transaction.Internalid].push('XML_VALIDATOR: \n' + e.getDetails());
                        retObj.Errors[transaction.transaction.Numero + '_' + transaction.transaction.Internalid] = additionalData[transaction.transaction.Numero + '_' + transaction.transaction.Internalid]
                    }

                }

            });
            //nlapiLogExecution('DEBUG', '_getXMLEInvoice!!', 'retObj.Errors: ' + JSON.stringify(retObj.Errors));

            if (transactions && subRec) {
                if (isGruppoIva) {
                    retObj.idPaeseIdCodice = subRec.getFieldValue('country') + subRec.getFieldValue('federalidnumber');
                } else {
                    retObj.idPaeseIdCodice = subRec.getFieldValue('country') + subRec.getFieldValue('custrecord_clu_il21');
                }
            }

            retObj.EInvoices = tranXMLObj;

            return retObj;
        };
        // questa funzione divide le colonne dei risultati della ricerca salvata in:
        // - campi relativi alla transazione
        // - campi relativi al customer

        // restituisce quindi un:
        // - .customer: contiene tutti i dati del customer
        // - .transaction: contiene tutti i dati della transazione
        var _splitObj = function (obj) {
            var retObj = {};
            retObj.customer = {};
            retObj.transaction = {};
            _.each(obj, function (value, key) {
                var splittedKey = key.split('_');
                if (splittedKey.length > 1) {
                    if (splittedKey[0] == 'Customer') {
                        retObj.customer[splittedKey[1]] = obj[key];
                    }
                } else {
                    retObj.transaction[key] = obj[key];
                }
            });
            return retObj;
        };

        function _padRightString(string, wantedlength, whichcharadd) {
            var string = string + '';
            var newString = string;

            for (var i = string.length; i < parseInt(wantedlength); i++) {
                newString = newString + whichcharadd;
            }
            return newString
        }

        function orderNodes(payload){
            var nodoToOrder = payload.nodoToOrder;
            var keysOrder = payload.keysOrder;
            var currentObj = JSON.parse(JSON.stringify(nodoToOrder));
            var keys = Object.keys(nodoToOrder);
            keys.forEach(function (key) {
                if (keysOrder.indexOf(key) == -1) {
                    keysOrder.push(key);
                }
            });
            nodoToOrder = {};
            keysOrder.forEach(function (keyName) {
                nodoToOrder[keyName] = currentObj[keyName];
            });
            nlapiLogExecution('DEBUG', 'nodoToOrder salvo', 'nodoToOrder: ' + JSON.stringify(nodoToOrder));
            return nodoToOrder;
        }

        return {


            generateEInvoices: function (idTransactionArr, schedScriptHandler) {
                if (schedScriptHandler) {
                    schedScriptHandler.checkIfICanContinueOrRescheduleScript();
                }

                return _getXMLEInvoice(idTransactionArr, schedScriptHandler);

            }


        };
    }
);
define('IL_GenerateSuiteletFormFilters', [],
    function() {
        return {
            generateSuiteletsFilters: function(CustomForm, FormConfig, FormFields, FieldsValues) {
// managing fields values
// if a field is sent as parameter (either GET or submitting form) so the value is taken from parameter
// else from default value
                _.each(FormConfig.Elements.Filters, function (field, index) {
                    if (typeof field.id == 'undefined') {
                        throw 'missing field.id in field descriptor for field number: ' + index
                    }

                    if (typeof field.type == 'undefined') {
                        throw 'missing field.type in field descriptor for field number: ' + index
                    }

                    //TODO farlo solo alla creazione della fattura o nota credito così sono liberi di farci quello che vogliono oppure ogni volta? Is E-Transaction

                    if (request.getParameter(field.id)) {
                        FieldsValues[field.id] = request.getParameter(field.id);
                    }

                    if (typeof FieldsValues[field.id] == 'undefined') {
                        if (typeof field.defaultValue != 'undefined') {
                            if (typeof field.defaultValue == 'function') {
                                // TODO
                                FieldsValues[field.id] = field.defaultValue();
                            } else {
                                if (field.defaultValue) {
                                    FieldsValues[field.id] = field.defaultValue;
                                }
                            }
                        }
                    }
                });

// Managing add of fields groups
                _.each(FormConfig.Elements.FieldGroups, function (fieldGroup, index) {
                    if (typeof fieldGroup.id == 'undefined') {
                        throw 'missing fieldGroup.id in fieldGroup descriptor for fieldGroup number: ' + index
                    }

                    if (typeof fieldGroup.label == 'undefined') {
                        throw 'missing fieldGroup.label in fieldGroup descriptor for fieldGroup number: ' + index
                    }
                    CustomForm.addFieldGroup(fieldGroup.id, fieldGroup.label);
                });

// Managing add of fields fields
                _.each(FormConfig.Elements.Filters, function (field, index) {
                    FormFields[field.id] = CustomForm.addField(field.id, field.type, field.label, field.listId, field.fieldGroupdId);

                    if (field.type == 'select' && field.listId == null) {
                        if (typeof field.customOptions != 'undefined') {
                            _.each(field.customOptions, function drawCustomOptions(opt, index) {
                                if (typeof opt.isSelected != 'boolean') {
                                    opt.isSelected = false;
                                }
                                FormFields[field.id].addSelectOption(opt.value, opt.label, opt.isSelected);
                            });
                        }
                    }
                    if (typeof field.isMandatory == 'undefined') {
                        field.isMandatory = false;
                    }
                    if (typeof field.isMandatory != 'boolean') {
                        field.isMandatory = false;
                    }

                    FormFields[field.id].setMandatory(field.isMandatory);
                    if (typeof FieldsValues[field.id] != 'undefined') {
                        FormFields[field.id].setDefaultValue(FieldsValues[field.id]);
                    }

                    if (typeof field.displayType != 'undefined') {
                        if (field.displayType) {
                            FormFields[field.id].setDisplayType(field.displayType);
                        }
                    }
                });
            },
            getSavedSearchFilters: function(FormConfig, FieldsValues){
                var filters = [];
                _.each(FormConfig.Elements.Filters, function (filter, index) {
                    if (typeof filter.filterDetail != 'undefined') {
                        if (typeof filter.filterDetail.formFieldId == 'undefined') {
                            throw 'missing filter.formFieldId in filter descriptor for filter number: ' + index
                        }

                        if (typeof filter.filterDetail.nsFieldId == 'undefined') {
                            throw 'missing filter.nsFieldId in filter descriptor for filter number: ' + index
                        }

                        if (typeof filter.filterDetail.operator == 'undefined') {
                            throw 'missing filter.operator in filter descriptor for filter number: ' + index
                        }

                        if (typeof filter.filterDetail.joinId == 'undefined') {
                            filter.joinId = null;
                        }

                        if (typeof FieldsValues[filter.filterDetail.formFieldId] != 'undefined') {
                            //throw 'cannot find a field value in FieldsValues[' + filter.filterDetail.formFieldId + '] for the filter number :' + index
                            filters.push(new nlobjSearchFilter(filter.filterDetail.nsFieldId, filter.filterDetail.joinId, filter.filterDetail.operator, FieldsValues[filter.filterDetail.formFieldId]));
                        }
                    }
                });
                return filters;
            }
        }
    }
);



define('IL_TemplateOutput', [],
    function() {
var style = '<style>#transList tr:nth-child(even) {background: #EEE} #transList tr:nth-child(odd) {background: #FFF}</style>';

        return style + ' <table id="transList" align="center" style="margin-top:10px; width:90%;">'+
            '<%if(overMaximumTransactions){%>'+
            '<tr>'+
               '<td colspan="6" style="background-color:red;">ATTENTIONE! Sono stati estratti più di 100 transazioni, rifinisci meglio i criteri di ricerca</td>'+
            '</tr>'+
            '<%}%>'+
            '<tr>'+
                '<td bgcolor="#DDD" style="text-align: center; vertical-align: middle;"><input id="chkAllChkBoxes" type="checkbox" name="chkAllChkBoxes">Seleziona tutti</td>'+
                '<td bgcolor="#DDD" style="font-size:12px; text-align:right; font-weight: bold; color: black">ID</td>'+
                '<td bgcolor="#DDD" style="font-size:12px; text-align:left; font-weight: bold; color: black">Tipo</td>'+
                '<td bgcolor="#DDD" style="font-size:12px; text-align:left; font-weight: bold; color: black">Numero documento</td>'+
                '<td bgcolor="#DDD" style="font-size:12px; text-align:right; font-weight: bold; color: black">Data</td>'+
                '<td bgcolor="#DDD" style="font-size:12px; text-align:left; font-weight: bold; color: black">Memo</td>'+
                '<td bgcolor="#DDD" style="font-size:12px; text-align:left; font-weight: bold; color: black">Cliente</td>'+
                '<td bgcolor="#DDD" style="font-size:12px; text-align:left; font-weight: bold; color: black">PEC</td>'+
                '<td bgcolor="#DDD" style="font-size:12px; text-align:left; font-weight: bold; color: black">CIG</td>'+
                '<td bgcolor="#DDD" style="font-size:12px; text-align:left; font-weight: bold; color: black">CUP</td>'+
                '<td bgcolor="#DDD" style="font-size:12px; text-align:left; font-weight: bold; color: black">Codice SDI</td>'+
                '<td bgcolor="#DDD" style="font-size:12px; text-align:left; font-weight: bold; color: black">Codice IPA</td>'+
                    '<td bgcolor="#DDD" style="font-size:12px; text-align:left; font-weight: bold; color: black">File Collegato</td>'+
                '<td bgcolor="#DDD" style="font-size:12px; text-align:right; font-weight: bold; color: black">Totale</td>'+
            '</tr>'+
            '<%_.each(data, function(entry){%>'+
                '<tr>'+
                    '<td style="text-align: center; vertical-align: middle;">'+
                        '<input class="tranListChk" type="checkbox" name="query_myTextEditBox">'+
                    '</td>'+
                    '<td style="font-size:10px; text-align:right;"><%=entry.internalid%></td>'+
                    '<td style="font-size:10px; text-align:left; "><%=entry.type_text%></td>'+
                    '<td style="font-size:10px; text-align:left; "><a href="/app/accounting/transactions/transaction.nl?id=<%=entry.internalid%>"><%=entry.tranid%></a></td>'+
                    '<td style="font-size:10px; text-align:right; "><%=entry.trandate%></td>'+
                    '<td style="font-size:10px; text-align:left; "><%=entry.memomain%></td>'+
                    '<td style="font-size:10px; text-align:left; "><%=entry.mainname_text%></td>'+
                    '<td style="font-size:10px; text-align:left; "><%=entry.custentity_clu_il_pec%></td>'+
                    '<td style="font-size:10px; text-align:left; "><%=entry.custbody_clu_il68%></td>'+
                    '<td style="font-size:10px; text-align:left; "><%=entry.custbody_clu_il69%></td>'+
                    '<td style="font-size:10px; text-align:left; "><%=entry.custbody_clu_il_sdi_code%></td>'+
                    '<td style="font-size:10px; text-align:left; "><%=entry.custbody_clu_il_ipa_code%></td>'+
                        '<%if(entry.custbody_clu_il_last_etransaction_text){%>'+
                            '<td style="font-size:10px; text-align:left; "><a href="/app/common/media/mediaitem.nl?id=<%=entry.custbody_clu_il_last_etransaction%>"><%=entry.custbody_clu_il_last_etransaction_text%></a></td>'+
                        '<%}else{%>'+
                            '<td style="font-size:10px; text-align:left; "></td>'+
                        '<%}%>'+
                    '<td style="font-size:10px; text-align:right; "><%=entry.amount%></td>'+
                '</tr>'+
            '<%});%>'+
        '</table>';
    }
);

// questa libreria contiene tutte le funzioni utili a ricavare i valori numerici di una fattura / nota di credito
// in ambito fatturazione elettronica

define('IL_EdocumentNumbersExtractor2022', ['module', 'CLU_Searches_v3', 'CLU_SublistUtil_v1', 'CLU_TemplateProvider_v2'],
    function (module, Search, SublistUtil, TemplateProvider_v2) {

        var evaluateArrotondamento = false;

        var SogliaPossibileArrotondamento_ScontiRiga = 0.01;
        var SogliaPossibileArrotondamento_Iva = 0.01;
        var SogliaPossibileArrotondamento_Documento = 0.01;

        // IMPLEMENTATO COME IN SPESOMETRO
        // GESTIONE CHE SAREBBE POI DA RIFARE IN ENTRAMBI MODULI
        // MA NEL FRATTEMPO IMPORTANTE E' CHE SIA UGUALE cross modulo

        
        var getNatures = function(){
            var customlist_clu_il_naturaSearch = nlapiSearchRecord("customlist_clu_il_natura",null,
                [
                ], 
                [
                new nlobjSearchColumn("internalid").setSort(false), 
                new nlobjSearchColumn("name")
                ]
            );
            customlist_clu_il_naturaSearch
            var nature = {
                0: ""
            };
            for(var i= 0; i < customlist_clu_il_naturaSearch.length; i++){
                nature[customlist_clu_il_naturaSearch[i].getValue('internalid')] = customlist_clu_il_naturaSearch[i].getValue('name').split(' ')[0]
            }
            return nature;
        }

        var NATURA_CODES = getNatures();

        var isDebugGlobal = false;
        var transactionTypeInternal = null;
        var LocalConfig = null;
        var cassaPrevidenzaConfig = null;
        var cassaPrevidenzaIsEnabled = false;
        var cassaPrevidenzaWorkInNegative = false;

        var _CassaPrevidenza = {};
        _CassaPrevidenza.TipoCassa = '';
        _CassaPrevidenza.AlCassa = 0;
        _CassaPrevidenza.ImportoContributoCassa = 0;
        _CassaPrevidenza.ImponibileCassa = 0;
        _CassaPrevidenza.AliquotaIVA = null;


        var __WHTAmount = 0;

        var ValueToBeEmailed = null;

        // ******** FUNZIONE PER CONVERTIRE LE DATE DI MOTORK (esempio 5/2019)
        var _castStringToDate = function(stringa, inizio) {
            //Il secondo parametro ci indica se il giorno del mese sarà il primo o l'ultimo.
            var dateComponents = stringa.split('/');
            var mese = dateComponents[0];
            if (mese.length == 1) {
                mese = '0' + mese;
            }
            var anno = dateComponents[1];
            var giorno;
            if (inizio) {
                giorno = '01';
            } else {
                giorno = new Date(anno, mese, 0).getDate();
            }

            return anno + '-' + mese + '-' + giorno;
        };
        // ++++++++ FUNZIONE PER CONVERTIRE LE DATE DI MOTORK (esempio 5/2019)

        // ******** FUNZIONE MAIN
        var _getDocumentNumericValues = function(currentTransaction, transactionId, isDebug, schedScriptHandler, isRappresentanzaFiscaleConFatturaBivalente){
            isDebugGlobal = isDebug;

            // get item sublist lines
            // get billable items lines
            // get billable time lines
            // get billable expenses lines
            // get multiple shipping routes lines

            var Documento = {};
            if (schedScriptHandler){
                schedScriptHandler.checkIfICanContinueOrRescheduleScript()
            }
            var transactionTypeSrch = Search.getResults({
                rectype: 'transaction',
                filters: [
                    new nlobjSearchFilter('internalid', null, 'anyof', transactionId),
                    new nlobjSearchFilter('mainline', null, 'is', 'T')
                ],
                cols: [{name: 'type'}, {name: 'internalid'}]
            });

            var transactionType = transactionTypeSrch[0].type;

            switch(transactionType){
                case 'CustInvc':
                    transactionTypeInternal = 'invoice';
                    break;

                case 'CustCred':
                    transactionTypeInternal = 'creditmemo';
                    break;

                case 'VendBill':
                    transactionTypeInternal = 'vendorbill';
                    break;

                case 'VendCred':
                    transactionTypeInternal = 'vendorcredit';
                    break;

                default:
                    throw 'unsupported record type: ' + transactionType
            }

            // 1) ESTRAIAMO TUTTI I VALORI DELLE POSSIBILI SUBLIST DI UN DOCUMENTO
            if (schedScriptHandler){
                schedScriptHandler.checkIfICanContinueOrRescheduleScript()
            }
            var TransactionRecord;
            if (!currentTransaction){
                TransactionRecord = nlapiLoadRecord(transactionTypeInternal, transactionId);
            } else {
                TransactionRecord = currentTransaction;
            }
            nlapiLogExecution('DEBUG', 'TransactionRecord', JSON.stringify(TransactionRecord));
            
            // gestione config locale ambiente: attualmente utilizzato solo per Mazars / cassa previdenza
            var debugConfig = 1;
            var Config = _LoadConfigFileIfExistent();
            var OverrideRiferimentoAmministrazione = false;
            var IdFieldOverrideRiferimentoAmministrazione = '';
            var IdFieldOverrideNumeroLinea = '';

            nlapiLogExecution('DEBUG', 'LocalConfig in _getDocumentNumericValues', JSON.stringify(Config));

            if (Config){
                LocalConfig = Config;

                if (LocalConfig){
                    var debugConfig = 1;
                    var currentSubsidiary = TransactionRecord.getFieldValue('subsidiary');
                    var currentSubsidiaryIsEnabledToLocalConfigOverride = true;

                    if (currentSubsidiary){
                        if(typeof LocalConfig.enabledSubsidiaries != 'undefined'){
                            currentSubsidiaryIsEnabledToLocalConfigOverride = LocalConfig.enabledSubsidiaries.indexOf(currentSubsidiary) > -1;
                        }
                    }

                    if(typeof LocalConfig.cassaPrevidenzaIsEnabled != 'undefined'){
                        if (LocalConfig.cassaPrevidenzaIsEnabled && currentSubsidiaryIsEnabledToLocalConfigOverride){
                            cassaPrevidenzaConfig = LocalConfig.cassaPrevidenzaConfig;

                            if (typeof cassaPrevidenzaConfig.idColFieldPerIsSubjectToCassaRow != 'undefined'){
                                if (typeof cassaPrevidenzaConfig.idColFieldPerIsCassaPrevidenzaRow != 'undefined'){
                                    if (typeof cassaPrevidenzaConfig.tipoCassa != 'undefined'){
                                        if (typeof cassaPrevidenzaConfig.AlCassa != 'undefined'){
                                            cassaPrevidenzaIsEnabled = true;

                                            // se è mazars, funziona al contrario la determinazione delle linee
                                            // loro checckano quelle escluse dalla cassa previdenza
                                            if (nlapiGetContext().getCompany().indexOf('3592872') > -1){
                                                cassaPrevidenzaWorkInNegative = true;
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                    if (typeof LocalConfig.overridedFields != 'undefined'){
                        if (typeof  LocalConfig.OverrideRiferimentoAmministrazione != 'undefined'){
                            if (typeof  LocalConfig.overridedFields.IdFieldOverrideRiferimentoAmministrazione != 'undefined'){
                                if (LocalConfig.overridedFields.IdFieldOverrideRiferimentoAmministrazione){
                                    OverrideRiferimentoAmministrazione = true;
                                    IdFieldOverrideRiferimentoAmministrazione = LocalConfig.overridedFields.IdFieldOverrideRiferimentoAmministrazione;
                                }
                            }
                        }
                    }
                }
            }

            // ESTRAZIONE E MAPPATURA DELLA SUBLIST ITEM
            var FieldsToExtract_ItemsSublist = _getItemsSublistConfig();
            var ItemsSublist = _getItemsLinesFromSublistId(TransactionRecord,'item', FieldsToExtract_ItemsSublist);
            var ItemsSublist_AllCols = _getItemsLinesFromSublistId(TransactionRecord,'item', []);
            //aggiungo il campo di testata da mettere solo negli elementi della ItemsSublist (IdFieldToBeEmailed)
            if (LocalConfig){
                if (typeof LocalConfig.IdFieldToBeEmailed != 'undefined'){
                    _.each(ItemsSublist, function(elem){
                        elem._ToBeEmailed = TransactionRecord.getFieldValue(LocalConfig.IdFieldToBeEmailed);
                    });
                }
            }

            nlapiLogExecution('DEBUG', 'einv 2022', 'ItemsSublist: ' + JSON.stringify(ItemsSublist));

            var FieldsToExtract_ExpensesSublist = _getExpenseItemsSublistConfig();
            var ExpensesSublist = _getItemsLinesFromSublistId(TransactionRecord,'expense', FieldsToExtract_ExpensesSublist);
            nlapiLogExecution('DEBUG', 'einv 2022', 'ExpensesSublist: ' + JSON.stringify(ExpensesSublist));
            
            var taxCodesId = [];
            _.each(ItemsSublist, function(elem){
                var taxCodeId = elem._TaxCodeId;
                if (taxCodesId.indexOf(taxCodeId) == -1){
                    taxCodesId.push(taxCodeId);
                }
            });
            _.each(ExpensesSublist, function(elem){
                var taxCodeId = elem._TaxCodeId;
                if (taxCodesId.indexOf(taxCodeId) == -1){
                    taxCodesId.push(taxCodeId);
                }
            });
            nlapiLogExecution('DEBUG', 'einv taxCodesId', 'taxCodesId: ' + JSON.stringify(taxCodesId));


            var salestaxitemSearch = nlapiSearchRecord("salestaxitem", null,
                [
                    ["internalid", "anyof"].concat(taxCodesId)
                ],
                [
                    new nlobjSearchColumn("internalid"), 
                    new nlobjSearchColumn("parent"),
                    new nlobjSearchColumn("custrecord_il_notional_tax_rate"),
                    new nlobjSearchColumn("custrecord_il_rif_normativa_tax_code")
                ]
            );

            var taxCodesObj = {};
            for (var i = 0; i < salestaxitemSearch.length; i++) {
                var internalid = salestaxitemSearch[i].getValue("internalid");
                var parent = salestaxitemSearch[i].getValue("parent");
                var custrecord_il_notional_tax_rate = salestaxitemSearch[i].getValue("custrecord_il_notional_tax_rate");
                var custrecord_il_rif_normativa_tax_code = salestaxitemSearch[i].getValue("custrecord_il_rif_normativa_tax_code");
                taxCodesObj[internalid] = {
                    parent: parent,
                    custrecord_il_notional_tax_rate: custrecord_il_notional_tax_rate,
                    custrecord_il_rif_normativa_tax_code: custrecord_il_rif_normativa_tax_code
                };
            }

            nlapiLogExecution('DEBUG', 'einv taxCodesObj', 'taxCodesObj: ' + JSON.stringify(taxCodesObj));
            var itemSublGrpByTaxId = {};
            _.each(ItemsSublist, function(elem){
                var taxCodeId = elem._TaxCodeId;
                var taxCodeFlds = taxCodesObj[taxCodeId];
                nlapiLogExecution('DEBUG', 'einv taxCodeFlds', 'taxCodeFlds: ' + JSON.stringify(taxCodeFlds));
                var notionalTaxRate = '0.00%';
                elem.rifNormativo = taxCodeFlds.custrecord_il_rif_normativa_tax_code;
                if(taxCodeFlds.parent){
                    notionalTaxRate = parseFloat(taxCodeFlds.custrecord_il_notional_tax_rate);
                    elem.AliquotaIVA = notionalTaxRate;
                    if(typeof(itemSublGrpByTaxId[taxCodeFlds.parent]) == 'undefined'){
                        itemSublGrpByTaxId[taxCodeFlds.parent] = {};
                        itemSublGrpByTaxId[taxCodeFlds.parent].amounts = [];
                        itemSublGrpByTaxId[taxCodeFlds.parent].taxRate = 0;
                    }
                    itemSublGrpByTaxId[taxCodeFlds.parent].amounts.push(elem.PrezzoTotale);
                    itemSublGrpByTaxId[taxCodeFlds.parent].taxRate = elem.AliquotaIVA;

                    elem.NaturaId = null;
                    elem.Natura = '';
                }else{
                    if(typeof(itemSublGrpByTaxId[taxCodeId]) == 'undefined'){
                        itemSublGrpByTaxId[taxCodeId] = {};
                        itemSublGrpByTaxId[taxCodeId].amounts = [];
                        itemSublGrpByTaxId[taxCodeId].taxRate = 0;
                    }
                    itemSublGrpByTaxId[taxCodeId].amounts.push(elem.PrezzoTotale);
                    itemSublGrpByTaxId[taxCodeId].taxRate = parseFloat(elem.AliquotaIVA);
                }
            });
            _.each(ExpensesSublist, function(elem){
                var taxCodeId = elem._TaxCodeId;
                var taxCodeFlds = taxCodesObj[taxCodeId];
                nlapiLogExecution('DEBUG', 'einv taxCodeFlds', 'taxCodeFlds: ' + JSON.stringify(taxCodeFlds));
                var notionalTaxRate = '0.00%';
                elem.rifNormativo = taxCodeFlds.custrecord_il_rif_normativa_tax_code;
                if(taxCodeFlds.parent){
                    notionalTaxRate = parseFloat(taxCodeFlds.custrecord_il_notional_tax_rate);
                    elem.AliquotaIVA = notionalTaxRate;
                    if(typeof(itemSublGrpByTaxId[taxCodeFlds.parent]) == 'undefined'){
                        itemSublGrpByTaxId[taxCodeFlds.parent] = {};
                        itemSublGrpByTaxId[taxCodeFlds.parent].amounts = [];
                        itemSublGrpByTaxId[taxCodeFlds.parent].taxRate = 0;
                    }
                    itemSublGrpByTaxId[taxCodeFlds.parent].amounts.push(elem.PrezzoTotale);
                    itemSublGrpByTaxId[taxCodeFlds.parent].taxRate = elem.AliquotaIVA;

                    elem.NaturaId = null;
                    elem.Natura = '';
                }else{
                    if(typeof(itemSublGrpByTaxId[taxCodeId]) == 'undefined'){
                        itemSublGrpByTaxId[taxCodeId] = {};
                        itemSublGrpByTaxId[taxCodeId].amounts = [];
                        itemSublGrpByTaxId[taxCodeId].taxRate = 0;
                    }
                    itemSublGrpByTaxId[taxCodeId].amounts.push(elem.PrezzoTotale);
                    itemSublGrpByTaxId[taxCodeId].taxRate = parseFloat(elem.AliquotaIVA);
                }
            });
            nlapiLogExecution('DEBUG', 'einv 2022', 'itemSublGrpByTaxId: ' + JSON.stringify(itemSublGrpByTaxId));
            var imponibileImporto = 0;
            _.each(itemSublGrpByTaxId, function(taxCodeData, taxCodeId){
                var amount = _.reduce(taxCodeData.amounts, function(accum, amount){return accum + amount});
                var taxRate = taxCodeData.taxRate;

                imponibileImporto += amount + ((amount * taxRate) / 100);
            });



            // 1) FINE - ESTRAIAMO TUTTI I VALORI DELLE POSSIBILI SUBLIST DI UN DOCUMENTO

            // 2) ESTRAZIONE CAMPI DEL TRACCIATO CHE NON SONO DISPONIBILI SU TRANSAZIONE MA DEVONO ESSERE ESRTATTI DA RICERCA
            // si appoggia su una ricerca salvata mettendo come unico filtro ID della transazione
            // qualunque colonna aggiunta alla transazione, è una colonna accessibile dalla quale posso prendere valori e aggiungerli alla linea della sublist
            // configurando la variabile FieldsToGetFromSrc
            if (schedScriptHandler){
                schedScriptHandler.checkIfICanContinueOrRescheduleScript()
            }
            var transactionDetailsSrch = Search.getResults({
                ssid: 'customsearch_il_ei_transaction_add_data',
                filters: [
                    new nlobjSearchFilter('internalid', null, 'anyof', transactionId)
                ]
            });

            if (schedScriptHandler){
                schedScriptHandler.checkIfICanContinueOrRescheduleScript()
            }
            var transactionTaxLinesSrch = Search.getResults({
                ssid: 'customsearch_il_ei_transaction_taxes',
                filters: [
                    new nlobjSearchFilter('internalid', null, 'anyof', transactionId)
                ]
            });

            // check if all tax codes with aliquota 0% have mandatory field (natura) valued
            // e per tutti i tax codes prendere is Split / is Cash
            var DatiRiepilogoFromTaxLines = {};
            _.each(transactionTaxLinesSrch, function(transactionTaxLine){
                var NaturaId =  transactionTaxLine.taxItem_custrecord_clu_il_natura;
                var TaxRateString = transactionTaxLine.taxItem_rate;
                var TaxRiferimentoNormativo = transactionTaxLine.taxItem_custrecord_il_rif_normativa_tax_code;
                var TaxRate = parseFloat(TaxRateString);
                var TaxName = transactionTaxLine.taxcode_text;
                var TaxId = transactionTaxLine.taxcode;
                var TaxAmount = parseFloat(transactionTaxLine.amount);
                var notionalTaxRate = transactionTaxLine.taxItem_custrecord_il_notional_tax_rate;
                var parentTaxCodeId = transactionTaxLine.taxItem_parent;

                if(notionalTaxRate != ''){
                    notionalTaxRate = parseFloat(notionalTaxRate);
                    TaxRate = notionalTaxRate;
                    if(TaxRate == 0) {
                        var notionalTaxCodeNature = nlapiLookupField('salestaxitem', parentTaxCodeId, 'custrecord_clu_il_natura');
                        NaturaId = notionalTaxCodeNature;
                    }else{
                        NaturaId = null;
                    }
                    TaxId = parentTaxCodeId;

                    var amount = 0;
                    if(itemSublGrpByTaxId[TaxId]){
                        amount = _.reduce(itemSublGrpByTaxId[TaxId].amounts, function(accum, amount){return accum + amount});
                    }

                    TaxAmount = (amount * notionalTaxRate) / 100;
                }

                nlapiLogExecution('DEBUG', 'einv 2022', 'TaxRiferimentoNormativo: ' + TaxRiferimentoNormativo);


                if (!(TaxRate > 0) && (!NaturaId || !TaxRiferimentoNormativo)){
                    throw 'Trovato un tax code con aliquota pari a 0.00 e senza natura o riferimento normativo valorizzati: Tax Code (ID '+ TaxId +') ' + TaxName + ' natura (ID): ' + NaturaId + ' riferimento normativo: ' + TaxRiferimentoNormativo
                }

                var Natura = NATURA_CODES[NaturaId];

                var RiepilogoIvaKey = _getRiepilogoIvaKeyFromCurrentLine(TaxRate, Natura, TaxId);

                if (typeof DatiRiepilogoFromTaxLines[RiepilogoIvaKey] == 'undefined'){
                    DatiRiepilogoFromTaxLines[RiepilogoIvaKey] = {};
                    DatiRiepilogoFromTaxLines[RiepilogoIvaKey].Imposta = 0;
                }
                DatiRiepilogoFromTaxLines[RiepilogoIvaKey].RiferimentoNormativo = TaxRiferimentoNormativo;

                nlapiLogExecution('DEBUG', 'einv 2022', 'DatiRiepilogoFromTaxLines[RiepilogoIvaKey].RiferimentoNormativo: ' + DatiRiepilogoFromTaxLines[RiepilogoIvaKey].RiferimentoNormativo);
                // se la transazione è una credit memo bisogna invertire il segno del numero letto in quanto i test hanno restituito questi risultati:
                // i valori positivi dell'IVA in una invoice, sono positivi
                // i valori positivi dell'IVA in una credit memo, sono negativi
                // se un tax code ha una prevalenza di linee negative (quindi ha un valore negativo):
                // il valore è negativo in una invoice e positivo in una credit memo (quindi concetti invertiti).
                // per questo motivo è lecito cambiare sempre il segno in caso di credit memo

                if (transactionTypeInternal == 'creditmemo' || transactionTypeInternal == 'vendorcredit' ){
                    TaxAmount = TaxAmount *-1;
                }

                DatiRiepilogoFromTaxLines[RiepilogoIvaKey].Imposta += TaxAmount;

            });
            nlapiLogExecution('DEBUG', 'einv 2022', 'DatiRiepilogoFromTaxLines: ' + JSON.stringify(DatiRiepilogoFromTaxLines));
            //
            var transactionTaxLinesSrch_GrpByTaxCODEID = _.indexBy(transactionTaxLinesSrch, 'taxcode');


            var FieldsToGetFromSrc =[{nsFieldId: 'linesequencenumber', mapOnFieldId: 'NumeroLinea', formatAs: 'IntNumber'},
                {nsFieldId: 'item_type', mapOnFieldId: '_ItemType'},
                {nsFieldId: 'taxItem_custrecord_clu_il_natura', mapOnFieldId: 'NaturaId', formatAs: 'IntNumber'},
                {nsFieldId: 'taxItem_custrecord_clu_il18', mapOnFieldId: 'isCashBasis', formatAs: 'Boolean'},
                {nsFieldId: 'taxItem_custrecord_clu_il19', mapOnFieldId: 'isSplitPayment', formatAs: 'Boolean'},
                {nsFieldId: 'taxItem_custrecord_clu_il_natura_text', mapOnFieldId: 'Natura', evaluateByCallback: function(SublistLine) {

                        var NaturaId = SublistLine.NaturaId;

                        if (NaturaId){
                            if (NaturaId > 0){
                                return NATURA_CODES[NaturaId];
                            } else {
                                return ''
                            }
                        } else {
                            return ''
                        }

                    }}
            ]; // capire cosa sia da indicare nel documento
            // 2) ESTRAZIONE CAMPI DEL TRACCIATO CHE NON SONO DISPONIBILI SU TRANSAZIONE MA DEVONO ESSERE ESRTATTI DA RICERCA

            // AGGIUNTA CAMPI DA RICERCA SALVATA SULLE LINEE DELLA TRANSAZIONE
            ItemsSublist = _addTransactionNotAvailableDataFromTransactionSrc(ItemsSublist, transactionDetailsSrch, FieldsToGetFromSrc);
            ExpensesSublist = _addTransactionNotAvailableDataFromTransactionSrc(ExpensesSublist, transactionDetailsSrch, FieldsToGetFromSrc);

            // COME DA NOME FUNZIONE

            _CassaPrevidenza.ImponibileCassa = 0;
            ItemsSublist = _addTransactionLineTypeData_RemoveUselessLines_EvaluateMissingMandatoryFields(ItemsSublist, TransactionRecord);
            ExpensesSublist = _addTransactionLineTypeData_RemoveUselessLines_EvaluateMissingMandatoryFields(ExpensesSublist, TransactionRecord);
            // da questo punto abbiamo lo stesso numero di righe dichiarate in XML

            // TESTATA DOCUMENTO
            Documento.DatiGeneraliDocumento = {};
            // RITENUTA ACCONTO
            // QUESTA VARIABILE "__WHTAmount" VIENE VALORIZZATA ALL'INTERNO DELLA FUNZIONE _addTransactionLineTypeData_RemoveUselessLines_EvaluateMissingMandatoryFields
            // IN QUANTO tra le altre cose vengono anche determinate le linee di WHT Tax Line

            Documento.DatiGeneraliDocumento._WHTAmount = __WHTAmount;
            if (__WHTAmount > 0 && transactionTypeInternal == 'creditmemo'){
                throw 'Utilizzo di ritenuta acconto in Credit Memo non consentito. Rimuoverlo per proseguire'
            }
            // RITENUTA ACCONTO
            var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');
            var isMulticurrency = (nlapiGetContext().getSetting('FEATURE', 'MULTICURRENCY') === 'T');
            if(isMulticurrency) {
                var currencyId = TransactionRecord.getFieldValue('currency');
                var currencyText = nlapiLookupField('currency', currencyId, 'symbol');
                Documento.DatiGeneraliDocumento.Divisa = currencyText;
            } else {
                Documento.DatiGeneraliDocumento.Divisa = 'EUR';
            }

            var exchangeRate = TransactionRecord.getFieldValue('exchangerate');

            // gestione cassa previdenza Mazars
            // questa gestione è parametrica e guidata dal config (LocalConfig) in quanto è una customizzazione cliente
            // con ID cliente e non inclusa nello IAL. In questo modo, sarà anche implementabile nei casi futuri su altre customizzazioni cliente
            //nlapiLogExecution('DEBUG', '_CassaPrevidenza.AliquotaIVA', JSON.stringify(_CassaPrevidenza.AliquotaIVA));
            if (_CassaPrevidenza.AliquotaIVA != null){
                Documento.DatiGeneraliDocumento.CassaPrevidenza = _CassaPrevidenza;
                Documento.DatiGeneraliDocumento.CassaPrevidenza.ImponibileCassa = Documento.DatiGeneraliDocumento.CassaPrevidenza.ImponibileCassa.toFixed(2);
                Documento.DatiGeneraliDocumento.CassaPrevidenza.ImportoContributoCassa = Documento.DatiGeneraliDocumento.CassaPrevidenza.ImportoContributoCassa.toFixed(2);
                Documento.DatiGeneraliDocumento.CassaPrevidenza.AliquotaIVA = Documento.DatiGeneraliDocumento.CassaPrevidenza.AliquotaIVA.toFixed(2);
                if(OverrideRiferimentoAmministrazione == true) {
                        Documento.DatiGeneraliDocumento.CassaPrevidenza.RiferimentoAmministrazione = TransactionRecord.getFieldValue(IdFieldOverrideRiferimentoAmministrazione);
                }
            }

            //Documento.DatiGeneraliDocumento.ImportoTotaleDocumento = !isNaN(parseFloat(TransactionRecord.getFieldValue('total')))?parseFloat(TransactionRecord.getFieldValue('total')):0;
            Documento.DatiGeneraliDocumento.ImportoTotaleDocumento = imponibileImporto.toFixed(2);
            Documento.DatiGeneraliDocumento._TaxTotal = !isNaN(parseFloat(TransactionRecord.getFieldValue('taxtotal')))?parseFloat(TransactionRecord.getFieldValue('taxtotal')):0;
            Documento.DatiGeneraliDocumento._SubtotalNoShippingNoHandling = !isNaN(parseFloat(TransactionRecord.getFieldValue('subtotal')))?parseFloat(TransactionRecord.getFieldValue('subtotal')):0;

            // GESTIONE HANDLING COSTS
            Documento.DatiGeneraliDocumento._HandlingCost = !isNaN(parseFloat(TransactionRecord.getFieldValue('althandlingcost')))?parseFloat(TransactionRecord.getFieldValue('althandlingcost')):0;
            Documento.DatiGeneraliDocumento._HandlingTaxAmount = !isNaN(parseFloat(TransactionRecord.getFieldValue('handlingtax1amt')))?parseFloat(TransactionRecord.getFieldValue('handlingtax1amt')):0;
            Documento.DatiGeneraliDocumento._HandlingAliquota = !isNaN(parseFloat(TransactionRecord.getFieldValue('handlingtax1rate')))?parseFloat(TransactionRecord.getFieldValue('handlingtax1rate')):-1;
            Documento.DatiGeneraliDocumento._HandlingTaxCodeId = !isNaN(parseInt(TransactionRecord.getFieldValue('handlingtaxcode')))?parseInt(TransactionRecord.getFieldValue('handlingtaxcode')):-1;
            Documento.DatiGeneraliDocumento._HandlingTaxCodeNaturaID = '';
            Documento.DatiGeneraliDocumento._HandlingTaxCodeNatura = '';
            Documento.DatiGeneraliDocumento._HandlingTaxCodeIsSplitPayment = false;
            Documento.DatiGeneraliDocumento._HandlingTaxCodeIsCashBasis = false;

            if (typeof transactionTaxLinesSrch_GrpByTaxCODEID[Documento.DatiGeneraliDocumento._HandlingTaxCodeId] != 'undefined'){


                Documento.DatiGeneraliDocumento._HandlingTaxCodeNaturaID = transactionTaxLinesSrch_GrpByTaxCODEID[Documento.DatiGeneraliDocumento._HandlingTaxCodeId].taxItem_custrecord_clu_il_natura;
                Documento.DatiGeneraliDocumento._HandlingTaxCodeIsCashBasis = transactionTaxLinesSrch_GrpByTaxCODEID[Documento.DatiGeneraliDocumento._HandlingTaxCodeId].taxItem_custrecord_clu_il18 == 'T';
                Documento.DatiGeneraliDocumento._HandlingTaxCodeIsSplitPayment = transactionTaxLinesSrch_GrpByTaxCODEID[Documento.DatiGeneraliDocumento._HandlingTaxCodeId].taxItem_custrecord_clu_il19 == 'T';


                if (!isNaN(parseInt(Documento.DatiGeneraliDocumento._HandlingTaxCodeNaturaID,10))){
                    Documento.DatiGeneraliDocumento._HandlingTaxCodeNatura = NATURA_CODES[parseInt(Documento.DatiGeneraliDocumento._HandlingTaxCodeNaturaID,10)];
                    Documento.DatiGeneraliDocumento._HandlingTaxCodeNatura = NATURA_CODES[parseInt(Documento.DatiGeneraliDocumento._HandlingTaxCodeNaturaID,10)];
                }
            }
            // GESTIONE HANDLING COSTS

            // GESTIONE SHIPPING COSTS
            Documento.DatiGeneraliDocumento._ShippingCost = !isNaN(parseFloat(TransactionRecord.getFieldValue('altshippingcost')))?parseFloat(TransactionRecord.getFieldValue('altshippingcost')):0;
            Documento.DatiGeneraliDocumento._ShippingTaxAmount = !isNaN(parseFloat(TransactionRecord.getFieldValue('shippingtax1amt')))?parseFloat(TransactionRecord.getFieldValue('shippingtax1amt')):0;
            Documento.DatiGeneraliDocumento._ShippingAliquota = !isNaN(parseFloat(TransactionRecord.getFieldValue('shippingtax1rate')))?parseFloat(TransactionRecord.getFieldValue('shippingtax1rate')):-1;
            Documento.DatiGeneraliDocumento._ShippingTaxCodeId = !isNaN(parseInt(TransactionRecord.getFieldValue('shippingtaxcode')))?parseInt(TransactionRecord.getFieldValue('shippingtaxcode')):-1;
            Documento.DatiGeneraliDocumento._ShippingTaxCodeNaturaID = '';
            Documento.DatiGeneraliDocumento._ShippingTaxCodeNatura = '';
            Documento.DatiGeneraliDocumento._ShippingTaxCodeIsSplitPayment = false;
            Documento.DatiGeneraliDocumento._ShippingTaxCodeIsCashBasis = false;

            if (typeof transactionTaxLinesSrch_GrpByTaxCODEID[Documento.DatiGeneraliDocumento._ShippingTaxCodeId] != 'undefined'){

                Documento.DatiGeneraliDocumento._ShippingTaxCodeNaturaID = transactionTaxLinesSrch_GrpByTaxCODEID[Documento.DatiGeneraliDocumento._ShippingTaxCodeId].taxItem_custrecord_clu_il_natura;
                Documento.DatiGeneraliDocumento._ShippingTaxCodeIsCashBasis = transactionTaxLinesSrch_GrpByTaxCODEID[Documento.DatiGeneraliDocumento._ShippingTaxCodeId].taxItem_custrecord_clu_il18 == 'T';
                Documento.DatiGeneraliDocumento._ShippingTaxCodeIsSplitPayment = transactionTaxLinesSrch_GrpByTaxCODEID[Documento.DatiGeneraliDocumento._ShippingTaxCodeId].taxItem_custrecord_clu_il19 == 'T';

                if (!isNaN(parseInt(Documento.DatiGeneraliDocumento._ShippingTaxCodeNaturaID,10))){
                    Documento.DatiGeneraliDocumento._ShippingTaxCodeNatura = NATURA_CODES[parseInt(Documento.DatiGeneraliDocumento._ShippingTaxCodeNaturaID,10)];
                }
            }
            // GESTIONE SHIPPING COSTS
            Documento.DatiGeneraliDocumento.Arrotondamento = 0;
            // TESTATA DOCUMENTO


            // DATI RIEPILOGO
            Documento.DatiRiepilogo = [];
            // RAGGRUPPARE I VALORI PER OGNI TAX CODE PER OTTENERE I DATI RIEPILOGO
            var DatiRiepilogo = {};
            nlapiLogExecution('DEBUG', 'ItemsSublist before eval', JSON.stringify(ItemsSublist));
            _evaluateDatiRiepilogoFromSublist(DatiRiepilogo,ItemsSublist);
            _evaluateDatiRiepilogoFromSublist(DatiRiepilogo,ExpensesSublist);

            var _EvaluatedVatTotal = 0;
            var _EvaluatedAmountTotal = 0;
            nlapiLogExecution('DEBUG', 'einv 2022', 'DatiRiepilogoFromTaxLines: ' + JSON.stringify(DatiRiepilogoFromTaxLines));
            for (var RiepilogoIvaKey in DatiRiepilogo){
                nlapiLogExecution('DEBUG', 'einv 2022', 'RiepilogoIvaKey: ' + RiepilogoIvaKey);

                var currentAliquotaIvaData = DatiRiepilogo[RiepilogoIvaKey];


                var Imponibile = !isNaN(currentAliquotaIvaData.Imponibile)?currentAliquotaIvaData.Imponibile:0;
                var SpeseAccessorie = !isNaN(currentAliquotaIvaData.SpeseAccessorie)?currentAliquotaIvaData.SpeseAccessorie:0;
                var Imposta = !isNaN(currentAliquotaIvaData.Imposta)?currentAliquotaIvaData.Imposta:0;

                if (SpeseAccessorie>0){
                    var debugSpeseAccessiore = 1;
                }

                _EvaluatedVatTotal = _EvaluatedVatTotal + Imposta;
                _EvaluatedAmountTotal = _EvaluatedAmountTotal + Imponibile;
                _EvaluatedAmountTotal = _EvaluatedAmountTotal + SpeseAccessorie;

                var Arrotondamento = 0;
                var RiferimentoNormativo = '';

                if (typeof DatiRiepilogoFromTaxLines[RiepilogoIvaKey] != 'undefined' ){
                    RiferimentoNormativo = DatiRiepilogoFromTaxLines[RiepilogoIvaKey].RiferimentoNormativo;
                }
                if (typeof DatiRiepilogoFromTaxLines[RiepilogoIvaKey] != 'undefined' && evaluateArrotondamento){
                    var FromLinesImposta = round_number(Imposta,2);
                    var FromTaxGLLinesImposta = round_number(DatiRiepilogoFromTaxLines[RiepilogoIvaKey].Imposta,2);
                    var differenzaIVA_Calcolata_LettaDaGL = (FromLinesImposta - FromTaxGLLinesImposta);
                    if (Math.abs(differenzaIVA_Calcolata_LettaDaGL) >= SogliaPossibileArrotondamento_Iva){
                        Arrotondamento = Math.abs(differenzaIVA_Calcolata_LettaDaGL);
                    }
                }
                if(currentAliquotaIvaData.taxCodeAliquota>0){
                    delete currentAliquotaIvaData.Natura;
                }

                if (currentAliquotaIvaData.Natura){
                    //DatiRiepilogoObj.Natura = currentAliquotaIvaData.Natura;

                    DatiRiepilogoObj = {
                        AliquotaIVA: currentAliquotaIvaData.taxCodeAliquota?currentAliquotaIvaData.taxCodeAliquota:0,
                        Natura: currentAliquotaIvaData.Natura,
                        SpeseAccessorie: currentAliquotaIvaData.SpeseAccessorie?currentAliquotaIvaData.SpeseAccessorie:0,
                        Arrotondamento: Arrotondamento?Arrotondamento:0,
                        ImponibileImporto: Imponibile?Imponibile:0,
                        Imposta: Imposta?Imposta:0
                    };

                    //Gestione Bivalente
                    nlapiLogExecution('DEBUG', 'DatiRiepilogoObj.AliquotaIVA', JSON.stringify(DatiRiepilogoObj.AliquotaIVA));
                    if (isRappresentanzaFiscaleConFatturaBivalente && DatiRiepilogoObj.AliquotaIVA==0) {
                        DatiRiepilogoObj.Imposta = 0;
                    }
                    //end Gestione Bivalente

                } else {
                    var DatiRiepilogoObj = {
                        AliquotaIVA: currentAliquotaIvaData.taxCodeAliquota?currentAliquotaIvaData.taxCodeAliquota:0,
                        SpeseAccessorie: currentAliquotaIvaData.SpeseAccessorie?currentAliquotaIvaData.SpeseAccessorie:0,
                        Arrotondamento: Arrotondamento?Arrotondamento:0,
                        ImponibileImporto: Imponibile?Imponibile:0,
                        Imposta: Imposta?Imposta:0
                    };
                }

                //if 2022
                var imposta = ((parseFloat(DatiRiepilogoObj.ImponibileImporto) * parseFloat(DatiRiepilogoObj.AliquotaIVA))/100);
                if(isNaN(imposta)){
                    imposta = 0;
                }
                DatiRiepilogoObj.Imposta = imposta;
                //end if 2022

                DatiRiepilogoObj.AliquotaIVA = DatiRiepilogoObj.AliquotaIVA.toFixed(2);

                DatiRiepilogoObj.SpeseAccessorie = DatiRiepilogoObj.SpeseAccessorie.toFixed(2);
                DatiRiepilogoObj.Arrotondamento = DatiRiepilogoObj.Arrotondamento.toFixed(4);
                DatiRiepilogoObj.ImponibileImporto = DatiRiepilogoObj.ImponibileImporto.toFixed(2);
                DatiRiepilogoObj.Imposta = DatiRiepilogoObj.Imposta.toFixed(2);

                var EsigibilitaIVA = _getEsigibilitaIVA(currentAliquotaIvaData._isSplitPayment, currentAliquotaIvaData._isCashBasis, currentAliquotaIvaData.Natura)

                if (EsigibilitaIVA){
                    DatiRiepilogoObj.EsigibilitaIVA = EsigibilitaIVA
                }

                if (currentAliquotaIvaData.taxCodeAliquota == 0 && currentAliquotaIvaData.RiferimentoNormativo){
                    DatiRiepilogoObj.RiferimentoNormativo = currentAliquotaIvaData.RiferimentoNormativo
                }
                nlapiLogExecution('DEBUG', 'einv 2022', 'DatiRiepilogoObj: ' + JSON.stringify(DatiRiepilogoObj));
                nlapiLogExecution('DEBUG', 'einv 2022', 'currentAliquotaIvaData: ' + JSON.stringify(currentAliquotaIvaData));
                Documento.DatiRiepilogo.push(DatiRiepilogoObj);
            }

            var _EvaluatedImportoTotaleDocumento = _EvaluatedVatTotal + _EvaluatedAmountTotal;

            Documento.DatiGeneraliDocumento._EvaluatedVatTotal = _EvaluatedVatTotal;
            Documento.DatiGeneraliDocumento._EvaluatedAmountTotal = _EvaluatedAmountTotal;
            Documento.DatiGeneraliDocumento._EvaluatedImportoTotaleDocumento = _EvaluatedImportoTotaleDocumento;

            var _DifferenceFrom_ReadFromTransactionTotaleDocumento_and_EvaluatedImportoTotaleDocumento = round_number(Documento.DatiGeneraliDocumento._EvaluatedImportoTotaleDocumento,2) - round_number(Documento.DatiGeneraliDocumento.ImportoTotaleDocumento,2);

            if (Math.abs(_DifferenceFrom_ReadFromTransactionTotaleDocumento_and_EvaluatedImportoTotaleDocumento) >= SogliaPossibileArrotondamento_Documento){
                Documento.DatiGeneraliDocumento._Arrotondamento = _DifferenceFrom_ReadFromTransactionTotaleDocumento_and_EvaluatedImportoTotaleDocumento;
            }
            Documento.DatiGeneraliDocumento._DifferenceFrom_ReadFromTransactionTotaleDocumento_and_EvaluatedImportoTotaleDocumento = _DifferenceFrom_ReadFromTransactionTotaleDocumento_and_EvaluatedImportoTotaleDocumento;


            // DATI RIEPILOGO
            Documento.DettaglioLinee = [];
            // DETTAGLIO LINEE

            nlapiLogExecution('DEBUG', 'ItemsSublist', JSON.stringify(ItemsSublist));

            _addSublistToDettaglioLinee(ItemsSublist, Documento.DettaglioLinee, TransactionRecord, isRappresentanzaFiscaleConFatturaBivalente);
            _addSublistToDettaglioLinee(ExpensesSublist, Documento.DettaglioLinee, TransactionRecord, isRappresentanzaFiscaleConFatturaBivalente);

            // confrontare totale documento calcolato con totale documento Netsuite
            // confrontare totale IVA calcolato con totale IVA Netsuite
            // confrontare importo prima delle tasse calcolato con importo prima delle tasse Netsuite
            // questi 3 concetti chiedere in quale field ID sono compresi
            // - raccogliere eventuali arrotondamenti su totale documento

            var DiscountItem = TransactionRecord.getFieldValue('discountitem');

            if (DiscountItem){
                var DiscountRate_IsPercent = TransactionRecord.getFieldValue('discountrate').indexOf('%') > -1;
                var DiscountRate = parseFloat(TransactionRecord.getFieldValue('discountrate'));
                var DiscountTotal =  parseFloat(TransactionRecord.getFieldValue('discounttotal'));

                Documento.DatiGeneraliDocumento.ScontoMaggiorazione = {};

                if (DiscountRate < 0){
                    Documento.DatiGeneraliDocumento.ScontoMaggiorazione.Tipo = 'SC';
                } else {
                    Documento.DatiGeneraliDocumento.ScontoMaggiorazione.Tipo = 'MG';
                }

                if (DiscountRate_IsPercent){
                    Documento.DatiGeneraliDocumento.ScontoMaggiorazione.Percentuale = DiscountRate.toFixed(2);
                    if (Documento.DatiGeneraliDocumento.ScontoMaggiorazione.Percentuale<0){ //la percentuale deve essere positiva
                        Documento.DatiGeneraliDocumento.ScontoMaggiorazione.Percentuale = (-1 * Documento.DatiGeneraliDocumento.ScontoMaggiorazione.Percentuale).toFixed(2);
                    }
                    Documento.DatiGeneraliDocumento.ScontoMaggiorazione.Importo = DiscountTotal.toFixed(2);
                } else {
                    Documento.DatiGeneraliDocumento.ScontoMaggiorazione.Importo = DiscountTotal.toFixed(2);
                    //Documento.DatiGeneraliDocumento.ScontoMaggiorazione.Percentuale = DiscountRate
                }

                // <ScontoMaggiorazione>
                //     <Tipo>SC</Tipo>
                //     <Importo>10.00</Importo>
                //     </ScontoMaggiorazione>

                // <discountistaxable>F</discountistaxable>
                //     <discountitem>1104</discountitem>
                //     <discountrate>-3.00%</discountrate>
                //     <discounttotal>-24.00</discounttotal>


            }

            nlapiLogExecution('DEBUG', 'einv2022', 'transcationType: ' + transactionType);

            if(transactionType == 'VendCred'){
                nlapiLogExecution('DEBUG', 'einv2022', 'Documento.DatiGeneraliDocumento.ImportoTotaleDocumento: ' + Documento.DatiGeneraliDocumento.ImportoTotaleDocumento);
                Documento.DatiGeneraliDocumento.ImportoTotaleDocumento = (parseFloat(Documento.DatiGeneraliDocumento.ImportoTotaleDocumento) * -1).toFixed(2);
                nlapiLogExecution('DEBUG', 'einv2022', 'Documento.DatiGeneraliDocumento.ImportoTotaleDocumento: ' + Documento.DatiGeneraliDocumento.ImportoTotaleDocumento);
                _.each(Documento.DettaglioLinee, function(linea){
                    linea.PrezzoUnitario = (parseFloat(linea.PrezzoUnitario) * -1).toFixed(2);
                    linea.PrezzoTotale = (parseFloat(linea.PrezzoTotale) * -1).toFixed(2);
                    if(linea.ScontoMaggiorazione) {
                        linea.ScontoMaggiorazione.Importo = (parseFloat(linea.ScontoMaggiorazione.Importo) * -1).toFixed(2);
                    }
                });
                _.each(Documento.DatiRiepilogo, function(linea){
                    linea.ImponibileImporto = (parseFloat(linea.ImponibileImporto) * -1).toFixed(2);
                    linea.Imposta = (parseFloat(linea.Imposta) * -1).toFixed(2);
                });
            }

            if (isDebug){
                return {
                    debugData: {
                        ItemsSublist: ItemsSublist,
                        ItemsSublist_AllCols: ItemsSublist_AllCols,
                        ExpensesSublist: ExpensesSublist
                    },
                    transactionData: {
                        transactionType: transactionType,
                        transactionId: transactionId,
                        Documento: Documento,
                        DatiRiepilogoFromTaxLines: DatiRiepilogoFromTaxLines
                    }

                }
            } else {
                return {
                    Documento: Documento
                }
            }

        };
        // ++++++++ FUNZIONE MAIN

        // ******** FUNZIONE PER CREAZIONE DETTAGLIO LINEE
        var _addSublistToDettaglioLinee = function(Sublist, DettaglioLinee, transactionRecord, isRappresentanzaFiscaleConFatturaBivalente){
            var CurrentSublistLine;
            var exchangeRate = transactionRecord.getFieldValue('exchangerate');
            var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') === 'T');
            for (var iCountCurrentSublistItems = 0; iCountCurrentSublistItems < Sublist.length; iCountCurrentSublistItems++){
                CurrentSublistLine = Sublist[iCountCurrentSublistItems];

                var Linea = {};
                var SpiralitBolloRequestIsEnabled = false;
                if (LocalConfig){
                    if (typeof LocalConfig.overridedFields != 'undefined'){
                        if (typeof LocalConfig.OverrideRiferimentoNumeroLinea_DDT != 'undefined'){
                            if (LocalConfig.OverrideRiferimentoNumeroLinea_DDT){
                                if (LocalConfig.overridedFields.IdFieldRiferimentoNumeroLinea_DDT 
                                    && typeof LocalConfig.IdFieldRiferimentoNumeroLinea_DDT != 'undefined'){
                                    Linea.NumeroLinea = CurrentSublistLine.IdFieldRiferimentoNumeroLinea_DDT;
                                } else {
                                    Linea.NumeroLinea =  DettaglioLinee.length+1;
                                }
                            }
                        } else {
	                        Linea.NumeroLinea =  DettaglioLinee.length+1;
                        }
                    } else {
	                    Linea.NumeroLinea =  DettaglioLinee.length+1;
                    }

                } else {
                    Linea.NumeroLinea =  DettaglioLinee.length+1;
                }

                if (CurrentSublistLine._LineUniqueKey){
                    Linea.LineUniqueKey =  CurrentSublistLine._LineUniqueKey;
                }


                Linea.Descrizione =  'Reverse Charge ex Art. 17 DPR 633/72';
                Linea.Quantita =  "1.00";

                if (CurrentSublistLine.PrezzoUnitario || CurrentSublistLine.PrezzoUnitario == 0){
                    Linea.PrezzoUnitario = CurrentSublistLine.PrezzoUnitario.toFixed(2);
                }

                var ScontoMaggiorazionePercentuale = !isNaN(CurrentSublistLine._ScontoMaggiorazione_Percentuale)?CurrentSublistLine._ScontoMaggiorazione_Percentuale:0;
                if (ScontoMaggiorazionePercentuale > 0){
                    Linea.ScontoMaggiorazione = {};
                    Linea.ScontoMaggiorazione.Tipo = CurrentSublistLine._ScontoMaggiorazione_Tipo;
                    Linea.ScontoMaggiorazione.Percentuale = ScontoMaggiorazionePercentuale.toFixed(2);
                    //Linea.ScontoMaggiorazione.Importo = !isNaN(CurrentSublistLine._ScontoMaggiorazione_Importo)?CurrentSublistLine._ScontoMaggiorazione_Importo.toFixed(2):0;
                }

                if (CurrentSublistLine.PrezzoTotale || CurrentSublistLine.PrezzoTotale == 0){
                    Linea.PrezzoTotale =  CurrentSublistLine.PrezzoTotale.toFixed(2);
                }

                if (CurrentSublistLine.AliquotaIVA || CurrentSublistLine.AliquotaIVA == 0){
                    Linea.AliquotaIVA =  CurrentSublistLine.AliquotaIVA.toFixed(2);
                }

                if (CurrentSublistLine.Natura){
                    Linea.Natura = CurrentSublistLine.Natura;
                }
                if(CurrentSublistLine.AliquotaIVA > 0){
                    delete Linea.Natura;
                }
                //
                // Linea.AltriDatiGestionali = [];
                // if (CurrentSublistLine._CentroDiCosto) {
                //     var singleElement = {};
                //     singleElement.TipoDato = 'CentroCost';
                //     singleElement.RiferimentoTesto = CurrentSublistLine._CentroDiCosto.substr(0, 60);
                //     Linea.AltriDatiGestionali.push(singleElement);
                // }
                //
                // if (typeof CurrentSublistLine._ToBeEmailed != 'undefined'){
                //     var singleElement = {};
                //     singleElement.TipoDato = 'ToBeEmail';
                //     singleElement.RiferimentoTesto = CurrentSublistLine._ToBeEmailed.substr(0, 60);
                //     if (singleElement.RiferimentoTesto != null) {
                //         Linea.AltriDatiGestionali.push(singleElement);
                //     }
                // }

                // vengono aggiunte solo le linee che hanno il flag APPLY = CHECKED, qualora la sublist gestisse questo concetto
                if (typeof CurrentSublistLine._IsApplied != 'undefined'){
                    if (CurrentSublistLine._IsApplied){
                        DettaglioLinee.push(Linea);
                    }
                } else {
                    // se non sono linee con il concetto di apply, non aggiungiamo
                    // SOLAMENTE LE LINEE DI CASSA PREVIDENZA
                    if (!CurrentSublistLine._isCassaPrevidenzaRow){
                        DettaglioLinee.push(Linea);
                    }
                }
            }
        };
        // ++++++++ FUNZIONE PER CREAZIONE DETTAGLIO LINEE

        // ******** FUNZIONI DI MAPPATURA SUBLISTS
        var _getItemsSublistConfig = function(){

            var ItemsSublistConfig = [
                {nsFieldId: 'item', mapOnFieldId: '_ItemId', formatAs: 'IntNumber'},
                {nsFieldId: 'lineuniquekey', mapOnFieldId: '_LineUniqueKey'},
                {nsFieldId: 'taxcode', mapOnFieldId: '_TaxCodeId', formatAs: 'IntNumber', defValue: -1},
                {nsFieldId: 'taxcode_display', mapOnFieldId: '_TaxCodeName'},
                {nsFieldId: 'line', mapOnFieldId: '_LineId', formatAs: 'IntNumber'}, // da mappare dopo ricerca con line uniqueId
                {nsFieldId: null, mapOnFieldId: 'CodiceTipo', setAsUndefinedIfNullOrEmpty: true, defValue: 'Codice Art. fornitore'},
                {nsFieldId: 'item_display', mapOnFieldId: 'CodiceValore', setAsUndefinedIfNullOrEmpty: true, defValue: 'Generic Item'},
                {nsFieldId: 'description', mapOnFieldId: 'Descrizione', setAsUndefinedIfNullOrEmpty: true, defValue: 'Generic Item Description'}, // forse è più corretto 'item_display'
                {mapOnFieldId: 'Quantita', formatAs: 'FloatNumber', defValue: 1},
                {nsFieldId: 'units_display', mapOnFieldId: 'UnitaMisura', setAsUndefinedIfNullOrEmpty: true},
                {nsFieldId: 'custcol_mtk_competence_start', mapOnFieldId: 'DataInizioPeriodo'},
                {nsFieldId: 'custcol_mtk_competence_end', mapOnFieldId: 'DataFinePeriodo'},
                {nsFieldId: 'amount', mapOnFieldId: 'PrezzoUnitario', formatAs: 'FloatNumber'},
                {nsFieldId: null, mapOnFieldId: '_ScontoMaggiorazione_Importo', defValue: 0}, // da mappare dopo ricerca con amount Discount
                {nsFieldId: 'amount', mapOnFieldId: 'PrezzoTotale', formatAs: 'FloatNumber'},
                {nsFieldId: 'taxrate1', mapOnFieldId: 'AliquotaIVA', formatAs: 'FloatNumber'}, // da Parsare
                {nsFieldId: null, mapOnFieldId: 'Natura', setAsUndefinedIfNullOrEmpty: true}, // da estrarre da ricerca su tax codes
                //{nsFieldId: null, mapOnFieldId: 'RiferimentoAmministrazione'}, // da capire con Fabio Rosso cosa mappare in questo campo oppure da rimuovere
                {nsFieldId: null, mapOnFieldId: 'AltriDatiGestionali'},
                {nsFieldId: 'tax1amt', mapOnFieldId: 'TaxAmount', formatAs: 'FloatNumber'},
                {nsFieldId: 'grossamt', mapOnFieldId: '_PrezzoTotaleConIVA', formatAs: 'FloatNumber'},
                {nsFieldId: 'custcol_il_ei_is_stamp', mapOnFieldId: '_isStamp'},
                {nsFieldId: 'custcol_il_ei_spesa_accessoria', mapOnFieldId: '_isSpesaAccessoria'},
                {nsFieldId: 'custcol_il_ei_is_premio', mapOnFieldId: '_isPremio'},
                {nsFieldId: 'custcol_il_ei_is_abbuono', mapOnFieldId: '_isAbbuono'},
                {nsFieldId: 'custcol_4601_witaxline', mapOnFieldId: '_IsWHTtaxLine', formatAs: 'Boolean'}
            ];

            nlapiLogExecution('DEBUG', 'LocalConfig in _getItemsSublistConfig', JSON.stringify(LocalConfig));

            if (LocalConfig){
                if (typeof LocalConfig.overridedFields != 'undefined'){
                    if (typeof LocalConfig.OverrideRiferimentoNumeroLinea_DDT != 'undefined'){
                        if (LocalConfig.OverrideRiferimentoNumeroLinea_DDT){
                            if (LocalConfig.overridedFields.IdFieldRiferimentoNumeroLinea_DDT){
                                ItemsSublistConfig.push({nsFieldId: LocalConfig.overridedFields.IdFieldRiferimentoNumeroLinea_DDT, mapOnFieldId: 'IdFieldRiferimentoNumeroLinea_DDT'});
                            }
                        }
                    }
                }
            }

            if (cassaPrevidenzaIsEnabled){
                if (cassaPrevidenzaConfig.tipoCassa){
                    ItemsSublistConfig.push({nsFieldId: cassaPrevidenzaConfig.idColFieldPerIsCassaPrevidenzaRow, mapOnFieldId: '_isCassaPrevidenzaRow', formatAs: 'Boolean'});
                    ItemsSublistConfig.push({nsFieldId: cassaPrevidenzaConfig.idColFieldPerIsSubjectToCassaRow, mapOnFieldId: '_isSubjectToCassaPrevidenzaRow', formatAs: 'Boolean'});
                }
            }

            if (LocalConfig){
                if (LocalConfig.centroDiCostoInAltriDatiGestionali){
                    if (typeof LocalConfig.IdFieldCentroDiCostoInAltriDatiGestionali != 'undefined'){
                        ItemsSublistConfig.push({nsFieldId: LocalConfig.IdFieldCentroDiCostoInAltriDatiGestionali, mapOnFieldId: '_CentroDiCosto'});
                    }
                }
            }

            return ItemsSublistConfig;
        };
        var _getExpenseItemsSublistConfig = function(){
            var exampleExpenseSubl = [
                {
                    "custcol_il_exclude_from_esterometro": "F",
                    "grossamt": "610.00",
                    "custcol_2663_isperson": "F",
                    "sys_parentid": "6014649023094150",
                    "tax1amt": "110.00",
                    "lineuniquekey": "7702",
                    "taxcode": "39",
                    "taxcode_text": "IVA:S-IT",
                    "taxcode_display": "IVA:S-IT",
                    "line": "4",
                    "numrules": "0",
                    "custcol_statistical_value_base_curr": "0.00",
                    "sys_id": "6014649023420022",
                    "account_display": "03.07.17 INTANGIBLE ASSETS : CONCESSIONS, LICENSES, TRADE MARKS : Software licences of use",
                    "linked": "F",
                    "amount": "500.00",
                    "isbillable": "F",
                    "custcol_4601_witaxapplies": "F",
                    "billableenabled": "F",
                    "taxrate1": "22.0%",
                    "custcol_2663_companyname": "Fornitore Nazionale",
                    "categoryexpaccount": "838",
                    "categoryexpaccount_text": "03.07.17 INTANGIBLE ASSETS : CONCESSIONS, LICENSES, TRADE MARKS : Software licences of use",
                    "account": "838",
                    "account_text": "03.07.17 INTANGIBLE ASSETS : CONCESSIONS, LICENSES, TRADE MARKS : Software licences of use"
                }
            ];


            return [
                {nsFieldId: 'lineuniquekey', mapOnFieldId: '_LineUniqueKey'},
                {nsFieldId: 'taxcode', mapOnFieldId: '_TaxCodeId', formatAs: 'IntNumber', defValue: -1},
                {nsFieldId: 'taxcode', mapOnFieldId: '_TaxCodeName', getText: true},
                {nsFieldId: 'line', mapOnFieldId: '_LineId', formatAs: 'IntNumber'}, // da mappare dopo ricerca con line uniqueId
                {nsFieldId: null, mapOnFieldId: 'Quantita', formatAs: 'FloatNumber', defValue: 1},
                {nsFieldId: 'amount', mapOnFieldId: 'PrezzoUnitario', formatAs: 'FloatNumber'},
                {nsFieldId: 'amount', mapOnFieldId: 'PrezzoTotale', formatAs: 'FloatNumber'},
                {nsFieldId: 'taxrate1', mapOnFieldId: 'AliquotaIVA', formatAs: 'FloatNumber'}, // da Parsare
                {nsFieldId: null, mapOnFieldId: 'Natura', setAsUndefinedIfNullOrEmpty: true}, // da estrarre da ricerca su tax codes
                {nsFieldId: 'tax1amt', mapOnFieldId: 'TaxAmount', formatAs: 'FloatNumber'}
            ];
        };
        // ++++++++ FUNZIONI DI MAPPATURA SUBLISTS

        // ******** FUNZIONI ESTRAZIONE VALORI SUBLIST DI UNA TRANSAZIONE
        // creare una funzione che dato l'ID di una sublist, restituisca un array di linee
        // che comprendono i valori di:
        // - item,
        // - descrizione
        // - quantità
        // - prezzo unitario
        // - prezzo totale
        // - aliquota IVA
        // - tax code ID
        // - valore ritenuta
        // - item type: var itemType = invoiceOrCashSaleRec.getLineItemValue('item', 'itemtype', iCount_line);
        var _getItemsLinesFromSublistId = function(TransactionRecord, currentSublistId, FieldsToExtract){

            var Lines = [];
            if (FieldsToExtract.length == 0){
                Lines = SublistUtil.getSublist(TransactionRecord, currentSublistId);
            } else {
                var totalLineCount = TransactionRecord.getLineItemCount(currentSublistId);

                for (var iCount_Lines = 1; iCount_Lines <= totalLineCount; iCount_Lines++) {
                    var LineObj = {};
                    for (var iCountFieldsToExtract=0; iCountFieldsToExtract < FieldsToExtract.length ;iCountFieldsToExtract++){
                        if (!FieldsToExtract[iCountFieldsToExtract].getText){
                            if (FieldsToExtract[iCountFieldsToExtract].nsFieldId){

                                if (FieldsToExtract[iCountFieldsToExtract].mapOnFieldId == 'Descrizione'){
                                    var debugDescrizione = 1;
                                }

                                if (FieldsToExtract[iCountFieldsToExtract].mapOnFieldId == '_isCassaPrevidenzaRow'){
                                    var debugCassa = 1;
                                }

                                if (FieldsToExtract[iCountFieldsToExtract].mapOnFieldId == '_isSubjectToCassaPrevidenzaRow'){
                                    var debugSubjectToCassa = 1;
                                }

                                LineObj[FieldsToExtract[iCountFieldsToExtract].mapOnFieldId] =TransactionRecord.getLineItemValue(currentSublistId, FieldsToExtract[iCountFieldsToExtract].nsFieldId, iCount_Lines);
                                if (FieldsToExtract[iCountFieldsToExtract].formatAs){
                                    if (FieldsToExtract[iCountFieldsToExtract].formatAs == 'IntNumber'){
                                        LineObj[FieldsToExtract[iCountFieldsToExtract].mapOnFieldId] = parseInt(LineObj[FieldsToExtract[iCountFieldsToExtract].mapOnFieldId],10);

                                        if (isNaN(LineObj[FieldsToExtract[iCountFieldsToExtract].mapOnFieldId])){
                                            var debugHere = 1
                                            LineObj[FieldsToExtract[iCountFieldsToExtract].mapOnFieldId] = 0;
                                        }
                                    }

                                    if (FieldsToExtract[iCountFieldsToExtract].formatAs == 'FloatNumber'){
                                        LineObj[FieldsToExtract[iCountFieldsToExtract].mapOnFieldId] = parseFloat(LineObj[FieldsToExtract[iCountFieldsToExtract].mapOnFieldId]);

                                        if (isNaN(LineObj[FieldsToExtract[iCountFieldsToExtract].mapOnFieldId])){
                                            var debugHere = 1
                                            LineObj[FieldsToExtract[iCountFieldsToExtract].mapOnFieldId] = 0;
                                        }
                                    }

                                    if (FieldsToExtract[iCountFieldsToExtract].formatAs == 'Boolean'){
                                        LineObj[FieldsToExtract[iCountFieldsToExtract].mapOnFieldId] = LineObj[FieldsToExtract[iCountFieldsToExtract].mapOnFieldId] == 'T';
                                    }
                                }
                            } else {
                                if (isDebugGlobal){
                                    LineObj[FieldsToExtract[iCountFieldsToExtract].mapOnFieldId] = 'UNMAPPED';
                                }

                            }
                        } else {
                            if (FieldsToExtract[iCountFieldsToExtract].nsFieldId){
                                LineObj[FieldsToExtract[iCountFieldsToExtract].mapOnFieldId] =TransactionRecord.getLineItemText(currentSublistId, FieldsToExtract[iCountFieldsToExtract].nsFieldId, iCount_Lines);
                            } else {
                                if (isDebugGlobal){
                                    LineObj[FieldsToExtract[iCountFieldsToExtract].mapOnFieldId] = 'UNMAPPED';
                                }
                            }
                        }

                        if (FieldsToExtract[iCountFieldsToExtract].defValue && !LineObj[FieldsToExtract[iCountFieldsToExtract].mapOnFieldId]){
                            LineObj[FieldsToExtract[iCountFieldsToExtract].mapOnFieldId] = FieldsToExtract[iCountFieldsToExtract].defValue;
                        }

                        if (FieldsToExtract[iCountFieldsToExtract].setAsUndefinedIfNullOrEmpty){
                            if (LineObj[FieldsToExtract[iCountFieldsToExtract].mapOnFieldId] == null || LineObj[FieldsToExtract[iCountFieldsToExtract].mapOnFieldId] == ''){
                                LineObj[FieldsToExtract[iCountFieldsToExtract].mapOnFieldId] = undefined;
                                delete LineObj[FieldsToExtract[iCountFieldsToExtract].mapOnFieldId];
                            }
                        }

                    }
                    Lines.push(LineObj);
                }
            }

            return Lines
        };
        // ++++++++ FUNZIONI ESTRAZIONE VALORI SUBLIST DI UNA TRANSAZIONE

        // ******** FUNZIONI AGGIUNTA DATI DA RICERCA SU TRANSAZIONE
        var _addTransactionNotAvailableDataFromTransactionSrc = function(SublistLines, transactionDetailsSrch, FieldsToGetFromSrc){
            var transactionDetailsSrch_indexBy = _.indexBy(transactionDetailsSrch, 'lineuniquekey');

            //nlapiLogExecution('AUDIT','core _addTransactionNotAvailableDataFromTransactionSrc', 'transactionDetailsSrch_indexBy: ' + JSON.stringify(transactionDetailsSrch_indexBy));

            _.each(SublistLines, function(SublistLine){
                var lineuniquekey = SublistLine._LineUniqueKey;

                //nlapiLogExecution('AUDIT','core _addTransactionNotAvailableDataFromTransactionSrc', 'lineuniquekey: ' + lineuniquekey);

                if (typeof transactionDetailsSrch_indexBy[lineuniquekey] != 'undefined') {

                    //nlapiLogExecution('AUDIT','core _addTransactionNotAvailableDataFromTransactionSrc', 'Adding data');

                    var TransactionNotAvailableData = transactionDetailsSrch_indexBy[lineuniquekey];

                    for (var iCountFieldsToGetFromSrc=0; iCountFieldsToGetFromSrc < FieldsToGetFromSrc.length ;iCountFieldsToGetFromSrc++){
                        SublistLine[FieldsToGetFromSrc[iCountFieldsToGetFromSrc].mapOnFieldId] = TransactionNotAvailableData[FieldsToGetFromSrc[iCountFieldsToGetFromSrc].nsFieldId];

                        if (FieldsToGetFromSrc[iCountFieldsToGetFromSrc].formatAs){
                            if (FieldsToGetFromSrc[iCountFieldsToGetFromSrc].formatAs == 'IntNumber'){
                                SublistLine[FieldsToGetFromSrc[iCountFieldsToGetFromSrc].mapOnFieldId] = parseInt(SublistLine[FieldsToGetFromSrc[iCountFieldsToGetFromSrc].mapOnFieldId],10);

                                if (isNaN(SublistLine[FieldsToGetFromSrc[iCountFieldsToGetFromSrc].mapOnFieldId])){
                                    var debugHere = 1
                                    SublistLine[FieldsToGetFromSrc[iCountFieldsToGetFromSrc].mapOnFieldId] = 0;
                                }
                            }

                            if (FieldsToGetFromSrc[iCountFieldsToGetFromSrc].formatAs == 'FloatNumber'){
                                SublistLine[FieldsToGetFromSrc[iCountFieldsToGetFromSrc].mapOnFieldId] = parseFloat(SublistLine[FieldsToGetFromSrc[iCountFieldsToGetFromSrc].mapOnFieldId]);

                                if (isNaN(SublistLine[FieldsToGetFromSrc[iCountFieldsToGetFromSrc].mapOnFieldId])){
                                    var debugHere = 1
                                    SublistLine[FieldsToGetFromSrc[iCountFieldsToGetFromSrc].mapOnFieldId] = 0;
                                }
                            }

                            if (FieldsToGetFromSrc[iCountFieldsToGetFromSrc].formatAs == 'Boolean'){
                                SublistLine[FieldsToGetFromSrc[iCountFieldsToGetFromSrc].mapOnFieldId] = SublistLine[FieldsToGetFromSrc[iCountFieldsToGetFromSrc].mapOnFieldId] == 'T';
                            }
                        }

                        if (FieldsToGetFromSrc[iCountFieldsToGetFromSrc].evaluateByCallback){
                            SublistLine[FieldsToGetFromSrc[iCountFieldsToGetFromSrc].mapOnFieldId] = FieldsToGetFromSrc[iCountFieldsToGetFromSrc].evaluateByCallback(SublistLine)
                        }
                    }
                }
            });

            return SublistLines;
        };
        // ++++++++ FUNZIONI AGGIUNTA DATI DA RICERCA SU TRANSAZIONE

        // ******** FUNZIONE CORE PER DETERMINAZIONE TIPO LINEE, RIMOZIONE LINEE NON UTILI, CALCOLO CAMPI MANCANTI
        var _addTransactionLineTypeData_RemoveUselessLines_EvaluateMissingMandatoryFields = function(SublistLines, transactionRecord){

            var SublistLinesToConsider = [];

            var exchangeRate = transactionRecord.getFieldValue('exchangerate');
            var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') === 'T');
            var currentSublistLine;
            for (var iCountSublistLines=0; iCountSublistLines < SublistLines.length ;iCountSublistLines++){
                currentSublistLine = SublistLines[iCountSublistLines];
                currentSublistLine._isTestataOrCorpoDiscount = false; // gestito
                currentSublistLine._isRowDiscountOrMarkup = false; // gestito
                currentSublistLine._isBolloRow = currentSublistLine._isStamp == 'T' ? true : false;
                currentSublistLine._isSpesaAccessorieRow = currentSublistLine._isSpesaAccessoria == 'T' ? true : false;
                currentSublistLine._isPremioRow = currentSublistLine._isPremio == 'T' ? true : false;
                currentSublistLine._isAbbuonoRow = currentSublistLine._isAbbuono == 'T' ? true : false;
                currentSublistLine._isHandlingCostRow = false; // messo to do poco sotto
                currentSublistLine._isShipppingRow = false; // messo to do poco sotto
                currentSublistLine._isItemRow = false; // gestito
                currentSublistLine._IsWHTtaxLine = currentSublistLine._IsWHTtaxLine; // gestito
                currentSublistLine._ScontoMaggiorazione_Importo = 0;
                currentSublistLine._EvaluedAmount = 0;
                currentSublistLine._ScontoMaggiorazione_Tipo = 'NESSUNO';
                currentSublistLine._ActualAndStoredAmountDifference = 0;

                // Gestire i casi di Markup (anche negativi quindi discounts) / discount (anche positivi quindi markup)/ premi / abbuoni
                // da indicazioni di Fabio Rosso
                // I markup vengono gestiti come righe normali
                // le credit memo che contengono sconti e/o markups diamo errore

                if (currentSublistLine._ItemType == 'Discount'){

                    if (transactionTypeInternal == 'creditmemo'){
                        throw 'Utilizzo un item di tipo sconto in una Credit Memo non consentito. Rimuoverlo per proseguire'
                    }

                    currentSublistLine._isTestataOrCorpoDiscount = true;
                } else {
                    if (currentSublistLine._isSpesaAccessorieRow){
                    } else {

                        if (currentSublistLine._isAbbuonoRow) {
                        } else {
                            if (currentSublistLine._isPremioRow) {
                            }
                        }

                        if (currentSublistLine._ItemType == 'Markup'){
                            if (transactionTypeInternal == 'creditmemo'){
                                throw 'Utilizzo un item di tipo Markup in una Credit Memo non consentito. Rimuoverlo per proseguire'
                            }
                        }

                    }
                }

                // dato che il rate in caso di sconto indica la percentuale di sconto, (10) annulliamo il valore di rate
                if (currentSublistLine._isTestataOrCorpoDiscount || currentSublistLine._ItemType == 'Markup'){
                    currentSublistLine.PrezzoUnitario = null;
                }

                if (!currentSublistLine.PrezzoUnitario) {
                    //if 2022
                    var tempPrezzoTotale = currentSublistLine.PrezzoTotale * parseFloat(exchangeRate);
                    currentSublistLine.PrezzoUnitario = tempPrezzoTotale / currentSublistLine.Quantita;

                    //else 2022 currentSublistLine.PrezzoUnitario = currentSublistLine.PrezzoTotale / currentSublistLine.Quantita;
                    currentSublistLine.PrezzoUnitario = round_number(currentSublistLine.PrezzoUnitario,2);
                }else{
                    //if 2022
                    var tempPrezzoUnitario = currentSublistLine.PrezzoUnitario * parseFloat(exchangeRate);
                    currentSublistLine.PrezzoUnitario = round_number(tempPrezzoUnitario,2);
                    //end if 2022
                }

                //if 2022
                var tempPrezzoTotale = currentSublistLine.PrezzoTotale * parseFloat(exchangeRate);
                currentSublistLine.PrezzoTotale = round_number(tempPrezzoTotale,2);
                //end if 2022

                // a questo punto, avendo sicuramente:
                // - la quantity (messa di default a 1 se non valorizzato)
                // - il rate (se è vuoto, viene calcolato righe sopra)
                // - calcolo l'amount reale della linea, con obiettivo di capire se ci siano stati:
                //    - arrotondamenti (matematica standard su carta / integrazioni con scorporo IVA)
                //    - o sconti in linea (la differenza tra amount calcolato e amount effettivo è più grande di un possibile arrotondamento
                currentSublistLine._EvaluedAmount = currentSublistLine.Quantita * currentSublistLine.PrezzoUnitario;

                // se amount calcolato e amount memorizzato sono diversi
                if (currentSublistLine._EvaluedAmount != currentSublistLine.PrezzoTotale){

                    currentSublistLine._ActualAndStoredAmountDifference = currentSublistLine.PrezzoTotale - currentSublistLine._EvaluedAmount;


                    // se la loro differenza è > del valore che riteniamo il massimo arrotondamento possibile
                    // (trattato poi in algoritmo ad hoc di confronto con tax lines di GL impact)
                    // allora è uno sconto in riga
                    if (Math.abs(currentSublistLine._ActualAndStoredAmountDifference) > SogliaPossibileArrotondamento_ScontiRiga){
                        currentSublistLine._ScontoMaggiorazione_Importo = Math.abs(currentSublistLine._ActualAndStoredAmountDifference);

                        if (currentSublistLine._EvaluedAmount > currentSublistLine.PrezzoTotale){
                            currentSublistLine._ScontoMaggiorazione_Tipo = 'SC';
                            currentSublistLine._ScontoMaggiorazione_Percentuale = (currentSublistLine._EvaluedAmount - currentSublistLine.PrezzoTotale)/currentSublistLine._EvaluedAmount*100;
                        } else {
                            currentSublistLine._ScontoMaggiorazione_Tipo = 'MG';
                            currentSublistLine._ScontoMaggiorazione_Percentuale = (currentSublistLine.PrezzoTotale - currentSublistLine._EvaluedAmount )/currentSublistLine._EvaluedAmount*100;
                        }

                        currentSublistLine._isRowDiscountOrMarkup = true;
                    } else {
                        // TODO in questo caso, è un arrotondamento di linea? Non gestibile fino a quando funzionalmente non verranno
                        // compresi e censiti tutti i casi
                    }


                }

                if (typeof currentSublistLine._IsApplied != 'undefined'){
                    if (!currentSublistLine._IsApplied){
                        continue;
                    }
                }

                var prezzoTotaleParsed =  !isNaN(parseFloat(currentSublistLine.PrezzoTotale))?parseFloat(currentSublistLine.PrezzoTotale):0;

				// nlapiLogExecution('DEBUG', 'ImponibileCassa - currentSublistLine.PrezzoTotale', "PrezzoTotale: " + currentSublistLine.PrezzoTotale);
				// nlapiLogExecution('DEBUG', 'ImponibileCassa - typeof currentSublistLine.PrezzoTotale', typeof currentSublistLine.PrezzoTotale);
				nlapiLogExecution('DEBUG', 'ImponibileCassa - prezzoTotaleParsed',  "prezzoTotaleParsed: " + prezzoTotaleParsed);
				nlapiLogExecution('DEBUG', 'ImponibileCassa - typeof prezzoTotaleParsed', typeof prezzoTotaleParsed);

                if (!cassaPrevidenzaWorkInNegative){
                    if (currentSublistLine._isSubjectToCassaPrevidenzaRow){
                        _CassaPrevidenza.TipoCassa = cassaPrevidenzaConfig.tipoCassa;
                        _CassaPrevidenza.AlCassa = cassaPrevidenzaConfig.AlCassa;
                        _CassaPrevidenza.ImportoContributoCassa = 0;
						_CassaPrevidenza.ImponibileCassa = parseFloat(_CassaPrevidenza.ImponibileCassa) + parseFloat(prezzoTotaleParsed);
                        _CassaPrevidenza.AliquotaIVA = currentSublistLine.AliquotaIVA;
                    }

                    if (currentSublistLine._isCassaPrevidenzaRow){
                        _CassaPrevidenza.ImportoContributoCassa = prezzoTotaleParsed;
                    }

                } else {
                    if (!currentSublistLine._isSubjectToCassaPrevidenzaRow && !currentSublistLine._isCassaPrevidenzaRow){
                        _CassaPrevidenza.TipoCassa = cassaPrevidenzaConfig.tipoCassa;
                        _CassaPrevidenza.AlCassa = cassaPrevidenzaConfig.AlCassa;
                        _CassaPrevidenza.ImportoContributoCassa = 0;
                        _CassaPrevidenza.ImponibileCassa  = parseFloat(_CassaPrevidenza.ImponibileCassa) + parseFloat(prezzoTotaleParsed);
                        _CassaPrevidenza.AliquotaIVA = currentSublistLine.AliquotaIVA;
                    }

                    if (currentSublistLine._isCassaPrevidenzaRow){
                        _CassaPrevidenza.ImportoContributoCassa = prezzoTotaleParsed;
                    }
                }


                if (currentSublistLine._IsWHTtaxLine){
                    __WHTAmount = !isNaN(parseFloat(currentSublistLine.PrezzoTotale))?parseFloat(currentSublistLine.PrezzoTotale).toFixed(2):0;
                    __WHTAmount = Math.abs(__WHTAmount);
                }

                if (currentSublistLine._ItemType != 'Description' && currentSublistLine._ItemType != 'Subtotal' && currentSublistLine._ItemType != 'TaxItem' && !currentSublistLine._IsWHTtaxLine){
                    if (!currentSublistLine._isTestataOrCorpoDiscount &&
                        !currentSublistLine._isBolloRow &&
                        !currentSublistLine._isHandlingCostRow &&
                        !currentSublistLine._isShipppingRow &&
                        !currentSublistLine._isSpesaAccessorieRow) {
                        currentSublistLine._isItemRow = true;
                    }

                    SublistLinesToConsider.push(currentSublistLine);
                }
            }

            return SublistLinesToConsider;
        };
        // ++++++++ FUNZIONE CORE PER DETERMINAZIONE TIPO LINEE, RIMOZIONE LINEE NON UTILI, CALCOLO CAMPI MANCANTI

        // ******** FUNZIONE PER CALCOLO DATI RIEPILOGO / IVA
        var _evaluateDatiRiepilogoFromSublist = function(DatiRiepilogo, SublistLines){

            var CurrentLine;
            var CurrentTaxCodeAliquota;
            nlapiLogExecution('DEBUG', 'SublistLines', JSON.stringify(SublistLines));
            for (var iCountLines = 0; iCountLines < SublistLines.length; iCountLines++){
                CurrentLine = SublistLines[iCountLines];
                CurrentTaxCodeAliquota = CurrentLine.AliquotaIVA;

                if (typeof CurrentLine._IsApplied != 'undefined'){
                    if (!CurrentLine._IsApplied){
                        continue;
                    }
                }

                var RiepilogoIvaKey = _getRiepilogoIvaKeyFromCurrentLine(CurrentTaxCodeAliquota, CurrentLine.Natura, CurrentLine.taxcode);
                nlapiLogExecution('DEBUG', 'RiepilogoIvaKey', JSON.stringify(RiepilogoIvaKey));

                if (typeof DatiRiepilogo[RiepilogoIvaKey] == 'undefined'){
                    DatiRiepilogo[RiepilogoIvaKey] = {};
                    DatiRiepilogo[RiepilogoIvaKey].taxCodeAliquota = CurrentTaxCodeAliquota;

                    if (CurrentLine.Natura){
                        DatiRiepilogo[RiepilogoIvaKey].Natura = CurrentLine.Natura;
                    }
                    DatiRiepilogo[RiepilogoIvaKey].Imponibile = 0;
                    DatiRiepilogo[RiepilogoIvaKey].Imposta = 0;
                    DatiRiepilogo[RiepilogoIvaKey].SpeseAccessorie = 0;
                    DatiRiepilogo[RiepilogoIvaKey].Arrotondamento = 0;
                    DatiRiepilogo[RiepilogoIvaKey]._isSplitPayment  = CurrentLine.isSplitPayment;
                    DatiRiepilogo[RiepilogoIvaKey]._isCashBasis =  CurrentLine.isCashBasis;
                    DatiRiepilogo[RiepilogoIvaKey]._RiepilogoIvaKey =  RiepilogoIvaKey;
                }

                DatiRiepilogo[RiepilogoIvaKey].RiferimentoNormativo = CurrentLine.rifNormativo;
                if (CurrentLine._isSpesaAccessorieRow){
                    DatiRiepilogo[RiepilogoIvaKey].SpeseAccessorie += CurrentLine.PrezzoTotale ;
                    DatiRiepilogo[RiepilogoIvaKey].Imponibile += CurrentLine.PrezzoTotale ;
                } else {
                    DatiRiepilogo[RiepilogoIvaKey].Imponibile += CurrentLine.PrezzoTotale;
                }
                DatiRiepilogo[RiepilogoIvaKey].Imposta += CurrentLine.TaxAmount;
            }
        };

        var _getEsigibilitaIVA = function (isSplitPayment, isCashBasis, naturaCode) {

            // SplitPayment=N + CashBasis=N allora tagXML= I
            //
            // SplitPayment=N + CashBasis=Y allora tagXML= D
            //
            // SplitPayment=Y + CashBasis=N allora TagXML= S
            //
            // SplitPayment=Y + CashBasis=Y allora TagXML= S come specificato dalla circolare 27/E dell’Ag.Entrate
            //
            // Se [IL] Natura=N6 allora TagXML= I

            var ComposedKey = (isSplitPayment?'S-Y':'S-N') + '_' + (isCashBasis?'C-Y':'C-N');

            var esigibilita = "I"
            //nlapiLogExecution('DEBUG', 'EsigibilitaIVA', 'ComposedKey=' + JSON.stringify(ComposedKey));
            switch (ComposedKey){
                case 'S-N_C-N':
                    esigibilita = "I";
                    break;

                case 'S-N_C-Y':
                    esigibilita = "D";
                    break;

                case 'S-Y_C-N':
                    esigibilita = "S";
                    break;

                case 'S-Y_C-Y':
                    esigibilita = "S";
                    break;
            }

            if (naturaCode == "N6" ||
                naturaCode == "N6.1" ||
                naturaCode == "N6.2" ||
                naturaCode == "N6.3" ||
                naturaCode == "N6.4" ||
                naturaCode == "N6.5" ||
                naturaCode == "N6.6" ||
                naturaCode == "N6.7" ||
                naturaCode == "N6.8" ||
                naturaCode == "N6.9") {
                esigibilita = "I"
            }

            return esigibilita;
        };

        var _getRiepilogoIvaKeyFromCurrentLine = function(AliquotaIVA, Natura, TaxId){

            var RiepilogoIvaKey = 'NO';

            if (AliquotaIVA == 0){
                RiepilogoIvaKey = Natura
            }
            if(TaxId){
                RiepilogoIvaKey = TaxId;
            }

            RiepilogoIvaKey = AliquotaIVA +'_'+ RiepilogoIvaKey

            return RiepilogoIvaKey;
        }

        // ++++++++ FUNZIONE PER CALCOLO DATI RIEPILOGO

        var round_number = function(num, dec) {
            return Math.round(num * Math.pow(10, dec)) / Math.pow(10, dec);
        }

        var _LoadConfigFileIfExistent = function(){

            var config = null;
            try {
                var configStr = TemplateProvider_v2.getTemplateFromName('IL_IE_config.json')
                config = JSON.parse(configStr);
            } catch (exc){

                //'AUDIT','core _LoadConfigFileIfExistent', 'cant load config: ' + exc.toString());
            }

            return config
        };

        return {
            getDocumentNumericValues: _getDocumentNumericValues,
            LoadConfigFileIfExistent: _LoadConfigFileIfExistent
        }
    }
);

define('IL_EInvoiceModel2022', ['IL_SequenceNumber', 'IL_EdocumentNumbersExtractor2022', 'module'],
    function (sequenceNumber, eDocumentNumbersExtractor, module) {

        var result = {};
        result.additionalData = {};
        var extTran;
        var uniqueTransactionLine = {};

        var isGruppoIva = false;

        var accountNumber = nlapiGetContext().getCompany();

        if (accountNumber == '5076993' || accountNumber.indexOf('5076993_') >= 0) {
            //isGruppoIva = true;
        }

        var _getTranObjFromRecord2022 = function (Config, tran, subRec, customerSelfInvoiceRec, schedScriptHandler) {
            extTran = tran;
            //TODO: aggiungere checkbox nel fw-config per determinare se la fattura PA è attiva o no
            //var ExcludeHandlingCostLines = false;

            //nlapiLogExecution('DEBUG', '_getTranObjFromRecord', 'START');
            //nlapiLogExecution('AUDIT', '_getTranObjFromRecord', 'Transcation\'s id: ' + tran.transaction.Internalid);
            var currentTransaction;
            if (tran.transaction.TipoDocumento == 'CustInvc') {
                currentTransaction = nlapiLoadRecord('invoice', tran.transaction.Internalid);
            } else if (tran.transaction.TipoDocumento == 'CustCred') {
                currentTransaction = nlapiLoadRecord('creditmemo', tran.transaction.Internalid);
            } else if(tran.transaction.TipoDocumento == 'VendBill') {
                currentTransaction = nlapiLoadRecord('vendorbill', tran.transaction.Internalid);
            } else if(tran.transaction.TipoDocumento == 'VendCred') {
                currentTransaction = nlapiLoadRecord('vendorcredit', tran.transaction.Internalid);
            }

            var isDebug = false;

            var OverrideRiferimentoNumeroLinea = false;
            var OverrideNumItem = false;
            var OverrideRiferimentoAmministrazione = false;
            var OverrideRiferimentoNumeroLinea_DDT = false;

            var IdFieldOverrideNumeroLinea = '';
            var IdFieldOverrideNumItem = '';
            var IdFieldOverrideRiferimentoAmministrazione = '';
            var IdFieldRiferimentoNumeroLinea_DDT = '';



            //Informazioni Rappresentanze Fiscali e Fattura Bivalente
            var isRappresentanzaFiscaleConFatturaBivalente = false;
            var VatRegisterId = currentTransaction.getFieldValue('custbody_clu_il_register');
            var sf = [];
            sf.push(new nlobjSearchFilter('internalid', null, 'is', VatRegisterId));
            var cols = [];
            cols.push(new nlobjSearchColumn('custrecord_clu_il_reg_rappr_fiscale'));
            cols.push(new nlobjSearchColumn('custrecord_clu_il_piva_rappr_fiscale'));
            cols.push(new nlobjSearchColumn('custrecord_clu_il_reg_fatture_bivalenti'));

            var registers = nlapiSearchRecord('customrecord_clu_il_vatregisters', null, sf, cols);

            if (registers) {
                if (registers.length > 0) {
                    var chkRappresentanzaFiscale = registers[0].getValue('custrecord_clu_il_reg_rappr_fiscale');
                    var chkFattureBivalenti = registers[0].getValue('custrecord_clu_il_reg_fatture_bivalenti');

                    if (chkRappresentanzaFiscale == 'T' && chkFattureBivalenti == 'T') {
                        isRappresentanzaFiscaleConFatturaBivalente = true;
                    }

                } else {
                    throw 'Registro non presente in fattura.';
                }
            }

            nlapiLogExecution('DEBUG', 'VatRegisterId', JSON.stringify(VatRegisterId));
            nlapiLogExecution('DEBUG', 'isRappresentanzaFiscaleConFatturaBivalente', JSON.stringify(isRappresentanzaFiscaleConFatturaBivalente));
            nlapiLogExecution('DEBUG', 'registers.length', JSON.stringify(registers.length));

            var LocalConfig;

            if (Config) {
                LocalConfig = Config;
                //nlapiLogExecution('DEBUG', 'LocalConfig', JSON.stringify(LocalConfig));
                if (LocalConfig) {

                    if (typeof LocalConfig.overridedFields != 'undefined') {
                        if (typeof LocalConfig.OverrideRiferimentoNumeroLinea_DDT != 'undefined') {
                            if (typeof LocalConfig.overridedFields.IdFieldRiferimentoNumeroLinea_DDT != 'undefined') {
                                if (LocalConfig.overridedFields.IdFieldRiferimentoNumeroLinea_DDT) {
                                    OverrideRiferimentoNumeroLinea_DDT = true;
                                    IdFieldRiferimentoNumeroLinea_DDT = LocalConfig.overridedFields.IdFieldRiferimentoNumeroLinea_DDT;
                                }
                            }
                        }

                        if (typeof LocalConfig.OverrideRiferimentoNumeroLinea != 'undefined') {
                            if (typeof LocalConfig.overridedFields.IdFieldOverrideNumeroLinea != 'undefined') {
                                if (LocalConfig.overridedFields.IdFieldOverrideNumeroLinea) {
                                    OverrideRiferimentoNumeroLinea = true;
                                    IdFieldOverrideNumeroLinea = LocalConfig.overridedFields.IdFieldOverrideNumeroLinea;
                                }
                            }
                        }

                        if (typeof LocalConfig.OverrideRiferimentoAmministrazione != 'undefined') {
                            if (typeof LocalConfig.overridedFields.IdFieldOverrideRiferimentoAmministrazione != 'undefined') {
                                if (LocalConfig.overridedFields.IdFieldOverrideRiferimentoAmministrazione) {
                                    OverrideRiferimentoAmministrazione = true;
                                    IdFieldOverrideRiferimentoAmministrazione = LocalConfig.overridedFields.IdFieldOverrideRiferimentoAmministrazione;
                                }
                            }
                        }

                        if (typeof LocalConfig.OverrideNumItem != 'undefined') {
                            if (typeof LocalConfig.overridedFields.IdFieldOverrideNumItem != 'undefined') {
                                if (LocalConfig.overridedFields.IdFieldOverrideNumItem) {
                                    OverrideNumItem = true;
                                    IdFieldOverrideNumItem = LocalConfig.overridedFields.IdFieldOverrideNumItem;
                                }
                            }
                        }
                    }



                }
            }

            try {
                var datiTransazione = eDocumentNumbersExtractor.getDocumentNumericValues(currentTransaction, tran.transaction.Internalid, isDebug, schedScriptHandler, isRappresentanzaFiscaleConFatturaBivalente);
            } catch (err) {
                nlapiLogExecution('ERROR', 'err 1', 'error: ' + JSON.stringify(err));
                if (typeof result.additionalData[extTran.transaction.Numero + '_' + extTran.transaction.Internalid] == 'undefined') {
                    result.additionalData[extTran.transaction.Numero + '_' + extTran.transaction.Internalid] = [];
                }
                result.additionalData[extTran.transaction.Numero + '_' + extTran.transaction.Internalid].push('Error calling getDocumentNumericValues() function: ' + err.toString());
                return result;
            }

            nlapiLogExecution('DEBUG', 'datiTransazione', JSON.stringify(datiTransazione));

            if (typeof tran.subsidiary == 'undefined') {
                tran.subsidiary = {};
            }


            try {

                var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');
                //#region subsidiary fields
                var subsidiaryId = tran.transaction.subsidiaryId;
                //nlapiLogExecution('DEBUG', '_getTranObjFromRecord', 'subsidiary fields');


                tran.subsidiary.IdPaeseS = subRec.getFieldValue('country');
                if (isOW) {
                    tran.subsidiary.vatRegNumberS = subRec.getFieldValue('federalidnumber');
                } else {
                    tran.subsidiary.vatRegNumberS = subRec.getFieldValue('employerid');
                }
                tran.subsidiary.TelefonoS = subRec.getFieldValue('custrecord_clu_il31');
                tran.subsidiary.EmailS = subRec.getFieldValue('email');




                tran.subsidiary.SDICode = customerSelfInvoiceRec.getFieldValue('custentity_clu_il_sdi_code');
                tran.subsidiary.PECDestinatario = customerSelfInvoiceRec.getFieldValue('custentity_clu_il_pec');

                tran.subsidiary.CodiceFiscale = customerSelfInvoiceRec.getFieldValue('custentity_clu_il1') || '';

                tran.subsidiary.IdCodice = customerSelfInvoiceRec.getFieldValue('vatregnumber');
                tran.subsidiary.Telefono = customerSelfInvoiceRec.getFieldValue('custrecord_clu_il31');
                tran.subsidiary.Email = customerSelfInvoiceRec.getFieldValue('email');
                tran.subsidiary.isPerson = customerSelfInvoiceRec.getFieldValue('isperson');

                tran.subsidiary.Denominazione = customerSelfInvoiceRec.getFieldValue('companyname');
                tran.subsidiary.Nome = customerSelfInvoiceRec.getFieldValue('firstname');
                tran.subsidiary.Cognome = customerSelfInvoiceRec.getFieldValue('lastname');
                tran.subsidiary.CodEORI = customerSelfInvoiceRec.getFieldValue('custentity_il_eori_code');
                if (schedScriptHandler) {
                    schedScriptHandler.checkIfICanContinueOrRescheduleScript();
                }

                tran.subsidiary.Indirizzo = customerSelfInvoiceRec.getFieldValue('billaddr1');
                tran.subsidiary.CAP = customerSelfInvoiceRec.getFieldValue('billzip');
                tran.subsidiary.Comune = customerSelfInvoiceRec.getFieldValue('billcity');
                tran.subsidiary.Provincia = customerSelfInvoiceRec.getFieldValue('billstate');
                tran.subsidiary.IdPaese = customerSelfInvoiceRec.getFieldValue('billcountry');


                tran.subsidiary.StableOrganization = customerSelfInvoiceRec.getFieldValue('custentity_clu_il_stable_organization') || 'T';
                tran.subsidiary.StableOrgAddress = customerSelfInvoiceRec.getFieldValue('custentity_clu_il_stable_org_address') || '';
                tran.subsidiary.StableOrgZIP = customerSelfInvoiceRec.getFieldValue('custentity_clu_il_stable_org_zip') || '';
                tran.subsidiary.StableOrgCity = customerSelfInvoiceRec.getFieldValue('custentity_clu_il_stable_org_city') || '';
                tran.subsidiary.StableOrgState = customerSelfInvoiceRec.getFieldValue('custentity_clu_il_stable_org_state') || '';
                tran.subsidiary.StableOrgCountry = customerSelfInvoiceRec.getFieldValue('custentity_clu_il_stable_org_country') || '';

                tran.subsidiary.FiscalRepresentative = customerSelfInvoiceRec.getFieldValue('custentityclu_il_fiscal_representative') || '';
                tran.subsidiary.FiscalRepresVATRegNumb = customerSelfInvoiceRec.getFieldValue('custentity_clu_il_fiscalrepres_vatregnum') || '';
                tran.subsidiary.FiscalRepresCompanyName = customerSelfInvoiceRec.getFieldValue('custentity_clu_il_fiscalrepr_companyname') || '';
                tran.subsidiary.FiscalRepresName = customerSelfInvoiceRec.getFieldValue('custentity_clu_il_fiscalrepr_name') || '';
                tran.subsidiary.FiscalRepresLastName = customerSelfInvoiceRec.getFieldValue('custentity_clu_il_fiscalrepr_last_name') || '';


                //nlapiLogExecution('DEBUG', 'deb subsidiary fields', JSON.stringify(tran.subsidiary));
                //#endregion

                //#region customer fields
                //nlapiLogExecution('DEBUG', '_getTranObjFromRecord', 'customer fields');
                var customerRec = nlapiLoadRecord('vendor', tran.customer.InternalId);
                tran.customer.VatRegNumber = customerRec.getFieldValue('vatregnumber') || '';

                tran.customer.IsPerson = customerRec.getFieldValue('isperson') || '';
                tran.customer.IdPaese =  customerRec.getFieldValue('billcountry') || tran.transaction.BillCountry || '';

                tran.customer.InternalId = customerRec.getId();
                tran.customer.CodiceFiscale = customerRec.getFieldValue('custentity_clu_il1') || '';

                tran.customer.Denominazione = customerRec.getFieldValue('companyname') || '';
                tran.customer.Nome = customerRec.getFieldValue('firstname') || '';
                tran.customer.Cognome = customerRec.getFieldValue('lastname') || '';

                tran.customer.CodEORI = customerRec.getFieldValue('custentity_il_eori_code') || '';


                var subsTaxRule = customerRec.getFieldValue('custentity_il_tax_rule');
                if (subsTaxRule) {
                    tran.customer.RegimeFiscale = nlapiLookupField('customrecord_clu_il33', subsTaxRule, 'custrecord_clu_il33_1');
                } else {
                    throw 'Field Tax Rule for the Vendor is not populated'
                }

                tran.customer.Indirizzo = customerRec.getFieldValue('billaddr1') || '';
                tran.customer.CAP = customerRec.getFieldValue('billzip') || '';
                tran.customer.Comune = customerRec.getFieldValue('billcity') || '';
                tran.customer.Provincia = customerRec.getFieldValue('billstate') || '';
                tran.customer.Nazione = customerRec.getFieldValue('billcountry') || '';

                tran.customer.StableOrganization = customerRec.getFieldValue('custentity_clu_il_stable_organization') || '';
                tran.customer.StableOrgAddress = customerRec.getFieldValue('custentity_clu_il_stable_org_address') || '';
                tran.customer.StableOrgZIP = customerRec.getFieldValue('custentity_clu_il_stable_org_zip') || '';
                tran.customer.StableOrgCity = customerRec.getFieldValue('custentity_clu_il_stable_org_city') || '';
                tran.customer.StableOrgState = customerRec.getFieldValue('custentity_clu_il_stable_org_state') || '';
                tran.customer.StableOrgCountry = customerRec.getFieldValue('custentity_clu_il_stable_org_country') || '';
                tran.customer.FiscalRepresentative = customerRec.getFieldValue('custentityclu_il_fiscal_representative') || '';
                tran.customer.FiscalRepresVATRegNumb = customerRec.getFieldValue('custentity_clu_il_fiscalrepres_vatregnum') || '';
                tran.customer.FiscalRepresCompanyName = customerRec.getFieldValue('custentity_clu_il_fiscalrepr_companyname') || '';
                tran.customer.FiscalRepresName = customerRec.getFieldValue('custentity_clu_il_fiscalrepr_name') || '';
                tran.customer.FiscalRepresLastName = customerRec.getFieldValue('custentity_clu_il_fiscalrepr_last_name') || '';
                //#endregion

                var formatoTrasmissione = "FPR12";
                if(tran.subsidiary.SDICode == ""){
                    if (typeof result.additionalData[tran.transaction.Numero + '_' + tran.transaction.Internalid] == 'undefined') {
                        result.additionalData[tran.transaction.Numero + '_' + tran.transaction.Internalid] = [];
                    }
                    result.additionalData[tran.transaction.Numero + '_' + tran.transaction.Internalid].push("The customer SelfInvoice doesn't have the SDI Code");
                }

                result.tranObj = {};
                var tranObj = result.tranObj;

                tranObj.FatturaElettronicaHeader = {};
                tranObj.FatturaElettronicaHeader.DatiTrasmissione = {};
                tranObj.FatturaElettronicaHeader.DatiTrasmissione.IdTrasmittente = {};
                tranObj.FatturaElettronicaHeader.DatiTrasmissione.IdTrasmittente.IdPaese = tran.subsidiary.IdPaeseS;
                tranObj.FatturaElettronicaHeader.DatiTrasmissione.IdTrasmittente.IdCodice = tran.subsidiary.vatRegNumberS ? tran.subsidiary.vatRegNumberS.replace(/^\D{0,2}/g, '') : '';
                //tranObj.FatturaElettronicaHeader.DatiTrasmissione.IdTrasmittente.IdCodice = tran.subsidiary.IdCodice;//tran.subsidiary.vatRegNumber ? tran.subsidiary.vatRegNumber.replace(/^\D{0,2}/g, '') : '';
                tranObj.FatturaElettronicaHeader.DatiTrasmissione.IdTrasmittente.required = ["IdPaese", "IdCodice"];
                tranObj.FatturaElettronicaHeader.DatiTrasmissione.ProgressivoInvio = sequenceNumber.getAndCreateSequenceNumber('customrecord_clu_il_seqnumb_einvprogress', 'customsearch_clu_il_greatseqnumb_einvpro', 10);
                tranObj.FatturaElettronicaHeader.DatiTrasmissione.FormatoTrasmissione = formatoTrasmissione;
                tranObj.FatturaElettronicaHeader.DatiTrasmissione.CodiceDestinatario = tran.subsidiary.SDICode;
                tranObj.FatturaElettronicaHeader.DatiTrasmissione.required = ["ProgressivoInvio", "FormatoTrasmissione", "CodiceDestinatario"];

                if(tran.subsidiary.TelefonoS || tran.subsidiary.EmailS){
                    tranObj.FatturaElettronicaHeader.DatiTrasmissione.ContattiTrasmittente = {};
                    if(tran.subsidiary.TelefonoS){
                        tranObj.FatturaElettronicaHeader.DatiTrasmissione.ContattiTrasmittente.Telefono = tran.subsidiary.TelefonoS;
                    }
                    if(tran.subsidiary.EmailS){
                        tranObj.FatturaElettronicaHeader.DatiTrasmissione.ContattiTrasmittente.Email = tran.subsidiary.EmailS;
                    }
                }

                if (tran.subsidiary.PECDestinatario) {
                    tranObj.FatturaElettronicaHeader.DatiTrasmissione.PECDestinatario = tran.subsidiary.PECDestinatario;
                }
                nlapiLogExecution('DEBUG', '_getTranObjFromRecord', 'Dati Trasmissione');

                tranObj.FatturaElettronicaHeader.CedentePrestatore = {};
                tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici = {};
                tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.IdFiscaleIVA = {};

                tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.IdFiscaleIVA.required = ["IdPaese", "IdCodice"];

                tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.IdFiscaleIVA.IdPaese = tran.customer.IdPaese;
                tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.IdFiscaleIVA.IdCodice = tran.customer.VatRegNumber ? tran.customer.VatRegNumber.replace(/^\D{0,2}/g, '') : '';

                tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.IdFiscaleIVA.required = ["IdPaese", "IdCodice"];
                tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.IdFiscaleIVA.enhancedDiagnosticMessage = ["IdPaese (cedente prestatore)", "IdCodice (cedente prestatore)"];

                tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.CodiceFiscale = tran.customer.CodiceFiscale;

                var vendor_isPerson = (tran.customer.IsPerson == "T");

                tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.Anagrafica = {};

                if (!vendor_isPerson) {
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.Anagrafica.Denominazione = tran.customer.Denominazione.substr(0, 80);
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.Anagrafica.required = ["Denominazione"];
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.Anagrafica.enhancedDiagnosticMessage = ["Denominazione (cedente prestatore)"];
                } else {
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.Anagrafica.Nome = tran.customer.Nome;
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.Anagrafica.Cognome = tran.customer.Cognome;
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.Anagrafica.required = ["Nome", "Cognome"];
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.Anagrafica.enhancedDiagnosticMessage = ["Nome (cedente prestatore)", "Cognome (cedente prestatore)"];
                }

                tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.Anagrafica.CodEORI = tran.customer.CodEORI;

                if (!tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.Anagrafica.CodEORI) {
                    delete tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.Anagrafica.CodEORI;
                }

                tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.RegimeFiscale = tran.customer.RegimeFiscale;

                tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.required = ["RegimeFiscale"];
                tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.enhancedDiagnosticMessage = ["RegimeFiscale (cedente prestatore)"];

                if (tran.customer.IdPaese == "IT"){
                    //tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.required.push("CodiceFiscale");
                    //tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.enhancedDiagnosticMessage.push("CodiceFiscale (cedente prestatore)");
                }

                tranObj.FatturaElettronicaHeader.CedentePrestatore.Sede = {};
                tranObj.FatturaElettronicaHeader.CedentePrestatore.Sede.Indirizzo = tran.customer.Indirizzo;
                nlapiLogExecution('DEBUG', 'einv2022', 'tran.customer.Indirizzo: ' + tran.customer.Indirizzo);
                var normalizeZipCode = tran.customer.IdPaese == 'IT' ? tran.customer.CAP : '00000';
                tranObj.FatturaElettronicaHeader.CedentePrestatore.Sede.CAP = normalizeZipCode;
                tranObj.FatturaElettronicaHeader.CedentePrestatore.Sede.Comune = tran.customer.Comune;
                if (tran.customer.IdPaese == 'IT') {
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.Sede.Provincia = tran.customer.Provincia == 'Cuneo' ? 'CN' : tran.customer.Provincia;
                }
                tranObj.FatturaElettronicaHeader.CedentePrestatore.Sede.Nazione = tran.customer.IdPaese;
                tranObj.FatturaElettronicaHeader.CedentePrestatore.Sede.required = ["Indirizzo", "CAP", "Comune", "Nazione"];
                if (tran.customer.IdPaese == "IT") tranObj.FatturaElettronicaHeader.CedentePrestatore.Sede.required.push("Provincia");



                var isSubsStableOrganization = (tran.customer.StableOrganization == "T");
                var isSubsFiscalRepresentative = (tran.customer.FiscalRepresentative == "T");

                if (isSubsStableOrganization) {
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.StabileOrganizzazione = {};
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.StabileOrganizzazione.Indirizzo = tran.customer.StableOrgAddress;
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.StabileOrganizzazione.CAP = tran.customer.StableOrgZIP;
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.StabileOrganizzazione.Comune = tran.customer.StableOrgCity;
                    if (tran.customer.StableOrgCountry == 'IT') {
                        tranObj.FatturaElettronicaHeader.CedentePrestatore.StabileOrganizzazione.Provincia = tran.customer.StableOrgState == 'Cuneo' ? 'CN' : tran.customer.StableOrgState;
                    }
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.StabileOrganizzazione.Nazione = tran.customer.StableOrgCountry;
                    if (tran.customer.StableOrgCountry == "IT") tranObj.FatturaElettronicaHeader.CedentePrestatore.Sede.required.push("Provincia");
                    tranObj.FatturaElettronicaHeader.CedentePrestatore.StabileOrganizzazione.required = ["Indirizzo", "CAP", "Comune", "Nazione"];
                }

                //nlapiLogExecution('DEBUG', '_getTranObjFromRecord', 'Cedente Prestatore');
                if (isSubsFiscalRepresentative) {

                    var FiscalRepresVATRegNumb = tran.customer.FiscalRepresVATRegNumb;

                    tranObj.FatturaElettronicaHeader.RappresentanteFiscale = {};
                    tranObj.FatturaElettronicaHeader.RappresentanteFiscale.DatiAnagrafici = {};
                    tranObj.FatturaElettronicaHeader.RappresentanteFiscale.DatiAnagrafici.IdFiscaleIVA = {};
                    tranObj.FatturaElettronicaHeader.RappresentanteFiscale.DatiAnagrafici.IdFiscaleIVA.IdPaese = FiscalRepresVATRegNumb? FiscalRepresVATRegNumb.substr(0,2): '';
                    tranObj.FatturaElettronicaHeader.RappresentanteFiscale.DatiAnagrafici.IdFiscaleIVA.IdCodice = FiscalRepresVATRegNumb? FiscalRepresVATRegNumb.replace(/^\D{0,2}/g, ''): '';
                    tranObj.FatturaElettronicaHeader.RappresentanteFiscale.DatiAnagrafici.IdFiscaleIVA.required = ["IdPaese", "IdCodice"];
                    tranObj.FatturaElettronicaHeader.RappresentanteFiscale.DatiAnagrafici.IdFiscaleIVA.enhancedDiagnosticMessage = ["IdPaese (rappresentante fiscale)", "IdCodice (rappresentante fiscale)"];

                    tranObj.FatturaElettronicaHeader.RappresentanteFiscale.DatiAnagrafici.Anagrafica = {};

                    if (!tran.customer.FiscalRepresName) {
                        tranObj.FatturaElettronicaHeader.RappresentanteFiscale.DatiAnagrafici.Anagrafica.Denominazione = tran.customer.FiscalRepresCompanyName.substr(0, 80);
                        tranObj.FatturaElettronicaHeader.RappresentanteFiscale.DatiAnagrafici.Anagrafica.required = ["Denominazione"];
                        tranObj.FatturaElettronicaHeader.RappresentanteFiscale.DatiAnagrafici.Anagrafica.enhancedDiagnosticMessage = ["Denominazione (rappresentante fiscale)"];
                    } else {
                        tranObj.FatturaElettronicaHeader.RappresentanteFiscale.DatiAnagrafici.Anagrafica.Nome = tran.customer.FiscalRepresName;
                        tranObj.FatturaElettronicaHeader.RappresentanteFiscale.DatiAnagrafici.Anagrafica.Cognome = tran.customer.FiscalRepresLastName;
                        tranObj.FatturaElettronicaHeader.RappresentanteFiscale.DatiAnagrafici.Anagrafica.required = ["Nome", "Cognome"];
                        tranObj.FatturaElettronicaHeader.RappresentanteFiscale.DatiAnagrafici.Anagrafica.enhancedDiagnosticMessage = ["Nome (rappresentante fiscale)", "Cognome (rappresentante fiscale)"];
                    }
                }

                if (schedScriptHandler) {
                    schedScriptHandler.checkIfICanContinueOrRescheduleScript();
                }

                var VatRegNumber = tran.subsidiary.IdCodice;
                VatRegNumber = VatRegNumber ? VatRegNumber.replace(/^\D{0,2}/g, '') : '';

                tranObj.FatturaElettronicaHeader.CessionarioCommittente = {};
                tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici = {};
                tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.required = [];
                var skipIdPaeseIdCodice = false;
                if(tran.subsidiary.IdPaese == "IT") {
                    if (VatRegNumber.indexOf('8') == 0 || VatRegNumber.indexOf('9') == 0) {
                        skipIdPaeseIdCodice = true;
                    }
                }
                if (skipIdPaeseIdCodice == false) {
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.IdFiscaleIVA = {};
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.IdFiscaleIVA.IdPaese = tran.subsidiary.IdPaese;
                    //nlapiLogExecution('AUDIT', 'shipItems', 'VatRegNumber tran.customer.InternalId: ' + tran.customer.InternalId);
                    //nlapiLogExecution('AUDIT', 'CessionarioCommittente Customer_isPerson', JSON.stringify(Customer_isPerson));
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.IdFiscaleIVA.IdCodice = VatRegNumber;
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.CodiceFiscale = tran.subsidiary.CodiceFiscale;
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.IdFiscaleIVA.required = [];
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.required = [];

                    if (tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.IdFiscaleIVA.IdCodice == "" && tran.subsidiary.IdPaese == "IT") {
                        delete tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.IdFiscaleIVA;
                        tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.required.push("CodiceFiscale");
                    } else {
                        tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.IdFiscaleIVA.required.push("IdCodice");
                    }
                }
                tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.CodiceFiscale = tran.subsidiary.CodiceFiscale;

                tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.Anagrafica = {};
                if (!tran.subsidiary.Nome) {
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.Anagrafica.Denominazione = tran.subsidiary.Denominazione.substr(0, 80);
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.Anagrafica.required = ["Denominazione"];
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.Anagrafica.enhancedDiagnosticMessage = ["Denominazione (cessionario committente)"];
                } else {
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.Anagrafica.Nome = tran.subsidiary.Nome;
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.Anagrafica.Cognome = tran.subsidiary.Cognome;
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.Anagrafica.required = ["Nome", "Cognome"];
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.Anagrafica.enhancedDiagnosticMessage = ["Nome (cessionario committente)", "Cognome (cessionario committente)"];
                }
                tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.Anagrafica.CodEORI = tran.subsidiary.CodEORI;
                if (!tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.Anagrafica.CodEORI) {
                    delete tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.Anagrafica.CodEORI;
                }

                tranObj.FatturaElettronicaHeader.CessionarioCommittente.Sede = {};
                tranObj.FatturaElettronicaHeader.CessionarioCommittente.Sede.Indirizzo = tran.subsidiary.Indirizzo;
                nlapiLogExecution('DEBUG', 'einv2022', 'tran.subsidiary.Indirizzo: ' + tran.subsidiary.Indirizzo);
                var normalizeZipCode = tran.subsidiary.IdPaese == 'IT' ? tran.subsidiary.CAP : '00000';
                tranObj.FatturaElettronicaHeader.CessionarioCommittente.Sede.CAP = normalizeZipCode;
                tranObj.FatturaElettronicaHeader.CessionarioCommittente.Sede.Comune = tran.subsidiary.Comune;
                if (tran.subsidiary.IdPaese == 'IT') {
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.Sede.Provincia = tran.subsidiary.Provincia == 'Cuneo' ? 'CN' : tran.subsidiary.Provincia;
                }
                tranObj.FatturaElettronicaHeader.CessionarioCommittente.Sede.Nazione = tran.subsidiary.IdPaese;
                tranObj.FatturaElettronicaHeader.CessionarioCommittente.Sede.required = ['Indirizzo', 'CAP', 'Comune', 'Nazione'];
                if (tran.subsidiary.IdPaese == 'IT') tranObj.FatturaElettronicaHeader.CessionarioCommittente.Sede.required.push('Provincia');

                //TODO PRDIL-1447 (StabileOrganizzazione)

                tran.subsidiary.StableOrganization = customerSelfInvoiceRec.getFieldValue('custentity_clu_il_stable_organization') || 'T';
                tran.subsidiary.StableOrgAddress = customerSelfInvoiceRec.getFieldValue('custentity_clu_il_stable_org_address') || '';
                tran.subsidiary.StableOrgZIP = customerSelfInvoiceRec.getFieldValue('custentity_clu_il_stable_org_zip') || '';
                tran.subsidiary.StableOrgCity = customerSelfInvoiceRec.getFieldValue('custentity_clu_il_stable_org_city') || '';
                tran.subsidiary.StableOrgState = customerSelfInvoiceRec.getFieldValue('custentity_clu_il_stable_org_state') || '';
                tran.subsidiary.StableOrgCountry = customerSelfInvoiceRec.getFieldValue('custentity_clu_il_stable_org_country') || '';

                if (tran.subsidiary.StableOrganization == "T") {
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.StabileOrganizzazione = {};
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.StabileOrganizzazione.Indirizzo = tran.subsidiary.StableOrgAddress;
                    var normalizeZipCodeStableOrg = tran.subsidiary.StableOrgCountry == 'IT' ? tran.subsidiary.StableOrgZIP : '00000';
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.StabileOrganizzazione.CAP = normalizeZipCodeStableOrg;
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.StabileOrganizzazione.Comune = tran.subsidiary.StableOrgCity;
                    if (tran.subsidiary.Nazione == 'IT') {
                        tranObj.FatturaElettronicaHeader.CessionarioCommittente.StabileOrganizzazione.Provincia = tran.subsidiary.StableOrgState == 'Cuneo' ? 'CN' : tran.customer.StableOrgState;
                    }
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.StabileOrganizzazione.Nazione = tran.subsidiary.StableOrgCountry;
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.StabileOrganizzazione.required = ['Indirizzo', 'CAP', 'Comune', 'Nazione'];
                    if (tran.subsidiary.StableOrgCountry == 'IT') tranObj.FatturaElettronicaHeader.CessionarioCommittente.StabileOrganizzazione.required.push('Provincia')
                }
                /******************************************/
                //TODO PRDIL-1447 (RappresentanteFiscale)
                if (tran.subsidiary.FiscalRepresentative == "T" && tran.subsidiary.FiscalRepresVATRegNumb != '') {
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.RappresentanteFiscale = {};
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.RappresentanteFiscale.IdFiscaleIVA = {};
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.RappresentanteFiscale.IdFiscaleIVA.IdPaese = tran.subsidiary.IdPaese;

                    var FiscalRepresVATRegNumb = tran.subsidiary.FiscalRepresVATRegNumb;
                    FiscalRepresVATRegNumb = FiscalRepresVATRegNumb ? FiscalRepresVATRegNumb.replace(/^\D{0,2}/g, '') : '';

                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.RappresentanteFiscale.IdFiscaleIVA.IdCodice = FiscalRepresVATRegNumb;
                    if (tran.subsidiary.isPerson === 'F') tranObj.FatturaElettronicaHeader.CessionarioCommittente.RappresentanteFiscale.IdFiscaleIVA.required = ['IdPaese', 'IdCodice'];
                    if (tran.customer.FiscalRepresCompanyName) {
                        tranObj.FatturaElettronicaHeader.CessionarioCommittente.RappresentanteFiscale.Denominazione = tran.subsidiary.FiscalRepresCompanyName.substr(0, 80);
                        tranObj.FatturaElettronicaHeader.CessionarioCommittente.RappresentanteFiscale.required = ['Denominazione'];
                    } else {
                        tranObj.FatturaElettronicaHeader.CessionarioCommittente.RappresentanteFiscale.Nome = tran.subsidiary.FiscalRepresName;
                        tranObj.FatturaElettronicaHeader.CessionarioCommittente.RappresentanteFiscale.Cognome = tran.subsidiary.FiscalRepresLastName;
                        tranObj.FatturaElettronicaHeader.CessionarioCommittente.RappresentanteFiscale.required = ['Nome', 'Cognome'];
                    }
                }

                /******************************************/
                //IAL3STD-561 FT a privato estero
                if(tranObj.FatturaElettronicaHeader.CessionarioCommittente.Sede.Nazione != 'IT'){
                    var fiscalCode = tran.subsidiary.CodiceFiscale;
                    var paddedCodiceFiscale = '';
                    if (fiscalCode) {
                        paddedCodiceFiscale = _padRightString(fiscalCode, 11, '0');
                    }
                    if (tran.subsidiary.isPerson === 'T') {
                        tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.IdFiscaleIVA = {};
                        tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.IdFiscaleIVA.IdPaese = tran.subsidiary.IdPaese;
                        tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.IdFiscaleIVA.IdCodice = VatRegNumber ? VatRegNumber : (fiscalCode ? paddedCodiceFiscale : '99999999999');
                        //tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.CodiceFiscale = VatRegNumber ? VatRegNumber : (fiscalCode ? paddedCodiceFiscale : '99999999999');
                    } else {
                        tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.IdFiscaleIVA = {};
                        tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.IdFiscaleIVA.IdPaese = tran.subsidiary.IdPaese;
                        tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici.IdFiscaleIVA.IdCodice = VatRegNumber ? VatRegNumber : (fiscalCode ? paddedCodiceFiscale : '99999999999');
                    }
                    var keysOrder = [
                        'IdFiscaleIVA',
                        'CodiceFiscale'
                    ];
                    var nodoToOrder = tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici;
                    var newOrderNode = orderNodes({
                        nodoToOrder: nodoToOrder,
                        keysOrder: keysOrder
                    });
                    tranObj.FatturaElettronicaHeader.CessionarioCommittente.DatiAnagrafici = newOrderNode;
                }
                /******************************************/
                if (schedScriptHandler) {
                    schedScriptHandler.checkIfICanContinueOrRescheduleScript();
                }
                //TODO PRDIL-1447 (TerzoIntermediarioOSoggettoEmittente)
                var isThirdIntermediate = false;
                var idArrThirdIntermediate;
                if (subsidiaryId) {
                    var thirdIntermediateSrch = nlapiLoadSearch(null, 'customsearch_clu_il_getthirdintermediate');
                    thirdIntermediateSrch.addFilter(new nlobjSearchFilter('subsidiary', '', 'anyof', subsidiaryId));
                    var oResultSet = thirdIntermediateSrch.runSearch();
                    var oaTmpThirdIntermediateResults = oResultSet.getResults(0, 10);
                    if (oaTmpThirdIntermediateResults) {
                        if (oaTmpThirdIntermediateResults.length > 0) {
                            idArrThirdIntermediate = 0;
                            isThirdIntermediate = true;
                        }
                    }
                }
                if (isThirdIntermediate) {
                    tranObj.FatturaElettronicaHeader.TerzoIntermediarioOSoggettoEmittente = {};
                    tranObj.FatturaElettronicaHeader.TerzoIntermediarioOSoggettoEmittente.DatiAnagrafici = {};
                    tranObj.FatturaElettronicaHeader.TerzoIntermediarioOSoggettoEmittente.DatiAnagrafici.IdFiscaleIVA = {};

                    var thirdIntCountrySavedSearch = nlapiCreateSearch('customrecord_clu_fw10', [new nlobjSearchFilter('custrecord_clu_fw10_1', null, 'is', oaTmpThirdIntermediateResults[idArrThirdIntermediate].getValue('custentity_clu_il_thirdint_country'))], [new nlobjSearchColumn('custrecord_clu_fw10_1'), new nlobjSearchColumn('custrecord_clu_fw10_5')]);
                    var thirdIntCountryResultset = thirdIntCountrySavedSearch.runSearch();
                    var thirdIntCountryRes = thirdIntCountryResultset.getResults(0, 1);


                    tranObj.FatturaElettronicaHeader.TerzoIntermediarioOSoggettoEmittente.DatiAnagrafici.IdFiscaleIVA.IdPaese = thirdIntCountryRes[0].getValue('custrecord_clu_fw10_5');

                    var TerzoIntermediarioVatRegNumber = oaTmpThirdIntermediateResults[idArrThirdIntermediate].getValue('custentity_clu_il_thirdint_vatregnumber');
                    TerzoIntermediarioVatRegNumber = TerzoIntermediarioVatRegNumber ? TerzoIntermediarioVatRegNumber.replace(/^\D{0,2}/g, '') : '';

                    tranObj.FatturaElettronicaHeader.TerzoIntermediarioOSoggettoEmittente.DatiAnagrafici.IdFiscaleIVA.IdCodice = TerzoIntermediarioVatRegNumber;
                    tranObj.FatturaElettronicaHeader.TerzoIntermediarioOSoggettoEmittente.DatiAnagrafici.IdFiscaleIVA.required = ["IdPaese", "IdCodice"];
                    tranObj.FatturaElettronicaHeader.TerzoIntermediarioOSoggettoEmittente.DatiAnagrafici.CodiceFiscale = oaTmpThirdIntermediateResults[idArrThirdIntermediate].getValue('custentity_clu_il_thirdint_fiscalcode') || '';

                    tranObj.FatturaElettronicaHeader.TerzoIntermediarioOSoggettoEmittente.DatiAnagrafici.Anagrafica = {};
                    var idThirdInterm = oaTmpThirdIntermediateResults[idArrThirdIntermediate].getId();
                    if (schedScriptHandler) {
                        schedScriptHandler.checkIfICanContinueOrRescheduleScript();
                    }
                    var isPerson = nlapiLookupField('vendor', idThirdInterm, 'isperson') == 'T'; //TODO!! Verificare perché si usa id del record dell'other name che rappresenta il third intermediate per cercare il vendor!
                    if (isPerson) {
                        tranObj.FatturaElettronicaHeader.TerzoIntermediarioOSoggettoEmittente.DatiAnagrafici.Anagrafica.Nome = oaTmpThirdIntermediateResults[idArrThirdIntermediate].getValue('custentity_clu_il_thirdint_name');
                        tranObj.FatturaElettronicaHeader.TerzoIntermediarioOSoggettoEmittente.DatiAnagrafici.Anagrafica.Cognome = oaTmpThirdIntermediateResults[idArrThirdIntermediate].getValue('custentity_clu_il_thirdint_lastname');
                        tranObj.FatturaElettronicaHeader.TerzoIntermediarioOSoggettoEmittente.DatiAnagrafici.Anagrafica.required = ["Nome", "Cognome"];
                        tranObj.FatturaElettronicaHeader.TerzoIntermediarioOSoggettoEmittente.DatiAnagrafici.Anagrafica.enhancedDiagnosticMessage = ["Nome (terzo intermediario o soggetto emittente)", "Cognome (terzo intermediario o soggetto emittente)"];
                    } else {
                        tranObj.FatturaElettronicaHeader.TerzoIntermediarioOSoggettoEmittente.DatiAnagrafici.Anagrafica.Denominazione = oaTmpThirdIntermediateResults[idArrThirdIntermediate].getValue('custentity_clu_il_thirdint_companyname').substr(0, 80);
                        tranObj.FatturaElettronicaHeader.TerzoIntermediarioOSoggettoEmittente.DatiAnagrafici.Anagrafica.required = ["Denominazione"];
                        tranObj.FatturaElettronicaHeader.TerzoIntermediarioOSoggettoEmittente.DatiAnagrafici.Anagrafica.enhancedDiagnosticMessage = ["Denominazione (terzo intermediario o soggetto emittente)"];
                    }
                    tranObj.FatturaElettronicaHeader.TerzoIntermediarioOSoggettoEmittente.DatiAnagrafici.Anagrafica.CodEORI = oaTmpThirdIntermediateResults[idArrThirdIntermediate].getValue('custentity_clu_il_thirdint_eoricode');
                    if (!tranObj.FatturaElettronicaHeader.TerzoIntermediarioOSoggettoEmittente.DatiAnagrafici.Anagrafica.CodEORI) {
                        delete tranObj.FatturaElettronicaHeader.TerzoIntermediarioOSoggettoEmittente.DatiAnagrafici.Anagrafica.CodEORI;
                    }
                    if(tranObj.FatturaElettronicaHeader.TerzoIntermediarioOSoggettoEmittente.DatiAnagrafici.IdFiscaleIVA.IdPaese == 'IT') {
                        tranObj.FatturaElettronicaHeader.TerzoIntermediarioOSoggettoEmittente.DatiAnagrafici.required = ["CodiceFiscale"];
                        tranObj.FatturaElettronicaHeader.TerzoIntermediarioOSoggettoEmittente.DatiAnagrafici.enhancedDiagnosticMessage = ["CodiceFiscale (terzo intermediario o soggetto emittente)"];
                    }
                }

                tranObj.FatturaElettronicaHeader.SoggettoEmittente = "CC";

                if (isThirdIntermediate) {
                    tranObj.FatturaElettronicaHeader.SoggettoEmittente = "TZ";
                }

                //nlapiLogExecution('DEBUG', 'FatturaElettronicaHeader', JSON.stringify(tranObj.FatturaElettronicaHeader));
                tranObj.FatturaElettronicaBody = {};
                tranObj.FatturaElettronicaBody.DatiGenerali = {};
                tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento = {};


                var tipoDocumento = nlapiLookupField(
                    tran.transaction.TipoDocumento == "VendBill"?'vendorbill':'vendorcredit',
                    tran.transaction.Internalid,
                    'custbody_il_td_integrazione_autofattur', true);

                tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.TipoDocumento = tipoDocumento.substr(0,tipoDocumento.indexOf(' '));


                if (schedScriptHandler) {
                    schedScriptHandler.checkIfICanContinueOrRescheduleScript();
                }
                //tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.Divisa = nlapiLookupField('currency', tran.transaction.Divisa, 'symbol');
                tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.Divisa = datiTransazione.Documento.DatiGeneraliDocumento.Divisa;
                tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.Data = _formatDate(tran.transaction.Data);
                tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.Numero = tran.transaction.Numero;

                tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.ImportoTotaleDocumento = _formatNumber(datiTransazione.Documento.DatiGeneraliDocumento.ImportoTotaleDocumento, null, 'DatiGeneraliDocumento.ImportoTotaleDocumento');

                if(tran.transaction.TipoDocumento == 'VendCred'){
                    //FIX perché formatNumber toglie il negativo dal numero
                    tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.ImportoTotaleDocumento = '-'+tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.ImportoTotaleDocumento;
                }

                tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.Causale = tipoDocumento.substr(5,tipoDocumento.length-1);

                var transactionData = nlapiLookupField(
                    tran.transaction.TipoDocumento == "VendBill"?'vendorbill':'vendorcredit',
                    tran.transaction.Internalid,
                    [
                        'custbody_clu_il8',
                        'custbody_clu_il7'
                    ]
                );

                if (transactionData.custbody_clu_il8 && transactionData.custbody_clu_il7) {
                    tranObj.FatturaElettronicaBody.DatiGenerali.DatiFattureCollegate = {};
                    tranObj.FatturaElettronicaBody.DatiGenerali.DatiFattureCollegate.IdDocumento = transactionData.custbody_clu_il8;
                    tranObj.FatturaElettronicaBody.DatiGenerali.DatiFattureCollegate.Data = _formatDate(transactionData.custbody_clu_il7);
                }


                tranObj.FatturaElettronicaBody.DatiBeniServizi = {};
                tranObj.FatturaElettronicaBody.DatiBeniServizi.DettaglioLinee = [];


                //nlapiLogExecution('DEBUG', 'DettaglioLinee', JSON.stringify(datiTransazione.Documento.DettaglioLinee));
                tranObj.FatturaElettronicaBody.DatiBeniServizi.DettaglioLinee = datiTransazione.Documento.DettaglioLinee;

                /*EINVOICE 2022 - YASS*/
                var currency = tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.Divisa;
                //if 2022
                var exchRate = nlapiLookupField(tran.transaction.TipoDocumento == 'VendBill' ? 'vendorbill' : 'vendorcredit', tran.transaction.Internalid, 'exchangerate');
                for(var i=0; i<tranObj.FatturaElettronicaBody.DatiBeniServizi.DettaglioLinee.length; i++){
                    exchRate = parseFloat(exchRate);
                    if(exchRate == 1){
                        exchRate = exchRate.toFixed(8);
                    }
                    var altriDatiGestione = {};
                    altriDatiGestione.TipoDato = 'TC';
                    altriDatiGestione.RiferimentoTesto = 'Tasso di cambio applicato a imponibile, imposta e riepilogo';
                    altriDatiGestione.RiferimentoNumero = exchRate;
                    altriDatiGestione.RiferimentoData = tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.Data;

                    if(tranObj.FatturaElettronicaBody.DatiBeniServizi.DettaglioLinee[i].AltriDatiGestionali) {
                        if (!Array.isArray(tranObj.FatturaElettronicaBody.DatiBeniServizi.DettaglioLinee[i].AltriDatiGestionali)) {
                            tranObj.FatturaElettronicaBody.DatiBeniServizi.DettaglioLinee[i].AltriDatiGestionali = [tranObj.FatturaElettronicaBody.DatiBeniServizi.DettaglioLinee[i].AltriDatiGestionali];
                        }
                    }else{
                        tranObj.FatturaElettronicaBody.DatiBeniServizi.DettaglioLinee[i].AltriDatiGestionali = [];
                    }
                    tranObj.FatturaElettronicaBody.DatiBeniServizi.DettaglioLinee[i].AltriDatiGestionali.push(altriDatiGestione);
                }
                //end if 2022

                //nlapiLogExecution('DEBUG', 'DatiRiepilogo', JSON.stringify(datiTransazione.Documento.DatiRiepilogo));
                tranObj.FatturaElettronicaBody.DatiBeniServizi.DatiRiepilogo = datiTransazione.Documento.DatiRiepilogo;


                //START GESTIONE ALLEGATI

                /*
                <Allegati>
                    <NomeAttachment></NomeAttachment>
                    <FormatoAttachment></FormatoAttachment>
                    <DescrizioneAttachment></DescrizioneAttachment>
                    <Attachment></Attachment>
                </Allegati>*/

                var numberOfAttachments = currentTransaction.getLineItemCount('recmachcustrecord_il_transaction_attach');

                if (numberOfAttachments > 0) {
                    var attachments = [];
                    for (var i = 1; i <= numberOfAttachments; i++) {
                        var attachmentId = currentTransaction.getLineItemValue('recmachcustrecord_il_transaction_attach', 'custrecord_il_einvoice_attachment', i);
                        var attachmentFile = nlapiLoadFile(attachmentId);
                        var attachment = {};
                        attachment.NomeAttachment = attachmentFile.getName();

                        var extension = 'PDF';
                        if (attachment.NomeAttachment.indexOf('.') > -1) {
                            extension = attachment.NomeAttachment.substring(attachment.NomeAttachment.lastIndexOf(".") + 1);
                        }

                        attachment.FormatoAttachment = extension.toUpperCase();
                        attachment.DescrizioneAttachment = attachment.NomeAttachment;
                        attachment.Attachment = attachmentFile.getValue();

                        attachments.push(attachment);
                    }

                    tranObj.FatturaElettronicaBody.Allegati = attachments;
                }



                var validationObj = _validateObj(tranObj);

                if (!validationObj.valid) {
                    if (typeof result.additionalData[tran.transaction.Numero + '_' + tran.transaction.Internalid] == 'undefined') {
                        result.additionalData[tran.transaction.Numero + '_' + tran.transaction.Internalid] = [];
                    }
                    result.additionalData[tran.transaction.Numero + '_' + tran.transaction.Internalid].push("Campi obbligatori mancanti: " + validationObj.missingFields.join(", "));
                }
            } catch (err) {
                nlapiLogExecution('ERROR', 'err 2', 'error: ' + JSON.stringify(err));
                if (typeof result.additionalData[extTran.transaction.Numero + '_' + extTran.transaction.Internalid] == 'undefined') {
                    result.additionalData[extTran.transaction.Numero + '_' + extTran.transaction.Internalid] = [];
                }
                result.additionalData[extTran.transaction.Numero + '_' + extTran.transaction.Internalid].push('ERROR: ' + err.toString());
            }

            return result;
        };

        var _getEsigibilita = function (splitPayment, cashBasis, natura) {
            var esigibilita;

            if (splitPayment == "T") {
                esigibilita = "S"
            } else if (cashBasis == "T") {
                esigibilita = "D"
            } else {
                esigibilita = "I"
            }

            if (natura == "N6") {
                esigibilita = "I"
            }

            return esigibilita;
        };

        var _getModalitaPagamento = function (metodoPagamento, duedate) {

            if (metodoPagamento) {
                var paymentMethodRecord = nlapiLoadRecord('customrecord_clu_il53', metodoPagamento);
                var paymentMethodCode = paymentMethodRecord.getFieldText('custrecord_clu_il_etranpmntmethodcode');
                //nlapiLogExecution('DEBUG', 'deb Yass', 'paymentMethodCode: ' + paymentMethodCode);
                if (paymentMethodCode) {
                    return paymentMethodCode;
                } else {
                    if (typeof result.additionalData[extTran.transaction.Numero + '_' + extTran.transaction.Internalid] == 'undefined') {
                        result.additionalData[extTran.transaction.Numero + '_' + extTran.transaction.Internalid] = [];
                    }
                    result.additionalData[extTran.transaction.Numero + '_' + extTran.transaction.Internalid].push('No E-Transaction Payment Method Code found. Please choose a code in the payment method');
                    //nlapiLogExecution('DEBUG', 'deb Yass', 'metodoPagamento: ' + metodoPagamento);
                    return '';
                }

            } else {
                if (typeof result.additionalData[extTran.transaction.Numero + '_' + extTran.transaction.Internalid] == 'undefined') {
                    result.additionalData[extTran.transaction.Numero + '_' + extTran.transaction.Internalid] = [];
                }
                result.additionalData[extTran.transaction.Numero + '_' + extTran.transaction.Internalid].push('No Payment Method was selected for the Transaction');
                return '';
            }
        };

        // TODO AR: questa funzione, da dove l'abbiamo presa???
        // non formatta gli 0 (perche' if (0) è false,
        // in caso di errore, ritorna undefined e non logga niente!
        // se poi si aspetta un numero, cosa ci fa una parsefloat dentro?
        // E se si aspetta sia un numero che una stringa, perche' testa if(number) e in caso contrario restituisce stringa vuota?
        var _formatNumber = function (number, decimals, what) {

            if (!decimals) {
                decimals = 2;
            }

            if (number != Infinity) {
                if (typeof number != 'number') {
                    number = number.replace(/[^0-9.,]+/g, '');
                    try {
                        number = parseFloat(number, 10);
                    } catch (exc) {
                        //nlapiLogExecution('ERROR', 'shipItems', 'caller: ' + what + ' cannot parsefloat: ' + exc.toString());
                        if (typeof result.additionalData[extTran.transaction.Numero + '_' + extTran.transaction.Internalid] == 'undefined') {
                            result.additionalData[extTran.transaction.Numero + '_' + extTran.transaction.Internalid] = [];
                        }
                        result.additionalData[extTran.transaction.Numero + '_' + extTran.transaction.Internalid].push('formatNumber function has failed because "' + number + '" is not a valid number');
                        return '0.00';
                    }
                }

                var w = number.toFixed(decimals),
                    k = w | 0,
                    b = number < 0 ? 1 : 0,
                    u = Math.abs(w - k),
                    d = ('' + u.toFixed(decimals)).substr(2, decimals),
                    s = '' + k,
                    i = s.length,
                    r = '';

                var returnValue = s.substr(0, i + 3) + r + (d ? '.' + d : '');
                return returnValue;
            } else {
                //nlapiLogExecution('DEBUG', 'formatNumber', 'caller: ' + what + ' specificato un numero non valido (' + number + ') returning 0.00');
                return '0.00';
            }
        };

        var _formatDate = function (data, identif) {
            var parsedData;
            try {
                if (typeof data != 'object') {
                    parsedData = nlapiStringToDate(data);
                }

                var month = parsedData.getMonth() + 1;
                month = month < 10 ? '0' + month : month;
                var day = parsedData.getDate();
                day = day < 10 ? '0' + day : day;
                return parsedData.getFullYear() + '-' + month + '-' + day;
            } catch (err) {
                if (typeof result.additionalData[extTran.transaction.Numero + '_' + extTran.transaction.Internalid] == 'undefined') {
                    result.additionalData[extTran.transaction.Numero + '_' + extTran.transaction.Internalid] = [];
                }
                result.additionalData[extTran.transaction.Numero + '_' + extTran.transaction.Internalid].push('The date has a wrong format (' + data + ') - tag: ' + identif)
            }
        };
        var _formatDate_duedate = function (data, identif) {

            try {

                var year = data.substring(0, 4);
                var month = data.substring(4, 6);
                var day = data.substring(6, 8);
                return year + '-' + month + '-' + day;
            } catch (err) {
                if (typeof result.additionalData[extTran.transaction.Numero + '_' + extTran.transaction.Internalid] == 'undefined') {
                    result.additionalData[extTran.transaction.Numero + '_' + extTran.transaction.Internalid] = [];
                }
                result.additionalData[extTran.transaction.Numero + '_' + extTran.transaction.Internalid].push('The date has a wrong format (' + data + ') - tag: ' + identif);
            }
        };
        var _getTipoCessionePrestazione = function (itemType, amount) {

            //nlapiLogExecution('DEBUG', 'shipItems', 'itemType: ' + itemType);

            if (itemType == "discountitem") {
                return "SC"
            } else if (itemType == "OthCharge" && amount >= 0) {
                return "AC"
            } else if (itemType == "OthCharge" && amount < 0) {
                return "AB"
            }
        };

        var _validateObj = function (obj, missingFields) {
            ////nlapiLogExecution('DEBUG', 'oggetto da validare', JSON.stringify(obj));
            if (!missingFields) {
                missingFields = [];
            }
            _.each(obj, function (subObj, key) {
                if (subObj && typeof subObj === 'object') {
                    _.each(subObj, function (ob, key) {
                        if (ob == "") {
                            delete subObj[key];
                        }
                    });


                    if (subObj.required && subObj.required.length > 0) {

                        if (typeof subObj.enhancedDiagnosticMessage != 'undefined') {
                            _.each(subObj.required, function (requiredValue, index) {
                                    if (!subObj[requiredValue] && requiredValue != 'Provincia') {
                                        var enhancedDiagnosticMessage = null;

                                        if (typeof subObj.enhancedDiagnosticMessage[index] != 'undefined') {
                                            enhancedDiagnosticMessage = subObj.enhancedDiagnosticMessage[index];

                                            var chiave = key;
                                            if (!isNaN(parseInt(key, 10))) {
                                                chiave = 'Linea ' + parseInt(key, 10) + 1;
                                            }
                                            missingFields.push(chiave + '.' + enhancedDiagnosticMessage);
                                        } else {
                                            var chiave = key;
                                            if (!isNaN(parseInt(key, 10))) {
                                                chiave = 'Linea ' + parseInt(key, 10) + 1;
                                            }
                                            missingFields.push(chiave + '.' + requiredValue);
                                        }
                                }
                            });
                            delete subObj.required;
                            delete subObj.enhancedDiagnosticMessage;
                        } else {
                            _.each(subObj.required, function (requiredValue) {
                                if (!subObj[requiredValue] && requiredValue != 'Provincia') {
                                    var chiave = key;
                                    if (!isNaN(parseInt(key, 10))) {
                                        chiave = 'Linea ' + parseInt(key, 10) + 1;
                                    }
                                    missingFields.push(chiave + '.' + requiredValue);
                                }
                            });
                            delete subObj.required;
                        }


                    }


                    _validateObj(subObj, missingFields);
                }
            });
            return missingFields.length > 0 ? {
                valid: false,
                missingFields: missingFields
            } : {
                valid: true
            };
        };

        var _getXMLEInvoice = function (idTransactionArr, schedScriptHandler) {

            var Config = eDocumentNumbersExtractor.LoadConfigFileIfExistent();
            //nlapiLogExecution('DEBUG', 'Config', JSON.stringify(Config));
            var DefaultSSId = 'customsearch_clu_il_einvoice';

            //nlapiLogExecution('DEBUG', 'Config search default', DefaultSSId);

            if (Config) {

                //nlapiLogExecution('DEBUG', 'Config search overrideWithSSID', Config.overrideWithSSID);

                if (typeof Config.overrideWithSSID != 'undefined') {
                    DefaultSSId = Config.overrideWithSSID;
                }
            }

            //nlapiLogExecution('DEBUG', 'Config search', DefaultSSId);

            var src = nlapiLoadSearch(null, DefaultSSId);
            src.addFilter(new nlobjSearchFilter('internalid', null, 'anyof', idTransactionArr));
            var nlSearchResults = _NS.fetchAllSearchResults(src);
            var searchResults = _NS.nlSearchResultsToObjectsArray(nlSearchResults, src.getColumns());
            //nlapiLogExecution('DEBUG', 'searchResults', JSON.stringify(searchResults));

            var transactions = [];

            var groupedEntries = _.groupBy(searchResults, function (entry) {
                return entry.Internalid;
            });

            _.each(groupedEntries, function (entries, idTran) {
                var transaction = entries[0];
                //_.findWhere(entries, {"LineID": "1"});
                transaction.linee = entries;
                transactions.push(_splitObj(transaction));
            });

            var retObj = {};
            retObj.EInvoices = {};
            retObj.Errors = {};
            var tranXMLObj = {};
            var x2js = new X2JS();

            var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');

            var subRec;

            // transactions è l'insieme delle transazioni che bisogna processare:
            _.each(transactions, function (transaction) {

                // transaction è composto da questi 2 elementi
                // - .customer: contiene tutti i dati del customer
                // - .transaction: contiene tutti i dati della transazione

                var subsidiaryId = transaction.transaction.subsidiaryId;

                var transactionType = transaction.transaction.TipoDocumento;

                var customerSelfInvoiceRec;
                var RevChXmlInError = false;
                var isRevChgXml = false;
                if(transactionType == 'VendBill' || transactionType == 'VendCred') {
                    isRevChgXml = true;
                }

                if(isRevChgXml){
                    var filters = [["formulatext: {category}", "is", "Customer Selfinvoice"]];
                    if(isOW){
                        filters.push('AND');
                        filters.push(["subsidiary", "anyof", subsidiaryId]);
                    }
                    var customerSelfInvoiceSearch = nlapiSearchRecord("customer", null,
                        filters,
                        [new nlobjSearchColumn("internalid")]
                    );
                    if (customerSelfInvoiceSearch != null) {
                        var custId = customerSelfInvoiceSearch[0].getId();
                        customerSelfInvoiceRec = nlapiLoadRecord('customer', custId);
                    }else{
                        RevChXmlInError = true;
                    }
                }

                if (schedScriptHandler) {
                    schedScriptHandler.checkIfICanContinueOrRescheduleScript();
                }
                if (!isOW) {
                    subRec = nlapiLoadConfiguration('companyinformation');
                } else {
                    subRec = nlapiLoadRecord('subsidiary', subsidiaryId);
                }


                var formatoTrasmissione = 'FPR12';

                var xmlString = '<?xml version="1.0" encoding="utf-8"?><p:FatturaElettronica xmlns:ds="http://www.w3.org/2000/09/xmldsig#" xmlns:p="http://ivaservizi.agenziaentrate.gov.it/docs/xsd/fatture/v1.2" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" versione="' + formatoTrasmissione + '" xsi:schemaLocation="http://ivaservizi.agenziaentrate.gov.it/docs/xsd/fatture/v1.2 http://www.fatturapa.gov.it/export/fatturazione/sdi/fatturapa/v1.2/Schema_del_file_xml_FatturaPA_versione_1.2.xsd">';
                //xmlString= xmlString+ '<p:import namespace="http://www.w3.org/2000/09/xmldsig#" schemaLocation="xmldsig-core-schema.xsd"/>'

                var additionalData = {};
                if(isRevChgXml && RevChXmlInError){
                    additionalData[transaction.transaction.Numero + '_' + transaction.transaction.Internalid] = [];
                    additionalData[transaction.transaction.Numero + '_' + transaction.transaction.Internalid].push('Non è possibile generare il documento elettronico in quanto non è presente a sistema un Customer con Category = Customer Selfinvoice. Correggere la mancanza e rigenerare il file .XML');
                    retObj.Errors[transaction.transaction.Numero + '_' + transaction.transaction.Internalid] = additionalData[transaction.transaction.Numero + '_' + transaction.transaction.Internalid];
                }else {
                    //nlapiLogExecution('DEBUG', '_getXMLEInvoice!!', 'getExecutionContext: ' + nlapiGetContext().getExecutionContext());
                    var resTrans = _getTranObjFromRecord2022(Config, transaction, subRec, customerSelfInvoiceRec, schedScriptHandler);
                    var tranObj = resTrans.tranObj;
                    additionalData = resTrans.additionalData;
                    /**SALVO INIT*/
                    nlapiLogExecution('DEBUG', 'tranObj original', JSON.stringify(tranObj));
                    var customerId = transaction.customer.InternalId;
                    var responseBody = {};
                    var enrichJsonTemplateIdCustomer = nlapiLookupField('vendor', customerId, 'custentity_il_customer_einvoice_template');
                    var enrichJsonTemplateId = enrichJsonTemplateIdCustomer ? enrichJsonTemplateIdCustomer : null;
                    if (enrichJsonTemplateId) {
                        var url = nlapiResolveURL('SUITELET', 'customscript_il_dispatcher_einvoice_su', 'customdeploy_il_dispatcher_einvoice_su', true);
                        var payload = {
                            customerId: customerId,
                            transactionId: transaction.transaction.Internalid,
                            transactionType: transaction.transaction.TipoDocumento,
                            subsidiaryId: transaction.transaction.subsidiaryId,
                            tranObj: tranObj,
                            enrichJsonTemplateId: enrichJsonTemplateId
                        };
                        var response = nlapiRequestURL(url, JSON.stringify(payload), null, "POST");
                        var responseBodyString = response.getBody();
                        if (responseBodyString) {
                            responseBody = JSON.parse(responseBodyString);
                            if (!responseBody.error) {
                                tranObj = responseBody.tranObj;
                            }
                        } else {
                            responseBody.error = 'Missing response body.';
                        }
                    }
                    if (!responseBody.error && tranObj) {
                        tranObj.FatturaElettronicaBody.DatiBeniServizi.DettaglioLinee.forEach(function (element) {
                            if (element.LineUniqueKey) {
                                delete element.LineUniqueKey;
                            }
                        });
                    } else {
                        if (typeof additionalData[transaction.transaction.Numero + '_' + transaction.transaction.Internalid] == 'undefined') {
                            additionalData[transaction.transaction.Numero + '_' + transaction.transaction.Internalid] = [];
                        }
                        if(responseBody.error) {
                            additionalData[transaction.transaction.Numero + '_' + transaction.transaction.Internalid].push('ERROR_ENRINCH_JSON_CUSTOM_TEMPLATE: ' + JSON.stringify(responseBody.error));
                        }
                    }
                    /**SALVO FINAL*/
                    if (typeof additionalData[transaction.transaction.Numero + '_' + transaction.transaction.Internalid] != 'undefined') {
                        retObj.Errors[transaction.transaction.Numero + '_' + transaction.transaction.Internalid] = additionalData[transaction.transaction.Numero + '_' + transaction.transaction.Internalid];
                    } else {
                        nlapiLogExecution('DEBUG', '_getXMLEInvoice!!', '_.size(additionalData): ' + _.size(additionalData));
                        nlapiLogExecution('DEBUG', '_getXMLEInvoice!!', 'additionalData: ' + JSON.stringify(additionalData));
                        nlapiLogExecution('DEBUG', '_getXMLEInvoice!!', 'retObj.Errors: ' + JSON.stringify(retObj.Errors));
                        xmlString += x2js.json2xml_str(tranObj);
                        xmlString += '</p:FatturaElettronica>';
                        nlapiLogExecution('DEBUG', 'xmlString', xmlString);
                        try {
                            //load an XSD document from the file cabinet
                            var xsdFile;
                            var pathFolderSchema;
                            try {
                                xsdFile = nlapiLoadFile('SuiteBundles/Bundle 38750/IL_xmlSchemaEInvoice/Schema_VFPR12_29052020.xsd');
                                pathFolderSchema = 'SuiteBundles/Bundle 38750/IL_xmlSchemaEInvoice'
                            } catch (error) {
                                try {
                                    xsdFile = nlapiLoadFile('SuiteScripts/IL_xmlSchemaEInvoice/Schema_VFPR12_29052020.xsd');
                                    pathFolderSchema = 'SuiteScripts/IL_xmlSchemaEInvoice'
                                } catch (error) {
                                    xsdFile = nlapiLoadFile('SuiteBundles/Bundle 38749/IL_xmlSchemaEInvoice/Schema_VFPR12_29052020.xsd');
                                    pathFolderSchema = 'SuiteBundles/Bundle 38749/IL_xmlSchemaEInvoice'
                                }
                            }

                            var xsdDocument = nlapiStringToXML(xsdFile.getValue());
                            //validate that the XML document conforms to the schema
                            nlapiValidateXML(nlapiStringToXML(xmlString), xsdDocument, pathFolderSchema);
                            tranXMLObj[transaction.transaction.Internalid + '_' + transaction.transaction.TipoDocumento] = {};
                            tranXMLObj[transaction.transaction.Internalid + '_' + transaction.transaction.TipoDocumento] = xmlString;
                        } catch (e) {
                            if (typeof additionalData[transaction.transaction.Numero + '_' + transaction.transaction.Internalid] == 'undefined') {
                                additionalData[transaction.transaction.Numero + '_' + transaction.transaction.Internalid] = [];
                            }
                            additionalData[transaction.transaction.Numero + '_' + transaction.transaction.Internalid].push('XML_VALIDATOR: \n' + e.getDetails());
                            retObj.Errors[transaction.transaction.Numero + '_' + transaction.transaction.Internalid] = additionalData[transaction.transaction.Numero + '_' + transaction.transaction.Internalid]
                        }

                    }

                }

            });
            //nlapiLogExecution('DEBUG', '_getXMLEInvoice!!', 'retObj.Errors: ' + JSON.stringify(retObj.Errors));

            if (transactions && subRec) {
                if (isGruppoIva) {
                    retObj.idPaeseIdCodice = subRec.getFieldValue('country') + subRec.getFieldValue('federalidnumber');
                } else {
                    retObj.idPaeseIdCodice = subRec.getFieldValue('country') + subRec.getFieldValue('custrecord_clu_il21');
                }
            }

            retObj.EInvoices = tranXMLObj;

            return retObj;
        };
        // questa funzione divide le colonne dei risultati della ricerca salvata in:
        // - campi relativi alla transazione
        // - campi relativi al customer

        // restituisce quindi un:
        // - .customer: contiene tutti i dati del customer
        // - .transaction: contiene tutti i dati della transazione
        var _splitObj = function (obj) {
            var retObj = {};
            retObj.customer = {};
            retObj.transaction = {};
            _.each(obj, function (value, key) {
                var splittedKey = key.split('_');
                if (splittedKey.length > 1) {
                    if (splittedKey[0] == 'Customer') {
                        retObj.customer[splittedKey[1]] = obj[key];
                    }
                } else {
                    retObj.transaction[key] = obj[key];
                }
            });
            return retObj;
        };

        function _padRightString(string, wantedlength, whichcharadd) {
            var string = string + '';
            var newString = string;

            for (var i = string.length; i < parseInt(wantedlength); i++) {
                newString = newString + whichcharadd;
            }
            return newString
        }

        function orderNodes(payload){
            var nodoToOrder = payload.nodoToOrder;
            var keysOrder = payload.keysOrder;
            var currentObj = JSON.parse(JSON.stringify(nodoToOrder));
            var keys = Object.keys(nodoToOrder);
            keys.forEach(function (key) {
                if (keysOrder.indexOf(key) == -1) {
                    keysOrder.push(key);
                }
            });
            nodoToOrder = {};
            keysOrder.forEach(function (keyName) {
                nodoToOrder[keyName] = currentObj[keyName];
            });
            nlapiLogExecution('DEBUG', 'nodoToOrder salvo', 'nodoToOrder: ' + JSON.stringify(nodoToOrder));
            return nodoToOrder;
        }

        return {


            generateEInvoices: function (idTransactionArr, schedScriptHandler) {
                if (schedScriptHandler) {
                    schedScriptHandler.checkIfICanContinueOrRescheduleScript();
                }

                return _getXMLEInvoice(idTransactionArr, schedScriptHandler);

            }


        };
    }
);
/*PREBUILD
 <include_once file="js\raw\ItalianAccountingLocalization\func\IL_Func_Licensing_Libs.js" />
 <include_once file="js\raw\ItalianAccountingLocalization\func\IL_Func_licencing.js" />
 */

var GLB_overMaximumTransactions = 100;
var enableSubSidiaryFilter = true;

var FormConfig = {};
FormConfig.Elements = {};

//{
//    label (mandatory): the label of the fieldGroup
//    id (mandatory): the id of the field group; used from the fields descriptor
//}
FormConfig.Elements.FieldGroups = [
    {
        label: 'Filtra transazioni',
        id: 'cust_filters'
    },
    {
        label: 'Lista transazioni',
        id: 'cust_out'
    },
    {
        label: 'Risultati',
        id: 'cust_res'
    }];
//{
//    label : the field label
//    id (mandatory): the id used as element id, must be lower case and unique in the formatDate(
//    type (mandatory): select, date, longtext, inlinehtml, text (etc, please refere to Netsuite STD form field documentation)
//    listId (mandatory or null): the record
//    fieldGroupdId: the field group id (the same used in field groups definition)
//    customOptions: (array of objects) the select custom options. Could be used in addition to a standard list (listId) or standalone
//    isMandatory: used for specify if a field is mandatory. (not specified = false)
//    defaultValue: used for set value if not specified by parameter (GET or POST).
//                  can be a value or a callback function
//    displayType: if not specified, the value is normal
//)

FormConfig.Elements.Filters = [
    {
        label: 'Tipo documento',
        id: 'custpage_transactiontype',
        type: 'select',
        listId: null,
        fieldGroupdId: 'cust_filters',
        isMandatory: true,
        customOptions: [{
            isSelected: true,
            value: '',
            label: 'Seleziona tipo transazione'
        }, {
            value: 'CustInvc',
            label: 'Invoices'
        },
            {
                value: 'CustCred',
                label: 'Credit Memos'
            },
            {
                value: 'VendBill',
                label: 'Bills'
            },
            {
                value: 'VendCred',
                label: 'Bill Credits'
            }],
        filterDetail: {
            formFieldId: 'custpage_transactiontype',
            nsFieldId: 'type',
            joinId: null,
            operator: 'is'
        }
    },
    {
        label: 'Data documento, da:',
        id: 'custpage_fromdate',
        type: 'date',
        listId: null,
        fieldGroupdId: 'cust_filters',
        defaultValue: '1/1/2016',
        filterDetail: {
            formFieldId: 'custpage_fromdate',
            nsFieldId: 'trandate',
            joinId: null,
            operator: 'onorafter'
        }
    },
    {
        label: 'Data documento, a: ',
        id: 'custpage_todate',
        type: 'date',
        listId: null,
        fieldGroupdId: 'cust_filters',
        defaultValue: '31/12/2016',
        filterDetail: {
            formFieldId: 'custpage_todate',
            nsFieldId: 'trandate',
            joinId: null,
            operator: 'onorbefore'
        }
    },
    {
        label: '',
        id: 'custpage_output',
        type: 'inlinehtml',
        listId: null,
        fieldGroupdId: 'cust_out'
    },
    {
        label: 'Formato di trasmissione',
        id: 'custpage_einvoice_type',
        type: 'select',
        listId: null,
        fieldGroupdId: 'cust_filters',
        customOptions: [{
            isSelected: true,
            value: '',
            label: 'Seleziona dati di trasmissione'
        }, {
            value: 'PA',
            label: 'Pubblica Amministrazione'
        },
            {
                value: 'PR',
                label: 'Privato'
            }
        ]
    },
    {
        label: 'Mostrare le fatture elettroniche gia\' esportate',
        id: 'custpage_is_already_printed',
        type: 'checkbox',
        fieldGroupdId: 'cust_filters'
    },
    {
        label: 'Cliente',
        id: 'custpage_customer',
        type: 'select',
        fieldGroupdId: 'cust_filters',
        listId: 'customer',
        filterDetail: {
            formFieldId: 'custpage_customer',
            nsFieldId: 'internalid',
            joinId: 'customer',
            operator: 'is'
        }
    },
    {
        label: 'Fornitore',
        id: 'custpage_vendor',
        type: 'select',
        fieldGroupdId: 'cust_filters',
        listId: 'vendor',
        filterDetail: {
            formFieldId: 'custpage_vendor',
            nsFieldId: 'internalid',
            joinId: 'vendor',
            operator: 'is'
        }
    },
    {
        label: '',
        id: 'custpage_schedstatus',
        type: 'inlinehtml',
        fieldGroupdId: 'cust_res',
        displayType: 'normal'
    },
    {
        label: 'JSON Data',
        id: 'custpage_jsondata',
        type: 'longtext',
        defaultValue: '[]',
        listId: null,
        fieldGroupdId: 'cust_filters',
        displayType: 'hidden'
    },
    {
        label: '',
        id: 'custpage_hiddendata',
        type: 'longtext',
        defaultValue: '',
        listId: null,
        fieldGroupdId: 'cust_filters',
        displayType: 'hidden'
    },
    {
        label: '',
        id: 'custpage_status_field_id',
        type: 'text',
        defaultValue: '',
        listId: null,
        fieldGroupdId: 'cust_filters',
        displayType: 'hidden'
    }];

var debug = false;
if (debug) {
    FormConfig.Elements.Filters[8].displayType = 'normal';
    FormConfig.Elements.Filters[9].displayType = 'normal';
    FormConfig.Elements.Filters[9].label = 'hidden data';
}

var currentYear = new Date().getFullYear();
FormConfig.Elements.Filters[1].defaultValue = '1/1/' + currentYear;
FormConfig.Elements.Filters[2].defaultValue = '31/12/' + currentYear;

var _getIALSubsidiaries = function () {
	//$SSHCHECK$
	var IALSubsidiariesSavedSearch = nlapiCreateSearch('subsidiary', [new nlobjSearchFilter('custrecord_clu_il_subsidiary', null, 'is', 'T')], [new nlobjSearchColumn('internalid'), new nlobjSearchColumn('name')]);
	var IALSubsidiariesResultset = IALSubsidiariesSavedSearch.runSearch();
	var IALSubsidiariesRes = IALSubsidiariesResultset.getResults(0, 100);


	var subsidiaries = [];
	_.each(IALSubsidiariesRes, function(IALSubsidiary, index){
	    var obj = {};
	    obj.name = IALSubsidiariesRes[index].getValue('name');
	    obj.id = IALSubsidiariesRes[index].getValue('internalid');
	    subsidiaries.push(obj);
    });

	return subsidiaries;
};

define('IL_Bulk_EInvoice_Creation', ['IL_EInvoiceModel', 'IL_SequenceNumber', 'IL_GenerateSuiteletFormFilters', 'IL_TemplateOutput', 'IL_EInvoiceModel2022'],
    function (EInvModel, sequenceNumber, Suitelet, templateOutput, EInvModel2022) {
        function _run(request, response) {
            var OutputFolderSrc = nlapiSearchRecord('folder', 'customsearch_clu_il_etransactionsfolder');

            nlapiLogExecution('AUDIT', 'run', 'Begin ' + request.getMethod());

            var EInvoiceModuleIsActive = getLicenceLevelStatus('EInvoice');

            nlapiLogExecution('AUDIT', 'run', 'EInvoiceModuleIsActive ' + EInvoiceModuleIsActive);

            if (!EInvoiceModuleIsActive) {
                var InactiveLicenceSentence = getInactiveLicenceSentence('EInvoice');
                var CustomForm = nlapiCreateForm('Generazione documenti elettronici');

                var InactiveLicenceSentenceHtmlResponse = '<p>' + InactiveLicenceSentence + '</p>';

                CustomForm.addField('custpage_htmlmessage', 'inlinehtml').setDefaultValue(InactiveLicenceSentenceHtmlResponse);

                response.writePage(CustomForm);
            }
            else {
                if (!OutputFolderSrc) {
                    throw 'Output folder not found, please create [IL] E-Transactions folder'
                }
                if (OutputFolderSrc.length > 1) {
                    throw 'Multiple Output folder found, please contact system adminitrator'
                }
                var OutputFolderId = OutputFolderSrc[0].getValue('internalid');

                var statusFileIdParam = request.getParameter('statusFileId');
                var checkSchedStatus = request.getParameter('checkStatus') == "T";
                var filesCreated = request.getParameter('filescreated') == "T";
                var statusFileContent;
                if (statusFileIdParam && checkSchedStatus) {
                    statusFileContent = nlapiLoadFile(statusFileIdParam).getValue();
                    response.setContentType('JSON');
                    response.write(JSON.stringify({statusFileContent: statusFileContent}));
                }
                else {
                    var ctx = nlapiGetContext();

                    var CustomForm = nlapiCreateForm('Generazione documenti elettronici');
                    CustomForm.setScript('customscript_cli_il_managebulkeinvform');

                    var FormFields = {};
                    var FieldsValues = {};

	                // TODO: estrarre subsidiaries dello IAL
	                var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');
	                if(isOW && enableSubSidiaryFilter) {
		                var subsidiaries = _getIALSubsidiaries();

		                var subsidiaryOptions = [];

		                var obj = {};
		                obj.isSelected = true;
		                obj.value = '';
		                obj.label = 'Seleziona subsidiary';
		                subsidiaryOptions.push(obj);

		                _.each(subsidiaries, function (subsidiary) {
			                var obj = {};
			                obj.isSelected = false;
			                obj.value = subsidiary.id;
			                obj.label = subsidiary.name;

			                subsidiaryOptions.push(obj);
		                });

                        FormConfig.Elements.Filters.push({
                            label: 'Subsidiary',
                            id: 'custpage_subsidiary',
                            type: 'select',
                            listId: null,
                            fieldGroupdId: 'cust_filters',
                            customOptions: subsidiaryOptions,
                            filterDetail: {
                                formFieldId: 'custpage_subsidiary',
                                nsFieldId: 'subsidiary',
                                joinId: null,
                                operator: 'is'
                            }
                        });

	                }

                    Suitelet.generateSuiteletsFilters(CustomForm, FormConfig, FormFields, FieldsValues);
                    /*var fileId = request.getParameter('checkScheduled');
                     if (fileId) {
                     var file = nlapiLoadFile(fileId);
                     var content = file.getValue();
                     CustomForm.write(content);
                     }*/

                    nlapiLogExecution('DEBUG', 'einv2022', 'FieldsValues: ' + JSON.stringify(FieldsValues));

                    if (request.getMethod() == 'POST' && FieldsValues['custpage_hiddendata'] == 'EXPORT') {
                        var selectedTransactions = JSON.parse(nlapiGetFieldValue('custpage_jsondata'));
                        if (selectedTransactions == null) {
                            selectedTransactions = JSON.parse(FieldsValues['custpage_jsondata']);
                        }
                        var statusFile = nlapiCreateFile('scheduledScriptStatus.txt', 'PLAINTEXT', 'In attesa di processamento del servizio schedulato');
                        statusFile.setFolder(-15);
                        var statusFileId = nlapiSubmitFile(statusFile);
                        FormFields['custpage_status_field_id'].setDefaultValue(statusFileId.toString());
                        if (selectedTransactions && selectedTransactions.length >= 0) {
                            var tType = FieldsValues['custpage_transactiontype'];
                            if (selectedTransactions.length == 1) {
                                FormFields['custpage_schedstatus'].setDefaultValue('<br/> Generazione Fattura Elettronica in corso...');
                                var EInvoices;
                                if(tType == 'CustInvc' || tType == 'CustCred') {
                                    EInvoices = EInvModel.generateEInvoices(selectedTransactions);
                                }else if(tType == 'VendBill' || tType == 'VendCred'){
                                    EInvoices = EInvModel2022.generateEInvoices(selectedTransactions);
                                }
                                FormFields['custpage_schedstatus'].setDefaultValue('<br/> Generazione file in corso...');
                                var idPaeseEIdCodice = EInvoices.idPaeseIdCodice;
                                var EInvoicesObj = EInvoices.EInvoices;
                                var Errors = EInvoices.Errors;
                                nlapiLogExecution('DEBUG', 'deb Yass', 'Errors length: ' + _.size(Errors));
                                nlapiLogExecution('DEBUG', 'deb Yass', 'Errors: ' + JSON.stringify(Errors));

                                if (_.size(Errors) == 0) {
                                    nlapiLogExecution('DEBUG', 'getAndCreateSequenceNumber', 'bulk');
                                    //var fileName = idPaeseEIdCodice + '_' + sequenceNumber.getAndCreateSequenceNumber('customrecord_clu_il_seqnumb_einvname', 'customsearch_clu_il_greatseqnumb_einvnam', 5) + '.xml';
                                    var fileName = idPaeseEIdCodice + '_' + sequenceNumber.generateSequentialUniqueFileCode() + '.xml';

                                    var key = Object.keys(EInvoicesObj)[0];
                                    var keySplitted = key.split('_');
                                    var tranId = keySplitted[0];
                                    var tranType = keySplitted[1];

                                    var sTransType = '';
                                    if(tranType == 'CustInvc'){
                                        sTransType = 'invoice';
                                    }else if(tranType == 'CustCred'){
                                        sTransType = 'creditmemo';
                                    }else if(tranType == 'VendBill'){
                                        sTransType = 'vendorbill';
                                    }else if(tranType == 'VendCred'){
                                        sTransType = 'vendorcredit';
                                    }
                                    var fileCreated = nlapiCreateFile(fileName, 'XMLDOC', EInvoicesObj[tranId + '_' + tranType]);
                                    var documentNumber = nlapiLookupField(sTransType, selectedTransactions[0], 'tranid');
                                    nlapiLogExecution('DEBUG', 'Creating XML File', 'Going to search for folder named ' + documentNumber);
                                    var transactionFolderId = _getFolderIdOrCreateIt(documentNumber, OutputFolderId);
                                    nlapiLogExecution('DEBUG', 'Creating XML File', 'Folder Id: ' + transactionFolderId);

                                    if(transactionFolderId != 0){
                                        fileCreated.setFolder(transactionFolderId);
                                    }else{
                                        nlapiLogExecution('ERROR', 'Creating XML File', 'ERROR. Find more result for folder with name ' + documentNumber);
                                        fileCreated.setFolder(OutputFolderId);
                                    }
                                    var submittedXMLFileId = nlapiSubmitFile(fileCreated);

                                    nlapiSubmitField(
                                        sTransType,
                                        selectedTransactions[0],
                                        [
                                            'custbody_clu_il_is_already_printed',
                                            'custbody_il_e_transaction_error',
                                            'custbody_il_force_generation_etransact',
                                            'custbody_clu_il_last_etransaction'
                                        ],
                                        ['T', '', 'F', submittedXMLFileId]
                                    );
                                    nlapiLogExecution('parametri assegnati', 'Assegnazione dei Parametri: custbody_clu_il_is_already_printed', documentNumber);
                                        
                                    response.setContentType('XMLDOC', fileName, 'attachment');
                                    response.write(EInvoicesObj[tranId + '_' + tranType]);
                                    FormFields['custpage_schedstatus'].setDefaultValue('');
                                } else {
                                    var strError = "";
                                    _.each(EInvoices.Errors, function (errors, key) {
                                        if (errors) {
                                            var keySplitted = key.split('_');
                                            var tranNum = keySplitted[0];
                                            var idTran = keySplitted[1];
                                            strError += '</br>Si e\' verificato un errore con la Transazione con numero ' + tranNum + ' (' + idTran + ')';
                                            _.each(errors, function (error) {
                                                strError += '</br>' + error;
                                            });
                                        }
                                    });
                                    FormFields['custpage_schedstatus'].setDefaultValue('<br/>' + strError);
                                    FormFields['custpage_hiddendata'].setDefaultValue('');
                                    CustomForm.addButton('custpage_getTransBtn', 'Estrai Transazioni', 'setCommand(\'GETTRANSACTIONS\')');
                                    response.writePage(CustomForm);
                                }
                            }
                            else if (selectedTransactions.length > 1) {
                                var scriptParam = {};
                                scriptParam['custscript_clu_il_transactions_list'] = JSON.stringify(selectedTransactions);

                                var zipFolder = _getFolderIdOrCreateIt('[IL] ZIP E-Invoices', OutputFolderId);

                                var folder = nlapiCreateRecord('folder');
                                folder.setFieldValue('parent', zipFolder); // sotto la cartella Fatture PA che è sotto SuiteScript
                                folder.setFieldValue('name', '' + new Date());
                                var folderId = nlapiSubmitRecord(folder);

                                if (folderId) {
                                    CustomForm.addButton('custpage_downloadBtn', 'Scarica E-Transactions', 'downloadEInvoices(\'' + folderId + '\')');
                                    CustomForm.addButton('custpage_getTransBtn', 'Estrai Transazioni', 'setCommand(\'GETTRANSACTIONS\')');
                                }
                                var tType = FieldsValues['custpage_transactiontype'];
                                if(tType == 'VendBill' || tType == 'VendCred'){
                                    scriptParam['custscript_il_is_einv_2022'] = 'T';
                                }

                                scriptParam['custscript_clu_il_folderId'] = folderId;
                                var status = 'UNKNOWN';
                                var schedRes = nlapiScheduleScript(
                                    'customscript_clu_il_get_bulk_einvoices',
                                    'customdeploy_clu_il_get_bulk_einvoices',
                                    scriptParam);
                                if (!schedRes) {
                                    status = 'INVALID'
                                }
                                    nlapiLogExecution('AUDIT', 'Schedule EInvoice Generation', 'schedRes: ' + schedRes);
                                switch (schedRes) {
                                    case 'QUEUED':
                                        status = "Il servizio e' stato messo in coda";
                                        break;
                                    case 'INQUEUE':
                                        status = 'Il servizio non verrà messo in coda in quanto e\' già in coda di esecuzione';
                                        break;
                                    case 'INPROGRESS':
                                        status = 'Il servizio non verrà messo in coda in quanto e\' già in esecuzione, riprovare più tardi';
                                        break;
                                    case 'SCHEDULED':
                                        status = 'Il servizio non verrà messo in coda in quanto e\' impostato come "scheduled"';
                                        break;
                                    case 'INVALID':
                                        status = 'Il servizio non verrà messo in coda in quanto e\' in uno stato inaspettato (' + schedRes + '). Contatta il support';
                                        break;
                                    case 'TESTING':
                                        status = 'Il servizio non verrà messo in coda in quanto e\' in uno stato inaspettato (' + schedRes + '). Contatta il support';
                                        break;
                                    case 'UNDEPLOYED':
                                        status = 'Il servizio non verrà messo in coda in quanto e\' in uno stato inaspettato (' + schedRes + '). Contatta il support';
                                        break;
                                }
                                var schedulationMessage = 'Generazione Fatture Elettroniche: ' + status;
                                FormFields['custpage_schedstatus'].setDefaultValue('<br/>' + schedulationMessage);
                                response.writePage(CustomForm);
                            }
                            else {
                                // FormFields['custpage_schedstatus'].setDefaultValue('<br/>'+'Nessuna transazione selezionata, selezionarne 1 per proseguire');
                                // response.writePage(CustomForm);
                                throw 'Nessuna transazione selezionata, selezionarne 1 per proseguire'
                            }
                        }
                    }
                    else if (request.getMethod() == 'POST' || FieldsValues['custpage_hiddendata'] == 'GETTRANSACTIONS') {
                        FormFields['custpage_jsondata'].setDefaultValue('[]');
                        var ListHtmlLayout = {};
                        var filters = Suitelet.getSavedSearchFilters(FormConfig, FieldsValues);

                        if(FieldsValues['custpage_transactiontype'] != 'VendBill' && FieldsValues['custpage_transactiontype'] != 'VendCred') {
                            if (FieldsValues['custpage_einvoice_type'] == 'PA') {
                                filters.push(new nlobjSearchFilter('custbody_clu_il_ipa_code', null, 'isnotempty', null));
                            } else if (FieldsValues['custpage_einvoice_type'] == 'PR') {
                                filters.push(new nlobjSearchFilter('custbody_clu_il_sdi_code', null, 'isnotempty', null));
                            }
                        }else{
                            filters.push(new nlobjSearchFilter('custbody_il_td_integrazione_autofattur', null, 'noneof', '@NONE@'));
                            filters.push(new nlobjSearchFilter('trandate', null, 'onorafter', '1/1/2022'));
                        }

                        nlapiLogExecution('AUDIT', 'run', 'custpage_is_already_printed: ' + FieldsValues['custpage_is_already_printed']);
                        if (!FieldsValues['custpage_is_already_printed']) {
                            nlapiLogExecution('AUDIT', 'run', 'Setting filter isempty for custbody_clu_il_last_etransaction');
                            filters.push(new nlobjSearchFilter('custbody_clu_il_last_etransaction', null, 'anyof', '@NONE@'));
                        }

                        if (!FieldsValues['custpage_transactiontype']) {
                            filters.push(new nlobjSearchFilter('type', null, 'anyOf', ['CustInvc','CustCred']));
                        }

                        var transactionsRes = _getResults(null, 'customsearch_clu_il_einvoice_trans_list', null, filters);
                        var customerIds = _.pluck(transactionsRes, 'mainname');
                        nlapiLogExecution('DEBUG', 'deb nlobjSearchFilter', 'customerIds.length: ' + customerIds.length);
                        if (customerIds.length > 0) {
                            var customerDatas = _getResults(null, 'customsearch_clu_il_einvoice_cust_data', null, [new nlobjSearchFilter('internalid', null, 'anyof', customerIds)]);
                            var customerDataGrpById = _.groupBy(customerDatas, 'internalid');
                            _.each(transactionsRes, function (cust) {
                                var idCust = cust.mainname;
                                if (typeof customerDataGrpById[idCust] != 'undefined') {
                                    cust.custentity_clu_il_pec = customerDataGrpById[idCust][0].custentity_clu_il_pec;
                                }
                            });
                        }
                        ListHtmlLayout.data = transactionsRes;
                        ListHtmlLayout.numberOfTransactions = transactionsRes.length;
                        ListHtmlLayout.overMaximumTransactions = (ListHtmlLayout.numberOfTransactions > GLB_overMaximumTransactions);

                        if(ListHtmlLayout.overMaximumTransactions){
                            ListHtmlLayout.data = ListHtmlLayout.data.slice(0, GLB_overMaximumTransactions);
                        }

                        ListHtmlLayout.showPrintedTransactions = !FieldsValues['custpage_is_already_printed'] ? false : true;

                        var templateHtml = templateOutput;
                        var buildListHtmlLayout = _.template(templateHtml);
                        var mergedListHtmlLayout = buildListHtmlLayout(ListHtmlLayout);

                        FormFields['custpage_output'].setDefaultValue(mergedListHtmlLayout);

                        CustomForm.addButton('custpage_exportEInvoicesBtn', 'Crea transazioni elettroniche', 'setCommand(\'EXPORT\')');
                        CustomForm.addButton('custpage_getTransBtn', 'Estrai transazioni', 'setCommand(\'GETTRANSACTIONS\')');

                        response.writePage(CustomForm);
                    }
                    else {
                        CustomForm.addSubmitButton('Estrai transazioni');
                        response.writePage(CustomForm);
                    }
                }
            }
        }

        return {
            run: _run
        }
    }
);

run = function (request, response) {
    return require('IL_Bulk_EInvoice_Creation').run(request, response);
};


_getAllResultsFromASearch = function (oSearch, schedScriptHandler) {
    var oaResults = [];
    var oaTmpResults = [];
    var oResultSet = oSearch.runSearch();

    var nTotPagineEstratte = 0;
    do
    {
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

    }
    while (oaTmpResults.length >= 1000);

    return oaResults;
}

var _getFolderIdOrCreateIt = function (folderName, parentFolder) {
    var filters = [];
    filters.push(new nlobjSearchFilter('name', null, 'is', folderName));
    if(parentFolder){
        filters.push(new nlobjSearchFilter('parent', null, 'is', parentFolder));
    }

    nlapiLogExecution('DEBUG', '_getFolderIdOrCreateIt', 'Filters --> folderName:'+folderName+' - parentFolder:'+parentFolder);
    var columns = [];
    columns.push(new nlobjSearchColumn('internalid'));

    var FolderSrch = nlapiSearchRecord('folder', null, filters, columns);

    if (FolderSrch) {
        nlapiLogExecution('DEBUG', '_getFolderIdOrCreateIt', 'FolderSrch.length: '+FolderSrch.length);
        if (FolderSrch.length == 1) {
            return FolderSrch[0].getId();
        } else {
            return 0;
        }
    } else {
        var folder = nlapiCreateRecord('folder');
        folder.setFieldValue('parent', parentFolder); // sotto la cartella Fatture Elettroniche che è sotto SuiteScript
        folder.setFieldValue('name', folderName);
        var tranFolderId = nlapiSubmitRecord(folder);
        nlapiLogExecution('DEBUG', '_getFolderIdOrCreateIt', 'Folder with name : '+folderName + ' created. Id: ' + tranFolderId);
        return tranFolderId;
    }
};

// fieldmap: array of objs {
//      mapto: output field id,
//      getfrom: ns fieldid,
//      join: ns join id,
//      aggrcriteria: ns aggregation creteria
//      type: 'text'
// }
_getResults = function (recordtype, searchid, fieldmap, SearchFilters, schedScriptHandler, formulaFieldsId, additionalCols) {
    var LibLog = false;
    if (typeof __LogLibs != 'undefined') {
        if (typeof __LogLibs['_getResults'] != 'undefined') {
            LibLog = true;
            nlapiLogExecution('DEBUG', '_getResults', 'LibLog _getResults true');
        }
    }

    if (LibLog) nlapiLogExecution('DEBUG', '_getResults', 'Going to load search');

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

    return mappedRecords;
};