/* DawnUI · 11 Intuition */
{
const url = new URL('set-17-cards.js', document.currentScript.src).href;
function lazy(key) {
  async function mount(stage) {
    try {
      const {builders} = await import(url);
      const previous = UIM.building;
      UIM.building = '17';
      try { builders[key](stage); } finally { UIM.building = previous; }
    } catch (error) {
      console.error('[Intuition]', key, error);
      stage.textContent = L('Could not load. Reload to retry.', '组件加载失败，请刷新重试。');
    }
  }
  mount.key = key;
  return mount;
}

const CARDS = [
    // ── A · 造物 Making
    ['Easing Curve', '缓动曲线', 'Drag the two handles of a cubic Bézier; a square, a circle and a dot on the curve all move with that exact easing. Presets spring the handles into place.', '拖动贝塞尔曲线的两个控制点，方块、圆和曲线上的点都按这条缓动运动。点预设，控制点弹到位。', lazy('buildEasingCurve'), ['Drag a handle · tap a preset', '拖动控制点 · 点预设']],
    ['Spring Tuner', '弹簧调参', 'Stiffness across, damping down. A square drops onto its floor with that spring, and the graph draws the motion it will make.', '横向是刚度，纵向是阻尼。方块按这根弹簧落到地面，图上画出它将要的运动。', lazy('buildSpringTuner'), ['Drag in the pad', '在面板里拖动']],
    ['Gradient Stops', '渐变色标', 'Drag a colour stop, tap the bar to add one, pull one off to remove it; turn the dial for the angle.', '拖动色标，点色条添加，往下拉掉即删除；转动表盘调角度。', lazy('buildGradientStops'), ['Drag a stop · tap the bar · turn the dial', '拖色标 · 点色条 · 转表盘']],
    ['Contrast Check', '对比度检查', 'Text and background lightness on two sliders; the WCAG ratio is worked out live and the AA and AAA badges pass or fail.', '两个滑块调文字和背景亮度，实时计算 WCAG 对比度，AA、AAA 徽章随之通过或不通过。', lazy('buildContrastCheck'), ['Drag either slider', '拖动任一滑块']],
    ['Light & Shadow', '光源投影', 'Drag the light around an object: its shadow stretches, softens and swings away from the light, and its shading turns to face it.', '拖动光源绕着物体走：影子随之拉长、变虚、转向，物体的明暗也朝向光源。', lazy('buildLightShadow'), ['Drag the light', '拖动光源']],
    ['Focal Point', '焦点裁切', 'Drag the focal point on a photo and the 16:9, 1:1 and 9:16 crops each slide to keep it in frame.', '在照片上拖动焦点，16:9、1:1、9:16 三种裁切都会滑动，把焦点留在画面里。', lazy('buildFocalPoint'), ['Drag the point on the photo', '拖动照片上的焦点']],
    ['Type Scale', '字号阶梯', 'Pick a ratio and the ladder of type sizes re-sets itself, each line springing to its size and the pixel values rolling.', '选一个比例，字号阶梯整体重排，每行弹到新字号，像素值随之滚动。', lazy('buildTypeScale'), ['Tap a ratio', '点比例']],
    ['Colour Wheel', '色相环', 'A hue ring round a saturation–brightness square; the swatch, HEX and a palette of neighbouring colours follow.', '色相环加饱和度–亮度方块；色块、HEX 值和邻近色板一起跟随。', lazy('buildColourWheel'), ['Drag round the ring · inside the square', '沿环拖动 · 在方块里拖动']],
    ['Fill Handle', '填充柄', 'Select the start of a series and drag the corner handle down: each cell fills with the next value as you pass it.', '选中一个序列的开头，向下拖动角上的填充柄，经过的单元格依次填入下一个值。', lazy('buildFillHandle'), ['Select two cells · drag the handle', '选两个单元格 · 拖填充柄']],
    ['Column Resize', '列宽拖拽', 'Drag a column edge and text truncates with an ellipsis; double-tap the edge to fit the widest cell.', '拖动列边线，放不下的文字以省略号截断；双击边线，自动适应最宽的内容。', lazy('buildColumnResize'), ['Drag an edge · double-tap it', '拖动边线 · 双击']],
    ['Smart Guides', '对齐参考线', 'Drag a shape: when its edges or centre line up with another, it snaps and a guide appears, with the gap measured.', '拖动图形：边或中心与其他图形对齐时自动吸附，显示参考线并标出间距。', lazy('buildSmartGuides'), ['Drag a shape', '拖动图形']],
    ['Layer Order', '图层顺序', 'Bring an object forward or send it back: it lifts and passes through the others, and its row in the layers list moves.', '上移或下移一个对象：它浮起、穿过其他对象，图层列表里的行也随之移动。', lazy('buildLayerOrder'), ['Select an object · forward / back', '选对象 · 上移 / 下移']],
    // ── B · 数据 Data
    ['Chart Crosshair', '图表十字线', 'A crosshair snaps to the nearest day; the tooltip follows on a spring and flips sides near the edge.', '十字线吸附到最近的一天，提示框弹性跟随，靠近边缘时换到另一侧。', lazy('buildChartCrosshair'), ['Move over the chart', '在图表上移动']],
    ['Donut Drill-down', '环图下钻', 'Tap a slice and it opens to fill the ring, then divides into its own parts; tap the centre to climb back.', '点一块，它展开铺满整个环，再分成自己的子项；点中心返回上一层。', lazy('buildDonutDrill'), ['Tap a slice · tap the centre', '点扇区 · 点中心']],
    ['Rank Change', '排名变动', 'When the scores update, rows trade places in one motion — climbers rise over, fallers sink under — and say how far they moved.', '分数更新时，各行一次性换位：上升的从上方越过，下降的从下方沉下，并标出变动名次。', lazy('buildRankChange'), ['Tap Update', '点刷新']],
    ['Contribution Map', '贡献热力', 'Days as squares, brighter when busier; hover for the count and date, with the week highlighted.', '每天一格，越忙越亮；悬停查看次数和日期，所在周一并高亮。', lazy('buildContributionMap'), ['Move over the days', '在格子上移动']],
    ['Map Clusters', '地图聚合', 'Pins gather into count bubbles; tap one and the map zooms in as it splits into its pins.', '定位点聚合成数字气泡；点一个，地图放大，气泡散开成各个定位点。', lazy('buildMapClusters'), ['Tap a bubble · tap −', '点气泡 · 点 −']],
    ['Elevation Profile', '海拔剖面', 'Run along a hike’s height profile; the same spot moves on the map and the distance, height and grade read out.', '沿路线的海拔剖面滑动，地图上同步移动，并读出距离、海拔和坡度。', lazy('buildElevationProfile'), ['Drag along the profile', '沿剖面拖动']],
    ['Gantt Bars', '甘特排期', 'Move or stretch a task; the tasks waiting on it are pushed along the chain of arrows.', '移动或拉长一个任务，依赖它的任务沿箭头链依次被推后。', lazy('buildGanttBars'), ['Drag a bar or its end', '拖动任务条或末端']],
    ['Seat Map', '选座', 'Pick seats in a cinema; taken ones shake, and the footer lists your seats and the total.', '在影厅里选座；已售座位会摇头拒绝，底部列出所选座位和总价。', lazy('buildSeatMap'), ['Tap seats', '点座位']],
    ['Delivery Track', '配送追踪', 'The courier moves along the route, the ETA counts down and the steps tick off; tap the courier to see who it is.', '骑手沿路线移动，预计时间倒数，各步骤依次完成；点骑手查看信息。', lazy('buildDeliveryTrack'), ['Tap the courier', '点骑手']],
    ['Servings Scaler', '份量换算', 'Change the servings and every amount is recalculated and rolls to its new value, in sensible units.', '改变份数，每样食材的用量重新计算并滚动到新数值，单位合理。', lazy('buildServingsScaler'), ['Tap a number of people', '点人数']],
    ['Funnel', '转化漏斗', 'Hover a stage to see who was lost before it fall away; switch periods and the bars re-size in turn.', '悬停某一阶段，看流失的人从边缘落下；切换时间段，各条依次调整宽度。', lazy('buildFunnel'), ['Move over a stage · switch period', '悬停阶段 · 切换时段']],
    ['Fare Calendar', '低价日历', 'Prices under each date, cheapest days glowing; tap two days and the band and round-trip total follow.', '每个日期下标出价格，最便宜的几天发亮；点两天，区间带和往返总价随之出现。', lazy('buildFareCalendar'), ['Tap a departure, then a return', '点出发日，再点返程日']],
    // ── C · 媒体与阅读 Media and reading
    ['Before / After', '前后对比', 'Drag the divider across a photo to compare the original with the edit; labels fade as the line nears them.', '在照片上拖动分隔线，对比原图和调色后；分隔线靠近时，标签自动淡出。', lazy('buildBeforeAfter'), ['Drag across the photo', '在照片上拖动']],
    ['Karaoke Lyrics', '逐字歌词', 'The current line fills word by word with the song and the list glides up as each line ends; tap a line to jump.', '当前一行随歌声逐字点亮，唱完一行列表上移；点任一行跳到那里。', lazy('buildKaraokeLyrics'), ['Tap a line', '点一行歌词']],
    ['Transcript Sync', '字幕同步', 'A highlight glides from word to word with the audio; tap any word to jump there.', '高亮随音频从一个词滑到下一个；点任意词跳到那里。', lazy('buildTranscriptSync'), ['Tap a word · play / pause', '点词 · 播放 / 暂停']],
    ['Chapter Bar', '章节进度', 'The progress bar is split into chapters; the one under you thickens and names itself.', '进度条按章节分段，指针下的一段变粗并显示章节名。', lazy('buildChapterBar'), ['Move along the bar · tap', '沿进度条移动 · 点击']],
    ['Scrub Preview', '拖动预览', 'A frame from that moment rides above the bar as you move along it, trailing a little; tap to jump.', '沿进度条移动，那一刻的画面浮在上方，略带拖尾；点击跳转。', lazy('buildScrubPreview'), ['Move along the bar · tap', '沿进度条移动 · 点击']],
    ['Playback Speed', '倍速', 'Pick a speed: the waveform squeezes or stretches, the time left rolls and the time saved is noted.', '选择倍速：波形随之压缩或拉伸，剩余时间滚动，并标出节省的时间。', lazy('buildPlaybackSpeed'), ['Tap a speed', '点倍速']],
    ['Thread Collapse', '楼层折叠', 'Tap a guide line to fold a branch into a replies pill; tap the pill to open it again.', '点引导线，把一整支回复折叠成小标签；点标签重新展开。', lazy('buildThreadCollapse'), ['Tap a guide line · tap the pill', '点引导线 · 点标签']],
    ['Selection Toolbar', '划词工具条', 'Select words and a toolbar rises over them; highlight wipes a marker across, comment pins a note, bold thickens.', '划选文字，工具条在上方升起；高亮会扫过一道记号，评论在页边钉一个标记，加粗让字变粗。', lazy('buildSelectionToolbar'), ['Drag across words · tap a tool', '划选文字 · 点工具']],
    ['Text Size', '字号预览', 'Choose a reading size and the article re-flows live, with how many screens it now takes.', '选择阅读字号，文章实时重排，并显示现在要占几屏。', lazy('buildTextSize'), ['Tap a size', '点字号']],
    ['Cookie Choices', '隐私选择', 'A fair consent panel: Reject all is as easy as Accept all; it shrinks to a badge that remembers your choice.', '公平的隐私面板：全部拒绝和全部接受一样容易；选完缩成一个记住选择的小徽章。', lazy('buildCookieChoices'), ['Tap a toggle · reject / accept · the badge', '点开关 · 拒绝 / 接受 · 点徽章']],
    ['360° Spin', '360° 旋转', 'Turn a mug round with momentum; the handle passes behind, the mark slides across, and notes appear for what faces you.', '带惯性转动马克杯：把手转到后面，图标滑过正面，朝向你的部位会出现说明。', lazy('buildSpin360'), ['Drag sideways · flick', '横向拖动 · 轻甩']],
    ['Contents Follow', '目录跟随', 'Scroll the article and the contents marker slides to the section you’re reading; tap a heading to glide there.', '滚动文章，目录标记滑到正在阅读的章节；点目录项，文章平滑滚动过去。', lazy('buildContentsFollow'), ['Drag or scroll · tap a heading', '拖动或滚动 · 点目录']],
];
if (typeof UIM !== 'undefined' && typeof W7 !== 'undefined') {
    const def = UIM.addSet({
        id: '17',
        no: '11',
        name: { en: 'Intuition', zh: '直觉' },
        sub: { en: 'Making · Data · Media · 36 components', zh: '造物 · 数据 · 媒体 · 36 个组件' },
        tag: { en: 'INTUITION', zh: '直觉' },
        credit: { en: 'Intuition · 36 new components · making, data, media · spring physics · React', zh: '直觉 · 36 个全新组件 · 造物、数据、媒体 · 弹簧物理 · React' },
    });
    CARDS.forEach(([en, zh, dEn, dZh, build, how]) => def(en, zh, dEn, dZh, build, how));
}
}
