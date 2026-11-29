/* 戈壁滩 — 页面逻辑 */
(function () {
  'use strict';

  var posts = (window.GOBI_POSTS || []).slice().sort(function (a, b) {
    return b.date.localeCompare(a.date);
  });
  var page = document.body.getAttribute('data-page') || '';
  var esc = function (value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  };
  var fmtDate = function (date) { return String(date || '').replace(/-/g, '.'); };
  var postHref = function (post) { return 'post.html?p=' + encodeURIComponent(post.slug); };
  var byDate = function (a, b) { return b.date.localeCompare(a.date); };
  var parseList = function (value) {
    return String(value || '').split(',').map(function (item) { return item.trim(); }).filter(Boolean);
  };
  var unique = function (items) {
    var seen = {};
    return items.filter(function (item) {
      if (!item || seen[item]) return false;
      seen[item] = true;
      return true;
    }).sort(function (a, b) { return a.localeCompare(b, 'zh-CN'); });
  };
  var registeredSeries = (window.GOBI_SERIES || []).map(function (item) {
    return typeof item === 'string' ? item : item && item.name;
  }).filter(Boolean);
  var allSeries = unique(registeredSeries.concat(posts.map(function (post) { return post.series; })));
  var allTags = unique(posts.reduce(function (list, post) { return list.concat(post.tags || []); }, []));

  function initNavSearch(onInput) {
    var form = document.querySelector('.nav-search');
    var input = document.getElementById('nav-search');
    if (!form || !input) return;
    var params = new URLSearchParams(window.location.search);
    if (page === 'articles') input.value = params.get('q') || '';
    if (onInput) {
      input.addEventListener('input', function () { onInput(input.value); });
    }
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (page === 'articles') {
        if (onInput) onInput(input.value);
        return;
      }
      var q = input.value.trim();
      window.location.href = 'articles.html' + (q ? '?q=' + encodeURIComponent(q) : '');
    });
  }

  /* 首页：最近三篇 + 写作记录 */
  function renderHome() {
    var list = document.getElementById('latest-list');
    var count = document.getElementById('latest-count');
    if (!list) return;
    var latest = posts.slice(0, 3);
    if (count) count.textContent = latest.length + ' 篇';
    list.innerHTML = latest.map(function (post, index) {
      var hasSeries = Boolean(post.series);
      var cover = post.series || (post.tags && post.tags[0]) || '散篇';
      return '<a class="latest-card" href="' + postHref(post) + '">' +
        '<span class="latest-cover" aria-hidden="true">' +
          '<span class="latest-cover-top"><span class="latest-index">' + String(index + 1).padStart(2, '0') + '</span><span class="latest-cover-label">' + (hasSeries ? '系列' : '散篇') + '</span></span>' +
          '<span class="latest-cover-name">' + esc(cover) + '</span>' +
        '</span>' +
        '<span class="latest-card-body">' +
          '<span class="latest-date">' + esc(fmtDate(post.date)) + '</span>' +
          '<h3>' + esc(post.title) + '</h3>' +
          '<p class="latest-summary">' + esc(post.summary) + '</p>' +
          '<span class="latest-tags">' +
            (post.tags || []).map(function (tag) { return '<span class="tag">' + esc(tag) + '</span>'; }).join('') +
          '</span>' +
        '</span>' +
      '</a>';
    }).join('');
    initHeatmap();
  }

  function initHeatmap() {
    var grid = document.getElementById('heatmap');
    var months = document.getElementById('heat-months');
    var tip = document.getElementById('heat-tip');
    if (!grid || !months) return;
    var yearEl = document.getElementById('heat-year');
    var prev = document.getElementById('heat-prev');
    var next = document.getElementById('heat-next');
    var maxYear = posts.reduce(function (max, post) { return Math.max(max, Number(post.date.slice(0, 4))); }, 2026);
    var stateYear = maxYear;
    var monthNames = ['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月'];
    var byDay = {};
    posts.forEach(function (post) {
      if (!byDay[post.date]) byDay[post.date] = [];
      byDay[post.date].push(post);
    });

    function key(date) {
      return date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' + String(date.getDate()).padStart(2, '0');
    }

    function hideTip() { if (tip) tip.hidden = true; }

    function showTip(cell, dateKey, items) {
      if (!tip) return;
      tip.textContent = fmtDate(dateKey) + ' · ' + items.map(function (post) { return post.title; }).join('、');
      tip.hidden = false;
      var rect = cell.getBoundingClientRect();
      var left = rect.left + rect.width / 2;
      left = Math.max(110, Math.min(window.innerWidth - 110, left));
      tip.style.left = left + 'px';
      tip.style.top = Math.max(52, rect.top - 8) + 'px';
    }

    function draw() {
      var start = new Date(stateYear, 0, 1);
      start.setDate(start.getDate() - start.getDay());
      var end = new Date(stateYear, 11, 31);
      end.setDate(end.getDate() + (6 - end.getDay()));
      var cells = [];
      var monthMarks = [];
      var cursor = new Date(start);
      var week = 0;
      var lastMonth = -1;
      while (cursor <= end) {
        if (cursor.getDay() === 0) week = Math.round((cursor - start) / (7 * 86400000));
        cells.push(new Date(cursor));
        cursor.setDate(cursor.getDate() + 1);
      }
      grid.innerHTML = cells.map(function (date) {
        var dateKey = key(date);
        var items = byDay[dateKey] || [];
        var level = Math.min(items.length, 4);
        var out = date.getFullYear() !== stateYear;
        var today = dateKey === key(new Date());
        return '<div class="heat-cell' + (out ? ' is-out' : '') + (items.length ? ' has-posts' : '') + (today ? ' is-today' : '') + '"' +
          ' data-date="' + dateKey + '" data-level="' + level + '"' +
          (items.length ? ' tabindex="0" aria-label="' + esc(dateKey + '，' + items.map(function (post) { return post.title; }).join('、')) + '"' : '') +
          '></div>';
      }).join('');

      cells.forEach(function (date) {
        if (date.getFullYear() !== stateYear || date.getDate() !== 1) return;
        if (date.getMonth() === lastMonth) return;
        lastMonth = date.getMonth();
        var offset = Math.round((date - start) / (7 * 86400000));
        monthMarks.push('<span style="left:' + (offset * 18) + 'px">' + monthNames[date.getMonth()] + '</span>');
      });
      months.innerHTML = monthMarks.join('');
      yearEl.textContent = stateYear;
      prev.disabled = stateYear <= 2020;
      next.disabled = stateYear >= maxYear;
    }

    function bindTip() {
      Array.prototype.forEach.call(grid.querySelectorAll('.heat-cell.has-posts'), function (cell) {
        var dateKey = cell.getAttribute('data-date');
        var items = byDay[dateKey] || [];
        cell.addEventListener('mouseenter', function () { showTip(cell, dateKey, items); });
        cell.addEventListener('mouseleave', hideTip);
        cell.addEventListener('focus', function () { showTip(cell, dateKey, items); });
        cell.addEventListener('blur', hideTip);
      });
    }

    prev.addEventListener('click', function () { if (stateYear > 2020) { stateYear -= 1; draw(); bindTip(); } });
    next.addEventListener('click', function () { if (stateYear < maxYear) { stateYear += 1; draw(); bindTip(); } });
    draw();
    bindTip();
    window.addEventListener('scroll', function () {
      if (document.activeElement && document.activeElement.classList && document.activeElement.classList.contains('heat-cell')) return;
      hideTip();
    }, { passive: true });
  }

  /* 文章总览：搜索 + 包含/排除 + 排序 */
  function initArticles() {
    var list = document.getElementById('article-list');
    if (!list) return;
    var params = new URLSearchParams(window.location.search);
    var state = {
      q: params.get('q') || '',
      includeSeries: parseList(params.get('incSeries')),
      includeTags: parseList(params.get('incTags')),
      excludeSeries: parseList(params.get('excSeries')),
      excludeTags: parseList(params.get('excTags')),
      sort: params.get('sort') || 'newest',
      filterOpen: ['incSeries','incTags','excSeries','excTags'].some(function (key) { return params.get(key); }) || window.matchMedia('(min-width: 1160px)').matches
    };
    var panel = document.getElementById('filter-panel');
    var toggle = document.getElementById('filter-toggle');
    var filterCount = document.getElementById('filter-count');
    var activeBox = document.getElementById('active-filters');
    var resultCount = document.getElementById('result-count');
    var sortSelect = document.getElementById('sort-select');
    sortSelect.value = state.sort;

    function countFilters() {
      return state.includeSeries.length + state.includeTags.length + state.excludeSeries.length + state.excludeTags.length;
    }

    function syncUrl() {
      var next = new URLSearchParams();
      if (state.q.trim()) next.set('q', state.q.trim());
      if (state.includeSeries.length) next.set('incSeries', state.includeSeries.join(','));
      if (state.includeTags.length) next.set('incTags', state.includeTags.join(','));
      if (state.excludeSeries.length) next.set('excSeries', state.excludeSeries.join(','));
      if (state.excludeTags.length) next.set('excTags', state.excludeTags.join(','));
      if (state.sort !== 'newest') next.set('sort', state.sort);
      history.replaceState(null, '', 'articles.html' + (next.toString() ? '?' + next.toString() : ''));
    }

    function normalize(value) { return String(value || '').toLowerCase(); }

    function visiblePosts() {
      var terms = normalize(state.q).split(/\s+/).filter(Boolean);
      var result = posts.filter(function (post) {
        var haystack = normalize([post.title, post.summary, post.series, (post.tags || []).join(' '), String(post.body || '').replace(/<[^>]*>/g, ' ')].join(' '));
        if (terms.length && !terms.every(function (term) { return haystack.indexOf(term) !== -1; })) return false;
        if (state.includeSeries.length && state.includeSeries.indexOf(post.series) === -1) return false;
        if (state.excludeSeries.length && state.excludeSeries.indexOf(post.series) !== -1) return false;
        if (state.includeTags.length && !state.includeTags.every(function (tag) { return (post.tags || []).indexOf(tag) !== -1; })) return false;
        if (state.excludeTags.some(function (tag) { return (post.tags || []).indexOf(tag) !== -1; })) return false;
        return true;
      });
      if (state.sort === 'oldest') result.sort(function (a, b) { return a.date.localeCompare(b.date); });
      else if (state.sort === 'title') result.sort(function (a, b) { return a.title.localeCompare(b.title, 'zh-CN'); });
      else result.sort(byDate);
      return result;
    }

    function chip(mode, kind, value) {
      var key = mode === 'include' ? 'include' + kind : 'exclude' + kind;
      var pressed = state[key].indexOf(value) !== -1;
      return '<button class="filter-chip" type="button" data-mode="' + mode + '" data-kind="' + kind + '" data-value="' + esc(value) + '" aria-pressed="' + pressed + '">' + esc(value) + '</button>';
    }

    function renderFilters() {
      document.querySelectorAll('[data-chips]').forEach(function (box) {
        var key = box.getAttribute('data-chips');
        var kind = key.indexOf('series') !== -1 ? 'Series' : 'Tags';
        var mode = key.indexOf('include') === 0 ? 'include' : 'exclude';
        var source = kind === 'Series' ? allSeries : allTags;
        box.innerHTML = source.map(function (value) { return chip(mode, kind, value); }).join('');
      });
      var count = countFilters();
      filterCount.textContent = String(count);
      filterCount.hidden = count === 0;
      if (activeBox) {
        var active = [];
        ['includeSeries', 'includeTags', 'excludeSeries', 'excludeTags'].forEach(function (key) {
          state[key].forEach(function (value) {
            active.push('<button class="active-chip" type="button" data-key="' + key + '" data-value="' + esc(value) + '"><b>' + (key.indexOf('include') === 0 ? '包含' : '排除') + '</b>' + esc(value) + ' ×</button>');
          });
        });
        activeBox.innerHTML = active.join('');
        activeBox.hidden = active.length === 0;
      }
    }

    function render() {
      var result = visiblePosts();
      var total = posts.length;
      var changed = result.length !== total || state.q.trim() || countFilters();
      resultCount.textContent = changed ? result.length + ' / ' + total + ' 篇' : total + ' 篇';
      list.innerHTML = result.map(function (post) {
        return '<a class="article-card" href="' + postHref(post) + '">' +
          '<div class="card-line"><span>' + esc(fmtDate(post.date)) + '</span><span class="sep">/</span><span>' + esc(post.series || '散篇') + '</span></div>' +
          '<h2>' + esc(post.title) + '</h2>' +
          '<p>' + esc(post.summary) + '</p>' +
          '<div class="tags">' + (post.tags || []).map(function (tag) { return '<span class="tag">' + esc(tag) + '</span>'; }).join('') + '</div>' +
        '</a>';
      }).join('');
      document.getElementById('empty-state').hidden = result.length !== 0;
      renderFilters();
      syncUrl();
    }

    function toggleChip(button) {
      var mode = button.getAttribute('data-mode');
      var kind = button.getAttribute('data-kind');
      var value = button.getAttribute('data-value');
      var key = mode + kind;
      var other = (mode === 'include' ? 'exclude' : 'include') + kind;
      var list = state[key];
      var at = list.indexOf(value);
      if (at === -1) {
        list.push(value);
        state[other] = state[other].filter(function (item) { return item !== value; });
      } else {
        list.splice(at, 1);
      }
      render();
    }

    function setFilterOpen(open) {
      state.filterOpen = open;
      panel.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
    }
    function closeOnNarrow() {
      if (window.innerWidth < 1160) setFilterOpen(false);
    }
    setFilterOpen(state.filterOpen);
    closeOnNarrow();
    window.addEventListener('resize', closeOnNarrow);
    toggle.addEventListener('click', function () {
      state.filterOpen = !state.filterOpen;
      panel.hidden = !state.filterOpen;
      toggle.setAttribute('aria-expanded', String(state.filterOpen));
    });
    document.getElementById('filter-close').addEventListener('click', function () {
      state.filterOpen = false;
      panel.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
    });
    document.getElementById('filter-clear').addEventListener('click', function () {
      state.includeSeries = []; state.includeTags = []; state.excludeSeries = []; state.excludeTags = [];
      render();
    });
    document.querySelectorAll('[data-chips]').forEach(function (box) {
      box.addEventListener('click', function (event) {
        var button = event.target.closest('.filter-chip');
        if (button) toggleChip(button);
      });
    });
    activeBox.addEventListener('click', function (event) {
      var button = event.target.closest('.active-chip');
      if (!button) return;
      var key = button.getAttribute('data-key');
      var value = button.getAttribute('data-value');
      state[key] = state[key].filter(function (item) { return item !== value; });
      render();
    });
    sortSelect.addEventListener('change', function () { state.sort = sortSelect.value; render(); });

    initNavSearch(function (value) { state.q = value; render(); });
    render();
  }

  /* 系列归档 */
  function renderSeries() {
    var wrap = document.getElementById('series-list');
    if (!wrap) return;
    var groups = {};
    posts.forEach(function (post) {
      if (!post.series) return;
      if (!groups[post.series]) groups[post.series] = [];
      groups[post.series].push(post);
    });
    var names = registeredSeries.slice();
    Object.keys(groups).forEach(function (name) {
      if (names.indexOf(name) === -1) names.push(name);
    });
    document.getElementById('series-count').textContent = names.length + ' 个系列';
    wrap.innerHTML = names.map(function (name) {
      var items = groups[name] || [];
      return '<section class="series-block">' +
        '<div class="series-head"><h2>' + esc(name) + '</h2><span>' + items.length + ' 篇</span></div>' +
        (items.length ? '<div class="series-items">' + items.map(function (post) {
          return '<a class="series-item" href="' + postHref(post) + '">' +
            '<h3>' + esc(post.title) + '</h3>' +
          '</a>';
        }).join('') + '</div>' : '<p class="series-empty">还没有文章。</p>') +
      '</section>';
    }).join('');
  }

  /* 阅读页 */
  function renderPost() {
    var reading = document.getElementById('reading');
    if (!reading) return;
    var slug = new URLSearchParams(window.location.search).get('p');
    var post = posts.filter(function (item) { return item.slug === slug; })[0];
    if (!post) {
      document.getElementById('post-empty').hidden = false;
      return;
    }
    reading.hidden = false;
    document.getElementById('post-title').textContent = post.title;
    document.getElementById('post-meta').innerHTML =
      '<span>' + esc(fmtDate(post.date)) + '</span>' +
      (post.series ? '<span class="tag tag-series">' + esc(post.series) + '</span>' : '<span class="tag">散篇</span>') +
      (post.tags || []).map(function (tag) { return '<span class="tag">' + esc(tag) + '</span>'; }).join('');
    var shareBtn = document.createElement('button');
    shareBtn.type = 'button';
    shareBtn.className = 'share-btn';
    shareBtn.textContent = '复制分享链接';
    shareBtn.addEventListener('click', function () {
      var shareUrl = new URL('share/' + encodeURIComponent(post.slug) + '.html', window.location.href).href;
      function done() { shareBtn.textContent = '已复制'; setTimeout(function () { shareBtn.textContent = '复制分享链接'; }, 1600); }
      function fallback() {
        var area = document.createElement('textarea');
        area.value = shareUrl;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        try { document.execCommand('copy'); done(); } catch (event) { window.prompt('复制分享链接：', shareUrl); }
        area.remove();
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(shareUrl).then(done).catch(fallback);
      } else {
        fallback();
      }
    });
    document.getElementById('post-meta').appendChild(shareBtn);
    document.getElementById('post-body').innerHTML = post.body;
    var index = posts.indexOf(post);
    var newer = posts[index - 1];
    var older = posts[index + 1];
    document.getElementById('post-nav').innerHTML =
      '<div>' + (newer ? '<a href="' + postHref(newer) + '"><span>上一篇</span>' + esc(newer.title) + '</a>' : '') + '</div>' +
      '<div class="next">' + (older ? '<a href="' + postHref(older) + '"><span>下一篇</span>' + esc(older.title) + '</a>' : '') + '</div>';
    document.title = post.title + ' · 戈壁滩';
    updatePostMeta(post);
  }

  function metaContent(selector, value) {
    var node = document.querySelector(selector);
    if (node && value) node.setAttribute('content', value);
  }

  function updatePostMeta(post) {
    var absolute = new URL(postHref(post), window.location.href).href;
    var description = (post.summary || '').trim() ||
      (post.body || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 180);
    metaContent('meta[name="description"]', description);
    metaContent('meta[property="og:title"]', post.title + ' · 戈壁滩');
    metaContent('meta[property="og:description"]', description);
    metaContent('meta[property="og:url"]', absolute);
    metaContent('meta[property="article:published_time"]', post.date + 'T00:00:00+08:00');
    metaContent('meta[name="twitter:title"]', post.title + ' · 戈壁滩');
    metaContent('meta[name="twitter:description"]', description);
    var canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', absolute);
  }

  function initTheme() {
    var root = document.documentElement;
    var buttons = document.querySelectorAll('.theme-toggle');
    var meta = document.querySelector('meta[name="theme-color"]');
    function paint(theme) {
      root.setAttribute('data-theme', theme);
      var label = theme === 'dark' ? '日' : '夜';
      var next = theme === 'dark' ? '日间' : '夜间';
      buttons.forEach(function (button) {
        button.textContent = label;
        button.setAttribute('aria-label', '切换到' + next + '模式');
        button.setAttribute('title', '切换到' + next + '模式');
        button.setAttribute('aria-pressed', String(theme === 'dark'));
      });
      if (meta) meta.setAttribute('content', theme === 'dark' ? '#090c12' : '#fcfbf7');
    }
    var saved = 'light';
    try { saved = localStorage.getItem('theme') === 'dark' ? 'dark' : 'light'; } catch (event) {}
    paint(saved);
    buttons.forEach(function (button) {
      button.addEventListener('click', function () {
        var theme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        try { localStorage.setItem('theme', theme); } catch (event) {}
        paint(theme);
      });
    });
  }

  initTheme();
  if (page === 'home') renderHome();
  if (page === 'articles') initArticles();
  if (page === 'series') renderSeries();
  if (page === 'post') renderPost();
  if (page !== 'articles') initNavSearch();
})();
