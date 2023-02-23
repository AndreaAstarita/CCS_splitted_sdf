// -------------------------------------------------------------------------------
// source files tracked by: COMMIT="b695ad26a1f4abe677dab30754f1d06a53a42d04", TAG="b695ad26a1f4abe677dab30754f1d06a53a42d04"
//    C:\_Projects\ExtLibraries\almond\0.3.1\almond.min.js
//    C:\_Projects\ExtLibraries\underscore\1.8.3\underscore.min.js
//    C:\_Projects\CLU_Libs\Logger\v1\SL_Log.js
//    C:\_Projects\CLU_Libs\ObjectBaseExtender\v1\SL_Object.js
//    C:\_Projects\CLU_Libs\ScheduledScriptHandler\v1\SL_ScheduledScripts.js
//    C:\_Projects\CLU_Libs\Searches\v4\CLU_Searches_v4.js
//    C:\_Projects\CLU_Libs\Searches\v3\CLU_Searches_v3.js
//    units\VATRegister\modules\IL_VATSolarYears.js
//    C:\_Projects\CLU_Libs\Searches\v2\CLU_Searches_v2.js
//    units\VATRegister\modules\IL_VATSolarPeriods.js
//    C:\_Projects\CLU_Libs\TemplateProvider\v1\CLU_TemplateProvider_v1.js
//    C:\_Projects\CLU_Libs\TemplateMerger\v1\CLU_TemplateMerger.js
//    units\VATRegister\modules\IL_VATRegisters.js
//    units\VATRegister\modules\IL_VATTypes.js
//    units\VATRegister\modules\IL_VATSectionals.js
//    C:\_Projects\CLU_Libs\PeriodsUtils\v2\CLU_Periods_utils_v2.js
//    C:\_Projects\CLU_Libs\JSONUtils\v1\CLU_JSONUtils.js
//    C:\_Projects\CLU_Libs\Cache\v2\CLU_Cache.js
//    units\VAT\modules\VATEntries.js
//    C:\_Projects\CLU_Libs\Searches\v1\CLU_Searches.js
//    modules\CONFIG\modules\CONFIG_Model.js
//    units\VAT\modules\VATSettlement.js
//    units\VATRegister\modules\IL_VATRegister.js
//    units\VATRegister\scheduled\IL_VATRegisterSync.js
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
define('CLU_Searches_v4', ['module'],
    function (module) {

        // now is possible to force to not reschedule during long time data extractions
        var _getAllResultsFromASearch = function (oSearch, schedScriptHandler, enableLogs, doNotReschedule) {
            var oaResults = [];
            var oaTmpResults = [];
            var oResultSet = oSearch.runSearch();
            oSearch = null;

            var nTotPagineEstratte = 0;
            do
            {

                nlapiLogExecution('DEBUG', module.id + ' - [getAllResultsFromASearch]', 'Start Getting results for page: ' + nTotPagineEstratte);

                oaTmpResults = oResultSet.getResults(nTotPagineEstratte * 1000,
                    (nTotPagineEstratte + 1) * 1000);

                if (oaTmpResults == null) {
                    oaTmpResults = [];
                }

                oaResults = oaResults.concat(oaTmpResults);
                nTotPagineEstratte++;
                if (typeof(schedScriptHandler) != 'undefined' && schedScriptHandler != null) {

                    nlapiLogExecution('AUDIT', module.id + ' - [getAllResultsFromASearch]', 'doNotReschedule: ' + doNotReschedule);

                    if(!doNotReschedule){
                        nlapiLogExecution('AUDIT', module.id + ' - [getAllResultsFromASearch]', 'rescheduling');
                        schedScriptHandler.checkIfICanContinueOrRescheduleScript();
                    }

                }

                nlapiLogExecution('DEBUG', module.id + ' - [getAllResultsFromASearch]', 'End, got results for page: ' + nTotPagineEstratte + ' records: ' + oaResults.length);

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
                    enableLogs = p.enableLogs || null,
                    doNotReschedule = p.doNotReschedule || false;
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

            var Rst = _getAllResultsFromASearch(Srch, schedScriptHandler, null, doNotReschedule);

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
                {name: 'custrecord_clu_il_vat_calculation_method'},
                {name: 'custrecord_clu_il_vat_erarioaccount'},
                {name: 'custrecord_clu_il_vat_creditrefund'},
                {name: 'custrecord_clu_il_vat_annualcreditretriv'},
                {name: 'custrecord_clu_il_vat_zerolinesenabled'},
                {name: 'custrecord_clu_il_vat_interestaccount'},
                {name: 'custrecord_clu_il_vat_purchaseaccount'},
                {name: 'custrecord_clu_il_vat_salesaccount'},
                {name: 'custrecord_clu_il_vat_rchnazadhocsection'},
                {name: 'custrecord_clu_il_vat_alwaysvalidate_dat'},
                {name: 'custrecord_clu_il_vat_alwayscheckgaps'},
				{name: 'custrecord_clu_il_generate_annual_aggreg'},
				{name: 'custrecord_clu_il_vat_period_numb_regis'},
				{name: 'custrecord_clu_il_vat_data_dal_reg_iva'}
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
                    calculationMethod: year.custrecord_clu_il_vat_calculation_method,
                    erarioAccount: year.custrecord_clu_il_vat_erarioaccount,
                    purchaseAccount: year.custrecord_clu_il_vat_purchaseaccount,
                    interestAccount: year.custrecord_clu_il_vat_interestaccount,
                    salesAccount: year.custrecord_clu_il_vat_salesaccount,
                    annualCreditVatAmountAlreadyRetrived: year.custrecord_clu_il_vat_annualcreditretriv == 'T',
                    creditRefund: year.custrecord_clu_il_vat_creditrefund,
                    includeZeroLines: year.custrecord_clu_il_vat_zerolinesenabled == 'T',
                    useReverseChargeNationalAdHocSection: year.custrecord_clu_il_vat_rchnazadhocsection == 'T',
                    validateDate: year.custrecord_clu_il_vat_alwaysvalidate_dat == 'T',
                    checkGaps: year.custrecord_clu_il_vat_alwayscheckgaps == 'T',
					generateAnnualAggregate: year.custrecord_clu_il_generate_annual_aggreg == 'T',
					periodNumberingRegister: year.custrecord_clu_il_vat_period_numb_regis == 'T',
					annualVatRegStartDate: year.custrecord_clu_il_vat_data_dal_reg_iva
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
                {name: 'custrecord_clu_il_solper_f24'},
                {name: 'custrecord_clu_il_sp_addcred_period_prec'},
                {name: 'custrecord_clu_il_sp_addcred_period_used'},
                {name: 'custrecord_clu_il_sp_addcred_period_rema'},
                {name: 'custrecord_clu_il_sp_addcred_annual_comp'},
                {name: 'custrecord_clu_il_sp_addcred_annual_used'},
                {name: 'custrecord_clu_il_sp_addcred_annual_rema'},
                {name: 'custrecord_clu_il_sp_addcred_inter_iva_t'},
                {name: 'custrecord_clu_il_solper_cred_per_prec'},
                {name: 'custrecord_clu_il_solper_inter_dovuti'}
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
                    attachedF24: period.custrecord_clu_il_solper_f24,
                    custrecord_clu_il_sp_addcred_period_prec: period.custrecord_clu_il_sp_addcred_period_prec, //Previous Period Credit VAT Amount
                    custrecord_clu_il_sp_addcred_period_used: period.custrecord_clu_il_sp_addcred_period_used, //Previous Period Credit VAT Amount used in compensation in this period
                    custrecord_clu_il_sp_addcred_period_rema: period.custrecord_clu_il_sp_addcred_period_rema, //Previous Period Credit VAT Amount Remaining
                    custrecord_clu_il_sp_addcred_annual_comp: period.custrecord_clu_il_sp_addcred_annual_comp, //Annual Credit VAT Amount Available
                    custrecord_clu_il_sp_addcred_annual_used: period.custrecord_clu_il_sp_addcred_annual_used, //Annual Credit VAT Amount used in compensation in this period
                    custrecord_clu_il_sp_addcred_annual_rema: period.custrecord_clu_il_sp_addcred_annual_rema, //Annual Credit VAT Amount Remaining
                    custrecord_clu_il_sp_addcred_inter_iva_t: period.custrecord_clu_il_sp_addcred_inter_iva_t, //Interests Due for Quarterly VAT Settlements
                    custrecord_clu_il_solper_cred_per_prec: period.custrecord_clu_il_solper_cred_per_prec,
                    custrecord_clu_il_solper_inter_dovuti: period.custrecord_clu_il_solper_inter_dovuti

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
            var calculationMethod = solarYear.calculationMethod;

            return {
                remainingPeriodsCreditVatAmount: remainingPeriodsCreditVatAmount,
                remainingAnnualCreditVatAmount: remainingAnnualCreditVatAmount,
                annualVatDeposit: annualVatDeposit,
                calculationMethod: calculationMethod,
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
define('CLU_TemplateProvider_v1', ['module'],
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

        return {
            getTemplateFromName: _getTemplateFromName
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
define('IL_VATRegisters', ['CLU_Searches_v2', 'module'],
    function (Search, module) {

        var _list = function (options) {

            var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');

            var registersSrch;
            var filters = [];

	        if(typeof options != 'undefined') {
                if (!_.isEmpty(options.registersIds)) {
                    filters.push(new nlobjSearchFilter('internalid', null, 'anyof', options.registersIds));
                }
                if (!_.isEmpty(options.subsidiaries)) {
                    // DONE MultiselectVSSubsidiary register SUB FILTER

                    if (isOW) {
                        filters.push(new nlobjSearchFilter('custrecord_clu_il_vatregisters_subs', null, 'anyof', options.subsidiaries));
                    }

                }
            }
            //$SSHCHECK$
            registersSrch = Search.getResults({
                ssid: 'customsearch_clu_il_vat_registers_2',
                filters: filters
            });
            nlapiLogExecution('DEBUG', module.id + ' - [list]', 'Found ' + registersSrch.length + ' registers');
            return registersSrch
        };

        return {
            list: _list
        }
    }
);
define('IL_VATTypes', ['CLU_Searches_v2', 'module'],
    function (Search, module) {

        var _list = function (typesIds) {
            var typesSrch;
            var filters = [];

            if (!_.isEmpty(typesIds)) {
                filters.push(new nlobjSearchFilter('internalid', null, 'anyof', typesIds));
            }
            //$SSHCHECK$
            typesSrch = Search.getResults({
                ssid: 'customsearch_clu_il_vattype_vatregister',
                filters: filters
            });
            nlapiLogExecution('DEBUG', module.id + ' - [list]', 'Found ' + typesSrch.length + ' types');
            return typesSrch
        };

        return {
            list: _list
        }
    }
);
define('IL_VATSectionals', ['CLU_Searches_v2', 'module'],
    function (Search, module) {

        var _list = function (params) {
            var sectionalsSrch;
            var filters = [];
            var sectionals;
            var solarYears;
            var registers;
            if (typeof params != 'undefined') {
                sectionals = params.sectionals;
                solarYears = params.solarYears;
                registers = params.registers;
            }

            nlapiLogExecution('AUDIT','core IL_VATSectionals', 'params: ' + JSON.stringify(params));

            if (!_.isEmpty(sectionals)) {
                nlapiLogExecution('DEBUG', module.id + ' - [list]', 'adding filter sectionals anyOf: ' + JSON.stringify(sectionals));
                filters.push(new nlobjSearchFilter('internalid', null, 'anyof', sectionals));
            }
            if (!_.isEmpty(solarYears)) {
                nlapiLogExecution('DEBUG', module.id + ' - [list]', 'adding filter solar years anyOf: ' + JSON.stringify(solarYears));
                filters.push(new nlobjSearchFilter('custrecord_clu_il_sectionals_solaryear', null, 'anyof', solarYears));
            }
            if (!_.isEmpty(registers)) {
                nlapiLogExecution('DEBUG', module.id + ' - [list]', 'adding filter registers anyOf: ' + JSON.stringify(registers));
                filters.push(new nlobjSearchFilter('custrecord_clu_il_sectional_registers', null, 'anyof', registers));
            }
            //$SSHCHECK$
            sectionalsSrch = Search.getResults({
                ssid: 'customsearch_clu_il_vat_sectionals_2',
				filters: filters,
				cols: [{name: 'custrecord_il_start_from_page_num'}]
            });
            nlapiLogExecution('DEBUG', module.id + ' - [list]', 'Found ' + sectionalsSrch.length + ' sectionals');

            var mappedSectionals = _.map(sectionalsSrch, function (entry) {
                var lastPageNumObj = entry.custrecord_clu_il_sectionals_lastpage;
                try {
                    lastPageNumObj = JSON.parse(lastPageNumObj);
                } catch (exc) {
                    lastPageNumObj = {};
                }

                return {
                    id: entry.id,
                    name: entry.name,
                    subsidiary: entry.custrecord_clu_il_sectionals_sub,
                    subsidiary_text: entry.custrecord_clu_il_sectionals_sub_text,
                    register: entry.custrecord_clu_il_sectional_registers,
                    register_text: entry.custrecord_clu_il_sectional_registers_text,
                    sectionalType: entry.custrecord_clu_il_sectionals_type,
                    sectionalType_text: entry.custrecord_clu_il_sectionals_type_text,
                    subSectional: entry.custrecord_clu_il_sectionals_subsect,
                    subSectional_tetx: entry.custrecord_clu_il_sectionals_subsect_text,
                    year: entry.custrecord_clu_il_sectionals_yearn,
                    vatType: entry.custrecord_clu_il_sect_vattype,
                    vatType_text: entry.custrecord_clu_il_sect_vattype_text,
                    order: entry.CUSTRECORD_CLU_IL_SECTIONALS_TYPE_custrecord_clu_il_secttype_order,
                    lastPageNumbers: lastPageNumObj,
					lastUpdate: entry.custrecord_clu_il_sectionals_lastupdate,
					startPageNum: entry.custrecord_il_start_from_page_num
                }
            });

            return _.sortBy(mappedSectionals, function (sectional) {
                return parseInt(sectional.order)
            });
        };

        return {
            list: _list
        }
    }
);
define('CLU_Periods_utils_v2', ['module', 'CLU_Searches_v2'],
    function (module, Searches) {

        // TODO FUNZIONE ERRATA, DEVE ARRIVARE ANCHE IL FISCAL CALENDAR O LA SUBSIDIARY (tramite la quale viene determinato il fiscal calendar)
        // USATO SOLO DALLA LIBRERIA CACHE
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

        // TODO: DEVE ARRIVARE LA SUBSIDIARY IN MODO CHE SI POSSA INOLTRARE ALLA LIST
        // USATO SOLO DALLA LIBRERIA CACHE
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
                    // TODO ERRATO! Questo deve essere passato da fuori, se non specificato (SOLO IN QUESTO RAMO) dovremmo lanciare eccezione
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

        //modifica temporanea per EVISO / VINO 75
        var useCache = false;

        try {
            var CTX = nlapiGetContext();
            var EnvId = CTX.getCompany();
            var isEvisoProd = (EnvId == '3660741');
            var isV75Prod = (EnvId == '4138857');

            nlapiLogExecution('AUDIT', 'issuecache', 'EnvId: ' + EnvId);
            nlapiLogExecution('AUDIT', 'issuecache', 'is V Prod: ' + isV75Prod);
            nlapiLogExecution('AUDIT', 'issuecache', 'is E Prod: ' + isEvisoProd);

            if (isV75Prod || isEvisoProd){
                useCache = true;
            }

            nlapiLogExecution('AUDIT', 'issuecache', 'useCache: ' + useCache);
        } catch(exc){
            nlapiLogExecution('ERROR', 'issuecache', 'cant understand env id due to: ' +exc.toString());
        }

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

                nlapiLogExecution('AUDIT', module.id + '_deletedRecord issuecache', 'heavyRealignRequired ' + heavyRealignRequired);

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
                        //nlapiLogExecution('AUDIT', 'core cache refresh', 'Going to _getFileName');
                        fileName = _getFileName(flowId, subsidiary, periodId);
                        //nlapiLogExecution('AUDIT', 'core cache refresh issuecache', 'Going to get periodsLastCached');

                        nlapiLogExecution('AUDIT', 'core cache refresh issuecache', 'useCache: ' + useCache);


                        if (useCache){
                            if (periodsLastCached[fileName] && periodsLastCached[fileName].lastCached) {
                                periodLastCachedDate = new Date(periodsLastCached[fileName].lastCached);
                                periodLastCachedDate.setDate(periodLastCachedDate.getDate() - 1);
                            } else {
                                periodsLastCached[fileName] = {};
                                cachedPeriod = {};
                            }
                        }
                        else{
                            //NO LONGER CONSIDERS THE LATEST UPDATE
                            periodsLastCached[fileName] = {};
                            cachedPeriod = {};
                        }

                        //nlapiLogExecution('AUDIT', 'core cache refresh issuecache', 'periodLastCachedDate ' + periodLastCachedDate);

                        if (_.keys(cachedPeriod).length > 0) {
                            if (periodLastCachedDate) {
                                //nlapiLogExecution('AUDIT', 'core cache refresh issuecache', 'Going to _getKeysToBeRemoved');
                                keysToBeRemoved = _getKeysToBeRemoved(cachedPeriod, periodLastCachedDate, searchId, schedScriptHandler);
                            }

                            //nlapiLogExecution('DEBUG', module.id + '_deletedRecord', 'keysToBeRemoved: ' + JSON.stringify(keysToBeRemoved));

                            _.each(keysToBeRemoved, function (key) {
                                cachedPeriod = _.omit(cachedPeriod, key);
                                nlapiLogExecution('DEBUG', module.id + '_deletedRecord', 'Removed line ' + key + ' from cache');
                            });
                        }
                        //nlapiLogExecution('DEBUG', module.id + ' extraction filter', 'periodsIds ' + JSON.stringify(periodsIds) + ' periodsType: ' + periodsType);
                        //nlapiLogExecution('DEBUG', module.id + ' extraction filter', 'periodDateRange ' + JSON.stringify(periodDateRange) + ' periodId: ' + periodId);

                        //nlapiLogExecution('DEBUG', module.id + ' extraction filter', 'periodDateRange[periodId].filter: ' + periodDateRange[periodId].filter + ' subsidiary: ' + subsidiary);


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
                                if (!isV75Prod){
                                    schedScriptHandler.checkIfICanContinueOrRescheduleScript()
                                }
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

                            internalIds = null;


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

                                                    internalIds = null;
                                                    keysToBeRemoved = _.pluck(keysToBeRemoved, 'id');
                                                    _.each(keysToBeRemoved, function (key) {
                                                        cachedPeriodsDataToBeFixed[inclusivePeriod.id] = _.omit(cachedPeriodsDataToBeFixed[inclusivePeriod.id], key);
                                                    });
                                                    var zippedPeriodToBeFixedData = JSONUtils.zip(cachedPeriodsDataToBeFixed[inclusivePeriod.id]);

                                                    keysToBeRemoved = null;

                                                    var periodToBeFixedFileName = _getFileName(flowId, subsidiary, inclusivePeriod.id);
                                                    _saveFile(zippedPeriodToBeFixedData, periodToBeFixedFileName, cachedFS, schedScriptHandler);

                                                    zippedPeriodToBeFixedData = null;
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

                nlapiLogExecution('AUDIT', 'core generateAndSaveFile _getCache [P'+periodsIds+'][S'+subsidiary+']', 'getting entries from search');

                periodsData = _runSearch({
                    searchId: searchId,
                    savedSearchLabelsMap: savedSearchLabelsMap,
                    indexByFields: indexByFields,
                    periodsIds: periodsIds,
                    periodsType: periodsType,
                    subsidiary: subsidiary
                }, schedScriptHandler);
            } else {

                nlapiLogExecution('AUDIT', 'core generateAndSaveFile _getCache [P'+periodsIds+'][S'+subsidiary+']', 'getting entries from files');

                cachedFS = _getCachedFileSystem(schedScriptHandler);

                //nlapiLogExecution('AUDIT', 'core generateAndSaveFile _getCache TEMP [P'+periodsIds+'][S'+subsidiary+']', 'cachedFS: ' + JSON.stringify(cachedFS));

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

                    //nlapiLogExecution('AUDIT', 'core generateAndSaveFile _getCache [P'+periodsIds+'][S'+subsidiary+']', 'fileName: ' + fileName);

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

            //_CreateJSONFile('periodsData' + periodsIds.join('_'), JSON.stringify(periodsData));

            //nlapiLogExecution('AUDIT', 'core generateAndSaveFile _getCache TEMP', 'got periodsData, length: ' + JSON.stringify(periodsData));

            return periodsData
        };

        return {
            refresh: _refresh,
            getFileName: _getFileName,
            get: _get,
            getConfig: _getConfig
        }
    });

define('VATEntries', ['CLU_Cache_v2', 'CLU_Searches_v3', 'IL_VATSectionals', 'module'],
    function (Cache, CLU_Searches_v3, VATSectionals, module) {

        function _getEntries(options) {
            var entriesGrpByPeriod;
            var periodsIds = typeof options.periodsIds == 'string' || typeof options.periodsIds == 'number' ? [options.periodsIds] : options.periodsIds;

            // search for default sectional and sectional type id for acquisti sectional
            // used for move single tax code from RCH to acquisti in case of mixed RCH

            var AcquistiSectionalType = 9;
            var sectionalFilters = [
                new nlobjSearchFilter('custrecord_clu_il_sectionals_type', null, 'is', AcquistiSectionalType)
            ];

            if(typeof GLOBAL_schedScriptHandler!="undefined"){GLOBAL_schedScriptHandler.checkIfICanContinueOrRescheduleScript();}
            var PeriodYear = nlapiStringToDate(nlapiLookupField('taxperiod', periodsIds, 'enddate')).getFullYear();

            var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');
            if (isOW) {
                sectionalFilters.push(new nlobjSearchFilter('custrecord_clu_il_sectionals_sub', null, 'is', options.subsidiary))
            }

            sectionalFilters.push(new nlobjSearchFilter('custrecord_clu_il_vat_solaryear', 'custrecord_clu_il_sectionals_solaryear', 'equalto', PeriodYear));
            var Columns = [
                {name: 'internalid'},
                {name: 'custrecord_clu_il_sectional_registers'},
                {name: 'custrecord_clu_il_sectionals_subsect'}
            ];

            if(typeof GLOBAL_schedScriptHandler!="undefined"){GLOBAL_schedScriptHandler.checkIfICanContinueOrRescheduleScript();}
            var DefaultAcquistiSectionals = CLU_Searches_v3.getResults({
                rectype: 'customrecord_il_seqnum_sectionals',
                filters: sectionalFilters,
                cols: Columns
            });

            var AcquistiSectionalId = 0;
            var AlreadyFound = false;
            var LastSectional = null;
            _.each(DefaultAcquistiSectionals, function (DefaultAcquistiSectional) {
                if (DefaultAcquistiSectional.custrecord_clu_il_sectional_registers_text == 'Default' && DefaultAcquistiSectional.custrecord_clu_il_sectionals_subsect_text == 'Default') {

                    if (AlreadyFound) {
                        throw 'VATENT_003: multiple default sectional for purchase for subsidiary ('+options.subsidiary+') DefaultAcquistiSectional : ' + JSON.stringify(DefaultAcquistiSectional) + ' AcquistiSectionalId : ' + JSON.stringify(LastSectional)
                    }

                    AcquistiSectionalId = DefaultAcquistiSectional.internalid;
                    LastSectional = JSON.parse(JSON.stringify(DefaultAcquistiSectional))
                    AlreadyFound = true;
                }
            });

            if (AcquistiSectionalId == 0) {
                throw 'VATENT_001: cant find default purchase sectional, please contact support'
            }

            nlapiLogExecution('AUDIT', 'core generateAndSaveFile _getVATSettlement isDefinitive', 'options.isDefinitive: ' + options.isDefinitive + ' options.isLiveContext: ' + options.isLiveContext);


	        var isEvisoProd = false;
	        var isV75Prod = false;
	        try {
		        var CTX = nlapiGetContext();
		        var EnvId = CTX.getCompany();
		        isEvisoProd = (EnvId == '3660741');
		        isV75Prod = (EnvId == '4138857');

	        } catch(exc){

	        }

	        var localSchedScriptHandler = typeof GLOBAL_schedScriptHandler == 'undefined' ? undefined : GLOBAL_schedScriptHandler;


	        if(isV75Prod){
		        localSchedScriptHandler = undefined;
	        }

            if (options.isDefinitive || options.isLiveContext) {
                if(typeof GLOBAL_schedScriptHandler!="undefined"){GLOBAL_schedScriptHandler.checkIfICanContinueOrRescheduleScript();}

                nlapiLogExecution('AUDIT', 'core generateAndSaveFile _getVATSettlement', 'Going to Cache.get: ' + JSON.stringify(periodsIds) + ' options.subsidiary: ' + options.subsidiary);

                entriesGrpByPeriod = Cache.get({
                    flowId: 'VAT_REG',
                    subsidiary: options.subsidiary,
                    periodsIds: periodsIds,
                    doNotUseCache: options.doNotUseCache,
                    schedScriptHandler: localSchedScriptHandler
                });


            } else {
                if(typeof GLOBAL_schedScriptHandler!="undefined"){GLOBAL_schedScriptHandler.checkIfICanContinueOrRescheduleScript();}

                nlapiLogExecution('AUDIT', 'core generateAndSaveFile _getVATSettlement', 'Going to Cache.refresh');

                entriesGrpByPeriod = Cache.refresh({
                    flowId: 'VAT_REG',
                    subsidiary: options.subsidiary,
                    periodsIds: periodsIds,
                    doNotUseCache: options.doNotUseCache,
	                schedScriptHandler: localSchedScriptHandler
                    //schedScriptHandler: typeof GLOBAL_schedScriptHandler == 'undefined' ? undefined : GLOBAL_schedScriptHandler
                });
            }



            var allSectionals = VATSectionals.list();

            return _.mapObject(entriesGrpByPeriod, function (entries) {

                nlapiLogExecution('AUDIT', 'core generateAndSaveFile _getVATSettlement', 'entries (original)' + entries.length);

                var mappedEntries = _.map(entries, function (entry) {
                    try {
                        if (entry.taxSummary) {
                            entry.taxSummary = JSON.parse(entry.taxSummary.replace(/&amp;/g, '&').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&#39;/g, "'"));//todo parlarne con qualcuno
                        }
                    } catch (exc) {
                        entry.taxSummary = {};
                        entry.isError = true;
                        entry.errorDetails = 'Tax summary format is not valid';
                        nlapiLogExecution('ERROR', module.id + ' - [getEntries]', 'Unable to parse taxSummary: ' + entry.taxSummary);
                    }
                    return entry;
                });

                nlapiLogExecution('AUDIT', 'core generateAndSaveFile _getVATSettlement', 'mappedEntries length (pre calculation):' + mappedEntries.length);

                var entries = [];
                _.each(mappedEntries, function (entry) {

                    _.each(entry.taxSummary, function (taxSummary) {
                        var nonDeductibleVatAmount = 0;
                        var deductibleVatAmount = 0;
                        var baseAmount = 0;

                        if (typeof taxSummary.reverseCharge != 'undefined') {
                            if (typeof taxSummary.reverseCharge.nonDeductibleVatAmount != 'undefined' && typeof taxSummary.reverseCharge.deductibleVatAmount != 'undefined') {
                                nonDeductibleVatAmount = taxSummary.reverseCharge.nonDeductibleVatAmount;
                                deductibleVatAmount = taxSummary.reverseCharge.deductibleVatAmount;
                            } else {
                                entry.isError = true;
                                if (!entry.errorDetails) {
                                    entry.errorDetails = '';
                                }
                                entry.errorDetails += 'taxSummary reverse charge format is not valid - '
                            }
                        } else if (typeof taxSummary.nonDeductibleVatAmount != 'undefined' && typeof taxSummary.deductibleVatAmount != 'undefined') {
                            nonDeductibleVatAmount = taxSummary.nonDeductibleVatAmount;
                            deductibleVatAmount = taxSummary.deductibleVatAmount;
                        } else if (typeof taxSummary.amount_EUR != 'undefined') {
                            deductibleVatAmount = taxSummary.amount_EUR;
                        } else if (typeof taxSummary.amount != 'undefined') {
                            deductibleVatAmount = taxSummary.amount;
                        } else {
                            entry.isError = true;
                            if (!entry.errorDetails) {
                                entry.errorDetails = '';
                            }
                            entry.errorDetails += 'taxSummary format is in error - ';
                        }

                        if (typeof taxSummary.baseAmount_EUR != 'undefined') {
                            baseAmount = taxSummary.baseAmount_EUR
                        } else if (typeof taxSummary.baseAmount != 'undefined') {
                            baseAmount = taxSummary.baseAmount;
                        } else {
                            entry.isError = true;
                            if (!entry.errorDetails) {
                                entry.errorDetails = '';
                            }
                            entry.errorDetails += 'taxSummary error: missing baseAmount_EUR and baseAmount - '
                        }

                        if (entry.custbody_clu_il_ue_ended_ok != 'T') {
                            entry.isError = true;
                            if (!entry.errorDetails) {
                                entry.errorDetails = '';
                            }
                            entry.errorDetails += 'transactions user events are completed with errors - '
                        }

                        var baseAmount_ForTotal = 0
                        if (!isNaN(parseFloat(baseAmount))) {
                            baseAmount_ForTotal = parseFloat(baseAmount)
                        }

                        var deductibleVatAmount_ForTotal = 0
                        if (!isNaN(parseFloat(deductibleVatAmount))) {
                            deductibleVatAmount_ForTotal = parseFloat(deductibleVatAmount)
                        }

                        var nonDeductibleVatAmount_ForTotal = 0
                        if (!isNaN(parseFloat(nonDeductibleVatAmount))) {
                            nonDeductibleVatAmount_ForTotal = parseFloat(nonDeductibleVatAmount)
                        }

                        var total = baseAmount_ForTotal + deductibleVatAmount_ForTotal + nonDeductibleVatAmount_ForTotal;

                        var causaleStr = entry.CUSTBODY_CLU_IL_SEQUENCE_NUMBERSECT_custrecord_clu_il_secttype_causale;
                        var causale = '';
                        if (causaleStr) {
                            try {
                                causale = JSON.parse(causaleStr)[entry.recordType];
                            } catch (exc) {
                                nlapiLogExecution('ERROR', module.id, 'Unable to parse causale: ' + entry.CUSTBODY_CLU_IL_SEQUENCE_NUMBERSECT_custrecord_clu_il_secttype_causale + ', recordType: ' + entry.recordType);
                            }
                        }

                        var sectional = _.findWhere(options.sectionals, {id: entry.sectional});

                        //nlapiLogExecution('AUDIT', 'core generateAndSaveFile _getVATSettlement TEMP', 'sectional:' + sectional + ' entry.sectional: ' + entry.sectional);

                        if (sectional) {

                            var sectionalId = entry.sectional;
                            var sectionalTypeId = entry.custbody_clu_il_sequence_numbersect;
                            var isReverseCharge = entry.CUSTBODY_CLU_IL_SEQUENCE_NUMBERSECT_custrecord_clu_il_secttype_applyrch == 'T';

                            if (isReverseCharge) {

                                nlapiLogExecution('DEBUG', 'defectMixRCH ' + entry.tranid, ' adding RCH transaction to sectional ' + sectionalId);

                                if (typeof taxSummary != 'undefined') {
                                    if (typeof taxSummary.reverseCharge == 'undefined') {
                                        sectional = _.findWhere(allSectionals, {id: AcquistiSectionalId});

                                        isReverseCharge = false;
                                        sectionalTypeId = AcquistiSectionalType;
                                        sectionalId = AcquistiSectionalId;

                                        nlapiLogExecution('DEBUG', 'defectMixRCH ' + entry.tranid, ' adding mixed RCH LINE transaction to sectional (no reverseCharge attribute)' + sectionalId);
                                    }
                                }
                            } else {
                                nlapiLogExecution('DEBUG', 'defectMixRCH ' + entry.tranid, ' adding NO RCH transaction to sectional ' + sectionalId);
                            }

                            entry.register = sectional.register;
                            entry.type = sectional.vatType;
                            entry.sectional_text = sectional.name;
                            entry.register_text = sectional.register_text;
                            entry.vatType_text = sectional.vatType_text;

                            entries.push({
                                tranid: entry.tranid,
                                memo: entry.memo,
                                trandate: entry.trandate,
                                subsidiary: entry.subsidiary,
                                subsidiary_text: entry.subsidiary_text,
                                sectional: sectionalId,//TODO_PRDIL-1526 change sectional if transaction is reverse charge and tax summary line is not reverse charge
                                recordType: entry.recordType,
                                id: entry.id,
                                type: sectional ? sectional.vatType : '',
                                register: sectional ? sectional.register : '',
                                baseAmount: baseAmount,
                                taxCodeName: taxSummary.name,
                                taxCodeDescription: taxSummary.description,
                                notionalTaxDebitAccount: taxSummary.notionalTaxDebitAccount,
                                taxCodeRate: taxSummary.rate,
                                isNonDeductible: taxSummary.isNonDeductible,
                                nonDeductibleVatAmount: nonDeductibleVatAmount,
                                deductibleVatAmount: deductibleVatAmount,
                                total: total,
                                isError: entry.isError,
                                errorDetails: entry.errorDetails,
                                sectional_text: entry.sectional_text,
                                register_text: entry.register_text,
                                vatType_text: entry.vatType_text,
                                causale: causale,
                                mainname_text: entry.mainname_text,
                                referenceNumber: entry.custbody_clu_il8 ? entry.custbody_clu_il8 : entry.tranid,
                                referenceDate: entry.custbody_clu_il7 ? entry.custbody_clu_il7 : entry.trandate,
                                isSplitPayment: entry.custbody_clu_il_is_splitpayment == 'T',
                                isVatPostOnPreviousYear: entry.custbody_clu_il_vatpostonpreviousyear == 'T',
                                isReverseCharge: isReverseCharge,//TODO_PRDIL-1526 use taxSummary.isReverseCharge
                                sectionalType: sectionalTypeId//TODO_PRDIL-1526 change sectional if transaction is reverse charge and tax summary line is not reverse charge
                            });
                        }
                    });

                });

                nlapiLogExecution('AUDIT', 'core generateAndSaveFile _getVATSettlement', 'entries.length (pre filter) register ID ('+options.register.id+'): ' + entries.length);

                entries = _.filter(entries, function (entry) {
                    return entry.register == options.register.id && (options.includeZeroLines == true || entry.baseAmount != 0);
                });

                nlapiLogExecution('AUDIT', 'core generateAndSaveFile _getVATSettlement', 'entries: ' + JSON.stringify(entries));

                return _.map(entries, function (entry) {
                    _.each(options.fieldConfig, function (config, key) {
                        if (entry[key]) {
                            entry[key] = entry[key].toString().slice(0, config.maxChars);
                        }
                    });
                    return entry;
                });
            });
        }

        return {
            getEntries: _getEntries
        }
    }
);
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


define('IL_Config', ['CLU_Searches_v1'],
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



define('VATSettlement', ['CLU_Searches_v2', 'IL_VATRegisters', 'IL_VATSolarPeriods', 'IL_VATSolarYears', 'IL_VATSectionals', 'IL_VATTypes', 'VATEntries', 'IL_Config', 'module'],
    function (Search, VATRegisters, SolarPeriods, VATSolarYears, VATSectionals, VATTypes, VATEntries, IL_Config, module) {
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

        function _getFileName(options) {
            var fileName = 'VATS';
            if (options.solarYear) {
                fileName += '_Y' + options.solarYear;
            }
            if (options.register) {
                fileName += '_R' + options.register;
            }
            if (options.period) {
                fileName += '_P' + options.period;
            }
            return fileName;
        }

        function _getVatSettlementSummaries(entries, useReverseChargeNationalAdHocSection) {
            var summaries = [];
            var sectionalTypesList = _.compact(_.uniq(_.pluck(entries, 'sectionalType')));

            var sectionalTypes = Search.getResults({
                rectype: 'customrecord_il_seqnum_sectional',
                filters: [new nlobjSearchFilter('internalid', null, 'anyof', sectionalTypesList)],
                cols: [{name: 'custrecord_clu_il_secttype_rch_type'}]
            });

            sectionalTypes = _.indexBy(sectionalTypes, 'id');

            var vatTypesTranslations = {
                'Sales': 'Vendite',
                'Purchases': 'Acquisti',
                'Cash Sales': 'Corrispettivi'
            };

            var vatTypes = _.map(VATTypes.list(), function (vatType) {
                vatType.translatedName = vatTypesTranslations[vatType.name] || vatType.name;
                return vatType;
            });

            vatTypes = _.indexBy(vatTypes, 'translatedName');

            var groupedEntriesByType = _.groupBy(entries, function (entry) {
                return vatTypesTranslations[entry.vatType_text] || entry.vatType_text;
            });

            _.each(vatTypes, function (vatType) {
                if (typeof groupedEntriesByType[vatType.translatedName] == 'undefined') {
                    groupedEntriesByType[vatType.translatedName] = [];
                }
            });

            var reverseChargeLines = [];
            if (!_.isEmpty(groupedEntriesByType['Acquisti'])) {
                reverseChargeLines = _.filter(JSON.parse(JSON.stringify(groupedEntriesByType['Acquisti'])), function (entry) {
                    return entry.isReverseCharge;
                });
            }

            reverseChargeLines = _.map(reverseChargeLines, function (entry) {
                if (entry.isNonDeductible) {//TODO_PRDIL-1526 check
                    entry.deductibleVatAmount = entry.nonDeductibleVatAmount;
                    entry.nonDeductibleVatAmount = 0;
                }
                return entry;
            });

            if (!_.isEmpty(groupedEntriesByType['Vendite']) && !_.isEmpty(reverseChargeLines)) {
                groupedEntriesByType['Vendite'] = groupedEntriesByType['Vendite'].concat(reverseChargeLines);
            }else{
	            if(!_.isEmpty(reverseChargeLines)){
		            groupedEntriesByType['Vendite'] = reverseChargeLines;
	            }
            }


            _.each(groupedEntriesByType, function (entriesWithSameType, vatType_text) {
                //vatType_text = vatTypesTranslations[vatType_text] || vatType_text;
                var vatSum = {};

                var splitPaymentLines = _.filter(entriesWithSameType, function (entry) {
                    return entry.isSplitPayment == true;
                });

                vatSum.splitPaymentTaxCodes = _.groupBy(splitPaymentLines, 'taxCodeName');


                var nationalLines = _.filter(entriesWithSameType, function (entry) {
                    return entry.isSplitPayment == false &&
                        (_.isEmpty(sectionalTypes[entry.sectionalType]) || entry.isReverseCharge == false || (useReverseChargeNationalAdHocSection == false && entry.isReverseCharge == true && sectionalTypes[entry.sectionalType].custrecord_clu_il_secttype_rch_type_text == 'National (RCH)'));
                });

                vatSum.nationalTaxCodes = _.groupBy(nationalLines, 'taxCodeName');


                var revChargeNationalLines = _.filter(entriesWithSameType, function (entry) {
                    return entry.isSplitPayment == false &&
                        (entry.isReverseCharge == true && sectionalTypes[entry.sectionalType].custrecord_clu_il_secttype_rch_type_text == 'National (RCH)');
                });

                vatSum.revChargeNationalTaxCodes = _.groupBy(revChargeNationalLines, 'taxCodeName');


                var UELines = _.filter(entriesWithSameType, function (entry) {
                    return entry.isSplitPayment == false &&
                        (entry.isReverseCharge == true && sectionalTypes[entry.sectionalType] && sectionalTypes[entry.sectionalType].custrecord_clu_il_secttype_rch_type_text == 'Intra UE (RCH)');
                });

                vatSum.UETaxCodes = _.groupBy(UELines, 'taxCodeName');


                var extraUELines = _.filter(entriesWithSameType, function (entry) {
                    return entry.isSplitPayment == false &&
                        (entry.isReverseCharge == true && sectionalTypes[entry.sectionalType] && sectionalTypes[entry.sectionalType].custrecord_clu_il_secttype_rch_type_text == 'Extra UE (RCH)');
                });

                vatSum.ExtraUETaxCodes = _.groupBy(extraUELines, 'taxCodeName');

                vatSum = _.mapObject(vatSum, function (sum) {
                    return _.map(sum, function (entriesWithSameTaxCode) {
                        var reducedObj = _.reduce(
                            _.map(_.groupBy(entriesWithSameTaxCode, 'recordType'), function (entriesWithSameTaxCodeAndType) {
                                var reducedEntry = _.reduce(entriesWithSameTaxCodeAndType, function (memo, entry) {
                                    memo.baseAmount = parseFloat(memo.baseAmount || 0) + parseFloat(entry.baseAmount || 0);
                                    memo.deductibleVatAmount = parseFloat(memo.deductibleVatAmount || 0) + parseFloat(entry.deductibleVatAmount || 0);
                                    memo.nonDeductibleVatAmount = parseFloat(memo.nonDeductibleVatAmount || 0) + parseFloat(entry.nonDeductibleVatAmount || 0);
                                    return memo;
                                }, {
                                    baseAmount: 0,
                                    nonDeductibleVatAmount: 0,
                                    deductibleVatAmount: 0
                                });
                                reducedEntry.recordType = entriesWithSameTaxCodeAndType[0].recordType;
                                return reducedEntry;
                            }), function (memo, reducedEntry) {
                                if (reducedEntry.recordType == 'invoice' || reducedEntry.recordType == 'cashsale' || reducedEntry.recordType == 'vendorbill') {
                                    memo.baseAmount = parseFloat(memo.baseAmount || 0) + parseFloat(reducedEntry.baseAmount || 0);
                                    memo.deductibleVatAmount = parseFloat(memo.deductibleVatAmount || 0) + parseFloat(reducedEntry.deductibleVatAmount || 0);
                                    memo.nonDeductibleVatAmount = parseFloat(memo.nonDeductibleVatAmount || 0) + parseFloat(reducedEntry.nonDeductibleVatAmount || 0);
                                } else {
                                    memo.baseAmount = parseFloat(memo.baseAmount || 0) - parseFloat(reducedEntry.baseAmount || 0);
                                    memo.deductibleVatAmount = parseFloat(memo.deductibleVatAmount || 0) - parseFloat(reducedEntry.deductibleVatAmount || 0);
                                    memo.nonDeductibleVatAmount = parseFloat(memo.nonDeductibleVatAmount || 0) - parseFloat(reducedEntry.nonDeductibleVatAmount || 0);
                                }
                                return memo;
                            }, {
                                baseAmount: 0,
                                nonDeductibleVatAmount: 0,
                                deductibleVatAmount: 0
                            });
                        reducedObj.name = entriesWithSameTaxCode[0].taxCodeName;
                        reducedObj.rate = entriesWithSameTaxCode[0].taxCodeRate;
                        reducedObj.description = entriesWithSameTaxCode[0].taxCodeDescription;
                        return reducedObj;
                    });
                });

                var nationalTotalBaseAmount = _sumKey(vatSum.nationalTaxCodes, 'baseAmount');
                var nationalTotalNonDeductibleVatAmount = _sumKey(vatSum.nationalTaxCodes, 'nonDeductibleVatAmount');
                var nationalTotalDeductibleVatAmount = _sumKey(vatSum.nationalTaxCodes, 'deductibleVatAmount');

                var nationalRCHTotalBaseAmount = 0;
                var nationalRCHNonDeductibleVatAmount = 0;
                var nationalDeductibleVatAmount = 0;

                if (useReverseChargeNationalAdHocSection == true) {
                    nationalRCHTotalBaseAmount = _sumKey(vatSum.revChargeNationalTaxCodes, 'baseAmount');
                    nationalRCHNonDeductibleVatAmount = _sumKey(vatSum.revChargeNationalTaxCodes, 'nonDeductibleVatAmount');
                    nationalDeductibleVatAmount = _sumKey(vatSum.revChargeNationalTaxCodes, 'deductibleVatAmount');
                }


                var UETotalBaseAmount = _sumKey(vatSum.UETaxCodes, 'baseAmount');
                var UETotalNonDeductibleVatAmount = _sumKey(vatSum.UETaxCodes, 'nonDeductibleVatAmount');
                var UETotalDeductibleVatAmount = _sumKey(vatSum.UETaxCodes, 'deductibleVatAmount');

                var extraUETotalBaseAmount = _sumKey(vatSum.ExtraUETaxCodes, 'baseAmount');
                var extraUETotalNonDeductibleVatAmount = _sumKey(vatSum.ExtraUETaxCodes, 'nonDeductibleVatAmount');
                var extraUETotalDeductibleVatAmount = _sumKey(vatSum.ExtraUETaxCodes, 'deductibleVatAmount');

                var vatSummaryObj = {
                    vatType: vatType_text,
                    vatOrder: vatTypes[vatType_text] ? vatTypes[vatType_text].custrecord_clu_il_vattype_order : '',
                    sections: [
                        {
                            name: 'Operazioni esigibili nel periodo',
                            lines: vatSum.nationalTaxCodes,
                            totalBaseAmount: nationalTotalBaseAmount,
                            totalNonDeductibleVatAmount: nationalTotalNonDeductibleVatAmount,
                            totalDeductibleVatAmount: nationalTotalDeductibleVatAmount
                        }
                    ]
                };

                if (vatType_text != 'Corrispettivi') {

                    if (useReverseChargeNationalAdHocSection == true) {
                        var nationalReverseChargeTotalBaseAmount = _sumKey(vatSum.revChargeNationalTaxCodes, 'baseAmount');
                        var nationalReverseChargeTotalNonDeductibleVatAmount = _sumKey(vatSum.revChargeNationalTaxCodes, 'nonDeductibleVatAmount');
                        var nationalReverseChargeTotalDeductibleVatAmount = _sumKey(vatSum.revChargeNationalTaxCodes, 'deductibleVatAmount');
                        vatSummaryObj.sections.push(
                            {
                                name: 'Sezione annotazione acquisti reverse charge nazionali',
                                lines: vatSum.revChargeNationalTaxCodes,
                                totalBaseAmount: nationalReverseChargeTotalBaseAmount,
                                totalNonDeductibleVatAmount: nationalReverseChargeTotalNonDeductibleVatAmount,
                                totalDeductibleVatAmount: nationalReverseChargeTotalDeductibleVatAmount
                            });
                    }

                    vatSummaryObj.sections = vatSummaryObj.sections.concat([
                        {
                            name: 'Sezione annotazione acquisti reverse charge UE',
                            lines: vatSum.UETaxCodes,
                            totalBaseAmount: UETotalBaseAmount,
                            totalNonDeductibleVatAmount: UETotalNonDeductibleVatAmount,
                            totalDeductibleVatAmount: UETotalDeductibleVatAmount
                        },
                        {
                            name: 'Sezione annotazione acquisti reverse charge extra UE autofatture',
                            lines: vatSum.ExtraUETaxCodes,
                            totalBaseAmount: extraUETotalBaseAmount,
                            totalNonDeductibleVatAmount: extraUETotalNonDeductibleVatAmount,
                            totalDeductibleVatAmount: extraUETotalDeductibleVatAmount
                        },
                        {
                            name: 'Split Payment',
                            lines: vatSum.splitPaymentTaxCodes,
                            totalBaseAmount: _sumKey(vatSum.splitPaymentTaxCodes, 'baseAmount'),
                            totalNonDeductibleVatAmount: _sumKey(vatSum.splitPaymentTaxCodes, 'nonDeductibleVatAmount'),
                            totalDeductibleVatAmount: _sumKey(vatSum.splitPaymentTaxCodes, 'deductibleVatAmount')
                        }
                    ]);
                }

                var nationalRCHTotalBaseAmountForRchSum = _sumKey(vatSum.revChargeNationalTaxCodes, 'baseAmount');
                var nationalDeductibleVatAmountForRchSum = _sumKey(vatSum.revChargeNationalTaxCodes, 'deductibleVatAmount');

                var SplitPaymentTotalBaseAmount =   _sumKey(vatSum.splitPaymentTaxCodes, 'baseAmount');
                var SplitPaymentDeductibleVatAmount =   _sumKey(vatSum.splitPaymentTaxCodes, 'deductibleVatAmount');

                var ReverseChargeTotalBaseAmount = parseFloat(nationalRCHTotalBaseAmountForRchSum) + parseFloat(UETotalBaseAmount) + parseFloat(extraUETotalBaseAmount);
                var ReverseChargeTotalVATAmount = parseFloat(nationalDeductibleVatAmountForRchSum) + parseFloat(UETotalDeductibleVatAmount) + parseFloat(extraUETotalDeductibleVatAmount);

                vatSummaryObj.totalBaseAmount = parseFloat(nationalTotalBaseAmount) + parseFloat(nationalRCHTotalBaseAmount) + parseFloat(UETotalBaseAmount) + parseFloat(extraUETotalBaseAmount);
                vatSummaryObj.totalNonDeductibleVatAmount = parseFloat(nationalTotalNonDeductibleVatAmount) + parseFloat(nationalRCHNonDeductibleVatAmount) + parseFloat(UETotalNonDeductibleVatAmount) + parseFloat(extraUETotalNonDeductibleVatAmount);
                vatSummaryObj.totalDeductibleVatAmount = parseFloat(nationalTotalDeductibleVatAmount) + parseFloat(nationalDeductibleVatAmount) + parseFloat(UETotalDeductibleVatAmount) + parseFloat(extraUETotalDeductibleVatAmount);
                vatSummaryObj.ReverseChargeTotalBaseAmount = ReverseChargeTotalBaseAmount;
                vatSummaryObj.ReverseChargeTotalVATAmount = ReverseChargeTotalVATAmount;
                vatSummaryObj.SplitPaymentTotalBaseAmount = SplitPaymentTotalBaseAmount;
                vatSummaryObj.SplitPaymentDeductibleVatAmount = SplitPaymentDeductibleVatAmount;
                summaries.push(vatSummaryObj);
            });
            return _.sortBy(summaries, 'vatOrder');
        }


        //todo aggiungere un parametro che dice se è una liquidazione annuale

        /*
         params:
         solarYear: string/number [required]
         subsidiary: string/number [required]
         periods: array [required]
         entries: array [optional]
         doNotUseCache: boolean [optional]
         register: string/number [optional]
         types: array [optional]
         sectionals: array [optional]
         */
        function _getVATSettlement(params) {
            var entriesGrpByPeriod = {};

            var entries = params.entries;
            var subsidiary = params.subsidiary;
            var period = params.period;
            var solarYear = params.solarYear;
            var doNotUseCache = params.doNotUseCache;
            var sectionals = params.sectionals;
            var register = params.register;
            var fieldConfig = params.fieldConfig;
            var isQuarter = params.isQuarter;
            var isLiveContext = params.isLiveContext;

            var AllConfig = IL_Config.GetILSubsidiariesConfig();
            var CurrentConfig = {};
            var DontEvaluateInterest = false;

            var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');

            if (!isOW) {

                if (AllConfig.length == 0){
                    throw 'CONF0000 - [getVATSettlement] Impossibile trovare records di config dello IAL';
                }

                CurrentConfig = AllConfig[1].BaseConfigValues;
            } else {

                if (typeof AllConfig[subsidiary] != 'undefined') {
                    CurrentConfig = AllConfig[subsidiary].SubsidiaryConfigValues;
                } else {
                    throw 'CONF0001 - [getVATSettlement] Impossibile trovare config IAL per la subsidiary ID ' + subsidiary;
                }
            }

            if (typeof CurrentConfig != 'undefined'){
                if (typeof CurrentConfig.VatStm_notApplyInterests != 'undefined'){
                    if (typeof CurrentConfig.VatStm_notApplyInterests.value != 'undefined'){
                        DontEvaluateInterest = CurrentConfig.VatStm_notApplyInterests.value == 'T';
                    }
                }
            }



            var isAnnual = _.isEmpty(period);//TODO anche se poi passerò le entries a questa function, dovrò passare anche tutti gli altri parametri

            var periods = SolarPeriods.list({
                periodsIds: period,
                solarYears: solarYear
            });

            if (typeof subsidiary == 'undefined') {
                throw 'VATSET0003 - [getVATSettlement] You must specify params.subsidiary'
            }

            nlapiLogExecution('AUDIT','core _getVATSettlement', 'Going to get solar years');

            solarYear = VATSolarYears.get({
                yearsIds: solarYear
            });

            nlapiLogExecution('AUDIT','core _getVATSettlement', 'Going to get vat registers');

            var registers = VATRegisters.list({
                subsidiaries: solarYear.subsidiary,
                registersIds: register
            });

            if (registers.length == 1) {
                register = registers[0]
            } else {
                throw 'VATSET0002 - [getVATSettlement] Found ' + registers.length + ' registers'
            }

            nlapiLogExecution('AUDIT','core _getVATSettlement', 'Going to get vat sectionals solarYear: ' + JSON.stringify(solarYear));

            sectionals = VATSectionals.list({
                sectionals: sectionals,
                solarYears: solarYear.id,
                registers: register
            });

            if (_.isEmpty(entries)) {

                var definitivePeriods = _.where(periods, {isDefinitive: true});
                var nonDefinitivePeriods = _.where(periods, {isDefinitive: false});

                var definitivePeriodsEntriesGrpByPeriod = {};
                var nonDefinitivePeriodsEntriesGrpByPeriod = {};

                if (definitivePeriods.length > 0) {

                    nlapiLogExecution('AUDIT','core _getVATSettlement', 'Going to get entries (definitive)');

                    definitivePeriodsEntriesGrpByPeriod = VATEntries.getEntries({
                        subsidiary: subsidiary,
                        periodsIds: _.pluck(definitivePeriods, 'taxPeriodId'),
                        doNotUseCache: doNotUseCache,
                        schedScriptHandler: typeof GLOBAL_schedScriptHandler != 'undefined' ? GLOBAL_schedScriptHandler : '',
                        isDefinitive: true,
                        sectionals: sectionals,
                        register: register,
                        fieldConfig: fieldConfig,
                        includeZeroLines: solarYear.includeZeroLines,
                        isLiveContext: isLiveContext
                    });
                }

                if (nonDefinitivePeriods.length > 0) {

                    nlapiLogExecution('AUDIT','core _getVATSettlement', 'Going to get entries (not definitive)');

                    nonDefinitivePeriodsEntriesGrpByPeriod = VATEntries.getEntries({
                        subsidiary: subsidiary,
                        periodsIds: _.pluck(nonDefinitivePeriods, 'taxPeriodId'),
                        doNotUseCache: doNotUseCache,
                        schedScriptHandler: typeof GLOBAL_schedScriptHandler != 'undefined' ? GLOBAL_schedScriptHandler : '',
                        isDefinitive: false,
                        sectionals: sectionals,
                        fieldConfig: fieldConfig,
                        register: register,
                        includeZeroLines: solarYear.includeZeroLines,
                        isLiveContext: isLiveContext
                    });
                }
                entriesGrpByPeriod = _.extend(definitivePeriodsEntriesGrpByPeriod, nonDefinitivePeriodsEntriesGrpByPeriod);

                entries = _.reduce(entriesGrpByPeriod, function (memo, arr) {
                    return memo.concat(arr);
                }, []);
            }

            entries = _.filter(entries, function (entry) {
                return entry.isVatPostOnPreviousYear == false;
            });
            var vatSummary = {};
            vatSummary.summaries = [];

            if (entries.length > 0) {

                nlapiLogExecution('AUDIT','core _getVATSettlement', 'Going to _getVatSettlementSummaries');

                var summaries = _getVatSettlementSummaries(entries, solarYear.useReverseChargeNationalAdHocSection);

                var salesSummary = _.findWhere(summaries, {vatType: 'Vendite'});
                var purchaseSummary = _.findWhere(summaries, {vatType: 'Acquisti'});
                var cashSalesSummary = _.findWhere(summaries, {vatType: 'Corrispettivi'});

                var ReverseChargeSummary = _.findWhere(summaries, {vatType: 'Vendite'});

                var totalReverseChargeBaseAmount = ReverseChargeSummary ? parseFloat(ReverseChargeSummary.ReverseChargeTotalBaseAmount) : 0;
                var totalReverseChargeVATAmount = ReverseChargeSummary ? parseFloat(ReverseChargeSummary.ReverseChargeTotalVATAmount) : 0;

                var totalDebitBaseAmount = salesSummary ? parseFloat(salesSummary.totalBaseAmount) : 0;
                var totalDebitSplitPaymentBaseAmount = salesSummary ? parseFloat(salesSummary.SplitPaymentTotalBaseAmount) : 0;
                var totalDebitVatAmount = salesSummary ? parseFloat(salesSummary.totalDeductibleVatAmount) : 0;

                var totalCreditBaseAmount = purchaseSummary ? parseFloat(purchaseSummary.totalBaseAmount) : 0;
                var totalCreditVatAmount = purchaseSummary ? parseFloat(purchaseSummary.totalDeductibleVatAmount) : 0;

                if (cashSalesSummary) {
                    totalDebitBaseAmount += parseFloat(cashSalesSummary.totalBaseAmount);
                    totalDebitVatAmount += parseFloat(cashSalesSummary.totalDeductibleVatAmount);
                }

                vatSummary = {
                    totalDebitVatAmount: totalDebitVatAmount,
                    totalCreditVatAmount: totalCreditVatAmount,
                    summaries: summaries
                };

                vatSummary.totalCreditBaseAmount = totalCreditBaseAmount;
                // TODO_AR: creare un nuovo field in solar year che rappresenta il totale imponibile split payment
                // restituirlo dal modulo VatSettlement
                vatSummary.totalDebitBaseAmount = totalDebitBaseAmount + totalDebitSplitPaymentBaseAmount;

                vatSummary.totalReverseChargeBaseAmount = totalReverseChargeBaseAmount;
                vatSummary.totalReverseChargeVATAmount = totalReverseChargeVATAmount;

                var totalVatAmount = totalDebitVatAmount - totalCreditVatAmount;

                vatSummary.totalVatAmount = totalVatAmount;//debitVatAmount
                vatSummary.totalAbsoluteVatAmount = Math.abs(totalVatAmount);
                vatSummary.periodIsOnDebit = (Math.round(totalDebitVatAmount * 100) / 100) > (Math.round(totalCreditVatAmount * 100) / 100);
                vatSummary.periodIsOnCredit = (Math.round(totalDebitVatAmount * 100) / 100) < (Math.round(totalCreditVatAmount * 100) / 100);
                vatSummary.periodIsBalanced = (Math.round(totalDebitVatAmount * 100) / 100) == (Math.round(totalCreditVatAmount * 100) / 100);

                vatSummary.interestsAmount = 0;

                if(isQuarter == true && vatSummary.periodIsOnDebit && !DontEvaluateInterest) {
                    vatSummary.interestsAmount = (totalVatAmount / 100);
                }

                if (!isAnnual) {//todo attualmente questa parte è abilitata solo per la liquidazione iva dei periodi
                    if (periods.length == 1) {
                        period = periods[0]
                    } else {
                        throw 'VATSET0001 - [getVATSettlement] Found ' + periods.length + ' periods'
                    }

                    var credits = period.credits;

                    var remainingCredits = SolarPeriods.getRemainingCredits({
                        dateTo: period.endDateString,
                        solarYear: solarYear.id
                    });

                    if (_.isEmpty(credits)) {
                        credits.push({
                            label: 'Credito Iva utilizzato in compensazione nel presente periodo',
                            label_eng: 'Previous Period Credit VAT Amount used in compensation in this period',
                            maxValue: remainingCredits.remainingPeriodsCreditVatAmount,
                            id: 'remainingCreditVatAmount'
                        });

	                    credits.push({
                            label: 'Credito Iva annuale utilizzato in compensazione nel presente periodo',
                            label_eng: 'Annual Credit VAT Amount used in compensation in this period',
	                        maxValue: remainingCredits.remainingAnnualCreditVatAmount,
                            id: 'remainingPreviousYearCreditVatAmount'
                        });
	                }

                    var creditsConfig = Search.getResults({
                        rectype: 'customrecord_clu_il_vatset_creditsconfig',
                        cols: [{name: 'name'},{name: 'custrecord_clu_il_creditsconfig_name_eng'}]
                    });

                    _.each(creditsConfig, function (credit) {
                        if (!_.findWhere(credits, {id: credit.id})) {
                            credits.push({
                                label: credit.name,
                                label_eng: credit.custrecord_clu_il_creditsconfig_name_eng,
                                id: credit.id,
                                value: 0,
                                showMemo: true
                            });
                        }
                    });
                    var indexedCredit = _.indexBy(credits, 'id');
                    var additionalCredits = [];
                    //-------------------------------------
                    // vatCreditFromPrevPeriod               = 'custrecord_clu_il_sp_addcred_period_prec = Previous Period Credit VAT Amount
                    // remainingCreditVatAmount              = 'custrecord_clu_il_sp_addcred_period_used = Previous Period Credit VAT Amount used in compensation in this period
                    // vatCreditFromPrevPeriodRemaining      = 'custrecord_clu_il_sp_addcred_period_rema = Previous Period Credit VAT Amount Remaining
                    // vatCreditAnnualCompensation           = 'custrecord_clu_il_sp_addcred_annual_comp = Annual Credit VAT Amount Available
                    // remainingPreviousYearCreditVatAmount  = 'custrecord_clu_il_sp_addcred_annual_used = Annual Credit VAT Amount used in compensation in this period
                    // vatCreditAnnualRemaining              = 'custrecord_clu_il_sp_addcred_annual_rema = Annual Credit VAT Amount Remaining
                    // vatDeposit                            = 'custrecord_clu_il_sp_interessi_iva_trim  = Interests Due for Quarterly VAT Settlements
                    var vatCreditFromPrevPeriod_value = period.custrecord_clu_il_sp_addcred_period_prec ? period.custrecord_clu_il_sp_addcred_period_prec : 0;
                    if(!vatCreditFromPrevPeriod_value || vatCreditFromPrevPeriod_value == 0 ) {
                        vatCreditFromPrevPeriod_value = period.custrecord_clu_il_solper_cred_per_prec;
                    }
                    additionalCredits.push({
                        label: 'Credito da periodo precedente',
                        label_eng: 'Previous Period Credit VAT Amount',
                        value:  vatCreditFromPrevPeriod_value,
                        id: 'vatCreditFromPrevPeriod',
                        editable: false
                    });
                    //-------------------------------------
                    var remainingCreditVatAmount_value = 0;
                    var remainingCreditVatAmount_maxValue = 0;
                    if(period.custrecord_clu_il_sp_addcred_period_used){
                        remainingCreditVatAmount_value = period.custrecord_clu_il_sp_addcred_period_used;
                    }else if(indexedCredit['remainingCreditVatAmount'] && indexedCredit['remainingCreditVatAmount'].value){
                        remainingCreditVatAmount_value = indexedCredit['remainingCreditVatAmount'].value;
                    }
                    if(indexedCredit['remainingCreditVatAmount'] && indexedCredit['remainingCreditVatAmount'].maxValue){
                        remainingCreditVatAmount_maxValue = indexedCredit['remainingCreditVatAmount'].maxValue;
                    }
                    additionalCredits.push({
                        label: 'Credito Iva utilizzato in compensazione nel presente periodo',
                        label_eng: 'Previous Period Credit VAT Amount used in compensation in this period',
                        maxValue: remainingCreditVatAmount_maxValue,
                        value: remainingCreditVatAmount_value,
                        id: 'remainingCreditVatAmount',
                        editable: true
                    });
                    //-------------------------------------
                    var vatCreditFromPrevPeriodRemaining_value = vatCreditFromPrevPeriod_value - remainingCreditVatAmount_value;
                    additionalCredits.push({
                        label: 'Credito Iva da periodo precedente residuo',
                        label_eng: 'Previous Period Credit VAT Amount Remaining',
                        value: vatCreditFromPrevPeriodRemaining_value,
                        id: 'vatCreditFromPrevPeriodRemaining',
                        editable: false
                    });
                    //-------------------------------------
                    var vatCreditAnnualCompensation_value = period.custrecord_clu_il_sp_addcred_annual_comp ? period.custrecord_clu_il_sp_addcred_annual_comp : 0;
                    additionalCredits.push({
                        label: 'Credito Iva annuale compensabile',
                        label_eng: 'Annual Credit VAT Amount Available',
                        value: vatCreditAnnualCompensation_value,
                        id: 'vatCreditAnnualCompensation',
                        editable: false
                    });
                    //-------------------------------------
                    var remainingPreviousYearCreditVatAmount_value = 0;
                    var remainingPreviousYearCreditVatAmount_maxValue = 0;
                    if (period.custrecord_clu_il_sp_addcred_annual_used){
                        remainingPreviousYearCreditVatAmount_value = period.custrecord_clu_il_sp_addcred_annual_used;
                    }else if (indexedCredit['remainingPreviousYearCreditVatAmount'] && indexedCredit['remainingPreviousYearCreditVatAmount'].value){
                        remainingPreviousYearCreditVatAmount_value = indexedCredit['remainingPreviousYearCreditVatAmount'].value;
                    }
                    if (indexedCredit['remainingPreviousYearCreditVatAmount'] && indexedCredit['remainingPreviousYearCreditVatAmount'].maxValue){
                        remainingPreviousYearCreditVatAmount_maxValue = indexedCredit['remainingPreviousYearCreditVatAmount'].maxValue;
                    }
                    additionalCredits.push({
                        label: 'Credito Iva annuale utilizzato in compensazione nel presente periodo',
                        label_eng: 'Annual Credit VAT Amount used in compensation in this period',
                        maxValue: remainingPreviousYearCreditVatAmount_maxValue,
                        value: remainingPreviousYearCreditVatAmount_value,
                        id: 'remainingPreviousYearCreditVatAmount',
                        editable: true
                    });

                    //-------------------------------------
                    var vatCreditAnnualRemaining_value = period.custrecord_clu_il_sp_addcred_annual_rema ? period.custrecord_clu_il_sp_addcred_annual_rema : 0;

                    additionalCredits.push({
                        label: 'Credito Iva annuale residuo',
                        label_eng: 'Annual Credit VAT Amount Remaining',
                        value: vatCreditAnnualRemaining_value,
                        id: 'vatCreditAnnualRemaining',
                        editable: false
                    });

                    //-------------------------------------
                    var InterestsQuarter_value;
                    if(period.addCred_quarterlyVatInterests){
                        InterestsQuarter_value = period.addCred_quarterlyVatInterests;
                    }else if(period.custrecord_clu_il_solper_inter_dovuti){
                        InterestsQuarter_value = period.custrecord_clu_il_solper_inter_dovuti;
                    }
                    if(isQuarter && !DontEvaluateInterest) {
                        additionalCredits.push({
                            label: 'Interessi dovuti liquidazioni IVA trimestrali',
                            label_eng: 'Interests quarter',
                            value: InterestsQuarter_value,
                            id: 'InterestsQuarter',
                            editable: false
                        });
                    }
                    //-------------------------------------
                    additionalCredits.push({
                        label: 'Acconto Iva',
                        label_eng: 'VAT Deposit',
                        value: solarYear.annualDepositVatAmount,
                        id: 'vatDeposit',
                        editable: false
                    });



                    _.each(creditsConfig, function (credit) {
                        if (!_.findWhere(additionalCredits, {id: credit.id})) {
                            additionalCredits.push({
                                label: credit.name,
                                label_eng: credit.custrecord_clu_il_creditsconfig_name_eng,
                                id: credit.id,
                                value: 0,
                                showMemo: true,
                                editable: true
                            });
                        }
                    });

                    vatSummary.creditRefund = remainingCredits.creditRefund;
                    vatSummary.credits = credits;
                    vatSummary.additionalCredits = additionalCredits;
                    vatSummary.annualVatDeposit = remainingCredits.annualVatDeposit;
                    vatSummary.calculationMethod = remainingCredits.calculationMethod;
                    vatSummary.annualVatDepositAlreadySaved = remainingCredits.annualVatDeposit && remainingCredits.annualVatDeposit != 0;
                    vatSummary.creditRefundAlreadySaved = remainingCredits.creditRefund && remainingCredits.creditRefund != 0;
                    vatSummary.previousYearTotalCreditVatAmount = remainingCredits.previousYearTotalCreditVatAmount;
                    vatSummary.remainingAnnualCreditVatAmount = remainingCredits.remainingAnnualCreditVatAmount;

                    var finalTotalVatAmount = totalVatAmount;

                    _.each(credits, function (credit) {
                        finalTotalVatAmount -= parseFloat(credit.value || 0);
                    });

                    var vals = nlapiLookupField('customrecord_clu_il_vat_subsolarperiods', period.id, ['custrecord_clu_il_solper_imp_a_credito', 'custrecord_clu_il_sp_addcred_period_rema']);

                    var creditAmt = parseFloat(vals.custrecord_clu_il_solper_imp_a_credito||'0');
                    var credRema = parseFloat(vals.custrecord_clu_il_sp_addcred_period_rema||'0');
                    var sumNextperCreditRema = creditAmt + credRema;
                    //custrecord_clu_il_sp_addcred_period_rema
                    if(sumNextperCreditRema>0){
                        vatSummary.totalVatCreditForSuccessivePeriod = sumNextperCreditRema;
                    }
                    var totalVatCreditForSuccessivePeriod = arrotondaNumero({number: vatCreditFromPrevPeriodRemaining_value + finalTotalVatAmount});
                    vatSummary.finalTotalVatAmount = finalTotalVatAmount;//debitVatAmount
                    vatSummary.finalTotalAbsoluteVatAmount = Math.abs(finalTotalVatAmount);
                    vatSummary.finalPeriodIsOnDebit = (Math.round(finalTotalVatAmount * 100) / 100) > 0;
                    vatSummary.finalPeriodIsOnCredit = (Math.round(finalTotalVatAmount * 100) / 100) < 0;
                    vatSummary.finalPeriodIsBalanced = (Math.round(finalTotalVatAmount * 100) / 100) == 0;
                    vatSummary.isDefinitive = period.isDefinitive;
                    vatSummary.startDate = period.startDateString;
                    vatSummary.endDate = period.endDateString;
                }
            }
            return vatSummary;
        }

        return {
            getVATSettlement: _getVATSettlement,
            getFileName: _getFileName
        }
    }
);

//TODO error handling and logging
define('IL_VATRegister', ['CLU_Searches_v4', 'IL_VATSolarYears', 'IL_VATSolarPeriods', 'CLU_TemplateProvider_v1', 'CLU_TemplateMerger_v1',
        'IL_VATRegisters', 'IL_VATTypes', 'IL_VATSectionals', 'VATEntries', 'VATSettlement', 'module'],
    function (Search, SolarYears, SolarPeriods, TemplateProvider, TemplateMerger,
              VATRegisters, VATTypes, VATSectionals, VATEntries, VATSettlement, module) {

        var isEvisoProd = false;
        var isV75Prod = false;
        try {
            var CTX = nlapiGetContext();
            var EnvId = CTX.getCompany();
            isEvisoProd = (EnvId == '3660741');
            isV75Prod = (EnvId == '4138857');

        } catch(exc){

        }

        var IS_DEV_ENV = nlapiGetContext().getCompany() == 'TSTDRV1191966';
        var MAX_LINES_PER_PAGE = 22;//todo
        var MAX_PAGES_PER_FILE = 2000;//todo
        var MAX_LINES_PER_XLS_FILE = 10000;


            MAX_LINES_PER_XLS_FILE = 8000;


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

        function _getFolderId(folderName) {
            if(typeof GLOBAL_schedScriptHandler!="undefined"){GLOBAL_schedScriptHandler.checkIfICanContinueOrRescheduleScript();}
            var folderSrch = Search.getResults({
                rectype: 'folder',
                filters: [new nlobjSearchFilter('name', null, 'contains', folderName)],
                cols: [{name: 'internalid'}]
            });

            if (folderSrch && folderSrch.length == 1) {
                return folderSrch[0].id;
            } else {
                if (folderSrch.length == 0) {
                    throw 'VATR0012 - Bundle is not configured, please contact support: got no results for folder ' + folderName
                } else {
                    throw 'VATR0011 - Bundle is not configured, please contact support: got more results for folder ' + folderName
                }

            }
        }

        function _getSolarYears(solarYears) {
            var solarYearsSrch;
            if(typeof GLOBAL_schedScriptHandler!="undefined"){GLOBAL_schedScriptHandler.checkIfICanContinueOrRescheduleScript();}
            solarYearsSrch = SolarYears.list({
                yearsIds: solarYears,
                fromSolarYear: '2018'
            });
            nlapiLogExecution('DEBUG', module.id + ' - [getSolarYears]', 'Found ' + solarYearsSrch.length + ' solarYears');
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

        function _getYearAdditionalInfo(subsidiaryId, year) {
            var additionalInfo,
                subsidiariesSearchRes,
                spacerImgSrch,
                address,
                city,
                zip,
                state,
                companyAddress;

            additionalInfo = {};
            additionalInfo.subsidiaryInfo = {};
            if(typeof GLOBAL_schedScriptHandler!="undefined"){GLOBAL_schedScriptHandler.checkIfICanContinueOrRescheduleScript();}

            var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');


	        var partitaIVAGruppoRecs = Search.getResults({
		        rectype: 'customrecord_il_vat_group',
		        cols: [
			        {name: 'name'},
			        {name: 'custrecord_il_vat_group_vat_numb'},
			        {name: 'custrecord_il_vat_group_subsidiary'},
			        {name: 'custrecord_il_vat_group_denomination'}
		        ]
	        });

	        var vatRegNumber = '';
	        var vatRegNumberLabel = 'Partita Iva:';

            if (isOW) {

                var subsidiaryRecord = nlapiLoadRecord('subsidiary', subsidiaryId);
	            subsidiariesSearchRes = [];

	            var subsidiaryRec = {};
	            subsidiaryRec.id = subsidiaryId;
	            subsidiaryRec.name = subsidiaryRecord.getFieldValue('name');
	            subsidiaryRec.legalname = subsidiaryRecord.getFieldValue('legalname');
	            subsidiaryRec.custrecord_clu_il21 = subsidiaryRecord.getFieldValue('custrecord_clu_il21');
	            subsidiaryRec.custrecord_clu_il22 = subsidiaryRecord.getFieldValue('custrecord_clu_il22');
	            subsidiaryRec.custrecord_clu_il23 = subsidiaryRecord.getFieldValue('custrecord_clu_il23');
	            subsidiaryRec.custrecord_clu_il_address = subsidiaryRecord.getFieldValue('custrecord_clu_il_address');
	            subsidiaryRec.custrecord_clu_il_city = subsidiaryRecord.getFieldValue('custrecord_clu_il_city');
	            subsidiaryRec.custrecord_clu_il_zip = subsidiaryRecord.getFieldValue('custrecord_clu_il_zip');
	            subsidiaryRec.state = subsidiaryRecord.getFieldValue('state');
	            vatRegNumber = subsidiaryRecord.getFieldValue('federalidnumber');

	            subsidiariesSearchRes.push(subsidiaryRec);

	            var subsidiaryPartitaIVAGruppo = _.find(partitaIVAGruppoRecs , function(rec) {
		            return rec.custrecord_il_vat_group_subsidiary == subsidiaryId;
	            });

	            if(typeof subsidiaryPartitaIVAGruppo != 'undefined'){
		            vatRegNumber = subsidiaryPartitaIVAGruppo.custrecord_il_vat_group_vat_numb;
		            vatRegNumberLabel = 'Partita IVA di Gruppo IVA:';
	            }

            } else {
                var subRec = nlapiLoadConfiguration('companyinformation');

                var subsidiariesSearchRes = [];

	            var vatRegNumber = subRec.getFieldValue('employerid');

	            if(partitaIVAGruppoRecs.length>0){
		            vatRegNumber = partitaIVAGruppoRecs[0].custrecord_il_vat_group_vat_numb;
		            vatRegNumberLabel = 'Partita IVA di Gruppo IVA:';
	            }

                subsidiariesSearchRes.push({
                    name: subRec.getFieldValue('name'),
                    id: subRec.getFieldValue('id'),
                    legalname: subRec.getFieldValue('legalname'),
                    custrecord_clu_il21: subRec.getFieldValue('custrecord_clu_il21'),
                    custrecord_clu_il22: subRec.getFieldValue('custrecord_clu_il22'),
                    custrecord_clu_il23: subRec.getFieldValue('custrecord_clu_il23'),
                    custrecord_clu_il_address: subRec.getFieldValue('custrecord_clu_il_address'),
                    custrecord_clu_il_city: subRec.getFieldValue('custrecord_clu_il_city'),
                    custrecord_clu_il_zip: subRec.getFieldValue('custrecord_clu_il_zip'),
                    state: subRec.getFieldValue('state'),
                })
             }

            if (subsidiariesSearchRes.length == 1) {
                additionalInfo.subsidiaryInfo.name = nlapiEscapeXML(subsidiariesSearchRes[0].name);
                additionalInfo.subsidiaryInfo.id = nlapiEscapeXML(subsidiariesSearchRes[0].id);
                additionalInfo.subsidiaryInfo.companyLegalName = nlapiEscapeXML(subsidiariesSearchRes[0].legalname);
                additionalInfo.subsidiaryInfo.fiscalCode = nlapiEscapeXML(subsidiariesSearchRes[0].custrecord_clu_il21);
                additionalInfo.subsidiaryInfo.atecoActivityCode = nlapiEscapeXML(subsidiariesSearchRes[0].custrecord_clu_il22);
                additionalInfo.subsidiaryInfo.atecoActivityDescription = nlapiEscapeXML(subsidiariesSearchRes[0].custrecord_clu_il23);
	            additionalInfo.subsidiaryInfo.vatRegNumber = nlapiEscapeXML(vatRegNumber);
	            additionalInfo.subsidiaryInfo.vatRegNumberLabel = vatRegNumberLabel;


                address = subsidiariesSearchRes[0].custrecord_clu_il_address;
                city = subsidiariesSearchRes[0].custrecord_clu_il_city;
                zip = subsidiariesSearchRes[0].custrecord_clu_il_zip;
                state = subsidiariesSearchRes[0].state;

                companyAddress = address ? (address + ', ') : '';
                companyAddress += city ? (city + ' ') : '';
                companyAddress += zip ? (zip + ' - ') : '';
                companyAddress += state ? (state + ' ') : '';

                additionalInfo.subsidiaryInfo.companyAddress = nlapiEscapeXML(companyAddress);
            } else {
                throw 'VATR0013 - Found ' + subsidiariesSearchRes.length + ' subsidiaries with id ' + subsidiaryId
            }
            if(typeof GLOBAL_schedScriptHandler!="undefined"){GLOBAL_schedScriptHandler.checkIfICanContinueOrRescheduleScript();}
            spacerImgSrch = nlapiSearchRecord('file', null, ([new nlobjSearchFilter("name", null, "is", 'CLU_IL_Spacer.png')]));

            if (spacerImgSrch && spacerImgSrch.length > 0) {
                additionalInfo.spacerImg = nlapiEscapeXML(nlapiLoadFile(spacerImgSrch[0].getId()).getURL())
            } else {
                throw 'VATR0014 - CLU_IL_Spacer.png missing in environment, please contact support'
            }

            additionalInfo.year = year;

            nlapiLogExecution('DEBUG', module.id + ' - [getAdditionalInfo]', 'Additional Info correctly provided');

            return additionalInfo;
        }

        /*
         options
         outputType: string [optional]
         subsidiary: string/number [optional]
         year: string/number [optional]
         periods: string/number/array [optional]
         register: string/number [optional]
         types: string/number/array [optional]
         sectionals: string/number/array [optional]
         */
        function _getFileName(options) {
            var fileName = 'VATR';
            if (options.outputType) {
                fileName += '_' + options.outputType.toUpperCase();
            }
            if (options.subsidiary) {
                fileName += '_S' + options.subsidiary;
            }
            if (options.year) {
                fileName += '_Y' + options.year;
            }
            if (options.register) {
                fileName += '_R' + options.register;
            }
            if (options.allTypes == true) {
                fileName += '_T[ALL]';
            } else if (options.types) {
                if (typeof options.types == 'object') {
                    if (options.types.length > 1) {
                        fileName += '_T[ALL]';
                    } else {
                        fileName += '_T' + options.types[0];
                    }
                } else {
                    fileName += '_T' + options.types;
                }
            }
            if (options.allSectionals == true) {
                fileName += '_Z[ALL]';
            } else if (options.sectionals) {
                if (typeof options.sectionals == 'object') {
                    if (options.sectionals.length > 1) {
                        fileName += '_Z[ALL]';
                    } else {
                        fileName += '_Z' + options.sectionals[0];
                    }
                } else {
                    fileName += '_Z' + options.sectionals;
                }
            }
            if (options.periods) {
                if (typeof options.periods == 'object') {
                    if (options.periods.length > 1) {
                        fileName += '_P' + _.first(options.periods) + '_P' + _.last(options.periods);
                    } else {
                        fileName += '_P' + options.periods[0];
                    }
                } else {
                    fileName += '_P' + options.periods;
                }
            }
            return fileName;
        }

        function _updateNSRecords(period, sectional) {
            if(typeof GLOBAL_schedScriptHandler!="undefined"){GLOBAL_schedScriptHandler.checkIfICanContinueOrRescheduleScript();}
            nlapiSubmitField('customrecord_clu_il_vat_subsolarperiods', period.id, 'custrecord_clu_il_definitive', period.isDefinitive ? 'T' : 'F');
            //todo scrivere errore
            if (sectional) {
                if(typeof GLOBAL_schedScriptHandler!="undefined"){GLOBAL_schedScriptHandler.checkIfICanContinueOrRescheduleScript();}
                var sectionalLastPageNumObj = sectional.lastPageNumbers;

                sectionalLastPageNumObj[period.taxPeriodId] = sectional.lastPageNumber;
                nlapiSubmitField('customrecord_il_seqnum_sectionals', sectional.id, ['custrecord_clu_il_sectionals_lastpage', 'custrecord_clu_il_sectionals_lastupdate'], [JSON.stringify(sectionalLastPageNumObj), new Date().getTime().toString()]);
            }
        }

        function _getLinesFromPages(pages) {
            var filteredPages = _.filter(pages, function (page) {
                return !page.isSummary
            });
            return _.flatten(_.pluck(filteredPages, 'lines'))
        }

        /*
         params:
         solarYear: string/number [required if entries are not specified]
         subsidiary: string/number [required if entries are not specified]
         periods: array [required if entries are not specified]
         entries: array [required if subsidiary, solarYear and periods are not specified]
         doNotUseCache: boolean [optional]
         register: string/number [optional]
         types: array [optional]
         sectionals: array [optional]
         useOnlyCached: boolean [optional]
         */
        function _getVATSummary(params) {
            var periodTaxCodes;
            var entriesGrpByPeriod = {};

            var entries = params.entries;
            var subsidiary = params.subsidiary;
            var periods = params.periods;
            var solarYear = params.solarYear;
            var doNotUseCache = params.doNotUseCache;
            var sectionals = params.sectionals;
            var register = params.register;
            var fieldConfig = params.fieldConfig;
            var includeZeroLines = params.includeZeroLines;

            if (_.isEmpty(entries)) {
                if (typeof subsidiary == 'undefined') {
                    throw 'VATR0015 - [getVATSummary] You must specify params.subsidiary'
                }
                if (typeof periods == 'undefined') {
                    throw 'VATR0016 - [getVATSummary] You must specify params.periods'
                }

                periods = _getPeriods({
                    periodsIds: periods,
                    solarYears: solarYear
                });
                periods = periods[solarYear];

                register = VATRegisters.list(register)[0];
                //types = VATTypes.list(types);

                sectionals = VATSectionals.list(
                    {
                        sectionals: sectionals,
                        solarYears: solarYear,
                        registers: register
                    });

                var definitivePeriods = _.where(periods, {isDefinitive: true});
                var nonDefinitivePeriods = _.where(periods, {isDefinitive: false});

                var definitivePeriodsEntriesGrpByPeriod = {};
                var nonDefinitivePeriodsEntriesGrpByPeriod = {};

                if (definitivePeriods.length > 0) {
                    definitivePeriodsEntriesGrpByPeriod = VATEntries.getEntries({
                        subsidiary: subsidiary,
                        periodsIds: _.pluck(definitivePeriods, 'taxPeriodId'),
                        doNotUseCache: doNotUseCache,
                        schedScriptHandler: typeof GLOBAL_schedScriptHandler != 'undefined' ? GLOBAL_schedScriptHandler : '',
                        isDefinitive: true,
                        sectionals: sectionals,
                        register: register,
                        fieldConfig: fieldConfig,
                        includeZeroLines: includeZeroLines,
                        isLiveContext: false
                    });
                }

                if (nonDefinitivePeriods.length > 0) {
                    nonDefinitivePeriodsEntriesGrpByPeriod = VATEntries.getEntries({
                        subsidiary: subsidiary,
                        periodsIds: _.pluck(nonDefinitivePeriods, 'taxPeriodId'),
                        doNotUseCache: doNotUseCache,
                        schedScriptHandler: typeof GLOBAL_schedScriptHandler != 'undefined' ? GLOBAL_schedScriptHandler : '',
                        isDefinitive: false,
                        sectionals: sectionals,
                        fieldConfig: fieldConfig,
                        register: register,
                        includeZeroLines: includeZeroLines,
                        isLiveContext: false
                    });
                }
                entriesGrpByPeriod = _.extend(definitivePeriodsEntriesGrpByPeriod, nonDefinitivePeriodsEntriesGrpByPeriod);


                entries = _.reduce(entriesGrpByPeriod, function (memo, arr) {
                    return memo.concat(arr);
                }, []);
            }

            var groupedEntriesByType = _.groupBy(entries, 'vatType_text');//todo usare type invece di vatType_text o magari no, vedi tu

            var vatTypesTranslations = {
                'Sales': 'Vendite',
                'Purchases': 'Acquisti',
                'Cash Sales': 'Corrispettivi'
            };

            groupedEntriesByType = _.mapObject(groupedEntriesByType, function (entriesWithSameType) {
                return _.groupBy(entriesWithSameType, 'taxCodeName');
            });
            entries = null;

            var vatSummary = [];

            _.each(groupedEntriesByType, function (entriesWithSameType, vatType_text) {
                periodTaxCodes = _.mapObject(entriesWithSameType, function (entriesWithSameTaxCode) {
                    var reducedObj = _.reduce(
                        _.map(_.groupBy(entriesWithSameTaxCode, 'recordType'), function (entriesWithSameTaxCodeAndType) {
                            var reducedEntry = _.reduce(entriesWithSameTaxCodeAndType, function (memo, entry) {
                                memo.baseAmount = parseFloat(memo.baseAmount || 0) + parseFloat(entry.baseAmount || 0);
                                memo.deductibleVatAmount = parseFloat(memo.deductibleVatAmount || 0) + parseFloat(entry.deductibleVatAmount || 0);
                                memo.nonDeductibleVatAmount = parseFloat(memo.nonDeductibleVatAmount || 0) + parseFloat(entry.nonDeductibleVatAmount || 0);
                                return memo;
                            }, {
                                baseAmount: 0,
                                nonDeductibleVatAmount: 0,
                                deductibleVatAmount: 0
                            });
                            reducedEntry.recordType = entriesWithSameTaxCodeAndType[0].recordType;
                            return reducedEntry;
                        }), function (memo, reducedEntry) {
                            if (reducedEntry.recordType == 'invoice' || reducedEntry.recordType == 'cashsale' || reducedEntry.recordType == 'vendorbill') {
                                memo.baseAmount = parseFloat(memo.baseAmount || 0) + parseFloat(reducedEntry.baseAmount || 0);
                                memo.deductibleVatAmount = parseFloat(memo.deductibleVatAmount || 0) + parseFloat(reducedEntry.deductibleVatAmount || 0);
                                memo.nonDeductibleVatAmount = parseFloat(memo.nonDeductibleVatAmount || 0) + parseFloat(reducedEntry.nonDeductibleVatAmount || 0);
                            } else {
                                memo.baseAmount = parseFloat(memo.baseAmount || 0) - parseFloat(reducedEntry.baseAmount || 0);
                                memo.deductibleVatAmount = parseFloat(memo.deductibleVatAmount || 0) - parseFloat(reducedEntry.deductibleVatAmount || 0);
                                memo.nonDeductibleVatAmount = parseFloat(memo.nonDeductibleVatAmount || 0) - parseFloat(reducedEntry.nonDeductibleVatAmount || 0);
                            }
                            return memo;
                        }, {
                            baseAmount: 0,
                            nonDeductibleVatAmount: 0,
                            deductibleVatAmount: 0
                        });
                    reducedObj.name = entriesWithSameTaxCode[0].taxCodeName;
                    reducedObj.rate = entriesWithSameTaxCode[0].taxCodeRate;
                    reducedObj.description = entriesWithSameTaxCode[0].taxCodeDescription;
                    return reducedObj;
                });
                var totalBaseAmount = 0;
                var totalNonDeductibleVatAmount = 0;
                var totalDeductibleVatAmount = 0;
                _.each(periodTaxCodes, function (taxCode) {
                    totalBaseAmount += parseFloat(taxCode.baseAmount);
                    totalNonDeductibleVatAmount += parseFloat(taxCode.nonDeductibleVatAmount);
                    totalDeductibleVatAmount += parseFloat(taxCode.deductibleVatAmount);
                });
                vatSummary.push({
                    vatType: vatTypesTranslations[vatType_text],
                    lines: periodTaxCodes,
                    totalBaseAmount: totalBaseAmount,
                    totalNonDeductibleVatAmount: totalNonDeductibleVatAmount,
                    totalDeductibleVatAmount: totalDeductibleVatAmount
                });
            });
            return vatSummary;
        }


        function _generateAndSaveFile(params) {
            var file,
                i,
                fileCount,
                fileBindObj,
                template,
                bindObj,
                fileName,
                doNotDeleteFilesBeforeCreate,
                folderId,
                outputType;

            bindObj = params.bindObj;
            fileName = params.fileName;
            doNotDeleteFilesBeforeCreate = params.doNotDeleteFilesBeforeCreate;
            folderId = params.folderId;
            template = params.template;
            outputType = params.outputType;

            var doNotReschedule = true;
            if (!isEvisoProd){
                if(typeof GLOBAL_schedScriptHandler!="undefined"){GLOBAL_schedScriptHandler.checkIfICanContinueOrRescheduleScript();}
                doNotReschedule = false;
            }

            var fileIds = _.pluck(Search.getResults({
                rectype: 'file',
                filters: [new nlobjSearchFilter('name', null, 'startswith', fileName + '-')],
                cols: [{name: 'internalid'}],
                doNotReschedule: doNotReschedule
            }), 'id');

            nlapiLogExecution('AUDIT','generateAndSaveFile ['+fileName+']', 'fileIds: ' + fileIds.length);

            _.each(fileIds, function (id) {
                if (doNotDeleteFilesBeforeCreate) {
                    nlapiLogExecution('DEBUG', module.id + ' - [generateAndSaveFile]', 'Avoid deleting file with internalid ' + id);
                } else {

                    if (!isEvisoProd){
                        if(typeof GLOBAL_schedScriptHandler!="undefined"){GLOBAL_schedScriptHandler.checkIfICanContinueOrRescheduleScript();}
                    }

                    nlapiLogExecution('DEBUG', module.id + ' - [generateAndSaveFile]', 'Deleting file with internalid ' + id);
                    nlapiDeleteFile(id);
                }
            });
            fileCount = params.fileCount || 0;
            if (outputType == 'xls') {
                i = 0;
                while (i < bindObj.lines.length) {
                    fileCount++;
                    fileBindObj = {};
                    fileBindObj.additionalInfo = JSON.parse(JSON.stringify(bindObj.additionalInfo));
                    fileBindObj.lines = bindObj.lines.slice(i, i += MAX_LINES_PER_XLS_FILE);
                    if (!isEvisoProd){
                        if(typeof GLOBAL_schedScriptHandler!="undefined"){GLOBAL_schedScriptHandler.checkIfICanContinueOrRescheduleScript();}
                    }
                    file = nlapiCreateFile(fileName + '-' + fileCount + '.xls', 'PLAINTEXT', TemplateMerger.merge(template, fileBindObj));
                    file.setFolder(folderId);
                    if (!isEvisoProd){
                        if(typeof GLOBAL_schedScriptHandler!="undefined"){GLOBAL_schedScriptHandler.checkIfICanContinueOrRescheduleScript();}
                    }
                    nlapiSubmitFile(file);
                    nlapiLogExecution('AUDIT','generateAndSaveFile ['+fileName+']', 'Submitted file: xls');
                }
            } else {
                i = 0;
                while (i < bindObj.pages.length) {

                    nlapiLogExecution('DEBUG','generateAndSaveFile ['+fileName+'] bindObj', JSON.stringify(bindObj));
                    nlapiLogExecution('DEBUG','generateAndSaveFile ['+fileName+'] bindObj.pages', JSON.stringify(bindObj.pages));

                    fileCount++;
                    fileBindObj = {};
                    fileBindObj.additionalInfo = JSON.parse(JSON.stringify(bindObj.additionalInfo));
                    fileBindObj.pages = bindObj.pages.slice(i, i += MAX_PAGES_PER_FILE);
                    if (!isEvisoProd){
                        if(typeof GLOBAL_schedScriptHandler!="undefined"){GLOBAL_schedScriptHandler.checkIfICanContinueOrRescheduleScript();}
                    }
                    file = TemplateMerger.mergePDF(template, fileBindObj);
                    file.setName(fileName + '-' + fileCount + '.pdf');
                    file.setFolder(folderId);
                    if (!isEvisoProd){
                        if(typeof GLOBAL_schedScriptHandler!="undefined"){GLOBAL_schedScriptHandler.checkIfICanContinueOrRescheduleScript();}
                    }
                    nlapiSubmitFile(file);
                    nlapiLogExecution('AUDIT','generateAndSaveFile ['+fileName+']', 'Submitted file: pdf');
                }
            }
            return fileCount;
        }


        function _generateVATSettlement(params) {
            nlapiLogExecution('AUDIT', module.id + ' - [_generateVATSettlement]', 'START');

            var entries = params.entries;
            var period = params.period;
            var solarYear = params.solarYear;
            var register = params.register;
            var template = params.template;
            var fileName = params.fileName;
            var folderId = params.folderId;

            var vatSettlement = VATSettlement.getVATSettlement({
                entries: entries,
                subsidiary: solarYear.subsidiary,
                period: period.id,
                solarYear: solarYear.id,
                register: register.id,
                isQuarter: period.isQuarter,
                isLiveContext: false
            });

            var cacheConfigSrc = Search.getResults({
                rectype: 'customrecord_clu_il_cacheconfig',
                filters: [new nlobjSearchFilter('name', null, 'is', 'VAT_REG')],
                cols: [{name: 'custrecord_clu_il_cache_periodslastcache'}]
            });
            var cacheConfigObj = {};
            if (cacheConfigSrc.length == 1) {
                if (cacheConfigSrc[0].custrecord_clu_il_cache_periodslastcache) {
                    cacheConfigObj = JSON.parse(cacheConfigSrc[0].custrecord_clu_il_cache_periodslastcache);
                }
            }

            var lastUpdate = '';
            var key = 'VAT_REG_' + solarYear.subsidiary + '_' + period.taxPeriodId;
            nlapiLogExecution('AUDIT', module.id + ' - [_generateVATSettlement]', 'going get last cached info, key: ' + key);
            if (typeof cacheConfigObj[key] != 'undefined') {
                var lastUpdateMillisecondsDate = parseInt(cacheConfigObj[key].lastCached);
                lastUpdate = nlapiDateToString(new Date(lastUpdateMillisecondsDate), 'datetime');
            }

            nlapiLogExecution('DEBUG', 'dates lastUpdate vatsettl in vatreg', 'vatSettlementbindObj period.startDateString: ' + period.startDateString + ' period.endDateString+ ' + period.endDateString);

            var vatSettlementbindObj = {
                templateData: {
                    vatSettlement: vatSettlement,
                    lastUpdate: lastUpdate,
                    startDate: period.startDateString,
                    endDate: period.endDateString,
                    additionalInfo: _getYearAdditionalInfo(solarYear.subsidiary, solarYear.solarYear)
                }
            };
            nlapiLogExecution('DEBUG', module.id + ' - [_generateVATSettlement]', 'going to merge vatSettlement data with template');
            if (!isEvisoProd){
                if(typeof GLOBAL_schedScriptHandler!="undefined"){GLOBAL_schedScriptHandler.checkIfICanContinueOrRescheduleScript();}
            }
            var file = TemplateMerger.mergePDF(template, vatSettlementbindObj);
            file.setName(fileName + '.pdf');
            file.setFolder(folderId);
            if (!isEvisoProd){
                if(typeof GLOBAL_schedScriptHandler!="undefined"){GLOBAL_schedScriptHandler.checkIfICanContinueOrRescheduleScript();}
            }
            nlapiLogExecution('DEBUG', module.id + ' - [_generateVATSettlement]', 'going to submit file, name: ' + fileName + '.pdf');
            var fileId = nlapiSubmitFile(file);
            nlapiLogExecution('AUDIT', module.id + ' - [_generateVATSettlement]', 'END, generated file id: ' + fileId);
        }


        function _translateSectionalName(sectionalName){

            var mappedNames = {
                "Invoices and Credit Memos Default": 'Fatture e Note di Credito Emesse',
                "Invoices Default": 'Fatture Emesse',
                "Credit Memos Default": 'Note di Credito Emesse',
                "Vendor Bills/Credits Default": 'Fatture e Note di Credito Ricevute',
                "RevCh EU Vendor Bills/Credits Default": 'Fatture e Note di Credito Ricevute EU RevCh',
                "RevCh Extra EU Vendor Bills/Credits Default": 'Fatture e Note di Credito Ricevute ExtraEU RevCh',
                "RevCh IT Vendor Bills/Credits Default": 'Fatture e Note di Credito Ricevute IT RevCh',
                "Vendor Bills/Credits (Previous Year) Default": 'Fatture e Note di Credito Ricevute (Anno Prec.)',
                "Cash Sales Default": 'Corrispettivi',
                "Cash Refunds Default": 'Rimborso Corrispettivi',
                "Vendor Bills/Credits (Previous Month) Default": 'Fatture e Note di Credito Ricevute (Mese Prec.)',
                "RevCh IT Vendor Bills/Credits (Previous Month) Default": 'Fatture e Note di Credito Ricevute IT RevCh (Mese Prec.)',
            };

            var translatedSectional = mappedNames[sectionalName] || sectionalName;

            return translatedSectional
        }

		function _translatePeriodName(periodName){
			var italianPeriodNames = ['Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giu', 'Lug', 'Ago', 'Set', 'Ott', 'Nov', 'Dic'];
			var englishPeriodNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

			var periodNameSplitted = periodName.split(' ');
			var perName = periodNameSplitted[0];
			var year = periodNameSplitted[1];

			var translatedPeriod = italianPeriodNames[englishPeriodNames.indexOf(perName)] || perName;

			return translatedPeriod + ' ' +year
		}


        function _generateVATRegister(options) {
            var pages,
                bindObj,
                template,
                entries,
                period,
                additionalInfo,
                fileName,
                doNotDeleteFilesBeforeCreate,
                folderId,
                updatePDFAndRecord,
                periodAdditionalInfo,
                solarYear,
                outputType,
                i,
                page,
                pageEntries,
                pageNumber,
                pageImponibile,
                pageImpostaDetraibile,
                pageImpostaIndetraibile,
				pageNumberStart,
                vatSummary;

            nlapiLogExecution('DEBUG', 'ci sono ' + options.entries.length + ' entries per il fileNames ' + options.fileName,
                'ci sono ' + options.entries.length + ' entries per il fileNames ' + options.fileName);

            entries = options.entries;
            template = options.template;
            period = options.period;
            additionalInfo = options.additionalInfo;
            fileName = options.fileName;
            doNotDeleteFilesBeforeCreate = options.doNotDeleteFilesBeforeCreate;
            folderId = options.folderId;
            updatePDFAndRecord = options.updatePDFAndRecord;
            solarYear = options.solarYear;
			pageNumberStart = options.pageNumberStart;
            outputType = options.outputType;
            var sectional = options.sectional;

            periodAdditionalInfo = JSON.parse(JSON.stringify(additionalInfo));
            periodAdditionalInfo.startDate = period.startDateString;
            periodAdditionalInfo.endDate = period.endDateString;

            nlapiLogExecution('DEBUG', 'dates vatreg not aggregate', '_generateVATRegister periodAdditionalInfo.startDate: ' + periodAdditionalInfo.startDate + ' periodAdditionalInfo.endDate: ' + periodAdditionalInfo.endDate);

            pages = [];

            if (entries.length > 0) {
                entries = _.map(entries, function (entry) {
                    return _.mapObject(entry, function (val) {
                        return typeof val == 'string' ? nlapiEscapeXML(val) : val;
                    });
                });

                nlapiLogExecution('DEBUG','orders [generateVATRegister][Y' + period.parentSubsidiarySolarYear + '][T' + entries[0].type + '][P' + period.id + ']', 'Going to generate pages for period');
                i = 0;
                pages = [];
				pageNumber = 0;

				if (pageNumberStart) {
					pageNumber = pageNumberStart;
				} else {
					pageNumber = 0;
				}

				//nlapiLogExecution('DEBUG', 'orders sectional.startPageNum', 'pageNumber: ' + pageNumber);
				//nlapiLogExecution('DEBUG', 'orders sectional.lastPageNumber', JSON.stringify(sectional.lastPageNumber));
				//nlapiLogExecution('DEBUG', 'orders initial pageNumber [' + period + ']', JSON.stringify(pageNumber));
                nlapiLogExecution('DEBUG', 'orders initial additionalInfo', JSON.stringify(additionalInfo));

                pageImponibile = 0;
                pageImpostaDetraibile = 0;
                pageImpostaIndetraibile = 0;

                var isCorrispettiviRegister = false;
                if (typeof additionalInfo.vatTypeName != 'undefined'
                        && additionalInfo.vatTypeName == 'Corrispettivi'){
                    isCorrispettiviRegister = true;
                }
                if (isCorrispettiviRegister) {
                    entries = _.sortBy(entries, function(elem){

                        if (!elem.trandate){
                            return 0 + '_' + elem.tranid;
                        } else {
                            return nlapiStringToDate(elem.trandate).getTime()+ '_' + elem.tranid;
                        }

                    });


                } else {
                     entries = _.sortBy(entries, 'tranid');
                }

                //Logica di ordinamento per le Cash Sales (Corrispettivi)

                //end Logica di ordinamento per le Cash Sales (Corrispettivi)

                while (i < entries.length) {
                    pageEntries = entries.slice(i, i += MAX_LINES_PER_PAGE);
                    page = {};
                    pageNumber++;
                    page.isDefinitive = period.isDefinitive;
                    page.pageNumber = pageNumber;
					//nlapiLogExecution('DEBUG', 'orders ciclo page.pageNumber', page.pageNumber);

                    page.vatTypeName = additionalInfo.vatTypeName;
					page.periodName = _translatePeriodName(additionalInfo.periodName);
                    page.sectionalName = _translateSectionalName(additionalInfo.sectionalName);
                    pageImponibile = _sumKey(pageEntries, 'baseAmount');
                    pageImpostaDetraibile = _sumKey(pageEntries, 'deductibleVatAmount');
                    pageImpostaIndetraibile = _sumKey(pageEntries, 'nonDeductibleVatAmount');
                    page.pageImponibile = pageImponibile;
                    page.pageImpostaDetraibile = pageImpostaDetraibile;
                    page.pageImpostaIndetraibile = pageImpostaIndetraibile;

                    page.lines = pageEntries;
                    pages.push(page);


                }
                vatSummary = _getVATSummary({entries: entries});

                page = {};
                pageNumber++;
                page.isSummary = true;
                page.vatSummary = vatSummary;
                page.vatTypeName = additionalInfo.vatTypeName;
				page.periodName = _translatePeriodName(additionalInfo.periodName);
                page.sectionalName = _translateSectionalName(additionalInfo.sectionalName);
                page.pageNumber = pageNumber;
                page.isDefinitive = period.isDefinitive;

                pages.push(page);
                sectional.lastPageNumber = pageNumber;

                nlapiLogExecution('DEBUG', module.id + ' - [generateVATRegister][Y' + period.parentSubsidiarySolarYear + '][T' + entries[0].type + '][P' + period.id + ']', 'Succesfully generated ' + pages.length + ' pages');

                bindObj = {
                    additionalInfo: additionalInfo
                };
                if (outputType == 'xls') {
                    bindObj.lines = _getLinesFromPages(pages);
                } else {
                    bindObj.pages = pages;
                }

                nlapiLogExecution('AUDIT','[generateAndSaveFile][Y' + solarYear.id + '][P' + period.id + ']', 'Going to create file: ' + updatePDFAndRecord);

                if (updatePDFAndRecord) {
                    _generateAndSaveFile({
                        bindObj: bindObj,
                        fileName: fileName,
                        doNotDeleteFilesBeforeCreate: doNotDeleteFilesBeforeCreate,
                        folderId: folderId,
                        template: template,
                        outputType: outputType
                    });
                    _updateNSRecords(period, sectional);
                }
            } else {
                nlapiLogExecution('DEBUG', module.id + ' - [_generateVATRegister][Y' + solarYear.id + '][P' + period.id + ']', 'No lines to be processed');

				if (!isEvisoProd || !isV75Prod){
                    if(typeof GLOBAL_schedScriptHandler!="undefined"){GLOBAL_schedScriptHandler.checkIfICanContinueOrRescheduleScript();}
                }

                var fileIds = _.pluck(Search.getResults({
                    rectype: 'file',
                    filters: [new nlobjSearchFilter('name', null, 'startswith', fileName + '-')],
                    cols: [{name: 'internalid'}]
                }), 'id');

                nlapiLogExecution('DEBUG', module.id + ' - [_generateVATRegister][Y' + solarYear.id + '][P' + period.id + ']', 'going to delete files, name: '+ fileName +', ids: '+ JSON.stringify(fileIds));
                _.each(fileIds, function (id) {
					if (!isEvisoProd||!isV75Prod){
                            if(typeof GLOBAL_schedScriptHandler!="undefined"){GLOBAL_schedScriptHandler.checkIfICanContinueOrRescheduleScript();}
                        }
                        nlapiLogExecution('DEBUG', module.id + ' - [_generateVATRegister]', 'Deleting file with internalid ' + id);
                        nlapiDeleteFile(id);
                });

                // BULLET_POINT fare una ricerca salvata per trovare i file che si chiamano fileName + suffix e cancellarli
                nlapiLogExecution('DEBUG', 'No lines to be processed', 'solarYear.id=' + solarYear.id + ', period.id=' + period.id + ', period.taxPeriodId=' + period.taxPeriodId);
            }
            nlapiLogExecution('DEBUG', 'pages restituite', JSON.stringify(pages));
            return pages;
        }

        /*
         options:
         registers: string/number/array [optional]
         solarYears: string/number/array [optional]
         types: string/number/array [optional]
         startDate: string/date [optional]
         endDate: string/date [optional]
         sectionals: string/number/array [optional]
         processDefinitivePeriods: boolean [optional]
         doNotUseCache: boolean [optional]
         optimizeMemoryUsage: boolean [optional]
         doNotDeleteFilesBeforeCreate: boolean [optional]
         */
        function _syncVATRegister(options) {
            nlapiLogExecution('DEBUG', module.id + ' - [syncVATRegister] options.periods', JSON.stringify(options.periods));

            var entries,
                pages,
                yearAdditionalInfo,
                template,
                folderId,
                isLastPeriod;
            nlapiLogExecution('AUDIT', module.id + ' - core [PROGRESS]', 'START SYNC ' + JSON.stringify(options));

            nlapiLogExecution('DEBUG', module.id + ' - [syncVATRegister]', 'START');
            nlapiLogExecution('DEBUG', module.id + ' - [syncVATRegister]', 'options: ' + JSON.stringify(options));
            if (typeof options != 'undefined') {
                var solarYears = typeof options.solarYears == 'string' || typeof options.solarYears == 'number' ? [options.solarYears] : options.solarYears;
                var registersIds = typeof options.registers == 'string' || typeof options.registers == 'number' ? [options.registers] : options.registers;
                var types = typeof options.types == 'string' || typeof options.types == 'number' ? [options.types] : options.types;
                var periods = typeof options.periods == 'string' || typeof options.periods == 'number' ? [options.periods] : options.periods;
                var startDateStr = typeof options.startDate != 'undefined' && typeof options.startDate != 'string' ? nlapiDateToString(options.startDate) : options.startDate;
                var endDateStr = typeof options.endDate != 'undefined' && typeof options.endDate != 'string' ? nlapiDateToString(options.endDate) : options.endDate;
                var sectionalsIds = typeof options.sectionals == 'string' || typeof options.sectionals == 'number' ? [options.sectionals] : options.sectionals;
                var processDefinitivePeriods = options.processDefinitivePeriods;
                var doNotUseCache = options.doNotUseCache;
                var doNotDeleteFilesBeforeCreate = options.doNotDeleteFilesBeforeCreate;
                var optimizeMemoryUsage = options.optimizeMemoryUsage;
                var fieldConfig = options.fieldConfig;
                var outputType = options.outputType;

                if (typeof startDateStr != typeof endDateStr) {
                    throw 'VATR0001 - You must specify startDate AND endDate'
                } else if (typeof startDateStr == 'string' && typeof endDateStr == 'string' && (typeof solarYears == 'undefined' || (typeof solarYears == 'object' && solarYears.length != 1))) {
                    throw 'VATR0002 - You must specify a single solar year when you specify startDate and endDate'
                }
            }

            solarYears = _getSolarYears(solarYears);

            types = VATTypes.list(types);

            if(typeof GLOBAL_schedScriptHandler!="undefined"){GLOBAL_schedScriptHandler.checkIfICanContinueOrRescheduleScript();}
            template = outputType == 'xls' ? TemplateProvider.getTemplateFromName('IL_VATRegister.xml') : TemplateProvider.getTemplateFromName('IL_VATRegister.html');
            if(typeof GLOBAL_schedScriptHandler!="undefined"){GLOBAL_schedScriptHandler.checkIfICanContinueOrRescheduleScript();}
            var vatSettlementTemplate = TemplateProvider.getTemplateFromName('IL_VAT_Settlement.html');
            folderId = IS_DEV_ENV ? 3692 : _getFolderId('IL_VATR_PDF');

            nlapiLogExecution('AUDIT', '[BULLET_POINT] vatreg periods ids', 'startDateStr: ' + startDateStr);
            nlapiLogExecution('AUDIT', '[BULLET_POINT] vatreg periods ids', 'endDateStr: ' + endDateStr);
            nlapiLogExecution('DEBUG', '[BULLET_POINT] vatreg periods ids', 'solarYears: ' + JSON.stringify(_.pluck(solarYears, 'id')));
            nlapiLogExecution('DEBUG', '[BULLET_POINT] vatreg periods ids', 'periods: ' + JSON.stringify(periods));
            periods = _getPeriods({
                periodsIds: periods,
                startDateStr: startDateStr,
                endDateStr: endDateStr,
                solarYears: _.pluck(solarYears, 'id'),
                includeDefinitivePeriods: false
            });

            var totalPeriodsIndex = 0;

            _.each(solarYears, function (solarYear, solarYearIndex) {

                var includeZeroLines = solarYear.includeZeroLines;
                var registers = VATRegisters.list({
                    registersIds: registersIds,
                    subsidiaries: solarYear.subsidiary
                });
                nlapiLogExecution('AUDIT', module.id + ' - [PROGRESS][Y' + solarYear.id + ']', 'Start sync year ' + solarYear.fiscalYear + ' subsidiary ' + solarYear.subsidiary + ' (' + (solarYearIndex + 1) + ' of ' + solarYears.length + ')');
                nlapiLogExecution('DEBUG', module.id + ' - [syncVATRegister][Y' + solarYear.id + ']', 'Going to sync solar year ' + solarYear.id);
                if(typeof GLOBAL_schedScriptHandler!="undefined"){GLOBAL_schedScriptHandler.checkIfICanContinueOrRescheduleScript();}
                yearAdditionalInfo = _getYearAdditionalInfo(solarYear.subsidiary, solarYear.solarYear);

                _.each(registers, function (register, registerIndex) {
                    nlapiLogExecution('AUDIT', module.id + ' - [PROGRESS][Y' + solarYear.id + '][R' + register.id + ']', 'Start sync register ' + register.name + ' (' + (registerIndex + 1) + ' of ' + registers.length + ')');

                    if(typeof GLOBAL_schedScriptHandler!="undefined"){GLOBAL_schedScriptHandler.checkIfICanContinueOrRescheduleScript();}
                    var sectionals = VATSectionals.list({
                        sectionals: sectionalsIds,
                        solarYears: solarYear.id,
                        registers: register.id
                    });

                    nlapiLogExecution('DEBUG', 'periods per il registro ' + register.id, JSON.stringify(periods));

                    _.each(periods[solarYear.id], function (period, periodIndex) {
                        try {
                            nlapiLogExecution('AUDIT', module.id + ' - [PROGRESS][Y' + solarYear.id + '][R' + register.id + '][P' + period.id + ']', 'Start sync period ' + period.taxPeriodName + ' (' + (periodIndex + 1) + ' of ' + periods[solarYear.id].length + ')');
                            nlapiLogExecution('DEBUG', module.id + ' - [syncVATRegister][Y' + solarYear.id + '][P' + period.id + ']', 'Going to sync period ' + period.id);
                            totalPeriodsIndex++;
                            if (periodIndex != 0 && periods[solarYear.id][periodIndex - 1].error) {
                                nlapiLogExecution('AUDIT', '[BULLET_POINT] vatreg periods', 'solarYear.id: ' + solarYear.id);
                                nlapiLogExecution('AUDIT', '[BULLET_POINT] vatreg periods', 'periodIndex: ' + periodIndex);
                                nlapiLogExecution('DEBUG', '[BULLET_POINT] vatreg periods', 'periods[solarYear.id][periodIndex - 1]: ' + JSON.stringify(periods[solarYear.id][periodIndex - 1]));
                                throw 'VATR0004 - An error has occurred in previous periods';
                            }

                            isLastPeriod = periodIndex == (periods[solarYear.id].length - 1);
                            nlapiLogExecution('DEBUG', module.id + ' - [syncVATRegister][cache][Y' + solarYear.id + '][P' + period.id + ']', 'Going to get cached data. (optimized memory usage)');

                            entries = VATEntries.getEntries({
                                subsidiary: solarYear.subsidiary,
                                periodsIds: period.taxPeriodId,
                                doNotUseCache: doNotUseCache,
                                schedScriptHandler: typeof GLOBAL_schedScriptHandler != 'undefined' ? GLOBAL_schedScriptHandler : '',
                                isDefinitive: period.isDefinitive,
                                sectionals: sectionals,
                                register: register,
                                fieldConfig: fieldConfig,
                                includeZeroLines: includeZeroLines,
                                isLiveContext: false
                            });

                            var cacheConfigSrc = Search.getResults({
                                rectype: 'customrecord_clu_il_cacheconfig',
                                filters: [new nlobjSearchFilter('name', null, 'is', 'VAT_REG')],
                                cols: [{name: 'custrecord_clu_il_cache_periodslastcache'}]
                            });
                            var cacheConfigObj = {};
                            if (cacheConfigSrc.length == 1) {
                                if (cacheConfigSrc[0].custrecord_clu_il_cache_periodslastcache) {
                                    cacheConfigObj = JSON.parse(cacheConfigSrc[0].custrecord_clu_il_cache_periodslastcache);
                                }
                            }
	                        var entriesLength = 0;
	                        if(entries[period.taxPeriodId]){
		                        entriesLength = entries[period.taxPeriodId].length;
	                        }

	                        nlapiLogExecution('AUDIT', module.id + ' - [generateAndSaveFile][syncVATRegister][cache][Y' + solarYear.id + '][P' + period.id + ']',
		                        'entries[period.taxPeriodId].length: ' + entriesLength);

	                        if (entriesLength > 0) {
                                var entriesGrpByRegister = _.groupBy(entries[period.taxPeriodId], 'register');
                                var updatePDFAndRecord = (!period.isDefinitive || (period.isDefinitive && processDefinitivePeriods));

                                var lastUpdate = '';
                                var key = 'VAT_REG_' + yearAdditionalInfo.subsidiaryInfo.id + '_' + period.taxPeriodId;
                                if (typeof cacheConfigObj[key] != 'undefined') {
                                    var lastUpdateMillisecondsDate = parseInt(cacheConfigObj[key].lastCached);
                                    lastUpdate = nlapiDateToString(new Date(lastUpdateMillisecondsDate), 'datetime');
                                }
                                yearAdditionalInfo.lastUpdate = lastUpdate;

                                nlapiLogExecution('AUDIT', module.id + ' - [generateAndSaveFile][syncVATRegister][cache][Y' + solarYear.id + '][P' + period.id + ']', 'types: ' + JSON.stringify(types));

                                _.each(types, function (type) {
                                    nlapiLogExecution('DEBUG', module.id + ' - [syncVATRegister][Y' + solarYear.id + '][T' + type.id + ']', 'Going to sync type ' + type.id);

                                    var entriesFilteredByType = _.where(entriesGrpByRegister[register.id], {type: type.id});
                                    nlapiLogExecution('DEBUG', module.id + ' - [syncVATRegister][cache][Y' + solarYear.id + '][P' + period.id + ']', 'Found ' + entriesFilteredByType.length + ' entries');

                                    /*var fileName = _getFileName({
                                     subsidiary: yearAdditionalInfo.subsidiaryInfo.id,
                                     year: solarYear.id,
                                     periods: period.taxPeriodId,
                                     register: register.id,
                                     types: type.id,
                                     outputType: outputType
                                     });*/

                                    var additionalInfo = JSON.parse(JSON.stringify(yearAdditionalInfo));
                                    var vatTypesTranslations = {
                                        'Sales': 'Vendite',
                                        'Purchases': 'Acquisti',
                                        'Cash Sales': 'Corrispettivi'
                                    };
                                    additionalInfo.vatTypeName = vatTypesTranslations[type.name];
                                    additionalInfo.periodName = period.taxPeriodName;

                                    _.each(sectionals, function (sectional, sectionalsIndex) {
                                        var isLastSectional = (sectionalsIndex == sectionals.length == 1);
                                        nlapiLogExecution('DEBUG', module.id + ' - [syncVATRegister][Y' + solarYear.id + '][S' + sectional.id + '][P' + period.id + ']', 'Going to sync period ' + period.id);
                                        var entriesFilteredBySectional = _.where(entriesGrpByRegister[register.id], {sectional: sectional.id});

                                        var fileName = _getFileName({
                                            subsidiary: yearAdditionalInfo.subsidiaryInfo.id,
                                            year: solarYear.id,
                                            register: register.id,
                                            periods: period.taxPeriodId,
                                            types: type.id,
                                            sectionals: sectional.id,
                                            outputType: outputType
                                        });
                                        var sectionalAdditionalInfo = JSON.parse(JSON.stringify(additionalInfo));
                                        sectionalAdditionalInfo.sectionalName = sectional.name;

                                        pages = _generateVATRegister({
                                            entries: entriesFilteredBySectional,
                                            period: period,
                                            additionalInfo: sectionalAdditionalInfo,
                                            template: template,
                                            fileName: fileName,
                                            folderId: folderId,
                                            doNotDeleteFilesBeforeCreate: doNotDeleteFilesBeforeCreate,
                                            updatePDFAndRecord: updatePDFAndRecord,
                                            solarYear: solarYear,
                                            outputType: outputType,
                                            sectional: sectional
                                        });

                                    });
                                });
                                nlapiLogExecution('AUDIT', module.id + ' - [generateAndSaveFile][PROGRESS][Y' + solarYear.id + '][R' + register.id + '][P' + period.id + ']', 'Start generating period summary aggregate for period ' + period.taxPeriodName + ' (' + (periodIndex + 1) + ' of ' + periods[solarYear.id].length + ')');
                                _generateAggregate({
                                    entriesGrpByPeriod: entries,
                                    periods: period.id,
                                    solarYear: solarYear.id,
                                    register: register.id,
                                    pdfTemplate: outputType != 'xls' ? template : '',
                                    folderId: folderId,
                                    doNotSyncPeriods: true,
                                    processDefinitivePeriods: processDefinitivePeriods,
                                    doNotUseCache: doNotUseCache,
                                    optimizeMemoryUsage: optimizeMemoryUsage,
                                    doNotDeleteFilesBeforeCreate: doNotDeleteFilesBeforeCreate,
                                    outputType: outputType,
                                    fieldConfig: fieldConfig,
                                    generateVATSettlement: true
                                });
                                nlapiLogExecution('AUDIT', module.id + ' - [PROGRESS][Y' + solarYear.id + '][R' + register.id + '][P' + period.id + ']', 'End generating period summary aggregate for period ' + period.taxPeriodName + ' (' + (periodIndex + 1) + ' of ' + periods[solarYear.id].length + ')');
                            } else {
                                //Logica di cancellazione dei files a sistema: Registro IVA e Liquidazione IVA.
                                // Per far ciò è necessario sapere subsidiary, year, register, period.

                                //Cancellazione files Registro IVA
                                var sf = [];
                                sf.push(new nlobjSearchFilter('name', null, 'contains', 'VATR_'));
                                sf.push(new nlobjSearchFilter('name', null, 'contains', 'S' + solarYear.subsidiary));
                                sf.push(new nlobjSearchFilter('name', null, 'contains', 'Y' + solarYear.id));
                                sf.push(new nlobjSearchFilter('name', null, 'contains', 'R' + register.id));
                                sf.push(new nlobjSearchFilter('name', null, 'contains', 'P' + period.taxPeriodId));
                                var fileToDelete = Search.getResults({
                                    rectype: 'file',
                                    filters: sf,
                                    cols: [{name: 'name'}]
                                });
                                if (fileToDelete.length > 0) {
                                    nlapiLogExecution('DEBUG', 'Cancello i files del Registro IVA - fileToDelete', JSON.stringify(fileToDelete));
                                    _.each(fileToDelete, function(elem){
                                        nlapiDeleteFile(elem.id);
                                    });
                                }
                                //end Cancellazione files Registro IVA

                                //Cancellazione PDF Liquidazione IVA
                                var sf = [];
                                sf.push(new nlobjSearchFilter('name', null, 'contains', 'VATS_'));
                                sf.push(new nlobjSearchFilter('name', null, 'contains', 'Y' + solarYear.id));
                                sf.push(new nlobjSearchFilter('name', null, 'contains', 'R' + register.id));
                                sf.push(new nlobjSearchFilter('name', null, 'contains', 'P' + period.id)); //cambia il campo rispetto al Registro IVA
                                fileToDelete = Search.getResults({
                                    rectype: 'file',
                                    filters: sf,
                                    cols: [{name: 'name'}]
                                });
                                if (fileToDelete.length > 0) {
                                    nlapiLogExecution('DEBUG', 'Cancello il PDF della Liquidazione IVA - fileToDelete', JSON.stringify(fileToDelete));
                                    _.each(fileToDelete, function(elem){
                                        nlapiDeleteFile(elem.id);
                                    });
                                }
                                //end Cancellazione PDF Liquidazione IVA
                            }
                            nlapiLogExecution('AUDIT', module.id + ' - [PROGRESS][Y' + solarYear.id + '][R' + register.id + '][P' + period.id + ']', 'End sync period ' + period.taxPeriodName + ' (' + (periodIndex + 1) + ' of ' + periods[solarYear.id].length + ')');
                        } catch (exc) {
                            period.error = exc.toString();
                            nlapiLogExecution('ERROR', module.id + ' - [syncVATRegister]', 'Unexpected error in period ' + period.id + ': ' + period.error + ' on line: ' + exc.lineNumber || 'unknown');
                            _updateNSRecords(period);
                        }
                    });

                    nlapiLogExecution('AUDIT', module.id + ' - [PROGRESS][Y' + solarYear.id + '][R' + register.id + '][generateAnnualAggregate]', 'solarYear.generateAnnualAggregate: ' + solarYear.generateAnnualAggregate);
                    if(solarYear.generateAnnualAggregate) {
                        _.each(sectionals, function (sectional, sectionalIndex) {
                            nlapiLogExecution('AUDIT', module.id + ' - [generateAndSaveFile][PROGRESS][Y' + solarYear.id + '][R' + register.id + '][generateAnnualAggregate]', 'Start generating annual aggregate for sectional ' + sectional.name + ' (' + (sectionalIndex + 1) + ' of ' + sectionals.length + ')');

                            _generateAggregate({
                                periods: _.pluck(periods[solarYear.id], 'id'),
                                solarYear: solarYear.id,
                                sectionals: sectional.id,
                                types: sectional.vatType,
                                register: register.id,
                                pdfTemplate: outputType != 'xls' ? template : '',
                                folderId: folderId,
                                doNotSyncPeriods: true,
                                processDefinitivePeriods: processDefinitivePeriods,
                                doNotUseCache: doNotUseCache,
                                optimizeMemoryUsage: optimizeMemoryUsage,
                                doNotDeleteFilesBeforeCreate: doNotDeleteFilesBeforeCreate,
                                outputType: outputType,
                                fieldConfig: fieldConfig
                            });
                            nlapiLogExecution('AUDIT', module.id + ' - [PROGRESS][Y' + solarYear.id + '][R' + register.id + ']', 'End generating annual aggregate for sectional ' + sectional.name + ' (' + (sectionalIndex + 1) + ' of ' + sectionals.length + ')');
                        });

                        var sectionals = null;

                        nlapiLogExecution('AUDIT', module.id + ' - [generateAndSaveFile][PROGRESS][Y' + solarYear.id + '][R' + register.id + ']', 'Start generating annual aggregate summary for year ' + solarYear.subsidiary + ' ' + solarYear.fiscalYear + ' (' + (solarYearIndex + 1) + ' of ' + solarYears.length + ')');
                        _generateAggregate({
                            periods: _.pluck(periods[solarYear.id], 'id'),
                            solarYear: solarYear.id,
                            register: register.id,
                            pdfTemplate: outputType != 'xls' ? template : '',
                            folderId: folderId,
                            doNotSyncPeriods: true,
                            processDefinitivePeriods: processDefinitivePeriods,
                            doNotUseCache: doNotUseCache,
                            optimizeMemoryUsage: optimizeMemoryUsage,
                            doNotDeleteFilesBeforeCreate: doNotDeleteFilesBeforeCreate,
                            outputType: outputType,
                            fieldConfig: fieldConfig
                        });
                    }
                    nlapiLogExecution('AUDIT', module.id + ' - [PROGRESS][Y' + solarYear.id + '][R' + register.id + ']', 'End generating annual aggregate summary for year ' + solarYear.subsidiary + ' ' + solarYear.fiscalYear + ' (' + (solarYearIndex + 1) + ' of ' + solarYears.length + ')');
                    nlapiLogExecution('AUDIT', module.id + ' - [PROGRESS][Y' + solarYear.id + '][R' + register.id + ']', 'End sync register ' + register.name + ' (' + (registerIndex + 1) + ' of ' + registers.length + ')');
                });
                nlapiLogExecution('AUDIT', module.id + ' - [PROGRESS][Y' + solarYear.id + ']', 'End sync year ' + solarYear.fiscalYear + ' subsidiary ' + solarYear.subsidiary + ' (' + (solarYearIndex + 1) + ' of ' + solarYears.length + ')');
            });

            nlapiLogExecution('DEBUG', module.id + ' - [syncVATRegister]', 'END');
            nlapiLogExecution('AUDIT', module.id + ' - [PROGRESS]', 'END SYNC');
        }

        /*
         params:
         solarYears: string/number/array [required]
         startDate: string/date [required]
         endDate: string/date [required]
         register: string/number [required]
         types: string/number/array [optional]
         sectionals: string/number/array [optional]
         processDefinitivePeriods: boolean [optional]
         doNotUseCache: boolean [optional]
         optimizeMemoryUsage: boolean [optional]
         doNotDeleteFilesBeforeCreate: boolean [optional]
         pdfTemplate: string [optional]
         folderId: string/number [optional]
         outputType: string [optional] (valid values = 'xls')
         doNotSyncPeriods: boolean [optional]
         */
        function _generateAggregate(params) {
            if (typeof params == 'undefined' || typeof params != 'object') {
                throw 'VATR0005 - You must specify valid params';
            }

            nlapiLogExecution('AUDIT','[generateAndSaveFile][R'+params.register+'][Y'+params.solarYear+']','params: ' + JSON.stringify({periods: params.periods,
                 sectionals: params.sectionals,
                 types: params.types,
                 register: params.register,
                 doNotSyncPeriods: params.doNotSyncPeriods}));


            var entriesGrpByPeriod = params.entriesGrpByPeriod || {};
            var solarYear = params.solarYear;
            var register = params.register;
            var types = typeof params.types == 'string' || typeof params.types == 'number' ? [params.types] : params.types;
            var periods = typeof params.periods == 'string' || typeof params.periods == 'number' ? [params.periods] : params.periods;
            var startDateStr = typeof params.startDate != 'undefined' && typeof params.startDate != 'string' ? nlapiDateToString(params.startDate) : params.startDate;
            var endDateStr = typeof params.endDate != 'undefined' && typeof params.endDate != 'string' ? nlapiDateToString(params.endDate) : params.endDate;
            var sectionals = typeof params.sectionals == 'string' || typeof params.sectionals == 'number' ? [params.sectionals] : params.sectionals;
            var processDefinitivePeriods = params.processDefinitivePeriods;
            var doNotUseCache = params.doNotUseCache;
            var optimizeMemoryUsage = params.optimizeMemoryUsage;
            var doNotDeleteFilesBeforeCreate = params.doNotDeleteFilesBeforeCreate;
            var pdfTemplate = params.pdfTemplate;
            var vatSettlementTemplate = params.vatSettlementTemplate;
            var folderId = params.folderId;
            var outputType = params.outputType;
            var doNotSyncPeriods = params.doNotSyncPeriods;
            var fieldConfig = params.fieldConfig;
            var generateVATSettlement = params.generateVATSettlement;
            var xlsTemplate;
            if (typeof pdfTemplate == 'undefined' && outputType != 'xls') {
                if(typeof GLOBAL_schedScriptHandler!="undefined"){GLOBAL_schedScriptHandler.checkIfICanContinueOrRescheduleScript();}
                pdfTemplate = TemplateProvider.getTemplateFromName('IL_VATRegister.html');
            }
            if (typeof vatSettlementTemplate == 'undefined' && generateVATSettlement == true) {
                if(typeof GLOBAL_schedScriptHandler!="undefined"){GLOBAL_schedScriptHandler.checkIfICanContinueOrRescheduleScript();}
                vatSettlementTemplate = TemplateProvider.getTemplateFromName('IL_VAT_Settlement.html');
            }
            if (typeof folderId == 'undefined') {
                folderId = IS_DEV_ENV ? 3692 : _getFolderId('IL_VATR_PDF');
            }

            if (typeof startDateStr != typeof endDateStr) {
                throw 'VATR0006 - You must specify startDate AND endDate'
            }

            if (typeof solarYear == 'undefined') {
                throw 'VATR0007 - You must specify solarYear'
            }

            if (typeof register == 'undefined') {
                throw 'VATR0017 - You must specify register'
            }
            if (outputType == 'xls') {
                xlsTemplate = TemplateProvider.getTemplateFromName('IL_VATRegister.xml');
            }

            solarYear = _getSolarYears(solarYear);
            if (solarYear.length == 1) {
                solarYear = solarYear[0];
            } else {
                throw 'VATR0010 - Invalid solar year id: ' + params.solarYear + ', found ' + solarYear.length + ' solar years';
            }

            nlapiLogExecution('AUDIT', '[BULLET_POINT][R'+register+'] vatreg periods ids', 'solarYear: ' + JSON.stringify(solarYear));

            periods = _getPeriods({
                periodsIds: periods,
                startDateStr: startDateStr,
                endDateStr: endDateStr,
                solarYears: solarYear.id
            });

            register = VATRegisters.list({
                registersIds: register,
                subsidiaries: solarYear.subsidiary
            })[0];

            types = VATTypes.list(types);

            sectionals = VATSectionals.list({
                sectionals: sectionals,
                solarYears: solarYear.id,
                registers: register.id
            });

            var includeZeroLines = solarYear.includeZeroLines;


            var isAnnualPDF = false;
            if (typeof params.periods == 'object') {
                isAnnualPDF = true;
            }


            var aggregate = {};
            nlapiLogExecution('DEBUG', module.id + ' - [generateAggregate][Y' + solarYear.id + ']', 'Going to sync solar year ' + solarYear.id);
            var yearAdditionalInfo = _getYearAdditionalInfo(solarYear.subsidiary, solarYear.solarYear);
            aggregate.additionalInfo = yearAdditionalInfo;
            aggregate.additionalInfo.periodsInRange = _.where(periods[solarYear.id], {isInRange: true});
            aggregate.additionalInfo.startDate = _.first(aggregate.additionalInfo.periodsInRange).startDateString;
            if (isAnnualPDF && solarYear.annualVatRegStartDate) {
                if (solarYear.annualVatRegStartDate.split('/').length == 3) {
                    aggregate.additionalInfo.startDate = solarYear.annualVatRegStartDate;
                }
            }
            aggregate.additionalInfo.endDate = _.last(aggregate.additionalInfo.periodsInRange).endDateString;


            nlapiLogExecution('DEBUG', 'dates', '_generateAggregate aggregate.additionalInfo: ' + JSON.stringify(aggregate.additionalInfo));

            var entriesCount,
                aggregateFileCount,
                definitivePeriods,
                nonDefinitivePeriods,
                pages,
                aggregateFileName;


            if (!optimizeMemoryUsage && _.isEmpty(entriesGrpByPeriod)) {
                entriesCount = 0;
                nlapiLogExecution('DEBUG', module.id + ' - [generateAggregate][cache][Y' + solarYear.id + ']', 'Going to get cached data');
                definitivePeriods = _.where(periods[solarYear.id], {isDefinitive: true});
                nonDefinitivePeriods = _.where(periods[solarYear.id], {isDefinitive: false});

                var definitivePeriodsEntriesGrpByPeriod = {};
                var nonDefinitivePeriodsEntriesGrpByPeriod = {};

                if (definitivePeriods.length > 0) {
                    definitivePeriodsEntriesGrpByPeriod = VATEntries.getEntries({
                        subsidiary: solarYear.subsidiary,
                        periodsIds: _.pluck(definitivePeriods, 'taxPeriodId'),
                        doNotUseCache: doNotUseCache,
                        schedScriptHandler: typeof GLOBAL_schedScriptHandler != 'undefined' ? GLOBAL_schedScriptHandler : '',
                        isDefinitive: true,
                        sectionals: sectionals,
                        register: register,
                        fieldConfig: fieldConfig,
                        includeZeroLines: includeZeroLines,
                        isLiveContext: false
                    });
                }

                if (nonDefinitivePeriods.length > 0) {
                    nonDefinitivePeriodsEntriesGrpByPeriod = VATEntries.getEntries({
                        subsidiary: solarYear.subsidiary,
                        periodsIds: _.pluck(nonDefinitivePeriods, 'taxPeriodId'),
                        doNotUseCache: doNotUseCache,
                        schedScriptHandler: typeof GLOBAL_schedScriptHandler != 'undefined' ? GLOBAL_schedScriptHandler : '',
                        isDefinitive: false,
                        sectionals: sectionals,
                        register: register,
                        fieldConfig: fieldConfig,
                        includeZeroLines: includeZeroLines,
                        isLiveContext: false
                    });
                }
                entriesGrpByPeriod = _.extend(definitivePeriodsEntriesGrpByPeriod, nonDefinitivePeriodsEntriesGrpByPeriod);

                nlapiLogExecution('DEBUG', module.id + ' - [generateAggregate][cache][Y' + solarYear.id + ']', 'Found ' + entriesCount + ' entries for periods: ' + _.keys(entriesGrpByPeriod).join(', '));
            }
            aggregateFileCount = 0;

			var periodSectionalLastPages = {};
            _.each(periods[solarYear.id], function (period, periodIndex) {
                nlapiLogExecution('DEBUG', module.id + ' - [generateAggregate][Y' + solarYear.id + '][P' + period.id + ']', 'Going to sync period ' + period.id);


				var sectionalsId = _.pluck(sectionals, 'id');
				_.each(sectionalsId, function (sectId) {
					if (typeof periodSectionalLastPages[period.id + '_' + sectId] == 'undefined') {
						if(periodIndex != 0) {
							if (typeof periodSectionalLastPages[periods[solarYear.id][periodIndex-1].id + '_' + sectId] != 'undefined') {
								periodSectionalLastPages[period.id+'_'+sectId] = periodSectionalLastPages[periods[solarYear.id][periodIndex-1].id + '_' + sectId];
							}else{
								periodSectionalLastPages[period.id + '_' + sectId] = 0;
							}
						}else{
							periodSectionalLastPages[period.id + '_' + sectId] = 0;
						}
					}
				});


                if (periodIndex != 0 && periods[solarYear.id][periodIndex - 1].error) {
                    throw 'VATR0011 - An error has occurred in previous periods'
                }

                if (optimizeMemoryUsage === true && _.isEmpty(entriesGrpByPeriod)) {
                    nlapiLogExecution('DEBUG', module.id + ' - [generateAggregate][cache][Y' + solarYear.id + '][P' + period.id + ']', 'Going to get cached data. (optimized memory usage)');

                    entriesGrpByPeriod = VATEntries.getEntries({
                        subsidiary: solarYear.subsidiary,
                        periodsIds: period.taxPeriodId,
                        doNotUseCache: doNotUseCache,
                        schedScriptHandler: typeof GLOBAL_schedScriptHandler != 'undefined' ? GLOBAL_schedScriptHandler : '',
                        isDefinitive: period.isDefinitive,
                        sectionals: sectionals,
                        register: register,
                        fieldConfig: fieldConfig,
                        includeZeroLines: includeZeroLines,
                        isLiveContext: false
                    });
                }

                nlapiLogExecution('AUDIT', module.id + ' - [TEMPLOG][generateAggregate][cache][Y' + solarYear.id + '][P' + period.id + ']', 'entriesGrpByPeriod: ' + JSON.stringify(entriesGrpByPeriod));

                var cacheConfigSrc = Search.getResults({
                    rectype: 'customrecord_clu_il_cacheconfig',
                    filters: [new nlobjSearchFilter('name', null, 'is', 'VAT_REG')],
                    cols: [{name: 'custrecord_clu_il_cache_periodslastcache'}]
                });

                nlapiLogExecution('DEBUG', 'dates lastUpdate Aggregate', '_generateAggregate cacheConfigSrc.length: ' + cacheConfigSrc.length);

                var cacheConfigObj = {};
                if (cacheConfigSrc.length == 1) {
                    if (cacheConfigSrc[0].custrecord_clu_il_cache_periodslastcache) {
                        cacheConfigObj = JSON.parse(cacheConfigSrc[0].custrecord_clu_il_cache_periodslastcache);
                        nlapiLogExecution('DEBUG', 'dates lastUpdate Aggregate', '_generateAggregate cacheConfigSrc[0]: ' + cacheConfigSrc[0].id);
                    }
                }
                var lastUpdate = '';
                var key = 'VAT_REG_' + yearAdditionalInfo.subsidiaryInfo.id + '_' + period.taxPeriodId;
                if (typeof cacheConfigObj[key] != 'undefined') {
                    var lastUpdateMillisecondsDate = parseInt(cacheConfigObj[key].lastCached);
                    lastUpdate = nlapiDateToString(new Date(lastUpdateMillisecondsDate), 'datetime');

                    nlapiLogExecution('DEBUG', 'dates lastUpdate Aggregate', '_generateAggregate lastUpdate: ' + lastUpdate + ' key+ ' + key);
                }
                yearAdditionalInfo.lastUpdate = lastUpdate;
                if (entriesGrpByPeriod[period.taxPeriodId] && entriesGrpByPeriod[period.taxPeriodId].length > 0) {
                    try {
                        _.each(types, function (vatType, vatTypeIndex) {
                            nlapiLogExecution('DEBUG', module.id + ' - [generateAggregate][Y' + solarYear.id + '][T' + vatType.id + ']', 'Going to sync vatType ' + vatType.id);
                            var filteredSectionals = _.filter(sectionals, function (sectional) {
                                return sectional.vatType == vatType.id;
                            });

                            filteredSectionals = _.sortBy(filteredSectionals, function (sectional) {
                                return parseInt(sectional.order)
                            });
                            _.each(filteredSectionals, function (sectional, sectionalIndex) {
                                var filteredEntries = _.filter(entriesGrpByPeriod[period.taxPeriodId], function (entry) {
                                    return (entry.type == vatType.id && entry.register == register.id && entry.sectional == sectional.id);
                                });
                                if (filteredEntries.length > 0) {
                                    var updatePDFAndRecord = !doNotSyncPeriods && (!period.isDefinitive || (period.isDefinitive && processDefinitivePeriods));

                                    var fileName = _getFileName({
                                        subsidiary: aggregate.additionalInfo.subsidiaryInfo.id,
                                        year: solarYear.id,
                                        register: register.id,
                                        periods: period.taxPeriodId,
                                        types: vatType.id,
                                        sectionals: sectional.id,
                                        outputType: outputType
                                    });

                                    var additionalInfo = JSON.parse(JSON.stringify(yearAdditionalInfo));
                                    additionalInfo.periodName = period.taxPeriodName;
                                    var vatTypesTranslations = {
                                        'Sales': 'Vendite',
                                        'Purchases': 'Acquisti',
                                        'Cash Sales': 'Corrispettivi'
                                    };
                                    additionalInfo.vatTypeName = vatTypesTranslations[vatType.name];
                                    additionalInfo.sectionalName = sectional.name;

                                    nlapiLogExecution('DEBUG', 'entries per il period '+period.taxPeriodName, JSON.stringify(filteredEntries));

                                    var isAnnualPDF = false;
                                    if (typeof params.periods == 'object') {
                                        isAnnualPDF = true;
                                    }

									var pageNumberToUse = 0;
									if (periodIndex == 0) {
										pageNumberToUse = parseInt(sectional.startPageNum||'0', 10);
									} else {
										if (typeof periodSectionalLastPages[periods[solarYear.id][periodIndex - 1].id + '_' + sectional.id] != 'undefined') {
											pageNumberToUse = periodSectionalLastPages[periods[solarYear.id][periodIndex - 1].id + '_' + sectional.id];
										}

                                        if(pageNumberToUse == 0 && isAnnualPDF) {
                                            pageNumberToUse = parseInt(sectional.startPageNum||'0', 10);
										}
                                    }

									if(!solarYear.periodNumberingRegister) {
										if (!isAnnualPDF) {
											pageNumberToUse = 0;
										}
									}


                                    pages = _generateVATRegister({
                                        entries: filteredEntries,
                                        period: period,
                                        additionalInfo: additionalInfo,
                                        template: pdfTemplate,
                                        fileName: fileName,
                                        folderId: folderId,
                                        doNotDeleteFilesBeforeCreate: doNotDeleteFilesBeforeCreate,
                                        updatePDFAndRecord: updatePDFAndRecord,
                                        solarYear: solarYear,
										sectional: sectional,
										pageNumberStart: pageNumberToUse
                                    });


									if (pages.length > 0) {
										nlapiLogExecution('DEBUG', 'debNumerazione', 'sectional: |' + sectional.id + '| - lastPage Number: |' + pages[pages.length - 1].pageNumber + '|');
										//period.sectionalLastPage[sectional.id][0].lastPage = pages[pages.length - 1].pageNumber;
										periodSectionalLastPages[period.id + '_' + sectional.id] = pages[pages.length - 1].pageNumber;
										//nlapiLogExecution('DEBUG', 'debNumerazione', 'sectional: |' + sectional.id + '| - period.sectionalLastPage[sectional.id]: |' + JSON.stringify(period.sectionalLastPage[sectional.id]) + '|');
									} else {
										nlapiLogExecution('DEBUG', 'debNumerazione', 'Pages length = 0');
										periodSectionalLastPages[period.id + '_' + sectional.id] = 0;
									}

                                    nlapiLogExecution('AUDIT','[generateAggregate]' + fileName,'period.isInRange: ' + period.isInRange);

                                    if (period.isInRange) {
                                        var fileShouldBeCreated = false;

                                        if (!aggregate.pages) {
                                            aggregate.pages = [];
                                        }
                                        aggregate.pages = aggregate.pages.concat(pages);
                                        if (outputType == 'xls') {
                                            if (!aggregate.lines) {
                                                aggregate.lines = [];
                                            }
                                            aggregate.lines = aggregate.lines.concat(_getLinesFromPages(pages));
                                            fileShouldBeCreated = aggregate.lines.length >= MAX_LINES_PER_XLS_FILE;
                                        } else {
                                            fileShouldBeCreated = aggregate.pages.length >= MAX_PAGES_PER_FILE;
                                        }

                                        nlapiLogExecution('AUDIT','[generateAggregate]','fileShouldBeCreated: ' + fileShouldBeCreated);

                                        if (fileShouldBeCreated) {

                                            aggregateFileName = _getFileName({
                                                subsidiary: aggregate.additionalInfo.subsidiaryInfo.id,
                                                year: solarYear.id,
                                                register: register.id,
                                                periods: _.pluck(aggregate.additionalInfo.periodsInRange, 'taxPeriodId'),
                                                types: _.pluck(types, 'id'),
                                                sectionals: _.pluck(sectionals, 'id'),
                                                outputType: outputType
                                            });

                                            nlapiLogExecution('AUDIT','[generateAggregate]','outputType: ' + outputType);

                                            if (outputType != 'xls') {
                                                var page = {};
                                                page.isSummary = true;
                                                if (aggregateFileCount == 0) {
                                                    page.vatSummary = _getVATSummary({
                                                        entries: _getLinesFromPages(aggregate.pages)
                                                    });
                                                } else {
                                                    page.vatSummary = _getVATSummary({
                                                        periods: _.pluck(periods[solarYear.id], 'taxPeriodId'),
                                                        subsidiary: aggregate.additionalInfo.subsidiaryInfo.id,
                                                        doNotUseCache: doNotUseCache,
                                                        types: _.pluck(types, 'id'),
                                                        sectionals: _.pluck(sectionals, 'id'),
                                                        fieldConfig: fieldConfig,
                                                        includeZeroLines: includeZeroLines
                                                    });
                                                }
                                                page.additionalInfo = additionalInfo;
                                                page.periodName = additionalInfo.periodName;
                                                var pageNumber = _.last(aggregate.pages).pageNumber;
                                                pageNumber++;
                                                page.pageNumber = pageNumber;
                                                page.isDefinitive = period.isDefinitive;
                                                aggregate.pages.push(page);
                                            }

                                            aggregateFileCount = _generateAndSaveFile({
                                                bindObj: aggregate,
                                                fileName: aggregateFileName,
                                                doNotDeleteFilesBeforeCreate: aggregateFileCount > 0 ? true : doNotDeleteFilesBeforeCreate,
                                                folderId: folderId,
                                                template: outputType == 'xls' ? xlsTemplate : pdfTemplate,
                                                fileCount: aggregateFileCount,
                                                outputType: outputType
                                            });
                                            if (outputType == 'xls') {
                                                aggregate.lines = [];
                                            } else {
                                                aggregate.pages = [];
                                            }
                                        }
                                    }
                                }
                            });
                        });

                        if(generateVATSettlement == true) {
                            _generateVATSettlement({
                                entries: entriesGrpByPeriod[period.taxPeriodId],
                                period: period,
                                solarYear: solarYear,
                                register: register,
                                template: vatSettlementTemplate,
                                folderId: folderId,
                                fileName: VATSettlement.getFileName({
                                    solarYear: solarYear.id,
                                    register: register.id,
                                    period: period.id
                                })
                            });
                        }

                    } catch (exc) {
                        period.error = exc.toString();
                        nlapiLogExecution('ERROR', module.id + ' - [generateAggregate]', 'Unexpected error in period ' + period.id + ': ' + period.error + ' on line: ' + (exc.lineNumber || 'unknown') + ' - register: ' + register.id);
                        _updateNSRecords(period);
                        //throw 'bon'
                    }
                }
            });

            nlapiLogExecution('AUDIT','[generateAndSaveFile][R'+params.register+'][Y'+params.solarYear+']','aggregate.pages: ' + aggregate.pages + ' aggregate.lines: ' + aggregate.lines);

            if (aggregate && ((aggregate.pages && aggregate.pages.length > 0) || (aggregate.lines && aggregate.lines.length > 0))) {

                aggregateFileName = _getFileName({
                    subsidiary: aggregate.additionalInfo.subsidiaryInfo.id,
                    year: solarYear.id,
                    register: register.id,
                    periods: _.pluck(aggregate.additionalInfo.periodsInRange, 'taxPeriodId'),
                    types: _.pluck(types, 'id'),
                    sectionals: _.pluck(sectionals, 'id'),
                    outputType: outputType
                });

                nlapiLogExecution('AUDIT','[generateAndSaveFile]','outputType: ' + outputType);

                if (outputType != 'xls') {
                    var page = {};
                    page.isSummary = true;
                    if (aggregateFileCount == 0) {
                        page.vatSummary = _getVATSummary({
                            entries: _getLinesFromPages(aggregate.pages)
                        });
                    } else {
                        page.vatSummary = _getVATSummary({
                            periods: _.pluck(periods[solarYear.id], 'taxPeriodId'),
                            subsidiary: aggregate.additionalInfo.subsidiaryInfo.id,
                            doNotUseCache: doNotUseCache,
                            types: _.pluck(types, 'id'),
                            sectionals: _.pluck(sectionals, 'id'),
                            fieldConfig: fieldConfig,
                            includeZeroLines: includeZeroLines
                        });
                    }
                    page.periodName = solarYear.fiscalYear;
                    var pageNumber = _.last(aggregate.pages).pageNumber;
                    pageNumber++;
                    page.pageNumber = pageNumber;
                    var isDefinitive = true;
                    _.each(periods[solarYear.id], function (period) {
                        if(!period.isDefinitive){
                            isDefinitive = false;
                        }
                    });
                    page.isDefinitive = isDefinitive;
                    aggregate.pages.push(page);
                }

                nlapiLogExecution('AUDIT','[generateAndSaveFile]','going to');

                aggregateFileCount = _generateAndSaveFile({
                    bindObj: aggregate,
                    fileName: aggregateFileName,
                    doNotDeleteFilesBeforeCreate: aggregateFileCount > 0 ? true : doNotDeleteFilesBeforeCreate,
                    folderId: folderId,
                    template: outputType == 'xls' ? xlsTemplate : pdfTemplate,
                    fileCount: aggregateFileCount,
                    outputType: outputType
                });
            }

        }

        return {
            syncVATRegister: _syncVATRegister,
            generateAggregate: _generateAggregate,
            getVATSummary: _getVATSummary,
            getFileName: _getFileName
        }
    });



var isEvisoProd = nlapiGetContext().getCompany() == '3660741';

var isDebugging = false;
if(isEvisoProd){
	isDebugging = true;
}

if (!isDebugging){
    var myGovernanceThreshold = 200, // RESCHEDULE WHEN REMAINING UNITS ARE LOWER THAN THIS PARAM
        myDurationThreshold = 50; // RESCHEDULE WHEN RUNNING FOR MORE MINUTES THAN THIS PARAM

    var GLOBAL_schedScriptHandler = new SchedScriptHandler();
    GLOBAL_schedScriptHandler.init(myGovernanceThreshold, myDurationThreshold);
}

var VATRegisterIsTesting = false;

define('IL_VATRegisterSync', ['IL_VATRegister', 'module'],
    function (VATRegister, module) {

		var CTX = nlapiGetContext();
		var EnvId = CTX.getCompany();
		var isEvisoProd = (EnvId == '3660741');
		var isV75Prod = (EnvId == '4138857');

        function _run() {
            var runConfigObject = {
                fieldConfig: {
                    taxCodeDescription: {
                        maxChars: 16
                    },
                    tranid: {
                        maxChars: 20
                    },
                    causale: {
                        maxChars: 43
                    },
                    mainname_text: {
                        maxChars: 43
                    },
                    referenceNumber: {
                        maxChars: 20
                    }
                }
            };

            var overrideRunConfigObject = nlapiGetContext().getSetting('SCRIPT', 'custscript_il_run_config_object');

            nlapiLogExecution('AUDIT', 'Script Parameters', 'overrideRunConfigObject: ' + JSON.stringify(overrideRunConfigObject));
            try {
                overrideRunConfigObject = JSON.parse(overrideRunConfigObject);
            } catch (exc) {
                overrideRunConfigObject = {};
            }

            if(overrideRunConfigObject != null){
                if (typeof overrideRunConfigObject.solarYears != 'undefined') {
                    runConfigObject.solarYears = overrideRunConfigObject.solarYears;
                }
                if (typeof overrideRunConfigObject.registers != 'undefined') {
                    runConfigObject.registers = overrideRunConfigObject.registers;
                }
                if (typeof overrideRunConfigObject.sectionals != 'undefined') {
                    runConfigObject.sectionals = overrideRunConfigObject.sectionals;
                }
                if (typeof overrideRunConfigObject.periods != 'undefined') {
                    runConfigObject.periods = overrideRunConfigObject.periods;
                }
                if (typeof overrideRunConfigObject.doNotUseCache != 'undefined') {
                    runConfigObject.doNotUseCache = overrideRunConfigObject.doNotUseCache;
                }
			}


			nlapiLogExecution('AUDIT', 'Script Parameters', 'runConfigObject: ' + JSON.stringify(runConfigObject));
            var EnvironmentId = nlapiGetContext().getCompany();

            if(EnvironmentId == 'TSTDRV1191966' && VATRegisterIsTesting){
                runConfigObject.solarYears = [55];
            }

            if(EnvironmentId == 'TSTDRV1889214' && VATRegisterIsTesting){
                // runConfigObject.solarYears = [2];
                // runConfigObject.registers = [112];
                // runConfigObject.sectionals = [354];
            }

            nlapiLogExecution('DEBUG', 'IL_VATRegisterSync core progress', 'Going to syncVATRegister PDF');
            VATRegister.syncVATRegister(runConfigObject);

            runConfigObject.outputType = 'xls';

            nlapiLogExecution('DEBUG', 'IL_VATRegisterSync core progress', 'Going to syncVATRegister XLS');
            VATRegister.syncVATRegister(runConfigObject);


        }

        return {
            run: _run
        }
    });

run = function () {
    return require('IL_VATRegisterSync').run();
};