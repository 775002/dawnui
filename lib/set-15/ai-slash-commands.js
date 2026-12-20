/* <ai-slash-commands> — AI Moments 02 · Slash Commands 斜杠命令.
   Type "/" at the start of the box and a menu of actions rises above it. Keep typing and it filters, with the
   matching letters lit; ↑ ↓ move, Enter or Tab picks, Esc closes. The chosen action becomes a chip at the front of
   your message, so you can see what you asked for, and Backspace on an empty box removes it.
   el.commands = [{id, name, desc, icon}]; event 'command' {id}. Attribute lang="en|zh". Self-contained. */
class AiSlashCommands extends HTMLElement {
  static usage = 'el.commands = [{id: "sum", name: "Summarize", desc: "Shorten this", icon: "≡"}]; el.addEventListener("command", e => …)';
  static notes = [
    ['<b>Filters as you type:</b> matching letters are lit, and the list closes up on springs.', '<b>边输入边筛选：</b>匹配的字母高亮，列表弹性收拢。'],
    ['<b>Fully keyboard:</b> ↑ ↓ to move, Enter or Tab to pick, Esc to close — the menu is an ARIA listbox.', '<b>完全可用键盘：</b>↑ ↓ 移动，回车或 Tab 选择，Esc 关闭；菜单是 ARIA listbox。'],
    ['<b>The choice stays visible:</b> it becomes a chip at the front of the message; Backspace removes it.', '<b>选择看得见：</b>变成消息前面的标签，退格即可删除。'],
  ];
  static snippet = `// "/" at the start opens the menu; what follows filters it
const m = input.value.match(/^\\/(\\S*)$/);
this.open = !!m; this.query = m ? m[1].toLowerCase() : '';
const hits = this.commands.filter(c => c.name.toLowerCase().includes(this.query));

// light the letters that matched
li.innerHTML = name.replace(new RegExp(\`(\${escape(query)})\`, 'i'), '<mark>$1</mark>');

// keyboard: an ARIA listbox the input controls
input.setAttribute('aria-activedescendant', \`cmd-\${this.sel}\`);
if (e.key === 'ArrowDown') this.sel = (this.sel + 1) % hits.length;
if (e.key === 'Enter' || e.key === 'Tab') this.pick(hits[this.sel]);`;
  static words = {
    en: {ph: 'Type / for actions', cmds: [['sum', 'Summarize', 'Shorten what is selected', '≡'], ['tr', 'Translate', 'Into another language', '文'], ['ex', 'Explain', 'In plain words', '?'], ['todo', 'To-do list', 'Turn it into tasks', '☐'], ['tbl', 'Table', 'Put it in rows and columns', '▦']], none: 'No action matches'},
    zh: {ph: '输入 / 调出操作', cmds: [['sum', '总结', '把选中的内容缩短', '≡'], ['tr', '翻译', '翻成另一种语言', '文'], ['ex', '解释', '用大白话说清楚', '?'], ['todo', '待办清单', '变成一条条任务', '☐'], ['tbl', '表格', '整理成行和列', '▦']], none: '没有匹配的操作'},
  };
  static get observedAttributes() { return ['lang']; }
  constructor() {
    super();
    this.attachShadow({mode: 'open'}).innerHTML = `<style>
      :host { display: block; font: 14px/1.4 var(--font, system-ui, sans-serif); color: #ececec; }
      .card { height: 100%; box-sizing: border-box; padding: 12px 14px; background: linear-gradient(180deg, #1b1b1b, #141414); display: flex; flex-direction: column; justify-content: flex-end; gap: 8px; position: relative; }
      .menu { list-style: none; margin: 0; padding: 5px; border-radius: 12px; background: #222; box-shadow: 0 10px 24px rgba(0,0,0,.55), inset 0 0 0 1px #333; display: grid; gap: 1px;
        transform-origin: 50% 100%; transition: opacity .16s, transform .22s cubic-bezier(.2,1.3,.4,1); }
      :host(:not([open])) .menu { opacity: 0; transform: translateY(6px) scale(.97); pointer-events: none; }
      .menu li { display: flex; align-items: center; gap: 10px; padding: 0 8px; height: 30px; border-radius: 8px; cursor: pointer; overflow: hidden; transition: height .2s, opacity .2s, background .12s; }
      .menu li.gone { height: 0; opacity: 0; }
      .menu li.on { background: #f2f2f2; color: #111; }
      .menu li .ic { width: 20px; height: 20px; border-radius: 6px; background: #2e2e2e; color: #e6e6e6; display: grid; place-items: center; font-size: 12px; flex: none; }
      .menu li.on .ic { background: #111; color: #f2f2f2; }
      .menu li b { font-weight: 600; font-size: 13px; } .menu li span { font-size: 12px; color: #8a8a8a; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .menu li.on span { color: #555; }
      mark { background: none; color: inherit; text-decoration: underline 2px; text-underline-offset: 3px; }
      .none { font-size: 12px; color: #7a7a7a; padding: 6px 8px; display: none; } :host([empty]) .none { display: block; }
      .box { border-radius: 16px; background: #202020; box-shadow: inset 0 0 0 1px #333; padding: 0 10px; height: 42px; display: flex; align-items: center; gap: 8px; }
      .chip { display: none; align-items: center; gap: 5px; height: 24px; padding: 0 9px; border-radius: 12px; background: #f2f2f2; color: #111; font-size: 12.5px; font-weight: 600; flex: none; }
      :host([cmd]) .chip { display: inline-flex; }
      input { all: unset; flex: 1; min-width: 0; font: inherit; color: #f0f0f0; } input::placeholder { color: #6e6e6e; }
      :host([xray]) [data-x] { outline: 1px dashed rgba(176,176,176,.85); outline-offset: 2px; position: relative; }
      :host([xray]) [data-x]::after { content: attr(data-x); position: absolute; right: 0; top: -15px; z-index: 3; font: 10px/14px ui-monospace, Menlo, Consolas, monospace; color: #c6c6c6; background: #171717; padding: 0 4px; border-radius: 3px; white-space: nowrap; pointer-events: none; }
      /* compact: the board tile — one clear moment, larger parts, few words */
      :host([compact]) .card { background: none; padding: 40px 14px 14px; }
      :host([compact]) .card { gap: 10px; }
      :host([compact]) .menu li { height: 40px; font-size: 17px; gap: 12px; }
      :host([compact]) .menu li b { font-size: 17px; } :host([compact]) .menu li span { display: none; }
      :host([compact]) .menu li .ic { width: 28px; height: 28px; font-size: 15px; }
      :host([compact]) .menu li:nth-child(n+4) { display: none; }
      :host([compact]) .box { height: 52px; border-radius: 26px; font-size: 18px; padding: 0 16px; }
      :host([compact]) .box input { font-size: 18px; }
      :host([compact]) .chip { height: 32px; font-size: 16px; padding: 0 12px; border-radius: 16px; }
    </style>
    <div class="card"><ul class="menu" role="listbox" data-x="filters · springs"></ul><div class="none"></div>
      <div class="box" data-x="↑ ↓ Enter Esc"><span class="chip"></span><input role="combobox" aria-autocomplete="list" aria-expanded="false"></div></div>`;
    const $ = s => this.shadowRoot.querySelector(s);
    this.$ = {menu: $('.menu'), input: $('input'), chip: $('.chip'), none: $('.none')};
    this.sel = 0; this.hits = [];
    this.$.input.addEventListener('input', () => this.update());
    this.$.input.addEventListener('keydown', e => this.key(e));
  }
  get w() { return AiSlashCommands.words[this.getAttribute('lang') === 'zh' ? 'zh' : 'en']; }
  get commands() { return this._cmds || this.w.cmds.map(([id, name, desc, icon]) => ({id, name, desc, icon})); }
  set commands(c) { this._cmds = c; this.render(); }
  attributeChangedCallback() { this.render(); }
  connectedCallback() { this.render(); }
  render() {
    if (!this.$) return;
    this.$.input.placeholder = this.w.ph; this.$.none.textContent = this.w.none;
    this.$.menu.innerHTML = this.commands.map((c, i) => `<li role="option" id="cmd-${i}" data-i="${i}"><span class="ic">${c.icon}</span><b></b><span></span></li>`).join('');
    [...this.$.menu.children].forEach((li, i) => { li.querySelector('span:last-child').textContent = this.commands[i].desc; li.addEventListener('pointerdown', e => { e.preventDefault(); this.pick(this.commands[i]); }); });
    const picked = this.commands.find(c => c.id === this.getAttribute('cmd')); this.$.chip.textContent = picked ? `/${picked.name}` : '';
    this.update();
  }
  update() {
    const m = this.$.input.value.match(/^\/(\S*)$/), open = !!m && !this.hasAttribute('cmd');
    const q = m ? m[1].toLowerCase() : '';
    this.toggleAttribute('open', open); this.$.input.setAttribute('aria-expanded', String(open));
    this.hits = [];
    [...this.$.menu.children].forEach((li, i) => {
      const c = this.commands[i], hit = c.name.toLowerCase().includes(q) || c.id.startsWith(q);
      li.classList.toggle('gone', !hit); if (hit) this.hits.push(i);
      const esc = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      li.querySelector('b').innerHTML = q ? c.name.replace(new RegExp(`(${esc})`, 'i'), '<mark>$1</mark>') : c.name;
    });
    this.toggleAttribute('empty', open && !this.hits.length);
    this.sel = Math.min(this.sel, Math.max(0, this.hits.length - 1)); this.mark();
  }
  mark() { [...this.$.menu.children].forEach((li, i) => li.classList.toggle('on', i === this.hits[this.sel])); if (this.hits.length) this.$.input.setAttribute('aria-activedescendant', `cmd-${this.hits[this.sel]}`); }
  key(e) {
    if (e.key === 'Backspace' && !this.$.input.value && this.hasAttribute('cmd')) { this.removeAttribute('cmd'); this.render(); return; }
    if (!this.hasAttribute('open')) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); const n = this.hits.length; if (n) { this.sel = (this.sel + (e.key === 'ArrowDown' ? 1 : n - 1)) % n; this.mark(); } }
    else if ((e.key === 'Enter' || e.key === 'Tab') && this.hits.length) { e.preventDefault(); this.pick(this.commands[this.hits[this.sel]]); }
    else if (e.key === 'Escape') { this.$.input.value = ''; this.update(); }
  }
  pick(c) {
    this.setAttribute('cmd', c.id); this.$.input.value = ''; this.sel = 0; this.render();
    this.$.chip.animate([{transform: 'scale(.6)', opacity: 0}, {transform: 'none', opacity: 1}], {duration: 320, easing: 'cubic-bezier(.2,1.5,.4,1)'});
    this.dispatchEvent(new CustomEvent('command', {detail: {id: c.id}, bubbles: true, composed: true}));
  }
  reset() { this.removeAttribute('cmd'); this.$.input.value = ''; this.sel = 0; this.render(); }
}
customElements.define('ai-slash-commands', AiSlashCommands);
