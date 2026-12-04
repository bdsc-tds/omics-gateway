import { C as e, E as t, F as n, G as r, H as i, I as a, J as o, K as s, N as c, P as l, S as u, T as d, W as f, X as p, Y as m, _ as h, d as g, h as _, i as v, j as y, k as b, nt as x, q as S, r as C, st as w, u as T, x as E, z as D } from "./index-BL5KKRfQ-DFt01F8X.js";
import { $r as O, Bi as k, Dr as ee, Gt as A, Ja as te, Qa as j, Rn as ne, _r as M, ar as re, do as ie, ea as ae, io as N, jr as oe, no as P, qa as se, ro as F, ta as ce, ut as le, zi as ue } from "./three.core-jkO42YB9.js";
import { a as de, i as fe, r as I, t as pe } from "./OrbitControls-X7Lu28Zv.js";
//#region node_modules/vitessce/dist/spatial-accelerated-CQFSvutM.js
var L = p(), R = /* @__PURE__ */ w(x(), 1), z = 32, B = [
	"z",
	"y",
	"x"
];
function me(e, t, n) {
	let r = [
		e.sourceDepth,
		e.dataShape[1],
		e.dataShape[2]
	], i = [
		e.zFactor,
		e.yFactor ?? 1,
		e.xFactor ?? 1
	], a = e.zMode === "sample" ? Math.floor(e.zFactor / 2) : 0, o = [
		0,
		0,
		0
	], s = [], { shape: c } = e;
	for (; c.some((e) => e > z);) {
		c.forEach((e, t) => {
			e > z && (o[t] += 1);
		});
		let l = o.map((e) => 2 ** e), [u, d, f] = i.map((e, t) => e * l[t]), p = e.ratio.map((e, t) => e * l[t]), m = [
			u,
			d,
			f
		], h = r.map((e, t) => Math.ceil(e / m[t]));
		c = h.map((e, n) => Math.max(e, Math.ceil(t[n] / p[n] - 1e-6)));
		let g = n >= u ? "mean" : "sample";
		u === 1 && (g = "native"), s.push({
			source: e.source,
			sourceDepth: e.sourceDepth,
			dataShape: h,
			shape: c,
			ratio: p,
			zFactor: u,
			yFactor: d,
			xFactor: f,
			zMode: g,
			zSampleOffset: a,
			isVirtual: !0
		});
	}
	return s[s.length - 1].isOverview = !0, s;
}
function he({ arrays: e, labels: t, spacing: n = [
	1,
	1,
	1
], mode: r = "auto", maxLevels: i = 10, minZFactor: a = 1 }) {
	if (![
		"auto",
		"none",
		"sample",
		"mean",
		"max"
	].includes(r)) throw Error(`Unknown volumeZReduction: ${r}`);
	if (!B.every((e) => t.includes(e)) || t.some((e) => ![
		"t",
		"c",
		...B
	].includes(e))) throw Error("Expected Zarr axes z, y, x, with optional t and c");
	let o = e.map((e) => B.map((n) => e.shape[t.indexOf(n)])), s = e.map((e) => B.map((n) => e.scale?.[t.indexOf(n)])), c = s.every((e) => e.every((e) => Number.isFinite(e) && e > 0)), l = o.every((e) => e[0] === o[0][0]), u = r !== "none" && (r !== "auto" || l), d = 1, f = o.slice(0, i).map((i, l) => {
		let f = i.map((e, t) => c ? s[l][t] / s[0][t] : o[0][t] / e), p = l === 0 ? a : 1;
		if (l > 0) {
			let e = Math.ceil(d / f[0] - 1e-9), t = 1;
			if (u) {
				let e = Math.min(n[1] * f[1], n[2] * f[2]) / (n[0] * f[0]), r = Math.round(e);
				t = Math.abs(e - r) < .05 ? r : Math.floor(e);
			}
			p = Math.min(Math.max(1, Math.floor(i[0] / z)), Math.max(1, t, e));
		}
		let m = r;
		p === 1 ? m = "native" : (r === "auto" || r === "none") && (m = e[l].chunks[t.indexOf("z")] >= p ? "mean" : "sample"), f[0] *= p, [d] = f;
		let h = [
			Math.ceil(i[0] / p),
			i[1],
			i[2]
		];
		return {
			source: l,
			sourceDepth: i[0],
			dataShape: h,
			shape: h.map((e, t) => Math.max(e, Math.ceil(o[0][t] / f[t] - 1e-6))),
			ratio: [
				f[0] / a,
				f[1],
				f[2]
			],
			zFactor: p,
			yFactor: 1,
			xFactor: 1,
			zMode: m
		};
	}), p = f[f.length - 1];
	if (f.length < i && p.shape.some((e) => e > z)) {
		let n = e[p.source].chunks[t.indexOf("z")], r = me(p, [
			o[0][0] / a,
			o[0][1],
			o[0][2]
		], n), s = i - f.length;
		f.push(...r.length > s ? [...r.slice(0, s - 1), r[r.length - 1]] : r);
	}
	return f;
}
function V(e, t, n, r) {
	return B.map((r, i) => {
		let a = t.chunks[n.indexOf(r)], o = [
			e.zFactor,
			e.yFactor ?? 1,
			e.xFactor ?? 1
		][i], s = t.shape[n.indexOf(r)], c = 0;
		for (let t = 0; t < e.dataShape[i]; t += z) {
			let n = Math.min(t + z, e.dataShape[i]), l;
			if (r === "z" && e.zMode === "sample") {
				let r = /* @__PURE__ */ new Set();
				for (let i = t; i < n; i++) {
					let t = Math.min(s - 1, i * o + (e.zSampleOffset ?? Math.floor(o / 2)));
					r.add(Math.floor(t / a));
				}
				l = r.size;
			} else l = Math.floor((Math.min(s, n * o) - 1) / a) - Math.floor(t * o / a) + 1;
			c = Math.max(c, l);
		}
		return c;
	}).reduce((e, t) => e * t, r) * t.chunks.reduce((e, t) => e * t, 1);
}
var H = 512 * 2 ** 20, ge = 3e4;
function _e(e = H, { stallMs: t = ge } = {}) {
	let n = /* @__PURE__ */ new Map(), r = 0, i = 0, a = /* @__PURE__ */ new Map(), o = Date.now(), s = null;
	function c() {
		a.size === 0 && s && (clearTimeout(s), s = null);
	}
	function l() {
		if (s = null, a.size === 0) return;
		let e = Date.now() - o;
		if (e < t) {
			s = setTimeout(l, t - e);
			return;
		}
		let n = /* @__PURE__ */ Error(`No chunk loaded for ${t / 1e3} s`);
		Array.from(a.values()).forEach((e) => e(n));
	}
	function u(e) {
		a.delete(e), o = Date.now(), c();
	}
	function d(d, p, { signal: m } = {}) {
		if (n.has(d)) {
			let e = n.get(d);
			return n.delete(d), n.set(d, e), e.isReady || e.shared.attach(m), b(e.promise, m);
		}
		let h = {
			bytes: 0,
			isReady: !1
		}, g = () => {
			n.get(d) === h && n.delete(d);
		}, _ = new AbortController();
		h.shared = f(() => {
			g(), a.delete(h), c();
		}), h.shared.signal.addEventListener("abort", () => _.abort(h.shared.signal.reason), { once: !0 }), a.size === 0 && (o = Date.now());
		let v = new Promise((e, t) => {
			a.set(h, (e) => {
				a.delete(h), g(), _.abort(e), t(e);
			});
		});
		return s ||= setTimeout(l, t), h.promise = Promise.race([p(_.signal), v]).then((t) => (h.shared.release(), u(h), i += t.data.byteLength, n.get(d) === h && (h.isReady = !0, h.bytes = t.data.byteLength, r += h.bytes, Array.from(n.entries()).some(([t, i]) => r <= e ? !0 : (i.bytes > 0 && (n.delete(t), r -= i.bytes), !1))), t), (e) => {
			throw h.shared.release(), a.has(h) && u(h), g(), e;
		}), n.set(d, h), h.shared.attach(m), b(h.promise, m);
	}
	return {
		load: d,
		isReady: (e) => n.get(e)?.isReady === !0,
		stats: () => ({
			entries: n.size,
			bytes: r,
			loadedBytes: i
		}),
		clear: () => {
			n.clear(), r = 0;
		}
	};
}
function ve(e, t) {
	let [n, r] = Array.isArray(e) ? e : [e, e + 1], i = Math.floor(n / t);
	return Array.from({ length: Math.floor((r - 1) / t) - i + 1 }, (e, t) => i + t);
}
function ye({ arrays: e, labels: t, cache: n }) {
	let i = e.map(({ data: e }, t) => new Proxy(e, { get(e, r) {
		return r === "getChunk" ? (r, i, ...a) => n.load(`${t}:${r.join(",")}`, (t) => e.getChunk(r, {
			...i,
			signal: t
		}, ...a), { signal: i?.signal }) : Reflect.get(e, r);
	} })), a = t.filter((e) => B.includes(e));
	async function o(e, { t: n, c: o, z: s, y: c, x: u }, { signal: d } = {}) {
		let f = {
			t: n,
			c: o,
			z: l(...s),
			y: l(...c),
			x: l(...u)
		}, p = await r(i[e], t.map((e) => f[e]), { signal: d });
		return {
			data: p.data,
			stride: B.map((e) => p.stride[a.indexOf(e)])
		};
	}
	return o.chunkKeys = (n, r) => {
		let { chunks: i } = e[n];
		return t.map((e, t) => ve(r[e] ?? 0, i[t])).reduce((e, t) => e.flatMap((e) => t.map((t) => [...e, t])), [[]]).map((e) => `${n}:${e.join(",")}`);
	}, o;
}
function be({ arrays: e, levels: t, labels: n, cacheBytes: r = H, createRegionReader: i = ye }) {
	let a = _e(r), o = i({
		arrays: e,
		labels: n,
		cache: a
	});
	function s({ level: r, bx: i, by: a, bz: o }) {
		let s = t[r], c = [
			o,
			a,
			i
		].map((e) => e * z);
		if (c.some((e, t) => !Number.isInteger(e) || e < 0 || e >= s.shape[t])) throw Error(`Brick outside logical level ${r}: ${o},${a},${i}`);
		let [l, u, d] = c.map((e, t) => Math.min(e, s.dataShape[t] - 1)), f = c.map((e, t) => Math.min(e + z, s.dataShape[t]) - [
			l,
			u,
			d
		][t]), [p, m, h] = f, { zFactor: g, zMode: _, sourceDepth: v } = s, { yFactor: y = 1, xFactor: b = 1 } = s, x = _ === "sample", S = Math.min(v, (l + p) * g), [C, w] = ["y", "x"].map((t) => e[s.source].shape[n.indexOf(t)]), T = [u * y, Math.min(C, (u + m) * y)], E = [d * b, Math.min(w, (d + h) * b)], D = x ? g : z, O = [];
		for (let e = l * g; e < S; e += D) {
			let t = x ? Math.min(v - 1, e + (s.zSampleOffset ?? Math.floor(g / 2))) : e;
			O.push([t, x ? t + 1 : Math.min(S, e + D)]);
		}
		return {
			level: s,
			origin: [
				l,
				u,
				d
			],
			valid: f,
			yRange: T,
			xRange: E,
			ranges: O,
			sourceHeight: C,
			sourceWidth: w,
			concurrency: x ? z : 1
		};
	}
	function c(e) {
		let { level: t, yRange: n, xRange: r, ranges: i } = s(e), { t: a = 0, c = 0 } = e;
		return i.flatMap((e) => o.chunkKeys(t.source, {
			t: a,
			c,
			z: e,
			y: n,
			x: r
		}));
	}
	async function l(e, { signal: t } = {}) {
		t?.throwIfAborted();
		let { t: n = 0, c: r = 0 } = e, { level: i, origin: [a, c, l], valid: u, yRange: d, xRange: f, ranges: p, sourceHeight: m, sourceWidth: h, concurrency: g } = s(e), [_, v, y] = u, { zFactor: b, zMode: x, sourceDepth: S } = i, { yFactor: C = 1, xFactor: w = 1 } = i, T = x === "mean", E = x === "max", D = !E && (T || C > 1 || w > 1), O = new Float64Array(z ** 3);
		E && O.fill(-Infinity);
		let k = Array.from({ length: d[1] - d[0] }, (e, t) => Math.floor((d[0] + t) / C) - c), ee = Array.from({ length: f[1] - f[0] }, (e, t) => Math.floor((f[0] + t) / w) - l), A = null, te = (e, [t, n]) => {
			A = e.data.constructor;
			let [r, i, o] = e.stride;
			for (let s = 0; s < n - t; s++) {
				let n = Math.floor((t + s) / b) - a;
				for (let t = 0; t < k.length; t++) {
					let a = (n * z + k[t]) * z;
					for (let n = 0; n < ee.length; n++) {
						let c = e.data[s * r + t * i + n * o], l = a + ee[n];
						D ? O[l] += c : O[l] = E ? Math.max(O[l], c) : c;
					}
				}
			}
		}, j = 0, ne = async () => {
			for (; j < p.length && !t?.aborted;) {
				let e = p[j];
				j += 1;
				let a = await o(i.source, {
					t: n,
					c: r,
					z: e,
					y: d,
					x: f
				}, { signal: t });
				te(a, e);
			}
		};
		try {
			await Promise.all(Array.from({ length: Math.min(g, p.length) }, ne));
		} catch (e) {
			throw j = p.length, e;
		}
		t?.throwIfAborted();
		let M = new A(z ** 3), re = !(M instanceof Float32Array || M instanceof Float64Array), ie = (e, t, n) => Math.min(t, n - e * t);
		for (let e = 0; e < _; e++) {
			let t = T ? ie(a + e, b, S) : 1;
			for (let n = 0; n < v; n++) {
				let r = t * ie(c + n, C, m);
				for (let t = 0; t < y; t++) {
					let i = (e * z + n) * z + t, a = D ? r * ie(l + t, w, h) : 1, o = O[i] / a;
					M[i] = re ? Math.round(o) : o;
				}
			}
		}
		if (u.some((e) => e < z)) for (let e = 0; e < z; e++) for (let t = 0; t < z; t++) for (let n = 0; n < z; n++) M[(e * z + t) * z + n] = M[(Math.min(e, _ - 1) * z + Math.min(t, v - 1)) * z + Math.min(n, y - 1)];
		return {
			data: M,
			valid: u
		};
	}
	return {
		readBrick: l,
		brickChunkKeys: c,
		isChunkCached: a.isReady,
		cache: {
			stats: a.stats,
			clear: a.clear
		}
	};
}
function xe({ arrays: e, labels: t, cache: n }) {
	let r = t.filter((e) => e !== "y" && e !== "x"), i = t.indexOf("y"), a = t.indexOf("x");
	function o(t, { t: n, c: r, z: [o, s], y: [c, l], x: [u, d] }) {
		let { chunks: f } = e[t], p = f[i], m = f[a], h = [];
		for (let e = o; e < s; e++) for (let i = Math.floor(c / p); i * p < l; i++) for (let a = Math.floor(u / m); a * m < d; a++) {
			let o = i * p, s = a * m;
			h.push({
				z: e,
				tileY: o,
				tileX: s,
				key: `${t}:${n}:${r}:${e}:${o}:${s}`
			});
		}
		return h;
	}
	async function s(t, s, { signal: c } = {}) {
		let { t: l, c: u, z: [d, f], y: [p, m], x: [h, g] } = s, { data: _, shape: v, chunks: y } = e[t], b = y[i], x = y[a], S = m - p, C = g - h, w = o(t, s), T = await Promise.all(w.map(({ z: e, tileY: t, tileX: o, key: s }) => n.load(s, async (n) => {
			let s = Object.fromEntries(r.map((t) => [t, {
				t: l,
				c: u,
				z: e
			}[t] ?? 0])), c = await _._indexer(s);
			n?.throwIfAborted();
			let d = Math.min(t + b, v[i]), f = Math.min(o + x, v[a]);
			return _._readRasters(c, {
				window: [
					o,
					t,
					f,
					d
				],
				width: f - o,
				height: d - t,
				signal: n
			});
		}, { signal: c }))), E = new T[0].data.constructor((f - d) * S * C);
		return T.forEach((e, t) => {
			let { z: n, tileY: r, tileX: i } = w[t], a = Math.max(p, r), o = Math.min(m, r + e.height), s = Math.max(h, i), c = Math.min(g, i + e.width);
			for (let t = a; t < o; t++) {
				let a = (t - r) * e.width + (s - i);
				E.set(e.data.subarray(a, a + c - s), ((n - d) * S + (t - p)) * C + (s - h));
			}
		}), {
			data: E,
			stride: [
				S * C,
				C,
				1
			]
		};
	}
	return s.chunkKeys = (e, t) => o(e, t).map(({ key: e }) => e), s;
}
var Se = {
	"ome-zarr": ye,
	"ome-tiff": xe
};
async function Ce(e) {
	let t = Se[e?.getType()];
	if (!t) throw Error("Invalid imageWrapper or not an OME-Zarr or OME-TIFF image");
	if (e.isInterleaved()) throw Error("Interleaved (RGB) images are not supported in the 3D view");
	let n = await e.getResolutionLevels(), { labels: r, dtype: i } = n[0];
	return {
		labels: r,
		dtype: i,
		arrays: n,
		createRegionReader: t
	};
}
var we = {
	u: "uint",
	i: "int",
	f: "float"
}, U = 256, W = {
	nanometer: "nm",
	micrometer: "µm",
	millimeter: "mm",
	centimeter: "cm",
	meter: "m"
};
function Te(e) {
	return e ? W[String(e).toLowerCase()] ?? String(e) : "";
}
function Ee(e) {
	let t = String(e).toLowerCase(), [, n, r] = t.match(/^[<>|=]?([uif])(\d+)$/) ?? [];
	return n ? `${we[n]}${Number(r) * 8}` : t;
}
function G(e, t) {
	let n = e.map((e) => Math.min(z, e)), r = n.map((n, r) => Math.min(Math.ceil(n / t[r]) * t[r], e[r])), i = (e) => e.reduce((e, t) => e * t, 1);
	return i(r) / i(n);
}
function K({ sourceArrays: e, dtype: t, labels: n, levels: r, firstSource: i, maxShape: a = [
	Infinity,
	Infinity,
	Infinity
], spacing: o, spacingUnit: s }) {
	let c = (e) => [
		"z",
		"y",
		"x"
	].map((t) => n.includes(t) ? e[n.indexOf(t)] : 1), [l] = e, u = n.includes("c") ? l.shape[n.indexOf("c")] : 1, d = E(t);
	return {
		dtype: Ee(t),
		channelCount: u,
		spacing: o,
		spacingUnit: Te(s),
		firstSource: i,
		maxShape: a,
		sourceLevels: e.map((e, t) => {
			let n = c(e.shape), r = c(e.chunks), o = n.reduce((e, t) => e * t, 1) * d;
			return {
				shape: n,
				chunks: r,
				brickReadFactor: G(n, r),
				channelBytes: o,
				bytes: o * u,
				isRendered: t >= i,
				isOverMaxXY: n[1] > a[1] || n[2] > a[2],
				isOverMaxZ: n[0] > a[0]
			};
		}),
		renderLevels: r.map((e) => ({
			source: e.source + i,
			shape: e.dataShape,
			zFactor: e.zFactor,
			zMode: e.zMode,
			xyFactor: Math.max(e.yFactor ?? 1, e.xFactor ?? 1)
		}))
	};
}
function q([e, t, n]) {
	return `${n} × ${t} × ${e}`;
}
function De(e, t) {
	if (!e?.length) return null;
	let n = `channel ${e.join(", ")}`;
	return e.length === t && (n = t === 1 ? "the channel" : "any channel"), `No value range in the metadata for ${n}: stored over the range of its overview ± 100%`;
}
function Oe({ shape: e, chunks: t, brickReadFactor: n }) {
	let r = t.map((t, n) => Math.min(t, e[n])), i = r[0] < Math.min(z, e[0]), a = r.some((e) => e > U);
	return n <= 1 || !(i || a) ? null : `Slow loading: each brick downloads and decodes ${Math.round(n)}× the data it needs (chunks ${q(t)}); chunks with Z ≥ ${z} and X, Y, Z ≤ ${U}, or a lower LOD, load faster`;
}
var J = 64, Y = 64, ke = 4, X = J * Y * ke, Ae = J * z, je = Y * z, Me = ke * z, Ne = 10, Pe = 7, Fe = [
	10,
	10,
	12
].map((e) => 2 ** e), Ie = [
	4096,
	16384,
	16384
], Le = 6, Re = 32;
function ze(e) {
	return Math.ceil(Re * e / Le);
}
var Be = 40, Ve = X / 4;
function He(e) {
	return Math.min(Ve, Math.max(Be, e));
}
var Ue = 2, We = 256, Ge = 3, Ke = 80, qe = 512, Je = 3, Ye = 2, Z = {
	NOT_STARTED: "not_started",
	IN_PROGRESS: "in_progress",
	COMPLETE: "complete",
	FAILED: "failed"
};
function Q(e) {
	S(o.DEBUG) && console.warn(`%cDM: ${e}`, "background: blue; color: white; padding: 2px; border-radius: 3px;");
}
function Xe(e) {
	let t = Infinity, n = -Infinity;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		i < t && (t = i), i > n && (n = i);
	}
	return !Number.isFinite(t) || !Number.isFinite(n) ? [0, 1] : n > t ? [t, n] : [t, t + 1];
}
var Ze = 1, Qe = /* @__PURE__ */ new Map([
	[Int8Array, [-128, 127]],
	[Uint8Array, [0, 255]],
	[Int16Array, [-32768, 32767]],
	[Uint16Array, [0, 65535]],
	[Int32Array, [-2147483648, 2 ** 31 - 1]],
	[Uint32Array, [0, 2 ** 32 - 1]]
]);
function $e([e, t], n) {
	let r = (t - e) * Ze, [i, a] = Qe.get(n.constructor) ?? [-Infinity, Infinity];
	return [Math.max(i, e - r), Math.min(a, t + r)];
}
function et(e, t, n) {
	let r = new Uint8Array(e.length), i = n - t || 1;
	for (let a = 0; a < e.length; a++) r[a] = (Math.max(t, Math.min(n, e[a])) - t) * 255 / i | 0;
	return r;
}
function tt(e, t) {
	let n = 1, r = 1, i = 1, a = [];
	for (let t = e.length - 1; t > 0; t--) {
		let [o, s, c] = e[t], l = [
			Math.max(n, c),
			Math.max(r, s),
			Math.max(i, o)
		];
		a.push(l), n = l[0] + c, r = l[1] + s, i = l[2] + o;
	}
	a.push([
		0,
		0,
		i
	]), a.reverse();
	let [o, s, c] = e[0];
	return {
		anchors: a,
		xExtent: Math.max(n, c),
		yExtent: Math.max(r, s),
		zExtent: i,
		z0Extent: o,
		zTotal: i + t * o,
		lowestDataRes: e.length - 1
	};
}
function nt({ arrays: e, labels: t, spacing: n = [
	1,
	1,
	1
], mode: r, maxLevels: i, channelCount: a, max3DTextureSize: o = Infinity }) {
	let s = Fe.map((e) => Math.min(e, o)), c = n;
	for (let n = 0; n < e.length; n++) {
		let o = e.slice(n), l = o[0].shape[t.indexOf("z")], u = Math.max(1, Math.ceil(l / Ie[0])), d = he({
			arrays: o,
			labels: t,
			spacing: c,
			mode: r,
			maxLevels: i,
			minZFactor: u
		}), { xExtent: f, yExtent: p, zTotal: m } = tt(d.map((e) => e.shape.map((e) => Math.ceil(e / z))), a);
		if (d[0].dataShape.every((e, t) => e <= Ie[t]) && [
			f,
			p,
			m
		].every((e, t) => e <= s[t])) return {
			levels: d,
			arrays: o,
			spacing: [
				c[0] * u,
				c[1],
				c[2]
			],
			firstSource: n
		};
		let h = d.find((e) => e.source === 1);
		if (!h) break;
		c = c.map((e, t) => e * (t === 0 ? h.ratio[0] * u / h.zFactor : h.ratio[t]));
	}
	throw Error(`Even the coarsest level is larger than ${Ie[2]} x ${Ie[1]} voxels in XY or needs a page table larger than ${s.join(" x ")} bricks`);
}
function rt(e, t) {
	C.debug("_initMRMCPT", e, t);
	let n = {
		channelOffsets: [
			[
				0,
				0,
				1
			],
			[
				0,
				1,
				0
			],
			[
				0,
				1,
				1
			],
			[
				1,
				0,
				0
			],
			[
				1,
				0,
				1
			],
			[
				1,
				1,
				0
			],
			[
				1,
				1,
				1
			]
		],
		anchors: [],
		offsets: [],
		xExtent: 0,
		yExtent: 0,
		zExtent: 0,
		z0Extent: 0,
		zTotal: 0
	};
	Object.assign(n, tt(e, t));
	let r = new Uint8Array(Ae * je * Me);
	r.fill(0);
	let i = new Uint32Array(n.xExtent * n.yExtent * n.zTotal);
	i.fill(0);
	let a = new le(r, Ae, je, Me);
	a.format = ue, a.type = te, a.internalFormat = "R8", a.minFilter = ne, a.magFilter = ne, a.generateMipmaps = !1, a.needsUpdate = !0;
	let o = new le(i, n.xExtent, n.yExtent, n.zTotal);
	return o.format = k, o.type = j, o.internalFormat = "R32UI", o.minFilter = M, o.magFilter = M, o.generateMipmaps = !1, o.needsUpdate = !0, C.debug("_initMRMCPT", n, o, a), {
		PT: n,
		ptTHREE: o,
		bcTHREE: a
	};
}
var it = (e) => Math.max(0, Math.min(127, e)), at = (e) => it(Math.floor(e * 127 / 255)), ot = (e) => it(Math.ceil(e * 127 / 255));
function st(e, t, n, r, i) {
	return (-1073741824 | at(e) << 23 | ot(t) << 16 | (n & 63) << 10 | (r & 63) << 4 | i & 15) >>> 0;
}
function ct(e, t, n, r, i, a) {
	if (t === 0) return {
		x: n,
		y: r,
		z: a.zExtent + a.z0Extent * e + i
	};
	let o = a.anchors[t], s = a.channelOffsets[e];
	return {
		x: o[0] * s[0] + n,
		y: o[1] * s[1] + r,
		z: o[2] * s[2] + i
	};
}
function lt(e, t, n, r) {
	let { PT_zExtent: i, PT_z0Extent: a, PT_anchors: o } = r, s = -1, c = -1, l = -1, u = -1, d = -1;
	if (n >= i) c = 0, l = e, u = t, d = (n - i) % a, s = Math.floor((n - i) / a);
	else for (let r = 1; r < o.length; r++) if (!(e < o[r][0] && t < o[r][1] && n < o[r][2])) {
		c = r;
		let i = [
			0,
			0,
			0
		];
		e >= o[r][0] && (i[0] = 1), t >= o[r][1] && (i[1] = 1), n >= o[r][2] && (i[2] = 1);
		let a = i[0] << 2 | i[1] << 1 | i[2];
		s = Math.max(1, Math.min(7, a)) - 1;
		let f = i.map((e, t) => e * o[r][t]);
		l = e - f[0], u = t - f[1], d = n - f[2];
		break;
	}
	return {
		channel: s,
		resolution: c,
		x: l,
		y: u,
		z: d
	};
}
var ut = .25, dt = 512 * 1024;
function ft(e, t) {
	return Math.max(1, Math.ceil(Math.sqrt(e * t / dt)));
}
function pt(e, t, n) {
	let r = Math.floor(e.length / 4);
	if (!(Number.isInteger(t) && t > 0)) {
		for (let e = 0; e < r; e += 1) n(e * 4);
		return;
	}
	let i = Math.ceil(r / t), a = ft(t, i);
	for (let e = 0; e < i; e += a) for (let i = 0; i < t; i += a) {
		let a = e * t + i;
		a < r && n(a * 4, i, e);
	}
}
function mt(e, t) {
	let n = !1;
	return pt(e, t, (t) => {
		(e[t] | e[t + 1] | e[t + 2] | e[t + 3]) !== 0 && (n = !0);
	}), n;
}
function ht(e, t, n) {
	let r = /* @__PURE__ */ new Map(), { width: i, height: a, sigmaNormalized: o } = n, s = Number.isInteger(i) && Number.isInteger(a) && i > 0 && a > 0 && typeof o == "number";
	s || C.warn("_requestBufferToRequestObjects: proceeding without weighting"), pt(e, i, (t, n, c) => {
		let l = e[t], u = e[t + 1], d = e[t + 2], f = e[t + 3];
		if ((l | u | d | f) === 0) return;
		let p = (l << 24 | u << 16 | d << 8 | f) >>> 0, m = 1;
		if (s) {
			let e = n - i / 2, t = c - a / 2, r = Math.sqrt(e * e / (i * i) + t * t / (a * a)) / o;
			m = Math.exp(-.5 * r * r);
		}
		r.set(p, (r.get(p) || 0) + m);
	});
	let c = Array.from(r.entries()).toSorted((e, t) => t[1] - e[1]), l = ([e]) => ({
		x: e >> 22 & 1023,
		y: e >> 12 & 1023,
		z: e & 4095
	});
	return {
		requests: c.slice(0, t).map(l),
		remaining: c.slice(t).map(l),
		origRequestCount: r.size
	};
}
function gt({ x: e, y: t, z: n }) {
	return `${e},${t},${n}`;
}
function _t(e, t, { maxBricks: n = qe, maxChunkReads: r = Ke } = {}) {
	let i = null;
	for (let a = e.length - 2; a >= 0; a--) {
		let [o, s, c] = e[a];
		if (o * s * c > n) break;
		let l = /* @__PURE__ */ new Set();
		for (let e = 0; e < o; e++) for (let n = 0; n < s; n++) for (let r = 0; r < c; r++) t(a, r, n, e).forEach((e) => l.add(e));
		if (l.size > r) break;
		i = a;
	}
	return i;
}
function vt(e, t) {
	let n = /* @__PURE__ */ new Map();
	return e.forEach((e, r) => {
		let i = t(e)?.[0] ?? `#${r}`;
		n.has(i) || n.set(i, []), n.get(i).push(e);
	}), Array.from(n.values()).flat();
}
var yt = class {
	constructor(e) {
		Q("CLASS INITIALIZING"), C.debug("VolumeDataManager constructor", {
			glParam: e,
			glParamContext: e.getContext?.()
		});
		let t = e.getContext?.() || e, n = e;
		t.domElement && t.getContext || t.isWebGLRenderer ? this.gl = t.getContext() : this.gl = t, this.renderer = n, (!this.gl || typeof this.gl.getParameter != "function") && (C.debug("Unable to get WebGL context, using mock context"), this.gl = {
			getParameter: (e) => ({
				MAX_TEXTURE_SIZE: 4096,
				MAX_3D_TEXTURE_SIZE: 256,
				MAX_RENDERBUFFER_SIZE: 4096,
				MAX_UNIFORM_BUFFER_BINDINGS: 16
			})[e] || 0,
			isContextLost: () => !1,
			MAX_TEXTURE_SIZE: "MAX_TEXTURE_SIZE",
			MAX_3D_TEXTURE_SIZE: "MAX_3D_TEXTURE_SIZE",
			MAX_RENDERBUFFER_SIZE: "MAX_RENDERBUFFER_SIZE",
			MAX_UNIFORM_BUFFER_BINDINGS: "MAX_UNIFORM_BUFFER_BINDINGS"
		}), this._originalGlParam = e, this._isContextLost = !1, this._contextRestoredCallbacks = [], this.gl && this.gl.canvas && (this.gl.canvas.addEventListener("webglcontextlost", this._handleContextLost.bind(this)), this.gl.canvas.addEventListener("webglcontextrestored", this._handleContextRestored.bind(this))), C.debug("GL CONSTANTS"), C.debug(this.gl), C.debug(this.gl.TEXTURE0), C.debug(this.gl.textures), C.debug("RENDERER"), C.debug(this.renderer), this.deviceLimits = {
			maxTextureSize: this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE),
			max3DTextureSize: this.gl.getParameter(this.gl.MAX_3D_TEXTURE_SIZE),
			maxRenderbufferSize: this.gl.getParameter(this.gl.MAX_RENDERBUFFER_SIZE),
			maxUniformBufferBindings: this.gl.getParameter(this.gl.MAX_UNIFORM_BUFFER_BINDINGS)
		}, this.zarrStore = {
			resolutions: null,
			chunkSize: [],
			shapes: [],
			arrays: [],
			dtype: "",
			physicalSizeTotal: [],
			physicalSizeVoxel: [],
			brickLayout: [],
			channelCount: 1,
			scales: [],
			lowestDataRes: 0
		}, this.channelWindows = [], this.ptTHREE = null, this.bcTHREE = null, this.channels = {
			maxChannels: 7,
			zarrMappings: [],
			colorMappings: [],
			downsampleMin: [],
			downsampleMax: []
		}, this.PT = {
			channelOffsets: [
				[
					0,
					0,
					1
				],
				[
					0,
					1,
					0
				],
				[
					0,
					1,
					1
				],
				[
					1,
					0,
					0
				],
				[
					1,
					0,
					1
				],
				[
					1,
					1,
					0
				],
				[
					1,
					1,
					1
				]
			],
			anchors: [],
			offsets: [],
			xExtent: 0,
			yExtent: 0,
			zExtent: 0,
			z0Extent: 0,
			zTotal: 0
		}, this.bricksEverLoaded = /* @__PURE__ */ new Set(), this.uploadCount = 0, this.isBusy = !1, this.BCTimeStamps = Array(X).fill(0), this.BCMinMax = Array(X).fill([0, 0]), this.BCFull = !1, this.BCUnusedIndex = 0, this.bc2pt = Array(X).fill(null), this.overviewBricks = /* @__PURE__ */ new Map(), this.overviewAttempts = /* @__PURE__ */ new Map(), this.warmUpLevel = void 0, this.warmedUpSlots = /* @__PURE__ */ new Set(), this.LRUStack = [], this.triggerUsage = !0, this.triggerRequest = !1, this.timeStamp = 0, this.k = He(Le), this.noNewRequests = !1, this.manuallyStopped = !1, this.needsBailout = !1, this.initStatus = Z.NOT_STARTED, this.initError = null, this._lastChannelConfig = null, this.currentRequestCount = 0, this.totalBricksRequested = 0, this.brickQueue = [], this.brickLoads = /* @__PURE__ */ new Map(), this._onBailout = null, this.batchCount = 0, this.maxConcurrentBrickRequests = Le, this.isProgressiveLoadingEnabled = !1, this.progressiveLevel = null, this.emptyProgressiveReads = 0, this.brickFailures = /* @__PURE__ */ new Map(), this.volumeInfo = null, Q("VolumeDataManager constructor complete");
	}
	getLoadingProgress() {
		let e = this.bricksEverLoaded.size, t = !this.noNewRequests && this.currentRequestCount > 0, n = this.totalBricksRequested > 0 ? (this.totalBricksRequested - this.currentRequestCount) / this.totalBricksRequested * 100 : 0;
		return {
			bricksLoaded: e,
			currentRequestCount: this.currentRequestCount,
			totalBricksRequested: this.totalBricksRequested,
			isLoading: t,
			percentage: n,
			noNewRequests: this.noNewRequests,
			isManuallyStopped: this.manuallyStopped === !0
		};
	}
	getLoadedBytes() {
		return this.brickSource?.cache?.stats().loadedBytes ?? 0;
	}
	getQueueStatus() {
		if (this.initStatus !== Z.COMPLETE) return null;
		let e = {
			PT_zExtent: this.PT.zExtent,
			PT_z0Extent: this.PT.z0Extent,
			PT_anchors: this.PT.anchors
		}, t = Array(this.zarrStore.resolutions).fill(0), n = Array.from(this.brickLoads.values(), ({ ptCoord: e }) => e);
		return [...this.brickQueue, ...n].forEach(({ x: n, y: r, z: i }) => {
			t[lt(n, r, i, e).resolution] += 1;
		}), { queuedByLevel: t };
	}
	stopLoading() {
		C.debug("Manually stopping data loading"), this.noNewRequests = !0, this.manuallyStopped = !0, this.requestBailout(), this._abortBrickLoads(() => !0, "Brick load aborted: loading was stopped"), this.currentRequestCount = 0, this.totalBricksRequested = 0;
	}
	setMaxConcurrentBrickRequests(e) {
		let t = e;
		e == null ? t = Le : e === Infinity || Number.isInteger(e) && e > 0 || (C.warn(`Expected a positive integer or Infinity for the maximum number of concurrent brick requests, got ${e}; using ${Le}`), t = Le), this.maxConcurrentBrickRequests = t, this.k = He(t);
	}
	requestBailout() {
		this.needsBailout = !0, this._onBailout?.();
	}
	_abortBrickLoads(t, n) {
		this.brickLoads.forEach((r) => {
			if (r.isAbortable && t(r)) {
				C.debug("aborting brick load", r.ptCoord, n);
				let { x: t, y: i, z: a } = r.ptCoord;
				r.controller.abort(e(`${n} (page table ${t},${i},${a})`));
			}
		});
	}
	setProgressiveLoading(e) {
		let t = this.isProgressiveLoadingEnabled !== (e === !0);
		this.isProgressiveLoadingEnabled = e === !0, t && this.resetProgressiveLevel();
	}
	resetProgressiveLevel() {
		this.progressiveLevel = null, this.emptyProgressiveReads = 0;
	}
	getMinRequestLevel() {
		return !this.isProgressiveLoadingEnabled || !this.zarrStore.resolutions ? 0 : this.progressiveLevel ?? this.zarrStore.resolutions - 1;
	}
	_advanceProgressiveLevel(e) {
		let t = this.getMinRequestLevel();
		if (!this.isProgressiveLoadingEnabled || t === 0) return !1;
		let n = {
			PT_zExtent: this.PT.zExtent,
			PT_z0Extent: this.PT.z0Extent,
			PT_anchors: this.PT.anchors
		}, r = ({ x: e, y: t, z: r }) => lt(e, t, r, n).resolution, i = e.some((e) => (this.brickFailures.get(gt(e)) ?? 0) < Je) || Array.from(this.brickLoads.values()).some(({ ptCoord: e }) => r(e) >= t);
		return this.emptyProgressiveReads = i ? 0 : this.emptyProgressiveReads + 1, this.emptyProgressiveReads >= Ye && (this.progressiveLevel = t - 1, this.emptyProgressiveReads = 0, C.debug("progressive loading: requesting bricks down to level", this.progressiveLevel)), !0;
	}
	_abortUnrequestedBrickLoads(e) {
		let t = new Set(e.map(gt));
		this._abortBrickLoads((e) => t.has(gt(e.ptCoord)) ? (e.missedRequests = 0, !1) : (e.missedRequests += 1, e.missedRequests >= Ue), "Brick load aborted: the view no longer requests this brick");
	}
	restartLoading() {
		C.debug("Manually restarting data loading"), this.noNewRequests = !1, this.manuallyStopped = !1, this.needsBailout = !1, this.triggerUsage = !0, this.currentRequestCount = 0, this.totalBricksRequested = 0;
	}
	_handleContextLost(e) {
		Q("CONTEXT LOST"), C.warn("WebGL context lost, preventing default and setting flag"), e.preventDefault(), this._isContextLost = !0, this.channels && this.channels.zarrMappings && (this._lastChannelConfig = {
			zarrMappings: [...this.channels.zarrMappings],
			colorMappings: [...this.channels.colorMappings],
			downsampleMin: [...this.channels.downsampleMin],
			downsampleMax: [...this.channels.downsampleMax]
		});
	}
	_handleContextRestored(e) {
		if (Q("CONTEXT RESTORED"), C.warn("WebGL context restored, reinitializing textures"), this._isContextLost = !1, this._originalGlParam && this._originalGlParam.getContext && (this.gl = this._originalGlParam.getContext()), this._lastChannelConfig && (this.channels.zarrMappings = [...this._lastChannelConfig.zarrMappings], this.channels.colorMappings = [...this._lastChannelConfig.colorMappings], this.channels.downsampleMin = [...this._lastChannelConfig.downsampleMin], this.channels.downsampleMax = [...this._lastChannelConfig.downsampleMax], C.debug("Restored channel configuration after context loss")), this.PT && this.zarrStore && this.zarrStore.brickLayout) try {
			this.initMRMCPT(), C.debug("Successfully reinitialized MRMCPT after context restoration");
		} catch (e) {
			C.error("Failed to reinitialize MRMCPT after context restoration:", e);
		}
		this._contextRestoredCallbacks.forEach((e) => {
			try {
				e();
			} catch (e) {
				C.error("Error in context restored callback:", e);
			}
		});
	}
	isContextLost() {
		return this._isContextLost ? !0 : this.gl && typeof this.gl.isContextLost == "function" ? this.gl.isContextLost() : !1;
	}
	onContextRestored(e) {
		typeof e == "function" && this._contextRestoredCallbacks.push(e);
	}
	initImages(e, t) {
		Q("INIT IMAGES"), this.images = e, this.imageLayerScopes = t;
	}
	async init(e, t = {}) {
		if (Q("INIT()"), this.initStatus !== Z.NOT_STARTED) return C.debug("VolumeDataManager init() was called more than once!"), this.initStatus === Z.COMPLETE ? {
			success: !0,
			deviceLimits: this.deviceLimits,
			zarrStore: this.zarrStore,
			physicalSizeTotal: this.zarrStore.physicalSizeTotal,
			physicalSizeVoxel: this.zarrStore.physicalSizeVoxel,
			error: null
		} : this.initStatus === Z.FAILED ? {
			success: !1,
			error: this.initError || "Unknown initialization error"
		} : {
			success: !1,
			pending: !0,
			error: "Initialization in progress"
		};
		this.initStatus = Z.IN_PROGRESS, Q("INIT() IN PROGRESS");
		try {
			let n = this.images?.[this.imageLayerScopes?.[0]]?.image?.instance, { labels: r, arrays: i, dtype: a, createRegionReader: o } = await Ce(n);
			if (i.length > 0) {
				let s = (e) => r.includes(e) ? i[0].shape[r.indexOf(e)] : 1, c = n.getVoxelSpacing(), { levels: l, arrays: u, spacing: d, firstSource: f } = nt({
					arrays: i,
					labels: r,
					spacing: c,
					mode: t.zReduction,
					maxLevels: Ne,
					channelCount: Math.min(s("c"), Pe),
					max3DTextureSize: this.deviceLimits?.max3DTextureSize || Infinity
				});
				f > 0 && C.warn(`Volume too large for the page table: rendering from source level ${f}, skipping the ${f} finest`), this.volumeInfo = K({
					sourceArrays: i,
					dtype: a,
					labels: r,
					levels: l,
					firstSource: f,
					maxShape: Ie,
					spacing: c,
					spacingUnit: n.getSpatialUnit()
				});
				let p = u[0];
				C.debug("volume levels [source, zFactor, zMode, shape ZYX]", l.map((e) => [
					e.source,
					e.zFactor,
					e.zMode,
					e.shape
				]));
				let m = E(a);
				C.debug("volume levels: MiB decoded per brick", l.map((e) => V(e, u[e.source], r, m) / 2 ** 20));
				let h = (e) => r.includes(e) ? p.shape[r.indexOf(e)] : 1, g = l.map((e) => [
					h("t"),
					h("c"),
					...e.shape
				]);
				this.zarrStore = {
					resolutions: l.length,
					levels: l,
					chunkSize: p.chunks,
					shapes: g,
					arrays: u,
					dtype: a,
					physicalSizeTotal: l[0].shape.map((e, t) => e * d[t]),
					physicalSizeVoxel: d,
					brickLayout: l.map((e) => e.shape.map((e) => Math.ceil(e / z))),
					channelCount: g[0][1],
					scales: l.map((e) => [...e.ratio].reverse()),
					finestLevel: 0
				}, this.brickSource = be({
					arrays: u,
					levels: l,
					labels: r,
					createRegionReader: o
				}), ["mean", "max"].includes(t.zReduction) && (this.warmUpLevel = null), this.channels.colorMappings = Array(Math.min(this.zarrStore.channelCount, 7)).fill(-1), this.channels.zarrMappings = Array(Math.min(this.zarrStore.channelCount, 7)).fill(void 0), this.channels.downsampleMin = Array(Math.min(this.zarrStore.channelCount, 7)).fill(void 0), this.channels.downsampleMax = Array(Math.min(this.zarrStore.channelCount, 7)).fill(void 0), C.debug("config", e), this.channelWindows = await n.getChannelWindows(), C.debug("channelWindows", this.channelWindows), this.volumeInfo.channelsWithoutRange = this.volumeInfo.dtype === "uint8" ? [] : Array.from({ length: this.volumeInfo.channelCount }, (e, t) => t).filter((e) => !this._getStorageRange(e)), Object.keys(e).forEach((t, n) => {
					let r = e[t].spatialTargetC;
					this.channels.zarrMappings[n] = r, this.channels.colorMappings[n] = n, [this.channels.downsampleMin[n], this.channels.downsampleMax[n]] = this._getStorageRange(r) ?? [];
				}), C.debug("zarrMappings after init", this.channels.zarrMappings), C.debug("colorMappings after init", this.channels.colorMappings), C.debug("downsampleMin after init", this.channels.downsampleMin), C.debug("downsampleMax after init", this.channels.downsampleMax), this.initMRMCPT();
			}
			return this.initStatus = Z.COMPLETE, Q("INIT() COMPLETE"), {
				success: !0,
				deviceLimits: this.deviceLimits,
				zarrStore: this.zarrStore,
				physicalSizeTotal: this.zarrStore.physicalSizeTotal,
				physicalSizeVoxel: this.zarrStore.physicalSizeVoxel,
				error: null
			};
		} catch (e) {
			return Q("INIT() FAILED"), C.error("Error initializing VolumeDataManager:", e), this.initStatus = Z.FAILED, this.initError = e.message || "Unknown error", {
				success: !1,
				error: this.initError
			};
		}
	}
	_getStorageRange(e) {
		return this.channelWindows?.[e];
	}
	getStorageRanges() {
		let e = Ee(this.zarrStore.dtype) === "uint8";
		return this.channels.colorMappings.map((t) => {
			if (t < 0) return null;
			if (e) return [0, 255];
			let n = this.channels.downsampleMin[t], r = this.channels.downsampleMax[t];
			return n === void 0 ? null : [n, r];
		});
	}
	initMRMCPT() {
		Q("initMRMCPT");
		let { PT: e, ptTHREE: t, bcTHREE: n } = rt(this.zarrStore.brickLayout, this.channels.zarrMappings.length);
		this.PT = e, this.ptTHREE = t, this.bcTHREE = n, Q("initMRMCPT() COMPLETE");
	}
	async initTexture() {
		this.isBusy ||= (Q("initTexture - loading the overview brick of each channel"), this.isBusy = !0, await this._loadOverviews(), await this._loadWarmUps(), !1);
	}
	_warmUpRequests(e) {
		let { brickLayout: t } = this.zarrStore;
		if (this.warmUpLevel === void 0) {
			let n = this.channels.zarrMappings[e[0]];
			this.warmUpLevel = _t(t, (e, t, r, i) => this.brickSource.brickChunkKeys({
				level: e,
				t: 0,
				c: n,
				bx: t,
				by: r,
				bz: i
			})), C.debug("warm-up level", this.warmUpLevel);
		}
		if (this.warmUpLevel === null) return [];
		let [n, r, i] = t[this.warmUpLevel];
		return e.flatMap((e) => {
			let t = [];
			for (let a = 0; a < n; a++) for (let n = 0; n < r; n++) for (let r = 0; r < i; r++) t.push(ct(e, this.warmUpLevel, r, n, a, this.PT));
			return t;
		});
	}
	async _loadWarmUps() {
		if (!this.brickSource?.brickChunkKeys) return !1;
		let e = this.channels.zarrMappings.map((e, t) => e === void 0 || e === -1 ? null : t).filter((e) => e !== null && !this.warmedUpSlots.has(e));
		if (e.length === 0) return !1;
		e.forEach((e) => this.warmedUpSlots.add(e));
		let t = this._warmUpRequests(e);
		return t.length === 0 ? !1 : (Q(`loading ${t.length} bricks of warm-up level ${this.warmUpLevel}`), await this.handleBrickRequests(t, { canBailOut: !1 }), !0);
	}
	_overviewRequests() {
		let e = this.zarrStore.brickLayout.length - 1, [t, n, r] = this.zarrStore.brickLayout[e], i = ({ x: e, y: t, z: n }) => `${e},${t},${n}`;
		return this.channels.zarrMappings.flatMap((a, o) => {
			let s = this.overviewBricks.get(o) ?? [];
			if (a === void 0 || s.length >= t * n * r || (this.overviewAttempts.get(o) ?? 0) >= Ge) return [];
			let c = new Set(s.map((e) => this.bc2pt[e]).filter(Boolean).map(i)), l = [];
			for (let a = 0; a < t; a++) for (let t = 0; t < n; t++) for (let n = 0; n < r; n++) {
				let r = ct(o, e, n, t, a, this.PT);
				c.has(i(r)) || l.push(r);
			}
			return l;
		});
	}
	async _loadOverviews() {
		let e = this._overviewRequests();
		if (e.length === 0) return !1;
		let t = {
			PT_zExtent: this.PT.zExtent,
			PT_z0Extent: this.PT.z0Extent,
			PT_anchors: this.PT.anchors
		}, n = ({ x: e, y: n, z: r }) => lt(e, n, r, t).channel, r = ({ x: e, y: t, z: n }) => `${e},${t},${n}`;
		new Set(e.map(n)).forEach((e) => {
			this.overviewBricks.has(e) || this.overviewBricks.set(e, []), this.overviewAttempts.set(e, (this.overviewAttempts.get(e) ?? 0) + 1);
		});
		let i = /* @__PURE__ */ new Map();
		this.bc2pt.forEach((e, t) => {
			e && i.set(r(e), t);
		});
		let a = e.filter((e) => {
			let t = i.get(r(e));
			return t === void 0 ? !0 : (this.overviewBricks.get(n(e)).push(t), !1);
		});
		return (await this.handleBrickRequests(a, { canBailOut: !1 })).forEach(({ ptCoord: e, bcIndex: t }) => {
			this.overviewBricks.get(n(e))?.push(t);
		}), !0;
	}
	updateChannels(e) {
		if (Q("updateChannels"), C.debug("channelProps", e), C.debug("this.channels.zarrMappings", this.channels.zarrMappings), C.debug("this.channels.colorMappings", this.channels.colorMappings), C.debug("this.channels.downsampleMin", this.channels.downsampleMin), C.debug("this.channels.downsampleMax", this.channels.downsampleMax), this.channels.zarrMappings.length === 0) {
			C.debug("channels not initialized yet");
			return;
		}
		let t = Object.values(e).map((e) => e.spatialTargetC).filter((e) => e !== void 0), n = this.channels.zarrMappings.filter((e) => e !== void 0), r = [...new Set(t)].sort((e, t) => e - t), i = [...new Set(n)].sort((e, t) => e - t);
		r.length === i.length && r.every((e, t) => e === i[t]) && C.debug("Channel mappings unchanged, skipping update"), C.debug("Channel mappings changed:", {
			current: i,
			requested: r
		}), Object.entries(e).forEach(([e, n]) => {
			let r = n.spatialTargetC;
			C.debug(`UI channel "${e}" wants zarr channel ${r}`);
			let i = this.channels.zarrMappings.indexOf(r);
			if (i === -1) {
				let e = this.channels.zarrMappings.findIndex((e) => e === void 0);
				if (e !== -1) this.channels.zarrMappings[e] = r, C.debug("channelData", n), C.debug("channelWindows", this.channelWindows), C.debug("targetZarrChannel", r), [this.channels.downsampleMin[e], this.channels.downsampleMax[e]] = this._getStorageRange(r) ?? [], C.debug(`Mapped zarr channel ${r} to slot ${e}`), C.debug("channels", this.channels);
				else {
					C.debug("No free slots found, looking for unused mapped channels");
					let e = this.channels.zarrMappings.filter((e) => e !== void 0), n = t, i = e.filter((e) => !n.includes(e));
					if (C.debug("Currently mapped:", e), C.debug("Still requested:", n), C.debug("Unused mapped channels:", i), i.length > 0) {
						let e = this.channels.zarrMappings.findIndex((e) => i.includes(e));
						if (e !== -1) {
							let t = this.channels.zarrMappings[e];
							this._purgeChannel(e), this.channels.zarrMappings[e] = r, [this.channels.downsampleMin[e], this.channels.downsampleMax[e]] = this._getStorageRange(r) ?? [], C.debug(`Reused slot ${e}: ${t} -> ${r}`);
						} else C.error("Could not find slot to reuse - this should not happen");
					} else C.error("All slots are full and all mapped channels are still in use");
				}
			} else C.debug(`Zarr channel ${r} already mapped to slot ${i}`);
		});
		let a = Object.values(e).map((e) => {
			let t = this.channels.zarrMappings.indexOf(e.spatialTargetC);
			return t === -1 ? -1 : t;
		});
		for (; a.length < 7;) a.push(-1);
		C.debug("newColorMappings", a), this.channels.colorMappings = a, this._overviewRequests().length > 0 && !this.manuallyStopped && (this.noNewRequests = !1, this.isBusy && this.requestBailout(), this._abortBrickLoads(() => !0, "Brick load aborted: a new channel loads its overview first")), C.debug("updatedChannels", this.channels), this._lastChannelConfig = {
			zarrMappings: [...this.channels.zarrMappings],
			colorMappings: [...this.channels.colorMappings],
			downsampleMin: [...this.channels.downsampleMin],
			downsampleMax: [...this.channels.downsampleMax]
		};
	}
	getPhysicalDimensionsXYZ() {
		C.debug("getPhysicalDimensionsXYZ"), C.debug("this.zarrStore.physicalSizeTotal", this.zarrStore.physicalSizeTotal);
		let e = [
			this.zarrStore.physicalSizeTotal[2],
			this.zarrStore.physicalSizeTotal[1],
			this.zarrStore.physicalSizeTotal[0]
		];
		return C.debug("out", e), e;
	}
	getMaxResolutionXYZ() {
		C.debug("getMaxResolutionXYZ"), C.debug("this.zarrStore.shapes", this.zarrStore.shapes);
		let e = [
			this.zarrStore.shapes[0][4],
			this.zarrStore.shapes[0][3],
			this.zarrStore.shapes[0][2]
		];
		return C.debug("out", e), e;
	}
	getOriginalScaleXYZ() {
		Q("getOriginalScaleXYZ"), C.debug("this.zarrStore.physicalSizeVoxel", this.zarrStore.physicalSizeVoxel);
		let e = [
			this.zarrStore.physicalSizeVoxel[2],
			this.zarrStore.physicalSizeVoxel[1],
			this.zarrStore.physicalSizeVoxel[0]
		];
		return C.debug("out", e), e;
	}
	getNormalizedScaleXYZ() {
		C.debug("getNormalizedScaleXYZ");
		let e = [
			1,
			this.zarrStore.physicalSizeVoxel[1] / this.zarrStore.physicalSizeVoxel[2],
			this.zarrStore.physicalSizeVoxel[0] / this.zarrStore.physicalSizeVoxel[0]
		];
		return C.debug("out", e), e;
	}
	getBoxDimensionsXYZ() {
		C.debug("getBoxDimensionsXYZ"), C.debug("this.zarrStore.shapes", this.zarrStore.shapes);
		let e = [
			1,
			this.zarrStore.shapes[0][3] / this.zarrStore.shapes[0][4],
			this.zarrStore.shapes[0][2] / this.zarrStore.shapes[0][4]
		];
		return C.debug("out", e), e;
	}
	async loadZarrChunk(e = 0, t = 0, n, r, i, a) {
		if (!this.brickSource) throw Error("Zarr store not initialized");
		let { data: o } = await this.brickSource.readBrick({
			level: a,
			t: e,
			c: t,
			bx: i,
			by: r,
			bz: n
		});
		return o;
	}
	async processRequestData(e, t) {
		if (this.initStatus !== Z.COMPLETE) {
			C.debug("processRequestData: not yet initialized, skipping");
			return;
		}
		if (this.isBusy) {
			C.debug("processRequestData: already busy, skipping");
			return;
		}
		if (this.noNewRequests) {
			C.debug("processRequestData: loading stopped by user, skipping");
			return;
		}
		if (this.isContextLost()) {
			C.debug("processRequestData: WebGL context is lost, skipping");
			return;
		}
		if (this.isBusy = !0, this.triggerRequest = !1, await this._loadOverviews()) {
			await this._loadWarmUps(), this.triggerUsage = !0, this.isBusy = !1;
			return;
		}
		let { requests: n, remaining: r, origRequestCount: i } = ht(e, this.k, t), a = [...n, ...r], o = this._advanceProgressiveLevel(a);
		n.length === 0 && !o && (this.noNewRequests = !0);
		let s = n, c = r;
		this._abortUnrequestedBrickLoads(a);
		let l = [];
		for (let e = 0; e < c.length && l.length < We; e++) this._isRequestCached(c[e]) && l.push(c[e]);
		C.debug(`processRequestData: handling ${s.length} requests of ${i} and ${l.length} more from cached chunks`), await this.handleBrickRequests([...s, ...l]), this.triggerUsage = !0, this.isBusy = !1;
	}
	async processUsageData(e, { width: t } = {}) {
		if (this.isBusy) {
			C.debug("processUsageData: already busy, skipping"), this.requestBailout();
			return;
		}
		if (this.isContextLost()) {
			C.debug("processUsageData: WebGL context is lost, skipping");
			return;
		}
		this.isBusy = !0, this.triggerUsage = !1;
		let n = ++this.timeStamp, r = /* @__PURE__ */ new Set();
		pt(e, t, (t) => {
			let n = e[t], i = e[t + 1], a = e[t + 2];
			if ((n | i | a) === 0) return;
			let o = a * J * Y + i * J + n;
			o < this.BCTimeStamps.length && r.add(o);
		}), Array.from(r).forEach((e) => {
			this.BCTimeStamps[e] = n;
		}), this.BCFull && this._buildLRU(), this.triggerRequest = !0, this.isBusy = !1;
	}
	_evictBrick(e) {
		let t = this.bc2pt[e];
		if (!t) return;
		let [n, r] = this.BCMinMax[e] || [0, 0], i = (1073741824 | at(n) << 23 | ot(r) << 16) >>> 0;
		this._updatePTEntry(t.x, t.y, t.z, i), this.bc2pt[e] = null;
	}
	_purgeChannel(e) {
		if (C.debug("purging channel", e), C.debug("corresponding zarr channel", this.channels.zarrMappings[e]), !this.ptTHREE) {
			C.error("pagetable texture not initialized");
			return;
		}
		if (this.isContextLost()) {
			C.warn("WebGL context is lost, skipping channel purge");
			return;
		}
		this.overviewBricks.delete(e), this.overviewAttempts.delete(e), this.warmedUpSlots.delete(e), this.brickFailures.clear();
		let t = {
			PT_zExtent: this.PT.zExtent,
			PT_z0Extent: this.PT.z0Extent,
			PT_anchors: this.PT.anchors
		};
		this.bc2pt.forEach((n, r) => {
			n && lt(n.x, n.y, n.z, t).channel === e && (this.bc2pt[r] = null, this.BCTimeStamps[r] = 0);
		}), this.channels.downsampleMin[e] = void 0, this.channels.downsampleMax[e] = void 0, this.channels.zarrMappings[e] = void 0;
		let { gl: n } = this, r = this.renderer.properties.get(this.ptTHREE).__webglTexture;
		n.activeTexture(n.TEXTURE0), n.bindTexture(n.TEXTURE_3D, r);
		for (let t = 0; t < this.zarrStore.resolutions; t++) {
			let r = ct(e, t, 0, 0, 0, this.PT), [i, a, o] = this.zarrStore.brickLayout[t];
			n.texSubImage3D(n.TEXTURE_3D, 0, r.x, r.y, r.z, o, a, i, n.RED_INTEGER, n.UNSIGNED_INT, new Uint32Array(o * a * i));
		}
		n.bindTexture(n.TEXTURE_3D, null);
	}
	_updatePTEntry(e, t, n, r) {
		if (!this.ptTHREE) return;
		if (this.isContextLost()) {
			C.warn("WebGL context is lost, skipping PT entry update");
			return;
		}
		let { gl: i } = this, a = this.renderer.properties.get(this.ptTHREE).__webglTexture;
		i.activeTexture(i.TEXTURE0), i.bindTexture(i.TEXTURE_3D, a), i.texSubImage3D(i.TEXTURE_3D, 0, e, t, n, 1, 1, 1, i.RED_INTEGER, i.UNSIGNED_INT, new Uint32Array([r])), i.bindTexture(i.TEXTURE_3D, null);
	}
	_allocateBCSlots(e) {
		let t = [];
		if (e <= 0) return t;
		let n = J * Y * ke;
		if (!this.BCFull && this.BCUnusedIndex + e > n && (this.BCFull = !0, C.debug("BRICK CACHE FULL")), this.BCFull) this.LRUStack.length < e && this._buildLRU(e), t = this.LRUStack.splice(0, e).map((e) => {
			this._evictBrick(e);
			let t = Math.floor(e / (J * Y)), n = e - t * J * Y, r = Math.floor(n / J);
			return {
				bcIndex: e,
				x: n % J,
				y: r,
				z: t
			};
		});
		else {
			for (let r = 0; r < e; ++r) {
				let e = (this.BCUnusedIndex + r) % n, i = Math.floor(e / (J * Y)), a = e - i * J * Y, o = Math.floor(a / J), s = a % J;
				t.push({
					bcIndex: e,
					x: s,
					y: o,
					z: i
				});
			}
			this.BCUnusedIndex += e;
		}
		return t;
	}
	async _fetchBrick(e, { signal: t } = {}) {
		if (C.debug("fetching brick", e), this.isContextLost()) return C.warn("WebGL context is lost, skipping brick upload"), null;
		if (e.x >= this.PT.xExtent || e.y >= this.PT.yExtent || e.z >= this.PT.zTotal || e.x < 0 || e.y < 0 || e.z < 0) return C.error("this.PT", this.PT), C.error("ptCoord out of bounds", e), null;
		let { channel: n, resolution: r, x: i, y: a, z: o } = lt(e.x, e.y, e.z, {
			PT_zExtent: this.PT.zExtent,
			PT_z0Extent: this.PT.z0Extent,
			PT_anchors: this.PT.anchors
		});
		if (!this.channels || !this.channels.zarrMappings || this.channels.zarrMappings.length === 0) return C.error("Channel mappings not initialized, skipping brick upload"), null;
		if (n < 0 || n >= this.channels.zarrMappings.length) return C.error("Channel index out of bounds", {
			channel: n,
			mappingsLength: this.channels.zarrMappings.length
		}), null;
		let s = this.channels.zarrMappings[n];
		if (s === void 0 || s === -1) if (C.warn("zarrChannel is undefined or -1", {
			zarrChannel: s,
			channel: n,
			ptCoord: e,
			channelMappings: this.channels.zarrMappings,
			contextLost: this.isContextLost()
		}), this._lastChannelConfig && this._lastChannelConfig.zarrMappings[n] !== void 0) {
			C.warn("Attempting to use last known channel config"), this.channels.zarrMappings = [...this._lastChannelConfig.zarrMappings], this.channels.colorMappings = [...this._lastChannelConfig.colorMappings], this.channels.downsampleMin = [...this._lastChannelConfig.downsampleMin], this.channels.downsampleMax = [...this._lastChannelConfig.downsampleMax];
			let e = this.channels.zarrMappings[n];
			if (e !== void 0 && e !== -1) C.debug("Successfully restored channel mapping, continuing with upload");
			else return C.error("Could not restore valid channel mapping, aborting brick upload"), null;
		} else return C.error("No fallback channel config available, aborting brick upload"), null;
		C.debug("starting to load zarr chunk", {
			resolution: r,
			z: o,
			y: a,
			x: i,
			zarrChannel: s
		});
		let { data: c } = await this.brickSource.readBrick({
			level: r,
			t: 0,
			c: s,
			bx: i,
			by: a,
			bz: o
		}, { signal: t });
		if (C.debug("chunk", c), !(c instanceof Uint8Array)) {
			if (this.channels.downsampleMin[n] === void 0) {
				let e = r === this.zarrStore.resolutions - 1, t = this._getStorageRange(s) ?? (e ? $e(Xe(c), c) : null);
				if (!t) return C.debug("No storage range yet for channel slot; waiting for its overview", n), null;
				[this.channels.downsampleMin[n], this.channels.downsampleMax[n]] = t;
			}
			c = et(c, this.channels.downsampleMin[n], this.channels.downsampleMax[n]);
		}
		let l = 255, u = 0;
		for (let e = 0; e < c.length; ++e) {
			let t = c[e];
			t < l && (l = t), t > u && (u = t);
		}
		return {
			chunk: c,
			min: l,
			max: u,
			channel: n,
			zarrChannel: s
		};
	}
	_writeBrick(e, t, n) {
		if (this.isContextLost()) return C.warn("WebGL context is lost, skipping brick upload"), !1;
		let { chunk: r, channel: i } = n, { min: a, max: s } = n;
		if (this.channels.zarrMappings[i] !== n.zarrChannel) return !1;
		let { gl: c } = this, l = this.renderer.properties.get(this.bcTHREE).__webglTexture;
		c.activeTexture(c.TEXTURE2), c.bindTexture(c.TEXTURE_3D, l), c.pixelStorei(c.UNPACK_ALIGNMENT, 1), c.texSubImage3D(c.TEXTURE_3D, 0, t.x * z, t.y * z, t.z * z, z, z, z, c.RED, c.UNSIGNED_BYTE, r), c.pixelStorei(c.UNPACK_ALIGNMENT, 4), c.bindTexture(c.TEXTURE_3D, null);
		let u = S(o.DEBUG);
		if (u) {
			let e = c.getError();
			e !== c.NO_ERROR && C.error("WebGL error during brick upload:", e, r);
		}
		i >= this.channels.zarrMappings.length && (C.debug("channel is out of bounds", i), a = 255, s = 255);
		let d = st(a, s, t.x, t.y, t.z), f = this.renderer.properties.get(this.ptTHREE).__webglTexture;
		if (c.activeTexture(c.TEXTURE0), c.bindTexture(c.TEXTURE_3D, f), c.texSubImage3D(c.TEXTURE_3D, 0, e.x, e.y, e.z, 1, 1, 1, c.RED_INTEGER, c.UNSIGNED_INT, new Uint32Array([d])), c.bindTexture(c.TEXTURE_3D, null), u) {
			let e = c.getError();
			e !== c.NO_ERROR && C.error("WebGL error during pagetable upload:", e, r);
		}
		return this.BCTimeStamps[t.bcIndex] = this.timeStamp, this.BCMinMax[t.bcIndex] = [a, s], this.bc2pt[t.bcIndex] = e, this.uploadCount += 1, !0;
	}
	_requestChunkKeys(e) {
		let { channel: t, resolution: n, x: r, y: i, z: a } = lt(e.x, e.y, e.z, {
			PT_zExtent: this.PT.zExtent,
			PT_z0Extent: this.PT.z0Extent,
			PT_anchors: this.PT.anchors
		}), o = this.channels.zarrMappings[t];
		if (o === void 0 || o === -1 || !this.brickSource?.brickChunkKeys) return null;
		try {
			return this.brickSource.brickChunkKeys({
				level: n,
				t: 0,
				c: o,
				bx: r,
				by: i,
				bz: a
			});
		} catch {
			return null;
		}
	}
	_areChunksCached(e) {
		return e !== null && e.length > 0 && e.every((e) => this.brickSource.isChunkCached(e));
	}
	_isRequestCached(e) {
		return this._areChunksCached(this._requestChunkKeys(e));
	}
	_downloadingChunkKeys() {
		let e = /* @__PURE__ */ new Set();
		return this.brickLoads.forEach(({ chunkKeys: t }) => t?.forEach((t) => {
			this.brickSource.isChunkCached(t) || e.add(t);
		})), e;
	}
	_startBrickLoad(e, { isAbortable: t, chunkKeys: n = null }) {
		let r = gt(e), i = new AbortController(), a = {
			ptCoord: e,
			chunkKeys: n,
			controller: i,
			isAbortable: t,
			missedRequests: 0,
			batch: this.batchCount,
			result: void 0
		};
		return this.brickLoads.set(r, a), a.promise = (async () => {
			let t = null;
			try {
				let n = await this._fetchBrick(e, { signal: i.signal });
				if (n) {
					let [r] = this._allocateBCSlots(1);
					r && this._writeBrick(e, r, n) && (t = {
						ptCoord: e,
						bcIndex: r.bcIndex
					});
				}
			} catch (t) {
				i.signal.aborted || C.error("Failed to fetch brick", e, t);
			}
			if (this.brickLoads.get(r) === a && this.brickLoads.delete(r), a.batch === this.batchCount && (this.currentRequestCount = Math.max(0, this.currentRequestCount - 1)), i.signal.aborted) C.debug("brick load aborted", e);
			else {
				t ? this.brickFailures.delete(r) : this.brickFailures.set(r, (this.brickFailures.get(r) ?? 0) + 1);
				let n = this.bricksEverLoaded.size;
				this.bricksEverLoaded.add(r), n === this.bricksEverLoaded.size && C.debug("DUPLICATE BRICK LOADED", e);
			}
			return a.result = t, t;
		})(), a;
	}
	async handleBrickRequests(e, { canBailOut: t = !0 } = {}) {
		let n = new Set(this.bc2pt.filter(Boolean).map(gt)), r = [], i = e.filter((e) => {
			let i = gt(e);
			if (n.has(i)) return !1;
			n.add(i);
			let a = this.brickLoads.get(i);
			return a && !a.controller.signal.aborted ? (a.missedRequests = 0, t || (a.isAbortable = !1), r.push(a), !1) : !0;
		});
		if (i.length === 0 && r.length === 0) return [];
		t && (this.needsBailout = !1), this.batchCount += 1, r.forEach((e) => {
			e.batch = this.batchCount;
		});
		let a = new Map(i.map((e) => [e, this._requestChunkKeys(e)])), o = vt(i, (e) => a.get(e));
		this.totalBricksRequested = o.length + r.length, this.currentRequestCount = this.totalBricksRequested, this.brickQueue = o, C.debug("Handling brick requests:", {
			requestCount: o.length,
			joined: r.length
		});
		let s = !1, c = null, l = new Promise((e) => {
			t && (c = () => {
				C.debug("Bailing out of handleBrickRequests early due to needsBailout flag"), s = !0, this.needsBailout = !1, e();
			}, this._onBailout = c);
		}), u = [...r], d = ze(this.maxConcurrentBrickRequests), f = () => {
			let e = o.findIndex((e) => this._areChunksCached(a.get(e)));
			if (e !== -1) return e;
			let t = this._downloadingChunkKeys();
			return t.size === 0 ? 0 : o.findIndex((e) => {
				let n = (a.get(e) ?? []).filter((e) => !this.brickSource.isChunkCached(e) && !t.has(e));
				return t.size + n.length <= d;
			});
		};
		return await Promise.all(Array.from({ length: Math.min(this.maxConcurrentBrickRequests, o.length) }, async () => {
			for (; o.length > 0 && !s;) {
				let e = this.brickLoads.size < this.maxConcurrentBrickRequests ? f() : -1;
				if (e === -1) await Promise.race([...Array.from(this.brickLoads.values(), ({ promise: e }) => e), l]);
				else {
					let [n] = o.splice(e, 1), r = this._startBrickLoad(n, {
						isAbortable: t,
						chunkKeys: a.get(n)
					});
					u.push(r), await Promise.race([r.promise, l]);
				}
				t && this.needsBailout && !s && c();
			}
		})), await Promise.race([Promise.all(u.map(({ promise: e }) => e)), l]), this._onBailout === c && (this._onBailout = null), this.currentRequestCount = 0, this.brickQueue = [], C.debug("this.bricksEverLoaded", this.bricksEverLoaded), u.map(({ result: e }) => e).filter(Boolean);
	}
	_buildLRU(e = this.k) {
		let t = new Set(Array.from(this.overviewBricks.values()).flat()), n = this.BCTimeStamps.map((e, t) => ({
			index: t,
			time: e
		})).filter(({ index: e }) => !t.has(e));
		this.LRUStack = n.sort((e, t) => e.time - t.time).slice(0, Math.max(e, this.k)).map((e) => e.index);
	}
}, bt = "//\n// Output: Unnormalized ray direction from camera to each vertex\n// Used by fragment shader for ray marching through the volume\nout vec3 rayDirUnnorm;\n\n// Output: Camera position transformed into volume's local coordinate system\n// Used to calculate ray origins in the fragment shader\nout vec3 cameraCorrected;\n\n// Volume scale uniform (likely for anisotropic voxels)\nuniform vec3 u_vol_scale;\n\n// Volume size uniform\nuniform vec3 u_size;\n\n// Output: Vertex positions normalized to [0,1] range within volume bounds\n// Standard coordinate system for volume sampling\nvarying vec3 worldSpaceCoords;\n\n// Output: Texture coordinates for sampling volume data\nvarying vec2 vUv;\n\n// Output: Final clip-space position (stored for fragment shader access)\nvarying vec4 glPosition;\n\n// Volume bounding box size uniform\nuniform highp vec3 boxSize;\n\n// Orthographic projection: parallel rays, framed as the perspective camera\n// frames the plane through the volume center\nuniform bool u_orthographic;\n\nvoid main()\n{\n   // Transform vertex positions from [-0.5, 0.5] range to [0, 1] range\n   // This is the standard coordinate system for volume sampling\n   //\n   // Mathematical transformation:\n   // worldSpaceCoords = (position / boxSize) + 0.5\n   // \n   // Example:\n   // position = (-0.5, -0.5, -0.5) → worldSpaceCoords = (0, 0, 0)\n   // position = ( 0.0,  0.0,  0.0) → worldSpaceCoords = (0.5, 0.5, 0.5)\n   // position = ( 0.5,  0.5,  0.5) → worldSpaceCoords = (1, 1, 1)\n   worldSpaceCoords = position / boxSize + vec3(0.5, 0.5, 0.5); //move it from [-0.5;0.5] to [0,1]\n   \n   // Transform camera position into volume's local coordinate system\n   // This gives us the ray origin in volume space\n   cameraCorrected = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz;\n\n   vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);\n   if (u_orthographic) {\n      // Ray origin: the vertex moved back along the view direction onto the\n      // camera plane, so all rays are parallel and start at the camera depth\n      vec3 viewDirection = (inverse(modelViewMatrix) * vec4(0.0, 0.0, -1.0, 0.0)).xyz;\n      cameraCorrected = position + viewDirection * viewPosition.z;\n   }\n   \n   // Calculate unnormalized ray direction from camera to each vertex\n   // Used by fragment shader for ray marching through the volume\n   rayDirUnnorm = position - cameraCorrected;\n   \n   // Apply standard MVP transformation to get clip-space coordinates\n   gl_Position = projectionMatrix * viewPosition;\n   if (u_orthographic) {\n      // Scale as the perspective projection does at the depth of the volume center\n      float centerDepth = -modelViewMatrix[3].z;\n      gl_Position = vec4(\n         projectionMatrix[0][0] * viewPosition.x / centerDepth,\n         projectionMatrix[1][1] * viewPosition.y / centerDepth,\n         0.0, 1.0);\n   }\n   \n   // Store clip-space position for fragment shader access\n   glPosition = gl_Position;\n   \n   // Pass through texture coordinates for volume sampling\n   vUv = uv;\n}\n", xt = `//
// #include <packing>
precision highp float;
precision highp int;
precision highp sampler3D;
precision highp usampler3D;

// ========================================
// INPUT VARIABLES (from vertex shader)
// ========================================
// Unnormalized ray direction from camera
in vec3 rayDirUnnorm;
// Camera position in world space
in vec3 cameraCorrected;

// ========================================
// TEXTURE SAMPLERS
// ========================================
// 3D texture containing cached brick data (2048x2048x128)
// (2048*2048*128)/(32*32*32) = 16,384 bricks can be stored?
uniform sampler3D brickCacheTex;
// 3D texture containing page table entries (brick metadata)
uniform usampler3D pageTableTex;

// ========================================
// RENDERING PARAMETERS/CONSTANTS
// ========================================
// Rendering style: 0=MIP, 1=MinIP, 2=standard volume rendering, 3=DEBUG
uniform int u_renderstyle;
// Global opacity multiplier for volume rendering
uniform float opacity;

// ========================================
// CONTRAST LIMITS (per channel)
// per channel min/max values for value normalization
// ========================================
uniform vec2 clim0;
uniform vec2 clim1;
uniform vec2 clim2;
uniform vec2 clim3;
uniform vec2 clim4;
uniform vec2 clim5;
uniform vec2 clim6;

// ========================================
// CLIPPING PLANES
// e.g., for X-axis clipping: (min_x, max_x) or (-1, -1) if disabled
// ========================================
uniform vec2 xClip;
uniform vec2 yClip;
uniform vec2 zClip;

// ========================================
// CHANNEL COLORS AND OPACITIES
// rgb -- color values, a -- visibility (boolean)
// ========================================
uniform vec4 color0;
uniform vec4 color1;
uniform vec4 color2;
uniform vec4 color3;
uniform vec4 color4;
uniform vec4 color5;
uniform vec4 color6;

// maps colors to physical spaces
uniform int channelMapping[7];

// ========================================
// VOLUME AND RESOLUTION PARAMETERS
// ========================================
// Volume bounding box size in world space
uniform highp vec3 boxSize;
// Rendering resolution level (affects step size)
// stepsize, correlates with resolution
uniform int renderRes;
// Volume dimensions in voxels (x, y, z)
// resolution 0 voxel extents
uniform uvec3 voxelExtents;
// Global resolution range: (min_res, max_res)
// global range of requested resolutions
uniform ivec2 resGlobal;
// Finest resolution level that bricks may be requested at. Progressive loading
// raises it, so that a missing finer brick is requested at this level instead,
// and lowers it one level at a time once nothing at or above it is missing.
// Rendering is not limited by it: finer bricks already resident are still used.
// 0 when progressive loading is off.
uniform int minRequestRes;
// Maximum number of active channels
// max number of channels (relevant for the cache statistics)
// between 1 and 7
uniform int maxChannels;

// ========================================
// PER-CHANNEL RESOLUTION RANGES
// per color channel resolution range
// Each channel can have different available resolution levels
// e.g., for Channel 0: (min_res, max_res)
// ========================================
uniform ivec2 res0;
uniform ivec2 res1;
uniform ivec2 res2;
uniform ivec2 res3;
uniform ivec2 res4;
uniform ivec2 res5;
uniform ivec2 res6;
// Channel 7: unused
uniform ivec2 res7;

// ========================================
// LEVEL-OF-DETAIL PARAMETERS
// controls how fast we decrease the resolution
// ========================================
// LOD factor for distance-based resolution selection
uniform float lodFactor;

// ========================================
// ANCHOR POINTS (per resolution level)
// per resolution anchor point for pagetable
// ========================================
// Anchor points define the origin of page table for each resolution level
// Resolution 0 anchor point (highest detail)
uniform uvec3 anchor0;
uniform uvec3 anchor1;
uniform uvec3 anchor2;
uniform uvec3 anchor3;
uniform uvec3 anchor4;
uniform uvec3 anchor5;
uniform uvec3 anchor6;
uniform uvec3 anchor7;
uniform uvec3 anchor8;
uniform uvec3 anchor9;
// Resolution 9 anchor point (lowest detail)

// ========================================
// SCALE FACTORS (per resolution level)
// per resolution downsample factor
// ========================================
// Scale factors determine voxel size at each resolution level
// Resolution 0 scale factors (should be 1,1,1)
uniform vec3 scale0;
uniform vec3 scale1;
uniform vec3 scale2;
uniform vec3 scale3;
uniform vec3 scale4;
uniform vec3 scale5;
uniform vec3 scale6;
uniform vec3 scale7;
uniform vec3 scale8;
uniform vec3 scale9;
// Resolution 9 scale factors

// ========================================
// VARYING VARIABLES (unused but required)
// ========================================
// Fragment position (unused)
varying vec4 glPosition;
// World space coordinates (used for depth only)
varying vec3 worldSpaceCoords;

// ========================================
// OUTPUT VARIABLES (multiple render targets)
// output buffers
// ========================================
// Final rendered color (sRGB)
layout(location = 0) out vec4 gColor;
// Brick loading requests (packed coordinates)
layout(location = 1) out vec4 gRequest;
// Brick usage tracking (for cache management)
layout(location = 2) out vec4 gUsage;

// ========================================
// CONSTANTS
// ========================================
// Size of each brick in voxels (32x32x32)
const float BRICK_SIZE = ${z.toFixed(1)};
// Brick cache texture width
const float BRICK_CACHE_SIZE_X = 2048.0;
// Brick cache texture height
const float BRICK_CACHE_SIZE_Y = 2048.0;
// Brick cache texture depth
const float BRICK_CACHE_SIZE_Z = 128.0;
// Number of bricks in X (64)
const float BRICK_CACHE_BRICKS_X = BRICK_CACHE_SIZE_X / BRICK_SIZE;
// Number of bricks in Y (64)
const float BRICK_CACHE_BRICKS_Y = BRICK_CACHE_SIZE_Y / BRICK_SIZE;
// Number of bricks in Z (4)
const float BRICK_CACHE_BRICKS_Z = BRICK_CACHE_SIZE_Z / BRICK_SIZE;

// ========================================
// RAY-VOLUME INTERSECTION
// calculating the intersection of the ray with the bounding box
// ========================================
// Calculates the intersection of a ray with the volume's bounding box
// Returns (entry_time, exit_time) for the ray-box intersection
// Handles clipping planes by adjusting the bounding box
//
// Parameters:
//   orig - vec3: Ray origin point in world space
//   dir - vec3: Ray direction vector (should be normalized)
//
// Returns:
//   vec2: (entry_time, exit_time) where:
//     - entry_time: Distance along ray to enter the volume
//     - exit_time: Distance along ray to exit the volume
//     - If no intersection: entry_time > exit_time
vec2 intersect_hit(vec3 orig, vec3 dir) {
    // Start with full volume bounds
    vec3 boxMin = vec3(-0.5) * boxSize;
    vec3 boxMax = vec3(0.5) * boxSize;
    
    // Apply clipping planes if they're active (xClip.x > -1.0 means active)
    if (xClip.x > -1.0) {
        boxMin.x = xClip.x - (boxSize.x / 2.0);
        if (xClip.y < boxSize.x)
        boxMax.x = xClip.y - (boxSize.x / 2.0);
    }
    if (yClip.x > -1.0) {
        boxMin.y = yClip.x - (boxSize.y / 2.0);
        if (yClip.y < boxSize.y)
        boxMax.y = yClip.y - (boxSize.y / 2.0);
    }
    if (zClip.x > -1.0) {
        boxMin.z = zClip.x - (boxSize.z / 2.0);
        if (zClip.y < boxSize.z)
        boxMax.z = zClip.y - (boxSize.z / 2.0);
    }
    
    // Standard ray-box intersection algorithm
    vec3 invDir = 1.0 / dir;
    vec3 tmin0 = (boxMin - orig) * invDir;
    vec3 tmax0 = (boxMax - orig) * invDir;
    vec3 tmin = min(tmin0, tmax0);
    vec3 tmax = max(tmin0, tmax0);
    float t0 = max(tmin.x, max(tmin.y, tmin.z));  // Entry time
    float t1 = min(tmax.x, min(tmax.y, tmax.z));  // Exit time
    return vec2(t0, t1);
}

// ========================================
// UTILITY FUNCTIONS
// ========================================

// Pseudo-random number generator for jittered sampling
// random number generator based on the uv coordinate
// Author @patriciogv - 2015
// http://patriciogonzalezvivo.com
//
// Parameters:
//   None (uses gl_FragCoord.xy as input)
//
// Returns:
//   float: Random value between 0.0 and 1.0 based on fragment coordinates
float random() {
    return fract(sin(dot(gl_FragCoord.xy, vec2(12.9898,78.233)))* 43758.5453123);
}

// Apply the display window in normalized texture units. A collapsed or reversed
// window is a threshold: values at/below its lower limit are dark, others full.
float normalizeIntensity(float value, vec2 limits) {
    if (isnan(value) || isinf(value)) return 0.0;
    if (limits.y <= limits.x) return value > limits.x ? 1.0 : 0.0;
    return clamp((value - limits.x) / (limits.y - limits.x), 0.0, 1.0);
}

// Convert from linear RGB to sRGB color space
// Implements the standard sRGB transfer function for gamma correction
//
// Parameters:
//   x - float: Linear RGB value between 0.0 and 1.0
//
// Returns:
//   float: sRGB value between 0.0 and 1.0
float linear_to_srgb(float x) {
    if (x <= 0.0031308f) {
        return 12.92f * x;
    }
    return 1.055f * pow(x, 1.f / 2.4f) - 0.055f;
}

// Convert from linear RGB to sRGB color space (vector version)
// Applies sRGB conversion to each RGB component while preserving alpha
//
// Parameters:
//   x - vec4: Linear RGBA color with components between 0.0 and 1.0
//
// Returns:
//   vec4: sRGB RGBA color with components between 0.0 and 1.0
vec4 linear_to_srgb(vec4 x) {
    return vec4(linear_to_srgb(x.r), linear_to_srgb(x.g), linear_to_srgb(x.b), x.a);
}

// ========================================
// PAGE TABLE COORDINATE PACKING
// transform the pagetable coordinate into a RGBA8 value
// ========================================
// Packs 3D page table coordinates into RGBA8 texture format
// Uses 10 bits for X, 10 bits for Y, 12 bits for Z
//
// Parameters:
//   coord - uvec3: 3D coordinates to pack (X, Y, Z components)
//     - X coordinate: 10-bit unsigned integer (0-1023)
//     - Y coordinate: 10-bit unsigned integer (0-1023) 
//     - Z coordinate: 12-bit unsigned integer (0-4095)
//
// Returns:
//   vec4: RGBA8 encoded coordinates with components between 0.0 and 1.0
//     - R: Upper 8 bits of packed 32-bit value
//     - G: Middle-upper 8 bits of packed 32-bit value
//     - B: Middle-lower 8 bits of packed 32-bit value
//     - A: Lower 8 bits of packed 32-bit value
vec4 packPTCoordToRGBA8(uvec3 coord) {

    uint x = coord.x & 0x3FFu; // 10 bits for X coordinate
    uint y = coord.y & 0x3FFu; // 10 bits for Y coordinate
    uint z = coord.z & 0xFFFu; // 12 bits for Z coordinate

    // Pack into 32-bit integer
    uint packed =
        (x << 22u) |
        (y << 12u) |
        (z);

    // Decompose into RGBA8 format
    return vec4(
        float((packed >> 24u) & 0xFFu) / 255.0,
        float((packed >> 16u) & 0xFFu) / 255.0,
        float((packed >> 8u) & 0xFFu) / 255.0,
        float(packed & 0xFFu) / 255.0
    );
}

// ========================================
// RESOLUTION AND ANCHOR POINT ACCESSORS
// ========================================

// Get anchor point for a specific resolution level
// Anchor points define the origin of the page table for each resolution
//
// Parameters:
//   index - int: Resolution level index (0-9, where 0 is highest resolution)
//
// Returns:
//   uvec3: 3D anchor point coordinates in the page table, or (-1, -1, -1) if invalid
uvec3 getAnchorPoint(int index) {
    if (index == 0) return anchor0;
    if (index == 1) return anchor1;
    if (index == 2) return anchor2;
    if (index == 3) return anchor3;
    if (index == 4) return anchor4;
    if (index == 5) return anchor5;
    if (index == 6) return anchor6;
    if (index == 7) return anchor7;
    if (index == 8) return anchor8;
    if (index == 9) return anchor9;
    return uvec3(-1, -1, -1);
}

// Find the lowest available resolution level
// Returns the highest resolution index that has valid data
//
// Parameters:
//   None
//
// Returns:
//   int: Highest resolution level index (0-9) that has valid anchor point data
//        Returns 9 if no valid resolution levels are found
int getLowestRes() {
    for (int i = 0; i < 10; i++) {
        if (getAnchorPoint(i) == uvec3(0,0,0)) {
            return i - 1;
        }
    }
    return 9;
}

// Get the downsample factor for a resolution level
// Scale factors determine the voxel size at each resolution
//
// Parameters:
//   index - int: Resolution level index (0-9, where 0 is highest resolution)
//
// Returns:
//   vec3: Scale factors (x, y, z) for the resolution level, or (-1, -1, -1) if invalid
//         Higher scale factors indicate larger voxels (lower resolution)
vec3 getScale(int index) {
    if (index == 0) return scale0;
    if (index == 1) return scale1;
    if (index == 2) return scale2;
    if (index == 3) return scale3;
    if (index == 4) return scale4;
    if (index == 5) return scale5;
    if (index == 6) return scale6;
    if (index == 7) return scale7;
    if (index == 8) return scale8;
    if (index == 9) return scale9;
    return vec3(-1.0, -1.0, -1.0);
}

// Get the resolution range for a color channel
// Returns (min_res, max_res) for the channel
//
// Parameters:
//   index - int: Channel index (0-6)
//
// Returns:
//   ivec2: Resolution range as (min_resolution_level, max_resolution_level)
//          Returns (-1, -1) if channel index is invalid
ivec2 getRes(int index) {
    if (index == 0) return res0;
    if (index == 1) return res1;
    if (index == 2) return res2;
    if (index == 3) return res3;
    if (index == 4) return res4;
    if (index == 5) return res5;
    if (index == 6) return res6;
    return ivec2(-1, -1);
}

// Get the min/max values (contrast limits) for a color channel
// Returns (min_value, max_value) for normalization
//
// Parameters:
//   index - int: Channel index (0-6)
//
// Returns:
//   vec2: Contrast limits as (min_value, max_value) for data normalization
//         Returns (-1.0, -1.0) if channel index is invalid
vec2 getClim(int index) {
    if (index == 0) return clim0;
    if (index == 1) return clim1;
    if (index == 2) return clim2;
    if (index == 3) return clim3;
    if (index == 4) return clim4;
    if (index == 5) return clim5;
    if (index == 6) return clim6;
    return vec2(-1.0, -1.0);
}

// ========================================
// COORDINATE TRANSFORMATIONS
// ========================================

// Convert normalized coordinates (0-1) to voxel coordinates.
// get the voxel coordinate in the specified resolution from the normalized coordinate
//
// Parameters:
//   normalized - vec3: Normalized coordinates in range [0,1] for each axis
//   res - int: Resolution level (0=highest detail, 9=lowest detail)
//
// Returns:
//   vec3: Voxel coordinates in the volume space at the specified resolution
vec3 getVoxelFromNormalized(vec3 normalized, int res) {
    vec3 extents = (vec3(voxelExtents) / getScale(res)); // Voxel extents at this resolution
    vec3 voxel = normalized * extents;
    return voxel;
}

// Convert voxel coordinates to normalized coordinates (0-1)
// get the normalized coordinate based on the voxel coordinate in the specified resolution
//
// Parameters:
//   voxel - vec3: Voxel coordinates in the volume space
//   res - int: Resolution level (0=highest detail, 9=lowest detail)
//
// Returns:
//   vec3: Normalized coordinates in range [0,1] for each axis
vec3 getNormalizedFromVoxel(vec3 voxel, int res) {
    vec3 extents = (vec3(voxelExtents) / getScale(res)); // Voxel extents at this resolution
    vec3 normalized = voxel / extents;
    return normalized;
}

// Convert normalized coordinates to brick coordinates.
// get the brick coordinate in the specified resolution based on the normalized coordinate
// needed for pagetable calculations
//
// Parameters:
//   normalized - vec3: Normalized coordinates in range [0,1] for each axis
//   res - int: Resolution level (0=highest detail, 9=lowest detail)
//
// Returns:
//   vec3: Brick coordinates (each brick is 32x32x32 voxels)
vec3 getBrickFromNormalized(vec3 normalized, int res) {
    vec3 voxel = getVoxelFromNormalized(normalized, res);
    vec3 brick = floor(voxel / 32.0);  // Each brick is 32x32x32 voxels
    return brick;
}

// Convert voxel coordinates to brick coordinates.
// get the brick coordinate in the specified resolution based on the voxel coordinate
//
// Parameters:
//   voxel - vec3: Voxel coordinates in the volume space
//   res - int: Resolution level (0=highest detail, 9=lowest detail)
//
// Returns:
//   vec3: Brick coordinates (each brick is 32x32x32 voxels)
vec3 getBrickFromVoxel(vec3 voxel, int res) {
    vec3 brick = floor(voxel / 32.0);  // Each brick is 32x32x32 voxels
    return brick;
}

// ========================================
// CHANNEL-SPECIFIC ACCESSORS
// ========================================

// Get channel offset in page table.
// get the vector for the specified channel slot in the pagetable
// Different channels are stored at different Z-offsets in the page table
//
// Parameters:
//   index - int: Channel index (0-6)
//
// Returns:
//   uvec3: 3D offset coordinates for the channel in the page table
uvec3 getChannelOffset(int index) {
    if (index == 0) return uvec3(0, 0, 1);
    if (index == 1) return uvec3(0, 1, 0);
    if (index == 2) return uvec3(0, 1, 1);
    if (index == 3) return uvec3(1, 0, 0);
    if (index == 4) return uvec3(1, 0, 1);
    if (index == 5) return uvec3(1, 1, 0);
    if (index == 6) return uvec3(1, 1, 1);
    return uvec3(0, 0, 0);
}

// Get color for a channel.
// get the color per color channel
//
// Parameters:
//   index - int: Channel index (0-6)
//
// Returns:
//   vec3: RGB color values for the specified channel
vec3 getChannelColor(int index) {
    if (index == 0) return color0.xyz;
    if (index == 1) return color1.xyz;
    if (index == 2) return color2.xyz;
    if (index == 3) return color3.xyz;
    if (index == 4) return color4.xyz;
    if (index == 5) return color5.xyz;
    if (index == 6) return color6.xyz;
    return vec3(0.0, 0.0, 0.0);
}

// Get opacity for a channel
// get the opacity (used as visibility) per color channel
//
// Parameters:
//   index - int: Channel index (0-6)
//
// Returns:
//   float: Opacity value (0.0-1.0) for the specified channel
float getChannelOpacity(int index) {
    if (index == 0) return color0.w;
    if (index == 1) return color1.w;
    if (index == 2) return color2.w;
    if (index == 3) return color3.w;
    if (index == 4) return color4.w;
    if (index == 5) return color5.w;
    if (index == 6) return color6.w;
    return 0.0;
}

// ========================================
// PAGE TABLE DECODING
// ========================================

/**
 * retrieving the brick based on:
 * location   -- normalized coordinate
 * targetRes  -- target resolution
 * channel    -- physical channel slot
 * rnd        -- random number for jittering requests 
 * query      -- whether to query the brick (we dont query for interblock interpolation)
 * colorIndex -- color index for querying the min max values
 * 
 * returns:
 * w >= 0 -- xyz contains brick cache coordinate, w stores resolution
 * w == -1 -- not resident in any resolution, should be treated as empty
 * w == -2 -- empty (with respect to current transfer function)
 * w == -3 -- constant full (with respect to current transfer function)
 * w == -4 -- constant value within range, x stores that value
 *
 * bit layout:
 * [1] 31    | 0 — flag resident
 * [1] 30    | 1 — flag init
 * [7] 23…29 | 2…8 — min → 128
 * [7] 16…22 | 9…15 — max → 128
 * [6] 10…15 | 16…21 — x offset in brick cache → max 64
 * [6] 4…9   | 22…27 — y offset in brick cache →  max 64
 * [4] 0…3   | 28…31 — z offset in brick cache → max 16, effectively 4
*/

/*
Page table entry format (32 bits):
[31]    | 0 — flag resident (1=loaded in cache)
[30]    | 1 — flag init (1=initialized)
[29:23] | 2…8 — min value (7 bits) → 128 levels
[22:16] | 9…15 — max value (7 bits) → 128 levels  
[15:10] | 16…21 — x offset in brick cache (6 bits) → 64 bricks
[9:4]   | 22…27 — y offset in brick cache (6 bits) → 64 bricks
[3:0]   | 28…31 — z offset in brick cache (4 bits) → 16 bricks
*/

// Query page table to find brick location and status
// Searches for a brick at the specified location across multiple resolution levels
// and returns its cache coordinates and status information
//
// Parameters:
//   location - vec3: Normalized coordinates (0-1) within the volume
//   targetRes - int: Target resolution level to start searching from
//   channel - int: Channel index (0-6) to query
//   rnd - float: Random value (0-1) used for brick loading request selection
//   query - bool: Whether to allow brick loading requests (true) or just query (false)
//   colorIndex - int
//
// Returns:
//   ivec4: (x_offset, y_offset, z_offset, status) where:
//     - x_offset, y_offset, z_offset: Brick cache coordinates if found
//     - status: Resolution level (>=0) if found, or status code:
//       * -1: Not found at any resolution level
//       * -2: Empty brick (all values below threshold)
//       * -3: Constant full brick (all values above threshold)
//       * -4: Constant value brick (uniform value)
// add maxres here
ivec4 getBrickLocation(vec3 location, int targetRes, int channel, float rnd, bool query, int colorIndex) {

    // min max for current color 
    vec2 clim = getClim(colorIndex);

    // resolution ranges, TODO: connect this back to color
    int channelMin = getRes(channel).x;
    int channelMax = getRes(channel).y;

    // Clamp resolution to channel's available range
    int currentRes = clamp(targetRes, channelMin, channelMax);
    currentRes = clamp(currentRes, resGlobal.x, resGlobal.y);
    int lowestRes = clamp(resGlobal.y, channelMin, channelMax);

    // Determine if this channel should request brick loading.
    // request the current channel based on probability
    bool requestChannel = false;
    if (int(floor(rnd * float(maxChannels))) == colorIndex) {
        requestChannel = true;
    }

    // Try progressively lower resolutions until we find data.
    // loop through resolutions
    while (currentRes <= lowestRes) {

        // Calculate page table coordinates for this brick
        uvec3 anchorPoint = getAnchorPoint(currentRes);
        vec3 brickLocation = getBrickFromNormalized(location, currentRes);
        uvec3 channelOffset = getChannelOffset(channel);
        vec3 coordinate = floor(vec3(anchorPoint * channelOffset)) + brickLocation;
        
        // Special handling for resolution 0 (highest detail)
        if (currentRes == 0) {
            int zExtent = int(ceil(float(voxelExtents.z) / 32.0));
            coordinate = vec3(anchorPoint) + vec3(0.0, 0.0, zExtent * channel) + brickLocation;
        }

        // Query the page table.
        // get PT entry
        uint ptEntry = texelFetch(pageTableTex, ivec3(coordinate), 0).r;

        // Check if brick is initialized.
        // check if the PT entry is initialized
        uint isInit = (ptEntry >> 30u) & 1u;
        if (isInit == 0u) { 
            // Request brick loading if needed, at minRequestRes or coarser
            if (requestChannel == true && (gRequest.a + gRequest.b + gRequest.g + gRequest.r == 0.0) && query == true && currentRes >= minRequestRes) {
                gRequest = packPTCoordToRGBA8(uvec3(coordinate));
            }
            currentRes++; 
            continue;
        }
        
        // Extract min/max values from page table entry.
        // get the min max values of the brick
        uint umin = ((ptEntry >> 23u) & 0x7Fu);
        uint umax = ((ptEntry >> 16u) & 0x7Fu);
        float min = float(int(umin)) / 127.0;
        float max = float(int(umax)) / 127.0;
        
        // Check if brick is empty (all values below threshold).
        // exit early if brick is constant
        if (float(max) <= clim.x) {
            return ivec4(0,0,0,-2);
            // EMPTY
        } else if (float(min) >= clim.y) {
            return ivec4(0,0,0,-3);  // CONSTANT FULL
        } else if ((umax - umin) < 2u) {
            return ivec4(min,0,0,-4);  // CONSTANT OTHER VALUE
        }
        
        // Check if brick is resident in cache.
        // return brick cache location if resident
        // continue to next resolution if not resident
        uint isResident = (ptEntry >> 31u) & 1u;
        if (isResident == 0u) {
            // Request brick loading if needed, at minRequestRes or coarser
            if (requestChannel == true && (gRequest.a + gRequest.b + gRequest.g + gRequest.r == 0.0) && query == true && currentRes >= minRequestRes) {
                gRequest = packPTCoordToRGBA8(uvec3(coordinate));
            }
            currentRes++;
            continue;
        } else {
            // Extract brick cache coordinates
            uint xBrickCache = (ptEntry >> 10u) & 0x3Fu;
            uint yBrickCache = (ptEntry >> 4u) & 0x3Fu;
            uint zBrickCache = ptEntry & 0xFu;
            uvec3 brickCacheCoord = uvec3(xBrickCache, yBrickCache, zBrickCache);

            return ivec4(brickCacheCoord, currentRes);
        }
    }

    // not resident in any resolution, should be treated as empty
    return ivec4(0,0,0,-1);  // Not found
}

// Request brick loading for a specific location and resolution.
// Initiates a request to load a brick from disk into the brick cache.
// set the brick request for the specified slot channel
//
// Parameters:
//   location - vec3: Normalized world space coordinates (0.0 to 1.0) where the brick is needed
//   targetRes - int: Target resolution level (0-9, where 0 is highest resolution)
//   channel - int: Channel index (0-6) for multi-channel datasets
//   rnd - float: Random value between 0.0 and 1.0 used for load balancing across channels
//
// Returns:
//   void: No return value, but sets gRequest output variable if conditions are met
void setBrickRequest(vec3 location, int targetRes, int channel, float rnd) {
    uvec3 anchorPoint = getAnchorPoint(targetRes);
    vec3 brickLocation = getBrickFromNormalized(location, targetRes);
    uvec3 channelOffset = getChannelOffset(channel);
    vec3 coordinate = floor(vec3(anchorPoint * channelOffset)) + brickLocation;
    
    // Special handling for resolution 0
    if (targetRes == 0) {
        int zExtent = int(ceil(float(voxelExtents.z) / 32.0));
        coordinate = vec3(anchorPoint) + vec3(0.0, 0.0, zExtent * channel) + brickLocation;
    }
    
    // Pack coordinates and set request
    if (int(floor(rnd * float(maxChannels))) == channel) {
        gRequest = packPTCoordToRGBA8(uvec3(coordinate));
    }
}

// Track brick usage for cache management.
// Records which brick in the cache is being accessed for LRU (Least Recently Used) eviction.
// set the usage for the specified brick
//
// Parameters:
//   brickCacheOffset - ivec3: 3D coordinates of the brick within the brick cache texture
//   t_hit_min_os - float: Ray entry time in object space (start of ray-volume intersection)
//   t_hit_max_os - float: Ray exit time in object space (end of ray-volume intersection)
//   t_os - float: Current sampling position along the ray in object space
//   rnd - float: Random value between 0.0 and 1.0 used for probabilistic usage tracking
//
// Returns:
//   void: No return value, but sets gUsage output variable to track cache access patterns
void setUsage(ivec3 brickCacheOffset, float t_hit_min_os, float t_hit_max_os, float t_os, float rnd) {
    float normalized_t_os = (t_os - t_hit_min_os) / (t_hit_max_os - t_hit_min_os); // Normalize to 0-1
    if (normalized_t_os <= rnd || gUsage == vec4(0.0, 0.0, 0.0, 0.0)) {
        gUsage = vec4(vec3(brickCacheOffset) / 255.0, 1.0);
    }
}

// ========================================
// UTILITY FUNCTIONS
// ========================================

// Get maximum component of a 3D vector.
// get the max value of a vec3
//
// Parameters:
//   v - vec3: Input 3D vector
//
// Returns:
//   float: The maximum value among the x, y, and z components
float vec3_max(vec3 v) {
    return max(v.x, max(v.y, v.z));
}

// Get minimum component of a 3D vector.
// get the min value of a vec3
//
// Parameters:
//   v - vec3: Input 3D vector
//
// Returns:
//   float: The minimum value among the x, y, and z components
float vec3_min(vec3 v) {
    return min(v.x, min(v.y, v.z));
}

// Calculate level-of-detail based on distance.
// Uses logarithmic scaling to determine appropriate resolution level.
// get the LOD based on the distance to the camera
//
// Parameters:
//   distance - float: Distance from camera to sampling point
//   highestRes - int: Highest available resolution level (typically 0)
//   lowestRes - int: Lowest available resolution level (typically 9)
//   lodFactor - float: Scaling factor that controls LOD sensitivity
//
// Returns:
//   int: Resolution level index (0-9) where 0 is highest resolution
int getLOD(float distance, int highestRes, int lowestRes, float lodFactor) {
    int lod = int(log2(distance * lodFactor));
    return clamp(lod, highestRes, lowestRes);
}

// Calculate step size for ray marching at a given resolution.
// Determines optimal sampling step size based on voxel dimensions and ray direction.
// get the voxel step in object space
//
// Parameters:
//   res - int: Resolution level index (0-9, where 0 is highest resolution)
//   osDir - vec3: Ray direction vector in object space (should be normalized)
//
// Returns:
//   float: Optimal step size in object space units for stable ray marching
float voxelStepOS(int res, vec3 osDir) {
    vec3 voxelSize = getScale(res) / vec3(voxelExtents);
    vec3 dt_vec = voxelSize / abs(osDir);
    return min(dt_vec.x, min(dt_vec.y, dt_vec.z));
}

// ========================================
// INTERPOLATION FUNCTIONS
// ========================================

// Linear interpolation between two values.
// Performs smooth interpolation between two scalar values.
//
// Parameters:
//   v0 - float: First value to interpolate from
//   v1 - float: Second value to interpolate to
//   fx - float: Interpolation factor between 0.0 and 1.0
//
// Returns:
//   float: Interpolated value between v0 and v1 based on fx
float lerp(float v0, float v1, float fx) {
    return mix(v0, v1, fx); // (1-fx)·v0 + fx·v1
}

// Bilinear interpolation between four values
// Performs 2D interpolation using four corner values arranged in a square
//
// Parameters:
//   v00 - float: Bottom-left corner value
//   v10 - float: Bottom-right corner value
//   v01 - float: Top-left corner value
//   v11 - float: Top-right corner value
//   f - vec2: 2D interpolation factors (x, y) between 0.0 and 1.0
//
// Returns:
//   float: Interpolated value from the four corner values
float bilerp(float v00, float v10, float v01, float v11, vec2 f) {
    float c0 = mix(v00, v10, f.x); // Interpolate in X on bottom row
    float c1 = mix(v01, v11, f.x); // Interpolate in X on top row
    return mix(c0, c1, f.y); // Now interpolate those in Y
}

// Trilinear interpolation between eight values
// Performs 3D interpolation using eight corner values arranged in a cube
//
// Parameters:
//   v000 - float: Bottom-left-back corner value
//   v100 - float: Bottom-right-back corner value
//   v010 - float: Bottom-left-front corner value
//   v110 - float: Bottom-right-front corner value
//   v001 - float: Top-left-back corner value
//   v101 - float: Top-right-back corner value
//   v011 - float: Top-left-front corner value
//   v111 - float: Top-right-front corner value
//   f - vec3: 3D interpolation factors (x, y, z) between 0.0 and 1.0
//
// Returns:
//   float: Interpolated value from the eight corner values
float trilerp(
    float v000, float v100, float v010, float v110,
    float v001, float v101, float v011, float v111,
    vec3 f) { // f = fract(coord)
    // Interpolate along X for each of the four bottom-face voxels
    float c00 = mix(v000, v100, f.x);
    float c10 = mix(v010, v110, f.x);
    float c01 = mix(v001, v101, f.x);
    float c11 = mix(v011, v111, f.x);

    // Interpolate those along Y
    float c0 = mix(c00, c10, f.y);
    float c1 = mix(c01, c11, f.y);

    // Final interpolation along Z
    return mix(c0, c1, f.z);
}

// ========================================
// BRICK CACHE SAMPLING
// ========================================

// Sample a value from the brick cache texture.
// Converts brick coordinates and voxel position to texture coordinates for sampling.
// sample the brick cache based on the brick cache coordinate and the in-brick coordinate
//
// Parameters:
//   brickCacheCoord - vec3: 3D coordinates of the brick within the brick cache
//   voxelInBrick - vec3: 3D coordinates of the voxel within the brick (0-31 in each dimension)
//
// Returns:
//   float: Sampled voxel value from the brick cache texture (typically normalized 0.0-1.0)
float sampleBrick(vec3 brickCacheCoord, vec3 voxelInBrick) {
    vec3 brickCacheCoordNormalized = vec3(
        (float(brickCacheCoord.x) * BRICK_SIZE + float(voxelInBrick.x)) / BRICK_CACHE_SIZE_X,
        (float(brickCacheCoord.y) * BRICK_SIZE + float(voxelInBrick.y)) / BRICK_CACHE_SIZE_Y,
        (float(brickCacheCoord.z) * BRICK_SIZE + float(voxelInBrick.z)) / BRICK_CACHE_SIZE_Z
    );
    return texture(brickCacheTex, brickCacheCoordNormalized).r;
}

// Sample a neighbouring brick for interblock interpolation.
// The neighbour may be resident only at a coarser level than the current brick
// (getBrickLocation falls back to coarser levels): the sample position is then
// converted to that level's voxels, so that it reads the same place.
//
// Parameters:
//   info - ivec4: Result of getBrickLocation for the neighbour (w >= 0: its level)
//   voxel - vec3: Sample position, in voxels of level res (a voxel centre)
//   res - int: Level of the current brick
//
// Returns:
//   float: Sampled voxel value from the neighbouring brick
float sampleNeighbor(ivec4 info, vec3 voxel, int res) {
    vec3 voxelAtLevel = info.w == res
        ? voxel
        : getVoxelFromNormalized(getNormalizedFromVoxel(voxel, res), info.w);
    return sampleBrick(vec3(info.xyz), clamp(mod(voxelAtLevel, 32.0), 0.5, 31.5));
}

/**
 * main renderloop
*/
void main(void) {

    // ========================================
    // INITIALIZATION
    // ========================================
    
    // Initialize all render targets (multiple output textures)
    gRequest = vec4(0,0,0,0);  // Brick loading requests
    gUsage = vec4(0,0,0,0);    // Brick usage tracking
    gColor = vec4(0.0, 0.0, 0.0, 0.0);  // Final color output

    // out color sums up our accumulated value before writing it into the gColor buffer
    vec4 outColor = vec4(0.0, 0.0, 0.0, 0.0);  // Accumulated color

    // Generate random number for jittered sampling (reduces artifacts)
    float rnd = random();

    // Get the lowest available resolution level
    int lowestDataRes = getLowestRes();

    // ========================================
    // RAY-VOLUME INTERSECTION
    // ========================================
    
    // Normalize the view ray direction
    vec3 ws_rayDir = normalize(rayDirUnnorm);
    
    // Calculate intersection with volume bounding box
    // Returns (entry_time, exit_time) for the ray-box intersection
    vec2 t_hit = intersect_hit(cameraCorrected, ws_rayDir);
    if (t_hit.x >= t_hit.y) { discard; }  // Ray misses volume entirely
    
    t_hit.x = max(t_hit.x, 0.0); // Clamp entry to 0 (no negative distances)
    float t = t_hit.x;
    
    // Calculate distance from camera for LOD selection
    float distance = abs((cameraCorrected / boxSize).z + (ws_rayDir / boxSize).z * t );

    // ========================================
    // COORDINATE SPACE CONVERSION
    // ========================================
    
    // Convert from world space to object space (normalized 0-1 coordinates)
    float ws2os = length(ws_rayDir / boxSize);  // Scale factor for conversion
    float t_hit_min_os = t_hit.x * ws2os;       // Entry point in object space
    float t_hit_max_os = t_hit.y * ws2os;       // Exit point in object space
    float t_os = t_hit_min_os;                  // Current position in object space

    // Calculate effective LOD factor based on volume size.
    // voxel edge is the max extent of the volume
    float voxelEdge = float(max(voxelExtents.x, max(voxelExtents.y, voxelExtents.z)));

    // calculate LOD factor based on the voxel edge
    float lodFactorEffective = lodFactor * voxelEdge / 256.0;

    // ========================================
    // RESOLUTION AND SAMPLING SETUP
    // ========================================
    
    // Determine target resolution based on distance (LOD)
    int targetRes = getLOD(t, 0, 9, lodFactorEffective);
    
    // Set adaptive stepping resolution
    int stepResAdaptive = renderRes;
    int stepResEffective = clamp(stepResAdaptive, 0, lowestDataRes);

    // Convert ray to object space coordinates
    vec3 os_rayDir = normalize(ws_rayDir / boxSize);
    vec3 os_rayOrigin = cameraCorrected / boxSize + vec3(0.5);
    
    // Calculate step size based on current resolution
    float dt = voxelStepOS(stepResEffective, os_rayDir);

    // ========================================
    // SAMPLING POSITION INITIALIZATION
    // ========================================
    
    // Convert to normalized sampling coordinates (0-1 range)
    vec3 p = cameraCorrected + t_hit.x * ws_rayDir;
    p = p / boxSize + vec3(0.5); // Transform to 0-1 range
    
    // Calculate step vector in normalized space
    vec3 dp = (os_rayDir * dt);
    
    // Apply jittered sampling to reduce artifacts
    p += dp * (rnd);
    // Avoid boundary issues
    p = clamp(p, 0.0 + 0.0000028, 1.0 - 0.0000028);

    // ========================================
    // RENDERING VARIABLES
    // ========================================
    
    // Color accumulation for front-to-back compositing.
    // color accumulation variables, are calculated per 'slice'
    vec3 rgbCombo = vec3(0.0);
    float total = 0.0;

    // For alpha blending.
    // alpha accumulation variable runs globally
    float alphaMultiplicator = 1.0;

    // Request tracking (for brick loading).
    // if we have a request for a brick which not visible in lower
    // resolutions, we can overwrite it once
    bool overWrittenRequest = false;

    // Current state tracking
    vec3 currentTargetResPTCoord = vec3(0,0,0);
    int currentLOD = targetRes;

    // ========================================
    // CHANNEL-SPECIFIC CONSTANTS
    // ========================================
    
    // Pre-compute channel properties for efficiency.
    // constants per color channel
    vec3 [] c_color = vec3[7](getChannelColor(0), getChannelColor(1), getChannelColor(2), getChannelColor(3), getChannelColor(4), getChannelColor(5), getChannelColor(6));
    float [] c_opacity = float[7](getChannelOpacity(0), getChannelOpacity(1), getChannelOpacity(2), getChannelOpacity(3), getChannelOpacity(4), getChannelOpacity(5), getChannelOpacity(6));
    // resolution ranges (currently) per color channel
    // TODO: figure out how to hook it up with frontend
    int [] c_res_min = int[7](getRes(0).x, getRes(1).x, getRes(2).x, getRes(3).x, getRes(4).x, getRes(5).x, getRes(6).x);
    int [] c_res_max = int[7](getRes(0).y, getRes(1).y, getRes(2).y, getRes(3).y, getRes(4).y, getRes(5).y, getRes(6).y);
    vec3 [] res_color = vec3[10](
        vec3(1.0, 0.0, 0.0), 
        vec3(0.0, 0.0, 1.0), 
        vec3(0.0, 1.0, 0.0), 
        vec3(1.0, 0.0, 1.0), 
        vec3(0.0, 1.0, 1.0),
        vec3(1.0, 1.0, 0.0),
        vec3(1.0, 0.5, 0.5), 
        vec3(0.5, 0.5, 1.0), 
        vec3(0.5, 1.0, 0.5), 
        vec3(0.5, 0.5, 0.5)
    );

    // ========================================
    // PER-CHANNEL STATE ARRAYS
    // ========================================
    
    // Current state for each channel.
    // current state variables per color channel
    
    // current resolution
    int []   c_res_current =             int[7](0,0,0,0,0,0,0);
    // current value
    float [] c_val_current =             float[7](0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0);
    // current brick cache coordinate
    vec3 []  c_brickCacheCoord_current = vec3[7](vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0));
    // current voxel in current resolution
    vec3 []  c_voxel_current =           vec3[7](vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0));
    // current pagetable coordinate
    vec3 []  c_ptCoord_current =         vec3[7](vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0));
    // current render mode -- 0: empty (add 0), 1: constant (add current val), 2: voxel (query new voxel)
    // upon change of PT we re-query anyways
    int []   c_renderMode_current =      int[7](-1, -1, -1, -1, -1, -1, -1);
    
    // Adjacent brick caching for interpolation
    // current pagetable coordinate of the adjacent bricks in X, Y, Z or diagonal direction
    vec3 []  c_PT_X_adjacent =           vec3[7](vec3(-1.0), vec3(-1.0), vec3(-1.0), vec3(-1.0), vec3(-1.0), vec3(-1.0), vec3(-1.0));
    vec3 []  c_PT_Y_adjacent =           vec3[7](vec3(-1.0), vec3(-1.0), vec3(-1.0), vec3(-1.0), vec3(-1.0), vec3(-1.0), vec3(-1.0));
    vec3 []  c_PT_Z_adjacent =           vec3[7](vec3(-1.0), vec3(-1.0), vec3(-1.0), vec3(-1.0), vec3(-1.0), vec3(-1.0), vec3(-1.0));
    vec3 []  c_PT_XYZ_adjacent =         vec3[7](vec3(-1.0), vec3(-1.0), vec3(-1.0), vec3(-1.0), vec3(-1.0), vec3(-1.0), vec3(-1.0));
    // corresponding brick coordinates of the adjacent bricks in X, Y, Z or diagonal direction
    vec4 []  c_brick_X_adjacent =        vec4[7](vec4(-1.0), vec4(-1.0), vec4(-1.0), vec4(-1.0), vec4(-1.0), vec4(-1.0), vec4(-1.0));
    vec4 []  c_brick_Y_adjacent =        vec4[7](vec4(-1.0), vec4(-1.0), vec4(-1.0), vec4(-1.0), vec4(-1.0), vec4(-1.0), vec4(-1.0));
    vec4 []  c_brick_Z_adjacent =        vec4[7](vec4(-1.0), vec4(-1.0), vec4(-1.0), vec4(-1.0), vec4(-1.0), vec4(-1.0), vec4(-1.0));
    vec4 []  c_brick_XYZ_adjacent =      vec4[7](vec4(-1.0), vec4(-1.0), vec4(-1.0), vec4(-1.0), vec4(-1.0), vec4(-1.0), vec4(-1.0));

    // Min/max tracking for MIP/MinIP rendering.
    // min and max values of the current color
    // used for minimum/maximum intensity projection
    float [] c_minVal = float[7](-1.0, -1.0, -1.0, -1.0, -1.0, -1.0, -1.0);
    float [] c_maxVal = float[7](0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0);

    // Per-resolution coordinate tracking
    vec3 [] r_ptCoord = vec3[10](vec3(-1.0), vec3(-1.0), vec3(-1.0), vec3(-1.0), vec3(-1.0), vec3(-1.0), vec3(-1.0), vec3(-1.0), vec3(-1.0), vec3(-1.0));
    vec3 [] r_voxel = vec3[10](vec3(-1.0), vec3(-1.0), vec3(-1.0), vec3(-1.0), vec3(-1.0), vec3(-1.0), vec3(-1.0), vec3(-1.0), vec3(-1.0), vec3(-1.0));
    vec3 [] r_prevPTCoord = vec3[10](vec3(-1.0), vec3(-1.0), vec3(-1.0), vec3(-1.0), vec3(-1.0), vec3(-1.0), vec3(-1.0), vec3(-1.0), vec3(-1.0), vec3(-1.0));
    vec3 [] r_prevVoxel = vec3[10](vec3(-1.0), vec3(-1.0), vec3(-1.0), vec3(-1.0), vec3(-1.0), vec3(-1.0), vec3(-1.0), vec3(-1.0), vec3(-1.0), vec3(-1.0));

    // resolution changed flag
    bool resolutionChanged = false;
    // number of repetitions (for debugging purposes)
    int reps = 0;

    // ========================================
    // MAIN RAY-MARCHING LOOP
    // ========================================
    
    // while we are 'in' the volume.
    // Continue marching until we exit the volume or reach maximum opacity.
    while (t_os < t_hit_max_os && t_os >= t_hit_min_os
        && vec3_max(p) < 1.0 && vec3_min(p) >= 0.0
    ) {

        // Reset per-sample accumulation.
        // initialize slice values
        vec3 rgbCombo = vec3(0.0);
        float total   = 0.0;

        // Update target resolution based on current distance (with jitter).
        // calculate target resolution based on distance and lod factor
        targetRes = getLOD(t, 0, 9, lodFactorEffective * (0.999 + 0.002 * rnd));

        // ========================================
        // RESOLUTION CHANGE HANDLING
        // ========================================
        
        // if target resolution changed, update the current resolution and stepsize
        if (targetRes != currentLOD) {
            currentLOD = targetRes;
            stepResAdaptive++;
            stepResEffective = clamp(stepResAdaptive, 0, lowestDataRes);
            
            // Adjust sampling position for new resolution
            p -= dp * rnd;
            dt = voxelStepOS(stepResEffective, os_rayDir);
            dp = os_rayDir * dt;
            p += dp * rnd;
            resolutionChanged = true;

            // Check bounds after resolution change
            if (p.x < 0.0 || p.x >= 1.0 || p.y < 0.0 || p.y >= 1.0 || p.z < 0.0 || p.z >= 1.0) {
                break;
            }
        } else {
            resolutionChanged = false;
        }

        // ========================================
        // UPDATE COORDINATES FOR ALL RESOLUTIONS
        // ========================================
        
        // Calculate page table coordinates and voxel positions for all resolution levels
        for (int r = 0; r < 10; r++) {
            r_prevPTCoord[r] = r_ptCoord[r];
            r_prevVoxel[r] = r_voxel[r];
            r_ptCoord[r] = getBrickFromNormalized(p, r);
            r_voxel[r] = getVoxelFromNormalized(p, r);
        }

        // ========================================
        // RENDER MODE DEFINITIONS
        // ========================================
        // 0: empty brick (no data)
        // 1: constant brick (uniform value)
        // 2: voxel brick (variable data)

        // initialize the per channel slice values
        vec3 sliceColor = vec3(0.0);
        float sliceAlpha = 0.0;

        // MIP/MinIP: whether every visible channel is already at the top (MIP)
        // or bottom (MinIP) of its contrast window, so no sample can change the result.
        bool isProjectionSettled = true;

        // ========================================
        // MULTI-CHANNEL SAMPLING
        // ========================================
        
        // Process each channel independently.
        // iterate over up to 7 channels by color
        for (int c = 0; c < 7; c++) {
            // Skip channels with zero opacity.
            // skip if opacity is 0 or if color is not mapped to a physical slot
            if (c_opacity[c] <= 0.000001) {
                continue;
            } else if (channelMapping[c] == -1) {
                continue;
            }
            isProjectionSettled = isProjectionSettled
                && (u_renderstyle == 0 ? c_maxVal[c] >= 1.0 : c_minVal[c] == 0.0);

            // physical slot in pagetable
            int slot = channelMapping[c];

            // keep track of status
            bool newBrick = false;
            bool newVoxel = false;
            // best possible resolution
            // Also clamp to resGlobal like getBrickLocation, so refinement requests
            // never ask for levels excluded from rendering (e.g. too costly to decode).
            int bestRes = clamp(clamp(targetRes, c_res_min[c], c_res_max[c]), resGlobal.x, resGlobal.y);

            // Check if we need to load a new brick at a better resolution.
            // check if any new better resolution could be available, if so, we need to re-query the brick
            bool betterResChanged = false;
            for (int r = bestRes; r <= c_res_current[c]; r++ ) {
                if (r_ptCoord[r] != r_prevPTCoord[r]) {
                    betterResChanged = true;
                    break;
                }
            }

            // Determine if we need to load new brick data.
            // check if we need to re-query the brick / voxel or reuse past 'val'
            if (r_ptCoord[bestRes] != r_prevPTCoord[bestRes]
                || c_renderMode_current[c] == -1
                || resolutionChanged == true
                || betterResChanged
                ) {
                newBrick = true;
                newVoxel = true;
            } else if (c_renderMode_current[c] == 2) {
                newVoxel = true;
            } else if (c_renderMode_current[c] == 0) {
                continue;  // Skip empty bricks
            }

            // ========================================
            // BRICK LOADING AND CACHING
            // ========================================
            
            // check if a new brick is available in the best possible resolution
            if (newBrick) {
                // Query page table for brick location and status
                ivec4 brickCacheInfo = getBrickLocation(p, bestRes, slot, rnd, true, c);
                // check information about the newly queried brick
                // if the res is not at best res, possibly the same as previous brick
                if (brickCacheInfo.w == -1 || brickCacheInfo.w == -2) {
                    // Empty brick - no data available.
                    // we can skip the rest of the loop
                    c_val_current[c] = 0.0;
                    c_renderMode_current[c] = 0;
                    c_minVal[c] = 0.0;
                    continue;
                } else if (brickCacheInfo.w == -3) {
                    // Solid brick - constant maximum value.
                    // we set the value and do not need to query a voxel
                    c_val_current[c] = 1.0;
                    c_renderMode_current[c] = 1;
                    c_maxVal[c] = 1.0;
                    newVoxel = false;
                } else if (brickCacheInfo.w == -4) {
                    // Constant brick - uniform value.
                    // static value -- we set the value and do not need to query a voxel
                    float val = float(brickCacheInfo.x);
                    c_val_current[c] = normalizeIntensity(val, getClim(c));
                    c_renderMode_current[c] = 1;
                    newVoxel = false;
                } else if (brickCacheInfo.w >= 0) {
                    // Voxel brick - variable data, load from cache.
                    // new brick -- we set the coordinate and resolution and need to query a voxel
                    c_res_current[c] = brickCacheInfo.w;
                    c_ptCoord_current[c] = r_ptCoord[c_res_current[c]];
                    c_brickCacheCoord_current[c] = vec3(brickCacheInfo.xyz);
                    c_renderMode_current[c] = 2;
                    newVoxel = true;
                    
                    // Track brick usage for cache management.
                    // we set the usage of the brick based on the channel and the relative distance into the cube
                    if (int(floor(rnd * float(maxChannels))) == c) {
                        setUsage(brickCacheInfo.xyz, t_hit_min_os, t_hit_max_os, t_os, rnd);
                    }
                }
            }
            
            // ========================================
            // VOXEL SAMPLING WITH INTERPOLATION
            // ========================================
            
            // we need to query a new voxel e.g. sample the brick cache
            if (newVoxel) {
                c_voxel_current[c] = r_voxel[c_res_current[c]];

                // we clamp the coordinate to be inside the brick and sample the volume
                reps++;
                
                // Calculate position within the brick (0-31 range)
                vec3 voxelInBrick = mod(c_voxel_current[c], 32.0);
                vec3 clampedVoxelInBrick = clamp(voxelInBrick, 0.5, 31.5);
                // Sample the brick cache texture
                float val = sampleBrick(c_brickCacheCoord_current[c].xyz, clampedVoxelInBrick);

                // ========================================
                // HIGH-QUALITY INTERPOLATION (renderRes == 0)
                // ========================================
                
                // interblock interpolation
                if (renderRes == 0) {
                    // calculate what axis we need to interpolate
                    
                    // Check if we're near brick boundaries (need interpolation)
                    bvec3 clampedMin = lessThan(voxelInBrick, clampedVoxelInBrick);
                    bvec3 clampedMax = greaterThan(voxelInBrick, clampedVoxelInBrick);
                    bvec3 clamped = bvec3(clampedMin.x || clampedMax.x, clampedMin.y || clampedMax.y, clampedMin.z || clampedMax.z);
                    vec3 diff = voxelInBrick - clampedVoxelInBrick;
                    
                    if (any(clampedMin) || any(clampedMax)) {                       
                        int boundaryAxes = int(clamped.x) + int(clamped.y) + int(clamped.z);
                        float f = 0.0;
                                                
                        if (boundaryAxes == 1) {
                            // Linear interpolation across one boundary
                            vec3 otherGlobalVoxelPos = vec3(0,0,0);
                            vec3 otherP = vec3(0,0,0);
                            float otherVoxelVal = 0.0;

                            // Determine which axis we're interpolating across
                            if (clampedMin.x) {
                                otherGlobalVoxelPos = c_voxel_current[c] - vec3(1.0, 0.0, 0.0);
                                otherP = getNormalizedFromVoxel(otherGlobalVoxelPos, c_res_current[c]);
                                f = abs(diff.x);
                            } else if (clampedMax.x) {
                                otherGlobalVoxelPos = c_voxel_current[c] + vec3(1.0, 0.0, 0.0);
                                otherP = getNormalizedFromVoxel(otherGlobalVoxelPos, c_res_current[c]);
                                f = abs(diff.x);
                            } else if (clampedMin.y) {
                                otherGlobalVoxelPos = c_voxel_current[c] - vec3(0.0, 1.0, 0.0);
                                otherP = getNormalizedFromVoxel(otherGlobalVoxelPos, c_res_current[c]);
                                f = abs(diff.y);
                            } else if (clampedMax.y) {
                                otherGlobalVoxelPos = c_voxel_current[c] + vec3(0.0, 1.0, 0.0);
                                otherP = getNormalizedFromVoxel(otherGlobalVoxelPos, c_res_current[c]);
                                f = abs(diff.y);
                            } else if (clampedMin.z) {
                                otherGlobalVoxelPos = c_voxel_current[c] - vec3(0.0, 0.0, 1.0);
                                otherP = getNormalizedFromVoxel(otherGlobalVoxelPos, c_res_current[c]);
                                f = abs(diff.z);
                            } else if (clampedMax.z) {
                                otherGlobalVoxelPos = c_voxel_current[c] + vec3(0.0, 0.0, 1.0); 
                                otherP = getNormalizedFromVoxel(otherGlobalVoxelPos, c_res_current[c]);
                                f = abs(diff.z);
                            }

                            // Sample the neighboring voxel
                            vec3 otherPTcoord = getBrickFromNormalized(otherP, c_res_current[c]);
                            otherPTcoord = getBrickFromVoxel(otherGlobalVoxelPos, c_res_current[c]);
                            vec3 otherVoxelInBrick = mod(otherGlobalVoxelPos, 32.0);
                            otherVoxelInBrick -= diff;

                            // Check if neighbor is outside volume bounds
                            if (otherP.x < 0.0 || otherP.x >= 1.0 || otherP.y < 0.0 || otherP.y >= 1.0 || otherP.z < 0.0 || otherP.z >= 1.0) {
                                otherVoxelVal = val;
                            } else if (otherPTcoord == c_PT_XYZ_adjacent[c].xyz && c_brick_XYZ_adjacent[c].w >= 0.0) {
                                // Use cached adjacent brick
                                otherVoxelVal = sampleNeighbor(ivec4(c_brick_XYZ_adjacent[c]), otherGlobalVoxelPos - diff, c_res_current[c]);
                            } else {
                                // Load new adjacent brick
                                ivec4 otherBrickCacheInfo = ivec4(-1);
                                if (otherPTcoord == c_PT_XYZ_adjacent[c].xyz) {
                                    otherBrickCacheInfo = ivec4(c_brick_XYZ_adjacent[c]);
                                } else {
                                    otherBrickCacheInfo = getBrickLocation(otherP, c_res_current[c], slot, rnd, false, c); 
                                }
                                if (otherBrickCacheInfo.w == -1 || otherBrickCacheInfo.w == -2) {
                                    otherVoxelVal = val;
                                } else if (otherBrickCacheInfo.w == -3) {
                                    otherVoxelVal = 1.0;
                                } else if (otherBrickCacheInfo.w == -4) {
                                    otherVoxelVal = float(otherBrickCacheInfo.x);
                                } else {
                                    otherVoxelVal = sampleNeighbor(otherBrickCacheInfo, otherGlobalVoxelPos - diff, c_res_current[c]);
                                }
                                c_PT_XYZ_adjacent[c] = getBrickFromVoxel(otherGlobalVoxelPos, c_res_current[c]); 
                                c_brick_XYZ_adjacent[c] = vec4(otherBrickCacheInfo);
                            }
                            
                            // Perform linear interpolation
                            float originalVal = val;
                            val = lerp(originalVal, otherVoxelVal, f);                            
                        } else if (boundaryAxes == 2) {
                            // Bilinear interpolation across two boundaries
                            vec3 offA = vec3(0.0);
                            vec3 offB = vec3(0.0);
                            vec2 f = vec2(0.0);

                            // Determine which two axes we're interpolating across
                            if (clamped.x && clamped.y) {
                                offA.x = clampedMin.x ? -1.0 : 1.0;
                                offB.y = clampedMin.y ? -1.0 : 1.0;
                                f = vec2(abs(diff.x), abs(diff.y));
                            } else if (clamped.x && clamped.z) {
                                offA.x = clampedMin.x ? -1.0 : 1.0;
                                offB.z = clampedMin.z ? -1.0 : 1.0;
                                f = vec2(abs(diff.x), abs(diff.z));
                            } else if (clamped.y && clamped.z) {
                                offA.y = clampedMin.y ? -1.0 : 1.0;
                                offB.z = clampedMin.z ? -1.0 : 1.0;
                                f = vec2(abs(diff.y), abs(diff.z));
                            }

                            // Macro for sampling at offset positions
                            #define SAMPLE_AT_OFFSET(OFF, DEST)                                                                     {                                                                                                           vec3 otherGlobalVoxelPos = c_voxel_current[c] + (OFF);                                                  vec3 otherP              = getNormalizedFromVoxel(                                                                                   otherGlobalVoxelPos, c_res_current[c]);                                                                                                                                            if ( any(lessThan(otherP, vec3(0.0)))                                                                     || any(greaterThanEqual(otherP, vec3(1.0))) ) {                                                           DEST = val;                                                                                         } else {                                                                                                    vec3 otherPTcoord      = getBrickFromNormalized(                                                                                    otherP, c_res_current[c]);                                                 vec3 otherVoxelInBrick = mod(otherGlobalVoxelPos, 32.0) - diff;                                                                                                                                                 bool matched = false;                                                                                   if (otherPTcoord == c_PT_X_adjacent[c].xyz && c_brick_X_adjacent[c].w >= 0.0)   {                                                                 DEST = sampleNeighbor(ivec4(c_brick_X_adjacent[c]), otherGlobalVoxelPos - diff, c_res_current[c]);                                           matched = true;                                                                                     } else if (otherPTcoord == c_PT_Y_adjacent[c].xyz && c_brick_Y_adjacent[c].w >= 0.0) {                                                            DEST = sampleNeighbor(ivec4(c_brick_Y_adjacent[c]), otherGlobalVoxelPos - diff, c_res_current[c]);                                           matched = true;                                                                                     } else if (otherPTcoord == c_PT_Z_adjacent[c].xyz && c_brick_Z_adjacent[c].w >= 0.0) {                                                            DEST = sampleNeighbor(ivec4(c_brick_Z_adjacent[c]), otherGlobalVoxelPos - diff, c_res_current[c]);                                           matched = true;                                                                                     } else if (otherPTcoord == c_PT_XYZ_adjacent[c].xyz && c_brick_XYZ_adjacent[c].w >= 0.0) {                                                          DEST = sampleNeighbor(ivec4(c_brick_XYZ_adjacent[c]), otherGlobalVoxelPos - diff, c_res_current[c]);                                         matched = true;                                                                                     }                                                 ivec4 info = ivec4(-1);                                     if (otherPTcoord == c_PT_X_adjacent[c].xyz) { info = ivec4(c_brick_X_adjacent[c]); }                                     else if (otherPTcoord == c_PT_Y_adjacent[c].xyz) { info = ivec4(c_brick_Y_adjacent[c]); }                                     else if (otherPTcoord == c_PT_Z_adjacent[c].xyz) { info = ivec4(c_brick_Z_adjacent[c]); }                                     else if (otherPTcoord == c_PT_XYZ_adjacent[c].xyz) { info = ivec4(c_brick_XYZ_adjacent[c]); }                                     else { info = getBrickLocation(otherP, c_res_current[c], slot, rnd, false, c); }                                                                         if (!matched) {                                                                                             if (info.w == -1 || info.w == -2) {                                                                        DEST = val;                                                                                         } else if (info.w == -3) {                                                                                  DEST = 1.0;                                                                                         } else if (info.w == -4) {                                                                                  DEST = float(info.x);                                                                               } else {                                                                                                    DEST = sampleNeighbor(info, otherGlobalVoxelPos - diff, c_res_current[c]);                                              }                                                                                                       if (abs((OFF).x) > 0.5 && abs((OFF).y) < 0.5 && abs((OFF).z) < 0.5) {                                                         c_PT_X_adjacent[c]  = otherPTcoord;                                                                                 c_brick_X_adjacent[c] = vec4(info);                                                                         } else if (abs((OFF).y) > 0.5 && abs((OFF).x) < 0.5 && abs((OFF).z) < 0.5) {                                                  c_PT_Y_adjacent[c]  = otherPTcoord;                                                                                 c_brick_Y_adjacent[c] = vec4(info);                                                                         } else if (abs((OFF).z) > 0.5 && abs((OFF).x) < 0.5 && abs((OFF).y) < 0.5) {                                                  c_PT_Z_adjacent[c]  = otherPTcoord;                                                                                 c_brick_Z_adjacent[c] = vec4(info);                                                                         } else {                                                                                                              c_PT_XYZ_adjacent[c]     = otherPTcoord;                                                                    c_brick_XYZ_adjacent[c]  = vec4(info);                                                              }                                                                                                           }                                                                                                   }                                                                                                   }
                            
                            // Sample the four corners for bilinear interpolation
                            float v00 = val;
                            float v10; float v01; float v11;
                            SAMPLE_AT_OFFSET(offA, v10);
                            SAMPLE_AT_OFFSET(offB, v01);
                            SAMPLE_AT_OFFSET(offA + offB, v11);

                            val = bilerp(v00, v10, v01, v11, f);

                            #undef SAMPLE_AT_OFFSET

                        } else if (boundaryAxes == 3) {
                            // Trilinear interpolation across all three boundaries
                            
                            vec3 offA = vec3(0.0);
                            vec3 offB = vec3(0.0);
                            vec3 offC = vec3(0.0);
                            vec3 f = vec3(0.0);

                            offA.x = clampedMin.x ? -1.0 : 1.0;
                            offB.y = clampedMin.y ? -1.0 : 1.0;
                            offC.z = clampedMin.z ? -1.0 : 1.0;

                            f = vec3(abs(diff.x), abs(diff.y), abs(diff.z));

                            // Macro for sampling at offset positions
                            #define SAMPLE_AT_OFFSET(OFF, DEST)                                 {                                     vec3 otherGlobalVoxelPos = c_voxel_current[c] + (OFF);                                     vec3 otherP = getNormalizedFromVoxel(otherGlobalVoxelPos, c_res_current[c]);                                     if (any(lessThan(otherP, vec3(0.0))) || any(greaterThanEqual(otherP, vec3(1.0)))) {                                         DEST = val;                                     } else {                                         vec3 otherPTcoord      = getBrickFromNormalized(otherP, c_res_current[c]);                                                     vec3 otherVoxelInBrick = mod(otherGlobalVoxelPos, 32.0) - diff;                                             if (otherPTcoord == c_PT_X_adjacent[c] && c_brick_X_adjacent[c].w >= 0.0)   {                                                                     DEST = sampleNeighbor(ivec4(c_brick_X_adjacent[c]), otherGlobalVoxelPos - diff, c_res_current[c]);                                           } else if (otherPTcoord == c_PT_Y_adjacent[c].xyz && c_brick_Y_adjacent[c].w >= 0.0) {                                                                DEST = sampleNeighbor(ivec4(c_brick_Y_adjacent[c]), otherGlobalVoxelPos - diff, c_res_current[c]);                                           } else if (otherPTcoord == c_PT_Z_adjacent[c].xyz && c_brick_Z_adjacent[c].w >= 0.0) {                                                                DEST = sampleNeighbor(ivec4(c_brick_Z_adjacent[c]), otherGlobalVoxelPos - diff, c_res_current[c]);                                           } else if (otherPTcoord == c_PT_XYZ_adjacent[c].xyz && c_brick_XYZ_adjacent[c].w >= 0.0) {                                                              DEST = sampleNeighbor(ivec4(c_brick_XYZ_adjacent[c]), otherGlobalVoxelPos - diff, c_res_current[c]);                                         } else {                                                                                                           ivec4 otherBrickCacheInfo = getBrickLocation(otherP, c_res_current[c], slot, rnd, false, c);                                             vec3 otherVoxelInBrick = mod(otherGlobalVoxelPos, 32.0) - diff;                                             if (otherBrickCacheInfo.w == -1 || otherBrickCacheInfo.w == -2) {                                                 DEST = val;                                             } else if (otherBrickCacheInfo.w == -3) {                                                 DEST = 1.0;                                             } else if (otherBrickCacheInfo.w == -4) {                                                 DEST = float(otherBrickCacheInfo.x);                                             } else {                                                 DEST = sampleNeighbor(otherBrickCacheInfo, otherGlobalVoxelPos - diff, c_res_current[c]);                                             }                                         }                                     }                                 }
                            
                            // Sample all eight corners for trilinear interpolation
                            float v000 = val;
                            float v100; float v010; float v001; float v110; float v101; float v011; float v111;
                            SAMPLE_AT_OFFSET(offA, v100);
                            SAMPLE_AT_OFFSET(offB, v010);
                            SAMPLE_AT_OFFSET(offC, v001);
                            SAMPLE_AT_OFFSET(offA + offB, v110);
                            SAMPLE_AT_OFFSET(offA + offC, v101);
                            SAMPLE_AT_OFFSET(offB + offC, v011);
                            SAMPLE_AT_OFFSET(offA + offB + offC, v111);

                            val = trilerp(v000, v100, v010, v001, v110, v101, v011, v111, f);

                            #undef SAMPLE_AT_OFFSET
                            
                        }

                    } else {
                        // No boundary interpolation needed - clear adjacent brick cache.
                        // no adjacent bricks -> reset the adjacent trackers
                        c_PT_X_adjacent[c] = c_PT_Y_adjacent[c] = c_PT_Z_adjacent[c] = c_PT_XYZ_adjacent[c] = vec3(-1.0);
                        c_brick_X_adjacent[c] = c_brick_Y_adjacent[c] = c_brick_Z_adjacent[c] = c_brick_XYZ_adjacent[c] = vec4(-1.0);
                    }
                }

                // ========================================
                // VALUE NORMALIZATION AND TRACKING
                // ========================================
                
                // Normalize value to 0-1 range using channel-specific contrast limits.
                // we normalize the (accumulated) value to the range of the color channel
                c_val_current[c] = normalizeIntensity(val, getClim(c));

                // Track min/max values for MIP/MinIP rendering.
                // update the min and max values for the min/max projection
                if (c_minVal[c] == -1.0) {
                    c_minVal[c] = c_val_current[c];
                } else {
                    c_minVal[c] = min(c_minVal[c], c_val_current[c]);
                }
                c_maxVal[c] = max(c_maxVal[c], c_val_current[c]);

            }

            // ========================================
            // BRICK REQUEST GENERATION
            // ========================================
            
            // Request higher resolution bricks if we're using lower resolution than optimal.
            // potentially overwrite brick request
            // Never finer than minRequestRes; nothing when rendering finer data already.
            int requestRes = max(bestRes, minRequestRes);
            if (!overWrittenRequest 
                && c_res_current[c] != requestRes
                && c_res_current[c] >= minRequestRes
                && c_val_current[c] > 0.0
                && c_renderMode_current[c] == 2
                && int(floor(rnd * float(maxChannels))) == c) {
                setBrickRequest(p, requestRes, slot, rnd);
                overWrittenRequest = true;
            }

            // ========================================
            // CHANNEL COMPOSITING
            // ========================================
            
            // Accumulate this channel's contribution.
            // sum up the values onto the slice values
            total += c_val_current[c];
            if (u_renderstyle == 3) {
                rgbCombo += c_val_current[c] * res_color[targetRes];
            } else if (u_renderstyle == 4) {
                rgbCombo += c_val_current[c] * res_color[c_res_current[c]];
            } else {
                rgbCombo += c_val_current[c] * c_color[c];
            }

        }

        // ========================================
        // FRONT-TO-BACK COMPOSITING
        // ========================================
        
        // Clamp total intensity and calculate alpha.
        // add the calculated slice to the total color
        total = clamp(total, 0.0, 1.0);
        // The layer opacity sets the opacity of one fully bright level-0 voxel to
        // N^(opacity - 1), N the largest extent: 1 = a single voxel is opaque,
        // 0 = a bright line across the whole volume is ~63% opaque. Corrected for the
        // voxels this step crosses, so it does not depend on step or volume size.
        float voxelAlpha = total * pow(voxelEdge, opacity - 1.0);
        float voxelsCrossed = length(dp * vec3(voxelExtents));
        sliceAlpha = 1.0 - pow(1.0 - voxelAlpha, voxelsCrossed);
        sliceColor = rgbCombo;

        // Front-to-back alpha blending
        outColor.rgb += sliceAlpha * alphaMultiplicator * sliceColor;
        outColor.a += sliceAlpha * alphaMultiplicator;
        alphaMultiplicator *= (1.0 - sliceAlpha);

        // Early termination for opaque regions (standard rendering only).
        // check if we can exit early
        if (outColor.a > 0.99 && u_renderstyle == 2) { break; }
        if (isProjectionSettled && (u_renderstyle == 0 || u_renderstyle == 1)) { break; }

        // ========================================
        // ADVANCE RAY POSITION
        // ========================================
        
        // Move to next sample position
        t += dt;
        p += dp;
        t_os += dt;
    }

    // ========================================
    // RENDERING STYLE POST-PROCESSING
    // ========================================
    
    if (u_renderstyle == 1) { 
        // Minimum Intensity Projection (MinIP)
        // Shows the minimum value encountered along each ray
        outColor = vec4(0.0);
        for (int c = 0; c < 7; c++) {
            if (c_color[c] != vec3(0.0, 0.0, 0.0)) {
                outColor.rgb += c_minVal[c] * c_color[c];
                outColor.a += c_minVal[c];
            }
        }
    } else if (u_renderstyle == 0) { 
        // Maximum Intensity Projection (MIP)
        // Shows the maximum value encountered along each ray
        outColor = vec4(0.0);
        for (int c = 0; c < 7; c++) {
            if (c_color[c] != vec3(0.0, 0.0, 0.0)) {
                outColor.rgb += c_maxVal[c] * c_color[c];
            }
        }
        outColor.a = 1.0;
    }

    // ========================================
    // FINAL OUTPUT
    // ========================================
    
    // Convert from linear to sRGB color space and set all render targets
    gColor = vec4(linear_to_srgb(outColor.r), 
                  linear_to_srgb(outColor.g), 
                  linear_to_srgb(outColor.b), 
                  outColor.a);
    
}
`, St = {
	uniforms: {
		u_size: { value: new F(1, 1, 1) },
		clim0: { value: new P(.2, .8) },
		clim1: { value: new P(.2, .8) },
		clim2: { value: new P(.2, .8) },
		clim3: { value: new P(.2, .8) },
		clim4: { value: new P(.2, .8) },
		clim5: { value: new P(.2, .8) },
		clim6: { value: new P(.2, .8) },
		clim7: { value: new P(.2, .8) },
		xClip: { value: new P(0, 1e6) },
		yClip: { value: new P(0, 1e6) },
		zClip: { value: new P(0, 1e6) },
		u_window_size: { value: new P(1, 1) },
		u_vol_scale: { value: new F(1, 1, 1) },
		u_renderstyle: { value: 2 },
		u_orthographic: { value: !1 },
		brickCacheTex: {
			type: "sampler3D",
			value: null
		},
		pageTableTex: {
			type: "usampler3D",
			value: null
		},
		color0: { value: new N(0, 0, 0) },
		color1: { value: new N(0, 0, 0) },
		color2: { value: new N(0, 0, 0) },
		color3: { value: new N(0, 0, 0) },
		color4: { value: new N(0, 0, 0) },
		color5: { value: new N(0, 0, 0) },
		color6: { value: new N(0, 0, 0) },
		channelMapping: { value: [
			-1,
			-1,
			-1,
			-1,
			-1,
			-1,
			-1
		] },
		resGlobal: { value: new P(0, 9) },
		res0: { value: new P(0, 9) },
		res1: { value: new P(0, 9) },
		res2: { value: new P(0, 9) },
		res3: { value: new P(0, 9) },
		res4: { value: new P(0, 9) },
		res5: { value: new P(0, 9) },
		res6: { value: new P(0, 9) },
		maxChannels: { value: 0 },
		lodFactor: { value: 1 },
		near: { value: .1 },
		far: { value: 1e4 },
		opacity: { value: 1 },
		volumeCount: { value: 0 },
		boxSize: { value: new F(1, 1, 1) },
		renderRes: { value: 1e3 },
		minRequestRes: { value: 0 },
		voxelExtents: { value: new F(1, 1, 1) },
		anchor0: { value: new F(0, 0, 0) },
		anchor1: { value: new F(0, 0, 0) },
		anchor2: { value: new F(0, 0, 0) },
		anchor3: { value: new F(0, 0, 0) },
		anchor4: { value: new F(0, 0, 0) },
		anchor5: { value: new F(0, 0, 0) },
		anchor6: { value: new F(0, 0, 0) },
		anchor7: { value: new F(0, 0, 0) },
		anchor8: { value: new F(0, 0, 0) },
		anchor9: { value: new F(0, 0, 0) },
		scale0: { value: new F(1, 1, 1) },
		scale1: { value: new F(2, 2, 2) },
		scale2: { value: new F(4, 4, 4) },
		scale3: { value: new F(8, 8, 8) },
		scale4: { value: new F(16, 16, 16) },
		scale5: { value: new F(32, 32, 32) },
		scale6: { value: new F(64, 64, 64) },
		scale7: { value: new F(128, 128, 128) },
		scale8: { value: new F(256, 256, 256) },
		scale9: { value: new F(512, 512, 512) }
	},
	vertexShader: bt,
	fragmentShader: xt
};
function $(e) {
	S(o.DEBUG) && console.warn(`%cRM: ${e}`, "background: orange; color: white; padding: 2px; border-radius: 3px;");
}
function Ct(e) {
	let t = e / 255;
	return t <= .04045 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
}
function wt([e, t], [n, r]) {
	let i = r - n || 1;
	return [(e - n) / i, (t - n) / i];
}
function Tt(e, t, n, r) {
	let i = t * Math.PI / 180, a = r[4], o = Math.max(r[2], r[3], r[4]);
	return e * 2 * Math.tan(i / 2) * a * 256 / (n * o);
}
function Et(e, t, n) {
	let r = (n) => {
		let r = t.indexOf(n);
		return e[r === -1 ? t.indexOf(n.toUpperCase()) : r];
	};
	return [
		[0, n[0] * r("x")],
		[0, n[5] * r("y")],
		[0, n[10] * r("z")]
	];
}
function Dt(e, t, n) {
	let [r, i] = t;
	if (!Array.isArray(e) || !(i > r)) return [-1, 1e5];
	let a = (e) => (e - r) / (i - r) * n;
	return [a(e[0]), a(e[1])];
}
var Ot = class {
	constructor() {
		$("Initializing VolumeRenderManager"), this.uniforms = null, this.shader = null, this.meshScale = [
			1,
			1,
			1
		], this.geometrySize = [
			1,
			1,
			1
		], this.boxSize = [
			1,
			1,
			1
		], this.zarrInit = !1, this.channelsVisible = [], this.channelTargetC = [], this.zarrStoreNumResolutions = null, this.channelMaxResolutionIndex = [], this.colors = [], this.contrastLimits = [], this.layerTransparency = 1, this.xSlice = null, this.ySlice = null, this.zSlice = null, this.clippingBounds = [
			[0, 1],
			[0, 1],
			[0, 1]
		], this.originalScale = [
			1,
			1,
			1
		], this.physicalDimensions = [
			1,
			1,
			1
		], this.maxResolution = [
			1,
			1,
			1
		], this.finestRes = 0, this.lodFactor = 1, this.initializeShader();
	}
	initializeShader() {
		$("Initializing shader"), this.shader = St, this.uniforms = se.clone(this.shader.uniforms);
	}
	extractRenderingSettingsFromProps(e) {
		let { images: t = {}, imageLayerScopes: n = [], imageLayerCoordination: r = [{}], imageChannelScopesByLayer: i = {}, imageChannelCoordination: a = [{}], spatialRenderingMode: o } = e, s = n[0];
		if (!s) return $("Extracting rendering settings from props - no layer scope"), { valid: !1 };
		let c = i[s], l = r[0][s], d = a[0][s], f = t[s]?.image?.instance?.getData();
		if (!f) return $("Extracting rendering settings from props - no image data"), { valid: !1 };
		if (!d[c?.[0]][u.SPATIAL_CHANNEL_WINDOW]) return $("Extracting rendering settings from props - no channel window set"), { valid: !1 };
		let p = t[s].image.instance, m = o === "3D", h = l[u.PHOTOMETRIC_INTERPRETATION] === "RGB", g = l[u.SPATIAL_LAYER_VISIBLE], _ = l[u.SPATIAL_LAYER_OPACITY], v = h ? [
			[
				255,
				0,
				0
			],
			[
				0,
				255,
				0
			],
			[
				0,
				0,
				255
			]
		] : c.map((e) => d[e][u.SPATIAL_CHANNEL_COLOR]), y = h ? [
			[0, 255],
			[0, 255],
			[0, 255]
		] : c.map((e) => d[e][u.SPATIAL_CHANNEL_WINDOW] || [0, 255]), b = h ? [
			g && !0,
			g && !0,
			g && !0
		] : c.map((e) => g && d[e][u.SPATIAL_CHANNEL_VISIBLE]), x = h ? [
			g && !0,
			g && !0,
			g && !0
		] : c.map((e) => g && p.getChannelIndex(d[e][u.SPATIAL_TARGET_C])), S = h ? [
			g && null,
			g && null,
			g && null
		] : c.map((e) => d[e][u.SPATIAL_MAX_RESOLUTION]), C = l[u.SPATIAL_SLICE_X] ?? null, w = l[u.SPATIAL_SLICE_Y] ?? null, T = l[u.SPATIAL_SLICE_Z] ?? null, E = l[u.SPATIAL_LOD_FACTOR] ?? 1, D = Array.isArray(f) ? f[0] : f, O = Et(D.shape, D.labels, p.getModelMatrix()), k = t[s].image.loaders[0].channels;
		return $("Extracting rendering settings from props - success"), {
			valid: !0,
			channelsVisible: b,
			allChannels: k,
			channelTargetC: x,
			channelMaxResolutionIndex: S,
			data: f,
			colors: v,
			contrastLimits: y,
			is3dMode: m,
			layerTransparency: _,
			xSlice: C,
			ySlice: w,
			zSlice: T,
			clippingBounds: O,
			lodFactor: E
		};
	}
	updateFromProps(e) {
		let t = this.extractRenderingSettingsFromProps(e);
		return t.valid ? (this.channelsVisible = t.channelsVisible, this.channelTargetC = t.channelTargetC, this.channelMaxResolutionIndex = t.channelMaxResolutionIndex, this.colors = t.colors, this.contrastLimits = t.contrastLimits, this.renderingMode = t.renderingMode, this.layerTransparency = t.layerTransparency, this.xSlice = t.xSlice, this.ySlice = t.ySlice, this.zSlice = t.zSlice, this.clippingBounds = t.clippingBounds, this.lodFactor = t.lodFactor, $(`lodFactor ${t.lodFactor}`), $("Updating from props - success"), !0) : ($("Updating from props - invalid settings"), !1);
	}
	getImageSettings() {
		return {
			channelsVisible: this.channelsVisible,
			channelTargetC: this.channelTargetC,
			channelMaxResolutionIndex: this.channelMaxResolutionIndex,
			colors: this.colors,
			contrastLimits: this.contrastLimits,
			layerTransparency: this.layerTransparency,
			xSlice: this.xSlice,
			ySlice: this.ySlice,
			zSlice: this.zSlice,
			lodFactor: this.lodFactor
		};
	}
	updateRendering({ zarrStoreShapes: e, originalScaleXYZ: t, physicalDimensionsXYZ: n, maxResolutionXYZ: r, boxDimensionsXYZ: i, normalizedScaleXYZ: a, bcTHREE: o, ptTHREE: s }) {
		if ($("Updating rendering"), this.channelTargetC.findIndex((e, t) => this.channelsVisible[t]), !Array.isArray(e) || e.length === 0) return null;
		let c = e[0], l = {
			xLength: c[4] || 1,
			yLength: c[3] || 1,
			zLength: c[2] || 1
		}, u = [], d = [];
		if (this.channelTargetC.forEach((e, t) => {
			this.channelsVisible[t], d.push([
				Ct(this.colors[t][0]),
				Ct(this.colors[t][1]),
				Ct(this.colors[t][2]),
				+!!this.channelsVisible[t]
			]), C.debug("colorsSave", d);
		}), !this.zarrInit) {
			this.originalScale = t, this.physicalDimensions = n, this.maxResolution = r;
			let e = i;
			this.normalizedScale = a, this.meshScale = [
				this.originalScale[0] / this.originalScale[0],
				this.originalScale[1] / this.originalScale[0],
				this.originalScale[2] / this.originalScale[0]
			], this.geometrySize = e, this.boxSize = e, C.debug("this.boxSize", this.boxSize), C.debug("this.geometrySize", this.geometrySize), C.debug("this.meshScale", this.meshScale), C.debug("this.originalScale", this.originalScale), C.debug("this.physicalDimensions", this.physicalDimensions), C.debug("this.maxResolution", this.maxResolution), C.debug("scaledResolution", e), this.zarrInit = !0;
		}
		return this.updateUniforms(u, l, this.renderingMode, d, this.layerTransparency, this.xSlice, this.ySlice, this.zSlice, o, s), {
			uniforms: this.uniforms,
			shader: this.shader,
			meshScale: this.meshScale,
			geometrySize: this.geometrySize,
			boxSize: this.boxSize
		};
	}
	updateUniforms(e, t, n, r, i, a, o, s, c, l) {
		$("Updating uniforms"), this.uniforms.boxSize.value.set(this.boxSize[0], this.boxSize[1], this.boxSize[2]), this.uniforms.brickCacheTex.value = c, this.uniforms.pageTableTex.value = l, this.uniforms.near.value = .1, this.uniforms.far.value = 3e3, this.uniforms.opacity.value = i, this.uniforms.volumeCount.value = e.length, this.uniforms.u_size.value.set(t.xLength, t.yLength, t.zLength), this.uniforms.u_window_size.value.set(0, 0), this.uniforms.u_vol_scale.value.set(1 / t.xLength, 1 / t.yLength, 1 / t.zLength * 2), this.uniforms.xClip.value.set(...Dt(a, this.clippingBounds[0], this.boxSize[0])), this.uniforms.yClip.value.set(...Dt(o, this.clippingBounds[1], this.boxSize[1])), this.uniforms.zClip.value.set(...Dt(s, this.clippingBounds[2], this.boxSize[2])), this.uniforms.color0.value.set(r.length > 0 ? r[0][0] : null, r.length > 0 ? r[0][1] : null, r.length > 0 ? r[0][2] : null, r.length > 0 ? r[0][3] : null), this.uniforms.color1.value.set(r.length > 1 ? r[1][0] : null, r.length > 1 ? r[1][1] : null, r.length > 1 ? r[1][2] : null, r.length > 1 ? r[1][3] : null), this.uniforms.color2.value.set(r.length > 2 ? r[2][0] : null, r.length > 2 ? r[2][1] : null, r.length > 2 ? r[2][2] : null, r.length > 2 ? r[2][3] : null), this.uniforms.color3.value.set(r.length > 3 ? r[3][0] : null, r.length > 3 ? r[3][1] : null, r.length > 3 ? r[3][2] : null, r.length > 3 ? r[3][3] : null), this.uniforms.color4.value.set(r.length > 4 ? r[4][0] : null, r.length > 4 ? r[4][1] : null, r.length > 4 ? r[4][2] : null, r.length > 4 ? r[4][3] : null), this.uniforms.color5.value.set(r.length > 5 ? r[5][0] : null, r.length > 5 ? r[5][1] : null, r.length > 5 ? r[5][2] : null, r.length > 5 ? r[5][3] : null), this.uniforms.color6.value.set(r.length > 6 ? r[6][0] : null, r.length > 6 ? r[6][1] : null, r.length > 6 ? r[6][2] : null, r.length > 6 ? r[6][3] : null);
		for (let e = 0; e < 7; e++) typeof this.channelMaxResolutionIndex[e] == "number" && this.uniforms[`res${e}`].value.set(Math.max(this.finestRes, this.channelMaxResolutionIndex[e]), this.zarrStoreNumResolutions - 1);
	}
	setChannelMapping(e) {
		$("setting channel mapping"), C.debug("channelMapping", e), this.uniforms.channelMapping.value = e;
	}
	setZarrUniforms(e, t) {
		$("setting zarr uniforms"), C.debug("zarrStore", e), C.debug("PT", t);
		for (let n = 0; n <= 9; n++) t.anchors && t.anchors[n] ? this.uniforms[`anchor${n}`].value.set(t.anchors[n][0] || 0, t.anchors[n][1] || 0, t.anchors[n][2] || 0) : (C.debug("anchor", n, "does not exist"), this.uniforms[`anchor${n}`].value.set(0, 0, 0)), e.scales && e.scales[n] ? this.uniforms[`scale${n}`].value.set(e.scales[n][0] || 1, e.scales[n][1] || 1, e.scales[n][2] || 1) : C.debug("scale", n, "does not exist");
		C.debug("zarrStore.brickLayout", e.brickLayout), this.zarrStoreNumResolutions = e.brickLayout.length, this.finestRes = e.finestLevel ?? 0;
		for (let t = 0; t < 7; t++) this.uniforms[`res${t}`].value.set(this.finestRes, e.brickLayout.length - 1);
		this.uniforms.resGlobal.value.set(this.finestRes, e.brickLayout.length - 1), this.uniforms.voxelExtents.value.set(e.shapes[0][4], e.shapes[0][3], e.shapes[0][2]), this.uniforms.maxChannels.value = Math.min(e.channelCount, 7), C.debug("this.channelsVisible", this.channelsVisible), C.debug("zarrStore.shapes[0]", e.shapes[0]), C.debug("PT", t), C.debug("uniforms", this.uniforms);
	}
}, kt = Math.PI / 180, At = {
	position: [
		0,
		0,
		4
	],
	target: [
		0,
		0,
		0
	],
	up: [
		0,
		1,
		0
	]
}, jt = 15;
function Mt([e, t, n, r], [i, a, o]) {
	let s = 2 * (t * o - n * a), c = 2 * (n * i - e * o), l = 2 * (e * a - t * i);
	return [
		i + r * s + (t * l - n * c),
		a + r * c + (n * s - e * l),
		o + r * l + (e * c - t * s)
	];
}
function Nt(e, t) {
	return Array.isArray(e) && e.length === t && e.every(Number.isFinite);
}
function Pt({ physicalSize: e, boxExtent: t, origin: n = [
	0,
	0,
	0
], metersPerUnit: r = null }) {
	if (!Nt(e, 3) || !Nt(t, 3)) return null;
	let i = e[0] / t[0];
	return !(i > 0) || !Number.isFinite(i) ? null : {
		worldPerScene: i,
		boxExtent: t,
		origin: Nt(n, 3) ? n : [
			0,
			0,
			0
		],
		metersPerUnit: r > 0 ? r : null
	};
}
function Ft(e, { worldPerScene: t, boxExtent: n, origin: r }) {
	return e.map((e, i) => (e - r[i]) / t - n[i] / 2);
}
function It(e, { worldPerScene: t, boxExtent: n, origin: r }) {
	return e.map((e, i) => r[i] + (e + n[i] / 2) * t);
}
function Lt(e, t, n) {
	if (!e || !t) return null;
	let { position: r, quaternion: i, projectionScale: a, metersPerUnit: o } = e;
	if (!Nt(r, 3) || !Nt(i, 4) || !(a > 0) || !Number.isFinite(a)) return null;
	let s = Math.hypot(...i);
	if (!(s > 0)) return null;
	let c = i.map((e) => e / s), l = o > 0 && t.metersPerUnit ? o / t.metersPerUnit : 1, u = Ft(r.map((e) => e * l), t), d = a * l / t.worldPerScene / (2 * Math.tan(n * kt / 2)), f = Mt(c, [
		0,
		0,
		d
	]);
	return {
		position: u.map((e, t) => e + f[t]),
		target: u,
		up: Mt(c, [
			0,
			1,
			0
		]),
		distance: d
	};
}
function Rt({ position: e, target: t, quaternion: n, fovDegrees: r }, i) {
	let a = Math.hypot(...e.map((e, n) => e - t[n])) * 2 * Math.tan(r * kt / 2);
	return {
		position: It(t, i),
		quaternion: [...n],
		projectionScale: a * i.worldPerScene,
		fovDegrees: r,
		...i.metersPerUnit ? { metersPerUnit: i.metersPerUnit } : {}
	};
}
function zt(e) {
	let t = (e, t) => Math.round(e * 10 ** t) / 10 ** t + 0;
	return {
		...e,
		position: e.position.map((e) => t(e, 3)),
		quaternion: e.quaternion.map((e) => t(e, 6)),
		projectionScale: t(e.projectionScale, 3),
		fovDegrees: t(e.fovDegrees, 3)
	};
}
var Bt = "//\nvarying vec2 vUv;\nvoid main() {\n    vUv = uv;\n    gl_Position = vec4(position, 1.0);\n}\n", Vt = "//\n// Input texture to blur\nuniform sampler2D tDiffuse;\n// Resolution of the texture (width, height)\nuniform vec2 resolution;\n// Blur strength: 1=no blur, 2-3=3x3 kernel, 4-5=5x5 kernel, 6+=7x7 kernel\nuniform int gaussian;\n// Texture coordinates for current pixel\nvarying vec2 vUv;\n\n/**\n * No blur - returns the original pixel color\n */\nvec4 noGaussian() {\n    vec4 color = texture2D(tDiffuse, vUv);\n    return color;\n}\n\n/**\n * Applies 3x3 Gaussian blur kernel\n * Samples 9 pixels in a 3x3 grid around the current pixel\n * Weights are based on 2D Gaussian distribution\n */\nvec4 gaussian3(vec2 texel) {\n    vec4 color = vec4(0.0);\n\n    // Top row: weights [0.0625, 0.125, 0.0625]\n    color += texture2D(tDiffuse, vUv + texel * vec2(-1.0, -1.0)) * 0.0625;\n    color += texture2D(tDiffuse, vUv + texel * vec2( 0.0, -1.0)) * 0.125;\n    color += texture2D(tDiffuse, vUv + texel * vec2( 1.0, -1.0)) * 0.0625;\n\n    // Middle row: weights [0.125, 0.25, 0.125] (center pixel gets highest weight)\n    color += texture2D(tDiffuse, vUv + texel * vec2(-1.0,  0.0)) * 0.125;\n    color += texture2D(tDiffuse, vUv + texel * vec2( 0.0,  0.0)) * 0.25;\n    color += texture2D(tDiffuse, vUv + texel * vec2( 1.0,  0.0)) * 0.125;\n\n    // Bottom row: weights [0.0625, 0.125, 0.0625]\n    color += texture2D(tDiffuse, vUv + texel * vec2(-1.0,  1.0)) * 0.0625;\n    color += texture2D(tDiffuse, vUv + texel * vec2( 0.0,  1.0)) * 0.125;\n    color += texture2D(tDiffuse, vUv + texel * vec2( 1.0,  1.0)) * 0.0625;\n\n    return color;\n}\n\n/**\n * Applies 5x5 Gaussian blur kernel\n * Samples 25 pixels in a 5x5 grid around the current pixel\n * Weights sum to 1.0 (273/273) for proper normalization\n */\nvec4 gaussian5(vec2 texel) {\n    vec4 color = vec4(0.0);\n\n    // Row 1: weights [1/273, 4/273, 7/273, 4/273, 1/273]\n    color += texture2D(tDiffuse, vUv + texel * vec2(-2.0, -2.0)) * 1.0/273.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2(-1.0, -2.0)) * 4.0/273.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2( 0.0, -2.0)) * 7.0/273.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2( 1.0, -2.0)) * 4.0/273.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2( 2.0, -2.0)) * 1.0/273.0;\n    \n    // Row 2: weights [4/273, 16/273, 26/273, 16/273, 4/273]\n    color += texture2D(tDiffuse, vUv + texel * vec2(-2.0, -1.0)) * 4.0/273.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2(-1.0, -1.0)) * 16.0/273.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2( 0.0, -1.0)) * 26.0/273.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2( 1.0, -1.0)) * 16.0/273.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2( 2.0, -1.0)) * 4.0/273.0;\n\n    // Row 3 (center): weights [7/273, 26/273, 41/273, 26/273, 7/273]\n    color += texture2D(tDiffuse, vUv + texel * vec2(-2.0,  0.0)) * 7.0/273.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2(-1.0,  0.0)) * 26.0/273.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2( 0.0,  0.0)) * 41.0/273.0; // Center pixel\n    color += texture2D(tDiffuse, vUv + texel * vec2( 1.0,  0.0)) * 26.0/273.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2( 2.0,  0.0)) * 7.0/273.0;\n    \n    // Row 4: weights [4/273, 16/273, 26/273, 16/273, 4/273]\n    color += texture2D(tDiffuse, vUv + texel * vec2(-2.0,  1.0)) * 4.0/273.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2(-1.0,  1.0)) * 16.0/273.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2( 0.0,  1.0)) * 26.0/273.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2( 1.0,  1.0)) * 16.0/273.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2( 2.0,  1.0)) * 4.0/273.0;\n    \n    // Row 5: weights [1/273, 4/273, 7/273, 4/273, 1/273]\n    color += texture2D(tDiffuse, vUv + texel * vec2(-2.0,  2.0)) * 1.0/273.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2(-1.0,  2.0)) * 4.0/273.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2( 0.0,  2.0)) * 7.0/273.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2( 1.0,  2.0)) * 4.0/273.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2( 2.0,  2.0)) * 1.0/273.0;\n\n    return color;\n}\n\n/**\n * Applies 7x7 Gaussian blur kernel\n * Samples 49 pixels in a 7x7 grid around the current pixel\n * Weights sum to 1.0 (1003/1003) for proper normalization\n * Creates the strongest blur effect\n */\nvec4 gaussian7(vec2 texel) {\n    vec4 color = vec4(0.0);\n\n    // Row 1: weights [0, 0, 1/1003, 2/1003, 1/1003, 0, 0]\n    color += texture2D(tDiffuse, vUv + texel * vec2(-1.0, -3.0)) * 1.0/1003.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2( 0.0, -3.0)) * 2.0/1003.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2( 1.0, -3.0)) * 1.0/1003.0;\n\n    // Row 2: weights [0, 3/1003, 13/1003, 22/1003, 13/1003, 3/1003, 0]\n    color += texture2D(tDiffuse, vUv + texel * vec2(-2.0, -2.0)) * 3.0/1003.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2(-1.0, -2.0)) * 13.0/1003.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2( 0.0, -2.0)) * 22.0/1003.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2( 1.0, -2.0)) * 13.0/1003.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2( 2.0, -2.0)) * 3.0/1003.0;\n\n    // Row 3: weights [1/1003, 13/1003, 59/1003, 97/1003, 59/1003, 13/1003, 1/1003]\n    color += texture2D(tDiffuse, vUv + texel * vec2(-3.0, -1.0)) * 1.0/1003.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2(-2.0, -1.0)) * 13.0/1003.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2(-1.0, -1.0)) * 59.0/1003.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2( 0.0, -1.0)) * 97.0/1003.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2( 1.0, -1.0)) * 59.0/1003.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2( 2.0, -1.0)) * 13.0/1003.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2( 3.0, -1.0)) * 1.0/1003.0;\n    \n    // Row 4 (center): weights [2/1003, 22/1003, 97/1003, 159/1003, 97/1003, 22/1003, 2/1003]\n    color += texture2D(tDiffuse, vUv + texel * vec2(-3.0,  0.0)) * 2.0/1003.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2(-2.0,  0.0)) * 22.0/1003.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2(-1.0,  0.0)) * 97.0/1003.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2( 0.0,  0.0)) * 159.0/1003.0; // Center pixel\n    color += texture2D(tDiffuse, vUv + texel * vec2( 1.0,  0.0)) * 97.0/1003.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2( 2.0,  0.0)) * 22.0/1003.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2( 3.0,  0.0)) * 2.0/1003.0;\n    \n    // Row 5: weights [1/1003, 13/1003, 59/1003, 97/1003, 59/1003, 13/1003, 1/1003]\n    color += texture2D(tDiffuse, vUv + texel * vec2(-3.0,  1.0)) * 1.0/1003.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2(-2.0,  1.0)) * 13.0/1003.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2(-1.0,  1.0)) * 59.0/1003.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2( 0.0,  1.0)) * 97.0/1003.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2( 1.0,  1.0)) * 59.0/1003.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2( 2.0,  1.0)) * 13.0/1003.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2( 3.0,  1.0)) * 1.0/1003.0;\n    \n    // Row 6: weights [0, 3/1003, 13/1003, 22/1003, 13/1003, 3/1003, 0]\n    color += texture2D(tDiffuse, vUv + texel * vec2(-2.0,  2.0)) * 3.0/1003.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2(-1.0,  2.0)) * 13.0/1003.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2( 0.0,  2.0)) * 22.0/1003.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2( 1.0,  2.0)) * 13.0/1003.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2( 2.0,  2.0)) * 3.0/1003.0;\n\n    // Row 7: weights [0, 0, 1/1003, 2/1003, 1/1003, 0, 0]\n    color += texture2D(tDiffuse, vUv + texel * vec2(-1.0,  3.0)) * 1.0/1003.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2( 0.0,  3.0)) * 2.0/1003.0;\n    color += texture2D(tDiffuse, vUv + texel * vec2( 1.0,  3.0)) * 1.0/1003.0;\n\n    return color;\n}\n\n/**\n * Main fragment shader function\n * Determines which blur kernel to apply based on the 'gaussian' uniform\n */\nvoid main() {\n    // Calculate the size of one texel (pixel) in texture coordinates\n    vec2 texel = 1.0 / resolution;\n    \n    // Initialize output color (this line appears to be unused/debug code)\n    vec4 color = vec4(1.0, 0.0, 0.0, 0.0);\n\n    // TODO: remove these variables since not used\n    bool left = vUv.x < 0.5;\n    bool top = vUv.y < 0.5;\n\n    if (gaussian > 1 && gaussian <= 3) {\n        // Apply 3x3 Gaussian blur for values 2-3\n        color = gaussian3(texel);\n    } else if (gaussian > 3 && gaussian <= 5) {\n        // Apply 5x5 Gaussian blur for values 4-5\n        color = gaussian5(texel);\n    } else if (gaussian > 5) {\n        // Apply 7x7 Gaussian blur for values 6 and above\n        color = gaussian7(texel);\n    } else {\n        // No blur for value 1 or less\n        color = noGaussian();\n    }\n\n    // Output the final blurred color\n    gl_FragColor = color;\n}\n";
function Ht(e, t) {
	let n = e.properties?.get(t);
	return n?.framebuffer || n?.__webglFramebuffer || t.__webglFramebuffer;
}
function Ut(e) {
	S(o.DEBUG) && console.warn(`%cV: ${e}`, "background: deeppink; color: white; padding: 2px; border-radius: 3px;");
}
var Wt = 1e3, Gt = 200, Kt = 50, qt = 30, Jt = 58, Yt = 1e3;
function Xt(e, t, n, { mrtRef: r }) {
	e.setRenderTarget(r.current), e.clear(!0, !0, !0), e.render(n, t);
}
function Zt(e, { screenSceneRef: t, screenCameraRef: n }) {
	e.setRenderTarget(null), e.clear(!0, !0, !0), e.render(t.current, n.current);
}
function Qt(e, t) {
	if (!t.current) return !0;
	let n = e.getContext();
	return n.getSyncParameter(t.current, n.SYNC_STATUS) === n.SIGNALED ? (n.deleteSync(t.current), t.current = null, !0) : !1;
}
function $t(e, { frameRef: t, dataManager: n, mrtRef: r, bufRequest: i, bufUsage: a, geometryPassRef: o, requestReadPassRef: s, canRead: c, canStartReadCycle: l, readCycleRef: u }) {
	let d = e.getContext(), f = t.current;
	if (n.noNewRequests === !0 && !n.manuallyStopped && f % 100 == 0 && f < 500 && (n.noNewRequests = !1), n.isBusy || !c) return;
	let p = () => {
		d.bindFramebuffer(d.READ_FRAMEBUFFER, Ht(e, r.current)), d.readBuffer(d.COLOR_ATTACHMENT1), d.readPixels(0, 0, r.current.width, r.current.height, d.RGBA, d.UNSIGNED_BYTE, i.current), s.current = o.current;
	};
	n.triggerRequest === !0 && n.noNewRequests === !1 ? (p(), n.processRequestData(i.current, {
		width: r?.current?.width,
		height: r?.current?.height,
		sigmaNormalized: ut
	})) : n.triggerUsage === !0 && n.noNewRequests === !1 && l ? (u.current = performance.now(), d.bindFramebuffer(d.READ_FRAMEBUFFER, Ht(e, r.current)), d.readBuffer(d.COLOR_ATTACHMENT2), d.readPixels(0, 0, r.current.width, r.current.height, d.RGBA, d.UNSIGNED_BYTE, a.current), n.processUsageData(a.current, { width: r?.current?.width })) : n.noNewRequests === !0 && !n.manuallyStopped && o.current !== s.current && (p(), mt(i.current, r.current.width) && (n.noNewRequests = !1, n.triggerUsage = !0));
}
function en(e, t) {
	return (t.uploads ?? -1) < e.uploadsAtEnd;
}
function tn(e) {
	return e === 0 ? 0 : Math.min(7, 1 + 2 * e);
}
function nn({ dataManager: e, batchRef: t }) {
	let n = t.current;
	if (e.isBusy) {
		n.isBusy = !0;
		return;
	}
	n.isBusy && (n.isBusy = !1, n.uploadsAtEnd = e.uploadCount);
}
function rn(e) {
	let { isInteracting: t, dataManager: n, spatialRenderingModeChanging: r, meshRef: i, stillRef: a, screenQuadRef: o, frameRef: s, batchRef: c, rampRef: l, drawnRef: u, now: d } = e, f = l.current;
	if (t) {
		let e = i.current?.material?.uniforms;
		if (e?.renderRes && n.PT && o.current && d - f.lastStep >= Gt) {
			let t = n.PT.lowestDataRes, r = Math.min(e.renderRes.value, t), i = (s.current - f.lastStepFrame) * 1e3 / (d - f.lastStep), a = r;
			i < qt ? a = t : i < Kt ? a = Math.min(t, r + 1) : i >= Jt && r > f.floor && (a = r - 1), a > r && (f.floor = a), e.renderRes.value = a, o.current.material.uniforms.gaussian.value = tn(a), f.interactiveLevel = a, f.lastStep = d, f.lastStepFrame = s.current;
		}
		n.manuallyStopped || (n.noNewRequests = !1, n.triggerUsage = !0, n.resetProgressiveLevel(), n.isBusy && n.requestBailout());
		return;
	}
	let p = i.current?.material?.uniforms;
	if (r || !p?.renderRes || !n.PT || !o.current) return;
	let m = n.PT.lowestDataRes, h = Math.min(p.renderRes.value, m), g = d - f.lastStep >= Gt, _ = h, v = u.current, y = !1;
	h > 0 && g ? (_ = h - 1, f.lastStep = d, y = !0) : v.uploads !== n.uploadCount && (y = !n.isBusy && !n.noNewRequests && (n.triggerUsage || n.triggerRequest) && en(c.current, v) || d - v.at > Wt), a.current = !y, a.current || (p.renderRes.value = _, o.current.material.uniforms.gaussian.value = tn(_));
}
var an = Gt;
function on(e) {
	let { images: t, imageLayerScopes: n, imageLayerCoordination: r, imageChannelScopesByLayer: i, imageChannelCoordination: o, spatialRenderingMode: s, spatialRenderingModeChanging: c, onVolumeLoadingUpdate: l, onDataManagerReady: d, volumeZReduction: f = "auto", spatialCameraSnapshot: p, setSpatialCameraSnapshot: h, isOrthographic: g = !1, isColoredByResolution: _ = !1, volumeMaxConcurrentBrickRequests: v, volumeProgressiveLoading: y = !1 } = e, { gl: b, camera: x } = de(), S = de((e) => e.invalidate), w = (0, R.useRef)(null), [T, E] = (0, R.useState)(null), D = (0, R.useRef)(null), k = (0, R.useRef)(!1), j = (0, R.useRef)(null), ne = (0, R.useRef)(null), N = (0, R.useRef)(null), se = (0, R.useRef)(null), [F, le] = (0, R.useState)({
		uniforms: null,
		shader: null,
		meshScale: [
			1,
			1,
			1
		],
		geometrySize: [
			1,
			1,
			1
		]
	}), ue = s === "3D", [I, z] = (0, R.useState)(!1), B = (0, R.useRef)(null), me = (0, R.useRef)(null), he = (0, R.useRef)(null), V = (0, R.useRef)(!1), H = (0, R.useRef)(null), ge = (0, R.useRef)(!1), _e = (0, R.useRef)(0), ve = (0, R.useRef)(0), ye = (0, R.useRef)(0), be = (0, R.useRef)(null), xe = (0, R.useRef)(0), Se = (0, R.useRef)({
		isBusy: !1,
		uploadsAtEnd: 0
	}), Ce = (0, R.useRef)({
		lastStep: 0,
		lastStepFrame: 0,
		floor: 0,
		interactiveLevel: null
	}), we = (0, R.useRef)({
		uploads: null,
		at: 0
	}), U = (0, R.useMemo)(() => new yt(b), [b]), W = (0, R.useMemo)(() => new Ot(), []);
	(0, R.useEffect)(() => {
		W.uniforms.u_renderstyle.value = _ ? 4 : 2;
	}, [W, _]), (0, R.useEffect)(() => {
		W.uniforms.u_orthographic.value = g;
	}, [W, g]), (0, R.useEffect)(() => {
		U.setMaxConcurrentBrickRequests(v);
	}, [U, v]), (0, R.useEffect)(() => {
		U.setProgressiveLoading(y);
	}, [U, y]), (0, R.useEffect)(() => {
		Ut("useEffect MRT target matching canvas");
		let { width: e, height: t } = b.domElement, n = new ie(e, t, { count: 3 }), r = n.textures;
		r.forEach((e) => {
			e.format = O, e.type = te, e.minFilter = M, e.magFilter = M, e.generateMipmaps = !1;
		});
		let i = new ae(), a = new ee(-1, 1, 1, -1, .1, 10);
		a.position.z = 1;
		let o = new ce({
			uniforms: {
				tDiffuse: { value: r[0] },
				resolution: { value: new P(e, t) },
				gaussian: { value: 7 }
			},
			vertexShader: Bt,
			fragmentShader: Vt,
			transparent: !0
		}), s = new re(new oe(2, 2), o);
		return i.add(s), B.current = i, me.current = a, he.current = s, ne.current = new Uint8Array(e * t * 4), N.current = new Uint8Array(e * t * 4), se.current = n, () => {
			n.dispose(), o.dispose(), s.geometry.dispose();
		};
	}, [b]);
	let Te = n?.[0], Ee = t?.[Te];
	i?.[Te];
	let G = o?.[0]?.[Te];
	(0, R.useEffect)(() => {
		let e = o?.[1]?.[Te];
		Object.entries(G || {}).forEach(([t, n]) => {
			let r = n?.[u.SPATIAL_CHANNEL_WINDOW];
			Array.isArray(r) && r.some((e) => !Number.isFinite(e)) && e?.[t]?.setSpatialChannelWindow?.(r.map((e) => Number.isFinite(e) ? e : 0));
		});
	}, [
		o,
		Te,
		G
	]), (0, R.useEffect)(() => {
		Ut("useEffect INIT");
		let e = !1;
		if (!U || !W) {
			C.debug("dataManager or renderManager not initialized yet");
			return;
		}
		if (!Ee) {
			C.debug("no first image layer yet");
			return;
		}
		if (!G) {
			C.debug("no firstImageLayerChannelCoordination yet");
			return;
		}
		return (async () => {
			if (U.initStatus === Z.COMPLETE) {
				C.debug("dataManager already initialized, skipping"), z(!0);
				return;
			}
			if (U.initImages(t, n), await U.init(G, { zReduction: f }), e) {
				C.debug("Initialization useEffect has rerun, aborting remaining initialization");
				return;
			}
			C.debug("dataManager initialized"), W.setZarrUniforms(U.zarrStore, U.PT), W.setChannelMapping(U.channels.colorMappings), C.debug("rm.uniforms", W.uniforms), z(!0), S();
		})(), () => {
			e = !0;
		};
	}, [
		U,
		W,
		t,
		n
	]);
	let K = a(() => {
		Ut("startInteraction callback"), clearTimeout(H.current), V.current = !0;
		let e = Ce.current, t = j.current?.material?.uniforms;
		if (t && U.PT) {
			let n = U.PT.lowestDataRes, r = Math.min((e.interactiveLevel ?? n) + 1, n);
			t.renderRes.value = r, he.current && (he.current.material.uniforms.gaussian.value = tn(r));
		}
		e.floor = 0, e.lastStep = performance.now(), e.lastStepFrame = _e.current, ge.current = !1, S();
	}), q = a(() => {
		clearTimeout(H.current), H.current = setTimeout(() => {
			V.current = !1;
		}, an);
	});
	(0, R.useEffect)(() => () => clearTimeout(H.current), []), (0, R.useEffect)(() => {
		if (s === "3D" && U && W && I) {
			Ut("useEffect spatialRenderingMode");
			let e = {
				images: t,
				imageLayerScopes: n,
				imageLayerCoordination: r,
				imageChannelScopesByLayer: i,
				imageChannelCoordination: o,
				spatialRenderingMode: s
			}, a = W.getImageSettings();
			if (W.updateFromProps(e)) {
				let { zarrInit: e } = W;
				e || (U.ptTHREE.needsUpdate = !1, U.bcTHREE.needsUpdate = !1, U.renderer.initTexture(U.bcTHREE), U.renderer.initTexture(U.ptTHREE), U.initTexture());
				let t = W.updateRendering({
					zarrStoreShapes: U.zarrStore.shapes,
					originalScaleXYZ: U.getOriginalScaleXYZ(),
					physicalDimensionsXYZ: U.getPhysicalDimensionsXYZ(),
					maxResolutionXYZ: U.getMaxResolutionXYZ(),
					boxDimensionsXYZ: U.getBoxDimensionsXYZ(),
					normalizedScaleXYZ: U.getNormalizedScaleXYZ(),
					bcTHREE: U.bcTHREE,
					ptTHREE: U.ptTHREE
				});
				t && le(t), m(a, W.getImageSettings()) || (K(), q());
			}
		}
	}, [
		U,
		W,
		t,
		n,
		r,
		i,
		o,
		s,
		I,
		K,
		q
	]), fe((e, t, n) => {
		if (!se.current || !U || !W || !F.shader) return;
		let { gl: r, camera: i, scene: a } = e, o = j.current?.material?.uniforms;
		if (o?.lodFactor && U.zarrStore?.shapes?.length && (o.lodFactor.value = Tt(W.lodFactor, i.fov, se.current.height / r.getPixelRatio(), U.zarrStore.shapes[0])), o && U.zarrStore) {
			let e = U.getStorageRanges();
			W.contrastLimits.forEach((t, n) => {
				let r = e[n];
				t && r && o[`clim${n}`] && o[`clim${n}`].value.set(...wt(t, r));
			});
		}
		o?.minRequestRes && (o.minRequestRes.value = U.getMinRequestLevel());
		let s = performance.now();
		if (!ge.current && (Xt(r, i, a, { mrtRef: se }), ve.current += 1, we.current = {
			uploads: U.uploadCount,
			at: s
		}, !V.current)) {
			let e = r.getContext();
			be.current && e.deleteSync(be.current), be.current = e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE, 0);
		}
		Zt(r, {
			screenSceneRef: B,
			screenCameraRef: me
		}), $t(r, {
			frameRef: _e,
			dataManager: U,
			mrtRef: se,
			bufRequest: ne,
			bufUsage: N,
			geometryPassRef: ve,
			requestReadPassRef: ye,
			canRead: !en(Se.current, we.current) && Qt(r, be),
			canStartReadCycle: !V.current || s - xe.current >= Yt,
			readCycleRef: xe
		}), nn({
			dataManager: U,
			batchRef: Se
		}), rn({
			isInteracting: V.current,
			dataManager: U,
			spatialRenderingModeChanging: c,
			meshRef: j,
			stillRef: ge,
			screenQuadRef: he,
			frameRef: _e,
			batchRef: Se,
			rampRef: Ce,
			drawnRef: we,
			now: s
		}), _e.current += 1;
	}, 1);
	let De = a((e) => {
		K();
	}), Oe = Ee?.image?.instance, { geometrySize: J, meshScale: Y, shader: ke } = F, X = (0, R.useMemo)(() => {
		let e = I ? U.zarrStore?.physicalSizeTotal : null;
		if (!e || !ke) return null;
		let t = Oe?.getModelMatrix?.();
		return Pt({
			physicalSize: [...e].reverse(),
			boxExtent: J.map((e, t) => e * Y[t]),
			origin: t ? [
				t[12],
				t[13],
				t[14]
			] : void 0,
			metersPerUnit: Oe?.getSceneMetersPerUnit?.() ?? null
		});
	}, [
		I,
		U,
		ke,
		Oe,
		J,
		Y
	]), Ae = a((e) => {
		if (k.current || !T || !X || !h) return;
		let t = Rt({
			position: x.position.toArray(),
			target: T.target.toArray(),
			quaternion: x.quaternion.toArray(),
			fovDegrees: x.fov
		}, X);
		m(t, D.current) || (D.current = t, h(t));
	}), je = a((e) => {
		q();
	});
	(0, R.useEffect)(() => {
		if (!T || !X || m(p, D.current)) return;
		let e = p ? Lt(p, X, x.fov) : {
			...At,
			distance: At.position[2]
		};
		if (!e) {
			C.warn("Ignoring a spatialCameraSnapshot that is not usable", p);
			return;
		}
		D.current = p, Ut(`apply spatialCameraSnapshot ${JSON.stringify(p)}`);
		let { position: t, target: n, up: r, distance: i } = e;
		x.up.set(...r), x.position.set(...t), x.far = Math.max(jt, i + 2 * Math.max(...X.boxExtent)), x.updateProjectionMatrix(), T.target.set(...n), k.current = !0, T.update(), k.current = !1, K(), q();
	}, [
		T,
		X,
		p
	]), (0, R.useEffect)(() => {
		I && (Ut("useEffect firstImageLayerChannelCoordination"), K(), C.debug("something about channels changed"), U.updateChannels(G), W.setChannelMapping(U.channels.colorMappings), q());
	}, [
		U,
		G,
		W,
		K,
		q,
		I
	]);
	let Me = a(() => U ? U.getLoadingProgress() : null), Ne = a(() => {
		U && (U.stopLoading(), Fe());
	}), Pe = a(() => {
		U && (U.restartLoading(), Fe());
	}), Fe = a(() => {
		l && l({
			loadingProgress: Me(),
			stillRef: ge,
			onStopLoading: Ne,
			onRestartLoading: Pe
		});
	});
	return (0, R.useEffect)(() => {
		I && d && d(U);
	}, [
		I,
		U,
		d
	]), (0, R.useEffect)(() => {
		if (!l) return;
		let e = setInterval(Fe, 1e3);
		return () => clearInterval(e);
	}, [l, ge]), !ue || !U || !W ? null : F.shader ? (0, L.jsxs)("group", { children: [(0, L.jsx)(pe, {
		ref: E,
		enableDamping: !1,
		onStart: De,
		onChange: Ae,
		onEnd: je
	}), (0, L.jsxs)("mesh", {
		ref: j,
		scale: F.meshScale,
		children: [(0, L.jsx)("boxGeometry", { args: F.geometrySize }), (0, L.jsx)("shaderMaterial", {
			uniforms: F.uniforms,
			vertexShader: F.shader.vertexShader,
			fragmentShader: F.shader.fragmentShader,
			side: 1,
			transparent: !1,
			glslVersion: A
		})]
	})] }) : (0, L.jsxs)("group", { children: [(0, L.jsxs)("mesh", { children: [(0, L.jsx)("boxGeometry", { args: [
		1,
		1,
		1
	] }), (0, L.jsx)("meshBasicMaterial", {
		color: "#444",
		wireframe: !0
	})] }), (0, L.jsx)(pe, { ref: w })] });
}
var sn = (e) => v(e, 1), cn = y()((e) => ({
	volumeInfoPanel: {
		position: "absolute",
		right: "8px",
		bottom: "8px",
		zIndex: 1,
		maxWidth: "calc(100% - 16px)",
		maxHeight: "calc(100% - 16px)",
		overflowY: "auto",
		padding: "2px 4px 2px 8px",
		borderRadius: "4px",
		backgroundColor: e.palette.primaryBackground,
		color: e.palette.primaryForeground,
		opacity: .9
	},
	volumeInfoHeader: {
		display: "flex",
		flexWrap: "nowrap",
		alignItems: "center",
		justifyContent: "space-between",
		gap: "4px"
	},
	volumeInfoHeaderText: {
		whiteSpace: "nowrap",
		marginBottom: "0 !important"
	},
	volumeInfoExpandButton: {
		flexShrink: 0,
		padding: 0,
		fontSize: "16px"
	},
	volumeInfoText: {
		margin: 0,
		fontSize: "11px",
		lineHeight: 1.4
	},
	volumeInfoWarningIcon: {
		flexShrink: 0,
		fontSize: "13px",
		color: e.palette.warning.main
	},
	volumeInfoCopyButton: {
		padding: 0,
		marginLeft: "4px",
		fontSize: "11px"
	},
	volumeInfoWarning: { color: e.palette.error.main },
	volumeInfoZWarning: { color: e.palette.warning.main },
	volumeInfoZWarningCell: { "&&": { color: e.palette.warning.main } },
	volumeInfoDroppedCell: { "&&": { color: e.palette.error.main } },
	volumeInfoQueuedRow: { backgroundColor: e.palette.action.selected },
	volumeInfoCell: {
		padding: "1px 6px 1px 0",
		fontSize: "11px",
		borderBottom: "none",
		whiteSpace: "nowrap",
		color: "inherit"
	}
}));
function ln(e, t) {
	let n = [...e].reverse().map((e) => Number(e.toPrecision(3))).join(" × ");
	return t ? `${n} ${t}` : n;
}
function un({ dataManager: e, cameraSnapshot: r }) {
	let { classes: a } = cn(), o = a.volumeInfoCell, [l, u] = (0, R.useState)(!1), [d, f] = (0, R.useState)(null), [p, m] = (0, R.useState)(0);
	(0, R.useEffect)(() => {
		let t = () => m(e.getLoadedBytes());
		t();
		let n = setInterval(t, 1e3);
		return () => clearInterval(n);
	}, [e]), (0, R.useEffect)(() => {
		if (!l) return;
		let t = () => f(e.getQueueStatus());
		t();
		let n = setInterval(t, 1e3);
		return () => clearInterval(n);
	}, [e, l]);
	let v = e.volumeInfo;
	if (!v) return null;
	let { sourceLevels: y, renderLevels: b, firstSource: x } = v, S = d?.queuedByLevel ?? [], C = v.spacing.some((e) => e !== 1), w = v.channelCount > 1, E = [
		"Level",
		"Extent",
		"Source",
		"Chunk",
		...w ? ["Per channel", "Total"] : ["Data"],
		"Queued"
	], O = r ? zt(r) : null, k = `${o} ${a.volumeInfoDroppedCell}`, ee = `${o} ${a.volumeInfoZWarningCell}`, A = b[0], te = y[A.source].isOverMaxZ && A.zFactor > 1, j = De(v.channelsWithoutRange, v.channelCount), ne = Oe(y[x]), M = y[0].isOverMaxXY || y[0].isOverMaxZ, re = [j, ne].filter(Boolean), ie = (e, t, n = o) => (w ? [e.channelBytes, e.bytes] : [e.bytes]).map((e, r) => (0, L.jsx)(s, {
		className: n,
		children: t ? sn(e) : "–"
	}, `size-${r}`)), ae = /* @__PURE__ */ new Set();
	return (0, L.jsxs)("div", {
		className: a.volumeInfoPanel,
		children: [
			(0, L.jsxs)("div", {
				className: a.volumeInfoHeader,
				children: [
					(0, L.jsxs)(_, {
						className: `${a.volumeInfoText} ${a.volumeInfoHeaderText}`,
						title: "Downloaded: the decoded size of the chunks loaded so far (compressed chunks transfer less)",
						children: [q(y[0].shape), ` · ${v.channelCount} ch · ${v.dtype} · ${sn(p)} downloaded / ${sn(y[0].bytes)}`]
					}),
					re.length > 0 && !l ? (0, L.jsx)(h, {
						className: a.volumeInfoWarningIcon,
						titleAccess: re.join("\n")
					}) : null,
					(0, L.jsx)(D, {
						size: "small",
						className: a.volumeInfoExpandButton,
						onClick: () => u(!l),
						"aria-label": l ? "Hide volume levels" : "Show volume levels",
						children: l ? (0, L.jsx)(t, { fontSize: "inherit" }) : (0, L.jsx)(g, { fontSize: "inherit" })
					})
				]
			}),
			x > 0 ? (0, L.jsx)(_, {
				className: `${a.volumeInfoText} ${a.volumeInfoWarning}`,
				children: `${y[0].isOverMaxXY ? `Level 0 is over the ${v.maxShape[2]} × ${v.maxShape[1]} XY address limit` : "Too large for full resolution"}: finest shown is source level ${x} (${q(y[x].shape)})`
			}) : null,
			te ? (0, L.jsx)(_, {
				className: `${a.volumeInfoText} ${a.volumeInfoZWarning}`,
				children: `Z is over the ${v.maxShape[0]}-plane limit: finest level has Z ÷${A.zFactor} (${A.zMode}, ${q(A.shape)})`
			}) : null,
			l ? (0, L.jsxs)(L.Fragment, { children: [
				re.map((e) => (0, L.jsx)(_, {
					className: `${a.volumeInfoText} ${a.volumeInfoZWarning}`,
					children: e
				}, e)),
				M ? (0, L.jsx)(_, {
					className: a.volumeInfoText,
					children: `Largest loadable level: ${q(v.maxShape)}`
				}) : null,
				C ? (0, L.jsx)(_, {
					className: a.volumeInfoText,
					children: `Voxel size (level 0): ${ln(v.spacing, v.spacingUnit)}`
				}) : null,
				O ? (0, L.jsxs)(_, {
					className: a.volumeInfoText,
					children: [`Camera: target ${O.position.join(", ")} · height ${O.projectionScale} · rotation ${O.quaternion.join(", ")}`, (0, L.jsx)(D, {
						size: "small",
						className: a.volumeInfoCopyButton,
						onClick: () => navigator.clipboard?.writeText(JSON.stringify(O)),
						"aria-label": "Copy camera for a view config",
						title: "Copy camera for a view config",
						children: (0, L.jsx)(c, { fontSize: "inherit" })
					})]
				}) : null,
				(0, L.jsx)(i, {
					size: "small",
					children: (0, L.jsxs)(T, { children: [
						(0, L.jsx)(n, { children: E.map((e) => (0, L.jsx)(s, {
							className: o,
							children: (0, L.jsx)("b", { children: e })
						}, e)) }),
						y.slice(0, x).map((e, t) => (0, L.jsxs)(n, { children: [
							(0, L.jsx)(s, {
								className: k,
								children: "–"
							}),
							(0, L.jsx)(s, {
								className: k,
								children: q(e.shape)
							}),
							(0, L.jsx)(s, {
								className: k,
								children: t
							}),
							(0, L.jsx)(s, {
								className: k,
								children: q(e.chunks)
							}),
							ie(e, !0, k),
							(0, L.jsx)(s, {
								className: k,
								children: e.isOverMaxXY ? "over limit" : "too large"
							})
						] }, `dropped-${t}`)),
						b.map((e, t) => {
							let r = y[e.source], i = !ae.has(e.source);
							ae.add(e.source);
							let c = S[t] > 0, l = t === 0 && te ? ee : o;
							return (0, L.jsxs)(n, {
								className: c ? a.volumeInfoQueuedRow : void 0,
								children: [
									(0, L.jsx)(s, {
										className: o,
										children: `L${t}`
									}),
									(0, L.jsx)(s, {
										className: l,
										children: q(e.shape)
									}),
									(0, L.jsx)(s, {
										className: l,
										children: [
											e.source,
											...e.xyFactor > 1 ? [`XY ÷${e.xyFactor}`] : [],
											...e.zFactor > 1 ? [`Z ÷${e.zFactor} (${e.zMode})`] : []
										].join(", ")
									}),
									(0, L.jsx)(s, {
										className: o,
										children: q(r.chunks)
									}),
									ie(r, i),
									(0, L.jsx)(s, {
										className: o,
										children: S[t] || ""
									})
								]
							}, `level-${t}`);
						})
					] })
				})
			] }) : null
		]
	});
}
function dn(e) {
	let { spatialRenderingMode: t, spatialBackgroundTheme: n, spatialCameraSnapshot: r, uuid: i } = e, { volumeProjection: a = "perspective", volumeColorByResolution: o = !1 } = d((e) => e.viewConfig?.layout?.find((e) => e.uid === i)?.props) ?? {}, [s, c] = (0, R.useState)(null);
	return (0, L.jsxs)(L.Fragment, { children: [(0, L.jsx)(I, {
		frameloop: "always",
		style: {
			position: "absolute",
			top: 0,
			left: 0,
			width: "100%",
			height: "100%",
			padding: 0,
			margin: 0,
			backgroundColor: n === "light" ? "white" : "black"
		},
		camera: {
			fov: 50,
			up: At.up,
			position: At.position,
			near: .01,
			far: jt
		},
		gl: {
			antialias: !0,
			logarithmicDepthBuffer: !1,
			preserveDrawingBuffer: !1,
			autoClear: !1
		},
		children: (0, L.jsx)(R.Suspense, {
			fallback: "Initializing Volume View...",
			children: (0, L.jsx)(on, {
				...e,
				isOrthographic: a === "orthographic",
				isColoredByResolution: o,
				onDataManagerReady: c
			})
		})
	}), s && t === "3D" ? (0, L.jsx)(un, {
		dataManager: s,
		cameraSnapshot: r
	}) : null] });
}
//#endregion
export { dn as SpatialWrapper };
