// -------------------------------------------------------------------------------
// source files tracked by: COMMIT="b695ad26a1f4abe677dab30754f1d06a53a42d04", TAG="b695ad26a1f4abe677dab30754f1d06a53a42d04"
//    C:\CLUSTIN\Projects\ExtLibraries\almond\0.3.1\almond.min.js
//    C:\CLUSTIN\Projects\ExtLibraries\underscore\1.8.3\underscore.min.js
//    C:\CLUSTIN\Projects\CLU_Libs\Logger\v1\SL_Log.js
//    C:\CLUSTIN\Projects\CLU_Libs\String\v1\SL_String.js
//    C:\CLUSTIN\Projects\CLU_Libs\Logger\v2\SL_Log.js
//    C:\CLUSTIN\Projects\CLU_Libs\SearchesNOAMD\v3\CLU_Searches_v3.js
//    units\Numbering\libraries\IAL_SectionalTypesEncoder.js
//    units\Numbering\libraries\IAL_SectionalMaxAndGaps.js
//    C:\CLUSTIN\Projects\CLU_Libs\Searches\v1\CLU_Searches.js
//    modules\CONFIG\modules\CONFIG_Model.js
//    C:\CLUSTIN\Projects\CLU_Libs\Searches\v3\CLU_Searches_v3.js
//    units\Numbering\modules\IAL_numbering.js
//    modules\USEREVENTS\modules\USEREVENTS_Model.js
//    units\VATRegister\modules\IL_VATSolarYears.js
//    units\Numbering\user_events\IL_Numbering.ue.js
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
nlapiLogExecution = _.wrap(nlapiLogExecution, function (fn) {
	var adjustedArgs = _.toArray(arguments).slice(1);
	adjustedArgs[1] += '';

	if (typeof adjustedArgs[2] != 'undefined' && typeof adjustedArgs[2] == 'string')
	{
		var chunk_msgs = adjustedArgs[2].match(/.{1,3999}/g);

		if (chunk_msgs){
			for (var i = 0; i < chunk_msgs.length; i++) {
				adjustedArgs[2] = chunk_msgs[i];
				fn.apply(this, adjustedArgs);
			}
		} else {
			nlapiLogExecution('ERROR', 'Avoiding wrong log', 'Avoiding wrong log');
		}

	}
	else
	{
		nlapiLogExecution('ERROR','nlapiLogExecution', 'Cannot log specified variable, type: ' + typeof adjustedArgs[2]);
	}

});

_LogJsonToFile2 = function (name, logstring, folderid, schedScriptHandler) {
	var LocalbEnableLogOnFile = false;

	if (typeof bEnableLogOnFile != 'undefined') {
		LocalbEnableLogOnFile = (bEnableLogOnFile == 'T')
	}

	try {
		if (LocalbEnableLogOnFile && (folderid > 0||folderid == -15)) {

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



var NSCountriesCodesCache = null;
var _getEncodedUniqueKey = function (options) {

	var EncodedUniqueKeyObj = {};
	var EncodedUniqueKey = 'ERROR_ENCODING';

	// TODO: rinominare concetto is Shipping Invoice con Is Delivery Note
	EncodedUniqueKeyObj.isShippingInvvoice = options.isShippingInvvoice?'SINV_T':'SINV_F';
	EncodedUniqueKeyObj.isEinvoice = options.isEinvoice?'EINV_T':'EINV_F';
	EncodedUniqueKeyObj.isMoss = options.isMoss?'MOSS_T':'MOSS_F';
	EncodedUniqueKeyObj.isPreviousYearVat = options.isPreviousYearVat?'PREV_T':'PREV_F';
	EncodedUniqueKeyObj.isPreviousMonthVat = options.isPreviousMonthVat?'PREVM_T':'PREVM_F';
	//EncodedUniqueKeyObj.isSuspendedVat = options.isSuspendedVat?'SUSP_T':'SUSP_F';
	EncodedUniqueKeyObj.ApplyToTranTypeId = options.ApplyToTranTypeId;
	EncodedUniqueKeyObj.ApplyToCountryId = options.ApplyToCountryId;
	EncodedUniqueKeyObj.ApplyToNSCountryId = options.ApplyToNSCountryId;
	EncodedUniqueKeyObj.isRchVat = options.isRchVat?'RCH_T':'RCH_F';
	EncodedUniqueKeyObj.getCountryFld = options.getCountryFld;

	var NSCountriesCodes = [];
	if (NSCountriesCodesCache){
		NSCountriesCodes = NSCountriesCodesCache;
	} else {
		NSCountriesCodes = getResults({
			ssid: 'customsearch_clu_il_fw_nscountrycodes'
		});

		NSCountriesCodesCache = NSCountriesCodes;
	}

	var NSCountriesCodes_indexBy = _.indexBy(NSCountriesCodes, function (NSCountriesCode) {
		return NSCountriesCode.custrecord_clu_fw10_1;
	});

	if (EncodedUniqueKeyObj.ApplyToCountryId){
		EncodedUniqueKeyObj.NSCountriesCodeISOCode = NSCountriesCodes_indexBy[EncodedUniqueKeyObj.ApplyToCountryId].custrecord_clu_fw10_2;
	} else {
		if (EncodedUniqueKeyObj.ApplyToNSCountryId){
			EncodedUniqueKeyObj.NSCountriesCodeISOCode = EncodedUniqueKeyObj.ApplyToNSCountryId;
		} else {
			EncodedUniqueKeyObj.NSCountriesCodeISOCode = 'IT'
		}
	}

	EncodedUniqueKey = EncodedUniqueKeyObj.ApplyToTranTypeId + '|'
		+ EncodedUniqueKeyObj.getCountryFld + EncodedUniqueKeyObj.NSCountriesCodeISOCode + '|'
		+ EncodedUniqueKeyObj.isRchVat + '|'
		+ EncodedUniqueKeyObj.isPreviousYearVat + '|'
		+ EncodedUniqueKeyObj.isPreviousMonthVat + '|'
		//+ EncodedUniqueKeyObj.isSuspendedVat + '|'
		+ EncodedUniqueKeyObj.isMoss + '|'
		+ EncodedUniqueKeyObj.isEinvoice + '|'
		+ EncodedUniqueKeyObj.isShippingInvvoice

	return EncodedUniqueKey;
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


define('IL_Numbering', ['module', 'CLU_Searches_v3'],
	function (module, Search) {

		var Global_maxTries = 45;
		var Global_maxTries_WithSameCounter = 40;
		var solveDupErrors = true;
		var _languageIsIT = function(){
			return nlapiGetContext().getPreference('LANGUAGE') == 'it_IT'
		};

		var getRandString = function(length, chars) {
			var mask = '';
			if (chars.indexOf('a') > -1) mask += 'abcdefghijklmnopqrstuvwxyz';
			if (chars.indexOf('A') > -1) mask += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
			if (chars.indexOf('#') > -1) mask += '0123456789';
			if (chars.indexOf('!') > -1) mask += '~`!@#$%^&*()_+-={}[]:";\'<>?,./|\\';
			var result = '';
			for (var i = length; i > 0; --i) result += mask[Math.round(Math.random() * (mask.length - 1))];
			return result;
		};

		var RandString = getRandString(6,'#A');

		var _getAndCreateSequenceNumber = function (options) {

			nlapiLogExecution('AUDIT',RandString +  ' _getAndCreateSequenceNumber', 'options: ' + JSON.stringify(options));

			if (typeof options.CurrentTranDate == 'undefined') {
				throw 'ENVSECT_001: Transaction Date is mandatory for get a new sequence number: ' + JSON.stringify(options);
			}

			if (typeof options.Subsidiary == 'undefined') {
				throw 'ENVSECT_002: Subsidiary is mandatory for get a new sequence number: ' + JSON.stringify(options);
			}

			if (typeof options.SectionalType == 'undefined') {
				throw 'ENVSECT_003: Sectional Type is mandatory for get a new sequence number: ' + JSON.stringify(options);
			}

			if (typeof options.SectionalId == 'undefined') {
				throw 'ENVSECT_004: Sectional is mandatory for get a new sequence number: ' + JSON.stringify(options);
			}

			if (typeof options.SequenceNumberLength == 'undefined') {
				throw 'CONFLNGT_001: The current sectional numbering is not configured; La numerazione del sezionale corrente non è configurata: ' + JSON.stringify(options);
			}

			if (typeof options.SequenceNumberPattern == 'undefined') {
				throw 'CONFPATT_001: The current sectional numbering is not configured; La numerazione del sezionale corrente non è configurata: ' + JSON.stringify(options);
			}

			if (typeof options.RecoverNumberingGap == 'undefined') {
				options.RecoverNumberingGap = true;
			}

			if (typeof options.maxTries == 'undefined') {
				options.maxTries = Global_maxTries;
			}

			if (typeof options.TransactionId == 'undefined') {
				options.TransactionId = null;
			}

			if (typeof options.createAsGap == 'undefined') {
				options.createAsGap = false
			}

			if (typeof options.forcedDocNum == 'undefined') {
				options.forcedDocNum = false
			}

			if (typeof options.CustomForm == 'undefined') {
				options.CustomForm = null;
			}

			if (typeof options.CustomForm_text == 'undefined') {
				options.CustomForm_text = null;
			}

			var SequenceNumber = _CreateNumberingSequenceRecord(options.Subsidiary, options.SectionalType, options.SectionalId, options.SequenceNumberLength, options.SequenceNumberPattern, options.CurrentTranDate, options.RecoverNumberingGap, options.maxTries, options.TransactionId, options.createAsGap, options.forcedDocNum, options.CustomForm, options.CustomForm_text);

			if (SequenceNumber) {

				if (SequenceNumber.RecoveredGap){
					nlapiLogExecution('AUDIT',RandString +  ' core gap sequence number', 'got GAP: ' + JSON.stringify(SequenceNumber));
				} else {
					nlapiLogExecution('AUDIT',RandString +  ' core gap sequence number', 'got Sequence Number: ' + JSON.stringify(SequenceNumber));
				}


				return SequenceNumber;
			} else {
				throw 'NUMBFATAL_001 IMPOSSIBILE GENERARE UN NUOVO NUMERO SEQUENZA. An error as occured tryng to issue a new sequence number from these options (probably used much than maxtries), : ' + JSON.stringify(options);
			}
		};

		var _getVatRelatedRecords = function (SubsidiaryId, options, inclusions, ExtSectionalTypeFilters) {

			var RegistersFilters = [];
			var SubSectionalsFilters = [];
			var SectionalsTypesFilters = [];
			var SectionalsFilters = [];

			var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');

			// DONE MultiselectVSSubsidiary register  SUB FILTER
			// DONE MultiselectVSSubsidiary subsectional SUB FILTER
			if (SubsidiaryId) {
				if (isOW) {
					RegistersFilters.push(new nlobjSearchFilter('custrecord_clu_il_vatregisters_subs', null, 'is', SubsidiaryId));
					SubSectionalsFilters.push(new nlobjSearchFilter('custrecord_clu_il_subsec_dim_avail_subs', null, 'is', SubsidiaryId));
					SectionalsFilters.push(new nlobjSearchFilter('custrecord_clu_il_sectionals_sub', null, 'is', SubsidiaryId));
				}
			}

			var Extract_Registers = false;
			var Extract_SubSectionals = false;
			var Extract_SectionalTypes = false;
			var Extract_SectionalTypesCountryFlds = false;
			var Extract_Sectionals = false;

			if (!inclusions) {
				Extract_Registers = true;
				Extract_SubSectionals = true;
				Extract_SectionalTypes = true;
				Extract_SectionalTypesCountryFlds = true;
				Extract_Sectionals = true;
			} else {
				if (typeof inclusions['customsearch_clu_il_vat_registers'] != 'undefined') {
					Extract_Registers = true;
				}

				if (typeof inclusions['customsearch_clu_il_sectional_subdims'] != 'undefined') {
					Extract_SubSectionals = true;
				}

				if (typeof inclusions['customsearch_clu_il_sequence_number_sect'] != 'undefined') {
					Extract_SectionalTypes = true;
				}

				if (typeof inclusions['customsearch_clu_il_countryfld_trantypes'] != 'undefined') {
					Extract_SectionalTypesCountryFlds = true;
				}

				if (typeof inclusions['customsearch_clu_il_vat_sectionals'] != 'undefined') {
					Extract_Sectionals = true;
				}
			}

			var PerformanceStartDate = new Date();
			var PerformanceStartDate_Extract_Registers = new Date();

			var Registers = [];
			if (Extract_Registers) {
				Registers = Search.getResults({
					ssid: 'customsearch_clu_il_vat_registers',
					filters: RegistersFilters
				});
			}

			nlapiLogExecution('AUDIT',RandString +  "Performance local getVatRecs", "Elapsed Extract_Registers: " + (new Date() - PerformanceStartDate_Extract_Registers));

			var PerformanceStartDate_Extract_SubSectionals = new Date();

			var SubSectionals = [];
			if (Extract_SubSectionals) {
				SubSectionals = Search.getResults({
					ssid: 'customsearch_clu_il_sectional_subdims',
					filters: SubSectionalsFilters
				});
			}

			nlapiLogExecution('AUDIT',RandString +  "Performance local ", "Elapsed Extract_SubSectionals: " + (new Date() - PerformanceStartDate_Extract_SubSectionals));


			var PerformanceStartDate_Extract_SectionalTypes = new Date();

			// Extract only sectional types of this transaction type
			// bef load / bef submit will use different filtering logics

			// Use other filters, as arguments, such as

			// RCH / EINVOICE / COUNrTY (as specified) for improve performance (bef submit)
			// Type

			// TODO_NEW_SECTTYPE OK
			var SectionalTypeFilters = [];
			if (options) {
				nlapiLogExecution('AUDIT',RandString +  "_getVatRelatedRecords", "Options is not null ");
				if (typeof options.InvECredMemosUseTheSameInvoice != 'undefined') {

					nlapiLogExecution('AUDIT',RandString +  "_getVatRelatedRecords", "InvECredMemosUseTheSameInvoice is not null ");

					if (options.InvECredMemosUseTheSameInvoice) {
						nlapiLogExecution('AUDIT',RandString +  "_getVatRelatedRecords", "Excluding merged sectional");
						SectionalTypeFilters.push(new nlobjSearchFilter('internalid', null, 'noneof', [1, 2]));
						SectionalTypeFilters.push(new nlobjSearchFilter('internalid', null, 'noneof', [3, 4]));
					} else {

						SectionalTypeFilters.push(new nlobjSearchFilter('internalid', null, 'noneof', [21]));
						SectionalTypeFilters.push(new nlobjSearchFilter('internalid', null, 'noneof', [22]));
						nlapiLogExecution('AUDIT',RandString +  "_getVatRelatedRecords", "Excluding single sectionals");
					}
				}
			}

			if (ExtSectionalTypeFilters) {
				nlapiLogExecution('AUDIT',RandString +  "Performance _getVatRelatedRecords", "ExtSectionalTypeFilters is not null, adding ext additional filters: " + JSON.stringify(ExtSectionalTypeFilters));

				if (ExtSectionalTypeFilters.tranType){

					nlapiLogExecution('AUDIT',RandString +  "Performance _getVatRelatedRecords", "Filtering Transaction type: " + JSON.stringify(ExtSectionalTypeFilters.tranType));
					//SectionalTypeFilters.push(new nlobjSearchFilter('custrecord_clu_il_secttype_trantype', null, 'anyof', ExtSectionalTypeFilters.tranType));
					SectionalTypeFilters.push(new nlobjSearchFilter('custrecord_clu_il_secttype_trantypes_clo', null, 'contains', '"nsTypeId":"'+ExtSectionalTypeFilters.tranType+'"'));
				}
			} else {
				nlapiLogExecution('AUDIT',RandString +  "_getVatRelatedRecords", "ExtSectionalTypeFilters is null");

			}

			nlapiLogExecution('AUDIT',RandString +  "Performance _getVatRelatedRecords", "SectionalTypeFilters: " +SectionalTypeFilters.length);

			var SectionalTypes = [];
			if (Extract_SectionalTypes) {
				SectionalTypes = Search.getResults({
					ssid: 'customsearch_clu_il_sequence_number_sect',
					filters: SectionalTypeFilters,
					cols:[{name:'custrecord_clu_il_secttype_prevmonthvat'}]
				});
			}

			nlapiLogExecution('AUDIT',RandString +  "_getVatRelatedRecords", "SectionalTypes: " + SectionalTypes.length);

			nlapiLogExecution('AUDIT',RandString +  "Performance local", "Elapsed PerformanceStartDate_Extract_SectionalTypes: " + (new Date() - PerformanceStartDate_Extract_SectionalTypes));


			var PerformanceStartDate_Extract_SectionalTypesCountryFlds = new Date();

			var SectionalTypesCountryFlds = [];
			if (Extract_SectionalTypesCountryFlds) {
				SectionalTypesCountryFlds = Search.getResults({
					ssid: 'customsearch_clu_il_countryfld_trantypes'
				});
			}

			nlapiLogExecution('AUDIT',RandString +  "Performance local", "Elapsed Extract_SectionalTypesCountryFlds: " + (new Date() - PerformanceStartDate_Extract_SectionalTypesCountryFlds));

			var PerformanceStartDate_Extract_Sectionals = new Date();

			var Sectionals = [];
			if (Extract_Sectionals) {

				Sectionals = Search.getResults({
					ssid: 'customsearch_clu_il_vat_sectionals',
					filters: SectionalsFilters
				});
			}

			nlapiLogExecution('AUDIT',RandString +  "Performance local", "Elapsed PerformanceStartDate_Extract_Sectionals: " + (new Date() - PerformanceStartDate_Extract_Sectionals));

			// ** Registers
			var PSD_Registers = new Date();
			var PerformanceStartDate_Tranpositions = new Date();
			var SubsidiariesRegisters = getSubsidiariesRegisters(Registers);
			var Registers_GrpBySubsidiaryId = _.groupBy(SubsidiariesRegisters, function (SubsidiariesRegister) {
				return SubsidiariesRegister.subsidiaryId;
			});
			_.each(Registers_GrpBySubsidiaryId, function (SubsidiaryRegisters, subsidiaryId) {

				var FoundDefault = false;
				_.each(SubsidiaryRegisters, function (SubsidiaryRegister) {
					if (SubsidiaryRegister.isDefault) {
						FoundDefault = true;
					}
				});

				if (!FoundDefault) {
					if (SubsidiaryRegisters.length > 0) {
						SubsidiaryRegisters[0].isDefault = true;
					}
				}

			});

			nlapiLogExecution('AUDIT',RandString +  "Performance local getVatRecs", "Elapsed PSD_Registers: " + (new Date() - PSD_Registers));

			var PSD_SubSectionals = new Date();
			// ** Sub Sectionals
			var SubsidiariesSubSectionals = getSubsidiariesSubSectionals(SubSectionals);
			var SubSectionals_GrpBySubsidiaryIdRegisterIdSectionalTypeId = _.groupBy(SubsidiariesSubSectionals, function (SubsidiariesSubSectional) {
				return SubsidiariesSubSectional.subsidiaryId + '_' + SubsidiariesSubSectional.registerId + '_' + SubsidiariesSubSectional.sectionalTypeId
			});
			var SubSectionals_GrpBySubsidiaryIdSectionalTypeId = _.groupBy(SubsidiariesSubSectionals, function (SubsidiariesSubSectional) {
				return SubsidiariesSubSectional.subsidiaryId + '_' + SubsidiariesSubSectional.sectionalTypeId
			});
			var SubSectionals_GrpBySubsidiaryId = _.groupBy(SubsidiariesSubSectionals, function (SubsidiariesSubSectional) {
				return SubsidiariesSubSectional.subsidiaryId
			});
			_.each(SubSectionals_GrpBySubsidiaryIdRegisterIdSectionalTypeId, function (SubsidiarySubSectionals, SubSectionalSubId_RegId_SectTypeId) {

				var FoundDefault = false;
				_.each(SubsidiarySubSectionals, function (SubsidiarySubSectional) {
					if (SubsidiarySubSectional.isDefault) {
						FoundDefault = true;
					}
				});

				if (!FoundDefault) {
					if (SubsidiarySubSectionals.length > 0) {
						SubsidiarySubSectionals[0].isDefault = true;
					}
				}

			});
			_.each(SubSectionals_GrpBySubsidiaryIdSectionalTypeId, function (SubsidiarySubSectionals, SubSectionalSubId_SectTypeId) {

				var FoundDefault = false;
				_.each(SubsidiarySubSectionals, function (SubsidiarySubSectional) {
					if (SubsidiarySubSectional.isDefault) {
						FoundDefault = true;
					}
				});

				if (!FoundDefault) {
					if (SubsidiarySubSectionals.length > 0) {
						SubsidiarySubSectionals[0].isDefault = true;
					}
				}

			});
			_.each(SubSectionals_GrpBySubsidiaryId, function (SubsidiarySubSectionals, SubSectionalSubId) {

				var FoundDefault = false;
				_.each(SubsidiarySubSectionals, function (SubsidiarySubSectional) {
					if (SubsidiarySubSectional.isDefault) {
						FoundDefault = true;
					}
				});

				if (!FoundDefault) {
					if (SubsidiarySubSectionals.length > 0) {
						SubsidiarySubSectionals[0].isDefault = true;
					}
				}

			});


			nlapiLogExecution('AUDIT',RandString +  "Performance local getVatRecs", "Elapsed PSD_SubSectionals: " + (new Date() - PSD_SubSectionals));

			// ** Sectional types

			var PSD_SectionalTypes = new Date();

			var SubsidiariesSectionalTypes = getSubsidiariesSectionalTypes(SectionalTypes);

			nlapiLogExecution('AUDIT',RandString +  "Performance local PSD_SectionalTypes", "Elapsed PSD_SectionalTypes: " + (new Date() - PSD_SectionalTypes));

			var PSD_SectionalTypesCountryFlds = new Date();

			var SubsidiariesSectionalTypesCountryFlds = getSubsidiariesSectionalTypesCountryFlds(SectionalTypesCountryFlds);

			nlapiLogExecution('AUDIT',RandString +  "Performance local getVatRecs", "Elapsed PSD_SectionalTypesCountryFlds: " + (new Date() - PSD_SectionalTypesCountryFlds));

			nlapiLogExecution('AUDIT',RandString +  "Performance local getVatRecs", "Elapsed PerformanceStartDate_Tranpositions: " + (new Date() - PerformanceStartDate_Tranpositions));
			nlapiLogExecution('AUDIT',RandString +  "Performance global getVatRecs", "Elapsed: " + (new Date() - PerformanceStartDate));

			var PerformanceStartDate_Indexing = new Date();

			var SectionalTypes_groupByNsTypeId = _.groupBy(SubsidiariesSectionalTypesCountryFlds, function (SubsidiariesSectionalTypeCountryFlds) {
				return SubsidiariesSectionalTypeCountryFlds.nsTypeId;
			});
			var SectionalTypes_groupByNsId = _.groupBy(SubsidiariesSectionalTypesCountryFlds, function (SubsidiariesSectionalTypeCountryFlds) {
				return SubsidiariesSectionalTypeCountryFlds.nsId;
			});

			var SectionalTypes_IndexById = _.indexBy(SubsidiariesSectionalTypes, function (SectionalType) {
				return SectionalType.id;
			});

			var SectionalTypes_GrpByEncodedUniqueKey = _.groupBy(SubsidiariesSectionalTypes, function (SectionalType) {
				return SectionalType.encodedUniqueKey;
			});

			// ** Sectionals
			var Sectionals_IndexBy_SubsidiaryId_Year_TypeId_RegisterId_SubSectionalId = _.indexBy(Sectionals, function (Sectional) {
				return Sectional.custrecord_clu_il_sectionals_sub + '_' + Sectional.custrecord_clu_il_sectionals_yearn + '_' + Sectional.custrecord_clu_il_sectionals_type + '_' + Sectional.custrecord_clu_il_sectional_registers + '_' + Sectional.custrecord_clu_il_sectionals_subsect;
			});
			var Sectionals_GrpBy_SubsidiaryId_Year_TypeId_RegisterId_SubSectionalId = _.groupBy(Sectionals, function (Sectional) {
				return Sectional.custrecord_clu_il_sectionals_sub + '_' + Sectional.custrecord_clu_il_sectionals_yearn + '_' + Sectional.custrecord_clu_il_sectionals_type + '_' + Sectional.custrecord_clu_il_sectional_registers + '_' + Sectional.custrecord_clu_il_sectionals_subsect;
			});
			var Sectionals_GrpBy_SubsidiaryId_Year_TypeId = _.groupBy(Sectionals, function (Sectional) {
				return Sectional.custrecord_clu_il_sectionals_sub + '_' + Sectional.custrecord_clu_il_sectionals_yearn + '_' + Sectional.custrecord_clu_il_sectionals_type;
			});
			var Sectionals_GrpBy_SubsidiaryId_Year_TypeId_RegisterId = _.groupBy(Sectionals, function (Sectional) {
				return Sectional.custrecord_clu_il_sectionals_sub + '_' + Sectional.custrecord_clu_il_sectionals_yearn + '_' + Sectional.custrecord_clu_il_sectionals_type + '_' + Sectional.custrecord_clu_il_sectional_registers
			});
			var Sectionals_GrpBy_SubsidiaryId_Year_TypeId_SubSectionalId = _.groupBy(Sectionals, function (Sectional) {
				return Sectional.custrecord_clu_il_sectionals_sub + '_' + Sectional.custrecord_clu_il_sectionals_yearn + '_' + Sectional.custrecord_clu_il_sectionals_type + '_' + Sectional.custrecord_clu_il_sectionals_subsect;
			});
			var Sectionals_IndexById = _.indexBy(Sectionals, 'id');

			nlapiLogExecution('AUDIT',RandString +  "Performance local getVatRecs", "Elapsed PerformanceStartDate_Indexing: " + (new Date() - PerformanceStartDate_Indexing));

			return {
				Registers: {
					Registers_GrpBySubsidiaryId: Registers_GrpBySubsidiaryId
				},
				SubSectionals: {
					SubSectionals_GrpBySubsidiaryIdRegisterIdSectionalTypeId: SubSectionals_GrpBySubsidiaryIdRegisterIdSectionalTypeId,
					SubSectionals_GrpBySubsidiaryIdSectionalTypeId: SubSectionals_GrpBySubsidiaryIdSectionalTypeId,
					SubSectionals_GrpBySubsidiaryId: SubSectionals_GrpBySubsidiaryId
				},
				SectionalTypes: {
					SectionalTypes_IndexById: SectionalTypes_IndexById,
					SectionalTypes_GrpByEncodedUniqueKey: SectionalTypes_GrpByEncodedUniqueKey,
					SectionalTypes_groupByNsTypeId: SectionalTypes_groupByNsTypeId,
					SectionalTypes_groupByNsId: SectionalTypes_groupByNsId
				},
				Sectionals: {
					Sectionals_IndexBy_SubsidiaryId_Year_TypeId_RegisterId_SubSectionalId: Sectionals_IndexBy_SubsidiaryId_Year_TypeId_RegisterId_SubSectionalId,
					Sectionals_GrpBy_SubsidiaryId_Year_TypeId_RegisterId_SubSectionalId: Sectionals_GrpBy_SubsidiaryId_Year_TypeId_RegisterId_SubSectionalId,
					Sectionals_GrpBy_SubsidiaryId_Year_TypeId_SubSectionalId: Sectionals_GrpBy_SubsidiaryId_Year_TypeId_SubSectionalId,
					Sectionals_GrpBy_SubsidiaryId_Year_TypeId_RegisterId: Sectionals_GrpBy_SubsidiaryId_Year_TypeId_RegisterId,
					Sectionals_GrpBy_SubsidiaryId_Year_TypeId: Sectionals_GrpBy_SubsidiaryId_Year_TypeId,
					Sectionals_IndexById: Sectionals_IndexById
				}
			}

		};

		// PRIVATE FUNCTIONS
		var getSubsidiariesSubSectionals = function (SubSectionals) {

			var SubsidiariesSubSectionals = [];

			_.each(SubSectionals, function (SubSectional) {
				var PSD_multyarr = new Date()

				var ApplyToSectionalTypesString = SubSectional.custrecord_clu_il_subsec_dim_applytype;
				var ApplyToSectionalTypes = getValuesArrayFromMultiselectString(ApplyToSectionalTypesString);

				var ApplyToRegistersString = SubSectional.custrecord_clu_il_subsec_dim_avail_regis;
				var ApplyToRegisters = getValuesArrayFromMultiselectString(ApplyToRegistersString);

				// DONE MultiselectVSSubsidiary subsectional GET SUB
				var ApplyToSubsidiariesString = SubSectional.custrecord_clu_il_subsec_dim_avail_subs;
				var ApplyToSubsidiaries = getValuesArrayFromMultiselectString(ApplyToSubsidiariesString);

				var isDefault = false;
				if (SubSectional.name) {
					if (SubSectional.name.toLowerCase() == 'default') {
						isDefault = true;
					}
				}

				_.each(ApplyToSubsidiaries, function (ApplyToSubsidiary) {
					_.each(ApplyToRegisters, function (ApplyToRegister) {
						_.each(ApplyToSectionalTypes, function (ApplyToSectionalType) {


							var ExtendedSubSectional = JSON.parse(JSON.stringify(SubSectional));

							deleteKeyIfExist(ExtendedSubSectional, 'custrecord_clu_il_subsec_dim_applytype');
							deleteKeyIfExist(ExtendedSubSectional, 'custrecord_clu_il_subsec_dim_avail_regis');
							// DONE MultiselectVSSubsidiary subsectional USELESS
							deleteKeyIfExist(ExtendedSubSectional, 'custrecord_clu_il_subsec_dim_avail_subs');
							deleteKeyIfExist(ExtendedSubSectional, 'custrecord_clu_il_subsec_dim_applytype_text');
							deleteKeyIfExist(ExtendedSubSectional, 'custrecord_clu_il_subsec_dim_avail_regis_text');
							// DONE MultiselectVSSubsidiary subsectional USELESS
							deleteKeyIfExist(ExtendedSubSectional, 'custrecord_clu_il_subsec_dim_avail_subs_text');

							ExtendedSubSectional.subsidiaryId = ApplyToSubsidiary;
							ExtendedSubSectional.registerId = ApplyToRegister;
							ExtendedSubSectional.sectionalTypeId = ApplyToSectionalType;

							ExtendedSubSectional.isDefault = isDefault;

							SubsidiariesSubSectionals.push(ExtendedSubSectional);
						});
					});
				});

			});

			return SubsidiariesSubSectionals;
		};

		var getSubsidiariesSectionalTypes = function (SectionalTypes) {

			var SubsidiariesSectionalTypes = [];

			_.each(SectionalTypes, function (SectionalType) {
				//debugger;
				var ApplyToCountries = getValuesArrayFromMultiselectString(SectionalType.CUSTRECORD_CLU_IL_SECTTYPE_RCH_TYPE_custrecord_clu_il_rchtype_allowedcountry);

				var ApplyToTranTypesCloneStr = SectionalType.custrecord_clu_il_secttype_trantypes_clo;
				var ApplyToTranTypes = [];
				if (ApplyToTranTypesCloneStr) ApplyToTranTypes = JSON.parse(ApplyToTranTypesCloneStr);

				SectionalType.isShippingInvvoice = SectionalType.custrecord_clu_il_secttype_shippinginv == 'T';
				SectionalType.isEinvoice = SectionalType.custrecord_clu_il_secttype_einvoice == 'T';
				SectionalType.isMoss = SectionalType.custrecord_clu_il_secttype_ismoss == 'T';
				SectionalType.isPreviousYearVat = SectionalType.custrecord_clu_il_secttype_prevyearvat == 'T';
				SectionalType.isPreviousMonthVat = SectionalType.custrecord_clu_il_secttype_prevmonthvat == 'T';
				SectionalType.isRchVat = SectionalType.custrecord_clu_il_secttype_applyrch == 'T';
				//SectionalType.isSuspendedVat = SectionalType.custrecord_clu_il_secttype_suspended == 'T'; // suspended as split payment
				SectionalType.getCountryFld = SectionalType.CUSTRECORD_CLU_IL_SECTTYPE_FLOW_custrecord_clu_il_acc_flows_countryfld;

				_.each(ApplyToTranTypes, function (ApplyToTranType) {

					var ClosuredApplyToTranType = ApplyToTranType;


					_.each(ApplyToCountries, function (ApplyToCountryId) {

						var PSD_EncodedUniqueKey = new Date();
						SectionalType.encodedUniqueKey = _getEncodedUniqueKey({
							isShippingInvvoice: SectionalType.isShippingInvvoice,
							isEinvoice: SectionalType.isEinvoice,
							isMoss: SectionalType.isMoss,
							isPreviousYearVat: SectionalType.isPreviousYearVat,
							isPreviousMonthVat: SectionalType.isPreviousMonthVat,
							//isSuspendedVat: SectionalType.isSuspendedVat,
							isRchVat: SectionalType.isRchVat,
							ApplyToTranTypeId: ApplyToTranType.nsTypeId,
							getCountryFld: SectionalType.getCountryFld,
							ApplyToCountryId: ApplyToCountryId
						});

						SectionalType.ApplyToTranTypeId = ApplyToTranType.nsTypeId;
						SectionalType.ApplyToCountryId = ApplyToCountryId;
						var ExtendedSubSectional = JSON.parse(JSON.stringify(SectionalType));

						deleteKeyIfExist(ExtendedSubSectional, 'custrecord_clu_il_secttype_trantypes_clo');
						deleteKeyIfExist(ExtendedSubSectional, 'CUSTRECORD_CLU_IL_SECTTYPE_RCH_TYPE_custrecord_clu_il_rchtype_allowedcountry');
						deleteKeyIfExist(ExtendedSubSectional, 'CUSTRECORD_CLU_IL_SECTTYPE_RCH_TYPE_custrecord_clu_il_rchtype_allowedcountry_text');
						deleteKeyIfExist(ExtendedSubSectional, 'custrecord_clu_il_secttype_shippinginv');
						deleteKeyIfExist(ExtendedSubSectional, 'custrecord_clu_il_secttype_einvoice');
						deleteKeyIfExist(ExtendedSubSectional, 'custrecord_clu_il_secttype_ismoss');
						deleteKeyIfExist(ExtendedSubSectional, 'custrecord_clu_il_secttype_prevyearvat');
						deleteKeyIfExist(ExtendedSubSectional, 'custrecord_clu_il_secttype_prevmonthvat');
						deleteKeyIfExist(ExtendedSubSectional, 'custrecord_clu_il_secttype_applyrch');
						deleteKeyIfExist(ExtendedSubSectional, 'custrecord_clu_il_secttype_suspended');

						SubsidiariesSectionalTypes.push(ExtendedSubSectional);
					});
				});
			});

			return SubsidiariesSectionalTypes;
		};

		var getSubsidiariesSectionalTypesCountryFlds = function (SectionalTypesCountryFlds) {

			var SubsidiariesSectionalTypesCountryFlds = [];

			_.each(SectionalTypesCountryFlds, function (SectionalTypeCountryFld) {
				var SectionalTypeCountryFldTranTypesStr = SectionalTypeCountryFld.custrecord_clu_il_secttype_trantypes_clo;
				var SectionalTypeCountryFldTranTypes = JSON.parse(SectionalTypeCountryFldTranTypesStr);

				_.each(SectionalTypeCountryFldTranTypes, function (SectionalTypeCountryFldTranType) {

					var ExtendedSectionalTypeCountryFld = JSON.parse(JSON.stringify(SectionalTypeCountryFld));

					// DONE MultiselectVSSubsidiary register  USELESS
					deleteKeyIfExist(ExtendedSectionalTypeCountryFld, 'custrecord_clu_il_vatregisters_subs');
					deleteKeyIfExist(ExtendedSectionalTypeCountryFld, 'custrecord_clu_il_vatregisters_subs_text');

					ExtendedSectionalTypeCountryFld.nsTypeId = SectionalTypeCountryFldTranType.nsTypeId;
					ExtendedSectionalTypeCountryFld.nsId = SectionalTypeCountryFldTranType.nsId;

					SubsidiariesSectionalTypesCountryFlds.push(ExtendedSectionalTypeCountryFld);
				});

			});

			return SubsidiariesSectionalTypesCountryFlds;
		};

		var getSubsidiariesRegisters = function (Registers) {

			var SubsidiariesRegisters = [];

			// DONE MultiselectVSSubsidiary register USELESS
			_.each(Registers, function (Register) {
				var RegisterEnabledSubsidiariesString = Register.custrecord_clu_il_vatregisters_subs;
				var RegisterEnabledSubsidiaries = getValuesArrayFromMultiselectString(RegisterEnabledSubsidiariesString)

				var isDefault = false;
				if (Register.name) {
					if (Register.name.toLowerCase() == 'default') {
						isDefault = true;
					}
				}

				_.each(RegisterEnabledSubsidiaries, function (RegisterEnabledSubsidiary) {

					var ExtendedRegister = JSON.parse(JSON.stringify(Register));

					// DONE MultiselectVSSubsidiary register USELESS
					deleteKeyIfExist(ExtendedRegister, 'custrecord_clu_il_vatregisters_subs');
					deleteKeyIfExist(ExtendedRegister, 'custrecord_clu_il_vatregisters_subs_text');

					ExtendedRegister.subsidiaryId = RegisterEnabledSubsidiary;
					ExtendedRegister.isDefault = isDefault;

					SubsidiariesRegisters.push(ExtendedRegister);
				});

			});

			return SubsidiariesRegisters;
		};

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

		var deleteKeyIfExist = function (Obj, key) {

			if (Obj && key) {
				if (typeof Obj[key] != 'undefined') {
					delete Obj[key];
				}
			}

		};

		var _CreateNumberingSequenceRecord = function (Subsidiary, SectionalTypeId, SectionalId, SequenceNumberLength, SequenceNumberPattern, CurrentTranDate, RecoverNumberingGap, maxTries, transactionId, createAsGap, forcedDocNum, customForm, customForm_text) {

			RecoverNumberingGap = false;

			SequenceNumberLength = parseInt(SequenceNumberLength, 10);

			var SolarYear = CurrentTranDate.getFullYear();
			nlapiLogExecution('AUDIT',RandString +  ' _getAndCreateSequenceNumber', 'SolarYear: ' + SolarYear);

			var isError = false;
			var incrementedNumber;

			// if tranid and forced document number are specified, it means which is a numbering recovering algorithm or external numbering
			// in this case we avoid any kind of recovering / fix locic in this sectional

			// DELETED THIS BLOCK SINCE VARIABLE IS ALWAYS FORCED AS FALSE (OLD MANAGEMENT)

			var tries = 0;
			var padincrementedNumber = 0;
			var LastNumber;

			var NewRec = nlapiCreateRecord('customrecord_il_seqnumb');

			var LastGeneratedCounter = 0;

			nlapiLogExecution('AUDIT',RandString +  "no ui sectional related forcedDocNum", "if forcedDocNum is specified: " + forcedDocNum + " avoiding to evaluate a new sequence number, trusting ext host");

			if (!forcedDocNum){

				do {
					// TODO_AR_NUMBERING REFACTORED
					// ISSUE DUPLICAZIONE
					var SectionalRegisterSrc = _extractSubsidiarySectionalMaxNumberDate(SolarYear, SectionalTypeId, SectionalId, Subsidiary);
					// DA QUI

					// A QUI

					var LastNumber;
					var SectionalRegister = {};
					var ShouldResetStartFromNumber = false;

					if (SectionalRegisterSrc.length == 0) {
						SectionalRegister.MAX_Counter = 0;
						SectionalRegister.MAX_Date = null;

						// TODO_AR_NUMBERING REFACTORED
						// modificare nome variabile e sovrascrivere lo 0 solo se la lookupfield parsIntata da come risultato un numero

						var StartFromNumberFromConfig = nlapiLookupField('customrecord_il_seqnum_sectionals', SectionalId, ['custrecord_clu_il_startfrom'])['custrecord_clu_il_startfrom'];

						var StartFromNumber = parseInt(StartFromNumberFromConfig,10);
						if (!isNaN(StartFromNumber)){

							if (StartFromNumber > 0){
								SectionalRegister.MAX_Counter = StartFromNumber;
								ShouldResetStartFromNumber = true;
								nlapiLogExecution('AUDIT',RandString +  ' NewSequenceNumber  _getAndCreateSequenceNumber', 'Using StartFromNumber: ' + StartFromNumber);
							}

						}

						nlapiLogExecution('AUDIT',RandString +  ' NewSequenceNumber  _getAndCreateSequenceNumber', 'SectionalRegister.MAX_Counter: ' + SectionalRegister.MAX_Counter);

						//
					}
					else {

						// TODO_AR_NUMBERING REFACTORED
						// questa parte non ha senso, il risultato può essere solo 0 oppure 1, quindi bisogna lanciare eccezione
						if (SectionalRegisterSrc.length != 1) {
							throw 'NUMBFATAL_002 IMPOSSIBILE GENERARE UN NUOVO NUMERO SEQUENZA, estratto più di un contatore per questo sezionale ' + SectionalId;
						}

						SectionalRegister.MAX_Counter = SectionalRegisterSrc[0].custrecord_il_seqnumb_counter;
						SectionalRegister.MAX_Date = SectionalRegisterSrc[0].custrecord_il_seqnumb_date;

					}

					var CurrentGeneratedCounter = parseInt(SectionalRegister.MAX_Counter, 10);

					nlapiLogExecution('AUDIT',RandString +  ' NewSequenceNumber _getAndCreateSequenceNumber', 'Checking if increment counter LastGeneratedCounter: ' + LastGeneratedCounter + ' CurrentGeneratedCounter: ' + CurrentGeneratedCounter);

					if (solveDupErrors){
						if (CurrentGeneratedCounter > 0) {
							if (LastGeneratedCounter == CurrentGeneratedCounter && (tries > Global_maxTries_WithSameCounter)) {
								//throw 'There is an error with the numbering engine, please, contact support'
								throw 'NUMBFATAL_005 IMPOSSIBILE GENERARE UN NUOVO NUMERO SEQUENZA, '+Global_maxTries_WithSameCounter+' tentativi con lo stesso contatore. An error as occured tryng to issue a new sequence number, Last Generated Counter: ' + LastGeneratedCounter;
							}
						}
					}

					LastGeneratedCounter = CurrentGeneratedCounter;

					nlapiLogExecution('AUDIT',RandString +  ' _getAndCreateSequenceNumber', '1 SectionalRegister: ' + JSON.stringify(SectionalRegister));

					var CurrentTransactionDateAsInteger = CurrentTranDate.getTime();

					var RecoveredGap = false;

					nlapiLogExecution('AUDIT',RandString +  ' core NewSequenceNumber _getAndCreateSequenceNumber', 'SectionalRegister.MAX_Date: ' + SectionalRegister.MAX_Date + 'createAsGap: ' + createAsGap);

					if (SectionalRegister.MAX_Date && !createAsGap) {

						if (_languageIsIT()) {
							var ErrorMessage = 'La data della transazione corrente (' + nlapiDateToString(CurrentTranDate) + ') è precedente alla data dell\' ultima transazione di questo sezionale (' + SectionalRegister.MAX_Date + '). SectionalTypeId ('+SectionalTypeId+') SectionalId ('+SectionalId+') ';
						} else {
							var ErrorMessage = 'The date of the current transaction (' + nlapiDateToString(CurrentTranDate) + ') is earlier that the date of the last sectional transaction (' + SectionalRegister.MAX_Date + '). SectionalTypeId ('+SectionalTypeId+') SectionalId ('+SectionalId+') ';
						}

						var Current_MAX_Date_AsInteger = nlapiStringToDate(SectionalRegister.MAX_Date).getTime();

						// TODO_AR_NUMBERING REFACTORED
						// sarebbe meglio migliorare questa condizione in quanto esegue la stessa cosa e il ramo è duplicato
						// si può migliorare parecchio
						if (CurrentTransactionDateAsInteger < Current_MAX_Date_AsInteger) {

							nlapiLogExecution('AUDIT',RandString +  ' core _getAndCreateSequenceNumber', 'Current date is minor or equal than last sectional sequence number date');

							if (RecoverNumberingGap){
								nlapiLogExecution('AUDIT',RandString +  ' core _getAndCreateSequenceNumber', 'RECOVERING GAP is enabled, extracting sectional gaps');

								var SubsidiarySectionalDateGaps = _extractSubsidiarySectionalGaps(SolarYear, SectionalTypeId, SectionalId, Subsidiary, CurrentTranDate);

								nlapiLogExecution('AUDIT',RandString +  ' core _getAndCreateSequenceNumber', 'buchi numerazione estratti: ' + SubsidiarySectionalDateGaps.length);

								if (SubsidiarySectionalDateGaps.length > 0) {

									nlapiLogExecution('AUDIT',RandString +  ' core _getAndCreateSequenceNumber', 'buco scelto: ' + JSON.stringify(SubsidiarySectionalDateGaps[0]));

									var RecoveredGapRecordId = SubsidiarySectionalDateGaps[0].id;
									var NewSequenceNumber = SubsidiarySectionalDateGaps[0].custrecord_il_seqnumb_label;

									RecoveredGap = true;

									return {
										SequenceNumberID: RecoveredGapRecordId,
										NewSequenceNumber: NewSequenceNumber,
										RecoveredGap: RecoveredGap
									};


								} else {

									if (CurrentTransactionDateAsInteger < Current_MAX_Date_AsInteger) {

										var ERRDATE1 = nlapiCreateError('ERRDATE1',ErrorMessage);
										throw ERRDATE1;
									}
								}


							} else {

								nlapiLogExecution('AUDIT',RandString +  ' core _getAndCreateSequenceNumber', 'SKIPPING RECOVERING GAP because gap recovering is not active, checking if current date is minor of last sectional date (if YES, throwing error, if NOT (equal) continuing');

								if (CurrentTransactionDateAsInteger < Current_MAX_Date_AsInteger) {
									nlapiLogExecution('AUDIT',RandString +  ' core _getAndCreateSequenceNumber', 'SKIPPING RECOVERING GAP because gap recovering is not active, checking if current date is minor of last sectional date (if YES, throwing error, if NOT (equal) continuing');
									var ERRDATE2 = nlapiCreateError('ERRDATE2',ErrorMessage);
									throw ERRDATE2;
								}

							}

						} else {
							nlapiLogExecution('AUDIT',RandString +  ' core _getAndCreateSequenceNumber', 'SKIPPING RECOVERING GAP because current date is greather than last document date');
						}

					} else {
						nlapiLogExecution('AUDIT',RandString +  ' core _getAndCreateSequenceNumber', 'SKIPPING RECOVERING GAP because create As Gap Requested' + createAsGap + ' or dont have sequence numbers max date ' + SectionalRegister.MAX_Date);
					}

					nlapiLogExecution('AUDIT',RandString +  ' _getAndCreateSequenceNumber', '2 SectionalRegister: ' + JSON.stringify(SectionalRegister));

					LastNumber = parseInt(SectionalRegister.MAX_Counter, 10);
					incrementedNumber = parseInt(LastNumber, 10) + 1;
					padincrementedNumber = _paddd(incrementedNumber, SequenceNumberLength);

					nlapiLogExecution('AUDIT',RandString +  ' NewSequenceNumber _getAndCreateSequenceNumber', 'SequenceNumberPattern: ' + SequenceNumberPattern);

					if (!SequenceNumberPattern) {
						nlapiLogExecution('ERROR',RandString +  ' NewSequenceNumber _getAndCreateSequenceNumber', 'Current sectional is not defined for what concern numbering process. Please contact support');
						throw 'Current sectional is not defined for what concern numbering process. Please contact support';
					} else {
						var NewSequenceNumber = SequenceNumberPattern.replace(/\$N\$/g, padincrementedNumber).replace(/\$Y\$/g, SolarYear);
					}

					//nlapiLogExecution('AUDIT',RandString +  ' NewSequenceNumber _getAndCreateSequenceNumber', 'NewSequenceNumber: ' + NewSequenceNumber);

					nlapiLogExecution('AUDIT',RandString +  ' core _getAndCreateSequenceNumber', ' createAsGap: ' + createAsGap
						+ ' LastGeneratedCounter' + LastGeneratedCounter+ ' CurrentGeneratedCounter' + CurrentGeneratedCounter
						+ ' LastNumber' + LastNumber+ ' incrementedNumber' + incrementedNumber+ ' padincrementedNumber' + padincrementedNumber+ ' NewSequenceNumber' + NewSequenceNumber);

					tries++;
					NewRec.setFieldValue('externalid', Subsidiary + '_' + SectionalId + '_' + NewSequenceNumber);
					NewRec.setFieldValue('custrecord_il_seqnumb_label', NewSequenceNumber);
					NewRec.setFieldValue('name', nlapiDateToString(CurrentTranDate) + ' ' + NewSequenceNumber);
					NewRec.setFieldValue('custrecord_il_seqnumb_counter', incrementedNumber);
					NewRec.setFieldValue('custrecord_il_seqnumb_subsidiary', Subsidiary);
					NewRec.setFieldValue('custrecord_il_seqnumb_date', CurrentTranDate);
					NewRec.setFieldValue('custrecord_il_seqnumb_sectional', SectionalTypeId);
					NewRec.setFieldValue('custrecord_il_seqnumb_real_sectional', SectionalId);
					NewRec.setFieldValue('custrecord_il_seqnumb_fiscalyear', SolarYear);
					NewRec.setFieldValue('custrecord_il_seqnumb_customformid', customForm);
					NewRec.setFieldValue('custrecord_il_seqnumb_customformname', customForm_text);

					nlapiLogExecution('AUDIT',RandString +  ' IL_BulkRenumbering NUMBDEBUG', 'transactionId: ' + transactionId + ' - createAsGap: ' + createAsGap);

					// TODO_AR_NUMBERING REFACTORED
					// togliere filtro su errore (ininfluente in quanto il field non sarà più default checked)
					if (transactionId) {
						NewRec.setFieldValue('custrecord_il_seqnumb_transaction', transactionId);
					}

					// TODO_AR_NUMBERING REFACTORED
					// togliere filtro su errore (ininfluente in quanto il field non sarà più default checked)
					if (createAsGap) {
						NewRec.setFieldValue('custrecord_il_seqnumb_is_hole', 'T');
					}

					try {

						nlapiLogExecution('AUDIT',RandString +  ' NewSequenceNumber _getAndCreateSequenceNumber', 'NewRec: ' + JSON.stringify(NewRec));

						var SequenceNumberID = nlapiSubmitRecord(NewRec);

						nlapiLogExecution('AUDIT',RandString +  ' _CreateNumberingSequenceRecord +++++++++++++++++', 'SequenceNumberID: ' + SequenceNumberID);

						isError = false;

					} catch (exc) {
						nlapiLogExecution('ERROR',RandString +  ' core ERROR _CreateNumberingSequenceRecord', 'exc: ' + exc.toString());

						var standardNsExcCodeIsDUP_EXTID = false;
						if (typeof exc.getCode != 'undefined') {
							if ('DUP_CSTM_RCRD_ENTRY' == exc.getCode()) {
								standardNsExcCodeIsDUP_EXTID = true;
							}
						}

						if (standardNsExcCodeIsDUP_EXTID || exc.toString().indexOf('DUP_CSTM_RCRD_ENTRY') > -1) {
							nlapiLogExecution('ERROR',RandString +  ' ERROR _CreateNumberingSequenceRecord', 'Preventing numbering duplication, tries: ' + (tries + 1) + '/' + maxTries);
							isError = true;
							NewRec = nlapiCreateRecord('customrecord_il_seqnumb');
						} else {
							nlapiLogExecution('ERROR',RandString +  ' ERROR _CreateNumberingSequenceRecord', 'An error as occurred (no duplication error code) : ' + (tries + 1) + '/' + maxTries);
							throw exc;
						}
					}
				} while (isError && (tries < maxTries));
			}
			else {
				// if numbering is external, we completely trust numbering (but we do not accept duplicates) and we just set record mandatories fields

				nlapiLogExecution('AUDIT',RandString +  "no ui sectional related forcedDocNum", "forcedDocNum is specified: " + forcedDocNum);

				nlapiLogExecution('AUDIT',RandString +  "no ui sectional related forcedDocNum", "numbering details: " + JSON.stringify({
					Subsidiary: Subsidiary,
					NewSequenceNumber: forcedDocNum,
					CurrentTranDate: CurrentTranDate,
					SectionalTypeId: SectionalTypeId,
					SectionalId: SectionalId,
					SolarYear: SolarYear
				}));

				NewRec.setFieldValue('externalid', Subsidiary + '_' + SectionalId + '_' + forcedDocNum);

				nlapiLogExecution('AUDIT',RandString +  "no ui sectional related forcedDocNum", "setting label as "  + forcedDocNum);

				NewRec.setFieldValue('custrecord_il_seqnumb_label', forcedDocNum);
				NewRec.setFieldValue('name', nlapiDateToString(CurrentTranDate) + ' ' + forcedDocNum);
				NewRec.setFieldValue('custrecord_il_seqnumb_counter', 0);
				NewRec.setFieldValue('custrecord_il_seqnumb_subsidiary', Subsidiary);
				NewRec.setFieldValue('custrecord_il_seqnumb_date', CurrentTranDate);
				NewRec.setFieldValue('custrecord_il_seqnumb_sectional', SectionalTypeId);
				NewRec.setFieldValue('custrecord_il_seqnumb_real_sectional', SectionalId);
				NewRec.setFieldValue('custrecord_il_seqnumb_fiscalyear', SolarYear);

				var SequenceNumberID = nlapiSubmitRecord(NewRec);

				var NewSequenceNumber = forcedDocNum;

				nlapiLogExecution('AUDIT', "no ui sectional related forcedDocNum", 'SequenceNumberID: ' + SequenceNumberID);
			}

			nlapiLogExecution('AUDIT',RandString +  ' maxTries _CreateNumberingSequenceRecord', 'Total tries ('+tries+') max tries: ' + maxTries);

			if (SequenceNumberID) {

				// resetting counter for start from
				if (ShouldResetStartFromNumber) {
					nlapiSubmitField('customrecord_il_seqnum_sectional', SectionalTypeId, ['custrecord_clu_il_secttype_startfrom'], 0);
				}

				return {
					SequenceNumberID: SequenceNumberID,
					NewSequenceNumber: NewSequenceNumber,
					RecoveredGap: RecoveredGap,
					incrementedNumber: incrementedNumber
				};
			} else {
				return null;
			}

		};

		var _paddd = function (n, width, z) {
			z = z || '0';
			n = n + '';
			return n.length >= width ? n : new Array(width - n.length + 1).join(z) + n;
		};

		return {
			getAndCreateSequenceNumber: _getAndCreateSequenceNumber,
			getVatRelatedRecords: _getVatRelatedRecords,
			extractSubsidiarySectionalMaxNumberDate: _extractSubsidiarySectionalMaxNumberDate
		};
	});

define('IL_UEManager', ['module'],
	function (module) {

		function _transactionIsIntact(otherFields, taxSummaryIsOk){


			if (nlapiGetRecordType() && nlapiGetRecordId()){
				var transactionIsCorrect = 'T';

				var fieldsDefinition = ['custbody_clu_il_ue_ended_ok'];

				if (!taxSummaryIsOk){
					transactionIsCorrect = 'F';
				}
				var fieldsValues = [transactionIsCorrect];
				if(otherFields) {
					for (var iCountOtherFields = 0; iCountOtherFields < otherFields.length; iCountOtherFields++) {
						var currentOtherField = otherFields[iCountOtherFields];

						fieldsDefinition.push(currentOtherField.fldId);
						fieldsValues.push(currentOtherField.fldValue);
					}
				}

				try {
					nlapiLogExecution("AUDIT", "IAL_NumberingUE _transactionIsIntact ", "setting transaction is intact");

					nlapiSubmitField(nlapiGetRecordType(), nlapiGetRecordId(), fieldsDefinition, fieldsValues);
				} catch (exc){
					nlapiLogExecution("ERROR", "IAL_NumberingUE _transactionIsIntact ", "an error has occurred setting transaction is intact: " + exc.toString());
				}

			}
		}

		function _transactionIsNotIntact(curentRecord){
			curentRecord.setFieldValue('custbody_clu_il_ue_ended_ok', 'F');
		}

		return {
			transactionIsIntact: _transactionIsIntact,
			transactionIsNotIntact: _transactionIsNotIntact
		}
	}
);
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


var bEnableLogOnFile = 'T';
var useAbsForVatAmounts = false;
var checkIfIsExcludedFromVAT = true;
var FilterBySectionalTypeIsEnabled = true;
var UseNewSignAlgorithmFotNotEurTransactions = true;
var changeSignAccordingToDeterminedSign = false;
var UseVatRelatedRecordsInPage = false;
var UseStandAloneShouldRun = false;
var DeleteGapWhenPossibleIsEnabled = false;
var isTestingAlertOutside = false;


define('IAL_NumberingUE', ['CLU_Searches_v1', 'IL_Config', 'IL_Numbering', 'IL_UEManager', 'IL_VATSolarYears'],
	function (search, IL_config, IL_Numbering, IL_UEManager, IL_VATSolarYears) {

		var EXCLUDE_IL_ONOTHER = 'custbody_clu_il43';
		var EXCLUDE_IL_ONCREATE = 'custbody_clu_il41';

		var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');
		var SubsidiaryIsManagedByIAL = false;

		function _beforeLoad(type, form, request) {
			nlapiLogExecution('AUDIT', 'beforeLoad', 'Begin, event: ' + type);

			var transactionType = nlapiGetRecordType();
			nlapiLogExecution("AUDIT", "IAL_NumberingUE beforeLoad ", "record type: " + transactionType);

			var CurrentTransactionDate = null;
			if (nlapiGetFieldValue('trandate')) {
				CurrentTransactionDate = nlapiGetFieldValue('trandate');
			}

			var helperField = form.getField("custbody_clu_il_numbhelper");

			// nlapiSetFieldValue('custbody_clu_il_numbhelper', test)

			// RIMOSSO FIELD DI HELP in TAB NUMERAZIONE
			// MEGLIO INFATTI CHE I PULSANTI SIANO SEMPRE VISIBILI IN ALTO
			//helperField.setDefaultValue('<link rel="stylesheet" href="https://maxcdn.bootstrapcdn.com/bootstrap/4.0.0/css/bootstrap.min.css">' +
			//    '<div style="margin-top: 10px;margin-bottom: 10px;color: #31708f;background-color: #d9edf7;padding: 10px 15px;border: 1px solid #bce8f1;margin-right: 20px;"><p><b>HELP</b></p><P><span id="CLU_NUMB_helper"></span></P></div>');


			_addHiddenFieldDataForClientTaxSumChecks(type, form);
			nlapiLogExecution("AUDIT", "IAL_NumberingUE beforeLoad  shouldIRunFromTransactionSrv", "going to check if shouldIRunFromTransactionSrv");
			var shouldIRunFromTransactionSrv = shouldIRunStandAlone(type);
			if (!shouldIRunFromTransactionSrv) {
				nlapiLogExecution("AUDIT", "IAL_NumberingUE beforeLoad  shouldIRunFromTransactionSrv", "returning, IAL should not run in this context ");
				return;
			}
			//aggiungo campo virtuale che verrà letto dal modulo reversecharge 2.0
			if(form) {
				nlapiLogExecution('AUDIT', 'IAL_NumberingUE beforeLoad  shouldIRunFromTransactionSrv', 'going to add field custpage_il_should_revch_and_numbering_module_run');
				var should_revch_and_numbering_modules_run = form.addField("custpage_il_should_revch_and_numbering_module_run", "checkbox");

				should_revch_and_numbering_modules_run.setDisplayType('hidden');
				should_revch_and_numbering_modules_run.setDefaultValue("T");
			}


			var transactionIsMemorized = nlapiGetFieldValue('memorized') == 'T';
			nlapiLogExecution("AUDIT", "IAL_NumberingUE beforeLoad memorized", "transactionIsMemorized: " + transactionIsMemorized + "memorized field value: " + nlapiGetFieldValue('memorized'));

			var PerformanceStartDate = new Date();
			if (type == 'view') {
				var TransactionIsApproved = transactionIsApproved();
				if (!TransactionIsApproved) {
					nlapiLogExecution('AUDIT', 'IAL_NumberingUE _afterSubmit coreNumb', 'TransactionIsApproved: ' + TransactionIsApproved);
					return;
				}
			}
			if (type == 'copy' || type == 'create' || type == 'edit') {

				if (type == 'copy' || type == 'create' || transactionIsMemorized){
					nlapiSetFieldValue('custbody_clu_il_register', '');
					nlapiSetFieldValue('custbody_clu_il_subsectional_dim', '');
					nlapiSetFieldValue('custbody_clu_il_sequence_numbersect', '');
					nlapiSetFieldValue('custbody_clu_il_sectional', '');
					nlapiSetFieldValue('custbody_clu_il_sequence_number', '');
					nlapiSetFieldValue('custbody_clu_il_sequence_gaprecovered', '');
					nlapiSetFieldValue('custbody_clu_il_sequence_number_gap', '');
					nlapiSetFieldValue('custbody_il_vat_forcedocnumber', '');
				}

				var sequenceNumberField = form.getField('custbody_clu_il_sequence_number');
				if(sequenceNumberField){
					sequenceNumberField.setDisplayType('disabled');
				}
				
				var uiMessageField = form.addField('custpage_clu_il_uimessage', 'inlinehtml', '');
				uiMessageField.setLayoutType('outsideabove');
				var uiMessageFieldHtmlValue = '<link rel="stylesheet" href="https://maxcdn.bootstrapcdn.com/bootstrap/4.0.0/css/bootstrap.min.css">' +
					'<div id="CLU_uiMessageField" style="color: black; padding: 2px; margin: 2px; display: none; width: 900px;display: inline-block;"></div>';
				uiMessageField.setDefaultValue(uiMessageFieldHtmlValue);
				
				var TransactionIsApproved = transactionIsApproved();
				if (!TransactionIsApproved) {
					nlapiLogExecution('AUDIT', 'IAL_NumberingUE _afterSubmit coreNumb', 'TransactionIsApproved: ' + TransactionIsApproved);
					return;
				}
				var BLConfig = null;

				nlapiLogExecution("AUDIT", "IAL_NumberingUE beforeLoad getIlConfigBL", "getting IL config");



				if (isOW) {
					var IdSubsidiary = nlapiGetFieldValue('subsidiary');
					if (!IdSubsidiary) {
						nlapiLogExecution("AUDIT", "IAL_NumberingUE beforeLoad getIlConfigBL", "returning, IAL should not run (dont have a sub id is a OW env) ");
						return;
					}


				} else {
					IdSubsidiary = 1;
				}

				BLConfig = getIlConfigBL(IdSubsidiary);

				nlapiLogExecution("AUDIT", "Performance local config beforeLoad", "Elapsed Config: " + (new Date() - PerformanceStartDate));

				var InvECredMemosUseTheSameInvoice = false;
				if (BLConfig) {
					if (BLConfig.ILConfig) {
						nlapiLogExecution("DEBUG", "Performance local config", "BLConfig.ILConfig: " + JSON.stringify(BLConfig.ILConfig));
						if (isOW) {
							if (BLConfig.ILConfig.SubsidiaryConfigValues) {
								if (BLConfig.ILConfig.SubsidiaryConfigValues.Tran_InvcCreditMemoSameProgressive) {
									if (BLConfig.ILConfig.SubsidiaryConfigValues.Tran_InvcCreditMemoSameProgressive.value) {
										InvECredMemosUseTheSameInvoice = BLConfig.ILConfig.SubsidiaryConfigValues.Tran_InvcCreditMemoSameProgressive.value == 'T'
									} else {
										nlapiLogExecution("AUDIT", "IAL_NumberingUE beforeLoad getIlConfigBL", "assuming which Tran_InvcCreditMemoSameProgressive is false, IAL should not run (BLConfig.ILConfig.SubsidiaryConfigValues.Tran_InvcCreditMemoSameProgressive.value is null) ");
									}
								} else {
									nlapiLogExecution("AUDIT", "IAL_NumberingUE beforeLoad getIlConfigBL", "assuming which Tran_InvcCreditMemoSameProgressive is false, IAL should not run (BLConfig.ILConfig.SubsidiaryConfigValues.Tran_InvcCreditMemoSameProgressive is null) ");
								}
							} else {
								nlapiLogExecution("AUDIT", "IAL_NumberingUE beforeLoad getIlConfigBL", "returning, IAL should not run (BLConfig.ILConfig.SubsidiaryConfigValues is null) ");
								return;
							}

						} else {
							if (BLConfig.ILConfig.BaseConfigValues) {
								if (BLConfig.ILConfig.BaseConfigValues.Tran_InvcCreditMemoSameProgressive) {
									if (BLConfig.ILConfig.BaseConfigValues.Tran_InvcCreditMemoSameProgressive.value) {
										InvECredMemosUseTheSameInvoice = BLConfig.ILConfig.BaseConfigValues.Tran_InvcCreditMemoSameProgressive.value == 'T'
									} else {
										nlapiLogExecution("ERROR", "IAL_NumberingUE beforeLoad getIlConfigBL", "assuming which Tran_InvcCreditMemoSameProgressive is false, IAL should not run (BLConfig.ILConfig.SubsidiaryConfigValues.Tran_InvcCreditMemoSameProgressive.value is null) ");
									}
								} else {
									nlapiLogExecution("ERROR", "IAL_NumberingUE beforeLoad getIlConfigBL", "assuming which Tran_InvcCreditMemoSameProgressive is false, IAL should not run (BLConfig.ILConfig.SubsidiaryConfigValues.Tran_InvcCreditMemoSameProgressive is null) ");
								}
							} else {
								nlapiLogExecution("AUDIT", "IAL_NumberingUE beforeLoad getIlConfigBL", "returning, IAL should not run (BLConfig.ILConfig.SubsidiaryConfigValues is null) ");
								return;
							}
						}





					} else {
						nlapiLogExecution("AUDIT", "IAL_NumberingUE beforeLoad getIlConfigBL", "returning, IAL should not run (BLConfig.ILConfig is null) ");
						return;
					}
				} else {
					nlapiLogExecution("AUDIT", "IAL_NumberingUE beforeLoad getIlConfigBL", "returning, IAL should not run (BLConfig is null) ");
					return;
				}

				nlapiLogExecution("DEBUG", "IAL_NumberingUE beforeLoad getIlConfigBL _getVatRelatedRecords", "InvECredMemosUseTheSameInvoice: " + InvECredMemosUseTheSameInvoice);


				if (UseVatRelatedRecordsInPage){
					var ExtSectionalTypeFilters = null;
					if (nlapiGetFieldValue('type') && FilterBySectionalTypeIsEnabled) {
						ExtSectionalTypeFilters = {};
						ExtSectionalTypeFilters.tranType = nlapiGetFieldValue('type');

					}

					var PerformanceStartDate_getVatRecs = new Date()
					var VatRelatedRecords = IL_Numbering.getVatRelatedRecords(nlapiGetFieldValue('subsidiary'), {
						InvECredMemosUseTheSameInvoice: InvECredMemosUseTheSameInvoice
					}, null, ExtSectionalTypeFilters);

					var currentSectional = nlapiGetFieldValue('custbody_clu_il_sectional');
					var currentSubSectional = nlapiGetFieldValue('custbody_clu_il_subsectional_dim');
					nlapiLogExecution('AUDIT', 'IAL_NumberingUE beforeLoad', 'currentSectional: ' + currentSectional + ', currentSubSectional: ' + currentSubSectional);

					// if(!currentSubSectional && currentSectional){
					//     if(typeof VatRelatedRecords.Sectionals.Sectionals_IndexById[currentSectional] != "undefined") {
					//         var subSectional = VatRelatedRecords.Sectionals.Sectionals_IndexById[currentSectional].custrecord_clu_il_sectionals_subsect;
					//         nlapiLogExecution('AUDIT', 'IAL_NumberingUE beforeLoad', 'VatRelatedRecords -> subSectional: ' + subSectional);
					//         if (subSectional) {
					//             nlapiSetFieldValue('custbody_clu_il_subsectional_dim', subSectional);
					//         }
					//     }
					// }
					nlapiLogExecution("AUDIT", "Performance local getVatRecs beforeLoad", "Elapsed getVatRecs: " + (new Date() - PerformanceStartDate_getVatRecs));

					var sectjsonmap = form.addField('custpage_clu_il_sectjsonmap', 'INLINEHTML', 'Sectionals Map');
					sectjsonmap.setDefaultValue(
						'<input type="hidden" id="CLU_VatRelatedRecords" value=\'' + JSON.stringify(VatRelatedRecords) + '\'>'
					);
				}

				var InvECredMemosUseTheSameInvoiceFld = form.addField('custpage_clu_il_invcredusethesamesectional', 'checkbox', '');
				InvECredMemosUseTheSameInvoiceFld.setDefaultValue(InvECredMemosUseTheSameInvoice?'T':'F');
				InvECredMemosUseTheSameInvoiceFld.setDisplayType('hidden');

				// since we use following data just for enable / disable dat validity and
				// show of gaps client side, we assume the current year (can change client side)
				// but since today is a deploy in QA day we cant improve a better logic with available time
				// preserving performances. For this reason, we assume which the working year is the one represented
				// from year of today time. This seems weirds, but is difficult which a company change this behavior (validations)
				// from an year to another.
				// SINCE
				// 1 This module (very strange) have the list method, but dos not allow multiple results.
				// 2 Clustin at the moment cant use modules client side
				// so it's at least a 1 day refactoring
				//
				var PresumedCurrentYear = new Date().getFullYear();

				nlapiLogExecution("AUDIT", "config beforeload", "IdSubsidiary: " + IdSubsidiary);


				if (IdSubsidiary){

					var IL_VATSolarYear = IL_VATSolarYears.get({
						solarYear: PresumedCurrentYear,
						subsidiaryId: IdSubsidiary
					});

					var validateDate = IL_VATSolarYear.validateDate;
					var checkGaps = IL_VATSolarYear.checkGaps;

				} else {
					var validateDate = true;
					var checkGaps = true;
				}

				nlapiLogExecution("AUDIT", "config beforeload", "validateDate: " + validateDate);
				nlapiLogExecution("AUDIT", "config beforeload", "checkGaps: " + checkGaps);


				var validateDateFld = form.addField('custpage_clu_il_chechdateisvalidonsave', 'checkbox', '');
				validateDateFld.setDefaultValue(validateDate?'T':'F');
				validateDateFld.setDisplayType('hidden');

				var checkGapsFld = form.addField('custpage_clu_il_checknumberinggaponsave', 'checkbox', '');
				checkGapsFld.setDefaultValue(checkGaps?'T':'F');
				checkGapsFld.setDisplayType('hidden');


			} else {
				nlapiLogExecution('AUDIT', 'IAL_NumberingUE beforeLoad', 'Event not managed, avoid to set numbering fields to defaults: ' + type);
			}

			var CurrentIALNumber = nlapiGetFieldValue('custbody_clu_il6');
			if (CurrentIALNumber) {
				nlapiLogExecution("AUDIT", "IAL_NumberingUE beforeLoad ", "returning, numbering is managed from old IAL: " + CurrentIALNumber);
				return;
			}

			//
			nlapiLogExecution('AUDIT', 'ui messaging', 'going to add virtual field, id: custpage_clu_il_uimessage');

			var TransactionIsInError = _manageTransactionIntegrity(type, form, request);
			nlapiLogExecution("AUDIT", "Performance global final beforeLoad", "final beforeLoad: " + (new Date() - PerformanceStartDate) + ' TransactionIsInError: ' + TransactionIsInError);

			nlapiLogExecution('AUDIT', 'IAL_NumberingUE beforeLoad', 'End Event: ' + type);
		};

		function _beforeSubmit(type) {
			nlapiLogExecution('AUDIT', 'IAL_NumberingUE beforeSubmit', 'Begin, event: ' + type);

			UseStandAloneShouldRun = true;
			if(nlapiGetFieldValue('custbody_clu_il_vatpostonpreviousmonth') == 'T'){
				UseStandAloneShouldRun = true;
			}
			if(nlapiGetFieldValue('custbody_clu_il_vatpostonpreviousyear') == 'T'){
				UseStandAloneShouldRun = true;
			}

			// MANAGING TAX SUMMARY XEDIT
			if (type == 'xedit') {
				_evaluateAndSaveTaxSummary_BaseAmounts_xedit(type);
			}
			// END MANAGING TAX SUMMARY XEDIT

			if (type != 'edit' && type != 'create' && type != 'delete' && type != 'ship') {
				nlapiLogExecution('AUDIT', 'IAL_NumberingUE beforeSubmit coreNumb', 'Returning, event not managed');
				return;
			}

			var StartEventTime = new Date();
			var OriginRecord = nlapiGetOldRecord();
			var GoingToSaveRecord = nlapiGetNewRecord();

			if (type == 'delete') {
				GoingToSaveRecord = nlapiGetOldRecord();
			}
			var CurrentRecordId = nlapiGetRecordId();
			var CurrentRecordType = nlapiGetRecordType();

			var CurrentRecordIdentifier = ' id: ' + CurrentRecordId + ' type: ' + CurrentRecordType;
			var TransactionIsApproved = false;

			var transactionType = nlapiGetRecordType();
			nlapiLogExecution("DEBUG", "IAL_NumberingUE beforeSubmit ", "record type: " + transactionType + ' CurrentRecordIdentifier: ' + CurrentRecordIdentifier);

			// MANAGING IAL SHOULD RUN
			var CurrentTransactionDate = null;

			if (GoingToSaveRecord) {
				CurrentTransactionDate = GoingToSaveRecord.getFieldValue('trandate');
			} else {
				if (OriginRecord) {
					CurrentTransactionDate = OriginRecord.getFieldValue('trandate');
				}
			}
			nlapiLogExecution("AUDIT", "IAL_NumberingUE beforeSubmit  coreNumb", "going to check if shouldIRunFromTransactionSrv");
			var shouldIRunFromTransactionSrv = shouldIRunStandAlone(type, 'beforeSubmit');
			if (!shouldIRunFromTransactionSrv && type != 'delete') {
				nlapiLogExecution("AUDIT", "IAL_NumberingUE beforeSubmit  shouldIRunFromTransactionSrv", "returning, IAL should not run in this context ");
				return;
			}

			var shouldIRun = IL_config.shouldIRunModule('NEW_NUMB', {tranDate: CurrentTransactionDate});
			if (!shouldIRun) {
				nlapiLogExecution("AUDIT", "IAL_NumberingUE beforeSubmit coreNumb", "returning, module is not active in this date: " + CurrentTransactionDate);
				return;
			}

			var CurrentIALNumber = null;
			if (GoingToSaveRecord) {
				CurrentIALNumber = GoingToSaveRecord.getFieldValue('custbody_clu_il6');
			}

			var CurrentOldIALNumber = null;
			if (OriginRecord) {
				CurrentOldIALNumber = OriginRecord.getFieldValue('custbody_clu_il6');
			}

			if (CurrentIALNumber || CurrentOldIALNumber) {
				nlapiLogExecution("DEBUG", "IAL_NumberingUE beforeSubmit coreNumb", "returning, numbering is managed from old IAL CurrentOldIALNumber " + CurrentOldIALNumber + ' CurrentIALNumber ' + CurrentIALNumber);
				return;
			}

			var transactionIsMemorized = GoingToSaveRecord.getFieldValue('memorized') == 'T';

			if (transactionIsMemorized){
				nlapiLogExecution("AUDIT", "IAL_NumberingUE beforeSubmit memorized coreNumb", "returning, transaction is memorized: " + transactionIsMemorized);
				return;
			}

			// BEGIN check if i need to return because transaction is not ready to be numbered
			if (type == 'edit') {

				nlapiLogExecution('AUDIT', 'IAL_NumberingUE beforeSubmit coreNumb', 'GoingToSaveRecord.getFieldValue(EXCLUDE_IL_ONOTHER: ' + GoingToSaveRecord.getFieldValue(EXCLUDE_IL_ONOTHER));


				if (GoingToSaveRecord.getFieldValue(EXCLUDE_IL_ONOTHER) == 'T') {
					nlapiLogExecution('AUDIT', 'IAL_NumberingUE beforeSubmit coreNumb', 'Returning, transaction is Excluded on other operation: (' + GoingToSaveRecord.getFieldValue(EXCLUDE_IL_ONOTHER) + ') - ' + CurrentRecordIdentifier + ' - ' + CurrentRecordIdentifier);
					return;
				}

				var TransactionWasApproved = transactionIsApproved(OriginRecord);
				var TransactionIsNowApproved = transactionIsApproved(GoingToSaveRecord);

				//var TransactionIsGoingToBeApproved = (!TransactionWasApproved && TransactionIsNowApproved);
				var TransactionIsGoingToBeApproved = TransactionIsNowApproved;

				if (!TransactionIsGoingToBeApproved) {
					nlapiLogExecution('AUDIT', 'IAL_NumberingUE beforeSubmit coreNumb', 'Returning,  (and setting Should RUN as NO) transaction has not been approved in this operation: TransactionWasApproved: ' + TransactionWasApproved + ' TransactionIsApproved: ' + TransactionIsNowApproved + ' - ' + CurrentRecordIdentifier);
					GoingToSaveRecord.setFieldValue('custpage_il_should_revch_and_numbering_module_run', 'F')

					return;
				}
				else {
					TransactionIsApproved = true;
				}

				if ('itemfulfillment' == nlapiGetRecordType()) {
					if (type == 'ship') {
						nlapiLogExecution('AUDIT', 'DDT IAL_NumberingUE beforeSubmit coreNumb', 'Type is ship, should number: ' + pickpackshipIsEnabled);
					} else {
						var pickpackshipIsEnabled = (nlapiGetContext().getFeature('pickpackship'));
						nlapiLogExecution('AUDIT', 'DDT IAL_NumberingUE beforeSubmit', 'pickpackshipIsEnabled: ' + pickpackshipIsEnabled);
						nlapiLogExecution('AUDIT', 'DDT IAL_NumberingUE beforeSubmit', 'shipstatus: ' + GoingToSaveRecord.getFieldValue('shipstatus'));
						if (pickpackshipIsEnabled && (GoingToSaveRecord.getFieldValue('shipstatus') != 'C')) {

							if (!GoingToSaveRecord.getFieldValue('shipstatus')) {
								nlapiLogExecution('AUDIT', 'IAL_NumberingUE beforeSubmit coreNumb', 'Avoiding Returning, DDT is not shipped but since i dont have the ship status is better to do not return: (' + GoingToSaveRecord.getFieldValue('shipstatus'));
							} else {
								nlapiLogExecution('AUDIT', 'IAL_NumberingUE beforeSubmit coreNumb', 'Returning, DDT is not shipped: (' + GoingToSaveRecord.getFieldValue('shipstatus'));
								return;
							}
						}
					}

				}
			}

			if (type == 'copy') {
				nlapiLogExecution('AUDIT', 'IAL_NumberingUE beforeSubmit', 'GoingToSaveRecord.getFieldValue(EXCLUDE_IL_ONCREATE: ' + GoingToSaveRecord.getFieldValue(EXCLUDE_IL_ONCREATE));

				if (GoingToSaveRecord.getFieldValue(EXCLUDE_IL_ONCREATE) == 'T') {
					nlapiLogExecution('AUDIT', 'IAL_NumberingUE beforeSubmit coreNumb', 'Returning, transaction is Excluded on create: (' + GoingToSaveRecord.getFieldValue(EXCLUDE_IL_ONCREATE) + ') - ' + CurrentRecordIdentifier);
					return;
				}
			}

			if (type == 'create' || type == 'copy') {
				TransactionIsApproved = transactionIsApproved(GoingToSaveRecord);

				if (!TransactionIsApproved) {
					nlapiLogExecution('AUDIT', 'IAL_NumberingUE beforeSubmit coreNumb', 'Returning, (and setting Should RUN as NO) transaction is not approved on creation: TransactionIsApproved: ' + TransactionIsApproved + ' - ' + CurrentRecordIdentifier);
					GoingToSaveRecord.setFieldValue('custpage_il_should_revch_and_numbering_module_run', 'F')
					return;
				}

				if ('itemfulfillment' == nlapiGetRecordType()) {
					var pickpackshipIsEnabled = (nlapiGetContext().getFeature('pickpackship'));
					nlapiLogExecution('AUDIT', 'DDT IAL_NumberingUE beforeSubmit', 'pickpackshipIsEnabled: ' + pickpackshipIsEnabled);
					nlapiLogExecution('AUDIT', 'DDT IAL_NumberingUE beforeSubmit', 'shipstatus: ' + GoingToSaveRecord.getFieldValue('shipstatus'));
					if (pickpackshipIsEnabled && (GoingToSaveRecord.getFieldValue('shipstatus') != 'C')) {

						if (!GoingToSaveRecord.getFieldValue('shipstatus')) {
							nlapiLogExecution('AUDIT', 'IAL_NumberingUE beforeSubmit coreNumb', 'Avoiding Returning, DDT is not shipped but since i dont have the ship status is better to do not return: (' + GoingToSaveRecord.getFieldValue('shipstatus'));
						} else {
							nlapiLogExecution('AUDIT', 'IAL_NumberingUE beforeSubmit coreNumb', 'Returning, DDT is not shipped: (' + GoingToSaveRecord.getFieldValue('shipstatus'));
							return;
						}
					}
				}
			}
			// END check if i need to return because transaction is not ready to be numbered

			var PerformanceStartDate = new Date()
			var PerformanceStartDate_getConfig = new Date()

			var StartConfigTime = new Date();
			var SetupComplete, CurrentSubsidiary;
			if (!isOW) {

				nlapiLogExecution('AUDIT', 'IAL_NumberingUE beforeSubmit coreNumb', 'Env is not OW, going to GetILSubsidiariesConfig');

				var ILBaseConfig = IL_config.GetILSubsidiariesConfig(true);

				CurrentSubsidiary = 1;
				nlapiLogExecution('AUDIT', 'IAL_NumberingUE beforeSubmit coreNumb', 'CurrentSubsidiary (nonOW): ' + CurrentSubsidiary);
				var ILConfig = ILBaseConfig[CurrentSubsidiary];

				SubsidiaryIsManagedByIAL = true;
				SetupComplete = ILBaseConfig[CurrentSubsidiary].SetupComplete;
			} else
			{

				nlapiLogExecution('AUDIT', 'IAL_NumberingUE beforeSubmit coreNumb', 'Env is not OW, going to GetILSubsidiariesConfig');

				var ILSubsidiariesConfig = IL_config.GetILSubsidiariesConfig(true);

				CurrentSubsidiary = GoingToSaveRecord.getFieldValue('subsidiary');

				var CurrentOldSubsidiary = '';
				if (OriginRecord) {
					CurrentOldSubsidiary = OriginRecord.getFieldValue('subsidiary');
				}

				nlapiLogExecution('AUDIT', 'IAL_NumberingUE beforeSubmit coreNumb', 'CurrentSubsidiary: ' + CurrentSubsidiary);

				if ((!CurrentSubsidiary) && (CurrentOldSubsidiary)) {
					nlapiLogExecution('AUDIT', 'IAL_NumberingUE beforeSubmit coreNumb', 'replacing CurrentSubsidiary with CurrentOldSubsidiary: ' + CurrentOldSubsidiary);
					CurrentSubsidiary = CurrentOldSubsidiary
				}

				if (!CurrentSubsidiary) {
					throw 'Impossibile determinare ID subsidiary' + CurrentSubsidiary + '. cannot understand subsidiary ID:  ' + CurrentSubsidiary
				}

				if (typeof ILSubsidiariesConfig[CurrentSubsidiary] != 'undefined') {
					var ILConfig = ILSubsidiariesConfig[CurrentSubsidiary];

					SubsidiaryIsManagedByIAL = true;
					SetupComplete = ILSubsidiariesConfig[CurrentSubsidiary].SetupComplete;
				} else {
					SubsidiaryIsManagedByIAL = false;
					SetupComplete = false;
				}
			}

			nlapiLogExecution("AUDIT", "Performance local getConfig", "Elapsed getConfig: " + (new Date() - PerformanceStartDate_getConfig));

			nlapiLogExecution('AUDIT', 'IAL_NumberingUE beforeSubmit coreNumb', 'SetupComplete: ' + SetupComplete + ' - SubsidiaryIsManagedByIAL: ' + SubsidiaryIsManagedByIAL);

			if (!SubsidiaryIsManagedByIAL) {
				nlapiLogExecution('AUDIT', 'IAL_NumberingUE beforeSubmit coreNumb', 'Returning, Subsidiary Is not Managed By IAL: ' + SubsidiaryIsManagedByIAL);
				return;
			}

			if (!SetupComplete) {
				nlapiLogExecution('AUDIT', 'IAL_NumberingUE beforeSubmit coreNumb', 'Returning, Setup is not Complete: ' + SetupComplete);
				return;
			}
			// END MANAGING IAL SHOULD RUN

			var PerformanceStartDate_taxSum = new Date();

			// MANAGING TAX SUMMARY
			if (type != 'delete') {
				_evaluateAndSaveTaxSummary_BaseAmounts(GoingToSaveRecord, type);
			}
			nlapiLogExecution("AUDIT", "Performance local taxSum", "Elapsed taxSum: " + (new Date() - PerformanceStartDate_taxSum));
			// END MANAGING TAX SUMMARY

			// MANAGING NUMBERING
			nlapiLogExecution("AUDIT", "IAL_NumberingUE beforeSubmit getIlConfigBL coreNumb", "getting IL config");

			var InvECredMemosUseTheSameInvoice = false;



			if (ILConfig) {
				if (isOW) {
					if (ILConfig.SubsidiaryConfigValues) {
						if (ILConfig.SubsidiaryConfigValues.Tran_InvcCreditMemoSameProgressive) {
							if (ILConfig.SubsidiaryConfigValues.Tran_InvcCreditMemoSameProgressive.value) {
								InvECredMemosUseTheSameInvoice = ILConfig.SubsidiaryConfigValues.Tran_InvcCreditMemoSameProgressive.value == 'T'
							} else {
								nlapiLogExecution("AUDIT", "IAL_NumberingUE beforeSubmit getIlConfigBL", "assuming which Tran_InvcCreditMemoSameProgressive is false, IAL should not run (ILConfig.SubsidiaryConfigValues.Tran_InvcCreditMemoSameProgressive.value is null) ");
							}
						} else {
							nlapiLogExecution("AUDIT", "IAL_NumberingUE beforeSubmit getIlConfigBL", "assuming which Tran_InvcCreditMemoSameProgressive is false, IAL should not run (ILConfig.SubsidiaryConfigValues.Tran_InvcCreditMemoSameProgressive is null) ");
						}
					} else {
						nlapiLogExecution("AUDIT", "IAL_NumberingUE beforeSubmit getIlConfigBL", "returning, IAL should not run (ILConfig.SubsidiaryConfigValues is null) ");
						return;
					}

				} else {
					if (ILConfig.BaseConfigValues) {
						if (ILConfig.BaseConfigValues.Tran_InvcCreditMemoSameProgressive) {
							if (ILConfig.BaseConfigValues.Tran_InvcCreditMemoSameProgressive.value) {
								InvECredMemosUseTheSameInvoice = ILConfig.BaseConfigValues.Tran_InvcCreditMemoSameProgressive.value == 'T'
							} else {
								nlapiLogExecution("ERROR", "IAL_NumberingUE beforeSubmit getIlConfigBL", "assuming which Tran_InvcCreditMemoSameProgressive is false, IAL should not run (ILConfig.SubsidiaryConfigValues.Tran_InvcCreditMemoSameProgressive.value is null) ");
							}
						} else {
							nlapiLogExecution("ERROR", "IAL_NumberingUE beforeSubmit getIlConfigBL", "assuming which Tran_InvcCreditMemoSameProgressive is false, IAL should not run (ILConfig.SubsidiaryConfigValues.Tran_InvcCreditMemoSameProgressive is null) ");
						}
					} else {
						nlapiLogExecution("AUDIT", "IAL_NumberingUE beforeSubmit getIlConfigBL", "returning, IAL should not run (ILConfig.SubsidiaryConfigValues is null) ");
						return;
					}
				}
			} else {
				nlapiLogExecution("ERROR", "IAL_NumberingUE beforeSubmit getIlConfigBL coreNumb", "returning, IAL should not run (ILConfig is null) ");
				return;
			}

			nlapiLogExecution("DEBUG", "IAL_NumberingUE beforeSubmit getIlConfigBL coreNumb", "InvECredMemosUseTheSameInvoice: " + InvECredMemosUseTheSameInvoice);

			nlapiLogExecution("AUDIT", " getVatRelatedRecords recType", "Using As Filter transaction type (type) " + GoingToSaveRecord.getFieldValue('type'));

			var ExtSectionalTypeFilters = null;
			if (GoingToSaveRecord.getFieldValue('type') && FilterBySectionalTypeIsEnabled) {
				ExtSectionalTypeFilters = {};
				ExtSectionalTypeFilters.tranType = [GoingToSaveRecord.getFieldValue('type')];
			}

			var SectionalType = GoingToSaveRecord.getFieldValue('custbody_clu_il_sequence_numbersect');//NumberingConfig.SectionalType;
			var SectionalType_Original = GoingToSaveRecord.getFieldValue('custbody_clu_il_sequence_numbersect');//NumberingConfig.SectionalType;
			var SectionalId = GoingToSaveRecord.getFieldValue('custbody_clu_il_sectional');
			var RegisterId = GoingToSaveRecord.getFieldValue('custbody_clu_il_register');
			var SubSectionalId = GoingToSaveRecord.getFieldValue('custbody_clu_il_subsectional_dim');

			var forcedDocNum = GoingToSaveRecord.getFieldValue('custbody_il_vat_forcedocnumber');

			nlapiLogExecution("AUDIT", "no ui sectional related forcedDocNum", "before submit SectionalType: " + SectionalType);
			nlapiLogExecution("AUDIT", "no ui sectional related forcedDocNum", "forcedDocNum: " + forcedDocNum);

			if (forcedDocNum && (!RegisterId || !SubSectionalId)) {
				nlapiLogExecution("ERROR", "no ui sectional related forcedDocNum", "requested a forcedDocNum (" + forcedDocNum + ") but dont have specified RegisterId (" + RegisterId + ") OR SubSectionalId (" + SubSectionalId + ")");
				return;
			}

			// non è stato specificato ne il tipo di sezionale ne il sezionale
			var SectionalType = null;
			if (!SectionalType || !SectionalId || !RegisterId || !SubSectionalId) {

				var PerformanceStartDate_vatRecs = new Date();
				var VatRelatedRecords = IL_Numbering.getVatRelatedRecords(GoingToSaveRecord.getFieldValue('subsidiary'), {InvECredMemosUseTheSameInvoice: InvECredMemosUseTheSameInvoice}, null, ExtSectionalTypeFilters);

				nlapiLogExecution("AUDIT", "Performance local getVatRecs", "Elapsed vatRecs: " + (new Date() - PerformanceStartDate_vatRecs));

				var SectionalTypes_IndexById = VatRelatedRecords.SectionalTypes.SectionalTypes_IndexById;

				var PerformanceStartDate_manageSectionalRelatedFields = new Date();

				nlapiLogExecution('AUDIT', 'no ui sectional related', 'missing sectional related fields');
				var SectionalRelatedIds = manageSectionalRelatedFields(VatRelatedRecords, GoingToSaveRecord);
				var isPreviousMonthVat = GoingToSaveRecord.getFieldValue('custbody_clu_il_vatpostonpreviousmonth') == 'T';
				if (!SectionalRelatedIds.SectionalTypeId){
					throw 'NUMBFATAL_004: cant retrieve a sectional type (ID='+SectionalRelatedIds.SectionalTypeId+') for this transaction.'
				} else {
					// TODO_AR_NUMBERING REFACTORED
					// aggiungere condizione di sectional type non vuoto altrimenti sarà sempre diverso da quello determinato

					//if (SectionalRelatedIds.SectionalTypeId != SectionalType_Original){
					if ((SectionalRelatedIds.SectionalTypeId != SectionalType_Original) && SectionalType_Original && !isPreviousMonthVat){
						throw 'NUMBFATAL_003: Specified Sectional type (ID='+SectionalType_Original+') is different than evaluated sectional type (ID='+SectionalRelatedIds.SectionalTypeId+')'
					}
				}


				nlapiLogExecution("AUDIT", "Performance local manageSectionalRelatedFields", "Elapsed manageSectionalRelatedFields: " + (new Date() - PerformanceStartDate_manageSectionalRelatedFields));
				nlapiLogExecution('AUDIT', 'no ui sectional related', 'SectionalRelatedIds: ' + JSON.stringify(SectionalRelatedIds));

				if (GoingToSaveRecord.getFieldValue('custbody_clu_il_register') != SectionalRelatedIds.RegisterId) {
					nlapiLogExecution('AUDIT', 'no ui sectional related warning', 'Setting RegisterId (is strangely empty): ' + SectionalRelatedIds.RegisterId);
					GoingToSaveRecord.setFieldValue('custbody_clu_il_register', SectionalRelatedIds.RegisterId);
				}

				if (GoingToSaveRecord.getFieldValue('custbody_clu_il_subsectional_dim') != SectionalRelatedIds.SubSectionalId) {
					nlapiLogExecution('AUDIT', 'no ui sectional related warning', 'Setting SubSectionalId (is strangely empty): ' + SectionalRelatedIds.SubSectionalId);

					GoingToSaveRecord.setFieldValue('custbody_clu_il_subsectional_dim', SectionalRelatedIds.SubSectionalId);
				}

				if (GoingToSaveRecord.getFieldValue('custbody_clu_il_sequence_numbersect') != SectionalRelatedIds.SectionalTypeId) {
					nlapiLogExecution('AUDIT', 'no ui sectional related warning', 'Setting SectionalTypeId (is strangely empty): ' + SectionalRelatedIds.SectionalTypeId);

					GoingToSaveRecord.setFieldValue('custbody_clu_il_sequence_numbersect', SectionalRelatedIds.SectionalTypeId);
				}

				if (GoingToSaveRecord.getFieldValue('custbody_clu_il_sectional') != SectionalRelatedIds.SectionalId) {
					nlapiLogExecution('AUDIT', 'no ui sectional related warning', 'Setting SectionalId (is strangely empty): ' + SectionalRelatedIds.SectionalId);

					GoingToSaveRecord.setFieldValue('custbody_clu_il_sectional', SectionalRelatedIds.SectionalId);
				}

			}

			SectionalType = GoingToSaveRecord.getFieldValue('custbody_clu_il_sequence_numbersect');
			SectionalId = GoingToSaveRecord.getFieldValue('custbody_clu_il_sectional');
			RegisterId = GoingToSaveRecord.getFieldValue('custbody_clu_il_register');
			SubSectionalId = GoingToSaveRecord.getFieldValue('custbody_clu_il_subsectional_dim');

			nlapiLogExecution('AUDIT', 'no ui sectional related', 'SectionalType (aft manageSectionalRelatedFields): ' + SectionalType);
			nlapiLogExecution('AUDIT', 'no ui sectional related', 'SectionalId (aft manageSectionalRelatedFields): ' + SectionalId);
			nlapiLogExecution('AUDIT', 'no ui sectional related', 'RegisterId (aft manageSectionalRelatedFields): ' + RegisterId);
			nlapiLogExecution('AUDIT', 'no ui sectional related', 'SubSectionalId (aft manageSectionalRelatedFields): ' + SubSectionalId);

			if (!SectionalType) {
				nlapiLogExecution("ERROR", "no ui sectional related", "returning, sectional type id empty");
				return;
			}

			if (!SectionalId) {
				nlapiLogExecution("ERROR", "sectional related", "returning, sectional id is empty");
				return;
			}

			if (!RegisterId) {
				nlapiLogExecution("ERROR", "sectional related", "returning, RegisterId id is empty");
				return;
			}

			if (!SubSectionalId) {
				nlapiLogExecution("ERROR", "sectional related", "returning, SubSectionalId id is empty");
				return;
			}

			var currentSectionalType = null;
			var currentSectionalTypeIsNumberedByIAL = null;
			if (typeof SectionalTypes_IndexById[SectionalType] != 'undefined') {
				currentSectionalType = SectionalTypes_IndexById[SectionalType];//
				currentSectionalTypeIsNumberedByIAL = currentSectionalType.custrecord_clu_il_secttype_numberedbyial == 'T';//
			} else {
				nlapiLogExecution("AUDIT", "IAL_NumberingUE beforeSubmit getIlConfigBL coreNumb", "returning, cant understand sectional type ");
				return;
			}

			if (!currentSectionalTypeIsNumberedByIAL) {
				nlapiLogExecution("AUDIT", "IAL_NumberingUE beforeSubmit getIlConfigBL coreNumb", "returning, current transaction is not numbered by IAL ");
				return;
			}

			nlapiLogExecution('DEBUG', 'IAL_NumberingUE beforeSubmit currentSectionalType coreNumb', 'currentSectionalType: ' + JSON.stringify(currentSectionalType));

			var CurrentSequenceNumberRecId = GoingToSaveRecord.getFieldValue('custbody_clu_il_sequence_number');
			nlapiLogExecution('AUDIT', 'IAL_NumberingUE beforeSubmit', 'CurrentSequenceNumberRecId: ' + CurrentSequenceNumberRecId);

			var CurrentTransactionInternalID = nlapiGetRecordId();
			var CurrentTransactionDateString = GoingToSaveRecord.getFieldValue('trandate');
			var CurrentTransactionDate = nlapiStringToDate(CurrentTransactionDateString);

			var CurrentTransactionDateAsInteger = 0;

			if (CurrentTransactionDate) {
				CurrentTransactionDateAsInteger = CurrentTransactionDate.getTime();
			}

			nlapiLogExecution('AUDIT', 'IAL_NumberingUE beforeSubmit', 'CurrentTransactionDateString: ' + CurrentTransactionDateString + ' CurrentTransactionDateAsInteger: ' + CurrentTransactionDateAsInteger);


			// understand if the related sequence number should be deleted (is the last)
			// or should be labeled as numbering gap
			if (type == 'delete') {
				var DeletingSequenceNumberRecId = OriginRecord.getFieldValue('custbody_clu_il_sequence_number');

				if (DeletingSequenceNumberRecId) {
					var PerformanceStartDate_ManageTransactionDelete = new Date()
					_ManageTransactionDelete(DeletingSequenceNumberRecId);
					nlapiLogExecution("AUDIT", "Performance local _ManageTransactionDelete", "Elapsed _ManageTransactionDelete: " + (new Date() - PerformanceStartDate_ManageTransactionDelete));
				}
				else {
					nlapiLogExecution('AUDIT', 'beforeSubmit', 'Event is delete but transaction dont have a sequence number (Ial not managed the numbering)');
				}
			}
			else {

				var TransactionIsChangingSectional = false;
				var TransactionIsChangingDate = false;

				var OriginRecordSectional = null;
				var CurrentRecordSectional = null;

				var OriginRecordDate = null;
				var CurrentRecordDate = null;

				if (nlapiGetOldRecord()) {
					OriginRecordSectional = nlapiGetOldRecord().getFieldValue('custbody_clu_il_sectional');
				}

				if (nlapiGetNewRecord()) {
					CurrentRecordSectional = nlapiGetNewRecord().getFieldValue('custbody_clu_il_sectional');
				}


				if (nlapiGetOldRecord()) {
					OriginRecordDate = nlapiGetOldRecord().getFieldValue('trandate');
				}

				if (nlapiGetNewRecord()) {
					CurrentRecordDate = nlapiGetNewRecord().getFieldValue('trandate');
				}

				nlapiLogExecution('AUDIT', 'beforeSubmit sectionalChange dateChange', 'OriginRecordSectional: ' + OriginRecordSectional);
				nlapiLogExecution('AUDIT', 'beforeSubmit sectionalChange dateChange', 'CurrentRecordSectional: ' + CurrentRecordSectional);

				nlapiLogExecution('AUDIT', 'beforeSubmit sectionalChange dateChange', 'OriginRecordDate: ' + OriginRecordDate);
				nlapiLogExecution('AUDIT', 'beforeSubmit sectionalChange dateChange', 'CurrentRecordDate: ' + CurrentRecordDate);

				if (OriginRecordSectional && CurrentRecordSectional) {
					if (OriginRecordSectional != CurrentRecordSectional) {
						TransactionIsChangingSectional = true;
						CurrentSequenceNumberRecId = nlapiGetOldRecord().getFieldValue('custbody_clu_il_sequence_number');
					}
				}

				if (!TransactionIsChangingSectional) {
					if (OriginRecordDate && CurrentRecordDate) {
						if (OriginRecordDate != CurrentRecordDate) {
							TransactionIsChangingDate = true;
							CurrentSequenceNumberRecId = nlapiGetOldRecord().getFieldValue('custbody_clu_il_sequence_number');
						}
					}
				}


				nlapiLogExecution('AUDIT', 'beforeSubmit sectionalChange', 'TransactionIsChangingSectional: ' + TransactionIsChangingSectional);

				var isManualGapChoice = false;
				var isManualGapChoiceWhenAlreadyNumbered = false;
				var CurrentRecordGapSeqNumberId = GoingToSaveRecord.getFieldValue('custbody_clu_il_sequence_number_gap');
				if (CurrentRecordGapSeqNumberId) {
					nlapiLogExecution('AUDIT', 'beforeSubmit ManualGap', 'got CurrentRecordGapSeqNumberId: ' + CurrentRecordGapSeqNumberId);
					if (!CurrentSequenceNumberRecId) {
						isManualGapChoice = true;
					} else {
						nlapiLogExecution('AUDIT', 'beforeSubmit ManualGap', 'got CurrentRecordGapSeqNumberId: ' + CurrentRecordGapSeqNumberId + ' but also a sequence number (' + CurrentSequenceNumberRecId + '), ignoring manual gap recovering, we are in edit, so isManualGapChoiceWhenAlreadyNumbered');
						isManualGapChoiceWhenAlreadyNumbered = true;
						isManualGapChoice = true;
					}
				}

				nlapiLogExecution('AUDIT', 'beforeSubmit ManualGap', 'isManualGapChoice: ' + isManualGapChoice);
				var ManualGapChoiceIsValid = false;
				if (isManualGapChoice) {
					var SectionalType = GoingToSaveRecord.getFieldValue('custbody_clu_il_sequence_numbersect');
					var SectionalId = GoingToSaveRecord.getFieldValue('custbody_clu_il_sectional');
					var RegisterId = GoingToSaveRecord.getFieldValue('custbody_clu_il_register');
					var SubSectionalId = GoingToSaveRecord.getFieldValue('custbody_clu_il_subsectional_dim');
					var SolarYear = CurrentTransactionDate.getFullYear();
					var Subsidiary = GoingToSaveRecord.getFieldValue('subsidiary');

					nlapiLogExecution('AUDIT', 'beforeSubmit ManualGap', 'SectionalType: ' + SectionalType);
					nlapiLogExecution('AUDIT', 'beforeSubmit ManualGap', 'SectionalId: ' + SectionalId);
					nlapiLogExecution('AUDIT', 'beforeSubmit ManualGap', 'RegisterId: ' + RegisterId);
					nlapiLogExecution('AUDIT', 'beforeSubmit ManualGap', 'SubSectionalId: ' + SubSectionalId);
					nlapiLogExecution('AUDIT', 'beforeSubmit ManualGap', 'Subsidiary: ' + Subsidiary);

					var SubsidiarySectionalDateGaps = _extractSubsidiarySectionalGaps(SolarYear, SectionalType, SectionalId, Subsidiary, CurrentTransactionDate);

					nlapiLogExecution('AUDIT', 'beforeSubmit ManualGap', 'SubsidiarySectionalDateGaps.length: ' + SubsidiarySectionalDateGaps.length);

					if (SubsidiarySectionalDateGaps.length > 0) {

						for (var iCountValidGaps = 0; iCountValidGaps < SubsidiarySectionalDateGaps.length; iCountValidGaps++) {

							var RecoveredGapRecordId = SubsidiarySectionalDateGaps[iCountValidGaps].id;
							var NewSequenceNumber = SubsidiarySectionalDateGaps[iCountValidGaps].custrecord_il_seqnumb_label;
							nlapiLogExecution('AUDIT', 'beforeSubmit ManualGap', 'RecoveredGapRecordId: ' + RecoveredGapRecordId + ' NewSequenceNumber: ' + NewSequenceNumber);
							var RecoveredGap = true;

							nlapiLogExecution('AUDIT', 'beforeSubmit ManualGap', 'CurrentRecordGapSeqNumberId: ' + CurrentRecordGapSeqNumberId + ' SubsidiarySectionalDateGaps[iCountValidGaps].id: ' + SubsidiarySectionalDateGaps[iCountValidGaps].id);

							if (parseInt(CurrentRecordGapSeqNumberId, 10) == parseInt(SubsidiarySectionalDateGaps[iCountValidGaps].id, 10)) {


								nlapiLogExecution('AUDIT', 'beforeSubmit ManualGap', 'VALID RecoveredGapRecordId: ' + RecoveredGapRecordId + ' NewSequenceNumber: ' + NewSequenceNumber);

								ManualGapChoiceIsValid = true;
								var newSequenceNumber = {
									SequenceNumberID: RecoveredGapRecordId,
									NewSequenceNumber: NewSequenceNumber,
									RecoveredGap: RecoveredGap
								};


								var currentTranID = GoingToSaveRecord.getFieldValue('tranid');

								nlapiLogExecution('AUDIT', 'IAL_NumberingUE beforeSubmit', 'currentTranID: ' + currentTranID);
								nlapiLogExecution('AUDIT', 'IAL_NumberingUE beforeSubmit', 'newSequenceNumber: ' + newSequenceNumber.NewSequenceNumber);

								if (currentTranID != newSequenceNumber.NewSequenceNumber) {

									SectionalType = GoingToSaveRecord.getFieldValue('custbody_clu_il_sequence_numbersect');
									SectionalId = GoingToSaveRecord.getFieldValue('custbody_clu_il_sectional');
									RegisterId = GoingToSaveRecord.getFieldValue('custbody_clu_il_register');
									SubSectionalId = GoingToSaveRecord.getFieldValue('custbody_clu_il_subsectional_dim');
									var TranYear = GoingToSaveRecord.getFieldValue('custbody_clu_il_tranyear');
									var Subsidiary = GoingToSaveRecord.getFieldValue('subsidiary');

									nlapiLogExecution('AUDIT', 'no ui sectional related', 'SectionalType (before save): ' + SectionalType);
									nlapiLogExecution('AUDIT', 'no ui sectional related', 'SectionalId (before save): ' + SectionalId);
									nlapiLogExecution('AUDIT', 'no ui sectional related', 'RegisterId (before save): ' + RegisterId);
									nlapiLogExecution('AUDIT', 'no ui sectional related', '1 SubSectionalId (before save): ' + SubSectionalId);
									nlapiLogExecution('AUDIT', 'no ui sectional related', 'TranYear (before save): ' + TranYear);
									nlapiLogExecution('AUDIT', 'no ui sectional related', 'Subsidiary (before save): ' + Subsidiary);

									nlapiLogExecution('AUDIT', 'IAL_NumberingUE beforeSubmit', 'Setting new Tran ID isManualGapChoice:: ' + newSequenceNumber.NewSequenceNumber + ' newSequenceNumber.SequenceNumberID: ' + newSequenceNumber.SequenceNumberID + ' newSequenceNumber.RecoveredGap: ' + newSequenceNumber.RecoveredGap);

									GoingToSaveRecord.setFieldValue('tranid', newSequenceNumber.NewSequenceNumber);
									//GoingToSaveRecord.setFieldValue('custbody_clu_il_sequence_numbersect',SectionalType);
									GoingToSaveRecord.setFieldValue('custbody_clu_il_sequence_number', newSequenceNumber.SequenceNumberID);

									if (newSequenceNumber.RecoveredGap) {
										GoingToSaveRecord.setFieldValue('custbody_clu_il_sequence_gaprecovered', 'T');
									}
								}
							};
						}

					}

					// se è stato scelto un buco ma il buco non è valido
					if (!ManualGapChoiceIsValid && isManualGapChoice){
						GoingToSaveRecord.setFieldValue('custbody_clu_il_sequence_number_gap', '')
					}

					nlapiLogExecution('AUDIT', 'beforeSubmit ManualGap', 'ManualGapChoiceIsValid: ' + ManualGapChoiceIsValid);

					if (isManualGapChoiceWhenAlreadyNumbered) {
						var PerformanceStartDate_ManageTransactionDelete_changeNumberInEdit = new Date();
						_ManageTransactionDelete(CurrentSequenceNumberRecId, true);
						nlapiLogExecution("AUDIT", "Performance local sectionalConfig", "Elapsed _ManageTransactionDelete_changeSect: " + (new Date() - PerformanceStartDate_ManageTransactionDelete_changeNumberInEdit));
					}
				}

				nlapiLogExecution("AUDIT", "Performance local sectionalConfig", "isManualGapChoice: " + isManualGapChoice + "ManualGapChoiceIsValid: " + ManualGapChoiceIsValid);
				if (!isManualGapChoice || !ManualGapChoiceIsValid) {
					// esiste già un numero COLLEGATO alla transazione corrente?
					if (!CurrentSequenceNumberRecId || (TransactionIsChangingSectional && CurrentSequenceNumberRecId)) {
						nlapiLogExecution('AUDIT', 'IAL_NumberingUE beforeSubmit', 'dont have a current sequence number, going to generate a new sequence number');
						nlapiLogExecution('AUDIT', 'IAL_NumberingUE sectionalChange dateChange', 'CurrentSequenceNumberRecId: ' + CurrentSequenceNumberRecId);
						nlapiLogExecution('AUDIT', 'IAL_NumberingUE sectionalChange dateChange', 'TransactionIsChangingSectional: ' + TransactionIsChangingSectional);
						nlapiLogExecution('AUDIT', 'IAL_NumberingUE sectionalChange dateChange', 'CurrentSequenceNumberRecId: ' + CurrentSequenceNumberRecId);
						nlapiLogExecution('AUDIT', 'IAL_NumberingUE sectionalChange dateChange', 'SectionalId: ' + SectionalId);

						var sectionalMaskConfig = null;
						var newSectionalMaskConfig = null;

						if (isOW) {
							newSectionalMaskConfig = findNewSectionalConfig(SectionalId, ILConfig.SubsidiaryConfigValues);
						} else {
							newSectionalMaskConfig = findNewSectionalConfig(SectionalId, ILConfig.BaseConfigValues);
						}


						if (newSectionalMaskConfig) {
							sectionalMaskConfig = newSectionalMaskConfig;
						} else {
							if (isOW) {
								sectionalMaskConfig = getOldSectionalConfig(SectionalType, ILConfig.SubsidiaryConfigValues);
							} else {
								sectionalMaskConfig = getOldSectionalConfig(SectionalType, ILConfig.BaseConfigValues);
							}

							sectionalMaskConfig.sectionalTypeId = SectionalType;
							sectionalMaskConfig.sectionalId = SectionalId;
						}

						var SequenceNumberPattern = sectionalMaskConfig.current;
						var SequenceNumberLength = sectionalMaskConfig.currentLen;

						var PerformanceStartDate_sectionalConfig = new Date();
						nlapiLogExecution("AUDIT", "Performance local sectionalConfig", "Elapsed sectionalConfig: " + (new Date() - PerformanceStartDate_sectionalConfig));

						if (!SectionalType) {
							nlapiLogExecution('AUDIT', 'IAL_NumberingUE beforeSubmit', 'cannot retrieve SectionalType, this transaction is not numbered from IAL: ' + SectionalType);
							return;
						}

						var StartConfigTime = new Date();

						var PerformanceStartDate_getAndCreateSequenceNumber = new Date();

						var newSequenceNumber = IL_Numbering.getAndCreateSequenceNumber({
							CurrentTranDate: CurrentTransactionDate,
							Subsidiary: CurrentSubsidiary,
							SectionalType: SectionalType,
							SectionalId: SectionalId,
							SequenceNumberLength: SequenceNumberLength,
							SequenceNumberPattern: SequenceNumberPattern,
							RecoverNumberingGap: true,
							forcedDocNum: forcedDocNum
						});
						nlapiLogExecution("AUDIT", "Performance local sectionalConfig", "Elapsed getAndCreateSequenceNumber: " + (new Date() - PerformanceStartDate_getAndCreateSequenceNumber));


						var EndConfigTime = new Date();

						nlapiLogExecution('AUDIT', 'performance IAL_NumberingUE beforeSubmit', 'NewSequenceTime: ' + (EndConfigTime - StartConfigTime));
						// SequenceNumberID: SequenceNumberID,
						// NewSequenceNumber: NewSequenceNumber,
						// RecoveredGap: RecoveredGap

						var currentTranID = GoingToSaveRecord.getFieldValue('tranid');

						nlapiLogExecution('AUDIT', 'IAL_NumberingUE beforeSubmit', 'currentTranID: ' + currentTranID);
						nlapiLogExecution('AUDIT', 'IAL_NumberingUE beforeSubmit', 'newSequenceNumber: ' + newSequenceNumber.NewSequenceNumber);

						if (currentTranID != newSequenceNumber.NewSequenceNumber) {

							SectionalType = GoingToSaveRecord.getFieldValue('custbody_clu_il_sequence_numbersect');
							SectionalId = GoingToSaveRecord.getFieldValue('custbody_clu_il_sectional');
							RegisterId = GoingToSaveRecord.getFieldValue('custbody_clu_il_register');
							SubSectionalId = GoingToSaveRecord.getFieldValue('custbody_clu_il_subsectional_dim');
							var TranYear = GoingToSaveRecord.getFieldValue('custbody_clu_il_tranyear');
							var Subsidiary = GoingToSaveRecord.getFieldValue('subsidiary');

							nlapiLogExecution('AUDIT', 'no ui sectional related', 'SectionalType (before save): ' + SectionalType);
							nlapiLogExecution('AUDIT', 'no ui sectional related', 'SectionalId (before save): ' + SectionalId);
							nlapiLogExecution('AUDIT', 'no ui sectional related', 'RegisterId (before save): ' + RegisterId);
							nlapiLogExecution('AUDIT', 'no ui sectional related', '2 SubSectionalId (before save): ' + SubSectionalId);
							nlapiLogExecution('AUDIT', 'no ui sectional related', 'TranYear (before save): ' + TranYear);
							nlapiLogExecution('AUDIT', 'no ui sectional related', 'Subsidiary (before save): ' + Subsidiary);

							nlapiLogExecution('AUDIT', 'IAL_NumberingUE beforeSubmit', 'Setting new Tran ID:: ' + newSequenceNumber.NewSequenceNumber + ' newSequenceNumber.SequenceNumberID: ' + newSequenceNumber.SequenceNumberID + ' newSequenceNumber.RecoveredGap: ' + newSequenceNumber.RecoveredGap);

							GoingToSaveRecord.setFieldValue('tranid', newSequenceNumber.NewSequenceNumber);
							//GoingToSaveRecord.setFieldValue('custbody_clu_il_sequence_numbersect',SectionalType);
							GoingToSaveRecord.setFieldValue('custbody_clu_il_sequence_number', newSequenceNumber.SequenceNumberID);

							if (newSequenceNumber.RecoveredGap) {
								GoingToSaveRecord.setFieldValue('custbody_clu_il_sequence_gaprecovered', 'T');
							}
						}

						// Remove the old sequence number (or create a numbering hole) only if the new sequence number has been generated
						if (TransactionIsChangingSectional && CurrentSequenceNumberRecId) {

							nlapiLogExecution('AUDIT', 'IAL_NumberingUE sectionalChange dateChange', 'Transaction is changing sectional or is changing date managing delete of old sequence number');

							var PerformanceStartDate_ManageTransactionDelete_changeSect = new Date();
							_ManageTransactionDelete(CurrentSequenceNumberRecId, true);
							nlapiLogExecution("AUDIT", "Performance local sectionalConfig", "Elapsed _ManageTransactionDelete_changeSect: " + (new Date() - PerformanceStartDate_ManageTransactionDelete_changeSect));

						}


					} else {

						nlapiLogExecution('AUDIT', 'IAL_NumberingUE sectionalChange dateChange', 'TransactionIsChangingDate: ' + TransactionIsChangingDate + ' CurrentSequenceNumberRecId: ' + CurrentSequenceNumberRecId);
						// se esiste gia un numero collegato (quindi sono, in edit, oppure un utente ha scelto manualmente un numero in fase di copy/create)
						// carico il record Sequence Number
						var StartLoadTime = new Date();
						var CurrentSequenceNumberRecord = nlapiLoadRecord('customrecord_il_seqnumb', CurrentSequenceNumberRecId);
						var SequenceNumberTransactionID = CurrentSequenceNumberRecord.getFieldValue('custrecord_il_seqnumb_transaction');
						var SequenceNumberDateString = CurrentSequenceNumberRecord.getFieldValue('custrecord_il_seqnumb_date');
						var SequenceNumberDate = nlapiStringToDate(SequenceNumberDateString);
						var SequenceNumberDateAsInteger = SequenceNumberDate.getTime();
						var SequenceNumberTransactionNumber = CurrentSequenceNumberRecord.getFieldText('custrecord_il_seqnumb_transaction');
						var CurrentSequenceNumber = CurrentSequenceNumberRecord.getFieldValue('custrecord_il_seqnumb_label');
						var CurrentSequenceNumber_label = CurrentSequenceNumberRecord.getFieldValue('name');
						var EndLoadTime = new Date();

						nlapiLogExecution('AUDIT', 'performance IAL_NumberingUE beforeSubmit', 'LoadTime: ' + (EndLoadTime - StartLoadTime) + ' SequenceNumberDateString: ' + SequenceNumberDateString + ' SequenceNumberDateAsInteger: ' + SequenceNumberDateAsInteger);

						// se il numero sequenza scelto fa parte di una transazione gia esistente
						var ErrorString;
						if (SequenceNumberTransactionID) {

							// se ho un internalID, quindi sono in EDIT
							if (CurrentTransactionInternalID) {
								if ((CurrentTransactionInternalID + '') != (SequenceNumberTransactionID + '')) {
									// se ID della transazione corrente e ID della transazione referenziata sono diversi, significa che utente ha scelto in edit transazione un numero sequenza gia utilizzato da un altra transazione
									ErrorString = 'ERR_NUMB_DUP1: Il numero scelto (' + CurrentSequenceNumber_label + '), appartiene ad un altro documento ' + SequenceNumberTransactionNumber + '. Choosen sequence number (' + CurrentSequenceNumber_label + '), belongs to another transaction:  ' + SequenceNumberTransactionNumber;
									nlapiLogExecution('ERROR', 'IAL_NumberingUE beforeSubmit', ErrorString);
									throw ErrorString
								} else {
									nlapiLogExecution('AUDIT', 'IAL_NumberingUE beforeSubmit', 'Normal Edit, sequence number is already linked to this transaction');
								}
							} else {
								// se sono in copy / create non posso scegliere un numero sequenza appartenente ad un altra transazione
								ErrorString = 'ERR_NUMB_DUP2: Il numero scelto (' + CurrentSequenceNumber_label + '), appartiene ad un altro documento ' + SequenceNumberTransactionNumber + '. Choosen sequence number (' + CurrentSequenceNumber_label + ') belongs to another transaction:  ' + SequenceNumberTransactionNumber;
								nlapiLogExecution('ERROR', 'IAL_NumberingUE beforeSubmit', ErrorString);
								throw ErrorString
							}
						} else {
							// se il numero di sequenza è libero (non ha transazioni collegate) devo verificare che le date siano le stesse

							if ((CurrentTransactionDateAsInteger + '') != (SequenceNumberDateAsInteger + '')) {
								ErrorString = 'ERR_NUMB_UNIQ1: Il numero scelto (' + CurrentSequenceNumber_label + '), ha una data differente (' + SequenceNumberDateString + ') rispetto al documento corrente ' + CurrentTransactionDateString + '. Choosen sequence number (' + CurrentSequenceNumber_label + ') have a different date (' + SequenceNumberDateString + ') than this transaction:  ' + CurrentTransactionDateString;
								nlapiLogExecution('ERROR', 'IAL_NumberingUE beforeSubmit', ErrorString);
								throw ErrorString
							} else {
								nlapiLogExecution('AUDIT', 'IAL_NumberingUE beforeSubmit', 'Creation/Copy, in where user choosen an existant orphan sequence number');
							}
						}

						nlapiLogExecution('AUDIT', 'IAL_NumberingUE sectionalChange dateChange', 'TransactionIsChangingDate 2: ' + TransactionIsChangingDate);
						if (!TransactionIsChangingDate) {
							var currentTranID = GoingToSaveRecord.getFieldValue('tranid');

							nlapiLogExecution('AUDIT', 'IAL_NumberingUE beforeSubmit', 'currentTranID: ' + currentTranID);
							nlapiLogExecution('AUDIT', 'IAL_NumberingUE beforeSubmit', 'CurrentSequenceNumber: ' + CurrentSequenceNumber);

							if (currentTranID != CurrentSequenceNumber) {

								SectionalType = GoingToSaveRecord.getFieldValue('custbody_clu_il_sequence_numbersect');
								SectionalId = GoingToSaveRecord.getFieldValue('custbody_clu_il_sectional');
								RegisterId = GoingToSaveRecord.getFieldValue('custbody_clu_il_register');
								SubSectionalId = GoingToSaveRecord.getFieldValue('custbody_clu_il_subsectional_dim');
								var TranYear = GoingToSaveRecord.getFieldValue('custbody_clu_il_tranyear');
								var Subsidiary = GoingToSaveRecord.getFieldValue('subsidiary');

								nlapiLogExecution('AUDIT', 'no ui sectional related', 'SectionalType (before save): ' + SectionalType);
								nlapiLogExecution('AUDIT', 'no ui sectional related', 'SectionalId (before save): ' + SectionalId);
								nlapiLogExecution('AUDIT', 'no ui sectional related', 'RegisterId (before save): ' + RegisterId);
								nlapiLogExecution('AUDIT', 'no ui sectional related', 'SubSectionalId (before save): ' + SubSectionalId);
								nlapiLogExecution('AUDIT', 'no ui sectional related', 'TranYear (before save): ' + TranYear);
								nlapiLogExecution('AUDIT', 'no ui sectional related', 'Subsidiary (before save): ' + Subsidiary);

								nlapiLogExecution('AUDIT', 'IAL_NumberingUE beforeSubmit', 'Setting new Tran ID:: ' + CurrentSequenceNumber);

								GoingToSaveRecord.setFieldValue('tranid', CurrentSequenceNumber);
							}
						} else {

							// check if is valid



							nlapiLogExecution('AUDIT', 'IAL_NumberingUE sectionalChange dateChange', 'Transaction Is Changing Date updating sequence number record ');

							CurrentSequenceNumberRecord.setFieldValue('name', nlapiDateToString(CurrentTransactionDate) + ' ' + CurrentSequenceNumber);
							CurrentSequenceNumberRecord.setFieldValue('custrecord_il_seqnumb_date', CurrentTransactionDate);

							nlapiLogExecution('AUDIT', 'IAL_NumberingUE sectionalChange dateChange', 'Submitting record id (' + CurrentSequenceNumberRecId + ') with this new name: ' + nlapiDateToString(CurrentTransactionDate) + ' ' + CurrentSequenceNumber);
							nlapiSubmitRecord(CurrentSequenceNumberRecord)
						}


					}
				}

			}
			// END MANAGING NUMBERING


			//throw 'Avoiding Submit for repeat case in debug';

			SubSectionalId = GoingToSaveRecord.getFieldValue('custbody_clu_il_subsectional_dim');

			nlapiLogExecution('AUDIT', 'no ui sectional related', '4 SubSectionalId (before save): ' + SubSectionalId);

			nlapiLogExecution("AUDIT", "Performance global final beforeSubmit", "final beforeSubmit: " + (new Date() - PerformanceStartDate));

			nlapiLogExecution('AUDIT', 'IAL_NumberingUE beforeSubmit', 'End Event: ' + type);
		};

		function _afterSubmit(type) {
			nlapiLogExecution('AUDIT', 'IAL_NumberingUE exitNotRun afterSubmit', 'Begin, event: ' + type);
			var StartEventTime = new Date();

			if (nlapiGetNewRecord()){
				nlapiLogExecution('AUDIT', 'IAL_NumberingUE exitNotRun _afterSubmit subsect', '0 custbody_clu_il_subsectional_dim: ' + nlapiGetNewRecord().getFieldValue("custbody_clu_il_subsectional_dim"));
			}


			var PerformanceStartDate = new Date()
			//throw 'test error'


			var CurrentTransactionInternalID = nlapiGetRecordId();
			var CurrentRecordType = nlapiGetRecordType();
			var transactionType = nlapiGetRecordType();
			nlapiLogExecution("DEBUG", "IAL_NumberingUE exitNotRun _afterSubmit ", "record type: " + transactionType + ' CurrentTransactionInternalID: ' + CurrentTransactionInternalID);

			var GoingToSaveRecord = nlapiGetNewRecord();

			if (!GoingToSaveRecord) {
				nlapiLogExecution('AUDIT', 'IAL_NumberingUE exitNotRun _afterSubmit', 'Overriding record with old record');
				GoingToSaveRecord = nlapiGetOldRecord();
			}
			var TransactionIsApproved = transactionIsApproved(GoingToSaveRecord);
			if (!TransactionIsApproved) {
				nlapiLogExecution('AUDIT', 'IAL_NumberingUE _afterSubmit coreNumb', 'TransactionIsApproved: ' + TransactionIsApproved);
				return;
			}
			if (!GoingToSaveRecord) {

				nlapiLogExecution('AUDIT', 'IAL_NumberingUE exitNotRun _afterSubmit', 'Returning, dont have a current and old record');

				IL_UEManager.transactionIsIntact(null, true);

				return;
			}

			var shouldIRunFromTransactionSrv = shouldIRunStandAlone(type);
			nlapiLogExecution("AUDIT", "IAL_NumberingUE exitNotRun _afterSubmit  shouldIRunFromTransactionSrv", "custpage_il_should_revch_and_numbering_module_run: " + 	GoingToSaveRecord.getFieldValue("custpage_il_should_revch_and_numbering_module_run"));
			nlapiLogExecution("AUDIT", "IAL_NumberingUE exitNotRun _afterSubmit  shouldIRunFromTransactionSrv", "shouldIRunFromTransactionSrv: " + 	shouldIRunFromTransactionSrv);
			if (!shouldIRunFromTransactionSrv) {
				nlapiLogExecution("AUDIT", "IAL_NumberingUE exitNotRun _afterSubmit  shouldIRunFromTransactionSrv", "returning, IAL should not run in this context ");

				// removing this line because, if transaction should not run it useless to set which transaction is intact
				//IL_UEManager.transactionIsIntact(null, true);
				return;
			} else {
				nlapiLogExecution("AUDIT", "IAL_NumberingUE exitNotRun _afterSubmit  shouldIRunFromTransactionSrv", "IAL  should gouing to evaluate tax summary ");
			}



			if (type == 'edit') {
				if (GoingToSaveRecord.getFieldValue(EXCLUDE_IL_ONOTHER) == 'T') {
					nlapiLogExecution('AUDIT', 'IAL_NumberingUE exitNotRun _afterSubmit', 'Returning, transaction is Excluded on other operation: (' + nlapiGetNewRecord().getFieldValue(EXCLUDE_IL_ONOTHER) + ') - ');

					IL_UEManager.transactionIsIntact(null, true);
					return;
				}
			}

			if (type == 'create') {
				if (GoingToSaveRecord.getFieldValue(EXCLUDE_IL_ONCREATE) == 'T') {
					nlapiLogExecution('AUDIT', 'IAL_NumberingUE exitNotRun _afterSubmit', 'Returning, transaction is Excluded on creation: (' + nlapiGetNewRecord().getFieldValue(EXCLUDE_IL_ONCREATE) + ') - ');
					IL_UEManager.transactionIsIntact(null, true);
					return;
				}
			}

			var CurrentIALNumber = GoingToSaveRecord.getFieldValue('custbody_clu_il6');

			if (CurrentIALNumber) {
				nlapiLogExecution("AUDIT", "IAL_NumberingUE exitNotRun _afterSubmit ", "returning, numbering is managed from old IAL CurrentIALNumber " + CurrentIALNumber);
				nlapiLogExecution("DEBUG", "IAL_NumberingUE exitNotRun _afterSubmit ", "returning, numbering is managed from old IAL CurrentIALNumber " + CurrentIALNumber);

				//IL_UEManager.transactionIsIntact(null, true);
				return;
			}

			// MANAGING TAX SUMMARY
			if (type == 'xedit') {
				_evaluateAndSaveTaxSummary_VatAmounts_xedit();
			}
			// END MANAGING TAX SUMMARY

			if (type != 'edit' && type != 'create' && type != 'delete' && type != 'ship') {
				nlapiLogExecution('AUDIT', 'IAL_NumberingUE exitNotRun _afterSubmit', 'Returning, event not managed');

				//IL_UEManager.transactionIsIntact(null, true);

				return;
			}

			var CurrentRecordId = nlapiGetRecordId();

			if (type != 'delete') {
				var taxSummaryIsOk = _evaluateAndSaveTaxSummary_VatAmounts(GoingToSaveRecord, CurrentRecordId, type);
				nlapiLogExecution("AUDIT", "IAL_NumberingUE exitNotRun _afterSubmit tax summary", "taxSummaryIsOk: " + taxSummaryIsOk);
				IL_UEManager.transactionIsIntact(null, taxSummaryIsOk);
			}

			var CurrentSequenceNumberRecId = nlapiGetNewRecord().getFieldValue('custbody_clu_il_sequence_number');

			// MANAGING NUMBERING
			if (type != 'delete') {
				if (CurrentSequenceNumberRecId) {

					nlapiLogExecution('AUDIT', 'performance IAL_NumberingUE  _afterSubmit', 'have a CurrentSequenceNumberRecId, going to nlapiLoadRecord CurrentSequenceNumberRecId: ' + CurrentSequenceNumberRecId);

					var StartLoadTime = new Date();
					var CurrentSequenceNumberRecord = nlapiLoadRecord('customrecord_il_seqnumb', CurrentSequenceNumberRecId);
					var SequenceNumberTransactionID = CurrentSequenceNumberRecord.getFieldValue('custrecord_il_seqnumb_transaction');

					var StartLoadTime = new Date();

					CurrentSequenceNumberRecord.setFieldValue('custrecord_il_seqnumb_transaction', CurrentTransactionInternalID);
					CurrentSequenceNumberRecord.setFieldValue('custrecord_il_seqnumb_is_hole', 'F');
					CurrentSequenceNumberRecord.setFieldValue('custrecord_il_seqnumb_usable', 'F');

					nlapiLogExecution('AUDIT', 'IAL_NumberingUE _afterSubmit recovering orphan', 'Setting current transaction ID to transaction related to sequence number record: ' + CurrentTransactionInternalID);
					nlapiSubmitRecord(CurrentSequenceNumberRecord);

					var EndLoadTime = new Date();
					nlapiLogExecution('AUDIT', 'performance IAL_NumberingUE _afterSubmit', 'SubmitTime: ' + (EndLoadTime - StartLoadTime));
				}
				// END MANAGING NUMBERING
			}

			nlapiLogExecution("AUDIT", "Performance global final afterSubmit", "final afterSubmit: " + (new Date() - PerformanceStartDate));

			nlapiLogExecution('AUDIT', 'IAL_NumberingUE afterSubmit', 'End Event: ' + type);
		};

		function getIlConfigBL(CurrentSubsidiary) {

			var SetupComplete, SubsidiaryIsManagedByIAL, ILConfig;

			var defaultRetObj = {
				ILConfig: {},
				SubsidiaryIsManagedByIAL: false,
				SetupComplete: false,
			};

			nlapiLogExecution('AUDIT', 'getIlConfigBL beforeLoad config SetupComplete', 'CurrentSubsidiary: ' + CurrentSubsidiary);

			if (!CurrentSubsidiary) {
				nlapiLogExecution('DEBUG', 'getIlConfigBL beforeLoad config SetupComplete', 'returning default config: ' + JSON.stringify(defaultRetObj));
				return defaultRetObj;
			}

			var ILSubsidiariesConfig = IL_config.GetILSubsidiariesConfig(true);

			if (typeof ILSubsidiariesConfig[CurrentSubsidiary] != 'undefined') {
				ILConfig = ILSubsidiariesConfig[CurrentSubsidiary];

				SubsidiaryIsManagedByIAL = true;
				SetupComplete = ILSubsidiariesConfig[CurrentSubsidiary].SetupComplete;
			} else {
				SubsidiaryIsManagedByIAL = false;
				SetupComplete = false;
			}

			defaultRetObj = {
				ILConfig: ILConfig,
				SubsidiaryIsManagedByIAL: SubsidiaryIsManagedByIAL,
				SetupComplete: SetupComplete,
			};

			nlapiLogExecution('DEBUG', 'getIlConfigBL beforeLoad config SetupComplete', 'returning config: ' + JSON.stringify(defaultRetObj));

			return defaultRetObj;
		};
		var shouldIRunStandAlone = function(type, stage){
			nlapiLogExecution('AUDIT', 'shouldIRunStandAlone - ' + type + ' - ' +  stage , 'START');
			try {
				var currentRecordTypeTxt = nlapiGetRecordType();
				nlapiLogExecution('AUDIT', 'shouldIRunStandAlone - ' + type + ' - ' +  stage , 'currentRecordTypeTxt: ' + currentRecordTypeTxt);

				var executionContext = nlapiGetContext().getExecutionContext();
				nlapiLogExecution('AUDIT', 'shouldIRunStandAlone - ' + type + ' - ' +  stage , 'executionContext: ' + executionContext);

				var currentRecord = nlapiGetNewRecord();
				if(!currentRecord) {
					nlapiLogExecution('AUDIT', 'shouldIRunStandAlone - ' + type + ' - ' +  stage , 'newRecord not available');
					currentRecord = nlapiGetOldRecord();
				}
				var IdSubsidiary;
				if (isOW) {
					IdSubsidiary = currentRecord.getFieldValue('subsidiary');
					if (!IdSubsidiary) {
						nlapiLogExecution("AUDIT", "IAL_NumberingUE beforeLoad getIlConfigBL", "returning, IAL should not run (dont have a sub id is a OW env) ");
						return;
					}
				} else {
					IdSubsidiary = 1;
				}
				nlapiLogExecution('AUDIT', 'shouldIRunStandAlone - ' + type + ' - ' +  stage , 'isOW: ' + isOW);
				nlapiLogExecution('AUDIT', 'shouldIRunStandAlone - ' + type + ' - ' +  stage , 'IdSubsidiary: ' + IdSubsidiary);

				BLConfig = getIlConfigBL(IdSubsidiary);
				nlapiLogExecution('AUDIT', 'shouldIRunStandAlone - ' + type + ' - ' +  stage , 'BLConfig.SetupComplete: ' + BLConfig.SetupComplete);
				nlapiLogExecution('AUDIT', 'shouldIRunStandAlone - ' + type + ' - ' +  stage , 'BLConfig.SubsidiaryIsManagedByIAL: ' + BLConfig.SubsidiaryIsManagedByIAL);
				nlapiLogExecution('AUDIT', 'shouldIRunStandAlone - ' + type + ' - ' +  stage , 'custbody_4601_pymnt_ref_id: ' + currentRecord.getFieldValue('custbody_4601_pymnt_ref_id'));
				nlapiLogExecution('AUDIT', 'shouldIRunStandAlone - ' + type + ' - ' +  stage , 'custbody_4601_doc_ref_id: ' + currentRecord.getFieldValue('custbody_4601_doc_ref_id'));

				if(!BLConfig.SetupComplete || !BLConfig.SubsidiaryIsManagedByIAL){
					nlapiLogExecution("ERROR", "shouldIRunStandAlone", "BLConfig.SetupComplete: " + BLConfig.SetupComplete +
						"BLConfig.SubsidiaryIsManagedByIAL: " + BLConfig.SubsidiaryIsManagedByIAL + ", return FALSE");
					return false;

				}
				if(stage == 'beforeSubmit'){
					if (executionContext == 'scheduled' && type == 'create' && currentRecordTypeTxt == 'vendorcredit') {
						if (currentRecord.getFieldValue('custbody_4601_pymnt_ref_id') || currentRecord.getFieldValue('custbody_4601_doc_ref_id')){
							currentRecord.setFieldValue('custbody_clu_il41', 'T'); //ExcludeFromIALScripts_OnCreate
							currentRecord.setFieldValue('custbody_clu_il43', 'T'); //ExcludeFromIALScripts_OnOther
							currentRecord.setFieldValue('custbody_clu_il42', 'T'); //ExcludeFromProtocolSearch
						}
					}
				}
				nlapiLogExecution('AUDIT', 'shouldIRunStandAlone - ' + type + ' - ' +  stage , 'ExcludeFromIALScripts_OnCreate: ' + currentRecord.getFieldValue('custbody_clu_il41'));
				nlapiLogExecution('AUDIT', 'shouldIRunStandAlone - ' + type + ' - ' +  stage , 'ExcludeFromIALScripts_OnOther: ' + currentRecord.getFieldValue('custbody_clu_il43'));
				if(type == 'create' && currentRecord.getFieldValue('custbody_clu_il41') == 'T' ) { //ExcludeFromIALScripts_OnCreate
					nlapiLogExecution("ERROR", "shouldIRunStandAlone", "ExcludeFromIALScripts_OnCreate, return FALSE");
					return false;
				}else if(currentRecord.getFieldValue('custbody_clu_il43') == 'T') { //ExcludeFromIALScripts_OnOther
					nlapiLogExecution("ERROR", "shouldIRunStandAlone", "ExcludeFromIALScripts_OnOther, return FALSE");
					return false;
				}

			}catch (exc) {
				nlapiLogExecution("ERROR", "shouldIRunStandAlone", "Exc: " + exc.toString() + ' on line: ' + exc.lineNumber || 'unknown');
				nlapiLogExecution("ERROR", "shouldIRunStandAlone", "return FALSE");
				return false;

			}
			return true;
		};
		function _manageTransactionIntegrity(type, form, request) {
			nlapiLogExecution('AUDIT', '_manageTransactionIntegrity', 'Begin, event: ' + type);
			// check if transaction logic has ended

			try {
				var transactioHasBeenSuccessfullySaved = null;
				if (!nlapiGetFieldValue('custbody_clu_il_ue_ended_ok')) {
					transactioHasBeenSuccessfullySaved = true; // if is null it means which transaction han not been saved
				} else {
					transactioHasBeenSuccessfullySaved = nlapiGetFieldValue('custbody_clu_il_ue_ended_ok') == 'T';
				}

				nlapiLogExecution('AUDIT', '_manageTransactionIntegrity', 'transactioHasBeenSuccessfullySaved : ' + transactioHasBeenSuccessfullySaved);
				nlapiLogExecution('AUDIT', '_manageTransactionIntegrity', 'custbody_clu_il_ue_ended_ok : ' + nlapiGetFieldValue('custbody_clu_il_ue_ended_ok'));
				nlapiLogExecution('AUDIT', '_manageTransactionIntegrity', 'nlapiGetRecordId() : ' + nlapiGetRecordId());

				var TransactionIsInError = false;

				var alertField = form.addField('custpage_clu_il_tran_integrity', 'inlinehtml', '');
				alertField.setLayoutType('outsideabove', 'startrow');
				var HtmlValue = '';
				alertField.setDefaultValue(HtmlValue);

				if ((!transactioHasBeenSuccessfullySaved && nlapiGetRecordId()) || isTestingAlertOutside) {
					nlapiLogExecution('AUDIT', '_manageTransactionIntegrity', 'going to add virtual field, id: custpage_clu_il_tran_integrity');

					var TaxSummaryIsPresent = false;
					var TaxSummary = nlapiGetFieldValue('custbody_clu_il20');

					if (TaxSummary){
						TaxSummaryIsPresent = true;
					}

					var alertMessage = '';
					var errorMessage = '';
					if (_languageIsIT()) {
						alertMessage = "ATTENZIONE: Il processo di salvataggio non è terminato completamente; Contattare il support. ERRORE: ";
						errorMessage = 'Sconosciuto'
					} else {
						alertMessage = "WARNING: Saving process has not been completed succesfully; Please contact support. ERROR: ";
						errorMessage = 'Unknown'
					}

					if (isTestingAlertOutside){
						errorMessage = 'Testing'
					}

					if (TaxSummaryIsPresent){

						var SequenceNumberID = nlapiGetFieldValue('custbody_clu_il_sequence_number');
						if (SequenceNumberID) {

							var SequenceNumberRecord = nlapiLoadRecord('customrecord_il_seqnumb', SequenceNumberID);

							var CurrentSequenceNumber = SequenceNumberRecord.getFieldValue('custrecord_il_seqnumb_label');
							var CurrentTransactionNumber = nlapiGetFieldValue('tranid');

							var SequenceNumberDateString = SequenceNumberRecord.getFieldValue('custrecord_il_seqnumb_date');
							var SequenceNumberDate = nlapiStringToDate(SequenceNumberDateString);
							var SequenceNumberDateAsInteger = SequenceNumberDate.getTime();

							var CurrentTransactionDateString = nlapiGetFieldValue('trandate');
							var CurrentTransactionDate = nlapiStringToDate(CurrentTransactionDateString);
							var CurrentTransactionDateAsInteger = CurrentTransactionDate.getTime();

							var CurrentTransactionSectionalId = nlapiGetFieldValue('custbody_clu_il_sectional');
							var CurrentSequenceNumberSectionalId = SequenceNumberRecord.getFieldValue('custrecord_il_seqnumb_real_sectional');

							if (CurrentTransactionSectionalId){
								if (CurrentTransactionSectionalId != CurrentSequenceNumberSectionalId){
									if (_languageIsIT()) {
										errorMessage = 'Il sezionale della transazione non corrisponde con il sezionale del numero sequenza.'
									} else {
										errorMessage = 'Transaction sectional does not match with sequence number sectional.'
									}
								} else {
									if (CurrentSequenceNumber != CurrentTransactionNumber){

										if (_languageIsIT()) {
											errorMessage = 'Il numero della transazione non corrisponde con il numero del numero sequenza.'
										} else {
											errorMessage = 'Transaction number does not match with sequence number'
										}
									} else {
										if (SequenceNumberDateAsInteger != CurrentTransactionDateAsInteger){
											if (_languageIsIT()) {
												errorMessage = 'La data della transazione non corrisponde con la data del numero sequenza.'
											} else {
												errorMessage = 'Transaction number does not match with sequence number date.'
											}
										} else {
											var TransactionsReferringSeqNumberFilters = [];

											// aggiungo il filtro contenente gli ID dei buchi estratti
											TransactionsReferringSeqNumberFilters.push(new nlobjSearchFilter('custbody_clu_il_sequence_number', null, 'anyOf', SequenceNumberID));

											// estraggo le transazioni che puntano a questo sequence number
											var TransactionsReferringSeqNumb = getResults({
												ssid: 'customsearch_clu_il_tran_rel_to_seqnumb',
												filters: TransactionsReferringSeqNumberFilters
											});

											if (TransactionsReferringSeqNumb.length != 1){
												if (_languageIsIT()) {
													errorMessage = 'Il numero di sequenza di questa transazione appartiene anche ad altre transazioni, n. transazioni: ' + TransactionsReferringSeqNumb.length
												} else {
													errorMessage = 'Current transaction sequence number belongs to other transactions, n. of transaction: ' + TransactionsReferringSeqNumb.length
												}
											}
										}
									}
								}
							}
						} else {
							if (_languageIsIT()) {
								errorMessage = 'La transazione non è stata numerata.'
							} else {
								errorMessage = 'Transaction has not been numbered.'
							}
						}
					} else {
						if (_languageIsIT()) {
							errorMessage = 'Il Tax Summary non è stato generato.'
						} else {
							errorMessage = 'Tax summary has not been created.'
						}
					}

					if (errorMessage){
						alertMessage += errorMessage;
					}

					var HtmlValue = '<span id="custpage_clu_il_tran_integrity_val" style="background-color: red; color: white; padding: 5PX;line-height: 40px;">' + alertMessage + '</span>';
					alertField.setDefaultValue(HtmlValue);

					TransactionIsInError = true;
				};

			} catch(exc){

				if (_languageIsIT()) {
					alertMessage = "ATTENZIONE: impossibile determinare integrità transazione; Contattare il support. ERRORE: ";
					errorMessage = exc.toString();
				} else {
					alertMessage = "WARNING: impossible to determine transaction integrity; Please contact support. ERROR: ";
					errorMessage = exc.toString();
				}

				if (errorMessage){
					alertMessage += errorMessage;
				}

				var HtmlValue = '<span id="custpage_clu_il_tran_integrity_val" style="background-color: red; color: white; padding: 5PX;line-height: 40px;">' + alertMessage + '</span>';
				alertField.setDefaultValue(HtmlValue);
			}


			nlapiLogExecution('AUDIT', '_manageTransactionIntegrity', 'End, event: ' + type + ' TransactionIsInError: ' + TransactionIsInError);

			return TransactionIsInError;
		};

		function _evaluateAndSaveTaxSummary_BaseAmounts(currentRecord, type) {
			nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_BaseAmounts', 'Begin');
			// evaluate tax summary base amounts
			var recordType = currentRecord.getFieldValue('type');
			nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_BaseAmounts recordType ', 'recordType: ' + recordType);

			if (recordType == "vendcred"       // VendorCredit
				|| recordType == "vendbill"    // VendorBill
				|| recordType == "custinvc"    // Invoice
				|| recordType == "custcred"    // CreditMemo
				|| recordType == "cashsale"    // CashSale
				|| recordType == "cashrfnd") { // CashRefunds

				nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_BaseAmounts eventType ', 'type: ' + type);
				if (type == 'create' || type == 'copy' || type == 'edit') {
					//clu.form.IL.Transaction.func.verboseDebug_BeforeSubmit({sMsg: 'create, copy or edit'});
					var taxSummaryObj = {};
					var taxCodeId = null;

					var sublistToScan = ['item',    //Items
						'itemcost', //BillableItems
						'expense',  //Expenses
						'expcost',  //BillableExpenses
						'time'];    //BillableTime

					//going to get taxCodeIds of current transaction
					var taxCodeIds = [];
					for (var iCount_Sublist = 0; iCount_Sublist < sublistToScan.length; iCount_Sublist++) {
						var currentSublistId = sublistToScan[iCount_Sublist];
						var totalLineCount = nlapiGetLineItemCount(currentSublistId);
						for (var iCount_Lines = 1; iCount_Lines <= totalLineCount; iCount_Lines++) {
							taxCodeId = nlapiGetLineItemValue(currentSublistId, 'taxcode', iCount_Lines);
							apply = nlapiGetLineItemValue(currentSublistId, 'apply', iCount_Lines);

							nlapiLogExecution('AUDIT', 'intactness  ', 'sublist: ' + sublistToScan[iCount_Sublist] + ' current iCount_Lines: ' + iCount_Lines + ' taxCodeId: ' + taxCodeId + ' apply: ' + apply);
							if (taxCodeId) {

								if ((!apply || apply == 'T')){
									nlapiLogExecution('AUDIT', 'intactness  ', 'Adding tax code of sublist, no apply columns or apply is equal to T');

									if (taxCodeIds.indexOf(taxCodeId) < 0) {
										taxCodeIds.push(taxCodeId);
									}
								}
							}
						}
					}
					nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_BaseAmounts  ', 'going to get shippingCost tax code id');
					var shippingTaxCodeId = _beforeLoad_getNewFieldValue(type, 'shippingtaxcode');
					if (shippingTaxCodeId) {
						if (taxCodeIds.indexOf(shippingTaxCodeId) < 0) {
							taxCodeIds.push(shippingTaxCodeId);
						}
					}
					nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_BaseAmounts  ', 'going to get handlingCost tax code id');
					var handlingTaxCodeId = _beforeLoad_getNewFieldValue(type, 'handlingtaxcode');
					if (handlingTaxCodeId) {
						if (taxCodeIds.indexOf(handlingTaxCodeId) < 0) {
							taxCodeIds.push(handlingTaxCodeId);
						}
					}

					if(taxCodeIds.length < 1) {
						throw 'Founds 0 tax codes in this transaction'
					}
					var taxCodesSrc = search.getResults({
						'ssid': 'customsearch_clu_il_rch_taxcodes',
						'filters': [new nlobjSearchFilter('internalId', null, 'anyof', taxCodeIds)]
					});
					var parentIds = _.compact(_.uniq(_.pluck(taxCodesSrc, 'parent')));
					var taxCodesSrcObjGroupedById = _.groupBy(taxCodesSrc, 'internalid');

					var parentTaxCodesSrcObjGroupedById = {};
					if(parentIds.length > 0) {
						var parentTaxCodesSrc = search.getResults({
							'ssid': 'customsearch_clu_il_rch_taxcodes',
							'filters': [new nlobjSearchFilter('internalId', null, 'anyof', parentIds)]
						});
						parentTaxCodesSrcObjGroupedById = _.indexBy(parentTaxCodesSrc, 'internalid');
					}
					nlapiLogExecution('AUDIT', 'intactness', 'taxCodeId: ' + JSON.stringify(taxCodeId));
					nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_BaseAmounts', 'taxCodesSrcObjGroupedById: ' + JSON.stringify(taxCodesSrcObjGroupedById));
					nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_BaseAmounts', 'parentTaxCodesSrcObjGroupedById: ' + JSON.stringify(parentTaxCodesSrcObjGroupedById));


					for (var iCount_Sublist = 0; iCount_Sublist < sublistToScan.length; iCount_Sublist++) {
						var currentSublistId = sublistToScan[iCount_Sublist];
						var totalLineCount = nlapiGetLineItemCount(currentSublistId);
						nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_BaseAmounts sublist ', 'going to scan following sublist: ' + currentSublistId + " number lines: " + totalLineCount);
						for (var iCount_Lines = 1; iCount_Lines <= totalLineCount; iCount_Lines++) {
							taxCodeId = nlapiGetLineItemValue(currentSublistId, 'taxcode', iCount_Lines);

							apply = nlapiGetLineItemValue(currentSublistId, 'apply', iCount_Lines);

							nlapiLogExecution('AUDIT', 'intactness  ', 'sublist: ' + sublistToScan[iCount_Sublist] + ' current iCount_Lines: ' + iCount_Lines + ' taxCodeId: ' + taxCodeId + ' apply: ' + apply);

							if (taxCodeId) {

								if ((!apply || apply == 'T')){
									nlapiLogExecution('AUDIT', 'intactness  ', 'Adding tax code of sublist, no apply columns or apply is equal to T');

									if(taxCodesSrcObjGroupedById[taxCodeId][0].isexcludetaxreports != 'T') {
										if (typeof(taxSummaryObj[taxCodeId]) == 'undefined') {
											var taxItemRecord = taxCodesSrcObjGroupedById[taxCodeId][0];

											if (!taxItemRecord) {
												throwTaxCodeUnreadableError(taxCodeId, sublistToScan[iCount_Sublist] + ' line')
											}
											taxSummaryObj[taxCodeId] = {};
											taxSummaryObj[taxCodeId].baseAmount = 0;

											var taxCodeName = taxItemRecord.itemid;
											if (!taxCodeName){
												taxCodeName = taxItemRecord.name;
											}

											taxSummaryObj[taxCodeId].name = taxCodeName;
											taxSummaryObj[taxCodeId].description = taxItemRecord.description;
											taxSummaryObj[taxCodeId].notionalTaxDebitAccount = taxItemRecord.custrecord_notional_tax_debit_account;
											nlapiLogExecution('AUDIT', 'RCHUND  ', 'taxItemRecord.custrecord_4110_nondeductible_account: ' + taxItemRecord.custrecord_4110_nondeductible_account + ' taxCodeId: ' + taxCodeId);
											nlapiLogExecution('AUDIT', 'RCHUND  ', 'taxItemRecord.custpage_4110_nondeductible_parent: ' + taxItemRecord.custrecord_4110_nondeductible_parent + ' taxCodeId: ' + taxCodeId);

											taxSummaryObj[taxCodeId].isNonDeductible = ((taxItemRecord.custrecord_4110_nondeductible_account) || (taxItemRecord.custrecord_4110_nondeductible_parent)) ? true : false;

											nlapiLogExecution('AUDIT', 'RCHUND  ', 'isNonDeductible: ' + taxSummaryObj[taxCodeId].isNonDeductible);

											taxSummaryObj[taxCodeId].isReverseCharge = taxItemRecord.isreversecharge == "T" ? true : false;

											if (!taxItemRecord) {
												nlapiLogExecution('ERROR', 'intactness', 'taxItemRecord is not valued: ' + JSON.stringify(taxCodesSrcObjGroupedById));
												nlapiLogExecution('ERROR', 'intactness', 'taxCodeId: ' + taxCodeId);
											}
											if (taxSummaryObj[taxCodeId].isReverseCharge) {
												if (typeof parentTaxCodesSrcObjGroupedById[taxItemRecord.parent] != 'undefined') {
													taxSummaryObj[taxCodeId].rate = _convertiPercInNum(parentTaxCodesSrcObjGroupedById[taxItemRecord.parent].rate);
												} else {

												}
											} else {
												var totalVatRate = taxItemRecord.custrecord_clu_il1;
												var taxItemRate = _convertiPercInNum(totalVatRate);
												if (!totalVatRate) {
													taxItemRate = _convertiPercInNum(taxItemRecord.rate);
												}
												taxSummaryObj[taxCodeId].rate = taxItemRate;
											}


										}
										var baseAmount = nlapiGetLineItemValue(currentSublistId, 'amount', iCount_Lines);
										nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_BaseAmounts sublist  line baseAmount', 'baseAmount: ' + baseAmount);
										nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_BaseAmounts sublist  baseAmount', 'line: ' + iCount_Lines);
										if(!baseAmount){
											baseAmount = 0;
										}
										// sommo i "Base amount" raggruppati per taxCode
										taxSummaryObj[taxCodeId].baseAmount += parseFloat(baseAmount);
										nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_BaseAmounts line ', 'line baseAmount formatted: ' + baseAmount);
									}
								}


							}
						}
					}
					nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_BaseAmounts discount ', 'going to check discountrate');
					var discountRate = _beforeLoad_getNewFieldValue(type, 'discountrate');
					var discountRate_Percent = 0;
					if (discountRate) {
						if (discountRate.indexOf('%') >= 0) {
							discountRate_Percent = _convertiPercInNum(discountRate);
						}
						else {
							var discountAmount = parseFloat(discountRate);
							var subtotal = nlapiGetFieldValue('subtotal');
							discountRate_Percent = (discountAmount * 100) / subtotal;
						}
					}
					nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_BaseAmounts discount ', 'discount rate: ' + discountRate_Percent + "%");
					for (var Idx_TaxItems in taxSummaryObj) {
						taxSummaryObj[Idx_TaxItems].baseAmount -= (taxSummaryObj[Idx_TaxItems].baseAmount / 100) * (discountRate_Percent * (-1));
					}


					var shipMethodId = _beforeLoad_getNewFieldValue(type, 'shipmethod');
					nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_BaseAmounts shippingCost ', 'going to check shipMethod and shippingCost');
					if (shippingTaxCodeId && shipMethodId) {
						nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_BaseAmounts shippingCost ', 'ship Method and shipping cost found, shippingTaxCodeId: ' + shippingTaxCodeId);
						if(taxCodesSrcObjGroupedById[shippingTaxCodeId][0].isexcludetaxreports != 'T') {
							if (typeof(taxSummaryObj[shippingTaxCodeId]) == 'undefined') {
								var taxItemRecord = taxCodesSrcObjGroupedById[shippingTaxCodeId][0];

								if (!taxItemRecord) {
									throwTaxCodeUnreadableError(shippingTaxCodeId, 'shipping')
								}

								taxSummaryObj[shippingTaxCodeId] = {};
								taxSummaryObj[shippingTaxCodeId].baseAmount = 0;

								var taxCodeName = taxItemRecord.itemid;
								if (!taxCodeName){
									taxCodeName = taxItemRecord.name;
								}

								taxSummaryObj[shippingTaxCodeId].name = taxCodeName;
								taxSummaryObj[shippingTaxCodeId].description = taxItemRecord.description;
								taxSummaryObj[shippingTaxCodeId].notionalTaxDebitAccount = taxItemRecord.custrecord_notional_tax_debit_account;
								taxSummaryObj[shippingTaxCodeId].isNonDeductible = ((taxItemRecord.custrecord_4110_nondeductible_account) || (taxItemRecord.custrecord_4110_nondeductible_parent)) ? true : false;
								taxSummaryObj[shippingTaxCodeId].isReverseCharge = taxItemRecord.isreversecharge == "T" ? true : false;

								if (!taxItemRecord) {
									nlapiLogExecution('ERROR', 'intactness', 'taxItemRecord is not valued: ' + JSON.stringify(taxCodesSrcObjGroupedById));
									nlapiLogExecution('ERROR', 'intactness', 'taxCodeId: ' + taxCodeId);
								}

								if (taxSummaryObj[shippingTaxCodeId].isReverseCharge) {
									if (typeof parentTaxCodesSrcObjGroupedById[taxItemRecord.parent] != 'undefined') {
										taxSummaryObj[shippingTaxCodeId].rate = _convertiPercInNum(parentTaxCodesSrcObjGroupedById[taxItemRecord.parent].rate);
									} else {

									}
								} else {
									var totalVatRate = taxItemRecord.custrecord_clu_il1;
									var taxItemRate = _convertiPercInNum(totalVatRate);
									if (!totalVatRate) {
										taxItemRate = _convertiPercInNum(taxItemRecord.rate);
									}
									taxSummaryObj[shippingTaxCodeId].rate = taxItemRate;
								}
							}
							var baseAmount = _beforeLoad_getNewFieldValue(type, 'shippingcost');
							// aggiungo il baseAmount dello shipping
							taxSummaryObj[shippingTaxCodeId].baseAmount += parseFloat(baseAmount);
							nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_BaseAmounts shippingCost ', 'ship baseAmount: ' + baseAmount);
						}
					}

					nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_BaseAmounts handlingCost ', 'going to check handling taxcode');
					if (handlingTaxCodeId) {
						nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_BaseAmounts handlingCost ', 'handlig cost found, taxCode id: ' + handlingTaxCodeId);
						if(taxCodesSrcObjGroupedById[handlingTaxCodeId][0].isexcludetaxreports != 'T') {
							if (typeof(taxSummaryObj[handlingTaxCodeId]) == 'undefined') {
								var taxItemRecord = taxCodesSrcObjGroupedById[handlingTaxCodeId][0];

								if (!taxItemRecord) {
									throwTaxCodeUnreadableError(handlingTaxCodeId, 'handling')
								}

								taxSummaryObj[handlingTaxCodeId] = {};
								taxSummaryObj[handlingTaxCodeId].baseAmount = 0;

								var taxCodeName = taxItemRecord.itemid;
								if (!taxCodeName){
									taxCodeName = taxItemRecord.name;
								}

								taxSummaryObj[handlingTaxCodeId].name = taxCodeName;
								taxSummaryObj[handlingTaxCodeId].description = taxItemRecord.description;
								taxSummaryObj[handlingTaxCodeId].notionalTaxDebitAccount = taxItemRecord.custrecord_notional_tax_debit_account;
								taxSummaryObj[handlingTaxCodeId].isNonDeductible = ((taxItemRecord.custrecord_4110_nondeductible_account) || (taxItemRecord.custrecord_4110_nondeductible_parent)) ? true : false;
								taxSummaryObj[handlingTaxCodeId].isReverseCharge = taxItemRecord.isreversecharge == "T" ? true : false;


								if (taxSummaryObj[handlingTaxCodeId].isReverseCharge) {
									if (typeof parentTaxCodesSrcObjGroupedById[taxItemRecord.parent] != 'undefined') {
										taxSummaryObj[handlingTaxCodeId].rate = _convertiPercInNum(parentTaxCodesSrcObjGroupedById[taxItemRecord.parent].rate);
									} else {

									}
								} else {
									var totalVatRate = taxItemRecord.custrecord_clu_il1;
									var taxItemRate = _convertiPercInNum(totalVatRate);
									if (!totalVatRate) {
										taxItemRate = _convertiPercInNum(taxItemRecord.rate);
									}
									taxSummaryObj[handlingTaxCodeId].rate = taxItemRate;
								}
							}
							var baseAmount = _beforeLoad_getNewFieldValue(type, 'handlingcost');
							// aggiungo il baseAmount del handling
							taxSummaryObj[handlingTaxCodeId].baseAmount += parseFloat(baseAmount);
							nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_BaseAmounts handlingCost ', 'handl baseAmount: ' + baseAmount);
						}
					}


					var submittedRec = nlapiGetNewRecord();
					nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_BaseAmounts taxSummaryObj currentTaxSummarySerialized', 'set field taxSummarySerialized, value: ' + JSON.stringify(taxSummaryObj));
					submittedRec.setFieldValue('custbody_clu_il71', JSON.stringify(taxSummaryObj));
				}
			}

			nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_BaseAmounts', 'Begin');
		};

		function _evaluateAndSaveTaxSummary_BaseAmounts_xedit(type) {
			nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_BaseAmounts_xedit', 'Begin');


			var fields = nlapiGetNewRecord().getAllFields();
			nlapiLogExecution('DEBUG', '_evaluateAndSaveTaxSummary_BaseAmounts_xedit', 'fields: ' + JSON.stringify(fields));
			var currentRecord = nlapiLoadRecord(nlapiGetRecordType(), nlapiGetRecordId());

			var recalcTaxSum = false;
			if (fields.indexOf('custbody_clu_il_force_taxsum_recalc') > -1) {
				var forceTaxSummaryRecalc = nlapiGetFieldValue("custbody_clu_il_force_taxsum_recalc") == 'T';
				nlapiLogExecution('DEBUG', '_evaluateAndSaveTaxSummary_BaseAmounts_xedit recalcTaxSum', 'xedit, currentRecord.getFieldValue("custbody_clu_il_force_taxsum_recalc"): ' + forceTaxSummaryRecalc);
				if (forceTaxSummaryRecalc) {
					nlapiLogExecution('DEBUG', '_evaluateAndSaveTaxSummary_BaseAmounts_xedit currentTaxSummarySerialized', 'xedit, nlapiGetFieldValue("custbody_clu_il71"): ' + currentRecord.getFieldValue('custbody_clu_il71'));
					recalcTaxSum = true;
				}
			}
			if (recalcTaxSum) {
				// evaluate tax summary base amounts
				var recordType = currentRecord.getFieldValue('type');
				nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_BaseAmounts_xedit recordType ', 'recordType: ' + recordType);

				if (recordType == "vendcred"       // VendorCredit
					|| recordType == "vendbill"    // VendorBill
					|| recordType == "custinvc"    // Invoice
					|| recordType == "custcred"    // CreditMemo
					|| recordType == "cashsale"    // CashSale
					|| recordType == "cashrfnd") { // CashRefunds

					nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_BaseAmounts_xedit eventType ', 'type: ' + type);
					if (type == 'xedit') {
						//clu.form.IL.Transaction.func.verboseDebug_BeforeSubmit({sMsg: 'create, copy or edit'});
						var taxSummaryObj = {};
						var taxCodeId = null;

						var sublistToScan = ['item',    //Items
							'itemcost', //BillableItems
							'expense',  //Expenses
							'expcost',  //BillableExpenses
							'time'];    //BillableTime

						//going to get taxCodeIds of current transaction
						var taxCodeIds = [];
						for (var iCount_Sublist = 0; iCount_Sublist < sublistToScan.length; iCount_Sublist++) {
							var currentSublistId = sublistToScan[iCount_Sublist];
							var totalLineCount = currentRecord.getLineItemCount(currentSublistId);
							for (var iCount_Lines = 1; iCount_Lines <= totalLineCount; iCount_Lines++) {
								taxCodeId = currentRecord.getLineItemValue(currentSublistId, 'taxcode', iCount_Lines);
								apply = currentRecord.getLineItemValue(currentSublistId, 'apply', iCount_Lines);

								nlapiLogExecution('AUDIT', 'intactness  ', 'sublist: ' + sublistToScan[iCount_Sublist] + ' current iCount_Lines: ' + iCount_Lines + ' taxCodeId: ' + taxCodeId + ' apply: ' + apply);

								if (taxCodeId) {

									if ((!apply || apply == 'T')) {
										nlapiLogExecution('AUDIT', 'intactness  ', 'Adding tax code of sublist, no apply columns or apply is equal to T');

										if (taxCodeIds.indexOf(taxCodeId) < 0) {
											taxCodeIds.push(taxCodeId);
										}
									}

								}
							}
						}

						nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_BaseAmounts_xedit  ', 'going to get shippingCost tax code id');
						var shippingTaxCodeId = _beforeLoad_getNewFieldValue(type, 'shippingtaxcode');
						if (shippingTaxCodeId) {
							if (taxCodeIds.indexOf(shippingTaxCodeId) < 0) {
								taxCodeIds.push(shippingTaxCodeId);
							}
						}

						nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_BaseAmounts_xedit  ', 'going to get handlingCost tax code id');
						var handlingTaxCodeId = _beforeLoad_getNewFieldValue(type, 'handlingtaxcode');
						if (handlingTaxCodeId) {
							if (taxCodeIds.indexOf(handlingTaxCodeId) < 0) {
								taxCodeIds.push(handlingTaxCodeId);
							}
						}

						if(taxCodeIds.length < 1) {
							throw 'Founds 0 tax codes in this transaction'
						}
						var taxCodesSrc = search.getResults({
							'ssid': 'customsearch_clu_il_rch_taxcodes',
							'filters': [new nlobjSearchFilter('internalId', null, 'anyof', taxCodeIds)]
						});

						var parentIds = _.compact(_.uniq(_.pluck(taxCodesSrc, 'parent')));
						var taxCodesSrcObjGroupedById = _.groupBy(taxCodesSrc, 'internalid');

						var parentTaxCodesSrcObjGroupedById = {};
						if(parentIds.length > 0) {
							var parentTaxCodesSrc = search.getResults({
								'ssid': 'customsearch_clu_il_rch_taxcodes',
								'filters': [new nlobjSearchFilter('internalId', null, 'anyof', parentIds)]
							});
							parentTaxCodesSrcObjGroupedById = _.indexBy(parentTaxCodesSrc, 'internalid');
						}
						nlapiLogExecution('AUDIT', 'intactness', 'taxCodeId: ' + JSON.stringify(taxCodeIds));
						nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_BaseAmounts_xedit sublist  taxCodesSrcObjGroupedById', 'taxCodesSrcObjGroupedById: ' + JSON.stringify(taxCodesSrcObjGroupedById));

						for (var iCount_Sublist = 0; iCount_Sublist < sublistToScan.length; iCount_Sublist++) {
							var currentSublistId = sublistToScan[iCount_Sublist];
							var totalLineCount = currentRecord.getLineItemCount(currentSublistId);
							nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_BaseAmounts_xedit sublist ', 'going to scan following sublist: ' + currentSublistId + " number lines: " + totalLineCount);
							for (var iCount_Lines = 1; iCount_Lines <= totalLineCount; iCount_Lines++) {
								taxCodeId = currentRecord.getLineItemValue(currentSublistId, 'taxcode', iCount_Lines);
								apply = currentRecord.getLineItemValue(currentSublistId, 'apply', iCount_Lines);

								nlapiLogExecution('AUDIT', 'intactness  ', 'sublist: ' + sublistToScan[iCount_Sublist] + ' current iCount_Lines: ' + iCount_Lines + ' taxCodeId: ' + taxCodeId + ' apply: ' + apply);
								if (taxCodeId) {

									if ((!apply || apply == 'T')) {
										nlapiLogExecution('AUDIT', 'intactness  ', 'Adding tax code of sublist, no apply columns or apply is equal to T');

										if (taxCodesSrcObjGroupedById[taxCodeId][0].isexcludetaxreports != 'T') {
											if (typeof(taxSummaryObj[taxCodeId]) == 'undefined') {
												var taxItemRecord = taxCodesSrcObjGroupedById[taxCodeId][0];

												if (!taxItemRecord) {
													throwTaxCodeUnreadableError(taxCodeId, sublistToScan[iCount_Sublist] + ' line')
												}

												taxSummaryObj[taxCodeId] = {};
												taxSummaryObj[taxCodeId].baseAmount = 0;

												var taxCodeName = taxItemRecord.itemid;
												if (!taxCodeName){
													taxCodeName = taxItemRecord.name;
												}

												taxSummaryObj[taxCodeId].name = taxCodeName;
												taxSummaryObj[taxCodeId].description = taxItemRecord.description;
												taxSummaryObj[taxCodeId].notionalTaxDebitAccount = taxItemRecord.custrecord_notional_tax_debit_account;
												taxSummaryObj[taxCodeId].isNonDeductible = ((taxItemRecord.custrecord_4110_nondeductible_account) || (taxItemRecord.custrecord_4110_nondeductible_parent)) ? true : false;
												taxSummaryObj[taxCodeId].isReverseCharge = taxItemRecord.isreversecharge == "T" ? true : false;
												if (taxSummaryObj[taxCodeId].isReverseCharge) {
													if (typeof parentTaxCodesSrcObjGroupedById[taxItemRecord.parent] != 'undefined') {
														taxSummaryObj[taxCodeId].rate = _convertiPercInNum(parentTaxCodesSrcObjGroupedById[taxItemRecord.parent].rate);
													} else {

													}
												} else {
													var totalVatRate = taxItemRecord.custrecord_clu_il1;
													var taxItemRate = _convertiPercInNum(totalVatRate);
													if (!totalVatRate) {
														taxItemRate = _convertiPercInNum(taxItemRecord.rate);
													}
													taxSummaryObj[taxCodeId].rate = taxItemRate;
												}
											}
											var baseAmount = currentRecord.getLineItemValue(currentSublistId, 'amount', iCount_Lines);
											nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_BaseAmounts_xedit sublist  line baseAmount', 'baseAmount: ' + baseAmount);
											nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_BaseAmounts_xedit sublist  baseAmount', 'line: ' + iCount_Lines);
											if(!baseAmount){
												baseAmount = 0;
											}
											// sommo i "Base amount" raggruppati per taxCode
											taxSummaryObj[taxCodeId].baseAmount += parseFloat(baseAmount);
											nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_BaseAmounts_xedit line ', 'line baseAmount formatted: ' + baseAmount);
										}

									}


								}
							}
						}
						nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_BaseAmounts_xedit discount ', 'going to check discountrate');
						var discountRate = _beforeLoad_getNewFieldValue(type, 'discountrate');
						var discountRate_Percent = 0;
						if (discountRate) {
							if (discountRate.indexOf('%') >= 0) {
								discountRate_Percent = _convertiPercInNum(discountRate);
							}
							else {
								var discountAmount = parseFloat(discountRate);
								var subtotal = currentRecord.getFieldValue('subtotal');
								discountRate_Percent = (discountAmount * 100) / subtotal;
							}
						}
						nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_BaseAmounts_xedit discount ', 'discount rate: ' + discountRate_Percent + "%");
						for (var Idx_TaxItems in taxSummaryObj) {
							taxSummaryObj[Idx_TaxItems].baseAmount -= (taxSummaryObj[Idx_TaxItems].baseAmount / 100) * (discountRate_Percent * (-1));
						}

						var shipMethodId = _beforeLoad_getNewFieldValue(type, 'shipmethod');
						nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_BaseAmounts_xedit handlingCost ', 'going to check shipMethod and shippingCost');
						if (shippingTaxCodeId && shipMethodId) {
							nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_BaseAmounts_xedit shippingCost ', 'ship Method and shipping cost found, shippingTaxCodeId: ' + shippingTaxCodeId);
							if (taxCodesSrcObjGroupedById[shippingTaxCodeId][0].isexcludetaxreports != 'T') {
								if (typeof(taxSummaryObj[shippingTaxCodeId]) == 'undefined') {
									var taxItemRecord = taxCodesSrcObjGroupedById[shippingTaxCodeId][0];

									if (!taxItemRecord) {
										throwTaxCodeUnreadableError(shippingTaxCodeId, 'shipping')
									}

									taxSummaryObj[shippingTaxCodeId] = {};
									taxSummaryObj[shippingTaxCodeId].baseAmount = 0;

									var taxCodeName = taxItemRecord.itemid;
									if (!taxCodeName){
										taxCodeName = taxItemRecord.name;
									}

									taxSummaryObj[shippingTaxCodeId].name = taxCodeName;
									taxSummaryObj[shippingTaxCodeId].description = taxItemRecord.description;
									taxSummaryObj[shippingTaxCodeId].notionalTaxDebitAccount = taxItemRecord.custrecord_notional_tax_debit_account;
									taxSummaryObj[shippingTaxCodeId].isNonDeductible = ((taxItemRecord.custrecord_4110_nondeductible_account) || (taxItemRecord.custrecord_4110_nondeductible_parent)) ? true : false;
									taxSummaryObj[shippingTaxCodeId].isReverseCharge = taxItemRecord.isreversecharge == "T" ? true : false;
									if (taxSummaryObj[shippingTaxCodeId].isReverseCharge) {
										if (typeof parentTaxCodesSrcObjGroupedById[taxItemRecord.parent] != 'undefined') {
											taxSummaryObj[shippingTaxCodeId].rate = _convertiPercInNum(parentTaxCodesSrcObjGroupedById[taxItemRecord.parent].rate);
										} else {

										}
									} else {
										var totalVatRate = taxItemRecord.custrecord_clu_il1;
										var taxItemRate = _convertiPercInNum(totalVatRate);
										if (!totalVatRate) {
											taxItemRate = _convertiPercInNum(taxItemRecord.rate);
										}
										taxSummaryObj[shippingTaxCodeId].rate = taxItemRate;
									}
								}
								var baseAmount = _beforeLoad_getNewFieldValue(type, 'shippingcost');
								// aggiungo il baseAmount dello shipping
								taxSummaryObj[shippingTaxCodeId].baseAmount += parseFloat(baseAmount);
								nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_BaseAmounts_xedit handlingCost ', 'handl baseAmount: ' + baseAmount);
							}
						}

						nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_BaseAmounts_xedit handlingCost ', 'going to check handling taxcode');
						if (handlingTaxCodeId) {
							nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_BaseAmounts_xedit handlingCost ', 'handlig cost found, taxCode id: ' + handlingTaxCodeId);
							if (taxCodesSrcObjGroupedById[handlingTaxCodeId][0].isexcludetaxreports != 'T') {
								if (typeof(taxSummaryObj[handlingTaxCodeId]) == 'undefined') {
									var taxItemRecord = taxCodesSrcObjGroupedById[handlingTaxCodeId][0];

									if (!taxItemRecord) {
										throwTaxCodeUnreadableError(handlingTaxCodeId, 'handling')
									}

									taxSummaryObj[handlingTaxCodeId] = {};
									taxSummaryObj[handlingTaxCodeId].baseAmount = 0;

									var taxCodeName = taxItemRecord.itemid;
									if (!taxCodeName){
										taxCodeName = taxItemRecord.name;
									}

									taxSummaryObj[handlingTaxCodeId].name = taxCodeName;
									taxSummaryObj[handlingTaxCodeId].description = taxItemRecord.description;
									taxSummaryObj[handlingTaxCodeId].notionalTaxDebitAccount = taxItemRecord.custrecord_notional_tax_debit_account;
									taxSummaryObj[handlingTaxCodeId].isNonDeductible = ((taxItemRecord.custrecord_4110_nondeductible_account) || (taxItemRecord.custrecord_4110_nondeductible_parent)) ? true : false;
									taxSummaryObj[handlingTaxCodeId].isReverseCharge = taxItemRecord.isreversecharge == "T" ? true : false;
									if (taxSummaryObj[handlingTaxCodeId].isReverseCharge) {
										if (typeof parentTaxCodesSrcObjGroupedById[taxItemRecord.parent] != 'undefined') {
											taxSummaryObj[handlingTaxCodeId].rate = _convertiPercInNum(parentTaxCodesSrcObjGroupedById[taxItemRecord.parent].rate);
										} else {

										}
									} else {
										var totalVatRate = taxItemRecord.custrecord_clu_il1;
										var taxItemRate = _convertiPercInNum(totalVatRate);
										if (!totalVatRate) {
											taxItemRate = _convertiPercInNum(taxItemRecord.rate);
										}
										taxSummaryObj[handlingTaxCodeId].rate = taxItemRate;
									}
								}
								var baseAmount = _beforeLoad_getNewFieldValue(type, 'handlingcost');
								// aggiungo il baseAmount del handling
								taxSummaryObj[handlingTaxCodeId].baseAmount += parseFloat(baseAmount);
								nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_BaseAmounts_xedit handlingCost ', 'handl baseAmount: ' + baseAmount);
							}
						}


						var submittedRec = nlapiGetNewRecord();
						nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_BaseAmounts_xedit taxSummaryObj currentTaxSummarySerialized', 'set field taxSummarySerialized, value: ' + JSON.stringify(taxSummaryObj));
						submittedRec.setFieldValue('custbody_clu_il71', JSON.stringify(taxSummaryObj));
					}
				}
			}
			nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_BaseAmounts_xedit', 'Begin');
		};

		function _evaluateAndSaveTaxSummary_VatAmounts(CurrentRecord, CurrentRecordId, type) {

			var taxSummaryIsOk = true;

			nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts', 'Begin');

			if (CurrentRecord && CurrentRecordId){
				nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts', 'Evaluating tax summary ');
				// evaluate tax summary vats
				var currentRecordTypeTxt = nlapiGetRecordType();
				var currentRecordType = CurrentRecord.getFieldValue('type');
				nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts ', 'recordType: ' + currentRecordType);

				if (currentRecordType == "vendcred"       // VendorCredit
					|| currentRecordType == "vendbill"    // VendorBill
					|| currentRecordType == "custinvc"    // Invoice
					|| currentRecordType == "custcred"    // CreditMemo
					|| currentRecordType == "cashsale"    // CashSale
					|| currentRecordType == "cashrfnd") { // CashRefunds

					nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts eventType ', 'type: ' + type);
					if (type == 'create' || type == 'copy' || type == 'edit') {

						var currentTaxSummaryObj = {};
						var currentTaxSummarySerialized = CurrentRecord.getFieldValue('custbody_clu_il71');
						nlapiLogExecution('DEBUG', '_evaluateAndSaveTaxSummary_VatAmounts currentTaxSummarySerialized', 'currentTaxSummarySerialized:' + currentTaxSummarySerialized);
						if (currentTaxSummarySerialized) {
							currentTaxSummaryObj = JSON.parse(currentTaxSummarySerialized);
						} else {
							nlapiLogExecution('ERROR', 'intactness _evaluateAndSaveTaxSummary_VatAmounts', 'Returning currentTaxSummarySerialized is empty');

							taxSummaryIsOk = false;
							return taxSummaryIsOk;
						}
						nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts ', 'going to search current record, internalId:' + CurrentRecordId);
						var currentTransactionLinesSrc = search.getResults({
							'ssid': 'customsearch_clu_il_taxsummary',
							'filters': [new nlobjSearchFilter('internalId', null, 'is', CurrentRecordId)],
							'cols': [{name: 'grossamount'}]
						});
						nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts  currentTransactionLinesSrc', 'currentTransactionLinesSrc: ' + JSON.stringify(currentTransactionLinesSrc));
						//determino totale iva per ogni tax code ricavandolo dalle tax line e importi in EURO se la transazione è in valuta estera
						nlapiLogExecution('AUDIT', 'NSDefectNegativeAmounts _evaluateAndSaveTaxSummary_VatAmounts ', 'going to get vat amount by tax code using amount of current record tax line');

						// fast patching because of no budget; AB forgot to match evaluated VS Gl impact for adjust vat amounts
						var VATGLAmounts = {};
						for (var iCountLine = 0; iCountLine < currentTransactionLinesSrc.length; iCountLine++) {
							var currentLine = currentTransactionLinesSrc[iCountLine];
							var isTaxLine = (currentLine.taxline == "T");
							var isMainline = (currentLine.mainline == "*");
							var isExcludedFromVAT = (currentLine.taxItem_isexcludetaxreports == "T");

							var currentTaxCodeId = currentLine.taxcode;

							if (checkIfIsExcludedFromVAT){
								nlapiLogExecution('AUDIT', 'taxCodeIsExcludedFromVATReports', 'Checking if taxCodeIsExcludedFromVATReports');
								isExcludedFromVAT = taxCodeIsExcludedFromVATReports(currentLine.taxcode);
							}

							if (!currentTaxCodeId || isExcludedFromVAT) {
								nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts ', 'Continuing, tax code is null or excluded from VAT');
								continue;
							}

							if (typeof currentTaxSummaryObj[currentTaxCodeId] == "undefined") {
								nlapiLogExecution('ERROR', 'WARNING intactness ', 'WARNING Found tax code currentTaxCodeId: ' + currentTaxCodeId + ' (' + currentTaxCodeName + ') not extracted in before submit, currentTaxSummarySerialized: ' + currentTaxSummarySerialized);
								continue;
							}

							var RecordId = nlapiGetRecordId();

							if (!RecordId){
								RecordId = '00000'
							}

							var currentTaxCodeName = currentLine.taxcode_text;
							if (isTaxLine) {
								if (typeof VATGLAmounts[currentTaxCodeId] == 'undefined'){
									VATGLAmounts[currentTaxCodeId] = 0;
									nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts VATAdjustments NSDefectNegativeAmounts', RecordId + ' TAX LINE for tax code: ' + currentTaxCodeName);
								}

								VATGLAmounts[currentTaxCodeId] = Math.round(parseFloat(currentLine.grossamount)*100)/100;

								nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts VATAdjustments NSDefectNegativeAmounts', RecordId + ' Addedd: ' + currentLine.grossamount + ' new value is ' + VATGLAmounts[currentTaxCodeId]);
							}
						}

						nlapiLogExecution('DEBUG', '_evaluateAndSaveTaxSummary_VatAmounts VATAdjustments NSDefectNegativeAmounts', RecordId + ' VATGLAmounts: ' + JSON.stringify(VATGLAmounts));

						// end of fast patch

						for (var iCountLine = 0; iCountLine < currentTransactionLinesSrc.length; iCountLine++) {
							var currentLine = currentTransactionLinesSrc[iCountLine];
							var isTaxLine = (currentLine.taxline == "T");
							var isMainline = (currentLine.mainline == "*");
							var isExcludedFromVAT = (currentLine.taxItem_isexcludetaxreports == "T");

							var currentTaxCodeId = currentLine.taxcode;

							if (checkIfIsExcludedFromVAT){
								nlapiLogExecution('AUDIT', 'taxCodeIsExcludedFromVATReports', 'Checking if taxCodeIsExcludedFromVATReports');
								isExcludedFromVAT = taxCodeIsExcludedFromVATReports(currentLine.taxcode);
							}

							if (!currentTaxCodeId || isExcludedFromVAT) {
								nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts ', 'Continuing, tax code is null or excluded from VAT');
								continue;
							}

							var currentTaxCodeName = currentLine.taxcode_text;

							if (typeof currentTaxSummaryObj[currentTaxCodeId] == "undefined") {
								nlapiLogExecution('ERROR', 'WARNING intactness ', 'WARNING Found tax code currentTaxCodeId: ' + currentTaxCodeId + ' (' + currentTaxCodeName + ') not extracted in before submit, currentTaxSummarySerialized: ' + currentTaxSummarySerialized);
								continue;
							}


							if (isTaxLine) {
								if (typeof currentTaxSummaryObj[currentTaxCodeId] != "undefined") {
									// WRONG SIGN NO UND - NO RCH
									currentTaxSummaryObj[currentTaxCodeId].amount = parseFloat(currentLine.grossamount);

									var AmountIsNegative = false;
									if (typeof currentTaxSummaryObj[currentTaxCodeId].baseAmount_EUR != 'undefined'){
										if (currentTaxSummaryObj[currentTaxCodeId].baseAmount_EUR < 0){
											nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'base amount (eur) is negative ');
											AmountIsNegative = true;
										}
									} else {
										if (typeof currentTaxSummaryObj[currentTaxCodeId].baseAmount != 'undefined'){
											if (currentTaxSummaryObj[currentTaxCodeId].baseAmount < 0){
												nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'base amount is negative ');
												AmountIsNegative = true;
											}
										} else {
											nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'Cannot understand sign of baseAmount');
											taxSummaryIsOk = false;
										}
									}

									currentTaxSummaryObj[currentTaxCodeId].amount = parseFloat(currentLine.grossamount);

									if (AmountIsNegative){
										if (currentTaxSummaryObj[currentTaxCodeId].amount >0){
											nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'changing sign because BASE amount is positive and vat amount is negative');
											currentTaxSummaryObj[currentTaxCodeId].amount = currentTaxSummaryObj[currentTaxCodeId].amount
										}
									} else {
										if (currentTaxSummaryObj[currentTaxCodeId].amount <0){
											nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'changing sign because VAT amount is negative and vat amount is positive');
											currentTaxSummaryObj[currentTaxCodeId].amount = currentTaxSummaryObj[currentTaxCodeId].amount
										}
									}

									nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'Found tax code currentTaxCodeId: ' + currentTaxCodeId + ' currentTaxSummaryObj: ' + JSON.stringify(currentTaxSummaryObj));

								}
								else {
									nlapiLogExecution('ERROR', 'intactness ', 'Found tax code currentTaxCodeId: ' + currentTaxCodeId + ') not extracted in before submit, currentTaxSummarySerialized: ' + currentTaxSummarySerialized);
									continue;
									// if transaction search extracts tax codes not present in tax summary object it's not a problem since we esplicitily
									// loop interesting transaction lines into transactions

									//throw "TxSumExc001: trovato seguente tax code " + currentTaxCodeName + "(Id: " + currentTaxCodeId + ") nelle tax line che non è stato processato in fase di beforeSubmit"
								}
							}

							//determino la valuta, se diversa da euro aggiungo nuovo nodo nell'oggetto tax summary con gli importi in euro
							var currentCurrency = currentLine.currency_text;
							var currencyIsNotEur = false;
							if (currentCurrency) {
								currencyIsNotEur = (currentCurrency.toLowerCase().indexOf('eur') == -1);
							}
							nlapiLogExecution('DEBUG', '_evaluateAndSaveTaxSummary_VatAmounts ', 'currencyIsNotEur:' + currencyIsNotEur);

							currentTaxSummaryObj[currentTaxCodeId].currencyIsNotEur = currencyIsNotEur;

							if (currencyIsNotEur) {
								if (!isMainline && !isTaxLine) {
									var itemType = currentLine.item_type;
									var isSubtotalItem = (itemType == 'Subtotal');
									var lineGrossAmount = (currentLine.grossamount ? parseFloat(currentLine.grossamount) : 0);
									var lineCreditAmount = (currentLine.creditamount ? parseFloat(currentLine.creditamount) : 0);
									var lineDebitAmount = (currentLine.debitamount ? parseFloat(currentLine.debitamount) : 0);
									var linenDiscountAmount = (currentLine.discountamount ? parseFloat(currentLine.discountamount) : 0);
									var amountTax = (currentLine.taxamount ? parseFloat(currentLine.taxamount) : 0);

									var notDiscountedAndMarkuppedAmountNet = 0;
									if (lineDebitAmount > 0) {
										nlapiLogExecution('DEBUG', 'NSDefectOLDNegativeAmounts ', 'lineDebitAmount is > 0, changing sign');
										notDiscountedAndMarkuppedAmountNet = lineDebitAmount * -1;
									}
									if (lineCreditAmount > 0) {
										//nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'lineCreditAmount is > 0, changing sign');
										notDiscountedAndMarkuppedAmountNet = lineCreditAmount;
									}

									var netamountnotax = (currentLine.netamountnotax ? parseFloat(currentLine.netamountnotax) : 0);
									var lineGrossAmount = (currentLine.grossamount ? parseFloat(currentLine.grossamount) : 0);
									var lineCreditAmountNEW = (currentLine.creditamount ? parseFloat(currentLine.creditamount) : 0);
									var lineDebitAmountNEW = (currentLine.debitamount ? parseFloat(currentLine.debitamount) : 0);
									var linenDiscountAmountNEW = (currentLine.discountamount ? parseFloat(currentLine.discountamount) : 0);
									var amountTaxNEW = (currentLine.taxamount ? parseFloat(currentLine.taxamount) : 0);

									// determine sign from netamountnotax
									if (typeof currentTaxSummaryObj[currentTaxCodeId] != "undefined") {
										var lineHasBeenInsertedAsNegativeValue = currentTaxSummaryObj[currentTaxCodeId].baseAmount < 0;
									}

									// get value from debit/credit
									var notDiscountedAndMarkuppedAmountNetNEW = 0;
									if (lineCreditAmountNEW > 0) {
										notDiscountedAndMarkuppedAmountNetNEW = lineCreditAmountNEW;
									} else {
										notDiscountedAndMarkuppedAmountNetNEW = lineDebitAmountNEW * -1;
									}
									notDiscountedAndMarkuppedAmountNetNEW = lineGrossAmount;

									var OriginalValueWasNegative = netamountnotax < 0;

									// absolute value of debit/credit
									notDiscountedAndMarkuppedAmountNetNEW = +notDiscountedAndMarkuppedAmountNetNEW;
									// absolute value of discount
									linenDiscountAmountNEW = +linenDiscountAmountNEW;
									// absolute value of tax amount
									amountTaxNEW = +amountTaxNEW;

									// subtract discount from debit/credit and determine discountedAmount
									var amountNetNEW = notDiscountedAndMarkuppedAmountNetNEW - linenDiscountAmountNEW;
									nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'Got amountNetNEW: ' + amountNetNEW + ' from notDiscountedAndMarkuppedAmountNetNEW: ' + notDiscountedAndMarkuppedAmountNetNEW + ' linenDiscountAmountNEW: ' + linenDiscountAmountNEW);


									// since keywords have issues with negative amounts in bill if transaction is in currency
									// after the value of discounted amount (using absolute values for avoid sign issues)
									// we restore original sign.

									// we will adjust sign at the end of the summary moving the old solution outside for each and after discounts calculation
									if (lineHasBeenInsertedAsNegativeValue){
										if (amountNetNEW > 0){
											nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'Solving KEY defect, original value is negative, changing sign to amount Net');
											amountNetNEW = amountNetNEW;
											nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'Got amountNetNEW: ' + amountNetNEW);
										}
										if (amountTaxNEW > 0){
											nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'Solving KEY defect, original value is negative, changing sign to amount Tax');
											amountTaxNEW = amountTaxNEW;
										}
									} else {
										if (amountNetNEW < 0){
											nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'Solving KEY defect, original value is positive, changing sign to amount Net');
											amountNetNEW = amountNetNEW;
											nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'Got amountNetNEW: ' + amountNetNEW);
										}
										if (amountTaxNEW < 0){
											nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'Solving KEY defect, original value is positive, changing sign to amount Tax');
											amountTaxNEW = amountTaxNEW;
										}
									}

									// change sign according to determined sign to discountedAmount and tax amount


									nlapiLogExecution('DEBUG', 'NSDefectOLDNegativeAmounts ', 'notDiscountedAndMarkuppedAmountNet: ' + notDiscountedAndMarkuppedAmountNet);
									nlapiLogExecution('DEBUG', 'NSDefectOLDNegativeAmounts ', 'linenDiscountAmount: ' + linenDiscountAmount);

									var amountNet = notDiscountedAndMarkuppedAmountNet - linenDiscountAmount;

									nlapiLogExecution('DEBUG', 'NSDefectOLDNegativeAmounts ', 'amountNet: ' + amountNet);

									if (currentRecordType == "vendcred" || currentRecordType == "vendbill") {
										amountNet = amountNet;
										amountTax = amountTax;

										nlapiLogExecution('DEBUG', 'NSDefectOLDNegativeAmounts ', 'Changed sign to net and tax amountNet: ' + amountNet);
										nlapiLogExecution('DEBUG', 'NSDefectOLDNegativeAmounts ', 'Changed sign to net and tax amountTax: ' + amountTax);

									}

									if (!isSubtotalItem && !(lineCreditAmount && lineDebitAmount)) // condizioni copiate dalla getAndNormalizeAmountforVatRegister
									{
										if (typeof currentTaxSummaryObj[currentTaxCodeId] != "undefined") {
											if (typeof currentTaxSummaryObj[currentTaxCodeId].baseAmount_EUR == "undefined") {
												currentTaxSummaryObj[currentTaxCodeId].baseAmount_EUR = 0;
												currentTaxSummaryObj[currentTaxCodeId].amount_EUR = 0;
											}

											if (UseNewSignAlgorithmFotNotEurTransactions){
												currentTaxSummaryObj[currentTaxCodeId].baseAmount_EUR += amountNetNEW;
												currentTaxSummaryObj[currentTaxCodeId].amount_EUR += amountTaxNEW;
											} else {
												currentTaxSummaryObj[currentTaxCodeId].baseAmount_EUR += amountNet;
												currentTaxSummaryObj[currentTaxCodeId].amount_EUR += amountTax;
											}


											if (amountNetNEW != amountNet || amountTaxNEW != amountTax){
												nlapiLogExecution('DEBUG', 'NSDefectNegativeAmountsFinals', 'Amounts DIFFERENT!!!!!');
											}

											nlapiLogExecution('DEBUG', 'NSDefectNegativeAmountsFinals', 'Adding amountNetNEW: ' + amountNetNEW + ' to tax code: ' + currentTaxCodeId);
											nlapiLogExecution('DEBUG', 'NSDefectNegativeAmountsFinals ', 'Adding amountNet OLD: ' + amountNet + ' to tax code: ' + currentTaxCodeId);


											nlapiLogExecution('DEBUG', 'NSDefectNegativeAmountsFinals ', 'Adding amountTaxNEW: ' + amountTaxNEW + ' to tax code: ' + currentTaxCodeId);
											nlapiLogExecution('DEBUG', 'NSDefectNegativeAmountsFinals ', 'Adding amountTax OLD: ' + amountTax + ' to tax code: ' + currentTaxCodeId);
										} else {
											nlapiLogExecution('ERROR', 'intactness ', 'Found tax code currentTaxCodeId: ' + currentTaxCodeId + ' not extracted in before submit');
											taxSummaryIsOk = false;
										}

									}
								}
							}
						}

						for (var taxCodeId in currentTaxSummaryObj) {

							if (typeof currentTaxSummaryObj[taxCodeId].currencyIsNotEur != 'undefined'){

								var lineHasBeenInsertedAsNegativeValue = currentTaxSummaryObj[taxCodeId].baseAmount < 0;
								if (lineHasBeenInsertedAsNegativeValue){
									if (currentTaxSummaryObj[taxCodeId].baseAmount_EUR > 0){
										nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts lineHasBeenInsertedAsNegativeValue', 'original value is negative, changing sign to amount Net');
										currentTaxSummaryObj[taxCodeId].baseAmount_EUR = currentTaxSummaryObj[taxCodeId].baseAmount_EUR*-1;
									}
									if (currentTaxSummaryObj[taxCodeId].amount_EUR > 0){
										nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts lineHasBeenInsertedAsNegativeValue', 'original value is negative, changing sign to amount Tax');
										currentTaxSummaryObj[taxCodeId].amount_EUR = currentTaxSummaryObj[taxCodeId].amount_EUR*-1;
									}
								} else {
									if (currentTaxSummaryObj[taxCodeId].baseAmount_EUR < 0){
										nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts lineHasBeenInsertedAsNegativeValue', 'original value is positive, changing sign to amount Net');
										currentTaxSummaryObj[taxCodeId].baseAmount_EUR = currentTaxSummaryObj[taxCodeId].baseAmount_EUR*-1;
									}
									if (currentTaxSummaryObj[taxCodeId].amount_EUR < 0){
										nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts lineHasBeenInsertedAsNegativeValue', 'original value is positive, changing sign to amount Tax');
										currentTaxSummaryObj[taxCodeId].amount_EUR = currentTaxSummaryObj[taxCodeId].amount_EUR*-1;
									}
								}



							}

							if(currentTaxSummaryObj[taxCodeId].amount<0) {
								currentTaxSummaryObj[taxCodeId].amount = currentTaxSummaryObj[taxCodeId].amount*-1;
							}
							if(currentTaxSummaryObj[taxCodeId].notionalTaxDebitAccount<0) {
								currentTaxSummaryObj[taxCodeId].notionalTaxDebitAccount = currentTaxSummaryObj[taxCodeId].notionalTaxDebitAccount*-1;
							}
							if(currentTaxSummaryObj[taxCodeId].nonDeductibleVatAmount<0) {
								currentTaxSummaryObj[taxCodeId].nonDeductibleVatAmount = currentTaxSummaryObj[taxCodeId].nonDeductibleVatAmount*-1;
							}
						}

						//determino iva indetraibile e iva detraibile per tax code non reverse charge


						nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts NSDefectNegativeAmounts ', 'going to get vat deductible/nonDeductible amount by tax code using amount of current record gl lines');
						for (var taxCodeId in currentTaxSummaryObj) {
							var isReverseChargeTaxCode = currentTaxSummaryObj[taxCodeId].isReverseCharge;
							var isNonDeductibleTaxCode = currentTaxSummaryObj[taxCodeId].isNonDeductible;
							nlapiLogExecution('AUDIT', 'NSDefectNegativeAmounts ', 'working for tax code ID: ' + taxCodeId + ' isReverseChargeTaxCode: ' + isReverseChargeTaxCode + ' isNonDeductibleTaxCode: ' + isNonDeductibleTaxCode);

							nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts NSDefectNegativeAmounts ', 'isNonDeductibleTaxCode:' + isNonDeductibleTaxCode);
							nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts NSDefectNegativeAmounts ', 'isReverseChargeTaxCode:' + isReverseChargeTaxCode);
							if (isNonDeductibleTaxCode && !isReverseChargeTaxCode) {
								nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts NSDefectNegativeAmounts ', '***************');
								var currentTaxCodeNonDeductibleAmount = 0;
								for (var iCountLine = 0; iCountLine < currentTransactionLinesSrc.length; iCountLine++) {
									var currentLine = currentTransactionLinesSrc[iCountLine];
									var currentLineIsCustomGL = (currentLine.customgl == 'T');
									var currentLineCustomScript = currentLine.customscript;
									currentLineCustomScript = (currentLineCustomScript ? currentLineCustomScript.toLowerCase() : '');
									var currentLineIsSupplementaryTaxCalculation = currentLineCustomScript == 'supplementary tax calculation';
									var currentLineMemo = currentLine.memo;
									currentLineMemo = (currentLineMemo ? currentLineMemo.toLowerCase() : '');
									var currentLineIsNonDeductible = false;
									var currentLineTaxCodeReferenceId;
									if (currentLineMemo.indexOf('non-deductible tax|tax code:') == 0) {
										currentLineIsNonDeductible = true;
										currentLineTaxCodeReferenceId = currentLineMemo.replace('non-deductible tax|tax code:', '');
										currentLineTaxCodeReferenceId = (currentLineTaxCodeReferenceId ? parseInt(currentLineTaxCodeReferenceId) : null); //TODO chiedere ad andrea se è corretto eseguire questa riga
									}

									nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts NSDefectNegativeAmounts ', 'currentLineIsNonDeductible:' + currentLineIsNonDeductible);
									nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts NSDefectNegativeAmounts ', 'isNonDeductibleTaxCode:' + isNonDeductibleTaxCode);
									nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts NSDefectNegativeAmounts ', 'currentLineIsSupplementaryTaxCalculation:' + currentLineIsSupplementaryTaxCalculation);
									nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts NSDefectNegativeAmounts ', 'currentLineTaxCodeReferenceId:' + currentLineTaxCodeReferenceId);
									nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts NSDefectNegativeAmounts ', 'taxCodeId:' + taxCodeId);

									if (currentLineIsSupplementaryTaxCalculation && currentLineIsCustomGL && currentLineIsNonDeductible && (currentLineTaxCodeReferenceId == taxCodeId)) {
										var currentLineCreditAmount = currentLine.creditamount;
										currentLineCreditAmount = (currentLineCreditAmount ? parseFloat(currentLineCreditAmount) : 0);
										var currentLineDebitAmount = currentLine.debitamount;
										currentLineDebitAmount = (currentLineDebitAmount ? parseFloat(currentLineDebitAmount) : 0);
										var currentLineGrossAmount = currentLine.grossamount;
										currentLineGrossAmount = (currentLineGrossAmount ? parseFloat(currentLineGrossAmount) : 0);

										nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'tax code ID: ' + taxCodeId + 'currentLineCreditAmount: ' + currentLineCreditAmount);
										nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'tax code ID: ' + taxCodeId + 'currentLineDebitAmount: ' + currentLineDebitAmount);

										currentTaxCodeNonDeductibleAmount += (currentLineCreditAmount - currentLineDebitAmount);

										nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'currentTaxCodeNonDeductibleAmount: ' + currentTaxCodeNonDeductibleAmount);
									}
									currentTaxCodeNonDeductibleAmount = Math.abs(currentTaxCodeNonDeductibleAmount);
								}
								// WRONG SIGN UNDEDUCTIBLE

								var currentTaxCodeVatAmount = currentTaxSummaryObj[taxCodeId].amount;

								nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'tax code ID: ' + taxCodeId + ' Found tax code currentTaxCodeNonDeductibleAmount: ' + currentTaxCodeNonDeductibleAmount);
								nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'tax code ID: ' + taxCodeId + ' Found tax code currentTaxCodeVatAmount: ' + currentTaxCodeVatAmount);

								currentTaxSummaryObj[taxCodeId].nonDeductibleVatAmount = currentTaxCodeNonDeductibleAmount;
								currentTaxSummaryObj[taxCodeId].deductibleVatAmount = (currentTaxCodeVatAmount - currentTaxCodeNonDeductibleAmount);

								nlapiLogExecution('DEBUG', '_evaluateAndSaveTaxSummary_VatAmounts NSDefectNegativeAmounts ', 'nonDeductibleVatAmount: ' + currentTaxSummaryObj[taxCodeId].nonDeductibleVatAmount);
								nlapiLogExecution('DEBUG', '_evaluateAndSaveTaxSummary_VatAmounts NSDefectNegativeAmounts ', 'deductibleVatAmount: ' + currentTaxSummaryObj[taxCodeId].deductibleVatAmount);

								var AmountIsNegative = false;
								if (typeof currentTaxSummaryObj[taxCodeId].baseAmount_EUR != 'undefined'){
									if (currentTaxSummaryObj[taxCodeId].baseAmount_EUR < 0){
										nlapiLogExecution('DEBUG', '_evaluateAndSaveTaxSummary_VatAmounts NSDefectNegativeAmounts ', 'base amount (eur) is negative ');
										AmountIsNegative = true;
									}
								} else {
									if (typeof currentTaxSummaryObj[taxCodeId].baseAmount != 'undefined'){
										if (currentTaxSummaryObj[taxCodeId].baseAmount < 0){
											nlapiLogExecution('DEBUG', '_evaluateAndSaveTaxSummary_VatAmounts NSDefectNegativeAmounts ', 'base amount is negative ');
											AmountIsNegative = true;
										}
									} else {
										nlapiLogExecution('DEBUG', '_evaluateAndSaveTaxSummary_VatAmounts NSDefectNegativeAmounts ', 'Cannot understand sign of baseAmount');
										taxSummaryIsOk = false;
									}
								}

								if (AmountIsNegative){
									if (currentTaxSummaryObj[taxCodeId].nonDeductibleVatAmount >0){
										nlapiLogExecution('DEBUG', '_evaluateAndSaveTaxSummary_VatAmounts NSDefectNegativeAmounts ', 'changing sign because VAT amount is positive and vat amount is negative');
										currentTaxSummaryObj[taxCodeId].nonDeductibleVatAmount = currentTaxSummaryObj[taxCodeId].nonDeductibleVatAmount
									}
								} else {
									if (currentTaxSummaryObj[taxCodeId].nonDeductibleVatAmount <0){
										nlapiLogExecution('DEBUG', '_evaluateAndSaveTaxSummary_VatAmounts NSDefectNegativeAmounts ', 'changing sign because VAT amount is negative and vat amount is positive');
										currentTaxSummaryObj[taxCodeId].nonDeductibleVatAmount = currentTaxSummaryObj[taxCodeId].nonDeductibleVatAmount
									}
								}

								if (AmountIsNegative){
									if (currentTaxSummaryObj[taxCodeId].deductibleVatAmount >0){
										nlapiLogExecution('DEBUG', '_evaluateAndSaveTaxSummary_VatAmounts NSDefectNegativeAmounts ', 'changing sign because VAT amount is positive and vat amount is negative');
										currentTaxSummaryObj[taxCodeId].deductibleVatAmount = currentTaxSummaryObj[taxCodeId].deductibleVatAmount
									}
								} else {
									if (currentTaxSummaryObj[taxCodeId].deductibleVatAmount <0){
										nlapiLogExecution('DEBUG', '_evaluateAndSaveTaxSummary_VatAmounts NSDefectNegativeAmounts ', 'changing sign because VAT amount is negative and vat amount is positive');
										currentTaxSummaryObj[taxCodeId].deductibleVatAmount = currentTaxSummaryObj[taxCodeId].deductibleVatAmount
									}
								}
							}
						}

						//determino totale iva, iva indetraibile e iva detraibile per tax code reverse charge
						nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts ', 'going to get vat deductible, nonDeductible and total amount of reverseCharge tax codes using amount of current record gl lines');
						nlapiLogExecution('DEBUG', '_evaluateAndSaveTaxSummary_VatAmounts ', 'currentTaxSummaryObj: ' + JSON.stringify(currentTaxSummaryObj));
						for (var taxCodeId in currentTaxSummaryObj) {

							nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts RCHUND', 'Working for tax code id: ' + taxCodeId);

							var isReverseChargeTaxCode = currentTaxSummaryObj[taxCodeId].isReverseCharge;
							nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts RCHUND', 'isReverseChargeTaxCode: ' + isReverseChargeTaxCode);
							nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts RCHUND', 'isNonDeductibleTaxCode: ' + currentTaxSummaryObj[taxCodeId].isNonDeductible);
							if (isReverseChargeTaxCode) {
								var currentTaxCodeNotionalRateAmount = 0;
								var currentTaxCodeNotionalTaxDebitAccount = currentTaxSummaryObj[taxCodeId].notionalTaxDebitAccount;
								for (var iCountLine = 0; iCountLine < currentTransactionLinesSrc.length; iCountLine++) {
									var currentLine = currentTransactionLinesSrc[iCountLine];
									var currentLineIsCustomGL = (currentLine.customgl == 'T');
									var currentLineCustomScript = currentLine.customscript;
									currentLineCustomScript = (currentLineCustomScript ? currentLineCustomScript.toLowerCase() : '');
									var currentLineIsSupplementaryTaxCalculation = currentLineCustomScript == 'supplementary tax calculation';
									var currentLineMemo = currentLine.memo;
									currentLineMemo = (currentLineMemo ? currentLineMemo.toLowerCase() : '');
									var currentLineIsNotionalRate = false;
									var currentLineTaxCodeReferenceId;
									if (currentLineMemo.indexOf('reverse charge notional tax posting|tax code:') == 0) {
										currentLineIsNotionalRate = true;
										currentLineTaxCodeReferenceId = currentLineMemo.replace('reverse charge notional tax posting|tax code:', '');
										currentLineTaxCodeReferenceId = (currentLineTaxCodeReferenceId ? parseInt(currentLineTaxCodeReferenceId) : null); //TODO chiedere ad andrea se è corretto eseguire questa riga
									}
									var currentLineReferenceAccount = currentLine.account;
									nlapiLogExecution('DEBUG', '_evaluateAndSaveTaxSummary_VatAmounts ',
										'currentLineIsSupplementaryTaxCalculation: ' + currentLineIsSupplementaryTaxCalculation + '-' +
										'currentLineIsCustomGL: ' + currentLineIsCustomGL + '-' +
										'currentLineIsNotionalRate: ' + currentLineIsNotionalRate + '-' +
										'currentTaxCodeNotionalTaxDebitAccount: ' + currentTaxCodeNotionalTaxDebitAccount + '-' +
										'currentLineReferenceAccount: ' + currentLineReferenceAccount + '-' +
										'currentLineTaxCodeReferenceId: ' + currentLineTaxCodeReferenceId + '-' +
										'currentTaxCodeNotionalTaxDebitAccount: ' + currentTaxCodeNotionalTaxDebitAccount
									);

									if (currentLineIsSupplementaryTaxCalculation
										&& currentLineIsCustomGL
										&& currentLineIsNotionalRate
										&& (currentLineTaxCodeReferenceId == taxCodeId)
										&& (currentTaxCodeNotionalTaxDebitAccount == currentLineReferenceAccount)) {
										var currentLineCreditAmount = currentLine.creditamount;
										currentLineCreditAmount = (currentLineCreditAmount ? parseFloat(currentLineCreditAmount) : 0);
										var currentLineDebitAmount = currentLine.debitamount;
										currentLineDebitAmount = (currentLineDebitAmount ? parseFloat(currentLineDebitAmount) : 0);

										currentTaxCodeNotionalRateAmount += (currentLineCreditAmount - currentLineDebitAmount);
									}
								}
								// WRONG SIGN RCH
								currentTaxCodeNotionalRateAmount = Math.abs(currentTaxCodeNotionalRateAmount);

								currentTaxSummaryObj[taxCodeId].reverseCharge = {};
								currentTaxSummaryObj[taxCodeId].reverseCharge.amount = currentTaxCodeNotionalRateAmount;
								currentTaxSummaryObj[taxCodeId].reverseCharge.nonDeductibleVatAmount = 0;
								currentTaxSummaryObj[taxCodeId].reverseCharge.deductibleVatAmount = 0;

								nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts RCHUND', 'currentTaxSummaryObj[taxCodeId].isNonDeductible: ' + currentTaxSummaryObj[taxCodeId].isNonDeductible);
								nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts RCHUND', 'currentTaxCodeNotionalRateAmount: ' + currentTaxCodeNotionalRateAmount);

								if (currentTaxSummaryObj[taxCodeId].isNonDeductible) {
									currentTaxSummaryObj[taxCodeId].reverseCharge.nonDeductibleVatAmount = currentTaxCodeNotionalRateAmount;
								} else {
									currentTaxSummaryObj[taxCodeId].reverseCharge.deductibleVatAmount = currentTaxCodeNotionalRateAmount;
								}
							}
						}
						nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts', 'going to build taxSummary string');

						var currentTaxSummaryString = "";
						for (var taxCodeId in currentTaxSummaryObj) {
							var currentTaxCode = currentTaxSummaryObj[taxCodeId];

							currentTaxSummaryString += currentTaxCode.name;
							currentTaxSummaryString += ' (' + currentTaxCode.rate + '%';
							if (currentTaxCode.description) {
								currentTaxSummaryString += ', ' + currentTaxCode.description;
							}

							var amount;

							if (typeof currentTaxCode.reverseCharge != 'undefined') {
								if (typeof currentTaxCode.reverseCharge.nonDeductibleVatAmount != 'undefined' && typeof currentTaxCode.reverseCharge.deductibleVatAmount != 'undefined') {

									currentTaxCode.reverseCharge.deductibleVatAmount = AdjustVatAccordingToGLLines((Math.round(parseFloat(currentTaxCode.reverseCharge.deductibleVatAmount) *100)/100).toFixed(2), VATGLAmounts,taxCodeId)
									amount = currentTaxCode.reverseCharge.deductibleVatAmount;


								} else {
									nlapiLogExecution('ERROR', 'intactness ', 'Found tax code taxCodeId: ' + taxCodeId + ' VAT amount not found for reverse charge transaction');
									taxSummaryIsOk = false;
								}
							} else if (typeof currentTaxCode.nonDeductibleVatAmount != 'undefined' && typeof currentTaxCode.deductibleVatAmount != 'undefined') {

								currentTaxCode.deductibleVatAmount = AdjustVatAccordingToGLLines((Math.round(parseFloat(currentTaxCode.deductibleVatAmount) *100)/100).toFixed(2), VATGLAmounts,taxCodeId)
								amount = currentTaxCode.deductibleVatAmount;


							} else if (typeof currentTaxCode.amount_EUR != 'undefined') {

								currentTaxCode.amount_EUR = AdjustVatAccordingToGLLines((Math.round(parseFloat(currentTaxCode.amount_EUR) *100)/100).toFixed(2), VATGLAmounts,taxCodeId)
								amount = currentTaxCode.amount_EUR;


							} else if (typeof currentTaxCode.amount != 'undefined') {

								currentTaxCode.amount = AdjustVatAccordingToGLLines((Math.round(parseFloat(currentTaxCode.amount) *100)/100).toFixed(2), VATGLAmounts,taxCodeId)
								amount = currentTaxCode.amount;


							} else {
								nlapiLogExecution('ERROR', 'intactness ', 'Found tax code taxCodeId: ' + taxCodeId + ' VAT amount not found');
								taxSummaryIsOk = false;
							}

							var baseAmount;

							if (typeof currentTaxCode.baseAmount_EUR != 'undefined') {

								currentTaxCode.baseAmount_EUR = (Math.round(parseFloat(currentTaxCode.baseAmount_EUR) *100)/100).toFixed(2);
								baseAmount = currentTaxCode.baseAmount_EUR


							} else if (typeof currentTaxCode.baseAmount != 'undefined') {

								currentTaxCode.baseAmount = (Math.round(parseFloat(currentTaxCode.baseAmount) *100)/100).toFixed(2);
								baseAmount = currentTaxCode.baseAmount;


							} else {
								nlapiLogExecution('ERROR', 'intactness ', 'Found tax code taxCodeId: ' + taxCodeId + ' base amount not found');
								taxSummaryIsOk = false;
							}

							currentTaxSummaryString += '): ';
							if (baseAmount) {
								currentTaxSummaryString += baseAmount;
							}
							currentTaxSummaryString += '/';
							if (amount) {
								currentTaxSummaryString += amount;
							}
							currentTaxSummaryString += '\n';


						}
						nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts currentTaxSummarySerialized', 'going to submit tax summary field, value: ' + JSON.stringify(currentTaxSummaryObj));
						nlapiSubmitField(currentRecordTypeTxt, CurrentRecordId, ['custbody_clu_il71', 'custbody_clu_il20'], [JSON.stringify(currentTaxSummaryObj), currentTaxSummaryString]);

					}

				}
			}
			else {
				nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts', 'Skipping tax summary calculation because no record');
			}

			nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts', 'End, taxSummaryIsOk: ' + taxSummaryIsOk);

			return taxSummaryIsOk;


		};

		var AdjustVatAccordingToGLLines = function(vatAmount, VATGLAmounts,taxCodeId){

			var AdjustedVatAmount = vatAmount;

			if (vatAmount){
				var VatAmountIsNegative = vatAmount < 0;

				if (typeof VATGLAmounts[taxCodeId] != 'undefined'){
					var GLVatAmount = VATGLAmounts[taxCodeId];

					nlapiLogExecution('AUDIT', 'intactness VATAdjustments ', 'GLVatAmount: ' + GLVatAmount + ' vatAmount: ' + vatAmount);

					if (VatAmountIsNegative){
						if (GLVatAmount > 0){
							nlapiLogExecution('AUDIT', 'intactness VATAdjustments ', 'POSITIVE Changing sign to gl vat');
							GLVatAmount = GLVatAmount *-1;
						}
					} else {
						if (GLVatAmount < 0){
							nlapiLogExecution('AUDIT', 'intactness VATAdjustments ', 'NEGATIVE Changing sign to gl vat');
							GLVatAmount = GLVatAmount *-1;
						}
					}

					var normalizedDifference = Math.abs(Math.round((vatAmount-GLVatAmount)*100)/100)

					nlapiLogExecution('AUDIT', 'intactness VATAdjustments ', 'difference ' + normalizedDifference + ' is greather than 0.005 and lowe than 0.02: ' + (normalizedDifference > 0.005 && normalizedDifference < 0.02));

					if (normalizedDifference > 0.005 && normalizedDifference < 0.02){

						var RecId = 0
						if (GlobalCurrentRecordId){
							RecId = GlobalCurrentRecordId;
						}

						nlapiLogExecution('AUDIT', 'intactness IMPORTANTVATAdjustments ', RecId + ' - Adjusting VAT to ' + GLVatAmount);

						AdjustedVatAmount = GLVatAmount
					};

				}
			}

			return AdjustedVatAmount;

		};

		var GlobalCurrentRecordId = nlapiGetRecordId();
		function _evaluateAndSaveTaxSummary_VatAmounts_xedit() {

			var taxSummaryIsOk = true;

			nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts_xedit', 'Begin');
			// evaluate tax summary vats
			var currentRecordTypeTxt = nlapiGetRecordType();
			var currentRecordId = nlapiGetRecordId();

			var fields = nlapiGetNewRecord().getAllFields();
			nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts_xedit', 'fields: ' + JSON.stringify(fields));

			var recalcTaxSum = false;
			if (fields.indexOf('custbody_clu_il_force_taxsum_recalc') > -1) {

				nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts_xedit intactness', 'Loading and submitting record for ensure we have the current version also if transactions related fields has changed (for example tax schedule of a discount)');
				var AfterSavedRecordSafe = nlapiLoadRecord(currentRecordTypeTxt, currentRecordId);
				nlapiSubmitRecord(AfterSavedRecordSafe)
				nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts_xedit intactness', 'saved record');

				var AfterSavedRecord = nlapiLoadRecord(currentRecordTypeTxt, currentRecordId);

				var currentRecordType = AfterSavedRecord.getFieldValue('type');
				nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts_xedit ', 'recordType: ' + currentRecordType);


				var forceTaxSummaryRecalc = AfterSavedRecord.getFieldValue("custbody_clu_il_force_taxsum_recalc") == 'T';
				nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts_xedit recalcTaxSum', 'xedit, nlapiGetFieldValue("custbody_clu_il_force_taxsum_recalc"): ' + forceTaxSummaryRecalc);
				if (forceTaxSummaryRecalc) {
					recalcTaxSum = true;
				}
			}
			if (recalcTaxSum) {
				if (currentRecordType == "vendcred"       // VendorCredit
					|| currentRecordType == "vendbill"    // VendorBill
					|| currentRecordType == "custinvc"    // Invoice
					|| currentRecordType == "custcred"    // CreditMemo
					|| currentRecordType == "cashsale"    // CashSale
					|| currentRecordType == "cashrfnd") { // CashRefunds


					var currentTaxSummaryObj = {};
					var currentTaxSummarySerialized = AfterSavedRecord.getFieldValue('custbody_clu_il71');
					nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts_xedit currentTaxSummarySerialized', 'currentTaxSummarySerialized:' + currentTaxSummarySerialized);
					if (currentTaxSummarySerialized) {
						currentTaxSummaryObj = JSON.parse(currentTaxSummarySerialized);
					} else {
						nlapiLogExecution('ERROR', 'intactness ', 'Returning currentTaxSummarySerialized is empty');

						taxSummaryIsOk = false;
					}
					nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts_xedit ', 'going to search current record, internalId:' + currentRecordId);
					var currentTransactionLinesSrc = search.getResults({
						'ssid': 'customsearch_clu_il_taxsummary',
						'filters': [new nlobjSearchFilter('internalId', null, 'is', currentRecordId)],
						cols: [{name: 'grossamount'}]
					});
					nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts_xedit  currentTransactionLinesSrc', 'currentTransactionLinesSrc: ' + JSON.stringify(currentTransactionLinesSrc));

					// fast patching because of no budget; AB forgot to match evaluated VS Gl impact for adjust vat amounts
					var VATGLAmounts = {};
					for (var iCountLine = 0; iCountLine < currentTransactionLinesSrc.length; iCountLine++) {
						var currentLine = currentTransactionLinesSrc[iCountLine];
						var isTaxLine = (currentLine.taxline == "T");
						var isMainline = (currentLine.mainline == "*");
						var isExcludedFromVAT = (currentLine.taxItem_isexcludetaxreports == "T");

						var currentTaxCodeId = currentLine.taxcode;

						if (checkIfIsExcludedFromVAT){
							nlapiLogExecution('AUDIT', 'taxCodeIsExcludedFromVATReports', 'Checking if taxCodeIsExcludedFromVATReports');
							isExcludedFromVAT = taxCodeIsExcludedFromVATReports(currentLine.taxcode);
						}

						if (!currentTaxCodeId || isExcludedFromVAT) {
							nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts_xedit ', 'Continuing, tax code is null or excluded from VAT');
							continue;
						}

						var currentTaxCodeName = currentLine.taxcode_text;
						if (typeof currentTaxSummaryObj[currentTaxCodeId] == "undefined") {
							nlapiLogExecution('ERROR', 'WARNING intactness ', 'WARNING Found tax code currentTaxCodeId: ' + currentTaxCodeId + ') not extracted in before submit, currentTaxSummarySerialized: ' + currentTaxSummarySerialized);
							continue;
						}

						var RecordId = nlapiGetRecordId();

						if (!RecordId){
							RecordId = '00000'
						}

						var currentTaxCodeName = currentLine.taxcode_text;
						if (isTaxLine) {
							if (typeof VATGLAmounts[currentTaxCodeId] == 'undefined'){
								VATGLAmounts[currentTaxCodeId] = 0;
								nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts_xedit VATAdjustments NSDefectNegativeAmounts', RecordId + ' TAX LINE for tax code: ' + currentTaxCodeName);
							}

							VATGLAmounts[currentTaxCodeId] = Math.round(parseFloat(currentLine.grossamount)*100)/100;

							nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts_xedit VATAdjustments NSDefectNegativeAmounts', RecordId + ' Addedd: ' + currentLine.amount + ' new value is ' + VATGLAmounts[currentTaxCodeId]);
						}
					}

					nlapiLogExecution('DEBUG', '_evaluateAndSaveTaxSummary_VatAmounts_xedit VATAdjustments NSDefectNegativeAmounts', RecordId + ' VATGLAmounts: ' + JSON.stringify(VATGLAmounts));

					// end of fast patch


					//determino totale iva per ogni tax code ricavandolo dalle tax line e importi in EURO se la transazione è in valuta estera
					nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts_xedit ', 'going to get vat amount by tax code using amount of current record tax line');
					for (var iCountLine = 0; iCountLine < currentTransactionLinesSrc.length; iCountLine++) {
						var currentLine = currentTransactionLinesSrc[iCountLine];
						var isTaxLine = (currentLine.taxline == "T");
						var isMainline = (currentLine.mainline == "*");
						var isExcludedFromVAT = (currentLine.taxItem_isexcludetaxreports == "T");

						var currentTaxCodeId = currentLine.taxcode;

						if (checkIfIsExcludedFromVAT){
							nlapiLogExecution('AUDIT', 'taxCodeIsExcludedFromVATReports', 'Checking if taxCodeIsExcludedFromVATReports');
							isExcludedFromVAT = taxCodeIsExcludedFromVATReports(currentLine.taxcode);
						}

						if (!currentTaxCodeId || isExcludedFromVAT) {
							nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts_xedit ', 'Continuing, tax code is null or excluded from VAT');
							continue;
						}

						var currentTaxCodeName = currentLine.taxcode_text;
						if (typeof currentTaxSummaryObj[currentTaxCodeId] == "undefined") {
							nlapiLogExecution('ERROR', 'WARNING intactness ', 'WARNING Found tax code currentTaxCodeId: ' + currentTaxCodeId + ' (' + currentTaxCodeName + ') not extracted in before submit, currentTaxSummarySerialized: ' + currentTaxSummarySerialized);
							continue;
						}


						if (isTaxLine) {

							// WRONG SIGN NO RCH NO UND

							var AmountIsNegative = false;
							if (typeof currentTaxSummaryObj[currentTaxCodeId].baseAmount_EUR != 'undefined'){
								if (currentTaxSummaryObj[currentTaxCodeId].baseAmount_EUR < 0){
									nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'base amount (eur) is negative ');
									AmountIsNegative = true;
								}
							} else {
								if (typeof currentTaxSummaryObj[currentTaxCodeId].baseAmount != 'undefined'){
									if (currentTaxSummaryObj[currentTaxCodeId].baseAmount < 0){
										nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'base amount is negative ');
										AmountIsNegative = true;
									}
								} else {
									nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'Cannot understand sign of baseAmount');
									taxSummaryIsOk = false;
								}
							}

							currentTaxSummaryObj[currentTaxCodeId].amount = parseFloat(currentLine.grossamount);

							if (AmountIsNegative){
								if (currentTaxSummaryObj[currentTaxCodeId].amount >0){
									nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'changing sign because VAT amount is positive and vat amount is negative');
									currentTaxSummaryObj[currentTaxCodeId].amount = currentTaxSummaryObj[currentTaxCodeId].amount
								}
							} else {
								if (currentTaxSummaryObj[currentTaxCodeId].amount <0){
									nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'changing sign because VAT amount is negative and vat amount is positive');
									currentTaxSummaryObj[currentTaxCodeId].amount = currentTaxSummaryObj[currentTaxCodeId].amount
								}
							}

						}

						//determino la valuta, se diversa da euro aggiungo nuovo nodo nell'oggetto tax summary con gli importi in euro
						var currentCurrency = currentLine.currency_text;
						var currencyIsNotEur = false;
						if (currentCurrency) {
							currencyIsNotEur = (currentCurrency.toLowerCase().indexOf('eur') == -1);
						}

						nlapiLogExecution('DEBUG', '_evaluateAndSaveTaxSummary_VatAmounts_xedit ', 'currencyIsNotEur:' + currencyIsNotEur);

						currentTaxSummaryObj[currentTaxCodeId].currencyIsNotEur = currencyIsNotEur;


						if (currencyIsNotEur) {
							if (!isMainline && !isTaxLine) {
								var itemType = currentLine.item_type;
								var isSubtotalItem = (itemType == 'Subtotal');
								var lineGrossAmount = (currentLine.grossamount ? parseFloat(currentLine.grossamount) : 0);
								var lineCreditAmount = (currentLine.creditamount ? parseFloat(currentLine.creditamount) : 0);
								var lineDebitAmount = (currentLine.debitamount ? parseFloat(currentLine.debitamount) : 0);
								var linenDiscountAmount = (currentLine.discountamount ? parseFloat(currentLine.discountamount) : 0);
								var amountTax = (currentLine.taxamount ? parseFloat(currentLine.taxamount) : 0);

								var notDiscountedAndMarkuppedAmountNet = 0;
								if (lineDebitAmount > 0) {
									nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'lineDebitAmount: ' + lineDebitAmount);
									notDiscountedAndMarkuppedAmountNet = lineDebitAmount * -1;
								}
								if (lineCreditAmount > 0) {
									nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'lineCreditAmount: ' + lineCreditAmount);
									notDiscountedAndMarkuppedAmountNet = lineCreditAmount;
								}
								var amountNet = notDiscountedAndMarkuppedAmountNet - linenDiscountAmount;


								var netamountnotax = (currentLine.netamountnotax ? parseFloat(currentLine.netamountnotax) : 0);
								var lineGrossAmount = (currentLine.grossamount ? parseFloat(currentLine.grossamount) : 0);
								var lineCreditAmountNEW = (currentLine.creditamount ? parseFloat(currentLine.creditamount) : 0);
								var lineDebitAmountNEW = (currentLine.debitamount ? parseFloat(currentLine.debitamount) : 0);
								var linenDiscountAmountNEW = (currentLine.discountamount ? parseFloat(currentLine.discountamount) : 0);
								var amountTaxNEW = (currentLine.taxamount ? parseFloat(currentLine.taxamount) : 0);

								// determine sign from netamountnotax
								if (typeof currentTaxSummaryObj[currentTaxCodeId] != "undefined") {
									var lineHasBeenInsertedAsNegativeValue = currentTaxSummaryObj[currentTaxCodeId].baseAmount < 0;
								}

								nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'lineHasBeenInsertedAsNegativeValue: ' + lineHasBeenInsertedAsNegativeValue + ' amountTaxNEW: ' + amountTaxNEW);

								// if (currentRecordType == "vendbill" || currentRecordType == "custcred") {
								//     lineHasBeenInsertedAsNegativeValue = !lineHasBeenInsertedAsNegativeValue;
								//     nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'tran is a bill or credit memo, changing lineHasBeenInsertedAsNegativeValue');
								// }

								nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'lineHasBeenInsertedAsNegativeValue: ' + lineHasBeenInsertedAsNegativeValue + ' amountTaxNEW: ' + amountTaxNEW);

								// get value from debit/credit
								var notDiscountedAndMarkuppedAmountNetNEW = 0;
								if (lineCreditAmountNEW > 0) {
									notDiscountedAndMarkuppedAmountNetNEW = lineCreditAmountNEW;
								} else {
									notDiscountedAndMarkuppedAmountNetNEW = lineDebitAmountNEW * -1;
								}
								notDiscountedAndMarkuppedAmountNetNEW = lineGrossAmount;

								var OriginalValueWasNegative = netamountnotax < 0;

								// absolute value of debit/credit
								notDiscountedAndMarkuppedAmountNetNEW = +notDiscountedAndMarkuppedAmountNetNEW;
								// absolute value of discount
								linenDiscountAmountNEW = +linenDiscountAmountNEW;
								// absolute value of tax amount
								amountTaxNEW = +amountTaxNEW;

								// subtract discount from debit/credit and determine discountedAmount
								var amountNetNEW = notDiscountedAndMarkuppedAmountNetNEW - linenDiscountAmountNEW;
								nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'Got amountNetNEW: ' + amountNetNEW + ' from notDiscountedAndMarkuppedAmountNetNEW: ' + notDiscountedAndMarkuppedAmountNetNEW + ' linenDiscountAmountNEW: ' + linenDiscountAmountNEW);

								// since keywords have issues with negative amounts in bill if transaction is in currency
								// after the value of discounted amount (using absolute values for avoid sign issues)
								// we restore original sign.

								// we will adjust sign at the end of the summary moving the old solution outside for each and after discounts calculation
								if (lineHasBeenInsertedAsNegativeValue){
									if (amountNetNEW > 0){
										nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'Solving KEY defect, original value is negative, changing sign to amount Net');
										amountNetNEW = amountNetNEW;
										nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'Got amountNetNEW: ' + amountNetNEW);
									}
									if (amountTaxNEW > 0){
										nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'Solving KEY defect, original value is negative, changing sign to amount Tax');
										amountTaxNEW = amountTaxNEW;
									}
								} else {
									//_evaluateAndSaveTaxSummary_VatAmounts_xedit
									if (amountNetNEW < 0){
										nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'Solving KEY defect, original value is positive, changing sign to amount Net');
										amountNetNEW = amountNetNEW;
										nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'Got amountNetNEW: ' + amountNetNEW);
									}
									if (amountTaxNEW < 0){
										nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'Solving KEY defect, original value is positive, changing sign to amount Tax');
										amountTaxNEW = amountTaxNEW;
									}
								}

								nlapiLogExecution('DEBUG', 'NSDefectOLDNegativeAmounts ', 'notDiscountedAndMarkuppedAmountNet: ' + notDiscountedAndMarkuppedAmountNet);
								nlapiLogExecution('DEBUG', 'NSDefectOLDNegativeAmounts ', 'linenDiscountAmount: ' + linenDiscountAmount);


								if (!isSubtotalItem && !(lineCreditAmount && lineDebitAmount)) // condizioni copiate dalla getAndNormalizeAmountforVatRegister
								{
									if (typeof currentTaxSummaryObj[currentTaxCodeId] != "undefined") {
										if (typeof currentTaxSummaryObj[currentTaxCodeId].baseAmount_EUR == "undefined") {
											currentTaxSummaryObj[currentTaxCodeId].baseAmount_EUR = 0;
											currentTaxSummaryObj[currentTaxCodeId].amount_EUR = 0;
										}

										if (UseNewSignAlgorithmFotNotEurTransactions){
											nlapiLogExecution('DEBUG', 'NSDefectOLDNegativeAmounts ', 'ADDING ' + amountNetNEW + ' to currentTaxSummaryObj[currentTaxCodeId].baseAmount_EUR: ' + currentTaxSummaryObj[currentTaxCodeId].baseAmount_EUR);
											nlapiLogExecution('DEBUG', 'NSDefectOLDNegativeAmounts ', 'ADDING ' + amountTaxNEW + ' to currentTaxSummaryObj[currentTaxCodeId].baseAmount_EUR: ' + currentTaxSummaryObj[currentTaxCodeId].amount_EUR);

											currentTaxSummaryObj[currentTaxCodeId].baseAmount_EUR += amountNetNEW;
											currentTaxSummaryObj[currentTaxCodeId].amount_EUR += amountTaxNEW;
										} else {
											nlapiLogExecution('DEBUG', 'NSDefectOLDNegativeAmounts ', 'linenDiscountAmount: ' + linenDiscountAmount);

											currentTaxSummaryObj[currentTaxCodeId].baseAmount_EUR += amountNet;
											currentTaxSummaryObj[currentTaxCodeId].amount_EUR += amountTax;
										}

									}


								}
							}
						}
					}


					for (var taxCodeId in currentTaxSummaryObj) {

						if (typeof currentTaxSummaryObj[taxCodeId].currencyIsNotEur != 'undefined'){

							var lineHasBeenInsertedAsNegativeValue = currentTaxSummaryObj[taxCodeId].baseAmount < 0;
							if (lineHasBeenInsertedAsNegativeValue){
								if (currentTaxSummaryObj[taxCodeId].baseAmount_EUR > 0){
									nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts lineHasBeenInsertedAsNegativeValue', 'original value is negative, changing sign to amount Net');
									currentTaxSummaryObj[taxCodeId].baseAmount_EUR = currentTaxSummaryObj[taxCodeId].baseAmount_EUR*-1;
								}
								if (currentTaxSummaryObj[taxCodeId].amount_EUR > 0){
									nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts lineHasBeenInsertedAsNegativeValue', 'original value is negative, changing sign to amount Tax');
									currentTaxSummaryObj[taxCodeId].amount_EUR = currentTaxSummaryObj[taxCodeId].amount_EUR*-1;
								}
							} else {
								//_evaluateAndSaveTaxSummary_VatAmounts_xedit
								if (currentTaxSummaryObj[taxCodeId].baseAmount_EUR < 0){
									nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts lineHasBeenInsertedAsNegativeValue', 'original value is positive, changing sign to amount Net');
									currentTaxSummaryObj[taxCodeId].baseAmount_EUR = currentTaxSummaryObj[taxCodeId].baseAmount_EUR*-1;
								}
								if (currentTaxSummaryObj[taxCodeId].amount_EUR < 0){
									nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts lineHasBeenInsertedAsNegativeValue', 'original value is positive, changing sign to amount Tax');
									currentTaxSummaryObj[taxCodeId].amount_EUR = currentTaxSummaryObj[taxCodeId].amount_EUR*-1;
								}
							}



						}

						if(currentTaxSummaryObj[taxCodeId].amount<0) {
							currentTaxSummaryObj[taxCodeId].amount = currentTaxSummaryObj[taxCodeId].amount*-1;
						}
						if(currentTaxSummaryObj[taxCodeId].notionalTaxDebitAccount<0) {
							currentTaxSummaryObj[taxCodeId].notionalTaxDebitAccount = currentTaxSummaryObj[taxCodeId].notionalTaxDebitAccount*-1;
						}
						if(currentTaxSummaryObj[taxCodeId].nonDeductibleVatAmount<0) {
							currentTaxSummaryObj[taxCodeId].nonDeductibleVatAmount = currentTaxSummaryObj[taxCodeId].nonDeductibleVatAmount*-1;
						}
					}

					//determino iva indetraibile e iva detraibile per tax code non reverse charge
					nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts_xedit ', 'going to get vat deductible/nonDeductible amount by tax code using amount of current record gl lines');
					for (var taxCodeId in currentTaxSummaryObj) {
						var isReverseChargeTaxCode = currentTaxSummaryObj[taxCodeId].isReverseCharge;
						var isNonDeductibleTaxCode = currentTaxSummaryObj[taxCodeId].isNonDeductible;
						if (isNonDeductibleTaxCode && !isReverseChargeTaxCode) {
							var currentTaxCodeNonDeductibleAmount = 0;
							for (var iCountLine = 0; iCountLine < currentTransactionLinesSrc.length; iCountLine++) {
								var currentLine = currentTransactionLinesSrc[iCountLine];
								var currentLineIsCustomGL = (currentLine.customgl == 'T');
								var currentLineCustomScript = currentLine.customscript;
								currentLineCustomScript = (currentLineCustomScript ? currentLineCustomScript.toLowerCase() : '');
								var currentLineIsSupplementaryTaxCalculation = currentLineCustomScript == 'supplementary tax calculation';
								var currentLineMemo = currentLine.memo;
								currentLineMemo = (currentLineMemo ? currentLineMemo.toLowerCase() : '');
								var currentLineIsNonDeductible = false;
								var currentLineTaxCodeReferenceId;
								if (currentLineMemo.indexOf('non-deductible tax|tax code:') == 0) {
									currentLineIsNonDeductible = true;
									currentLineTaxCodeReferenceId = currentLineMemo.replace('non-deductible tax|tax code:', '');
									currentLineTaxCodeReferenceId = (currentLineTaxCodeReferenceId ? parseInt(currentLineTaxCodeReferenceId) : null); //TODO chiedere ad andrea se è corretto eseguire questa riga
								}
								if (currentLineIsSupplementaryTaxCalculation && currentLineIsCustomGL && currentLineIsNonDeductible && (currentLineTaxCodeReferenceId == taxCodeId)) {
									var currentLineCreditAmount = currentLine.creditamount;
									currentLineCreditAmount = (currentLineCreditAmount ? parseFloat(currentLineCreditAmount) : 0);
									var currentLineDebitAmount = currentLine.debitamount;
									currentLineDebitAmount = (currentLineDebitAmount ? parseFloat(currentLineDebitAmount) : 0);
									var currentLineGrossAmount = currentLine.grossamount;
									currentLineGrossAmount = (currentLineGrossAmount ? parseFloat(currentLineGrossAmount) : 0);

									nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'tax code ID: ' + taxCodeId + 'currentLineCreditAmount: ' + currentLineCreditAmount);
									nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'tax code ID: ' + taxCodeId + 'currentLineDebitAmount: ' + currentLineDebitAmount);

									currentTaxCodeNonDeductibleAmount += (currentLineCreditAmount - currentLineDebitAmount);
								}
								currentTaxCodeNonDeductibleAmount = Math.abs(currentTaxCodeNonDeductibleAmount);
							}

							// WRONG SIGN UNDEDUCTIBLE

							var currentTaxCodeVatAmount = currentTaxSummaryObj[taxCodeId].amount;

							nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'Found tax code currentTaxCodeNonDeductibleAmount: ' + currentTaxCodeNonDeductibleAmount);
							nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'Found tax code currentTaxCodeVatAmount: ' + currentTaxCodeVatAmount);

							currentTaxSummaryObj[taxCodeId].nonDeductibleVatAmount = currentTaxCodeNonDeductibleAmount;
							currentTaxSummaryObj[taxCodeId].deductibleVatAmount = (currentTaxCodeVatAmount - currentTaxCodeNonDeductibleAmount);

							nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'nonDeductibleVatAmount: ' + currentTaxSummaryObj[taxCodeId].nonDeductibleVatAmount);
							nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'deductibleVatAmount: ' + currentTaxSummaryObj[taxCodeId].deductibleVatAmount);

							var AmountIsNegative = false;
							if (typeof currentTaxSummaryObj[taxCodeId].baseAmount_EUR != 'undefined'){
								if (currentTaxSummaryObj[taxCodeId].baseAmount_EUR < 0){
									nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'base amount (eur) is negative ');
									AmountIsNegative = true;
								}
							} else {
								if (typeof currentTaxSummaryObj[taxCodeId].baseAmount != 'undefined'){
									if (currentTaxSummaryObj[taxCodeId].baseAmount < 0){
										nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'base amount is negative ');
										AmountIsNegative = true;
									}
								} else {
									nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'Cannot understand sign of baseAmount');
									taxSummaryIsOk = false;
								}
							}

							if (AmountIsNegative){
								if (currentTaxSummaryObj[taxCodeId].nonDeductibleVatAmount >0){
									nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'changing sign because VAT amount is positive and vat amount is negative');
									currentTaxSummaryObj[taxCodeId].nonDeductibleVatAmount = currentTaxSummaryObj[taxCodeId].nonDeductibleVatAmount
								}
							} else {
								if (currentTaxSummaryObj[taxCodeId].nonDeductibleVatAmount <0){
									nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'changing sign because VAT amount is negative and vat amount is positive');
									currentTaxSummaryObj[taxCodeId].nonDeductibleVatAmount = currentTaxSummaryObj[taxCodeId].nonDeductibleVatAmount
								}
							}

							if (AmountIsNegative){
								if (currentTaxSummaryObj[taxCodeId].deductibleVatAmount >0){
									nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'changing sign because VAT amount is positive and vat amount is negative');
									currentTaxSummaryObj[taxCodeId].deductibleVatAmount = currentTaxSummaryObj[taxCodeId].deductibleVatAmount
								}
							} else {
								if (currentTaxSummaryObj[taxCodeId].deductibleVatAmount <0){
									nlapiLogExecution('DEBUG', 'NSDefectNegativeAmounts ', 'changing sign because VAT amount is negative and vat amount is positive');
									currentTaxSummaryObj[taxCodeId].deductibleVatAmount = currentTaxSummaryObj[taxCodeId].deductibleVatAmount
								}
							}
						}
					}
					//determino totale iva, iva indetraibile e iva detraibile per tax code reverse charge
					nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts_xedit ', 'going to get vat deductible, nonDeductible and total amount of reverseCharge tax codes using amount of current record gl lines');
					for (var taxCodeId in currentTaxSummaryObj) {
						var isReverseChargeTaxCode = currentTaxSummaryObj[taxCodeId].isReverseCharge;
						if (isReverseChargeTaxCode) {
							var currentTaxCodeNotionalRateAmount = 0;
							var currentTaxCodeNotionalTaxDebitAccount = currentTaxSummaryObj[taxCodeId].notionalTaxDebitAccount;
							for (var iCountLine = 0; iCountLine < currentTransactionLinesSrc.length; iCountLine++) {
								var currentLine = currentTransactionLinesSrc[iCountLine];
								var currentLineIsCustomGL = (currentLine.customgl == 'T');
								var currentLineCustomScript = currentLine.customscript;
								currentLineCustomScript = (currentLineCustomScript ? currentLineCustomScript.toLowerCase() : '');
								var currentLineIsSupplementaryTaxCalculation = currentLineCustomScript == 'supplementary tax calculation';
								var currentLineMemo = currentLine.memo;
								currentLineMemo = (currentLineMemo ? currentLineMemo.toLowerCase() : '');
								var currentLineIsNotionalRate = false;
								var currentLineTaxCodeReferenceId;
								if (currentLineMemo.indexOf('reverse charge notional tax posting|tax code:') == 0) {
									currentLineIsNotionalRate = true;
									currentLineTaxCodeReferenceId = currentLineMemo.replace('reverse charge notional tax posting|tax code:', '');
									currentLineTaxCodeReferenceId = (currentLineTaxCodeReferenceId ? parseInt(currentLineTaxCodeReferenceId) : null); //TODO chiedere ad andrea se è corretto eseguire questa riga
								}
								var currentLineReferenceAccount = currentLine.account;
								if (currentLineIsSupplementaryTaxCalculation
									&& currentLineIsCustomGL
									&& currentLineIsNotionalRate
									&& (currentLineTaxCodeReferenceId == taxCodeId)
									&& (currentTaxCodeNotionalTaxDebitAccount == currentLineReferenceAccount)) {
									var currentLineCreditAmount = currentLine.creditamount;
									currentLineCreditAmount = (currentLineCreditAmount ? parseFloat(currentLineCreditAmount) : 0);
									var currentLineDebitAmount = currentLine.debitamount;
									currentLineDebitAmount = (currentLineDebitAmount ? parseFloat(currentLineDebitAmount) : 0);

									nlapiLogExecution('DEBUG', 'RCH NSDefectNegativeAmounts ', 'tax code ID: ' + taxCodeId + 'currentLineCreditAmount: ' + currentLineCreditAmount);
									nlapiLogExecution('DEBUG', 'RCH NSDefectNegativeAmounts ', 'tax code ID: ' + taxCodeId + 'currentLineDebitAmount: ' + currentLineDebitAmount);

									currentTaxCodeNotionalRateAmount += (currentLineCreditAmount - currentLineDebitAmount);
								}
							}

							// WRONG SIGN RCH
							currentTaxCodeNotionalRateAmount = Math.abs(currentTaxCodeNotionalRateAmount);


							currentTaxSummaryObj[taxCodeId].reverseCharge = {};
							currentTaxSummaryObj[taxCodeId].reverseCharge.amount = currentTaxCodeNotionalRateAmount;
							currentTaxSummaryObj[taxCodeId].reverseCharge.nonDeductibleVatAmount = 0;
							currentTaxSummaryObj[taxCodeId].reverseCharge.deductibleVatAmount = 0;
							if (currentTaxSummaryObj[taxCodeId].isNonDeductible) {
								currentTaxSummaryObj[taxCodeId].reverseCharge.nonDeductibleVatAmount = currentTaxCodeNotionalRateAmount;
							} else {
								currentTaxSummaryObj[taxCodeId].reverseCharge.deductibleVatAmount = currentTaxCodeNotionalRateAmount;
							}
						}
					}
					nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts_xedit ', 'going to build taxSummary string');
					var currentTaxSummaryString = "";
					for (var taxCodeId in currentTaxSummaryObj) {
						var currentTaxCode = currentTaxSummaryObj[taxCodeId];

						currentTaxSummaryString += currentTaxCode.name;
						currentTaxSummaryString += ' (' + currentTaxCode.rate + '%';
						if (currentTaxCode.description) {
							currentTaxSummaryString += ', ' + currentTaxCode.description;
						}

						var amount;

						if (typeof currentTaxCode.reverseCharge != 'undefined') {
							if (typeof currentTaxCode.reverseCharge.nonDeductibleVatAmount != 'undefined' && typeof currentTaxCode.reverseCharge.deductibleVatAmount != 'undefined') {

								currentTaxCode.reverseCharge.deductibleVatAmount = AdjustVatAccordingToGLLines((Math.round(parseFloat(currentTaxCode.reverseCharge.deductibleVatAmount) *100)/100).toFixed(2), VATGLAmounts,taxCodeId)
								amount = currentTaxCode.reverseCharge.deductibleVatAmount;


							} else {
								nlapiLogExecution('ERROR', 'intactness ', 'Found tax code taxCodeId: ' + taxCodeId + ' VAT amount not found for reverse charge transaction');
								taxSummaryIsOk = false;
							}
						} else if (typeof currentTaxCode.nonDeductibleVatAmount != 'undefined' && typeof currentTaxCode.deductibleVatAmount != 'undefined') {

							currentTaxCode.deductibleVatAmount = AdjustVatAccordingToGLLines((Math.round(parseFloat(currentTaxCode.deductibleVatAmount) *100)/100).toFixed(2), VATGLAmounts,taxCodeId)
							amount = currentTaxCode.deductibleVatAmount;


						} else if (typeof currentTaxCode.amount_EUR != 'undefined') {

							currentTaxCode.amount_EUR = AdjustVatAccordingToGLLines((Math.round(parseFloat(currentTaxCode.amount_EUR) *100)/100).toFixed(2), VATGLAmounts,taxCodeId)
							amount = currentTaxCode.amount_EUR;


						} else if (typeof currentTaxCode.amount != 'undefined') {

							currentTaxCode.amount = AdjustVatAccordingToGLLines((Math.round(parseFloat(currentTaxCode.amount) *100)/100).toFixed(2), VATGLAmounts,taxCodeId)
							amount = currentTaxCode.amount;


						} else {
							nlapiLogExecution('ERROR', 'intactness ', 'Found tax code taxCodeId: ' + taxCodeId + ' VAT amount not found');
							taxSummaryIsOk = false;
						}

						var baseAmount;

						if (typeof currentTaxCode.baseAmount_EUR != 'undefined') {

							currentTaxCode.baseAmount_EUR = (Math.round(parseFloat(currentTaxCode.baseAmount_EUR) *100)/100).toFixed(2);
							baseAmount = currentTaxCode.baseAmount_EUR


						} else if (typeof currentTaxCode.baseAmount != 'undefined') {

							currentTaxCode.baseAmount = (Math.round(parseFloat(currentTaxCode.baseAmount) *100)/100).toFixed(2);
							baseAmount = currentTaxCode.baseAmount;


						} else {
							nlapiLogExecution('ERROR', 'intactness ', 'Found tax code taxCodeId: ' + taxCodeId + ' base amount not found');
							taxSummaryIsOk = false;
						}

						currentTaxSummaryString += '): ';
						if (baseAmount) {
							currentTaxSummaryString += baseAmount;
						}
						currentTaxSummaryString += '/';
						if (amount) {
							currentTaxSummaryString += amount;
						}
						currentTaxSummaryString += '\n';

					}

					nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts_xedit currentTaxSummarySerialized', 'going to submit tax summary field, value: ' + JSON.stringify(currentTaxSummaryObj));

					var taxSummaryIsOkString = taxSummaryIsOk ? 'T' : 'F';

					nlapiSubmitField(currentRecordTypeTxt, currentRecordId, ['custbody_clu_il71', 'custbody_clu_il_ue_ended_ok', 'custbody_clu_il20'], [JSON.stringify(currentTaxSummaryObj), taxSummaryIsOkString, currentTaxSummaryString]);
					nlapiLogExecution('AUDIT', '_evaluateAndSaveTaxSummary_VatAmounts_xedit', 'End');
				}
			}

		};

		var ExcludedFromVatTaxCodes = null;
		var taxCodeIsExcludedFromVATReports = function(taxCodeId){

			nlapiLogExecution('AUDIT', 'taxCodeIsExcludedFromVATReports', 'taxCodeId: ' + taxCodeId);

			if (!taxCodeId){
				return false
			}

			if (!ExcludedFromVatTaxCodes){

				nlapiLogExecution('AUDIT', 'taxCodeIsExcludedFromVATReports', 'Getting tax codes excluded from VAT reports');

				ExcludedFromVatTaxCodes = search.getResults({
					ssid: 'customsearch_clu_il_excluded_from_tax'
				});//

				nlapiLogExecution('DEBUG', 'taxCodeIsExcludedFromVATReports', 'GOT tax codes excluded from VAT reports: ' + JSON.stringify(ExcludedFromVatTaxCodes));
			}

			var ExcludedFromVatTaxCodes_IndexByTaxCodeId = _.indexBy(ExcludedFromVatTaxCodes, 'id');

			if (typeof ExcludedFromVatTaxCodes_IndexByTaxCodeId[taxCodeId] != 'undefined'){
				nlapiLogExecution('AUDIT', 'taxCodeIsExcludedFromVATReports', 'YES, it s excluded');
				return true;
			} else {
				nlapiLogExecution('AUDIT', 'taxCodeIsExcludedFromVATReports', 'NO, it NOT excluded');
				return false
			}

		};

		var throwTaxCodeUnreadableError = function (taxcodeid, linetype) {

			var ItErrorMessage = 'Il tax code utilizzato non può essere estratto. Contattare il support.';
			var NonItErrorMessage = 'The tax code of this line cannot be extracted for this subsidiary. Please contact support.';

			if (taxcodeid) {
				ItErrorMessage += 'id: ' + taxcodeid;
				NonItErrorMessage += 'id: ' + taxcodeid;
			}

			if (linetype) {
				ItErrorMessage += ' tax code type: ' + linetype;
				NonItErrorMessage += ' tax code type: ' + linetype;
			}


			if (_languageIsIT()) {

				throw ItErrorMessage;
			} else {
				throw NonItErrorMessage;
			}
		};

		// BEGIN OF OLD IAL function utils
		function _convertiPercInNum(p_sPerc) {
			var nNum = 0.0;
			if (p_sPerc) {
				nNum = parseFloat(p_sPerc.replace('%', ''));
			}
			return nNum;
		};

		function _beforeLoad_getNewFieldValue(operation, fieldId) {

			var returnValue = null;
			var newRecord;
			var oldRecord;
			if (operation == 'delete') {
				returnValue = null;
			}
			else if (operation == 'edit'
				|| operation == 'xedit') {
				newRecord = nlapiGetNewRecord();
				var postedFieldsIds = newRecord.getAllFields();
				if (postedFieldsIds.indexOf(fieldId) >= 0) {
					returnValue = newRecord.getFieldValue(fieldId);
				}
				else {
					oldRecord = nlapiGetOldRecord();
					returnValue = oldRecord.getFieldValue(fieldId);
				}
			}
			else if (operation == 'create'
				|| operation == 'copy') {
				newRecord = nlapiGetNewRecord();
				returnValue = newRecord.getFieldValue(fieldId);
			}
			else {
				oldRecord = nlapiLoadRecord(nlapiGetRecordType(), nlapiGetRecordId());
				returnValue = oldRecord.getFieldValue(fieldId);
			}

			return returnValue;
		};
		// END OF OLD IAL function utils
		function _languageIsIT() {
			return nlapiGetContext().getPreference('LANGUAGE') == 'it_IT'
		};

		function transactionIsApproved(Record) {
			var isApproved = true;

			var approvalstatus;
			if(Record){
				approvalstatus = Record.getFieldValue('approvalstatus');
			}else{
				approvalstatus = nlapiGetFieldValue('approvalstatus');
			}

			if ((approvalstatus == '1')
				|| (approvalstatus == '3')) {
				isApproved = false;
			}

			return isApproved;
		};

		function getNumberingConfig(currentRecord, fwConfig) {
			nlapiLogExecution("AUDIT", "sectionalClassification", "BEGIN");

			// nlapiLogExecution("AUDIT", "sectionalClassification params", "fwConfig: " + JSON.stringify(fwConfig));
			if ((!currentRecord) || (!fwConfig)) {
				throw "ERROR function sectionalClassification parametri non validi, impossibile continuare";
			}

			//initialize record info variables
			var type = currentRecord.getFieldValue('type');
			nlapiLogExecution("DEBUG", "sectionalClassification ", "record type: " + type);

			if (type != "vendcred"    // VendorCredit
				&& type != "vendbill"    // VendorBill
				&& type != "custinvc"    // Invoice
				&& type != "custcred"    // CreditMemo
				&& type != "cashsale"    // CashSale
				&& type != "cashrfnd"    // CashRefunds
				&& type != "itemship") { // ItemFulfillment
				throw "ERROR function sectionalClassification: tipo di transazione non gestito, impossibile continuare";
			}


			var ialConfiguration = fwConfig.BaseConfigValues;
			if (typeof fwConfig.SubsidiaryConfigValues != "undefined") {
				ialConfiguration = fwConfig.SubsidiaryConfigValues;
			}
			var invoiceAndCreditMemoUseSameProtocollo = (fwConfig.BaseConfigValues.Tran_InvcCreditMemoSameProgressive.value == 'T');
			var invoice_useForNonECBillSameNotationOfNazBill = (ialConfiguration.RevCh_Invoice_UseForNonECBillSameNotationOfNazBill.value == 'T');
			var bill_UseForNazBillSameNotationOfBill = (ialConfiguration.RevCh_Bill_UseForNazBillSameNotationOfBill.value == 'T');

			var isReverseChargeTransaction = false;
			if (currentRecord.getFieldValue('custbody_clu_il29')) {
				isReverseChargeTransaction = (currentRecord.getFieldValue('custbody_clu_il29') == 'T');
			}


			// TODO_ParametricEInvoice : passare il record a questa funzione
			// determinare la data e l'anno
			// se l'anno è determinabile ed è maggiore di 2018, si fa come qui sotto, altrimenti come faceva prima.

			var EInvoiceUseTheSameSectionalOfInvoice = false;
			var TranDateString = currentRecord.getFieldValue('trandate');
			if (TransactionDate){
				var TransactionDate = nlapiStringToDate(TranDateString);
				EInvoiceUseTheSameSectionalOfInvoice = EltInvoiceUseTheSameSectionalOfInvoice(TransactionDate);
			}


			var isETransacrion = false;
			if (currentRecord.getFieldValue('custbody_clu_il70')) {
				if (EInvoiceUseTheSameSectionalOfInvoice){
					isETransacrion = false;//(currentRecord.getFieldValue('custbody_clu_il70') == 'T');
				} else {
					isETransacrion = (currentRecord.getFieldValue('custbody_clu_il70') == 'T');
				}

			}


			var isVatMossTransaction = false;
			if (currentRecord.getFieldValue('custbody_clu_il79')) {
				isVatMossTransaction = (currentRecord.getFieldValue('custbody_clu_il79') == 'T');
			}
			var isDeliveryNote = false;
			if (currentRecord.getFieldValue('custbody_clu_il9')) {
				isDeliveryNote = (currentRecord.getFieldValue('custbody_clu_il9') == 'T');
			}

			var isECPurchase = false;
			if (currentRecord.getFieldValue('custbody_clu_il21')) {
				isECPurchase = (currentRecord.getFieldValue('custbody_clu_il21') == 'T');
			}
			var isECVendCred = false;
			if (currentRecord.getFieldValue('custbody_clu_il25')) {
				isECVendCred = (currentRecord.getFieldValue('custbody_clu_il25') == 'T');
			}
			var isNonECPurchase = false;
			if (currentRecord.getFieldValue('custbody_clu_il22')) {
				isNonECPurchase = (currentRecord.getFieldValue('custbody_clu_il22') == 'T');
			}
			var isNonECVendCred = false;
			if (currentRecord.getFieldValue('custbody_clu_il26')) {
				isNonECVendCred = (currentRecord.getFieldValue('custbody_clu_il26') == 'T');
			}

			var masterTransaction_IsECPurchase, masterTransaction_IsECVendCred, masterTransaction_IsNonECPurchase, masterTransaction_IsNonECVendCred;
			//se è una trasazione revCh ed è una fattura di vendita o nota di credito vado a recuperare le info dalla  fattura di acquisto che l'ha generata
			if (isReverseChargeTransaction == true && (type == "custinvc" || type == "custcred" )) {

				var idRevChMasterTran = currentRecord.getFieldValue('custbody_clu_il30');
				var Columns = [
					new nlobjSearchColumn('custbody_clu_il21'), // IsECPurchase
					new nlobjSearchColumn('custbody_clu_il25'), // IsECVendCred
					new nlobjSearchColumn('custbody_clu_il22'), // IsNonECPurchase
					new nlobjSearchColumn('custbody_clu_il26')  // IsNonECVendCred
				];
				var Filters = [
					new nlobjSearchFilter('internalid', null, 'is', idRevChMasterTran),
					new nlobjSearchFilter('mainline', null, 'is', 'T')
				];
				var oaRst = nlapiSearchRecord('transaction', null, Filters, Columns);
				//mi aspetto sempre un solo valore
				masterTransaction_IsECPurchase = (oaRst[0].getValue('custbody_clu_il21') == 'T');
				masterTransaction_IsECVendCred = (oaRst[0].getValue('custbody_clu_il25') == 'T');
				masterTransaction_IsNonECPurchase = (oaRst[0].getValue('custbody_clu_il22') == 'T');
				masterTransaction_IsNonECVendCred = (oaRst[0].getValue('custbody_clu_il26') == 'T');
			}

			nlapiLogExecution("AUDIT", "getNumberingConfig_criteria", "classification criteria: 1)transactionType: " + type);
			nlapiLogExecution("AUDIT", "getNumberingConfig_criteria", "classification criteria: 2)invoiceAndCreditMemoUseSameProtocollo: " + invoiceAndCreditMemoUseSameProtocollo);
			nlapiLogExecution("AUDIT", "getNumberingConfig_criteria", "classification criteria: 3)invoice_useForNonECBillSameNotationOfNazBill: " + invoice_useForNonECBillSameNotationOfNazBill);
			nlapiLogExecution("AUDIT", "getNumberingConfig_criteria", "classification criteria: 4)bill_UseForNazBillSameNotationOfBill: " + bill_UseForNazBillSameNotationOfBill);
			nlapiLogExecution("AUDIT", "getNumberingConfig_criteria", "classification criteria: 5)isReverseChargeTransaction: " + isReverseChargeTransaction);
			nlapiLogExecution("AUDIT", "getNumberingConfig_criteria", "classification criteria: 6)isETransacrion: " + isETransacrion);
			nlapiLogExecution("AUDIT", "getNumberingConfig_criteria", "classification criteria: 7)isVatMossTransaction: " + isVatMossTransaction);
			nlapiLogExecution("AUDIT", "getNumberingConfig_criteria", "classification criteria: 8)isDeliveryNote: " + isDeliveryNote);
			nlapiLogExecution("AUDIT", "getNumberingConfig_criteria", "classification criteria: 9)isECPurchase: " + isECPurchase);
			nlapiLogExecution("AUDIT", "getNumberingConfig_criteria", "classification criteria: 10)isECVendCred: " + isECVendCred);
			nlapiLogExecution("AUDIT", "getNumberingConfig_criteria", "classification criteria: 12)isNonECPurchase: " + isNonECPurchase);
			nlapiLogExecution("AUDIT", "getNumberingConfig_criteria", "classification criteria: 13)isNonECVendCred: " + isNonECVendCred);
			nlapiLogExecution("AUDIT", "getNumberingConfig_criteria", "classification criteria: 14)masterTransaction_IsECPurchase: " + masterTransaction_IsECPurchase);
			nlapiLogExecution("AUDIT", "getNumberingConfig_criteria", "classification criteria: 15)masterTransaction_IsECVendCred: " + masterTransaction_IsECVendCred);
			nlapiLogExecution("AUDIT", "getNumberingConfig_criteria", "classification criteria: 16)masterTransaction_IsNonECPurchase: " + masterTransaction_IsNonECPurchase);
			nlapiLogExecution("AUDIT", "getNumberingConfig_criteria", "classification criteria: 17)masterTransaction_IsNonECVendCred: " + masterTransaction_IsNonECVendCred);

			var tranIDMask = "";
			var tranProgLen = "";
			var sectional = "";
			// TODO_NN: manage dimension
			// get dimension from current record
			// than get the sectional types (now is the variable sectional)
			// check in the sectional table with dimension (if empty dont use filter) and type

			// Invoice
			if (type == "custinvc" || (invoiceAndCreditMemoUseSameProtocollo == true && type == "custcred")) {
				if (isReverseChargeTransaction) {
					if (masterTransaction_IsECVendCred || masterTransaction_IsECPurchase) {
						nlapiLogExecution("AUDIT", "sectionalClassification_", "Auto fatture Acquisto e Auto Note Credito RevCh UE");
						tranIDMask = ialConfiguration.TranIDMask_ECBill.value;
						tranProgLen = ialConfiguration.TranProgLen_ECBill.value;
						sectional = 16;
					}
					else {
						if (invoice_useForNonECBillSameNotationOfNazBill) {
							nlapiLogExecution("AUDIT", "sectionalClassification_", "Autofatture Acquisto RevCh Nazionale");
							tranIDMask = ialConfiguration.RevCh_Invoice_TranIDMask_NazBill.value;
							tranProgLen = ialConfiguration.RevCh_Invoice_TranProgLen_NazBill.value;
							sectional = 8;
						}
						else {
							if (masterTransaction_IsNonECPurchase || masterTransaction_IsNonECVendCred) {
								nlapiLogExecution("AUDIT", "sectionalClassification_", "Auto Fatture Acquisto e Auto Note Credito RevCh EXUE");
								tranIDMask = ialConfiguration.TranIDMask_NonECBill.value;
								tranProgLen = ialConfiguration.TranProgLen_NonECBill.value;
								sectional = 17;
							}
							else {
								nlapiLogExecution("AUDIT", "sectionalClassification_", "Autofatture Acquisto RevCh Nazionale");
								tranIDMask = ialConfiguration.RevCh_Invoice_TranIDMask_NazBill.value;
								tranProgLen = ialConfiguration.RevCh_Invoice_TranProgLen_NazBill.value;
								sectional = 8;
							}
						}
					}
				}
				else {
					if (isETransacrion) {
						nlapiLogExecution("AUDIT", "sectionalClassification_", "Fattura Vandita Elettronica");
						tranIDMask = ialConfiguration.TranIDMask_eInvoice.value;
						tranProgLen = ialConfiguration.TranProgLen_eInvoice.value;
						sectional = 3;
					}
					else if (isVatMossTransaction) {
						nlapiLogExecution("AUDIT", "sectionalClassification_", "Fattura Vendite MOSS");
						tranIDMask = ialConfiguration.TranIDMask_vatMossInvoice.value;
						tranProgLen = ialConfiguration.TranProgLen_vatMossInvoice.value;
						sectional = 5;
					}
					else {
						nlapiLogExecution("AUDIT", "sectionalClassification_", "Fattura Vendita");
						tranIDMask = ialConfiguration.TranIDMask_Invoice.value;
						tranProgLen = ialConfiguration.TranProgLen_Invoice.value;
						sectional = 1;
					}
				}
			}

			// CreditMemo
			if (type == "custcred" && invoiceAndCreditMemoUseSameProtocollo == false) {
				if (isReverseChargeTransaction) {
					if (masterTransaction_IsECVendCred || masterTransaction_IsECPurchase) {
						nlapiLogExecution("AUDIT", "sectionalClassification_", "Auto fatture Acquisto e Auto Note Credito RevCh UE");
						tranIDMask = ialConfiguration.TranIDMask_ECBill.value;
						tranProgLen = ialConfiguration.TranProgLen_ECBill.value;
						sectional = 16;
					}
					else {
						if (invoice_useForNonECBillSameNotationOfNazBill) {
							nlapiLogExecution("AUDIT", "sectionalClassification_", "Autofatture Acquisto RevCh Nazionale");
							tranIDMask = ialConfiguration.RevCh_Invoice_TranIDMask_NazBill.value;
							tranProgLen = ialConfiguration.RevCh_Invoice_TranProgLen_NazBill.value;
							sectional = 8;
						}
						else {
							if (masterTransaction_IsNonECPurchase || masterTransaction_IsNonECVendCred) {
								nlapiLogExecution("AUDIT", "sectionalClassification_", "Auto Fatture Acquisto e Auto Note Credito RevCh EXUE");
								tranIDMask = ialConfiguration.TranIDMask_NonECBill.value;
								tranProgLen = ialConfiguration.TranProgLen_NonECBill.value;
								sectional = 17;
							}
							else {
								nlapiLogExecution("AUDIT", "sectionalClassification_", "Autofatture Acquisto RevCh Nazionale");
								tranIDMask = ialConfiguration.RevCh_Invoice_TranIDMask_NazBill.value;
								tranProgLen = ialConfiguration.RevCh_Invoice_TranProgLen_NazBill.value;
								sectional = 8;
							}
						}
					}
				}
				else {
					if (isETransacrion) {
						nlapiLogExecution("AUDIT", "sectionalClassification_", "Nota Credito Vendita Elettronica");
						tranIDMask = ialConfiguration.TranIDMask_eCreditMemo.value;
						tranProgLen = ialConfiguration.TranProgLen_eCreditMemo.value;
						sectional = 4;
					}
					else if (isVatMossTransaction) {
						nlapiLogExecution("AUDIT", "sectionalClassification_", "Note Credito Vendite MOSS");
						tranIDMask = ialConfiguration.TranIDMask_vatMossCreditMemo.value;
						tranProgLen = ialConfiguration.TranProgLen_vatMossCreditMemo.value;
						sectional = 6;
					}
					else {
						nlapiLogExecution("AUDIT", "sectionalClassification_", "Note Credito Vendita");
						tranIDMask = ialConfiguration.TranIDMask_CreditMemo.value;
						tranProgLen = ialConfiguration.TranProgLen_CreditMemo.value;
						sectional = 2;
					}
				}
			}

			// CashSale
			if (type == "cashsale") {
				if (isVatMossTransaction) {
					nlapiLogExecution("AUDIT", "sectionalClassification_", "Corrispettvi MOSS");
					tranIDMask = ialConfiguration.TranIDMask_vatMossCashSales.value;
					tranProgLen = ialConfiguration.TranProgLen_vatMossCashSales.value;
					sectional = 14;
				}
			}

			// CashRefunds
			if (type == "cashrfnd") {
				if (isVatMossTransaction) {
					nlapiLogExecution("AUDIT", "sectionalClassification_", "Rimborsi Corrispettvi MOSS");
					tranIDMask = ialConfiguration.TranIDMask_vatMossCashRefund.value;
					tranProgLen = ialConfiguration.TranProgLen_vatMossCashRefund.value;
					sectional = 7;
				}
			}

			// ItemFulfillment
			if (type == "itemship") {
				if (isDeliveryNote) {
					nlapiLogExecution("AUDIT", "sectionalClassification_", "Bolla DTT");
					tranIDMask = ialConfiguration.TranIDMask_DDT.value;
					tranProgLen = ialConfiguration.TranProgLen_DDT.value;
					sectional = 13;
				}
				else {
					//TODO caso ItemFulfillment non DDT numerazione progressiva standar
					nlapiLogExecution("AUDIT", "sectionalClassification_", "ItemFulfillment non DDT");
					tranIDMask = "";
					tranProgLen = "";
					sectional = 15;
				}
			}

			// VendorBill
			if (type == "vendbill" || type == "vendcred") {
				if (isECPurchase || isECVendCred) {
					nlapiLogExecution("AUDIT", "sectionalClassification_", "Fatture Acquisto e Note Credito RevCh UE");
					tranIDMask = ialConfiguration.TranIDMask_ECBill.value;
					tranProgLen = ialConfiguration.TranProgLen_ECBill.value;
					sectional = 11;

				}
				else {
					if (isNonECPurchase || isNonECVendCred) {
						nlapiLogExecution("AUDIT", "sectionalClassification_", "Fatture Acquisto e Note Credito RevCh EXUE");
						tranIDMask = ialConfiguration.TranIDMask_NonECBill.value;
						tranProgLen = ialConfiguration.TranProgLen_NonECBill.value;
						sectional = 12;
					}
					else {
						if (!bill_UseForNazBillSameNotationOfBill) {
							nlapiLogExecution("AUDIT", "sectionalClassification_", "Fattura e Note Credito Acquisto");
							tranIDMask = ialConfiguration.TranIDMask_Bill.value;
							tranProgLen = ialConfiguration.TranProgLen_Bill.value;
							sectional = 9;
						}
						else {

							// se è una vendor credit o vendor bill determino se è reverseCharge controllando i tax code sulle linee
							if ((type == "vendcred" || type == "vendbill")) {
								isReverseChargeTransaction = false;
								var sublistsId_To_Scan = ['expense', 'item'];
								for (var i = 0; i < sublistsId_To_Scan.length; i++) {
									var sublistId = sublistsId_To_Scan[i];
									var lineCount = nlapiGetLineItemCount(sublistId);
									for (var j = 1; j <= lineCount; j++) {
										// Recupera il tax code per determinare se e' di tipo reverse charge
										var idTaxItem = parseInt(nlapiGetLineItemValue(sublistId, 'taxcode', j));
										// Se il tax code non e' valorizzato ignora la riga
										if (idTaxItem != 0) {
											// Viene fatta la LoadRecord perche' il campo "Reverse Charge" non si puo' leggere in altro modo
											var recTaxItem = nlapiLoadRecord('salestaxitem', idTaxItem);
											if (recTaxItem.getFieldValue('reversecharge') == 'T') {
												isReverseChargeTransaction = true;
												nlapiLogExecution("AUDIT", "sectionalClassification", "Trovate righe con TaxCode di tipo ReverseCharge");
												break;
											}
										}
									}
									if (isReverseChargeTransaction) {
										break;
									}
								}
							}
							nlapiLogExecution("AUDIT", "getNumberingConfig_criteria", "bill_isReverseChargeTransaction: " + isReverseChargeTransaction);
							if (isReverseChargeTransaction) {
								nlapiLogExecution("AUDIT", "sectionalClassification_", "Fattura Acquisto e Note Credito RevCh Nazionale");
								tranIDMask = ialConfiguration.RevCh_TranIDMask_NazBill.value;
								tranProgLen = ialConfiguration.RevCh_TranProgLen_NazBill.value;
								sectional = 10;
							}
							else {
								nlapiLogExecution("AUDIT", "sectionalClassification_", "Fattura e Note Credito Acquisto");
								tranIDMask = ialConfiguration.TranIDMask_Bill.value;
								tranProgLen = ialConfiguration.TranProgLen_Bill.value;
								sectional = 9;
							}
						}
					}
				}
			}

			nlapiLogExecution("AUDIT", "sectionalClassification_", "tranProgLen: " + tranProgLen);
			nlapiLogExecution("AUDIT", "sectionalClassification_", "tranIDMask: " + tranIDMask);
			nlapiLogExecution("AUDIT", "sectionalClassification_", "sectional: " + sectional);
			var RetObj = {};
			RetObj.SectionalType = sectional;
			RetObj.SequenceNumberLength = tranProgLen;
			RetObj.SequenceNumberPattern = tranIDMask;

			nlapiLogExecution("AUDIT", "sectionalClassification", "END");
			return RetObj;
		};

		function _addHiddenFieldDataForClientTaxSumChecks(type, form) {
			nlapiLogExecution("AUDIT", "_addHiddenFieldDataForClientTaxSumChecks", "BEGIN");
			if (form) {

				var evenTypeField = form.addField("custpage_clu_il_taxsum_eventtype", "text");
				evenTypeField.setDefaultValue(type);
				evenTypeField.setDisplayType('hidden');

				var taxCodeSrc = search.getResults({'ssid': 'customsearch_clu_il_rch_taxcodes'});
				var taxCodesField = form.addField('custpage_clu_il_taxsum_tax_codes', 'inlinehtml');
				taxCodesField.setDefaultValue('<input type="hidden" id="CLU_il_taxsum_tax_codes" value=\'' + JSON.stringify(taxCodeSrc) + '\'>');
			}
			nlapiLogExecution("AUDIT", "_addHiddenFieldDataForClientTaxSumChecks", "END");

		};


		var _ManageTransactionDelete = function (CurrentSequenceNumberRecId, isChangingSectional) {

			nlapiLogExecution('AUDIT', 'IAL_NumberingUE _ManageTransactionDelete', 'deleting sequence number id ' + CurrentSequenceNumberRecId);

			var ShouldDelete = false;
			var StartLoadTime = new Date();
			var CurrentSequenceNumberRecord = nlapiLoadRecord('customrecord_il_seqnumb', CurrentSequenceNumberRecId);
			var SequenceNumberDateString = CurrentSequenceNumberRecord.getFieldValue('custrecord_il_seqnumb_date');
			var Subsidiary = CurrentSequenceNumberRecord.getFieldValue('custrecord_il_seqnumb_subsidiary');
			var SectionalTypeId = CurrentSequenceNumberRecord.getFieldValue('custrecord_il_seqnumb_sectional');
			var SectionalId = CurrentSequenceNumberRecord.getFieldValue('custrecord_il_seqnumb_real_sectional');

			var SequenceNumberTransactionID = CurrentSequenceNumberRecord.getFieldValue('custrecord_il_seqnumb_transaction');
			var SequenceNumberTransactionNumber = CurrentSequenceNumberRecord.getFieldText('custrecord_il_seqnumb_transaction');
			var CurrentSequenceNumber = CurrentSequenceNumberRecord.getFieldValue('custrecord_il_seqnumb_label');
			var CurrentSequenceNumberCounter = 0;

			if (!isNaN(parseInt(CurrentSequenceNumberRecord.getFieldValue('custrecord_il_seqnumb_counter'), 10))) {
				CurrentSequenceNumberCounter = parseInt(CurrentSequenceNumberRecord.getFieldValue('custrecord_il_seqnumb_counter'), 10);
			};


			var LocalisChangingSectional = false;

			if (typeof isChangingSectional != 'undefined') {
				LocalisChangingSectional = isChangingSectional
			}

			var EndLoadTime = new Date();


			var DeletingSequenceNumberDate = null;

			if (SequenceNumberDateString) {
				DeletingSequenceNumberDate = nlapiStringToDate(SequenceNumberDateString);
			}

			if (DeletingSequenceNumberDate && DeleteGapWhenPossibleIsEnabled) {
				var SolarYear = DeletingSequenceNumberDate.getFullYear();
				var ExcludeSequenceNumberID = CurrentSequenceNumberRecId;

				nlapiLogExecution('AUDIT', 'IAL_NumberingUE _ManageTransactionDelete', 'Getting last sectional date (excluding the 1 is deleting)');

				var SectionalRegisterSrc = IL_Numbering.extractSubsidiarySectionalMaxNumberDate(SolarYear, SectionalTypeId, SectionalId, Subsidiary, ExcludeSequenceNumberID);
				if (SectionalRegisterSrc.length > 0) {
					var currentMaxDate = SectionalRegisterSrc[0].custrecord_il_seqnumb_date;

					var lastSequenceNumberCounter = 100000000;
					if (!isNaN(parseInt(SectionalRegisterSrc[0].custrecord_il_seqnumb_counter, 10))) {
						lastSequenceNumberCounter = parseInt(SectionalRegisterSrc[0].custrecord_il_seqnumb_counter, 10);
					}
					;

					var LastSectionalDate = null;
					if (currentMaxDate) {
						LastSectionalDate = nlapiStringToDate(currentMaxDate);
					}

					nlapiLogExecution('AUDIT', 'IAL_NumberingUE _ManageTransactionDelete', 'DeletingSequenceNumberDate.getTime(): ' + DeletingSequenceNumberDate.getTime() + ' LastSectionalDate.getTime(): ' + LastSectionalDate.getTime());

					if (DeletingSequenceNumberDate.getTime() > LastSectionalDate.getTime()) {
						ShouldDelete = true;
					} else {

						nlapiLogExecution('AUDIT', 'IAL_NumberingUE _ManageTransactionDelete', 'CurrentSequenceNumberCounter: ' + CurrentSequenceNumberCounter + ' lastSequenceNumberCounter: ' + lastSequenceNumberCounter);

						if (CurrentSequenceNumberCounter > lastSequenceNumberCounter) {
							ShouldDelete = true;
						}
					}
				} else {
					nlapiLogExecution('AUDIT', 'IAL_NumberingUE _ManageTransactionDelete', 'Unique transaction of this sectional (no results exluding current transaction) so should delete');

					ShouldDelete = true;
				}
			}

			// AR: togliamo eliminazione del sequence number in caso sia ultimo o sia possibile farlo
			// in quanto se Netsuite da errore a valle abbiamo un sequence number cancellato senza una transazione esistente
			// tanto, non è un problema che sia impostato come buco in quanto adesso i buchi non vengono considerati come tali
			// se puntati da una transazione

			nlapiLogExecution('AUDIT', 'IAL_NumberingUE _ManageTransactionDelete', 'ShouldDelete: ' + ShouldDelete);

			nlapiLogExecution('AUDIT', 'performance IAL_NumberingUE _ManageTransactionDelete', 'LoadTime: ' + (EndLoadTime - StartLoadTime));
			nlapiLogExecution('AUDIT', 'IAL_NumberingUE _afterSubmit', 'LoadTime: ' + (EndLoadTime - StartLoadTime) + ' SequenceNumberDateString: ' + SequenceNumberDateString + ' ' +
				'SequenceNumberTransactionID: ' + SequenceNumberTransactionID + '  SequenceNumberTransactionNumber: ' + SequenceNumberTransactionNumber + '  ' +
				'CurrentSequenceNumber: ' + CurrentSequenceNumber);

			var StartLoadTime = new Date();

			CurrentSequenceNumberRecord.setFieldValue('custrecord_il_seqnumb_is_hole', 'T');
			CurrentSequenceNumberRecord.setFieldValue('custrecord_il_seqnumb_usable', 'T');
			CurrentSequenceNumberRecord.setFieldValue('custrecord_il_seqnumb_transaction', nlapiGetRecordId());

			// inutile, tanto non ci importa più che il sezionale punti o meno una transazione
			// if (isChangingSectional) {
			//     CurrentSequenceNumberRecord.setFieldValue('custrecord_il_seqnumb_transaction', null);
			// }

			nlapiLogExecution('AUDIT', 'IAL_NumberingUE _ManageTransactionDelete', 'Setting numbering hole: ' + CurrentSequenceNumberRecId);
			nlapiSubmitRecord(CurrentSequenceNumberRecord);

			var EndLoadTime = new Date();

			nlapiLogExecution('AUDIT', 'performance IAL_NumberingUE _ManageTransactionDelete', 'SubmitTime: ' + (EndLoadTime - StartLoadTime));

		};

		return {
			beforeLoad: _beforeLoad,
			beforeSubmit: _beforeSubmit,
			afterSubmit: _afterSubmit
		}
	}
);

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
};// TODO DEBITO GROSSO (funzioni duplicata)

var isPrevYearVat = function (GoingToSaveRecord) {

	var isPrevYearVat = false;

	var VatEffectiveDateValue = GoingToSaveRecord.getFieldValue('custbody_clu_il_vateffectivedate');
	var dateValue = GoingToSaveRecord.getFieldValue('trandate');

	if (VatEffectiveDateValue && dateValue) {
		var currentDate = nlapiStringToDate(dateValue);
		var currentDateYear = currentDate.getFullYear();

		var currentVatEffectiveDate = nlapiStringToDate(VatEffectiveDateValue);
		var currentVatEffectiveDateYear = currentVatEffectiveDate.getFullYear();

		if (currentVatEffectiveDateYear < currentDateYear) {
			isPrevYearVat = true;
		}
	}

	return isPrevYearVat

}

var syncTransactionYear = function (GoingToSaveRecord) {

	var dateValue = GoingToSaveRecord.getFieldValue('trandate');

	if (dateValue) {

		var currentDate = nlapiStringToDate(dateValue);
		var currentDateYear = currentDate.getFullYear();

		if (GoingToSaveRecord.getFieldValue('custbody_clu_il_tranyear') != currentDateYear) {
			GoingToSaveRecord.setFieldValue('custbody_clu_il_tranyear', currentDateYear)
		}
	}
};

var noSectional = function () {
	return {
		SectionalTypeId: null,
		SectionalId: null
	}
};

var _languageIsIT = function () {
	return nlapiGetContext().getPreference('LANGUAGE') == 'it_IT'
}

var CLU_getVatRelatedDefault = function (Items, selectedId) {

	var defaultId = null;
	var lastId = null;

	if (Items.length > 1) {

		for (var iCountItems = 0; iCountItems < Items.length; iCountItems++) {
			lastId = Items[iCountItems].id;

			if (selectedId == Items[iCountItems].id) {
				defaultId = Items[iCountItems].id;
				break;
			}

			if (Items[iCountItems].isDefault) {
				defaultId = Items[iCountItems].id;
			}
		}
	} else {
		defaultId = Items[0].id;
	}

	if (!defaultId) {
		defaultId = lastId;
	}

	return defaultId;
};

var EltInvoiceUseTheSameSectionalOfInvoice = function(tranDate) {
	var EltInvoiceUseTheSameSectionalOfInvoice = false;
	if (tranDate){
		if (tranDate.getFullYear() >= 2019){
			EltInvoiceUseTheSameSectionalOfInvoice = true;
		}
	}

	return EltInvoiceUseTheSameSectionalOfInvoice;
};

var manageSectionalRelatedFields = function (VatRelatedRecords, GoingToSaveRecord) {

	//_LogJsonToFile2("VatRelatedRecords", JSON.stringify(VatRelatedRecords), -15);

	var RegisterId = GoingToSaveRecord.getFieldValue('custbody_clu_il_register');
	var SubSectionalId = GoingToSaveRecord.getFieldValue('custbody_clu_il_subsectional_dim');
	var SectionalTypeId = GoingToSaveRecord.getFieldValue('custbody_clu_il_sequence_numbersect');
	var SectionalId = GoingToSaveRecord.getFieldValue('custbody_clu_il_sectional');

	var RegisterText = GoingToSaveRecord.getFieldText('custbody_clu_il_register');
	var SubSectionalText = GoingToSaveRecord.getFieldText('custbody_clu_il_subsectional_dim');
	var SectionalTypeText = GoingToSaveRecord.getFieldText('custbody_clu_il_sequence_numbersect');
	var SectionalText = GoingToSaveRecord.getFieldText('custbody_clu_il_sectional');

	nlapiLogExecution('AUDIT', 'no ui sectional related', 'custom options (not default): ' + JSON.stringify({
		RegisterId: RegisterId,
		SubSectionalId: SubSectionalId,
		RegisterText: RegisterText,
		SubSectionalText: SubSectionalText,
		SectionalTypeId: SectionalTypeId,
		SectionalTypeText: SectionalTypeText,
		SectionalId: SectionalId,
		SectionalText: SectionalText
	}));

	// TODO_ParametricEInvoice
	// se l'anno è disponibile e maggiore di 2018, applicare algoritmo corrente, altrimenti, ripristinare quello
	// precedente al refactoring

	// var CurrentTransactionDateString = ;
	// var CurrentTransactionDate = nlapiStringToDate(CurrentTransactionDateString);
	//
	// var CurrentTransactionDateAsInteger = 0;
	//
	// if (CurrentTransactionDate) {
	//     CurrentTransactionDateAsInteger = CurrentTransactionDate.getTime();
	// }

	var EInvoiceUseTheSameSectionalOfInvoice = false;
	var TranDateString = GoingToSaveRecord.getFieldValue('trandate');
	if (TranDateString){
		var TransactionDate = nlapiStringToDate(TranDateString);
		EInvoiceUseTheSameSectionalOfInvoice = EltInvoiceUseTheSameSectionalOfInvoice(TransactionDate);
	}

	var isShippingInvoice = GoingToSaveRecord.getFieldValue('custbody_clu_il9') == 'T';

	if (EInvoiceUseTheSameSectionalOfInvoice){
		var isETransaction = false;//GoingToSaveRecord.getFieldValue('custbody_clu_il70') == 'T';
	} else {
		var isETransaction = GoingToSaveRecord.getFieldValue('custbody_clu_il70') == 'T';
	}

	var isMoss = GoingToSaveRecord.getFieldValue('custbody_clu_il79') == 'T';

	nlapiLogExecution('AUDIT', 'no ui sectional related', 'understanding if is previous year vat');

	var isPreviousYearVat = isPrevYearVat(GoingToSaveRecord);
	var isPreviousMonthVat = GoingToSaveRecord.getFieldValue('custbody_clu_il_vatpostonpreviousmonth') == 'T';
	//var isSuspendedVat = false;
	var tranType = GoingToSaveRecord.getFieldValue('type');

	nlapiLogExecution('AUDIT', 'no ui sectional related', 'tranType: ' + tranType);
	nlapiLogExecution('AUDIT', 'no ui sectional related', 'tranType (recordType): ' + nlapiGetRecordType());

	var billingcountry = GoingToSaveRecord.getFieldValue('billcountry'); //
	var shippingcountry = GoingToSaveRecord.getFieldValue('shipcountry'); //

	var isRchTransaction = GoingToSaveRecord.getFieldValue('custbody_clu_il_is_reverse_charge_tran') == 'T';

	var entity_nexus_country = GoingToSaveRecord.getFieldValue('entity_nexus_country');
	var nexus_country = GoingToSaveRecord.getFieldValue('nexus_country');

	if (!billingcountry) {
		billingcountry = GoingToSaveRecord.getFieldValue('entity_nexus_country'); //
	}

	if (!shippingcountry) {
		shippingcountry = GoingToSaveRecord.getFieldValue('entity_nexus_country'); //
	}

	if (!billingcountry) {
		billingcountry = GoingToSaveRecord.getFieldValue('nexus_country'); //
	}

	if (!shippingcountry) {
		shippingcountry = GoingToSaveRecord.getFieldValue('nexus_country'); //
	}

	nlapiLogExecution('AUDIT', 'no ui sectional related mandatories', 'Values (all field must me valued, only one (or each) between billingcountry / shippingcountry: ' + JSON.stringify({
		isShippingInvoice: isShippingInvoice,
		isETransaction: isETransaction,
		isMoss: isMoss,
		isPreviousYearVat: isPreviousYearVat,
		isPreviousMonthVat: isPreviousMonthVat,
		tranType: tranType,
		billingcountry: billingcountry,
		shippingcountry: shippingcountry,
		isRchTransaction: isRchTransaction
	}));

	var billcountry_encodedUniqueKey = _getEncodedUniqueKey({
		isShippingInvvoice: isShippingInvoice,
		isEinvoice: isETransaction,
		isMoss: isMoss,
		isPreviousYearVat: isPreviousYearVat,
		isPreviousMonthVat: isPreviousMonthVat,
		//isSuspendedVat: SectionalType.isSuspendedVat,
		isRchVat: isRchTransaction,
		ApplyToTranTypeId: tranType,
		getCountryFld: 'billcountry',
		ApplyToNSCountryId: billingcountry
	});

	var shipcountry_encodedUniqueKey = _getEncodedUniqueKey({
		isShippingInvvoice: isShippingInvoice,
		isEinvoice: isETransaction,
		isMoss: isMoss,
		isPreviousYearVat: isPreviousYearVat,
		isPreviousMonthVat: isPreviousMonthVat,
		//isSuspendedVat: SectionalType.isSuspendedVat,
		isRchVat: isRchTransaction,
		ApplyToTranTypeId: tranType,
		getCountryFld: 'shipcountry',
		ApplyToNSCountryId: shippingcountry
	});

	if (tranType == 'itemship'){
		if (billcountry_encodedUniqueKey){
			billcountry_encodedUniqueKey = billcountry_encodedUniqueKey.replace('EINV_T', 'EINV_F')
		}

		if (shipcountry_encodedUniqueKey){
			shipcountry_encodedUniqueKey = shipcountry_encodedUniqueKey.replace('EINV_T', 'EINV_F')
		}
	} else {
		if (billcountry_encodedUniqueKey){
			billcountry_encodedUniqueKey = billcountry_encodedUniqueKey.replace('SINV_T', 'SINV_F')
		}

		if (shipcountry_encodedUniqueKey){
			shipcountry_encodedUniqueKey = shipcountry_encodedUniqueKey.replace('SINV_T', 'SINV_F')
		}
	}

	var SectionalTypes = VatRelatedRecords.SectionalTypes.SectionalTypes_GrpByEncodedUniqueKey;

	if (typeof SectionalTypes[billcountry_encodedUniqueKey] != 'undefined') {
		SectionalTypeId = SectionalTypes[billcountry_encodedUniqueKey][0].id;

		nlapiLogExecution('AUDIT', 'no ui sectional related', 'found billingcountry sectional type: ' + SectionalTypeId);
	} else {

		if (typeof SectionalTypes[shipcountry_encodedUniqueKey] != 'undefined') {
			SectionalTypeId = SectionalTypes[shipcountry_encodedUniqueKey][0].id;

			nlapiLogExecution('AUDIT', 'no ui sectional related', 'found billingcountry sectional type: ' + SectionalTypeId);
		} else {
			nlapiLogExecution('AUDIT', 'no ui sectional related', 'cant retrieve a sectional type, one of the mandatories transaction fields is not specified');

			nlapiLogExecution('ERROR', 'no ui sectional related', 'Values (all field must me valued, only one (or each) between billingcountry / shippingcountry: ' + JSON.stringify({
				billcountry_encodedUniqueKey: billcountry_encodedUniqueKey,
				shipcountry_encodedUniqueKey: shipcountry_encodedUniqueKey,
				isShippingInvoice: isShippingInvoice,
				isETransaction: isETransaction,
				isMoss: isMoss,
				isPreviousYearVat: isPreviousYearVat,
				isPreviousMonthVat: isPreviousMonthVat,
				tranType: tranType,
				billingcountry: billingcountry,
				shippingcountry: shippingcountry,
				isRchTransaction: isRchTransaction
			}));

			return noSectional();
		}
	}

	nlapiLogExecution('AUDIT', 'no ui sectional related', 'syncing transaction year, just set tran type: ' + GoingToSaveRecord.getFieldValue('custbody_clu_il_sequence_numbersect'));
	syncTransactionYear(GoingToSaveRecord);

	var SubsidiaryId = GoingToSaveRecord.getFieldValue('subsidiary');
	var TranYear = GoingToSaveRecord.getFieldValue('custbody_clu_il_tranyear');

	nlapiLogExecution('AUDIT', 'no ui sectional related', 'going to determine sectional id, other transaction values: ' + JSON.stringify({
		SubsidiaryId: SubsidiaryId,
		TranYear: TranYear
	}));

	if (!RegisterId) {

		nlapiLogExecution('AUDIT', 'no ui sectional related', 'register is not specified, retrieving default');

		if (SubsidiaryId) {
			var Registers = VatRelatedRecords.Registers.Registers_GrpBySubsidiaryId;

			if (typeof Registers[SubsidiaryId] != 'undefined') {
				var DefaultRegisterId = CLU_getVatRelatedDefault(Registers[SubsidiaryId]);

				if (DefaultRegisterId) {
					RegisterId = DefaultRegisterId;
					nlapiLogExecution('AUDIT', 'no ui sectional related', 'got RegisterId: ' + RegisterId + ' setting register to record');
					GoingToSaveRecord.setFieldValue('custbody_clu_il_register', RegisterId);
				} else {
					nlapiLogExecution('ERROR', 'no ui sectional related', 'cant retrieve a register for this subsidiary (no default)');
					return noSectional();
				}
			} else {
				nlapiLogExecution('ERROR', 'no ui sectional related', 'cant retrieve a register for this subsidiary (no register)');
				return noSectional();
			}
		} else {
			nlapiLogExecution('ERROR', 'no ui sectional related', 'cant retrieve a register (cant retrieve subsidiary id)');
			return noSectional();
		}
	}

	if (!SubSectionalId) {
		nlapiLogExecution('AUDIT', 'no ui sectional related', 'sub sectional is not specified, retrieving default');

		if (SubsidiaryId && RegisterId && SectionalTypeId) {
			var SubSectionals = VatRelatedRecords.SubSectionals.SubSectionals_GrpBySubsidiaryIdRegisterIdSectionalTypeId;

			var AccessKey = SubsidiaryId + '_' + RegisterId + '_' + SectionalTypeId;

			nlapiLogExecution('AUDIT', 'no ui sectional related', 'AccessKey: ' + AccessKey);
			nlapiLogExecution('AUDIT', 'no ui sectional related', 'SubSectionals: ' + JSON.stringify(SubSectionals));

			if (typeof SubSectionals[AccessKey] != 'undefined') {
				var DefaultSubSectionalId = CLU_getVatRelatedDefault(SubSectionals[AccessKey]);

				if (DefaultSubSectionalId) {
					SubSectionalId = DefaultSubSectionalId;
					nlapiLogExecution('AUDIT', 'no ui sectional related', 'got sub sectional id: ' + SubSectionalId + ' setting sub sectional to record');
					GoingToSaveRecord.setFieldValue('custbody_clu_il_subsectional_dim', SubSectionalId);
				} else {
					nlapiLogExecution('ERROR', 'no ui sectional related', 'cant retrieve a sub sectional for this subsidiary (no default)');
					return noSectional();
				}

			} else {
				nlapiLogExecution('ERROR', 'no ui sectional related', 'cant retrieve a sub sectional for this subsidiary (no sub sectional)');
				return noSectional();
			}
		} else {
			nlapiLogExecution('ERROR', 'no ui sectional related', 'cant retrieve a sub sectional for this subsidiary (no subsidiary id (' + SubsidiaryId + ') OR no register id (' + RegisterId + ')  OR no sectional type id (' + SectionalTypeId + '))');
			return noSectional();
		}
	}

	nlapiLogExecution('AUDIT', 'no ui sectional related', 'final sectional retrieving key values: ' + JSON.stringify({
		SubsidiaryId: SubsidiaryId,
		RegisterId: RegisterId,
		SectionalTypeId: SectionalTypeId,
		TranYear: TranYear,
		SubSectionalId: SubSectionalId
	}));

	nlapiLogExecution('AUDIT', 'no ui sectional related', 'got sectional type: ' + SectionalTypeId + ' setting to record');
	GoingToSaveRecord.setFieldValue('custbody_clu_il_sequence_numbersect', SectionalTypeId);

	if (SubsidiaryId && RegisterId && SectionalTypeId && SubSectionalId && TranYear) {
		var AccessKey = SubsidiaryId + '_' + TranYear + '_' + SectionalTypeId + '_' + RegisterId + '_' + SubSectionalId;
		var Sectionals = VatRelatedRecords.Sectionals.Sectionals_GrpBy_SubsidiaryId_Year_TypeId_RegisterId_SubSectionalId;

		if (typeof Sectionals[AccessKey] != 'undefined') {
			var DefaultSectionalId = CLU_getVatRelatedDefault(Sectionals[AccessKey]);

			if (DefaultSectionalId) {
				var RetrievedSectionalId = DefaultSectionalId;
				nlapiLogExecution('AUDIT', 'no ui sectional related', 'got sectional id: ' + RetrievedSectionalId + ' setting sectional to record');

				if ((SectionalId) && (SectionalId != RetrievedSectionalId)) {
					nlapiLogExecution('ERROR', 'no ui sectional related', 'specified sectional (' + SectionalId + ') is different than evaluated sectional (' + RetrievedSectionalId + ') ignoring specified sectional');
				}

				GoingToSaveRecord.setFieldValue('custbody_clu_il_sectional', RetrievedSectionalId);
				SectionalId = RetrievedSectionalId;
			} else {
				nlapiLogExecution('ERROR', 'no ui sectional related', 'cant retrieve sectional for this subsidiary (no default)');
				return noSectional();
			}

		} else {
			nlapiLogExecution('ERROR', 'no ui sectional related', 'cant retrieve sectional for this subsidiary (no sectionals)');
			return noSectional();
		}
	} else {
		nlapiLogExecution('ERROR', 'no ui sectional related', 'cant determine sectional from retrieving key values (all are mandatories): ' + JSON.stringify({
			SubsidiaryId: SubsidiaryId,
			RegisterId: RegisterId,
			SectionalTypeId: SectionalTypeId,
			TranYear: TranYear,
			SubSectionalId: SubSectionalId
		}));
		return noSectional();
	}

	return {
		SectionalTypeId: SectionalTypeId,
		RegisterId: RegisterId,
		SubSectionalId: SubSectionalId,
		SectionalId: RetrievedSectionalId
	}
};


beforeLoad = function (type, form) {
	return require('IAL_NumberingUE').beforeLoad(type, form);
};

beforeSubmit = function (type) {
	return require('IAL_NumberingUE').beforeSubmit(type);
};

afterSubmit = function (type) {
	return require('IAL_NumberingUE').afterSubmit(type);
};