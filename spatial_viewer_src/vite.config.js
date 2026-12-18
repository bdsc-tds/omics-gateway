/**
 * Vite build config for self-hosted Vitessce viewer bundle.
 *
 * Builds main.js in library mode into ES module entry (spatial-viewer.js) plus
 * content-hashed chunks, written directly into Flask app's static directory
 * (omics_gateway/static/vitessce/), where templates/spatial_viewer.html
 * loads entry via url_for('static', ...).
 *
 * Vitessce and its Zarr/loader dependencies reference Node globals such as
 * Buffer and process, absent in browsers, so vite-plugin-node-polyfills
 * supplies browser shims for them.
 *
 * patchVitessce() edits Vitessce's prebuilt bundle as it is read: each patch
 * replaces one exact snippet with call into vitessce_patches.js. Snippets
 * hold minified names specific to this Vitessce version, so build fails
 * unless each matches exactly once; after upgrade, find new snippets in
 * node_modules/vitessce/dist/ (README, "Rebuilding the spatial viewer").
 *
 * Run `npm run build` in `viewer-build` conda env (Node pinned in
 * viewer_build_env.yaml).
 */

import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { nodePolyfills } from 'vite-plugin-node-polyfills';

const PATCH_MODULE = fileURLToPath(
  new URL('./vitessce_patches.js', import.meta.url),
);

// Lowest zoom at which transcripts load (Vitessce's own cutoff: -1); every
// transcript in view downloads, so lower values cost more
const POINT_MIN_ZOOM = -3;

const PATCHES = [
  {
    // Vendored copy instead of cdn.vitessce.io
    name: 'parquet-wasm',
    find: '"https://cdn.vitessce.io/parquet-wasm@2c23652/esm/parquet_wasm.js"',
    replace: '/* @vite-ignore */ gatewayParquetWasmUrl()',
  },
  {
    // Vendored copy instead of data-1.vitessce.io
    name: 'gene mapping',
    find: 'WIi = "https://data-1.vitessce.io/genes_filtered.json"',
    replace: 'WIi = gatewayGeneMappingUrl()',
  },
  {
    // Embedding cells absent from matrix (other samples' in sample's Merged
    // UMAP) read row -1, kept as -1 so colormap below skips them (a: matrix
    // row per point)
    name: 'missing expression',
    find: 'const a = r === u8e ? s : r[s];\n      return n[0][a];',
    replace:
      'const a = r === u8e ? s : r[s];\n      return a < 0 ? -1 : n[0][a];',
  },
  {
    // Points without expression keep own colour, default grey for them
    name: 'missing expression colour',
    find: '    if(uIsExpressionMode) {\n      float normalizedExpressionValue',
    replace:
      '    if(uIsExpressionMode && expressionValue >= 0.0) {\n' +
      '      float normalizedExpressionValue',
  },
  {
    // Unassigned cells grey, darker than unselected ones; other sets take
    // palette slot from config's set order (o: set node)
    name: 'set colours',
    find: 'const f = o.color ? o.color : xl[c % xl.length];',
    replace:
      'const f = o.color ? o.color : ' +
      'o.name === "Unassigned" ? [128, 128, 128] : ' +
      'xl[gatewaySetColourIndex(s, o.name, c) % xl.length];',
  },
  {
    // Set lists in data prep's order instead of plain text sort, from
    // categorical codes (o: categories, c: categories present)
    name: 'set order',
    find: 'const A = o.filter((h, p) => c[p]).sort();',
    replace: 'const A = o.filter((h, p) => c[p]).sort(gatewaySetNameCompare);',
  },
  {
    // Same for set lists read as strings (s: label per cell)
    name: 'set order strings',
    find: 'f = Array.from(new Set(A ? s.filter((g) => !Jme(g)) : s)).sort();',
    replace:
      'f = Array.from(new Set(A ? s.filter((g) => !Jme(g)) : s))' +
      '.sort(gatewaySetNameCompare);',
  },
  {
    // Carried set colours completed by loader's for sets they lack (r:
    // coordination type, n: current values, i: loader's value)
    name: 'set colours complete',
    find: '(n && n[r]) === null && s && s(i);',
    replace:
      '(n && n[r]) === null ? s && s(i) : ' +
      's && gatewayCompleteSetColours(r, n && n[r], i, s);',
  },
  {
    // Scatterplot legend lists set colours too, as spatial view's does; it
    // was given no colours, so set-coloured UMAPs had none ($: obsSetColor)
    name: 'scatterplot set legend',
    find: '    obsSetSelection: F,\n    extent: Ec,',
    replace: '    obsSetSelection: F,\n    obsSetColor: $,\n    extent: Ec,',
  },
  {
    // Scatterplot aggregates genes before taking extents, so its legend must
    // get one extent, as spatial legends do (Ec: extents); after set legend
    name: 'scatterplot legend extent',
    find: '    extent: Ec,\n    missing: ja,',
    replace: '    extent: Ec?.[0],\n    missing: ja,',
  },
  {
    // Legend titled difference of two genes with first one ($: strategy, Ke:
    // gene labels)
    name: 'legend difference title',
    find: ': Fe = "Mean of features" : Fe = Ke?.[0];',
    replace:
      ': Fe = "Mean of features" : $ === "difference" && Ke?.length === 2' +
      ' ? Fe = Ke.join(" - ") : Fe = Ke?.[0];',
  },
  {
    // View prop hiding pointer and lasso tools, which scatterplot does not
    // pass on (t: view props)
    name: 'scatterplot hide tools',
    find: 'children: [H(Uxe, {\n    ref: Gt,\n    uuid: e,',
    replace:
      'children: [H(Uxe, {\n    ref: Gt,\n    uuid: e,\n' +
      '    hideTools: t.hideTools,',
  },
  {
    // Tooltip stacking offset moved crosshair drawn for other views' hover
    // below cell (C: hovered view, e: this view, Z: cell's y)
    name: 'crosshair position',
    find: 'y: Z + (S += 20 + 15 * Object.keys($).length),',
    replace: 'y: C === e ? Z + (S += 20 + 15 * Object.keys($).length) : Z,',
  },
  {
    // Tooltip gets spots' sets, which spatial layers already receive
    name: 'spot tooltip sets data',
    find: 'obsSegmentationsSetsData: us,',
    replace: 'obsSegmentationsSetsData: us, obsSpotsSetsData: Uc,',
  },
  {
    // Spot rows built as cells' are; crosshair offset as 'crosshair position'
    name: 'spot tooltip sets',
    find:
      '    return H(EV, { parentUuid: e, sourceUuid: C, tooltipsVisible: T, ' +
      'tooltipCrosshairsVisible: R, width: n, height: r, info: {\n' +
      // biome-ignore lint/suspicious/noTemplateCurlyInString: Vitessce's code
      '      [`${Hr(_)} ID`]: Q\n' +
      '    }, x: F, y: $ + (S += 30), featureType: o, featureLabelsMap: s }, w);\n' +
      '  }), l?.map((w) => {',
    replace:
      '    const gatewayInfo = DLr(t.obsSpotsSetsData?.[w], _, Q);\n' +
      '    return H(EV, { parentUuid: e, sourceUuid: C, tooltipsVisible: T, ' +
      'tooltipCrosshairsVisible: R, width: n, height: r, info: gatewayInfo, ' +
      'x: F, y: C === e ? $ + (S += 20 + 15 * Object.keys(gatewayInfo).length) ' +
      ': $, featureType: o, featureLabelsMap: s }, w);\n' +
      '  }), l?.map((w) => {',
  },
  {
    // Tooltips get loaded segmentation feature columns and their row ids;
    // after 'spot tooltip sets data' (Cs: feature data, Fi: matrix indices)
    name: 'metric tooltip data',
    find: 'obsSegmentationsSetsData: us, obsSpotsSetsData: Uc,',
    replace:
      'obsSegmentationsSetsData: us, obsSpotsSetsData: Uc, ' +
      'gatewaySegmentationsFeatureData: Cs, gatewaySegmentationsMatrixIndices: Fi,',
  },
  {
    // Segmentation rows gain shown Metric layer's value (F: sets data, Q:
    // obs type, T: hovered id, g, h, p: layers, channels, channel values)
    name: 'metric tooltip',
    find: 'F = m?.[w]?.[_], $ = DLr(F, Q, T, L, N);',
    replace:
      'F = m?.[w]?.[_], $ = gatewayMetricTooltipInfo(DLr(F, Q, T, L, N), Q, T, ' +
      'g, h, p?.[0], t.gatewaySegmentationsFeatureData, ' +
      't.gatewaySegmentationsMatrixIndices);',
  },
  {
    // Dot plot height grows with genes (C: dot plot data)
    name: 'dot plot height',
    find: 'T = n ? Xc(s - w - _ - 50, 10, 1 / 0) :',
    replace: 'T = n ? gatewayDotPlotHeight(Xc(s - w - _ - 50, 10, 1 / 0), C) :',
  },
  {
    // Transcripts load below Vitessce's zoom -1 cutoff, in coarser tiles sized
    // in image pixels, not transcripts' own units (q: their transform)
    name: 'point min zoom',
    find: 'maxZoom: -1,\n      minZoom: -1,\n      tileSize: 512,',
    replace:
      `maxZoom: -1,\n      minZoom: ${POINT_MIN_ZOOM},\n` +
      '      tileSize: 512 / (q ? Math.hypot(q[0], q[1]) : 1),',
  },
  {
    // Transcripts stay visible when zoomed out (radius is in world units);
    // floor kept below radius cap (C), which follows point radius
    name: 'point min size',
    find: 'getRadius: y,\n          radiusMaxPixels: C,',
    replace:
      'getRadius: y,\n          radiusMinPixels: Math.min(1, C),\n' +
      '          radiusMaxPixels: C,',
  },
  {
    // Coarse tiles split into at most 4x4 row-group lookups, not 256-unit
    // squares (n: tile bbox); each lookup rescans query cache
    name: 'point tile lookups',
    find: 'l = o ?? "morton_code_2d", c = 256;',
    replace:
      'l = o ?? "morton_code_2d", ' +
      'c = Math.max(256, Math.max(n.right - n.left, n.bottom - n.top) / 4);',
  },
  {
    // Point colours in beta spatial view (G: point layer coordination, fa:
    // point gene indices)
    name: 'point colours',
    find: '[fa, da, Gr] = JSe(S, w, C, _),',
    replace:
      '[fa, da, Gr] = JSe(S, w, C, _), ' +
      'gatewayPointColoursDone = useGatewayPointColours(G, fa),',
  },
  {
    // Layer controller keeps colours of deselected genes, so edited colour
    // survives reselection (I: featureColor, C: featureSelection)
    name: 'point colours kept',
    find: 'const Ke = (I ?? []).filter((It) => C.includes(It.name)), Fe =',
    replace: 'const Ke = I ?? [], Fe =',
  },
  {
    // Hidden Transcript layer fetches nothing; deck.gl loads tiles of
    // invisible layers too (c: layer visible)
    name: 'point hidden no fetch',
    find:
      'getTileData: async (le) => {\n' +
      '        const { index: Ee, signal: he, bbox: Ie, zoom: ce } = le,',
    replace:
      'getTileData: async (le) => {\n' +
      '        if (!c) return { src: { x: [], y: [], featureIndices: [] }, length: 0 };\n' +
      '        const { index: Ee, signal: he, bbox: Ie, zoom: ce } = le,',
  },
  {
    // Showing or hiding Transcript layer reloads its tiles
    name: 'point visibility reload',
    find:
      'getTileData: [\n          M,\n          h,\n          A,\n          f,\n' +
      '          d,\n          L,\n          u,\n          p\n        ]',
    replace:
      'getTileData: [\n          M,\n          h,\n          A,\n          f,\n' +
      '          d,\n          L,\n          u,\n          p,\n          c\n        ]',
  },
  {
    // Row-group min/max from footer statistics instead of downloading row
    // group (vZ: footers by part, yve: row group load, r: column, i: index)
    name: 'row-group extents',
    find:
      'a = o.meta?.store, c = (await yve({ queryClient: s, store: a }, n, i))' +
      '.getChild(r);',
    replace:
      'a = o.meta?.store, gatewayExtent = gatewayRowGroupExtent(' +
      'await vZ({ queryClient: s, store: a }, n), r, i);\n' +
      '      if (gatewayExtent) return gatewayExtent;\n' +
      '      const c = (await yve({ queryClient: s, store: a }, n, i))' +
      '.getChild(r);',
  },
  {
    // Transcript sub-rows only while layer is visible (`l`: per-feature rows,
    // `Be`: genes selected, `d`: layer visible)
    name: 'point sub-rows visible',
    find: 'l && Be ? Le(kr, { children: [C.map((Ke) => H(RFr, {',
    replace: 'l && Be && d ? Le(kr, { children: [C.map((Ke) => H(RFr, {',
  },
  {
    // Served data never changes: later views skip refetching shared queries
    // (failed ones retry on mount); unused kept 10 min as gene changes reuse
    name: 'queries never stale',
    find: 'refetchOnWindowFocus: !1,',
    replace: 'refetchOnWindowFocus: !1, staleTime: 1 / 0, gcTime: 6e5,',
  },
  {
    // Gene chips: raw selection setter, so Clear keeps colour encoding
    name: 'gene chips clear',
    find:
      'setGeneSelection: ve, setGeneFilter: Q, setGeneHighlight: T, ' +
      'enableMultiSelect: s,',
    replace:
      'setGeneSelection: ve, gatewayClearSelection: () => _(null), ' +
      'setGeneFilter: Q, setGeneHighlight: T, enableMultiSelect: s,',
  },
  {
    // Gene chips between search box and table, which shrinks to fit (`s`:
    // selection, `l`: list's setter, `c`: multi-select, `o`: labels)
    name: 'gene chips',
    find:
      'onChange: b }), H(GOr, { columns: S, columnLabels: w, data: E, ' +
      'hasColorEncoding: r, idKey: "key", selectedIds: s, onChange: B, ' +
      'allowMultiple: c, allowUncheck: c, requireShiftForMultiSelect: u, ' +
      'showTableHead: w.length > 1, width: e, height: n - 34 })',
    replace:
      'onChange: b }), H(GatewayGeneChips, { enabled: c, selection: s, ' +
      'setSelection: l, clearSelection: t.gatewayClearSelection, ' +
      'labels: o, cleanId: ZS }), H(GOr, { columns: S, columnLabels: w, ' +
      'data: E, hasColorEncoding: r, idKey: "key", selectedIds: s, ' +
      'onChange: B, allowMultiple: c, allowUncheck: c, ' +
      'requireShiftForMultiSelect: u, showTableHead: w.length > 1, ' +
      'width: e, height: n - 34 - gatewayGeneChipsHeight(c, s) })',
  },
  {
    // Set buttons: subscriber passes selection setter to sets manager
    name: 'set buttons setter',
    find: 'onCheckLevel: U, onNodeSetColor: Z,',
    replace:
      'onCheckLevel: U, gatewaySetObsSetSelection: I, onNodeSetColor: Z,',
  },
  {
    // Set buttons in toolbar (`n`: sets, `s`: selection, `B`: onCheckLevel)
    name: 'set buttons',
    find:
      'H("div", { className: me.setOperationButtons, children: H(c$n, { ' +
      'onUnion: L, onIntersection: N, onComplement: F, operatable: g, ' +
      'hasCheckedSetsToUnion: $, hasCheckedSetsToIntersect: U, ' +
      'hasCheckedSetsToComplement: V }) })',
    replace:
      'Le("div", { className: me.setOperationButtons, children: [' +
      'H(GatewaySetButtons, { sets: n, selection: s, ' +
      'onCheckLevel: B, setSelection: t.gatewaySetObsSetSelection }), ' +
      'H(c$n, { onUnion: L, onIntersection: N, onComplement: F, ' +
      'operatable: g, hasCheckedSetsToUnion: $, ' +
      'hasCheckedSetsToIntersect: U, hasCheckedSetsToComplement: V })] })',
  },
  {
    // Internals for gateway_views.js (Ua useLoaders, Cb useObsSetsData, Ha
    // TitleInfo, pl useReady, eg useUrls, qA mergeObsSets, Io view types)
    name: 'view internals',
    find: 'export {\n  SUt as $,',
    replace:
      'export {\n  Ua as gatewayUseLoaders, Cb as gatewayUseObsSetsData, ' +
      'Ha as GatewayTitleInfo, pl as gatewayUseReady, eg as gatewayUseUrls, ' +
      'qA as gatewayMergeObsSets, Io as gatewayComponentCoordinationTypes,\n' +
      '  SUt as $,',
  },
  {
    // Scatterplot in tab reads scopes from props, as before Vitessce 4.1.1;
    // its uid has no layout entry for Vitessce's lookup (qht: useViewMapping,
    // Ga, fee: scope hooks, t: view props)
    name: 'scatterplot tab scopes',
    find: '] = qht(g), y = VN(), C = Y8(e);',
    replace:
      '] = gatewayViewMapping(t, qht(g), Ga(t.coordinationScopes || {}), ' +
      'fee(t.coordinationScopes || {}, t.coordinationScopesBy || {})), ' +
      'y = VN(), C = Y8(e);',
  },
  {
    // Auto-fill in beta spatial view (gt: segmentation channel coordination)
    name: 'auto-fill',
    find: 'S, w, X.SEGMENTATION_LAYER, X.SEGMENTATION_CHANNEL), vt = Fc([',
    replace:
      'S, w, X.SEGMENTATION_LAYER, X.SEGMENTATION_CHANNEL), ' +
      'gatewayAutoFillDone = useGatewayAutoFill(gt), vt = Fc([',
  },
  {
    // Scale bar length from config's microns per unit, hidden without it
    // (Wte: Viv's ScaleBarLayer, i: 3D mode)
    name: 'scale bar size',
    find:
      'return !e || !n || !r || i ? null : new Wte({\n' +
      '      id: "scalebar-layer",\n      unit: "um",\n      size: 1,\n',
    replace:
      'return !e || !n || !r || i || !gatewayMicronsPerUnit() ? null : new Wte({\n' +
      '      id: "scalebar-layer",\n      unit: "um",\n' +
      '      size: gatewayMicronsPerUnit(),\n',
  },
  {
    // Scale bar dark on light box (y, C, B: bar and end ticks, E: label)
    name: 'scale bar colour',
    find: 'return [y, C, B, E];\n  }\n};\nWte.layerName = "ScaleBarLayer";',
    replace:
      'return gatewayScaleBarLayers([y, C, B, E]);\n  }\n};\n' +
      'Wte.layerName = "ScaleBarLayer";',
  },
  {
    // Layer controller rows keep slider beside label down to 300 px wide;
    // Vitessce wraps below 450 px, wider than gateway's panel
    name: 'layer rows inline',
    // biome-ignore lint/suspicious/noTemplateCurlyInString: Vitessce's code
    find: 'BFr = 450, kQe = `@container (max-width: ${BFr}px)`',
    // biome-ignore lint/suspicious/noTemplateCurlyInString: Vitessce's code
    replace: 'BFr = 300, kQe = `@container (max-width: ${BFr}px)`',
  },
  {
    // Image layer header spacer follows 12-column grid as in 4.0.1; its 44 px
    // minimum overflows gateway's panel and wraps expand button
    name: 'layer header spacer',
    find: 'SFr = { flexShrink: 0, minWidth: "44px" }',
    replace: 'SFr = {}',
  },
];

// Function to apply PATCHES to Vitessce's prebuilt bundle
function patchVitessce() {
  const applied = new Set();
  return {
    name: 'patch-vitessce',
    enforce: 'pre',
    transform(code, id) {
      if (!id.includes('/node_modules/vitessce/dist/')) return null;
      let patched = code;
      for (const patch of PATCHES) {
        const count = patched.split(patch.find).length - 1;
        if (count === 0) continue;
        if (count > 1) {
          this.error(`Vitessce patch '${patch.name}' matches ${count} times`);
        }
        patched = patched.replace(patch.find, () => patch.replace);
        applied.add(patch.name);
      }
      if (patched === code) return null;
      const names =
        'useGatewayAutoFill, gatewayDotPlotHeight, gatewayGeneMappingUrl, ' +
        'gatewayParquetWasmUrl, useGatewayPointColours, ' +
        'GatewayGeneChips, gatewayGeneChipsHeight, GatewaySetButtons, ' +
        'gatewayRowGroupExtent, ' +
        'gatewayMicronsPerUnit, gatewayScaleBarLayers, gatewaySetColourIndex, ' +
        'gatewayCompleteSetColours, gatewaySetNameCompare, gatewayViewMapping, ' +
        'gatewayMetricTooltipInfo';
      const header = `import { ${names} } from ${JSON.stringify(PATCH_MODULE)};\n`;
      return { code: header + patched, map: null };
    },
    buildEnd() {
      const missing = PATCHES.filter((patch) => !applied.has(patch.name));
      if (missing.length) {
        const list = missing.map((patch) => patch.name).join(', ');
        this.error(`Vitessce patches not applied: ${list}`);
      }
    },
  };
}

// Chunk holding Vitessce's internals; same module as 'vitessce' imports, so
// one React context. Name changes with Vitessce version
const VITESSCE_CHUNK = fileURLToPath(
  new URL('./node_modules/vitessce/dist/index-BL5KKRfQ.js', import.meta.url),
);

export default defineConfig({
  plugins: [patchVitessce(), nodePolyfills()],
  resolve: { alias: { 'gateway-vitessce-internals': VITESSCE_CHUNK } },
  build: {
    outDir: '../omics_gateway/static/vitessce',
    emptyOutDir: true,
    // Single stylesheet rather than per-chunk CSS, so template has one
    // predictable file to link.
    cssCodeSplit: false,
    lib: {
      entry: 'main.js',
      formats: ['es'],
      fileName: () => 'spatial-viewer.js',
    },
  },
});
