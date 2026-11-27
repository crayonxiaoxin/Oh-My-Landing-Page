(function () {
  'use strict';

  var cfg = window.siteConfig || {};
  var defaults = {
    // "random" = 每次随机且与上次不同；也可固定为任意一套风格名
    style: 'random',
    domain: 'yourdomain.com',
    badge: 'COMING SOON',
    headline: '还没想好放什么，\n但想让它足够好看。',
    subheadline: '在决定之前，先让它体面地空着。',
    rotatingWords: ['一个博客', '一个作品集', '一个小工具', '一次实验', '什么都不放'],
    footer: '© {year} {domain} · 暂时留白',
    theme: {}
  };

  var site = Object.assign({}, defaults, cfg);
  var theme = Object.assign({}, defaults.theme, cfg.theme || {});

  function $(id) { return document.getElementById(id); }

  var STYLES = [
    'editorial', 'terminal', 'swiss', 'poster', 'noir',
    'nodeloc', 'linuxdo', 'nodeseek', 'sbforum',
    'twitter', 'apple', 'google', 'getdesign', 'opencode', 'openai'
  ];
  var STYLE_TEXT = {
    editorial: { badge: 'NO CONTENT YET', prefix: '或许会是' },
    terminal:  { badge: 'STATUS: IDLE',   prefix: 'maybe:' },
    swiss:     { badge: '01 / 占位',      prefix: '可能是' },
    poster:    { badge: '暂 停 营 业',    prefix: '也许是' },
    noir:      { badge: '—',             prefix: '也许是' },
    nodeloc:   { badge: 'NEW THREAD',     prefix: '或许会是' },
    linuxdo:   { badge: 'TOPIC / 占位',   prefix: '楼主想发的是' },
    nodeseek:  { badge: '节点讨论',       prefix: '可能会是' },
    sbforum:   { badge: '新帖',           prefix: '说不定是' },
    twitter:   { badge: '稍后发布',       prefix: '正在想：' },
    apple:     { badge: 'Something is coming.', prefix: 'maybe:' },
    google:    { badge: '尚未决定',       prefix: '也许是' },
    getdesign: { badge: 'DESIGN SPEC',    prefix: '设计规范：' },
    opencode:  { badge: 'SESSION / IDLE', prefix: '任务：' },
    openai:    { badge: 'INTRODUCING',    prefix: 'could be' }
  };

  // 选择风格：URL 参数 > config > 随机（且不与上次不同）
  var queryStyle = new URLSearchParams(window.location.search).get('style');
  var configured = STYLES.indexOf(site.style) !== -1 ? site.style : null;
  var forced = STYLES.indexOf(queryStyle) !== -1 ? queryStyle : configured;
  var style;

  if (forced) {
    style = forced;
  } else {
    var prev = null;
    try { prev = window.localStorage.getItem('landing-style'); } catch (e) {}
    var pool = STYLES.filter(function (s) { return s !== prev; });
    style = pool[Math.floor(Math.random() * pool.length)];
    try { window.localStorage.setItem('landing-style', style); } catch (e) {}
  }

  document.documentElement.setAttribute('data-style', style);

  // 每套风格的文案口吻
  var text = STYLE_TEXT[style] || { badge: site.badge, prefix: '也许会是' };

  // 应用主题色（config.theme 可覆盖默认色）
  var root = document.documentElement;
  var themeMap = {
    bg: '--bg', text: '--text', muted: '--muted',
    accent1: '--accent1', accent2: '--accent2', accent3: '--accent3'
  };
  Object.keys(themeMap).forEach(function (key) {
    if (theme[key]) root.style.setProperty(themeMap[key], theme[key]);
  });

  // 自动读取当前访问域名
  function resolveDomain() {
    if (site.autoDomain === false) return site.domain;
    var host = window.location.hostname || '';
    var isLocal = window.location.protocol === 'file:' ||
      /^(localhost|127\.0\.0\.1|\[?::1\]?)$/i.test(host);
    if (!host || isLocal) return site.domain;
    return host.replace(/^www\./i, '');
  }

  var displayDomain = resolveDomain();

  // 填充文案
  $('badge').textContent = text.badge;
  $('domain').textContent = displayDomain;
  $('headline').textContent = site.headline;
  $('subheadline').textContent = site.subheadline;
  $('rotating-prefix').textContent = text.prefix;
  document.title = displayDomain + ' · Coming Soon';
  $('footer').textContent = String(site.footer)
    .replace('{year}', new Date().getFullYear())
    .replace(/\{domain\}/g, displayDomain);

  // 轮播词（静态切换，无淡入淡出，减少动效感）
  var words = Array.isArray(site.rotatingWords) && site.rotatingWords.length
    ? site.rotatingWords
    : defaults.rotatingWords;
  var wordEl = $('rotating-word');
  var index = 0;

  function showWord() {
    wordEl.textContent = words[index];
    index = (index + 1) % words.length;
  }
  showWord();
  window.setInterval(showWord, 3200);
})();
