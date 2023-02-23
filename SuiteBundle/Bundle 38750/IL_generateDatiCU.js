(function(){function n(n){return function(t,r,e,u){r=y(r,u,4);var i=!j(t)&&m.keys(t),o=(i||t).length,a=n>0?0:o-1;return arguments.length<3&&(e=t[i?i[a]:a],a+=n),function(t,r,e,u,i,o){for(;i>=0&&o>i;i+=n){var a=u?u[i]:i;e=r(e,t[a],a,t)}return e}(t,r,e,i,a,o)}}function t(n){return function(t,r,e){r=b(r,e);for(var u=null!=t&&t.length,i=n>0?0:u-1;i>=0&&u>i;i+=n)if(r(t[i],i,t))return i;return-1}}function r(n,t){var r=k.length,e=n.constructor,u=m.isFunction(e)&&e.prototype||o,i="constructor";for(m.has(n,i)&&!m.contains(t,i)&&t.push(i);r--;)(i=k[r])in n&&n[i]!==u[i]&&!m.contains(t,i)&&t.push(i)}var e=this,u=e._,i=Array.prototype,o=Object.prototype,a=Function.prototype,l=i.push,c=i.slice,f=o.toString,s=o.hasOwnProperty,p=Array.isArray,h=Object.keys,g=a.bind,v=Object.create,d=function(){},m=function(n){return n instanceof m?n:this instanceof m?void(this._wrapped=n):new m(n)};"undefined"!=typeof exports?(void 0!==module&&module.exports&&(exports=module.exports=m),exports._=m):e._=m,m.VERSION="1.8.2";var y=function(n,t,r){if(void 0===t)return n;switch(null==r?3:r){case 1:return function(r){return n.call(t,r)};case 2:return function(r,e){return n.call(t,r,e)};case 3:return function(r,e,u){return n.call(t,r,e,u)};case 4:return function(r,e,u,i){return n.call(t,r,e,u,i)}}return function(){return n.apply(t,arguments)}},b=function(n,t,r){return null==n?m.identity:m.isFunction(n)?y(n,t,r):m.isObject(n)?m.matcher(n):m.property(n)};m.iteratee=function(n,t){return b(n,t,1/0)};var x=function(n,t){return function(r){var e=arguments.length;if(2>e||null==r)return r;for(var u=1;e>u;u++)for(var i=arguments[u],o=n(i),a=o.length,l=0;a>l;l++){var c=o[l];t&&void 0!==r[c]||(r[c]=i[c])}return r}},_=Math.pow(2,53)-1,j=function(n){var t=n&&n.length;return"number"==typeof t&&t>=0&&_>=t};m.each=m.forEach=function(n,t,r){var e,u;if(t=y(t,r),j(n))for(e=0,u=n.length;u>e;e++)t(n[e],e,n);else{var i=m.keys(n);for(e=0,u=i.length;u>e;e++)t(n[i[e]],i[e],n)}return n},m.map=m.collect=function(n,t,r){t=b(t,r);for(var e=!j(n)&&m.keys(n),u=(e||n).length,i=Array(u),o=0;u>o;o++){var a=e?e[o]:o;i[o]=t(n[a],a,n)}return i},m.reduce=m.foldl=m.inject=n(1),m.reduceRight=m.foldr=n(-1),m.find=m.detect=function(n,t,r){var e;return void 0!==(e=j(n)?m.findIndex(n,t,r):m.findKey(n,t,r))&&-1!==e?n[e]:void 0},m.filter=m.select=function(n,t,r){var e=[];return t=b(t,r),m.each(n,function(n,r,u){t(n,r,u)&&e.push(n)}),e},m.reject=function(n,t,r){return m.filter(n,m.negate(b(t)),r)},m.every=m.all=function(n,t,r){t=b(t,r);for(var e=!j(n)&&m.keys(n),u=(e||n).length,i=0;u>i;i++){var o=e?e[i]:i;if(!t(n[o],o,n))return!1}return!0},m.some=m.any=function(n,t,r){t=b(t,r);for(var e=!j(n)&&m.keys(n),u=(e||n).length,i=0;u>i;i++){var o=e?e[i]:i;if(t(n[o],o,n))return!0}return!1},m.contains=m.includes=m.include=function(n,t,r){return j(n)||(n=m.values(n)),m.indexOf(n,t,"number"==typeof r&&r)>=0},m.invoke=function(n,t){var r=c.call(arguments,2),e=m.isFunction(t);return m.map(n,function(n){var u=e?t:n[t];return null==u?u:u.apply(n,r)})},m.pluck=function(n,t){return m.map(n,m.property(t))},m.where=function(n,t){return m.filter(n,m.matcher(t))},m.findWhere=function(n,t){return m.find(n,m.matcher(t))},m.max=function(n,t,r){var e,u,i=-1/0,o=-1/0;if(null==t&&null!=n)for(var a=0,l=(n=j(n)?n:m.values(n)).length;l>a;a++)(e=n[a])>i&&(i=e);else t=b(t,r),m.each(n,function(n,r,e){((u=t(n,r,e))>o||u===-1/0&&i===-1/0)&&(i=n,o=u)});return i},m.min=function(n,t,r){var e,u,i=1/0,o=1/0;if(null==t&&null!=n)for(var a=0,l=(n=j(n)?n:m.values(n)).length;l>a;a++)e=n[a],i>e&&(i=e);else t=b(t,r),m.each(n,function(n,r,e){u=t(n,r,e),(o>u||1/0===u&&1/0===i)&&(i=n,o=u)});return i},m.shuffle=function(n){for(var t,r=j(n)?n:m.values(n),e=r.length,u=Array(e),i=0;e>i;i++)(t=m.random(0,i))!==i&&(u[i]=u[t]),u[t]=r[i];return u},m.sample=function(n,t,r){return null==t||r?(j(n)||(n=m.values(n)),n[m.random(n.length-1)]):m.shuffle(n).slice(0,Math.max(0,t))},m.sortBy=function(n,t,r){return t=b(t,r),m.pluck(m.map(n,function(n,r,e){return{value:n,index:r,criteria:t(n,r,e)}}).sort(function(n,t){var r=n.criteria,e=t.criteria;if(r!==e){if(r>e||void 0===r)return 1;if(e>r||void 0===e)return-1}return n.index-t.index}),"value")};var F=function(n){return function(t,r,e){var u={};return r=b(r,e),m.each(t,function(e,i){var o=r(e,i,t);n(u,e,o)}),u}};m.groupBy=F(function(n,t,r){m.has(n,r)?n[r].push(t):n[r]=[t]}),m.indexBy=F(function(n,t,r){n[r]=t}),m.countBy=F(function(n,t,r){m.has(n,r)?n[r]++:n[r]=1}),m.toArray=function(n){return n?m.isArray(n)?c.call(n):j(n)?m.map(n,m.identity):m.values(n):[]},m.size=function(n){return null==n?0:j(n)?n.length:m.keys(n).length},m.partition=function(n,t,r){t=b(t,r);var e=[],u=[];return m.each(n,function(n,r,i){(t(n,r,i)?e:u).push(n)}),[e,u]},m.first=m.head=m.take=function(n,t,r){return null==n?void 0:null==t||r?n[0]:m.initial(n,n.length-t)},m.initial=function(n,t,r){return c.call(n,0,Math.max(0,n.length-(null==t||r?1:t)))},m.last=function(n,t,r){return null==n?void 0:null==t||r?n[n.length-1]:m.rest(n,Math.max(0,n.length-t))},m.rest=m.tail=m.drop=function(n,t,r){return c.call(n,null==t||r?1:t)},m.compact=function(n){return m.filter(n,m.identity)};var A=function(n,t,r,e){for(var u=[],i=0,o=e||0,a=n&&n.length;a>o;o++){var l=n[o];if(j(l)&&(m.isArray(l)||m.isArguments(l))){t||(l=A(l,t,r));var c=0,f=l.length;for(u.length+=f;f>c;)u[i++]=l[c++]}else r||(u[i++]=l)}return u};m.flatten=function(n,t){return A(n,t,!1)},m.without=function(n){return m.difference(n,c.call(arguments,1))},m.uniq=m.unique=function(n,t,r,e){if(null==n)return[];m.isBoolean(t)||(e=r,r=t,t=!1),null!=r&&(r=b(r,e));for(var u=[],i=[],o=0,a=n.length;a>o;o++){var l=n[o],c=r?r(l,o,n):l;t?(o&&i===c||u.push(l),i=c):r?m.contains(i,c)||(i.push(c),u.push(l)):m.contains(u,l)||u.push(l)}return u},m.union=function(){return m.uniq(A(arguments,!0,!0))},m.intersection=function(n){if(null==n)return[];for(var t=[],r=arguments.length,e=0,u=n.length;u>e;e++){var i=n[e];if(!m.contains(t,i)){for(var o=1;r>o&&m.contains(arguments[o],i);o++);o===r&&t.push(i)}}return t},m.difference=function(n){var t=A(arguments,!0,!0,1);return m.filter(n,function(n){return!m.contains(t,n)})},m.zip=function(){return m.unzip(arguments)},m.unzip=function(n){for(var t=n&&m.max(n,"length").length||0,r=Array(t),e=0;t>e;e++)r[e]=m.pluck(n,e);return r},m.object=function(n,t){for(var r={},e=0,u=n&&n.length;u>e;e++)t?r[n[e]]=t[e]:r[n[e][0]]=n[e][1];return r},m.indexOf=function(n,t,r){var e=0,u=n&&n.length;if("number"==typeof r)e=0>r?Math.max(0,u+r):r;else if(r&&u)return n[e=m.sortedIndex(n,t)]===t?e:-1;if(t!=t)return m.findIndex(c.call(n,e),m.isNaN);for(;u>e;e++)if(n[e]===t)return e;return-1},m.lastIndexOf=function(n,t,r){var e=n?n.length:0;if("number"==typeof r&&(e=0>r?e+r+1:Math.min(e,r+1)),t!=t)return m.findLastIndex(c.call(n,0,e),m.isNaN);for(;--e>=0;)if(n[e]===t)return e;return-1},m.findIndex=t(1),m.findLastIndex=t(-1),m.sortedIndex=function(n,t,r,e){for(var u=(r=b(r,e,1))(t),i=0,o=n.length;o>i;){var a=Math.floor((i+o)/2);r(n[a])<u?i=a+1:o=a}return i},m.range=function(n,t,r){arguments.length<=1&&(t=n||0,n=0),r=r||1;for(var e=Math.max(Math.ceil((t-n)/r),0),u=Array(e),i=0;e>i;i++,n+=r)u[i]=n;return u};var S=function(n,t,r,e,u){if(!(e instanceof t))return n.apply(r,u);var i=function(n){if(!m.isObject(n))return{};if(v)return v(n);d.prototype=n;var t=new d;return d.prototype=null,t}(n.prototype),o=n.apply(i,u);return m.isObject(o)?o:i};m.bind=function(n,t){if(g&&n.bind===g)return g.apply(n,c.call(arguments,1));if(!m.isFunction(n))throw new TypeError("Bind must be called on a function");var r=c.call(arguments,2),e=function(){return S(n,e,t,this,r.concat(c.call(arguments)))};return e},m.partial=function(n){var t=c.call(arguments,1),r=function(){for(var e=0,u=t.length,i=Array(u),o=0;u>o;o++)i[o]=t[o]===m?arguments[e++]:t[o];for(;e<arguments.length;)i.push(arguments[e++]);return S(n,r,this,this,i)};return r},m.bindAll=function(n){var t,r,e=arguments.length;if(1>=e)throw new Error("bindAll must be passed function names");for(t=1;e>t;t++)n[r=arguments[t]]=m.bind(n[r],n);return n},m.memoize=function(n,t){var r=function(e){var u=r.cache,i=""+(t?t.apply(this,arguments):e);return m.has(u,i)||(u[i]=n.apply(this,arguments)),u[i]};return r.cache={},r},m.delay=function(n,t){var r=c.call(arguments,2);return setTimeout(function(){return n.apply(null,r)},t)},m.defer=m.partial(m.delay,m,1),m.throttle=function(n,t,r){var e,u,i,o=null,a=0;r||(r={});var l=function(){a=!1===r.leading?0:m.now(),o=null,i=n.apply(e,u),o||(e=u=null)};return function(){var c=m.now();a||!1!==r.leading||(a=c);var f=t-(c-a);return e=this,u=arguments,0>=f||f>t?(o&&(clearTimeout(o),o=null),a=c,i=n.apply(e,u),o||(e=u=null)):o||!1===r.trailing||(o=setTimeout(l,f)),i}},m.debounce=function(n,t,r){var e,u,i,o,a,l=function(){var c=m.now()-o;t>c&&c>=0?e=setTimeout(l,t-c):(e=null,r||(a=n.apply(i,u),e||(i=u=null)))};return function(){i=this,u=arguments,o=m.now();var c=r&&!e;return e||(e=setTimeout(l,t)),c&&(a=n.apply(i,u),i=u=null),a}},m.wrap=function(n,t){return m.partial(t,n)},m.negate=function(n){return function(){return!n.apply(this,arguments)}},m.compose=function(){var n=arguments,t=n.length-1;return function(){for(var r=t,e=n[t].apply(this,arguments);r--;)e=n[r].call(this,e);return e}},m.after=function(n,t){return function(){return--n<1?t.apply(this,arguments):void 0}},m.before=function(n,t){var r;return function(){return--n>0&&(r=t.apply(this,arguments)),1>=n&&(t=null),r}},m.once=m.partial(m.before,2);var w=!{toString:null}.propertyIsEnumerable("toString"),k=["valueOf","isPrototypeOf","toString","propertyIsEnumerable","hasOwnProperty","toLocaleString"];m.keys=function(n){if(!m.isObject(n))return[];if(h)return h(n);var t=[];for(var e in n)m.has(n,e)&&t.push(e);return w&&r(n,t),t},m.allKeys=function(n){if(!m.isObject(n))return[];var t=[];for(var e in n)t.push(e);return w&&r(n,t),t},m.values=function(n){for(var t=m.keys(n),r=t.length,e=Array(r),u=0;r>u;u++)e[u]=n[t[u]];return e},m.mapObject=function(n,t,r){t=b(t,r);for(var e,u=m.keys(n),i=u.length,o={},a=0;i>a;a++)o[e=u[a]]=t(n[e],e,n);return o},m.pairs=function(n){for(var t=m.keys(n),r=t.length,e=Array(r),u=0;r>u;u++)e[u]=[t[u],n[t[u]]];return e},m.invert=function(n){for(var t={},r=m.keys(n),e=0,u=r.length;u>e;e++)t[n[r[e]]]=r[e];return t},m.functions=m.methods=function(n){var t=[];for(var r in n)m.isFunction(n[r])&&t.push(r);return t.sort()},m.extend=x(m.allKeys),m.extendOwn=m.assign=x(m.keys),m.findKey=function(n,t,r){t=b(t,r);for(var e,u=m.keys(n),i=0,o=u.length;o>i;i++)if(t(n[e=u[i]],e,n))return e},m.pick=function(n,t,r){var e,u,i={},o=n;if(null==o)return i;m.isFunction(t)?(u=m.allKeys(o),e=y(t,r)):(u=A(arguments,!1,!1,1),e=function(n,t,r){return t in r},o=Object(o));for(var a=0,l=u.length;l>a;a++){var c=u[a],f=o[c];e(f,c,o)&&(i[c]=f)}return i},m.omit=function(n,t,r){if(m.isFunction(t))t=m.negate(t);else{var e=m.map(A(arguments,!1,!1,1),String);t=function(n,t){return!m.contains(e,t)}}return m.pick(n,t,r)},m.defaults=x(m.allKeys,!0),m.clone=function(n){return m.isObject(n)?m.isArray(n)?n.slice():m.extend({},n):n},m.tap=function(n,t){return t(n),n},m.isMatch=function(n,t){var r=m.keys(t),e=r.length;if(null==n)return!e;for(var u=Object(n),i=0;e>i;i++){var o=r[i];if(t[o]!==u[o]||!(o in u))return!1}return!0};var E=function(n,t,r,e){if(n===t)return 0!==n||1/n==1/t;if(null==n||null==t)return n===t;n instanceof m&&(n=n._wrapped),t instanceof m&&(t=t._wrapped);var u=f.call(n);if(u!==f.call(t))return!1;switch(u){case"[object RegExp]":case"[object String]":return""+n==""+t;case"[object Number]":return+n!=+n?+t!=+t:0==+n?1/+n==1/t:+n==+t;case"[object Date]":case"[object Boolean]":return+n==+t}var i="[object Array]"===u;if(!i){if("object"!=typeof n||"object"!=typeof t)return!1;var o=n.constructor,a=t.constructor;if(o!==a&&!(m.isFunction(o)&&o instanceof o&&m.isFunction(a)&&a instanceof a)&&"constructor"in n&&"constructor"in t)return!1}e=e||[];for(var l=(r=r||[]).length;l--;)if(r[l]===n)return e[l]===t;if(r.push(n),e.push(t),i){if((l=n.length)!==t.length)return!1;for(;l--;)if(!E(n[l],t[l],r,e))return!1}else{var c,s=m.keys(n);if(l=s.length,m.keys(t).length!==l)return!1;for(;l--;)if(c=s[l],!m.has(t,c)||!E(n[c],t[c],r,e))return!1}return r.pop(),e.pop(),!0};m.isEqual=function(n,t){return E(n,t)},m.isEmpty=function(n){return null==n||(j(n)&&(m.isArray(n)||m.isString(n)||m.isArguments(n))?0===n.length:0===m.keys(n).length)},m.isElement=function(n){return!(!n||1!==n.nodeType)},m.isArray=p||function(n){return"[object Array]"===f.call(n)},m.isObject=function(n){var t=typeof n;return"function"===t||"object"===t&&!!n},m.each(["Arguments","Function","String","Number","Date","RegExp","Error"],function(n){m["is"+n]=function(t){return f.call(t)==="[object "+n+"]"}}),m.isArguments(arguments)||(m.isArguments=function(n){return m.has(n,"callee")}),"function"!=typeof/./&&"object"!=typeof Int8Array&&(m.isFunction=function(n){return"function"==typeof n||!1}),m.isFinite=function(n){return isFinite(n)&&!isNaN(parseFloat(n))},m.isNaN=function(n){return m.isNumber(n)&&n!==+n},m.isBoolean=function(n){return!0===n||!1===n||"[object Boolean]"===f.call(n)},m.isNull=function(n){return null===n},m.isUndefined=function(n){return void 0===n},m.has=function(n,t){return null!=n&&s.call(n,t)},m.noConflict=function(){return e._=u,this},m.identity=function(n){return n},m.constant=function(n){return function(){return n}},m.noop=function(){},m.property=function(n){return function(t){return null==t?void 0:t[n]}},m.propertyOf=function(n){return null==n?function(){}:function(t){return n[t]}},m.matcher=m.matches=function(n){return n=m.extendOwn({},n),function(t){return m.isMatch(t,n)}},m.times=function(n,t,r){var e=Array(Math.max(0,n));t=y(t,r,1);for(var u=0;n>u;u++)e[u]=t(u);return e},m.random=function(n,t){return null==t&&(t=n,n=0),n+Math.floor(Math.random()*(t-n+1))},m.now=Date.now||function(){return(new Date).getTime()};var O={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#x27;","`":"&#x60;"},R=m.invert(O),I=function(n){var t=function(t){return n[t]},r="(?:"+m.keys(n).join("|")+")",e=RegExp(r),u=RegExp(r,"g");return function(n){return n=null==n?"":""+n,e.test(n)?n.replace(u,t):n}};m.escape=I(O),m.unescape=I(R),m.result=function(n,t,r){var e=null==n?void 0:n[t];return void 0===e&&(e=r),m.isFunction(e)?e.call(n):e};var N=0;m.uniqueId=function(n){var t=++N+"";return n?n+t:t},m.templateSettings={evaluate:/<%([\s\S]+?)%>/g,interpolate:/<%=([\s\S]+?)%>/g,escape:/<%-([\s\S]+?)%>/g};var T=/(.)^/,L={"'":"'","\\":"\\","\r":"r","\n":"n","\u2028":"u2028","\u2029":"u2029"},M=/\\|'|\r|\n|\u2028|\u2029/g,C=function(n){return"\\"+L[n]};m.template=function(n,t,r){!t&&r&&(t=r),t=m.defaults({},t,m.templateSettings);var e=RegExp([(t.escape||T).source,(t.interpolate||T).source,(t.evaluate||T).source].join("|")+"|$","g"),u=0,i="__p+='";n.replace(e,function(t,r,e,o,a){return i+=n.slice(u,a).replace(M,C),u=a+t.length,r?i+="'+\n((__t=("+r+"))==null?'':_.escape(__t))+\n'":e?i+="'+\n((__t=("+e+"))==null?'':__t)+\n'":o&&(i+="';\n"+o+"\n__p+='"),t}),i+="';\n",t.variable||(i="with(obj||{}){\n"+i+"}\n"),i="var __t,__p='',__j=Array.prototype.join,print=function(){__p+=__j.call(arguments,'');};\n"+i+"return __p;\n";try{var o=new Function(t.variable||"obj","_",i)}catch(n){throw n.source=i,n}var a=function(n){return o.call(this,n,m)},l=t.variable||"obj";return a.source="function("+l+"){\n"+i+"}",a},m.chain=function(n){var t=m(n);return t._chain=!0,t};var D=function(n,t){return n._chain?m(t).chain():t};m.mixin=function(n){m.each(m.functions(n),function(t){var r=m[t]=n[t];m.prototype[t]=function(){var n=[this._wrapped];return l.apply(n,arguments),D(this,r.apply(m,n))}})},m.mixin(m),m.each(["pop","push","reverse","shift","sort","splice","unshift"],function(n){var t=i[n];m.prototype[n]=function(){var r=this._wrapped;return t.apply(r,arguments),"shift"!==n&&"splice"!==n||0!==r.length||delete r[0],D(this,r)}}),m.each(["concat","join","slice"],function(n){var t=i[n];m.prototype[n]=function(){return D(this,t.apply(this._wrapped,arguments))}}),m.prototype.value=function(){return this._wrapped},m.prototype.valueOf=m.prototype.toJSON=m.prototype.value,m.prototype.toString=function(){return""+this._wrapped},"function"==typeof define&&define.amd&&define("underscore",[],function(){return m})}).call(this);var module={id:""},_getAllResultsFromASearch=function(n,t,r){var e=[],u=[],i=n.runSearch();n=null;var o=0;do{r&&nlapiLogExecution("AUDIT",module.id+" - [getAllResultsFromASearch]","Start Getting results for page: "+o),null==(u=i.getResults(1e3*o,1e3*(o+1)))&&(u=[]),e=e.concat(u),o++,void 0!==t&&null!=t&&t.checkIfICanContinueOrRescheduleScript(),r&&nlapiLogExecution("AUDIT",module.id+" - [getAllResultsFromASearch]","End, got results for page: "+o)}while(u.length>=1e3);return i=null,e},_getResults=function(n){if(!n)throw"function _getResults error: no object parameter has been defined";var t,r=n.rectype||null,e=n.ssid||null,u=n.fields||null,i=n.filters||null,o=n.scheduledScriptHandler||null,a=n.formulafields||null,l=n.cols||null,c=n.enableLogs||null;if(c&&nlapiLogExecution("DEBUG",module.id+" - [getResults]","parameters: "+JSON.stringify(n)),!(e||l&&r))throw"function _getResults error: ssid parameter and (cols or rectype) are not defined";var f="DEBUG";c&&(f="AUDIT"),e?(nlapiLogExecution(f,module.id+" - [getResults]","Loading searchid: "+e),t=nlapiLoadSearch(r,e)):(nlapiLogExecution(f,module.id+" - [getResults]","Creating searchid: "+r),t=nlapiCreateSearch(r,null,null));var s,p,h,g=[];if(l){for(var v=0;v<l.length;v++)p=null,h=null,s=l[v].name,l[v].join&&(p=l[v].join),l[v].summary&&(h=l[v].summary),g.push(new nlobjSearchColumn(s,p,h));g.length>0&&t.addColumns(g)}if(i&&(void 0!==i.length?t.addFilters(i):(i instanceof nlobjSearchFilter&&t.addFilters([i]),void 0!==i.expr&&t.setFilterExpression(i.expr))),"undefined"!=typeof __CloneSearchForDebugFilters&&void 0!==__CloneSearchForDebugFilters[e]){var d=nlapiCreateSearch(t.getSearchType(),null,t.getColumns());t.getFilterExpression();i&&(void 0!==i.length?d.addFilters(i):(i instanceof nlobjSearchFilter&&d.addFilters([i]),void 0!==i.expr&&d.setFilterExpression(i.expr)));var m=e+"_"+getRandString(6,"#A");d.saveSearch(m,"customsearch_"+getRandString(6,"#a"))}var y=_getAllResultsFromASearch(t,o);if(!u&&y.length>0){var b=y[0].getAllColumns();u=[];var x=0,j={};for(v=0;v<b.length;v++){var F={};b[v].getFormula()&&""!=b[v].getFormula()&&(F.formula=b[v].getFormula()),b[v].getFunction()&&""!=b[v].getFunction()&&(F.function=b[v].getFunction()),b[v].getLabel()&&""!=b[v].getLabel()&&(F.label=b[v].getLabel());var A="";F.formula&&(A="formula_"+x,a&&void 0!==a[A]&&(A=a[A]),x++,j[A]=b[v]),A?(F.mapto=A,F.prefixForFormula=A):(b[v].getJoin()&&""!=b[v].getJoin()?F.mapto=b[v].getJoin()+"_"+b[v].getName():F.mapto=b[v].getName(),a&&void 0!==a[F.mapto]&&(F.mapto=a[F.mapto]),F.prefixForFormula="");for(var S=0,w=0;w<u.length;w++)if(u[w].mapto==F.mapto){F.mapto=F.mapto+"_"+S,S++;break}F.getfrom=b[v].getName(),b[v].getJoin()&&""!=b[v].getJoin()&&(F.join=b[v].getJoin()),b[v].getSummary()&&""!=b[v].getSummary()&&(F.aggrcriteria=b[v].getSummary()),u.push(F)}}var k=_.map(y,function(n,t){for(var r,e={},i=0;i<u.length;i++)(r=u[i]).prefixForFormula?e[r.mapto]=n.getValue(j[r.prefixForFormula]):void 0!==r.gettype&&"text"==r.gettype?e[r.mapto]=n.getText(r.getfrom,r.join||null,r.aggrcriteria||null):(e[r.mapto]=n.getValue(r.getfrom,r.join||null,r.aggrcriteria||null),n.getText(r.getfrom,r.join||null,r.aggrcriteria||null)&&(e[r.mapto+"_text"]=n.getText(r.getfrom,r.join||null,r.aggrcriteria||null)));return e.recordType=n.getRecordType(),e.id=n.getId(),e});return c&&nlapiLogExecution("AUDIT",module.id+" - [getResults]","End MappedRecord.length: "+k.length),k};

var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');

var carriageReturn = '\r\n';

var CittaUtilizzate = _getResults({
	rectype: 'customrecord_clu_fw3',
	filters: [],
	cols: [
		{name: 'internalid'},{name: 'name'},{name: 'custrecord_clu_fw5'}
	]
});

var CittaUtilizzate_GrpByName = _.indexBy(CittaUtilizzate, function(CittaUtilizzata){
	return CittaUtilizzata.name.toLowerCase()
})

var SendEmailIsActive = true;
var SendEmailToCustomer = false;
var SendEmailToCLU = true;
//Creato nuovo script schedulato chiamato [IL][CU] Genera Dati CU (ID = customscript_il_cu_genera_dati_cu)
var GenerateFile = function () {

	nlapiLogExecution('DEBUG', 'GenerateFile', 'START');

	var ToProcessDataFileID = nlapiGetContext().getSetting('SCRIPT', 'custscript_il_cu_to_process_data_file');
	var StatusFileName = nlapiGetContext().getSetting('SCRIPT', 'custscript_il_cu_status_file_name');
	nlapiLogExecution('DEBUG', 'GenerateFile', 'ToProcessDataFileID: ' + ToProcessDataFileID);
	nlapiLogExecution('DEBUG', 'GenerateFile', 'StatusFileName: ' + StatusFileName);

	// try {} catch (exc) {}
    var ToProcessData = {};
	if (ToProcessDataFileID) {
		var ToProcessDataFile = nlapiLoadFile(ToProcessDataFileID);
		var ToProcessDataFileContent = ToProcessDataFile.getValue();
		if (ToProcessDataFileContent) {
			ToProcessData = JSON.parse(ToProcessDataFileContent);
		}
		nlapiLogExecution('DEBUG', 'ToProcessDataFileID', ToProcessDataFileID);
	}

	/*
	* var ToProcessData = {};
		ToProcessData.subsidiary = 1; //SUBSIDIARY
		ToProcessData.period = 1; //PERIODO
		ToProcessData.year = 1; //ANNO (4 CIFRE)

		// VALORI PRESI DIRETTAMENTE DAL FORM
		// TODO: controllare che i valori hardcoded qui siano conformi a quanto inserito nella select e scrivere corretto di fianco
		ToProcessData.declarationSenderType = 1; //TIPO FORNITORE - CORRETTO (1,10)
		ToProcessData.declarationType = 1; //TIPO DICHIARAZIONE - CORRETTO (1,2,3)
		ToProcessData.communicationNumber = 1; //PROTOCOLLO DELLA COMUNICAZIONE DA SOSTITUIRE O ANNULLARE - CORRETTO (17 caratteri numerici)
		ToProcessData.documentNumber = 1; //PROTOCOLLO DOCUMENTO DA SOSTITUIRE O DA ANNULLARE - CORRETTO (6 caratteri numerici)
		ToProcessData.anticipation = 1; //ANTICIPAZIONE - CORRETTO (0 o 1)
		ToProcessData.representativeOfCompany = 1; //RAPPRESENTANTE DELL'AZIENDA - CORRETTO (integer)
		ToProcessData.intermediateFiscalCode = 'A234567890123456'; //CODICE FISCALE DELL'INTERMEDIARIO - CORRETTO (fino a 16 caratteri alfanumerici)
		ToProcessData.intermediateCAFNumber = 1; //NUMERO DI ISCRIZIONE ALL'ALBO DEL C.A.F. - CORRETTO (integer)
		ToProcessData.intermediateContractDate = '01012018'; //DATA DELL'IMPEGNO - CORRETTO (DDMMYYYY)
		ToProcessData.intermediateSignature = 1; //FIRMA DELL'INTERMEDIARIO - CORRETTO (Signed 1, NotSigned 0)
		ToProcessData.companySignature = 1; //FIRMA DELL'AZIENDA - CORRETTO (Signed 1, NotSigned 0)
		ToProcessData.companySignatureDate = '01012018'; //DATA FIRMA DELL'AZIENDA  - CORRETTO (DDMMYYYY)
		ToProcessData.declarationPromise = 0; //IMPEGNO A TRASMETTERE IN VIA TELEMATICA LA DICHIARAZIONE - CORRETTO (0,1,2)
		ToProcessData.softwareProducerFiscalCode = '03405810049'; //IDENTIFICATIVO DEL PRODUTTORE DEL SOFTWARE (CODICE FISCALE) - CORRETTO (fino a 16 caratteri alfanumerici)

		// ToProcessDataFile = nlapiLoadFile(134);
		nlapiLogExecution('DEBUG', 'ToProcessData', JSON.stringify(ToProcessData));*/

	//#region -------------------> Manage ToProcessData Object
    var DeclarationData = {};

    DeclarationData.subsidiary = 0;
    if (ToProcessData.subsidiary) {
        DeclarationData.subsidiary = parseInt(ToProcessData.subsidiary, 10);
    }

    DeclarationData.sPeriod = 0;
    if (ToProcessData.period) {
        DeclarationData.sPeriod = parseInt(ToProcessData.period, 10);
    }

    DeclarationData.sYear = 0;
    if (ToProcessData.year) {
        DeclarationData.sYear = parseInt(ToProcessData.year, 10);
    }

    //TIPO FORNITORE
    DeclarationData.nDeclarationSenderType = 0;
    if (ToProcessData.declarationSenderType) {
        DeclarationData.nDeclarationSenderType = parseInt(ToProcessData.declarationSenderType, 10);
    }

    //TIPO DICHIARAZIONE
    DeclarationData.declarationType = 0;
    if (ToProcessData.declarationType) {
        DeclarationData.declarationType = parseInt(ToProcessData.declarationType, 10);
    }

    //PROTOCOLLO DELLA COMUNICAZIONE DA SOSTITUIRE O ANNULLARE
    DeclarationData.nCommunicationNumber = 0; //integer
    if (ToProcessData.communicationNumber) {
        DeclarationData.nCommunicationNumber = parseInt(ToProcessData.communicationNumber, 10);
    }

    //PROTOCOLLO DOCUMENTO DA SOSTITUIRE O DA ANNULLARE
    DeclarationData.nDocumentNumber = 0;   //integer
    if (ToProcessData.documentNumber) {
        DeclarationData.nDocumentNumber = parseInt(ToProcessData.documentNumber, 10);
    }

    //ANTICIPAZIONE
    DeclarationData.bAnticipation = 0;
    if (ToProcessData.anticipation) {
        DeclarationData.bAnticipation = parseInt(ToProcessData.anticipation, 10);
    }

    //RAPPRESENTANTE DELL'AZIENDA
    DeclarationData.representativeOfCompany = 0;
    if (ToProcessData.representativeOfCompany) {
        DeclarationData.representativeOfCompany = parseInt(ToProcessData.representativeOfCompany, 10);
    }

    //CODICE FISCALE DELL'INTERMEDIARIO
    DeclarationData.sIntermediateFiscalCode = '';
    if (ToProcessData.intermediateFiscalCode) {
        DeclarationData.sIntermediateFiscalCode = ToProcessData.intermediateFiscalCode;
    }

    //NUMERO DI ISCRIZIONE ALL'ALBO DEL C.A.F.
    DeclarationData.nIntermediateCAFNumber = 0; //integer
    if (ToProcessData.intermediateCAFNumber) {
        DeclarationData.nIntermediateCAFNumber = parseInt(ToProcessData.intermediateCAFNumber, 10);
    }

    //DATA DELL'IMPEGNO
    DeclarationData.oIntermediateContractDate = '';
    if (ToProcessData.intermediateContractDate) {
        DeclarationData.oIntermediateContractDate = ToProcessData.intermediateContractDate;
    }

    //FIRMA DELL'INTERMEDIARIO
    DeclarationData.bIntermediateSignature = 0;
    if (ToProcessData.intermediateSignature) {
        DeclarationData.bIntermediateSignature = parseInt(ToProcessData.intermediateSignature, 10);
    }

    //FIRMA DELL'AZIENDA
    DeclarationData.bCompanySignature = 0;
    if (ToProcessData.companySignature) {
        DeclarationData.bCompanySignature = parseInt(ToProcessData.companySignature, 10);
    }

    //DATA FIRMA DELL'AZIENDA
    DeclarationData.oCompanySignatureDate = '';
    if (ToProcessData.companySignatureDate) {
        DeclarationData.oCompanySignatureDate = ToProcessData.companySignatureDate;
    }

    //IMPEGNO A TRASMETTERE IN VIA TELEMATICA LA DICHIARAZIONE
    DeclarationData.nDeclarationPromise = 0;
    if (ToProcessData.declarationPromise) {
        DeclarationData.nDeclarationPromise = parseInt(ToProcessData.declarationPromise, 10);
    }

    //IDENTIFICATIVO DEL PRODUTTORE DEL SOFTWARE (CODICE FISCALE)
    DeclarationData.sSoftwareProducerFiscalCode = '';
    if (ToProcessData.softwareProducerFiscalCode) {
        DeclarationData.sSoftwareProducerFiscalCode = ToProcessData.softwareProducerFiscalCode;
    }


	DeclarationData.progressiveNumberOfModule = 1; // Field 3
	DeclarationData.bStandardDeclaration = (DeclarationData.declarationType == 1); // Field 9
	DeclarationData.bSubstituteDeclaration = (DeclarationData.declarationType == 3); // Field 10
	DeclarationData.bCancellationDeclaration = (DeclarationData.declarationType == 2); // Field 11
	DeclarationData.companyDataLastName = 1; // Field 12
	DeclarationData.companyDataFirstName = 1; // Field 13
	DeclarationData.companyDataCompanyName = 1; // Field 14
	DeclarationData.companyDataEmail = 1; // Field 15

	nlapiLogExecution('DEBUG', 'DeclarationData', JSON.stringify(DeclarationData));
	//#endregion

    var CURecordsFilters = [];
    CURecordsFilters.push(new nlobjSearchFilter('custrecord_il_cu_anno_cu', null, 'equalto', DeclarationData.sYear)); // year
    if (isOW) {
        CURecordsFilters.push(new nlobjSearchFilter('custrecord_il_cu_subsidiary', null, 'is', DeclarationData.subsidiary)); // SubsidiaryId
    }

	// CORE
	//FIXME: Split file
		var percipientiData = _getResults({
			ssid: 'customsearch_il_cu_daticertificazione_tx',
			filters: CURecordsFilters
		});
		nlapiLogExecution('AUDIT', 'GenerateFile percipientiData ', 'percipientiData: ' +JSON.stringify(percipientiData));
		var CUvendorIds = _.pluck(percipientiData, 'custrecord_il_cu_vendor');

		var VendorEsteri = {};
		var VendorCompanyNames = {};
		var VendorsAdditionalFields = _getResults({
			ssid: 'customsearch_il_cu_vendor_additional_dat',
			filters: [new nlobjSearchFilter('internalid', null, 'anyof', CUvendorIds)]
		});

		_.each(VendorsAdditionalFields, function(VendorAdditionalFields){
			var BillingCountry = VendorAdditionalFields.billcountry;
			var VendorId = VendorAdditionalFields.internalid;
			var VendorCompanyname = VendorAdditionalFields.companyname;
			var VendorcCodiceFiscale = VendorAdditionalFields.custentity_clu_il1;
			var VendorcCodiceFiscaleLR = VendorAdditionalFields.custentity_clu_il9;
			var BillCity = VendorAdditionalFields.billcity;
			var BillCountry = VendorAdditionalFields.billcountry;
			var BillAddress1 = VendorAdditionalFields.billaddress1;

			var BillingCountryIsNotITA = true;
			if (BillingCountry){
				if (BillingCountry == 'IT'){
					BillingCountryIsNotITA = false;
				}
			} else {
				BillingCountryIsNotITA = false;
			}

			if (BillingCountryIsNotITA){
				VendorEsteri[VendorId] = {};
				VendorEsteri[VendorId].billcountry = BillCountry;
				VendorEsteri[VendorId].billcity = BillCity;
				VendorEsteri[VendorId].billaddress1 = BillAddress1;
			}


			var InCodiceFiscaleThereIsACodiceFiscale = false;
			var MissingCodiceFiscaleField = false;

			if (VendorcCodiceFiscale){
				var VendorcCodiceFiscale_prime6lettere = VendorcCodiceFiscale.slice(0,6);
			} else {
				var VendorcCodiceFiscale_prime6lettere = VendorcCodiceFiscaleLR.slice(0,6);
			}

			if (VendorcCodiceFiscale_prime6lettere){
				InCodiceFiscaleThereIsACodiceFiscale = true;
				_.each(VendorcCodiceFiscale_prime6lettere, function(singolaLettera){
					if (!singolaLettera.match(/[a-z]/i)){
						InCodiceFiscaleThereIsACodiceFiscale = false;
					}
				});
			} else {
				MissingCodiceFiscaleField = true;
			}

			if (!InCodiceFiscaleThereIsACodiceFiscale){
                VendorCompanyNames[VendorId] = {};
				VendorCompanyNames[VendorId].MissingCodiceFiscaleField = MissingCodiceFiscaleField;
				VendorCompanyNames[VendorId].VendorCompanyname = VendorCompanyname;
			}

		});


    var subsidiaryRec;

    if(isOW){
        subsidiaryRec = nlapiLoadRecord('subsidiary', ToProcessData.subsidiary)
    }else{
        subsidiaryRec = nlapiLoadConfiguration("companyinformation");
    }
	var subsidiaryFiscalCode = subsidiaryRec.getFieldValue('custrecord_clu_il21');
	var subsidiaryCompanyName = subsidiaryRec.getFieldValue('legalname');
	var subsidiaryEmail = subsidiaryRec.getFieldValue('custrecord_clu_il_pec_email_company');
	var subsidiaryPhone = subsidiaryRec.getFieldValue('custrecord_clu_il31');
	var subsidiaryFax = subsidiaryRec.getFieldValue('fax');

	var subsidiaryCity = subsidiaryRec.getFieldValue('custrecord_clu_il_city');
	var subsidiaryAddress = subsidiaryRec.getFieldValue('custrecord_clu_il_address');
	var subsidiaryState = subsidiaryRec.getFieldValue('state');
	var subsidiaryZip = subsidiaryRec.getFieldValue('custrecord_clu_il_zip');

	var subsidiaryAtecoCode = subsidiaryRec.getFieldValue('custrecord_clu_il22');
	var subsidiaryHeadQuarterCode = subsidiaryRec.getFieldValue('custrecord_clu_il40');




	nlapiLogExecution('DEBUG', 'GenerateFile percipientiData ', 'percipientiData.length: ' + percipientiData.length);

	var maxPercipientiPerFile = 500; //LIMITE 3MB just changed 1000 to 500 - need to be fixed because the limit should be based on record numbers not on percipient numbers
    var i,j,percipientiData_chunks;
	var progressivoPercipiente = 0;
    for (i=0,j=percipientiData.length; i<j; i+=maxPercipientiPerFile) {
        percipientiData_chunks = percipientiData.slice(i,i+maxPercipientiPerFile);
	    progressivoPercipiente = 0;
	    nlapiLogExecution('DEBUG', 'GenerateFile percipientiData ', 'percipientiData_chunks.length: ' + percipientiData_chunks.length);
	    var TxtDeclarationData = {};

	    //#region -------------------> RECORD A

	    // RECORD A, DATI DI CHI PRESENTA LA COMUNICAZIONE (AD ESEMPIO, NOI COME PRODUTTORI DI SOFTWARE), FRONTESPIZIO DEL DOCUMENTO
	    TxtDeclarationData.recordA = {};
	    TxtDeclarationData.recordA.tipoRecord = 'A';
	    TxtDeclarationData.recordA.filler1 = '';
		TxtDeclarationData.recordA.codiceFornitura = 'CUR' + (DeclarationData.sYear+1).toString().substr(-2);        //_P.sPresentationModel
	    TxtDeclarationData.recordA.tipoFornitore = DeclarationData.nDeclarationSenderType;          //_P.oAdditionalData.nDeclarationSenderType
	    var cfFornitore = '';
	    if(DeclarationData.nDeclarationSenderType == 1){ // if tipo fornitore = contribuente
		    cfFornitore = subsidiaryFiscalCode.replace(/^IT+/g, '') ; // subsidiary fiscal code
	    }else{   // if tipo fornitore = caf o intermediario
		    cfFornitore = DeclarationData.sIntermediateFiscalCode.replace(/^IT+/g, '')  // fiscal code intermediario
	    }
	    TxtDeclarationData.recordA.CFfornitore = cfFornitore.replace(/^IT+/g, '') ;            //_L.oWhtData.oRepresentativeOfCompanyData.sFiscalCode;
	    TxtDeclarationData.recordA.filler2 = '';
	    TxtDeclarationData.recordA.filler3 = '';
	    TxtDeclarationData.recordA.filler4 = '';
	    TxtDeclarationData.recordA.campoUtente = '';            //VUOTO
	    TxtDeclarationData.recordA.filler5 = '';
	    TxtDeclarationData.recordA.servizioTelematico = '';     //VUOTO
	    TxtDeclarationData.recordA.filler6 = 'A';

	    var RecordA_Txt = _getRecordA(TxtDeclarationData.recordA);

	    //#endregion

	    //#region -------------------> RECORD B

	    //RECORD B
	    TxtDeclarationData.recordB = {};
	    TxtDeclarationData.recordB.tipoRecord = 'B'; //nLength: 1
	    TxtDeclarationData.recordB.codiceFiscaleSostitutoDImposta = subsidiaryFiscalCode.replace(/^IT+/g, '') ; //nLength: 16
	    TxtDeclarationData.recordB.progressivoModulo = '1'; //nLength: 8
	    TxtDeclarationData.recordB.filler1 = ''; //nLength: 1
	    TxtDeclarationData.recordB.filler2 = ''; //nLength: 8
	    TxtDeclarationData.recordB.filler3 = ''; //nLength: 25
	    TxtDeclarationData.recordB.spazioUtente= ''; //nLength: 14
	    TxtDeclarationData.recordB.codicefiscalePS= DeclarationData.sSoftwareProducerFiscalCode; //nLength: 16
	    TxtDeclarationData.recordB.filler4= ''; //nLength: 1
	    TxtDeclarationData.recordB.FCAnnullare= '0'; //nLength: 1   // 0 = False
	    TxtDeclarationData.recordB.FCSostituire= '0'; //nLength: 1  // 0 = False

	    TxtDeclarationData.recordB.cognome= ''; //nLength: 24
	    TxtDeclarationData.recordB.nome= ''; //nLength: 20
	    TxtDeclarationData.recordB.denominazione= subsidiaryCompanyName; //nLength: 60
		TxtDeclarationData.recordB.postaElettronica= subsidiaryEmail; //nLength: 100
		//FIXME: Controllare que i valori non siano vuoti
	    if(subsidiaryPhone){
		    TxtDeclarationData.recordB.telefono = subsidiaryPhone.replace(/\(|\)|-|\s/g,'');//nLength: 12
	    }else{
		    TxtDeclarationData.recordB.telefono = subsidiaryFax.replace(/\(|\)|-|\s/g,'');//nLength: 12
	    }
		TxtDeclarationData.recordB.eventiEccezionali= '0'; //nLength: 2

	    var idCompanyRepresentative = DeclarationData.representativeOfCompany;

	    if(idCompanyRepresentative) {
		    var companyRepresentativeRec = nlapiLoadRecord('othername', idCompanyRepresentative)
	    }

	    var companyRepresentativeFiscalCode = companyRepresentativeRec.getFieldValue('custentity_clu_il1');
	    var companyRepresentativePositionCode = companyRepresentativeRec.getFieldValue('custentity_clu_il19');
	    var companyRepresentativeLastName = companyRepresentativeRec.getFieldValue('custentity_clu_il7');
	    var companyRepresentativeFirstName = companyRepresentativeRec.getFieldValue('custentity_clu_il8');




		// var cfRappresentante = '';
		// //FIXME:
	    // if(DeclarationData.nDeclarationSenderType == 1){ // if tipo fornitore = contribuente
		//     cfRappresentante = companyRepresentativeFiscalCode; // subsidiary fiscal code
	    // }else{
		//     cfRappresentante = DeclarationData.sIntermediateFiscalCode // fiscal code intermediario
		// }
		cfRappresentante = companyRepresentativeFiscalCode;
	    TxtDeclarationData.recordB.CFrappresentante= cfRappresentante; //nLength: 16

	    TxtDeclarationData.recordB.CCrappresentante= companyRepresentativePositionCode; //nLength: 2
	    TxtDeclarationData.recordB.cognomeRappresentante= companyRepresentativeLastName; //nLength: 24
	    TxtDeclarationData.recordB.nomeRappresentante= companyRepresentativeFirstName; //nLength: 20

	    TxtDeclarationData.recordB.CFsocieta= ''; //nLength: 11  //DA SVUOTARE

	    TxtDeclarationData.recordB.filler5= ''; //nLength: 19
	    TxtDeclarationData.recordB.numcomunicazioni= percipientiData_chunks.length; //nLength: 8

	    TxtDeclarationData.recordB.casellaquadroCT= '0'; //nLength: 1


	    TxtDeclarationData.recordB.firma= DeclarationData.bCompanySignature; //nLength: 1
		TxtDeclarationData.recordB.CFintermediario= DeclarationData.sIntermediateFiscalCode; //nLength: 16
		nlapiLogExecution('AUDIT','TxtDeclarationData.recordB.CFintermediario',TxtDeclarationData.recordB.CFintermediario)
	    TxtDeclarationData.recordB.IMPtrasmissione= TxtDeclarationData.recordB.CFintermediario ? DeclarationData.nDeclarationPromise : '0'; //nLength: 1


	    var contractDate = DeclarationData.oIntermediateContractDate;
	    var contractDateObj = null;
	    if(contractDate){
		    contractDateObj = nlapiStringToDate(contractDate);
	    }
	    var formattedContractDate = '';
	    if(contractDateObj != null){
		    formattedContractDate = datetimeFormat({
			    oDate: contractDateObj,
			    sFormatString: 'DDMMYYYY'
		    });
	    }


	    TxtDeclarationData.recordB.dataIMP= TxtDeclarationData.recordB.CFintermediario ? formattedContractDate : '00000000'; //nLength: 8
	    TxtDeclarationData.recordB.firmaintermediario= DeclarationData.bIntermediateSignature; //nLength: 1
	    TxtDeclarationData.recordB.filler6= ''; //nLength: 1
	    TxtDeclarationData.recordB.filler7= ''; //nLength: 40
	    TxtDeclarationData.recordB.filler8= ''; //nLength: 2
	    TxtDeclarationData.recordB.filler9= ''; //nLength: 5
	    TxtDeclarationData.recordB.filler10= ''; //nLength: 35
	    TxtDeclarationData.recordB.filler11= ''; //nLength: 6
	    TxtDeclarationData.recordB.filler12= ''; //nLength: 3
	    TxtDeclarationData.recordB.filler13= ''; //nLength: 8
	    TxtDeclarationData.recordB.filler14= ''; //nLength: 1
	    TxtDeclarationData.recordB.filler15= ''; //nLength: 1305
	    TxtDeclarationData.recordB.spazioST= ''; //nLength: 20
	    TxtDeclarationData.recordB.filler16= ''; //nLength: 7
	    TxtDeclarationData.recordB.filler17= ''; //nLength: 3
	    TxtDeclarationData.recordB.filler18= ''; //nLength: 3
	    TxtDeclarationData.recordB.filler19= ''; //nLength: 1
	    TxtDeclarationData.recordB.filler20= ''; //nLength: 1
	    TxtDeclarationData.recordB.filler21= ''; //nLength: 1
	    TxtDeclarationData.recordB.filler22= ''; //nLength: 1
	    TxtDeclarationData.recordB.filler23= ''; //nLength: 1
	    TxtDeclarationData.recordB.filler24= ''; //nLength: 1
	    TxtDeclarationData.recordB.filler25= ''; //nLength: 15
	    TxtDeclarationData.recordB.filler26= 'A'; //nLength: 1
	    TxtDeclarationData.recordB.filler27 = ''; //nLength: 2

	    var RecordB_Txt = _getRecordB(TxtDeclarationData.recordB);

	    //#endregion

	    var CTX = nlapiGetContext();

	    var IdSessione = getRandString(10, '#');
	    nlapiLogExecution('DEBUG', 'GenerateFile ', 'IdSessione: ' + IdSessione);

		nlapiLogExecution('DEBUG', 'CreateCUFileRecord ', 'Going to create CUFileRecord');
		var nameRepresentative = companyRepresentativeLastName + ' ' + companyRepresentativeFirstName
	    var CURecordId = CreateCUFileRecord(IdSessione,DeclarationData.sYear,DeclarationData.subsidiary, DeclarationData, nameRepresentative);
	    nlapiLogExecution('DEBUG', 'GenerateFile ', 'CURecordId: ' + CURecordId);

	    nlapiLogExecution('DEBUG', 'GenerateFile ', 'Going to concatenate all Records');
	    var strTxtDeclaration = '';
	    strTxtDeclaration += RecordA_Txt;
	    strTxtDeclaration += RecordB_Txt;

	    nlapiLogExecution('DEBUG', 'GenerateFile Record Txt length', 'RecordA_Txt length: ' + RecordA_Txt.length);
	    nlapiLogExecution('DEBUG', 'GenerateFile Record Txt length', 'RecordB_Txt length: ' + RecordB_Txt.length);

	    if (RecordA_Txt.length != 1900){
		    nlapiLogExecution('ERROR', 'GenerateFile ', 'RecordA_Txt length: ' + RecordA_Txt.length);
	    }
	    if (RecordB_Txt.length != 1900){
		    nlapiLogExecution('ERROR', 'GenerateFile ', 'RecordB_Txt length: ' + RecordB_Txt.length);
	    }
	    var emailBody, emailSubject, isInError;

        _.each(percipientiData_chunks, function(percipientiData_chunk, index){
			
				nlapiSubmitField('customrecord_il_cu_certificazione_unica', percipientiData_chunk.id, 'custrecord_il_cu_declaration_record', CURecordId);  
				var usage = nlapiGetContext().getRemainingUsage();
				// If the script's remaining usage points are bellow 1,000 ...       
				if (usage < 1000) 
				{
					// ...yield the script
					var state = nlapiYieldScript();
					// Throw an error or log the yield results
					if (state.status == 'FAILURE'){
						throw "Failed to yield script";
					} else if (state.status == 'RESUME'){
						nlapiLogExecution('DEBUG','Resuming script');
					} else if ( state.status == 'SUCCESS' )
					{
						nlapiLogExecution("AUDIT", "yieldScript" ,"SUCCESS Resuming script because of " + state.reason+".  Size = "+ state.size);
					} 
				}
				
	            progressivoPercipiente = progressivoPercipiente + 1;
                // {
                // 	"custrecord_il_cu_addiz_comu_sospesa": "",
                // 	"custrecord_il_cu_addiz_comu_acconto": "",
                // 	"custrecord_il_cu_addiz_comu_imposta": "",
                // 	"custrecord_il_cu_addiz_reg_sospesa": "",
                // 	"custrecord_il_cu_addiz_reg_acconto": "",
                // 	"custrecord_il_cu_addiz_reg_imposta": "",
                // 	"custrecord_il_cu_altre_somme_non_rit": "4164.001",
                // 	"custrecord_il_cu_altri_contributi": "",
                // 	"custrecord_il_cu_amm_lordo_corrisposto": "12380.003",
                // 	"custrecord_il_cu_anno_cu": "2018",
                // 	"custrecord_il_cu_anticipazione": "F",
                // 	"custrecord_il_cu_isindividual_ial": "F",
                // 	"custrecord_il_cu_isindividual": "F",
                // 	"custrecord_il_cu_categoria": "",
                // 	"custrecord_il_cu_causale": "A",
                // 	"custrecord_il_cu_causale_vendor": "",
                // 	"custrecord_il_cu_codice": "7",
                // 	"custrecord_il_cu_codice_azienda": "",
                // 	"custrecord_il_cu_lr_fiscalcode": "",
                // 	"custrecord_il_cu_codice_fiscale_ente_pre": "",
                // 	"custrecord_il_cu_fiscalcode": "01154320186",
                // 	"custrecord_il_cu_lastname": "",
                // 	"custrecord_il_cu_lr_lastname": "",
                // 	"custrecord_il_contributi_dovuti": "",
                // 	"custrecord_il_cu_contr_prev_carico_perci": "",
                // 	"custrecord_il_cu_contr_prev_carico_eroga": "",
                // 	"custrecord_il_cu_contributi_versati": "",
                // 	"custrecord_il_cu_lr_dateofbirth": "",
                // 	"created": "4/3/2019 16:35",
                // 	"custrecord_il_cu_datidefinitivi": "T",
                // 	"custrecord_il_cu_denominazione_ente_prev": "",
                // 	"displaynametranslated": "",
                // 	"custrecord_il_cu_email": "grignani@citroen.it",
                // 	"custrecord_il_cu_errori": "",
                // 	"custrecord_il_cu_escludi_da_cu": "F",
                // 	"custrecord_il_cu_imponibile": "8216.002",
                // 	"custrecord_il_cu_imponibile_anni_prec": "",
                // 	"custrecord_il_cu_importo_altri_contribut": "",
                // 	"internalid": "5002",
                // 	"internalid_text": "5002",
                // 	"lastmodified": "5/3/2019 0:58",
                // 	"lastmodifiedby": "1843",
                // 	"lastmodifiedby_text": "Andrea Rivetti",
                // 	"custrecord_il_cu_lr_placeofbirth": "",
                // 	"custrecord_il_cu_firstname": "",
                // 	"custrecord_il_cu_lr_firstname": "",
                // 	"custrecord_il_cu_taxnumber": "",
                // 	"custrecord_il_cu_ritenute_aperte_prec": "",
                // 	"custrecord_il_cu_ritenute_rimborsate": "",
                // 	"custrecord_il_cu_ritenute_sospese": "",
                // 	"custrecord_il_cu_ritenute_acconto": "1643.20",
                // 	"custrecord_il_cu_ritenute_imposta": "",
                // 	"custrecord_il_cu_lr_gender": "",
                // 	"custrecord_il_cu_somme_non_rit_reg_conve": "",
                // 	"custrecord_il_cu_spese_rimborsate": ".00",
                // 	"custrecord_il_cu_subsidiary": "31",
                // 	"custrecord_il_cu_subsidiary_text": "HEADQUARTERS - UK : REGUS Spa",
                // 	"custrecord_il_cu_vendor": "1872",
                // 	"custrecord_il_cu_vendor_text": "Anna Colombo",
                // 	"recordType": "customrecord_il_cu_certificazione_unica",
                // 	"id": "5002"
                // }


				//#region -------------------> RECORD D

	            nlapiLogExecution('DEBUG', 'GenerateFile ', 'Going to populate Record D');
                TxtDeclarationData = {}
                TxtDeclarationData.tipoRecord = 'D'; //nLength: 1
				TxtDeclarationData.codiceFiscaleSostituto = subsidiaryFiscalCode.replace(/^IT+/g, '') ; //nLength: 16   //_L.oCompanyData.sFiscalCode
				TxtDeclarationData.progressivoModulo = '1'; //nLength: 8    //TODO! se non va bene usare "progressivoPercipiente"
				TxtDeclarationData.codiceFiscalePercipiente = percipientiData_chunk.custrecord_il_cu_fiscalcode.replace(/^IT+/g, '') ; //nLength: 16   //vendpor
				TxtDeclarationData.progressivoCert = percipientiData_chunk.id; //nLength: 5
				TxtDeclarationData.idInvio = ''; //nLength: 17  // Lasciare vuoti perché non gestiti
				TxtDeclarationData.progressivoServizioTel = ''; //nLength: 6   // Lasciare vuoti perché non gestiti
				TxtDeclarationData.spazioUtente = ''; //nLength: 14   // Lasciare vuoti perché non gestiti
				TxtDeclarationData.annullamentoSostituzione = ''; //nLength: 1   // Lasciare vuoti perché non gestiti
                TxtDeclarationData.filler1 = ''; //nLength: 4
				TxtDeclarationData.flagSingolaCert = '1'; //nLength: 1
                //TxtDeclarationData.campiNonPosizionali = ''; //nLength: 1800

				TxtDeclarationData.DA001001 = subsidiaryFiscalCode.replace(/^IT+/g, '') ; //nLength:            oFieldValue: _L.oCompanyData.sFiscalCode,
				TxtDeclarationData.DA001002 = subsidiaryCompanyName; //nLength:            oFieldValue: _L.sNameOrCompanyName,
				TxtDeclarationData.DA001003 = ''; //nLength:            oFieldValue: _L.oCompanyData.sFirstName,  //FABIO R. non gestire perché tutte Subsidiary che abbiamo sono company

				//TODO!! Verificare campi di indizzo - tutti Ial tranne state
				TxtDeclarationData.DA001004 = subsidiaryCity; //nLength:            oFieldValue: _L.oCompanyData.sCity,
				TxtDeclarationData.DA001005 = subsidiaryState; //nLength:            oFieldValue: _L.oCompanyData.sProvince,
				TxtDeclarationData.DA001006 = subsidiaryZip; //nLength:            oFieldValue: _L.oCompanyData.sZipCode,
				TxtDeclarationData.DA001007 = subsidiaryAddress; //nLength:            oFieldValue: _L.oCompanyData.sAddress,
				TxtDeclarationData.DA001008 = subsidiaryPhone.replace(/\(|\)|-|\s/g,''); //nLength:            oFieldValue: clu.proc.IL.WhtDeclaration.func.OnlyNumberFormat({sValue: _L.oCompanyData.sPhoneNumber}),
				TxtDeclarationData.DA001009 = subsidiaryEmail; //nLength:            oFieldValue:  _L.oCompanyData.sEmail,
				TxtDeclarationData.DA001010 = subsidiaryAtecoCode; //nLength:            oFieldValue: _L.oCompanyData.sATECOActivityCode,
				TxtDeclarationData.DA001011 = subsidiaryHeadQuarterCode; //nLength:            oFieldValue:  _L.oCompanyData.sCodeHeadquarters,
				//FIXME: 
				TxtDeclarationData.DA002001 = percipientiData_chunk.custrecord_il_cu_lr_fiscalcode.replace(/^IT+/g, '') ; //nLength:            oFieldValue:  _L.oHeader.sFiscalCode,


	            /*
	            *
				    VendorEsteri[VendorId].billcountry = billcountry;
				    VendorEsteri[VendorId].billcity = billcity;
				    VendorEsteri[VendorId].billaddress1 = billaddress1;
			        VendorCompanyNames[VendorId].MissingCodiceFiscaleField = MissingCodiceFiscaleField;
			        VendorCompanyNames[VendorId].VendorCompanyname = VendorCompanyname;
	            *
	            * */

	            var idVendor = percipientiData_chunk.custrecord_il_cu_vendor;
	            nlapiLogExecution('DEBUG', 'GenerateFile ', 'idVendor: ' + idVendor);
	            var companyNameOrlastName = '';


		        nlapiLogExecution('DEBUG', 'VendorCompanyNames ', 'VendorCompanyNames: ' + JSON.stringify(VendorCompanyNames));
	            if(typeof VendorCompanyNames[idVendor] != 'undefined'){
		            //  se true throw - else prendo companyname
                        companyNameOrlastName = VendorCompanyNames[idVendor].VendorCompanyname;

	            }else{
		            nlapiLogExecution('DEBUG', 'VendorCompanyNames ', 'percipientiData_chunk.custrecord_il_cu_lr_lastname: ' + percipientiData_chunk.custrecord_il_cu_lr_lastname);
		            companyNameOrlastName = percipientiData_chunk.custrecord_il_cu_lr_lastname;
	            }
		        nlapiLogExecution('DEBUG', 'VendorCompanyNames ', 'companyNameOrlastName: ' + companyNameOrlastName);

                TxtDeclarationData.DA002002 = companyNameOrlastName; //nLength:            oFieldValue:  _L.sEntityNameOrCompanyName,
				TxtDeclarationData.DA002003 = percipientiData_chunk.custrecord_il_cu_lr_firstname; //nLength:            oFieldValue:  _L.oHeader.sFirstName,
				TxtDeclarationData.DA002004 = percipientiData_chunk.custrecord_il_cu_lr_gender; //nLength:            oFieldValue:  _L.oHeader.sGender,
	            var dateBirth = percipientiData_chunk.custrecord_il_cu_lr_dateofbirth;
	            var dateBirthObj = null;
	            if(dateBirth){
		            dateBirthObj = nlapiStringToDate(dateBirth);
	            }
	            var formattedBirthDate = '';
	            if(dateBirthObj != null){
		            formattedBirthDate = datetimeFormat({
			            oDate: dateBirthObj,
			            sFormatString: 'DDMMYYYY'
		            });
	            }

				TxtDeclarationData.DA002005 = formattedBirthDate; //nLength:            oFieldValue: _L.oHeader.oDateOfBirth,  //TODO!! gestione data
				TxtDeclarationData.DA002006 = percipientiData_chunk.custrecord_il_cu_lr_placeofbirth; //nLength:            oFieldValue: _L.oHeader.sPlaceOfBirth,

		        var Provincia = '';
		        var Citta = percipientiData_chunk.custrecord_il_cu_lr_placeofbirth;

		        if (Citta){
			        if (typeof CittaUtilizzate_GrpByName[Citta.toLowerCase()] != 'undefined'){
				        Provincia = CittaUtilizzate_GrpByName[Citta.toLowerCase()].custrecord_clu_fw5_text
			        }
		        }

		        TxtDeclarationData.DA002007 = Provincia; //nLength:            oFieldValue: _L.oHeader.sProvinceOfBirth   //Non gestito e non obbligatorio - quindi lasciamo vuoto
                TxtDeclarationData.DA002008 = ''; //nLength:
                TxtDeclarationData.DA002009 = ''; //nLength:
                TxtDeclarationData.DA002010 = ''; //nLength:
                TxtDeclarationData.DA002020 = ''; //nLength:
                TxtDeclarationData.DA002021 = ''; //nLength:
                TxtDeclarationData.DA002022 = ''; //nLength:
                TxtDeclarationData.DA002023 = ''; //nLength:
                TxtDeclarationData.DA002024 = ''; //nLength:
                TxtDeclarationData.DA002025 = ''; //nLength:
                TxtDeclarationData.DA002026 = ''; //nLength:
                TxtDeclarationData.DA002027 = ''; //nLength:
                TxtDeclarationData.DA002030 = ''; //nLength:


	            var billCountry = '';
	            var billCity = '';
	            var billAddress = '';
	            var billFiscalCode = '';
				var billSchumacher = '';
				
	            if(typeof VendorEsteri[idVendor] != 'undefined' || percipientiData_chunk.custrecord_il_cu_country!= 'IT' ){
		            billCountry = percipientiData_chunk.custrecord_il_cu_codice_stato_estero;
		            billCity = percipientiData_chunk.custrecord_il_cu_city;
		            billAddress = percipientiData_chunk.custrecord_il_cu_address;
		            billFiscalCode = percipientiData_chunk.custrecord_il_cu_fiscalcode;
		            billSchumacher = percipientiData_chunk.custrecord_il_cu_no_resident_schumacker = 'T'? true : false;
				}
				
				nlapiLogExecution('AUDIT', 'GenerateFile ', 'country: '+searchCountryCode(percipientiData_chunk.custrecord_il_cu_country));
                TxtDeclarationData.DA002040 = billFiscalCode; //nLength:            oFieldValue: _L.sNoItalyFiscalCode
                TxtDeclarationData.DA002041 = billCity; //nLength:            oFieldValue: _L.sNoItalyCompanyCity,
                TxtDeclarationData.DA002042 = billAddress; //nLength:            oFieldValue: _L.sNoItalyCompanyAddress,
                TxtDeclarationData.DA002043 = billSchumacher; //TRUEFALSE//nLength:            oFieldValue: (_L.sNoItalyCompanyCountryCodeUICCode == ""? 0 : 1),
				TxtDeclarationData.DA002044 = billCountry; //nLength:            oFieldValue: _L.sNoItalyCompanyCountryCodeUICCode,

	            var signatureDate = DeclarationData.oCompanySignatureDate;
	            var signatureDateObj = null;
	            if(signatureDate){
		            signatureDateObj = nlapiStringToDate(signatureDate);
	            }
	            var formattedSignatureDate = '';
	            if(signatureDateObj != null){
		            formattedSignatureDate = datetimeFormat({
			            oDate: signatureDateObj,
			            sFormatString: 'DDMMYYYY'
		            });
	            }

				TxtDeclarationData.DA003001 = formattedSignatureDate; //nLength:            oFieldValue: _L.oAddData.oCompanySignatureDate,      //TODO obbligatorio
				TxtDeclarationData.DA003002 = DeclarationData.bCompanySignature==1; //TRUEFALSE //nLength:            oFieldValue: _L.oAddData.bCompanySignature,          //TODO obbligatorio
                TxtDeclarationData.filler3 = ''; //nLength: 8
                TxtDeclarationData.filler4 = ''; //nLength: 1
                TxtDeclarationData.filler5 = ''; //nLength: 2

				var RecordD_Txt = _getRecordD(TxtDeclarationData);

				//#endregion

				//#region -------------------> RECORD H

	            nlapiLogExecution('DEBUG', 'GenerateFile ', 'Going to populate Record H');
                //RECORD H
                TxtDeclarationData = {};
                TxtDeclarationData.tipoRecord = 'H'; //nLength: 1
				TxtDeclarationData.codiceFiscaleSostituto = subsidiaryFiscalCode.replace(/^IT+/g, '') ; //nLength: 16       _L.oCompanyData.sFiscalCode
				TxtDeclarationData.progressivoModulo = '1'; //nLength: 8             _L.nProgressiveNumber
				TxtDeclarationData.codiceFiscalePercipiente = percipientiData_chunk.custrecord_il_cu_fiscalcode.replace(/^IT+/g, '') ; //nLength: 16     _L.oHeader.sFiscalCode
				TxtDeclarationData.progressivoCert  = percipientiData_chunk.id; //nLength: 5              _P.nProgressiveCertification (numeric)
                TxtDeclarationData.filler1 = ''; //nLength: 17
                TxtDeclarationData.spazioUtente = ''; //nLength: 6
                TxtDeclarationData.filler2 = ''; //nLength: 14
                TxtDeclarationData.filler3 = ''; //nLength: 1
                TxtDeclarationData.filler4 = ''; //nLength: 4
                TxtDeclarationData.filler5 = ''; //nLength: 1
                //TxtDeclarationData.campiNonPosizionali = ''; //nLength: 1800

				TxtDeclarationData.AU001001 = percipientiData_chunk.custrecord_il_cu_causale; //nLength: 24     oFieldValue: _L.sTypeOfActivity
				TxtDeclarationData.AU001002 = percipientiData_chunk.custrecord_il_cu_anno_cu; //nLength: 24     oFieldValue: _L.sYear                           //TODO obbligatorio
				TxtDeclarationData.AU001003 = percipientiData_chunk.custrecord_il_cu_anticipazione == 'T'; //TRUEFALSE//nLength: 24     oFieldValue: _L.oAdditionalData.bAnticipation
				TxtDeclarationData.AU001004 = percipientiData_chunk.custrecord_il_cu_amm_lordo_corrisposto; //nLength: 24     oFieldValue: _L.oTypeOfActivity.nGrossAmount    //TODO obbligatorio
				TxtDeclarationData.AU001005 = percipientiData_chunk.custrecord_il_cu_somme_non_rit_reg_conve; //nLength: 24     oFieldValue: _L.oTypeOfActivity.nAmountNotSubjectWhtNotIT
				TxtDeclarationData.AU001006 = percipientiData_chunk.custrecord_il_cu_codice; //nLength: 24     oFieldValue: _L.oTypeOfActivity.nCode           //TODO obbligatorio
				TxtDeclarationData.AU001007 = percipientiData_chunk.custrecord_il_cu_altre_somme_non_rit; //nLength: 24     oFieldValue: _L.oTypeOfActivity.nAmountNotSubjectWhtIT
				TxtDeclarationData.AU001008 = percipientiData_chunk.custrecord_il_cu_imponibile; //nLength: 24     oFieldValue: _L.oTypeOfActivity.nBaseAmountSubjectToWht
				TxtDeclarationData.AU001009 = percipientiData_chunk.custrecord_il_cu_ritenute_acconto; //nLength: 24     oFieldValue: _L.oTypeOfActivity.nAmountWht,   solo se _L.oTypeOfActivity.nAmountWhtTitoloImp < 0
				TxtDeclarationData.AU001010 = percipientiData_chunk.custrecord_il_cu_ritenute_imposta; //nLength: 24     oFieldValue: _L.oTypeOfActivity.nAmountWhtTitoloImp  solo se  _L.oTypeOfActivity.nAmountWhtTitoloImp > 0
				TxtDeclarationData.AU001011 = percipientiData_chunk.custrecord_il_cu_ritenute_sospese; //nLength: 24     NON PRESENTE
				TxtDeclarationData.AU001012 = percipientiData_chunk.custrecord_il_cu_addiz_reg_acconto; //nLength: 24     NON PRESENTE
				TxtDeclarationData.AU001013 = percipientiData_chunk.custrecord_il_cu_addiz_reg_imposta; //nLength: 24     NON PRESENTE
				TxtDeclarationData.AU001014 = percipientiData_chunk.custrecord_il_cu_addiz_reg_sospesa; //nLength: 24     NON PRESENTE
				TxtDeclarationData.AU001015 = percipientiData_chunk.custrecord_il_cu_addiz_comu_acconto; //nLength: 24     NON PRESENTE
				TxtDeclarationData.AU001016 = percipientiData_chunk.custrecord_il_cu_addiz_comu_imposta; //nLength: 24     NON PRESENTE
				TxtDeclarationData.AU001017 = percipientiData_chunk.custrecord_il_cu_addiz_comu_sospesa; //nLength: 24     NON PRESENTE
				TxtDeclarationData.AU001018 = percipientiData_chunk.custrecord_il_cu_imponibile_anni_prec; //nLength: 24     NON PRESENTE
				TxtDeclarationData.AU001019 = percipientiData_chunk.custrecord_il_cu_ritenute_aperte_prec; //nLength: 24     NON PRESENTE
				TxtDeclarationData.AU001020 = percipientiData_chunk.custrecord_il_cu_spese_rimborsate; //nLength: 24     NON PRESENTE
				TxtDeclarationData.AU001021 = percipientiData_chunk.custrecord_il_cu_ritenute_rimborsate; //nLength: 24     NON PRESENTE
				TxtDeclarationData.AU001022 = percipientiData_chunk.custrecord_il_cu_somme_resti_net_riten_s; //nLength: 24     NON PRESENTE

				TxtDeclarationData.AU001029 = percipientiData_chunk.custrecord_il_cu_codice_fiscale_ente_pre; //nLength: 24     oFieldValue: _L.oTypeOfActivity.FC_InsuranceOffice,     //TODO obbligatorio
				TxtDeclarationData.AU001030 = percipientiData_chunk.custrecord_il_cu_denominazione_ente_prev; //nLength: 24     NON PRESENTE
				TxtDeclarationData.AU001032 = percipientiData_chunk.custrecord_il_cu_codice_azienda; //nLength: 24     NON PRESENTE
				TxtDeclarationData.AU001033 = percipientiData_chunk.custrecord_il_cu_categoria; //nLength: 24     NON PRESENTE
				TxtDeclarationData.AU001034 = percipientiData_chunk.custrecord_il_cu_contr_prev_carico_eroga; //nLength: 24     NON PRESENTE
				TxtDeclarationData.AU001035 = percipientiData_chunk.custrecord_il_cu_contr_prev_carico_perci; //nLength: 24     oFieldValue: _L.oTypeOfActivity.nAmountWhtContrPrev,
				TxtDeclarationData.AU001036 = percipientiData_chunk.custrecord_il_cu_altri_contributi == 'T'; //TRUEFALSE//nLength: 24     NON PRESENTE
				nlapiLogExecution('AUDIT', 'AU001036 ', 'AU001036: ' + percipientiData_chunk.custrecord_il_cu_altri_contributi);
				TxtDeclarationData.AU001037 = percipientiData_chunk.custrecord_il_cu_importo_altri_contribut; //nLength: 24     NON PRESENTE
				TxtDeclarationData.AU001038 = percipientiData_chunk.custrecord_il_contributi_dovuti; //nLength: 24     NON PRESENTE
				TxtDeclarationData.AU001039 = percipientiData_chunk.custrecord_il_cu_contributi_versati; //nLength: 24     NON PRESENTE

                TxtDeclarationData.filler6 = ''; //nLength: 8
                TxtDeclarationData.filler7 = ''; //nLength: 1
                TxtDeclarationData.filler8 = ''; //nLength: 2

				var RecordH_Txt = _getRecordH(TxtDeclarationData);

				//#endregio


				strTxtDeclaration += RecordD_Txt;
				strTxtDeclaration += RecordH_Txt;


	            nlapiLogExecution('DEBUG', 'GenerateFile ', 'RecordD_Txt length: ' + RecordD_Txt.length + ' - ' + (index +1) + ' / ' + percipientiData_chunks.length);
	            nlapiLogExecution('DEBUG', 'GenerateFile ', 'RecordH_Txt length: ' + RecordH_Txt.length + ' - ' + (index +1) + ' / ' + percipientiData_chunks.length);

	            if (RecordD_Txt.length != 1900){
		            nlapiLogExecution('ERROR', 'GenerateFile ', 'RecordD_Txt length: ' + RecordD_Txt.length + ' idVendor: ' + idVendor+ ' idVendor: ' + idVendor + ' companyNameOrlastName: ' + companyNameOrlastName);
	            }

	            if (RecordH_Txt.length != 1900){
		            nlapiLogExecution('ERROR', 'GenerateFile ', 'RecordH_Txt length: ' + RecordH_Txt.length + ' idVendor: ' + idVendor + ' idVendor: ' + idVendor + ' companyNameOrlastName: ' + companyNameOrlastName);
	            }
        });


	    nlapiLogExecution('DEBUG', 'GenerateFile ', 'Concatenated string length: ' + strTxtDeclaration.length);

	    //#region -------------------> RECORD Z

	    nlapiLogExecution('DEBUG', 'GenerateFile ', 'Going to populate Record Z');
	    //RECORD Z
	    TxtDeclarationData.recordZ = {};
	    TxtDeclarationData.recordZ.tipoRecord = 'Z'; //nLength: 1
	    TxtDeclarationData.recordZ.filler1 = ''; //nLength: 14
	    TxtDeclarationData.recordZ.numeroRecord_B = '1'; //nLength: 9
	    TxtDeclarationData.recordZ.numeroRecord_C = '0'; //nLength: 9
	    TxtDeclarationData.recordZ.numeroRecord_D = percipientiData_chunks.length; //nLength: 9
	    TxtDeclarationData.recordZ.numeroRecord_G = '0'; //nLength: 9
	    TxtDeclarationData.recordZ.numeroRecord_H = percipientiData_chunks.length; //nLength: 9
	    TxtDeclarationData.recordZ.numeroRecord_L = '0'; //nLength: 9
	    TxtDeclarationData.recordZ.filler2 = ''; //nLength: 9
	    TxtDeclarationData.recordZ.filler3 = ''; //nLength: 9
	    TxtDeclarationData.recordZ.filler4 = ''; //nLength: 1810
	    TxtDeclarationData.recordZ.filler5 = 'A'; //nLength: 1


	    var RecordZ_Txt = _getRecordZ(TxtDeclarationData.recordZ);

	    //#endregion

	    if (RecordZ_Txt.length != 1900){
		    nlapiLogExecution('ERROR', 'GenerateFile ', 'RecordZ_Txt length: ' + RecordZ_Txt.length);
	    }
	    strTxtDeclaration += RecordZ_Txt;


	    nlapiLogExecution('DEBUG', 'GenerateFile Record Txt length', 'RecordA_Txt length: ' + RecordA_Txt.length);


	    try {

		    var randString = getRandString(10, '#A');
		    var fileName = 'CUTxtFile_' + randString + '.txt';
		    nlapiLogExecution('DEBUG', 'GenerateFile ', 'fileName: ' + fileName);
			var context = nlapiGetContext();
			nlapiLogExecution('AUDIT', 'context.getRemainingUsage(): ', context.getRemainingUsage());
			strTxtDeclaration = stripAccents(strTxtDeclaration.toUpperCase());
		    var CUTxtFile = nlapiCreateFile(fileName, 'PLAINTEXT', strTxtDeclaration);
		    var idFolder = _getFolderIdOrCreateIt('[IL] CU Files Produced');
		    CUTxtFile.setFolder(idFolder);
		    var idFile = nlapiSubmitFile(CUTxtFile);

		    SetFilesuCURecord(CURecordId, idFile);

		    nlapiLogExecution('DEBUG', 'CUFileGeneration', 'Created CU Txt File with Id = ' + idFile + ' and name= ' + fileName);

		    var emailBody = "In allegato il file relativo alla certificazione UNICA";
		    var emailSubject = 'File certificazione unica per utente ' + CTX.getEmail() + ' - nome: ' + CTX.getName() + ' ID Subsidiary: ' + CTX.getSubsidiary() + ' - ambiente: ' + CTX.getCompany()

	    }catch(exc){
		    var emailBody = "Si è verificato un errore durante la creazione del file. Si prega di contattare l'assistenza. ERRORE: " + exc.toString();
		    var emailSubject = 'ERRORE Generazione File certificazione unica per utente ' + CTX.getEmail() + ' - nome: ' + CTX.getName() + ' ID Subsidiary: ' + CTX.getSubsidiary() + ' - ambiente: ' + CTX.getCompany()
		    isInError = true;

		    nlapiLogExecution('ERROR', 'CUFileGeneration', emailBody)
		}
		
		var authorId = getNotificationUser(isOW, ToProcessData.subsidiary);
		
	    if (SendEmailIsActive){

		    if (SendEmailToCustomer && ToProcessData.custpage_emailofcustomer){
			    nlapiSendEmail(authorId, ToProcessData.custpage_emailofcustomer, emailSubject, emailBody);
		    }

		    if (SendEmailToCLU && ToProcessData.custpage_emailofsupport){
			    nlapiSendEmail(authorId, ToProcessData.custpage_emailofsupport, emailSubject, emailBody);
		    }
	    }


    }


	nlapiLogExecution('DEBUG', 'result', JSON.stringify(DeclarationData));
};

var getNotificationUser = function(isOneWorld, subsidiaryId){
	var notificationUserId = -5;
	var newNotificationUserId;
	if(!isOneWorld || !subsidiaryId || typeof subsidiaryId == 'undefined'){
		var companyInformation = nlapiLoadConfiguration('companyinformation');
		newNotificationUserId =  companyInformation.getFieldValue('custrecord_il_notification_user');
	} else {
		var subsidiaryRecord = nlapiLoadRecord('subsidiary', subsidiaryId);
		newNotificationUserId =  subsidiaryRecord.getFieldValue('custrecord_il_notification_user');
		if(!newNotificationUserId){
			var companyInformation = nlapiLoadConfiguration('companyinformation');
			newNotificationUserId =  companyInformation.getFieldValue('custrecord_il_notification_user');
		}
	}
	return newNotificationUserId ? newNotificationUserId : notificationUserId;
}

var _getRecordA = function(TxtDeclarationData){

    var strTxtDeclaration = '';

    nlapiLogExecution('DEBUG', 'GenerateFile', 'Going to generate Record A txt');
	strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.tipoRecord, nLength: 1});// Field 1
	strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.filler1, nLength: 14, sValueAlign: 'right'});// Field 2
	strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.codiceFornitura, nLength: 5});// Field 3
	strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.tipoFornitore, nLength: 2, sFillerChar: '0'});
	strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.CFfornitore, nLength: 16, sValueAlign: 'right'});// Field 5
    nlapiLogExecution('DEBUG', 'GenerateFile record A CFfornitore', TxtDeclarationData.CFfornitore + ' L: ' + TxtDeclarationData.CFfornitore.length);
    var padded = stringPadding({sValue: TxtDeclarationData.CFfornitore, nLength: 16, sValueAlign: 'right'});
    nlapiLogExecution('DEBUG', 'GenerateFile record A CFfornitore padded','padded' + padded + ' L: ' + padded.length);

	strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.filler2, nLength: 483});// Field 6
	strTxtDeclaration += numericPadding({sValue: TxtDeclarationData.filler3, nLength: 4});// Field 7
	strTxtDeclaration += numericPadding({sValue: TxtDeclarationData.filler4, nLength: 4});// Field 8
	strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.campoUtente, nLength: 100});// Field 9
	strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.filler5, nLength: 1068});// Field 10
	strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.servizioTelematico, nLength: 200});// Field 11
	strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.filler6, nLength: 1});// Field 12

	//TODO!
	strTxtDeclaration += carriageReturn;

    return strTxtDeclaration
};

var _getRecordB = function(TxtDeclarationData){
    nlapiLogExecution('DEBUG', 'GenerateFile', 'Going to generate Record B txt');

    var strTxtDeclaration = '';
	var LunghezzaCorrente = 0;
    var campo = 1;
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.tipoRecord, nLength: 1}); //nLength: 1
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + strTxtDeclaration.length); campo++; LunghezzaCorrente = strTxtDeclaration.length;

    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.codiceFiscaleSostitutoDImposta, nLength: 16, sValueAlign: 'right' }); //nLength: 16
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;

    strTxtDeclaration += numericPadding({sValue: TxtDeclarationData.progressivoModulo, nLength: 8, sValueAlign: 'left',  sFillerChar: '0' }); //nLength: 8    NU
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;

	strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.filler1, nLength: 1}); //nLength: 1
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;

	strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.filler2, nLength: 8}); //nLength: 8
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;

	strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.filler3, nLength: 25}); //nLength: 25
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;

	strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.spazioUtente, nLength: 14, sValueAlign: 'right'}); //nLength: 14
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;

	strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.codicefiscalePS, nLength: 16, sValueAlign: 'right' }); //nLength: 16
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;

	strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.filler4, nLength: 1, sFillerChar: '0'}); //nLength: 1
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;

	strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.FCAnnullare, nLength: 1, sFillerChar: '0'}); //nLength: 1
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;

	strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.FCSostituire, nLength: 1}); //nLength: 1
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;
	//TODO:
	strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.cognome, nLength: 24}); //nLength: 24
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;
	//TODO:
	strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.nome, nLength: 20}); //nLength: 20
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;

	strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.denominazione, nLength: 60, sValueAlign: 'right' }); //nLength: 60
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;

	strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.postaElettronica, nLength: 100, sValueAlign: 'right' }); //nLength: 100
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;

	strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.telefono, nLength: 12, sValueAlign: 'right' }); //nLength: 12
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;

	strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.eventiEccezionali, nLength: 2, sFillerChar: ' '}); //nLength: 1
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;

	strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.CFrappresentante, nLength: 16, sValueAlign: 'right'}); //nLength: 16 // codice fiscale other name
    nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB CFrappresentante', 'CFrappresentante: ' +  TxtDeclarationData.CFrappresentante);
    nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB CFrappresentante', 'CFrappresentante (padding): ' +  stringPadding({sValue: TxtDeclarationData.CFrappresentante, nLength: 16}));

	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;

	strTxtDeclaration += numericPadding({sValue: TxtDeclarationData.CCrappresentante, nLength: 2, sFillerChar: '0',  sValueAlign: 'left'}); //nLength: 2     NU
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;

	strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.cognomeRappresentante, nLength: 24, sValueAlign: 'right'}); //nLength: 24
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;

	strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.nomeRappresentante, nLength: 20, sValueAlign: 'right'}); //nLength: 20
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;

	strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.CFsocieta, nLength: 11, sValueAlign: 'right', sFillerChar: '0' }); //nLength: 11
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;
    nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB CFintermediario', 'CFsocieta: ' +  TxtDeclarationData.CFsocieta);
    nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB CFintermediario', 'CFsocieta (padding): ' +  stringPadding({sValue: TxtDeclarationData.CFsocieta, nLength: 16}));


	strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.filler5, nLength: 18}); //nLength: 18
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;
    strTxtDeclaration += numericPadding({sValue: TxtDeclarationData.numcomunicazioni, nLength: 8, sFillerChar: '0', sValueAlign: 'left'}); //nLength: 8     NU
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.casellaquadroCT, nLength: 1, sFillerChar: '0'}); //nLength: 1
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.firma, nLength: 1, sFillerChar: '0'}); //nLength: 1
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.CFintermediario, nLength: 16, sValueAlign: 'right'}); //nLength: 16
    nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB CFintermediario', 'CFintermediario: ' +  TxtDeclarationData.CFintermediario);
    nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB CFintermediario', 'CFintermediario (padding): ' +  stringPadding({sValue: TxtDeclarationData.CFintermediario, nLength: 16}));

    nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.IMPtrasmissione, nLength: 1, sFillerChar: '0'}); //nLength: 1
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.dataIMP, nLength: 8, sFillerChar: '0'}); //nLength: 8
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'TxtDeclarationData.dataIMP: ' + TxtDeclarationData.dataIMP);
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.firmaintermediario, nLength: 1, sFillerChar: '0'}); //nLength: 1
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'TxtDeclarationData.firmaintermediario: ' + TxtDeclarationData.firmaintermediario);
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.filler6, nLength: 1}); //nLength: 1
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.filler7, nLength: 40}); //nLength: 40
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.filler8, nLength: 2}); //nLength: 2
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.filler9, nLength: 5}); //nLength: 5
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.filler10, nLength: 35}); //nLength: 35
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.filler11, nLength: 6}); //nLength: 6
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.filler12, nLength: 3}); //nLength: 3
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.filler13, nLength: 8}); //nLength: 8
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.filler14, nLength: 1}); //nLength: 1
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.filler15, nLength: 1305}); //nLength: 1305
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.spazioST, nLength: 20}); //nLength: 20
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.filler16, nLength: 7}); //nLength: 7
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.filler17, nLength: 3}); //nLength: 3
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.filler18, nLength: 3}); //nLength: 3
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.filler19, nLength: 1}); //nLength: 1
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.filler20, nLength: 1}); //nLength: 1
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.filler21, nLength: 1}); //nLength: 1
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.filler22, nLength: 1}); //nLength: 1
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.filler23, nLength: 1}); //nLength: 1
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.filler24, nLength: 1}); //nLength: 1
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.filler25, nLength: 15}); //nLength: 15
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.filler26, nLength: 1}); //nLength: 1
	nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeB', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + (strTxtDeclaration.length - LunghezzaCorrente)); campo++; LunghezzaCorrente = strTxtDeclaration.length;
	strTxtDeclaration += carriageReturn;
    return strTxtDeclaration;
};
 
var _getRecordD = function(TxtDeclarationData){
	nlapiLogExecution('DEBUG', 'GenerateFile', 'Going to generate Record D txt');
    //RECORD D
    var strTxtDeclaration = '';

    var LunghezzaCorrente = 0;
    var campo = 1;

	strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.tipoRecord , nLength: 1}); //nLength: 1
    nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeD', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + strTxtDeclaration.length); campo++; LunghezzaCorrente = strTxtDeclaration.length;

    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.codiceFiscaleSostituto , nLength: 16, sValueAlign: 'right'}); //nLength: 16   //_L.oCompanyData.sFiscalCode
    nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeD', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + strTxtDeclaration.length); campo++; LunghezzaCorrente = strTxtDeclaration.length;

    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.progressivoModulo , nLength: 8, sFillerChar: '0', sValueAlign: 'left'}); //nLength: 8    //
    nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeD', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + strTxtDeclaration.length); campo++; LunghezzaCorrente = strTxtDeclaration.length;


    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.codiceFiscalePercipiente , nLength: 16, sValueAlign: 'right'}); //nLength: 16   //vendpor
    nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeD', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + strTxtDeclaration.length); campo++; LunghezzaCorrente = strTxtDeclaration.length;


    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.progressivoCert , nLength: 5,  sFillerChar: '0', sValueAlign: 'left'}); //nLength: 5
    nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeD', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + strTxtDeclaration.length); campo++; LunghezzaCorrente = strTxtDeclaration.length;


    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.idInvio , nLength: 17, sFillerChar: '0', sValueAlign: 'left'}); //nLength: 17  // Lasciare vuoti perché non gestiti
    nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeD', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + strTxtDeclaration.length); campo++; LunghezzaCorrente = strTxtDeclaration.length;


    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.progressivoServizioTel , nLength: 6, sFillerChar: '0', sValueAlign: 'left'}); //nLength: 6   // Lasciare vuoti perché non gestiti
    nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeD', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + strTxtDeclaration.length); campo++; LunghezzaCorrente = strTxtDeclaration.length;


    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.spazioUtente , nLength: 14, sValueAlign: 'right'}); //nLength: 14   // Lasciare vuoti perché non gestiti
    nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeD', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + strTxtDeclaration.length); campo++; LunghezzaCorrente = strTxtDeclaration.length;


    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.annullamentoSostituzione , nLength: 1}); //nLength: 1   // Lasciare vuoti perché non gestiti
    nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeD', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + strTxtDeclaration.length); campo++; LunghezzaCorrente = strTxtDeclaration.length;

    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.filler1 , nLength: 4, sValueAlign: 'right'}); //nLength: 4
    nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeD', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + strTxtDeclaration.length); campo++; LunghezzaCorrente = strTxtDeclaration.length;

    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.flagSingolaCert , nLength: 1, sFillerChar: '0'}); //nLength: 1
    nlapiLogExecution('DEBUG', 'GenerateFile check lunghezzeD', 'strTxtDeclaration.length campo ' + campo.toString() + ' lunghezza' + strTxtDeclaration.length); campo++; LunghezzaCorrente = strTxtDeclaration.length;

	nlapiLogExecution('DEBUG', 'GenerateFile', 'Going to manage not positional fields for Record D txt');
	/************** PARTE NON POSIZIONALE INI  **************************************************/
	var sBodyRecord = '';
	var nFieldCounter = 0;
	var aBodyRecord = [];
	/********************************DA001001 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
		sFieldName: 'DA001001',
		sFieldType: 'CF',
		oFieldValue: TxtDeclarationData.DA001001,
		nFieldCounter: nFieldCounter,
		sBodyRecord: sBodyRecord
	});
	nFieldCounter = oBuildFieldResult.nFieldCounter;
	sBodyRecord = oBuildFieldResult.sBodyRecord;
	aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	/********************************DA001001 END************************************************/

	/********************************DA001002 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
		sFieldName: 'DA001002',
		sFieldType: 'AN',
		oFieldValue: TxtDeclarationData.DA001002,
		nFieldCounter: nFieldCounter,
		sBodyRecord: sBodyRecord
	});
	nFieldCounter = oBuildFieldResult.nFieldCounter;
	sBodyRecord = oBuildFieldResult.sBodyRecord;
	aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	/********************************DA001002 END************************************************/

	/********************************DA001003 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
		sFieldName: 'DA001003',
		sFieldType: 'AN',
		oFieldValue: TxtDeclarationData.DA001003,
		nFieldCounter: nFieldCounter,
		sBodyRecord: sBodyRecord
	});
	nFieldCounter = oBuildFieldResult.nFieldCounter;
	sBodyRecord = oBuildFieldResult.sBodyRecord;
	aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	/********************************DA001003 END************************************************/

	/********************************DA001004 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
		sFieldName: 'DA001004',
		sFieldType: 'AN',
		oFieldValue: TxtDeclarationData.DA001004,
		nFieldCounter: nFieldCounter,
		sBodyRecord: sBodyRecord
	});
	nFieldCounter = oBuildFieldResult.nFieldCounter;
	sBodyRecord = oBuildFieldResult.sBodyRecord;
	aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	/********************************DA001004 END************************************************/

	/********************************DA001005 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
		sFieldName: 'DA001005',
		sFieldType: 'PR',
		oFieldValue: TxtDeclarationData.DA001005,
		nFieldCounter: nFieldCounter,
		sBodyRecord: sBodyRecord
	});
	nFieldCounter = oBuildFieldResult.nFieldCounter;
	sBodyRecord = oBuildFieldResult.sBodyRecord;
	aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	/********************************DA001005 END************************************************/

	/********************************DA001006 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
		sFieldName: 'DA001006',
		sFieldType: 'AN',
		oFieldValue: TxtDeclarationData.DA001006,
		nFieldCounter: nFieldCounter,
		sBodyRecord: sBodyRecord
	});
	nFieldCounter = oBuildFieldResult.nFieldCounter;
	sBodyRecord = oBuildFieldResult.sBodyRecord;
	aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	/********************************DA001006 END************************************************/

	/********************************DA001007 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
		sFieldName: 'DA001007',
		sFieldType: 'AN',
		oFieldValue: TxtDeclarationData.DA001007,
		nFieldCounter: nFieldCounter,
		sBodyRecord: sBodyRecord
	});
	nFieldCounter = oBuildFieldResult.nFieldCounter;
	sBodyRecord = oBuildFieldResult.sBodyRecord;
	aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	/********************************DA001007 END************************************************/

	/********************************DA001008 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
		sFieldName: 'DA001008',
		sFieldType: 'AN',
		oFieldValue: TxtDeclarationData.DA001008,
		nFieldCounter: nFieldCounter,
		sBodyRecord: sBodyRecord
	});
	nFieldCounter = oBuildFieldResult.nFieldCounter;
	sBodyRecord = oBuildFieldResult.sBodyRecord;
	aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	/********************************DA001008 END************************************************/

	/********************************DA001009 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
		sFieldName: 'DA001009',
		sFieldType: 'AN',
		oFieldValue: TxtDeclarationData.DA001009,
		nFieldCounter: nFieldCounter,
		sBodyRecord: sBodyRecord
	});
	nFieldCounter = oBuildFieldResult.nFieldCounter;
	sBodyRecord = oBuildFieldResult.sBodyRecord;
	aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	/********************************DA001009 END************************************************/

	/********************************DA001010 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
		sFieldName: 'DA001010',
		sFieldType: 'AN',
		oFieldValue: TxtDeclarationData.DA001010,
		nFieldCounter: nFieldCounter,
		sBodyRecord: sBodyRecord
	});
	nFieldCounter = oBuildFieldResult.nFieldCounter;
	sBodyRecord = oBuildFieldResult.sBodyRecord;
	aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	/********************************DA001010 END************************************************/

	/********************************DA001011 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
		sFieldName: 'DA001011',
		sFieldType: 'AN',
		oFieldValue: TxtDeclarationData.DA001011,
		nFieldCounter: nFieldCounter,
		sBodyRecord: sBodyRecord
	});
	nFieldCounter = oBuildFieldResult.nFieldCounter;
	sBodyRecord = oBuildFieldResult.sBodyRecord;
	aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	/********************************DA001011 END************************************************/

	/********************************DA002001 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
		sFieldName: 'DA002001',
		sFieldType: 'CF',
		oFieldValue: TxtDeclarationData.DA002001,
		nFieldCounter: nFieldCounter,
		sBodyRecord: sBodyRecord
	});
	nFieldCounter = oBuildFieldResult.nFieldCounter;
	sBodyRecord = oBuildFieldResult.sBodyRecord;
	aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	/********************************DA002001 END************************************************/

	/********************************DA002002 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
		sFieldName: 'DA002002',
		sFieldType: 'AN',
		oFieldValue: TxtDeclarationData.DA002002,
		nFieldCounter: nFieldCounter,
		sBodyRecord: sBodyRecord
	});
	nFieldCounter = oBuildFieldResult.nFieldCounter;
	sBodyRecord = oBuildFieldResult.sBodyRecord;
	aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	/********************************DA002002 END************************************************/

	/********************************DA002003 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
		sFieldName: 'DA002003',
		sFieldType: 'AN',
		oFieldValue: TxtDeclarationData.DA002003,
		nFieldCounter: nFieldCounter,
		sBodyRecord: sBodyRecord
	});
	nFieldCounter = oBuildFieldResult.nFieldCounter;
	sBodyRecord = oBuildFieldResult.sBodyRecord;
	aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	/********************************DA002003 END************************************************/

	/********************************DA002004 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
		sFieldName: 'DA002004',
		sFieldType: 'AN',
		oFieldValue: TxtDeclarationData.DA002004,
		nFieldCounter: nFieldCounter,
		sBodyRecord: sBodyRecord
	});
	nFieldCounter = oBuildFieldResult.nFieldCounter;
	sBodyRecord = oBuildFieldResult.sBodyRecord;
	aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	/********************************DA002004 END************************************************/

	/********************************DA002005 INI************************************************/
	if(TxtDeclarationData.DA002005){
		var oBuildFieldResult = BuildNotPositionalField({
			sFieldName: 'DA002005',
			sFieldType: 'DT',
			oFieldValue: TxtDeclarationData.DA002005,
			nFieldCounter: nFieldCounter,
			sBodyRecord: sBodyRecord
		});
		nFieldCounter = oBuildFieldResult.nFieldCounter;
		sBodyRecord = oBuildFieldResult.sBodyRecord;
		aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	}
	/********************************DA002005 END************************************************/

	/********************************DA002006 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
		sFieldName: 'DA002006',
		sFieldType: 'AN',
		oFieldValue: TxtDeclarationData.DA002006,
		nFieldCounter: nFieldCounter,
		sBodyRecord: sBodyRecord
	});
	nFieldCounter = oBuildFieldResult.nFieldCounter;
	sBodyRecord = oBuildFieldResult.sBodyRecord;
	aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	/********************************DA002006 END************************************************/

	/********************************DA002007 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
		sFieldName: 'DA002007',
		sFieldType: 'PN',
		oFieldValue: TxtDeclarationData.DA002007,
		nFieldCounter: nFieldCounter,
		sBodyRecord: sBodyRecord
	});
	nFieldCounter = oBuildFieldResult.nFieldCounter;
	sBodyRecord = oBuildFieldResult.sBodyRecord;
	aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	/********************************DA002007 END************************************************/

	/********************************DA002008 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
		sFieldName: 'DA002008',
		sFieldType: 'AN',
		oFieldValue: TxtDeclarationData.DA002008,
		nFieldCounter: nFieldCounter,
		sBodyRecord: sBodyRecord
	});
	nFieldCounter = oBuildFieldResult.nFieldCounter;
	sBodyRecord = oBuildFieldResult.sBodyRecord;
	aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	/********************************DA002008 END************************************************/

	/********************************DA002009 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
		sFieldName: 'DA002009',
		sFieldType: 'N1',
		oFieldValue: TxtDeclarationData.DA002009,
		nFieldCounter: nFieldCounter,
		sBodyRecord: sBodyRecord
	});
	nFieldCounter = oBuildFieldResult.nFieldCounter;
	sBodyRecord = oBuildFieldResult.sBodyRecord;
	aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	/********************************DA002009 END************************************************/

	/********************************DA002010 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
		sFieldName: 'DA002010',
		sFieldType: 'N1',
		oFieldValue: TxtDeclarationData.DA002010,
		nFieldCounter: nFieldCounter,
		sBodyRecord: sBodyRecord
	});
	nFieldCounter = oBuildFieldResult.nFieldCounter;
	sBodyRecord = oBuildFieldResult.sBodyRecord;
	aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	/********************************DA002010 END************************************************/

	/********************************DA002040 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
		sFieldName: 'DA002040',
		sFieldType: 'AN',
		oFieldValue: TxtDeclarationData.DA002040,
		nFieldCounter: nFieldCounter,
		sBodyRecord: sBodyRecord
	});
	nFieldCounter = oBuildFieldResult.nFieldCounter;
	sBodyRecord = oBuildFieldResult.sBodyRecord;
	aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	/********************************DA002040 END************************************************/

	/********************************DA002041 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
		sFieldName: 'DA002041',
		sFieldType: 'AN',
		oFieldValue: TxtDeclarationData.DA002041,
		nFieldCounter: nFieldCounter,
		sBodyRecord: sBodyRecord
	});
	nFieldCounter = oBuildFieldResult.nFieldCounter;
	sBodyRecord = oBuildFieldResult.sBodyRecord;
	aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	/********************************DA002041 END************************************************/

	/********************************DA002042 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
		sFieldName: 'DA002042',
		sFieldType: 'AN',
		oFieldValue: TxtDeclarationData.DA002042,
		nFieldCounter: nFieldCounter,
		sBodyRecord: sBodyRecord
	});
	nFieldCounter = oBuildFieldResult.nFieldCounter;
	sBodyRecord = oBuildFieldResult.sBodyRecord;
	aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	/********************************DA002042 END************************************************/

	/********************************DA002043 INI************************************************/
	if(TxtDeclarationData.DA002043 && TxtDeclarationData.DA002043 != 0){
		var oBuildFieldResult = BuildNotPositionalField({
			sFieldName: 'DA002043',
			sFieldType: 'CB',
			oFieldValue: TxtDeclarationData.DA002043,
			nFieldCounter: nFieldCounter,
			sBodyRecord: sBodyRecord
		});
		nFieldCounter = oBuildFieldResult.nFieldCounter;
		sBodyRecord = oBuildFieldResult.sBodyRecord;
		aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	}
	/********************************DA002043 END************************************************/

	/********************************DA002044 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
		sFieldName: 'DA002044',
		sFieldType: 'N3',
		oFieldValue: TxtDeclarationData.DA002044,
		nFieldCounter: nFieldCounter,
		sBodyRecord: sBodyRecord
	});
	nFieldCounter = oBuildFieldResult.nFieldCounter;
	sBodyRecord = oBuildFieldResult.sBodyRecord;
	aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	/********************************DA002044 END************************************************/

	/********************************DA003001 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
		sFieldName: 'DA003001',
		sFieldType: 'DT',
		oFieldValue: TxtDeclarationData.DA003001,
		nFieldCounter: nFieldCounter,
		sBodyRecord: sBodyRecord
	});
	nFieldCounter = oBuildFieldResult.nFieldCounter;
	sBodyRecord = oBuildFieldResult.sBodyRecord;
	aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	/********************************DA003001 END************************************************/

	/********************************DA003002 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
		sFieldName: 'DA003002',
		sFieldType: 'CB',
		oFieldValue: TxtDeclarationData.DA003002,
		nFieldCounter: nFieldCounter,
		sBodyRecord: sBodyRecord
	});
	nFieldCounter = oBuildFieldResult.nFieldCounter;
	sBodyRecord = oBuildFieldResult.sBodyRecord;
	aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	/********************************DA003002 END************************************************/


	nlapiLogExecution('DEBUG', 'GenerateFile', 'Going to generate sBodyRecord for Record D txt');
	strTxtDeclaration += stringPadding({sValue: sBodyRecord, nLength: 1800, sValueAlign: 'right'});
	strTxtDeclaration += stringPadding({sValue: ' ', nLength: 8});// Field 1890
	strTxtDeclaration += stringPadding({sValue: 'A', nLength: 1});// Field 1898

	strTxtDeclaration += carriageReturn;

    return strTxtDeclaration;

};

var _getRecordH = function(TxtDeclarationData){
	nlapiLogExecution('DEBUG', 'GenerateFile', 'Going to generate Record H txt');
    //RECORD D
    var strTxtDeclaration = '';

    nlapiLogExecution('DEBUG', 'GenerateFile', 'Going to generate Record H txt');
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.tipoRecord, nLength: 1}); //nLength: 1
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.codiceFiscaleSostituto, nLength: 16, sValueAlign: 'right'}); //nLength: 16       _L.oCompanyData.sFiscalCode
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.progressivoModulo, nLength: 8, sValueAlign: 'left', sFillerChar: '0'}); //nLength: 8             _L.nProgressiveNumber
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.codiceFiscalePercipiente, nLength: 16, sValueAlign: 'right'}); //nLength: 16     _L.oHeader.sFiscalCode
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.progressivoCert , nLength: 5, sValueAlign: 'left', sFillerChar: '0'}); //nLength: 5              _P.nProgressiveCertification (numeric)
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.filler1, nLength: 17, sValueAlign: 'left', sFillerChar: '0'}); //nLength: 17
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.spazioUtente, nLength: 6, sValueAlign: 'left', sFillerChar: '0'}); //nLength: 6
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.filler2, nLength: 14, sValueAlign: 'right'}); //nLength: 14
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.filler3, nLength: 1}); //nLength: 1
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.filler4, nLength: 4, sValueAlign: 'right'}); //nLength: 4
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.filler5, nLength: 1, sFillerChar: '0'}); //nLength: 1

    nlapiLogExecution('DEBUG', 'GenerateFile', 'Going to manage not positional fields for Record H txt');
    /************** PARTE NON POSIZIONALE INI  **************************************************/
    var sBodyRecord = '';
    var nFieldCounter = 0;
    var aBodyRecord = [];
	/********************************AU001001 INI************************************************/
	var AU001001 = TxtDeclarationData.AU001001
    var oBuildFieldResult = BuildNotPositionalField({
        sFieldName: 'AU001001',
        sFieldType: 'AN',
		oFieldValue: TxtDeclarationData.AU001001,
        nFieldCounter: nFieldCounter,
        sBodyRecord: sBodyRecord
    });
    nFieldCounter = oBuildFieldResult.nFieldCounter;
    sBodyRecord = oBuildFieldResult.sBodyRecord;
    aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla

	nlapiLogExecution('DEBUG', 'AU001001', '##'+AU001001+'##');
	/********************************AU001001 END************************************************/

    /********************************AU001002 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
        sFieldName: 'AU001002',
        sFieldType: 'DA',
		oFieldValue: TxtDeclarationData.AU001002,
        nFieldCounter: nFieldCounter,
        sBodyRecord: sBodyRecord
    });
    nFieldCounter = oBuildFieldResult.nFieldCounter;
    sBodyRecord = oBuildFieldResult.sBodyRecord;
    aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
    /********************************AU001002 END************************************************/

	/********************************AU001003 INI************************************************/
	if(TxtDeclarationData.AU001003 && TxtDeclarationData.AU001003 != '0' ){
		var oBuildFieldResult = BuildNotPositionalField({
			sFieldName: 'AU001003',
			sFieldType: 'CB',
			oFieldValue: TxtDeclarationData.AU001003,
			nFieldCounter: nFieldCounter,
			sBodyRecord: sBodyRecord
		});
		nFieldCounter = oBuildFieldResult.nFieldCounter;
		sBodyRecord = oBuildFieldResult.sBodyRecord;
		aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	}
    /********************************AU001003 END************************************************/

    /********************************AU001004 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
        sFieldName: 'AU001004',
        sFieldType: 'VP',
		oFieldValue: TxtDeclarationData.AU001004,
        nFieldCounter: nFieldCounter,
        sBodyRecord: sBodyRecord
    });
    nFieldCounter = oBuildFieldResult.nFieldCounter;
    sBodyRecord = oBuildFieldResult.sBodyRecord;
    aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
    /********************************AU001004 END************************************************/

    /********************************AU001005 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
        sFieldName: 'AU001005',
        sFieldType: 'VP',
		oFieldValue: TxtDeclarationData.AU001005,
        nFieldCounter: nFieldCounter,
        sBodyRecord: sBodyRecord
    });
    nFieldCounter = oBuildFieldResult.nFieldCounter;
    sBodyRecord = oBuildFieldResult.sBodyRecord;
    aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
    /********************************AU001005 END************************************************/

	/********************************AU001006 INI************************************************/
	if(TxtDeclarationData.AU001007 && +TxtDeclarationData.AU001007>0){
		var oBuildFieldResult = BuildNotPositionalField({
			sFieldName: 'AU001006',
			sFieldType: 'NP',
			oFieldValue: TxtDeclarationData.AU001006,
			nFieldCounter: nFieldCounter,
			sBodyRecord: sBodyRecord
		});
		nFieldCounter = oBuildFieldResult.nFieldCounter;
		sBodyRecord = oBuildFieldResult.sBodyRecord;
		aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	}
	/********************************AU001006 END************************************************/

    /********************************AU001007 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
        sFieldName: 'AU001007',
        sFieldType: 'VP',
		oFieldValue: TxtDeclarationData.AU001007,
        nFieldCounter: nFieldCounter,
        sBodyRecord: sBodyRecord
    });
    nFieldCounter = oBuildFieldResult.nFieldCounter;
    sBodyRecord = oBuildFieldResult.sBodyRecord;
    aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
    /********************************AU001007 END************************************************/

    /********************************AU001008 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
        sFieldName: 'AU001008',
        sFieldType: 'VP',
		oFieldValue: TxtDeclarationData.AU001008,
        nFieldCounter: nFieldCounter,
        sBodyRecord: sBodyRecord
    });
    nFieldCounter = oBuildFieldResult.nFieldCounter;
    sBodyRecord = oBuildFieldResult.sBodyRecord;
    aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
    /********************************AU001008 END************************************************/

	/********************************AU001009 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
		sFieldName: 'AU001009',
		sFieldType: 'VP',
		oFieldValue: TxtDeclarationData.AU001009,
		nFieldCounter: nFieldCounter,
		sBodyRecord: sBodyRecord
	});
	nFieldCounter = oBuildFieldResult.nFieldCounter;
	sBodyRecord = oBuildFieldResult.sBodyRecord;
	aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	/********************************AU001009 END************************************************/

    /********************************AU001010 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
            sFieldName: 'AU001010',
            sFieldType: 'VP',
		oFieldValue: TxtDeclarationData.AU001010,
		nFieldCounter: nFieldCounter,
		sBodyRecord: sBodyRecord
	});
	nFieldCounter = oBuildFieldResult.nFieldCounter;
	sBodyRecord = oBuildFieldResult.sBodyRecord;
	aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	/********************************AU001010 END************************************************/

	/********************************AU001011 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
		sFieldName: 'AU001011',
		sFieldType: 'VP',
		oFieldValue: TxtDeclarationData.AU001011,
		nFieldCounter: nFieldCounter,
		sBodyRecord: sBodyRecord
	});
	nFieldCounter = oBuildFieldResult.nFieldCounter;
	sBodyRecord = oBuildFieldResult.sBodyRecord;
	aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	/********************************AU001011 END************************************************/

	/********************************AU001012 INI************************************************/
	if(AU001001=='N'){
		var oBuildFieldResult = BuildNotPositionalField({
			sFieldName: 'AU001012',
			sFieldType: 'VP',
			oFieldValue: TxtDeclarationData.AU001012,
			nFieldCounter: nFieldCounter,
			sBodyRecord: sBodyRecord
		});
		nFieldCounter = oBuildFieldResult.nFieldCounter;
		sBodyRecord = oBuildFieldResult.sBodyRecord;
		aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
    }
	/********************************AU001012 END************************************************/

	/********************************AU001013 INI************************************************/
	if(AU001001=='N'){	
		var oBuildFieldResult = BuildNotPositionalField({
			sFieldName: 'AU001013',
			sFieldType: 'VP',
			oFieldValue: TxtDeclarationData.AU001013,
			nFieldCounter: nFieldCounter,
			sBodyRecord: sBodyRecord
		});
		nFieldCounter = oBuildFieldResult.nFieldCounter;
		sBodyRecord = oBuildFieldResult.sBodyRecord;
		aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	}
	/********************************AU001013 END************************************************/

	/********************************AU001014 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
		sFieldName: 'AU001014',
		sFieldType: 'VP',
		oFieldValue: TxtDeclarationData.AU001014,
		nFieldCounter: nFieldCounter,
		sBodyRecord: sBodyRecord
	});
	nFieldCounter = oBuildFieldResult.nFieldCounter;
	sBodyRecord = oBuildFieldResult.sBodyRecord;
	aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	/********************************AU001014 END************************************************/

	/********************************AU001015 INI************************************************/
	if(AU001001=='N'){	
		var oBuildFieldResult = BuildNotPositionalField({
			sFieldName: 'AU001015',
			sFieldType: 'VP',
			oFieldValue: TxtDeclarationData.AU001015,
			nFieldCounter: nFieldCounter,
			sBodyRecord: sBodyRecord
		});
		nFieldCounter = oBuildFieldResult.nFieldCounter;
		sBodyRecord = oBuildFieldResult.sBodyRecord;
		aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	}
	/********************************AU001015 END************************************************/

	/********************************AU001016 INI************************************************/
	if(AU001001=='N'){	
		var oBuildFieldResult = BuildNotPositionalField({
			sFieldName: 'AU001016',
			sFieldType: 'VP',
			oFieldValue: TxtDeclarationData.AU001016,
			nFieldCounter: nFieldCounter,
			sBodyRecord: sBodyRecord
		});
		nFieldCounter = oBuildFieldResult.nFieldCounter;
		sBodyRecord = oBuildFieldResult.sBodyRecord;
		aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	}
	/********************************AU001016 END************************************************/

	/********************************AU001017 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
		sFieldName: 'AU001017',
		sFieldType: 'VP',
		oFieldValue: TxtDeclarationData.AU001017,
		nFieldCounter: nFieldCounter,
		sBodyRecord: sBodyRecord
	});
	nFieldCounter = oBuildFieldResult.nFieldCounter;
	sBodyRecord = oBuildFieldResult.sBodyRecord;
	aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	/********************************AU001017 END************************************************/

	/********************************AU001018 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
		sFieldName: 'AU001018',
		sFieldType: 'VP',
		oFieldValue: TxtDeclarationData.AU001018,
		nFieldCounter: nFieldCounter,
		sBodyRecord: sBodyRecord
	});
	nFieldCounter = oBuildFieldResult.nFieldCounter;
	sBodyRecord = oBuildFieldResult.sBodyRecord;
	aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	/********************************AU001018 END************************************************/

	/********************************AU001019 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
		sFieldName: 'AU001019',
		sFieldType: 'VP',
		oFieldValue: TxtDeclarationData.AU001019,
		nFieldCounter: nFieldCounter,
		sBodyRecord: sBodyRecord
	});
	nFieldCounter = oBuildFieldResult.nFieldCounter;
	sBodyRecord = oBuildFieldResult.sBodyRecord;
	aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	/********************************AU001019 END************************************************/

	/********************************AU001020 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
		sFieldName: 'AU001020',
		sFieldType: 'VP',
		oFieldValue: TxtDeclarationData.AU001020,
            nFieldCounter: nFieldCounter,
            sBodyRecord: sBodyRecord
        });
	nFieldCounter = oBuildFieldResult.nFieldCounter;
	sBodyRecord = oBuildFieldResult.sBodyRecord;
	aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	/********************************AU001020 END************************************************/

	/********************************AU001021 INI************************************************/
	if(AU001001=='X' || AU001001=='Y'){	
		var oBuildFieldResult = BuildNotPositionalField({
			sFieldName: 'AU001021',
				sFieldType: 'VP',
			oFieldValue: TxtDeclarationData.AU001021,
				nFieldCounter: nFieldCounter,
				sBodyRecord: sBodyRecord
			});
		nFieldCounter = oBuildFieldResult.nFieldCounter;
		sBodyRecord = oBuildFieldResult.sBodyRecord;
		aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	}
	/********************************AU001021 END************************************************/

	/********************************AU001022 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
		sFieldName: 'AU001022',
		sFieldType: 'VP',
		oFieldValue: TxtDeclarationData.AU001022,
		nFieldCounter: nFieldCounter,
		sBodyRecord: sBodyRecord
	});
	nFieldCounter = oBuildFieldResult.nFieldCounter;
	sBodyRecord = oBuildFieldResult.sBodyRecord;
	aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	/********************************AU001022 END************************************************/

    /********************************AU001029 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
        sFieldName: 'AU001029',
        sFieldType: 'AN',
		oFieldValue: TxtDeclarationData.AU001029,
        nFieldCounter: nFieldCounter,
        sBodyRecord: sBodyRecord
    });
    nFieldCounter = oBuildFieldResult.nFieldCounter;
    sBodyRecord = oBuildFieldResult.sBodyRecord;
    aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
    /********************************AU001029 END************************************************/

	/********************************AU001030 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
		sFieldName: 'AU001030',
		sFieldType: 'AN',
		oFieldValue: TxtDeclarationData.AU001030,
		nFieldCounter: nFieldCounter,
		sBodyRecord: sBodyRecord
	});
	nFieldCounter = oBuildFieldResult.nFieldCounter;
	sBodyRecord = oBuildFieldResult.sBodyRecord;
	aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	/********************************AU001030 END************************************************/

	/********************************AU001032 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
		sFieldName: 'AU001032',
		sFieldType: 'AN',
		oFieldValue: TxtDeclarationData.AU001032,
		nFieldCounter: nFieldCounter,
		sBodyRecord: sBodyRecord
	});
	nFieldCounter = oBuildFieldResult.nFieldCounter;
	sBodyRecord = oBuildFieldResult.sBodyRecord;
	aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	/********************************AU001032 END************************************************/

	/********************************AU001033 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
		sFieldName: 'AU001033',
		sFieldType: 'AN',
		oFieldValue: TxtDeclarationData.AU001033,
		nFieldCounter: nFieldCounter,
		sBodyRecord: sBodyRecord
	});
	nFieldCounter = oBuildFieldResult.nFieldCounter;
	sBodyRecord = oBuildFieldResult.sBodyRecord;
	aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	/********************************AU001033 END************************************************/

	/********************************AU001034 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
		sFieldName: 'AU001034',
		sFieldType: 'VN',
		oFieldValue: TxtDeclarationData.AU001034,
		nFieldCounter: nFieldCounter,
		sBodyRecord: sBodyRecord
	});
	nFieldCounter = oBuildFieldResult.nFieldCounter;
	sBodyRecord = oBuildFieldResult.sBodyRecord;
	aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	/********************************AU001034 END************************************************/

    /********************************AU001035 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
        sFieldName: 'AU001035',
        sFieldType: 'VN',
		oFieldValue: TxtDeclarationData.AU001035,
        nFieldCounter: nFieldCounter,
        sBodyRecord: sBodyRecord
    });
    nFieldCounter = oBuildFieldResult.nFieldCounter;
    sBodyRecord = oBuildFieldResult.sBodyRecord;
    aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
    /********************************AU001035 END************************************************/

	/********************************AU001036 INI************************************************/
	if(TxtDeclarationData.AU001036 && TxtDeclarationData.AU001036 != '0' ){
		var oBuildFieldResult = BuildNotPositionalField({
			sFieldName: 'AU001036',
			sFieldType: 'CB',
			oFieldValue: TxtDeclarationData.AU001036,
			nFieldCounter: nFieldCounter,
			sBodyRecord: sBodyRecord
		});
		nFieldCounter = oBuildFieldResult.nFieldCounter;
		sBodyRecord = oBuildFieldResult.sBodyRecord;
		aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	}
	/********************************AU001036 END************************************************/

	/********************************AU001037 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
		sFieldName: 'AU001037',
		sFieldType: 'VN',
		oFieldValue: TxtDeclarationData.AU001037,
		nFieldCounter: nFieldCounter,
		sBodyRecord: sBodyRecord
	});
	nFieldCounter = oBuildFieldResult.nFieldCounter;
	sBodyRecord = oBuildFieldResult.sBodyRecord;
	aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	/********************************AU001037 END************************************************/

	/********************************AU001038 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
		sFieldName: 'AU001038',
		sFieldType: 'VN',
		oFieldValue: TxtDeclarationData.AU001038,
		nFieldCounter: nFieldCounter,
		sBodyRecord: sBodyRecord
	});
	nFieldCounter = oBuildFieldResult.nFieldCounter;
	sBodyRecord = oBuildFieldResult.sBodyRecord;
	aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	/********************************AU001038 END************************************************/

	/********************************AU001039 INI************************************************/
	var oBuildFieldResult = BuildNotPositionalField({
		sFieldName: 'AU001039',
		sFieldType: 'VN',
		oFieldValue: TxtDeclarationData.AU001039,
		nFieldCounter: nFieldCounter,
		sBodyRecord: sBodyRecord
	});
	nFieldCounter = oBuildFieldResult.nFieldCounter;
	sBodyRecord = oBuildFieldResult.sBodyRecord;
	aBodyRecord.concat(oBuildFieldResult.aBodyRecord);//Se dopo aver creato il nuovo campo non sono andato acapo in una nuova riga questo concat non fara' nulla
	/********************************AU001039 END************************************************/

    nlapiLogExecution('DEBUG', 'GenerateFile', 'Going to generate sBodyRecord for Record H txt');
    strTxtDeclaration += stringPadding({sValue: sBodyRecord, nLength: 1800, sValueAlign: 'right'});
    strTxtDeclaration += stringPadding({sValue: ' ', nLength: 8});// Field 1890
    strTxtDeclaration += stringPadding({sValue: 'A', nLength: 1});// Field 1898
	strTxtDeclaration += carriageReturn;

    return strTxtDeclaration;

};

var _getRecordZ = function(TxtDeclarationData){
	nlapiLogExecution('DEBUG', 'GenerateFile', 'Going to generate Record Z txt');

    var strTxtDeclaration = '';

    nlapiLogExecution('DEBUG', 'GenerateFile', 'Going to generate Record Z txt');
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.tipoRecord , nLength: 1}); //nLength: 1
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.filler1 , nLength: 14}); //nLength: 14
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.numeroRecord_B , nLength: 9, sFillerChar: '0', sValueAlign: 'left'}); //nLength: 9
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.numeroRecord_C , nLength: 9, sFillerChar: '0', sValueAlign: 'left'}); //nLength: 9
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.numeroRecord_D , nLength: 9, sFillerChar: '0', sValueAlign: 'left'}); //nLength: 9
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.numeroRecord_G , nLength: 9, sFillerChar: '0', sValueAlign: 'left'}); //nLength: 9
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.numeroRecord_H , nLength: 9, sFillerChar: '0', sValueAlign: 'left'}); //nLength: 9
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.numeroRecord_L , nLength: 9, sFillerChar: '0', sValueAlign: 'left'}); //nLength: 9
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.filler2 , nLength: 9}); //nLength: 9
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.filler3 , nLength: 9}); //nLength: 9
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.filler4 , nLength: 1810}); //nLength: 1810
    strTxtDeclaration += stringPadding({sValue: TxtDeclarationData.filler5 , nLength: 1}); //nLength: 1
	strTxtDeclaration += carriageReturn;
    return strTxtDeclaration;

};
// OTHERFUNC
var searchCountryCode = function(nsCountry) {
    var countryCodeSearch = nlapiCreateSearch(
        'customrecord_clu_fw10',
        [
            ["custrecord_clu_fw10_2", "is", nsCountry]
        ],
        [
            new nlobjSearchColumn("custrecord_clu_fw10_4")
        ]);
    resultSet = countryCodeSearch.runSearch();
    resultSearch = resultSet.getResults(0, 1);
    var countryCode;
    resultSearch.forEach(function (el) {
        countryCode = el.getValue('custrecord_clu_fw10_4');
        return false;
    });

    return countryCode;
}

var datetimeFormat = function(obj) {
	var oDate = '';
	if(obj.oDate){
		oDate = obj.oDate;
	}
	var sFormatString = '';
	if(obj.sFormatString){
		sFormatString = obj.sFormatString;
	}

	if(oDate == null || oDate == '[object Object]' || oDate == ''){
		return '00000000';
	}
	return format({oDate:oDate, sFormatString: sFormatString});
};

var format = function(obj) {
	var oDate = '';
	if(obj.oDate){
		oDate = obj.oDate;
	}
	var sFormatString = '';
	if(obj.sFormatString){
		sFormatString = obj.sFormatString;
	}

	var sDateFormatted = '';
	var nAnno = oDate.getFullYear();
	var nMese = oDate.getMonth() + 1;
	var nGiorno = oDate.getDate();
	var nOre = oDate.getHours();
	var nMinuti = oDate.getMinutes();
	var nSecondi = oDate.getSeconds();
	var nMillisecondi = oDate.getMilliseconds();
	switch (sFormatString)
	{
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
			throw 'format - Valore parametro sFormatString="' + sFormatString + '" non valido.';
			break;
	}

	return sDateFormatted;
}

var CreateCUFileRecord = function(IdSessione, anno, subsidiary, declarationJson, nameRepresentative){

	if (!isOW){
		subsidiary = 1;
	}

	var CuFileRecord = nlapiCreateRecord('customrecord_il_cu_cert_unica_f');
	CuFileRecord.setFieldValue('custrecord_il_cu_cert_unica_f_id',IdSessione);
	CuFileRecord.setFieldValue('custrecord_il_cu_cert_unica_f_anno',anno);
	CuFileRecord.setFieldValue('custrecord_il_cu_cert_unica_f_sub',subsidiary);
	CuFileRecord.setFieldValue('custrecord_il_cu_cert_unica_f_rapprename',nameRepresentative);
	CuFileRecord.setFieldValue('custrecord_il_cu_cert_unica_f_dtaimpegno',nlapiStringToDate(declarationJson.oIntermediateContractDate));
	CuFileRecord.setFieldValue('custrecord_il_cu_cert_unica_f_json',JSON.stringify(declarationJson));

	var CFileRecordId = nlapiSubmitRecord(CuFileRecord);

	return CFileRecordId;
	//
};

var SetFilesuCURecord = function(RecordId,fileId){

	var CuFileRecord = nlapiLoadRecord('customrecord_il_cu_cert_unica_f', RecordId);
	CuFileRecord.setFieldValue('custrecord_il_cu_cert_unica_f_nomefile',fileId);

	var RecordId = nlapiSubmitRecord(CuFileRecord);

	return RecordId;
};

var _getFolderIdOrCreateIt = function (folderName) {
	var filters = [];
	filters.push(new nlobjSearchFilter('name', null, 'contains', folderName));

	var columns = [];
	columns.push(new nlobjSearchColumn('internalid'));

	var FolderSrch = nlapiSearchRecord('folder', null, filters, columns);

	if (FolderSrch) {
		nlapiLogExecution('DEBUG', '_getFolderIdOrCreateIt', 'FolderSrch.length: '+FolderSrch.length);
		if (FolderSrch.length == 1) {
			return FolderSrch[0].getId();
		} else {
			return 0;
		}
	} else {
		var folder = nlapiCreateRecord('folder');
		folder.setFieldValue('parent', -15); // sotto la cartella Fatture Elettroniche che è sotto SuiteScript
		folder.setFieldValue('name', folderName);
		var tranFolderId = nlapiSubmitRecord(folder);
		nlapiLogExecution('DEBUG', '_getFolderIdOrCreateIt', 'Folder with name : '+folderName + ' created. Id: ' + tranFolderId);
		return tranFolderId;
	}
};

var getRandString = function (length, chars) {
	var mask = '';
	if (chars.indexOf('a') > -1) mask += 'abcdefghijklmnopqrstuvwxyz';
	if (chars.indexOf('A') > -1) mask += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
	if (chars.indexOf('#') > -1) mask += '0123456789';
	if (chars.indexOf('!') > -1) mask += '~`!@#$%^&*()_+-={}[]:";\'<>?,./|\\';
	var result = '';
	for (var i = length; i > 0; --i) result += mask[Math.round(Math.random() * (mask.length - 1))];
	return result;
};

var stringPadding = function (obj) {
	var strLength = 0;
	if (obj.nLength) {
		strLength = parseInt(obj.nLength, 10);
	}

	var strValue = '';
	if (obj.sValue) {
		strValue = obj.sValue;
	}

	var strAlign = 'left';
	if (obj.sValueAlign) {
		strAlign = obj.sValueAlign;
	}

	var fillerChar = ' ';
	if (obj.sFillerChar) {
		fillerChar = obj.sFillerChar;
	}

	// Converte il valore da paddare in stringa
	strValue = '' + strValue;

	strLength = strLength - strValue.length;

	// Genera la stringa di padding
	var sRet = '';
	for (var i = 0; i < strLength; i++) {
		sRet += fillerChar;
	}

	// Convatena il valore da paddare alla stringa di padding in base all'allineamento indicato
	switch (strAlign) {
		case 'left':
			sRet = sRet + strValue;
			break;

		case 'right':
			sRet = strValue + sRet;
			break;

	}

	return sRet;
}

var numericPadding = function (obj) {//{sValue: '1', nLength: 4}
	var strLength = 0;
	if (obj.nLength) {
		strLength = obj.nLength;
	}

	var fillerChar = ' ';
	if (obj.sFillerChar) {
		fillerChar = obj.sFillerChar;
	}

	var strValue = 0;
	if (obj.sValue) {
		strValue = obj.sValue;
	}

	var strAlign = 'right';
	if (obj.sValueAlign) {
		strAlign = obj.sValueAlign;
	}

	return stringPadding({
		nLength: strLength,
		sValue: strValue,
		sValueAlign: strAlign,
		sFillerChar: fillerChar
	})
};

var booleanFormat = function(obj) {
	var bValue = obj.bValue;
	var sFormatString = obj.sFormatString;

	var sReturnValue= '';
	switch (sFormatString) {
		case '1/0':
			sReturnValue = '0';
			if (bValue) {
				sReturnValue = '1';
			}
			break;
		case 'Y/N':
			sReturnValue = 'N';
			if (bValue) {
				sReturnValue = 'Y';
			}
			break;
		case 'T/F':
			sReturnValue = 'F';
			if (bValue) {
				sReturnValue = 'T';
			}
			break;
	}
	return sReturnValue;
};

var isEmptyString = function(p_sString) {
	if (p_sString === null || p_sString === '')
	{
		return true;
	}
	else
	{
		return false;
	}
}

var _arrotondaNumero = function (params) {
	var number = params.number;
	var decimali = params.decimali || 2;

	var potenza10 = 1;
	for (var i = 0; i < decimali; i++) {
		potenza10 *= 10;
	}

	var numberShifted = Math.round(number * potenza10);

	return numberShifted / potenza10;
};

formatNumber = function (params) {
	var number = params.nNumber;         // numero da formattare
	var sepDecimale = params.sSepDecimale || ',';           // separatore decimale
	var sepMigliaia = params.sSepMigliaia || '';           // separatore delle migliaia
	var decimali = params.nDecimali || 2;             // numero di cifre decimali
	var bArrotonda = params.bArrotonda || true;           // se vale true, il numero viene arrotondato, altrimenti troncato

	if (bArrotonda) {
		number = _arrotondaNumero({
			number: number,
			decimali: decimali
		});
	}

	// ----------------------------
	number = '' + parseFloat(number);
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
	if (sepMigliaia != '') {
		var regexp = /(\d+)(\d{3})/;
		while (regexp.test(parteIntera)) {
			parteIntera = parteIntera.replace(regexp, '$1' + sepMigliaia + '$2');
		}
	}
	// ----------------------------
	return parteIntera + parteDecimale;
};

var left = function (obj) {
	var string = '';
	if (obj.sString) {
		string = obj.sString;
	}

	var nChars = 0;
	if (obj.nChars) {
		nChars = obj.nChars;
	}


	if (nChars <= 0)
		return '';
	else if (nChars > string.length)
		return string;
	else
		return string.substring(0, nChars);
}

var SplitField = function (obj) {

	var fieldValue = '';
	if (obj.sFieldValue) {
		fieldValue = obj.sFieldValue;
	}

	var aFirstElement = [left({sString: fieldValue, nChars: 16})];
	if (fieldValue.length > 16) {
		var sTmpStr = fieldValue.substring(16);
		var aNextElements = sTmpStr.match(/.{1,15}/g);//the chunks have to have length 15 because we need to add '+' before
		var aFirstElement = aFirstElement.concat(aNextElements);
	}
	return aFirstElement;
};



var BuildNotPositionalField = function(obj) {
	var sFieldName = obj.sFieldName;
	var sFieldType = obj.sFieldType;
	var oFieldValue = obj.oFieldValue;
	var nFieldCounter = obj.nFieldCounter;
	var sBodyRecord = obj.sBodyRecord;
	var sVerboseDebug_UIDCaller = obj.sVerboseDebug_UIDCaller;
	var bSkipIsEmpty = obj.bSkipIsEmpty?obj.bSkipIsEmpty:true;

	var oReturnValue = {
		nFieldCounter: nFieldCounter,
		aBodyRecord: [],//Array di porzioni Body di campi non posizionali
		sBodyRecord: sBodyRecord
	};

	var nMaxNumNoPosFields = 75; //Numero massimo di campi sequenziali per ogni record. La somma dei 75 campi corrisponde a 1800 caratteri

	// Controllo sempre prima se con il campo precedente ero arrivato al massimo dei campi disponibili per un singolo record
	if (oReturnValue.nFieldCounter >= nMaxNumNoPosFields) {
		oReturnValue.aBodyRecord.push(oReturnValue.sBodyRecord );
		oReturnValue.sBodyRecord = '';
		oReturnValue.nFieldCounter = 0;
	}

	switch (sFieldType)
	{
		case 'CB':
			//N.B. Se la casella non e' barrata il campo non deve essere inserito nel record
			// if(oFieldValue == true) { Tolto perche il programma di controllo richiede
			if (oFieldValue == null || typeof(oFieldValue) == 'undefined')
			{
				oFieldValue = false;
			}
			oReturnValue.sBodyRecord += sFieldName + numericPadding({
				sValue: booleanFormat({
					bValue: oFieldValue,
					sFormatString: '1/0'
				}),
				nLength: 16,
				sFillerChar: ' ',
				sValueAlign: 'left'
			});
			oReturnValue.nFieldCounter++;
			// }
			break;
		case 'CF':
		case 'PI':
		case 'PN':
		case 'PR':
		case 'PE':
			if(( bSkipIsEmpty && isEmptyString(oFieldValue))== false)
			{
				oFieldValue = '' + oFieldValue;
				oReturnValue.sBodyRecord += sFieldName + stringPadding({
					sValue: oFieldValue.toUpperCase(),
					nLength: 16,
					sValueAlign: 'right'
				});
				oReturnValue.nFieldCounter++;
			}
			break;
		case 'DA':
			if(!( bSkipIsEmpty && isEmptyString(oFieldValue)))
			{
				oFieldValue = '' + oFieldValue;
				oReturnValue.sBodyRecord += sFieldName + stringPadding({
					sValue: oFieldValue.toUpperCase(),
					nLength: 16,
					sValueAlign: 'left'
				});
				oReturnValue.nFieldCounter++;
			}
			break;
		case 'DT':
			if(( bSkipIsEmpty && parseInt(oFieldValue, 10)== 0)== false)
			{
				oFieldValue = '' + oFieldValue;
				oReturnValue.sBodyRecord += sFieldName + numericPadding({
					sValue: oFieldValue.toUpperCase(),
					nLength: 16,
					sFillerChar: ' ',	
					sValueAlign: 'left'
				});
				oReturnValue.nFieldCounter++;
			}
			break;
		case 'NP':
			// oFieldValue = formatNumber({
			// 	nNumber: oFieldValue, // usata la formatNumber perche' la moltiplicazione per 100 di alcuni valori restituisce valori errati. Esempio: 1187.34 * 100 = 118733.9999999999
			// 	sSepDecimale: '',
			// 	sSepMigliaia: '',
			// 	nDecimali: 0,
			// 	bArrotonda: true,
			// });
			if(( bSkipIsEmpty && parseInt(oFieldValue, 10)== 0)== false)
			{
				oReturnValue.sBodyRecord += sFieldName + numericPadding({
					sValue: oFieldValue,
					nLength: 16,
					sFillerChar: ' ',
					sValueAlign: 'left'
				});
				oReturnValue.nFieldCounter++;
			}
			break;
		case 'N1':
			if(( bSkipIsEmpty && parseInt(oFieldValue, 10)== 0)== false)
			{
				oReturnValue.sBodyRecord += sFieldName + stringPadding({
					sValue: numericPadding({
						sValue: oFieldValue,
						nLength: 1,
						sFillerChar: '0'
					}),
					nLength: 16,
					sValueAlign: 'left'
				});
				oReturnValue.nFieldCounter++;
			}
			break;
		case 'N3':
			if(( bSkipIsEmpty && parseInt(oFieldValue, 10)== 0)== false)
			{
				oReturnValue.sBodyRecord += sFieldName + stringPadding({
					sValue: numericPadding({
						sValue: oFieldValue,
						nLength: 3,
						sFillerChar: '0'
					}),
					nLength: 16,
					sValueAlign: 'left'
				});
				oReturnValue.nFieldCounter++;
			}
			break;
		case 'NU':
			if(( bSkipIsEmpty && parseInt(oFieldValue, 10)== 0)== false)
			{
				oReturnValue.sBodyRecord += sFieldName
					+ numericPadding({
						sValue: oFieldValue,
						nLength: 16,
						sFillerChar: '0',
						sValueAlign: 'left'
					});
				oReturnValue.nFieldCounter++;
			}
			break;
		case 'VP':
			oFieldValue = formatNumber({
				nNumber: oFieldValue, // usata la formatNumber perche' la moltiplicazione per 100 di alcuni valori restituisce valori errati. Esempio: 1187.34 * 100 = 118733.9999999999
				sSepDecimale: ',',
				sSepMigliaia: '',
				nDecimali: 2,
				bArrotonda: true
			});
			if(( bSkipIsEmpty && parseInt(oFieldValue, 10)== 0)== false)
			{
				oReturnValue.sBodyRecord += sFieldName + numericPadding({
					sValue: oFieldValue,
					nLength: 16,
					sFillerChar: ' ',
					sValueAlign: 'left'
				});
				oReturnValue.nFieldCounter++;
			}
			break;
		case 'VN':
			oFieldValue = formatNumber({
				nNumber: oFieldValue, // usata la formatNumber perche' la moltiplicazione per 100 di alcuni valori restituisce valori errati. Esempio: 1187.34 * 100 = 118733.9999999999
				sSepDecimale: ',',
				sSepMigliaia: '',
				nDecimali: 2,
				bArrotonda: true
			});
			if(( bSkipIsEmpty && parseInt(oFieldValue, 10)== 0)== false)
			{
				oReturnValue.sBodyRecord += sFieldName + numericPadding({
					sValue: oFieldValue,
					nLength: 16,
					sFillerChar: ' ',
					sValueAlign: 'left'
				});
				oReturnValue.nFieldCounter++;
			}
			break;
		case 'AN':
			if(( bSkipIsEmpty && isEmptyString(oFieldValue))== false)
			{
				oFieldValue = '' + oFieldValue;
				aTmp = SplitField({sFieldValue: oFieldValue.toUpperCase()});
				for (counter = 0; counter < aTmp.length; counter++)
				{
					sPlus = '';
					if (counter > 0)
					{
						sPlus = '+';
					}
					if (oReturnValue.nFieldCounter >= nMaxNumNoPosFields)
					{
						oReturnValue.aBodyRecord.push(oReturnValue.sBodyRecord);
						oReturnValue.sBodyRecord = sFieldName + stringPadding({
							sValue: sPlus
								+ aTmp[counter],
							nLength: 16,
							sValueAlign: 'right'
						});
						oReturnValue.nFieldCounter = 1;
					}
					oReturnValue.sBodyRecord += sFieldName + stringPadding({
						sValue: sPlus
							+ aTmp[counter],
						nLength: 16,
						sValueAlign: 'right'
					});
					oReturnValue.nFieldCounter++;
				}
			}
			break;
		default: //AN
			if(( bSkipIsEmpty && isEmptyString(oFieldValue))== false)
			{
				oFieldValue = '' + oFieldValue;
				aTmp = SplitField({sFieldValue: oFieldValue.toUpperCase()});
				for (counter = 0; counter < aTmp.length; counter++)
				{
					sPlus = '';
					if (counter > 0)
					{
						sPlus = '+';
					}
					if (oReturnValue.nFieldCounter >= nMaxNumNoPosFields)
					{
						oReturnValue.aBodyRecord.push(oReturnValue.sBodyRecord);
						oReturnValue.sBodyRecord = sFieldName + stringPadding({
							sValue: sPlus
								+ aTmp[counter],
							nLength: 16
						});
						oReturnValue.nFieldCounter = 1;
					}
					oReturnValue.sBodyRecord += sFieldName + stringPadding({
						sValue: sPlus
							+ aTmp[counter],
						nLength: 16
					});
					oReturnValue.nFieldCounter++;
				}
			}
			break;
	}
	return oReturnValue;
};

var stripAccents = (function () {
	var in_chrs   = 'àáâãäçèéêëìíîïñòóôõöùúûüýÿÀÁÂÃÄÇÈÉÊËÌÍÎÏÑÒÓÔÕÖÙÚÛÜÝ',
		out_chrs  = 'aaaaaceeeeiiiinooooouuuuyyAAAAACEEEEIIIINOOOOOUUUUY', 
		chars_rgx = new RegExp('[' + in_chrs + ']', 'g'),
		transl    = {}, i,
		lookup    = function (m) { return transl[m] || m; };
  
	for (i=0; i<in_chrs.length; i++) {
	  transl[ in_chrs[i] ] = out_chrs[i];
	}
  
	return function (s) { return s.replace(chars_rgx, lookup); }
})();