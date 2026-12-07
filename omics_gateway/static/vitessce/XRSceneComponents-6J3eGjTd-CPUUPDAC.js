import { X as e, nt as t, st as n } from "./index-BL5KKRfQ-DBUgoiez.js";
import { a as r, i } from "./OrbitControls-ClPOHdY_.js";
import { r as a } from "./spatial-three-CIvrXm6o-BjkXE2mm.js";
//#region node_modules/vitessce/dist/XRSceneComponents-6J3eGjTd.js
var o = e(), s = /* @__PURE__ */ n(t(), 1);
function c(e, t) {
	return e.get(t);
}
function l() {
	let { useXRInputSourceState: e } = a(), t = e("hand", "right"), n = e("hand", "left"), l = (0, s.useRef)(null), u = (0, s.useRef)(null), { gl: d } = r();
	return i((e, r, i) => {
		if (!i || !d.xr.isPresenting) return;
		let a = d.xr.getReferenceSpace();
		if (a) {
			if (t?.inputSource?.hand && l.current) {
				let e = c(t.inputSource.hand, "index-finger-tip");
				if (e) {
					let t = i.getJointPose?.(e, a);
					t && l.current.position.set(t.transform.position.x, t.transform.position.y, t.transform.position.z);
				}
			}
			if (n?.inputSource?.hand && u.current) {
				let e = c(n.inputSource.hand, "index-finger-tip");
				if (e) {
					let t = i.getJointPose?.(e, a);
					t && u.current.position.set(t.transform.position.x, t.transform.position.y, t.transform.position.z);
				}
			}
		}
	}), (0, o.jsxs)(o.Fragment, { children: [(0, o.jsxs)("mesh", {
		name: "leftTipBbox",
		ref: u,
		children: [(0, o.jsx)("boxGeometry", { args: [
			.02,
			.02,
			.02
		] }), (0, o.jsx)("meshStandardMaterial", {
			color: "blue",
			transparent: !0,
			opacity: 0
		})]
	}), (0, o.jsxs)("mesh", {
		name: "rightTipBbox",
		ref: l,
		children: [(0, o.jsx)("boxGeometry", { args: [
			.02,
			.02,
			.02
		] }), (0, o.jsx)("meshStandardMaterial", {
			color: "orange",
			transparent: !0,
			opacity: 0
		})]
	})] });
}
function u() {
	let { useXR: e } = a(), t = e((e) => e.session), { scene: n } = r();
	return i(() => {
		t && n.traverse((e) => {
			if (e.isMesh && e.material && e.userData?.xpiHand) {
				let t = e;
				t.material.transparent = !0, t.material.opacity = .5;
			}
		});
	}), null;
}
function d() {
	return (0, o.jsxs)(o.Fragment, { children: [(0, o.jsx)(l, {}), (0, o.jsx)(u, {})] });
}
//#endregion
export { d as default };
