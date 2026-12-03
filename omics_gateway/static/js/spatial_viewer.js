// Script to hand spatial viewer page over to Vitessce and patch its UI

// Bundle offers no callback and renders either viewer or bare #message div
// on failure, so watch #root to tell which arrived
(() => {
  const root = document.getElementById('root');
  // Bootstrap resets inflate Vitessce's rows, so chrome's CSS leaves with it.
  // Collected before bundle runs, so only chrome's own links are taken
  const chromeStyles = Array.prototype.slice.call(
    document.querySelectorAll('head link[rel="stylesheet"]:not([data-keep])'),
  );

  const configUrl =
    new URLSearchParams(window.location.search).get('config') || '';

  // Extra segmentations' obsType differs from their layer's, so their data is
  // not found; Metric's featureType does resolve
  function extraChannelTypes(config) {
    const space = config.coordinationSpace || {};
    const values = space.obsType || {};
    const meta = space.metaCoordinationScopesBy || {};
    const layerTypes = [];
    const channelTypes = [];
    function collect(level, out) {
      const scopes = level?.obsType || {};
      const featureTypes = level?.featureType || {};
      Object.keys(scopes).forEach((scope) => {
        if (featureTypes[scope]) return;
        out.push(values[scopes[scope]]);
      });
    }
    Object.keys(meta).forEach((key) => {
      collect(meta[key].segmentationLayer, layerTypes);
      collect(meta[key].segmentationChannel, channelTypes);
    });
    return channelTypes.filter(
      (type) => type && layerTypes.indexOf(type) === -1,
    );
  }

  const logEl = document.getElementById('spatial-log');
  function log(text) {
    logEl.textContent += `${new Date().toTimeString().slice(0, 8)}  ${text}\n`;
  }
  log('Loading viewer bundle');

  new MutationObserver((_records, observer) => {
    const message = root.querySelector('#message');
    if (message) {
      log('Failed to load dataset');
      document.getElementById('spatial-loading').hidden = true;
      // Bundle's own wording is diagnostic, so it goes to Stderr and
      // Message says plainly what failed
      document.getElementById('spatial-error-message').textContent =
        'This spatial dataset could not be loaded in your browser.';
      document.getElementById('spatial-error-stderr').textContent =
        message.textContent;
      document.getElementById('spatial-error').hidden = false;
      observer.disconnect();
    } else if (root.children.length) {
      // Viewer mounted; hand whole page over to it
      log('Starting viewer');
      document.getElementById('chrome').remove();
      chromeStyles.forEach((link) => {
        link.remove();
      });
      observer.disconnect();
      patchSpatialLegends(root);
      patchMetricTooltips();
      orderLayerRows(root);
      limitLassoToCells(root);
      addExportButtons(root, configUrl);
      constrainExtraEncodings(root);
    }
  }).observe(root, { childList: true, subtree: true });

  // Extra segmentations only get fixed colour: menu keeps Static Color alone
  function constrainExtraEncodings(root) {
    // By config: sample switch replaces ?config= without reloading page
    const typesByConfig = {};
    let openedFor = null;

    // Current config's extra segmentation types; empty until fetched
    function currentTypes() {
      const url = new URLSearchParams(window.location.search).get('config');
      if (!url) return [];
      if (!typesByConfig[url]) {
        typesByConfig[url] = [];
        // Bundle fetched same config, so this comes from browser cache
        fetch(url)
          .then((response) => response.json())
          .then((json) => {
            typesByConfig[url] = extraChannelTypes(json);
            constrain();
          })
          .catch(() => {});
      }
      return typesByConfig[url];
    }
    // Portalled menu is outside its row, so get its channel from opener
    root.addEventListener(
      'click',
      (event) => {
        const button = event.target.closest(
          'button[aria-label="Open segmentation channel options menu"]',
        );
        if (!button) return;
        const name = button
          .closest('[class*="layerControllerGrid"]')
          .querySelector('[class*="imageLayerName"]');
        openedFor = name ? name.textContent.trim().toLowerCase() : null;
      },
      true,
    );

    // Also runs on viewer's remount after switch, so types arrive before menu
    function constrain() {
      if (currentTypes().indexOf(openedFor) === -1) return;
      const options = document.querySelectorAll(
        'select[aria-label="Color encoding selector"] ' +
          'option:not([value="spatialChannelColor"])',
      );
      for (let i = 0; i < options.length; i++) {
        // Disable as well as hide: hidden alone may leave it selectable
        options[i].hidden = true;
        options[i].disabled = true;
      }
      // Colormap rows apply only to feature values, so they go too; inline
      // style, as row's class overrides [hidden]
      const labels = document.querySelectorAll(
        '[class*="imageLayerMenuLabel"]',
      );
      for (let j = 0; j < labels.length; j++) {
        if (labels[j].textContent.trim().indexOf('Colormap') !== 0) continue;
        const item = labels[j].closest('li') || labels[j].parentElement;
        item.style.display = 'none';
      }
    }
    new MutationObserver(constrain).observe(document.body, {
      childList: true,
      subtree: true,
    });
  }

  // Vitessce tooltips list only ids and sets: add selected metric from
  // generator's sidecar, fetched on first hover, while Metric layer is on
  function patchMetricTooltips() {
    // By sidecar URL: sample switch replaces ?config= without reloading page
    const sidecars = {};

    // Values of current config's sidecar; null until fetched
    function currentValues() {
      const url = new URLSearchParams(window.location.search).get('config');
      const valuesUrl = (url || '').replace(
        /\.vitessce\.json$/,
        '.metrics.json',
      );
      if (!url || valuesUrl === url) return null;
      if (!sidecars[valuesUrl]) {
        sidecars[valuesUrl] = { values: null };
        fetch(valuesUrl)
          .then((response) => response.json())
          .then((json) => {
            sidecars[valuesUrl].values = json;
            patch();
          });
      }
      return sidecars[valuesUrl].values;
    }

    function format(value) {
      if (value === null) return 'n/a';
      return Number.isInteger(value) ? String(value) : value.toFixed(2);
    }

    // Row's eye icon never changes, but its swatch is blank while hidden
    function metricLayerVisible() {
      const names = document.querySelectorAll('[class*="imageLayerName"]');
      for (let i = 0; i < names.length; i++) {
        if (names[i].textContent.trim() !== 'Metric') continue;
        const row = names[i].closest('[class*="layerControllerGrid"]');
        return !!row?.querySelector(
          '[class*="colorIcon"] svg, [class*="colorIcon"][style*="background"]',
        );
      }
      return false;
    }

    // Metric list checks its selected row's hidden checkbox
    function selectedMetric(values) {
      return values.columns.findIndex((column) => {
        const input = document.querySelector(
          `input[type="checkbox"][value="${column}"]`,
        );
        return input?.checked;
      });
    }

    function patch() {
      // Tooltip is portalled, and React reuses it across hovered cells
      const headers = document.querySelectorAll('th');
      for (let i = 0; i < headers.length; i++) {
        const th = headers[i];
        const tbody = th.closest('tbody');
        // Hovered id is always first row
        if (!tbody || th !== tbody.querySelector('th')) continue;
        if (th.textContent === 'Metric ID') {
          // Metric layer's own, shown while Cell layer is hidden. React
          // never rewrites constant key, so rename sticks
          th.textContent = 'Cell ID';
        } else if (th.textContent !== 'Cell ID') {
          continue;
        }
        // Configs without metrics have no Metric row, so never fetch
        const values = metricLayerVisible() ? currentValues() : null;
        const cellId = th.nextElementSibling.textContent;
        const metric = values ? selectedMetric(values) : -1;
        const key = `${cellId}|${metric}`;
        if (tbody.dataset.metricCell === key) continue;
        tbody.dataset.metricCell = key;
        const old = tbody.querySelector('tr[data-metric-row]');
        if (old) old.remove();
        if (metric < 0) continue;
        const cellValues = values.cells[cellId];
        if (!cellValues) continue;
        const row = document.createElement('tr');
        row.dataset.metricRow = '';
        const name = document.createElement('th');
        name.textContent = values.columns[metric];
        const value = document.createElement('td');
        value.textContent = format(cellValues[metric]);
        row.append(name, value);
        tbody.append(row);
      }
    }
    new MutationObserver(patch).observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
    });
  }

  // Nearest React fiber at or above element
  function fiberOf(element) {
    for (let el = element; el && el !== root; el = el.parentElement) {
      const key = Object.keys(el).find(
        (name) => name.indexOf('__reactFiber$') === 0,
      );
      if (key) return el[key];
    }
    return null;
  }

  // Lasso takes every visible segmentation channel, adding empty selections
  // for those without quadtree; keep only Cell's while any layer is visible
  function limitLassoToCells(root) {
    const seen = new WeakSet();
    let warned = false;
    function warn(text) {
      if (warned) return;
      warned = true;
      console.warn(`Lasso override not applied: ${text}`);
    }

    // Class component above deck.gl canvas; UMAP's lacks segmentation props
    function spatialOf(canvas) {
      let fiber = fiberOf(canvas);
      if (!fiber) warn('no React fiber above canvas');
      for (; fiber; fiber = fiber.return) {
        const node = fiber.stateNode;
        if (node?.props && 'segmentationLayerScopes' in node.props) {
          return node;
        }
      }
      return null;
    }

    function wrap(spatial) {
      const original = spatial.createSelectionLayer;
      if (typeof original !== 'function') {
        warn('createSelectionLayer not found');
        return;
      }
      spatial.createSelectionLayer = function () {
        const props = this.props;
        const coordination = props.segmentationChannelCoordination;
        if (!coordination?.[0]) return original.call(this);
        const trees = this.obsSegmentationsQuadTree;
        // Renamed after upgrade: no channel would join, so keep original
        if (!trees || typeof trees !== 'object') {
          warn('obsSegmentationsQuadTree not found');
          return original.call(this);
        }
        const channels = coordination[0];
        const layers = (props.segmentationLayerCoordination || [])[0] || {};
        const anyVisible = Object.keys(channels).some(
          (layer) =>
            layers[layer]?.spatialLayerVisible &&
            Object.keys(channels[layer]).some(
              (channel) => channels[layer][channel].spatialChannelVisible,
            ),
        );
        // Copies, not store objects: only lasso sees changed visibility
        const values = {};
        Object.keys(channels).forEach((layer) => {
          values[layer] = {};
          Object.keys(channels[layer]).forEach((channel) => {
            // Vitessce 4.2.2 builds quadtrees lazily, on first selection
            const lazy = typeof this.getObsSegmentationsQuadTree === 'function';
            const hasTree = !!(lazy
              ? this.getObsSegmentationsQuadTree(layer, channel)
              : trees[layer]?.[channel]);
            values[layer][channel] = Object.assign(
              {},
              channels[layer][channel],
              { spatialChannelVisible: anyVisible && hasTree },
            );
          });
        });
        // Real instance underneath supplies state and quadtrees
        const view = Object.create(this, {
          props: {
            value: Object.assign({}, props, {
              segmentationChannelCoordination: [values, coordination[1]],
            }),
          },
        });
        return original.call(view);
      };
    }

    function scan() {
      const canvases = root.getElementsByTagName('canvas');
      for (let i = 0; i < canvases.length; i++) {
        if (seen.has(canvases[i])) continue;
        seen.add(canvases[i]);
        const spatial = spatialOf(canvases[i]);
        if (spatial && !seen.has(spatial)) {
          seen.add(spatial);
          wrap(spatial);
        }
      }
    }
    scan();
    // Canvas mounts once data loads, and again if view remounts
    new MutationObserver(scan).observe(root, {
      childList: true,
      subtree: true,
    });
  }

  // Metric draws below cells so they keep hover, but row stays listed
  // after Cell. Flex order is visual only; column-reverse sorts from bottom
  function orderLayerRows(root) {
    function reorder() {
      const names = root.querySelectorAll('[class*="imageLayerName"]');
      let cell = null;
      let metric = null;
      for (let i = 0; i < names.length; i++) {
        const name = names[i].textContent.trim();
        const row = names[i].closest('[class*="layerControllerGrid"]');
        if (name === 'Cell') cell = row;
        if (name === 'Metric') metric = row;
      }
      if (!cell || !metric || cell.parentNode !== metric.parentNode) return;
      const rows = Array.prototype.slice.call(cell.parentNode.children);
      const cellIndex = rows.indexOf(cell);
      const metricIndex = rows.indexOf(metric);
      rows[cellIndex] = metric;
      rows[metricIndex] = cell;
      rows.forEach((row, index) => {
        // Style changes are not observed, so no feedback loop
        if (row.style.order !== String(index)) row.style.order = index;
      });
    }
    reorder();
    new MutationObserver(reorder).observe(root, {
      childList: true,
      subtree: true,
    });
  }

  // Bundle uses "Points", leaves fixed-colour swatches grey, and redraws on
  // selection. Observer must outlive handover
  function patchSpatialLegends(root) {
    function rename() {
      const titles = root.querySelectorAll('[class*="legend"] text');
      for (let i = 0; i < titles.length; i++) {
        if (titles[i].textContent === 'Points') {
          titles[i].textContent = 'Transcript';
        }
      }
    }

    // Bundle leaves fixed-colour swatches grey: recolour them, shrinking
    // full-width bar (96, legend minus padding) to square
    function recolourSwatches() {
      const bars = root.querySelectorAll('[class*="legend"] rect[width="96"]');
      for (let i = 0; i < bars.length; i++) {
        const title = bars[i].ownerSVGElement.querySelector('text');
        const colour = layerColour(title?.textContent);
        if (!colour) continue;
        bars[i].setAttribute('width', '8');
        bars[i].setAttribute('fill', colour);
      }
    }

    // Layer row picker carries channel colour inline, tracking controller
    // changes. Its button shares class prefix, so find coloured swatch
    function layerColour(label) {
      const names = root.querySelectorAll('[class*="imageLayerName"]');
      for (let i = 0; i < names.length; i++) {
        if (names[i].textContent.trim() !== label) continue;
        const row = names[i].closest('[class*="layerControllerGrid"]');
        const icons = row ? row.querySelectorAll('[class*="colorIcon"]') : [];
        for (let j = 0; j < icons.length; j++) {
          if (icons[j].style.backgroundColor) {
            return icons[j].style.backgroundColor;
          }
        }
      }
      return null;
    }

    // Lifted title shares row with obsType label, which long metric names
    // reach: shrink to fit, then truncate
    function fitLiftedTitles() {
      const titles = root.querySelectorAll(
        '[class*="legend"] svg[height="36"] text[y="18"]',
      );
      for (let i = 0; i < titles.length; i++) {
        const title = titles[i];
        const label = title.parentNode.querySelector('text[y="0"]');
        if (!label) continue;
        const box = label.getBBox();
        const room = Number(title.getAttribute('x')) - box.x - box.width - 6;
        const length = title.getComputedTextLength();
        if (room <= 0 || length <= room) continue;
        const size = Math.max(7, (9 * room) / length);
        title.style.fontSize = `${size}px`;
        let text = title.textContent;
        while (text.length > 1 && title.getComputedTextLength() > room) {
          text = text.slice(0, -1);
          title.textContent = `${text}\u2026`;
        }
      }
    }

    // Bundle draws every legend 100 px wide; shrink those without colour bar
    // (set and fixed-colour legends) to their widest label
    function fitSwatchLegends() {
      const legends = root.querySelectorAll('[class*="legend"]');
      for (let i = 0; i < legends.length; i++) {
        const legend = legends[i];
        const svg = legend.querySelector(':scope > svg');
        if (!svg) continue;
        const rects = Array.from(svg.querySelectorAll('rect'));
        const swatchesOnly =
          !legend.querySelector('img, image') &&
          rects.length > 0 &&
          rects.every((rect) => rect.getBBox().width <= 8);
        // Same legend turns into colour bar on gene selection; React does
        // not set its width again, so restore bundle's own
        if (!swatchesOnly) {
          if (legend.dataset.gatewayWidth) {
            svg.style.width = legend.dataset.gatewayWidth;
            legend.style.width = legend.dataset.gatewayWidth;
            delete legend.dataset.gatewayWidth;
          }
          continue;
        }
        let right = 0;
        svg.querySelectorAll('text, rect').forEach((el) => {
          const box = el.getBBox();
          right = Math.max(right, box.x + box.width);
        });
        const width = `${Math.ceil(right) + 4}px`;
        if (svg.style.width === width) continue;
        if (!legend.dataset.gatewayWidth) {
          legend.dataset.gatewayWidth = legend.style.width;
        }
        svg.style.width = width;
        legend.style.width = width;
      }
    }

    // List Metric legend after Cell's, as in layer controller; extras matched
    // by title, since Cell's varies (set name when set-coloured)
    function orderLegends() {
      const legends = root.querySelectorAll('[class*="multiLegend"]');
      for (let i = 0; i < legends.length; i++) {
        const items = Array.prototype.slice.call(legends[i].children);
        // Colour bar tick labels precede titles, so search all texts
        const texts = items.map((item) =>
          Array.prototype.map.call(
            item.querySelectorAll('svg text'),
            (text) => text.textContent,
          ),
        );
        const metricIndex = texts.findIndex(
          (labels) => labels.indexOf('Metric') !== -1,
        );
        if (metricIndex === -1) continue;
        const metric = items.splice(metricIndex, 1)[0];
        texts.splice(metricIndex, 1);
        // Column-reverse: earlier in sorted order is lower on screen
        const cellIndex = texts.findIndex(
          (labels) =>
            !['Transcript', 'Points', 'Nucleus'].some(
              (title) => labels.indexOf(title) !== -1,
            ),
        );
        items.splice(cellIndex === -1 ? items.length : cellIndex, 0, metric);
        items.forEach((item, index) => {
          if (item.style.order !== String(index)) item.style.order = index;
        });
      }
    }

    function patch() {
      rename();
      recolourSwatches();
      fitLiftedTitles();
      fitSwatchLegends();
      orderLegends();
    }
    patch();
    new MutationObserver(patch).observe(root, {
      childList: true,
      subtree: true,
    });
  }

  // Download menu (PNG, SVG) in title bar of deck.gl views (canvas as on
  // screen plus its legends) and Vega plots (whole plot SVG)
  function addExportButtons(root, configUrl) {
    // Read at export time: sample switch replaces ?config=
    function stem() {
      const url =
        new URLSearchParams(window.location.search).get('config') || configUrl;
      return (url.split('/').pop() || 'view').replace(
        /(\.nometrics)?\.vitessce\.json$/,
        '',
      );
    }
    // Exported pixels per CSS pixel of panel
    const EXPORT_SCALE = 4;
    const views = new Map();
    let warned = false;
    function warn(text) {
      if (warned) return;
      warned = true;
      console.warn(`Image export: ${text}`);
    }

    // View component above deck.gl canvas, holding deckRef
    function viewOf(canvas) {
      for (let fiber = fiberOf(canvas); fiber; fiber = fiber.return) {
        const node = fiber.stateNode;
        if (node?.props && 'deckRef' in node.props) return node;
      }
      return null;
    }

    // Smallest ancestor holding element and something matching selector
    function ancestorWith(element, selector) {
      for (let el = element.parentElement; el && el !== root; ) {
        if (el.querySelector(selector)) return el;
        el = el.parentElement;
      }
      return null;
    }

    // File name part from panel title: "Scatterplot (UMAP)" gives umap,
    // "Merged UMAP" merged_umap; plot titles, naming obsType, by pattern
    const FILE_NAMES = [
      [/^Expression by \w+ Set$/, 'violin_plot'],
      [/^Mean Expression by \w+ Set$/, 'dot_plot'],
    ];
    function slugOf(panel) {
      const title =
        panel?.querySelector('[class*="titleLeft"]')?.textContent.trim() || '';
      const embedding = /^Scatterplot \(([^)]+)\)/.exec(title);
      const base = embedding ? embedding[1] : title.replace(/\s*\(.*$/, '');
      const named = FILE_NAMES.find(([pattern]) => pattern.test(base));
      const slug = (named ? named[1] : base)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '_')
        .replace(/^_+|_+$/g, '');
      return slug || 'view';
    }

    // Disabled while view loads data or any layer awaits tiles; layers'
    // isLoaded alone reads true before data arrives
    function ready(view) {
      if (view.panel?.querySelector('[class*="loadingIndicatorBackdrop"]')) {
        return false;
      }
      if (!view.node) return !!plotSvg(view.el);
      const deck = view.node.props.deckRef?.current?.deck;
      const layers = deck?.layerManager?.getLayers?.();
      if (!layers?.length) return false;
      return layers.every((layer) => layer.isLoaded);
    }

    // First non-transparent background at or above element
    function backgroundOf(element) {
      for (let el = element; el; el = el.parentElement) {
        const colour = getComputedStyle(el).backgroundColor;
        if (colour && !/^rgba\(.*, 0\)$|^transparent$/.test(colour)) {
          return colour;
        }
      }
      return '#000';
    }

    // Largest SVG in Vega container is plot itself
    function plotSvg(container) {
      let best = null;
      let bestArea = 0;
      container.querySelectorAll('svg').forEach((svg) => {
        const r = svg.getBoundingClientRect();
        if (r.width * r.height > bestArea) {
          best = svg;
          bestArea = r.width * r.height;
        }
      });
      return best;
    }

    // Computed styles inlined into SVG clones, as stylesheets do not follow
    // them; margin keeps legend titles drawn above their box
    const STYLE_PROPS = [
      'fill',
      'fill-opacity',
      'stroke',
      'stroke-width',
      'stroke-opacity',
      'opacity',
      'font-family',
      'font-size',
      'font-weight',
      'font-style',
      'text-anchor',
      'dominant-baseline',
      'visibility',
      'display',
      'transform',
    ];
    const MARGIN = 20;
    const SVG_NS = 'http://www.w3.org/2000/svg';

    // Shift from text's baseline to alphabetic one, measured on live copy:
    // librsvg (GIMP) and other editors ignore hanging baselines
    function baselineShift(text) {
      const baseline = getComputedStyle(text).dominantBaseline;
      if (!baseline || baseline === 'auto' || baseline === 'alphabetic') {
        return 0;
      }
      const probe = text.cloneNode(true);
      probe.removeAttribute('dominant-baseline');
      probe.style.dominantBaseline = 'alphabetic';
      text.parentNode.appendChild(probe);
      const shift = text.getBBox().y - probe.getBBox().y;
      probe.remove();
      return shift;
    }

    // Standalone SVG copy at CSS size, with margin added on each side
    function svgClone(svg, margin) {
      const clone = svg.cloneNode(true);
      const from = [svg].concat(Array.from(svg.querySelectorAll('*')));
      const to = [clone].concat(Array.from(clone.querySelectorAll('*')));
      from.forEach((el, i) => {
        const style = getComputedStyle(el);
        const shift = el.tagName === 'text' ? baselineShift(el) : 0;
        if (shift) {
          to[i].removeAttribute('dominant-baseline');
          const dy = Number.parseFloat(to[i].getAttribute('dy')) || 0;
          to[i].setAttribute('dy', (dy + shift).toFixed(2));
        }
        const rules = STYLE_PROPS.filter(
          (name) =>
            name !== 'transform' || style.getPropertyValue(name) !== 'none',
        ).map((name) => {
          // Computed url() is absolute, pointing outside clone: keep #id only
          let value = style
            .getPropertyValue(name)
            .replace(/url\("?[^#")]*(#[^")]+)"?\)/g, 'url($1)');
          if (name === 'dominant-baseline' && shift) value = 'alphabetic';
          // Fontconfig takes digits from emoji fonts listed as fallbacks
          if (name === 'font-family') {
            value = value
              .split(',')
              .filter((family) => !/emoji/i.test(family))
              .join(',');
          }
          return `${name}:${value}`;
        });
        to[i].setAttribute('style', rules.join(';'));
      });
      // Nested images draw blank inside SVG image; drawn separately instead
      clone.querySelectorAll('image').forEach((el) => {
        el.remove();
      });
      const box = svg.getBoundingClientRect();
      const width = box.width + 2 * margin;
      const height = box.height + 2 * margin;
      clone.setAttribute('xmlns', SVG_NS);
      clone.setAttribute('width', width);
      clone.setAttribute('height', height);
      clone.setAttribute('viewBox', `${-margin} ${-margin} ${width} ${height}`);
      return clone;
    }

    // Clone as image, rasterised at scale through its own size, not stretched
    function svgImage(clone, scale) {
      ['width', 'height'].forEach((name) => {
        clone.setAttribute(name, clone.getAttribute(name) * scale);
      });
      const text = new XMLSerializer().serializeToString(clone);
      return loadImage(
        `data:image/svg+xml;charset=utf-8,${encodeURIComponent(text)}`,
      );
    }

    function svgNode(name, attributes) {
      const node = document.createElementNS(SVG_NS, name);
      Object.entries(attributes).forEach(([key, value]) => {
        node.setAttribute(key, value);
      });
      return node;
    }

    // Embedded image; xlink:href, as older editors ignore plain href
    function svgPicture(href, box) {
      const node = svgNode('image', { ...box, preserveAspectRatio: 'none' });
      node.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', href);
      return node;
    }

    // Image as data URL, so saved SVG holds it instead of linking to page
    async function dataUrlOf(href) {
      if (href.startsWith('data:')) return href;
      const image = await loadImage(href);
      const canvas = document.createElement('canvas');
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      canvas.getContext('2d').drawImage(image, 0, 0);
      return canvas.toDataURL('image/png');
    }

    function loadImage(src) {
      return new Promise((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = () =>
          reject(new Error(`cannot load ${src.slice(0, 40)}`));
        image.src = src;
      });
    }

    // Draws deck once, synchronously, so caller can copy buffer before it
    // is cleared. React's redraw() defers when viewports changed
    function drawNow(deck, reason) {
      if (typeof deck._drawLayers === 'function') {
        deck._drawLayers(reason);
      } else {
        warn('_drawLayers not found, image may be blank');
        deck.redraw(reason);
      }
    }

    // Canvas copy at EXPORT_SCALE plus legend parts, all read in one task
    function deckCapture(view) {
      const canvas = view.el;
      const deck = view.node.props.deckRef?.current?.deck;
      const box = canvas.getBoundingClientRect();
      // Buffer resized to EXPORT_SCALE x panel for one draw, then restored.
      // Image tiles follow zoom, not pixels, so microscopy only upscales
      const loop = deck.animationLoop;
      const resizable =
        typeof loop?._resizeCanvasDrawingBuffer === 'function' &&
        typeof loop._resizeViewport === 'function';
      const original = loop?.useDevicePixels;
      function resize(ratio) {
        loop.useDevicePixels = ratio;
        loop._resizeCanvasDrawingBuffer();
        loop._resizeViewport();
      }
      if (resizable) {
        resize(EXPORT_SCALE);
      } else {
        warn('pixel ratio not adjustable, exporting at screen resolution');
      }
      const out = document.createElement('canvas');
      const ctx = out.getContext('2d');
      let scale;
      try {
        // Actual ratio: luma clamps to GPU's maximum buffer size
        scale = canvas.width / box.width;
        out.width = canvas.width;
        out.height = canvas.height;
        ctx.fillStyle = backgroundOf(canvas);
        ctx.fillRect(0, 0, out.width, out.height);
        drawNow(deck, 'gateway-export');
        ctx.drawImage(canvas, 0, 0);
      } finally {
        // Resizing clears canvas, so redraw at screen size straight away
        if (resizable) {
          resize(original);
          drawNow(deck, 'gateway-restore');
        }
      }

      // Legend frames over canvas. Colour bars are SVG <image>, or HTML
      // <img> over grey tracks when range is adjustable
      const frames = [];
      view.panel.querySelectorAll('[class*="legend"] svg').forEach((svg) => {
        const r = svg.getBoundingClientRect();
        if (!r.width || r.right <= box.left || r.left >= box.right) return;
        const el = svg.closest('[class*="legend"]');
        if (frames.some((frame) => frame.el === el)) return;
        frames.push({ el });
      });
      // Positions read before awaiting, as legends redraw on selection
      frames.forEach((frame) => {
        const el = frame.el;
        frame.rect = el.getBoundingClientRect();
        frame.colour = getComputedStyle(el).backgroundColor;
        frame.tracks = Array.prototype.map.call(
          el.querySelectorAll('[class*="grayTrack"]'),
          (track) => ({
            colour: getComputedStyle(track).backgroundColor,
            rect: track.getBoundingClientRect(),
          }),
        );
        frame.bars = Array.prototype.map.call(
          el.querySelectorAll('svg image, img'),
          (bar) => ({
            href: bar.getAttribute('href') || bar.src,
            rect: bar.getBoundingClientRect(),
          }),
        );
        frame.svgs = Array.prototype.map.call(
          el.querySelectorAll('svg'),
          (svg) => ({
            clone: svgClone(svg, MARGIN),
            rect: svg.getBoundingClientRect(),
          }),
        );
      });
      return { out, box, scale, frames };
    }

    // Legends drawn over canvas copy
    async function deckImage(capture) {
      const { out, box, scale, frames } = capture;
      const ctx = out.getContext('2d');
      function place(rect, margin) {
        return [
          (rect.left - box.left - margin) * scale,
          (rect.top - box.top - margin) * scale,
          (rect.width + 2 * margin) * scale,
          (rect.height + 2 * margin) * scale,
        ];
      }
      await Promise.all(
        frames.map((frame) =>
          Promise.all([
            Promise.all(frame.bars.map((bar) => loadImage(bar.href))),
            Promise.all(frame.svgs.map((item) => svgImage(item.clone, scale))),
          ]).then(([bars, svgs]) => {
            frame.barImages = bars;
            frame.svgImages = svgs;
          }),
        ),
      );
      frames.forEach((frame) => {
        ctx.fillStyle = frame.colour;
        ctx.fillRect(...place(frame.rect, 0));
        frame.tracks.forEach((track) => {
          ctx.fillStyle = track.colour;
          ctx.fillRect(...place(track.rect, 0));
        });
        frame.barImages.forEach((image, i) => {
          ctx.drawImage(image, ...place(frame.bars[i].rect, 0));
        });
        frame.svgImages.forEach((image, i) => {
          ctx.drawImage(image, ...place(frame.svgs[i].rect, MARGIN));
        });
      });
      return out;
    }

    // Canvas copy embedded as PNG under vector legends; deck.gl draws no
    // vector form
    async function deckSvg(capture) {
      const { out, box, frames } = capture;
      const doc = svgNode('svg', {
        xmlns: SVG_NS,
        width: box.width,
        height: box.height,
        viewBox: `0 0 ${box.width} ${box.height}`,
      });
      function place(rect, margin) {
        return {
          x: rect.left - box.left - margin,
          y: rect.top - box.top - margin,
          width: rect.width + 2 * margin,
          height: rect.height + 2 * margin,
        };
      }
      const bars = await Promise.all(
        frames.map((frame) =>
          Promise.all(frame.bars.map((bar) => dataUrlOf(bar.href))),
        ),
      );
      doc.appendChild(svgPicture(out.toDataURL('image/png'), place(box, 0)));
      frames.forEach((frame, i) => {
        doc.appendChild(
          svgNode('rect', { ...place(frame.rect, 0), fill: frame.colour }),
        );
        frame.tracks.forEach((track) => {
          doc.appendChild(
            svgNode('rect', { ...place(track.rect, 0), fill: track.colour }),
          );
        });
        bars[i].forEach((href, j) => {
          doc.appendChild(svgPicture(href, place(frame.bars[j].rect, 0)));
        });
        frame.svgs.forEach((item) => {
          const { x, y } = place(item.rect, MARGIN);
          item.clone.setAttribute('x', x);
          item.clone.setAttribute('y', y);
          doc.appendChild(item.clone);
        });
      });
      return doc;
    }

    // Whole plot, scrolled-off parts included; legends are part of its SVG
    async function vegaImage(view) {
      const svg = plotSvg(view.el);
      const box = svg.getBoundingClientRect();
      const image = await svgImage(svgClone(svg, 0), EXPORT_SCALE);
      const out = document.createElement('canvas');
      out.width = Math.ceil(box.width * EXPORT_SCALE);
      out.height = Math.ceil(box.height * EXPORT_SCALE);
      const ctx = out.getContext('2d');
      ctx.fillStyle = backgroundOf(view.el);
      ctx.fillRect(0, 0, out.width, out.height);
      ctx.drawImage(image, 0, 0, image.width, image.height);
      return out;
    }

    // Whole plot as vector, on panel background as in PNG
    function vegaSvg(view) {
      const svg = plotSvg(view.el);
      const box = svg.getBoundingClientRect();
      const doc = svgClone(svg, 0);
      const background = svgNode('rect', {
        width: box.width,
        height: box.height,
        fill: backgroundOf(view.el),
      });
      doc.insertBefore(background, doc.firstChild);
      return doc;
    }

    async function exportView(view, format) {
      const capture = view.node ? deckCapture(view) : null;
      let blob;
      if (format === 'svg') {
        const doc = await (capture ? deckSvg(capture) : vegaSvg(view));
        const text = new XMLSerializer().serializeToString(doc);
        blob = new Blob([text], { type: 'image/svg+xml' });
      } else {
        const out = await (capture ? deckImage(capture) : vegaImage(view));
        blob = await new Promise((resolve) => {
          out.toBlob(resolve, 'image/png');
        });
      }
      if (!blob) throw new Error('canvas could not be encoded');
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = `${stem()}_${view.slug}.${format}`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(link.href), 10000);
    }

    // Material "file download" icon, as Vitessce's tool icons
    const ICON =
      '<svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true">' +
      '<path fill="currentColor" d="M5 20h14v-2H5v2zM19 9h-4V3H9v6H5l7 7 7-7z"/>' +
      '</svg>';
    // Icon button first in title bar, styled as its neighbours
    function titleButton(view) {
      const bar = view.panel?.querySelector('[class*="titleButtons"]');
      if (!bar || bar.querySelector('.gateway-export')) return null;
      const model = bar.querySelector('button');
      const button = document.createElement('button');
      button.className = model ? model.className : '';
      button.innerHTML = ICON;
      const icon = model?.querySelector('svg');
      if (icon) {
        button.firstChild.setAttribute('class', icon.getAttribute('class'));
      }
      bar.insertBefore(button, bar.firstChild);
      return button;
    }

    function runExport(view, format) {
      view.busy = true;
      view.button.disabled = true;
      exportView(view, format)
        .catch((error) => {
          console.error('Image export failed', error);
        })
        .finally(() => {
          view.busy = false;
          view.button.disabled = !ready(view);
        });
    }

    // Format menu on body, so panel overflow cannot clip it
    let menu = null;
    function closeMenu() {
      if (!menu) return;
      menu.el.remove();
      menu.button.setAttribute('aria-expanded', 'false');
      menu = null;
    }
    function openMenu(view) {
      const el = document.createElement('div');
      el.className = 'gateway-export-menu';
      el.setAttribute('role', 'menu');
      el.style.background = backgroundOf(view.panel);
      el.style.color = getComputedStyle(view.panel).color;
      // Page body is serif; panel title carries Vitessce's font
      const title = view.panel.querySelector('[class*="titleLeft"]');
      el.style.fontFamily = getComputedStyle(title || view.panel).fontFamily;
      ['png', 'svg'].forEach((format) => {
        const item = document.createElement('button');
        item.type = 'button';
        item.setAttribute('role', 'menuitem');
        item.textContent = `Download ${format.toUpperCase()}`;
        item.addEventListener('click', () => {
          closeMenu();
          runExport(view, format);
        });
        el.appendChild(item);
      });
      const r = view.button.getBoundingClientRect();
      el.style.top = `${r.bottom + 2}px`;
      el.style.right = `${document.documentElement.clientWidth - r.right}px`;
      document.body.appendChild(el);
      view.button.setAttribute('aria-expanded', 'true');
      menu = { el, button: view.button };
      el.firstChild.focus();
    }
    document.addEventListener('pointerdown', (event) => {
      if (menu && !menu.el.contains(event.target)) {
        if (!menu.button.contains(event.target)) closeMenu();
      }
    });
    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape' || !menu) return;
      const button = menu.button;
      closeMenu();
      button.focus();
    });
    window.addEventListener('resize', closeMenu);

    function addButton(view) {
      const button = titleButton(view);
      if (!button) return;
      button.type = 'button';
      button.classList.add('gateway-export');
      button.title = 'Download image';
      button.setAttribute('aria-label', 'Download view as image');
      button.setAttribute('aria-haspopup', 'menu');
      button.setAttribute('aria-expanded', 'false');
      button.disabled = !ready(view);
      button.addEventListener('click', () => {
        const open = menu?.button === button;
        closeMenu();
        if (!open) openMenu(view);
      });
      view.button = button;
    }

    // Views keyed by deck canvas or Vega container; node only for deck
    function track(el, node) {
      if (!views.has(el)) {
        const panel = ancestorWith(el, '[class*="titleLeft"]');
        views.set(el, { el, node, panel, slug: slugOf(panel) });
      }
      addButton(views.get(el));
    }

    function scan() {
      const canvases = root.getElementsByTagName('canvas');
      for (let i = 0; i < canvases.length; i++) {
        const node = views.get(canvases[i])?.node || viewOf(canvases[i]);
        if (node) track(canvases[i], node);
      }
      root.querySelectorAll('[class*="vegaContainer"]').forEach((el) => {
        track(el, null);
      });
    }
    scan();
    // Title bars and plots mount with data and again if their view remounts
    new MutationObserver(scan).observe(root, {
      childList: true,
      subtree: true,
    });
    // Panning loads new tiles, so readiness is polled rather than set once
    setInterval(() => {
      views.forEach((view, el) => {
        if (!el.isConnected) {
          views.delete(el);
        } else if (view.button && !view.busy) {
          view.button.disabled = !ready(view);
          if (view.button.disabled && menu?.button === view.button) {
            closeMenu();
          }
        }
      });
    }, 500);
  }
})();
