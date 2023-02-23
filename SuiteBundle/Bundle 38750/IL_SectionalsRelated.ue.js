// -------------------------------------------------------------------------------
// source files tracked by: COMMIT="b695ad26a1f4abe677dab30754f1d06a53a42d04", TAG="b695ad26a1f4abe677dab30754f1d06a53a42d04"
//    C:\CLUSTIN\Projects\ExtLibraries\almond\0.3.1\almond.min.js
//    C:\CLUSTIN\Projects\ExtLibraries\underscore\1.8.3\underscore.min.js
//    C:\CLUSTIN\Projects\CLU_Libs\Logger\v1\SL_Log.js
//    C:\CLUSTIN\Projects\CLU_Libs\Searches\v3\CLU_Searches_v3.js
//    units\Numbering\modules\IL_SectionalsBulkCreation.js
//    units\Numbering\user_events\IL_SectionalsRelated.ue.js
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
define('IL_SectionalsBulkCreation', ['CLU_Searches_v3', 'module'],
    function (Search, module) {

        var _createSectionals = function (options) {
            nlapiLogExecution('AUDIT', module.id + ' - [IL_SectionalsBulkCreation]', 'START');
            var subsidiaries = options.subsidiaries;
            var registers = options.registers;
            var sectionalTypes = options.sectionalTypes;
            var relatedSubSectionalId = options.relatedSubSectionalId;
            var relatedSubSectionalName = options.relatedSubSectionalName;
            var solarYear = options.solarYear;
            nlapiLogExecution('AUDIT', module.id + ' - [IL_SectionalsBulkCreation]', 'subsidiaries:  '+JSON.stringify(subsidiaries));
            nlapiLogExecution('AUDIT', module.id + ' - [IL_SectionalsBulkCreation]', 'solarYear:  '+solarYear);


            var sectionalTypesSearch = Search.getResults({
                rectype:'customrecord_il_seqnum_sectional',
                filters:[new nlobjSearchFilter('internalid', null, 'anyof', sectionalTypes)],
                cols:[{name: 'name'}]
            });

            sectionalTypes = _.map(sectionalTypesSearch, function (sectionalType) {
                return {
                    id: sectionalType.id,
                    name: sectionalType.name
                }
            });


            var currentYear = solarYear || new Date().getFullYear();
            var filters = [
                new nlobjSearchFilter('custrecord_clu_il_sectional_registers', null, 'anyof', registers),
                new nlobjSearchFilter('custrecord_clu_il_sectionals_type', null, 'anyof', _.pluck(sectionalTypes, 'id')),
                new nlobjSearchFilter('custrecord_clu_il_sectionals_subsect', null, 'is', relatedSubSectionalId),
                new nlobjSearchFilter('custrecord_clu_il_sectionals_yearn', null, 'equalto', currentYear)
            ];
            var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');
            if(isOW) {
                filters.push(new nlobjSearchFilter('custrecord_clu_il_sectionals_sub', null, 'anyof', subsidiaries));
            }
            var existingSectionals = Search.getResults({
                rectype: 'customrecord_il_seqnum_sectionals',
                filters: filters,
                cols: [{name: 'custrecord_clu_il_sectionals_sub'}, {name: 'custrecord_clu_il_sectional_registers'}, {name: 'custrecord_clu_il_sectionals_type'}]
            });
            existingSectionals = _.map(existingSectionals, function (sectional) {
                return {
                    id: sectional.id,
                    subsidiary: sectional.custrecord_clu_il_sectionals_sub,
                    register: sectional.custrecord_clu_il_sectional_registers,
                    type: sectional.custrecord_clu_il_sectionals_type
                }
            });

            _.each(subsidiaries, function (subsidiary) {
                var filters = [
                    new nlobjSearchFilter('custrecord_clu_il_vat_solaryear', null, 'equalto', currentYear)
                ];
                if(isOW) {
                    filters.push(new nlobjSearchFilter('custrecord_clu_il_vat_subsidiary', null, 'is', subsidiary));
                }
                var solarYears = Search.getResults({
                    rectype: 'customrecord_clu_il_subsid_solaryear',
                    filters: filters,
                    cols: [{name: 'internalid'}]
                });
                nlapiLogExecution('AUDIT', module.id + ' - [IL_SectionalsBulkCreation]', 'solarYears:  '+JSON.stringify(solarYears));
                nlapiLogExecution('AUDIT', module.id + ' - [IL_SectionalsBulkCreation]', 'registers:  '+JSON.stringify(registers));
                nlapiLogExecution('AUDIT', module.id + ' - [IL_SectionalsBulkCreation]', 'sectionalTypes:  '+JSON.stringify(sectionalTypes));
                if (solarYears.length == 1) {
                    var solarYearId = solarYears[0].id;
                    _.each(registers, function (register) {
                        _.each(sectionalTypes, function (secType) {
                            if (!_.findWhere(existingSectionals, {
                                    subsidiary: subsidiary,
                                    register: register,
                                    type: secType.id
                                })) {
                                nlapiLogExecution('AUDIT', module.id + ' - [IL_SectionalsBulkCreation]', 'going to create new istances of customrecord_il_seqnum_sectionals');


                                var sectionalName = secType.name + ' ' + relatedSubSectionalName;

                                var sectionalRec = nlapiCreateRecord('customrecord_il_seqnum_sectionals');
                                sectionalRec.setFieldValue('name', sectionalName);
                                sectionalRec.setFieldValue('custrecord_clu_il_sectionals_sub', subsidiary);
                                sectionalRec.setFieldValue('custrecord_clu_il_sectional_registers', register);
                                sectionalRec.setFieldValue('custrecord_clu_il_sectionals_type', secType.id);
                                sectionalRec.setFieldValue('custrecord_clu_il_sectionals_solaryear', solarYearId);
                                sectionalRec.setFieldValue('custrecord_clu_il_startfrom', 0);
                                sectionalRec.setFieldValue('custrecord_clu_il_sectionals_subsect', relatedSubSectionalId);
                                nlapiLogExecution('AUDIT', module.id + ' - [IL_SectionalsBulkCreation]', 'going to submit new customrecord_il_seqnum_sectionals record');

                                var secId = nlapiSubmitRecord(sectionalRec, false, true);
                                nlapiLogExecution('AUDIT', module.id + ' - [createSectionals]', 'Created sectional ' + sectionalName + '(' + secId + ')')
                            }
                        });
                    });
                }
            });
            nlapiLogExecution('AUDIT', module.id + ' - [IL_SectionalsBulkCreation]', 'END');

        };

        return {
            createSectionals: _createSectionals
        }
    });
define('IL_SectionalsRelated', ['CLU_Searches_v3', 'IL_SectionalsBulkCreation', 'module'],
    function (Search, SectionalsBulkCreation, module) {

        var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');

        var formConfig = {
            customrecord_il_seqnum_sectionals: {
                toEnableFields: [
                    'custrecord_clu_il_sectionals_sub',
                    'custrecord_clu_il_sectionals_yearn',
                    'custrecord_clu_il_sectionals_type',
                    'custrecord_clu_il_startfrom'
                ],
                toDisableFields: [
                    'custrecord_clu_il_sectionals_sub',
                    'custrecord_clu_il_sectionals_yearn',
                    'custrecord_clu_il_startfrom'
                ]
            },
            customrecord_clu_il_subsectional_dim: {
                toEnableFields: []
            },
            customrecord_clu_il_vatregisters: {
                toEnableFields: []
            }
        };

        var manageFormFields_BL = function (type, form, request, recordType) {
            nlapiLogExecution('AUDIT', module.id + ' - [manageFormFields_BL][' + type + '][' + nlapiGetRecordType() + ']', 'START');
            if ((type == 'edit' || type == 'create') && request) {
                var isCluAdmin = request.getParameter('iscluadmin') == 'T';
                var subsidiaryId = request.getParameter('subid');
                var solarYearId = request.getParameter('solaryearid');

                if (!solarYearId) {
                    solarYearId = nlapiGetFieldValue('custrecord_clu_il_sectionals_solaryear')
                }

                if (!subsidiaryId) {
                    if(isOW){
                        subsidiaryId = nlapiGetFieldValue('custrecord_clu_il_sectionals_sub')
                    }
                    else {
                        subsidiaryId = 1;
                    }
                }

                if (!(solarYearId || isCluAdmin)) {
                    throw 'SREL0001 - Missing required URL parameters solaryearid'
                }

                if (solarYearId) {
                    var referrerParamsField = form.addField('custpage_referrer', 'longtext', '');
                    referrerParamsField.setDisplayType('hidden');

                    var referrerParams = {
                        recId: solarYearId
                    };

                    referrerParamsField.setDefaultValue(referrerParams ? JSON.stringify(referrerParams) : '');
                }

                var field;
                _.each(formConfig[recordType].toDisableFields, function (fieldId) {
                    field = form.getField(fieldId);
                    field.setDisplayType('disabled');
                });

                if (recordType == 'customrecord_il_seqnum_sectionals') {

                    if (!(subsidiaryId || isCluAdmin)) {
                        throw 'SREL0003 - Missing required URL parameters subid'
                    }

                    if (subsidiaryId && solarYearId) {
                        nlapiSetFieldValue('custrecord_clu_il_sectionals_sub', subsidiaryId);
                        nlapiSetFieldValue('custrecord_clu_il_sectionals_solaryear', solarYearId);

                        var regid = request.getParameter('regid');

                        if (regid) {
                            nlapiSetFieldValue('custrecord_clu_il_sectional_registers', regid);
                        }

                        try {
                            nlapiSetFieldText('custrecord_clu_il_sectionals_subsect', 'Default');
                        } catch (exc) {
                            nlapiLogExecution('AUDIT', '[manageFormFields_BL][' + type + '][' + nlapiGetRecordType() + '] maxcount', 'Cant set default register as register, need to create default sub sectional for this new register');
                        }

                        var custrecord_clu_il_sectionals_yearn = nlapiGetFieldValue('custrecord_clu_il_sectionals_yearn');
                        nlapiLogExecution('AUDIT', '[manageFormFields_BL][' + type + '][' + nlapiGetRecordType() + '] maxcount', 'custrecord_clu_il_sectionals_yearn: ' + custrecord_clu_il_sectionals_yearn);
                        var CurrentSectionalMax = 0;

                        if (custrecord_clu_il_sectionals_yearn) {
                            var filters = [];
                            filters.push(new nlobjSearchFilter('custrecord_il_seqnumb_subsidiary', null, 'is', subsidiaryId));
                            filters.push(new nlobjSearchFilter('custrecord_il_seqnumb_fiscalyear', null, 'equalto', custrecord_clu_il_sectionals_yearn));

                            nlapiLogExecution('AUDIT', '[manageFormFields_BL][' + type + '][' + nlapiGetRecordType() + '] maxcount', 'Filters, subsidiaryId: ' + subsidiaryId + ', yearn: ' + custrecord_clu_il_sectionals_yearn);

                            var sectionalMaxCounter = Search.getResults({
                                ssid: 'customsearch_clu_il_seq_numb_max_n',
                                filters: filters
                            });

                            var sectionalMaxCounter_GrpBySectionalId = _.indexBy(sectionalMaxCounter, 'custrecord_il_seqnumb_real_sectional');

                            nlapiLogExecution('DEBUG', '[manageFormFields_BL][' + type + '][' + nlapiGetRecordType() + '] maxcount', 'sectionalMaxCounter: ' + JSON.stringify(sectionalMaxCounter));


                            var CurrentRecId = nlapiGetRecordId();
                            if (CurrentRecId) {
                                if (typeof sectionalMaxCounter_GrpBySectionalId[CurrentRecId] != 'undefined') {
                                    if (sectionalMaxCounter_GrpBySectionalId[CurrentRecId].custrecord_il_seqnumb_counter) {
                                        CurrentSectionalMax = parseInt(sectionalMaxCounter_GrpBySectionalId[CurrentRecId].custrecord_il_seqnumb_counter, 10);
                                    }
                                }
                            }
                        }


                        nlapiLogExecution('AUDIT', '[manageFormFields_BL][' + type + '][' + nlapiGetRecordType() + '] maxcount', 'CurrentSectionalMax: ' + CurrentSectionalMax);


                        if (CurrentSectionalMax == 0) {

                            nlapiLogExecution('AUDIT', '[manageFormFields_BL][' + type + '][' + nlapiGetRecordType() + '] maxcount', 'Displayng field');

                            field = form.getField('custrecord_clu_il_startfrom');
                            field.setDisplayType('normal');
                        }
                    }
                }

                if (recordType == 'customrecord_clu_il_subsectional_dim') {
                    var regid = request.getParameter('regid');

                    if (regid) {
                        // DONE MultiselectVSSubsidiary subsectional USELESS, ORIGINAL ERROR
                        //nlapiSetFieldValue('custrecord_clu_il_subsec_dim_avail_subs', regid);
                    }
                }

                if (isCluAdmin) {
                    _.each(formConfig[recordType].toEnableFields, function (fieldId) {
                        field = form.getField(fieldId);
                        field.setDisplayType('normal');
                    });
                }
            }
            nlapiLogExecution('AUDIT', module.id + ' - [manageFormFields_BL][' + type + '][' + nlapiGetRecordType() + ']', 'END');
        };

        var validateRecordIntegrity_BS = function (type, recordType) {
            nlapiLogExecution('AUDIT', module.id + ' - [validateRecordIntegrity_BS][' + type + '][' + nlapiGetRecordType() + ']', 'START');
            var rec;
            if (type == 'create' || type == 'edit') {
                rec = nlapiGetNewRecord();

                if (recordType == 'customrecord_il_seqnum_sectional') {
                    nlapiLogExecution('AUDIT', module.id + ' - [validateRecordIntegrity_BS][' + type + '][' + nlapiGetRecordType() + ']', 'record is customrecord_il_seqnum_sectional syncing tran type field');

                    var transactionsTypes = [];
                    var transactionsTypesDetails = [];

                    var transactionsTypesStr = rec.getFieldValue('custrecord_clu_il_secttype_trantype');
                    nlapiLogExecution('AUDIT', module.id + ' - [validateRecordIntegrity_BS][' + type + '][' + nlapiGetRecordType() + ']', 'Tran types: ' + transactionsTypesStr);

                    var NSTranTypesMap = {};
                    NSTranTypesMap['7'] = 'custinvc';
                    NSTranTypesMap['10'] = 'custcred';
                    NSTranTypesMap['20'] = 'vendcred';
                    NSTranTypesMap['17'] = 'vendbill';
                    NSTranTypesMap['5'] = 'cashsale';
                    NSTranTypesMap['29'] = 'cashrfnd';
                    NSTranTypesMap['32'] = 'itemship';

                    if (transactionsTypesStr) {
                        transactionsTypes = getValuesArrayFromMultiselectString(transactionsTypesStr);

                        for (var iCountTranTypes = 0; iCountTranTypes < transactionsTypes.length; iCountTranTypes++) {
                            var nsId = transactionsTypes[iCountTranTypes];

                            if (typeof NSTranTypesMap[nsId] != 'undefined') {
                                var nsTypeId = NSTranTypesMap[nsId];
                            } else {
                                throw 'SECT001: Selected Transaction Type is not supported. Supported transaction types are Invoice, Credit Memo, Vendor Bill, Vendor Credit, Cash Sale, Cash Refund, Item Fulfillments';
                            }

                            transactionsTypesDetails.push({
                                nsTypeId: nsTypeId,
                                nsId: nsId
                            });
                        }
                    }

                    rec.setFieldValue('custrecord_clu_il_secttype_trantypes_clo', JSON.stringify(transactionsTypesDetails))


                } else {
                    var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');

                    var filters = [];
                    if (type == 'edit') {
                        filters.push(new nlobjSearchFilter('internalid', null, 'noneof', rec.getId()));
                    }

                    switch (recordType) {
                        case 'customrecord_il_seqnum_sectionals':
                            if (isOW) {
                                filters.push(new nlobjSearchFilter('custrecord_clu_il_sectionals_sub', null, 'is', rec.getFieldValue('custrecord_clu_il_sectionals_sub')));
                            }
                            filters.push(new nlobjSearchFilter('custrecord_clu_il_sectionals_solaryear', null, 'is', rec.getFieldValue('custrecord_clu_il_sectionals_solaryear')));
                            filters.push(new nlobjSearchFilter('custrecord_clu_il_sectionals_type', null, 'is', rec.getFieldValue('custrecord_clu_il_sectionals_type')));
                            filters.push(new nlobjSearchFilter('custrecord_clu_il_sectionals_subsect', null, 'is', rec.getFieldValue('custrecord_clu_il_sectionals_subsect')));
                            filters.push(new nlobjSearchFilter('custrecord_clu_il_sectional_registers', null, 'is', rec.getFieldValue('custrecord_clu_il_sectional_registers')));
                            break;

                        case 'customrecord_clu_il_subsectional_dim':
                            if (isOW) {
                                filters.push(new nlobjSearchFilter('custrecord_clu_il_subsec_dim_avail_subs', null, 'is', rec.getFieldValue('custrecord_clu_il_subsec_dim_avail_subs')));
                            }
                            filters.push(new nlobjSearchFilter('name', null, 'is', rec.getFieldValue('name')));
                            filters.push(new nlobjSearchFilter('custrecord_clu_il_subsec_dim_applytype', null, 'is', rec.getFieldValue('custrecord_clu_il_subsec_dim_applytype')));
                            break;

                        case 'customrecord_clu_il_vatregisters':
                            if (isOW) {
                                filters.push(new nlobjSearchFilter('custrecord_clu_il_vatregisters_subs', null, 'is', rec.getFieldValue('custrecord_clu_il_vatregisters_subs')));
                            }
                            filters.push(new nlobjSearchFilter('name', null, 'is', rec.getFieldValue('name')));
                            break;
                    }

                    var duplicatedRecords = Search.getResults({
                        rectype: recordType,
                        filters: filters,
                        cols: [{name: 'internalid'}]
                    });

                    if (duplicatedRecords.length > 0) {
                        throw 'SREL0002 - Record is invalid. Found ' + duplicatedRecords.length + ' duplicated; duplicating id: ' + _.pluck(duplicatedRecords, 'id').join(', ') + ' for record type: ' + recordType + ' '
                    }
                }

                try {

                    for (var iCountTransl = 1; iCountTransl <= nlapiGetLineItemCount('translations'); iCountTransl++) {
                        if (!nlapiGetLineItemValue('translations', 'label', iCountTransl)) {
                            if (nlapiGetFieldValue('name')) {
                                nlapiSetLineItemValue('translations', 'label', iCountTransl, nlapiGetFieldValue('name'));
                            }
                        }
                    }
                } catch (exc) {
                    nlapiLogExecution('ERROR', '[validateRecordIntegrity_BS][' + type + '][' + nlapiGetRecordType() + '][translations]', 'Error setting translations: ' + exc.toString());
                }

            } else if (type == 'delete') {
                if (recordType == 'customrecord_clu_il_subsectional_dim' || recordType == 'customrecord_clu_il_vatregisters') {
                    rec = nlapiGetOldRecord();
                    if (rec.getFieldValue('name') == 'DEFAULT') {
                        throw 'SREL0004 - You can\'t delete the Default record'
                    }
                }
            }
            nlapiLogExecution('AUDIT', module.id + ' - [validateRecordIntegrity_BS][' + type + '][' + nlapiGetRecordType() + ']', 'END');
        };

        var redirectToConfigIfNeeded_AS = function (type) {
            nlapiLogExecution('AUDIT', module.id + ' - [redirectToConfigIfNeeded_AS][' + type + '][' + nlapiGetRecordType() + ']', 'START');
            var rec = nlapiGetNewRecord();

            var referrerParams = rec.getFieldValue('custpage_referrer');


            if (referrerParams) {
                var referrerParamsObj = JSON.parse(referrerParams);
                nlapiSetRedirectURL('SUITELET', 'customscript_clu_il_manage_numb_conf', 'customdeploy_clu_il_manage_numb_conf', false, referrerParamsObj);
            } else {
                nlapiLogExecution('AUDIT', module.id + ' - [afterSubmit][' + type + '][referrerParams][redirect]', 'Avoiding redirect, referrerParams: ' + JSON.stringify(referrerParams));
            }
            nlapiLogExecution('AUDIT', module.id + ' - [redirectToConfigIfNeeded_AS][' + type + '][' + nlapiGetRecordType() + ']', 'END');

            var solarYearId;
            var currentYear;
            if (referrerParams){
                var referrerParamsObj = JSON.parse(referrerParams);
                if (referrerParamsObj.recId){
                    solarYearId = referrerParamsObj.recId;

                    nlapiLogExecution('AUDIT', module.id + ' - [redirectToConfigIfNeeded_AS][' + type + '][' + nlapiGetRecordType() + ']', 'solarYearId: ' + solarYearId);
                    currentYear = nlapiLookupField('customrecord_clu_il_subsid_solaryear', solarYearId, ['custrecord_clu_il_vat_solaryear'])['custrecord_clu_il_vat_solaryear'];

                    nlapiLogExecution('AUDIT', module.id + ' - [redirectToConfigIfNeeded_AS][' + type + '][' + nlapiGetRecordType() + ']', 'currentYear: ' + currentYear);
                }
            }

            if (nlapiGetRecordType() == 'customrecord_clu_il_vatregisters') {
                rec = nlapiGetNewRecord();

                var SubsidiaryId = rec.getFieldValue('custrecord_clu_il_vatregisters_subs');

                var SubFilters = [new nlobjSearchFilter('name', null, 'is', 'Default')];

                // DONE MultiselectVSSubsidiary register SUB FILTER the subsidiary
                if(isOW){
                    SubFilters.push(new nlobjSearchFilter('custrecord_clu_il_subsec_dim_avail_subs', null, 'is', SubsidiaryId));
                }

                var defaultSubSectionals = Search.getResults({
                    rectype: 'customrecord_clu_il_subsectional_dim',
                    filters: SubFilters,
                    cols: [{name: 'internalid'}]
                });

                nlapiLogExecution('AUDIT', module.id + ' - [redirectToConfigIfNeeded_AS][' + type + '][' + nlapiGetRecordType() + ']', 'defaultSubSectionals.length: ' + defaultSubSectionals.length);

                nlapiLogExecution('AUDIT', module.id + ' - [redirectToConfigIfNeeded_AS][' + type + '][' + nlapiGetRecordType() + ']', 'referrerParams: ' + referrerParams);

                if (defaultSubSectionals.length == 1) {
                    var defaultSubSectional = nlapiLoadRecord('customrecord_clu_il_subsectional_dim', defaultSubSectionals[0].id);
                    var registers = getValuesArrayFromMultiselectString(defaultSubSectional.getFieldValue('custrecord_clu_il_subsec_dim_avail_regis'));
                    registers.push(rec.getId());
                    defaultSubSectional.setFieldValues('custrecord_clu_il_subsec_dim_avail_regis', registers);
                    nlapiSubmitRecord(defaultSubSectional, false, true);

                    SectionalsBulkCreation.createSectionals({
                        subsidiaries: getValuesArrayFromMultiselectString(rec.getFieldValue('custrecord_clu_il_vatregisters_subs')),
                        registers: [rec.getId()],
                        sectionalTypes: getValuesArrayFromMultiselectString(defaultSubSectional.getFieldValue('custrecord_clu_il_subsec_dim_applytype')),
                        relatedSubSectionalId: defaultSubSectional.getId(),
                        relatedSubSectionalName: defaultSubSectional.getFieldValue('name'),
                        solarYear: currentYear
                    });
                }
            };

            if (nlapiGetRecordType() == 'customrecord_clu_il_subsectional_dim') {
                rec = nlapiGetNewRecord();
                var oldRec = nlapiGetOldRecord();
                if (oldRec) {
                    // DONE MultiselectVSSubsidiary subsectional NOTHING TO DO
                    var oldSubsidiaries = getValuesArrayFromMultiselectString(oldRec.getFieldValue('custrecord_clu_il_subsec_dim_avail_subs'));
                    var oldSectionalTypes = getValuesArrayFromMultiselectString(oldRec.getFieldValue('custrecord_clu_il_subsec_dim_applytype'));
                    var oldRegisters = getValuesArrayFromMultiselectString(oldRec.getFieldValue('custrecord_clu_il_subsec_dim_avail_regis'));
                }
                // DONE MultiselectVSSubsidiary subsectional NOTHING TO DO
                var subsidiaries = getValuesArrayFromMultiselectString(rec.getFieldValue('custrecord_clu_il_subsec_dim_avail_subs'));
                var sectionalTypes = getValuesArrayFromMultiselectString(rec.getFieldValue('custrecord_clu_il_subsec_dim_applytype'));
                var registers = getValuesArrayFromMultiselectString(rec.getFieldValue('custrecord_clu_il_subsec_dim_avail_regis'));
                if (type == 'create' || type == 'edit'
                    //in questo modo entro solo se sono stati aggiunte nuove voci alle multiselect (se le tolgono non entro nella if)
                    || _.difference(subsidiaries, oldSubsidiaries).length > 0
                    || _.difference(sectionalTypes, oldSectionalTypes).length > 0
                    || _.difference(registers, oldRegisters).length > 0) {



                    SectionalsBulkCreation.createSectionals({
                        subsidiaries: subsidiaries,
                        registers: registers,
                        sectionalTypes: sectionalTypes,
                        relatedSubSectionalId: rec.getId(),
                        relatedSubSectionalName: rec.getFieldValue('name'),
                        solarYear: currentYear
                    });
                }
            };

        };

        var getValuesArrayFromMultiselectString = function (multiselectValue) {

            var MultiselectValues = [];
            var PipeSplitString = String.fromCharCode(5);
            var CommaSplitString = ',';

            nlapiLogExecution('DEBUG', 'getValuesArrayFromMultiselectString', 'Begin: ' + multiselectValue);

            if (multiselectValue){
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
            manageFormFields_BL: manageFormFields_BL,
            validateRecordIntegrity_BS: validateRecordIntegrity_BS,
            redirectToConfigIfNeeded_AS: redirectToConfigIfNeeded_AS
        }

    });

var CTX = nlapiGetContext();
sectionalRelated_BL = function (type, form, request) {

    var ScriptType = CTX.getScriptType();

    nlapiLogExecution('DEBUG', 'sectionalRelated_BL', 'Begin (' + type + ') nlapiGetRecordType(): ' + nlapiGetRecordType() + ' ScriptType: ' + ScriptType);
    switch (nlapiGetRecordType()) {
        case 'customrecord_il_seqnum_sectionals':
        case 'customrecord_clu_il_subsectional_dim':
        case 'customrecord_clu_il_vatregisters':
            return require('IL_SectionalsRelated').manageFormFields_BL(type, form, request, nlapiGetRecordType());
            break;

        default:
            nlapiLogExecution('DEBUG', 'sectionalRelated_BL', 'End (NOT MANAGED)(' + type + ') nlapiGetRecordType(): ' + nlapiGetRecordType());
            break;
    }
    nlapiLogExecution('DEBUG', 'sectionalRelated_BL', 'End (' + type + ') nlapiGetRecordType(): ' + nlapiGetRecordType());
};

sectionalRelated_BS = function (type) {

    var ScriptType = CTX.getScriptType();

    nlapiLogExecution('DEBUG', 'sectionalRelated_BS', 'Begin (' + type + ') nlapiGetRecordType(): ' + nlapiGetRecordType() + ' ScriptType: ' + ScriptType);
    switch (nlapiGetRecordType()) {
        case 'customrecord_il_seqnum_sectionals':
        case 'customrecord_clu_il_subsectional_dim':
        case 'customrecord_clu_il_vatregisters':
        case 'customrecord_il_seqnum_sectional':
            return require('IL_SectionalsRelated').validateRecordIntegrity_BS(type, nlapiGetRecordType());
            break;

        default:
            nlapiLogExecution('DEBUG', 'sectionalRelated_BS', 'End (NOT MANAGED)(' + type + ') nlapiGetRecordType(): ' + nlapiGetRecordType());
            break;
    }
    nlapiLogExecution('DEBUG', 'sectionalRelated_BS', 'End (' + type + ') nlapiGetRecordType(): ' + nlapiGetRecordType());
};

sectionalRelated_AS = function (type) {

    var ScriptType = CTX.getScriptType();

    nlapiLogExecution('DEBUG', 'sectionalRelated_AS', 'begin (' + type + ') nlapiGetRecordType(): ' + nlapiGetRecordType() + ' ScriptType: ' + ScriptType);
    switch (nlapiGetRecordType()) {
        case 'customrecord_il_seqnum_sectionals':
        case 'customrecord_clu_il_subsectional_dim':
        case 'customrecord_clu_il_vatregisters':
            return require('IL_SectionalsRelated').redirectToConfigIfNeeded_AS(type);

            nlapiLogExecution('DEBUG', 'sectionalRelated_AS', 'End (MANAGED)(' + type + ') nlapiGetRecordType(): ' + nlapiGetRecordType());
            break;

        default:
            nlapiLogExecution('DEBUG', 'sectionalRelated_AS', 'End (NOT MANAGED)(' + type + ') nlapiGetRecordType(): ' + nlapiGetRecordType());
            break;
    }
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