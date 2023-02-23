// -------------------------------------------------------------------------------
// source files tracked by: COMMIT="b695ad26a1f4abe677dab30754f1d06a53a42d04", TAG="b695ad26a1f4abe677dab30754f1d06a53a42d04"
//    C:\CLUSTIN\Projects\ExtLibraries\almond\0.3.1\almond.min.js
//    C:\CLUSTIN\Projects\ExtLibraries\underscore\1.8.3\underscore.min.js
//    C:\CLUSTIN\Projects\CLU_Libs\Logger\v1\SL_Log.js
//    C:\CLUSTIN\Projects\CLU_Libs\SearchesNOAMD\v3\CLU_Searches_v3.js
//    units\Numbering\libraries\IAL_SectionalMaxAndGaps.js
//    C:\CLUSTIN\Projects\CLU_Libs\Searches\v2\CLU_Searches_v2.js
//    C:\CLUSTIN\Projects\CLU_Libs\TemplateProvider\v1\CLU_TemplateProvider_v1.js
//    C:\CLUSTIN\Projects\CLU_Libs\Searches\v1\CLU_Searches.js
//    modules\CONFIG\modules\CONFIG_Model.js
//    units\Numbering\suitelets\IL_config_numbering.ui.js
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



var debugMode = false;
var VerydebugMode = false;
var AvoidAdditionalRecsFilters = false;

var currentLanguage = nlapiGetContext().getPreference('LANGUAGE');

var LocalDictionary = {};

LocalDictionary['other_Lang'] = {};

LocalDictionary['other_Lang'].fieldGroupSezionali = 'Manage Sectionals';
LocalDictionary['other_Lang'].fieldGroupConfigurazione = 'Numbering Config';
LocalDictionary['other_Lang'].missingSolarYearId = 'Your request is missing a required parameter: solar year id; current value: ';
LocalDictionary['other_Lang'].pageTitle = 'Registers management';
LocalDictionary['other_Lang'].pageTitleSubSec = 'Sub sectionals management';
LocalDictionary['other_Lang'].pageTitleRegisters = 'Registers management';
LocalDictionary['other_Lang'].pageTitleSectionals = 'Sectional and numbering management';
LocalDictionary['other_Lang'].ErrorPageTitle = 'Error';
LocalDictionary['other_Lang'].saveConfig = 'Save config';
LocalDictionary['other_Lang'].helpText = 'Help text here';
LocalDictionary['other_Lang'].labelName = 'Name';
LocalDictionary['other_Lang'].labelType = 'Type';
LocalDictionary['other_Lang'].labelSectional = 'Sectional';
LocalDictionary['other_Lang'].labelDimension = 'Sub-Sectional';
LocalDictionary['other_Lang'].labelPREFIX = 'Prefix';
LocalDictionary['other_Lang'].labelSUFFIX = 'Suffix';
LocalDictionary['other_Lang'].labelDIGITS = 'No. Digits';
LocalDictionary['other_Lang'].labelSEPARATOR = 'Separator';
LocalDictionary['other_Lang'].labelLAYOUT = 'Format';
LocalDictionary['other_Lang'].labelPREVIEW = 'Preview';
LocalDictionary['other_Lang'].labelCURRENT = 'Current';
LocalDictionary['other_Lang'].labelCurrentNumber = 'Last N°';
LocalDictionary['other_Lang'].labelStartFromNumber = 'Start From N°';
LocalDictionary['other_Lang'].labelNumberTran = 'Transaction N°';
LocalDictionary['other_Lang'].labelNumberingGaps = 'Gaps N°';
LocalDictionary['other_Lang'].goBack = 'Back';
LocalDictionary['other_Lang'].newLabel = 'Create new sectional';
LocalDictionary['other_Lang'].commands = 'Links';
LocalDictionary['other_Lang'].allSectionalsLabel = 'All sectionals';
LocalDictionary['other_Lang'].newDimLabel = 'Create new Sub-Sectional';
LocalDictionary['other_Lang'].newRegLabel = 'Create new Register';
LocalDictionary['other_Lang'].helpTextDimensions = 'Dimension help text here';
LocalDictionary['other_Lang'].helpTextRegisters = 'helpTextRegisters help text here';
LocalDictionary['other_Lang'].InvcCreditMemoSameProgressive = 'Use the same protocol number for sales invoices and credit memos';
LocalDictionary['other_Lang'].RevCh_Invoice_UseForNonECBillSameNotationOfNazBill = 'Use Self Invoice configuration for national end Extra EU purchases';
LocalDictionary['other_Lang'].RevCh_Bill_UseForNazBillSameNotationOfBill = 'Use different protocol numbering sequence for Reverse Charge Vendor Bill (national)';
LocalDictionary['other_Lang'].errorSubsConfigNotFound = 'Unable to find the configuration of the following subsidiary, id: ';
LocalDictionary['other_Lang'].subsidiaryUndefined = 'Cannot understand subsidiary ID: ';
LocalDictionary['other_Lang'].defaultSectionalNotFound = 'Default sectional not fount, sectional name: ';
LocalDictionary['other_Lang'].missingFwConfigId = 'SECT_NUMB_ERR001: Missing Fw Config Parameter, please contact support';
LocalDictionary['other_Lang'].labelRegEnabledForSubs = 'Enabled for subsidiaries';
LocalDictionary['other_Lang'].labelTrantTypesForDimension = 'Enabled for transaction types';
LocalDictionary['other_Lang'].labelEnabledForRegisters = 'Enabled for registers';
LocalDictionary['other_Lang'].manageRegistersLabel = 'Manage registers';
LocalDictionary['other_Lang'].manageSubSectionalsLabel = 'Manage sub sectionals';
LocalDictionary['other_Lang'].ConfigLabel = 'Config sectionals & numbering';

LocalDictionary['it_IT'] = JSON.parse(JSON.stringify(LocalDictionary['other_Lang']));

LocalDictionary['it_IT'].fieldGroupSezionali = 'Gestione sezionali';
LocalDictionary['it_IT'].fieldGroupConfigurazione = 'Configurazione numerazione';
LocalDictionary['it_IT'].missingSolarYearId = 'Parametro mancante: solar year id; valore corrente: ';
LocalDictionary['it_IT'].pageTitle = 'Gestione registri';
LocalDictionary['it_IT'].pageTitleSubSec = 'Gestione sotto sezionali';
LocalDictionary['it_IT'].pageTitleRegisters = 'Gestione registri';
LocalDictionary['it_IT'].pageTitleSectionals = 'Gestione sezionali e numerazione';
LocalDictionary['it_IT'].ErrorPageTitle = 'Errore';
LocalDictionary['it_IT'].saveConfig = 'Salva configurazione';
LocalDictionary['it_IT'].helpText = 'Testo aiuto qui';
LocalDictionary['it_IT'].labelName = 'Nome';
LocalDictionary['it_IT'].labelType = 'Tipo';
LocalDictionary['it_IT'].labelSectional = 'Sezionale';
LocalDictionary['it_IT'].labelDimension = 'Sotto sezionale';
LocalDictionary['it_IT'].labelPREFIX = 'Prefisso';
LocalDictionary['it_IT'].labelSUFFIX = 'Suffisso';
LocalDictionary['it_IT'].labelDIGITS = 'N. cifre';
LocalDictionary['it_IT'].labelSEPARATOR = 'Separatore';
LocalDictionary['it_IT'].labelLAYOUT = 'Formato';
LocalDictionary['it_IT'].labelPREVIEW = 'Anteprima';
LocalDictionary['it_IT'].labelCURRENT = 'Corrente';
LocalDictionary['it_IT'].labelCurrentNumber = 'Ultimo numero';
LocalDictionary['it_IT'].labelStartFromNumber = 'Comincia numerazione da';
LocalDictionary['it_IT'].labelNumberTran = 'N° transazioni';
LocalDictionary['it_IT'].labelNumberingGaps = 'N° buchi';
LocalDictionary['it_IT'].goBack = 'Torna indietro';
LocalDictionary['it_IT'].newLabel = 'Crea nuovo sezionale';
LocalDictionary['it_IT'].commands = 'Links';
LocalDictionary['it_IT'].allSectionalsLabel = 'Tutti i sezionali';
LocalDictionary['it_IT'].newDimLabel = 'Crea nuovo sotto-sezionale';
LocalDictionary['it_IT'].newRegLabel = 'Crea nuovo registro';
LocalDictionary['it_IT'].helpTextDimensions = 'Dimension help text here';
LocalDictionary['it_IT'].helpTextRegisters = 'helpTextRegisters help text here';
LocalDictionary['it_IT'].InvcCreditMemoSameProgressive = 'Fatture di vendita e note di credito utilizzano lo stesso protocollo';
LocalDictionary['it_IT'].RevCh_Invoice_UseForNonECBillSameNotationOfNazBill = 'Usa configurazione delle fatture di vendita per acquisti nazionali anche per acquisti Extra UE';
LocalDictionary['it_IT'].RevCh_Bill_UseForNazBillSameNotationOfBill = 'Usa protocollo differente per fatture di acquisto nazionali reverse charge';
LocalDictionary['it_IT'].errorSubsConfigNotFound = 'Impossibile trovare la configuarzione per la seguente subsidiary, id: ';
LocalDictionary['it_IT'].subsidiaryUndefined = 'Impossibile determinare ID subsidiary: ';
LocalDictionary['it_IT'].defaultSectionalNotFound = 'Sezionale di default non trovato, nome sezionale: ';
LocalDictionary['it_IT'].missingFwConfigId = 'SECT_NUMB_ERR001: Missing Fw Config Parameter, please contact support';
LocalDictionary['it_IT'].labelRegEnabledForSubs = 'Abilitato per subsidiaries';
LocalDictionary['it_IT'].labelEnabledForRegisters = 'Enabled for registers';
LocalDictionary['it_IT'].manageRegistersLabel = 'Gestione registri';
LocalDictionary['it_IT'].manageSubSectionalsLabel = 'Gestione sotto sezionali';
LocalDictionary['it_IT'].ConfigLabel = 'Configura sezionali e numerazione';

var Dictionary = {};

if (currentLanguage == "it_IT") {
    Dictionary = LocalDictionary['it_IT']
} else {
    Dictionary = LocalDictionary['other_Lang']
}

define('IL_config_numbering', ['CLU_Searches_v2', 'CLU_TemplateProvider_v1', 'IL_Config'],
    function (Search, CLU_TemplateProvider_v1, IL_config) {

        var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');

        function _drawSectionalConfig(request, response) {

            if (request.getMethod() == 'POST') {
                // qui si gestisce il salvataggio dei dati del relativo config IAL
                // try catch, se si verifica un errore chiamiamo
                // _drawErrorPage('Messaggio: ' ExcToString(), CustomForm, response);

                try {
                    var CLU_ConfigId = request.getParameter('custpage_clu_il_fw_conf_id');

                    var new_InvcCreditMemoSameProgressive = request.getParameter('custpage_clu_il_config_invccreditmemosameprogressive');
                    if (!new_InvcCreditMemoSameProgressive) {
                        new_InvcCreditMemoSameProgressive = "F"
                    } else {
                        if (!(new_InvcCreditMemoSameProgressive == 'T')) {
                            new_InvcCreditMemoSameProgressive = "F"
                        }
                    }

                    var numberingDataSerialized = request.getParameter("custpage_mask_table_data_to_save");

                    if (CLU_ConfigId) {
                        var currentConfigValuesSerialized = nlapiLookupField("customrecord_clu_fw6", CLU_ConfigId, "custrecord_clu_fw9");
                        if (currentConfigValuesSerialized) {
                            var currentConfigValues = JSON.parse(currentConfigValuesSerialized);
                            if (numberingDataSerialized) {
                                if (!currentConfigValues.numberingConf) {
                                    currentConfigValues.numberingConf = JSON.parse(numberingDataSerialized);
                                } else {
                                    var SavingSectional = JSON.parse(numberingDataSerialized);
                                    for (var sectionalId in SavingSectional) {
                                        if (typeof currentConfigValues.numberingConf[sectionalId] == 'undefined') {
                                            currentConfigValues.numberingConf[sectionalId] = {};
                                        }

                                        currentConfigValues.numberingConf[sectionalId] = SavingSectional[sectionalId];
                                    }
                                }

                            }

                            if (typeof currentConfigValues.Tran_InvcCreditMemoSameProgressive == "undefined") {
                                currentConfigValues.Tran_InvcCreditMemoSameProgressive = {};
                            }
                            if (new_InvcCreditMemoSameProgressive) {
                                currentConfigValues.Tran_InvcCreditMemoSameProgressive.value = new_InvcCreditMemoSameProgressive;
                            }


                            nlapiSubmitField("customrecord_clu_fw6", CLU_ConfigId, "custrecord_clu_fw9", JSON.stringify(currentConfigValues));
                        }

                    } else {
                        _drawErrorPage(Dictionary.missingFwConfigId, response);
                    }

                } catch (exc) {
                    nlapiLogExecution('ERROR', "IL_config_numbering", 'Some error has occurred: ' + exc.toString() + ' on line: ' + exc.lineNumber || 'unknown');
                }
                var ctx = nlapiGetContext();
                var referrerRecordId = ctx.getSessionObject('referrerRecordId');

                if (referrerRecordId){
                    // todo_newConfig Back to solar year with link and redirect to current register listing
                    //nlapiSetRedirectURL('RECORD', 'customrecord_clu_il_subsid_solaryear', referrerRecordId, 'EDIT');
                }

            }

            var referrerRecordId = request.getParameter('recId');

            if (!referrerRecordId) {
                var ctx = nlapiGetContext();
                referrerRecordId = ctx.getSessionObject('referrerRecordId');
            }

            var ctx = nlapiGetContext();
            ctx.setSessionObject('referrerRecordId', referrerRecordId);

            if (!referrerRecordId) {
                _drawErrorPage(Dictionary.missingSolarYearId + referrerRecordId, response);
                return;
            }

            var solarYearRecord = nlapiLoadRecord('customrecord_clu_il_subsid_solaryear', referrerRecordId);
            var SubsidiaryId = solarYearRecord.getFieldValue('custrecord_clu_il_vat_subsidiary');
            var solarYear = solarYearRecord.getFieldValue('custrecord_clu_il_vat_solaryear');

            var SubsidiarySolarYear = solarYearRecord;
            var SectionalsRecordFilters = [];

            // BEGIN GET IAL CONFIGURATION
            var AllConfig = IL_config.GetILSubsidiariesConfig();
            var ILConfig = {};
            if (!isOW) {
                nlapiLogExecution('AUDIT', 'IL_config_numbering', 'Env is not OW, going to GetILSubsidiariesConfig');
                ILConfig = AllConfig[1]; // 1 = riferimento al record base
            } else {
                nlapiLogExecution('AUDIT', 'IL_config_numbering', 'Env is OW, going to GetILSubsidiariesConfig, currentSubsidiary: ' + SubsidiaryId);

                if (!SubsidiaryId) {
                    _drawErrorPage("CONFNUM001: " + Dictionary.subsidiaryUndefined, response);
                    return;
                }

                if (typeof AllConfig[SubsidiaryId] != 'undefined') {
                    ILConfig = AllConfig[SubsidiaryId];
                } else {
                    _drawErrorPage("CONFNUM002: " + Dictionary.errorSubsConfigNotFound + SubsidiaryId, response);
                    return;
                }
            }

            // END OF BEGIN GET IAL CONFIGURATION

            // going to get default values of field under "Configurazione numerazione" tab
            var invcCreditMemoSameProgressiveDefaulValue;
            var revCh_Invoice_UseForNonECBillSameNotationOfNazBillDefaulValue;
            var revCh_Bill_UseForNazBillSameNotationOfBillDefaulValue;
            var config_mask_table_data;

            var CurrentConfig = {}

            if (!isOW) {
                CurrentConfig = ILConfig.BaseConfigValues;

            } else {
                CurrentConfig = ILConfig.SubsidiaryConfigValues;
            }

            if (typeof CurrentConfig.Tran_InvcCreditMemoSameProgressive != "undefined") {
                invcCreditMemoSameProgressiveDefaulValue = CurrentConfig.Tran_InvcCreditMemoSameProgressive.value;
            } else if (typeof ILConfig.BaseConfigValues.Tran_InvcCreditMemoSameProgressive != "undefined") {
                invcCreditMemoSameProgressiveDefaulValue = ILConfig.BaseConfigValues.Tran_InvcCreditMemoSameProgressive.value;
            } else {
                invcCreditMemoSameProgressiveDefaulValue = "F"; //default value
            }

            if (typeof CurrentConfig.RevCh_Invoice_UseForNonECBillSameNotationOfNazBill != "undefined") {
                revCh_Invoice_UseForNonECBillSameNotationOfNazBillDefaulValue = CurrentConfig.RevCh_Invoice_UseForNonECBillSameNotationOfNazBill.value;
            } else {
                revCh_Invoice_UseForNonECBillSameNotationOfNazBillDefaulValue = "F";  //default value
            }

            if (typeof CurrentConfig.RevCh_Bill_UseForNazBillSameNotationOfBill != "undefined") {
                revCh_Bill_UseForNazBillSameNotationOfBillDefaulValue = CurrentConfig.RevCh_Bill_UseForNazBillSameNotationOfBill.value;
            } else {
                revCh_Bill_UseForNazBillSameNotationOfBillDefaulValue = "F";  //default value
            }

            if (isOW) {
                SectionalsRecordFilters.push(new nlobjSearchFilter('custrecord_clu_il_sectionals_sub', null, 'anyOf', SubsidiaryId));
            }
            SectionalsRecordFilters.push(new nlobjSearchFilter('custrecord_clu_il_sectionals_solaryear', null, 'anyOf', referrerRecordId));

            var SectionalsRecords = Search.getResults({
                ssid: 'customsearch_clu_il_vat_sectionals',
                filters: SectionalsRecordFilters
            });

            SectionalsRecords = _.sortBy(SectionalsRecords, function (SectionalsRecord) {
                var Register = SectionalsRecord.custrecord_clu_il_sectional_registers;
                var VatTypeOrder = SectionalsRecord.CUSTRECORD_CLU_IL_SECT_VATTYPE_custrecord_clu_il_vattype_order;
                var SectionalTypeOrder = SectionalsRecord.CUSTRECORD_CLU_IL_SECTIONALS_TYPE_custrecord_clu_il_secttype_order;
                var SubSection = SectionalsRecord.custrecord_clu_il_sectionals_subsect;
                var isReverseCharge = SectionalsRecord.CUSTRECORD_CLU_IL_SECTIONALS_TYPE_custrecord_clu_il_secttype_applyrch == 'T' ? 2 : 1;
                var isMoss = SectionalsRecord.CUSTRECORD_CLU_IL_SECTIONALS_TYPE_custrecord_clu_il_secttype_ismoss == 'T' ? 2 : 1;
                isReverseCharge = SectionalsRecord.CUSTRECORD_CLU_IL_SECTIONALS_TYPE_custrecord_clu_il_secttype_ismoss == 'T' ? 2 : isReverseCharge;
                var isElectronic = SectionalsRecord.CUSTRECORD_CLU_IL_SECTIONALS_TYPE_custrecord_clu_il_secttype_einvoice == 'T' ? 2 : 1;
                isReverseCharge = SectionalsRecord.CUSTRECORD_CLU_IL_SECTIONALS_TYPE_custrecord_clu_il_secttype_einvoice == 'T' ? 2 : isReverseCharge;
                var name = SectionalsRecord.name;

                if(!isNaN(parseInt(VatTypeOrder,10))){
                    VatTypeOrder = parseInt(VatTypeOrder,10);
                }else {
                    VatTypeOrder = 0;
                }

                if(!isNaN(parseInt(SectionalTypeOrder,10))){
                    SectionalTypeOrder = parseInt(SectionalTypeOrder,10);
                } else {
                    SectionalTypeOrder = 0;
                }

                return Register + '_' + VatTypeOrder + '_' + SectionalTypeOrder + '_' + SubSection + '_' + isReverseCharge + '_' + isMoss + '_' + isElectronic + '_' + name;
            });

            var tableSectionalIdList = [];
            var AddictedSectionalsRecords = _.map(SectionalsRecords, function (SectionalsRecord) {

                var mappedObject = JSON.parse(JSON.stringify(SectionalsRecord));
                var sectionalId = parseInt(SectionalsRecord.id);
                var sectionalTypeId = parseInt(SectionalsRecord.custrecord_clu_il_sectionals_type);

                var newSectionalMaskConfig = null;
                newSectionalMaskConfig = findNewSectionalConfig(sectionalId, CurrentConfig);

                if (newSectionalMaskConfig) {
                    mappedObject.sectionalMaskConfig = newSectionalMaskConfig;
                } else {
                    mappedObject.sectionalMaskConfig = getOldSectionalConfig(sectionalTypeId, CurrentConfig);
                    mappedObject.sectionalMaskConfig.sectionalTypeId = sectionalTypeId;
                    mappedObject.sectionalMaskConfig.sectionalId = sectionalId;
                }

                tableSectionalIdList.push(sectionalId);
                return mappedObject;
            });

            var TemplateAdditionalRecords = getTemplateAdditionalRecords(SubsidiaryId, solarYear);

            var SectionalsRecordsWithRelatedRecords = _.map(AddictedSectionalsRecords, function (AddictedSectionalsRecord) {
                var mappedObject = JSON.parse(JSON.stringify(AddictedSectionalsRecord));

                var SectionalId = mappedObject.id;

                var SectionalsGapsCount = 0;
                if (typeof TemplateAdditionalRecords.SectionalsGaps_GrpById[SectionalId] != 'undefined') {
                    SectionalsGapsCount = TemplateAdditionalRecords.SectionalsGaps_GrpById[SectionalId].length;
                }

                var SectionalsErrorCount = 0;
                if (typeof TemplateAdditionalRecords.SectionalsErrors_GrpById[SectionalId] != 'undefined') {
                    SectionalsErrorCount = TemplateAdditionalRecords.SectionalsErrors_GrpById[SectionalId][0].internalid;
                }

                var SectionalsFakeErrorCount = 0;
                if (typeof TemplateAdditionalRecords.SectionalsRegistersErrors_GrpById[SectionalId] != 'undefined') {
                    SectionalsFakeErrorCount = TemplateAdditionalRecords.SectionalsRegistersErrors_GrpById[SectionalId].length;
                }

                var SectionalsMaxs = 0;
                var SectionalsStartFrom = 0;
                var NumberTransactions = 0;
                if (typeof TemplateAdditionalRecords.SectionalsMaxCounters_GrpById[SectionalId] != 'undefined') {
                    SectionalsMaxs = TemplateAdditionalRecords.SectionalsMaxCounters_GrpById[SectionalId][0].custrecord_il_seqnumb_counter;
                    SectionalsStartFrom = TemplateAdditionalRecords.SectionalsMaxCounters_GrpById[SectionalId][0].CUSTRECORD_IL_SEQNUMB_REAL_SECTIONAL_custrecord_clu_il_startfrom;
                    NumberTransactions = TemplateAdditionalRecords.SectionalsMaxCounters_GrpById[SectionalId][0].internalid;
                }

                mappedObject.SectionalsGapsCount = SectionalsGapsCount;
                mappedObject.SectionalsErrorCount = SectionalsErrorCount;
                mappedObject.SectionalsMaxs = SectionalsMaxs;
                mappedObject.NumberTransactions = NumberTransactions;
                mappedObject.SectionalsStartFrom = SectionalsStartFrom;
                mappedObject.SectionalsFakeErrorCount = SectionalsFakeErrorCount;

                var SectionalIsIntact = true;

                var SectionalsGapsCount_N = 0;
                var SectionalsErrorCountCount_N = 0;
                var SectionalsMaxs_N = 0;
                var SectionalsNumberTransactions_N = 0;
                var SectionalsStartFrom_N = 0;

                if (!isNaN(parseInt(SectionalsGapsCount, 10))) {
                    SectionalsGapsCount_N = parseInt(SectionalsGapsCount, 10);
                }

                if (!isNaN(parseInt(SectionalsErrorCount, 10))) {
                    SectionalsErrorCountCount_N = parseInt(SectionalsErrorCount, 10);
                }

                if (!isNaN(parseInt(SectionalsMaxs, 10))) {
                    SectionalsMaxs_N = parseInt(SectionalsMaxs, 10);
                }

                if (!isNaN(parseInt(NumberTransactions, 10))) {
                    SectionalsNumberTransactions_N = parseInt(NumberTransactions, 10);
                }

                if (!isNaN(parseInt(SectionalsStartFrom, 10))) {
                    SectionalsStartFrom_N = parseInt(SectionalsStartFrom, 10);
                }

                if ((SectionalsStartFrom_N + SectionalsNumberTransactions_N + SectionalsGapsCount_N + SectionalsErrorCountCount_N) != SectionalsMaxs_N) {
                    SectionalIsIntact = false;
                }

                if (SectionalsNumberTransactions_N == 0){
                    SectionalIsIntact = true;
                }

                mappedObject.SectionalIsIntact = SectionalIsIntact;

                return mappedObject;
            });

            var SectionalsRecordsWithRelatedRecords_GrpBySectId = _.groupBy(SectionalsRecordsWithRelatedRecords, function (SectionalsRecordsWithRelatedRecord) {
                return SectionalsRecordsWithRelatedRecord.id
            });

            var SectionalsRecordsWithRelatedRecords_GrpByRegisterId = _.groupBy(SectionalsRecordsWithRelatedRecords, function (SectionalsRecordsWithRelatedRecord) {
                return SectionalsRecordsWithRelatedRecord.custrecord_clu_il_sectional_registers
            });

            // nlapiLogExecution('DEBUG', 'IL_config_numbering AddictedSectionalsRecords', 'AddictedSectionalsRecords: ' + JSON.stringify(AddictedSectionalsRecords));
            // nlapiLogExecution('DEBUG', 'IL_config_numbering AddictedSectionalsRecords', 'tableSectionalList: ' + JSON.stringify(tableSectionalIdList));

            var Sectional_editLink = nlapiResolveURL('RECORD', 'customrecord_il_seqnum_sectionals', 1, 'EDIT');
            var Sectional_newLink = nlapiResolveURL('RECORD', 'customrecord_il_seqnum_sectionals', null, null);

            var ViewData = {};
            ViewData = JSON.parse(JSON.stringify(Dictionary));

            ViewData.SizeForPreview = 20;
            ViewData.SizeForSeparator = 2;
            ViewData.SizeForPrefixSuffix = 10;
            ViewData.allSectionalRowColspan_1 = (debugMode ? 7 : 7);
            ViewData.allSectionalRowColspan_2 = (debugMode ? 2 : 1);
            ViewData.FontForInputTxt = 'font-size: 11px';

            ViewData.FontForTxt = 'font-size: 10px';

            ViewData.isCluUser = false;
            var UserEmail = nlapiGetContext().getEmail();
            if (UserEmail) {
                if (UserEmail.indexOf('@clustin.com') > -1) {
                    ViewData.isCluUser = true;
                }
            }


            ViewData.debugMode = debugMode;

            ViewData.referrerRecordId = referrerRecordId;

            var VerydebugMode = request.getParameter('VerydebugMode');

            if (VerydebugMode) {
                VerydebugMode = true;
            }
            ViewData.VerydebugMode = VerydebugMode;

            ViewData.showSectionals = false;
            ViewData.showSubSectionals = false;
            ViewData.showRegister = false;
            ViewData.showBackRegLink = false;
            ViewData.showManageSubsectional = false;

            var mode = request.getParameter('mode');

            nlapiLogExecution('AUDIT', 'IL_config_numbering mode', 'mode: ' + mode);

            var IsSectionalManagement = false;

            var SuiTitle = Dictionary.pageTitle;

            if (mode) {
                if (mode == 'manreg') {

                    nlapiLogExecution('AUDIT', 'IL_config_numbering mode', 'managing register');

                    ViewData.showSectionals = false;
                    ViewData.showSubSectionals = false;
                    ViewData.showRegister = true;
                    ViewData.showBackRegLink = false;
                    ViewData.showManageSubsectional = false;

                    SuiTitle = Dictionary.pageTitleRegisters;
                } else {
                    if (mode == 'mansec') {

                        nlapiLogExecution('AUDIT', 'IL_config_numbering mode', 'understanding if manage sectionals');

                        var registerId = request.getParameter('regid');

                        nlapiLogExecution('AUDIT', 'IL_config_numbering mode', 'registerId: ' + registerId);

                        if (registerId) {

                            nlapiLogExecution('AUDIT', 'IL_config_numbering mode', 'managing sectionals');

                            SectionalsRecordsWithRelatedRecords = _.filter(SectionalsRecordsWithRelatedRecords, function (SectionalsRecord) {
                                return SectionalsRecord.custrecord_clu_il_sectional_registers == registerId;
                            });

                            ViewData.showSectionals = true;
                            ViewData.showSubSectionals = false;
                            ViewData.showRegister = false;

                            ViewData.showBackRegLink = true;
                            ViewData.showManageSubsectional = true;

                            IsSectionalManagement = true;

                            SuiTitle = Dictionary.pageTitleSectionals;
                        } else {

                            nlapiLogExecution('AUDIT', 'IL_config_numbering mode', 'defaulting to registers management (no register ID)');

                            ViewData.showSectionals = false;
                            ViewData.showSubSectionals = false;
                            ViewData.showRegister = true;

                            ViewData.showBackRegLink = false;
                            ViewData.showManageSubsectional = false;
                        }


                    } else {
                        if (mode == 'mansub') {

                            nlapiLogExecution('AUDIT', 'IL_config_numbering mode', 'understanding if manage sub sectionals');

                            var registerId = request.getParameter('regid');

                            nlapiLogExecution('AUDIT', 'IL_config_numbering mode', 'registerId: ' + registerId);

                            if (registerId) {
                                nlapiLogExecution('AUDIT', 'IL_config_numbering mode', 'managing sub sectionals');

                                //custrecord_clu_il_subsec_dim_avail_regis
                                TemplateAdditionalRecords.SubSectionals = _.filter(TemplateAdditionalRecords.SubSectionals, function (SubSectional) {

                                    var AvailableForRegisterStr = SubSectional.custrecord_clu_il_subsec_dim_avail_regis;

                                    var AvailableForRegister = getValuesArrayFromMultiselectString(AvailableForRegisterStr)

                                    return AvailableForRegister.indexOf(registerId) > -1;
                                });

                                ViewData.showSectionals = false;
                                ViewData.showSubSectionals = true;
                                ViewData.showRegister = false;

                                ViewData.showBackRegLink = true;
                                ViewData.showManageSubsectional = false;

                                SuiTitle = Dictionary.pageTitleSubSec;
                            } else {
                                nlapiLogExecution('AUDIT', 'IL_config_numbering mode', 'defaulting to registers management (sub sectional management dont have reg id)');

                                ViewData.showSectionals = false;
                                ViewData.showSubSectionals = false;
                                ViewData.showRegister = true;

                                ViewData.showBackRegLink = false;
                                ViewData.showManageSubsectional = false;
                            }

                        } else {

                            nlapiLogExecution('AUDIT', 'IL_config_numbering mode', 'defaulting to registers management (unknown mode)');

                            ViewData.showSectionals = false;
                            ViewData.showSubSectionals = false;
                            ViewData.showRegister = true;

                            ViewData.showBackRegLink = false;
                            ViewData.showManageSubsectional = false;
                        }
                    }
                }

            } else {

                nlapiLogExecution('AUDIT', 'IL_config_numbering mode', 'defaulting to registers management (dont have mode)');

                ViewData.showSectionals = false;
                ViewData.showSubSectionals = false;
                ViewData.showRegister = true;
            }

            nlapiLogExecution('AUDIT', 'IL_config_numbering mode', 'SubsidiaryId: ' + SubsidiaryId);

            // TODO_AR_NONOW
            if (isOW){
                var subsidiaryName = nlapiLookupField('subsidiary', SubsidiaryId, 'name');
            } else {
                var subsidiaryName = 'Parent Company';
            }


            var CustomForm = nlapiCreateForm('' + SuiTitle + ' - ' + subsidiaryName);//todo qui

            var backLink = nlapiResolveURL('RECORD', 'customrecord_clu_il_subsid_solaryear', referrerRecordId, 'EDIT');
            CustomForm.addButton('custpage_back', Dictionary.goBack, "location.href='" + backLink + "'");

            var HtmlGridField = CustomForm.addField('custpage_clu_il_htmlresults', 'inlinehtml', '', null, 'custpage_fldgrp_output');
            var fwConfigIdField = CustomForm.addField('custpage_clu_il_fw_conf_id', 'text', '', null, 'custpage_fldgrp_output');
            fwConfigIdField.setDisplayType("hidden");
            fwConfigIdField.setDefaultValue(ILConfig.IdRecord);
            CustomForm.setScript('customscript_clu_il_mng_numb_config');

            if (IsSectionalManagement) {

                CustomForm.addSubmitButton(Dictionary.saveConfig);

                CustomForm.addFieldGroup('custpage_fldgrp_cnfg_flds', Dictionary.fieldGroupConfigurazione);
                CustomForm.addFieldGroup('custpage_fldgrp_output', Dictionary.fieldGroupSezionali);

                var ConfigFld_InvcCreditMemoSameProgressive = CustomForm.addField('custpage_clu_il_config_invccreditmemosameprogressive', 'checkbox', Dictionary.InvcCreditMemoSameProgressive, null, 'custpage_fldgrp_cnfg_flds');

                ConfigFld_InvcCreditMemoSameProgressive.setDefaultValue(invcCreditMemoSameProgressiveDefaulValue);

                var tableSectionalListIdField = CustomForm.addField('custpage_clu_il_config_sectionalid_list', 'longtext');
                tableSectionalListIdField.setDisplayType("hidden");

                //array di id maschere utilizzato lato client in fase di salvataggio
                tableSectionalListIdField.setDefaultValue(JSON.stringify(tableSectionalIdList));

                var tableDataField = CustomForm.addField('custpage_mask_table_data_to_save', 'longtext');
                tableDataField.setDisplayType("hidden");
            }

            ViewData.ConfigLink = nlapiResolveURL('SUITELET', 'customscript_clu_il_manage_numb_conf', 'customdeploy_clu_il_manage_numb_conf', false);

            ViewData.Sectionals = SectionalsRecordsWithRelatedRecords;
            ViewData.CompleteSectionals = SectionalsRecordsWithRelatedRecords_GrpBySectId;
            ViewData.SectionalsRecordsWithRelatedRecords_GrpByRegisterId = SectionalsRecordsWithRelatedRecords_GrpByRegisterId;
            ViewData.Sectional_editLink = nlapiResolveURL('RECORD', 'customrecord_il_seqnum_sectionals', 1, 'EDIT');
            ViewData.Sectional_editLink = ViewData.Sectional_editLink.replace('&id=1', '').replace('id=1', '');
            ViewData.Sectional_newLink = nlapiResolveURL('RECORD', 'customrecord_il_seqnum_sectionals', null, null);

            ViewData.SubSectionals = TemplateAdditionalRecords.SubSectionals;
            ViewData.Dimension_editLink = nlapiResolveURL('RECORD', 'customrecord_clu_il_subsectional_dim', 1, 'EDIT');
            ViewData.Dimension_editLink = ViewData.Dimension_editLink.replace('&id=1', '').replace('id=1', '');
            ViewData.Dimension_newLink = nlapiResolveURL('RECORD', 'customrecord_clu_il_subsectional_dim', null, null);

            ViewData.Registers = TemplateAdditionalRecords.Registers;
            ViewData.Registers_editLink = nlapiResolveURL('RECORD', 'customrecord_clu_il_vatregisters', 1, 'EDIT');
            ViewData.Registers_editLink = ViewData.Registers_editLink.replace('&id=1', '').replace('id=1', '');
            ViewData.Registers_newLink = nlapiResolveURL('RECORD', 'customrecord_clu_il_vatregisters', null, null);

            ViewData.SectionalsGaps_GrpById = TemplateAdditionalRecords.SectionalsGaps_GrpById;
            ViewData.SectionalsErrors_GrpById = TemplateAdditionalRecords.SectionalsErrors_GrpById;
            ViewData.SectionalsMaxCounters_GrpById = TemplateAdditionalRecords.SectionalsMaxCounters_GrpById;

            ViewData.SubsidiaryId = SubsidiaryId;
            ViewData.solarYearId = referrerRecordId;
            ViewData.regid = request.getParameter('regid');
            ViewData.reg_name = '';

            if (ViewData.regid) {
                ViewData.Registers_IndexById = _.indexBy(TemplateAdditionalRecords.Registers, 'id');

                if (ViewData.Registers_IndexById[ViewData.regid]) {
                    ViewData.reg_name = ViewData.Registers_IndexById[ViewData.regid].name + ' register';
                }
            }

            var getMergedHtmlGridCompileFunction = _.template(CLU_TemplateProvider_v1.getTemplateFromName('IL_SectionalManagement.html'));
            HtmlGridField.setDefaultValue(getMergedHtmlGridCompileFunction({ViewData: ViewData}));

            response.writePage(CustomForm);
        }

        var getValuesArrayFromMultiselectString = function (multiselectValue) {

            var MultiselectValues = [];
            var PipeSplitString = String.fromCharCode(5);
            var CommaSplitString = ',';

            if (multiselectValue.indexOf(PipeSplitString) > -1 || multiselectValue.indexOf(CommaSplitString) > -1) {
                if (multiselectValue.indexOf(PipeSplitString) > -1) {
                    MultiselectValues = multiselectValue.split(PipeSplitString)
                } else {
                    MultiselectValues = multiselectValue.split(CommaSplitString)
                }
            } else {
                MultiselectValues.push(multiselectValue)
            }

            return MultiselectValues;
        };

        function getTemplateAdditionalRecords(SubsidiaryId, solarYear) {

            var SectionalsErrorsFilters = [];
            var SectionalsMaxCountersFilters = [];
            var RegistersFilters = [];
            var SubSectionalsFilters = [];
            var SectionalsRealErrorsFilters = [];
            var SectionalRegisterErrorsFilters = [];

            if (!AvoidAdditionalRecsFilters) {
                // DONE MultiselectVSSubsidiary register  SUB FILTER
                // DONE MultiselectVSSubsidiary subsectional SUB FILTER
                if (isOW) {
                    SectionalsErrorsFilters.push(new nlobjSearchFilter('custrecord_il_seqnumb_subsidiary', null, 'is', SubsidiaryId));
                    SectionalsMaxCountersFilters.push(new nlobjSearchFilter('custrecord_il_seqnumb_subsidiary', null, 'is', SubsidiaryId));
                    RegistersFilters.push(new nlobjSearchFilter('custrecord_clu_il_vatregisters_subs', null, 'is', SubsidiaryId));
                    SubSectionalsFilters.push(new nlobjSearchFilter('custrecord_clu_il_subsec_dim_avail_subs', null, 'is', SubsidiaryId));
                    SectionalRegisterErrorsFilters.push(new nlobjSearchFilter('subsidiary', null, 'anyOf', SubsidiaryId));
                }

                var SubsidiarySolarYear_Number = solarYear; // SubsidiarySolarYear

                SectionalsErrorsFilters.push(new nlobjSearchFilter('custrecord_il_seqnumb_fiscalyear', null, 'equalto', SubsidiarySolarYear_Number));
                SectionalsMaxCountersFilters.push(new nlobjSearchFilter('custrecord_il_seqnumb_fiscalyear', null, 'equalto', SubsidiarySolarYear_Number));
                SectionalsRealErrorsFilters.push(new nlobjSearchFilter('custbody_clu_il_tranyear', null, 'equalto', SubsidiarySolarYear_Number));
                SectionalRegisterErrorsFilters.push(new nlobjSearchFilter('custbody_clu_il_tranyear', null, 'equalto', SubsidiarySolarYear_Number));
            }

            var SectionalsGaps = _extractSubsidiarySectionalGaps(SubsidiarySolarYear_Number,null,null,SubsidiaryId, null,null, true);

            var SectionalsErrors = Search.getResults({
                ssid: 'customsearch_clu_il_seq_numb_errs_n',
                filters: SectionalsErrorsFilters
            });

            var SectionalRegisterErrors = Search.getResults({
                ssid: 'customsearch_clu_il_trans_witherrors_2',
                filters: SectionalRegisterErrorsFilters
            });

            // only the sequence numbers which refer a transaction can be defined as errors. In the other cases, the transaction has not been saved
            var TransactionWichReferErrors = Search.getResults({
                ssid: 'customsearch_clu_il_trans_witherrors',
                filters: SectionalsRealErrorsFilters
            });

            var TransactionWichReferErrors_GrpBySectionalId = _.groupBy(TransactionWichReferErrors, 'custbody_clu_il_sectional');

            var SectionalsRealErrors = {};
            _.each(SectionalsErrors , function(SectionalsError){

                var SectionalId = SectionalsError.custrecord_il_seqnumb_real_sectional;
                var realErrorNumber = 0;

                if (!isNaN(parseInt(SectionalsError.internalid, 10))){
                    realErrorNumber = parseInt(SectionalsError.internalid,10);
                }

                if (typeof TransactionWichReferErrors_GrpBySectionalId[SectionalId] != 'undefined'){
                    if (!isNaN(parseInt(TransactionWichReferErrors_GrpBySectionalId[SectionalId][0].internalid, 10))){
                        realErrorNumber = parseInt(TransactionWichReferErrors_GrpBySectionalId[SectionalId][0].internalid, 10);
                    }
                }

                SectionalsRealErrors[SectionalId] = [];
                SectionalsRealErrors[SectionalId].push(realErrorNumber)
            });

            // exclude orphan errors
            var SectionalsMaxCounters = Search.getResults({
                ssid: 'customsearch_clu_il_seq_numb_max_n',
                filters: SectionalsMaxCountersFilters
            });

            var Registers = Search.getResults({
                ssid: 'customsearch_clu_il_vat_registers',
                filters: RegistersFilters
            });

            var SubSectionals = Search.getResults({
                ssid: 'customsearch_clu_il_sectional_subdims',
                filters: SubSectionalsFilters
            });

            var SectionalsGaps_GrpById = _.groupBy(SectionalsGaps, function (SectionalsGap) {
                return SectionalsGap.custrecord_il_seqnumb_real_sectional
            });
            var SectionalsErrors_GrpById = _.groupBy(SectionalsRealErrors, function (SectionalsError) {
                return SectionalsError.custrecord_il_seqnumb_real_sectional
            });
            var SectionalsMaxCounters_GrpById = _.groupBy(SectionalsMaxCounters, function (SectionalsMaxCounter) {
                return SectionalsMaxCounter.custrecord_il_seqnumb_real_sectional
            });

            var SectionalsRegistersErrors_GrpById = _.groupBy(SectionalRegisterErrors, function (SectionalRegisterError) {
                return SectionalRegisterError.custbody_clu_il_sectional
            });

            // ID DEL SOLAR YEAR 46 BIG DATA FW CONF 21
            return {
                SectionalsGaps_GrpById: SectionalsGaps_GrpById,
                SectionalsErrors_GrpById: SectionalsErrors_GrpById,
                SectionalsMaxCounters_GrpById: SectionalsMaxCounters_GrpById,
                SectionalsRegistersErrors_GrpById: SectionalsRegistersErrors_GrpById,
                Registers: Registers,
                SubSectionals: SubSectionals
            }
        }

        function _drawErrorPage(Message, response) {

            var CustomForm = nlapiCreateForm(Dictionary.ErrorPageTitle);
            var custpage_htmlresults_errors = CustomForm.addField('custpage_htmlresults_errors', 'inlinehtml', '', null, null);

            custpage_htmlresults_errors.setDefaultValue('<B><span style="color: red">' + Message + '</span></B>');
            response.writePage(CustomForm);
        };

// TODO DEBITO GROSSO (funzioni duplicata)
        function findNewSectionalConfig(sectionalId, CurrentConfig) {
            var newConfig = null;

            if (typeof CurrentConfig['numberingConf'] != 'undefined') {
                if (typeof CurrentConfig['numberingConf'][sectionalId] != 'undefined') {
                    newConfig = CurrentConfig['numberingConf'][sectionalId][0];
                }
            }

            return newConfig;
        };

        // TODO_NEW_SECTTYPE OK
        function getOldSectionalConfig(sectionalTypeId, CurrentConfig) {

            var sectionalMaskConfig = 0;

            var inSectionalTypeId = 0;
            if (!isNaN(parseInt(sectionalTypeId))) {
                inSectionalTypeId = parseInt(sectionalTypeId);
            }

            switch (inSectionalTypeId) {
                case 21:
                case 1:
                    sectionalMaskConfig = _getSectionalOldConfig(CurrentConfig, "TranIDMask_Invoice", "TranProgLen_Invoice", "$Y$/$N$");
                    break;

                case 2:
                    sectionalMaskConfig = _getSectionalOldConfig(CurrentConfig, "TranIDMask_CreditMemo", "TranProgLen_CreditMemo", "$Y$/$N$");
                    break;

                case 22:
                case 3:
                    sectionalMaskConfig = _getSectionalOldConfig(CurrentConfig, "TranIDMask_eInvoice", "TranProgLen_eInvoice", "$Y$/$N$/E");
                    break;

                case 4:
                    sectionalMaskConfig = _getSectionalOldConfig(CurrentConfig, "TranIDMask_eCreditMemo", "TranProgLen_eCreditMemo", "$Y$/$N$/E");
                    break;

                case 5:
                    sectionalMaskConfig = _getSectionalOldConfig(CurrentConfig, "TranIDMask_vatMossInvoice", "TranProgLen_vatMossInvoice", "$Y$/$N$/MOSS");
                    break;

                case 6:
                    sectionalMaskConfig = _getSectionalOldConfig(CurrentConfig, "TranIDMask_vatMossCreditMemo", "TranProgLen_vatMossCreditMemo", "$Y$/$N$/MOSSS");
                    break;

                case 7:
                    sectionalMaskConfig = _getSectionalOldConfig(CurrentConfig, "TranIDMask_vatMossCashRefund", "TranProgLen_vatMossCashRefund", "$Y$/$N$/MOSS");
                    break;

                case 8:
                    sectionalMaskConfig = _getSectionalOldConfig(CurrentConfig, "RevCh_Invoice_TranIDMask_NazBill", "RevCh_Invoice_TranProgLen_NazBill", "$Y$/$N$/AU");
                    break;

                case 9:
                    sectionalMaskConfig = _getSectionalOldConfig(CurrentConfig, "TranIDMask_Bill", "TranProgLen_Bill", "$Y$/$N$");
                    break;

                case 10:
                    sectionalMaskConfig = _getSectionalOldConfig(CurrentConfig, "RevCh_TranIDMask_NazBill", "RevCh_TranProgLen_NazBill", "$Y$/$N$/RC");
                    break;

                case 11:
                    sectionalMaskConfig = _getSectionalOldConfig(CurrentConfig, "TranIDMask_ECBill", "TranProgLen_ECBill", "$Y$/$N$/UE");
                    break;

                case 12:
                    sectionalMaskConfig = _getSectionalOldConfig(CurrentConfig, "TranIDMask_NonECBill", "TranProgLen_NonECBill", "$Y$/$N$/AU");
                    break;

                case 13:
                    sectionalMaskConfig = _getSectionalOldConfig(CurrentConfig, "TranIDMask_DDT", "TranProgLen_DDT", "$Y$/$N$");
                    break;

                case 14:
                    sectionalMaskConfig = _getSectionalOldConfig(CurrentConfig, "TranIDMask_vatMossCashSales", "TranProgLen_vatMossCashSales", "$Y$/$N$/MOSS");
                    break;

                case 15:
                    sectionalMaskConfig = _getSectionalOldConfig(CurrentConfig, "", "", ""); //TODO gestire questo sezionale fittizio
                    break;

                case 16:
                    sectionalMaskConfig = _getSectionalOldConfig(CurrentConfig, "TranIDMask_ECBill", "TranProgLen_ECBill", "$Y$/$N$/UE");
                    break;

                case 17:
                    sectionalMaskConfig = _getSectionalOldConfig(CurrentConfig, "TranIDMask_NonECBill", "TranProgLen_NonECBill", "$Y$/$N$/AU");
                    break;

                default:
                    sectionalMaskConfig = {};
                    break;
            }

            return sectionalMaskConfig;
        };

        function _getSectionalOldConfig(CurrentConfig, tranIDMaskKey, tranProgLenKey, tranIDMaskDefaultValue) {

            var sectionalConfigMaskToReturn = {};
            sectionalConfigMaskToReturn.label = "";
            sectionalConfigMaskToReturn.prefix = "";
            sectionalConfigMaskToReturn.suffix = "";
            sectionalConfigMaskToReturn.layout = "";
            sectionalConfigMaskToReturn.numOfDigit = "";
            sectionalConfigMaskToReturn.separator = "";
            sectionalConfigMaskToReturn.techpreview = "";
            sectionalConfigMaskToReturn.current = "";
            sectionalConfigMaskToReturn.currentLen = "";
            sectionalConfigMaskToReturn.maskId = tranIDMaskKey;
            //verifico se ho il valore nei campi relativi alla vecchia numerazione
            if (typeof CurrentConfig[tranIDMaskKey] != 'undefined') {
                if (typeof CurrentConfig[tranIDMaskKey].value != 'undefined') {
                    sectionalConfigMaskToReturn.current = CurrentConfig[tranIDMaskKey].value;
                }
            }

            if (typeof CurrentConfig[tranProgLenKey] != 'undefined') {
                if (typeof CurrentConfig[tranProgLenKey].value != 'undefined') {
                    sectionalConfigMaskToReturn.currentLen = parseInt(CurrentConfig[tranProgLenKey].value);
                    sectionalConfigMaskToReturn.numOfDigit = parseInt(CurrentConfig[tranProgLenKey].value);
                }
            }

            if (!sectionalConfigMaskToReturn.current) {
                sectionalConfigMaskToReturn.current = tranIDMaskDefaultValue;
            }
            if (!sectionalConfigMaskToReturn.current) {
                sectionalConfigMaskToReturn.currentLen = 4; //4 valore default di numero cifre
                sectionalConfigMaskToReturn.numOfDigit = 4; //4 valore default di numero cifre
            }

            var decodedMask = decodePattern(sectionalConfigMaskToReturn.current);
            sectionalConfigMaskToReturn.prefix = decodedMask.prefix;
            sectionalConfigMaskToReturn.suffix = decodedMask.suffix;
            sectionalConfigMaskToReturn.layout = decodedMask.layout = "YN" ? 1 : 2;
            sectionalConfigMaskToReturn.separator = decodedMask.separator;

            return sectionalConfigMaskToReturn;
        };
        function decodePattern(pattern) {
            var indexY = pattern.indexOf('$Y$');
            var indexN = pattern.indexOf('$N$');
            var layout = indexN > indexY ? 'YN' : 'NY';
            var separator = pattern.substring(_.min([indexN, indexY]) + 3, _.max([indexN, indexY]));
            var prefix = pattern.split(separator)[0];
            var suffix = _.last(pattern.split(separator));
            prefix = (prefix != '$Y$' && prefix != '$N$') ? prefix : '';
            suffix = (suffix != '$Y$' && suffix != '$N$') ? suffix : '';
            return {
                layout: layout,
                separator: separator,
                prefix: prefix,
                suffix: suffix
            }
        }

// TODO DEBITO GROSSO (funzioni duplicata)
        return {
            drawSectionalConfig: _drawSectionalConfig
        }
    });

drawSectionalConfig = function (request, response) {
    return require('IL_config_numbering').drawSectionalConfig(request, response);
};