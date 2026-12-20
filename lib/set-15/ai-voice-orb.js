/* <ai-voice-orb> — AI Moments 05 · Voice Orb 语音球.
   A voice conversation in one shape. Listening, the orb's edge moves with your voice; thinking, light circles
   inside it; speaking, it breathes with the AI's voice; and when you talk over it, it gives way at once and says
   "go ahead". The words appear underneath as they're heard. Feed it a real level from your audio, or let it imagine one.
   el.state = 'idle'|'listening'|'thinking'|'speaking'|'interrupted'; el.level = 0…1; el.caption = text. */
class AiVoiceOrb extends HTMLElement {
  static usage = 'el.state = "listening"; analyser → el.level = rms; el.caption = partialTranscript; tap the orb to interrupt while speaking';
  static notes = [
    ['<b>Four states, four motions:</b> listening wobbles with you, thinking orbits, speaking breathes, interrupted gives way.', '<b>四种状态，四种动作：</b>听时随你起伏，想时光点环绕，说时呼吸，被打断时立刻让开。'],
    ['<b>The edge is your voice:</b> a blob path redrawn every frame from the audio level.', '<b>边缘就是声音：</b>每帧根据音量重画一条不规则轮廓。'],
    ['<b>Talking over it works:</b> tap (or speak) while it talks and it stops mid-word.', '<b>可以随时插话：</b>它说话时点一下（或开口），它马上停下。'],
  ];
  static snippet = `// the orb's edge: a closed blob, pushed out by the voice level
for (let i = 0; i < N; i++) {
  const a = i / N * Math.PI * 2;
  const r = R * (1 + level * 0.18 * Math.sin(a * 3 + t * 4) + 0.04 * Math.sin(a * 5 - t * 3));
  pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
}
path.setAttribute('d', smoothClosed(pts));

// speaking: tap to interrupt — it stops at once and hands the turn back
orb.addEventListener('click', () => { if (this.state === 'speaking') this.state = 'interrupted'; });`;
  static words = {
    en: {idle: 'Tap to talk', listening: 'Listening…', thinking: 'Thinking…', speaking: 'Speaking · tap to interrupt', interrupted: 'Go ahead, I’m listening'},
    zh: {idle: '点一下开始说话', listening: '在听……', thinking: '在想……', speaking: '正在说 · 点一下打断', interrupted: '你说，我在听'},
  };
  static get observedAttributes() { return ['lang', 'state']; }
  constructor() {
    super();
    this.attachShadow({mode: 'open'}).innerHTML = `<style>
      :host { display: block; font: 14px/1.4 var(--font, system-ui, sans-serif); color: #ececec; }
      .card { height: 100%; box-sizing: border-box; padding: 10px 16px 14px; background: radial-gradient(120% 90% at 50% 35%, #202020, #121212); display: flex; flex-direction: column; align-items: center; gap: 6px; }
      svg { width: 150px; height: 140px; cursor: pointer; overflow: visible; flex: none; }
      .st { font-size: 12.5px; color: #a8a8a8; height: 18px; }
      .cap { font-size: 14px; text-align: center; min-height: 40px; max-width: 250px; color: #e8e8e8; line-height: 1.4; }
      .cap span { animation: in .3s ease-out both; } @keyframes in { from { opacity: 0; filter: blur(3px); } }
      :host([xray]) [data-x] { outline: 1px dashed rgba(176,176,176,.85); outline-offset: 2px; position: relative; }
      :host([xray]) [data-x]::after { content: attr(data-x); position: absolute; right: 0; top: -15px; z-index: 3; font: 10px/14px ui-monospace, Menlo, Consolas, monospace; color: #c6c6c6; background: #171717; padding: 0 4px; border-radius: 3px; white-space: nowrap; pointer-events: none; }
      :host([xray]) svg .g { stroke: rgba(176,176,176,.9); stroke-dasharray: 3 3; }
      /* compact: the board tile — one clear moment, larger parts, few words */
      :host([compact]) .card { background: none; padding: 40px 14px 14px; }
      :host([compact]) .card { padding: 30px 14px 16px; }
      :host([compact]) .st { display: none; }
      :host([compact]) .cap { font-size: 18px; max-width: 290px; min-height: 50px; }
    </style>
    <div class="card"><svg viewBox="0 0 150 140" data-x="path from level">
      <defs><radialGradient id="g" cx="40%" cy="35%"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#d5d5d5"/><stop offset="1" stop-color="#737373"/></radialGradient></defs>
      <path class="halo" fill="rgba(255,255,255,.07)"/><path class="g" fill="url(#g)" stroke="none"/><g class="dots"></g></svg>
      <div class="st" data-x="state"></div><div class="cap" data-x="live words"></div></div>`;
    const $ = s => this.shadowRoot.querySelector(s);
    this.$ = {svg: $('svg'), blob: $('.g'), halo: $('.halo'), dots: $('.dots'), st: $('.st'), cap: $('.cap')};
    this.$.dots.innerHTML = [0, 1, 2].map(() => '<circle r="3" fill="#111"/>').join('');
    this.$.svg.addEventListener('click', () => {
      const s = this.state;
      this.state = s === 'speaking' ? 'interrupted' : s === 'idle' || s === 'interrupted' ? 'listening' : 'idle';
      this.dispatchEvent(new CustomEvent('statechange', {detail: {state: this.state}, bubbles: true, composed: true}));
    });
    this.lvl = 0; this.ext = -1; this.extAt = 0; this.size = 1;
  }
  get w() { return AiVoiceOrb.words[this.getAttribute('lang') === 'zh' ? 'zh' : 'en']; }
  get state() { return this.getAttribute('state') || 'idle'; }
  set state(s) { this.setAttribute('state', s); }
  set level(v) { this.ext = v; this.extAt = performance.now(); }
  set caption(t) { const c = this.$.cap; if (!t) { c.textContent = ''; return; } const old = c.textContent; if (t.startsWith(old) && old) { const s = document.createElement('span'); s.textContent = t.slice(old.length); c.append(s); } else c.textContent = t; }
  attributeChangedCallback() { if (this.$) this.$.st.textContent = this.w[this.state] || ''; }
  connectedCallback() { this.attributeChangedCallback(); const loop = t => { this.frame(t / 1000); this.raf = requestAnimationFrame(loop); }; this.raf = requestAnimationFrame(loop); }
  disconnectedCallback() { cancelAnimationFrame(this.raf); }
  frame(t) {
    const s = this.state, real = performance.now() - this.extAt < 300 && this.ext >= 0;
    // with no real audio, imagine a voice: syllables as bumps
    const fake = (0.5 + 0.5 * Math.sin(t * 9)) * (0.5 + 0.5 * Math.sin(t * 2.3)) * (0.6 + 0.4 * Math.sin(t * 17));
    const target = s === 'listening' || s === 'speaking' ? (real ? this.ext : fake) : 0;
    this.lvl += (target - this.lvl) * 0.25;
    const sz = s === 'interrupted' ? 0.72 : s === 'thinking' ? 0.88 : s === 'speaking' ? 1 + 0.08 * this.lvl : s === 'idle' ? 0.82 + 0.02 * Math.sin(t * 2) : 0.95;
    this.size += (sz - this.size) * 0.15;
    const N = 48, R = 46 * this.size, cx = 75, cy = 70, pts = [], halo = [];
    for (let i = 0; i < N; i++) {
      const a = i / N * Math.PI * 2, k = s === 'listening' ? 0.2 : 0.08;
      const r = R * (1 + this.lvl * k * Math.sin(a * 3 + t * 4) + 0.035 * Math.sin(a * 5 - t * 3));
      pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
      const hr = r + 8 + this.lvl * 14; halo.push([cx + hr * Math.cos(a), cy + hr * Math.sin(a)]);
    }
    const d = p => { let o = ''; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; o += i ? `Q${a[0].toFixed(1)} ${a[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}` : `M${m[0].toFixed(1)} ${m[1].toFixed(1)}`; } return o + 'Z'; };
    this.$.blob.setAttribute('d', d(pts)); this.$.halo.setAttribute('d', d(halo));
    this.$.halo.setAttribute('fill', `rgba(255,255,255,${(0.04 + this.lvl * 0.12).toFixed(3)})`);
    [...this.$.dots.children].forEach((c, i) => {                 // thinking: three lights orbit inside
      const a = t * 2.4 + i * 2.09, on = s === 'thinking';
      c.setAttribute('cx', (cx + Math.cos(a) * 18).toFixed(1)); c.setAttribute('cy', (cy + Math.sin(a) * 18).toFixed(1));
      c.setAttribute('opacity', on ? (0.35 + 0.35 * Math.sin(t * 3 + i)).toFixed(2) : '0');
    });
  }
  reset() { this.state = 'idle'; this.caption = ''; }
}
customElements.define('ai-voice-orb', AiVoiceOrb);
