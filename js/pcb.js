/* Fond "circuit imprimé" : pistes générées aléatoirement + impulsions de courant animées.
   Cliquer n'importe où envoie une salve d'impulsions depuis les pistes proches. */
(() => {
  const canvas = document.getElementById('pcb');
  const ctx = canvas.getContext('2d');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const CELL = 20;
  const DIRS = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
  const COLORS = {
    trace: 'rgba(52, 170, 135, 0.22)',
    pad: 'rgba(80, 200, 160, 0.35)',
    cyan: [62, 240, 200],
    amber: [255, 190, 90],
  };

  let W, H, dpr, cols, rows, grid;
  let traces = [], chips = [], pulses = [], flashes = [];
  let staticLayer, sprites = {};
  let mouse = { x: -999, y: -999, on: false };
  let last = performance.now();

  /* ---------- utilitaires ---------- */
  const rnd = (a, b) => a + Math.random() * (b - a);
  const rint = (a, b) => Math.floor(rnd(a, b + 1));
  const idx = (x, y) => y * cols + x;
  const free = (x, y) => x >= 0 && y >= 0 && x < cols && y < rows && !grid[idx(x, y)];

  function makeSprite([r, g, b]) {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const g2 = c.getContext('2d');
    const grd = g2.createRadialGradient(32, 32, 0, 32, 32, 32);
    grd.addColorStop(0, `rgba(255,255,255,1)`);
    grd.addColorStop(0.15, `rgba(${r},${g},${b},0.9)`);
    grd.addColorStop(0.45, `rgba(${r},${g},${b},0.25)`);
    grd.addColorStop(1, `rgba(${r},${g},${b},0)`);
    g2.fillStyle = grd;
    g2.fillRect(0, 0, 64, 64);
    return c;
  }

  /* ---------- génération ---------- */
  function placeChips() {
    chips = [];
    const n = Math.max(1, Math.round((cols * rows) / 900));
    for (let k = 0; k < n * 4 && chips.length < n; k++) {
      const w = rint(5, 9), h = rint(4, 7);
      const x = rint(3, cols - w - 4), y = rint(3, rows - h - 4);
      let ok = true;
      for (let i = x - 2; i < x + w + 2 && ok; i++)
        for (let j = y - 2; j < y + h + 2 && ok; j++) if (!free(i, j)) ok = false;
      if (!ok) continue;
      for (let i = x; i < x + w; i++) for (let j = y; j < y + h; j++) grid[idx(i, j)] = 1;
      chips.push({ x, y, w, h });
    }
  }

  function walk(x, y, dir, maxLen) {
    const pts = [[x, y]];
    grid[idx(x, y)] = 1;
    let straight = 0;
    for (let i = 0; i < maxLen; i++) {
      let choices = [dir];
      if (straight > 2 && Math.random() < 0.22) choices = [(dir + (Math.random() < 0.5 ? 1 : 7)) % 8, dir];
      choices.push((dir + 1) % 8, (dir + 7) % 8);
      let moved = false;
      for (const d of choices) {
        const [dx, dy] = DIRS[d];
        const nx = x + dx, ny = y + dy;
        // une diagonale ne doit pas couper deux cellules déjà prises
        if (dx && dy && !free(x + dx, y) && !free(x, y + dy)) continue;
        if (!free(nx, ny)) continue;
        straight = d === dir ? straight + 1 : 0;
        dir = d; x = nx; y = ny;
        grid[idx(x, y)] = 1;
        pts.push([x, y]);
        moved = true;
        break;
      }
      if (!moved) break;
    }
    return pts;
  }

  function addTrace(pts) {
    if (pts.length < 4) return;
    const px = pts.map(([x, y]) => [x * CELL + CELL / 2, y * CELL + CELL / 2]);
    const cum = [0];
    for (let i = 1; i < px.length; i++)
      cum.push(cum[i - 1] + Math.hypot(px[i][0] - px[i - 1][0], px[i][1] - px[i - 1][1]));
    traces.push({ px, cum, len: cum[cum.length - 1], busy: 0 });
  }

  function build() {
    cols = Math.ceil(W / CELL) + 1;
    rows = Math.ceil(H / CELL) + 1;
    grid = new Uint8Array(cols * rows);
    traces = []; pulses = []; flashes = [];

    placeChips();

    // pistes qui partent des broches des puces
    for (const c of chips) {
      for (let i = c.x; i < c.x + c.w; i += 2) {
        if (free(i, c.y - 1)) addTrace(walk(i, c.y - 1, 6, rint(10, 40)));
        if (free(i, c.y + c.h)) addTrace(walk(i, c.y + c.h, 2, rint(10, 40)));
      }
      for (let j = c.y + 1; j < c.y + c.h; j += 2) {
        if (free(c.x - 1, j)) addTrace(walk(c.x - 1, j, 4, rint(10, 40)));
        if (free(c.x + c.w, j)) addTrace(walk(c.x + c.w, j, 0, rint(10, 40)));
      }
    }

    // pistes libres
    const attempts = Math.round((cols * rows) / 5);
    for (let k = 0; k < attempts; k++) {
      const x = rint(0, cols - 1), y = rint(0, rows - 1);
      if (!free(x, y)) continue;
      addTrace(walk(x, y, rint(0, 3) * 2, rint(6, 34)));
    }

    drawStatic();
  }

  function drawStatic() {
    staticLayer = document.createElement('canvas');
    staticLayer.width = W * dpr;
    staticLayer.height = H * dpr;
    const g = staticLayer.getContext('2d');
    g.scale(dpr, dpr);

    const bg = g.createRadialGradient(W * 0.5, H * 0.35, 0, W * 0.5, H * 0.5, Math.max(W, H));
    bg.addColorStop(0, '#071a15');
    bg.addColorStop(1, '#030807');
    g.fillStyle = bg;
    g.fillRect(0, 0, W, H);

    g.lineCap = g.lineJoin = 'round';
    g.strokeStyle = COLORS.trace;
    g.lineWidth = 2;
    for (const t of traces) {
      g.beginPath();
      g.moveTo(t.px[0][0], t.px[0][1]);
      for (let i = 1; i < t.px.length; i++) g.lineTo(t.px[i][0], t.px[i][1]);
      g.stroke();
    }
    // pastilles / vias aux extrémités
    for (const t of traces) {
      for (const p of [t.px[0], t.px[t.px.length - 1]]) {
        g.beginPath();
        g.arc(p[0], p[1], 3.6, 0, Math.PI * 2);
        g.fillStyle = '#04100d';
        g.fill();
        g.lineWidth = 1.6;
        g.strokeStyle = COLORS.pad;
        g.stroke();
      }
    }
    g.lineWidth = 2;
    // puces
    for (const c of chips) {
      const x = c.x * CELL + 2, y = c.y * CELL + 2, w = c.w * CELL - 4, h = c.h * CELL - 4;
      g.fillStyle = 'rgba(8, 20, 17, 0.95)';
      g.strokeStyle = 'rgba(80, 200, 160, 0.25)';
      g.lineWidth = 1.5;
      g.beginPath();
      g.roundRect(x, y, w, h, 4);
      g.fill();
      g.stroke();
      g.beginPath();
      g.arc(x + 10, y + 10, 3, 0, Math.PI * 2);
      g.stroke();
    }
  }

  /* ---------- impulsions ---------- */
  function pointAt(t, d) {
    if (d <= 0) return t.px[0];
    if (d >= t.len) return t.px[t.px.length - 1];
    let i = 1;
    while (t.cum[i] < d) i++;
    const a = t.px[i - 1], b = t.px[i];
    const k = (d - t.cum[i - 1]) / (t.cum[i] - t.cum[i - 1]);
    return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  }

  function spawn(t, reverse, fast) {
    if (!t) t = traces[(Math.random() * traces.length) | 0];
    if (!t || t.busy > 1) return;
    t.busy++;
    pulses.push({
      t, d: 0,
      reverse: reverse ?? Math.random() < 0.5,
      speed: fast ? rnd(320, 480) : rnd(110, 240),
      tail: rnd(50, 110),
      color: Math.random() < 0.82 ? 'cyan' : 'amber',
    });
  }

  function burst(x, y) {
    const near = [];
    for (const t of traces) {
      const a = t.px[0], b = t.px[t.px.length - 1];
      const da = Math.hypot(a[0] - x, a[1] - y), db = Math.hypot(b[0] - x, b[1] - y);
      const dmin = Math.min(da, db);
      if (dmin < 220) near.push({ t, dmin, reverse: db < da });
    }
    near.sort((p, q) => p.dmin - q.dmin);
    for (const n of near.slice(0, 14)) spawn(n.t, n.reverse, true);
    flashes.push({ x, y, life: 1, color: 'cyan', size: 90 });
  }

  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;

    const target = Math.min(70, Math.round(traces.length / 5));
    if (pulses.length < target && Math.random() < 0.5) spawn();

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.drawImage(staticLayer, 0, 0, W, H);
    ctx.globalCompositeOperation = 'lighter';

    // halo autour du curseur
    if (mouse.on) {
      ctx.globalAlpha = 0.18;
      ctx.drawImage(sprites.cyan, mouse.x - 180, mouse.y - 180, 360, 360);
      ctx.globalAlpha = 1;
    }

    ctx.lineCap = 'round';
    for (let i = pulses.length - 1; i >= 0; i--) {
      const p = pulses[i];
      p.d += p.speed * dt;
      const t = p.t;
      const head = Math.min(p.d, t.len);
      const tailStart = Math.max(0, p.d - p.tail);
      const [r, g, b] = COLORS[p.color];
      const N = 10;
      ctx.lineWidth = 2.2;
      for (let k = 0; k < N; k++) {
        const d0 = tailStart + ((head - tailStart) * k) / N;
        const d1 = tailStart + ((head - tailStart) * (k + 1)) / N;
        if (d1 <= d0) continue;
        const a = pointAt(t, p.reverse ? t.len - d0 : d0);
        const b2 = pointAt(t, p.reverse ? t.len - d1 : d1);
        ctx.strokeStyle = `rgba(${r},${g},${b},${((k + 1) / N) * 0.85})`;
        ctx.beginPath();
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(b2[0], b2[1]);
        ctx.stroke();
      }
      if (p.d < t.len) {
        const hp = pointAt(t, p.reverse ? t.len - head : head);
        ctx.drawImage(sprites[p.color], hp[0] - 14, hp[1] - 14, 28, 28);
      }
      if (p.d - p.tail >= t.len) {
        const end = p.reverse ? t.px[0] : t.px[t.px.length - 1];
        flashes.push({ x: end[0], y: end[1], life: 1, color: p.color, size: 36 });
        t.busy--;
        pulses.splice(i, 1);
      }
    }

    for (let i = flashes.length - 1; i >= 0; i--) {
      const f = flashes[i];
      f.life -= dt * 2.2;
      if (f.life <= 0) { flashes.splice(i, 1); continue; }
      const s = f.size * (1.2 - f.life * 0.2);
      ctx.globalAlpha = f.life;
      ctx.drawImage(sprites[f.color], f.x - s / 2, f.y - s / 2, s, s);
    }
    ctx.globalAlpha = 1;

    requestAnimationFrame(frame);
  }

  /* ---------- démarrage ---------- */
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    build();
    if (reduceMotion) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.drawImage(staticLayer, 0, 0, W, H);
    }
  }

  sprites = { cyan: makeSprite(COLORS.cyan), amber: makeSprite(COLORS.amber) };
  resize();

  let rt;
  let lastW = W;
  window.addEventListener('resize', () => {
    clearTimeout(rt);
    // sur mobile, la barre d'adresse change la hauteur : on ne régénère que si la largeur change
    rt = setTimeout(() => { if (window.innerWidth !== lastW || Math.abs(window.innerHeight - H) > 120) { lastW = window.innerWidth; resize(); } }, 200);
  });

  if (!reduceMotion) {
    window.addEventListener('pointermove', (e) => { mouse = { x: e.clientX, y: e.clientY, on: true }; });
    document.addEventListener('pointerleave', () => { mouse.on = false; });
    window.addEventListener('pointerdown', (e) => {
      if (e.target.closest('a, button, input, dialog, .card, .tl-item')) return;
      burst(e.clientX, e.clientY);
    });
    requestAnimationFrame(frame);
  }
})();
