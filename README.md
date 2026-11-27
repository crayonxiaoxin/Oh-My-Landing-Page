# Oh My Landing Page

一个给「还没想好放什么」的域名用的落地页。纯静态、零构建，适合部署到 GitHub Pages、Cloudflare Pages 或 Vercel。

页面只保留域名、一句标语、轮播词和页脚；没有表单、按钮、搜索框、登录注册，也不展示任何品牌名或 logo。风格只借鉴配色、字体和版式语言。

## 特性

- **自动域名**：部署后无需改代码，页面通过 `location.hostname` 自动显示当前访问域名，并去掉 `www.` 前缀。本地预览回退到 `config.js` 里的 `domain`。
- **15 套风格随机进入**：每次刷新随机切换，并通过 `localStorage` 避免连续两次重复。
- **临时固定风格**：访问时加 `?style=nodeloc` 即可固定查看某一套，不修改源码。
- **内置预览面板**：`style-preview.html` 可以一键切换全部风格、切换窄屏、在新标签打开；选择只存在面板自己的 `localStorage` 中。
- **零依赖**：没有 npm、没有构建步骤，四个核心文件加一个配置文件就是整个站点。

## 目录结构

本目录即项目根目录，也是需要部署的站点根目录。

```text
landing-page/
├── README.md
├── index.html              # 页面结构
├── config.js               # 唯一需要按需修改的配置文件
├── script.js               # 域名读取、风格选择、文案填充、轮播词
├── styles.css              # 15 套 [data-style] 风格
└── style-preview.html      # 风格预览面板
```

## 本地预览

在本目录启动一个静态服务器：

```bash
cd landing-page
python3 -m http.server 8137
```

然后打开：

```text
http://127.0.0.1:8137/style-preview.html
```

也可以直接双击打开 `index.html`，但 `file://` 下会显示 `config.js` 中的兜底域名，而不是真实访问域名。

## 部署

把本目录作为站点根目录即可，不需要构建命令。

| 平台 | 配置 |
| --- | --- |
| GitHub Pages | Settings → Pages → Source 选择 `main` 分支的 `/ (root)` |
| Cloudflare Pages | Framework preset: None；Build command 留空；Output directory 留空或填 `.` |
| Vercel | Root Directory 选 `landing-page`；Framework: Other；Build Command 留空；Output Directory 留默认即可 |

## 配置

所有可改内容都在 `config.js`：

| 字段 | 说明 |
| --- | --- |
| `style` | 默认 `"random"`。也可固定为下方任意风格名 |
| `autoDomain` | 默认 `true`，自动使用当前访问域名；本地 `file://` / `localhost` 会回退到 `domain` |
| `domain` | 本地预览用的兜底域名，例如 `yourdomain.com` |
| `badge` | 默认小标签文案；各风格会按自己的口吻覆盖它 |
| `headline` | 主标题，支持 `\n` 换行 |
| `subheadline` | 副标题 |
| `rotatingWords` | 「也许会是 ___」后面的轮播词数组 |
| `footer` | 页脚，支持 `{year}` 和 `{domain}` 占位符 |
| `theme` | 可选颜色覆盖，默认 `{}`。每套风格自带配色，一般不用填 |

固定风格示例：

```js
window.siteConfig = {
  style: "nodeloc",
  autoDomain: true
};
```

临时查看某一套风格，也可以不碰配置文件，直接在 URL 后加参数：

```text
https://yourdomain.com/?style=twitter
```

## 风格列表

**排版 / 印刷**

| 参数 | 风格 |
| --- | --- |
| `editorial` | 报纸编辑部 |
| `terminal` | 终端命令行 |
| `swiss` | 瑞士网格 |
| `poster` | 复古海报 |
| `noir` | 暗色极简 |

**论坛 / 社区**

| 参数 | 风格 |
| --- | --- |
| `nodeloc` | NodeLoc |
| `linuxdo` | Linux DO |
| `nodeseek` | NodeSeek |
| `sbforum` | sb.sb |

**品牌 / 产品**

| 参数 | 风格 |
| --- | --- |
| `twitter` | Twitter |
| `apple` | Apple |
| `google` | Google |
| `getdesign` | getdesign.md |
| `opencode` | OpenCode |
| `openai` | OpenAI |

## Git

本目录就是 Git 仓库根目录，首次提交已创建。后续正常 `git add` / `git commit` 即可。
