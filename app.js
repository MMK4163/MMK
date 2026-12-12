'use strict';

/* ============================================================
   MMK — Interactive Star Atlas
   A hand-plotted night sky: canvas starfield, parallax,
   shooting stars, and six explorable constellations.
   ============================================================ */

const CONSTELLATIONS = [
  {
    id: 'orion',
    name: 'Orion',
    meaning: 'The Hunter',
    season: 'Winter · N. hemisphere',
    distance: '~500–860 ly',
    brightest: 'Rigel',
    brightestMag: '0.13',
    blurb: 'The most recognizable figure in the night sky — a reddish shoulder, a blue-white foot, and a three-star belt marking the Hunter’s waist.',
    fact: 'The Orion Nebula just below the belt is one of the brightest clouds of gas in the sky — a stellar nursery hiding newborn stars, some 1,300 light-years away.',
    pts: [
      { n: 'Betelgeuse', x: 0.310, y: 0.390, r: 4.2, warm: true, mag: '0.4*' },
      { n: 'Bellatrix',  x: 0.430, y: 0.400, r: 3.0, warm: false, mag: '1.6' },
      { n: 'Alnitak',    x: 0.345, y: 0.480, r: 3.0, warm: false, mag: '1.7' },
      { n: 'Alnilam',    x: 0.378, y: 0.497, r: 2.8, warm: false, mag: '1.7' },
      { n: 'Mintaka',    x: 0.408, y: 0.513, r: 2.6, warm: false, mag: '2.2' },
      { n: 'Saiph',      x: 0.345, y: 0.575, r: 2.6, warm: false, mag: '2.1' },
      { n: 'Rigel',      x: 0.420, y: 0.580, r: 4.0, warm: false, mag: '0.13' },
    ],
    lines: [[0, 1], [0, 2], [1, 4], [2, 3], [3, 4], [2, 5], [4, 6], [5, 6]],
  },
  {
    id: 'ursa-major',
    name: 'Ursa Major',
    meaning: 'The Great Bear',
    season: 'Spring · N. hemisphere',
    distance: '~120 ly',
    brightest: 'Alioth',
    brightestMag: '1.77',
    blurb: 'Its asterism — the Big Dipper — is one of the first patterns anyone learns to spot in the night sky, a ladle with a handle.',
    fact: 'The two outer stars of the Dipper’s bowl — Dubhe and Merak — point toward Polaris. Extend the line about five times the gap between them and you arrive at the North Star.',
    pts: [
      { n: 'Dubhe',   x: 0.505, y: 0.150, r: 3.4, warm: true,  mag: '1.8' },
      { n: 'Merak',   x: 0.508, y: 0.238, r: 3.0, warm: true,  mag: '2.4' },
      { n: 'Phecda',  x: 0.558, y: 0.268, r: 2.5, warm: false, mag: '2.4' },
      { n: 'Megrez',  x: 0.545, y: 0.205, r: 2.5, warm: false, mag: '3.3' },
      { n: 'Alioth',  x: 0.598, y: 0.190, r: 2.7, warm: false, mag: '1.77' },
      { n: 'Mizar',   x: 0.628, y: 0.180, r: 2.6, warm: false, mag: '2.3' },
      { n: 'Alkaid',  x: 0.668, y: 0.168, r: 2.6, warm: false, mag: '1.9' },
    ],
    lines: [[0, 1], [1, 2], [2, 3], [3, 0], [3, 4], [4, 5], [5, 6]],
  },
  {
    id: 'cassiopeia',
    name: 'Cassiopeia',
    meaning: 'The Queen',
    season: 'Autumn · N. hemisphere',
    distance: '~230 ly',
    brightest: 'Schedar',
    brightestMag: '2.24',
    blurb: 'A five-star “W” that circles the pole star all year — visible from most of the northern hemisphere, always above the horizon.',
    fact: 'Over the course of the year the W rotates through the sky. In autumn evenings it hangs nearly overhead — and it is easy to spot, since it never sets far from the North Star.',
    pts: [
      { n: 'Caph',        x: 0.275, y: 0.155, r: 2.6, warm: true,  mag: '2.3' },
      { n: 'Schedar',     x: 0.325, y: 0.205, r: 2.8, warm: true,  mag: '2.24' },
      { n: 'Gamma Cas',   x: 0.372, y: 0.150, r: 2.6, warm: false, mag: '2.5' },
      { n: 'Ruchbah',     x: 0.410, y: 0.212, r: 2.3, warm: false, mag: '2.7' },
      { n: 'Segin',       x: 0.458, y: 0.158, r: 2.4, warm: false, mag: '3.4' },
    ],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4]],
  },
  {
    id: 'cygnus',
    name: 'Cygnus',
    meaning: 'The Swan',
    season: 'Summer · N. hemisphere',
    distance: '~1,500 ly',
    brightest: 'Deneb',
    brightestMag: '1.25',
    blurb: 'A long, graceful figure stretching across the summer Milky Way — Deneb at its tail, Sadr at its heart, Albireo at its neck.',
    fact: 'Deneb is among the most luminous stars known — roughly 200,000 times brighter than the Sun, though its exact distance is still debated. Albireo, the swan’s neck, is one of the finest double stars in the sky.',
    pts: [
      { n: 'Deneb',        x: 0.585, y: 0.385, r: 4.2, warm: false, mag: '1.25' },
      { n: 'Sadr',         x: 0.580, y: 0.505, r: 3.0, warm: false, mag: '2.2' },
      { n: 'Delta Cyg',    x: 0.520, y: 0.465, r: 2.3, warm: false, mag: '2.9' },
      { n: 'Gienah Cyg',   x: 0.650, y: 0.460, r: 2.5, warm: true,  mag: '2.5' },
      { n: 'Albireo',      x: 0.588, y: 0.585, r: 3.2, warm: true,  mag: '3.1' },
    ],
    lines: [[0, 1], [2, 1], [1, 3], [1, 4]],
  },
  {
    id: 'scorpius',
    name: 'Scorpius',
    meaning: 'The Scorpion',
    season: 'Summer · N. hemisphere',
    distance: '~550 ly',
    brightest: 'Antares',
    brightestMag: '1.06',
    blurb: 'A long, curving arc of stars curled around the deep-red supergiant Antares — the heart of the Scorpion.',
    fact: 'Antares is a red supergiant that pulses between about 0.75 and 1.6 magnitude — its name comes from the Greek for “rival of Mars”. Shaula and Lesath mark the stinger at the tail.',
    pts: [
      { n: 'Antares',      x: 0.288, y: 0.650, r: 4.4, warm: true,  mag: '1.06' },
      { n: 'Dschubba',     x: 0.322, y: 0.700, r: 2.6, warm: false, mag: '2.3' },
      { n: 'Acrab',        x: 0.365, y: 0.735, r: 2.3, warm: false, mag: '2.6' },
      { n: 'Tau Sco',      x: 0.398, y: 0.770, r: 2.3, warm: false, mag: '2.8' },
      { n: 'Epsilon Sco',  x: 0.425, y: 0.805, r: 2.3, warm: false, mag: '2.3' },
      { n: 'Shaula',       x: 0.452, y: 0.835, r: 2.6, warm: false, mag: '1.6' },
      { n: 'Lesath',       x: 0.462, y: 0.855, r: 2.3, warm: false, mag: '2.7' },
    ],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6]],
  },
  {
    id: 'lyra',
    name: 'Lyra',
    meaning: 'The Lyre',
    season: 'Summer · N. hemisphere',
    distance: '~25 ly',
    brightest: 'Vega',
    brightestMag: '0.03',
    blurb: 'A small, compact figure hugging the summer Milky Way, anchored by Vega — the fifth-brightest star in the night sky.',
    fact: 'Vega was the pole star around 12,000 BCE and will become one again around the year 14,000. It is also among the most studied stars in astrophysics — a benchmark for measuring distances.',
    pts: [
      { n: 'Vega',        x: 0.515, y: 0.645, r: 4.3, warm: false, mag: '0.03' },
      { n: 'Epsilon Lyr', x: 0.572, y: 0.680, r: 2.3, warm: false, mag: '4.6' },
      { n: 'Sheliak',     x: 0.620, y: 0.720, r: 2.9, warm: false, mag: '3.5' },
      { n: 'Sulafat',     x: 0.630, y: 0.780, r: 2.5, warm: false, mag: '3.2' },
      { n: 'Delta Lyr',   x: 0.565, y: 0.775, r: 2.3, warm: false, mag: '4.3' },
    ],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 1]],
  },
];

/* ----------------------------------------------------------- */
/* State                                                        */
/* ----------------------------------------------------------- */

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const state = {
  selectedId: null,
  hoveredId: null,
  showNames: false,
  meteorsOn: !reducedMotion,
  explored: new Set(),
  px: 0, py: 0,        // current parallax offset (px)
  tx: 0, ty: 0,        // target parallax offset (px)
};

/* ----------------------------------------------------------- */
/* DOM                                                          */
/* ----------------------------------------------------------- */

const canvas = document.getElementById('sky-canvas');
const ctx = canvas.getContext('2d');
const svg = document.getElementById('sky-svg');
const sidebar = document.getElementById('sidebar');
const panel = document.getElementById('panel');
const hint = document.getElementById('hint');
const btnNames = document.getElementById('btn-names');
const btnMeteors = document.getElementById('btn-meteors');

const SVGNS = 'http://www.w3.org/2000/svg';
function svgEl(tag, attrs = {}, parent = null) {
  const el = document.createElementNS(SVGNS, tag);
  for (const k of Object.keys(attrs)) el.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(el);
  return el;
}

/* ----------------------------------------------------------- */
/* Layout & sizing                                              */
/* ----------------------------------------------------------- */

let W = 0, H = 0, dpr = 1;
let bgCanvas = null;
let stars = [];
let meteors = [];
let nextMeteorAt = 0;

const DESIGN_REGION = { x0: 0.275, x1: 0.70, y0: 0.11, y1: 0.88 }; // desktop design frame

function mapPoint(p) {
  if (W >= 1000) return { x: p.x * W, y: p.y * H };
  // mobile: stretch the desktop design frame into the full viewport
  const region = { x0: 0.045, x1: 0.955, y0: 0.15, y1: 0.70 };
  return {
    x: region.x0 * W + ((p.x - DESIGN_REGION.x0) / (DESIGN_REGION.x1 - DESIGN_REGION.x0)) * (region.x1 - region.x0) * W,
    y: region.y0 * H + ((p.y - DESIGN_REGION.y0) / (DESIGN_REGION.y1 - DESIGN_REGION.y0)) * (region.y1 - region.y0) * H,
  };
}

function makeStars() {
  const count = Math.max(170, Math.min(420, Math.round((W * H) / 5200)));
  stars = [];
  for (let i = 0; i < count; i++) {
    const big = Math.random() < 0.16;
    stars.push({
      x: Math.random(),
      y: Math.random(),
      r: big ? 1.3 + Math.random() * 1.5 : 0.35 + Math.random() * 0.95,
      alpha: big ? 0.5 + Math.random() * 0.45 : 0.18 + Math.random() * 0.4,
      ph: Math.random() * Math.PI * 2,
      sp: 0.25 + Math.random() * 1.1,
      depth: 0.15 + Math.random() * 0.85,
      warm: Math.random() < 0.2,
    });
  }
}

function renderBackground() {
  bgCanvas = document.createElement('canvas');
  bgCanvas.width = W * dpr;
  bgCanvas.height = H * dpr;
  const b = bgCanvas.getContext('2d');
  b.setTransform(dpr, 0, 0, dpr, 0, 0);

  // base vertical gradient
  const g = b.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#070a16');
  g.addColorStop(0.55, '#0a0f26');
  g.addColorStop(1, '#050612');
  b.fillStyle = g;
  b.fillRect(0, 0, W, H);

  // nebula blobs
  const blobs = [
    { x: 0.60 * W, y: 0.30 * H, r: Math.max(W, H) * 0.34, c: '58, 38, 110', a: 0.30 },
    { x: 0.20 * W, y: 0.70 * H, r: Math.max(W, H) * 0.36, c: '22, 50, 96',  a: 0.30 },
    { x: 0.82 * W, y: 0.72 * H, r: Math.max(W, H) * 0.28, c: '96, 40, 84',  a: 0.20 },
    { x: 0.38 * W, y: 0.14 * H, r: Math.max(W, H) * 0.22, c: '18, 40, 74',  a: 0.22 },
  ];
  for (const bl of blobs) {
    const grad = b.createRadialGradient(bl.x, bl.y, 0, bl.x, bl.y, bl.r);
    grad.addColorStop(0, `rgba(${bl.c}, ${bl.a})`);
    grad.addColorStop(1, `rgba(${bl.c}, 0)`);
    b.fillStyle = grad;
    b.fillRect(0, 0, W, H);
  }

  // milky way band (diagonal, soft)
  b.save();
  b.translate(W * 0.5, H * 0.5);
  b.rotate(-0.42);
  const band = b.createLinearGradient(0, -H * 0.85, 0, H * 0.85);
  band.addColorStop(0, 'rgba(140,160,230,0)');
  band.addColorStop(0.40, 'rgba(140,160,230,0.02)');
  band.addColorStop(0.5, 'rgba(165,180,240,0.075)');
  band.addColorStop(0.60, 'rgba(140,160,230,0.02)');
  band.addColorStop(1, 'rgba(140,160,230,0)');
  b.fillStyle = band;
  b.fillRect(-W, -H, W * 2, H * 2);
  b.restore();

  // vignette
  const v = b.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.42, W / 2, H / 2, Math.max(W, H) * 0.72);
  v.addColorStop(0, 'rgba(2,3,10,0)');
  v.addColorStop(1, 'rgba(2,3,10,0.6)');
  b.fillStyle = v;
  b.fillRect(0, 0, W, H);
}

function resize() {
  W = window.innerWidth;
  H = window.innerHeight;
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  renderBackground();
  makeStars();
  buildConstellations();
}

/* ----------------------------------------------------------- */
/* Canvas: background, stars, meteors                           */
/* ----------------------------------------------------------- */

function drawStars(t) {
  const ox = state.px, oy = state.py;
  for (const s of stars) {
    const x = s.x * W + ox * (0.25 + 0.75 * s.depth);
    const y = s.y * H + oy * (0.25 + 0.75 * s.depth);
    const tw = reducedMotion ? 0.85 : (0.72 + 0.28 * Math.sin(t / 1000 * s.sp + s.ph));
    const a = s.alpha * tw;
    ctx.globalAlpha = a;
    ctx.fillStyle = s.warm ? '#ffe3b8' : '#dfe9ff';
    if (s.r > 1.6) {
      const halo = ctx.createRadialGradient(x, y, 0, x, y, s.r * 4.5);
      halo.addColorStop(0, s.warm ? 'rgba(255,227,184,0.55)' : 'rgba(223,233,255,0.55)');
      halo.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(x, y, s.r * 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = Math.min(a * 1.4, 1);
      ctx.fillStyle = s.warm ? '#fff2dc' : '#eef3ff';
    }
    ctx.beginPath();
    ctx.arc(x, y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function spawnMeteor() {
  const gold = Math.random() < 0.35;
  const ang = Math.PI * (0.68 + Math.random() * 0.22); // down-left to down-right
  meteors.push({
    x: W * (0.15 + Math.random() * 0.7),
    y: H * (0.02 + Math.random() * 0.2),
    ang,
    speed: 420 + Math.random() * 380,
    age: 0,
    max: 0.85 + Math.random() * 0.45,
    gold,
  });
}

function drawMeteors(dt) {
  for (let i = meteors.length - 1; i >= 0; i--) {
    const m = meteors[i];
    m.age += dt;
    m.x += Math.cos(m.ang) * m.speed * dt;
    m.y += Math.sin(m.ang) * m.speed * dt;
    const life = m.age / m.max;
    if (life >= 1 || m.y > H + 60 || m.x < -80 || m.x > W + 80) {
      meteors.splice(i, 1);
      continue;
    }
    const fade = Math.sin(Math.PI * life);
    const len = 70 + m.speed * 0.18;
    const tx = m.x - Math.cos(m.ang) * len;
    const ty = m.y - Math.sin(m.ang) * len;
    const grd = ctx.createLinearGradient(m.x, m.y, tx, ty);
    if (m.gold) {
      grd.addColorStop(0, `rgba(255,240,214,${0.95 * fade})`);
      grd.addColorStop(0.35, `rgba(255,215,150,${0.5 * fade})`);
      grd.addColorStop(1, 'rgba(255,215,150,0)');
    } else {
      grd.addColorStop(0, `rgba(240,246,255,${0.95 * fade})`);
      grd.addColorStop(0.35, `rgba(190,205,255,${0.5 * fade})`);
      grd.addColorStop(1, 'rgba(190,205,255,0)');
    }
    ctx.strokeStyle = grd;
    ctx.lineWidth = 1.4 + fade * 1.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(m.x, m.y);
    ctx.lineTo(tx, ty);
    ctx.stroke();

    const head = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, 9);
    head.addColorStop(0, `rgba(255,255,255,${0.9 * fade})`);
    head.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = head;
    ctx.beginPath();
    ctx.arc(m.x, m.y, 9, 0, Math.PI * 2);
    ctx.fill();
  }
}

let lastT = 0;
function frame(t) {
  const dt = Math.min((t - lastT) / 1000 || 0.016, 0.05);
  lastT = t;

  // ease parallax
  state.px += (state.tx - state.px) * 0.055;
  state.py += (state.ty - state.py) * 0.055;
  svg.style.transform = `translate(${state.px}px, ${state.py}px)`;

  // meteor scheduling
  if (state.meteorsOn && t > nextMeteorAt) {
    spawnMeteor();
    nextMeteorAt = t + 4200 + Math.random() * 7800;
  }

  // draw
  ctx.clearRect(0, 0, W, H);
  if (bgCanvas) ctx.drawImage(bgCanvas, 0, 0, W, H);
  drawStars(t);
  drawMeteors(dt);

  requestAnimationFrame(frame);
}

/* ----------------------------------------------------------- */
/* Constellations (SVG)                                         */
/* ----------------------------------------------------------- */

let svgLayer = null;

function buildConstellations() {
  svg.innerHTML = '';
  svgLayer = svgEl('g', { id: 'constellation-layer' }, svg);

  for (const c of CONSTELLATIONS) {
    const mapped = c.pts.map(mapPoint);
    const g = svgEl('g', {
      class: 'constellation',
      'data-id': c.id,
    }, svgLayer);

    // invisible bounding box (whole constellation is clickable)
    const xs = mapped.map(p => p.x), ys = mapped.map(p => p.y);
    const minX = Math.min(...xs) - 16, maxX = Math.max(...xs) + 16;
    const minY = Math.min(...ys) - 22, maxY = Math.max(...ys) + 14;
    svgEl('rect', { class: 'hit-box', x: minX, y: minY, width: maxX - minX, height: maxY - minY, rx: 18 }, g);

    // hit-lines (fat, invisible) + core lines + glow lines
    for (const [a, b] of c.lines) {
      const p = mapped[a], q = mapped[b];
      svgEl('line', { class: 'hit-line', x1: p.x, y1: p.y, x2: q.x, y2: q.y }, g);
      svgEl('line', { class: 'glow', x1: p.x, y1: p.y, x2: q.x, y2: q.y }, g);
      svgEl('line', { class: 'core', x1: p.x, y1: p.y, x2: q.x, y2: q.y }, g);
    }

    // stars
    mapped.forEach((p, i) => {
      const star = c.pts[i];
      const fill = star.warm ? '#ffe3b8' : '#e9f0ff';
      svgEl('circle', { class: 'halo', cx: p.x, cy: p.y, r: star.r * 2.7, fill, opacity: 0.16 }, g);
      svgEl('circle', { class: 'star-dot', cx: p.x, cy: p.y, r: star.r, fill }, g);
      const hit = svgEl('circle', { class: 'hit-dot', cx: p.x, cy: p.y, r: Math.max(18, star.r + 12) }, g);
      hit.style.cursor = 'pointer';
      const label = svgEl('text', {
        class: 'star-label',
        x: p.x,
        y: p.y - star.r - 8,
      }, g);
      label.textContent = `${star.n} · ${star.mag}`;
    });

    // pulse ring at centroid
    const cnt = mapped.reduce((acc, p) => ({ x: acc.x + p.x, y: acc.y + p.y }), { x: 0, y: 0 });
    const cx = cnt.x / mapped.length, cy = cnt.y / mapped.length;
    svgEl('circle', { class: 'pulse-ring', cx: cx, cy: cy, r: 30 }, g);

    // constellation name label
    const meanX = mapped.reduce((s, p) => s + p.x, 0) / mapped.length;
    const name = svgEl('text', { class: 'constellation-label', x: meanX, y: Math.min(...mapped.map(p => p.y)) - 30 }, g);
    name.textContent = c.name;

    g.addEventListener('mouseenter', () => setHover(c.id));
    g.addEventListener('mouseleave', () => setHover(null));
    g.addEventListener('click', (e) => { setSelected(c.id); e.stopPropagation(); });
  }

  refreshConstellationClasses();
}

function setHover(id) {
  state.hoveredId = id;
  refreshConstellationClasses();
}

function setSelected(id) {
  state.selectedId = id;
  if (id) state.explored.add(id);
  refreshConstellationClasses();
  renderPanel();
  renderSidebar();
}

function refreshConstellationClasses() {
  svg.querySelectorAll('.constellation').forEach((g) => {
    const id = g.getAttribute('data-id');
    g.classList.toggle('is-hovered', id === state.hoveredId);
    g.classList.toggle('is-selected', id === state.selectedId);
    g.classList.toggle('is-dimmed', !!state.selectedId && id !== state.selectedId);
    g.classList.toggle('show-star-labels', state.showNames);
  });
}

/* ----------------------------------------------------------- */
/* Sidebar                                                      */
/* ----------------------------------------------------------- */

function iconSVG(c) {
  const xs = c.pts.map(p => p.x), ys = c.pts.map(p => p.y);
  const minX = Math.min(...xs), maxX = Math.max(...xs);
  const minY = Math.min(...ys), maxY = Math.max(...ys);
  const rangeX = Math.max(maxX - minX, 0.05);
  const rangeY = Math.max(maxY - minY, 0.05);
  const pad = 8;
  const w = 100 - pad * 2, h = 60 - pad * 2;
  const s = Math.min(w / rangeX, h / rangeY);
  const ox = (100 - rangeX * s) / 2;
  const oy = (60 - rangeY * s) / 2;
  const pts = c.pts.map(p => ({ x: ox + (p.x - minX) * s, y: oy + (p.y - minY) * s, r: Math.max(p.r * 0.62, 1.5), warm: p.warm }));

  let inner = '';
  for (const [a, b] of c.lines) {
    inner += `<line class="i-line" x1="${pts[a].x}" y1="${pts[a].y}" x2="${pts[b].x}" y2="${pts[b].y}"/>`;
  }
  for (const p of pts) {
    inner += `<circle class="i-star" cx="${p.x}" cy="${p.y}" r="${p.r}"/>`;
  }
  return `<svg viewBox="0 0 100 60" aria-hidden="true">${inner}</svg>`;
}

function renderSidebar() {
  sidebar.innerHTML = `<p class="sidebar-head">Constellations</p>` + CONSTELLATIONS.map((c, i) => `
    <button class="side-item${state.selectedId === c.id ? ' is-active' : ''}" data-id="${c.id}" aria-pressed="${state.selectedId === c.id}">
      <span class="side-icon">${iconSVG(c)}</span>
      <span class="side-text">
        <span class="side-name">${c.name}</span>
        <span class="side-meaning">${c.meaning}</span>
      </span>
      <span class="side-index">${String(i + 1).padStart(2, '0')}</span>
    </button>
  `).join('');

  sidebar.querySelectorAll('.side-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      setSelected(state.selectedId === id ? null : id);
    });
  });
}

/* ----------------------------------------------------------- */
/* Info panel                                                   */
/* ----------------------------------------------------------- */

function starList(c) {
  return c.pts.map((p) => `
    <li>
      <span class="dot${p.warm ? ' warm' : ''}"></span>
      <span class="n">${p.n}</span>
      <span class="mag">${p.mag} mag</span>
    </li>
  `).join('');
}

function dotsRow() {
  return CONSTELLATIONS.map((c) => `<i class="${state.explored.has(c.id) ? 'on' : ''}" aria-hidden="true"></i>`).join('');
}

function renderPanel() {
  const c = CONSTELLATIONS.find((x) => x.id === state.selectedId);
  if (!c) {
    panel.classList.remove('is-visible');
    panel.setAttribute('aria-hidden', 'true');
    panel.innerHTML = '';
    return;
  }
  const idx = CONSTELLATIONS.indexOf(c) + 1;
  panel.innerHTML = `
    <button class="panel-close" aria-label="Close panel">×</button>
    <p class="eyebrow">Constellation ${idx} / ${CONSTELLATIONS.length}</p>
    <h2 class="panel-title">${c.name}</h2>
    <p class="panel-sub">${c.meaning}</p>
    <p class="panel-blurb">${c.blurb}</p>
    <div class="stats">
      <div class="stat"><span class="k">Brightest star</span><span class="v">${c.brightest}</span></div>
      <div class="stat"><span class="k">Apparent mag</span><span class="v">${c.brightestMag}</span></div>
      <div class="stat"><span class="k">Distance</span><span class="v">${c.distance}</span></div>
      <div class="stat"><span class="k">Best seen</span><span class="v">${c.season}</span></div>
    </div>
    <p class="fact-label">Good to know</p>
    <p class="fact">${c.fact}</p>
    <p class="stars-label">Stars in our plot</p>
    <ul class="stars">${starList(c)}</ul>
    <footer class="panel-nav">
      <button class="nav-btn" data-nav="prev">‹ Prev</button>
      <span class="dots" role="img" aria-label="${state.explored.size} of ${CONSTELLATIONS.length} explored">${dotsRow()}</span>
      <button class="nav-btn" data-nav="next">Next ›</button>
    </footer>
  `;
  panel.classList.add('is-visible');
  panel.setAttribute('aria-hidden', 'false');

  panel.querySelector('.panel-close').addEventListener('click', () => setSelected(null));
  panel.querySelector('[data-nav="prev"]').addEventListener('click', () => {
    const i = (CONSTELLATIONS.indexOf(c) - 1 + CONSTELLATIONS.length) % CONSTELLATIONS.length;
    setSelected(CONSTELLATIONS[i].id);
  });
  panel.querySelector('[data-nav="next"]').addEventListener('click', () => {
    const i = (CONSTELLATIONS.indexOf(c) + 1) % CONSTELLATIONS.length;
    setSelected(CONSTELLATIONS[i].id);
  });
}

/* ----------------------------------------------------------- */
/* Controls, events                                             */
/* ----------------------------------------------------------- */

function setNameToggle(on) {
  state.showNames = on;
  btnNames.setAttribute('aria-pressed', String(on));
  refreshConstellationClasses();
}

function setMeteorToggle(on) {
  state.meteorsOn = on;
  btnMeteors.setAttribute('aria-pressed', String(on));
  if (on) nextMeteorAt = performance.now() + 2500;
}

btnNames.addEventListener('click', () => setNameToggle(!state.showNames));
btnMeteors.addEventListener('click', () => setMeteorToggle(!state.meteorsOn));

hint.addEventListener('click', () => setSelected(null)); // subtle delight: click sky/hint to reset

window.addEventListener('resize', resize);

window.addEventListener('mousemove', (e) => {
  state.tx = (e.clientX / W - 0.5) * 26;
  state.ty = (e.clientY / H - 0.5) * 16;
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') setSelected(null);
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
    const i = state.selectedId ? CONSTELLATIONS.findIndex((c) => c.id === state.selectedId) : -1;
    setSelected(CONSTELLATIONS[(i + 1 + CONSTELLATIONS.length) % CONSTELLATIONS.length].id);
  }
  if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
    const i = state.selectedId ? CONSTELLATIONS.findIndex((c) => c.id === state.selectedId) : 0;
    setSelected(CONSTELLATIONS[(i - 1 + CONSTELLATIONS.length) % CONSTELLATIONS.length].id);
  }
  if (e.key.toLowerCase() === 'n') setNameToggle(!state.showNames);
});

document.addEventListener('click', (e) => {
  if (e.target === canvas || e.target === svg) setSelected(null);
});

/* ----------------------------------------------------------- */
/* Boot                                                         */
/* ----------------------------------------------------------- */

function boot() {
  btnMeteors.setAttribute('aria-pressed', String(state.meteorsOn));
  btnNames.setAttribute('aria-pressed', String(state.showNames));
  nextMeteorAt = 2600;
  renderSidebar();
  resize();
  requestAnimationFrame(frame);
}

boot();
