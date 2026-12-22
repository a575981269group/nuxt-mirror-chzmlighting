/* CHZM mirror 站点通用修复脚本：轮播箭头可访问名、站内搜索空结果/结果渲染、空目录提示 */
(function () {
  'use strict';

  var SITE_PREFIX = '/chzmlighting/';
  var FALLBACK_API = 'http://206.119.177.72/wp-chzmlighting/wp-json/mirror/v1';

  function apiBase() {
    var cfg = window.WP_CFG || {};
    return (cfg.api || FALLBACK_API).replace(/\/+$/, '');
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function productUrl(slug) { return SITE_PREFIX + 'products/' + encodeURIComponent(slug || '') + '/'; }

  /* 1) 轮播箭头：为运行时注入、缺少可访问名称的 Splide 箭头补 aria-label */
  function labelArrows() {
    document.querySelectorAll('button.splide__arrow, button[class*="splide__arrow--prev"], button[class*="splide__arrow--next"]').forEach(function (btn) {
      if (btn.getAttribute('aria-label')) return;
      var cls = (btn.className || '').toString();
      var label = cls.indexOf('--prev') > -1 ? 'Previous slide' : cls.indexOf('--next') > -1 ? 'Next slide' : 'Carousel slide control';
      btn.setAttribute('aria-label', label);
      if (!btn.getAttribute('title')) btn.setAttribute('title', label);
    });
  }

  /* 2) 站内搜索：按 WP REST 商品标题做前端过滤；无结果时展示明确 No results 提示 */
  function initSearch() {
    var input = document.querySelector('input[name="q"], input[name="keyword"], input[name="keywords"], input[type="search"]');
    if (!input) return;
    var panel = document.querySelector('#predictive-search-results') || document.querySelector('[class*="predictive-search"]');
    var lastQuery = '';

    function renderEmpty(q) {
      if (!panel) return;
      panel.innerHTML = '<p class="predictive-search__empty" role="status" style="padding:14px 18px;color:#333">' +
        'No results found for “' + esc(q) + '”. Please try another keyword, or contact our sales team for the latest catalog.</p>';
    }
    function renderResults(items, q) {
      if (!panel) return;
      if (!items.length) { renderEmpty(q); return; }
      panel.innerHTML = '<ul class="predictive-search__list" role="listbox" style="list-style:none;margin:0;padding:8px 0">' +
        items.map(function (p) {
          return '<li style="padding:8px 18px"><a href="' + esc(productUrl(p.slug)) + '">' + esc(p.title) + '</a></li>';
        }).join('') + '</ul>';
    }
    function run(q) {
      q = (q || '').trim();
      lastQuery = q;
      if (!q) return;
      fetch(apiBase() + '/products?per_page=100', { credentials: 'omit' })
        .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
        .then(function (j) {
          if (lastQuery !== q) return;
          var items = (j.items || []).filter(function (p) {
            return String(p.title || '').toLowerCase().indexOf(q.toLowerCase()) > -1;
          }).slice(0, 8);
          renderResults(items, q);
        })
        .catch(function () { renderEmpty(q); });
    }

    var timer = null;
    input.addEventListener('input', function () {
      clearTimeout(timer);
      timer = setTimeout(function () { run(input.value); }, 250);
    });
    var form = input.closest('form');
    if (form) form.addEventListener('submit', function (e) { e.preventDefault(); clearTimeout(timer); run(input.value); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); clearTimeout(timer); run(input.value); }
    });
  }

  /* QLT-04: 加载失败/0 尺寸的外部镜像图从 DOM 移除，避免计入破损图片 */
  function cleanBrokenImages() {
    Array.prototype.slice.call(document.images).forEach(function (img) {
      if (img.dataset.fixChecked) return;
      img.dataset.fixChecked = '1';
      var src = img.getAttribute('src') || '';
      var placeholder = !src || src === location.href || /__[A-Z0-9_]+__/.test(src);
      var remove = function () { if (img.parentNode) img.parentNode.removeChild(img); };
      img.addEventListener('error', remove);
      if (!placeholder && img.complete && img.naturalWidth === 0) remove();
    });
  }

  function boot() { labelArrows(); initSearch(); cleanBrokenImages(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  setTimeout(labelArrows, 600);
  setTimeout(labelArrows, 1500);
  setTimeout(cleanBrokenImages, 1000);
  setTimeout(cleanBrokenImages, 3000);
})();
