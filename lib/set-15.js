/* DawnUI · 09 智能 / AI. Load each custom element on demand. */
(() => {
  if (typeof UIM === 'undefined' || typeof AIK === 'undefined') return;
  const T = (en, zh) => (LANG === 'zh' ? zh : en);
  const sh = (el, s) => el.shadowRoot.querySelector(s);
  const shAll = (el, s) => [...el.shadowRoot.querySelectorAll(s)];
  const until = async (g, test, ms = 15000) => { for (let t = 0; t < ms && !test(); t += 200) await g.wait(200); };
  /** type into an input inside a component, one character at a time */
  const type = async (g, input, text, cps = 14) => {
    for (const ch of text) { input.value += ch; input.dispatchEvent(new Event('input', {bubbles: true})); await g.wait(1000 / cps * (ch === ' ' ? 1.5 : 1)); }
  };
  const key = (input, k) => input.dispatchEvent(new KeyboardEvent('keydown', {key: k, bubbles: true, cancelable: true}));
  const runs = {};
  const n = id => (runs[id] = (runs[id] || 0) + 1) - 1;               // how many times this card's demo has run

  const CARDS = [];
  const C = (tag, en, zh, dEn, dZh, how, demo) => CARDS.push({tag, en, zh, dEn, dZh, how, demo});

  // ───────────── A · 提问 Ask
  C('ai-prompt-composer', 'Prompt Composer', '输入框',
    'The box grows with your text, Enter sends (Shift+Enter for a new line), what you send rises into the conversation, and Send becomes Stop in the same place.',
    '输入框随文字长高，回车发送（Shift+回车换行），发出的内容升入对话，「发送」在原位变成「停止」。',
    ['Type · Enter to send · Shift+Enter for a new line', '输入 · 回车发送 · Shift+回车换行'],
    async g => {
      const el = g.el, ta = sh(el, 'textarea');
      await g.wait(800); await g.to(sh(el, '.box'));
      await type(g, ta, T('Plan 3 slow days in Kyoto', '帮我安排京都悠闲三日'), 14);
      await g.wait(600); await g.tap(sh(el, '.go')); await g.wait(1800);
      el.reply(T('Here’s a relaxed plan: Day 1 Higashiyama on foot…', '这是一份悠闲的安排：第一天步行逛东山……')); await g.wait(900); el.done(); await g.wait(1400);
    });
  C('ai-slash-commands', 'Slash Commands', '斜杠命令',
    'Type “/” and a menu of actions rises; keep typing to filter, ↑ ↓ and Enter to pick. The choice becomes a chip at the front of your message.',
    '输入「/」弹出操作菜单；继续输入即可筛选，↑ ↓ 和回车选择。选中的操作变成消息前面的标签。',
    ['Type / · keep typing to filter · Enter', '输入 / · 继续输入筛选 · 回车'],
    async g => {
      const el = g.el, inp = sh(el, 'input');
      await g.wait(800); await g.to(sh(el, '.box'));
      await type(g, inp, '/', 4); await g.wait(1100);
      await type(g, inp, T('tr', '翻'), 6); await g.wait(900);
      key(inp, 'Enter'); await g.wait(700);
      await type(g, inp, T('this note into Japanese', '把这段笔记翻成日语'), 16); await g.wait(1800);
    });
  C('ai-at-context', '@ Context', '引用上下文',
    'Type “@” to bring a file or a person into the conversation. Each becomes a chip showing its share of the AI’s memory, and the meter shows the total before you send.',
    '输入「@」把文件或联系人带进对话。每一项都变成标签并显示占用的记忆份额，发送前顶部就能看到总量。',
    ['Type @ · pick · remove a chip', '输入 @ · 选择 · 移除标签'],
    async g => {
      const el = g.el, inp = sh(el, 'input');
      await g.wait(800); await g.to(sh(el, '.box'));
      await type(g, inp, '@', 4); await g.wait(900); key(inp, 'Enter'); await g.wait(1000);
      await type(g, inp, '@', 4); await g.wait(500); await type(g, inp, T('bud', '预'), 6); await g.wait(800); key(inp, 'Enter'); await g.wait(1500);   // a big sheet: the meter turns amber
      await g.tap(shAll(el, '.chip button')[1]); await g.wait(1400);
    });
  C('ai-file-drop', 'File Drop', '拖入文件',
    'Each dropped file shows two honest waits — uploading, then reading — and ends with what the AI understood (“18 pages · 4 tables”). Real files dropped on it work too.',
    '每个拖入的文件都分两段真实地等待——先上传、再阅读——最后说明 AI 读懂了什么（「18 页 · 4 张表」）。真实文件拖进来也可以。',
    ['Drop files on the zone', '把文件拖到区域里'],
    async g => {
      const el = g.el;
      await g.wait(900); await g.to(sh(el, '.zone')); el.toggleAttribute('over', true); await g.wait(500); el.toggleAttribute('over', false);
      el.add({name: T('Q3-report.pdf', 'Q3 报告.pdf'), size: 2.4e6, summary: T('18 pages · 4 tables · revenue up 12%', '18 页 · 4 张表 · 营收增长 12%')}); await g.wait(700);
      el.add({name: T('Budget-2027.xlsx', '2027 预算.xlsx'), size: 860e3, summary: T('3 sheets · 214 rows', '3 个工作表 · 214 行'), ms: 1100}); await g.wait(5200);
    });
  C('ai-voice-orb', 'Voice Orb', '语音球',
    'Listening, its edge moves with your voice; thinking, light circles inside; speaking, it breathes; talk over it and it gives way at once.',
    '听的时候边缘随你的声音起伏；想的时候光点环绕；说的时候在呼吸；你一插话它就立刻让开。',
    ['Tap to talk · tap while it speaks to interrupt', '点一下说话 · 它说话时点一下即可打断'],
    async g => {
      const el = g.el, orb = sh(el, 'svg');
      await g.wait(900); await g.tap(orb);                                                   // listening
      const said = T('What’s the weather in Kyoto this weekend?', '这个周末京都天气怎么样？');
      for (let i = 1; i <= 6; i++) { el.caption = said.slice(0, Math.round(said.length * i / 6)); await g.wait(320); }
      await g.wait(400); el.state = 'thinking'; await g.wait(1400);
      el.state = 'speaking'; el.caption = T('Cold and clear: 4 to 11 degrees, no rain until…', '晴冷：4 到 11 度，周日之前都不会下雨……'); await g.wait(1900);
      await g.tap(orb); el.caption = ''; await g.wait(2000);                                  // interrupted: it gives way
    });
  C('ai-model-picker', 'Model Picker', '模型选择',
    'Speed, depth and cost on every option, on the same scale, and a line saying what your choice means for one answer. A sliding highlight marks the choice.',
    '每个选项都用同一刻度显示速度、深度和成本，底部一行说明这次选择对一次回答意味着什么。滑动的高亮标出所选。',
    ['Tap a model · or use the arrow keys', '点选模型 · 或用方向键'],
    async g => {
      const el = g.el, rows = () => shAll(el, '.row');
      await g.wait(1000); await g.tap(rows()[2]); await g.wait(1500); await g.tap(rows()[0]); await g.wait(1500); await g.tap(rows()[1]); await g.wait(1200);
    });
  C('ai-smart-starters', 'Smart Starters', '智能开场',
    'Suggestions that fit what you’re looking at. Tapping one fills the box but never sends it, so you can change a word first.',
    '贴合你正在看的内容的建议。点一下只会填进输入框，不会直接发送，你还可以先改几个字。',
    ['Tap a suggestion · switch what you’re looking at', '点一条建议 · 切换正在看的内容'],
    async g => {
      const el = g.el;
      await g.wait(1000); await g.tap(shAll(el, '.chip')[1]); await g.wait(1400);
      await g.tap(shAll(el, '.ctx button')[1]); await g.wait(1300);                          // the calendar: new suggestions
      await g.tap(shAll(el, '.chip')[0]); await g.wait(1600);
    });
  C('ai-context-meter', 'Context Meter', '上下文用量',
    'How full the AI’s memory is, by source, and which messages will be forgotten first — before they are. “Summarize older messages” gives the room back.',
    'AI 的记忆用了多少、被谁占用，以及哪些消息会最先被忘掉——在真正忘掉之前就标出来。「总结较早的消息」可以把空间要回来。',
    ['Watch it fill · tap Summarize', '看它填满 · 点「总结」'],
    async g => {
      const el = g.el;
      const msgs = T('Plan a trip to Kyoto|Here is a 3-day plan…|Add a day in Nara|Updated plan with Nara…|What about ryokans?|Three ryokans under ¥1,500…', '规划一次京都之旅|这是三天的安排……|加一天去奈良|已加入奈良……|日式旅馆怎么选？|三家 ¥1,500 以内的旅馆……').split('|');
      const tk = [180, 1100, 160, 1250, 170, 1200];
      await g.wait(700);
      for (let i = 0; i < msgs.length; i++) { el.add(msgs[i], tk[i]); await g.wait(650); }
      await g.wait(900); await g.tap(sh(el, 'button')); await g.wait(2200);
    });
  C('ai-mode-switch', 'Mode Switch', '模式切换',
    'Ask, Plan or Act — and the list of what each may do updates in place: allowed, asks first, or not allowed. Only the lines that change light up.',
    '提问、计划、执行——下方的权限清单原地更新：允许、先问你、不允许。只有发生变化的行会亮一下。',
    ['Tap a mode · or ← →', '点模式 · 或 ← →'],
    async g => {
      const el = g.el, b = () => shAll(el, '.seg button');
      await g.wait(1000); await g.tap(b()[1]); await g.wait(1700); await g.tap(b()[2]); await g.wait(2000); await g.tap(b()[0]); await g.wait(1300);
    });
  C('ai-point-ask', 'Point & Ask', '圈选提问',
    'Drag a box over part of a chart and ask about just that part. Everything outside dims, and the answer stays pinned beside the box.',
    '在图上框出一块，只就这一块提问。框外变暗，答案钉在框旁边。',
    ['Drag a box · ask · Enter', '拖出一个框 · 提问 · 回车'],
    async g => {
      const el = g.el, img = sh(el, '.img');
      await g.wait(900);
      const r = img.getBoundingClientRect(), k = 150 / el.closest('.aik').getBoundingClientRect().width, at = (x, y) => [(r.left - el.closest('.aik').getBoundingClientRect().left + r.width * x) * k, (r.top - el.closest('.aik').getBoundingClientRect().top + r.height * y) * k];
      await g.to(at(0.64, 0.12), 500); el.start();
      for (let i = 1; i <= 10; i++) { const u = i / 10; el.drawTo({x: 0.64, y: 0.12}, {x: 0.64 + 0.1 * u, y: 0.12 + 0.85 * u}); await g.wait(45); }
      el.finish(); await g.wait(500);
      await type(g, sh(el, 'input'), T('Why the spike here?', '这里为什么突然变高？'), 16); await g.wait(400);
      el.answer(T('Week 10: the newsletter went out on Tuesday — sign-ups doubled for two days.', '第 10 周：周二发了通讯，之后两天注册数翻倍。')); await g.wait(2600);
    });
  C('ai-prompt-recall', 'Prompt Recall', '历史提问',
    'Press ↑ in an empty box and your earlier prompts fan out above it, newest nearest. Walk through them, and Enter brings one back to edit.',
    '在空输入框按 ↑，之前的提问在上方展开，最新的最近。上下切换，回车把它放回输入框修改。',
    ['↑ in the empty box · ↑ ↓ · Enter · Esc', '空输入框里按 ↑ · ↑ ↓ · 回车 · Esc'],
    async g => {
      const el = g.el, inp = sh(el, 'input');
      await g.wait(900); await g.to(sh(el, '.box'));
      el.press('ArrowUp'); await g.wait(900); el.press('ArrowUp'); await g.wait(900); el.press('Enter'); await g.wait(900);
      inp.value = inp.value.replace(T('Kyoto', '京都'), T('Osaka', '大阪')); inp.animate([{color: '#c6c6c6'}, {color: '#f0f0f0'}], 600); await g.wait(1800);
    });
  C('ai-answer-style', 'Answer Style', '回答风格',
    'Pick a length and a tone and the answer is previewed in the new style right where it was, with how many words it gained or lost. Nothing changes until you choose.',
    '选择长短和语气，回答在原位预览新风格，并显示增减了多少字。你确认之前什么都不会改。',
    ['Tap a length or a tone · Use this / Keep original', '点长短或语气 · 就用这个 / 保留原文'],
    async g => {
      const el = g.el;
      await g.wait(1100); await g.tap(shAll(el, '.sl button')[0]); await g.wait(1700);
      await g.tap(shAll(el, '.st button')[1]); await g.wait(1700);
      await g.tap(sh(el, n('style') % 2 ? '.keep' : '.use')); await g.wait(1400);
    });

  // ───────────── B · 工作 Work
  C('ai-honest-thinking', 'Honest Thinking', '真实思考',
    'Instead of a spinner: what it is doing now, what it has done (each step with its time), how long it has taken, and a Stop that keeps the work. Finished, it folds into one line.',
    '不再只是转圈：正在做什么、做完了什么（每步各有用时）、一共用了多久，还有保留成果的「停止」。完成后折叠成一行。',
    ['Watch it work · tap Stop · tap the summary', '看它工作 · 点「停止」 · 点摘要'],
    async g => {
      const el = g.el, run = n('think');
      const steps = T('Reading your question|Searching 3 airline sites|Comparing 41 fares|Checking baggage rules|Writing the answer', '理解你的问题|搜索 3 个航司网站|比较 41 个票价|核对行李规定|整理回答').split('|');
      const ms = [900, 1700, 1400, 1100, 900];
      await g.wait(700); el.start();
      for (let i = 0; i < steps.length; i++) {
        el.step(steps[i]);
        if (run % 2 === 1 && i === 2) { await g.wait(700); await g.tap(sh(el, '.stop')); await g.wait(2800); return; }
        await g.wait(ms[i]);
      }
      el.done(); await g.wait(1500);
      await g.tap(sh(el, '.sum')); await g.wait(2200); await g.tap(sh(el, '.sum')); await g.wait(1200);
    });
  C('ai-agent-timeline', 'Agent Timeline', '任务时间线',
    'The whole plan shows before it runs. A rail fills step by step; a step that fails says why and retries in place; at the end it folds into one line of dots.',
    '运行之前先列出整个计划。轨道一步步填满；失败的步骤说明原因并原地重试；结束后折叠成一行圆点。',
    ['Watch it run · tap the summary to open it', '看它运行 · 点摘要展开'],
    async g => {
      const el = g.el;
      el.plan(T('Find 3 quiet ryokan|Check December rooms|Compare prices|Hold the best room|Email you the shortlist', '找 3 家安静的旅馆|查询十二月空房|比较价格|预留最合适的房间|把候选清单发给你').split('|'), T('Booking a ryokan in Kyoto', '预订京都旅馆'));
      await g.wait(1200); el.next(); await g.wait(1100); el.next(); await g.wait(1000);
      el.fail(T('Site timed out', '网站超时')); await g.wait(1400); el.retry(); await g.wait(1300);
      el.next(); await g.wait(1000); el.next(); await g.wait(900); el.next(); await g.wait(900); el.finish(); await g.wait(1500);
      await g.tap(sh(el, '.sum')); await g.wait(2600); await g.tap(sh(el, '.sum')); await g.wait(1000);
    });
  C('ai-tool-call', 'Tool Call', '工具调用',
    'Each tool it uses gets one honest row: what it called, the exact query, how long it took and how much came back. Tap a row for the raw request and response.',
    '每次调用工具都有一行如实的记录：用了什么、原样的查询、用了多久、拿回多少。点一行即可看到原始请求和返回。',
    ['Tap a row to see the raw data', '点一行查看原始数据'],
    async g => {
      const el = g.el;
      await g.wait(600);
      const a = el.call({kind: 'search', label: T('Searching the web', '正在搜索网页'), done: T('Searched the web', '搜索了网页'), detail: T('“quiet ryokan gion december”', '“祇园 安静 旅馆 十二月”'),
        count: T('8 results', '8 条'), sources: [['b', '#c6c6c6'], ['j', '#d5d5d5'], ['t', '#bfbfbf']],
        raw: {request: {tool: 'web_search', query: T('quiet ryokan gion december', '祇园 安静 旅馆 十二月'), max_results: 8}, response: {results: 8, top: [{title: 'Gion Hatanaka', rating: 4.7}, {title: 'Yoshida-sanso', rating: 4.8}]}}});
      await g.wait(1500); el.finish(a); await g.wait(500);
      const b = el.call({kind: 'weather', label: T('Checking the weather', '正在查询天气'), done: T('Checked the weather', '查询了天气'), detail: T('Kyoto · 12–15 Dec', '京都 · 12 月 12–15 日'),
        count: T('4 days', '4 天'), raw: {request: {tool: 'get_forecast', city: 'Kyoto', from: '2026-12-12', days: 4}, response: {low_c: 3, high_c: 11, rain_chance: 0.1}}});
      await g.wait(1100); el.finish(b); await g.wait(500);
      const c = el.call({kind: 'calendar', label: T('Reading your calendar', '正在读取日历'), done: T('Read your calendar', '读取了日历'), detail: T('12–15 Dec', '12 月 12–15 日'),
        count: T('2 clashes', '2 处冲突'), raw: {request: {tool: 'calendar.list', from: '2026-12-12', to: '2026-12-15'}, response: {events: 2, clashes: [{title: T('Team review', '团队评审'), day: 'Fri'}]}}});
      await g.wait(900); el.finish(c); await g.wait(900);
      await g.tap(shAll(el, '.row')[0]); await g.wait(2600); await g.tap(shAll(el, '.row')[1]); await g.wait(2200); await g.tap(shAll(el, '.row')[1]); await g.wait(900);
    });
  C('ai-approval-gate', 'Approval Gate', '执行确认',
    'Before an agent sends, spends or deletes, it stops and shows exactly what will happen. Deny is the safe default; Allow once shows real progress and leaves a short undo.',
    '代理在发送、花钱或删除之前先停下，清楚展示将要发生什么。「拒绝」是安全默认；允许后显示真实进度，并保留短暂的撤回时间。',
    ['Tap the recipients · Allow once · Undo · or Deny', '点收件人 · 允许这一次 · 撤回 · 或拒绝'],
    async g => {
      const el = g.el, run = n('gate');
      el.request = {
        agent: T('Assistant · sending your report', '助手 · 正在发送报告'), title: T('Send “Q3 report” to 12 people?', '把《Q3 报告》发给 12 个人？'),
        who: T('Design team', '设计组'), count: 12, names: ['Mia', 'Leo', 'Ana', 'Kai', 'Zoe'],
        subject: T('Q3 report — numbers and next steps', 'Q3 报告：数据与下一步'), body: T('Hi all, the Q3 numbers are in…', '大家好，Q3 的数据出来了……'),
        file: 'Q3-report.pdf · 2.4 MB', warning: T('It can’t be unsent after 10 seconds', '10 秒后无法撤回'),
      };
      await g.wait(1100); await g.tap(sh(el, '.who')); await g.wait(1500); await g.tap(sh(el, '.who')); await g.wait(500);
      if (run % 2 === 1) { await g.tap(sh(el, '.deny')); await g.wait(2600); return; }
      await g.tap(sh(el, '.ok')); await until(g, () => el.getAttribute('phase') === 'sent'); await g.wait(1600);
      await g.tap(sh(el, '.un')); await g.wait(2200);
    });
  C('ai-agent-cursor', 'Agent Cursor', '代理光标',
    'When an agent works a web page for you, you see its hand: its own pointer marked “AI”, a numbered mark at every click, a caption for each step, and Take over to stop it at once.',
    '代理替你操作网页时，你能看见它的手：带「AI」标记的独立指针、每次点击留下的编号、每一步的说明，以及立即叫停的「接管」。',
    ['Watch it work · tap Take over', '看它操作 · 点「接管」'],
    async g => {
      const el = g.el, run = n('cursor');
      await g.wait(700);
      await el.type('to', T('Kyoto', '京都'), T('Typing the destination', '输入目的地')); await g.wait(150);
      await el.click('d2', T('Picking Saturday', '选择周六')); await g.wait(150);
      if (run % 2 === 1) { await g.tap(sh(el, '.take')); await g.wait(2800); return; }
      await el.click('go', T('Searching for trains', '搜索车次')); await g.wait(300);
      await el.click('r1', T('Earliest arrival: Nozomi 7', '最早到达：希望 7 号')); await g.wait(150);
      el.finish(T('Found 2 trains · you choose', '找到 2 班车 · 由你决定')); await g.wait(2600);
    });
  C('ai-plan-review', 'Plan Review', '计划审阅',
    'Before a long task it writes its plan and waits. Drag steps into a better order, skip what you don’t want, watch the estimate change, then press Start yourself.',
    '执行长任务之前，它先写出计划并等待。拖动调整顺序，跳过不需要的步骤，看预计时间随之变化，然后由你按下「开始」。',
    ['Drag a grip (or Alt+↑ ↓) · Skip · Start', '拖动把手（或 Alt+↑ ↓） · 跳过 · 开始'],
    async g => {
      const el = g.el;
      await el.write(LANG === 'zh'
        ? [{text: '搜索京都的旅馆', min: 2}, {text: '查询十二月空房', min: 1}, {text: '比较价格和评价', min: 3}, {text: '对照你的日历', min: 1}, {text: '预留最合适的房间', min: 1}]
        : [{text: 'Search ryokan in Kyoto', min: 2}, {text: 'Check December rooms', min: 1}, {text: 'Compare prices and reviews', min: 3}, {text: 'Check against your calendar', min: 1}, {text: 'Hold the best room', min: 1}]);
      await g.wait(900);
      let rows = shAll(el, 'li');
      await g.to(rows[3].querySelector('.grip')); await g.wait(300);
      el.move(3, 0); await g.to(rows[0].querySelector('.grip'), 450); await g.wait(1100);
      rows = shAll(el, 'li');
      await g.tap(rows[3].querySelector('.sk')); await g.wait(1500);
      await g.tap(sh(el, '.go')); await g.wait(2400);
    });
  C('ai-parallel-agents', 'Parallel Agents', '并行任务',
    'Several helpers work at once, each in its own lane with its own step, progress and stop. When the last one finishes, their results travel down and merge into one answer.',
    '多个助手同时工作，每个一条通道，各有当前步骤、进度和停止键。最后一个完成后，结果移到下方合成一个答案。',
    ['Watch the lanes · stop one with ×', '看各条通道 · 用 × 停掉一个'],
    async g => {
      const el = g.el, run = n('par');
      await g.wait(600);
      el.run([
        {name: T('Flights', '机票'), steps: T('Searching 3 airlines|Comparing 41 fares|Checking baggage', '搜索 3 家航司|比较 41 个票价|核对行李规定').split('|'), result: T('¥3,800 · 1 stop', '¥3,800 · 转 1 次'), ms: 3600},
        {name: T('Hotels', '酒店'), steps: T('Searching Gion|Reading 120 reviews|Checking rooms', '搜索祇园一带|阅读 120 条评价|查询空房').split('|'), result: T('Gion · ¥18,500', '祇园 · ¥18,500'), ms: 5200},
        {name: T('Weather', '天气'), steps: T('Getting the forecast|Reading averages', '获取天气预报|查询历年均值').split('|'), result: '3–11 °C', ms: 2400},
      ]);
      if (run % 2 === 1) { await g.wait(1500); await g.tap(shAll(el, '.x')[1]); }
      await until(g, () => el.getAttribute('state') === 'done'); await g.wait(2800);
    });
  C('ai-redirect', 'Redirect', '中途改向',
    'Type a new instruction while it works: it pauses at once, marks where you spoke, crosses out the steps that no longer fit, slides in new ones and carries on.',
    '它工作时直接输入新的指示：它立即暂停，标出你插话的位置，划掉不再合适的步骤，加入新步骤，然后继续。',
    ['Type a new instruction · Enter', '输入新的指示 · 回车'],
    async g => {
      const el = g.el, inp = sh(el, 'input');
      el.plan(T('Search 40 hotels in Kyoto|Filter by rating|Compare prices|Pick the top 3', '搜索京都 40 家酒店|按评分筛选|比较价格|选出前三名').split('|'), T('Finding you a hotel', '为你找酒店'));
      await g.wait(1300); el.advance(); await g.wait(900);
      await g.to(sh(el, '.bar')); await type(g, inp, T('Only near Gion, under ¥20,000', '只要祇园附近，¥20,000 以内'), 16); await g.wait(400);
      key(inp, 'Enter'); await g.wait(1100);
      el.replan(T('Keep only the Gion area|Drop rooms over ¥20,000|Compare prices|Pick the top 3', '只保留祇园一带|去掉 ¥20,000 以上的房间|比较价格|选出前三名').split('|'));
      await g.wait(1600); el.advance(); await g.wait(1100); el.advance(); await g.wait(1800);
    });
  C('ai-background-job', 'Background Job', '后台任务',
    'A long job shrinks into a small pill with a progress ring, and you keep working on your page. When it’s done, the pill taps you once and opens on click.',
    '耗时的任务缩成一个带进度环的小药丸，你可以继续编辑页面。完成时它轻轻提醒一次，点开即可查看。',
    ['Run in background · keep writing · open the pill', '转到后台 · 继续写 · 点开药丸'],
    async g => {
      const el = g.el, ta = sh(el, 'textarea');
      el.start({title: T('Making your slide deck', '正在制作幻灯片'), total: 12});
      let i = 1; for (; i <= 3; i++) { await g.wait(450); el.progress(i); }
      await g.tap(sh(el, '.bg')); await g.wait(500); await g.to(ta);
      let k = 0;
      for (const ch of T('Day 1: Higashiyama on foot\nDay 2: Arashiyama, early', '第一天：步行逛东山\n第二天：一早去岚山')) {
        ta.value += ch; await g.wait(ch === '\n' ? 400 : 75);
        if (++k % 5 === 0 && i <= 11) el.progress(i++);
      }
      while (i <= 11) { await g.wait(300); el.progress(i++); }
      await g.wait(300); el.finish(); await g.wait(1700);
      await g.tap(sh(el, '.job')); await g.wait(2400);
    });
  C('ai-budget-guard', 'Budget Guard', '用量护栏',
    'What the agent has spent against your limit, and what the next step will cost before it takes it. A step that would cross the line waits for you; Stop here is the default.',
    '代理已经花了多少、离上限还有多远，下一步要花多少也提前显示。会超出上限的步骤先等你决定，「到此为止」是默认选项。',
    ['Watch the bar · Stop here or Allow once', '看进度条 · 到此为止或允许一次'],
    async g => {
      const el = g.el, run = n('budget');
      el.limit = 1; el.reset();
      const steps = T('Searched 3 airline sites|Compared 41 fares|Checked baggage rules', '搜索了 3 家航司网站|比较了 41 个票价|核对了行李规定').split('|'), cost = [0.18, 0.31, 0.12];
      await g.wait(700);
      for (let i = 0; i < 3; i++) { el.ask(cost[i], steps[i]); await g.wait(900); el.spend(cost[i], steps[i]); await g.wait(700); }
      el.ask(0.45, T('Read 40 hotel reviews', '阅读 40 条酒店评价')); await g.wait(1600);
      if (run % 2 === 1) { await g.tap(sh(el, '.stop')); await g.wait(2600); return; }
      await g.tap(sh(el, '.allow')); await g.wait(800); el.spend(0.45, T('Read 40 hotel reviews', '阅读了 40 条酒店评价')); await g.wait(2400);
    });
  C('ai-error-recover', 'Error & Recover', '出错恢复',
    'When a tool fails it says so in plain words: what failed, why, whether it was your fault, and what it kept. Then two ways forward: try again, or another way to the same goal.',
    '工具出错时用大白话说明：什么失败了、为什么、是不是你的问题、保留了什么。然后给出两条路：再试一次，或换个方法达到同样的目的。',
    ['Details · Try again · Another way', '详情 · 再试一次 · 换个方法'],
    async g => {
      const el = g.el;
      el.run(T('Booking Gion Hatanaka · 12–15 Dec', '预订祇园畑中 · 12 月 12–15 日')); await g.wait(1500);
      const info = {title: T('Couldn’t reach the hotel’s site', '连不上酒店的网站'), why: T('It stopped answering after 30 seconds. Not your fault, and nothing was charged.', '对方 30 秒没有响应。不是你的问题，也没有扣款。'),
        kept: T('Your dates and room choice are saved', '日期和房型都已保存'), code: 'ETIMEDOUT · book.hatanaka.example · 30.0 s', alt: T('Writing to the hotel by email', '改为给酒店写邮件')};
      el.fail(info); await g.wait(1800);
      await g.tap(sh(el, '.more')); await g.wait(1600); await g.tap(sh(el, '.more')); await g.wait(400);
      await g.tap(sh(el, '.again')); await g.wait(1500); el.fail(info); await g.wait(1400);
      await g.tap(sh(el, '.other')); await g.wait(1600);
      el.succeed(T('The email to the hotel is ready. Read it before it goes.', '给酒店的邮件已经写好，发出前请你过目。')); await g.wait(2400);
    });
  C('ai-needs-you', 'Needs You', '等你决定',
    'When it can’t decide for you, it stops on the exact line that needs you, dims the rest, asks one clear question with the choices right there, and counts what’s left.',
    '遇到无法替你决定的事，它停在需要你的那一行，其余变暗，用一个清楚的问题和现成的选项来问你，并告诉你还剩几个。',
    ['Pick an answer under the highlighted line', '在高亮的那一行下面选一个答案'],
    async g => {
      const el = g.el;
      el.rows([
        {key: 'hotel', label: T('Hotel', '酒店'), value: T('Gion Hatanaka', '祇园畑中')}, {key: 'dates', label: T('Dates', '日期'), value: T('12–15 Dec · 3 nights', '12 月 12–15 日 · 3 晚')},
        {key: 'room', label: T('Room', '房型')}, {key: 'meal', label: T('Breakfast', '早餐')}, {key: 'total', label: T('Total', '合计'), value: '¥55,500', total: true},
      ], 2);
      await g.wait(1200);
      const p1 = el.ask('room', T('Two rooms left at this price. Twin or double?', '这个价格只剩两间。双床还是大床？'), [T('Twin', '双床'), T('Double', '大床')]);
      await g.wait(1500); await g.tap(shAll(el, '.q button')[1]); await p1; await g.wait(900);
      const p2 = el.ask('meal', T('Add breakfast for ¥1,800 a night?', '要加早餐吗？每晚 ¥1,800'), [[T('With breakfast', '含早餐'), '+¥5,400'], T('Room only', '不含早餐')]);
      await g.wait(1500); await g.tap(shAll(el, '.q button')[0]); await p2;
      await g.wait(300); el.set('total', '¥60,900'); await g.wait(700); el.resume(); await g.wait(2400);
    });

  // ───────────── C · 回答 Answer
  C('ai-streaming-answer', 'Streaming Answer', '流式回答',
    'Words fade in where they land and the view glides to follow. Scroll up to read and it stops following, with a pill counting the new words; Stop keeps the text.',
    '文字原地淡入，视图平滑跟随。往上翻阅时不再跟随，用小标签提示新增了多少字；「停止」会保留已写内容。',
    ['Scroll up while it writes · tap the pill · Stop / Continue', '书写时往上翻 · 点提示 · 停止 / 继续'],
    async g => {
      const el = g.el, run = n('stream');
      el.ask(T('Is it worth flying Lisbon → Kyoto in December?', '十二月从里斯本飞京都值得吗？'), LANG === 'zh' ? [
        {p: '值得，如果你想要清静。十二月是京都的淡季：寺庙人少，住宿便宜，天气晴朗干爽。'},
        {li: ['机票：转机一次，往返约 ¥3,800 起。', '天气：3–12 °C，很少下雨。', '注意：许多店铺 12 月 29 日至 1 月 3 日休息。']},
        {p: '建议尽早订票，十一月中旬以后价格会上涨。'},
      ] : [
        {p: 'Yes, if you go for the quiet. December is low season in Kyoto: fewer crowds at the temples, cheaper rooms, and crisp, clear days.'},
        {li: ['Fares: from about ¥3,800 return with one stop.', 'Weather: 3–12 °C, and it rarely rains.', 'Watch out: many places close 29 Dec – 3 Jan.']},
        {p: 'Book the flight soon; prices climb from mid-November.'},
      ]);
      if (run % 2 === 0) { await g.wait(3600); await g.to(sh(el, '.sc')); el.readerScroll(-70); await g.wait(2200); await g.tap(sh(el, '.pill')); }
      else { await g.wait(3000); await g.tap(sh(el, '.stop')); await g.wait(1800); await g.tap(sh(el, '.cont')); }
      await until(g, () => el.getAttribute('state') === 'done'); await g.wait(1800);
    });
  C('ai-citation-chips', 'Citation Chips', '来源标注',
    'Sources arrive with the words they support: each sentence ends with its number, and the source joins the list when first used. Point at a number or a source and both light up.',
    '来源和它支持的文字一起出现：每句话结束时落下编号，来源在首次引用时加入列表。指向编号或来源，两者一起亮起。',
    ['Point at or tap a number or a source', '指向或点一下编号、来源'],
    async g => {
      const el = g.el;
      await el.write(LANG === 'zh'
        ? [{text: '十二月是京都的淡季。', src: 0}, {text: '寺庙人少，房价也低。', src: 1}, {text: '白天约 3–11 °C。', src: 2}]
        : [{text: 'December is low season in Kyoto.', src: 0}, {text: 'Temples are quiet, rooms cheaper.', src: 1}, {text: 'Days run 3–11 °C.', src: 2}],
      [{site: 'japan-guide.com', title: T('Kyoto in winter', '京都的冬天'), color: '#e8e8e8'}, {site: 'kyoto.travel', title: T('Seasons', '四季'), color: '#bdbdbd'}, {site: 'jma.go.jp', title: T('Climate', '气候'), color: '#8a8a8a'}]);
      await g.wait(800); await g.tap(shAll(el, '.chip')[1]); await g.wait(1900); await g.tap(shAll(el, '.sc')[2]); await g.wait(1900); await g.tap(sh(el, '.ans')); await g.wait(1000);
    });
  C('ai-confidence-marks', 'Confidence Marks', '可信度标记',
    'Claims the AI is unsure of get a quiet dotted underline, and the top says how many. Tap one for a one-line reason and what would settle it. Sure text stays plain.',
    '没把握的说法带一条淡淡的点状下划线，顶部写明有几处。点一下就能看到一句话的原因和确认方法。有把握的内容保持原样。',
    ['Tap an underlined phrase', '点一下带下划线的内容'],
    async g => {
      const el = g.el;
      el.show(LANG === 'zh'
        ? ['十二月的京都很安静，', {t: '大多数寺庙照常开放', why: '只有一个来源，而且是 2022 年的。', fix: '去各寺庙官网看看开放时间。'}, '，', {t: '往返机票约 ¥3,800', why: '价格每天都在变。', fix: '订票前再查一次。'}, '。']
        : ['Kyoto is calm in December. ', {t: 'Most temples stay open', why: 'Only one source, from 2022.', fix: 'Check each temple’s own site.'}, ', and ', {t: 'fares start near ¥3,800', why: 'Prices change daily.', fix: 'Check again before you book.'}, '.']);
      await g.wait(1600); await g.tap(shAll(el, '.mark')[0]); await g.wait(2400); await g.tap(shAll(el, '.mark')[1]); await g.wait(2400); await g.tap(sh(el, '.txt')); await g.wait(900);
    });
  C('ai-suggested-edits', 'Suggested Edits', '修改建议',
    'Each change the AI suggests is shown in place, old struck through and new beside it, and judged one at a time with a reason. Nothing changes until you accept it.',
    'AI 的每处修改建议都在原文中显示：旧文字划掉，新文字紧挨着，附带理由，逐条决定。你不点接受，原文就不会变。',
    ['Accept or Reject · or Accept all', '接受或拒绝 · 或全部接受'],
    async g => {
      const el = g.el;
      el.load(LANG === 'zh'
        ? ['我们在京都', {del: '度过了非常非常愉快的', ins: '开开心心过了', why: '更简洁'}, '三天，', {del: '然后', ins: '', why: '多余'}, '最喜欢的是', {del: '寺院', ins: '清晨空无一人的寺院', why: '更具体'}, '。']
        : ['We had a ', {del: 'really very nice', ins: 'lovely', why: 'Shorter'}, ' three days in Kyoto, ', {del: 'and then ', ins: '', why: 'Not needed'}, 'and loved ', {del: 'the temples', ins: 'the empty temples at dawn', why: 'More vivid'}, '.']);
      await g.wait(1500); await g.tap(sh(el, '.acc')); await g.wait(1300); await g.tap(sh(el, '.rej')); await g.wait(1300); await g.tap(sh(el, '.acc')); await g.wait(2300);
    });
  C('ai-answer-branches', 'Answer Branches', '回答分支',
    'Regenerating keeps every version (2 / 3), each with a word for how it differs, and moving between them lights up the words that changed.',
    '重新生成会保留每个版本（2/3），每个版本都有一个词说明区别，切换时改动过的词会亮起来。',
    ['Regenerate · ‹ › to compare', '重新生成 · 用 ‹ › 对比'],
    async g => {
      const el = g.el;
      el.versions([{text: T('December is quiet in Kyoto: fewer crowds, cheaper rooms and clear, cold days. Book early.', '十二月的京都很清静：人少，房价低，天气晴冷。要早点订。'), tag: T('First', '初版')}]);
      await g.wait(1500); await g.tap(sh(el, '.re'));
      await el.add({text: T('December is quiet in Kyoto: cheaper rooms, clear days. Fares from ¥3,800; book by mid-November.', '十二月的京都很清静：房价低，天气晴。机票 ¥3,800 起，十一月中旬前订。'), tag: T('With prices', '含价格')});
      await g.wait(1700); await g.tap(sh(el, '.pv')); await g.wait(1900); await g.tap(sh(el, '.nx')); await g.wait(1900);
    });
  C('ai-rewrite-part', 'Rewrite a Part', '局部重写',
    'Tap one sentence and a small bar offers Shorter, Simpler, Warmer. Only that sentence is rewritten, in place; the rest stays word for word, and Undo puts it back.',
    '点一句话，就会出现「更短 · 更易懂 · 更亲切」的小工具条。只重写这一句，其余一字不动，「撤销」可以恢复原句。',
    ['Tap a sentence · pick how', '点一句话 · 选一种改法'],
    async g => {
      const el = g.el, run = n('rewrite');
      el.load(LANG === 'zh'
        ? ['十二月的京都很安静。', '多数寺庙开得很早，九点以前石板路上的光线柔和又温暖，非常值得为此早起散步。', '房间最好十一月前订好。']
        : ['Kyoto is quiet in December.', 'Most temples open early, and the light on the stone paths before nine is soft and warm, well worth an early walk.', 'Book rooms by November.']);
      await g.wait(1200); await g.tap(shAll(el, '.s')[1]); await g.wait(1000); await g.tap(sh(el, '.bar button'));
      await el.rewrite(1, T('Temples open early; the light before nine is worth it.', '寺庙开得早，九点前的光线值得早起。')); await g.wait(1900);
      if (run % 2 === 1) { await g.tap(sh(el, '.undo')); await g.wait(1600); }
    });
  C('ai-generative-card', 'Generative Card', '生成式卡片',
    'The answer arrives as interface: the card’s shape appears first as a skeleton, then each field fills in as its data arrives, and the finished card has a real action.',
    '回答直接以界面的形式出现：先出现卡片的骨架，每个字段随数据到达逐一填入，完成的卡片上有真正可以点的操作。',
    ['Watch it fill · tap the button', '看它填充 · 点按钮'],
    async g => {
      const el = g.el;
      await el.stream({airline: 'TAP', flight: 'TP 1352 · A321', dep: '08:10', depCode: 'LIS', arr: '13:55', arrCode: 'KIX', via: T('1 stop · HEL', '经停 1 次 · HEL'), dur: T('19h 45m', '19 小时 45 分'),
        price: '¥3,820', perks: [T('23 kg bag', '23 公斤行李'), T('Seat 14A', '14A 座')], cta: T('Hold this fare', '保留这个价格'), more: T('2 more options ›', '另外 2 个选项 ›')});
      await g.wait(1300); await g.tap(sh(el, '.cta')); await g.wait(2300);
    });
  C('ai-code-answer', 'Code Answer', '代码回答',
    'Code streams in already coloured; tap a line for a plain-language note on what it does. Copy and Run sit on the block, and the output opens under the code.',
    '代码边输出边上色；点某一行，就有一句话说明它的作用。复制和运行就在代码块上，输出显示在代码下方。',
    ['Tap a line · Run · Copy', '点一行 · 运行 · 复制'],
    async g => {
      const el = g.el;
      await el.write([
        {code: 'const nights = 3;', why: T('How many nights you stay', '你住几晚')},
        {code: 'const price = 18500;   // per night', why: T('The room price, in yen', '每晚房价，单位日元')},
        {code: 'const total = nights * price;', why: T('Nights times the price', '晚数乘以房价')},
        {code: "const yen = n => '¥' + n.toLocaleString();", why: T('Writes a number as yen', '把数字写成日元格式')},
        {code: 'console.log(`${nights} nights · ${yen(total)}`);', why: T('Prints the result', '打印结果')},
      ], {file: 'trip.js', lang: 'JavaScript'});
      await g.wait(700); await g.tap(shAll(el, 'li')[2]); await g.wait(1700);
      await g.tap(sh(el, '.run')); await g.wait(700); el.run('3 nights · ¥55,500'); await g.wait(1700); await g.tap(sh(el, '.cp')); await g.wait(1800);
    });
  C('ai-table-answer', 'Table Answer', '表格回答',
    'When the answer is a comparison, it comes as a table you can use: rows stream in, a tap on a header sorts (rows glide to their places), and Export gives you the CSV.',
    '答案是对比时，直接给出能用的表格：逐行出现，点表头排序（每行平滑移到新位置），「导出」得到 CSV。',
    ['Tap a header to sort · tap again to flip · Export', '点表头排序 · 再点反向 · 导出'],
    async g => {
      const el = g.el;
      await el.stream([
        {key: 'name', label: ['Hotel', '酒店'], w: '1.5fr'}, {key: 'area', label: ['Area', '区域'], w: '1fr'},
        {key: 'price', label: ['¥ / night', '每晚'], num: true, fmt: v => `¥${v.toLocaleString()}`}, {key: 'score', label: ['Rating', '评分'], num: true, w: '.7fr'},
      ], LANG === 'zh'
        ? [{name: '祇园畑中', area: '祇园', price: 18500, score: 4.7}, {name: '吉田山庄', area: '左京', price: 24800, score: 4.8}, {name: '柊家', area: '中京', price: 31200, score: 4.9}, {name: '京之宿', area: '下京', price: 12900, score: 4.3}, {name: '松井本馆', area: '中京', price: 15600, score: 4.5}]
        : [{name: 'Gion Hatanaka', area: 'Gion', price: 18500, score: 4.7}, {name: 'Yoshida-sanso', area: 'Sakyo', price: 24800, score: 4.8}, {name: 'Hiiragiya', area: 'Nakagyo', price: 31200, score: 4.9}, {name: 'Kyo no Yado', area: 'Shimogyo', price: 12900, score: 4.3}, {name: 'Matsui Honkan', area: 'Nakagyo', price: 15600, score: 4.5}]);
      await g.wait(900); await g.tap(sh(el, '[data-k=price]')); await g.wait(1700); await g.tap(sh(el, '[data-k=score]')); await g.wait(900); await g.tap(sh(el, '[data-k=score]')); await g.wait(1700);
      await g.tap(sh(el, '.ex')); await g.wait(1800);
    });
  C('ai-feedback', 'Feedback', '反馈',
    'Thumbs under an answer. Down opens four one-tap reasons, and sending folds the row into one line that says what will change: “Next answers will be shorter.”',
    '回答下方的赞和踩。点踩会出现四个一点即选的理由，发送后整行折叠成一句话，说明之后会有什么变化：「之后的回答会更简短」。',
    ['Thumbs down · pick a reason · Send', '点踩 · 选个理由 · 发送'],
    async g => {
      const el = g.el, run = n('fb');
      el.answer = T('Day 1: Higashiyama on foot, from Kiyomizu-dera down to Gion. Day 2: Arashiyama early, before the crowds…', '第一天：步行游东山，从清水寺一路走到祇园。第二天：一早去岚山，赶在人多之前……');
      await g.wait(1300);
      if (run % 2 === 1) { await g.tap(sh(el, '.th.up')); await g.wait(2600); return; }
      await g.tap(sh(el, '.th.dn')); await g.wait(1000); await g.tap(shAll(el, '.chip')[0]); await g.wait(800); await g.tap(sh(el, '.send')); await g.wait(2600);
    });
  C('ai-memory-chips', 'Memory Chips', '记忆卡片',
    'When it remembers something about you, it says so where it happened, with a five-second Undo. Everything kept sits in one list, where any memory can be forgotten with a tap.',
    'AI 记住关于你的事时，会在当下明确说出来，并给五秒撤回时间。所有记忆集中在一个列表里，点一下就能忘掉任意一条。',
    ['Undo while the ring runs · open Memory · Forget', '圆环走完前可撤回 · 打开记忆 · 忘掉'],
    async g => {
      const el = g.el, run = n('mem');
      el.reset(T('Vegetarian|Travels with a child', '吃素|带孩子出行').split('|'));
      await g.wait(800); el.say(T('Use km, not miles, please', '请用公里，不要用英里')); await g.wait(1000);
      el.remember(T('You prefer km', '你习惯用公里'));
      if (run % 2 === 1) { await g.wait(1600); await g.tap(sh(el, '.chip button')); await g.wait(2200); return; }
      await g.wait(5600); await g.tap(sh(el, '.mbtn')); await g.wait(1300);
      await g.tap(shAll(el, 'li button')[2]); await g.wait(1700); await g.tap(sh(el, '.cl')); await g.wait(1000);
    });
  C('ai-compare-answers', 'Compare Answers', '答案对比',
    'Two answers to the same question write side by side at the same time. Once both are done it asks which is better; the pick widens and the other folds to an edge you can reopen.',
    '同一个问题的两个回答并排同时生成。都写完后问你哪个更好；选中的变宽，另一个折成可以再打开的细边。',
    ['Pick A, B or About the same', '选 A、B 或差不多'],
    async g => {
      const el = g.el, run = n('cmp');
      await el.compare(LANG === 'zh'
        ? {a: {name: '模型 A', text: '值得去。十二月人少、房价低，天气晴冷。'}, b: {name: '模型 B', text: '值得。十二月是淡季，但 12 月 29 日到 1 月 3 日很多店休息，安排时要避开。'}}
        : {a: {name: 'Model A', text: 'Yes. December is quiet, rooms are cheaper and days are clear and cold.'}, b: {name: 'Model B', text: 'Yes, it’s low season — but many places close 29 Dec to 3 Jan, so plan around those days.'}});
      await g.wait(1200); await g.tap(sh(el, `[data-p=${run % 2 ? 'a' : 'b'}]`)); await g.wait(2600);
    });

  const def = UIM.addSet({
    id: '15', no: '09', name: {en: 'AI', zh: '智能'},
    sub: {en: 'Ask · Work · Answer', zh: '提问 · 工作 · 回答'},
  });
  const set = UIM.sets.find(s => s.id === '15');
  const families = [['Ask', '提问'], ['Work', '工作'], ['Answer', '回答']];
  const base = new URL('set-15/', document.currentScript.src);
  CARDS.forEach((c, index) => {
    const file = c.tag + '.js';
    const build = async stage => {
      try {
        await import(new URL(file, base).href);
        AIK.card(c.tag, c.demo)(stage);
      } catch (err) {
        console.error(c.tag, err);
        stage.textContent = T('Unable to load', '加载失败');
      }
    };
    def(c.en, c.zh, c.dEn, c.dZh, build, c.how);
    const axis = families[Math.floor(index / 12)];
    Object.assign(set.items[index], {
      axis, previewOnly: true, reset: stage => stage.restartAI?.(),
      searchAliases: ['AI Moments', 'AI 时刻', c.tag, ...axis].join(' '),
      async standalone(stage, read) {
        const [source, kit] = await Promise.all([read('set-15/' + file), read('set-15/kit.js')]);
        // Include only this custom element and its example. No imports or server required.
        const helpers = Object.entries({T, sh, shAll, until, type, key, n})
          .map(([name, fn]) => 'const ' + name + ' = ' + fn + ';').join('\n');
        const example = `const LANG = document.documentElement.lang, runs = {};
${helpers}
${kit}
AIK.card('${c.tag}', ${c.demo})(document.querySelector('.stage'));`;
        const script = code => '<script>\n' + code.replace(/<\/script/gi, '<\\/script') + '\n</script>';
        return `<!DOCTYPE html>
<html lang="${LANG}">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>DawnUI · ${T(c.en,c.zh)}</title>
<style>body{margin:0;min-height:100svh;display:grid;place-items:center;background:#111;color:white;font:14px system-ui}.stage{position:relative;width:160px;height:136px;zoom:min(2,calc(100vw / 160px))}</style>
<body class="z-inner">
<!-- Use <${c.tag} lang="${LANG}"></${c.tag}> in your own page with the first script. -->
<main class="stage"></main>
${script(source)}
${script(example)}
</body></html>`;
      },
    });
  });
})();
