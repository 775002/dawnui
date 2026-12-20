/* DawnUI · 10 Rapport */
{
const url = new URL('set-16-cards.js', document.currentScript.src).href;
function lazy(key) {
  async function mount(stage) {
    try {
      const {builders} = await import(url);
      const previous = UIM.building;
      UIM.building = '16';
      try { builders[key](stage); } finally { UIM.building = previous; }
    } catch (error) {
      console.error('[Rapport]', key, error);
      stage.textContent = L('Could not load. Reload to retry.', '组件加载失败，请刷新重试。');
    }
  }
  mount.key = key;
  return mount;
}

if (typeof UIM !== 'undefined' && typeof W7 !== 'undefined') {
    const def = UIM.addSet({
        id: '16',
        no: '10',
        name: { en: 'Rapport', zh: '默契' },
        sub: { en: 'Understand · Preview · Keep going · 36 components', zh: '懂你 · 预见 · 不卡壳 · 36 个组件' },
        tag: { en: 'RAPPORT', zh: '默契' },
        credit: {
            en: 'Rapport · everyday web components that understand you without being told · React',
            zh: '默契 · 不用解释就懂你的日常网页组件 · React',
        },
    });
    def('Smart Paste', '智能粘贴', 'Paste a whole address into any field. Name, street, city, postcode and phone separate and fly into their own fields.', '把整段地址粘到任意一栏。姓名、街道、城市、邮编和电话自动拆开，各自飞进对应的栏。', lazy('buildSmartPaste'), ['Paste an address line into any field', '把一行地址粘到任意一栏']);
    def('Plain-Words Date', '一句话日期', 'Type when, the way you would say it. Each word is underlined as it is understood, and the calendar jumps to the day.', '像说话一样输入时间。每个词被读懂时会加下划线，日历随即跳到那一天。', lazy('buildPlainDate'), ['Type “next fri 3pm” or “下周五下午三点”', '输入“下周五下午三点”或“next fri 3pm”']);
    def('Username Check', '用户名可用', 'Availability is checked while you type. A taken name offers near-misses to tap, and your profile link builds as you go.', '边输入边检查是否可用。名字被占用时给出相近的可选项，个人链接随输入逐字生成。', lazy('buildUsernameCheck'), ['Type a username · tap a suggestion', '输入用户名 · 点选建议']);
    def('Math Field', '算式输入', 'Number fields take sums like 3×12 or 128−20%. The answer waits in grey, and a note keeps how each number was made.', '数字栏可以直接输入 3×12、128−20% 这样的算式。结果先以灰字显示，提交后留下算式备注。', lazy('buildMathField'), ['Type a sum · Enter commits', '输入算式 · 回车确认']);
    def('Share Preview', '分享预览', 'See a link’s card the way WeChat, X and Slack will show it, before you send it, including what each one cuts.', '发送前，先看链接在微信、X 和 Slack 里分别长什么样，包括各自会截掉什么。', lazy('buildSharePreview'), ['Switch apps · ← →', '切换应用 · ← →']);
    def('Time-Zone Planner', '跨时区约会', 'Drag one time bar and everyone’s local time moves with it. Night is dark, and the hours that suit everyone glow.', '拖动一根时间线，每个人的当地时间一起移动。夜里是暗的，大家都合适的时段会发光。', lazy('buildTimeZonePlanner'), ['Drag the time · ← → by 30 min', '拖动时间 · ← → 每次 30 分钟']);
    def('Notification Preview', '通知预览', 'Before you allow notifications, see the exact one you would get and how often. After Allow, the real one matches it.', '允许通知之前，先看到你会收到的那条通知和频率。允许之后，真实的通知和预览一模一样。', lazy('buildNotifyPreview'), ['Rest on Allow to preview', '把指针停在“允许”上预览']);
    def('Availability Paint', '拖选空闲', 'Drag across the week to paint when you are free. Where everyone else is free too, the hour lights up as a match.', '在一周里拖动，涂出你有空的时间。其他人也有空的时段会亮起，成为匹配。', lazy('buildAvailabilityPaint'), ['Drag to paint · start on a painted hour to erase', '拖动涂色 · 从已涂的格子开始则擦除']);
    def('Recipient Paste', '收件人粘贴', 'Paste a messy list of people into To. It breaks into chips: repeats merge, a typo like gmial.com offers its fix, and a bad address is marked.', '把一串乱糟糟的联系人粘进收件人栏。自动拆成一个个人：重复的合并，gmial.com 这类拼错会给出修正，不对的地址会被标出。', lazy('buildRecipientPaste'), ['Paste a list · Enter or comma adds · tap a fix', '粘贴一串联系人 · 回车或逗号添加 · 点选修正']);
    def('Any-Unit Field', '带单位输入', 'Type a height or weight the way you know it: 5\'10, 1米78, 160 lb, 130斤. It converts, keeps a note of what you typed, and the size follows.', '用你习惯的方式输入身高体重：1米78、5\'10、130斤、160 lb。自动换算并记下原始输入，推荐尺码随之变化。', lazy('buildUnitField'), ['Type in any unit · Enter commits', '用任意单位输入 · 回车确认']);
    def('Filter Counts', '筛选预知', 'Every filter chip says how many results it would leave. Resting on one dims exactly what it would take away; tapping applies it.', '每个筛选都先标出选了还剩多少。停在上面，会被筛掉的商品先变暗；点按才真正应用。', lazy('buildFilterCounts'), ['Rest on a filter · tap to apply · ← → Space', '停在筛选上预览 · 点按应用 · ← → 空格']);
    def('Avatar Crop', '头像裁剪', 'One crop drives every place the photo appears, live, down to 10 px. It warns when the face would be a dot or cut off there.', '一次裁剪，实时看到头像出现的每个位置，小到 10 px。脸太小或被裁掉时会提醒你。', lazy('buildAvatarCrop'), ['Drag the photo · drag the slider · arrows and + −', '拖动照片 · 拖动滑块 · 方向键和 + −']);
    def('Delete Preview', '删除影响', 'Resting on Delete shows what it would do: which files go, who loses access, which public link breaks. Two deletes to compare, then Undo.', '停在删除上，先看会发生什么：删掉哪些文件，谁失去访问，哪个公开链接失效。两种删法可以对比，删后可撤销。', lazy('buildDeletePreview'), ['Rest on each button to compare', '分别停在两个按钮上对比']);
    def('Mention Reach', '提及范围', 'Before you pick @design, see who it pings: the faces, who is asleep and who is away. The smaller group becomes the easy choice.', '选 @design 之前，先看会提醒到谁：有哪些人，谁在睡觉，谁不在。人更少的群组一眼可选。', lazy('buildMentionReach'), ['Type @ · ↑ ↓ choose · Enter picks', '输入 @ · ↑ ↓ 选择 · 回车选中']);
    def('No-Dead-End Search', '不落空搜索', 'A search never ends empty. A typo is read as the nearest real word, and results a filter is hiding are counted, one tap to bring them in.', '搜索不会落空。错字按最接近的词理解，被筛选藏起来的结果会按筛选计数，点一下就能显示。', lazy('buildRescueSearch'), ['Type a search · tap Show · × removes a filter', '输入搜索 · 点“显示” · × 移除筛选']);
    def('Offline Send', '离线发送', 'Send works without a connection. Messages wait in an outbox with a clock, kept on the device, and go out in order when you are back.', '没网也能发送。消息带着小钟进入发件箱，保存在本机，网络恢复后按顺序发出。', lazy('buildOfflineSend'), ['Flip the network · type and Enter', '切换网络 · 输入后回车']);
    def('Expired Link', '过期链接', 'An expired link still says what was behind it and gives two ways on: ask the owner in one tap, with the note written for you, or open the newest public version.', '过期的链接依然告诉你后面是什么，并给出两条路：一键请主人重新开放，留言已替你写好；或者打开最新的公开版本。', lazy('buildExpiredLink'), ['Tap Ask · or open the newest version', '点“请求” · 或打开最新版本']);
    def('Session Keeper', '会话保留', 'The session can run out while you type and nothing stops you. Post asks you to sign in on a sheet over your reply, and then it posts, nothing retyped.', '写着写着登录过期了，也不会打断你。点发布时在回复上方弹出登录，登录后直接发出，一个字不用重打。', lazy('buildSessionKeeper'), ['Type a reply · Post · Ctrl/⌘ Enter', '写回复 · 发布 · Ctrl/⌘ 回车']);
    def('Draft Restore', '草稿恢复', 'The form keeps a draft as you type. After a reload it fills itself back in, field by field, says how old the draft is, and leaves only the password for you.', '表单边填边存草稿。刷新后逐项自动填回，注明草稿是多久前的；只有密码出于安全需要重输。', lazy('buildDraftRestore'), ['Fill it in · ↻ reloads the page', '填写表单 · ↻ 刷新页面']);
    def('Oversize Attachment', '超限附件', 'A file over the limit is still attached. A meter shows how far over, and two ways through: shrink it to fit, or send it as a link at full quality.', '超过上限的文件照样附上。进度条显示超出多少，并给出两种发法：压缩到刚好放得下，或以链接发送原画质。', lazy('buildOversizeFile'), ['Attach · rest on a way to preview · tap', '添加附件 · 停在选项上预览 · 点按']);
    def('Edit Conflict', '编辑冲突', 'Two people edited the same event. Save merges field by field, tagged with who changed what, and only the one field you both changed asks you to choose.', '两人同时改了一个活动。保存时逐项合并并标出谁改了什么，只有两人都改的那一项请你选择。', lazy('buildEditConflict'), ['Save · pick a value · ← → Enter', '保存 · 选一个值 · ← → 回车']);
    def('Full Slot', '满座替代', 'A full time can still be picked, and shows the closest ways to still go: half an hour earlier, the other branch, or a waitlist with an honest chance.', '满了的时段也能点，点了会给出最接近的去法：早半小时、去另一家店，或者排候补，并如实告诉你机会多大。', lazy('buildFullSlot'), ['Tap a full time · rest on each way', '点一个满了的时段 · 停在各个选项上']);
    def('Address Not Found', '地址找不到', 'An address the map doesn\'t know is still accepted. It says what it found (the street) and what it didn\'t (the number), and you drag the pin onto the door.', '地图上找不到的地址照样可以提交。它会说明找到了什么（街道）、没找到什么（门牌），你把定位拖到门口就行。', lazy('buildAddressPin'), ['Type an address · drag the pin', '输入地址 · 拖动定位']);
    def('Add It Later', '稍后补填', 'A field needed only later can be left for later. Continue doesn\'t turn it red; it points the way past, and the field becomes a reminder with a real deadline.', '只在之后才需要的栏可以稍后再填。点继续不会标红，而是给出一条路，这一栏变成带截止日期的提醒。', lazy('buildAddLater'), ['Continue · Add later · or type it', '继续 · 稍后补填 · 或直接填写']);
    def('Moved Page', '页面迁移', 'An old link knows where its page went. The paragraph you were linked to is found in the new guide, and the page counts down to it. Resting pauses.', '旧链接知道页面搬去了哪里。你要找的那一段在新指南里被找到，页面倒数后直接跳过去。停在选项上会暂停。', lazy('buildMovedPage'), ['Rest to pause · Stay · tap a way', '停住暂停 · 留在这 · 点选去处']);
    def('Read Anyway', '外语内容', 'Text in a language you don\'t read translates in place, with the original underneath. Each sentence lights up its source, and idioms say so.', '看不懂的外语就地翻译，原文留在下方。每句译文都会点亮对应的原句，习语会特别说明。', lazy('buildReadAnyway'), ['Translate · rest on a sentence', '翻译 · 停在句子上']);
    def('Phone Field', '电话号码', 'Type a number the way it\'s written, in any format. It finds the country, the line and the area, writes it the international way, and counts missing digits.', '按名片上的写法输入任何格式的号码。自动识别国家、号码类型和地区，写成国际格式，并标出还差几位。', lazy('buildPhoneField'), ['Type any phone number', '输入任意格式的号码']);
    def('Repeat Rule', '重复规则', 'Type a repeat the way you\'d say it: every other tue at 9, last fri of the month, 每月最后一个周五. It reads it back in plain words and lights up the days.', '像说话一样写出重复规则：隔周二上午9点、每月最后一个周五。它用大白话读给你听，并点亮会重复的日子。', lazy('buildRepeatRule'), ['Type a rule the way you\'d say it', '像说话一样写规则']);
    def('Plain-Words Filters', '一句话筛选', 'Say what you\'re looking for: "pdfs from ana last week". Each phrase it understands becomes a filter chip, and the list narrows as you type.', '直接说你要找什么：“Ana 上周发的 PDF”。读懂的每个短语都变成一个筛选，列表随输入实时缩小。', lazy('buildPlainFilters'), ['Type a search in plain words · × removes', '用大白话搜索 · × 移除']);
    def('Name Field', '姓名称呼', 'One box for every kind of name. It reads which words are the family name and why, shows how you\'ll be greeted, sorted and badged, and a tap fixes it.', '一个框装下各种名字。读出哪部分是姓以及为什么，显示称呼、排序和胸牌上的写法，点一下就能改。', lazy('buildNameField'), ['Type a name · tap a word to move it', '输入名字 · 点词切换姓名']);
    def('Code Paste', '验证码粘贴', 'Paste the whole text message into the code boxes. It finds the six digits after "code", not the 10 in "10 minutes", and reads full-width digits too.', '把整条短信粘进验证码框。它找出“验证码”后面的六位数，不会误取“10 分钟”里的 10，全角数字也认得。', lazy('buildCodePaste'), ['Paste a whole message · or type digits', '粘贴整条短信 · 或逐个输入']);
    def('Alias Select', '别名选择', 'A picker that knows other names: Bombay, SF, Peking, 北京 and UTC+8 all find their time zone, and each match says why it matched.', '认得别名的选择框：孟买、SF、Peking、北京、UTC+8 都能找到对应时区，每个结果都说明为什么匹配。', lazy('buildAliasSelect'), ['Type a city, old name or code · ↑ ↓ Enter', '输入城市、旧称或缩写 · ↑ ↓ 回车']);
    def('True Total', '到手价', 'The total is the real one from the start, delivery and tax in. Every choice previews what it does to it, and to the delivery day, before you make it.', '一开始就是到手价，运费和税都算好。每个选项都先预览它对总价和送达日期的影响，再决定。', lazy('buildTrueTotal'), ['Rest on an option · tap to choose', '停在选项上预览 · 点按选择']);
    def('Replace Preview', '替换预览', 'Every match is shown in place before Replace. File names, names and titles are left out by themselves and say why; tap any match to change it.', '替换前，每处匹配都在原文里先显示。文件名、名字、作品名会自动排除并说明原因；点任一处可调整。', lazy('buildReplacePreview'), ['Rest on Replace · tap a match', '停在替换上预览 · 点选匹配']);
    def('Plan Change', '方案变更', 'Resting on a cheaper plan shows what it does to your things, on a timeline: what stays until the paid month ends, which projects go read-only after.', '停在更便宜的方案上，时间线上显示它对你的东西有什么影响：付费期内什么不变，之后哪些项目变为只读。', lazy('buildPlanChange'), ['Rest on a plan · tap projects to keep', '停在方案上 · 点选要保留的项目']);
    def('Quiet Hours', '勿扰预览', 'Quiet hours laid over your real last 24 hours. Drag either end and see which notifications would have waited and which would still have rung.', '把勿扰时段套到你真实的过去 24 小时上。拖动两端，看哪些通知会等到早上，哪些仍会响。', lazy('buildQuietHours'), ['Drag either end · ← → moves it', '拖动两端 · ← → 微调']);
}
}
