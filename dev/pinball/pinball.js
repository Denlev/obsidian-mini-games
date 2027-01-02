/* ---------- game: Неоновый луна-парк (pinball) ---------- */

// The table lives in its own 400×720 coordinate space (y grows downwards); the side
// display sits to the right of it on wide views and above it on narrow ones.
const PB_W = 400;
const PB_H = 720;
const PB_SIDE = 204;
const PB_GAP = 10;
const PB_STRIP = 96;
const PB_STEP = 1 / 120;
const PB_G = 1050;
const PB_R = 10;
const PB_VMAX = 2700;
const PB_LANE_X = 352;
const PB_PLUNGE_Y = 684;
const PB_BALLS = 3;
const PB_SAVE = 8;
const PB_FLIP = { len: 60, r0: 9, r1: 5, rest: 0.52, up: -0.44, wUp: 26, wDown: 16 };
const PB_BUMPERS = [[156, 178], [244, 170], [200, 240]];
const PB_BUMPER_R = 19;
const PB_BUMPER_COL = ['#ff4fa3', '#33e1ff', '#ffd23f'];
const PB_SAUCER = [120, 330];
const PB_DROPS = [262, 292, 322];
const PB_DROP_X = 62;
const PB_TARGETS = [424, 452, 480];
const PB_TARGET_X = 346;
const PB_LANES = [158, 198, 238];
const PB_WHEEL = [184, 430, 76];
const PB_RANKS = 10;
const PB_MULTS = [1, 2, 3, 5];
const PB_RAMP = [[293, 374], [296, 260], [286, 164], [252, 132], [186, 125], [126, 136], [98, 182], [90, 290], [72, 400], [61, 482]];
const PB_DMD_C = 112;
const PB_DMD_R = 44;
const PB_DMD_P = 1.64;
const PB_MISSIONS = [
  { k: 'bumpers', n: 12, step: 4 },
  { k: 'ramp', n: 2, step: 1 },
  { k: 'orbit', n: 2, step: 1 },
  { k: 'drops', n: 1, step: 1 },
  { k: 'lanes', n: 1, step: 1 },
  { k: 'targets', n: 1, step: 1 },
  { k: 'saucer', n: 2, step: 1 },
  { k: 'spinner', n: 10, step: 5 },
  { k: 'slings', n: 8, step: 4 },
];

function pbMirror(pts) {
  return pts.map(([x, y]) => [368 - x, y]);
}

function pbArc(cx, cy, rx, ry, a0, a1, n) {
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const a = a0 + ((a1 - a0) * i) / n;
    pts.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]);
  }
  return pts;
}

/** Catmull-Rom curve through the control points, sampled every `step` units, with arc lengths. */
function pbSpline(ctrl, step) {
  const pts = [];
  const f = (a, b, c, d, u) => 0.5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u * u * u);
  for (let i = 0; i < ctrl.length - 1; i++) {
    const p0 = ctrl[Math.max(0, i - 1)];
    const p1 = ctrl[i];
    const p2 = ctrl[i + 1];
    const p3 = ctrl[Math.min(ctrl.length - 1, i + 2)];
    const n = Math.max(2, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / step));
    for (let j = 0; j < n; j++) pts.push([f(p0[0], p1[0], p2[0], p3[0], j / n), f(p0[1], p1[1], p2[1], p3[1], j / n)]);
  }
  pts.push(ctrl[ctrl.length - 1].slice());
  const len = [0];
  for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  return { pts, len, total: len[len.length - 1] };
}

/** Static walls of the table as capsules, plus the polylines used to draw them. */
function pbTable() {
  const walls = [];
  const shapes = [];
  const add = (pts, o) => {
    shapes.push(Object.assign({ pts, kind: 'guide' }, o));
    for (let i = 0; i + 1 < pts.length; i++) {
      const w = Object.assign({ ax: pts[i][0], ay: pts[i][1], bx: pts[i + 1][0], by: pts[i + 1][1], r: 3, e: 0.42, kind: 'guide' }, o);
      const m = w.r + PB_R + 2;
      w.x0 = Math.min(w.ax, w.bx) - m;
      w.x1 = Math.max(w.ax, w.bx) + m;
      w.y0 = Math.min(w.ay, w.by) - m;
      w.y1 = Math.max(w.ay, w.by) + m;
      if (o && o.front) {
        // one-way wall: it only stops a ball that comes from the `front` side
        const dx = w.bx - w.ax;
        const dy = w.by - w.ay;
        const l = Math.hypot(dx, dy);
        let nx = -dy / l;
        let ny = dx / l;
        if ((o.front[0] - w.ax) * nx + (o.front[1] - w.ay) * ny < 0) {
          nx = -nx;
          ny = -ny;
        }
        w.fnx = nx;
        w.fny = ny;
      }
      walls.push(w);
    }
  };
  add([[16, 760], ...pbArc(200, 160, 184, 142, Math.PI, 2 * Math.PI, 44), [384, 760]], { kind: 'rail', r: 4, e: 0.38 });
  add([[PB_LANE_X, 760], [PB_LANE_X, 240]], { kind: 'rail', r: 3 });
  add([[384, 208], [PB_LANE_X, 240]], { kind: 'flap', r: 2.5, e: 0.25, front: [360, 200] });
  add([[56, 214], [56, 392]], { kind: 'guide' });
  add([[16, 176], [56, 212]], { kind: 'flap', r: 2.5, e: 0.3, front: [30, 150] });
  add([[16, 392], [62, 436]], { kind: 'flap', r: 2.5, e: 0.3, front: [30, 380] });
  const divider = [[46, 512], [46, 588], [104, 619]];
  add(divider, { kind: 'guide' });
  add(pbMirror(divider), { kind: 'guide' });
  for (const side of [0, 1]) {
    const tri = [[76, 494], [76, 566], [108, 585]];
    const [A, B, C] = side ? pbMirror(tri) : tri;
    add([A, B, C], { kind: 'slingBody', e: 0.5 });
    add([A, C], { kind: 'sling', side, e: 0.55 });
  }
  add([[272, 356], [272, 306]], { kind: 'guide' });
  add([[268, 307], [314, 286], [PB_LANE_X, 256]], { kind: 'guide' });
  add([[314, 286], [314, 356], [330, 398], [PB_LANE_X, 404]], { kind: 'guide' });
  for (const x of [138, 178, 218, 258]) add([[x, 66], [x, 100]], { kind: 'post', r: 3.5, e: 0.5 });
  return { walls, shapes };
}

class PinballGame {
  constructor(host, ctx) {
    this.ctx = ctx;
    this.best = ctx.best || 0;
    const st = ctx.loadState() || {};
    this.top = Array.isArray(st.top) ? st.top.filter((x) => x && Number.isFinite(x.s)).slice(0, 5) : [];
    this.wrap = el('div', 'mg-stage mg9-stage', host);
    this.wrap.tabIndex = 0;
    this.box = el('div', 'mg9-box', this.wrap);
    this.canvas = el('canvas', 'mg9-canvas', this.box);
    this.g = this.canvas.getContext('2d');
    this.ui = el('div', 'mg9-ui', this.box);
    this.font = 'system-ui, sans-serif';
    try {
      this.font = ctx.colors().font || this.font;
    } catch (e) {
      /* keep the default font */
    }
    const tb = pbTable();
    this.walls = tb.walls;
    this.shapes = tb.shapes;
    this.ramp = pbSpline(PB_RAMP, 5);
    this.flips = [
      { px: 112, py: 626, rest: PB_FLIP.rest, up: PB_FLIP.up, a: PB_FLIP.rest, w: 0, held: false },
      { px: 256, py: 626, rest: Math.PI - PB_FLIP.rest, up: Math.PI - PB_FLIP.up, a: Math.PI - PB_FLIP.rest, w: 0, held: false },
    ];
    this.inserts = this.makeInserts();
    this.scale = 1;
    this.acc = 0;
    this.time = 0;
    this.keys = { l: false, r: false, p: false };
    this.pointers = new Map();
    this.hit = { nx: 0, ny: 0, d: 0 };
    this.glows = {};
    this.lay = this.layout(true);
    this.resetGame();
    this.state = 'menu';
    this.paused = false;
    this.overT = 0;

    this.onKey = (e) => this.keyDown(e);
    this.onKeyUp = (e) => this.keyUp(e);
    this.onDown = (e) => this.pointerDown(e);
    this.onUp = (e) => {
      this.pointers.delete(e.pointerId);
      this.syncInput();
    };
    this.onBlur = () => {
      this.keys.l = this.keys.r = this.keys.p = false;
      this.pointers.clear();
      this.syncInput();
      if (this.state === 'play' || this.state === 'drain') this.pause();
    };
    this.canvas.addEventListener('pointerdown', this.onDown);
    this.canvas.addEventListener('pointerup', this.onUp);
    this.canvas.addEventListener('pointercancel', this.onUp);
    this.wrap.addEventListener('keydown', this.onKey);
    this.wrap.addEventListener('keyup', this.onKeyUp);
    this.wrap.addEventListener('blur', this.onBlur);

    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(this.wrap);
    this.resize();
    this.showMenu();

    this.last = performance.now();
    this.loop = (now) => {
      const dt = Math.min((now - this.last) / 1000, 0.1);
      this.last = now;
      this.acc += dt;
      while (this.acc >= PB_STEP) {
        this.update(PB_STEP);
        this.acc -= PB_STEP;
      }
      this.draw();
      this.raf = window.requestAnimationFrame(this.loop);
    };
    this.raf = window.requestAnimationFrame(this.loop);
    window.setTimeout(() => this.wrap.focus({ preventScroll: true }), 0);
  }

  destroy() {
    window.cancelAnimationFrame(this.raf);
    window.clearTimeout(this.overTimer);
    window.clearTimeout(this.extraTimer);
    this.ro.disconnect();
    if ((this.state === 'play' || this.state === 'drain') && this.score > this.best) this.ctx.saveBest(this.score);
    this.canvas.removeEventListener('pointerdown', this.onDown);
    this.canvas.removeEventListener('pointerup', this.onUp);
    this.canvas.removeEventListener('pointercancel', this.onUp);
    this.wrap.removeEventListener('keydown', this.onKey);
    this.wrap.removeEventListener('keyup', this.onKeyUp);
    this.wrap.removeEventListener('blur', this.onBlur);
    this.wrap.remove();
  }

  /* ----- layout ----- */

  layout(wide) {
    return wide
      ? { wide, W: PB_W + PB_GAP + PB_SIDE, H: PB_H, tx: 0, ty: 0, px: PB_W + PB_GAP, py: 0, pw: PB_SIDE, ph: PB_H }
      : { wide, W: PB_W, H: PB_H + PB_STRIP + PB_GAP, tx: 0, ty: PB_STRIP + PB_GAP, px: 0, py: 0, pw: PB_W, ph: PB_STRIP };
  }

  resize() {
    const cw = this.wrap.clientWidth;
    const ch = this.wrap.clientHeight;
    if (!cw || !ch) return;
    const a = this.layout(true);
    const b = this.layout(false);
    const sa = Math.min(cw / a.W, ch / a.H);
    const sb = Math.min(cw / b.W, ch / b.H);
    this.lay = sa >= sb * 0.92 ? a : b;
    const s = Math.min(cw / this.lay.W, ch / this.lay.H);
    const dpr = window.devicePixelRatio || 1;
    this.box.style.width = Math.floor(this.lay.W * s) + 'px';
    this.box.style.height = Math.floor(this.lay.H * s) + 'px';
    this.canvas.width = Math.round(this.lay.W * s * dpr);
    this.canvas.height = Math.round(this.lay.H * s * dpr);
    this.scale = this.canvas.width / this.lay.W;
    this.box.classList.toggle('is-narrow', !this.lay.wide);
    this.renderLayers();
  }

  toLogical(e) {
    const r = this.canvas.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * this.lay.W, y: ((e.clientY - r.top) / r.height) * this.lay.H };
  }

  /* ----- input ----- */

  keyDown(e) {
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      this.ctx.onExit();
      return;
    }
    const c = e.code;
    const flipL = c === 'KeyZ' || c === 'ArrowLeft' || c === 'ShiftLeft';
    const flipR = c === 'Slash' || c === 'ArrowRight' || c === 'ShiftRight';
    const plunge = c === 'Space' || c === 'ArrowDown' || c === 'Enter';
    const nudge = c === 'ArrowUp' || c === 'KeyN';
    if (flipL || flipR || plunge || nudge || c === 'KeyP') e.preventDefault();
    if (e.repeat) return;
    if (this.paused) {
      if (plunge || c === 'KeyP') this.resume();
      return;
    }
    if (this.state === 'menu') {
      if (plunge) this.startGame();
      return;
    }
    if (this.state === 'over') {
      if (plunge && this.overT > 1) this.startGame();
      return;
    }
    if (c === 'KeyP') {
      this.pause();
      return;
    }
    if (flipL) this.keys.l = true;
    if (flipR) this.keys.r = true;
    if (plunge) this.keys.p = true;
    if (nudge) this.nudge();
    this.syncInput();
  }

  keyUp(e) {
    const c = e.code;
    if (c === 'KeyZ' || c === 'ArrowLeft' || c === 'ShiftLeft') this.keys.l = false;
    if (c === 'Slash' || c === 'ArrowRight' || c === 'ShiftRight') this.keys.r = false;
    if (c === 'Space' || c === 'ArrowDown' || c === 'Enter') this.keys.p = false;
    this.syncInput();
  }

  pointerDown(e) {
    e.preventDefault();
    this.wrap.focus({ preventScroll: true });
    try {
      this.canvas.setPointerCapture(e.pointerId);
    } catch (err) {
      /* not every pointer can be captured */
    }
    if (this.paused) {
      this.resume();
      return;
    }
    if (this.state !== 'play' && this.state !== 'drain') return;
    const p = this.toLogical(e);
    const L = this.lay;
    if (p.x > L.tx + PB_W || p.y < L.ty) {
      this.nudge();
      return;
    }
    let side = p.x - L.tx < 184 ? 'l' : 'r';
    if (side === 'r' && this.ballOnPlunger()) side = 'p';
    this.pointers.set(e.pointerId, side);
    this.syncInput();
  }

  syncInput() {
    const held = { l: this.keys.l, r: this.keys.r, p: this.keys.p };
    for (const s of this.pointers.values()) held[s] = true;
    const live = this.state === 'play' && !this.tilted && !this.paused;
    for (let i = 0; i < 2; i++) {
      const f = this.flips[i];
      const h = live && (i ? held.r : held.l);
      if (h && !f.held) this.shiftLanes(i ? 1 : -1);
      f.held = h;
    }
    this.plungeHeld = held.p && this.state === 'play' && !this.paused;
  }

  /* ----- game flow ----- */

  resetGame() {
    this.score = 0;
    this.ballNo = 1;
    this.extra = 0;
    this.extraLit = false;
    this.done = 0;
    this.rank = 0;
    this.lanes = [0, 0, 0];
    this.drops = [1, 1, 1];
    this.targets = [0, 0, 0];
    this.dropResetT = 0;
    this.targetResetT = 0;
    this.lastMission = '';
    this.pickMission();
    this.ball = null;
    this.parts = [];
    this.pops = [];
    this.msg = null;
    this.flashT = 0;
    this.newBest = false;
    this.bumpFlash = [0, 0, 0];
    this.slingFlash = [0, 0];
    this.targetFlash = [0, 0, 0];
    this.spinA = 0;
    this.spinW = 0;
    this.spinHalf = 0;
    this.pull = 0;
    this.plRet = 0;
    this.plungeHeld = false;
    this.shake = 0;
    this.shakeX = 0;
    this.resetBallState();
  }

  resetBallState() {
    this.mult = 1;
    this.bonus = 0;
    this.tiltMeter = 0;
    this.tilted = false;
    this.saveT = 0;
    this.saveArmed = true;
    this.skillOn = false;
    this.skillLane = 0;
    this.orbitArm = -9;
    this.lastShot = -9;
    this.comboT = 0;
    this.saucerCool = 0;
    this.stuckT = 0;
    this.drainT = 0;
  }

  startGame() {
    this.resetGame();
    this.state = 'play';
    this.paused = false;
    this.ui.replaceChildren();
    this.ui.classList.remove('is-shown');
    this.newBall();
    this.wrap.focus({ preventScroll: true });
  }

  newBall() {
    this.resetBallState();
    this.ball = { x: 368, y: PB_PLUNGE_Y - PB_R, vx: 0, vy: 0, mode: 'free', inLane: true, trail: [] };
    this.skillOn = true;
    this.skillLane = Math.floor(Math.random() * 3);
    this.state = 'play';
    this.syncInput();
  }

  pickMission() {
    const pool = PB_MISSIONS.filter((m) => m.k !== this.lastMission);
    const m = pool[Math.floor(Math.random() * pool.length)];
    this.lastMission = m.k;
    this.mission = { k: m.k, need: m.n + m.step * Math.floor(this.done / 3), prog: 0 };
  }

  missionAdd(k, n = 1) {
    if (this.tilted || this.state !== 'play' || this.mission.k !== k) return;
    this.mission.prog = Math.min(this.mission.need, this.mission.prog + n);
    if (this.mission.prog < this.mission.need) return;
    const reward = 25000 * (this.done + 1);
    this.done++;
    const up = this.rank < PB_RANKS - 1;
    if (up) this.rank++;
    this.add(reward);
    this.say(t('pinball.m.mission'), up ? t('pinball.r' + this.rank) : '+' + nf(reward), 2.6);
    this.flashT = 1.2;
    this.confetti(PB_WHEEL[0], PB_WHEEL[1], 60);
    if (this.done % 3 === 0) {
      this.extraLit = true;
      window.clearTimeout(this.extraTimer);
      this.extraTimer = window.setTimeout(() => {
        if (this.state === 'play' && this.extraLit) this.say(t('pinball.m.extraLit'), t('pinball.mn.saucer'), 2.2);
      }, 2700);
    }
    this.pickMission();
  }

  say(a, b, dur = 1.8) {
    this.msg = { a, b: b || '', t: dur, d: dur };
  }

  add(n, x, y, col) {
    if (this.tilted || this.state !== 'play') return;
    this.score += n;
    if (x != null) this.pops.push({ x, y, text: nf(n), t: 0, col: col || '#fff' });
  }

  drain() {
    this.ball = null;
    if (this.saveT > 0 && !this.tilted) {
      this.say(t('pinball.m.save'), '', 1.8);
      const keep = { lanes: this.lanes };
      this.resetBallState();
      this.lanes = keep.lanes;
      this.saveArmed = false;
      this.ball = { x: 368, y: PB_PLUNGE_Y - PB_R, vx: 0, vy: 0, mode: 'free', inLane: true, trail: [] };
      return;
    }
    this.state = 'drain';
    this.drainT = 0;
    this.endBonus = this.tilted ? 0 : this.bonus * this.mult;
    this.say(t('pinball.m.bonus'), nf(this.endBonus) + (this.mult > 1 ? '  ×' + this.mult : ''), 2.4);
    this.syncInput();
  }

  afterDrain() {
    if (this.endBonus) {
      this.score += this.endBonus;
      this.endBonus = 0;
    }
    if (this.extra > 0) {
      this.extra--;
      this.newBall();
      this.say(t('pinball.m.again'), t('pinball.ball', { n: this.ballNo }), 1.8);
      return;
    }
    if (this.ballNo >= PB_BALLS) {
      this.gameOver();
      return;
    }
    this.ballNo++;
    this.newBall();
    this.say(t('pinball.ball', { n: this.ballNo }), '', 1.4);
  }

  gameOver() {
    this.state = 'over';
    this.overT = 0;
    this.ball = null;
    this.newBest = this.score > this.best;
    if (this.newBest) {
      this.best = this.score;
      this.ctx.saveBest(this.score);
    }
    if (this.score > 0) {
      this.top.push({ s: this.score, r: this.rank, d: Date.now() });
      this.top.sort((a, b) => b.s - a.s);
      this.top = this.top.slice(0, 5);
      this.ctx.saveState({ top: this.top });
    }
    this.syncInput();
    this.say(t('pinball.over'), nf(this.score), 99);
    this.overTimer = window.setTimeout(() => {
      if (this.state === 'over') this.showOver();
    }, 1400);
  }

  pause() {
    if (this.paused || (this.state !== 'play' && this.state !== 'drain')) return;
    this.paused = true;
    this.syncInput();
    const p = this.panel('is-pause');
    el('div', 'mg9-title', p, t('common.pause'));
    el('div', 'mg9-muted mg9-center', p, t('pinball.resume'));
    const row = el('div', 'mg9-buttons', p);
    this.button(row, t('common.continue'), () => this.resume(), true);
  }

  resume() {
    if (!this.paused) return;
    this.paused = false;
    this.ui.replaceChildren();
    this.ui.classList.remove('is-shown');
    this.last = performance.now();
    this.acc = 0;
    this.wrap.focus({ preventScroll: true });
  }

  /* ----- screens ----- */

  panel(cls) {
    this.ui.replaceChildren();
    this.ui.classList.add('is-shown');
    return el('div', 'mg9-panel ' + (cls || ''), this.ui);
  }

  button(parent, label, fn, cta) {
    const b = el('button', 'mg9-btn' + (cta ? ' is-cta' : ''), parent, label);
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      fn();
    });
    return b;
  }

  topList(parent) {
    el('div', 'mg9-sub', parent, t('pinball.top'));
    const list = el('div', 'mg9-top', parent);
    if (!this.top.length) {
      el('div', 'mg9-muted mg9-center', list, t('pinball.noTop'));
      return;
    }
    this.top.forEach((r, i) => {
      const row = el('div', 'mg9-top-row' + (this.state === 'over' && r.s === this.score && r.d > Date.now() - 60000 ? ' is-new' : ''), list);
      el('span', 'mg9-top-n', row, String(i + 1));
      el('span', 'mg9-top-s', row, nf(r.s));
      el('span', 'mg9-top-r', row, t('pinball.r' + clamp(r.r | 0, 0, PB_RANKS - 1)));
    });
  }

  showMenu() {
    this.state = 'menu';
    this.paused = false;
    const p = this.panel('is-menu');
    el('div', 'mg9-title', p, t('pinball.name'));
    el('div', 'mg9-stats', p, t('pinball.best', { n: nf(this.best) }));
    this.topList(p);
    const row = el('div', 'mg9-buttons', p);
    this.button(row, t('pinball.play'), () => this.startGame(), true);
    const ctl = el('div', 'mg9-controls', p);
    for (const k of ['left', 'right', 'plunge', 'nudge', 'touch']) el('div', null, ctl, t('pinball.ctl.' + k));
  }

  showOver() {
    const p = this.panel('is-over');
    el('div', 'mg9-title', p, t('pinball.over'));
    const big = el('div', 'mg9-big', p, nf(this.score));
    if (this.newBest) el('span', 'mg9-badge', big, t('pinball.newBest'));
    el('div', 'mg9-stats', p, t('pinball.rankIs', { r: t('pinball.r' + this.rank) }));
    this.topList(p);
    const row = el('div', 'mg9-buttons', p);
    this.button(row, t('pinball.again'), () => this.startGame(), true);
  }

  /* ----- update ----- */

  update(dt) {
    this.time += dt;
    this.effects(dt);
    if (this.paused) return;
    if (this.state === 'menu' || this.state === 'over') {
      this.overT += dt;
      this.moveFlippers(dt);
      return;
    }
    // plunger
    if (this.plungeHeld) {
      this.pull = Math.min(1, this.pull + dt / 0.85);
    } else if (this.pull > 0) {
      this.launch(this.pull);
      this.plRet = this.pull;
      this.pull = 0;
    }
    if (this.plRet > 0) this.plRet = Math.max(0, this.plRet - dt * 9);
    this.tiltMeter = Math.max(0, this.tiltMeter - dt * 0.55);
    if (this.ball && !this.ball.inLane && this.saveT > 0) this.saveT -= dt;
    if (this.comboT > 0) this.comboT -= dt;
    if (this.saucerCool > 0) this.saucerCool -= dt;
    if (this.dropResetT > 0 && (this.dropResetT -= dt) <= 0) this.drops = [1, 1, 1];
    if (this.targetResetT > 0 && (this.targetResetT -= dt) <= 0) this.targets = [0, 0, 0];

    if (this.state === 'drain') {
      this.moveFlippers(dt);
      this.drainT += dt;
      if (this.drainT > 2.4) this.afterDrain();
      return;
    }
    const b = this.ball;
    if (!b) {
      this.moveFlippers(dt);
      return;
    }
    if (b.mode === 'ramp') {
      this.moveFlippers(dt);
      this.stepRamp(b, dt);
    } else if (b.mode === 'saucer') {
      this.moveFlippers(dt);
      this.stepSaucer(b, dt);
    } else {
      this.stepBall(b, dt);
    }
    if (this.ball && b.mode === 'free') {
      b.trail.push(b.x, b.y);
      if (b.trail.length > 16) b.trail.splice(0, 2);
      const sp = Math.hypot(b.vx, b.vy);
      const cradled = b.y > 560 && this.flips.some((f) => f.held);
      if (sp < 8 && !b.inLane && !cradled) {
        this.stuckT += dt;
        // a ball balanced on a post tip: tip it over like a real one would
        if (this.stuckT > 0.5 && this.stuckT - dt <= 0.5) b.vx += Math.random() < 0.5 ? -40 : 40;
        if (this.stuckT > 3) {
          this.stuckT = 0;
          b.vy = -520;
          b.vx = (Math.random() - 0.5) * 400;
        }
      } else {
        this.stuckT = 0;
      }
    } else if (this.ball) {
      b.trail.length = 0;
    }
  }

  effects(dt) {
    for (let i = 0; i < 3; i++) this.bumpFlash[i] = Math.max(0, this.bumpFlash[i] - dt * 6);
    for (let i = 0; i < 2; i++) this.slingFlash[i] = Math.max(0, this.slingFlash[i] - dt * 7);
    for (let i = 0; i < 3; i++) this.targetFlash[i] = Math.max(0, this.targetFlash[i] - dt * 4);
    if (this.flashT > 0) this.flashT -= dt;
    if (this.shake > 0) {
      this.shake = Math.max(0, this.shake - dt);
      this.shakeX = Math.sin(this.shake * 70) * this.shake * 26 * this.shakeDir;
    } else {
      this.shakeX = 0;
    }
    if (this.msg && this.msg.t < 90) {
      this.msg.t -= dt;
      if (this.msg.t <= 0) this.msg = null;
    }
    // spinner keeps turning after the ball has passed and scores each half turn
    if (this.spinW > 0) {
      this.spinA += this.spinW * dt;
      this.spinW = Math.max(0, this.spinW - dt * (6 + this.spinW * 0.9));
      const half = Math.floor(this.spinA / Math.PI);
      if (half > this.spinHalf) {
        const k = half - this.spinHalf;
        this.spinHalf = half;
        this.add(200 * k);
        this.missionAdd('spinner', k);
      }
    }
    const P = this.parts;
    for (let i = P.length - 1; i >= 0; i--) {
      const p = P[i];
      p.t += dt;
      if (p.t >= p.life) {
        P.splice(i, 1);
        continue;
      }
      p.vy += p.g * dt;
      p.vx *= 1 - dt * 2.2;
      p.vy *= 1 - dt * 2.2;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }
    for (let i = this.pops.length - 1; i >= 0; i--) {
      const p = this.pops[i];
      p.t += dt;
      p.y -= dt * 34;
      if (p.t > 0.9) this.pops.splice(i, 1);
    }
  }

  moveFlippers(dt) {
    for (const f of this.flips) {
      const target = f.held ? f.up : f.rest;
      const sp = f.held ? PB_FLIP.wUp : PB_FLIP.wDown;
      const a0 = f.a;
      if (f.a < target) f.a = Math.min(target, f.a + sp * dt);
      else if (f.a > target) f.a = Math.max(target, f.a - sp * dt);
      f.w = (f.a - a0) / dt;
    }
  }

  ballOnPlunger() {
    const b = this.ball;
    return !!b && b.mode === 'free' && b.x > PB_LANE_X && b.y > PB_PLUNGE_Y - PB_R - 4;
  }

  plungerY() {
    return PB_PLUNGE_Y + this.pull * 26;
  }

  launch(power) {
    if (!this.ballOnPlunger()) return;
    const b = this.ball;
    b.vy = -(560 + 880 * power);
    b.vx = 0;
    b.launched = true;
  }

  nudge() {
    if (this.state !== 'play' || this.tilted || this.paused) return;
    this.shake = 0.22;
    this.shakeDir = Math.random() < 0.5 ? -1 : 1;
    const b = this.ball;
    if (b && b.mode === 'free' && !b.inLane) {
      b.vx += -this.shakeDir * (70 + Math.random() * 60);
      b.vy -= 150;
    }
    this.tiltMeter += 1;
    if (this.tiltMeter >= 2.7) {
      this.tilted = true;
      this.say(t('pinball.m.tilt'), '', 3);
      for (const f of this.flips) f.held = false;
    } else if (this.tiltMeter >= 1.6) {
      this.say(t('pinball.m.danger'), '', 1.2);
    }
  }

  shiftLanes(dir) {
    if (this.state !== 'play') return;
    const l = this.lanes;
    this.lanes = dir > 0 ? [l[2], l[0], l[1]] : [l[1], l[2], l[0]];
  }

  /* ----- physics ----- */

  stepBall(b, dt) {
    let flip = 0;
    for (const f of this.flips) if (f.a !== (f.held ? f.up : f.rest)) flip = PB_FLIP.wUp * PB_FLIP.len;
    const sp = Math.hypot(b.vx, b.vy);
    const n = clamp(Math.ceil((Math.max(sp, flip) * dt) / 4), 2, 16);
    const h = dt / n;
    for (let i = 0; i < n; i++) {
      this.moveFlippers(h);
      const px = b.x;
      const py = b.y;
      b.vy += PB_G * h;
      b.x += b.vx * h;
      b.y += b.vy * h;
      this.collide(b);
      this.sensors(b, px, py);
      if (b.mode !== 'free' || !this.ball) return;
    }
    const v = Math.hypot(b.vx, b.vy);
    if (v > PB_VMAX) {
      b.vx *= PB_VMAX / v;
      b.vy *= PB_VMAX / v;
    }
    if (b.y > PB_H + 30) this.drain();
    else if (b.x < 0 || b.x > PB_W || b.y < -60 || !Number.isFinite(b.x + b.y)) {
      // should never happen, but never lose a ball to a physics glitch
      b.x = 368;
      b.y = PB_PLUNGE_Y - PB_R;
      b.vx = b.vy = 0;
      b.inLane = true;
    }
  }

  /** Closest point of the capsule a–b (radius r) to the ball; fills this.hit when they touch. */
  capsule(b, ax, ay, bx, by, r) {
    const dx = bx - ax;
    const dy = by - ay;
    const l2 = dx * dx + dy * dy;
    let s = l2 ? ((b.x - ax) * dx + (b.y - ay) * dy) / l2 : 0;
    s = s < 0 ? 0 : s > 1 ? 1 : s;
    const qx = ax + dx * s;
    const qy = ay + dy * s;
    let nx = b.x - qx;
    let ny = b.y - qy;
    const lim = r + PB_R;
    const d2 = nx * nx + ny * ny;
    if (d2 >= lim * lim) return false;
    const d = Math.sqrt(d2);
    if (d < 1e-6) {
      nx = -dy;
      ny = dx;
      const l = Math.hypot(nx, ny) || 1;
      nx /= l;
      ny /= l;
    } else {
      nx /= d;
      ny /= d;
    }
    const H = this.hit;
    H.nx = nx;
    H.ny = ny;
    H.d = lim - d;
    H.qx = qx;
    H.qy = qy;
    H.s = s;
    return true;
  }

  /** Reflects the ball's velocity off a surface moving with (svx, svy); returns the impact speed. */
  bounce(b, nx, ny, e, svx = 0, svy = 0, fr = 0.02) {
    let rvx = b.vx - svx;
    let rvy = b.vy - svy;
    const vn = rvx * nx + rvy * ny;
    if (vn >= 0) return 0;
    const hard = vn < -70;
    const ee = hard ? e : 0;
    const k = hard ? 1 - fr : 1;
    const tx = rvx - vn * nx;
    const ty = rvy - vn * ny;
    rvx = tx * k - ee * vn * nx;
    rvy = ty * k - ee * vn * ny;
    b.vx = rvx + svx;
    b.vy = rvy + svy;
    return -vn;
  }

  collide(b) {
    const H = this.hit;
    for (const w of this.walls) {
      if (b.x < w.x0 || b.x > w.x1 || b.y < w.y0 || b.y > w.y1) continue;
      if (!this.capsule(b, w.ax, w.ay, w.bx, w.by, w.r)) continue;
      if (w.fnx !== undefined) {
        const side = (b.x - w.ax) * w.fnx + (b.y - w.ay) * w.fny;
        if (side < 0 || b.vx * w.fnx + b.vy * w.fny > 0) continue;
      }
      b.x += H.nx * H.d;
      b.y += H.ny * H.d;
      const imp = this.bounce(b, H.nx, H.ny, w.e);
      if (w.kind === 'sling') this.slingHit(w, b, imp);
    }
    // pop bumpers
    for (let i = 0; i < 3; i++) {
      const [cx, cy] = PB_BUMPERS[i];
      const dx = b.x - cx;
      const dy = b.y - cy;
      const rr = PB_BUMPER_R + PB_R;
      const d2 = dx * dx + dy * dy;
      if (d2 >= rr * rr) continue;
      const d = Math.sqrt(d2) || 1;
      const nx = dx / d;
      const ny = dy / d;
      b.x = cx + nx * rr;
      b.y = cy + ny * rr;
      this.bounce(b, nx, ny, 0.45);
      if (!this.tilted) {
        const vn = b.vx * nx + b.vy * ny;
        if (vn < 780) {
          b.vx += (780 - vn) * nx;
          b.vy += (780 - vn) * ny;
        }
        if (this.bumpFlash[i] < 0.5) {
          this.bumpFlash[i] = 1;
          this.add(1000, cx, cy - 26, PB_BUMPER_COL[i]);
          this.bonus += 100;
          this.sparks(cx + nx * PB_BUMPER_R, cy + ny * PB_BUMPER_R, PB_BUMPER_COL[i], 10, 260);
          this.missionAdd('bumpers');
        }
      }
    }
    // duck drop targets
    for (let i = 0; i < 3; i++) {
      if (!this.drops[i]) continue;
      const y = PB_DROPS[i];
      if (!this.capsule(b, PB_DROP_X, y - 11, PB_DROP_X, y + 11, 4)) continue;
      b.x += H.nx * H.d;
      b.y += H.ny * H.d;
      const imp = this.bounce(b, H.nx, H.ny, 0.3);
      if (imp > 60 && !this.tilted) this.dropHit(i);
    }
    // bell targets
    for (let i = 0; i < 3; i++) {
      const y = PB_TARGETS[i];
      if (!this.capsule(b, PB_TARGET_X, y - 10, PB_TARGET_X, y + 10, 3)) continue;
      b.x += H.nx * H.d;
      b.y += H.ny * H.d;
      const imp = this.bounce(b, H.nx, H.ny, 0.35);
      if (imp > 60 && !this.tilted) this.targetHit(i);
    }
    // flippers: tapered capsules turning around their pivots
    for (const f of this.flips) {
      const L = PB_FLIP.len;
      const tx = f.px + Math.cos(f.a) * L;
      const ty = f.py + Math.sin(f.a) * L;
      const dx = tx - f.px;
      const dy = ty - f.py;
      let s = ((b.x - f.px) * dx + (b.y - f.py) * dy) / (L * L);
      s = s < 0 ? 0 : s > 1 ? 1 : s;
      const qx = f.px + dx * s;
      const qy = f.py + dy * s;
      const rr = PB_FLIP.r0 + (PB_FLIP.r1 - PB_FLIP.r0) * s;
      let nx = b.x - qx;
      let ny = b.y - qy;
      const lim = rr + PB_R;
      const d2 = nx * nx + ny * ny;
      if (d2 >= lim * lim) continue;
      const d = Math.sqrt(d2);
      if (d < 1e-6) {
        nx = 0;
        ny = -1;
      } else {
        nx /= d;
        ny /= d;
      }
      b.x = qx + nx * lim;
      b.y = qy + ny * lim;
      const cx = qx + nx * rr - f.px;
      const cy = qy + ny * rr - f.py;
      const imp = this.bounce(b, nx, ny, 0.3, -f.w * cy, f.w * cx, 0.03);
      if (imp > 900 && Math.abs(f.w) > 1) this.sparks(qx + nx * rr, qy + ny * rr, '#bff6ff', 6, 200);
    }
    // plunger tip
    if (b.x > PB_LANE_X) {
      const top = this.plungerY() - PB_R;
      if (b.y > top) {
        b.y = top;
        if (b.vy > 0) b.vy = b.vy > 160 ? -b.vy * 0.18 : 0;
        b.vx = 0;
      }
    }
  }

  sensors(b, px, py) {
    const cross = (y, down) => (down ? py < y && b.y >= y : py > y && b.y <= y);
    // shooter lane exit: the ball save starts once the ball is really in play
    if (b.inLane && b.x > PB_LANE_X && cross(222, false)) {
      b.inLane = false;
      if (this.saveArmed) {
        this.saveArmed = false;
        this.saveT = PB_SAVE;
      }
    }
    if (b.inLane && b.x < PB_LANE_X - 2) b.inLane = false;
    // top star lanes
    if (cross(84, true)) {
      for (let i = 0; i < 3; i++) if (Math.abs(b.x - PB_LANES[i]) < 16) this.laneHit(i);
    }
    // in- and outlanes
    if (cross(540, true)) {
      if (b.x < 46) this.outlane(31);
      else if (b.x < 76) this.inlane(61);
      else if (b.x > 322 && b.x < PB_LANE_X) this.outlane(337);
      else if (b.x > 292 && b.x < 322) this.inlane(307);
    }
    // ferris-wheel loop: up the left lane, round the top, down the right side
    if (b.x < 76 && cross(214, false)) this.orbitArm = this.time;
    if (b.x < 56) {
      if (cross(330, false) || cross(330, true)) this.spin(Math.abs(b.vy));
    }
    if (b.x > PB_LANE_X && cross(196, true) && this.time - this.orbitArm < 3) {
      this.orbitArm = -9;
      this.orbitDone();
    }
    // roller-coaster ramp mouth
    if (b.x > 262 && b.x < 324 && cross(374, false) && b.vy < -300) {
      b.mode = 'ramp';
      b.s = 0;
      b.ri = 0;
      b.ox = b.x - PB_RAMP[0][0];
      b.oy = b.y - PB_RAMP[0][1];
      b.rs = Math.min(-b.vy, 1500);
      this.skillOn = false;
      return;
    }
    // magic hat saucer
    const dx = b.x - PB_SAUCER[0];
    const dy = b.y - PB_SAUCER[1];
    if (this.saucerCool <= 0 && dx * dx + dy * dy < 81 && Math.hypot(b.vx, b.vy) < 640) {
      b.mode = 'saucer';
      b.t = 0;
      b.vx = b.vy = 0;
      this.saucerHit();
    }
  }

  stepRamp(b, dt) {
    const R = this.ramp;
    while (b.ri < R.pts.length - 2 && R.len[b.ri + 1] < b.s) b.ri++;
    const i = b.ri;
    const p = R.pts[i];
    const q = R.pts[i + 1];
    const seg = R.len[i + 1] - R.len[i] || 1;
    const tx = (q[0] - p[0]) / seg;
    const ty = (q[1] - p[1]) / seg;
    b.rs = Math.max(280, b.rs + PB_G * ty * dt * 0.6);
    b.s += b.rs * dt;
    if (b.s >= R.total) {
      const e = R.pts[R.pts.length - 1];
      b.x = e[0];
      b.y = e[1];
      b.vx = tx * Math.min(b.rs, 420);
      b.vy = Math.max(160, ty * Math.min(b.rs, 420));
      b.mode = 'free';
      this.rampDone();
      return;
    }
    const u = clamp((b.s - R.len[i]) / seg, 0, 1);
    const f = Math.max(0, 1 - b.s / 70);
    b.x = p[0] + (q[0] - p[0]) * u + b.ox * f;
    b.y = p[1] + (q[1] - p[1]) * u + b.oy * f;
  }

  stepSaucer(b, dt) {
    b.t += dt;
    b.x += (PB_SAUCER[0] - b.x) * Math.min(1, dt * 14);
    b.y += (PB_SAUCER[1] - b.y) * Math.min(1, dt * 14);
    if (b.t > 1.1) {
      b.mode = 'free';
      b.vx = 150 + Math.random() * 60;
      b.vy = -330;
      this.saucerCool = 0.7;
      this.sparks(b.x, b.y, '#ff9b3d', 12, 240);
    }
  }

  /* ----- scoring events ----- */

  slingHit(w, b, imp) {
    if (imp < 110 || this.tilted) return;
    // kick away from the rubber
    const dx = w.bx - w.ax;
    const dy = w.by - w.ay;
    const l = Math.hypot(dx, dy);
    let nx = -dy / l;
    let ny = dx / l;
    if (nx * (b.x - w.ax) + ny * (b.y - w.ay) < 0) {
      nx = -nx;
      ny = -ny;
    }
    const vn = b.vx * nx + b.vy * ny;
    if (vn < 620) {
      b.vx += (620 - vn) * nx;
      b.vy += (620 - vn) * ny;
    }
    this.slingFlash[w.side] = 1;
    this.add(250, b.x, b.y - 18, '#ffd23f');
    this.sparks(b.x - nx * PB_R, b.y - ny * PB_R, '#ffe66b', 7, 200);
    this.missionAdd('slings');
  }

  dropHit(i) {
    this.drops[i] = 0;
    this.add(2500, PB_DROP_X + 26, PB_DROPS[i], '#ffe14d');
    this.bonus += 1000;
    this.sparks(PB_DROP_X + 4, PB_DROPS[i], '#ffe14d', 10, 200);
    this.skillOn = false;
    if (!this.drops.some(Boolean)) {
      this.add(20000);
      this.say(t('pinball.m.ducks'), '+' + nf(20000));
      this.missionAdd('drops');
      this.dropResetT = 1.4;
    }
  }

  targetHit(i) {
    this.targetFlash[i] = 1;
    this.skillOn = false;
    if (this.targets[i]) {
      this.add(500, PB_TARGET_X - 24, PB_TARGETS[i]);
      return;
    }
    this.targets[i] = 1;
    this.bonus += 1000;
    this.add(1500, PB_TARGET_X - 24, PB_TARGETS[i], '#ff6b6b');
    if (this.targets.every(Boolean)) {
      this.add(15000);
      this.say(t('pinball.m.bells'), '+' + nf(15000));
      this.missionAdd('targets');
      this.targetResetT = 1.2;
    }
  }

  laneHit(i) {
    if (this.skillOn) {
      this.skillOn = false;
      if (i === this.skillLane) {
        this.add(30000, PB_LANES[i], 110, '#33e1ff');
        this.say(t('pinball.m.skill'), '+' + nf(30000));
      }
    }
    if (this.lanes[i]) {
      this.add(300, PB_LANES[i], 110);
      return;
    }
    this.lanes[i] = 1;
    this.bonus += 500;
    this.add(1000, PB_LANES[i], 110, '#ffd23f');
    if (this.lanes.every(Boolean)) {
      this.lanes = [0, 0, 0];
      const k = PB_MULTS.indexOf(this.mult);
      this.mult = PB_MULTS[Math.min(PB_MULTS.length - 1, k + 1)];
      this.add(10000);
      this.say(t('pinball.m.stars'), t('pinball.mult', { n: this.mult }));
      this.missionAdd('lanes');
    }
  }

  inlane(x) {
    this.bonus += 500;
    this.add(500, x, 530);
  }

  outlane(x) {
    this.add(5000, x, 530, '#ff6b6b');
  }

  spin(v) {
    this.spinW = Math.min(60, this.spinW + v / 40);
    this.skillOn = false;
  }

  combo() {
    const c = this.time - this.lastShot < 4;
    this.lastShot = this.time;
    if (c) this.comboT = 2;
    return c;
  }

  rampDone() {
    const c = this.combo();
    const pts = c ? 30000 : 15000;
    this.add(pts, 70, 470, '#33e1ff');
    this.bonus += 3000;
    this.say(c ? t('pinball.m.combo') : t('pinball.m.ramp'), '+' + nf(pts), 1.4);
    this.sparks(61, 482, '#33e1ff', 14, 260);
    this.missionAdd('ramp');
  }

  orbitDone() {
    const c = this.combo();
    const pts = c ? 20000 : 10000;
    this.add(pts, 300, 230, '#7dff6a');
    this.bonus += 3000;
    this.say(c ? t('pinball.m.combo') : t('pinball.m.orbit'), '+' + nf(pts), 1.4);
    this.missionAdd('orbit');
  }

  saucerHit() {
    this.skillOn = false;
    this.add(7500, PB_SAUCER[0], PB_SAUCER[1] - 24, '#ff9b3d');
    this.bonus += 2000;
    this.sparks(PB_SAUCER[0], PB_SAUCER[1], '#ff9b3d', 14, 220);
    if (this.extraLit && !this.tilted) {
      this.extraLit = false;
      this.extra++;
      this.say(t('pinball.m.extra'), '', 2.2);
      this.confetti(PB_SAUCER[0], PB_SAUCER[1], 40);
    } else {
      this.say(t('pinball.m.hat'), '+' + nf(7500), 1.2);
    }
    this.missionAdd('saucer');
  }

  sparks(x, y, col, n, sp) {
    for (let i = 0; i < n && this.parts.length < 360; i++) {
      const a = Math.random() * Math.PI * 2;
      const v = sp * (0.35 + Math.random() * 0.8);
      this.parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 300, t: 0, life: 0.3 + Math.random() * 0.35, col, s: 1.6 + Math.random() * 1.6 });
    }
  }

  confetti(x, y, n) {
    const cols = ['#ff4fa3', '#33e1ff', '#ffd23f', '#7dff6a', '#c77dff'];
    for (let i = 0; i < n && this.parts.length < 360; i++) {
      const a = Math.random() * Math.PI * 2;
      const v = 120 + Math.random() * 320;
      this.parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 120, g: 420, t: 0, life: 0.8 + Math.random() * 0.7, col: cols[i % cols.length], s: 2.4 + Math.random() * 2 });
    }
  }

  /* ----- lights ----- */

  makeInserts() {
    const I = [];
    const blink = (hz) => Math.sin(this.time * Math.PI * 2 * hz) > 0;
    const ms = (k) => this.state === 'play' && this.mission.k === k && blink(1.6);
    PB_LANES.forEach((x, i) => I.push({ x, y: 84, r: 6.5, col: '#ffd23f', on: () => this.lanes[i] || (this.skillOn && this.skillLane === i && blink(4)) || ms('lanes') }));
    PB_DROPS.forEach((y, i) => I.push({ x: 114, y, r: 6, col: '#ffe14d', shape: 'arrow', rot: Math.PI, on: () => !this.drops[i] || ms('drops') }));
    PB_TARGETS.forEach((y, i) => I.push({ x: 326, y, r: 5, col: '#ff5a6e', on: () => this.targets[i] || ms('targets') }));
    I.push({ x: 293, y: 404, r: 11, col: '#33e1ff', shape: 'arrow', rot: -Math.PI / 2, on: () => ms('ramp') || (this.comboT > 0 && blink(6)) });
    I.push({ x: 72, y: 458, r: 11, col: '#7dff6a', shape: 'arrow', rot: -Math.PI * 0.62, on: () => ms('orbit') || (this.comboT > 0 && blink(6)) });
    I.push({ x: 36, y: 296, r: 5, col: '#7dff6a', on: () => ms('spinner') || this.spinW > 4 });
    I.push({ x: PB_SAUCER[0], y: PB_SAUCER[1], r: 16, col: '#ff9b3d', shape: 'ring', on: () => (this.extraLit && blink(3)) || ms('saucer') });
    I.push({ x: PB_SAUCER[0], y: PB_SAUCER[1] + 27, r: 7, w: 40, col: '#ff9b3d', shape: 'pill', label: 'EXTRA', on: () => this.extraLit });
    [2, 3, 5].forEach((m, i) => I.push({ x: 152 + i * 32, y: i === 1 ? 540 : 532, r: 9, col: '#c77dff', label: m + '×', on: () => this.mult >= m }));
    I.push({ x: 184, y: 570, r: 9, col: '#ff4fa3', label: '+1', on: () => this.extra > 0 });
    I.push({ x: 184, y: 598, r: 6.5, w: 40, col: '#33e1ff', shape: 'pill', label: 'SAVE', on: () => this.saveT > 0 && (this.saveT > 2 || blink(5)) });
    for (let i = 0; i < PB_RANKS; i++) {
      const a = -Math.PI / 2 + (i * Math.PI * 2) / PB_RANKS;
      const col = ['#ff4fa3', '#ff9b3d', '#ffd23f', '#7dff6a', '#33e1ff', '#5b8cff', '#c77dff', '#ff4fa3', '#ff9b3d', '#ffd23f'][i];
      I.push({ x: PB_WHEEL[0] + Math.cos(a) * PB_WHEEL[2], y: PB_WHEEL[1] + Math.sin(a) * PB_WHEEL[2], r: 7, col, shape: 'gondola', on: () => this.rank > i || (this.rank === i && this.state === 'play' && blink(1)) });
    }
    return I;
  }

  /* ----- drawing ----- */

  glow(col) {
    if (!this.glows[col]) {
      const c = document.createElement('canvas');
      c.width = c.height = 64;
      const g = c.getContext('2d');
      const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      gr.addColorStop(0, col);
      gr.addColorStop(0.25, col + 'aa');
      gr.addColorStop(1, col + '00');
      g.fillStyle = gr;
      g.fillRect(0, 0, 64, 64);
      this.glows[col] = c;
    }
    return this.glows[col];
  }

  layer(w, h) {
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.ceil(w * this.scale));
    c.height = Math.max(1, Math.ceil(h * this.scale));
    const g = c.getContext('2d');
    g.setTransform(this.scale, 0, 0, this.scale, 0, 0);
    return { c, g };
  }

  renderLayers() {
    this.tableLayer = this.renderTable();
    this.rampLayer = this.renderRamp();
    this.panelLayer = this.renderPanelBack();
    const s = this.scale;
    const dw = PB_DMD_C * PB_DMD_P;
    const dh = PB_DMD_R * PB_DMD_P;
    const base = this.layer(dw, dh);
    base.g.fillStyle = '#07030f';
    base.g.fillRect(0, 0, dw, dh);
    base.g.fillStyle = 'rgba(120,60,190,0.22)';
    for (let y = 0; y < PB_DMD_R; y++) {
      for (let x = 0; x < PB_DMD_C; x++) base.g.fillRect(x * PB_DMD_P + PB_DMD_P * 0.2, y * PB_DMD_P + PB_DMD_P * 0.2, PB_DMD_P * 0.6, PB_DMD_P * 0.6);
    }
    this.dmdBase = base.c;
    this.dmdOut = this.layer(dw, dh);
    this.dmdLit = this.layer(dw, dh);
    this.dmdKey = '';
    this.dmdScale = s;
  }

  shellPath(g) {
    g.beginPath();
    g.moveTo(16, 720);
    g.lineTo(16, 160);
    g.ellipse(200, 160, 184, 142, 0, Math.PI, Math.PI * 2);
    g.lineTo(384, 720);
    g.closePath();
  }

  renderTable() {
    const { c, g } = this.layer(PB_W, PB_H);
    // cabinet
    const cab = g.createLinearGradient(0, 0, PB_W, 0);
    cab.addColorStop(0, '#1b0b33');
    cab.addColorStop(0.5, '#2a0f4a');
    cab.addColorStop(1, '#1b0b33');
    g.fillStyle = cab;
    g.fillRect(0, 0, PB_W, PB_H);
    // playfield
    g.save();
    this.shellPath(g);
    g.clip();
    const bg = g.createLinearGradient(0, 0, 0, PB_H);
    bg.addColorStop(0, '#2a0a5e');
    bg.addColorStop(0.45, '#180a45');
    bg.addColorStop(1, '#0b0d33');
    g.fillStyle = bg;
    g.fillRect(0, 0, PB_W, PB_H);
    // circus-tent rays from the top
    g.save();
    g.translate(184, -60);
    for (let i = 0; i < 18; i++) {
      g.rotate(Math.PI / 18);
      g.fillStyle = i % 2 ? 'rgba(255,79,163,0.07)' : 'rgba(51,225,255,0.05)';
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(900, -40);
      g.lineTo(900, 40);
      g.closePath();
      g.fill();
    }
    g.restore();
    // spotlights
    for (const [x, y, r, col] of [[90, 200, 160, 'rgba(255,79,163,0.18)'], [300, 120, 150, 'rgba(51,225,255,0.16)'], [184, 450, 190, 'rgba(199,125,255,0.16)'], [184, 690, 140, 'rgba(255,155,61,0.12)']]) {
      const sp = g.createRadialGradient(x, y, 0, x, y, r);
      sp.addColorStop(0, col);
      sp.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = sp;
      g.fillRect(x - r, y - r, r * 2, r * 2);
    }
    // stars
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 90; i++) {
      const x = 20 + rnd() * 330;
      const y = 20 + rnd() * 640;
      g.fillStyle = `rgba(255,255,255,${(0.15 + rnd() * 0.45).toFixed(2)})`;
      g.beginPath();
      g.arc(x, y, 0.5 + rnd() * 1.1, 0, Math.PI * 2);
      g.fill();
    }
    // the ferris wheel painted under the rank lights
    const [wx, wy, wr] = PB_WHEEL;
    g.strokeStyle = 'rgba(199,125,255,0.45)';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(wx - 46, wy + wr + 46);
    g.lineTo(wx, wy);
    g.lineTo(wx + 46, wy + wr + 46);
    g.stroke();
    g.lineWidth = 1.5;
    for (let i = 0; i < 20; i++) {
      const a = (i * Math.PI) / 10;
      g.strokeStyle = i % 2 ? 'rgba(255,79,163,0.35)' : 'rgba(51,225,255,0.35)';
      g.beginPath();
      g.moveTo(wx, wy);
      g.lineTo(wx + Math.cos(a) * wr, wy + Math.sin(a) * wr);
      g.stroke();
    }
    g.lineWidth = 3;
    g.strokeStyle = 'rgba(255,79,163,0.6)';
    g.beginPath();
    g.arc(wx, wy, wr, 0, Math.PI * 2);
    g.stroke();
    g.strokeStyle = 'rgba(51,225,255,0.4)';
    g.lineWidth = 1.5;
    g.beginPath();
    g.arc(wx, wy, wr - 10, 0, Math.PI * 2);
    g.stroke();
    g.fillStyle = '#2a0f4a';
    g.strokeStyle = 'rgba(255,210,63,0.8)';
    g.lineWidth = 2;
    g.beginPath();
    g.arc(wx, wy, 15, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    // shooter lane
    g.fillStyle = 'rgba(5,3,15,0.55)';
    g.fillRect(PB_LANE_X, 240, 32, 480);
    for (let y = 300; y < 660; y += 34) {
      g.strokeStyle = 'rgba(51,225,255,0.3)';
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(360, y + 6);
      g.lineTo(368, y);
      g.lineTo(376, y + 6);
      g.stroke();
    }
    // aprons and drain
    const apron = (pts) => {
      const ag = g.createLinearGradient(0, 600, 0, 720);
      ag.addColorStop(0, '#3a1a66');
      ag.addColorStop(1, '#170a33');
      g.fillStyle = ag;
      g.beginPath();
      pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
      g.closePath();
      g.fill();
      g.strokeStyle = 'rgba(255,79,163,0.55)';
      g.lineWidth = 1.5;
      g.stroke();
    };
    apron([[50, 596], [104, 628], [146, 676], [146, 720], [50, 720]]);
    apron(pbMirror([[50, 596], [104, 628], [146, 676], [146, 720], [50, 720]]));
    const dr = g.createRadialGradient(184, 730, 4, 184, 730, 60);
    dr.addColorStop(0, '#000');
    dr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = dr;
    g.fillRect(120, 670, 128, 60);
    // saucer: a magic top hat seen from above
    const [sx, sy] = PB_SAUCER;
    g.fillStyle = '#12051f';
    g.beginPath();
    g.ellipse(sx, sy, 14, 13, 0, 0, Math.PI * 2);
    g.fill();
    const hr = g.createRadialGradient(sx - 3, sy - 3, 1, sx, sy, 11);
    hr.addColorStop(0, '#3b1863');
    hr.addColorStop(1, '#000');
    g.fillStyle = hr;
    g.beginPath();
    g.arc(sx, sy, 10.5, 0, Math.PI * 2);
    g.fill();
    // unlit inserts
    for (const ins of this.inserts) this.drawInsert(g, ins, false);
    g.restore();

    // sling plastics
    for (const side of [0, 1]) {
      const tri = [[76, 494], [76, 566], [108, 585]];
      const [A, B, C] = side ? pbMirror(tri) : tri;
      const pg = g.createLinearGradient(A[0], A[1], C[0], C[1]);
      pg.addColorStop(0, '#ffd23f');
      pg.addColorStop(1, '#ff4fa3');
      g.fillStyle = pg;
      g.beginPath();
      g.moveTo(A[0], A[1]);
      g.lineTo(B[0], B[1]);
      g.lineTo(C[0], C[1]);
      g.closePath();
      g.fill();
      g.fillStyle = 'rgba(255,255,255,0.35)';
      g.beginPath();
      g.moveTo(A[0] + (side ? -3 : 3), A[1] + 12);
      g.lineTo(B[0] + (side ? -3 : 3), B[1] - 8);
      g.lineTo(B[0] + (side ? -9 : 9), B[1] - 10);
      g.closePath();
      g.fill();
    }
    // walls as neon tubes
    g.lineCap = 'round';
    g.lineJoin = 'round';
    for (const sh of this.shapes) {
      g.beginPath();
      if (sh.kind === 'rail' && sh.pts.length > 10) {
        g.moveTo(16, 720);
        g.lineTo(16, 160);
        g.ellipse(200, 160, 184, 142, 0, Math.PI, Math.PI * 2);
        g.lineTo(384, 720);
      } else {
        sh.pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
      }
      if (sh.kind === 'rail') {
        g.strokeStyle = '#5c4b82';
        g.lineWidth = sh.r * 2 + 2;
        g.stroke();
        g.shadowColor = '#33e1ff';
        g.shadowBlur = 10;
        g.strokeStyle = '#9ff3ff';
        g.lineWidth = 2;
        g.stroke();
        g.shadowBlur = 0;
      } else if (sh.kind === 'post') {
        g.strokeStyle = '#d8dcf0';
        g.lineWidth = 7;
        g.stroke();
        g.strokeStyle = '#ffffff';
        g.lineWidth = 2;
        g.stroke();
      } else if (sh.kind === 'flap') {
        g.strokeStyle = '#ffd23f';
        g.lineWidth = 4;
        g.shadowColor = '#ffd23f';
        g.shadowBlur = 8;
        g.stroke();
        g.shadowBlur = 0;
      } else if (sh.kind === 'sling') {
        g.strokeStyle = '#ffffff';
        g.lineWidth = 5;
        g.stroke();
      } else {
        g.strokeStyle = '#ff4fa3';
        g.lineWidth = sh.r * 2;
        g.shadowColor = '#ff4fa3';
        g.shadowBlur = 12;
        g.stroke();
        g.shadowBlur = 0;
        g.strokeStyle = '#ffd1ec';
        g.lineWidth = 1.6;
        g.stroke();
      }
    }
    // ramp mouth
    g.fillStyle = 'rgba(51,225,255,0.14)';
    g.beginPath();
    g.moveTo(262, 378);
    g.lineTo(272, 356);
    g.lineTo(272, 308);
    g.lineTo(314, 289);
    g.lineTo(314, 356);
    g.lineTo(324, 378);
    g.closePath();
    g.fill();
    g.strokeStyle = 'rgba(51,225,255,0.65)';
    g.lineWidth = 1.5;
    for (let y = 318; y < 378; y += 12) {
      g.beginPath();
      g.moveTo(275, y);
      g.lineTo(311, y);
      g.stroke();
    }
    g.strokeStyle = '#33e1ff';
    g.lineWidth = 2.5;
    g.beginPath();
    g.moveTo(262, 378);
    g.lineTo(324, 378);
    g.stroke();
    // the block between ramp and shooter lane: a ticket booth
    g.fillStyle = '#3a1a66';
    g.beginPath();
    g.moveTo(316, 290);
    g.lineTo(350, 262);
    g.lineTo(350, 401);
    g.lineTo(332, 396);
    g.lineTo(316, 351);
    g.closePath();
    g.fill();
    g.fillStyle = '#ffd23f';
    g.font = `900 13px ${this.font}`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('★', 333, 326);
    // plunger housing
    g.fillStyle = '#120722';
    g.fillRect(PB_LANE_X + 3, 700, 28, 20);
    return c;
  }

  renderRamp() {
    const { c, g } = this.layer(PB_W, PB_H);
    const P = this.ramp.pts;
    const off = (d) =>
      P.map((p, i) => {
        const a = P[Math.max(0, i - 1)];
        const b = P[Math.min(P.length - 1, i + 1)];
        const dx = b[0] - a[0];
        const dy = b[1] - a[1];
        const l = Math.hypot(dx, dy) || 1;
        return [p[0] - (dy / l) * d, p[1] + (dx / l) * d];
      });
    const path = (pts) => {
      g.beginPath();
      pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
    };
    g.lineCap = 'round';
    g.lineJoin = 'round';
    // shadow on the playfield
    g.save();
    g.translate(5, 7);
    path(P);
    g.strokeStyle = 'rgba(0,0,0,0.25)';
    g.lineWidth = 28;
    g.stroke();
    g.restore();
    path(P);
    g.strokeStyle = 'rgba(140,230,255,0.16)';
    g.lineWidth = 26;
    g.stroke();
    // cross ties
    g.strokeStyle = 'rgba(200,245,255,0.35)';
    g.lineWidth = 1.5;
    const L = off(-13);
    const R = off(13);
    for (let i = 0; i < P.length; i += 4) {
      g.beginPath();
      g.moveTo(L[i][0], L[i][1]);
      g.lineTo(R[i][0], R[i][1]);
      g.stroke();
    }
    for (const [pts, col] of [[L, '#33e1ff'], [R, '#ff4fa3']]) {
      path(pts);
      g.shadowColor = col;
      g.shadowBlur = 10;
      g.strokeStyle = col;
      g.lineWidth = 3;
      g.stroke();
      g.shadowBlur = 0;
      g.strokeStyle = '#fff';
      g.lineWidth = 1;
      g.stroke();
    }
    return c;
  }

  renderPanelBack() {
    const L = this.lay;
    const { c, g } = this.layer(L.pw, L.ph);
    const bg = g.createLinearGradient(0, 0, 0, L.ph);
    bg.addColorStop(0, '#1d0a3a');
    bg.addColorStop(1, '#0a0820');
    g.fillStyle = bg;
    roundRect(g, 1, 1, L.pw - 2, L.ph - 2, 12);
    g.fill();
    const bd = g.createLinearGradient(0, 0, L.pw, L.ph);
    bd.addColorStop(0, '#ff4fa3');
    bd.addColorStop(1, '#33e1ff');
    g.strokeStyle = bd;
    g.lineWidth = 2;
    g.shadowColor = '#ff4fa3';
    g.shadowBlur = 8;
    roundRect(g, 1.5, 1.5, L.pw - 3, L.ph - 3, 12);
    g.stroke();
    g.shadowBlur = 0;
    const d = this.dmdRect();
    g.fillStyle = '#000';
    roundRect(g, d.x - L.px - 4, d.y - L.py - 4, d.w + 8, d.h + 8, 6);
    g.fill();
    g.strokeStyle = 'rgba(255,255,255,0.18)';
    g.lineWidth = 1;
    g.stroke();
    if (L.wide) {
      // neon sign with the game's name
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      const words = t('pinball.name').split(/\s+/);
      const lines = words.length > 1 ? [words.slice(0, Math.ceil(words.length / 2)).join(' '), words.slice(Math.ceil(words.length / 2)).join(' ')] : words;
      lines.forEach((s, i) => {
        let fs = 24;
        g.font = `900 ${fs}px ${this.font}`;
        while (g.measureText(s).width > L.pw - 24 && fs > 10) g.font = `900 ${--fs}px ${this.font}`;
        const y = lines.length > 1 ? 30 + i * 28 : 44;
        g.shadowColor = i ? '#33e1ff' : '#ff4fa3';
        g.shadowBlur = 14;
        g.fillStyle = i ? '#bff6ff' : '#ffd1ec';
        g.fillText(s, L.pw / 2, y);
        g.shadowBlur = 0;
      });
    }
    return c;
  }

  dmdRect() {
    const L = this.lay;
    const w = PB_DMD_C * PB_DMD_P;
    const h = PB_DMD_R * PB_DMD_P;
    return L.wide ? { x: L.px + (L.pw - w) / 2, y: 92, w, h } : { x: L.px + 10, y: L.py + (L.ph - h) / 2, w, h };
  }

  dmdLines() {
    const up = (s) => String(s).toLocaleUpperCase(LOCALES[LANG] || 'en-US');
    const blink = Math.sin(this.time * Math.PI * 2 * 1.4) > -0.3;
    const B = (txt) => ({ t: txt, y: 12, h: 19 });
    const top = (txt) => ({ t: txt, y: 1, h: 10 });
    const bot = (txt) => ({ t: txt, y: 33, h: 10 });
    if (this.state === 'menu') {
      if (Math.floor(this.time / 3.5) % 2 && this.top.length) {
        return [top(up(t('pinball.top'))), B(nf(this.top[0].s)), bot(up(t('pinball.r' + clamp(this.top[0].r | 0, 0, 9))))];
      }
      return [top(up(t('pinball.name'))), B(nf(this.best)), bot(blink ? up(t('pinball.press')) : '')];
    }
    const m = this.msg;
    if (m) {
      const on = m.t > 90 || m.d - m.t < 0.6 || blink;
      const head = up(m.a);
      const sub = { t: m.b ? up(m.b) : nf(this.score), y: 33, h: 10 };
      if (!on) return [sub];
      if (this.dmdFits(head, 17)) return [{ t: head, y: 6, h: 19 }, sub];
      const words = head.replace(/-(?=\S)/g, '- ').split(/\s+/);
      const cut = Math.max(1, Math.ceil(words.length / 2));
      const part = (a) => a.join(' ').replace(/- /g, '-');
      return [{ t: part(words.slice(0, cut)), y: 2, h: 13 }, { t: part(words.slice(cut)), y: 17, h: 13 }, sub];
    }
    const ballTxt = up(t('pinball.ball', { n: this.ballNo }));
    const mtxt = up(t('pinball.mn.' + this.mission.k)) + ' ' + this.mission.prog + '/' + this.mission.need;
    return [
      { t: ballTxt, y: 1, h: 10, al: 'l' },
      { t: this.mult > 1 ? '×' + this.mult : '', y: 1, h: 10, al: 'r' },
      B(nf(this.score)),
      bot(this.ballOnPlunger() && this.ball.inLane && blink ? up(t('pinball.launch')) : mtxt),
    ];
  }

  dmdFits(txt, h) {
    if (!this.dmdSg) {
      this.dmdSrc = document.createElement('canvas');
      this.dmdSrc.width = PB_DMD_C;
      this.dmdSrc.height = PB_DMD_R;
      this.dmdSg = this.dmdSrc.getContext('2d', { willReadFrequently: true });
    }
    this.dmdSg.font = `800 ${h}px ${this.font}`;
    return this.dmdSg.measureText(txt).width <= PB_DMD_C - 3;
  }

  renderDmd() {
    const lines = this.dmdLines();
    const key = lines.map((l) => l.t + '|' + l.y + '|' + l.h + '|' + (l.al || '')).join('~');
    if (key === this.dmdKey && this.dmdScale === this.scale) return;
    this.dmdKey = key;
    this.dmdScale = this.scale;
    this.dmdFits('', 10);
    const sg = this.dmdSg;
    sg.clearRect(0, 0, PB_DMD_C, PB_DMD_R);
    sg.fillStyle = '#fff';
    sg.textBaseline = 'top';
    for (const l of lines) {
      if (!l.t) continue;
      let h = l.h;
      sg.font = `800 ${h}px ${this.font}`;
      let w = sg.measureText(l.t).width;
      while (w > PB_DMD_C - 3 && h > 8) {
        h--;
        sg.font = `800 ${h}px ${this.font}`;
        w = sg.measureText(l.t).width;
      }
      const y = l.y + Math.round((l.h - h) / 2);
      if (w > PB_DMD_C - 3) {
        sg.save();
        sg.translate(1.5, y);
        sg.scale((PB_DMD_C - 3) / w, 1);
        sg.fillText(l.t, 0, 0);
        sg.restore();
      } else {
        const x = l.al === 'l' ? 2 : l.al === 'r' ? PB_DMD_C - 2 - w : (PB_DMD_C - w) / 2;
        sg.fillText(l.t, Math.round(x), y);
      }
    }
    const data = sg.getImageData(0, 0, PB_DMD_C, PB_DMD_R).data;
    const lit = this.dmdLit.g;
    const dw = PB_DMD_C * PB_DMD_P;
    const dh = PB_DMD_R * PB_DMD_P;
    lit.clearRect(0, 0, dw, dh);
    for (let y = 0; y < PB_DMD_R; y++) {
      const u = y / (PB_DMD_R - 1);
      const r = Math.round(80 + 175 * Math.min(1, u * 1.6));
      const gch = Math.round(240 - 170 * Math.min(1, u * 1.4) + (u > 0.75 ? (u - 0.75) * 400 : 0));
      const bch = Math.round(255 - 60 * u);
      lit.fillStyle = `rgb(${r},${gch},${bch})`;
      lit.beginPath();
      let any = false;
      for (let x = 0; x < PB_DMD_C; x++) {
        if (data[(y * PB_DMD_C + x) * 4 + 3] < 100) continue;
        const cx = (x + 0.5) * PB_DMD_P;
        const cy = (y + 0.5) * PB_DMD_P;
        lit.moveTo(cx + PB_DMD_P * 0.46, cy);
        lit.arc(cx, cy, PB_DMD_P * 0.46, 0, Math.PI * 2);
        any = true;
      }
      if (any) lit.fill();
    }
    const o = this.dmdOut.g;
    o.save();
    o.setTransform(1, 0, 0, 1, 0, 0);
    o.clearRect(0, 0, this.dmdOut.c.width, this.dmdOut.c.height);
    o.drawImage(this.dmdBase, 0, 0);
    o.globalCompositeOperation = 'lighter';
    o.filter = `blur(${Math.max(1, this.scale * 1.6).toFixed(1)}px)`;
    o.globalAlpha = 0.85;
    o.drawImage(this.dmdLit.c, 0, 0);
    o.filter = 'none';
    o.globalAlpha = 1;
    o.drawImage(this.dmdLit.c, 0, 0);
    o.restore();
  }

  drawInsert(g, s, lit) {
    if (lit) {
      g.globalCompositeOperation = 'lighter';
      const r = (s.w ? s.w * 0.6 : s.r) * 3;
      g.drawImage(this.glow(s.col), s.x - r, s.y - r, r * 2, r * 2);
      g.globalCompositeOperation = 'source-over';
    }
    g.save();
    g.translate(s.x, s.y);
    if (s.rot) g.rotate(s.rot);
    const r = s.r;
    g.beginPath();
    if (s.shape === 'arrow') {
      g.moveTo(r, 0);
      g.lineTo(-r * 0.7, -r * 0.8);
      g.lineTo(-r * 0.3, 0);
      g.lineTo(-r * 0.7, r * 0.8);
      g.closePath();
    } else if (s.shape === 'pill') {
      roundRect(g, -s.w / 2, -r, s.w, r * 2, r);
    } else if (s.shape === 'gondola') {
      roundRect(g, -r, -r * 0.7, r * 2, r * 1.5, r * 0.5);
    } else {
      g.arc(0, 0, r, 0, Math.PI * 2);
    }
    if (s.shape === 'ring') {
      g.lineWidth = 3.5;
      g.strokeStyle = lit ? '#fff3d6' : s.col + '55';
      g.stroke();
      if (lit) {
        g.lineWidth = 1.5;
        g.strokeStyle = s.col;
        g.stroke();
      }
    } else {
      if (lit) {
        const gr = g.createRadialGradient(-r * 0.3, -r * 0.3, 0, 0, 0, Math.max(r, s.w ? s.w / 2 : 0));
        gr.addColorStop(0, '#ffffff');
        gr.addColorStop(0.45, s.col);
        gr.addColorStop(1, s.col);
        g.fillStyle = gr;
      } else {
        g.fillStyle = s.col + '30';
      }
      g.fill();
      g.lineWidth = 1;
      g.strokeStyle = lit ? '#ffffff' : s.col + '70';
      g.stroke();
    }
    if (s.label) {
      if (s.rot) g.rotate(-s.rot);
      g.fillStyle = lit ? '#2a0838' : s.col + '90';
      g.font = `900 ${s.shape === 'pill' ? 8 : 8.5}px ${this.font}`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(s.label, 0, 0.5);
    }
    g.restore();
  }

  draw() {
    const g = this.g;
    const L = this.lay;
    const s = this.scale;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, this.canvas.width, this.canvas.height);
    if (!this.tableLayer) return;
    // table
    g.setTransform(s, 0, 0, s, (L.tx + this.shakeX) * s, L.ty * s);
    g.drawImage(this.tableLayer, 0, 0, PB_W, PB_H);
    const attract = this.state === 'menu' || this.state === 'over';
    const dark = this.tilted;
    const flash = this.flashT > 0 && Math.sin(this.flashT * 30) > 0;
    for (let i = 0; i < this.inserts.length; i++) {
      const ins = this.inserts[i];
      let on;
      if (attract) on = Math.sin(this.time * 4 - i * 0.55) > 0.35;
      else on = !dark && (flash || ins.on());
      if (on) this.drawInsert(g, ins, true);
    }
    this.drawTargets(g);
    this.drawSpinner(g);
    this.drawBumpers(g);
    this.drawSlings(g);
    const b = this.ball;
    if (b && b.mode !== 'ramp') this.drawBall(g, b, 1);
    for (const f of this.flips) this.drawFlipper(g, f);
    this.drawPlunger(g);
    g.drawImage(this.rampLayer, 0, 0, PB_W, PB_H);
    if (b && b.mode === 'ramp') this.drawBall(g, b, 1.18);
    this.drawParts(g);
    if (this.tilted) {
      g.save();
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = `900 64px ${this.font}`;
      g.globalAlpha = 0.6 + 0.4 * Math.sin(this.time * 8);
      g.shadowColor = '#ff3b3b';
      g.shadowBlur = 20;
      g.fillStyle = '#ff6b6b';
      g.fillText(t('pinball.m.tilt').toLocaleUpperCase(), 184, 300);
      g.restore();
    }
    // side display
    g.setTransform(s, 0, 0, s, L.px * s, L.py * s);
    g.drawImage(this.panelLayer, 0, 0, L.pw, L.ph);
    this.drawPanel(g);
    this.renderDmd();
    const d = this.dmdRect();
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.drawImage(this.dmdOut.c, Math.round(d.x * s), Math.round(d.y * s));
  }

  drawBumpers(g) {
    for (let i = 0; i < 3; i++) {
      const [x, y] = PB_BUMPERS[i];
      const col = PB_BUMPER_COL[i];
      const f = this.tilted ? 0 : this.bumpFlash[i];
      const idle = this.state === 'menu' || this.state === 'over' ? 0.5 + 0.5 * Math.sin(this.time * 3 + i * 2) : 0.35;
      g.globalCompositeOperation = 'lighter';
      const gr = 34 + f * 22;
      g.globalAlpha = Math.min(1, idle * 0.6 + f);
      g.drawImage(this.glow(col), x - gr, y - gr, gr * 2, gr * 2);
      g.globalAlpha = 1;
      g.globalCompositeOperation = 'source-over';
      // skirt
      g.fillStyle = 'rgba(0,0,0,0.35)';
      g.beginPath();
      g.arc(x + 3, y + 4, PB_BUMPER_R, 0, Math.PI * 2);
      g.fill();
      const sk = g.createRadialGradient(x - 6, y - 6, 2, x, y, PB_BUMPER_R);
      sk.addColorStop(0, '#ffffff');
      sk.addColorStop(0.35, col);
      sk.addColorStop(1, '#2a0838');
      g.fillStyle = sk;
      g.beginPath();
      g.arc(x, y, PB_BUMPER_R, 0, Math.PI * 2);
      g.fill();
      // light ring
      g.strokeStyle = f > 0.1 ? '#ffffff' : col;
      g.lineWidth = 2.5;
      g.beginPath();
      g.arc(x, y, PB_BUMPER_R - 4, 0, Math.PI * 2);
      g.stroke();
      // cap
      const cr = 11 - f * 1.5;
      const cap = g.createRadialGradient(x - 3, y - 4, 1, x, y, cr);
      cap.addColorStop(0, '#ffffff');
      cap.addColorStop(0.6, f > 0.1 ? '#fff6c8' : '#f3e9ff');
      cap.addColorStop(1, col);
      g.fillStyle = cap;
      g.beginPath();
      g.arc(x, y, cr, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = col;
      g.save();
      g.translate(x, y);
      g.rotate(this.time * 0.8 + i);
      g.beginPath();
      for (let k = 0; k < 10; k++) {
        const rr = k % 2 ? 2.6 : 6;
        const a = (k * Math.PI) / 5;
        g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
      }
      g.closePath();
      g.fill();
      g.restore();
    }
  }

  drawSlings(g) {
    for (let i = 0; i < 2; i++) {
      const f = this.slingFlash[i];
      if (f <= 0) continue;
      const tri = [[76, 494], [108, 585]];
      const [A, C] = i ? pbMirror(tri) : tri;
      g.save();
      g.globalCompositeOperation = 'lighter';
      g.globalAlpha = f;
      g.strokeStyle = '#ffe66b';
      g.lineWidth = 7;
      g.lineCap = 'round';
      g.shadowColor = '#ffd23f';
      g.shadowBlur = 16;
      g.beginPath();
      g.moveTo(A[0], A[1]);
      g.lineTo(C[0], C[1]);
      g.stroke();
      g.restore();
    }
  }

  drawTargets(g) {
    // ducks of the shooting gallery
    for (let i = 0; i < 3; i++) {
      const y = PB_DROPS[i];
      const x = PB_DROP_X;
      if (!this.drops[i]) {
        g.fillStyle = '#05020b';
        g.fillRect(x - 4, y - 11, 8, 22);
        continue;
      }
      g.fillStyle = 'rgba(0,0,0,0.35)';
      g.fillRect(x - 2, y - 9, 9, 22);
      const dg = g.createLinearGradient(x - 5, 0, x + 5, 0);
      dg.addColorStop(0, '#d9a400');
      dg.addColorStop(0.5, '#ffe14d');
      dg.addColorStop(1, '#fff3a8');
      g.fillStyle = dg;
      roundRect(g, x - 5, y - 12, 10, 24, 4);
      g.fill();
      g.fillStyle = '#ff8a1f';
      g.beginPath();
      g.moveTo(x + 5, y - 6);
      g.lineTo(x + 10, y - 3);
      g.lineTo(x + 5, y);
      g.closePath();
      g.fill();
      g.fillStyle = '#1a0630';
      g.beginPath();
      g.arc(x + 1, y - 7, 1.6, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#e0a800';
      g.beginPath();
      g.ellipse(x - 0.5, y + 5, 3.5, 4.5, 0, 0, Math.PI * 2);
      g.fill();
    }
    // bells
    for (let i = 0; i < 3; i++) {
      const y = PB_TARGETS[i];
      const x = PB_TARGET_X;
      const on = this.targets[i] && !this.tilted;
      const f = this.targetFlash[i];
      if (on || f > 0) {
        g.globalCompositeOperation = 'lighter';
        g.globalAlpha = Math.min(1, 0.5 + f);
        g.drawImage(this.glow('#ff5a6e'), x - 22, y - 22, 44, 44);
        g.globalAlpha = 1;
        g.globalCompositeOperation = 'source-over';
      }
      const tg = g.createLinearGradient(x - 4, 0, x + 4, 0);
      tg.addColorStop(0, on ? '#ffffff' : '#ff9aa8');
      tg.addColorStop(1, on ? '#ff5a6e' : '#b0203a');
      g.fillStyle = tg;
      roundRect(g, x - 4, y - 11, 8, 22, 3);
      g.fill();
      g.strokeStyle = '#ffd23f';
      g.lineWidth = 1;
      g.stroke();
    }
  }

  drawSpinner(g) {
    const h = 1.2 + 4.5 * Math.abs(Math.sin(this.spinA));
    g.fillStyle = '#0d0620';
    g.fillRect(17, 328, 38, 4);
    const sg = g.createLinearGradient(0, 330 - h, 0, 330 + h);
    sg.addColorStop(0, '#ffffff');
    sg.addColorStop(0.5, '#9ff3ff');
    sg.addColorStop(1, '#3a7fa0');
    g.fillStyle = sg;
    g.fillRect(19, 330 - h, 34, h * 2);
    g.fillStyle = '#ff4fa3';
    g.fillRect(19, 329.2, 34, 1.6);
  }

  drawFlipper(g, f) {
    const L = PB_FLIP.len;
    const r0 = PB_FLIP.r0;
    const r1 = PB_FLIP.r1;
    g.save();
    g.translate(f.px, f.py);
    g.rotate(f.a);
    if (f === this.flips[1]) g.scale(1, -1);
    const shape = () => {
      g.beginPath();
      g.arc(0, 0, r0, Math.PI / 2, -Math.PI / 2);
      g.lineTo(L, -r1);
      g.arc(L, 0, r1, -Math.PI / 2, Math.PI / 2);
      g.closePath();
    };
    g.save();
    g.translate(3, 4);
    shape();
    g.fillStyle = 'rgba(0,0,0,0.35)';
    g.fill();
    g.restore();
    shape();
    const fg = g.createLinearGradient(0, -r0, 0, r0);
    fg.addColorStop(0, '#ffffff');
    fg.addColorStop(0.5, '#ffe3f4');
    fg.addColorStop(1, '#ff9fd2');
    g.fillStyle = fg;
    g.fill();
    g.lineWidth = 3;
    g.strokeStyle = this.tilted ? '#6b5a80' : '#ff2f95';
    g.shadowColor = '#ff2f95';
    g.shadowBlur = this.tilted ? 0 : 10;
    g.stroke();
    g.shadowBlur = 0;
    g.fillStyle = '#cfd6ef';
    g.beginPath();
    g.arc(0, 0, 3.5, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  drawPlunger(g) {
    const pull = this.pull || this.plRet * 0.4;
    const y = PB_PLUNGE_Y + pull * 26;
    g.fillStyle = '#ffd23f';
    g.fillRect(358, y, 20, 5);
    g.strokeStyle = '#b8bfd8';
    g.lineWidth = 2;
    g.beginPath();
    const coils = 6;
    const top = y + 5;
    const len = 720 - top;
    for (let i = 0; i <= coils * 2; i++) {
      const yy = top + (len * i) / (coils * 2);
      g.lineTo(i % 2 ? 376 : 360, yy);
    }
    g.stroke();
    if (this.pull > 0) {
      g.globalCompositeOperation = 'lighter';
      g.globalAlpha = this.pull;
      g.drawImage(this.glow('#ff4fa3'), 344, y - 30, 48, 60);
      g.globalAlpha = 1;
      g.globalCompositeOperation = 'source-over';
    }
  }

  drawBall(g, b, k) {
    const r = PB_R * k;
    if (b.trail && b.trail.length > 4 && Math.hypot(b.vx, b.vy) > 700) {
      g.globalCompositeOperation = 'lighter';
      const n = b.trail.length / 2;
      for (let i = 0; i < n; i++) {
        g.globalAlpha = ((i + 1) / n) * 0.22;
        g.fillStyle = '#7fe9ff';
        g.beginPath();
        g.arc(b.trail[i * 2], b.trail[i * 2 + 1], r * (0.5 + (0.5 * i) / n), 0, Math.PI * 2);
        g.fill();
      }
      g.globalAlpha = 1;
      g.globalCompositeOperation = 'source-over';
    }
    g.fillStyle = 'rgba(0,0,0,0.35)';
    g.beginPath();
    g.arc(b.x + 3 * k, b.y + 4 * k, r, 0, Math.PI * 2);
    g.fill();
    const bg = g.createRadialGradient(b.x - r * 0.35, b.y - r * 0.4, r * 0.1, b.x, b.y, r);
    bg.addColorStop(0, '#ffffff');
    bg.addColorStop(0.3, '#e4e9f7');
    bg.addColorStop(0.75, '#8a93b5');
    bg.addColorStop(1, '#2b2f4a');
    g.fillStyle = bg;
    g.beginPath();
    g.arc(b.x, b.y, r, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = 'rgba(255,79,163,0.55)';
    g.lineWidth = 1.5;
    g.beginPath();
    g.arc(b.x, b.y, r * 0.78, Math.PI * 0.15, Math.PI * 0.85);
    g.stroke();
  }

  drawParts(g) {
    g.globalCompositeOperation = 'lighter';
    for (const p of this.parts) {
      g.globalAlpha = Math.max(0, 1 - p.t / p.life);
      g.fillStyle = p.col;
      g.fillRect(p.x - p.s / 2, p.y - p.s / 2, p.s, p.s);
    }
    g.globalAlpha = 1;
    g.globalCompositeOperation = 'source-over';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = `800 12px ${this.font}`;
    for (const p of this.pops) {
      g.globalAlpha = Math.max(0, 1 - p.t / 0.9);
      g.fillStyle = 'rgba(0,0,0,0.6)';
      g.fillText(p.text, p.x + 1, p.y + 1);
      g.fillStyle = p.col;
      g.fillText(p.text, p.x, p.y);
    }
    g.globalAlpha = 1;
  }

  drawPanel(g) {
    const L = this.lay;
    const font = (w, px) => `${w} ${px}px ${this.font}`;
    const play = this.state === 'play' || this.state === 'drain';
    const ballsLeft = play ? PB_BALLS - this.ballNo + (this.ball || this.state === 'drain' ? 1 : 0) + this.extra : PB_BALLS;
    const balls = (x, y, r) => {
      for (let i = 0; i < Math.max(PB_BALLS, ballsLeft); i++) {
        const on = i < ballsLeft;
        const bx = x + i * (r * 2 + 5);
        const bg = g.createRadialGradient(bx - r * 0.35, y - r * 0.4, 0.5, bx, y, r);
        bg.addColorStop(0, on ? '#ffffff' : '#4a3a66');
        bg.addColorStop(1, on ? '#7d88b0' : '#22163a');
        g.fillStyle = bg;
        g.beginPath();
        g.arc(bx, y, r, 0, Math.PI * 2);
        g.fill();
      }
    };
    const stars = (x, y, sz, n) => {
      g.font = font(900, sz);
      g.textAlign = 'left';
      for (let i = 0; i < PB_RANKS; i++) {
        g.fillStyle = i <= n ? '#ffd23f' : 'rgba(255,255,255,0.15)';
        g.fillText('★', x + i * (sz * 0.95), y);
      }
    };
    const bar = (x, y, w, h, u, col) => {
      g.fillStyle = 'rgba(255,255,255,0.12)';
      roundRect(g, x, y, w, h, h / 2);
      g.fill();
      if (u > 0) {
        const bg = g.createLinearGradient(x, 0, x + w, 0);
        bg.addColorStop(0, col);
        bg.addColorStop(1, '#33e1ff');
        g.fillStyle = bg;
        roundRect(g, x, y, Math.max(h, w * u), h, h / 2);
        g.fill();
      }
    };
    const wrapText = (txt, maxW) => {
      const out = [];
      let line = '';
      for (const w of txt.split(/\s+/)) {
        const tryL = line ? line + ' ' + w : w;
        if (g.measureText(tryL).width > maxW && line) {
          out.push(line);
          line = w;
        } else {
          line = tryL;
        }
      }
      if (line) out.push(line);
      return out;
    };
    const ms = this.mission;
    const label = (txt, x, y, col) => {
      g.font = font(800, 10);
      g.fillStyle = col || '#ff8fcf';
      g.fillText(txt.toLocaleUpperCase(LOCALES[LANG] || 'en-US'), x, y);
    };
    g.textBaseline = 'middle';
    g.textAlign = 'left';
    if (L.wide) {
      const x = 14;
      const w = L.pw - 28;
      let y = 186;
      label(t('pinball.balls'), x, y);
      balls(x + 8, y + 18, 7);
      y += 46;
      label(t('pinball.rank'), x, y);
      g.font = font(800, 14);
      g.fillStyle = '#fff';
      g.fillText(t('pinball.r' + this.rank), x, y + 18);
      stars(x, y + 38, 16, this.state === 'menu' ? -1 : this.rank);
      y += 62;
      label(t('pinball.mission'), x, y);
      g.font = font(700, 13);
      g.fillStyle = '#e9e4ff';
      const lines = wrapText(t('pinball.ms.' + ms.k), w);
      lines.slice(0, 3).forEach((s, i) => g.fillText(s, x, y + 18 + i * 16));
      y += 20 + Math.min(3, lines.length) * 16;
      bar(x, y, w - 46, 7, ms.prog / ms.need, '#ff4fa3');
      g.font = font(800, 12);
      g.fillStyle = '#bff6ff';
      g.textAlign = 'right';
      g.fillText(ms.prog + ' / ' + ms.need, x + w, y + 4);
      g.textAlign = 'left';
      y += 28;
      // status chips
      const chips = [];
      if (play && this.mult > 1) chips.push([t('pinball.mult', { n: this.mult }), '#c77dff']);
      if (play && this.extra > 0) chips.push([t('pinball.m.again'), '#ff4fa3']);
      if (play && this.extraLit) chips.push([t('pinball.m.extraLit'), '#ff9b3d']);
      if (this.saveT > 0 && play) chips.push([t('pinball.saveOn'), '#33e1ff']);
      g.font = font(800, 11);
      for (const [txt, col] of chips.slice(0, 4)) {
        const tw = Math.min(w, g.measureText(txt).width + 16);
        g.fillStyle = col + '33';
        roundRect(g, x, y - 9, tw, 18, 9);
        g.fill();
        g.strokeStyle = col;
        g.lineWidth = 1;
        g.stroke();
        g.fillStyle = '#fff';
        g.fillText(txt, x + 8, y + 0.5, w - 16);
        y += 24;
      }
      y = Math.max(y, 470);
      label(t('pinball.tiltLabel'), x, y);
      for (let i = 0; i < 3; i++) {
        const on = this.tilted || this.tiltMeter > i + 0.05;
        g.fillStyle = on ? (i === 2 || this.tilted ? '#ff3b5c' : '#ffd23f') : 'rgba(255,255,255,0.12)';
        roundRect(g, x + i * 26, y + 12, 22, 7, 3.5);
        g.fill();
      }
      y += 38;
      label(t('pinball.bestLabel'), x, y);
      g.font = font(800, 15);
      g.fillStyle = '#ffd23f';
      g.fillText(nf(Math.max(this.best, this.score)), x, y + 18);
      y += 44;
      g.font = font(500, 10.5);
      g.fillStyle = 'rgba(233,228,255,0.6)';
      for (const k of ['left', 'right', 'plunge', 'nudge']) {
        for (const s of wrapText(t('pinball.ctl.' + k), w)) {
          if (y > L.ph - 10) break;
          g.fillText(s, x, y);
          y += 14;
        }
      }
    } else {
      const d = this.dmdRect();
      const x = d.w + 24;
      const w = L.pw - x - 10;
      g.font = font(900, 13);
      g.fillStyle = '#ffd1ec';
      const rk = t('pinball.r' + this.rank);
      g.fillText(t('pinball.name'), x, 12, w * 0.55);
      g.font = font(800, 11);
      g.fillStyle = '#fff';
      g.textAlign = 'right';
      g.fillText(rk, x + w, 12, w * 0.43);
      g.textAlign = 'left';
      balls(x + 6, 29, 5.5);
      for (let i = 0; i < 3; i++) {
        const on = this.tilted || this.tiltMeter > i + 0.05;
        g.fillStyle = on ? (i === 2 || this.tilted ? '#ff3b5c' : '#ffd23f') : 'rgba(255,255,255,0.12)';
        roundRect(g, x + w - 50 + i * 18, 27, 14, 5, 2.5);
        g.fill();
      }
      g.font = font(700, 10.5);
      g.fillStyle = '#e9e4ff';
      const lines = wrapText(t('pinball.ms.' + ms.k), w);
      lines.slice(0, 2).forEach((s, i) => g.fillText(s, x, 45 + i * 13, w));
      bar(x, 66, w - 40, 6, ms.prog / ms.need, '#ff4fa3');
      g.textAlign = 'right';
      g.font = font(800, 11);
      g.fillStyle = '#bff6ff';
      g.fillText(ms.prog + '/' + ms.need, x + w, 69);
      g.textAlign = 'left';
      const tags = [];
      if (!play) tags.length = 0;
      else if (this.mult > 1) tags.push('×' + this.mult);
      if (play && this.extra) tags.push('+1');
      if (play && this.extraLit) tags.push('EXTRA');
      if (this.saveT > 0 && play) tags.push('SAVE');
      if (tags.length) {
        g.font = font(800, 10);
        g.fillStyle = '#c77dff';
        g.fillText(tags.join(' · '), x, 86, w);
      }
    }
  }
}

const PIN_I18N = {
  en: {
    'pinball.name': 'Neon Carnival',
    'pinball.desc': 'A classic pinball table at a night carnival: flippers, plunger, pop bumpers, a roller-coaster ramp and a ferris-wheel loop. Finish missions, climb the ranks and chase the high score.',
    'pinball.hint': 'Flippers: Z or ←, / or → · plunger: hold Space or ↓ · shake: ↑ · Esc — back to games',
    'pinball.play': 'Play', 'pinball.again': 'Play again', 'pinball.over': 'Game over', 'pinball.newBest': 'New best!',
    'pinball.best': 'Best: {n}', 'pinball.bestLabel': 'Best', 'pinball.top': 'High scores', 'pinball.noTop': 'No games yet — be the first!',
    'pinball.ball': 'Ball {n}', 'pinball.balls': 'Balls', 'pinball.rank': 'Rank', 'pinball.rankIs': 'Rank: {r}', 'pinball.mission': 'Mission',
    'pinball.press': 'Press Space', 'pinball.launch': 'Pull the plunger', 'pinball.resume': 'Press Space or tap to continue',
    'pinball.mult': 'Bonus ×{n}', 'pinball.saveOn': 'Ball save', 'pinball.tiltLabel': 'Tilt',
    'pinball.ctl.left': 'Z or ← — left flipper', 'pinball.ctl.right': '/ or → — right flipper', 'pinball.ctl.plunge': 'Hold Space or ↓, let go — plunger',
    'pinball.ctl.nudge': '↑ or N — shake the table (not too often!)', 'pinball.ctl.touch': 'Touch: left or right half — flippers, display — shake',
    'pinball.m.save': 'Ball saved', 'pinball.m.extra': 'Extra ball', 'pinball.m.extraLit': 'Extra ball is lit', 'pinball.m.again': 'Shoot again',
    'pinball.m.tilt': 'Tilt', 'pinball.m.danger': 'Careful!', 'pinball.m.skill': 'Skill shot', 'pinball.m.combo': 'Combo', 'pinball.m.bonus': 'Bonus',
    'pinball.m.mission': 'Mission complete', 'pinball.m.ramp': 'Roller coaster', 'pinball.m.orbit': 'Ferris loop', 'pinball.m.ducks': 'All ducks down',
    'pinball.m.bells': 'All bells ring', 'pinball.m.stars': 'Lucky stars', 'pinball.m.hat': 'Magic hat',
    'pinball.ms.bumpers': 'Hit the pop bumpers', 'pinball.ms.ramp': 'Ride the roller-coaster ramp', 'pinball.ms.orbit': 'Loop round the ferris wheel (left lane)',
    'pinball.ms.drops': 'Knock down all three ducks', 'pinball.ms.lanes': 'Light all three star lanes at the top', 'pinball.ms.targets': 'Ring all three bells on the right',
    'pinball.ms.saucer': 'Sink the ball in the magic hat', 'pinball.ms.spinner': 'Turn the spinner in the left lane', 'pinball.ms.slings': 'Hit the slingshots above the flippers',
    'pinball.mn.bumpers': 'Bumpers', 'pinball.mn.ramp': 'Coaster', 'pinball.mn.orbit': 'Loops', 'pinball.mn.drops': 'Ducks', 'pinball.mn.lanes': 'Stars',
    'pinball.mn.targets': 'Bells', 'pinball.mn.saucer': 'Magic hat', 'pinball.mn.spinner': 'Spinner', 'pinball.mn.slings': 'Slings',
    'pinball.r0': 'Visitor', 'pinball.r1': 'Ticket holder', 'pinball.r2': 'Balloon seller', 'pinball.r3': 'Juggler', 'pinball.r4': 'Clown',
    'pinball.r5': 'Acrobat', 'pinball.r6': 'Fire-eater', 'pinball.r7': 'Magician', 'pinball.r8': 'Lion tamer', 'pinball.r9': 'Ringmaster',
  },
  ru: {
    'pinball.name': 'Неоновый луна-парк',
    'pinball.desc': 'Классический пинбол в ночном луна-парке: флипперы, пружина, бамперы, горка-аттракцион и петля вокруг колеса обозрения. Выполняй задания, расти в звании и бей рекорды.',
    'pinball.hint': 'Флипперы: Z или ←, / или → · пружина: держи пробел или ↓ · толчок: ↑ · Esc — к списку игр',
    'pinball.play': 'Играть', 'pinball.again': 'Ещё раз', 'pinball.over': 'Игра окончена', 'pinball.newBest': 'Новый рекорд!',
    'pinball.best': 'Рекорд: {n}', 'pinball.bestLabel': 'Рекорд', 'pinball.top': 'Таблица рекордов', 'pinball.noTop': 'Пока никто не играл — будь первым!',
    'pinball.ball': 'Шар {n}', 'pinball.balls': 'Шары', 'pinball.rank': 'Звание', 'pinball.rankIs': 'Звание: {r}', 'pinball.mission': 'Задание',
    'pinball.press': 'Нажми пробел', 'pinball.launch': 'Оттяни пружину', 'pinball.resume': 'Нажми пробел или коснись экрана',
    'pinball.mult': 'Бонус ×{n}', 'pinball.saveOn': 'Шар застрахован', 'pinball.tiltLabel': 'Тряска',
    'pinball.ctl.left': 'Z или ← — левый флиппер', 'pinball.ctl.right': '/ или → — правый флиппер', 'pinball.ctl.plunge': 'Держи пробел или ↓ и отпусти — пружина',
    'pinball.ctl.nudge': '↑ или N — толкнуть стол (не слишком часто!)', 'pinball.ctl.touch': 'Касание: левая или правая половина — флипперы, табло — толчок',
    'pinball.m.save': 'Шар спасён', 'pinball.m.extra': 'Лишний шар', 'pinball.m.extraLit': 'Лишний шар горит', 'pinball.m.again': 'Ещё шар',
    'pinball.m.tilt': 'Тилт', 'pinball.m.danger': 'Осторожно!', 'pinball.m.skill': 'Меткий запуск', 'pinball.m.combo': 'Комбо', 'pinball.m.bonus': 'Бонус',
    'pinball.m.mission': 'Задание выполнено', 'pinball.m.ramp': 'Американская горка', 'pinball.m.orbit': 'Петля колеса', 'pinball.m.ducks': 'Все утки сбиты',
    'pinball.m.bells': 'Все колокола звенят', 'pinball.m.stars': 'Счастливые звёзды', 'pinball.m.hat': 'Волшебная шляпа',
    'pinball.ms.bumpers': 'Отбей шар от бамперов', 'pinball.ms.ramp': 'Прокати шар по горке', 'pinball.ms.orbit': 'Проведи шар петлёй вокруг колеса (левый жёлоб)',
    'pinball.ms.drops': 'Сбей всех трёх уток', 'pinball.ms.lanes': 'Зажги все три звезды наверху', 'pinball.ms.targets': 'Позвони во все три колокола справа',
    'pinball.ms.saucer': 'Загони шар в волшебную шляпу', 'pinball.ms.spinner': 'Раскрути вертушку в левом жёлобе', 'pinball.ms.slings': 'Попади в рогатки над флипперами',
    'pinball.mn.bumpers': 'Бамперы', 'pinball.mn.ramp': 'Горка', 'pinball.mn.orbit': 'Петли', 'pinball.mn.drops': 'Утки', 'pinball.mn.lanes': 'Звёзды',
    'pinball.mn.targets': 'Колокола', 'pinball.mn.saucer': 'Шляпа', 'pinball.mn.spinner': 'Вертушка', 'pinball.mn.slings': 'Рогатки',
    'pinball.r0': 'Гость', 'pinball.r1': 'С билетиком', 'pinball.r2': 'Продавец шариков', 'pinball.r3': 'Жонглёр', 'pinball.r4': 'Клоун',
    'pinball.r5': 'Акробат', 'pinball.r6': 'Глотатель огня', 'pinball.r7': 'Фокусник', 'pinball.r8': 'Укротитель львов', 'pinball.r9': 'Шпрехшталмейстер',
  },
  uk: {
    'pinball.name': 'Неоновий луна-парк',
    'pinball.desc': 'Класичний пінбол у нічному луна-парку: фліпери, пружина, бампери, гірка-атракціон і петля довкола оглядового колеса. Виконуй завдання, зростай у званні й бий рекорди.',
    'pinball.hint': 'Фліпери: Z або ←, / або → · пружина: тримай пробіл або ↓ · поштовх: ↑ · Esc — до списку ігор',
    'pinball.play': 'Грати', 'pinball.again': 'Ще раз', 'pinball.over': 'Гру закінчено', 'pinball.newBest': 'Новий рекорд!',
    'pinball.best': 'Рекорд: {n}', 'pinball.bestLabel': 'Рекорд', 'pinball.top': 'Таблиця рекордів', 'pinball.noTop': 'Ще ніхто не грав — будь першим!',
    'pinball.ball': 'Куля {n}', 'pinball.balls': 'Кулі', 'pinball.rank': 'Звання', 'pinball.rankIs': 'Звання: {r}', 'pinball.mission': 'Завдання',
    'pinball.press': 'Натисни пробіл', 'pinball.launch': 'Відтягни пружину', 'pinball.resume': 'Натисни пробіл або торкнися екрана',
    'pinball.mult': 'Бонус ×{n}', 'pinball.saveOn': 'Кулю застраховано', 'pinball.tiltLabel': 'Трусіння',
    'pinball.ctl.left': 'Z або ← — лівий фліпер', 'pinball.ctl.right': '/ або → — правий фліпер', 'pinball.ctl.plunge': 'Тримай пробіл або ↓ і відпусти — пружина',
    'pinball.ctl.nudge': '↑ або N — штовхнути стіл (не надто часто!)', 'pinball.ctl.touch': 'Дотик: ліва чи права половина — фліпери, табло — поштовх',
    'pinball.m.save': 'Кулю врятовано', 'pinball.m.extra': 'Зайва куля', 'pinball.m.extraLit': 'Зайва куля горить', 'pinball.m.again': 'Ще куля',
    'pinball.m.tilt': 'Тілт', 'pinball.m.danger': 'Обережно!', 'pinball.m.skill': 'Влучний запуск', 'pinball.m.combo': 'Комбо', 'pinball.m.bonus': 'Бонус',
    'pinball.m.mission': 'Завдання виконано', 'pinball.m.ramp': 'Американська гірка', 'pinball.m.orbit': 'Петля колеса', 'pinball.m.ducks': 'Усі качки збиті',
    'pinball.m.bells': 'Усі дзвони дзвенять', 'pinball.m.stars': 'Щасливі зірки', 'pinball.m.hat': 'Чарівний капелюх',
    'pinball.ms.bumpers': 'Відбий кулю від бамперів', 'pinball.ms.ramp': 'Прокоти кулю гіркою', 'pinball.ms.orbit': 'Проведи кулю петлею довкола колеса (лівий жолоб)',
    'pinball.ms.drops': 'Збий усіх трьох качок', 'pinball.ms.lanes': 'Запали всі три зірки нагорі', 'pinball.ms.targets': 'Подзвони в усі три дзвони праворуч',
    'pinball.ms.saucer': 'Заведи кулю в чарівний капелюх', 'pinball.ms.spinner': 'Розкрути вертушку в лівому жолобі', 'pinball.ms.slings': 'Влуч у рогатки над фліперами',
    'pinball.mn.bumpers': 'Бампери', 'pinball.mn.ramp': 'Гірка', 'pinball.mn.orbit': 'Петлі', 'pinball.mn.drops': 'Качки', 'pinball.mn.lanes': 'Зірки',
    'pinball.mn.targets': 'Дзвони', 'pinball.mn.saucer': 'Капелюх', 'pinball.mn.spinner': 'Вертушка', 'pinball.mn.slings': 'Рогатки',
    'pinball.r0': 'Гість', 'pinball.r1': 'З квитком', 'pinball.r2': 'Продавець кульок', 'pinball.r3': 'Жонглер', 'pinball.r4': 'Клоун',
    'pinball.r5': 'Акробат', 'pinball.r6': 'Ковтач вогню', 'pinball.r7': 'Фокусник', 'pinball.r8': 'Приборкувач левів', 'pinball.r9': 'Розпорядник манежу',
  },
  de: {
    'pinball.name': 'Neon-Rummel',
    'pinball.desc': 'Ein klassischer Flipper auf dem nächtlichen Rummel: Flipperfinger, Federstange, Pop-Bumper, eine Achterbahn-Rampe und ein Looping ums Riesenrad. Erfülle Missionen, steig im Rang auf und jag den Highscore.',
    'pinball.hint': 'Flipper: Z oder ←, / oder → · Federstange: Leertaste oder ↓ halten · rütteln: ↑ · Esc — zurück zu den Spielen',
    'pinball.play': 'Spielen', 'pinball.again': 'Noch mal', 'pinball.over': 'Spiel vorbei', 'pinball.newBest': 'Neuer Rekord!',
    'pinball.best': 'Rekord: {n}', 'pinball.bestLabel': 'Rekord', 'pinball.top': 'Bestenliste', 'pinball.noTop': 'Noch keine Spiele — sei die Nummer eins!',
    'pinball.ball': 'Kugel {n}', 'pinball.balls': 'Kugeln', 'pinball.rank': 'Rang', 'pinball.rankIs': 'Rang: {r}', 'pinball.mission': 'Mission',
    'pinball.press': 'Leertaste drücken', 'pinball.launch': 'Feder spannen', 'pinball.resume': 'Leertaste drücken oder tippen',
    'pinball.mult': 'Bonus ×{n}', 'pinball.saveOn': 'Ball-Save', 'pinball.tiltLabel': 'Tilt',
    'pinball.ctl.left': 'Z oder ← — linker Flipper', 'pinball.ctl.right': '/ oder → — rechter Flipper', 'pinball.ctl.plunge': 'Leertaste oder ↓ halten, loslassen — Federstange',
    'pinball.ctl.nudge': '↑ oder N — Tisch rütteln (nicht zu oft!)', 'pinball.ctl.touch': 'Touch: linke oder rechte Hälfte — Flipper, Anzeige — rütteln',
    'pinball.m.save': 'Kugel gerettet', 'pinball.m.extra': 'Extrakugel', 'pinball.m.extraLit': 'Extrakugel leuchtet', 'pinball.m.again': 'Noch eine Kugel',
    'pinball.m.tilt': 'Tilt', 'pinball.m.danger': 'Vorsicht!', 'pinball.m.skill': 'Skill-Shot', 'pinball.m.combo': 'Kombo', 'pinball.m.bonus': 'Bonus',
    'pinball.m.mission': 'Mission erfüllt', 'pinball.m.ramp': 'Achterbahn', 'pinball.m.orbit': 'Riesenrad-Looping', 'pinball.m.ducks': 'Alle Enten getroffen',
    'pinball.m.bells': 'Alle Glocken läuten', 'pinball.m.stars': 'Glückssterne', 'pinball.m.hat': 'Zauberhut',
    'pinball.ms.bumpers': 'Triff die Pop-Bumper', 'pinball.ms.ramp': 'Fahr die Achterbahn-Rampe hoch', 'pinball.ms.orbit': 'Schick die Kugel ums Riesenrad (linke Bahn)',
    'pinball.ms.drops': 'Wirf alle drei Enten um', 'pinball.ms.lanes': 'Lass alle drei Sterne oben leuchten', 'pinball.ms.targets': 'Läute alle drei Glocken rechts',
    'pinball.ms.saucer': 'Versenk die Kugel im Zauberhut', 'pinball.ms.spinner': 'Dreh den Spinner in der linken Bahn', 'pinball.ms.slings': 'Triff die Schleudern über den Flippern',
    'pinball.mn.bumpers': 'Bumper', 'pinball.mn.ramp': 'Achterbahn', 'pinball.mn.orbit': 'Loopings', 'pinball.mn.drops': 'Enten', 'pinball.mn.lanes': 'Sterne',
    'pinball.mn.targets': 'Glocken', 'pinball.mn.saucer': 'Zauberhut', 'pinball.mn.spinner': 'Spinner', 'pinball.mn.slings': 'Schleudern',
    'pinball.r0': 'Besucher', 'pinball.r1': 'Ticketinhaber', 'pinball.r2': 'Ballonverkäufer', 'pinball.r3': 'Jongleur', 'pinball.r4': 'Clown',
    'pinball.r5': 'Akrobat', 'pinball.r6': 'Feuerschlucker', 'pinball.r7': 'Zauberer', 'pinball.r8': 'Löwenbändiger', 'pinball.r9': 'Zirkusdirektor',
  },
  fr: {
    'pinball.name': 'Fête foraine néon',
    'pinball.desc': 'Un flipper classique dans une fête foraine nocturne : batteurs, lanceur, bumpers, une rampe montagnes russes et une boucle autour de la grande roue. Remplis des missions, monte en grade et vise le record.',
    'pinball.hint': 'Batteurs : Z ou ←, / ou → · lanceur : maintenir Espace ou ↓ · secouer : ↑ · Échap — retour aux jeux',
    'pinball.play': 'Jouer', 'pinball.again': 'Rejouer', 'pinball.over': 'Partie terminée', 'pinball.newBest': 'Nouveau record !',
    'pinball.best': 'Record : {n}', 'pinball.bestLabel': 'Record', 'pinball.top': 'Meilleurs scores', 'pinball.noTop': 'Aucune partie pour l’instant — à toi !',
    'pinball.ball': 'Bille {n}', 'pinball.balls': 'Billes', 'pinball.rank': 'Grade', 'pinball.rankIs': 'Grade : {r}', 'pinball.mission': 'Mission',
    'pinball.press': 'Appuie sur Espace', 'pinball.launch': 'Tire le lanceur', 'pinball.resume': 'Appuie sur Espace ou touche l’écran',
    'pinball.mult': 'Bonus ×{n}', 'pinball.saveOn': 'Bille sauvée', 'pinball.tiltLabel': 'Tilt',
    'pinball.ctl.left': 'Z ou ← — batteur gauche', 'pinball.ctl.right': '/ ou → — batteur droit', 'pinball.ctl.plunge': 'Maintiens Espace ou ↓, relâche — lanceur',
    'pinball.ctl.nudge': '↑ ou N — secouer la table (pas trop souvent !)', 'pinball.ctl.touch': 'Tactile : moitié gauche ou droite — batteurs, écran — secouer',
    'pinball.m.save': 'Bille sauvée', 'pinball.m.extra': 'Bille en plus', 'pinball.m.extraLit': 'Bille en plus allumée', 'pinball.m.again': 'Encore une bille',
    'pinball.m.tilt': 'Tilt', 'pinball.m.danger': 'Attention !', 'pinball.m.skill': 'Tir d’adresse', 'pinball.m.combo': 'Combo', 'pinball.m.bonus': 'Bonus',
    'pinball.m.mission': 'Mission réussie', 'pinball.m.ramp': 'Montagnes russes', 'pinball.m.orbit': 'Boucle de la roue', 'pinball.m.ducks': 'Tous les canards tombés',
    'pinball.m.bells': 'Toutes les cloches sonnent', 'pinball.m.stars': 'Étoiles porte-bonheur', 'pinball.m.hat': 'Chapeau magique',
    'pinball.ms.bumpers': 'Touche les bumpers', 'pinball.ms.ramp': 'Monte la rampe des montagnes russes', 'pinball.ms.orbit': 'Fais le tour de la grande roue (couloir gauche)',
    'pinball.ms.drops': 'Fais tomber les trois canards', 'pinball.ms.lanes': 'Allume les trois étoiles du haut', 'pinball.ms.targets': 'Fais sonner les trois cloches à droite',
    'pinball.ms.saucer': 'Envoie la bille dans le chapeau magique', 'pinball.ms.spinner': 'Fais tourner le spinner du couloir gauche', 'pinball.ms.slings': 'Touche les lance-pierres au-dessus des batteurs',
    'pinball.mn.bumpers': 'Bumpers', 'pinball.mn.ramp': 'Rampe', 'pinball.mn.orbit': 'Boucles', 'pinball.mn.drops': 'Canards', 'pinball.mn.lanes': 'Étoiles',
    'pinball.mn.targets': 'Cloches', 'pinball.mn.saucer': 'Chapeau', 'pinball.mn.spinner': 'Spinner', 'pinball.mn.slings': 'Lance-pierres',
    'pinball.r0': 'Visiteur', 'pinball.r1': 'Ticket en main', 'pinball.r2': 'Marchand de ballons', 'pinball.r3': 'Jongleur', 'pinball.r4': 'Clown',
    'pinball.r5': 'Acrobate', 'pinball.r6': 'Cracheur de feu', 'pinball.r7': 'Magicien', 'pinball.r8': 'Dompteur de lions', 'pinball.r9': 'Monsieur Loyal',
  },
  es: {
    'pinball.name': 'Feria de neón',
    'pinball.desc': 'Un pinball clásico en una feria nocturna: flippers, lanzador, bumpers, una rampa de montaña rusa y un rizo alrededor de la noria. Cumple misiones, sube de rango y bate el récord.',
    'pinball.hint': 'Flippers: Z o ←, / o → · lanzador: mantén Espacio o ↓ · sacudir: ↑ · Esc — volver a los juegos',
    'pinball.play': 'Jugar', 'pinball.again': 'Otra vez', 'pinball.over': 'Fin de la partida', 'pinball.newBest': '¡Nuevo récord!',
    'pinball.best': 'Récord: {n}', 'pinball.bestLabel': 'Récord', 'pinball.top': 'Mejores puntuaciones', 'pinball.noTop': 'Aún no hay partidas: ¡sé el primero!',
    'pinball.ball': 'Bola {n}', 'pinball.balls': 'Bolas', 'pinball.rank': 'Rango', 'pinball.rankIs': 'Rango: {r}', 'pinball.mission': 'Misión',
    'pinball.press': 'Pulsa Espacio', 'pinball.launch': 'Tira del lanzador', 'pinball.resume': 'Pulsa Espacio o toca la pantalla',
    'pinball.mult': 'Bonus ×{n}', 'pinball.saveOn': 'Bola salvada', 'pinball.tiltLabel': 'Tilt',
    'pinball.ctl.left': 'Z o ← — flipper izquierdo', 'pinball.ctl.right': '/ o → — flipper derecho', 'pinball.ctl.plunge': 'Mantén Espacio o ↓ y suelta — lanzador',
    'pinball.ctl.nudge': '↑ o N — sacudir la mesa (¡no muy a menudo!)', 'pinball.ctl.touch': 'Táctil: mitad izquierda o derecha — flippers, marcador — sacudir',
    'pinball.m.save': 'Bola salvada', 'pinball.m.extra': 'Bola extra', 'pinball.m.extraLit': 'Bola extra encendida', 'pinball.m.again': 'Otra bola',
    'pinball.m.tilt': 'Tilt', 'pinball.m.danger': '¡Cuidado!', 'pinball.m.skill': 'Tiro certero', 'pinball.m.combo': 'Combo', 'pinball.m.bonus': 'Bonus',
    'pinball.m.mission': 'Misión cumplida', 'pinball.m.ramp': 'Montaña rusa', 'pinball.m.orbit': 'Rizo de la noria', 'pinball.m.ducks': 'Todos los patos abajo',
    'pinball.m.bells': 'Suenan todas las campanas', 'pinball.m.stars': 'Estrellas de la suerte', 'pinball.m.hat': 'Sombrero mágico',
    'pinball.ms.bumpers': 'Golpea los bumpers', 'pinball.ms.ramp': 'Sube la rampa de la montaña rusa', 'pinball.ms.orbit': 'Da la vuelta a la noria (carril izquierdo)',
    'pinball.ms.drops': 'Derriba los tres patos', 'pinball.ms.lanes': 'Enciende las tres estrellas de arriba', 'pinball.ms.targets': 'Haz sonar las tres campanas de la derecha',
    'pinball.ms.saucer': 'Mete la bola en el sombrero mágico', 'pinball.ms.spinner': 'Haz girar el spinner del carril izquierdo', 'pinball.ms.slings': 'Golpea los tirachinas sobre los flippers',
    'pinball.mn.bumpers': 'Bumpers', 'pinball.mn.ramp': 'Rampa', 'pinball.mn.orbit': 'Rizos', 'pinball.mn.drops': 'Patos', 'pinball.mn.lanes': 'Estrellas',
    'pinball.mn.targets': 'Campanas', 'pinball.mn.saucer': 'Sombrero', 'pinball.mn.spinner': 'Spinner', 'pinball.mn.slings': 'Tirachinas',
    'pinball.r0': 'Visitante', 'pinball.r1': 'Con entrada', 'pinball.r2': 'Globero', 'pinball.r3': 'Malabarista', 'pinball.r4': 'Payaso',
    'pinball.r5': 'Acróbata', 'pinball.r6': 'Tragafuegos', 'pinball.r7': 'Mago', 'pinball.r8': 'Domador de leones', 'pinball.r9': 'Maestro de pista',
  },
};
for (const l in PIN_I18N) Object.assign(I18N[l], PIN_I18N[l]);
