// -------------------------------------------------------------------------------
// source files tracked by: COMMIT="b695ad26a1f4abe677dab30754f1d06a53a42d04", TAG="b695ad26a1f4abe677dab30754f1d06a53a42d04"
//    C:\Workspace\ExtLibraries\almond\0.3.1\almond.min.js
//    C:\Workspace\ExtLibraries\underscore\1.8.3\underscore.min.js
//    C:\Workspace\CLU_Libs\Logger\v1\SL_Log.js
//    \units\Numbering\libraries\IAL_bootStrap.js
//    \units\Numbering\libraries\IAL_jQueryCookie.js
//    C:\Workspace\CLU_Libs\SearchesNOAMD\v3\CLU_Searches_v3.js
//    \units\Numbering\libraries\IAL_SectionalTypesEncoder.js
//    \units\Numbering\libraries\IAL_SectionalMaxAndGaps.js
//    \units\Numbering\client\IL_Numbering.cli.js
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
/*!
  * Bootstrap v4.1.3 (https://getbootstrap.com/)
  * Copyright 2011-2018 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
  * Licensed under MIT (https://github.com/twbs/bootstrap/blob/master/LICENSE)
  */
!function (t, e) {
    "object" == typeof exports && "undefined" != typeof module ? e(exports, require("jquery"), require("popper.js")) : "function" == typeof define && define.amd ? define(["exports", "jquery", "popper.js"], e) : e(t.bootstrap = {}, t.jQuery, t.Popper)
}(this, function (t, e, h) {
    "use strict";

    function i(t, e) {
        for (var n = 0; n < e.length; n++) {
            var i = e[n];
            i.enumerable = i.enumerable || !1, i.configurable = !0, "value" in i && (i.writable = !0), Object.defineProperty(t, i.key, i)
        }
    }

    function s(t, e, n) {
        return e && i(t.prototype, e), n && i(t, n), t
    }

    function l(r) {
        for (var t = 1; t < arguments.length; t++) {
            var o = null != arguments[t] ? arguments[t] : {}, e = Object.keys(o);
            "function" == typeof Object.getOwnPropertySymbols && (e = e.concat(Object.getOwnPropertySymbols(o).filter(function (t) {
                return Object.getOwnPropertyDescriptor(o, t).enumerable
            }))), e.forEach(function (t) {
                var e, n, i;
                e = r, i = o[n = t], n in e ? Object.defineProperty(e, n, {
                    value: i,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[n] = i
            })
        }
        return r
    }

    e = e && e.hasOwnProperty("default") ? e.default : e, h = h && h.hasOwnProperty("default") ? h.default : h;
    var r, n, o, a, c, u, f, d, g, _, m, p, v, y, E, C, T, b, S, I, A, D, w, N, O, k, P, j, H, L, R, x, W, U, q, F, K,
        M, Q, B, V, Y, z, J, Z, G, $, X, tt, et, nt, it, rt, ot, st, at, lt, ct, ht, ut, ft, dt, gt, _t, mt, pt, vt, yt,
        Et, Ct, Tt, bt, St, It, At, Dt, wt, Nt, Ot, kt, Pt, jt, Ht, Lt, Rt, xt, Wt, Ut, qt, Ft, Kt, Mt, Qt, Bt, Vt, Yt,
        zt, Jt, Zt, Gt, $t, Xt, te, ee, ne, ie, re, oe, se, ae, le, ce, he, ue, fe, de, ge, _e, me, pe, ve, ye, Ee, Ce,
        Te, be, Se, Ie, Ae, De, we, Ne, Oe, ke, Pe, je, He, Le, Re, xe, We, Ue, qe, Fe, Ke, Me, Qe, Be, Ve, Ye, ze, Je,
        Ze, Ge, $e, Xe, tn, en, nn, rn, on, sn, an, ln, cn, hn, un, fn, dn, gn, _n, mn, pn, vn, yn, En, Cn, Tn, bn, Sn,
        In, An, Dn, wn, Nn, On, kn, Pn, jn, Hn, Ln, Rn, xn, Wn, Un, qn, Fn = function (i) {
            var e = "transitionend";

            function t(t) {
                var e = this, n = !1;
                return i(this).one(l.TRANSITION_END, function () {
                    n = !0
                }), setTimeout(function () {
                    n || l.triggerTransitionEnd(e)
                }, t), this
            }

            var l = {
                TRANSITION_END: "bsTransitionEnd", getUID: function (t) {
                    for (; t += ~~(1e6 * Math.random()), document.getElementById(t);) ;
                    return t
                }, getSelectorFromElement: function (t) {
                    var e = t.getAttribute("data-target");
                    e && "#" !== e || (e = t.getAttribute("href") || "");
                    try {
                        return document.querySelector(e) ? e : null
                    } catch (t) {
                        return null
                    }
                }, getTransitionDurationFromElement: function (t) {
                    if (!t) return 0;
                    var e = i(t).css("transition-duration");
                    return parseFloat(e) ? (e = e.split(",")[0], 1e3 * parseFloat(e)) : 0
                }, reflow: function (t) {
                    return t.offsetHeight
                }, triggerTransitionEnd: function (t) {
                    i(t).trigger(e)
                }, supportsTransitionEnd: function () {
                    return Boolean(e)
                }, isElement: function (t) {
                    return (t[0] || t).nodeType
                }, typeCheckConfig: function (t, e, n) {
                    for (var i in n) if (Object.prototype.hasOwnProperty.call(n, i)) {
                        var r = n[i], o = e[i],
                            s = o && l.isElement(o) ? "element" : (a = o, {}.toString.call(a).match(/\s([a-z]+)/i)[1].toLowerCase());
                        if (!new RegExp(r).test(s)) throw new Error(t.toUpperCase() + ': Option "' + i + '" provided type "' + s + '" but expected type "' + r + '".')
                    }
                    var a
                }
            };
            return i.fn.emulateTransitionEnd = t, i.event.special[l.TRANSITION_END] = {
                bindType: e,
                delegateType: e,
                handle: function (t) {
                    if (i(t.target).is(this)) return t.handleObj.handler.apply(this, arguments)
                }
            }, l
        }(e), Kn = (n = "alert", a = "." + (o = "bs.alert"), c = (r = e).fn[n], u = {
            CLOSE: "close" + a,
            CLOSED: "closed" + a,
            CLICK_DATA_API: "click" + a + ".data-api"
        }, f = "alert", d = "fade", g = "show", _ = function () {
            function i(t) {
                this._element = t
            }

            var t = i.prototype;
            return t.close = function (t) {
                var e = this._element;
                t && (e = this._getRootElement(t)), this._triggerCloseEvent(e).isDefaultPrevented() || this._removeElement(e)
            }, t.dispose = function () {
                r.removeData(this._element, o), this._element = null
            }, t._getRootElement = function (t) {
                var e = Fn.getSelectorFromElement(t), n = !1;
                return e && (n = document.querySelector(e)), n || (n = r(t).closest("." + f)[0]), n
            }, t._triggerCloseEvent = function (t) {
                var e = r.Event(u.CLOSE);
                return r(t).trigger(e), e
            }, t._removeElement = function (e) {
                var n = this;
                if (r(e).removeClass(g), r(e).hasClass(d)) {
                    var t = Fn.getTransitionDurationFromElement(e);
                    r(e).one(Fn.TRANSITION_END, function (t) {
                        return n._destroyElement(e, t)
                    }).emulateTransitionEnd(t)
                } else this._destroyElement(e)
            }, t._destroyElement = function (t) {
                r(t).detach().trigger(u.CLOSED).remove()
            }, i._jQueryInterface = function (n) {
                return this.each(function () {
                    var t = r(this), e = t.data(o);
                    e || (e = new i(this), t.data(o, e)), "close" === n && e[n](this)
                })
            }, i._handleDismiss = function (e) {
                return function (t) {
                    t && t.preventDefault(), e.close(this)
                }
            }, s(i, null, [{
                key: "VERSION", get: function () {
                    return "4.1.3"
                }
            }]), i
        }(), r(document).on(u.CLICK_DATA_API, '[data-dismiss="alert"]', _._handleDismiss(new _)), r.fn[n] = _._jQueryInterface, r.fn[n].Constructor = _, r.fn[n].noConflict = function () {
            return r.fn[n] = c, _._jQueryInterface
        }, _),
        Mn = (p = "button", y = "." + (v = "bs.button"), E = ".data-api", C = (m = e).fn[p], T = "active", b = "btn", I = '[data-toggle^="button"]', A = '[data-toggle="buttons"]', D = "input", w = ".active", N = ".btn", O = {
            CLICK_DATA_API: "click" + y + E,
            FOCUS_BLUR_DATA_API: (S = "focus") + y + E + " blur" + y + E
        }, k = function () {
            function n(t) {
                this._element = t
            }

            var t = n.prototype;
            return t.toggle = function () {
                var t = !0, e = !0, n = m(this._element).closest(A)[0];
                if (n) {
                    var i = this._element.querySelector(D);
                    if (i) {
                        if ("radio" === i.type) if (i.checked && this._element.classList.contains(T)) t = !1; else {
                            var r = n.querySelector(w);
                            r && m(r).removeClass(T)
                        }
                        if (t) {
                            if (i.hasAttribute("disabled") || n.hasAttribute("disabled") || i.classList.contains("disabled") || n.classList.contains("disabled")) return;
                            i.checked = !this._element.classList.contains(T), m(i).trigger("change")
                        }
                        i.focus(), e = !1
                    }
                }
                e && this._element.setAttribute("aria-pressed", !this._element.classList.contains(T)), t && m(this._element).toggleClass(T)
            }, t.dispose = function () {
                m.removeData(this._element, v), this._element = null
            }, n._jQueryInterface = function (e) {
                return this.each(function () {
                    var t = m(this).data(v);
                    t || (t = new n(this), m(this).data(v, t)), "toggle" === e && t[e]()
                })
            }, s(n, null, [{
                key: "VERSION", get: function () {
                    return "4.1.3"
                }
            }]), n
        }(), m(document).on(O.CLICK_DATA_API, I, function (t) {
            t.preventDefault();
            var e = t.target;
            m(e).hasClass(b) || (e = m(e).closest(N)), k._jQueryInterface.call(m(e), "toggle")
        }).on(O.FOCUS_BLUR_DATA_API, I, function (t) {
            var e = m(t.target).closest(N)[0];
            m(e).toggleClass(S, /^focus(in)?$/.test(t.type))
        }), m.fn[p] = k._jQueryInterface, m.fn[p].Constructor = k, m.fn[p].noConflict = function () {
            return m.fn[p] = C, k._jQueryInterface
        }, k), Qn = (j = "carousel", L = "." + (H = "bs.carousel"), R = ".data-api", x = (P = e).fn[j], W = {
            interval: 5e3,
            keyboard: !0,
            slide: !1,
            pause: "hover",
            wrap: !0
        }, U = {
            interval: "(number|boolean)",
            keyboard: "boolean",
            slide: "(boolean|string)",
            pause: "(string|boolean)",
            wrap: "boolean"
        }, q = "next", F = "prev", K = "left", M = "right", Q = {
            SLIDE: "slide" + L,
            SLID: "slid" + L,
            KEYDOWN: "keydown" + L,
            MOUSEENTER: "mouseenter" + L,
            MOUSELEAVE: "mouseleave" + L,
            TOUCHEND: "touchend" + L,
            LOAD_DATA_API: "load" + L + R,
            CLICK_DATA_API: "click" + L + R
        }, B = "carousel", V = "active", Y = "slide", z = "carousel-item-right", J = "carousel-item-left", Z = "carousel-item-next", G = "carousel-item-prev", $ = ".active", X = ".active.carousel-item", tt = ".carousel-item", et = ".carousel-item-next, .carousel-item-prev", nt = ".carousel-indicators", it = "[data-slide], [data-slide-to]", rt = '[data-ride="carousel"]', ot = function () {
            function o(t, e) {
                this._items = null, this._interval = null, this._activeElement = null, this._isPaused = !1, this._isSliding = !1, this.touchTimeout = null, this._config = this._getConfig(e), this._element = P(t)[0], this._indicatorsElement = this._element.querySelector(nt), this._addEventListeners()
            }

            var t = o.prototype;
            return t.next = function () {
                this._isSliding || this._slide(q)
            }, t.nextWhenVisible = function () {
                !document.hidden && P(this._element).is(":visible") && "hidden" !== P(this._element).css("visibility") && this.next()
            }, t.prev = function () {
                this._isSliding || this._slide(F)
            }, t.pause = function (t) {
                t || (this._isPaused = !0), this._element.querySelector(et) && (Fn.triggerTransitionEnd(this._element), this.cycle(!0)), clearInterval(this._interval), this._interval = null
            }, t.cycle = function (t) {
                t || (this._isPaused = !1), this._interval && (clearInterval(this._interval), this._interval = null), this._config.interval && !this._isPaused && (this._interval = setInterval((document.visibilityState ? this.nextWhenVisible : this.next).bind(this), this._config.interval))
            }, t.to = function (t) {
                var e = this;
                this._activeElement = this._element.querySelector(X);
                var n = this._getItemIndex(this._activeElement);
                if (!(t > this._items.length - 1 || t < 0)) if (this._isSliding) P(this._element).one(Q.SLID, function () {
                    return e.to(t)
                }); else {
                    if (n === t) return this.pause(), void this.cycle();
                    var i = n < t ? q : F;
                    this._slide(i, this._items[t])
                }
            }, t.dispose = function () {
                P(this._element).off(L), P.removeData(this._element, H), this._items = null, this._config = null, this._element = null, this._interval = null, this._isPaused = null, this._isSliding = null, this._activeElement = null, this._indicatorsElement = null
            }, t._getConfig = function (t) {
                return t = l({}, W, t), Fn.typeCheckConfig(j, t, U), t
            }, t._addEventListeners = function () {
                var e = this;
                this._config.keyboard && P(this._element).on(Q.KEYDOWN, function (t) {
                    return e._keydown(t)
                }), "hover" === this._config.pause && (P(this._element).on(Q.MOUSEENTER, function (t) {
                    return e.pause(t)
                }).on(Q.MOUSELEAVE, function (t) {
                    return e.cycle(t)
                }), "ontouchstart" in document.documentElement && P(this._element).on(Q.TOUCHEND, function () {
                    e.pause(), e.touchTimeout && clearTimeout(e.touchTimeout), e.touchTimeout = setTimeout(function (t) {
                        return e.cycle(t)
                    }, 500 + e._config.interval)
                }))
            }, t._keydown = function (t) {
                if (!/input|textarea/i.test(t.target.tagName)) switch (t.which) {
                    case 37:
                        t.preventDefault(), this.prev();
                        break;
                    case 39:
                        t.preventDefault(), this.next()
                }
            }, t._getItemIndex = function (t) {
                return this._items = t && t.parentNode ? [].slice.call(t.parentNode.querySelectorAll(tt)) : [], this._items.indexOf(t)
            }, t._getItemByDirection = function (t, e) {
                var n = t === q, i = t === F, r = this._getItemIndex(e), o = this._items.length - 1;
                if ((i && 0 === r || n && r === o) && !this._config.wrap) return e;
                var s = (r + (t === F ? -1 : 1)) % this._items.length;
                return -1 === s ? this._items[this._items.length - 1] : this._items[s]
            }, t._triggerSlideEvent = function (t, e) {
                var n = this._getItemIndex(t), i = this._getItemIndex(this._element.querySelector(X)),
                    r = P.Event(Q.SLIDE, {relatedTarget: t, direction: e, from: i, to: n});
                return P(this._element).trigger(r), r
            }, t._setActiveIndicatorElement = function (t) {
                if (this._indicatorsElement) {
                    var e = [].slice.call(this._indicatorsElement.querySelectorAll($));
                    P(e).removeClass(V);
                    var n = this._indicatorsElement.children[this._getItemIndex(t)];
                    n && P(n).addClass(V)
                }
            }, t._slide = function (t, e) {
                var n, i, r, o = this, s = this._element.querySelector(X), a = this._getItemIndex(s),
                    l = e || s && this._getItemByDirection(t, s), c = this._getItemIndex(l), h = Boolean(this._interval);
                if (t === q ? (n = J, i = Z, r = K) : (n = z, i = G, r = M), l && P(l).hasClass(V)) this._isSliding = !1; else if (!this._triggerSlideEvent(l, r).isDefaultPrevented() && s && l) {
                    this._isSliding = !0, h && this.pause(), this._setActiveIndicatorElement(l);
                    var u = P.Event(Q.SLID, {relatedTarget: l, direction: r, from: a, to: c});
                    if (P(this._element).hasClass(Y)) {
                        P(l).addClass(i), Fn.reflow(l), P(s).addClass(n), P(l).addClass(n);
                        var f = Fn.getTransitionDurationFromElement(s);
                        P(s).one(Fn.TRANSITION_END, function () {
                            P(l).removeClass(n + " " + i).addClass(V), P(s).removeClass(V + " " + i + " " + n), o._isSliding = !1, setTimeout(function () {
                                return P(o._element).trigger(u)
                            }, 0)
                        }).emulateTransitionEnd(f)
                    } else P(s).removeClass(V), P(l).addClass(V), this._isSliding = !1, P(this._element).trigger(u);
                    h && this.cycle()
                }
            }, o._jQueryInterface = function (i) {
                return this.each(function () {
                    var t = P(this).data(H), e = l({}, W, P(this).data());
                    "object" == typeof i && (e = l({}, e, i));
                    var n = "string" == typeof i ? i : e.slide;
                    if (t || (t = new o(this, e), P(this).data(H, t)), "number" == typeof i) t.to(i); else if ("string" == typeof n) {
                        if ("undefined" == typeof t[n]) throw new TypeError('No method named "' + n + '"');
                        t[n]()
                    } else e.interval && (t.pause(), t.cycle())
                })
            }, o._dataApiClickHandler = function (t) {
                var e = Fn.getSelectorFromElement(this);
                if (e) {
                    var n = P(e)[0];
                    if (n && P(n).hasClass(B)) {
                        var i = l({}, P(n).data(), P(this).data()), r = this.getAttribute("data-slide-to");
                        r && (i.interval = !1), o._jQueryInterface.call(P(n), i), r && P(n).data(H).to(r), t.preventDefault()
                    }
                }
            }, s(o, null, [{
                key: "VERSION", get: function () {
                    return "4.1.3"
                }
            }, {
                key: "Default", get: function () {
                    return W
                }
            }]), o
        }(), P(document).on(Q.CLICK_DATA_API, it, ot._dataApiClickHandler), P(window).on(Q.LOAD_DATA_API, function () {
            for (var t = [].slice.call(document.querySelectorAll(rt)), e = 0, n = t.length; e < n; e++) {
                var i = P(t[e]);
                ot._jQueryInterface.call(i, i.data())
            }
        }), P.fn[j] = ot._jQueryInterface, P.fn[j].Constructor = ot, P.fn[j].noConflict = function () {
            return P.fn[j] = x, ot._jQueryInterface
        }, ot), Bn = (at = "collapse", ct = "." + (lt = "bs.collapse"), ht = (st = e).fn[at], ut = {
            toggle: !0,
            parent: ""
        }, ft = {toggle: "boolean", parent: "(string|element)"}, dt = {
            SHOW: "show" + ct,
            SHOWN: "shown" + ct,
            HIDE: "hide" + ct,
            HIDDEN: "hidden" + ct,
            CLICK_DATA_API: "click" + ct + ".data-api"
        }, gt = "show", _t = "collapse", mt = "collapsing", pt = "collapsed", vt = "width", yt = "height", Et = ".show, .collapsing", Ct = '[data-toggle="collapse"]', Tt = function () {
            function a(e, t) {
                this._isTransitioning = !1, this._element = e, this._config = this._getConfig(t), this._triggerArray = st.makeArray(document.querySelectorAll('[data-toggle="collapse"][href="#' + e.id + '"],[data-toggle="collapse"][data-target="#' + e.id + '"]'));
                for (var n = [].slice.call(document.querySelectorAll(Ct)), i = 0, r = n.length; i < r; i++) {
                    var o = n[i], s = Fn.getSelectorFromElement(o),
                        a = [].slice.call(document.querySelectorAll(s)).filter(function (t) {
                            return t === e
                        });
                    null !== s && 0 < a.length && (this._selector = s, this._triggerArray.push(o))
                }
                this._parent = this._config.parent ? this._getParent() : null, this._config.parent || this._addAriaAndCollapsedClass(this._element, this._triggerArray), this._config.toggle && this.toggle()
            }

            var t = a.prototype;
            return t.toggle = function () {
                st(this._element).hasClass(gt) ? this.hide() : this.show()
            }, t.show = function () {
                var t, e, n = this;
                if (!this._isTransitioning && !st(this._element).hasClass(gt) && (this._parent && 0 === (t = [].slice.call(this._parent.querySelectorAll(Et)).filter(function (t) {
                    return t.getAttribute("data-parent") === n._config.parent
                })).length && (t = null), !(t && (e = st(t).not(this._selector).data(lt)) && e._isTransitioning))) {
                    var i = st.Event(dt.SHOW);
                    if (st(this._element).trigger(i), !i.isDefaultPrevented()) {
                        t && (a._jQueryInterface.call(st(t).not(this._selector), "hide"), e || st(t).data(lt, null));
                        var r = this._getDimension();
                        st(this._element).removeClass(_t).addClass(mt), this._element.style[r] = 0, this._triggerArray.length && st(this._triggerArray).removeClass(pt).attr("aria-expanded", !0), this.setTransitioning(!0);
                        var o = "scroll" + (r[0].toUpperCase() + r.slice(1)),
                            s = Fn.getTransitionDurationFromElement(this._element);
                        st(this._element).one(Fn.TRANSITION_END, function () {
                            st(n._element).removeClass(mt).addClass(_t).addClass(gt), n._element.style[r] = "", n.setTransitioning(!1), st(n._element).trigger(dt.SHOWN)
                        }).emulateTransitionEnd(s), this._element.style[r] = this._element[o] + "px"
                    }
                }
            }, t.hide = function () {
                var t = this;
                if (!this._isTransitioning && st(this._element).hasClass(gt)) {
                    var e = st.Event(dt.HIDE);
                    if (st(this._element).trigger(e), !e.isDefaultPrevented()) {
                        var n = this._getDimension();
                        this._element.style[n] = this._element.getBoundingClientRect()[n] + "px", Fn.reflow(this._element), st(this._element).addClass(mt).removeClass(_t).removeClass(gt);
                        var i = this._triggerArray.length;
                        if (0 < i) for (var r = 0; r < i; r++) {
                            var o = this._triggerArray[r], s = Fn.getSelectorFromElement(o);
                            if (null !== s) st([].slice.call(document.querySelectorAll(s))).hasClass(gt) || st(o).addClass(pt).attr("aria-expanded", !1)
                        }
                        this.setTransitioning(!0);
                        this._element.style[n] = "";
                        var a = Fn.getTransitionDurationFromElement(this._element);
                        st(this._element).one(Fn.TRANSITION_END, function () {
                            t.setTransitioning(!1), st(t._element).removeClass(mt).addClass(_t).trigger(dt.HIDDEN)
                        }).emulateTransitionEnd(a)
                    }
                }
            }, t.setTransitioning = function (t) {
                this._isTransitioning = t
            }, t.dispose = function () {
                st.removeData(this._element, lt), this._config = null, this._parent = null, this._element = null, this._triggerArray = null, this._isTransitioning = null
            }, t._getConfig = function (t) {
                return (t = l({}, ut, t)).toggle = Boolean(t.toggle), Fn.typeCheckConfig(at, t, ft), t
            }, t._getDimension = function () {
                return st(this._element).hasClass(vt) ? vt : yt
            }, t._getParent = function () {
                var n = this, t = null;
                Fn.isElement(this._config.parent) ? (t = this._config.parent, "undefined" != typeof this._config.parent.jquery && (t = this._config.parent[0])) : t = document.querySelector(this._config.parent);
                var e = '[data-toggle="collapse"][data-parent="' + this._config.parent + '"]',
                    i = [].slice.call(t.querySelectorAll(e));
                return st(i).each(function (t, e) {
                    n._addAriaAndCollapsedClass(a._getTargetFromElement(e), [e])
                }), t
            }, t._addAriaAndCollapsedClass = function (t, e) {
                if (t) {
                    var n = st(t).hasClass(gt);
                    e.length && st(e).toggleClass(pt, !n).attr("aria-expanded", n)
                }
            }, a._getTargetFromElement = function (t) {
                var e = Fn.getSelectorFromElement(t);
                return e ? document.querySelector(e) : null
            }, a._jQueryInterface = function (i) {
                return this.each(function () {
                    var t = st(this), e = t.data(lt), n = l({}, ut, t.data(), "object" == typeof i && i ? i : {});
                    if (!e && n.toggle && /show|hide/.test(i) && (n.toggle = !1), e || (e = new a(this, n), t.data(lt, e)), "string" == typeof i) {
                        if ("undefined" == typeof e[i]) throw new TypeError('No method named "' + i + '"');
                        e[i]()
                    }
                })
            }, s(a, null, [{
                key: "VERSION", get: function () {
                    return "4.1.3"
                }
            }, {
                key: "Default", get: function () {
                    return ut
                }
            }]), a
        }(), st(document).on(dt.CLICK_DATA_API, Ct, function (t) {
            "A" === t.currentTarget.tagName && t.preventDefault();
            var n = st(this), e = Fn.getSelectorFromElement(this), i = [].slice.call(document.querySelectorAll(e));
            st(i).each(function () {
                var t = st(this), e = t.data(lt) ? "toggle" : n.data();
                Tt._jQueryInterface.call(t, e)
            })
        }), st.fn[at] = Tt._jQueryInterface, st.fn[at].Constructor = Tt, st.fn[at].noConflict = function () {
            return st.fn[at] = ht, Tt._jQueryInterface
        }, Tt),
        Vn = (St = "dropdown", At = "." + (It = "bs.dropdown"), Dt = ".data-api", wt = (bt = e).fn[St], Nt = new RegExp("38|40|27"), Ot = {
            HIDE: "hide" + At,
            HIDDEN: "hidden" + At,
            SHOW: "show" + At,
            SHOWN: "shown" + At,
            CLICK: "click" + At,
            CLICK_DATA_API: "click" + At + Dt,
            KEYDOWN_DATA_API: "keydown" + At + Dt,
            KEYUP_DATA_API: "keyup" + At + Dt
        }, kt = "disabled", Pt = "show", jt = "dropup", Ht = "dropright", Lt = "dropleft", Rt = "dropdown-menu-right", xt = "position-static", Wt = '[data-toggle="dropdown"]', Ut = ".dropdown form", qt = ".dropdown-menu", Ft = ".navbar-nav", Kt = ".dropdown-menu .dropdown-item:not(.disabled):not(:disabled)", Mt = "top-start", Qt = "top-end", Bt = "bottom-start", Vt = "bottom-end", Yt = "right-start", zt = "left-start", Jt = {
            offset: 0,
            flip: !0,
            boundary: "scrollParent",
            reference: "toggle",
            display: "dynamic"
        }, Zt = {
            offset: "(number|string|function)",
            flip: "boolean",
            boundary: "(string|element)",
            reference: "(string|element)",
            display: "string"
        }, Gt = function () {
            function c(t, e) {
                this._element = t, this._popper = null, this._config = this._getConfig(e), this._menu = this._getMenuElement(), this._inNavbar = this._detectNavbar(), this._addEventListeners()
            }

            var t = c.prototype;
            return t.toggle = function () {
                if (!this._element.disabled && !bt(this._element).hasClass(kt)) {
                    var t = c._getParentFromElement(this._element), e = bt(this._menu).hasClass(Pt);
                    if (c._clearMenus(), !e) {
                        var n = {relatedTarget: this._element}, i = bt.Event(Ot.SHOW, n);
                        if (bt(t).trigger(i), !i.isDefaultPrevented()) {
                            if (!this._inNavbar) {
                                if ("undefined" == typeof h) throw new TypeError("Bootstrap dropdown require Popper.js (https://popper.js.org)");
                                var r = this._element;
                                "parent" === this._config.reference ? r = t : Fn.isElement(this._config.reference) && (r = this._config.reference, "undefined" != typeof this._config.reference.jquery && (r = this._config.reference[0])), "scrollParent" !== this._config.boundary && bt(t).addClass(xt), this._popper = new h(r, this._menu, this._getPopperConfig())
                            }
                            "ontouchstart" in document.documentElement && 0 === bt(t).closest(Ft).length && bt(document.body).children().on("mouseover", null, bt.noop), this._element.focus(), this._element.setAttribute("aria-expanded", !0), bt(this._menu).toggleClass(Pt), bt(t).toggleClass(Pt).trigger(bt.Event(Ot.SHOWN, n))
                        }
                    }
                }
            }, t.dispose = function () {
                bt.removeData(this._element, It), bt(this._element).off(At), this._element = null, (this._menu = null) !== this._popper && (this._popper.destroy(), this._popper = null)
            }, t.update = function () {
                this._inNavbar = this._detectNavbar(), null !== this._popper && this._popper.scheduleUpdate()
            }, t._addEventListeners = function () {
                var e = this;
                bt(this._element).on(Ot.CLICK, function (t) {
                    t.preventDefault(), t.stopPropagation(), e.toggle()
                })
            }, t._getConfig = function (t) {
                return t = l({}, this.constructor.Default, bt(this._element).data(), t), Fn.typeCheckConfig(St, t, this.constructor.DefaultType), t
            }, t._getMenuElement = function () {
                if (!this._menu) {
                    var t = c._getParentFromElement(this._element);
                    t && (this._menu = t.querySelector(qt))
                }
                return this._menu
            }, t._getPlacement = function () {
                var t = bt(this._element.parentNode), e = Bt;
                return t.hasClass(jt) ? (e = Mt, bt(this._menu).hasClass(Rt) && (e = Qt)) : t.hasClass(Ht) ? e = Yt : t.hasClass(Lt) ? e = zt : bt(this._menu).hasClass(Rt) && (e = Vt), e
            }, t._detectNavbar = function () {
                return 0 < bt(this._element).closest(".navbar").length
            }, t._getPopperConfig = function () {
                var e = this, t = {};
                "function" == typeof this._config.offset ? t.fn = function (t) {
                    return t.offsets = l({}, t.offsets, e._config.offset(t.offsets) || {}), t
                } : t.offset = this._config.offset;
                var n = {
                    placement: this._getPlacement(),
                    modifiers: {
                        offset: t,
                        flip: {enabled: this._config.flip},
                        preventOverflow: {boundariesElement: this._config.boundary}
                    }
                };
                return "static" === this._config.display && (n.modifiers.applyStyle = {enabled: !1}), n
            }, c._jQueryInterface = function (e) {
                return this.each(function () {
                    var t = bt(this).data(It);
                    if (t || (t = new c(this, "object" == typeof e ? e : null), bt(this).data(It, t)), "string" == typeof e) {
                        if ("undefined" == typeof t[e]) throw new TypeError('No method named "' + e + '"');
                        t[e]()
                    }
                })
            }, c._clearMenus = function (t) {
                if (!t || 3 !== t.which && ("keyup" !== t.type || 9 === t.which)) for (var e = [].slice.call(document.querySelectorAll(Wt)), n = 0, i = e.length; n < i; n++) {
                    var r = c._getParentFromElement(e[n]), o = bt(e[n]).data(It), s = {relatedTarget: e[n]};
                    if (t && "click" === t.type && (s.clickEvent = t), o) {
                        var a = o._menu;
                        if (bt(r).hasClass(Pt) && !(t && ("click" === t.type && /input|textarea/i.test(t.target.tagName) || "keyup" === t.type && 9 === t.which) && bt.contains(r, t.target))) {
                            var l = bt.Event(Ot.HIDE, s);
                            bt(r).trigger(l), l.isDefaultPrevented() || ("ontouchstart" in document.documentElement && bt(document.body).children().off("mouseover", null, bt.noop), e[n].setAttribute("aria-expanded", "false"), bt(a).removeClass(Pt), bt(r).removeClass(Pt).trigger(bt.Event(Ot.HIDDEN, s)))
                        }
                    }
                }
            }, c._getParentFromElement = function (t) {
                var e, n = Fn.getSelectorFromElement(t);
                return n && (e = document.querySelector(n)), e || t.parentNode
            }, c._dataApiKeydownHandler = function (t) {
                if ((/input|textarea/i.test(t.target.tagName) ? !(32 === t.which || 27 !== t.which && (40 !== t.which && 38 !== t.which || bt(t.target).closest(qt).length)) : Nt.test(t.which)) && (t.preventDefault(), t.stopPropagation(), !this.disabled && !bt(this).hasClass(kt))) {
                    var e = c._getParentFromElement(this), n = bt(e).hasClass(Pt);
                    if ((n || 27 === t.which && 32 === t.which) && (!n || 27 !== t.which && 32 !== t.which)) {
                        var i = [].slice.call(e.querySelectorAll(Kt));
                        if (0 !== i.length) {
                            var r = i.indexOf(t.target);
                            38 === t.which && 0 < r && r--, 40 === t.which && r < i.length - 1 && r++, r < 0 && (r = 0), i[r].focus()
                        }
                    } else {
                        if (27 === t.which) {
                            var o = e.querySelector(Wt);
                            bt(o).trigger("focus")
                        }
                        bt(this).trigger("click")
                    }
                }
            }, s(c, null, [{
                key: "VERSION", get: function () {
                    return "4.1.3"
                }
            }, {
                key: "Default", get: function () {
                    return Jt
                }
            }, {
                key: "DefaultType", get: function () {
                    return Zt
                }
            }]), c
        }(), bt(document).on(Ot.KEYDOWN_DATA_API, Wt, Gt._dataApiKeydownHandler).on(Ot.KEYDOWN_DATA_API, qt, Gt._dataApiKeydownHandler).on(Ot.CLICK_DATA_API + " " + Ot.KEYUP_DATA_API, Gt._clearMenus).on(Ot.CLICK_DATA_API, Wt, function (t) {
            t.preventDefault(), t.stopPropagation(), Gt._jQueryInterface.call(bt(this), "toggle")
        }).on(Ot.CLICK_DATA_API, Ut, function (t) {
            t.stopPropagation()
        }), bt.fn[St] = Gt._jQueryInterface, bt.fn[St].Constructor = Gt, bt.fn[St].noConflict = function () {
            return bt.fn[St] = wt, Gt._jQueryInterface
        }, Gt), Yn = (Xt = "modal", ee = "." + (te = "bs.modal"), ne = ($t = e).fn[Xt], ie = {
            backdrop: !0,
            keyboard: !0,
            focus: !0,
            show: !0
        }, re = {
            backdrop: "(boolean|string)",
            keyboard: "boolean",
            focus: "boolean",
            show: "boolean"
        }, oe = {
            HIDE: "hide" + ee,
            HIDDEN: "hidden" + ee,
            SHOW: "show" + ee,
            SHOWN: "shown" + ee,
            FOCUSIN: "focusin" + ee,
            RESIZE: "resize" + ee,
            CLICK_DISMISS: "click.dismiss" + ee,
            KEYDOWN_DISMISS: "keydown.dismiss" + ee,
            MOUSEUP_DISMISS: "mouseup.dismiss" + ee,
            MOUSEDOWN_DISMISS: "mousedown.dismiss" + ee,
            CLICK_DATA_API: "click" + ee + ".data-api"
        }, se = "modal-scrollbar-measure", ae = "modal-backdrop", le = "modal-open", ce = "fade", he = "show", ue = ".modal-dialog", fe = '[data-toggle="modal"]', de = '[data-dismiss="modal"]', ge = ".fixed-top, .fixed-bottom, .is-fixed, .sticky-top", _e = ".sticky-top", me = function () {
            function r(t, e) {
                this._config = this._getConfig(e), this._element = t, this._dialog = t.querySelector(ue), this._backdrop = null, this._isShown = !1, this._isBodyOverflowing = !1, this._ignoreBackdropClick = !1, this._scrollbarWidth = 0
            }

            var t = r.prototype;
            return t.toggle = function (t) {
                return this._isShown ? this.hide() : this.show(t)
            }, t.show = function (t) {
                var e = this;
                if (!this._isTransitioning && !this._isShown) {
                    $t(this._element).hasClass(ce) && (this._isTransitioning = !0);
                    var n = $t.Event(oe.SHOW, {relatedTarget: t});
                    $t(this._element).trigger(n), this._isShown || n.isDefaultPrevented() || (this._isShown = !0, this._checkScrollbar(), this._setScrollbar(), this._adjustDialog(), $t(document.body).addClass(le), this._setEscapeEvent(), this._setResizeEvent(), $t(this._element).on(oe.CLICK_DISMISS, de, function (t) {
                        return e.hide(t)
                    }), $t(this._dialog).on(oe.MOUSEDOWN_DISMISS, function () {
                        $t(e._element).one(oe.MOUSEUP_DISMISS, function (t) {
                            $t(t.target).is(e._element) && (e._ignoreBackdropClick = !0)
                        })
                    }), this._showBackdrop(function () {
                        return e._showElement(t)
                    }))
                }
            }, t.hide = function (t) {
                var e = this;
                if (t && t.preventDefault(), !this._isTransitioning && this._isShown) {
                    var n = $t.Event(oe.HIDE);
                    if ($t(this._element).trigger(n), this._isShown && !n.isDefaultPrevented()) {
                        this._isShown = !1;
                        var i = $t(this._element).hasClass(ce);
                        if (i && (this._isTransitioning = !0), this._setEscapeEvent(), this._setResizeEvent(), $t(document).off(oe.FOCUSIN), $t(this._element).removeClass(he), $t(this._element).off(oe.CLICK_DISMISS), $t(this._dialog).off(oe.MOUSEDOWN_DISMISS), i) {
                            var r = Fn.getTransitionDurationFromElement(this._element);
                            $t(this._element).one(Fn.TRANSITION_END, function (t) {
                                return e._hideModal(t)
                            }).emulateTransitionEnd(r)
                        } else this._hideModal()
                    }
                }
            }, t.dispose = function () {
                $t.removeData(this._element, te), $t(window, document, this._element, this._backdrop).off(ee), this._config = null, this._element = null, this._dialog = null, this._backdrop = null, this._isShown = null, this._isBodyOverflowing = null, this._ignoreBackdropClick = null, this._scrollbarWidth = null
            }, t.handleUpdate = function () {
                this._adjustDialog()
            }, t._getConfig = function (t) {
                return t = l({}, ie, t), Fn.typeCheckConfig(Xt, t, re), t
            }, t._showElement = function (t) {
                var e = this, n = $t(this._element).hasClass(ce);
                this._element.parentNode && this._element.parentNode.nodeType === Node.ELEMENT_NODE || document.body.appendChild(this._element), this._element.style.display = "block", this._element.removeAttribute("aria-hidden"), this._element.scrollTop = 0, n && Fn.reflow(this._element), $t(this._element).addClass(he), this._config.focus && this._enforceFocus();
                var i = $t.Event(oe.SHOWN, {relatedTarget: t}), r = function () {
                    e._config.focus && e._element.focus(), e._isTransitioning = !1, $t(e._element).trigger(i)
                };
                if (n) {
                    var o = Fn.getTransitionDurationFromElement(this._element);
                    $t(this._dialog).one(Fn.TRANSITION_END, r).emulateTransitionEnd(o)
                } else r()
            }, t._enforceFocus = function () {
                var e = this;
                $t(document).off(oe.FOCUSIN).on(oe.FOCUSIN, function (t) {
                    document !== t.target && e._element !== t.target && 0 === $t(e._element).has(t.target).length && e._element.focus()
                })
            }, t._setEscapeEvent = function () {
                var e = this;
                this._isShown && this._config.keyboard ? $t(this._element).on(oe.KEYDOWN_DISMISS, function (t) {
                    27 === t.which && (t.preventDefault(), e.hide())
                }) : this._isShown || $t(this._element).off(oe.KEYDOWN_DISMISS)
            }, t._setResizeEvent = function () {
                var e = this;
                this._isShown ? $t(window).on(oe.RESIZE, function (t) {
                    return e.handleUpdate(t)
                }) : $t(window).off(oe.RESIZE)
            }, t._hideModal = function () {
                var t = this;
                this._element.style.display = "none", this._element.setAttribute("aria-hidden", !0), this._isTransitioning = !1, this._showBackdrop(function () {
                    $t(document.body).removeClass(le), t._resetAdjustments(), t._resetScrollbar(), $t(t._element).trigger(oe.HIDDEN)
                })
            }, t._removeBackdrop = function () {
                this._backdrop && ($t(this._backdrop).remove(), this._backdrop = null)
            }, t._showBackdrop = function (t) {
                var e = this, n = $t(this._element).hasClass(ce) ? ce : "";
                if (this._isShown && this._config.backdrop) {
                    if (this._backdrop = document.createElement("div"), this._backdrop.className = ae, n && this._backdrop.classList.add(n), $t(this._backdrop).appendTo(document.body), $t(this._element).on(oe.CLICK_DISMISS, function (t) {
                        e._ignoreBackdropClick ? e._ignoreBackdropClick = !1 : t.target === t.currentTarget && ("static" === e._config.backdrop ? e._element.focus() : e.hide())
                    }), n && Fn.reflow(this._backdrop), $t(this._backdrop).addClass(he), !t) return;
                    if (!n) return void t();
                    var i = Fn.getTransitionDurationFromElement(this._backdrop);
                    $t(this._backdrop).one(Fn.TRANSITION_END, t).emulateTransitionEnd(i)
                } else if (!this._isShown && this._backdrop) {
                    $t(this._backdrop).removeClass(he);
                    var r = function () {
                        e._removeBackdrop(), t && t()
                    };
                    if ($t(this._element).hasClass(ce)) {
                        var o = Fn.getTransitionDurationFromElement(this._backdrop);
                        $t(this._backdrop).one(Fn.TRANSITION_END, r).emulateTransitionEnd(o)
                    } else r()
                } else t && t()
            }, t._adjustDialog = function () {
                var t = this._element.scrollHeight > document.documentElement.clientHeight;
                !this._isBodyOverflowing && t && (this._element.style.paddingLeft = this._scrollbarWidth + "px"), this._isBodyOverflowing && !t && (this._element.style.paddingRight = this._scrollbarWidth + "px")
            }, t._resetAdjustments = function () {
                this._element.style.paddingLeft = "", this._element.style.paddingRight = ""
            }, t._checkScrollbar = function () {
                var t = document.body.getBoundingClientRect();
                this._isBodyOverflowing = t.left + t.right < window.innerWidth, this._scrollbarWidth = this._getScrollbarWidth()
            }, t._setScrollbar = function () {
                var r = this;
                if (this._isBodyOverflowing) {
                    var t = [].slice.call(document.querySelectorAll(ge)), e = [].slice.call(document.querySelectorAll(_e));
                    $t(t).each(function (t, e) {
                        var n = e.style.paddingRight, i = $t(e).css("padding-right");
                        $t(e).data("padding-right", n).css("padding-right", parseFloat(i) + r._scrollbarWidth + "px")
                    }), $t(e).each(function (t, e) {
                        var n = e.style.marginRight, i = $t(e).css("margin-right");
                        $t(e).data("margin-right", n).css("margin-right", parseFloat(i) - r._scrollbarWidth + "px")
                    });
                    var n = document.body.style.paddingRight, i = $t(document.body).css("padding-right");
                    $t(document.body).data("padding-right", n).css("padding-right", parseFloat(i) + this._scrollbarWidth + "px")
                }
            }, t._resetScrollbar = function () {
                var t = [].slice.call(document.querySelectorAll(ge));
                $t(t).each(function (t, e) {
                    var n = $t(e).data("padding-right");
                    $t(e).removeData("padding-right"), e.style.paddingRight = n || ""
                });
                var e = [].slice.call(document.querySelectorAll("" + _e));
                $t(e).each(function (t, e) {
                    var n = $t(e).data("margin-right");
                    "undefined" != typeof n && $t(e).css("margin-right", n).removeData("margin-right")
                });
                var n = $t(document.body).data("padding-right");
                $t(document.body).removeData("padding-right"), document.body.style.paddingRight = n || ""
            }, t._getScrollbarWidth = function () {
                var t = document.createElement("div");
                t.className = se, document.body.appendChild(t);
                var e = t.getBoundingClientRect().width - t.clientWidth;
                return document.body.removeChild(t), e
            }, r._jQueryInterface = function (n, i) {
                return this.each(function () {
                    var t = $t(this).data(te), e = l({}, ie, $t(this).data(), "object" == typeof n && n ? n : {});
                    if (t || (t = new r(this, e), $t(this).data(te, t)), "string" == typeof n) {
                        if ("undefined" == typeof t[n]) throw new TypeError('No method named "' + n + '"');
                        t[n](i)
                    } else e.show && t.show(i)
                })
            }, s(r, null, [{
                key: "VERSION", get: function () {
                    return "4.1.3"
                }
            }, {
                key: "Default", get: function () {
                    return ie
                }
            }]), r
        }(), $t(document).on(oe.CLICK_DATA_API, fe, function (t) {
            var e, n = this, i = Fn.getSelectorFromElement(this);
            i && (e = document.querySelector(i));
            var r = $t(e).data(te) ? "toggle" : l({}, $t(e).data(), $t(this).data());
            "A" !== this.tagName && "AREA" !== this.tagName || t.preventDefault();
            var o = $t(e).one(oe.SHOW, function (t) {
                t.isDefaultPrevented() || o.one(oe.HIDDEN, function () {
                    $t(n).is(":visible") && n.focus()
                })
            });
            me._jQueryInterface.call($t(e), r, this)
        }), $t.fn[Xt] = me._jQueryInterface, $t.fn[Xt].Constructor = me, $t.fn[Xt].noConflict = function () {
            return $t.fn[Xt] = ne, me._jQueryInterface
        }, me),
        zn = (ve = "tooltip", Ee = "." + (ye = "bs.tooltip"), Ce = (pe = e).fn[ve], Te = "bs-tooltip", be = new RegExp("(^|\\s)" + Te + "\\S+", "g"), Ae = {
            animation: !0,
            template: '<div class="tooltip" role="tooltip"><div class="arrow"></div><div class="tooltip-inner"></div></div>',
            trigger: "hover focus",
            title: "",
            delay: 0,
            html: !(Ie = {AUTO: "auto", TOP: "top", RIGHT: "right", BOTTOM: "bottom", LEFT: "left"}),
            selector: !(Se = {
                animation: "boolean",
                template: "string",
                title: "(string|element|function)",
                trigger: "string",
                delay: "(number|object)",
                html: "boolean",
                selector: "(string|boolean)",
                placement: "(string|function)",
                offset: "(number|string)",
                container: "(string|element|boolean)",
                fallbackPlacement: "(string|array)",
                boundary: "(string|element)"
            }),
            placement: "top",
            offset: 0,
            container: !1,
            fallbackPlacement: "flip",
            boundary: "scrollParent"
        }, we = "out", Ne = {
            HIDE: "hide" + Ee,
            HIDDEN: "hidden" + Ee,
            SHOW: (De = "show") + Ee,
            SHOWN: "shown" + Ee,
            INSERTED: "inserted" + Ee,
            CLICK: "click" + Ee,
            FOCUSIN: "focusin" + Ee,
            FOCUSOUT: "focusout" + Ee,
            MOUSEENTER: "mouseenter" + Ee,
            MOUSELEAVE: "mouseleave" + Ee
        }, Oe = "fade", ke = "show", Pe = ".tooltip-inner", je = ".arrow", He = "hover", Le = "focus", Re = "click", xe = "manual", We = function () {
            function i(t, e) {
                if ("undefined" == typeof h) throw new TypeError("Bootstrap tooltips require Popper.js (https://popper.js.org)");
                this._isEnabled = !0, this._timeout = 0, this._hoverState = "", this._activeTrigger = {}, this._popper = null, this.element = t, this.config = this._getConfig(e), this.tip = null, this._setListeners()
            }

            var t = i.prototype;
            return t.enable = function () {
                this._isEnabled = !0
            }, t.disable = function () {
                this._isEnabled = !1
            }, t.toggleEnabled = function () {
                this._isEnabled = !this._isEnabled
            }, t.toggle = function (t) {
                if (this._isEnabled) if (t) {
                    var e = this.constructor.DATA_KEY, n = pe(t.currentTarget).data(e);
                    n || (n = new this.constructor(t.currentTarget, this._getDelegateConfig()), pe(t.currentTarget).data(e, n)), n._activeTrigger.click = !n._activeTrigger.click, n._isWithActiveTrigger() ? n._enter(null, n) : n._leave(null, n)
                } else {
                    if (pe(this.getTipElement()).hasClass(ke)) return void this._leave(null, this);
                    this._enter(null, this)
                }
            }, t.dispose = function () {
                clearTimeout(this._timeout), pe.removeData(this.element, this.constructor.DATA_KEY), pe(this.element).off(this.constructor.EVENT_KEY), pe(this.element).closest(".modal").off("hide.bs.modal"), this.tip && pe(this.tip).remove(), this._isEnabled = null, this._timeout = null, this._hoverState = null, (this._activeTrigger = null) !== this._popper && this._popper.destroy(), this._popper = null, this.element = null, this.config = null, this.tip = null
            }, t.show = function () {
                var e = this;
                if ("none" === pe(this.element).css("display")) throw new Error("Please use show on visible elements");
                var t = pe.Event(this.constructor.Event.SHOW);
                if (this.isWithContent() && this._isEnabled) {
                    pe(this.element).trigger(t);
                    var n = pe.contains(this.element.ownerDocument.documentElement, this.element);
                    if (t.isDefaultPrevented() || !n) return;
                    var i = this.getTipElement(), r = Fn.getUID(this.constructor.NAME);
                    i.setAttribute("id", r), this.element.setAttribute("aria-describedby", r), this.setContent(), this.config.animation && pe(i).addClass(Oe);
                    var o = "function" == typeof this.config.placement ? this.config.placement.call(this, i, this.element) : this.config.placement,
                        s = this._getAttachment(o);
                    this.addAttachmentClass(s);
                    var a = !1 === this.config.container ? document.body : pe(document).find(this.config.container);
                    pe(i).data(this.constructor.DATA_KEY, this), pe.contains(this.element.ownerDocument.documentElement, this.tip) || pe(i).appendTo(a), pe(this.element).trigger(this.constructor.Event.INSERTED), this._popper = new h(this.element, i, {
                        placement: s,
                        modifiers: {
                            offset: {offset: this.config.offset},
                            flip: {behavior: this.config.fallbackPlacement},
                            arrow: {element: je},
                            preventOverflow: {boundariesElement: this.config.boundary}
                        },
                        onCreate: function (t) {
                            t.originalPlacement !== t.placement && e._handlePopperPlacementChange(t)
                        },
                        onUpdate: function (t) {
                            e._handlePopperPlacementChange(t)
                        }
                    }), pe(i).addClass(ke), "ontouchstart" in document.documentElement && pe(document.body).children().on("mouseover", null, pe.noop);
                    var l = function () {
                        e.config.animation && e._fixTransition();
                        var t = e._hoverState;
                        e._hoverState = null, pe(e.element).trigger(e.constructor.Event.SHOWN), t === we && e._leave(null, e)
                    };
                    if (pe(this.tip).hasClass(Oe)) {
                        var c = Fn.getTransitionDurationFromElement(this.tip);
                        pe(this.tip).one(Fn.TRANSITION_END, l).emulateTransitionEnd(c)
                    } else l()
                }
            }, t.hide = function (t) {
                var e = this, n = this.getTipElement(), i = pe.Event(this.constructor.Event.HIDE), r = function () {
                    e._hoverState !== De && n.parentNode && n.parentNode.removeChild(n), e._cleanTipClass(), e.element.removeAttribute("aria-describedby"), pe(e.element).trigger(e.constructor.Event.HIDDEN), null !== e._popper && e._popper.destroy(), t && t()
                };
                if (pe(this.element).trigger(i), !i.isDefaultPrevented()) {
                    if (pe(n).removeClass(ke), "ontouchstart" in document.documentElement && pe(document.body).children().off("mouseover", null, pe.noop), this._activeTrigger[Re] = !1, this._activeTrigger[Le] = !1, this._activeTrigger[He] = !1, pe(this.tip).hasClass(Oe)) {
                        var o = Fn.getTransitionDurationFromElement(n);
                        pe(n).one(Fn.TRANSITION_END, r).emulateTransitionEnd(o)
                    } else r();
                    this._hoverState = ""
                }
            }, t.update = function () {
                null !== this._popper && this._popper.scheduleUpdate()
            }, t.isWithContent = function () {
                return Boolean(this.getTitle())
            }, t.addAttachmentClass = function (t) {
                pe(this.getTipElement()).addClass(Te + "-" + t)
            }, t.getTipElement = function () {
                return this.tip = this.tip || pe(this.config.template)[0], this.tip
            }, t.setContent = function () {
                var t = this.getTipElement();
                this.setElementContent(pe(t.querySelectorAll(Pe)), this.getTitle()), pe(t).removeClass(Oe + " " + ke)
            }, t.setElementContent = function (t, e) {
                var n = this.config.html;
                "object" == typeof e && (e.nodeType || e.jquery) ? n ? pe(e).parent().is(t) || t.empty().append(e) : t.text(pe(e).text()) : t[n ? "html" : "text"](e)
            }, t.getTitle = function () {
                var t = this.element.getAttribute("data-original-title");
                return t || (t = "function" == typeof this.config.title ? this.config.title.call(this.element) : this.config.title), t
            }, t._getAttachment = function (t) {
                return Ie[t.toUpperCase()]
            }, t._setListeners = function () {
                var i = this;
                this.config.trigger.split(" ").forEach(function (t) {
                    if ("click" === t) pe(i.element).on(i.constructor.Event.CLICK, i.config.selector, function (t) {
                        return i.toggle(t)
                    }); else if (t !== xe) {
                        var e = t === He ? i.constructor.Event.MOUSEENTER : i.constructor.Event.FOCUSIN,
                            n = t === He ? i.constructor.Event.MOUSELEAVE : i.constructor.Event.FOCUSOUT;
                        pe(i.element).on(e, i.config.selector, function (t) {
                            return i._enter(t)
                        }).on(n, i.config.selector, function (t) {
                            return i._leave(t)
                        })
                    }
                    pe(i.element).closest(".modal").on("hide.bs.modal", function () {
                        return i.hide()
                    })
                }), this.config.selector ? this.config = l({}, this.config, {
                    trigger: "manual",
                    selector: ""
                }) : this._fixTitle()
            }, t._fixTitle = function () {
                var t = typeof this.element.getAttribute("data-original-title");
                (this.element.getAttribute("title") || "string" !== t) && (this.element.setAttribute("data-original-title", this.element.getAttribute("title") || ""), this.element.setAttribute("title", ""))
            }, t._enter = function (t, e) {
                var n = this.constructor.DATA_KEY;
                (e = e || pe(t.currentTarget).data(n)) || (e = new this.constructor(t.currentTarget, this._getDelegateConfig()), pe(t.currentTarget).data(n, e)), t && (e._activeTrigger["focusin" === t.type ? Le : He] = !0), pe(e.getTipElement()).hasClass(ke) || e._hoverState === De ? e._hoverState = De : (clearTimeout(e._timeout), e._hoverState = De, e.config.delay && e.config.delay.show ? e._timeout = setTimeout(function () {
                    e._hoverState === De && e.show()
                }, e.config.delay.show) : e.show())
            }, t._leave = function (t, e) {
                var n = this.constructor.DATA_KEY;
                (e = e || pe(t.currentTarget).data(n)) || (e = new this.constructor(t.currentTarget, this._getDelegateConfig()), pe(t.currentTarget).data(n, e)), t && (e._activeTrigger["focusout" === t.type ? Le : He] = !1), e._isWithActiveTrigger() || (clearTimeout(e._timeout), e._hoverState = we, e.config.delay && e.config.delay.hide ? e._timeout = setTimeout(function () {
                    e._hoverState === we && e.hide()
                }, e.config.delay.hide) : e.hide())
            }, t._isWithActiveTrigger = function () {
                for (var t in this._activeTrigger) if (this._activeTrigger[t]) return !0;
                return !1
            }, t._getConfig = function (t) {
                return "number" == typeof(t = l({}, this.constructor.Default, pe(this.element).data(), "object" == typeof t && t ? t : {})).delay && (t.delay = {
                    show: t.delay,
                    hide: t.delay
                }), "number" == typeof t.title && (t.title = t.title.toString()), "number" == typeof t.content && (t.content = t.content.toString()), Fn.typeCheckConfig(ve, t, this.constructor.DefaultType), t
            }, t._getDelegateConfig = function () {
                var t = {};
                if (this.config) for (var e in this.config) this.constructor.Default[e] !== this.config[e] && (t[e] = this.config[e]);
                return t
            }, t._cleanTipClass = function () {
                var t = pe(this.getTipElement()), e = t.attr("class").match(be);
                null !== e && e.length && t.removeClass(e.join(""))
            }, t._handlePopperPlacementChange = function (t) {
                var e = t.instance;
                this.tip = e.popper, this._cleanTipClass(), this.addAttachmentClass(this._getAttachment(t.placement))
            }, t._fixTransition = function () {
                var t = this.getTipElement(), e = this.config.animation;
                null === t.getAttribute("x-placement") && (pe(t).removeClass(Oe), this.config.animation = !1, this.hide(), this.show(), this.config.animation = e)
            }, i._jQueryInterface = function (n) {
                return this.each(function () {
                    var t = pe(this).data(ye), e = "object" == typeof n && n;
                    if ((t || !/dispose|hide/.test(n)) && (t || (t = new i(this, e), pe(this).data(ye, t)), "string" == typeof n)) {
                        if ("undefined" == typeof t[n]) throw new TypeError('No method named "' + n + '"');
                        t[n]()
                    }
                })
            }, s(i, null, [{
                key: "VERSION", get: function () {
                    return "4.1.3"
                }
            }, {
                key: "Default", get: function () {
                    return Ae
                }
            }, {
                key: "NAME", get: function () {
                    return ve
                }
            }, {
                key: "DATA_KEY", get: function () {
                    return ye
                }
            }, {
                key: "Event", get: function () {
                    return Ne
                }
            }, {
                key: "EVENT_KEY", get: function () {
                    return Ee
                }
            }, {
                key: "DefaultType", get: function () {
                    return Se
                }
            }]), i
        }(), pe.fn[ve] = We._jQueryInterface, pe.fn[ve].Constructor = We, pe.fn[ve].noConflict = function () {
            return pe.fn[ve] = Ce, We._jQueryInterface
        }, We),
        Jn = (qe = "popover", Ke = "." + (Fe = "bs.popover"), Me = (Ue = e).fn[qe], Qe = "bs-popover", Be = new RegExp("(^|\\s)" + Qe + "\\S+", "g"), Ve = l({}, zn.Default, {
            placement: "right",
            trigger: "click",
            content: "",
            template: '<div class="popover" role="tooltip"><div class="arrow"></div><h3 class="popover-header"></h3><div class="popover-body"></div></div>'
        }), Ye = l({}, zn.DefaultType, {content: "(string|element|function)"}), ze = "fade", Ze = ".popover-header", Ge = ".popover-body", $e = {
            HIDE: "hide" + Ke,
            HIDDEN: "hidden" + Ke,
            SHOW: (Je = "show") + Ke,
            SHOWN: "shown" + Ke,
            INSERTED: "inserted" + Ke,
            CLICK: "click" + Ke,
            FOCUSIN: "focusin" + Ke,
            FOCUSOUT: "focusout" + Ke,
            MOUSEENTER: "mouseenter" + Ke,
            MOUSELEAVE: "mouseleave" + Ke
        }, Xe = function (t) {
            var e, n;

            function i() {
                return t.apply(this, arguments) || this
            }

            n = t, (e = i).prototype = Object.create(n.prototype), (e.prototype.constructor = e).__proto__ = n;
            var r = i.prototype;
            return r.isWithContent = function () {
                return this.getTitle() || this._getContent()
            }, r.addAttachmentClass = function (t) {
                Ue(this.getTipElement()).addClass(Qe + "-" + t)
            }, r.getTipElement = function () {
                return this.tip = this.tip || Ue(this.config.template)[0], this.tip
            }, r.setContent = function () {
                var t = Ue(this.getTipElement());
                this.setElementContent(t.find(Ze), this.getTitle());
                var e = this._getContent();
                "function" == typeof e && (e = e.call(this.element)), this.setElementContent(t.find(Ge), e), t.removeClass(ze + " " + Je)
            }, r._getContent = function () {
                return this.element.getAttribute("data-content") || this.config.content
            }, r._cleanTipClass = function () {
                var t = Ue(this.getTipElement()), e = t.attr("class").match(Be);
                null !== e && 0 < e.length && t.removeClass(e.join(""))
            }, i._jQueryInterface = function (n) {
                return this.each(function () {
                    var t = Ue(this).data(Fe), e = "object" == typeof n ? n : null;
                    if ((t || !/destroy|hide/.test(n)) && (t || (t = new i(this, e), Ue(this).data(Fe, t)), "string" == typeof n)) {
                        if ("undefined" == typeof t[n]) throw new TypeError('No method named "' + n + '"');
                        t[n]()
                    }
                })
            }, s(i, null, [{
                key: "VERSION", get: function () {
                    return "4.1.3"
                }
            }, {
                key: "Default", get: function () {
                    return Ve
                }
            }, {
                key: "NAME", get: function () {
                    return qe
                }
            }, {
                key: "DATA_KEY", get: function () {
                    return Fe
                }
            }, {
                key: "Event", get: function () {
                    return $e
                }
            }, {
                key: "EVENT_KEY", get: function () {
                    return Ke
                }
            }, {
                key: "DefaultType", get: function () {
                    return Ye
                }
            }]), i
        }(zn), Ue.fn[qe] = Xe._jQueryInterface, Ue.fn[qe].Constructor = Xe, Ue.fn[qe].noConflict = function () {
            return Ue.fn[qe] = Me, Xe._jQueryInterface
        }, Xe), Zn = (en = "scrollspy", rn = "." + (nn = "bs.scrollspy"), on = (tn = e).fn[en], sn = {
            offset: 10,
            method: "auto",
            target: ""
        }, an = {offset: "number", method: "string", target: "(string|element)"}, ln = {
            ACTIVATE: "activate" + rn,
            SCROLL: "scroll" + rn,
            LOAD_DATA_API: "load" + rn + ".data-api"
        }, cn = "dropdown-item", hn = "active", un = '[data-spy="scroll"]', fn = ".active", dn = ".nav, .list-group", gn = ".nav-link", _n = ".nav-item", mn = ".list-group-item", pn = ".dropdown", vn = ".dropdown-item", yn = ".dropdown-toggle", En = "offset", Cn = "position", Tn = function () {
            function n(t, e) {
                var n = this;
                this._element = t, this._scrollElement = "BODY" === t.tagName ? window : t, this._config = this._getConfig(e), this._selector = this._config.target + " " + gn + "," + this._config.target + " " + mn + "," + this._config.target + " " + vn, this._offsets = [], this._targets = [], this._activeTarget = null, this._scrollHeight = 0, tn(this._scrollElement).on(ln.SCROLL, function (t) {
                    return n._process(t)
                }), this.refresh(), this._process()
            }

            var t = n.prototype;
            return t.refresh = function () {
                var e = this, t = this._scrollElement === this._scrollElement.window ? En : Cn,
                    r = "auto" === this._config.method ? t : this._config.method, o = r === Cn ? this._getScrollTop() : 0;
                this._offsets = [], this._targets = [], this._scrollHeight = this._getScrollHeight(), [].slice.call(document.querySelectorAll(this._selector)).map(function (t) {
                    var e, n = Fn.getSelectorFromElement(t);
                    if (n && (e = document.querySelector(n)), e) {
                        var i = e.getBoundingClientRect();
                        if (i.width || i.height) return [tn(e)[r]().top + o, n]
                    }
                    return null
                }).filter(function (t) {
                    return t
                }).sort(function (t, e) {
                    return t[0] - e[0]
                }).forEach(function (t) {
                    e._offsets.push(t[0]), e._targets.push(t[1])
                })
            }, t.dispose = function () {
                tn.removeData(this._element, nn), tn(this._scrollElement).off(rn), this._element = null, this._scrollElement = null, this._config = null, this._selector = null, this._offsets = null, this._targets = null, this._activeTarget = null, this._scrollHeight = null
            }, t._getConfig = function (t) {
                if ("string" != typeof(t = l({}, sn, "object" == typeof t && t ? t : {})).target) {
                    var e = tn(t.target).attr("id");
                    e || (e = Fn.getUID(en), tn(t.target).attr("id", e)), t.target = "#" + e
                }
                return Fn.typeCheckConfig(en, t, an), t
            }, t._getScrollTop = function () {
                return this._scrollElement === window ? this._scrollElement.pageYOffset : this._scrollElement.scrollTop
            }, t._getScrollHeight = function () {
                return this._scrollElement.scrollHeight || Math.max(document.body.scrollHeight, document.documentElement.scrollHeight)
            }, t._getOffsetHeight = function () {
                return this._scrollElement === window ? window.innerHeight : this._scrollElement.getBoundingClientRect().height
            }, t._process = function () {
                var t = this._getScrollTop() + this._config.offset, e = this._getScrollHeight(),
                    n = this._config.offset + e - this._getOffsetHeight();
                if (this._scrollHeight !== e && this.refresh(), n <= t) {
                    var i = this._targets[this._targets.length - 1];
                    this._activeTarget !== i && this._activate(i)
                } else {
                    if (this._activeTarget && t < this._offsets[0] && 0 < this._offsets[0]) return this._activeTarget = null, void this._clear();
                    for (var r = this._offsets.length; r--;) {
                        this._activeTarget !== this._targets[r] && t >= this._offsets[r] && ("undefined" == typeof this._offsets[r + 1] || t < this._offsets[r + 1]) && this._activate(this._targets[r])
                    }
                }
            }, t._activate = function (e) {
                this._activeTarget = e, this._clear();
                var t = this._selector.split(",");
                t = t.map(function (t) {
                    return t + '[data-target="' + e + '"],' + t + '[href="' + e + '"]'
                });
                var n = tn([].slice.call(document.querySelectorAll(t.join(","))));
                n.hasClass(cn) ? (n.closest(pn).find(yn).addClass(hn), n.addClass(hn)) : (n.addClass(hn), n.parents(dn).prev(gn + ", " + mn).addClass(hn), n.parents(dn).prev(_n).children(gn).addClass(hn)), tn(this._scrollElement).trigger(ln.ACTIVATE, {relatedTarget: e})
            }, t._clear = function () {
                var t = [].slice.call(document.querySelectorAll(this._selector));
                tn(t).filter(fn).removeClass(hn)
            }, n._jQueryInterface = function (e) {
                return this.each(function () {
                    var t = tn(this).data(nn);
                    if (t || (t = new n(this, "object" == typeof e && e), tn(this).data(nn, t)), "string" == typeof e) {
                        if ("undefined" == typeof t[e]) throw new TypeError('No method named "' + e + '"');
                        t[e]()
                    }
                })
            }, s(n, null, [{
                key: "VERSION", get: function () {
                    return "4.1.3"
                }
            }, {
                key: "Default", get: function () {
                    return sn
                }
            }]), n
        }(), tn(window).on(ln.LOAD_DATA_API, function () {
            for (var t = [].slice.call(document.querySelectorAll(un)), e = t.length; e--;) {
                var n = tn(t[e]);
                Tn._jQueryInterface.call(n, n.data())
            }
        }), tn.fn[en] = Tn._jQueryInterface, tn.fn[en].Constructor = Tn, tn.fn[en].noConflict = function () {
            return tn.fn[en] = on, Tn._jQueryInterface
        }, Tn), Gn = (In = "." + (Sn = "bs.tab"), An = (bn = e).fn.tab, Dn = {
            HIDE: "hide" + In,
            HIDDEN: "hidden" + In,
            SHOW: "show" + In,
            SHOWN: "shown" + In,
            CLICK_DATA_API: "click" + In + ".data-api"
        }, wn = "dropdown-menu", Nn = "active", On = "disabled", kn = "fade", Pn = "show", jn = ".dropdown", Hn = ".nav, .list-group", Ln = ".active", Rn = "> li > .active", xn = '[data-toggle="tab"], [data-toggle="pill"], [data-toggle="list"]', Wn = ".dropdown-toggle", Un = "> .dropdown-menu .active", qn = function () {
            function i(t) {
                this._element = t
            }

            var t = i.prototype;
            return t.show = function () {
                var n = this;
                if (!(this._element.parentNode && this._element.parentNode.nodeType === Node.ELEMENT_NODE && bn(this._element).hasClass(Nn) || bn(this._element).hasClass(On))) {
                    var t, i, e = bn(this._element).closest(Hn)[0], r = Fn.getSelectorFromElement(this._element);
                    if (e) {
                        var o = "UL" === e.nodeName ? Rn : Ln;
                        i = (i = bn.makeArray(bn(e).find(o)))[i.length - 1]
                    }
                    var s = bn.Event(Dn.HIDE, {relatedTarget: this._element}), a = bn.Event(Dn.SHOW, {relatedTarget: i});
                    if (i && bn(i).trigger(s), bn(this._element).trigger(a), !a.isDefaultPrevented() && !s.isDefaultPrevented()) {
                        r && (t = document.querySelector(r)), this._activate(this._element, e);
                        var l = function () {
                            var t = bn.Event(Dn.HIDDEN, {relatedTarget: n._element}),
                                e = bn.Event(Dn.SHOWN, {relatedTarget: i});
                            bn(i).trigger(t), bn(n._element).trigger(e)
                        };
                        t ? this._activate(t, t.parentNode, l) : l()
                    }
                }
            }, t.dispose = function () {
                bn.removeData(this._element, Sn), this._element = null
            }, t._activate = function (t, e, n) {
                var i = this, r = ("UL" === e.nodeName ? bn(e).find(Rn) : bn(e).children(Ln))[0],
                    o = n && r && bn(r).hasClass(kn), s = function () {
                        return i._transitionComplete(t, r, n)
                    };
                if (r && o) {
                    var a = Fn.getTransitionDurationFromElement(r);
                    bn(r).one(Fn.TRANSITION_END, s).emulateTransitionEnd(a)
                } else s()
            }, t._transitionComplete = function (t, e, n) {
                if (e) {
                    bn(e).removeClass(Pn + " " + Nn);
                    var i = bn(e.parentNode).find(Un)[0];
                    i && bn(i).removeClass(Nn), "tab" === e.getAttribute("role") && e.setAttribute("aria-selected", !1)
                }
                if (bn(t).addClass(Nn), "tab" === t.getAttribute("role") && t.setAttribute("aria-selected", !0), Fn.reflow(t), bn(t).addClass(Pn), t.parentNode && bn(t.parentNode).hasClass(wn)) {
                    var r = bn(t).closest(jn)[0];
                    if (r) {
                        var o = [].slice.call(r.querySelectorAll(Wn));
                        bn(o).addClass(Nn)
                    }
                    t.setAttribute("aria-expanded", !0)
                }
                n && n()
            }, i._jQueryInterface = function (n) {
                return this.each(function () {
                    var t = bn(this), e = t.data(Sn);
                    if (e || (e = new i(this), t.data(Sn, e)), "string" == typeof n) {
                        if ("undefined" == typeof e[n]) throw new TypeError('No method named "' + n + '"');
                        e[n]()
                    }
                })
            }, s(i, null, [{
                key: "VERSION", get: function () {
                    return "4.1.3"
                }
            }]), i
        }(), bn(document).on(Dn.CLICK_DATA_API, xn, function (t) {
            t.preventDefault(), qn._jQueryInterface.call(bn(this), "show")
        }), bn.fn.tab = qn._jQueryInterface, bn.fn.tab.Constructor = qn, bn.fn.tab.noConflict = function () {
            return bn.fn.tab = An, qn._jQueryInterface
        }, qn);
    !function (t) {
        if ("undefined" == typeof t) throw new TypeError("Bootstrap's JavaScript requires jQuery. jQuery must be included before Bootstrap's JavaScript.");
        var e = t.fn.jquery.split(" ")[0].split(".");
        if (e[0] < 2 && e[1] < 9 || 1 === e[0] && 9 === e[1] && e[2] < 1 || 4 <= e[0]) throw new Error("Bootstrap's JavaScript requires at least jQuery v1.9.1 but less than v4.0.0")
    }(e), t.Util = Fn, t.Alert = Kn, t.Button = Mn, t.Carousel = Qn, t.Collapse = Bn, t.Dropdown = Vn, t.Modal = Yn, t.Popover = Jn, t.Scrollspy = Zn, t.Tab = Gn, t.Tooltip = zn, Object.defineProperty(t, "__esModule", {value: !0})
});
/*!
 * jQuery Cookie Plugin v1.4.1
 * https://github.com/carhartl/jquery-cookie
 *
 * Copyright 2006, 2014 Klaus Hartl
 * Released under the MIT license
 */
(function (factory) {
	if (typeof define === 'function' && define.amd) {
		// AMD (Register as an anonymous module)
		define(['jquery'], factory);
	} else if (typeof exports === 'object') {
		// Node/CommonJS
		module.exports = factory(require('jquery'));
	} else {
		// Browser globals
		factory(jQuery);
	}
}(function ($) {

	var pluses = /\+/g;

	function encode(s) {
		return config.raw ? s : encodeURIComponent(s);
	}

	function decode(s) {
		return config.raw ? s : decodeURIComponent(s);
	}

	function stringifyCookieValue(value) {
		return encode(config.json ? JSON.stringify(value) : String(value));
	}

	function parseCookieValue(s) {
		if (s.indexOf('"') === 0) {
			// This is a quoted cookie as according to RFC2068, unescape...
			s = s.slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, '\\');
		}

		try {
			// Replace server-side written pluses with spaces.
			// If we can't decode the cookie, ignore it, it's unusable.
			// If we can't parse the cookie, ignore it, it's unusable.
			s = decodeURIComponent(s.replace(pluses, ' '));
			return config.json ? JSON.parse(s) : s;
		} catch(e) {}
	}

	function read(s, converter) {
		var value = config.raw ? s : parseCookieValue(s);
		return $.isFunction(converter) ? converter(value) : value;
	}

	var config = $.cookie = function (key, value, options) {

		// Write

		if (arguments.length > 1 && !$.isFunction(value)) {
			options = $.extend({}, config.defaults, options);

			if (typeof options.expires === 'number') {
				var days = options.expires, t = options.expires = new Date();
				t.setMilliseconds(t.getMilliseconds() + days * 864e+5);
			}

			return (document.cookie = [
				encode(key), '=', stringifyCookieValue(value),
				options.expires ? '; expires=' + options.expires.toUTCString() : '', // use expires attribute, max-age is not supported by IE
				options.path    ? '; path=' + options.path : '',
				options.domain  ? '; domain=' + options.domain : '',
				options.secure  ? '; secure' : ''
			].join(''));
		}

		// Read

		var result = key ? undefined : {},
			// To prevent the for loop in the first place assign an empty array
			// in case there are no cookies at all. Also prevents odd result when
			// calling $.cookie().
			cookies = document.cookie ? document.cookie.split('; ') : [],
			i = 0,
			l = cookies.length;

		for (; i < l; i++) {
			var parts = cookies[i].split('='),
				name = decode(parts.shift()),
				cookie = parts.join('=');

			if (key === name) {
				// If second argument (value) is a function it's a converter...
				result = read(cookie, value);
				break;
			}

			// Prevent storing a cookie that we couldn't decode.
			if (!key && (cookie = read(cookie)) !== undefined) {
				result[name] = cookie;
			}
		}

		return result;
	};

	config.defaults = {};

	$.removeCookie = function (key, options) {
		// Must not alter options, thus extending a fresh object...
		$.cookie(key, '', $.extend({}, options, { expires: -1 }));
		return !$.cookie(key);
	};

}));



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


//NEW LIBS

// DOCUMENTAZIONE PER REFACTORING Sept 2018
// https://clustin.atlassian.net/wiki/spaces/PRDIL/pages/749764708/Interventi+lato+client+per+improvement+user+experience
//

var currentLanguage = nlapiGetContext().getPreference('LANGUAGE');
var LocalDictionary = {};
var CACHE = {}
var DEL_CacheIsEnabled = true;
var NSCountriesCodesCache = null;
var GLOBAL_NumberingIsManagedByIAL = false;

var UseStandAloneShouldRun = false;
var AvailableGapMap = {};

var IsNumberingClientError = false;
var CLU_choosenRegisterId  = null;
var CLU_choosenSubDimensionId = null;
var CLU_evaluateVatRelatedFieldsAlsoInAutoMode = true;

var PageInitSectional = null;
var PageInitDate = null;
var PageInitApprovalState = null;

var GLOBAL_ChoosenGapSectional = null;
var CLU_G_NSEventTypeSave = null;
var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');

var AllNumberginFieldMustBeFilled = false;

var EngdateCloneMessage = '. You can directly modify transaction date using the field [IL] SET TRANSACTION DATE AS'
var ItadateCloneMessage = '. E\' possibile modificare la data transazione utilizzando il field [IL] SET TRANSACTION DATE AS'

var DEL_SmallButtonBlock = function(id, label, type, modalTarget, width, marginLeft){

    var LocalType = 'primary';
    if (typeof type != 'undefined' && (type)){
        LocalType = type;
    }

    var ModalHTML = '';
    if (modalTarget){
        ModalHTML = ' data-toggle="modal" data-target="#'+modalTarget+'"';
    }

    return '<button type="button" '+ModalHTML+' id="'+id+'" class="btn btn-'+LocalType+' btn-sm btn-block" style="margin-left: '+marginLeft+'; margin-top: 2px; float: left; width: '+width+'">'+label+'</button>'

}

LocalDictionary['other_Lang'] = {};
LocalDictionary['other_Lang'].NotAvailableBefore2018 = 'Not available for this transaction type and/or for transactions before 01/01/2018' + EngdateCloneMessage;
LocalDictionary['other_Lang'].determineSectional = DEL_SmallButtonBlock('DEL_checkDateIsValid', 'Check date validity','secondary',null,'auto', '0px');
LocalDictionary['other_Lang'].changeDateRecoverGap = DEL_SmallButtonBlock('DEL_ChangeDate', 'Recover a numbering gap', null, null,'auto', '4px');
LocalDictionary['other_Lang'].changeRegister = DEL_SmallButtonBlock('DEL_ChangeRegister', 'Change register', null, null,'auto', '4px');
LocalDictionary['other_Lang'].changeSubSection = DEL_SmallButtonBlock('DEL_ChangeSubSectional', 'Change sectional', null, null,'auto', '4px');
LocalDictionary['other_Lang'].selectTrandate = 'Select transaction date' + EngdateCloneMessage;
LocalDictionary['other_Lang'].selectEntity = 'Select transaction entity for select subsidiary';
LocalDictionary['other_Lang'].selectSubsidiary = 'Select subsidiary';
LocalDictionary['other_Lang'].availableGapsOutside = 'Numbering gaps have been detected in this sectional: ';
LocalDictionary['other_Lang'].availableGapsOutsideConfirm = 'Numbering gaps have been detected in this sectional, continue?';
LocalDictionary['other_Lang'].noGapsAvailable = 'No gaps available for this sectional';
LocalDictionary['other_Lang'].DateGapRecoverDate = 'Recover a numbering gap and change date';
LocalDictionary['other_Lang'].DateValidityTitle = 'Date validity';
LocalDictionary['other_Lang'].ChooseCustomTitle = 'Choose custom register';
LocalDictionary['other_Lang'].ChooseCustomSubTitle = 'Choose custom sectional';
LocalDictionary['other_Lang'].DateIsValid = 'Date is valid';
LocalDictionary['other_Lang'].DateIsValidBecause = 'Date is valid because you choosen a numbering gap';
LocalDictionary['other_Lang'].YouChoosenAGap = 'You already choosen a numbering gap';
LocalDictionary['other_Lang'].NumberingNotManagedByIAL_SoIsValid = 'Numbering is not managed by IAL, date is correct';
LocalDictionary['other_Lang'].NumberingManagedByIAL_ButNotApproved = 'Numbering is managed by IAL but transaction is not approved and will not be numbered';
LocalDictionary['other_Lang'].NoSubsidiary_CantCheckIsValid = 'You must choose a subsidiary before check date is correct';
LocalDictionary['other_Lang'].NoSubsidiary_CantChangeCustoms = 'You must choose a subsidiary before choose custom register / sectional';
LocalDictionary['other_Lang'].NoSectionalTypeRecognized = 'Sectional type has not been determined, please contact support';
LocalDictionary['other_Lang'].NoSectionalType_CantCheckIsValid = 'Sectional type has not been determined, cant understand if date is correct';
LocalDictionary['other_Lang'].NoSectional_CantCheckIsValid = 'Sectional has not been determined, cant understand if date is correct';
LocalDictionary['other_Lang'].Sectional = 'Available sectionals';
LocalDictionary['other_Lang'].Register = 'Available registers';
LocalDictionary['other_Lang'].ChoosenGapIsSick = 'Choosen gap is not correct for the determined sectional, choosen gap will be canceled. If you want, tou can choose another gap';
LocalDictionary['other_Lang'].ImpossibleDetermineSectional = 'Impossible to determine sectional type';
LocalDictionary['other_Lang'].DefectForBootstrap = 'This functionality is currently not available. We will restore the functionality as soon as the defect is resolved by Netsuite. In the meantime, please contact support.';

LocalDictionary['it_IT'] = JSON.parse(JSON.stringify(LocalDictionary['other_Lang']));
LocalDictionary['it_IT'].NotAvailableBefore2018 = 'Non disponibile per questo tipo transazione e/o per transazioni con data inferiore al  01/01/2018' + ItadateCloneMessage;
LocalDictionary['it_IT'].determineSectional = DEL_SmallButtonBlock('DEL_checkDateIsValid', 'Controlla validità data','secondary', null, 'auto', '0px');
LocalDictionary['it_IT'].changeDateRecoverGap = DEL_SmallButtonBlock('DEL_ChangeDate', 'Recupera buco numerazione', null, null,'auto', '4px');
LocalDictionary['it_IT'].changeRegister = DEL_SmallButtonBlock('DEL_ChangeRegister', 'Cambia registro', null, null,'auto', '4px');
LocalDictionary['it_IT'].changeSubSection = DEL_SmallButtonBlock('DEL_ChangeSubSectional', 'Cambia sezionale', null, null,'auto', '4px');
LocalDictionary['it_IT'].selectTrandate = 'Seleziona la data transazione' + ItadateCloneMessage;
LocalDictionary['it_IT'].selectEntity = 'Seleziona l\'entità della transazione per selezionare la subsidiary';
LocalDictionary['it_IT'].selectSubsidiary = 'Seleziona la subsidiary';
LocalDictionary['it_IT'].availableGapsOutside = 'Sono stati rilevati buchi numerazione in questo sezionale: ';
LocalDictionary['it_IT'].availableGapsOutsideConfirm = 'Sono stati rilevati buchi numerazione in questo sezionale, continuare?';
LocalDictionary['it_IT'].noGapsAvailable = 'Nessun buco disponibile per questo sezionale';
LocalDictionary['it_IT'].DateGapRecoverDate = 'Recupera un buco di numerazione e cambia data';
LocalDictionary['it_IT'].DateValidityTitle = 'Controllo validità data';
LocalDictionary['it_IT'].ChooseCustomTitle = 'Scegli registro custom';
LocalDictionary['it_IT'].ChooseCustomSubTitle = 'Scegli sezionale custom';
LocalDictionary['it_IT'].DateIsValid = 'La data è valida';
LocalDictionary['it_IT'].DateIsValidBecause = 'La data è valida in quanto è stato scelto un buco di numerazione';
LocalDictionary['it_IT'].YouChoosenAGap = 'E\' già stato scelto un buco di numerazione';
LocalDictionary['it_IT'].NumberingNotManagedByIAL_SoIsValid = 'La numerazione non è gestita dallo IAL, la data risulta corretta';
LocalDictionary['it_IT'].NumberingManagedByIAL_ButNotApproved = 'La numerazione è gestita dallo IAL ma la transazione non è approvata e non verrà numerata';
LocalDictionary['it_IT'].NoSubsidiary_CantCheckIsValid = 'Subsidiary non valorizzata, impossibile determinare se la data è corretta';
LocalDictionary['it_IT'].NoSubsidiary_CantChangeCustoms = 'Subsidiary non valorizzata, impossibile determinare registri e sezionali custom disponibili';
LocalDictionary['it_IT'].NoSectionalTypeRecognized = 'Tipo sezionale non determinabile. Contattare assistenza';
LocalDictionary['it_IT'].NoSectionalType_CantCheckIsValid = 'Tipo sezionale non valorizzato, impossibile determinare se la data è corretta';
LocalDictionary['it_IT'].NoSectional_CantCheckIsValid = 'Sezionale non valorizzato, impossibile determinare se la data è corretta';
LocalDictionary['it_IT'].Sectional = 'Sezionali disponibili';
LocalDictionary['it_IT'].Register = 'Registri disponibili';
LocalDictionary['it_IT'].ChoosenGapIsSick = 'Il buco di numerazione scelto non è corretto per il sezionale determinato, la scelta del buco di numerazione verrà annullata. E\' possibile sceglie un altro buco di numerazione se desiderato';
LocalDictionary['it_IT'].ImpossibleDetermineSectional = 'Impossibile determinare tipo sezionale';
LocalDictionary['it_IT'].DefectForBootstrap = 'Questa funzionalità è al momento non disponibile. La ripristineremo non appena il defect sarà risolto da Netsuite. Nel frattempo, si prega di contattare il support.';

var Dictionary = {};

if(currentLanguage == "it_IT") {
    Dictionary = LocalDictionary['it_IT']
} else {
    Dictionary = LocalDictionary['other_Lang']
}

var NumberingRelatedFields = ['custbody_clu_il_sequence_numbersect','custbody_clu_il_sectional','custbody_clu_il_register','custbody_clu_il_subsectional_dim','custbody_clu_il_sequence_number'];

var fieldsWhichConcurrOnHelp = ['trandate','subsidiary','entity', 'shipcountry', 'billcountry',
    'custbody_clu_il_register', 'custbody_clu_il_sequence_numbersect', 'custbody_clu_il_subsectional_dim', 'nexus_country', 'entity_nexus_country',
    'custbody_clu_il_is_reverse_charge_tran', 'custbody_clu_il70', 'custbody_clu_il9', 'custbody_clu_il79', 'custbody_clu_il_vatpostonpreviousyear', 'custbody_clu_il_vatpostonpreviousmonth'];

// FUNZIONI GESTIONE MODALI UTENTE SERVIZI ON DEMAND
var DEL_ModaleGaps = function(){

    var DEL_ModaleGapHTML = '<div class="modal fade" data-backdrop="" id="exampleModalLong" tabindex="-1" role="dialog" aria-labelledby="exampleModalLongTitle" aria-hidden="true">\n' +
        '<div class="modal-dialog modal-dialog-centered" role="document">\n' +
        '<div class="modal-content" style="background-color: #d9dbde;"> <div class="modal-header">\n' +
        '<h5 class="modal-title">Modal title</h5>\n' +
        '<button type="button" class="close" data-dismiss="modal" aria-label="Close">\n' +
        '<span aria-hidden="true">&times;</span>\n' +
        '</button>\n' +
        '</div>\n' +
        '<div class="modal-body">-</div>\n' +
        '<div class="modal-footer">\n' +
        '<button type="button" id="bottoneCloseChoosenGap" class="btn btn-secondary" data-dismiss="modal">Close</button>\n' +
        '<button type="button" id="bottoneSaveChoosenGap" class="btn btn-primary">Use selected gap</button>\n' +
        '</div></div></div></div>\n'

    // custbody_clu_il_numbhelper_fs.parent per ridurre larghezza

    return DEL_ModaleGapHTML;
}
var DEL_ModaleCheckDate = function(){

    var DEL_ModaleGapHTML = '<div class="modal fade" data-backdrop="" id="modalCheckDate" tabindex="-1" role="dialog" aria-labelledby="modalCheckDateTitle" aria-hidden="true">\n' +
        '<div class="modal-dialog modal-dialog-centered" role="document">\n' +
        '<div class="modal-content" style="background-color: #d9dbde;"> <div class="modal-header">\n' +
        '<h5 class="modal-title">Modal title</h5>\n' +
        '<button type="button" class="close" data-dismiss="modal" aria-label="Close">\n' +
        '<span aria-hidden="true">&times;</span>\n' +
        '</button>\n' +
        '</div>\n' +
        '<div class="modal-body">-</div>\n' +
        '<div class="modal-footer">\n' +
        '<button type="button" id="bottoneCloseCheckDate" class="btn btn-secondary" data-dismiss="modal">Close</button>\n' +
        '</div></div></div></div>\n'

    // custbody_clu_il_numbhelper_fs.parent per ridurre larghezza

    return DEL_ModaleGapHTML;
}
var DEL_ModaleCustomRegister = function(){

    var DEL_ModaleCustomRegisterHTML = '<div class="modal fade" data-backdrop="" id="CustomRegister" tabindex="-1" role="dialog" aria-labelledby="CustomRegisterTitle" aria-hidden="true">\n' +
        '<div class="modal-dialog modal-dialog-centered" role="document">\n' +
        '<div class="modal-content" style="background-color: #d9dbde;"> <div class="modal-header">\n' +
        '<h5 class="modal-title">Modal title</h5>\n' +
        '<button type="button" class="close" data-dismiss="modal" aria-label="Close">\n' +
        '<span aria-hidden="true">&times;</span>\n' +
        '</button>\n' +
        '</div>\n' +
        '<div class="modal-body">-</div>\n' +
        '<div class="modal-footer">\n' +
        '<button type="button" id="bottoneCloseChoosenRegister" class="btn btn-secondary" data-dismiss="modal">Close</button>\n' +
        '<button type="button" id="bottoneSaveChoosenRegister" class="btn btn-primary">Set</button>\n' +
        '<button type="button" id="bottoneSaveChoosenRegisterAsDefault" class="btn btn-primary">Set as my default</button>\n' +
        '</div></div></div></div>\n';

    return DEL_ModaleCustomRegisterHTML;
};
var DEL_ModaleCustomSubSectional = function(){

    var DEL_ModaleCustomSubSectionalHTML = '<div class="modal fade" data-backdrop="" id="CustomSubSectional" tabindex="-1" role="dialog" aria-labelledby="CustomSubSectionalTitle" aria-hidden="true">\n' +
        '<div class="modal-dialog modal-dialog-centered" role="document">\n' +
        '<div class="modal-content" style="background-color: #d9dbde;"> <div class="modal-header">\n' +
        '<h5 class="modal-title">Modal title</h5>\n' +
        '<button type="button" class="close" data-dismiss="modal" aria-label="Close">\n' +
        '<span aria-hidden="true">&times;</span>\n' +
        '</button>\n' +
        '</div>\n' +
        '<div class="modal-body">-</div>\n' +
        '<div class="modal-footer">\n' +
        '<button type="button" id="bottoneCloseChoosenSubSectional" class="btn btn-secondary" data-dismiss="modal">Close</button>\n' +
        '<button type="button" id="bottoneSaveChoosenSubSectional" class="btn btn-primary">Set</button>\n' +
        '<button type="button" id="bottoneSaveChoosenSubSectionalAsDefault" class="btn btn-primary">Set as my default</button>\n' +
        '</div></div></div></div>\n';

    return DEL_ModaleCustomSubSectionalHTML;
};
// *********************

// ENTRY POINTS
var invAndCredUseTheSameSectional;
var checkDateIsValidOnSave;
var checkForNumberingGapInThisSectionalOnSave;
var CLU_IL_Numb_pageInit = function (type) {

    CLU_G_NSEventTypeSave = type;

    nlapiSetFieldDisabled('custbody_clu_il_register', true);
    nlapiSetFieldDisabled('custbody_clu_il_subsectional_dim', true);
    nlapiSetFieldDisabled('custbody_clu_il_sequence_numbersect', true);
    nlapiSetFieldDisabled('custbody_clu_il_sectional', true);
    nlapiSetFieldDisabled('custbody_il_vat_forcedocnumber', true);

    invAndCredUseTheSameSectional = (nlapiGetFieldValue('custpage_clu_il_invcredusethesamesectional') == 'T');
    checkDateIsValidOnSave = (nlapiGetFieldValue('custpage_clu_il_chechdateisvalidonsave') == 'T');
    checkForNumberingGapInThisSectionalOnSave = (nlapiGetFieldValue('custpage_clu_il_checknumberinggaponsave') == 'T');

    var shouldIRunFromTransactionSrv = shouldIRunStandAlone(nlapiGetFieldValue("custpage_il_should_revch_and_numbering_module_run"));
    if (!shouldIRunFromTransactionSrv) {
        _cLog("AUDIT  -  IAL_NumberingCLI CLU_IL_Numb_pageInit  -  Returning because IAL should not run");
        return;
    }

    if ((type == 'create' || type == 'copy')){
        nlapiSetFieldValue('custbody_clu_il_is_reverse_charge_tran',nlapiGetFieldValue('custbody_clu_il_is_reverse_charge_tran')=='T'?'T':'F')
        nlapiSetFieldValue('custbody_clu_il70',nlapiGetFieldValue('custbody_clu_il70')=='T'?'T':'F')
        nlapiSetFieldValue('custbody_clu_il9',nlapiGetFieldValue('custbody_clu_il9')=='T'?'T':'F')
        nlapiSetFieldValue('custbody_clu_il79',nlapiGetFieldValue('custbody_clu_il79')=='T'?'T':'F')
        nlapiSetFieldValue('custbody_clu_il_vatpostonpreviousyear',nlapiGetFieldValue('custbody_clu_il_vatpostonpreviousyear')=='T'?'T':'F')
        nlapiSetFieldValue('custbody_clu_il_vatpostonpreviousmonth',nlapiGetFieldValue('custbody_clu_il_vatpostonpreviousmonth')=='T'?'T':'F')

        if (type == 'copy'){
            if (nlapiGetFieldValue('custbody_clu_il_sequence_number_gap')){
                nlapiSetFieldValue('custbody_clu_il_sequence_number_gap', '')
            }
        }
    } else {
        if (type == 'edit') {
            PageInitSectional = nlapiGetFieldValue('custbody_clu_il_sectional');
            PageInitDate = nlapiGetFieldValue('trandate');
            PageInitApprovalState = nlapiGetFieldValue('approvalstatus');

            if (nlapiGetFieldValue('custbody_clu_il_sequence_number_gap')){
                nlapiSetFieldValue('custbody_clu_il_sequence_number_gap', '')
            }
        }
    }

    jQuery(document).ready(function () {
        var HelperDiv = jQuery("#CLU_uiMessageField");

        if (jQuery.cookie && jQuery.cookie("defaultSubSectional_" + nlapiGetContext().getUser())){
            CLU_choosenSubDimensionId = jQuery.cookie("defaultSubSectional_" + nlapiGetContext().getUser());
        } else {
            if (nlapiGetFieldValue('custbody_clu_il_subsectional_dim')){
                CLU_choosenSubDimensionId = nlapiGetFieldValue('custbody_clu_il_subsectional_dim');
            }
        }

        if (jQuery.cookie && jQuery.cookie("defaultRegister_" + nlapiGetContext().getUser())){
            CLU_choosenRegisterId = jQuery.cookie("defaultRegister_" + nlapiGetContext().getUser());
        } else {
            if (nlapiGetFieldValue('custbody_clu_il_register')){
                CLU_choosenRegisterId = nlapiGetFieldValue('custbody_clu_il_register');
            }
        }

        if (CLU_G_NSEventTypeSave == 'create' || CLU_G_NSEventTypeSave == 'copy' || CLU_G_NSEventTypeSave == 'edit') {
            if (Numbering2IsEnabled()){

                if (HelperDiv) {
                    HelperDiv.show();

                    HelperDiv.html(CLU_getHelperMessage());

                    jQuery("#DEL_checkDateIsValid").click(function(){
                        DEL_DetermineSectional();
                        DEL_CheckDate();
                    });
                    jQuery("#DEL_ChangeDate").click(function(){
                        DEL_DetermineSectional();
                        DEL_ChangeDateOrRecoverGap();
                    });
                    jQuery("#DEL_ChangeRegister").click(function(){
                        DEL_ChangeRegister();
                        DEL_DetermineSectional();
                    });
                    jQuery("#DEL_ChangeSubSectional").click(function(){
                        DEL_ChangeSubSectional();

                    });

                    // CONTINUARE DA QUI PER MOSTRARE BUCHI E/O SEZIONALI (reg sub)



                    //getGapsHelperAndSetOutsideAboveGapsNotice();
                }


            } else {
                if (HelperDiv){

                    HelperDiv.show();

                    HelperDiv.html(CLU_getHelperMessage());
                }
            }
        }
    });

};

var CLU_IL_Numb_Save = function (type) {

    if (!Numbering2IsEnabled()){
        return true;
    }

    var shouldIRunFromTransactionSrv = shouldIRunStandAlone(nlapiGetFieldValue("custpage_il_should_revch_and_numbering_module_run"));
    if (!shouldIRunFromTransactionSrv) {
        _cLog("AUDIT  -  IAL_NumberingCLI CLU_IL_Numb_Save  -  returning, IAL should not run in this context ");
        return true;
    }

    if (checkDateIsValidOnSave || checkForNumberingGapInThisSectionalOnSave){
        DEL_DetermineSectional();
    }

    var SectionalTypeId = nlapiGetFieldValue('custbody_clu_il_sequence_numbersect');
    var SectionalId = nlapiGetFieldValue('custbody_clu_il_sectional');
    var SubsidiaryId = nlapiGetFieldValue('subsidiary');
    var SequenceNumber = nlapiGetFieldValue('custbody_clu_il_sequence_number');
    var CurrentTranDate = nlapiGetFieldValue('trandate');
    var CurrentRecordGapSeqNumberId = nlapiGetFieldValue('custbody_clu_il_sequence_number_gap');

    var AllMandatoryFieldsAreFilled = true;
    // if (AllNumberginFieldMustBeFilled) {
    //     for (var iCountNumberingRelatedFields = 0; iCountNumberingRelatedFields < NumberingRelatedFields.length; iCountNumberingRelatedFields++){
    //         var current_fieldId = NumberingRelatedFields[iCountNumberingRelatedFields];
    //         if (current_fieldId != 'custbody_clu_il_sequence_number'){
    //             var currentValue = nlapiGetFieldValue(current_fieldId);
    //
    //             var currentFieldObj = nlapiGetField(current_fieldId);
    //             var currentFieldLabel = currentFieldObj.getLabel();
    //             if (!currentValue){
    //                 if (!_languageIsIT()){
    //                     alert('The field IAL -> Numbering -> ' + currentFieldLabel + ' is mandatory, fill it for save current transaction');
    //                 } else {
    //                     alert('Il field IAL -> Numbering -> ' + currentFieldLabel + ' è obbligatorio, compilarlo per salvare la transazione corrente');
    //                 }
    //
    //                 return false;
    //             }
    //         }
    //     }
    // }

    var SectionalIsTheSameAsOrigin = true;
    if (CLU_G_NSEventTypeSave) {
        if (CLU_G_NSEventTypeSave == 'edit' && SequenceNumber) {
            SectionalIsTheSameAsOrigin = false;
            DEL_DetermineSectional();
            var currentSectional = nlapiGetFieldValue('custbody_clu_il_sectional');

            if (PageInitSectional){
                if (PageInitSectional != currentSectional){
                    if (!_languageIsIT()){
                        var UserChoiceChangeSectional = confirm('Saving this transaction will change the sectional and create a numbering gap. Click OK to confirm sectional change or CANCEL for avoid it');
                    } else {
                        var UserChoiceChangeSectional = confirm('Salvare questa transactione cambierà il sezionale e creerà un buco di numerazione. Clicca OK per confermare il cambio di sezionale o CANCEL per annullare l\'operazione');
                    }

                    SectionalIsTheSameAsOrigin = UserChoiceChangeSectional;
                } else {
                    SectionalIsTheSameAsOrigin = true;
                }
            } else {
                SectionalIsTheSameAsOrigin = true;
            }
        }
    };

    var SolarYear = null;

    if (!CurrentTranDate){
        nlapiSetFieldValue('trandate', nlapiDateToString(new Date()))
        CurrentTranDate = nlapiGetFieldValue('trandate');
    }

    if (CurrentTranDate){
        SolarYear = nlapiStringToDate(CurrentTranDate).getFullYear();
    }

    var DateIsTheSameAsOrigin = true;
    var UserChoiceChangeDate = false;
    if (CLU_G_NSEventTypeSave && SectionalIsTheSameAsOrigin && SequenceNumber) {
        if (CLU_G_NSEventTypeSave == 'edit') {
            DateIsTheSameAsOrigin = false;
            var currentDate = nlapiGetFieldValue('trandate');

            if (PageInitDate){
                if (PageInitDate != currentDate){
                    if (!_languageIsIT()){
                        UserChoiceChangeDate = confirm('Saving this transaction with a different date could result in a numbering gap creation and new sequence number generation / gap recovering. Click OK to confirm or CANCEL for avoid it');
                    } else {
                        UserChoiceChangeDate = confirm('Salvare questa transactione con una data differente potrebbe generare un buco di numerazione e la creazione di un nuovo numero / o il recupero di un buco di numerazione. Clicca OK per confermare o CANCEL per annullare l\'operazione');
                    }

                    DateIsTheSameAsOrigin = UserChoiceChangeDate;
                } else {
                    DateIsTheSameAsOrigin = true;
                }
            } else {
                DateIsTheSameAsOrigin = true;
            }
        }
    };

    var DateIsValid = true;
    if (checkDateIsValidOnSave && !CurrentRecordGapSeqNumberId){
        var CheckDate = true;
        var TransactionDateIsCorrect = {};
        TransactionDateIsCorrect.isValid = true;

        var ApprovalState = nlapiGetFieldValue('approvalstatus'); //PageInitApprovalState

        // se ho un valore in approval state
        if (ApprovalState){
            if (parseInt(ApprovalState,10) != 2){// non è approvata
                CheckDate = false;
            }
        }

        if (CheckDate){
            TransactionDateIsCorrect = CheckTransactionDateIsCorrect_2018_09_Refactor(nlapiStringToDate(CurrentTranDate),SolarYear,SectionalTypeId,SectionalId,SubsidiaryId, SequenceNumber)
        }

        if (TransactionDateIsCorrect){
            if (TransactionDateIsCorrect.isValid) {
                DateIsValid = true;
            } else {
                alert(TransactionDateIsCorrect.message)
                DateIsValid = false;
            }
        }
    }

    // se è stato scelto un buco di numerazione bisogna controllare che lo stesso sia conforme al sezionale attuale
    var ChoosenGapIsValid = true;
    if (CurrentRecordGapSeqNumberId){
        ChoosenGapIsValid = false;
        var SavingSectionalId = nlapiGetFieldValue('custbody_clu_il_sectional');

        if (!SavingSectionalId){
            DEL_DetermineSectional();
        }

        if (GLOBAL_ChoosenGapSectional && SavingSectionalId){
            if (parseInt(GLOBAL_ChoosenGapSectional,10) != parseInt(SavingSectionalId,10)){
                alert(Dictionary.ChoosenGapIsSick)
                if (nlapiGetFieldValue('custbody_clu_il_sequence_number_gap')){
                    nlapiSetFieldValue('custbody_clu_il_sequence_number_gap', '');
                }
            } else {
                ChoosenGapIsValid = true;
            }
        } else {
            ChoosenGapIsValid = true;
        }
    } else {
        ChoosenGapIsValid = true;
    }

    var IWantToProceedAlsoIfThereAreGaps_ToBeRecovered = true;
    if (checkForNumberingGapInThisSectionalOnSave && DateIsValid && ChoosenGapIsValid){
        IWantToProceedAlsoIfThereAreGaps_ToBeRecovered = false;

        var SubsidiarySectionalDateGaps = getCLU_CachedGaps(SolarYear,  SectionalTypeId, SectionalId, SubsidiaryId, SolarYear)

        if (SubsidiarySectionalDateGaps.length > 0){
            IWantToProceedAlsoIfThereAreGaps_ToBeRecovered = confirm(Dictionary.availableGapsOutsideConfirm)
        } else {
            IWantToProceedAlsoIfThereAreGaps_ToBeRecovered = true;
        }
    }

    if (AllMandatoryFieldsAreFilled && SectionalIsTheSameAsOrigin && DateIsTheSameAsOrigin && DateIsValid && IWantToProceedAlsoIfThereAreGaps_ToBeRecovered && ChoosenGapIsValid) {
        return true;

    } else {
        return false;
    }


};

var CLU_IL_Numb_fieldChanged = function (type, fieldname) {

    var shouldIRunFromTransactionSrv = shouldIRunStandAlone(nlapiGetFieldValue("custpage_il_should_revch_and_numbering_module_run"));
    if (!shouldIRunFromTransactionSrv) {
        _cLog("AUDIT  -  IAL_NumberingCLI CLU_IL_Numb_fieldChanged  -  returning, IAL should not run in this context ");
        return;
    }

    if (fieldname == 'custbody_clu_il_register'){
        if (nlapiGetFieldValue('custbody_clu_il_register')){
            CLU_choosenRegisterId = nlapiGetFieldValue('custbody_clu_il_register')
        }

    }

    if (fieldname == 'custbody_clu_il_subsectional_dim'){
        if (nlapiGetFieldValue('custbody_clu_il_subsectional_dim')){
            CLU_choosenSubDimensionId = nlapiGetFieldValue('custbody_clu_il_subsectional_dim')
        }
    }

    if (fieldname == 'custbody_clu_il_numb_dateclone'){
        CLU_syncTransactionDate()
    }

};

var CLU_IL_Numb_PostSourcing = function (type, fieldname) {

    var shouldIRunFromTransactionSrv = shouldIRunStandAlone(nlapiGetFieldValue("custpage_il_should_revch_and_numbering_module_run"));
    if (!shouldIRunFromTransactionSrv) {
        _cLog("AUDIT  -  IAL_NumberingCLI CLU_IL_Numb_PostSourcing  -  returning, IAL should not run in this context ");
        return;
    }

};
// *********************

// ESTRAZIONE DATI FIELDS NUMBERING RELATED
var DEL_getCachedSubDimension = function(SubsidiaryId, RegisterId, SectionalTypeId){

    if (typeof CACHE['dimension'] == 'undefined'){
        CACHE['dimension'] = {};
    }

    if ((typeof CACHE['dimension'][SubsidiaryId + '_' + RegisterId + '_' + SectionalTypeId] == 'undefined') || !DEL_CacheIsEnabled) {
        var SubSectionalsFilters = [];

        if (isOW) {
            if (SubsidiaryId){
                SubSectionalsFilters.push(new nlobjSearchFilter('custrecord_clu_il_subsec_dim_avail_subs', null, 'is', SubsidiaryId));
            }
        }


        if (RegisterId){
            SubSectionalsFilters.push(new nlobjSearchFilter('custrecord_clu_il_subsec_dim_avail_regis', null, 'is', RegisterId));
        }

        if (SectionalTypeId){
            SubSectionalsFilters.push(new nlobjSearchFilter('custrecord_clu_il_subsec_dim_applytype', null, 'is', SectionalTypeId));
        }

        var SubSectionals = getResults({
            ssid: 'customsearch_clu_il_sectional_subdims',
            filters: SubSectionalsFilters
        });

        CACHE['dimension'][SubsidiaryId + '_' + RegisterId + '_' + RegisterId] = SubSectionals;
    }

    return CACHE['dimension'][SubsidiaryId + '_' + RegisterId + '_' + RegisterId];

};
var DEL_getCachedSectionals = function(SubsidiaryId, RegisterId, SectionalTypeId, SubSectionalId, TranYear){

    if (typeof CACHE['sectionals'] == 'undefined'){
        CACHE['sectionals'] = {};
    }

    if ((typeof CACHE['sectionals'][SubsidiaryId + '_' + RegisterId + '_' + SectionalTypeId + '_' + SubSectionalId + '_' + TranYear] == 'undefined') || !DEL_CacheIsEnabled) {

        var SectionalsFilters = [];
        if (isOW) {
            if (SubsidiaryId) {
                SectionalsFilters.push(new nlobjSearchFilter('custrecord_clu_il_sectionals_sub', null, 'is', SubsidiaryId));
            }
        }

        if (RegisterId) {
            SectionalsFilters.push(new nlobjSearchFilter('custrecord_clu_il_sectional_registers', null, 'is', RegisterId));
        }

        if (SectionalTypeId) {
            SectionalsFilters.push(new nlobjSearchFilter('custrecord_clu_il_sectionals_type', null, 'is', SectionalTypeId));
        }

        if (SubSectionalId) {
            SectionalsFilters.push(new nlobjSearchFilter('custrecord_clu_il_sectionals_subsect', null, 'is', SubSectionalId));
        }

        var TranYearNumber = 0;
        if (TranYear) {
            TranYearNumber = parseInt(TranYear,10)
            SectionalsFilters.push(new nlobjSearchFilter('custrecord_clu_il_sectionals_yearn', null, 'equalto', TranYearNumber));
        }

        var Sectionals = getResults({
            ssid: 'customsearch_clu_il_vat_sectionals',
            filters: SectionalsFilters
        });

        CACHE['sectionals'][SubsidiaryId + '_' + RegisterId + '_' + SectionalTypeId + '_' + SubSectionalId + '_' + TranYear] = Sectionals;
    }

    return CACHE['sectionals'][SubsidiaryId + '_' + RegisterId + '_' + SectionalTypeId + '_' + SubSectionalId + '_' + TranYear];
};
var DEL_getCachedRegisters = function(SubsidiaryId){

    var RegistersFilters = [];
    if (isOW) {
        RegistersFilters.push(new nlobjSearchFilter('custrecord_clu_il_vatregisters_subs', null, 'is', SubsidiaryId));
    }

    if (typeof CACHE['register'] == 'undefined'){
        CACHE['register'] = {};
    }

    if ((typeof CACHE['register'][SubsidiaryId] == 'undefined') || !DEL_CacheIsEnabled) {

        var Registers = getResults({
            ssid: 'customsearch_clu_il_vat_registers',
            filters: RegistersFilters
        });

        var SubsidiariesRegisters = [];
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

        var Registers_GrpBySubsidiaryId = _.groupBy(SubsidiariesRegisters, function (SubsidiariesRegister) {
            return SubsidiariesRegister.subsidiaryId;
        });

        CACHE['register'][SubsidiaryId] = Registers_GrpBySubsidiaryId[SubsidiaryId]
    }

    return CACHE['register'][SubsidiaryId];

};
// *********************

// GESTIONE CLICK UTENTE PER GESTIONE SEZIONALI CUSTOM
var DEL_ChangeSubSectional = function(){

    jQuery('#CustomSubSectional').on('show.bs.modal', function (event) {
        var modal = jQuery(this);
        var InnerHTMLAvailableRegistersSectionals = '';

        var SubsidiaryId = nlapiGetFieldValue('subsidiary');
        var SubsectionalRegistersMatrix_GrpByIdRegister = null;

        if (SubsidiaryId) {

            var RegisterId = nlapiGetFieldValue('custbody_clu_il_register');
            var SectionalTypeId = nlapiGetFieldValue('custbody_clu_il_sequence_numbersect');

            if (!SectionalTypeId){
                CLU_setSectionalType()
                SectionalTypeId = nlapiGetFieldValue('custbody_clu_il_sequence_numbersect');
            }

            if (!RegisterId){
                CLU_setRegister()
                RegisterId = nlapiGetFieldValue('custbody_clu_il_register');
            }

            if (SectionalTypeId && RegisterId) {
                var SubSectionals = DEL_getCachedSubDimension(SubsidiaryId, RegisterId, SectionalTypeId);

                var SubsectionalRegistersMatrix = [];

                for(var iCountSubSectionals = 0; iCountSubSectionals < SubSectionals.length; iCountSubSectionals++){
                    var CurrentSectional = SubSectionals[iCountSubSectionals];
                    var CurrentSectionalRegisters = getValuesArrayFromMultiselectString(CurrentSectional.custrecord_clu_il_subsec_dim_avail_regis);

                    for(var iCountAvailableSectionals = 0; iCountAvailableSectionals < CurrentSectionalRegisters.length; iCountAvailableSectionals++){
                        CurrentSectional.idRegister = CurrentSectionalRegisters[iCountAvailableSectionals];
                        SubsectionalRegistersMatrix.push(CurrentSectional);

                    }
                }

                SubsectionalRegistersMatrix_GrpByIdRegister = _.groupBy(SubsectionalRegistersMatrix, 'idRegister');

                if (SubSectionals && SubSectionals.length > 0) {
                    InnerHTMLAvailableRegistersSectionals += '</br><b><h5>' + Dictionary.Sectional + '</h5></b></br>';

                    for (var iCountSectionals=0; iCountSectionals < SubSectionals.length; iCountSectionals++){
                        var currentSectional = SubSectionals[iCountSectionals];

                        var isChecked = '';
                        if (CLU_choosenSubDimensionId){
                            if (parseInt(CLU_choosenSubDimensionId,10) == parseInt(currentSectional.id,10)){
                                isChecked = 'checked'
                            }
                        } else {
                            if (currentSectional.name.toLowerCase() == 'default'){
                                isChecked = 'checked'
                            }
                        }

                        InnerHTMLAvailableRegistersSectionals +='<div class="form-check">\n' +
                            '<label class="form-check-label">\n' +
                            '<input type="radio" value="'+currentSectional.id+'" '+isChecked+' class="form-check-input" name="optradioSectionalSelected">'+currentSectional.name+'('+currentSectional.id+')\n' +
                            '</label>\n' +
                            '</div>\n'
                    }
                }
            }
            else {

                InnerHTMLAvailableRegistersSectionals += Dictionary.NoSectionalTypeRecognized;

            }

        } else {

            InnerHTMLAvailableRegistersSectionals += Dictionary.NoSubsidiary_CantChangeCustoms;

        }

        jQuery('#bottoneSaveChoosenSubSectional').click( function(evnt){
            var ValueOfSubSectionalSelected = jQuery('input[name=optradioSectionalSelected]:checked').val();

            if (ValueOfSubSectionalSelected && (nlapiGetFieldValue('custbody_clu_il_subsectional_dim')!=ValueOfSubSectionalSelected)){
                nlapiSetFieldValue('custbody_clu_il_subsectional_dim', ValueOfSubSectionalSelected);

                if (nlapiGetFieldValue('custbody_clu_il_sequence_number_gap')){
                    nlapiSetFieldValue('custbody_clu_il_sequence_number_gap', '');
                }
            }

            DEL_DetermineSectional();

            jQuery('#CustomSubSectional').modal('hide');

        });

        jQuery('#bottoneSaveChoosenSubSectionalAsDefault').click( function(evnt){
            var ValueOfSubSectionalSelected = jQuery('input[name=optradioSectionalSelected]:checked').val();

            if (ValueOfSubSectionalSelected && (nlapiGetFieldValue('custbody_clu_il_subsectional_dim')!=ValueOfSubSectionalSelected)){
                nlapiSetFieldValue('custbody_clu_il_subsectional_dim', ValueOfSubSectionalSelected);

                if (jQuery.cookie){
                    jQuery.cookie("defaultSubSectional_" + nlapiGetContext().getUser(), ValueOfSubSectionalSelected);
                }


                if (nlapiGetFieldValue('custbody_clu_il_sequence_number_gap')){
                    nlapiSetFieldValue('custbody_clu_il_sequence_number_gap', '');
                }
            }

            DEL_DetermineSectional();

            jQuery('#CustomSubSectional').modal('hide');

        });

        modal.find('.modal-title').text(Dictionary.ChooseCustomSubTitle);
        modal.find('.modal-body').html(InnerHTMLAvailableRegistersSectionals);

    });

    if (jQuery('#CustomSubSectional').modal){
        jQuery('#CustomSubSectional').modal('show');
    } else {
        alert('CustomSubSectional: ' + Dictionary.DefectForBootstrap);
    }


}
var DEL_ChangeRegister = function(){
    // Open Modal
    jQuery('#CustomRegister').on('show.bs.modal', function (event) {

        var modal = jQuery(this);
        var InnerHTMLAvailableRegisters = '';

        var SubsidiaryId = nlapiGetFieldValue('subsidiary');

        if (SubsidiaryId) {

            var Registers = DEL_getCachedRegisters(SubsidiaryId);

            if (Registers && Registers.length > 0){

                InnerHTMLAvailableRegisters += '<b><h5>' + Dictionary.Register + '</h5></b></br>'

                for (var iCountRegisters=0; iCountRegisters < Registers.length; iCountRegisters++){
                    var currentRegister = Registers[iCountRegisters];

                    var isChecked = '';
                    if (CLU_choosenRegisterId){
                        if (parseInt(CLU_choosenRegisterId,10) == parseInt(currentRegister.id,10)){
                            isChecked = 'checked'
                        }
                    } else {
                        if (currentRegister.name.toLowerCase() == 'default'){
                            isChecked = 'checked'
                        }
                    }

                    InnerHTMLAvailableRegisters +='<div class="form-check">\n' +
                        '<label class="form-check-label">\n' +
                        '<input type="radio" value="'+currentRegister.id+'" '+isChecked+' class="form-check-input" name="optradioRegisterSelected">'+currentRegister.name+'('+currentRegister.id+')\n' +
                        '</label>\n' +
                        '</div>\n'
                }


            }

            var RegisterId = nlapiGetFieldValue('custbody_clu_il_register');
        } else {
            InnerHTMLAvailableRegisters += Dictionary.NoSubsidiary_CantChangeCustoms;
        }

        jQuery('#bottoneSaveChoosenRegister').click( function(evnt){
            var ValueOfRegisterSelected = jQuery('input[name=optradioRegisterSelected]:checked').val();

            if (ValueOfRegisterSelected && (nlapiGetFieldValue('custbody_clu_il_register')!=ValueOfRegisterSelected)){
                nlapiSetFieldValue('custbody_clu_il_register', ValueOfRegisterSelected);

                if (nlapiGetFieldValue('custbody_clu_il_sequence_number_gap')){
                    nlapiSetFieldValue('custbody_clu_il_sequence_number_gap', '');
                }
            }

            DEL_DetermineSectional();

            jQuery('#CustomRegister').modal('hide');

        });

        jQuery('#bottoneSaveChoosenRegisterAsDefault').click( function(evnt){
            var ValueOfRegisterSelected = jQuery('input[name=optradioRegisterSelected]:checked').val();

            if (ValueOfRegisterSelected && (nlapiGetFieldValue('custbody_clu_il_register')!=ValueOfRegisterSelected)){
                nlapiSetFieldValue('custbody_clu_il_register', ValueOfRegisterSelected);

                if (jQuery.cookie){
                    jQuery.cookie("defaultRegister_" + nlapiGetContext().getUser(), ValueOfRegisterSelected);
                }



                if (nlapiGetFieldValue('custbody_clu_il_sequence_number_gap')){
                    nlapiSetFieldValue('custbody_clu_il_sequence_number_gap', '');
                }

            }

            DEL_DetermineSectional();

            jQuery('#CustomRegister').modal('hide');

        });

        modal.find('.modal-title').text(Dictionary.ChooseCustomTitle);
        modal.find('.modal-body').html(InnerHTMLAvailableRegisters);

    });

    if (jQuery('#CustomRegister').modal){
        jQuery('#CustomRegister').modal('show');
    }else {
        alert('CustomRegister: ' + Dictionary.DefectForBootstrap);
    }


}
// *********************

// DATE RELATED FUNCTIONS
var CLU_syncTransactionDate = function(){

    if (nlapiGetFieldValue('custbody_clu_il_numb_dateclone') && (nlapiGetFieldValue('custbody_clu_il_numb_dateclone') != nlapiGetFieldValue('trandate'))){

        nlapiSetFieldValue('trandate', nlapiGetFieldValue('custbody_clu_il_numb_dateclone'));

    }
};
var CLU_syncTransactionCloneDate = function(){

    if (nlapiGetFieldValue('trandate') && (nlapiGetFieldValue('trandate') != nlapiGetFieldValue('custbody_clu_il_numb_dateclone'))){

        nlapiSetFieldValue('custbody_clu_il_numb_dateclone', nlapiGetFieldValue('trandate'));
    }
};
var CLU_syncTransactionYear = function(){

    var dateValue = nlapiGetFieldValue('trandate');

    if (dateValue){

        var currentDate = nlapiStringToDate(dateValue);
        var currentDateYear = currentDate.getFullYear();

        if (nlapiGetFieldValue('custbody_clu_il_tranyear') != currentDateYear){
            nlapiSetFieldValue('custbody_clu_il_tranyear', currentDateYear)
        }

    }
};
var CLU_syncPreviousYearVat = function(){
    var VatEffectiveDateValue = nlapiGetFieldValue('custbody_clu_il_vateffectivedate');
    var dateValue = nlapiGetFieldValue('trandate');

    if (VatEffectiveDateValue && dateValue){
        var currentDate = nlapiStringToDate(dateValue);
        var currentDateYear = currentDate.getFullYear();

        var currentVatEffectiveDate = nlapiStringToDate(VatEffectiveDateValue);
        var currentVatEffectiveDateYear = currentVatEffectiveDate.getFullYear();

        if (currentVatEffectiveDateYear < currentDateYear){
            nlapiSetFieldValue('custbody_clu_il_vatpostonpreviousyear','T');
        } else {
            nlapiSetFieldValue('custbody_clu_il_vatpostonpreviousyear','F');
        }
    } else {
        nlapiSetFieldValue('custbody_clu_il_vatpostonpreviousyear','F');
    }
};
// *********************

// SETTER DEI FIELDS NUMBERING RELATED

var DEL_DetermineSectional = function(){
    // Determine Sectional

    if (nlapiGetFieldValue('subsidiary')) {
        CLU_setRegister()
        CLU_setSectionalType()

        if (nlapiGetFieldValue('custbody_clu_il_register') &&  nlapiGetFieldValue('custbody_clu_il_sequence_numbersect')) {
            CLU_setSubDimension()
        }

        if (nlapiGetFieldValue('custbody_clu_il_subsectional_dim') && nlapiGetFieldValue('custbody_clu_il_register') && nlapiGetFieldValue('custbody_clu_il_sequence_numbersect')) {
            CLU_setSectional()
        }
    }


};

var EltInvoiceUseTheSameSectionalOfInvoice = function(tranDate) {
    var EltInvoiceUseTheSameSectionalOfInvoice = false;
    if (tranDate){
        if (tranDate.getFullYear() >= 2019){
            EltInvoiceUseTheSameSectionalOfInvoice = true;
        }
    }

    return EltInvoiceUseTheSameSectionalOfInvoice;
}

var CLU_setSectionalType = function(){

    CLU_syncPreviousYearVat()


    var SectionalTypeFilters = [];

    if (invAndCredUseTheSameSectional){
        SectionalTypeFilters.push(new nlobjSearchFilter('internalid', null, 'noneof', [1, 2]));
        SectionalTypeFilters.push(new nlobjSearchFilter('internalid', null, 'noneof', [3, 4]));
    } else {
        SectionalTypeFilters.push(new nlobjSearchFilter('internalid', null, 'noneof', [21]));
        SectionalTypeFilters.push(new nlobjSearchFilter('internalid', null, 'noneof', [22]));
    }

    // TODO_ParametricEInvoice
    // se l'anno è disponibile e maggiore di 2018, applicare algoritmo corrente, altrimenti, ripristinare quello
    // precedente al refactoring
    var tranType = nlapiGetFieldValue('type'); // used
    var isShippingInvoice = nlapiGetFieldValue('custbody_clu_il9')=='T'?true:false; // used

    var EInvoiceUseTheSameSectionalOfInvoice = false;

    var TranDateString = nlapiGetFieldValue('trandate');
    if (TranDateString){
        var TransactionDate = nlapiStringToDate(TranDateString);
        EInvoiceUseTheSameSectionalOfInvoice = EltInvoiceUseTheSameSectionalOfInvoice(TransactionDate);
    }

    if(EInvoiceUseTheSameSectionalOfInvoice){
        var isETransaction = false//nlapiGetFieldValue('custbody_clu_il70')=='T'?true:false; // used
    } else {
        var isETransaction = nlapiGetFieldValue('custbody_clu_il70')=='T'?true:false; // used
    }


    var isPreviousYearVat = nlapiGetFieldValue('custbody_clu_il_vatpostonpreviousyear')=='T'?true:false; // used
    var isPreviousMonthVat = nlapiGetFieldValue('custbody_clu_il_vatpostonpreviousmonth') == 'T'?true:false;
    var isRchTransaction = nlapiGetFieldValue('custbody_clu_il_is_reverse_charge_tran')=='T'?true:false; // used
    //var isSuspendedVat = false;
    var billingcountry = nlapiGetFieldValue('billcountry'); // used
    var shippingcountry = nlapiGetFieldValue('shipcountry'); // used

    if (tranType){
        SectionalTypeFilters.push(new nlobjSearchFilter('custrecord_clu_il_secttype_trantypes_clo', null, 'contains', '"nsTypeId":"'+tranType+'"'));
    }

    if (isRchTransaction){
        SectionalTypeFilters.push(new nlobjSearchFilter('custrecord_clu_il_secttype_applyrch', null, 'is', 'T'));
    } else {
        SectionalTypeFilters.push(new nlobjSearchFilter('custrecord_clu_il_secttype_applyrch', null, 'is', 'F'));
    }

    if (isPreviousYearVat){
        SectionalTypeFilters.push(new nlobjSearchFilter('custrecord_clu_il_secttype_prevyearvat', null, 'is', 'T'));
    } else {
        SectionalTypeFilters.push(new nlobjSearchFilter('custrecord_clu_il_secttype_prevyearvat', null, 'is', 'F'));
    }

    if (isPreviousMonthVat){
        SectionalTypeFilters.push(new nlobjSearchFilter('custrecord_clu_il_secttype_prevmonthvat', null, 'is', 'T'));
    } else {
        SectionalTypeFilters.push(new nlobjSearchFilter('custrecord_clu_il_secttype_prevmonthvat', null, 'is', 'F'));
    }

    // TODO_AR fino ad oggi questa gestione superficiale non ha dato problemi
    // ma in caso di billing country / shipping country vuote potrebbe portare ad errori
    // assolutamente da chiarire e da testare i valori di nexus_country e entity_nexus_country

    var entity_nexus_country = nlapiGetFieldValue('entity_nexus_country');
    var nexus_country = nlapiGetFieldValue('nexus_country');

    if (!billingcountry){
        billingcountry = entity_nexus_country; //
    }

    if (!shippingcountry){
        shippingcountry = entity_nexus_country; //
    }

    if (!billingcountry){
        billingcountry = nexus_country; //
    }

    if (!shippingcountry){
        shippingcountry = nexus_country; //
    }

    if (!billingcountry){
        billingcountry = 'IT'
    }

    if (!shippingcountry){
        shippingcountry = 'IT'
    }

    // ripetuto stesso comportamento di prima che:
    // in caso di item ship, modificava hash di riconoscimento sezionale togliendo i casi di electronic invoicing
    // in caso di non item ship (tutte le altre transazioni) modificava hash di riconoscimento sezionale togliendo i casi di shipping invoice
    //      (che poi sarebbero DDT e non fatture accompagnatorie)
    if (tranType == 'itemship'){
        if (isShippingInvoice){
            SectionalTypeFilters.push(new nlobjSearchFilter('custrecord_clu_il_secttype_shippinginv', null, 'is', 'T'));
        } else {
            SectionalTypeFilters.push(new nlobjSearchFilter('custrecord_clu_il_secttype_shippinginv', null, 'is', 'F'));
        }
    } else {
        if (isETransaction){
            SectionalTypeFilters.push(new nlobjSearchFilter('custrecord_clu_il_secttype_einvoice', null, 'is', 'T'));
        } else {
            SectionalTypeFilters.push(new nlobjSearchFilter('custrecord_clu_il_secttype_einvoice', null, 'is', 'F'));
        }
    }

    var RealSectionalTypes = getResults({
        ssid: 'customsearch_clu_il_sequence_number_sect',
        filters: SectionalTypeFilters
    });

    var RealSectionalTypes_IndexedById = _.indexBy(RealSectionalTypes, 'id');

    var SectionalId = null;
    var AvailableCountries_String = null;
    var accountingFlow_Text = null;
    var AvailableCountries = null;
    if (RealSectionalTypes.length > 1){

        var NSCountriesCodes = [];
        if (!NSCountriesCodesCache) {
            NSCountriesCodesCache = getResults({
                ssid: 'customsearch_clu_il_fw_nscountrycodes'
            });
        }

        var NSCountriesCodes_indexBy = _.indexBy(NSCountriesCodesCache, function (NSCountriesCode) {
            return NSCountriesCode.custrecord_clu_fw10_1;
        });


        var foundSectionalId = false
        _.each(RealSectionalTypes, function(RealSectionalType){

            if (!foundSectionalId){
                AvailableCountries_String = RealSectionalType.CUSTRECORD_CLU_IL_SECTTYPE_RCH_TYPE_custrecord_clu_il_rchtype_allowedcountry;
                accountingFlow_Text = RealSectionalType.custrecord_clu_il_secttype_flow_text;
                AvailableCountries = getValuesArrayFromMultiselectString(AvailableCountries_String);

                _.each(AvailableCountries, function(AvailableCountry){

                    if (!foundSectionalId){
                        var NSCountryCodeId = NSCountriesCodes_indexBy[AvailableCountry];

                        if (NSCountryCodeId){
                            // implementare qui il miglioramento di riconoscimento su AP / AR

                            var NSCountryISOCode = NSCountryCodeId.custrecord_clu_fw10_2;

                            if (accountingFlow_Text == 'AP'){
                                if (billingcountry == NSCountryISOCode){
                                    foundSectionalId = true;
                                    SectionalId = RealSectionalType.id;
                                }
                            } else {
                                if (shippingcountry == NSCountryISOCode){
                                    foundSectionalId = true;
                                    SectionalId = RealSectionalType.id;
                                }
                            }
                        }
                    }

                });
            }

        });


    } else {
        if (RealSectionalTypes.length == 1){
            SectionalId = RealSectionalTypes[0].id;
        }

    }

    if (!SectionalId){
        alert(Dictionary.ImpossibleDetermineSectional)
    } else {

        GLOBAL_NumberingIsManagedByIAL = (RealSectionalTypes_IndexedById[SectionalId].custrecord_clu_il_secttype_numberedbyial == 'T');

        console.error('GET sectional type custbody_clu_il_sequence_numbersect: ' + nlapiGetFieldValue('custbody_clu_il_sequence_numbersect'));
        console.error('GET sectional type SectionalId: ' + SectionalId);
        if (SectionalId && (nlapiGetFieldValue('custbody_clu_il_sequence_numbersect') != SectionalId)){
            nlapiSetFieldValue('custbody_clu_il_sequence_numbersect',SectionalId);
            console.error('Going to set sectional type: ' + SectionalId);
        }
    }
};
var CLU_setRegister = function(){

    var SubsidiaryId = nlapiGetFieldValue('subsidiary');

    if (SubsidiaryId) {

        var Registers = DEL_getCachedRegisters(SubsidiaryId);

        if (Registers && Registers.length > 0){
            var DefaultRegisterId = CLU_getVatRelatedDefault(Registers, CLU_choosenRegisterId);

            if (DefaultRegisterId && (nlapiGetFieldValue('custbody_clu_il_register') != DefaultRegisterId)){
                nlapiSetFieldValue('custbody_clu_il_register',DefaultRegisterId)
            }
        }

    }


};
var CLU_setSectional = function(){

    CLU_syncTransactionYear();

    var SubsidiaryId = nlapiGetFieldValue('subsidiary');
    var RegisterId = nlapiGetFieldValue('custbody_clu_il_register');
    var SectionalTypeId = nlapiGetFieldValue('custbody_clu_il_sequence_numbersect');
    var SubSectionalId = nlapiGetFieldValue('custbody_clu_il_subsectional_dim');
    var TranYear = nlapiGetFieldValue('custbody_clu_il_tranyear');

    if (SubsidiaryId && RegisterId && SectionalTypeId && SubSectionalId && TranYear){

        var Sectionals = DEL_getCachedSectionals(SubsidiaryId, RegisterId, SectionalTypeId, SubSectionalId, TranYear);

        if (Sectionals && Sectionals.length){
            var DefaultSectionalId = CLU_getVatRelatedDefault(Sectionals);

            if (DefaultSectionalId && (nlapiGetFieldValue('custbody_clu_il_sectional') != DefaultSectionalId)){
                nlapiSetFieldValue('custbody_clu_il_sectional',DefaultSectionalId)

                if (nlapiGetFieldValue('custbody_clu_il_sequence_number_gap')){
                    nlapiSetFieldValue('custbody_clu_il_sequence_number_gap', '');
                }
            }

        }
    }

};
var CLU_setSubDimension = function(){

    var SubsidiaryId = nlapiGetFieldValue('subsidiary');
    var RegisterId = nlapiGetFieldValue('custbody_clu_il_register');
    var SectionalTypeId = nlapiGetFieldValue('custbody_clu_il_sequence_numbersect');
    var currentSectional = nlapiGetFieldValue('custbody_clu_il_sectional');
    var currentSubSectional = nlapiGetFieldValue('custbody_clu_il_subsectional_dim');

    var AccessKey = SubsidiaryId + '_' + RegisterId + '_' + SectionalTypeId;

    var SubSectionals = DEL_getCachedSubDimension(SubsidiaryId, RegisterId, SectionalTypeId);

    if (SubSectionals && SubSectionals.length > 0){
        var DefaultSubSectionalId = CLU_getVatRelatedDefault(SubSectionals, CLU_choosenSubDimensionId);

        if (DefaultSubSectionalId && (nlapiGetFieldValue('custbody_clu_il_subsectional_dim') != DefaultSubSectionalId)){
            nlapiSetFieldValue('custbody_clu_il_subsectional_dim',DefaultSubSectionalId)
        }
    }


};

var CLU_getVatRelatedDefault = function(Items, selectedId){

    var defaultId = null;
    var lastId = null;

    if (Items.length > 1){

        for (var iCountItems = 0; iCountItems < Items.length; iCountItems++){
            lastId = Items[iCountItems].id;

            if (selectedId == Items[iCountItems].id){
                defaultId = Items[iCountItems].id;
                break;
            }

            if (Items[iCountItems].isDefault || (Items[iCountItems].name == 'Default')){
                defaultId = Items[iCountItems].id;
            }
        }
    } else {
        defaultId = Items[0].id;
    }

    if (!defaultId){
        defaultId = lastId;
    }

    return defaultId;
};
// *********************

// IAL SHOULD RUN RELATED FUNCTIONS
var allowedTranTypes = [
    'invoice',
    'creditmemo',
    'vendorbill',
    'vendorcredit',
    'itemfulfillment',
    'cashrefund',
    'cashsale'
];
var Numbering2IsEnabled = function(){

    var dateValue = nlapiGetFieldValue('trandate');

    var recType = nlapiGetRecordType()

    if (!recType){
        return false;
    }

    if (allowedTranTypes.indexOf(recType) < 0){
        return false;
    }

    if (dateValue){
        var currentDate = nlapiStringToDate(dateValue);

        if (currentDate){
            var currentDateYear = currentDate.getFullYear();

            if (currentDateYear >= 2018){
                return true;
            } else {
                return false;
            }

        } else {
            return false;
        }

    } else {
        return false;
    }
};
var shouldIRunStandAlone = function(value){

    if (UseStandAloneShouldRun){
        return true
    } else {
        return (value == "T")
    }

    //
};
var _shouldIRunByDate = function(version, tranDate){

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
};
// *********************


// FUNZIONI GAP RELATED
var CLU_CachedGaps = null;
var CLU_CachedGapsYear = null;
var CLU_CachedGapsSectional = null;
var getCLU_CachedGaps = function(SolarYear, SectionalTypeId, SectionalId, Subsidiary, TransactionYear){

    if (!CLU_CachedGaps || !DEL_CacheIsEnabled){
        CLU_CachedGaps = _extractSubsidiarySectionalGaps(SolarYear,null,SectionalId,Subsidiary, null, TransactionYear, true);

    } else {
        if ((TransactionYear != CLU_CachedGapsYear) || (SectionalId != CLU_CachedGapsSectional) || !DEL_CacheIsEnabled){
            CLU_CachedGaps = _extractSubsidiarySectionalGaps(SolarYear,null,SectionalId,Subsidiary, null, TransactionYear, true);
        }
    }
    CLU_CachedGapsYear = TransactionYear
    CLU_CachedGapsSectional = SectionalId
    return CLU_CachedGaps
}
var DEL_ChangeDateOrRecoverGap = function(){
    // Open Modal
    jQuery('#exampleModalLong').on('show.bs.modal', function (event) {


        var ShowGaps = false;
        var HelperMessage = '';

        var SequenceNumber = nlapiGetFieldValue('custbody_clu_il_sequence_number');

        var CurrentTranDate = nlapiGetFieldValue('trandate');
        var SolarYear = null;

        if (!CurrentTranDate){
            nlapiSetFieldValue('trandate', nlapiDateToString(new Date()))
            CurrentTranDate = nlapiGetFieldValue('trandate');
        }

        SolarYear = nlapiStringToDate(CurrentTranDate).getFullYear();

        if (!CurrentTranDate || !SolarYear || ! nlapiGetFieldValue('custbody_clu_il_sequence_numbersect') || !nlapiGetFieldValue('custbody_clu_il_sectional') || !nlapiGetFieldValue('subsidiary') || nlapiGetFieldValue('custbody_clu_il_sequence_number_gap')){
            ShowGaps = false;
        } else {

            var SubsidiarySectionalDateGaps = getCLU_CachedGaps(SolarYear,  nlapiGetFieldValue('custbody_clu_il_sequence_numbersect'), nlapiGetFieldValue('custbody_clu_il_sectional'), nlapiGetFieldValue('subsidiary'), nlapiStringToDate(CurrentTranDate).getFullYear())

            if (SubsidiarySectionalDateGaps.length > 0){
                ShowGaps = true;
                AvailableGapMap = _.indexBy(SubsidiarySectionalDateGaps, 'id')
            }
        }

        var modal = jQuery(this);

        jQuery('#bottoneSaveChoosenGap').show();
        if (ShowGaps){

            var InnerHTMLAvailableGaps = '';
            for (var CountGaps = 0; CountGaps < SubsidiarySectionalDateGaps.length; CountGaps++){
                var currentGap = SubsidiarySectionalDateGaps[CountGaps];

                var isChecked = '';
                if (CountGaps == 0){
                    isChecked='checked';
                }

                //var GapName = currentGap.name;
                var GapName = currentGap.custrecord_il_seqnumb_date + ' - ' + currentGap.custrecord_il_seqnumb_label;

                InnerHTMLAvailableGaps += '<div class="form-check">\n' +
                    '<label class="form-check-label">\n' +
                    '<input type="radio" value="'+currentGap.id+'" '+isChecked+' class="form-check-input" name="optradioGapSelected">'+GapName+'\n' +
                    '</label>\n' +
                    '</div>\n'
            }

            modal.find('.modal-title').text(Dictionary.DateGapRecoverDate);
            modal.find('.modal-body').html(InnerHTMLAvailableGaps);

            jQuery('#bottoneSaveChoosenGap').click( function(evnt){
                var ValueOfGapSelected = jQuery('input[name=optradioGapSelected]:checked').val();

                jQuery('#exampleModalLong').modal('hide');

                var GapDetails = AvailableGapMap[ValueOfGapSelected];

                if (ValueOfGapSelected){
                    if (GapDetails){
                        // {
                        //      STRUTTURA BUCO NUMERAZIONE
                        //     "custrecord_il_seqnumb_subsidiary": "31",
                        //     "custrecord_il_seqnumb_subsidiary_text": "HEADQUARTERS - UK : [IL] Reverse Charge",
                        //     "custrecord_il_seqnumb_fiscalyear": "2018",
                        //     "custrecord_il_seqnumb_trantype": "",
                        //     "custrecord_il_seqnumb_sectional": "1",
                        //     "custrecord_il_seqnumb_sectional_text": "Invoices",
                        //     "custrecord_il_seqnumb_real_sectional": "737",
                        //     "custrecord_il_seqnumb_real_sectional_text": "Default",
                        //     "custrecord_il_seqnumb_date": "18/9/2018",
                        //     "externalid": "31_737_IL_REVCH01/2018/5876",
                        //     "externalid_text": "31_737_IL_REVCH01/2018/5876",
                        //     "custrecord_il_seqnumb_label": "IL_REVCH01/2018/5876",
                        //     "custrecord_il_seqnumb_transaction": "",
                        //     "custrecord_il_seqnumb_transaction_text": " ",
                        //     "custrecord_il_seqnumb_counter": "5876",
                        //     "name": "18/9/2018 IL_REVCH01/2018/5876",
                        //     "custrecord_il_seqnumb_isanerror": "F",
                        //     "custrecord_il_seqnumb_usable": "T",
                        //     "custrecord_il_seqnumb_is_hole": "T",
                        //     "created": "18/9/2018 18:25",
                        //     "lastmodified": "25/9/2018 11:21",
                        //     "recordType": "customrecord_il_seqnumb",
                        //     "id": "83614"
                        // }

                        var GapDateString = GapDetails.custrecord_il_seqnumb_date;
                        var GapDate = nlapiStringToDate(GapDetails.custrecord_il_seqnumb_date);
                        var GapId = GapDetails.id;


                        if ((GapDate) && (GapId)){
                            nlapiSetFieldValue('trandate', nlapiDateToString(GapDate));
                            nlapiSetFieldValue('custbody_clu_il_sequence_number_gap', GapId);
                            GLOBAL_ChoosenGapSectional = GapDetails.custrecord_il_seqnumb_real_sectional;
                        }
                    }
                }
            });

        } else {
            modal.find('.modal-title').text(Dictionary.DateGapRecoverDate);

            if (nlapiGetFieldValue('custbody_clu_il_sequence_number_gap')){
                modal.find('.modal-body').html(Dictionary.YouChoosenAGap);
            } else {
                modal.find('.modal-body').html(Dictionary.noGapsAvailable);
            }

            // modal.find('.modal-body').html(Dictionary.noGapsAvailable);

            jQuery('#bottoneSaveChoosenGap').hide();
        }


    });

    if (jQuery('#exampleModalLong').modal){
        jQuery('#exampleModalLong').modal('show');
    }else {
        alert('exampleModalLong: ' + Dictionary.DefectForBootstrap);
    }

};
var CLU_getHelperMessage = function(){

    var HelperMessage = '';

    if (!nlapiGetFieldValue('trandate')){
        HelperMessage = Dictionary.selectTrandate;
    } else {

        if (!Numbering2IsEnabled()){
            HelperMessage = Dictionary.NotAvailableBefore2018;
        } else {
            if (!nlapiGetFieldValue('subsidiary')){
                if (!nlapiGetFieldValue('entity')){
                    HelperMessage = Dictionary.selectEntity;
                } else {
                    HelperMessage = Dictionary.selectSubsidiary;
                }
            } else {


                console.warn('checkDateIsValidOnSave: ' + checkDateIsValidOnSave);
                if (checkDateIsValidOnSave){
                    HelperMessage = Dictionary.changeDateRecoverGap + Dictionary.changeRegister + Dictionary.changeSubSection;
                    HelperMessage += '</br>' + DEL_ModaleGaps() + '</br>' + DEL_ModaleCustomRegister()  + '</br>' + DEL_ModaleCustomSubSectional();
                } else {
                    HelperMessage = Dictionary.determineSectional + Dictionary.changeDateRecoverGap + Dictionary.changeRegister + Dictionary.changeSubSection;
                    HelperMessage += '</br>' + DEL_ModaleGaps() + '</br>' + DEL_ModaleCheckDate() + '</br>' + DEL_ModaleCustomRegister()  + '</br>' + DEL_ModaleCustomSubSectional();
                }
                console.warn('HelperMessage: ' + HelperMessage);
            }

        }
    }

    return HelperMessage;
};
var getGapsHelperAndSetOutsideAboveGapsNotice = function(){

    var ShowGaps = false;
    var HelperMessage = '';

    var SequenceNumber = nlapiGetFieldValue('custbody_clu_il_sequence_number');

    // enabling message showing gaps also in edit since the date change available in edit
    //if (!SequenceNumber){
    var CurrentTranDate = nlapiGetFieldValue('trandate');
    var SolarYear = null;

    if (!CurrentTranDate){
        nlapiSetFieldValue('trandate', nlapiDateToString(new Date()))
        CurrentTranDate = nlapiGetFieldValue('trandate');
    }

    SolarYear = nlapiStringToDate(CurrentTranDate).getFullYear();

    if (!CurrentTranDate || !SolarYear || ! nlapiGetFieldValue('custbody_clu_il_sequence_numbersect') || !nlapiGetFieldValue('custbody_clu_il_sectional') || !nlapiGetFieldValue('subsidiary') || nlapiGetFieldValue('custbody_clu_il_sequence_number_gap')){
        ShowGaps = false;
    } else {

        var SubsidiarySectionalDateGaps = getCLU_CachedGaps(SolarYear,  nlapiGetFieldValue('custbody_clu_il_sequence_numbersect'), nlapiGetFieldValue('custbody_clu_il_sectional'), nlapiGetFieldValue('subsidiary'), nlapiStringToDate(CurrentTranDate).getFullYear())

        var SubsidiarySectionalDateGapsMsg = [];
        for (var CountGaps = 0; CountGaps < SubsidiarySectionalDateGaps.length; CountGaps++){
            SubsidiarySectionalDateGapsMsg.push(SubsidiarySectionalDateGaps[CountGaps].name);

            ShowGaps = true;
        }
    }
    //}

    if (ShowGaps){
        HelperMessage = Dictionary.availableGapsOutside +'</br>' +SubsidiarySectionalDateGapsMsg.join('</br>');

        var OutsideHelperDiv = jQuery("#CLU_uiMessageField")
        if (OutsideHelperDiv) {
            var IntegrityDiv = jQuery("#custpage_clu_il_tran_integrity_val")
            if (IntegrityDiv) {
                IntegrityDiv.hide()
            }
            OutsideHelperDiv.show();
            OutsideHelperDiv.html(HelperMessage);
        }
    } else {
        HelperMessage = '';

        var OutsideHelperDiv = jQuery("#CLU_uiMessageField")
        if (OutsideHelperDiv) {
            var IntegrityDiv = jQuery("#custpage_clu_il_tran_integrity_val")
            if (IntegrityDiv) {
                IntegrityDiv.hide()
            }
            OutsideHelperDiv.hide();
            OutsideHelperDiv.html(HelperMessage);
        }
    }

    return HelperMessage;
};
// *********************

// FUNZIONI DI VALIDAZIONE
var DEL_CheckDate = function(){
    jQuery('#modalCheckDate').on('show.bs.modal', function (event) {

        var modal = jQuery(this);
        modal.find('.modal-title').text(Dictionary.DateValidityTitle);

        var CurrentTranDate = nlapiGetFieldValue('trandate');
        var SolarYear = null;

        if (!CurrentTranDate){
            nlapiSetFieldValue('trandate', nlapiDateToString(new Date()))
            CurrentTranDate = nlapiGetFieldValue('trandate');
        }

        if (CurrentTranDate){
            SolarYear = nlapiStringToDate(CurrentTranDate).getFullYear();
        }

        var SectionalTypeId = nlapiGetFieldValue('custbody_clu_il_sequence_numbersect');
        var SectionalId = nlapiGetFieldValue('custbody_clu_il_sectional');
        var Subsidiary = nlapiGetFieldValue('subsidiary');
        var CurrentRecordGapSeqNumberId = nlapiGetFieldValue('custbody_clu_il_sequence_number_gap');
        var SequenceNumber = nlapiGetFieldValue('custbody_clu_il_sequence_number');


        // se sono in edit
        var MessageIfNotNumberedByIAL = Dictionary.NumberingNotManagedByIAL_SoIsValid;
        if (CLU_G_NSEventTypeSave == 'edit') {
            // Se la numerazione non è gestita dallo IAL
            if (!GLOBAL_NumberingIsManagedByIAL){
                // MA ho un sequence number (quindi ho girato)
                if ((SequenceNumber)){
                    // allora deve essere controllata la data e il caso interpretato come se la numerazione fosse gestita da IAL
                    GLOBAL_NumberingIsManagedByIAL = true;
                }
            } else {
                // altrimenti, se la numerazione è gestita dallo IAL
                var ApprovalState = nlapiGetFieldValue('approvalstatus'); //PageInitApprovalState

                // se ho un valore in approval state
                if (ApprovalState){
                    // ma la transazione non è approvata
                    if (parseInt(ApprovalState,10) != 2){// non è approvata
                        GLOBAL_NumberingIsManagedByIAL = false;
                        MessageIfNotNumberedByIAL = Dictionary.NumberingManagedByIAL_ButNotApproved;
                    }
                } else {
                    // se non ho un valore in approval state allora suppongo che la transazione sia approvata
                    // in quanto non abilitato il ciclo approvativo
                }
                // la data non deve essere controllata in quanto non verrà approvata
            }
        }


        if (!SectionalTypeId || !SectionalId || !Subsidiary || !GLOBAL_NumberingIsManagedByIAL) {

            // notifichiamo all'utente che qualche dato manca e quindi non è possibile validare una data

            // la numerazione non è gestita dallo IAL
            if (!GLOBAL_NumberingIsManagedByIAL){
                modal.find('.modal-body').html(MessageIfNotNumberedByIAL);
            }

            // senza subsidiary, non si può conoscere il sezionale
            if (!Subsidiary){
                modal.find('.modal-body').html(Dictionary.NoSubsidiary_CantCheckIsValid);
            }

            // senza tipo sezionale, non si può conoscere il sezionale
            if (!SectionalTypeId){
                modal.find('.modal-body').html(Dictionary.NoSectionalType_CantCheckIsValid);
            }

            //  non si può conoscere il sezionale
            if (!SectionalId){
                modal.find('.modal-body').html(Dictionary.NoSectional_CantCheckIsValid);
            }


        } else {

            if (!CurrentRecordGapSeqNumberId){
                var TransactionDateIsCorrect = CheckTransactionDateIsCorrect_2018_09_Refactor(nlapiStringToDate(CurrentTranDate),SolarYear,SectionalTypeId,SectionalId,Subsidiary, SequenceNumber)

                if (TransactionDateIsCorrect){
                    if (TransactionDateIsCorrect.isValid){
                        modal.find('.modal-body').html(Dictionary.DateIsValid);
                    } else {
                        modal.find('.modal-body').html(TransactionDateIsCorrect.message);
                    }
                }
            } else {
                modal.find('.modal-body').html(Dictionary.DateIsValidBecause);
            }

        }

    });

    if (jQuery('#modalCheckDate').modal){
        jQuery('#modalCheckDate').modal('show');
    }else {
        alert('modalCheckDate: ' + Dictionary.DefectForBootstrap);
    }


};
var CheckTransactionDateIsCorrect = function(CurrentTranDate,SolarYear,SectionalTypeId,SectionalId,Subsidiary, SequenceNumberId){


    var SectionalRegisterSrc = _extractSubsidiarySectionalMaxNumberDate(SolarYear,SectionalTypeId,SectionalId,Subsidiary, SequenceNumberId);

    // TODO_AR_NUMBERING REFACTORED
    // rimosso tutto il blocco in quanto il concetto di errore non esiste più, di conseguenza non devono essere eseguite altre operazioni se non per il controllo della data corretta


    // quì andrebbe inserita la possibilità di escludere il controllo su data documento corretta al salvataggio, per permettere ad aziende di guadagnare in
    // performaces in cambio di una gestione del lavoro oculata

    var CurrentTransactionDateAsInteger = CurrentTranDate.getTime();

    var SectionalRegister = {};

    if (SectionalRegisterSrc.length == 0) {
        SectionalRegister.MAX_Date = null;
    } else {
        SectionalRegister.MAX_Date = SectionalRegisterSrc[0].custrecord_il_seqnumb_date;
    }

    if (SectionalRegister.MAX_Date) {

        var Current_MAX_Date_AsInteger = nlapiStringToDate(SectionalRegister.MAX_Date).getTime();

        if (CurrentTransactionDateAsInteger < Current_MAX_Date_AsInteger ) {

            var SubsidiarySectionalDateGaps = _extractSubsidiarySectionalGaps(SolarYear,SectionalTypeId,SectionalId,Subsidiary, CurrentTranDate);

            if (SubsidiarySectionalDateGaps.length > 0){
                // a number hole is existent in this date, so, this means that unless someone "stole" the hole from client save and server side save phase the user have choosen a correct date
                return true;
            } else {

                var SubsidiarySectionalDateGaps = _extractSubsidiarySectionalGaps(SolarYear,SectionalTypeId,SectionalId,Subsidiary, null, CurrentTranDate.getFullYear());

                var SubsidiarySectionalDateGapsMsg = [];
                for (var CountGaps = 0; CountGaps < SubsidiarySectionalDateGaps.length; CountGaps++){
                    SubsidiarySectionalDateGapsMsg.push(SubsidiarySectionalDateGaps[CountGaps].name)
                }

                if (_languageIsIT()){
                    var ErrorMessage = 'La data della transazione corrente (' + nlapiDateToString(CurrentTranDate) + ') è precedente alla ' +
                        'data dell\' ultima transazione di questo sezionale (' + SectionalRegister.MAX_Date + ').';

                    if (SubsidiarySectionalDateGaps.length > 0){
                        ErrorMessage += '\n\nBuchi numerazione disponibili: \n' + SubsidiarySectionalDateGapsMsg.join('\n');
                    }
                } else {
                    var ErrorMessage = 'The date of the current transaction (' + nlapiDateToString(CurrentTranDate) + ') is earlier than the ' +
                        'date of the last sectional transaction (' + SectionalRegister.MAX_Date + ').';

                    if (SubsidiarySectionalDateGaps.length > 0){
                        ErrorMessage += '\n\nAvailable numbering gaps: \n' + SubsidiarySectionalDateGapsMsg.join('\n');
                    }
                }

                alert(ErrorMessage);

                return false;
            }

        } else {
            return true;
        }
    } else {
        // no transactions, no max dates so current date is always ok
        return true;
    }
};
var CheckTransactionDateIsCorrect_2018_09_Refactor = function(CurrentTranDate,SolarYear,SectionalTypeId,SectionalId,Subsidiary, SequenceNumberId){


    var SectionalRegisterSrc = _extractSubsidiarySectionalMaxNumberDate(SolarYear,SectionalTypeId,SectionalId,Subsidiary, SequenceNumberId);

    // TODO_AR_NUMBERING REFACTORED
    // rimosso tutto il blocco in quanto il concetto di errore non esiste più, di conseguenza non devono essere eseguite altre operazioni se non per il controllo della data corretta

    // quì andrebbe inserita la possibilità di escludere il controllo su data documento corretta al salvataggio, per permettere ad aziende di guadagnare in
    // performaces in cambio di una gestione del lavoro oculata

    var CurrentTransactionDateAsInteger = CurrentTranDate.getTime();

    var SectionalRegister = {};

    if (SectionalRegisterSrc.length == 0) {
        SectionalRegister.MAX_Date = null;
    } else {
        SectionalRegister.MAX_Date = SectionalRegisterSrc[0].custrecord_il_seqnumb_date;
    }

    if (SectionalRegister.MAX_Date) {

        var Current_MAX_Date_AsInteger = nlapiStringToDate(SectionalRegister.MAX_Date).getTime();

        if (CurrentTransactionDateAsInteger < Current_MAX_Date_AsInteger ) {

            var SubsidiarySectionalDateGaps = _extractSubsidiarySectionalGaps(SolarYear,SectionalTypeId,SectionalId,Subsidiary, null, CurrentTranDate.getFullYear());

            var SubsidiarySectionalDateGapsMsg = [];
            for (var CountGaps = 0; CountGaps < SubsidiarySectionalDateGaps.length; CountGaps++){
                SubsidiarySectionalDateGapsMsg.push(SubsidiarySectionalDateGaps[CountGaps].name)
            }

            if (_languageIsIT()){
                var ErrorMessage = 'La data della transazione corrente (' + nlapiDateToString(CurrentTranDate) + ') è precedente alla ' +
                    'data dell\' ultima transazione di questo sezionale (' + SectionalRegister.MAX_Date + '). Cambiare la data e salvare.';

                if (SubsidiarySectionalDateGaps.length > 0){
                    ErrorMessage += '\n\nCi sono buchi di numerazione disponibili in questa data';
                }
            } else {
                var ErrorMessage = 'The date of the current transaction (' + nlapiDateToString(CurrentTranDate) + ') is earlier than the ' +
                    'date of the last sectional transaction (' + SectionalRegister.MAX_Date + '). Change the date and save again.';

                if (SubsidiarySectionalDateGaps.length > 0){
                    ErrorMessage += '\n\nAnyway, there are vailable numbering gaps in this date';
                }
            }

            return {
                isValid: false,
                message: ErrorMessage
            };
        } else {
            return {
                isValid: true
            };
        }
    } else {
        // no transactions, no max dates so current date is always ok
        return {
            isValid: true
        };
    }
};
var _taxCodesAreValidForTaxSummary = function(sublistId, lineNum){

    var sublistToScan =  ['expense', 'item'];


    var taxCodes = [];
    for (var iCountTransactionSublist = 0; iCountTransactionSublist < sublistToScan.length; iCountTransactionSublist++) {
        var currentSublistId = sublistToScan[iCountTransactionSublist];

        var sublistLength = nlapiGetLineItemCount(currentSublistId);

        for (var iCountSublistItems = 1; iCountSublistItems <= sublistLength; iCountSublistItems++) {
            var taxCodeId = nlapiGetLineItemValue(currentSublistId, "taxcode", iCountSublistItems);
            if (taxCodeId) {
                if (taxCodes.indexOf(taxCodeId) < 0) {
                    taxCodes.push(taxCodeId);
                }
            }
        }
    }
    var checkRes = _checkAndValidateTaxcodesForTaxSummary(taxCodes);

    if (!checkRes.taxCodeAreValid) {
        if(_languageIsIT()){
            alert ("Sono presenti errori di configurazione nei tax codes reverse charge: \n"  + checkRes.errors.join(",\n"));
        }else{
            alert ("There are configuration errors in reverse charge tax codes configuration: \n"  + checkRes.errors.join(",\n"));
        }
        return false;
    }
    return true;
};
var _checkAndValidateTaxcodesForTaxSummary = function (taxCodes) {

    var errors = [];

    var taxCodesSrcObjGroupedById = {};
    var taxCodeshiddenFieldValue = jQuery('#CLU_il_taxsum_tax_codes').val();
    if (taxCodeshiddenFieldValue) {
        var taxCodesSrcObj = JSON.parse(taxCodeshiddenFieldValue);
        taxCodesSrcObjGroupedById = _.groupBy(taxCodesSrcObj, 'internalid'); //custrecord_clu_fw10_2 = country code
    }

    var isReverseChargeTransaction = false;
    var taxCodeAreValid = true;

    for (var iCountTranTaxCodes = 0; iCountTranTaxCodes < taxCodes.length; iCountTranTaxCodes++) {
        var taxCodeId = taxCodes[iCountTranTaxCodes];
        if(typeof taxCodesSrcObjGroupedById[taxCodeId] != "undefined"){
            var currentTaxCode = taxCodesSrcObjGroupedById[taxCodeId][0];
            if (currentTaxCode.isreversecharge == 'T') {
                isReverseChargeTransaction = true;
            }
        }
        else{
            if (_languageIsIT()) {
                throw "Tabella locale dei taxCode non è aggiornata, impossibile eseguire la validazione, ricaricare la pagina corrente e riprovare";
            } else {
                throw "Tabella locale dei taxCode non è aggiornata, impossibile eseguire la validazione, ricaricare la pagina corrente e riprovare";
            }
        }
    }
    if (isReverseChargeTransaction) {

        var notionalTaxDebitAccountList = [];
        for (var taxCodeCount = 0; taxCodeCount < taxCodes.length; taxCodeCount++) {
            var currentTaxCodeId = taxCodes[taxCodeCount];
            var currentTaxCode = taxCodesSrcObjGroupedById[currentTaxCodeId][0];

            var taxCodeName = currentTaxCode.itemid;
            if (!taxCodeName){
                taxCodeName = currentTaxCode.name;
            }

            var currentTaxCodeIdentifier = "Tax Name: " + taxCodeName + "(id:" + currentTaxCode.internalid + ") ";

            if (currentTaxCode.isreversecharge == 'T') {
                if (currentTaxCode.custrecord_notional_tax_debit_account) {
                    var currentNotionalTaxDebitAccount = currentTaxCode.custrecord_notional_tax_debit_account;
                    if (notionalTaxDebitAccountList.indexOf(currentNotionalTaxDebitAccount) < 0) {
                        notionalTaxDebitAccountList.push(currentNotionalTaxDebitAccount);
                    }else{
                        taxCodeAreValid = false;
                        if (_languageIsIT()) {
                            errors.push(currentTaxCodeIdentifier + "Tax code reverse charge con NOTIONAL TAX DEBIT ACCOUNT già utilizzato da un altro tax code in questa transazione");
                        } else {
                            errors.push(currentTaxCodeIdentifier + "Tax code reverse charge con NOTIONAL TAX DEBIT ACCOUNT già utilizzato da un altro tax code in questa transazione");
                        }
                    }
                }

                if (currentTaxCode.rate) {
                    if (parseFloat(currentTaxCode.rate) != 0) {
                        taxCodeAreValid = false;
                        if (_languageIsIT()) {
                            errors.push(currentTaxCodeIdentifier + "Tax code reverse charge con aliquota diversa da 0%");
                        } else {
                            errors.push(currentTaxCodeIdentifier + "Tax code reverse charge con aliquota diversa da 0%");
                        }
                    }
                }
                if (currentTaxCode.custrecord_post_notional_tax_amount != 'T') { //POST NOTIONAL TAX AMOUNT
                    taxCodeAreValid = false;
                    if (_languageIsIT()) {
                        errors.push(currentTaxCodeIdentifier + "Tax code reverse charge senza POST NOTIONAL TAX AMOUNT");
                    } else {
                        errors.push(currentTaxCodeIdentifier + "Tax code reverse charge senza POST NOTIONAL TAX AMOUNT");
                    }

                }
                if (!currentTaxCode.parent) { //NOTIONAL RATE DERIVED FROM
                    taxCodeAreValid = false;
                    if (_languageIsIT()) {
                        errors.push(currentTaxCodeIdentifier + "Tax code reverse charge senza NOTIONAL RATE DERIVED FROM");
                    } else {
                        errors.push(currentTaxCodeIdentifier + "Tax code reverse charge senza NOTIONAL RATE DERIVED FROM");
                    }
                }
                if (currentTaxCode.custrecord_4110_nondeductible_parent) {
                    var nondeductibleParentTaxCode = taxCodesSrcObjGroupedById[currentTaxCode.custrecord_4110_nondeductible_parent][0];
                    if(nondeductibleParentTaxCode.rate) {
                        if (parseFloat(nondeductibleParentTaxCode.rate) != 100) {
                            taxCodeAreValid = false;
                            if (_languageIsIT()) {
                                errors.push(currentTaxCodeIdentifier + "Tax code reverse charge con parte indeducibile diversa dal 100%");
                            } else {
                                errors.push(currentTaxCodeIdentifier + "Tax code reverse charge con parte indeducibile diversa dal 100%");
                            }
                        }
                    }
                }
            }
        }
    }


    var returnObj = {
        isReverseChargeTransaction: isReverseChargeTransaction,
        taxCodeAreValid: taxCodeAreValid,
        errors: errors
    };

    return returnObj;

};
// *********************

// ALTRE FUNZIONI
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
var _cLog = function(logString){
    try{
        if (typeof console != 'undefined'){
            if (typeof console.log != 'undefined'){
                console.log(logString);
            }
        }
    } catch(exc) {
        // avoiding not supported console.log related issues, better to avoid logging instead of blocking a customer sale
    }
};
var _languageIsIT = function(){
    return nlapiGetContext().getPreference('LANGUAGE') == 'it_IT'
}
// *********************

