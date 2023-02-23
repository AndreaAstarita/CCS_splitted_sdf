// -------------------------------------------------------------------------------
// source files tracked by: COMMIT="b695ad26a1f4abe677dab30754f1d06a53a42d04", TAG="b695ad26a1f4abe677dab30754f1d06a53a42d04"
//    C:\Projects\ExtLibraries\underscore\1.8.3\underscore.min.js
//    C:\Projects\ExtLibraries\almond\0.3.1\almond.min.js
//    C:\Projects\CLU_Libs\Logger\v1\SL_Log.js
//    C:\Projects\CLU_Libs\Searches\v3\CLU_Searches_v3.js
//    modules\CONFIG\modules\CONFIG_Model.js
//    units\Numbering\modules\IAL_numbering_setup.js
//    units\GeneralLedger\suitelets\IL_ManageAutoSetupCustomSectionals.js
// -------------------------------------------------------------------------------
//     Underscore.js 1.8.3
//     http://underscorejs.org
//     (c) 2009-2015 Jeremy Ashkenas, DocumentCloud and Investigative Reporters & Editors
//     Underscore may be freely distributed under the MIT license.
;(function(){function n(n){function t(t,r,e,u,i,o){for(;i>=0&&o>i;i+=n){var a=u?u[i]:i;e=r(e,t[a],a,t)}return e}return function(r,e,u,i){e=b(e,i,4);var o=!k(r)&&m.keys(r),a=(o||r).length,c=n>0?0:a-1;return arguments.length<3&&(u=r[o?o[c]:c],c+=n),t(r,e,u,o,c,a)}}function t(n){return function(t,r,e){r=x(r,e);for(var u=O(t),i=n>0?0:u-1;i>=0&&u>i;i+=n)if(r(t[i],i,t))return i;return-1}}function r(n,t,r){return function(e,u,i){var o=0,a=O(e);if("number"==typeof i)n>0?o=i>=0?i:Math.max(i+a,o):a=i>=0?Math.min(i+1,a):i+a+1;else if(r&&i&&a)return i=r(e,u),e[i]===u?i:-1;if(u!==u)return i=t(l.call(e,o,a),m.isNaN),i>=0?i+o:-1;for(i=n>0?o:a-1;i>=0&&a>i;i+=n)if(e[i]===u)return i;return-1}}function e(n,t){var r=I.length,e=n.constructor,u=m.isFunction(e)&&e.prototype||a,i="constructor";for(m.has(n,i)&&!m.contains(t,i)&&t.push(i);r--;)i=I[r],i in n&&n[i]!==u[i]&&!m.contains(t,i)&&t.push(i)}var u=this,i=u._,o=Array.prototype,a=Object.prototype,c=Function.prototype,f=o.push,l=o.slice,s=a.toString,p=a.hasOwnProperty,h=Array.isArray,v=Object.keys,g=c.bind,y=Object.create,d=function(){},m=function(n){return n instanceof m?n:this instanceof m?void(this._wrapped=n):new m(n)};"undefined"!=typeof exports?("undefined"!=typeof module&&module.exports&&(exports=module.exports=m),exports._=m):u._=m,m.VERSION="1.8.3";var b=function(n,t,r){if(t===void 0)return n;switch(null==r?3:r){case 1:return function(r){return n.call(t,r)};case 2:return function(r,e){return n.call(t,r,e)};case 3:return function(r,e,u){return n.call(t,r,e,u)};case 4:return function(r,e,u,i){return n.call(t,r,e,u,i)}}return function(){return n.apply(t,arguments)}},x=function(n,t,r){return null==n?m.identity:m.isFunction(n)?b(n,t,r):m.isObject(n)?m.matcher(n):m.property(n)};m.iteratee=function(n,t){return x(n,t,1/0)};var _=function(n,t){return function(r){var e=arguments.length;if(2>e||null==r)return r;for(var u=1;e>u;u++)for(var i=arguments[u],o=n(i),a=o.length,c=0;a>c;c++){var f=o[c];t&&r[f]!==void 0||(r[f]=i[f])}return r}},j=function(n){if(!m.isObject(n))return{};if(y)return y(n);d.prototype=n;var t=new d;return d.prototype=null,t},w=function(n){return function(t){return null==t?void 0:t[n]}},A=Math.pow(2,53)-1,O=w("length"),k=function(n){var t=O(n);return"number"==typeof t&&t>=0&&A>=t};m.each=m.forEach=function(n,t,r){t=b(t,r);var e,u;if(k(n))for(e=0,u=n.length;u>e;e++)t(n[e],e,n);else{var i=m.keys(n);for(e=0,u=i.length;u>e;e++)t(n[i[e]],i[e],n)}return n},m.map=m.collect=function(n,t,r){t=x(t,r);for(var e=!k(n)&&m.keys(n),u=(e||n).length,i=Array(u),o=0;u>o;o++){var a=e?e[o]:o;i[o]=t(n[a],a,n)}return i},m.reduce=m.foldl=m.inject=n(1),m.reduceRight=m.foldr=n(-1),m.find=m.detect=function(n,t,r){var e;return e=k(n)?m.findIndex(n,t,r):m.findKey(n,t,r),e!==void 0&&e!==-1?n[e]:void 0},m.filter=m.select=function(n,t,r){var e=[];return t=x(t,r),m.each(n,function(n,r,u){t(n,r,u)&&e.push(n)}),e},m.reject=function(n,t,r){return m.filter(n,m.negate(x(t)),r)},m.every=m.all=function(n,t,r){t=x(t,r);for(var e=!k(n)&&m.keys(n),u=(e||n).length,i=0;u>i;i++){var o=e?e[i]:i;if(!t(n[o],o,n))return!1}return!0},m.some=m.any=function(n,t,r){t=x(t,r);for(var e=!k(n)&&m.keys(n),u=(e||n).length,i=0;u>i;i++){var o=e?e[i]:i;if(t(n[o],o,n))return!0}return!1},m.contains=m.includes=m.include=function(n,t,r,e){return k(n)||(n=m.values(n)),("number"!=typeof r||e)&&(r=0),m.indexOf(n,t,r)>=0},m.invoke=function(n,t){var r=l.call(arguments,2),e=m.isFunction(t);return m.map(n,function(n){var u=e?t:n[t];return null==u?u:u.apply(n,r)})},m.pluck=function(n,t){return m.map(n,m.property(t))},m.where=function(n,t){return m.filter(n,m.matcher(t))},m.findWhere=function(n,t){return m.find(n,m.matcher(t))},m.max=function(n,t,r){var e,u,i=-1/0,o=-1/0;if(null==t&&null!=n){n=k(n)?n:m.values(n);for(var a=0,c=n.length;c>a;a++)e=n[a],e>i&&(i=e)}else t=x(t,r),m.each(n,function(n,r,e){u=t(n,r,e),(u>o||u===-1/0&&i===-1/0)&&(i=n,o=u)});return i},m.min=function(n,t,r){var e,u,i=1/0,o=1/0;if(null==t&&null!=n){n=k(n)?n:m.values(n);for(var a=0,c=n.length;c>a;a++)e=n[a],i>e&&(i=e)}else t=x(t,r),m.each(n,function(n,r,e){u=t(n,r,e),(o>u||1/0===u&&1/0===i)&&(i=n,o=u)});return i},m.shuffle=function(n){for(var t,r=k(n)?n:m.values(n),e=r.length,u=Array(e),i=0;e>i;i++)t=m.random(0,i),t!==i&&(u[i]=u[t]),u[t]=r[i];return u},m.sample=function(n,t,r){return null==t||r?(k(n)||(n=m.values(n)),n[m.random(n.length-1)]):m.shuffle(n).slice(0,Math.max(0,t))},m.sortBy=function(n,t,r){return t=x(t,r),m.pluck(m.map(n,function(n,r,e){return{value:n,index:r,criteria:t(n,r,e)}}).sort(function(n,t){var r=n.criteria,e=t.criteria;if(r!==e){if(r>e||r===void 0)return 1;if(e>r||e===void 0)return-1}return n.index-t.index}),"value")};var F=function(n){return function(t,r,e){var u={};return r=x(r,e),m.each(t,function(e,i){var o=r(e,i,t);n(u,e,o)}),u}};m.groupBy=F(function(n,t,r){m.has(n,r)?n[r].push(t):n[r]=[t]}),m.indexBy=F(function(n,t,r){n[r]=t}),m.countBy=F(function(n,t,r){m.has(n,r)?n[r]++:n[r]=1}),m.toArray=function(n){return n?m.isArray(n)?l.call(n):k(n)?m.map(n,m.identity):m.values(n):[]},m.size=function(n){return null==n?0:k(n)?n.length:m.keys(n).length},m.partition=function(n,t,r){t=x(t,r);var e=[],u=[];return m.each(n,function(n,r,i){(t(n,r,i)?e:u).push(n)}),[e,u]},m.first=m.head=m.take=function(n,t,r){return null==n?void 0:null==t||r?n[0]:m.initial(n,n.length-t)},m.initial=function(n,t,r){return l.call(n,0,Math.max(0,n.length-(null==t||r?1:t)))},m.last=function(n,t,r){return null==n?void 0:null==t||r?n[n.length-1]:m.rest(n,Math.max(0,n.length-t))},m.rest=m.tail=m.drop=function(n,t,r){return l.call(n,null==t||r?1:t)},m.compact=function(n){return m.filter(n,m.identity)};var S=function(n,t,r,e){for(var u=[],i=0,o=e||0,a=O(n);a>o;o++){var c=n[o];if(k(c)&&(m.isArray(c)||m.isArguments(c))){t||(c=S(c,t,r));var f=0,l=c.length;for(u.length+=l;l>f;)u[i++]=c[f++]}else r||(u[i++]=c)}return u};m.flatten=function(n,t){return S(n,t,!1)},m.without=function(n){return m.difference(n,l.call(arguments,1))},m.uniq=m.unique=function(n,t,r,e){m.isBoolean(t)||(e=r,r=t,t=!1),null!=r&&(r=x(r,e));for(var u=[],i=[],o=0,a=O(n);a>o;o++){var c=n[o],f=r?r(c,o,n):c;t?(o&&i===f||u.push(c),i=f):r?m.contains(i,f)||(i.push(f),u.push(c)):m.contains(u,c)||u.push(c)}return u},m.union=function(){return m.uniq(S(arguments,!0,!0))},m.intersection=function(n){for(var t=[],r=arguments.length,e=0,u=O(n);u>e;e++){var i=n[e];if(!m.contains(t,i)){for(var o=1;r>o&&m.contains(arguments[o],i);o++);o===r&&t.push(i)}}return t},m.difference=function(n){var t=S(arguments,!0,!0,1);return m.filter(n,function(n){return!m.contains(t,n)})},m.zip=function(){return m.unzip(arguments)},m.unzip=function(n){for(var t=n&&m.max(n,O).length||0,r=Array(t),e=0;t>e;e++)r[e]=m.pluck(n,e);return r},m.object=function(n,t){for(var r={},e=0,u=O(n);u>e;e++)t?r[n[e]]=t[e]:r[n[e][0]]=n[e][1];return r},m.findIndex=t(1),m.findLastIndex=t(-1),m.sortedIndex=function(n,t,r,e){r=x(r,e,1);for(var u=r(t),i=0,o=O(n);o>i;){var a=Math.floor((i+o)/2);r(n[a])<u?i=a+1:o=a}return i},m.indexOf=r(1,m.findIndex,m.sortedIndex),m.lastIndexOf=r(-1,m.findLastIndex),m.range=function(n,t,r){null==t&&(t=n||0,n=0),r=r||1;for(var e=Math.max(Math.ceil((t-n)/r),0),u=Array(e),i=0;e>i;i++,n+=r)u[i]=n;return u};var E=function(n,t,r,e,u){if(!(e instanceof t))return n.apply(r,u);var i=j(n.prototype),o=n.apply(i,u);return m.isObject(o)?o:i};m.bind=function(n,t){if(g&&n.bind===g)return g.apply(n,l.call(arguments,1));if(!m.isFunction(n))throw new TypeError("Bind must be called on a function");var r=l.call(arguments,2),e=function(){return E(n,e,t,this,r.concat(l.call(arguments)))};return e},m.partial=function(n){var t=l.call(arguments,1),r=function(){for(var e=0,u=t.length,i=Array(u),o=0;u>o;o++)i[o]=t[o]===m?arguments[e++]:t[o];for(;e<arguments.length;)i.push(arguments[e++]);return E(n,r,this,this,i)};return r},m.bindAll=function(n){var t,r,e=arguments.length;if(1>=e)throw new Error("bindAll must be passed function names");for(t=1;e>t;t++)r=arguments[t],n[r]=m.bind(n[r],n);return n},m.memoize=function(n,t){var r=function(e){var u=r.cache,i=""+(t?t.apply(this,arguments):e);return m.has(u,i)||(u[i]=n.apply(this,arguments)),u[i]};return r.cache={},r},m.delay=function(n,t){var r=l.call(arguments,2);return setTimeout(function(){return n.apply(null,r)},t)},m.defer=m.partial(m.delay,m,1),m.throttle=function(n,t,r){var e,u,i,o=null,a=0;r||(r={});var c=function(){a=r.leading===!1?0:m.now(),o=null,i=n.apply(e,u),o||(e=u=null)};return function(){var f=m.now();a||r.leading!==!1||(a=f);var l=t-(f-a);return e=this,u=arguments,0>=l||l>t?(o&&(clearTimeout(o),o=null),a=f,i=n.apply(e,u),o||(e=u=null)):o||r.trailing===!1||(o=setTimeout(c,l)),i}},m.debounce=function(n,t,r){var e,u,i,o,a,c=function(){var f=m.now()-o;t>f&&f>=0?e=setTimeout(c,t-f):(e=null,r||(a=n.apply(i,u),e||(i=u=null)))};return function(){i=this,u=arguments,o=m.now();var f=r&&!e;return e||(e=setTimeout(c,t)),f&&(a=n.apply(i,u),i=u=null),a}},m.wrap=function(n,t){return m.partial(t,n)},m.negate=function(n){return function(){return!n.apply(this,arguments)}},m.compose=function(){var n=arguments,t=n.length-1;return function(){for(var r=t,e=n[t].apply(this,arguments);r--;)e=n[r].call(this,e);return e}},m.after=function(n,t){return function(){return--n<1?t.apply(this,arguments):void 0}},m.before=function(n,t){var r;return function(){return--n>0&&(r=t.apply(this,arguments)),1>=n&&(t=null),r}},m.once=m.partial(m.before,2);var M=!{toString:null}.propertyIsEnumerable("toString"),I=["valueOf","isPrototypeOf","toString","propertyIsEnumerable","hasOwnProperty","toLocaleString"];m.keys=function(n){if(!m.isObject(n))return[];if(v)return v(n);var t=[];for(var r in n)m.has(n,r)&&t.push(r);return M&&e(n,t),t},m.allKeys=function(n){if(!m.isObject(n))return[];var t=[];for(var r in n)t.push(r);return M&&e(n,t),t},m.values=function(n){for(var t=m.keys(n),r=t.length,e=Array(r),u=0;r>u;u++)e[u]=n[t[u]];return e},m.mapObject=function(n,t,r){t=x(t,r);for(var e,u=m.keys(n),i=u.length,o={},a=0;i>a;a++)e=u[a],o[e]=t(n[e],e,n);return o},m.pairs=function(n){for(var t=m.keys(n),r=t.length,e=Array(r),u=0;r>u;u++)e[u]=[t[u],n[t[u]]];return e},m.invert=function(n){for(var t={},r=m.keys(n),e=0,u=r.length;u>e;e++)t[n[r[e]]]=r[e];return t},m.functions=m.methods=function(n){var t=[];for(var r in n)m.isFunction(n[r])&&t.push(r);return t.sort()},m.extend=_(m.allKeys),m.extendOwn=m.assign=_(m.keys),m.findKey=function(n,t,r){t=x(t,r);for(var e,u=m.keys(n),i=0,o=u.length;o>i;i++)if(e=u[i],t(n[e],e,n))return e},m.pick=function(n,t,r){var e,u,i={},o=n;if(null==o)return i;m.isFunction(t)?(u=m.allKeys(o),e=b(t,r)):(u=S(arguments,!1,!1,1),e=function(n,t,r){return t in r},o=Object(o));for(var a=0,c=u.length;c>a;a++){var f=u[a],l=o[f];e(l,f,o)&&(i[f]=l)}return i},m.omit=function(n,t,r){if(m.isFunction(t))t=m.negate(t);else{var e=m.map(S(arguments,!1,!1,1),String);t=function(n,t){return!m.contains(e,t)}}return m.pick(n,t,r)},m.defaults=_(m.allKeys,!0),m.create=function(n,t){var r=j(n);return t&&m.extendOwn(r,t),r},m.clone=function(n){return m.isObject(n)?m.isArray(n)?n.slice():m.extend({},n):n},m.tap=function(n,t){return t(n),n},m.isMatch=function(n,t){var r=m.keys(t),e=r.length;if(null==n)return!e;for(var u=Object(n),i=0;e>i;i++){var o=r[i];if(t[o]!==u[o]||!(o in u))return!1}return!0};var N=function(n,t,r,e){if(n===t)return 0!==n||1/n===1/t;if(null==n||null==t)return n===t;n instanceof m&&(n=n._wrapped),t instanceof m&&(t=t._wrapped);var u=s.call(n);if(u!==s.call(t))return!1;switch(u){case"[object RegExp]":case"[object String]":return""+n==""+t;case"[object Number]":return+n!==+n?+t!==+t:0===+n?1/+n===1/t:+n===+t;case"[object Date]":case"[object Boolean]":return+n===+t}var i="[object Array]"===u;if(!i){if("object"!=typeof n||"object"!=typeof t)return!1;var o=n.constructor,a=t.constructor;if(o!==a&&!(m.isFunction(o)&&o instanceof o&&m.isFunction(a)&&a instanceof a)&&"constructor"in n&&"constructor"in t)return!1}r=r||[],e=e||[];for(var c=r.length;c--;)if(r[c]===n)return e[c]===t;if(r.push(n),e.push(t),i){if(c=n.length,c!==t.length)return!1;for(;c--;)if(!N(n[c],t[c],r,e))return!1}else{var f,l=m.keys(n);if(c=l.length,m.keys(t).length!==c)return!1;for(;c--;)if(f=l[c],!m.has(t,f)||!N(n[f],t[f],r,e))return!1}return r.pop(),e.pop(),!0};m.isEqual=function(n,t){return N(n,t)},m.isEmpty=function(n){return null==n?!0:k(n)&&(m.isArray(n)||m.isString(n)||m.isArguments(n))?0===n.length:0===m.keys(n).length},m.isElement=function(n){return!(!n||1!==n.nodeType)},m.isArray=h||function(n){return"[object Array]"===s.call(n)},m.isObject=function(n){var t=typeof n;return"function"===t||"object"===t&&!!n},m.each(["Arguments","Function","String","Number","Date","RegExp","Error"],function(n){m["is"+n]=function(t){return s.call(t)==="[object "+n+"]"}}),m.isArguments(arguments)||(m.isArguments=function(n){return m.has(n,"callee")}),"function"!=typeof/./&&"object"!=typeof Int8Array&&(m.isFunction=function(n){return"function"==typeof n||!1}),m.isFinite=function(n){return isFinite(n)&&!isNaN(parseFloat(n))},m.isNaN=function(n){return m.isNumber(n)&&n!==+n},m.isBoolean=function(n){return n===!0||n===!1||"[object Boolean]"===s.call(n)},m.isNull=function(n){return null===n},m.isUndefined=function(n){return n===void 0},m.has=function(n,t){return null!=n&&p.call(n,t)},m.noConflict=function(){return u._=i,this},m.identity=function(n){return n},m.constant=function(n){return function(){return n}},m.noop=function(){},m.property=w,m.propertyOf=function(n){return null==n?function(){}:function(t){return n[t]}},m.matcher=m.matches=function(n){return n=m.extendOwn({},n),function(t){return m.isMatch(t,n)}},m.times=function(n,t,r){var e=Array(Math.max(0,n));t=b(t,r,1);for(var u=0;n>u;u++)e[u]=t(u);return e},m.random=function(n,t){return null==t&&(t=n,n=0),n+Math.floor(Math.random()*(t-n+1))},m.now=Date.now||function(){return(new Date).getTime()};var B={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#x27;","`":"&#x60;"},T=m.invert(B),R=function(n){var t=function(t){return n[t]},r="(?:"+m.keys(n).join("|")+")",e=RegExp(r),u=RegExp(r,"g");return function(n){return n=null==n?"":""+n,e.test(n)?n.replace(u,t):n}};m.escape=R(B),m.unescape=R(T),m.result=function(n,t,r){var e=null==n?void 0:n[t];return e===void 0&&(e=r),m.isFunction(e)?e.call(n):e};var q=0;m.uniqueId=function(n){var t=++q+"";return n?n+t:t},m.templateSettings={evaluate:/<%([\s\S]+?)%>/g,interpolate:/<%=([\s\S]+?)%>/g,escape:/<%-([\s\S]+?)%>/g};var K=/(.)^/,z={"'":"'","\\":"\\","\r":"r","\n":"n","\u2028":"u2028","\u2029":"u2029"},D=/\\|'|\r|\n|\u2028|\u2029/g,L=function(n){return"\\"+z[n]};m.template=function(n,t,r){!t&&r&&(t=r),t=m.defaults({},t,m.templateSettings);var e=RegExp([(t.escape||K).source,(t.interpolate||K).source,(t.evaluate||K).source].join("|")+"|$","g"),u=0,i="__p+='";n.replace(e,function(t,r,e,o,a){return i+=n.slice(u,a).replace(D,L),u=a+t.length,r?i+="'+\n((__t=("+r+"))==null?'':_.escape(__t))+\n'":e?i+="'+\n((__t=("+e+"))==null?'':__t)+\n'":o&&(i+="';\n"+o+"\n__p+='"),t}),i+="';\n",t.variable||(i="with(obj||{}){\n"+i+"}\n"),i="var __t,__p='',__j=Array.prototype.join,"+"print=function(){__p+=__j.call(arguments,'');};\n"+i+"return __p;\n";try{var o=new Function(t.variable||"obj","_",i)}catch(a){throw a.source=i,a}var c=function(n){return o.call(this,n,m)},f=t.variable||"obj";return c.source="function("+f+"){\n"+i+"}",c},m.chain=function(n){var t=m(n);return t._chain=!0,t};var P=function(n,t){return n._chain?m(t).chain():t};m.mixin=function(n){m.each(m.functions(n),function(t){var r=m[t]=n[t];m.prototype[t]=function(){var n=[this._wrapped];return f.apply(n,arguments),P(this,r.apply(m,n))}})},m.mixin(m),m.each(["pop","push","reverse","shift","sort","splice","unshift"],function(n){var t=o[n];m.prototype[n]=function(){var r=this._wrapped;return t.apply(r,arguments),"shift"!==n&&"splice"!==n||0!==r.length||delete r[0],P(this,r)}}),m.each(["concat","join","slice"],function(n){var t=o[n];m.prototype[n]=function(){return P(this,t.apply(this._wrapped,arguments))}}),m.prototype.value=function(){return this._wrapped},m.prototype.valueOf=m.prototype.toJSON=m.prototype.value,m.prototype.toString=function(){return""+this._wrapped},"function"==typeof define&&define.amd&&define("underscore",[],function(){return m})}).call(this);
if (typeof require == 'undefined'){
    var requirejs,require,define;!function(e){function n(e,n){return y.call(e,n)}function r(e,n){var r,i,t,o,u,f,l,c,s,p,a,d=n&&n.split("/"),g=h.map,m=g&&g["*"]||{};if(e&&"."===e.charAt(0))if(n){for(e=e.split("/"),u=e.length-1,h.nodeIdCompat&&v.test(e[u])&&(e[u]=e[u].replace(v,"")),e=d.slice(0,d.length-1).concat(e),s=0;s<e.length;s+=1)if(a=e[s],"."===a)e.splice(s,1),s-=1;else if(".."===a){if(1===s&&(".."===e[2]||".."===e[0]))break;s>0&&(e.splice(s-1,2),s-=2)}e=e.join("/")}else 0===e.indexOf("./")&&(e=e.substring(2));if((d||m)&&g){for(r=e.split("/"),s=r.length;s>0;s-=1){if(i=r.slice(0,s).join("/"),d)for(p=d.length;p>0;p-=1)if(t=g[d.slice(0,p).join("/")],t&&(t=t[i])){o=t,f=s;break}if(o)break;!l&&m&&m[i]&&(l=m[i],c=s)}!o&&l&&(o=l,f=c),o&&(r.splice(0,f,o),e=r.join("/"))}return e}function i(n,r){return function(){var i=j.call(arguments,0);return"string"!=typeof i[0]&&1===i.length&&i.push(null),s.apply(e,i.concat([n,r]))}}function t(e){return function(n){return r(n,e)}}function o(e){return function(n){d[e]=n}}function u(r){if(n(g,r)){var i=g[r];delete g[r],m[r]=!0,c.apply(e,i)}if(!n(d,r)&&!n(m,r))throw new Error("No "+r);return d[r]}function f(e){var n,r=e?e.indexOf("!"):-1;return r>-1&&(n=e.substring(0,r),e=e.substring(r+1,e.length)),[n,e]}function l(e){return function(){return h&&h.config&&h.config[e]||{}}}var c,s,p,a,d={},g={},h={},m={},y=Object.prototype.hasOwnProperty,j=[].slice,v=/\.js$/;p=function(e,n){var i,o=f(e),l=o[0];return e=o[1],l&&(l=r(l,n),i=u(l)),l?e=i&&i.normalize?i.normalize(e,t(n)):r(e,n):(e=r(e,n),o=f(e),l=o[0],e=o[1],l&&(i=u(l))),{f:l?l+"!"+e:e,n:e,pr:l,p:i}},a={require:function(e){return i(e)},exports:function(e){var n=d[e];return"undefined"!=typeof n?n:d[e]={}},module:function(e){return{id:e,uri:"",exports:d[e],config:l(e)}}},c=function(r,t,f,l){var c,s,h,y,j,v,x=[],b=typeof f;if(l=l||r,"undefined"===b||"function"===b){for(t=!t.length&&f.length?["require","exports","module"]:t,j=0;j<t.length;j+=1)if(y=p(t[j],l),s=y.f,"require"===s)x[j]=a.require(r);else if("exports"===s)x[j]=a.exports(r),v=!0;else if("module"===s)c=x[j]=a.module(r);else if(n(d,s)||n(g,s)||n(m,s))x[j]=u(s);else{if(!y.p)throw new Error(r+" missing "+s);y.p.load(y.n,i(l,!0),o(s),{}),x[j]=d[s]}h=f?f.apply(d[r],x):void 0,r&&(c&&c.exports!==e&&c.exports!==d[r]?d[r]=c.exports:h===e&&v||(d[r]=h))}else r&&(d[r]=f)},requirejs=require=s=function(n,r,i,t,o){if("string"==typeof n)return a[n]?a[n](r):u(p(n,r).f);if(!n.splice){if(h=n,h.deps&&s(h.deps,h.callback),!r)return;r.splice?(n=r,r=i,i=null):n=e}return r=r||function(){},"function"==typeof i&&(i=t,t=o),t?c(e,n,r,i):setTimeout(function(){c(e,n,r,i)},4),s},s.config=function(e){return s(e)},requirejs._defined=d,define=function(e,r,i){if("string"!=typeof e)throw new Error("See almond README: incorrect module build, no module name");r.splice||(i=r,r=[]),n(d,e)||n(g,e)||(g[e]=[e,r,i])},define.amd={jQuery:!0}}();
}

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

define('IL_Config', ['CLU_Searches_v3'],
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



define('IL_Numbering_Setup', ['module', 'CLU_Searches_v3', 'IL_Config'],
    function (module, Search, IL_Config) {

        var currentLanguage = nlapiGetContext().getPreference('LANGUAGE');

        var LocalDictionary = {};
        LocalDictionary['other_Lang'] = {};
        LocalDictionary['other_Lang'].NoRegister = 'ERRVATSYNC1: Default register not exist';
        LocalDictionary['other_Lang'].NoSubsectional = 'ERRVATSYNC2: Default sub sectional not exist';
        LocalDictionary['other_Lang'].MultipleRegister = 'ERRVATSYNC3: Found multiple Default registers';
        LocalDictionary['other_Lang'].MultipleSubSectional = 'ERRVATSYNC4: Found multiple Default sub sectional';
        LocalDictionary['other_Lang'].NoSectionalType = 'ERRVATSYNC5: Sectional types not existent';
        LocalDictionary['other_Lang'].NoSectional = 'ERRVATSYNC6: Missing sectional for sectional type';

        LocalDictionary['it_IT'] = JSON.parse(JSON.stringify(LocalDictionary['other_Lang']));
        LocalDictionary['it_IT'].NoRegister = 'ERRVATSYNC1: Registro di default non esistente';
        LocalDictionary['it_IT'].NoSubsectional = 'ERRVATSYNC2: Sotto sezionale di default non esistente';
        LocalDictionary['it_IT'].MultipleRegister = 'ERRVATSYNC3: Trovati registri default multipli';
        LocalDictionary['it_IT'].MultipleSubSectional = 'ERRVATSYNC4: Trovati sotto sezionali default multipli';
        LocalDictionary['it_IT'].NoSectionalType = 'ERRVATSYNC5: Tipi sezionali non esistenti';
        LocalDictionary['it_IT'].NoSectional = 'ERRVATSYNC6: sezionale mancante per il sectional type';

        var Dictionary = {};

        if(currentLanguage == "it_IT") {
            Dictionary = LocalDictionary['it_IT']
        } else {
            Dictionary = LocalDictionary['other_Lang']
        }

        var _getIALSubsidiaries = function () {
            //$SSHCHECK$
            return Search.getResults({
                rectype: 'subsidiary',
                filters: [new nlobjSearchFilter('custrecord_clu_il_subsidiary', null, 'is', 'T')],
                cols: [{name: 'internalid'}, {name: 'name'}]
            });
        };

        var _CheckAllSubsidiariesShouldBeSynced = function () {

            var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');

            var SyncResults = {};


            // temporary fixing QC Terme issue hardcoding 2019 year waiting for a smarter solution

            var currentYear = (new Date()).getFullYear();
            var previousYear = currentYear-1;
            var nextYear = currentYear+1;


                var SolarYearsFilters = [];
                SolarYearsFilters.push(new nlobjSearchFilter('custrecord_clu_il_vat_solaryear', null, 'within', [currentYear, nextYear]));

                var SolarYears = Search.getResults({
                    ssid:'customsearch_clu_il_vat_subs_solaryear',
                    filters: SolarYearsFilters,
                    cols: [{name: 'custrecord_clu_il_vat_subsidiary'}]
                });

                var solarYearsGrpBySubsidiary = _.groupBy(SolarYears, 'custrecord_clu_il_vat_subsidiary');


                var idSectionalTypesFilters = [];
                idSectionalTypesFilters.push(new nlobjSearchFilter('internalid', null, 'noneof', [8,16,17]));
                var sectionalTypesSrch = Search.getResults({
                    ssid:'customsearch_clu_il_sequence_number_sect',
                    filters: idSectionalTypesFilters
                });


                var Regfilters = [];
                Regfilters.push(new nlobjSearchFilter('name', null, 'is', 'Default'));
                // DONE MultiselectVSSubsidiary register  SUB FILTER
                var registersSrch = Search.getResults({
                    ssid:'customsearch_clu_il_vat_registers',
                    filters: Regfilters,
                    cols: [{name: 'custrecord_clu_il_vatregisters_subs'}]
                });

                var registersGrpBySubsidiary = _.groupBy(registersSrch, 'custrecord_clu_il_vatregisters_subs');


                var SubFilters = [];
                SubFilters.push(new nlobjSearchFilter('name', null, 'is', 'Default'));
                //SubFilters.push(new nlobjSearchFilter('custrecord_clu_il_subsec_dim_avail_regis', null, 'is', idDefaultRegister));
                // DONE Multiselect VSSubsidiary register SUB FILTER
                if(isOW){
                    //SubFilters.push( new nlobjSearchFilter('custrecord_clu_il_subsec_dim_avail_subs', null, 'is', SubsidiaryId));
                }

                var sectionalSubDimSrch = Search.getResults({
                    ssid:'customsearch_clu_il_sectional_subdims',
                    filters: SubFilters
                });

          	//var subSectionalsGrpBySubsReg = _.each(sectionalSubDimSrch, function)
			//var sectionalSubDimGrpBySubsidiaryRegister = _.groupBy(sectionalSubDimSrch, function(subSect){
			//	return subSect.custrecord_clu_il_subsec_dim_avail_subs + '_' + subSect.custrecord_clu_il_subsec_dim_avail_regis;
			//});
			var sectionalSubDimGrpBySubsidiaryRegister = {};
            _.each(sectionalSubDimSrch, function(subSect){
                subSect.custrecord_clu_il_subsec_dim_avail_regis = _getValuesArrayFromMultiselectString(subSect.custrecord_clu_il_subsec_dim_avail_regis);
                _.each(subSect.custrecord_clu_il_subsec_dim_avail_regis, function(register){
                    sectionalSubDimGrpBySubsidiaryRegister[subSect.custrecord_clu_il_subsec_dim_avail_subs+'_'+register] = [subSect];
                });
            });
            if (isOW){
                nlapiLogExecution('DEBUG', 'remaining units' , 'start : ' + nlapiGetContext().getRemainingUsage() );

                var IALSubsidiaries = _getIALSubsidiaries();

                nlapiLogExecution('DEBUG', 'remaining units' , 'got IAL subsidiaries : ' + nlapiGetContext().getRemainingUsage() );

                var SubsidiaryCounter = 0;

                _.each(IALSubsidiaries ,function(IALSubsidiary){


                    if (nlapiGetContext().getRemainingUsage() > 100){

                        SubsidiaryCounter++;
                        var SubsidiaryId =  IALSubsidiary.internalid;
                        var SubsidiaryName =  IALSubsidiary.name;

                        // var SolarYearsFilters = [];
                        // SolarYearsFilters.push(new nlobjSearchFilter('custrecord_clu_il_vat_solaryear', null, 'within', [currentYear, nextYear]));
                        // SolarYearsFilters.push(new nlobjSearchFilter('custrecord_clu_il_vat_subsidiary', null, 'is', SubsidiaryId));
                        //
                        // var SolarYears = Search.getResults({
                        //     ssid:'customsearch_clu_il_vat_subs_solaryear',
                        //     filters: SolarYearsFilters
                        // });

                        nlapiLogExecution('DEBUG', 'remaining units' , 'got SolarYears : ' + nlapiGetContext().getRemainingUsage() );
                        // var SolarYearCounter = 0;
                        // _.each(SolarYears ,function(currentSolarYear) {
                        //     SolarYearCounter++;
                        //     var SolarYearId = currentSolarYear.id;
                        //     nlapiLogExecution('DEBUG', 'remaining units' , 'sectionalSrch length processing sub ('+SubsidiaryCounter+') processing year ('+SolarYearCounter+')  : ' + nlapiGetContext().getRemainingUsage() );
                        //     SyncResults[SubsidiaryId + '_' + SolarYearId] = _VATSetupShouldBeSynced(SolarYearId, SubsidiaryId, false);
                        //     nlapiLogExecution('DEBUG', 'remaining units' , 'sectionalSrch length processed sub ('+SubsidiaryCounter+') processed year ('+SolarYearCounter+')  : ' + nlapiGetContext().getRemainingUsage() );
                        //
                        // });

                        var SolarYearCounter = 0;
                        _.each(solarYearsGrpBySubsidiary[SubsidiaryId], function(solarYear){
                            SolarYearCounter++;
                            var SolarYearId = solarYear.id;
                            nlapiLogExecution('DEBUG', 'remaining units' , 'sectionalSrch length processing sub ('+SubsidiaryCounter+') processing year ('+SolarYearCounter+')  : ' + nlapiGetContext().getRemainingUsage() );
                            SyncResults[SubsidiaryId + '_' + SolarYearId] = _VATSetupShouldBeSynced(SolarYearId, SubsidiaryId, false, sectionalTypesSrch, registersGrpBySubsidiary, sectionalSubDimGrpBySubsidiaryRegister);
                            nlapiLogExecution('DEBUG', 'remaining units' , 'sectionalSrch length processed sub ('+SubsidiaryCounter+') processed year ('+SolarYearCounter+')  : ' + nlapiGetContext().getRemainingUsage() );

                        });
                    } else {
                        nlapiLogExecution('ERROR', 'remaining units' , 'Skipping because dont have enougth units');

                    }


                });
            } else {

                var SolarYearsFilters = [];
                SolarYearsFilters.push(new nlobjSearchFilter('custrecord_clu_il_vat_solaryear', null, 'within', [currentYear, nextYear]));

                var SolarYears = Search.getResults({
                    ssid:'customsearch_clu_il_vat_subs_solaryear',
                    filters: SolarYearsFilters
                });

                _.each(SolarYears ,function(currentSolarYear) {

                    var SolarYearId = currentSolarYear.id;
                    SyncResults[1 + '_' + SolarYearId] = _VATSetupShouldBeSynced(SolarYearId, 1, false, sectionalTypesSrch, registersGrpBySubsidiary, sectionalSubDimGrpBySubsidiaryRegister);

                });

            }

            return SyncResults
        };

        var _VATSetupShouldBeSynced = function(solarYearId, SubsidiaryId, useSmallUnityUsageMethod, sectionalTypesSrch, registersGrpBySubsidiary, sectionalSubDimGrpBySubsidiaryRegister){

            var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');

            if (!solarYearId){
                throw 'solarYearId is mandatory'
            }

            if (isOW && (!SubsidiaryId)){
                throw 'SubsidiaryId is mandatory'
            }

            var isToSyncBecauseReasons = [];
            var isSynced = true;
            var isBlockingAutoSync = false;

            if (!useSmallUnityUsageMethod){

                if (!isBlockingAutoSync && isSynced){
                    var idSectionalTypes = [];


                    if(sectionalTypesSrch.length > 0){
                        var idSectionalTypes = _.pluck(sectionalTypesSrch, 'id');
                        var sectionalTypesGrpById = _.groupBy(sectionalTypesSrch, 'id');
                    }else {
                        isToSyncBecauseReasons.push(Dictionary.NoSectionalType);
                        isSynced = false;
                        isBlockingAutoSync = true;
                    }
                }

                var registersSrch = registersGrpBySubsidiary[SubsidiaryId];

              	if(registersSrch){
	                if(registersSrch.length == 0){
	                    isToSyncBecauseReasons.push(Dictionary.NoRegister);
	                    isSynced = false;
	                } else {
	                    if(registersSrch.length > 1){
	                        isToSyncBecauseReasons.push(Dictionary.MultipleRegister);
	                        isSynced = false;
	                        isBlockingAutoSync = true;
	                    }
	                }
                }else{
                  isToSyncBecauseReasons.push(Dictionary.NoRegister);
                  isSynced = false;
                }

                if (!isBlockingAutoSync && isSynced){

                    var idDefaultRegister = registersSrch[0].id;

                    var sectionalSubDimSrch = sectionalSubDimGrpBySubsidiaryRegister[SubsidiaryId+'_'+idDefaultRegister];

                  	if(sectionalSubDimSrch){
                    if(sectionalSubDimSrch.length == 0){
                        isToSyncBecauseReasons.push(Dictionary.NoSubsectional);
                        isSynced = false;
                    } else {
                        if(sectionalSubDimSrch.length > 1){
                            isToSyncBecauseReasons.push(Dictionary.MultipleSubSectional);
                            isSynced = false;
                            isBlockingAutoSync = true;
                        }
                    }
                    }else{
                      isToSyncBecauseReasons.push(Dictionary.NoSubsectional);
                      isSynced = false;
                    }
                }

                // check there are all sectionals only if no blocking issues are found
                // else we return which there are blocking issues
                if (!isBlockingAutoSync && isSynced){

                    var idDefaultSubsectional = sectionalSubDimSrch[0].id;

                    var sectionalSrchFilters = [];
                    if (isOW){
                        sectionalSrchFilters.push(new nlobjSearchFilter('custrecord_clu_il_sectionals_sub', null, 'anyof', [SubsidiaryId]));
                    }
                    sectionalSrchFilters.push(new nlobjSearchFilter('custrecord_clu_il_sectionals_solaryear', null, 'anyof', [solarYearId]));
                    sectionalSrchFilters.push(new nlobjSearchFilter('custrecord_clu_il_sectionals_subsect', null, 'anyof', [idDefaultSubsectional]));
                    sectionalSrchFilters.push(new nlobjSearchFilter('custrecord_clu_il_sectional_registers', null, 'anyof', [idDefaultRegister]));

                    var sectionalSrch = Search.getResults({
                        ssid:'customsearch_clu_il_vat_sectionals',
                        filters: sectionalSrchFilters
                    });

                    nlapiLogExecution('DEBUG', '[Numbering][setup][sectionalsToCreate]', 'sectionalSrch length: ' + sectionalSrch.length);

                    var sectionalGrpBySectionalType = _.groupBy(sectionalSrch, 'custrecord_clu_il_sectionals_type');

                    _.each(idSectionalTypes, function(sectionalType){

                        if (typeof sectionalGrpBySectionalType[sectionalType] == 'undefined'){
                            isToSyncBecauseReasons.push(Dictionary.NoSectional + ' id: ' + sectionalType);
                            isSynced = false;
                        }
                    });

                }
            } else {
                var Regfilters = [];
                Regfilters.push(new nlobjSearchFilter('name', null, 'is', 'Default'));
                // DONE MultiselectVSSubsidiary register  SUB FILTER
                if(isOW){
                    Regfilters.push( new nlobjSearchFilter('custrecord_clu_il_vatregisters_subs', null, 'is', SubsidiaryId));
                }
                var registersSrch = Search.getResults({
                    ssid:'customsearch_clu_il_vat_registers',
                    filters: Regfilters
                });

                if(registersSrch.length == 0){
                    isToSyncBecauseReasons.push(Dictionary.NoRegister);
                    isSynced = false;
                } else {
                    if(registersSrch.length > 1){
                        isToSyncBecauseReasons.push(Dictionary.MultipleRegister);
                        isSynced = false;
                        isBlockingAutoSync = true;
                    }
                }
            }

            var retObj = {
                solarYearId: solarYearId,
                SubsidiaryId: SubsidiaryId,
                isSynced: isSynced,
                isBlockingAutoSync: isBlockingAutoSync,
                isToSyncBecauseReasons: isToSyncBecauseReasons
            };

            nlapiLogExecution('AUDIT', 'autosetup', 'retObj: ' + JSON.stringify(retObj));

            return retObj;
        };

        var _setup = function(solarYearId, SubsidiaryId){
            var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');

            // BEGIN GET IAL CONFIGURATION
            var AllConfig = IL_Config.GetILSubsidiariesConfig();
            var ILConfig = {};
            if (!isOW) {
                nlapiLogExecution('AUDIT', 'IL_config_numbering', 'Env is not OW, going to GetILSubsidiariesConfig');
                ILConfig = AllConfig[1]; // 1 = riferimento al record base
            } else {
                nlapiLogExecution('AUDIT', 'IL_config_numbering', 'Env is OW, going to GetILSubsidiariesConfig, currentSubsidiary: ' + SubsidiaryId);

                if (typeof AllConfig[SubsidiaryId] != 'undefined') {
                    ILConfig = AllConfig[SubsidiaryId];
                } else {
                    nlapiLogExecution('ERROR', 'SetupCustomSectionals', 'Unable to find the configuration of the following subsidiary, id: ' + SubsidiaryId);
                    throw 'Unable to find the configuration of the following subsidiary, id: ' + SubsidiaryId;
                }
            }

            var idFWConfig = ILConfig.IdRecord;
            nlapiLogExecution('DEBUG', '_setupCustomSectionals', 'FWConfig rec Id: ' + idFWConfig);

            var FWConfigJSON = JSON.parse(nlapiLookupField('customrecord_clu_fw6',idFWConfig,'custrecord_clu_fw9'));
            var numeringFWConfigJSON = FWConfigJSON.numberingConf;
            nlapiLogExecution('DEBUG', '[Numbering][setup][sectionalsToCreate]', 'numeringFWConfigJSON: ' + JSON.stringify(numeringFWConfigJSON));

            var idSectionalTypes = [];
            var idSectionalTypesFilters = [];
            idSectionalTypesFilters.push(new nlobjSearchFilter('internalid', null, 'noneof', [8,16,17]));

            var sectionalTypesSrch = Search.getResults({
                ssid:'customsearch_clu_il_sequence_number_sect',
                filters: idSectionalTypesFilters
            });

            var sectionalTypesGrpById = _.groupBy(sectionalTypesSrch, 'id');

            if(sectionalTypesSrch.length > 0){
                idSectionalTypes = _.pluck(sectionalTypesSrch, 'id')
            }else {
                nlapiLogExecution('ERROR', '[Numbering][setup][sectionalTypes]', 'There is no SectionalTypes in the system, contact Administrator');
                throw 'There is no SectionalTypes in the system, contact Administrator'
            }

            var Regfilters = [];
            Regfilters.push(new nlobjSearchFilter('name', null, 'is', 'Default'));

            // DONE Multiselect VSSubsidiary register SUB FILTER
            if(isOW){
                Regfilters.push(new nlobjSearchFilter('custrecord_clu_il_vatregisters_subs', null, 'is', SubsidiaryId));
            }

            var registersSrch = Search.getResults({
                ssid:'customsearch_clu_il_vat_registers',
                filters: Regfilters
            });


            var idDefaultRegister;
            if(registersSrch.length>0){
                idDefaultRegister = registersSrch[0].id;
            } else {

                // TODO_MultiselectVSSubsidiary register

                var defaultRegisterRec = nlapiCreateRecord('customrecord_clu_il_vatregisters');
                defaultRegisterRec.setFieldValue('name', 'Default');

                // DONE Multiselect VSSubsidiary register SET SUB
                defaultRegisterRec.setFieldValue('custrecord_clu_il_vatregisters_subs', SubsidiaryId);

                idDefaultRegister = nlapiSubmitRecord(defaultRegisterRec);
                nlapiLogExecution('AUDIT', '[Numbering][setup][subsidiaries]', 'Created Default Register - id: ' + idDefaultRegister);
            }

            var SubFilters = [];
            SubFilters.push(new nlobjSearchFilter('name', null, 'is', 'Default'));
            SubFilters.push(new nlobjSearchFilter('custrecord_clu_il_subsec_dim_avail_regis', null, 'is', idDefaultRegister));
            // DONE Multiselect VSSubsidiary subsectional SUB FILTER
            if(isOW){
                SubFilters.push( new nlobjSearchFilter('custrecord_clu_il_subsec_dim_avail_subs', null, 'is', SubsidiaryId));
            }

            var sectionalSubDimSrch = Search.getResults({
                ssid:'customsearch_clu_il_sectional_subdims',
                filters: SubFilters
            });

            var idDefaultSubsectional;
            var registersOnDefaultSubSectional = [];
            if(sectionalSubDimSrch.length>0){
                idDefaultSubsectional = sectionalSubDimSrch[0].id;
                registersOnDefaultSubSectional = _getValuesArrayFromMultiselectString(sectionalSubDimSrch[0].custrecord_clu_il_subsec_dim_avail_regis);
            } else {
                // DONE MultiselectVSSubsidiary register
                var defaultSubsectionalRec = nlapiCreateRecord('customrecord_clu_il_subsectional_dim');
                defaultSubsectionalRec.setFieldValue('name', 'Default');

                // DONE Multiselect VSSubsidiary register SET SUB
                defaultSubsectionalRec.setFieldValue('custrecord_clu_il_subsec_dim_avail_subs', SubsidiaryId);
                if(idDefaultRegister) {
                    registersOnDefaultSubSectional.push(idDefaultRegister);
                    idDefaultRegister = parseInt(idDefaultRegister);
                }
                defaultSubsectionalRec.setFieldValue('custrecord_clu_il_subsec_dim_avail_regis', idDefaultRegister);
                defaultSubsectionalRec.setFieldValues('custrecord_clu_il_subsec_dim_applytype', idSectionalTypes);

                idDefaultSubsectional = nlapiSubmitRecord(defaultSubsectionalRec);
                nlapiLogExecution('AUDIT', '[Numbering][setup][subsidiaries]', 'Created Default Register - id: ' + idDefaultSubsectional);
            }

            var sectionalSrchFilters = [];
            if (isOW){
                sectionalSrchFilters.push(new nlobjSearchFilter('custrecord_clu_il_sectionals_sub', null, 'anyof', [SubsidiaryId]));
            }
            sectionalSrchFilters.push(new nlobjSearchFilter('custrecord_clu_il_sectionals_solaryear', null, 'anyof', [solarYearId]));
            sectionalSrchFilters.push(new nlobjSearchFilter('custrecord_clu_il_sectionals_subsect', null, 'anyof', [idDefaultSubsectional]));
            //sectionalSrchFilters.push(new nlobjSearchFilter('custrecord_clu_il_sectional_registers', null, 'anyof', [idDefaultRegister]));

            var sectionalSrch = Search.getResults({
                ssid:'customsearch_clu_il_vat_sectionals',
                filters: sectionalSrchFilters
            });

            nlapiLogExecution('DEBUG', '[Numbering][setup][sectionalsToCreate]', 'sectionalSrch length: ' + sectionalSrch.length);

            var sectionalGrpBySectionalType = _.groupBy(sectionalSrch, 'custrecord_clu_il_sectionals_type');

            var currentYear = parseInt(nlapiLookupField('customrecord_clu_il_subsid_solaryear', solarYearId, 'custrecord_clu_il_vat_solaryear'), 10);
            var previousYear = currentYear-1;

            var sectionalsPreviousYear = Search.getResults({
                rectype: 'customrecord_il_seqnum_sectionals',
                cols: [
                    {name: 'name'},
                    {name: 'internalid'},
                    {name: 'custrecord_clu_il_sectionals_yearn'},
                    {name: 'custrecord_clu_il_sectionals_sub'},
                    {name: 'custrecord_clu_il_sectionals_subsect'},
                    {name: 'custrecord_clu_il_sectionals_type'},
                    {name: 'custrecord_clu_il_sectional_registers'}
                ],
                filters: [
                    new nlobjSearchFilter('custrecord_clu_il_sectionals_yearn', null, 'equalto', previousYear),
                    new nlobjSearchFilter('custrecord_clu_il_sectionals_sub', null, 'is', SubsidiaryId)
                ]
            });
            nlapiLogExecution('DEBUG', '[Numbering][setup][sectionalsToCreate]', 'sectionalsPreviousYear.length: ' + sectionalsPreviousYear.length);
            var groupedSectionalsPreviousYear = {};
            if(sectionalsPreviousYear.length>0) {
                groupedSectionalsPreviousYear = _.groupBy(sectionalsPreviousYear, function (sectionalPreviousYear) {
                    var sectionalName = sectionalPreviousYear.name;
                    var sectSubsidiary = sectionalPreviousYear.custrecord_clu_il_sectionals_sub;
                    var sectRegister = sectionalPreviousYear.custrecord_clu_il_sectional_registers;
                    var sectYear = sectionalPreviousYear.custrecord_clu_il_sectionals_yearn;
                    return sectionalName + '_' + sectSubsidiary + '_' + sectRegister + '_' + sectYear;
                });
            }
            var fwConfigModified = false;
            // DONE MultiselectVSSubsidiary subsectional (NOTHING TO DO, setup is for single subsidiary)
            _.each(registersOnDefaultSubSectional, function(idRegister) {
                _.each(idSectionalTypes, function (sectionalType) {

                    if (typeof sectionalGrpBySectionalType[sectionalType] == 'undefined') {
                        var sectionalName = sectionalTypesGrpById[sectionalType][0].name + ' Default';
                        var newSectionalRec = nlapiCreateRecord('customrecord_il_seqnum_sectionals');
                        newSectionalRec.setFieldValue('name', sectionalName);
                        newSectionalRec.setFieldValue('custrecord_clu_il_sectionals_sub', SubsidiaryId);
                        newSectionalRec.setFieldValue('custrecord_clu_il_sectionals_type', sectionalType);
                        newSectionalRec.setFieldValue('custrecord_clu_il_sectionals_subsect', idDefaultSubsectional);
                        newSectionalRec.setFieldValue('custrecord_clu_il_sectionals_solaryear', solarYearId);
                        newSectionalRec.setFieldValue('custrecord_clu_il_startfrom', 0);
                        newSectionalRec.setFieldValue('custrecord_clu_il_sectional_registers', idRegister);

                        var idSectional = nlapiSubmitRecord(newSectionalRec);
                        var prevYearSectKey = sectionalName + '_' + SubsidiaryId + '_' + idRegister + '_' + previousYear;
                        nlapiLogExecution('DEBUG', '[Numbering][setup][sectionalsToCreate]', 'prevYearSectKey: ' + prevYearSectKey);

                        if(typeof groupedSectionalsPreviousYear[prevYearSectKey] != 'undefined'){
                            var prevYearSectional = groupedSectionalsPreviousYear[prevYearSectKey][0].id;
                            nlapiLogExecution('DEBUG', '[Numbering][setup][sectionalsToCreate]', 'prevYearSectional: ' + prevYearSectional);
							var previousYearSectionalNumberingConfig = null;
							if(numeringFWConfigJSON){
								previousYearSectionalNumberingConfig = numeringFWConfigJSON[prevYearSectional];
							}else{
								numeringFWConfigJSON = {};
							}
							if(previousYearSectionalNumberingConfig){
								previousYearSectionalNumberingConfig.sectionalId = idSectional;
							}else{
								previousYearSectionalNumberingConfig = {};
                                previousYearSectionalNumberingConfig.sectionalId = idSectional;
							}

                            nlapiLogExecution('DEBUG', '[Numbering][setup][sectionalsToCreate]', 'previousYearSectionalNumberingConfig: ' + JSON.stringify(previousYearSectionalNumberingConfig));
                            numeringFWConfigJSON[idSectional] = previousYearSectionalNumberingConfig;
                            fwConfigModified = true;
                        }

                        //nlapiLogExecution('DEBUG', '[Numbering][setup][sectionalsToCreate]', 'Created Sectional for sectional Type: ' + sectionalType);
                    }
                });
            });

            FWConfigJSON.numberingConf = numeringFWConfigJSON;
            if(fwConfigModified) {
                nlapiLogExecution('DEBUG', '[Numbering][setup][sectionalsToCreate]', 'Going to submit to fwconfig');
                nlapiSubmitField('customrecord_clu_fw6', idFWConfig, ['custrecord_clu_fw9'], [JSON.stringify(FWConfigJSON)]);
            }

        };

        var _setupCustomSectionals = function(solarYearId, SubsidiaryId, subSectionals){
            var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');

            if(subSectionals.length > 0) {
                // BEGIN GET IAL CONFIGURATION
                var AllConfig = IL_Config.GetILSubsidiariesConfig();
                var ILConfig = {};
                if (!isOW) {
                    nlapiLogExecution('AUDIT', 'IL_config_numbering', 'Env is not OW, going to GetILSubsidiariesConfig');
                    ILConfig = AllConfig[1]; // 1 = riferimento al record base
                } else {
                    nlapiLogExecution('AUDIT', 'IL_config_numbering', 'Env is OW, going to GetILSubsidiariesConfig, currentSubsidiary: ' + SubsidiaryId);

                    if (typeof AllConfig[SubsidiaryId] != 'undefined') {
                        ILConfig = AllConfig[SubsidiaryId];
                    } else {
                        nlapiLogExecution('ERROR', 'SetupCustomSectionals', 'Unable to find the configuration of the following subsidiary, id: ' + SubsidiaryId);
                        throw 'Unable to find the configuration of the following subsidiary, id: ' + SubsidiaryId;
                    }
                }

                var idSectionalTypes = [];
                var idSectionalTypesFilters = [];
                idSectionalTypesFilters.push(new nlobjSearchFilter('internalid', null, 'noneof', [8, 16, 17]));

                var sectionalTypesSrch = Search.getResults({
                    ssid: 'customsearch_clu_il_sequence_number_sect',
                    filters: idSectionalTypesFilters
                });

                var sectionalTypesGrpById = _.groupBy(sectionalTypesSrch, 'id');

                if (sectionalTypesSrch.length > 0) {
                    idSectionalTypes = _.pluck(sectionalTypesSrch, 'id')
                } else {
                    nlapiLogExecution('ERROR', '[Numbering][setup][sectionalTypes]', 'There is no SectionalTypes in the system, contact Administrator');
                    throw 'There is no SectionalTypes in the system, contact Administrator'
                }


                var Regfilters = [];

                // DONE Multiselect VSSubsidiary register SUB FILTER
                if (isOW) {
                    Regfilters.push(new nlobjSearchFilter('custrecord_clu_il_vatregisters_subs', null, 'is', SubsidiaryId));
                }

                var registersSrch = Search.getResults({
                    ssid: 'customsearch_clu_il_vat_registers',
                    filters: Regfilters
                });//registersSrch[0].id;
				var registersSrchGrpById = _.indexBy(registersSrch, 'id');

                var idRegisters = [];
                if (registersSrch.length > 0) {
                    idRegisters = _.pluck(registersSrch, 'id')
                } else {
                    nlapiLogExecution('ERROR', '[Numbering][setup][Registers]', 'There is no Registers in the system, contact Administrator');
                    throw 'There is no Registers in the system, contact Administrator'
                }
                nlapiLogExecution('DEBUG', '_setupCustomSectionals', 'idRegisters.length: ' + idRegisters.length);

                var idFWConfig = ILConfig.IdRecord;
                nlapiLogExecution('DEBUG', '_setupCustomSectionals', 'FWConfig rec Id: ' + idFWConfig);

                var FWConfigJSON = JSON.parse(nlapiLookupField('customrecord_clu_fw6',idFWConfig,'custrecord_clu_fw9'));
                var numeringFWConfigJSON = FWConfigJSON.numberingConf;
				//nlapiLogExecution('DEBUG', '[Numbering][setup][sectionalsToCreate]', 'numeringFWConfigJSON: ' + JSON.stringify(numeringFWConfigJSON));

				var sectionalSrchFilters = [];
				if (isOW){
					sectionalSrchFilters.push(new nlobjSearchFilter('custrecord_clu_il_sectionals_sub', null, 'anyof', [SubsidiaryId]));
				}
				sectionalSrchFilters.push(new nlobjSearchFilter('custrecord_clu_il_sectionals_solaryear', null, 'anyof', [solarYearId]));
				var sectionalSrch = Search.getResults({
					ssid:'customsearch_clu_il_vat_sectionals',
					filters: sectionalSrchFilters
				});
				
				var sectionalGrpByNameReg = _.groupBy(sectionalSrch, function(sect){
					return sect.name + '_' + sect.custrecord_clu_il_sectional_registers_text
				});

                var currentYear = parseInt(nlapiLookupField('customrecord_clu_il_subsid_solaryear', solarYearId, 'custrecord_clu_il_vat_solaryear'), 10);
                var previousYear = currentYear-1;

				nlapiLogExecution('DEBUG', '[Numbering][setup][sectionalsToCreate]', 'registersSrchGrpById: ' + JSON.stringify(registersSrchGrpById));
                var newSectionals = [];
                _.each(idRegisters, function(idRegister) {
                    _.each(idSectionalTypes, function (sectionalType) {
                        _.each(subSectionals, function(subSectional) {
                            var sectionalTypesToUse = subSectional.custrecord_clu_il_subsec_dim_applytype.split(',');
                            var registersToUse = subSectional.custrecord_clu_il_subsec_dim_avail_regis.split(',');

                            if(sectionalTypesToUse.indexOf(sectionalType)>=0 && registersToUse.indexOf(idRegister)>=0) {
                                var sectionalName = sectionalTypesGrpById[sectionalType][0].name + ' ' + subSectional.name;
								if(typeof sectionalGrpByNameReg[sectionalName+'_'+registersSrchGrpById[idRegister].name] == 'undefined') {
                                    var sectionalObj = {};
                                    nlapiLogExecution('DEBUG', '[Numbering][setup][sectionalsToCreate]', 'Going to create Sectional for sectional Type: ' + sectionalType + ' and subsectional ' + subSectional.name + ' and register ' + idRegister);
                                    var newSectionalRec = nlapiCreateRecord('customrecord_il_seqnum_sectionals');
                                    newSectionalRec.setFieldValue('name', sectionalName);
                                    newSectionalRec.setFieldValue('custrecord_clu_il_sectionals_sub', SubsidiaryId);
                                    newSectionalRec.setFieldValue('custrecord_clu_il_sectionals_type', sectionalType);
                                    newSectionalRec.setFieldValue('custrecord_clu_il_sectionals_subsect', subSectional.id);
                                    newSectionalRec.setFieldValue('custrecord_clu_il_sectionals_solaryear', solarYearId);
                                    newSectionalRec.setFieldValue('custrecord_clu_il_startfrom', 0);
                                    newSectionalRec.setFieldValue('custrecord_clu_il_sectional_registers', idRegister);
                                    var idRecord = nlapiSubmitRecord(newSectionalRec);
                                    nlapiLogExecution('DEBUG', '[Numbering][setup][sectionalsToCreate]', 'idRecord: ' + idRecord);
    
                                    sectionalObj.name = sectionalName;
                                    sectionalObj.subsidiary = SubsidiaryId;
                                    sectionalObj.register = idRegister;
                                    sectionalObj.year = currentYear;
                                    sectionalObj.idRecord = idRecord;
                                    newSectionals.push(sectionalObj);
    
                                    nlapiLogExecution('DEBUG', '[Numbering][setup][sectionalsToCreate]', 'Created Sectional for sectional Type: ' + sectionalType + ' and subsectional ' + subSectional.name);
                                }
							}
                        });
                    });
                });

                var sectionalsPreviousYear = Search.getResults({
                    rectype: 'customrecord_il_seqnum_sectionals',
                    cols: [
                        {name: 'name'},
                        {name: 'internalid'},
                        {name: 'custrecord_clu_il_sectionals_yearn'},
                        {name: 'custrecord_clu_il_sectionals_sub'},
                        {name: 'custrecord_clu_il_sectionals_subsect'},
                        {name: 'custrecord_clu_il_sectionals_type'},
                        {name: 'custrecord_clu_il_sectional_registers'}
                    ],
                    filters: [
						new nlobjSearchFilter('custrecord_clu_il_sectionals_yearn', null, 'is', previousYear),
                        new nlobjSearchFilter('custrecord_clu_il_sectionals_sub', null, 'is', SubsidiaryId)
                    ]
                });

                if(sectionalsPreviousYear.length>0){
                    var groupedSectionalsPreviousYear = _.groupBy(sectionalsPreviousYear, function(sectionalPreviousYear){
                        var sectionalName = sectionalPreviousYear.name;
                        var sectSubsidiary = sectionalPreviousYear.custrecord_clu_il_sectionals_sub;
                        var sectRegister = sectionalPreviousYear.custrecord_clu_il_sectional_registers;
                        var sectYear = sectionalPreviousYear.custrecord_clu_il_sectionals_yearn;
                        return sectionalName + '_' + sectSubsidiary + '_' + sectRegister + '_' + sectYear;
                    });

                    _.each(newSectionals, function(sectionalCurrentYear){
                        var sectionalName = sectionalCurrentYear.name;
                        var sectSubsidiary = sectionalCurrentYear.subsidiary;
                        var sectRegister = sectionalCurrentYear.register;

                        var prevYearSectKey = sectionalName + '_' + sectSubsidiary + '_' + sectRegister + '_' + previousYear;

                        if(typeof groupedSectionalsPreviousYear[prevYearSectKey] != 'undefined'){
                            sectionalCurrentYear.prevYearSectional = groupedSectionalsPreviousYear[prevYearSectKey][0].id;
                            nlapiLogExecution('DEBUG', '[Numbering][setup][sectionalsToCreate]', 'sectionalCurrentYear.prevYearSectional: ' + sectionalCurrentYear.prevYearSectional);

							var previousYearSectionalNumberingConfig = null;
							if(numeringFWConfigJSON){
								previousYearSectionalNumberingConfig = numeringFWConfigJSON[sectionalCurrentYear.prevYearSectional];
							}else{
								numeringFWConfigJSON = {};
							}
							if(previousYearSectionalNumberingConfig){
                                previousYearSectionalNumberingConfig.sectionalId = sectionalCurrentYear.idRecord;
							}else{
								previousYearSectionalNumberingConfig = {};
                                previousYearSectionalNumberingConfig.sectionalId = sectionalCurrentYear.idRecord;
							}

                            numeringFWConfigJSON[sectionalCurrentYear.idRecord] = previousYearSectionalNumberingConfig;
                            nlapiLogExecution('DEBUG', '[Numbering][setup][sectionalsToCreate]', 'Added prev year config to current sectional config: ' + sectionalCurrentYear.idRecord);
                        }
                    });


                    FWConfigJSON.numberingConf = numeringFWConfigJSON;
                    nlapiLogExecution('DEBUG', '[Numbering][setup][sectionalsToCreate]', 'Going to submit to fwconfig');
                    nlapiSubmitField('customrecord_clu_fw6',idFWConfig,['custrecord_clu_fw9'],[JSON.stringify(FWConfigJSON)]);


                }



            }

        };

        var _checkAllSolarYearsCustomSectionalsAreCreated = function(SubsidiariesSolarYears){
            var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');
            var SyncResults = {};

            var sectionals = Search.getResults({
                rectype: 'customrecord_il_seqnum_sectionals',
                cols: [
                    {name: 'name'},
                    {name: 'internalid'},
                    {name: 'custrecord_clu_il_sectionals_yearn'},
                    {name: 'custrecord_clu_il_sectionals_sub'},
                    {name: 'custrecord_clu_il_sectionals_subsect'},
                    {name: 'custrecord_clu_il_sectionals_type'},
                    {name: 'custrecord_clu_il_sectional_registers'},
                    {name: 'custrecord_clu_il_sectionals_solaryear'}
                ]
            });

            var sectionalsGrpBySubsidiaryAndSolarYear = _.groupBy(sectionals, function(sectional){
                return sectional.custrecord_clu_il_sectionals_sub+'_'+sectional.custrecord_clu_il_sectionals_solaryear
            });

            var subSectionals = Search.getResults({
                rectype: 'customrecord_clu_il_subsectional_dim',
                cols: [{name: 'name'}, {name: 'internalid'}, {name: 'custrecord_clu_il_subsec_dim_applytype'}, {name: 'custrecord_clu_il_subsec_dim_avail_regis'}, {name: 'custrecord_clu_il_subsec_dim_avail_subs'}]
            });

            var subSectionalsGrpBySubsidiary = _.groupBy(subSectionals, 'custrecord_clu_il_subsec_dim_avail_subs');

            _.each(SubsidiariesSolarYears, function(subsidiarySolarYear){
                var solarYearId = subsidiarySolarYear.id;
                var subsidiaryId = subsidiarySolarYear.custrecord_clu_il_vat_subsidiary;
                if(typeof SyncResults[solarYearId] == 'undefined'){
                    SyncResults[solarYearId] = {};
                }

                SyncResults[solarYearId].isSynced = true;

                var currSectionals = sectionalsGrpBySubsidiaryAndSolarYear[subsidiaryId+'_'+solarYearId];
                var currSubSectional = subSectionalsGrpBySubsidiary[subsidiaryId];


                var allSubSectionals = _.uniq(_.pluck(currSubSectional, 'internalid'));
                var alreadyExistingSubSectionals = _.uniq(_.pluck(currSectionals, 'custrecord_clu_il_sectionals_subsect'));

                var subsectionalsToCreate = _.difference(allSubSectionals, alreadyExistingSubSectionals);

                if(subsectionalsToCreate.length > 0){
                    SyncResults[solarYearId].isSynced = false;
                }
            });

            return SyncResults;

        };


        var _getValuesArrayFromMultiselectString = function (multiselectValue) {

            var MultiselectValues = [];
            var PipeSplitString = String.fromCharCode(5);
            var CommaSplitString = ',';

            if(multiselectValue) {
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
            setupCustomSectionals: _setupCustomSectionals,
            setup: _setup,
            VATSetupShouldBeSynced: _VATSetupShouldBeSynced,
            CheckAllSubsidiariesShouldBeSynced: _CheckAllSubsidiariesShouldBeSynced,
            checkAllSolarYearsCustomSectionalsAreCreated: _checkAllSolarYearsCustomSectionalsAreCreated
        }

    });


define('SetupCustomSectionals', ['IL_Numbering_Setup', 'CLU_Searches_v3'],
    function (IL_Numbering_Setup, Search) {
        function _run(request, response){
            nlapiLogExecution('AUDIT', '[NumberingSetupService][_run]', 'BEGIN');

            if(request.getMethod() == 'GET') {
                var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');
                var customForm = nlapiCreateForm('Setup Custom Sectionals To create');

                customForm.addFieldGroup('cust_fldgrp_fiscyear', 'Fiscal Year Data');
                customForm.addFieldGroup('cust_fldgrp_subsects', 'Sub Sectionals');

                var subsidiarySolarYearId = request.getParameter('SubsidiarySolarYearId');
                var subsidiaryId = request.getParameter('subsidiaryId');
                var currentFy = request.getParameter('currentFy');
                var currentRecordId = request.getParameter('currentRecordId');

                var custpage_subsidiary = customForm.addField('custpage_subsidiary', 'select', 'Subsidiary', 'subsidiary', 'cust_fldgrp_fiscyear');
                custpage_subsidiary.setDefaultValue(subsidiaryId);
                custpage_subsidiary.setDisplayType('disabled');

                var custpage_fiscalyear = customForm.addField('custpage_fiscalyear', 'select', 'Fiscal Year', 'customrecord_clu_il_subsid_solaryear', 'cust_fldgrp_fiscyear');
                custpage_fiscalyear.setDefaultValue(subsidiarySolarYearId);
                custpage_fiscalyear.setDisplayType('disabled');
                custpage_fiscalyear.setDisplayType('hidden');

                var custpage_fy = customForm.addField('custpage_fy', 'text', 'Fiscal Year', null, 'cust_fldgrp_fiscyear');
                custpage_fy.setDefaultValue(currentFy);
                custpage_fy.setDisplayType('disabled');

                var custpage_hddnfld = customForm.addField('custpage_hddnfld', 'longtext');
                custpage_hddnfld.setDisplayType('hidden');

                var sectionalsCurrentYear = Search.getResults({
                    rectype: 'customrecord_il_seqnum_sectionals',
                    cols: [
                        {name: 'name'},
                        {name: 'internalid'},
                        {name: 'custrecord_clu_il_sectionals_yearn'},
                        {name: 'custrecord_clu_il_sectionals_sub'},
                        {name: 'custrecord_clu_il_sectionals_subsect'},
                        {name: 'custrecord_clu_il_sectionals_type'},
                        {name: 'custrecord_clu_il_sectional_registers'}
                    ],
                    filters: [
                        new nlobjSearchFilter('custrecord_clu_il_sectionals_solaryear', null, 'is', subsidiarySolarYearId),
                        new nlobjSearchFilter('custrecord_clu_il_sectionals_sub', null, 'is', subsidiaryId)
                    ]
                });

                var subSectionals = Search.getResults({
                    rectype: 'customrecord_clu_il_subsectional_dim',
                    cols: [{name: 'name'}, {name: 'internalid'}, {name: 'custrecord_clu_il_subsec_dim_applytype'}, {name: 'custrecord_clu_il_subsec_dim_avail_regis'}],
                    filters: [new nlobjSearchFilter('custrecord_clu_il_subsec_dim_avail_subs', null, 'anyof', [subsidiaryId])]
                });

                var alreadyExistingSubSectionals = _.uniq(_.pluck(sectionalsCurrentYear, 'custrecord_clu_il_sectionals_subsect'));

                var custpage_subsectionals = customForm.addField('custpage_subsectionals', 'multiselect', 'Sub Sectionals', null, 'cust_fldgrp_subsects');
                custpage_subsectionals.setDisplaySize(350, 10);

                _.each(subSectionals, function (subSectional) {
                    var selected = false;
                    if (alreadyExistingSubSectionals.indexOf(subSectional.internalid) >= 0) {
                        selected = true;
                    }
                    custpage_subsectionals.addSelectOption(subSectional.internalid, subSectional.name, selected);
                });


                custpage_hddnfld.setDefaultValue(JSON.stringify({'alreadyExistingSubSectionals':alreadyExistingSubSectionals,'subSectionals':subSectionals,'currentRecordId':currentRecordId}));

                var backLink = nlapiResolveURL('RECORD', 'customrecord_clu_il_general_ledger', currentRecordId, 'VIEW');
                customForm.addButton('custpage_back', 'BACK', "location.href='" + backLink + "'");

                customForm.addSubmitButton('Create Custom Sectionals');

                response.writePage(customForm);
            }else{
                if(request.getMethod() == 'POST') {
                    var subsidiarySolarYearId = request.getParameter('custpage_fiscalyear');
                    var subsidiaryId = request.getParameter('custpage_subsidiary');

                    var hddnfld = request.getParameter('custpage_hddnfld');
                    var selectedSubsectionals = request.getParameter('custpage_subsectionals');
                    selectedSubsectionals = getValuesArrayFromMultiselectString(selectedSubsectionals);
                    hddnfld = JSON.parse(hddnfld||'{}');

					var subsectionalsToCreate = selectedSubsectionals;//_.difference(selectedSubsectionals, hddnfld.alreadyExistingSubSectionals);
                    var subSectionalRecords = hddnfld.subSectionals;
                    var currentRecordId = hddnfld.currentRecordId;

                    nlapiLogExecution('DEBUG', '_setupCustomSectionals', 'subSectionalRecords.length: ' + subSectionalRecords.length);
                    nlapiLogExecution('DEBUG', '_setupCustomSectionals', 'selectedSubsectionals.length: ' + selectedSubsectionals.length);
                    nlapiLogExecution('DEBUG', '_setupCustomSectionals', 'hddnfld.alreadyExistingSubSectionals.length: ' + hddnfld.alreadyExistingSubSectionals.length);
                    nlapiLogExecution('DEBUG', '_setupCustomSectionals', 'subsectionalsToCreate.length: ' + subsectionalsToCreate.length);
                    if(subsectionalsToCreate.length > 0) {
                        subSectionalRecords = _.filter(subSectionalRecords, function (subSectional) {
                            return subsectionalsToCreate.indexOf(subSectional.id) >= 0;
                        });
                        nlapiLogExecution('DEBUG', '_setupCustomSectionals', 'subsectionalsToCreate.length: ' + subsectionalsToCreate.length);


                        nlapiLogExecution('DEBUG', '_setupCustomSectionals', 'subsidiarySolarYearId: ' + subsidiarySolarYearId);
                        nlapiLogExecution('DEBUG', '_setupCustomSectionals', 'subsidiaryId: ' + subsidiaryId);
                        nlapiLogExecution('DEBUG', '_setupCustomSectionals', 'subSectionalRecords.length: ' + subSectionalRecords.length);
                        var retObj = {};
                        retObj.success = true;
                        try {
                            IL_Numbering_Setup.setupCustomSectionals(subsidiarySolarYearId, subsidiaryId, subSectionalRecords);
                        } catch (exc) {
                            retObj.success = false;
                            retObj.error = exc.toString();

                            nlapiLogExecution('ERROR', '_setupCustomSectionals', 'retObj: ' + JSON.stringify(retObj));
                        }

                        var params = {actionLog: 'Sezionali custom creati correttamente', actionStatus: 'OK'};
                        response.sendRedirect('RECORD', 'customrecord_clu_il_general_ledger', currentRecordId, false, params);
                    }else{
                        var params = {actionLog: 'Nessun Sub Sectional selezionato', actionStatus: 'OK'};
                        response.sendRedirect('RECORD', 'customrecord_clu_il_general_ledger', currentRecordId, false, params);
                    }
                }
            }
        }

        var getValuesArrayFromMultiselectString = function (multiselectValue) {

            var MultiselectValues = [];
            var PipeSplitString = String.fromCharCode(5);
            var CommaSplitString = ',';

            if(multiselectValue) {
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

        function _lauchConfigSetup(subsidiarySolarYearId, subsidiaryId){
            nlapiLogExecution('AUDIT', '[NumberingSetupService][_run][_lauchConfigSetup]', 'Start, params-> subsidiarySolarYearId: ' + subsidiarySolarYearId + ', ' +
                'subsidiaryId: ' + subsidiaryId);
            if(IL_Numbering_Setup) {
                IL_Numbering_Setup.setup(subsidiarySolarYearId, subsidiaryId)
            }
            nlapiLogExecution('AUDIT', '[NumberingSetupService][_run][_lauchConfigSetup]', 'End');
        }

        function _contactSupport(subsidiarySolarYearId, subsidiaryId, isToSyncBecauseReasonString){
            nlapiLogExecution('AUDIT', '[NumberingSetupService][_run][_contactSupport]', 'Start, params-> subsidiarySolarYearId: ' + subsidiarySolarYearId + ', ' +
                'subsidiaryId: ' + subsidiaryId + ', ' +
                'isToSyncBecauseReasonString: ' + isToSyncBecauseReasonString);

            var emailTo =  'abdelhamid.el-ansari@clustin.com'; //TODO replace with the correct address
            var ctx = nlapiGetContext();
            var environmentId = ctx.getCompany();
            var emailSubject = 'Richiesta assistenza: Configurazione numerazione ambiente id: ' + environmentId ;
            var emailBody = 'Environment Id: ' + environmentId +'\n'+
                'Environment Type: ' + ctx.getEnvironment() +'\n'+
                'User Email: ' + ctx.getEmail() +'\n'+
                'Subsidiary Id: ' + subsidiaryId +'\n'+
                'Solar Year Id: ' + subsidiarySolarYearId +'\n'+
                'ERROR: ' + isToSyncBecauseReasonString;
            nlapiSendEmail(-5, emailTo, emailSubject, emailBody);
            nlapiLogExecution('AUDIT', '[NumberingSetupService][_run][_contactSupport]', 'End');
        }

        return {
            run: _run
        }
    });
run = function (request, response) {
    return require('SetupCustomSectionals').run(request, response);
};