// -------------------------------------------------------------------------------
// source files tracked by: COMMIT="6210930eaa977d76788d8f57d1069c7f9cc21d7c", TAG="6210930eaa977d76788d8f57d1069c7f9cc21d7c"
//    C:\CLUSTIN\Projects\ExtLibraries\almond\0.3.1\almond.min.js
//    C:\CLUSTIN\Projects\ExtLibraries\underscore\1.8.3\underscore.min.js
//    C:\CLUSTIN\Projects\CLU_Libs\Logger\v1\SL_Log.js
//    C:\CLUSTIN\Projects\CLU_Libs\ObjectBaseExtender\v1\SL_Object.js
//    C:\CLUSTIN\Projects\CLU_Libs\ScheduledScriptHandler\v1\SL_ScheduledScripts.js
//    C:\CLUSTIN\Projects\CLU_Libs\Searches\v3\CLU_Searches_v3.js
//    C:\CLUSTIN\Projects\CLU_Libs\SearchesNOAMD\v3\CLU_Searches_v3.js
//    units\Numbering\libraries\IAL_SectionalMaxAndGaps.js
//    C:\CLUSTIN\Projects\CLU_Libs\Searches\v2\CLU_Searches_v2.js
//    C:\CLUSTIN\Projects\CLU_Libs\PeriodsUtils\v2\CLU_Periods_utils_v2.js
//    C:\CLUSTIN\Projects\CLU_Libs\JSONUtils\v1\CLU_JSONUtils.js
//    C:\CLUSTIN\Projects\CLU_Libs\Cache\v2\CLU_Cache.js
//    units\Numbering\modules\VAT_IntegrityManager.js
//    units\VATRegister\modules\IL_VATSolarYears.js
//    units\VATRegister\modules\IL_VATSolarPeriods.js
//    units\Numbering\scheduled\VAT_IntegrityCheckerAndCacheInvalidator.js
// -------------------------------------------------------------------------------
if (typeof require == 'undefined'){
    var requirejs,require,define;!function(e){function n(e,n){return y.call(e,n)}function r(e,n){var r,i,t,o,u,f,l,c,s,p,a,d=n&&n.split("/"),g=h.map,m=g&&g["*"]||{};if(e&&"."===e.charAt(0))if(n){for(e=e.split("/"),u=e.length-1,h.nodeIdCompat&&v.test(e[u])&&(e[u]=e[u].replace(v,"")),e=d.slice(0,d.length-1).concat(e),s=0;s<e.length;s+=1)if(a=e[s],"."===a)e.splice(s,1),s-=1;else if(".."===a){if(1===s&&(".."===e[2]||".."===e[0]))break;s>0&&(e.splice(s-1,2),s-=2)}e=e.join("/")}else 0===e.indexOf("./")&&(e=e.substring(2));if((d||m)&&g){for(r=e.split("/"),s=r.length;s>0;s-=1){if(i=r.slice(0,s).join("/"),d)for(p=d.length;p>0;p-=1)if(t=g[d.slice(0,p).join("/")],t&&(t=t[i])){o=t,f=s;break}if(o)break;!l&&m&&m[i]&&(l=m[i],c=s)}!o&&l&&(o=l,f=c),o&&(r.splice(0,f,o),e=r.join("/"))}return e}function i(n,r){return function(){var i=j.call(arguments,0);return"string"!=typeof i[0]&&1===i.length&&i.push(null),s.apply(e,i.concat([n,r]))}}function t(e){return function(n){return r(n,e)}}function o(e){return function(n){d[e]=n}}function u(r){if(n(g,r)){var i=g[r];delete g[r],m[r]=!0,c.apply(e,i)}if(!n(d,r)&&!n(m,r))throw new Error("No "+r);return d[r]}function f(e){var n,r=e?e.indexOf("!"):-1;return r>-1&&(n=e.substring(0,r),e=e.substring(r+1,e.length)),[n,e]}function l(e){return function(){return h&&h.config&&h.config[e]||{}}}var c,s,p,a,d={},g={},h={},m={},y=Object.prototype.hasOwnProperty,j=[].slice,v=/\.js$/;p=function(e,n){var i,o=f(e),l=o[0];return e=o[1],l&&(l=r(l,n),i=u(l)),l?e=i&&i.normalize?i.normalize(e,t(n)):r(e,n):(e=r(e,n),o=f(e),l=o[0],e=o[1],l&&(i=u(l))),{f:l?l+"!"+e:e,n:e,pr:l,p:i}},a={require:function(e){return i(e)},exports:function(e){var n=d[e];return"undefined"!=typeof n?n:d[e]={}},module:function(e){return{id:e,uri:"",exports:d[e],config:l(e)}}},c=function(r,t,f,l){var c,s,h,y,j,v,x=[],b=typeof f;if(l=l||r,"undefined"===b||"function"===b){for(t=!t.length&&f.length?["require","exports","module"]:t,j=0;j<t.length;j+=1)if(y=p(t[j],l),s=y.f,"require"===s)x[j]=a.require(r);else if("exports"===s)x[j]=a.exports(r),v=!0;else if("module"===s)c=x[j]=a.module(r);else if(n(d,s)||n(g,s)||n(m,s))x[j]=u(s);else{if(!y.p)throw new Error(r+" missing "+s);y.p.load(y.n,i(l,!0),o(s),{}),x[j]=d[s]}h=f?f.apply(d[r],x):void 0,r&&(c&&c.exports!==e&&c.exports!==d[r]?d[r]=c.exports:h===e&&v||(d[r]=h))}else r&&(d[r]=f)},requirejs=require=s=function(n,r,i,t,o){if("string"==typeof n)return a[n]?a[n](r):u(p(n,r).f);if(!n.splice){if(h=n,h.deps&&s(h.deps,h.callback),!r)return;r.splice?(n=r,r=i,i=null):n=e}return r=r||function(){},"function"==typeof i&&(i=t,t=o),t?c(e,n,r,i):setTimeout(function(){c(e,n,r,i)},4),s},s.config=function(e){return s(e)},requirejs._defined=d,define=function(e,r,i){if("string"!=typeof e)throw new Error("See almond README: incorrect module build, no module name");r.splice||(i=r,r=[]),n(d,e)||n(g,e)||(g[e]=[e,r,i])},define.amd={jQuery:!0}}();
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

BaseObject = function()
{

}

classhelper = {}

classhelper.extend = function (oClassConstructor_Base, oClassConstructor_Extend) {

    var oPrototype = new Function();
    oPrototype.prototype = oClassConstructor_Base.prototype;
    oClassConstructor_Extend.prototype = new oPrototype();
    oClassConstructor_Extend.prototype.constructor = oClassConstructor_Extend;
    oClassConstructor_Extend.prototype._super = oClassConstructor_Base
}


// =========================================================================================
// Require \Libraries\Object.js
// =========================================================================================
SchedScriptHandler = function () {
    this.bIsInitialized = false;
}

classhelper.extend(BaseObject, SchedScriptHandler);

ctx = nlapiGetContext();

SchedScriptHandler.prototype.setProgressPercent = function (percent) {
    if (!isNaN(parseFloat(percent))) {
        var roundedpercent = Math.round(parseFloat(percent) * 100) / 100;

        ctx.setPercentComplete(percent);
    }
}

SchedScriptHandler.prototype.init = function (myGovernanceThreshold, myDurationThreshold) {
    this.myGovernanceThreshold = myGovernanceThreshold || 100;
    this.myDurationThreshold = 60000 * myDurationThreshold || 60000 * 59; // 59 minutes and then reschedule

    if (isNaN(this.myDurationThreshold)) this.myDurationThreshold = 60000 * 59;

    this.oScriptStartDateTime = new Date();
    this.bIsInitialized = true;

    this.setProgressPercent(0.0);
}

SchedScriptHandler.prototype.setRecoveryPoint = function () {
    this._checkIsInitialized();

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

}

SchedScriptHandler.prototype.handleScriptRecovery = function () {

}

SchedScriptHandler.prototype.checkIfICanContinueOrRescheduleScript = function (identifier) {
    var myRemainingUnits = this._checkGovernance(identifier);
    var elapsedMilliseconds = this._checkDuration(identifier);
    if (identifier) {
        nlapiLogExecution('DEBUG', 'checkIfICanContinueOrRescheduleScript', identifier);
    }
    // nlapiLogExecution('AUDIT','checkIfICanContinueOrRescheduleScript', 'elapsed Milliseconds: ' + elapsedMilliseconds + '/' + this.myDurationThreshold + ' - Remaining Units: ' + myRemainingUnits )
}


SchedScriptHandler.prototype._checkDuration = function (identifier) {
    var oCurrentDateTime = new Date();

    var elapsedMilliseconds = oCurrentDateTime - this.oScriptStartDateTime;

    var myDurationThreshold = this.myDurationThreshold || 60000 * 59;
    this.myDurationThreshold = myDurationThreshold;
    if (elapsedMilliseconds > myDurationThreshold) {
        nlapiLogExecution('DEBUG', '_checkDuration', 'Going to yield script ' + (identifier ? '(' + identifier + ')' : '') + ' elapsedMilliseconds [' + elapsedMilliseconds + '] is greater than myDurationThreshold: ' + myDurationThreshold);

        this.yieldScript();

    }

    return elapsedMilliseconds;

}

SchedScriptHandler.prototype._checkGovernance = function (identifier) {
    var myGovernanceThreshold = this.myGovernanceThreshold || 100;
    var myRemainingUnits = nlapiGetContext().getRemainingUsage();

    if (myRemainingUnits < myGovernanceThreshold) {
        nlapiLogExecution('DEBUG', 'Going to yield script ' + (identifier ? '(' + identifier + ')' : ''), 'nlapiGetContext().getRemainingUsage() [' + nlapiGetContext().getRemainingUsage() + '] is minor than myGovernanceThreshold: ' + myGovernanceThreshold);
        this.yieldScript();

    }

    return myRemainingUnits;
}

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

}

SchedScriptHandler.prototype.handleRecoveryFailure = function (failure) {
    if (failure.reason == 'SS_MAJOR_RELEASE') throw "Major Update of NetSuite in progress, shutting down all processes";
    if (failure.reason == 'SS_CANCELLED') throw "Script Cancelled due to UI interaction";
    if (failure.reason == 'SS_EXCESSIVE_MEMORY_FOOTPRINT') {
        this.cleanUpMemory();
        this.setRecoveryPoint();
    }//avoid infinite loop
    if (failure.reason == 'SS_DISALLOWED_OBJECT_REFERENCE') throw "Could not set recovery point because of a reference to a non-recoverable object: " + failure.information;
}

SchedScriptHandler.prototype.cleanUpMemory = function () {

}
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


var getResults = function (p) {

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

    var module = {};
    module.id = 'CLU_Searches_v3.getResults';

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

var _getAllResultsFromASearch = function (oSearch, schedScriptHandler, enableLogs) {
    var oaResults = [];
    var oaTmpResults = [];
    var oResultSet = oSearch.runSearch();
    oSearch = null;

    var module = {};
    module.id = 'CLU_Searches_v3._getAllResultsFromASearch';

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


// ATTENZIONE A MODIFICHE FATTE A QUESTE FUNZIONI IN QUANTO CHIAVE PER IL PROCESSO DI NUMERAZIONE A NORMA

// fare sempre riferimento alla documentazione
// https://clustin.atlassian.net/wiki/spaces/PRDIL/pages/733904954/Numbering+events+time+line+analysis+and+exception+results+comparison

// In caso di dubbi e per confermare le scelte prese, fare riferimento ad Andrea Rivetti (arivetti@deloitte.it)

var SectionalGapValidity_Oldness_Msec = 60000; // 1 min

// questa variabile viene utilizzata per stabilire dopo quanto tempo un buco di numerazione viene reso disponibile per il recupero
// serve per scongiurare la problematica di recupero di un buco di numerazione che è stato generato, ma verrà assegnato alla transazione
// che lo ha generato tra il before submit e l'after submit

var isClient = (typeof nlapiLoadFile == 'undefined');

// questa funzione determina l'ultimo contatore utilizzato per questo sezionale / anno / subsidiary
var _extractSubsidiarySectionalMaxNumberDate = function (SolarYear,SectionalTypeId,SectionalId, Subsidiary, ExcludeSequenceNumberID) {
    // ***
    // TODO_AR_NUMBERING REFACTORED
    // togliere il filtro su errori, diventerà ininfluente
    var SectionalRegisterFilters = [
        new nlobjSearchFilter('custrecord_il_seqnumb_fiscalyear', null, 'equalTo', SolarYear),
        new nlobjSearchFilter('custrecord_il_seqnumb_sectional', null, 'anyOf', SectionalTypeId),
        new nlobjSearchFilter('custrecord_il_seqnumb_real_sectional', null, 'anyOf', SectionalId)
    ];

    if (ExcludeSequenceNumberID){
        SectionalRegisterFilters.push(new nlobjSearchFilter('internalid', null, 'noneOf', ExcludeSequenceNumberID));
    }

    var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');

    if (isOW){
        SectionalRegisterFilters.push(new nlobjSearchFilter('custrecord_il_seqnumb_subsidiary', null, 'anyOf', Subsidiary));
    }

    var SectionalRegisterSrc = getResults({
        ssid: 'customsearch_clu_il_seqnumb_sectionals',
        filters: SectionalRegisterFilters
    });

    return SectionalRegisterSrc;
};

var _extractSubsidiarySectionalGaps = function (SolarYear,SectionalTypeId,SectionalId,Subsidiary,CurrentDate, CurrentYear, includeFreshGaps) {
    // ***
    //nlapiLogExecution('AUDIT', '_extractSubsidiarySectionalGaps', 'Added Filters to basic search: Fix error relations for this solar year');
    var SectionalYearlyGapsFilters = [

        new nlobjSearchFilter('custrecord_il_seqnumb_fiscalyear', null, 'equalTo', SolarYear),
    ];

    var Local_includeFreshGaps = true;
    if (typeof includeFreshGaps != 'undefined'){
        Local_includeFreshGaps = includeFreshGaps;
    }

    // dopo aver deprecato il recupero automatico, tutti i i buchi devono poter essere recuperabili
    Local_includeFreshGaps = true;

    // TODO_AR_NUMBERING REFACTORED
    // togliere il ramo dell'estrai solo errori (non utilizzato da nessuna parte e rifattorizzare le chiamate alla funzione

    // TODO_AR_NUMBERING REFACTORED
    // nuova logica gestione buchi
    SectionalYearlyGapsFilters.push(new nlobjSearchFilter('custrecord_il_seqnumb_is_hole', null, 'is', 'T'));

    // valutare se rimettere questo filtro o meno (capire impatto di records esistenti in questo momento)
    // SectionalYearlyGapsFilters.push(new nlobjSearchFilter('custrecord_il_seqnumb_isanerror', null, 'is', 'F'));

    if (CurrentDate){

        if (typeof CurrentDate == 'object'){
            CurrentDate = nlapiDateToString(CurrentDate);
        }

        SectionalYearlyGapsFilters.push(new nlobjSearchFilter('custrecord_il_seqnumb_date', null, 'on', CurrentDate));

    } else {
        if (CurrentYear){

            var FirstDayOfYear = nlapiDateToString(new Date(CurrentYear,0,1));
            var LastDayOfYear = nlapiDateToString(new Date(CurrentYear,11,31));

            SectionalYearlyGapsFilters.push(new nlobjSearchFilter('custrecord_il_seqnumb_date', null, 'within', [FirstDayOfYear,LastDayOfYear]));
        }
    }
    if (SectionalTypeId){
        SectionalYearlyGapsFilters.push(new nlobjSearchFilter('custrecord_il_seqnumb_sectional', null, 'anyOf', SectionalTypeId));
    }

    if (SectionalId){
        SectionalYearlyGapsFilters.push(new nlobjSearchFilter('custrecord_il_seqnumb_real_sectional', null, 'anyOf', SectionalId));
    }



    var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');

    if (isOW){
        SectionalYearlyGapsFilters.push(new nlobjSearchFilter('custrecord_il_seqnumb_subsidiary', null, 'anyOf', Subsidiary));
    }

    // TODO_AR_NUMBERING REFACTORED
    // gestire il concetto di custrecord_il_seqnumb_usable insieme alla "freschezza".
    // quelli identificati in questo modo, sono sempre stati identificati dal nostro script a seguito di eliminazione di una transazione
    // quindi possono sempre essere riutilizzati a prescindere dalla "freschezza"

    // vengono estratti tutti i numeri di sequenza corrispondenti ai gruppi (riferimento documentazione):
    // 5 Buco numerazione temporaneo, reale o orfano

    // 5.1 Temporaneo: è appena stato generato e la transazione è in corso di salvataggio
    // 5.2 Reale: è stato creato a seguito dell'eliminazione di una transazione
    // 5.3 Orfano: è stato generato e la transazione non è stata salvata correttamente

    // 6 Numero di sequenza mascherato da buco numerazione (finto buco numerazione)
    // La transazione è stata salvata ma un errore non ha permesso al nostro script AFT SUB di terminare
    // questo gruppo è da escludere tramite ricerca successiva
    var SectionalYearlyGapsSrc = getResults({
        ssid: 'customsearch_clu_il_seqnumb_basic',
        filters: SectionalYearlyGapsFilters
    });

    AuditGapRelated('found ' + SectionalYearlyGapsSrc.length + ' generic gaps');

    // scorriamo tutti i buchi di numerazione per escludere i buchi di tipo 5.1
    // confrontando la data di numerazione con la data attuale e tenendo solo quelli più vecchi di n millisecondi (SectionalGapValidity_Oldness_Msec)
    var recordCreationDate, recordCreationDate_AsInt;
    var currentDateTime_AsInt = new Date().getTime();

    var SectionalYearlyGapsSrc_OlderEnough = [];
    var SectionalYearlyGapsSrc_Fresh = [];
    var currentGap;
    for (var iCountSectionalYearlyGaps = 0; iCountSectionalYearlyGaps < SectionalYearlyGapsSrc.length; iCountSectionalYearlyGaps++) {
        currentGap = SectionalYearlyGapsSrc[iCountSectionalYearlyGaps];

        recordCreationDate = nlapiStringToDate(currentGap.created);
        recordCreationDate_AsInt = recordCreationDate.getTime();

        // TODO_AR_NUMBERING REFACTORED
        // se è esplicitamente marcato come riusabile, allora non conta quanto sia vecchio

        // TODO_AR_NUMBERING REFACTORING
        // controllare anche il last modified, per escludere buchi troppo "freschi" nel momento del recupero di un buco, poi fare un update qualunque
        // meglio su un field che esplicitamente memorizza la datime di "prenotazione" e fa cambiare il last modified

        //DebugGapRelated('Local_includeFreshGaps:' + Local_includeFreshGaps + ' currentDateTime_AsInt ' + currentDateTime_AsInt + ' recordCreationDate_AsInt: ' + recordCreationDate_AsInt + ' current gap is explicitily usable: ' + (currentGap.custrecord_il_seqnumb_usable == 'T') + ' current gap is older enough: ' + (currentDateTime_AsInt> (recordCreationDate_AsInt + SectionalGapValidity_Oldness_Msec)));

        if ((currentDateTime_AsInt > (recordCreationDate_AsInt + SectionalGapValidity_Oldness_Msec)) || Local_includeFreshGaps){
            SectionalYearlyGapsSrc_OlderEnough.push(currentGap);
        } else {
            SectionalYearlyGapsSrc_Fresh.push(currentGap);
        }
    }

    AuditGapRelated('found ' + SectionalYearlyGapsSrc_OlderEnough.length + ' older enough gaps');
    AuditGapRelated('found ' + SectionalYearlyGapsSrc_Fresh.length + ' fresh gaps');

    // una volta scremati i buchi di numerazione "troppo giovani" determiniamo gli ID dei buchi estratti per capire se ci sia
    // qualche transazione che li referenzia in modo da escludere i finti buchi di numerazione, ovvero numeri di sequenza di tipo 6

    var currentOlderEnoughGap;
    var ValidGapsIds = [];
    for (var iCountSectionalYearlyValidGaps = 0; iCountSectionalYearlyValidGaps < SectionalYearlyGapsSrc_OlderEnough.length; iCountSectionalYearlyValidGaps++) {
        currentOlderEnoughGap = SectionalYearlyGapsSrc_OlderEnough[iCountSectionalYearlyValidGaps];
        ValidGapsIds.push(currentOlderEnoughGap.id)
    }

    var SectionalYearlyGapsSrc_OlderEnough_NotReferredFromTransactions = [];

    var TransactionsReferringHolesFilters = [];

    // aggiungo il filtro contenente tutti gli ID dei buchi estratti
    if (ValidGapsIds.length > 0){
        TransactionsReferringHolesFilters.push(new nlobjSearchFilter('custbody_clu_il_sequence_number', null, 'anyOf', ValidGapsIds));

        // estraggo le transazioni che puntano ad uno dei buchi estratti, per escludere i finti buchi di numerazione
        var TransactionsReferringHoles = getResults({
            ssid: 'customsearch_clu_il_tran_rel_to_seqnumb',
            filters: TransactionsReferringHolesFilters
        });

        AuditGapRelated('found ' + TransactionsReferringHoles.length + ' transactions related to extracted gaps');

        // indicizzo le transazioni che referenziano un sequence number (finto buco) per l'ID del sequence number che referenziano
        var TransactionsReferringHoles_IndexBySeqNumberId = _.indexBy(TransactionsReferringHoles, 'custbody_clu_il_sequence_number');
        var currentOlderEnoughGap_ID;

        // per tutti i buchi di numerazione validi (abbastanza vecchi)
        for (var iCountSectionalYearlyValidGaps = 0; iCountSectionalYearlyValidGaps < SectionalYearlyGapsSrc_OlderEnough.length; iCountSectionalYearlyValidGaps++) {
            currentOlderEnoughGap = SectionalYearlyGapsSrc_OlderEnough[iCountSectionalYearlyValidGaps];
            currentOlderEnoughGap_ID = currentOlderEnoughGap.id;

            // includo solo quelli non referenziati da una transazione (perchè se sono referenziati, allora significa che sono finti buchi numerazione)
            if (typeof TransactionsReferringHoles_IndexBySeqNumberId[currentOlderEnoughGap_ID] == 'undefined'){
                SectionalYearlyGapsSrc_OlderEnough_NotReferredFromTransactions.push(currentOlderEnoughGap);
            }
        }

        AuditGapRelated('returning ' + SectionalYearlyGapsSrc_OlderEnough_NotReferredFromTransactions.length + ' gaps not referred from transactions');

        return SectionalYearlyGapsSrc_OlderEnough_NotReferredFromTransactions;
    } else {

        AuditGapRelated('no valid gaps, returning SectionalYearlyGapsSrc_OlderEnough, length: ' + SectionalYearlyGapsSrc_OlderEnough.length);

        return SectionalYearlyGapsSrc_OlderEnough;
    }


};

var AuditGapRelated = function(logMessage){

    if (!isClient){
        nlapiLogExecution('AUDIT', 'core gap', logMessage)
    }

};

var DebugGapRelated = function(logMessage){

    if (!isClient){
        nlapiLogExecution('DEBUG', 'core gap', logMessage)
    }

};
var LogIfNotClient = function(logLevel, logTitle, logMessage){

    if (!isClient){
        nlapiLogExecution(logLevel, logTitle, logMessage)
    }

};
define('CLU_Searches_v2', ['module'],
    function (module) {

        var _getAllResultsFromASearch = function (oSearch, schedScriptHandler, enableLogs) {
            var oaResults = [];
            var oaTmpResults = [];
            var oResultSet = oSearch.runSearch();

            var nTotPagineEstratte = 0;
            do
            {
                if (enableLogs) {
                    nlapiLogExecution('AUDIT', module.id + ' - [_getAllResultsFromASearch]', 'Start Getting results for page: ' + nTotPagineEstratte);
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
                    nlapiLogExecution('AUDIT', module.id + ' - [_getAllResultsFromASearch]', 'End, got results for page: ' + nTotPagineEstratte);
                }
            }
            while (oaTmpResults.length >= 1000);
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
                    enableLogs = p.enableLogs || false;
            } else {
                throw 'function _getResults error: no object parameter has been defined'
            }
            if (enableLogs) {
                nlapiLogExecution('DEBUG', module.id + ' - [_getResults]', 'parameters: ' + JSON.stringify(p));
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
                    nlapiLogExecution(logLevel, module.id + ' - [_getResults]', 'Loading searchid: ' + searchid);
                    Srch = nlapiLoadSearch(recordtype, searchid);
                } else {
                    nlapiLogExecution(logLevel, module.id + ' - [_getResults]', 'Creating searchid: ' + recordtype);
                    Srch = nlapiCreateSearch(recordtype, SearchFilters, null)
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
                nlapiLogExecution('AUDIT', module.id + ' - [_getResults]', 'End MappedRecord.length: ' + mappedRecords.length);
            }

            return mappedRecords;
        };

        return {
            getResults: _getResults,
            getAllResultsFromASearch: _getAllResultsFromASearch
        }
    });
define('CLU_Periods_utils_v2', ['module', 'CLU_Searches_v2'],
    function (module, Searches) {

        var _getPeriodByName = function(periodName, periodType){
            if (typeof periodName == 'undefined') {
                throw 'you must specify "periodName" parameter'
            }
            if (typeof periodType == 'undefined') {
                throw 'you must specify "periodType" parameter'
            }
            var Filters = [new nlobjSearchFilter('periodname', null, 'is', periodName)];
            var Columns = [
                {name: 'startdate'},
                {name: 'enddate'},
                {name: 'periodname'},
                {name: 'isquarter'},
                {name: 'isyear'},
                {name: 'isadjust'},
                {name: 'parent'}
            ];
            var Periods = Searches.getResults({
                rectype: periodType,
                filters: Filters,
                cols: Columns
            });

            return Periods[0];
        };

        var _getDateRange = function (options) {
            var periods = _list(options);

            var PeriodDateRanges = {};

            _.each(periods, function (Period, PeriodId) {
                PeriodDateRanges[Period.id] = {};
                PeriodDateRanges[Period.id].startdate = Period.startdate;
                PeriodDateRanges[Period.id].enddate = Period.enddate;
                PeriodDateRanges[Period.id].filter = Period.filter;
            });

            return PeriodDateRanges;

        };

        var _list = function (options) {
            if (typeof options.type == 'undefined') {
                throw 'you must specify "type" parameter; ["taxperiod" or "accountingperiod"]';
            }

            if (options.type != 'taxperiod' && options.type != 'accountingperiod') {
                throw '"type" parameter must contain ["taxperiod" or "accountingperiod"] value';
            }

            var Filters = [];
            if (typeof options.periodsIds != 'undefined') {
                Filters.push(new nlobjSearchFilter('internalid', null, 'anyOf', options.periodsIds));
            }

            if (typeof options.periodName != 'undefined') {
                Filters.push(new nlobjSearchFilter('periodname', null, 'is', options.periodName));
            }

            if (typeof options.datefrom != 'undefined' && typeof options.dateto != 'undefined') {
                if(options.getInclusivePeriods) {
                    //cerca i periodi che includono il range di date
                    Filters.push(new nlobjSearchFilter('enddate', null, 'onorafter', nlapiDateToString(options.datefrom)));
                    Filters.push(new nlobjSearchFilter('startdate', null, 'onorbefore', nlapiDateToString(options.dateto)));
                } else {
                    //cerca i periodi che sono inclusi dal range di date
                    Filters.push(new nlobjSearchFilter('startdate', null, 'onorafter', nlapiDateToString(options.datefrom)));
                    Filters.push(new nlobjSearchFilter('enddate', null, 'onorbefore', nlapiDateToString(options.dateto)));
                }
            }

            if (typeof options.date != 'undefined') {
                Filters.push(new nlobjSearchFilter('startdate', null, 'onorbefore', nlapiDateToString(options.date)));
                Filters.push(new nlobjSearchFilter('enddate', null, 'onorafter', nlapiDateToString(options.date)));
            }

            var ctx = nlapiGetContext();
            if (ctx.getSetting('FEATURE', 'multiplecalendars') == 'T') {
                var fiscalCalendar;
                if (ctx.getSetting('FEATURE', 'SUBSIDIARIES') != 'T') {
                    fiscalCalendar = nlapiLoadConfiguration('companyinformation').getFieldValue('fiscalcalendar');
                } else {
                    var workingSubsidiary = ctx.getSubsidiary();

                    if (typeof options.subsidiary != 'undefined') {
                        workingSubsidiary = options.subsidiary;
                    }

                    fiscalCalendar = nlapiLookupField('subsidiary', workingSubsidiary, 'fiscalcalendar');
                }

                if (fiscalCalendar) {
                    Filters.push(new nlobjSearchFilter('fiscalcalendar', null, 'is', fiscalCalendar));
                }
            }

            var Columns = [
                {name: 'startdate'},
                {name: 'enddate'},
                {name: 'periodname'},
                {name: 'isquarter'},
                {name: 'isyear'},
                {name: 'isadjust'},
                {name: 'parent'}
            ];

            if (ctx.getSetting('FEATURE', 'multiplecalendars') == 'T') {
                Columns.push({name: 'fiscalcalendar'})
            }

            if (options.type == 'taxperiod') {
                var Periods = Searches.getResults({
                    rectype: 'taxperiod',
                    filters: Filters,
                    cols: Columns
                });
            } else {
                var Periods = Searches.getResults({
                    rectype: 'accountingperiod',
                    filters: Filters,
                    cols: Columns
                });
            }

            _.each(Periods, function (Period, PeriodIndex) {
                var startDate = Period.startdate;
                var endDate = Period.enddate;

                Period.dStartDate = nlapiStringToDate(startDate);
                Period.dEndDate = nlapiStringToDate(endDate);

                Period.isadjust = Period.isadjust == 'T';
                Period.isquarter = Period.isquarter == 'T';
                Period.isyear = Period.isyear == 'T';

                Period.filter = [startDate, endDate]
            });

            if (typeof options.groupBy != 'undefined') {
                return _.groupBy(Periods, options.groupBy);
            } else {
                if (typeof options.orderByFunction != 'undefined') {
                    return options.orderByFunction(Periods)
                }
            }

            return Periods;

        };

        return {
            list: _list,
            getDateRange: _getDateRange,
            getPeriodByName:_getPeriodByName
        }
    });
define('CLU_JSONUtils_v1', ['module'], function (module) {

    function copyObj(obj) {
        return JSON.parse(JSON.stringify(obj));
    }

    function getKey(index) {
        var charIndex = parseInt(index / 26);
        var prefix = charIndex > 0 ? getKey(charIndex - 1) : '';
        return prefix + String.fromCharCode(97 + (index - (26 * charIndex)))
    }

    function _unzip(obj, keyMap) {
        var retObj = {};
        var self = this;

        _.each(obj, function (value, key) {
            if (Array.isArray(value)) {
                retObj[keyMap[key]] = copyObj(value);
                _.each(value, function (element, index) {
                    if (typeof element === 'object') {
                        retObj[keyMap[key]][index] = self.unzip(value, keyMap);
                    }
                });
            } else if (typeof value === 'object') {
                if (keyMap[key]) {
                    retObj[keyMap[key]] = self.unzip(value, keyMap);
                } else {
                    retObj = self.unzip(value, keyMap);
                }
            } else if (key) {
                retObj[keyMap[key]] = value;
            }
        });
        return retObj;
    }

    var keyIndex;

    function _zip(obj, keyMap) {
        if (!keyMap) {
            keyMap = {};
            keyIndex = 0;
        }
        var retObj = {};
        _.each(obj, function (value, key) {
            if (Array.isArray(value)) {
                keyMap[key] = keyMap[key] ? keyMap[key] : getKey(keyIndex++);
                retObj[keyMap[key]] = copyObj(value);
                _.each(value, function (element, index) {
                    if (typeof element === 'object') {
                        retObj[keyMap[key]][index] = _zip(element, keyMap).obj;
                        keyIndex++;
                    }
                });
            } else if (typeof value === 'object') {
                keyMap[key] = keyMap[key] ? keyMap[key] : getKey(keyIndex++);
                retObj[keyMap[key]] = _zip(value, keyMap).obj;
            } else if (key) {
                keyMap[key] = keyMap[key] ? keyMap[key] : getKey(keyIndex++);
                retObj[keyMap[key]] = value;
            }
        });
        return {
            obj: retObj,
            map: keyMap
        };
    }

    return {
        zip: _zip,
        unzip: _unzip
    };
});
define('CLU_Cache_v2', ['CLU_Searches_v3', 'CLU_Periods_utils_v2', 'CLU_JSONUtils_v1', 'module'],
    function (Search, Periods, JSONUtils, module) {

        var _getCachedFileSystem = function (schedScriptHandler) {
            var filters,
                folderId;

            filters = [];
            if (nlapiGetContext().getCompany() == 'TSTDRV1191966') {
                filters.push(new nlobjSearchFilter('name', null, 'is', 'CLU_DEV_CACHE'))
            } else {
                filters.push(new nlobjSearchFilter('name', null, 'is', 'CLU_Cache'))
            }

            if (typeof schedScriptHandler != 'undefined') {
                schedScriptHandler.checkIfICanContinueOrRescheduleScript()
            }
            var cacheFolderFiles = Search.getResults({
                ssid: 'customsearch_clu_il_cache_folder_files',
                filters: filters
            });
            folderId = _.uniq(_.pluck(cacheFolderFiles, 'id'));
            if (folderId.length == 0) {
                throw 'Found 0 occurrencies of folder CLU_Cache, an error as occurred during last installation, please contact support'
            }

            if (folderId.length > 1) {
                throw 'Found multiple occurrencies ' + cacheFolderFiles.length + ' of folder CLU_Cache, an error as occurred during last installation, please contact support'
            }

            var cacheFolder = {};
            cacheFolder.folderId = folderId[0];
            cacheFolder.files = [];

            _.each(cacheFolderFiles, function (cacheFolderFile) {
                if (cacheFolderFile.file_internalid) {
                    cacheFolder.files.push(cacheFolderFile)
                }
            });
            return cacheFolder;
        };

        var _getCachedFileIds = function (cachedFS, fileName) {
            return _.pluck(_.filter(cachedFS.files, function (file) {
                return file.file_name.indexOf(fileName + '-') == 0;
            }), 'file_internalid');
        };

        var _getFileName = function (flowId, subsidiaryId, periodId) {
            return flowId + '_' + subsidiaryId + '_' + periodId;
        };

        //todo fare un modulo general purpose?
        var _saveFile = function (refreshedData, fileName, cachedFS, schedScriptHandler) {

            nlapiLogExecution('AUDIT', '_saveFile', 'fileName: ' + fileName);

            var fileIds,
                folderId,
                refreshedString,
                chunk_msgs,
                hop,
                start,
                file,
                fileId;

            if (typeof schedScriptHandler != 'undefined') {
                schedScriptHandler.checkIfICanContinueOrRescheduleScript()
            }
            fileIds = _getCachedFileIds(cachedFS, fileName);
            folderId = cachedFS.folderId;

            refreshedString = JSON.stringify(refreshedData);
            chunk_msgs = [];
            hop = 10000000;
            start = 0;
            do {
                chunk_msgs.push(refreshedString.slice(start, start += hop));
            } while (start < refreshedString.length);

            _.each(chunk_msgs, function (chunk, index) {
                file = nlapiCreateFile(fileName + '-' + (index + 1), 'PLAINTEXT', chunk);
                file.setEncoding('UTF-8');
                file.setFolder(folderId);
                fileId = nlapiSubmitFile(file);
                fileIds = _.without(fileIds, fileId.toString());
                nlapiLogExecution('DEBUG', module.id, 'Submitted cache file: ' + fileName + '-' + (index + 1));
            });

            _.each(fileIds, function (id) {
                if (typeof schedScriptHandler != 'undefined') {
                    schedScriptHandler.checkIfICanContinueOrRescheduleScript()
                }
                nlapiDeleteFile(id);
                nlapiLogExecution('DEBUG', module.id, 'Deleted cache file with internalid ' + id);
            });
        };

        var _getKeysToBeRemoved = function (cachedData, lastCached, searchId, schedScriptHandler) {
            //BULLET_POINT gestione record eliminati
            var deletedRecords,
                heavyRealignRequired,
                keysToBeRemoved,
                cachedInternalIds,
                missingIds;

            if (typeof schedScriptHandler != 'undefined') {
                schedScriptHandler.checkIfICanContinueOrRescheduleScript()
            }
            deletedRecords = Search.getResults({
                rectype: 'DeletedRecord',
                ssid: 'customsearch_clu_il_cache_deletedrecord',
                filters: [new nlobjSearchFilter('deleteddate', null, 'onorafter', nlapiDateToString(lastCached, 'datetime'))]
            });

            nlapiLogExecution('DEBUG', module.id + '_deletedRecord', 'deletedRecords length ' + deletedRecords.length);

            //heavyRealignRequired = false;
            var CachedRecordType, DeletedRecordType, CachedTranId, DeletedTranId;
            if (deletedRecords.length > 0) {
                var deletedIds = [];
                heavyRealignRequired = _.some(deletedRecords, function (deletedRec) { // _.some == _.each with break (return true)
                    var TranLogIdentifier = deletedRec.name;
                    var lines = _.filter(cachedData, function (line) {

                        CachedRecordType = line['recordType'];
                        CachedTranId = line['tranid'];
                        DeletedRecordType = deletedRec.recordtype;
                        DeletedTranId = deletedRec.name.slice(deletedRec.name.indexOf('#') + 1);

                        if (DeletedRecordType) {
                            DeletedRecordType = DeletedRecordType.toLowerCase().replace(/\s/g, '');
                        }

                        if (CachedRecordType) {
                            CachedRecordType = CachedRecordType.toLowerCase().replace(/\s/g, '');
                        }

                        // nlapiLogExecution('DEBUG', module.id + '_' + TranLogIdentifier + '_deletedRecord', 'CachedRecordType: ' + CachedRecordType
                        //     + ' == DeletedRecordType: ' + DeletedRecordType + ' --- CachedTranId: ' +CachedTranId + '== DeletedTranId' +DeletedTranId );

                        return CachedRecordType == DeletedRecordType && line['tranid'] == deletedRec.name.slice(deletedRec.name.indexOf('#') + 1); //todo dynamic field names
                    });
                    //nlapiLogExecution('DEBUG', module.id + '_' + TranLogIdentifier + '_deletedRecord', 'lines: ' + JSON.stringify(lines));

                    var delInternalids = _.uniq(_.pluck(lines, 'id'));
                    //nlapiLogExecution('DEBUG', module.id + '_deletedRecord', 'Found delInternalids: ' + JSON.stringify(delInternalids));
                    if (delInternalids.length == 1) {
                        deletedIds.push(delInternalids[0]);
                        //nlapiLogExecution('DEBUG', module.id + '_' + TranLogIdentifier + '_deletedRecord', 'Found deleted record ' + deletedRec);
                    } else if (delInternalids.length > 1) {
                        //nlapiLogExecution('AUDIT', module.id + '_' + TranLogIdentifier + '_deletedRecord', 'Found ' + delInternalids.length + ' internalids for deleted record ' + deletedRec + '. Heavy cache realignment required.');
                        return true;
                    } else {
                        //nlapiLogExecution('DEBUG', module.id + '_' + TranLogIdentifier + '_deletedRecord', 'No internalid found for deleted record ' +  JSON.stringify(deletedRec));
                    }
                });
                if (!heavyRealignRequired) {

                    keysToBeRemoved = _.filter(_.keys(cachedData), function (key) {
                        return _.contains(deletedIds, key.split('_')[0]);
                    });

                    //nlapiLogExecution('DEBUG', module.id + '_deletedRecord', 'Found keysToBeRemoved (!heavyRealignRequired): ' + JSON.stringify(keysToBeRemoved));
                } else {
                    cachedInternalIds = _.uniq(_.pluck(cachedData, 'id'));
                    if (cachedInternalIds.length > 0) {
                        var chunk_ids = [];
                        var hop = 1000;
                        var start = 0;
                        do {
                            chunk_ids.push(cachedInternalIds.slice(start, start += hop));
                        } while (start < cachedInternalIds.length);

                        var missingIdsChunk = [];
                        var missingIdSrcRes;
                        _.each(chunk_ids, function (ids) {
                            if (typeof schedScriptHandler != 'undefined') {
                                schedScriptHandler.checkIfICanContinueOrRescheduleScript()
                            }
                            missingIdSrcRes = Search.getResults({
                                ssid: searchId,
                                filters: [new nlobjSearchFilter('internalid', null, 'anyof', ids)]
                            });
                            missingIdsChunk.push(_.uniq(_.pluck(missingIdSrcRes, 'internalid')));
                            missingIdSrcRes = null;
                        });

                        missingIds = _.difference(cachedInternalIds, _.uniq(missingIdsChunk));

                        nlapiLogExecution('DEBUG', module.id, 'Found ' + missingIds.length + ' missing internalids');
                        keysToBeRemoved = _.filter(_.keys(cachedData), function (key) {
                            return _.contains(missingIds, key.split('_')[0]);//todo per adesso funziona solo se l'internalid è la prima parte della chiave
                        });

                        //nlapiLogExecution('DEBUG', module.id + '_deletedRecord', 'Found keysToBeRemoved (heavyRealignRequired): ' + JSON.stringify(keysToBeRemoved));
                    }
                }
            }
            return keysToBeRemoved;
        };

        var _getConfig = function (flowId) {
            var config;

            config = Search.getResults({
                rectype: 'customrecord_clu_il_cacheconfig',
                filters: [new nlobjSearchFilter('name', null, 'is', flowId)],
                cols: [
                    {name: 'custrecord_clu_il_cache_periodtype'},
                    {name: 'custrecord_clu_il_cache_savedsearchid'},
                    {name: 'custrecord_clu_il_cache_sslabelsmap'},
                    {name: 'custrecord_clu_il_cache_indexbyfields'},
                    {name: 'custrecord_clu_il_cache_periodslastcache'}
                ]
            });

            if (config.length != 1) {
                throw 'Invalid Cache configuration: found ' + config.length + ' configuration records with name "' + flowId + '"';
            }

            config = config[0];
            return {
                periodsType: config.custrecord_clu_il_cache_periodtype,
                searchId: config.custrecord_clu_il_cache_savedsearchid,
                savedSearchLabelsMap: config.custrecord_clu_il_cache_sslabelsmap ? JSON.parse(config.custrecord_clu_il_cache_sslabelsmap) : [],
                indexByFields: config.custrecord_clu_il_cache_indexbyfields ? JSON.parse(config.custrecord_clu_il_cache_indexbyfields) : [],
                configId: config.id,
                periodsLastCached: config.custrecord_clu_il_cache_periodslastcache ? JSON.parse(config.custrecord_clu_il_cache_periodslastcache) : {}
            }
        };

        var _runSearch = function (options, schedScriptHandler) {
            var searchId,
                savedSearchLabelsMap,
                indexByFields,
                periodsIds,
                periodsType,
                subsidiary,
                periodLastCachedDate,

                periodsData,
                searchFilters,
                periodDateRange,
                searchRes,
                indexedSearchRes,
                entryKey,
                isOW;

            searchId = options.searchId;
            savedSearchLabelsMap = options.savedSearchLabelsMap;
            indexByFields = options.indexByFields;
            periodsIds = (typeof options.periodsIds == 'string' || typeof options.periodsIds == 'number') ? [options.periodsIds] : options.periodsIds;
            periodsType = options.periodsType;
            subsidiary = options.subsidiary;
            periodLastCachedDate = options.periodLastCachedDate;

            periodsData = {};

            periodDateRange = Periods.getDateRange({periodsIds: periodsIds, type: periodsType});

            isOW = nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T';
            _.each(periodsIds, function (periodId) {
                try {
                    searchFilters = [
                        new nlobjSearchFilter('trandate', null, 'within', periodDateRange[periodId].filter)
                    ];
                } catch (exc) {
                    nlapiLogExecution('ERROR', 'filter bug', 'periodDateRange: ' + JSON.stringify(periodDateRange));
                    nlapiLogExecution('ERROR', 'filter bug', 'periodId: ' + periodId);
                    nlapiLogExecution('ERROR', 'filter bug', 'periodsIds: ' + JSON.stringify(periodsIds));
                    nlapiLogExecution('ERROR', 'filter bug', 'periodsType: ' + periodsType);
                    nlapiLogExecution('ERROR', 'filter bug', 'typeof options.periodsIds: ' + typeof options.periodsIds);
                    nlapiLogExecution('ERROR', 'filter bug', 'typeof periodsIds: ' + typeof periodsIds);
                    nlapiLogExecution('ERROR', 'filter bug', 'exc: ' + exc.toString());

                }
                if (isOW) {
                    searchFilters.push(new nlobjSearchFilter('subsidiary', null, 'is', subsidiary))
                }
                if (periodLastCachedDate) {
                    searchFilters.push(new nlobjSearchFilter('lastmodifieddate', null, 'onorafter', nlapiDateToString(periodLastCachedDate)));
                }

                if (typeof schedScriptHandler != 'undefined') {
                    schedScriptHandler.checkIfICanContinueOrRescheduleScript()
                }
                searchRes = Search.getResults({
                    ssid: searchId,
                    filters: searchFilters,
                    formulafields: savedSearchLabelsMap
                });

                indexedSearchRes = _.indexBy(searchRes, function (entry) {
                    entryKey = [];
                    _.each(indexByFields, function (field) {
                        entryKey.push(entry[field])
                    });
                    return entryKey.join('_')
                });

                periodsData[periodId] = _.map(indexedSearchRes, function (tran) {
                    return tran
                });
            });
            return periodsData;
        };

        var _refresh = function (params) {
            //TODO logging and error handling e controllo parametri in arrivo
            var config,
                flowId,
                subsidiary,
                periodsIds,
                searchId,
                savedSearchLabelsMap,
                periodsLastCached,
                periodLastCachedDate,
                indexByFields,
                periodsType,
                configId,
                periodDateRange,
                searchFilters,
                schedScriptHandler,
                indexedSearchRes,
                cachedPeriodsData,
                keysToBeRemoved,
                entryKey,
                refreshedPeriodsData,
                fileName,
                cachedFS,
                searchExecutionTimestamp,
                matchingConfig,
                doNotUseCache;

            flowId = params.flowId;
            subsidiary = params.subsidiary;
            periodsIds = typeof params.periodsIds == 'string' || typeof params.periodsIds == 'number' ? [params.periodsIds] : params.periodsIds;
            matchingConfig = params.matchingConfig;
            doNotUseCache = params.doNotUseCache;
            schedScriptHandler = params.schedScriptHandler;


            nlapiLogExecution('AUDIT',' core cache refresh', 'Going to _getConfig');

            config = _getConfig(flowId);

            periodsType = config.periodsType;
            searchId = config.searchId;
            savedSearchLabelsMap = config.savedSearchLabelsMap;
            indexByFields = config.indexByFields;
            configId = config.configId;

            if (typeof schedScriptHandler != 'undefined') {
                schedScriptHandler.checkIfICanContinueOrRescheduleScript()
            }
            var configRec = nlapiLoadRecord('customrecord_clu_il_cacheconfig', configId);

            periodsLastCached = configRec.getFieldValue('custrecord_clu_il_cache_periodslastcache');
            if (periodsLastCached) {
                periodsLastCached = JSON.parse(periodsLastCached);
            }else{
                periodsLastCached = {};
            }

            if (typeof schedScriptHandler != 'undefined') {
                schedScriptHandler.checkIfICanContinueOrRescheduleScript()
            }

            nlapiLogExecution('AUDIT', 'core cache refresh', 'Going to getDateRange');

            periodDateRange = Periods.getDateRange({periodsIds: periodsIds, type: periodsType});

            if (doNotUseCache) {

                nlapiLogExecution('AUDIT', 'core cache refresh', 'Going to _runSearch');

                refreshedPeriodsData = _runSearch({
                    searchId: searchId,
                    savedSearchLabelsMap: savedSearchLabelsMap,
                    indexByFields: indexByFields,
                    periodsIds: periodsIds,
                    periodsType: periodsType,
                    subsidiary: subsidiary
                }, schedScriptHandler);
            } else {

                nlapiLogExecution('AUDIT', 'core cache refresh', 'Going to _getCachedFileSystem');

                cachedFS = _getCachedFileSystem(schedScriptHandler);

                if (typeof schedScriptHandler != 'undefined') {
                    schedScriptHandler.checkIfICanContinueOrRescheduleScript()
                }

                nlapiLogExecution('AUDIT', 'core cache refresh', 'Going to _get');

                cachedPeriodsData = _get({
                    flowId: flowId,
                    subsidiary: subsidiary,
                    periodsIds: periodsIds,
                    doNotUseCache: doNotUseCache,
                    schedScriptHandler: schedScriptHandler
                });

                refreshedPeriodsData = {};
                _.each(cachedPeriodsData, function (cachedPeriod, periodId) {
                    if (typeof periodDateRange[periodId] != 'undefined') {
                        if (typeof schedScriptHandler != 'undefined') {
                            schedScriptHandler.checkIfICanContinueOrRescheduleScript()
                        }
                        nlapiLogExecution('AUDIT', 'core cache refresh', 'Going to _getFileName');
                        fileName = _getFileName(flowId, subsidiary, periodId);
                        nlapiLogExecution('AUDIT', 'core cache refresh', 'Going to get periodsLastCached');

                        // if (periodsLastCached[fileName] && periodsLastCached[fileName].lastCached) {
                        //     periodLastCachedDate = new Date(periodsLastCached[fileName].lastCached);
                        //     periodLastCachedDate.setDate(periodLastCachedDate.getDate() - 1);
                        // } else {
                        //     periodsLastCached[fileName] = {};
                        //     cachedPeriod = {};
                        // }

                        //NO LONGER CONSIDERS THE LATEST UPDATE
                        periodsLastCached[fileName] = {};
                        cachedPeriod = {};

                        if (_.keys(cachedPeriod).length > 0) {
                            if (periodLastCachedDate) {
                                nlapiLogExecution('AUDIT', 'core cache refresh', 'Going to _getKeysToBeRemoved');
                                keysToBeRemoved = _getKeysToBeRemoved(cachedPeriod, periodLastCachedDate, searchId, schedScriptHandler);
                            }

                            //nlapiLogExecution('DEBUG', module.id + '_deletedRecord', 'keysToBeRemoved: ' + JSON.stringify(keysToBeRemoved));

                            _.each(keysToBeRemoved, function (key) {
                                cachedPeriod = _.omit(cachedPeriod, key);
                                nlapiLogExecution('DEBUG', module.id + '_deletedRecord', 'Removed line ' + key + ' from cache');
                            });
                        }
                        nlapiLogExecution('DEBUG', module.id + ' extraction filter', 'periodsIds ' + JSON.stringify(periodsIds) + ' periodsType: ' + periodsType);
                        nlapiLogExecution('DEBUG', module.id + ' extraction filter', 'periodDateRange ' + JSON.stringify(periodDateRange) + ' periodId: ' + periodId);

                        nlapiLogExecution('DEBUG', module.id + ' extraction filter', 'periodDateRange[periodId].filter: ' + periodDateRange[periodId].filter + ' subsidiary: ' + subsidiary);


                        searchFilters = [
                            new nlobjSearchFilter('trandate', null, 'within', periodDateRange[periodId].filter)
                        ];

                        var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');

                        if (isOW && subsidiary) {
                            searchFilters.push(new nlobjSearchFilter('subsidiary', null, 'is', subsidiary));
                        }

                        var searchRes = [];
                        if (periodLastCachedDate) {

                            if (matchingConfig) {
                                for (var countMatchingFields = 0; countMatchingFields < matchingConfig.length; countMatchingFields++) {

                                    var CurrentMatchingConfig = matchingConfig[countMatchingFields];
                                    if (typeof CurrentMatchingConfig.fieldId == 'undefined') {
                                        throw 'Matching config is misconfigure, fieldId parameter is mandatory for each filter' + JSON.stringify(matchingConfig)
                                    }

                                    if (typeof CurrentMatchingConfig.joinId == 'undefined') {
                                        CurrentMatchingConfig.joinId = null
                                    }

                                    //nlapiLogExecution('DEBUG', module.id + '_deletedRecord sync', 'Adding Filter CurrentMatchingConfig.fieldId: ' + CurrentMatchingConfig.fieldId + ' CurrentMatchingConfig.joinId: ' + CurrentMatchingConfig.joinId);
                                    //nlapiLogExecution('DEBUG', module.id + '_deletedRecord sync', 'periodLastCachedDate: ' + periodLastCachedDate + ' nlapiDateToString(periodLastCachedDate): ' + nlapiDateToString(periodLastCachedDate));
                                    searchFilters.push(new nlobjSearchFilter(CurrentMatchingConfig.fieldId, CurrentMatchingConfig.joinId, 'onorafter', nlapiDateToString(periodLastCachedDate)));

                                    searchExecutionTimestamp = new Date().getTime();

                                    if (typeof schedScriptHandler != 'undefined') {
                                        schedScriptHandler.checkIfICanContinueOrRescheduleScript()
                                    }

                                    nlapiLogExecution('AUDIT', 'core cache refresh', 'Going to Search.getResults for searchId: ' + searchId);
                                    searchRes = searchRes.concat(Search.getResults({
                                        ssid: searchId,
                                        filters: searchFilters,
                                        formulafields: savedSearchLabelsMap
                                    }));

                                    //nlapiLogExecution('AUDIT', module.id + '_deletedRecord sync', 'Got result number (custom filter): ' + searchRes.length);

                                }
                            } else {
                                searchFilters.push(new nlobjSearchFilter('lastmodifieddate', null, 'onorafter', nlapiDateToString(periodLastCachedDate)));

                                searchExecutionTimestamp = new Date().getTime();

                                if (typeof schedScriptHandler != 'undefined') {
                                    schedScriptHandler.checkIfICanContinueOrRescheduleScript()
                                }
                                searchRes = Search.getResults({
                                    ssid: searchId,
                                    filters: searchFilters,
                                    formulafields: savedSearchLabelsMap
                                });

                                //nlapiLogExecution('AUDIT', module.id + '_deletedRecord sync', 'Got result number (default tran filter): ' + searchRes.length);
                            }
                        } else {
                            searchExecutionTimestamp = new Date().getTime();

                            if (typeof schedScriptHandler != 'undefined') {
                                schedScriptHandler.checkIfICanContinueOrRescheduleScript()
                            }

                            nlapiLogExecution('AUDIT', 'core cache refresh', 'Going to getResults for searchId (no cached): ' + searchId);

                            searchRes = Search.getResults({
                                ssid: searchId,
                                filters: searchFilters,
                                formulafields: savedSearchLabelsMap,
                                schedScriptHandler: schedScriptHandler
                            });

                            //nlapiLogExecution('AUDIT', module.id + '_deletedRecord sync', 'Got result number (default tran filter): ' + searchRes.length);
                        }

                        searchRes = _.uniq(searchRes, function (Result) {
                            return Result.id;
                        });


                        if (searchRes.length > 0) {
                            if (typeof schedScriptHandler != 'undefined') {
                                schedScriptHandler.checkIfICanContinueOrRescheduleScript()
                            }
                            //BULLET_POINT gestione casi di cambio data e periodo (1040)
                            var internalIds =_.uniq(_.pluck(searchRes, 'id'));
                            nlapiLogExecution('AUDIT', '[BULLET_POINT] core cache refresh', 'internalIds: ' + internalIds.length);

                            var transactionThatHaveChangedPostingPeriod = [];
                           if (internalIds.length > 0) {
                                var chunk_ids = [];
                                var hop = 1000;
                                var start = 0;
                                do {
                                    chunk_ids.push(internalIds.slice(start, start += hop));
                                } while (start < internalIds.length);
                                nlapiLogExecution('AUDIT', '[BULLET_POINT] core cache refresh chunk_ids', 'going to run search for chunk_ids.length: ' + chunk_ids.length);
                                _.each(chunk_ids, function (ids) {
                                    nlapiLogExecution('AUDIT', '[BULLET_POINT] core cache refresh ids', 'going to run search for ids.length: ' + ids.length);
                                    if (typeof schedScriptHandler != 'undefined') {
                                        schedScriptHandler.checkIfICanContinueOrRescheduleScript()
                                    }
                                    var transactionThatHaveChangedPostingPeriodSrcRes = Search.getResults({
                                        rectype: 'transaction',
                                        filters: [
                                            new nlobjSearchFilter('internalid', null, 'anyof', ids),
                                            new nlobjSearchFilter('mainline', null, 'is', 'T'),
                                            new nlobjSearchFilter('field', 'systemNotes', 'is', 'TRANDOC.KPERIOD'),//posting period
                                            new nlobjSearchFilter('oldvalue', 'systemNotes', 'isnotempty', null)
                                        ],
                                        cols: [{name: 'oldvalue', join: 'systemNotes'}, {name: 'date', join: 'systemNotes'}],
                                        schedScriptHandler: schedScriptHandler
                                    });
                                    nlapiLogExecution('AUDIT', '[BULLET_POINT] core cache refresh 1', 'going to run search for transactionThatHaveChangedPostingPeriodSrcRes.length: ' + transactionThatHaveChangedPostingPeriodSrcRes.length);
                                    transactionThatHaveChangedPostingPeriod = transactionThatHaveChangedPostingPeriod.concat(transactionThatHaveChangedPostingPeriodSrcRes);
                                    nlapiLogExecution('AUDIT', '[BULLET_POINT] core cache refresh 2', 'going to run search for transactionThatHaveChangedPostingPeriod.length: ' + transactionThatHaveChangedPostingPeriod.length);
                                    transactionThatHaveChangedPostingPeriodSrcRes = null;
                                });

                            }


                            if (transactionThatHaveChangedPostingPeriod.length > 0) {
                                nlapiLogExecution('AUDIT', module.id + '_deletedRecord sync', 'Found ' + transactionThatHaveChangedPostingPeriod.length + ' transaction that have changed posting period');
                                transactionThatHaveChangedPostingPeriod = _.groupBy(transactionThatHaveChangedPostingPeriod, 'id');

                                transactionThatHaveChangedPostingPeriod = _.map(transactionThatHaveChangedPostingPeriod, function (transactionRecords) {
                                    return _.max(transactionRecords, function (entry) {
                                        return nlapiStringToDate(entry.systemNotes_date).getTime();
                                    })
                                });

                                var periodsNames = _.uniq(_.pluck(transactionThatHaveChangedPostingPeriod, 'systemNotes_oldvalue'));

                                var groupedTransactions = _.groupBy(transactionThatHaveChangedPostingPeriod, 'systemNotes_oldvalue');

                                _.each(periodsNames, function (periodName) {
                                    var period = Periods.getPeriodByName(periodName, config.periodsType);
                                    nlapiLogExecution('AUDIT', '[BULLET_POINT] core cache refresh PERIOD', 'periodName: ' + periodName);
                                    nlapiLogExecution('AUDIT', '[BULLET_POINT] core cache refresh PERIOD', 'config.periodsType: ' + config.periodsType);
                                    nlapiLogExecution('DEBUG', '[BULLET_POINT] core cache refresh PERIOD', 'period: ' + JSON.stringify(period));
                                    if (period) {
                                        var inclusivePeriods = Periods.list({//consider also years and quarter periods
                                            type: config.periodsType,
                                            datefrom: nlapiStringToDate(period.startdate),
                                            dateto: nlapiStringToDate(period.enddate),
                                            getInclusivePeriods: true
                                        });

                                        _.each(inclusivePeriods, function (inclusivePeriod) {
                                            if (inclusivePeriod.id != periodId) {
                                                var cachedPeriodsDataToBeFixed = _get({
                                                    flowId: flowId,
                                                    subsidiary: subsidiary,
                                                    periodsIds: [inclusivePeriod.id],
                                                    doNotUseCache: doNotUseCache,
                                                    schedScriptHandler: schedScriptHandler
                                                });

                                                if (_.keys(cachedPeriodsDataToBeFixed[inclusivePeriod.id]).length > 0) {
                                                    var internalIds = _.pluck(groupedTransactions[periodName], 'id');
                                                    var keysToBeRemoved = _.filter(cachedPeriodsDataToBeFixed[inclusivePeriod.id], function (entry) {
                                                        return _.contains(internalIds, entry.id);
                                                    });
                                                    keysToBeRemoved = _.pluck(keysToBeRemoved, 'id');
                                                    _.each(keysToBeRemoved, function (key) {
                                                        cachedPeriodsDataToBeFixed[inclusivePeriod.id] = _.omit(cachedPeriodsDataToBeFixed[inclusivePeriod.id], key);
                                                    });
                                                    var zippedPeriodToBeFixedData = JSONUtils.zip(cachedPeriodsDataToBeFixed[inclusivePeriod.id]);

                                                    var periodToBeFixedFileName = _getFileName(flowId, subsidiary, inclusivePeriod.id);
                                                    _saveFile(zippedPeriodToBeFixedData, periodToBeFixedFileName, cachedFS, schedScriptHandler);
                                                    nlapiLogExecution('AUDIT', module.id + '_deletedRecord sync', 'Removed transaction that have changed posting period from period ' + inclusivePeriod.periodname + '(id: ' + inclusivePeriod.id + ')');
                                                }
                                            }
                                        });
                                    }
                                });
                            }
                        }

                        //nlapiLogExecution('DEBUG', module.id + '_deletedRecord sync', 'Unique searchRes: ' + JSON.stringify(searchRes));

                        indexedSearchRes = _.indexBy(searchRes, function (entry) {
                            entryKey = [];
                            _.each(indexByFields, function (field) {
                                entryKey.push(entry[field])
                            });
                            return entryKey.join('_')
                        });

                        var periodData = _.extend(cachedPeriod, indexedSearchRes);

                        if (typeof schedScriptHandler != 'undefined') {
                            schedScriptHandler.checkIfICanContinueOrRescheduleScript()
                        }
                        var zippedperiodData = JSONUtils.zip(periodData);

                        _saveFile(zippedperiodData, fileName, cachedFS, schedScriptHandler);

                        if (doNotUseCache) {
                            refreshedPeriodsData[periodId] = _.map(indexedSearchRes, function (tran) {
                                return tran
                            });
                        } else {
                            refreshedPeriodsData[periodId] = _.map(periodData, function (tran) {
                                return tran
                            });
                        }

                        periodsLastCached[fileName].lastCached = searchExecutionTimestamp;
                    } else {
                        nlapiLogExecution('DEBUG', module.id + 'refresh', 'period ' + periodId + ' not found');
                    }
                });
            }

            if (doNotUseCache) {
                //nlapiSubmitField('customrecord_clu_il_cacheconfig', configId, 'custrecord_clu_il_cache_periodslastcache', JSON.stringify({}));
                return refreshedPeriodsData;
            } else {
                // if (typeof schedScriptHandler != 'undefined') {
                //     schedScriptHandler.checkIfICanContinueOrRescheduleScript()
                // }
                // nlapiSubmitField('customrecord_clu_il_cacheconfig', configId, 'custrecord_clu_il_cache_periodslastcache', JSON.stringify(periodsLastCached));

                try {
                    configRec.setFieldValue('custrecord_clu_il_cache_periodslastcache', JSON.stringify(periodsLastCached));
                    if (typeof schedScriptHandler != 'undefined') {
                        schedScriptHandler.checkIfICanContinueOrRescheduleScript()
                    }
                    nlapiSubmitRecord(configRec);

                } catch (exc) {
                    nlapiLogExecution('ERROR', module.id + 'refresh', 'An unexpected error has occurred: ' + exc.toString());
                }

                return refreshedPeriodsData;
            }


        };

        var _get = function (params) {
            //TODO logging and error handling e controllo parametri in arrivo
            var flowId,
                subsidiary,
                periodsIds,
                doNotUseCache,
                cachedFS,
                fileIds,
                fileName,
                file,
                periodFileContent,
                periodsData,
                config,
                periodsType,
                searchId,
                savedSearchLabelsMap,
                indexByFields,
                schedScriptHandler;

            flowId = params.flowId;
            subsidiary = params.subsidiary;
            periodsIds = params.periodsIds;
            doNotUseCache = params.doNotUseCache;
            schedScriptHandler = params.schedScriptHandler;

            if (doNotUseCache) {
                config = _getConfig(flowId);

                periodsType = config.periodsType;
                searchId = config.searchId;
                savedSearchLabelsMap = config.savedSearchLabelsMap;
                indexByFields = config.indexByFields;

                periodsData = _runSearch({
                    searchId: searchId,
                    savedSearchLabelsMap: savedSearchLabelsMap,
                    indexByFields: indexByFields,
                    periodsIds: periodsIds,
                    periodsType: periodsType,
                    subsidiary: subsidiary
                }, schedScriptHandler);
            } else {
                cachedFS = _getCachedFileSystem(schedScriptHandler);

                periodsData = {};
                _.each(periodsIds, function (periodId) {
                    periodFileContent = '';
                    if (typeof schedScriptHandler != 'undefined') {
                        schedScriptHandler.checkIfICanContinueOrRescheduleScript()
                    }
                    fileName = _getFileName(flowId, subsidiary, periodId);
                    if (typeof schedScriptHandler != 'undefined') {
                        schedScriptHandler.checkIfICanContinueOrRescheduleScript()
                    }
                    fileIds = _getCachedFileIds(cachedFS, fileName);

                    _.each(fileIds, function (fileId) {
                        if (typeof schedScriptHandler != 'undefined') {
                            schedScriptHandler.checkIfICanContinueOrRescheduleScript()
                        }
                        file = nlapiLoadFile(fileId);
                        periodFileContent += (file.getValue() || '');
                        nlapiLogExecution('DEBUG', module.id, 'Loaded cached JSON file: ' + file.getName());
                        file = null;
                    });
                    if (fileIds.length < 1) {
                        nlapiLogExecution('DEBUG', module.id, 'No cached JSON files found with name: ' + fileName);
                    }
                    var periodFileContentObject = periodFileContent ? JSON.parse(periodFileContent) : {};

                    periodsData[periodId] = JSONUtils.unzip(periodFileContentObject.obj, _.invert(periodFileContentObject.map));
                });
            }
            return periodsData
        };

        return {
            refresh: _refresh,
            getFileName: _getFileName,
            get: _get,
            getConfig: _getConfig
        }
    });


define('IL_IntegrityManager', ['module', 'CLU_Searches_v3', 'CLU_Cache_v2'],

    function (module, Search, Cache) {

        var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');
        var GLOBAL_SolarYear = null;
        var GLOBAL_SubsidiaryId = null;
        var GLOBAL_SS_Handler = null;
        var GLOBAL_CurrentSectionalGaps = null;
        var GLOBAL_Period = null;

        var _vatIsIntact = function (SS_Handler, period, SubsidiaryId, AdvOptions) {

            nlapiLogExecution_ifNotDebug('AUDIT', 'core _vatIsIntact', 'BEGIN');

            var periodId = period.taxPeriodId;
            GLOBAL_Period = period;

            GLOBAL_SolarYear = nlapiStringToDate(nlapiLookupField('taxperiod', periodId, 'enddate')).getFullYear();

            if (SS_Handler) {
                _manageSS_Handler(SS_Handler);
            }

            if (SubsidiaryId) {
                GLOBAL_SubsidiaryId = SubsidiaryId;
            }

            var WorkOnTransactions = true;
            var WorkOnCache = false;
            var ForcedCachedTransactions = null;
            var ForcedTransactions = null;

            if (typeof AdvOptions != 'undefined') {
                if (typeof AdvOptions.WorkOnTransactions != 'undefined') {
                    WorkOnTransactions = AdvOptions.WorkOnTransactions;
                }

                if (typeof AdvOptions.WorkOnCache != 'undefined') {
                    WorkOnCache = AdvOptions.WorkOnCache;
                }

                if (typeof AdvOptions.ForcedCachedTransactions != 'undefined') {
                    ForcedCachedTransactions = AdvOptions.ForcedCachedTransactions;
                }

                if (typeof AdvOptions.ForcedTransactions != 'undefined') {
                    ForcedTransactions = AdvOptions.ForcedTransactions;
                }

                if (!WorkOnCache && !WorkOnTransactions) {
                    throw 'You must work on transactions or cache checks';
                }
            }

            var SectionalsGapsFilters = [];

            if (isOW) {
                SectionalsGapsFilters.push(new nlobjSearchFilter('custrecord_il_seqnumb_subsidiary', null, 'is', GLOBAL_SubsidiaryId));
            }


            SectionalsGapsFilters.push(new nlobjSearchFilter('custrecord_il_seqnumb_fiscalyear', null, 'equalto', GLOBAL_SolarYear));

            // TODO_AR_REFACTORED
            // uniformare estrazione buchi con estrazione buchi numerazione standard

            // var CurrentSectionalGaps = Search.getResults({
            //     ssid: 'customsearch_clu_il_seq_numb_gaps_n_3',
            //     filters: SectionalsGapsFilters
            // });//

            var RealGaps = _extractSubsidiarySectionalGaps(GLOBAL_SolarYear,null,null,GLOBAL_SubsidiaryId, null,null, true);

            _.each(RealGaps, function(CurrentSectionalGap){
                CurrentSectionalGap.custrecord_il_seqnumb_counter = parseInt(CurrentSectionalGap.custrecord_il_seqnumb_counter, 10);
            });

            GLOBAL_CurrentSectionalGaps = _.groupBy(RealGaps, 'custrecord_il_seqnumb_real_sectional');
            // custrecord_il_seqnumb_counter

            var transactionsAreIntactResults = {};
            var transactionsAreIntact = true;
            if (WorkOnTransactions) {
                transactionsAreIntactResults = _checkTransactionsAreIntact(periodId, ForcedTransactions);
                transactionsAreIntact = transactionsAreIntactResults.success;
            }

            var cacheIsIntactResults = {};
            var cacheIsIntact = true;
            if (WorkOnCache) {
                cacheIsIntactResults = _checkCacheIsIntact(periodId, ForcedCachedTransactions);
                cacheIsIntact = cacheIsIntactResults.success;
            }


            var VATIsIntactResults = {};
            VATIsIntactResults.overallSuccess = (cacheIsIntact && transactionsAreIntact);
            VATIsIntactResults.transactionsAreIntactResults = transactionsAreIntactResults;
            VATIsIntactResults.cacheIsIntactResults = cacheIsIntactResults;

            nlapiLogExecution_ifNotDebug('AUDIT', 'core _vatIsIntact', 'END');

            return VATIsIntactResults;
        };

        var _processVatIntegrity = function (SS_Handler, period, SubsidiaryId) {

            var periodId = period.taxPeriodId;
            GLOBAL_Period = period;

            GLOBAL_SolarYear = nlapiStringToDate(nlapiLookupField('taxperiod', periodId, 'enddate')).getFullYear();

            nlapiLogExecution_ifNotDebug('AUDIT', 'core _processVatIntegrity progress', 'BEGIN periodId: ' + periodId + ' , SubsidiaryId: ' + SubsidiaryId);

            if (parseInt(SubsidiaryId,10) == 32){
                nlapiLogExecution_ifNotDebug('AUDIT', 'core _processVatIntegrity', 'SubsidiaryId: ' + SubsidiaryId);
            }

            _manageSS_Handler(SS_Handler);
            if (SubsidiaryId) {
                GLOBAL_SubsidiaryId = SubsidiaryId;
            }

            var VATIsIntactResults = _vatIsIntact(null, period, null);

            if (!VATIsIntactResults.overallSuccess) {

                nlapiLogExecution_ifNotDebug('AUDIT', 'core _processVatIntegrity progress', 'PERIOD IS NOT VALID: ' + periodId);

                _updateSectionalPeriodErrorStatus(
                    VATIsIntactResults.transactionsAreIntactResults.success?null:VATIsIntactResults.transactionsAreIntactResults.result,
                    VATIsIntactResults.cacheIsIntactResults.success?null:VATIsIntactResults.cacheIsIntactResults.result , false
                );


                if (!VATIsIntactResults.cacheIsIntactResults.success) {
                    if (!period.isDefinitive) {
                        nlapiLogExecution_ifNotDebug('AUDIT', 'core _processVatIntegrity progress', 'invalidating cache for period: ' + periodId);
                        _invalidateCache(VATIsIntactResults.cacheIsIntactResults.result);
                    }
                }
                return VATIsIntactResults;
            } else {
                nlapiLogExecution_ifNotDebug('AUDIT', 'core _processVatIntegrity progress', 'PERIOD IS VALID: ' + periodId);

                _updateSectionalPeriodErrorStatus(null, null, true);
            }

        };

        var _checkNumberingIntegrity = function (transactions, startFromCounter, gaps, sectionalId) {
            nlapiLogExecution_ifNotDebug('AUDIT', 'core _checkNumberingIntegrity', 'BEGIN sectionalId: ' + sectionalId);

            var dateTimestamp = 0;
            var counterIsProgressive = true;
            var dateIsProgressive = true;
            var FirstNonProgressiveCounter = null;
            var FirstNonProgressiveCounterTransaction = null;
            var FirstNonProgressiveTranCounter = null;
            var FirstNonProgressiveDateTransaction = null;
            var DuplicateCounterId = [];
            var FirstNonProgressiveDate = null;
            var FirstNonProgressiveDateId = null;
            var DuplicateTranId = [];

            var counter = startFromCounter || 1;
            counter = parseInt(counter,10);

            var counterIsUnique = _.uniq(_.pluck(transactions, 'CUSTBODY_CLU_IL_SEQUENCE_NUMBER_custrecord_il_seqnumb_counter')).length == transactions.length;
            if (!counterIsUnique){

                nlapiLogExecution_ifNotDebug('AUDIT', 'sectional '+sectionalId+' core _checkNumberingIntegrity univocity counters matchings', 'transactions.length: ' + transactions.length + ' counters length: ' + _.uniq(_.pluck(transactions, 'CUSTBODY_CLU_IL_SEQUENCE_NUMBER_custrecord_il_seqnumb_counter')).length);

                var groupedByCount = _.countBy(transactions, function (item) {
                    return item.CUSTBODY_CLU_IL_SEQUENCE_NUMBER_custrecord_il_seqnumb_counter;
                });

                for (var counterGrpByCount in groupedByCount) {
                    if (groupedByCount[counterGrpByCount] > 1) {
                        DuplicateCounterId.push(counterGrpByCount)
                    }
                };
            } else {

                var tranidIsUnique = _.uniq(_.pluck(transactions, 'tranid')).length == transactions.length;

                if (!tranidIsUnique){

                    nlapiLogExecution_ifNotDebug('ERROR', 'sectional '+sectionalId+' core _checkNumberingIntegrity univocity tranids matchings', 'NO UNIQUE TRANID transactions.length: ' + transactions.length + ' tranid length: ' + _.uniq(_.pluck(transactions, 'tranid')).length);


                    var groupedByCount = _.countBy(transactions, function (item) {
                        return item.tranid;
                    });

                    for (var tranid in groupedByCount) {
                        if (groupedByCount[tranid] > 1) {
                            DuplicateTranId.push(tranid)
                        }
                    };
                } else {
                    var sortedTransactions = _.sortBy(transactions, function (tran) {
                        return parseInt(tran.CUSTBODY_CLU_IL_SEQUENCE_NUMBER_custrecord_il_seqnumb_counter,10);
                    });

                    counter = parseInt(sortedTransactions[0].CUSTBODY_CLU_IL_SEQUENCE_NUMBER_custrecord_il_seqnumb_counter,10);

                    nlapiLogExecution_ifNotDebug('AUDIT', 'sectional '+sectionalId+' core _checkNumberingIntegrity univocity counters matchings', 'STARTING counter: ' + counter);

                    var sortedTransactions_counters = _.map(sortedTransactions, function(sortedTransaction){
                        return  'number: ' + sortedTransaction.tranid + ', date: ' + sortedTransaction.trandate + ', id: ' + sortedTransaction.id + ', counter: ' + sortedTransaction.CUSTBODY_CLU_IL_SEQUENCE_NUMBER_custrecord_il_seqnumb_counter
                    });

                    var inSortTransaction;
                    var TranCounter;
                    var LastTransactionCounter = 0;
                    var LastCounter = 0;
                    var LastInsortTransaction = {};

                    for (var iCountSortedTransactions = 0; iCountSortedTransactions < sortedTransactions.length ; iCountSortedTransactions++){
                        inSortTransaction = sortedTransactions[iCountSortedTransactions];

                        TranCounter = parseInt(inSortTransaction.CUSTBODY_CLU_IL_SEQUENCE_NUMBER_custrecord_il_seqnumb_counter, 10);

                        nlapiLogExecution_ifNotDebug('DEBUG', 'sectional '+sectionalId+' counter matchings', 'current counter '+counter+' transaction counter '+TranCounter);

                        if (TranCounter != counter) {

                            counterIsProgressive = false;
                            nlapiLogExecution_ifNotDebug('DEBUG', 'sectional '+sectionalId+' counter matchings', 'current counter '+counter+' transaction counter '+TranCounter+' are not equal');

                            var foundAGap = false;
                            for (var iCountGaps = 0; iCountGaps < gaps.length ; iCountGaps++){
                                var currentGapCounter = parseInt(gaps[iCountGaps],10);

                                nlapiLogExecution_ifNotDebug('DEBUG', 'sectional '+sectionalId+' counter matchings', 'current counter '+counter+' current gap counter: ' + currentGapCounter);

                                if (currentGapCounter == counter){
                                    nlapiLogExecution_ifNotDebug('AUDIT', 'sectional '+sectionalId+' counter matchings', 'current counter ('+counter+') FOUND A GAP');
                                    foundAGap = true;

                                    break;
                                }
                            }

                            if (!foundAGap){
                                counterIsProgressive = false;
                                FirstNonProgressiveCounter = LastCounter;
                                FirstNonProgressiveTranCounter = LastTransactionCounter;
                                FirstNonProgressiveCounterTransaction = LastInsortTransaction;

                                nlapiLogExecution_ifNotDebug('ERROR', 'sectional '+sectionalId+'counter matchings', 'current counter '+counter+' transaction counter '+TranCounter+' NO GAP DETECTED');

                                break;
                            } else {
                                counter = TranCounter;
                                counterIsProgressive = true;
                            }
                        }

                        LastTransactionCounter = TranCounter;
                        LastCounter = counter;
                        LastInsortTransaction = 'Transaction Number: ' + inSortTransaction.tranid;

                        counter++;
                    }


                    // _.each(sortedTransactions, function (tran) {
                    //
                    //     if (!ShouldBreak){
                    //         var TranCounter = parseInt(tran.CUSTBODY_CLU_IL_SEQUENCE_NUMBER_custrecord_il_seqnumb_counter, 10);
                    //
                    //         if (counter == 76){
                    //             nlapiLogExecution_ifNotDebug('DEBUG', 'DEBUG HOOK matchings', 'DEBUG HOOK');
                    //
                    //         }
                    //
                    //         nlapiLogExecution_ifNotDebug('DEBUG', 'counter matchings', 'current counter ('+counter+') transaction counter ('+TranCounter+') gap exist: ' + _.contains(gaps, counter));
                    //
                    //
                    //         var tranDate = nlapiStringToDate(tran.trandate);
                    //
                    //         //nlapiLogExecution_ifNotDebug('DEBUG', 'counter matchings', 'current tranDate TIME ('+tranDate.getTime()+') last trandate TIME '+dateTimestamp + ' current is minor than last: ' + (tranDate.getTime() < dateTimestamp));
                    //
                    //         if (!tranDate || (tranDate.getTime() < dateTimestamp)) {
                    //             if (!FirstNonProgressiveDate){
                    //                 FirstNonProgressiveDate = tran.trandate;
                    //                 FirstNonProgressiveDateId = tran.id;
                    //                 FirstNonProgressiveTranCounter = TranCounter;
                    //                 FirstNonProgressiveDateTransaction = JSON.parse(JSON.stringify(tran));
                    //
                    //                 dateIsProgressive = false;
                    //                 nlapiLogExecution_ifNotDebug('ERROR', 'ERROR core NotIntact date matchings', 'current date ('+counter+') tran: ' + JSON.stringify(tran));
                    //             }
                    //         }
                    //         dateTimestamp = tranDate ? tranDate.getTime() : 0;
                    //     }
                    //     counter++;
                    //
                    // });

                    nlapiLogExecution_ifNotDebug('DEBUG', 'core _checkNumberingIntegrity', 'END');
                }
            }

            return {
                success: counterIsUnique && tranidIsUnique && counterIsProgressive && dateIsProgressive,
                counterIsUnique: counterIsUnique,
                DuplicateCounterId: DuplicateCounterId,
                DuplicateTranId: DuplicateTranId,
                tranidIsUnique: tranidIsUnique,
                counterIsProgressive: counterIsProgressive,
                sortedTransactions_counters: sortedTransactions_counters,
                gaps: gaps,
                FirstNonProgressiveCounter: FirstNonProgressiveCounter,
                dateIsProgressive: dateIsProgressive,
                FirstNonProgressiveCounterTransaction: FirstNonProgressiveCounterTransaction,
                FirstNonProgressiveTranCounter: FirstNonProgressiveTranCounter,
                FirstNonProgressiveDateTransaction: FirstNonProgressiveDateTransaction,
                FirstNonProgressiveDate: FirstNonProgressiveDate,
                FirstNonProgressiveDateId: FirstNonProgressiveDateId
            }
        };

        var _checkTransactionsAreIntact = function (periodId, ForcedPeriodSectionalsTransactions) {

            nlapiLogExecution_ifNotDebug('AUDIT', 'core _checkTransactionsAreIntact', 'BEGIN');

            var transactionsAreIntactResults = {};
            transactionsAreIntactResults.success = true;
            transactionsAreIntactResults.result = {};
            transactionsAreIntactResults.result.reasons = [];
            transactionsAreIntactResults.result.periodId = periodId;
            transactionsAreIntactResults.result.sectionals = {};

            if (typeof ForcedPeriodSectionalsTransactions != 'undefined' && (ForcedPeriodSectionalsTransactions)) {
                var PeriodSectionalsTransactions = ForcedPeriodSectionalsTransactions;
            } else {
                var PeriodSectionalsTransactions = _getPeriodSectionalsTransactions(periodId);
            }

            if (PeriodSectionalsTransactions.length > 0) {
                var PeriodSectionalsTransactions_GrpBySectionalId = _.groupBy(PeriodSectionalsTransactions, 'sectional');

                // per tutte le transazioni di questo sezionale
                _.each(PeriodSectionalsTransactions_GrpBySectionalId, function (PeriodSectionalTransactions, sectionalId) {

                    nlapiLogExecution_ifNotDebug('AUDIT', periodId + ' core _checkTransactionsAreIntact progress', 'Managing sectional ' + sectionalId);

                    if (!sectionalId) {

                        nlapiLogExecution_ifNotDebug('AUDIT', periodId + ' core _checkTransactionsAreIntact progress', 'Transactions without sectionals');

                        var PeriodSectionalTransactionsIds = _.pluck(PeriodSectionalTransactions, 'tranid');
                        transactionsAreIntactResults.result.reasons.push({message: 'Presenti transazioni senza sezionale, numero transazioni:</BR> ' + PeriodSectionalTransactionsIds.join(', ')});
                    } else {

                        nlapiLogExecution_ifNotDebug('AUDIT', periodId + ' core _checkTransactionsAreIntact progress', 'Transactions with sectional, begin checks');

                        transactionsAreIntactResults.result.sectionals[sectionalId] = {};
                        transactionsAreIntactResults.result.sectionals[sectionalId].success = true;
                        transactionsAreIntactResults.result.sectionals[sectionalId].reasons = [];

                        if (isDebuggingSectional && DebuggingSectionalId){
                            if (parseInt(sectionalId,10) != DebuggingSectionalId){
                                nlapiLogExecution_ifNotDebug('AUDIT', 'core _checkTransactionsAreIntact progress', 'Debugging, skipping because sectional is not ' + DebuggingSectionalId);
                                return transactionsAreIntactResults;
                            }
                        }

                        var SectionalGaps = [];

                        if (typeof GLOBAL_CurrentSectionalGaps[sectionalId] != 'undefined'){
                            SectionalGaps = GLOBAL_CurrentSectionalGaps[sectionalId];
                        }

                        var SectionalGaps_Counters = _.pluck(SectionalGaps, 'custrecord_il_seqnumb_counter');

                        var startFromNumber = 0;

                        GLOBAL_SS_Handler.checkIfICanContinueOrRescheduleScript();
                        var RecValues = nlapiLookupField('customrecord_il_seqnum_sectionals', sectionalId, ['custrecord_clu_il_startfrom','custrecord_clu_il_sectionals_type']);
                        var SectionalIsNumberedByIAL = false;

                        if (RecValues){
                            var custrecord_clu_il_startfrom = RecValues['custrecord_clu_il_startfrom'];
                            var sectionalTypeId = RecValues['custrecord_clu_il_sectionals_type'];

                            nlapiLogExecution_ifNotDebug('AUDIT', periodId + ' core _checkTransactionsAreIntact progress', 'sectionalTypeId: ' + sectionalTypeId);

                            if (sectionalTypeId){
                                var SectionalTypeValues = nlapiLookupField('customrecord_il_seqnum_sectional', sectionalTypeId, ['custrecord_clu_il_secttype_numberedbyial']);
                                if (SectionalTypeValues){
                                    SectionalIsNumberedByIAL = (SectionalTypeValues['custrecord_clu_il_secttype_numberedbyial'] == 'T')
                                }
                            }


                            if (custrecord_clu_il_startfrom){
                                if (!isNaN(parseInt(custrecord_clu_il_startfrom, 10))){
                                    startFromNumber = parseInt(custrecord_clu_il_startfrom, 10);
                                }
                            }
                        }

                        nlapiLogExecution_ifNotDebug('AUDIT', periodId + ' core _checkTransactionsAreIntact progress', 'SectionalIsNumberedByIAL: ' + SectionalIsNumberedByIAL);

                        if (SectionalIsNumberedByIAL){
                            startFromNumber = startFromNumber + 1;

                            GLOBAL_SS_Handler.checkIfICanContinueOrRescheduleScript();

                            var numberingIntegrity = _checkNumberingIntegrity(PeriodSectionalTransactions, startFromNumber,SectionalGaps_Counters, sectionalId);

                            if (!numberingIntegrity.success){
                                transactionsAreIntactResults.success = false;
                                transactionsAreIntactResults.result.sectionals[sectionalId].success = false;

                                if(!numberingIntegrity.tranidIsUnique){
                                    transactionsAreIntactResults.result.sectionals[sectionalId].reasons.push({message:'Trovato un duplicato nella numerazione, numeri duplicati:</br> ' + numberingIntegrity.DuplicateTranId.join("</br>")});
                                } else {
                                    if(!numberingIntegrity.counterIsUnique){
                                        transactionsAreIntactResults.result.sectionals[sectionalId].reasons.push({message:'Trovato un duplicato nei contatori, contatori duplicati:</br> ' + numberingIntegrity.DuplicateCounterId.join("</br>")});
                                    } else {
                                        if(!numberingIntegrity.counterIsProgressive){
                                            transactionsAreIntactResults.result.sectionals[sectionalId].reasons.push({message:'Il contatore non è progressivo eccezione trovata su contatore:' + numberingIntegrity.FirstNonProgressiveCounter + '</br></br>Transazione non trovata: </br>' + numberingIntegrity.FirstNonProgressiveCounterTransaction + '</BR>'});
                                        } else {
                                            if(!numberingIntegrity.dateIsProgressive){
                                                transactionsAreIntactResults.result.sectionals[sectionalId].reasons.push({message:'La data non è progressiva eccezione trovata su data:' + numberingIntegrity.FirstNonProgressiveDate});
                                            } else {

                                            }
                                        }
                                    }
                                }
                            }


                            // 3.3) Il counter del sequence number collegato alla transazione è univoco e progressivo
                            // 3.4) La data e il counter della transazione sono coerenti e progressivi
                            _.each(PeriodSectionalTransactions, function (PeriodSectionalTransaction) {
                                var counter = PeriodSectionalTransaction.CUSTBODY_CLU_IL_SEQUENCE_NUMBER_custrecord_il_seqnumb_counter;
                                var transaction_ID = PeriodSectionalTransaction.id;
                                var transaction_TaxSummary = PeriodSectionalTransaction.taxSummary;
                                var transaction_Number = PeriodSectionalTransaction.tranid;
                                var transaction_Date = PeriodSectionalTransaction.trandate;

                                var sequenceNumber_ID = PeriodSectionalTransaction.custbody_clu_il_sequence_number;

                                // 1) Tutte le transazioni sono collegate ad un sequence number
                                if (!sequenceNumber_ID) {
                                    transactionsAreIntactResults.success = false;
                                    transactionsAreIntactResults.result.sectionals[sectionalId].success = false;
                                    transactionsAreIntactResults.result.sectionals[sectionalId].reasons.push({message: 'Transazione non collegata a numero sequenza, ID: ' + transaction_ID + ' number: ' + transaction_Number});
                                }

                                // 1.1) Tutte le transazioni sono collegate ad un sequence number con valorizzato il contatore
                                if (!counter) {
                                    transactionsAreIntactResults.success = false;
                                    transactionsAreIntactResults.result.sectionals[sectionalId].success = false;
                                    transactionsAreIntactResults.result.sectionals[sectionalId].reasons.push({message: 'Il contatore non è presente nel numero di sequenza ' + counter + ', ID: ' + transaction_ID + ' number: ' + transaction_Number});
                                }

                                var sequenceNumber_Number = PeriodSectionalTransaction.CUSTBODY_CLU_IL_SEQUENCE_NUMBER_custrecord_il_seqnumb_label;
                                var sequenceNumber_Date = PeriodSectionalTransaction.CUSTBODY_CLU_IL_SEQUENCE_NUMBER_custrecord_il_seqnumb_date;

                                // 2) Tutte le transazioni con un sezionale popolato hanno IVA memorizzata
                                if (!transaction_TaxSummary) {
                                    transactionsAreIntactResults.result.sectionals[sectionalId].success = false;
                                    transactionsAreIntactResults.result.sectionals[sectionalId].reasons.push({message: 'Transazione senza informazioni IVA, ID: ' + transaction_ID + ' number: ' + transaction_Number});
                                }

                                // 3) Tutte le transazioni con un sezionale popolato hanno un numero progressivo / univoco

                                // 3.1: Il numero della transazione è identico al numero del sequence number collegato
                                if (transaction_Number != sequenceNumber_Number) {
                                    transactionsAreIntactResults.success = false;
                                    transactionsAreIntactResults.result.sectionals[sectionalId].success = false;
                                    transactionsAreIntactResults.result.sectionals[sectionalId].reasons.push({message: 'Numero transazione: ' + transaction_Number + ' diverso dal numero di sequenza: ' + sequenceNumber_Number + ' ID: ' + transaction_ID + ' number: ' + transaction_Number});
                                }

                                // 3.2: La data della transazione è identico alla data del sequence number collegato
                                if (!transaction_Date) {
                                    transactionsAreIntactResults.success = false;
                                    transactionsAreIntactResults.result.sectionals[sectionalId].success = false;
                                    transactionsAreIntactResults.result.sectionals[sectionalId].reasons.push({message: 'Data transazione: ' + transaction_Date + ' mancante. ID: ' + transaction_ID + ' number: ' + transaction_Number});
                                } else {
                                    if (!sequenceNumber_Date) {
                                        transactionsAreIntactResults.success = false;
                                        transactionsAreIntactResults.result.sectionals[sectionalId].success = false;
                                        transactionsAreIntactResults.result.sectionals[sectionalId].reasons.push({message: 'Data numero sequenza: ' + sequenceNumber_Date + ' mancante. ID: ' + transaction_ID + ' number: ' + transaction_Number});
                                    } else {
                                        var transaction_Date_AsDate = nlapiStringToDate(sequenceNumber_Date);
                                        var sequenceNumber_Date_AsDate = nlapiStringToDate(sequenceNumber_Date);

                                        var transaction_Date_AsDayString = transaction_Date_AsDate.getFullYear() + '_' + transaction_Date_AsDate.getMonth() + '_' + transaction_Date_AsDate.getDate();
                                        var sequenceNumber_Date_AsDayString = sequenceNumber_Date_AsDate.getFullYear() + '_' + sequenceNumber_Date_AsDate.getMonth() + '_' + sequenceNumber_Date_AsDate.getDate();

                                        if (transaction_Date_AsDayString != sequenceNumber_Date_AsDayString) {
                                            transactionsAreIntactResults.success = false;
                                            transactionsAreIntactResults.result.sectionals[sectionalId].success = false;
                                            transactionsAreIntactResults.result.sectionals[sectionalId].reasons.push({message: 'Data transazione: ' + transaction_Date_AsDayString + ' diverso dalla data del numero di sequenza: ' + sequenceNumber_Date_AsDayString + ' ID: ' + transaction_ID + ' number: ' + transaction_Number});
                                        }
                                    }
                                }

                            });
                        } else {
                            transactionsAreIntactResults.result.sectionals[sectionalId] = {};
                            transactionsAreIntactResults.result.sectionals[sectionalId].success = true;
                            transactionsAreIntactResults.result.sectionals[sectionalId].reasons = [];
                        }
                    }


                });

            } else {
                nlapiLogExecution_ifNotDebug('AUDIT', periodId + ' core _checkTransactionsAreIntact progress', 'Got Transactions 0');
            }

            nlapiLogExecution_ifNotDebug('AUDIT', 'core _checkTransactionsAreIntact', 'END');

            return transactionsAreIntactResults;
        };

        var _checkCacheIsIntact = function (periodId) {

            nlapiLogExecution_ifNotDebug('AUDIT', 'core _checkCacheIsIntact', 'BEGIN');

            var CacheIsIntactIntactResults = {};
            CacheIsIntactIntactResults.success = true;
            CacheIsIntactIntactResults.result = {};
            CacheIsIntactIntactResults.result.reasons = [];
            CacheIsIntactIntactResults.result.periodId = periodId;
            CacheIsIntactIntactResults.result.sectionals = {};

            nlapiLogExecution_ifNotDebug('AUDIT', 'core _checkCacheIsIntact', 'END');
            return CacheIsIntactIntactResults;
        };

        var _invalidateCache = function (result) {

            if (result){
                nlapiLogExecution_ifNotDebug('AUDIT', 'core _invalidateCache', 'BEGIN');
                // GLOBAL_SS_Handler
                // GLOBAL_SubsidiaryId

                if (!GLOBAL_SubsidiaryId) {
                    throw 'GLOBAL_SubsidiaryId is undefined in _invalidateCache'
                }

                var periodId = result.periodId;
                var cacheConfig = Cache.getConfig('VAT_REG');
                var fileName = Cache.getFileName('VAT_REG', GLOBAL_SubsidiaryId, periodId);
                var periodsLastCached = cacheConfig.periodsLastCached;
                if (!_.isEmpty(periodsLastCached)) {
                    periodsLastCached = _.omit(periodsLastCached, fileName);
                }

                GLOBAL_SS_Handler.checkIfICanContinueOrRescheduleScript();
                nlapiSubmitField('customrecord_clu_il_cacheconfig', cacheConfig.configId, 'custrecord_clu_il_cache_periodslastcache', JSON.stringify(periodsLastCached));
            } else {
                nlapiLogExecution_ifNotDebug('AUDIT', 'core _invalidateCache', 'result is not specified');
            }


            nlapiLogExecution_ifNotDebug('AUDIT', 'core _invalidateCache', 'END');
        };

        var nlapiLogExecution_ifNotDebug = function(type, title, message){

            if (typeof isDebugging == 'undefined'){
                isDebugging = false;
            }

            if (!isDebugging){
                nlapiLogExecution(type, title, message);
            }

        }

        var _updateSectionalPeriodErrorStatus = function (TransactionResult, CachedTransactionResult, resetToEmpty) {
            // GLOBAL_SS_Handler
            // GLOBAL_SubsidiaryId

            if (!GLOBAL_SubsidiaryId) {
                throw 'GLOBAL_SubsidiaryId is undefined in _updateSectionalPeriodErrorStatus'
            }

            if (!GLOBAL_Period) {
                throw 'GLOBAL_Period is undefined in _updateSectionalPeriodErrorStatus'
            }

            var solarPeriodId = GLOBAL_Period.id;

            var result = {};
            result.TransactionResult = TransactionResult;
            result.CachedTransactionResult = CachedTransactionResult;

            GLOBAL_SS_Handler.checkIfICanContinueOrRescheduleScript();

            var SolarYearRecord = nlapiLoadRecord('customrecord_clu_il_vat_subsolarperiods', solarPeriodId);
            if (resetToEmpty){

                nlapiLogExecution_ifNotDebug('AUDIT', 'core _processVatIntegrity univocity', 'Resetting link to error file for solar period ' + solarPeriodId);
                var CurrentStatusFileId = SolarYearRecord.getFieldValue('custrecord_clu_il_solarperiod_statusfile');
                SolarYearRecord.setFieldValue('custrecord_clu_il_solarperiod_statusfile', null);
            } else {
                GLOBAL_SS_Handler.checkIfICanContinueOrRescheduleScript();
                nlapiLogExecution_ifNotDebug('AUDIT', 'core _processVatIntegrity univocity', 'Creating error file for solar period ' + solarPeriodId);
                var NewStatusFile = nlapiCreateFile('StatusFile_SolarPeriod_'+solarPeriodId + '.json', 'PLAINTEXT', JSON.stringify(result));
                NewStatusFile.setFolder(-15);
                GLOBAL_SS_Handler.checkIfICanContinueOrRescheduleScript();
                nlapiLogExecution_ifNotDebug('AUDIT', 'core _processVatIntegrity univocity', 'Submitting error file for solar period ' + solarPeriodId);
                var createFileId = nlapiSubmitFile(NewStatusFile);

                SolarYearRecord.setFieldValue('custrecord_clu_il_solarperiod_statusfile', createFileId);
            }

            GLOBAL_SS_Handler.checkIfICanContinueOrRescheduleScript();



            try {
                nlapiLogExecution_ifNotDebug('AUDIT', 'core _processVatIntegrity univocity', 'Submitting record for period ' + solarPeriodId);
                nlapiSubmitRecord(SolarYearRecord);
            }catch (exc){
                nlapiLogExecution_ifNotDebug('SYSTEM', 'core _processVatIntegrity', 'Error deleting status file for period ' + solarPeriodId + ' error: ' + exc.toString());
            }



            if (resetToEmpty && CurrentStatusFileId){

                try {
                    nlapiDeleteFile(CurrentStatusFileId)
                }catch (exc){
                    nlapiLogExecution_ifNotDebug('SYSTEM', 'core _processVatIntegrity', 'Error deleting status file: ' + exc.toString());
                }
            }
        };

        var _getPeriodSectionalsTransactions = function (periodId) {
            //GLOBAL_SS_Handler
            // GLOBAL_SubsidiaryId
            nlapiLogExecution_ifNotDebug('AUDIT', 'core _getPeriodSectionalsTransactions', 'BEGIN period ID: ' + periodId);
            if (!GLOBAL_SubsidiaryId) {
                throw 'GLOBAL_SubsidiaryId is undefined in _getPeriodSectionalsTransactions'
            }

            if (isDebuggingPeriod && DebuggingPeriodlId){
                if (parseInt(periodId,10) != DebuggingPeriodlId){
                    nlapiLogExecution_ifNotDebug('AUDIT', 'core _checkTransactionsAreIntact progress', 'Debugging, skipping because period is not ' + DebuggingPeriodlId);
                    return [];
                }
            }

            var PeriodSectionalTransactions = Cache.get({
                flowId: 'VAT_REG',
                subsidiary: GLOBAL_SubsidiaryId,
                periodsIds: [periodId],
                doNotUseCache: true,
                schedScriptHandler: typeof GLOBAL_SS_Handler == 'undefined' ? undefined : GLOBAL_SS_Handler
            });

            nlapiLogExecution_ifNotDebug('AUDIT', 'core _getPeriodSectionalsTransactions', 'END period ID: ' + periodId + ' PeriodSectionalTransactions: ' + PeriodSectionalTransactions.length);
            return PeriodSectionalTransactions[periodId];
        };

        var _getPeriodSectionalsCachedTransactions = function (periodId) {
            //GLOBAL_SS_Handler
            // GLOBAL_SubsidiaryId
            nlapiLogExecution_ifNotDebug('AUDIT', 'core _getPeriodSectionalsCachedTransactions', 'BEGIN period ID: ' + periodId);
            if (!GLOBAL_SubsidiaryId) {
                throw 'GLOBAL_SubsidiaryId is undefined in _getPeriodSectionalsCachedTransactions'
            }

            var PeriodSectionalCachedTransactions = Cache.get({
                flowId: 'VAT_REG',
                subsidiary: GLOBAL_SubsidiaryId,
                periodsIds: [periodId],
                doNotUseCache: false,
                schedScriptHandler: typeof GLOBAL_SS_Handler == 'undefined' ? undefined : GLOBAL_SS_Handler
            });
            nlapiLogExecution_ifNotDebug('AUDIT', 'core _getPeriodSectionalsCachedTransactions', 'END period ID: ' + periodId + ' PeriodSectionalCachedTransactions: ' + PeriodSectionalCachedTransactions.length);
            return PeriodSectionalCachedTransactions[periodId];

        };

        var _manageSS_Handler = function (SS_Handler) {
            if (!GLOBAL_SS_Handler) {
                if (SS_Handler) {
                    GLOBAL_SS_Handler = SS_Handler;
                }
            }
        };

        return {
            processVatIntegrity: _processVatIntegrity,
            vatIsIntact: _vatIsIntact
        }


    });
define('IL_VATSolarYears', ['module', 'CLU_Searches_v3'],
    function (module, Searches) {

        var _list = function (options) {
            var filters,
                columns,
                years;

            filters = [];
            if (typeof options.yearsIds != 'undefined') {
                filters.push(new nlobjSearchFilter('internalid', null, 'anyOf', options.yearsIds));
            }
            if (typeof options.solarYear != 'undefined') {
                filters.push(new nlobjSearchFilter('custrecord_clu_il_vat_solaryear', null, 'equalTo', options.solarYear));
            }
            if (typeof options.fromSolarYear != 'undefined') {
                filters.push(new nlobjSearchFilter('custrecord_clu_il_vat_solaryear', null, 'greaterThanOrEqualTo', options.fromSolarYear));
            }
            if (typeof options.subsidiaryId != 'undefined') {
                filters.push(new nlobjSearchFilter('custrecord_clu_il_vat_subsidiary', null, 'is', options.subsidiaryId));
            }

            columns = [
                {name: 'custrecord_clu_il_vat_subsidiary'},
                {name: 'custrecord_clu_il_vat_fiscal_year'},
                {name: 'custrecord_clu_il_vat_fiscal_year_id'},
                {name: 'custrecord_clu_il_vat_parent_ial2'},
                {name: 'custrecord_clu_il_vat_solaryear'},
                {name: 'custrecord_clu_il_solaryear_istrimestral'},
                {name: 'custrecord_clu_il_solaryear_spes_semestr'},
                {name: 'custrecord_clu_il_vat_yearlycredit'},
                {name: 'custrecord_clu_il_vat_prevaccountcredit'},
                {name: 'custrecord_clu_il_vat_erarioaccount'},
                {name: 'custrecord_clu_il_vat_creditrefund'},
                {name: 'custrecord_clu_il_vat_annualcreditretriv'},
                {name: 'custrecord_clu_il_vat_zerolinesenabled'},
                {name: 'custrecord_clu_il_vat_interestaccount'},
                {name: 'custrecord_clu_il_vat_purchaseaccount'},
                {name: 'custrecord_clu_il_vat_salesaccount'},
                {name: 'custrecord_clu_il_vat_rchnazadhocsection'},
                {name: 'custrecord_clu_il_vat_alwaysvalidate_dat'},
                {name: 'custrecord_clu_il_vat_alwayscheckgaps'}
            ];

            years = Searches.getResults({
                rectype: 'customrecord_clu_il_subsid_solaryear',
                filters: filters,
                cols: columns
            });

            years = _.map(years, function (year) {
                return {
                    id: year.id,
                    subsidiary: year.custrecord_clu_il_vat_subsidiary,
                    fiscalYear: year.custrecord_clu_il_vat_fiscal_year,
                    fiscalYearId: year.custrecord_clu_il_vat_fiscal_year_id,
                    parentIAL2: year.custrecord_clu_il_vat_parent_ial2,
                    solarYear: year.custrecord_clu_il_vat_solaryear,
                    liquidazioneTrimestrale: year.custrecord_clu_il_solaryear_istrimestral == 'T',
                    spesometroSemestrale: year.custrecord_clu_il_solaryear_spes_semestr == 'T',
                    annualCreditVatAmount: year.custrecord_clu_il_vat_yearlycredit,
                    annualDepositVatAmount: year.custrecord_clu_il_vat_prevaccountcredit,
                    erarioAccount: year.custrecord_clu_il_vat_erarioaccount,
                    purchaseAccount: year.custrecord_clu_il_vat_purchaseaccount,
                    interestAccount: year.custrecord_clu_il_vat_interestaccount,
                    salesAccount: year.custrecord_clu_il_vat_salesaccount,
                    annualCreditVatAmountAlreadyRetrived: year.custrecord_clu_il_vat_annualcreditretriv == 'T',
                    creditRefund: year.custrecord_clu_il_vat_creditrefund,
                    includeZeroLines: year.custrecord_clu_il_vat_zerolinesenabled == 'T',
                    useReverseChargeNationalAdHocSection: year.custrecord_clu_il_vat_rchnazadhocsection == 'T',
                    validateDate: year.custrecord_clu_il_vat_alwaysvalidate_dat == 'T',
                    checkGaps: year.custrecord_clu_il_vat_alwayscheckgaps == 'T'
                };
            });

            return years;

        };

        var _get = function (options) {
            var solarYears = _list(options);
            var solarYear;
            if (solarYears.length == 1) {
                solarYear = solarYears[0];
            } else {
                throw 'SOLY001 - Found ' + solarYears.length + ' solar years. options: ' + JSON.stringify(options)
            }
            return solarYear;
        };

        return {
            list: _list,
            get: _get
        }
    });
define('IL_VATSolarPeriods', ['module', 'CLU_Searches_v2', 'IL_VATSolarYears'],
    function (module, Searches, SolarYears) {

        function _sumKey(arr, key) {
            if (_.isEmpty(arr)) {
                return 0
            } else {
                return _.reduce(
                    _.pluck(arr, key),
                    function (memo, num) {
                        return parseFloat(memo || 0) + parseFloat(num || 0);
                    });
            }
        }

        var _getDateRange = function (options) {
            var periods,
                periodDateRanges;

            periods = _list(options);

            periodDateRanges = {};

            _.each(periods, function (period) {
                periodDateRanges[period.id] = {};
                periodDateRanges[period.id].startdate = period.startdate;
                periodDateRanges[period.id].enddate = period.enddate;
                periodDateRanges[period.id].filter = period.filter;
            });

            return periodDateRanges;

        };

        var _list = function (options) {
            var filters,
                columns,
                periods,
                startDate,
                endDate;

            filters = [];
            if (!_.isEmpty(options.periodsIds) && typeof options.periodsIds != 'undefined') {
                filters.push(new nlobjSearchFilter('internalid', null, 'anyOf', options.periodsIds));
            }

            if (typeof options.date != 'undefined') {
                options.dateFrom = options.date;
                options.dateTo = options.date;
            }

            if (typeof options.dateFrom != 'undefined') {
                filters.push(new nlobjSearchFilter('custrecord_clu_il_solarperiod_enddate', null, 'onorafter', options.dateFrom));
            }

            if (typeof options.dateTo != 'undefined') {
                filters.push(new nlobjSearchFilter('custrecord_clu_il_solarperiod_startdate', null, 'onorbefore', options.dateTo));
            }

            if (typeof options.solarYears != 'undefined') {
                filters.push(new nlobjSearchFilter('custrecord_clu_il_par_sub_solaryear', null, 'anyof', options.solarYears));
            }

            if (typeof options.isQuarter != 'undefined') {
                filters.push(new nlobjSearchFilter('custrecord_clu_il_solarperiod_isquarter', null, 'is', options.isQuarter ? 'T' : 'F'));
            }
            /*
             if (typeof options.isDefinitive != 'undefined') {
             filters.push(new nlobjSearchFilter('custrecord_clu_il_definitive', null, 'is', options.isDefinitive ? 'T' : 'F'));
             }*/

            columns = [
                {name: 'custrecord_clu_il_solarperiod_startdate'},
                {name: 'custrecord_clu_il_solarperiod_enddate'},
                {name: 'custrecord_clu_il_taxperiodname'},
                {name: 'custrecord_clu_il_taxperiod'},
                {name: 'custrecord_clu_il_par_sub_solaryear'},
                {name: 'custrecord_clu_il_solarperiod_isquarter'},
                {name: 'custrecord_clu_il_definitive'},
                {name: 'custrecord_clu_il_solper_vatsettcredits'},
                {name: 'custrecord_clu_il_solper_creditvatamount'},
                {name: 'custrecord_clu_il_solper_usedcreditvat'},
                {name: 'custrecord_clu_il_solper_usedannvatamt'},
                {name: 'custrecord_clu_il_solper_vatisclosed'},
                {name: 'custrecord_clu_il_solper_vatsetcompleted'},
                {name: 'custrecord_clu_il_solper_journalclosevat'},
                {name: 'custrecord_clu_il_solper_journalinterest'},
                {name: 'custrecord_clu_il_solper_journalpayment'},
                {name: 'custrecord_clu_il_solper_department'},
                {name: 'custrecord_clu_il_solper_class'},
                {name: 'custrecord_clu_il_solper_location'},
                {name: 'custrecord_clu_il_solper_f24'}
            ];

            periods = Searches.getResults({
                rectype: 'customrecord_clu_il_vat_subsolarperiods',
                filters: filters,
                cols: columns
            });

            periods = _.map(periods, function (period) {
                startDate = period.custrecord_clu_il_solarperiod_startdate ? nlapiStringToDate(period.custrecord_clu_il_solarperiod_startdate) : '';
                endDate = period.custrecord_clu_il_solarperiod_enddate ? nlapiStringToDate(period.custrecord_clu_il_solarperiod_enddate) : '';
                var creditsJSON = [];
                if (!_.isEmpty(period.custrecord_clu_il_solper_vatsettcredits)) {
                    try {
                        creditsJSON = JSON.parse(period.custrecord_clu_il_solper_vatsettcredits);
                    } catch (exc) {
                        nlapiLogExecution('ERROR', module.id + ' - [list]', 'Unable to parse custrecord_clu_il_solper_vatsettcredits for period with id ' + period.id);
                    }
                }
                return {
                    id: period.id,
                    startDateString: period.custrecord_clu_il_solarperiod_startdate,
                    startDate: startDate,
                    startDateTimestamp: startDate ? startDate.getTime() : 0,
                    endDateString: period.custrecord_clu_il_solarperiod_enddate,
                    endDate: endDate,
                    endDateTimestamp: endDate ? endDate.getTime() : 0,
                    taxPeriodName: period.custrecord_clu_il_taxperiodname,
                    taxPeriodId: period.custrecord_clu_il_taxperiod,
                    parentSubsidiarySolarYear: period.custrecord_clu_il_par_sub_solaryear,
                    isQuarter: period.custrecord_clu_il_solarperiod_isquarter == 'T',
                    isDefinitive: period.custrecord_clu_il_definitive == 'T',
                    credits: creditsJSON,
                    creditVatAmount: period.custrecord_clu_il_solper_creditvatamount,
                    usedCreditVatAmount: period.custrecord_clu_il_solper_usedcreditvat,
                    usedAnnualVatAmount: period.custrecord_clu_il_solper_usedannvatamt,
                    vatIsClosed: period.custrecord_clu_il_solper_vatisclosed == 'T',
                    vatSettlementsIsCompleted: period.custrecord_clu_il_solper_vatsetcompleted == 'T',
                    closingVatJournal: period.custrecord_clu_il_solper_journalclosevat,
                    interestsJournal: period.custrecord_clu_il_solper_journalinterest,
                    paymentJournal: period.custrecord_clu_il_solper_journalpayment,
                    department: period.custrecord_clu_il_solper_department,
                    classification: period.custrecord_clu_il_solper_class,
                    location: period.custrecord_clu_il_solper_location,
                    attachedF24: period.custrecord_clu_il_solper_f24
                };
            });
            nlapiLogExecution('DEBUG', module.id + ' - [list]', 'Found ' + periods.length + ' solar periods');
            return periods;

        };

        var _getPreviousSolarYear = function (solarYear) {
            var yearAsInt = parseInt(solarYear.solarYear, 10);
            var subsidiaryId = solarYear.subsidiary;
            var previousYearAsInt = yearAsInt - 1;

            return SolarYears.get({
                subsidiaryId: subsidiaryId,
                solarYear: previousYearAsInt
            });

        };


        var _getRemainingCredits = function (params) {
            var dateTo = params.dateTo;

            var solarYear = SolarYears.get({
                yearsIds: params.solarYear
            });

            var periods = _list({
                dateTo: dateTo,
                solarYears: solarYear.id
            });

            nlapiLogExecution('AUDIT', 'IL_VATSolarPeriods _getRemainingCredits', 'Found ' + periods.length + ' solar periods');
            nlapiLogExecution('DEBUG', 'IL_VATSolarPeriods _getRemainingCredits', 'Periods ' + JSON.stringify(periods));

            var totalPeriodsCreditVatAmount = _sumKey(periods, 'creditVatAmount');
            var totalPeriodsUsedCreditVatAmount = _sumKey(periods, 'usedCreditVatAmount');
            var remainingPeriodsCreditVatAmount = totalPeriodsCreditVatAmount - totalPeriodsUsedCreditVatAmount;

            nlapiLogExecution('AUDIT', 'IL_VATSolarPeriods _getRemainingCredits', 'totalPeriodsCreditVatAmount ' + totalPeriodsCreditVatAmount);
            nlapiLogExecution('AUDIT', 'IL_VATSolarPeriods _getRemainingCredits', 'totalPeriodsUsedCreditVatAmount ' + totalPeriodsUsedCreditVatAmount);
            nlapiLogExecution('AUDIT', 'IL_VATSolarPeriods _getRemainingCredits', 'remainingPeriodsCreditVatAmount (totalPeriodsCreditVatAmount - totalPeriodsUsedCreditVatAmount) ' + remainingPeriodsCreditVatAmount);

            var creditRefund = parseFloat(solarYear.creditRefund || 0);
            nlapiLogExecution('AUDIT', 'IL_VATSolarPeriods _getRemainingCredits', 'remainingPeriodsCreditVatAmount ' + remainingPeriodsCreditVatAmount);

            var totalAnnualCreditVatAmount = parseFloat(solarYear.annualCreditVatAmount || 0);
            var totalAnnualUsedCreditVatAmount = _sumKey(periods, 'usedAnnualVatAmount');
            var remainingAnnualCreditVatAmount = totalAnnualCreditVatAmount - totalAnnualUsedCreditVatAmount - creditRefund;

            nlapiLogExecution('AUDIT', 'IL_VATSolarPeriods _getRemainingCredits', 'totalAnnualCreditVatAmount ' + totalAnnualCreditVatAmount);
            nlapiLogExecution('AUDIT', 'IL_VATSolarPeriods _getRemainingCredits', 'totalAnnualUsedCreditVatAmount ' + totalAnnualUsedCreditVatAmount);
            nlapiLogExecution('AUDIT', 'IL_VATSolarPeriods _getRemainingCredits', 'remainingAnnualCreditVatAmount ' + remainingAnnualCreditVatAmount);

            var annualVatDeposit = solarYear.annualDepositVatAmount;
            nlapiLogExecution('AUDIT', 'IL_VATSolarPeriods _getRemainingCredits', 'annualVatDeposit (totalAnnualCreditVatAmount - totalAnnualUsedCreditVatAmount - creditRefund)' + annualVatDeposit);

            var previousSolarYear = _getPreviousSolarYear(solarYear);

            var previousYearPeriods = _list({
                solarYears: previousSolarYear.id
            });

            var previousYearTotalPeriodsCreditVatAmount = _sumKey(previousYearPeriods, 'creditVatAmount');
            var previousYearTotalPeriodsUsedCreditVatAmount = _sumKey(previousYearPeriods, 'usedCreditVatAmount');
            var previousYearRemainingPeriodsCreditVatAmount = previousYearTotalPeriodsCreditVatAmount - previousYearTotalPeriodsUsedCreditVatAmount;

            nlapiLogExecution('AUDIT', 'IL_VATSolarPeriods _getRemainingCredits', 'previousYearTotalPeriodsCreditVatAmount ' + previousYearTotalPeriodsCreditVatAmount);
            nlapiLogExecution('AUDIT', 'IL_VATSolarPeriods _getRemainingCredits', 'previousYearTotalPeriodsUsedCreditVatAmount ' + previousYearTotalPeriodsUsedCreditVatAmount);
            nlapiLogExecution('AUDIT', 'IL_VATSolarPeriods _getRemainingCredits', 'previousYearRemainingPeriodsCreditVatAmount (previousYearTotalPeriodsCreditVatAmount-previousYearTotalPeriodsUsedCreditVatAmount)' + previousYearRemainingPeriodsCreditVatAmount);

            var previousYearTotalAnnualCreditVatAmount = parseFloat(previousSolarYear.annualCreditVatAmount || 0);
            var previousYearTotalAnnualUsedCreditVatAmount = _sumKey(previousYearPeriods, 'usedAnnualVatAmount');
            var previousYearRemainingAnnualCreditVatAmount = previousYearTotalAnnualCreditVatAmount - previousYearTotalAnnualUsedCreditVatAmount;

            nlapiLogExecution('AUDIT', 'IL_VATSolarPeriods _getRemainingCredits', 'previousYearTotalAnnualCreditVatAmount ' + previousYearTotalAnnualCreditVatAmount);
            nlapiLogExecution('AUDIT', 'IL_VATSolarPeriods _getRemainingCredits', 'previousYearTotalAnnualUsedCreditVatAmount ' + previousYearTotalAnnualUsedCreditVatAmount);
            nlapiLogExecution('AUDIT', 'IL_VATSolarPeriods _getRemainingCredits', 'previousYearRemainingAnnualCreditVatAmount ' + previousYearRemainingAnnualCreditVatAmount);

            var previousYearAnnualVatDeposit = parseFloat(previousSolarYear.annualDepositVatAmount);

            var previousYearTotalCreditVatAmount = previousYearRemainingPeriodsCreditVatAmount + previousYearRemainingAnnualCreditVatAmount + previousYearAnnualVatDeposit;

            nlapiLogExecution('AUDIT', 'IL_VATSolarPeriods _getRemainingCredits', 'previousYearAnnualVatDeposit ' + previousYearAnnualVatDeposit);
            nlapiLogExecution('AUDIT', 'IL_VATSolarPeriods _getRemainingCredits', 'previousYearTotalCreditVatAmount (previousYearRemainingPeriodsCreditVatAmount + previousYearRemainingAnnualCreditVatAmount + previousYearAnnualVatDeposit)' + previousYearTotalCreditVatAmount);

            return {
                remainingPeriodsCreditVatAmount: remainingPeriodsCreditVatAmount,
                remainingAnnualCreditVatAmount: remainingAnnualCreditVatAmount,
                annualVatDeposit: annualVatDeposit,
                previousYearTotalCreditVatAmount: previousYearTotalCreditVatAmount,
                creditRefund: creditRefund
            }
        };

        return {
            list: _list,
            getDateRange: _getDateRange,
            getRemainingCredits: _getRemainingCredits
        }
    });


var isDebugging = false;


var isDebuggingSubsidiary = true;
var debuggingSubsidiary = 31;

var isDebuggingPeriod = false;
var DebuggingPeriodlId = 495;

var isDebuggingSectional = true;
var DebuggingSectionalId = 950;


var workingInDev = (nlapiGetContext().getCompany() == 'TSTDRV1191966');
if (!workingInDev){
    isDebugging = false;
    isDebuggingSubsidiary = false;
    isDebuggingPeriod = false;
    isDebuggingSectional = false;
}

var GLOBAL_schedScriptHandler;

if (!isDebugging){

    var myGovernanceThreshold = 200, // RESCHEDULE WHEN REMAINING UNITS ARE LOWER THAN THIS PARAM
        myDurationThreshold = 10; // RESCHEDULE WHEN RUNNING FOR MORE MINUTES THAN THIS PARAM

    GLOBAL_schedScriptHandler = new SchedScriptHandler();
    GLOBAL_schedScriptHandler.init(myGovernanceThreshold, myDurationThreshold);
} else {
    GLOBAL_schedScriptHandler = {};

    GLOBAL_schedScriptHandler.checkIfICanContinueOrRescheduleScript = function(){

    }
}

define('VAT_IntegrityCheckerAndCacheInvalidator', ['CLU_Searches_v3', 'IL_IntegrityManager', 'IL_VATSolarYears', 'IL_VATSolarPeriods', 'module'],
    function (Search, IntegrityManager, SolarYears, SolarPeriods, module) {

        function _getSolarYears(solarYears) {
            var solarYearsSrch;
            if(typeof GLOBAL_schedScriptHandler!="undefined"){GLOBAL_schedScriptHandler.checkIfICanContinueOrRescheduleScript();}
            solarYearsSrch = SolarYears.list({
                yearsIds: solarYears,
                fromSolarYear: '2018'
            });
            logIfNotDebug('DEBUG', module.id + ' - [getSolarYears]', 'Found ' + solarYearsSrch.length + ' solarYears');
            return solarYearsSrch;
        }

        function _getPeriods(params) {
            var solarPeriods,
                startDateTimestamp,
                endDateTimestamp;

            var periodsIds = params.periodsIds;
            var startDateStr = params.startDateStr;
            var endDateStr = params.endDateStr;
            var solarYears = params.solarYears;
            var includeDefinitivePeriods = params.includeDefinitivePeriods;


            if(typeof GLOBAL_schedScriptHandler!="undefined"){GLOBAL_schedScriptHandler.checkIfICanContinueOrRescheduleScript();}
            solarPeriods = SolarPeriods.list({
                periodsIds: periodsIds,
                solarYears: solarYears,
                isDefinitive: includeDefinitivePeriods
            });

            if (typeof startDateStr != 'undefined' && typeof endDateStr != 'undefined') {
                startDateTimestamp = nlapiStringToDate(startDateStr).getTime();
                endDateTimestamp = nlapiStringToDate(endDateStr).getTime();
            }

            solarPeriods = _.map(solarPeriods, function (period, periodIndex) {
                period.isInRange = true;//se non vengono specificate startDate e endDate l'aggregate comprenderà tutti i periodi dell'anno
                if (typeof startDateTimestamp != 'undefined' && typeof endDateTimestamp != 'undefined') {
                    period.isInRange = period.startDateTimestamp <= endDateTimestamp && period.endDateTimestamp >= startDateTimestamp;
                }
                /*
                 period.startImponibile = periodIndex > 0 ? solarPeriods[periodIndex - 1].finalImponibile || 0 : 0;
                 period.startImpostaDetraibile = periodIndex > 0 ? solarPeriods[periodIndex - 1].finalImpostaDetraibile || 0 : 0;
                 period.startImpostaIndetraibile = periodIndex > 0 ? solarPeriods[periodIndex - 1].finalImpostaIndetraibile || 0 : 0;
                 period.startPageNumber = periodIndex > 0 ? solarPeriods[periodIndex - 1].finalPageNumber || 0 : 0;*/
                return period;
            });

            if (typeof startDateTimestamp != 'undefined' && typeof endDateTimestamp != 'undefined') {
                solarPeriods = _.filter(solarPeriods, function (period) {
                    return period.endDateTimestamp >= startDateTimestamp
                });
            }

            solarPeriods = _.sortBy(solarPeriods, 'startDateTimestamp');

            return _.groupBy(solarPeriods, 'parentSubsidiarySolarYear');
        }

        var _run = function(){

        var solarYears = _getSolarYears();

        var periods = _getPeriods({
            solarYears: _.pluck(solarYears, 'id'),
            includeDefinitivePeriods: true
        });
        var isThereIntegrityErrors = false;
        var allSubsidiariesPeriodsIntegrityStatus = {};
        _.each(solarYears, function (solarYear, solarYearsIndex) {

            if (isDebuggingSubsidiary && debuggingSubsidiary){
                if (parseInt(solarYear.subsidiary,10) != debuggingSubsidiary){
                    logIfNotDebug('AUDIT', 'core debug progress', 'Skipping subsidiary is not '+debuggingSubsidiary+' in debug mode' );
                    return;
                }
            }

            _.each(periods[solarYear.id], function (period, solarPeriodsIndex) {
                if(typeof GLOBAL_schedScriptHandler!="undefined"){GLOBAL_schedScriptHandler.checkIfICanContinueOrRescheduleScript();}
                logIfNotDebug('AUDIT', 'core debug progress univocity', 'Starting managing period '+(solarYearsIndex+1)+'/'+solarYears.length+' - '+solarPeriodsIndex);

                var currentVATIsIntactResults = IntegrityManager.processVatIntegrity(GLOBAL_schedScriptHandler, period, solarYear.subsidiary);
                if(currentVATIsIntactResults){
                    isThereIntegrityErrors = true;
                    if(typeof allSubsidiariesPeriodsIntegrityStatus[solarYear.subsidiary] == 'undefined'){
                        allSubsidiariesPeriodsIntegrityStatus[solarYear.subsidiary] = {};
                    }
                    allSubsidiariesPeriodsIntegrityStatus[solarYear.subsidiary][period.taxPeriodName] = currentVATIsIntactResults;
                }
            });
        });

        if(isThereIntegrityErrors){

            logIfNotDebug('AUDIT', 'core debug progress', 'Going to send email' );

            _sendEmail(allSubsidiariesPeriodsIntegrityStatus);
        }

        logIfNotDebug('AUDIT', 'core debug progress', 'END' );
    };

    var _sendEmail = function(allSubsidiariesPeriodsIntegrityStatus){
        var recipient = 'vat_integrity_daemon@clustin.com';
        var context = nlapiGetContext();
        var emailSubject = '[NS#' + context.getCompany() + ' IAL VAT INTEGRITY ERROR]';
        var emailBody = "";
        if(allSubsidiariesPeriodsIntegrityStatus){
            emailBody = JSON.stringify(allSubsidiariesPeriodsIntegrityStatus);
        }
        var sender = -5;
        logIfNotDebug('AUDIT', '_sendEmail', 'going to sent integrity VAT status notification to: ' + recipient);
        nlapiSendEmail(sender, recipient, emailSubject, emailBody);
        logIfNotDebug('AUDIT', '_sendEmail', 'integrity VAT status notification sent');
    };

    return {
        run: _run
    }
});

var logIfNotDebug = function (type, title, text) {
    if (!isDebugging) {
        nlapiLogExecution(type, title, text)
    }
}

run = function () {
    return require('VAT_IntegrityCheckerAndCacheInvalidator').run();
};