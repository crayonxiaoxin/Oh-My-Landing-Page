# Oh My Landing Page

> 一个给「还没想好放什么」的域名用的落地页。  
> A quiet, well-designed placeholder page for domains that are not ready yet.

**零构建 · 零依赖 · 零后端 · 15 套风格 · 自动域名**

**在线示例**：[https://crayonxiaoxin.github.io/Oh-My-Landing-Page](https://crayonxiaoxin.github.io/Oh-My-Landing-Page)

Oh My Landing Page 是一个纯静态的域名占位页。它不收集信息、不提供假按钮、不展示任何品牌资产，只保留域名、一句标语、一个轮播词和页脚。设计上只借鉴参考站点的配色、字体与版式语言，而不是复制它们的界面。

<a id="toc"></a>

## 目录

- [为什么做这个项目](#why)
- [特性](#features)
- [快速开始](#quick-start)
- [工作原理](#how-it-works)
- [配置参考](#configuration)
- [部署](#deployment)
- [风格目录](#styles)
- [新增一套风格](#adding-a-style)
- [常见问题](#faq)
- [参与贡献](#contributing)
- [许可证](#license)

<a id="why"></a>

## 为什么做这个项目

注册了一个域名，但还没决定拿它做什么。直接放一个 Nginx 默认页太潦草，做一个完整网站又太早。

这个项目提供一个体面的中间状态：部署后自动显示当前域名， visitor 每次进入看到不同风格的排版，而维护者只需要托管几个静态文件。

<a id="features"></a>

## 特性

- **自动域名**：部署后不用改代码。页面通过 `location.hostname` 读取当前访问域名，并自动去掉 `www.`。本地 `file://` / `localhost` 会回退到配置中的兜底域名。
- **15 套随机风格**：每次刷新随机切换，并通过 `localStorage` 避免连续两次重复。
- **URL 固定风格**：访问 `?style=nodeloc` 可临时锁定某一套，不修改源码、不影响其他访客。
- **可视化预览面板**：`style-preview.html` 支持一键切换全部风格、窄屏预览、刷新和在新标签打开；选择只存面板自己的 `localStorage`。
- **没有无用功能**：没有表单、登录注册、搜索框、外链按钮、统计脚本或 toast。
- **部署简单**：没有 npm、没有构建步骤、没有服务端。把目录丢到任意静态托管即可。

<a id="quick-start"></a>

## 快速开始

本仓库根目录就是站点根目录，也是 Git 仓库根目录。

```bash
cd landing-page
python3 -m http.server 8137
```

打开以下地址查看落地页与预览面板：

```text
http://127.0.0.1:8137/index.html
http://127.0.0.1:8137/style-preview.html
```

也可以直接双击 `index.html` 打开，但 `file://` 协议下浏览器不会提供真实 hostname，页面会显示 `config.js` 中的 `domain` 兜底值。

### 最小文件集

```text
landing-page/
├── index.html              # 页面结构
├── config.js               # 唯一需要按需修改的配置
├── script.js               # 域名读取、风格选择、文案填充、轮播词
├── styles.css              # 15 套 [data-style] 风格
├── style-preview.html      # 本地风格预览面板
├── README.md
└── .gitignore
```

<a id="how-it-works"></a>

## 工作原理

页面加载顺序非常简单：

1. `config.js` 定义文案、域名兜底值与默认风格。
2. `script.js` 读取当前 `hostname`，决定展示域名；再按 URL 参数、`config.style`、随机池的优先级选择风格。
3. 选中的风格名写入 `<html data-style="...">`。
4. `styles.css` 通过 `[data-style="..."]` 作用域变量控制配色、字体、字号、对齐、分隔线和间距。
5. 文案填充到对应节点，轮播词定时切换。

随机逻辑会读取 `localStorage.landing-style`，从风格池中排除上一次的风格后再随机选择，因此连续刷新不会重复同一套。

<a id="configuration"></a>

## 配置参考

所有可配置项都在 `config.js`，通常一个字都不用改。

| 字段 | 默认值 | 说明 |
| --- | --- | --- |
| `style` | `"random"` | 默认随机；也可固定为下方任意风格参数 |
| `autoDomain` | `true` | 是否使用当前访问域名。本地预览会自动回退 |
| `domain` | `"yourdomain.com"` | 本地预览用的兜底域名 |
| `badge` | `"COMING SOON"` | 默认小标签文案；各风格会按自己的口吻覆盖 |
| `headline` | `"还没想好放什么，\n但想让它足够好看。"` | 主标题，支持 `\n` 换行 |
| `subheadline` | `"在决定之前，先让它体面地空着。"` | 副标题 |
| `rotatingWords` | 5 个中文短语 | 「也许会是 ___」后面的轮播词数组 |
| `footer` | `"© {year} {domain} · 暂时留白"` | 页脚，支持 `{year}` 与 `{domain}` 占位符 |
| `theme` | `{}` | 可选颜色覆盖。每套风格自带配色，一般不用填 |

固定风格示例：

```js
window.siteConfig = {
  style: "nodeloc",
  autoDomain: true
};
```

临时查看某一套风格，也可以完全不碰配置文件：

```text
https://yourdomain.com/?style=twitter
```

URL 参数优先级高于 `config.style`。参数必须是有效的风格名，否则会回退到正常选择逻辑。

<a id="deployment"></a>

## 部署

把本目录作为站点根目录即可，不需要构建命令。

| 平台 | 推荐配置 |
| --- | --- |
| GitHub Pages | Settings → Pages → Build and deployment → Source: Deploy from a branch → `main` / `/ (root)` |
| Cloudflare Pages | Framework preset: None；Build command 留空；Output directory 留空或填 `.` |
| Vercel | Root Directory 选 `landing-page`；Framework: Other；Build Command 留空；Output Directory 保持默认 |

部署后访问域名，页面会自动显示该域名，无需修改 `config.js`。如果想绑定 `www` 之外的子域名，也无需改代码。

本项目已部署一个 GitHub Pages 示例，可直接查看实际效果：

```text
https://crayonxiaoxin.github.io/Oh-My-Landing-Page
```

`style-preview.html` 会随站点一起部署，但首页没有任何链接指向它。若不想公开预览面板，部署前删除该文件即可。

<a id="styles"></a>

## 风格目录

### 排版 / 印刷

| 参数 | 名称 | 视觉线索 |
| --- | --- | --- |
| `editorial` | 报纸编辑部 | 米白纸面、衬线标题、细双线 |
| `terminal` | 终端命令行 | 黑绿等宽、扫描线、`$` 提示符 |
| `swiss` | 瑞士网格 | 米灰底、细蓝竖条、严格左对齐 |
| `poster` | 复古海报 | 牛皮纸、红印小标题、克制衬线 |
| `noir` | 暗色极简 | 黑底、暖橙点缀、极少元素 |

### 论坛 / 社区

| 参数 | 名称 | 视觉线索 |
| --- | --- | --- |
| `nodeloc` | NodeLoc | 浅灰底、绿橙双色细条、`[ 主题 ]` 标签 |
| `linuxdo` | Linux DO | 淡蓝提示条、灰底蓝边引用块 |
| `nodeseek` | NodeSeek | 方格纸、圆角白卡、绿色实心标签 |
| `sbforum` | sb.sb | 深色顶条、黄色方块、浅灰正文块 |

### 品牌 / 产品

| 参数 | 名称 | 视觉线索 |
| --- | --- | --- |
| `twitter` | Twitter | 蓝色封面带、圆角资料卡、蓝色链接词 |
| `apple` | Apple | 纯白留白、大标题、一抹蓝 |
| `google` | Google | 多彩文字、细分隔线 |
| `getdesign` | getdesign.md | 暗色网格、荧光绿、技术文档式标题 |
| `opencode` | OpenCode | 白底细重大标题、等宽方括号标签 |
| `openai` | OpenAI | 纯黑底白字、极简发布感 |

<a id="adding-a-style"></a>

## 新增一套风格

新增风格时请保持内容结构不变，只通过 CSS 改变视觉语言。

1. 在 `script.js` 的 `STYLES` 数组加入新参数名。
2. 在 `STYLE_TEXT` 中加入该风格的 `badge` 与 `prefix` 文案。
3. 在 `styles.css` 增加 `[data-style="xxx"] { ... }` 变量段，必要时再补少量结构样式。
4. 在 `style-preview.html` 的分组列表里加入按钮，方便验证。
5. 用预览面板检查 1440px 与 500px 视口，确认无溢出与重叠。

设计约束：

- 不展示品牌名、logo、搜索框、登录注册或其他无功能控件。
- 优先用排版、配色、分隔线和留白建立识别度。
- 避免廉价渐变、发光、粒子和不必要的动效。

<a id="faq"></a>

## 常见问题

**需要手动改域名吗？**  
不需要。部署后 `autoDomain` 会自动读取访问域名。只有本地预览才会使用 `config.js` 中的 `domain`。

**为什么本地打开是 `yourdomain.com`？**  
`file://`、`localhost`、`127.0.0.1` 没有可供展示的真实域名，代码会主动回退到兜底值。

**刷新时总随机到同一套怎么办？**  
正常不会。`localStorage.landing-style` 会记录当前风格，下一次随机会把它排除。清除浏览器存储后会重新可能抽到它。

**能固定所有人看到的风格吗？**  
可以，把 `config.js` 里的 `style` 改成具体参数即可，例如 `"nodeloc"`。`?style=` 只影响当前这次访问。

**`theme` 为什么默认是空的？**  
每套风格自带完整配色。旧版本曾用全局 `theme` 覆盖颜色，导致浅色风格被深色值污染，因此现在默认不启用。

**预览面板会被访客看到吗？**  
只有知道路径的人直接访问才会看到，首页没有入口。需要隐藏时删除 `style-preview.html` 即可。

<a id="contributing"></a>

## 参与贡献

欢迎提交 Issue 或 Pull Request。提交前请注意：

- 新增或修改风格时，同时更新 `script.js`、`styles.css` 和 `style-preview.html`，避免风格池与预览列表不一致。
- 不引入品牌资产、假控件、统计脚本或外部运行时依赖。
- 至少验证桌面与窄屏两种视口。
- 不提交 `.DS_Store`、日志文件或本地临时文件。

<a id="license"></a>

## 许可证

当前项目未附带 `LICENSE` 文件。若要公开发布，请在仓库根目录补充你选择的开源许可证，并在 README 中注明。
