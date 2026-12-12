/* DawnUI — the Author page: daybreak. The page opens on the sea at first light; as you scroll the sun
   rises, and the author section arrives in full morning light. The scene is site/dawn/dawn.js (three.js),
   driven from the scroll with GSAP ScrollTrigger, smoothed by Lenis. Without WebGL or with reduced motion
   the page still works: a painted sky, plain text, no smooth scroll. */
import { startDawn, state } from './dawn.js';
import { startStars } from './stars.js';

gsap.registerPlugin(ScrollTrigger, SplitText);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = s => document.querySelector(s);
const clamp01 = v => Math.min(1, Math.max(0, v));
const map = (v, a, b) => clamp01((v - a) / (b - a));
const ease = t => t * t * (3 - 2 * t);

// ---------- smooth scroll ----------
if (!reduce && window.Lenis) {
  const lenis = new Lenis({ lerp: 0.095, wheelMultiplier: 0.95, smoothWheel: true });
  window.__lenis = lenis;
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

// ---------- the scene ----------
const dawn = startDawn();
window.__dawn = dawn;
state.seaVis = 0; // fades in with the opening
state.titleIn = 0; state.titleOut = 0; state.mid = 0;
// now and then a shooting star across the night sky, until the sun comes up (only over the WebGL sea)
const stars = dawn ? startStars(state) : null;
window.__stars = stars;

const dawnSec = $('#dawn'), daySec = $('#day');
const pin = $('.dw-pin'), hint = $('.dw-hint');
let dawnP = 0, dayP = 0, intro = reduce ? 1 : 0;
ScrollTrigger.create({ trigger: dawnSec, start: 'top top', end: 'bottom bottom', onUpdate: s => { dawnP = s.progress; } });
ScrollTrigger.create({ trigger: daySec, start: 'top 90%', end: 'top 15%', onUpdate: s => { dayP = s.progress; } });

let isDay = null, lastKey = '';
function story() {
  const key = `${dawnP.toFixed(4)}|${dayP.toFixed(4)}|${intro.toFixed(3)}`;
  if (key === lastKey) return; // nothing moved: no writes
  lastKey = key;
  // first light → the sun clears the horizon over the opening screen; the morning comes with the author
  const sun = reduce ? 0.5 : 0.2 + 0.8 * ease(map(dawnP, 0, 0.9));
  state.sun = Math.max(sun, dayP > 0 ? 1 : 0);
  state.look = 0.05 + 0.06 * ease(dawnP) - 0.03 * ease(dayP);
  state.seaVis = intro;
  state.day = ease(map(dayP, 0.15, 1));
  state.exposure = 1 + 0.2 * ease(map(dayP, 0.55, 1));
  // the text turns dark only once the sky behind it is bright enough to carry it
  const nowDay = dawn ? state.day > 0.5 : dayP > 0.5;
  if (nowDay !== isDay) { isDay = nowDay; document.body.classList.toggle('is-day', isDay); }
  // the heading lifts away as the sun comes up
  const out = map(dawnP, 0.55, 0.95);
  pin.style.opacity = String(1 - out);
  pin.style.transform = `translateY(${-out * 48}px)`;
  hint.style.opacity = String((1 - map(dawnP, 0.02, 0.12)) * intro);
}
gsap.ticker.add(story);

// ---------- opening: the sea fades in, the heading rises line by line ----------
const heads = [...document.querySelectorAll('[data-split]')];
let splits = [];
function splitHeads(animate) {
  splits.forEach(s => s.revert());
  splits = heads.map(el => new SplitText(el, { type: LANG === 'zh' ? 'lines,chars' : 'lines,words', mask: 'lines', aria: 'none' }));
  if (!animate) return;
  splits.forEach((s, i) => {
    const parts = LANG === 'zh' ? s.chars : s.words;
    gsap.fromTo(parts, { yPercent: 115 }, { yPercent: 0, duration: 1.3, ease: 'expo.out', stagger: LANG === 'zh' ? 0.04 : 0.06, delay: 0.35 + i * 0.18,
      onComplete: i === splits.length - 1 ? () => { splits.forEach(x => x.revert()); splits = []; } : undefined });
  });
}
if (reduce) { intro = 1; }
else {
  splitHeads(true);
  gsap.to({ v: 0 }, { v: 1, duration: 2.2, ease: 'power2.out', onUpdate() { intro = this.targets()[0].v; } });
}
// a language switch replaces the heading's text: any split in progress is simply dropped
document.addEventListener('langchange', () => { splits = []; requestAnimationFrame(() => { ScrollTrigger.refresh(); dawn && dawn.measure(); }); });

// ---------- the author section: pieces rise in as they arrive ----------
document.querySelectorAll('[data-reveal]').forEach(el => {
  if (reduce) return;
  gsap.from(el, { y: 40, opacity: 0, duration: 1.3, ease: 'expo.out', delay: Number(el.dataset.delay || 0),
    scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
});

// ---------- copy a handle (platforms without a link: search the name there) ----------
document.addEventListener('click', e => {
  const b = e.target.closest('[data-copy]');
  if (!b) return;
  const em = b.querySelector('em');
  const done = ok => {
    em.innerHTML = ok ? T('Copied', '已复制') : T('Copy failed', '复制失败');
    b.classList.toggle('copied', ok);
    clearTimeout(b._t);
    b._t = setTimeout(() => { em.innerHTML = T('Copy', '复制'); b.classList.remove('copied'); }, 1600);
  };
  navigator.clipboard.writeText(b.dataset.copy).then(() => done(true), () => done(false));
});

// keep the scene's measurements right when the layout changes
addEventListener('load', () => { ScrollTrigger.refresh(); dawn && dawn.measure(); });
