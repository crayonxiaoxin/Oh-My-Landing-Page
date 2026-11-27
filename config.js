/**
 * 部署后通常一个字都不用改：页面会自动读取当前访问的域名。
 * 只有本地预览（file:// 或 localhost）才会用到下面的 fallback 域名。
 */
window.siteConfig = {
  // 风格：random = 每次进入随机且与上次不同
  // 也可固定为下列任意一套：
  // editorial / terminal / swiss / poster / noir
  // nodeloc / linuxdo / nodeseek / sbforum
  // twitter / apple / google / getdesign / opencode / openai
  // 访问时加 ?style=apple 也能临时固定某一套
  style: "random",

  // 自动使用当前访问域名（默认开启，部署后无需手动改域名）
  autoDomain: true,

  // 自动获取失败时的兜底域名，仅本地预览可见
  domain: "yourdomain.com",

  // 顶部小标签
  badge: "COMING SOON",

  // 主标题（支持换行，用 \n）
  headline: "还没想好放什么，\n但想让它足够好看。",

  // 副标题
  subheadline: "在决定之前，先让它体面地空着。",

  // 轮播词：会依次出现在「也许会是 ___」后面
  rotatingWords: [
    "一个博客",
    "一个作品集",
    "一个小工具",
    "一次实验",
    "什么都不放"
  ],

  // 页脚文字（{year} → 当前年份，{domain} → 当前域名）
  footer: "© {year} {domain} · 暂时留白",

  // 配色由每套风格自带，无需在此设置。
  // 若想强制覆盖某套风格的某个颜色，可填 theme，例如：
  // theme: { bg: "#000000", text: "#ffffff" }
  theme: {}
};
