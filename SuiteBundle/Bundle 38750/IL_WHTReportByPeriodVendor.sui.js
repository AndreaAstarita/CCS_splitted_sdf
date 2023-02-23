// -------------------------------------------------------------------------------
// source files tracked by: COMMIT="aa352887b9567e5b90d92206ba09b185c8e9b4de", TAG="aa352887b9567e5b90d92206ba09b185c8e9b4de"
//    C:\Projects\ExtLibraries\almond\0.3.1\almond.min.js
//    C:\Projects\ExtLibraries\underscore\1.8.3\underscore.min.js
//    C:\Projects\CLU_Libs\Logger\v1\SL_Log.js
//    C:\Projects\CLU_Libs\Format\v1\Format.js
//    C:\Projects\CLU_Libs\String\v1\SL_String.js
//    C:\Projects\CLU_Libs\Searches\v1\CLU_Searches.js
//    C:\Projects\CLU_Libs\FormSuitelet\v1\SuiteletFormFilters.js
//    units\WhtReports\Templates\WHTReport.js
//    units\WhtReports\modules\WHTReportFormConfig.js
//    units\WhtReports\Suitelets\IL_WHTReportByPeriodVendor.sui.js
// -------------------------------------------------------------------------------
var requirejs,require,define;!function(e){function n(e,n){return y.call(e,n)}function r(e,n){var r,i,t,o,u,f,l,c,s,p,a,d=n&&n.split("/"),g=h.map,m=g&&g["*"]||{};if(e&&"."===e.charAt(0))if(n){for(e=e.split("/"),u=e.length-1,h.nodeIdCompat&&v.test(e[u])&&(e[u]=e[u].replace(v,"")),e=d.slice(0,d.length-1).concat(e),s=0;s<e.length;s+=1)if(a=e[s],"."===a)e.splice(s,1),s-=1;else if(".."===a){if(1===s&&(".."===e[2]||".."===e[0]))break;s>0&&(e.splice(s-1,2),s-=2)}e=e.join("/")}else 0===e.indexOf("./")&&(e=e.substring(2));if((d||m)&&g){for(r=e.split("/"),s=r.length;s>0;s-=1){if(i=r.slice(0,s).join("/"),d)for(p=d.length;p>0;p-=1)if(t=g[d.slice(0,p).join("/")],t&&(t=t[i])){o=t,f=s;break}if(o)break;!l&&m&&m[i]&&(l=m[i],c=s)}!o&&l&&(o=l,f=c),o&&(r.splice(0,f,o),e=r.join("/"))}return e}function i(n,r){return function(){var i=j.call(arguments,0);return"string"!=typeof i[0]&&1===i.length&&i.push(null),s.apply(e,i.concat([n,r]))}}function t(e){return function(n){return r(n,e)}}function o(e){return function(n){d[e]=n}}function u(r){if(n(g,r)){var i=g[r];delete g[r],m[r]=!0,c.apply(e,i)}if(!n(d,r)&&!n(m,r))throw new Error("No "+r);return d[r]}function f(e){var n,r=e?e.indexOf("!"):-1;return r>-1&&(n=e.substring(0,r),e=e.substring(r+1,e.length)),[n,e]}function l(e){return function(){return h&&h.config&&h.config[e]||{}}}var c,s,p,a,d={},g={},h={},m={},y=Object.prototype.hasOwnProperty,j=[].slice,v=/\.js$/;p=function(e,n){var i,o=f(e),l=o[0];return e=o[1],l&&(l=r(l,n),i=u(l)),l?e=i&&i.normalize?i.normalize(e,t(n)):r(e,n):(e=r(e,n),o=f(e),l=o[0],e=o[1],l&&(i=u(l))),{f:l?l+"!"+e:e,n:e,pr:l,p:i}},a={require:function(e){return i(e)},exports:function(e){var n=d[e];return"undefined"!=typeof n?n:d[e]={}},module:function(e){return{id:e,uri:"",exports:d[e],config:l(e)}}},c=function(r,t,f,l){var c,s,h,y,j,v,x=[],b=typeof f;if(l=l||r,"undefined"===b||"function"===b){for(t=!t.length&&f.length?["require","exports","module"]:t,j=0;j<t.length;j+=1)if(y=p(t[j],l),s=y.f,"require"===s)x[j]=a.require(r);else if("exports"===s)x[j]=a.exports(r),v=!0;else if("module"===s)c=x[j]=a.module(r);else if(n(d,s)||n(g,s)||n(m,s))x[j]=u(s);else{if(!y.p)throw new Error(r+" missing "+s);y.p.load(y.n,i(l,!0),o(s),{}),x[j]=d[s]}h=f?f.apply(d[r],x):void 0,r&&(c&&c.exports!==e&&c.exports!==d[r]?d[r]=c.exports:h===e&&v||(d[r]=h))}else r&&(d[r]=f)},requirejs=require=s=function(n,r,i,t,o){if("string"==typeof n)return a[n]?a[n](r):u(p(n,r).f);if(!n.splice){if(h=n,h.deps&&s(h.deps,h.callback),!r)return;r.splice?(n=r,r=i,i=null):n=e}return r=r||function(){},"function"==typeof i&&(i=t,t=o),t?c(e,n,r,i):setTimeout(function(){c(e,n,r,i)},4),s},s.config=function(e){return s(e)},requirejs._defined=d,define=function(e,r,i){if("string"!=typeof e)throw new Error("See almond README: incorrect module build, no module name");r.splice||(i=r,r=[]),n(d,e)||n(g,e)||(g[e]=[e,r,i])},define.amd={jQuery:!0}}();
//     Underscore.js 1.8.3
//     http://underscorejs.org
//     (c) 2009-2015 Jeremy Ashkenas, DocumentCloud and Investigative Reporters & Editors
//     Underscore may be freely distributed under the MIT license.
;(function(){function n(n){function t(t,r,e,u,i,o){for(;i>=0&&o>i;i+=n){var a=u?u[i]:i;e=r(e,t[a],a,t)}return e}return function(r,e,u,i){e=b(e,i,4);var o=!k(r)&&m.keys(r),a=(o||r).length,c=n>0?0:a-1;return arguments.length<3&&(u=r[o?o[c]:c],c+=n),t(r,e,u,o,c,a)}}function t(n){return function(t,r,e){r=x(r,e);for(var u=O(t),i=n>0?0:u-1;i>=0&&u>i;i+=n)if(r(t[i],i,t))return i;return-1}}function r(n,t,r){return function(e,u,i){var o=0,a=O(e);if("number"==typeof i)n>0?o=i>=0?i:Math.max(i+a,o):a=i>=0?Math.min(i+1,a):i+a+1;else if(r&&i&&a)return i=r(e,u),e[i]===u?i:-1;if(u!==u)return i=t(l.call(e,o,a),m.isNaN),i>=0?i+o:-1;for(i=n>0?o:a-1;i>=0&&a>i;i+=n)if(e[i]===u)return i;return-1}}function e(n,t){var r=I.length,e=n.constructor,u=m.isFunction(e)&&e.prototype||a,i="constructor";for(m.has(n,i)&&!m.contains(t,i)&&t.push(i);r--;)i=I[r],i in n&&n[i]!==u[i]&&!m.contains(t,i)&&t.push(i)}var u=this,i=u._,o=Array.prototype,a=Object.prototype,c=Function.prototype,f=o.push,l=o.slice,s=a.toString,p=a.hasOwnProperty,h=Array.isArray,v=Object.keys,g=c.bind,y=Object.create,d=function(){},m=function(n){return n instanceof m?n:this instanceof m?void(this._wrapped=n):new m(n)};"undefined"!=typeof exports?("undefined"!=typeof module&&module.exports&&(exports=module.exports=m),exports._=m):u._=m,m.VERSION="1.8.3";var b=function(n,t,r){if(t===void 0)return n;switch(null==r?3:r){case 1:return function(r){return n.call(t,r)};case 2:return function(r,e){return n.call(t,r,e)};case 3:return function(r,e,u){return n.call(t,r,e,u)};case 4:return function(r,e,u,i){return n.call(t,r,e,u,i)}}return function(){return n.apply(t,arguments)}},x=function(n,t,r){return null==n?m.identity:m.isFunction(n)?b(n,t,r):m.isObject(n)?m.matcher(n):m.property(n)};m.iteratee=function(n,t){return x(n,t,1/0)};var _=function(n,t){return function(r){var e=arguments.length;if(2>e||null==r)return r;for(var u=1;e>u;u++)for(var i=arguments[u],o=n(i),a=o.length,c=0;a>c;c++){var f=o[c];t&&r[f]!==void 0||(r[f]=i[f])}return r}},j=function(n){if(!m.isObject(n))return{};if(y)return y(n);d.prototype=n;var t=new d;return d.prototype=null,t},w=function(n){return function(t){return null==t?void 0:t[n]}},A=Math.pow(2,53)-1,O=w("length"),k=function(n){var t=O(n);return"number"==typeof t&&t>=0&&A>=t};m.each=m.forEach=function(n,t,r){t=b(t,r);var e,u;if(k(n))for(e=0,u=n.length;u>e;e++)t(n[e],e,n);else{var i=m.keys(n);for(e=0,u=i.length;u>e;e++)t(n[i[e]],i[e],n)}return n},m.map=m.collect=function(n,t,r){t=x(t,r);for(var e=!k(n)&&m.keys(n),u=(e||n).length,i=Array(u),o=0;u>o;o++){var a=e?e[o]:o;i[o]=t(n[a],a,n)}return i},m.reduce=m.foldl=m.inject=n(1),m.reduceRight=m.foldr=n(-1),m.find=m.detect=function(n,t,r){var e;return e=k(n)?m.findIndex(n,t,r):m.findKey(n,t,r),e!==void 0&&e!==-1?n[e]:void 0},m.filter=m.select=function(n,t,r){var e=[];return t=x(t,r),m.each(n,function(n,r,u){t(n,r,u)&&e.push(n)}),e},m.reject=function(n,t,r){return m.filter(n,m.negate(x(t)),r)},m.every=m.all=function(n,t,r){t=x(t,r);for(var e=!k(n)&&m.keys(n),u=(e||n).length,i=0;u>i;i++){var o=e?e[i]:i;if(!t(n[o],o,n))return!1}return!0},m.some=m.any=function(n,t,r){t=x(t,r);for(var e=!k(n)&&m.keys(n),u=(e||n).length,i=0;u>i;i++){var o=e?e[i]:i;if(t(n[o],o,n))return!0}return!1},m.contains=m.includes=m.include=function(n,t,r,e){return k(n)||(n=m.values(n)),("number"!=typeof r||e)&&(r=0),m.indexOf(n,t,r)>=0},m.invoke=function(n,t){var r=l.call(arguments,2),e=m.isFunction(t);return m.map(n,function(n){var u=e?t:n[t];return null==u?u:u.apply(n,r)})},m.pluck=function(n,t){return m.map(n,m.property(t))},m.where=function(n,t){return m.filter(n,m.matcher(t))},m.findWhere=function(n,t){return m.find(n,m.matcher(t))},m.max=function(n,t,r){var e,u,i=-1/0,o=-1/0;if(null==t&&null!=n){n=k(n)?n:m.values(n);for(var a=0,c=n.length;c>a;a++)e=n[a],e>i&&(i=e)}else t=x(t,r),m.each(n,function(n,r,e){u=t(n,r,e),(u>o||u===-1/0&&i===-1/0)&&(i=n,o=u)});return i},m.min=function(n,t,r){var e,u,i=1/0,o=1/0;if(null==t&&null!=n){n=k(n)?n:m.values(n);for(var a=0,c=n.length;c>a;a++)e=n[a],i>e&&(i=e)}else t=x(t,r),m.each(n,function(n,r,e){u=t(n,r,e),(o>u||1/0===u&&1/0===i)&&(i=n,o=u)});return i},m.shuffle=function(n){for(var t,r=k(n)?n:m.values(n),e=r.length,u=Array(e),i=0;e>i;i++)t=m.random(0,i),t!==i&&(u[i]=u[t]),u[t]=r[i];return u},m.sample=function(n,t,r){return null==t||r?(k(n)||(n=m.values(n)),n[m.random(n.length-1)]):m.shuffle(n).slice(0,Math.max(0,t))},m.sortBy=function(n,t,r){return t=x(t,r),m.pluck(m.map(n,function(n,r,e){return{value:n,index:r,criteria:t(n,r,e)}}).sort(function(n,t){var r=n.criteria,e=t.criteria;if(r!==e){if(r>e||r===void 0)return 1;if(e>r||e===void 0)return-1}return n.index-t.index}),"value")};var F=function(n){return function(t,r,e){var u={};return r=x(r,e),m.each(t,function(e,i){var o=r(e,i,t);n(u,e,o)}),u}};m.groupBy=F(function(n,t,r){m.has(n,r)?n[r].push(t):n[r]=[t]}),m.indexBy=F(function(n,t,r){n[r]=t}),m.countBy=F(function(n,t,r){m.has(n,r)?n[r]++:n[r]=1}),m.toArray=function(n){return n?m.isArray(n)?l.call(n):k(n)?m.map(n,m.identity):m.values(n):[]},m.size=function(n){return null==n?0:k(n)?n.length:m.keys(n).length},m.partition=function(n,t,r){t=x(t,r);var e=[],u=[];return m.each(n,function(n,r,i){(t(n,r,i)?e:u).push(n)}),[e,u]},m.first=m.head=m.take=function(n,t,r){return null==n?void 0:null==t||r?n[0]:m.initial(n,n.length-t)},m.initial=function(n,t,r){return l.call(n,0,Math.max(0,n.length-(null==t||r?1:t)))},m.last=function(n,t,r){return null==n?void 0:null==t||r?n[n.length-1]:m.rest(n,Math.max(0,n.length-t))},m.rest=m.tail=m.drop=function(n,t,r){return l.call(n,null==t||r?1:t)},m.compact=function(n){return m.filter(n,m.identity)};var S=function(n,t,r,e){for(var u=[],i=0,o=e||0,a=O(n);a>o;o++){var c=n[o];if(k(c)&&(m.isArray(c)||m.isArguments(c))){t||(c=S(c,t,r));var f=0,l=c.length;for(u.length+=l;l>f;)u[i++]=c[f++]}else r||(u[i++]=c)}return u};m.flatten=function(n,t){return S(n,t,!1)},m.without=function(n){return m.difference(n,l.call(arguments,1))},m.uniq=m.unique=function(n,t,r,e){m.isBoolean(t)||(e=r,r=t,t=!1),null!=r&&(r=x(r,e));for(var u=[],i=[],o=0,a=O(n);a>o;o++){var c=n[o],f=r?r(c,o,n):c;t?(o&&i===f||u.push(c),i=f):r?m.contains(i,f)||(i.push(f),u.push(c)):m.contains(u,c)||u.push(c)}return u},m.union=function(){return m.uniq(S(arguments,!0,!0))},m.intersection=function(n){for(var t=[],r=arguments.length,e=0,u=O(n);u>e;e++){var i=n[e];if(!m.contains(t,i)){for(var o=1;r>o&&m.contains(arguments[o],i);o++);o===r&&t.push(i)}}return t},m.difference=function(n){var t=S(arguments,!0,!0,1);return m.filter(n,function(n){return!m.contains(t,n)})},m.zip=function(){return m.unzip(arguments)},m.unzip=function(n){for(var t=n&&m.max(n,O).length||0,r=Array(t),e=0;t>e;e++)r[e]=m.pluck(n,e);return r},m.object=function(n,t){for(var r={},e=0,u=O(n);u>e;e++)t?r[n[e]]=t[e]:r[n[e][0]]=n[e][1];return r},m.findIndex=t(1),m.findLastIndex=t(-1),m.sortedIndex=function(n,t,r,e){r=x(r,e,1);for(var u=r(t),i=0,o=O(n);o>i;){var a=Math.floor((i+o)/2);r(n[a])<u?i=a+1:o=a}return i},m.indexOf=r(1,m.findIndex,m.sortedIndex),m.lastIndexOf=r(-1,m.findLastIndex),m.range=function(n,t,r){null==t&&(t=n||0,n=0),r=r||1;for(var e=Math.max(Math.ceil((t-n)/r),0),u=Array(e),i=0;e>i;i++,n+=r)u[i]=n;return u};var E=function(n,t,r,e,u){if(!(e instanceof t))return n.apply(r,u);var i=j(n.prototype),o=n.apply(i,u);return m.isObject(o)?o:i};m.bind=function(n,t){if(g&&n.bind===g)return g.apply(n,l.call(arguments,1));if(!m.isFunction(n))throw new TypeError("Bind must be called on a function");var r=l.call(arguments,2),e=function(){return E(n,e,t,this,r.concat(l.call(arguments)))};return e},m.partial=function(n){var t=l.call(arguments,1),r=function(){for(var e=0,u=t.length,i=Array(u),o=0;u>o;o++)i[o]=t[o]===m?arguments[e++]:t[o];for(;e<arguments.length;)i.push(arguments[e++]);return E(n,r,this,this,i)};return r},m.bindAll=function(n){var t,r,e=arguments.length;if(1>=e)throw new Error("bindAll must be passed function names");for(t=1;e>t;t++)r=arguments[t],n[r]=m.bind(n[r],n);return n},m.memoize=function(n,t){var r=function(e){var u=r.cache,i=""+(t?t.apply(this,arguments):e);return m.has(u,i)||(u[i]=n.apply(this,arguments)),u[i]};return r.cache={},r},m.delay=function(n,t){var r=l.call(arguments,2);return setTimeout(function(){return n.apply(null,r)},t)},m.defer=m.partial(m.delay,m,1),m.throttle=function(n,t,r){var e,u,i,o=null,a=0;r||(r={});var c=function(){a=r.leading===!1?0:m.now(),o=null,i=n.apply(e,u),o||(e=u=null)};return function(){var f=m.now();a||r.leading!==!1||(a=f);var l=t-(f-a);return e=this,u=arguments,0>=l||l>t?(o&&(clearTimeout(o),o=null),a=f,i=n.apply(e,u),o||(e=u=null)):o||r.trailing===!1||(o=setTimeout(c,l)),i}},m.debounce=function(n,t,r){var e,u,i,o,a,c=function(){var f=m.now()-o;t>f&&f>=0?e=setTimeout(c,t-f):(e=null,r||(a=n.apply(i,u),e||(i=u=null)))};return function(){i=this,u=arguments,o=m.now();var f=r&&!e;return e||(e=setTimeout(c,t)),f&&(a=n.apply(i,u),i=u=null),a}},m.wrap=function(n,t){return m.partial(t,n)},m.negate=function(n){return function(){return!n.apply(this,arguments)}},m.compose=function(){var n=arguments,t=n.length-1;return function(){for(var r=t,e=n[t].apply(this,arguments);r--;)e=n[r].call(this,e);return e}},m.after=function(n,t){return function(){return--n<1?t.apply(this,arguments):void 0}},m.before=function(n,t){var r;return function(){return--n>0&&(r=t.apply(this,arguments)),1>=n&&(t=null),r}},m.once=m.partial(m.before,2);var M=!{toString:null}.propertyIsEnumerable("toString"),I=["valueOf","isPrototypeOf","toString","propertyIsEnumerable","hasOwnProperty","toLocaleString"];m.keys=function(n){if(!m.isObject(n))return[];if(v)return v(n);var t=[];for(var r in n)m.has(n,r)&&t.push(r);return M&&e(n,t),t},m.allKeys=function(n){if(!m.isObject(n))return[];var t=[];for(var r in n)t.push(r);return M&&e(n,t),t},m.values=function(n){for(var t=m.keys(n),r=t.length,e=Array(r),u=0;r>u;u++)e[u]=n[t[u]];return e},m.mapObject=function(n,t,r){t=x(t,r);for(var e,u=m.keys(n),i=u.length,o={},a=0;i>a;a++)e=u[a],o[e]=t(n[e],e,n);return o},m.pairs=function(n){for(var t=m.keys(n),r=t.length,e=Array(r),u=0;r>u;u++)e[u]=[t[u],n[t[u]]];return e},m.invert=function(n){for(var t={},r=m.keys(n),e=0,u=r.length;u>e;e++)t[n[r[e]]]=r[e];return t},m.functions=m.methods=function(n){var t=[];for(var r in n)m.isFunction(n[r])&&t.push(r);return t.sort()},m.extend=_(m.allKeys),m.extendOwn=m.assign=_(m.keys),m.findKey=function(n,t,r){t=x(t,r);for(var e,u=m.keys(n),i=0,o=u.length;o>i;i++)if(e=u[i],t(n[e],e,n))return e},m.pick=function(n,t,r){var e,u,i={},o=n;if(null==o)return i;m.isFunction(t)?(u=m.allKeys(o),e=b(t,r)):(u=S(arguments,!1,!1,1),e=function(n,t,r){return t in r},o=Object(o));for(var a=0,c=u.length;c>a;a++){var f=u[a],l=o[f];e(l,f,o)&&(i[f]=l)}return i},m.omit=function(n,t,r){if(m.isFunction(t))t=m.negate(t);else{var e=m.map(S(arguments,!1,!1,1),String);t=function(n,t){return!m.contains(e,t)}}return m.pick(n,t,r)},m.defaults=_(m.allKeys,!0),m.create=function(n,t){var r=j(n);return t&&m.extendOwn(r,t),r},m.clone=function(n){return m.isObject(n)?m.isArray(n)?n.slice():m.extend({},n):n},m.tap=function(n,t){return t(n),n},m.isMatch=function(n,t){var r=m.keys(t),e=r.length;if(null==n)return!e;for(var u=Object(n),i=0;e>i;i++){var o=r[i];if(t[o]!==u[o]||!(o in u))return!1}return!0};var N=function(n,t,r,e){if(n===t)return 0!==n||1/n===1/t;if(null==n||null==t)return n===t;n instanceof m&&(n=n._wrapped),t instanceof m&&(t=t._wrapped);var u=s.call(n);if(u!==s.call(t))return!1;switch(u){case"[object RegExp]":case"[object String]":return""+n==""+t;case"[object Number]":return+n!==+n?+t!==+t:0===+n?1/+n===1/t:+n===+t;case"[object Date]":case"[object Boolean]":return+n===+t}var i="[object Array]"===u;if(!i){if("object"!=typeof n||"object"!=typeof t)return!1;var o=n.constructor,a=t.constructor;if(o!==a&&!(m.isFunction(o)&&o instanceof o&&m.isFunction(a)&&a instanceof a)&&"constructor"in n&&"constructor"in t)return!1}r=r||[],e=e||[];for(var c=r.length;c--;)if(r[c]===n)return e[c]===t;if(r.push(n),e.push(t),i){if(c=n.length,c!==t.length)return!1;for(;c--;)if(!N(n[c],t[c],r,e))return!1}else{var f,l=m.keys(n);if(c=l.length,m.keys(t).length!==c)return!1;for(;c--;)if(f=l[c],!m.has(t,f)||!N(n[f],t[f],r,e))return!1}return r.pop(),e.pop(),!0};m.isEqual=function(n,t){return N(n,t)},m.isEmpty=function(n){return null==n?!0:k(n)&&(m.isArray(n)||m.isString(n)||m.isArguments(n))?0===n.length:0===m.keys(n).length},m.isElement=function(n){return!(!n||1!==n.nodeType)},m.isArray=h||function(n){return"[object Array]"===s.call(n)},m.isObject=function(n){var t=typeof n;return"function"===t||"object"===t&&!!n},m.each(["Arguments","Function","String","Number","Date","RegExp","Error"],function(n){m["is"+n]=function(t){return s.call(t)==="[object "+n+"]"}}),m.isArguments(arguments)||(m.isArguments=function(n){return m.has(n,"callee")}),"function"!=typeof/./&&"object"!=typeof Int8Array&&(m.isFunction=function(n){return"function"==typeof n||!1}),m.isFinite=function(n){return isFinite(n)&&!isNaN(parseFloat(n))},m.isNaN=function(n){return m.isNumber(n)&&n!==+n},m.isBoolean=function(n){return n===!0||n===!1||"[object Boolean]"===s.call(n)},m.isNull=function(n){return null===n},m.isUndefined=function(n){return n===void 0},m.has=function(n,t){return null!=n&&p.call(n,t)},m.noConflict=function(){return u._=i,this},m.identity=function(n){return n},m.constant=function(n){return function(){return n}},m.noop=function(){},m.property=w,m.propertyOf=function(n){return null==n?function(){}:function(t){return n[t]}},m.matcher=m.matches=function(n){return n=m.extendOwn({},n),function(t){return m.isMatch(t,n)}},m.times=function(n,t,r){var e=Array(Math.max(0,n));t=b(t,r,1);for(var u=0;n>u;u++)e[u]=t(u);return e},m.random=function(n,t){return null==t&&(t=n,n=0),n+Math.floor(Math.random()*(t-n+1))},m.now=Date.now||function(){return(new Date).getTime()};var B={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#x27;","`":"&#x60;"},T=m.invert(B),R=function(n){var t=function(t){return n[t]},r="(?:"+m.keys(n).join("|")+")",e=RegExp(r),u=RegExp(r,"g");return function(n){return n=null==n?"":""+n,e.test(n)?n.replace(u,t):n}};m.escape=R(B),m.unescape=R(T),m.result=function(n,t,r){var e=null==n?void 0:n[t];return e===void 0&&(e=r),m.isFunction(e)?e.call(n):e};var q=0;m.uniqueId=function(n){var t=++q+"";return n?n+t:t},m.templateSettings={evaluate:/<%([\s\S]+?)%>/g,interpolate:/<%=([\s\S]+?)%>/g,escape:/<%-([\s\S]+?)%>/g};var K=/(.)^/,z={"'":"'","\\":"\\","\r":"r","\n":"n","\u2028":"u2028","\u2029":"u2029"},D=/\\|'|\r|\n|\u2028|\u2029/g,L=function(n){return"\\"+z[n]};m.template=function(n,t,r){!t&&r&&(t=r),t=m.defaults({},t,m.templateSettings);var e=RegExp([(t.escape||K).source,(t.interpolate||K).source,(t.evaluate||K).source].join("|")+"|$","g"),u=0,i="__p+='";n.replace(e,function(t,r,e,o,a){return i+=n.slice(u,a).replace(D,L),u=a+t.length,r?i+="'+\n((__t=("+r+"))==null?'':_.escape(__t))+\n'":e?i+="'+\n((__t=("+e+"))==null?'':__t)+\n'":o&&(i+="';\n"+o+"\n__p+='"),t}),i+="';\n",t.variable||(i="with(obj||{}){\n"+i+"}\n"),i="var __t,__p='',__j=Array.prototype.join,"+"print=function(){__p+=__j.call(arguments,'');};\n"+i+"return __p;\n";try{var o=new Function(t.variable||"obj","_",i)}catch(a){throw a.source=i,a}var c=function(n){return o.call(this,n,m)},f=t.variable||"obj";return c.source="function("+f+"){\n"+i+"}",c},m.chain=function(n){var t=m(n);return t._chain=!0,t};var P=function(n,t){return n._chain?m(t).chain():t};m.mixin=function(n){m.each(m.functions(n),function(t){var r=m[t]=n[t];m.prototype[t]=function(){var n=[this._wrapped];return f.apply(n,arguments),P(this,r.apply(m,n))}})},m.mixin(m),m.each(["pop","push","reverse","shift","sort","splice","unshift"],function(n){var t=o[n];m.prototype[n]=function(){var r=this._wrapped;return t.apply(r,arguments),"shift"!==n&&"splice"!==n||0!==r.length||delete r[0],P(this,r)}}),m.each(["concat","join","slice"],function(n){var t=o[n];m.prototype[n]=function(){return P(this,t.apply(this._wrapped,arguments))}}),m.prototype.value=function(){return this._wrapped},m.prototype.valueOf=m.prototype.toJSON=m.prototype.value,m.prototype.toString=function(){return""+this._wrapped},"function"==typeof define&&define.amd&&define("underscore",[],function(){return m})}).call(this);
//# sourceMappingURL=underscore-min.map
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
define('CLU_Searches_v1', ['module'],
    function (module) {
        var _getAllResultsFromASearch = function (oSearch, schedScriptHandler) {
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

            nlapiLogExecution('DEBUG', '_getResults', 'searchid: ' + searchid);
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

        return {
            getResults: _getResults,
            getAllResultsFromASearch: _getAllResultsFromASearch
        }
    });
define('SuiteletFormFilters_v1', ['CLU_Searches_v1'],
    function(Searches) {

        return {
            manageFormFilters: function(CustomForm, FormConfig, FormFields, FieldsValues, request) {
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

                    if (request.getParameter(field.id)) {

                          if (field.type == 'checkbox' && request.getMethod() == 'POST' && request.getParameter(field.id) == null){
                            FieldsValues[field.id] = 'F';
                          }

                        FieldsValues[field.id] = request.getParameter(field.id);
                    }

                  if (request.getMethod() != 'POST'){
                    if (typeof FieldsValues[field.id] == 'undefined') {
                      if (typeof field.defaultValue != 'undefined') {
                        if (typeof field.defaultValue == 'function') {
                          FieldsValues[field.id] = field.defaultValue();
                        } else {
                          if (field.defaultValue) {
                            FieldsValues[field.id] = field.defaultValue;
                          }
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

                    if (field.type == 'select') {
                        if (typeof field.customOptions != 'undefined') {
                            _.each(field.customOptions, function drawCustomOptions(opt, index) {
                                if (typeof opt.isSelected != 'boolean') {
                                    opt.isSelected = false;
                                }
                                FormFields[field.id].addSelectOption(opt.value, opt.label, opt.isSelected);
                            });
                        }

                      if (typeof field.ssid != 'undefined') {

                        var SrchResults = Searches.getResults({
                          rectype: null,
                          ssid: field.ssid,
                        });

                        if (!field.getValueFromId){
                            throw 'Please specify field id from which get option value'
                        }

                        if (!field.getLabelFromId){
                          throw 'Please specify field id from which get option label'
                        }

                        nlapiLogExecution('DEBUG','manageFormFilters','SrchResults: ' + JSON.stringify(SrchResults));
                        nlapiLogExecution('DEBUG','manageFormFilters','field.getValueFromId: ' + field.getValueFromId);
                        nlapiLogExecution('DEBUG','manageFormFilters','field.getLabelFromId: ' + field.getLabelFromId);

                        _.each(SrchResults, function drawCustomOptions(SrchResult, index) {

                            var isSelected = false;

                            if (field.dynamicDefault){
                                if (field.dynamicDefault == SrchResult[field.getValueFromId]){
                                  isSelected = true;
                                }
                            }

                          FormFields[field.id].addSelectOption(SrchResult[field.getValueFromId], SrchResult[field.getLabelFromId], isSelected);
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
            getNlobjSearchFilters: function(FormConfig, FieldsValues, ssId){
                var filters = [];
                var DebugFilters = [];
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

                          var includeFilterForThisSearch = false;
                          if (typeof ssId != 'undefined'){
                            nlapiLogExecution('DEBUG','getNlobjSearchFilters','filter.formFieldId: '+ filter.filterDetail.formFieldId + ' SSID SPecified: ' + ssId);
                            if (!filter.filterDetail.applyToSavedSearches){
                              nlapiLogExecution('DEBUG','getNlobjSearchFilters','filter.formFieldId: '+ filter.filterDetail.formFieldId +' Filter is applied to everything, adding filter');
                              includeFilterForThisSearch = true;
                            }
                            else {
                              nlapiLogExecution('DEBUG','getNlobjSearchFilters','filter.formFieldId: '+ filter.filterDetail.formFieldId +' Filter is applied to specific searches');
                              if (filter.filterDetail.applyToSavedSearches.length == 0){
                                nlapiLogExecution('DEBUG','getNlobjSearchFilters','filter.formFieldId: '+ filter.filterDetail.formFieldId +' No search specified, adding filter');
                                includeFilterForThisSearch = true;
                              }
                              else {
                                nlapiLogExecution('DEBUG','getNlobjSearchFilters','Filter is applied to searches: ' + JSON.stringify(filter.filterDetail.applyToSavedSearches));
                                if (filter.filterDetail.applyToSavedSearches.indexOf(ssId) > -1){
                                  nlapiLogExecution('DEBUG','getNlobjSearchFilters','filter.formFieldId: '+ filter.filterDetail.formFieldId +' Filter is applied to this search: ' + ssId + 'adding filter');
                                  includeFilterForThisSearch = true;
                                }
                                else {
                                  nlapiLogExecution('DEBUG','getNlobjSearchFilters','filter.formFieldId: '+ filter.filterDetail.formFieldId +' Filter is not applied to this search, excluding filter ');
                                }
                              }
                            }
                          } else {
                            nlapiLogExecution('DEBUG','getNlobjSearchFilters','filter.formFieldId: '+ filter.formFieldId +'SSID not SPecified, including filter');
                            includeFilterForThisSearch = true;
                          }

                          if (includeFilterForThisSearch){
                            DebugFilters.push({ssId: ssId, nsFieldId: filter.filterDetail.nsFieldId, joinId: filter.filterDetail.joinId, operator: filter.filterDetail.operator, formFieldId: filter.filterDetail.formFieldId, value: FieldsValues[filter.filterDetail.formFieldId]})

                            filters.push(new nlobjSearchFilter(filter.filterDetail.nsFieldId, filter.filterDetail.joinId, filter.filterDetail.operator, FieldsValues[filter.filterDetail.formFieldId]));
                          }
                        }
                    }
                });

              nlapiLogExecution('DEBUG','getNlobjSearchFiltersDebugFilters','DebugFilters: '+ JSON.stringify(DebugFilters));

              return filters;
            }
        }
    }
);




define('WHTReportHTMLTemplate',
function() {

  var WhtTemplateSrch =  nlapiSearchRecord('file', null, [
                                                            new nlobjSearchFilter("name", null, "is", 'WHTReportOutput.html')
                                                          ],
                                                          [
                                                            new nlobjSearchColumn('folder'), new nlobjSearchColumn('name')
                                                          ]);

  if (!WhtTemplateSrch){
    throw 'WHTREP001: Impossibile trovare il template WHTReportOutput.html, contattare l\'assistenza.'
  }

  var WhtTemplateId = WhtTemplateSrch[0].getId();

  var HtmlFileContent = nlapiLoadFile(WhtTemplateId).getValue();

  return HtmlFileContent
});
var debugMode = false;
define('WHTReportFormConfig', ['CLU_Searches_v1'],
  function(Searches) {
    function _getConfig(debugMode, request) {

      if (typeof debugMode == 'undefined'){
        debugMode = false;
      }

      var WHTReportFormConfig = {};
      WHTReportFormConfig.Elements = {};

//{
//    label (mandatory): the label of the fieldGroup
//    id (mandatory): the id of the field group; used from the fields descriptor
//}
      WHTReportFormConfig.Elements.FieldGroups = [
        {
          label: 'Filtra transazioni',
          id: 'cust_filters'
        },
        {
          label: 'Report',
          id: 'cust_out'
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
      var currentYear = new Date().getFullYear();
      WHTReportFormConfig.Elements.Filters = [];
      var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');

      // Leggi tutte le subsidiary IAL con funzione e aggiungi custom options in questo filtro
      var ialSubsisdiaryIds = [];
      if (isOW){
        ialSubsisdiaryIds = _getILSubsidiaries();
        nlapiLogExecution("DEBUG","ialSubsisdiaryIds", JSON.stringify(ialSubsisdiaryIds));

        nlapiLogExecution('AUDIT','WHTReportFormConfig', 'going to load search which id is customsearch_clu_il_subsidiaries_info');
        var ialSubsisdiarySrch = Searches.getResults({
                                          rectype: "subsidiary",
                                          ssid: 'customsearch_clu_il_subsidiaries_info',
                                          filters: [new nlobjSearchFilter('internalid', null, 'anyof', ialSubsisdiaryIds)]
                                        });
        nlapiLogExecution('DEBUG', 'WHTReportFormConfig', 'ialSubsisdiarySrch: ' + JSON.stringify(ialSubsisdiarySrch));
        if(!ialSubsisdiarySrch) {
          ialSubsisdiarySrch = [];
        }
        var customOptions = [];
        customOptions.push({
                            isSelected: true,
                            value: '',
                            label: 'Seleziona Subsidiary'
                          });
        for(var i = 0; i < ialSubsisdiarySrch.length; i++) {
          customOptions.push({
                              isSelected: false,
                              value: ialSubsisdiarySrch[i].id,
                              label: ialSubsisdiarySrch[i].name
                            });
        }
        nlapiLogExecution("AUDIT","ialSubsisdiary", JSON.stringify(ialSubsisdiarySrch));
        WHTReportFormConfig.Elements.Filters.push({
          label: 'Subsidiary',
          id: 'custpage_subsidiary',
          type: 'select',
          fieldGroupdId:'cust_filters',
          customOptions: customOptions,
          filterDetail: {
            formFieldId: 'custpage_subsidiary',
            nsFieldId: 'subsidiary',
            joinId: null,
            operator: 'is',
            applyToSavedSearches: ['customsearch_clu_il_whtreport','customsearch_clu_il_whtreport_2','customsearch_clu_il_whtpayments', 'customsearch_clu_il_whtpays_journals']
          }
        });
      }
      var Filters = [];
      var vendorField = {
        label: 'Fornitore',
        id: 'custpage_vendor',
        type: 'select',
        fieldGroupdId:'cust_filters',
        customOptions: [{
        isSelected: true,
        value: '',
        label: 'Seleziona fornitore'
      }],
        filterDetail: {
        formFieldId: 'custpage_vendor',
          nsFieldId: 'mainname',
          joinId: null,
          operator: 'is',
          applyToSavedSearches: ['customsearch_clu_il_whtreport','customsearch_clu_il_whtreport_2','customsearch_clu_il_whtpayments', 'customsearch_clu_il_whtpays_journals']
      }};
      if (isOW){
        Filters.push(new nlobjSearchFilter('subsidiary', null, 'anyof', ialSubsisdiaryIds));
      }
      if(!isOW){
        vendorField.ssid = 'customsearch_clu_il_whtvendors';
        vendorField.getValueFromId = 'internalid';
        vendorField.getLabelFromId = 'entityid';
      }

      nlapiLogExecution('AUDIT','WHTReportFormConfig', 'going to load search which id is customsearch_clu_il_whtvendors');
      var whtVendorSrch = Searches.getResults({
                                                rectype: "entity",
                                                ssid: 'customsearch_clu_il_whtvendors',
                                                filters: Filters,
                                              });
      if(!whtVendorSrch){
        whtVendorSrch = [];
      }
      LogJSONIfDebug('whtVendorSrch',JSON.stringify(whtVendorSrch));

      var whtVendorGroupedBySubs = _.groupBy(whtVendorSrch,'subsidiary');
      var whtVendorGroupedById = _.groupBy(whtVendorSrch,'internalid');

      var whtVendorGroupedBySubsString = JSON.stringify(whtVendorGroupedBySubs);
      LogJSONIfDebug('whtVendorGroupedBySubs',whtVendorGroupedBySubsString);

      nlapiLogExecution('AUDIT','dynamicVendor', 'whtVendorGroupedBySubsString.length: ' + whtVendorGroupedBySubsString.length);

      if (whtVendorGroupedBySubsString.length > 500000){
        throw 'WHTERR001: There are too many data to extract, please contact support'
      }

      var whtVendorGroupedBySubsString1 = whtVendorGroupedBySubsString.substring(0,100000);
      var whtVendorGroupedBySubsString2 = whtVendorGroupedBySubsString.substring(100000,200000);
      var whtVendorGroupedBySubsString3 = whtVendorGroupedBySubsString.substring(200000,300000);
      var whtVendorGroupedBySubsString4 = whtVendorGroupedBySubsString.substring(300000,400000);
      var whtVendorGroupedBySubsString5 = whtVendorGroupedBySubsString.substring(400000,500000);

      vendorField.customOptions = [];
      if (request.getParameter('custpage_subsidiary')){
        var subsidiary = request.getParameter('custpage_subsidiary')
        if (typeof whtVendorGroupedBySubs[subsidiary] != 'undefined'){

          for (var jj = 0; jj < whtVendorGroupedBySubs[subsidiary].length; jj++){
            vendorField.customOptions.push({
              isSelected: false,
              value: whtVendorGroupedBySubs[subsidiary][jj].internalid,
              label: whtVendorGroupedBySubs[subsidiary][jj].entityid
            });
          }

        }
      }

      if (request.getParameter('custpage_vendor')){

        var label = request.getParameter('custpage_vendor');
        nlapiLogExecution('DEBUG', 'dynamicVendor', 'custpage_vendor: ' + label);

        nlapiLogExecution('AUDIT','dynamicVendor', 'whtVendorGroupedBySub: ' + JSON.stringify(whtVendorGroupedById));

        if (typeof whtVendorGroupedById[label] != 'undefined'){
          label = whtVendorGroupedById[label][0].entityid;
        }

        vendorField.customOptions.push({
          isSelected: true,
          value: request.getParameter('custpage_vendor'),
          label: label
        });
        vendorField.customOptions.push({
          isSelected: false,
          value: '',
          label: 'Tutti i fornitori'
        });
      } else {
        vendorField.customOptions.push({
          isSelected: true,
          value: '',
          label: 'Tutti i fornitori'
        });
      }

      WHTReportFormConfig.Elements.Filters.push(vendorField);

      WHTReportFormConfig.Elements.Filters.push({
          label: 'Data documento, da:',
          id: 'custpage_fromdate',
          type: 'date',
          listId: null,
          fieldGroupdId:'cust_filters',
          defaultValue: '1/1/'+currentYear,
          filterDetail: {
            formFieldId: 'custpage_fromdate',
            nsFieldId: 'trandate',
            joinId: null,
            operator: 'onorafter',
            applyToSavedSearches: ['customsearch_clu_il_whtreport','customsearch_clu_il_whtreport_2']
          },
          isMandatory: true
        });
      WHTReportFormConfig.Elements.Filters.push({
          label: 'Data documento, a: ',
          id: 'custpage_todate',
          type: 'date',
          listId: null,
          fieldGroupdId:'cust_filters',
          defaultValue: '31/12/'+currentYear,
          filterDetail: {
            formFieldId: 'custpage_todate',
            nsFieldId: 'trandate',
            joinId: null,
            operator: 'onorbefore',
            applyToSavedSearches: ['customsearch_clu_il_whtreport','customsearch_clu_il_whtreport_2']
          },
          isMandatory: true
        });
      WHTReportFormConfig.Elements.Filters.push({
          label: 'Stato pagamento',
          id: 'custpage_status',
          type: 'select',
          fieldGroupdId:'cust_filters',
          filterDetail: {
            formFieldId: 'custpage_status',
            nsFieldId: 'status',
            joinId: null,
            operator: 'anyOf',
            applyToSavedSearches: ['customsearch_clu_il_whtreport','customsearch_clu_il_whtreport_2']
          },
        customOptions: [{
          isSelected: true,
          value: '',
          label: 'Tutte'
        },{
          value: 'VendBill:B',
          label: 'Pagate completamente'
        },{
          value: 'VendBill:A',
          label: 'Non pagate completamente'
        }]
        });
      WHTReportFormConfig.Elements.Filters.push({
          label: 'JSON Data',
          id: 'custpage_jsondata1',
          type: 'longtext',
          defaultValue: whtVendorGroupedBySubsString1,
          listId: null,
          fieldGroupdId:'cust_filters',
          displayType: 'hidden'
        });
      WHTReportFormConfig.Elements.Filters.push({
        label: 'JSON Data',
        id: 'custpage_jsondata2',
        type: 'longtext',
        defaultValue: whtVendorGroupedBySubsString2,
        listId: null,
        fieldGroupdId:'cust_filters',
        displayType: 'hidden'
      });
      WHTReportFormConfig.Elements.Filters.push({
        label: 'JSON Data',
        id: 'custpage_jsondata3',
        type: 'longtext',
        defaultValue: whtVendorGroupedBySubsString3,
        listId: null,
        fieldGroupdId:'cust_filters',
        displayType: 'hidden'
      });WHTReportFormConfig.Elements.Filters.push({
        label: 'JSON Data',
        id: 'custpage_jsondata4',
        type: 'longtext',
        defaultValue: whtVendorGroupedBySubsString4,
        listId: null,
        fieldGroupdId:'cust_filters',
        displayType: 'hidden'
      });WHTReportFormConfig.Elements.Filters.push({
        label: 'JSON Data',
        id: 'custpage_jsondata5',
        type: 'longtext',
        defaultValue: whtVendorGroupedBySubsString5,
        listId: null,
        fieldGroupdId:'cust_filters',
        displayType: 'hidden'
      });
      WHTReportFormConfig.Elements.Filters.push({
          label: '',
          id: 'custpage_output',
          type: 'inlinehtml',
          listId: null,
          fieldGroupdId:'cust_out'
        });
      WHTReportFormConfig.Elements.Filters.push({
        label: 'Data pagamento, da:',
        id: 'custpage_fromdatepay',
        type: 'date',
        listId: null,
        fieldGroupdId:'cust_filters',
        defaultValue: '1/1/'+currentYear,
        filterDetail: {
          formFieldId: 'custpage_fromdatepay',
          nsFieldId: 'trandate',
          joinId: null,
          operator: 'onorafter',
          applyToSavedSearches: ['customsearch_clu_il_whtpayments', 'customsearch_clu_il_whtpays_journals']
        }
      });
      WHTReportFormConfig.Elements.Filters.push({
        label: 'Data pagamento, a: ',
        id: 'custpage_todatepay',
        type: 'date',
        listId: null,
        fieldGroupdId:'cust_filters',
        defaultValue: '31/12/'+currentYear,
        filterDetail: {
          formFieldId: 'custpage_todatepay',
          nsFieldId: 'trandate',
          joinId: null,
          operator: 'onorbefore',
          applyToSavedSearches: ['customsearch_clu_il_whtpayments', 'customsearch_clu_il_whtpays_journals']
        }
      });
      WHTReportFormConfig.Elements.Filters.push({
        label: '',
        id: 'custpage_download_pdf',
        type: 'inlinehtml',
        listId: null,
        fieldGroupdId:'cust_filters',
        displayType: 'hidden'
      });
      WHTReportFormConfig.Elements.Filters.push({
        label: 'Report dettagliato',
        id: 'custpage_detailed',
        type: 'checkbox',
        defaultValue: 'T',
        fieldGroupdId:'cust_filters',
        displayType: 'normal'
      });
      WHTReportFormConfig.Elements.Filters.push({
        label: 'Mostra scadenze',
        id: 'custpage_duedate',
        type: 'checkbox',
        defaultValue: 'T',
        fieldGroupdId:'cust_filters',
        displayType: 'normal'
      });
      WHTReportFormConfig.Elements.Filters.push({
        label: 'Mostra pagamenti e accrediti',
        id: 'custpage_payments',
        type: 'checkbox',
        defaultValue: 'T',
        fieldGroupdId:'cust_filters',
        displayType: 'normal'
      });
      WHTReportFormConfig.Elements.Filters.push({
        label: 'Genera PDF',
        id: 'custpage_generate_pdf',
        type: 'checkbox',
        defaultValue: 'F',
        fieldGroupdId: 'cust_filters',
        displayType: 'normal'
      });

      WHTReportFormConfig.Elements.Filters.push({
        label: '',
        id: 'custpage_doing',
        type: 'text',
        defaultValue: '',
        listId: null,
        fieldGroupdId:'cust_filters',
        displayType: 'hidden'
      });

      return WHTReportFormConfig;

    };

    function _getILSubsidiaries() {

      nlapiLogExecution('AUDIT', '_getILSubsidiaries', 'going to load search which id is customsearch_clu_il_get_ial_base_config');
      var ialBaseConfig = Searches.getResults({
        rectype: null,
        ssid: 'customsearch_clu_il_get_ial_base_config',
        filters: [new nlobjSearchFilter('custrecord_clu_fw6_1', null, 'is', '')]
      });

      nlapiLogExecution('DEBUG', '_getILSubsidiaries', 'ialBaseConfig: ' + JSON.stringify(ialBaseConfig));

      var IALSubsidiaries = [];
      var subsidiaryInformationSrc;

      var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');

      if (isOW) {
        if (ialBaseConfig.length > 0) {
          for (var i = 0; i < ialBaseConfig.length; i++){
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

      return IALSubsidiaries;

    };
    var LogJSONIfDebug = function(filename,filecontent){
      if (debugMode) {
        _CreateJSONFile(filename, filecontent);
      }
    };
      return {
      getConfig: _getConfig
    }
  }
);



var debugMode = false;
var debugJSONDataMode = false;
var debugModePDF = false;

define('WhtReportByPeriodVendor', ['SuiteletFormFilters_v1', 'WHTReportHTMLTemplate', 'WHTReportFormConfig','CLU_Searches_v1'],
  function(SuiteletForm, WHTReportHTMLTemplate, WHTReportFormConfig, Searches) {
    function _drawForm(request, response) {

      var CustomForm = nlapiCreateForm('Ritenute Acconto per Fornitore / Codice R.A.');
      CustomForm.setScript('customscript_clu_il_whtreportcli');

      var FormFields = {};
      var FieldsValues = {};

      var WHTReportFormConfigValue = WHTReportFormConfig.getConfig(debugMode,request);

      SuiteletForm.manageFormFilters(CustomForm, WHTReportFormConfigValue, FormFields, FieldsValues, request);

      if (debugJSONDataMode){
        FormFields['custpage_jsondata1'].setDisplayType('normal');
        FormFields['custpage_jsondata2'].setDisplayType('normal');
        FormFields['custpage_jsondata3'].setDisplayType('normal');
        FormFields['custpage_jsondata4'].setDisplayType('normal');
        FormFields['custpage_jsondata5'].setDisplayType('normal');
      }

      if (request.getMethod() == 'POST'){

        var WhtTransactionsPaymentsIds = [];
        var FilteredWhtTransactionsPayments_GrpById = {};
        var WhtTransactionsCredits_GrpById = {};
        var WhtTransactionsJournals_GrpById = {};

        // payments
        var Paymntfilters = SuiteletForm.getNlobjSearchFilters(WHTReportFormConfigValue, FieldsValues, 'customsearch_clu_il_whtpayments');

        var WhtTransactionsPayments = Searches.getResults({
          rectype: null,
          ssid: 'customsearch_clu_il_whtpayments',
          filters: Paymntfilters
        });

        _.map(WhtTransactionsPayments, function(WhtTransactionsPayment){

          var MappedWhtTransactionsPayment = WhtTransactionsPayment;
          MappedWhtTransactionsPayment.appliedtolinkamount = _formatNumber({number: parseFloat(WhtTransactionsPayment.appliedtolinkamount,10)});
          return MappedWhtTransactionsPayment
        });

        FilteredWhtTransactionsPayments_GrpById = _.groupBy(WhtTransactionsPayments,'appliedtotransaction');
        WhtTransactionsPaymentsIds = _.pluck(WhtTransactionsPayments, 'appliedtotransaction');

        // journal entry as payments
        var Journalfilters = SuiteletForm.getNlobjSearchFilters(WHTReportFormConfigValue, FieldsValues, 'customsearch_clu_il_whtpays_journals');

        var WhtTransactionsJournals = Searches.getResults({
          rectype: null,
          ssid: 'customsearch_clu_il_whtpays_journals',
          filters: Journalfilters
        });

        _.map(WhtTransactionsJournals, function(WhtTransactionsJournal){

          var MappedWhtTransactionsJournal = WhtTransactionsJournal;
          MappedWhtTransactionsJournal.applyinglinkamount = _formatNumber({number: parseFloat(WhtTransactionsJournal.applyinglinkamount,10)});
          return MappedWhtTransactionsJournal
        });

        WhtTransactionsJournals_GrpById = _.groupBy(WhtTransactionsJournals,'id');
        var WhtTransactionsJournalsIds = _.pluck(WhtTransactionsJournals, 'id');

        WhtTransactionsPaymentsIds = WhtTransactionsPaymentsIds.concat(WhtTransactionsJournalsIds);
        WhtTransactionsPaymentsIds = _.unique(WhtTransactionsPaymentsIds);

        // bill credits
        var WhtTransactionsCredits = Searches.getResults({
          rectype: null,
          ssid: 'customsearch_clu_il_whtcredits',
          filters: Paymntfilters
        });

        _.map(WhtTransactionsCredits, function(WhtTransactionsCredit){

          var MappedWhtTransactionsCredit = WhtTransactionsCredit;
          MappedWhtTransactionsCredit.RAAmount = parseFloat(WhtTransactionsCredit.appliedtolinkamount);
          MappedWhtTransactionsCredit.appliedtolinkamount = _formatNumber({number: parseFloat(WhtTransactionsCredit.appliedtolinkamount,10)});

          return MappedWhtTransactionsCredit
        });

        WhtTransactionsCredits_GrpById = _.groupBy(WhtTransactionsCredits,'appliedtotransaction');

        LogJSONIfDebug('FilteredWhtTransactionsPayments_GrpById',JSON.stringify(FilteredWhtTransactionsPayments_GrpById));
        LogJSONIfDebug('WhtTransactionsCredits_GrpById',JSON.stringify(WhtTransactionsCredits_GrpById));
        LogJSONIfDebug('WhtTransactionsJournalsIds',JSON.stringify(WhtTransactionsJournalsIds));
        LogJSONIfDebug('WhtTransactionsJournals_GrpById',JSON.stringify(WhtTransactionsJournals_GrpById));


        var WhtTaxtypes = Searches.getResults({
          rectype: null,
          ssid: 'customsearch_clu_ilwhttaxtypes'
        });
        var WhtTaxtypes_GrpById = _.groupBy(WhtTaxtypes,'id');

        LogJSONIfDebug('WhtTaxtypes_GrpById',JSON.stringify(WhtTaxtypes_GrpById));

        var WhtTaxCodes = Searches.getResults({
          rectype: null,
          ssid: 'customsearch_clu_il_whttaxcodes'
        });

        _.each(WhtTaxCodes, function (WhtTaxCode) {
          if (typeof WhtTaxtypes_GrpById[WhtTaxCode.custrecord_4601_wtc_witaxtype] != 'undefined'){
            WhtTaxCode.witaxbaseIsGross = (WhtTaxtypes_GrpById[WhtTaxCode.custrecord_4601_wtc_witaxtype][0].custrecord_4601_wtt_witaxbase == 'grossamt');
          };
        });

        var WhtTaxCodes_GrpById = _.groupBy(WhtTaxCodes,'id');

        LogJSONIfDebug('WhtTaxCodes_GrpById',JSON.stringify(WhtTaxCodes_GrpById));

        var filtersForWhtTransactions = SuiteletForm.getNlobjSearchFilters(WHTReportFormConfigValue, FieldsValues, 'customsearch_clu_il_whtreport_2');
        var filtersForPayedTransactions = SuiteletForm.getNlobjSearchFilters(WHTReportFormConfigValue, FieldsValues, 'customsearch_clu_il_whtreport_2');

        if (WhtTransactionsPaymentsIds.length > 0){
            if (FieldsValues['custpage_status'] == 'VendBill:B') {
              filtersForPayedTransactions.push(new nlobjSearchFilter('internalid', null, 'anyOf', WhtTransactionsPaymentsIds));
            }
        }

        var WhtUniqueTransactions = Searches.getResults({
            rectype: null,
            ssid: 'customsearch_clu_il_whtreport_2',
            filters: filtersForPayedTransactions
          });


        var WhtTransactionsIds = _.pluck(WhtUniqueTransactions, 'internalid');
        WhtTransactionsIds = _.unique(WhtTransactionsIds);

        var FilteredWhtTransactions = [];
        var FilteredWhtTransactionsDueDates = [];
        if (WhtTransactionsIds.length > 0){
          filtersForWhtTransactions.push(new nlobjSearchFilter('internalid',null,'anyOf',WhtTransactionsIds));

          FilteredWhtTransactions = Searches.getResults({
            rectype: null,
            ssid: 'customsearch_clu_il_whtreport',
            filters: filtersForWhtTransactions
          });

          var DueDatesFilters = [];
          DueDatesFilters.push(new nlobjSearchFilter('internalid','custrecord_clu_il11','anyOf',WhtTransactionsIds));

          FilteredWhtTransactionsDueDates = Searches.getResults({
            rectype: null,
            ssid: 'customsearch_clu_il_wtrduedates',
            filters: DueDatesFilters
          });

        }
        nlapiLogExecution('DEBUG','recLength','WhtTransactionsPaymentsIds.length: ' + WhtTransactionsPaymentsIds.length);
        nlapiLogExecution('DEBUG','recLength','WhtTransactionsIds.length: ' + WhtTransactionsIds.length);
        nlapiLogExecution('DEBUG','recLength','FilteredWhtTransactions.length: ' + FilteredWhtTransactions.length);
        nlapiLogExecution('DEBUG','recLength','FilteredWhtTransactionsDueDates.length: ' + FilteredWhtTransactionsDueDates.length);

        _.map(FilteredWhtTransactionsDueDates, function(FilteredWhtTransactionsDueDate){

          var MappedFilteredWhtTransactionsDueDate = FilteredWhtTransactionsDueDate;
          MappedFilteredWhtTransactionsDueDate.custrecord_clu_il13 = _formatNumber({number: parseFloat(FilteredWhtTransactionsDueDate.custrecord_clu_il13,10)});
          MappedFilteredWhtTransactionsDueDate.custrecord_clu_il_wht_amount = _formatNumber({number: parseFloat(FilteredWhtTransactionsDueDate.custrecord_clu_il_wht_amount,10)});

          return MappedFilteredWhtTransactionsDueDate
        });

        LogJSONIfDebug('FilteredWhtTransactions',JSON.stringify(FilteredWhtTransactions));

        var FilteredWhtTransactionsDueDates_GrpById = _.groupBy(FilteredWhtTransactionsDueDates,'custrecord_clu_il11');
        LogJSONIfDebug('FilteredWhtTransactionsDueDates_GrpById',JSON.stringify(FilteredWhtTransactionsDueDates_GrpById));


        var AllMappedWhtTransactions = _mapWHTTransactions(FilteredWhtTransactions,WhtTaxCodes_GrpById);

        var FilteredAndMappedWhtTransactions = AllMappedWhtTransactions.FilteredAndMappedWhtTransactions;
        var WhtTransactionsMainlines = AllMappedWhtTransactions.WhtTransactionsMainlines;

        LogJSONIfDebug('FilteredAndMappedWhtTransactions',JSON.stringify(FilteredAndMappedWhtTransactions));

        FilteredAndMappedWhtTransactions = _.compact(FilteredAndMappedWhtTransactions);

        var WhtTransactionsMainlines_GrpById = _.groupBy(WhtTransactionsMainlines,'internalid');

        var FilteredAndMappedWhtTransactions_GrpById = _.groupBy(FilteredAndMappedWhtTransactions,'internalid');

        LogJSONIfDebug('FilteredAndMappedWhtTransactions_GrpById',JSON.stringify(FilteredAndMappedWhtTransactions_GrpById));

        var VendorsMainlines = {};
        var vendorId;
        _.each(WhtTransactionsMainlines_GrpById, function prepareVendorTotal(mainlineRecord, transactionId){
          vendorId = mainlineRecord[0].vendorId;
          if (typeof VendorsMainlines[vendorId] == 'undefined'){
            VendorsMainlines[vendorId] = {};
            VendorsMainlines[vendorId].mainlines = [];
            VendorsMainlines[vendorId].vendorname = mainlineRecord[0].mainname_text;
            VendorsMainlines[vendorId].WhtCodesTotals = {};
            VendorsMainlines[vendorId].VendorTotals = {};
            VendorsMainlines[vendorId].VendorTotals.totalWitaxbaseamount = 0;
            VendorsMainlines[vendorId].VendorTotals.totalWitaxamount = 0;
            VendorsMainlines[vendorId].VendorTotals.totalNetAmount = 0;
            VendorsMainlines[vendorId].VendorTotals.totalTaxamount = 0;
            VendorsMainlines[vendorId].VendorTotals.totalGrossAmount = 0;
            VendorsMainlines[vendorId].VendorTotals.totalNotSubjectAmount = 0;
            VendorsMainlines[vendorId].VendorTotals.amountpaid = 0;
            VendorsMainlines[vendorId].VendorTotals.amountRA = 0;
          }
          VendorsMainlines[vendorId].mainlines.push(mainlineRecord[0].internalid);

        });

        LogJSONIfDebug('VendorsMainlines',JSON.stringify(VendorsMainlines));


        var TaxCodeDetails = {};
        var ReportTotals = {};
        var ReportTotalamountpaid = 0;
        var RATotalsVendors = {};
        var RATotals = {};
        var ReportTotalamountRA = 0;

        var ReportTotalImponibile = 0;
        var ReportTotalIVA = 0;
        var ReportTotalLordo = 0;
        var ReportTotalImponibileRA = 0;
        var ReportTotalCodiceRA = 0;
        var ReportTotalImporto = 0;
        var ReportTotalImportoNs = 0;
        _.map(WhtTransactionsMainlines_GrpById, function(WhtTransactionsMainline){
          var vendorId = WhtTransactionsMainline[0].vendorId;

          if (WhtTransactionsMainline.length > 1){
            throw 'E\' stata estratta più volte la mainline di una transazione, contattare l\'assistenza';
          }
          var internalid = WhtTransactionsMainline[0].internalid;

          var WhtTransactionsLines = FilteredAndMappedWhtTransactions_GrpById[internalid];

          WhtTransactionsMainline[0].childLines = _.groupBy(WhtTransactionsLines,'witaxcode');

          WhtTransactionsMainline[0].dueDates = [];
          WhtTransactionsMainline[0].payments = [];
          WhtTransactionsMainline[0].credits = [];
          WhtTransactionsMainline[0].journals = [];

          if (typeof FilteredWhtTransactionsDueDates_GrpById[internalid] != 'undefined'){
            WhtTransactionsMainline[0].dueDates = FilteredWhtTransactionsDueDates_GrpById[internalid];
          }

          if (typeof FilteredWhtTransactionsPayments_GrpById[internalid] != 'undefined'){
            WhtTransactionsMainline[0].payments = FilteredWhtTransactionsPayments_GrpById[internalid];
          }

          if (typeof WhtTransactionsCredits_GrpById[internalid] != 'undefined'){
            WhtTransactionsMainline[0].credits = WhtTransactionsCredits_GrpById[internalid];
          }

          if (typeof WhtTransactionsJournals_GrpById[internalid] != 'undefined'){
            WhtTransactionsMainline[0].journals = WhtTransactionsJournals_GrpById[internalid];
          }

          if (typeof RATotalsVendors[vendorId] == 'undefined'){
            RATotalsVendors[vendorId] = 0;
          }

          if (typeof RATotals[internalid] == 'undefined'){
            RATotals[internalid] = 0;
          }

          for (var jjj = 0; jjj < WhtTransactionsMainline[0].credits.length; jjj++){

            var RAAmount = WhtTransactionsMainline[0].credits[jjj].RAAmount;

            RATotalsVendors[vendorId] += RAAmount;
            RATotals[internalid] += RAAmount;
            ReportTotalamountRA += RAAmount;
          }

          WhtTransactionsMainline[0].childLines_GrpByTaxCodeId = {}
          WhtTransactionsMainline[0].totalWitaxbaseamount = 0;
          WhtTransactionsMainline[0].totalWitaxamount = 0;
          WhtTransactionsMainline[0].totalNetAmount = 0;
          WhtTransactionsMainline[0].totalTaxamount = 0;
          WhtTransactionsMainline[0].totalGrossAmount = 0;
          WhtTransactionsMainline[0].totalNotSubjectAmount = 0;

          _.map(WhtTransactionsMainline[0].childLines , function(WhtRecordTaxCodeLines,key){

            if (typeof VendorsMainlines[vendorId].WhtCodesTotals[key] == 'undefined'){
              VendorsMainlines[vendorId].WhtCodesTotals[key] = {};
              VendorsMainlines[vendorId].WhtCodesTotals[key].totalWitaxbaseamount = 0;
              VendorsMainlines[vendorId].WhtCodesTotals[key].totalWitaxamount = 0;
              VendorsMainlines[vendorId].WhtCodesTotals[key].totalNetAmount = 0;
              VendorsMainlines[vendorId].WhtCodesTotals[key].totalTaxamount = 0;
              VendorsMainlines[vendorId].WhtCodesTotals[key].totalGrossAmount = 0;
              VendorsMainlines[vendorId].WhtCodesTotals[key].totalNotSubjectAmount = 0;
            }

            if (typeof ReportTotals[key] == 'undefined'){
              ReportTotals[key] = {};
              ReportTotals[key].totalWitaxbaseamount = 0;
              ReportTotals[key].totalWitaxamount = 0;
              ReportTotals[key].totalNetAmount = 0;
              ReportTotals[key].totalTaxamount = 0;
              ReportTotals[key].totalGrossAmount = 0;
              ReportTotals[key].totalNotSubjectAmount = 0;
            }

            if (typeof TaxCodeDetails[key] == 'undefined'){
              TaxCodeDetails[key] = {};
            }
            var totalWitaxbaseamount = 0;
            var totalWitaxamount = 0;
            var totalNetAmount = 0;
            var totalTaxamount = 0;
            var totalTaxamount = 0;
            var totalGrossAmount = 0;
            var totalNotSubjectAmount = 0;

            WhtTransactionsMainline[0].childLines_GrpByTaxCodeId[key] = {};
            WhtTransactionsMainline[0].childLines_GrpByTaxCodeId[key].childLines = [];
            WhtTransactionsMainline[0].childLines_GrpByTaxCodeId[key].wtc_name = WhtRecordTaxCodeLines[0].wtc_name;
            TaxCodeDetails[key].wtc_name = WhtRecordTaxCodeLines[0].wtc_name;
            TaxCodeDetails[key].witaxrate = WhtRecordTaxCodeLines[0].witaxrate;

            _.each(WhtRecordTaxCodeLines , function(WhtRecordTaxCodeLine){
              totalWitaxbaseamount += WhtRecordTaxCodeLine.witaxbaseamount;
              totalWitaxamount += WhtRecordTaxCodeLine.witaxamount;
              totalNetAmount += WhtRecordTaxCodeLine.NetAmount;
              totalTaxamount += WhtRecordTaxCodeLine.Taxamount;
              totalGrossAmount += WhtRecordTaxCodeLine.GrossAmount;
              totalNotSubjectAmount += WhtRecordTaxCodeLine.NotSubjectAmount;

              WhtTransactionsMainline[0].totalWitaxbaseamount += WhtRecordTaxCodeLine.witaxbaseamount;
              WhtTransactionsMainline[0].totalWitaxamount += WhtRecordTaxCodeLine.witaxamount;
              WhtTransactionsMainline[0].totalNetAmount += WhtRecordTaxCodeLine.NetAmount;
              WhtTransactionsMainline[0].totalTaxamount += WhtRecordTaxCodeLine.Taxamount;
              WhtTransactionsMainline[0].totalGrossAmount += WhtRecordTaxCodeLine.GrossAmount;
              WhtTransactionsMainline[0].totalNotSubjectAmount += WhtRecordTaxCodeLine.NotSubjectAmount;

              WhtTransactionsMainline[0].childLines_GrpByTaxCodeId[key].childLines.push(WhtRecordTaxCodeLine);
            });

            VendorsMainlines[vendorId].WhtCodesTotals[key].totalWitaxbaseamount += totalWitaxbaseamount;
            VendorsMainlines[vendorId].WhtCodesTotals[key].totalWitaxamount += totalWitaxamount;
            VendorsMainlines[vendorId].WhtCodesTotals[key].totalNetAmount += totalNetAmount;
            VendorsMainlines[vendorId].WhtCodesTotals[key].totalTaxamount += totalTaxamount;
            VendorsMainlines[vendorId].WhtCodesTotals[key].totalGrossAmount += totalGrossAmount;
            VendorsMainlines[vendorId].WhtCodesTotals[key].totalNotSubjectAmount += totalNotSubjectAmount;

            ReportTotals[key].totalWitaxbaseamount += totalWitaxbaseamount;
            ReportTotals[key].totalWitaxamount += totalWitaxamount;
            ReportTotals[key].totalNetAmount += totalNetAmount;
            ReportTotals[key].totalTaxamount += totalTaxamount;
            ReportTotals[key].totalGrossAmount += totalGrossAmount;
            ReportTotals[key].totalNotSubjectAmount += totalNotSubjectAmount;

            WhtTransactionsMainline[0].childLines_GrpByTaxCodeId[key].totalWitaxbaseamount = totalWitaxbaseamount;
            WhtTransactionsMainline[0].childLines_GrpByTaxCodeId[key].totalWitaxamount = totalWitaxamount;
            WhtTransactionsMainline[0].childLines_GrpByTaxCodeId[key].totalNetAmount = totalNetAmount;
            WhtTransactionsMainline[0].childLines_GrpByTaxCodeId[key].totalTaxamount = totalTaxamount;
            WhtTransactionsMainline[0].childLines_GrpByTaxCodeId[key].totalGrossAmount = totalGrossAmount;
            WhtTransactionsMainline[0].childLines_GrpByTaxCodeId[key].totalNotSubjectAmount = totalNotSubjectAmount;

            WhtTransactionsMainline[0].childLines_GrpByTaxCodeId[key].totalWitaxbaseamount_formatted = _formatNumber({number: totalWitaxbaseamount});
            WhtTransactionsMainline[0].childLines_GrpByTaxCodeId[key].totalWitaxamount_formatted = _formatNumber({number: totalWitaxamount});
            WhtTransactionsMainline[0].childLines_GrpByTaxCodeId[key].totalNetAmount_formatted = _formatNumber({number: totalNetAmount});
            WhtTransactionsMainline[0].childLines_GrpByTaxCodeId[key].totalTaxamount_formatted = _formatNumber({number: totalTaxamount});
            WhtTransactionsMainline[0].childLines_GrpByTaxCodeId[key].totalGrossAmount_formatted = _formatNumber({number: totalGrossAmount});
            WhtTransactionsMainline[0].childLines_GrpByTaxCodeId[key].totalNotSubjectAmount_formatted = _formatNumber({number: totalNotSubjectAmount});


          });

          VendorsMainlines[vendorId].VendorTotals.totalWitaxbaseamount += WhtTransactionsMainline[0].totalWitaxbaseamount;
          VendorsMainlines[vendorId].VendorTotals.totalWitaxamount += WhtTransactionsMainline[0].totalWitaxamount;
          VendorsMainlines[vendorId].VendorTotals.totalNetAmount += WhtTransactionsMainline[0].totalNetAmount;
          VendorsMainlines[vendorId].VendorTotals.totalTaxamount += WhtTransactionsMainline[0].totalTaxamount;
          VendorsMainlines[vendorId].VendorTotals.totalGrossAmount += WhtTransactionsMainline[0].totalGrossAmount;
          VendorsMainlines[vendorId].VendorTotals.totalNotSubjectAmount += WhtTransactionsMainline[0].totalNotSubjectAmount;
          VendorsMainlines[vendorId].VendorTotals.amountpaid += WhtTransactionsMainline[0].amountpaid;

          ReportTotalamountpaid += WhtTransactionsMainline[0].amountpaid;


          ReportTotalImponibile += WhtTransactionsMainline[0].totalNetAmount;
          ReportTotalIVA += WhtTransactionsMainline[0].totalTaxamount;
          ReportTotalLordo += WhtTransactionsMainline[0].totalGrossAmount;
          ReportTotalImponibileRA += WhtTransactionsMainline[0].totalWitaxbaseamount;
          ReportTotalImporto += WhtTransactionsMainline[0].totalWitaxamount;
          ReportTotalImportoNs += WhtTransactionsMainline[0].totalNotSubjectAmount;

          WhtTransactionsMainline[0].totalWitaxbaseamount_formatted = _formatNumber({number: WhtTransactionsMainline[0].totalWitaxbaseamount});
          WhtTransactionsMainline[0].totalWitaxamount_formatted = _formatNumber({number: WhtTransactionsMainline[0].totalWitaxamount});
          WhtTransactionsMainline[0].totalNetAmount_formatted = _formatNumber({number: WhtTransactionsMainline[0].totalNetAmount});
          WhtTransactionsMainline[0].totalTaxamount_formatted = _formatNumber({number: WhtTransactionsMainline[0].totalTaxamount});
          WhtTransactionsMainline[0].totalGrossAmount_formatted = _formatNumber({number: WhtTransactionsMainline[0].totalGrossAmount});
          WhtTransactionsMainline[0].totalNotSubjectAmount_formatted = _formatNumber({number: WhtTransactionsMainline[0].totalNotSubjectAmount});


          return WhtTransactionsMainline
        });

        LogJSONIfDebug('VendorsMainlines',JSON.stringify(VendorsMainlines));

        _.each(ReportTotals , function(ReportTotal, TaxCodeId){
          ReportTotal.totalWitaxbaseamount_formatted = _formatNumber({number: ReportTotal.totalWitaxbaseamount});
          ReportTotal.totalWitaxamount_formatted = _formatNumber({number: ReportTotal.totalWitaxamount});
          ReportTotal.totalNetAmount_formatted = _formatNumber({number: ReportTotal.totalNetAmount});
          ReportTotal.totalTaxamount_formatted = _formatNumber({number: ReportTotal.totalTaxamount});
          ReportTotal.totalGrossAmount_formatted = _formatNumber({number: ReportTotal.totalGrossAmount});
          ReportTotal.totalNotSubjectAmount_formatted = _formatNumber({number: ReportTotal.totalNotSubjectAmount});
          ReportTotal.amountpaid_formatted = _formatNumber({number: ReportTotal.amountpaid});
        });

        _.each(VendorsMainlines , function(VendorMainlines, vendorId){

          VendorMainlines.VendorTotals.totalWitaxbaseamount_formatted = _formatNumber({number: VendorMainlines.VendorTotals.totalWitaxbaseamount});
          VendorMainlines.VendorTotals.totalWitaxamount_formatted = _formatNumber({number: VendorMainlines.VendorTotals.totalWitaxamount});
          VendorMainlines.VendorTotals.totalNetAmount_formatted = _formatNumber({number: VendorMainlines.VendorTotals.totalNetAmount});
          VendorMainlines.VendorTotals.totalTaxamount_formatted = _formatNumber({number: VendorMainlines.VendorTotals.totalTaxamount});
          VendorMainlines.VendorTotals.totalGrossAmount_formatted = _formatNumber({number: VendorMainlines.VendorTotals.totalGrossAmount});
          VendorMainlines.VendorTotals.amountpaid_formatted = _formatNumber({number: VendorMainlines.VendorTotals.amountpaid});
          VendorMainlines.VendorTotals.totalNotSubjectAmount_formatted = _formatNumber({number: VendorMainlines.VendorTotals.totalNotSubjectAmount});

          _.each(VendorMainlines.WhtCodesTotals , function(WhtCodeTotals){
            WhtCodeTotals.totalWitaxbaseamount_formatted = _formatNumber({number: WhtCodeTotals.totalWitaxbaseamount});
            WhtCodeTotals.totalWitaxamount_formatted = _formatNumber({number: WhtCodeTotals.totalWitaxamount});
            WhtCodeTotals.totalNetAmount_formatted = _formatNumber({number: WhtCodeTotals.totalNetAmount});
            WhtCodeTotals.totalTaxamount_formatted = _formatNumber({number: WhtCodeTotals.totalTaxamount});
            WhtCodeTotals.totalGrossAmount_formatted = _formatNumber({number: WhtCodeTotals.totalGrossAmount});
            WhtCodeTotals.totalNotSubjectAmount_formatted = _formatNumber({number: WhtCodeTotals.totalNotSubjectAmount});
          });
        });

        var RATotalsVendors_formatted = {};
        _.each(RATotalsVendors , function(RATotalsVendor,VendorId){
          RATotalsVendors_formatted[VendorId] = _formatNumber({number: RATotalsVendor});
        });

        var RATotals_formatted = {};
        _.each(RATotals , function(RATotal,InternalId){
          RATotals_formatted[InternalId] = _formatNumber({number: RATotal});
        });

        LogJSONIfDebug('VendorsMainlines2',JSON.stringify(VendorsMainlines));

        LogJSONIfDebug('WhtTransactionsMainlines_GrpById',JSON.stringify(WhtTransactionsMainlines_GrpById));

        var generatePdf = (FieldsValues['custpage_generate_pdf'] == 'T');

        var ListHtmlLayout = {};
        ListHtmlLayout.mainlines = WhtTransactionsMainlines_GrpById;
        ListHtmlLayout.VendorsMainlines = VendorsMainlines;
        ListHtmlLayout.TaxCodeDetails = TaxCodeDetails;
        ListHtmlLayout.ReportTotals = ReportTotals;
        ListHtmlLayout.ReportTotalamountpaid = _formatNumber({number: ReportTotalamountpaid});
        ListHtmlLayout.ReportTotalamountRA = _formatNumber({number: ReportTotalamountRA});
        ListHtmlLayout.ReportTotalImponibile = _formatNumber({number: ReportTotalImponibile});
        ListHtmlLayout.ReportTotalIVA = _formatNumber({number: ReportTotalIVA});
        ListHtmlLayout.ReportTotalLordo = _formatNumber({number: ReportTotalLordo});
        ListHtmlLayout.ReportTotalImponibileRA = _formatNumber({number: ReportTotalImponibileRA});
        ListHtmlLayout.ReportTotalImporto = _formatNumber({number: ReportTotalImporto});
        ListHtmlLayout.ReportTotalImportoNs = _formatNumber({number: ReportTotalImportoNs});

        ListHtmlLayout.RATotalsVendors = RATotalsVendors_formatted;
        ListHtmlLayout.RATotals = RATotals_formatted;
        ListHtmlLayout.isDetailed = (FieldsValues['custpage_detailed'] == 'T');
        ListHtmlLayout.showDueDates = (FieldsValues['custpage_duedate'] == 'T');
        ListHtmlLayout.showCredits = (FieldsValues['custpage_payments'] == 'T');
        ListHtmlLayout.showPayments = (FieldsValues['custpage_payments'] == 'T');
        ListHtmlLayout.generatePdf = false;

        LogJSONIfDebug('ListHtmlLayout',JSON.stringify(ListHtmlLayout));

        var buildListHtmlLayout = _.template(WHTReportHTMLTemplate);
        var mergedListHtmlLayout = buildListHtmlLayout(ListHtmlLayout);

        FormFields['custpage_output'].setDefaultValue(mergedListHtmlLayout);
        if(generatePdf)
        {
          ListHtmlLayout.generatePdf = generatePdf;
          nlapiLogExecution("DEBUG","_drawForm","going to _.template");
          var buildListPdfLayout = _.template(WHTReportHTMLTemplate);
          nlapiLogExecution("DEBUG","_drawForm","going to buildListPdfLayout");
          var mergedListPdfLayout = buildListPdfLayout(ListHtmlLayout);
          nlapiLogExecution("DEBUG","_drawForm","going to nlapiXMLToPDF");
          var pdfFileContent = nlapiXMLToPDF(mergedListPdfLayout);
          nlapiLogExecution("DEBUG","_drawForm","going to nlapiCreateFile");
          var FILE = nlapiCreateFile('reportWHT.pdf', 'PDF', pdfFileContent.getValue());
          FILE.setFolder(-15);
          var pdfFileID = nlapiSubmitFile(FILE);
          nlapiGetContext().setSessionObject('pdfFileID', pdfFileID);
        }

      }

      CustomForm.addSubmitButton('Crea Report');


      var sessionPdfFileId = nlapiGetContext().getSessionObject('pdfFileID');
      if(sessionPdfFileId)
      {
        var FileLoaded = nlapiLoadFile(sessionPdfFileId);
        var url = FileLoaded.getURL();
        var htmlResponse = '<br/><p style="font-size:14px;">Cliccare <a style=" color:#0011ff" href="' + url +'&_xd=T' + '">qui</a> per scaricare il file PDF.</p>';
        FormFields['custpage_download_pdf'].setDefaultValue(htmlResponse);
        FormFields['custpage_download_pdf'].setDisplayType('normal');
      }

      response.writePage(CustomForm);

    };

    var _mapWHTTransactions = function(FilteredWhtTransactions,WhtTaxCodes_GrpById){

      var WhtTransactionsMainlines = [];
      var FilteredAndMappedWhtTransactions = _.map(FilteredWhtTransactions, function(record, index){

        var MappedRecord = {};
        MappedRecord.wtc_name = record.CUSTCOL_4601_WITAXCODE_custrecord_4601_wtc_name;

        var RowType;
        if (!MappedRecord.wtc_name){
          MappedRecord.wtc_name = 'No WHT Code';
            RowType = 'NoWhtCode'
        }
        else {
          if (record.custcol_4601_witaxrate == '0.0%'){
            RowType = 'WhtCodeZero'
          } else {
            RowType = 'NormalWhtCode'
          }
        }

        MappedRecord.RowType = RowType;

        if (!record.custcol_4601_witaxbaseamount){
          record.witaxbaseamount = 0;
        } else {
          record.witaxbaseamount = parseFloat(record.custcol_4601_witaxbaseamount,10);
          if (record.witaxbaseamount <0){
            record.witaxbaseamount = record.witaxbaseamount *-1;
          }
        }

        if (!record.netamount){
          record.NetAmount = 0;
        } else {
          record.NetAmount = parseFloat(record.netamount,10);
          if (record.NetAmount <0){
            record.NetAmount = record.NetAmount *-1;
          }
        }

        if (!record.taxamount){
          record.Taxamount = 0;
        } else {
          record.Taxamount = parseFloat(record.taxamount,10);
          record.Taxamount = record.Taxamount *-1;
        }

        record.GrossAmount = record.NetAmount+record.Taxamount;

        if (!record.custcol_4601_witaxamount){
          record.witaxamount = 0;
        }else{
          record.witaxamount = parseFloat(record.custcol_4601_witaxamount,10);
            record.witaxamount = record.witaxamount *-1;
        }

        MappedRecord.witaxbaseamount = record.witaxbaseamount;
        MappedRecord.witaxamount = record.witaxamount;

        if (!record.netamount){
          MappedRecord.amountpaid = 0;
        } else {
          MappedRecord.amountpaid = parseFloat(record.amountpaid,10);
        }

        MappedRecord.bgColor = '#FFFFFF';
        switch (record.statusref){
          case 'paidInFull':
            MappedRecord.bgColor = '#c7e7c3';
            break;

          case 'open':
            MappedRecord.bgColor = '#e7b690';
            break;
        }

        MappedRecord.witaxcode = record.custcol_4601_witaxcode;

        var isLordo = false;
        var percentageofbase = 100;
        MappedRecord.taxCodePecurliarities = {};
        if (typeof WhtTaxCodes_GrpById[MappedRecord.witaxcode] != 'undefined'){
          isLordo = WhtTaxCodes_GrpById[MappedRecord.witaxcode][0].witaxbaseIsGross;
          percentageofbase = parseFloat(WhtTaxCodes_GrpById[MappedRecord.witaxcode][0].custrecord_4601_wtc_percentageofbase,10);
        }

        MappedRecord.NotSubjectAmount = 0;
        switch (RowType){
          case 'NoWhtCode':
            if (isLordo){
              MappedRecord.NotSubjectAmount = record.GrossAmount;
            }else {
              MappedRecord.NotSubjectAmount = record.NetAmount;
            }
            break;

          case 'WhtCodeZero':
            if (isLordo){
              MappedRecord.NotSubjectAmount = record.witaxbaseamount;
            }else {
              MappedRecord.NotSubjectAmount = record.witaxbaseamount;
            }
            break;
          case 'NormalWhtCode':
            if (isLordo){
              MappedRecord.NotSubjectAmount = (record.GrossAmount - record.witaxbaseamount);
            }else {
              MappedRecord.NotSubjectAmount = (record.NetAmount - record.witaxbaseamount);
            }
            break;
        }



        MappedRecord.NetAmount = record.NetAmount;
        MappedRecord.Taxamount = record.Taxamount;
        MappedRecord.GrossAmount = record.GrossAmount;
        MappedRecord.type_text = record.type_text;

        MappedRecord.formattedValues = {};
        MappedRecord.formattedValues.NotSubjectAmount = _formatNumber({number: MappedRecord.NotSubjectAmount});
        MappedRecord.formattedValues.witaxbaseamount = _formatNumber({number: record.witaxbaseamount});
        MappedRecord.formattedValues.witaxamount = _formatNumber({number: record.witaxamount});
        MappedRecord.formattedValues.NetAmount = _formatNumber({number: record.NetAmount});
        MappedRecord.formattedValues.Taxamount = _formatNumber({number: record.Taxamount});
        MappedRecord.formattedValues.GrossAmount = _formatNumber({number: record.GrossAmount});
        MappedRecord.formattedValues.amountpaid = _formatNumber({number: record.amountpaid});

        MappedRecord.internalid = record.internalid;
        MappedRecord.mainname_text = record.mainname_text;
        MappedRecord.vendorId = record.mainname;
        MappedRecord.trandate = record.trandate;
        MappedRecord.tranid = record.tranid;
        if (record.custcol_4601_witaxrate){
          MappedRecord.witaxrate = record.custcol_4601_witaxrate;
        } else {
          MappedRecord.witaxrate = '0.0%';
        }



        MappedRecord.statusref_text = record.statusref_text;
        MappedRecord.statusref = record.statusref;

        if (record.custbody_clu_il_tipologiareddwht){
          MappedRecord.tipologiareddwht = record.custbody_clu_il_tipologiareddwht;
        } else {
          MappedRecord.tipologiareddwht = 'A';
        }

        if (record.custbody_clu_il_includewhtifescluded == 'T'){
          MappedRecord.regimeminimi = 'Si';
        } else {
          MappedRecord.regimeminimi = 'No';
        }

        // if (record.custbody_clu_il_tipologiareddwht){
        //   MappedRecord.tipologiareddwht = record.custbody_clu_il_tipologiareddwht;
        // } else {
        //   MappedRecord.tipologiareddwht = 'A';
        // }

        if (record.mainline == '*'){
          WhtTransactionsMainlines.push(MappedRecord);
          return;
        } else {
          return MappedRecord;
        }
      });

      return {
        FilteredAndMappedWhtTransactions: FilteredAndMappedWhtTransactions,
        WhtTransactionsMainlines: WhtTransactionsMainlines
      };
    };

    var LogJSONIfDebug = function(filename,filecontent){
      if (debugMode) {
        _CreateJSONFile(filename, filecontent);
      }
    }

    return {
      drawForm: _drawForm
    }
  });

drawForm = function (request, response) {
  return require('WhtReportByPeriodVendor').drawForm(request, response);
};

