/* DawnUI — the Author page's shooting stars and meteor showers, over the night sky (the stars themselves
   are the sea shader's own). Drawn on a 2D canvas above the WebGL sea.
   · now and then a single shooting star, mostly faint, sometimes bright;
   · every so often a shower: a burst of streaks that all fly out from one point beyond the top of the
     screen (a radiant, as real showers do), staggered over a couple of seconds;
   · a bright one (a fireball) leaves a faint glowing trail that lingers after it burns out.
   Everything stays above the horizon, which follows the camera's pitch, and stops as the sun comes up;
   once it is light the canvas is cleared and nothing more is drawn. Reduced motion: none of it. */
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp01 = v => Math.min(1, Math.max(0, v));
const smooth = (a, b, v) => { const t = clamp01((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const rnd = (a, b) => a + Math.random() * (b - a);

// timing, in seconds
const SINGLE = [0.9, 2.6];     // between single shooting stars
const SHOWER = [9, 14];         // between showers
const FIRST_SHOWER = 1.8;      // the first shower, soon after the page opens
const PER_SHOWER = [24, 34];    // streaks in a shower
const SHOWER_SPAN = 3.4;        // a shower's streaks arrive over this long

export function startStars(state) {
  if (reduce) return { spawn() {}, shower() {} }; // reduced motion: no shooting stars, no canvas
  const cv = document.createElement('canvas');
  cv.id = 'stars';
  cv.setAttribute('aria-hidden', 'true');
  const gl = document.getElementById('gl');
  (gl ? gl.after(cv) : document.body.prepend(cv));
  const g = cv.getContext('2d');
  const DPR = Math.min(devicePixelRatio || 1, 2);
  let W = 0, H = 0;
  function build() {
    W = innerWidth; H = innerHeight;
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
  }
  build();
  addEventListener('resize', () => { clearTimeout(build.t); build.t = setTimeout(build, 150); });

  const meteors = [], trains = [], queue = [];
  const unit = () => Math.max(W, 900); // speeds and lengths scale with the screen

  // one streak. kind: 'faint' | 'normal' | 'bright'
  function make(x, y, dx, dy, kind, speedK = 1) {
    const l = Math.hypot(dx, dy) || 1;
    const bright = kind === 'bright', faint = kind === 'faint';
    meteors.push({
      x, y, vx: dx / l, vy: dy / l,
      speed: unit() * speedK * (bright ? rnd(0.7, 0.9) : rnd(0.8, 1.25)),
      len: unit() * (bright ? rnd(0.22, 0.32) : faint ? rnd(0.07, 0.12) : rnd(0.11, 0.2)),
      life: bright ? rnd(1.1, 1.5) : faint ? rnd(0.45, 0.7) : rnd(0.6, 1),
      w: bright ? rnd(2, 2.6) : faint ? rnd(0.8, 1.1) : rnd(1.2, 1.8),
      a: bright ? 1 : faint ? rnd(0.5, 0.7) : rnd(0.8, 1),
      glow: bright ? 11 : faint ? 3 : 6,
      tint: bright ? [200, 255, 225] : [205, 222, 255], // fireballs burn a little green, the rest cool white
      bright, t: 0,
    });
  }

  // a single shooting star, falling left or right at 15–40° below horizontal
  function single(horizon) {
    const r = Math.random();
    const kind = r < 0.08 ? 'bright' : r < 0.55 ? 'faint' : 'normal';
    const dir = Math.random() < 0.5 ? -1 : 1;
    const ang = rnd(0.26, 0.7);
    const x = W * (dir > 0 ? rnd(-0.05, 0.65) : rnd(0.35, 1.05));
    make(x, horizon * rnd(0.02, 0.45), Math.cos(ang) * dir, Math.sin(ang), kind);
  }

  // a shower: every streak flies away from one radiant above the top of the screen
  let side = Math.random() < 0.5 ? -1 : 1;
  function shower(horizon) {
    side = -side; // alternate corners from one shower to the next
    const rx = W * (side > 0 ? rnd(0.8, 1.05) : rnd(-0.05, 0.2)), ry = -H * rnd(0.25, 0.45);
    const n = Math.round(rnd(PER_SHOWER[0], PER_SHOWER[1]));
    for (let i = 0; i < n; i++) {
      queue.push({
        in: Math.pow(i / n, 1.4) * SHOWER_SPAN + rnd(0, 0.25), // thickest at the start, then thinning out
        go: () => {
          const x = W * rnd(0.02, 0.98), y = horizon * rnd(0.02, 0.5);
          const r = Math.random();
          make(x, y, x - rx, y - ry, r < 0.12 ? 'bright' : r < 0.3 ? 'faint' : 'normal', 1.15);
        },
      });
    }
  }

  function draw(m, hx, hy, tx, ty, a) {
    const [r, gg, b] = m.tint;
    const grad = g.createLinearGradient(hx, hy, tx, ty);
    grad.addColorStop(0, `rgba(255,255,255,${a})`);
    grad.addColorStop(0.18, `rgba(${r},${gg},${b},${a * 0.6})`);
    grad.addColorStop(1, `rgba(${r},${gg},${b},0)`);
    g.strokeStyle = grad; g.lineWidth = m.w; g.lineCap = 'round';
    g.beginPath(); g.moveTo(hx, hy); g.lineTo(tx, ty); g.stroke();
    const head = g.createRadialGradient(hx, hy, 0, hx, hy, m.glow);
    head.addColorStop(0, `rgba(255,255,255,${a})`);
    head.addColorStop(0.35, `rgba(${r},${gg},${b},${a * 0.35})`);
    head.addColorStop(1, `rgba(${r},${gg},${b},0)`);
    g.fillStyle = head; g.beginPath(); g.arc(hx, hy, m.glow, 0, 6.2832); g.fill();
  }

  let nextSingle = rnd(0.8, 1.6), nextShower = FIRST_SHOWER;
  let last = performance.now(), cleared = false;
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, 0.05); last = now;
    if (document.hidden) return;
    // night: full until the sun starts to rise, gone by the time it clears the horizon
    const night = (1 - smooth(0.22, 0.78, state.sun)) * (1 - state.day) * clamp01(state.seaVis);
    if (night < 0.005) {
      if (!cleared) {
        g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height);
        cleared = true; meteors.length = trains.length = queue.length = 0;
      }
      return;
    }
    cleared = false;
    g.setTransform(DPR, 0, 0, DPR, 0, 0);
    g.clearRect(0, 0, W, H);
    g.globalCompositeOperation = 'lighter'; // where streaks cross, they add up into a brighter glow
    // the horizon on screen, from the camera pitch (the sea shader's camera: y = H · (0.5 + tan(look)))
    const horizon = H * (0.5 + Math.tan(state.look));
    const lift = (Math.tan(state.look) - Math.tan(0.05)) * H; // the sky is at infinity: it moves with the camera
    const below = y => smooth(horizon, horizon - H * 0.12, y);  // fading into the haze above the horizon

    // fewer as the sky pales; no new showers once the sun is coming up
    nextSingle -= dt * (night > 0.5 ? 1 : 0.35);
    if (nextSingle <= 0) { single(horizon); nextSingle = rnd(SINGLE[0], SINGLE[1]); }
    if (night > 0.6) {
      nextShower -= dt;
      if (nextShower <= 0) { shower(horizon); nextShower = rnd(SHOWER[0], SHOWER[1]); }
    }
    for (let i = queue.length - 1; i >= 0; i--) {
      queue[i].in -= dt;
      if (queue[i].in <= 0) { queue[i].go(); queue.splice(i, 1); }
    }

    // lingering trails of fireballs
    g.lineCap = 'round';
    for (let i = trains.length - 1; i >= 0; i--) {
      const tr = trains[i];
      tr.t += dt;
      const k = tr.t / tr.life;
      if (k >= 1) { trains.splice(i, 1); continue; }
      const a = 0.22 * (1 - k) * (1 - k) * night;
      const y1 = tr.y1 + lift, y2 = tr.y2 + lift;
      const grad = g.createLinearGradient(tr.x1, y1, tr.x2, y2);
      grad.addColorStop(0, `rgba(200,255,225,${a * below(y1)})`);
      grad.addColorStop(1, 'rgba(200,225,255,0)');
      g.strokeStyle = grad; g.lineWidth = 2.4 + k * 3;
      g.beginPath(); g.moveTo(tr.x1, y1); g.lineTo(tr.x2, y2); g.stroke();
    }

    for (let i = meteors.length - 1; i >= 0; i--) {
      const m = meteors[i];
      m.t += dt;
      const k = m.t / m.life;
      const dist = m.speed * m.t;
      const hx = m.x + m.vx * dist, hy = m.y + m.vy * dist;
      if (k >= 1 || hy + lift > horizon) {
        if (m.bright) trains.push({ x1: hx, y1: hy, x2: hx - m.vx * m.len * 0.9, y2: hy - m.vy * m.len * 0.9, t: 0, life: 1.6 });
        meteors.splice(i, 1);
        continue;
      }
      const len = m.len * Math.min(1, k * 2.6);                       // the tail grows, then the streak burns out
      const tx = hx - m.vx * len, ty = hy - m.vy * len + lift;
      const flare = m.bright && k > 0.55 && k < 0.75 ? 1.25 : 1;        // a fireball flares before it goes
      const a = Math.min(1, m.a * flare * Math.sin(Math.PI * Math.min(1, k * 1.1)) * night * below(hy + lift));
      if (a > 0.004) draw(m, hx, hy + lift, tx, ty, a);
    }
  }
  requestAnimationFrame(frame);
  const hz = () => H * (0.5 + Math.tan(state.look));
  return { spawn: () => single(hz()), shower: () => shower(hz()), get count() { return meteors.length; } };
}
