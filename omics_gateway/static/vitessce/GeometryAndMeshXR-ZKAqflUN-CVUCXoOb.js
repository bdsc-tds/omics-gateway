import { X as e, nt as t, st as n } from "./index-BL5KKRfQ-D5PXd8WW.js";
import { E as r, ir as i, ro as a } from "./three.core-jkO42YB9.js";
import { a as o, i as s } from "./OrbitControls-BNJ15iFu.js";
import { a as c, n as l, o as u, r as d, t as f } from "./spatial-three-CIvrXm6o-LL2zonSU.js";
//#region node_modules/vitessce/dist/GeometryAndMeshXR-ZKAqflUN.js
var p = e(), m = /* @__PURE__ */ n(t(), 1);
function h(e, t) {
	return e.get(t);
}
function g(e, t, n, r) {
	if (!e?.inputSource?.hand) return null;
	let i = h(e.inputSource.hand, t);
	if (!i) return null;
	let o = n.getJointPose?.(i, r);
	return o ? new a(o.transform.position.x, o.transform.position.y, o.transform.position.z) : null;
}
function _(e, t, n, r = .02) {
	let i = g(e, "thumb-tip", t, n), a = g(e, "index-finger-tip", t, n);
	return !i || !a ? !1 : i.distanceTo(a) < r;
}
function v(e) {
	let { useXR: t, useXRInputSourceState: n } = d(), { segmentationGroup: h, segmentationSettings: v, segmentationSceneScale: y, renderingSettings: b, materialRef: x, highlightEntity: S, setObsHighlight: C } = e, w = (0, m.useRef)(null), T = (0, m.useRef)(null), E = (0, m.useRef)(null), D = (0, m.useRef)(null);
	(0, m.useRef)(new i());
	let O = (0, m.useRef)(null), k = (0, m.useRef)(null), A = (0, m.useRef)(0), j = (0, m.useRef)(/* @__PURE__ */ new Map()), M = t((e) => e.session) != null;
	(0, m.useEffect)(() => {
		x?.current?.material?.uniforms?.u_physical_Pixel && (x.current.material.uniforms.u_physical_Pixel.value = M ? .2 : 2.5);
	}, [M, x]);
	let { scene: N, gl: P } = o(), F = n("hand", "right"), I = n("hand", "left"), [L, R] = (0, m.useState)(!1), [z, B] = (0, m.useState)(!1), [V, H] = (0, m.useState)(!1), [U, W] = (0, m.useState)({
		startPoint: new a(),
		midPoint: new a(),
		endPoint: new a(),
		setStartPoint: !1,
		setEndPoint: !1
	}), [G, K] = (0, m.useState)([]), [q, J] = (0, m.useState)(0), Y = (0, m.useRef)(L);
	Y.current = L;
	let X = (0, m.useRef)(z);
	X.current = z;
	let Z = (0, m.useRef)(U);
	Z.current = U;
	let Q = (0, m.useRef)(G);
	Q.current = G;
	let $ = (0, m.useRef)(q);
	return $.current = q, s((e, t, n) => {
		if (!M || !n) return;
		let i = P.xr.getReferenceSpace();
		if (!i) return;
		let o = N.getObjectByName("rightTipBbox"), s = N.getObjectByName("leftTipBbox");
		if (!o || !s) return;
		let c = new r().setFromObject(s), l = new r().setFromObject(o), u = !1;
		J((e) => e - 1), c.intersectsBox(l) && c.max.x !== -l.min.x && (R(!0), H(!0), W({
			startPoint: new a(),
			midPoint: new a(),
			endPoint: new a(),
			setStartPoint: !1,
			setEndPoint: !1
		}));
		let d = Y.current, f = Z.current;
		if (d) {
			let e = g(I, "index-finger-tip", n, i), t = g(F, "index-finger-tip", n, i);
			if (!e || !t) return;
			E.current && (e = e.applyMatrix4(E.current.matrixWorld.clone().invert()), t = t.applyMatrix4(E.current.matrixWorld.clone().invert()));
			let r = e.clone(), o = t.clone();
			f.setStartPoint && (r = f.startPoint), f.setEndPoint && (o = f.endPoint), W({
				startPoint: r,
				midPoint: new a().addVectors(r, o).multiplyScalar(.5),
				endPoint: o,
				setStartPoint: f.setStartPoint,
				setEndPoint: f.setEndPoint
			}), _(F, n, i) && W((e) => ({
				...e,
				setEndPoint: !0
			})), _(I, n, i) && W((e) => ({
				...e,
				setStartPoint: !0
			})), f.setStartPoint && f.setEndPoint && (K((e) => [...e, f]), H(!1), R(!1), J(8));
		} else if ($.current <= 0 && w.current && M) {
			let e = w.current;
			e.children[0].children.forEach((t, a) => {
				let o = e.children[0].children[a], s = new r().setFromObject(o), d = c.intersectsBox(s), f = l.intersectsBox(s);
				(d || f) && (u = !0, C(o.name), B(!0), d && _(I, n, i) && (J(10), u = !1), f && _(F, n, i) && (J(10), u = !1));
			}), !u && X.current && (C(null), B(!1));
		}
	}), M ? (0, p.jsxs)("group", { children: [
		(0, p.jsxs)("group", {
			ref: E,
			onPointerDown: (e) => {
				if (M) {
					if (e.stopPropagation(), e.target.setPointerCapture(e.pointerId), D.current === null) D.current = e.pointerId, j.current.set(e.pointerId, e.point.clone()), E.current && (O.current = E.current.scale.clone());
					else if (k.current === null && e.pointerId !== D.current) {
						k.current = e.pointerId, j.current.set(e.pointerId, e.point.clone());
						let t = j.current.get(D.current), n = e.point;
						t && (A.current = t.distanceTo(n)), E.current && (O.current = E.current.scale.clone());
					}
				}
			},
			onPointerUp: (e) => {
				e.target.releasePointerCapture(e.pointerId), j.current.delete(e.pointerId), D.current === e.pointerId && (D.current = null, O.current = null), k.current === e.pointerId && (k.current = null, A.current = 0);
			},
			onPointerMove: (e) => {
				if (!E.current || !e.point) return;
				let t = D.current === e.pointerId, n = k.current === e.pointerId;
				if (!t && !n) return;
				let r = j.current.get(e.pointerId);
				if (j.current.set(e.pointerId, e.point.clone()), k.current !== null && A.current > 0 && O.current) {
					let e = j.current.get(D.current), t = j.current.get(k.current);
					if (e && t) {
						let n = e.distanceTo(t) / A.current;
						E.current.scale.copy(O.current).multiplyScalar(n);
					}
				} else if (t && r) {
					let t = e.point.clone().sub(r);
					E.current.position.add(t);
				}
			},
			children: [h?.visible ? (0, p.jsxs)("group", { children: [
				(0, p.jsx)("hemisphereLight", {
					color: 8421504,
					groundColor: 6316128
				}),
				(0, p.jsx)("directionalLight", {
					color: 16777215,
					position: [
						0,
						-800,
						0
					]
				}),
				(0, p.jsx)("primitive", {
					ref: w,
					object: h,
					position: [
						-.18,
						1.13,
						-1
					],
					scale: [
						.002 * y[0],
						.002 * y[1],
						.002 * y[2]
					]
				})
			] }) : null, b.uniforms && b.shader && b.meshScale ? (0, p.jsx)("group", { children: (0, p.jsxs)("mesh", {
				name: "cube",
				position: [
					-.18,
					1.13,
					-1
				],
				rotation: [
					0,
					0,
					0
				],
				scale: [
					.002 * b.meshScale[0],
					.002 * b.meshScale[1],
					.002 * b.meshScale[2]
				],
				ref: x,
				children: [l(b.geometrySize) && (0, p.jsx)("boxGeometry", { args: b.geometrySize }), (0, p.jsx)("shaderMaterial", {
					customProgramCacheKey: () => "1",
					side: 0,
					uniforms: b.uniforms,
					needsUpdate: !0,
					transparent: !0,
					vertexShader: b.shader.vertexShader,
					fragmentShader: b.shader.fragmentShader
				})]
			}) }) : null]
		}),
		(0, p.jsx)("group", {
			name: "currentLine",
			ref: T,
			children: V ? (0, p.jsx)(f, {
				currentLine: U,
				scale: 1 / .002 * .4
			}) : null
		}),
		(0, p.jsx)("group", {
			name: "lines",
			children: G.map((e) => (0, p.jsx)(f, {
				currentLine: e,
				scale: 1 / .002 * .4
			}, c(e)))
		})
	] }) : (0, p.jsxs)("group", { children: [(0, p.jsxs)("group", { children: [h?.visible ? (0, p.jsxs)("group", { children: [
		(0, p.jsx)("hemisphereLight", {
			color: 8421504,
			groundColor: 6316128
		}),
		(0, p.jsx)("directionalLight", {
			color: 16777215,
			position: [
				0,
				-800,
				0
			]
		}),
		(0, p.jsx)("directionalLight", {
			color: 16777215,
			position: [
				0,
				800,
				0
			]
		}),
		(0, p.jsx)(u, {
			firstHitOnly: !0,
			children: (0, p.jsx)("primitive", {
				ref: w,
				object: h,
				position: [
					0,
					0,
					0
				],
				onClick: (e) => {
					e.object.parent?.userData.name === "finalPass" && S(e.object.name, e.object.userData.layerScope, e.object.userData.channelScope);
				},
				onPointerOver: (e) => {
					C(e.object.name);
				},
				onPointerOut: () => C(null)
			})
		})
	] }) : null, b.uniforms && b.shader && b.meshScale && b.geometrySize ? (0, p.jsx)("group", { children: (0, p.jsxs)("mesh", {
		scale: b.meshScale,
		ref: x,
		children: [(0, p.jsx)("boxGeometry", { args: b.geometrySize }), (0, p.jsx)("shaderMaterial", {
			customProgramCacheKey: () => "1",
			side: 0,
			uniforms: b.uniforms,
			needsUpdate: !0,
			transparent: !0,
			vertexShader: b.shader.vertexShader,
			fragmentShader: b.shader.fragmentShader
		})]
	}) }) : null] }), (0, p.jsx)("group", {
		name: "lines",
		children: G.map((e) => (0, p.jsx)(f, {
			currentLine: e,
			scale: 1
		}, c(e)))
	})] });
}
//#endregion
export { v as default };
