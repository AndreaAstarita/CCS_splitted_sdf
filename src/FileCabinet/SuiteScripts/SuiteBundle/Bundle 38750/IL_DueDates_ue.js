//region General Functions
(function () {
	function n(n) {
		function t(t, r, e, u, i, o) {
			for (; i >= 0 && o > i; i += n) {
				var a = u ? u[i] : i;
				e = r(e, t[a], a, t)
			}
			return e
		}

		return function (r, e, u, i) {
			e = d(e, i, 4);
			var o = !w(r) && m.keys(r), a = (o || r).length, c = n > 0 ? 0 : a - 1;
			return arguments.length < 3 && (u = r[o ? o[c] : c], c += n), t(r, e, u, o, c, a)
		}
	}

	function t(n) {
		return function (t, r, e) {
			r = b(r, e);
			for (var u = null != t && t.length, i = n > 0 ? 0 : u - 1; i >= 0 && u > i; i += n) if (r(t[i], i, t)) return i;
			return -1
		}
	}

	function r(n, t) {
		var r = S.length, e = n.constructor, u = m.isFunction(e) && e.prototype || o, i = "constructor";
		for (m.has(n, i) && !m.contains(t, i) && t.push(i); r--;) i = S[r], i in n && n[i] !== u[i] && !m.contains(t, i) && t.push(i)
	}

	var e = this, u = e._, i = Array.prototype, o = Object.prototype, a = Function.prototype, c = i.push, l = i.slice,
		f = o.toString, s = o.hasOwnProperty, p = Array.isArray, h = Object.keys, v = a.bind, g = Object.create,
		y = function () {
		}, m = function (n) {
			return n instanceof m ? n : this instanceof m ? void (this._wrapped = n) : new m(n)
		};
	"undefined" != typeof exports ? ("undefined" != typeof module && module.exports && (exports = module.exports = m), exports._ = m) : e._ = m, m.VERSION = "1.8.2";
	var d = function (n, t, r) {
		if (t === void 0) return n;
		switch (null == r ? 3 : r) {
			case 1:
				return function (r) {
					return n.call(t, r)
				};
			case 2:
				return function (r, e) {
					return n.call(t, r, e)
				};
			case 3:
				return function (r, e, u) {
					return n.call(t, r, e, u)
				};
			case 4:
				return function (r, e, u, i) {
					return n.call(t, r, e, u, i)
				}
		}
		return function () {
			return n.apply(t, arguments)
		}
	}, b = function (n, t, r) {
		return null == n ? m.identity : m.isFunction(n) ? d(n, t, r) : m.isObject(n) ? m.matcher(n) : m.property(n)
	};
	m.iteratee = function (n, t) {
		return b(n, t, 1 / 0)
	};
	var x = function (n, t) {
		return function (r) {
			var e = arguments.length;
			if (2 > e || null == r) return r;
			for (var u = 1; e > u; u++) for (var i = arguments[u], o = n(i), a = o.length, c = 0; a > c; c++) {
				var l = o[c];
				t && r[l] !== void 0 || (r[l] = i[l])
			}
			return r
		}
	}, _ = function (n) {
		if (!m.isObject(n)) return {};
		if (g) return g(n);
		y.prototype = n;
		var t = new y;
		return y.prototype = null, t
	}, j = Math.pow(2, 53) - 1, w = function (n) {
		var t = n && n.length;
		return "number" == typeof t && t >= 0 && j >= t
	};
	m.each = m.forEach = function (n, t, r) {
		t = d(t, r);
		var e, u;
		if (w(n)) for (e = 0, u = n.length; u > e; e++) t(n[e], e, n); else {
			var i = m.keys(n);
			for (e = 0, u = i.length; u > e; e++) t(n[i[e]], i[e], n)
		}
		return n
	}, m.map = m.collect = function (n, t, r) {
		t = b(t, r);
		for (var e = !w(n) && m.keys(n), u = (e || n).length, i = Array(u), o = 0; u > o; o++) {
			var a = e ? e[o] : o;
			i[o] = t(n[a], a, n)
		}
		return i
	}, m.reduce = m.foldl = m.inject = n(1), m.reduceRight = m.foldr = n(-1), m.find = m.detect = function (n, t, r) {
		var e;
		return e = w(n) ? m.findIndex(n, t, r) : m.findKey(n, t, r), e !== void 0 && e !== -1 ? n[e] : void 0
	}, m.filter = m.select = function (n, t, r) {
		var e = [];
		return t = b(t, r), m.each(n, function (n, r, u) {
			t(n, r, u) && e.push(n)
		}), e
	}, m.reject = function (n, t, r) {
		return m.filter(n, m.negate(b(t)), r)
	}, m.every = m.all = function (n, t, r) {
		t = b(t, r);
		for (var e = !w(n) && m.keys(n), u = (e || n).length, i = 0; u > i; i++) {
			var o = e ? e[i] : i;
			if (!t(n[o], o, n)) return !1
		}
		return !0
	}, m.some = m.any = function (n, t, r) {
		t = b(t, r);
		for (var e = !w(n) && m.keys(n), u = (e || n).length, i = 0; u > i; i++) {
			var o = e ? e[i] : i;
			if (t(n[o], o, n)) return !0
		}
		return !1
	}, m.contains = m.includes = m.include = function (n, t, r) {
		return w(n) || (n = m.values(n)), m.indexOf(n, t, "number" == typeof r && r) >= 0
	}, m.invoke = function (n, t) {
		var r = l.call(arguments, 2), e = m.isFunction(t);
		return m.map(n, function (n) {
			var u = e ? t : n[t];
			return null == u ? u : u.apply(n, r)
		})
	}, m.pluck = function (n, t) {
		return m.map(n, m.property(t))
	}, m.where = function (n, t) {
		return m.filter(n, m.matcher(t))
	}, m.findWhere = function (n, t) {
		return m.find(n, m.matcher(t))
	}, m.max = function (n, t, r) {
		var e, u, i = -1 / 0, o = -1 / 0;
		if (null == t && null != n) {
			n = w(n) ? n : m.values(n);
			for (var a = 0, c = n.length; c > a; a++) e = n[a], e > i && (i = e)
		} else t = b(t, r), m.each(n, function (n, r, e) {
			u = t(n, r, e), (u > o || u === -1 / 0 && i === -1 / 0) && (i = n, o = u)
		});
		return i
	}, m.min = function (n, t, r) {
		var e, u, i = 1 / 0, o = 1 / 0;
		if (null == t && null != n) {
			n = w(n) ? n : m.values(n);
			for (var a = 0, c = n.length; c > a; a++) e = n[a], i > e && (i = e)
		} else t = b(t, r), m.each(n, function (n, r, e) {
			u = t(n, r, e), (o > u || 1 / 0 === u && 1 / 0 === i) && (i = n, o = u)
		});
		return i
	}, m.shuffle = function (n) {
		for (var t, r = w(n) ? n : m.values(n), e = r.length, u = Array(e), i = 0; e > i; i++) t = m.random(0, i), t !== i && (u[i] = u[t]), u[t] = r[i];
		return u
	}, m.sample = function (n, t, r) {
		return null == t || r ? (w(n) || (n = m.values(n)), n[m.random(n.length - 1)]) : m.shuffle(n).slice(0, Math.max(0, t))
	}, m.sortBy = function (n, t, r) {
		return t = b(t, r), m.pluck(m.map(n, function (n, r, e) {
			return {value: n, index: r, criteria: t(n, r, e)}
		}).sort(function (n, t) {
			var r = n.criteria, e = t.criteria;
			if (r !== e) {
				if (r > e || r === void 0) return 1;
				if (e > r || e === void 0) return -1
			}
			return n.index - t.index
		}), "value")
	};
	var A = function (n) {
		return function (t, r, e) {
			var u = {};
			return r = b(r, e), m.each(t, function (e, i) {
				var o = r(e, i, t);
				n(u, e, o)
			}), u
		}
	};
	m.groupBy = A(function (n, t, r) {
		m.has(n, r) ? n[r].push(t) : n[r] = [t]
	}), m.indexBy = A(function (n, t, r) {
		n[r] = t
	}), m.countBy = A(function (n, t, r) {
		m.has(n, r) ? n[r]++ : n[r] = 1
	}), m.toArray = function (n) {
		return n ? m.isArray(n) ? l.call(n) : w(n) ? m.map(n, m.identity) : m.values(n) : []
	}, m.size = function (n) {
		return null == n ? 0 : w(n) ? n.length : m.keys(n).length
	}, m.partition = function (n, t, r) {
		t = b(t, r);
		var e = [], u = [];
		return m.each(n, function (n, r, i) {
			(t(n, r, i) ? e : u).push(n)
		}), [e, u]
	}, m.first = m.head = m.take = function (n, t, r) {
		return null == n ? void 0 : null == t || r ? n[0] : m.initial(n, n.length - t)
	}, m.initial = function (n, t, r) {
		return l.call(n, 0, Math.max(0, n.length - (null == t || r ? 1 : t)))
	}, m.last = function (n, t, r) {
		return null == n ? void 0 : null == t || r ? n[n.length - 1] : m.rest(n, Math.max(0, n.length - t))
	}, m.rest = m.tail = m.drop = function (n, t, r) {
		return l.call(n, null == t || r ? 1 : t)
	}, m.compact = function (n) {
		return m.filter(n, m.identity)
	};
	var k = function (n, t, r, e) {
		for (var u = [], i = 0, o = e || 0, a = n && n.length; a > o; o++) {
			var c = n[o];
			if (w(c) && (m.isArray(c) || m.isArguments(c))) {
				t || (c = k(c, t, r));
				var l = 0, f = c.length;
				for (u.length += f; f > l;) u[i++] = c[l++]
			} else r || (u[i++] = c)
		}
		return u
	};
	m.flatten = function (n, t) {
		return k(n, t, !1)
	}, m.without = function (n) {
		return m.difference(n, l.call(arguments, 1))
	}, m.uniq = m.unique = function (n, t, r, e) {
		if (null == n) return [];
		m.isBoolean(t) || (e = r, r = t, t = !1), null != r && (r = b(r, e));
		for (var u = [], i = [], o = 0, a = n.length; a > o; o++) {
			var c = n[o], l = r ? r(c, o, n) : c;
			t ? (o && i === l || u.push(c), i = l) : r ? m.contains(i, l) || (i.push(l), u.push(c)) : m.contains(u, c) || u.push(c)
		}
		return u
	}, m.union = function () {
		return m.uniq(k(arguments, !0, !0))
	}, m.intersection = function (n) {
		if (null == n) return [];
		for (var t = [], r = arguments.length, e = 0, u = n.length; u > e; e++) {
			var i = n[e];
			if (!m.contains(t, i)) {
				for (var o = 1; r > o && m.contains(arguments[o], i); o++) ;
				o === r && t.push(i)
			}
		}
		return t
	}, m.difference = function (n) {
		var t = k(arguments, !0, !0, 1);
		return m.filter(n, function (n) {
			return !m.contains(t, n)
		})
	}, m.zip = function () {
		return m.unzip(arguments)
	}, m.unzip = function (n) {
		for (var t = n && m.max(n, "length").length || 0, r = Array(t), e = 0; t > e; e++) r[e] = m.pluck(n, e);
		return r
	}, m.object = function (n, t) {
		for (var r = {}, e = 0, u = n && n.length; u > e; e++) t ? r[n[e]] = t[e] : r[n[e][0]] = n[e][1];
		return r
	}, m.indexOf = function (n, t, r) {
		var e = 0, u = n && n.length;
		if ("number" == typeof r) e = 0 > r ? Math.max(0, u + r) : r; else if (r && u) return e = m.sortedIndex(n, t), n[e] === t ? e : -1;
		if (t !== t) return m.findIndex(l.call(n, e), m.isNaN);
		for (; u > e; e++) if (n[e] === t) return e;
		return -1
	}, m.lastIndexOf = function (n, t, r) {
		var e = n ? n.length : 0;
		if ("number" == typeof r && (e = 0 > r ? e + r + 1 : Math.min(e, r + 1)), t !== t) return m.findLastIndex(l.call(n, 0, e), m.isNaN);
		for (; --e >= 0;) if (n[e] === t) return e;
		return -1
	}, m.findIndex = t(1), m.findLastIndex = t(-1), m.sortedIndex = function (n, t, r, e) {
		r = b(r, e, 1);
		for (var u = r(t), i = 0, o = n.length; o > i;) {
			var a = Math.floor((i + o) / 2);
			r(n[a]) < u ? i = a + 1 : o = a
		}
		return i
	}, m.range = function (n, t, r) {
		arguments.length <= 1 && (t = n || 0, n = 0), r = r || 1;
		for (var e = Math.max(Math.ceil((t - n) / r), 0), u = Array(e), i = 0; e > i; i++, n += r) u[i] = n;
		return u
	};
	var O = function (n, t, r, e, u) {
		if (!(e instanceof t)) return n.apply(r, u);
		var i = _(n.prototype), o = n.apply(i, u);
		return m.isObject(o) ? o : i
	};
	m.bind = function (n, t) {
		if (v && n.bind === v) return v.apply(n, l.call(arguments, 1));
		if (!m.isFunction(n)) throw new TypeError("Bind must be called on a function");
		var r = l.call(arguments, 2), e = function () {
			return O(n, e, t, this, r.concat(l.call(arguments)))
		};
		return e
	}, m.partial = function (n) {
		var t = l.call(arguments, 1), r = function () {
			for (var e = 0, u = t.length, i = Array(u), o = 0; u > o; o++) i[o] = t[o] === m ? arguments[e++] : t[o];
			for (; e < arguments.length;) i.push(arguments[e++]);
			return O(n, r, this, this, i)
		};
		return r
	}, m.bindAll = function (n) {
		var t, r, e = arguments.length;
		if (1 >= e) throw new Error("bindAll must be passed function names");
		for (t = 1; e > t; t++) r = arguments[t], n[r] = m.bind(n[r], n);
		return n
	}, m.memoize = function (n, t) {
		var r = function (e) {
			var u = r.cache, i = "" + (t ? t.apply(this, arguments) : e);
			return m.has(u, i) || (u[i] = n.apply(this, arguments)), u[i]
		};
		return r.cache = {}, r
	}, m.delay = function (n, t) {
		var r = l.call(arguments, 2);
		return setTimeout(function () {
			return n.apply(null, r)
		}, t)
	}, m.defer = m.partial(m.delay, m, 1), m.throttle = function (n, t, r) {
		var e, u, i, o = null, a = 0;
		r || (r = {});
		var c = function () {
			a = r.leading === !1 ? 0 : m.now(), o = null, i = n.apply(e, u), o || (e = u = null)
		};
		return function () {
			var l = m.now();
			a || r.leading !== !1 || (a = l);
			var f = t - (l - a);
			return e = this, u = arguments, 0 >= f || f > t ? (o && (clearTimeout(o), o = null), a = l, i = n.apply(e, u), o || (e = u = null)) : o || r.trailing === !1 || (o = setTimeout(c, f)), i
		}
	}, m.debounce = function (n, t, r) {
		var e, u, i, o, a, c = function () {
			var l = m.now() - o;
			t > l && l >= 0 ? e = setTimeout(c, t - l) : (e = null, r || (a = n.apply(i, u), e || (i = u = null)))
		};
		return function () {
			i = this, u = arguments, o = m.now();
			var l = r && !e;
			return e || (e = setTimeout(c, t)), l && (a = n.apply(i, u), i = u = null), a
		}
	}, m.wrap = function (n, t) {
		return m.partial(t, n)
	}, m.negate = function (n) {
		return function () {
			return !n.apply(this, arguments)
		}
	}, m.compose = function () {
		var n = arguments, t = n.length - 1;
		return function () {
			for (var r = t, e = n[t].apply(this, arguments); r--;) e = n[r].call(this, e);
			return e
		}
	}, m.after = function (n, t) {
		return function () {
			return --n < 1 ? t.apply(this, arguments) : void 0
		}
	}, m.before = function (n, t) {
		var r;
		return function () {
			return --n > 0 && (r = t.apply(this, arguments)), 1 >= n && (t = null), r
		}
	}, m.once = m.partial(m.before, 2);
	var F = !{toString: null}.propertyIsEnumerable("toString"),
		S = ["valueOf", "isPrototypeOf", "toString", "propertyIsEnumerable", "hasOwnProperty", "toLocaleString"];
	m.keys = function (n) {
		if (!m.isObject(n)) return [];
		if (h) return h(n);
		var t = [];
		for (var e in n) m.has(n, e) && t.push(e);
		return F && r(n, t), t
	}, m.allKeys = function (n) {
		if (!m.isObject(n)) return [];
		var t = [];
		for (var e in n) t.push(e);
		return F && r(n, t), t
	}, m.values = function (n) {
		for (var t = m.keys(n), r = t.length, e = Array(r), u = 0; r > u; u++) e[u] = n[t[u]];
		return e
	}, m.mapObject = function (n, t, r) {
		t = b(t, r);
		for (var e, u = m.keys(n), i = u.length, o = {}, a = 0; i > a; a++) e = u[a], o[e] = t(n[e], e, n);
		return o
	}, m.pairs = function (n) {
		for (var t = m.keys(n), r = t.length, e = Array(r), u = 0; r > u; u++) e[u] = [t[u], n[t[u]]];
		return e
	}, m.invert = function (n) {
		for (var t = {}, r = m.keys(n), e = 0, u = r.length; u > e; e++) t[n[r[e]]] = r[e];
		return t
	}, m.functions = m.methods = function (n) {
		var t = [];
		for (var r in n) m.isFunction(n[r]) && t.push(r);
		return t.sort()
	}, m.extend = x(m.allKeys), m.extendOwn = m.assign = x(m.keys), m.findKey = function (n, t, r) {
		t = b(t, r);
		for (var e, u = m.keys(n), i = 0, o = u.length; o > i; i++) if (e = u[i], t(n[e], e, n)) return e
	}, m.pick = function (n, t, r) {
		var e, u, i = {}, o = n;
		if (null == o) return i;
		m.isFunction(t) ? (u = m.allKeys(o), e = d(t, r)) : (u = k(arguments, !1, !1, 1), e = function (n, t, r) {
			return t in r
		}, o = Object(o));
		for (var a = 0, c = u.length; c > a; a++) {
			var l = u[a], f = o[l];
			e(f, l, o) && (i[l] = f)
		}
		return i
	}, m.omit = function (n, t, r) {
		if (m.isFunction(t)) t = m.negate(t); else {
			var e = m.map(k(arguments, !1, !1, 1), String);
			t = function (n, t) {
				return !m.contains(e, t)
			}
		}
		return m.pick(n, t, r)
	}, m.defaults = x(m.allKeys, !0), m.clone = function (n) {
		return m.isObject(n) ? m.isArray(n) ? n.slice() : m.extend({}, n) : n
	}, m.tap = function (n, t) {
		return t(n), n
	}, m.isMatch = function (n, t) {
		var r = m.keys(t), e = r.length;
		if (null == n) return !e;
		for (var u = Object(n), i = 0; e > i; i++) {
			var o = r[i];
			if (t[o] !== u[o] || !(o in u)) return !1
		}
		return !0
	};
	var E = function (n, t, r, e) {
		if (n === t) return 0 !== n || 1 / n === 1 / t;
		if (null == n || null == t) return n === t;
		n instanceof m && (n = n._wrapped), t instanceof m && (t = t._wrapped);
		var u = f.call(n);
		if (u !== f.call(t)) return !1;
		switch (u) {
			case"[object RegExp]":
			case"[object String]":
				return "" + n == "" + t;
			case"[object Number]":
				return +n !== +n ? +t !== +t : 0 === +n ? 1 / +n === 1 / t : +n === +t;
			case"[object Date]":
			case"[object Boolean]":
				return +n === +t
		}
		var i = "[object Array]" === u;
		if (!i) {
			if ("object" != typeof n || "object" != typeof t) return !1;
			var o = n.constructor, a = t.constructor;
			if (o !== a && !(m.isFunction(o) && o instanceof o && m.isFunction(a) && a instanceof a) && "constructor" in n && "constructor" in t) return !1
		}
		r = r || [], e = e || [];
		for (var c = r.length; c--;) if (r[c] === n) return e[c] === t;
		if (r.push(n), e.push(t), i) {
			if (c = n.length, c !== t.length) return !1;
			for (; c--;) if (!E(n[c], t[c], r, e)) return !1
		} else {
			var l, s = m.keys(n);
			if (c = s.length, m.keys(t).length !== c) return !1;
			for (; c--;) if (l = s[c], !m.has(t, l) || !E(n[l], t[l], r, e)) return !1
		}
		return r.pop(), e.pop(), !0
	};
	m.isEqual = function (n, t) {
		return E(n, t)
	}, m.isEmpty = function (n) {
		return null == n ? !0 : w(n) && (m.isArray(n) || m.isString(n) || m.isArguments(n)) ? 0 === n.length : 0 === m.keys(n).length
	}, m.isElement = function (n) {
		return !(!n || 1 !== n.nodeType)
	}, m.isArray = p || function (n) {
		return "[object Array]" === f.call(n)
	}, m.isObject = function (n) {
		var t = typeof n;
		return "function" === t || "object" === t && !!n
	}, m.each(["Arguments", "Function", "String", "Number", "Date", "RegExp", "Error"], function (n) {
		m["is" + n] = function (t) {
			return f.call(t) === "[object " + n + "]"
		}
	}), m.isArguments(arguments) || (m.isArguments = function (n) {
		return m.has(n, "callee")
	}), "function" != typeof /./ && "object" != typeof Int8Array && (m.isFunction = function (n) {
		return "function" == typeof n || !1
	}), m.isFinite = function (n) {
		return isFinite(n) && !isNaN(parseFloat(n))
	}, m.isNaN = function (n) {
		return m.isNumber(n) && n !== +n
	}, m.isBoolean = function (n) {
		return n === !0 || n === !1 || "[object Boolean]" === f.call(n)
	}, m.isNull = function (n) {
		return null === n
	}, m.isUndefined = function (n) {
		return n === void 0
	}, m.has = function (n, t) {
		return null != n && s.call(n, t)
	}, m.noConflict = function () {
		return e._ = u, this
	}, m.identity = function (n) {
		return n
	}, m.constant = function (n) {
		return function () {
			return n
		}
	}, m.noop = function () {
	}, m.property = function (n) {
		return function (t) {
			return null == t ? void 0 : t[n]
		}
	}, m.propertyOf = function (n) {
		return null == n ? function () {
		} : function (t) {
			return n[t]
		}
	}, m.matcher = m.matches = function (n) {
		return n = m.extendOwn({}, n), function (t) {
			return m.isMatch(t, n)
		}
	}, m.times = function (n, t, r) {
		var e = Array(Math.max(0, n));
		t = d(t, r, 1);
		for (var u = 0; n > u; u++) e[u] = t(u);
		return e
	}, m.random = function (n, t) {
		return null == t && (t = n, n = 0), n + Math.floor(Math.random() * (t - n + 1))
	}, m.now = Date.now || function () {
		return (new Date).getTime()
	};
	var M = {"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#x27;", "`": "&#x60;"}, N = m.invert(M),
		I = function (n) {
			var t = function (t) {
				return n[t]
			}, r = "(?:" + m.keys(n).join("|") + ")", e = RegExp(r), u = RegExp(r, "g");
			return function (n) {
				return n = null == n ? "" : "" + n, e.test(n) ? n.replace(u, t) : n
			}
		};
	m.escape = I(M), m.unescape = I(N), m.result = function (n, t, r) {
		var e = null == n ? void 0 : n[t];
		return e === void 0 && (e = r), m.isFunction(e) ? e.call(n) : e
	};
	var B = 0;
	m.uniqueId = function (n) {
		var t = ++B + "";
		return n ? n + t : t
	}, m.templateSettings = {evaluate: /<%([\s\S]+?)%>/g, interpolate: /<%=([\s\S]+?)%>/g, escape: /<%-([\s\S]+?)%>/g};
	var T = /(.)^/, R = {"'": "'", "\\": "\\", "\r": "r", "\n": "n", "\u2028": "u2028", "\u2029": "u2029"},
		q = /\\|'|\r|\n|\u2028|\u2029/g, K = function (n) {
			return "\\" + R[n]
		};
	m.template = function (n, t, r) {
		!t && r && (t = r), t = m.defaults({}, t, m.templateSettings);
		var e = RegExp([(t.escape || T).source, (t.interpolate || T).source, (t.evaluate || T).source].join("|") + "|$", "g"),
			u = 0, i = "__p+='";
		n.replace(e, function (t, r, e, o, a) {
			return i += n.slice(u, a).replace(q, K), u = a + t.length, r ? i += "'+\n((__t=(" + r + "))==null?'':_.escape(__t))+\n'" : e ? i += "'+\n((__t=(" + e + "))==null?'':__t)+\n'" : o && (i += "';\n" + o + "\n__p+='"), t
		}), i += "';\n", t.variable || (i = "with(obj||{}){\n" + i + "}\n"), i = "var __t,__p='',__j=Array.prototype.join," + "print=function(){__p+=__j.call(arguments,'');};\n" + i + "return __p;\n";
		try {
			var o = new Function(t.variable || "obj", "_", i)
		} catch (a) {
			throw a.source = i, a
		}
		var c = function (n) {
			return o.call(this, n, m)
		}, l = t.variable || "obj";
		return c.source = "function(" + l + "){\n" + i + "}", c
	}, m.chain = function (n) {
		var t = m(n);
		return t._chain = !0, t
	};
	var z = function (n, t) {
		return n._chain ? m(t).chain() : t
	};
	m.mixin = function (n) {
		m.each(m.functions(n), function (t) {
			var r = m[t] = n[t];
			m.prototype[t] = function () {
				var n = [this._wrapped];
				return c.apply(n, arguments), z(this, r.apply(m, n))
			}
		})
	}, m.mixin(m), m.each(["pop", "push", "reverse", "shift", "sort", "splice", "unshift"], function (n) {
		var t = i[n];
		m.prototype[n] = function () {
			var r = this._wrapped;
			return t.apply(r, arguments), "shift" !== n && "splice" !== n || 0 !== r.length || delete r[0], z(this, r)
		}
	}), m.each(["concat", "join", "slice"], function (n) {
		var t = i[n];
		m.prototype[n] = function () {
			return z(this, t.apply(this._wrapped, arguments))
		}
	}), m.prototype.value = function () {
		return this._wrapped
	}, m.prototype.valueOf = m.prototype.toJSON = m.prototype.value, m.prototype.toString = function () {
		return "" + this._wrapped
	}, "function" == typeof define && define.amd && define("underscore", [], function () {
		return m
	})
}).call(this);
var module = {id: ''};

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


var parseUTC_ISO8601 = function (param) {
	var sStringDate = param.sStringDate;
	if (sStringDate == null) {
		sStringDate = '';
	}
	if (sStringDate.length != param.sFormat.length) {
		throw 'La data specificata (__X__) non e\' nel formato UTC ISO8601 - sStringDate:' + sStringDate;
	}

	// trying parsing
	var oDate = null;
	switch (param.sFormat) {
		// -------------------------------------------------
		case 'yyyy-MM-ddTHH:mm:ssZ':
			var nAnno = parseInt(sStringDate.substr(0, 4), 10);
			var nMese = parseInt(sStringDate.substr(5, 2), 10);
			var nGiorno = parseInt(sStringDate.substr(8, 2), 10);
			var nOre = parseInt(sStringDate.substr(11, 2), 10);
			var nMinuti = parseInt(sStringDate.substr(14, 2), 10);
			var nSecondi = parseInt(sStringDate.substr(17, 2), 10);
			oDate = new Date(Date.UTC(nAnno,
				nMese - 1,
				nGiorno,
				nOre,
				nMinuti,
				nSecondi));
			break;

		// -------------------------------------------------
		case 'yyyy-MM-ddTHH:mm:ss.SSSZ':
			var nAnno = parseInt(sStringDate.substr(0, 4), 10);
			var nMese = parseInt(sStringDate.substr(5, 2), 10);
			var nGiorno = parseInt(sStringDate.substr(8, 2), 10);
			var nOre = parseInt(sStringDate.substr(11, 2), 10);
			var nMinuti = parseInt(sStringDate.substr(14, 2), 10);
			var nSecondi = parseInt(sStringDate.substr(17, 2), 10);
			var nMillisecondi = parseInt(sStringDate.substr(20, 3), 10);
			var oDate = new Date(Date.UTC(nAnno,
				nMese - 1,
				nGiorno,
				nOre,
				nMinuti,
				nSecondi,
				nMillisecondi));
			break;

		// -------------------------------------------------
		default:
			throw 'Il formato specificato per interpretare la data (__X__) non e\' di tipo valido per lo standard UTC ISO8601 - sFormat: ' + param.sFormat;
			break;
	}

	return oDate;
}

var utf8_decode = function (str_data) {
	// http://kevin.vanzonneveld.net
	// +   original by: Webtoolkit.info (http://www.webtoolkit.info/)
	// +      input by: Aman Gupta
	// +   improved by: Kevin van Zonneveld (http://kevin.vanzonneveld.net)
	// +   improved by: Norman "zEh" Fuchs
	// +   bugfixed by: hitwork
	// +   bugfixed by: Onno Marsman
	// +      input by: Brett Zamir (http://brett-zamir.me)
	// +   bugfixed by: Kevin van Zonneveld (http://kevin.vanzonneveld.net)
	// *     example 1: utf8_decode('Kevin van Zonneveld');
	// *     returns 1: 'Kevin van Zonneveld'

	var tmp_arr = [], i = 0, ac = 0, c1 = 0, c2 = 0, c3 = 0;

	str_data += '';

	while (i < str_data.length) {
		c1 = str_data.charCodeAt(i);
		if (c1 < 128) {
			tmp_arr[ac++] = String.fromCharCode(c1);
			i++;
		} else if ((c1 > 191) && (c1 < 224)) {
			c2 = str_data.charCodeAt(i + 1);
			tmp_arr[ac++] = String.fromCharCode(((c1 & 31) << 6) | (c2 & 63));
			i += 2;
		} else {
			c2 = str_data.charCodeAt(i + 1);
			c3 = str_data.charCodeAt(i + 2);
			tmp_arr[ac++] = String.fromCharCode(((c1 & 15) << 12) | ((c2 & 63) << 6) | (c3 & 63));
			i += 3;
		}
	}

	return tmp_arr.join('');
}
var utf8_encode = function (argString) {
	// http://kevin.vanzonneveld.net
	// +   original by: Webtoolkit.info (http://www.webtoolkit.info/)
	// +   improved by: Kevin van Zonneveld (http://kevin.vanzonneveld.net)
	// +   improved by: sowberry
	// +    tweaked by: Jack
	// +   bugfixed by: Onno Marsman
	// +   improved by: Yves Sucaet
	// +   bugfixed by: Onno Marsman
	// +   bugfixed by: Ulrich
	// *     example 1: utf8_encode('Kevin van Zonneveld');
	// *     returns 1: 'Kevin van Zonneveld'

	var string = (argString + ''); // .replace(/\r\n/g, "\n").replace(/\r/g, "\n");

	var utftext = "";
	var start, end;
	var stringl = 0;

	start = end = 0;
	stringl = string.length;
	for (var n = 0; n < stringl; n++) {
		var c1 = string.charCodeAt(n);
		var enc = null;

		if (c1 < 128) {
			end++;
		} else if (c1 > 127 && c1 < 2048) {
			enc = String.fromCharCode((c1 >> 6) | 192) + String.fromCharCode((c1 & 63) | 128);
		} else {
			enc = String.fromCharCode((c1 >> 12) | 224) + String.fromCharCode(((c1 >> 6) & 63) | 128) + String.fromCharCode((c1 & 63) | 128);
		}
		if (enc !== null) {
			if (end > start) {
				utftext += string.substring(start, end);
			}
			utftext += enc;
			start = end = n + 1;
		}
	}

	if (end > start) {
		utftext += string.substring(start, string.length);
	}

	return utftext;
}

var serialize = function (mixed_value) {
	// http://kevin.vanzonneveld.net
	// +   original by: Arpad Ray (mailto:arpad@php.net)
	// +   improved by: Dino
	// +   bugfixed by: Andrej Pavlovic
	// +   bugfixed by: Garagoth
	// +      input by: DtTvB (http://dt.in.th/2008-09-16.string-length-in-bytes.html)
	// +   bugfixed by: Russell Walker (http://www.nbill.co.uk/)
	// +   bugfixed by: Jamie Beck (http://www.terabit.ca/)
	// +      input by: Martin (http://www.erlenwiese.de/)
	// +   bugfixed by: Kevin van Zonneveld (http://kevin.vanzonneveld.net)
	// +   improved by: Alessio Vezza -> differenziata gestione array/object
	// -    depends on: utf8_encode
	// %          note: We feel the main purpose of this function should be to ease the transport of data between php & js
	// %          note: Aiming for PHP-compatibility, we have to translate objects to arrays
	// *     example 1: serialize(['Kevin', 'van', 'Zonneveld']);
	// *     returns 1: 'a:3:{i:0;s:5:"Kevin";i:1;s:3:"van";i:2;s:9:"Zonneveld";}'
	// *     example 2: serialize({firstName: 'Kevin', midName: 'van', surName: 'Zonneveld'});
	// *     returns 2: 'a:3:{s:9:"firstName";s:5:"Kevin";s:7:"midName";s:3:"van";s:7:"surName";s:9:"Zonneveld";}'

	var _getType = function (inp) {
		var type = typeof inp, match;
		var key;
		if (type == 'object' && !inp) {
			return 'null';
		}
		if (type == "object") {
			if (!inp.constructor) {
				return 'object';
			}
			var cons = inp.constructor.toString();
			match = cons.match(/(\w+)\(/);
			if (match) {
				cons = match[1].toLowerCase();
			}
			var types = ["boolean", "number", "string", "array", "date"];
			for (key in types) {
				if (cons == types[key]) {
					type = types[key];
					break;
				}
			}
		}
		return type;
	};
	var type = _getType(mixed_value);
	var val, ktype = '';

	switch (type) {
		case "function":
			val = "";
			break;
		case "boolean":
			val = "b:" + (mixed_value ? "1" : "0");
			break;
		case "number":
			val = (Math.round(mixed_value) == mixed_value ? "i" : "d") + ":" + mixed_value;
			break;
		case "string":
			mixed_value = utf8_encode(mixed_value);
			val = "s:" + encodeURIComponent(mixed_value).replace(/%../g, 'x').length + ":\"" + mixed_value + "\"";
			break;
		case "date":
			var oDate = mixed_value;
			var nAnno = oDate.getUTCFullYear();
			var nMese = oDate.getUTCMonth() + 1;
			var nGiorno = oDate.getUTCDate();
			var nOre = oDate.getUTCHours();
			var nMinuti = oDate.getUTCMinutes();
			var nSecondi = oDate.getUTCSeconds();
			var nMilliSecondi = oDate.getUTCMilliseconds();
			mixed_value = ('0000' + nAnno).slice(-4)
				+ '-' + ('00' + nMese).slice(-2)
				+ '-' + ('00' + nGiorno).slice(-2)
				+ 'T' + ('00' + nOre).slice(-2)
				+ ':' + ('00' + nMinuti).slice(-2)
				+ ':' + ('00' + nSecondi).slice(-2)
				+ '.' + ('000' + nMilliSecondi).slice(-3)
				+ 'Z';
			val = "D:" + mixed_value.length + ":\"" + mixed_value + "\"";
			break;
		case "array":
		case "object":
			val = "a";
			if (type == "object") {
				val = "o";
			}
			/*
            if (type == "object") {
                var objname = mixed_value.constructor.toString().match(/(\w+)\(\)/);
                if (objname == undefined) {
                    return;
                }
                objname[1] = this.serialize(objname[1]);
                val = "O" + objname[1].substring(1, objname[1].length - 1);
            }
            */
			var count = 0;
			var vals = "";
			var okey;
			var key;
			for (key in mixed_value) {
				ktype = _getType(mixed_value[key]);
				if (ktype == "function") {
					continue;
				}

				okey = (key.match(/^[0-9]+$/) ? parseInt(key, 10) : key);
				vals += serialize(okey) +
					serialize(mixed_value[key]);
				count++;
			}
			val += ":" + count + ":{" + vals + "}";
			break;
		case "undefined": // Fall-through
		default: // if the JS object has a property which contains a null value, the string cannot be unserialized by PHP
			val = "N";
			break;
	}
	if (type != "object" && type != "array") {
		val += ";";
	}
	return val;
}
var unserialize = function (data) {
	// http://kevin.vanzonneveld.net
	// +     original by: Arpad Ray (mailto:arpad@php.net)
	// +     improved by: Pedro Tainha (http://www.pedrotainha.com)
	// +     bugfixed by: dptr1988
	// +      revised by: d3x
	// +     improved by: Kevin van Zonneveld (http://kevin.vanzonneveld.net)
	// +        input by: Brett Zamir (http://brett-zamir.me)
	// +     improved by: Kevin van Zonneveld (http://kevin.vanzonneveld.net)
	// +     improved by: Chris
	// +     improved by: James
	// +        input by: Martin (http://www.erlenwiese.de/)
	// +     bugfixed by: Kevin van Zonneveld (http://kevin.vanzonneveld.net)
	// +     improved by: Le Torbi
	// +     input by: kilops
	// +     bugfixed by: Brett Zamir (http://brett-zamir.me)
	// +     improved by: Alessio Vezza -> differenziata gestione array/object
	// +     improved by: Alessio Vezza -> se data e' vuoto, restituisco subito null
	// -      depends on: utf8_decode
	// %            note: We feel the main purpose of this function should be to ease the transport of data between php & js
	// %            note: Aiming for PHP-compatibility, we have to translate objects to arrays
	// *       example 1: unserialize('a:3:{i:0;s:5:"Kevin";i:1;s:3:"van";i:2;s:9:"Zonneveld";}');
	// *       returns 1: ['Kevin', 'van', 'Zonneveld']
	// *       example 2: unserialize('a:3:{s:9:"firstName";s:5:"Kevin";s:7:"midName";s:3:"van";s:7:"surName";s:9:"Zonneveld";}');
	// *       returns 2: {firstName: 'Kevin', midName: 'van', surName: 'Zonneveld'}

	if (!data) {
		data = '';
	}
	if (data == '') {
		return null;
	}

	var that = this;
	var utf8Overhead = function (chr) {
		// http://phpjs.org/functions/unserialize:571#comment_95906
		var code = chr.charCodeAt(0);
		if (code < 0x0080) {
			return 0;
		}
		if (code < 0x0800) {
			return 1;
		}
		return 2;
	};


	var error = function (type, msg, filename, line) {
		var sBuiltMsg = '';
		if (type)
			sBuiltMsg += 'type = ' + type + '\n';
		if (msg)
			sBuiltMsg += 'message = ' + msg + '\n';
		if (filename)
			sBuiltMsg += 'fileName = ' + filename + '\n';
		if (line)
			sBuiltMsg += 'line = ' + line + '\n';
		if (sBuiltMsg == '')
			sBuiltMsg = 'clu.func.FW.serialization.serialize: unknown error';

		throw sBuiltMsg;
		//throw new that.window[type](msg, filename, line);
	};
	var read_until = function (data, offset, stopchr) {
		var buf = [];
		var chr = data.slice(offset, offset + 1);
		var i = 2;
		while (chr != stopchr) {
			if ((i + offset) > data.length) {
				error('Error', 'Invalid');
			}
			buf.push(chr);
			chr = data.slice(offset + (i - 1), offset + i);
			i += 1;
		}
		return [buf.length, buf.join('')];
	};
	var read_chrs = function (data, offset, length) {
		var buf;

		buf = [];
		for (var i = 0; i < length; i++) {
			var chr = data.slice(offset + (i - 1), offset + i);
			buf.push(chr);
			length -= utf8Overhead(chr);
		}
		return [buf.length, buf.join('')];
	};
	var _unserialize = function (data, offset) {
		var readdata;
		var readData;
		var chrs = 0;
		var ccount;
		var stringlength;
		var keyandchrs;
		var keys;

		if (!offset) {
			offset = 0;
		}
		//var dtype = (data.slice(offset, offset + 1)).toLowerCase();
		var dtype = (data.slice(offset, offset + 1));

		var dataoffset = offset + 2;
		var typeconvert = function (x) {
			return x;
		};

		switch (dtype) {
			case 'i':
				typeconvert = function (x) {
					return parseInt(x, 10);
				};
				readData = read_until(data, dataoffset, ';');
				chrs = readData[0];
				readdata = readData[1];
				dataoffset += chrs + 1;
				break;
			case 'b':
				typeconvert = function (x) {
					return parseInt(x, 10) !== 0;
				};
				readData = read_until(data, dataoffset, ';');
				chrs = readData[0];
				readdata = readData[1];
				dataoffset += chrs + 1;
				break;
			case 'd':
				typeconvert = function (x) {
					return parseFloat(x);
				};
				readData = read_until(data, dataoffset, ';');
				chrs = readData[0];
				readdata = readData[1];
				dataoffset += chrs + 1;
				break;
			case 'N':
				readdata = null;
				break;
			case 's':
				ccount = read_until(data, dataoffset, ':');
				chrs = ccount[0];
				stringlength = ccount[1];
				dataoffset += chrs + 2;

				readData = read_chrs(data, dataoffset + 1, parseInt(stringlength, 10));
				chrs = readData[0];
				readdata = readData[1];
				dataoffset += chrs + 2;
				if (chrs != parseInt(stringlength, 10) && chrs != readdata.length) {
					error('SyntaxError', 'String length mismatch');
				}

				// Length was calculated on an utf-8 encoded string
				// so wait with decoding
				readdata = utf8_decode(readdata);
				break;
			case 'D':
				ccount = read_until(data, dataoffset, ':');
				chrs = ccount[0];
				stringlength = ccount[1];
				dataoffset += chrs + 2;

				readData = read_chrs(data, dataoffset + 1, parseInt(stringlength, 10));
				chrs = readData[0];
				readdata = readData[1];
				dataoffset += chrs + 2;
				if (chrs != parseInt(stringlength, 10) && chrs != readdata.length) {
					error('SyntaxError', 'Date length mismatch');
				}
				if (readdata.length != 'yyyy-MM-ddTHH:mm:ss.SSSZ'.length) {
					error('SyntaxError', 'Unexpected date length');
				}

				readdata = parseUTC_ISO8601({sStringDate: readdata, sFormat: 'yyyy-MM-ddTHH:mm:ss.SSSZ'});
				break;
			case 'a':
			case 'o':
				readdata = {};
				if (dtype == 'a') {
					readdata = new Array();
				}

				keyandchrs = read_until(data, dataoffset, ':');
				chrs = keyandchrs[0];
				keys = keyandchrs[1];
				dataoffset += chrs + 2;

				for (var i = 0; i < parseInt(keys, 10); i++) {
					var kprops = _unserialize(data, dataoffset);
					var kchrs = kprops[1];
					var key = kprops[2];
					dataoffset += kchrs;

					var vprops = _unserialize(data, dataoffset);
					var vchrs = vprops[1];
					var value = vprops[2];
					dataoffset += vchrs;

					readdata[key] = value;
				}

				dataoffset += 1;
				break;
			default:
				error('SyntaxError', 'Unknown / Unhandled data type(s): ' + dtype + '. Offset = ' + dataoffset);
				break;
		}
		return [dtype, dataoffset - offset, typeconvert(readdata)];
	};

	return _unserialize((data + ''), 0)[2];
}

var isEmptyString = function (p_sString) {
	if (p_sString === null || p_sString === '') {
		return true;
	} else {
		return false;
	}
};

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
var formatNumber = function (params) {
	var number = params.nNumber;         // numero da formattare
	var sepDecimale = params.sSepDecimale || ',';           // separatore decimale
	var sepMigliaia = params.sSepMigliaia || '.';           // separatore delle migliaia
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

var getOrAddVirtualFieldThanSetOrRefreshValue = function (form, fieldId, fieldType, fieldLabel, defaultValue, displayType) {

	nlapiLogExecution('DEBUG', 'getOrAddVirtualFieldThanSetOrRefreshValue', 'begin, fieldId: ' + fieldId + ', fieldLabel: ' + fieldLabel);

	var virtualField = form.getField(fieldId);

	if (!virtualField) {
		var virtualField = form.addField(fieldId,
			fieldType,
			fieldLabel);
	}

	if (defaultValue) {
		virtualField.setDefaultValue(defaultValue);
	}

	if (displayType) {
		virtualField.setDisplayType(displayType);
	}

	nlapiLogExecution('DEBUG', 'getOrAddVirtualFieldThanSetOrRefreshValue', 'end, returning virtual field');

	return virtualField;


};

var simpleLightboxServer_Init = function (params) {
	var oNSUIObject = params.oNSUIObject;

	var sLightboxHtml = '<div id="clu_func_FW_simpleLightbox" style="position: absolute; top: 0; left: 0; z-index: 9999; text-align: left; display: none; background-color: rgba(0, 0, 0, 0.8);">'
		+ '<div id="clu_func_FW_simpleLightbox__overlay" style="margin: auto; margin-top: 50px; border: 1px solid #AAAAAA; padding: 5px; background-color: #FFFFFF;">'
		+ '<div id="clu_func_FW_simpleLightbox__htmlContainer" style="width: 100%; overflow: auto;">'
		+ '</div>'
		+ '<div id="clu_func_FW_simpleLightbox__linksContainer" style="width: 100%; border-top: 1px solid #AAAAAA; overflow: auto;">'
		+ '</div>'
		+ '</div>'
		+ '</div>';

	if (oNSUIObject) {
		var lightbox_Fld = oNSUIObject.getField('custpage_clu_func_fw_simple_lightbox');
		if (lightbox_Fld != null) {
			nlapiLogExecution('AUDIT', 'Defect addfield', 'lightbox_Fld IS present, going to set value and visibility');

			lightbox_Fld.setDefaultValue(sLightboxHtml);
		} else {
			oNSUIObject.addField('custpage_clu_func_fw_simple_lightbox',
				'inlinehtml',
				'custpage_clu_func_fw_simple_lightbox')
				.setDefaultValue(sLightboxHtml);
		}
	} else {
		nlapiLogExecution('ERROR', 'Defect addfield', 'Form is not present');
	}

};

var bubbleSort = function (param) {
	var oaArray = param.oaArray;
	var sMemberToSortOn = param.sMemberToSortOn;

	// ----------------------------------------
	// creo copia dell'array in input
	// ----------------------------------------
	var oaSortedArray = new Array();
	for (var iCount = 0; iCount < oaArray.length; iCount++) {
		oaSortedArray.push(oaArray[iCount]);
	}

	// ----------------------------------------
	// riordino
	// ----------------------------------------
	do {
		var bSwapped = false;
		for (var iCount = 0; iCount < oaSortedArray.length - 1; iCount++) {
			if (oaSortedArray[iCount][sMemberToSortOn] > oaSortedArray[iCount + 1][sMemberToSortOn]) {
				var oTemp = oaSortedArray[iCount];
				oaSortedArray[iCount] = oaSortedArray[iCount + 1];
				oaSortedArray[iCount + 1] = oTemp;
				bSwapped = true;
			}
		}
	} while (bSwapped);

	return oaSortedArray;
}

var _languageIsIT = function(){
	return nlapiGetContext().getPreference('LANGUAGE') == 'it_IT'
}
var splitPaymentIsEnabled = true;
var getWHTLineAmounts = function(currentRecord) {
	var WHTLineAmounts = [];
	var WHTExpenseAmounts = [];
	var lineItemCount = currentRecord.getLineItemCount('item');
	for (var i = 1; i <= lineItemCount; i++) {
		var WHTamount = currentRecord.getLineItemValue('item', 'custcol_4601_witaxamount', i);
		if (WHTamount) {
			WHTLineAmounts.push(WHTamount);
		}
	}

	var lineExpenseCount = currentRecord.getLineItemCount('expense');
	for (var i = 1; i <= lineExpenseCount; i++) {
		var WHTamount = currentRecord.getLineItemValue('expense', 'custcol_4601_witaxamt_exp', i);
		if (WHTamount) {
			WHTExpenseAmounts.push(WHTamount);
		}
	}
	return {
		item: WHTLineAmounts,
		expense: WHTExpenseAmounts
	}
}
//endregion

//region DueDate
var calcTransactionDueDates = function (param) {
	var sTransDate = param.sTransDate;
	var nIdTerm = param.nIdTerm;
	var nTransactionTotal = param.nTransactionTotal;
	var nWHTTotal = param.nWHTTotal || 0;
	var nSPLITPAYTotal = param.nSPLITPAYTotal || 0;
	var oMap_ForcedPercents = param.oMap_ForcedPercents || {};
	var oMap_ForcedDates = param.oMap_ForcedDates || {};

	// ----------------------------------------------------
	// inizializzazione variabili
	// ----------------------------------------------------
	var nTotalOfPercents = 0;
	var oaDueDates = new Array();

	if (!isEmptyString(sTransDate)
		&& !isEmptyString(nIdTerm)) {
		// ----------------------------------------------------
		// estraggo tutti i term detail non inattivi associati
		// al term selezionato
		// ----------------------------------------------------
		var bTermError = false;
		var oaTermExtRst = _getResults({
			rectype: 'customrecord_clu_il1',
			filters: [new nlobjSearchFilter('custrecord_clu_il3', null, 'is', nIdTerm)],
			cols: [{name: 'custrecord_clu_il4'}, {name: 'custrecord_clu_il5'}, {name: 'internalid'}]
			//DaysOfDelayForEndOfMonthPayments, Postpone31_8and31_12Payments
		});

		if (oaTermExtRst.length != 1) {
			return null;
		}
		var oaTermDetailRst = _getResults({
			rectype: 'customrecord_clu_il2',
			filters: [new nlobjSearchFilter('custrecord_clu_il7', null, 'is', oaTermExtRst[0].internalid)],
			cols: [{name: 'custrecord_clu_il8'}, {name: 'custrecord_clu_il9'}, {name: 'custrecord_clu_il10'}]
			//NumberOfDays, EndOfMonth, PercentOfTotal
		});
		if (oaTermDetailRst.length <= 0) {
			return null;
		}

		// ----------------------------------------------------
		// loop sui term detail estratti
		// ----------------------------------------------------
		for (var iCount = 0; iCount < oaTermDetailRst.length; iCount++) {
			var oTermDetailRec = oaTermDetailRst[iCount];
			var nIdTermDetail = oTermDetailRec.id;

			// ----------------------------------------------------
			// calcolo la data del pagamento
			// ----------------------------------------------------
			var oDataPagamento = null;
			if (typeof oMap_ForcedDates[nIdTermDetail] != 'undefined') {
				oDataPagamento = nlapiStringToDate(oMap_ForcedDates['' + nIdTermDetail]);
			} else {
				oDataPagamento = nlapiStringToDate(sTransDate);
				nNumberOfDays = parseFloat(oTermDetailRec['custrecord_clu_il8']);
				if (nNumberOfDays % 30 == 0) {
					// se il numero di giorni e' multiplo di 30, converto i giorni in mesi...
					oDataPagamento = nlapiAddMonths(oDataPagamento, nNumberOfDays / 30);
				} else {
					// ...altrimenti non converto i giorni, li aggiungo cosi'
					oDataPagamento = nlapiAddDays(oDataPagamento, nNumberOfDays);
				}
				if (oTermDetailRec['custrecord_clu_il9'] == 'T') {
					var iMese = new Date(oDataPagamento.getFullYear(), oDataPagamento.getMonth(), 1);
					oDataPagamento = nlapiAddDays(nlapiAddMonths(iMese, 1), -1);
					oDataPagamento = nlapiAddDays(oDataPagamento, parseFloat(oaTermExtRst[0]['custrecord_clu_il4']));
					if (oaTermExtRst[0]['custrecord_clu_il5'] == 'T') {
						if (oDataPagamento.getDate() == 31
							&& oDataPagamento.getMonth() == 7) {
							oDataPagamento = new Date(oDataPagamento.getFullYear(), 8, 10);
						}
						if (oDataPagamento.getDate() == 31
							&& oDataPagamento.getMonth() == 11) {
							oDataPagamento = new Date(oDataPagamento.getFullYear() + 1, 0, 10);
						}
					}
				}
			}

			// ----------------------------------------------------
			// memorizzo i valori calcolati
			// ----------------------------------------------------
			var nPercentOfTotal = 0;
			if (typeof oMap_ForcedPercents[nIdTermDetail] != 'undefined') {
				nPercentOfTotal = oMap_ForcedPercents['' + nIdTermDetail];
			} else {
				nPercentOfTotal = parseFloat(oTermDetailRec['custrecord_clu_il10']);
			}
			nTotalOfPercents += nPercentOfTotal;


			var sDateFormatted = ''; //YYYYMMDD
			var nAnno = oDataPagamento.getFullYear();
			var nMese = oDataPagamento.getMonth() + 1;
			var nGiorno = oDataPagamento.getDate();
			sDateFormatted = ('0000' + nAnno).slice(-4)
				+ ('00' + nMese).slice(-2)
				+ ('00' + nGiorno).slice(-2);

			oaDueDates.push
			({
				percent: nPercentOfTotal,
				percentOriginal: nPercentOfTotal,
				date: nlapiDateToString(oDataPagamento),
				dateYMD: sDateFormatted,
				idTermDetail: nIdTermDetail
			});
		}

		// ----------------------------------------------------
		// riordino oaDueDates per data crescente
		// ----------------------------------------------------
		oaDueDates = _.sortBy(oaDueDates, function (x) {
			return x.dateYMD
		});
		//bubbleSort({oaArray: oaDueDates,
		//	sMemberToSortOn: 'dateYMD'});

		// ----------------------------------------------------
		// loop finale per settare correttamente i valori di oaDueDates
		// ----------------------------------------------------
		var nTotDueDatesAmounts = 0;
		var nTotWHTTotal = 0;
		var nTotSPLITPAYTotal = 0;
		for (var iCount = 0; iCount < oaDueDates.length; iCount++) {
			oaDueDates[iCount].percent = (oaDueDates[iCount].percent * 100) / nTotalOfPercents;
			if (iCount < (oaDueDates.length - 1)) {
				oaDueDates[iCount].amount = _arrotondaNumero({number: (oaDueDates[iCount].percent * nTransactionTotal) / 100});
				// WHTDueDates
				oaDueDates[iCount].nWHTTotal = _arrotondaNumero({number: (oaDueDates[iCount].percent * nWHTTotal) / 100});
				nTotWHTTotal += oaDueDates[iCount].nWHTTotal;

				oaDueDates[iCount].nSPLITPAYTotal = _arrotondaNumero({number: (oaDueDates[iCount].percent * nSPLITPAYTotal) / 100});
				nTotSPLITPAYTotal += oaDueDates[iCount].nSPLITPAYTotal;

				nTotDueDatesAmounts += oaDueDates[iCount].amount;

				oaDueDates[iCount].cumulativeAmount = _arrotondaNumero({number: nTotDueDatesAmounts});
			} else {
				oaDueDates[iCount].amount = _arrotondaNumero({number: nTransactionTotal - nTotDueDatesAmounts});
				// WHTDueDates
				oaDueDates[iCount].nWHTTotal = _arrotondaNumero({number: nWHTTotal - nTotWHTTotal});
				oaDueDates[iCount].nSPLITPAYTotal = _arrotondaNumero({number: nSPLITPAYTotal - nTotSPLITPAYTotal});
				// WHTDueDates
				oaDueDates[iCount].cumulativeAmount = _arrotondaNumero({number: nTransactionTotal});
			}
		}
	}

	return oaDueDates;
}

var parseImportedDueDates = function (param) {

	var nTransactionTotal = param.nTransactionTotal;
	var importedDueDates = param.importedDueDates || {};
	importedDueDates = JSON.parse(importedDueDates);


	var nTotalOfPercents = 0;
	var oaDueDates = [];

	if (importedDueDates && importedDueDates.dueDates && importedDueDates.dueDates.length > 0) {
		var dueDate_dateList = _.pluck(importedDueDates.dueDates, "date");
		var dueDate_dateList_uniq = _.uniq(dueDate_dateList);
		if(importedDueDates.dueDates.length != dueDate_dateList_uniq.length){
			throw "ERROR: parseImportedDueDates - found two or more due dates with the same date"
		}
		// ----------------------------------------------------
		// loop sui importedDueDates
		// ----------------------------------------------------
		var cumulativeAmount = 0;
		for (var iCount = 0; iCount < importedDueDates.dueDates.length; iCount++) {

			var amount = importedDueDates.dueDates[iCount].amount;
			var splitPaymentAmount = importedDueDates.dueDates[iCount].splitPaymentAmount || 0;
			var importedDueDate = importedDueDates.dueDates[iCount].date;
			var splittedDate = importedDueDate.split("/");
			var day = parseInt(splittedDate[0], 10);
			var month = parseInt(splittedDate[1], 10) - 1;
			var year = parseInt(splittedDate[2], 10);
			var oDataPagamento = new Date(year, month, day);
			var nPercentOfTotal = 0;


			var sDateFormatted = ''; //YYYYMMDD
			var nAnno = oDataPagamento.getFullYear();
			var nMese = oDataPagamento.getMonth() + 1;
			var nGiorno = oDataPagamento.getDate();
			sDateFormatted = ('0000' + nAnno).slice(-4)
				+ ('00' + nMese).slice(-2)
				+ ('00' + nGiorno).slice(-2);

				
			if (iCount < (importedDueDates.dueDates.length - 1)) {
				cumulativeAmount += amount;
			} else {
				cumulativeAmount = _arrotondaNumero({number: nTransactionTotal});
			}
			
			oaDueDates.push
			({
				percent: null,
				percentOriginal: nPercentOfTotal,
				date: nlapiDateToString(oDataPagamento),
				dateYMD: sDateFormatted,
				idTermDetail: null,
                cumulativeAmount: _arrotondaNumero({number: cumulativeAmount}),
				amount: amount,
				nWHTTotal: 0,
				nSPLITPAYTotal: splitPaymentAmount
			});
		}

		// ----------------------------------------------------
		// riordino oaDueDates per data crescente
		// ----------------------------------------------------
		oaDueDates = _.sortBy(oaDueDates, function (x) {
			return x.dateYMD
		});

	}else {
		throw "ERROR: parseImportedDueDates - empty or invalid dueDate JSON object"
	}
	return oaDueDates;
}
//endregion
var oIALConfiguration = null;
var isSetupCompleted = null;
var CachedRecords = {};

function _ExtractConfigRecords(UseCached) {

	if (!UseCached) {
		UseCached = false;
	}

	var ialSubsConfig;
	var ialBaseConfig;
	if (!UseCached) {

		var StartConfigTime = new Date();

		ialSubsConfig = _getResults({
			'ssid': 'customsearch_clu_il_get_ial_base_config',
			'filters': [new nlobjSearchFilter('custrecord_clu_fw6_1', null, 'is', ''), new nlobjSearchFilter('isinactive', null, 'is', 'F')]
		});

		var EndConfigTime = new Date();

		nlapiLogExecution('AUDIT', 'performance _GetILSubsidiariesConfig', 'Extracted SUB CONF UseCached (' + UseCached + ') ConfigTime: ' + (EndConfigTime - StartConfigTime));

		var StartConfigTime = new Date();

		ialBaseConfig = _getResults({
			'ssid': 'customsearch_clu_il_get_ial_base_config',
			'filters': [new nlobjSearchFilter('custrecord_clu_fw6_1', null, 'is', 'CLU_IL_BASE'), new nlobjSearchFilter('isinactive', null, 'is', 'F')]
		});

		var EndConfigTime = new Date();

		nlapiLogExecution('AUDIT', 'performance _GetILSubsidiariesConfig', 'Extracted BASE CONF UseCached (' + UseCached + ') ConfigTime: ' + (EndConfigTime - StartConfigTime));

		CachedRecords.ialSubsConfig = ialSubsConfig;
		CachedRecords.ialBaseConfig = ialBaseConfig;

	} else {

		if (typeof CachedRecords.ialSubsConfig == 'undefined') {

			var StartConfigTime = new Date();

			ialSubsConfig = _getResults({
				'ssid': 'customsearch_clu_il_get_ial_base_config',
				'filters': [new nlobjSearchFilter('custrecord_clu_fw6_1', null, 'is', ''), new nlobjSearchFilter('isinactive', null, 'is', 'F')]
			});

			var EndConfigTime = new Date();

			nlapiLogExecution('AUDIT', 'performance _GetILSubsidiariesConfig', 'Extracted SUBS CONF UseCached (' + UseCached + ') ConfigTime: ' + (EndConfigTime - StartConfigTime));

			CachedRecords.ialSubsConfig = ialSubsConfig;
		} else {

			nlapiLogExecution('AUDIT', 'performance _GetILSubsidiariesConfig', 'Extracted (cached) SUBS CONF UseCached (' + UseCached + ') ConfigTime: ' + (EndConfigTime - StartConfigTime));

			ialSubsConfig = CachedRecords.ialSubsConfig;
		}

		if (typeof CachedRecords.ialBaseConfig == 'undefined') {

			var StartConfigTime = new Date();

			ialBaseConfig = _getResults({
				'ssid': 'customsearch_clu_il_get_ial_base_config',
				'filters': [new nlobjSearchFilter('custrecord_clu_fw6_1', null, 'is', 'CLU_IL_BASE'), new nlobjSearchFilter('isinactive', null, 'is', 'F')]
			});

			var EndConfigTime = new Date();

			nlapiLogExecution('AUDIT', 'performance _GetILSubsidiariesConfig', 'Extracted BASE CONF UseCached (' + UseCached + ') ConfigTime: ' + (EndConfigTime - StartConfigTime));

			CachedRecords.ialBaseConfig = ialBaseConfig;
		} else {

			nlapiLogExecution('AUDIT', 'performance _GetILSubsidiariesConfig', 'Extracted (cached) BASE CONF UseCached (' + UseCached + ') ConfigTime: ' + (EndConfigTime - StartConfigTime));

			ialBaseConfig = CachedRecords.ialBaseConfig;
		}
	}

	return {
		ialSubsConfig: ialSubsConfig,
		ialBaseConfig: ialBaseConfig
	}

};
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
var _getIALConfiguration = function (oIALConfiguration, isBefLoad) {
	if (isBefLoad == true) {
		var oIALBASEConfigurationSrc = _getResults({
			rectype: 'customrecord_clu_fw6',
			filters: [new nlobjSearchFilter('custrecord_clu_fw6_1', null, 'is', 'CLU_IL_BASE'), new nlobjSearchFilter('isinactive', null, 'is', 'F')],
			cols: [{name: 'internalid'}, {name: 'custrecord_clu_fw9'}]
		});
		nlapiLogExecution('DEBUG', '_getIALConfiguration', 'SEARCH! - length: ' + oIALBASEConfigurationSrc.length);
		oIALConfiguration = JSON.parse(oIALBASEConfigurationSrc[0]['custrecord_clu_fw9']);
		return oIALConfiguration;
	} else {
		if (oIALConfiguration != null && typeof oIALConfiguration != 'undefined') {
			nlapiLogExecution('DEBUG', '_getIALConfiguration', 'DEFINED');
			return oIALConfiguration;
		} else {
			var oIALBASEConfigurationSrc = _getResults({
				rectype: 'customrecord_clu_fw6',
				filters: [new nlobjSearchFilter('custrecord_clu_fw6_1', null, 'is', 'CLU_IL_BASE'), new nlobjSearchFilter('isinactive', null, 'is', 'F')],
				cols: [{name: 'internalid'}, {name: 'custrecord_clu_fw9'}]
			});
			nlapiLogExecution('DEBUG', '_getIALConfiguration', 'UNDEFINED - GOING TO SEARCH - length: ' + oIALBASEConfigurationSrc.length);
			oIALConfiguration = JSON.parse(oIALBASEConfigurationSrc[0]['custrecord_clu_fw9']);
			return oIALConfiguration;
		}
	}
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

	var ILSubsidiariesConfig = _GetILSubsidiariesConfig(true);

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
var _shouldIRunStandAlone = function (type, stage) {
	nlapiLogExecution('AUDIT', '_shouldIRunStandAlone - ' + type + ' - ' + stage, 'START');
	try {
		var currentRecordTypeTxt = nlapiGetRecordType();
		nlapiLogExecution('AUDIT', '_shouldIRunStandAlone - ' + type + ' - ' + stage, 'currentRecordTypeTxt: ' + currentRecordTypeTxt);

		var executionContext = nlapiGetContext().getExecutionContext();
		nlapiLogExecution('AUDIT', '_shouldIRunStandAlone - ' + type + ' - ' + stage, 'executionContext: ' + executionContext);

		var currentRecord = nlapiGetNewRecord();
		if (!currentRecord) {
			nlapiLogExecution('AUDIT', '_shouldIRunStandAlone - ' + type + ' - ' + stage, 'newRecord not available');
			currentRecord = nlapiGetOldRecord();
		}
		var IdSubsidiary;
		var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');

		if (isOW) {
			IdSubsidiary = currentRecord.getFieldValue('subsidiary');
			if (!IdSubsidiary) {
				nlapiLogExecution("AUDIT", "IAL_NumberingUE beforeLoad getIlConfigBL", "returning, IAL should not run (dont have a sub id is a OW env) ");
				return;
			}
		} else {
			IdSubsidiary = 1;
		}
		nlapiLogExecution('AUDIT', '_shouldIRunStandAlone - ' + type + ' - ' + stage, 'isOW: ' + isOW);
		nlapiLogExecution('AUDIT', '_shouldIRunStandAlone - ' + type + ' - ' + stage, 'IdSubsidiary: ' + IdSubsidiary);

		BLConfig = getIlConfigBL(IdSubsidiary);
		nlapiLogExecution('AUDIT', '_shouldIRunStandAlone - ' + type + ' - ' + stage, 'BLConfig.SetupComplete: ' + BLConfig.SetupComplete);
		nlapiLogExecution('AUDIT', '_shouldIRunStandAlone - ' + type + ' - ' + stage, 'BLConfig.SubsidiaryIsManagedByIAL: ' + BLConfig.SubsidiaryIsManagedByIAL);
		nlapiLogExecution('AUDIT', '_shouldIRunStandAlone - ' + type + ' - ' + stage, 'custbody_4601_pymnt_ref_id: ' + currentRecord.getFieldValue('custbody_4601_pymnt_ref_id'));
		nlapiLogExecution('AUDIT', '_shouldIRunStandAlone - ' + type + ' - ' + stage, 'custbody_4601_doc_ref_id: ' + currentRecord.getFieldValue('custbody_4601_doc_ref_id'));

		if (!BLConfig.SetupComplete || !BLConfig.SubsidiaryIsManagedByIAL) {
			nlapiLogExecution("ERROR", "_shouldIRunStandAlone", "BLConfig.SetupComplete: " + BLConfig.SetupComplete +
				"BLConfig.SubsidiaryIsManagedByIAL: " + BLConfig.SubsidiaryIsManagedByIAL + ", return FALSE");
			return false;

		}

		nlapiLogExecution('AUDIT', '_shouldIRunStandAlone - ' + type + ' - ' + stage, 'ExcludeFromIALScripts_OnCreate: ' + currentRecord.getFieldValue('custbody_clu_il41'));
		nlapiLogExecution('AUDIT', '_shouldIRunStandAlone - ' + type + ' - ' + stage, 'ExcludeFromIALScripts_OnOther: ' + currentRecord.getFieldValue('custbody_clu_il43'));
		if (type == 'create' && currentRecord.getFieldValue('custbody_clu_il41') == 'T') { //ExcludeFromIALScripts_OnCreate
			nlapiLogExecution("ERROR", "_shouldIRunStandAlone", "ExcludeFromIALScripts_OnCreate, return FALSE");
			return false;
		} else if (currentRecord.getFieldValue('custbody_clu_il43') == 'T') { //ExcludeFromIALScripts_OnOther
			nlapiLogExecution("ERROR", "_shouldIRunStandAlone", "ExcludeFromIALScripts_OnOther, return FALSE");
			return false;
		}

	} catch (exc) {
		nlapiLogExecution("ERROR", "_shouldIRunStandAlone", "Exc: " + exc.toString() + ' on line: ' + exc.lineNumber || 'unknown');
		nlapiLogExecution("ERROR", "_shouldIRunStandAlone", "return FALSE");
		return false;

	}
	return true;
};

//region BEFORELOAD
var prepareDataForPrint_BeforeLoad = function (type, form) {
	var transactionType = nlapiGetRecordType();
	var transactionTypesOk = ['invoice', 'creditmemo', 'cashsale', 'cashrefund'];
	if (transactionTypesOk.indexOf(transactionType) >= 0) {
		var nIdSubmittedRec = nlapiGetRecordId();
		if (type == 'print') {
			if (nIdSubmittedRec) {
				nlapiLogExecution('AUDIT', 'MassPrint', 'Going to unserialize due dates');

				var oSubmittedRec = nlapiLookupField(transactionType, nIdSubmittedRec, ['custbody_clu_il71', 'custbody_clu_il40']);
				var oInstallments = unserialize(oSubmittedRec['custbody_clu_il40']);

				var oDuedates = {};
				oDuedates.row = [];
				if (!isEmptyString(oInstallments)) {
					for (var iCount = 0; iCount < oInstallments.oaDueDates.length; iCount++) {
						oInstallments.oaDueDates[iCount].amount = formatNumber({nNumber: oInstallments.oaDueDates[iCount].amount});
						oDuedates.row.push(oInstallments.oaDueDates[iCount]);
					}
				}

				nlapiLogExecution('AUDIT', 'MassPrint', 'Going to add custpage_clu_obj_duedates field ');

				getOrAddVirtualFieldThanSetOrRefreshValue(form,
					'custpage_clu_obj_duedates',
					'longtext',
					'due dates serialized',
					JSON.stringify(oDuedates),
					'hidden');
			}
		}
	}
};

function transactionIsApproved(approvalstatus) {
	var isApproved = true;

	if ((approvalstatus == '1')
		|| (approvalstatus == '3')) {
		isApproved = false;
	}

	return isApproved;
};
var setFieldDisplay_BeforeLoad = function (type, form, request) {

	nlapiLogExecution('DEBUG', 'setFieldDisplay_BeforeLoad', 'going to check due date and installments related fields');

	var transactionType = nlapiGetRecordType();

	var isApproved = true;
	var approvalStatus = nlapiGetFieldValue('approvalstatus');
	if (approvalStatus) {
		isApproved = transactionIsApproved(approvalStatus);
	}
	// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
	// GESTIONE CAMPO STANDARD "Due Date" e campi custom
	// "[IL] Terms (Custom)" e  "[IL] Due Date (Custom)"
	// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
	var bInstallments_TransactionTypeOK = false;
	var bDueDateField_TransactionTypeOK = false;
  	var ialConfigStr = '';
	var IALConfiguration2 = nlapiGetFieldValue('custpage_ial_configuration2');
	var IALConfiguration = nlapiGetFieldValue('custpage_ial_configuration');
  	if(typeof IALConfiguration2 == 'string' && IALConfiguration2 != ''){
      ialConfigStr = IALConfiguration + IALConfiguration2;
    }else{
      ialConfigStr = IALConfiguration;
    }
	oIALConfiguration = _getIALConfiguration(JSON.parse(ialConfigStr));
	switch (transactionType) {
		case 'invoice':
		case 'creditmemo':
		case 'vendorbill':
		case 'vendorcredit':
			bInstallments_TransactionTypeOK = true;
			bDueDateField_TransactionTypeOK = true;
			break;

		case 'estimate':
			if (oIALConfiguration.DueDate_Estimate_EnableInstallments.value == 'T') {
				bInstallments_TransactionTypeOK = true;
				if (oIALConfiguration.DueDate_Estimate_EnableStdDueDate.value == 'T') {
					bDueDateField_TransactionTypeOK = true;
				}
			}
			break;

		case 'salesorder':
			if (oIALConfiguration.DueDate_SalesOrder_EnableInstallments.value == 'T') {
				bInstallments_TransactionTypeOK = true;
				if (oIALConfiguration.DueDate_SalesOrder_EnableStdDueDate.value == 'T') {
					bDueDateField_TransactionTypeOK = true;
				}
			}
			break;

		case 'purchaseorder':
			if (oIALConfiguration.DueDate_PurchaseOrder_EnableInstallments.value == 'T') {
				bInstallments_TransactionTypeOK = true;
				if (oIALConfiguration.DueDate_PurchaseOrder_EnableStdDueDate.value == 'T') {
					bDueDateField_TransactionTypeOK = true;
				}
			}
			break;

		default:
			// do nothing
			break;
	}

	if (bInstallments_TransactionTypeOK) {
		// ----------------------------------------------------------------------------------------------------------------------------
		if (form) {
			if (type != 'view') {
				nlapiLogExecution('DEBUG', 'setFieldDisplay_BeforeLoad', 'initializing server side the simpleLightbox module');

				simpleLightboxServer_Init({oNSUIObject: form});
				nlapiLogExecution('DEBUG', 'setFieldDisplay_BeforeLoad', 'adding button for manual installments edit');

				try {
					form.addButton('custpage_btn_edit_installments',
						'Modifica Scadenze Pagamenti',
						'btnEditInstallments_Clicked();');  //TODO da modificare anche in cli
				} catch (exc) {
					nlapiLogExecution('ERROR', 'Defect addButton', 'Cannot add custpage_btn_edit_installments button due to: ' + exc.toString());
				}

			}
		}

		// ----------------------------------------------------------------------------------------------------------------------------
		var sIdTermsField = 'terms';
		if (transactionType == 'creditmemo' || transactionType == 'vendorcredit') {
			sIdTermsField = 'custbody_clu_il24';
		}
		nlapiLogExecution('DEBUG', 'setFieldDisplay_BeforeLoad', 'the Terms field\'s visibility should be modified to "normal" - sIdTermsField: ' + sIdTermsField);
		var oTerms = form.getField(sIdTermsField);

		if (oTerms) {
			nlapiLogExecution('DEBUG', 'setFieldDisplay_BeforeLoad', 'Terms field exists and will be set normal');
			oTerms.setDisplayType('normal');
		}
		// ----------------------------------------------------------------------------------------------------------------------------
		nlapiLogExecution('DEBUG', 'setFieldDisplay_BeforeLoad', 'the "Due Dates (serialized)" field\'s visibility should be modified to "hidden"');
		var oDueDates_Serialized = form.getField('custbody_clu_il40');

		if (oDueDates_Serialized) {
			nlapiLogExecution('DEBUG', 'setFieldDisplay_BeforeLoad', '"Due Dates (serialized)" field exists and will be set hidden');
			oDueDates_Serialized.setDisplayType('normal');
			oDueDates_Serialized.setDisplayType('hidden');
		}
		nlapiLogExecution('DEBUG', 'setFieldDisplay_BeforeLoad', 'the "Due Dates (serialized JSON)" field\'s visibility should be modified to "hidden"');
		var oDueDates_SerializedJSON = form.getField('custbody_clu_il77');

		if (oDueDates_SerializedJSON) {
			nlapiLogExecution('DEBUG', 'setFieldDisplay_BeforeLoad', '"Due Dates (serialized JSON)" field exists and will be set hidden');
			oDueDates_SerializedJSON.setDisplayType('normal');
			oDueDates_SerializedJSON.setDisplayType('hidden');
		}

		nlapiLogExecution('DEBUG', 'setFieldDisplay_BeforeLoad', 'The "Tax Summary (serialized)" field\'s visibility should be modified to "hidden"');
		var oTaxSummary_Serialized = form.getField('custbody_clu_il71');

		if (oTaxSummary_Serialized) {
			nlapiLogExecution('DEBUG', 'setFieldDisplay_BeforeLoad', '"Tax Summary (serialized)" field exists and will be set hidden');
			oTaxSummary_Serialized.setDisplayType('normal');
			oTaxSummary_Serialized.setDisplayType('hidden');
		}

	}

	nlapiLogExecution('DEBUG', 'Add elements form', 'Going to check if bDueDateField_TransactionTypeOK');

	if (bDueDateField_TransactionTypeOK) {
		// ----------------------------------------------------------------------------------------------------------------------------
		nlapiLogExecution('DEBUG', 'setFieldDisplay_BeforeLoad', 'the Due Date field\'s visibility should be modified to "disabled"');
		var sIdDueDateField = 'duedate';
		if (transactionType == 'salesorder' || transactionType == 'creditmemo' || transactionType == 'vendorcredit') {
			sIdDueDateField = 'custbody_clu_il39';
		}
		nlapiLogExecution('DEBUG', 'setFieldDisplay_BeforeLoad', 'Due Date field has id = "' + sIdDueDateField + '"');
		var oDueDate = form.getField(sIdDueDateField);
		if (oDueDate) {
			nlapiLogExecution('DEBUG', 'setFieldDisplay_BeforeLoad', 'Due Date field exists and will be disabled');
			oDueDate.setDisplayType('normal');
			oDueDate.setDisplayType('disabled');
		}
		// ----------------------------------------------------------------------------------------------------------------------------
	}

	// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
	// autoCalcInvoiceID
	// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

	nlapiLogExecution('DEBUG', 'Add elements form', 'Going to autoCalcInvoiceID');

	var isVatMossTransaction = false;
	var valVatMoss = nlapiGetFieldValue('custbody_clu_il79');
	if (valVatMoss) {
		isVatMossTransaction = (valVatMoss == 'T');
	}

	if (transactionType == 'invoice'
		|| transactionType == 'creditmemo'
		|| (transactionType == 'cashsale' && isVatMossTransaction == true)
		|| (transactionType == 'cashrefund' && isVatMossTransaction == true)) {
		// --------------
		var oTranID_Field = form.getField('tranid');
		var oTranDateField = form.getField('trandate');
		// --------------
		if (type == 'create'
			|| type == 'copy') {
			nlapiLogExecution('DEBUG', 'defectNumberingFixAsset autoCalcInvoiceID', 'setting tranid as hidden');
			oTranID_Field.setDisplayType('hidden');
		}
		// --------------
		nlapiLogExecution('DEBUG', 'defectNumberingFixAsset autoCalcInvoiceID', 'setting tranid as disabled');
		oTranID_Field.setDisplayType('disabled');
		// --------------
		if (type != 'create'
			&& type != 'copy') {
			if (isApproved == true) {
				nlapiLogExecution('DEBUG', 'defectNumberingFixAsset autoCalcInvoiceID', 'setting tranid as disabled');
				oTranDateField.setDisplayType('disabled');
			}
		}
		// --------------

	}
	// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
	// checkTermSchedule
	// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
	nlapiLogExecution('DEBUG', 'Add elements form', 'Going to checkTermSchedule');
	if (transactionType == 'invoice') {
		var oTermsField = form.getField('terms');
		if (oTermsField) {
			oTermsField.setMandatory(true);
			oTermsField.setDisplayType('normal');
		}
	}


	// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
	// autoCalcBillID
	// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
	nlapiLogExecution('DEBUG', 'Add elements form', 'Going to autoCalcBillID');
	if (transactionType == 'vendorbill'
		|| transactionType == 'vendorcredit') {
		// --------------
		var oTranID_Field = form.getField('tranid');
		var oTranDateField = form.getField('trandate');
		// --------------
		if (type == 'create'
			|| type == 'copy') {
			oTranID_Field.setDisplayType('hidden');
		}
		// --------------
		nlapiLogExecution('DEBUG', 'defectNumberingFixAsset autoCalcBillID', 'setting tranid as disabled');
		oTranID_Field.setDisplayType('disabled');
		// --------------
		if (type != 'create'
			&& type != 'copy') {
			if (isApproved) {
				nlapiLogExecution('DEBUG', 'defectNumberingFixAsset autoCalcBillID', 'setting tranid as disabled');
				oTranDateField.setDisplayType('disabled');
			}
		}
		// --------------
		//oTranID_Field.setLabel(clu.func.FW.common.getLbl('Protocollo n.'));
	}

	// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
	// manageItemShip
	// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

	nlapiLogExecution('DEBUG', 'Add elements form', 'Going to manageItemShip');
	if (transactionType == 'itemfulfillment') {
		var oTranID_Field = form.getField('tranid');
		oTranID_Field.setMandatory(true);
		nlapiLogExecution('DEBUG', 'defectNumberingFixAsset manageItemShip', 'setting tranid as disabled');
		oTranID_Field.setDisplayType('disabled');
		var oIsDelNoteField = form.getField('custbody_clu_il9');
		var oShipStatusField = form.getField('shipstatus');
		var bIsPickpackshipEnabled = nlapiLoadConfiguration('companyfeatures').getFieldValue('pickpackship') == 'T';
		var sShipStatus = nlapiGetFieldValue('shipstatus');
		if (bIsPickpackshipEnabled) {
			if (sShipStatus == "C" && request.getParameter('clu_enable_shipstatus') != '1') {
				oIsDelNoteField.setDisplayType('disabled');
				oShipStatusField.setDisplayType('disabled');
			}
		} else if (type != 'create'
			&& type != 'copy') {
			oIsDelNoteField.setDisplayType('disabled');
		}
		if (type == 'create'
			|| type == 'copy') {
			nlapiLogExecution('DEBUG', 'defectNumberingFixAsset manageItemShip', 'setting tranid as hidden');
			oTranID_Field.setDisplayType('hidden');
		}
	}


	// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
	// autoCalcDdtID
	// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

	nlapiLogExecution('DEBUG', 'Add elements form', 'Going to autoCalcDdtID');

	var bIsDeliveryNote = (nlapiGetFieldValue('custbody_clu_il9') == 'T');
	if (transactionType == 'itemfulfillment'
		&& (bIsDeliveryNote)) {
		if (type != 'create'
			&& type != 'copy') {
			var oTranDateField = form.getField('trandate');
			oTranDateField.setDisplayType('disabled');
		}
	}


	// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
	nlapiLogExecution('DEBUG', 'Add elements form', 'Going to oReferenceDate');
	if (transactionType == 'purchaseorder') {
		var oReferenceDate = form.getField('custbody_clu_il7');
		if (oReferenceDate) {
			oReferenceDate.setDisplayType('normal');
			oReferenceDate.setMandatory(false);
		}
		var oReferenceNum = form.getField('custbody_clu_il8');
		if (oReferenceNum) {
			oReferenceNum.setDisplayType('normal');
			oReferenceNum.setMandatory(false);
		}
	}

};
var checkSetupSatus = function () {
	nlapiLogExecution("AUDIT", "SelfImpl", "BEGIN");
	nlapiLogExecution("DEBUG", "SelfImpl", "going to  nlapiSearchRecord('customrecord_clu_fw6', null,...");
	var setupComplete = false;
	try {
		var ialBaseConfig = nlapiSearchRecord('customrecord_clu_fw6', null,
			[new nlobjSearchFilter('custrecord_clu_fw6_1', null, 'is', "CLU_IL_BASE"),
				new nlobjSearchFilter('isinactive', null, 'is', "F")],
			[new nlobjSearchColumn('custrecord_clu_fw6_setup_complete')]);
		if (ialBaseConfig == null) {
			ialBaseConfig = [];
		}
		if (ialBaseConfig.length == 1) {
			setupComplete = (ialBaseConfig[0].getValue("custrecord_clu_fw6_setup_complete") == 'T');
		} else {
			nlapiLogExecution("DEBUG", "SelfImpl", "ialBaseConfig.length: " + ialBaseConfig.length);
			nlapiLogExecution("DEBUG", "SelfImpl", "FW Config corrotto, verificare che ci sia il record IAL_Base o che non sia duplicato");
		}
		nlapiLogExecution("DEBUG", "SelfImpl", "return value: " + setupComplete);
	} catch (exc) {
		nlapiLogExecution("ERROR", "SelfImpl", "Exc: " + exc.toString() + ' on line: ' + exc.lineNumber || 'unknown');
		setupComplete = false;
	}
	nlapiLogExecution("AUDIT", "SelfImpl", "END");
	return setupComplete;
}
//endregion

//region BEFORESUBMIT
var autoCalcDueDates_BeforeSubmit = function (type) {
	nlapiLogExecution('DEBUG', 'autoCalcDueDates_BeforeSubmit', 'autoCalcDueDates_BeforeSubmit - begin');
	if (type == 'delete') {
		var nIdSubmittedRec = nlapiGetRecordId();
		var oaDueDateRst = _getResults({
			rectype: 'customrecord_clu_il3',
			filters: [new nlobjSearchFilter('custrecord_clu_il11', null, 'anyof', [nIdSubmittedRec]), new nlobjSearchFilter('isinactive', null, 'is', 'F')],
			cols: [
				{name: 'internalid'},
				{name: 'custrecord_clu_il11'},
				{name: 'custrecord_clu_il12'},
				{name: 'custrecord_clu_il3_1'},
				{name: 'custrecord_clu_il3_4'}
			]
		});
		nlapiLogExecution('DEBUG', 'autoCalcDueDates_BeforeSubmit', 'installments found to be deleted = "' + oaDueDateRst.length + '"');
		for (var iDueDateCount = 0; iDueDateCount < oaDueDateRst.length; iDueDateCount++) {
			nlapiSubmitField('customrecord_clu_il3',
				oaDueDateRst[iDueDateCount].internalid,
				'isinactive',
				'T');
		}
	} else {
      	var ialConfigStr = '';
        var IALConfiguration2 = nlapiGetFieldValue('custpage_ial_configuration2');
		var IALConfiguration = nlapiGetFieldValue('custpage_ial_configuration');
        if(typeof IALConfiguration2 == 'string' && IALConfiguration2 != ''){
          ialConfigStr = IALConfiguration + IALConfiguration2;
        }else{
          ialConfigStr = IALConfiguration;
        }
        oIALConfiguration = _getIALConfiguration(JSON.parse(ialConfigStr));
      
      
      
		//var IALConfiguration = nlapiGetFieldValue('custpage_ial_configuration');
		//oIALConfiguration = _getIALConfiguration(JSON.parse(IALConfiguration));

		var sTransactionType = nlapiGetRecordType();
		nlapiLogExecution('DEBUG', 'autoCalcDueDates_BeforeSubmit', 'sTransactionType = "' + sTransactionType + '"');
		bInstallments_TransactionTypeOK = false;
		bDueDateField_TransactionTypeOK = false;

		switch (sTransactionType) {
			case 'invoice':
			case 'creditmemo':
			case 'vendorbill':
			case 'vendorcredit':
				bInstallments_TransactionTypeOK = true;
				bDueDateField_TransactionTypeOK = true;
				break;

			case 'estimate':
				if (oIALConfiguration.DueDate_Estimate_EnableInstallments.value == 'T') {
					bInstallments_TransactionTypeOK = true;
					if (oIALConfiguration.DueDate_Estimate_EnableStdDueDate.value == 'T') {
						bDueDateField_TransactionTypeOK = true;
					}
				}
				break;

			case 'salesorder':
				if (oIALConfiguration.DueDate_SalesOrder_EnableInstallments.value == 'T') {
					bInstallments_TransactionTypeOK = true;
					if (oIALConfiguration.DueDate_SalesOrder_EnableStdDueDate.value == 'T') {
						bDueDateField_TransactionTypeOK = true;
					}
				}
				break;

			case 'purchaseorder':
				if (oIALConfiguration.DueDate_PurchaseOrder_EnableInstallments.value == 'T') {
					bInstallments_TransactionTypeOK = true;
					if (oIALConfiguration.DueDate_PurchaseOrder_EnableStdDueDate.value == 'T') {
						bDueDateField_TransactionTypeOK = true;
					}
				}
				break;

			default:
				// do nothing
				nlapiLogExecution('ERROR', 'BS nSPLITPAYTotal', 'default: ' + sTransactionType);
				break;
		}

		nlapiLogExecution('AUDIT', 'BS nSPLITPAYTotal', 'bInstallments_TransactionTypeOK: ' + bInstallments_TransactionTypeOK);

		if (bInstallments_TransactionTypeOK) {
			nlapiLogExecution('DEBUG', 'autoCalcDueDates_BeforeSubmit', 'the Installments calculation is active on current transaction');

			// ----------------------------------------------------
			// identifico l'id del campo data da cui partire per
			// il calcolo delle rate
			// ----------------------------------------------------
			var sStartingDate_FieldId = 'trandate';
			if (sTransactionType == 'purchaseorder' || sTransactionType == 'vendorbill' || sTransactionType == 'vendorcredit') {
				sStartingDate_FieldId = 'custbody_clu_il7';
			}
			nlapiLogExecution('DEBUG', 'autoCalcDueDates_BeforeSubmit', 'the installments will be calculated starting from date specified in field "' + sStartingDate_FieldId + '"');

			// ----------------------------------------------------
			// identifico l'id del campo "Terms"
			// ----------------------------------------------------
			var sTerms_FieldId = 'terms';
			if (sTransactionType == 'creditmemo' || sTransactionType == 'vendorcredit') {
				sTerms_FieldId = 'custbody_clu_il24';
			}
			nlapiLogExecution('DEBUG', 'autoCalcDueDates_BeforeSubmit', 'the installments will be calculated with the terms specified in field "' + sTerms_FieldId + '"');

			// ----------------------------------------------------
			// carico dati record submitted
			// ----------------------------------------------------
			var oSubmittedRec = nlapiGetNewRecord();

			// ----------------------------------------------------
			// reload previously calculated / manually set due dates
			// and prepare data for recalculating installments
			// ----------------------------------------------------
			var oMap_ForcedPercents = {};
			var oMap_ForcedDates = {};
			var bDatesManuallyEdited = false;
			var bPercentsManuallyEdited = false;
			var nIdTerm_OLD = '';
			var oInstallments_OLD = unserialize(oSubmittedRec.getFieldValue('custbody_clu_il40'));
			if (oInstallments_OLD != null) {
				nIdTerm_OLD = oInstallments_OLD.nIdTerm;
				if (oInstallments_OLD.bDatesManuallyEdited) {
					bDatesManuallyEdited = true;
					for (var iCount = 0; iCount < oInstallments_OLD.oaDueDates.length; iCount++) {
						oMap_ForcedDates[oInstallments_OLD.oaDueDates[iCount].idTermDetail] = oInstallments_OLD.oaDueDates[iCount].date;
					}
				}
				if (oInstallments_OLD.bPercentsManuallyEdited) {
					bPercentsManuallyEdited = true;
					for (var iCount = 0; iCount < oInstallments_OLD.oaDueDates.length; iCount++) {
						oMap_ForcedPercents[oInstallments_OLD.oaDueDates[iCount].idTermDetail] = oInstallments_OLD.oaDueDates[iCount].percentOriginal;
					}
				}
			}

			// ----------------------------------------------------
			// check if terms were changed, thus forcing complete
			// recalc of installments
			// ----------------------------------------------------
			var nIdTerm_Current = oSubmittedRec.getFieldValue(sTerms_FieldId);
			if ('' + nIdTerm_Current != '' + nIdTerm_OLD) {
				nlapiLogExecution('DEBUG', 'autoCalcDueDates_BeforeSubmit', 'terms were changed, completely recalculating installments');
				oMap_ForcedPercents = {};
				oMap_ForcedDates = {};
				bDatesManuallyEdited = false;
				bPercentsManuallyEdited = false;
			}

			// ----------------------------------------------------
			// calcolo il piano dei pagamenti
			// ----------------------------------------------------

			nlapiLogExecution('AUDIT', 'BS nSPLITPAYTotal', 'splitPaymentIsEnabled: ' + splitPaymentIsEnabled);

			var dueDateTotalIsDecreasedBySplitPaymentAmount = true; // todo understand the law
			if (splitPaymentIsEnabled) {

				var ItemSublistTaxCodeUniqIds = [];
				var lineItemCount = oSubmittedRec.getLineItemCount('item');

				for (var i = 1; i <= lineItemCount; i++) {
					var taxCodeVal = oSubmittedRec.getLineItemValue('item', 'taxcode', i);

					if (taxCodeVal) {
						if (ItemSublistTaxCodeUniqIds.indexOf(taxCodeVal) == -1) {
							ItemSublistTaxCodeUniqIds.push(taxCodeVal);
						}
					}
				}


				var lineExpenseCount = oSubmittedRec.getLineItemCount('expense');
				for (var i = 1; i <= lineExpenseCount; i++) {
					var taxCodeVal = oSubmittedRec.getLineItemValue('expense', 'taxcode', i);

					if (taxCodeVal) {
						if (ItemSublistTaxCodeUniqIds.indexOf(taxCodeVal) == -1) {
							ItemSublistTaxCodeUniqIds.push(taxCodeVal);
						}
					}
				}

				/*
                    var SublistUtil = require('CLU_SublistUtil_v1');
                    var ItemSublist = SublistUtil.getSublist(_L.oSubmittedRec, 'item', ['taxcode']);
                    nlapiLogExecution('DEBUG', 'BS nSPLITPAYTotal', 'ItemSublist: ' + JSON.stringify(ItemSublist));

                    var ItemSublistTaxCodeIds = _.pluck(ItemSublist, 'taxcode');
                    var ItemSublistTaxCodeUniqIds = _.uniq(ItemSublistTaxCodeIds);
                */
				nlapiLogExecution('AUDIT', 'BS nSPLITPAYTotal', 'Going to search taxcode for understand if they are split payments');
				nlapiLogExecution('DEBUG', 'BS nSPLITPAYTotal', 'ItemSublistTaxCodeUniqIds: ' + JSON.stringify(ItemSublistTaxCodeUniqIds));

				if (ItemSublistTaxCodeUniqIds.length > 0) {
					var SearchRes = nlapiSearchRecord('salestaxitem', null, [new nlobjSearchFilter('internalid', null, 'anyOf', ItemSublistTaxCodeUniqIds)], [new nlobjSearchColumn('custrecord_clu_il19')]);

					var isSplitPayment;
					var currentIsSplitPayment = false;

					if (SearchRes) {
						nlapiLogExecution('AUDIT', 'BS nSPLITPAYTotal', 'SearchRes.length: ' + SearchRes.length);
						for (var countTransactionTaxCodes = 0; countTransactionTaxCodes < SearchRes.length; countTransactionTaxCodes++) {
							currentIsSplitPayment = (SearchRes[countTransactionTaxCodes].getValue('custrecord_clu_il19') == 'T');

							if (typeof isSplitPayment == 'undefined') {
								isSplitPayment = currentIsSplitPayment;
							} else {
								if (currentIsSplitPayment != isSplitPayment) {
									if (_languageIsIT()) {
										var ErrorMessage = 'I tax code utilizzati non sono omogenei: trovati alcuni tax codes in split payment e altri no'
									} else {
										var ErrorMessage = 'The tax codes used are not homogeneous: some tax codes are split payment tax codes and others are not'
									}
									throw ErrorMessage;
								} else {
									isSplitPayment = currentIsSplitPayment;
								}
							}
						}
					}
					nlapiLogExecution('DEBUG', 'BS nSPLITPAYTotal', 'isSplitPayment: ' + isSplitPayment);
				}
			}
			// SplitPaymentDueDates
			var nSPLITPAYTotal = 0;

			if (isSplitPayment) {
				oSubmittedRec.setFieldValue('custbody_clu_il_is_splitpayment', 'T');
			} else {
				oSubmittedRec.setFieldValue('custbody_clu_il_is_splitpayment', 'F');
			}

			if (isSplitPayment && splitPaymentIsEnabled) {
				nSPLITPAYTotal = oSubmittedRec.getFieldValue('taxtotal');
				//var TranTotal = SubmitterRec.getFieldValue('total');
				//var VatTotal = SubmitterRec.getFieldValue('taxtotal');
			}
			nlapiLogExecution('DEBUG', 'BS nSPLITPAYTotal', 'nSPLITPAYTotal: ' + nSPLITPAYTotal);

			var nTransactionTotal = parseFloat(oSubmittedRec.getFieldValue('total'));

			if (dueDateTotalIsDecreasedBySplitPaymentAmount && (nSPLITPAYTotal > 0)) {
				nTransactionTotal -= nSPLITPAYTotal;

				nlapiLogExecution('AUDIT', 'BS nSPLITPAYTotal', 'decreased nTransactionTotal: ' + nTransactionTotal);
			}

			// WHTDueDates
			var nWHTTotal = 0;
			var dueDateTotalIsDecreasedByWHTAmount = false; // just for tests, never put to true if law doesn't change

			if (!isNaN(parseFloat(oSubmittedRec.getFieldValue('custpage_4601_witaxamount'), 10))) {
				nWHTTotal = parseFloat(oSubmittedRec.getFieldValue('custpage_4601_witaxamount'), 10);
			}

			nlapiLogExecution('DEBUG', 'BS nWHTTotal', 'nWHTTotal: ' + nWHTTotal);


			nlapiLogExecution('DEBUG', 'BS nWHTTotal', 'nTransactionTotal: ' + nTransactionTotal);

			if (dueDateTotalIsDecreasedByWHTAmount && (nWHTTotal > 0)) {
				nTransactionTotal -= nWHTTotal;

				nlapiLogExecution('AUDIT', 'BS nWHTTotal', 'decreased nTransactionTotal: ' + nTransactionTotal);
			}
			var importedDueDates = oSubmittedRec.getFieldValue('custbody_clu_il_imported_due_dates');
			var useImportedDueDates = oSubmittedRec.getFieldValue('custbody_clu_il_use_imported_due_dates') == 'T';
			var amountpaid = oSubmittedRec.getFieldValue('amountpaid');
            var oldImportedDueDate = '';
            var oldRec = nlapiGetOldRecord();
            if (oldRec) {
                oldImportedDueDate = oldRec.getFieldValue('custbody_clu_il_imported_due_dates');
            }

			var oaDueDates = [];
			if(useImportedDueDates){
                var amountpaidParsed = parseFloat(amountpaid);
                // if there is already a payment and the due dates have changed throw error
                if(amountpaidParsed && ('' + oldImportedDueDate != '' + importedDueDates)){
                    throw "ERROR: there is already a payment applied to this transaction, it is not possible to edit the duedates"
                }else{
                    oaDueDates = parseImportedDueDates({
                        sTransDate: oSubmittedRec.getFieldValue(sStartingDate_FieldId),
                        nIdTerm: oSubmittedRec.getFieldValue(sTerms_FieldId),
                        nTransactionTotal: nTransactionTotal,
                        nWHTTotal: nWHTTotal,
                        nSPLITPAYTotal: nSPLITPAYTotal,
                        oMap_ForcedPercents: oMap_ForcedPercents,
                        oMap_ForcedDates: oMap_ForcedDates,
                        importedDueDates: importedDueDates
                    });
                }

			}else {
				oaDueDates = calcTransactionDueDates({
					sTransDate: oSubmittedRec.getFieldValue(sStartingDate_FieldId),
					nIdTerm: oSubmittedRec.getFieldValue(sTerms_FieldId),
					nTransactionTotal: nTransactionTotal,
					nWHTTotal: nWHTTotal,
					nSPLITPAYTotal: nSPLITPAYTotal,
					oMap_ForcedPercents: oMap_ForcedPercents,
					oMap_ForcedDates: oMap_ForcedDates
				});
			}

			nlapiLogExecution('DEBUG', 'BS nWHTTotal', 'oaDueDates: ' + JSON.stringify(oaDueDates));

			if (oaDueDates == null) {
				oaDueDates = new Array();
			}
			nlapiLogExecution('DEBUG', 'autoCalcDueDates_BeforeSubmit', 'number of generated installments: "' + oaDueDates.length + '"');

			// ----------------------------------------------------
			// loop sull'array delle rate per:
			// - generare il valore da settare nel campo "[IL] Due Dates"
			// - memorizzare la minore delle date per estrarre il valore
			//   da settare nel campo "Due Date"
			// ----------------------------------------------------
			var sDueDatesText = '';
			var oMinDate = null;
			for (var iCount = 0; iCount < oaDueDates.length; iCount++) {
				sDueDatesText += '- ' + oaDueDates[iCount].date + ': ' + formatNumber({nNumber: oaDueDates[iCount].amount}) + '\n';

				if (oMinDate == null) {
					oMinDate = nlapiStringToDate(oaDueDates[iCount].date);
				} else if (nlapiStringToDate(oaDueDates[iCount].date) < oMinDate) {
					oMinDate = nlapiStringToDate(oaDueDates[iCount].date);
				}
			}
			var sDueDate = '';
			if (oMinDate != null) {
				sDueDate = nlapiDateToString(oMinDate);
			}
			nlapiLogExecution('DEBUG', 'autoCalcDueDates_BeforeSubmit', 'sDueDate = "' + sDueDate + '", sDueDatesText = "' + sDueDatesText + '"');

			// ----------------------------------------------------
			// re-create struct to be contained
			// "[IL] Due Dates (Serialized)" field
			// ----------------------------------------------------
			var oInstallments = {
				importedDueDate: useImportedDueDates,
				bDatesManuallyEdited: bDatesManuallyEdited,
				bPercentsManuallyEdited: bPercentsManuallyEdited,
				nIdTerm: oSubmittedRec.getFieldValue(sTerms_FieldId),
				oaDueDates: oaDueDates
			};

			// ----------------------------------------------------
			// setto i campi:
			// - "Due Date"
			// - "[IL] Due Dates"
			// - "[IL] Due Dates (Serialized)"
			// ----------------------------------------------------
			if (bDueDateField_TransactionTypeOK) {
				var sIdDueDateField = 'duedate';
				if (sTransactionType == 'salesorder' || sTransactionType == 'creditmemo' || sTransactionType == 'vendorcredit') {
					sIdDueDateField = 'custbody_clu_il39';
				}
				nlapiLogExecution('DEBUG', 'autoCalcDueDates_BeforeSubmit', 'Due Date field has id = "' + sIdDueDateField + '"');
				oSubmittedRec.setFieldValue(sIdDueDateField, sDueDate);
			}
			nlapiLogExecution('DEBUG', 'autoCalcDueDates_BeforeSubmit', 'setting textarea "[IL] Due Dates" field');
			oSubmittedRec.setFieldValue('custbody_clu_il5', sDueDatesText);
			oSubmittedRec.setFieldValue('custbody_clu_il40', serialize(oInstallments));
			oSubmittedRec.setFieldValue('custbody_clu_il77', JSON.stringify(oInstallments));
		}
	}
	nlapiLogExecution('DEBUG', 'autoCalcDueDates_BeforeSubmit', 'end');
};

var autoCalcDueDates_AfterSubmit = function (type) {
	nlapiLogExecution('DEBUG', 'autoCalcDueDates_AfterSubmit', 'type: ' + type);
	nlapiLogExecution('DEBUG', 'autoCalcDueDates_AfterSubmit', 'autoCalcDueDates_AfterSubmit - begin');
	if (type != 'delete') {
		var sTransactionType = nlapiGetRecordType();
		nlapiLogExecution('DEBUG', 'autoCalcDueDates_AfterSubmit', 'sTransactionType = "' + sTransactionType + '"');
		var bInstallments_TransactionTypeOK = false;
		var bDueDateField_TransactionTypeOK = false;
      
        var ialConfigStr = '';
        var IALConfiguration2 = nlapiGetFieldValue('custpage_ial_configuration2');
		var IALConfiguration = nlapiGetFieldValue('custpage_ial_configuration');
        if(typeof IALConfiguration2 == 'string' && IALConfiguration2 != ''){
          ialConfigStr = IALConfiguration + IALConfiguration2;
        }else{
          ialConfigStr = IALConfiguration;
        }
        oIALConfiguration = _getIALConfiguration(JSON.parse(ialConfigStr));
      
		//var IALConfiguration = nlapiGetFieldValue('custpage_ial_configuration');
		//oIALConfiguration = _getIALConfiguration(JSON.parse(IALConfiguration));
		switch (sTransactionType) {
			case 'invoice':
			case 'creditmemo':
			case 'vendorbill':
			case 'vendorcredit':
				bInstallments_TransactionTypeOK = true;
				bDueDateField_TransactionTypeOK = true;
				break;

			case 'estimate':
				if (oIALConfiguration.DueDate_Estimate_EnableInstallments.value == 'T') {
					bInstallments_TransactionTypeOK = true;
					if (oIALConfiguration.DueDate_Estimate_EnableStdDueDate.value == 'T') {
						bDueDateField_TransactionTypeOK = true;
					}
				}
				break;

			case 'salesorder':
				if (oIALConfiguration.DueDate_SalesOrder_EnableInstallments.value == 'T') {
					bInstallments_TransactionTypeOK = true;
					if (oIALConfiguration.DueDate_SalesOrder_EnableStdDueDate.value == 'T') {
						bDueDateField_TransactionTypeOK = true;
					}
				}
				break;

			case 'purchaseorder':
				if (oIALConfiguration.DueDate_PurchaseOrder_EnableInstallments.value == 'T') {
					bInstallments_TransactionTypeOK = true;
					if (oIALConfiguration.DueDate_PurchaseOrder_EnableStdDueDate.value == 'T') {
						bDueDateField_TransactionTypeOK = true;
					}
				}
				break;

			default:
				// do nothing
				break;
		}
		if (bInstallments_TransactionTypeOK) {
			nlapiLogExecution('DEBUG', 'autoCalcDueDates_AfterSubmit', 'the Installments calculation is active on current transaction');

			var nIdSubmittedRec = nlapiGetRecordId();
			var oSubmittedRec = nlapiGetNewRecord();
			var oInstallments = unserialize(oSubmittedRec.getFieldValue('custbody_clu_il40'));
			var oaDueDates = oInstallments.oaDueDates;
			// ----------------------------------------------------
			// estraggo ed aggiorno i record "[IL] Due Date"
			// associati alla transaction corrente
			// ----------------------------------------------------
			var oaDueDateRst = _getResults({
				rectype: 'customrecord_clu_il3',
				filters: [new nlobjSearchFilter('custrecord_clu_il11', null, 'anyof', [nIdSubmittedRec]), new nlobjSearchFilter('isinactive', null, 'is', 'F')],
				cols: [
					{name: 'internalid'},
					{name: 'custrecord_clu_il11'},
					{name: 'custrecord_clu_il12'},
					{name: 'custrecord_clu_il13'},
					{name: 'custrecord_clu_il3_1'},
					{name: 'custrecord_clu_il3_2'},
					{name: 'custrecord_clu_il3_4'},
					{name: 'custrecord_clu_il_wht_amount'},
					{name: 'custrecord_clu_il_suspended_amount'}
				]
			});
			nlapiLogExecution('DEBUG', 'autoCalcDueDates_AfterSubmit', 'previously calculated installments count = "' + oaDueDateRst.length + '"');
			// scorro i record estratti

			nlapiLogExecution('DEBUG', 'AS nSPLITPAYTotal nWHTTotal', 'oaDueDates: ' + JSON.stringify(oaDueDates));

			nlapiLogExecution('DEBUG', 'AS nSPLITPAYTotal nWHTTotal', 'scorro i record due dates estratti');

			var sTerms_FieldId = 'terms';
			if (sTransactionType == 'creditmemo' || sTransactionType == 'vendorcredit') {
				sTerms_FieldId = 'custbody_clu_il24';
			}
			nlapiLogExecution('AUDIT', 'TEST DUE DATE', 'sTerms_FieldId: ' + sTerms_FieldId);
			var oldTerms = '';
			var oldTotal = '';
			var oldDate = '';
			var oldImportedDueDate = '';
			var oldWHTLineAmounts = {};
			var newTerms = oSubmittedRec.getFieldValue(sTerms_FieldId);
			var newTermstest = nlapiGetFieldValue(sTerms_FieldId);
			var newTotal = oSubmittedRec.getFieldValue('total');
			var newDate = oSubmittedRec.getFieldValue('trandate');
			var newImportedDueDate = oSubmittedRec.getFieldValue('custbody_clu_il_imported_due_dates');
			var useImportedDueDate = oSubmittedRec.getFieldValue('custbody_clu_il_imported_due_dates');
			var newWHTLineAmounts = getWHTLineAmounts(oSubmittedRec);
			var oldRec = nlapiGetOldRecord();
			if (oldRec) {
				oldTerms = oldRec.getFieldValue(sTerms_FieldId);
				oldTotal = oldRec.getFieldValue('total');
				oldDate = oldRec.getFieldValue('trandate');
				oldImportedDueDate = oldRec.getFieldValue('custbody_clu_il_imported_due_dates');
				oldWHTLineAmounts = getWHTLineAmounts(oldRec);
			}
			nlapiLogExecution('AUDIT', 'TEST DUE DATE', 'oldTerms: ' + oldTerms);
			nlapiLogExecution('AUDIT', 'TEST DUE DATE', 'newTerms: ' + newTerms);
			nlapiLogExecution('AUDIT', 'TEST DUE DATE', 'newTermstest: ' + newTermstest);
			newTerms = newTermstest;

			var dueDatesMaybeChanged = false;
			if (oaDueDateRst.length == 0) {
				dueDatesMaybeChanged = true;
			} else if ('' + oldTerms != '' + newTerms) {
				dueDatesMaybeChanged = true;
			} else if ('' + oldTotal != '' + newTotal) {
				dueDatesMaybeChanged = true;
			} else if ('' + oldDate != '' + newDate) {
				dueDatesMaybeChanged = true;
			} else if (oInstallments.bDatesManuallyEdited == true){
				dueDatesMaybeChanged = true;
			} else if (oInstallments.bPercentsManuallyEdited == true){
				dueDatesMaybeChanged = true;
			} else if (useImportedDueDate && ('' + oldImportedDueDate != '' + newImportedDueDate)){
				dueDatesMaybeChanged = true;
			} else if (
				oldWHTLineAmounts.item.sort().toString() != newWHTLineAmounts.item.sort().toString()
				|| oldWHTLineAmounts.expense.sort().toString() != newWHTLineAmounts.expense.sort().toString()
			){
				dueDatesMaybeChanged = true;
			}

			if (dueDatesMaybeChanged) {
				var checkEquivalenceLog;
				for (var iDueDateCount = 0; iDueDateCount < oaDueDateRst.length; iDueDateCount++) {
					checkEquivalenceLog = {};

					var nAmount = parseFloat(oaDueDateRst[iDueDateCount]['custrecord_clu_il13']);
					var nCumulativeAmount = parseFloat(oaDueDateRst[iDueDateCount]['custrecord_clu_il3_2']);
					var nWHTAmount = parseFloat(oaDueDateRst[iDueDateCount]['custrecord_clu_il_wht_amount']);
					var nSPLITPAYAmount = parseFloat(oaDueDateRst[iDueDateCount]['custrecord_clu_il_suspended_amount']);

					var sDate = oaDueDateRst[iDueDateCount]['custrecord_clu_il12'];
					// verifico se esiste un oggetto due date corrispondente al record corrente
					var bEsisteDueDateCorrispondente = false;

					checkEquivalenceLog.nAmount = nAmount;
					checkEquivalenceLog.nCumulativeAmount = nCumulativeAmount;
					checkEquivalenceLog.nWHTAmount = nWHTAmount;
					checkEquivalenceLog.nSPLITPAYAmount = nSPLITPAYAmount;
					checkEquivalenceLog.sDate = sDate;
					checkEquivalenceLog.currentDueDate = {};

					for (var iCount = 0; iCount < oaDueDates.length; iCount++) {
						checkEquivalenceLog.currentDueDate.nAmount = oaDueDates[iCount].amount;
						checkEquivalenceLog.currentDueDate.nCumulativeAmount = oaDueDates[iCount].cumulativeAmount;
						checkEquivalenceLog.currentDueDate.nWHTAmount = oaDueDates[iCount].nWHTTotal;
						checkEquivalenceLog.currentDueDate.nSPLITPAYAmount = oaDueDates[iCount].nSPLITPAYTotal;
						checkEquivalenceLog.currentDueDate.sDate = oaDueDates[iCount].date;

						nlapiLogExecution('AUDIT', 'TEST DUE DATE', 'oaDueDates[iCount]: ' + JSON.stringify(oaDueDates[iCount]));
						nlapiLogExecution('AUDIT', 'TEST DUE DATE', 'nAmount: ' + nAmount + ' - nCumulativeAmount: ' + nCumulativeAmount + ' - sDate: ' + sDate + ' - nWHTAmount: ' + nWHTAmount + ' - nSPLITPAYAmount: ' + nSPLITPAYAmount);
						if (oaDueDates[iCount].amount == nAmount
							&& oaDueDates[iCount].cumulativeAmount == nCumulativeAmount
							&& oaDueDates[iCount].date == sDate
							&& oaDueDates[iCount].nWHTTotal == nWHTAmount
							&& oaDueDates[iCount].nSPLITPAYTotal == nSPLITPAYAmount) {
							// mantengo record due date che ha corrispondenza
							bEsisteDueDateCorrispondente = true;
							oaDueDates[iCount].created = true;

							checkEquivalenceLog.bEsisteDueDateCorrispondente = true;
							checkEquivalenceLog.created = true;

							break;
						}
					}
					nlapiLogExecution('AUDIT', 'TEST DUE DATE', 'bEsisteDueDateCorrispondente: ' + bEsisteDueDateCorrispondente);
					if (!bEsisteDueDateCorrispondente) {
						nlapiLogExecution('AUDIT', 'TEST DUE DATE', 'Going to inactive Due Date - id: ' + oaDueDateRst[iDueDateCount]['internalid']);
						// elimino record due date che NON ha corrispondenza
						nlapiSubmitField('customrecord_clu_il3',
							oaDueDateRst[iDueDateCount]['internalid'],
							'isinactive',
							'T');

						nlapiLogExecution('DEBUG', 'AS nSPLITPAYTotal nWHTTotal', 'inactivating record with date: ' + sDate);

					}

					nlapiLogExecution('DEBUG', 'AS nSPLITPAYTotal nWHTTotal', 'checkEquivalenceLog: ' + JSON.stringify(checkEquivalenceLog));
				}

				nlapiLogExecution('DEBUG', 'autoCalcDueDates_AfterSubmit', 'creating remaining due dates');
				// ----------------------------------------------------
				// creo i rimanenti record "[IL] Due Date" necessari
				// ----------------------------------------------------
				for (var iCount = 0; iCount < oaDueDates.length; iCount++) {
					nlapiLogExecution('DEBUG', 'AS nSPLITPAYTotal nWHTTotal', 'checking if create again due dates (create if false) : ' + oaDueDates[iCount].created);

					if (!oaDueDates[iCount].created) {
						var oDueDateRec = nlapiCreateRecord('customrecord_clu_il3');
						oDueDateRec.setFieldValue('custrecord_clu_il11',
							nIdSubmittedRec);
						oDueDateRec.setFieldValue('custrecord_clu_il12',
							oaDueDates[iCount].date);
						oDueDateRec.setFieldValue('custrecord_clu_il13',
							oaDueDates[iCount].amount);
						// WHTDueDates

						nlapiLogExecution('DEBUG', 'AS nSPLITPAYTotal nWHTTotal', 'setting nTotWHTTotal: ' + oaDueDates[iCount].nWHTTotal);

						oDueDateRec.setFieldValue('custrecord_clu_il_wht_amount', oaDueDates[iCount].nWHTTotal);
						oDueDateRec.setFieldValue('custrecord_clu_il_suspended_amount', oaDueDates[iCount].nSPLITPAYTotal);
						// WHTDueDates

						oDueDateRec.setFieldValue('custrecord_clu_il3_2',
							oaDueDates[iCount].cumulativeAmount);
						var idRec = nlapiSubmitRecord(oDueDateRec, false, true);
						nlapiLogExecution('AUDIT', 'TEST DUE DATE', 'Create Due Date to inactive Due Date - id: ' + idRec);
					}
				}
			}
		}
	}
	nlapiLogExecution('DEBUG', 'autoCalcDueDates_AfterSubmit', 'autoCalcDueDates_AfterSubmit - end');
}

//endregion

function Duedate_beforeLoad(type, form) {
	if (type != 'xedit') {
		var shouldIRunFromTransactionSrv = _shouldIRunStandAlone(type);
		if (!shouldIRunFromTransactionSrv) {
			nlapiLogExecution("AUDIT", "IAL_DueDateUE beforeLoad ", "returning, IAL should not run in this context ");
			return;
		}

		isSetupCompleted = checkSetupSatus();
		var isSetupCompletedField = form.getField("custpage_issetupcompleted_client_use");

		if (isSetupCompletedField != null) {
			nlapiLogExecution('AUDIT', 'SelfImpl_BeforeLoad', 'IALConfiguration IS present, going to set value and visibility');
		} else {
			nlapiLogExecution('AUDIT', 'SelfImpl_BeforeLoad', 'IALConfiguration field, going to create field, set value and visibility');

			isSetupCompletedField = form.addField("custpage_issetupcompleted_client_use",
				"checkbox",
				"Is setup completed");
		}
		isSetupCompletedField.setDisplayType('hidden');
		isSetupCompletedField.setDefaultValue((isSetupCompleted ? "T" : "F"));

		/*var oIALBASEConfigurationSrc = _getResults({
			rectype: 'customrecord_clu_fw6',
			filters:[new nlobjSearchFilter('custrecord_clu_fw6_1', null, 'is', 'CLU_IL_BASE'), new nlobjSearchFilter('isinactive', null, 'is', 'F')],
			cols: [{name: 'internalid'},{name: 'custrecord_clu_fw9'}]
		});*/

		var isBefLoad = true;
		oIALConfiguration = _getIALConfiguration(null, isBefLoad);// JSON.parse(oIALBASEConfigurationSrc[0]['custrecord_clu_fw9']);

		var IALConfiguration_Fld = form.getField('custpage_ial_configuration');
		if (IALConfiguration_Fld != null) {
			nlapiLogExecution('AUDIT', 'Defect addfield', 'IALConfiguration IS present, going to set value and visibility');
      	var IALConfiguration_Fld2 = form.getField('custpage_ial_configuration2');
      	if(IALConfiguration_Fld2 != null){
            var configurationStr = JSON.stringify(oIALConfiguration);
            var configStr2 = '';
            if(configurationStr.length > 100000){
              configStr2 = configurationStr.substring(100000, configurationStr.length);
              configurationStr = configurationStr.substring(0, 100000);
            }
			IALConfiguration_Fld.setDisplayType('hidden').setDefaultValue(configurationStr);
			IALConfiguration_Fld2.setDisplayType('hidden').setDefaultValue(configStr2);
        }else{
			IALConfiguration_Fld.setDisplayType('hidden').setDefaultValue(JSON.stringify(oIALConfiguration));
        }
	}
	else {
			nlapiLogExecution('AUDIT', 'Defect addfield', 'IALConfiguration IS NOT present, going to create field, set value and visibility');

      	var configurationStr = JSON.stringify(oIALConfiguration);
      	var configStr2 = '';
      	if(configurationStr.length > 100000){
          configStr2 = configurationStr.substring(100000, configurationStr.length);
          configurationStr = configurationStr.substring(0, 100000);
        }
      
			form.addField('custpage_ial_configuration',
				'longtext',
				'IAL Configuration')
				.setDisplayType('hidden')
			.setDefaultValue(configurationStr);

      	if(configStr2 != ''){
          form.addField('custpage_ial_configuration2',
              'longtext',
              'IAL Configuration')
              .setDisplayType('hidden')
              .setDefaultValue(configStr2);
		}
	}


		prepareDataForPrint_BeforeLoad(type, form);

		setFieldDisplay_BeforeLoad(type, form);
	}
}

function Duedate_beforeSubmit(type) {
	if (type != 'xedit') {
		var shouldIRunFromTransactionSrv = _shouldIRunStandAlone(type, 'beforeSubmit');
		if (!shouldIRunFromTransactionSrv && type != 'delete') {
			nlapiLogExecution("AUDIT", "IAL_NumberingUE beforeSubmit  shouldIRunFromTransactionSrv", "returning, IAL should not run in this context ");
			return;
		}
		autoCalcDueDates_BeforeSubmit(type);
	}
}

function Duedate_afterSubmit(type) {
	if (type != 'xedit') {
		var shouldIRunFromTransactionSrv = _shouldIRunStandAlone(type);
		if (!shouldIRunFromTransactionSrv) {
			nlapiLogExecution("AUDIT", "IAL_DueDateUE afterSubmit ", "returning, IAL should not run in this context ");
			return;
		}
		autoCalcDueDates_AfterSubmit(type);
	}
}