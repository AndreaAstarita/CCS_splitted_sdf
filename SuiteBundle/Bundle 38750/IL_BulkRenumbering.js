// -------------------------------------------------------------------------------
// source files tracked by: COMMIT="9653520dc43121ce5ecda01c870b3046a98feb4a", TAG="9653520dc43121ce5ecda01c870b3046a98feb4a"
//    C:\_Clustin\ExtLibraries\almond\0.3.1\almond.min.js
//    C:\_Clustin\ExtLibraries\underscore\1.8.3\underscore.min.js
//    C:\_Clustin\CLU_Libs\Logger\v1\SL_Log.js
//    C:\_Clustin\CLU_Libs\ObjectBaseExtender\v1\SL_Object.js
//    C:\_Clustin\CLU_Libs\ScheduledScriptHandler\v1\SL_ScheduledScripts.js
//    C:\_Clustin\CLU_Libs\Searches\v3\CLU_Searches_v3.js
//    C:\_Clustin\CLU_Libs\Searches\v1\CLU_Searches.js
//    modules\CONFIG\modules\CONFIG_Model.js
//    C:\_Clustin\CLU_Libs\SearchesNOAMD\v3\CLU_Searches_v3.js
//    units\Numbering\libraries\IAL_SectionalTypesEncoder.js
//    units\Numbering\libraries\IAL_SectionalMaxAndGaps.js
//    units\Numbering\modules\IAL_numbering.js
//    units\Numbering\modules\IL_NumberingConfig.js
//    units\EInvoice\modules\IL_Sequence_Number.js
//    units\Numbering\scheduled\IL_BulkRenumbering.js
// -------------------------------------------------------------------------------
if (typeof require == 'undefined'){
    var requirejs,require,define;!function(e){function n(e,n){return y.call(e,n)}function r(e,n){var r,i,t,o,u,f,l,c,s,p,a,d=n&&n.split("/"),g=h.map,m=g&&g["*"]||{};if(e&&"."===e.charAt(0))if(n){for(e=e.split("/"),u=e.length-1,h.nodeIdCompat&&v.test(e[u])&&(e[u]=e[u].replace(v,"")),e=d.slice(0,d.length-1).concat(e),s=0;s<e.length;s+=1)if(a=e[s],"."===a)e.splice(s,1),s-=1;else if(".."===a){if(1===s&&(".."===e[2]||".."===e[0]))break;s>0&&(e.splice(s-1,2),s-=2)}e=e.join("/")}else 0===e.indexOf("./")&&(e=e.substring(2));if((d||m)&&g){for(r=e.split("/"),s=r.length;s>0;s-=1){if(i=r.slice(0,s).join("/"),d)for(p=d.length;p>0;p-=1)if(t=g[d.slice(0,p).join("/")],t&&(t=t[i])){o=t,f=s;break}if(o)break;!l&&m&&m[i]&&(l=m[i],c=s)}!o&&l&&(o=l,f=c),o&&(r.splice(0,f,o),e=r.join("/"))}return e}function i(n,r){return function(){var i=j.call(arguments,0);return"string"!=typeof i[0]&&1===i.length&&i.push(null),s.apply(e,i.concat([n,r]))}}function t(e){return function(n){return r(n,e)}}function o(e){return function(n){d[e]=n}}function u(r){if(n(g,r)){var i=g[r];delete g[r],m[r]=!0,c.apply(e,i)}if(!n(d,r)&&!n(m,r))throw new Error("No "+r);return d[r]}function f(e){var n,r=e?e.indexOf("!"):-1;return r>-1&&(n=e.substring(0,r),e=e.substring(r+1,e.length)),[n,e]}function l(e){return function(){return h&&h.config&&h.config[e]||{}}}var c,s,p,a,d={},g={},h={},m={},y=Object.prototype.hasOwnProperty,j=[].slice,v=/\.js$/;p=function(e,n){var i,o=f(e),l=o[0];return e=o[1],l&&(l=r(l,n),i=u(l)),l?e=i&&i.normalize?i.normalize(e,t(n)):r(e,n):(e=r(e,n),o=f(e),l=o[0],e=o[1],l&&(i=u(l))),{f:l?l+"!"+e:e,n:e,pr:l,p:i}},a={require:function(e){return i(e)},exports:function(e){var n=d[e];return"undefined"!=typeof n?n:d[e]={}},module:function(e){return{id:e,uri:"",exports:d[e],config:l(e)}}},c=function(r,t,f,l){var c,s,h,y,j,v,x=[],b=typeof f;if(l=l||r,"undefined"===b||"function"===b){for(t=!t.length&&f.length?["require","exports","module"]:t,j=0;j<t.length;j+=1)if(y=p(t[j],l),s=y.f,"require"===s)x[j]=a.require(r);else if("exports"===s)x[j]=a.exports(r),v=!0;else if("module"===s)c=x[j]=a.module(r);else if(n(d,s)||n(g,s)||n(m,s))x[j]=u(s);else{if(!y.p)throw new Error(r+" missing "+s);y.p.load(y.n,i(l,!0),o(s),{}),x[j]=d[s]}h=f?f.apply(d[r],x):void 0,r&&(c&&c.exports!==e&&c.exports!==d[r]?d[r]=c.exports:h===e&&v||(d[r]=h))}else r&&(d[r]=f)},requirejs=require=s=function(n,r,i,t,o){if("string"==typeof n)return a[n]?a[n](r):u(p(n,r).f);if(!n.splice){if(h=n,h.deps&&s(h.deps,h.callback),!r)return;r.splice?(n=r,r=i,i=null):n=e}return r=r||function(){},"function"==typeof i&&(i=t,t=o),t?c(e,n,r,i):setTimeout(function(){c(e,n,r,i)},4),s},s.config=function(e){return s(e)},requirejs._defined=d,define=function(e,r,i){if("string"!=typeof e)throw new Error("See almond README: incorrect module build, no module name");r.splice||(i=r,r=[]),n(d,e)||n(g,e)||(g[e]=[e,r,i])},define.amd={jQuery:!0}}();
}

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
            EncodedUniqueKeyObj.NSCountriesCodeISOCode = 'ZZZZ'
        }
    }

    EncodedUniqueKey = EncodedUniqueKeyObj.ApplyToTranTypeId + '|'
        + EncodedUniqueKeyObj.getCountryFld + EncodedUniqueKeyObj.NSCountriesCodeISOCode + '|'
        + EncodedUniqueKeyObj.isRchVat + '|'
        + EncodedUniqueKeyObj.isPreviousYearVat + '|'
        //+ EncodedUniqueKeyObj.isSuspendedVat + '|'
        + EncodedUniqueKeyObj.isMoss + '|'
        + EncodedUniqueKeyObj.isEinvoice + '|'
        + EncodedUniqueKeyObj.isShippingInvvoice

    return EncodedUniqueKey;
};


var _extractSubsidiarySectionalMaxNumberDate = function (SolarYear,SectionalTypeId,SectionalId, Subsidiary, ExcludeSequenceNumberID) {
    // ***
    var SectionalRegisterFilters = [
        new nlobjSearchFilter('custrecord_il_seqnumb_fiscalyear', null, 'equalTo', SolarYear),
        new nlobjSearchFilter('custrecord_il_seqnumb_sectional', null, 'anyOf', SectionalTypeId),
        new nlobjSearchFilter('custrecord_il_seqnumb_real_sectional', null, 'anyOf', SectionalId),
        new nlobjSearchFilter('custrecord_il_seqnumb_isanerror', null, 'is', 'F')
    ];

    if (ExcludeSequenceNumberID){
        //nlapiLogExecution('AUDIT', '_extractSubsidiarySectionalMaxNumberDate', 'Added Filters: internalid noneof: ' + ExcludeSequenceNumberID);
        SectionalRegisterFilters.push(new nlobjSearchFilter('internalid', null, 'noneOf', ExcludeSequenceNumberID));
    }

    //nlapiLogExecution('AUDIT', '_extractSubsidiarySectionalMaxNumberDate', 'Added Filters: SolarYear ' + SolarYear + ' custrecord_il_seqnumb_sectional: ' + SectionalTypeId);
    //nlapiLogExecution('AUDIT', '_extractSubsidiarySectionalMaxNumberDate', 'Added Filters: custrecord_il_seqnumb_real_sectional: ' + SectionalId);

    var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');

    if (isOW){
        SectionalRegisterFilters.push(new nlobjSearchFilter('custrecord_il_seqnumb_subsidiary', null, 'anyOf', Subsidiary));
        //nlapiLogExecution('AUDIT', '_extractSubsidiarySectionalMaxNumberDate', 'Added Filters: custrecord_il_seqnumb_subsidiary: ' + Subsidiary);
    }

    //nlapiLogExecution('AUDIT', '_extractSubsidiarySectionalMaxNumberDate', 'going to get SectionalRegisterSrc SolarYear: ' + SolarYear + ' isOW: ' + isOW);

    var SectionalRegisterSrc = getResults({
        ssid: 'customsearch_clu_il_seqnumb_sectionals',
        filters: SectionalRegisterFilters
    });

    //nlapiLogExecution('AUDIT', '_extractSubsidiarySectionalMaxNumberDate', '3 SectionalRegister: ' + JSON.stringify(SectionalRegisterSrc));


    return SectionalRegisterSrc;
};

var _extractSubsidiarySectionalDateGapsAndErrors = function (SolarYear,SectionalTypeId,SectionalId,Subsidiary,CurrentDate, ExtractOnlyErrors, CurrentYear) {
    // ***
    //nlapiLogExecution('AUDIT', '_extractSubsidiarySectionalDateGapsAndErrors', 'Added Filters to basic search: Fix error relations for this solar year');
    var SectionalRegisterFilters = [

        new nlobjSearchFilter('custrecord_il_seqnumb_fiscalyear', null, 'equalTo', SolarYear),
    ];

    if (ExtractOnlyErrors){
        SectionalRegisterFilters.push(new nlobjSearchFilter('custrecord_il_seqnumb_isanerror', null, 'is', 'T'));
        SectionalRegisterFilters.push(new nlobjSearchFilter('custrecord_il_seqnumb_is_hole', null, 'is', 'F'));
        //nlapiLogExecution('AUDIT', '_extractSubsidiarySectionalDateGapsAndErrors', 'Added Filters to basic search: Extract only error and exclude holess');
    }
    else {
        SectionalRegisterFilters.push(new nlobjSearchFilter('custrecord_il_seqnumb_is_hole', null, 'is', 'T'));
        SectionalRegisterFilters.push(new nlobjSearchFilter('custrecord_il_seqnumb_isanerror', null, 'is', 'F'));
        //nlapiLogExecution('AUDIT', '_extractSubsidiarySectionalDateGapsAndErrors', 'Added Filters to basic search: Exclude errors and include holes, in this tran date of this sectional');
        if (CurrentDate){

            if (typeof CurrentDate == 'object'){
                CurrentDate = nlapiDateToString(CurrentDate);
            }

            SectionalRegisterFilters.push(new nlobjSearchFilter('custrecord_il_seqnumb_date', null, 'on', CurrentDate));
            //nlapiLogExecution('AUDIT', '_extractSubsidiarySectionalDateGapsAndErrors', 'Added Filters custrecord_il_seqnumb_date: ' + CurrentDate);

        } else {
            if (CurrentYear){

                var FirstDayOfYear = nlapiDateToString(new Date(CurrentYear,0,1));
                var LastDayOfYear = nlapiDateToString(new Date(CurrentYear,11,31));

                SectionalRegisterFilters.push(new nlobjSearchFilter('custrecord_il_seqnumb_date', null, 'within', [FirstDayOfYear,LastDayOfYear]));
                //nlapiLogExecution('AUDIT', '_extractSubsidiarySectionalDateGapsAndErrors', 'Added Filters custrecord_il_seqnumb_date within: ' + FirstDayOfYear + 'and ' + LastDayOfYear);
            }
        }
        if (SectionalTypeId){
            SectionalRegisterFilters.push(new nlobjSearchFilter('custrecord_il_seqnumb_sectional', null, 'anyOf', SectionalTypeId));
            //nlapiLogExecution('AUDIT', '_extractSubsidiarySectionalDateGapsAndErrors', 'Added Filters: SectionalTypeId: ' + SectionalTypeId);

        }

        SectionalRegisterFilters.push(new nlobjSearchFilter('custrecord_il_seqnumb_real_sectional', null, 'anyOf', SectionalId));
        //nlapiLogExecution('AUDIT', '_extractSubsidiarySectionalDateGapsAndErrors', 'SectionalId: ' + SectionalId);

    }



    var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');

    if (isOW){
        SectionalRegisterFilters.push(new nlobjSearchFilter('custrecord_il_seqnumb_subsidiary', null, 'anyOf', Subsidiary));
        //nlapiLogExecution('AUDIT', '_extractSubsidiarySectionalDateGapsAndErrors', 'Added Filters: custrecord_il_seqnumb_subsidiary: ' + Subsidiary);
    }

    //nlapiLogExecution('AUDIT', '_extractSubsidiarySectionalDateGapsAndErrors', 'SolarYear: ' + SolarYear + ' isOW: ' + isOW);

    var SectionalRegisterSrc = getResults({
        ssid: 'customsearch_clu_il_seqnumb_basic',
        filters: SectionalRegisterFilters
    });

    //nlapiLogExecution('AUDIT', '_extractSubsidiarySectionalDateGapsAndErrors', '4 SectionalRegister: ' + JSON.stringify(SectionalRegisterSrc));

    return SectionalRegisterSrc;
};


define('IL_Numbering', ['module', 'CLU_Searches_v3'],
    function (module, Search) {

        var _languageIsIT = function(){
            return nlapiGetContext().getPreference('LANGUAGE') == 'it_IT'
        };

        var _getAndCreateSequenceNumber = function (options) {

            nlapiLogExecution('AUDIT', '_getAndCreateSequenceNumber', 'options: ' + JSON.stringify(options));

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
                options.maxTries = 20;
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
                return SequenceNumber;
            } else {
                throw 'NUMBFATAL_001 An error as occured tryng to issue a new sequence number from these options (probably used much than maxtries), : ' + JSON.stringify(options);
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

            nlapiLogExecution("AUDIT", "Performance local getVatRecs", "Elapsed Extract_Registers: " + (new Date() - PerformanceStartDate_Extract_Registers));

            var PerformanceStartDate_Extract_SubSectionals = new Date();

            var SubSectionals = [];
            if (Extract_SubSectionals) {
                SubSectionals = Search.getResults({
                    ssid: 'customsearch_clu_il_sectional_subdims',
                    filters: SubSectionalsFilters
                });
            }

            nlapiLogExecution("AUDIT", "Performance local ", "Elapsed Extract_SubSectionals: " + (new Date() - PerformanceStartDate_Extract_SubSectionals));


            var PerformanceStartDate_Extract_SectionalTypes = new Date();

            // Extract only sectional types of this transaction type
            // bef load / bef submit will use different filtering logics

            // Use other filters, as arguments, such as

            // RCH / EINVOICE / COUNrTY (as specified) for improve performance (bef submit)
            // Type

            // TODO_NEW_SECTTYPE OK
            var SectionalTypeFilters = [];
            if (options) {
                nlapiLogExecution("AUDIT", "_getVatRelatedRecords", "Options is not null ");
                if (typeof options.InvECredMemosUseTheSameInvoice != 'undefined') {

                    nlapiLogExecution("AUDIT", "_getVatRelatedRecords", "InvECredMemosUseTheSameInvoice is not null ");

                    if (options.InvECredMemosUseTheSameInvoice) {
                        nlapiLogExecution("AUDIT", "_getVatRelatedRecords", "Excluding merged sectional");
                        SectionalTypeFilters.push(new nlobjSearchFilter('internalid', null, 'noneof', [1, 2]));
                        SectionalTypeFilters.push(new nlobjSearchFilter('internalid', null, 'noneof', [3, 4]));
                    } else {

                        SectionalTypeFilters.push(new nlobjSearchFilter('internalid', null, 'noneof', [21]));
                        SectionalTypeFilters.push(new nlobjSearchFilter('internalid', null, 'noneof', [22]));
                        nlapiLogExecution("AUDIT", "_getVatRelatedRecords", "Excluding single sectionals");
                    }
                }
            }

            if (ExtSectionalTypeFilters) {
                nlapiLogExecution("AUDIT", "Performance _getVatRelatedRecords", "ExtSectionalTypeFilters is not null, adding ext additional filters: " + JSON.stringify(ExtSectionalTypeFilters));

                if (ExtSectionalTypeFilters.tranType){

                    nlapiLogExecution("AUDIT", "Performance _getVatRelatedRecords", "Filtering Transaction type: " + JSON.stringify(ExtSectionalTypeFilters.tranType));
                    //SectionalTypeFilters.push(new nlobjSearchFilter('custrecord_clu_il_secttype_trantype', null, 'anyof', ExtSectionalTypeFilters.tranType));
                    SectionalTypeFilters.push(new nlobjSearchFilter('custrecord_clu_il_secttype_trantypes_clo', null, 'contains', '"nsTypeId":"'+ExtSectionalTypeFilters.tranType+'"'));
                }
            } else {
                nlapiLogExecution("AUDIT", "_getVatRelatedRecords", "ExtSectionalTypeFilters is null");

            }

            nlapiLogExecution("AUDIT", "Performance _getVatRelatedRecords", "SectionalTypeFilters: " +SectionalTypeFilters.length);

            var SectionalTypes = [];
            if (Extract_SectionalTypes) {
                SectionalTypes = Search.getResults({
                    ssid: 'customsearch_clu_il_sequence_number_sect',
                    filters: SectionalTypeFilters
                });
            }

            nlapiLogExecution("AUDIT", "_getVatRelatedRecords", "SectionalTypes: " + SectionalTypes.length);

            nlapiLogExecution("AUDIT", "Performance local", "Elapsed PerformanceStartDate_Extract_SectionalTypes: " + (new Date() - PerformanceStartDate_Extract_SectionalTypes));


            var PerformanceStartDate_Extract_SectionalTypesCountryFlds = new Date();

            var SectionalTypesCountryFlds = [];
            if (Extract_SectionalTypesCountryFlds) {
                SectionalTypesCountryFlds = Search.getResults({
                    ssid: 'customsearch_clu_il_countryfld_trantypes'
                });
            }

            nlapiLogExecution("AUDIT", "Performance local", "Elapsed Extract_SectionalTypesCountryFlds: " + (new Date() - PerformanceStartDate_Extract_SectionalTypesCountryFlds));

            var PerformanceStartDate_Extract_Sectionals = new Date();

            var Sectionals = [];
            if (Extract_Sectionals) {
                Sectionals = Search.getResults({
                    ssid: 'customsearch_clu_il_vat_sectionals',
                    filters: SectionalsFilters
                });
            }

            nlapiLogExecution("AUDIT", "Performance local", "Elapsed PerformanceStartDate_Extract_Sectionals: " + (new Date() - PerformanceStartDate_Extract_Sectionals));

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

            nlapiLogExecution("AUDIT", "Performance local getVatRecs", "Elapsed PSD_Registers: " + (new Date() - PSD_Registers));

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


            nlapiLogExecution("AUDIT", "Performance local getVatRecs", "Elapsed PSD_SubSectionals: " + (new Date() - PSD_SubSectionals));

            // ** Sectional types

            var PSD_SectionalTypes = new Date();

            var SubsidiariesSectionalTypes = getSubsidiariesSectionalTypes(SectionalTypes);

            nlapiLogExecution("AUDIT", "Performance local PSD_SectionalTypes", "Elapsed PSD_SectionalTypes: " + (new Date() - PSD_SectionalTypes));

            var PSD_SectionalTypesCountryFlds = new Date();

            var SubsidiariesSectionalTypesCountryFlds = getSubsidiariesSectionalTypesCountryFlds(SectionalTypesCountryFlds);

            nlapiLogExecution("AUDIT", "Performance local getVatRecs", "Elapsed PSD_SectionalTypesCountryFlds: " + (new Date() - PSD_SectionalTypesCountryFlds));

            nlapiLogExecution("AUDIT", "Performance local getVatRecs", "Elapsed PerformanceStartDate_Tranpositions: " + (new Date() - PerformanceStartDate_Tranpositions));
            nlapiLogExecution("AUDIT", "Performance global", "Elapsed: " + (new Date() - PerformanceStartDate));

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

            nlapiLogExecution("AUDIT", "Performance local getVatRecs", "Elapsed PerformanceStartDate_Indexing: " + (new Date() - PerformanceStartDate_Indexing));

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
                    Sectionals_GrpBy_SubsidiaryId_Year_TypeId: Sectionals_GrpBy_SubsidiaryId_Year_TypeId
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

            SequenceNumberLength = parseInt(SequenceNumberLength, 10);

            var SolarYear = CurrentTranDate.getFullYear();
            nlapiLogExecution('AUDIT', '_getAndCreateSequenceNumber', 'SolarYear: ' + SolarYear);

            var isError = false;
            var incrementedNumber;

            // if tranid and forced document number are specified, it means which is a numbering recovering algorithm or external numbering
            // in this case we avoid any kind of recovering / fix locic in this sectional
            var EnableRecovering = false;
            if (!transactionId && !forcedDocNum && EnableRecovering) {

                var ExtractOnlyErrors = true;

                var SectionalRegisterErrorsSrc = _extractSubsidiarySectionalDateGapsAndErrors(SolarYear, SectionalTypeId, SectionalId, Subsidiary, CurrentTranDate, ExtractOnlyErrors);

                nlapiLogExecution('DEBUG', 'recovering _getAndCreateSequenceNumber', 'SectionalRegisterErrorsSrc: ' + JSON.stringify(SectionalRegisterErrorsSrc));

                var OrphansSequenceNumbersIDs = _.pluck(SectionalRegisterErrorsSrc, 'id');
                var OrphansSequenceNumbersNames = _.pluck(SectionalRegisterErrorsSrc, 'custrecord_il_seqnumb_label');

                nlapiLogExecution('DEBUG', 'recovering  _getAndCreateSequenceNumber', 'OrphansSequenceNumbersNames: ' + JSON.stringify(OrphansSequenceNumbersNames));

                var OrphansSequenceNumbersRediscoveredFathersIds = {};

                if (OrphansSequenceNumbersNames.length > 0) {
                    for (var CountSectionalRegisterErrors = 0; CountSectionalRegisterErrors < SectionalRegisterErrorsSrc.length; CountSectionalRegisterErrors++) {

                        nlapiLogExecution('DEBUG', 'recovering  _getAndCreateSequenceNumber', 'SectionalRegisterError: ' + JSON.stringify(SectionalRegisterErrorsSrc[CountSectionalRegisterErrors]));

                        var ErrorsRelatedTransactionsFilters = [
                            new nlobjSearchFilter('tranid', null, 'is', SectionalRegisterErrorsSrc[CountSectionalRegisterErrors].custrecord_il_seqnumb_label),
                            new nlobjSearchFilter('custbody_clu_il_sequence_number', null, 'anyOf', '@NONE@'),
                            new nlobjSearchFilter('custbody_clu_il_sequence_numbersect', null, 'anyOf', SectionalRegisterErrorsSrc[CountSectionalRegisterErrors].custrecord_il_seqnumb_sectional),
                            new nlobjSearchFilter('mainline', null, 'is', 'T')
                        ];

                        var ErrorsRelatedTransactionsCols = [
                            new nlobjSearchColumn('internalid'),
                            new nlobjSearchColumn('custbody_clu_il_sequence_number')
                        ];

                        var MissingSequenceNumbersFathersTransactionsTranIdSrc = nlapiSearchRecord('transaction', null, ErrorsRelatedTransactionsFilters, ErrorsRelatedTransactionsCols);

                        if (!MissingSequenceNumbersFathersTransactionsTranIdSrc) {
                            MissingSequenceNumbersFathersTransactionsTranIdSrc = [];
                        }


                        if (MissingSequenceNumbersFathersTransactionsTranIdSrc.length == 0) {
                            nlapiLogExecution('DEBUG', 'recovering tranid _getAndCreateSequenceNumber', 'Zero transactions with this sectional/tranid found, sequence number record is orphan, continuing: ' + JSON.stringify(MissingSequenceNumbersFathersTransactionsTranIdSrc));
                            // TODO send Email
                            continue;
                        }

                        if (MissingSequenceNumbersFathersTransactionsTranIdSrc.length > 1) {
                            nlapiLogExecution('DEBUG', 'recovering tranid _getAndCreateSequenceNumber', 'More than 1 transaction (duplicate!!) with this sectional/tranid found, sequence number record is ambiguous, continuing: ' + JSON.stringify(MissingSequenceNumbersFathersTransactionsTranIdSrc));
                            // TODO send Email
                        }

                        if (MissingSequenceNumbersFathersTransactionsTranIdSrc.length == 1) {
                            nlapiLogExecution('DEBUG', 'recovering tranid _getAndCreateSequenceNumber', '1 transaction with this sectional/tranid found, sequence number record cannot be deleted: ' + JSON.stringify(MissingSequenceNumbersFathersTransactionsTranIdSrc));
                            OrphansSequenceNumbersRediscoveredFathersIds[SectionalRegisterErrorsSrc[CountSectionalRegisterErrors].id] = SectionalRegisterErrorsSrc[CountSectionalRegisterErrors];
                        }

                    }
                }
                nlapiLogExecution('DEBUG', 'recovering  _getAndCreateSequenceNumber', 'OrphansSequenceNumbersIDs: ' + JSON.stringify(OrphansSequenceNumbersIDs));

                if (OrphansSequenceNumbersIDs.length > 0) {
                    var ErrorsRelatedTransactionsFilters = [
                        new nlobjSearchFilter('custbody_clu_il_sequence_number', null, 'anyOf', OrphansSequenceNumbersIDs),
                        new nlobjSearchFilter('mainline', null, 'is', 'T')
                    ];

                    var ErrorsRelatedTransactionsCols = [
                        new nlobjSearchColumn('internalid'),
                        new nlobjSearchColumn('custbody_clu_il_sequence_number')
                    ];

                    var MissingSequenceNumbersFathersTransactions = nlapiSearchRecord('transaction', null, ErrorsRelatedTransactionsFilters, ErrorsRelatedTransactionsCols);

                    if (!MissingSequenceNumbersFathersTransactions) {
                        MissingSequenceNumbersFathersTransactions = [];
                    }


                    var MissingSequenceNumbersFathersTransactionsMap = {};

                    nlapiLogExecution('AUDIT', 'recovering _getAndCreateSequenceNumber', 'MissingSequenceNumbersFathersTransactions.length: ' + MissingSequenceNumbersFathersTransactions.length);


                    // for each error record
                    // understand which transactions refer to those IDs and get the current document number
                    // extracting from mainline transaction of this sectional id with any of those sequence number ID
                    for (var countMissingTransaction = 0; countMissingTransaction < MissingSequenceNumbersFathersTransactions.length; countMissingTransaction++) {
                        var TransactionId = MissingSequenceNumbersFathersTransactions[countMissingTransaction].getValue('internalid');
                        var TransactionNumber = MissingSequenceNumbersFathersTransactions[countMissingTransaction].getValue('tranid');
                        var SequenceNumberRecordId = MissingSequenceNumbersFathersTransactions[countMissingTransaction].getValue('custbody_clu_il_sequence_number');

                        MissingSequenceNumbersFathersTransactionsMap[SequenceNumberRecordId] = {};
                        MissingSequenceNumbersFathersTransactionsMap[SequenceNumberRecordId].internalid = TransactionId;
                        MissingSequenceNumbersFathersTransactionsMap[SequenceNumberRecordId].tranid = TransactionNumber;


                    }

                    nlapiLogExecution('AUDIT', 'recovering _getAndCreateSequenceNumber', 'MissingSequenceNumbersFathersTransactionsMap: ' + JSON.stringify(MissingSequenceNumbersFathersTransactionsMap));

                    // for all finded transaction records
                    for (var CountSequenceNumberRecordId = 0; CountSequenceNumberRecordId < OrphansSequenceNumbersIDs.length; CountSequenceNumberRecordId++) {
                        if (typeof MissingSequenceNumbersFathersTransactionsMap[OrphansSequenceNumbersIDs[CountSequenceNumberRecordId]] != 'undefined') {
                            // updating orphan record

                            // if the current document number is not the document number of this record set the current label of the sequence number
                            // to the transaction record
                            // else (almost all the cases)

                            nlapiLogExecution('AUDIT', 'recovering  _getAndCreateSequenceNumber', 'Recovering seq numb id: ' + OrphansSequenceNumbersIDs[CountSequenceNumberRecordId] + ' for tran number id: ' + MissingSequenceNumbersFathersTransactionsMap[OrphansSequenceNumbersIDs[CountSequenceNumberRecordId]].tranid);

                            // update the transaction reference in the sequence number record and set the error flag to false 'F'
                            nlapiSubmitField('customrecord_il_seqnumb', OrphansSequenceNumbersIDs[CountSequenceNumberRecordId], ['custrecord_il_seqnumb_transaction', 'custrecord_il_seqnumb_isanerror'], [MissingSequenceNumbersFathersTransactionsMap[OrphansSequenceNumbersIDs[CountSequenceNumberRecordId]].internalid, 'F']);
                        }
                        else {

                            // for all not found transactions, delete the error sequence record
                            nlapiLogExecution('AUDIT', 'recovering  _getAndCreateSequenceNumber', 'cant find transaction for this sequence number ID, going to skip or recover it: ' + OrphansSequenceNumbersIDs[CountSequenceNumberRecordId]);
                            nlapiLogExecution('AUDIT', 'recovering  _getAndCreateSequenceNumber', 'OrphansSequenceNumbersRediscoveredFathersIds: ' + JSON.stringify(OrphansSequenceNumbersRediscoveredFathersIds));

                            if (typeof OrphansSequenceNumbersRediscoveredFathersIds[OrphansSequenceNumbersIDs[CountSequenceNumberRecordId]] != 'undefined') {
                                nlapiLogExecution('AUDIT', 'recovering avoiding  _getAndCreateSequenceNumber', 'avoiding cross events deletion There is a transaction of this sectional which owe this sequence number, cant delete: ' + JSON.stringify(OrphansSequenceNumbersRediscoveredFathersIds[OrphansSequenceNumbersIDs[CountSequenceNumberRecordId]]));
                            } else {
                                try {
                                    nlapiLogExecution('AUDIT', 'recovering  _getAndCreateSequenceNumber', 'no transactions of this sectional which owe this sequence number found, this is an hole (updating sequence number id (' + OrphansSequenceNumbersIDs[CountSequenceNumberRecordId] + ')): ' + JSON.stringify(OrphansSequenceNumbersRediscoveredFathersIds[OrphansSequenceNumbersIDs[CountSequenceNumberRecordId]]));
                                    nlapiSubmitField('customrecord_il_seqnumb', OrphansSequenceNumbersIDs[CountSequenceNumberRecordId], ['custrecord_il_seqnumb_is_hole', 'custrecord_il_seqnumb_isanerror'], ['T', 'F']);
                                } catch (exc) {
                                    nlapiLogExecution('ERROR', 'recovering ERROR _getAndCreateSequenceNumber', 'Error setting this sequence number as hole: ' + exc.toString());
                                }
                            }
                        }
                    }
                }
            }

            var tries = 0;
            var padincrementedNumber = 0;
            var LastNumber;

            var NewRec = nlapiCreateRecord('customrecord_il_seqnumb');

            var LastGeneratedCounter = 0;

            nlapiLogExecution("AUDIT", "no ui sectional related forcedDocNum", "if forcedDocNum is specified: " + forcedDocNum + " avoiding to evaluate a new sequence number, trusting ext host");

            if (!forcedDocNum){
                do {
                    var SectionalRegisterSrc = _extractSubsidiarySectionalMaxNumberDate(SolarYear, SectionalTypeId, SectionalId, Subsidiary);

                    var SectionalRegisterErrorsFilters= [
                        new nlobjSearchFilter('custbody_clu_il_tranyear', null, 'equalto', SolarYear),
                        new nlobjSearchFilter('custbody_clu_il_sectional', null, 'anyOf', SectionalId)
                    ];

                    var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');

                    if (isOW){
                        SectionalRegisterErrorsFilters.push(new nlobjSearchFilter('subsidiary', null, 'anyOf', Subsidiary));
                    }

                    nlapiLogExecution('AUDIT', '_CreateNumberingSequenceRecord', 'going to get SectionalRegisterErrors SolarYear: ' + SolarYear + ' isOW: ' + isOW);

                    var SectionalRegisterErrors = getResults({
                        ssid: 'customsearch_clu_il_trans_witherrors_2',
                        filters: SectionalRegisterErrorsFilters
                    });

                    var Errors_MAX_Counter = null;
                    var Errors_MAX_Date = null;
                    if (SectionalRegisterErrors.length > 0){

                        Errors_MAX_Counter = 0;
                        Errors_MAX_Date = 0;

                        _.each(SectionalRegisterErrors, function(SectionalRegisterError){
                            var Errors_Current_Counter = 0;
                            var Errors_Current_Date = 0;

                            if (!isNaN(parseInt(SectionalRegisterError.CUSTBODY_CLU_IL_SEQUENCE_NUMBER_custrecord_il_seqnumb_counter,10))){
                                Errors_Current_Counter = parseInt(SectionalRegisterError.CUSTBODY_CLU_IL_SEQUENCE_NUMBER_custrecord_il_seqnumb_counter,10);
                            }

                            if (Errors_Current_Counter > Errors_MAX_Counter){
                                Errors_MAX_Counter = Errors_Current_Counter;
                                Errors_MAX_Date = SectionalRegisterError.CUSTBODY_CLU_IL_SEQUENCE_NUMBER_custrecord_il_seqnumb_date;
                            }

                        });
                    }

                    nlapiLogExecution('AUDIT', '_CreateNumberingSequenceRecord', 'got Errors_MAX_Counter: ' + Errors_MAX_Counter);
                    nlapiLogExecution('AUDIT', '_CreateNumberingSequenceRecord', 'got Errors_MAX_Date: ' + Errors_MAX_Date);
                    nlapiLogExecution('AUDIT', '_CreateNumberingSequenceRecord', 'SectionalRegisterSrc.length: ' + SectionalRegisterSrc.length);

                    if (Errors_MAX_Counter){
                        if (Errors_MAX_Counter > 0){
                            if (SectionalRegisterSrc.length == 0) {



                                SectionalRegisterSrc = [];
                                SectionalRegisterSrc.push({
                                    custrecord_il_seqnumb_counter: Errors_MAX_Counter,
                                    custrecord_il_seqnumb_date: Errors_MAX_Date
                                });

                                nlapiLogExecution('AUDIT', '_CreateNumberingSequenceRecord', 'No transactions, SectionalRegisterSrc : ' + JSON.stringify(SectionalRegisterSrc));
                            } else {

                                var Extracted_MAX_Counter = 0;

                                if (!isNaN(parseInt(SectionalRegisterSrc[0].custrecord_il_seqnumb_counter,10))){
                                    Extracted_MAX_Counter = parseInt(SectionalRegisterSrc[0].custrecord_il_seqnumb_counter,10);
                                }

                                if (Errors_MAX_Counter > Extracted_MAX_Counter){
                                    nlapiLogExecution('AUDIT', '_CreateNumberingSequenceRecord', 'Already have transactions, error max counter is greater than current max counter, overriding it');

                                    SectionalRegisterSrc[0].custrecord_il_seqnumb_counter = Errors_MAX_Counter;
                                    SectionalRegisterSrc[0].custrecord_il_seqnumb_date = Errors_MAX_Date;

                                    nlapiLogExecution('AUDIT', '_CreateNumberingSequenceRecord', 'Already have transactions, error max counter is greater than current max counter, overrided it : ' + JSON.stringify(SectionalRegisterSrc));
                                } else {

                                    nlapiLogExecution('AUDIT', '_CreateNumberingSequenceRecord', 'Already have transactions, error max counter is NOT greater than current max counter, avoid to override it');
                                }


                            }
                        }
                    }

                    nlapiLogExecution('AUDIT', '_CreateNumberingSequenceRecord', 'SectionalRegisterErrors: ' + JSON.stringify(SectionalRegisterErrors));

                    var LastNumber;
                    var SectionalRegister = {};
                    var ShouldResetStartFromNumber = false;
                    if (SectionalRegisterSrc.length == 0) {
                        SectionalRegister.MAX_Counter = 0;
                        SectionalRegister.MAX_Date = null;

                        var StartFromNumber = 0;
                        StartFromNumber = nlapiLookupField('customrecord_il_seqnum_sectionals', SectionalId, ['custrecord_clu_il_startfrom'])['custrecord_clu_il_startfrom'];
                        nlapiLogExecution('AUDIT', 'NewSequenceNumber  _getAndCreateSequenceNumber', 'Using StartFromNumber: ' + StartFromNumber);

                        if (StartFromNumber) {
                            SectionalRegister.MAX_Counter = StartFromNumber;
                            SectionalRegister.MAX_Date = null;
                            ShouldResetStartFromNumber = true;

                            if (!SectionalRegister.MAX_Counter) {
                                SectionalRegister.MAX_Counter = 0;
                            } else {
                                SectionalRegister.MAX_Counter = parseInt(SectionalRegister.MAX_Counter, 10) + 1;

                                nlapiLogExecution('AUDIT', 'NewSequenceNumber  _getAndCreateSequenceNumber', 'SectionalRegister.MAX_Counter going to decrement by 1: ' + SectionalRegister.MAX_Counter);

                                SectionalRegister.MAX_Counter = SectionalRegister.MAX_Counter - 1;

                                nlapiLogExecution('AUDIT', 'NewSequenceNumber  _getAndCreateSequenceNumber', 'SectionalRegister.MAX_Counter: ' + SectionalRegister.MAX_Counter);
                            }
                        }

                        //
                    }
                    else {

                        if (SectionalRegisterSrc.length != 1) {
                            nlapiLogExecution('ERROR', 'NewSequenceNumber _getAndCreateSequenceNumber errors', 'Multiple results for this subsidiary sectional, Subsidiary: ' + Subsidiary + ' SectionalTypeId: ' + SectionalTypeId + ' SectionalId: ' + SectionalId + ' SolarYear: ' + SolarYear);
                        }

                        SectionalRegister.MAX_Counter = SectionalRegisterSrc[0].custrecord_il_seqnumb_counter;
                        SectionalRegister.MAX_Date = SectionalRegisterSrc[0].custrecord_il_seqnumb_date;

                    }

                    var CurrentGeneratedCounter = parseInt(SectionalRegister.MAX_Counter, 10);

                    nlapiLogExecution('AUDIT', 'NewSequenceNumber _getAndCreateSequenceNumber', 'Checking if increment counter LastGeneratedCounter: ' + LastGeneratedCounter + ' CurrentGeneratedCounter: ' + CurrentGeneratedCounter);

                    if (CurrentGeneratedCounter > 0) {
                        if (LastGeneratedCounter == CurrentGeneratedCounter && (tries > 5)) {
                            //throw 'There is an error with the numbering engine, please, contact support'
                            nlapiLogExecution('ERROR', 'NewSequenceNumber _getAndCreateSequenceNumber', 'There is an error with the numbering engine, please, contact support');

                            var SectionalToDeleteErrorFilters = [
                                new nlobjSearchFilter('custrecord_il_seqnumb_fiscalyear', null, 'equalTo', SolarYear),
                                new nlobjSearchFilter('custrecord_il_seqnumb_sectional', null, 'anyOf', SectionalTypeId),
                                new nlobjSearchFilter('custrecord_il_seqnumb_real_sectional', null, 'anyOf', SectionalId),
                                new nlobjSearchFilter('custrecord_il_seqnumb_isanerror', null, 'is', 'T'),
                                new nlobjSearchFilter('custrecord_il_seqnumb_counter', null, 'is', CurrentGeneratedCounter)
                            ];

                            var SectionalToDeleteErrors = getResults({
                                rectype: 'customrecord_il_seqnumb',
                                cols: [{name: 'internalid'},{name: 'name'}],
                                filters: SectionalToDeleteErrorFilters
                            });

                            var fakeErrorIds = _.pluck(SectionalRegisterErrors, 'custbody_clu_il_sequence_number');

                            SectionalToDeleteErrors = _.filter(SectionalToDeleteErrors, function(entry){
                                return !_.contains(fakeErrorIds, entry.id);
                            });

                            _.each(SectionalToDeleteErrors, function(SectionalToDeleteError){
                                try {
                                    nlapiLogExecution('ERROR', 'NewSequenceNumber _getAndCreateSequenceNumber', 'Resetting Ext ID: ');

                                    nlapiSubmitField('customrecord_il_seqnumb', SectionalToDeleteError.id, ['externalid'], ['ERR' + new Date().getTime()])

                                    //nlapiDeleteRecord('customrecord_il_seqnumb', SectionalToDeleteError.id)
                                    tries = 2;
                                } catch(excinn){
                                    nlapiLogExecution('ERROR', 'NewSequenceNumber _getAndCreateSequenceNumber', 'There is an error with the numbering engine, cant reset ext id: ' +excinn.toString() );
                                }

                            });


                        }
                    }

                    LastGeneratedCounter = CurrentGeneratedCounter;

                    nlapiLogExecution('AUDIT', '_getAndCreateSequenceNumber', '1 SectionalRegister: ' + JSON.stringify(SectionalRegister));

                    var CurrentTransactionDateAsInteger = CurrentTranDate.getTime();

                    var RecoveredGap = false;

                    nlapiLogExecution('AUDIT', 'core NewSequenceNumber _getAndCreateSequenceNumber', 'SectionalRegister.MAX_Date: ' + SectionalRegister.MAX_Date + 'createAsGap: ' + createAsGap);

                    if (SectionalRegister.MAX_Date && !createAsGap) {

                        if (_languageIsIT()) {
                            var ErrorMessage = 'La data della transazione corrente (' + nlapiDateToString(CurrentTranDate) + ') è precedente alla data dell\' ultima transazione di questo sezionale (' + SectionalRegister.MAX_Date + '). SectionalTypeId ('+SectionalTypeId+') SectionalId ('+SectionalId+') ';
                        } else {
                            var ErrorMessage = 'The date of the current transaction (' + nlapiDateToString(CurrentTranDate) + ') is earlier that the date of the last sectional transaction (' + SectionalRegister.MAX_Date + '). SectionalTypeId ('+SectionalTypeId+') SectionalId ('+SectionalId+') ';
                        }

                        var Current_MAX_Date_AsInteger = nlapiStringToDate(SectionalRegister.MAX_Date).getTime();

                        if (CurrentTransactionDateAsInteger < Current_MAX_Date_AsInteger ) {

                            nlapiLogExecution('AUDIT', '_getAndCreateSequenceNumber', 'Current transaction date is minor than last sectional transaction date, understanding if recover gap, RecoverNumberingGap: ' + RecoverNumberingGap);

                            if (!RecoverNumberingGap) {
                                throw ErrorMessage;
                            } else {
                                // estraggo i buchi di numerazione di questo sezionale, per questa subsidiary, in questa data
                                // ritorno ID di quel record se esistente, altrimenti lancio eccezione

                                var SubsidiarySectionalDateGaps = _extractSubsidiarySectionalDateGapsAndErrors(SolarYear, SectionalTypeId, SectionalId, Subsidiary, CurrentTranDate);

                                if (SubsidiarySectionalDateGaps.length > 0) {
                                    var RecoveredGapRecordId = SubsidiarySectionalDateGaps[0].id;
                                    var NewSequenceNumber = SubsidiarySectionalDateGaps[0].custrecord_il_seqnumb_label;

                                    RecoveredGap = true;

                                    return {
                                        SequenceNumberID: RecoveredGapRecordId,
                                        NewSequenceNumber: NewSequenceNumber,
                                        RecoveredGap: RecoveredGap
                                    };


                                } else {
                                    throw ErrorMessage;
                                }
                            }
                        } else {
                            if (CurrentTransactionDateAsInteger == Current_MAX_Date_AsInteger) {

                                if (RecoverNumberingGap){
                                    nlapiLogExecution('AUDIT', 'core _getAndCreateSequenceNumber', 'Current transaction date is equal to last sectional transaction date RECOVERING GAP');

                                    var SubsidiarySectionalDateGaps = _extractSubsidiarySectionalDateGapsAndErrors(SolarYear, SectionalTypeId, SectionalId, Subsidiary, CurrentTranDate);

                                    if (SubsidiarySectionalDateGaps.length > 0) {
                                        var RecoveredGapRecordId = SubsidiarySectionalDateGaps[0].id;
                                        var NewSequenceNumber = SubsidiarySectionalDateGaps[0].custrecord_il_seqnumb_label;

                                        RecoveredGap = true;

                                        return {
                                            SequenceNumberID: RecoveredGapRecordId,
                                            NewSequenceNumber: NewSequenceNumber,
                                            RecoveredGap: RecoveredGap
                                        };


                                    }
                                } else {
                                    nlapiLogExecution('AUDIT', 'core _getAndCreateSequenceNumber', 'Current transaction date is equal to last sectional transaction date SKIPPING RECOVERING GAP');
                                }

                            }
                        }
                    }

                    nlapiLogExecution('AUDIT', '_getAndCreateSequenceNumber', '2 SectionalRegister: ' + JSON.stringify(SectionalRegister));

                    LastNumber = parseInt(SectionalRegister.MAX_Counter, 10);
                    incrementedNumber = parseInt(LastNumber, 10) + 1;
                    padincrementedNumber = _paddd(incrementedNumber, SequenceNumberLength);



                    nlapiLogExecution('AUDIT', 'NewSequenceNumber _getAndCreateSequenceNumber', 'SequenceNumberPattern: ' + SequenceNumberPattern);

                    if (!SequenceNumberPattern) {
                        throw 'Current sectional is not defined for what concern numbering process. Please contact support';
                    } else {
                        var NewSequenceNumber = SequenceNumberPattern.replace(/\$N\$/g, padincrementedNumber).replace(/\$Y\$/g, SolarYear);
                    }

                    //nlapiLogExecution('AUDIT', 'NewSequenceNumber _getAndCreateSequenceNumber', 'NewSequenceNumber: ' + NewSequenceNumber);

                    nlapiLogExecution('AUDIT', 'core _getAndCreateSequenceNumber', ' createAsGap: ' + createAsGap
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

                    nlapiLogExecution('AUDIT', 'IL_BulkRenumbering NUMBDEBUG', 'transactionId: ' + transactionId + ' - createAsGap: ' + createAsGap);

                    if (transactionId) {
                        NewRec.setFieldValue('custrecord_il_seqnumb_transaction', transactionId);
                        NewRec.setFieldValue('custrecord_il_seqnumb_isanerror', 'F');
                    }

                    if (createAsGap) {
                        NewRec.setFieldValue('custrecord_il_seqnumb_is_hole', 'T');
                        NewRec.setFieldValue('custrecord_il_seqnumb_isanerror', 'F');
                    }

                    try {
                        var SequenceNumberID = nlapiSubmitRecord(NewRec);

                        nlapiLogExecution('AUDIT', '_CreateNumberingSequenceRecord', 'SequenceNumberID: ' + SequenceNumberID);

                        isError = false;

                        // if (SequenceNumberID) {
                        //     var SequenceNumberRec = nlapiLoadRecord('customrecord_il_seqnumb', SequenceNumberID);
                        //     var ExtId = SequenceNumberRec.getFieldValue('externalid');
                        //
                        //     if (!ExtId) {
                        //         nlapiLogExecution('AUDIT', 'ERROR _CreateNumberingSequenceRecord', 'Deleting wrong record: ' + SequenceNumberID);
                        //         nlapiDeleteRecord('customrecord_il_seqnumb', SequenceNumberID);
                        //
                        //         throw 'NETSUITE DEEFECT DUP_CSTM_RCRD_ENTRY, ExtId: ' + ExtId + ' SequenceNumberID: ' + SequenceNumberID;
                        //     }
                        // }
                    } catch (exc) {
                        nlapiLogExecution('ERROR', 'core ERROR _CreateNumberingSequenceRecord', 'exc: ' + exc.toString());

                        var standardNsExcCodeIsDUP_EXTID = false;
                        if (typeof exc.getCode != 'undefined') {
                            if ('DUP_CSTM_RCRD_ENTRY' == exc.getCode()) {
                                standardNsExcCodeIsDUP_EXTID = true;
                            }
                        }

                        if (standardNsExcCodeIsDUP_EXTID || exc.toString().indexOf('DUP_CSTM_RCRD_ENTRY') > -1) {
                            nlapiLogExecution('ERROR', 'ERROR _CreateNumberingSequenceRecord', 'Preventing numbering duplication, tries: ' + (tries + 1) + '/' + maxTries);
                            isError = true;
                            NewRec = nlapiCreateRecord('customrecord_il_seqnumb');
                        } else {
                            nlapiLogExecution('ERROR', 'ERROR _CreateNumberingSequenceRecord', 'An error as occurred (no duplication error code) : ' + (tries + 1) + '/' + maxTries);
                            throw exc;
                        }
                    }
                } while (isError && (tries < maxTries));
            }
            else {
                // if numbering is external, we completely trust numbering (but we do not accept duplicates) and we just set record mandatories fields

                nlapiLogExecution("AUDIT", "no ui sectional related forcedDocNum", "forcedDocNum is specified: " + forcedDocNum);

                nlapiLogExecution("AUDIT", "no ui sectional related forcedDocNum", "numbering details: " + JSON.stringify({
                        Subsidiary: Subsidiary,
                        NewSequenceNumber: forcedDocNum,
                        CurrentTranDate: CurrentTranDate,
                        SectionalTypeId: SectionalTypeId,
                        SectionalId: SectionalId,
                        SolarYear: SolarYear
                    }));

                NewRec.setFieldValue('externalid', Subsidiary + '_' + SectionalId + '_' + forcedDocNum);
                NewRec.setFieldValue('custrecord_il_seqnumb_label', NewSequenceNumber);
                NewRec.setFieldValue('name', nlapiDateToString(CurrentTranDate) + ' ' + forcedDocNum);
                NewRec.setFieldValue('custrecord_il_seqnumb_counter', 0);
                NewRec.setFieldValue('custrecord_il_seqnumb_subsidiary', Subsidiary);
                NewRec.setFieldValue('custrecord_il_seqnumb_date', CurrentTranDate);
                NewRec.setFieldValue('custrecord_il_seqnumb_sectional', SectionalTypeId);
                NewRec.setFieldValue('custrecord_il_seqnumb_real_sectional', SectionalId);
                NewRec.setFieldValue('custrecord_il_seqnumb_fiscalyear', SolarYear);

                var SequenceNumberID = nlapiSubmitRecord(NewRec);

                nlapiLogExecution('AUDIT', "no ui sectional related forcedDocNum", 'SequenceNumberID: ' + SequenceNumberID);
            }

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
define('IL_NumberingConfig', ['module'],
    function (module) {
        function _getNumberingConfig(transaction, fwConfig) {
            //nlapiLogExecution("AUDIT", "sectionalClassification", "BEGIN");


            // //nlapiLogExecution("AUDIT", "sectionalClassification params", "fwConfig: " + JSON.stringify(fwConfig));
            if ((!transaction) || (!fwConfig)) {
                throw "ERROR function sectionalClassification parametri non validi, impossibile continuare";
            }

            //initialize record info variables
            var type = transaction.type;
            //nlapiLogExecution("DEBUG", "sectionalClassification ", "record type: " + type);

            if (type != 'CustInvc'    // VendorCredit
                && type != 'CustCred'    // VendorBill
                && type != 'VendCred'    // Invoice
                && type != 'VendBill'    // CreditMemo
                && type != 'CashSale'    // CashSale
                && type != 'CashRfnd'    // CashRefunds
                && type != 'ItemShip') { // ItemFulfillment
                throw "ERROR function sectionalClassification: tipo di transazione non gestito, impossibile continuare";
            }


            var ialConfiguration = fwConfig.BaseConfigValues;
            if (typeof fwConfig.SubsidiaryConfigValues != "undefined") {
                ialConfiguration = fwConfig.SubsidiaryConfigValues;
            }
            var invoiceAndCreditMemoUseSameProtocollo = (fwConfig.BaseConfigValues.Tran_InvcCreditMemoSameProgressive.value == 'T');
            var invoice_useForNonECBillSameNotationOfNazBill = (ialConfiguration.RevCh_Invoice_UseForNonECBillSameNotationOfNazBill.value == 'T');
            var bill_UseForNazBillSameNotationOfBill = (ialConfiguration.RevCh_Bill_UseForNazBillSameNotationOfBill ? ialConfiguration.RevCh_Bill_UseForNazBillSameNotationOfBill.value == 'T' : false);//TODO togliere

            //nlapiLogExecution('AUDIT', 'core ', 'invoiceAndCreditMemoUseSameProtocollo ' + invoiceAndCreditMemoUseSameProtocollo + ' invoice_useForNonECBillSameNotationOfNazBill ' + invoice_useForNonECBillSameNotationOfNazBill + ' bill_UseForNazBillSameNotationOfBill ' + bill_UseForNazBillSameNotationOfBill);


            var isReverseChargeTransaction = false;
            if (transaction.custbody_clu_il29) {
                isReverseChargeTransaction = (transaction.custbody_clu_il29 == 'T');
            }

            var isETransacrion = false;
            if (transaction.custbody_clu_il70) {
                isETransacrion = (transaction.custbody_clu_il70 == 'T');
            }
            var isVatMossTransaction = false;
            if (transaction.custbody_clu_il79) {
                isVatMossTransaction = (transaction.custbody_clu_il79 == 'T');
            }
            var isDeliveryNote = false;
            if (transaction.custbody_clu_il9) {
                isDeliveryNote = (transaction.custbody_clu_il9 == 'T');
            }

            var isECPurchase = false;
            if (transaction.custbody_clu_il21) {
                isECPurchase = (transaction.custbody_clu_il21 == 'T');
            }
            var isECVendCred = false;
            if (transaction.custbody_clu_il25) {
                isECVendCred = (transaction.custbody_clu_il25 == 'T');
            }
            var isNonECPurchase = false;
            if (transaction.custbody_clu_il22) {
                isNonECPurchase = (transaction.custbody_clu_il22 == 'T');
            }
            var isNonECVendCred = false;
            if (transaction.custbody_clu_il26) {
                isNonECVendCred = (transaction.custbody_clu_il26 == 'T');
            }

            var masterTransaction_IsECPurchase, masterTransaction_IsECVendCred, masterTransaction_IsNonECPurchase, masterTransaction_IsNonECVendCred;
            //se è una trasazione revCh ed è una fattura di vendita o nota di credito vado a recuperare le info dalla  fattura di acquisto che l'ha generata
            if (isReverseChargeTransaction == true && (type == "CustInvc" || type == "CustCred" ) && transaction.custbody_clu_il30) {

                var idRevChMasterTran = transaction.custbody_clu_il30;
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

            //nlapiLogExecution("AUDIT", "getNumberingConfig_criteria", "classification criteria: 1)transactionType: " + type);
            //nlapiLogExecution("AUDIT", "getNumberingConfig_criteria", "classification criteria: 2)invoiceAndCreditMemoUseSameProtocollo: " + invoiceAndCreditMemoUseSameProtocollo);
            //nlapiLogExecution("AUDIT", "getNumberingConfig_criteria", "classification criteria: 3)invoice_useForNonECBillSameNotationOfNazBill: " + invoice_useForNonECBillSameNotationOfNazBill);
            //nlapiLogExecution("AUDIT", "getNumberingConfig_criteria", "classification criteria: 4)bill_UseForNazBillSameNotationOfBill: " + bill_UseForNazBillSameNotationOfBill);
            //nlapiLogExecution("AUDIT", "getNumberingConfig_criteria", "classification criteria: 5)isReverseChargeTransaction: " + isReverseChargeTransaction);
            //nlapiLogExecution("AUDIT", "getNumberingConfig_criteria", "classification criteria: 6)isETransacrion: " + isETransacrion);
            //nlapiLogExecution("AUDIT", "getNumberingConfig_criteria", "classification criteria: 7)isVatMossTransaction: " + isVatMossTransaction);
            //nlapiLogExecution("AUDIT", "getNumberingConfig_criteria", "classification criteria: 8)isDeliveryNote: " + isDeliveryNote);
            //nlapiLogExecution("AUDIT", "getNumberingConfig_criteria", "classification criteria: 9)isECPurchase: " + isECPurchase);
            //nlapiLogExecution("AUDIT", "getNumberingConfig_criteria", "classification criteria: 10)isECVendCred: " + isECVendCred);
            //nlapiLogExecution("AUDIT", "getNumberingConfig_criteria", "classification criteria: 12)isNonECPurchase: " + isNonECPurchase);
            //nlapiLogExecution("AUDIT", "getNumberingConfig_criteria", "classification criteria: 13)isNonECVendCred: " + isNonECVendCred);
            //nlapiLogExecution("AUDIT", "getNumberingConfig_criteria", "classification criteria: 14)masterTransaction_IsECPurchase: " + masterTransaction_IsECPurchase);
            //nlapiLogExecution("AUDIT", "getNumberingConfig_criteria", "classification criteria: 15)masterTransaction_IsECVendCred: " + masterTransaction_IsECVendCred);
            //nlapiLogExecution("AUDIT", "getNumberingConfig_criteria", "classification criteria: 16)masterTransaction_IsNonECPurchase: " + masterTransaction_IsNonECPurchase);
            //nlapiLogExecution("AUDIT", "getNumberingConfig_criteria", "classification criteria: 17)masterTransaction_IsNonECVendCred: " + masterTransaction_IsNonECVendCred);

            var tranIDMask = "";
            var tranProgLen = "";
            var sectional = "";
            // TODO_NN: manage dimension
            // get dimension from current record
            // than get the sectional types (now is the variable sectional)
            // check in the sectional table with dimension (if empty dont use filter) and type

            // Invoice
            // TODO_NEW_SECTTYPE
            if (type == "CustInvc" || (invoiceAndCreditMemoUseSameProtocollo == true && type == "CustCred")) {
                if (isReverseChargeTransaction) {
                    if (masterTransaction_IsECVendCred || masterTransaction_IsECPurchase) {
                        //nlapiLogExecution("AUDIT", "sectionalClassification_", "Auto fatture Acquisto e Auto Note Credito RevCh UE");
                        tranIDMask = ialConfiguration.TranIDMask_ECBill.value;
                        tranProgLen = ialConfiguration.TranProgLen_ECBill.value;
                        sectional = 16;
                    }
                    else {
                        if (invoice_useForNonECBillSameNotationOfNazBill) {
                            //nlapiLogExecution("AUDIT", "sectionalClassification_", "Autofatture Acquisto RevCh Nazionale");
                            tranIDMask = ialConfiguration.RevCh_Invoice_TranIDMask_NazBill.value;
                            tranProgLen = ialConfiguration.RevCh_Invoice_TranProgLen_NazBill.value;
                            sectional = 8;
                        }
                        else {
                            if (masterTransaction_IsNonECPurchase || masterTransaction_IsNonECVendCred) {
                                //nlapiLogExecution("AUDIT", "sectionalClassification_", "Auto Fatture Acquisto e Auto Note Credito RevCh EXUE");
                                tranIDMask = ialConfiguration.TranIDMask_NonECBill.value;
                                tranProgLen = ialConfiguration.TranProgLen_NonECBill.value;
                                sectional = 17;
                            }
                            else {
                                //nlapiLogExecution("AUDIT", "sectionalClassification_", "Autofatture Acquisto RevCh Nazionale");
                                tranIDMask = ialConfiguration.RevCh_Invoice_TranIDMask_NazBill.value;
                                tranProgLen = ialConfiguration.RevCh_Invoice_TranProgLen_NazBill.value;
                                sectional = 8;
                            }
                        }
                    }
                }
                else {
                    if (isETransacrion) {
                        if(type == "CustInvc") {
                            if (invoiceAndCreditMemoUseSameProtocollo == true) {
                                //nlapiLogExecution("AUDIT", "sectionalClassification_", "Fattura Vandita Elettronica");
                                tranIDMask = ialConfiguration.TranIDMask_eInvoice.value;
                                tranProgLen = ialConfiguration.TranProgLen_eInvoice.value;
                                sectional = 22;
                            } else {
                                //nlapiLogExecution("AUDIT", "sectionalClassification_", "Fattura Vandita Elettronica");
                                tranIDMask = ialConfiguration.TranIDMask_eInvoice.value;
                                tranProgLen = ialConfiguration.TranProgLen_eInvoice.value;
                                sectional = 3;
                            }

                        } else {
                            if (invoiceAndCreditMemoUseSameProtocollo == true) {
                                //nlapiLogExecution("AUDIT", "sectionalClassification_", "Fattura Vandita Elettronica");
                                tranIDMask = ialConfiguration.TranIDMask_eInvoice.value;
                                tranProgLen = ialConfiguration.TranProgLen_eInvoice.value;
                                sectional = 22;
                            } else {
                                //nlapiLogExecution("AUDIT", "sectionalClassification_", "Nota Credito Vendita Elettronica");
                                tranIDMask = ialConfiguration.TranIDMask_eCreditMemo.value;
                                tranProgLen = ialConfiguration.TranProgLen_eCreditMemo.value;
                                sectional = 4;
                            }

                        }
                    }
                    else if (isVatMossTransaction) {
                        //nlapiLogExecution("AUDIT", "sectionalClassification_", "Fattura Vendite MOSS");
                        tranIDMask = ialConfiguration.TranIDMask_vatMossInvoice.value;
                        tranProgLen = ialConfiguration.TranProgLen_vatMossInvoice.value;
                        sectional = 5;
                    }
                    else {
                        if (invoiceAndCreditMemoUseSameProtocollo == true) {
                            //????
                            tranIDMask = ialConfiguration.TranIDMask_Invoice.value;
                            tranProgLen = ialConfiguration.TranProgLen_Invoice.value;
                            sectional = 21;
                        } else {
                            //nlapiLogExecution("AUDIT", "sectionalClassification_", "Fattura Vendita");
                            tranIDMask = ialConfiguration.TranIDMask_Invoice.value;
                            tranProgLen = ialConfiguration.TranProgLen_Invoice.value;
                            sectional = 1;
                        }
                    }
                }
            }

            // CreditMemo
            if (type == "CustCred" && invoiceAndCreditMemoUseSameProtocollo == false) {
                if (isReverseChargeTransaction) {
                    if (masterTransaction_IsECVendCred || masterTransaction_IsECPurchase) {
                        //nlapiLogExecution("AUDIT", "sectionalClassification_", "Auto fatture Acquisto e Auto Note Credito RevCh UE");
                        tranIDMask = ialConfiguration.TranIDMask_ECBill.value;
                        tranProgLen = ialConfiguration.TranProgLen_ECBill.value;
                        sectional = 16;
                    }
                    else {
                        if (invoice_useForNonECBillSameNotationOfNazBill) {
                            //nlapiLogExecution("AUDIT", "sectionalClassification_", "Autofatture Acquisto RevCh Nazionale");
                            tranIDMask = ialConfiguration.RevCh_Invoice_TranIDMask_NazBill.value;
                            tranProgLen = ialConfiguration.RevCh_Invoice_TranProgLen_NazBill.value;
                            sectional = 8;
                        }
                        else {
                            if (masterTransaction_IsNonECPurchase || masterTransaction_IsNonECVendCred) {
                                //nlapiLogExecution("AUDIT", "sectionalClassification_", "Auto Fatture Acquisto e Auto Note Credito RevCh EXUE");
                                tranIDMask = ialConfiguration.TranIDMask_NonECBill.value;
                                tranProgLen = ialConfiguration.TranProgLen_NonECBill.value;
                                sectional = 17;
                            }
                            else {
                                //nlapiLogExecution("AUDIT", "sectionalClassification_", "Autofatture Acquisto RevCh Nazionale");
                                tranIDMask = ialConfiguration.RevCh_Invoice_TranIDMask_NazBill.value;
                                tranProgLen = ialConfiguration.RevCh_Invoice_TranProgLen_NazBill.value;
                                sectional = 8;
                            }
                        }
                    }
                }
                else {
                    if (isETransacrion) {
                        if(type == "CustInvc") {
                            if (invoiceAndCreditMemoUseSameProtocollo == true) {
                                //nlapiLogExecution("AUDIT", "sectionalClassification_", "Fattura Vandita Elettronica");
                                tranIDMask = ialConfiguration.TranIDMask_eInvoice.value;
                                tranProgLen = ialConfiguration.TranProgLen_eInvoice.value;
                                sectional = 22;
                            } else {
                                //nlapiLogExecution("AUDIT", "sectionalClassification_", "Fattura Vandita Elettronica");
                                tranIDMask = ialConfiguration.TranIDMask_eInvoice.value;
                                tranProgLen = ialConfiguration.TranProgLen_eInvoice.value;
                                sectional = 3;
                            }

                        } else {
                            if (invoiceAndCreditMemoUseSameProtocollo == true) {
                                //nlapiLogExecution("AUDIT", "sectionalClassification_", "Fattura Vandita Elettronica");
                                tranIDMask = ialConfiguration.TranIDMask_eInvoice.value;
                                tranProgLen = ialConfiguration.TranProgLen_eInvoice.value;
                                sectional = 22;
                            } else {
                                //nlapiLogExecution("AUDIT", "sectionalClassification_", "Nota Credito Vendita Elettronica");
                                tranIDMask = ialConfiguration.TranIDMask_eCreditMemo.value;
                                tranProgLen = ialConfiguration.TranProgLen_eCreditMemo.value;
                                sectional = 4;
                            }

                        }
                    }
                    else if (isVatMossTransaction) {
                        //nlapiLogExecution("AUDIT", "sectionalClassification_", "Note Credito Vendite MOSS");
                        tranIDMask = ialConfiguration.TranIDMask_vatMossCreditMemo.value;
                        tranProgLen = ialConfiguration.TranProgLen_vatMossCreditMemo.value;
                        sectional = 6;
                    }
                    else {
                        //nlapiLogExecution("AUDIT", "sectionalClassification_", "Note Credito Vendita");
                        tranIDMask = ialConfiguration.TranIDMask_CreditMemo.value;
                        tranProgLen = ialConfiguration.TranProgLen_CreditMemo.value;
                        sectional = 2;
                    }
                }
            }

            // CashSale
            if (type == "CashSale") {
                if (isVatMossTransaction) {
                    //nlapiLogExecution("AUDIT", "sectionalClassification_", "Corrispettvi MOSS");
                    tranIDMask = ialConfiguration.TranIDMask_vatMossCashSales.value;
                    tranProgLen = ialConfiguration.TranProgLen_vatMossCashSales.value;
                    sectional = 18;
                }
            }

            // CashRefunds
            if (type == "CashRfnd") {
                if (isVatMossTransaction) {
                    //nlapiLogExecution("AUDIT", "sectionalClassification_", "Rimborsi Corrispettvi MOSS");
                    tranIDMask = ialConfiguration.TranIDMask_vatMossCashRefund.value;
                    tranProgLen = ialConfiguration.TranProgLen_vatMossCashRefund.value;
                    sectional = 19;
                }
            }

            // ItemFulfillment
            if (type == "ItemShip") {
                if (isDeliveryNote) {
                    //nlapiLogExecution("AUDIT", "sectionalClassification_", "Bolla DTT");
                    tranIDMask = ialConfiguration.TranIDMask_DDT.value;
                    tranProgLen = ialConfiguration.TranProgLen_DDT.value;
                    sectional = 13;
                }
                else {
                    //TODO caso ItemFulfillment non DDT numerazione progressiva standar
                    //nlapiLogExecution("AUDIT", "sectionalClassification_", "ItemFulfillment non DDT");
                    tranIDMask = "";
                    tranProgLen = "";
                    sectional = 15;
                }
            }

            // VendorBill
            if (type == "VendBill" || type == "VendCred") {
                if (isECPurchase || isECVendCred) {
                    //nlapiLogExecution("AUDIT", "sectionalClassification_", "Fatture Acquisto e Note Credito RevCh UE");
                    tranIDMask = ialConfiguration.TranIDMask_ECBill.value;
                    tranProgLen = ialConfiguration.TranProgLen_ECBill.value;
                    sectional = 11;

                }
                else {
                    if (isNonECPurchase || isNonECVendCred) {
                        //nlapiLogExecution("AUDIT", "sectionalClassification_", "Fatture Acquisto e Note Credito RevCh EXUE");
                        tranIDMask = ialConfiguration.TranIDMask_NonECBill.value;
                        tranProgLen = ialConfiguration.TranProgLen_NonECBill.value;
                        sectional = 12;
                    }
                    else {
                        if (!bill_UseForNazBillSameNotationOfBill) {
                            //nlapiLogExecution("AUDIT", "sectionalClassification_", "Fattura e Note Credito Acquisto");
                            tranIDMask = ialConfiguration.TranIDMask_Bill.value;
                            tranProgLen = ialConfiguration.TranProgLen_Bill.value;
                            sectional = 9;
                        }
                        else {
                            // se è una vendor credit o vendor bill determino se è reverseCharge controllando i tax code sulle linee
                            // if ((type == "VendCred" || type == "VendBill")) {
                            //     isReverseChargeTransaction = false;
                            //     var sublistsId_To_Scan = ['expense', 'item'];
                            //     for (var i = 0; i < sublistsId_To_Scan.length; i++) {
                            //         var sublistId = sublistsId_To_Scan[i];
                            //         var lineCount = nlapiGetLineItemCount(sublistId);
                            //         for (var j = 1; j <= lineCount; j++) {
                            //             // Recupera il tax code per determinare se e' di tipo reverse charge
                            //             var idTaxItem = parseInt(nlapiGetLineItemValue(sublistId, 'taxcode', j));
                            //             // Se il tax code non e' valorizzato ignora la riga
                            //             if (idTaxItem != 0) {
                            //                 // Viene fatta la LoadRecord perche' il campo "Reverse Charge" non si puo' leggere in altro modo
                            //                 var recTaxItem = nlapiLoadRecord('salestaxitem', idTaxItem);
                            //                 if (recTaxItem.getFieldValue('reversecharge') == 'T') {
                            //                     isReverseChargeTransaction = true;
                            //                     //nlapiLogExecution("AUDIT", "sectionalClassification", "Trovate righe con TaxCode di tipo ReverseCharge");
                            //                     break;
                            //                 }
                            //             }
                            //         }
                            //         if (isReverseChargeTransaction) {
                            //             break;
                            //         }
                            //     }
                            // }
                            //nlapiLogExecution("AUDIT", "getNumberingConfig_criteria", "bill_isReverseChargeTransaction: " + isReverseChargeTransaction);
                            if (isReverseChargeTransaction) {
                                //nlapiLogExecution("AUDIT", "sectionalClassification_", "Fattura Acquisto e Note Credito RevCh Nazionale");
                                tranIDMask = ialConfiguration.RevCh_TranIDMask_NazBill.value;
                                tranProgLen = ialConfiguration.RevCh_TranProgLen_NazBill.value;
                                sectional = 10;
                            }
                            else {
                                //nlapiLogExecution("AUDIT", "sectionalClassification_", "Fattura e Note Credito Acquisto");
                                tranIDMask = ialConfiguration.TranIDMask_Bill.value;
                                tranProgLen = ialConfiguration.TranProgLen_Bill.value;
                                sectional = 9;
                            }
                        }
                    }
                }
            }

            //nlapiLogExecution("AUDIT", "sectionalClassification_", "tranProgLen: " + tranProgLen);
            //nlapiLogExecution("AUDIT", "sectionalClassification_", "tranIDMask: " + tranIDMask);
            //nlapiLogExecution("AUDIT", "sectionalClassification_", "sectional: " + sectional);
            var RetObj = {};
            RetObj.SectionalType = sectional;
            RetObj.SequenceNumberLength = tranProgLen;
            RetObj.SequenceNumberPattern = tranIDMask;

            //nlapiLogExecution("AUDIT", "sectionalClassification", "END");
            return RetObj;
        }

        return {
            getNumberingConfig: _getNumberingConfig
        }
    }
);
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

        return{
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
                        nlapiLogExecution('DEBUG', 'getAndCreateSequenceNumber', 'isError - exc: ' + exc);
                        isError = true;
                    }
                }while(isError && tries < 10);

                if(padincrementedNumber != 0){
                    return padincrementedNumber;
                }else{
                    throw 'An unexpected error has been occured'
                }
            }
        };
    }
);


var myGovernanceThreshold = 200, // RESCHEDULE WHEN REMAINING UNITS ARE LOWER THAN THIS PARAM
    myDurationThreshold = 10; // RESCHEDULE WHEN RUNNING FOR MORE MINUTES THAN THIS PARAM

var GLOBAL_schedScriptHandler = new SchedScriptHandler();
GLOBAL_schedScriptHandler.init(myGovernanceThreshold, myDurationThreshold);


define('IL_BulkRenumbering', ['CLU_Searches_v3', 'IL_Config', 'IL_Numbering', 'IL_NumberingConfig', 'IL_SequenceNumber', 'module'],
    function (Search, IL_Config, IL_Numbering, IL_NumberingConfig, IL_SequenceNumber, module) {

        var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');
        var _getDefaultSubSectional = function (subsidiaryId) {
            if(typeof GLOBAL_schedScriptHandler!="undefined"){GLOBAL_schedScriptHandler.checkIfICanContinueOrRescheduleScript();}
            var filters = [new nlobjSearchFilter('name', null, 'is', 'Default')];
            if(isOW){
                filters.push(new nlobjSearchFilter('custrecord_clu_il_subsec_dim_avail_subs', null, 'is', subsidiaryId));
            }
            var defaultSubSectionals = Search.getResults({
                rectype: 'customrecord_clu_il_subsectional_dim',
                filters: filters,
                cols: [{name: 'internalid'}]
            });

            if (defaultSubSectionals.length == 1) {
                return defaultSubSectionals[0];
            } else {
                throw 'Default sub sectional not found'
            }
        };

        var _getDefaultRegister = function (subsidiaryId) {
            if(typeof GLOBAL_schedScriptHandler!="undefined"){GLOBAL_schedScriptHandler.checkIfICanContinueOrRescheduleScript();}
            var filters = [new nlobjSearchFilter('name', null, 'is', 'Default')];
            if(isOW){
                filters.push(new nlobjSearchFilter('custrecord_clu_il_vatregisters_subs', null, 'is', subsidiaryId));
            }
            var defaultRegisters = Search.getResults({
                rectype: 'customrecord_clu_il_vatregisters',
                filters: filters,
                cols: [{name: 'internalid'}]
            });

            //if IsOw

            if (defaultRegisters.length == 1) {
                return defaultRegisters[0];
            } else {
                throw 'Default register not found'
            }
        };

        var _getIALSubsidiaries = function () {
            if(typeof GLOBAL_schedScriptHandler!="undefined"){GLOBAL_schedScriptHandler.checkIfICanContinueOrRescheduleScript();}
            return Search.getResults({
                rectype: 'subsidiary',
                filters: [new nlobjSearchFilter('custrecord_clu_il_subsidiary', null, 'is', 'T')],
                cols: [{name: 'internalid'}]
            });
        };

        var _getSequenceNumbers = function (subsidiaryId, sectionalType, year) {
            if(typeof GLOBAL_schedScriptHandler!="undefined"){GLOBAL_schedScriptHandler.checkIfICanContinueOrRescheduleScript();}
            var filters = [];
            filters.push(new nlobjSearchFilter('custrecord_il_seqnumb_sectional', null, 'is', sectionalType));
            filters.push(new nlobjSearchFilter('custrecord_il_seqnumb_fiscalyear', null, 'equalto', year));
            if(isOW){
                filters.push(new nlobjSearchFilter('custrecord_il_seqnumb_subsidiary', null, 'is', subsidiaryId));
            }
            var sequenceNumbers = Search.getResults({
                rectype: 'customrecord_il_seqnumb',
                filters: filters,
                cols: [
                    {name: 'custrecord_il_seqnumb_label'},
                    {name: 'custrecord_il_seqnumb_date'},
                    {name: 'custrecord_il_seqnumb_counter'},
                    {name: 'custrecord_il_seqnumb_is_hole'},
                    {name: 'custrecord_il_seqnumb_transaction'}
                ]
            });

            return _.map(sequenceNumbers, function (sequenceNum) {
                return {
                    id: sequenceNum.id,
                    label: sequenceNum.custrecord_il_seqnumb_label,
                    date: sequenceNum.custrecord_il_seqnumb_date,
                    counter: parseInt(sequenceNum.custrecord_il_seqnumb_counter),
                    isNumberingGap: sequenceNum.custrecord_il_seqnumb_is_hole == 'T',
                    transaction: sequenceNum.custrecord_il_seqnumb_transaction
                }
            })
        };

        var _getSectional = function (subsidiaryId, sectionalType, subSectional, register, year) {
            if(typeof GLOBAL_schedScriptHandler!="undefined"){GLOBAL_schedScriptHandler.checkIfICanContinueOrRescheduleScript();}
            var filters =  [new nlobjSearchFilter('custrecord_clu_il_sectionals_type', null, 'is', sectionalType),
                            new nlobjSearchFilter('custrecord_clu_il_sectionals_subsect', null, 'is', subSectional),
                            new nlobjSearchFilter('custrecord_clu_il_sectional_registers', null, 'is', register),
                            new nlobjSearchFilter('custrecord_clu_il_sectionals_yearn', null, 'equalto', year)];
            if(isOW){
                filters.push(new nlobjSearchFilter('custrecord_clu_il_sectionals_sub', null, 'is', subsidiaryId));
            }
            var sectionals = Search.getResults({
                rectype: 'customrecord_il_seqnum_sectionals',
                filters: filters,
                cols: [{name: 'internalid'}, {name: 'name'}]
            });

            if (sectionals.length == 1) {
                return sectionals[0];
            } else {
                throw 'Found ' + sectionals.length + ' sectionals (subsidiaryId: ' + subsidiaryId + ', sectionalType: ' + sectionalType + ', subSectional: ' + subSectional + ', register: ' + register + ', year: ' + year + ')';
            }
        };

        var _getTargetTransactions = function (subsidiaryId, tranType) {
            if(typeof GLOBAL_schedScriptHandler!="undefined"){GLOBAL_schedScriptHandler.checkIfICanContinueOrRescheduleScript();}
            var filters = [];
            filters.push(new nlobjSearchFilter('type', null, 'anyof', tranType));
            if(isOW){
                filters.push(new nlobjSearchFilter('subsidiary', null, 'is', subsidiaryId));
            }
            var transactions = Search.getResults({
                ssid: 'customsearch_clu_il_renumberingtarget',
                filters: filters,
                cols: [
                    {name: 'type'},
                    {name: 'custbody_clu_il29'},
                    {name: 'custbody_clu_il70'},
                    {name: 'custbody_clu_il79'},
                    {name: 'custbody_clu_il9'},
                    {name: 'custbody_clu_il21'},
                    {name: 'custbody_clu_il25'},
                    {name: 'custbody_clu_il22'},
                    {name: 'custbody_clu_il26'},
                    {name: 'custbody_clu_il30'},
                    {name: 'custbody_clu_il6'},
                    {name: 'trandate'},
                    {name: 'tranid'},
                    {name: 'customform'}
                ]
            });
            return _.map(transactions, function (transaction) {
                return {
                    id: transaction.id,
                    type: transaction.type,
                    custbody_clu_il29: transaction.custbody_clu_il29,
                    custbody_clu_il70: transaction.custbody_clu_il70,
                    custbody_clu_il79: transaction.custbody_clu_il79,
                    custbody_clu_il9: transaction.custbody_clu_il9,
                    custbody_clu_il21: transaction.custbody_clu_il21,
                    custbody_clu_il25: transaction.custbody_clu_il25,
                    custbody_clu_il22: transaction.custbody_clu_il22,
                    custbody_clu_il26: transaction.custbody_clu_il26,
                    custbody_clu_il30: transaction.custbody_clu_il30,
                    counter: parseInt(transaction.custbody_clu_il6),
                    trandate: transaction.trandate,
                    tranid: transaction.tranid,
                    customForm: transaction.customform,
                    customForm_text: transaction.customform_text
                }
            });
        };

        var _run = function () {
            nlapiLogExecution('AUDIT', module.id + 'core', 'START');
            var ILBaseConfig = IL_Config.GetILSubsidiariesConfig(true);

            var ialSubsidiaries = [];
            var subsidiariesIds = [];

            if(isOW) {
                ialSubsidiaries = _getIALSubsidiaries();
                subsidiariesIds = _.pluck(ialSubsidiaries, 'id');
            } else {
                subsidiariesIds = [1];
            }

            nlapiLogExecution('AUDIT', module.id + 'core', 'Found ' + ialSubsidiaries.length + ' IAL subsidiaries');

            _.each(subsidiariesIds, function (subsidiaryId) {
                var subsidiaryConfig = ILBaseConfig[subsidiaryId];

                var defaultSubSectional = _getDefaultSubSectional(subsidiaryId);
                var defaultRegister = _getDefaultRegister(subsidiaryId);
                var invoiceAndCreditMemoUseSameProtocol = false;

                if(!isOW) {
                    if (subsidiaryConfig && subsidiaryConfig.BaseConfigValues && subsidiaryConfig.BaseConfigValues.Tran_InvcCreditMemoSameProgressive) {
                        invoiceAndCreditMemoUseSameProtocol = subsidiaryConfig.BaseConfigValues.Tran_InvcCreditMemoSameProgressive.value == 'T';
                    }
                }else {
                    if (subsidiaryConfig && subsidiaryConfig.SubsidiaryConfigValues && subsidiaryConfig.SubsidiaryConfigValues.Tran_InvcCreditMemoSameProgressive) {
                        invoiceAndCreditMemoUseSameProtocol = subsidiaryConfig.SubsidiaryConfigValues.Tran_InvcCreditMemoSameProgressive.value == 'T';
                    }
                }

                nlapiLogExecution('AUDIT', module.id + ' core [subsidiary ' + subsidiaryId + '][targetTransactionsLength]', 'invoiceAndCreditMemoUseSameProtocol: ' + invoiceAndCreditMemoUseSameProtocol);

                var transactionTypes;
                if (invoiceAndCreditMemoUseSameProtocol) {
                    transactionTypes = [
                        ['CustInvc', 'CustCred'],
                        ['VendBill','VendCred'],
                        ['CashSale'],
                        ['CashRfnd'],
                        ['ItemShip']
                    ]
                } else {
                    transactionTypes = [
                        ['CustInvc'],
                        ['CustCred'],
                        ['VendBill','VendCred'],
                        ['CashSale'],
                        ['CashRfnd'],
                        ['ItemShip']
                    ]
                }

                _.each(transactionTypes, function (tranType) {
                    var targetTransactions = _getTargetTransactions(subsidiaryId, tranType);
                    nlapiLogExecution('AUDIT', module.id + ' core[subsidiary ' + subsidiaryId + '][' + tranType.join(',') + ']', 'Found ' + targetTransactions.length + ' transactions');
                    if (targetTransactions.length > 0) {
                        targetTransactions = _.map(targetTransactions, function (transaction) {
                            if(typeof GLOBAL_schedScriptHandler!="undefined"){GLOBAL_schedScriptHandler.checkIfICanContinueOrRescheduleScript();}
                            var numberingCfg = IL_NumberingConfig.getNumberingConfig(transaction, subsidiaryConfig);
                            transaction.sectionalType = numberingCfg.SectionalType;
                            transaction.sequenceNumberLength = numberingCfg.SequenceNumberLength;
                            transaction.sequenceNumberPattern = numberingCfg.SequenceNumberPattern;
                            transaction.year = nlapiStringToDate(transaction.trandate).getFullYear();
                            return transaction;
                        });

                        nlapiLogExecution('AUDIT', module.id + ' core [subsidiary ' + subsidiaryId + '][' + tranType.join(',') + ']', 'Found ' + targetTransactions.length + ' transactions');

                        var createdFiles = _CreateJSONFile('targetTransactions', JSON.stringify(targetTransactions));

                        nlapiLogExecution('AUDIT', module.id + ' core [subsidiary ' + subsidiaryId + '][' + tranType.join(',') + ']', 'createdFiles: ' + createdFiles);

                        var groupedTransactions = _.groupBy(targetTransactions, function (transaction) {
                            return transaction.sectionalType + '_' + transaction.year
                        });

                        _.each(groupedTransactions, function (sectionalTypeTransactions, key) {

                            sectionalTypeTransactions = _.sortBy(sectionalTypeTransactions, function (tran) {
                                return tran.counter
                            });
                            var sectionalType = key.split('_')[0];
                            var year = key.split('_')[1];



                            var sectional = _getSectional(subsidiaryId, sectionalType, defaultSubSectional.id, defaultRegister.id, year);
                            var sequenceNumbers = _getSequenceNumbers(subsidiaryId, sectionalType, year);
                            var minCounter = 1;//_.min(sectionalTypeTransactions, 'counter').counter;
                            var maxCounter = _.max(sectionalTypeTransactions, 'counter').counter;

                            var sequenceNumberLength = sectionalTypeTransactions[0].sequenceNumberLength;
                            var sequenceNumberPattern = sectionalTypeTransactions[0].sequenceNumberPattern;
                            var lastValidDate = nlapiStringToDate(sectionalTypeTransactions[0].trandate);

                            nlapiLogExecution('DEBUG', module.id + ' core [subsidiary ' + subsidiaryId + '][' + tranType.join(',') + ']', 'minCounter: ' + minCounter + ' - maxCounter: ' + maxCounter + '*******************************************');
                            for (var count = minCounter; count <= maxCounter; count++) {
                                nlapiLogExecution('AUDIT', module.id + 'core exist [subsidiary ' + subsidiaryId + '][' + tranType + ']', count + ' -------------------------- ');

                                var startTime = new Date().getTime();

                                var currentTransaction = _.where(sectionalTypeTransactions, {counter: count});
                                if (currentTransaction.length == 1) {
                                    currentTransaction = currentTransaction[0];
                                } else if (currentTransaction.length > 1) {
                                    throw 'Found sectional ('+sectionalType+') duplicated transaction with ids: ' + _.pluck(currentTransaction, 'id').join(', ')
                                } else {
                                    currentTransaction = '';
                                }

                                var sequenceNumber = _.findWhere(sequenceNumbers, {counter: count});
                                var newSequenceNumber;
                                if (!sequenceNumber) {
                                    if (currentTransaction) {
                                        nlapiLogExecution('AUDIT', module.id + 'core exist [subsidiary ' + subsidiaryId + '][' + tranType + ']', count + ' ----- Going to create new sequence number for transaction with id ' + currentTransaction.id);
                                        if(typeof GLOBAL_schedScriptHandler!="undefined"){GLOBAL_schedScriptHandler.checkIfICanContinueOrRescheduleScript();}
                                        newSequenceNumber = IL_Numbering.getAndCreateSequenceNumber({
                                            TransactionId: currentTransaction.id,
                                            CurrentTranDate: nlapiStringToDate(currentTransaction.trandate),
                                            Subsidiary: subsidiaryId,
                                            SectionalType: sectionalType,
                                            SectionalId: sectional.id,
                                            SequenceNumberLength: sequenceNumberLength,
                                            SequenceNumberPattern: sequenceNumberPattern,
                                            RecoverNumberingGap: false,
                                            CustomForm: currentTransaction.customForm,
                                            CustomForm_text: currentTransaction.customForm_text
                                        });
                                        lastValidDate = nlapiStringToDate(currentTransaction.trandate);
                                        if (currentTransaction.tranid != newSequenceNumber.NewSequenceNumber) {
                                            nlapiSubmitField('customrecord_il_seqnumb', newSequenceNumber.SequenceNumberID, 'custrecord_il_seqnumb_isnumbmismatch', 'T');
                                            nlapiLogExecution('ERROR', 'core exist', 'count: ' + count + ' WRONG TRANID tranid: ' +currentTransaction.tranid+ '- newSequenceNumber: ' + newSequenceNumber.NewSequenceNumber + ' - details: ' + JSON.stringify(newSequenceNumber));
                                            //nlapiLogExecution('DEBUG', 'DEBUG_', 'currentTransaction: ' + JSON.stringify(currentTransaction));
                                            //nlapiLogExecution('DEBUG', 'DEBUG_', 'sectionalTypeTransactions: ' + JSON.stringify(sectionalTypeTransactions));
                                        }

                                        if (count != newSequenceNumber.incrementedNumber) {
                                            nlapiLogExecution('ERROR', 'core exist', 'count: ' + count + ' WRONG COUNT  - generated incrementedNumber: ' + newSequenceNumber.incrementedNumber + ' - newSequenceNumber: ' + JSON.stringify(newSequenceNumber));
                                            //nlapiLogExecution('DEBUG', 'DEBUG', 'currentTransaction: ' + JSON.stringify(currentTransaction));
                                            //nlapiLogExecution('DEBUG', 'DEBUG', 'sectionalTypeTransactions: ' + JSON.stringify(sectionalTypeTransactions));
                                        }

                                        if (!newSequenceNumber.incrementedNumber){
                                            throw 'Sequence Number not Generated'
                                        }
                                    } else {
                                        nlapiLogExecution('AUDIT', module.id + 'core gap [subsidiary ' + subsidiaryId + '][' + tranType + ']', count + ' GAP Going to create new sequence number (is numbering gap)');
                                        if(typeof GLOBAL_schedScriptHandler!="undefined"){GLOBAL_schedScriptHandler.checkIfICanContinueOrRescheduleScript();}
                                        newSequenceNumber = IL_Numbering.getAndCreateSequenceNumber({
                                            createAsGap: true,
                                            CurrentTranDate: lastValidDate,
                                            Subsidiary: subsidiaryId,
                                            SectionalType: sectionalType,
                                            SectionalId: sectional.id,
                                            SequenceNumberLength: sequenceNumberLength,
                                            SequenceNumberPattern: sequenceNumberPattern,
                                            RecoverNumberingGap: false
                                        });
                                        if (count != newSequenceNumber.incrementedNumber) {
                                            nlapiLogExecution('ERROR', 'core gap', 'count: ' + count + ' - generated incrementedNumber: ' + newSequenceNumber.incrementedNumber + ' - newSequenceNumber: ' + JSON.stringify(newSequenceNumber));
                                            //nlapiLogExecution('DEBUG', 'DEBUG', 'currentTransaction: ' + JSON.stringify(currentTransaction));
                                            //nlapiLogExecution('DEBUG', 'DEBUG', 'sectionalTypeTransactions: ' + JSON.stringify(sectionalTypeTransactions));
                                        }
                                    }
                                    //nlapiLogExecution('AUDIT', module.id + '[subsidiary ' + subsidiaryId + '][' + tranType + '][time]', 'Created new sequence number in ' + (startTime - new Date().getTime()) + ' milliseconds');
                                } else {
                                    nlapiLogExecution('AUDIT', module.id + 'core [subsidiary ' + subsidiaryId + '][' + tranType + '][time]', ' ----- Skipping, already exist');
                                }
                            }
                        });
                    }
                });
            });
            nlapiLogExecution('AUDIT', module.id + 'core', 'END');
        };

        _CreateJSONFile = function (name, logstring) {
            'use strict'

            var CreatedFiles = []

            try {

                if (!logstring) {
                    throw 'filename: ' + name + ' ,you must specify a string for save into JSON file, logstring: ' + logstring
                }

                var size = 10000000;

                var sRemainingMessage = logstring;
                var bOneLogWritten = false;
                var iCount = 0;
                while (sRemainingMessage.length > 0 || !bOneLogWritten) {
                    var sLoggingPart = sRemainingMessage.substr(0, size);
                    sRemainingMessage = sRemainingMessage.substr(size);

                    var filename = name + '_' + iCount + '.json';

                    var File = nlapiCreateFile(filename, 'PLAINTEXT', sLoggingPart);

                    File.setFolder(-15);

                    CreatedFiles.push(nlapiSubmitFile(File));
                    nlapiLogExecution('DEBUG', 'run', 'File ' + iCount + ' created: ' + name);

                    iCount++;
                    bOneLogWritten = true;
                }


            }
            catch (oExc) {
                nlapiLogExecution('ERROR', '_LogToFile', 'Cannot save the log to file: ' + oExc.toString())
            }

            return CreatedFiles;
        }

        return {
            run: _run
        }
    }
);

run = function () {
    return require('IL_BulkRenumbering').run();
};