const AIK = (() => {
  const BOX_W = 320, BOX_H = 272, K = 0.5;
  const css = `
.aik { position: absolute; left: 0; top: 0; width: ${BOX_W * K}px; height: ${BOX_H * K}px; }
.aik-box { position: absolute; left: 0; top: 0; width: ${BOX_W}px; height: ${BOX_H}px; transform: scale(${K}); transform-origin: 0 0; }
.aik-box > * { display: block; width: 100%; height: 100%; }
.aik-ghost { position: absolute; left: 0; top: 0; width: 9px; height: 9px; margin: -4.5px 0 0 -4.5px; border-radius: 50%; pointer-events: none; z-index: 5;
  background: radial-gradient(circle, rgba(255,255,255,.9) 0 28%, rgba(255,255,255,.28) 32% 100%); box-shadow: 0 0 0 .6px rgba(0,0,0,.4); opacity: 0; transition: opacity .25s, scale .12s; }
.aik-ghost.on { opacity: .95; }
.aik-ghost.p { scale: .72; }
`;
  document.head.append(Object.assign(document.createElement('style'), {textContent: css}));

  const T = (en, zh) => (LANG === 'zh' ? zh : en);
  const ABORT = Symbol('abort');

  /** a board card for a component: def(en, zh, dEn, dZh, build, how) with build created here */
  function card(tag, demo) {
    return stage => {
      const root = document.createElement('div'); root.className = 'aik';
      root.innerHTML = '<div class="aik-box"></div><i class="aik-ghost"></i>';
      stage.append(root);
      const box = root.firstChild, ghost = root.lastChild;
      let el, token = 0, visible = false, full = false, playing = false;
      const stop = () => {
        token++;
        playing = false;
        ghost.getAnimations().forEach(a => a.cancel());
        ghost.classList.remove('on', 'p');
      };
      const local = target => {                                   // a shadow element's centre in the card's logical px
        const r = root.getBoundingClientRect(), b = target.getBoundingClientRect(), k = root.offsetWidth / r.width;
        return [(b.left - r.left + b.width / 2) * k, (b.top - r.top + b.height / 2) * k];
      };
      const sleep = (ms, tok) => new Promise((res, rej) => setTimeout(() => (tok === token ? res() : rej(ABORT)), ms));
      const makeGhost = tok => {
        let gx = 80, gy = 80;
        const place = () => { ghost.style.transform = `translate(${gx.toFixed(2)}px, ${gy.toFixed(2)}px)`; };
        const g = {
          wait: ms => sleep(ms, tok),
          async to(target, ms = 600) {
            const [x, y] = Array.isArray(target) ? target : local(target);
            ghost.classList.add('on');
            const a = ghost.animate([{transform: `translate(${gx}px, ${gy}px)`}, {transform: `translate(${x}px, ${y}px)`}], {duration: ms, easing: 'cubic-bezier(.45,0,.2,1)', fill: 'forwards'});
            try { await sleep(ms, tok); } finally { a.cancel(); } gx = x; gy = y; place();
          },
          async tap(target, hold = 110) {
            await g.to(target); ghost.classList.add('p'); await sleep(hold, tok); ghost.classList.remove('p');
            // a click that stays inside the component (composed: false), so it never reaches the card and opens the viewer
            if (!Array.isArray(target)) target.dispatchEvent(new MouseEvent('click', {bubbles: true, composed: false, cancelable: true}));
            await sleep(80, tok);
          },
          hide() { ghost.classList.remove('on'); },
          el, T,
        };
        return g;
      };
      // Recreate the element when a demo restarts so stale async results cannot
      // overwrite a new interaction, language or preview.
      const run = async () => {
        stop();
        if (!visible) return;
        const tok = token;
        el = document.createElement(tag);
        el.setAttribute('lang', LANG);
        el.toggleAttribute('compact', !full);
        box.replaceChildren(el);
        playing = true;
        try {
          for (;;) {
            el.reset?.();
            const g = makeGhost(tok);
            await demo(g);
            if (tok !== token) return;
            g.hide();
            await sleep(900, tok);
          }
        } catch (e) { if (tok === token && e !== ABORT) console.error('[ai]', tag, e); }
      };
      const sync = () => {
        const expanded = !!root.closest('.z-inner');
        if (expanded !== full) { full = expanded; run(); }
      };
      const zoom = document.querySelector('#zoom .z-inner');
      if (zoom) new MutationObserver(sync).observe(zoom, {childList:true});
      new IntersectionObserver(([entry]) => {
        if (visible === entry.isIntersecting) return;
        visible = entry.isIntersecting;
        full = !!root.closest('.z-inner');
        if (visible) run();
        else { stop(); box.replaceChildren(); }
      }).observe(root);
      document.addEventListener('langchange', run);
      stage.restartAI = run;
      // Leave user input intact until an explicit reset.
      for (const event of ['pointerdown', 'keydown', 'wheel', 'focusin']) {
        root.addEventListener(event, e => {
          if (full && playing && e.isTrusted) stop();
        }, {capture:true, passive:true});
      }
    };
  }
  return {card};
})();
