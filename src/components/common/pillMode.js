// Smoked Optical Glass "Theme Switch" Web Component (<pill-mode>) — Pure JS, 60 FPS
// True 2D Signed-Distance-Field (C2 cubic smooth-min) + zero-GC sub-pixel Marching Squares contour tracer.
// Renders multi-layered physical smoked glass: ambient shadow, dense smoked interior, top skylight crown,
// lower exit caustic bounce, crisp specular outer bevel, and subtle prismatic dispersion hairline.

const STAGE_W = 420;
const STAGE_H = 260;
const CX = 210;
const CY = 140;

const COMPACT_VB = { x: 112, y: 94, w: 196, h: 92 };

const clamp = (v, lo = 0, hi = 1) => (v < lo ? lo : v > hi ? hi : v);
const lerp = (a, b, t) => a + (b - a) * t;
const seg = (v, a, b) => clamp((v - a) / (b - a));

const ease = {
  outCubic: (x) => 1 - Math.pow(1 - clamp(x), 3),
  inCubic: (x) => Math.pow(clamp(x), 3),
  inOutCubic: (x) => {
    x = clamp(x);
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  },
  outQuart: (x) => 1 - Math.pow(1 - clamp(x), 4),
  outQuint: (x) => 1 - Math.pow(1 - clamp(x), 5),
  inOutQuart: (x) => {
    x = clamp(x);
    return x < 0.5 ? 8 * x * x * x * x : 1 - Math.pow(-2 * x + 2, 4) / 2;
  },
  outBack: (x, s = 1.55) => {
    x = clamp(x);
    return 1 + (s + 1) * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2);
  },
};

// ---------------------------------------------------------------------------
// 2D Signed Distance Primitives
// ---------------------------------------------------------------------------
function sdCapsuleH(px, py, cx, cy, w, h) {
  const r = Math.max(1, h * 0.5);
  const halfSpan = Math.max(0, w * 0.5 - r);
  const dx = Math.max(0, Math.abs(px - cx) - halfSpan);
  const dy = py - cy;
  return Math.hypot(dx, dy) - r;
}

// ---------------------------------------------------------------------------
// Fast Zero-GC Sub-Pixel Marching Squares -> Smooth Closed SVG Path
// ---------------------------------------------------------------------------
const GRID_STEP = 4;
const GRID_X0 = 12;
const GRID_Y0 = 8;
const GRID_COLS = 99;
const GRID_ROWS = 61;
const STRIDE = GRID_COLS + 1;
const MAX_EDGES = (GRID_COLS + 1) * (GRID_ROWS + 1) * 2;

const _field = new Float32Array((GRID_COLS + 1) * (GRID_ROWS + 1));
const _nextA = new Int32Array(MAX_EDGES).fill(-1);
const _nextB = new Int32Array(MAX_EDGES).fill(-1);
const _edgeX = new Float32Array(MAX_EDGES);
const _edgeY = new Float32Array(MAX_EDGES);
const _visited = new Uint8Array(MAX_EDGES);
const _activeEdges = new Int32Array(6144);

const MS_TABLE = [
  [], [[3, 0]], [[0, 1]], [[3, 1]],
  [[1, 2]], [[3, 2], [1, 0]], [[0, 2]], [[3, 2]],
  [[2, 3]], [[2, 0]], [[0, 3], [2, 1]], [[2, 1]],
  [[1, 3]], [[1, 0]], [[0, 3]], [],
];

function evaluateField(sdfFn, bounds = null) {
  const ix0 = bounds ? Math.max(0, Math.floor((bounds.x0 - GRID_X0) / GRID_STEP)) : 0;
  const iy0 = bounds ? Math.max(0, Math.floor((bounds.y0 - GRID_Y0) / GRID_STEP)) : 0;
  const ix1 = bounds ? Math.min(GRID_COLS, Math.ceil((bounds.x1 - GRID_X0) / GRID_STEP)) : GRID_COLS;
  const iy1 = bounds ? Math.min(GRID_ROWS, Math.ceil((bounds.y1 - GRID_Y0) / GRID_STEP)) : GRID_ROWS;

  for (let iy = iy0; iy <= iy1; iy++) {
    const py = GRID_Y0 + iy * GRID_STEP;
    const rowOff = iy * STRIDE;
    for (let ix = ix0; ix <= ix1; ix++) {
      const px = GRID_X0 + ix * GRID_STEP;
      _field[rowOff + ix] = sdfFn(px, py);
    }
  }
  return { ix0, iy0, ix1, iy1 };
}

function traceContourPath(iso, box) {
  const { ix0, iy0, ix1, iy1 } = box;
  let activeCount = 0;

  function addSeg(k1, x1, y1, k2, x2, y2) {
    if (_nextA[k1] === -1) {
      _activeEdges[activeCount++] = k1;
      _edgeX[k1] = x1;
      _edgeY[k1] = y1;
      _nextA[k1] = k2;
    } else {
      _nextB[k1] = k2;
    }
    if (_nextA[k2] === -1) {
      _activeEdges[activeCount++] = k2;
      _edgeX[k2] = x2;
      _edgeY[k2] = y2;
      _nextA[k2] = k1;
    } else {
      _nextB[k2] = k1;
    }
  }

  for (let iy = iy0; iy < iy1; iy++) {
    const row0 = iy * STRIDE;
    const row1 = (iy + 1) * STRIDE;
    const py = GRID_Y0 + iy * GRID_STEP;
    for (let ix = ix0; ix < ix1; ix++) {
      const v0 = _field[row0 + ix];
      const v1 = _field[row0 + ix + 1];
      const v2 = _field[row1 + ix + 1];
      const v3 = _field[row1 + ix];

      let code = 0;
      if (v0 < iso) code |= 1;
      if (v1 < iso) code |= 2;
      if (v2 < iso) code |= 4;
      if (v3 < iso) code |= 8;
      if (code === 0 || code === 15) continue;

      let segs = MS_TABLE[code];
      if (code === 5 || code === 10) {
        const centerInside = (v0 + v1 + v2 + v3) * 0.25 < iso;
        if (code === 5) segs = centerInside ? [[3, 2], [1, 0]] : [[3, 0], [1, 2]];
        else segs = centerInside ? [[0, 3], [2, 1]] : [[0, 1], [2, 3]];
      }

      const px = GRID_X0 + ix * GRID_STEP;
      for (let s = 0; s < segs.length; s++) {
        const eA = segs[s][0];
        const eB = segs[s][1];
        let kA, xA, yA, kB, xB, yB;

        if (eA === 0) {
          kA = (row0 + ix) * 2;
          xA = px + clamp((iso - v0) / (v1 - v0 || 1e-6)) * GRID_STEP;
          yA = py;
        } else if (eA === 1) {
          kA = (row0 + ix + 1) * 2 + 1;
          xA = px + GRID_STEP;
          yA = py + clamp((iso - v1) / (v2 - v1 || 1e-6)) * GRID_STEP;
        } else if (eA === 2) {
          kA = (row1 + ix) * 2;
          xA = px + clamp((iso - v3) / (v2 - v3 || 1e-6)) * GRID_STEP;
          yA = py + GRID_STEP;
        } else {
          kA = (row0 + ix) * 2 + 1;
          xA = px;
          yA = py + clamp((iso - v0) / (v3 - v0 || 1e-6)) * GRID_STEP;
        }

        if (eB === 0) {
          kB = (row0 + ix) * 2;
          xB = px + clamp((iso - v0) / (v1 - v0 || 1e-6)) * GRID_STEP;
          yB = py;
        } else if (eB === 1) {
          kB = (row0 + ix + 1) * 2 + 1;
          xB = px + GRID_STEP;
          yB = py + clamp((iso - v1) / (v2 - v1 || 1e-6)) * GRID_STEP;
        } else if (eB === 2) {
          kB = (row1 + ix) * 2;
          xB = px + clamp((iso - v3) / (v2 - v3 || 1e-6)) * GRID_STEP;
          yB = py + GRID_STEP;
        } else {
          kB = (row0 + ix) * 2 + 1;
          xB = px;
          yB = py + clamp((iso - v0) / (v3 - v0 || 1e-6)) * GRID_STEP;
        }

        if (kA !== kB) addSeg(kA, xA, yA, kB, xB, yB);
      }
    }
  }

  let d = '';
  for (let i = 0; i < activeCount; i++) {
    const start = _activeEdges[i];
    if (_visited[start]) continue;

    const pts = [];
    let prev = -1;
    let curr = start;
    let guard = 0;
    while (curr !== -1 && !_visited[curr] && guard++ < 4096) {
      _visited[curr] = 1;
      pts.push(_edgeX[curr], _edgeY[curr]);
      const n1 = _nextA[curr];
      const n2 = _nextB[curr];
      const next = n1 !== prev && n1 !== -1 ? n1 : n2 !== prev ? n2 : -1;
      prev = curr;
      curr = next;
    }

    const n = pts.length >> 1;
    if (n < 4) continue;

    const sx = new Float32Array(n);
    const sy = new Float32Array(n);
    for (let j = 0; j < n; j++) {
      const jp = (j - 1 + n) % n;
      const jn = (j + 1) % n;
      sx[j] = pts[j * 2] * 0.66 + (pts[jp * 2] + pts[jn * 2]) * 0.17;
      sy[j] = pts[j * 2 + 1] * 0.66 + (pts[jp * 2 + 1] + pts[jn * 2 + 1]) * 0.17;
    }

    const stridePt = n > 28 ? 2 : 1;
    const rx = [];
    const ry = [];
    for (let j = 0; j < n; j += stridePt) {
      rx.push(sx[j]);
      ry.push(sy[j]);
    }
    const m = rx.length;
    if (m < 3) continue;

    const mx0 = (rx[m - 1] + rx[0]) * 0.5;
    const my0 = (ry[m - 1] + ry[0]) * 0.5;
    d += `M${mx0.toFixed(2)},${my0.toFixed(2)}`;
    for (let j = 0; j < m; j++) {
      const jn = (j + 1) % m;
      const mx = (rx[j] + rx[jn]) * 0.5;
      const my = (ry[j] + ry[jn]) * 0.5;
      d += `Q${rx[j].toFixed(2)},${ry[j].toFixed(2)} ${mx.toFixed(2)},${my.toFixed(2)}`;
    }
    d += 'Z';
  }

  for (let i = 0; i < activeCount; i++) {
    const k = _activeEdges[i];
    _nextA[k] = -1;
    _nextB[k] = -1;
    _visited[k] = 0;
  }

  return d;
}

// ---------------------------------------------------------------------------
// 1D Frame-Rate Independent Spring Solver
// ---------------------------------------------------------------------------
class Spring {
  constructor(value = 0, stiffness = 260, damping = 23) {
    this.v = value;
    this.target = value;
    this.vel = 0;
    this.stiffness = stiffness;
    this.damping = damping;
  }
  set(val) {
    this.v = val;
    this.target = val;
    this.vel = 0;
  }
  step(dt) {
    const steps = dt > 0.02 ? 2 : 1;
    const h = dt / steps;
    for (let i = 0; i < steps; i++) {
      const force = (this.target - this.v) * this.stiffness;
      const damp = this.vel * this.damping;
      this.vel += (force - damp) * h;
      this.v += this.vel * h;
    }
    return this.v;
  }
  settled(eps = 0.04) {
    return Math.abs(this.v - this.target) < eps && Math.abs(this.vel) < eps * 3.5;
  }
}

function lerpColor(hexA, hexB, t) {
  t = clamp(t);
  const a = parseInt(hexA.slice(1), 16);
  const b = parseInt(hexB.slice(1), 16);
  const ar = (a >> 16) & 255, ag = (a >> 8) & 255, ab = a & 255;
  const br = (b >> 16) & 255, bg = (b >> 8) & 255, bb = b & 255;
  return `rgb(${Math.round(ar + (br - ar) * t)},${Math.round(ag + (bg - ag) * t)},${Math.round(ab + (bb - ab) * t)})`;
}

// ---------------------------------------------------------------------------
// Opt-in Procedural Tactile Foley (Web Audio API — crystal/glass timbre)
// ---------------------------------------------------------------------------
let _audioCtx = null;
function getAudio() {
  if (!window.__GOO_SOUND__) return null;
  if (!_audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    _audioCtx = new AC();
  }
  if (_audioCtx.state === 'suspended') _audioCtx.resume().catch(() => {});
  return _audioCtx;
}
const foley = {
  pop(freq = 540, dur = 0.09, vol = 0.05) {
    const ctx = getAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.42, now + dur);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.009);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(g).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.01);
  },
};

function glassShellMarkup(u, innerContentMarkup, extraClass = 'clickable') {
  return `
    <path class="glass-body ${extraClass}" d="" fill="url(#${u}-glass-body)" filter="url(#${u}-glass-shadow)"/>
    <g clip-path="url(#${u}-glass-clip)">
      ${innerContentMarkup}
      <path class="glass-crown" d="" fill="url(#${u}-glass-crown)" pointer-events="none"/>
      <path class="glass-bounce" d="" fill="url(#${u}-glass-bounce)" pointer-events="none"/>
    </g>
    <path class="glass-caustic" d="" fill="none" stroke="url(#${u}-caustic-rim)" stroke-width="1.25" stroke-opacity="0.52" pointer-events="none"/>
    <path class="glass-bevel" d="" fill="none" stroke="url(#${u}-specular-rim)" stroke-width="1.15" pointer-events="none"/>
  `;
}

// ---------------------------------------------------------------------------
// Smoked Optical Glass Base Class (GooStageBase)
// ---------------------------------------------------------------------------
let _uidSeq = 0;
class GooStageBase extends HTMLElement {
  constructor(hint = 'Click to trigger') {
    super();
    this.uid = `og${++_uidSeq}`;
    this.hintText = hint;
    this.attachShadow({ mode: 'open' });
    this._raf = 0;
    this._lastNow = 0;
    this._compact = false;
  }

  connectedCallback() {
    this._compact = this.hasAttribute('compact');
    const vb = this._compact
      ? `${COMPACT_VB.x} ${COMPACT_VB.y} ${COMPACT_VB.w} ${COMPACT_VB.h}`
      : `0 0 ${STAGE_W} ${STAGE_H}`;
    const u = this.uid;

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          width: 100%;
          height: 100%;
          position: relative;
          background: var(--stage-bg, transparent);
          user-select: none;
          -webkit-user-select: none;
          touch-action: none;
          font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Inter", system-ui, sans-serif;
        }
        svg.stage {
          width: 100%;
          height: 100%;
          display: block;
          overflow: visible;
        }
        text {
          font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Inter", system-ui, sans-serif;
          pointer-events: none;
        }
        .t-meta {
          font-size: 11px;
          font-weight: 600;
          font-variant-numeric: tabular-nums;
          letter-spacing: 0.01em;
          fill: #8B94A6;
          text-anchor: middle;
        }
        .t-hint {
          font-size: 10.5px;
          font-weight: 480;
          fill: #555D6E;
          text-anchor: middle;
          opacity: 0;
          transition: opacity 220ms ease;
        }
        :host(:hover) .t-hint.visible {
          opacity: 0.92;
        }
        .clickable { cursor: pointer; }
      </style>
      <svg class="stage" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="${u}-glass-shadow" x="-35%" y="-45%" width="170%" height="210%">
            <feDropShadow dx="0" dy="10" stdDeviation="11" flood-color="#000000" flood-opacity="0.62"/>
            <feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#000000" flood-opacity="0.42"/>
          </filter>
          <filter id="${u}-lens-shadow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#000000" flood-opacity="0.58"/>
            <feDropShadow dx="0" dy="1" stdDeviation="1.5" flood-color="#000000" flood-opacity="0.4"/>
          </filter>
          <linearGradient id="${u}-glass-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#1D222E" stop-opacity="0.94"/>
            <stop offset="46%" stop-color="#13161F" stop-opacity="0.96"/>
            <stop offset="100%" stop-color="#0D0F16" stop-opacity="0.98"/>
          </linearGradient>
          <linearGradient id="${u}-glass-crown" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.18"/>
            <stop offset="22%" stop-color="#E2ECFF" stop-opacity="0.06"/>
            <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0"/>
            <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
          </linearGradient>
          <linearGradient id="${u}-glass-bounce" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#93C5FD" stop-opacity="0"/>
            <stop offset="76%" stop-color="#93C5FD" stop-opacity="0"/>
            <stop offset="96%" stop-color="#CBD5F5" stop-opacity="0.08"/>
            <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.14"/>
          </linearGradient>
          <linearGradient id="${u}-specular-rim" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.42"/>
            <stop offset="28%" stop-color="#D8E2F4" stop-opacity="0.17"/>
            <stop offset="72%" stop-color="#94A3B8" stop-opacity="0.09"/>
            <stop offset="100%" stop-color="#E2ECFF" stop-opacity="0.24"/>
          </linearGradient>
          <linearGradient id="${u}-caustic-rim" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#7DD3FC" stop-opacity="0.65"/>
            <stop offset="32%" stop-color="#E0E7FF" stop-opacity="0.28"/>
            <stop offset="68%" stop-color="#C4B5FD" stop-opacity="0.32"/>
            <stop offset="100%" stop-color="#FDBA74" stop-opacity="0.52"/>
          </linearGradient>
          <clipPath id="${u}-glass-clip"><path class="glass-clip" d=""/></clipPath>
          ${this.defs(u)}
        </defs>
        ${this.markup(u)}
        ${this._compact ? '' : `<text class="t-hint visible" x="${CX}" y="238">${this.hintText}</text>`}
      </svg>
    `;
    this.svg = this.shadowRoot.querySelector('svg.stage');
    this.hintEl = this.shadowRoot.querySelector('.t-hint');
    this.glassEls = {
      body: this.q('.glass-body'),
      crown: this.q('.glass-crown'),
      bounce: this.q('.glass-bounce'),
      caustic: this.q('.glass-caustic'),
      bevel: this.q('.glass-bevel'),
      clip: this.q('.glass-clip'),
    };
    this.setup();
    this.stepFrame(0.016);
  }

  disconnectedCallback() {
    if (this._raf) cancelAnimationFrame(this._raf);
    this._raf = 0;
  }

  defs() { return ''; }
  markup() { return ''; }
  setup() {}
  stepFrame() { return false; }
  play() {}
  reset() {}

  q(sel) { return this.shadowRoot.querySelector(sel); }
  qa(sel) { return Array.from(this.shadowRoot.querySelectorAll(sel)); }

  svgPoint(e) {
    const rect = this.svg.getBoundingClientRect();
    const vb = this.svg.viewBox.baseVal;
    const vbX = vb && vb.width ? vb.x : 0;
    const vbY = vb && vb.height ? vb.y : 0;
    const vbW = vb && vb.width ? vb.width : STAGE_W;
    const vbH = vb && vb.height ? vb.height : STAGE_H;
    const scale = Math.min(rect.width / vbW, rect.height / vbH);
    const ox = rect.left + (rect.width - vbW * scale) * 0.5;
    const oy = rect.top + (rect.height - vbH * scale) * 0.5;
    return {
      x: vbX + (e.clientX - ox) / scale,
      y: vbY + (e.clientY - oy) / scale,
    };
  }

  setHint(text, show = true) {
    if (!this.hintEl) return;
    if (text != null) this.hintEl.textContent = text;
    this.hintEl.classList.toggle('visible', show);
  }

  kick() {
    if (!this._raf) {
      this._lastNow = performance.now();
      this._raf = requestAnimationFrame((now) => this._loop(now));
    }
  }

  _loop(now) {
    this._raf = 0;
    const dt = Math.min(0.033, Math.max(0.001, (now - this._lastNow) / 1000));
    this._lastNow = now;
    if (this.stepFrame(dt)) {
      this._raf = requestAnimationFrame((n) => this._loop(n));
    }
  }

  applyGlass(sdfFn, bounds) {
    const box = evaluateField(sdfFn, bounds);
    const bodyD = traceContourPath(0, box);
    const innerCausticD = traceContourPath(-1.8, box);
    const g = this.glassEls;
    if (g.body) g.body.setAttribute('d', bodyD);
    if (g.crown) g.crown.setAttribute('d', bodyD);
    if (g.bounce) g.bounce.setAttribute('d', bodyD);
    if (g.bevel) g.bevel.setAttribute('d', bodyD);
    if (g.clip) g.clip.setAttribute('d', bodyD);
    if (g.caustic) g.caustic.setAttribute('d', innerCausticD);
    return box;
  }
}

// ---------------------------------------------------------------------------
// Theme Switch — Smoked Optical Prism Toggle + Velocity-Stretched Crystal Orb
// ---------------------------------------------------------------------------
const TRACK_W = 166;
const TRACK_H = 68;
const THUMB_MIN = CX - 48;
const THUMB_MAX = CX + 48;

export class PillMode extends GooStageBase {
  static get observedAttributes() {
    return ['dark'];
  }

  constructor() {
    super('Click or drag optical switch');
    this.isDark = false;
    this.posSpr = new Spring(0, 260, 21);
    this.scaleSpr = new Spring(1, 340, 24);
    this.autoPlaying = false;
    this.autoT = 0;
    this.flags = {};
    this._pid = null;
    this._startX = 0;
    this._startPos = 0;
    this._moved = false;
    this._twinklePhase = 0;
  }

  get dark() {
    return this.isDark;
  }

  set dark(val) {
    const next = Boolean(val);
    if (next === this.isDark) return;
    this.isDark = next;
    this.posSpr.target = next ? 1 : 0;
    if (this.svg) this.kick();
  }

  attributeChangedCallback(name, _oldVal, newVal) {
    if (name === 'dark') {
      const next = newVal !== null && newVal !== 'false';
      this.isDark = next;
      if (!this.svg) {
        this.posSpr.set(next ? 1 : 0);
      } else {
        this.posSpr.target = next ? 1 : 0;
        this.kick();
      }
    }
  }

  defs(u) {
    return `
      <mask id="${u}-moon-mask">
        <rect x="-24" y="-24" width="48" height="48" fill="#FFFFFF"/>
        <circle class="moon-cut" cx="17" cy="-14" r="5" fill="#000000"/>
      </mask>
      <radialGradient id="${u}-solar-caustic" cx="30%" cy="50%" r="65%">
        <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.34"/>
        <stop offset="55%" stop-color="#D97706" stop-opacity="0.12"/>
        <stop offset="100%" stop-color="#0D0F16" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="${u}-lunar-caustic" cx="72%" cy="50%" r="65%">
        <stop offset="0%" stop-color="#60A5FA" stop-opacity="0.28"/>
        <stop offset="55%" stop-color="#3B82F6" stop-opacity="0.09"/>
        <stop offset="100%" stop-color="#0D0F16" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${u}-orb-rim" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.65"/>
        <stop offset="48%" stop-color="#CBD5E1" stop-opacity="0.18"/>
        <stop offset="100%" stop-color="#93C5FD" stop-opacity="0.35"/>
      </linearGradient>
    `;
  }

  markup(u) {
    let rays = '';
    for (let i = 0; i < 8; i++) {
      const ang = (i * 45 * Math.PI) / 180;
      const x1 = Math.cos(ang) * 11.2;
      const y1 = Math.sin(ang) * 11.2;
      const x2 = Math.cos(ang) * 14.2;
      const y2 = Math.sin(ang) * 14.2;
      rays += `<line x1="${x1.toFixed(2)}" y1="${y1.toFixed(2)}" x2="${x2.toFixed(2)}" y2="${y2.toFixed(2)}"/>`;
    }

    const inner = `
      <rect class="solar-bg" x="${CX - 95}" y="${CY - 40}" width="190" height="80" fill="url(#${u}-solar-caustic)" opacity="1"/>
      <rect class="lunar-bg" x="${CX - 95}" y="${CY - 40}" width="190" height="80" fill="url(#${u}-lunar-caustic)" opacity="0"/>

      <g class="light-details" opacity="1">
        <text class="t-meta" x="${CX + 35}" y="${CY + 4}" style="font-size:11.5px; fill:#FDE68A; letter-spacing:0.015em">Solar</text>
      </g>

      <g class="dark-details" opacity="0">
        <circle class="star-twinkle" data-phase="0" cx="${CX - 48}" cy="${CY - 13}" r="1.35" fill="#E0F2FE"/>
        <circle class="star-twinkle" data-phase="1.7" cx="${CX - 28}" cy="${CY - 16}" r="1.05" fill="#BAE6FD"/>
        <circle class="star-twinkle" data-phase="3.1" cx="${CX - 54}" cy="${CY + 10}" r="1.15" fill="#93C5FD"/>
        <path class="star-twinkle" data-phase="4.5" d="M${CX - 20} ${CY + 9} l1.1 2.2 l2.2 1.1 l-2.2 1.1 l-1.1 2.2 l-1.1 -2.2 l-2.2 -1.1 l2.2 -1.1 Z" fill="#E0F2FE" opacity="0.88"/>
        <text class="t-meta" x="${CX - 34}" y="${CY + 4}" style="font-size:11.5px; fill:#BFDBFE; letter-spacing:0.015em">Lunar</text>
      </g>

      <g class="thumb-g" filter="url(#${u}-lens-shadow)">
        <rect class="thumb-body" x="${THUMB_MIN - 26}" y="${CY - 26}" width="52" height="52" rx="26" fill="#29241E" stroke="url(#${u}-orb-rim)" stroke-width="1.2"/>
        <g class="celestial" transform="translate(${THUMB_MIN}, ${CY})">
          <g class="sun-rays" stroke="#FBBF24" stroke-width="1.8" stroke-linecap="round">${rays}</g>
          <circle class="cel-disc" cx="0" cy="0" r="8.2" fill="#FCD34D" mask="url(#${u}-moon-mask)"/>
        </g>
      </g>
    `;

    return `
      <g class="scale-wrap clickable" transform="translate(${CX},${CY})">
        <g transform="translate(${-CX},${-CY})">
          ${glassShellMarkup(u, inner)}
        </g>
      </g>
      ${this._compact ? '' : `<text class="t-meta tel" x="${CX}" y="${CY - 52}" opacity="0">Lunar Eclipse</text>`}
    `;
  }

  setup() {
    this.hit = this.q('.scale-wrap');
    this.stars = this.qa('.star-twinkle');

    const initialDark = this.hasAttribute('dark') && this.getAttribute('dark') !== 'false';
    this.isDark = initialDark;
    this.posSpr.set(initialDark ? 1 : 0);

    this.setAttribute('role', 'switch');
    this.setAttribute('aria-checked', String(this.isDark));
    this.setAttribute('aria-label', 'Switch between Solar light and Lunar dark theme');
    this.setAttribute('tabindex', '0');

    this.addEventListener('keydown', (e) => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        this._setDark(!this.isDark, true);
      }
    });

    this.hit.addEventListener('pointerdown', (e) => {
      this.autoPlaying = false;
      const pt = this.svgPoint(e);
      this._pid = e.pointerId;
      this._startX = pt.x;
      this._startPos = this.posSpr.v;
      this._moved = false;
      this.hit.setPointerCapture(e.pointerId);
      this.scaleSpr.target = 0.965;
      this.kick();
    });

    this.hit.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this._pid) return;
      const pt = this.svgPoint(e);
      const dx = pt.x - this._startX;
      if (Math.abs(dx) > 6) this._moved = true;
      if (this._moved) {
        this.posSpr.target = clamp(this._startPos + dx / (THUMB_MAX - THUMB_MIN));
        this.kick();
      }
    });

    const endPtr = (e) => {
      if (e.pointerId !== this._pid) return;
      try {
        this.hit.releasePointerCapture(e.pointerId);
      } catch {}
      this._pid = null;
      this.scaleSpr.target = 1;
      if (!this._moved) this._setDark(!this.isDark, true);
      else this._setDark(this.posSpr.target >= 0.5, true);
      this.kick();
    };
    this.hit.addEventListener('pointerup', endPtr);
    this.hit.addEventListener('pointercancel', endPtr);
  }

  _setDark(dark, emit = false) {
    const changed = this.isDark !== dark;
    this.isDark = dark;
    this.posSpr.target = dark ? 1 : 0;
    this.setAttribute('aria-checked', String(dark));
    foley.pop(dark ? 420 : 620, 0.085, 0.045);
    if (emit && changed) {
      this.dispatchEvent(
        new CustomEvent('theme-change', {
          detail: { isDark: dark, theme: dark ? 'dark' : 'light' },
          bubbles: true,
          composed: true,
        })
      );
    }
    this.kick();
  }

  play() {
    if (this.autoPlaying) return;
    this.autoPlaying = true;
    this.autoT = 0;
    this.flags = {};
    this.setHint(null, false);
    this.kick();
  }

  reset() {
    this.autoPlaying = false;
    this.isDark = false;
    this.posSpr.target = 0;
    this.scaleSpr.target = 1;
    this.setAttribute('aria-checked', 'false');
    const tel = this.q('.tel');
    if (tel) tel.setAttribute('opacity', '0');
    this.setHint('Click or drag optical switch', true);
    this.kick();
  }

  stepFrame(dt) {
    if (this.autoPlaying) {
      this.autoT += dt;
      const t = this.autoT;
      if (t >= 0.08 && !this.flags.f1) { this.flags.f1 = true; this._setDark(!this.isDark, false); }
      if (t >= 1.45 && !this.flags.f2) { this.flags.f2 = true; this._setDark(!this.isDark, false); }
      if (t >= 2.75 && !this.flags.f3) { this.flags.f3 = true; this._setDark(true, false); }
      if (t >= 3.35) { this.autoPlaying = false; this.setHint('Click or drag optical switch', true); }
    }

    const p = clamp(this.posSpr.step(dt));
    const vel = Math.abs(this.posSpr.vel);
    const sc = this.scaleSpr.step(dt);
    this.q('.scale-wrap').setAttribute('transform', `translate(${CX},${CY}) scale(${sc.toFixed(4)})`);

    const speedStretch = clamp(vel * 0.65, 0, 5.5);
    const sdf = (px, py) => sdCapsuleH(px, py, CX, CY, TRACK_W + speedStretch * 0.7, TRACK_H - speedStretch * 0.2);
    this.applyGlass(sdf, { x0: CX - 110, x1: CX + 110, y0: CY - 52, y1: CY + 52 });

    // Crossfade internal solar amber caustic <-> lunar cobalt caustic
    this.q('.solar-bg').setAttribute('opacity', (1 - p).toFixed(3));
    this.q('.lunar-bg').setAttribute('opacity', p.toFixed(3));

    const thumbCx = lerp(THUMB_MIN, THUMB_MAX, p);
    const mercuryW = 52 + clamp(vel * 3.4, 0, 22);
    const mercuryH = 52 - clamp(vel * 0.65, 0, 4.5);
    const thumbBody = this.q('.thumb-body');
    thumbBody.setAttribute('x', (thumbCx - mercuryW * 0.5).toFixed(2));
    thumbBody.setAttribute('y', (CY - mercuryH * 0.5).toFixed(2));
    thumbBody.setAttribute('width', mercuryW.toFixed(2));
    thumbBody.setAttribute('height', mercuryH.toFixed(2));
    thumbBody.setAttribute('rx', (mercuryH * 0.5).toFixed(2));
    thumbBody.setAttribute('fill', lerpColor('#2B251D', '#1E2538', p));

    const cel = this.q('.celestial');
    cel.setAttribute('transform', `translate(${thumbCx.toFixed(2)}, ${CY}) rotate(${lerp(0, -135, p).toFixed(1)})`);

    const raysEl = this.q('.sun-rays');
    raysEl.setAttribute('opacity', (1 - ease.outCubic(clamp(p * 1.6))).toFixed(3));
    raysEl.setAttribute('transform', `scale(${lerp(1, 0.35, ease.inCubic(clamp(p * 1.4))).toFixed(3)})`);

    const cut = this.q('.moon-cut');
    cut.setAttribute('cx', lerp(17, 4.2, ease.inOutCubic(p)).toFixed(2));
    cut.setAttribute('cy', lerp(-14, -3.2, ease.inOutCubic(p)).toFixed(2));
    cut.setAttribute('r', lerp(5, 8.8, ease.inOutCubic(p)).toFixed(2));

    const disc = this.q('.cel-disc');
    disc.setAttribute('fill', lerpColor('#FCD34D', '#E2ECFF', p));
    disc.setAttribute('r', lerp(8.2, 9.8, p).toFixed(2));

    this.q('.light-details').setAttribute('opacity', (1 - ease.outCubic(seg(p, 0.1, 0.55))).toFixed(3));
    this.q('.dark-details').setAttribute('opacity', ease.outCubic(seg(p, 0.45, 0.92)).toFixed(3));

    if (this.stars && p > 0.35) {
      this._twinklePhase += dt * 2.4;
      this.stars.forEach((star) => {
        const phase = parseFloat(star.getAttribute('data-phase') || '0');
        const tw = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(this._twinklePhase + phase));
        star.setAttribute('opacity', tw.toFixed(3));
      });
    }

    const tel = this.q('.tel');
    if (tel) {
      const moving = vel > 0.12 || this.autoPlaying;
      tel.setAttribute('opacity', moving ? '0.9' : '0');
      tel.textContent = p >= 0.5 ? 'Lunar Eclipse' : 'Solar Quartz';
      tel.setAttribute('fill', p >= 0.5 ? '#93C5FD' : '#FCD34D');
    }

    return (
      this.autoPlaying ||
      this._pid !== null ||
      !this.posSpr.settled(0.002) ||
      !this.scaleSpr.settled(0.002)
    );
  }
}

if (!customElements.get('pill-mode')) {
  customElements.define('pill-mode', PillMode);
}
