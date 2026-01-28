// -------------------------------------------------------------------------------
// source files tracked by: COMMIT="b695ad26a1f4abe677dab30754f1d06a53a42d04", TAG="b695ad26a1f4abe677dab30754f1d06a53a42d04"
//    C:\Workspace\ExtLibraries\almond\0.3.1\almond.min.js
//    C:\Workspace\ExtLibraries\underscore\1.8.3\underscore.min.js
//    C:\Workspace\CLU_Libs\Logger\v1\SL_Log.js
//    \units\WhtReports\Suitelets\IL_WHTReportByPeriodVendor.sui_2k9.js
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
// -------------------------------------------------------------------------------
// source files tracked by: COMMIT="b695ad26a1f4abe677dab30754f1d06a53a42d04", TAG="b695ad26a1f4abe677dab30754f1d06a53a42d04"
//    C:\CLUSTIN\Projects\ExtLibraries\almond\0.3.1\almond.min.js
//    C:\CLUSTIN\Projects\ExtLibraries\underscore\1.8.3\underscore.min.js
//    C:\CLUSTIN\Projects\CLU_Libs\Logger\v1\SL_Log.js
//    C:\CLUSTIN\Projects\CLU_Libs\Format\v1\Format.js
//    C:\CLUSTIN\Projects\CLU_Libs\String\v1\SL_String.js
//    C:\CLUSTIN\Projects\CLU_Libs\Searches\v1\CLU_Searches.js
//    C:\CLUSTIN\Projects\CLU_Libs\FormSuitelet\v2\SuiteletFormFilters.js
//    units\WhtReports\Templates\WHTReport2k9.js
//    units\WhtReports\modules\WHTReportFormConfig2k9.js
//    C:\CLUSTIN\Projects\CLU_Libs\Searches\v3\CLU_Searches_v3.js
//    units\WhtReports\Suitelets\IL_WHTReportByPeriodVendor.sui_2k9.js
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
_formatNumber = function (params) {
	var number = params.number;         // numero da formattare
	var sepDecimale = params.sepDecimale || ',';           // separatore decimale
	var sepMigliaia = params.sepMigliaia || '.';           // separatore delle migliaia
	var decimali = params.decimali || 2;             // numero di cifre decimali
	var bArrotonda = true;            // se vale true, il numero viene arrotondato, altrimenti troncato
	var applicaSepMigliaia = true;           // se vale false, il separatore delle migliaia non viene applicato

	if (typeof params.bArrotonda != "undefined") {
		bArrotonda = params.bArrotonda;
	}

	if (typeof params.applicaSepMigliaia != "undefined") {
		applicaSepMigliaia = params.applicaSepMigliaia;
	}

	if (bArrotonda) {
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
	if ((sepMigliaia != '') && (applicaSepMigliaia != false)) {
		var regexp = /(\d+)(\d{3})/;
		while (regexp.test(parteIntera)) {
			parteIntera = parteIntera.replace(regexp, '$1' + sepMigliaia + '$2');
		}
	}
	// ----------------------------
	return parteIntera + parteDecimale;
};

var arrotondaNumero = function (params) {
	var number = params.number;
	var decimali = params.decimali || 2;

	var potenza10 = 1;
	for (var i = 0; i < decimali; i++) {
		potenza10 *= 10;
	}

	var numberShifted = Math.round(number * potenza10);

	return numberShifted / potenza10;
};

var safeParseFloat = function (numberString) {
	if (numberString == null
		|| typeof (numberString) == 'undefined') {
		numberString = '';
	}

	var b1stParamIsArray = (typeof numberString == 'object');

	var saStrings = numberString;
	var numbers = new Array();
	if (!b1stParamIsArray) {
		saStrings = new Array('' + saStrings);
	}
	for (var i = 0; i < saStrings.length; i++) {
		var nFloat = parseFloat('' + saStrings[i], 10);
		if (isNaN(nFloat))
			nFloat = 0;
		numbers.push(nFloat);
	}

	if (!b1stParamIsArray) {
		return numbers[0];
	}

	return numbers;
};

var _formatDate = function (date, format) {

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

String.prototype.toEncodedString = function () {
	var ostr = this.toString().replace(/\s+/g, '');
	if (ostr.length < 3) {
		alert("Password must be at least 3 characters long with no spaces.");
		return null;
	}
	;var x, nstr = '', len = ostr.length;
	for (x = 0; x < len; ++x) {
		nstr += (255 - ostr.charCodeAt(x)).toString(36).toUpperCase().toPaddedString(2, '0');
	}
	;
	return nstr;
};
String.prototype.fromEncodedString = function () {
	var ostr = this.toString();
	var x, nstr = '', len = ostr.length;
	for (x = 0; x < len; x += 2) {
		nstr += String.fromCharCode(255 - parseInt(ostr.substr(x, 2), 36));
	}
	;
	return nstr;
};
Number.prototype.toPaddedString = function (len, pad) {
	len = (len) ? Number(len) : 2;
	if (isNaN(len)) {
		alert("Padded String 'length' argument is not numeric.");
		return null;
	}
	;var dflt = (isNaN(this.toString())) ? " " : "0";
	pad = (pad) ? pad.toString().substr(0, 1) : dflt;
	var str = this.toString();
	if (dflt == "0") {
		while (str.length < len) str = pad + str;
	} else {
		while (str.length < len) str += pad;
	}
	return str;
};
String.prototype.toPaddedString = Number.prototype.toPaddedString;

///format string
function formatString(format) {
	var args = Array.prototype.slice.call(arguments, 1);
	return format.replace(/{(\d+)}/g, function (match, number) {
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

function getRandString(length, chars) {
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
			do {
				nlapiLogExecution('AUDIT', '_getResults', 'Start Getting results for page: ' + nTotPagineEstratte);
				oaTmpResults = oResultSet.getResults(nTotPagineEstratte * 1000,
					(nTotPagineEstratte + 1) * 1000);

				if (oaTmpResults == null) {
					oaTmpResults = [];
				}

				oaResults = oaResults.concat(oaTmpResults);
				nTotPagineEstratte++;

				if (typeof (schedScriptHandler) != 'undefined' && schedScriptHandler != null) {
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
			if (p) {
				var recordtype = p.rectype || null,
					searchid = p.ssid || null,
					fieldmap = p.fields || null,
					SearchFilters = p.filters || null,
					schedScriptHandler = p.scheduledScriptHandler || null,
					formulaFieldsId = p.formulafields || null,
					additionalCols = p.cols || null;
			} else {
				throw 'function _getResults error: no object parameter has been defined'
			}

			if (!searchid) {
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
				} else {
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
						} else {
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
					} else {
						if (fields[i].getJoin() && fields[i].getJoin() != '') {
							fielddefinition.mapto = fields[i].getJoin() + '_' + fields[i].getName();
						} else {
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
					} else {
						if (typeof field.gettype != 'undefined') {
							if (field.gettype == 'text') {
								MappedRecord[field.mapto] = Record.getText(field.getfrom, field.join || null, field.aggrcriteria || null);
							} else {
								MappedRecord[field.mapto] = Record.getValue(field.getfrom, field.join || null, field.aggrcriteria || null);
								if (Record.getText(field.getfrom, field.join || null, field.aggrcriteria || null)) {
									MappedRecord[field.mapto + '_text'] = Record.getText(field.getfrom, field.join || null, field.aggrcriteria || null);
								}
							}
						} else {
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
define('SuiteletFormFilters_v2', ['CLU_Searches_v1'],
	function (Searches) {

		return {
			manageFormFilters: function (CustomForm, FormConfig, FormFields, FieldsValues, request) {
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

						if (field.type == 'checkbox' && request.getMethod() == 'POST' && request.getParameter(field.id) == null) {
							FieldsValues[field.id] = 'F';
						}

						FieldsValues[field.id] = request.getParameter(field.id);
					}

					if (request.getMethod() != 'POST') {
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

							if (!field.getValueFromId) {
								throw 'Please specify field id from which get option value'
							}

							if (!field.getLabelFromId) {
								throw 'Please specify field id from which get option label'
							}

							nlapiLogExecution('DEBUG', 'manageFormFilters', 'SrchResults: ' + JSON.stringify(SrchResults));
							nlapiLogExecution('DEBUG', 'manageFormFilters', 'field.getValueFromId: ' + field.getValueFromId);
							nlapiLogExecution('DEBUG', 'manageFormFilters', 'field.getLabelFromId: ' + field.getLabelFromId);

							_.each(SrchResults, function drawCustomOptions(SrchResult, index) {

								var isSelected = false;

								if (field.dynamicDefault) {
									if (field.dynamicDefault == SrchResult[field.getValueFromId]) {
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
			getNlobjSearchFilters: function (FormConfig, FieldsValues, ssId) {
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
							if (typeof ssId != 'undefined') {
								nlapiLogExecution('DEBUG', 'getNlobjSearchFilters', 'filter.formFieldId: ' + filter.filterDetail.formFieldId + ' SSID SPecified: ' + ssId);
								if (!filter.filterDetail.applyToSavedSearches) {
									nlapiLogExecution('DEBUG', 'getNlobjSearchFilters', 'filter.formFieldId: ' + filter.filterDetail.formFieldId + ' Filter is applied to everything, adding filter');
									includeFilterForThisSearch = true;
								} else {
									nlapiLogExecution('DEBUG', 'getNlobjSearchFilters', 'filter.formFieldId: ' + filter.filterDetail.formFieldId + ' Filter is applied to specific searches');
									if (filter.filterDetail.applyToSavedSearches.length == 0) {
										nlapiLogExecution('DEBUG', 'getNlobjSearchFilters', 'filter.formFieldId: ' + filter.filterDetail.formFieldId + ' No search specified, adding filter');
										includeFilterForThisSearch = true;
									} else {
										nlapiLogExecution('DEBUG', 'getNlobjSearchFilters', 'Filter is applied to searches: ' + JSON.stringify(filter.filterDetail.applyToSavedSearches));
										if (filter.filterDetail.applyToSavedSearches.indexOf(ssId) > -1) {
											nlapiLogExecution('DEBUG', 'getNlobjSearchFilters', 'filter.formFieldId: ' + filter.filterDetail.formFieldId + ' Filter is applied to this search: ' + ssId + 'adding filter');
											includeFilterForThisSearch = true;
										} else {
											nlapiLogExecution('DEBUG', 'getNlobjSearchFilters', 'filter.formFieldId: ' + filter.filterDetail.formFieldId + ' Filter is not applied to this search, excluding filter ');
										}
									}
								}
							} else {
								nlapiLogExecution('DEBUG', 'getNlobjSearchFilters', 'filter.formFieldId: ' + filter.formFieldId + 'SSID not SPecified, including filter');
								includeFilterForThisSearch = true;
							}

							if (includeFilterForThisSearch) {
								DebugFilters.push({
									ssId: ssId,
									nsFieldId: filter.filterDetail.nsFieldId,
									joinId: filter.filterDetail.joinId,
									operator: filter.filterDetail.operator,
									formFieldId: filter.filterDetail.formFieldId,
									value: FieldsValues[filter.filterDetail.formFieldId]
								})

								nlapiLogExecution('DEBUG', 'getNlobjSearchFilters yearToDateFilter', 'filter.formFieldId: ' + filter.formFieldId + ' filter.filterDetail.yearToDateFilter: ' + filter.filterDetail.yearToDateFilter);

								if (typeof filter.filterDetail.yearToDateFilter != 'undefined') {

									var year = parseInt(FieldsValues[filter.filterDetail.formFieldId], 10);

									var StartDate = new Date(year, 0, 1);
									var EndDate = new Date(year, 11, 31);

									nlapiLogExecution('DEBUG', 'getNlobjSearchFilters yearToDateFilter', 'startYearDate: ' + StartDate);
									nlapiLogExecution('DEBUG', 'getNlobjSearchFilters yearToDateFilter', 'endYearDate: ' + EndDate);
									nlapiLogExecution('DEBUG', 'getNlobjSearchFilters yearToDateFilter', 'year: ' + year);

									var startYearDate = nlapiDateToString(StartDate);
									var endYearDate = nlapiDateToString(EndDate);

									nlapiLogExecution('DEBUG', 'getNlobjSearchFilters yearToDateFilter', 'startYearDate: ' + startYearDate);
									nlapiLogExecution('DEBUG', 'getNlobjSearchFilters yearToDateFilter', 'endYearDate: ' + endYearDate);


									if (typeof FieldsValues[filter.filterDetail.formFieldId] != 'undefined') {
										//throw 'cannot find a field value in FieldsValues[' + filter.filterDetail.formFieldId + '] for the filter number :' + index
										filters.push(new nlobjSearchFilter(filter.filterDetail.nsFieldId, filter.filterDetail.joinId, filter.filterDetail.operator, [startYearDate, endYearDate]));
									}
								} else {
									if (typeof FieldsValues[filter.filterDetail.formFieldId] != 'undefined') {
										//throw 'cannot find a field value in FieldsValues[' + filter.filterDetail.formFieldId + '] for the filter number :' + index
										filters.push(new nlobjSearchFilter(filter.filterDetail.nsFieldId, filter.filterDetail.joinId, filter.filterDetail.operator, FieldsValues[filter.filterDetail.formFieldId]));
									}
								}

							}
						}
					}
				});

				nlapiLogExecution('DEBUG', 'getNlobjSearchFiltersDebugFilters', 'DebugFilters: ' + JSON.stringify(DebugFilters));

				return filters;
			}
		}
	}
);


define('WHTReportHTMLTemplate2k9',
	function () {

		var WhtTemplateSrch = nlapiSearchRecord('file', null, [
				new nlobjSearchFilter("name", null, "is", 'WHTReportOutput2k9_F.html')
			],
			[
				new nlobjSearchColumn('folder'), new nlobjSearchColumn('name')
			]);

		if (!WhtTemplateSrch) {
			WhtTemplateSrch = nlapiSearchRecord('file', null, [
					new nlobjSearchFilter("name", null, "is", 'WHTReportOutput2k9.html')
				],
				[
					new nlobjSearchColumn('folder'), new nlobjSearchColumn('name')
				]);
		}

		if (!WhtTemplateSrch) {
			throw 'WHTREP001: Impossibile trovare il template WHTReportOutput2k9.html o WHTReportOutput2k9_fast.html, contattare l\'assistenza.'
		}

		var WhtTemplateId = WhtTemplateSrch[0].getId();

		var HtmlFileContent = nlapiLoadFile(WhtTemplateId).getValue();

		return HtmlFileContent
	});
var debugMode = false;
define('WHTReportFormConfig2k9', ['CLU_Searches_v1'],
	function (Searches) {
		function _getConfig(debugMode, request) {

			if (typeof debugMode == 'undefined') {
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
			if (isOW) {
				ialSubsisdiaryIds = _getILSubsidiaries();
				nlapiLogExecution("DEBUG", "ialSubsisdiaryIds", JSON.stringify(ialSubsisdiaryIds));

				nlapiLogExecution('AUDIT', 'WHTReportFormConfig', 'going to load search which id is customsearch_clu_il_subsidiaries_info');
				var ialSubsisdiarySrch = Searches.getResults({
					rectype: "subsidiary",
					ssid: 'customsearch_clu_il_subsidiaries_info',
					filters: [new nlobjSearchFilter('internalid', null, 'anyof', ialSubsisdiaryIds)]
				});
				nlapiLogExecution('DEBUG', 'WHTReportFormConfig', 'ialSubsisdiarySrch: ' + JSON.stringify(ialSubsisdiarySrch));
				if (!ialSubsisdiarySrch) {
					ialSubsisdiarySrch = [];
				}
				var customOptions = [];

				for (var i = 0; i < ialSubsisdiarySrch.length; i++) {
					customOptions.push({
						isSelected: false,
						value: ialSubsisdiarySrch[i].id,
						label: ialSubsisdiarySrch[i].name
					});
				}
				nlapiLogExecution("AUDIT", "ialSubsisdiary", JSON.stringify(ialSubsisdiarySrch));

				WHTReportFormConfig.Elements.Filters.push({
					label: 'Subsidiary',
					id: 'custpage_subsidiary',
					type: 'select',
					fieldGroupdId: 'cust_filters',
					customOptions: customOptions,
					filterDetail: {
						formFieldId: 'custpage_subsidiary',
						nsFieldId: 'subsidiary',
						joinId: null,
						operator: 'is',
						applyToSavedSearches: ['customsearch_clu_il_whtreport', 'customsearch_clu_il_whtreport_2', 'customsearch_clu_il_whtpayments', 'customsearch_clu_il_whtpays_journals']
					}
				});
			}
			var Filters = [];

			if (isOW) {
				Filters.push(new nlobjSearchFilter('subsidiary', null, 'anyof', ialSubsisdiaryIds));
			}

			nlapiLogExecution('AUDIT', 'WHTReportFormConfig', 'going to load search which id is customsearch_clu_il_whtvendors');

			WHTReportFormConfig.Elements.Filters.push({
				label: '',
				id: 'custpage_output',
				type: 'inlinehtml',
				listId: null,
				fieldGroupdId: 'cust_out'
			});
			WHTReportFormConfig.Elements.Filters.push({
				label: 'Anno:',
				id: 'custpage_year',
				type: 'select',
				listId: null,
				fieldGroupdId: 'cust_filters',
				filterDetail: {
					formFieldId: 'custpage_year',
					nsFieldId: 'trandate',
					joinId: null,
					operator: 'within',
					yearToDateFilter: true,
					applyToSavedSearches: ['customsearch_clu_il_whtpayments', 'customsearch_clu_il_whtpays_journals']
				},
				customOptions: [{
					isSelected: false,
					value: currentYear - 1,
					label: currentYear - 1
				}, {
					isSelected: true,
					value: currentYear,
					label: currentYear
				}, {
					isSelected: false,
					value: currentYear + 1,
					label: currentYear + 1
				}]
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

			return IALSubsidiaries;

		};

		var LogJSONIfDebug = function (filename, filecontent) {
			if (debugMode) {
				_CreateJSONFile(filename, filecontent);
			}
		};
		return {
			getConfig: _getConfig
		}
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
			do {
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
				if (typeof (schedScriptHandler) != 'undefined' && schedScriptHandler != null) {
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
				if (enableLogs) {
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
				} else {
					if (SearchFilters instanceof nlobjSearchFilter) {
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
						} else {
							if (SearchFilters instanceof nlobjSearchFilter) {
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
					} else {
						if (fields[i].getJoin() && fields[i].getJoin() != '') {
							fielddefinition.mapto = fields[i].getJoin() + '_' + fields[i].getName();
						} else {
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
					} else {
						if (typeof field.gettype != 'undefined') {
							if (field.gettype == 'text') {
								MappedRecord[field.mapto] = Record.getText(field.getfrom, field.join || null, field.aggrcriteria || null);
							} else {
								MappedRecord[field.mapto] = Record.getValue(field.getfrom, field.join || null, field.aggrcriteria || null);
								if (Record.getText(field.getfrom, field.join || null, field.aggrcriteria || null)) {
									MappedRecord[field.mapto + '_text'] = Record.getText(field.getfrom, field.join || null, field.aggrcriteria || null);
								}
							}
						} else {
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


var debugMode = false;
var debugModeTemplate = false;
var maxTransactionManagedForFilter = 500;
var maxPercipientiManaged = 200;
var GenerateTxTEnabled = true;
var GenerateAndSendTxTEnabled = true;

var FileCreationEnabled = false;

var showDetails = false;

// TODO fixare la visualizzazione dei counters (deve essere ripensata perchè considera le vendor credits e non le vendor bills
// GESTIRE CASO M E RIPROPORZIONAMENTO
// Gestire salvataggio dati reali
// Gestire creazione records mancanti senza reset dati
// Gestire UI di creazione file + email obbligatoria + salvataggio su solar year
// Schedulato creazione file + status verso UI
// GESTIRE CREAZIONE TXT

// Gestire metodo di controllo (dato da Fabio)

define('WhtReportByPeriodVendor2k9', ['SuiteletFormFilters_v2', 'WHTReportHTMLTemplate2k9', 'WHTReportFormConfig2k9', 'CLU_Searches_v3'],
	function (SuiteletForm, WHTReportHTMLTemplate, WHTReportFormConfig, Search) {
		function _drawForm(request, response) {

			var CustomForm = nlapiCreateForm('Gestione certificazione unica');
			CustomForm.setScript('customscriptt_clu_il_whtreportcli2k9');

			var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');

			var debugAction = '';
			var action = request.getParameter('action');

			var FormFields = {};
			var FieldsValues = {};

			var WHTReportFormConfigValue = WHTReportFormConfig.getConfig(debugMode, request);

			SuiteletForm.manageFormFilters(CustomForm, WHTReportFormConfigValue, FormFields, FieldsValues, request);

			switch (action) {

				case 'GenerateAndSend':
					debugAction = 'Generazione schedulata Certificazione Unica';
					break;

				case 'Extract':
					debugAction = 'Estrazione dati';

					break;

				case 'Update':
					debugAction = 'Update dati percipienti';
					break;

				case 'Initiate':
					debugAction = 'Creazione records dati percipienti';
					break;

				case 'Generate':
					debugAction = 'Generazione file dichiarazione';
					break;

				default:
					debugAction = 'Seleziona anno dichiarazione e subsidiary';
					break;
			}

			nlapiLogExecution('AUDIT', 'WHTReportFormConfig', 'debugAction: ' + debugAction);

			var ListHtmlLayout = {};
			ListHtmlLayout.mainlines = {};
			ListHtmlLayout.VendorsMainlines = {};
			ListHtmlLayout.TaxCodeDetails = {};
			ListHtmlLayout.ReportTotals = [];

			ListHtmlLayout.debugData = {};

			if (action == 'GenerateAndSend') {

				var custpage_declarationsendertype = request.getParameter('custpage_declarationsendertype');
				var custpage_declarationtype = request.getParameter('custpage_declarationtype');
				var custpage_communicationnumber = request.getParameter('custpage_communicationnumber');
				var custpage_documentnumber = request.getParameter('custpage_documentnumber');
				var custpage_representativeofcompany = request.getParameter('custpage_representativeofcompany');
				var custpage_intermediatefiscalcode = request.getParameter('custpage_intermediatefiscalcode');
				var custpage_intermediatecafnumber = request.getParameter('custpage_intermediatecafnumber');
				var custpage_intermediatecontractdate = request.getParameter('custpage_intermediatecontractdate');
				var custpage_intermediatesignature = request.getParameter('custpage_intermediatesignature');
				var custpage_companysignature = request.getParameter('custpage_companysignature');
				var custpage_companysignaturedate = request.getParameter('custpage_companysignaturedate');
				var custpage_declarationpromise = request.getParameter('custpage_declarationpromise');
				var custpage_emailofcustomer = request.getParameter('custpage_emailofcustomer');
				var custpage_emailofsupport = request.getParameter('custpage_emailofsupport');
				var custpage_subsidiary = request.getParameter('custpage_subsidiary');
				var custpage_year = request.getParameter('custpage_year');


				var ToProcessData = {};
				ToProcessData.subsidiary = custpage_subsidiary;
				ToProcessData.period = 'AA';
				ToProcessData.year = custpage_year;

				ToProcessData.declarationSenderType = custpage_declarationsendertype; //TIPO FORNITORE - CORRETTO (1,10)
				ToProcessData.declarationType = custpage_declarationtype; //TIPO DICHIARAZIONE - CORRETTO (1,2,3)
				ToProcessData.communicationNumber = custpage_communicationnumber; //PROTOCOLLO DELLA COMUNICAZIONE DA SOSTITUIRE O ANNULLARE - CORRETTO (17 caratteri numerici)
				ToProcessData.documentNumber = custpage_documentnumber; //PROTOCOLLO DOCUMENTO DA SOSTITUIRE O DA ANNULLARE - CORRETTO (6 caratteri numerici)

				ToProcessData.representativeOfCompany = custpage_representativeofcompany; //RAPPRESENTANTE DELL'AZIENDA - CORRETTO (integer)
				ToProcessData.intermediateFiscalCode = custpage_intermediatefiscalcode; //CODICE FISCALE DELL'INTERMEDIARIO - CORRETTO (fino a 16 caratteri alfanumerici)
				ToProcessData.intermediateCAFNumber = custpage_intermediatecafnumber; //NUMERO DI ISCRIZIONE ALL'ALBO DEL C.A.F. - CORRETTO (integer)
				ToProcessData.intermediateContractDate = custpage_intermediatecontractdate; //DATA DELL'IMPEGNO - CORRETTO (DDMMYYYY)
				ToProcessData.intermediateSignature = custpage_intermediatesignature; //FIRMA DELL'INTERMEDIARIO - CORRETTO (Signed 1, NotSigned 0)
				ToProcessData.companySignature = custpage_companysignature; //FIRMA DELL'AZIENDA - CORRETTO (Signed 1, NotSigned 0)
				ToProcessData.companySignatureDate = custpage_companysignaturedate; //DATA FIRMA DELL'AZIENDA  - CORRETTO (DDMMYYYY)
				ToProcessData.declarationPromise = custpage_declarationpromise; //IMPEGNO A TRASMETTERE IN VIA TELEMATICA LA DICHIARAZIONE - CORRETTO (0,1,2)
				ToProcessData.softwareProducerFiscalCode = '03405810049'; //IDENTIFICATIVO DEL PRODUTTORE DEL SOFTWARE (CODICE FISCALE) - CORRETTO (fino a 16 caratteri alfanumerici)

				ToProcessData.custpage_emailofcustomer = custpage_emailofcustomer;
				ToProcessData.custpage_emailofsupport = custpage_emailofsupport;

				var UniqueFileName = getRandString(10, '#A') + '.json';
				var UpdateVendorsFile = nlapiCreateFile(UniqueFileName, 'PLAINTEXT', JSON.stringify(ToProcessData));
				UpdateVendorsFile.setFolder(-15);
				var UpdateVendorsFileId = nlapiSubmitFile(UpdateVendorsFile);

				nlapiLogExecution('AUDIT', 'Schedule status for file generation', 'UpdateVendorsFileId: ' + UpdateVendorsFileId);

				var status = 'Il servizio non è  stato messo in coda per una ragione sconosciuta. ';
				var isBadStatus = true;
				var scriptParam = {};
				scriptParam['custscript_il_cu_to_process_data_file'] = UpdateVendorsFileId;
				scriptParam['custscript_il_cu_status_file_name'] = 0;

				var schedRes = nlapiScheduleScript(
					'customscript_il_cu_genera_dati_cu',
					'customdeploy_il_cu_genera_dati_cu',
					scriptParam);

				if (!schedRes) {
					status = 'INVALID'
				}

				nlapiLogExecution('AUDIT', 'Schedule status for file generation', 'schedRes: ' + schedRes);

				switch (schedRes) {
					case 'QUEUED':
						status = "Il servizio e' stato messo in coda. Riceverete una mail con in allegato il file richiesto al termine dell'operazione";
						isBadStatus = false;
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

				ListHtmlLayout.debugData.UpdateVendorsFileId = UpdateVendorsFileId;
				ListHtmlLayout.debugData.StatusFileId = StatusFileId;

				nlapiLogExecution('AUDIT', 'Schedule status for file generation', 'status: ' + status);

				nlapiGetContext().setSessionObject('sessionStatusFileForGenerateId_CU', StatusFileId);

				ListHtmlLayout.status = status;

				if (isBadStatus) {
					CustomForm.addButton('custpage_btn_update', 'Riprova a schedulare', 'refreshCreationStatusForGeneration()');
				} else {
					CustomForm.addButton('custpage_btn_update', 'Torna alla gestione certificazione unica', 'refreshCreationStatusForGenerationAndBack()');
				}

				ListHtmlLayout.debugAction = 'Generazione schedulata Certificazione Unica';
				ListHtmlLayout.action = action;
				ListHtmlLayout.MissingBills = [];
				ListHtmlLayout.Percipienti = [];
				ListHtmlLayout.CanPressButtons = ([].length == 0);

				var buildListHtmlLayout = _.template(WHTReportHTMLTemplate);
				var mergedListHtmlLayout = buildListHtmlLayout(ListHtmlLayout);

				FormFields['custpage_output'].setDefaultValue(mergedListHtmlLayout);

			} else {
				if (action == 'Generate') {

					if (GenerateAndSendTxTEnabled && action == 'Generate') {
						CustomForm.addButton('custpage_btn_controlladati_genera', 'Schedula creazione comunicazione e invia per email quando terminato', 'generateCUAndSend()');
					}

					CustomForm.addFieldGroup('cust_generatetxtflds', 'Dati aggiuntivi dichiarazione');

					var custpage_emailofcustomer_fld = CustomForm.addField("custpage_emailofcustomer", "text", "Email invio file comunicazione", null, "cust_generatetxtflds");
					custpage_emailofcustomer_fld.setDisplayType('disabled');

					var emailofcustomer = nlapiGetContext().getEmail();

					custpage_emailofcustomer_fld.setDefaultValue(emailofcustomer);

					var custpage_emailofsupport_fld = CustomForm.addField("custpage_emailofsupport", "text", "Email support invio file comunicazione", null, "cust_generatetxtflds");
					custpage_emailofsupport_fld.setDisplayType('hidden');
					custpage_emailofsupport_fld.setDefaultValue('support@clustin.com');


					var custpage_declarationsendertype_fld = CustomForm.addField("custpage_declarationsendertype", "select", "Tipo fornitore", null, "cust_generatetxtflds");
					custpage_declarationsendertype_fld.addSelectOption("1", "Inviata dal contribuente");
					custpage_declarationsendertype_fld.addSelectOption("10", "Inviata tramite C.A.F. o intermediario");

					var custpage_declarationtype_fld = CustomForm.addField("custpage_declarationtype", "select", "Tipo dichiarazione", null, "cust_generatetxtflds");
					custpage_declarationtype_fld.addSelectOption("1", "Comunicazione ordinaria");

					var custpage_representativeofcompany_fld = CustomForm.addField("custpage_representativeofcompany", "select", "Rappresentante dell'azienda", null, "cust_generatetxtflds");
					custpage_representativeofcompany_fld.setMandatory(true);
					var SubsidiaryOtherNamesFilters = [];

					var SubsidiaryIdForTxt = 1;
					if (isOW) {
						SubsidiaryIdForTxt = request.getParameter('custpage_subsidiary');

						nlapiLogExecution('AUDIT', 'WHTReportFormConfig SubsidiaryIdForTxt', 'SubsidiaryIdForTxt: ' + SubsidiaryIdForTxt);

						SubsidiaryOtherNamesFilters.push(new nlobjSearchFilter('subsidiary', null, 'is', SubsidiaryIdForTxt))

					}

					SubsidiaryOtherNamesFilters.push(new nlobjSearchFilter('isinactive', null, 'is', 'F'));
					SubsidiaryOtherNamesFilters.push(new nlobjSearchFilter('custentity_clu_il18', null, 'is', 'T'));

					var yearForTxt = request.getParameter('custpage_year');

					nlapiLogExecution('AUDIT', 'WHTReportFormConfig yearForTxt', 'yearForTxt: ' + yearForTxt);

					var SubsidiaryOtherNames = Search.getResults({
						rectype: 'othername',
						filters: SubsidiaryOtherNamesFilters,
						cols: [
							{name: 'internalid'},
							{name: 'companyname'}
						]
					});

					_.each(SubsidiaryOtherNames, function (SubsidiaryOtherName) {
						if (SubsidiaryOtherName.companyname) {
							custpage_representativeofcompany_fld.addSelectOption(SubsidiaryOtherName.internalid, SubsidiaryOtherName.companyname);
						} else {

							var OtnFldLoadedRec = nlapiLoadRecord('othername', SubsidiaryOtherName.internalid);
							var firstname = OtnFldLoadedRec.getFieldValue('firstname');
							var lastname = OtnFldLoadedRec.getFieldValue('lastname');

							custpage_representativeofcompany_fld.addSelectOption(SubsidiaryOtherName.internalid, firstname + ' ' + lastname);
						}

					});

					var custpage_intermediatefiscalcode_fld = CustomForm.addField("custpage_intermediatefiscalcode", "text", "Codice fiscale dell'intermediario", null, "cust_generatetxtflds");
					custpage_intermediatefiscalcode_fld.setDisplayType('disabled');
					var custpage_intermediatecafnumber_fld = CustomForm.addField("custpage_intermediatecafnumber", "integer", "Numero di iscrizione all'albo del C.A.F.", null, "cust_generatetxtflds");
					custpage_intermediatecafnumber_fld.setDisplayType('disabled');
					var custpage_intermediatecontractdate_fld = CustomForm.addField("custpage_intermediatecontractdate", "date", "Data dell'impegno", null, "cust_generatetxtflds");
					custpage_intermediatecontractdate_fld.setDefaultValue(nlapiDateToString(new Date()));

					var custpage_intermediatesignature_fld = CustomForm.addField("custpage_intermediatesignature", "select", "Firma dell'intermediario", null, "cust_generatetxtflds");
					custpage_intermediatesignature_fld.addSelectOption("0", "Non firmata dall'intermediario");
					custpage_intermediatesignature_fld.addSelectOption("1", "Firmata dall'intermediario");
					custpage_intermediatesignature_fld.setMandatory(true);

					var custpage_companysignature_fld = CustomForm.addField("custpage_companysignature", "select", "Firma dell'azienda", null, "cust_generatetxtflds");
					custpage_companysignature_fld.addSelectOption("0", "Non firmata dall'azienda");
					custpage_companysignature_fld.addSelectOption("1", "Firmata dall'azienda");
					custpage_companysignature_fld.setMandatory(true);

					var custpage_companysignaturedate_fld = CustomForm.addField("custpage_companysignaturedate", "date", "Data firma dell'azienda", null, "cust_generatetxtflds");
					custpage_companysignaturedate_fld.setDefaultValue(nlapiDateToString(new Date()));
					custpage_companysignaturedate_fld.setMandatory(true);

					var custpage_declarationpromise_fld = CustomForm.addField("custpage_declarationpromise", "select", "Impegno a trasmettere in via telematica la dichiarazione", null, "cust_generatetxtflds");
					custpage_declarationpromise_fld.addSelectOption("1", "Compilata e spedita dal contribuente");
					custpage_declarationpromise_fld.addSelectOption("2", "Compilata dal contribuente e spedita dall'intermediario");
					custpage_declarationpromise_fld.addSelectOption("2", "Compilata e spedita dall'intermediario");

					custpage_declarationpromise_fld.setMandatory(true);

					// TODO visualizzare i dati della comunicazione
					// var buildListHtmlLayout = _.template(WHTReportHTMLTemplate);
					// var mergedListHtmlLayout = buildListHtmlLayout(ListHtmlLayout);

					//FormFields['custpage_output'].setDefaultValue('<div>Dati comunicazione</div>');

					response.writePage(CustomForm);
				} else {

					var SubsidiaryId = request.getParameter('custpage_subsidiary');
					var year = request.getParameter('custpage_year');
					WhtBillsPaidThisYearIDs = [];

					var Percipienti = [];
					var MissingBills = [];

					var custpage_shownorecord_fld = CustomForm.addField("custpage_shownorecord", "checkbox", "Mostra solo percipienti senza record", null, "cust_filters");
					custpage_shownorecord_fld.setDefaultValue('F');
					custpage_shownorecord_fld.setDisplayType('hidden');

					if (action != 'Update' && action != 'Initiate' && action != 'Reload') {

						CustomForm.addButton('custpage_btn_extract', 'Estrai dati ', 'extractData()');

						var custpage_showdetails_fld = CustomForm.addField("custpage_showdetails", "checkbox", "Mostra dettagli linee transazioni", null, "cust_filters");

						custpage_showdetails_fld.setDefaultValue('F');


						if (request.getParameter('custpage_showdetails')) {
							custpage_showdetails_fld.setDefaultValue(request.getParameter('custpage_showdetails'));
							showDetails = request.getParameter('custpage_showdetails') == 'T';
						}
					}

					if (action == 'Extract' || action == 'Initiate' || action == 'Reload' || action == 'Update') {

						var WhtVCreditsOfThisYearFilters = [];
						var BillPaymentsOfRegimeDeiMinimiFilters = [];

						if (isOW) {
							WhtVCreditsOfThisYearFilters.push(new nlobjSearchFilter('subsidiary', null, 'is', SubsidiaryId));
							BillPaymentsOfRegimeDeiMinimiFilters.push(new nlobjSearchFilter('subsidiary', null, 'is', SubsidiaryId));
						}

						var StartDate = new Date(year, 0, 1);
						var StartDatePrev = new Date(year - 1, 0, 1);
						var EndDate = new Date(year, 11, 31);
						var EndDatePrev = new Date(year - 1, 11, 31);

						var startYearDate = nlapiDateToString(StartDate);
						var startYearDatePrev = nlapiDateToString(StartDatePrev);
						var endYearDate = nlapiDateToString(EndDate);
						var endYearDatePrev = nlapiDateToString(EndDatePrev);

						WhtVCreditsOfThisYearFilters.push(new nlobjSearchFilter('trandate', null, 'within', [startYearDate, endYearDate]));
						WhtVCreditsOfThisYearFilters.push(new nlobjSearchFilter('memomain', null, 'contains', 'Withholding Tax Amount'));
						BillPaymentsOfRegimeDeiMinimiFilters.push(new nlobjSearchFilter('trandate', null, 'within', [startYearDate, endYearDate]));

						var WhtVCreditsOfThisYear = Search.getResults({
							ssid: 'customsearch_clu_il_whtreport_vcreds',
							filters: WhtVCreditsOfThisYearFilters
						});

						// {
						//     "appliedToTransaction_internalid": "10938",
						//     "appliedToTransaction_internalid_text": "10938",
						//     "vendor_internalid": "1844",
						//     "vendor_internalid_text": "1844",
						//     "appliedtolinkamount": "200.00",
						//     "recordType": null,
						//     "id": null
						// }

						var BillPaymentsOfRegimeDeiMinimi = Search.getResults({
							ssid: 'customsearch_il_cu_regimi_minimi',
							filters: BillPaymentsOfRegimeDeiMinimiFilters
						});

						// {
						//     "appliedtotransaction": "84150",
						//     "appliedtotransaction_text": "Bill #REG/2018/0026",
						//     "vendor_internalid": "1995",
						//     "vendor_internalid_text": "1995",
						//     "recordType": "vendorpayment",
						//     "id": "84562"
						// }

						_.each(BillPaymentsOfRegimeDeiMinimi, function (BillPaymentOfRegimeDeiMinimi) {

							var WhtVCreditOfThisYear = {};

							WhtVCreditOfThisYear.appliedToTransaction_internalid = BillPaymentOfRegimeDeiMinimi.appliedtotransaction;
							WhtVCreditOfThisYear.appliedToTransaction_internalid_text = BillPaymentOfRegimeDeiMinimi.appliedtotransaction;
							WhtVCreditOfThisYear.vendor_internalid = BillPaymentOfRegimeDeiMinimi.vendorLine_internalid;
							WhtVCreditOfThisYear.vendor_internalid_text = BillPaymentOfRegimeDeiMinimi.vendorLine_internalid;
							WhtVCreditOfThisYear.appliedtolinkamount = "0.00";
							WhtVCreditOfThisYear.recordType = null;
							WhtVCreditOfThisYear.id = null;

							WhtVCreditsOfThisYear.push(WhtVCreditOfThisYear);
						});

						var WhtVCreditsOfThisYear_NoEmptyLinks = [];
						_.each(WhtVCreditsOfThisYear, function (WhtVCreditOfThisYear) {


							if (WhtVCreditOfThisYear.appliedToTransaction_internalid) {
								WhtVCreditsOfThisYear_NoEmptyLinks.push(WhtVCreditOfThisYear);
							}


						});

						WhtVCreditsOfThisYear = JSON.parse(JSON.stringify(WhtVCreditsOfThisYear_NoEmptyLinks));

						var CURecordsFilters = [];
						CURecordsFilters.push(new nlobjSearchFilter('custrecord_il_cu_anno_cu', null, 'equalto', year)); // year
						if (isOW) {
							CURecordsFilters.push(new nlobjSearchFilter('custrecord_il_cu_subsidiary', null, 'is', SubsidiaryId)); // SubsidiaryId
						}

						var CURecords = Search.getResults({
							ssid: 'customsearch_il_cu_daticertificazione',
							filters: CURecordsFilters
						});

						var CURecordsDefinitive = [];
						var CURecordsNotDefinitive = [];
						_.each(CURecords, function (CURecord) {
							if (CURecord.custrecord_il_cu_datidefinitivi == 'T') {
								CURecordsDefinitive.push(JSON.parse(JSON.stringify(CURecord)));
							} else {
								CURecordsNotDefinitive.push(JSON.parse(JSON.stringify(CURecord)));
							}
						});

						var AlreadyRecordedVendors_IndexByIdVendor = _.indexBy(CURecords, 'custrecord_il_cu_vendor');
						var NotDefinitiveVendors_IndexByIdVendor = _.indexBy(CURecordsNotDefinitive, 'custrecord_il_cu_vendor');

						var WhtVCreditsOfThisYear_GrpByVendor = _.groupBy(WhtVCreditsOfThisYear, 'vendor_internalid');
						var WhtVCreditsOfThisYear_IndexByBillId = _.groupBy(WhtVCreditsOfThisYear, 'appliedToTransaction_internalid');

						var TotaleTransazioniDaProcessare = WhtVCreditsOfThisYear.length;

						var WhtBillsPaidThisYearIDs = [];
						var TotalePercipientiDaProcessare = 0;
						var TotalePercipientiCheProcesseremo = 0;
						var AllPercipientiHaveRecordsInizialized = true;
						var AllPercipientiHaveRecordsStored = true;

						var PercipientiCorrenti = 0;

						var PercipientiIncluded = {};
						var PercipientiExcluded = {};

						_.each(WhtVCreditsOfThisYear_GrpByVendor, function (VendorWhtVCreditsOfThisYear, vendorId) {

							if (typeof AlreadyRecordedVendors_IndexByIdVendor[vendorId] == 'undefined') {
								AllPercipientiHaveRecordsInizialized = false;
								PercipientiIncluded[vendorId] = vendorId;
							} else {
								PercipientiExcluded[vendorId] = vendorId;
							}

						});

						if (AllPercipientiHaveRecordsInizialized) {
							_.each(WhtVCreditsOfThisYear_GrpByVendor, function (VendorWhtVCreditsOfThisYear, vendorId) {

								if (typeof NotDefinitiveVendors_IndexByIdVendor[vendorId] != 'undefined') {
									AllPercipientiHaveRecordsStored = false;
									PercipientiIncluded[vendorId] = vendorId;


								} else {
									PercipientiExcluded[vendorId] = vendorId;
								}
							});
						}


						_.each(WhtVCreditsOfThisYear_GrpByVendor, function (VendorWhtVCreditsOfThisYear, vendorId) {


							if (typeof PercipientiIncluded[vendorId] != 'undefined') {
								if (PercipientiCorrenti < maxPercipientiManaged) {
									_.each(VendorWhtVCreditsOfThisYear, function (VendorWhtVCreditOfThisYear) {
										WhtBillsPaidThisYearIDs.push(VendorWhtVCreditOfThisYear.appliedToTransaction_internalid)
									});

									TotalePercipientiCheProcesseremo++;
								}
								PercipientiCorrenti++;
							}

							TotalePercipientiDaProcessare++;


						});

						var TotaleTransazioniCheProcesseremo = WhtBillsPaidThisYearIDs.length;

						var WhtBillsPaidThisYear = [];
						var WhtBillsPayments = [];
						var WhtBillsPayments_indexByBillID = {};


						if (WhtBillsPaidThisYearIDs.length > 0) {

							var i, j, WhtBillsPaidThisYearIDs_chunk;
							for (i = 0, j = WhtBillsPaidThisYearIDs.length; i < j; i += maxTransactionManagedForFilter) {
								WhtBillsPaidThisYearIDs_chunk = WhtBillsPaidThisYearIDs.slice(i, i + maxTransactionManagedForFilter);

								var WhtBillsPaidThisYear_chunk = Search.getResults({
									ssid: 'customsearch_clu_il_whtreport_bills',
									filters: [new nlobjSearchFilter('internalid', null, 'anyof', WhtBillsPaidThisYearIDs_chunk)],
									cols: [{name: 'firstname', join:'vendor'}, {name: 'lastname', join:'vendor'}]
								});

								var FilterExpression = [[[["type", "anyof", "VendPymt"], "AND", ["mainline", "is", "F"], "AND", ["trandate", "within", startYearDate, endYearDate]], "OR", [["type", "anyof", "Journal"], "AND", ["trandate", "within", startYearDatePrev, endYearDate]]], "AND", ["appliedtotransaction", "anyof", WhtBillsPaidThisYearIDs_chunk], "AND", ["appliedtotransaction.type", "anyof", "VendBill"]];

								var WhtBillsPayments_chunk = Search.getResults({
									ssid: 'customsearch_il_cu_payments',
									filters: {expr: FilterExpression}
								});

								WhtBillsPaidThisYear = WhtBillsPaidThisYear.concat(WhtBillsPaidThisYear_chunk);
								WhtBillsPayments = WhtBillsPayments.concat(WhtBillsPayments_chunk);

							}

							//


							var billId;
							var amountPaid;
							_.each(WhtBillsPayments, function (WhtBillsPayment) {
								billId = WhtBillsPayment.appliedtotransaction;
								amountPaid = parseFloat(WhtBillsPayment.appliedtolinkamount);

								if (billId) {
									if (typeof WhtBillsPayments_indexByBillID[billId] == 'undefined') {
										WhtBillsPayments_indexByBillID[billId] = {};
										WhtBillsPayments_indexByBillID[billId].amountPaidThisYear = 0;
									}

									WhtBillsPayments_indexByBillID[billId].amountPaidThisYear += amountPaid;
								}

							});
						}
						;

						var WhtBillsPaidThisYear_Lite = _mapWHTLines(WhtBillsPaidThisYear);

						var VendorsIDs = _.unique(_.pluck(WhtBillsPaidThisYear_Lite, 'vendorId'));

						var codiceCus = _.unique(_.pluck(WhtBillsPaidThisYear_Lite, 'codiceCU'));

						var ExtractedBillsIDs_IndexByID = _.indexBy(WhtBillsPaidThisYear_Lite, 'internalid');

						var OriginalLinkForViewBill = nlapiResolveURL('RECORD', 'vendorbill', 1, 'EDIT');
						// var LinkForViewVendor = nlapiResolveURL('RECORD', 'vendor' , 1, 'EDIT');

						_.each(WhtBillsPaidThisYearIDs, function (WhtBillPaidThisYearIDs) {

							if (WhtBillPaidThisYearIDs == '299439' || WhtBillPaidThisYearIDs == 299439) {
								var Debug299439 = true;
							}

							if (typeof ExtractedBillsIDs_IndexByID[WhtBillPaidThisYearIDs] == 'undefined' && WhtBillPaidThisYearIDs != 860368) {

								var LinkForViewBill = OriginalLinkForViewBill.replace('&id=1', '&id=' + WhtBillPaidThisYearIDs).replace('id=1', 'id=' + WhtBillPaidThisYearIDs).replace('&e=T', '');

								MissingBills.push({
									WhtBillPaidThisYearIDs: WhtBillPaidThisYearIDs,
									LinkForViewBill: LinkForViewBill
								});
							}
						});

						// TODO ordinare i vendors per come vogliono essere processati
						//var WhtBillsPaidThisYear_GrpByVendorId = _.groupBy(WhtBillsPaidThisYear_Lite, 'vendorId');
						var WhtBillsPaidThisYear_GrpByVendorId = _.groupBy(WhtBillsPaidThisYear_Lite, function (line) {
							return line.vendorId + '_' + line.codiceCU;
						});

						_.each(VendorsIDs, function (VendorID) {
							var LastTransactionId = '';
							var CurrentTransactionId = '';
							_.each(codiceCus, function (codiceCu) {

								var VendorBillsWHTLines = WhtBillsPaidThisYear_GrpByVendorId[VendorID + '_' + codiceCu];


								if (VendorBillsWHTLines) {

									if (VendorBillsWHTLines.length > 0) {

										// if (parseInt(VendorID,10) == 1851){
										//     debugVerdi = true
										// }

										var TipologiaRedittuale = VendorBillsWHTLines[0].tipologiareddwht ? VendorBillsWHTLines[0].tipologiareddwht : 'A';

										var inizializzato = '';
										var datidefinitivi = '';


										if (typeof AlreadyRecordedVendors_IndexByIdVendor[VendorID] != 'undefined') {
											inizializzato = true;

											if (typeof NotDefinitiveVendors_IndexByIdVendor[VendorID] != 'undefined') {
												datidefinitivi = false;
											} else {
												datidefinitivi = true;
											}
										} else {
											inizializzato = false;
											datidefinitivi = false;
										}


										var Percipiente = {
											fornitore: VendorBillsWHTLines[0].vendor_entityid,
											idFornitore: VendorID,
											tipologiaReddituale: TipologiaRedittuale,

											vendor_companyname: VendorBillsWHTLines[0].vendor_companyname || (VendorBillsWHTLines[0].vendor_firstname + ' ' + VendorBillsWHTLines[0].vendor_lastname),
											vendor_country: VendorBillsWHTLines[0].vendor_country,
											vendor_currency_text: VendorBillsWHTLines[0].vendor_currency_text,
											vendor_custentity_clu_il_tipologiareddwht: VendorBillsWHTLines[0].vendor_custentity_clu_il_tipologiareddwht,
											vendor_email: VendorBillsWHTLines[0].vendor_email,
											vendor_entitynumber: VendorBillsWHTLines[0].vendor_entitynumber,
											vendor_isperson: VendorBillsWHTLines[0].vendor_isperson,

											inizializzato: inizializzato ? 'si' : 'no',
											datidefinitivi: datidefinitivi ? 'si' : 'no',

											AmmontareLordoCorrisposto: 0,
											SpeseRimborsate: 0,
											AltreSommeNonSoggetteARitenuta: 0,
											Imponibile: 0,
											RitenuteATitoloAcconto: 0,
											transactions_lines: [],
											Excl_transactions_lines: [],
											transactions_mainlines_data: {}
										};

										_.each(VendorBillsWHTLines, function (VendorBillsWHTLine) {

											CurrentTransactionId = VendorBillsWHTLine.internalid;

											if (typeof Percipiente.transactions_mainlines_data[CurrentTransactionId] == 'undefined') {
												Percipiente.transactions_mainlines_data[CurrentTransactionId] = {};

												var TotaleDaPagare = 0;
												var TotalePagato = 0;
												var PercDichiarata = 0;
												var TotaleRitenutaPagata = 0;
												if (VendorBillsWHTLine.total) {
													TotaleDaPagare = parseFloat(VendorBillsWHTLine.total);
												}

												if (typeof WhtBillsPayments_indexByBillID[CurrentTransactionId] != 'undefined') {
													TotalePagato = parseFloat(WhtBillsPayments_indexByBillID[CurrentTransactionId].amountPaidThisYear);
												}

												if (typeof WhtVCreditsOfThisYear_IndexByBillId[CurrentTransactionId] != 'undefined') {
													_.each(WhtVCreditsOfThisYear_IndexByBillId[CurrentTransactionId], function (WhtVCreditOfThisYear_IndexByBillId) {
														TotaleRitenutaPagata += parseFloat(WhtVCreditOfThisYear_IndexByBillId.appliedtolinkamount);
													});
												}

												if (TotalePagato > 0) {
													PercDichiarata = (TotalePagato + TotaleRitenutaPagata) * 100 / TotaleDaPagare;
												}


												Percipiente.transactions_mainlines_data[CurrentTransactionId].TotaleDaPagare = TotaleDaPagare;
												Percipiente.transactions_mainlines_data[CurrentTransactionId].TotalePagato = TotalePagato;
												Percipiente.transactions_mainlines_data[CurrentTransactionId].TotaleRitenutaPagata = TotaleRitenutaPagata;
												Percipiente.transactions_mainlines_data[CurrentTransactionId].PercDichiarata = PercDichiarata;
											}

											var witaxrate = 0;
											if (VendorBillsWHTLine.witaxrate) {
												witaxrate = parseFloat(VendorBillsWHTLine.witaxrate);
											} else {
												if (VendorBillsWHTLine.witaxrate_exp) {
													witaxrate = parseFloat(VendorBillsWHTLine.witaxrate_exp);
												}
											}

											var AmmontareLordoCorrisposto = 0;
											var Imponibile = 0;
											var SpeseRimborsate = 0;

											if (VendorBillsWHTLine.signedamount) {
												AmmontareLordoCorrisposto = parseFloat(VendorBillsWHTLine.signedamount);
											}

											var signedamountIsNegative = false;
											if (VendorBillsWHTLine.signedamount) {
												var signedamount = parseFloat(VendorBillsWHTLine.signedamount);

												if (signedamount < 0) {
													signedamountIsNegative = true;
												}
											}

											if (witaxrate > 0) {
												Imponibile = VendorBillsWHTLine.witaxbaseamount;
											}

											if (signedamount < 0) {
												Imponibile = Imponibile * -1;
											}

											var AltreSommeNonSoggetteARitenuta = AmmontareLordoCorrisposto - Imponibile;

											var RitenuteATitoloAcconto = 0;

											if (VendorBillsWHTLine.witaxamount) {
												RitenuteATitoloAcconto = parseFloat(VendorBillsWHTLine.witaxamount);
											}

											Percipiente.codice = codiceCu;

											var PercDichiarata = 100;

											if (typeof Percipiente.transactions_mainlines_data[VendorBillsWHTLine.internalid] != 'undefined') {
												PercDichiarata = Percipiente.transactions_mainlines_data[VendorBillsWHTLine.internalid].PercDichiarata;
											}

											var AmmontareLordoCorrispostoView = AmmontareLordoCorrisposto * PercDichiarata / 100;
											var AltreSommeNonSoggetteARitenutaView = AltreSommeNonSoggetteARitenuta * PercDichiarata / 100;
											var ImponibileView = Imponibile * PercDichiarata / 100;
											var RitenuteATitoloAccontoView = RitenuteATitoloAcconto * PercDichiarata / 100;

											if ((!signedamountIsNegative) || (signedamountIsNegative && witaxrate > 0)) {
												Percipiente.AmmontareLordoCorrisposto += AmmontareLordoCorrispostoView;
												Percipiente.AltreSommeNonSoggetteARitenuta += AltreSommeNonSoggetteARitenutaView;
												Percipiente.Imponibile += ImponibileView;
												Percipiente.RitenuteATitoloAcconto += RitenuteATitoloAccontoView;
												if (TipologiaRedittuale == 'M') {
													Percipiente.SpeseRimborsate += AltreSommeNonSoggetteARitenutaView;
												}

											}

											var transaction = {
												internalid: VendorBillsWHTLine.internalid,
												date: VendorBillsWHTLine.trandate,
												number: VendorBillsWHTLine.tranid,
												lineNumber: VendorBillsWHTLine.linesequencenumber,
												AmmontareLordoCorrisposto: AmmontareLordoCorrisposto,
												AltreSommeNonSoggetteARitenuta: AltreSommeNonSoggetteARitenuta,
												Imponibile: Imponibile,
												RitenuteATitoloAcconto: VendorBillsWHTLine.witaxamount,
												AmmontareLordoCorrispostoView: AmmontareLordoCorrispostoView,
												AltreSommeNonSoggetteARitenutaView: AltreSommeNonSoggetteARitenutaView,
												ImponibileView: ImponibileView,
												RitenuteATitoloAccontoView: RitenuteATitoloAccontoView,
												witaxrate: witaxrate,
												amount: VendorBillsWHTLine.amount
											};

											if (signedamountIsNegative && witaxrate == 0) {
												Percipiente.Excl_transactions_lines.push(transaction);
											} else {
												Percipiente.transactions_lines.push(transaction);
											}
										});
										Percipienti.push(Percipiente);
									}

								}
							});
						});

						if (action == 'Initiate' || action == 'Update') {

							var UpdateVendorsFileContent = {};
							UpdateVendorsFileContent.year = year;
							UpdateVendorsFileContent.allowUpdate = false;
							UpdateVendorsFileContent.subsidiary_id = SubsidiaryId;
							UpdateVendorsFileContent.vendors = [];

							var rec = {};
							_.each(Percipienti, function(Percipiente){
								if(typeof rec[Percipiente.idFornitore] == 'undefined'){
									rec[Percipiente.idFornitore] = [];
								}
								if (typeof Percipiente.AltreSommeNonSoggetteARitenuta != 'undefined') {
									if (typeof Percipiente.AltreSommeNonSoggetteARitenuta == 'string') {
										Percipiente.AltreSommeNonSoggetteARitenuta = parseFloat(Percipiente.AltreSommeNonSoggetteARitenuta);
									}
									if (Percipiente.AltreSommeNonSoggetteARitenuta == 0) {
										if(rec[Percipiente.idFornitore].indexOf('') == -1){
											rec[Percipiente.idFornitore].push('');
										}
										Percipiente.codice = '';
									}else{
										var codice = Percipiente.codice == '' ? '21' : Percipiente.codice;
										Percipiente.codice = codice;
										if(rec[Percipiente.idFornitore].indexOf(codice) == -1){
											rec[Percipiente.idFornitore].push(codice);
										}
									}
								}else{
									Percipiente.codice = Percipiente.codice == '' ? '21' : Percipiente.codice;
								}
							});
							nlapiLogExecution('AUDIT', 'TEST2021', 'rec: ' + JSON.stringify(rec));
							nlapiLogExecution('AUDIT', 'TEST2021', 'Percipienti: ' + JSON.stringify(Percipienti));

							if (action == 'Initiate') {
								nlapiLogExecution('AUDIT', 'Schedule status', 'VendorsIDs: ' + JSON.stringify(VendorsIDs));

								_.each(rec, function(codes, vendorId){
									_.each(codes, function(code){
										var vendorData = {
											vendor_id: vendorId,
											amm_lordo_corrisposto: 0,
											imponibile: 0,
											altre_somme_non_rit: 0,
											ritenute_acconto: 0,
											spese_rimborsate: 0,
											codice: code
										};
										UpdateVendorsFileContent.vendors.push(vendorData);
									});
								});
							}
							else {
								UpdateVendorsFileContent.allowUpdate = true;

								_.each(Percipienti, function (Percipiente) {
									var vendorData = {
										vendor_id: Percipiente.idFornitore,
										amm_lordo_corrisposto: Percipiente.AmmontareLordoCorrisposto,
										imponibile: Percipiente.Imponibile,
										altre_somme_non_rit: Percipiente.AltreSommeNonSoggetteARitenuta,
										ritenute_acconto: Percipiente.RitenuteATitoloAcconto,
										spese_rimborsate: Percipiente.SpeseRimborsate,
										is_definitive: 'T',

										tipologiaReddituale: Percipiente.tipologiaReddituale, // 	custrecord_il_cu_causale
										codice: Percipiente.codice, // custrecord_il_cu_codice SE EMPTY METTO '21'

										vendor_custentity_clu_il_tipologiareddwht: Percipiente.vendor_custentity_clu_il_tipologiareddwht, // 	custrecord_il_cu_causale_vendor
										vendor_email: Percipiente.vendor_email, // 	custrecord_il_cu_email
										vendor_isperson: Percipiente.vendor_isperson //custrecord_il_cu_isindividual
									};
									UpdateVendorsFileContent.vendors.push(vendorData);
								});
							}
							nlapiLogExecution('AUDIT', 'TEST2021', 'UpdateVendorsFileContent.vendors: ' + JSON.stringify(UpdateVendorsFileContent.vendors));


							var UniqueFileName = getRandString(10, '#A') + '.json';
							var UpdateVendorsFile = nlapiCreateFile(UniqueFileName, 'PLAINTEXT', JSON.stringify(UpdateVendorsFileContent));
							UpdateVendorsFile.setFolder(-15);
							var UpdateVendorsFileId = nlapiSubmitFile(UpdateVendorsFile);

							nlapiLogExecution('AUDIT', 'Schedule status', 'UpdateVendorsFileId: ' + UpdateVendorsFileId);

							var UniqueStatusFileName = getRandString(10, '#A') + '.json';
							var StatusFile = nlapiCreateFile(UniqueStatusFileName, 'PLAINTEXT', JSON.stringify({}));
							StatusFile.setFolder(-15);
							var StatusFileId = nlapiSubmitFile(StatusFile);

							nlapiLogExecution('AUDIT', 'Schedule status', 'StatusFileId: ' + StatusFileId);

							var scriptParam = {};
							scriptParam['custscript_il_cu_file_vendors_to_process'] = UpdateVendorsFileId;
							scriptParam['custscript_il_cu_statusfilename'] = UniqueStatusFileName;

							var status = 'UNKNOWN';

							var schedRes = nlapiScheduleScript(
								'customscript_il_cu_upsert_dati_cu',
								'customdeploy_il_cu_upsert_dati_cu',
								scriptParam);

							if (!schedRes) {
								status = 'INVALID'
							}

							nlapiLogExecution('AUDIT', 'Schedule status', 'schedRes: ' + schedRes);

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

							nlapiLogExecution('AUDIT', 'Schedule status', 'status: ' + status);

							ListHtmlLayout.debugData.UpdateVendorsFileId = UpdateVendorsFileId;
							ListHtmlLayout.debugData.StatusFileId = StatusFileId;
							ListHtmlLayout.debugData.MissingBills = MissingBills;


							CustomForm.addButton('custpage_btn_update', 'Refresh', 'refreshCreationStatus()');

							nlapiGetContext().setSessionObject('sessionStatusFileId_CU', StatusFileId);
							nlapiGetContext().setSessionObject('VendorsIdToUpdate', VendorsIDs.length);

							ListHtmlLayout.status = status;
						}

						ListHtmlLayout.MissingBills = MissingBills;


						if (action == 'Reload') {


							var sessionStatusFileId_CU = nlapiGetContext().getSessionObject('sessionStatusFileId_CU');
							var NumberOfVendorsToUpdate = nlapiGetContext().getSessionObject('VendorsIdToUpdate');

							var StatusFile = nlapiLoadFile(sessionStatusFileId_CU);

							var StatusFileJSON = StatusFile.getValue();

							var StatusFileContent = JSON.parse(StatusFileJSON);

							ListHtmlLayout.StatusFileJSON = StatusFileJSON;
							ListHtmlLayout.NumberOfVendorsToUpdate = NumberOfVendorsToUpdate;

							CustomForm.addButton('custpage_btn_update', 'Refresh', 'refreshCreationStatus()');
						}

						ListHtmlLayout.TotalePercipientiDaProcessare = TotalePercipientiDaProcessare;
						ListHtmlLayout.TotalePercipientiCheProcesseremo = TotalePercipientiCheProcesseremo;
						ListHtmlLayout.TotaleTransazioniDaProcessare = TotaleTransazioniDaProcessare;
						ListHtmlLayout.TotaleTransazioniCheProcesseremo = TotaleTransazioniCheProcesseremo;
						ListHtmlLayout.TotalPercipientiRecordExist = CURecords.length;
						ListHtmlLayout.TotalPercipientiRecordExistDefinitive = CURecordsDefinitive.length;

						ListHtmlLayout.TotalPercipientiRecordExistDefinitive = CURecordsDefinitive.length;

						ListHtmlLayout.CurrentBillCreditsLength = WhtBillsPaidThisYearIDs.length;
						ListHtmlLayout.WhtBillsPayments_indexByBillID = WhtBillsPayments_indexByBillID;

						ListHtmlLayout.debugData.WhtVCreditsOfThisYear = WhtVCreditsOfThisYear;
						ListHtmlLayout.debugData.WhtBillsPaidThisYear = WhtBillsPaidThisYear;
						ListHtmlLayout.debugData.WhtBillsPayments = WhtBillsPayments;
						ListHtmlLayout.debugData.Percipienti = Percipienti;
						ListHtmlLayout.debugData.WhtBillsPayments_indexByBillID = WhtBillsPayments_indexByBillID;

						var custpage_updatedefinitive = CustomForm.addField("custpage_updatedefinitive", "checkbox", "Seleziona/deseleziona tutti i dati percipienti come definitivi", null, "cust_filters");
						custpage_updatedefinitive.setDefaultValue('T');
						custpage_updatedefinitive.setDisplayType('hidden');

						if (request.getParameter('custpage_updatedefinitive')) {
							custpage_updatedefinitive.setDefaultValue(request.getParameter('custpage_updatedefinitive'));
						}

						if ((Percipienti.length) && action != 'Initiate' && action != 'Reload') {

							if (!AllPercipientiHaveRecordsInizialized) {
								debugAction = 'Risultati';
								CustomForm.addButton('custpage_btn_update', 'Inizializza dati percipienti', 'scheduleVendorsUpdateForCreation()');
							} else {
								if (!AllPercipientiHaveRecordsStored && action != 'Update') {
									CustomForm.addButton('custpage_btn_update', 'Rendi dati definitivi', 'scheduleVendorsUpdate()');
								} else {

									if (GenerateTxTEnabled && action != 'Update') {
										CustomForm.addButton('custpage_btn_generate', 'Genera dichiarazione', 'generateCU()');
									}
								}
							}


						} else {
							if (Percipienti) {
								if (!TotalePercipientiDaProcessare) {
									TotalePercipientiDaProcessare = 0;
								}
								if (Percipienti.length == 0 && AllPercipientiHaveRecordsInizialized && AllPercipientiHaveRecordsStored && TotalePercipientiDaProcessare > 0 && action != 'Reload') {
									if (GenerateTxTEnabled && action != 'Update') {
										CustomForm.addButton('custpage_btn_generate', 'Genera dichiarazione', 'generateCU()');
									}
								}
							}

						}
					}

					if (WhtBillsPaidThisYearIDs && WhtBillsPaidThisYearIDs.length > 0) {
						if (AllPercipientiHaveRecordsStored) {
							if (AllPercipientiHaveRecordsInizialized) {
								debugAction = 'Tutti i dati sono stati memorizzati. Per controllarli e/o per riprocessarli usare apposita ricerca salvata. ';
								Percipienti = [];
							}
						}
					} else {
						debugAction = 'Tutti i dati sono stati memorizzati. Per controllarli e/o per riprocessarli usare apposita ricerca salvata. ';
					}

					if (!action) {
						debugAction = 'Seleziona anno dichiarazione e subsidiary';
					}

					ListHtmlLayout.debugAction = debugAction;
					ListHtmlLayout.MissingBills = MissingBills;
					ListHtmlLayout.CanPressButtons = (MissingBills.length == 0);
					ListHtmlLayout.action = action;
					ListHtmlLayout.Percipienti = Percipienti;
					ListHtmlLayout.debugModeTemplate = debugModeTemplate;
					ListHtmlLayout.debugMode = debugMode;
					ListHtmlLayout.showDetails = showDetails;

					var buildListHtmlLayout = _.template(WHTReportHTMLTemplate);
					var mergedListHtmlLayout = buildListHtmlLayout(ListHtmlLayout);

					FormFields['custpage_output'].setDefaultValue(mergedListHtmlLayout);

				}
			}

			response.writePage(CustomForm);


		};

		var _mapWHTLines = function (WhtBillsPaidThisYear) {

			var WHTLines = _.map(WhtBillsPaidThisYear, function (WhtBillPaidThisYear) {

				var witaxbaseamount = 0;
				var NetAmount = 0;
				var Taxamount = 0;
				var GrossAmount = 0;
				var witaxamount = 0;

				if (!WhtBillPaidThisYear.custcol_4601_witaxbaseamount) {
					witaxbaseamount = 0;
				} else {
					witaxbaseamount = parseFloat(WhtBillPaidThisYear.custcol_4601_witaxbaseamount, 10);
					if (witaxbaseamount < 0) {
						witaxbaseamount = witaxbaseamount * -1;
					}
				}


				if (!WhtBillPaidThisYear.amount) {
					NetAmount = 0;
				} else {
					NetAmount = parseFloat(WhtBillPaidThisYear.amount, 10);
					if (NetAmount < 0) {
						NetAmount = NetAmount * -1;
					}
				}


				if (!WhtBillPaidThisYear.taxamount) {
					Taxamount = 0;
				} else {
					Taxamount = parseFloat(WhtBillPaidThisYear.taxamount, 10);
					Taxamount = Taxamount * -1;
				}

				GrossAmount = NetAmount + Taxamount;

				if (!WhtBillPaidThisYear.custcol_4601_witaxamount) {
					witaxamount = 0;
				} else {
					witaxamount = parseFloat(WhtBillPaidThisYear.custcol_4601_witaxamount, 10);
					witaxamount = witaxamount * -1;
				}


				return {
					witaxbaseamount: witaxbaseamount,
					vendor_entityid: WhtBillPaidThisYear.vendor_entityid,
					internalid: WhtBillPaidThisYear.internalid,
					witaxrate: WhtBillPaidThisYear.custcol_4601_witaxrate,
					witaxrate_exp: WhtBillPaidThisYear.custcol_4601_witaxrate_exp,
					trandate: WhtBillPaidThisYear.trandate,
					tranid: WhtBillPaidThisYear.tranid,
					witaxamount: witaxamount,
					NetAmount: NetAmount,
					amount: WhtBillPaidThisYear.amount,
					signedamount: WhtBillPaidThisYear.signedamount,
					Taxamount: Taxamount,
					GrossAmount: GrossAmount,
					total: WhtBillPaidThisYear.total,
					linesequencenumber: WhtBillPaidThisYear.linesequencenumber,
					tipologiareddwht: WhtBillPaidThisYear.custbody_clu_il_tipologiareddwht_text,
					codiceCU: WhtBillPaidThisYear.custcol_il_cu_codice_cu_text ? WhtBillPaidThisYear.custcol_il_cu_codice_cu_text.replace('Codice ', '') : WhtBillPaidThisYear.custcol_il_cu_codice_cu,

					vendor_companyname: WhtBillPaidThisYear.vendor_companyname || (WhtBillPaidThisYear.vendor_firstname + ' ' + WhtBillPaidThisYear.vendor_lastname),
					vendor_country: WhtBillPaidThisYear.vendor_country,
					vendor_currency_text: WhtBillPaidThisYear.vendor_currency_text,
					vendor_custentity_clu_il_tipologiareddwht: WhtBillPaidThisYear.vendor_custentity_clu_il_tipologiareddwht,
					vendor_email: WhtBillPaidThisYear.vendor_email,
					vendor_entitynumber: WhtBillPaidThisYear.vendor_entitynumber,
					vendor_isperson: WhtBillPaidThisYear.vendor_isperson,
					vendorId: WhtBillPaidThisYear.vendor_internalid
				}
			});

			return WHTLines
		};

		var formatNumberForScreen = function (value) {

			var rounded = 0;
			if (value) {
				rounded = Math.round(value * 100) / 100;

				if (!isNaN(rounded)) {
					rounded = rounded.toFixed(2)
				}
			}


			return rounded;
		}

		var LogJSONIfDebug = function (filename, filecontent) {
			if (debugMode) {
				_CreateJSONFile(filename, filecontent);
			}
		}

		return {
			drawForm: _drawForm
		}
	});

drawForm = function (request, response) {
	return require('WhtReportByPeriodVendor2k9').drawForm(request, response);
};

