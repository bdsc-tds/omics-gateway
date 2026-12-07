import { A as e, B as t, Q as n, V as r, X as i, Z as a, at as o, b as s, c, it as l, n as u, nt as d, o as f, p, rt as m, s as h, st as g, t as _, tt as v, y } from "./index-BL5KKRfQ-DBUgoiez.js";
//#region node_modules/scheduler/cjs/scheduler.production.js
var b = /* @__PURE__ */ o(((e) => {
	function t(e, t) {
		var n = e.length;
		e.push(t);
		a: for (; 0 < n;) {
			var r = n - 1 >>> 1, a = e[r];
			if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
			else break a;
		}
	}
	function n(e) {
		return e.length === 0 ? null : e[0];
	}
	function r(e) {
		if (e.length === 0) return null;
		var t = e[0], n = e.pop();
		if (n !== t) {
			e[0] = n;
			a: for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
				var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
				if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
				else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
				else break a;
			}
		}
		return t;
	}
	function i(e, t) {
		var n = e.sortIndex - t.sortIndex;
		return n === 0 ? e.id - t.id : n;
	}
	if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
		var a = performance;
		e.unstable_now = function() {
			return a.now();
		};
	} else {
		var o = Date, s = o.now();
		e.unstable_now = function() {
			return o.now() - s;
		};
	}
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, y = typeof setImmediate < "u" ? setImmediate : null;
	function b(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function ee(e) {
		if (h = !1, b(e), !m) if (n(c) !== null) m = !0, te || (te = !0, x());
		else {
			var t = n(l);
			t !== null && S(ee, t.startTime - e);
		}
	}
	var te = !1, ne = -1, re = 5, ie = -1;
	function ae() {
		return g ? !0 : !(e.unstable_now() - ie < re);
	}
	function oe() {
		if (g = !1, te) {
			var t = e.unstable_now();
			ie = t;
			var i = !0;
			try {
				a: {
					m = !1, h && (h = !1, v(ne), ne = -1), p = !0;
					var a = f;
					try {
						b: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && ae());) {
								var o = d.callback;
								if (typeof o == "function") {
									d.callback = null, f = d.priorityLevel;
									var s = o(d.expirationTime <= t);
									if (t = e.unstable_now(), typeof s == "function") {
										d.callback = s, b(t), i = !0;
										break b;
									}
									d === n(c) && r(c), b(t);
								} else r(c);
								d = n(c);
							}
							if (d !== null) i = !0;
							else {
								var u = n(l);
								u !== null && S(ee, u.startTime - t), i = !1;
							}
						}
						break a;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? x() : te = !1;
			}
		}
	}
	var x;
	if (typeof y == "function") x = function() {
		y(oe);
	};
	else if (typeof MessageChannel < "u") {
		var se = new MessageChannel(), ce = se.port2;
		se.port1.onmessage = oe, x = function() {
			ce.postMessage(null);
		};
	} else x = function() {
		_(oe, 0);
	};
	function S(t, n) {
		ne = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : re = 0 < e ? Math.floor(1e3 / e) : 5;
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_next = function(e) {
		switch (f) {
			case 1:
			case 2:
			case 3:
				var t = 3;
				break;
			default: t = f;
		}
		var n = f;
		f = t;
		try {
			return e();
		} finally {
			f = n;
		}
	}, e.unstable_requestPaint = function() {
		g = !0;
	}, e.unstable_runWithPriority = function(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: e = 3;
		}
		var n = f;
		f = e;
		try {
			return t();
		} finally {
			f = n;
		}
	}, e.unstable_scheduleCallback = function(r, i, a) {
		var o = e.unstable_now();
		switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, r) {
			case 1:
				var s = -1;
				break;
			case 2:
				s = 250;
				break;
			case 5:
				s = 1073741823;
				break;
			case 4:
				s = 1e4;
				break;
			default: s = 5e3;
		}
		return s = a + s, r = {
			id: u++,
			callback: i,
			priorityLevel: r,
			startTime: a,
			expirationTime: s,
			sortIndex: -1
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(ne), ne = -1) : h = !0, S(ee, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, te || (te = !0, x()))), r;
	}, e.unstable_shouldYield = ae, e.unstable_wrapCallback = function(e) {
		var t = f;
		return function() {
			var n = f;
			f = t;
			try {
				return e.apply(this, arguments);
			} finally {
				f = n;
			}
		};
	};
})), ee = /* @__PURE__ */ o(((e) => {
	m(), l.env.NODE_ENV !== "production" && (function() {
		function t() {
			if (ee = !1, ie) {
				var t = e.unstable_now();
				x = t;
				var n = !0;
				try {
					a: {
						y = !1, b && (b = !1, ne(ae), ae = -1), v = !0;
						var a = _;
						try {
							b: {
								for (o(t), g = r(p); g !== null && !(g.expirationTime > t && c());) {
									var u = g.callback;
									if (typeof u == "function") {
										g.callback = null, _ = g.priorityLevel;
										var d = u(g.expirationTime <= t);
										if (t = e.unstable_now(), typeof d == "function") {
											g.callback = d, o(t), n = !0;
											break b;
										}
										g === r(p) && i(p), o(t);
									} else i(p);
									g = r(p);
								}
								if (g !== null) n = !0;
								else {
									var f = r(m);
									f !== null && l(s, f.startTime - t), n = !1;
								}
							}
							break a;
						} finally {
							g = null, _ = a, v = !1;
						}
						n = void 0;
					}
				} finally {
					n ? se() : ie = !1;
				}
			}
		}
		function n(e, t) {
			var n = e.length;
			e.push(t);
			a: for (; 0 < n;) {
				var r = n - 1 >>> 1, i = e[r];
				if (0 < a(i, t)) e[r] = t, e[n] = i, n = r;
				else break a;
			}
		}
		function r(e) {
			return e.length === 0 ? null : e[0];
		}
		function i(e) {
			if (e.length === 0) return null;
			var t = e[0], n = e.pop();
			if (n !== t) {
				e[0] = n;
				a: for (var r = 0, i = e.length, o = i >>> 1; r < o;) {
					var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
					if (0 > a(c, n)) l < i && 0 > a(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
					else if (l < i && 0 > a(u, n)) e[r] = u, e[l] = n, r = l;
					else break a;
				}
			}
			return t;
		}
		function a(e, t) {
			var n = e.sortIndex - t.sortIndex;
			return n === 0 ? e.id - t.id : n;
		}
		function o(e) {
			for (var t = r(m); t !== null;) {
				if (t.callback === null) i(m);
				else if (t.startTime <= e) i(m), t.sortIndex = t.expirationTime, n(p, t);
				else break;
				t = r(m);
			}
		}
		function s(e) {
			if (b = !1, o(e), !y) if (r(p) !== null) y = !0, ie || (ie = !0, se());
			else {
				var t = r(m);
				t !== null && l(s, t.startTime - e);
			}
		}
		function c() {
			return ee ? !0 : !(e.unstable_now() - x < oe);
		}
		function l(t, n) {
			ae = te(function() {
				t(e.unstable_now());
			}, n);
		}
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error()), e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
			var u = performance;
			e.unstable_now = function() {
				return u.now();
			};
		} else {
			var d = Date, f = d.now();
			e.unstable_now = function() {
				return d.now() - f;
			};
		}
		var p = [], m = [], h = 1, g = null, _ = 3, v = !1, y = !1, b = !1, ee = !1, te = typeof setTimeout == "function" ? setTimeout : null, ne = typeof clearTimeout == "function" ? clearTimeout : null, re = typeof setImmediate < "u" ? setImmediate : null, ie = !1, ae = -1, oe = 5, x = -1;
		if (typeof re == "function") var se = function() {
			re(t);
		};
		else if (typeof MessageChannel < "u") {
			var ce = new MessageChannel(), S = ce.port2;
			ce.port1.onmessage = t, se = function() {
				S.postMessage(null);
			};
		} else se = function() {
			te(t, 0);
		};
		e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
			e.callback = null;
		}, e.unstable_forceFrameRate = function(e) {
			0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : oe = 0 < e ? Math.floor(1e3 / e) : 5;
		}, e.unstable_getCurrentPriorityLevel = function() {
			return _;
		}, e.unstable_next = function(e) {
			switch (_) {
				case 1:
				case 2:
				case 3:
					var t = 3;
					break;
				default: t = _;
			}
			var n = _;
			_ = t;
			try {
				return e();
			} finally {
				_ = n;
			}
		}, e.unstable_requestPaint = function() {
			ee = !0;
		}, e.unstable_runWithPriority = function(e, t) {
			switch (e) {
				case 1:
				case 2:
				case 3:
				case 4:
				case 5: break;
				default: e = 3;
			}
			var n = _;
			_ = e;
			try {
				return t();
			} finally {
				_ = n;
			}
		}, e.unstable_scheduleCallback = function(t, i, a) {
			var o = e.unstable_now();
			switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, t) {
				case 1:
					var c = -1;
					break;
				case 2:
					c = 250;
					break;
				case 5:
					c = 1073741823;
					break;
				case 4:
					c = 1e4;
					break;
				default: c = 5e3;
			}
			return c = a + c, t = {
				id: h++,
				callback: i,
				priorityLevel: t,
				startTime: a,
				expirationTime: c,
				sortIndex: -1
			}, a > o ? (t.sortIndex = a, n(m, t), r(p) === null && t === r(m) && (b ? (ne(ae), ae = -1) : b = !0, l(s, a - o))) : (t.sortIndex = c, n(p, t), y || v || (y = !0, ie || (ie = !0, se()))), t;
		}, e.unstable_shouldYield = c, e.unstable_wrapCallback = function(e) {
			var t = _;
			return function() {
				var n = _;
				_ = t;
				try {
					return e.apply(this, arguments);
				} finally {
					_ = n;
				}
			};
		}, typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
	})();
})), te = /* @__PURE__ */ o(((e, t) => {
	m(), l.env.NODE_ENV === "production" ? t.exports = b() : t.exports = ee();
})), ne = /* @__PURE__ */ o(((e) => {
	m();
	var t = te(), n = d(), r = v();
	function i(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function a(e) {
		return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
	}
	function o(e) {
		var t = e, n = e;
		if (e.alternate) for (; t.return;) t = t.return;
		else {
			e = t;
			do
				t = e, t.flags & 4098 && (n = t.return), e = t.return;
			while (e);
		}
		return t.tag === 3 ? n : null;
	}
	function s(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function c(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function u(e) {
		if (o(e) !== e) throw Error(i(188));
	}
	function f(e) {
		var t = e.alternate;
		if (!t) {
			if (t = o(e), t === null) throw Error(i(188));
			return t === e ? e : null;
		}
		for (var n = e, r = t;;) {
			var a = n.return;
			if (a === null) break;
			var s = a.alternate;
			if (s === null) {
				if (r = a.return, r !== null) {
					n = r;
					continue;
				}
				break;
			}
			if (a.child === s.child) {
				for (s = a.child; s;) {
					if (s === n) return u(a), e;
					if (s === r) return u(a), t;
					s = s.sibling;
				}
				throw Error(i(188));
			}
			if (n.return !== r.return) n = a, r = s;
			else {
				for (var c = !1, l = a.child; l;) {
					if (l === n) {
						c = !0, n = a, r = s;
						break;
					}
					if (l === r) {
						c = !0, r = a, n = s;
						break;
					}
					l = l.sibling;
				}
				if (!c) {
					for (l = s.child; l;) {
						if (l === n) {
							c = !0, n = s, r = a;
							break;
						}
						if (l === r) {
							c = !0, r = s, n = a;
							break;
						}
						l = l.sibling;
					}
					if (!c) throw Error(i(189));
				}
			}
			if (n.alternate !== r) throw Error(i(190));
		}
		if (n.tag !== 3) throw Error(i(188));
		return n.stateNode.current === n ? e : t;
	}
	function p(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if (t = p(e), t !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	var h = Object.assign, g = Symbol.for("react.element"), _ = Symbol.for("react.transitional.element"), y = Symbol.for("react.portal"), b = Symbol.for("react.fragment"), ee = Symbol.for("react.strict_mode"), ne = Symbol.for("react.profiler"), re = Symbol.for("react.consumer"), ie = Symbol.for("react.context"), ae = Symbol.for("react.forward_ref"), oe = Symbol.for("react.suspense"), x = Symbol.for("react.suspense_list"), se = Symbol.for("react.memo"), ce = Symbol.for("react.lazy"), S = Symbol.for("react.activity"), le = Symbol.for("react.memo_cache_sentinel"), ue = Symbol.iterator;
	function de(e) {
		return typeof e != "object" || !e ? null : (e = ue && e[ue] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var fe = Symbol.for("react.client.reference");
	function pe(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === fe ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case b: return "Fragment";
			case ne: return "Profiler";
			case ee: return "StrictMode";
			case oe: return "Suspense";
			case x: return "SuspenseList";
			case S: return "Activity";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case y: return "Portal";
			case ie: return e.displayName || "Context";
			case re: return (e._context.displayName || "Context") + ".Consumer";
			case ae:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
			case se: return t = e.displayName || null, t === null ? pe(e.type) || "Memo" : t;
			case ce:
				t = e._payload, e = e._init;
				try {
					return pe(e(t));
				} catch {}
		}
		return null;
	}
	var me = Array.isArray, C = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, w = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, he = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, ge = [], _e = -1;
	function ve(e) {
		return { current: e };
	}
	function ye(e) {
		0 > _e || (e.current = ge[_e], ge[_e] = null, _e--);
	}
	function T(e, t) {
		_e++, ge[_e] = e.current, e.current = t;
	}
	var be = ve(null), xe = ve(null), Se = ve(null), Ce = ve(null);
	function we(e, t) {
		switch (T(Se, t), T(xe, e), T(be, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? of(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = of(t), e = sf(t, e);
			else switch (e) {
				case "svg":
					e = 1;
					break;
				case "math":
					e = 2;
					break;
				default: e = 0;
			}
		}
		ye(be), T(be, e);
	}
	function Te() {
		ye(be), ye(xe), ye(Se);
	}
	function E(e) {
		e.memoizedState !== null && T(Ce, e);
		var t = be.current, n = sf(t, e.type);
		t !== n && (T(xe, e), T(be, n));
	}
	function Ee(e) {
		xe.current === e && (ye(be), ye(xe)), Ce.current === e && (ye(Ce), pp._currentValue = he);
	}
	var De, Oe;
	function ke(e) {
		if (De === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			De = t && t[1] || "", Oe = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + De + e + Oe;
	}
	var Ae = !1;
	function je(e, t) {
		if (!e || Ae) return "";
		Ae = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var r = { DetermineComponentFrameRoot: function() {
				try {
					if (t) {
						var n = function() {
							throw Error();
						};
						if (Object.defineProperty(n.prototype, "props", { set: function() {
							throw Error();
						} }), typeof Reflect == "object" && Reflect.construct) {
							try {
								Reflect.construct(n, []);
							} catch (e) {
								var r = e;
							}
							Reflect.construct(e, [], n);
						} else {
							try {
								n.call();
							} catch (e) {
								r = e;
							}
							e.call(n.prototype);
						}
					} else {
						try {
							throw Error();
						} catch (e) {
							r = e;
						}
						(n = e()) && typeof n.catch == "function" && n.catch(function() {});
					}
				} catch (e) {
					if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
				}
				return [null, null];
			} };
			r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
			i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
			if (o && s) {
				var c = o.split("\n"), l = s.split("\n");
				for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
				for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
				if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
				for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
					if (r !== 1 || i !== 1) do
						if (r--, i--, 0 > i || c[r] !== l[i]) {
							var u = "\n" + c[r].replace(" at new ", " at ");
							return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
						}
					while (1 <= r && 0 <= i);
					break;
				}
			}
		} finally {
			Ae = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? ke(n) : "";
	}
	function Me(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return ke(e.type);
			case 16: return ke("Lazy");
			case 13: return e.child !== t && t !== null ? ke("Suspense Fallback") : ke("Suspense");
			case 19: return ke("SuspenseList");
			case 0:
			case 15: return je(e.type, !1);
			case 11: return je(e.type.render, !1);
			case 1: return je(e.type, !0);
			case 31: return ke("Activity");
			default: return "";
		}
	}
	function Ne(e) {
		try {
			var t = "", n = null;
			do
				t += Me(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var Pe = Object.prototype.hasOwnProperty, Fe = t.unstable_scheduleCallback, Ie = t.unstable_cancelCallback, Le = t.unstable_shouldYield, Re = t.unstable_requestPaint, ze = t.unstable_now, Be = t.unstable_getCurrentPriorityLevel, Ve = t.unstable_ImmediatePriority, He = t.unstable_UserBlockingPriority, Ue = t.unstable_NormalPriority, We = t.unstable_LowPriority, Ge = t.unstable_IdlePriority, Ke = t.log, qe = t.unstable_setDisableYieldValue, Je = null, Ye = null;
	function Xe(e) {
		if (typeof Ke == "function" && qe(e), Ye && typeof Ye.setStrictMode == "function") try {
			Ye.setStrictMode(Je, e);
		} catch {}
	}
	var Ze = Math.clz32 ? Math.clz32 : et, Qe = Math.log, $e = Math.LN2;
	function et(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - (Qe(e) / $e | 0) | 0;
	}
	var tt = 256, nt = 262144, rt = 4194304;
	function it(e) {
		var t = e & 42;
		if (t !== 0) return t;
		switch (e & -e) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64: return 64;
			case 128: return 128;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072: return e & 261888;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return e & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return e & 62914560;
			case 67108864: return 67108864;
			case 134217728: return 134217728;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 1073741824: return 0;
			default: return e;
		}
	}
	function at(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 134217727;
		return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = it(n))) : i = it(o) : i = it(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = it(n))) : i = it(o)) : i = it(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function ot(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function st(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return t + 250;
			case 16:
			case 32:
			case 128:
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return t + 5e3;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return -1;
			case 67108864:
			case 134217728:
			case 268435456:
			case 536870912:
			case 1073741824: return -1;
			default: return -1;
		}
	}
	function ct() {
		var e = rt;
		return rt <<= 1, !(rt & 62914560) && (rt = 4194304), e;
	}
	function lt(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function ut(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function dt(e, t, n, r, i, a) {
		var o = e.pendingLanes;
		e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
		var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
		for (n = o & ~n; 0 < n;) {
			var u = 31 - Ze(n), d = 1 << u;
			s[u] = 0, c[u] = -1;
			var f = l[u];
			if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
				var p = f[u];
				p !== null && (p.lane &= -536870913);
			}
			n &= ~d;
		}
		r !== 0 && ft(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function ft(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - Ze(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 1073741824 | n & 261930;
	}
	function pt(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - Ze(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function mt(e, t) {
		var n = t & -t;
		return n = n & 42 ? 1 : ht(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function ht(e) {
		switch (e) {
			case 2:
				e = 1;
				break;
			case 8:
				e = 4;
				break;
			case 32:
				e = 16;
				break;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152:
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432:
				e = 128;
				break;
			case 268435456:
				e = 134217728;
				break;
			default: e = 0;
		}
		return e;
	}
	function gt(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 134217727 ? 32 : 268435456 : 8 : 2;
	}
	function _t() {
		var e = w.p;
		return e === 0 ? (e = window.event, e === void 0 ? 32 : kp(e.type)) : e;
	}
	function vt(e, t) {
		var n = w.p;
		try {
			return w.p = e, t();
		} finally {
			w.p = n;
		}
	}
	var yt = Math.random().toString(36).slice(2), bt = "__reactFiber$" + yt, xt = "__reactProps$" + yt, St = "__reactContainer$" + yt, Ct = "__reactEvents$" + yt, wt = "__reactListeners$" + yt, Tt = "__reactHandles$" + yt, Et = "__reactResources$" + yt, Dt = "__reactMarker$" + yt;
	function Ot(e) {
		delete e[bt], delete e[xt], delete e[Ct], delete e[wt], delete e[Tt];
	}
	function kt(e) {
		var t = e[bt];
		if (t) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[St] || n[bt]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = kf(e); e !== null;) {
					if (n = e[bt]) return n;
					e = kf(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function At(e) {
		if (e = e[bt] || e[St]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function jt(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(i(33));
	}
	function Mt(e) {
		var t = e[Et];
		return t ||= e[Et] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		}, t;
	}
	function Nt(e) {
		e[Dt] = !0;
	}
	var Pt = /* @__PURE__ */ new Set(), Ft = {};
	function It(e, t) {
		Lt(e, t), Lt(e + "Capture", t);
	}
	function Lt(e, t) {
		for (Ft[e] = t, e = 0; e < t.length; e++) Pt.add(t[e]);
	}
	var Rt = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), zt = {}, Bt = {};
	function Vt(e) {
		return Pe.call(Bt, e) ? !0 : Pe.call(zt, e) ? !1 : Rt.test(e) ? Bt[e] = !0 : (zt[e] = !0, !1);
	}
	function Ht(e, t, n) {
		if (Vt(t)) if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
					e.removeAttribute(t);
					return;
				case "boolean":
					var r = t.toLowerCase().slice(0, 5);
					if (r !== "data-" && r !== "aria-") {
						e.removeAttribute(t);
						return;
					}
			}
			e.setAttribute(t, "" + n);
		}
	}
	function Ut(e, t, n) {
		if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(t);
					return;
			}
			e.setAttribute(t, "" + n);
		}
	}
	function Wt(e, t, n, r) {
		if (r === null) e.removeAttribute(n);
		else {
			switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(n);
					return;
			}
			e.setAttributeNS(t, n, "" + r);
		}
	}
	function Gt(e) {
		switch (typeof e) {
			case "bigint":
			case "boolean":
			case "number":
			case "string":
			case "undefined": return e;
			case "object": return e;
			default: return "";
		}
	}
	function Kt(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function qt(e, t, n) {
		var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
		if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
			var i = r.get, a = r.set;
			return Object.defineProperty(e, t, {
				configurable: !0,
				get: function() {
					return i.call(this);
				},
				set: function(e) {
					n = "" + e, a.call(this, e);
				}
			}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
				getValue: function() {
					return n;
				},
				setValue: function(e) {
					n = "" + e;
				},
				stopTracking: function() {
					e._valueTracker = null, delete e[t];
				}
			};
		}
	}
	function Jt(e) {
		if (!e._valueTracker) {
			var t = Kt(e) ? "checked" : "value";
			e._valueTracker = qt(e, t, "" + e[t]);
		}
	}
	function Yt(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = Kt(e) ? e.checked ? "true" : "false" : e.value), e = r, e === n ? !1 : (t.setValue(e), !0);
	}
	function Xt(e) {
		if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	var Zt = /[\n"\\]/g;
	function Qt(e) {
		return e.replace(Zt, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function $t(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Gt(t)) : e.value !== "" + Gt(t) && (e.value = "" + Gt(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : tn(e, o, Gt(n)) : tn(e, o, Gt(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + Gt(s) : e.removeAttribute("name");
	}
	function en(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				Jt(e);
				return;
			}
			n = n == null ? "" : "" + Gt(n), t = t == null ? n : "" + Gt(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), Jt(e);
	}
	function tn(e, t, n) {
		t === "number" && Xt(e.ownerDocument) === e || e.defaultValue === "" + n || (e.defaultValue = "" + n);
	}
	function nn(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + Gt(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function rn(e, t, n) {
		if (t != null && (t = "" + Gt(t), t !== e.value && (e.value = t), n == null)) {
			e.defaultValue !== t && (e.defaultValue = t);
			return;
		}
		e.defaultValue = n == null ? "" : "" + Gt(n);
	}
	function an(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(i(92));
				if (me(r)) {
					if (1 < r.length) throw Error(i(93));
					r = r[0];
				}
				n = r;
			}
			n ??= "", t = n;
		}
		n = Gt(t), e.defaultValue = n, r = e.textContent, r === n && r !== "" && r !== null && (e.value = r), Jt(e);
	}
	function on(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var sn = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function cn(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || sn.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function ln(e, t, n) {
		if (t != null && typeof t != "object") throw Error(i(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "");
			for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && cn(e, a, r);
		} else for (var o in t) t.hasOwnProperty(o) && cn(e, o, t[o]);
	}
	function un(e) {
		if (e.indexOf("-") === -1) return !1;
		switch (e) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var dn = /* @__PURE__ */ new Map([
		["acceptCharset", "accept-charset"],
		["htmlFor", "for"],
		["httpEquiv", "http-equiv"],
		["crossOrigin", "crossorigin"],
		["accentHeight", "accent-height"],
		["alignmentBaseline", "alignment-baseline"],
		["arabicForm", "arabic-form"],
		["baselineShift", "baseline-shift"],
		["capHeight", "cap-height"],
		["clipPath", "clip-path"],
		["clipRule", "clip-rule"],
		["colorInterpolation", "color-interpolation"],
		["colorInterpolationFilters", "color-interpolation-filters"],
		["colorProfile", "color-profile"],
		["colorRendering", "color-rendering"],
		["dominantBaseline", "dominant-baseline"],
		["enableBackground", "enable-background"],
		["fillOpacity", "fill-opacity"],
		["fillRule", "fill-rule"],
		["floodColor", "flood-color"],
		["floodOpacity", "flood-opacity"],
		["fontFamily", "font-family"],
		["fontSize", "font-size"],
		["fontSizeAdjust", "font-size-adjust"],
		["fontStretch", "font-stretch"],
		["fontStyle", "font-style"],
		["fontVariant", "font-variant"],
		["fontWeight", "font-weight"],
		["glyphName", "glyph-name"],
		["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
		["glyphOrientationVertical", "glyph-orientation-vertical"],
		["horizAdvX", "horiz-adv-x"],
		["horizOriginX", "horiz-origin-x"],
		["imageRendering", "image-rendering"],
		["letterSpacing", "letter-spacing"],
		["lightingColor", "lighting-color"],
		["markerEnd", "marker-end"],
		["markerMid", "marker-mid"],
		["markerStart", "marker-start"],
		["overlinePosition", "overline-position"],
		["overlineThickness", "overline-thickness"],
		["paintOrder", "paint-order"],
		["panose-1", "panose-1"],
		["pointerEvents", "pointer-events"],
		["renderingIntent", "rendering-intent"],
		["shapeRendering", "shape-rendering"],
		["stopColor", "stop-color"],
		["stopOpacity", "stop-opacity"],
		["strikethroughPosition", "strikethrough-position"],
		["strikethroughThickness", "strikethrough-thickness"],
		["strokeDasharray", "stroke-dasharray"],
		["strokeDashoffset", "stroke-dashoffset"],
		["strokeLinecap", "stroke-linecap"],
		["strokeLinejoin", "stroke-linejoin"],
		["strokeMiterlimit", "stroke-miterlimit"],
		["strokeOpacity", "stroke-opacity"],
		["strokeWidth", "stroke-width"],
		["textAnchor", "text-anchor"],
		["textDecoration", "text-decoration"],
		["textRendering", "text-rendering"],
		["transformOrigin", "transform-origin"],
		["underlinePosition", "underline-position"],
		["underlineThickness", "underline-thickness"],
		["unicodeBidi", "unicode-bidi"],
		["unicodeRange", "unicode-range"],
		["unitsPerEm", "units-per-em"],
		["vAlphabetic", "v-alphabetic"],
		["vHanging", "v-hanging"],
		["vIdeographic", "v-ideographic"],
		["vMathematical", "v-mathematical"],
		["vectorEffect", "vector-effect"],
		["vertAdvY", "vert-adv-y"],
		["vertOriginX", "vert-origin-x"],
		["vertOriginY", "vert-origin-y"],
		["wordSpacing", "word-spacing"],
		["writingMode", "writing-mode"],
		["xmlnsXlink", "xmlns:xlink"],
		["xHeight", "x-height"]
	]), fn = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function pn(e) {
		return fn.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function mn() {}
	var hn = null;
	function gn(e) {
		return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var _n = null, vn = null;
	function yn(e) {
		var t = At(e);
		if (t && (e = t.stateNode)) {
			var n = e[xt] || null;
			a: switch (e = t.stateNode, t.type) {
				case "input":
					if ($t(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + Qt("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var a = r[xt] || null;
								if (!a) throw Error(i(90));
								$t(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
							}
						}
						for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && Yt(r);
					}
					break a;
				case "textarea":
					rn(e, n.value, n.defaultValue);
					break a;
				case "select": t = n.value, t != null && nn(e, !!n.multiple, t, !1);
			}
		}
	}
	var bn = !1;
	function xn(e, t, n) {
		if (bn) return e(t, n);
		bn = !0;
		try {
			return e(t);
		} finally {
			if (bn = !1, (_n !== null || vn !== null) && (Iu(), _n && (t = _n, e = vn, vn = _n = null, yn(t), e))) for (t = 0; t < e.length; t++) yn(e[t]);
		}
	}
	function Sn(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[xt] || null;
		if (r === null) return null;
		n = r[t];
		a: switch (t) {
			case "onClick":
			case "onClickCapture":
			case "onDoubleClick":
			case "onDoubleClickCapture":
			case "onMouseDown":
			case "onMouseDownCapture":
			case "onMouseMove":
			case "onMouseMoveCapture":
			case "onMouseUp":
			case "onMouseUpCapture":
			case "onMouseEnter":
				(r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
				break a;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != "function") throw Error(i(231, t, typeof n));
		return n;
	}
	var Cn = !(typeof window > "u" || window.document === void 0 || window.document.createElement === void 0), wn = !1;
	if (Cn) try {
		var Tn = {};
		Object.defineProperty(Tn, "passive", { get: function() {
			wn = !0;
		} }), window.addEventListener("test", Tn, Tn), window.removeEventListener("test", Tn, Tn);
	} catch {
		wn = !1;
	}
	var En = null, Dn = null, On = null;
	function kn() {
		if (On) return On;
		var e, t = Dn, n = t.length, r, i = "value" in En ? En.value : En.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return On = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function An(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function jn() {
		return !0;
	}
	function Mn() {
		return !1;
	}
	function Nn(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? jn : Mn, this.isPropagationStopped = Mn, this;
		}
		return h(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = jn);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = jn);
			},
			persist: function() {},
			isPersistent: jn
		}), t;
	}
	var Pn = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, Fn = Nn(Pn), In = h({}, Pn, {
		view: 0,
		detail: 0
	}), Ln = Nn(In), Rn, zn, Bn, Vn = h({}, In, {
		screenX: 0,
		screenY: 0,
		clientX: 0,
		clientY: 0,
		pageX: 0,
		pageY: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		getModifierState: Qn,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== Bn && (Bn && e.type === "mousemove" ? (Rn = e.screenX - Bn.screenX, zn = e.screenY - Bn.screenY) : zn = Rn = 0, Bn = e), Rn);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : zn;
		}
	}), Hn = Nn(Vn), Un = Nn(h({}, Vn, { dataTransfer: 0 })), Wn = Nn(h({}, In, { relatedTarget: 0 })), Gn = Nn(h({}, Pn, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Kn = Nn(h({}, Pn, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), qn = Nn(h({}, Pn, { data: 0 })), Jn = {
		Esc: "Escape",
		Spacebar: " ",
		Left: "ArrowLeft",
		Up: "ArrowUp",
		Right: "ArrowRight",
		Down: "ArrowDown",
		Del: "Delete",
		Win: "OS",
		Menu: "ContextMenu",
		Apps: "ContextMenu",
		Scroll: "ScrollLock",
		MozPrintableKey: "Unidentified"
	}, Yn = {
		8: "Backspace",
		9: "Tab",
		12: "Clear",
		13: "Enter",
		16: "Shift",
		17: "Control",
		18: "Alt",
		19: "Pause",
		20: "CapsLock",
		27: "Escape",
		32: " ",
		33: "PageUp",
		34: "PageDown",
		35: "End",
		36: "Home",
		37: "ArrowLeft",
		38: "ArrowUp",
		39: "ArrowRight",
		40: "ArrowDown",
		45: "Insert",
		46: "Delete",
		112: "F1",
		113: "F2",
		114: "F3",
		115: "F4",
		116: "F5",
		117: "F6",
		118: "F7",
		119: "F8",
		120: "F9",
		121: "F10",
		122: "F11",
		123: "F12",
		144: "NumLock",
		145: "ScrollLock",
		224: "Meta"
	}, Xn = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function Zn(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = Xn[e]) ? !!t[e] : !1;
	}
	function Qn() {
		return Zn;
	}
	var $n = Nn(h({}, In, {
		key: function(e) {
			if (e.key) {
				var t = Jn[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = An(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Yn[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: Qn,
		charCode: function(e) {
			return e.type === "keypress" ? An(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? An(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), er = Nn(h({}, Vn, {
		pointerId: 0,
		width: 0,
		height: 0,
		pressure: 0,
		tangentialPressure: 0,
		tiltX: 0,
		tiltY: 0,
		twist: 0,
		pointerType: 0,
		isPrimary: 0
	})), tr = Nn(h({}, In, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: Qn
	})), nr = Nn(h({}, Pn, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), rr = Nn(h({}, Vn, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), ir = Nn(h({}, Pn, {
		newState: 0,
		oldState: 0
	})), ar = [
		9,
		13,
		27,
		32
	], or = Cn && "CompositionEvent" in window, sr = null;
	Cn && "documentMode" in document && (sr = document.documentMode);
	var cr = Cn && "TextEvent" in window && !sr, lr = Cn && (!or || sr && 8 < sr && 11 >= sr), ur = " ", dr = !1;
	function fr(e, t) {
		switch (e) {
			case "keyup": return ar.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function pr(e) {
		return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
	}
	var mr = !1;
	function hr(e, t) {
		switch (e) {
			case "compositionend": return pr(t);
			case "keypress": return t.which === 32 ? (dr = !0, ur) : null;
			case "textInput": return e = t.data, e === ur && dr ? null : e;
			default: return null;
		}
	}
	function gr(e, t) {
		if (mr) return e === "compositionend" || !or && fr(e, t) ? (e = kn(), On = Dn = En = null, mr = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return lr && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var _r = {
		color: !0,
		date: !0,
		datetime: !0,
		"datetime-local": !0,
		email: !0,
		month: !0,
		number: !0,
		password: !0,
		range: !0,
		search: !0,
		tel: !0,
		text: !0,
		time: !0,
		url: !0,
		week: !0
	};
	function vr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!_r[e.type] : t === "textarea";
	}
	function yr(e, t, n, r) {
		_n ? vn ? vn.push(r) : vn = [r] : _n = r, t = Ud(t, "onChange"), 0 < t.length && (n = new Fn("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var br = null, xr = null;
	function Sr(e) {
		Id(e, 0);
	}
	function Cr(e) {
		if (Yt(jt(e))) return e;
	}
	function wr(e, t) {
		if (e === "change") return t;
	}
	var Tr = !1;
	if (Cn) {
		var Er;
		if (Cn) {
			var Dr = "oninput" in document;
			if (!Dr) {
				var Or = document.createElement("div");
				Or.setAttribute("oninput", "return;"), Dr = typeof Or.oninput == "function";
			}
			Er = Dr;
		} else Er = !1;
		Tr = Er && (!document.documentMode || 9 < document.documentMode);
	}
	function kr() {
		br && (br.detachEvent("onpropertychange", Ar), xr = br = null);
	}
	function Ar(e) {
		if (e.propertyName === "value" && Cr(xr)) {
			var t = [];
			yr(t, xr, e, gn(e)), xn(Sr, t);
		}
	}
	function jr(e, t, n) {
		e === "focusin" ? (kr(), br = t, xr = n, br.attachEvent("onpropertychange", Ar)) : e === "focusout" && kr();
	}
	function Mr(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return Cr(xr);
	}
	function Nr(e, t) {
		if (e === "click") return Cr(t);
	}
	function Pr(e, t) {
		if (e === "input" || e === "change") return Cr(t);
	}
	function Fr(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var Ir = typeof Object.is == "function" ? Object.is : Fr;
	function Lr(e, t) {
		if (Ir(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!Pe.call(t, i) || !Ir(e[i], t[i])) return !1;
		}
		return !0;
	}
	function Rr(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function zr(e, t) {
		var n = Rr(e);
		e = 0;
		for (var r; n;) {
			if (n.nodeType === 3) {
				if (r = e + n.textContent.length, e <= t && r >= t) return {
					node: n,
					offset: t - e
				};
				e = r;
			}
			a: {
				for (; n;) {
					if (n.nextSibling) {
						n = n.nextSibling;
						break a;
					}
					n = n.parentNode;
				}
				n = void 0;
			}
			n = Rr(n);
		}
	}
	function Br(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Br(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function Vr(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = Xt(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = Xt(e.document);
		}
		return t;
	}
	function Hr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var Ur = Cn && "documentMode" in document && 11 >= document.documentMode, Wr = null, Gr = null, Kr = null, qr = !1;
	function Jr(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		qr || Wr == null || Wr !== Xt(r) || (r = Wr, "selectionStart" in r && Hr(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), Kr && Lr(Kr, r) || (Kr = r, r = Ud(Gr, "onSelect"), 0 < r.length && (t = new Fn("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = Wr)));
	}
	function Yr(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var Xr = {
		animationend: Yr("Animation", "AnimationEnd"),
		animationiteration: Yr("Animation", "AnimationIteration"),
		animationstart: Yr("Animation", "AnimationStart"),
		transitionrun: Yr("Transition", "TransitionRun"),
		transitionstart: Yr("Transition", "TransitionStart"),
		transitioncancel: Yr("Transition", "TransitionCancel"),
		transitionend: Yr("Transition", "TransitionEnd")
	}, Zr = {}, Qr = {};
	Cn && (Qr = document.createElement("div").style, "AnimationEvent" in window || (delete Xr.animationend.animation, delete Xr.animationiteration.animation, delete Xr.animationstart.animation), "TransitionEvent" in window || delete Xr.transitionend.transition);
	function $r(e) {
		if (Zr[e]) return Zr[e];
		if (!Xr[e]) return e;
		var t = Xr[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in Qr) return Zr[e] = t[n];
		return e;
	}
	var ei = $r("animationend"), ti = $r("animationiteration"), ni = $r("animationstart"), ri = $r("transitionrun"), ii = $r("transitionstart"), ai = $r("transitioncancel"), oi = $r("transitionend"), si = /* @__PURE__ */ new Map(), ci = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	ci.push("scrollEnd");
	function D(e, t) {
		si.set(e, t), It(t, [e]);
	}
	var li = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof l == "object" && typeof l.emit == "function") {
			l.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, ui = [], di = 0, fi = 0;
	function pi() {
		for (var e = di, t = fi = di = 0; t < e;) {
			var n = ui[t];
			ui[t++] = null;
			var r = ui[t];
			ui[t++] = null;
			var i = ui[t];
			ui[t++] = null;
			var a = ui[t];
			if (ui[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && _i(n, i, a);
		}
	}
	function mi(e, t, n, r) {
		ui[di++] = e, ui[di++] = t, ui[di++] = n, ui[di++] = r, fi |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
	}
	function hi(e, t, n, r) {
		return mi(e, t, n, r), vi(e);
	}
	function gi(e, t) {
		return mi(e, null, null, t), vi(e);
	}
	function _i(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - Ze(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function vi(e) {
		if (50 < Du) throw Du = 0, Ou = null, Error(i(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var yi = {};
	function bi(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function xi(e, t, n, r) {
		return new bi(e, t, n, r);
	}
	function Si(e) {
		return e = e.prototype, !(!e || !e.isReactComponent);
	}
	function Ci(e, t) {
		var n = e.alternate;
		return n === null ? (n = xi(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 65011712, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function wi(e, t) {
		e.flags &= 65011714;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function Ti(e, t, n, r, a, o) {
		var s = 0;
		if (r = e, typeof e == "function") Si(e) && (s = 1);
		else if (typeof e == "string") s = ip(e, n, be.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else a: switch (e) {
			case S: return e = xi(31, n, t, a), e.elementType = S, e.lanes = o, e;
			case b: return Ei(n.children, a, o, t);
			case ee:
				s = 8, a |= 24;
				break;
			case ne: return e = xi(12, n, t, a | 2), e.elementType = ne, e.lanes = o, e;
			case oe: return e = xi(13, n, t, a), e.elementType = oe, e.lanes = o, e;
			case x: return e = xi(19, n, t, a), e.elementType = x, e.lanes = o, e;
			default:
				if (typeof e == "object" && e) switch (e.$$typeof) {
					case ie:
						s = 10;
						break a;
					case re:
						s = 9;
						break a;
					case ae:
						s = 11;
						break a;
					case se:
						s = 14;
						break a;
					case ce:
						s = 16, r = null;
						break a;
				}
				s = 29, n = Error(i(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = xi(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function Ei(e, t, n, r) {
		return e = xi(7, e, r, t), e.lanes = n, e;
	}
	function Di(e, t, n) {
		return e = xi(6, e, null, t), e.lanes = n, e;
	}
	function Oi(e) {
		var t = xi(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function ki(e, t, n) {
		return t = xi(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var Ai = /* @__PURE__ */ new WeakMap();
	function ji(e, t) {
		if (typeof e == "object" && e) {
			var n = Ai.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: Ne(t)
			}, Ai.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: Ne(t)
		};
	}
	var Mi = [], Ni = 0, Pi = null, Fi = 0, Ii = [], Li = 0, Ri = null, zi = 1, Bi = "";
	function Vi(e, t) {
		Mi[Ni++] = Fi, Mi[Ni++] = Pi, Pi = e, Fi = t;
	}
	function Hi(e, t, n) {
		Ii[Li++] = zi, Ii[Li++] = Bi, Ii[Li++] = Ri, Ri = e;
		var r = zi;
		e = Bi;
		var i = 32 - Ze(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - Ze(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, zi = 1 << 32 - Ze(t) + i | n << i | r, Bi = a + e;
		} else zi = 1 << a | n << i | r, Bi = e;
	}
	function Ui(e) {
		e.return !== null && (Vi(e, 1), Hi(e, 1, 0));
	}
	function Wi(e) {
		for (; e === Pi;) Pi = Mi[--Ni], Mi[Ni] = null, Fi = Mi[--Ni], Mi[Ni] = null;
		for (; e === Ri;) Ri = Ii[--Li], Ii[Li] = null, Bi = Ii[--Li], Ii[Li] = null, zi = Ii[--Li], Ii[Li] = null;
	}
	function Gi(e, t) {
		Ii[Li++] = zi, Ii[Li++] = Bi, Ii[Li++] = Ri, zi = t.id, Bi = t.overflow, Ri = e;
	}
	var Ki = null, qi = null, O = !1, Ji = null, Yi = !1, Xi = Error(i(519));
	function Zi(e) {
		throw ra(ji(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), Xi;
	}
	function Qi(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[bt] = e, t[xt] = r, n) {
			case "dialog":
				L("cancel", t), L("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				L("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < Pd.length; n++) L(Pd[n], t);
				break;
			case "source":
				L("error", t);
				break;
			case "img":
			case "image":
			case "link":
				L("error", t), L("load", t);
				break;
			case "details":
				L("toggle", t);
				break;
			case "input":
				L("invalid", t), en(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				L("invalid", t);
				break;
			case "textarea": L("invalid", t), an(t, r.value, r.defaultValue, r.children);
		}
		n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || Yd(t.textContent, n) ? (r.popover != null && (L("beforetoggle", t), L("toggle", t)), r.onScroll != null && L("scroll", t), r.onScrollEnd != null && L("scrollend", t), r.onClick != null && (t.onclick = mn), t = !0) : t = !1, t || Zi(e, !0);
	}
	function $i(e) {
		for (Ki = e.return; Ki;) switch (Ki.tag) {
			case 5:
			case 31:
			case 13:
				Yi = !1;
				return;
			case 27:
			case 3:
				Yi = !0;
				return;
			default: Ki = Ki.return;
		}
	}
	function ea(e) {
		if (e !== Ki) return !1;
		if (!O) return $i(e), O = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || cf(e.type, e.memoizedProps)), n = !n), n && qi && Zi(e), $i(e), t === 13) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			qi = Of(e);
		} else if (t === 31) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			qi = Of(e);
		} else t === 27 ? (t = qi, gf(e.type) ? (e = Df, Df = null, qi = e) : qi = t) : qi = Ki ? Ef(e.stateNode.nextSibling) : null;
		return !0;
	}
	function ta() {
		qi = Ki = null, O = !1;
	}
	function na() {
		var e = Ji;
		return e !== null && (pu === null ? pu = e : pu.push.apply(pu, e), Ji = null), e;
	}
	function ra(e) {
		Ji === null ? Ji = [e] : Ji.push(e);
	}
	var ia = ve(null), aa = null, oa = null;
	function sa(e, t, n) {
		T(ia, t._currentValue), t._currentValue = n;
	}
	function ca(e) {
		e._currentValue = ia.current, ye(ia);
	}
	function la(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function ua(e, t, n, r) {
		var a = e.child;
		for (a !== null && (a.return = e); a !== null;) {
			var o = a.dependencies;
			if (o !== null) {
				var s = a.child;
				o = o.firstContext;
				a: for (; o !== null;) {
					var c = o;
					o = a;
					for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
						o.lanes |= n, c = o.alternate, c !== null && (c.lanes |= n), la(o.return, n, e), r || (s = null);
						break a;
					}
					o = c.next;
				}
			} else if (a.tag === 18) {
				if (s = a.return, s === null) throw Error(i(341));
				s.lanes |= n, o = s.alternate, o !== null && (o.lanes |= n), la(s, n, e), s = null;
			} else s = a.child;
			if (s !== null) s.return = a;
			else for (s = a; s !== null;) {
				if (s === e) {
					s = null;
					break;
				}
				if (a = s.sibling, a !== null) {
					a.return = s.return, s = a;
					break;
				}
				s = s.return;
			}
			a = s;
		}
	}
	function da(e, t, n, r) {
		e = null;
		for (var a = t, o = !1; a !== null;) {
			if (!o) {
				if (a.flags & 524288) o = !0;
				else if (a.flags & 262144) break;
			}
			if (a.tag === 10) {
				var s = a.alternate;
				if (s === null) throw Error(i(387));
				if (s = s.memoizedProps, s !== null) {
					var c = a.type;
					Ir(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (a === Ce.current) {
				if (s = a.alternate, s === null) throw Error(i(387));
				s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [pp] : e.push(pp));
			}
			a = a.return;
		}
		e !== null && ua(t, e, n, r), t.flags |= 262144;
	}
	function fa(e) {
		for (e = e.firstContext; e !== null;) {
			if (!Ir(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function pa(e) {
		aa = e, oa = null, e = e.dependencies, e !== null && (e.firstContext = null);
	}
	function ma(e) {
		return ga(aa, e);
	}
	function ha(e, t) {
		return aa === null && pa(e), ga(e, t);
	}
	function ga(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, oa === null) {
			if (e === null) throw Error(i(308));
			oa = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else oa = oa.next = t;
		return n;
	}
	var _a = typeof AbortController < "u" ? AbortController : function() {
		var e = [], t = this.signal = {
			aborted: !1,
			addEventListener: function(t, n) {
				e.push(n);
			}
		};
		this.abort = function() {
			t.aborted = !0, e.forEach(function(e) {
				return e();
			});
		};
	}, va = t.unstable_scheduleCallback, ya = t.unstable_NormalPriority, ba = {
		$$typeof: ie,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function xa() {
		return {
			controller: new _a(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function Sa(e) {
		e.refCount--, e.refCount === 0 && va(ya, function() {
			e.controller.abort();
		});
	}
	var k = null, A = 0, Ca = 0, wa = null;
	function Ta(e, t) {
		if (k === null) {
			var n = k = [];
			A = 0, Ca = Od(), wa = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return A++, t.then(Ea, Ea), t;
	}
	function Ea() {
		if (--A === 0 && k !== null) {
			wa !== null && (wa.status = "fulfilled");
			var e = k;
			k = null, Ca = 0, wa = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function Da(e, t) {
		var n = [], r = {
			status: "pending",
			value: null,
			reason: null,
			then: function(e) {
				n.push(e);
			}
		};
		return e.then(function() {
			r.status = "fulfilled", r.value = t;
			for (var e = 0; e < n.length; e++) (0, n[e])(t);
		}, function(e) {
			for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
		}), r;
	}
	var Oa = C.S;
	C.S = function(e, t) {
		gu = ze(), typeof t == "object" && t && typeof t.then == "function" && Ta(e, t), Oa !== null && Oa(e, t);
	};
	var ka = ve(null);
	function Aa() {
		var e = ka.current;
		return e === null ? eu.pooledCache : e;
	}
	function ja(e, t) {
		t === null ? T(ka, ka.current) : T(ka, t.pool);
	}
	function Ma() {
		var e = Aa();
		return e === null ? null : {
			parent: ba._currentValue,
			pool: e
		};
	}
	var Na = Error(i(460)), Pa = Error(i(474)), j = Error(i(542)), Fa = { then: function() {} };
	function Ia(e) {
		return e = e.status, e === "fulfilled" || e === "rejected";
	}
	function La(e, t, n) {
		switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(mn, mn), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, Va(e), e;
			default:
				if (typeof t.status == "string") t.then(mn, mn);
				else {
					if (e = eu, e !== null && 100 < e.shellSuspendCounter) throw Error(i(482));
					e = t, e.status = "pending", e.then(function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "fulfilled", n.value = e;
						}
					}, function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "rejected", n.reason = e;
						}
					});
				}
				switch (t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw e = t.reason, Va(e), e;
				}
				throw za = t, Na;
		}
	}
	function Ra(e) {
		try {
			var t = e._init;
			return t(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (za = e, Na) : e;
		}
	}
	var za = null;
	function Ba() {
		if (za === null) throw Error(i(459));
		var e = za;
		return za = null, e;
	}
	function Va(e) {
		if (e === Na || e === j) throw Error(i(483));
	}
	var Ha = null, Ua = 0;
	function Wa(e) {
		var t = Ua;
		return Ua += 1, Ha === null && (Ha = []), La(Ha, e, t);
	}
	function Ga(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function Ka(e, t) {
		throw t.$$typeof === g ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function qa(e) {
		function t(t, n) {
			if (e) {
				var r = t.deletions;
				r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
			}
		}
		function n(n, r) {
			if (!e) return null;
			for (; r !== null;) t(n, r), r = r.sibling;
			return null;
		}
		function r(e) {
			for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
			return t;
		}
		function a(e, t) {
			return e = Ci(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 67108866, n) : (r = r.index, r < n ? (t.flags |= 67108866, n) : r)) : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 67108866), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = Di(n, e.mode, r), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === b ? d(e, t, n.props.children, r, n.key) : t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === ce && Ra(i) === t.type) ? (t = a(t, n.props), Ga(t, n), t.return = e, t) : (t = Ti(n.type, n.key, n.props, null, e.mode, r), Ga(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = ki(n, e.mode, r), t.return = e, t) : (t = a(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, i) {
			return t === null || t.tag !== 7 ? (t = Ei(n, e.mode, r, i), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = Di("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case _: return n = Ti(t.type, t.key, t.props, null, e.mode, n), Ga(n, t), n.return = e, n;
					case y: return t = ki(t, e.mode, n), t.return = e, t;
					case ce: return t = Ra(t), f(e, t, n);
				}
				if (me(t) || de(t)) return t = Ei(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, Wa(t), n);
				if (t.$$typeof === ie) return f(e, ha(e, t), n);
				Ka(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case _: return n.key === i ? l(e, t, n, r) : null;
					case y: return n.key === i ? u(e, t, n, r) : null;
					case ce: return n = Ra(n), p(e, t, n, r);
				}
				if (me(n) || de(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, Wa(n), r);
				if (n.$$typeof === ie) return p(e, t, ha(e, n), r);
				Ka(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case _: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case y: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case ce: return r = Ra(r), m(e, t, n, r, i);
				}
				if (me(r) || de(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, Wa(r), i);
				if (r.$$typeof === ie) return m(e, t, n, ha(t, r), i);
				Ka(t, r);
			}
			return null;
		}
		function h(i, a, s, c) {
			for (var l = null, u = null, d = a, h = a = 0, g = null; d !== null && h < s.length; h++) {
				d.index > h ? (g = d, d = null) : g = d.sibling;
				var _ = p(i, d, s[h], c);
				if (_ === null) {
					d === null && (d = g);
					break;
				}
				e && d && _.alternate === null && t(i, d), a = o(_, a, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
			}
			if (h === s.length) return n(i, d), O && Vi(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) d = f(i, s[h], c), d !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
				return O && Vi(i, h), l;
			}
			for (d = r(d); h < s.length; h++) g = m(d, i, h, s[h], c), g !== null && (e && g.alternate !== null && d.delete(g.key === null ? h : g.key), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), O && Vi(i, h), l;
		}
		function g(a, s, c, l) {
			if (c == null) throw Error(i(151));
			for (var u = null, d = null, h = s, g = s = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
				h.index > g ? (_ = h, h = null) : _ = h.sibling;
				var y = p(a, h, v.value, l);
				if (y === null) {
					h === null && (h = _);
					break;
				}
				e && h && y.alternate === null && t(a, h), s = o(y, s, g), d === null ? u = y : d.sibling = y, d = y, h = _;
			}
			if (v.done) return n(a, h), O && Vi(a, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) v = f(a, v.value, l), v !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
				return O && Vi(a, g), u;
			}
			for (h = r(h); !v.done; g++, v = c.next()) v = m(h, a, g, v.value, l), v !== null && (e && v.alternate !== null && h.delete(v.key === null ? g : v.key), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(a, e);
			}), O && Vi(a, g), u;
		}
		function v(e, r, o, c) {
			if (typeof o == "object" && o && o.type === b && o.key === null && (o = o.props.children), typeof o == "object" && o) {
				switch (o.$$typeof) {
					case _:
						a: {
							for (var l = o.key; r !== null;) {
								if (r.key === l) {
									if (l = o.type, l === b) {
										if (r.tag === 7) {
											n(e, r.sibling), c = a(r, o.props.children), c.return = e, e = c;
											break a;
										}
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === ce && Ra(l) === r.type) {
										n(e, r.sibling), c = a(r, o.props), Ga(c, o), c.return = e, e = c;
										break a;
									}
									n(e, r);
									break;
								} else t(e, r);
								r = r.sibling;
							}
							o.type === b ? (c = Ei(o.props.children, e.mode, c, o.key), c.return = e, e = c) : (c = Ti(o.type, o.key, o.props, null, e.mode, c), Ga(c, o), c.return = e, e = c);
						}
						return s(e);
					case y:
						a: {
							for (l = o.key; r !== null;) {
								if (r.key === l) if (r.tag === 4 && r.stateNode.containerInfo === o.containerInfo && r.stateNode.implementation === o.implementation) {
									n(e, r.sibling), c = a(r, o.children || []), c.return = e, e = c;
									break a;
								} else {
									n(e, r);
									break;
								}
								else t(e, r);
								r = r.sibling;
							}
							c = ki(o, e.mode, c), c.return = e, e = c;
						}
						return s(e);
					case ce: return o = Ra(o), v(e, r, o, c);
				}
				if (me(o)) return h(e, r, o, c);
				if (de(o)) {
					if (l = de(o), typeof l != "function") throw Error(i(150));
					return o = l.call(o), g(e, r, o, c);
				}
				if (typeof o.then == "function") return v(e, r, Wa(o), c);
				if (o.$$typeof === ie) return v(e, r, ha(e, o), c);
				Ka(e, o);
			}
			return typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint" ? (o = "" + o, r !== null && r.tag === 6 ? (n(e, r.sibling), c = a(r, o), c.return = e, e = c) : (n(e, r), c = Di(o, e.mode, c), c.return = e, e = c), s(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				Ua = 0;
				var i = v(e, t, n, r);
				return Ha = null, i;
			} catch (t) {
				if (t === Na || t === j) throw t;
				var a = xi(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var Ja = qa(!0), Ya = qa(!1), Xa = !1;
	function Za(e) {
		e.updateQueue = {
			baseState: e.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				lanes: 0,
				hiddenCallbacks: null
			},
			callbacks: null
		};
	}
	function Qa(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function $a(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function eo(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, N & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = vi(e), _i(e, null, n), t;
		}
		return mi(e, r, t, n), vi(e);
	}
	function to(e, t, n) {
		if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, pt(e, n);
		}
	}
	function no(e, t) {
		var n = e.updateQueue, r = e.alternate;
		if (r !== null && (r = r.updateQueue, n === r)) {
			var i = null, a = null;
			if (n = n.firstBaseUpdate, n !== null) {
				do {
					var o = {
						lane: n.lane,
						tag: n.tag,
						payload: n.payload,
						callback: null,
						next: null
					};
					a === null ? i = a = o : a = a.next = o, n = n.next;
				} while (n !== null);
				a === null ? i = a = t : a = a.next = t;
			} else i = a = t;
			n = {
				baseState: r.baseState,
				firstBaseUpdate: i,
				lastBaseUpdate: a,
				shared: r.shared,
				callbacks: r.callbacks
			}, e.updateQueue = n;
			return;
		}
		e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
	}
	var ro = !1;
	function io() {
		if (ro) {
			var e = wa;
			if (e !== null) throw e;
		}
	}
	function ao(e, t, n, r) {
		ro = !1;
		var i = e.updateQueue;
		Xa = !1;
		var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
		if (s !== null) {
			i.shared.pending = null;
			var c = s, l = c.next;
			c.next = null, o === null ? a = l : o.next = l, o = c;
			var u = e.alternate;
			u !== null && (u = u.updateQueue, s = u.lastBaseUpdate, s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
		}
		if (a !== null) {
			var d = i.baseState;
			o = 0, u = l = c = null, s = a;
			do {
				var f = s.lane & -536870913, p = f !== s.lane;
				if (p ? (F & f) === f : (r & f) === f) {
					f !== 0 && f === Ca && (ro = !0), u !== null && (u = u.next = {
						lane: 0,
						tag: s.tag,
						payload: s.payload,
						callback: null,
						next: null
					});
					a: {
						var m = e, g = s;
						f = t;
						var _ = n;
						switch (g.tag) {
							case 1:
								if (m = g.payload, typeof m == "function") {
									d = m.call(_, d, f);
									break a;
								}
								d = m;
								break a;
							case 3: m.flags = m.flags & -65537 | 128;
							case 0:
								if (m = g.payload, f = typeof m == "function" ? m.call(_, d, f) : m, f == null) break a;
								d = h({}, d, f);
								break a;
							case 2: Xa = !0;
						}
					}
					f = s.callback, f !== null && (e.flags |= 64, p && (e.flags |= 8192), p = i.callbacks, p === null ? i.callbacks = [f] : p.push(f));
				} else p = {
					lane: f,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
				if (s = s.next, s === null) {
					if (s = i.shared.pending, s === null) break;
					p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
				}
			} while (1);
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), cu |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function oo(e, t) {
		if (typeof e != "function") throw Error(i(191, e));
		e.call(t);
	}
	function so(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) oo(n[e], t);
	}
	var co = ve(null), lo = ve(0);
	function uo(e, t) {
		e = ou, T(lo, e), T(co, t), ou = e | t.baseLanes;
	}
	function fo() {
		T(lo, ou), T(co, co.current);
	}
	function po() {
		ou = lo.current, ye(co), ye(lo);
	}
	var mo = ve(null), ho = null;
	function go(e) {
		var t = e.alternate;
		T(xo, xo.current & 1), T(mo, e), ho === null && (t === null || co.current !== null || t.memoizedState !== null) && (ho = e);
	}
	function _o(e) {
		T(xo, xo.current), T(mo, e), ho === null && (ho = e);
	}
	function vo(e) {
		e.tag === 22 ? (T(xo, xo.current), T(mo, e), ho === null && (ho = e)) : yo(e);
	}
	function yo() {
		T(xo, xo.current), T(mo, mo.current);
	}
	function bo(e) {
		ye(mo), ho === e && (ho = null), ye(xo);
	}
	var xo = ve(0);
	function So(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && (n = n.dehydrated, n === null || Cf(n) || wf(n))) return t;
			} else if (t.tag === 19 && (t.memoizedProps.revealOrder === "forwards" || t.memoizedProps.revealOrder === "backwards" || t.memoizedProps.revealOrder === "unstable_legacy-backwards" || t.memoizedProps.revealOrder === "together")) {
				if (t.flags & 128) return t;
			} else if (t.child !== null) {
				t.child.return = t, t = t.child;
				continue;
			}
			if (t === e) break;
			for (; t.sibling === null;) {
				if (t.return === null || t.return === e) return null;
				t = t.return;
			}
			t.sibling.return = t.return, t = t.sibling;
		}
		return null;
	}
	var Co = 0, M = null, wo = null, To = null, Eo = !1, Do = !1, Oo = !1, ko = 0, Ao = 0, jo = null, Mo = 0;
	function No() {
		throw Error(i(321));
	}
	function Po(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!Ir(e[n], t[n])) return !1;
		return !0;
	}
	function Fo(e, t, n, r, i, a) {
		return Co = a, M = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, C.H = e === null || e.memoizedState === null ? Qs : $s, Oo = !1, a = n(r, i), Oo = !1, Do && (a = Lo(t, n, r, i)), Io(e), a;
	}
	function Io(e) {
		C.H = Zs;
		var t = wo !== null && wo.next !== null;
		if (Co = 0, To = wo = M = null, Eo = !1, Ao = 0, jo = null, t) throw Error(i(300));
		e === null || gc || (e = e.dependencies, e !== null && fa(e) && (gc = !0));
	}
	function Lo(e, t, n, r) {
		M = e;
		var a = 0;
		do {
			if (Do && (jo = null), Ao = 0, Do = !1, 25 <= a) throw Error(i(301));
			if (a += 1, To = wo = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			C.H = ec, o = t(n, r);
		} while (Do);
		return o;
	}
	function Ro() {
		var e = C.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? Go(t) : t, e = e.useState()[0], (wo === null ? null : wo.memoizedState) !== e && (M.flags |= 1024), t;
	}
	function zo() {
		var e = ko !== 0;
		return ko = 0, e;
	}
	function Bo(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function Vo(e) {
		if (Eo) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			Eo = !1;
		}
		Co = 0, To = wo = M = null, Do = !1, Ao = ko = 0, jo = null;
	}
	function Ho() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return To === null ? M.memoizedState = To = e : To = To.next = e, To;
	}
	function Uo() {
		if (wo === null) {
			var e = M.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = wo.next;
		var t = To === null ? M.memoizedState : To.next;
		if (t !== null) To = t, wo = e;
		else {
			if (e === null) throw M.alternate === null ? Error(i(467)) : Error(i(310));
			wo = e, e = {
				memoizedState: wo.memoizedState,
				baseState: wo.baseState,
				baseQueue: wo.baseQueue,
				queue: wo.queue,
				next: null
			}, To === null ? M.memoizedState = To = e : To = To.next = e;
		}
		return To;
	}
	function Wo() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function Go(e) {
		var t = Ao;
		return Ao += 1, jo === null && (jo = []), e = La(jo, e, t), t = M, (To === null ? t.memoizedState : To.next) === null && (t = t.alternate, C.H = t === null || t.memoizedState === null ? Qs : $s), e;
	}
	function Ko(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return Go(e);
			if (e.$$typeof === ie) return ma(e);
		}
		throw Error(i(438, String(e)));
	}
	function qo(e) {
		var t = null, n = M.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = M.alternate;
			r !== null && (r = r.updateQueue, r !== null && (r = r.memoCache, r != null && (t = {
				data: r.data.map(function(e) {
					return e.slice();
				}),
				index: 0
			})));
		}
		if (t ??= {
			data: [],
			index: 0
		}, n === null && (n = Wo(), M.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = le;
		return t.index++, n;
	}
	function Jo(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function Yo(e) {
		return Xo(Uo(), wo, e);
	}
	function Xo(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(i(311));
		r.lastRenderedReducer = n;
		var a = e.baseQueue, o = r.pending;
		if (o !== null) {
			if (a !== null) {
				var s = a.next;
				a.next = o.next, o.next = s;
			}
			t.baseQueue = a = o, r.pending = null;
		}
		if (o = e.baseState, a === null) e.memoizedState = o;
		else {
			t = a.next;
			var c = s = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (Co & f) === f : (F & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === Ca && (d = !0);
					else if ((Co & p) === p) {
						u = u.next, p === Ca && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, M.lanes |= p, cu |= p;
					f = u.action, Oo && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, M.lanes |= f, cu |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !Ir(o, e.memoizedState) && (gc = !0, d && (n = wa, n !== null))) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function Zo(e) {
		var t = Uo(), n = t.queue;
		if (n === null) throw Error(i(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			Ir(o, t.memoizedState) || (gc = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function Qo(e, t, n) {
		var r = M, a = Uo(), o = O;
		if (o) {
			if (n === void 0) throw Error(i(407));
			n = n();
		} else n = t();
		var s = !Ir((wo || a).memoizedState, n);
		if (s && (a.memoizedState = n, gc = !0), a = a.queue, Cs(ts.bind(null, r, a, e), [e]), a.getSnapshot !== t || s || To !== null && To.memoizedState.tag & 1) {
			if (r.flags |= 2048, vs(9, { destroy: void 0 }, es.bind(null, r, a, n, t), null), eu === null) throw Error(i(349));
			o || Co & 127 || $o(r, t, n);
		}
		return n;
	}
	function $o(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, t = M.updateQueue, t === null ? (t = Wo(), M.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
	}
	function es(e, t, n, r) {
		t.value = n, t.getSnapshot = r, ns(t) && rs(e);
	}
	function ts(e, t, n) {
		return n(function() {
			ns(t) && rs(e);
		});
	}
	function ns(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !Ir(e, n);
		} catch {
			return !0;
		}
	}
	function rs(e) {
		var t = gi(e, 2);
		t !== null && ju(t, e, 2);
	}
	function is(e) {
		var t = Ho();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), Oo) {
				Xe(!0);
				try {
					n();
				} finally {
					Xe(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: Jo,
			lastRenderedState: e
		}, t;
	}
	function as(e, t, n, r) {
		return e.baseState = n, Xo(e, wo, typeof r == "function" ? r : Jo);
	}
	function os(e, t, n, r, a) {
		if (Js(e)) throw Error(i(485));
		if (e = t.action, e !== null) {
			var o = {
				payload: a,
				action: e,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					o.listeners.push(e);
				}
			};
			C.T === null ? o.isTransition = !1 : n(!0), r(o), n = t.pending, n === null ? (o.next = t.pending = o, ss(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function ss(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = C.T, o = {};
			C.T = o;
			try {
				var s = n(i, r), c = C.S;
				c !== null && c(o, s), cs(e, t, s);
			} catch (n) {
				us(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), C.T = a;
			}
		} else try {
			a = n(i, r), cs(e, t, a);
		} catch (n) {
			us(e, t, n);
		}
	}
	function cs(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			ls(e, t, n);
		}, function(n) {
			return us(e, t, n);
		}) : ls(e, t, n);
	}
	function ls(e, t, n) {
		t.status = "fulfilled", t.value = n, ds(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, ss(e, n)));
	}
	function us(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, ds(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function ds(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function fs(e, t) {
		return t;
	}
	function ps(e, t) {
		if (O) {
			var n = eu.formState;
			if (n !== null) {
				a: {
					var r = M;
					if (O) {
						if (qi) {
							b: {
								for (var i = qi, a = Yi; i.nodeType !== 8;) {
									if (!a) {
										i = null;
										break b;
									}
									if (i = Ef(i.nextSibling), i === null) {
										i = null;
										break b;
									}
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								qi = Ef(i.nextSibling), r = i.data === "F!";
								break a;
							}
						}
						Zi(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = Ho(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: fs,
			lastRenderedState: t
		}, n.queue = r, n = Gs.bind(null, M, r), r.dispatch = n, r = is(!1), a = qs.bind(null, M, !1, r.queue), r = Ho(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = os.bind(null, M, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function ms(e) {
		return hs(Uo(), wo, e);
	}
	function hs(e, t, n) {
		if (t = Xo(e, t, fs)[0], e = Yo(Jo)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = Go(t);
		} catch (e) {
			throw e === Na ? j : e;
		}
		else r = t;
		t = Uo();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (M.flags |= 2048, vs(9, { destroy: void 0 }, gs.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function gs(e, t) {
		e.action = t;
	}
	function _s(e) {
		var t = Uo(), n = wo;
		if (n !== null) return hs(t, n, e);
		Uo(), t = t.memoizedState, n = Uo();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function vs(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, t = M.updateQueue, t === null && (t = Wo(), M.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function ys() {
		return Uo().memoizedState;
	}
	function bs(e, t, n, r) {
		var i = Ho();
		M.flags |= e, i.memoizedState = vs(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function xs(e, t, n, r) {
		var i = Uo();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		wo !== null && r !== null && Po(r, wo.memoizedState.deps) ? i.memoizedState = vs(t, a, n, r) : (M.flags |= e, i.memoizedState = vs(1 | t, a, n, r));
	}
	function Ss(e, t) {
		bs(8390656, 8, e, t);
	}
	function Cs(e, t) {
		xs(2048, 8, e, t);
	}
	function ws(e) {
		M.flags |= 4;
		var t = M.updateQueue;
		if (t === null) t = Wo(), M.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function Ts(e) {
		var t = Uo().memoizedState;
		return ws({
			ref: t,
			nextImpl: e
		}), function() {
			if (N & 2) throw Error(i(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function Es(e, t) {
		return xs(4, 2, e, t);
	}
	function Ds(e, t) {
		return xs(4, 4, e, t);
	}
	function Os(e, t) {
		if (typeof t == "function") {
			e = e();
			var n = t(e);
			return function() {
				typeof n == "function" ? n() : t(null);
			};
		}
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function ks(e, t, n) {
		n = n == null ? null : n.concat([e]), xs(4, 4, Os.bind(null, t, e), n);
	}
	function As() {}
	function js(e, t) {
		var n = Uo();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && Po(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function Ms(e, t) {
		var n = Uo();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && Po(t, r[1])) return r[0];
		if (r = e(), Oo) {
			Xe(!0);
			try {
				e();
			} finally {
				Xe(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function Ns(e, t, n) {
		return n === void 0 || Co & 1073741824 && !(F & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = Au(), M.lanes |= e, cu |= e, n);
	}
	function Ps(e, t, n, r) {
		return Ir(n, t) ? n : co.current === null ? !(Co & 42) || Co & 1073741824 && !(F & 261930) ? (gc = !0, e.memoizedState = n) : (e = Au(), M.lanes |= e, cu |= e, t) : (e = Ns(e, n, r), Ir(e, t) || (gc = !0), e);
	}
	function Fs(e, t, n, r, i) {
		var a = w.p;
		w.p = a !== 0 && 8 > a ? a : 8;
		var o = C.T, s = {};
		C.T = s, qs(e, !1, t, n);
		try {
			var c = i(), l = C.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? Ks(e, t, Da(c, r), ku(e)) : Ks(e, t, r, ku(e));
		} catch (n) {
			Ks(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, ku());
		} finally {
			w.p = a, o !== null && s.types !== null && (o.types = s.types), C.T = o;
		}
	}
	function Is() {}
	function Ls(e, t, n, r) {
		if (e.tag !== 5) throw Error(i(476));
		var a = Rs(e).queue;
		Fs(e, a, t, he, n === null ? Is : function() {
			return zs(e), n(r);
		});
	}
	function Rs(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: he,
			baseState: he,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: Jo,
				lastRenderedState: he
			},
			next: null
		};
		var n = {};
		return t.next = {
			memoizedState: n,
			baseState: n,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: Jo,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
	}
	function zs(e) {
		var t = Rs(e);
		t.next === null && (t = e.alternate.memoizedState), Ks(e, t.next.queue, {}, ku());
	}
	function Bs() {
		return ma(pp);
	}
	function Vs() {
		return Uo().memoizedState;
	}
	function Hs() {
		return Uo().memoizedState;
	}
	function Us(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = ku();
					e = $a(n);
					var r = eo(t, e, n);
					r !== null && (ju(r, t, n), to(r, t, n)), t = { cache: xa() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function Ws(e, t, n) {
		var r = ku();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, Js(e) ? Ys(t, n) : (n = hi(e, t, n, r), n !== null && (ju(n, e, r), Xs(n, t, r)));
	}
	function Gs(e, t, n) {
		Ks(e, t, n, ku());
	}
	function Ks(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (Js(e)) Ys(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, Ir(s, o)) return mi(e, t, i, 0), eu === null && pi(), !1;
			} catch {}
			if (n = hi(e, t, i, r), n !== null) return ju(n, e, r), Xs(n, t, r), !0;
		}
		return !1;
	}
	function qs(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: Od(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, Js(e)) {
			if (t) throw Error(i(479));
		} else t = hi(e, n, r, 2), t !== null && ju(t, e, 2);
	}
	function Js(e) {
		var t = e.alternate;
		return e === M || t !== null && t === M;
	}
	function Ys(e, t) {
		Do = Eo = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function Xs(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, pt(e, n);
		}
	}
	var Zs = {
		readContext: ma,
		use: Ko,
		useCallback: No,
		useContext: No,
		useEffect: No,
		useImperativeHandle: No,
		useLayoutEffect: No,
		useInsertionEffect: No,
		useMemo: No,
		useReducer: No,
		useRef: No,
		useState: No,
		useDebugValue: No,
		useDeferredValue: No,
		useTransition: No,
		useSyncExternalStore: No,
		useId: No,
		useHostTransitionStatus: No,
		useFormState: No,
		useActionState: No,
		useOptimistic: No,
		useMemoCache: No,
		useCacheRefresh: No
	};
	Zs.useEffectEvent = No;
	var Qs = {
		readContext: ma,
		use: Ko,
		useCallback: function(e, t) {
			return Ho().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: ma,
		useEffect: Ss,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), bs(4194308, 4, Os.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return bs(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			bs(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = Ho();
			t = t === void 0 ? null : t;
			var r = e();
			if (Oo) {
				Xe(!0);
				try {
					e();
				} finally {
					Xe(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = Ho();
			if (n !== void 0) {
				var i = n(t);
				if (Oo) {
					Xe(!0);
					try {
						n(t);
					} finally {
						Xe(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = Ws.bind(null, M, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = Ho();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = is(e);
			var t = e.queue, n = Gs.bind(null, M, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: As,
		useDeferredValue: function(e, t) {
			return Ns(Ho(), e, t);
		},
		useTransition: function() {
			var e = is(!1);
			return e = Fs.bind(null, M, e.queue, !0, !1), Ho().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = M, a = Ho();
			if (O) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else {
				if (n = t(), eu === null) throw Error(i(349));
				F & 127 || $o(r, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, Ss(ts.bind(null, r, o, e), [e]), r.flags |= 2048, vs(9, { destroy: void 0 }, es.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = Ho(), t = eu.identifierPrefix;
			if (O) {
				var n = Bi, r = zi;
				n = (r & ~(1 << 32 - Ze(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = ko++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = Mo++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: Bs,
		useFormState: ps,
		useActionState: ps,
		useOptimistic: function(e) {
			var t = Ho();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = qs.bind(null, M, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: qo,
		useCacheRefresh: function() {
			return Ho().memoizedState = Us.bind(null, M);
		},
		useEffectEvent: function(e) {
			var t = Ho(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (N & 2) throw Error(i(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, $s = {
		readContext: ma,
		use: Ko,
		useCallback: js,
		useContext: ma,
		useEffect: Cs,
		useImperativeHandle: ks,
		useInsertionEffect: Es,
		useLayoutEffect: Ds,
		useMemo: Ms,
		useReducer: Yo,
		useRef: ys,
		useState: function() {
			return Yo(Jo);
		},
		useDebugValue: As,
		useDeferredValue: function(e, t) {
			return Ps(Uo(), wo.memoizedState, e, t);
		},
		useTransition: function() {
			var e = Yo(Jo)[0], t = Uo().memoizedState;
			return [typeof e == "boolean" ? e : Go(e), t];
		},
		useSyncExternalStore: Qo,
		useId: Vs,
		useHostTransitionStatus: Bs,
		useFormState: ms,
		useActionState: ms,
		useOptimistic: function(e, t) {
			return as(Uo(), wo, e, t);
		},
		useMemoCache: qo,
		useCacheRefresh: Hs
	};
	$s.useEffectEvent = Ts;
	var ec = {
		readContext: ma,
		use: Ko,
		useCallback: js,
		useContext: ma,
		useEffect: Cs,
		useImperativeHandle: ks,
		useInsertionEffect: Es,
		useLayoutEffect: Ds,
		useMemo: Ms,
		useReducer: Zo,
		useRef: ys,
		useState: function() {
			return Zo(Jo);
		},
		useDebugValue: As,
		useDeferredValue: function(e, t) {
			var n = Uo();
			return wo === null ? Ns(n, e, t) : Ps(n, wo.memoizedState, e, t);
		},
		useTransition: function() {
			var e = Zo(Jo)[0], t = Uo().memoizedState;
			return [typeof e == "boolean" ? e : Go(e), t];
		},
		useSyncExternalStore: Qo,
		useId: Vs,
		useHostTransitionStatus: Bs,
		useFormState: _s,
		useActionState: _s,
		useOptimistic: function(e, t) {
			var n = Uo();
			return wo === null ? (n.baseState = e, [e, n.queue.dispatch]) : as(n, wo, e, t);
		},
		useMemoCache: qo,
		useCacheRefresh: Hs
	};
	ec.useEffectEvent = Ts;
	function tc(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : h({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var nc = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = ku(), i = $a(r);
			i.payload = t, n != null && (i.callback = n), t = eo(e, i, r), t !== null && (ju(t, e, r), to(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = ku(), i = $a(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), t = eo(e, i, r), t !== null && (ju(t, e, r), to(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = ku(), r = $a(n);
			r.tag = 2, t != null && (r.callback = t), t = eo(e, r, n), t !== null && (ju(t, e, n), to(t, e, n));
		}
	};
	function rc(e, t, n, r, i, a, o) {
		return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !Lr(n, r) || !Lr(i, a) : !0;
	}
	function ic(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && nc.enqueueReplaceState(t, t.state, null);
	}
	function ac(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = h({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function oc(e) {
		li(e);
	}
	function sc(e) {
		console.error(e);
	}
	function cc(e) {
		li(e);
	}
	function lc(e, t) {
		try {
			var n = e.onUncaughtError;
			n(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function uc(e, t, n) {
		try {
			var r = e.onCaughtError;
			r(n.value, {
				componentStack: n.stack,
				errorBoundary: t.tag === 1 ? t.stateNode : null
			});
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function dc(e, t, n) {
		return n = $a(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			lc(e, t);
		}, n;
	}
	function fc(e) {
		return e = $a(e), e.tag = 3, e;
	}
	function pc(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				uc(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			uc(t, n, r), typeof i != "function" && (yu === null ? yu = /* @__PURE__ */ new Set([this]) : yu.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function mc(e, t, n, r, a) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if (t = n.alternate, t !== null && da(t, n, a, !0), n = mo.current, n !== null) {
				switch (n.tag) {
					case 31:
					case 13: return ho === null ? Uu() : n.alternate === null && su === 0 && (su = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === Fa ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), cd(e, r, a)), !1;
					case 22: return n.flags |= 65536, r === Fa ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r)), cd(e, r, a)), !1;
				}
				throw Error(i(435, n.tag));
			}
			return cd(e, r, a), Uu(), !1;
		}
		if (O) return t = mo.current, t === null ? (r !== Xi && (t = Error(i(423), { cause: r }), ra(ji(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = ji(r, n), a = dc(e.stateNode, r, a), no(e, a), su !== 4 && (su = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== Xi && (e = Error(i(422), { cause: r }), ra(ji(e, n)))), !1;
		var o = Error(i(520), { cause: r });
		if (o = ji(o, n), fu === null ? fu = [o] : fu.push(o), su !== 4 && (su = 2), t === null) return !0;
		r = ji(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = dc(n.stateNode, r, e), no(n, e), !1;
				case 1: if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (yu === null || !yu.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = fc(a), pc(a, e, n, r), no(n, a), !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var hc = Error(i(461)), gc = !1;
	function _c(e, t, n, r) {
		t.child = e === null ? Ya(t, null, n, r) : Ja(t, e.child, n, r);
	}
	function vc(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return pa(t), r = Fo(e, t, n, o, a, i), s = zo(), e !== null && !gc ? (Bo(e, t, i), Hc(e, t, i)) : (O && s && Ui(t), t.flags |= 1, _c(e, t, r, i), t.child);
	}
	function yc(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !Si(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, bc(e, t, a, r, i)) : (e = Ti(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !Uc(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? Lr : n, n(o, r) && e.ref === t.ref) return Hc(e, t, i);
		}
		return t.flags |= 1, e = Ci(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function bc(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (Lr(a, r) && e.ref === t.ref) if (gc = !1, t.pendingProps = r = a, Uc(e, i)) e.flags & 131072 && (gc = !0);
			else return t.lanes = e.lanes, Hc(e, t, i);
		}
		return Oc(e, t, n, r, i);
	}
	function xc(e, t, n, r) {
		var i = r.children, a = e === null ? null : e.memoizedState;
		if (e === null && t.stateNode === null && (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), r.mode === "hidden") {
			if (t.flags & 128) {
				if (a = a === null ? n : a.baseLanes | n, e !== null) {
					for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
					r = i & ~a;
				} else r = 0, t.child = null;
				return Cc(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && ja(t, a === null ? null : a.cachePool), a === null ? fo() : uo(t, a), vo(t);
			else return r = t.lanes = 536870912, Cc(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && ja(t, null), fo(), yo(t)) : (ja(t, a.cachePool), uo(t, a), yo(t), t.memoizedState = null);
		return _c(e, t, i, n), t.child;
	}
	function Sc(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function Cc(e, t, n, r, i) {
		var a = Aa();
		return a = a === null ? null : {
			parent: ba._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && ja(t, null), fo(), vo(t), e !== null && da(e, t, r, !0), t.childLanes = i, null;
	}
	function wc(e, t) {
		return t = Lc({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function Tc(e, t, n) {
		return Ja(t, e.child, null, n), e = wc(t, t.pendingProps), e.flags |= 2, bo(t), t.memoizedState = null, e;
	}
	function Ec(e, t, n) {
		var r = t.pendingProps, a = (t.flags & 128) != 0;
		if (t.flags &= -129, e === null) {
			if (O) {
				if (r.mode === "hidden") return e = wc(t, r), t.lanes = 536870912, Sc(null, e);
				if (_o(t), (e = qi) ? (e = Sf(e, Yi), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: Ri === null ? null : {
						id: zi,
						overflow: Bi
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Oi(e), n.return = t, t.child = n, Ki = t, qi = null)) : e = null, e === null) throw Zi(t);
				return t.lanes = 536870912, null;
			}
			return wc(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (_o(t), a) if (t.flags & 256) t.flags &= -257, t = Tc(e, t, n);
			else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
			else throw Error(i(558));
			else if (gc || da(e, t, n, !1), a = (n & e.childLanes) !== 0, gc || a) {
				if (r = eu, r !== null && (s = mt(r, n), s !== 0 && s !== o.retryLane)) throw o.retryLane = s, gi(e, s), ju(r, e, s), hc;
				Uu(), t = Tc(e, t, n);
			} else e = o.treeContext, qi = Ef(s.nextSibling), Ki = t, O = !0, Ji = null, Yi = !1, e !== null && Gi(t, e), t = wc(t, r), t.flags |= 4096;
			return t;
		}
		return e = Ci(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function Dc(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(i(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function Oc(e, t, n, r, i) {
		return pa(t), n = Fo(e, t, n, r, void 0, i), r = zo(), e !== null && !gc ? (Bo(e, t, i), Hc(e, t, i)) : (O && r && Ui(t), t.flags |= 1, _c(e, t, n, i), t.child);
	}
	function kc(e, t, n, r, i, a) {
		return pa(t), t.updateQueue = null, n = Lo(t, r, n, i), Io(e), r = zo(), e !== null && !gc ? (Bo(e, t, a), Hc(e, t, a)) : (O && r && Ui(t), t.flags |= 1, _c(e, t, n, a), t.child);
	}
	function Ac(e, t, n, r, i) {
		if (pa(t), t.stateNode === null) {
			var a = yi, o = n.contextType;
			typeof o == "object" && o && (a = ma(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = nc, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, Za(t), o = n.contextType, a.context = typeof o == "object" && o ? ma(o) : yi, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (tc(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && nc.enqueueReplaceState(a, a.state, null), ao(t, r, a, i), io(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = ac(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = yi, typeof u == "object" && u && (o = ma(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && ic(t, a, r, o), Xa = !1;
			var f = t.memoizedState;
			a.state = f, ao(t, r, a, i), io(), l = t.memoizedState, s || f !== l || Xa ? (typeof d == "function" && (tc(t, n, d, r), l = t.memoizedState), (c = Xa || rc(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, Qa(e, t), o = t.memoizedProps, u = ac(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = yi, typeof l == "object" && l && (c = ma(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && ic(t, a, r, c), Xa = !1, f = t.memoizedState, a.state = f, ao(t, r, a, i), io();
			var p = t.memoizedState;
			o !== d || f !== p || Xa || e !== null && e.dependencies !== null && fa(e.dependencies) ? (typeof s == "function" && (tc(t, n, s, r), p = t.memoizedState), (u = Xa || rc(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && fa(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, Dc(e, t), r = (t.flags & 128) != 0, a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = Ja(t, e.child, null, i), t.child = Ja(t, null, n, i)) : _c(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = Hc(e, t, i), e;
	}
	function jc(e, t, n, r) {
		return ta(), t.flags |= 256, _c(e, t, n, r), t.child;
	}
	var Mc = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function Nc(e) {
		return {
			baseLanes: e,
			cachePool: Ma()
		};
	}
	function Pc(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= du), e;
	}
	function Fc(e, t, n) {
		var r = t.pendingProps, a = !1, o = (t.flags & 128) != 0, s;
		if ((s = o) || (s = e !== null && e.memoizedState === null ? !1 : (xo.current & 2) != 0), s && (a = !0, t.flags &= -129), s = (t.flags & 32) != 0, t.flags &= -33, e === null) {
			if (O) {
				if (a ? go(t) : yo(t), (e = qi) ? (e = Sf(e, Yi), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: Ri === null ? null : {
						id: zi,
						overflow: Bi
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Oi(e), n.return = t, t.child = n, Ki = t, qi = null)) : e = null, e === null) throw Zi(t);
				return wf(e) ? t.lanes = 32 : t.lanes = 536870912, null;
			}
			var c = r.children;
			return r = r.fallback, a ? (yo(t), a = t.mode, c = Lc({
				mode: "hidden",
				children: c
			}, a), r = Ei(r, a, n, null), c.return = t, r.return = t, c.sibling = r, t.child = c, r = t.child, r.memoizedState = Nc(n), r.childLanes = Pc(e, s, n), t.memoizedState = Mc, Sc(null, r)) : (go(t), Ic(t, c));
		}
		var l = e.memoizedState;
		if (l !== null && (c = l.dehydrated, c !== null)) {
			if (o) t.flags & 256 ? (go(t), t.flags &= -257, t = Rc(e, t, n)) : t.memoizedState === null ? (yo(t), c = r.fallback, a = t.mode, r = Lc({
				mode: "visible",
				children: r.children
			}, a), c = Ei(c, a, n, null), c.flags |= 2, r.return = t, c.return = t, r.sibling = c, t.child = r, Ja(t, e.child, null, n), r = t.child, r.memoizedState = Nc(n), r.childLanes = Pc(e, s, n), t.memoizedState = Mc, t = Sc(null, r)) : (yo(t), t.child = e.child, t.flags |= 128, t = null);
			else if (go(t), wf(c)) {
				if (s = c.nextSibling && c.nextSibling.dataset, s) var u = s.dgst;
				s = u, r = Error(i(419)), r.stack = "", r.digest = s, ra({
					value: r,
					source: null,
					stack: null
				}), t = Rc(e, t, n);
			} else if (gc || da(e, t, n, !1), s = (n & e.childLanes) !== 0, gc || s) {
				if (s = eu, s !== null && (r = mt(s, n), r !== 0 && r !== l.retryLane)) throw l.retryLane = r, gi(e, r), ju(s, e, r), hc;
				Cf(c) || Uu(), t = Rc(e, t, n);
			} else Cf(c) ? (t.flags |= 192, t.child = e.child, t = null) : (e = l.treeContext, qi = Ef(c.nextSibling), Ki = t, O = !0, Ji = null, Yi = !1, e !== null && Gi(t, e), t = Ic(t, r.children), t.flags |= 4096);
			return t;
		}
		return a ? (yo(t), c = r.fallback, a = t.mode, l = e.child, u = l.sibling, r = Ci(l, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = l.subtreeFlags & 65011712, u === null ? (c = Ei(c, a, n, null), c.flags |= 2) : c = Ci(u, c), c.return = t, r.return = t, r.sibling = c, t.child = r, Sc(null, r), r = t.child, c = e.child.memoizedState, c === null ? c = Nc(n) : (a = c.cachePool, a === null ? a = Ma() : (l = ba._currentValue, a = a.parent === l ? a : {
			parent: l,
			pool: l
		}), c = {
			baseLanes: c.baseLanes | n,
			cachePool: a
		}), r.memoizedState = c, r.childLanes = Pc(e, s, n), t.memoizedState = Mc, Sc(e.child, r)) : (go(t), n = e.child, e = n.sibling, n = Ci(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && (s = t.deletions, s === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function Ic(e, t) {
		return t = Lc({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function Lc(e, t) {
		return e = xi(22, e, null, t), e.lanes = 0, e;
	}
	function Rc(e, t, n) {
		return Ja(t, e.child, null, n), e = Ic(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function zc(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), la(e.return, t, n);
	}
	function Bc(e, t, n, r, i, a) {
		var o = e.memoizedState;
		o === null ? e.memoizedState = {
			isBackwards: t,
			rendering: null,
			renderingStartTime: 0,
			last: r,
			tail: n,
			tailMode: i,
			treeForkCount: a
		} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
	}
	function Vc(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = xo.current, s = (o & 2) != 0;
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, T(xo, o), _c(e, t, r, n), r = O ? Fi : 0, !s && e !== null && e.flags & 128) a: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && zc(e, n, t);
			else if (e.tag === 19) zc(e, n, t);
			else if (e.child !== null) {
				e.child.return = e, e = e.child;
				continue;
			}
			if (e === t) break a;
			for (; e.sibling === null;) {
				if (e.return === null || e.return === t) break a;
				e = e.return;
			}
			e.sibling.return = e.return, e = e.sibling;
		}
		switch (i) {
			case "forwards":
				for (n = t.child, i = null; n !== null;) e = n.alternate, e !== null && So(e) === null && (i = n), n = n.sibling;
				n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), Bc(t, !1, i, n, a, r);
				break;
			case "backwards":
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if (e = i.alternate, e !== null && So(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				Bc(t, !0, n, null, a, r);
				break;
			case "together":
				Bc(t, !1, null, null, void 0, r);
				break;
			default: t.memoizedState = null;
		}
		return t.child;
	}
	function Hc(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), cu |= t.lanes, (n & t.childLanes) === 0) if (e !== null) {
			if (da(e, t, n, !1), (n & t.childLanes) === 0) return null;
		} else return null;
		if (e !== null && t.child !== e.child) throw Error(i(153));
		if (t.child !== null) {
			for (e = t.child, n = Ci(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = Ci(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function Uc(e, t) {
		return (e.lanes & t) === 0 ? (e = e.dependencies, !!(e !== null && fa(e))) : !0;
	}
	function Wc(e, t, n) {
		switch (t.tag) {
			case 3:
				we(t, t.stateNode.containerInfo), sa(t, ba, e.memoizedState.cache), ta();
				break;
			case 27:
			case 5:
				E(t);
				break;
			case 4:
				we(t, t.stateNode.containerInfo);
				break;
			case 10:
				sa(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, _o(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) return r.dehydrated === null ? (n & t.child.childLanes) === 0 ? (go(t), e = Hc(e, t, n), e === null ? null : e.sibling) : Fc(e, t, n) : (go(t), t.flags |= 128, null);
				go(t);
				break;
			case 19:
				var i = (e.flags & 128) != 0;
				if (r = (n & t.childLanes) !== 0, r ||= (da(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return Vc(e, t, n);
					t.flags |= 128;
				}
				if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), T(xo, xo.current), r) break;
				return null;
			case 22: return t.lanes = 0, xc(e, t, n, t.pendingProps);
			case 24: sa(t, ba, e.memoizedState.cache);
		}
		return Hc(e, t, n);
	}
	function Gc(e, t, n) {
		if (e !== null) if (e.memoizedProps !== t.pendingProps) gc = !0;
		else {
			if (!Uc(e, n) && !(t.flags & 128)) return gc = !1, Wc(e, t, n);
			gc = !!(e.flags & 131072);
		}
		else gc = !1, O && t.flags & 1048576 && Hi(t, Fi, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				a: {
					var r = t.pendingProps;
					if (e = Ra(t.elementType), t.type = e, typeof e == "function") Si(e) ? (r = ac(e, r), t.tag = 1, t = Ac(null, t, e, r, n)) : (t.tag = 0, t = Oc(null, t, e, r, n));
					else {
						if (e != null) {
							var a = e.$$typeof;
							if (a === ae) {
								t.tag = 11, t = vc(null, t, e, r, n);
								break a;
							} else if (a === se) {
								t.tag = 14, t = yc(null, t, e, r, n);
								break a;
							}
						}
						throw t = pe(e) || e, Error(i(306, t, ""));
					}
				}
				return t;
			case 0: return Oc(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, a = ac(r, t.pendingProps), Ac(e, t, r, a, n);
			case 3:
				a: {
					if (we(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					a = o.element, Qa(e, t), ao(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, sa(t, ba, r), r !== o.cache && ua(t, [ba], n, !0), io(), r = s.element, o.isDehydrated) if (o = {
						element: r,
						isDehydrated: !1,
						cache: s.cache
					}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
						t = jc(e, t, r, n);
						break a;
					} else if (r !== a) {
						a = ji(Error(i(424)), t), ra(a), t = jc(e, t, r, n);
						break a;
					} else {
						switch (e = t.stateNode.containerInfo, e.nodeType) {
							case 9:
								e = e.body;
								break;
							default: e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
						}
						for (qi = Ef(e.firstChild), Ki = t, O = !0, Ji = null, Yi = !0, n = Ya(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 4096, n = n.sibling;
					}
					else {
						if (ta(), r === a) {
							t = Hc(e, t, n);
							break a;
						}
						_c(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return Dc(e, t), e === null ? (n = Kf(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : O || (n = t.type, e = t.pendingProps, r = af(Se.current).createElement(n), r[bt] = t, r[xt] = e, Qd(r, n, e), Nt(r), t.stateNode = r) : t.memoizedState = Kf(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return E(t), e === null && O && (r = t.stateNode = Af(t.type, t.pendingProps, Se.current), Ki = t, Yi = !0, a = qi, gf(t.type) ? (Df = a, qi = Ef(r.firstChild)) : qi = a), _c(e, t, t.pendingProps.children, n), Dc(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && O && ((a = r = qi) && (r = bf(r, t.type, t.pendingProps, Yi), r === null ? a = !1 : (t.stateNode = r, Ki = t, qi = Ef(r.firstChild), Yi = !1, a = !0)), a || Zi(t)), E(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, cf(a, o) ? r = null : s !== null && cf(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = Fo(e, t, Ro, null, null, n), pp._currentValue = a), Dc(e, t), _c(e, t, r, n), t.child;
			case 6: return e === null && O && ((e = n = qi) && (n = xf(n, t.pendingProps, Yi), n === null ? e = !1 : (t.stateNode = n, Ki = t, qi = null, e = !0)), e || Zi(t)), null;
			case 13: return Fc(e, t, n);
			case 4: return we(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Ja(t, null, r, n) : _c(e, t, r, n), t.child;
			case 11: return vc(e, t, t.type, t.pendingProps, n);
			case 7: return _c(e, t, t.pendingProps, n), t.child;
			case 8: return _c(e, t, t.pendingProps.children, n), t.child;
			case 12: return _c(e, t, t.pendingProps.children, n), t.child;
			case 10: return r = t.pendingProps, sa(t, t.type, r.value), _c(e, t, r.children, n), t.child;
			case 9: return a = t.type._context, r = t.pendingProps.children, pa(t), a = ma(a), r = r(a), t.flags |= 1, _c(e, t, r, n), t.child;
			case 14: return yc(e, t, t.type, t.pendingProps, n);
			case 15: return bc(e, t, t.type, t.pendingProps, n);
			case 19: return Vc(e, t, n);
			case 31: return Ec(e, t, n);
			case 22: return xc(e, t, n, t.pendingProps);
			case 24: return pa(t), r = ma(ba), e === null ? (a = Aa(), a === null && (a = eu, o = xa(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
				parent: r,
				cache: a
			}, Za(t), sa(t, ba, a)) : ((e.lanes & n) !== 0 && (Qa(e, t), ao(t, null, null, n), io()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, sa(t, ba, r), r !== a.cache && ua(t, [ba], n, !0)) : (a = {
				parent: r,
				cache: r
			}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), sa(t, ba, r))), _c(e, t, t.pendingProps.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(i(156, t.tag));
	}
	function Kc(e) {
		e.flags |= 4;
	}
	function qc(e, t, n, r, i) {
		if ((t = (e.mode & 32) != 0) && (t = !1), t) {
			if (e.flags |= 16777216, (i & 335544128) === i) if (e.stateNode.complete) e.flags |= 8192;
			else if (Bu()) e.flags |= 8192;
			else throw za = Fa, Pa;
		} else e.flags &= -16777217;
	}
	function Jc(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !ap(t)) if (Bu()) e.flags |= 8192;
		else throw za = Fa, Pa;
	}
	function Yc(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : ct(), e.lanes |= t, I |= t);
	}
	function Xc(e, t) {
		if (!O) switch (e.tailMode) {
			case "hidden":
				t = e.tail;
				for (var n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
				break;
			case "collapsed":
				n = e.tail;
				for (var r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
		}
	}
	function Zc(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 65011712, r |= i.flags & 65011712, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function Qc(e, t, n) {
		var r = t.pendingProps;
		switch (Wi(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14: return Zc(t), null;
			case 1: return Zc(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), ca(ba), Te(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (ea(t) ? Kc(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, na())), Zc(t), null;
			case 26:
				var a = t.type, o = t.memoizedState;
				return e === null ? (Kc(t), o === null ? (Zc(t), qc(t, a, null, r, n)) : (Zc(t), Jc(t, o))) : o ? o === e.memoizedState ? (Zc(t), t.flags &= -16777217) : (Kc(t), Zc(t), Jc(t, o)) : (e = e.memoizedProps, e !== r && Kc(t), Zc(t), qc(t, a, e, r, n)), null;
			case 27:
				if (Ee(t), n = Se.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && Kc(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return Zc(t), null;
					}
					e = be.current, ea(t) ? Qi(t, e) : (e = Af(a, r, n), t.stateNode = e, Kc(t));
				}
				return Zc(t), null;
			case 5:
				if (Ee(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && Kc(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return Zc(t), null;
					}
					if (o = be.current, ea(t)) Qi(t, o);
					else {
						var s = af(Se.current);
						switch (o) {
							case 1:
								o = s.createElementNS("http://www.w3.org/2000/svg", a);
								break;
							case 2:
								o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
								break;
							default: switch (a) {
								case "svg":
									o = s.createElementNS("http://www.w3.org/2000/svg", a);
									break;
								case "math":
									o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
									break;
								case "script":
									o = s.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(o.firstChild);
									break;
								case "select":
									o = typeof r.is == "string" ? s.createElement("select", { is: r.is }) : s.createElement("select"), r.multiple ? o.multiple = !0 : r.size && (o.size = r.size);
									break;
								default: o = typeof r.is == "string" ? s.createElement(a, { is: r.is }) : s.createElement(a);
							}
						}
						o[bt] = t, o[xt] = r;
						a: for (s = t.child; s !== null;) {
							if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
							else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
								s.child.return = s, s = s.child;
								continue;
							}
							if (s === t) break a;
							for (; s.sibling === null;) {
								if (s.return === null || s.return === t) break a;
								s = s.return;
							}
							s.sibling.return = s.return, s = s.sibling;
						}
						t.stateNode = o;
						a: switch (Qd(o, a, r), a) {
							case "button":
							case "input":
							case "select":
							case "textarea":
								r = !!r.autoFocus;
								break a;
							case "img":
								r = !0;
								break a;
							default: r = !1;
						}
						r && Kc(t);
					}
				}
				return Zc(t), qc(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && Kc(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(i(166));
					if (e = Se.current, ea(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, a = Ki, a !== null) switch (a.tag) {
							case 27:
							case 5: r = a.memoizedProps;
						}
						e[bt] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || Yd(e.nodeValue, n)), e || Zi(t, !0);
					} else e = af(e).createTextNode(r), e[bt] = t, t.stateNode = e;
				}
				return Zc(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = ea(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(i(318));
							if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(557));
							e[bt] = t;
						} else ta(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						Zc(t), e = !1;
					} else n = na(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (bo(t), t) : (bo(t), null);
					if (t.flags & 128) throw Error(i(558));
				}
				return Zc(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (a = ea(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!a) throw Error(i(318));
							if (a = t.memoizedState, a = a === null ? null : a.dehydrated, !a) throw Error(i(317));
							a[bt] = t;
						} else ta(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						Zc(t), a = !1;
					} else a = na(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
					if (!a) return t.flags & 256 ? (bo(t), t) : (bo(t), null);
				}
				return bo(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), Yc(t, t.updateQueue), Zc(t), null);
			case 4: return Te(), e === null && zd(t.stateNode.containerInfo), Zc(t), null;
			case 10: return ca(t.type), Zc(t), null;
			case 19:
				if (ye(xo), r = t.memoizedState, r === null) return Zc(t), null;
				if (a = (t.flags & 128) != 0, o = r.rendering, o === null) if (a) Xc(r, !1);
				else {
					if (su !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
						if (o = So(e), o !== null) {
							for (t.flags |= 128, Xc(r, !1), e = o.updateQueue, t.updateQueue = e, Yc(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) wi(n, e), n = n.sibling;
							return T(xo, xo.current & 1 | 2), O && Vi(t, r.treeForkCount), t.child;
						}
						e = e.sibling;
					}
					r.tail !== null && ze() > _u && (t.flags |= 128, a = !0, Xc(r, !1), t.lanes = 4194304);
				}
				else {
					if (!a) if (e = So(o), e !== null) {
						if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, Yc(t, e), Xc(r, !0), r.tail === null && r.tailMode === "hidden" && !o.alternate && !O) return Zc(t), null;
					} else 2 * ze() - r.renderingStartTime > _u && n !== 536870912 && (t.flags |= 128, a = !0, Xc(r, !1), t.lanes = 4194304);
					r.isBackwards ? (o.sibling = t.child, t.child = o) : (e = r.last, e === null ? t.child = o : e.sibling = o, r.last = o);
				}
				return r.tail === null ? (Zc(t), null) : (e = r.tail, r.rendering = e, r.tail = e.sibling, r.renderingStartTime = ze(), e.sibling = null, n = xo.current, T(xo, a ? n & 1 | 2 : n & 1), O && Vi(t, r.treeForkCount), e);
			case 22:
			case 23: return bo(t), po(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (Zc(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Zc(t), n = t.updateQueue, n !== null && Yc(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && ye(ka), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), ca(ba), Zc(t), null;
			case 25: return null;
			case 30: return null;
		}
		throw Error(i(156, t.tag));
	}
	function $c(e, t) {
		switch (Wi(t), t.tag) {
			case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return ca(ba), Te(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return Ee(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (bo(t), t.alternate === null) throw Error(i(340));
					ta();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (bo(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(i(340));
					ta();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return ye(xo), null;
			case 4: return Te(), null;
			case 10: return ca(t.type), null;
			case 22:
			case 23: return bo(t), po(), e !== null && ye(ka), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return ca(ba), null;
			case 25: return null;
			default: return null;
		}
	}
	function el(e, t) {
		switch (Wi(t), t.tag) {
			case 3:
				ca(ba), Te();
				break;
			case 26:
			case 27:
			case 5:
				Ee(t);
				break;
			case 4:
				Te();
				break;
			case 31:
				t.memoizedState !== null && bo(t);
				break;
			case 13:
				bo(t);
				break;
			case 19:
				ye(xo);
				break;
			case 10:
				ca(t.type);
				break;
			case 22:
			case 23:
				bo(t), po(), e !== null && ye(ka);
				break;
			case 24: ca(ba);
		}
	}
	function tl(e, t) {
		try {
			var n = t.updateQueue, r = n === null ? null : n.lastEffect;
			if (r !== null) {
				var i = r.next;
				n = i;
				do {
					if ((n.tag & e) === e) {
						r = void 0;
						var a = n.create, o = n.inst;
						r = a(), o.destroy = r;
					}
					n = n.next;
				} while (n !== i);
			}
		} catch (e) {
			sd(t, t.return, e);
		}
	}
	function nl(e, t, n) {
		try {
			var r = t.updateQueue, i = r === null ? null : r.lastEffect;
			if (i !== null) {
				var a = i.next;
				r = a;
				do {
					if ((r.tag & e) === e) {
						var o = r.inst, s = o.destroy;
						if (s !== void 0) {
							o.destroy = void 0, i = t;
							var c = n, l = s;
							try {
								l();
							} catch (e) {
								sd(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			sd(t, t.return, e);
		}
	}
	function rl(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				so(t, n);
			} catch (t) {
				sd(e, e.return, t);
			}
		}
	}
	function il(e, t, n) {
		n.props = ac(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			sd(e, t, n);
		}
	}
	function al(e, t) {
		try {
			var n = e.ref;
			if (n !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var r = e.stateNode;
						break;
					case 30:
						r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			sd(e, t, n);
		}
	}
	function ol(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) if (typeof r == "function") try {
			r();
		} catch (n) {
			sd(e, t, n);
		} finally {
			e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
		}
		else if (typeof n == "function") try {
			n(null);
		} catch (n) {
			sd(e, t, n);
		}
		else n.current = null;
	}
	function sl(e) {
		var t = e.type, n = e.memoizedProps, r = e.stateNode;
		try {
			a: switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && r.focus();
					break a;
				case "img": n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
			}
		} catch (t) {
			sd(e, e.return, t);
		}
	}
	function cl(e, t, n) {
		try {
			var r = e.stateNode;
			$d(r, e.type, n, t), r[xt] = t;
		} catch (t) {
			sd(e, e.return, t);
		}
	}
	function ll(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && gf(e.type) || e.tag === 4;
	}
	function ul(e) {
		a: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || ll(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && gf(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue a;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function dl(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(e, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(e), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = mn));
		else if (r !== 4 && (r === 27 && gf(e.type) && (n = e.stateNode, t = null), e = e.child, e !== null)) for (dl(e, t, n), e = e.sibling; e !== null;) dl(e, t, n), e = e.sibling;
	}
	function fl(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
		else if (r !== 4 && (r === 27 && gf(e.type) && (n = e.stateNode), e = e.child, e !== null)) for (fl(e, t, n), e = e.sibling; e !== null;) fl(e, t, n), e = e.sibling;
	}
	function pl(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			Qd(t, r, n), t[bt] = e, t[xt] = n;
		} catch (t) {
			sd(e, e.return, t);
		}
	}
	var ml = !1, hl = !1, gl = !1, _l = typeof WeakSet == "function" ? WeakSet : Set, vl = null;
	function yl(e, t) {
		if (e = e.containerInfo, nf = Sp, e = Vr(e), Hr(e)) {
			if ("selectionStart" in e) var n = {
				start: e.selectionStart,
				end: e.selectionEnd
			};
			else a: {
				n = (n = e.ownerDocument) && n.defaultView || window;
				var r = n.getSelection && n.getSelection();
				if (r && r.rangeCount !== 0) {
					n = r.anchorNode;
					var a = r.anchorOffset, o = r.focusNode;
					r = r.focusOffset;
					try {
						n.nodeType, o.nodeType;
					} catch {
						n = null;
						break a;
					}
					var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
					b: for (;;) {
						for (var m; f !== n || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || r !== 0 && f.nodeType !== 3 || (l = s + r), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
						for (;;) {
							if (f === e) break b;
							if (p === n && ++u === a && (c = s), p === o && ++d === r && (l = s), (m = f.nextSibling) !== null) break;
							f = p, p = f.parentNode;
						}
						f = m;
					}
					n = c === -1 || l === -1 ? null : {
						start: c,
						end: l
					};
				} else n = null;
			}
			n ||= {
				start: 0,
				end: 0
			};
		} else n = null;
		for (rf = {
			focusedElem: e,
			selectionRange: n
		}, Sp = !1, vl = t; vl !== null;) if (t = vl, e = t.child, t.subtreeFlags & 1028 && e !== null) e.return = t, vl = e;
		else for (; vl !== null;) {
			switch (t = vl, o = t.alternate, e = t.flags, t.tag) {
				case 0:
					if (e & 4 && (e = t.updateQueue, e = e === null ? null : e.events, e !== null)) for (n = 0; n < e.length; n++) a = e[n], a.ref.impl = a.nextImpl;
					break;
				case 11:
				case 15: break;
				case 1:
					if (e & 1024 && o !== null) {
						e = void 0, n = t, a = o.memoizedProps, o = o.memoizedState, r = n.stateNode;
						try {
							var h = ac(n.type, a);
							e = r.getSnapshotBeforeUpdate(h, o), r.__reactInternalSnapshotBeforeUpdate = e;
						} catch (e) {
							sd(n, n.return, e);
						}
					}
					break;
				case 3:
					if (e & 1024) {
						if (e = t.stateNode.containerInfo, n = e.nodeType, n === 9) yf(e);
						else if (n === 1) switch (e.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								yf(e);
								break;
							default: e.textContent = "";
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				default: if (e & 1024) throw Error(i(163));
			}
			if (e = t.sibling, e !== null) {
				e.return = t.return, vl = e;
				break;
			}
			vl = t.return;
		}
	}
	function bl(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				Fl(e, n), r & 4 && tl(5, n);
				break;
			case 1:
				if (Fl(e, n), r & 4) if (e = n.stateNode, t === null) try {
					e.componentDidMount();
				} catch (e) {
					sd(n, n.return, e);
				}
				else {
					var i = ac(n.type, t.memoizedProps);
					t = t.memoizedState;
					try {
						e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
					} catch (e) {
						sd(n, n.return, e);
					}
				}
				r & 64 && rl(n), r & 512 && al(n, n.return);
				break;
			case 3:
				if (Fl(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
							t = n.child.stateNode;
							break;
						case 1: t = n.child.stateNode;
					}
					try {
						so(e, t);
					} catch (e) {
						sd(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && pl(n);
			case 26:
			case 5:
				Fl(e, n), t === null && r & 4 && sl(n), r & 512 && al(n, n.return);
				break;
			case 12:
				Fl(e, n);
				break;
			case 31:
				Fl(e, n), r & 4 && El(e, n);
				break;
			case 13:
				Fl(e, n), r & 4 && Dl(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = dd.bind(null, n), Tf(e, n))));
				break;
			case 22:
				if (r = n.memoizedState !== null || ml, !r) {
					t = t !== null && t.memoizedState !== null || hl, i = ml;
					var a = hl;
					ml = r, (hl = t) && !a ? Ll(e, n, (n.subtreeFlags & 8772) != 0) : Fl(e, n), ml = i, hl = a;
				}
				break;
			case 30: break;
			default: Fl(e, n);
		}
	}
	function xl(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, xl(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Ot(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var Sl = null, Cl = !1;
	function wl(e, t, n) {
		for (n = n.child; n !== null;) Tl(e, t, n), n = n.sibling;
	}
	function Tl(e, t, n) {
		if (Ye && typeof Ye.onCommitFiberUnmount == "function") try {
			Ye.onCommitFiberUnmount(Je, n);
		} catch {}
		switch (n.tag) {
			case 26:
				hl || ol(n, t), wl(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && (n = n.stateNode, n.parentNode.removeChild(n));
				break;
			case 27:
				hl || ol(n, t);
				var r = Sl, i = Cl;
				gf(n.type) && (Sl = n.stateNode, Cl = !1), wl(e, t, n), jf(n.stateNode), Sl = r, Cl = i;
				break;
			case 5: hl || ol(n, t);
			case 6:
				if (r = Sl, i = Cl, Sl = null, wl(e, t, n), Sl = r, Cl = i, Sl !== null) if (Cl) try {
					(Sl.nodeType === 9 ? Sl.body : Sl.nodeName === "HTML" ? Sl.ownerDocument.body : Sl).removeChild(n.stateNode);
				} catch (e) {
					sd(n, t, e);
				}
				else try {
					Sl.removeChild(n.stateNode);
				} catch (e) {
					sd(n, t, e);
				}
				break;
			case 18:
				Sl !== null && (Cl ? (e = Sl, _f(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), Jp(e)) : _f(Sl, n.stateNode));
				break;
			case 4:
				r = Sl, i = Cl, Sl = n.stateNode.containerInfo, Cl = !0, wl(e, t, n), Sl = r, Cl = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				nl(2, n, t), hl || nl(4, n, t), wl(e, t, n);
				break;
			case 1:
				hl || (ol(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function" && il(n, t, r)), wl(e, t, n);
				break;
			case 21:
				wl(e, t, n);
				break;
			case 22:
				hl = (r = hl) || n.memoizedState !== null, wl(e, t, n), hl = r;
				break;
			default: wl(e, t, n);
		}
	}
	function El(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
			e = e.dehydrated;
			try {
				Jp(e);
			} catch (e) {
				sd(t, t.return, e);
			}
		}
	}
	function Dl(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
			Jp(e);
		} catch (e) {
			sd(t, t.return, e);
		}
	}
	function Ol(e) {
		switch (e.tag) {
			case 31:
			case 13:
			case 19:
				var t = e.stateNode;
				return t === null && (t = e.stateNode = new _l()), t;
			case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new _l()), t;
			default: throw Error(i(435, e.tag));
		}
	}
	function kl(e, t) {
		var n = Ol(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = fd.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function Al(e, t) {
		var n = t.deletions;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var a = n[r], o = e, s = t, c = s;
			a: for (; c !== null;) {
				switch (c.tag) {
					case 27:
						if (gf(c.type)) {
							Sl = c.stateNode, Cl = !1;
							break a;
						}
						break;
					case 5:
						Sl = c.stateNode, Cl = !1;
						break a;
					case 3:
					case 4:
						Sl = c.stateNode.containerInfo, Cl = !0;
						break a;
				}
				c = c.return;
			}
			if (Sl === null) throw Error(i(160));
			Tl(o, s, a), Sl = null, Cl = !1, o = a.alternate, o !== null && (o.return = null), a.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) Ml(t, e), t = t.sibling;
	}
	var jl = null;
	function Ml(e, t) {
		var n = e.alternate, r = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				Al(t, e), Nl(e), r & 4 && (nl(3, e, e.return), tl(3, e), nl(5, e, e.return));
				break;
			case 1:
				Al(t, e), Nl(e), r & 512 && (hl || n === null || ol(n, n.return)), r & 64 && ml && (e = e.updateQueue, e !== null && (r = e.callbacks, r !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? r : n.concat(r))));
				break;
			case 26:
				var a = jl;
				if (Al(t, e), Nl(e), r & 512 && (hl || n === null || ol(n, n.return)), r & 4) {
					var o = n === null ? null : n.memoizedState;
					if (r = e.memoizedState, n === null) if (r === null) if (e.stateNode === null) {
						a: {
							r = e.type, n = e.memoizedProps, a = a.ownerDocument || a;
							b: switch (r) {
								case "title":
									o = a.getElementsByTagName("title")[0], (!o || o[Dt] || o[bt] || o.namespaceURI === "http://www.w3.org/2000/svg" || o.hasAttribute("itemprop")) && (o = a.createElement(r), a.head.insertBefore(o, a.querySelector("head > title"))), Qd(o, r, n), o[bt] = e, Nt(o), r = o;
									break a;
								case "link":
									var s = np("link", "href", a).get(r + (n.href || ""));
									if (s) {
										for (var c = 0; c < s.length; c++) if (o = s[c], o.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && o.getAttribute("rel") === (n.rel == null ? null : n.rel) && o.getAttribute("title") === (n.title == null ? null : n.title) && o.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
											s.splice(c, 1);
											break b;
										}
									}
									o = a.createElement(r), Qd(o, r, n), a.head.appendChild(o);
									break;
								case "meta":
									if (s = np("meta", "content", a).get(r + (n.content || ""))) {
										for (c = 0; c < s.length; c++) if (o = s[c], o.getAttribute("content") === (n.content == null ? null : "" + n.content) && o.getAttribute("name") === (n.name == null ? null : n.name) && o.getAttribute("property") === (n.property == null ? null : n.property) && o.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && o.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
											s.splice(c, 1);
											break b;
										}
									}
									o = a.createElement(r), Qd(o, r, n), a.head.appendChild(o);
									break;
								default: throw Error(i(468, r));
							}
							o[bt] = e, Nt(o), r = o;
						}
						e.stateNode = r;
					} else rp(a, e.type, e.stateNode);
					else e.stateNode = Zf(a, r, e.memoizedProps);
					else o === r ? r === null && e.stateNode !== null && cl(e, e.memoizedProps, n.memoizedProps) : (o === null ? n.stateNode !== null && (n = n.stateNode, n.parentNode.removeChild(n)) : o.count--, r === null ? rp(a, e.type, e.stateNode) : Zf(a, r, e.memoizedProps));
				}
				break;
			case 27:
				Al(t, e), Nl(e), r & 512 && (hl || n === null || ol(n, n.return)), n !== null && r & 4 && cl(e, e.memoizedProps, n.memoizedProps);
				break;
			case 5:
				if (Al(t, e), Nl(e), r & 512 && (hl || n === null || ol(n, n.return)), e.flags & 32) {
					a = e.stateNode;
					try {
						on(a, "");
					} catch (t) {
						sd(e, e.return, t);
					}
				}
				r & 4 && e.stateNode != null && (a = e.memoizedProps, cl(e, a, n === null ? a : n.memoizedProps)), r & 1024 && (gl = !0);
				break;
			case 6:
				if (Al(t, e), Nl(e), r & 4) {
					if (e.stateNode === null) throw Error(i(162));
					r = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = r;
					} catch (t) {
						sd(e, e.return, t);
					}
				}
				break;
			case 3:
				if (tp = null, a = jl, jl = Nf(t.containerInfo), Al(t, e), jl = a, Nl(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
					Jp(t.containerInfo);
				} catch (t) {
					sd(e, e.return, t);
				}
				gl && (gl = !1, Pl(e));
				break;
			case 4:
				r = jl, jl = Nf(e.stateNode.containerInfo), Al(t, e), Nl(e), jl = r;
				break;
			case 12:
				Al(t, e), Nl(e);
				break;
			case 31:
				Al(t, e), Nl(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, kl(e, r)));
				break;
			case 13:
				Al(t, e), Nl(e), e.child.flags & 8192 && e.memoizedState !== null != (n !== null && n.memoizedState !== null) && (hu = ze()), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, kl(e, r)));
				break;
			case 22:
				a = e.memoizedState !== null;
				var l = n !== null && n.memoizedState !== null, u = ml, d = hl;
				if (ml = u || a, hl = d || l, Al(t, e), hl = d, ml = u, Nl(e), r & 8192) a: for (t = e.stateNode, t._visibility = a ? t._visibility & -2 : t._visibility | 1, a && (n === null || l || ml || hl || Il(e)), n = null, t = e;;) {
					if (t.tag === 5 || t.tag === 26) {
						if (n === null) {
							l = n = t;
							try {
								if (o = l.stateNode, a) s = o.style, typeof s.setProperty == "function" ? s.setProperty("display", "none", "important") : s.display = "none";
								else {
									c = l.stateNode;
									var f = l.memoizedProps.style, p = f != null && f.hasOwnProperty("display") ? f.display : null;
									c.style.display = p == null || typeof p == "boolean" ? "" : ("" + p).trim();
								}
							} catch (e) {
								sd(l, l.return, e);
							}
						}
					} else if (t.tag === 6) {
						if (n === null) {
							l = t;
							try {
								l.stateNode.nodeValue = a ? "" : l.memoizedProps;
							} catch (e) {
								sd(l, l.return, e);
							}
						}
					} else if (t.tag === 18) {
						if (n === null) {
							l = t;
							try {
								var m = l.stateNode;
								a ? vf(m, !0) : vf(l.stateNode, !1);
							} catch (e) {
								sd(l, l.return, e);
							}
						}
					} else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
						t.child.return = t, t = t.child;
						continue;
					}
					if (t === e) break a;
					for (; t.sibling === null;) {
						if (t.return === null || t.return === e) break a;
						n === t && (n = null), t = t.return;
					}
					n === t && (n = null), t.sibling.return = t.return, t = t.sibling;
				}
				r & 4 && (r = e.updateQueue, r !== null && (n = r.retryQueue, n !== null && (r.retryQueue = null, kl(e, n))));
				break;
			case 19:
				Al(t, e), Nl(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, kl(e, r)));
				break;
			case 30: break;
			case 21: break;
			default: Al(t, e), Nl(e);
		}
	}
	function Nl(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (ll(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				if (n == null) throw Error(i(160));
				switch (n.tag) {
					case 27:
						var a = n.stateNode;
						fl(e, ul(e), a);
						break;
					case 5:
						var o = n.stateNode;
						n.flags & 32 && (on(o, ""), n.flags &= -33), fl(e, ul(e), o);
						break;
					case 3:
					case 4:
						var s = n.stateNode.containerInfo;
						dl(e, ul(e), s);
						break;
					default: throw Error(i(161));
				}
			} catch (t) {
				sd(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function Pl(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			Pl(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
		}
	}
	function Fl(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) bl(e, t.alternate, t), t = t.sibling;
	}
	function Il(e) {
		for (e = e.child; e !== null;) {
			var t = e;
			switch (t.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					nl(4, t, t.return), Il(t);
					break;
				case 1:
					ol(t, t.return);
					var n = t.stateNode;
					typeof n.componentWillUnmount == "function" && il(t, t.return, n), Il(t);
					break;
				case 27: jf(t.stateNode);
				case 26:
				case 5:
					ol(t, t.return), Il(t);
					break;
				case 22:
					t.memoizedState === null && Il(t);
					break;
				case 30:
					Il(t);
					break;
				default: Il(t);
			}
			e = e.sibling;
		}
	}
	function Ll(e, t, n) {
		for (n &&= (t.subtreeFlags & 8772) != 0, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags;
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					Ll(i, a, n), tl(4, a);
					break;
				case 1:
					if (Ll(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						sd(r, r.return, e);
					}
					if (r = a, i = r.updateQueue, i !== null) {
						var s = r.stateNode;
						try {
							var c = i.shared.hiddenCallbacks;
							if (c !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < c.length; i++) oo(c[i], s);
						} catch (e) {
							sd(r, r.return, e);
						}
					}
					n && o & 64 && rl(a), al(a, a.return);
					break;
				case 27: pl(a);
				case 26:
				case 5:
					Ll(i, a, n), n && r === null && o & 4 && sl(a), al(a, a.return);
					break;
				case 12:
					Ll(i, a, n);
					break;
				case 31:
					Ll(i, a, n), n && o & 4 && El(i, a);
					break;
				case 13:
					Ll(i, a, n), n && o & 4 && Dl(i, a);
					break;
				case 22:
					a.memoizedState === null && Ll(i, a, n), al(a, a.return);
					break;
				case 30: break;
				default: Ll(i, a, n);
			}
			t = t.sibling;
		}
	}
	function Rl(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Sa(n));
	}
	function zl(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Sa(e));
	}
	function Bl(e, t, n, r) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) Vl(e, t, n, r), t = t.sibling;
	}
	function Vl(e, t, n, r) {
		var i = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				Bl(e, t, n, r), i & 2048 && tl(9, t);
				break;
			case 1:
				Bl(e, t, n, r);
				break;
			case 3:
				Bl(e, t, n, r), i & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Sa(e)));
				break;
			case 12:
				if (i & 2048) {
					Bl(e, t, n, r), e = t.stateNode;
					try {
						var a = t.memoizedProps, o = a.id, s = a.onPostCommit;
						typeof s == "function" && s(o, t.alternate === null ? "mount" : "update", e.passiveEffectDuration, -0);
					} catch (e) {
						sd(t, t.return, e);
					}
				} else Bl(e, t, n, r);
				break;
			case 31:
				Bl(e, t, n, r);
				break;
			case 13:
				Bl(e, t, n, r);
				break;
			case 23: break;
			case 22:
				a = t.stateNode, o = t.alternate, t.memoizedState === null ? a._visibility & 2 ? Bl(e, t, n, r) : (a._visibility |= 2, Hl(e, t, n, r, (t.subtreeFlags & 10256) != 0 || !1)) : a._visibility & 2 ? Bl(e, t, n, r) : Ul(e, t), i & 2048 && Rl(o, t);
				break;
			case 24:
				Bl(e, t, n, r), i & 2048 && zl(t.alternate, t);
				break;
			default: Bl(e, t, n, r);
		}
	}
	function Hl(e, t, n, r, i) {
		for (i &&= (t.subtreeFlags & 10256) != 0 || !1, t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					Hl(a, o, s, c, i), tl(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, Hl(a, o, s, c, i)) : u._visibility & 2 ? Hl(a, o, s, c, i) : Ul(a, o), i && l & 2048 && Rl(o.alternate, o);
					break;
				case 24:
					Hl(a, o, s, c, i), i && l & 2048 && zl(o.alternate, o);
					break;
				default: Hl(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function Ul(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					Ul(n, r), i & 2048 && Rl(r.alternate, r);
					break;
				case 24:
					Ul(n, r), i & 2048 && zl(r.alternate, r);
					break;
				default: Ul(n, r);
			}
			t = t.sibling;
		}
	}
	var Wl = 8192;
	function Gl(e, t, n) {
		if (e.subtreeFlags & Wl) for (e = e.child; e !== null;) Kl(e, t, n), e = e.sibling;
	}
	function Kl(e, t, n) {
		switch (e.tag) {
			case 26:
				Gl(e, t, n), e.flags & Wl && e.memoizedState !== null && op(n, jl, e.memoizedState, e.memoizedProps);
				break;
			case 5:
				Gl(e, t, n);
				break;
			case 3:
			case 4:
				var r = jl;
				jl = Nf(e.stateNode.containerInfo), Gl(e, t, n), jl = r;
				break;
			case 22:
				e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = Wl, Wl = 16777216, Gl(e, t, n), Wl = r) : Gl(e, t, n));
				break;
			default: Gl(e, t, n);
		}
	}
	function ql(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child, e !== null)) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function Jl(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				vl = r, Zl(r, e);
			}
			ql(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) Yl(e), e = e.sibling;
	}
	function Yl(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				Jl(e), e.flags & 2048 && nl(9, e, e.return);
				break;
			case 3:
				Jl(e);
				break;
			case 12:
				Jl(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Xl(e)) : Jl(e);
				break;
			default: Jl(e);
		}
	}
	function Xl(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				vl = r, Zl(r, e);
			}
			ql(e);
		}
		for (e = e.child; e !== null;) {
			switch (t = e, t.tag) {
				case 0:
				case 11:
				case 15:
					nl(8, t, t.return), Xl(t);
					break;
				case 22:
					n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Xl(t));
					break;
				default: Xl(t);
			}
			e = e.sibling;
		}
	}
	function Zl(e, t) {
		for (; vl !== null;) {
			var n = vl;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					nl(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: Sa(n.memoizedState.cache);
			}
			if (r = n.child, r !== null) r.return = n, vl = r;
			else a: for (n = e; vl !== null;) {
				r = vl;
				var i = r.sibling, a = r.return;
				if (xl(r), r === n) {
					vl = null;
					break a;
				}
				if (i !== null) {
					i.return = a, vl = i;
					break a;
				}
				vl = a;
			}
		}
	}
	var Ql = {
		getCacheForType: function(e) {
			var t = ma(ba), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return ma(ba).controller.signal;
		}
	}, $l = typeof WeakMap == "function" ? WeakMap : Map, N = 0, eu = null, P = null, F = 0, tu = 0, nu = null, ru = !1, iu = !1, au = !1, ou = 0, su = 0, cu = 0, lu = 0, uu = 0, du = 0, I = 0, fu = null, pu = null, mu = !1, hu = 0, gu = 0, _u = Infinity, vu = null, yu = null, bu = 0, xu = null, Su = null, Cu = 0, wu = 0, Tu = null, Eu = null, Du = 0, Ou = null;
	function ku() {
		return N & 2 && F !== 0 ? F & -F : C.T === null ? _t() : Od();
	}
	function Au() {
		if (du === 0) if (!(F & 536870912) || O) {
			var e = nt;
			nt <<= 1, !(nt & 3932160) && (nt = 262144), du = e;
		} else du = 536870912;
		return e = mo.current, e !== null && (e.flags |= 32), du;
	}
	function ju(e, t, n) {
		(e === eu && (tu === 2 || tu === 9) || e.cancelPendingCommit !== null) && (Ru(e, 0), Fu(e, F, du, !1)), ut(e, n), (!(N & 2) || e !== eu) && (e === eu && (!(N & 2) && (lu |= n), su === 4 && Fu(e, F, du, !1)), bd(e));
	}
	function Mu(e, t, n) {
		if (N & 6) throw Error(i(327));
		var r = !n && (t & 127) == 0 && (t & e.expiredLanes) === 0 || ot(e, t), a = r ? Ku(e, t) : Wu(e, t, !0), o = r;
		do {
			if (a === 0) {
				iu && !r && Fu(e, t, 0, !1);
				break;
			} else {
				if (n = e.current.alternate, o && !Pu(n)) {
					a = Wu(e, t, !1), o = !1;
					continue;
				}
				if (a === 2) {
					if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
					else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
					if (s !== 0) {
						t = s;
						a: {
							var c = e;
							a = fu;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (Ru(c, s).flags |= 256), s = Wu(c, s, !1), s !== 2) {
								if (au && !l) {
									c.errorRecoveryDisabledLanes |= o, lu |= o, a = 4;
									break a;
								}
								o = pu, pu = a, o !== null && (pu === null ? pu = o : pu.push.apply(pu, o));
							}
							a = s;
						}
						if (o = !1, a !== 2) continue;
					}
				}
				if (a === 1) {
					Ru(e, 0), Fu(e, t, 0, !0);
					break;
				}
				a: {
					switch (r = e, o = a, o) {
						case 0:
						case 1: throw Error(i(345));
						case 4: if ((t & 4194048) !== t) break;
						case 6:
							Fu(r, t, du, !ru);
							break a;
						case 2:
							pu = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(i(329));
					}
					if ((t & 62914560) === t && (a = hu + 300 - ze(), 10 < a)) {
						if (Fu(r, t, du, !ru), at(r, 0, !0) !== 0) break a;
						Cu = t, r.timeoutHandle = df(Nu.bind(null, r, n, pu, vu, mu, t, du, lu, I, ru, o, "Throttled", -0, 0), a);
						break a;
					}
					Nu(r, n, pu, vu, mu, t, du, lu, I, ru, o, null, -0, 0);
				}
			}
			break;
		} while (1);
		bd(e);
	}
	function Nu(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		if (e.timeoutHandle = -1, d = t.subtreeFlags, d & 8192 || (d & 16785408) == 16785408) {
			d = {
				stylesheets: null,
				count: 0,
				imgCount: 0,
				imgBytes: 0,
				suspenseyImages: [],
				waitingForImages: !0,
				waitingForViewTransition: !1,
				unsuspend: mn
			}, Kl(t, a, d);
			var m = (a & 62914560) === a ? hu - ze() : (a & 4194048) === a ? gu - ze() : 0;
			if (m = cp(d, m), m !== null) {
				Cu = a, e.cancelPendingCommit = m($u.bind(null, e, t, a, n, r, i, o, s, c, u, d, null, f, p)), Fu(e, a, o, !l);
				return;
			}
		}
		$u(e, t, a, n, r, i, o, s, c);
	}
	function Pu(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!Ir(a(), i)) return !1;
				} catch {
					return !1;
				}
			}
			if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
			else {
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return !0;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
		}
		return !0;
	}
	function Fu(e, t, n, r) {
		t &= ~uu, t &= ~lu, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - Ze(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && ft(e, n, t);
	}
	function Iu() {
		return N & 6 ? !0 : (xd(0, !1), !1);
	}
	function Lu() {
		if (P !== null) {
			if (tu === 0) var e = P.return;
			else e = P, oa = aa = null, Vo(e), Ha = null, Ua = 0, e = P;
			for (; e !== null;) el(e.alternate, e), e = e.return;
			P = null;
		}
	}
	function Ru(e, t) {
		var n = e.timeoutHandle;
		n !== -1 && (e.timeoutHandle = -1, ff(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), Cu = 0, Lu(), eu = e, P = n = Ci(e.current, null), F = t, tu = 0, nu = null, ru = !1, iu = ot(e, t), au = !1, I = du = uu = lu = cu = su = 0, pu = fu = null, mu = !1, t & 8 && (t |= t & 32);
		var r = e.entangledLanes;
		if (r !== 0) for (e = e.entanglements, r &= t; 0 < r;) {
			var i = 31 - Ze(r), a = 1 << i;
			t |= e[i], r &= ~a;
		}
		return ou = t, pi(), n;
	}
	function zu(e, t) {
		M = null, C.H = Zs, t === Na || t === j ? (t = Ba(), tu = 3) : t === Pa ? (t = Ba(), tu = 4) : tu = t === hc ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, nu = t, P === null && (su = 1, lc(e, ji(t, e.current)));
	}
	function Bu() {
		var e = mo.current;
		return e === null ? !0 : (F & 4194048) === F ? ho === null : (F & 62914560) === F || F & 536870912 ? e === ho : !1;
	}
	function Vu() {
		var e = C.H;
		return C.H = Zs, e === null ? Zs : e;
	}
	function Hu() {
		var e = C.A;
		return C.A = Ql, e;
	}
	function Uu() {
		su = 4, ru || (F & 4194048) !== F && mo.current !== null || (iu = !0), !(cu & 134217727) && !(lu & 134217727) || eu === null || Fu(eu, F, du, !1);
	}
	function Wu(e, t, n) {
		var r = N;
		N |= 2;
		var i = Vu(), a = Hu();
		(eu !== e || F !== t) && (vu = null, Ru(e, t)), t = !1;
		var o = su;
		a: do
			try {
				if (tu !== 0 && P !== null) {
					var s = P, c = nu;
					switch (tu) {
						case 8:
							Lu(), o = 6;
							break a;
						case 3:
						case 2:
						case 9:
						case 6:
							mo.current === null && (t = !0);
							var l = tu;
							if (tu = 0, nu = null, Xu(e, s, c, l), n && iu) {
								o = 0;
								break a;
							}
							break;
						default: l = tu, tu = 0, nu = null, Xu(e, s, c, l);
					}
				}
				Gu(), o = su;
				break;
			} catch (t) {
				zu(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, oa = aa = null, N = r, C.H = i, C.A = a, P === null && (eu = null, F = 0, pi()), o;
	}
	function Gu() {
		for (; P !== null;) Ju(P);
	}
	function Ku(e, t) {
		var n = N;
		N |= 2;
		var r = Vu(), a = Hu();
		eu !== e || F !== t ? (vu = null, _u = ze() + 500, Ru(e, t)) : iu = ot(e, t);
		a: do
			try {
				if (tu !== 0 && P !== null) {
					t = P;
					var o = nu;
					b: switch (tu) {
						case 1:
							tu = 0, nu = null, Xu(e, t, o, 1);
							break;
						case 2:
						case 9:
							if (Ia(o)) {
								tu = 0, nu = null, Yu(t);
								break;
							}
							t = function() {
								tu !== 2 && tu !== 9 || eu !== e || (tu = 7), bd(e);
							}, o.then(t, t);
							break a;
						case 3:
							tu = 7;
							break a;
						case 4:
							tu = 5;
							break a;
						case 7:
							Ia(o) ? (tu = 0, nu = null, Yu(t)) : (tu = 0, nu = null, Xu(e, t, o, 7));
							break;
						case 5:
							var s = null;
							switch (P.tag) {
								case 26: s = P.memoizedState;
								case 5:
								case 27:
									var c = P;
									if (s ? ap(s) : c.stateNode.complete) {
										tu = 0, nu = null;
										var l = c.sibling;
										if (l !== null) P = l;
										else {
											var u = c.return;
											u === null ? P = null : (P = u, Zu(u));
										}
										break b;
									}
							}
							tu = 0, nu = null, Xu(e, t, o, 5);
							break;
						case 6:
							tu = 0, nu = null, Xu(e, t, o, 6);
							break;
						case 8:
							Lu(), su = 6;
							break a;
						default: throw Error(i(462));
					}
				}
				qu();
				break;
			} catch (t) {
				zu(e, t);
			}
		while (1);
		return oa = aa = null, C.H = r, C.A = a, N = n, P === null ? (eu = null, F = 0, pi(), su) : 0;
	}
	function qu() {
		for (; P !== null && !Le();) Ju(P);
	}
	function Ju(e) {
		var t = Gc(e.alternate, e, ou);
		e.memoizedProps = e.pendingProps, t === null ? Zu(e) : P = t;
	}
	function Yu(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = kc(n, t, t.pendingProps, t.type, void 0, F);
				break;
			case 11:
				t = kc(n, t, t.pendingProps, t.type.render, t.ref, F);
				break;
			case 5: Vo(t);
			default: el(n, t), t = P = wi(t, ou), t = Gc(n, t, ou);
		}
		e.memoizedProps = e.pendingProps, t === null ? Zu(e) : P = t;
	}
	function Xu(e, t, n, r) {
		oa = aa = null, Vo(t), Ha = null, Ua = 0;
		var i = t.return;
		try {
			if (mc(e, i, t, n, F)) {
				su = 1, lc(e, ji(n, e.current)), P = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw P = i, t;
			su = 1, lc(e, ji(n, e.current)), P = null;
			return;
		}
		t.flags & 32768 ? (O || r === 1 ? e = !0 : iu || F & 536870912 ? e = !1 : (ru = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = mo.current, r !== null && r.tag === 13 && (r.flags |= 16384))), Qu(t, e)) : Zu(t);
	}
	function Zu(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				Qu(t, ru);
				return;
			}
			e = t.return;
			var n = Qc(t.alternate, t, ou);
			if (n !== null) {
				P = n;
				return;
			}
			if (t = t.sibling, t !== null) {
				P = t;
				return;
			}
			P = t = e;
		} while (t !== null);
		su === 0 && (su = 5);
	}
	function Qu(e, t) {
		do {
			var n = $c(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, P = n;
				return;
			}
			if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
				P = e;
				return;
			}
			P = e = n;
		} while (e !== null);
		su = 6, P = null;
	}
	function $u(e, t, n, r, a, o, s, c, l) {
		e.cancelPendingCommit = null;
		do
			id();
		while (bu !== 0);
		if (N & 6) throw Error(i(327));
		if (t !== null) {
			if (t === e.current) throw Error(i(177));
			if (o = t.lanes | t.childLanes, o |= fi, dt(e, n, o, s, c, l), e === eu && (P = eu = null, F = 0), Su = t, xu = e, Cu = n, wu = o, Tu = a, Eu = r, t.subtreeFlags & 10256 || t.flags & 10256 ? (e.callbackNode = null, e.callbackPriority = 0, pd(Ue, function() {
				return ad(), null;
			})) : (e.callbackNode = null, e.callbackPriority = 0), r = (t.flags & 13878) != 0, t.subtreeFlags & 13878 || r) {
				r = C.T, C.T = null, a = w.p, w.p = 2, s = N, N |= 4;
				try {
					yl(e, t, n);
				} finally {
					N = s, w.p = a, C.T = r;
				}
			}
			bu = 1, ed(), td(), nd();
		}
	}
	function ed() {
		if (bu === 1) {
			bu = 0;
			var e = xu, t = Su, n = (t.flags & 13878) != 0;
			if (t.subtreeFlags & 13878 || n) {
				n = C.T, C.T = null;
				var r = w.p;
				w.p = 2;
				var i = N;
				N |= 4;
				try {
					Ml(t, e);
					var a = rf, o = Vr(e.containerInfo), s = a.focusedElem, c = a.selectionRange;
					if (o !== s && s && s.ownerDocument && Br(s.ownerDocument.documentElement, s)) {
						if (c !== null && Hr(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = zr(s, h), v = zr(s, g);
									if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
										var y = d.createRange();
										y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
									}
								}
							}
						}
						for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
							element: p,
							left: p.scrollLeft,
							top: p.scrollTop
						});
						for (typeof s.focus == "function" && s.focus(), s = 0; s < d.length; s++) {
							var b = d[s];
							b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
						}
					}
					Sp = !!nf, rf = nf = null;
				} finally {
					N = i, w.p = r, C.T = n;
				}
			}
			e.current = t, bu = 2;
		}
	}
	function td() {
		if (bu === 2) {
			bu = 0;
			var e = xu, t = Su, n = (t.flags & 8772) != 0;
			if (t.subtreeFlags & 8772 || n) {
				n = C.T, C.T = null;
				var r = w.p;
				w.p = 2;
				var i = N;
				N |= 4;
				try {
					bl(e, t.alternate, t);
				} finally {
					N = i, w.p = r, C.T = n;
				}
			}
			bu = 3;
		}
	}
	function nd() {
		if (bu === 4 || bu === 3) {
			bu = 0, Re();
			var e = xu, t = Su, n = Cu, r = Eu;
			t.subtreeFlags & 10256 || t.flags & 10256 ? bu = 5 : (bu = 0, Su = xu = null, rd(e, e.pendingLanes));
			var i = e.pendingLanes;
			if (i === 0 && (yu = null), gt(n), t = t.stateNode, Ye && typeof Ye.onCommitFiberRoot == "function") try {
				Ye.onCommitFiberRoot(Je, t, void 0, (t.current.flags & 128) == 128);
			} catch {}
			if (r !== null) {
				t = C.T, i = w.p, w.p = 2, C.T = null;
				try {
					for (var a = e.onRecoverableError, o = 0; o < r.length; o++) {
						var s = r[o];
						a(s.value, { componentStack: s.stack });
					}
				} finally {
					C.T = t, w.p = i;
				}
			}
			Cu & 3 && id(), bd(e), i = e.pendingLanes, n & 261930 && i & 42 ? e === Ou ? Du++ : (Du = 0, Ou = e) : Du = 0, xd(0, !1);
		}
	}
	function rd(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Sa(t)));
	}
	function id() {
		return ed(), td(), nd(), ad();
	}
	function ad() {
		if (bu !== 5) return !1;
		var e = xu, t = wu;
		wu = 0;
		var n = gt(Cu), r = C.T, a = w.p;
		try {
			w.p = 32 > n ? 32 : n, C.T = null, n = Tu, Tu = null;
			var o = xu, s = Cu;
			if (bu = 0, Su = xu = null, Cu = 0, N & 6) throw Error(i(331));
			var c = N;
			if (N |= 4, Yl(o.current), Vl(o, o.current, s, n), N = c, xd(0, !1), Ye && typeof Ye.onPostCommitFiberRoot == "function") try {
				Ye.onPostCommitFiberRoot(Je, o);
			} catch {}
			return !0;
		} finally {
			w.p = a, C.T = r, rd(e, t);
		}
	}
	function od(e, t, n) {
		t = ji(n, t), t = dc(e.stateNode, t, 2), e = eo(e, t, 2), e !== null && (ut(e, 2), bd(e));
	}
	function sd(e, t, n) {
		if (e.tag === 3) od(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				od(t, e, n);
				break;
			} else if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (yu === null || !yu.has(r))) {
					e = ji(n, e), n = fc(2), r = eo(t, n, 2), r !== null && (pc(n, r, t, e), ut(r, 2), bd(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function cd(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new $l();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (au = !0, i.add(n), e = ld.bind(null, e, t, n), t.then(e, e));
	}
	function ld(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, eu === e && (F & n) === n && (su === 4 || su === 3 && (F & 62914560) === F && 300 > ze() - hu ? !(N & 2) && Ru(e, 0) : uu |= n, I === F && (I = 0)), bd(e);
	}
	function ud(e, t) {
		t === 0 && (t = ct()), e = gi(e, t), e !== null && (ut(e, t), bd(e));
	}
	function dd(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), ud(e, n);
	}
	function fd(e, t) {
		var n = 0;
		switch (e.tag) {
			case 31:
			case 13:
				var r = e.stateNode, a = e.memoizedState;
				a !== null && (n = a.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			case 22:
				r = e.stateNode._retryCache;
				break;
			default: throw Error(i(314));
		}
		r !== null && r.delete(t), ud(e, n);
	}
	function pd(e, t) {
		return Fe(e, t);
	}
	var md = null, hd = null, gd = !1, _d = !1, vd = !1, yd = 0;
	function bd(e) {
		e !== hd && e.next === null && (hd === null ? md = hd = e : hd = hd.next = e), _d = !0, gd || (gd = !0, Dd());
	}
	function xd(e, t) {
		if (!vd && _d) {
			vd = !0;
			do
				for (var n = !1, r = md; r !== null;) {
					if (!t) if (e !== 0) {
						var i = r.pendingLanes;
						if (i === 0) var a = 0;
						else {
							var o = r.suspendedLanes, s = r.pingedLanes;
							a = (1 << 31 - Ze(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 201326741 ? a & 201326741 | 1 : a ? a | 2 : 0;
						}
						a !== 0 && (n = !0, Ed(r, a));
					} else a = F, a = at(r, r === eu ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || ot(r, a) || (n = !0, Ed(r, a));
					r = r.next;
				}
			while (n);
			vd = !1;
		}
	}
	function Sd() {
		Cd();
	}
	function Cd() {
		_d = gd = !1;
		var e = 0;
		yd !== 0 && uf() && (e = yd);
		for (var t = ze(), n = null, r = md; r !== null;) {
			var i = r.next, a = wd(r, t);
			a === 0 ? (r.next = null, n === null ? md = i : n.next = i, i === null && (hd = n)) : (n = r, (e !== 0 || a & 3) && (_d = !0)), r = i;
		}
		bu !== 0 && bu !== 5 || xd(e, !1), yd !== 0 && (yd = 0);
	}
	function wd(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - Ze(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = st(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = eu, n = F, n = at(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (tu === 2 || tu === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && Ie(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || ot(e, n)) {
			if (t = n & -n, t === e.callbackPriority) return t;
			switch (r !== null && Ie(r), gt(n)) {
				case 2:
				case 8:
					n = He;
					break;
				case 32:
					n = Ue;
					break;
				case 268435456:
					n = Ge;
					break;
				default: n = Ue;
			}
			return r = Td.bind(null, e), n = Fe(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && Ie(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function Td(e, t) {
		if (bu !== 0 && bu !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (id() && e.callbackNode !== n) return null;
		var r = F;
		return r = at(e, e === eu ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (Mu(e, r, t), wd(e, ze()), e.callbackNode != null && e.callbackNode === n ? Td.bind(null, e) : null);
	}
	function Ed(e, t) {
		if (id()) return null;
		Mu(e, t, !0);
	}
	function Dd() {
		mf(function() {
			N & 6 ? Fe(Ve, Sd) : Cd();
		});
	}
	function Od() {
		if (yd === 0) {
			var e = Ca;
			e === 0 && (e = tt, tt <<= 1, !(tt & 261888) && (tt = 256)), yd = e;
		}
		return yd;
	}
	function kd(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : pn("" + e);
	}
	function Ad(e, t) {
		var n = t.ownerDocument.createElement("input");
		return n.name = t.name, n.value = t.value, e.id && n.setAttribute("form", e.id), t.parentNode.insertBefore(n, t), e = new FormData(e), n.parentNode.removeChild(n), e;
	}
	function jd(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = kd((i[xt] || null).action), o = r.submitter;
			o && (t = (t = o[xt] || null) ? kd(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
			var s = new Fn("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (yd !== 0) {
								var e = o ? Ad(i, o) : new FormData(i);
								Ls(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == "function" && (s.preventDefault(), e = o ? Ad(i, o) : new FormData(i), Ls(n, {
							pending: !0,
							data: e,
							method: i.method,
							action: a
						}, a, e));
					},
					currentTarget: i
				}]
			});
		}
	}
	for (var Md = 0; Md < ci.length; Md++) {
		var Nd = ci[Md];
		D(Nd.toLowerCase(), "on" + (Nd[0].toUpperCase() + Nd.slice(1)));
	}
	D(ei, "onAnimationEnd"), D(ti, "onAnimationIteration"), D(ni, "onAnimationStart"), D("dblclick", "onDoubleClick"), D("focusin", "onFocus"), D("focusout", "onBlur"), D(ri, "onTransitionRun"), D(ii, "onTransitionStart"), D(ai, "onTransitionCancel"), D(oi, "onTransitionEnd"), Lt("onMouseEnter", ["mouseout", "mouseover"]), Lt("onMouseLeave", ["mouseout", "mouseover"]), Lt("onPointerEnter", ["pointerout", "pointerover"]), Lt("onPointerLeave", ["pointerout", "pointerover"]), It("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), It("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), It("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), It("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), It("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), It("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var Pd = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Fd = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Pd));
	function Id(e, t) {
		t = (t & 4) != 0;
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = r.event;
			r = r.listeners;
			a: {
				var a = void 0;
				if (t) for (var o = r.length - 1; 0 <= o; o--) {
					var s = r[o], c = s.instance, l = s.currentTarget;
					if (s = s.listener, c !== a && i.isPropagationStopped()) break a;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						li(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break a;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						li(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function L(e, t) {
		var n = t[Ct];
		n === void 0 && (n = t[Ct] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (Bd(t, e, 2, !1), n.add(r));
	}
	function Ld(e, t, n) {
		var r = 0;
		t && (r |= 4), Bd(n, e, r, t);
	}
	var Rd = "_reactListening" + Math.random().toString(36).slice(2);
	function zd(e) {
		if (!e[Rd]) {
			e[Rd] = !0, Pt.forEach(function(t) {
				t !== "selectionchange" && (Fd.has(t) || Ld(t, !1, e), Ld(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[Rd] || (t[Rd] = !0, Ld("selectionchange", !1, t));
		}
	}
	function Bd(e, t, n, r) {
		switch (kp(t)) {
			case 2:
				var i = Cp;
				break;
			case 8:
				i = wp;
				break;
			default: i = Tp;
		}
		n = i.bind(null, t, n, e), i = void 0, !wn || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function Vd(e, t, n, r, i) {
		var a = r;
		if (!(t & 1) && !(t & 2) && r !== null) a: for (;;) {
			if (r === null) return;
			var s = r.tag;
			if (s === 3 || s === 4) {
				var c = r.stateNode.containerInfo;
				if (c === i) break;
				if (s === 4) for (s = r.return; s !== null;) {
					var l = s.tag;
					if ((l === 3 || l === 4) && s.stateNode.containerInfo === i) return;
					s = s.return;
				}
				for (; c !== null;) {
					if (s = kt(c), s === null) return;
					if (l = s.tag, l === 5 || l === 6 || l === 26 || l === 27) {
						r = a = s;
						continue a;
					}
					c = c.parentNode;
				}
			}
			r = r.return;
		}
		xn(function() {
			var r = a, i = gn(n), s = [];
			a: {
				var c = si.get(e);
				if (c !== void 0) {
					var l = Fn, u = e;
					switch (e) {
						case "keypress": if (An(n) === 0) break a;
						case "keydown":
						case "keyup":
							l = $n;
							break;
						case "focusin":
							u = "focus", l = Wn;
							break;
						case "focusout":
							u = "blur", l = Wn;
							break;
						case "beforeblur":
						case "afterblur":
							l = Wn;
							break;
						case "click": if (n.button === 2) break a;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							l = Hn;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = Un;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = tr;
							break;
						case ei:
						case ti:
						case ni:
							l = Gn;
							break;
						case oi:
							l = nr;
							break;
						case "scroll":
						case "scrollend":
							l = Ln;
							break;
						case "wheel":
							l = rr;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = Kn;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = er;
							break;
						case "toggle":
						case "beforetoggle": l = ir;
					}
					var d = (t & 4) != 0, f = !d && (e === "scroll" || e === "scrollend"), p = d ? c === null ? null : c + "Capture" : c;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, g = g.tag, g !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = Sn(m, p), g != null && d.push(Hd(m, g, h))), f) break;
						m = m.return;
					}
					0 < d.length && (c = new l(c, u, null, n, i), s.push({
						event: c,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				a: {
					if (c = e === "mouseover" || e === "pointerover", l = e === "mouseout" || e === "pointerout", c && n !== hn && (u = n.relatedTarget || n.fromElement) && (kt(u) || u[St])) break a;
					if ((l || c) && (c = i.window === i ? i : (c = i.ownerDocument) ? c.defaultView || c.parentWindow : window, l ? (u = n.relatedTarget || n.toElement, l = r, u = u ? kt(u) : null, u !== null && (f = o(u), d = u.tag, u !== f || d !== 5 && d !== 27 && d !== 6) && (u = null)) : (l = null, u = r), l !== u)) {
						if (d = Hn, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = er, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = l == null ? c : jt(l), h = u == null ? c : jt(u), c = new d(g, m + "leave", l, n, i), c.target = f, c.relatedTarget = h, g = null, kt(i) === r && (d = new d(p, m + "enter", u, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, l && u) b: {
							for (d = Wd, p = l, m = u, h = 0, g = p; g; g = d(g)) h++;
							g = 0;
							for (var _ = m; _; _ = d(_)) g++;
							for (; 0 < h - g;) p = d(p), h--;
							for (; 0 < g - h;) m = d(m), g--;
							for (; h--;) {
								if (p === m || m !== null && p === m.alternate) {
									d = p;
									break b;
								}
								p = d(p), m = d(m);
							}
							d = null;
						}
						else d = null;
						l !== null && Gd(s, c, l, d, !1), u !== null && f !== null && Gd(s, f, u, d, !0);
					}
				}
				a: {
					if (c = r ? jt(r) : window, l = c.nodeName && c.nodeName.toLowerCase(), l === "select" || l === "input" && c.type === "file") var v = wr;
					else if (vr(c)) if (Tr) v = Pr;
					else {
						v = Mr;
						var y = jr;
					}
					else l = c.nodeName, !l || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && un(r.elementType) && (v = wr) : v = Nr;
					if (v &&= v(e, r)) {
						yr(s, v, n, i);
						break a;
					}
					y && y(e, c, r), e === "focusout" && r && c.type === "number" && r.memoizedProps.value != null && tn(c, "number", c.value);
				}
				switch (y = r ? jt(r) : window, e) {
					case "focusin":
						(vr(y) || y.contentEditable === "true") && (Wr = y, Gr = r, Kr = null);
						break;
					case "focusout":
						Kr = Gr = Wr = null;
						break;
					case "mousedown":
						qr = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						qr = !1, Jr(s, n, i);
						break;
					case "selectionchange": if (Ur) break;
					case "keydown":
					case "keyup": Jr(s, n, i);
				}
				var b;
				if (or) b: {
					switch (e) {
						case "compositionstart":
							var ee = "onCompositionStart";
							break b;
						case "compositionend":
							ee = "onCompositionEnd";
							break b;
						case "compositionupdate":
							ee = "onCompositionUpdate";
							break b;
					}
					ee = void 0;
				}
				else mr ? fr(e, n) && (ee = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (ee = "onCompositionStart");
				ee && (lr && n.locale !== "ko" && (mr || ee !== "onCompositionStart" ? ee === "onCompositionEnd" && mr && (b = kn()) : (En = i, Dn = "value" in En ? En.value : En.textContent, mr = !0)), y = Ud(r, ee), 0 < y.length && (ee = new qn(ee, e, null, n, i), s.push({
					event: ee,
					listeners: y
				}), b ? ee.data = b : (b = pr(n), b !== null && (ee.data = b)))), (b = cr ? hr(e, n) : gr(e, n)) && (ee = Ud(r, "onBeforeInput"), 0 < ee.length && (y = new qn("onBeforeInput", "beforeinput", null, n, i), s.push({
					event: y,
					listeners: ee
				}), y.data = b)), jd(s, e, r, n, i);
			}
			Id(s, t);
		});
	}
	function Hd(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function Ud(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = Sn(e, n), i != null && r.unshift(Hd(e, i, a)), i = Sn(e, t), i != null && r.push(Hd(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function Wd(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function Gd(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = Sn(n, a), l != null && o.unshift(Hd(n, l, c))) : i || (l = Sn(n, a), l != null && o.push(Hd(n, l, c)))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var Kd = /\r\n?/g, qd = /\u0000|\uFFFD/g;
	function Jd(e) {
		return (typeof e == "string" ? e : "" + e).replace(Kd, "\n").replace(qd, "");
	}
	function Yd(e, t) {
		return t = Jd(t), Jd(e) === t;
	}
	function Xd(e, t, n, r, a, o) {
		switch (n) {
			case "children":
				typeof r == "string" ? t === "body" || t === "textarea" && r === "" || on(e, r) : (typeof r == "number" || typeof r == "bigint") && t !== "body" && on(e, "" + r);
				break;
			case "className":
				Ut(e, "class", r);
				break;
			case "tabIndex":
				Ut(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				Ut(e, n, r);
				break;
			case "style":
				ln(e, r, o);
				break;
			case "data": if (t !== "object") {
				Ut(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href")) {
					e.removeAttribute(n);
					break;
				}
				if (r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = pn("" + r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				} else typeof o == "function" && (n === "formAction" ? (t !== "input" && Xd(e, t, "name", a.name, a, null), Xd(e, t, "formEncType", a.formEncType, a, null), Xd(e, t, "formMethod", a.formMethod, a, null), Xd(e, t, "formTarget", a.formTarget, a, null)) : (Xd(e, t, "encType", a.encType, a, null), Xd(e, t, "method", a.method, a, null), Xd(e, t, "target", a.target, a, null)));
				if (r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = pn("" + r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = mn);
				break;
			case "onScroll":
				r != null && L("scroll", e);
				break;
			case "onScrollEnd":
				r != null && L("scrollend", e);
				break;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						e.innerHTML = n;
					}
				}
				break;
			case "multiple":
				e.multiple = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "muted":
				e.muted = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "ref": break;
			case "autoFocus": break;
			case "xlinkHref":
				if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
					e.removeAttribute("xlink:href");
					break;
				}
				n = pn("" + r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "" + r) : e.removeAttribute(n);
				break;
			case "inert":
			case "allowFullScreen":
			case "async":
			case "autoPlay":
			case "controls":
			case "default":
			case "defer":
			case "disabled":
			case "disablePictureInPicture":
			case "disableRemotePlayback":
			case "formNoValidate":
			case "hidden":
			case "loop":
			case "noModule":
			case "noValidate":
			case "open":
			case "playsInline":
			case "readOnly":
			case "required":
			case "reversed":
			case "scoped":
			case "seamless":
			case "itemScope":
				r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
				break;
			case "capture":
			case "download":
				!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "rowSpan":
			case "start":
				r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
				break;
			case "popover":
				L("beforetoggle", e), L("toggle", e), Ht(e, "popover", r);
				break;
			case "xlinkActuate":
				Wt(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				Wt(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				Wt(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				Wt(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				Wt(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				Wt(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				Wt(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				Wt(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				Wt(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				Ht(e, "is", r);
				break;
			case "innerText":
			case "textContent": break;
			default: (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") && (n = dn.get(n) || n, Ht(e, n, r));
		}
	}
	function Zd(e, t, n, r, a, o) {
		switch (n) {
			case "style":
				ln(e, r, o);
				break;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						e.innerHTML = n;
					}
				}
				break;
			case "children":
				typeof r == "string" ? on(e, r) : (typeof r == "number" || typeof r == "bigint") && on(e, "" + r);
				break;
			case "onScroll":
				r != null && L("scroll", e);
				break;
			case "onScrollEnd":
				r != null && L("scrollend", e);
				break;
			case "onClick":
				r != null && (e.onclick = mn);
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref": break;
			case "innerText":
			case "textContent": break;
			default: if (!Ft.hasOwnProperty(n)) a: {
				if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), t = n.slice(2, a ? n.length - 7 : void 0), o = e[xt] || null, o = o == null ? null : o[n], typeof o == "function" && e.removeEventListener(t, o, a), typeof r == "function")) {
					typeof o != "function" && o !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(t, r, a);
					break a;
				}
				n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : Ht(e, n, r);
			}
		}
	}
	function Qd(e, t, n) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "img":
				L("error", e), L("load", e);
				var r = !1, a = !1, o;
				for (o in n) if (n.hasOwnProperty(o)) {
					var s = n[o];
					if (s != null) switch (o) {
						case "src":
							r = !0;
							break;
						case "srcSet":
							a = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(i(137, t));
						default: Xd(e, t, o, s, n, null);
					}
				}
				a && Xd(e, t, "srcSet", n.srcSet, n, null), r && Xd(e, t, "src", n.src, n, null);
				return;
			case "input":
				L("invalid", e);
				var c = o = s = a = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case "name":
							a = d;
							break;
						case "type":
							s = d;
							break;
						case "checked":
							l = d;
							break;
						case "defaultChecked":
							u = d;
							break;
						case "value":
							o = d;
							break;
						case "defaultValue":
							c = d;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (d != null) throw Error(i(137, t));
							break;
						default: Xd(e, t, r, d, n, null);
					}
				}
				en(e, o, c, l, u, s, a, !1);
				return;
			case "select":
				for (a in L("invalid", e), r = s = o = null, n) if (n.hasOwnProperty(a) && (c = n[a], c != null)) switch (a) {
					case "value":
						o = c;
						break;
					case "defaultValue":
						s = c;
						break;
					case "multiple": r = c;
					default: Xd(e, t, a, c, n, null);
				}
				t = o, n = s, e.multiple = !!r, t == null ? n != null && nn(e, !!r, n, !0) : nn(e, !!r, t, !1);
				return;
			case "textarea":
				for (s in L("invalid", e), o = a = r = null, n) if (n.hasOwnProperty(s) && (c = n[s], c != null)) switch (s) {
					case "value":
						r = c;
						break;
					case "defaultValue":
						a = c;
						break;
					case "children":
						o = c;
						break;
					case "dangerouslySetInnerHTML":
						if (c != null) throw Error(i(91));
						break;
					default: Xd(e, t, s, c, n, null);
				}
				an(e, r, a, o);
				return;
			case "option":
				for (l in n) if (n.hasOwnProperty(l) && (r = n[l], r != null)) switch (l) {
					case "selected":
						e.selected = r && typeof r != "function" && typeof r != "symbol";
						break;
					default: Xd(e, t, l, r, n, null);
				}
				return;
			case "dialog":
				L("beforetoggle", e), L("toggle", e), L("cancel", e), L("close", e);
				break;
			case "iframe":
			case "object":
				L("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < Pd.length; r++) L(Pd[r], e);
				break;
			case "image":
				L("error", e), L("load", e);
				break;
			case "details":
				L("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": L("error", e), L("load", e);
			case "area":
			case "base":
			case "br":
			case "col":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "track":
			case "wbr":
			case "menuitem":
				for (u in n) if (n.hasOwnProperty(u) && (r = n[u], r != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML": throw Error(i(137, t));
					default: Xd(e, t, u, r, n, null);
				}
				return;
			default: if (un(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d], r !== void 0 && Zd(e, t, d, r, n, void 0));
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c], r != null && Xd(e, t, c, r, n, null));
	}
	function $d(e, t, n, r) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "input":
				var a = null, o = null, s = null, c = null, l = null, u = null, d = null;
				for (m in n) {
					var f = n[m];
					if (n.hasOwnProperty(m) && f != null) switch (m) {
						case "checked": break;
						case "value": break;
						case "defaultValue": l = f;
						default: r.hasOwnProperty(m) || Xd(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case "type":
							o = m;
							break;
						case "name":
							a = m;
							break;
						case "checked":
							u = m;
							break;
						case "defaultChecked":
							d = m;
							break;
						case "value":
							s = m;
							break;
						case "defaultValue":
							c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(i(137, t));
							break;
						default: m !== f && Xd(e, t, p, m, r, f);
					}
				}
				$t(e, s, c, l, u, d, o, a);
				return;
			case "select":
				for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(o) || Xd(e, t, o, null, r, l);
				}
				for (a in r) if (o = r[a], l = n[a], r.hasOwnProperty(a) && (o != null || l != null)) switch (a) {
					case "value":
						p = o;
						break;
					case "defaultValue":
						c = o;
						break;
					case "multiple": s = o;
					default: o !== l && Xd(e, t, a, o, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? nn(e, !!n, n ? [] : "", !1) : nn(e, !!n, t, !0)) : nn(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (a = n[c], n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c)) switch (c) {
					case "value": break;
					case "children": break;
					default: Xd(e, t, c, null, r, a);
				}
				for (s in r) if (a = r[s], o = n[s], r.hasOwnProperty(s) && (a != null || o != null)) switch (s) {
					case "value":
						p = a;
						break;
					case "defaultValue":
						m = a;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (a != null) throw Error(i(91));
						break;
					default: a !== o && Xd(e, t, s, a, r, o);
				}
				rn(e, p, m);
				return;
			case "option":
				for (var h in n) if (p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h)) switch (h) {
					case "selected":
						e.selected = !1;
						break;
					default: Xd(e, t, h, null, r, p);
				}
				for (l in r) if (p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null)) switch (l) {
					case "selected":
						e.selected = p && typeof p != "function" && typeof p != "symbol";
						break;
					default: Xd(e, t, l, p, r, m);
				}
				return;
			case "img":
			case "link":
			case "area":
			case "base":
			case "br":
			case "col":
			case "embed":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "source":
			case "track":
			case "wbr":
			case "menuitem":
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && Xd(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(i(137, t));
						break;
					default: Xd(e, t, u, p, r, m);
				}
				return;
			default: if (un(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && Zd(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || Zd(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && Xd(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || Xd(e, t, f, p, r, m);
	}
	function ef(e) {
		switch (e) {
			case "css":
			case "script":
			case "font":
			case "img":
			case "image":
			case "input":
			case "link": return !0;
			default: return !1;
		}
	}
	function tf() {
		if (typeof performance.getEntriesByType == "function") {
			for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
				var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
				if (a && s && ef(o)) {
					for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
						var c = n[r], l = c.startTime;
						if (l > s) break;
						var u = c.transferSize, d = c.initiatorType;
						u && ef(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
					}
					if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
				}
			}
			if (0 < e) return t / e / 1e6;
		}
		return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
	}
	var nf = null, rf = null;
	function af(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function of(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function sf(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function cf(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var lf = null;
	function uf() {
		var e = window.event;
		return e && e.type === "popstate" ? e === lf ? !1 : (lf = e, !0) : (lf = null, !1);
	}
	var df = typeof setTimeout == "function" ? setTimeout : void 0, ff = typeof clearTimeout == "function" ? clearTimeout : void 0, pf = typeof Promise == "function" ? Promise : void 0, mf = typeof queueMicrotask == "function" ? queueMicrotask : pf === void 0 ? df : function(e) {
		return pf.resolve(null).then(e).catch(hf);
	};
	function hf(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function gf(e) {
		return e === "head";
	}
	function _f(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) if (n = i.data, n === "/$" || n === "/&") {
				if (r === 0) {
					e.removeChild(i), Jp(t);
					return;
				}
				r--;
			} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
			else if (n === "html") jf(e.ownerDocument.documentElement);
			else if (n === "head") {
				n = e.ownerDocument.head, jf(n);
				for (var a = n.firstChild; a;) {
					var o = a.nextSibling, s = a.nodeName;
					a[Dt] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
				}
			} else n === "body" && jf(e.ownerDocument.body);
			n = i;
		} while (n);
		Jp(t);
	}
	function vf(e, t) {
		var n = e;
		e = 0;
		do {
			var r = n.nextSibling;
			if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) if (n = r.data, n === "/$") {
				if (e === 0) break;
				e--;
			} else n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
			n = r;
		} while (n);
	}
	function yf(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					yf(n), Ot(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function bf(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) if (t === "input" && e.type === "hidden") {
				var a = i.name == null ? null : "" + i.name;
				if (i.type === "hidden" && e.getAttribute("name") === a) return e;
			} else return e;
			else if (!e[Dt]) switch (t) {
				case "meta":
					if (!e.hasAttribute("itemprop")) break;
					return e;
				case "link":
					if (a = e.getAttribute("rel"), a === "stylesheet" && e.hasAttribute("data-precedence") || a !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
					return e;
				case "style":
					if (e.hasAttribute("data-precedence")) break;
					return e;
				case "script":
					if (a = e.getAttribute("src"), (a !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
					return e;
				default: return e;
			}
			if (e = Ef(e.nextSibling), e === null) break;
		}
		return null;
	}
	function xf(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = Ef(e.nextSibling), e === null)) return null;
		return e;
	}
	function Sf(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = Ef(e.nextSibling), e === null)) return null;
		return e;
	}
	function Cf(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function wf(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function Tf(e, t) {
		var n = e.ownerDocument;
		if (e.data === "$~") e._reactRetry = t;
		else if (e.data !== "$?" || n.readyState !== "loading") t();
		else {
			var r = function() {
				t(), n.removeEventListener("DOMContentLoaded", r);
			};
			n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
		}
	}
	function Ef(e) {
		for (; e != null; e = e.nextSibling) {
			var t = e.nodeType;
			if (t === 1 || t === 3) break;
			if (t === 8) {
				if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
				if (t === "/$" || t === "/&") return null;
			}
		}
		return e;
	}
	var Df = null;
	function Of(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return Ef(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function kf(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
					if (t === 0) return e;
					t--;
				} else n !== "/$" && n !== "/&" || t++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	function Af(e, t, n) {
		switch (t = af(n), e) {
			case "html":
				if (e = t.documentElement, !e) throw Error(i(452));
				return e;
			case "head":
				if (e = t.head, !e) throw Error(i(453));
				return e;
			case "body":
				if (e = t.body, !e) throw Error(i(454));
				return e;
			default: throw Error(i(451));
		}
	}
	function jf(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		Ot(e);
	}
	var Mf = /* @__PURE__ */ new Map(), R = /* @__PURE__ */ new Set();
	function Nf(e) {
		return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
	}
	var Pf = w.d;
	w.d = {
		f: Ff,
		r: If,
		D: zf,
		C: Bf,
		L: Vf,
		m: Hf,
		X: Wf,
		S: Uf,
		M: Gf
	};
	function Ff() {
		var e = Pf.f(), t = Iu();
		return e || t;
	}
	function If(e) {
		var t = At(e);
		t !== null && t.tag === 5 && t.type === "form" ? zs(t) : Pf.r(e);
	}
	var Lf = typeof document > "u" ? null : document;
	function Rf(e, t, n) {
		var r = Lf;
		if (r && typeof t == "string" && t) {
			var i = Qt(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), R.has(i) || (R.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), Qd(t, "link", e), Nt(t), r.head.appendChild(t)));
		}
	}
	function zf(e) {
		Pf.D(e), Rf("dns-prefetch", e, null);
	}
	function Bf(e, t) {
		Pf.C(e, t), Rf("preconnect", e, t);
	}
	function Vf(e, t, n) {
		Pf.L(e, t, n);
		var r = Lf;
		if (r && e && t) {
			var i = "link[rel=\"preload\"][as=\"" + Qt(t) + "\"]";
			t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + Qt(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + Qt(n.imageSizes) + "\"]")) : i += "[href=\"" + Qt(e) + "\"]";
			var a = i;
			switch (t) {
				case "style":
					a = qf(e);
					break;
				case "script": a = z(e);
			}
			Mf.has(a) || (e = h({
				rel: "preload",
				href: t === "image" && n && n.imageSrcSet ? void 0 : e,
				as: t
			}, n), Mf.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(Jf(a)) || t === "script" && r.querySelector(B(a)) || (t = r.createElement("link"), Qd(t, "link", e), Nt(t), r.head.appendChild(t)));
		}
	}
	function Hf(e, t) {
		Pf.m(e, t);
		var n = Lf;
		if (n && e) {
			var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + Qt(r) + "\"][href=\"" + Qt(e) + "\"]", a = i;
			switch (r) {
				case "audioworklet":
				case "paintworklet":
				case "serviceworker":
				case "sharedworker":
				case "worker":
				case "script": a = z(e);
			}
			if (!Mf.has(a) && (e = h({
				rel: "modulepreload",
				href: e
			}, t), Mf.set(a, e), n.querySelector(i) === null)) {
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": if (n.querySelector(B(a))) return;
				}
				r = n.createElement("link"), Qd(r, "link", e), Nt(r), n.head.appendChild(r);
			}
		}
	}
	function Uf(e, t, n) {
		Pf.S(e, t, n);
		var r = Lf;
		if (r && e) {
			var i = Mt(r).hoistableStyles, a = qf(e);
			t ||= "default";
			var o = i.get(a);
			if (!o) {
				var s = {
					loading: 0,
					preload: null
				};
				if (o = r.querySelector(Jf(a))) s.loading = 5;
				else {
					e = h({
						rel: "stylesheet",
						href: e,
						"data-precedence": t
					}, n), (n = Mf.get(a)) && $f(e, n);
					var c = o = r.createElement("link");
					Nt(c), Qd(c, "link", e), c._p = new Promise(function(e, t) {
						c.onload = e, c.onerror = t;
					}), c.addEventListener("load", function() {
						s.loading |= 1;
					}), c.addEventListener("error", function() {
						s.loading |= 2;
					}), s.loading |= 4, Qf(o, t, r);
				}
				o = {
					type: "stylesheet",
					instance: o,
					count: 1,
					state: s
				}, i.set(a, o);
			}
		}
	}
	function Wf(e, t) {
		Pf.X(e, t);
		var n = Lf;
		if (n && e) {
			var r = Mt(n).hoistableScripts, i = z(e), a = r.get(i);
			a || (a = n.querySelector(B(i)), a || (e = h({
				src: e,
				async: !0
			}, t), (t = Mf.get(i)) && ep(e, t), a = n.createElement("script"), Nt(a), Qd(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Gf(e, t) {
		Pf.M(e, t);
		var n = Lf;
		if (n && e) {
			var r = Mt(n).hoistableScripts, i = z(e), a = r.get(i);
			a || (a = n.querySelector(B(i)), a || (e = h({
				src: e,
				async: !0,
				type: "module"
			}, t), (t = Mf.get(i)) && ep(e, t), a = n.createElement("script"), Nt(a), Qd(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Kf(e, t, n, r) {
		var a = (a = Se.current) ? Nf(a) : null;
		if (!a) throw Error(i(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (t = qf(n.href), n = Mt(a).hoistableStyles, r = n.get(t), r || (r = {
				type: "style",
				instance: null,
				count: 0,
				state: null
			}, n.set(t, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			case "link":
				if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
					e = qf(n.href);
					var o = Mt(a).hoistableStyles, s = o.get(e);
					if (s || (a = a.ownerDocument || a, s = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, o.set(e, s), (o = a.querySelector(Jf(e))) && !o._p && (s.instance = o, s.state.loading = 5), Mf.has(e) || (n = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, Mf.set(e, n), o || Xf(a, e, n, s.state))), t && r === null) throw Error(i(528, ""));
					return s;
				}
				if (t && r !== null) throw Error(i(529, ""));
				return null;
			case "script": return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = z(n), n = Mt(a).hoistableScripts, r = n.get(t), r || (r = {
				type: "script",
				instance: null,
				count: 0,
				state: null
			}, n.set(t, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(i(444, e));
		}
	}
	function qf(e) {
		return "href=\"" + Qt(e) + "\"";
	}
	function Jf(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function Yf(e) {
		return h({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function Xf(e, t, n, r) {
		e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]") ? r.loading = 1 : (t = e.createElement("link"), r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		}), Qd(t, "link", n), Nt(t), e.head.appendChild(t));
	}
	function z(e) {
		return "[src=\"" + Qt(e) + "\"]";
	}
	function B(e) {
		return "script[async]" + e;
	}
	function Zf(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + Qt(n.href) + "\"]");
				if (r) return t.instance = r, Nt(r), r;
				var a = h({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), Nt(r), Qd(r, "style", a), Qf(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				a = qf(n.href);
				var o = e.querySelector(Jf(a));
				if (o) return t.state.loading |= 4, t.instance = o, Nt(o), o;
				r = Yf(n), (a = Mf.get(a)) && $f(r, a), o = (e.ownerDocument || e).createElement("link"), Nt(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), Qd(o, "link", r), t.state.loading |= 4, Qf(o, n.precedence, e), t.instance = o;
			case "script": return o = z(n.src), (a = e.querySelector(B(o))) ? (t.instance = a, Nt(a), a) : (r = n, (a = Mf.get(o)) && (r = h({}, n), ep(r, a)), e = e.ownerDocument || e, a = e.createElement("script"), Nt(a), Qd(a, "link", r), e.head.appendChild(a), t.instance = a);
			case "void": return null;
			default: throw Error(i(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, Qf(r, n.precedence, e));
		return t.instance;
	}
	function Qf(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
	}
	function $f(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function ep(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var tp = null;
	function np(e, t, n) {
		if (tp === null) {
			var r = /* @__PURE__ */ new Map(), i = tp = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = tp, r = i.get(n), r || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[Dt] || a[bt] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function rp(e, t, n) {
		e = e.ownerDocument || e, e.head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function ip(e, t, n) {
		if (n === 1 || t.itemProp != null) return !1;
		switch (e) {
			case "meta":
			case "title": return !0;
			case "style":
				if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
				return !0;
			case "link":
				if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
				switch (t.rel) {
					case "stylesheet": return e = t.disabled, typeof t.precedence == "string" && e == null;
					default: return !0;
				}
			case "script": if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return !0;
		}
		return !1;
	}
	function ap(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function op(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = qf(r.href), a = t.querySelector(Jf(i));
				if (a) {
					t = a._p, typeof t == "object" && t && typeof t.then == "function" && (e.count++, e = lp.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, Nt(a);
					return;
				}
				a = t.ownerDocument || t, r = Yf(r), (i = Mf.get(i)) && $f(r, i), a = a.createElement("link"), Nt(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), Qd(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = lp.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
		}
	}
	var sp = 0;
	function cp(e, t) {
		return e.stylesheets && e.count === 0 && dp(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
			var r = setTimeout(function() {
				if (e.stylesheets && dp(e, e.stylesheets), e.unsuspend) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, 6e4 + t);
			0 < e.imgBytes && sp === 0 && (sp = 62500 * tf());
			var i = setTimeout(function() {
				if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && dp(e, e.stylesheets), e.unsuspend)) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, (e.imgBytes > sp ? 50 : 800) + t);
			return e.unsuspend = n, function() {
				e.unsuspend = null, clearTimeout(r), clearTimeout(i);
			};
		} : null;
	}
	function lp() {
		if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
			if (this.stylesheets) dp(this, this.stylesheets);
			else if (this.unsuspend) {
				var e = this.unsuspend;
				this.unsuspend = null, e();
			}
		}
	}
	var up = null;
	function dp(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, up = /* @__PURE__ */ new Map(), t.forEach(fp, e), up = null, lp.call(e));
	}
	function fp(e, t) {
		if (!(t.state.loading & 4)) {
			var n = up.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), up.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), a = n.get(o) || r, a === r && n.set(null, i), n.set(o, i), this.count++, r = lp.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
		}
	}
	var pp = {
		$$typeof: ie,
		Provider: null,
		Consumer: null,
		_currentValue: he,
		_currentValue2: he,
		_threadCount: 0
	};
	function mp(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = lt(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = lt(0), this.hiddenUpdates = lt(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function hp(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new mp(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = xi(3, null, null, t), e.current = a, a.stateNode = e, t = xa(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, Za(a), e;
	}
	function gp(e) {
		return e ? (e = yi, e) : yi;
	}
	function _p(e, t, n, r, i, a) {
		i = gp(i), r.context === null ? r.context = i : r.pendingContext = i, r = $a(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = eo(e, r, t), n !== null && (ju(n, e, t), to(n, e, t));
	}
	function vp(e, t) {
		if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function yp(e, t) {
		vp(e, t), (e = e.alternate) && vp(e, t);
	}
	function bp(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = gi(e, 67108864);
			t !== null && ju(t, e, 67108864), yp(e, 67108864);
		}
	}
	function xp(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = ku();
			t = ht(t);
			var n = gi(e, t);
			n !== null && ju(n, e, t), yp(e, t);
		}
	}
	var Sp = !0;
	function Cp(e, t, n, r) {
		var i = C.T;
		C.T = null;
		var a = w.p;
		try {
			w.p = 2, Tp(e, t, n, r);
		} finally {
			w.p = a, C.T = i;
		}
	}
	function wp(e, t, n, r) {
		var i = C.T;
		C.T = null;
		var a = w.p;
		try {
			w.p = 8, Tp(e, t, n, r);
		} finally {
			w.p = a, C.T = i;
		}
	}
	function Tp(e, t, n, r) {
		if (Sp) {
			var i = Ep(r);
			if (i === null) Vd(e, t, r, Dp, n), Rp(e, r);
			else if (Bp(i, e, t, n, r)) r.stopPropagation();
			else if (Rp(e, r), t & 4 && -1 < Lp.indexOf(e)) {
				for (; i !== null;) {
					var a = At(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
								var o = it(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - Ze(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									bd(a), !(N & 6) && (_u = ze() + 500, xd(0, !1));
								}
							}
							break;
						case 31:
						case 13: s = gi(a, 2), s !== null && ju(s, a, 2), Iu(), yp(a, 2);
					}
					if (a = Ep(r), a === null && Vd(e, t, r, Dp, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else Vd(e, t, r, null, n);
		}
	}
	function Ep(e) {
		return e = gn(e), Op(e);
	}
	var Dp = null;
	function Op(e) {
		if (Dp = null, e = kt(e), e !== null) {
			var t = o(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if (e = s(t), e !== null) return e;
					e = null;
				} else if (n === 31) {
					if (e = c(t), e !== null) return e;
					e = null;
				} else if (n === 3) {
					if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
					e = null;
				} else t !== e && (e = null);
			}
		}
		return Dp = e, null;
	}
	function kp(e) {
		switch (e) {
			case "beforetoggle":
			case "cancel":
			case "click":
			case "close":
			case "contextmenu":
			case "copy":
			case "cut":
			case "auxclick":
			case "dblclick":
			case "dragend":
			case "dragstart":
			case "drop":
			case "focusin":
			case "focusout":
			case "input":
			case "invalid":
			case "keydown":
			case "keypress":
			case "keyup":
			case "mousedown":
			case "mouseup":
			case "paste":
			case "pause":
			case "play":
			case "pointercancel":
			case "pointerdown":
			case "pointerup":
			case "ratechange":
			case "reset":
			case "resize":
			case "seeked":
			case "submit":
			case "toggle":
			case "touchcancel":
			case "touchend":
			case "touchstart":
			case "volumechange":
			case "change":
			case "selectionchange":
			case "textInput":
			case "compositionstart":
			case "compositionend":
			case "compositionupdate":
			case "beforeblur":
			case "afterblur":
			case "beforeinput":
			case "blur":
			case "fullscreenchange":
			case "focus":
			case "hashchange":
			case "popstate":
			case "select":
			case "selectstart": return 2;
			case "drag":
			case "dragenter":
			case "dragexit":
			case "dragleave":
			case "dragover":
			case "mousemove":
			case "mouseout":
			case "mouseover":
			case "pointermove":
			case "pointerout":
			case "pointerover":
			case "scroll":
			case "touchmove":
			case "wheel":
			case "mouseenter":
			case "mouseleave":
			case "pointerenter":
			case "pointerleave": return 8;
			case "message": switch (Be()) {
				case Ve: return 2;
				case He: return 8;
				case Ue:
				case We: return 32;
				case Ge: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var Ap = !1, jp = null, Mp = null, Np = null, Pp = /* @__PURE__ */ new Map(), Fp = /* @__PURE__ */ new Map(), Ip = [], Lp = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function Rp(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				jp = null;
				break;
			case "dragenter":
			case "dragleave":
				Mp = null;
				break;
			case "mouseover":
			case "mouseout":
				Np = null;
				break;
			case "pointerover":
			case "pointerout":
				Pp.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": Fp.delete(t.pointerId);
		}
	}
	function zp(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = At(t), t !== null && bp(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
	}
	function Bp(e, t, n, r, i) {
		switch (t) {
			case "focusin": return jp = zp(jp, e, t, n, r, i), !0;
			case "dragenter": return Mp = zp(Mp, e, t, n, r, i), !0;
			case "mouseover": return Np = zp(Np, e, t, n, r, i), !0;
			case "pointerover":
				var a = i.pointerId;
				return Pp.set(a, zp(Pp.get(a) || null, e, t, n, r, i)), !0;
			case "gotpointercapture": return a = i.pointerId, Fp.set(a, zp(Fp.get(a) || null, e, t, n, r, i)), !0;
		}
		return !1;
	}
	function Vp(e) {
		var t = kt(e.target);
		if (t !== null) {
			var n = o(t);
			if (n !== null) {
				if (t = n.tag, t === 13) {
					if (t = s(n), t !== null) {
						e.blockedOn = t, vt(e.priority, function() {
							xp(n);
						});
						return;
					}
				} else if (t === 31) {
					if (t = c(n), t !== null) {
						e.blockedOn = t, vt(e.priority, function() {
							xp(n);
						});
						return;
					}
				} else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
					e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
					return;
				}
			}
		}
		e.blockedOn = null;
	}
	function Hp(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = Ep(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				hn = r, n.target.dispatchEvent(r), hn = null;
			} else return t = At(n), t !== null && bp(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function Up(e, t, n) {
		Hp(e) && n.delete(t);
	}
	function Wp() {
		Ap = !1, jp !== null && Hp(jp) && (jp = null), Mp !== null && Hp(Mp) && (Mp = null), Np !== null && Hp(Np) && (Np = null), Pp.forEach(Up), Fp.forEach(Up);
	}
	function Gp(e, n) {
		e.blockedOn === n && (e.blockedOn = null, Ap || (Ap = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, Wp)));
	}
	var Kp = null;
	function qp(e) {
		Kp !== e && (Kp = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
			Kp === e && (Kp = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (Op(r || n) === null) continue;
					break;
				}
				var a = At(n);
				a !== null && (e.splice(t, 3), t -= 3, Ls(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function Jp(e) {
		function t(t) {
			return Gp(t, e);
		}
		jp !== null && Gp(jp, e), Mp !== null && Gp(Mp, e), Np !== null && Gp(Np, e), Pp.forEach(t), Fp.forEach(t);
		for (var n = 0; n < Ip.length; n++) {
			var r = Ip[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < Ip.length && (n = Ip[0], n.blockedOn === null);) Vp(n), n.blockedOn === null && Ip.shift();
		if (n = (e.ownerDocument || e).$$reactFormReplay, n != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[xt] || null;
			if (typeof a == "function") o || qp(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[xt] || null) s = o.formAction;
					else if (Op(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), qp(n);
			}
		}
	}
	function Yp() {
		function e(e) {
			e.canIntercept && e.info === "react-transition" && e.intercept({
				handler: function() {
					return new Promise(function(e) {
						return i = e;
					});
				},
				focusReset: "manual",
				scroll: "manual"
			});
		}
		function t() {
			i !== null && (i(), i = null), r || setTimeout(n, 20);
		}
		function n() {
			if (!r && !navigation.transition) {
				var e = navigation.currentEntry;
				e && e.url != null && navigation.navigate(e.url, {
					state: e.getState(),
					info: "react-transition",
					history: "replace"
				});
			}
		}
		if (typeof navigation == "object") {
			var r = !1, i = null;
			return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
				r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
			};
		}
	}
	function Xp(e) {
		this._internalRoot = e;
	}
	Zp.prototype.render = Xp.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(i(409));
		var n = t.current;
		_p(n, ku(), e, t, null, null);
	}, Zp.prototype.unmount = Xp.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			_p(e.current, 2, null, e, null, null), Iu(), t[St] = null;
		}
	};
	function Zp(e) {
		this._internalRoot = e;
	}
	Zp.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = _t();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < Ip.length && t !== 0 && t < Ip[n].priority; n++);
			Ip.splice(n, 0, e), n === 0 && Vp(e);
		}
	};
	var Qp = n.version;
	if (Qp !== "19.2.8") throw Error(i(527, Qp, "19.2.8"));
	w.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
		return e = f(t), e = e === null ? null : p(e), e = e === null ? null : e.stateNode, e;
	};
	var $p = {
		bundleType: 0,
		version: "19.2.8",
		rendererPackageName: "react-dom",
		currentDispatcherRef: C,
		reconcilerVersion: "19.2.8"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var em = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!em.isDisabled && em.supportsFiber) try {
			Je = em.inject($p), Ye = em;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!a(e)) throw Error(i(299));
		var n = !1, r = "", o = oc, s = sc, c = cc;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (o = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = hp(e, 1, !1, null, null, n, r, null, o, s, c, Yp), e[St] = t.current, zd(e), new Xp(t);
	}, e.hydrateRoot = function(e, t, n) {
		if (!a(e)) throw Error(i(299));
		var r = !1, o = "", s = oc, c = sc, l = cc, u = null;
		return n != null && (!0 === n.unstable_strictMode && (r = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onUncaughtError !== void 0 && (s = n.onUncaughtError), n.onCaughtError !== void 0 && (c = n.onCaughtError), n.onRecoverableError !== void 0 && (l = n.onRecoverableError), n.formState !== void 0 && (u = n.formState)), t = hp(e, 1, !0, t, n ?? null, r, o, u, s, c, l, Yp), t.context = gp(null), n = t.current, r = ku(), r = ht(r), o = $a(r), o.callback = null, eo(n, o, r), n = r, t.current.lanes = n, ut(t, n), bd(t), e[St] = t.current, zd(e), new Zp(t);
	}, e.version = "19.2.8";
})), re = /* @__PURE__ */ o(((e) => {
	m(), l.env.NODE_ENV !== "production" && (function() {
		function t(e, t) {
			for (e = e.memoizedState; e !== null && 0 < t;) e = e.next, t--;
			return e;
		}
		function n(e, t, r, i) {
			if (r >= t.length) return i;
			var a = t[r], o = Xf(e) ? e.slice() : R({}, e);
			return o[a] = n(e[a], t, r + 1, i), o;
		}
		function r(e, t, n) {
			if (t.length !== n.length) console.warn("copyWithRename() expects paths of the same length");
			else {
				for (var r = 0; r < n.length - 1; r++) if (t[r] !== n[r]) {
					console.warn("copyWithRename() expects paths to be the same except for the deepest key");
					return;
				}
				return i(e, t, n, 0);
			}
		}
		function i(e, t, n, r) {
			var a = t[r], o = Xf(e) ? e.slice() : R({}, e);
			return r + 1 === t.length ? (o[n[r]] = o[a], Xf(o) ? o.splice(a, 1) : delete o[a]) : o[a] = i(e[a], t, n, r + 1), o;
		}
		function a(e, t, n) {
			var r = t[n], i = Xf(e) ? e.slice() : R({}, e);
			return n + 1 === t.length ? (Xf(i) ? i.splice(r, 1) : delete i[r], i) : (i[r] = a(e[r], t, n + 1), i);
		}
		function o() {
			return !1;
		}
		function s() {
			return null;
		}
		function c() {
			console.error("Do not call Hooks inside useEffect(...), useMemo(...), or other built-in Hooks. You can only call Hooks at the top level of your React function. For more information, see https://react.dev/link/rules-of-hooks");
		}
		function u() {
			console.error("Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo().");
		}
		function f() {}
		function p() {}
		function m(e) {
			var t = [];
			return e.forEach(function(e) {
				t.push(e);
			}), t.sort().join(", ");
		}
		function h(e, t, n, r) {
			return new Er(e, t, n, r);
		}
		function g(e, t) {
			e.context === Ig && (rf(e.current, 2, t, e, null, null), fl());
		}
		function _(e, t) {
			if (Lg !== null) {
				var n = t.staleFamilies;
				t = t.updatedFamilies, Rl(), Tr(e.current, t, n), fl();
			}
		}
		function y(e) {
			Lg = e;
		}
		function b(e) {
			return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
		}
		function ee(e) {
			var t = e, n = e;
			if (e.alternate) for (; t.return;) t = t.return;
			else {
				e = t;
				do
					t = e, t.flags & 4098 && (n = t.return), e = t.return;
				while (e);
			}
			return t.tag === 3 ? n : null;
		}
		function ne(e) {
			if (e.tag === 13) {
				var t = e.memoizedState;
				if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
			}
			return null;
		}
		function re(e) {
			if (e.tag === 31) {
				var t = e.memoizedState;
				if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
			}
			return null;
		}
		function ie(e) {
			if (ee(e) !== e) throw Error("Unable to find node on an unmounted component.");
		}
		function ae(e) {
			var t = e.alternate;
			if (!t) {
				if (t = ee(e), t === null) throw Error("Unable to find node on an unmounted component.");
				return t === e ? e : null;
			}
			for (var n = e, r = t;;) {
				var i = n.return;
				if (i === null) break;
				var a = i.alternate;
				if (a === null) {
					if (r = i.return, r !== null) {
						n = r;
						continue;
					}
					break;
				}
				if (i.child === a.child) {
					for (a = i.child; a;) {
						if (a === n) return ie(i), e;
						if (a === r) return ie(i), t;
						a = a.sibling;
					}
					throw Error("Unable to find node on an unmounted component.");
				}
				if (n.return !== r.return) n = i, r = a;
				else {
					for (var o = !1, s = i.child; s;) {
						if (s === n) {
							o = !0, n = i, r = a;
							break;
						}
						if (s === r) {
							o = !0, r = i, n = a;
							break;
						}
						s = s.sibling;
					}
					if (!o) {
						for (s = a.child; s;) {
							if (s === n) {
								o = !0, n = a, r = i;
								break;
							}
							if (s === r) {
								o = !0, r = a, n = i;
								break;
							}
							s = s.sibling;
						}
						if (!o) throw Error("Child was not found in either parent set. This indicates a bug in React related to the return pointer. Please file an issue.");
					}
				}
				if (n.alternate !== r) throw Error("Return fibers should always be each others' alternates. This error is likely caused by a bug in React. Please file an issue.");
			}
			if (n.tag !== 3) throw Error("Unable to find node on an unmounted component.");
			return n.stateNode.current === n ? e : t;
		}
		function oe(e) {
			var t = e.tag;
			if (t === 5 || t === 26 || t === 27 || t === 6) return e;
			for (e = e.child; e !== null;) {
				if (t = oe(e), t !== null) return t;
				e = e.sibling;
			}
			return null;
		}
		function x(e) {
			return typeof e != "object" || !e ? null : (e = Jf && e[Jf] || e["@@iterator"], typeof e == "function" ? e : null);
		}
		function se(e) {
			if (e == null) return null;
			if (typeof e == "function") return e.$$typeof === Yf ? null : e.displayName || e.name || null;
			if (typeof e == "string") return e;
			switch (e) {
				case If: return "Fragment";
				case Rf: return "Profiler";
				case Lf: return "StrictMode";
				case Hf: return "Suspense";
				case Uf: return "SuspenseList";
				case Kf: return "Activity";
			}
			if (typeof e == "object") switch (typeof e.tag == "number" && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), e.$$typeof) {
				case Ff: return "Portal";
				case Bf: return e.displayName || "Context";
				case zf: return (e._context.displayName || "Context") + ".Consumer";
				case Vf:
					var t = e.render;
					return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
				case Wf: return t = e.displayName || null, t === null ? se(e.type) || "Memo" : t;
				case Gf:
					t = e._payload, e = e._init;
					try {
						return se(e(t));
					} catch {}
			}
			return null;
		}
		function ce(e) {
			return typeof e.tag == "number" ? S(e) : typeof e.name == "string" ? e.name : null;
		}
		function S(e) {
			var t = e.type;
			switch (e.tag) {
				case 31: return "Activity";
				case 24: return "Cache";
				case 9: return (t._context.displayName || "Context") + ".Consumer";
				case 10: return t.displayName || "Context";
				case 18: return "DehydratedFragment";
				case 11: return e = t.render, e = e.displayName || e.name || "", t.displayName || (e === "" ? "ForwardRef" : "ForwardRef(" + e + ")");
				case 7: return "Fragment";
				case 26:
				case 27:
				case 5: return t;
				case 4: return "Portal";
				case 3: return "Root";
				case 6: return "Text";
				case 16: return se(t);
				case 8: return t === Lf ? "StrictMode" : "Mode";
				case 22: return "Offscreen";
				case 12: return "Profiler";
				case 21: return "Scope";
				case 13: return "Suspense";
				case 19: return "SuspenseList";
				case 25: return "TracingMarker";
				case 1:
				case 0:
				case 14:
				case 15:
					if (typeof t == "function") return t.displayName || t.name || null;
					if (typeof t == "string") return t;
					break;
				case 29:
					if (t = e._debugInfo, t != null) {
						for (var n = t.length - 1; 0 <= n; n--) if (typeof t[n].name == "string") return t[n].name;
					}
					if (e.return !== null) return S(e.return);
			}
			return null;
		}
		function le(e) {
			return { current: e };
		}
		function ue(e, t) {
			0 > ep ? console.error("Unexpected pop.") : (t !== $f[ep] && console.error("Unexpected Fiber popped."), e.current = Qf[ep], Qf[ep] = null, $f[ep] = null, ep--);
		}
		function de(e, t, n) {
			ep++, Qf[ep] = e.current, $f[ep] = n, e.current = t;
		}
		function fe(e) {
			return e === null && console.error("Expected host context to exist. This error is likely caused by a bug in React. Please file an issue."), e;
		}
		function pe(e, t) {
			de(rp, t, e), de(np, e, e), de(tp, null, e);
			var n = t.nodeType;
			switch (n) {
				case 9:
				case 11:
					n = n === 9 ? "#document" : "#fragment", t = (t = t.documentElement) && (t = t.namespaceURI) ? Wu(t) : WS;
					break;
				default: if (n = t.tagName, t = t.namespaceURI) t = Wu(t), t = Gu(t, n);
				else switch (n) {
					case "svg":
						t = GS;
						break;
					case "math":
						t = KS;
						break;
					default: t = WS;
				}
			}
			n = n.toLowerCase(), n = Jt(null, n), n = {
				context: t,
				ancestorInfo: n
			}, ue(tp, e), de(tp, n, e);
		}
		function me(e) {
			ue(tp, e), ue(np, e), ue(rp, e);
		}
		function C() {
			return fe(tp.current);
		}
		function w(e) {
			e.memoizedState !== null && de(ip, e, e);
			var t = fe(tp.current), n = e.type, r = Gu(t.context, n);
			n = Jt(t.ancestorInfo, n), r = {
				context: r,
				ancestorInfo: n
			}, t !== r && (de(np, e, e), de(tp, r, e));
		}
		function he(e) {
			np.current === e && (ue(tp, e), ue(np, e)), ip.current === e && (ue(ip, e), xC._currentValue = bC);
		}
		function ge() {}
		function _e() {
			if (ap === 0) {
				op = console.log, sp = console.info, cp = console.warn, lp = console.error, up = console.group, dp = console.groupCollapsed, fp = console.groupEnd;
				var e = {
					configurable: !0,
					enumerable: !0,
					value: ge,
					writable: !0
				};
				Object.defineProperties(console, {
					info: e,
					log: e,
					warn: e,
					error: e,
					group: e,
					groupCollapsed: e,
					groupEnd: e
				});
			}
			ap++;
		}
		function ve() {
			if (ap--, ap === 0) {
				var e = {
					configurable: !0,
					enumerable: !0,
					writable: !0
				};
				Object.defineProperties(console, {
					log: R({}, e, { value: op }),
					info: R({}, e, { value: sp }),
					warn: R({}, e, { value: cp }),
					error: R({}, e, { value: lp }),
					group: R({}, e, { value: up }),
					groupCollapsed: R({}, e, { value: dp }),
					groupEnd: R({}, e, { value: fp })
				});
			}
			0 > ap && console.error("disabledDepth fell below zero. This is a bug in React. Please file an issue.");
		}
		function ye(e) {
			var t = Error.prepareStackTrace;
			if (Error.prepareStackTrace = void 0, e = e.stack, Error.prepareStackTrace = t, e.startsWith("Error: react-stack-top-frame\n") && (e = e.slice(29)), t = e.indexOf("\n"), t !== -1 && (e = e.slice(t + 1)), t = e.indexOf("react_stack_bottom_frame"), t !== -1 && (t = e.lastIndexOf("\n", t)), t !== -1) e = e.slice(0, t);
			else return "";
			return e;
		}
		function T(e) {
			if (pp === void 0) try {
				throw Error();
			} catch (e) {
				var t = e.stack.trim().match(/\n( *(at )?)/);
				pp = t && t[1] || "", mp = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
			}
			return "\n" + pp + e + mp;
		}
		function be(e, t) {
			if (!e || hp) return "";
			var n = gp.get(e);
			if (n !== void 0) return n;
			hp = !0, n = Error.prepareStackTrace, Error.prepareStackTrace = void 0;
			var r = null;
			r = z.H, z.H = null, _e();
			try {
				var i = { DetermineComponentFrameRoot: function() {
					try {
						if (t) {
							var n = function() {
								throw Error();
							};
							if (Object.defineProperty(n.prototype, "props", { set: function() {
								throw Error();
							} }), typeof Reflect == "object" && Reflect.construct) {
								try {
									Reflect.construct(n, []);
								} catch (e) {
									var r = e;
								}
								Reflect.construct(e, [], n);
							} else {
								try {
									n.call();
								} catch (e) {
									r = e;
								}
								e.call(n.prototype);
							}
						} else {
							try {
								throw Error();
							} catch (e) {
								r = e;
							}
							(n = e()) && typeof n.catch == "function" && n.catch(function() {});
						}
					} catch (e) {
						if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
					}
					return [null, null];
				} };
				i.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
				var a = Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot, "name");
				a && a.configurable && Object.defineProperty(i.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
				var o = i.DetermineComponentFrameRoot(), s = o[0], c = o[1];
				if (s && c) {
					var l = s.split("\n"), u = c.split("\n");
					for (o = a = 0; a < l.length && !l[a].includes("DetermineComponentFrameRoot");) a++;
					for (; o < u.length && !u[o].includes("DetermineComponentFrameRoot");) o++;
					if (a === l.length || o === u.length) for (a = l.length - 1, o = u.length - 1; 1 <= a && 0 <= o && l[a] !== u[o];) o--;
					for (; 1 <= a && 0 <= o; a--, o--) if (l[a] !== u[o]) {
						if (a !== 1 || o !== 1) do
							if (a--, o--, 0 > o || l[a] !== u[o]) {
								var d = "\n" + l[a].replace(" at new ", " at ");
								return e.displayName && d.includes("<anonymous>") && (d = d.replace("<anonymous>", e.displayName)), typeof e == "function" && gp.set(e, d), d;
							}
						while (1 <= a && 0 <= o);
						break;
					}
				}
			} finally {
				hp = !1, z.H = r, ve(), Error.prepareStackTrace = n;
			}
			return l = (l = e ? e.displayName || e.name : "") ? T(l) : "", typeof e == "function" && gp.set(e, l), l;
		}
		function xe(e, t) {
			switch (e.tag) {
				case 26:
				case 27:
				case 5: return T(e.type);
				case 16: return T("Lazy");
				case 13: return e.child !== t && t !== null ? T("Suspense Fallback") : T("Suspense");
				case 19: return T("SuspenseList");
				case 0:
				case 15: return be(e.type, !1);
				case 11: return be(e.type.render, !1);
				case 1: return be(e.type, !0);
				case 31: return T("Activity");
				default: return "";
			}
		}
		function Se(e) {
			try {
				var t = "", n = null;
				do {
					t += xe(e, n);
					var r = e._debugInfo;
					if (r) for (var i = r.length - 1; 0 <= i; i--) {
						var a = r[i];
						if (typeof a.name == "string") {
							var o = t;
							a: {
								var s = a.name, c = a.env, l = a.debugLocation;
								if (l != null) {
									var u = ye(l), d = u.lastIndexOf("\n"), f = d === -1 ? u : u.slice(d + 1);
									if (f.indexOf(s) !== -1) {
										var p = "\n" + f;
										break a;
									}
								}
								p = T(s + (c ? " [" + c + "]" : ""));
							}
							t = o + p;
						}
					}
					n = e, e = e.return;
				} while (e);
				return t;
			} catch (e) {
				return "\nError generating stack: " + e.message + "\n" + e.stack;
			}
		}
		function Ce(e) {
			return (e = e ? e.displayName || e.name : "") ? T(e) : "";
		}
		function we() {
			if (_p === null) return null;
			var e = _p._debugOwner;
			return e == null ? null : ce(e);
		}
		function Te() {
			if (_p === null) return "";
			var e = _p;
			try {
				var t = "";
				switch (e.tag === 6 && (e = e.return), e.tag) {
					case 26:
					case 27:
					case 5:
						t += T(e.type);
						break;
					case 13:
						t += T("Suspense");
						break;
					case 19:
						t += T("SuspenseList");
						break;
					case 31:
						t += T("Activity");
						break;
					case 30:
					case 0:
					case 15:
					case 1:
						e._debugOwner || t !== "" || (t += Ce(e.type));
						break;
					case 11: e._debugOwner || t !== "" || (t += Ce(e.type.render));
				}
				for (; e;) if (typeof e.tag == "number") {
					var n = e;
					e = n._debugOwner;
					var r = n._debugStack;
					if (e && r) {
						var i = ye(r);
						i !== "" && (t += "\n" + i);
					}
				} else if (e.debugStack != null) {
					var a = e.debugStack;
					(e = e.owner) && a && (t += "\n" + ye(a));
				} else break;
				var o = t;
			} catch (e) {
				o = "\nError generating stack: " + e.message + "\n" + e.stack;
			}
			return o;
		}
		function E(e, t, n, r, i, a, o) {
			var s = _p;
			Ee(e);
			try {
				return e !== null && e._debugTask ? e._debugTask.run(t.bind(null, n, r, i, a, o)) : t(n, r, i, a, o);
			} finally {
				Ee(s);
			}
			throw Error("runWithFiberInDEV should never be called in production. This is a bug in React.");
		}
		function Ee(e) {
			z.getCurrentStack = e === null ? null : Te, vp = !1, _p = e;
		}
		function De(e) {
			return typeof Symbol == "function" && Symbol.toStringTag && e[Symbol.toStringTag] || e.constructor.name || "Object";
		}
		function Oe(e) {
			try {
				return ke(e), !1;
			} catch {
				return !0;
			}
		}
		function ke(e) {
			return "" + e;
		}
		function Ae(e, t) {
			if (Oe(e)) return console.error("The provided `%s` attribute is an unsupported type %s. This value must be coerced to a string before using it here.", t, De(e)), ke(e);
		}
		function je(e, t) {
			if (Oe(e)) return console.error("The provided `%s` CSS property is an unsupported type %s. This value must be coerced to a string before using it here.", t, De(e)), ke(e);
		}
		function Me(e) {
			if (Oe(e)) return console.error("Form field values (value, checked, defaultValue, or defaultChecked props) must be strings, not %s. This value must be coerced to a string before using it here.", De(e)), ke(e);
		}
		function Ne(e) {
			if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u") return !1;
			var t = __REACT_DEVTOOLS_GLOBAL_HOOK__;
			if (t.isDisabled) return !0;
			if (!t.supportsFiber) return console.error("The installed version of React DevTools is too old and will not work with the current version of React. Please update React DevTools. https://react.dev/link/react-devtools"), !0;
			try {
				Np = t.inject(e), Pp = t;
			} catch (e) {
				console.error("React instrumentation encountered an error: %o.", e);
			}
			return !!t.checkDCE;
		}
		function Pe(e) {
			if (typeof jp == "function" && Mp(e), Pp && typeof Pp.setStrictMode == "function") try {
				Pp.setStrictMode(Np, e);
			} catch (e) {
				Fp || (Fp = !0, console.error("React instrumentation encountered an error: %o", e));
			}
		}
		function Fe(e) {
			return e >>>= 0, e === 0 ? 32 : 31 - (Rp(e) / zp | 0) | 0;
		}
		function Ie(e) {
			var t = e & 42;
			if (t !== 0) return t;
			switch (e & -e) {
				case 1: return 1;
				case 2: return 2;
				case 4: return 4;
				case 8: return 8;
				case 16: return 16;
				case 32: return 32;
				case 64: return 64;
				case 128: return 128;
				case 256:
				case 512:
				case 1024:
				case 2048:
				case 4096:
				case 8192:
				case 16384:
				case 32768:
				case 65536:
				case 131072: return e & 261888;
				case 262144:
				case 524288:
				case 1048576:
				case 2097152: return e & 3932160;
				case 4194304:
				case 8388608:
				case 16777216:
				case 33554432: return e & 62914560;
				case 67108864: return 67108864;
				case 134217728: return 134217728;
				case 268435456: return 268435456;
				case 536870912: return 536870912;
				case 1073741824: return 0;
				default: return console.error("Should have found matching lanes. This is a bug in React."), e;
			}
		}
		function Le(e, t, n) {
			var r = e.pendingLanes;
			if (r === 0) return 0;
			var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
			e = e.warmLanes;
			var s = r & 134217727;
			return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = Ie(n))) : i = Ie(o) : i = Ie(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = Ie(n))) : i = Ie(o)) : i = Ie(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
		}
		function Re(e, t) {
			return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
		}
		function ze(e, t) {
			switch (e) {
				case 1:
				case 2:
				case 4:
				case 8:
				case 64: return t + 250;
				case 16:
				case 32:
				case 128:
				case 256:
				case 512:
				case 1024:
				case 2048:
				case 4096:
				case 8192:
				case 16384:
				case 32768:
				case 65536:
				case 131072:
				case 262144:
				case 524288:
				case 1048576:
				case 2097152: return t + 5e3;
				case 4194304:
				case 8388608:
				case 16777216:
				case 33554432: return -1;
				case 67108864:
				case 134217728:
				case 268435456:
				case 536870912:
				case 1073741824: return -1;
				default: return console.error("Should have found matching lanes. This is a bug in React."), -1;
			}
		}
		function Be() {
			var e = Hp;
			return Hp <<= 1, !(Hp & 62914560) && (Hp = 4194304), e;
		}
		function Ve(e) {
			for (var t = [], n = 0; 31 > n; n++) t.push(e);
			return t;
		}
		function He(e, t) {
			e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
		}
		function Ue(e, t, n, r, i, a) {
			var o = e.pendingLanes;
			e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
			var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
			for (n = o & ~n; 0 < n;) {
				var u = 31 - Lp(n), d = 1 << u;
				s[u] = 0, c[u] = -1;
				var f = l[u];
				if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
					var p = f[u];
					p !== null && (p.lane &= -536870913);
				}
				n &= ~d;
			}
			r !== 0 && We(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
		}
		function We(e, t, n) {
			e.pendingLanes |= t, e.suspendedLanes &= ~t;
			var r = 31 - Lp(t);
			e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 1073741824 | n & 261930;
		}
		function Ge(e, t) {
			var n = e.entangledLanes |= t;
			for (e = e.entanglements; n;) {
				var r = 31 - Lp(n), i = 1 << r;
				i & t | e[r] & t && (e[r] |= t), n &= ~i;
			}
		}
		function Ke(e, t) {
			var n = t & -t;
			return n = n & 42 ? 1 : qe(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
		}
		function qe(e) {
			switch (e) {
				case 2:
					e = 1;
					break;
				case 8:
					e = 4;
					break;
				case 32:
					e = 16;
					break;
				case 256:
				case 512:
				case 1024:
				case 2048:
				case 4096:
				case 8192:
				case 16384:
				case 32768:
				case 65536:
				case 131072:
				case 262144:
				case 524288:
				case 1048576:
				case 2097152:
				case 4194304:
				case 8388608:
				case 16777216:
				case 33554432:
					e = 128;
					break;
				case 268435456:
					e = 134217728;
					break;
				default: e = 0;
			}
			return e;
		}
		function Je(e, t, n) {
			if (Ip) for (e = e.pendingUpdatersLaneMap; 0 < n;) {
				var r = 31 - Lp(n), i = 1 << r;
				e[r].add(t), n &= ~i;
			}
		}
		function Ye(e, t) {
			if (Ip) for (var n = e.pendingUpdatersLaneMap, r = e.memoizedUpdaters; 0 < t;) {
				var i = 31 - Lp(t);
				e = 1 << i, i = n[i], 0 < i.size && (i.forEach(function(e) {
					var t = e.alternate;
					t !== null && r.has(t) || r.add(e);
				}), i.clear()), t &= ~e;
			}
		}
		function Xe(e) {
			return e &= -e, Up !== 0 && Up < e ? Wp !== 0 && Wp < e ? e & 134217727 ? Gp : Kp : Wp : Up;
		}
		function Ze() {
			var e = B.p;
			return e === 0 ? (e = window.event, e === void 0 ? Gp : hf(e.type)) : e;
		}
		function Qe(e, t) {
			var n = B.p;
			try {
				return B.p = e, t();
			} finally {
				B.p = n;
			}
		}
		function $e(e) {
			delete e[Jp], delete e[Yp], delete e[Zp], delete e[Qp], delete e[$p];
		}
		function et(e) {
			var t = e[Jp];
			if (t) return t;
			for (var n = e.parentNode; n;) {
				if (t = n[Xp] || n[Jp]) {
					if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Td(e); e !== null;) {
						if (n = e[Jp]) return n;
						e = Td(e);
					}
					return t;
				}
				e = n, n = e.parentNode;
			}
			return null;
		}
		function tt(e) {
			if (e = e[Jp] || e[Xp]) {
				var t = e.tag;
				if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
			}
			return null;
		}
		function nt(e) {
			var t = e.tag;
			if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
			throw Error("getNodeFromInstance: Invalid argument.");
		}
		function rt(e) {
			var t = e[em];
			return t ||= e[em] = {
				hoistableStyles: /* @__PURE__ */ new Map(),
				hoistableScripts: /* @__PURE__ */ new Map()
			}, t;
		}
		function it(e) {
			e[tm] = !0;
		}
		function at(e, t) {
			ot(e, t), ot(e + "Capture", t);
		}
		function ot(e, t) {
			rm[e] && console.error("EventRegistry: More than one plugin attempted to publish the same registration name, `%s`.", e), rm[e] = t;
			var n = e.toLowerCase();
			for (im[n] = e, e === "onDoubleClick" && (im.ondblclick = e), e = 0; e < t.length; e++) nm.add(t[e]);
		}
		function st(e, t) {
			am[t.type] || t.onChange || t.onInput || t.readOnly || t.disabled || t.value == null || console.error(e === "select" ? "You provided a `value` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultValue`. Otherwise, set `onChange`." : "You provided a `value` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultValue`. Otherwise, set either `onChange` or `readOnly`."), t.onChange || t.readOnly || t.disabled || t.checked == null || console.error("You provided a `checked` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultChecked`. Otherwise, set either `onChange` or `readOnly`.");
		}
		function ct(e) {
			return yp.call(cm, e) ? !0 : yp.call(sm, e) ? !1 : om.test(e) ? cm[e] = !0 : (sm[e] = !0, console.error("Invalid attribute name: `%s`", e), !1);
		}
		function lt(e, t, n) {
			if (ct(t)) {
				if (!e.hasAttribute(t)) {
					switch (typeof n) {
						case "symbol":
						case "object": return n;
						case "function": return n;
						case "boolean": if (!1 === n) return n;
					}
					return n === void 0 ? void 0 : null;
				}
				return e = e.getAttribute(t), e === "" && !0 === n ? !0 : (Ae(n, t), e === "" + n ? n : e);
			}
		}
		function ut(e, t, n) {
			if (ct(t)) if (n === null) e.removeAttribute(t);
			else {
				switch (typeof n) {
					case "undefined":
					case "function":
					case "symbol":
						e.removeAttribute(t);
						return;
					case "boolean":
						var r = t.toLowerCase().slice(0, 5);
						if (r !== "data-" && r !== "aria-") {
							e.removeAttribute(t);
							return;
						}
				}
				Ae(n, t), e.setAttribute(t, "" + n);
			}
		}
		function dt(e, t, n) {
			if (n === null) e.removeAttribute(t);
			else {
				switch (typeof n) {
					case "undefined":
					case "function":
					case "symbol":
					case "boolean":
						e.removeAttribute(t);
						return;
				}
				Ae(n, t), e.setAttribute(t, "" + n);
			}
		}
		function ft(e, t, n, r) {
			if (r === null) e.removeAttribute(n);
			else {
				switch (typeof r) {
					case "undefined":
					case "function":
					case "symbol":
					case "boolean":
						e.removeAttribute(n);
						return;
				}
				Ae(r, n), e.setAttributeNS(t, n, "" + r);
			}
		}
		function pt(e) {
			switch (typeof e) {
				case "bigint":
				case "boolean":
				case "number":
				case "string":
				case "undefined": return e;
				case "object": return Me(e), e;
				default: return "";
			}
		}
		function mt(e) {
			var t = e.type;
			return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
		}
		function ht(e, t, n) {
			var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
			if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
				var i = r.get, a = r.set;
				return Object.defineProperty(e, t, {
					configurable: !0,
					get: function() {
						return i.call(this);
					},
					set: function(e) {
						Me(e), n = "" + e, a.call(this, e);
					}
				}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
					getValue: function() {
						return n;
					},
					setValue: function(e) {
						Me(e), n = "" + e;
					},
					stopTracking: function() {
						e._valueTracker = null, delete e[t];
					}
				};
			}
		}
		function gt(e) {
			if (!e._valueTracker) {
				var t = mt(e) ? "checked" : "value";
				e._valueTracker = ht(e, t, "" + e[t]);
			}
		}
		function _t(e) {
			if (!e) return !1;
			var t = e._valueTracker;
			if (!t) return !0;
			var n = t.getValue(), r = "";
			return e && (r = mt(e) ? e.checked ? "true" : "false" : e.value), e = r, e === n ? !1 : (t.setValue(e), !0);
		}
		function vt(e) {
			if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
			try {
				return e.activeElement || e.body;
			} catch {
				return e.body;
			}
		}
		function yt(e) {
			return e.replace(lm, function(e) {
				return "\\" + e.charCodeAt(0).toString(16) + " ";
			});
		}
		function bt(e, t) {
			t.checked === void 0 || t.defaultChecked === void 0 || dm || (console.error("%s contains an input of type %s with both checked and defaultChecked props. Input elements must be either controlled or uncontrolled (specify either the checked prop, or the defaultChecked prop, but not both). Decide between using a controlled or uncontrolled input element and remove one of these props. More info: https://react.dev/link/controlled-components", we() || "A component", t.type), dm = !0), t.value === void 0 || t.defaultValue === void 0 || um || (console.error("%s contains an input of type %s with both value and defaultValue props. Input elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled input element and remove one of these props. More info: https://react.dev/link/controlled-components", we() || "A component", t.type), um = !0);
		}
		function xt(e, t, n, r, i, a, o, s) {
			e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? (Ae(o, "type"), e.type = o) : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + pt(t)) : e.value !== "" + pt(t) && (e.value = "" + pt(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : Ct(e, o, pt(n)) : Ct(e, o, pt(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? (Ae(s, "name"), e.name = "" + pt(s)) : e.removeAttribute("name");
		}
		function St(e, t, n, r, i, a, o, s) {
			if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (Ae(a, "type"), e.type = a), t != null || n != null) {
				if (!(a !== "submit" && a !== "reset" || t != null)) {
					gt(e);
					return;
				}
				n = n == null ? "" : "" + pt(n), t = t == null ? n : "" + pt(t), s || t === e.value || (e.value = t), e.defaultValue = t;
			}
			r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (Ae(o, "name"), e.name = o), gt(e);
		}
		function Ct(e, t, n) {
			t === "number" && vt(e.ownerDocument) === e || e.defaultValue === "" + n || (e.defaultValue = "" + n);
		}
		function wt(e, t) {
			t.value ?? (typeof t.children == "object" && t.children !== null ? jf.Children.forEach(t.children, function(e) {
				e == null || typeof e == "string" || typeof e == "number" || typeof e == "bigint" || pm || (pm = !0, console.error("Cannot infer the option value of complex children. Pass a `value` prop or use a plain string as children to <option>."));
			}) : t.dangerouslySetInnerHTML == null || mm || (mm = !0, console.error("Pass a `value` prop if you set dangerouslyInnerHTML so React knows which value should be selected."))), t.selected == null || fm || (console.error("Use the `defaultValue` or `value` props on <select> instead of setting `selected` on <option>."), fm = !0);
		}
		function Tt() {
			var e = we();
			return e ? "\n\nCheck the render method of `" + e + "`." : "";
		}
		function Et(e, t, n, r) {
			if (e = e.options, t) {
				t = {};
				for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
				for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
			} else {
				for (n = "" + pt(n), t = null, i = 0; i < e.length; i++) {
					if (e[i].value === n) {
						e[i].selected = !0, r && (e[i].defaultSelected = !0);
						return;
					}
					t !== null || e[i].disabled || (t = e[i]);
				}
				t !== null && (t.selected = !0);
			}
		}
		function Dt(e, t) {
			for (e = 0; e < gm.length; e++) {
				var n = gm[e];
				if (t[n] != null) {
					var r = Xf(t[n]);
					t.multiple && !r ? console.error("The `%s` prop supplied to <select> must be an array if `multiple` is true.%s", n, Tt()) : !t.multiple && r && console.error("The `%s` prop supplied to <select> must be a scalar value if `multiple` is false.%s", n, Tt());
				}
			}
			t.value === void 0 || t.defaultValue === void 0 || hm || (console.error("Select elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled select element and remove one of these props. More info: https://react.dev/link/controlled-components"), hm = !0);
		}
		function Ot(e, t) {
			t.value === void 0 || t.defaultValue === void 0 || _m || (console.error("%s contains a textarea with both value and defaultValue props. Textarea elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled textarea and remove one of these props. More info: https://react.dev/link/controlled-components", we() || "A component"), _m = !0), t.children != null && t.value == null && console.error("Use the `defaultValue` or `value` props instead of setting children on <textarea>.");
		}
		function kt(e, t, n) {
			if (t != null && (t = "" + pt(t), t !== e.value && (e.value = t), n == null)) {
				e.defaultValue !== t && (e.defaultValue = t);
				return;
			}
			e.defaultValue = n == null ? "" : "" + pt(n);
		}
		function At(e, t, n, r) {
			if (t == null) {
				if (r != null) {
					if (n != null) throw Error("If you supply `defaultValue` on a <textarea>, do not pass children.");
					if (Xf(r)) {
						if (1 < r.length) throw Error("<textarea> can only have at most one child.");
						r = r[0];
					}
					n = r;
				}
				n ??= "", t = n;
			}
			n = pt(t), e.defaultValue = n, r = e.textContent, r === n && r !== "" && r !== null && (e.value = r), gt(e);
		}
		function jt(e, t) {
			return e.serverProps === void 0 && e.serverTail.length === 0 && e.children.length === 1 && 3 < e.distanceFromLeaf && e.distanceFromLeaf > 15 - t ? jt(e.children[0], t) : e;
		}
		function Mt(e) {
			return "  " + "  ".repeat(e);
		}
		function Nt(e) {
			return "+ " + "  ".repeat(e);
		}
		function Pt(e) {
			return "- " + "  ".repeat(e);
		}
		function Ft(e) {
			switch (e.tag) {
				case 26:
				case 27:
				case 5: return e.type;
				case 16: return "Lazy";
				case 31: return "Activity";
				case 13: return "Suspense";
				case 19: return "SuspenseList";
				case 0:
				case 15: return e = e.type, e.displayName || e.name || null;
				case 11: return e = e.type.render, e.displayName || e.name || null;
				case 1: return e = e.type, e.displayName || e.name || null;
				default: return null;
			}
		}
		function It(e, t) {
			return vm.test(e) ? (e = JSON.stringify(e), e.length > t - 2 ? 8 > t ? "{\"...\"}" : "{" + e.slice(0, t - 7) + "...\"}" : "{" + e + "}") : e.length > t ? 5 > t ? "{\"...\"}" : e.slice(0, t - 3) + "..." : e;
		}
		function Lt(e, t, n) {
			var r = 120 - 2 * n;
			if (t === null) return Nt(n) + It(e, r) + "\n";
			if (typeof t == "string") {
				for (var i = 0; i < t.length && i < e.length && t.charCodeAt(i) === e.charCodeAt(i); i++);
				return i > r - 8 && 10 < i && (e = "..." + e.slice(i - 8), t = "..." + t.slice(i - 8)), Nt(n) + It(e, r) + "\n" + Pt(n) + It(t, r) + "\n";
			}
			return Mt(n) + It(e, r) + "\n";
		}
		function Rt(e) {
			return Object.prototype.toString.call(e).replace(/^\[object (.*)\]$/, function(e, t) {
				return t;
			});
		}
		function zt(e, t) {
			switch (typeof e) {
				case "string": return e = JSON.stringify(e), e.length > t ? 5 > t ? "\"...\"" : e.slice(0, t - 4) + "...\"" : e;
				case "object":
					if (e === null) return "null";
					if (Xf(e)) return "[...]";
					if (e.$$typeof === Pf) return (t = se(e.type)) ? "<" + t + ">" : "<...>";
					var n = Rt(e);
					if (n === "Object") {
						for (var r in n = "", t -= 2, e) if (e.hasOwnProperty(r)) {
							var i = JSON.stringify(r);
							if (i !== "\"" + r + "\"" && (r = i), t -= r.length - 2, i = zt(e[r], 15 > t ? t : 15), t -= i.length, 0 > t) {
								n += n === "" ? "..." : ", ...";
								break;
							}
							n += (n === "" ? "" : ",") + r + ":" + i;
						}
						return "{" + n + "}";
					}
					return n;
				case "function": return (t = e.displayName || e.name) ? "function " + t : "function";
				default: return String(e);
			}
		}
		function Bt(e, t) {
			return typeof e != "string" || vm.test(e) ? "{" + zt(e, t - 2) + "}" : e.length > t - 2 ? 5 > t ? "\"...\"" : "\"" + e.slice(0, t - 5) + "...\"" : "\"" + e + "\"";
		}
		function Vt(e, t, n) {
			var r = 120 - n.length - e.length, i = [], a;
			for (a in t) if (t.hasOwnProperty(a) && a !== "children") {
				var o = Bt(t[a], 120 - n.length - a.length - 1);
				r -= a.length + o.length + 2, i.push(a + "=" + o);
			}
			return i.length === 0 ? n + "<" + e + ">\n" : 0 < r ? n + "<" + e + " " + i.join(" ") + ">\n" : n + "<" + e + "\n" + n + "  " + i.join("\n" + n + "  ") + "\n" + n + ">\n";
		}
		function Ht(e, t, n) {
			var r = "", i = R({}, t), a;
			for (a in e) if (e.hasOwnProperty(a)) {
				delete i[a];
				var o = 120 - 2 * n - a.length - 2, s = zt(e[a], o);
				t.hasOwnProperty(a) ? (o = zt(t[a], o), r += Nt(n) + a + ": " + s + "\n", r += Pt(n) + a + ": " + o + "\n") : r += Nt(n) + a + ": " + s + "\n";
			}
			for (var c in i) i.hasOwnProperty(c) && (e = zt(i[c], 120 - 2 * n - c.length - 2), r += Pt(n) + c + ": " + e + "\n");
			return r;
		}
		function Ut(e, t, n, r) {
			var i = "", a = /* @__PURE__ */ new Map();
			for (l in n) n.hasOwnProperty(l) && a.set(l.toLowerCase(), l);
			if (a.size === 1 && a.has("children")) i += Vt(e, t, Mt(r));
			else {
				for (var o in t) if (t.hasOwnProperty(o) && o !== "children") {
					var s = 120 - 2 * (r + 1) - o.length - 1, c = a.get(o.toLowerCase());
					if (c !== void 0) {
						a.delete(o.toLowerCase());
						var l = t[o];
						c = n[c];
						var u = Bt(l, s);
						s = Bt(c, s), typeof l == "object" && l && typeof c == "object" && c && Rt(l) === "Object" && Rt(c) === "Object" && (2 < Object.keys(l).length || 2 < Object.keys(c).length || -1 < u.indexOf("...") || -1 < s.indexOf("...")) ? i += Mt(r + 1) + o + "={{\n" + Ht(l, c, r + 2) + Mt(r + 1) + "}}\n" : (i += Nt(r + 1) + o + "=" + u + "\n", i += Pt(r + 1) + o + "=" + s + "\n");
					} else i += Mt(r + 1) + o + "=" + Bt(t[o], s) + "\n";
				}
				a.forEach(function(e) {
					if (e !== "children") {
						var t = 120 - 2 * (r + 1) - e.length - 1;
						i += Pt(r + 1) + e + "=" + Bt(n[e], t) + "\n";
					}
				}), i = i === "" ? Mt(r) + "<" + e + ">\n" : Mt(r) + "<" + e + "\n" + i + Mt(r) + ">\n";
			}
			return e = n.children, t = t.children, typeof e == "string" || typeof e == "number" || typeof e == "bigint" ? (a = "", (typeof t == "string" || typeof t == "number" || typeof t == "bigint") && (a = "" + t), i += Lt(a, "" + e, r + 1)) : (typeof t == "string" || typeof t == "number" || typeof t == "bigint") && (i = e == null ? i + Lt("" + t, null, r + 1) : i + Lt("" + t, void 0, r + 1)), i;
		}
		function Wt(e, t) {
			var n = Ft(e);
			if (n === null) {
				for (n = "", e = e.child; e;) n += Wt(e, t), e = e.sibling;
				return n;
			}
			return Mt(t) + "<" + n + ">\n";
		}
		function Gt(e, t) {
			var n = jt(e, t);
			if (n !== e && (e.children.length !== 1 || e.children[0] !== n)) return Mt(t) + "...\n" + Gt(n, t + 1);
			n = "";
			var r = e.fiber._debugInfo;
			if (r) for (var i = 0; i < r.length; i++) {
				var a = r[i].name;
				typeof a == "string" && (n += Mt(t) + "<" + a + ">\n", t++);
			}
			if (r = "", i = e.fiber.pendingProps, e.fiber.tag === 6) r = Lt(i, e.serverProps, t), t++;
			else if (a = Ft(e.fiber), a !== null) if (e.serverProps === void 0) {
				r = t;
				var o = 120 - 2 * r - a.length - 2, s = "";
				for (l in i) if (i.hasOwnProperty(l) && l !== "children") {
					var c = Bt(i[l], 15);
					if (o -= l.length + c.length + 2, 0 > o) {
						s += " ...";
						break;
					}
					s += " " + l + "=" + c;
				}
				r = Mt(r) + "<" + a + s + ">\n", t++;
			} else e.serverProps === null ? (r = Vt(a, i, Nt(t)), t++) : typeof e.serverProps == "string" ? console.error("Should not have matched a non HostText fiber to a Text node. This is a bug in React.") : (r = Ut(a, i, e.serverProps, t), t++);
			var l = "";
			for (i = e.fiber.child, a = 0; i && a < e.children.length;) o = e.children[a], o.fiber === i ? (l += Gt(o, t), a++) : l += Wt(i, t), i = i.sibling;
			for (i && 0 < e.children.length && (l += Mt(t) + "...\n"), i = e.serverTail, e.serverProps === null && t--, e = 0; e < i.length; e++) a = i[e], l = typeof a == "string" ? l + (Pt(t) + It(a, 120 - 2 * t) + "\n") : l + Vt(a.type, a.props, Pt(t));
			return n + r + l;
		}
		function Kt(e) {
			try {
				return "\n\n" + Gt(e, 0);
			} catch {
				return "";
			}
		}
		function qt(e, t, n) {
			for (var r = t, i = null, a = 0; r;) r === e && (a = 0), i = {
				fiber: r,
				children: i === null ? [] : [i],
				serverProps: r === t ? n : r === e ? null : void 0,
				serverTail: [],
				distanceFromLeaf: a
			}, a++, r = r.return;
			return i === null ? "" : Kt(i).replaceAll(/^[+-]/gm, ">");
		}
		function Jt(e, t) {
			var n = R({}, e || Cm), r = { tag: t };
			return bm.indexOf(t) !== -1 && (n.aTagInScope = null, n.buttonTagInScope = null, n.nobrTagInScope = null), xm.indexOf(t) !== -1 && (n.pTagInButtonScope = null), ym.indexOf(t) !== -1 && t !== "address" && t !== "div" && t !== "p" && (n.listItemTagAutoclosing = null, n.dlItemTagAutoclosing = null), n.current = r, t === "form" && (n.formTag = r), t === "a" && (n.aTagInScope = r), t === "button" && (n.buttonTagInScope = r), t === "nobr" && (n.nobrTagInScope = r), t === "p" && (n.pTagInButtonScope = r), t === "li" && (n.listItemTagAutoclosing = r), (t === "dd" || t === "dt") && (n.dlItemTagAutoclosing = r), t === "#document" || t === "html" ? n.containerTagInScope = null : n.containerTagInScope ||= r, e !== null || t !== "#document" && t !== "html" && t !== "body" ? !0 === n.implicitRootScope && (n.implicitRootScope = !1) : n.implicitRootScope = !0, n;
		}
		function Yt(e, t, n) {
			switch (t) {
				case "select": return e === "hr" || e === "option" || e === "optgroup" || e === "script" || e === "template" || e === "#text";
				case "optgroup": return e === "option" || e === "#text";
				case "option": return e === "#text";
				case "tr": return e === "th" || e === "td" || e === "style" || e === "script" || e === "template";
				case "tbody":
				case "thead":
				case "tfoot": return e === "tr" || e === "style" || e === "script" || e === "template";
				case "colgroup": return e === "col" || e === "template";
				case "table": return e === "caption" || e === "colgroup" || e === "tbody" || e === "tfoot" || e === "thead" || e === "style" || e === "script" || e === "template";
				case "head": return e === "base" || e === "basefont" || e === "bgsound" || e === "link" || e === "meta" || e === "title" || e === "noscript" || e === "noframes" || e === "style" || e === "script" || e === "template";
				case "html":
					if (n) break;
					return e === "head" || e === "body" || e === "frameset";
				case "frameset": return e === "frame";
				case "#document": if (!n) return e === "html";
			}
			switch (e) {
				case "h1":
				case "h2":
				case "h3":
				case "h4":
				case "h5":
				case "h6": return t !== "h1" && t !== "h2" && t !== "h3" && t !== "h4" && t !== "h5" && t !== "h6";
				case "rp":
				case "rt": return Sm.indexOf(t) === -1;
				case "caption":
				case "col":
				case "colgroup":
				case "frameset":
				case "frame":
				case "tbody":
				case "td":
				case "tfoot":
				case "th":
				case "thead":
				case "tr": return t == null;
				case "head": return n || t === null;
				case "html": return n && t === "#document" || t === null;
				case "body": return n && (t === "#document" || t === "html") || t === null;
			}
			return !0;
		}
		function Xt(e, t) {
			switch (e) {
				case "address":
				case "article":
				case "aside":
				case "blockquote":
				case "center":
				case "details":
				case "dialog":
				case "dir":
				case "div":
				case "dl":
				case "fieldset":
				case "figcaption":
				case "figure":
				case "footer":
				case "header":
				case "hgroup":
				case "main":
				case "menu":
				case "nav":
				case "ol":
				case "p":
				case "section":
				case "summary":
				case "ul":
				case "pre":
				case "listing":
				case "table":
				case "hr":
				case "xmp":
				case "h1":
				case "h2":
				case "h3":
				case "h4":
				case "h5":
				case "h6": return t.pTagInButtonScope;
				case "form": return t.formTag || t.pTagInButtonScope;
				case "li": return t.listItemTagAutoclosing;
				case "dd":
				case "dt": return t.dlItemTagAutoclosing;
				case "button": return t.buttonTagInScope;
				case "a": return t.aTagInScope;
				case "nobr": return t.nobrTagInScope;
			}
			return null;
		}
		function Zt(e, t) {
			for (; e;) {
				switch (e.tag) {
					case 5:
					case 26:
					case 27: if (e.type === t) return e;
				}
				e = e.return;
			}
			return null;
		}
		function Qt(e, t) {
			t ||= Cm;
			var n = t.current;
			if (t = (n = Yt(e, n && n.tag, t.implicitRootScope) ? null : n) ? null : Xt(e, t), t = n || t, !t) return !0;
			var r = t.tag;
			if (t = String(!!n) + "|" + e + "|" + r, wm[t]) return !1;
			wm[t] = !0;
			var i = (t = _p) ? Zt(t.return, r) : null, a = t !== null && i !== null ? qt(i, t, null) : "", o = "<" + e + ">";
			return n ? (n = "", r === "table" && e === "tr" && (n += " Add a <tbody>, <thead> or <tfoot> to your code to match the DOM tree generated by the browser."), console.error("In HTML, %s cannot be a child of <%s>.%s\nThis will cause a hydration error.%s", o, r, n, a)) : console.error("In HTML, %s cannot be a descendant of <%s>.\nThis will cause a hydration error.%s", o, r, a), t && (e = t.return, i === null || e === null || i === e && e._debugOwner === t._debugOwner || E(i, function() {
				console.error("<%s> cannot contain a nested %s.\nSee this log for the ancestor stack trace.", r, o);
			})), !1;
		}
		function $t(e, t, n) {
			if (n || Yt("#text", t, !1)) return !0;
			if (n = "#text|" + t, wm[n]) return !1;
			wm[n] = !0;
			var r = (n = _p) ? Zt(n, t) : null;
			return n = n !== null && r !== null ? qt(r, n, n.tag === 6 ? null : { children: null }) : "", /\S/.test(e) ? console.error("In HTML, text nodes cannot be a child of <%s>.\nThis will cause a hydration error.%s", t, n) : console.error("In HTML, whitespace text nodes cannot be a child of <%s>. Make sure you don't have any extra whitespace between tags on each line of your source code.\nThis will cause a hydration error.%s", t, n), !1;
		}
		function en(e, t) {
			if (t) {
				var n = e.firstChild;
				if (n && n === e.lastChild && n.nodeType === 3) {
					n.nodeValue = t;
					return;
				}
			}
			e.textContent = t;
		}
		function tn(e) {
			return e.replace(Am, function(e, t) {
				return t.toUpperCase();
			});
		}
		function nn(e, t, n) {
			var r = t.indexOf("--") === 0;
			r || (-1 < t.indexOf("-") ? Mm.hasOwnProperty(t) && Mm[t] || (Mm[t] = !0, console.error("Unsupported style property %s. Did you mean %s?", t, tn(t.replace(km, "ms-")))) : Om.test(t) ? Mm.hasOwnProperty(t) && Mm[t] || (Mm[t] = !0, console.error("Unsupported vendor-prefixed style property %s. Did you mean %s?", t, t.charAt(0).toUpperCase() + t.slice(1))) : !jm.test(n) || Nm.hasOwnProperty(n) && Nm[n] || (Nm[n] = !0, console.error("Style property values shouldn't contain a semicolon. Try \"%s: %s\" instead.", t, n.replace(jm, ""))), typeof n == "number" && (isNaN(n) ? Pm || (Pm = !0, console.error("`NaN` is an invalid value for the `%s` css style property.", t)) : isFinite(n) || Fm || (Fm = !0, console.error("`Infinity` is an invalid value for the `%s` css style property.", t)))), n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || Im.has(t) ? t === "float" ? e.cssFloat = n : (je(n, t), e[t] = ("" + n).trim()) : e[t] = n + "px";
		}
		function rn(e, t, n) {
			if (t != null && typeof t != "object") throw Error("The `style` prop expects a mapping from style properties to values, not a string. For example, style={{marginRight: spacing + 'em'}} when using JSX.");
			if (t && Object.freeze(t), e = e.style, n != null) {
				if (t) {
					var r = {};
					if (n) {
						for (var i in n) if (n.hasOwnProperty(i) && !t.hasOwnProperty(i)) for (var a = Tm[i] || [i], o = 0; o < a.length; o++) r[a[o]] = i;
					}
					for (var s in t) if (t.hasOwnProperty(s) && (!n || n[s] !== t[s])) for (i = Tm[s] || [s], a = 0; a < i.length; a++) r[i[a]] = s;
					for (var c in s = {}, t) for (i = Tm[c] || [c], a = 0; a < i.length; a++) s[i[a]] = c;
					for (var l in c = {}, r) if (i = r[l], (a = s[l]) && i !== a && (o = i + "," + a, !c[o])) {
						c[o] = !0, o = console;
						var u = t[i];
						o.error.call(o, "%s a style property during rerender (%s) when a conflicting property is set (%s) can lead to styling bugs. To avoid this, don't mix shorthand and non-shorthand properties for the same value; instead, replace the shorthand with separate values.", u == null || typeof u == "boolean" || u === "" ? "Removing" : "Updating", i, a);
					}
				}
				for (var d in n) !n.hasOwnProperty(d) || t != null && t.hasOwnProperty(d) || (d.indexOf("--") === 0 ? e.setProperty(d, "") : d === "float" ? e.cssFloat = "" : e[d] = "");
				for (var f in t) l = t[f], t.hasOwnProperty(f) && n[f] !== l && nn(e, f, l);
			} else for (r in t) t.hasOwnProperty(r) && nn(e, r, t[r]);
		}
		function an(e) {
			if (e.indexOf("-") === -1) return !1;
			switch (e) {
				case "annotation-xml":
				case "color-profile":
				case "font-face":
				case "font-face-src":
				case "font-face-uri":
				case "font-face-format":
				case "font-face-name":
				case "missing-glyph": return !1;
				default: return !0;
			}
		}
		function on(e) {
			return zm.get(e) || e;
		}
		function sn(e, t) {
			if (yp.call(Hm, t) && Hm[t]) return !0;
			if (Wm.test(t)) {
				if (e = "aria-" + t.slice(4).toLowerCase(), e = Vm.hasOwnProperty(e) ? e : null, e == null) return console.error("Invalid ARIA attribute `%s`. ARIA attributes follow the pattern aria-* and must be lowercase.", t), Hm[t] = !0;
				if (t !== e) return console.error("Invalid ARIA attribute `%s`. Did you mean `%s`?", t, e), Hm[t] = !0;
			}
			if (Um.test(t)) {
				if (e = t.toLowerCase(), e = Vm.hasOwnProperty(e) ? e : null, e == null) return Hm[t] = !0, !1;
				t !== e && (console.error("Unknown ARIA attribute `%s`. Did you mean `%s`?", t, e), Hm[t] = !0);
			}
			return !0;
		}
		function cn(e, t) {
			var n = [], r;
			for (r in t) sn(e, r) || n.push(r);
			t = n.map(function(e) {
				return "`" + e + "`";
			}).join(", "), n.length === 1 ? console.error("Invalid aria prop %s on <%s> tag. For details, see https://react.dev/link/invalid-aria-props", t, e) : 1 < n.length && console.error("Invalid aria props %s on <%s> tag. For details, see https://react.dev/link/invalid-aria-props", t, e);
		}
		function ln(e, t, n, r) {
			if (yp.call(Km, t) && Km[t]) return !0;
			var i = t.toLowerCase();
			if (i === "onfocusin" || i === "onfocusout") return console.error("React uses onFocus and onBlur instead of onFocusIn and onFocusOut. All React events are normalized to bubble, so onFocusIn and onFocusOut are not needed/supported by React."), Km[t] = !0;
			if (typeof n == "function" && (e === "form" && t === "action" || e === "input" && t === "formAction" || e === "button" && t === "formAction")) return !0;
			if (r != null) {
				if (e = r.possibleRegistrationNames, r.registrationNameDependencies.hasOwnProperty(t)) return !0;
				if (r = e.hasOwnProperty(i) ? e[i] : null, r != null) return console.error("Invalid event handler property `%s`. Did you mean `%s`?", t, r), Km[t] = !0;
				if (qm.test(t)) return console.error("Unknown event handler property `%s`. It will be ignored.", t), Km[t] = !0;
			} else if (qm.test(t)) return Jm.test(t) && console.error("Invalid event handler property `%s`. React events use the camelCase naming convention, for example `onClick`.", t), Km[t] = !0;
			if (Ym.test(t) || Xm.test(t)) return !0;
			if (i === "innerhtml") return console.error("Directly setting property `innerHTML` is not permitted. For more information, lookup documentation on `dangerouslySetInnerHTML`."), Km[t] = !0;
			if (i === "aria") return console.error("The `aria` attribute is reserved for future use in React. Pass individual `aria-` attributes instead."), Km[t] = !0;
			if (i === "is" && n != null && typeof n != "string") return console.error("Received a `%s` for a string attribute `is`. If this is expected, cast the value to a string.", typeof n), Km[t] = !0;
			if (typeof n == "number" && isNaN(n)) return console.error("Received NaN for the `%s` attribute. If this is expected, cast the value to a string.", t), Km[t] = !0;
			if (Bm.hasOwnProperty(i)) {
				if (i = Bm[i], i !== t) return console.error("Invalid DOM property `%s`. Did you mean `%s`?", t, i), Km[t] = !0;
			} else if (t !== i) return console.error("React does not recognize the `%s` prop on a DOM element. If you intentionally want it to appear in the DOM as a custom attribute, spell it as lowercase `%s` instead. If you accidentally passed it from a parent component, remove it from the DOM element.", t, i), Km[t] = !0;
			switch (t) {
				case "dangerouslySetInnerHTML":
				case "children":
				case "style":
				case "suppressContentEditableWarning":
				case "suppressHydrationWarning":
				case "defaultValue":
				case "defaultChecked":
				case "innerHTML":
				case "ref": return !0;
				case "innerText":
				case "textContent": return !0;
			}
			switch (typeof n) {
				case "boolean": switch (t) {
					case "autoFocus":
					case "checked":
					case "multiple":
					case "muted":
					case "selected":
					case "contentEditable":
					case "spellCheck":
					case "draggable":
					case "value":
					case "autoReverse":
					case "externalResourcesRequired":
					case "focusable":
					case "preserveAlpha":
					case "allowFullScreen":
					case "async":
					case "autoPlay":
					case "controls":
					case "default":
					case "defer":
					case "disabled":
					case "disablePictureInPicture":
					case "disableRemotePlayback":
					case "formNoValidate":
					case "hidden":
					case "loop":
					case "noModule":
					case "noValidate":
					case "open":
					case "playsInline":
					case "readOnly":
					case "required":
					case "reversed":
					case "scoped":
					case "seamless":
					case "itemScope":
					case "capture":
					case "download":
					case "inert": return !0;
					default: return i = t.toLowerCase().slice(0, 5), i === "data-" || i === "aria-" ? !0 : (n ? console.error("Received `%s` for a non-boolean attribute `%s`.\n\nIf you want to write it to the DOM, pass a string instead: %s=\"%s\" or %s={value.toString()}.", n, t, t, n, t) : console.error("Received `%s` for a non-boolean attribute `%s`.\n\nIf you want to write it to the DOM, pass a string instead: %s=\"%s\" or %s={value.toString()}.\n\nIf you used to conditionally omit it with %s={condition && value}, pass %s={condition ? value : undefined} instead.", n, t, t, n, t, t, t), Km[t] = !0);
				}
				case "function":
				case "symbol": return Km[t] = !0, !1;
				case "string": if (n === "false" || n === "true") {
					switch (t) {
						case "checked":
						case "selected":
						case "multiple":
						case "muted":
						case "allowFullScreen":
						case "async":
						case "autoPlay":
						case "controls":
						case "default":
						case "defer":
						case "disabled":
						case "disablePictureInPicture":
						case "disableRemotePlayback":
						case "formNoValidate":
						case "hidden":
						case "loop":
						case "noModule":
						case "noValidate":
						case "open":
						case "playsInline":
						case "readOnly":
						case "required":
						case "reversed":
						case "scoped":
						case "seamless":
						case "itemScope":
						case "inert": break;
						default: return !0;
					}
					console.error("Received the string `%s` for the boolean attribute `%s`. %s Did you mean %s={%s}?", n, t, n === "false" ? "The browser will interpret it as a truthy value." : "Although this works, it will not work as expected if you pass the string \"false\".", t, n), Km[t] = !0;
				}
			}
			return !0;
		}
		function un(e, t, n) {
			var r = [], i;
			for (i in t) ln(e, i, t[i], n) || r.push(i);
			t = r.map(function(e) {
				return "`" + e + "`";
			}).join(", "), r.length === 1 ? console.error("Invalid value for prop %s on <%s> tag. Either remove it from the element, or pass a string or number value to keep it in the DOM. For details, see https://react.dev/link/attribute-behavior ", t, e) : 1 < r.length && console.error("Invalid values for props %s on <%s> tag. Either remove them from the element, or pass a string or number value to keep them in the DOM. For details, see https://react.dev/link/attribute-behavior ", t, e);
		}
		function dn(e) {
			return Zm.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
		}
		function fn() {}
		function pn(e) {
			return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
		}
		function mn(e) {
			var t = tt(e);
			if (t && (e = t.stateNode)) {
				var n = e[Yp] || null;
				a: switch (e = t.stateNode, t.type) {
					case "input":
						if (xt(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
							for (n = e; n.parentNode;) n = n.parentNode;
							for (Ae(t, "name"), n = n.querySelectorAll("input[name=\"" + yt("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
								var r = n[t];
								if (r !== e && r.form === e.form) {
									var i = r[Yp] || null;
									if (!i) throw Error("ReactDOMInput: Mixing React and non-React radio inputs with the same `name` is not supported.");
									xt(r, i.value, i.defaultValue, i.defaultValue, i.checked, i.defaultChecked, i.type, i.name);
								}
							}
							for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && _t(r);
						}
						break a;
					case "textarea":
						kt(e, n.value, n.defaultValue);
						break a;
					case "select": t = n.value, t != null && Et(e, !!n.multiple, t, !1);
				}
			}
		}
		function hn(e, t, n) {
			if (th) return e(t, n);
			th = !0;
			try {
				return e(t);
			} finally {
				if (th = !1, ($m !== null || eh !== null) && (fl(), $m && (t = $m, e = eh, eh = $m = null, mn(t), e))) for (t = 0; t < e.length; t++) mn(e[t]);
			}
		}
		function gn(e, t) {
			var n = e.stateNode;
			if (n === null) return null;
			var r = n[Yp] || null;
			if (r === null) return null;
			n = r[t];
			a: switch (t) {
				case "onClick":
				case "onClickCapture":
				case "onDoubleClick":
				case "onDoubleClickCapture":
				case "onMouseDown":
				case "onMouseDownCapture":
				case "onMouseMove":
				case "onMouseMoveCapture":
				case "onMouseUp":
				case "onMouseUpCapture":
				case "onMouseEnter":
					(r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
					break a;
				default: e = !1;
			}
			if (e) return null;
			if (n && typeof n != "function") throw Error("Expected `" + t + "` listener to be a function, instead got a value of `" + typeof n + "` type.");
			return n;
		}
		function _n() {
			if (sh) return sh;
			var e, t = oh, n = t.length, r, i = "value" in ah ? ah.value : ah.textContent, a = i.length;
			for (e = 0; e < n && t[e] === i[e]; e++);
			var o = n - e;
			for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
			return sh = i.slice(e, 1 < r ? 1 - r : void 0);
		}
		function vn(e) {
			var t = e.keyCode;
			return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
		}
		function yn() {
			return !0;
		}
		function bn() {
			return !1;
		}
		function xn(e) {
			function t(t, n, r, i, a) {
				for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
				return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? yn : bn, this.isPropagationStopped = bn, this;
			}
			return R(t.prototype, {
				preventDefault: function() {
					this.defaultPrevented = !0;
					var e = this.nativeEvent;
					e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = yn);
				},
				stopPropagation: function() {
					var e = this.nativeEvent;
					e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = yn);
				},
				persist: function() {},
				isPersistent: yn
			}), t;
		}
		function Sn(e) {
			var t = this.nativeEvent;
			return t.getModifierState ? t.getModifierState(e) : (e = Th[e]) ? !!t[e] : !1;
		}
		function Cn() {
			return Sn;
		}
		function wn(e, t) {
			switch (e) {
				case "keyup": return Mh.indexOf(t.keyCode) !== -1;
				case "keydown": return t.keyCode !== Nh;
				case "keypress":
				case "mousedown":
				case "focusout": return !0;
				default: return !1;
			}
		}
		function Tn(e) {
			return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
		}
		function En(e, t) {
			switch (e) {
				case "compositionend": return Tn(t);
				case "keypress": return t.which === Rh ? (Bh = !0, zh) : null;
				case "textInput": return e = t.data, e === zh && Bh ? null : e;
				default: return null;
			}
		}
		function Dn(e, t) {
			if (Vh) return e === "compositionend" || !Ph && wn(e, t) ? (e = _n(), sh = oh = ah = null, Vh = !1, e) : null;
			switch (e) {
				case "paste": return null;
				case "keypress":
					if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
						if (t.char && 1 < t.char.length) return t.char;
						if (t.which) return String.fromCharCode(t.which);
					}
					return null;
				case "compositionend": return Lh && t.locale !== "ko" ? null : t.data;
				default: return null;
			}
		}
		function On(e) {
			var t = e && e.nodeName && e.nodeName.toLowerCase();
			return t === "input" ? !!Hh[e.type] : t === "textarea";
		}
		function kn(e) {
			if (!nh) return !1;
			e = "on" + e;
			var t = e in document;
			return t ||= (t = document.createElement("div"), t.setAttribute(e, "return;"), typeof t[e] == "function"), t;
		}
		function An(e, t, n, r) {
			$m ? eh ? eh.push(r) : eh = [r] : $m = r, t = _u(t, "onChange"), 0 < t.length && (n = new lh("onChange", "change", null, n, r), e.push({
				event: n,
				listeners: t
			}));
		}
		function jn(e) {
			du(e, 0);
		}
		function Mn(e) {
			if (_t(nt(e))) return e;
		}
		function Nn(e, t) {
			if (e === "change") return t;
		}
		function Pn() {
			Uh && (Uh.detachEvent("onpropertychange", Fn), Wh = Uh = null);
		}
		function Fn(e) {
			if (e.propertyName === "value" && Mn(Wh)) {
				var t = [];
				An(t, Wh, e, pn(e)), hn(jn, t);
			}
		}
		function In(e, t, n) {
			e === "focusin" ? (Pn(), Uh = t, Wh = n, Uh.attachEvent("onpropertychange", Fn)) : e === "focusout" && Pn();
		}
		function Ln(e) {
			if (e === "selectionchange" || e === "keyup" || e === "keydown") return Mn(Wh);
		}
		function Rn(e, t) {
			if (e === "click") return Mn(t);
		}
		function zn(e, t) {
			if (e === "input" || e === "change") return Mn(t);
		}
		function Bn(e, t) {
			return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
		}
		function Vn(e, t) {
			if (Kh(e, t)) return !0;
			if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
			var n = Object.keys(e), r = Object.keys(t);
			if (n.length !== r.length) return !1;
			for (r = 0; r < n.length; r++) {
				var i = n[r];
				if (!yp.call(t, i) || !Kh(e[i], t[i])) return !1;
			}
			return !0;
		}
		function Hn(e) {
			for (; e && e.firstChild;) e = e.firstChild;
			return e;
		}
		function Un(e, t) {
			var n = Hn(e);
			e = 0;
			for (var r; n;) {
				if (n.nodeType === 3) {
					if (r = e + n.textContent.length, e <= t && r >= t) return {
						node: n,
						offset: t - e
					};
					e = r;
				}
				a: {
					for (; n;) {
						if (n.nextSibling) {
							n = n.nextSibling;
							break a;
						}
						n = n.parentNode;
					}
					n = void 0;
				}
				n = Hn(n);
			}
		}
		function Wn(e, t) {
			return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Wn(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
		}
		function Gn(e) {
			e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
			for (var t = vt(e.document); t instanceof e.HTMLIFrameElement;) {
				try {
					var n = typeof t.contentWindow.location.href == "string";
				} catch {
					n = !1;
				}
				if (n) e = t.contentWindow;
				else break;
				t = vt(e.document);
			}
			return t;
		}
		function Kn(e) {
			var t = e && e.nodeName && e.nodeName.toLowerCase();
			return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
		}
		function qn(e, t, n) {
			var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
			Zh || Jh == null || Jh !== vt(r) || (r = Jh, "selectionStart" in r && Kn(r) ? r = {
				start: r.selectionStart,
				end: r.selectionEnd
			} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
				anchorNode: r.anchorNode,
				anchorOffset: r.anchorOffset,
				focusNode: r.focusNode,
				focusOffset: r.focusOffset
			}), Xh && Vn(Xh, r) || (Xh = r, r = _u(Yh, "onSelect"), 0 < r.length && (t = new lh("onSelect", "select", null, t, n), e.push({
				event: t,
				listeners: r
			}), t.target = Jh)));
		}
		function Jn(e, t) {
			var n = {};
			return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
		}
		function Yn(e) {
			if ($h[e]) return $h[e];
			if (!Qh[e]) return e;
			var t = Qh[e], n;
			for (n in t) if (t.hasOwnProperty(n) && n in eg) return $h[e] = t[n];
			return e;
		}
		function Xn(e, t) {
			cg.set(e, t), at(t, [e]);
		}
		function Zn(e) {
			for (var t = gg, n = 0; n < e.length; n++) {
				var r = e[n];
				if (typeof r == "object" && r) if (Xf(r) && r.length === 2 && typeof r[0] == "string") {
					if (t !== gg && t !== yg) return _g;
					t = yg;
				} else return _g;
				else {
					if (typeof r == "function" || typeof r == "string" && 50 < r.length || t !== gg && t !== vg) return _g;
					t = vg;
				}
			}
			return t;
		}
		function Qn(e, t, n, r) {
			for (var i in e) yp.call(e, i) && i[0] !== "_" && $n(i, e[i], t, n, r);
		}
		function $n(e, t, n, r, i) {
			switch (typeof t) {
				case "object": if (t === null) {
					t = "null";
					break;
				} else {
					if (t.$$typeof === Pf) {
						var a = se(t.type) || "…", o = t.key;
						t = t.props;
						var s = Object.keys(t), c = s.length;
						if (o == null && c === 0) {
							t = "<" + a + " />";
							break;
						}
						if (3 > r || c === 1 && s[0] === "children" && o == null) {
							t = "<" + a + " … />";
							break;
						}
						for (var l in n.push([i + "\xA0\xA0".repeat(r) + e, "<" + a]), o !== null && $n("key", o, n, r + 1, i), e = !1, t) l === "children" ? t.children != null && (!Xf(t.children) || 0 < t.children.length) && (e = !0) : yp.call(t, l) && l[0] !== "_" && $n(l, t[l], n, r + 1, i);
						n.push(["", e ? ">…</" + a + ">" : "/>"]);
						return;
					}
					if (a = Object.prototype.toString.call(t), a = a.slice(8, a.length - 1), a === "Array") {
						if (l = Zn(t), l === vg || l === gg) {
							t = JSON.stringify(t);
							break;
						} else if (l === yg) {
							for (n.push([i + "\xA0\xA0".repeat(r) + e, ""]), e = 0; e < t.length; e++) a = t[e], $n(a[0], a[1], n, r + 1, i);
							return;
						}
					}
					if (a === "Promise") {
						if (t.status === "fulfilled") {
							if (a = n.length, $n(e, t.value, n, r, i), n.length > a) {
								n = n[a], n[1] = "Promise<" + (n[1] || "Object") + ">";
								return;
							}
						} else if (t.status === "rejected" && (a = n.length, $n(e, t.reason, n, r, i), n.length > a)) {
							n = n[a], n[1] = "Rejected Promise<" + n[1] + ">";
							return;
						}
						n.push(["\xA0\xA0".repeat(r) + e, "Promise"]);
						return;
					}
					a === "Object" && (l = Object.getPrototypeOf(t)) && typeof l.constructor == "function" && (a = l.constructor.name), n.push([i + "\xA0\xA0".repeat(r) + e, a === "Object" ? 3 > r ? "" : "…" : a]), 3 > r && Qn(t, n, r + 1, i);
					return;
				}
				case "function":
					t = t.name === "" ? "() => {}" : t.name + "() {}";
					break;
				case "string":
					t = t === hg ? "…" : JSON.stringify(t);
					break;
				case "undefined":
					t = "undefined";
					break;
				case "boolean":
					t = t ? "true" : "false";
					break;
				default: t = String(t);
			}
			n.push([i + "\xA0\xA0".repeat(r) + e, t]);
		}
		function er(e, t, n, r) {
			var i = !0;
			for (o in e) o in t || (n.push([bg + "\xA0\xA0".repeat(r) + o, "…"]), i = !1);
			for (var a in t) if (a in e) {
				var o = e[a], s = t[a];
				if (o !== s) {
					if (r === 0 && a === "children") i = "\xA0\xA0".repeat(r) + a, n.push([bg + i, "…"], [xg + i, "…"]);
					else {
						if (!(3 <= r)) {
							if (typeof o == "object" && typeof s == "object" && o !== null && s !== null && o.$$typeof === s.$$typeof) if (s.$$typeof === Pf) {
								if (o.type === s.type && o.key === s.key) {
									o = se(s.type) || "…", i = "\xA0\xA0".repeat(r) + a, o = "<" + o + " … />", n.push([bg + i, o], [xg + i, o]), i = !1;
									continue;
								}
							} else {
								var c = Object.prototype.toString.call(o), l = Object.prototype.toString.call(s);
								if (c === l && (l === "[object Object]" || l === "[object Array]")) {
									c = [Sg + "\xA0\xA0".repeat(r) + a, l === "[object Array]" ? "Array" : ""], n.push(c), l = n.length, er(o, s, n, r + 1) ? l === n.length && (c[1] = "Referentially unequal but deeply equal objects. Consider memoization.") : i = !1;
									continue;
								}
							}
							else if (typeof o == "function" && typeof s == "function" && o.name === s.name && o.length === s.length && (c = Function.prototype.toString.call(o), l = Function.prototype.toString.call(s), c === l)) {
								o = s.name === "" ? "() => {}" : s.name + "() {}", n.push([Sg + "\xA0\xA0".repeat(r) + a, o + " Referentially unequal function closure. Consider memoization."]);
								continue;
							}
						}
						$n(a, o, n, r, bg), $n(a, s, n, r, xg);
					}
					i = !1;
				}
			} else n.push([xg + "\xA0\xA0".repeat(r) + a, "…"]), i = !1;
			return i;
		}
		function tr(e) {
			H = e & 63 ? "Blocking" : e & 64 ? "Gesture" : e & 4194176 ? "Transition" : e & 62914560 ? "Suspense" : e & 2080374784 ? "Idle" : "Other";
		}
		function nr(e, t, n, r) {
			Cg && (Dg.start = t, Dg.end = n, Eg.color = "warning", Eg.tooltipText = r, Eg.properties = null, (e = e._debugTask) ? e.run(performance.measure.bind(performance, r, Dg)) : performance.measure(r, Dg));
		}
		function rr(e, t, n) {
			nr(e, t, n, "Reconnect");
		}
		function ir(e, t, n, r, i) {
			var a = S(e);
			if (a !== null && Cg) {
				var o = e.alternate, s = e.actualDuration;
				if (o === null || o.child !== e.child) for (var c = e.child; c !== null; c = c.sibling) s -= c.actualDuration;
				r = .5 > s ? r ? "tertiary-light" : "primary-light" : 10 > s ? r ? "tertiary" : "primary" : 100 > s ? r ? "tertiary-dark" : "primary-dark" : "error";
				var l = e.memoizedProps;
				s = e._debugTask, l !== null && o !== null && o.memoizedProps !== l ? (c = [Og], l = er(o.memoizedProps, l, c, 0), 1 < c.length && (l && !Tg && (o.lanes & i) === 0 && 100 < e.actualDuration ? (Tg = !0, c[0] = Ag, Eg.color = "warning", Eg.tooltipText = kg) : (Eg.color = r, Eg.tooltipText = a), Eg.properties = c, Dg.start = t, Dg.end = n, s == null ? performance.measure("​" + a, Dg) : s.run(performance.measure.bind(performance, "​" + a, Dg)))) : s == null ? console.timeStamp(a, t, n, wg, void 0, r) : s.run(console.timeStamp.bind(console, a, t, n, wg, void 0, r));
			}
		}
		function ar(e, t, n, r) {
			if (Cg) {
				var i = S(e);
				if (i !== null) {
					for (var a = null, o = [], s = 0; s < r.length; s++) {
						var c = r[s];
						a == null && c.source !== null && (a = c.source._debugTask), c = c.value, o.push(["Error", typeof c == "object" && c && typeof c.message == "string" ? String(c.message) : String(c)]);
					}
					e.key !== null && $n("key", e.key, o, 0, ""), e.memoizedProps !== null && Qn(e.memoizedProps, o, 0, ""), a ??= e._debugTask, e = {
						start: t,
						end: n,
						detail: { devtools: {
							color: "error",
							track: wg,
							tooltipText: e.tag === 13 ? "Hydration failed" : "Error boundary caught an error",
							properties: o
						} }
					}, a ? a.run(performance.measure.bind(performance, "​" + i, e)) : performance.measure("​" + i, e);
				}
			}
		}
		function or(e, t, n, r, i) {
			if (i !== null) {
				if (Cg) {
					var a = S(e);
					if (a !== null) {
						r = [];
						for (var o = 0; o < i.length; o++) {
							var s = i[o].value;
							r.push(["Error", typeof s == "object" && s && typeof s.message == "string" ? String(s.message) : String(s)]);
						}
						e.key !== null && $n("key", e.key, r, 0, ""), e.memoizedProps !== null && Qn(e.memoizedProps, r, 0, ""), t = {
							start: t,
							end: n,
							detail: { devtools: {
								color: "error",
								track: wg,
								tooltipText: "A lifecycle or effect errored",
								properties: r
							} }
						}, (e = e._debugTask) ? e.run(performance.measure.bind(performance, "​" + a, t)) : performance.measure("​" + a, t);
					}
				}
			} else a = S(e), a !== null && Cg && (i = 1 > r ? "secondary-light" : 100 > r ? "secondary" : 500 > r ? "secondary-dark" : "error", (e = e._debugTask) ? e.run(console.timeStamp.bind(console, a, t, n, wg, void 0, i)) : console.timeStamp(a, t, n, wg, void 0, i));
		}
		function sr(e, t, n, r) {
			if (Cg && !(t <= e)) {
				var i = (n & 738197653) === n ? "tertiary-dark" : "primary-dark";
				n = (n & 536870912) === n ? "Prepared" : (n & 201326741) === n ? "Hydrated" : "Render", r ? r.run(console.timeStamp.bind(console, n, e, t, H, V, i)) : console.timeStamp(n, e, t, H, V, i);
			}
		}
		function cr(e, t, n, r) {
			!Cg || t <= e || (n = (n & 738197653) === n ? "tertiary-dark" : "primary-dark", r ? r.run(console.timeStamp.bind(console, "Prewarm", e, t, H, V, n)) : console.timeStamp("Prewarm", e, t, H, V, n));
		}
		function lr(e, t, n, r) {
			!Cg || t <= e || (n = (n & 738197653) === n ? "tertiary-dark" : "primary-dark", r ? r.run(console.timeStamp.bind(console, "Suspended", e, t, H, V, n)) : console.timeStamp("Suspended", e, t, H, V, n));
		}
		function ur(e, t, n, r, i, a) {
			if (Cg && !(t <= e)) {
				n = [];
				for (var o = 0; o < r.length; o++) {
					var s = r[o].value;
					n.push(["Recoverable Error", typeof s == "object" && s && typeof s.message == "string" ? String(s.message) : String(s)]);
				}
				e = {
					start: e,
					end: t,
					detail: { devtools: {
						color: "primary-dark",
						track: H,
						trackGroup: V,
						tooltipText: i ? "Hydration Failed" : "Recovered after Error",
						properties: n
					} }
				}, a ? a.run(performance.measure.bind(performance, "Recovered", e)) : performance.measure("Recovered", e);
			}
		}
		function dr(e, t, n, r) {
			!Cg || t <= e || (r ? r.run(console.timeStamp.bind(console, "Errored", e, t, H, V, "error")) : console.timeStamp("Errored", e, t, H, V, "error"));
		}
		function fr(e, t, n, r) {
			!Cg || t <= e || (r ? r.run(console.timeStamp.bind(console, n, e, t, H, V, "secondary-light")) : console.timeStamp(n, e, t, H, V, "secondary-light"));
		}
		function pr(e, t, n, r, i) {
			if (Cg && !(t <= e)) {
				for (var a = [], o = 0; o < n.length; o++) {
					var s = n[o].value;
					a.push(["Error", typeof s == "object" && s && typeof s.message == "string" ? String(s.message) : String(s)]);
				}
				e = {
					start: e,
					end: t,
					detail: { devtools: {
						color: "error",
						track: H,
						trackGroup: V,
						tooltipText: r ? "Remaining Effects Errored" : "Commit Errored",
						properties: a
					} }
				}, i ? i.run(performance.measure.bind(performance, "Errored", e)) : performance.measure("Errored", e);
			}
		}
		function mr(e, t, n) {
			!Cg || t <= e || (n ? n.run(console.timeStamp.bind(console, "Animating", e, t, H, V, "secondary-dark")) : console.timeStamp("Animating", e, t, H, V, "secondary-dark"));
		}
		function hr() {
			for (var e = Pg, t = Fg = Pg = 0; t < e;) {
				var n = Ng[t];
				Ng[t++] = null;
				var r = Ng[t];
				Ng[t++] = null;
				var i = Ng[t];
				Ng[t++] = null;
				var a = Ng[t];
				if (Ng[t++] = null, r !== null && i !== null) {
					var o = r.pending;
					o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
				}
				a !== 0 && yr(n, i, a);
			}
		}
		function gr(e, t, n, r) {
			Ng[Pg++] = e, Ng[Pg++] = t, Ng[Pg++] = n, Ng[Pg++] = r, Fg |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
		}
		function _r(e, t, n, r) {
			return gr(e, t, n, r), br(e);
		}
		function vr(e, t) {
			return gr(e, null, null, t), br(e);
		}
		function yr(e, t, n) {
			e.lanes |= n;
			var r = e.alternate;
			r !== null && (r.lanes |= n);
			for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & jg || (i = !0)), e = a, a = a.return;
			return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - Lp(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
		}
		function br(e) {
			if (qx > Kx) throw Qx = qx = 0, $x = Jx = null, Error("Maximum update depth exceeded. This can happen when a component repeatedly calls setState inside componentWillUpdate or componentDidUpdate. React limits the number of nested updates to prevent infinite loops.");
			Qx > Zx && (Qx = 0, $x = null, console.error("Maximum update depth exceeded. This can happen when a component calls setState inside useEffect, but useEffect either doesn't have a dependency array, or one of the dependencies changes on every render.")), e.alternate === null && e.flags & 4098 && Xl(e);
			for (var t = e, n = t.return; n !== null;) t.alternate === null && t.flags & 4098 && Xl(e), t = n, n = t.return;
			return t.tag === 3 ? t.stateNode : null;
		}
		function xr(e) {
			if (Lg === null) return e;
			var t = Lg(e);
			return t === void 0 ? e : t.current;
		}
		function Sr(e) {
			if (Lg === null) return e;
			var t = Lg(e);
			return t === void 0 ? e != null && typeof e.render == "function" && (t = xr(e.render), e.render !== t) ? (t = {
				$$typeof: Vf,
				render: t
			}, e.displayName !== void 0 && (t.displayName = e.displayName), t) : e : t.current;
		}
		function Cr(e, t) {
			if (Lg === null) return !1;
			var n = e.elementType;
			t = t.type;
			var r = !1, i = typeof t == "object" && t ? t.$$typeof : null;
			switch (e.tag) {
				case 1:
					typeof t == "function" && (r = !0);
					break;
				case 0:
					(typeof t == "function" || i === Gf) && (r = !0);
					break;
				case 11:
					(i === Vf || i === Gf) && (r = !0);
					break;
				case 14:
				case 15:
					(i === Wf || i === Gf) && (r = !0);
					break;
				default: return !1;
			}
			return !!(r && (e = Lg(n), e !== void 0 && e === Lg(t)));
		}
		function wr(e) {
			Lg !== null && typeof WeakSet == "function" && (Rg === null && (Rg = /* @__PURE__ */ new WeakSet()), Rg.add(e));
		}
		function Tr(e, t, n) {
			do {
				var r = e, i = r.alternate, a = r.child, o = r.sibling, s = r.tag;
				r = r.type;
				var c = null;
				switch (s) {
					case 0:
					case 15:
					case 1:
						c = r;
						break;
					case 11: c = r.render;
				}
				if (Lg === null) throw Error("Expected resolveFamily to be set during hot reload.");
				var l = !1;
				if (r = !1, c !== null && (c = Lg(c), c !== void 0 && (n.has(c) ? r = !0 : t.has(c) && (s === 1 ? r = !0 : l = !0))), Rg !== null && (Rg.has(e) || i !== null && Rg.has(i)) && (r = !0), r && (e._debugNeedsRemount = !0), (r || l) && (i = vr(e, 2), i !== null && sl(i, e, 2)), a === null || r || Tr(a, t, n), o === null) break;
				e = o;
			} while (1);
		}
		function Er(e, t, n, r) {
			this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null, this.actualDuration = -0, this.actualStartTime = -1.1, this.treeBaseDuration = this.selfBaseDuration = -0, this._debugTask = this._debugStack = this._debugOwner = this._debugInfo = null, this._debugNeedsRemount = !1, this._debugHookTypes = null, Ug || typeof Object.preventExtensions != "function" || Object.preventExtensions(this);
		}
		function Dr(e) {
			return e = e.prototype, !(!e || !e.isReactComponent);
		}
		function Or(e, t) {
			var n = e.alternate;
			switch (n === null ? (n = h(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n._debugOwner = e._debugOwner, n._debugStack = e._debugStack, n._debugTask = e._debugTask, n._debugHookTypes = e._debugHookTypes, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null, n.actualDuration = -0, n.actualStartTime = -1.1), n.flags = e.flags & 65011712, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
				lanes: t.lanes,
				firstContext: t.firstContext,
				_debugThenableState: t._debugThenableState
			}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n.selfBaseDuration = e.selfBaseDuration, n.treeBaseDuration = e.treeBaseDuration, n._debugInfo = e._debugInfo, n._debugNeedsRemount = e._debugNeedsRemount, n.tag) {
				case 0:
				case 15:
					n.type = xr(e.type);
					break;
				case 1:
					n.type = xr(e.type);
					break;
				case 11: n.type = Sr(e.type);
			}
			return n;
		}
		function kr(e, t) {
			e.flags &= 65011714;
			var n = e.alternate;
			return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null, e.selfBaseDuration = 0, e.treeBaseDuration = 0) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
				lanes: t.lanes,
				firstContext: t.firstContext,
				_debugThenableState: t._debugThenableState
			}, e.selfBaseDuration = n.selfBaseDuration, e.treeBaseDuration = n.treeBaseDuration), e;
		}
		function Ar(e, t, n, r, i, a) {
			var o = 0, s = e;
			if (typeof e == "function") Dr(e) && (o = 1), s = xr(s);
			else if (typeof e == "string") o = C(), o = qd(e, n, o) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
			else a: switch (e) {
				case Kf: return t = h(31, n, t, i), t.elementType = Kf, t.lanes = a, t;
				case If: return Mr(n.children, i, a, t);
				case Lf:
					o = 8, i |= Bg, i |= Vg;
					break;
				case Rf: return e = n, r = i, typeof e.id != "string" && console.error("Profiler must specify an \"id\" of type `string` as a prop. Received the type `%s` instead.", typeof e.id), t = h(12, e, t, r | W), t.elementType = Rf, t.lanes = a, t.stateNode = {
					effectDuration: 0,
					passiveEffectDuration: 0
				}, t;
				case Hf: return t = h(13, n, t, i), t.elementType = Hf, t.lanes = a, t;
				case Uf: return t = h(19, n, t, i), t.elementType = Uf, t.lanes = a, t;
				default:
					if (typeof e == "object" && e) switch (e.$$typeof) {
						case Bf:
							o = 10;
							break a;
						case zf:
							o = 9;
							break a;
						case Vf:
							o = 11, s = Sr(s);
							break a;
						case Wf:
							o = 14;
							break a;
						case Gf:
							o = 16, s = null;
							break a;
					}
					s = "", (e === void 0 || typeof e == "object" && e && Object.keys(e).length === 0) && (s += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports."), e === null ? n = "null" : Xf(e) ? n = "array" : e !== void 0 && e.$$typeof === Pf ? (n = "<" + (se(e.type) || "Unknown") + " />", s = " Did you accidentally export a JSX literal instead of a component?") : n = typeof e, (o = r ? ce(r) : null) && (s += "\n\nCheck the render method of `" + o + "`."), o = 29, n = Error("Element type is invalid: expected a string (for built-in components) or a class/function (for composite components) but got: " + (n + "." + s)), s = null;
			}
			return t = h(o, n, t, i), t.elementType = e, t.type = s, t.lanes = a, t._debugOwner = r, t;
		}
		function jr(e, t, n) {
			return t = Ar(e.type, e.key, e.props, e._owner, t, n), t._debugOwner = e._owner, t._debugStack = e._debugStack, t._debugTask = e._debugTask, t;
		}
		function Mr(e, t, n, r) {
			return e = h(7, e, r, t), e.lanes = n, e;
		}
		function Nr(e, t, n) {
			return e = h(6, e, null, t), e.lanes = n, e;
		}
		function Pr(e) {
			var t = h(18, null, null, U);
			return t.stateNode = e, t;
		}
		function Fr(e, t, n) {
			return t = h(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
				containerInfo: e.containerInfo,
				pendingChildren: null,
				implementation: e.implementation
			}, t;
		}
		function Ir(e, t) {
			if (typeof e == "object" && e) {
				var n = Wg.get(e);
				return n === void 0 ? (t = {
					value: e,
					source: t,
					stack: Se(t)
				}, Wg.set(e, t), t) : n;
			}
			return {
				value: e,
				source: t,
				stack: Se(t)
			};
		}
		function Lr(e, t) {
			Ur(), Gg[Kg++] = Jg, Gg[Kg++] = qg, qg = e, Jg = t;
		}
		function Rr(e, t, n) {
			Ur(), Yg[Xg++] = Qg, Yg[Xg++] = $g, Yg[Xg++] = Zg, Zg = e;
			var r = Qg;
			e = $g;
			var i = 32 - Lp(r) - 1;
			r &= ~(1 << i), n += 1;
			var a = 32 - Lp(t) + i;
			if (30 < a) {
				var o = i - i % 5;
				a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, Qg = 1 << 32 - Lp(t) + i | n << i | r, $g = a + e;
			} else Qg = 1 << a | n << i | r, $g = e;
		}
		function zr(e) {
			Ur(), e.return !== null && (Lr(e, 1), Rr(e, 1, 0));
		}
		function Br(e) {
			for (; e === qg;) qg = Gg[--Kg], Gg[Kg] = null, Jg = Gg[--Kg], Gg[Kg] = null;
			for (; e === Zg;) Zg = Yg[--Xg], Yg[Xg] = null, $g = Yg[--Xg], Yg[Xg] = null, Qg = Yg[--Xg], Yg[Xg] = null;
		}
		function Vr() {
			return Ur(), Zg === null ? null : {
				id: Qg,
				overflow: $g
			};
		}
		function Hr(e, t) {
			Ur(), Yg[Xg++] = Qg, Yg[Xg++] = $g, Yg[Xg++] = Zg, Qg = t.id, $g = t.overflow, Zg = e;
		}
		function Ur() {
			G || console.error("Expected to be hydrating. This is a bug in React. Please file an issue.");
		}
		function Wr(e, t) {
			if (e.return === null) {
				if (r_ === null) r_ = {
					fiber: e,
					children: [],
					serverProps: void 0,
					serverTail: [],
					distanceFromLeaf: t
				};
				else {
					if (r_.fiber !== e) throw Error("Saw multiple hydration diff roots in a pass. This is a bug in React.");
					r_.distanceFromLeaf > t && (r_.distanceFromLeaf = t);
				}
				return r_;
			}
			var n = Wr(e.return, t + 1).children;
			return 0 < n.length && n[n.length - 1].fiber === e ? (n = n[n.length - 1], n.distanceFromLeaf > t && (n.distanceFromLeaf = t), n) : (t = {
				fiber: e,
				children: [],
				serverProps: void 0,
				serverTail: [],
				distanceFromLeaf: t
			}, n.push(t), t);
		}
		function Gr() {
			G && console.error("We should not be hydrating here. This is a bug in React. Please file a bug.");
		}
		function Kr(e, t) {
			n_ || (e = Wr(e, 0), e.serverProps = null, t !== null && (t = Sd(t), e.serverTail.push(t)));
		}
		function qr(e) {
			var t = 1 < arguments.length && arguments[1] !== void 0 && arguments[1], n = "", r = r_;
			throw r !== null && (r_ = null, n = Kt(r)), $r(Ir(Error("Hydration failed because the server rendered " + (t ? "text" : "HTML") + " didn't match the client. As a result this tree will be regenerated on the client. This can happen if a SSR-ed Client Component used:\n\n- A server/client branch `if (typeof window !== 'undefined')`.\n- Variable input such as `Date.now()` or `Math.random()` which changes each time it's called.\n- Date formatting in a user's locale which doesn't match the server.\n- External changing data without sending a snapshot of it along with the HTML.\n- Invalid HTML tag nesting.\n\nIt can also happen if the client has a browser extension installed which messes with the HTML before React loaded.\n\nhttps://react.dev/link/hydration-mismatch" + n), e)), o_;
		}
		function Jr(e) {
			var t = e.stateNode, n = e.type, r = e.memoizedProps;
			switch (t[Jp] = e, t[Yp] = r, bu(n, r), n) {
				case "dialog":
					I("cancel", t), I("close", t);
					break;
				case "iframe":
				case "object":
				case "embed":
					I("load", t);
					break;
				case "video":
				case "audio":
					for (n = 0; n < pS.length; n++) I(pS[n], t);
					break;
				case "source":
					I("error", t);
					break;
				case "img":
				case "image":
				case "link":
					I("error", t), I("load", t);
					break;
				case "details":
					I("toggle", t);
					break;
				case "input":
					st("input", r), I("invalid", t), bt(t, r), St(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
					break;
				case "option":
					wt(t, r);
					break;
				case "select":
					st("select", r), I("invalid", t), Dt(t, r);
					break;
				case "textarea": st("textarea", r), I("invalid", t), Ot(t, r), At(t, r.value, r.defaultValue, r.children);
			}
			n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || Eu(t.textContent, n) ? (r.popover != null && (I("beforetoggle", t), I("toggle", t)), r.onScroll != null && I("scroll", t), r.onScrollEnd != null && I("scrollend", t), r.onClick != null && (t.onclick = fn), t = !0) : t = !1, t || qr(e, !0);
		}
		function Yr(e) {
			for (e_ = e.return; e_;) switch (e_.tag) {
				case 5:
				case 31:
				case 13:
					a_ = !1;
					return;
				case 27:
				case 3:
					a_ = !0;
					return;
				default: e_ = e_.return;
			}
		}
		function Xr(e) {
			if (e !== e_) return !1;
			if (!G) return Yr(e), G = !0, !1;
			var t = e.tag, n;
			if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || Ku(e.type, e.memoizedProps)), n = !n), n && t_) {
				for (n = t_; n;) {
					var r = Wr(e, 0), i = Sd(n);
					r.serverTail.push(i), n = i.type === "Suspense" ? wd(n) : xd(n.nextSibling);
				}
				qr(e);
			}
			if (Yr(e), t === 13) {
				if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error("Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue.");
				t_ = wd(e);
			} else if (t === 31) {
				if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error("Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue.");
				t_ = wd(e);
			} else t === 27 ? (t = t_, rd(e.type) ? (e = rC, rC = null, t_ = e) : t_ = t) : t_ = e_ ? xd(e.stateNode.nextSibling) : null;
			return !0;
		}
		function Zr() {
			t_ = e_ = null, n_ = G = !1;
		}
		function Qr() {
			var e = i_;
			return e !== null && (hx === null ? hx = e : hx.push.apply(hx, e), i_ = null), e;
		}
		function $r(e) {
			i_ === null ? i_ = [e] : i_.push(e);
		}
		function ei() {
			var e = r_;
			if (e !== null) {
				r_ = null;
				for (var t = Kt(e); 0 < e.children.length;) e = e.children[0];
				E(e.fiber, function() {
					console.error("A tree hydrated but some attributes of the server rendered HTML didn't match the client properties. This won't be patched up. This can happen if a SSR-ed Client Component used:\n\n- A server/client branch `if (typeof window !== 'undefined')`.\n- Variable input such as `Date.now()` or `Math.random()` which changes each time it's called.\n- Date formatting in a user's locale which doesn't match the server.\n- External changing data without sending a snapshot of it along with the HTML.\n- Invalid HTML tag nesting.\n\nIt can also happen if the client has a browser extension installed which messes with the HTML before React loaded.\n\n%s%s", "https://react.dev/link/hydration-mismatch", t);
				});
			}
		}
		function ti() {
			d_ = u_ = null, f_ = !1;
		}
		function ni(e, t, n) {
			de(s_, t._currentValue, e), t._currentValue = n, de(c_, t._currentRenderer, e), t._currentRenderer !== void 0 && t._currentRenderer !== null && t._currentRenderer !== l_ && console.error("Detected multiple renderers concurrently rendering the same context provider. This is currently unsupported."), t._currentRenderer = l_;
		}
		function ri(e, t) {
			e._currentValue = s_.current;
			var n = c_.current;
			ue(c_, t), e._currentRenderer = n, ue(s_, t);
		}
		function ii(e, t, n) {
			for (; e !== null;) {
				var r = e.alternate;
				if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
				e = e.return;
			}
			e !== n && console.error("Expected to find the propagation root when scheduling context work. This error is likely caused by a bug in React. Please file an issue.");
		}
		function ai(e, t, n, r) {
			var i = e.child;
			for (i !== null && (i.return = e); i !== null;) {
				var a = i.dependencies;
				if (a !== null) {
					var o = i.child;
					a = a.firstContext;
					a: for (; a !== null;) {
						var s = a;
						a = i;
						for (var c = 0; c < t.length; c++) if (s.context === t[c]) {
							a.lanes |= n, s = a.alternate, s !== null && (s.lanes |= n), ii(a.return, n, e), r || (o = null);
							break a;
						}
						a = s.next;
					}
				} else if (i.tag === 18) {
					if (o = i.return, o === null) throw Error("We just came from a parent so we must have had a parent. This is a bug in React.");
					o.lanes |= n, a = o.alternate, a !== null && (a.lanes |= n), ii(o, n, e), o = null;
				} else o = i.child;
				if (o !== null) o.return = i;
				else for (o = i; o !== null;) {
					if (o === e) {
						o = null;
						break;
					}
					if (i = o.sibling, i !== null) {
						i.return = o.return, o = i;
						break;
					}
					o = o.return;
				}
				i = o;
			}
		}
		function oi(e, t, n, r) {
			e = null;
			for (var i = t, a = !1; i !== null;) {
				if (!a) {
					if (i.flags & 524288) a = !0;
					else if (i.flags & 262144) break;
				}
				if (i.tag === 10) {
					var o = i.alternate;
					if (o === null) throw Error("Should have a current fiber. This is a bug in React.");
					if (o = o.memoizedProps, o !== null) {
						var s = i.type;
						Kh(i.pendingProps.value, o.value) || (e === null ? e = [s] : e.push(s));
					}
				} else if (i === ip.current) {
					if (o = i.alternate, o === null) throw Error("Should have a current fiber. This is a bug in React.");
					o.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e === null ? e = [xC] : e.push(xC));
				}
				i = i.return;
			}
			e !== null && ai(t, e, n, r), t.flags |= 262144;
		}
		function si(e) {
			for (e = e.firstContext; e !== null;) {
				if (!Kh(e.context._currentValue, e.memoizedValue)) return !0;
				e = e.next;
			}
			return !1;
		}
		function ci(e) {
			u_ = e, d_ = null, e = e.dependencies, e !== null && (e.firstContext = null);
		}
		function D(e) {
			return f_ && console.error("Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo()."), ui(u_, e);
		}
		function li(e, t) {
			return u_ === null && ci(e), ui(e, t);
		}
		function ui(e, t) {
			var n = t._currentValue;
			if (t = {
				context: t,
				memoizedValue: n,
				next: null
			}, d_ === null) {
				if (e === null) throw Error("Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo().");
				d_ = t, e.dependencies = {
					lanes: 0,
					firstContext: t,
					_debugThenableState: null
				}, e.flags |= 524288;
			} else d_ = d_.next = t;
			return n;
		}
		function di() {
			return {
				controller: new p_(),
				data: /* @__PURE__ */ new Map(),
				refCount: 0
			};
		}
		function fi(e) {
			e.controller.signal.aborted && console.warn("A cache instance was retained after it was already freed. This likely indicates a bug in React."), e.refCount++;
		}
		function pi(e) {
			e.refCount--, 0 > e.refCount && console.warn("A cache instance was released after it was already freed. This likely indicates a bug in React."), e.refCount === 0 && m_(h_, function() {
				e.controller.abort();
			});
		}
		function mi(e, t, n) {
			e & 127 ? 0 > j_ && (j_ = __(), M_ = v_(t), P_ = t, n != null && (F_ = S(n)), (Z & (Ib | Lb)) !== Fb && (k_ = !0, N_ = y_), e = Yu(), t = Ju(), e !== R_ || t !== L_ ? R_ = -1.1 : t !== null && (N_ = y_), I_ = e, L_ = t) : e & 4194048 && 0 > H_ && (H_ = __(), W_ = v_(t), G_ = t, n != null && (K_ = S(n)), 0 > V_) && (e = Yu(), t = Ju(), (e !== Y_ || t !== J_) && (Y_ = -1.1), q_ = e, J_ = t);
		}
		function hi(e) {
			if (0 > j_) {
				j_ = __(), M_ = e._debugTask == null ? null : e._debugTask, (Z & (Ib | Lb)) !== Fb && (N_ = y_);
				var t = Yu(), n = Ju();
				t !== R_ || n !== L_ ? R_ = -1.1 : n !== null && (N_ = y_), I_ = t, L_ = n;
			}
			0 > H_ && (H_ = __(), W_ = e._debugTask == null ? null : e._debugTask, 0 > V_) && (e = Yu(), t = Ju(), (e !== Y_ || t !== J_) && (Y_ = -1.1), q_ = e, J_ = t);
		}
		function gi() {
			var e = E_;
			return E_ = 0, e;
		}
		function _i(e) {
			var t = E_;
			return E_ = e, t;
		}
		function vi(e) {
			var t = E_;
			return E_ += e, t;
		}
		function yi() {
			q = K = -1.1;
		}
		function bi() {
			var e = K;
			return K = -1.1, e;
		}
		function xi(e) {
			0 <= e && (K = e);
		}
		function Si() {
			var e = D_;
			return D_ = -0, e;
		}
		function Ci(e) {
			0 <= e && (D_ = e);
		}
		function wi() {
			var e = O_;
			return O_ = null, e;
		}
		function Ti() {
			var e = k_;
			return k_ = !1, e;
		}
		function Ei(e) {
			T_ = __(), 0 > e.actualStartTime && (e.actualStartTime = T_);
		}
		function Di(e) {
			if (0 <= T_) {
				var t = __() - T_;
				e.actualDuration += t, e.selfBaseDuration = t, T_ = -1;
			}
		}
		function Oi(e) {
			if (0 <= T_) {
				var t = __() - T_;
				e.actualDuration += t, T_ = -1;
			}
		}
		function ki() {
			if (0 <= T_) {
				var e = __(), t = e - T_;
				T_ = -1, E_ += t, D_ += t, q = e;
			}
		}
		function Ai(e) {
			O_ === null && (O_ = []), O_.push(e), w_ === null && (w_ = []), w_.push(e);
		}
		function ji() {
			T_ = __(), 0 > K && (K = T_);
		}
		function Mi(e) {
			for (var t = e.child; t;) e.actualDuration += t.actualDuration, t = t.sibling;
		}
		function Ni(e, t) {
			if (av === null) {
				var n = av = [];
				ov = 0, sv = ou(), cv = {
					status: "pending",
					value: void 0,
					then: function(e) {
						n.push(e);
					}
				};
			}
			return ov++, t.then(Pi, Pi), t;
		}
		function Pi() {
			if (--ov === 0 && (-1 < H_ || (V_ = -1.1), av !== null)) {
				cv !== null && (cv.status = "fulfilled");
				var e = av;
				av = null, sv = 0, cv = null;
				for (var t = 0; t < e.length; t++) (0, e[t])();
			}
		}
		function Fi(e, t) {
			var n = [], r = {
				status: "pending",
				value: null,
				reason: null,
				then: function(e) {
					n.push(e);
				}
			};
			return e.then(function() {
				r.status = "fulfilled", r.value = t;
				for (var e = 0; e < n.length; e++) (0, n[e])(t);
			}, function(e) {
				for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
			}), r;
		}
		function Ii() {
			var e = uv.current;
			return e === null ? Gb.pooledCache : e;
		}
		function Li(e, t) {
			t === null ? de(uv, uv.current, e) : de(uv, t.pool, e);
		}
		function Ri() {
			var e = Ii();
			return e === null ? null : {
				parent: g_._currentValue,
				pool: e
			};
		}
		function zi() {
			return {
				didWarnAboutUncachedPromise: !1,
				thenables: []
			};
		}
		function Bi(e) {
			return e = e.status, e === "fulfilled" || e === "rejected";
		}
		function Vi(e, t, n) {
			z.actQueue !== null && (z.didUsePromise = !0);
			var r = e.thenables;
			if (n = r[n], n === void 0 ? r.push(t) : n !== t && (e.didWarnAboutUncachedPromise || (e.didWarnAboutUncachedPromise = !0, console.error("A component was suspended by an uncached promise. Creating promises inside a Client Component or hook is not yet supported, except via a Suspense-compatible library or framework.")), t.then(fn, fn), t = n), t._debugInfo === void 0) {
				e = performance.now(), r = t.displayName;
				var i = {
					name: typeof r == "string" ? r : "Promise",
					start: e,
					end: e,
					value: t
				};
				t._debugInfo = [{ awaited: i }], t.status !== "fulfilled" && t.status !== "rejected" && (e = function() {
					i.end = performance.now();
				}, t.then(e, e));
			}
			switch (t.status) {
				case "fulfilled": return t.value;
				case "rejected": throw e = t.reason, Wi(e), e;
				default:
					if (typeof t.status == "string") t.then(fn, fn);
					else {
						if (e = Gb, e !== null && 100 < e.shellSuspendCounter) throw Error("An unknown Component is an async Client Component. Only Server Components can be async at the moment. This error is often caused by accidentally adding `'use client'` to a module that was originally written for the server.");
						e = t, e.status = "pending", e.then(function(e) {
							if (t.status === "pending") {
								var n = t;
								n.status = "fulfilled", n.value = e;
							}
						}, function(e) {
							if (t.status === "pending") {
								var n = t;
								n.status = "rejected", n.reason = e;
							}
						});
					}
					switch (t.status) {
						case "fulfilled": return t.value;
						case "rejected": throw e = t.reason, Wi(e), e;
					}
					throw Uv = t, Wv = !0, zv;
			}
		}
		function Hi(e) {
			try {
				return Rv(e);
			} catch (e) {
				throw typeof e == "object" && e && typeof e.then == "function" ? (Uv = e, Wv = !0, zv) : e;
			}
		}
		function Ui() {
			if (Uv === null) throw Error("Expected a suspended thenable. This is a bug in React. Please file an issue.");
			var e = Uv;
			return Uv = null, Wv = !1, e;
		}
		function Wi(e) {
			if (e === zv || e === Vv) throw Error("Hooks are not supported inside an async component. This error is often caused by accidentally adding `'use client'` to a module that was originally written for the server.");
		}
		function Gi(e) {
			var t = J;
			return e != null && (J = t === null ? e : t.concat(e)), t;
		}
		function Ki() {
			var e = J;
			if (e != null) {
				for (var t = e.length - 1; 0 <= t; t--) if (e[t].name != null) {
					var n = e[t].debugTask;
					if (n != null) return n;
				}
			}
			return null;
		}
		function qi(e, t, n) {
			for (var r = Object.keys(e.props), i = 0; i < r.length; i++) {
				var a = r[i];
				if (a !== "children" && a !== "key") {
					t === null && (t = jr(e, n.mode, 0), t._debugInfo = J, t.return = n), E(t, function(e) {
						console.error("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key` and `children` props.", e);
					}, a);
					break;
				}
			}
		}
		function O(e) {
			var t = Kv;
			return Kv += 1, Gv === null && (Gv = zi()), Vi(Gv, e, t);
		}
		function Ji(e, t) {
			t = t.props.ref, e.ref = t === void 0 ? null : t;
		}
		function Yi(e, t) {
			throw t.$$typeof === Nf ? Error("A React Element from an older version of React was rendered. This is not supported. It can happen if:\n- Multiple copies of the \"react\" package is used.\n- A library pre-bundled an old copy of \"react\" or \"react/jsx-runtime\".\n- A compiler tries to \"inline\" JSX instead of using the runtime.") : (e = Object.prototype.toString.call(t), Error("Objects are not valid as a React child (found: " + (e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e) + "). If you meant to render a collection of children, use an array instead."));
		}
		function Xi(e, t) {
			var n = Ki();
			n === null ? Yi(e, t) : n.run(Yi.bind(null, e, t));
		}
		function Zi(e, t) {
			var n = S(e) || "Component";
			Xv[n] || (Xv[n] = !0, t = t.displayName || t.name || "Component", e.tag === 3 ? console.error("Functions are not valid as a React child. This may happen if you return %s instead of <%s /> from render. Or maybe you meant to call this function rather than return it.\n  root.render(%s)", t, t, t) : console.error("Functions are not valid as a React child. This may happen if you return %s instead of <%s /> from render. Or maybe you meant to call this function rather than return it.\n  <%s>{%s}</%s>", t, t, n, t, n));
		}
		function Qi(e, t) {
			var n = Ki();
			n === null ? Zi(e, t) : n.run(Zi.bind(null, e, t));
		}
		function $i(e, t) {
			var n = S(e) || "Component";
			Zv[n] || (Zv[n] = !0, t = String(t), e.tag === 3 ? console.error("Symbols are not valid as a React child.\n  root.render(%s)", t) : console.error("Symbols are not valid as a React child.\n  <%s>%s</%s>", n, t, n));
		}
		function ea(e, t) {
			var n = Ki();
			n === null ? $i(e, t) : n.run($i.bind(null, e, t));
		}
		function ta(e) {
			function t(t, n) {
				if (e) {
					var r = t.deletions;
					r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
				}
			}
			function n(n, r) {
				if (!e) return null;
				for (; r !== null;) t(n, r), r = r.sibling;
				return null;
			}
			function r(e) {
				for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
				return t;
			}
			function i(e, t) {
				return e = Or(e, t), e.index = 0, e.sibling = null, e;
			}
			function a(t, n, r) {
				return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 67108866, n) : (r = r.index, r < n ? (t.flags |= 67108866, n) : r)) : (t.flags |= 1048576, n);
			}
			function o(t) {
				return e && t.alternate === null && (t.flags |= 67108866), t;
			}
			function s(e, t, n, r) {
				return t === null || t.tag !== 6 ? (t = Nr(n, e.mode, r), t.return = e, t._debugOwner = e, t._debugTask = e._debugTask, t._debugInfo = J, t) : (t = i(t, n), t.return = e, t._debugInfo = J, t);
			}
			function c(e, t, n, r) {
				var a = n.type;
				return a === If ? (t = u(e, t, n.props.children, r, n.key), qi(n, t, e), t) : t !== null && (t.elementType === a || Cr(t, n) || typeof a == "object" && a && a.$$typeof === Gf && Hi(a) === t.type) ? (t = i(t, n.props), Ji(t, n), t.return = e, t._debugOwner = n._owner, t._debugInfo = J, t) : (t = jr(n, e.mode, r), Ji(t, n), t.return = e, t._debugInfo = J, t);
			}
			function l(e, t, n, r) {
				return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = Fr(n, e.mode, r), t.return = e, t._debugInfo = J, t) : (t = i(t, n.children || []), t.return = e, t._debugInfo = J, t);
			}
			function u(e, t, n, r, a) {
				return t === null || t.tag !== 7 ? (t = Mr(n, e.mode, r, a), t.return = e, t._debugOwner = e, t._debugTask = e._debugTask, t._debugInfo = J, t) : (t = i(t, n), t.return = e, t._debugInfo = J, t);
			}
			function d(e, t, n) {
				if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = Nr("" + t, e.mode, n), t.return = e, t._debugOwner = e, t._debugTask = e._debugTask, t._debugInfo = J, t;
				if (typeof t == "object" && t) {
					switch (t.$$typeof) {
						case Pf: return n = jr(t, e.mode, n), Ji(n, t), n.return = e, e = Gi(t._debugInfo), n._debugInfo = J, J = e, n;
						case Ff: return t = Fr(t, e.mode, n), t.return = e, t._debugInfo = J, t;
						case Gf:
							var r = Gi(t._debugInfo);
							return t = Hi(t), e = d(e, t, n), J = r, e;
					}
					if (Xf(t) || x(t)) return n = Mr(t, e.mode, n, null), n.return = e, n._debugOwner = e, n._debugTask = e._debugTask, e = Gi(t._debugInfo), n._debugInfo = J, J = e, n;
					if (typeof t.then == "function") return r = Gi(t._debugInfo), e = d(e, O(t), n), J = r, e;
					if (t.$$typeof === Bf) return d(e, li(e, t), n);
					Xi(e, t);
				}
				return typeof t == "function" && Qi(e, t), typeof t == "symbol" && ea(e, t), null;
			}
			function f(e, t, n, r) {
				var i = t === null ? null : t.key;
				if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? s(e, t, "" + n, r) : null;
				if (typeof n == "object" && n) {
					switch (n.$$typeof) {
						case Pf: return n.key === i ? (i = Gi(n._debugInfo), e = c(e, t, n, r), J = i, e) : null;
						case Ff: return n.key === i ? l(e, t, n, r) : null;
						case Gf: return i = Gi(n._debugInfo), n = Hi(n), e = f(e, t, n, r), J = i, e;
					}
					if (Xf(n) || x(n)) return i === null ? (i = Gi(n._debugInfo), e = u(e, t, n, r, null), J = i, e) : null;
					if (typeof n.then == "function") return i = Gi(n._debugInfo), e = f(e, t, O(n), r), J = i, e;
					if (n.$$typeof === Bf) return f(e, t, li(e, n), r);
					Xi(e, n);
				}
				return typeof n == "function" && Qi(e, n), typeof n == "symbol" && ea(e, n), null;
			}
			function m(e, t, n, r, i) {
				if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, s(t, e, "" + r, i);
				if (typeof r == "object" && r) {
					switch (r.$$typeof) {
						case Pf: return n = e.get(r.key === null ? n : r.key) || null, e = Gi(r._debugInfo), t = c(t, n, r, i), J = e, t;
						case Ff: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
						case Gf:
							var a = Gi(r._debugInfo);
							return r = Hi(r), t = m(e, t, n, r, i), J = a, t;
					}
					if (Xf(r) || x(r)) return n = e.get(n) || null, e = Gi(r._debugInfo), t = u(t, n, r, i, null), J = e, t;
					if (typeof r.then == "function") return a = Gi(r._debugInfo), t = m(e, t, n, O(r), i), J = a, t;
					if (r.$$typeof === Bf) return m(e, t, n, li(t, r), i);
					Xi(t, r);
				}
				return typeof r == "function" && Qi(t, r), typeof r == "symbol" && ea(t, r), null;
			}
			function g(e, t, n, r) {
				if (typeof n != "object" || !n) return r;
				switch (n.$$typeof) {
					case Pf:
					case Ff:
						p(e, t, n);
						var i = n.key;
						if (typeof i != "string") break;
						if (r === null) {
							r = /* @__PURE__ */ new Set(), r.add(i);
							break;
						}
						if (!r.has(i)) {
							r.add(i);
							break;
						}
						E(t, function() {
							console.error("Encountered two children with the same key, `%s`. Keys should be unique so that components maintain their identity across updates. Non-unique keys may cause children to be duplicated and/or omitted — the behavior is unsupported and could change in a future version.", i);
						});
						break;
					case Gf: n = Hi(n), g(e, t, n, r);
				}
				return r;
			}
			function _(i, o, s, c) {
				for (var l = null, u = null, p = null, h = o, _ = o = 0, v = null; h !== null && _ < s.length; _++) {
					h.index > _ ? (v = h, h = null) : v = h.sibling;
					var y = f(i, h, s[_], c);
					if (y === null) {
						h === null && (h = v);
						break;
					}
					l = g(i, y, s[_], l), e && h && y.alternate === null && t(i, h), o = a(y, o, _), p === null ? u = y : p.sibling = y, p = y, h = v;
				}
				if (_ === s.length) return n(i, h), G && Lr(i, _), u;
				if (h === null) {
					for (; _ < s.length; _++) h = d(i, s[_], c), h !== null && (l = g(i, h, s[_], l), o = a(h, o, _), p === null ? u = h : p.sibling = h, p = h);
					return G && Lr(i, _), u;
				}
				for (h = r(h); _ < s.length; _++) v = m(h, i, _, s[_], c), v !== null && (l = g(i, v, s[_], l), e && v.alternate !== null && h.delete(v.key === null ? _ : v.key), o = a(v, o, _), p === null ? u = v : p.sibling = v, p = v);
				return e && h.forEach(function(e) {
					return t(i, e);
				}), G && Lr(i, _), u;
			}
			function v(i, o, s, c) {
				if (s == null) throw Error("An iterable object provided no iterator.");
				for (var l = null, u = null, p = o, h = o = 0, _ = null, v = null, y = s.next(); p !== null && !y.done; h++, y = s.next()) {
					p.index > h ? (_ = p, p = null) : _ = p.sibling;
					var b = f(i, p, y.value, c);
					if (b === null) {
						p === null && (p = _);
						break;
					}
					v = g(i, b, y.value, v), e && p && b.alternate === null && t(i, p), o = a(b, o, h), u === null ? l = b : u.sibling = b, u = b, p = _;
				}
				if (y.done) return n(i, p), G && Lr(i, h), l;
				if (p === null) {
					for (; !y.done; h++, y = s.next()) p = d(i, y.value, c), p !== null && (v = g(i, p, y.value, v), o = a(p, o, h), u === null ? l = p : u.sibling = p, u = p);
					return G && Lr(i, h), l;
				}
				for (p = r(p); !y.done; h++, y = s.next()) _ = m(p, i, h, y.value, c), _ !== null && (v = g(i, _, y.value, v), e && _.alternate !== null && p.delete(_.key === null ? h : _.key), o = a(_, o, h), u === null ? l = _ : u.sibling = _, u = _);
				return e && p.forEach(function(e) {
					return t(i, e);
				}), G && Lr(i, h), l;
			}
			function y(e, r, a, s) {
				if (typeof a == "object" && a && a.type === If && a.key === null && (qi(a, null, e), a = a.props.children), typeof a == "object" && a) {
					switch (a.$$typeof) {
						case Pf:
							var c = Gi(a._debugInfo);
							a: {
								for (var l = a.key; r !== null;) {
									if (r.key === l) {
										if (l = a.type, l === If) {
											if (r.tag === 7) {
												n(e, r.sibling), s = i(r, a.props.children), s.return = e, s._debugOwner = a._owner, s._debugInfo = J, qi(a, s, e), e = s;
												break a;
											}
										} else if (r.elementType === l || Cr(r, a) || typeof l == "object" && l && l.$$typeof === Gf && Hi(l) === r.type) {
											n(e, r.sibling), s = i(r, a.props), Ji(s, a), s.return = e, s._debugOwner = a._owner, s._debugInfo = J, e = s;
											break a;
										}
										n(e, r);
										break;
									} else t(e, r);
									r = r.sibling;
								}
								a.type === If ? (s = Mr(a.props.children, e.mode, s, a.key), s.return = e, s._debugOwner = e, s._debugTask = e._debugTask, s._debugInfo = J, qi(a, s, e), e = s) : (s = jr(a, e.mode, s), Ji(s, a), s.return = e, s._debugInfo = J, e = s);
							}
							return e = o(e), J = c, e;
						case Ff:
							a: {
								for (c = a, a = c.key; r !== null;) {
									if (r.key === a) if (r.tag === 4 && r.stateNode.containerInfo === c.containerInfo && r.stateNode.implementation === c.implementation) {
										n(e, r.sibling), s = i(r, c.children || []), s.return = e, e = s;
										break a;
									} else {
										n(e, r);
										break;
									}
									else t(e, r);
									r = r.sibling;
								}
								s = Fr(c, e.mode, s), s.return = e, e = s;
							}
							return o(e);
						case Gf: return c = Gi(a._debugInfo), a = Hi(a), e = y(e, r, a, s), J = c, e;
					}
					if (Xf(a)) return c = Gi(a._debugInfo), e = _(e, r, a, s), J = c, e;
					if (x(a)) {
						if (c = Gi(a._debugInfo), l = x(a), typeof l != "function") throw Error("An object is not an iterable. This error is likely caused by a bug in React. Please file an issue.");
						var u = l.call(a);
						return u === a ? (e.tag !== 0 || Object.prototype.toString.call(e.type) !== "[object GeneratorFunction]" || Object.prototype.toString.call(u) !== "[object Generator]") && (Jv || console.error("Using Iterators as children is unsupported and will likely yield unexpected results because enumerating a generator mutates it. You may convert it to an array with `Array.from()` or the `[...spread]` operator before rendering. You can also use an Iterable that can iterate multiple times over the same items."), Jv = !0) : a.entries !== l || qv || (console.error("Using Maps as children is not supported. Use an array of keyed ReactElements instead."), qv = !0), e = v(e, r, u, s), J = c, e;
					}
					if (typeof a.then == "function") return c = Gi(a._debugInfo), e = y(e, r, O(a), s), J = c, e;
					if (a.$$typeof === Bf) return y(e, r, li(e, a), s);
					Xi(e, a);
				}
				return typeof a == "string" && a !== "" || typeof a == "number" || typeof a == "bigint" ? (c = "" + a, r !== null && r.tag === 6 ? (n(e, r.sibling), s = i(r, c), s.return = e, e = s) : (n(e, r), s = Nr(c, e.mode, s), s.return = e, s._debugOwner = e, s._debugTask = e._debugTask, s._debugInfo = J, e = s), o(e)) : (typeof a == "function" && Qi(e, a), typeof a == "symbol" && ea(e, a), n(e, r));
			}
			return function(e, t, n, r) {
				var i = J;
				J = null;
				try {
					Kv = 0;
					var a = y(e, t, n, r);
					return Gv = null, a;
				} catch (t) {
					if (t === zv || t === Vv) throw t;
					var o = h(29, t, null, e.mode);
					o.lanes = r, o.return = e;
					var s = o._debugInfo = J;
					if (o._debugOwner = e._debugOwner, o._debugTask = e._debugTask, s != null) {
						for (var c = s.length - 1; 0 <= c; c--) if (typeof s[c].stack == "string") {
							o._debugOwner = s[c], o._debugTask = s[c].debugTask;
							break;
						}
					}
					return o;
				} finally {
					J = i;
				}
			};
		}
		function na(e, t) {
			var n = Xf(e);
			return e = !n && typeof x(e) == "function", n || e ? (n = n ? "array" : "iterable", console.error("A nested %s was passed to row #%s in <SuspenseList />. Wrap it in an additional SuspenseList to configure its revealOrder: <SuspenseList revealOrder=...> ... <SuspenseList revealOrder=...>{%s}</SuspenseList> ... </SuspenseList>", n, t, n), !1) : !0;
		}
		function ra(e) {
			e.updateQueue = {
				baseState: e.memoizedState,
				firstBaseUpdate: null,
				lastBaseUpdate: null,
				shared: {
					pending: null,
					lanes: 0,
					hiddenCallbacks: null
				},
				callbacks: null
			};
		}
		function ia(e, t) {
			e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
				baseState: e.baseState,
				firstBaseUpdate: e.firstBaseUpdate,
				lastBaseUpdate: e.lastBaseUpdate,
				shared: e.shared,
				callbacks: null
			});
		}
		function aa(e) {
			return {
				lane: e,
				tag: ey,
				payload: null,
				callback: null,
				next: null
			};
		}
		function oa(e, t, n) {
			var r = e.updateQueue;
			if (r === null) return null;
			if (r = r.shared, oy === r && !ay) {
				var i = S(e);
				console.error("An update (setState, replaceState, or forceUpdate) was scheduled from inside an update function. Update functions should be pure, with zero side-effects. Consider using componentDidUpdate or a callback.\n\nPlease update the following component: %s", i), ay = !0;
			}
			return (Z & Ib) === Fb ? (gr(e, r, t, n), br(e)) : (i = r.pending, i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = br(e), yr(e, null, n), t);
		}
		function sa(e, t, n) {
			if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
				var r = t.lanes;
				r &= e.pendingLanes, n |= r, t.lanes = n, Ge(e, n);
			}
		}
		function ca(e, t) {
			var n = e.updateQueue, r = e.alternate;
			if (r !== null && (r = r.updateQueue, n === r)) {
				var i = null, a = null;
				if (n = n.firstBaseUpdate, n !== null) {
					do {
						var o = {
							lane: n.lane,
							tag: n.tag,
							payload: n.payload,
							callback: null,
							next: null
						};
						a === null ? i = a = o : a = a.next = o, n = n.next;
					} while (n !== null);
					a === null ? i = a = t : a = a.next = t;
				} else i = a = t;
				n = {
					baseState: r.baseState,
					firstBaseUpdate: i,
					lastBaseUpdate: a,
					shared: r.shared,
					callbacks: r.callbacks
				}, e.updateQueue = n;
				return;
			}
			e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
		}
		function la() {
			if (sy) {
				var e = cv;
				if (e !== null) throw e;
			}
		}
		function ua(e, t, n, r) {
			sy = !1;
			var i = e.updateQueue;
			iy = !1, oy = i.shared;
			var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
			if (s !== null) {
				i.shared.pending = null;
				var c = s, l = c.next;
				c.next = null, o === null ? a = l : o.next = l, o = c;
				var u = e.alternate;
				u !== null && (u = u.updateQueue, s = u.lastBaseUpdate, s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
			}
			if (a !== null) {
				var d = i.baseState;
				o = 0, u = l = c = null, s = a;
				do {
					var f = s.lane & -536870913, p = f !== s.lane;
					if (p ? ($ & f) === f : (r & f) === f) {
						f !== 0 && f === sv && (sy = !0), u !== null && (u = u.next = {
							lane: 0,
							tag: s.tag,
							payload: s.payload,
							callback: null,
							next: null
						});
						a: {
							f = e;
							var m = s, h = t, g = n;
							switch (m.tag) {
								case ty:
									if (m = m.payload, typeof m == "function") {
										f_ = !0;
										var _ = m.call(g, d, h);
										if (f.mode & Bg) {
											Pe(!0);
											try {
												m.call(g, d, h);
											} finally {
												Pe(!1);
											}
										}
										f_ = !1, d = _;
										break a;
									}
									d = m;
									break a;
								case ry: f.flags = f.flags & -65537 | 128;
								case ey:
									if (_ = m.payload, typeof _ == "function") {
										if (f_ = !0, m = _.call(g, d, h), f.mode & Bg) {
											Pe(!0);
											try {
												_.call(g, d, h);
											} finally {
												Pe(!1);
											}
										}
										f_ = !1;
									} else m = _;
									if (m == null) break a;
									d = R({}, d, m);
									break a;
								case ny: iy = !0;
							}
						}
						f = s.callback, f !== null && (e.flags |= 64, p && (e.flags |= 8192), p = i.callbacks, p === null ? i.callbacks = [f] : p.push(f));
					} else p = {
						lane: f,
						tag: s.tag,
						payload: s.payload,
						callback: s.callback,
						next: null
					}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
					if (s = s.next, s === null) {
						if (s = i.shared.pending, s === null) break;
						p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
					}
				} while (1);
				u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), lx |= o, e.lanes = o, e.memoizedState = d;
			}
			oy = null;
		}
		function da(e, t) {
			if (typeof e != "function") throw Error("Invalid argument passed as callback. Expected a function. Instead received: " + e);
			e.call(t);
		}
		function fa(e, t) {
			var n = e.shared.hiddenCallbacks;
			if (n !== null) for (e.shared.hiddenCallbacks = null, e = 0; e < n.length; e++) da(n[e], t);
		}
		function pa(e, t) {
			var n = e.callbacks;
			if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) da(n[e], t);
		}
		function ma(e, t) {
			var n = sx;
			de(ly, n, e), de(cy, t, e), sx = n | t.baseLanes;
		}
		function ha(e) {
			de(ly, sx, e), de(cy, cy.current, e);
		}
		function ga(e) {
			sx = ly.current, ue(cy, e), ue(ly, e);
		}
		function _a(e) {
			var t = e.alternate;
			de(my, my.current & fy, e), de(uy, e, e), dy === null && (t === null || cy.current !== null || t.memoizedState !== null) && (dy = e);
		}
		function va(e) {
			de(my, my.current, e), de(uy, e, e), dy === null && (dy = e);
		}
		function ya(e) {
			e.tag === 22 ? (de(my, my.current, e), de(uy, e, e), dy === null && (dy = e)) : ba(e);
		}
		function ba(e) {
			de(my, my.current, e), de(uy, uy.current, e);
		}
		function xa(e) {
			ue(uy, e), dy === e && (dy = null), ue(my, e);
		}
		function Sa(e) {
			for (var t = e; t !== null;) {
				if (t.tag === 13) {
					var n = t.memoizedState;
					if (n !== null && (n = n.dehydrated, n === null || vd(n) || yd(n))) return t;
				} else if (t.tag === 19 && (t.memoizedProps.revealOrder === "forwards" || t.memoizedProps.revealOrder === "backwards" || t.memoizedProps.revealOrder === "unstable_legacy-backwards" || t.memoizedProps.revealOrder === "together")) {
					if (t.flags & 128) return t;
				} else if (t.child !== null) {
					t.child.return = t, t = t.child;
					continue;
				}
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return null;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
			return null;
		}
		function k() {
			var e = X;
			Iy === null ? Iy = [e] : Iy.push(e);
		}
		function A() {
			var e = X;
			if (Iy !== null && (Ly++, Iy[Ly] !== e)) {
				var t = S(Y);
				if (!xy.has(t) && (xy.add(t), Iy !== null)) {
					for (var n = "", r = 0; r <= Ly; r++) {
						var i = Iy[r], a = r === Ly ? e : i;
						for (i = r + 1 + ". " + i; 30 > i.length;) i += " ";
						i += a + "\n", n += i;
					}
					console.error("React has detected a change in the order of Hooks called by %s. This will lead to bugs and errors if not fixed. For more information, read the Rules of Hooks: https://react.dev/link/rules-of-hooks\n\n   Previous render            Next render\n   ------------------------------------------------------\n%s   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n", t, n);
				}
			}
		}
		function Ca(e) {
			e == null || Xf(e) || console.error("%s received a final argument that is not an array (instead, received `%s`). When specified, the final argument must be an array.", X, typeof e);
		}
		function wa() {
			var e = S(Y);
			wy.has(e) || (wy.add(e), console.error("ReactDOM.useFormState has been renamed to React.useActionState. Please update %s to use React.useActionState.", e));
		}
		function Ta() {
			throw Error("Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:\n1. You might have mismatching versions of React and the renderer (such as React DOM)\n2. You might be breaking the Rules of Hooks\n3. You might have more than one copy of React in the same app\nSee https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem.");
		}
		function Ea(e, t) {
			if (Ry) return !1;
			if (t === null) return console.error("%s received a final argument during this render, but not during the previous render. Even though the final argument is optional, its type cannot change between renders.", X), !1;
			e.length !== t.length && console.error("The final argument passed to %s changed size between renders. The order and size of this array must remain constant.\n\nPrevious: %s\nIncoming: %s", X, "[" + t.join(", ") + "]", "[" + e.join(", ") + "]");
			for (var n = 0; n < t.length && n < e.length; n++) if (!Kh(e[n], t[n])) return !1;
			return !0;
		}
		function Da(e, t, n, r, i, a) {
			Ty = a, Y = t, Iy = e === null ? null : e._debugHookTypes, Ly = -1, Ry = e !== null && e.type !== t.type, (Object.prototype.toString.call(n) === "[object AsyncFunction]" || Object.prototype.toString.call(n) === "[object AsyncGeneratorFunction]") && (a = S(Y), Cy.has(a) || (Cy.add(a), console.error("%s is an async Client Component. Only Server Components can be async at the moment. This error is often caused by accidentally adding `'use client'` to a module that was originally written for the server.", a === null ? "An unknown Component" : "<" + a + ">"))), t.memoizedState = null, t.updateQueue = null, t.lanes = 0, z.H = e !== null && e.memoizedState !== null ? Hy : Iy === null ? By : Vy, Ay = a = (t.mode & Bg) !== U;
			var o = Sv(n, r, i);
			if (Ay = !1, ky && (o = ka(t, n, r, i)), a) {
				Pe(!0);
				try {
					o = ka(t, n, r, i);
				} finally {
					Pe(!1);
				}
			}
			return Oa(e, t), o;
		}
		function Oa(e, t) {
			t._debugHookTypes = Iy, t.dependencies === null ? Ny !== null && (t.dependencies = {
				lanes: 0,
				firstContext: null,
				_debugThenableState: Ny
			}) : t.dependencies._debugThenableState = Ny, z.H = zy;
			var n = Ey !== null && Ey.next !== null;
			if (Ty = 0, Iy = X = Dy = Ey = Y = null, Ly = -1, e !== null && (e.flags & 65011712) != (t.flags & 65011712) && console.error("Internal React error: Expected static flag was missing. Please notify the React team."), Oy = !1, My = 0, Ny = null, n) throw Error("Rendered fewer hooks than expected. This may be caused by an accidental early return statement.");
			e === null || cb || (e = e.dependencies, e !== null && si(e) && (cb = !0)), Wv ? (Wv = !1, e = !0) : e = !1, e && (t = S(t) || "Unknown", Sy.has(t) || Cy.has(t) || (Sy.add(t), console.error("`use` was called from inside a try/catch block. This is not allowed and can lead to unexpected behavior. To handle errors triggered by `use`, wrap your component in a error boundary.")));
		}
		function ka(e, t, n, r) {
			Y = e;
			var i = 0;
			do {
				if (ky && (Ny = null), My = 0, ky = !1, i >= Fy) throw Error("Too many re-renders. React limits the number of renders to prevent an infinite loop.");
				if (i += 1, Ry = !1, Dy = Ey = null, e.updateQueue != null) {
					var a = e.updateQueue;
					a.lastEffect = null, a.events = null, a.stores = null, a.memoCache != null && (a.memoCache.index = 0);
				}
				Ly = -1, z.H = Uy, a = Sv(t, n, r);
			} while (ky);
			return a;
		}
		function Aa() {
			var e = z.H, t = e.useState()[0];
			return t = typeof t.then == "function" ? Ia(t) : t, e = e.useState()[0], (Ey === null ? null : Ey.memoizedState) !== e && (Y.flags |= 1024), t;
		}
		function ja() {
			var e = jy !== 0;
			return jy = 0, e;
		}
		function Ma(e, t, n) {
			t.updateQueue = e.updateQueue, t.flags = (t.mode & Vg) === U ? t.flags & -2053 : t.flags & -402655237, e.lanes &= ~n;
		}
		function Na(e) {
			if (Oy) {
				for (e = e.memoizedState; e !== null;) {
					var t = e.queue;
					t !== null && (t.pending = null), e = e.next;
				}
				Oy = !1;
			}
			Ty = 0, Iy = Dy = Ey = Y = null, Ly = -1, X = null, ky = !1, My = jy = 0, Ny = null;
		}
		function Pa() {
			var e = {
				memoizedState: null,
				baseState: null,
				baseQueue: null,
				queue: null,
				next: null
			};
			return Dy === null ? Y.memoizedState = Dy = e : Dy = Dy.next = e, Dy;
		}
		function j() {
			if (Ey === null) {
				var e = Y.alternate;
				e = e === null ? null : e.memoizedState;
			} else e = Ey.next;
			var t = Dy === null ? Y.memoizedState : Dy.next;
			if (t !== null) Dy = t, Ey = e;
			else {
				if (e === null) throw Y.alternate === null ? Error("Update hook called on initial render. This is likely a bug in React. Please file an issue.") : Error("Rendered more hooks than during the previous render.");
				Ey = e, e = {
					memoizedState: Ey.memoizedState,
					baseState: Ey.baseState,
					baseQueue: Ey.baseQueue,
					queue: Ey.queue,
					next: null
				}, Dy === null ? Y.memoizedState = Dy = e : Dy = Dy.next = e;
			}
			return Dy;
		}
		function Fa() {
			return {
				lastEffect: null,
				events: null,
				stores: null,
				memoCache: null
			};
		}
		function Ia(e) {
			var t = My;
			return My += 1, Ny === null && (Ny = zi()), e = Vi(Ny, e, t), t = Y, (Dy === null ? t.memoizedState : Dy.next) === null && (t = t.alternate, z.H = t !== null && t.memoizedState !== null ? Hy : By), e;
		}
		function La(e) {
			if (typeof e == "object" && e) {
				if (typeof e.then == "function") return Ia(e);
				if (e.$$typeof === Bf) return D(e);
			}
			throw Error("An unsupported type was passed to use(): " + String(e));
		}
		function Ra(e) {
			var t = null, n = Y.updateQueue;
			if (n !== null && (t = n.memoCache), t == null) {
				var r = Y.alternate;
				r !== null && (r = r.updateQueue, r !== null && (r = r.memoCache, r != null && (t = {
					data: r.data.map(function(e) {
						return e.slice();
					}),
					index: 0
				})));
			}
			if (t ??= {
				data: [],
				index: 0
			}, n === null && (n = Fa(), Y.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0 || Ry) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = qf;
			else n.length !== e && console.error("Expected a constant size argument for each invocation of useMemoCache. The previous cache was allocated with size %s but size %s was requested.", n.length, e);
			return t.index++, n;
		}
		function za(e, t) {
			return typeof t == "function" ? t(e) : t;
		}
		function Ba(e, t, n) {
			var r = Pa();
			if (n !== void 0) {
				var i = n(t);
				if (Ay) {
					Pe(!0);
					try {
						n(t);
					} finally {
						Pe(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = Jo.bind(null, Y, e), [r.memoizedState, e];
		}
		function Va(e) {
			return Ha(j(), Ey, e);
		}
		function Ha(e, t, n) {
			var r = e.queue;
			if (r === null) throw Error("Should have a queue. You are likely calling Hooks conditionally, which is not allowed. (https://react.dev/link/invalid-hook-call)");
			r.lastRenderedReducer = n;
			var i = e.baseQueue, a = r.pending;
			if (a !== null) {
				if (i !== null) {
					var o = i.next;
					i.next = a.next, a.next = o;
				}
				t.baseQueue !== i && console.error("Internal error: Expected work-in-progress queue to be a clone. This is a bug in React."), t.baseQueue = i = a, r.pending = null;
			}
			if (a = e.baseState, i === null) e.memoizedState = a;
			else {
				t = i.next;
				var s = o = null, c = null, l = t, u = !1;
				do {
					var d = l.lane & -536870913;
					if (d === l.lane ? (Ty & d) === d : ($ & d) === d) {
						var f = l.revertLane;
						if (f === 0) c !== null && (c = c.next = {
							lane: 0,
							revertLane: 0,
							gesture: null,
							action: l.action,
							hasEagerState: l.hasEagerState,
							eagerState: l.eagerState,
							next: null
						}), d === sv && (u = !0);
						else if ((Ty & f) === f) {
							l = l.next, f === sv && (u = !0);
							continue;
						} else d = {
							lane: 0,
							revertLane: l.revertLane,
							gesture: null,
							action: l.action,
							hasEagerState: l.hasEagerState,
							eagerState: l.eagerState,
							next: null
						}, c === null ? (s = c = d, o = a) : c = c.next = d, Y.lanes |= f, lx |= f;
						d = l.action, Ay && n(a, d), a = l.hasEagerState ? l.eagerState : n(a, d);
					} else f = {
						lane: d,
						revertLane: l.revertLane,
						gesture: l.gesture,
						action: l.action,
						hasEagerState: l.hasEagerState,
						eagerState: l.eagerState,
						next: null
					}, c === null ? (s = c = f, o = a) : c = c.next = f, Y.lanes |= d, lx |= d;
					l = l.next;
				} while (l !== null && l !== t);
				if (c === null ? o = a : c.next = s, !Kh(a, e.memoizedState) && (cb = !0, u && (n = cv, n !== null))) throw n;
				e.memoizedState = a, e.baseState = o, e.baseQueue = c, r.lastRenderedState = a;
			}
			return i === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
		}
		function Ua(e) {
			var t = j(), n = t.queue;
			if (n === null) throw Error("Should have a queue. You are likely calling Hooks conditionally, which is not allowed. (https://react.dev/link/invalid-hook-call)");
			n.lastRenderedReducer = e;
			var r = n.dispatch, i = n.pending, a = t.memoizedState;
			if (i !== null) {
				n.pending = null;
				var o = i = i.next;
				do
					a = e(a, o.action), o = o.next;
				while (o !== i);
				Kh(a, t.memoizedState) || (cb = !0), t.memoizedState = a, t.baseQueue === null && (t.baseState = a), n.lastRenderedState = a;
			}
			return [a, r];
		}
		function Wa(e, t, n) {
			var r = Y, i = Pa();
			if (G) {
				if (n === void 0) throw Error("Missing getServerSnapshot, which is required for server-rendered content. Will revert to client rendering.");
				var a = n();
				by || a === n() || (console.error("The result of getServerSnapshot should be cached to avoid an infinite loop"), by = !0);
			} else {
				if (a = t(), by || (n = t(), Kh(a, n) || (console.error("The result of getSnapshot should be cached to avoid an infinite loop"), by = !0)), Gb === null) throw Error("Expected a work-in-progress root. This is a bug in React. Please file an issue.");
				$ & 127 || Ka(r, t, a);
			}
			return i.memoizedState = a, n = {
				value: a,
				getSnapshot: t
			}, i.queue = n, bo(Ja.bind(null, r, n, e), [e]), r.flags |= 2048, go(gy | yy, { destroy: void 0 }, qa.bind(null, r, n, a, t), null), a;
		}
		function Ga(e, t, n) {
			var r = Y, i = j(), a = G;
			if (a) {
				if (n === void 0) throw Error("Missing getServerSnapshot, which is required for server-rendered content. Will revert to client rendering.");
				n = n();
			} else if (n = t(), !by) {
				var o = t();
				Kh(n, o) || (console.error("The result of getSnapshot should be cached to avoid an infinite loop"), by = !0);
			}
			if ((o = !Kh((Ey || i).memoizedState, n)) && (i.memoizedState = n, cb = !0), i = i.queue, yo(2048, yy, Ja.bind(null, r, i, e), [e]), i.getSnapshot !== t || o || Dy !== null && Dy.memoizedState.tag & gy) {
				if (r.flags |= 2048, go(gy | yy, { destroy: void 0 }, qa.bind(null, r, i, n, t), null), Gb === null) throw Error("Expected a work-in-progress root. This is a bug in React. Please file an issue.");
				a || Ty & 127 || Ka(r, t, n);
			}
			return n;
		}
		function Ka(e, t, n) {
			e.flags |= 16384, e = {
				getSnapshot: t,
				value: n
			}, t = Y.updateQueue, t === null ? (t = Fa(), Y.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
		}
		function qa(e, t, n, r) {
			t.value = n, t.getSnapshot = r, Ya(t) && Xa(e);
		}
		function Ja(e, t, n) {
			return n(function() {
				Ya(t) && (mi(2, "updateSyncExternalStore()", e), Xa(e));
			});
		}
		function Ya(e) {
			var t = e.getSnapshot;
			e = e.value;
			try {
				var n = t();
				return !Kh(e, n);
			} catch {
				return !0;
			}
		}
		function Xa(e) {
			var t = vr(e, 2);
			t !== null && sl(t, e, 2);
		}
		function Za(e) {
			var t = Pa();
			if (typeof e == "function") {
				var n = e;
				if (e = n(), Ay) {
					Pe(!0);
					try {
						n();
					} finally {
						Pe(!1);
					}
				}
			}
			return t.memoizedState = t.baseState = e, t.queue = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: za,
				lastRenderedState: e
			}, t;
		}
		function Qa(e) {
			e = Za(e);
			var t = e.queue, n = Yo.bind(null, Y, t);
			return t.dispatch = n, [e.memoizedState, n];
		}
		function $a(e) {
			var t = Pa();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = Zo.bind(null, Y, !0, n), n.dispatch = t, [e, t];
		}
		function eo(e, t) {
			return to(j(), Ey, e, t);
		}
		function to(e, t, n, r) {
			return e.baseState = n, Ha(e, Ey, typeof r == "function" ? r : za);
		}
		function no(e, t) {
			var n = j();
			return Ey === null ? (n.baseState = e, [e, n.queue.dispatch]) : to(n, Ey, e, t);
		}
		function ro(e, t, n, r, i) {
			if (Qo(e)) throw Error("Cannot update form state while rendering.");
			if (e = t.action, e !== null) {
				var a = {
					payload: i,
					action: e,
					next: null,
					isTransition: !0,
					status: "pending",
					value: null,
					reason: null,
					listeners: [],
					then: function(e) {
						a.listeners.push(e);
					}
				};
				z.T === null ? a.isTransition = !1 : n(!0), r(a), n = t.pending, n === null ? (a.next = t.pending = a, io(t, a)) : (a.next = n.next, t.pending = n.next = a);
			}
		}
		function io(e, t) {
			var n = t.action, r = t.payload, i = e.state;
			if (t.isTransition) {
				var a = z.T, o = {};
				o._updatedFibers = /* @__PURE__ */ new Set(), z.T = o;
				try {
					var s = n(i, r), c = z.S;
					c !== null && c(o, s), ao(e, t, s);
				} catch (n) {
					so(e, t, n);
				} finally {
					a !== null && o.types !== null && (a.types !== null && a.types !== o.types && console.error("We expected inner Transitions to have transferred the outer types set and that you cannot add to the outer Transition while inside the inner.This is a bug in React."), a.types = o.types), z.T = a, a === null && o._updatedFibers && (e = o._updatedFibers.size, o._updatedFibers.clear(), 10 < e && console.warn("Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table."));
				}
			} else try {
				o = n(i, r), ao(e, t, o);
			} catch (n) {
				so(e, t, n);
			}
		}
		function ao(e, t, n) {
			typeof n == "object" && n && typeof n.then == "function" ? (z.asyncTransitions++, n.then(Io, Io), n.then(function(n) {
				oo(e, t, n);
			}, function(n) {
				return so(e, t, n);
			}), t.isTransition || console.error("An async function with useActionState was called outside of a transition. This is likely not what you intended (for example, isPending will not update correctly). Either call the returned function inside startTransition, or pass it to an `action` or `formAction` prop.")) : oo(e, t, n);
		}
		function oo(e, t, n) {
			t.status = "fulfilled", t.value = n, co(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, io(e, n)));
		}
		function so(e, t, n) {
			var r = e.pending;
			if (e.pending = null, r !== null) {
				r = r.next;
				do
					t.status = "rejected", t.reason = n, co(t), t = t.next;
				while (t !== r);
			}
			e.action = null;
		}
		function co(e) {
			e = e.listeners;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
		function lo(e, t) {
			return t;
		}
		function uo(e, t) {
			if (G) {
				var n = Gb.formState;
				if (n !== null) {
					a: {
						var r = Y;
						if (G) {
							if (t_) {
								b: {
									for (var i = t_, a = a_; i.nodeType !== 8;) {
										if (!a) {
											i = null;
											break b;
										}
										if (i = xd(i.nextSibling), i === null) {
											i = null;
											break b;
										}
									}
									a = i.data, i = a === BS || a === VS ? i : null;
								}
								if (i) {
									t_ = xd(i.nextSibling), r = i.data === BS;
									break a;
								}
							}
							qr(r);
						}
						r = !1;
					}
					r && (t = n[0]);
				}
			}
			return n = Pa(), n.memoizedState = n.baseState = t, r = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: lo,
				lastRenderedState: t
			}, n.queue = r, n = Yo.bind(null, Y, r), r.dispatch = n, r = Za(!1), a = Zo.bind(null, Y, !1, r.queue), r = Pa(), i = {
				state: t,
				dispatch: null,
				action: e,
				pending: null
			}, r.queue = i, n = ro.bind(null, Y, i, a, n), i.dispatch = n, r.memoizedState = e, [
				t,
				n,
				!1
			];
		}
		function fo(e) {
			return po(j(), Ey, e);
		}
		function po(e, t, n) {
			if (t = Ha(e, t, lo)[0], e = Va(za)[0], typeof t == "object" && t && typeof t.then == "function") try {
				var r = Ia(t);
			} catch (e) {
				throw e === zv ? Vv : e;
			}
			else r = t;
			t = j();
			var i = t.queue, a = i.dispatch;
			return n !== t.memoizedState && (Y.flags |= 2048, go(gy | yy, { destroy: void 0 }, mo.bind(null, i, n), null)), [
				r,
				a,
				e
			];
		}
		function mo(e, t) {
			e.action = t;
		}
		function ho(e) {
			var t = j(), n = Ey;
			if (n !== null) return po(t, n, e);
			j(), t = t.memoizedState, n = j();
			var r = n.queue.dispatch;
			return n.memoizedState = e, [
				t,
				r,
				!1
			];
		}
		function go(e, t, n, r) {
			return e = {
				tag: e,
				create: n,
				deps: r,
				inst: t,
				next: null
			}, t = Y.updateQueue, t === null && (t = Fa(), Y.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
		}
		function _o(e) {
			var t = Pa();
			return e = { current: e }, t.memoizedState = e;
		}
		function vo(e, t, n, r) {
			var i = Pa();
			Y.flags |= e, i.memoizedState = go(gy | t, { destroy: void 0 }, n, r === void 0 ? null : r);
		}
		function yo(e, t, n, r) {
			var i = j();
			r = r === void 0 ? null : r;
			var a = i.memoizedState.inst;
			Ey !== null && r !== null && Ea(r, Ey.memoizedState.deps) ? i.memoizedState = go(t, a, n, r) : (Y.flags |= e, i.memoizedState = go(gy | t, a, n, r));
		}
		function bo(e, t) {
			(Y.mode & Vg) === U ? vo(8390656, yy, e, t) : vo(276826112, yy, e, t);
		}
		function xo(e) {
			Y.flags |= 4;
			var t = Y.updateQueue;
			if (t === null) t = Fa(), Y.updateQueue = t, t.events = [e];
			else {
				var n = t.events;
				n === null ? t.events = [e] : n.push(e);
			}
		}
		function So(e) {
			var t = Pa(), n = { impl: e };
			return t.memoizedState = n, function() {
				if ((Z & Ib) !== Fb) throw Error("A function wrapped in useEffectEvent can't be called during rendering.");
				return n.impl.apply(void 0, arguments);
			};
		}
		function Co(e) {
			var t = j().memoizedState;
			return xo({
				ref: t,
				nextImpl: e
			}), function() {
				if ((Z & Ib) !== Fb) throw Error("A function wrapped in useEffectEvent can't be called during rendering.");
				return t.impl.apply(void 0, arguments);
			};
		}
		function M(e, t) {
			var n = 4194308;
			return (Y.mode & Vg) !== U && (n |= 134217728), vo(n, vy, e, t);
		}
		function wo(e, t) {
			if (typeof t == "function") {
				e = e();
				var n = t(e);
				return function() {
					typeof n == "function" ? n() : t(null);
				};
			}
			if (t != null) return t.hasOwnProperty("current") || console.error("Expected useImperativeHandle() first argument to either be a ref callback or React.createRef() object. Instead received: %s.", "an object with keys {" + Object.keys(t).join(", ") + "}"), e = e(), t.current = e, function() {
				t.current = null;
			};
		}
		function To(e, t, n) {
			typeof t != "function" && console.error("Expected useImperativeHandle() second argument to be a function that creates a handle. Instead received: %s.", t === null ? "null" : typeof t), n = n == null ? null : n.concat([e]);
			var r = 4194308;
			(Y.mode & Vg) !== U && (r |= 134217728), vo(r, vy, wo.bind(null, t, e), n);
		}
		function Eo(e, t, n) {
			typeof t != "function" && console.error("Expected useImperativeHandle() second argument to be a function that creates a handle. Instead received: %s.", t === null ? "null" : typeof t), n = n == null ? null : n.concat([e]), yo(4, vy, wo.bind(null, t, e), n);
		}
		function Do(e, t) {
			return Pa().memoizedState = [e, t === void 0 ? null : t], e;
		}
		function Oo(e, t) {
			var n = j();
			t = t === void 0 ? null : t;
			var r = n.memoizedState;
			return t !== null && Ea(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
		}
		function ko(e, t) {
			var n = Pa();
			t = t === void 0 ? null : t;
			var r = e();
			if (Ay) {
				Pe(!0);
				try {
					e();
				} finally {
					Pe(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		}
		function Ao(e, t) {
			var n = j();
			t = t === void 0 ? null : t;
			var r = n.memoizedState;
			if (t !== null && Ea(t, r[1])) return r[0];
			if (r = e(), Ay) {
				Pe(!0);
				try {
					e();
				} finally {
					Pe(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		}
		function jo(e, t) {
			return Po(Pa(), e, t);
		}
		function Mo(e, t) {
			return Fo(j(), Ey.memoizedState, e, t);
		}
		function No(e, t) {
			var n = j();
			return Ey === null ? Po(n, e, t) : Fo(n, Ey.memoizedState, e, t);
		}
		function Po(e, t, n) {
			return n === void 0 || Ty & 1073741824 && !($ & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = ol(), Y.lanes |= e, lx |= e, n);
		}
		function Fo(e, t, n, r) {
			return Kh(n, t) ? n : cy.current === null ? !(Ty & 42) || Ty & 1073741824 && !($ & 261930) ? (cb = !0, e.memoizedState = n) : (e = ol(), Y.lanes |= e, lx |= e, t) : (e = Po(e, n, r), Kh(e, t) || (cb = !0), e);
		}
		function Io() {
			z.asyncTransitions--;
		}
		function Lo(e, t, n, r, i) {
			var a = B.p;
			B.p = a !== 0 && a < Wp ? a : Wp;
			var o = z.T, s = {};
			s._updatedFibers = /* @__PURE__ */ new Set(), z.T = s, Zo(e, !1, t, n);
			try {
				var c = i(), l = z.S;
				if (l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function") {
					z.asyncTransitions++, c.then(Io, Io);
					var u = Fi(c, r);
					Xo(e, t, u, al(e));
				} else Xo(e, t, r, al(e));
			} catch (n) {
				Xo(e, t, {
					then: function() {},
					status: "rejected",
					reason: n
				}, al(e));
			} finally {
				B.p = a, o !== null && s.types !== null && (o.types !== null && o.types !== s.types && console.error("We expected inner Transitions to have transferred the outer types set and that you cannot add to the outer Transition while inside the inner.This is a bug in React."), o.types = s.types), z.T = o, o === null && s._updatedFibers && (e = s._updatedFibers.size, s._updatedFibers.clear(), 10 < e && console.warn("Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table."));
			}
		}
		function Ro(e, t, n, r) {
			if (e.tag !== 5) throw Error("Expected the form instance to be a HostComponent. This is a bug in React.");
			var i = zo(e).queue;
			hi(e), Lo(e, i, t, bC, n === null ? f : function() {
				return Bo(e), n(r);
			});
		}
		function zo(e) {
			var t = e.memoizedState;
			if (t !== null) return t;
			t = {
				memoizedState: bC,
				baseState: bC,
				baseQueue: null,
				queue: {
					pending: null,
					lanes: 0,
					dispatch: null,
					lastRenderedReducer: za,
					lastRenderedState: bC
				},
				next: null
			};
			var n = {};
			return t.next = {
				memoizedState: n,
				baseState: n,
				baseQueue: null,
				queue: {
					pending: null,
					lanes: 0,
					dispatch: null,
					lastRenderedReducer: za,
					lastRenderedState: n
				},
				next: null
			}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
		}
		function Bo(e) {
			z.T === null && console.error("requestFormReset was called outside a transition or action. To fix, move to an action, or wrap with startTransition.");
			var t = zo(e);
			t.next === null && (t = e.alternate.memoizedState), Xo(e, t.next.queue, {}, al(e));
		}
		function Vo() {
			var e = Za(!1);
			return e = Lo.bind(null, Y, e.queue, !0, !1), Pa().memoizedState = e, [!1, e];
		}
		function Ho() {
			var e = Va(za)[0], t = j().memoizedState;
			return [typeof e == "boolean" ? e : Ia(e), t];
		}
		function Uo() {
			var e = Ua(za)[0], t = j().memoizedState;
			return [typeof e == "boolean" ? e : Ia(e), t];
		}
		function Wo() {
			return D(xC);
		}
		function Go() {
			var e = Pa(), t = Gb.identifierPrefix;
			if (G) {
				var n = $g, r = Qg;
				n = (r & ~(1 << 32 - Lp(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = jy++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = Py++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		}
		function Ko() {
			return Pa().memoizedState = qo.bind(null, Y);
		}
		function qo(e, t) {
			for (var n = e.return; n !== null;) {
				switch (n.tag) {
					case 24:
					case 3:
						var r = al(n), i = aa(r), a = oa(n, i, r);
						a !== null && (mi(r, "refresh()", e), sl(a, n, r), sa(a, n, r)), e = di(), t != null && a !== null && console.error("The seed argument is not enabled outside experimental channels."), i.payload = { cache: e };
						return;
				}
				n = n.return;
			}
		}
		function Jo(e, t, n) {
			var r = arguments;
			typeof r[3] == "function" && console.error("State updates from the useState() and useReducer() Hooks don't support the second callback argument. To execute a side effect after rendering, declare it in the component body with useEffect()."), r = al(e);
			var i = {
				lane: r,
				revertLane: 0,
				gesture: null,
				action: n,
				hasEagerState: !1,
				eagerState: null,
				next: null
			};
			Qo(e) ? $o(t, i) : (i = _r(e, t, i, r), i !== null && (mi(r, "dispatch()", e), sl(i, e, r), es(i, t, r)));
		}
		function Yo(e, t, n) {
			var r = arguments;
			typeof r[3] == "function" && console.error("State updates from the useState() and useReducer() Hooks don't support the second callback argument. To execute a side effect after rendering, declare it in the component body with useEffect()."), r = al(e), Xo(e, t, n, r) && mi(r, "setState()", e);
		}
		function Xo(e, t, n, r) {
			var i = {
				lane: r,
				revertLane: 0,
				gesture: null,
				action: n,
				hasEagerState: !1,
				eagerState: null,
				next: null
			};
			if (Qo(e)) $o(t, i);
			else {
				var a = e.alternate;
				if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) {
					var o = z.H;
					z.H = Gy;
					try {
						var s = t.lastRenderedState, c = a(s, n);
						if (i.hasEagerState = !0, i.eagerState = c, Kh(c, s)) return gr(e, t, i, 0), Gb === null && hr(), !1;
					} catch {} finally {
						z.H = o;
					}
				}
				if (n = _r(e, t, i, r), n !== null) return sl(n, e, r), es(n, t, r), !0;
			}
			return !1;
		}
		function Zo(e, t, n, r) {
			if (z.T === null && sv === 0 && console.error("An optimistic state update occurred outside a transition or action. To fix, move the update to an action, or wrap with startTransition."), r = {
				lane: 2,
				revertLane: ou(),
				gesture: null,
				action: r,
				hasEagerState: !1,
				eagerState: null,
				next: null
			}, Qo(e)) {
				if (t) throw Error("Cannot update optimistic state while rendering.");
				console.error("Cannot call startTransition while rendering.");
			} else t = _r(e, n, r, 2), t !== null && (mi(2, "setOptimistic()", e), sl(t, e, 2));
		}
		function Qo(e) {
			var t = e.alternate;
			return e === Y || t !== null && t === Y;
		}
		function $o(e, t) {
			ky = Oy = !0;
			var n = e.pending;
			n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
		}
		function es(e, t, n) {
			if (n & 4194048) {
				var r = t.lanes;
				r &= e.pendingLanes, n |= r, t.lanes = n, Ge(e, n);
			}
		}
		function ts(e) {
			if (e !== null && typeof e != "function") {
				var t = String(e);
				rb.has(t) || (rb.add(t), console.error("Expected the last optional `callback` argument to be a function. Instead received: %s.", e));
			}
		}
		function ns(e, t, n, r) {
			var i = e.memoizedState, a = n(r, i);
			if (e.mode & Bg) {
				Pe(!0);
				try {
					a = n(r, i);
				} finally {
					Pe(!1);
				}
			}
			a === void 0 && (t = se(t) || "Component", $y.has(t) || ($y.add(t), console.error("%s.getDerivedStateFromProps(): A valid state object (or null) must be returned. You have returned undefined.", t))), i = a == null ? i : R({}, i, a), e.memoizedState = i, e.lanes === 0 && (e.updateQueue.baseState = i);
		}
		function rs(e, t, n, r, i, a, o) {
			var s = e.stateNode;
			if (typeof s.shouldComponentUpdate == "function") {
				if (n = s.shouldComponentUpdate(r, a, o), e.mode & Bg) {
					Pe(!0);
					try {
						n = s.shouldComponentUpdate(r, a, o);
					} finally {
						Pe(!1);
					}
				}
				return n === void 0 && console.error("%s.shouldComponentUpdate(): Returned undefined instead of a boolean value. Make sure to return true or false.", se(t) || "Component"), n;
			}
			return t.prototype && t.prototype.isPureReactComponent ? !Vn(n, r) || !Vn(i, a) : !0;
		}
		function is(e, t, n, r) {
			var i = t.state;
			typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== i && (e = S(e) || "Component", Jy.has(e) || (Jy.add(e), console.error("%s.componentWillReceiveProps(): Assigning directly to this.state is deprecated (except inside a component's constructor). Use setState instead.", e)), ib.enqueueReplaceState(t, t.state, null));
		}
		function as(e, t) {
			var n = t;
			if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
			if (e = e.defaultProps) for (var i in n === t && (n = R({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
			return n;
		}
		function os(e) {
			mg(e), console.warn("%s\n\n%s\n", ab ? "An error occurred in the <" + ab + "> component." : "An error occurred in one of your React components.", "Consider adding an error boundary to your tree to customize error handling behavior.\nVisit https://react.dev/link/error-boundaries to learn more about error boundaries.");
		}
		function ss(e) {
			var t = ab ? "The above error occurred in the <" + ab + "> component." : "The above error occurred in one of your React components.", n = "React will try to recreate this component tree from scratch using the error boundary you provided, " + ((ob || "Anonymous") + ".");
			if (typeof e == "object" && e && typeof e.environmentName == "string") {
				var r = e.environmentName;
				e = [
					"%o\n\n%s\n\n%s\n",
					e,
					t,
					n
				].slice(0), typeof e[0] == "string" ? e.splice(0, 1, SC + " " + e[0], CC, TC + r + TC, wC) : e.splice(0, 0, SC, CC, TC + r + TC, wC), e.unshift(console), r = EC.apply(console.error, e), r();
			} else console.error("%o\n\n%s\n\n%s\n", e, t, n);
		}
		function cs(e) {
			mg(e);
		}
		function ls(e, t) {
			try {
				ab = t.source ? S(t.source) : null, ob = null;
				var n = t.value;
				if (z.actQueue !== null) z.thrownErrors.push(n);
				else {
					var r = e.onUncaughtError;
					r(n, { componentStack: t.stack });
				}
			} catch (e) {
				setTimeout(function() {
					throw e;
				});
			}
		}
		function us(e, t, n) {
			try {
				ab = n.source ? S(n.source) : null, ob = S(t);
				var r = e.onCaughtError;
				r(n.value, {
					componentStack: n.stack,
					errorBoundary: t.tag === 1 ? t.stateNode : null
				});
			} catch (e) {
				setTimeout(function() {
					throw e;
				});
			}
		}
		function ds(e, t, n) {
			return n = aa(n), n.tag = ry, n.payload = { element: null }, n.callback = function() {
				E(t.source, ls, e, t);
			}, n;
		}
		function fs(e) {
			return e = aa(e), e.tag = ry, e;
		}
		function ps(e, t, n, r) {
			var i = n.type.getDerivedStateFromError;
			if (typeof i == "function") {
				var a = r.value;
				e.payload = function() {
					return i(a);
				}, e.callback = function() {
					wr(n), E(r.source, us, t, n, r);
				};
			}
			var o = n.stateNode;
			o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
				wr(n), E(r.source, us, t, n, r), typeof i != "function" && (wx === null ? wx = /* @__PURE__ */ new Set([this]) : wx.add(this)), Av(this, r), typeof i == "function" || !(n.lanes & 2) && console.error("%s: Error boundaries should implement getDerivedStateFromError(). In that method, return a state update to display an error message or fallback UI.", S(n) || "Unknown");
			});
		}
		function ms(e, t, n, r, i) {
			if (n.flags |= 32768, Ip && Zl(e, i), typeof r == "object" && r && typeof r.then == "function") {
				if (t = n.alternate, t !== null && oi(t, n, i, !0), G && (n_ = !0), n = uy.current, n !== null) {
					switch (n.tag) {
						case 31:
						case 13: return dy === null ? xl() : n.alternate === null && cx === Rb && (cx = Vb), n.flags &= -257, n.flags |= 65536, n.lanes = i, r === Hv ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), Hl(e, r, i)), !1;
						case 22: return n.flags |= 65536, r === Hv ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
							transitions: null,
							markerInstances: null,
							retryQueue: /* @__PURE__ */ new Set([r])
						}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r)), Hl(e, r, i)), !1;
					}
					throw Error("Unexpected Suspense handler tag (" + n.tag + "). This is a bug in React.");
				}
				return Hl(e, r, i), xl(), !1;
			}
			if (G) return n_ = !0, t = uy.current, t === null ? (r !== o_ && $r(Ir(Error("There was an error while hydrating but React was able to recover by instead client rendering the entire root.", { cause: r }), n)), e = e.current.alternate, e.flags |= 65536, i &= -i, e.lanes |= i, r = Ir(r, n), i = ds(e.stateNode, r, i), ca(e, i), cx !== Hb && (cx = Bb)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = i, r !== o_ && $r(Ir(Error("There was an error while hydrating but React was able to recover by instead client rendering from the nearest Suspense boundary.", { cause: r }), n))), !1;
			var a = Ir(Error("There was an error during concurrent rendering but React was able to recover by instead synchronously rendering the entire root.", { cause: r }), n);
			if (mx === null ? mx = [a] : mx.push(a), cx !== Hb && (cx = Bb), t === null) return !0;
			r = Ir(r, n), n = t;
			do {
				switch (n.tag) {
					case 3: return n.flags |= 65536, e = i & -i, n.lanes |= e, e = ds(n.stateNode, r, e), ca(n, e), !1;
					case 1: if (t = n.type, a = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || a !== null && typeof a.componentDidCatch == "function" && (wx === null || !wx.has(a)))) return n.flags |= 65536, i &= -i, n.lanes |= i, i = fs(i), ps(i, e, n, r), ca(n, i), !1;
				}
				n = n.return;
			} while (n !== null);
			return !1;
		}
		function hs(e, t, n, r) {
			t.child = e === null ? $v(t, null, n, r) : Qv(t, e.child, n, r);
		}
		function gs(e, t, n, r, i) {
			n = n.render;
			var a = t.ref;
			if ("ref" in r) {
				var o = {};
				for (var s in r) s !== "ref" && (o[s] = r[s]);
			} else o = r;
			return ci(t), r = Da(e, t, n, o, a, i), s = ja(), e !== null && !cb ? (Ma(e, t, i), Bs(e, t, i)) : (G && s && zr(t), t.flags |= 1, hs(e, t, r, i), t.child);
		}
		function _s(e, t, n, r, i) {
			if (e === null) {
				var a = n.type;
				return typeof a == "function" && !Dr(a) && a.defaultProps === void 0 && n.compare === null ? (n = xr(a), t.tag = 15, t.type = n, As(t, a), vs(e, t, n, r, i)) : (e = Ar(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
			}
			if (a = e.child, !Vs(e, i)) {
				var o = a.memoizedProps;
				if (n = n.compare, n = n === null ? Vn : n, n(o, r) && e.ref === t.ref) return Bs(e, t, i);
			}
			return t.flags |= 1, e = Or(a, r), e.ref = t.ref, e.return = t, t.child = e;
		}
		function vs(e, t, n, r, i) {
			if (e !== null) {
				var a = e.memoizedProps;
				if (Vn(a, r) && e.ref === t.ref && t.type === e.type) if (cb = !1, t.pendingProps = r = a, Vs(e, i)) e.flags & 131072 && (cb = !0);
				else return t.lanes = e.lanes, Bs(e, t, i);
			}
			return Es(e, t, n, r, i);
		}
		function ys(e, t, n, r) {
			var i = r.children, a = e === null ? null : e.memoizedState;
			if (e === null && t.stateNode === null && (t.stateNode = {
				_visibility: jg,
				_pendingMarkers: null,
				_retryCache: null,
				_transitions: null
			}), r.mode === "hidden") {
				if (t.flags & 128) {
					if (a = a === null ? n : a.baseLanes | n, e !== null) {
						for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
						r = i & ~a;
					} else r = 0, t.child = null;
					return xs(e, t, a, n, r);
				}
				if (n & 536870912) t.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, e !== null && Li(t, a === null ? null : a.cachePool), a === null ? ha(t) : ma(t, a), ya(t);
				else return r = t.lanes = 536870912, xs(e, t, a === null ? n : a.baseLanes | n, n, r);
			} else a === null ? (e !== null && Li(t, null), ha(t), ba(t)) : (Li(t, a.cachePool), ma(t, a), ba(t), t.memoizedState = null);
			return hs(e, t, i, n), t.child;
		}
		function bs(e, t) {
			return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
				_visibility: jg,
				_pendingMarkers: null,
				_retryCache: null,
				_transitions: null
			}), t.sibling;
		}
		function xs(e, t, n, r, i) {
			var a = Ii();
			return a = a === null ? null : {
				parent: g_._currentValue,
				pool: a
			}, t.memoizedState = {
				baseLanes: n,
				cachePool: a
			}, e !== null && Li(t, null), ha(t), ya(t), e !== null && oi(e, t, r, !0), t.childLanes = i, null;
		}
		function Ss(e, t) {
			var n = t.hidden;
			return n !== void 0 && console.error("<Activity> doesn't accept a hidden prop. Use mode=\"hidden\" instead.\n- <Activity %s>\n+ <Activity %s>", !0 === n ? "hidden" : !1 === n ? "hidden={false}" : "hidden={...}", n ? "mode=\"hidden\"" : "mode=\"visible\""), t = Fs({
				mode: t.mode,
				children: t.children
			}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
		}
		function Cs(e, t, n) {
			return Qv(t, e.child, null, n), e = Ss(t, t.pendingProps), e.flags |= 2, xa(t), t.memoizedState = null, e;
		}
		function ws(e, t, n) {
			var r = t.pendingProps, i = (t.flags & 128) != 0;
			if (t.flags &= -129, e === null) {
				if (G) {
					if (r.mode === "hidden") return e = Ss(t, r), t.lanes = 536870912, bs(null, e);
					if (va(t), (e = t_) ? (n = _d(e, a_), n = n !== null && n.data === AS ? n : null, n !== null && (r = {
						dehydrated: n,
						treeContext: Vr(),
						retryLane: 536870912,
						hydrationErrors: null
					}, t.memoizedState = r, r = Pr(n), r.return = t, t.child = r, e_ = t, t_ = null)) : n = null, n === null) throw Kr(t, e), qr(t);
					return t.lanes = 536870912, null;
				}
				return Ss(t, r);
			}
			var a = e.memoizedState;
			if (a !== null) {
				var o = a.dehydrated;
				if (va(t), i) if (t.flags & 256) t.flags &= -257, t = Cs(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error("Client rendering an Activity suspended it again. This is a bug in React.");
				else if (Gr(), n & 536870912 && bl(t), cb || oi(e, t, n, !1), i = (n & e.childLanes) !== 0, cb || i) {
					if (r = Gb, r !== null && (o = Ke(r, n), o !== 0 && o !== a.retryLane)) throw a.retryLane = o, vr(e, o), sl(r, e, o), sb;
					xl(), t = Cs(e, t, n);
				} else e = a.treeContext, t_ = xd(o.nextSibling), e_ = t, G = !0, i_ = null, n_ = !1, r_ = null, a_ = !1, e !== null && Hr(t, e), t = Ss(t, r), t.flags |= 4096;
				return t;
			}
			return a = e.child, r = {
				mode: r.mode,
				children: r.children
			}, n & 536870912 && (n & e.lanes) !== 0 && bl(t), e = Or(a, r), e.ref = t.ref, t.child = e, e.return = t, e;
		}
		function Ts(e, t) {
			var n = t.ref;
			if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
			else {
				if (typeof n != "function" && typeof n != "object") throw Error("Expected ref to be a function, an object returned by React.createRef(), or undefined/null.");
				(e === null || e.ref !== n) && (t.flags |= 4194816);
			}
		}
		function Es(e, t, n, r, i) {
			if (n.prototype && typeof n.prototype.render == "function") {
				var a = se(n) || "Unknown";
				lb[a] || (console.error("The <%s /> component appears to have a render method, but doesn't extend React.Component. This is likely to cause errors. Change %s to extend React.Component instead.", a, a), lb[a] = !0);
			}
			return t.mode & Bg && dv.recordLegacyContextWarning(t, null), e === null && (As(t, t.type), n.contextTypes && (a = se(n) || "Unknown", db[a] || (db[a] = !0, console.error("%s uses the legacy contextTypes API which was removed in React 19. Use React.createContext() with React.useContext() instead. (https://react.dev/link/legacy-context)", a)))), ci(t), n = Da(e, t, n, r, void 0, i), r = ja(), e !== null && !cb ? (Ma(e, t, i), Bs(e, t, i)) : (G && r && zr(t), t.flags |= 1, hs(e, t, n, i), t.child);
		}
		function Ds(e, t, n, r, i, a) {
			return ci(t), Ly = -1, Ry = e !== null && e.type !== t.type, t.updateQueue = null, n = ka(t, r, n, i), Oa(e, t), r = ja(), e !== null && !cb ? (Ma(e, t, a), Bs(e, t, a)) : (G && r && zr(t), t.flags |= 1, hs(e, t, n, a), t.child);
		}
		function Os(e, t, n, r, i) {
			switch (s(t)) {
				case !1:
					var a = t.stateNode, o = new t.type(t.memoizedProps, a.context).state;
					a.updater.enqueueSetState(a, o, null);
					break;
				case !0:
					t.flags |= 128, t.flags |= 65536, a = Error("Simulated error coming from DevTools");
					var c = i & -i;
					if (t.lanes |= c, o = Gb, o === null) throw Error("Expected a work-in-progress root. This is a bug in React. Please file an issue.");
					c = fs(c), ps(c, o, t, Ir(a, t)), ca(t, c);
			}
			if (ci(t), t.stateNode === null) {
				if (o = Ig, a = n.contextType, "contextType" in n && a !== null && (a === void 0 || a.$$typeof !== Bf) && !nb.has(n) && (nb.add(n), c = a === void 0 ? " However, it is set to undefined. This can be caused by a typo or by mixing up named and default imports. This can also happen due to a circular dependency, so try moving the createContext() call to a separate file." : typeof a == "object" ? a.$$typeof === zf ? " Did you accidentally pass the Context.Consumer instead?" : " However, it is set to an object with keys {" + Object.keys(a).join(", ") + "}." : " However, it is set to a " + typeof a + ".", console.error("%s defines an invalid contextType. contextType should point to the Context object returned by React.createContext().%s", se(n) || "Component", c)), typeof a == "object" && a && (o = D(a)), a = new n(r, o), t.mode & Bg) {
					Pe(!0);
					try {
						a = new n(r, o);
					} finally {
						Pe(!1);
					}
				}
				if (o = t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = ib, t.stateNode = a, a._reactInternals = t, a._reactInternalInstance = qy, typeof n.getDerivedStateFromProps == "function" && o === null && (o = se(n) || "Component", Yy.has(o) || (Yy.add(o), console.error("`%s` uses `getDerivedStateFromProps` but its initial state is %s. This is not recommended. Instead, define the initial state by assigning an object to `this.state` in the constructor of `%s`. This ensures that `getDerivedStateFromProps` arguments have a consistent shape.", o, a.state === null ? "null" : "undefined", o))), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function") {
					var l = c = o = null;
					if (typeof a.componentWillMount == "function" && !0 !== a.componentWillMount.__suppressDeprecationWarning ? o = "componentWillMount" : typeof a.UNSAFE_componentWillMount == "function" && (o = "UNSAFE_componentWillMount"), typeof a.componentWillReceiveProps == "function" && !0 !== a.componentWillReceiveProps.__suppressDeprecationWarning ? c = "componentWillReceiveProps" : typeof a.UNSAFE_componentWillReceiveProps == "function" && (c = "UNSAFE_componentWillReceiveProps"), typeof a.componentWillUpdate == "function" && !0 !== a.componentWillUpdate.__suppressDeprecationWarning ? l = "componentWillUpdate" : typeof a.UNSAFE_componentWillUpdate == "function" && (l = "UNSAFE_componentWillUpdate"), o !== null || c !== null || l !== null) {
						a = se(n) || "Component";
						var u = typeof n.getDerivedStateFromProps == "function" ? "getDerivedStateFromProps()" : "getSnapshotBeforeUpdate()";
						Zy.has(a) || (Zy.add(a), console.error("Unsafe legacy lifecycles will not be called for components using new component APIs.\n\n%s uses %s but also contains the following legacy lifecycles:%s%s%s\n\nThe above lifecycles should be removed. Learn more about this warning here:\nhttps://react.dev/link/unsafe-component-lifecycles", a, u, o === null ? "" : "\n  " + o, c === null ? "" : "\n  " + c, l === null ? "" : "\n  " + l));
					}
				}
				a = t.stateNode, o = se(n) || "Component", a.render || (n.prototype && typeof n.prototype.render == "function" ? console.error("No `render` method found on the %s instance: did you accidentally return an object from the constructor?", o) : console.error("No `render` method found on the %s instance: you may have forgotten to define `render`.", o)), !a.getInitialState || a.getInitialState.isReactClassApproved || a.state || console.error("getInitialState was defined on %s, a plain JavaScript class. This is only supported for classes created using React.createClass. Did you mean to define a state property instead?", o), a.getDefaultProps && !a.getDefaultProps.isReactClassApproved && console.error("getDefaultProps was defined on %s, a plain JavaScript class. This is only supported for classes created using React.createClass. Use a static property to define defaultProps instead.", o), a.contextType && console.error("contextType was defined as an instance property on %s. Use a static property to define contextType instead.", o), n.childContextTypes && !tb.has(n) && (tb.add(n), console.error("%s uses the legacy childContextTypes API which was removed in React 19. Use React.createContext() instead. (https://react.dev/link/legacy-context)", o)), n.contextTypes && !eb.has(n) && (eb.add(n), console.error("%s uses the legacy contextTypes API which was removed in React 19. Use React.createContext() with static contextType instead. (https://react.dev/link/legacy-context)", o)), typeof a.componentShouldUpdate == "function" && console.error("%s has a method called componentShouldUpdate(). Did you mean shouldComponentUpdate()? The name is phrased as a question because the function is expected to return a value.", o), n.prototype && n.prototype.isPureReactComponent && a.shouldComponentUpdate !== void 0 && console.error("%s has a method called shouldComponentUpdate(). shouldComponentUpdate should not be used when extending React.PureComponent. Please extend React.Component if shouldComponentUpdate is used.", se(n) || "A pure component"), typeof a.componentDidUnmount == "function" && console.error("%s has a method called componentDidUnmount(). But there is no such lifecycle method. Did you mean componentWillUnmount()?", o), typeof a.componentDidReceiveProps == "function" && console.error("%s has a method called componentDidReceiveProps(). But there is no such lifecycle method. If you meant to update the state in response to changing props, use componentWillReceiveProps(). If you meant to fetch data or run side-effects or mutations after React has updated the UI, use componentDidUpdate().", o), typeof a.componentWillRecieveProps == "function" && console.error("%s has a method called componentWillRecieveProps(). Did you mean componentWillReceiveProps()?", o), typeof a.UNSAFE_componentWillRecieveProps == "function" && console.error("%s has a method called UNSAFE_componentWillRecieveProps(). Did you mean UNSAFE_componentWillReceiveProps()?", o), c = a.props !== r, a.props !== void 0 && c && console.error("When calling super() in `%s`, make sure to pass up the same props that your component's constructor was passed.", o), a.defaultProps && console.error("Setting defaultProps as an instance property on %s is not supported and will be ignored. Instead, define defaultProps as a static property on %s.", o, o), typeof a.getSnapshotBeforeUpdate != "function" || typeof a.componentDidUpdate == "function" || Xy.has(n) || (Xy.add(n), console.error("%s: getSnapshotBeforeUpdate() should be used with componentDidUpdate(). This component defines getSnapshotBeforeUpdate() only.", se(n))), typeof a.getDerivedStateFromProps == "function" && console.error("%s: getDerivedStateFromProps() is defined as an instance method and will be ignored. Instead, declare it as a static method.", o), typeof a.getDerivedStateFromError == "function" && console.error("%s: getDerivedStateFromError() is defined as an instance method and will be ignored. Instead, declare it as a static method.", o), typeof n.getSnapshotBeforeUpdate == "function" && console.error("%s: getSnapshotBeforeUpdate() is defined as a static method and will be ignored. Instead, declare it as an instance method.", o), (c = a.state) && (typeof c != "object" || Xf(c)) && console.error("%s.state: must be set to an object or null", o), typeof a.getChildContext == "function" && typeof n.childContextTypes != "object" && console.error("%s.getChildContext(): childContextTypes must be defined in order to use getChildContext().", o), a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, ra(t), o = n.contextType, a.context = typeof o == "object" && o ? D(o) : Ig, a.state === r && (o = se(n) || "Component", Qy.has(o) || (Qy.add(o), console.error("%s: It is not recommended to assign props directly to state because updates to props won't be reflected in state. In most cases, it is better to use props directly.", o))), t.mode & Bg && dv.recordLegacyContextWarning(t, a), dv.recordUnsafeLifecycleWarnings(t, a), a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (ns(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && (console.error("%s.componentWillMount(): Assigning directly to this.state is deprecated (except inside a component's constructor). Use setState instead.", S(t) || "Component"), ib.enqueueReplaceState(a, a.state, null)), ua(t, r, a, i), la(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), (t.mode & Vg) !== U && (t.flags |= 134217728), a = !0;
			} else if (e === null) {
				a = t.stateNode;
				var d = t.memoizedProps;
				c = as(n, d), a.props = c;
				var f = a.context;
				l = n.contextType, o = Ig, typeof l == "object" && l && (o = D(l)), u = n.getDerivedStateFromProps, l = typeof u == "function" || typeof a.getSnapshotBeforeUpdate == "function", d = t.pendingProps !== d, l || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (d || f !== o) && is(t, a, r, o), iy = !1;
				var p = t.memoizedState;
				a.state = p, ua(t, r, a, i), la(), f = t.memoizedState, d || p !== f || iy ? (typeof u == "function" && (ns(t, n, u, r), f = t.memoizedState), (c = iy || rs(t, n, c, r, p, f, o)) ? (l || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308), (t.mode & Vg) !== U && (t.flags |= 134217728)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), (t.mode & Vg) !== U && (t.flags |= 134217728), t.memoizedProps = r, t.memoizedState = f), a.props = r, a.state = f, a.context = o, a = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), (t.mode & Vg) !== U && (t.flags |= 134217728), a = !1);
			} else {
				a = t.stateNode, ia(e, t), o = t.memoizedProps, l = as(n, o), a.props = l, u = t.pendingProps, p = a.context, f = n.contextType, c = Ig, typeof f == "object" && f && (c = D(f)), d = n.getDerivedStateFromProps, (f = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== u || p !== c) && is(t, a, r, c), iy = !1, p = t.memoizedState, a.state = p, ua(t, r, a, i), la();
				var m = t.memoizedState;
				o !== u || p !== m || iy || e !== null && e.dependencies !== null && si(e.dependencies) ? (typeof d == "function" && (ns(t, n, d, r), m = t.memoizedState), (l = iy || rs(t, n, l, r, p, m, c) || e !== null && e.dependencies !== null && si(e.dependencies)) ? (f || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, m, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, m, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && p === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && p === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = m), a.props = r, a.state = m, a.context = c, a = l) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && p === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && p === e.memoizedState || (t.flags |= 1024), a = !1);
			}
			if (c = a, Ts(e, t), o = (t.flags & 128) != 0, c || o) {
				if (c = t.stateNode, Ee(t), o && typeof n.getDerivedStateFromError != "function") n = null, T_ = -1;
				else if (n = wv(c), t.mode & Bg) {
					Pe(!0);
					try {
						wv(c);
					} finally {
						Pe(!1);
					}
				}
				t.flags |= 1, e !== null && o ? (t.child = Qv(t, e.child, null, i), t.child = Qv(t, null, n, i)) : hs(e, t, n, i), t.memoizedState = c.state, e = t.child;
			} else e = Bs(e, t, i);
			return i = t.stateNode, a && i.props !== r && (pb || console.error("It looks like %s is reassigning its own `this.props` while rendering. This is not supported and can lead to confusing bugs.", S(t) || "a component"), pb = !0), e;
		}
		function ks(e, t, n, r) {
			return Zr(), t.flags |= 256, hs(e, t, n, r), t.child;
		}
		function As(e, t) {
			t && t.childContextTypes && console.error("childContextTypes cannot be defined on a function component.\n  %s.childContextTypes = ...", t.displayName || t.name || "Component"), typeof t.getDerivedStateFromProps == "function" && (e = se(t) || "Unknown", fb[e] || (console.error("%s: Function components do not support getDerivedStateFromProps.", e), fb[e] = !0)), typeof t.contextType == "object" && t.contextType !== null && (t = se(t) || "Unknown", ub[t] || (console.error("%s: Function components do not support contextType.", t), ub[t] = !0));
		}
		function js(e) {
			return {
				baseLanes: e,
				cachePool: Ri()
			};
		}
		function Ms(e, t, n) {
			return e = e === null ? 0 : e.childLanes & ~n, t && (e |= fx), e;
		}
		function Ns(e, t, n) {
			var r, i = t.pendingProps;
			o(t) && (t.flags |= 128);
			var a = !1, s = (t.flags & 128) != 0;
			if ((r = s) || (r = e !== null && e.memoizedState === null ? !1 : (my.current & py) !== 0), r && (a = !0, t.flags &= -129), r = (t.flags & 32) != 0, t.flags &= -33, e === null) {
				if (G) {
					if (a ? _a(t) : ba(t), (e = t_) ? (n = _d(e, a_), n = n !== null && n.data !== AS ? n : null, n !== null && (r = {
						dehydrated: n,
						treeContext: Vr(),
						retryLane: 536870912,
						hydrationErrors: null
					}, t.memoizedState = r, r = Pr(n), r.return = t, t.child = r, e_ = t, t_ = null)) : n = null, n === null) throw Kr(t, e), qr(t);
					return yd(n) ? t.lanes = 32 : t.lanes = 536870912, null;
				}
				var c = i.children;
				if (i = i.fallback, a) {
					ba(t);
					var l = t.mode;
					return c = Fs({
						mode: "hidden",
						children: c
					}, l), i = Mr(i, l, n, null), c.return = t, i.return = t, c.sibling = i, t.child = c, i = t.child, i.memoizedState = js(n), i.childLanes = Ms(e, r, n), t.memoizedState = gb, bs(null, i);
				}
				return _a(t), Ps(t, c);
			}
			var u = e.memoizedState;
			if (u !== null) {
				var d = u.dehydrated;
				if (d !== null) {
					if (s) t.flags & 256 ? (_a(t), t.flags &= -257, t = Is(e, t, n)) : t.memoizedState === null ? (ba(t), c = i.fallback, l = t.mode, i = Fs({
						mode: "visible",
						children: i.children
					}, l), c = Mr(c, l, n, null), c.flags |= 2, i.return = t, c.return = t, i.sibling = c, t.child = i, Qv(t, e.child, null, n), i = t.child, i.memoizedState = js(n), i.childLanes = Ms(e, r, n), t.memoizedState = gb, t = bs(null, i)) : (ba(t), t.child = e.child, t.flags |= 128, t = null);
					else if (_a(t), Gr(), n & 536870912 && bl(t), yd(d)) {
						if (r = d.nextSibling && d.nextSibling.dataset, r) {
							c = r.dgst;
							var f = r.msg;
							l = r.stck;
							var p = r.cstck;
						}
						a = f, r = c, i = l, d = p, c = a, l = d, c = Error(c || "The server could not finish this Suspense boundary, likely due to an error during server rendering. Switched to client rendering."), c.stack = i || "", c.digest = r, r = l === void 0 ? null : l, i = {
							value: c,
							source: null,
							stack: r
						}, typeof r == "string" && Wg.set(c, i), $r(i), t = Is(e, t, n);
					} else if (cb || oi(e, t, n, !1), r = (n & e.childLanes) !== 0, cb || r) {
						if (r = Gb, r !== null && (i = Ke(r, n), i !== 0 && i !== u.retryLane)) throw u.retryLane = i, vr(e, i), sl(r, e, i), sb;
						vd(d) || xl(), t = Is(e, t, n);
					} else vd(d) ? (t.flags |= 192, t.child = e.child, t = null) : (e = u.treeContext, t_ = xd(d.nextSibling), e_ = t, G = !0, i_ = null, n_ = !1, r_ = null, a_ = !1, e !== null && Hr(t, e), t = Ps(t, i.children), t.flags |= 4096);
					return t;
				}
			}
			return a ? (ba(t), c = i.fallback, l = t.mode, p = e.child, d = p.sibling, i = Or(p, {
				mode: "hidden",
				children: i.children
			}), i.subtreeFlags = p.subtreeFlags & 65011712, d === null ? (c = Mr(c, l, n, null), c.flags |= 2) : c = Or(d, c), c.return = t, i.return = t, i.sibling = c, t.child = i, bs(null, i), i = t.child, c = e.child.memoizedState, c === null ? c = js(n) : (l = c.cachePool, l === null ? l = Ri() : (p = g_._currentValue, l = l.parent === p ? l : {
				parent: p,
				pool: p
			}), c = {
				baseLanes: c.baseLanes | n,
				cachePool: l
			}), i.memoizedState = c, i.childLanes = Ms(e, r, n), t.memoizedState = gb, bs(e.child, i)) : (u !== null && (n & 62914560) === n && (n & e.lanes) !== 0 && bl(t), _a(t), n = e.child, e = n.sibling, n = Or(n, {
				mode: "visible",
				children: i.children
			}), n.return = t, n.sibling = null, e !== null && (r = t.deletions, r === null ? (t.deletions = [e], t.flags |= 16) : r.push(e)), t.child = n, t.memoizedState = null, n);
		}
		function Ps(e, t) {
			return t = Fs({
				mode: "visible",
				children: t
			}, e.mode), t.return = e, e.child = t;
		}
		function Fs(e, t) {
			return e = h(22, e, null, t), e.lanes = 0, e;
		}
		function Is(e, t, n) {
			return Qv(t, e.child, null, n), e = Ps(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
		}
		function Ls(e, t, n) {
			e.lanes |= t;
			var r = e.alternate;
			r !== null && (r.lanes |= t), ii(e.return, t, n);
		}
		function Rs(e, t, n, r, i, a) {
			var o = e.memoizedState;
			o === null ? e.memoizedState = {
				isBackwards: t,
				rendering: null,
				renderingStartTime: 0,
				last: r,
				tail: n,
				tailMode: i,
				treeForkCount: a
			} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
		}
		function zs(e, t, n) {
			var r = t.pendingProps, i = r.revealOrder, a = r.tail, o = r.children, s = my.current;
			if ((r = (s & py) !== 0) ? (s = s & fy | py, t.flags |= 128) : s &= fy, de(my, s, t), s = i ?? "null", i !== "forwards" && i !== "unstable_legacy-backwards" && i !== "together" && i !== "independent" && !mb[s]) if (mb[s] = !0, i == null) console.error("The default for the <SuspenseList revealOrder=\"...\"> prop is changing. To be future compatible you must explictly specify either \"independent\" (the current default), \"together\", \"forwards\" or \"legacy_unstable-backwards\".");
			else if (i === "backwards") console.error("The rendering order of <SuspenseList revealOrder=\"backwards\"> is changing. To be future compatible you must specify revealOrder=\"legacy_unstable-backwards\" instead.");
			else if (typeof i == "string") switch (i.toLowerCase()) {
				case "together":
				case "forwards":
				case "backwards":
				case "independent":
					console.error("\"%s\" is not a valid value for revealOrder on <SuspenseList />. Use lowercase \"%s\" instead.", i, i.toLowerCase());
					break;
				case "forward":
				case "backward":
					console.error("\"%s\" is not a valid value for revealOrder on <SuspenseList />. React uses the -s suffix in the spelling. Use \"%ss\" instead.", i, i.toLowerCase());
					break;
				default: console.error("\"%s\" is not a supported revealOrder on <SuspenseList />. Did you mean \"independent\", \"together\", \"forwards\" or \"backwards\"?", i);
			}
			else console.error("%s is not a supported value for revealOrder on <SuspenseList />. Did you mean \"independent\", \"together\", \"forwards\" or \"backwards\"?", i);
			s = a ?? "null", hb[s] || (a == null ? (i === "forwards" || i === "backwards" || i === "unstable_legacy-backwards") && (hb[s] = !0, console.error("The default for the <SuspenseList tail=\"...\"> prop is changing. To be future compatible you must explictly specify either \"visible\" (the current default), \"collapsed\" or \"hidden\".")) : a !== "visible" && a !== "collapsed" && a !== "hidden" ? (hb[s] = !0, console.error("\"%s\" is not a supported value for tail on <SuspenseList />. Did you mean \"visible\", \"collapsed\" or \"hidden\"?", a)) : i !== "forwards" && i !== "backwards" && i !== "unstable_legacy-backwards" && (hb[s] = !0, console.error("<SuspenseList tail=\"%s\" /> is only valid if revealOrder is \"forwards\" or \"backwards\". Did you mean to specify revealOrder=\"forwards\"?", a)));
			a: if ((i === "forwards" || i === "backwards" || i === "unstable_legacy-backwards") && o != null && !1 !== o) if (Xf(o)) {
				for (s = 0; s < o.length; s++) if (!na(o[s], s)) break a;
			} else if (s = x(o), typeof s == "function") {
				if (s = s.call(o)) for (var c = s.next(), l = 0; !c.done; c = s.next()) {
					if (!na(c.value, l)) break a;
					l++;
				}
			} else console.error("A single row was passed to a <SuspenseList revealOrder=\"%s\" />. This is not useful since it needs multiple rows. Did you mean to pass multiple children or an array?", i);
			if (hs(e, t, o, n), G ? (Ur(), o = Jg) : o = 0, !r && e !== null && e.flags & 128) a: for (e = t.child; e !== null;) {
				if (e.tag === 13) e.memoizedState !== null && Ls(e, n, t);
				else if (e.tag === 19) Ls(e, n, t);
				else if (e.child !== null) {
					e.child.return = e, e = e.child;
					continue;
				}
				if (e === t) break a;
				for (; e.sibling === null;) {
					if (e.return === null || e.return === t) break a;
					e = e.return;
				}
				e.sibling.return = e.return, e = e.sibling;
			}
			switch (i) {
				case "forwards":
					for (n = t.child, i = null; n !== null;) e = n.alternate, e !== null && Sa(e) === null && (i = n), n = n.sibling;
					n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), Rs(t, !1, i, n, a, o);
					break;
				case "backwards":
				case "unstable_legacy-backwards":
					for (n = null, i = t.child, t.child = null; i !== null;) {
						if (e = i.alternate, e !== null && Sa(e) === null) {
							t.child = i;
							break;
						}
						e = i.sibling, i.sibling = n, n = i, i = e;
					}
					Rs(t, !0, n, null, a, o);
					break;
				case "together":
					Rs(t, !1, null, null, void 0, o);
					break;
				default: t.memoizedState = null;
			}
			return t.child;
		}
		function Bs(e, t, n) {
			if (e !== null && (t.dependencies = e.dependencies), T_ = -1, lx |= t.lanes, (n & t.childLanes) === 0) if (e !== null) {
				if (oi(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
			if (e !== null && t.child !== e.child) throw Error("Resuming work not yet implemented.");
			if (t.child !== null) {
				for (e = t.child, n = Or(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = Or(e, e.pendingProps), n.return = t;
				n.sibling = null;
			}
			return t.child;
		}
		function Vs(e, t) {
			return (e.lanes & t) === 0 ? (e = e.dependencies, !!(e !== null && si(e))) : !0;
		}
		function Hs(e, t, n) {
			switch (t.tag) {
				case 3:
					pe(t, t.stateNode.containerInfo), ni(t, g_, e.memoizedState.cache), Zr();
					break;
				case 27:
				case 5:
					w(t);
					break;
				case 4:
					pe(t, t.stateNode.containerInfo);
					break;
				case 10:
					ni(t, t.type, t.memoizedProps.value);
					break;
				case 12:
					(n & t.childLanes) !== 0 && (t.flags |= 4), t.flags |= 2048;
					var r = t.stateNode;
					r.effectDuration = -0, r.passiveEffectDuration = -0;
					break;
				case 31:
					if (t.memoizedState !== null) return t.flags |= 128, va(t), null;
					break;
				case 13:
					if (r = t.memoizedState, r !== null) return r.dehydrated === null ? (n & t.child.childLanes) === 0 ? (_a(t), e = Bs(e, t, n), e === null ? null : e.sibling) : Ns(e, t, n) : (_a(t), t.flags |= 128, null);
					_a(t);
					break;
				case 19:
					var i = (e.flags & 128) != 0;
					if (r = (n & t.childLanes) !== 0, r ||= (oi(e, t, n, !1), (n & t.childLanes) !== 0), i) {
						if (r) return zs(e, t, n);
						t.flags |= 128;
					}
					if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), de(my, my.current, t), r) break;
					return null;
				case 22: return t.lanes = 0, ys(e, t, n, t.pendingProps);
				case 24: ni(t, g_, e.memoizedState.cache);
			}
			return Bs(e, t, n);
		}
		function Us(e, t, n) {
			if (t._debugNeedsRemount && e !== null) {
				n = Ar(t.type, t.key, t.pendingProps, t._debugOwner || null, t.mode, t.lanes), n._debugStack = t._debugStack, n._debugTask = t._debugTask;
				var r = t.return;
				if (r === null) throw Error("Cannot swap the root fiber.");
				if (e.alternate = null, t.alternate = null, n.index = t.index, n.sibling = t.sibling, n.return = t.return, n.ref = t.ref, n._debugInfo = t._debugInfo, t === r.child) r.child = n;
				else {
					var i = r.child;
					if (i === null) throw Error("Expected parent to have a child.");
					for (; i.sibling !== t;) if (i = i.sibling, i === null) throw Error("Expected to find the previous sibling.");
					i.sibling = n;
				}
				return t = r.deletions, t === null ? (r.deletions = [e], r.flags |= 16) : t.push(e), n.flags |= 2, n;
			}
			if (e !== null) if (e.memoizedProps !== t.pendingProps || t.type !== e.type) cb = !0;
			else {
				if (!Vs(e, n) && !(t.flags & 128)) return cb = !1, Hs(e, t, n);
				cb = !!(e.flags & 131072);
			}
			else cb = !1, (r = G) && (Ur(), r = (t.flags & 1048576) != 0), r && (r = t.index, Ur(), Rr(t, Jg, r));
			switch (t.lanes = 0, t.tag) {
				case 16:
					a: if (r = t.pendingProps, e = Hi(t.elementType), t.type = e, typeof e == "function") Dr(e) ? (r = as(e, r), t.tag = 1, t.type = e = xr(e), t = Os(null, t, e, r, n)) : (t.tag = 0, As(t, e), t.type = e = xr(e), t = Es(null, t, e, r, n));
					else {
						if (e != null) {
							if (i = e.$$typeof, i === Vf) {
								t.tag = 11, t.type = e = Sr(e), t = gs(null, t, e, r, n);
								break a;
							} else if (i === Wf) {
								t.tag = 14, t = _s(null, t, e, r, n);
								break a;
							}
						}
						throw t = "", typeof e == "object" && e && e.$$typeof === Gf && (t = " Did you wrap a component in React.lazy() more than once?"), n = se(e) || e, Error("Element type is invalid. Received a promise that resolves to: " + n + ". Lazy element type must resolve to a class or function." + t);
					}
					return t;
				case 0: return Es(e, t, t.type, t.pendingProps, n);
				case 1: return r = t.type, i = as(r, t.pendingProps), Os(e, t, r, i, n);
				case 3:
					a: {
						if (pe(t, t.stateNode.containerInfo), e === null) throw Error("Should have a current fiber. This is a bug in React.");
						r = t.pendingProps;
						var a = t.memoizedState;
						i = a.element, ia(e, t), ua(t, r, null, n);
						var o = t.memoizedState;
						if (r = o.cache, ni(t, g_, r), r !== a.cache && ai(t, [g_], n, !0), la(), r = o.element, a.isDehydrated) if (a = {
							element: r,
							isDehydrated: !1,
							cache: o.cache
						}, t.updateQueue.baseState = a, t.memoizedState = a, t.flags & 256) {
							t = ks(e, t, r, n);
							break a;
						} else if (r !== i) {
							i = Ir(Error("This root received an early update, before anything was able hydrate. Switched the entire root to client rendering."), t), $r(i), t = ks(e, t, r, n);
							break a;
						} else {
							switch (e = t.stateNode.containerInfo, e.nodeType) {
								case 9:
									e = e.body;
									break;
								default: e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
							}
							for (t_ = xd(e.firstChild), e_ = t, G = !0, i_ = null, n_ = !1, r_ = null, a_ = !0, n = $v(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 4096, n = n.sibling;
						}
						else {
							if (Zr(), r === i) {
								t = Bs(e, t, n);
								break a;
							}
							hs(e, t, r, n);
						}
						t = t.child;
					}
					return t;
				case 26: return Ts(e, t), e === null ? (n = Pd(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : G || (n = t.type, e = t.pendingProps, r = fe(rp.current), r = Uu(r).createElement(n), r[Jp] = t, r[Yp] = e, ku(r, n, e), it(r), t.stateNode = r) : t.memoizedState = Pd(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
				case 27: return w(t), e === null && G && (r = fe(rp.current), i = C(), r = t.stateNode = kd(t.type, t.pendingProps, r, i, !1), n_ || (i = zu(r, t.type, t.pendingProps, i), i !== null && (Wr(t, 0).serverProps = i)), e_ = t, a_ = !0, i = t_, rd(t.type) ? (rC = i, t_ = xd(r.firstChild)) : t_ = i), hs(e, t, t.pendingProps.children, n), Ts(e, t), e === null && (t.flags |= 4194304), t.child;
				case 5: return e === null && G && (a = C(), r = Qt(t.type, a.ancestorInfo), i = t_, (o = !i) || (o = hd(i, t.type, t.pendingProps, a_), o === null ? a = !1 : (t.stateNode = o, n_ || (a = zu(o, t.type, t.pendingProps, a), a !== null && (Wr(t, 0).serverProps = a)), e_ = t, t_ = xd(o.firstChild), a_ = !1, a = !0), o = !a), o && (r && Kr(t, i), qr(t))), w(t), i = t.type, a = t.pendingProps, o = e === null ? null : e.memoizedProps, r = a.children, Ku(i, a) ? r = null : o !== null && Ku(i, o) && (t.flags |= 32), t.memoizedState !== null && (i = Da(e, t, Aa, null, null, n), xC._currentValue = i), Ts(e, t), hs(e, t, r, n), t.child;
				case 6: return e === null && G && (n = t.pendingProps, e = C(), r = e.ancestorInfo.current, n = r == null || $t(n, r.tag, e.ancestorInfo.implicitRootScope), e = t_, (r = !e) || (r = gd(e, t.pendingProps, a_), r === null ? r = !1 : (t.stateNode = r, e_ = t, t_ = null, r = !0), r = !r), r && (n && Kr(t, e), qr(t))), null;
				case 13: return Ns(e, t, n);
				case 4: return pe(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Qv(t, null, r, n) : hs(e, t, r, n), t.child;
				case 11: return gs(e, t, t.type, t.pendingProps, n);
				case 7: return hs(e, t, t.pendingProps, n), t.child;
				case 8: return hs(e, t, t.pendingProps.children, n), t.child;
				case 12: return t.flags |= 4, t.flags |= 2048, r = t.stateNode, r.effectDuration = -0, r.passiveEffectDuration = -0, hs(e, t, t.pendingProps.children, n), t.child;
				case 10: return r = t.type, i = t.pendingProps, a = i.value, "value" in i || _b || (_b = !0, console.error("The `value` prop is required for the `<Context.Provider>`. Did you misspell it or forget to pass it?")), ni(t, r, a), hs(e, t, i.children, n), t.child;
				case 9: return i = t.type._context, r = t.pendingProps.children, typeof r != "function" && console.error("A context consumer was rendered with multiple children, or a child that isn't a function. A context consumer expects a single child that is a function. If you did pass a function, make sure there is no trailing or leading whitespace around it."), ci(t), i = D(i), r = Sv(r, i, void 0), t.flags |= 1, hs(e, t, r, n), t.child;
				case 14: return _s(e, t, t.type, t.pendingProps, n);
				case 15: return vs(e, t, t.type, t.pendingProps, n);
				case 19: return zs(e, t, n);
				case 31: return ws(e, t, n);
				case 22: return ys(e, t, n, t.pendingProps);
				case 24: return ci(t), r = D(g_), e === null ? (i = Ii(), i === null && (i = Gb, a = di(), i.pooledCache = a, fi(a), a !== null && (i.pooledCacheLanes |= n), i = a), t.memoizedState = {
					parent: r,
					cache: i
				}, ra(t), ni(t, g_, i)) : ((e.lanes & n) !== 0 && (ia(e, t), ua(t, null, null, n), la()), i = e.memoizedState, a = t.memoizedState, i.parent === r ? (r = a.cache, ni(t, g_, r), r !== i.cache && ai(t, [g_], n, !0)) : (i = {
					parent: r,
					cache: r
				}, t.memoizedState = i, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = i), ni(t, g_, r))), hs(e, t, t.pendingProps.children, n), t.child;
				case 29: throw t.pendingProps;
			}
			throw Error("Unknown unit of work tag (" + t.tag + "). This error is likely caused by a bug in React. Please file an issue.");
		}
		function Ws(e) {
			e.flags |= 4;
		}
		function Gs(e, t, n, r, i) {
			if ((t = (e.mode & Hg) !== U) && (t = !1), t) {
				if (e.flags |= 16777216, (i & 335544128) === i) if (e.stateNode.complete) e.flags |= 8192;
				else if (_l()) e.flags |= 8192;
				else throw Uv = Hv, Bv;
			} else e.flags &= -16777217;
		}
		function Ks(e, t) {
			if (t.type !== "stylesheet" || (t.state.loading & cC) !== iC) e.flags &= -16777217;
			else if (e.flags |= 16777216, !Jd(t)) if (_l()) e.flags |= 8192;
			else throw Uv = Hv, Bv;
		}
		function qs(e, t) {
			t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : Be(), e.lanes |= t, px |= t);
		}
		function Js(e, t) {
			if (!G) switch (e.tailMode) {
				case "hidden":
					t = e.tail;
					for (var n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
					n === null ? e.tail = null : n.sibling = null;
					break;
				case "collapsed":
					n = e.tail;
					for (var r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
					r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
			}
		}
		function Ys(e) {
			var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
			if (t) if ((e.mode & W) !== U) {
				for (var i = e.selfBaseDuration, a = e.child; a !== null;) n |= a.lanes | a.childLanes, r |= a.subtreeFlags & 65011712, r |= a.flags & 65011712, i += a.treeBaseDuration, a = a.sibling;
				e.treeBaseDuration = i;
			} else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 65011712, r |= i.flags & 65011712, i.return = e, i = i.sibling;
			else if ((e.mode & W) !== U) {
				i = e.actualDuration, a = e.selfBaseDuration;
				for (var o = e.child; o !== null;) n |= o.lanes | o.childLanes, r |= o.subtreeFlags, r |= o.flags, i += o.actualDuration, a += o.treeBaseDuration, o = o.sibling;
				e.actualDuration = i, e.treeBaseDuration = a;
			} else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
			return e.subtreeFlags |= r, e.childLanes = n, t;
		}
		function Xs(e, t, n) {
			var r = t.pendingProps;
			switch (Br(t), t.tag) {
				case 16:
				case 15:
				case 0:
				case 11:
				case 7:
				case 8:
				case 12:
				case 9:
				case 14: return Ys(t), null;
				case 1: return Ys(t), null;
				case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), ri(g_, t), me(t), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Xr(t) ? (ei(), Ws(t)) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Qr())), Ys(t), null;
				case 26:
					var i = t.type, a = t.memoizedState;
					return e === null ? (Ws(t), a === null ? (Ys(t), Gs(t, i, null, r, n)) : (Ys(t), Ks(t, a))) : a ? a === e.memoizedState ? (Ys(t), t.flags &= -16777217) : (Ws(t), Ys(t), Ks(t, a)) : (e = e.memoizedProps, e !== r && Ws(t), Ys(t), Gs(t, i, e, r, n)), null;
				case 27:
					if (he(t), n = fe(rp.current), i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && Ws(t);
					else {
						if (!r) {
							if (t.stateNode === null) throw Error("We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.");
							return Ys(t), null;
						}
						e = C(), Xr(t) ? Jr(t, e) : (e = kd(i, r, n, e, !0), t.stateNode = e, Ws(t));
					}
					return Ys(t), null;
				case 5:
					if (he(t), i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && Ws(t);
					else {
						if (!r) {
							if (t.stateNode === null) throw Error("We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.");
							return Ys(t), null;
						}
						var o = C();
						if (Xr(t)) Jr(t, o);
						else {
							switch (a = fe(rp.current), Qt(i, o.ancestorInfo), o = o.context, a = Uu(a), o) {
								case GS:
									a = a.createElementNS(Rm, i);
									break;
								case KS:
									a = a.createElementNS(Lm, i);
									break;
								default: switch (i) {
									case "svg":
										a = a.createElementNS(Rm, i);
										break;
									case "math":
										a = a.createElementNS(Lm, i);
										break;
									case "script":
										a = a.createElement("div"), a.innerHTML = "<script><\/script>", a = a.removeChild(a.firstChild);
										break;
									case "select":
										a = typeof r.is == "string" ? a.createElement("select", { is: r.is }) : a.createElement("select"), r.multiple ? a.multiple = !0 : r.size && (a.size = r.size);
										break;
									default: a = typeof r.is == "string" ? a.createElement(i, { is: r.is }) : a.createElement(i), i.indexOf("-") === -1 && (i !== i.toLowerCase() && console.error("<%s /> is using incorrect casing. Use PascalCase for React components, or lowercase for HTML elements.", i), Object.prototype.toString.call(a) !== "[object HTMLUnknownElement]" || yp.call(YS, i) || (YS[i] = !0, console.error("The tag <%s> is unrecognized in this browser. If you meant to render a React component, start its name with an uppercase letter.", i)));
								}
							}
							a[Jp] = t, a[Yp] = r;
							a: for (o = t.child; o !== null;) {
								if (o.tag === 5 || o.tag === 6) a.appendChild(o.stateNode);
								else if (o.tag !== 4 && o.tag !== 27 && o.child !== null) {
									o.child.return = o, o = o.child;
									continue;
								}
								if (o === t) break a;
								for (; o.sibling === null;) {
									if (o.return === null || o.return === t) break a;
									o = o.return;
								}
								o.sibling.return = o.return, o = o.sibling;
							}
							t.stateNode = a;
							a: switch (ku(a, i, r), i) {
								case "button":
								case "input":
								case "select":
								case "textarea":
									r = !!r.autoFocus;
									break a;
								case "img":
									r = !0;
									break a;
								default: r = !1;
							}
							r && Ws(t);
						}
					}
					return Ys(t), Gs(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
				case 6:
					if (e && t.stateNode != null) e.memoizedProps !== r && Ws(t);
					else {
						if (typeof r != "string" && t.stateNode === null) throw Error("We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.");
						if (e = fe(rp.current), n = C(), Xr(t)) {
							if (e = t.stateNode, n = t.memoizedProps, i = !n_, r = null, a = e_, a !== null) switch (a.tag) {
								case 3:
									i && (i = Cd(e, n, r), i !== null && (Wr(t, 0).serverProps = i));
									break;
								case 27:
								case 5: r = a.memoizedProps, i && (i = Cd(e, n, r), i !== null && (Wr(t, 0).serverProps = i));
							}
							e[Jp] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || Eu(e.nodeValue, n)), e || qr(t, !0);
						} else i = n.ancestorInfo.current, i != null && $t(r, i.tag, n.ancestorInfo.implicitRootScope), e = Uu(e).createTextNode(r), e[Jp] = t, t.stateNode = e;
					}
					return Ys(t), null;
				case 31:
					if (n = t.memoizedState, e === null || e.memoizedState !== null) {
						if (r = Xr(t), n !== null) {
							if (e === null) {
								if (!r) throw Error("A dehydrated suspense component was completed without a hydrated node. This is probably a bug in React.");
								if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error("Expected to have a hydrated activity instance. This error is likely caused by a bug in React. Please file an issue.");
								e[Jp] = t, Ys(t), (t.mode & W) !== U && n !== null && (e = t.child, e !== null && (t.treeBaseDuration -= e.treeBaseDuration));
							} else ei(), Zr(), !(t.flags & 128) && (n = t.memoizedState = null), t.flags |= 4, Ys(t), (t.mode & W) !== U && n !== null && (e = t.child, e !== null && (t.treeBaseDuration -= e.treeBaseDuration));
							e = !1;
						} else n = Qr(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
						if (!e) return t.flags & 256 ? (xa(t), t) : (xa(t), null);
						if (t.flags & 128) throw Error("Client rendering an Activity suspended it again. This is a bug in React.");
					}
					return Ys(t), null;
				case 13:
					if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
						if (i = r, a = Xr(t), i !== null && i.dehydrated !== null) {
							if (e === null) {
								if (!a) throw Error("A dehydrated suspense component was completed without a hydrated node. This is probably a bug in React.");
								if (a = t.memoizedState, a = a === null ? null : a.dehydrated, !a) throw Error("Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue.");
								a[Jp] = t, Ys(t), (t.mode & W) !== U && i !== null && (i = t.child, i !== null && (t.treeBaseDuration -= i.treeBaseDuration));
							} else ei(), Zr(), !(t.flags & 128) && (i = t.memoizedState = null), t.flags |= 4, Ys(t), (t.mode & W) !== U && i !== null && (i = t.child, i !== null && (t.treeBaseDuration -= i.treeBaseDuration));
							i = !1;
						} else i = Qr(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), i = !0;
						if (!i) return t.flags & 256 ? (xa(t), t) : (xa(t), null);
					}
					return xa(t), t.flags & 128 ? (t.lanes = n, (t.mode & W) !== U && Mi(t), t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, i = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (i = r.alternate.memoizedState.cachePool.pool), a = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (a = r.memoizedState.cachePool.pool), a !== i && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), qs(t, t.updateQueue), Ys(t), (t.mode & W) !== U && n && (e = t.child, e !== null && (t.treeBaseDuration -= e.treeBaseDuration)), null);
				case 4: return me(t), e === null && pu(t.stateNode.containerInfo), Ys(t), null;
				case 10: return ri(t.type, t), Ys(t), null;
				case 19:
					if (ue(my, t), r = t.memoizedState, r === null) return Ys(t), null;
					if (i = (t.flags & 128) != 0, a = r.rendering, a === null) if (i) Js(r, !1);
					else {
						if (cx !== Rb || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if (a = Sa(e), a !== null) {
								for (t.flags |= 128, Js(r, !1), e = a.updateQueue, t.updateQueue = e, qs(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) kr(n, e), n = n.sibling;
								return de(my, my.current & fy | py, t), G && Lr(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && wp() > bx && (t.flags |= 128, i = !0, Js(r, !1), t.lanes = 4194304);
					}
					else {
						if (!i) if (e = Sa(a), e !== null) {
							if (t.flags |= 128, i = !0, e = e.updateQueue, t.updateQueue = e, qs(t, e), Js(r, !0), r.tail === null && r.tailMode === "hidden" && !a.alternate && !G) return Ys(t), null;
						} else 2 * wp() - r.renderingStartTime > bx && n !== 536870912 && (t.flags |= 128, i = !0, Js(r, !1), t.lanes = 4194304);
						r.isBackwards ? (a.sibling = t.child, t.child = a) : (e = r.last, e === null ? t.child = a : e.sibling = a, r.last = a);
					}
					return r.tail === null ? (Ys(t), null) : (e = r.tail, r.rendering = e, r.tail = e.sibling, r.renderingStartTime = wp(), e.sibling = null, n = my.current, n = i ? n & fy | py : n & fy, de(my, n, t), G && Lr(t, r.treeForkCount), e);
				case 22:
				case 23: return xa(t), ga(t), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (Ys(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ys(t), n = t.updateQueue, n !== null && qs(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && ue(uv, t), null;
				case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), ri(g_, t), Ys(t), null;
				case 25: return null;
				case 30: return null;
			}
			throw Error("Unknown unit of work tag (" + t.tag + "). This error is likely caused by a bug in React. Please file an issue.");
		}
		function Zs(e, t) {
			switch (Br(t), t.tag) {
				case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, (t.mode & W) !== U && Mi(t), t) : null;
				case 3: return ri(g_, t), me(t), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
				case 26:
				case 27:
				case 5: return he(t), null;
				case 31:
					if (t.memoizedState !== null) {
						if (xa(t), t.alternate === null) throw Error("Threw in newly mounted dehydrated component. This is likely a bug in React. Please file an issue.");
						Zr();
					}
					return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, (t.mode & W) !== U && Mi(t), t) : null;
				case 13:
					if (xa(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
						if (t.alternate === null) throw Error("Threw in newly mounted dehydrated component. This is likely a bug in React. Please file an issue.");
						Zr();
					}
					return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, (t.mode & W) !== U && Mi(t), t) : null;
				case 19: return ue(my, t), null;
				case 4: return me(t), null;
				case 10: return ri(t.type, t), null;
				case 22:
				case 23: return xa(t), ga(t), e !== null && ue(uv, t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, (t.mode & W) !== U && Mi(t), t) : null;
				case 24: return ri(g_, t), null;
				case 25: return null;
				default: return null;
			}
		}
		function Qs(e, t) {
			switch (Br(t), t.tag) {
				case 3:
					ri(g_, t), me(t);
					break;
				case 26:
				case 27:
				case 5:
					he(t);
					break;
				case 4:
					me(t);
					break;
				case 31:
					t.memoizedState !== null && xa(t);
					break;
				case 13:
					xa(t);
					break;
				case 19:
					ue(my, t);
					break;
				case 10:
					ri(t.type, t);
					break;
				case 22:
				case 23:
					xa(t), ga(t), e !== null && ue(uv, t);
					break;
				case 24: ri(g_, t);
			}
		}
		function $s(e) {
			return (e.mode & W) !== U;
		}
		function ec(e, t) {
			$s(e) ? (ji(), nc(t, e), ki()) : nc(t, e);
		}
		function tc(e, t, n) {
			$s(e) ? (ji(), rc(n, e, t), ki()) : rc(n, e, t);
		}
		function nc(e, t) {
			try {
				var n = t.updateQueue, r = n === null ? null : n.lastEffect;
				if (r !== null) {
					var i = r.next;
					n = i;
					do {
						if ((n.tag & e) === e && (r = void 0, (e & _y) !== hy && (eS = !0), r = E(t, Pv, n), (e & _y) !== hy && (eS = !1), r !== void 0 && typeof r != "function")) {
							var a = void 0;
							a = (n.tag & vy) === 0 ? (n.tag & _y) === 0 ? "useEffect" : "useInsertionEffect" : "useLayoutEffect";
							var o = void 0;
							o = r === null ? " You returned null. If your effect does not require clean up, return undefined (or nothing)." : typeof r.then == "function" ? "\n\nIt looks like you wrote " + a + "(async () => ...) or returned a Promise. Instead, write the async function inside your effect and call it immediately:\n\n" + a + "(() => {\n  async function fetchData() {\n    // You can await here\n    const response = await MyAPI.getData(someId);\n    // ...\n  }\n  fetchData();\n}, [someId]); // Or [] if effect doesn't need props or state\n\nLearn more about data fetching with Hooks: https://react.dev/link/hooks-data-fetching" : " You returned: " + r, E(t, function(e, t) {
								console.error("%s must not return anything besides a function, which is used for clean-up.%s", e, t);
							}, a, o);
						}
						n = n.next;
					} while (n !== i);
				}
			} catch (e) {
				Vl(t, t.return, e);
			}
		}
		function rc(e, t, n) {
			try {
				var r = t.updateQueue, i = r === null ? null : r.lastEffect;
				if (i !== null) {
					var a = i.next;
					r = a;
					do {
						if ((r.tag & e) === e) {
							var o = r.inst, s = o.destroy;
							s !== void 0 && (o.destroy = void 0, (e & _y) !== hy && (eS = !0), i = t, E(i, Iv, i, n, s), (e & _y) !== hy && (eS = !1));
						}
						r = r.next;
					} while (r !== a);
				}
			} catch (e) {
				Vl(t, t.return, e);
			}
		}
		function ic(e, t) {
			$s(e) ? (ji(), nc(t, e), ki()) : nc(t, e);
		}
		function ac(e, t, n) {
			$s(e) ? (ji(), rc(n, e, t), ki()) : rc(n, e, t);
		}
		function oc(e) {
			var t = e.updateQueue;
			if (t !== null) {
				var n = e.stateNode;
				e.type.defaultProps || "ref" in e.memoizedProps || pb || (n.props !== e.memoizedProps && console.error("Expected %s props to match memoized props before processing the update queue. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", S(e) || "instance"), n.state !== e.memoizedState && console.error("Expected %s state to match memoized state before processing the update queue. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", S(e) || "instance"));
				try {
					E(e, pa, t, n);
				} catch (t) {
					Vl(e, e.return, t);
				}
			}
		}
		function sc(e, t, n) {
			return e.getSnapshotBeforeUpdate(t, n);
		}
		function cc(e, t) {
			var n = t.memoizedProps, r = t.memoizedState;
			t = e.stateNode, e.type.defaultProps || "ref" in e.memoizedProps || pb || (t.props !== e.memoizedProps && console.error("Expected %s props to match memoized props before getSnapshotBeforeUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", S(e) || "instance"), t.state !== e.memoizedState && console.error("Expected %s state to match memoized state before getSnapshotBeforeUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", S(e) || "instance"));
			try {
				var i = as(e.type, n), a = E(e, sc, t, i, r);
				n = vb, a !== void 0 || n.has(e.type) || (n.add(e.type), E(e, function() {
					console.error("%s.getSnapshotBeforeUpdate(): A snapshot value (or null) must be returned. You have returned undefined.", S(e));
				})), t.__reactInternalSnapshotBeforeUpdate = a;
			} catch (t) {
				Vl(e, e.return, t);
			}
		}
		function lc(e, t, n) {
			n.props = as(e.type, e.memoizedProps), n.state = e.memoizedState, $s(e) ? (ji(), E(e, Mv, e, t, n), ki()) : E(e, Mv, e, t, n);
		}
		function uc(e) {
			var t = e.ref;
			if (t !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var n = e.stateNode;
						break;
					case 30:
						n = e.stateNode;
						break;
					default: n = e.stateNode;
				}
				if (typeof t == "function") if ($s(e)) try {
					ji(), e.refCleanup = t(n);
				} finally {
					ki();
				}
				else e.refCleanup = t(n);
				else typeof t == "string" ? console.error("String refs are no longer supported.") : t.hasOwnProperty("current") || console.error("Unexpected ref object provided for %s. Use either a ref-setter function or React.createRef().", S(e)), t.current = n;
			}
		}
		function dc(e, t) {
			try {
				E(e, uc, e);
			} catch (n) {
				Vl(e, t, n);
			}
		}
		function fc(e, t) {
			var n = e.ref, r = e.refCleanup;
			if (n !== null) if (typeof r == "function") try {
				if ($s(e)) try {
					ji(), E(e, r);
				} finally {
					ki(e);
				}
				else E(e, r);
			} catch (n) {
				Vl(e, t, n);
			} finally {
				e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
			}
			else if (typeof n == "function") try {
				if ($s(e)) try {
					ji(), E(e, n, null);
				} finally {
					ki(e);
				}
				else E(e, n, null);
			} catch (n) {
				Vl(e, t, n);
			}
			else n.current = null;
		}
		function pc(e, t, n, r) {
			var i = e.memoizedProps, a = i.id, o = i.onCommit;
			i = i.onRender, t = t === null ? "mount" : "update", rv && (t = "nested-update"), typeof i == "function" && i(a, t, e.actualDuration, e.treeBaseDuration, e.actualStartTime, n), typeof o == "function" && o(a, t, r, n);
		}
		function mc(e, t, n, r) {
			var i = e.memoizedProps;
			e = i.id, i = i.onPostCommit, t = t === null ? "mount" : "update", rv && (t = "nested-update"), typeof i == "function" && i(e, t, r, n);
		}
		function hc(e) {
			var t = e.type, n = e.memoizedProps, r = e.stateNode;
			try {
				E(e, Zu, r, t, n, e);
			} catch (t) {
				Vl(e, e.return, t);
			}
		}
		function gc(e, t, n) {
			try {
				E(e, $u, e.stateNode, e.type, n, t, e);
			} catch (t) {
				Vl(e, e.return, t);
			}
		}
		function _c(e) {
			return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && rd(e.type) || e.tag === 4;
		}
		function vc(e) {
			a: for (;;) {
				for (; e.sibling === null;) {
					if (e.return === null || _c(e.return)) return null;
					e = e.return;
				}
				for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
					if (e.tag === 27 && rd(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue a;
					e.child.return = e, e = e.child;
				}
				if (!(e.flags & 2)) return e.stateNode;
			}
		}
		function yc(e, t, n) {
			var r = e.tag;
			if (r === 5 || r === 6) e = e.stateNode, t ? (nd(n), (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(e, t)) : (nd(n), t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(e), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = fn));
			else if (r !== 4 && (r === 27 && rd(e.type) && (n = e.stateNode, t = null), e = e.child, e !== null)) for (yc(e, t, n), e = e.sibling; e !== null;) yc(e, t, n), e = e.sibling;
		}
		function bc(e, t, n) {
			var r = e.tag;
			if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
			else if (r !== 4 && (r === 27 && rd(e.type) && (n = e.stateNode), e = e.child, e !== null)) for (bc(e, t, n), e = e.sibling; e !== null;) bc(e, t, n), e = e.sibling;
		}
		function xc(e) {
			for (var t, n = e.return; n !== null;) {
				if (_c(n)) {
					t = n;
					break;
				}
				n = n.return;
			}
			if (t == null) throw Error("Expected to find a host parent. This error is likely caused by a bug in React. Please file an issue.");
			switch (t.tag) {
				case 27:
					t = t.stateNode, n = vc(e), bc(e, n, t);
					break;
				case 5:
					n = t.stateNode, t.flags & 32 && (ed(n), t.flags &= -33), t = vc(e), bc(e, t, n);
					break;
				case 3:
				case 4:
					t = t.stateNode.containerInfo, n = vc(e), yc(e, n, t);
					break;
				default: throw Error("Invalid host parent fiber. This error is likely caused by a bug in React. Please file an issue.");
			}
		}
		function Sc(e) {
			var t = e.stateNode, n = e.memoizedProps;
			try {
				E(e, Ad, e.type, n, t, e);
			} catch (t) {
				Vl(e, e.return, t);
			}
		}
		function Cc(e, t) {
			return t.tag === 31 ? (t = t.memoizedState, e.memoizedState !== null && t === null) : t.tag === 13 ? (e = e.memoizedState, t = t.memoizedState, e !== null && e.dehydrated !== null && (t === null || t.dehydrated === null)) : t.tag === 3 && e.memoizedState.isDehydrated && (t.flags & 256) == 0;
		}
		function wc(e, t) {
			if (e = e.containerInfo, qS = RC, e = Gn(e), Kn(e)) {
				if ("selectionStart" in e) var n = {
					start: e.selectionStart,
					end: e.selectionEnd
				};
				else a: {
					n = (n = e.ownerDocument) && n.defaultView || window;
					var r = n.getSelection && n.getSelection();
					if (r && r.rangeCount !== 0) {
						n = r.anchorNode;
						var i = r.anchorOffset, a = r.focusNode;
						r = r.focusOffset;
						try {
							n.nodeType, a.nodeType;
						} catch {
							n = null;
							break a;
						}
						var o = 0, s = -1, c = -1, l = 0, u = 0, d = e, f = null;
						b: for (;;) {
							for (var p; d !== n || i !== 0 && d.nodeType !== 3 || (s = o + i), d !== a || r !== 0 && d.nodeType !== 3 || (c = o + r), d.nodeType === 3 && (o += d.nodeValue.length), (p = d.firstChild) !== null;) f = d, d = p;
							for (;;) {
								if (d === e) break b;
								if (f === n && ++l === i && (s = o), f === a && ++u === r && (c = o), (p = d.nextSibling) !== null) break;
								d = f, f = d.parentNode;
							}
							d = p;
						}
						n = s === -1 || c === -1 ? null : {
							start: s,
							end: c
						};
					} else n = null;
				}
				n ||= {
					start: 0,
					end: 0
				};
			} else n = null;
			for (JS = {
				focusedElem: e,
				selectionRange: n
			}, RC = !1, Cb = t; Cb !== null;) if (t = Cb, e = t.child, t.subtreeFlags & 1028 && e !== null) e.return = t, Cb = e;
			else for (; Cb !== null;) {
				switch (e = t = Cb, n = e.alternate, i = e.flags, e.tag) {
					case 0:
						if (i & 4 && (e = e.updateQueue, e = e === null ? null : e.events, e !== null)) for (n = 0; n < e.length; n++) i = e[n], i.ref.impl = i.nextImpl;
						break;
					case 11:
					case 15: break;
					case 1:
						i & 1024 && n !== null && cc(e, n);
						break;
					case 3:
						if (i & 1024) {
							if (e = e.stateNode.containerInfo, n = e.nodeType, n === 9) md(e);
							else if (n === 1) switch (e.nodeName) {
								case "HEAD":
								case "HTML":
								case "BODY":
									md(e);
									break;
								default: e.textContent = "";
							}
						}
						break;
					case 5:
					case 26:
					case 27:
					case 6:
					case 4:
					case 17: break;
					default: if (i & 1024) throw Error("This unit of work tag should not have side-effects. This error is likely caused by a bug in React. Please file an issue.");
				}
				if (e = t.sibling, e !== null) {
					e.return = t.return, Cb = e;
					break;
				}
				Cb = t.return;
			}
		}
		function Tc(e, t, n) {
			var r = bi(), i = Si(), a = wi(), o = Ti(), s = n.flags;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					Lc(e, n), s & 4 && ec(n, vy | gy);
					break;
				case 1:
					if (Lc(e, n), s & 4) if (e = n.stateNode, t === null) n.type.defaultProps || "ref" in n.memoizedProps || pb || (e.props !== n.memoizedProps && console.error("Expected %s props to match memoized props before componentDidMount. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", S(n) || "instance"), e.state !== n.memoizedState && console.error("Expected %s state to match memoized state before componentDidMount. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", S(n) || "instance")), $s(n) ? (ji(), E(n, Ev, n, e), ki()) : E(n, Ev, n, e);
					else {
						var c = as(n.type, t.memoizedProps);
						t = t.memoizedState, n.type.defaultProps || "ref" in n.memoizedProps || pb || (e.props !== n.memoizedProps && console.error("Expected %s props to match memoized props before componentDidUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", S(n) || "instance"), e.state !== n.memoizedState && console.error("Expected %s state to match memoized state before componentDidUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", S(n) || "instance")), $s(n) ? (ji(), E(n, Ov, n, e, c, t, e.__reactInternalSnapshotBeforeUpdate), ki()) : E(n, Ov, n, e, c, t, e.__reactInternalSnapshotBeforeUpdate);
					}
					s & 64 && oc(n), s & 512 && dc(n, n.return);
					break;
				case 3:
					if (t = gi(), Lc(e, n), s & 64 && (s = n.updateQueue, s !== null)) {
						if (c = null, n.child !== null) switch (n.child.tag) {
							case 27:
							case 5:
								c = n.child.stateNode;
								break;
							case 1: c = n.child.stateNode;
						}
						try {
							E(n, pa, s, c);
						} catch (e) {
							Vl(n, n.return, e);
						}
					}
					e.effectDuration += _i(t);
					break;
				case 27: t === null && s & 4 && Sc(n);
				case 26:
				case 5:
					if (Lc(e, n), t === null) {
						if (s & 4) hc(n);
						else if (s & 64) {
							e = n.type, t = n.memoizedProps, c = n.stateNode;
							try {
								E(n, Qu, c, e, t, n);
							} catch (e) {
								Vl(n, n.return, e);
							}
						}
					}
					s & 512 && dc(n, n.return);
					break;
				case 12:
					if (s & 4) {
						s = gi(), Lc(e, n), e = n.stateNode, e.effectDuration += vi(s);
						try {
							E(n, pc, n, t, S_, e.effectDuration);
						} catch (e) {
							Vl(n, n.return, e);
						}
					} else Lc(e, n);
					break;
				case 31:
					Lc(e, n), s & 4 && kc(e, n);
					break;
				case 13:
					Lc(e, n), s & 4 && Ac(e, n), s & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (s = Gl.bind(null, n), bd(e, s))));
					break;
				case 22:
					if (s = n.memoizedState !== null || yb, !s) {
						t = t !== null && t.memoizedState !== null || bb, c = yb;
						var l = bb;
						yb = s, (bb = t) && !l ? (Vc(e, n, (n.subtreeFlags & 8772) != 0), (n.mode & W) !== U && 0 <= K && 0 <= q && .05 < q - K && rr(n, K, q)) : Lc(e, n), yb = c, bb = l;
					}
					break;
				case 30: break;
				default: Lc(e, n);
			}
			(n.mode & W) !== U && 0 <= K && 0 <= q && ((k_ || .05 < D_) && or(n, K, q, D_, O_), n.alternate === null && n.return !== null && n.return.alternate !== null && .05 < q - K && (Cc(n.return.alternate, n.return) || nr(n, K, q, "Mount"))), xi(r), Ci(i), O_ = a, k_ = o;
		}
		function Ec(e) {
			var t = e.alternate;
			t !== null && (e.alternate = null, Ec(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && $e(t)), e.stateNode = null, e._debugOwner = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
		}
		function Dc(e, t, n) {
			for (n = n.child; n !== null;) Oc(e, t, n), n = n.sibling;
		}
		function Oc(e, t, n) {
			if (Pp && typeof Pp.onCommitFiberUnmount == "function") try {
				Pp.onCommitFiberUnmount(Np, n);
			} catch (e) {
				Fp || (Fp = !0, console.error("React instrumentation encountered an error: %o", e));
			}
			var r = bi(), i = Si(), a = wi(), o = Ti();
			switch (n.tag) {
				case 26:
					bb || fc(n, t), Dc(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && (e = n.stateNode, e.parentNode.removeChild(e));
					break;
				case 27:
					bb || fc(n, t);
					var s = Eb, c = Db;
					rd(n.type) && (Eb = n.stateNode, Db = !1), Dc(e, t, n), E(n, jd, n.stateNode), Eb = s, Db = c;
					break;
				case 5: bb || fc(n, t);
				case 6:
					if (s = Eb, c = Db, Eb = null, Dc(e, t, n), Eb = s, Db = c, Eb !== null) if (Db) try {
						E(n, ad, Eb, n.stateNode);
					} catch (e) {
						Vl(n, t, e);
					}
					else try {
						E(n, id, Eb, n.stateNode);
					} catch (e) {
						Vl(n, t, e);
					}
					break;
				case 18:
					Eb !== null && (Db ? (e = Eb, od(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), Tf(e)) : od(Eb, n.stateNode));
					break;
				case 4:
					s = Eb, c = Db, Eb = n.stateNode.containerInfo, Db = !0, Dc(e, t, n), Eb = s, Db = c;
					break;
				case 0:
				case 11:
				case 14:
				case 15:
					rc(_y, n, t), bb || tc(n, t, vy), Dc(e, t, n);
					break;
				case 1:
					bb || (fc(n, t), s = n.stateNode, typeof s.componentWillUnmount == "function" && lc(n, t, s)), Dc(e, t, n);
					break;
				case 21:
					Dc(e, t, n);
					break;
				case 22:
					bb = (s = bb) || n.memoizedState !== null, Dc(e, t, n), bb = s;
					break;
				default: Dc(e, t, n);
			}
			(n.mode & W) !== U && 0 <= K && 0 <= q && (k_ || .05 < D_) && or(n, K, q, D_, O_), xi(r), Ci(i), O_ = a, k_ = o;
		}
		function kc(e, t) {
			if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
				e = e.dehydrated;
				try {
					E(t, Dd, e);
				} catch (e) {
					Vl(t, t.return, e);
				}
			}
		}
		function Ac(e, t) {
			if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
				E(t, Od, e);
			} catch (e) {
				Vl(t, t.return, e);
			}
		}
		function jc(e) {
			switch (e.tag) {
				case 31:
				case 13:
				case 19:
					var t = e.stateNode;
					return t === null && (t = e.stateNode = new Sb()), t;
				case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new Sb()), t;
				default: throw Error("Unexpected Suspense handler tag (" + e.tag + "). This is a bug in React.");
			}
		}
		function Mc(e, t) {
			var n = jc(e);
			t.forEach(function(t) {
				if (!n.has(t)) {
					if (n.add(t), Ip) if (wb !== null && Tb !== null) Zl(Tb, wb);
					else throw Error("Expected finished root and lanes to be set. This is a bug in React.");
					var r = Kl.bind(null, e, t);
					t.then(r, r);
				}
			});
		}
		function Nc(e, t) {
			var n = t.deletions;
			if (n !== null) for (var r = 0; r < n.length; r++) {
				var i = e, a = t, o = n[r], s = bi(), c = a;
				a: for (; c !== null;) {
					switch (c.tag) {
						case 27:
							if (rd(c.type)) {
								Eb = c.stateNode, Db = !1;
								break a;
							}
							break;
						case 5:
							Eb = c.stateNode, Db = !1;
							break a;
						case 3:
						case 4:
							Eb = c.stateNode.containerInfo, Db = !0;
							break a;
					}
					c = c.return;
				}
				if (Eb === null) throw Error("Expected to find a host parent. This error is likely caused by a bug in React. Please file an issue.");
				Oc(i, a, o), Eb = null, Db = !1, (o.mode & W) !== U && 0 <= K && 0 <= q && .05 < q - K && nr(o, K, q, "Unmount"), xi(s), i = o, a = i.alternate, a !== null && (a.return = null), i.return = null;
			}
			if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) Pc(t, e), t = t.sibling;
		}
		function Pc(e, t) {
			var n = bi(), r = Si(), i = wi(), a = Ti(), o = e.alternate, s = e.flags;
			switch (e.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					Nc(t, e), Fc(e), s & 4 && (rc(_y | gy, e, e.return), nc(_y | gy, e), tc(e, e.return, vy | gy));
					break;
				case 1:
					if (Nc(t, e), Fc(e), s & 512 && (bb || o === null || fc(o, o.return)), s & 64 && yb && (s = e.updateQueue, s !== null && (o = s.callbacks, o !== null))) {
						var c = s.shared.hiddenCallbacks;
						s.shared.hiddenCallbacks = c === null ? o : c.concat(o);
					}
					break;
				case 26:
					if (c = Ob, Nc(t, e), Fc(e), s & 512 && (bb || o === null || fc(o, o.return)), s & 4) {
						var l = o === null ? null : o.memoizedState;
						if (s = e.memoizedState, o === null) if (s === null) if (e.stateNode === null) {
							a: {
								s = e.type, o = e.memoizedProps, c = c.ownerDocument || c;
								b: switch (s) {
									case "title":
										l = c.getElementsByTagName("title")[0], (!l || l[tm] || l[Jp] || l.namespaceURI === Rm || l.hasAttribute("itemprop")) && (l = c.createElement(s), c.head.insertBefore(l, c.querySelector("head > title"))), ku(l, s, o), l[Jp] = e, it(l), s = l;
										break a;
									case "link":
										var u = Gd("link", "href", c).get(s + (o.href || ""));
										if (u) {
											for (var d = 0; d < u.length; d++) if (l = u[d], l.getAttribute("href") === (o.href == null || o.href === "" ? null : o.href) && l.getAttribute("rel") === (o.rel == null ? null : o.rel) && l.getAttribute("title") === (o.title == null ? null : o.title) && l.getAttribute("crossorigin") === (o.crossOrigin == null ? null : o.crossOrigin)) {
												u.splice(d, 1);
												break b;
											}
										}
										l = c.createElement(s), ku(l, s, o), c.head.appendChild(l);
										break;
									case "meta":
										if (u = Gd("meta", "content", c).get(s + (o.content || ""))) {
											for (d = 0; d < u.length; d++) if (l = u[d], Ae(o.content, "content"), l.getAttribute("content") === (o.content == null ? null : "" + o.content) && l.getAttribute("name") === (o.name == null ? null : o.name) && l.getAttribute("property") === (o.property == null ? null : o.property) && l.getAttribute("http-equiv") === (o.httpEquiv == null ? null : o.httpEquiv) && l.getAttribute("charset") === (o.charSet == null ? null : o.charSet)) {
												u.splice(d, 1);
												break b;
											}
										}
										l = c.createElement(s), ku(l, s, o), c.head.appendChild(l);
										break;
									default: throw Error("getNodesForType encountered a type it did not expect: \"" + s + "\". This is a bug in React.");
								}
								l[Jp] = e, it(l), s = l;
							}
							e.stateNode = s;
						} else Kd(c, e.type, e.stateNode);
						else e.stateNode = Vd(c, s, e.memoizedProps);
						else l === s ? s === null && e.stateNode !== null && gc(e, e.memoizedProps, o.memoizedProps) : (l === null ? o.stateNode !== null && (o = o.stateNode, o.parentNode.removeChild(o)) : l.count--, s === null ? Kd(c, e.type, e.stateNode) : Vd(c, s, e.memoizedProps));
					}
					break;
				case 27:
					Nc(t, e), Fc(e), s & 512 && (bb || o === null || fc(o, o.return)), o !== null && s & 4 && gc(e, e.memoizedProps, o.memoizedProps);
					break;
				case 5:
					if (Nc(t, e), Fc(e), s & 512 && (bb || o === null || fc(o, o.return)), e.flags & 32) {
						c = e.stateNode;
						try {
							E(e, ed, c);
						} catch (t) {
							Vl(e, e.return, t);
						}
					}
					s & 4 && e.stateNode != null && (c = e.memoizedProps, gc(e, c, o === null ? c : o.memoizedProps)), s & 1024 && (xb = !0, e.type !== "form" && console.error("Unexpected host component type. Expected a form. This is a bug in React."));
					break;
				case 6:
					if (Nc(t, e), Fc(e), s & 4) {
						if (e.stateNode === null) throw Error("This should have a text node initialized. This error is likely caused by a bug in React. Please file an issue.");
						s = e.memoizedProps, o = o === null ? s : o.memoizedProps, c = e.stateNode;
						try {
							E(e, td, c, o, s);
						} catch (t) {
							Vl(e, e.return, t);
						}
					}
					break;
				case 3:
					if (c = gi(), pC = null, l = Ob, Ob = Md(t.containerInfo), Nc(t, e), Ob = l, Fc(e), s & 4 && o !== null && o.memoizedState.isDehydrated) try {
						E(e, Ed, t.containerInfo);
					} catch (t) {
						Vl(e, e.return, t);
					}
					xb && (xb = !1, Ic(e)), t.effectDuration += _i(c);
					break;
				case 4:
					s = Ob, Ob = Md(e.stateNode.containerInfo), Nc(t, e), Fc(e), Ob = s;
					break;
				case 12:
					s = gi(), Nc(t, e), Fc(e), e.stateNode.effectDuration += vi(s);
					break;
				case 31:
					Nc(t, e), Fc(e), s & 4 && (s = e.updateQueue, s !== null && (e.updateQueue = null, Mc(e, s)));
					break;
				case 13:
					Nc(t, e), Fc(e), e.child.flags & 8192 && e.memoizedState !== null != (o !== null && o.memoizedState !== null) && (_x = wp()), s & 4 && (s = e.updateQueue, s !== null && (e.updateQueue = null, Mc(e, s)));
					break;
				case 22:
					c = e.memoizedState !== null;
					var f = o !== null && o.memoizedState !== null, p = yb, m = bb;
					if (yb = p || c, bb = m || f, Nc(t, e), bb = m, yb = p, f && !c && !p && !m && (e.mode & W) !== U && 0 <= K && 0 <= q && .05 < q - K && rr(e, K, q), Fc(e), s & 8192) a: for (t = e.stateNode, t._visibility = c ? t._visibility & ~jg : t._visibility | jg, !c || o === null || f || yb || bb || (zc(e), (e.mode & W) !== U && 0 <= K && 0 <= q && .05 < q - K && nr(e, K, q, "Disconnect")), o = null, t = e;;) {
						if (t.tag === 5 || t.tag === 26) {
							if (o === null) {
								f = o = t;
								try {
									l = f.stateNode, c ? E(f, ld, l) : E(f, fd, f.stateNode, f.memoizedProps);
								} catch (e) {
									Vl(f, f.return, e);
								}
							}
						} else if (t.tag === 6) {
							if (o === null) {
								f = t;
								try {
									u = f.stateNode, c ? E(f, ud, u) : E(f, pd, u, f.memoizedProps);
								} catch (e) {
									Vl(f, f.return, e);
								}
							}
						} else if (t.tag === 18) {
							if (o === null) {
								f = t;
								try {
									d = f.stateNode, c ? E(f, cd, d) : E(f, dd, f.stateNode);
								} catch (e) {
									Vl(f, f.return, e);
								}
							}
						} else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
							t.child.return = t, t = t.child;
							continue;
						}
						if (t === e) break a;
						for (; t.sibling === null;) {
							if (t.return === null || t.return === e) break a;
							o === t && (o = null), t = t.return;
						}
						o === t && (o = null), t.sibling.return = t.return, t = t.sibling;
					}
					s & 4 && (s = e.updateQueue, s !== null && (o = s.retryQueue, o !== null && (s.retryQueue = null, Mc(e, o))));
					break;
				case 19:
					Nc(t, e), Fc(e), s & 4 && (s = e.updateQueue, s !== null && (e.updateQueue = null, Mc(e, s)));
					break;
				case 30: break;
				case 21: break;
				default: Nc(t, e), Fc(e);
			}
			(e.mode & W) !== U && 0 <= K && 0 <= q && ((k_ || .05 < D_) && or(e, K, q, D_, O_), e.alternate === null && e.return !== null && e.return.alternate !== null && .05 < q - K && (Cc(e.return.alternate, e.return) || nr(e, K, q, "Mount"))), xi(n), Ci(r), O_ = i, k_ = a;
		}
		function Fc(e) {
			var t = e.flags;
			if (t & 2) {
				try {
					E(e, xc, e);
				} catch (t) {
					Vl(e, e.return, t);
				}
				e.flags &= -3;
			}
			t & 4096 && (e.flags &= -4097);
		}
		function Ic(e) {
			if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
				var t = e;
				Ic(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
			}
		}
		function Lc(e, t) {
			if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) Tc(e, t.alternate, t), t = t.sibling;
		}
		function Rc(e) {
			var t = bi(), n = Si(), r = wi(), i = Ti();
			switch (e.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					tc(e, e.return, vy), zc(e);
					break;
				case 1:
					fc(e, e.return);
					var a = e.stateNode;
					typeof a.componentWillUnmount == "function" && lc(e, e.return, a), zc(e);
					break;
				case 27: E(e, jd, e.stateNode);
				case 26:
				case 5:
					fc(e, e.return), zc(e);
					break;
				case 22:
					e.memoizedState === null && zc(e);
					break;
				case 30:
					zc(e);
					break;
				default: zc(e);
			}
			(e.mode & W) !== U && 0 <= K && 0 <= q && (k_ || .05 < D_) && or(e, K, q, D_, O_), xi(t), Ci(n), O_ = r, k_ = i;
		}
		function zc(e) {
			for (e = e.child; e !== null;) Rc(e), e = e.sibling;
		}
		function Bc(e, t, n, r) {
			var i = bi(), a = Si(), o = wi(), s = Ti(), c = n.flags;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					Vc(e, n, r), ec(n, vy);
					break;
				case 1:
					if (Vc(e, n, r), t = n.stateNode, typeof t.componentDidMount == "function" && E(n, Ev, n, t), t = n.updateQueue, t !== null) {
						e = n.stateNode;
						try {
							E(n, fa, t, e);
						} catch (e) {
							Vl(n, n.return, e);
						}
					}
					r && c & 64 && oc(n), dc(n, n.return);
					break;
				case 27: Sc(n);
				case 26:
				case 5:
					Vc(e, n, r), r && t === null && c & 4 && hc(n), dc(n, n.return);
					break;
				case 12:
					if (r && c & 4) {
						c = gi(), Vc(e, n, r), r = n.stateNode, r.effectDuration += vi(c);
						try {
							E(n, pc, n, t, S_, r.effectDuration);
						} catch (e) {
							Vl(n, n.return, e);
						}
					} else Vc(e, n, r);
					break;
				case 31:
					Vc(e, n, r), r && c & 4 && kc(e, n);
					break;
				case 13:
					Vc(e, n, r), r && c & 4 && Ac(e, n);
					break;
				case 22:
					n.memoizedState === null && Vc(e, n, r), dc(n, n.return);
					break;
				case 30: break;
				default: Vc(e, n, r);
			}
			(n.mode & W) !== U && 0 <= K && 0 <= q && (k_ || .05 < D_) && or(n, K, q, D_, O_), xi(i), Ci(a), O_ = o, k_ = s;
		}
		function Vc(e, t, n) {
			for (n &&= (t.subtreeFlags & 8772) != 0, t = t.child; t !== null;) Bc(e, t.alternate, t, n), t = t.sibling;
		}
		function Hc(e, t) {
			var n = null;
			e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && fi(e), n != null && pi(n));
		}
		function Uc(e, t) {
			e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (fi(t), e != null && pi(e));
		}
		function Wc(e, t, n, r, i) {
			if (t.subtreeFlags & 10256 || t.actualDuration !== 0 && (t.alternate === null || t.alternate.child !== t.child)) for (t = t.child; t !== null;) {
				var a = t.sibling;
				Gc(e, t, n, r, a === null ? i : a.actualStartTime), t = a;
			}
		}
		function Gc(e, t, n, r, i) {
			var a = bi(), o = Si(), s = wi(), c = Ti(), l = Tg, u = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15:
					(t.mode & W) !== U && 0 < t.actualStartTime && t.flags & 1 && ir(t, t.actualStartTime, i, kb, n), Wc(e, t, n, r, i), u & 2048 && ic(t, yy | gy);
					break;
				case 1:
					(t.mode & W) !== U && 0 < t.actualStartTime && (t.flags & 128 ? ar(t, t.actualStartTime, i, []) : t.flags & 1 && ir(t, t.actualStartTime, i, kb, n)), Wc(e, t, n, r, i);
					break;
				case 3:
					var d = gi(), f = kb;
					kb = t.alternate !== null && t.alternate.memoizedState.isDehydrated && (t.flags & 256) == 0, Wc(e, t, n, r, i), kb = f, u & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), r = t.memoizedState.cache, r !== n && (fi(r), n != null && pi(n))), e.passiveEffectDuration += _i(d);
					break;
				case 12:
					if (u & 2048) {
						u = gi(), Wc(e, t, n, r, i), e = t.stateNode, e.passiveEffectDuration += vi(u);
						try {
							E(t, mc, t, t.alternate, S_, e.passiveEffectDuration);
						} catch (e) {
							Vl(t, t.return, e);
						}
					} else Wc(e, t, n, r, i);
					break;
				case 31:
					u = kb, d = t.alternate === null ? null : t.alternate.memoizedState, f = t.memoizedState, d !== null && f === null ? (f = t.deletions, f !== null && 0 < f.length && f[0].tag === 18 ? (kb = !1, d = d.hydrationErrors, d !== null && ar(t, t.actualStartTime, i, d)) : kb = !0) : kb = !1, Wc(e, t, n, r, i), kb = u;
					break;
				case 13:
					u = kb, d = t.alternate === null ? null : t.alternate.memoizedState, f = t.memoizedState, d === null || d.dehydrated === null || f !== null && f.dehydrated !== null ? kb = !1 : (f = t.deletions, f !== null && 0 < f.length && f[0].tag === 18 ? (kb = !1, d = d.hydrationErrors, d !== null && ar(t, t.actualStartTime, i, d)) : kb = !0), Wc(e, t, n, r, i), kb = u;
					break;
				case 23: break;
				case 22:
					f = t.stateNode, d = t.alternate, t.memoizedState === null ? f._visibility & Mg ? Wc(e, t, n, r, i) : (f._visibility |= Mg, Kc(e, t, n, r, (t.subtreeFlags & 10256) != 0 || t.actualDuration !== 0 && (t.alternate === null || t.alternate.child !== t.child), i), (t.mode & W) === U || kb || (e = t.actualStartTime, 0 <= e && .05 < i - e && rr(t, e, i), 0 <= K && 0 <= q && .05 < q - K && rr(t, K, q))) : f._visibility & Mg ? Wc(e, t, n, r, i) : Jc(e, t, n, r, i), u & 2048 && Hc(d, t);
					break;
				case 24:
					Wc(e, t, n, r, i), u & 2048 && Uc(t.alternate, t);
					break;
				default: Wc(e, t, n, r, i);
			}
			(t.mode & W) !== U && ((e = !kb && t.alternate === null && t.return !== null && t.return.alternate !== null) && (n = t.actualStartTime, 0 <= n && .05 < i - n && nr(t, n, i, "Mount")), 0 <= K && 0 <= q && ((k_ || .05 < D_) && or(t, K, q, D_, O_), e && .05 < q - K && nr(t, K, q, "Mount"))), xi(a), Ci(o), O_ = s, k_ = c, Tg = l;
		}
		function Kc(e, t, n, r, i, a) {
			for (i &&= (t.subtreeFlags & 10256) != 0 || t.actualDuration !== 0 && (t.alternate === null || t.alternate.child !== t.child), t = t.child; t !== null;) {
				var o = t.sibling;
				qc(e, t, n, r, i, o === null ? a : o.actualStartTime), t = o;
			}
		}
		function qc(e, t, n, r, i, a) {
			var o = bi(), s = Si(), c = wi(), l = Ti(), u = Tg;
			i && (t.mode & W) !== U && 0 < t.actualStartTime && t.flags & 1 && ir(t, t.actualStartTime, a, kb, n);
			var d = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15:
					Kc(e, t, n, r, i, a), ic(t, yy);
					break;
				case 23: break;
				case 22:
					var f = t.stateNode;
					t.memoizedState === null ? (f._visibility |= Mg, Kc(e, t, n, r, i, a)) : f._visibility & Mg ? Kc(e, t, n, r, i, a) : Jc(e, t, n, r, a), i && d & 2048 && Hc(t.alternate, t);
					break;
				case 24:
					Kc(e, t, n, r, i, a), i && d & 2048 && Uc(t.alternate, t);
					break;
				default: Kc(e, t, n, r, i, a);
			}
			(t.mode & W) !== U && 0 <= K && 0 <= q && (k_ || .05 < D_) && or(t, K, q, D_, O_), xi(o), Ci(s), O_ = c, k_ = l, Tg = u;
		}
		function Jc(e, t, n, r, i) {
			if (t.subtreeFlags & 10256 || t.actualDuration !== 0 && (t.alternate === null || t.alternate.child !== t.child)) for (var a = t.child; a !== null;) {
				t = a.sibling;
				var o = e, s = n, c = r, l = t === null ? i : t.actualStartTime, u = Tg;
				(a.mode & W) !== U && 0 < a.actualStartTime && a.flags & 1 && ir(a, a.actualStartTime, l, kb, s);
				var d = a.flags;
				switch (a.tag) {
					case 22:
						Jc(o, a, s, c, l), d & 2048 && Hc(a.alternate, a);
						break;
					case 24:
						Jc(o, a, s, c, l), d & 2048 && Uc(a.alternate, a);
						break;
					default: Jc(o, a, s, c, l);
				}
				Tg = u, a = t;
			}
		}
		function Yc(e, t, n) {
			if (e.subtreeFlags & Ab) for (e = e.child; e !== null;) Xc(e, t, n), e = e.sibling;
		}
		function Xc(e, t, n) {
			switch (e.tag) {
				case 26:
					Yc(e, t, n), e.flags & Ab && e.memoizedState !== null && Yd(n, Ob, e.memoizedState, e.memoizedProps);
					break;
				case 5:
					Yc(e, t, n);
					break;
				case 3:
				case 4:
					var r = Ob;
					Ob = Md(e.stateNode.containerInfo), Yc(e, t, n), Ob = r;
					break;
				case 22:
					e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = Ab, Ab = 16777216, Yc(e, t, n), Ab = r) : Yc(e, t, n));
					break;
				default: Yc(e, t, n);
			}
		}
		function Zc(e) {
			var t = e.alternate;
			if (t !== null && (e = t.child, e !== null)) {
				t.child = null;
				do
					t = e.sibling, e.sibling = null, e = t;
				while (e !== null);
			}
		}
		function Qc(e) {
			var t = e.deletions;
			if (e.flags & 16) {
				if (t !== null) for (var n = 0; n < t.length; n++) {
					var r = t[n], i = bi();
					Cb = r, nl(r, e), (r.mode & W) !== U && 0 <= K && 0 <= q && .05 < q - K && nr(r, K, q, "Unmount"), xi(i);
				}
				Zc(e);
			}
			if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) $c(e), e = e.sibling;
		}
		function $c(e) {
			var t = bi(), n = Si(), r = wi(), i = Ti();
			switch (e.tag) {
				case 0:
				case 11:
				case 15:
					Qc(e), e.flags & 2048 && ac(e, e.return, yy | gy);
					break;
				case 3:
					var a = gi();
					Qc(e), e.stateNode.passiveEffectDuration += _i(a);
					break;
				case 12:
					a = gi(), Qc(e), e.stateNode.passiveEffectDuration += vi(a);
					break;
				case 22:
					a = e.stateNode, e.memoizedState !== null && a._visibility & Mg && (e.return === null || e.return.tag !== 13) ? (a._visibility &= ~Mg, el(e), (e.mode & W) !== U && 0 <= K && 0 <= q && .05 < q - K && nr(e, K, q, "Disconnect")) : Qc(e);
					break;
				default: Qc(e);
			}
			(e.mode & W) !== U && 0 <= K && 0 <= q && (k_ || .05 < D_) && or(e, K, q, D_, O_), xi(t), Ci(n), k_ = i, O_ = r;
		}
		function el(e) {
			var t = e.deletions;
			if (e.flags & 16) {
				if (t !== null) for (var n = 0; n < t.length; n++) {
					var r = t[n], i = bi();
					Cb = r, nl(r, e), (r.mode & W) !== U && 0 <= K && 0 <= q && .05 < q - K && nr(r, K, q, "Unmount"), xi(i);
				}
				Zc(e);
			}
			for (e = e.child; e !== null;) tl(e), e = e.sibling;
		}
		function tl(e) {
			var t = bi(), n = Si(), r = wi(), i = Ti();
			switch (e.tag) {
				case 0:
				case 11:
				case 15:
					ac(e, e.return, yy), el(e);
					break;
				case 22:
					var a = e.stateNode;
					a._visibility & Mg && (a._visibility &= ~Mg, el(e));
					break;
				default: el(e);
			}
			(e.mode & W) !== U && 0 <= K && 0 <= q && (k_ || .05 < D_) && or(e, K, q, D_, O_), xi(t), Ci(n), k_ = i, O_ = r;
		}
		function nl(e, t) {
			for (; Cb !== null;) {
				var n = Cb, r = n, i = t, a = bi(), o = Si(), s = wi(), c = Ti();
				switch (r.tag) {
					case 0:
					case 11:
					case 15:
						ac(r, i, yy);
						break;
					case 23:
					case 22:
						r.memoizedState !== null && r.memoizedState.cachePool !== null && (i = r.memoizedState.cachePool.pool, i != null && fi(i));
						break;
					case 24: pi(r.memoizedState.cache);
				}
				if ((r.mode & W) !== U && 0 <= K && 0 <= q && (k_ || .05 < D_) && or(r, K, q, D_, O_), xi(a), Ci(o), k_ = c, O_ = s, r = n.child, r !== null) r.return = n, Cb = r;
				else a: for (n = e; Cb !== null;) {
					if (r = Cb, a = r.sibling, o = r.return, Ec(r), r === n) {
						Cb = null;
						break a;
					}
					if (a !== null) {
						a.return = o, Cb = a;
						break a;
					}
					Cb = o;
				}
			}
		}
		function rl() {
			Nb.forEach(function(e) {
				return e();
			});
		}
		function il() {
			var e = typeof IS_REACT_ACT_ENVIRONMENT < "u" ? IS_REACT_ACT_ENVIRONMENT : void 0;
			return e || z.actQueue === null || console.error("The current testing environment is not configured to support act(...)"), e;
		}
		function al(e) {
			if ((Z & Ib) !== Fb && $ !== 0) return $ & -$;
			var t = z.T;
			return t === null ? Ze() : (t._updatedFibers ||= /* @__PURE__ */ new Set(), t._updatedFibers.add(e), ou());
		}
		function ol() {
			if (fx === 0) if (!($ & 536870912) || G) {
				var e = Vp;
				Vp <<= 1, !(Vp & 3932160) && (Vp = 262144), fx = e;
			} else fx = 536870912;
			return e = uy.current, e !== null && (e.flags |= 32), fx;
		}
		function sl(e, t, n) {
			if (eS && console.error("useInsertionEffect must not schedule updates."), Yx && (Xx = !0), (e === Gb && (nx === Jb || nx === tx) || e.cancelPendingCommit !== null) && (hl(e, 0), dl(e, $, fx, !1)), He(e, n), (Z & Ib) !== Fb && e === Gb) {
				if (vp) switch (t.tag) {
					case 0:
					case 11:
					case 15:
						e = Q && S(Q) || "Unknown", rS.has(e) || (rS.add(e), t = S(t) || "Unknown", console.error("Cannot update a component (`%s`) while rendering a different component (`%s`). To locate the bad setState() call inside `%s`, follow the stack trace as described in https://react.dev/link/setstate-in-render", t, e, e));
						break;
					case 1: nS ||= (console.error("Cannot update during an existing state transition (such as within `render`). Render methods should be a pure function of props and state."), !0);
				}
			} else Ip && Je(e, t, n), $l(t), e === Gb && ((Z & Ib) === Fb && (ux |= n), cx === Hb && dl(e, $, fx, !1)), N(e);
		}
		function cl(e, t, n) {
			if ((Z & (Ib | Lb)) !== Fb) throw Error("Should not already be working.");
			if ($ !== 0 && Q !== null) {
				var r = Q, i = wp();
				switch (tv) {
					case Yb:
					case Jb:
						var a = nv;
						Cg && ((r = r._debugTask) ? r.run(console.timeStamp.bind(console, "Suspended", a, i, wg, void 0, "primary-light")) : console.timeStamp("Suspended", a, i, wg, void 0, "primary-light"));
						break;
					case tx:
						a = nv, Cg && ((r = r._debugTask) ? r.run(console.timeStamp.bind(console, "Action", a, i, wg, void 0, "primary-light")) : console.timeStamp("Action", a, i, wg, void 0, "primary-light"));
						break;
					default: Cg && (r = i - nv, 3 > r || console.timeStamp("Blocked", nv, i, wg, void 0, 5 > r ? "primary-light" : 10 > r ? "primary" : 100 > r ? "primary-dark" : "error"));
				}
			}
			a = (n = !n && (t & 127) == 0 && (t & e.expiredLanes) === 0 || Re(e, t)) ? wl(e, t) : Sl(e, t, !0);
			var o = n;
			do {
				if (a === Rb) {
					ax && !n && dl(e, t, 0, !1), t = nx, nv = __(), tv = t;
					break;
				} else {
					if (r = wp(), i = e.current.alternate, o && !ul(i)) {
						tr(t), i = x_, a = r, !Cg || a <= i || (Cx ? Cx.run(console.timeStamp.bind(console, "Teared Render", i, a, H, V, "error")) : console.timeStamp("Teared Render", i, a, H, V, "error")), ml(t, r), a = Sl(e, t, !1), o = !1;
						continue;
					}
					if (a === Bb) {
						if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
						else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
						if (s !== 0) {
							tr(t), dr(x_, r, t, Cx), ml(t, r), t = s;
							a: {
								r = e, a = o, o = mx;
								var c = r.current.memoizedState.isDehydrated;
								if (c && (hl(r, s).flags |= 256), s = Sl(r, s, !1), s !== Bb) {
									if (ox && !c) {
										r.errorRecoveryDisabledLanes |= a, ux |= a, a = Hb;
										break a;
									}
									r = hx, hx = o, r !== null && (hx === null ? hx = r : hx.push.apply(hx, r));
								}
								a = s;
							}
							if (o = !1, a !== Bb) continue;
							r = wp();
						}
					}
					if (a === zb) {
						tr(t), dr(x_, r, t, Cx), ml(t, r), hl(e, 0), dl(e, t, 0, !0);
						break;
					}
					a: {
						switch (n = e, a) {
							case Rb:
							case zb: throw Error("Root did not complete. This is a bug in React.");
							case Hb: if ((t & 4194048) !== t) break;
							case Ub:
								tr(t), cr(x_, r, t, Cx), ml(t, r), i = t, i & 127 ? z_ = r : i & 4194048 && (X_ = r), dl(n, t, fx, !ix);
								break a;
							case Bb:
								hx = null;
								break;
							case Vb:
							case Wb: break;
							default: throw Error("Unknown root exit status.");
						}
						if (z.actQueue !== null) Ml(n, i, t, hx, Sx, gx, fx, ux, px, a, null, null, x_, r);
						else {
							if ((t & 62914560) === t && (o = _x + yx - wp(), 10 < o)) {
								if (dl(n, t, fx, !ix), Le(n, 0, !0) !== 0) break a;
								Rx = t, n.timeoutHandle = QS(ll.bind(null, n, i, hx, Sx, gx, t, fx, ux, px, ix, a, "Throttled", x_, r), o);
								break a;
							}
							ll(n, i, hx, Sx, gx, t, fx, ux, px, ix, a, null, x_, r);
						}
					}
				}
				break;
			} while (1);
			N(e);
		}
		function ll(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
			e.timeoutHandle = eC;
			var m = t.subtreeFlags, h = null;
			if ((m & 8192 || (m & 16785408) == 16785408) && (h = {
				stylesheets: null,
				count: 0,
				imgCount: 0,
				imgBytes: 0,
				suspenseyImages: [],
				waitingForImages: !0,
				waitingForViewTransition: !1,
				unsuspend: fn
			}, Xc(t, a, h), m = (a & 62914560) === a ? _x - wp() : (a & 4194048) === a ? vx - wp() : 0, m = Xd(h, m), m !== null)) {
				Rx = a, e.cancelPendingCommit = m(Ml.bind(null, e, t, a, n, r, i, o, s, c, u, h, h.waitingForViewTransition ? "Waiting for the previous Animation" : 0 < h.count ? 0 < h.imgCount ? "Suspended on CSS and Images" : "Suspended on CSS" : h.imgCount === 1 ? "Suspended on an Image" : 0 < h.imgCount ? "Suspended on Images" : null, f, p)), dl(e, a, o, !l);
				return;
			}
			Ml(e, t, a, n, r, i, o, s, c, u, h, d, f, p);
		}
		function ul(e) {
			for (var t = e;;) {
				var n = t.tag;
				if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
					var i = n[r], a = i.getSnapshot;
					i = i.value;
					try {
						if (!Kh(a(), i)) return !1;
					} catch {
						return !1;
					}
				}
				if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
				else {
					if (t === e) break;
					for (; t.sibling === null;) {
						if (t.return === null || t.return === e) return !0;
						t = t.return;
					}
					t.sibling.return = t.return, t = t.sibling;
				}
			}
			return !0;
		}
		function dl(e, t, n, r) {
			t &= ~dx, t &= ~ux, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
			for (var i = t; 0 < i;) {
				var a = 31 - Lp(i), o = 1 << a;
				r[a] = -1, i &= ~o;
			}
			n !== 0 && We(e, n, t);
		}
		function fl() {
			return (Z & (Ib | Lb)) === Fb ? (eu(0, !1), !1) : !0;
		}
		function pl() {
			if (Q !== null) {
				if (nx === Kb) var e = Q.return;
				else e = Q, ti(), Na(e), Gv = null, Kv = 0, e = Q;
				for (; e !== null;) Qs(e.alternate, e), e = e.return;
				Q = null;
			}
		}
		function ml(e, t) {
			e & 127 && (A_ = t), e & 4194048 && (B_ = t), e & 62914560 && (Z_ = t), e & 2080374784 && (Q_ = t);
		}
		function hl(e, t) {
			Cg && (console.timeStamp("Blocking Track", .003, .003, "Blocking", V, "primary-light"), console.timeStamp("Transition Track", .003, .003, "Transition", V, "primary-light"), console.timeStamp("Suspense Track", .003, .003, "Suspense", V, "primary-light"), console.timeStamp("Idle Track", .003, .003, "Idle", V, "primary-light"));
			var n = x_;
			if (x_ = __(), $ !== 0 && 0 < n) {
				if (tr($), cx === Vb || cx === Hb) cr(n, x_, t, Cx);
				else {
					var r = x_, i = Cx;
					if (Cg && !(r <= n)) {
						var a = (t & 738197653) === t ? "tertiary-dark" : "primary-dark", o = (t & 536870912) === t ? "Prewarm" : (t & 201326741) === t ? "Interrupted Hydration" : "Interrupted Render";
						i ? i.run(console.timeStamp.bind(console, o, n, r, H, V, a)) : console.timeStamp(o, n, r, H, V, a);
					}
				}
				ml($, x_);
			}
			if (n = Cx, Cx = null, t & 127) {
				Cx = M_, i = 0 <= j_ && j_ < A_ ? A_ : j_, r = 0 <= I_ && I_ < A_ ? A_ : I_, a = 0 <= r ? r : 0 <= i ? i : x_, 0 <= z_ ? (tr(2), lr(z_, a, t, n)) : $_ & 127 && (tr(2), mr(A_, a, ev)), n = i;
				var s = r, c = L_, l = 0 < R_, u = N_ === y_, d = N_ === b_;
				if (i = x_, r = M_, a = P_, o = F_, Cg) {
					if (H = "Blocking", 0 < n ? n > i && (n = i) : n = i, 0 < s ? s > n && (s = n) : s = n, c !== null && n > s) {
						var f = l ? "secondary-light" : "warning";
						r ? r.run(console.timeStamp.bind(console, l ? "Consecutive" : "Event: " + c, s, n, H, V, f)) : console.timeStamp(l ? "Consecutive" : "Event: " + c, s, n, H, V, f);
					}
					i > n && (s = u ? "error" : (t & 738197653) === t ? "tertiary-light" : "primary-light", u = d ? "Promise Resolved" : u ? "Cascading Update" : 5 < i - n ? "Update Blocked" : "Update", d = [], o != null && d.push(["Component name", o]), a != null && d.push(["Method name", a]), n = {
						start: n,
						end: i,
						detail: { devtools: {
							properties: d,
							track: H,
							trackGroup: V,
							color: s
						} }
					}, r ? r.run(performance.measure.bind(performance, u, n)) : performance.measure(u, n));
				}
				j_ = -1.1, N_ = 0, F_ = P_ = null, z_ = -1.1, R_ = I_, I_ = -1.1, A_ = __();
			}
			if (t & 4194048 && (Cx = W_, i = 0 <= V_ && V_ < B_ ? B_ : V_, n = 0 <= H_ && H_ < B_ ? B_ : H_, r = 0 <= q_ && q_ < B_ ? B_ : q_, a = 0 <= r ? r : 0 <= n ? n : x_, 0 <= X_ ? (tr(256), lr(X_, a, t, Cx)) : $_ & 4194048 && (tr(256), mr(B_, a, ev)), d = r, s = J_, c = 0 < Y_, l = U_ === b_, a = x_, r = W_, o = G_, u = K_, Cg && (H = "Transition", 0 < n ? n > a && (n = a) : n = a, 0 < i ? i > n && (i = n) : i = n, 0 < d ? d > i && (d = i) : d = i, i > d && s !== null && (f = c ? "secondary-light" : "warning", r ? r.run(console.timeStamp.bind(console, c ? "Consecutive" : "Event: " + s, d, i, H, V, f)) : console.timeStamp(c ? "Consecutive" : "Event: " + s, d, i, H, V, f)), n > i && (r ? r.run(console.timeStamp.bind(console, "Action", i, n, H, V, "primary-dark")) : console.timeStamp("Action", i, n, H, V, "primary-dark")), a > n && (i = l ? "Promise Resolved" : 5 < a - n ? "Update Blocked" : "Update", d = [], u != null && d.push(["Component name", u]), o != null && d.push(["Method name", o]), n = {
				start: n,
				end: a,
				detail: { devtools: {
					properties: d,
					track: H,
					trackGroup: V,
					color: "primary-light"
				} }
			}, r ? r.run(performance.measure.bind(performance, i, n)) : performance.measure(i, n))), H_ = V_ = -1.1, U_ = 0, X_ = -1.1, Y_ = q_, q_ = -1.1, B_ = __()), t & 62914560 && $_ & 62914560 && (tr(4194304), mr(Z_, x_, ev)), t & 2080374784 && $_ & 2080374784 && (tr(268435456), mr(Q_, x_, ev)), n = e.timeoutHandle, n !== eC && (e.timeoutHandle = eC, $S(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), Rx = 0, pl(), Gb = e, Q = n = Or(e.current, null), $ = t, nx = Kb, rx = null, ix = !1, ax = Re(e, t), ox = !1, cx = Rb, px = fx = dx = ux = lx = 0, hx = mx = null, gx = !1, t & 8 && (t |= t & 32), r = e.entangledLanes, r !== 0) for (e = e.entanglements, r &= t; 0 < r;) i = 31 - Lp(r), a = 1 << i, t |= e[i], r &= ~a;
			return sx = t, hr(), e = fg(), 1e3 < e - ug && (z.recentlyCreatedOwnerStacks = 0, ug = e), dv.discardPendingWarnings(), n;
		}
		function gl(e, t) {
			Y = null, z.H = zy, z.getCurrentStack = null, vp = !1, _p = null, t === zv || t === Vv ? (t = Ui(), nx = Yb) : t === Bv ? (t = Ui(), nx = Xb) : nx = t === sb ? ex : typeof t == "object" && t && typeof t.then == "function" ? Qb : qb, rx = t;
			var n = Q;
			n === null ? (cx = zb, ls(e, Ir(t, e.current))) : n.mode & W && Di(n);
		}
		function _l() {
			var e = uy.current;
			return e === null ? !0 : ($ & 4194048) === $ ? dy === null : ($ & 62914560) === $ || $ & 536870912 ? e === dy : !1;
		}
		function vl() {
			var e = z.H;
			return z.H = zy, e === null ? zy : e;
		}
		function yl() {
			var e = z.A;
			return z.A = jb, e;
		}
		function bl(e) {
			Cx === null && (Cx = e._debugTask == null ? null : e._debugTask);
		}
		function xl() {
			cx = Hb, ix || ($ & 4194048) !== $ && uy.current !== null || (ax = !0), !(lx & 134217727) && !(ux & 134217727) || Gb === null || dl(Gb, $, fx, !1);
		}
		function Sl(e, t, n) {
			var r = Z;
			Z |= Ib;
			var i = vl(), a = yl();
			if (Gb !== e || $ !== t) {
				if (Ip) {
					var o = e.memoizedUpdaters;
					0 < o.size && (Zl(e, $), o.clear()), Ye(e, t);
				}
				Sx = null, hl(e, t);
			}
			t = !1, o = cx;
			a: do
				try {
					if (nx !== Kb && Q !== null) {
						var s = Q, c = rx;
						switch (nx) {
							case ex:
								pl(), o = Ub;
								break a;
							case Yb:
							case Jb:
							case tx:
							case Qb:
								uy.current === null && (t = !0);
								var l = nx;
								if (nx = Kb, rx = null, kl(e, s, c, l), n && ax) {
									o = Rb;
									break a;
								}
								break;
							default: l = nx, nx = Kb, rx = null, kl(e, s, c, l);
						}
					}
					Cl(), o = cx;
					break;
				} catch (t) {
					gl(e, t);
				}
			while (1);
			return t && e.shellSuspendCounter++, ti(), Z = r, z.H = i, z.A = a, Q === null && (Gb = null, $ = 0, hr()), o;
		}
		function Cl() {
			for (; Q !== null;) El(Q);
		}
		function wl(e, t) {
			var n = Z;
			Z |= Ib;
			var r = vl(), i = yl();
			if (Gb !== e || $ !== t) {
				if (Ip) {
					var a = e.memoizedUpdaters;
					0 < a.size && (Zl(e, $), a.clear()), Ye(e, t);
				}
				Sx = null, bx = wp() + xx, hl(e, t);
			} else ax = Re(e, t);
			a: do
				try {
					if (nx !== Kb && Q !== null) b: switch (t = Q, a = rx, nx) {
						case qb:
							nx = Kb, rx = null, kl(e, t, a, qb);
							break;
						case Jb:
						case tx:
							if (Bi(a)) {
								nx = Kb, rx = null, Dl(t);
								break;
							}
							t = function() {
								nx !== Jb && nx !== tx || Gb !== e || (nx = $b), N(e);
							}, a.then(t, t);
							break a;
						case Yb:
							nx = $b;
							break a;
						case Xb:
							nx = Zb;
							break a;
						case $b:
							Bi(a) ? (nx = Kb, rx = null, Dl(t)) : (nx = Kb, rx = null, kl(e, t, a, $b));
							break;
						case Zb:
							var o = null;
							switch (Q.tag) {
								case 26: o = Q.memoizedState;
								case 5:
								case 27:
									var s = Q;
									if (o ? Jd(o) : s.stateNode.complete) {
										nx = Kb, rx = null;
										var c = s.sibling;
										if (c !== null) Q = c;
										else {
											var l = s.return;
											l === null ? Q = null : (Q = l, Al(l));
										}
										break b;
									}
									break;
								default: console.error("Unexpected type of fiber triggered a suspensey commit. This is a bug in React.");
							}
							nx = Kb, rx = null, kl(e, t, a, Zb);
							break;
						case Qb:
							nx = Kb, rx = null, kl(e, t, a, Qb);
							break;
						case ex:
							pl(), cx = Ub;
							break a;
						default: throw Error("Unexpected SuspendedReason. This is a bug in React.");
					}
					z.actQueue === null ? Tl() : Cl();
					break;
				} catch (t) {
					gl(e, t);
				}
			while (1);
			return ti(), z.H = r, z.A = i, Z = n, Q === null ? (Gb = null, $ = 0, hr(), cx) : Rb;
		}
		function Tl() {
			for (; Q !== null && !Sp();) El(Q);
		}
		function El(e) {
			var t = e.alternate;
			(e.mode & W) === U ? t = E(e, Us, t, e, sx) : (Ei(e), t = E(e, Us, t, e, sx), Di(e)), e.memoizedProps = e.pendingProps, t === null ? Al(e) : Q = t;
		}
		function Dl(e) {
			var t = E(e, Ol, e);
			e.memoizedProps = e.pendingProps, t === null ? Al(e) : Q = t;
		}
		function Ol(e) {
			var t = e.alternate, n = (e.mode & W) !== U;
			switch (n && Ei(e), e.tag) {
				case 15:
				case 0:
					t = Ds(t, e, e.pendingProps, e.type, void 0, $);
					break;
				case 11:
					t = Ds(t, e, e.pendingProps, e.type.render, e.ref, $);
					break;
				case 5: Na(e);
				default: Qs(t, e), e = Q = kr(e, sx), t = Us(t, e, sx);
			}
			return n && Di(e), t;
		}
		function kl(e, t, n, r) {
			ti(), Na(t), Gv = null, Kv = 0;
			var i = t.return;
			try {
				if (ms(e, i, t, n, $)) {
					cx = zb, ls(e, Ir(n, e.current)), Q = null;
					return;
				}
			} catch (t) {
				if (i !== null) throw Q = i, t;
				cx = zb, ls(e, Ir(n, e.current)), Q = null;
				return;
			}
			t.flags & 32768 ? (G || r === qb ? e = !0 : ax || $ & 536870912 ? e = !1 : (ix = e = !0, (r === Jb || r === tx || r === Yb || r === Qb) && (r = uy.current, r !== null && r.tag === 13 && (r.flags |= 16384))), jl(t, e)) : Al(t);
		}
		function Al(e) {
			var t = e;
			do {
				if (t.flags & 32768) {
					jl(t, ix);
					return;
				}
				var n = t.alternate;
				if (e = t.return, Ei(t), n = E(t, Xs, n, t, sx), (t.mode & W) !== U && Oi(t), n !== null) {
					Q = n;
					return;
				}
				if (t = t.sibling, t !== null) {
					Q = t;
					return;
				}
				Q = t = e;
			} while (t !== null);
			cx === Rb && (cx = Wb);
		}
		function jl(e, t) {
			do {
				var n = Zs(e.alternate, e);
				if (n !== null) {
					n.flags &= 32767, Q = n;
					return;
				}
				if ((e.mode & W) !== U) {
					Oi(e), n = e.actualDuration;
					for (var r = e.child; r !== null;) n += r.actualDuration, r = r.sibling;
					e.actualDuration = n;
				}
				if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
					Q = e;
					return;
				}
				Q = e = n;
			} while (e !== null);
			cx = Ub, Q = null;
		}
		function Ml(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
			e.cancelPendingCommit = null;
			do
				Rl();
			while (Fx !== kx);
			if (dv.flushLegacyContextWarning(), dv.flushPendingUnsafeLifecycleWarnings(), (Z & (Ib | Lb)) !== Fb) throw Error("Should not already be working.");
			if (tr(n), l === Bb ? dr(f, p, n, Cx) : r === null ? sr(f, p, n, Cx) : ur(f, p, n, r, t !== null && t.alternate !== null && t.alternate.memoizedState.isDehydrated && (t.flags & 256) != 0, Cx), t !== null) {
				if (n === 0 && console.error("finishedLanes should not be empty during a commit. This is a bug in React."), t === e.current) throw Error("Cannot commit the same tree as before. This error is likely caused by a bug in React. Please file an issue.");
				if (a = t.lanes | t.childLanes, a |= Fg, Ue(e, n, a, o, s, c), e === Gb && (Q = Gb = null, $ = 0), Lx = t, Ix = e, Rx = n, zx = a, Vx = i, Hx = r, Bx = p, Ux = d, Wx = Tx, Gx = null, t.actualDuration !== 0 || t.subtreeFlags & 10256 || t.flags & 10256 ? (e.callbackNode = null, e.callbackPriority = 0, Ql(Op, function() {
					return ZS = window.event, Wx === Tx && (Wx = Dx), zl(), null;
				})) : (e.callbackNode = null, e.callbackPriority = 0), w_ = null, S_ = __(), d !== null && fr(p, S_, d, Cx), r = (t.flags & 13878) != 0, t.subtreeFlags & 13878 || r) {
					r = z.T, z.T = null, i = B.p, B.p = Up, o = Z, Z |= Lb;
					try {
						wc(e, t, n);
					} finally {
						Z = o, B.p = i, z.T = r;
					}
				}
				Fx = Ax, Nl(), Pl(), Fl();
			}
		}
		function Nl() {
			if (Fx === Ax) {
				Fx = kx;
				var e = Ix, t = Lx, n = Rx, r = (t.flags & 13878) != 0;
				if (t.subtreeFlags & 13878 || r) {
					r = z.T, z.T = null;
					var i = B.p;
					B.p = Up;
					var a = Z;
					Z |= Lb;
					try {
						wb = n, Tb = e, yi(), Pc(t, e), Tb = wb = null, n = JS;
						var o = Gn(e.containerInfo), s = n.focusedElem, c = n.selectionRange;
						if (o !== s && s && s.ownerDocument && Wn(s.ownerDocument.documentElement, s)) {
							if (c !== null && Kn(s)) {
								var l = c.start, u = c.end;
								if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
								else {
									var d = s.ownerDocument || document, f = d && d.defaultView || window;
									if (f.getSelection) {
										var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
										!p.extend && h > g && (o = g, g = h, h = o);
										var _ = Un(s, h), v = Un(s, g);
										if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
											var y = d.createRange();
											y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
										}
									}
								}
							}
							for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
								element: p,
								left: p.scrollLeft,
								top: p.scrollTop
							});
							for (typeof s.focus == "function" && s.focus(), s = 0; s < d.length; s++) {
								var b = d[s];
								b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
							}
						}
						RC = !!qS, JS = qS = null;
					} finally {
						Z = a, B.p = i, z.T = r;
					}
				}
				e.current = t, Fx = jx;
			}
		}
		function Pl() {
			if (Fx === jx) {
				Fx = kx;
				var e = Gx;
				if (e !== null) {
					S_ = __();
					var t = C_, n = S_;
					!Cg || n <= t || (ev ? ev.run(console.timeStamp.bind(console, e, t, n, H, V, "secondary-light")) : console.timeStamp(e, t, n, H, V, "secondary-light"));
				}
				e = Ix, t = Lx, n = Rx;
				var r = (t.flags & 8772) != 0;
				if (t.subtreeFlags & 8772 || r) {
					r = z.T, z.T = null;
					var i = B.p;
					B.p = Up;
					var a = Z;
					Z |= Lb;
					try {
						wb = n, Tb = e, yi(), Tc(e, t.alternate, t), Tb = wb = null;
					} finally {
						Z = a, B.p = i, z.T = r;
					}
				}
				e = Bx, t = Ux, C_ = __(), e = t === null ? e : S_, t = C_, n = Wx === Ex, r = Cx, w_ === null ? !Cg || t <= e || (r ? r.run(console.timeStamp.bind(console, n ? "Commit Interrupted View Transition" : "Commit", e, t, H, V, n ? "error" : "secondary-dark")) : console.timeStamp(n ? "Commit Interrupted View Transition" : "Commit", e, t, H, V, n ? "error" : "secondary-dark")) : pr(e, t, w_, !1, r), Fx = Mx;
			}
		}
		function Fl() {
			if (Fx === Nx || Fx === Mx) {
				if (Fx === Nx) {
					var e = C_;
					C_ = __();
					var t = C_, n = Wx === Ex;
					!Cg || t <= e || (ev ? ev.run(console.timeStamp.bind(console, n ? "Interrupted View Transition" : "Starting Animation", e, t, H, V, n ? "error" : "secondary-light")) : console.timeStamp(n ? "Interrupted View Transition" : "Starting Animation", e, t, H, V, n ? " error" : "secondary-light")), Wx !== Ex && (Wx = Ox);
				}
				Fx = kx, Cp(), e = Ix;
				var r = Lx;
				t = Rx, n = Hx;
				var i = r.actualDuration !== 0 || (r.subtreeFlags & 10256) != 0 || (r.flags & 10256) != 0;
				i ? Fx = Px : (Fx = kx, Lx = Ix = null, Ll(e, e.pendingLanes), Qx = 0, $x = null);
				var a = e.pendingLanes;
				if (a === 0 && (wx = null), i || Yl(e), a = Xe(t), r = r.stateNode, Pp && typeof Pp.onCommitFiberRoot == "function") try {
					var o = (r.current.flags & 128) == 128;
					switch (a) {
						case Up:
							var s = Ep;
							break;
						case Wp:
							s = Dp;
							break;
						case Gp:
							s = Op;
							break;
						case Kp:
							s = Ap;
							break;
						default: s = Op;
					}
					Pp.onCommitFiberRoot(Np, r, s, o);
				} catch (e) {
					Fp || (Fp = !0, console.error("React instrumentation encountered an error: %o", e));
				}
				if (Ip && e.memoizedUpdaters.clear(), rl(), n !== null) {
					o = z.T, s = B.p, B.p = Up, z.T = null;
					try {
						var c = e.onRecoverableError;
						for (r = 0; r < n.length; r++) {
							var l = n[r], u = Il(l.stack);
							E(l.source, c, l.value, u);
						}
					} finally {
						z.T = o, B.p = s;
					}
				}
				Rx & 3 && Rl(), N(e), a = e.pendingLanes, t & 261930 && a & 42 ? (iv = !0, e === Jx ? qx++ : (qx = 0, Jx = e)) : qx = 0, i || ml(t, C_), eu(0, !1);
			}
		}
		function Il(e) {
			return e = { componentStack: e }, Object.defineProperty(e, "digest", { get: function() {
				console.error("You are accessing \"digest\" from the errorInfo object passed to onRecoverableError. This property is no longer provided as part of errorInfo but can be accessed as a property of the Error instance itself.");
			} }), e;
		}
		function Ll(e, t) {
			(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, pi(t)));
		}
		function Rl() {
			return Nl(), Pl(), Fl(), zl();
		}
		function zl() {
			if (Fx !== Px) return !1;
			var e = Ix, t = zx;
			zx = 0;
			var n = Xe(Rx), r = Gp === 0 || Gp > n ? Gp : n;
			n = z.T;
			var i = B.p;
			try {
				B.p = r, z.T = null;
				var a = Vx;
				Vx = null, r = Ix;
				var o = Rx;
				if (Fx = kx, Lx = Ix = null, Rx = 0, (Z & (Ib | Lb)) !== Fb) throw Error("Cannot flush passive effects while already rendering.");
				tr(o), Yx = !0, Xx = !1;
				var s = 0;
				if (w_ = null, s = wp(), Wx === Ox) mr(C_, s, ev);
				else {
					var c = C_, l = s, u = Wx === Dx;
					!Cg || l <= c || (Cx ? Cx.run(console.timeStamp.bind(console, u ? "Waiting for Paint" : "Waiting", c, l, H, V, "secondary-light")) : console.timeStamp(u ? "Waiting for Paint" : "Waiting", c, l, H, V, "secondary-light"));
				}
				c = Z, Z |= Lb;
				var d = r.current;
				yi(), $c(d);
				var f = r.current;
				d = Bx, yi(), Gc(r, f, o, a, d), Yl(r), Z = c;
				var p = wp();
				if (f = s, d = Cx, w_ === null ? !Cg || p <= f || (d ? d.run(console.timeStamp.bind(console, "Remaining Effects", f, p, H, V, "secondary-dark")) : console.timeStamp("Remaining Effects", f, p, H, V, "secondary-dark")) : pr(f, p, w_, !0, d), ml(o, p), eu(0, !1), Xx ? r === $x ? Qx++ : (Qx = 0, $x = r) : Qx = 0, Xx = Yx = !1, Pp && typeof Pp.onPostCommitFiberRoot == "function") try {
					Pp.onPostCommitFiberRoot(Np, r);
				} catch (e) {
					Fp || (Fp = !0, console.error("React instrumentation encountered an error: %o", e));
				}
				var m = r.current.stateNode;
				return m.effectDuration = 0, m.passiveEffectDuration = 0, !0;
			} finally {
				B.p = i, z.T = n, Ll(e, t);
			}
		}
		function Bl(e, t, n) {
			t = Ir(n, t), Ai(t), t = ds(e.stateNode, t, 2), e = oa(e, t, 2), e !== null && (He(e, 2), N(e));
		}
		function Vl(e, t, n) {
			if (eS = !1, e.tag === 3) Bl(e, e, n);
			else {
				for (; t !== null;) {
					if (t.tag === 3) {
						Bl(t, e, n);
						return;
					}
					if (t.tag === 1) {
						var r = t.stateNode;
						if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (wx === null || !wx.has(r))) {
							e = Ir(n, e), Ai(e), n = fs(2), r = oa(t, n, 2), r !== null && (ps(n, r, t, e), He(r, 2), N(r));
							return;
						}
					}
					t = t.return;
				}
				console.error("Internal React error: Attempted to capture a commit phase error inside a detached tree. This indicates a bug in React. Potential causes include deleting the same fiber more than once, committing an already-finished tree, or an inconsistent return pointer.\n\nError message:\n\n%s", n);
			}
		}
		function Hl(e, t, n) {
			var r = e.pingCache;
			if (r === null) {
				r = e.pingCache = new Pb();
				var i = /* @__PURE__ */ new Set();
				r.set(t, i);
			} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
			i.has(n) || (ox = !0, i.add(n), r = Ul.bind(null, e, t, n), Ip && Zl(e, n), t.then(r, r));
		}
		function Ul(e, t, n) {
			var r = e.pingCache;
			r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, n & 127 ? 0 > j_ && (A_ = j_ = __(), M_ = v_("Promise Resolved"), N_ = b_) : n & 4194048 && 0 > H_ && (B_ = H_ = __(), W_ = v_("Promise Resolved"), U_ = b_), il() && z.actQueue === null && console.error("A suspended resource finished loading inside a test, but the event was not wrapped in act(...).\n\nWhen testing, code that resolves suspended data should be wrapped into act(...):\n\nact(() => {\n  /* finish loading suspended data */\n});\n/* assert on the output */\n\nThis ensures that you're testing the behavior the user would see in the browser. Learn more at https://react.dev/link/wrap-tests-with-act"), Gb === e && ($ & n) === n && (cx === Hb || cx === Vb && ($ & 62914560) === $ && wp() - _x < yx ? (Z & Ib) === Fb && hl(e, 0) : dx |= n, px === $ && (px = 0)), N(e);
		}
		function Wl(e, t) {
			t === 0 && (t = Be()), e = vr(e, t), e !== null && (He(e, t), N(e));
		}
		function Gl(e) {
			var t = e.memoizedState, n = 0;
			t !== null && (n = t.retryLane), Wl(e, n);
		}
		function Kl(e, t) {
			var n = 0;
			switch (e.tag) {
				case 31:
				case 13:
					var r = e.stateNode, i = e.memoizedState;
					i !== null && (n = i.retryLane);
					break;
				case 19:
					r = e.stateNode;
					break;
				case 22:
					r = e.stateNode._retryCache;
					break;
				default: throw Error("Pinged unknown suspense boundary type. This is probably a bug in React.");
			}
			r !== null && r.delete(t), Wl(e, n);
		}
		function ql(e, t, n) {
			if (t.subtreeFlags & 67117056) for (t = t.child; t !== null;) {
				var r = e, i = t, a = i.type === Lf;
				a = n || a, i.tag === 22 ? i.memoizedState === null && (a && i.flags & 8192 ? E(i, Jl, r, i) : i.subtreeFlags & 67108864 && E(i, ql, r, i, a)) : i.flags & 67108864 ? a && E(i, Jl, r, i) : ql(r, i, a), t = t.sibling;
			}
		}
		function Jl(e, t) {
			Pe(!0);
			try {
				Rc(t), tl(t), Bc(e, t.alternate, t, !1), qc(e, t, 0, null, !1, 0);
			} finally {
				Pe(!1);
			}
		}
		function Yl(e) {
			var t = !0;
			e.current.mode & (Bg | Vg) || (t = !1), ql(e, e.current, t);
		}
		function Xl(e) {
			if ((Z & Ib) === Fb) {
				var t = e.tag;
				if (t === 3 || t === 1 || t === 0 || t === 11 || t === 14 || t === 15) {
					if (t = S(e) || "ReactComponent", tS !== null) {
						if (tS.has(t)) return;
						tS.add(t);
					} else tS = /* @__PURE__ */ new Set([t]);
					E(e, function() {
						console.error("Can't perform a React state update on a component that hasn't mounted yet. This indicates that you have a side-effect in your render function that asynchronously tries to update the component. Move this work to useEffect instead.");
					});
				}
			}
		}
		function Zl(e, t) {
			Ip && e.memoizedUpdaters.forEach(function(n) {
				Je(e, n, t);
			});
		}
		function Ql(e, t) {
			var n = z.actQueue;
			return n === null ? bp(e, t) : (n.push(t), iS);
		}
		function $l(e) {
			il() && z.actQueue === null && E(e, function() {
				console.error("An update to %s inside a test was not wrapped in act(...).\n\nWhen testing, code that causes React state updates should be wrapped into act(...):\n\nact(() => {\n  /* fire events that update state */\n});\n/* assert on the output */\n\nThis ensures that you're testing the behavior the user would see in the browser. Learn more at https://react.dev/link/wrap-tests-with-act", S(e));
			});
		}
		function N(e) {
			e !== oS && e.next === null && (oS === null ? aS = oS = e : oS = oS.next = e), lS = !0, z.actQueue === null ? sS || (sS = !0, au()) : cS || (cS = !0, au());
		}
		function eu(e, t) {
			if (!uS && lS) {
				uS = !0;
				do
					for (var n = !1, r = aS; r !== null;) {
						if (!t) if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - Lp(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 201326741 ? a & 201326741 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, ru(r, a));
						} else a = $, a = Le(r, r === Gb ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== eC), !(a & 3) || Re(r, a) || (n = !0, ru(r, a));
						r = r.next;
					}
				while (n);
				uS = !1;
			}
		}
		function P() {
			ZS = window.event, F();
		}
		function F() {
			lS = cS = sS = !1;
			var e = 0;
			dS !== 0 && qu() && (e = dS);
			for (var t = wp(), n = null, r = aS; r !== null;) {
				var i = r.next, a = tu(r, t);
				a === 0 ? (r.next = null, n === null ? aS = i : n.next = i, i === null && (oS = n)) : (n = r, (e !== 0 || a & 3) && (lS = !0)), r = i;
			}
			Fx !== kx && Fx !== Px || eu(e, !1), dS !== 0 && (dS = 0);
		}
		function tu(e, t) {
			for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
				var o = 31 - Lp(a), s = 1 << o, c = i[o];
				c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = ze(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
			}
			if (t = Gb, n = $, n = Le(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== eC), r = e.callbackNode, n === 0 || e === t && (nx === Jb || nx === tx) || e.cancelPendingCommit !== null) return r !== null && iu(r), e.callbackNode = null, e.callbackPriority = 0;
			if (!(n & 3) || Re(e, n)) {
				if (t = n & -n, t !== e.callbackPriority || z.actQueue !== null && r !== fS) iu(r);
				else return t;
				switch (Xe(n)) {
					case Up:
					case Wp:
						n = Dp;
						break;
					case Gp:
						n = Op;
						break;
					case Kp:
						n = Ap;
						break;
					default: n = Op;
				}
				return r = nu.bind(null, e), z.actQueue === null ? n = bp(n, r) : (z.actQueue.push(r), n = fS), e.callbackPriority = t, e.callbackNode = n, t;
			}
			return r !== null && iu(r), e.callbackPriority = 2, e.callbackNode = null, 2;
		}
		function nu(e, t) {
			if (iv = rv = !1, ZS = window.event, Fx !== kx && Fx !== Px) return e.callbackNode = null, e.callbackPriority = 0, null;
			var n = e.callbackNode;
			if (Wx === Tx && (Wx = Dx), Rl() && e.callbackNode !== n) return null;
			var r = $;
			return r = Le(e, e === Gb ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== eC), r === 0 ? null : (cl(e, r, t), tu(e, wp()), e.callbackNode != null && e.callbackNode === n ? nu.bind(null, e) : null);
		}
		function ru(e, t) {
			if (Rl()) return null;
			rv = iv, iv = !1, cl(e, t, !0);
		}
		function iu(e) {
			e !== fS && e !== null && xp(e);
		}
		function au() {
			z.actQueue !== null && z.actQueue.push(function() {
				return F(), null;
			}), nC(function() {
				(Z & (Ib | Lb)) === Fb ? F() : bp(Ep, P);
			});
		}
		function ou() {
			if (dS === 0) {
				var e = sv;
				e === 0 && (e = Bp, Bp <<= 1, !(Bp & 261888) && (Bp = 256)), dS = e;
			}
			return dS;
		}
		function su(e) {
			return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : (Ae(e, "action"), dn("" + e));
		}
		function cu(e, t) {
			var n = t.ownerDocument.createElement("input");
			return n.name = t.name, n.value = t.value, e.id && n.setAttribute("form", e.id), t.parentNode.insertBefore(n, t), e = new FormData(e), n.parentNode.removeChild(n), e;
		}
		function lu(e, t, n, r, i) {
			if (t === "submit" && n && n.stateNode === i) {
				var a = su((i[Yp] || null).action), o = r.submitter;
				o && (t = (t = o[Yp] || null) ? su(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
				var s = new lh("action", "action", null, r, i);
				e.push({
					event: s,
					listeners: [{
						instance: null,
						listener: function() {
							if (r.defaultPrevented) {
								if (dS !== 0) {
									var e = o ? cu(i, o) : new FormData(i), t = {
										pending: !0,
										data: e,
										method: i.method,
										action: a
									};
									Object.freeze(t), Ro(n, t, null, e);
								}
							} else typeof a == "function" && (s.preventDefault(), e = o ? cu(i, o) : new FormData(i), t = {
								pending: !0,
								data: e,
								method: i.method,
								action: a
							}, Object.freeze(t), Ro(n, t, a, e));
						},
						currentTarget: i
					}]
				});
			}
		}
		function uu(e, t, n) {
			e.currentTarget = n;
			try {
				t(e);
			} catch (e) {
				mg(e);
			}
			e.currentTarget = null;
		}
		function du(e, t) {
			t = (t & 4) != 0;
			for (var n = 0; n < e.length; n++) {
				var r = e[n];
				a: {
					var i = void 0, a = r.event;
					if (r = r.listeners, t) for (var o = r.length - 1; 0 <= o; o--) {
						var s = r[o], c = s.instance, l = s.currentTarget;
						if (s = s.listener, c !== i && a.isPropagationStopped()) break a;
						c === null ? uu(a, s, l) : E(c, uu, a, s, l), i = c;
					}
					else for (o = 0; o < r.length; o++) {
						if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== i && a.isPropagationStopped()) break a;
						c === null ? uu(a, s, l) : E(c, uu, a, s, l), i = c;
					}
				}
			}
		}
		function I(e, t) {
			mS.has(e) || console.error("Did not expect a listenToNonDelegatedEvent() call for \"%s\". This is a bug in React. Please file an issue.", e);
			var n = t[Zp];
			n === void 0 && (n = t[Zp] = /* @__PURE__ */ new Set());
			var r = e + "__bubble";
			n.has(r) || (mu(t, e, 2, !1), n.add(r));
		}
		function fu(e, t, n) {
			mS.has(e) && !t && console.error("Did not expect a listenToNativeEvent() call for \"%s\" in the bubble phase. This is a bug in React. Please file an issue.", e);
			var r = 0;
			t && (r |= 4), mu(n, e, r, t);
		}
		function pu(e) {
			if (!e[hS]) {
				e[hS] = !0, nm.forEach(function(t) {
					t !== "selectionchange" && (mS.has(t) || fu(t, !1, e), fu(t, !0, e));
				});
				var t = e.nodeType === 9 ? e : e.ownerDocument;
				t === null || t[hS] || (t[hS] = !0, fu("selectionchange", !1, t));
			}
		}
		function mu(e, t, n, r) {
			switch (hf(t)) {
				case Up:
					var i = uf;
					break;
				case Wp:
					i = df;
					break;
				default: i = ff;
			}
			n = i.bind(null, t, n, e), i = void 0, !rh || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
				capture: !0,
				passive: i
			}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
		}
		function hu(e, t, n, r, i) {
			var a = r;
			if (!(t & 1) && !(t & 2) && r !== null) a: for (;;) {
				if (r === null) return;
				var o = r.tag;
				if (o === 3 || o === 4) {
					var s = r.stateNode.containerInfo;
					if (s === i) break;
					if (o === 4) for (o = r.return; o !== null;) {
						var c = o.tag;
						if ((c === 3 || c === 4) && o.stateNode.containerInfo === i) return;
						o = o.return;
					}
					for (; s !== null;) {
						if (o = et(s), o === null) return;
						if (c = o.tag, c === 5 || c === 6 || c === 26 || c === 27) {
							r = a = o;
							continue a;
						}
						s = s.parentNode;
					}
				}
				r = r.return;
			}
			hn(function() {
				var r = a, i = pn(n), o = [];
				a: {
					var s = cg.get(e);
					if (s !== void 0) {
						var c = lh, l = e;
						switch (e) {
							case "keypress": if (vn(n) === 0) break a;
							case "keydown":
							case "keyup":
								c = Eh;
								break;
							case "focusin":
								l = "focus", c = vh;
								break;
							case "focusout":
								l = "blur", c = vh;
								break;
							case "beforeblur":
							case "afterblur":
								c = vh;
								break;
							case "click": if (n.button === 2) break a;
							case "auxclick":
							case "dblclick":
							case "mousedown":
							case "mousemove":
							case "mouseup":
							case "mouseout":
							case "mouseover":
							case "contextmenu":
								c = gh;
								break;
							case "drag":
							case "dragend":
							case "dragenter":
							case "dragexit":
							case "dragleave":
							case "dragover":
							case "dragstart":
							case "drop":
								c = _h;
								break;
							case "touchcancel":
							case "touchend":
							case "touchmove":
							case "touchstart":
								c = Oh;
								break;
							case tg:
							case ng:
							case rg:
								c = yh;
								break;
							case sg:
								c = kh;
								break;
							case "scroll":
							case "scrollend":
								c = dh;
								break;
							case "wheel":
								c = Ah;
								break;
							case "copy":
							case "cut":
							case "paste":
								c = bh;
								break;
							case "gotpointercapture":
							case "lostpointercapture":
							case "pointercancel":
							case "pointerdown":
							case "pointermove":
							case "pointerout":
							case "pointerover":
							case "pointerup":
								c = Dh;
								break;
							case "toggle":
							case "beforetoggle": c = jh;
						}
						var u = (t & 4) != 0, d = !u && (e === "scroll" || e === "scrollend"), f = u ? s === null ? null : s + "Capture" : s;
						u = [];
						for (var p = r, m; p !== null;) {
							var h = p;
							if (m = h.stateNode, h = h.tag, h !== 5 && h !== 26 && h !== 27 || m === null || f === null || (h = gn(p, f), h != null && u.push(gu(p, h, m))), d) break;
							p = p.return;
						}
						0 < u.length && (s = new c(s, l, null, n, i), o.push({
							event: s,
							listeners: u
						}));
					}
				}
				if (!(t & 7)) {
					a: {
						if (s = e === "mouseover" || e === "pointerover", c = e === "mouseout" || e === "pointerout", s && n !== Qm && (l = n.relatedTarget || n.fromElement) && (et(l) || l[Xp])) break a;
						if ((c || s) && (s = i.window === i ? i : (s = i.ownerDocument) ? s.defaultView || s.parentWindow : window, c ? (l = n.relatedTarget || n.toElement, c = r, l = l ? et(l) : null, l !== null && (d = ee(l), u = l.tag, l !== d || u !== 5 && u !== 27 && u !== 6) && (l = null)) : (c = null, l = r), c !== l)) {
							if (u = gh, h = "onMouseLeave", f = "onMouseEnter", p = "mouse", (e === "pointerout" || e === "pointerover") && (u = Dh, h = "onPointerLeave", f = "onPointerEnter", p = "pointer"), d = c == null ? s : nt(c), m = l == null ? s : nt(l), s = new u(h, p + "leave", c, n, i), s.target = d, s.relatedTarget = m, h = null, et(i) === r && (u = new u(f, p + "enter", l, n, i), u.target = m, u.relatedTarget = d, h = u), d = h, c && l) b: {
								for (u = vu, f = c, p = l, m = 0, h = f; h; h = u(h)) m++;
								h = 0;
								for (var g = p; g; g = u(g)) h++;
								for (; 0 < m - h;) f = u(f), m--;
								for (; 0 < h - m;) p = u(p), h--;
								for (; m--;) {
									if (f === p || p !== null && f === p.alternate) {
										u = f;
										break b;
									}
									f = u(f), p = u(p);
								}
								u = null;
							}
							else u = null;
							c !== null && yu(o, s, c, u, !1), l !== null && d !== null && yu(o, d, l, u, !0);
						}
					}
					a: {
						if (s = r ? nt(r) : window, c = s.nodeName && s.nodeName.toLowerCase(), c === "select" || c === "input" && s.type === "file") var _ = Nn;
						else if (On(s)) if (Gh) _ = zn;
						else {
							_ = Ln;
							var v = In;
						}
						else c = s.nodeName, !c || c.toLowerCase() !== "input" || s.type !== "checkbox" && s.type !== "radio" ? r && an(r.elementType) && (_ = Nn) : _ = Rn;
						if (_ &&= _(e, r)) {
							An(o, _, n, i);
							break a;
						}
						v && v(e, s, r), e === "focusout" && r && s.type === "number" && r.memoizedProps.value != null && Ct(s, "number", s.value);
					}
					switch (v = r ? nt(r) : window, e) {
						case "focusin":
							(On(v) || v.contentEditable === "true") && (Jh = v, Yh = r, Xh = null);
							break;
						case "focusout":
							Xh = Yh = Jh = null;
							break;
						case "mousedown":
							Zh = !0;
							break;
						case "contextmenu":
						case "mouseup":
						case "dragend":
							Zh = !1, qn(o, n, i);
							break;
						case "selectionchange": if (qh) break;
						case "keydown":
						case "keyup": qn(o, n, i);
					}
					var y;
					if (Ph) b: {
						switch (e) {
							case "compositionstart":
								var b = "onCompositionStart";
								break b;
							case "compositionend":
								b = "onCompositionEnd";
								break b;
							case "compositionupdate":
								b = "onCompositionUpdate";
								break b;
						}
						b = void 0;
					}
					else Vh ? wn(e, n) && (b = "onCompositionEnd") : e === "keydown" && n.keyCode === Nh && (b = "onCompositionStart");
					b && (Lh && n.locale !== "ko" && (Vh || b !== "onCompositionStart" ? b === "onCompositionEnd" && Vh && (y = _n()) : (ah = i, oh = "value" in ah ? ah.value : ah.textContent, Vh = !0)), v = _u(r, b), 0 < v.length && (b = new xh(b, e, null, n, i), o.push({
						event: b,
						listeners: v
					}), y ? b.data = y : (y = Tn(n), y !== null && (b.data = y)))), (y = Ih ? En(e, n) : Dn(e, n)) && (b = _u(r, "onBeforeInput"), 0 < b.length && (v = new Sh("onBeforeInput", "beforeinput", null, n, i), o.push({
						event: v,
						listeners: b
					}), v.data = y)), lu(o, e, r, n, i);
				}
				du(o, t);
			});
		}
		function gu(e, t, n) {
			return {
				instance: e,
				listener: t,
				currentTarget: n
			};
		}
		function _u(e, t) {
			for (var n = t + "Capture", r = []; e !== null;) {
				var i = e, a = i.stateNode;
				if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = gn(e, n), i != null && r.unshift(gu(e, i, a)), i = gn(e, t), i != null && r.push(gu(e, i, a))), e.tag === 3) return r;
				e = e.return;
			}
			return [];
		}
		function vu(e) {
			if (e === null) return null;
			do
				e = e.return;
			while (e && e.tag !== 5 && e.tag !== 27);
			return e || null;
		}
		function yu(e, t, n, r, i) {
			for (var a = t._reactName, o = []; n !== null && n !== r;) {
				var s = n, c = s.alternate, l = s.stateNode;
				if (s = s.tag, c !== null && c === r) break;
				s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = gn(n, a), l != null && o.unshift(gu(n, l, c))) : i || (l = gn(n, a), l != null && o.push(gu(n, l, c)))), n = n.return;
			}
			o.length !== 0 && e.push({
				event: t,
				listeners: o
			});
		}
		function bu(e, t) {
			cn(e, t), e !== "input" && e !== "textarea" && e !== "select" || t == null || t.value !== null || Gm || (Gm = !0, e === "select" && t.multiple ? console.error("`value` prop on `%s` should not be null. Consider using an empty array when `multiple` is set to `true` to clear the component or `undefined` for uncontrolled components.", e) : console.error("`value` prop on `%s` should not be null. Consider using an empty string to clear the component or `undefined` for uncontrolled components.", e));
			var n = {
				registrationNameDependencies: rm,
				possibleRegistrationNames: im
			};
			an(e) || typeof t.is == "string" || un(e, t, n), t.contentEditable && !t.suppressContentEditableWarning && t.children != null && console.error("A component is `contentEditable` and contains `children` managed by React. It is now your responsibility to guarantee that none of those nodes are unexpectedly modified or duplicated. This is probably not intentional.");
		}
		function xu(e, t, n, r) {
			t !== n && (n = Tu(n), Tu(t) !== n && (r[e] = t));
		}
		function Su(e, t, n) {
			t.forEach(function(t) {
				n[ju(t)] = t === "style" ? Mu(e) : e.getAttribute(t);
			});
		}
		function Cu(e, t) {
			!1 === t ? console.error("Expected `%s` listener to be a function, instead got `false`.\n\nIf you used to conditionally omit it with %s={condition && value}, pass %s={condition ? value : undefined} instead.", e, e, e) : console.error("Expected `%s` listener to be a function, instead got a value of `%s` type.", e, typeof t);
		}
		function wu(e, t) {
			return e = e.namespaceURI === Lm || e.namespaceURI === Rm ? e.ownerDocument.createElementNS(e.namespaceURI, e.tagName) : e.ownerDocument.createElement(e.tagName), e.innerHTML = t, e.innerHTML;
		}
		function Tu(e) {
			return Oe(e) && (console.error("The provided HTML markup uses a value of unsupported type %s. This value must be coerced to a string before using it here.", De(e)), ke(e)), (typeof e == "string" ? e : "" + e).replace(wS, "\n").replace(TS, "");
		}
		function Eu(e, t) {
			return t = Tu(t), Tu(e) === t;
		}
		function Du(e, t, n, r, i, a) {
			switch (n) {
				case "children":
					typeof r == "string" ? ($t(r, t, !1), t === "body" || t === "textarea" && r === "" || en(e, r)) : (typeof r == "number" || typeof r == "bigint") && ($t("" + r, t, !1), t !== "body" && en(e, "" + r));
					break;
				case "className":
					dt(e, "class", r);
					break;
				case "tabIndex":
					dt(e, "tabindex", r);
					break;
				case "dir":
				case "role":
				case "viewBox":
				case "width":
				case "height":
					dt(e, n, r);
					break;
				case "style":
					rn(e, r, a);
					break;
				case "data": if (t !== "object") {
					dt(e, "data", r);
					break;
				}
				case "src":
				case "href":
					if (r === "" && (t !== "a" || n !== "href")) {
						console.error(n === "src" ? "An empty string (\"\") was passed to the %s attribute. This may cause the browser to download the whole page again over the network. To fix this, either do not render the element at all or pass null to %s instead of an empty string." : "An empty string (\"\") was passed to the %s attribute. To fix this, either do not render the element at all or pass null to %s instead of an empty string.", n, n), e.removeAttribute(n);
						break;
					}
					if (r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
						e.removeAttribute(n);
						break;
					}
					Ae(r, n), r = dn("" + r), e.setAttribute(n, r);
					break;
				case "action":
				case "formAction":
					if (r != null && (t === "form" ? n === "formAction" ? console.error("You can only pass the formAction prop to <input> or <button>. Use the action prop on <form>.") : typeof r == "function" && (i.encType == null && i.method == null || xS || (xS = !0, console.error("Cannot specify a encType or method for a form that specifies a function as the action. React provides those automatically. They will get overridden.")), i.target == null || bS || (bS = !0, console.error("Cannot specify a target for a form that specifies a function as the action. The function will always be executed in the same window."))) : t === "input" || t === "button" ? n === "action" ? console.error("You can only pass the action prop to <form>. Use the formAction prop on <input> or <button>.") : t !== "input" || i.type === "submit" || i.type === "image" || vS ? t !== "button" || i.type == null || i.type === "submit" || vS ? typeof r == "function" && (i.name == null || yS || (yS = !0, console.error("Cannot specify a \"name\" prop for a button that specifies a function as a formAction. React needs it to encode which action should be invoked. It will get overridden.")), i.formEncType == null && i.formMethod == null || xS || (xS = !0, console.error("Cannot specify a formEncType or formMethod for a button that specifies a function as a formAction. React provides those automatically. They will get overridden.")), i.formTarget == null || bS || (bS = !0, console.error("Cannot specify a formTarget for a button that specifies a function as a formAction. The function will always be executed in the same window."))) : (vS = !0, console.error("A button can only specify a formAction along with type=\"submit\" or no type.")) : (vS = !0, console.error("An input can only specify a formAction along with type=\"submit\" or type=\"image\".")) : console.error(n === "action" ? "You can only pass the action prop to <form>." : "You can only pass the formAction prop to <input> or <button>.")), typeof r == "function") {
						e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
						break;
					} else typeof a == "function" && (n === "formAction" ? (t !== "input" && Du(e, t, "name", i.name, i, null), Du(e, t, "formEncType", i.formEncType, i, null), Du(e, t, "formMethod", i.formMethod, i, null), Du(e, t, "formTarget", i.formTarget, i, null)) : (Du(e, t, "encType", i.encType, i, null), Du(e, t, "method", i.method, i, null), Du(e, t, "target", i.target, i, null)));
					if (r == null || typeof r == "symbol" || typeof r == "boolean") {
						e.removeAttribute(n);
						break;
					}
					Ae(r, n), r = dn("" + r), e.setAttribute(n, r);
					break;
				case "onClick":
					r != null && (typeof r != "function" && Cu(n, r), e.onclick = fn);
					break;
				case "onScroll":
					r != null && (typeof r != "function" && Cu(n, r), I("scroll", e));
					break;
				case "onScrollEnd":
					r != null && (typeof r != "function" && Cu(n, r), I("scrollend", e));
					break;
				case "dangerouslySetInnerHTML":
					if (r != null) {
						if (typeof r != "object" || !("__html" in r)) throw Error("`props.dangerouslySetInnerHTML` must be in the form `{__html: ...}`. Please visit https://react.dev/link/dangerously-set-inner-html for more information.");
						if (n = r.__html, n != null) {
							if (i.children != null) throw Error("Can only set one of `children` or `props.dangerouslySetInnerHTML`.");
							e.innerHTML = n;
						}
					}
					break;
				case "multiple":
					e.multiple = r && typeof r != "function" && typeof r != "symbol";
					break;
				case "muted":
					e.muted = r && typeof r != "function" && typeof r != "symbol";
					break;
				case "suppressContentEditableWarning":
				case "suppressHydrationWarning":
				case "defaultValue":
				case "defaultChecked":
				case "innerHTML":
				case "ref": break;
				case "autoFocus": break;
				case "xlinkHref":
					if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
						e.removeAttribute("xlink:href");
						break;
					}
					Ae(r, n), n = dn("" + r), e.setAttributeNS(ES, "xlink:href", n);
					break;
				case "contentEditable":
				case "spellCheck":
				case "draggable":
				case "value":
				case "autoReverse":
				case "externalResourcesRequired":
				case "focusable":
				case "preserveAlpha":
					r != null && typeof r != "function" && typeof r != "symbol" ? (Ae(r, n), e.setAttribute(n, "" + r)) : e.removeAttribute(n);
					break;
				case "inert": r !== "" || CS[n] || (CS[n] = !0, console.error("Received an empty string for a boolean attribute `%s`. This will treat the attribute as if it were false. Either pass `false` to silence this warning, or pass `true` if you used an empty string in earlier versions of React to indicate this attribute is true.", n));
				case "allowFullScreen":
				case "async":
				case "autoPlay":
				case "controls":
				case "default":
				case "defer":
				case "disabled":
				case "disablePictureInPicture":
				case "disableRemotePlayback":
				case "formNoValidate":
				case "hidden":
				case "loop":
				case "noModule":
				case "noValidate":
				case "open":
				case "playsInline":
				case "readOnly":
				case "required":
				case "reversed":
				case "scoped":
				case "seamless":
				case "itemScope":
					r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
					break;
				case "capture":
				case "download":
					!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? (Ae(r, n), e.setAttribute(n, r)) : e.removeAttribute(n);
					break;
				case "cols":
				case "rows":
				case "size":
				case "span":
					r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? (Ae(r, n), e.setAttribute(n, r)) : e.removeAttribute(n);
					break;
				case "rowSpan":
				case "start":
					r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : (Ae(r, n), e.setAttribute(n, r));
					break;
				case "popover":
					I("beforetoggle", e), I("toggle", e), ut(e, "popover", r);
					break;
				case "xlinkActuate":
					ft(e, ES, "xlink:actuate", r);
					break;
				case "xlinkArcrole":
					ft(e, ES, "xlink:arcrole", r);
					break;
				case "xlinkRole":
					ft(e, ES, "xlink:role", r);
					break;
				case "xlinkShow":
					ft(e, ES, "xlink:show", r);
					break;
				case "xlinkTitle":
					ft(e, ES, "xlink:title", r);
					break;
				case "xlinkType":
					ft(e, ES, "xlink:type", r);
					break;
				case "xmlBase":
					ft(e, DS, "xml:base", r);
					break;
				case "xmlLang":
					ft(e, DS, "xml:lang", r);
					break;
				case "xmlSpace":
					ft(e, DS, "xml:space", r);
					break;
				case "is":
					a != null && console.error("Cannot update the \"is\" prop after it has been initialized."), ut(e, "is", r);
					break;
				case "innerText":
				case "textContent": break;
				case "popoverTarget": SS || typeof r != "object" || !r || (SS = !0, console.error("The `popoverTarget` prop expects the ID of an Element as a string. Received %s instead.", r));
				default: !(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N" ? (n = on(n), ut(e, n, r)) : rm.hasOwnProperty(n) && r != null && typeof r != "function" && Cu(n, r);
			}
		}
		function Ou(e, t, n, r, i, a) {
			switch (n) {
				case "style":
					rn(e, r, a);
					break;
				case "dangerouslySetInnerHTML":
					if (r != null) {
						if (typeof r != "object" || !("__html" in r)) throw Error("`props.dangerouslySetInnerHTML` must be in the form `{__html: ...}`. Please visit https://react.dev/link/dangerously-set-inner-html for more information.");
						if (n = r.__html, n != null) {
							if (i.children != null) throw Error("Can only set one of `children` or `props.dangerouslySetInnerHTML`.");
							e.innerHTML = n;
						}
					}
					break;
				case "children":
					typeof r == "string" ? en(e, r) : (typeof r == "number" || typeof r == "bigint") && en(e, "" + r);
					break;
				case "onScroll":
					r != null && (typeof r != "function" && Cu(n, r), I("scroll", e));
					break;
				case "onScrollEnd":
					r != null && (typeof r != "function" && Cu(n, r), I("scrollend", e));
					break;
				case "onClick":
					r != null && (typeof r != "function" && Cu(n, r), e.onclick = fn);
					break;
				case "suppressContentEditableWarning":
				case "suppressHydrationWarning":
				case "innerHTML":
				case "ref": break;
				case "innerText":
				case "textContent": break;
				default: if (rm.hasOwnProperty(n)) r != null && typeof r != "function" && Cu(n, r);
				else a: {
					if (n[0] === "o" && n[1] === "n" && (i = n.endsWith("Capture"), t = n.slice(2, i ? n.length - 7 : void 0), a = e[Yp] || null, a = a == null ? null : a[n], typeof a == "function" && e.removeEventListener(t, a, i), typeof r == "function")) {
						typeof a != "function" && a !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(t, r, i);
						break a;
					}
					n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : ut(e, n, r);
				}
			}
		}
		function ku(e, t, n) {
			switch (bu(t, n), t) {
				case "div":
				case "span":
				case "svg":
				case "path":
				case "a":
				case "g":
				case "p":
				case "li": break;
				case "img":
					I("error", e), I("load", e);
					var r = !1, i = !1, a;
					for (a in n) if (n.hasOwnProperty(a)) {
						var o = n[a];
						if (o != null) switch (a) {
							case "src":
								r = !0;
								break;
							case "srcSet":
								i = !0;
								break;
							case "children":
							case "dangerouslySetInnerHTML": throw Error(t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
							default: Du(e, t, a, o, n, null);
						}
					}
					i && Du(e, t, "srcSet", n.srcSet, n, null), r && Du(e, t, "src", n.src, n, null);
					return;
				case "input":
					st("input", n), I("invalid", e);
					var s = a = o = i = null, c = null, l = null;
					for (r in n) if (n.hasOwnProperty(r)) {
						var u = n[r];
						if (u != null) switch (r) {
							case "name":
								i = u;
								break;
							case "type":
								o = u;
								break;
							case "checked":
								c = u;
								break;
							case "defaultChecked":
								l = u;
								break;
							case "value":
								a = u;
								break;
							case "defaultValue":
								s = u;
								break;
							case "children":
							case "dangerouslySetInnerHTML":
								if (u != null) throw Error(t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
								break;
							default: Du(e, t, r, u, n, null);
						}
					}
					bt(e, n), St(e, a, s, c, l, o, i, !1);
					return;
				case "select":
					for (i in st("select", n), I("invalid", e), r = o = a = null, n) if (n.hasOwnProperty(i) && (s = n[i], s != null)) switch (i) {
						case "value":
							a = s;
							break;
						case "defaultValue":
							o = s;
							break;
						case "multiple": r = s;
						default: Du(e, t, i, s, n, null);
					}
					Dt(e, n), t = a, n = o, e.multiple = !!r, t == null ? n != null && Et(e, !!r, n, !0) : Et(e, !!r, t, !1);
					return;
				case "textarea":
					for (o in st("textarea", n), I("invalid", e), a = i = r = null, n) if (n.hasOwnProperty(o) && (s = n[o], s != null)) switch (o) {
						case "value":
							r = s;
							break;
						case "defaultValue":
							i = s;
							break;
						case "children":
							a = s;
							break;
						case "dangerouslySetInnerHTML":
							if (s != null) throw Error("`dangerouslySetInnerHTML` does not make sense on <textarea>.");
							break;
						default: Du(e, t, o, s, n, null);
					}
					Ot(e, n), At(e, r, i, a);
					return;
				case "option":
					for (c in wt(e, n), n) if (n.hasOwnProperty(c) && (r = n[c], r != null)) switch (c) {
						case "selected":
							e.selected = r && typeof r != "function" && typeof r != "symbol";
							break;
						default: Du(e, t, c, r, n, null);
					}
					return;
				case "dialog":
					I("beforetoggle", e), I("toggle", e), I("cancel", e), I("close", e);
					break;
				case "iframe":
				case "object":
					I("load", e);
					break;
				case "video":
				case "audio":
					for (r = 0; r < pS.length; r++) I(pS[r], e);
					break;
				case "image":
					I("error", e), I("load", e);
					break;
				case "details":
					I("toggle", e);
					break;
				case "embed":
				case "source":
				case "link": I("error", e), I("load", e);
				case "area":
				case "base":
				case "br":
				case "col":
				case "hr":
				case "keygen":
				case "meta":
				case "param":
				case "track":
				case "wbr":
				case "menuitem":
					for (l in n) if (n.hasOwnProperty(l) && (r = n[l], r != null)) switch (l) {
						case "children":
						case "dangerouslySetInnerHTML": throw Error(t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
						default: Du(e, t, l, r, n, null);
					}
					return;
				default: if (an(t)) {
					for (u in n) n.hasOwnProperty(u) && (r = n[u], r !== void 0 && Ou(e, t, u, r, n, void 0));
					return;
				}
			}
			for (s in n) n.hasOwnProperty(s) && (r = n[s], r != null && Du(e, t, s, r, n, null));
		}
		function Au(e, t, n, r) {
			switch (bu(t, r), t) {
				case "div":
				case "span":
				case "svg":
				case "path":
				case "a":
				case "g":
				case "p":
				case "li": break;
				case "input":
					var i = null, a = null, o = null, s = null, c = null, l = null, u = null;
					for (p in n) {
						var d = n[p];
						if (n.hasOwnProperty(p) && d != null) switch (p) {
							case "checked": break;
							case "value": break;
							case "defaultValue": c = d;
							default: r.hasOwnProperty(p) || Du(e, t, p, null, r, d);
						}
					}
					for (var f in r) {
						var p = r[f];
						if (d = n[f], r.hasOwnProperty(f) && (p != null || d != null)) switch (f) {
							case "type":
								a = p;
								break;
							case "name":
								i = p;
								break;
							case "checked":
								l = p;
								break;
							case "defaultChecked":
								u = p;
								break;
							case "value":
								o = p;
								break;
							case "defaultValue":
								s = p;
								break;
							case "children":
							case "dangerouslySetInnerHTML":
								if (p != null) throw Error(t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
								break;
							default: p !== d && Du(e, t, f, p, r, d);
						}
					}
					t = n.type === "checkbox" || n.type === "radio" ? n.checked != null : n.value != null, r = r.type === "checkbox" || r.type === "radio" ? r.checked != null : r.value != null, t || !r || _S || (console.error("A component is changing an uncontrolled input to be controlled. This is likely caused by the value changing from undefined to a defined value, which should not happen. Decide between using a controlled or uncontrolled input element for the lifetime of the component. More info: https://react.dev/link/controlled-components"), _S = !0), !t || r || gS || (console.error("A component is changing a controlled input to be uncontrolled. This is likely caused by the value changing from a defined to undefined, which should not happen. Decide between using a controlled or uncontrolled input element for the lifetime of the component. More info: https://react.dev/link/controlled-components"), gS = !0), xt(e, o, s, c, l, u, a, i);
					return;
				case "select":
					for (a in p = o = s = f = null, n) if (c = n[a], n.hasOwnProperty(a) && c != null) switch (a) {
						case "value": break;
						case "multiple": p = c;
						default: r.hasOwnProperty(a) || Du(e, t, a, null, r, c);
					}
					for (i in r) if (a = r[i], c = n[i], r.hasOwnProperty(i) && (a != null || c != null)) switch (i) {
						case "value":
							f = a;
							break;
						case "defaultValue":
							s = a;
							break;
						case "multiple": o = a;
						default: a !== c && Du(e, t, i, a, r, c);
					}
					r = s, t = o, n = p, f == null ? !!n != !!t && (r == null ? Et(e, !!t, t ? [] : "", !1) : Et(e, !!t, r, !0)) : Et(e, !!t, f, !1);
					return;
				case "textarea":
					for (s in p = f = null, n) if (i = n[s], n.hasOwnProperty(s) && i != null && !r.hasOwnProperty(s)) switch (s) {
						case "value": break;
						case "children": break;
						default: Du(e, t, s, null, r, i);
					}
					for (o in r) if (i = r[o], a = n[o], r.hasOwnProperty(o) && (i != null || a != null)) switch (o) {
						case "value":
							f = i;
							break;
						case "defaultValue":
							p = i;
							break;
						case "children": break;
						case "dangerouslySetInnerHTML":
							if (i != null) throw Error("`dangerouslySetInnerHTML` does not make sense on <textarea>.");
							break;
						default: i !== a && Du(e, t, o, i, r, a);
					}
					kt(e, f, p);
					return;
				case "option":
					for (var m in n) if (f = n[m], n.hasOwnProperty(m) && f != null && !r.hasOwnProperty(m)) switch (m) {
						case "selected":
							e.selected = !1;
							break;
						default: Du(e, t, m, null, r, f);
					}
					for (c in r) if (f = r[c], p = n[c], r.hasOwnProperty(c) && f !== p && (f != null || p != null)) switch (c) {
						case "selected":
							e.selected = f && typeof f != "function" && typeof f != "symbol";
							break;
						default: Du(e, t, c, f, r, p);
					}
					return;
				case "img":
				case "link":
				case "area":
				case "base":
				case "br":
				case "col":
				case "embed":
				case "hr":
				case "keygen":
				case "meta":
				case "param":
				case "source":
				case "track":
				case "wbr":
				case "menuitem":
					for (var h in n) f = n[h], n.hasOwnProperty(h) && f != null && !r.hasOwnProperty(h) && Du(e, t, h, null, r, f);
					for (l in r) if (f = r[l], p = n[l], r.hasOwnProperty(l) && f !== p && (f != null || p != null)) switch (l) {
						case "children":
						case "dangerouslySetInnerHTML":
							if (f != null) throw Error(t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
							break;
						default: Du(e, t, l, f, r, p);
					}
					return;
				default: if (an(t)) {
					for (var g in n) f = n[g], n.hasOwnProperty(g) && f !== void 0 && !r.hasOwnProperty(g) && Ou(e, t, g, void 0, r, f);
					for (u in r) f = r[u], p = n[u], !r.hasOwnProperty(u) || f === p || f === void 0 && p === void 0 || Ou(e, t, u, f, r, p);
					return;
				}
			}
			for (var _ in n) f = n[_], n.hasOwnProperty(_) && f != null && !r.hasOwnProperty(_) && Du(e, t, _, null, r, f);
			for (d in r) f = r[d], p = n[d], !r.hasOwnProperty(d) || f === p || f == null && p == null || Du(e, t, d, f, r, p);
		}
		function ju(e) {
			switch (e) {
				case "class": return "className";
				case "for": return "htmlFor";
				default: return e;
			}
		}
		function Mu(e) {
			var t = {};
			e = e.style;
			for (var n = 0; n < e.length; n++) {
				var r = e[n];
				t[r] = e.getPropertyValue(r);
			}
			return t;
		}
		function Nu(e, t, n) {
			if (t != null && typeof t != "object") console.error("The `style` prop expects a mapping from style properties to values, not a string. For example, style={{marginRight: spacing + 'em'}} when using JSX.");
			else {
				var r, i = r = "", a;
				for (a in t) if (t.hasOwnProperty(a)) {
					var o = t[a];
					o != null && typeof o != "boolean" && o !== "" && (a.indexOf("--") === 0 ? (je(o, a), r += i + a + ":" + ("" + o).trim()) : typeof o != "number" || o === 0 || Im.has(a) ? (je(o, a), r += i + a.replace(Em, "-$1").toLowerCase().replace(Dm, "-ms-") + ":" + ("" + o).trim()) : r += i + a.replace(Em, "-$1").toLowerCase().replace(Dm, "-ms-") + ":" + o + "px", i = ";");
				}
				r ||= null, t = e.getAttribute("style"), t !== r && (r = Tu(r), Tu(t) !== r && (n.style = Mu(e)));
			}
		}
		function Pu(e, t, n, r, i, a) {
			if (i.delete(n), e = e.getAttribute(n), e === null) switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean": return;
			}
			else if (r != null) switch (typeof r) {
				case "function":
				case "symbol":
				case "boolean": break;
				default: if (Ae(r, t), e === "" + r) return;
			}
			xu(t, e, r, a);
		}
		function Fu(e, t, n, r, i, a) {
			if (i.delete(n), e = e.getAttribute(n), e === null) {
				switch (typeof r) {
					case "function":
					case "symbol": return;
				}
				if (!r) return;
			} else switch (typeof r) {
				case "function":
				case "symbol": break;
				default: if (r) return;
			}
			xu(t, e, r, a);
		}
		function Iu(e, t, n, r, i, a) {
			if (i.delete(n), e = e.getAttribute(n), e === null) switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol": return;
			}
			else if (r != null) switch (typeof r) {
				case "function":
				case "symbol": break;
				default: if (Ae(r, n), e === "" + r) return;
			}
			xu(t, e, r, a);
		}
		function Lu(e, t, n, r, i, a) {
			if (i.delete(n), e = e.getAttribute(n), e === null) switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean": return;
				default: if (isNaN(r)) return;
			}
			else if (r != null) switch (typeof r) {
				case "function":
				case "symbol":
				case "boolean": break;
				default: if (!isNaN(r) && (Ae(r, t), e === "" + r)) return;
			}
			xu(t, e, r, a);
		}
		function Ru(e, t, n, r, i, a) {
			if (i.delete(n), e = e.getAttribute(n), e === null) switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean": return;
			}
			else if (r != null) switch (typeof r) {
				case "function":
				case "symbol":
				case "boolean": break;
				default: if (Ae(r, t), n = dn("" + r), e === n) return;
			}
			xu(t, e, r, a);
		}
		function zu(e, t, n, r) {
			for (var i = {}, a = /* @__PURE__ */ new Set(), o = e.attributes, s = 0; s < o.length; s++) switch (o[s].name.toLowerCase()) {
				case "value": break;
				case "checked": break;
				case "selected": break;
				default: a.add(o[s].name);
			}
			if (an(t)) {
				for (var c in n) if (n.hasOwnProperty(c)) {
					var l = n[c];
					if (l != null) {
						if (rm.hasOwnProperty(c)) typeof l != "function" && Cu(c, l);
						else if (!0 !== n.suppressHydrationWarning) switch (c) {
							case "children":
								typeof l != "string" && typeof l != "number" || xu("children", e.textContent, l, i);
								continue;
							case "suppressContentEditableWarning":
							case "suppressHydrationWarning":
							case "defaultValue":
							case "defaultChecked":
							case "innerHTML":
							case "ref": continue;
							case "dangerouslySetInnerHTML":
								o = e.innerHTML, l = l ? l.__html : void 0, l != null && (l = wu(e, l), xu(c, o, l, i));
								continue;
							case "style":
								a.delete(c), Nu(e, l, i);
								continue;
							case "offsetParent":
							case "offsetTop":
							case "offsetLeft":
							case "offsetWidth":
							case "offsetHeight":
							case "isContentEditable":
							case "outerText":
							case "outerHTML":
								a.delete(c.toLowerCase()), console.error("Assignment to read-only property will result in a no-op: `%s`", c);
								continue;
							case "className":
								a.delete("class"), o = lt(e, "class", l), xu("className", o, l, i);
								continue;
							default: r.context === WS && t !== "svg" && t !== "math" ? a.delete(c.toLowerCase()) : a.delete(c), o = lt(e, c, l), xu(c, o, l, i);
						}
					}
				}
			} else for (l in n) if (n.hasOwnProperty(l) && (c = n[l], c != null)) {
				if (rm.hasOwnProperty(l)) typeof c != "function" && Cu(l, c);
				else if (!0 !== n.suppressHydrationWarning) switch (l) {
					case "children":
						typeof c != "string" && typeof c != "number" || xu("children", e.textContent, c, i);
						continue;
					case "suppressContentEditableWarning":
					case "suppressHydrationWarning":
					case "value":
					case "checked":
					case "selected":
					case "defaultValue":
					case "defaultChecked":
					case "innerHTML":
					case "ref": continue;
					case "dangerouslySetInnerHTML":
						o = e.innerHTML, c = c ? c.__html : void 0, c != null && (c = wu(e, c), o !== c && (i[l] = { __html: o }));
						continue;
					case "className":
						Pu(e, l, "class", c, a, i);
						continue;
					case "tabIndex":
						Pu(e, l, "tabindex", c, a, i);
						continue;
					case "style":
						a.delete(l), Nu(e, c, i);
						continue;
					case "multiple":
						a.delete(l), xu(l, e.multiple, c, i);
						continue;
					case "muted":
						a.delete(l), xu(l, e.muted, c, i);
						continue;
					case "autoFocus":
						a.delete("autofocus"), xu(l, e.autofocus, c, i);
						continue;
					case "data": if (t !== "object") {
						a.delete(l), o = e.getAttribute("data"), xu(l, o, c, i);
						continue;
					}
					case "src":
					case "href":
						if (!(c !== "" || t === "a" && l === "href" || t === "object" && l === "data")) {
							console.error(l === "src" ? "An empty string (\"\") was passed to the %s attribute. This may cause the browser to download the whole page again over the network. To fix this, either do not render the element at all or pass null to %s instead of an empty string." : "An empty string (\"\") was passed to the %s attribute. To fix this, either do not render the element at all or pass null to %s instead of an empty string.", l, l);
							continue;
						}
						Ru(e, l, l, c, a, i);
						continue;
					case "action":
					case "formAction":
						if (o = e.getAttribute(l), typeof c == "function") {
							a.delete(l.toLowerCase()), l === "formAction" ? (a.delete("name"), a.delete("formenctype"), a.delete("formmethod"), a.delete("formtarget")) : (a.delete("enctype"), a.delete("method"), a.delete("target"));
							continue;
						} else if (o === OS) {
							a.delete(l.toLowerCase()), xu(l, "function", c, i);
							continue;
						}
						Ru(e, l, l.toLowerCase(), c, a, i);
						continue;
					case "xlinkHref":
						Ru(e, l, "xlink:href", c, a, i);
						continue;
					case "contentEditable":
						Iu(e, l, "contenteditable", c, a, i);
						continue;
					case "spellCheck":
						Iu(e, l, "spellcheck", c, a, i);
						continue;
					case "draggable":
					case "autoReverse":
					case "externalResourcesRequired":
					case "focusable":
					case "preserveAlpha":
						Iu(e, l, l, c, a, i);
						continue;
					case "allowFullScreen":
					case "async":
					case "autoPlay":
					case "controls":
					case "default":
					case "defer":
					case "disabled":
					case "disablePictureInPicture":
					case "disableRemotePlayback":
					case "formNoValidate":
					case "hidden":
					case "loop":
					case "noModule":
					case "noValidate":
					case "open":
					case "playsInline":
					case "readOnly":
					case "required":
					case "reversed":
					case "scoped":
					case "seamless":
					case "itemScope":
						Fu(e, l, l.toLowerCase(), c, a, i);
						continue;
					case "capture":
					case "download":
						a: {
							s = e;
							var u = o = l, d = i;
							if (a.delete(u), s = s.getAttribute(u), s === null) switch (typeof c) {
								case "undefined":
								case "function":
								case "symbol": break a;
								default: if (!1 === c) break a;
							}
							else if (c != null) switch (typeof c) {
								case "function":
								case "symbol": break;
								case "boolean":
									if (!0 === c && s === "") break a;
									break;
								default: if (Ae(c, o), s === "" + c) break a;
							}
							xu(o, s, c, d);
						}
						continue;
					case "cols":
					case "rows":
					case "size":
					case "span":
						a: {
							if (s = e, u = o = l, d = i, a.delete(u), s = s.getAttribute(u), s === null) switch (typeof c) {
								case "undefined":
								case "function":
								case "symbol":
								case "boolean": break a;
								default: if (isNaN(c) || 1 > c) break a;
							}
							else if (c != null) switch (typeof c) {
								case "function":
								case "symbol":
								case "boolean": break;
								default: if (!(isNaN(c) || 1 > c) && (Ae(c, o), s === "" + c)) break a;
							}
							xu(o, s, c, d);
						}
						continue;
					case "rowSpan":
						Lu(e, l, "rowspan", c, a, i);
						continue;
					case "start":
						Lu(e, l, l, c, a, i);
						continue;
					case "xHeight":
						Pu(e, l, "x-height", c, a, i);
						continue;
					case "xlinkActuate":
						Pu(e, l, "xlink:actuate", c, a, i);
						continue;
					case "xlinkArcrole":
						Pu(e, l, "xlink:arcrole", c, a, i);
						continue;
					case "xlinkRole":
						Pu(e, l, "xlink:role", c, a, i);
						continue;
					case "xlinkShow":
						Pu(e, l, "xlink:show", c, a, i);
						continue;
					case "xlinkTitle":
						Pu(e, l, "xlink:title", c, a, i);
						continue;
					case "xlinkType":
						Pu(e, l, "xlink:type", c, a, i);
						continue;
					case "xmlBase":
						Pu(e, l, "xml:base", c, a, i);
						continue;
					case "xmlLang":
						Pu(e, l, "xml:lang", c, a, i);
						continue;
					case "xmlSpace":
						Pu(e, l, "xml:space", c, a, i);
						continue;
					case "inert":
						c !== "" || CS[l] || (CS[l] = !0, console.error("Received an empty string for a boolean attribute `%s`. This will treat the attribute as if it were false. Either pass `false` to silence this warning, or pass `true` if you used an empty string in earlier versions of React to indicate this attribute is true.", l)), Fu(e, l, l, c, a, i);
						continue;
					default: if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N") {
						s = on(l), o = !1, r.context === WS && t !== "svg" && t !== "math" ? a.delete(s.toLowerCase()) : (u = l.toLowerCase(), u = Bm.hasOwnProperty(u) && Bm[u] || null, u !== null && u !== l && (o = !0, a.delete(u)), a.delete(s));
						a: if (u = e, d = s, s = c, ct(d)) if (u.hasAttribute(d)) u = u.getAttribute(d), Ae(s, d), s = u === "" + s ? s : u;
						else {
							switch (typeof s) {
								case "function":
								case "symbol": break a;
								case "boolean": if (u = d.toLowerCase().slice(0, 5), u !== "data-" && u !== "aria-") break a;
							}
							s = s === void 0 ? void 0 : null;
						}
						else s = void 0;
						o || xu(l, s, c, i);
					}
				}
			}
			return 0 < a.size && !0 !== n.suppressHydrationWarning && Su(e, a, i), Object.keys(i).length === 0 ? null : i;
		}
		function Bu(e, t) {
			switch (e.length) {
				case 0: return "";
				case 1: return e[0];
				case 2: return e[0] + " " + t + " " + e[1];
				default: return e.slice(0, -1).join(", ") + ", " + t + " " + e[e.length - 1];
			}
		}
		function Vu(e) {
			switch (e) {
				case "css":
				case "script":
				case "font":
				case "img":
				case "image":
				case "input":
				case "link": return !0;
				default: return !1;
			}
		}
		function Hu() {
			if (typeof performance.getEntriesByType == "function") {
				for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
					var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
					if (a && s && Vu(o)) {
						for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
							var c = n[r], l = c.startTime;
							if (l > s) break;
							var u = c.transferSize, d = c.initiatorType;
							u && Vu(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
						}
						if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
					}
				}
				if (0 < e) return t / e / 1e6;
			}
			return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
		}
		function Uu(e) {
			return e.nodeType === 9 ? e : e.ownerDocument;
		}
		function Wu(e) {
			switch (e) {
				case Rm: return GS;
				case Lm: return KS;
				default: return WS;
			}
		}
		function Gu(e, t) {
			if (e === WS) switch (t) {
				case "svg": return GS;
				case "math": return KS;
				default: return WS;
			}
			return e === GS && t === "foreignObject" ? WS : e;
		}
		function Ku(e, t) {
			return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
		}
		function qu() {
			var e = window.event;
			return e && e.type === "popstate" ? e === XS ? !1 : (XS = e, !0) : (XS = null, !1);
		}
		function Ju() {
			var e = window.event;
			return e && e !== ZS ? e.type : null;
		}
		function Yu() {
			var e = window.event;
			return e && e !== ZS ? e.timeStamp : -1.1;
		}
		function Xu(e) {
			setTimeout(function() {
				throw e;
			});
		}
		function Zu(e, t, n) {
			switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && e.focus();
					break;
				case "img": n.src ? e.src = n.src : n.srcSet && (e.srcset = n.srcSet);
			}
		}
		function Qu() {}
		function $u(e, t, n, r) {
			Au(e, t, n, r), e[Yp] = r;
		}
		function ed(e) {
			en(e, "");
		}
		function td(e, t, n) {
			e.nodeValue = n;
		}
		function nd(e) {
			if (!e.__reactWarnedAboutChildrenConflict) {
				var t = e[Yp] || null;
				if (t !== null) {
					var n = tt(e);
					n !== null && (typeof t.children == "string" || typeof t.children == "number" ? (e.__reactWarnedAboutChildrenConflict = !0, E(n, function() {
						console.error("Cannot use a ref on a React element as a container to `createRoot` or `createPortal` if that element also sets \"children\" text content using React. It should be a leaf with no children. Otherwise it's ambiguous which children should be used.");
					})) : t.dangerouslySetInnerHTML != null && (e.__reactWarnedAboutChildrenConflict = !0, E(n, function() {
						console.error("Cannot use a ref on a React element as a container to `createRoot` or `createPortal` if that element also sets \"dangerouslySetInnerHTML\" using React. It should be a leaf with no children. Otherwise it's ambiguous which children should be used.");
					})));
				}
			}
		}
		function rd(e) {
			return e === "head";
		}
		function id(e, t) {
			e.removeChild(t);
		}
		function ad(e, t) {
			(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).removeChild(t);
		}
		function od(e, t) {
			var n = t, r = 0;
			do {
				var i = n.nextSibling;
				if (e.removeChild(n), i && i.nodeType === 8) if (n = i.data, n === NS || n === jS) {
					if (r === 0) {
						e.removeChild(i), Tf(t);
						return;
					}
					r--;
				} else if (n === MS || n === PS || n === FS || n === IS || n === AS) r++;
				else if (n === LS) jd(e.ownerDocument.documentElement);
				else if (n === zS) {
					n = e.ownerDocument.head, jd(n);
					for (var a = n.firstChild; a;) {
						var o = a.nextSibling, s = a.nodeName;
						a[tm] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
					}
				} else n === RS && jd(e.ownerDocument.body);
				n = i;
			} while (n);
			Tf(t);
		}
		function sd(e, t) {
			var n = e;
			e = 0;
			do {
				var r = n.nextSibling;
				if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) if (n = r.data, n === NS) {
					if (e === 0) break;
					e--;
				} else n !== MS && n !== PS && n !== FS && n !== IS || e++;
				n = r;
			} while (n);
		}
		function cd(e) {
			sd(e, !0);
		}
		function ld(e) {
			e = e.style, typeof e.setProperty == "function" ? e.setProperty("display", "none", "important") : e.display = "none";
		}
		function ud(e) {
			e.nodeValue = "";
		}
		function dd(e) {
			sd(e, !1);
		}
		function fd(e, t) {
			t = t[US], t = t != null && t.hasOwnProperty("display") ? t.display : null, e.style.display = t == null || typeof t == "boolean" ? "" : ("" + t).trim();
		}
		function pd(e, t) {
			e.nodeValue = t;
		}
		function md(e) {
			var t = e.firstChild;
			for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
				var n = t;
				switch (t = t.nextSibling, n.nodeName) {
					case "HTML":
					case "HEAD":
					case "BODY":
						md(n), $e(n);
						continue;
					case "SCRIPT":
					case "STYLE": continue;
					case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
				}
				e.removeChild(n);
			}
		}
		function hd(e, t, n, r) {
			for (; e.nodeType === 1;) {
				var i = n;
				if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
					if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
				} else if (!r) if (t === "input" && e.type === "hidden") {
					Ae(i.name, "name");
					var a = i.name == null ? null : "" + i.name;
					if (i.type === "hidden" && e.getAttribute("name") === a) return e;
				} else return e;
				else if (!e[tm]) switch (t) {
					case "meta":
						if (!e.hasAttribute("itemprop")) break;
						return e;
					case "link":
						if (a = e.getAttribute("rel"), a === "stylesheet" && e.hasAttribute("data-precedence") || a !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
						return e;
					case "style":
						if (e.hasAttribute("data-precedence")) break;
						return e;
					case "script":
						if (a = e.getAttribute("src"), (a !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
						return e;
					default: return e;
				}
				if (e = xd(e.nextSibling), e === null) break;
			}
			return null;
		}
		function gd(e, t, n) {
			if (t === "") return null;
			for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = xd(e.nextSibling), e === null)) return null;
			return e;
		}
		function _d(e, t) {
			for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = xd(e.nextSibling), e === null)) return null;
			return e;
		}
		function vd(e) {
			return e.data === PS || e.data === FS;
		}
		function yd(e) {
			return e.data === IS || e.data === PS && e.ownerDocument.readyState !== HS;
		}
		function bd(e, t) {
			var n = e.ownerDocument;
			if (e.data === FS) e._reactRetry = t;
			else if (e.data !== PS || n.readyState !== HS) t();
			else {
				var r = function() {
					t(), n.removeEventListener("DOMContentLoaded", r);
				};
				n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
			}
		}
		function xd(e) {
			for (; e != null; e = e.nextSibling) {
				var t = e.nodeType;
				if (t === 1 || t === 3) break;
				if (t === 8) {
					if (t = e.data, t === MS || t === IS || t === PS || t === FS || t === AS || t === BS || t === VS) break;
					if (t === NS || t === jS) return null;
				}
			}
			return e;
		}
		function Sd(e) {
			if (e.nodeType === 1) {
				for (var t = e.nodeName.toLowerCase(), n = {}, r = e.attributes, i = 0; i < r.length; i++) {
					var a = r[i];
					n[ju(a.name)] = a.name.toLowerCase() === "style" ? Mu(e) : a.value;
				}
				return {
					type: t,
					props: n
				};
			}
			return e.nodeType === 8 ? e.data === AS ? {
				type: "Activity",
				props: {}
			} : {
				type: "Suspense",
				props: {}
			} : e.nodeValue;
		}
		function Cd(e, t, n) {
			return n === null || !0 !== n[kS] ? (e.nodeValue === t ? e = null : (t = Tu(t), e = Tu(e.nodeValue) === t ? null : e.nodeValue), e) : null;
		}
		function wd(e) {
			e = e.nextSibling;
			for (var t = 0; e;) {
				if (e.nodeType === 8) {
					var n = e.data;
					if (n === NS || n === jS) {
						if (t === 0) return xd(e.nextSibling);
						t--;
					} else n !== MS && n !== IS && n !== PS && n !== FS && n !== AS || t++;
				}
				e = e.nextSibling;
			}
			return null;
		}
		function Td(e) {
			e = e.previousSibling;
			for (var t = 0; e;) {
				if (e.nodeType === 8) {
					var n = e.data;
					if (n === MS || n === IS || n === PS || n === FS || n === AS) {
						if (t === 0) return e;
						t--;
					} else n !== NS && n !== jS || t++;
				}
				e = e.previousSibling;
			}
			return null;
		}
		function Ed(e) {
			Tf(e);
		}
		function Dd(e) {
			Tf(e);
		}
		function Od(e) {
			Tf(e);
		}
		function kd(e, t, n, r, i) {
			switch (i && Qt(e, r.ancestorInfo), t = Uu(n), e) {
				case "html":
					if (e = t.documentElement, !e) throw Error("React expected an <html> element (document.documentElement) to exist in the Document but one was not found. React never removes the documentElement for any Document it renders into so the cause is likely in some other script running on this page.");
					return e;
				case "head":
					if (e = t.head, !e) throw Error("React expected a <head> element (document.head) to exist in the Document but one was not found. React never removes the head for any Document it renders into so the cause is likely in some other script running on this page.");
					return e;
				case "body":
					if (e = t.body, !e) throw Error("React expected a <body> element (document.body) to exist in the Document but one was not found. React never removes the body for any Document it renders into so the cause is likely in some other script running on this page.");
					return e;
				default: throw Error("resolveSingletonInstance was called with an element type that is not supported. This is a bug in React.");
			}
		}
		function Ad(e, t, n, r) {
			if (!n[Xp] && tt(n)) {
				var i = n.tagName.toLowerCase();
				console.error("You are mounting a new %s component when a previous one has not first unmounted. It is an error to render more than one %s component at a time and attributes and children of these components will likely fail in unpredictable ways. Please only render a single instance of <%s> and if you need to mount a new one, ensure any previous ones have unmounted first.", i, i, i);
			}
			switch (e) {
				case "html":
				case "head":
				case "body": break;
				default: console.error("acquireSingletonInstance was called with an element type that is not supported. This is a bug in React.");
			}
			for (i = n.attributes; i.length;) n.removeAttributeNode(i[0]);
			ku(n, e, t), n[Jp] = r, n[Yp] = t;
		}
		function jd(e) {
			for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
			$e(e);
		}
		function Md(e) {
			return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
		}
		function Nd(e, t, n) {
			var r = fC;
			if (r && typeof t == "string" && t) {
				var i = yt(t);
				i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), uC.has(i) || (uC.add(i), e = {
					rel: e,
					crossOrigin: n,
					href: t
				}, r.querySelector(i) === null && (t = r.createElement("link"), ku(t, "link", e), it(t), r.head.appendChild(t)));
			}
		}
		function Pd(e, t, n, r) {
			var i = (i = rp.current) ? Md(i) : null;
			if (!i) throw Error("\"resourceRoot\" was expected to exist. This is a bug in React.");
			switch (e) {
				case "meta":
				case "title": return null;
				case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (n = Id(n.href), t = rt(i).hoistableStyles, r = t.get(n), r || (r = {
					type: "style",
					instance: null,
					count: 0,
					state: null
				}, t.set(n, r)), r) : {
					type: "void",
					instance: null,
					count: 0,
					state: null
				};
				case "link":
					if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
						e = Id(n.href);
						var a = rt(i).hoistableStyles, o = a.get(e);
						if (!o && (i = i.ownerDocument || i, o = {
							type: "stylesheet",
							instance: null,
							count: 0,
							state: {
								loading: iC,
								preload: null
							}
						}, a.set(e, o), (a = i.querySelector(L(e))) && !a._p && (o.instance = a, o.state.loading = aC | cC), !lC.has(e))) {
							var s = {
								rel: "preload",
								as: "style",
								href: n.href,
								crossOrigin: n.crossOrigin,
								integrity: n.integrity,
								media: n.media,
								hrefLang: n.hrefLang,
								referrerPolicy: n.referrerPolicy
							};
							lC.set(e, s), a || Rd(i, e, s, o.state);
						}
						if (t && r === null) throw n = "\n\n  - " + Fd(t) + "\n  + " + Fd(n), Error("Expected <link> not to update to be updated to a stylesheet with precedence. Check the `rel`, `href`, and `precedence` props of this component. Alternatively, check whether two different <link> components render in the same slot or share the same key." + n);
						return o;
					}
					if (t && r !== null) throw n = "\n\n  - " + Fd(t) + "\n  + " + Fd(n), Error("Expected stylesheet with precedence to not be updated to a different kind of <link>. Check the `rel`, `href`, and `precedence` props of this component. Alternatively, check whether two different <link> components render in the same slot or share the same key." + n);
					return null;
				case "script": return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = zd(n), t = rt(i).hoistableScripts, r = t.get(n), r || (r = {
					type: "script",
					instance: null,
					count: 0,
					state: null
				}, t.set(n, r)), r) : {
					type: "void",
					instance: null,
					count: 0,
					state: null
				};
				default: throw Error("getResource encountered a type it did not expect: \"" + e + "\". this is a bug in React.");
			}
		}
		function Fd(e) {
			var t = 0, n = "<link";
			return typeof e.rel == "string" ? (t++, n += " rel=\"" + e.rel + "\"") : yp.call(e, "rel") && (t++, n += " rel=\"" + (e.rel === null ? "null" : "invalid type " + typeof e.rel) + "\""), typeof e.href == "string" ? (t++, n += " href=\"" + e.href + "\"") : yp.call(e, "href") && (t++, n += " href=\"" + (e.href === null ? "null" : "invalid type " + typeof e.href) + "\""), typeof e.precedence == "string" ? (t++, n += " precedence=\"" + e.precedence + "\"") : yp.call(e, "precedence") && (t++, n += " precedence={" + (e.precedence === null ? "null" : "invalid type " + typeof e.precedence) + "}"), Object.getOwnPropertyNames(e).length > t && (n += " ..."), n + " />";
		}
		function Id(e) {
			return "href=\"" + yt(e) + "\"";
		}
		function L(e) {
			return "link[rel=\"stylesheet\"][" + e + "]";
		}
		function Ld(e) {
			return R({}, e, {
				"data-precedence": e.precedence,
				precedence: null
			});
		}
		function Rd(e, t, n, r) {
			e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]") ? r.loading = aC : (t = e.createElement("link"), r.preload = t, t.addEventListener("load", function() {
				return r.loading |= aC;
			}), t.addEventListener("error", function() {
				return r.loading |= oC;
			}), ku(t, "link", n), it(t), e.head.appendChild(t));
		}
		function zd(e) {
			return "[src=\"" + yt(e) + "\"]";
		}
		function Bd(e) {
			return "script[async]" + e;
		}
		function Vd(e, t, n) {
			if (t.count++, t.instance === null) switch (t.type) {
				case "style":
					var r = e.querySelector("style[data-href~=\"" + yt(n.href) + "\"]");
					if (r) return t.instance = r, it(r), r;
					var i = R({}, n, {
						"data-href": n.href,
						"data-precedence": n.precedence,
						href: null,
						precedence: null
					});
					return r = (e.ownerDocument || e).createElement("style"), it(r), ku(r, "style", i), Hd(r, n.precedence, e), t.instance = r;
				case "stylesheet":
					i = Id(n.href);
					var a = e.querySelector(L(i));
					if (a) return t.state.loading |= cC, t.instance = a, it(a), a;
					r = Ld(n), (i = lC.get(i)) && Ud(r, i), a = (e.ownerDocument || e).createElement("link"), it(a);
					var o = a;
					return o._p = new Promise(function(e, t) {
						o.onload = e, o.onerror = t;
					}), ku(a, "link", r), t.state.loading |= cC, Hd(a, n.precedence, e), t.instance = a;
				case "script": return a = zd(n.src), (i = e.querySelector(Bd(a))) ? (t.instance = i, it(i), i) : (r = n, (i = lC.get(a)) && (r = R({}, n), Wd(r, i)), e = e.ownerDocument || e, i = e.createElement("script"), it(i), ku(i, "link", r), e.head.appendChild(i), t.instance = i);
				case "void": return null;
				default: throw Error("acquireResource encountered a resource type it did not expect: \"" + t.type + "\". this is a bug in React.");
			}
			else t.type === "stylesheet" && (t.state.loading & cC) === iC && (r = t.instance, t.state.loading |= cC, Hd(r, n.precedence, e));
			return t.instance;
		}
		function Hd(e, t, n) {
			for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
				var s = r[o];
				if (s.dataset.precedence === t) a = s;
				else if (a !== i) break;
			}
			a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
		}
		function Ud(e, t) {
			e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
		}
		function Wd(e, t) {
			e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
		}
		function Gd(e, t, n) {
			if (pC === null) {
				var r = /* @__PURE__ */ new Map(), i = pC = /* @__PURE__ */ new Map();
				i.set(n, r);
			} else i = pC, r = i.get(n), r || (r = /* @__PURE__ */ new Map(), i.set(n, r));
			if (r.has(e)) return r;
			for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
				var a = n[i];
				if (!(a[tm] || a[Jp] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== Rm) {
					var o = a.getAttribute(t) || "";
					o = e + o;
					var s = r.get(o);
					s ? s.push(a) : r.set(o, [a]);
				}
			}
			return r;
		}
		function Kd(e, t, n) {
			e = e.ownerDocument || e, e.head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
		}
		function qd(e, t, n) {
			var r = !n.ancestorInfo.containerTagInScope;
			if (n.context === GS || t.itemProp != null) return !r || t.itemProp == null || e !== "meta" && e !== "title" && e !== "style" && e !== "link" && e !== "script" || console.error("Cannot render a <%s> outside the main document if it has an `itemProp` prop. `itemProp` suggests the tag belongs to an `itemScope` which can appear anywhere in the DOM. If you were intending for React to hoist this <%s> remove the `itemProp` prop. Otherwise, try moving this tag into the <head> or <body> of the Document.", e, e), !1;
			switch (e) {
				case "meta":
				case "title": return !0;
				case "style":
					if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") {
						r && console.error("Cannot render a <style> outside the main document without knowing its precedence and a unique href key. React can hoist and deduplicate <style> tags if you provide a `precedence` prop along with an `href` prop that does not conflict with the `href` values used in any other hoisted <style> or <link rel=\"stylesheet\" ...> tags.  Note that hoisting <style> tags is considered an advanced feature that most will not use directly. Consider moving the <style> tag to the <head> or consider adding a `precedence=\"default\"` and `href=\"some unique resource identifier\"`.");
						break;
					}
					return !0;
				case "link":
					if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) {
						if (t.rel === "stylesheet" && typeof t.precedence == "string") {
							e = t.href;
							var i = t.onError, a = t.disabled;
							n = [], t.onLoad && n.push("`onLoad`"), i && n.push("`onError`"), a != null && n.push("`disabled`"), i = Bu(n, "and"), i += n.length === 1 ? " prop" : " props", a = n.length === 1 ? "an " + i : "the " + i, n.length && console.error("React encountered a <link rel=\"stylesheet\" href=\"%s\" ... /> with a `precedence` prop that also included %s. The presence of loading and error handlers indicates an intent to manage the stylesheet loading state from your from your Component code and React will not hoist or deduplicate this stylesheet. If your intent was to have React hoist and deduplciate this stylesheet using the `precedence` prop remove the %s, otherwise remove the `precedence` prop.", e, a, i);
						}
						r && (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" ? console.error("Cannot render a <link> outside the main document without a `rel` and `href` prop. Try adding a `rel` and/or `href` prop to this <link> or moving the link into the <head> tag") : (t.onError || t.onLoad) && console.error("Cannot render a <link> with onLoad or onError listeners outside the main document. Try removing onLoad={...} and onError={...} or moving it into the root <head> tag or somewhere in the <body>."));
						break;
					}
					switch (t.rel) {
						case "stylesheet": return e = t.precedence, t = t.disabled, typeof e != "string" && r && console.error("Cannot render a <link rel=\"stylesheet\" /> outside the main document without knowing its precedence. Consider adding precedence=\"default\" or moving it into the root <head> tag."), typeof e == "string" && t == null;
						default: return !0;
					}
				case "script":
					if (e = t.async && typeof t.async != "function" && typeof t.async != "symbol", !e || t.onLoad || t.onError || !t.src || typeof t.src != "string") {
						r && (e ? t.onLoad || t.onError ? console.error("Cannot render a <script> with onLoad or onError listeners outside the main document. Try removing onLoad={...} and onError={...} or moving it into the root <head> tag or somewhere in the <body>.") : console.error("Cannot render a <script> outside the main document without `async={true}` and a non-empty `src` prop. Ensure there is a valid `src` and either make the script async or move it into the root <head> tag or somewhere in the <body>.") : console.error("Cannot render a sync or defer <script> outside the main document without knowing its order. Try adding async=\"\" or moving it into the root <head> tag."));
						break;
					}
					return !0;
				case "noscript":
				case "template": r && console.error("Cannot render <%s> outside the main document. Try moving it into the root <head> tag.", e);
			}
			return !1;
		}
		function Jd(e) {
			return !(e.type === "stylesheet" && (e.state.loading & sC) === iC);
		}
		function Yd(e, t, n, r) {
			if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && (n.state.loading & cC) === iC) {
				if (n.instance === null) {
					var i = Id(r.href), a = t.querySelector(L(i));
					if (a) {
						t = a._p, typeof t == "object" && t && typeof t.then == "function" && (e.count++, e = Zd.bind(e), t.then(e, e)), n.state.loading |= cC, n.instance = a, it(a);
						return;
					}
					a = t.ownerDocument || t, r = Ld(r), (i = lC.get(i)) && Ud(r, i), a = a.createElement("link"), it(a);
					var o = a;
					o._p = new Promise(function(e, t) {
						o.onload = e, o.onerror = t;
					}), ku(a, "link", r), n.instance = a;
				}
				e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && (n.state.loading & sC) === iC && (e.count++, n = Zd.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
			}
		}
		function Xd(e, t) {
			return e.stylesheets && e.count === 0 && Qd(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
				var r = setTimeout(function() {
					if (e.stylesheets && Qd(e, e.stylesheets), e.unsuspend) {
						var t = e.unsuspend;
						e.unsuspend = null, t();
					}
				}, mC + t);
				0 < e.imgBytes && _C === 0 && (_C = 125 * Hu() * gC);
				var i = setTimeout(function() {
					if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Qd(e, e.stylesheets), e.unsuspend)) {
						var t = e.unsuspend;
						e.unsuspend = null, t();
					}
				}, (e.imgBytes > _C ? 50 : hC) + t);
				return e.unsuspend = n, function() {
					e.unsuspend = null, clearTimeout(r), clearTimeout(i);
				};
			} : null;
		}
		function Zd() {
			if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
				if (this.stylesheets) Qd(this, this.stylesheets);
				else if (this.unsuspend) {
					var e = this.unsuspend;
					this.unsuspend = null, e();
				}
			}
		}
		function Qd(e, t) {
			e.stylesheets = null, e.unsuspend !== null && (e.count++, yC = /* @__PURE__ */ new Map(), t.forEach($d, e), yC = null, Zd.call(e));
		}
		function $d(e, t) {
			if (!(t.state.loading & cC)) {
				var n = yC.get(e);
				if (n) var r = n.get(vC);
				else {
					n = /* @__PURE__ */ new Map(), yC.set(e, n);
					for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
						var o = i[a];
						(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
					}
					r && n.set(vC, r);
				}
				i = t.instance, o = i.getAttribute("data-precedence"), a = n.get(o) || r, a === r && n.set(vC, i), n.set(o, i), this.count++, r = Zd.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= cC;
			}
		}
		function ef(e, t, n, r, i, a, o, s, c) {
			for (this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = eC, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ve(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ve(0), this.hiddenUpdates = Ve(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.incompleteTransitions = /* @__PURE__ */ new Map(), this.passiveEffectDuration = this.effectDuration = -0, this.memoizedUpdaters = /* @__PURE__ */ new Set(), e = this.pendingUpdatersLaneMap = [], t = 0; 31 > t; t++) e.push(/* @__PURE__ */ new Set());
			this._debugRootType = n ? "hydrateRoot()" : "createRoot()";
		}
		function tf(e, t, n, r, i, a, o, s, c, l, u, d) {
			return e = new ef(e, t, n, o, c, l, u, d, s), t = zg, !0 === a && (t |= Bg | Vg), t |= W, a = h(3, null, null, t), e.current = a, a.stateNode = e, t = di(), fi(t), e.pooledCache = t, fi(t), a.memoizedState = {
				element: r,
				isDehydrated: n,
				cache: t
			}, ra(a), e;
		}
		function nf(e) {
			return e ? (e = Ig, e) : Ig;
		}
		function rf(e, t, n, r, i, a) {
			if (Pp && typeof Pp.onScheduleFiberRoot == "function") try {
				Pp.onScheduleFiberRoot(Np, r, n);
			} catch (e) {
				Fp || (Fp = !0, console.error("React instrumentation encountered an error: %o", e));
			}
			i = nf(i), r.context === null ? r.context = i : r.pendingContext = i, vp && _p !== null && !DC && (DC = !0, console.error("Render methods should be a pure function of props and state; triggering nested component updates from render is not allowed. If necessary, trigger nested updates in componentDidUpdate.\n\nCheck the render method of %s.", S(_p) || "Unknown")), r = aa(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (typeof a != "function" && console.error("Expected the last optional `callback` argument to be a function. Instead received: %s.", a), r.callback = a), n = oa(e, r, t), n !== null && (mi(t, "root.render()", null), sl(n, e, t), sa(n, e, t));
		}
		function af(e, t) {
			if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
				var n = e.retryLane;
				e.retryLane = n !== 0 && n < t ? n : t;
			}
		}
		function of(e, t) {
			af(e, t), (e = e.alternate) && af(e, t);
		}
		function sf(e) {
			if (e.tag === 13 || e.tag === 31) {
				var t = vr(e, 67108864);
				t !== null && sl(t, e, 67108864), of(e, 67108864);
			}
		}
		function cf(e) {
			if (e.tag === 13 || e.tag === 31) {
				var t = al(e);
				t = qe(t);
				var n = vr(e, t);
				n !== null && sl(n, e, t), of(e, t);
			}
		}
		function lf() {
			return _p;
		}
		function uf(e, t, n, r) {
			var i = z.T;
			z.T = null;
			var a = B.p;
			try {
				B.p = Up, ff(e, t, n, r);
			} finally {
				B.p = a, z.T = i;
			}
		}
		function df(e, t, n, r) {
			var i = z.T;
			z.T = null;
			var a = B.p;
			try {
				B.p = Wp, ff(e, t, n, r);
			} finally {
				B.p = a, z.T = i;
			}
		}
		function ff(e, t, n, r) {
			if (RC) {
				var i = pf(r);
				if (i === null) hu(e, t, r, zC, n), gf(e, r);
				else if (vf(i, e, t, n, r)) r.stopPropagation();
				else if (gf(e, r), t & 4 && -1 < qC.indexOf(e)) {
					for (; i !== null;) {
						var a = tt(i);
						if (a !== null) switch (a.tag) {
							case 3:
								if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
									var o = Ie(a.pendingLanes);
									if (o !== 0) {
										var s = a;
										for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
											var c = 1 << 31 - Lp(o);
											s.entanglements[1] |= c, o &= ~c;
										}
										N(a), (Z & (Ib | Lb)) === Fb && (bx = wp() + xx, eu(0, !1));
									}
								}
								break;
							case 31:
							case 13: s = vr(a, 2), s !== null && sl(s, a, 2), fl(), of(a, 2);
						}
						if (a = pf(r), a === null && hu(e, t, r, zC, n), a === i) break;
						i = a;
					}
					i !== null && r.stopPropagation();
				} else hu(e, t, r, null, n);
			}
		}
		function pf(e) {
			return e = pn(e), mf(e);
		}
		function mf(e) {
			if (zC = null, e = et(e), e !== null) {
				var t = ee(e);
				if (t === null) e = null;
				else {
					var n = t.tag;
					if (n === 13) {
						if (e = ne(t), e !== null) return e;
						e = null;
					} else if (n === 31) {
						if (e = re(t), e !== null) return e;
						e = null;
					} else if (n === 3) {
						if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
						e = null;
					} else t !== e && (e = null);
				}
			}
			return zC = e, null;
		}
		function hf(e) {
			switch (e) {
				case "beforetoggle":
				case "cancel":
				case "click":
				case "close":
				case "contextmenu":
				case "copy":
				case "cut":
				case "auxclick":
				case "dblclick":
				case "dragend":
				case "dragstart":
				case "drop":
				case "focusin":
				case "focusout":
				case "input":
				case "invalid":
				case "keydown":
				case "keypress":
				case "keyup":
				case "mousedown":
				case "mouseup":
				case "paste":
				case "pause":
				case "play":
				case "pointercancel":
				case "pointerdown":
				case "pointerup":
				case "ratechange":
				case "reset":
				case "resize":
				case "seeked":
				case "submit":
				case "toggle":
				case "touchcancel":
				case "touchend":
				case "touchstart":
				case "volumechange":
				case "change":
				case "selectionchange":
				case "textInput":
				case "compositionstart":
				case "compositionend":
				case "compositionupdate":
				case "beforeblur":
				case "afterblur":
				case "beforeinput":
				case "blur":
				case "fullscreenchange":
				case "focus":
				case "hashchange":
				case "popstate":
				case "select":
				case "selectstart": return Up;
				case "drag":
				case "dragenter":
				case "dragexit":
				case "dragleave":
				case "dragover":
				case "mousemove":
				case "mouseout":
				case "mouseover":
				case "pointermove":
				case "pointerout":
				case "pointerover":
				case "scroll":
				case "touchmove":
				case "wheel":
				case "mouseenter":
				case "mouseleave":
				case "pointerenter":
				case "pointerleave": return Wp;
				case "message": switch (Tp()) {
					case Ep: return Up;
					case Dp: return Wp;
					case Op:
					case kp: return Gp;
					case Ap: return Kp;
					default: return Gp;
				}
				default: return Gp;
			}
		}
		function gf(e, t) {
			switch (e) {
				case "focusin":
				case "focusout":
					VC = null;
					break;
				case "dragenter":
				case "dragleave":
					HC = null;
					break;
				case "mouseover":
				case "mouseout":
					UC = null;
					break;
				case "pointerover":
				case "pointerout":
					WC.delete(t.pointerId);
					break;
				case "gotpointercapture":
				case "lostpointercapture": GC.delete(t.pointerId);
			}
		}
		function _f(e, t, n, r, i, a) {
			return e === null || e.nativeEvent !== a ? (e = {
				blockedOn: t,
				domEventName: n,
				eventSystemFlags: r,
				nativeEvent: a,
				targetContainers: [i]
			}, t !== null && (t = tt(t), t !== null && sf(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
		}
		function vf(e, t, n, r, i) {
			switch (t) {
				case "focusin": return VC = _f(VC, e, t, n, r, i), !0;
				case "dragenter": return HC = _f(HC, e, t, n, r, i), !0;
				case "mouseover": return UC = _f(UC, e, t, n, r, i), !0;
				case "pointerover":
					var a = i.pointerId;
					return WC.set(a, _f(WC.get(a) || null, e, t, n, r, i)), !0;
				case "gotpointercapture": return a = i.pointerId, GC.set(a, _f(GC.get(a) || null, e, t, n, r, i)), !0;
			}
			return !1;
		}
		function yf(e) {
			var t = et(e.target);
			if (t !== null) {
				var n = ee(t);
				if (n !== null) {
					if (t = n.tag, t === 13) {
						if (t = ne(n), t !== null) {
							e.blockedOn = t, Qe(e.priority, function() {
								cf(n);
							});
							return;
						}
					} else if (t === 31) {
						if (t = re(n), t !== null) {
							e.blockedOn = t, Qe(e.priority, function() {
								cf(n);
							});
							return;
						}
					} else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
						e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
						return;
					}
				}
			}
			e.blockedOn = null;
		}
		function bf(e) {
			if (e.blockedOn !== null) return !1;
			for (var t = e.targetContainers; 0 < t.length;) {
				var n = pf(e.nativeEvent);
				if (n === null) {
					n = e.nativeEvent;
					var r = new n.constructor(n.type, n), i = r;
					Qm !== null && console.error("Expected currently replaying event to be null. This error is likely caused by a bug in React. Please file an issue."), Qm = i, n.target.dispatchEvent(r), Qm === null && console.error("Expected currently replaying event to not be null. This error is likely caused by a bug in React. Please file an issue."), Qm = null;
				} else return t = tt(n), t !== null && sf(t), e.blockedOn = n, !1;
				t.shift();
			}
			return !0;
		}
		function xf(e, t, n) {
			bf(e) && n.delete(t);
		}
		function Sf() {
			BC = !1, VC !== null && bf(VC) && (VC = null), HC !== null && bf(HC) && (HC = null), UC !== null && bf(UC) && (UC = null), WC.forEach(xf), GC.forEach(xf);
		}
		function Cf(e, t) {
			e.blockedOn === t && (e.blockedOn = null, BC || (BC = !0, Af.unstable_scheduleCallback(Af.unstable_NormalPriority, Sf)));
		}
		function wf(e) {
			JC !== e && (JC = e, Af.unstable_scheduleCallback(Af.unstable_NormalPriority, function() {
				JC === e && (JC = null);
				for (var t = 0; t < e.length; t += 3) {
					var n = e[t], r = e[t + 1], i = e[t + 2];
					if (typeof r != "function") {
						if (mf(r || n) === null) continue;
						break;
					}
					var a = tt(n);
					a !== null && (e.splice(t, 3), t -= 3, n = {
						pending: !0,
						data: i,
						method: n.method,
						action: r
					}, Object.freeze(n), Ro(a, n, r, i));
				}
			}));
		}
		function Tf(e) {
			function t(t) {
				return Cf(t, e);
			}
			VC !== null && Cf(VC, e), HC !== null && Cf(HC, e), UC !== null && Cf(UC, e), WC.forEach(t), GC.forEach(t);
			for (var n = 0; n < KC.length; n++) {
				var r = KC[n];
				r.blockedOn === e && (r.blockedOn = null);
			}
			for (; 0 < KC.length && (n = KC[0], n.blockedOn === null);) yf(n), n.blockedOn === null && KC.shift();
			if (n = (e.ownerDocument || e).$$reactFormReplay, n != null) for (r = 0; r < n.length; r += 3) {
				var i = n[r], a = n[r + 1], o = i[Yp] || null;
				if (typeof a == "function") o || wf(n);
				else if (o) {
					var s = null;
					if (a && a.hasAttribute("formAction")) {
						if (i = a, o = a[Yp] || null) s = o.formAction;
						else if (mf(i) !== null) continue;
					} else s = o.action;
					typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), wf(n);
				}
			}
		}
		function Ef() {
			function e(e) {
				e.canIntercept && e.info === "react-transition" && e.intercept({
					handler: function() {
						return new Promise(function(e) {
							return i = e;
						});
					},
					focusReset: "manual",
					scroll: "manual"
				});
			}
			function t() {
				i !== null && (i(), i = null), r || setTimeout(n, 20);
			}
			function n() {
				if (!r && !navigation.transition) {
					var e = navigation.currentEntry;
					e && e.url != null && navigation.navigate(e.url, {
						state: e.getState(),
						info: "react-transition",
						history: "replace"
					});
				}
			}
			if (typeof navigation == "object") {
				var r = !1, i = null;
				return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
					r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
				};
			}
		}
		function Df(e) {
			this._internalRoot = e;
		}
		function Of(e) {
			this._internalRoot = e;
		}
		function kf(e) {
			e[Xp] && (e._reactRootContainer ? console.error("You are calling ReactDOMClient.createRoot() on a container that was previously passed to ReactDOM.render(). This is not supported.") : console.error("You are calling ReactDOMClient.createRoot() on a container that has already been passed to createRoot() before. Instead, call root.render() on the existing root instead if you want to update it."));
		}
		typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
		var Af = te(), jf = d(), Mf = v(), R = Object.assign, Nf = Symbol.for("react.element"), Pf = Symbol.for("react.transitional.element"), Ff = Symbol.for("react.portal"), If = Symbol.for("react.fragment"), Lf = Symbol.for("react.strict_mode"), Rf = Symbol.for("react.profiler"), zf = Symbol.for("react.consumer"), Bf = Symbol.for("react.context"), Vf = Symbol.for("react.forward_ref"), Hf = Symbol.for("react.suspense"), Uf = Symbol.for("react.suspense_list"), Wf = Symbol.for("react.memo"), Gf = Symbol.for("react.lazy"), Kf = Symbol.for("react.activity"), qf = Symbol.for("react.memo_cache_sentinel"), Jf = Symbol.iterator, Yf = Symbol.for("react.client.reference"), Xf = Array.isArray, z = jf.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, B = Mf.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Zf = Object.freeze({
			pending: !1,
			data: null,
			method: null,
			action: null
		}), Qf = [], $f = [], ep = -1, tp = le(null), np = le(null), rp = le(null), ip = le(null), ap = 0, op, sp, cp, lp, up, dp, fp;
		ge.__reactDisabledLog = !0;
		var pp, mp, hp = !1, gp = new (typeof WeakMap == "function" ? WeakMap : Map)(), _p = null, vp = !1, yp = Object.prototype.hasOwnProperty, bp = Af.unstable_scheduleCallback, xp = Af.unstable_cancelCallback, Sp = Af.unstable_shouldYield, Cp = Af.unstable_requestPaint, wp = Af.unstable_now, Tp = Af.unstable_getCurrentPriorityLevel, Ep = Af.unstable_ImmediatePriority, Dp = Af.unstable_UserBlockingPriority, Op = Af.unstable_NormalPriority, kp = Af.unstable_LowPriority, Ap = Af.unstable_IdlePriority, jp = Af.log, Mp = Af.unstable_setDisableYieldValue, Np = null, Pp = null, Fp = !1, Ip = typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u", Lp = Math.clz32 ? Math.clz32 : Fe, Rp = Math.log, zp = Math.LN2, Bp = 256, Vp = 262144, Hp = 4194304, Up = 2, Wp = 8, Gp = 32, Kp = 268435456, qp = Math.random().toString(36).slice(2), Jp = "__reactFiber$" + qp, Yp = "__reactProps$" + qp, Xp = "__reactContainer$" + qp, Zp = "__reactEvents$" + qp, Qp = "__reactListeners$" + qp, $p = "__reactHandles$" + qp, em = "__reactResources$" + qp, tm = "__reactMarker$" + qp, nm = /* @__PURE__ */ new Set(), rm = {}, im = {}, am = {
			button: !0,
			checkbox: !0,
			image: !0,
			hidden: !0,
			radio: !0,
			reset: !0,
			submit: !0
		}, om = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), sm = {}, cm = {}, lm = /[\n"\\]/g, um = !1, dm = !1, fm = !1, pm = !1, mm = !1, hm = !1, gm = ["value", "defaultValue"], _m = !1, vm = /["'&<>\n\t]|^\s|\s$/, ym = "address applet area article aside base basefont bgsound blockquote body br button caption center col colgroup dd details dir div dl dt embed fieldset figcaption figure footer form frame frameset h1 h2 h3 h4 h5 h6 head header hgroup hr html iframe img input isindex li link listing main marquee menu menuitem meta nav noembed noframes noscript object ol p param plaintext pre script section select source style summary table tbody td template textarea tfoot th thead title tr track ul wbr xmp".split(" "), bm = "applet caption html table td th marquee object template foreignObject desc title".split(" "), xm = bm.concat(["button"]), Sm = "dd dt li option optgroup p rp rt".split(" "), Cm = {
			current: null,
			formTag: null,
			aTagInScope: null,
			buttonTagInScope: null,
			nobrTagInScope: null,
			pTagInButtonScope: null,
			listItemTagAutoclosing: null,
			dlItemTagAutoclosing: null,
			containerTagInScope: null,
			implicitRootScope: !1
		}, wm = {}, Tm = {
			animation: "animationDelay animationDirection animationDuration animationFillMode animationIterationCount animationName animationPlayState animationTimingFunction".split(" "),
			background: "backgroundAttachment backgroundClip backgroundColor backgroundImage backgroundOrigin backgroundPositionX backgroundPositionY backgroundRepeat backgroundSize".split(" "),
			backgroundPosition: ["backgroundPositionX", "backgroundPositionY"],
			border: "borderBottomColor borderBottomStyle borderBottomWidth borderImageOutset borderImageRepeat borderImageSlice borderImageSource borderImageWidth borderLeftColor borderLeftStyle borderLeftWidth borderRightColor borderRightStyle borderRightWidth borderTopColor borderTopStyle borderTopWidth".split(" "),
			borderBlockEnd: [
				"borderBlockEndColor",
				"borderBlockEndStyle",
				"borderBlockEndWidth"
			],
			borderBlockStart: [
				"borderBlockStartColor",
				"borderBlockStartStyle",
				"borderBlockStartWidth"
			],
			borderBottom: [
				"borderBottomColor",
				"borderBottomStyle",
				"borderBottomWidth"
			],
			borderColor: [
				"borderBottomColor",
				"borderLeftColor",
				"borderRightColor",
				"borderTopColor"
			],
			borderImage: [
				"borderImageOutset",
				"borderImageRepeat",
				"borderImageSlice",
				"borderImageSource",
				"borderImageWidth"
			],
			borderInlineEnd: [
				"borderInlineEndColor",
				"borderInlineEndStyle",
				"borderInlineEndWidth"
			],
			borderInlineStart: [
				"borderInlineStartColor",
				"borderInlineStartStyle",
				"borderInlineStartWidth"
			],
			borderLeft: [
				"borderLeftColor",
				"borderLeftStyle",
				"borderLeftWidth"
			],
			borderRadius: [
				"borderBottomLeftRadius",
				"borderBottomRightRadius",
				"borderTopLeftRadius",
				"borderTopRightRadius"
			],
			borderRight: [
				"borderRightColor",
				"borderRightStyle",
				"borderRightWidth"
			],
			borderStyle: [
				"borderBottomStyle",
				"borderLeftStyle",
				"borderRightStyle",
				"borderTopStyle"
			],
			borderTop: [
				"borderTopColor",
				"borderTopStyle",
				"borderTopWidth"
			],
			borderWidth: [
				"borderBottomWidth",
				"borderLeftWidth",
				"borderRightWidth",
				"borderTopWidth"
			],
			columnRule: [
				"columnRuleColor",
				"columnRuleStyle",
				"columnRuleWidth"
			],
			columns: ["columnCount", "columnWidth"],
			flex: [
				"flexBasis",
				"flexGrow",
				"flexShrink"
			],
			flexFlow: ["flexDirection", "flexWrap"],
			font: "fontFamily fontFeatureSettings fontKerning fontLanguageOverride fontSize fontSizeAdjust fontStretch fontStyle fontVariant fontVariantAlternates fontVariantCaps fontVariantEastAsian fontVariantLigatures fontVariantNumeric fontVariantPosition fontWeight lineHeight".split(" "),
			fontVariant: "fontVariantAlternates fontVariantCaps fontVariantEastAsian fontVariantLigatures fontVariantNumeric fontVariantPosition".split(" "),
			gap: ["columnGap", "rowGap"],
			grid: "gridAutoColumns gridAutoFlow gridAutoRows gridTemplateAreas gridTemplateColumns gridTemplateRows".split(" "),
			gridArea: [
				"gridColumnEnd",
				"gridColumnStart",
				"gridRowEnd",
				"gridRowStart"
			],
			gridColumn: ["gridColumnEnd", "gridColumnStart"],
			gridColumnGap: ["columnGap"],
			gridGap: ["columnGap", "rowGap"],
			gridRow: ["gridRowEnd", "gridRowStart"],
			gridRowGap: ["rowGap"],
			gridTemplate: [
				"gridTemplateAreas",
				"gridTemplateColumns",
				"gridTemplateRows"
			],
			listStyle: [
				"listStyleImage",
				"listStylePosition",
				"listStyleType"
			],
			margin: [
				"marginBottom",
				"marginLeft",
				"marginRight",
				"marginTop"
			],
			marker: [
				"markerEnd",
				"markerMid",
				"markerStart"
			],
			mask: "maskClip maskComposite maskImage maskMode maskOrigin maskPositionX maskPositionY maskRepeat maskSize".split(" "),
			maskPosition: ["maskPositionX", "maskPositionY"],
			outline: [
				"outlineColor",
				"outlineStyle",
				"outlineWidth"
			],
			overflow: ["overflowX", "overflowY"],
			padding: [
				"paddingBottom",
				"paddingLeft",
				"paddingRight",
				"paddingTop"
			],
			placeContent: ["alignContent", "justifyContent"],
			placeItems: ["alignItems", "justifyItems"],
			placeSelf: ["alignSelf", "justifySelf"],
			textDecoration: [
				"textDecorationColor",
				"textDecorationLine",
				"textDecorationStyle"
			],
			textEmphasis: ["textEmphasisColor", "textEmphasisStyle"],
			transition: [
				"transitionDelay",
				"transitionDuration",
				"transitionProperty",
				"transitionTimingFunction"
			],
			wordWrap: ["overflowWrap"]
		}, Em = /([A-Z])/g, Dm = /^ms-/, Om = /^(?:webkit|moz|o)[A-Z]/, km = /^-ms-/, Am = /-(.)/g, jm = /;\s*$/, Mm = {}, Nm = {}, Pm = !1, Fm = !1, Im = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" ")), Lm = "http://www.w3.org/1998/Math/MathML", Rm = "http://www.w3.org/2000/svg", zm = /* @__PURE__ */ new Map([
			["acceptCharset", "accept-charset"],
			["htmlFor", "for"],
			["httpEquiv", "http-equiv"],
			["crossOrigin", "crossorigin"],
			["accentHeight", "accent-height"],
			["alignmentBaseline", "alignment-baseline"],
			["arabicForm", "arabic-form"],
			["baselineShift", "baseline-shift"],
			["capHeight", "cap-height"],
			["clipPath", "clip-path"],
			["clipRule", "clip-rule"],
			["colorInterpolation", "color-interpolation"],
			["colorInterpolationFilters", "color-interpolation-filters"],
			["colorProfile", "color-profile"],
			["colorRendering", "color-rendering"],
			["dominantBaseline", "dominant-baseline"],
			["enableBackground", "enable-background"],
			["fillOpacity", "fill-opacity"],
			["fillRule", "fill-rule"],
			["floodColor", "flood-color"],
			["floodOpacity", "flood-opacity"],
			["fontFamily", "font-family"],
			["fontSize", "font-size"],
			["fontSizeAdjust", "font-size-adjust"],
			["fontStretch", "font-stretch"],
			["fontStyle", "font-style"],
			["fontVariant", "font-variant"],
			["fontWeight", "font-weight"],
			["glyphName", "glyph-name"],
			["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
			["glyphOrientationVertical", "glyph-orientation-vertical"],
			["horizAdvX", "horiz-adv-x"],
			["horizOriginX", "horiz-origin-x"],
			["imageRendering", "image-rendering"],
			["letterSpacing", "letter-spacing"],
			["lightingColor", "lighting-color"],
			["markerEnd", "marker-end"],
			["markerMid", "marker-mid"],
			["markerStart", "marker-start"],
			["overlinePosition", "overline-position"],
			["overlineThickness", "overline-thickness"],
			["paintOrder", "paint-order"],
			["panose-1", "panose-1"],
			["pointerEvents", "pointer-events"],
			["renderingIntent", "rendering-intent"],
			["shapeRendering", "shape-rendering"],
			["stopColor", "stop-color"],
			["stopOpacity", "stop-opacity"],
			["strikethroughPosition", "strikethrough-position"],
			["strikethroughThickness", "strikethrough-thickness"],
			["strokeDasharray", "stroke-dasharray"],
			["strokeDashoffset", "stroke-dashoffset"],
			["strokeLinecap", "stroke-linecap"],
			["strokeLinejoin", "stroke-linejoin"],
			["strokeMiterlimit", "stroke-miterlimit"],
			["strokeOpacity", "stroke-opacity"],
			["strokeWidth", "stroke-width"],
			["textAnchor", "text-anchor"],
			["textDecoration", "text-decoration"],
			["textRendering", "text-rendering"],
			["transformOrigin", "transform-origin"],
			["underlinePosition", "underline-position"],
			["underlineThickness", "underline-thickness"],
			["unicodeBidi", "unicode-bidi"],
			["unicodeRange", "unicode-range"],
			["unitsPerEm", "units-per-em"],
			["vAlphabetic", "v-alphabetic"],
			["vHanging", "v-hanging"],
			["vIdeographic", "v-ideographic"],
			["vMathematical", "v-mathematical"],
			["vectorEffect", "vector-effect"],
			["vertAdvY", "vert-adv-y"],
			["vertOriginX", "vert-origin-x"],
			["vertOriginY", "vert-origin-y"],
			["wordSpacing", "word-spacing"],
			["writingMode", "writing-mode"],
			["xmlnsXlink", "xmlns:xlink"],
			["xHeight", "x-height"]
		]), Bm = {
			accept: "accept",
			acceptcharset: "acceptCharset",
			"accept-charset": "acceptCharset",
			accesskey: "accessKey",
			action: "action",
			allowfullscreen: "allowFullScreen",
			alt: "alt",
			as: "as",
			async: "async",
			autocapitalize: "autoCapitalize",
			autocomplete: "autoComplete",
			autocorrect: "autoCorrect",
			autofocus: "autoFocus",
			autoplay: "autoPlay",
			autosave: "autoSave",
			capture: "capture",
			cellpadding: "cellPadding",
			cellspacing: "cellSpacing",
			challenge: "challenge",
			charset: "charSet",
			checked: "checked",
			children: "children",
			cite: "cite",
			class: "className",
			classid: "classID",
			classname: "className",
			cols: "cols",
			colspan: "colSpan",
			content: "content",
			contenteditable: "contentEditable",
			contextmenu: "contextMenu",
			controls: "controls",
			controlslist: "controlsList",
			coords: "coords",
			crossorigin: "crossOrigin",
			dangerouslysetinnerhtml: "dangerouslySetInnerHTML",
			data: "data",
			datetime: "dateTime",
			default: "default",
			defaultchecked: "defaultChecked",
			defaultvalue: "defaultValue",
			defer: "defer",
			dir: "dir",
			disabled: "disabled",
			disablepictureinpicture: "disablePictureInPicture",
			disableremoteplayback: "disableRemotePlayback",
			download: "download",
			draggable: "draggable",
			enctype: "encType",
			enterkeyhint: "enterKeyHint",
			fetchpriority: "fetchPriority",
			for: "htmlFor",
			form: "form",
			formmethod: "formMethod",
			formaction: "formAction",
			formenctype: "formEncType",
			formnovalidate: "formNoValidate",
			formtarget: "formTarget",
			frameborder: "frameBorder",
			headers: "headers",
			height: "height",
			hidden: "hidden",
			high: "high",
			href: "href",
			hreflang: "hrefLang",
			htmlfor: "htmlFor",
			httpequiv: "httpEquiv",
			"http-equiv": "httpEquiv",
			icon: "icon",
			id: "id",
			imagesizes: "imageSizes",
			imagesrcset: "imageSrcSet",
			inert: "inert",
			innerhtml: "innerHTML",
			inputmode: "inputMode",
			integrity: "integrity",
			is: "is",
			itemid: "itemID",
			itemprop: "itemProp",
			itemref: "itemRef",
			itemscope: "itemScope",
			itemtype: "itemType",
			keyparams: "keyParams",
			keytype: "keyType",
			kind: "kind",
			label: "label",
			lang: "lang",
			list: "list",
			loop: "loop",
			low: "low",
			manifest: "manifest",
			marginwidth: "marginWidth",
			marginheight: "marginHeight",
			max: "max",
			maxlength: "maxLength",
			media: "media",
			mediagroup: "mediaGroup",
			method: "method",
			min: "min",
			minlength: "minLength",
			multiple: "multiple",
			muted: "muted",
			name: "name",
			nomodule: "noModule",
			nonce: "nonce",
			novalidate: "noValidate",
			open: "open",
			optimum: "optimum",
			pattern: "pattern",
			placeholder: "placeholder",
			playsinline: "playsInline",
			poster: "poster",
			preload: "preload",
			profile: "profile",
			radiogroup: "radioGroup",
			readonly: "readOnly",
			referrerpolicy: "referrerPolicy",
			rel: "rel",
			required: "required",
			reversed: "reversed",
			role: "role",
			rows: "rows",
			rowspan: "rowSpan",
			sandbox: "sandbox",
			scope: "scope",
			scoped: "scoped",
			scrolling: "scrolling",
			seamless: "seamless",
			selected: "selected",
			shape: "shape",
			size: "size",
			sizes: "sizes",
			span: "span",
			spellcheck: "spellCheck",
			src: "src",
			srcdoc: "srcDoc",
			srclang: "srcLang",
			srcset: "srcSet",
			start: "start",
			step: "step",
			style: "style",
			summary: "summary",
			tabindex: "tabIndex",
			target: "target",
			title: "title",
			type: "type",
			usemap: "useMap",
			value: "value",
			width: "width",
			wmode: "wmode",
			wrap: "wrap",
			about: "about",
			accentheight: "accentHeight",
			"accent-height": "accentHeight",
			accumulate: "accumulate",
			additive: "additive",
			alignmentbaseline: "alignmentBaseline",
			"alignment-baseline": "alignmentBaseline",
			allowreorder: "allowReorder",
			alphabetic: "alphabetic",
			amplitude: "amplitude",
			arabicform: "arabicForm",
			"arabic-form": "arabicForm",
			ascent: "ascent",
			attributename: "attributeName",
			attributetype: "attributeType",
			autoreverse: "autoReverse",
			azimuth: "azimuth",
			basefrequency: "baseFrequency",
			baselineshift: "baselineShift",
			"baseline-shift": "baselineShift",
			baseprofile: "baseProfile",
			bbox: "bbox",
			begin: "begin",
			bias: "bias",
			by: "by",
			calcmode: "calcMode",
			capheight: "capHeight",
			"cap-height": "capHeight",
			clip: "clip",
			clippath: "clipPath",
			"clip-path": "clipPath",
			clippathunits: "clipPathUnits",
			cliprule: "clipRule",
			"clip-rule": "clipRule",
			color: "color",
			colorinterpolation: "colorInterpolation",
			"color-interpolation": "colorInterpolation",
			colorinterpolationfilters: "colorInterpolationFilters",
			"color-interpolation-filters": "colorInterpolationFilters",
			colorprofile: "colorProfile",
			"color-profile": "colorProfile",
			colorrendering: "colorRendering",
			"color-rendering": "colorRendering",
			contentscripttype: "contentScriptType",
			contentstyletype: "contentStyleType",
			cursor: "cursor",
			cx: "cx",
			cy: "cy",
			d: "d",
			datatype: "datatype",
			decelerate: "decelerate",
			descent: "descent",
			diffuseconstant: "diffuseConstant",
			direction: "direction",
			display: "display",
			divisor: "divisor",
			dominantbaseline: "dominantBaseline",
			"dominant-baseline": "dominantBaseline",
			dur: "dur",
			dx: "dx",
			dy: "dy",
			edgemode: "edgeMode",
			elevation: "elevation",
			enablebackground: "enableBackground",
			"enable-background": "enableBackground",
			end: "end",
			exponent: "exponent",
			externalresourcesrequired: "externalResourcesRequired",
			fill: "fill",
			fillopacity: "fillOpacity",
			"fill-opacity": "fillOpacity",
			fillrule: "fillRule",
			"fill-rule": "fillRule",
			filter: "filter",
			filterres: "filterRes",
			filterunits: "filterUnits",
			floodopacity: "floodOpacity",
			"flood-opacity": "floodOpacity",
			floodcolor: "floodColor",
			"flood-color": "floodColor",
			focusable: "focusable",
			fontfamily: "fontFamily",
			"font-family": "fontFamily",
			fontsize: "fontSize",
			"font-size": "fontSize",
			fontsizeadjust: "fontSizeAdjust",
			"font-size-adjust": "fontSizeAdjust",
			fontstretch: "fontStretch",
			"font-stretch": "fontStretch",
			fontstyle: "fontStyle",
			"font-style": "fontStyle",
			fontvariant: "fontVariant",
			"font-variant": "fontVariant",
			fontweight: "fontWeight",
			"font-weight": "fontWeight",
			format: "format",
			from: "from",
			fx: "fx",
			fy: "fy",
			g1: "g1",
			g2: "g2",
			glyphname: "glyphName",
			"glyph-name": "glyphName",
			glyphorientationhorizontal: "glyphOrientationHorizontal",
			"glyph-orientation-horizontal": "glyphOrientationHorizontal",
			glyphorientationvertical: "glyphOrientationVertical",
			"glyph-orientation-vertical": "glyphOrientationVertical",
			glyphref: "glyphRef",
			gradienttransform: "gradientTransform",
			gradientunits: "gradientUnits",
			hanging: "hanging",
			horizadvx: "horizAdvX",
			"horiz-adv-x": "horizAdvX",
			horizoriginx: "horizOriginX",
			"horiz-origin-x": "horizOriginX",
			ideographic: "ideographic",
			imagerendering: "imageRendering",
			"image-rendering": "imageRendering",
			in2: "in2",
			in: "in",
			inlist: "inlist",
			intercept: "intercept",
			k1: "k1",
			k2: "k2",
			k3: "k3",
			k4: "k4",
			k: "k",
			kernelmatrix: "kernelMatrix",
			kernelunitlength: "kernelUnitLength",
			kerning: "kerning",
			keypoints: "keyPoints",
			keysplines: "keySplines",
			keytimes: "keyTimes",
			lengthadjust: "lengthAdjust",
			letterspacing: "letterSpacing",
			"letter-spacing": "letterSpacing",
			lightingcolor: "lightingColor",
			"lighting-color": "lightingColor",
			limitingconeangle: "limitingConeAngle",
			local: "local",
			markerend: "markerEnd",
			"marker-end": "markerEnd",
			markerheight: "markerHeight",
			markermid: "markerMid",
			"marker-mid": "markerMid",
			markerstart: "markerStart",
			"marker-start": "markerStart",
			markerunits: "markerUnits",
			markerwidth: "markerWidth",
			mask: "mask",
			maskcontentunits: "maskContentUnits",
			maskunits: "maskUnits",
			mathematical: "mathematical",
			mode: "mode",
			numoctaves: "numOctaves",
			offset: "offset",
			opacity: "opacity",
			operator: "operator",
			order: "order",
			orient: "orient",
			orientation: "orientation",
			origin: "origin",
			overflow: "overflow",
			overlineposition: "overlinePosition",
			"overline-position": "overlinePosition",
			overlinethickness: "overlineThickness",
			"overline-thickness": "overlineThickness",
			paintorder: "paintOrder",
			"paint-order": "paintOrder",
			panose1: "panose1",
			"panose-1": "panose1",
			pathlength: "pathLength",
			patterncontentunits: "patternContentUnits",
			patterntransform: "patternTransform",
			patternunits: "patternUnits",
			pointerevents: "pointerEvents",
			"pointer-events": "pointerEvents",
			points: "points",
			pointsatx: "pointsAtX",
			pointsaty: "pointsAtY",
			pointsatz: "pointsAtZ",
			popover: "popover",
			popovertarget: "popoverTarget",
			popovertargetaction: "popoverTargetAction",
			prefix: "prefix",
			preservealpha: "preserveAlpha",
			preserveaspectratio: "preserveAspectRatio",
			primitiveunits: "primitiveUnits",
			property: "property",
			r: "r",
			radius: "radius",
			refx: "refX",
			refy: "refY",
			renderingintent: "renderingIntent",
			"rendering-intent": "renderingIntent",
			repeatcount: "repeatCount",
			repeatdur: "repeatDur",
			requiredextensions: "requiredExtensions",
			requiredfeatures: "requiredFeatures",
			resource: "resource",
			restart: "restart",
			result: "result",
			results: "results",
			rotate: "rotate",
			rx: "rx",
			ry: "ry",
			scale: "scale",
			security: "security",
			seed: "seed",
			shaperendering: "shapeRendering",
			"shape-rendering": "shapeRendering",
			slope: "slope",
			spacing: "spacing",
			specularconstant: "specularConstant",
			specularexponent: "specularExponent",
			speed: "speed",
			spreadmethod: "spreadMethod",
			startoffset: "startOffset",
			stddeviation: "stdDeviation",
			stemh: "stemh",
			stemv: "stemv",
			stitchtiles: "stitchTiles",
			stopcolor: "stopColor",
			"stop-color": "stopColor",
			stopopacity: "stopOpacity",
			"stop-opacity": "stopOpacity",
			strikethroughposition: "strikethroughPosition",
			"strikethrough-position": "strikethroughPosition",
			strikethroughthickness: "strikethroughThickness",
			"strikethrough-thickness": "strikethroughThickness",
			string: "string",
			stroke: "stroke",
			strokedasharray: "strokeDasharray",
			"stroke-dasharray": "strokeDasharray",
			strokedashoffset: "strokeDashoffset",
			"stroke-dashoffset": "strokeDashoffset",
			strokelinecap: "strokeLinecap",
			"stroke-linecap": "strokeLinecap",
			strokelinejoin: "strokeLinejoin",
			"stroke-linejoin": "strokeLinejoin",
			strokemiterlimit: "strokeMiterlimit",
			"stroke-miterlimit": "strokeMiterlimit",
			strokewidth: "strokeWidth",
			"stroke-width": "strokeWidth",
			strokeopacity: "strokeOpacity",
			"stroke-opacity": "strokeOpacity",
			suppresscontenteditablewarning: "suppressContentEditableWarning",
			suppresshydrationwarning: "suppressHydrationWarning",
			surfacescale: "surfaceScale",
			systemlanguage: "systemLanguage",
			tablevalues: "tableValues",
			targetx: "targetX",
			targety: "targetY",
			textanchor: "textAnchor",
			"text-anchor": "textAnchor",
			textdecoration: "textDecoration",
			"text-decoration": "textDecoration",
			textlength: "textLength",
			textrendering: "textRendering",
			"text-rendering": "textRendering",
			to: "to",
			transform: "transform",
			transformorigin: "transformOrigin",
			"transform-origin": "transformOrigin",
			typeof: "typeof",
			u1: "u1",
			u2: "u2",
			underlineposition: "underlinePosition",
			"underline-position": "underlinePosition",
			underlinethickness: "underlineThickness",
			"underline-thickness": "underlineThickness",
			unicode: "unicode",
			unicodebidi: "unicodeBidi",
			"unicode-bidi": "unicodeBidi",
			unicoderange: "unicodeRange",
			"unicode-range": "unicodeRange",
			unitsperem: "unitsPerEm",
			"units-per-em": "unitsPerEm",
			unselectable: "unselectable",
			valphabetic: "vAlphabetic",
			"v-alphabetic": "vAlphabetic",
			values: "values",
			vectoreffect: "vectorEffect",
			"vector-effect": "vectorEffect",
			version: "version",
			vertadvy: "vertAdvY",
			"vert-adv-y": "vertAdvY",
			vertoriginx: "vertOriginX",
			"vert-origin-x": "vertOriginX",
			vertoriginy: "vertOriginY",
			"vert-origin-y": "vertOriginY",
			vhanging: "vHanging",
			"v-hanging": "vHanging",
			videographic: "vIdeographic",
			"v-ideographic": "vIdeographic",
			viewbox: "viewBox",
			viewtarget: "viewTarget",
			visibility: "visibility",
			vmathematical: "vMathematical",
			"v-mathematical": "vMathematical",
			vocab: "vocab",
			widths: "widths",
			wordspacing: "wordSpacing",
			"word-spacing": "wordSpacing",
			writingmode: "writingMode",
			"writing-mode": "writingMode",
			x1: "x1",
			x2: "x2",
			x: "x",
			xchannelselector: "xChannelSelector",
			xheight: "xHeight",
			"x-height": "xHeight",
			xlinkactuate: "xlinkActuate",
			"xlink:actuate": "xlinkActuate",
			xlinkarcrole: "xlinkArcrole",
			"xlink:arcrole": "xlinkArcrole",
			xlinkhref: "xlinkHref",
			"xlink:href": "xlinkHref",
			xlinkrole: "xlinkRole",
			"xlink:role": "xlinkRole",
			xlinkshow: "xlinkShow",
			"xlink:show": "xlinkShow",
			xlinktitle: "xlinkTitle",
			"xlink:title": "xlinkTitle",
			xlinktype: "xlinkType",
			"xlink:type": "xlinkType",
			xmlbase: "xmlBase",
			"xml:base": "xmlBase",
			xmllang: "xmlLang",
			"xml:lang": "xmlLang",
			xmlns: "xmlns",
			"xml:space": "xmlSpace",
			xmlnsxlink: "xmlnsXlink",
			"xmlns:xlink": "xmlnsXlink",
			xmlspace: "xmlSpace",
			y1: "y1",
			y2: "y2",
			y: "y",
			ychannelselector: "yChannelSelector",
			z: "z",
			zoomandpan: "zoomAndPan"
		}, Vm = {
			"aria-current": 0,
			"aria-description": 0,
			"aria-details": 0,
			"aria-disabled": 0,
			"aria-hidden": 0,
			"aria-invalid": 0,
			"aria-keyshortcuts": 0,
			"aria-label": 0,
			"aria-roledescription": 0,
			"aria-autocomplete": 0,
			"aria-checked": 0,
			"aria-expanded": 0,
			"aria-haspopup": 0,
			"aria-level": 0,
			"aria-modal": 0,
			"aria-multiline": 0,
			"aria-multiselectable": 0,
			"aria-orientation": 0,
			"aria-placeholder": 0,
			"aria-pressed": 0,
			"aria-readonly": 0,
			"aria-required": 0,
			"aria-selected": 0,
			"aria-sort": 0,
			"aria-valuemax": 0,
			"aria-valuemin": 0,
			"aria-valuenow": 0,
			"aria-valuetext": 0,
			"aria-atomic": 0,
			"aria-busy": 0,
			"aria-live": 0,
			"aria-relevant": 0,
			"aria-dropeffect": 0,
			"aria-grabbed": 0,
			"aria-activedescendant": 0,
			"aria-colcount": 0,
			"aria-colindex": 0,
			"aria-colspan": 0,
			"aria-controls": 0,
			"aria-describedby": 0,
			"aria-errormessage": 0,
			"aria-flowto": 0,
			"aria-labelledby": 0,
			"aria-owns": 0,
			"aria-posinset": 0,
			"aria-rowcount": 0,
			"aria-rowindex": 0,
			"aria-rowspan": 0,
			"aria-setsize": 0,
			"aria-braillelabel": 0,
			"aria-brailleroledescription": 0,
			"aria-colindextext": 0,
			"aria-rowindextext": 0
		}, Hm = {}, Um = RegExp("^(aria)-[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Wm = RegExp("^(aria)[A-Z][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Gm = !1, Km = {}, qm = /^on./, Jm = /^on[^A-Z]/, Ym = RegExp("^(aria)-[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Xm = RegExp("^(aria)[A-Z][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Zm = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i, Qm = null, $m = null, eh = null, th = !1, nh = !(typeof window > "u" || window.document === void 0 || window.document.createElement === void 0), rh = !1;
		if (nh) try {
			var ih = {};
			Object.defineProperty(ih, "passive", { get: function() {
				rh = !0;
			} }), window.addEventListener("test", ih, ih), window.removeEventListener("test", ih, ih);
		} catch {
			rh = !1;
		}
		var ah = null, oh = null, sh = null, ch = {
			eventPhase: 0,
			bubbles: 0,
			cancelable: 0,
			timeStamp: function(e) {
				return e.timeStamp || Date.now();
			},
			defaultPrevented: 0,
			isTrusted: 0
		}, lh = xn(ch), uh = R({}, ch, {
			view: 0,
			detail: 0
		}), dh = xn(uh), fh, ph, mh, hh = R({}, uh, {
			screenX: 0,
			screenY: 0,
			clientX: 0,
			clientY: 0,
			pageX: 0,
			pageY: 0,
			ctrlKey: 0,
			shiftKey: 0,
			altKey: 0,
			metaKey: 0,
			getModifierState: Cn,
			button: 0,
			buttons: 0,
			relatedTarget: function(e) {
				return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
			},
			movementX: function(e) {
				return "movementX" in e ? e.movementX : (e !== mh && (mh && e.type === "mousemove" ? (fh = e.screenX - mh.screenX, ph = e.screenY - mh.screenY) : ph = fh = 0, mh = e), fh);
			},
			movementY: function(e) {
				return "movementY" in e ? e.movementY : ph;
			}
		}), gh = xn(hh), _h = xn(R({}, hh, { dataTransfer: 0 })), vh = xn(R({}, uh, { relatedTarget: 0 })), yh = xn(R({}, ch, {
			animationName: 0,
			elapsedTime: 0,
			pseudoElement: 0
		})), bh = xn(R({}, ch, { clipboardData: function(e) {
			return "clipboardData" in e ? e.clipboardData : window.clipboardData;
		} })), xh = xn(R({}, ch, { data: 0 })), Sh = xh, Ch = {
			Esc: "Escape",
			Spacebar: " ",
			Left: "ArrowLeft",
			Up: "ArrowUp",
			Right: "ArrowRight",
			Down: "ArrowDown",
			Del: "Delete",
			Win: "OS",
			Menu: "ContextMenu",
			Apps: "ContextMenu",
			Scroll: "ScrollLock",
			MozPrintableKey: "Unidentified"
		}, wh = {
			8: "Backspace",
			9: "Tab",
			12: "Clear",
			13: "Enter",
			16: "Shift",
			17: "Control",
			18: "Alt",
			19: "Pause",
			20: "CapsLock",
			27: "Escape",
			32: " ",
			33: "PageUp",
			34: "PageDown",
			35: "End",
			36: "Home",
			37: "ArrowLeft",
			38: "ArrowUp",
			39: "ArrowRight",
			40: "ArrowDown",
			45: "Insert",
			46: "Delete",
			112: "F1",
			113: "F2",
			114: "F3",
			115: "F4",
			116: "F5",
			117: "F6",
			118: "F7",
			119: "F8",
			120: "F9",
			121: "F10",
			122: "F11",
			123: "F12",
			144: "NumLock",
			145: "ScrollLock",
			224: "Meta"
		}, Th = {
			Alt: "altKey",
			Control: "ctrlKey",
			Meta: "metaKey",
			Shift: "shiftKey"
		}, Eh = xn(R({}, uh, {
			key: function(e) {
				if (e.key) {
					var t = Ch[e.key] || e.key;
					if (t !== "Unidentified") return t;
				}
				return e.type === "keypress" ? (e = vn(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? wh[e.keyCode] || "Unidentified" : "";
			},
			code: 0,
			location: 0,
			ctrlKey: 0,
			shiftKey: 0,
			altKey: 0,
			metaKey: 0,
			repeat: 0,
			locale: 0,
			getModifierState: Cn,
			charCode: function(e) {
				return e.type === "keypress" ? vn(e) : 0;
			},
			keyCode: function(e) {
				return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
			},
			which: function(e) {
				return e.type === "keypress" ? vn(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
			}
		})), Dh = xn(R({}, hh, {
			pointerId: 0,
			width: 0,
			height: 0,
			pressure: 0,
			tangentialPressure: 0,
			tiltX: 0,
			tiltY: 0,
			twist: 0,
			pointerType: 0,
			isPrimary: 0
		})), Oh = xn(R({}, uh, {
			touches: 0,
			targetTouches: 0,
			changedTouches: 0,
			altKey: 0,
			metaKey: 0,
			ctrlKey: 0,
			shiftKey: 0,
			getModifierState: Cn
		})), kh = xn(R({}, ch, {
			propertyName: 0,
			elapsedTime: 0,
			pseudoElement: 0
		})), Ah = xn(R({}, hh, {
			deltaX: function(e) {
				return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
			},
			deltaY: function(e) {
				return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
			},
			deltaZ: 0,
			deltaMode: 0
		})), jh = xn(R({}, ch, {
			newState: 0,
			oldState: 0
		})), Mh = [
			9,
			13,
			27,
			32
		], Nh = 229, Ph = nh && "CompositionEvent" in window, Fh = null;
		nh && "documentMode" in document && (Fh = document.documentMode);
		var Ih = nh && "TextEvent" in window && !Fh, Lh = nh && (!Ph || Fh && 8 < Fh && 11 >= Fh), Rh = 32, zh = String.fromCharCode(Rh), Bh = !1, Vh = !1, Hh = {
			color: !0,
			date: !0,
			datetime: !0,
			"datetime-local": !0,
			email: !0,
			month: !0,
			number: !0,
			password: !0,
			range: !0,
			search: !0,
			tel: !0,
			text: !0,
			time: !0,
			url: !0,
			week: !0
		}, Uh = null, Wh = null, Gh = !1;
		nh && (Gh = kn("input") && (!document.documentMode || 9 < document.documentMode));
		var Kh = typeof Object.is == "function" ? Object.is : Bn, qh = nh && "documentMode" in document && 11 >= document.documentMode, Jh = null, Yh = null, Xh = null, Zh = !1, Qh = {
			animationend: Jn("Animation", "AnimationEnd"),
			animationiteration: Jn("Animation", "AnimationIteration"),
			animationstart: Jn("Animation", "AnimationStart"),
			transitionrun: Jn("Transition", "TransitionRun"),
			transitionstart: Jn("Transition", "TransitionStart"),
			transitioncancel: Jn("Transition", "TransitionCancel"),
			transitionend: Jn("Transition", "TransitionEnd")
		}, $h = {}, eg = {};
		nh && (eg = document.createElement("div").style, "AnimationEvent" in window || (delete Qh.animationend.animation, delete Qh.animationiteration.animation, delete Qh.animationstart.animation), "TransitionEvent" in window || delete Qh.transitionend.transition);
		var tg = Yn("animationend"), ng = Yn("animationiteration"), rg = Yn("animationstart"), ig = Yn("transitionrun"), ag = Yn("transitionstart"), og = Yn("transitioncancel"), sg = Yn("transitionend"), cg = /* @__PURE__ */ new Map(), lg = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
		lg.push("scrollEnd");
		var ug = 0;
		if (typeof performance == "object" && typeof performance.now == "function") var dg = performance, fg = function() {
			return dg.now();
		};
		else {
			var pg = Date;
			fg = function() {
				return pg.now();
			};
		}
		var mg = typeof reportError == "function" ? reportError : function(e) {
			if (typeof window == "object" && typeof window.ErrorEvent == "function") {
				var t = new window.ErrorEvent("error", {
					bubbles: !0,
					cancelable: !0,
					message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
					error: e
				});
				if (!window.dispatchEvent(t)) return;
			} else if (typeof l == "object" && typeof l.emit == "function") {
				l.emit("uncaughtException", e);
				return;
			}
			console.error(e);
		}, hg = "This object has been omitted by React in the console log to avoid sending too much data from the server. Try logging smaller or more specific objects.", gg = 0, _g = 1, vg = 2, yg = 3, bg = "–\xA0", xg = "+\xA0", Sg = " \xA0", Cg = typeof console < "u" && typeof console.timeStamp == "function" && typeof performance < "u" && typeof performance.measure == "function", wg = "Components ⚛", V = "Scheduler ⚛", H = "Blocking", Tg = !1, Eg = {
			color: "primary",
			properties: null,
			tooltipText: "",
			track: wg
		}, Dg = {
			start: -0,
			end: -0,
			detail: { devtools: Eg }
		}, Og = ["Changed Props", ""], kg = "This component received deeply equal props. It might benefit from useMemo or the React Compiler in its owner.", Ag = ["Changed Props", kg], jg = 1, Mg = 2, Ng = [], Pg = 0, Fg = 0, Ig = {};
		Object.freeze(Ig);
		var Lg = null, Rg = null, U = 0, zg = 1, W = 2, Bg = 8, Vg = 16, Hg = 32, Ug = !1;
		try {
			Object.preventExtensions({});
		} catch {
			Ug = !0;
		}
		var Wg = /* @__PURE__ */ new WeakMap(), Gg = [], Kg = 0, qg = null, Jg = 0, Yg = [], Xg = 0, Zg = null, Qg = 1, $g = "", e_ = null, t_ = null, G = !1, n_ = !1, r_ = null, i_ = null, a_ = !1, o_ = Error("Hydration Mismatch Exception: This is not a real error, and should not leak into userspace. If you're seeing this, it's likely a bug in React."), s_ = le(null), c_ = le(null), l_ = {}, u_ = null, d_ = null, f_ = !1, p_ = typeof AbortController < "u" ? AbortController : function() {
			var e = [], t = this.signal = {
				aborted: !1,
				addEventListener: function(t, n) {
					e.push(n);
				}
			};
			this.abort = function() {
				t.aborted = !0, e.forEach(function(e) {
					return e();
				});
			};
		}, m_ = Af.unstable_scheduleCallback, h_ = Af.unstable_NormalPriority, g_ = {
			$$typeof: Bf,
			Consumer: null,
			Provider: null,
			_currentValue: null,
			_currentValue2: null,
			_threadCount: 0,
			_currentRenderer: null,
			_currentRenderer2: null
		}, __ = Af.unstable_now, v_ = console.createTask ? console.createTask : function() {
			return null;
		}, y_ = 1, b_ = 2, x_ = -0, S_ = -0, C_ = -0, w_ = null, T_ = -1.1, E_ = -0, D_ = -0, K = -1.1, q = -1.1, O_ = null, k_ = !1, A_ = -0, j_ = -1.1, M_ = null, N_ = 0, P_ = null, F_ = null, I_ = -1.1, L_ = null, R_ = -1.1, z_ = -1.1, B_ = -0, V_ = -1.1, H_ = -1.1, U_ = 0, W_ = null, G_ = null, K_ = null, q_ = -1.1, J_ = null, Y_ = -1.1, X_ = -1.1, Z_ = -0, Q_ = -0, $_ = 0, ev = null, tv = 0, nv = -1.1, rv = !1, iv = !1, av = null, ov = 0, sv = 0, cv = null, lv = z.S;
		z.S = function(e, t) {
			if (vx = wp(), typeof t == "object" && t && typeof t.then == "function") {
				if (0 > V_ && 0 > H_) {
					V_ = __();
					var n = Yu(), r = Ju();
					(n !== Y_ || r !== J_) && (Y_ = -1.1), q_ = n, J_ = r;
				}
				Ni(e, t);
			}
			lv !== null && lv(e, t);
		};
		var uv = le(null), dv = {
			recordUnsafeLifecycleWarnings: function() {},
			flushPendingUnsafeLifecycleWarnings: function() {},
			recordLegacyContextWarning: function() {},
			flushLegacyContextWarning: function() {},
			discardPendingWarnings: function() {}
		}, fv = [], pv = [], mv = [], hv = [], gv = [], _v = [], vv = /* @__PURE__ */ new Set();
		dv.recordUnsafeLifecycleWarnings = function(e, t) {
			vv.has(e.type) || (typeof t.componentWillMount == "function" && !0 !== t.componentWillMount.__suppressDeprecationWarning && fv.push(e), e.mode & Bg && typeof t.UNSAFE_componentWillMount == "function" && pv.push(e), typeof t.componentWillReceiveProps == "function" && !0 !== t.componentWillReceiveProps.__suppressDeprecationWarning && mv.push(e), e.mode & Bg && typeof t.UNSAFE_componentWillReceiveProps == "function" && hv.push(e), typeof t.componentWillUpdate == "function" && !0 !== t.componentWillUpdate.__suppressDeprecationWarning && gv.push(e), e.mode & Bg && typeof t.UNSAFE_componentWillUpdate == "function" && _v.push(e));
		}, dv.flushPendingUnsafeLifecycleWarnings = function() {
			var e = /* @__PURE__ */ new Set();
			0 < fv.length && (fv.forEach(function(t) {
				e.add(S(t) || "Component"), vv.add(t.type);
			}), fv = []);
			var t = /* @__PURE__ */ new Set();
			0 < pv.length && (pv.forEach(function(e) {
				t.add(S(e) || "Component"), vv.add(e.type);
			}), pv = []);
			var n = /* @__PURE__ */ new Set();
			0 < mv.length && (mv.forEach(function(e) {
				n.add(S(e) || "Component"), vv.add(e.type);
			}), mv = []);
			var r = /* @__PURE__ */ new Set();
			0 < hv.length && (hv.forEach(function(e) {
				r.add(S(e) || "Component"), vv.add(e.type);
			}), hv = []);
			var i = /* @__PURE__ */ new Set();
			0 < gv.length && (gv.forEach(function(e) {
				i.add(S(e) || "Component"), vv.add(e.type);
			}), gv = []);
			var a = /* @__PURE__ */ new Set();
			if (0 < _v.length && (_v.forEach(function(e) {
				a.add(S(e) || "Component"), vv.add(e.type);
			}), _v = []), 0 < t.size) {
				var o = m(t);
				console.error("Using UNSAFE_componentWillMount in strict mode is not recommended and may indicate bugs in your code. See https://react.dev/link/unsafe-component-lifecycles for details.\n\n* Move code with side effects to componentDidMount, and set initial state in the constructor.\n\nPlease update the following components: %s", o);
			}
			0 < r.size && (o = m(r), console.error("Using UNSAFE_componentWillReceiveProps in strict mode is not recommended and may indicate bugs in your code. See https://react.dev/link/unsafe-component-lifecycles for details.\n\n* Move data fetching code or side effects to componentDidUpdate.\n* If you're updating state whenever props change, refactor your code to use memoization techniques or move it to static getDerivedStateFromProps. Learn more at: https://react.dev/link/derived-state\n\nPlease update the following components: %s", o)), 0 < a.size && (o = m(a), console.error("Using UNSAFE_componentWillUpdate in strict mode is not recommended and may indicate bugs in your code. See https://react.dev/link/unsafe-component-lifecycles for details.\n\n* Move data fetching code or side effects to componentDidUpdate.\n\nPlease update the following components: %s", o)), 0 < e.size && (o = m(e), console.warn("componentWillMount has been renamed, and is not recommended for use. See https://react.dev/link/unsafe-component-lifecycles for details.\n\n* Move code with side effects to componentDidMount, and set initial state in the constructor.\n* Rename componentWillMount to UNSAFE_componentWillMount to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run `npx react-codemod rename-unsafe-lifecycles` in your project source folder.\n\nPlease update the following components: %s", o)), 0 < n.size && (o = m(n), console.warn("componentWillReceiveProps has been renamed, and is not recommended for use. See https://react.dev/link/unsafe-component-lifecycles for details.\n\n* Move data fetching code or side effects to componentDidUpdate.\n* If you're updating state whenever props change, refactor your code to use memoization techniques or move it to static getDerivedStateFromProps. Learn more at: https://react.dev/link/derived-state\n* Rename componentWillReceiveProps to UNSAFE_componentWillReceiveProps to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run `npx react-codemod rename-unsafe-lifecycles` in your project source folder.\n\nPlease update the following components: %s", o)), 0 < i.size && (o = m(i), console.warn("componentWillUpdate has been renamed, and is not recommended for use. See https://react.dev/link/unsafe-component-lifecycles for details.\n\n* Move data fetching code or side effects to componentDidUpdate.\n* Rename componentWillUpdate to UNSAFE_componentWillUpdate to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run `npx react-codemod rename-unsafe-lifecycles` in your project source folder.\n\nPlease update the following components: %s", o));
		};
		var yv = /* @__PURE__ */ new Map(), bv = /* @__PURE__ */ new Set();
		dv.recordLegacyContextWarning = function(e, t) {
			for (var n = null, r = e; r !== null;) r.mode & Bg && (n = r), r = r.return;
			n === null ? console.error("Expected to find a StrictMode component in a strict mode tree. This error is likely caused by a bug in React. Please file an issue.") : !bv.has(e.type) && (r = yv.get(n), e.type.contextTypes != null || e.type.childContextTypes != null || t !== null && typeof t.getChildContext == "function") && (r === void 0 && (r = [], yv.set(n, r)), r.push(e));
		}, dv.flushLegacyContextWarning = function() {
			yv.forEach(function(e) {
				if (e.length !== 0) {
					var t = e[0], n = /* @__PURE__ */ new Set();
					e.forEach(function(e) {
						n.add(S(e) || "Component"), bv.add(e.type);
					});
					var r = m(n);
					E(t, function() {
						console.error("Legacy context API has been detected within a strict-mode tree.\n\nThe old API will be supported in all 16.x releases, but applications using it should migrate to the new version.\n\nPlease update the following components: %s\n\nLearn more about this warning here: https://react.dev/link/legacy-context", r);
					});
				}
			});
		}, dv.discardPendingWarnings = function() {
			fv = [], pv = [], mv = [], hv = [], gv = [], _v = [], yv = /* @__PURE__ */ new Map();
		};
		var xv = { react_stack_bottom_frame: function(e, t, n) {
			var r = vp;
			vp = !0;
			try {
				return e(t, n);
			} finally {
				vp = r;
			}
		} }, Sv = xv.react_stack_bottom_frame.bind(xv), Cv = { react_stack_bottom_frame: function(e) {
			var t = vp;
			vp = !0;
			try {
				return e.render();
			} finally {
				vp = t;
			}
		} }, wv = Cv.react_stack_bottom_frame.bind(Cv), Tv = { react_stack_bottom_frame: function(e, t) {
			try {
				t.componentDidMount();
			} catch (t) {
				Vl(e, e.return, t);
			}
		} }, Ev = Tv.react_stack_bottom_frame.bind(Tv), Dv = { react_stack_bottom_frame: function(e, t, n, r, i) {
			try {
				t.componentDidUpdate(n, r, i);
			} catch (t) {
				Vl(e, e.return, t);
			}
		} }, Ov = Dv.react_stack_bottom_frame.bind(Dv), kv = { react_stack_bottom_frame: function(e, t) {
			var n = t.stack;
			e.componentDidCatch(t.value, { componentStack: n === null ? "" : n });
		} }, Av = kv.react_stack_bottom_frame.bind(kv), jv = { react_stack_bottom_frame: function(e, t, n) {
			try {
				n.componentWillUnmount();
			} catch (n) {
				Vl(e, t, n);
			}
		} }, Mv = jv.react_stack_bottom_frame.bind(jv), Nv = { react_stack_bottom_frame: function(e) {
			var t = e.create;
			return e = e.inst, t = t(), e.destroy = t;
		} }, Pv = Nv.react_stack_bottom_frame.bind(Nv), Fv = { react_stack_bottom_frame: function(e, t, n) {
			try {
				n();
			} catch (n) {
				Vl(e, t, n);
			}
		} }, Iv = Fv.react_stack_bottom_frame.bind(Fv), Lv = { react_stack_bottom_frame: function(e) {
			var t = e._init;
			return t(e._payload);
		} }, Rv = Lv.react_stack_bottom_frame.bind(Lv), zv = Error("Suspense Exception: This is not a real error! It's an implementation detail of `use` to interrupt the current render. You must either rethrow it immediately, or move the `use` call outside of the `try/catch` block. Capturing without rethrowing will lead to unexpected behavior.\n\nTo handle async errors, wrap your component in an error boundary, or call the promise's `.catch` method and pass the result to `use`."), Bv = Error("Suspense Exception: This is not a real error, and should not leak into userspace. If you're seeing this, it's likely a bug in React."), Vv = Error("Suspense Exception: This is not a real error! It's an implementation detail of `useActionState` to interrupt the current render. You must either rethrow it immediately, or move the `useActionState` call outside of the `try/catch` block. Capturing without rethrowing will lead to unexpected behavior.\n\nTo handle async errors, wrap your component in an error boundary."), Hv = { then: function() {
			console.error("Internal React error: A listener was unexpectedly attached to a \"noop\" thenable. This is a bug in React. Please file an issue.");
		} }, Uv = null, Wv = !1, Gv = null, Kv = 0, J = null, qv, Jv = qv = !1, Yv = {}, Xv = {}, Zv = {};
		p = function(e, t, n) {
			if (typeof n == "object" && n && n._store && (!n._store.validated && n.key == null || n._store.validated === 2)) {
				if (typeof n._store != "object") throw Error("React Component in warnForMissingKey should have a _store. This error is likely caused by a bug in React. Please file an issue.");
				n._store.validated = 1;
				var r = S(e), i = r || "null";
				if (!Yv[i]) {
					Yv[i] = !0, n = n._owner, e = e._debugOwner;
					var a = "";
					e && typeof e.tag == "number" && (i = S(e)) && (a = "\n\nCheck the render method of `" + i + "`."), a || r && (a = "\n\nCheck the top-level render call using <" + r + ">.");
					var o = "";
					n != null && e !== n && (r = null, typeof n.tag == "number" ? r = S(n) : typeof n.name == "string" && (r = n.name), r && (o = " It was passed a child from " + r + ".")), E(t, function() {
						console.error("Each child in a list should have a unique \"key\" prop.%s%s See https://react.dev/link/warning-keys for more information.", a, o);
					});
				}
			}
		};
		var Qv = ta(!0), $v = ta(!1), ey = 0, ty = 1, ny = 2, ry = 3, iy = !1, ay = !1, oy = null, sy = !1, cy = le(null), ly = le(0), uy = le(null), dy = null, fy = 1, py = 2, my = le(0), hy = 0, gy = 1, _y = 2, vy = 4, yy = 8, by, xy = /* @__PURE__ */ new Set(), Sy = /* @__PURE__ */ new Set(), Cy = /* @__PURE__ */ new Set(), wy = /* @__PURE__ */ new Set(), Ty = 0, Y = null, Ey = null, Dy = null, Oy = !1, ky = !1, Ay = !1, jy = 0, My = 0, Ny = null, Py = 0, Fy = 25, X = null, Iy = null, Ly = -1, Ry = !1, zy = {
			readContext: D,
			use: La,
			useCallback: Ta,
			useContext: Ta,
			useEffect: Ta,
			useImperativeHandle: Ta,
			useLayoutEffect: Ta,
			useInsertionEffect: Ta,
			useMemo: Ta,
			useReducer: Ta,
			useRef: Ta,
			useState: Ta,
			useDebugValue: Ta,
			useDeferredValue: Ta,
			useTransition: Ta,
			useSyncExternalStore: Ta,
			useId: Ta,
			useHostTransitionStatus: Ta,
			useFormState: Ta,
			useActionState: Ta,
			useOptimistic: Ta,
			useMemoCache: Ta,
			useCacheRefresh: Ta
		};
		zy.useEffectEvent = Ta;
		var By = null, Vy = null, Hy = null, Uy = null, Wy = null, Gy = null, Ky = null;
		By = {
			readContext: function(e) {
				return D(e);
			},
			use: La,
			useCallback: function(e, t) {
				return X = "useCallback", k(), Ca(t), Do(e, t);
			},
			useContext: function(e) {
				return X = "useContext", k(), D(e);
			},
			useEffect: function(e, t) {
				return X = "useEffect", k(), Ca(t), bo(e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return X = "useImperativeHandle", k(), Ca(n), To(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				X = "useInsertionEffect", k(), Ca(t), vo(4, _y, e, t);
			},
			useLayoutEffect: function(e, t) {
				return X = "useLayoutEffect", k(), Ca(t), M(e, t);
			},
			useMemo: function(e, t) {
				X = "useMemo", k(), Ca(t);
				var n = z.H;
				z.H = Wy;
				try {
					return ko(e, t);
				} finally {
					z.H = n;
				}
			},
			useReducer: function(e, t, n) {
				X = "useReducer", k();
				var r = z.H;
				z.H = Wy;
				try {
					return Ba(e, t, n);
				} finally {
					z.H = r;
				}
			},
			useRef: function(e) {
				return X = "useRef", k(), _o(e);
			},
			useState: function(e) {
				X = "useState", k();
				var t = z.H;
				z.H = Wy;
				try {
					return Qa(e);
				} finally {
					z.H = t;
				}
			},
			useDebugValue: function() {
				X = "useDebugValue", k();
			},
			useDeferredValue: function(e, t) {
				return X = "useDeferredValue", k(), jo(e, t);
			},
			useTransition: function() {
				return X = "useTransition", k(), Vo();
			},
			useSyncExternalStore: function(e, t, n) {
				return X = "useSyncExternalStore", k(), Wa(e, t, n);
			},
			useId: function() {
				return X = "useId", k(), Go();
			},
			useFormState: function(e, t) {
				return X = "useFormState", k(), wa(), uo(e, t);
			},
			useActionState: function(e, t) {
				return X = "useActionState", k(), uo(e, t);
			},
			useOptimistic: function(e) {
				return X = "useOptimistic", k(), $a(e);
			},
			useHostTransitionStatus: Wo,
			useMemoCache: Ra,
			useCacheRefresh: function() {
				return X = "useCacheRefresh", k(), Ko();
			},
			useEffectEvent: function(e) {
				return X = "useEffectEvent", k(), So(e);
			}
		}, Vy = {
			readContext: function(e) {
				return D(e);
			},
			use: La,
			useCallback: function(e, t) {
				return X = "useCallback", A(), Do(e, t);
			},
			useContext: function(e) {
				return X = "useContext", A(), D(e);
			},
			useEffect: function(e, t) {
				return X = "useEffect", A(), bo(e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return X = "useImperativeHandle", A(), To(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				X = "useInsertionEffect", A(), vo(4, _y, e, t);
			},
			useLayoutEffect: function(e, t) {
				return X = "useLayoutEffect", A(), M(e, t);
			},
			useMemo: function(e, t) {
				X = "useMemo", A();
				var n = z.H;
				z.H = Wy;
				try {
					return ko(e, t);
				} finally {
					z.H = n;
				}
			},
			useReducer: function(e, t, n) {
				X = "useReducer", A();
				var r = z.H;
				z.H = Wy;
				try {
					return Ba(e, t, n);
				} finally {
					z.H = r;
				}
			},
			useRef: function(e) {
				return X = "useRef", A(), _o(e);
			},
			useState: function(e) {
				X = "useState", A();
				var t = z.H;
				z.H = Wy;
				try {
					return Qa(e);
				} finally {
					z.H = t;
				}
			},
			useDebugValue: function() {
				X = "useDebugValue", A();
			},
			useDeferredValue: function(e, t) {
				return X = "useDeferredValue", A(), jo(e, t);
			},
			useTransition: function() {
				return X = "useTransition", A(), Vo();
			},
			useSyncExternalStore: function(e, t, n) {
				return X = "useSyncExternalStore", A(), Wa(e, t, n);
			},
			useId: function() {
				return X = "useId", A(), Go();
			},
			useActionState: function(e, t) {
				return X = "useActionState", A(), uo(e, t);
			},
			useFormState: function(e, t) {
				return X = "useFormState", A(), wa(), uo(e, t);
			},
			useOptimistic: function(e) {
				return X = "useOptimistic", A(), $a(e);
			},
			useHostTransitionStatus: Wo,
			useMemoCache: Ra,
			useCacheRefresh: function() {
				return X = "useCacheRefresh", A(), Ko();
			},
			useEffectEvent: function(e) {
				return X = "useEffectEvent", A(), So(e);
			}
		}, Hy = {
			readContext: function(e) {
				return D(e);
			},
			use: La,
			useCallback: function(e, t) {
				return X = "useCallback", A(), Oo(e, t);
			},
			useContext: function(e) {
				return X = "useContext", A(), D(e);
			},
			useEffect: function(e, t) {
				X = "useEffect", A(), yo(2048, yy, e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return X = "useImperativeHandle", A(), Eo(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				return X = "useInsertionEffect", A(), yo(4, _y, e, t);
			},
			useLayoutEffect: function(e, t) {
				return X = "useLayoutEffect", A(), yo(4, vy, e, t);
			},
			useMemo: function(e, t) {
				X = "useMemo", A();
				var n = z.H;
				z.H = Gy;
				try {
					return Ao(e, t);
				} finally {
					z.H = n;
				}
			},
			useReducer: function(e, t, n) {
				X = "useReducer", A();
				var r = z.H;
				z.H = Gy;
				try {
					return Va(e, t, n);
				} finally {
					z.H = r;
				}
			},
			useRef: function() {
				return X = "useRef", A(), j().memoizedState;
			},
			useState: function() {
				X = "useState", A();
				var e = z.H;
				z.H = Gy;
				try {
					return Va(za);
				} finally {
					z.H = e;
				}
			},
			useDebugValue: function() {
				X = "useDebugValue", A();
			},
			useDeferredValue: function(e, t) {
				return X = "useDeferredValue", A(), Mo(e, t);
			},
			useTransition: function() {
				return X = "useTransition", A(), Ho();
			},
			useSyncExternalStore: function(e, t, n) {
				return X = "useSyncExternalStore", A(), Ga(e, t, n);
			},
			useId: function() {
				return X = "useId", A(), j().memoizedState;
			},
			useFormState: function(e) {
				return X = "useFormState", A(), wa(), fo(e);
			},
			useActionState: function(e) {
				return X = "useActionState", A(), fo(e);
			},
			useOptimistic: function(e, t) {
				return X = "useOptimistic", A(), eo(e, t);
			},
			useHostTransitionStatus: Wo,
			useMemoCache: Ra,
			useCacheRefresh: function() {
				return X = "useCacheRefresh", A(), j().memoizedState;
			},
			useEffectEvent: function(e) {
				return X = "useEffectEvent", A(), Co(e);
			}
		}, Uy = {
			readContext: function(e) {
				return D(e);
			},
			use: La,
			useCallback: function(e, t) {
				return X = "useCallback", A(), Oo(e, t);
			},
			useContext: function(e) {
				return X = "useContext", A(), D(e);
			},
			useEffect: function(e, t) {
				X = "useEffect", A(), yo(2048, yy, e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return X = "useImperativeHandle", A(), Eo(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				return X = "useInsertionEffect", A(), yo(4, _y, e, t);
			},
			useLayoutEffect: function(e, t) {
				return X = "useLayoutEffect", A(), yo(4, vy, e, t);
			},
			useMemo: function(e, t) {
				X = "useMemo", A();
				var n = z.H;
				z.H = Ky;
				try {
					return Ao(e, t);
				} finally {
					z.H = n;
				}
			},
			useReducer: function(e, t, n) {
				X = "useReducer", A();
				var r = z.H;
				z.H = Ky;
				try {
					return Ua(e, t, n);
				} finally {
					z.H = r;
				}
			},
			useRef: function() {
				return X = "useRef", A(), j().memoizedState;
			},
			useState: function() {
				X = "useState", A();
				var e = z.H;
				z.H = Ky;
				try {
					return Ua(za);
				} finally {
					z.H = e;
				}
			},
			useDebugValue: function() {
				X = "useDebugValue", A();
			},
			useDeferredValue: function(e, t) {
				return X = "useDeferredValue", A(), No(e, t);
			},
			useTransition: function() {
				return X = "useTransition", A(), Uo();
			},
			useSyncExternalStore: function(e, t, n) {
				return X = "useSyncExternalStore", A(), Ga(e, t, n);
			},
			useId: function() {
				return X = "useId", A(), j().memoizedState;
			},
			useFormState: function(e) {
				return X = "useFormState", A(), wa(), ho(e);
			},
			useActionState: function(e) {
				return X = "useActionState", A(), ho(e);
			},
			useOptimistic: function(e, t) {
				return X = "useOptimistic", A(), no(e, t);
			},
			useHostTransitionStatus: Wo,
			useMemoCache: Ra,
			useCacheRefresh: function() {
				return X = "useCacheRefresh", A(), j().memoizedState;
			},
			useEffectEvent: function(e) {
				return X = "useEffectEvent", A(), Co(e);
			}
		}, Wy = {
			readContext: function(e) {
				return u(), D(e);
			},
			use: function(e) {
				return c(), La(e);
			},
			useCallback: function(e, t) {
				return X = "useCallback", c(), k(), Do(e, t);
			},
			useContext: function(e) {
				return X = "useContext", c(), k(), D(e);
			},
			useEffect: function(e, t) {
				return X = "useEffect", c(), k(), bo(e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return X = "useImperativeHandle", c(), k(), To(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				X = "useInsertionEffect", c(), k(), vo(4, _y, e, t);
			},
			useLayoutEffect: function(e, t) {
				return X = "useLayoutEffect", c(), k(), M(e, t);
			},
			useMemo: function(e, t) {
				X = "useMemo", c(), k();
				var n = z.H;
				z.H = Wy;
				try {
					return ko(e, t);
				} finally {
					z.H = n;
				}
			},
			useReducer: function(e, t, n) {
				X = "useReducer", c(), k();
				var r = z.H;
				z.H = Wy;
				try {
					return Ba(e, t, n);
				} finally {
					z.H = r;
				}
			},
			useRef: function(e) {
				return X = "useRef", c(), k(), _o(e);
			},
			useState: function(e) {
				X = "useState", c(), k();
				var t = z.H;
				z.H = Wy;
				try {
					return Qa(e);
				} finally {
					z.H = t;
				}
			},
			useDebugValue: function() {
				X = "useDebugValue", c(), k();
			},
			useDeferredValue: function(e, t) {
				return X = "useDeferredValue", c(), k(), jo(e, t);
			},
			useTransition: function() {
				return X = "useTransition", c(), k(), Vo();
			},
			useSyncExternalStore: function(e, t, n) {
				return X = "useSyncExternalStore", c(), k(), Wa(e, t, n);
			},
			useId: function() {
				return X = "useId", c(), k(), Go();
			},
			useFormState: function(e, t) {
				return X = "useFormState", c(), k(), uo(e, t);
			},
			useActionState: function(e, t) {
				return X = "useActionState", c(), k(), uo(e, t);
			},
			useOptimistic: function(e) {
				return X = "useOptimistic", c(), k(), $a(e);
			},
			useMemoCache: function(e) {
				return c(), Ra(e);
			},
			useHostTransitionStatus: Wo,
			useCacheRefresh: function() {
				return X = "useCacheRefresh", k(), Ko();
			},
			useEffectEvent: function(e) {
				return X = "useEffectEvent", c(), k(), So(e);
			}
		}, Gy = {
			readContext: function(e) {
				return u(), D(e);
			},
			use: function(e) {
				return c(), La(e);
			},
			useCallback: function(e, t) {
				return X = "useCallback", c(), A(), Oo(e, t);
			},
			useContext: function(e) {
				return X = "useContext", c(), A(), D(e);
			},
			useEffect: function(e, t) {
				X = "useEffect", c(), A(), yo(2048, yy, e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return X = "useImperativeHandle", c(), A(), Eo(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				return X = "useInsertionEffect", c(), A(), yo(4, _y, e, t);
			},
			useLayoutEffect: function(e, t) {
				return X = "useLayoutEffect", c(), A(), yo(4, vy, e, t);
			},
			useMemo: function(e, t) {
				X = "useMemo", c(), A();
				var n = z.H;
				z.H = Gy;
				try {
					return Ao(e, t);
				} finally {
					z.H = n;
				}
			},
			useReducer: function(e, t, n) {
				X = "useReducer", c(), A();
				var r = z.H;
				z.H = Gy;
				try {
					return Va(e, t, n);
				} finally {
					z.H = r;
				}
			},
			useRef: function() {
				return X = "useRef", c(), A(), j().memoizedState;
			},
			useState: function() {
				X = "useState", c(), A();
				var e = z.H;
				z.H = Gy;
				try {
					return Va(za);
				} finally {
					z.H = e;
				}
			},
			useDebugValue: function() {
				X = "useDebugValue", c(), A();
			},
			useDeferredValue: function(e, t) {
				return X = "useDeferredValue", c(), A(), Mo(e, t);
			},
			useTransition: function() {
				return X = "useTransition", c(), A(), Ho();
			},
			useSyncExternalStore: function(e, t, n) {
				return X = "useSyncExternalStore", c(), A(), Ga(e, t, n);
			},
			useId: function() {
				return X = "useId", c(), A(), j().memoizedState;
			},
			useFormState: function(e) {
				return X = "useFormState", c(), A(), fo(e);
			},
			useActionState: function(e) {
				return X = "useActionState", c(), A(), fo(e);
			},
			useOptimistic: function(e, t) {
				return X = "useOptimistic", c(), A(), eo(e, t);
			},
			useMemoCache: function(e) {
				return c(), Ra(e);
			},
			useHostTransitionStatus: Wo,
			useCacheRefresh: function() {
				return X = "useCacheRefresh", A(), j().memoizedState;
			},
			useEffectEvent: function(e) {
				return X = "useEffectEvent", c(), A(), Co(e);
			}
		}, Ky = {
			readContext: function(e) {
				return u(), D(e);
			},
			use: function(e) {
				return c(), La(e);
			},
			useCallback: function(e, t) {
				return X = "useCallback", c(), A(), Oo(e, t);
			},
			useContext: function(e) {
				return X = "useContext", c(), A(), D(e);
			},
			useEffect: function(e, t) {
				X = "useEffect", c(), A(), yo(2048, yy, e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return X = "useImperativeHandle", c(), A(), Eo(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				return X = "useInsertionEffect", c(), A(), yo(4, _y, e, t);
			},
			useLayoutEffect: function(e, t) {
				return X = "useLayoutEffect", c(), A(), yo(4, vy, e, t);
			},
			useMemo: function(e, t) {
				X = "useMemo", c(), A();
				var n = z.H;
				z.H = Gy;
				try {
					return Ao(e, t);
				} finally {
					z.H = n;
				}
			},
			useReducer: function(e, t, n) {
				X = "useReducer", c(), A();
				var r = z.H;
				z.H = Gy;
				try {
					return Ua(e, t, n);
				} finally {
					z.H = r;
				}
			},
			useRef: function() {
				return X = "useRef", c(), A(), j().memoizedState;
			},
			useState: function() {
				X = "useState", c(), A();
				var e = z.H;
				z.H = Gy;
				try {
					return Ua(za);
				} finally {
					z.H = e;
				}
			},
			useDebugValue: function() {
				X = "useDebugValue", c(), A();
			},
			useDeferredValue: function(e, t) {
				return X = "useDeferredValue", c(), A(), No(e, t);
			},
			useTransition: function() {
				return X = "useTransition", c(), A(), Uo();
			},
			useSyncExternalStore: function(e, t, n) {
				return X = "useSyncExternalStore", c(), A(), Ga(e, t, n);
			},
			useId: function() {
				return X = "useId", c(), A(), j().memoizedState;
			},
			useFormState: function(e) {
				return X = "useFormState", c(), A(), ho(e);
			},
			useActionState: function(e) {
				return X = "useActionState", c(), A(), ho(e);
			},
			useOptimistic: function(e, t) {
				return X = "useOptimistic", c(), A(), no(e, t);
			},
			useMemoCache: function(e) {
				return c(), Ra(e);
			},
			useHostTransitionStatus: Wo,
			useCacheRefresh: function() {
				return X = "useCacheRefresh", A(), j().memoizedState;
			},
			useEffectEvent: function(e) {
				return X = "useEffectEvent", c(), A(), Co(e);
			}
		};
		var qy = {}, Jy = /* @__PURE__ */ new Set(), Yy = /* @__PURE__ */ new Set(), Xy = /* @__PURE__ */ new Set(), Zy = /* @__PURE__ */ new Set(), Qy = /* @__PURE__ */ new Set(), $y = /* @__PURE__ */ new Set(), eb = /* @__PURE__ */ new Set(), tb = /* @__PURE__ */ new Set(), nb = /* @__PURE__ */ new Set(), rb = /* @__PURE__ */ new Set();
		Object.freeze(qy);
		var ib = {
			enqueueSetState: function(e, t, n) {
				e = e._reactInternals;
				var r = al(e), i = aa(r);
				i.payload = t, n != null && (ts(n), i.callback = n), t = oa(e, i, r), t !== null && (mi(r, "this.setState()", e), sl(t, e, r), sa(t, e, r));
			},
			enqueueReplaceState: function(e, t, n) {
				e = e._reactInternals;
				var r = al(e), i = aa(r);
				i.tag = ty, i.payload = t, n != null && (ts(n), i.callback = n), t = oa(e, i, r), t !== null && (mi(r, "this.replaceState()", e), sl(t, e, r), sa(t, e, r));
			},
			enqueueForceUpdate: function(e, t) {
				e = e._reactInternals;
				var n = al(e), r = aa(n);
				r.tag = ny, t != null && (ts(t), r.callback = t), t = oa(e, r, n), t !== null && (mi(n, "this.forceUpdate()", e), sl(t, e, n), sa(t, e, n));
			}
		}, ab = null, ob = null, sb = Error("This is not a real error. It's an implementation detail of React's selective hydration feature. If this leaks into userspace, it's a bug in React. Please file an issue."), cb = !1, lb = {}, ub = {}, db = {}, fb = {}, pb = !1, mb = {}, hb = {}, gb = {
			dehydrated: null,
			treeContext: null,
			retryLane: 0,
			hydrationErrors: null
		}, _b = !1, vb = null;
		vb = /* @__PURE__ */ new Set();
		var yb = !1, bb = !1, xb = !1, Sb = typeof WeakSet == "function" ? WeakSet : Set, Cb = null, wb = null, Tb = null, Eb = null, Db = !1, Ob = null, kb = !1, Ab = 8192, jb = {
			getCacheForType: function(e) {
				var t = D(g_), n = t.data.get(e);
				return n === void 0 && (n = e(), t.data.set(e, n)), n;
			},
			cacheSignal: function() {
				return D(g_).controller.signal;
			},
			getOwner: function() {
				return _p;
			}
		};
		if (typeof Symbol == "function" && Symbol.for) {
			var Mb = Symbol.for;
			Mb("selector.component"), Mb("selector.has_pseudo_class"), Mb("selector.role"), Mb("selector.test_id"), Mb("selector.text");
		}
		var Nb = [], Pb = typeof WeakMap == "function" ? WeakMap : Map, Fb = 0, Ib = 2, Lb = 4, Rb = 0, zb = 1, Bb = 2, Vb = 3, Hb = 4, Ub = 6, Wb = 5, Z = Fb, Gb = null, Q = null, $ = 0, Kb = 0, qb = 1, Jb = 2, Yb = 3, Xb = 4, Zb = 5, Qb = 6, $b = 7, ex = 8, tx = 9, nx = Kb, rx = null, ix = !1, ax = !1, ox = !1, sx = 0, cx = Rb, lx = 0, ux = 0, dx = 0, fx = 0, px = 0, mx = null, hx = null, gx = !1, _x = 0, vx = 0, yx = 300, bx = Infinity, xx = 500, Sx = null, Cx = null, wx = null, Tx = 0, Ex = 1, Dx = 2, Ox = 3, kx = 0, Ax = 1, jx = 2, Mx = 3, Nx = 4, Px = 5, Fx = 0, Ix = null, Lx = null, Rx = 0, zx = 0, Bx = -0, Vx = null, Hx = null, Ux = null, Wx = Tx, Gx = null, Kx = 50, qx = 0, Jx = null, Yx = !1, Xx = !1, Zx = 50, Qx = 0, $x = null, eS = !1, tS = null, nS = !1, rS = /* @__PURE__ */ new Set(), iS = {}, aS = null, oS = null, sS = !1, cS = !1, lS = !1, uS = !1, dS = 0, fS = {};
		(function() {
			for (var e = 0; e < lg.length; e++) {
				var t = lg[e], n = t.toLowerCase();
				t = t[0].toUpperCase() + t.slice(1), Xn(n, "on" + t);
			}
			Xn(tg, "onAnimationEnd"), Xn(ng, "onAnimationIteration"), Xn(rg, "onAnimationStart"), Xn("dblclick", "onDoubleClick"), Xn("focusin", "onFocus"), Xn("focusout", "onBlur"), Xn(ig, "onTransitionRun"), Xn(ag, "onTransitionStart"), Xn(og, "onTransitionCancel"), Xn(sg, "onTransitionEnd");
		})(), ot("onMouseEnter", ["mouseout", "mouseover"]), ot("onMouseLeave", ["mouseout", "mouseover"]), ot("onPointerEnter", ["pointerout", "pointerover"]), ot("onPointerLeave", ["pointerout", "pointerover"]), at("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), at("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), at("onBeforeInput", [
			"compositionend",
			"keypress",
			"textInput",
			"paste"
		]), at("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), at("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), at("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
		var pS = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), mS = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(pS)), hS = "_reactListening" + Math.random().toString(36).slice(2), gS = !1, _S = !1, vS = !1, yS = !1, bS = !1, xS = !1, SS = !1, CS = {}, wS = /\r\n?/g, TS = /\u0000|\uFFFD/g, ES = "http://www.w3.org/1999/xlink", DS = "http://www.w3.org/XML/1998/namespace", OS = "javascript:throw new Error('React form unexpectedly submitted.')", kS = "suppressHydrationWarning", AS = "&", jS = "/&", MS = "$", NS = "/$", PS = "$?", FS = "$~", IS = "$!", LS = "html", RS = "body", zS = "head", BS = "F!", VS = "F", HS = "loading", US = "style", WS = 0, GS = 1, KS = 2, qS = null, JS = null, YS = {
			dialog: !0,
			webview: !0
		}, XS = null, ZS = void 0, QS = typeof setTimeout == "function" ? setTimeout : void 0, $S = typeof clearTimeout == "function" ? clearTimeout : void 0, eC = -1, tC = typeof Promise == "function" ? Promise : void 0, nC = typeof queueMicrotask == "function" ? queueMicrotask : tC === void 0 ? QS : function(e) {
			return tC.resolve(null).then(e).catch(Xu);
		}, rC = null, iC = 0, aC = 1, oC = 2, sC = 3, cC = 4, lC = /* @__PURE__ */ new Map(), uC = /* @__PURE__ */ new Set(), dC = B.d;
		B.d = {
			f: function() {
				var e = dC.f(), t = fl();
				return e || t;
			},
			r: function(e) {
				var t = tt(e);
				t !== null && t.tag === 5 && t.type === "form" ? Bo(t) : dC.r(e);
			},
			D: function(e) {
				dC.D(e), Nd("dns-prefetch", e, null);
			},
			C: function(e, t) {
				dC.C(e, t), Nd("preconnect", e, t);
			},
			L: function(e, t, n) {
				dC.L(e, t, n);
				var r = fC;
				if (r && e && t) {
					var i = "link[rel=\"preload\"][as=\"" + yt(t) + "\"]";
					t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + yt(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + yt(n.imageSizes) + "\"]")) : i += "[href=\"" + yt(e) + "\"]";
					var a = i;
					switch (t) {
						case "style":
							a = Id(e);
							break;
						case "script": a = zd(e);
					}
					lC.has(a) || (e = R({
						rel: "preload",
						href: t === "image" && n && n.imageSrcSet ? void 0 : e,
						as: t
					}, n), lC.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(L(a)) || t === "script" && r.querySelector(Bd(a)) || (t = r.createElement("link"), ku(t, "link", e), it(t), r.head.appendChild(t)));
				}
			},
			m: function(e, t) {
				dC.m(e, t);
				var n = fC;
				if (n && e) {
					var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + yt(r) + "\"][href=\"" + yt(e) + "\"]", a = i;
					switch (r) {
						case "audioworklet":
						case "paintworklet":
						case "serviceworker":
						case "sharedworker":
						case "worker":
						case "script": a = zd(e);
					}
					if (!lC.has(a) && (e = R({
						rel: "modulepreload",
						href: e
					}, t), lC.set(a, e), n.querySelector(i) === null)) {
						switch (r) {
							case "audioworklet":
							case "paintworklet":
							case "serviceworker":
							case "sharedworker":
							case "worker":
							case "script": if (n.querySelector(Bd(a))) return;
						}
						r = n.createElement("link"), ku(r, "link", e), it(r), n.head.appendChild(r);
					}
				}
			},
			X: function(e, t) {
				dC.X(e, t);
				var n = fC;
				if (n && e) {
					var r = rt(n).hoistableScripts, i = zd(e), a = r.get(i);
					a || (a = n.querySelector(Bd(i)), a || (e = R({
						src: e,
						async: !0
					}, t), (t = lC.get(i)) && Wd(e, t), a = n.createElement("script"), it(a), ku(a, "link", e), n.head.appendChild(a)), a = {
						type: "script",
						instance: a,
						count: 1,
						state: null
					}, r.set(i, a));
				}
			},
			S: function(e, t, n) {
				dC.S(e, t, n);
				var r = fC;
				if (r && e) {
					var i = rt(r).hoistableStyles, a = Id(e);
					t ||= "default";
					var o = i.get(a);
					if (!o) {
						var s = {
							loading: iC,
							preload: null
						};
						if (o = r.querySelector(L(a))) s.loading = aC | cC;
						else {
							e = R({
								rel: "stylesheet",
								href: e,
								"data-precedence": t
							}, n), (n = lC.get(a)) && Ud(e, n);
							var c = o = r.createElement("link");
							it(c), ku(c, "link", e), c._p = new Promise(function(e, t) {
								c.onload = e, c.onerror = t;
							}), c.addEventListener("load", function() {
								s.loading |= aC;
							}), c.addEventListener("error", function() {
								s.loading |= oC;
							}), s.loading |= cC, Hd(o, t, r);
						}
						o = {
							type: "stylesheet",
							instance: o,
							count: 1,
							state: s
						}, i.set(a, o);
					}
				}
			},
			M: function(e, t) {
				dC.M(e, t);
				var n = fC;
				if (n && e) {
					var r = rt(n).hoistableScripts, i = zd(e), a = r.get(i);
					a || (a = n.querySelector(Bd(i)), a || (e = R({
						src: e,
						async: !0,
						type: "module"
					}, t), (t = lC.get(i)) && Wd(e, t), a = n.createElement("script"), it(a), ku(a, "link", e), n.head.appendChild(a)), a = {
						type: "script",
						instance: a,
						count: 1,
						state: null
					}, r.set(i, a));
				}
			}
		};
		var fC = typeof document > "u" ? null : document, pC = null, mC = 6e4, hC = 800, gC = 500, _C = 0, vC = null, yC = null, bC = Zf, xC = {
			$$typeof: Bf,
			Provider: null,
			Consumer: null,
			_currentValue: bC,
			_currentValue2: bC,
			_threadCount: 0
		}, SC = "%c%s%c", CC = "background: #e6e6e6;background: light-dark(rgba(0,0,0,0.1), rgba(255,255,255,0.25));color: #000000;color: light-dark(#000000, #ffffff);border-radius: 2px", wC = "", TC = " ", EC = Function.prototype.bind, DC = !1, OC = null, kC = null, AC = null, jC = null, MC = null, NC = null, PC = null, FC = null, IC = null, LC = null;
		OC = function(e, r, i, a) {
			r = t(e, r), r !== null && (i = n(r.memoizedState, i, 0, a), r.memoizedState = i, r.baseState = i, e.memoizedProps = R({}, e.memoizedProps), i = vr(e, 2), i !== null && sl(i, e, 2));
		}, kC = function(e, n, r) {
			n = t(e, n), n !== null && (r = a(n.memoizedState, r, 0), n.memoizedState = r, n.baseState = r, e.memoizedProps = R({}, e.memoizedProps), r = vr(e, 2), r !== null && sl(r, e, 2));
		}, AC = function(e, n, i, a) {
			n = t(e, n), n !== null && (i = r(n.memoizedState, i, a), n.memoizedState = i, n.baseState = i, e.memoizedProps = R({}, e.memoizedProps), i = vr(e, 2), i !== null && sl(i, e, 2));
		}, jC = function(e, t, r) {
			e.pendingProps = n(e.memoizedProps, t, 0, r), e.alternate && (e.alternate.pendingProps = e.pendingProps), t = vr(e, 2), t !== null && sl(t, e, 2);
		}, MC = function(e, t) {
			e.pendingProps = a(e.memoizedProps, t, 0), e.alternate && (e.alternate.pendingProps = e.pendingProps), t = vr(e, 2), t !== null && sl(t, e, 2);
		}, NC = function(e, t, n) {
			e.pendingProps = r(e.memoizedProps, t, n), e.alternate && (e.alternate.pendingProps = e.pendingProps), t = vr(e, 2), t !== null && sl(t, e, 2);
		}, PC = function(e) {
			var t = vr(e, 2);
			t !== null && sl(t, e, 2);
		}, FC = function(e) {
			var t = Be(), n = vr(e, t);
			n !== null && sl(n, e, t);
		}, IC = function(e) {
			s = e;
		}, LC = function(e) {
			o = e;
		};
		var RC = !0, zC = null, BC = !1, VC = null, HC = null, UC = null, WC = /* @__PURE__ */ new Map(), GC = /* @__PURE__ */ new Map(), KC = [], qC = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" "), JC = null;
		if (Of.prototype.render = Df.prototype.render = function(e) {
			var t = this._internalRoot;
			if (t === null) throw Error("Cannot update an unmounted root.");
			var n = arguments;
			typeof n[1] == "function" ? console.error("does not support the second callback argument. To execute a side effect after rendering, declare it in a component body with useEffect().") : b(n[1]) ? console.error("You passed a container to the second argument of root.render(...). You don't need to pass it again since you already passed it to create the root.") : n[1] !== void 0 && console.error("You passed a second argument to root.render(...) but it only accepts one argument."), n = e;
			var r = t.current;
			rf(r, al(r), n, t, null, null);
		}, Of.prototype.unmount = Df.prototype.unmount = function() {
			var e = arguments;
			if (typeof e[0] == "function" && console.error("does not support a callback argument. To execute a side effect after rendering, declare it in a component body with useEffect()."), e = this._internalRoot, e !== null) {
				this._internalRoot = null;
				var t = e.containerInfo;
				(Z & (Ib | Lb)) !== Fb && console.error("Attempted to synchronously unmount a root while React was already rendering. React cannot finish unmounting the root until the current render has completed, which may lead to a race condition."), rf(e.current, 2, null, e, null, null), fl(), t[Xp] = null;
			}
		}, Of.prototype.unstable_scheduleHydration = function(e) {
			if (e) {
				var t = Ze();
				e = {
					blockedOn: null,
					target: e,
					priority: t
				};
				for (var n = 0; n < KC.length && t !== 0 && t < KC[n].priority; n++);
				KC.splice(n, 0, e), n === 0 && yf(e);
			}
		}, (function() {
			var e = jf.version;
			if (e !== "19.2.8") throw Error("Incompatible React versions: The \"react\" and \"react-dom\" packages must have the exact same version. Instead got:\n  - react:      " + (e + "\n  - react-dom:  19.2.8\nLearn more: https://react.dev/warnings/version-mismatch"));
		})(), typeof Map == "function" && Map.prototype != null && typeof Map.prototype.forEach == "function" && typeof Set == "function" && Set.prototype != null && typeof Set.prototype.clear == "function" && typeof Set.prototype.forEach == "function" || console.error("React depends on Map and Set built-in types. Make sure that you load a polyfill in older browsers. https://react.dev/link/react-polyfills"), B.findDOMNode = function(e) {
			var t = e._reactInternals;
			if (t === void 0) throw typeof e.render == "function" ? Error("Unable to find node on an unmounted component.") : (e = Object.keys(e).join(","), Error("Argument appears to not be a ReactComponent. Keys: " + e));
			return e = ae(t), e = e === null ? null : oe(e), e = e === null ? null : e.stateNode, e;
		}, !(function() {
			var e = {
				bundleType: 1,
				version: "19.2.8",
				rendererPackageName: "react-dom",
				currentDispatcherRef: z,
				reconcilerVersion: "19.2.8"
			};
			return e.overrideHookState = OC, e.overrideHookStateDeletePath = kC, e.overrideHookStateRenamePath = AC, e.overrideProps = jC, e.overridePropsDeletePath = MC, e.overridePropsRenamePath = NC, e.scheduleUpdate = PC, e.scheduleRetry = FC, e.setErrorHandler = IC, e.setSuspenseHandler = LC, e.scheduleRefresh = _, e.scheduleRoot = g, e.setRefreshHandler = y, e.getCurrentFiber = lf, Ne(e);
		})() && nh && window.top === window.self && (-1 < navigator.userAgent.indexOf("Chrome") && navigator.userAgent.indexOf("Edge") === -1 || -1 < navigator.userAgent.indexOf("Firefox"))) {
			var YC = window.location.protocol;
			/^(https?|file):$/.test(YC) && console.info("%cDownload the React DevTools for a better development experience: https://react.dev/link/react-devtools" + (YC === "file:" ? "\nYou might need to use a local HTTP server (instead of file://): https://react.dev/link/react-devtools-faq" : ""), "font-weight:bold");
		}
		e.createRoot = function(e, t) {
			if (!b(e)) throw Error("Target container is not a DOM element.");
			kf(e);
			var n = !1, r = "", i = os, a = ss, o = cs;
			return t != null && (t.hydrate ? console.warn("hydrate through createRoot is deprecated. Use ReactDOMClient.hydrateRoot(container, <App />) instead.") : typeof t == "object" && t && t.$$typeof === Pf && console.error("You passed a JSX element to createRoot. You probably meant to call root.render instead. Example usage:\n\n  let root = createRoot(domContainer);\n  root.render(<App />);"), !0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (i = t.onUncaughtError), t.onCaughtError !== void 0 && (a = t.onCaughtError), t.onRecoverableError !== void 0 && (o = t.onRecoverableError)), t = tf(e, 1, !1, null, null, n, r, null, i, a, o, Ef), e[Xp] = t.current, pu(e), new Df(t);
		}, e.hydrateRoot = function(e, t, n) {
			if (!b(e)) throw Error("Target container is not a DOM element.");
			kf(e), t === void 0 && console.error("Must provide initial children as second argument to hydrateRoot. Example usage: hydrateRoot(domContainer, <App />)");
			var r = !1, i = "", a = os, o = ss, s = cs, c = null;
			return n != null && (!0 === n.unstable_strictMode && (r = !0), n.identifierPrefix !== void 0 && (i = n.identifierPrefix), n.onUncaughtError !== void 0 && (a = n.onUncaughtError), n.onCaughtError !== void 0 && (o = n.onCaughtError), n.onRecoverableError !== void 0 && (s = n.onRecoverableError), n.formState !== void 0 && (c = n.formState)), t = tf(e, 1, !0, t, n ?? null, r, i, c, a, o, s, Ef), t.context = nf(null), n = t.current, r = al(n), r = qe(r), i = aa(r), i.callback = null, oa(n, i, r), mi(r, "hydrateRoot()", null), n = r, t.current.lanes = n, He(t, n), N(t), e[Xp] = t.current, pu(e), new Of(t);
		}, e.version = "19.2.8", typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
	})();
})), ie = /* @__PURE__ */ o(((e, t) => {
	m();
	function n() {
		if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) {
			if (l.env.NODE_ENV !== "production") throw Error("^_^");
			try {
				__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
			} catch (e) {
				console.error(e);
			}
		}
	}
	l.env.NODE_ENV === "production" ? (n(), t.exports = ne()) : t.exports = re();
})), ae = /* @__PURE__ */ g(v(), 1), oe = /* @__PURE__ */ g(ie(), 1);
i();
var x = /* @__PURE__ */ g(d(), 1), se = [
	"dataset",
	"obsType",
	"obsSetSelection",
	"obsSetColor",
	"additionalObsSets"
], ce = [
	"dotPlot",
	"obsSetFeatureValueDistribution",
	"scatterplot"
];
function S(e, t) {
	return e.children ? e.children.forEach((e) => {
		S(e, t);
	}) : (e.set || []).forEach(([e]) => {
		t.add(e);
	}), t;
}
function le(e, t) {
	let n = e, r = null;
	for (let e of t) {
		if (r = (n || []).find((t) => t.name === e), !r) return null;
		n = r.children;
	}
	return r;
}
var ue = 2;
function de(e, t, n, i, a, o) {
	let s = e?.tree || [], c = s.filter((e) => a?.includes(e.name));
	if (!c.length && s[0] && c.push(s[0]), !c.length || !n?.length) return null;
	let l = c.find((e) => n.some((t) => t[0] === e.name)) || c[0], u = /* @__PURE__ */ new Map();
	(l.children || []).forEach((e) => {
		S(e, /* @__PURE__ */ new Set()).forEach((t) => {
			u.set(t, e.name);
		});
	});
	let d = r(e, t), f = (e) => {
		let t = /* @__PURE__ */ new Set();
		return e.forEach((e) => {
			let n = le(d.tree, e);
			n && S(n, t);
		}), t;
	}, p = n.filter((e) => e[0] !== l.name), m = p.length ? p.slice(0, ue).map((e) => ({
		label: e[e.length - 1],
		ids: f([e])
	})) : [{
		label: `Selected ${o}s`,
		ids: f(n)
	}], h = /* @__PURE__ */ new Set(), g = m.map(({ label: e, ids: t }) => {
		let n = /* @__PURE__ */ new Map(), r = 0;
		return t.forEach((e) => {
			let t = u.get(e);
			if (t === void 0) {
				h.add(e);
				return;
			}
			n.set(t, (n.get(t) || 0) + 1), r += 1;
		}), {
			label: e,
			total: r,
			counts: n
		};
	}), _ = (e) => i?.find((t) => t.path.length === 2 && t.path[0] === l.name && t.path[1] === e)?.color, v = g[0].counts, y = (l.children || []).map((e) => e.name).map((e) => ({
		type: e,
		colour: _(e)
	})).sort((e, t) => (v.get(t.type) || 0) - (v.get(e.type) || 0) || e.type.localeCompare(t.type));
	return {
		hierarchy: l.name,
		columns: g,
		rows: y,
		hidden: Math.max(0, p.length - ue),
		outside: h.size
	};
}
var fe = {
	padding: "1px 6px",
	whiteSpace: "nowrap"
}, pe = {
	...fe,
	textAlign: "right"
}, me = [.85, .4], C = {
	padding: "2px 6px",
	border: "none",
	background: "none",
	color: "inherit",
	font: "inherit",
	opacity: .7,
	textDecoration: "underline",
	cursor: "pointer"
};
function w(e, t, n) {
	return (0, x.createElement)("div", { style: {
		width: `${e}%`,
		height: 5,
		margin: "1px 0",
		background: t,
		opacity: n
	} });
}
function he(e, t, n, r) {
	let i = r === "cell" ? "type" : "set", { columns: a } = e, o = ({ type: e }) => a.every(({ counts: t }) => !t.get(e)), s = e.rows.filter(o).length, c = (0, x.createElement)("tr", null, (0, x.createElement)("th", { style: {
		...fe,
		textAlign: "left"
	} }, e.hierarchy), a.map((e, t) => (0, x.createElement)("th", {
		key: e.label,
		style: pe,
		title: e.label
	}, a.length > 1 ? (0, x.createElement)("span", { style: {
		display: "inline-block",
		width: 12,
		height: 5,
		marginRight: 4,
		verticalAlign: "middle",
		background: "currentColor",
		opacity: me[t]
	} }) : null, e.label)), (0, x.createElement)("th", { style: {
		...fe,
		width: "35%"
	} })), l = e.rows.filter((e) => t || !o(e)).map(({ type: e, colour: t }) => {
		let n = t ? `rgb(${t.join(",")})` : "currentColor", r = a.map(({ counts: t, total: n }) => 100 * (t.get(e) || 0) / (n || 1));
		return (0, x.createElement)("tr", { key: e }, (0, x.createElement)("td", { style: fe }, (0, x.createElement)("span", { style: {
			display: "inline-block",
			width: 10,
			height: 10,
			marginRight: 6,
			background: n
		} }), e), a.map(({ label: t, counts: n }, i) => (0, x.createElement)("td", {
			key: t,
			style: pe
		}, `${(n.get(e) || 0).toLocaleString("en")} (${r[i].toFixed(1)}%)`)), (0, x.createElement)("td", { style: fe }, r.map((e, t) => (0, x.createElement)("div", { key: a[t].label }, w(e, n, me[t])))));
	});
	return (0, x.createElement)("div", { style: { fontSize: 12 } }, [e.hidden ? `Showing first ${a.length} of ${a.length + e.hidden} selections.` : null, e.outside ? `${e.outside.toLocaleString("en")} selected ${r}s from other samples not counted.` : null].filter(Boolean).map((e) => (0, x.createElement)("div", {
		key: e,
		style: {
			padding: "2px 6px",
			fontSize: "inherit"
		}
	}, e)), (0, x.createElement)("table", { style: {
		width: "100%",
		borderCollapse: "collapse"
	} }, (0, x.createElement)("thead", null, c), (0, x.createElement)("tbody", null, l)), s ? (0, x.createElement)("button", {
		type: "button",
		style: C,
		onClick: n
	}, `${t ? "Hide" : "Show"} ${s} ${i}${s === 1 ? "" : "s"} with no ${r}s`) : null);
}
function ge(n) {
	let { coordinationScopes: r, theme: i, removeGridComponent: a, closeButtonVisible: o, downloadButtonVisible: s, title: l = "Cell Types in Selection", rowHierarchies: d } = n, [p, m] = (0, x.useState)(!1), h = y(), [{ dataset: g, obsType: v, obsSetSelection: b, obsSetColor: ee, additionalObsSets: te }] = c(se, u(r)), [{ obsSets: ne }, re, ie, ae] = _(h, g, !0, {}, {}, { obsType: v }), oe = t([re]), ce = e([ie]), S = (0, x.useMemo)(() => de(ne, te, b, ee, d, v), [
		ne,
		te,
		b,
		ee,
		d,
		v
	]), le = S ? he(S, p, () => m(!p), v) : (0, x.createElement)("span", null, `Draw a region with the lasso, or select ${v} sets, to see their ${v === "cell" ? "cell types" : "composition"}.`);
	return (0, x.createElement)(f, {
		title: l,
		info: S ? `${S.columns.map(({ total: e }) => e.toLocaleString("en")).join(" vs ")} ${v}s` : null,
		theme: i,
		isScroll: !0,
		closeButtonVisible: o,
		downloadButtonVisible: s,
		removeGridComponent: a,
		isReady: oe,
		urls: ce,
		errors: [ae]
	}, le);
}
var _e = {
	marginLeft: 8,
	padding: "0 8px",
	border: "1px solid currentColor",
	borderRadius: 10,
	background: "none",
	color: "inherit",
	font: "inherit",
	fontSize: "0.85em",
	lineHeight: 1.4,
	opacity: .7,
	cursor: "pointer",
	verticalAlign: "middle"
};
function ve(e) {
	let { tabs: t = [], viewTypes: n, uuid: r, coordinationScopes: i, coordinationScopesBy: a, ...o } = e, [s, c] = (0, x.useState)(0), l = (0, x.useRef)(null), u = (0, x.useRef)(null);
	u.current ||= document.createElement("span"), (0, x.useLayoutEffect)(() => {
		let e = l.current?.querySelector("[class*=\"titleLeft\"]");
		if (!e) return;
		let t = () => {
			u.current.parentNode !== e && e.append(u.current);
		};
		t();
		let n = new MutationObserver(t);
		return n.observe(e, { childList: !0 }), () => {
			n.disconnect(), u.current.remove();
		};
	}, [s]);
	let d = t[s], f = n?.find((e) => e.name === d?.component)?.component, p = t.map((e, t) => ({
		other: e,
		index: t
	})).filter(({ index: e }) => e !== s).map(({ other: e, index: t }) => (0, x.createElement)("button", {
		key: e.label,
		type: "button",
		style: _e,
		title: `Show ${e.label}`,
		"aria-label": `Show ${e.label}`,
		"data-gateway-label": e.label,
		className: "gateway-tab-switch",
		onMouseDown: (e) => e.stopPropagation(),
		onClick: () => c(t)
	})), m = f ? (0, x.createElement)(f, {
		...o,
		...d.props,
		key: s,
		viewTypes: n,
		uuid: `${r}-${s}`,
		coordinationScopes: {
			...i,
			...d.coordinationScopes
		},
		coordinationScopesBy: d.coordinationScopesBy ?? a,
		gatewayTab: !0
	}) : null;
	return (0, x.createElement)("div", {
		ref: l,
		style: {
			display: "flex",
			flexDirection: "column",
			height: "100%"
		}
	}, m, (0, ae.createPortal)(p, u.current));
}
function ye(e) {
	let { theme: t, removeGridComponent: n, closeButtonVisible: r, title: i = "Samples", samples: a = [] } = e, o = new URL(new URLSearchParams(window.location.search).get("config") || "", window.location.origin), s = a.map((e) => (0, x.createElement)("button", {
		key: e.config,
		type: "button",
		className: "gateway-thumbnail",
		title: `Show ${e.label}; genes and selections are kept`,
		onClick: () => window.dispatchEvent(new CustomEvent("gateway-switch-sample", { detail: e.config }))
	}, (0, x.createElement)("img", {
		src: new URL(e.thumbnail, o).href,
		alt: `Thumbnail of ${e.label}`,
		loading: "lazy"
	}), (0, x.createElement)("span", { className: "gateway-thumbnail-label" }, e.label), e.disease ? (0, x.createElement)("span", { className: "gateway-thumbnail-disease" }, e.disease) : null));
	return (0, x.createElement)(f, {
		title: i,
		info: `${a.length} samples`,
		theme: t,
		isScroll: !0,
		closeButtonVisible: r,
		downloadButtonVisible: !1,
		removeGridComponent: n,
		isReady: !0,
		urls: [],
		errors: []
	}, (0, x.createElement)("div", { className: "gateway-thumbnails" }, s));
}
var T = [...new Set(ce.flatMap((e) => h[e] || []))], be = [
	new p("gatewayCellTypeCounts", ge, se),
	new p("gatewayTabs", ve, T),
	new p("gatewaySampleThumbnails", ye, ["dataset"])
], xe = new URLSearchParams(window.location.search).get("config") || "", Se = (0, oe.createRoot)(document.getElementById("root"));
function Ce(e) {
	Se.render(x.createElement("div", { id: "message" }, e));
}
function we(e) {
	if (Array.isArray(e)) e.forEach(we);
	else if (e && typeof e == "object") for (let t of Object.keys(e)) {
		let n = e[t];
		t === "url" && typeof n == "string" && n.startsWith("/") ? e[t] = window.location.origin + n : we(n);
	}
}
var Te = [
	/^\/spatial-data\/.*\/\.(zattrs|zarray|zgroup)$/,
	/^\/spatial-data\/.*\/points\/[^/]+\/points\.parquet$/,
	/^\/spatial-data\/.*\/shapes\/[^/]+\/shapes\.parquet\/part\.\d+\.parquet$/
], E = window.fetch.bind(window);
window.fetch = (e, t) => {
	let n = new URL(e instanceof Request ? e.url : e, window.location.origin);
	return n.origin === window.location.origin && Te.some((e) => e.test(n.pathname)) ? Promise.resolve(new Response(null, { status: 404 })) : E(e, t);
};
var Ee = 10, De = 5, Oe = 12, ke = [12, 44], Ae = [800, 450], je = .95;
function Me(e, t, n) {
	let r = e.layout || [], i = r.find((e) => e.component === "spatialBeta"), a = e.coordinationSpace || {}, o = i?.coordinationScopes || {}, s = a.spatialZoom || {}, c = a.spatialTargetX || {}, l = a.spatialTargetY || {}, u = s[o.spatialZoom], d = 2 * c[o.spatialTargetX], f = 2 * l[o.spatialTargetY];
	if (typeof u != "number" || !(d > 0) || !(f > 0)) return;
	let p = Math.log2(Math.min(Ae[0] / d, Ae[1] / f));
	if (Math.abs(u - p) > 1e-6) return;
	let m = Math.max(...r.map((e) => e.y + e.h)), h = (t - 2 * Ee - (Oe - 1) * De) / Oe, g = (n - 2 * Ee - (m - 1) * De) / m, _ = i.w * h + (i.w - 1) * De - ke[0], v = i.h * g + (i.h - 1) * De - ke[1];
	!(_ > 0) || !(v > 0) || (s[o.spatialZoom] = Math.log2(je * Math.min(_ / d, v / f)));
}
async function Ne(e) {
	let t = await fetch(e);
	if (!t.ok) throw Error(`${t.status} ${t.statusText}`);
	let { gatewayOptions: n = {}, ...r } = await t.json();
	return we(r), Me(r, window.innerWidth, window.innerHeight), {
		config: r,
		options: n
	};
}
function Pe(e) {
	a(e.micronsPerUnit), n(e.setOrder);
}
var Fe = [
	"featureSelection",
	"obsSetSelection",
	"obsSetColor",
	"additionalObsSets"
];
function Ie(e, t) {
	let n = /* @__PURE__ */ new Set();
	for (let e of t.datasets || []) for (let t of e.files || []) for (let e of t.options?.obsSets?.obsSets || []) n.add(e.name);
	let r = e.coordinationSpace?.additionalObsSets || {};
	for (let e of Object.values(r)) for (let t of e?.tree || []) n.add(t.name);
	return n;
}
function Le(e, t, n) {
	let r = e.filter((e) => !n?.[e[0]] || e.length !== 2), i = new Set(e.map((e) => e[0]));
	for (let a of i) {
		let i = n?.[a];
		if (!i) continue;
		let o = new Set(e.filter((e) => e[0] === a && e.length === 2).map((e) => e[1])), s = t?.[a];
		for (let e of i) (o.has(e) || s && !s.includes(e)) && r.push([a, e]);
	}
	return r;
}
function Re(e, t, n, r) {
	if (!e) return;
	let i = t.coordinationSpace, a = Ie(e, t);
	for (let o of Fe) {
		let s = e.coordinationSpace?.[o];
		if (s) {
			if (!i[o]) {
				let n = /* @__PURE__ */ new Map();
				for (let t of e.layout) {
					let e = t.coordinationScopes?.[o];
					typeof e == "string" && !n.has(t.component) && n.set(t.component, e);
				}
				for (let e of t.layout) {
					let t = n.get(e.component);
					t && (e.coordinationScopes = {
						...e.coordinationScopes,
						[o]: t
					});
				}
				i[o] = {};
			}
			for (let e of t.layout) {
				let t = e.coordinationScopes?.[o];
				if (typeof t != "string" || s[t] == null) continue;
				let c = s[t];
				o === "obsSetSelection" && (c = Le(c.filter((e) => a.has(e[0])), n, r), !c.length && s[t].length) || (i[o][t] = c);
			}
		}
	}
}
function ze({ title: e, current: t, samples: n, busy: r, onSwitch: i }) {
	let a = x.useRef(null);
	return a.current || (a.current = document.createElement("span"), a.current.className = "gateway-sample-switch"), x.useEffect(() => {
		let t = document.getElementById("root"), n = () => {
			let n = Array.from(t.querySelectorAll("[class*=\"titleLeft\"]")).find((t) => t.textContent.trim() === e)?.parentElement?.querySelector(":scope > [class*=\"titleButtons\"]");
			n && a.current.nextSibling !== n && n.before(a.current);
		};
		n();
		let r = new MutationObserver(n);
		return r.observe(t, {
			childList: !0,
			subtree: !0
		}), () => {
			r.disconnect(), a.current.remove();
		};
	}, [e]), (0, ae.createPortal)(x.createElement("select", {
		value: t,
		disabled: r,
		"aria-label": "Sample",
		title: "Show another sample; genes and selections are kept",
		onMouseDown: (e) => e.stopPropagation(),
		onChange: (e) => i(e.target.value)
	}, n.map((e) => x.createElement("option", {
		key: e.config,
		value: e.config
	}, e.label))), a.current);
}
function Be({ initial: e }) {
	let [t, n] = x.useState({
		...e,
		validate: !0
	}), [r, i] = x.useState(0), [a, o] = x.useState(!1), c = x.useRef(null), l = x.useRef(null), u = x.useRef(0), { config: d, options: f, url: p, validate: m } = t, h = x.useCallback((e) => {
		c.current ||= e, l.current = e;
		let t = new Set(e.layout.map((e) => e.uid));
		i(c.current.layout.filter((e) => !t.has(e.uid)).length);
	}, []);
	function g() {
		let e = l.current, r = c.current, a = new Map(e.layout.map((e) => [e.uid, e])), o = r.layout.map((e) => ({
			...a.get(e.uid) || e,
			x: e.x,
			y: e.y,
			w: e.w,
			h: e.h
		}));
		u.current += 1;
		let s = {
			...e,
			layout: o,
			uid: `${r.uid}-restored-${u.current}`
		};
		l.current = s, i(0), n({
			...t,
			config: s,
			validate: !1
		});
	}
	async function _(e) {
		if (a) return;
		let r = new URL(e, new URL(p, window.location.origin)), s = r.origin === window.location.origin ? r.pathname : r.href;
		o(!0);
		try {
			let e = await Ne(s);
			Re(l.current, e.config, t.options?.presentSets, e.options.presentSets), u.current += 1, e.config.uid = `sample-${u.current}`, Pe(e.options), c.current = null, l.current = null, i(0);
			let r = new URLSearchParams(window.location.search);
			r.set("config", s), window.history.replaceState(null, "", `?${r}`), n({
				...e,
				url: s,
				validate: !0
			});
		} catch (e) {
			console.error(`Sample switch failed for ${s}`, e);
		} finally {
			o(!1);
		}
	}
	let v = x.useRef(_);
	v.current = _, x.useEffect(() => {
		let e = (e) => v.current(e.detail);
		return window.addEventListener("gateway-switch-sample", e), () => window.removeEventListener("gateway-switch-sample", e);
	}, []);
	let y = Array.isArray(f.samples) ? f.samples : [], b = y.find((e) => e.label === f.sample);
	return x.createElement(x.Fragment, null, x.createElement(s, {
		config: d,
		validateConfig: m,
		onConfigChange: h,
		pluginViewTypes: be,
		theme: "light",
		height: window.innerHeight
	}), b && y.length > 1 && f.switchTitle && x.createElement(ze, {
		title: f.switchTitle,
		current: b.config,
		samples: y,
		busy: a,
		onSwitch: _
	}), r > 0 && x.createElement("button", {
		type: "button",
		className: "gateway-restore-panels",
		title: "Reopen closed panels; selections are kept, data reloads",
		onClick: g
	}, r === 1 ? "Restore closed panel" : `Restore ${r} closed panels`));
}
async function Ve() {
	if (!xe) {
		Ce("No config specified. Use ?config=<url>.");
		return;
	}
	try {
		let { config: e, options: t } = await Ne(xe);
		Pe(t), Se.render(x.createElement(Be, { initial: {
			config: e,
			options: t,
			url: xe
		} }));
	} catch (e) {
		Ce(`Failed to load config from ${xe}: ${e}`);
	}
}
Ve();
//#endregion
