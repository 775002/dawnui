<h1 align="center">
  DawnUI
  <a href="https://github.com/csuyincs-creator/dawnui/stargazers"><img src="https://img.shields.io/github/stars/csuyincs-creator/dawnui?style=flat&amp;logo=github&amp;label=Stars&amp;color=ff8045" alt="GitHub Stars"></a>
</h1>

<p align="center">
  <b>279 个组件 · 10 个应用界面 · 2 个创意网站</b><br>
  279 components · 10 app interfaces · 2 creative websites
</p>

<p align="center">
  <a href="https://dawnuix.vercel.app/">在线体验 · Live</a>　·　
  <a href="#中文">中文</a>　·　
  <a href="#english">English</a>　·　
  <a href="https://dawnuix.vercel.app/works/">作品 · Works</a>　·　
  <a href="https://dawnuix.vercel.app/author/">作者 · Author</a>
</p>

<p align="center">
  <a href="https://dawnuix.vercel.app/"><img src="docs/readme/home.png" width="880" alt="DawnUI 浅色首页，导航下方可切换组件、应用和创意，首屏展示八个可交互组件 · DawnUI in light mode"></a>
</p>

## 中文

在 DawnUI 里，可以从一处交互开始，也可以从完整的网页往回看。试着拖动首页的黑胶唱片，再打开 THIRTY-THREE 唱片厂牌，看看同一个搓碟动作怎样用在网站首屏。

### [组件 · Components](https://dawnuix.vercel.app/components/)

279 个组件分为弹性、瞬间、机制、仪器、精简、构件、[维度](https://dawnuix.vercel.app/components/?set=10)、[手感](https://dawnuix.vercel.app/components/?set=14)八个合集。按 11 种类型筛选，或用「问 MOSS」搜索。205 个可以动手操作，74 个自动演示。

[3D 模型](https://dawnuix.vercel.app/components/?type=models)收录在「06 构件」。点一下 Codex 教授让他挥手，或拆开 MOSS 查看内部结构。可下载 GLB，也可复制完整 HTML 保留交互。

<p align="center">
  <a href="https://dawnuix.vercel.app/components/"><img src="docs/readme/components.png" width="880" alt="组件库的流体玻璃精选作品、筛选栏和组件网格 · Component library with featured glass cards"></a>
</p>

**带走一个组件**　打开组件详情，点击「复制完整文件」，保存为 `.html` 即可单独运行。「维度」的 36 个组件已将 React 运行库内置到导出文件中，无需安装。

### [应用 · Applications](https://dawnuix.vercel.app/apps/)

在[折线速递](https://dawnuix.vercel.app/apps/#delivery)追踪包裹，在[航空旅行](https://dawnuix.vercel.app/apps/#air)挑选座位，或在[智能体运维](https://dawnuix.vercel.app/apps/#agents)的三维城市中查看任务、模拟审批。在[团队分析](https://dawnuix.vercel.app/apps/#analytics)中旋转任务图、聚焦单日或切换到平面热力图。十个应用均支持中英切换。运单、航班、智能体和团队统计使用演示数据。

<p align="center">
  <a href="https://dawnuix.vercel.app/apps/"><img src="docs/readme/apps.png" width="880" alt="十个可交互应用界面，包含折线速递、航空旅行和智能体运维 · Ten interactive app interfaces"></a>
</p>

<p align="center">
  <a href="https://dawnuix.vercel.app/apps/#analytics"><img src="docs/readme/analytics.png" width="880" alt="团队分析的任务趋势与活跃热力图 · Team analytics"></a>
</p>

### [创意 · Creative](https://dawnuix.vercel.app/creative/)

- [THIRTY-THREE](https://dawnuix.vercel.app/creative/#thirty-three)　拖动黑胶唱片，松手看它靠惯性继续转动。点开专辑封面，用左右键切换。
- [VANTA](https://dawnuix.vercel.app/creative/#vanta)　放大外套上的雨珠和拉链，旋转斜挎包，再拆开看肩带、包体和前袋。

<p align="center">
  <a href="https://dawnuix.vercel.app/creative/"><img src="docs/readme/creative.png" width="880" alt="THIRTY-THREE 独立唱片厂牌与 VANTA 机能服饰 · Two interactive brand sites"></a>
</p>

### [过程灵感 · In Progress](https://dawnuix.vercel.app/process/)

从页脚进入独立实验区。在[暗房](https://dawnuix.vercel.app/process/#darkroom)里叠印底片，或打开 [Bento](https://dawnuix.vercel.app/process/#bento) 的天气主题，拨动雨夜油纸伞。试作和图鉴单独收录，不计入主展区的组件与应用总数。

<p align="center">
  <a href="https://dawnuix.vercel.app/process/"><img src="docs/readme/process.png" width="880" alt="过程灵感画廊中的褶影吊灯、列车与行李箱 · In Progress gallery"></a>
</p>

### 本地运行

在仓库根目录启动静态服务器，打开 [localhost:5178](http://localhost:5178/)。仓库提供可直接预览的站点文件，创意网站包含打包好的前端依赖。

```sh
git clone https://github.com/csuyincs-creator/dawnui.git
cd dawnui
python3 -m http.server 5178
```

| 目录 · Directory | 内容 · Contents |
| --- | --- |
| `components/` | 组件搜索、筛选与单文件导出 · Search, filter and export components |
| `apps/` · `creative/` | 应用和创意网站入口 · App and creative galleries |
| `process/` | 页脚的「过程灵感」收录摄影实验室、动效试作与三套图鉴 · In Progress includes Camera Lab (WebGL 2), motion studies and three collections |
| `web/` | 交互页面、预览图与资源 · Interactive pages, thumbnails and assets |
| `works/` · `author/` | 视频、文章与作者介绍 · Videos, articles and author profile |
| `lib/` · `site/` | 组件源码、共用样式、目录与作品数据 · Component source, styles and catalogues |

### 许可

DawnUI 采用 [PolyForm Noncommercial License 1.0.0](LICENSE.md)。个人学习、研究、教学等非商业用途可免费使用。分享副本时请保留协议及其中的 `Required Notice:` 行。客户项目、商业产品或企业网站等商业用途请先[联系清晨方白晓](mailto:csuyincs@gmail.com?subject=DawnUI%20commercial%20license)获取授权。

## English

Try dragging the record on the home page, then open THIRTY-THREE to see how the same gesture works at the scale of a full website.

- **[Components](https://dawnuix.vercel.app/components/)** — 279 interactions in eight sets, including 36 [Dimensions](https://dawnuix.vercel.app/components/?set=10) cards and 36 [Tactile](https://dawnuix.vercel.app/components/?set=14) controls. Filter by type or search with Ask MOSS. Try 205 hands-on components and watch 74 animated demos. Open a component and choose **Copy full file** to save it as a standalone HTML page. Dimensions exports include the React runtime. The [3D models](https://dawnuix.vercel.app/components/?type=models) in Blocks support GLB downloads and offline interaction.
- **[Applications](https://dawnuix.vercel.app/apps/)** — Track a parcel in [Fold Express](https://dawnuix.vercel.app/apps/#delivery), choose a seat in [Dawn Air](https://dawnuix.vercel.app/apps/#air), or review a request in the 3D city of [Agent Operations](https://dawnuix.vercel.app/apps/#agents). Explore daily deliveries in [Team Analytics](https://dawnuix.vercel.app/apps/#analytics). All ten demos support English and Chinese. Shipments, flights, agents and team metrics use simulated data.
- **[Creative](https://dawnuix.vercel.app/creative/)** — Spin the vinyl and browse album art at THIRTY-THREE. Inspect the fabric and take apart a 3D sling bag at VANTA.

- **[In Progress](https://dawnuix.vercel.app/process/)** — Layer negatives in the [Darkroom](https://dawnuix.vercel.app/process/#darkroom) or explore the interactive paper umbrella in [Bento](https://dawnuix.vercel.app/process/#bento). The footer links to these experiments, which are counted separately from the main library.

To run the site locally, follow the [setup steps](#本地运行) above. The static site includes the bundled libraries for the creative demos.

### License

DawnUI is free for non-commercial use under the [PolyForm Noncommercial License 1.0.0](LICENSE.md). Keep the license and its `Required Notice:` line with shared copies. For commercial use, including client projects, products and company websites, [contact the author](mailto:csuyincs@gmail.com?subject=DawnUI%20commercial%20license) first.

---

<p align="center">
  Made by <b>清晨方白晓</b> · Fang Baixiao in the morning<br>
  <a href="https://github.com/csuyincs-creator/dawnui">GitHub</a> ·
  <a href="https://dawnuix.vercel.app/">Live</a> ·
  <a href="LICENSE.md">License</a>
</p>

<p align="center"><sub>微信支付 · WeChat Pay</sub></p>
<h3 align="center">请我喝杯咖啡 · Buy me a coffee</h3>

<p align="center">如果 DawnUI 帮你省了点时间，可以请我喝杯咖啡。完全随意，都很感谢。<br>
If DawnUI saved you some time, you can treat me to a coffee. Entirely optional, always appreciated.</p>

<p align="center"><img src="site/tip-qr.png" width="220" alt="WeChat Pay code for 清晨方白晓 / 清晨方白晓的微信收款码"></p>

<p align="center"><sub>用微信扫一扫。在手机微信里，长按二维码即可识别。<br>
Scan with WeChat. In WeChat on your phone, long-press the code.</sub></p>

## Star History

<p align="center">
  <a href="https://www.star-history.com/?repos=csuyincs-creator%2Fdawnui&amp;type=date">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=csuyincs-creator/dawnui&amp;type=date&amp;theme=dark">
      <img width="800" alt="DawnUI 的 GitHub Star 增长曲线 · DawnUI stars over time" src="https://api.star-history.com/chart?repos=csuyincs-creator/dawnui&amp;type=date">
    </picture>
  </a>
</p>
