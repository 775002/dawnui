// Dawn — the WebGL sea, sky and sun behind the Author page (from the 清晨方白晓 site, unchanged but for the
// debug-panel path below). One fixed canvas behind the page:
//   pass 1  sea + sky (ray-cast)  → scene target (HDR, adaptive resolution)
//           title particles + work tiles (orthographic, CSS pixels) drawn on top of it
//   pass 2  light shafts at half resolution (only while the sun is up and the sea is visible)
//   pass 3  composite: aberration, shafts, tone curve, grade, vignette, grain, flash → screen
// The DOM stays the source of truth for layout: planes follow their DOM boxes every frame.
// Nothing is rendered while nothing on screen needs it.
import * as THREE from 'three';
import { FULLSCREEN_VERT, SEA_FRAG, MID_FRAG, RAYS_FRAG, COMPOSITE_FRAG, TITLE_VERT, TITLE_FRAG, TILE_VERT, TILE_FRAG } from './shaders.js';

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const coarse = matchMedia('(pointer: coarse)').matches;
const BG = new THREE.Color('#0b0b0c'); // sRGB → stored linear by THREE.Color

export const state = {
  sun: 0,        // 0 night → 1 sunrise
  day: 0,        // 0 → 1 bright morning (contact)
  look: 0.05,    // camera pitch (radians)
  seaVis: 1,     // sea visibility (0 = plain page background)
  titleIn: 0,    // title particles gathering (intro)
  titleOut: 0,   // title particles rising into the sun
  mid: 0,        // 0 → 1 a faint horizon glow that grows through the middle of the page
  flash: 0,      // white exposure flash
  exposure: 1,
};

export function startDawn() {
  const canvas = document.getElementById('gl');
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance' });
    if (!renderer.capabilities.isWebGL2) throw new Error('WebGL2 needed');
  } catch (err) {
    console.warn('WebGL off:', err.message);
    return null;
  }
  const html = document.documentElement;
  html.classList.add('gl-on');
  renderer.autoClear = false;
  // If the GPU drops the context (phones do this after backgrounding), fall back to the plain page until it returns.
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); lost = true; html.classList.remove('gl-on'); });
  canvas.addEventListener('webglcontextrestored', () => {
    lost = false; html.classList.add('gl-on');
    for (const t of tiles.values()) { if (t.poster) t.poster.needsUpdate = true; }
    resize(); if (title) buildTitle(title.el);
  });
  let lost = false;
  renderer.setClearColor(BG, 1);

  const DPR = Math.min(devicePixelRatio || 1, coarse ? 1.5 : 1.75);
  const qMax = coarse ? 0.7 : 1;
  let quality = qMax;  // scene target scale; lowered if frames run long, raised again if they recover
  let W = innerWidth, H = innerHeight, pxScale = DPR * quality;

  const rtOpts = { type: THREE.HalfFloatType, depthBuffer: false, stencilBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
  const rtScene = new THREE.WebGLRenderTarget(4, 4, rtOpts);
  const rtRays = new THREE.WebGLRenderTarget(4, 4, rtOpts);

  const tri = new THREE.BufferGeometry();
  tri.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
  const clipCam = new THREE.Camera();
  const fsPass = mat => { const s = new THREE.Scene(); const m = new THREE.Mesh(tri, mat); m.frustumCulled = false; s.add(m); return s; };

  // ---------- sea ----------
  const rip = Array.from({ length: 8 }, () => new THREE.Vector4(0, 0, -99, 0));
  const seaMat = new THREE.ShaderMaterial({
    vertexShader: FULLSCREEN_VERT, fragmentShader: SEA_FRAG, depthTest: false, depthWrite: false,
    uniforms: {
      uRes: { value: new THREE.Vector2() }, uTime: { value: 0 }, uSun: { value: 0 }, uDay: { value: 0 },
      uLook: { value: 0.05 }, uVis: { value: 1 }, uMouse: { value: new THREE.Vector2(0, -0.4) }, uMouseOn: { value: 0 },
      uRip: { value: rip }, uBg: { value: new THREE.Vector3(BG.r, BG.g, BG.b) },
      uWaveAmp: { value: 1 }, uMist: { value: 0.55 }, uStars: { value: 1 },
    },
  });
  const seaScene = fsPass(seaMat);
  // Between the hero and the daybreak: the page background (an exact linear value — a renderer clear colour
  // would be colour-converted) with a faint horizon glow at the bottom that grows as the page goes on.
  const midMat = new THREE.ShaderMaterial({
    vertexShader: FULLSCREEN_VERT, fragmentShader: MID_FRAG, depthTest: false, depthWrite: false,
    uniforms: { uBg: seaMat.uniforms.uBg, uMid: { value: 0 }, uTime: { value: 0 }, uAsp: { value: 1 } },
  });
  const bgScene = fsPass(midMat);

  const raysMat = new THREE.ShaderMaterial({
    vertexShader: FULLSCREEN_VERT, fragmentShader: RAYS_FRAG, depthTest: false, depthWrite: false,
    uniforms: { tScene: { value: rtScene.texture }, uSunUv: { value: new THREE.Vector2(0.5, 0.5) }, uDensity: { value: 0.9 } },
  });
  const raysScene = fsPass(raysMat);

  const compMat = new THREE.ShaderMaterial({
    vertexShader: FULLSCREEN_VERT, fragmentShader: COMPOSITE_FRAG, depthTest: false, depthWrite: false,
    uniforms: {
      tScene: { value: rtScene.texture }, tRays: { value: rtRays.texture }, uRes: { value: new THREE.Vector2() },
      uTime: { value: 0 }, uRays: { value: 0 }, uExposure: { value: 1 }, uVig: { value: 0.35 }, uAberr: { value: 0.012 },
      uGrain: { value: 0.035 }, uFlash: { value: 0 }, uGrade: { value: 1 },
    },
  });
  const compScene = fsPass(compMat);

  // ---------- overlay (CSS pixel space, y down → negative y) ----------
  const overlay = new THREE.Scene();
  const ortho = new THREE.OrthographicCamera(0, W, 0, -H, -10, 10);

  // ---------- pointer ----------
  const ptr = { x: W / 2, y: H * 0.7, on: 0, lastRip: 0, lx: 0, ly: 0, moved: false };
  let ripI = 0;
  const addRipple = (x, y, s) => {
    if (reduce) return; // a still sea: rings stamped now would never fade (sea time is frozen)
    rip[ripI].set((x / W) * 2 - 1, 1 - (y / H) * 2, clock.elapsedTime, s);
    ripI = (ripI + 1) % rip.length;
  };
  addEventListener('pointermove', e => {
    ptr.x = e.clientX; ptr.y = e.clientY; ptr.moved = true;
    if (state.seaVis > 0.2 && Math.hypot(ptr.x - ptr.lx, ptr.y - ptr.ly) > 60 && clock.elapsedTime - ptr.lastRip > 0.14) {
      addRipple(ptr.x, ptr.y, 0.35);
      ptr.lx = ptr.x; ptr.ly = ptr.y; ptr.lastRip = clock.elapsedTime;
    }
  }, { passive: true });
  addEventListener('pointerdown', e => { if (state.seaVis > 0.2) addRipple(e.clientX, e.clientY, 1); }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { ptr.moved = false; });

  // ---------- title made of light ----------
  let title = null;
  function buildTitle(el) {
    if (title) { overlay.remove(title.points); title.points.geometry.dispose(); title.mat.dispose(); }
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    const w = Math.ceil(r.width), h = Math.ceil(r.height);
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const g = c.getContext('2d', { willReadFrequently: true });
    g.fillStyle = '#fff';
    g.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    if ('letterSpacing' in g) g.letterSpacing = cs.letterSpacing === 'normal' ? '0px' : cs.letterSpacing;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    const text = el.textContent.trim();
    const m = g.measureText(text);
    const yMid = h / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;
    g.fillText(text, w / 2, yMid);
    const img = g.getImageData(0, 0, w, h).data;
    // pick a step that gives about 9k points on desktop, 4.5k on phones
    let filled = 0;
    for (let i = 3; i < img.length; i += 16) if (img[i] > 128) filled++;
    filled *= 4;
    const target = coarse ? 6000 : 14000;
    const step = Math.max(1.2, Math.sqrt(filled / target));
    const home = [], rnd = [];
    for (let y = 0; y < h; y += step) {
      for (let x = 0; x < w; x += step) {
        const jx = x + (Math.random() - 0.5) * step * 0.6, jy = y + (Math.random() - 0.5) * step * 0.6;
        const a = img[((Math.round(jy) * w + Math.round(jx)) << 2) + 3];
        if (a > 110) { home.push(jx, jy); rnd.push(Math.random(), Math.random(), Math.random(), Math.random()); }
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(home.length / 2 * 3), 3));
    geo.setAttribute('aHome', new THREE.Float32BufferAttribute(home, 2));
    geo.setAttribute('aRand', new THREE.Float32BufferAttribute(rnd, 4));
    const mat = new THREE.ShaderMaterial({
      vertexShader: TITLE_VERT, fragmentShader: TITLE_FRAG, transparent: true, depthTest: false, depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 }, uIn: { value: state.titleIn }, uOut: { value: 0 },
        uPx: { value: pxScale }, uSize: { value: Math.max(1.35, step * 0.82) },
        uMouse: { value: new THREE.Vector2(-999, -999) }, uOrigin: { value: new THREE.Vector2() },
        uSunPx: { value: new THREE.Vector2(W / 2, H / 2) },
      },
    });
    const points = new THREE.Points(geo, mat);
    points.frustumCulled = false;
    overlay.add(points);
    title = { el, points, mat, top: r.top + scrollY, left: r.left, h, w, count: home.length / 2 };
    return title;
  }

  // ---------- work tiles ----------
  const loader = new THREE.TextureLoader();
  const tiles = new Map(); // key → tile
  const tileGeo = new THREE.PlaneGeometry(1, 1, 24, 1);
  function bindTiles(els) {
    const seen = new Set();
    els.forEach((el, i) => {
      const key = el.dataset.key || String(i);
      seen.add(key);
      let t = tiles.get(key);
      if (!t) {
        const mat = new THREE.ShaderMaterial({
          vertexShader: TILE_VERT, fragmentShader: TILE_FRAG, transparent: true, depthTest: false, depthWrite: false,
          blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
          uniforms: {
            tMap: { value: null }, uImg: { value: new THREE.Vector2(16, 9) }, uSize: { value: new THREE.Vector2(1, 1) },
            uMouse: { value: new THREE.Vector2(0.5, 0.5) }, uHasMap: { value: 0 }, uHover: { value: 0 }, uReveal: { value: reduce ? 1 : 0 },
            uTime: { value: 0 }, uKind: { value: Number(el.dataset.kind || i) }, uSplit: { value: 0 }, uBend: { value: 0 }, uRadius: { value: 14 },
          },
        });
        const mesh = new THREE.Mesh(tileGeo, mat);
        mesh.frustumCulled = false;
        overlay.add(mesh);
        t = { key, mesh, mat, el: null, rect: null, revealed: reduce, video: null, vtex: null, poster: null };
        tiles.set(key, t);
        if (el.dataset.poster) {
          loader.load(el.dataset.poster, tex => {
            tex.colorSpace = THREE.SRGBColorSpace;
            tex.minFilter = THREE.LinearFilter;
            tex.generateMipmaps = false;
            t.poster = tex;
            if (!t.vtex) { mat.uniforms.tMap.value = tex; mat.uniforms.uHasMap.value = 1; }
            mat.uniforms.uImg.value.set(tex.image.width, tex.image.height);
          });
        }
      }
      if (t.el !== el) attachTile(t, el);
    });
    for (const [key, t] of tiles) if (!seen.has(key)) {
      overlay.remove(t.mesh); t.mat.dispose(); t.poster?.dispose(); t.vtex?.dispose();
      if (t.video) { t.video.pause(); t.video.removeAttribute('src'); t.video.load(); }
      tiles.delete(key);
    }
    measure();
  }
  function attachTile(t, el) {
    t.el = el;
    const box = el.querySelector('.media') || el;
    t.box = box;
    const u = t.mat.uniforms;
    el.addEventListener('pointerenter', () => {
      gsap.to(u.uHover, { value: 1, duration: 0.9, ease: 'expo.out' });
      if (el.dataset.loop) playLoop(t, el.dataset.loop);
    });
    el.addEventListener('pointerleave', () => {
      gsap.to(u.uHover, { value: 0, duration: 0.9, ease: 'expo.out', onComplete: () => t.video && t.video.pause() });
    });
    el.addEventListener('pointermove', e => {
      const r = t.box.getBoundingClientRect();
      u.uMouse.value.set((e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height);
    });
  }
  function playLoop(t, src) {
    if (!t.video) {
      const v = document.createElement('video');
      Object.assign(v, { src, muted: true, loop: true, playsInline: true, preload: 'metadata', crossOrigin: 'anonymous' });
      t.video = v;
      v.addEventListener('loadeddata', () => {
        t.vtex = new THREE.VideoTexture(v);
        t.vtex.colorSpace = THREE.SRGBColorSpace;
        t.mat.uniforms.tMap.value = t.vtex;
        t.mat.uniforms.uHasMap.value = 1;
        t.mat.uniforms.uImg.value.set(v.videoWidth, v.videoHeight);
      }, { once: true });
    }
    const v = t.video, now = performance.now();
    if (!v.paused || t.pending || now < (t.retryAt || 0)) return;
    t.pending = true;
    v.play().then(() => { t.pending = false; }, () => {
      // autoplay refused (low-power mode, data saver): back off instead of asking every frame
      t.pending = false; t.retryAt = performance.now() + 4000;
    });
  }

  // ---------- layout ----------
  function measure() {
    for (const t of tiles.values()) {
      const r = t.box.getBoundingClientRect();
      t.rect = { left: r.left, top: r.top + scrollY, w: r.width, h: r.height };
      t.mat.uniforms.uSize.value.set(r.width, r.height);
      t.mesh.scale.set(r.width, r.height, 1);
    }
    if (title) {
      const r = title.el.getBoundingClientRect();
      title.top = r.top + scrollY; title.left = r.left;
    }
  }
  function resize() {
    W = innerWidth; H = innerHeight;
    renderer.setPixelRatio(DPR);
    renderer.setSize(W, H, false);
    // never shade more than ~2.4 M pixels for the scene, however large the screen
    const cap = Math.min(1, Math.sqrt(2.4e6 / (W * H * DPR * DPR)));
    const q = quality * cap;
    const sw = Math.max(2, Math.round(W * DPR * q)), sh = Math.max(2, Math.round(H * DPR * q));
    rtScene.setSize(sw, sh);
    rtRays.setSize(Math.max(2, sw >> 1), Math.max(2, sh >> 1));
    seaMat.uniforms.uRes.value.set(W, H);
    midMat.uniforms.uAsp.value = W / H;
    compMat.uniforms.uRes.value.set(W * DPR, H * DPR);
    ortho.right = W; ortho.bottom = -H; ortho.updateProjectionMatrix();
    pxScale = DPR * q;
    if (title) title.mat.uniforms.uPx.value = pxScale;
    measure();
  }
  let resizeTimer;
  addEventListener('resize', () => {
    // phones change innerHeight whenever the URL bar shows or hides: the buffers follow (debounced),
    // the title is only rebuilt when its width changes
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      resize();
      if (title && Math.abs(title.el.getBoundingClientRect().width - title.w) > 2) buildTitle(title.el);
    }, 150);
  });

  // ---------- render loop ----------
  // r187 deprecates Clock; a tiny clock of our own keeps the same two calls
  const clock = { elapsedTime: 0, last: performance.now(), getDelta() { const n = performance.now(); const d = (n - this.last) / 1000; this.last = n; this.elapsedTime += Math.min(d, 0.1); return d; } };
  const stats = { avg: 16, frames: 0, get quality() { return quality; } };
  let running = true, lastScroll = scrollY, needsOne = true, aberr = 0, tick = 0, cool = 0;
  // adaptive quality: every 90 rendered frames, compare frame times with the window's own 10th percentile,
  // which is the display's interval (a 30 Hz phone in low-power mode is steady at 33 ms and is not "slow";
  // a GPU that can't keep up shows up as frames well above that)
  const win = new Float32Array(90);
  let nWin = 0;
  document.addEventListener('visibilitychange', () => { running = !document.hidden; if (running) clock.getDelta(); });

  function sunUv() {
    const a = state.look;
    const sy = Math.sin(a), cy = Math.cos(a);
    const d = new THREE.Vector3(0, THREE.MathUtils.lerp(-0.07, 0.11, state.sun) + 0.06 * state.day, -1).normalize();
    // camera frame (matches the shader): F = (0, sin a, -cos a), U = (0, cos a, sin a), R = x
    const f = d.y * sy - d.z * cy, u = d.y * cy + d.z * sy;
    const sx = d.x / f, sY = u / f;
    return [0.5 + sx / (0.5 * (W / H)) * 0.5, 0.5 + (sY / 0.5) * 0.5];
  }

  function frame() {
    requestAnimationFrame(frame);
    draw();
  }
  // one frame of the scene; also callable directly (__dawn.renderNow) for checks in background tabs
  function draw() {
    if (!running || lost) return;
    const dt = Math.min(clock.getDelta(), 0.1);
    const time = clock.elapsedTime;
    const sy = scrollY;
    const lenis = window.__lenis;
    const vel = lenis ? lenis.velocity : (sy - lastScroll) / Math.max(dt, 0.001) / 60;
    lastScroll = sy;

    // which layers are on screen
    // the title lives in a sticky container, so read its box from the viewport (one call, only while needed)
    let tr = null;
    if (title && state.titleOut < 1) tr = title.el.getBoundingClientRect();
    const titleOn = !!tr && tr.top < H && tr.bottom > -200;
    let tileOn = false;
    for (const t of tiles.values()) {
      if (!t.rect) continue;
      const y = t.rect.top - sy;
      const vis = y < H + 40 && y + t.rect.h > -40;
      t.mesh.visible = vis;
      if (t.el && t.el.dataset.loop && !reduce) {
        if (vis && y < H * 0.9 && y + t.rect.h > H * 0.1) playLoop(t, t.el.dataset.loop);
        else if (t.video && !t.video.paused) t.video.pause();
      }
      if (!vis) continue;
      tileOn = true;
      if (!t.revealed && y < H * 0.88) {
        t.revealed = true;
        gsap.to(t.mat.uniforms.uReveal, { value: 1, duration: 1.8, ease: 'power2.inOut' });
      }
      t.mesh.position.set(t.rect.left + t.rect.w / 2, -(y + t.rect.h / 2), 0);
      const u = t.mat.uniforms;
      u.uTime.value = reduce ? 0 : time;
      u.uBend.value += ((reduce ? 0 : THREE.MathUtils.clamp(-vel * 1.6, -40, 40)) - u.uBend.value) * 0.12;
      u.uSplit.value += ((reduce ? 0 : THREE.MathUtils.clamp(Math.abs(vel) * 0.0009, 0, 0.012)) - u.uSplit.value) * 0.12;
    }
    const seaOn = state.seaVis > 0.001;
    const midOnly = !seaOn && !titleOn && !tileOn && state.flash <= 0.001 && state.mid > 0.001;
    const animating = seaOn || titleOn || tileOn || state.flash > 0.001 || state.mid > 0.001;
    if (!animating && !needsOne) return;
    needsOne = animating;
    // only the slow horizon glow on screen: it drifts, it doesn't need 60 fps (unless the page is moving)
    if (midOnly && Math.abs(vel) < 0.05 && (++tick % 4)) return;

    // frame-time stats (read with __dawn.stats) and adaptive quality
    stats.avg += (dt * 1000 - stats.avg) * 0.05; stats.frames++;
    if (!midOnly && dt > 0.004 && dt < 0.099) win[nWin++] = dt;
    if (nWin === win.length) {
      const sorted = Array.from(win).sort((a, b) => a - b);
      const base = sorted[9];
      let slow = 0, fast = 0;
      for (const d of win) { if (d > Math.max(1 / 40, base * 1.5)) slow++; if (d < base * 1.15) fast++; }
      if (cool > 0) cool--;
      if (slow > 30 && quality > 0.55) { quality = Math.max(0.55, quality - 0.15); cool = 4; resize(); }
      else if (fast > 85 && cool === 0 && quality < qMax) { quality = Math.min(qMax, quality + 0.1); cool = 2; resize(); }
      nWin = 0;
    }

    // sea uniforms
    const s = seaMat.uniforms;
    s.uTime.value = reduce ? 6 : time; // reduced motion: a still sea
    midMat.uniforms.uTime.value = reduce ? 0 : time;
    midMat.uniforms.uMid.value = state.mid;
    s.uSun.value = state.sun; s.uDay.value = state.day; s.uLook.value = state.look; s.uVis.value = state.seaVis;
    ptr.on += ((ptr.moved && seaOn ? 1 : 0) - ptr.on) * 0.05;
    s.uMouseOn.value = ptr.on;
    s.uMouse.value.set((ptr.x / W) * 2 - 1, 1 - (ptr.y / H) * 2);

    if (title) {
      const u = title.mat.uniforms;
      u.uTime.value = reduce ? 0 : time;
      u.uIn.value = state.titleIn;
      u.uOut.value = state.titleOut;
      const [sx, sy2] = sunUv();
      u.uSunPx.value.set(sx * W, (1 - sy2) * H);
      if (tr) u.uOrigin.value.set(tr.left, tr.top);
      u.uMouse.value.set(ptr.moved ? ptr.x : -999, ptr.moved ? ptr.y : -999);
      title.points.visible = !!titleOn;
    }

    const shafts = seaOn ? state.seaVis * THREE.MathUtils.smoothstep(state.sun, 0.05, 0.6) : 0;
    passes(seaOn, shafts);
    const c = compMat.uniforms;
    c.uTime.value = reduce ? 0 : time; // reduced motion: still grain too
    c.uRays.value = shafts * 0.55;
    c.uExposure.value = state.exposure;
    c.uFlash.value = state.flash;
    c.uVig.value = THREE.MathUtils.lerp(0.18, 0.42, state.seaVis * (1 - state.day));
    aberr += (Math.min(Math.abs(vel) * 0.0012, 0.03) - aberr) * 0.1;
    c.uAberr.value = aberr < 0.0005 ? 0 : aberr;
    renderer.setRenderTarget(null);
    renderer.render(compScene, clipCam);
  }

  // pass 1 (scene) and pass 2 (shafts); the composite follows in frame()
  function passes(seaOn, shafts) {
    renderer.setRenderTarget(rtScene);
    renderer.render(seaOn ? seaScene : bgScene, clipCam);
    renderer.render(overlay, ortho);
    if (shafts > 0.01) {
      const [ux, uy] = sunUv();
      raysMat.uniforms.uSunUv.value.set(ux, uy);
      renderer.setRenderTarget(rtRays);
      renderer.clear();
      renderer.render(raysScene, clipCam);
    }
  }
  // GPU cost of one full frame in ms, measured synchronously (for tuning; rAF timing is unreliable in hidden tabs)
  function bench(n = 30) {
    const gl = renderer.getContext();
    const px = new Uint8Array(4);
    const sync = () => gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); // blocks until the GPU is done
    const one = () => { passes(true, 1); renderer.setRenderTarget(null); renderer.render(compScene, clipCam); };
    one(); sync();
    const t0 = performance.now();
    for (let i = 0; i < n; i++) { one(); sync(); }
    return (performance.now() - t0) / n;
  }

  resize();
  requestAnimationFrame(frame);

  // ---------- debug panel (?debug) ----------
  if (/[?&]debug\b/.test(location.search)) {
    import(/* @vite-ignore */ new URL('./vendor/lil-gui/lil-gui.esm.min.js', import.meta.url).href).then(({ default: GUI }) => {
      const gui = new GUI({ title: 'Dawn' });
      gui.add(state, 'sun', 0, 1, 0.001).listen();
      gui.add(state, 'day', 0, 1, 0.001).listen();
      gui.add(state, 'look', -0.1, 0.3, 0.001).listen();
      gui.add(state, 'seaVis', 0, 1, 0.001).listen();
      gui.add(seaMat.uniforms.uWaveAmp, 'value', 0, 2, 0.01).name('waves');
      gui.add(seaMat.uniforms.uMist, 'value', 0, 1, 0.01).name('mist');
      gui.add(raysMat.uniforms.uDensity, 'value', 0.2, 1.2, 0.01).name('shaft length');
      gui.add(compMat.uniforms.uGrain, 'value', 0, 0.12, 0.001).name('grain');
      gui.add(compMat.uniforms.uGrade, 'value', 0, 1, 0.01).name('grade');
      gui.add({ get quality() { return quality; } }, 'quality').listen().disable();
    });
  }

  return {
    state,
    buildTitle,
    get title() { return title; },
    bindTiles,
    measure: () => { measure(); needsOne = true; },
    ripple: addRipple,
    renderNow() { needsOne = true; draw(); },
    renderer,
    mats: { sea: seaMat, rays: raysMat, comp: compMat },
    stats,
    bench,
  };
}
