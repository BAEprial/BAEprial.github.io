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
  var seriesInfo = {};
  (window.GOBI_SERIES || []).forEach(function (item) {
    if (typeof item === 'string') seriesInfo[item] = { name: item };
    else if (item && item.name) seriesInfo[item.name] = item;
  });
  var seriesStatus = function (name) { return (name && seriesInfo[name] && seriesInfo[name].status) || 'ongoing'; };
  var seriesHidden = function (name) { return Boolean(name && seriesInfo[name] && seriesInfo[name].home === false); };
  var seriesHasPage = function (name) { return Boolean(name && seriesInfo[name] && seriesInfo[name].page); };
  /* 周报是独立副刊，不参与常规列表、首页、归档 */
  var ZHOUBAO_SERIES = '戈壁滩周报汇总';
  var isZhoubao = function (post) { return post.series === ZHOUBAO_SERIES || post.kind === 'zhoubao'; };
  /* AI 生成：origin 显式标记，或存量数据的 ai生成 标签 */
  var isAiPost = function (post) { return post.origin === 'ai' || (post.tags || []).indexOf('ai生成') !== -1; };
  /* 原创：非周报、非 AI。首页最近更新与编年归档都只收这类 */
  var isOriginalPost = function (post) { return !isZhoubao(post) && !isAiPost(post); };
  /* 进编年归档：原创，且没有勾「不进归档」 */
  var isArchivedPost = function (post) { return isOriginalPost(post) && post.archive !== false; };
  var tagsInList = function () {
    var counts = {};
    listPosts().forEach(function (post) { (post.tags || []).forEach(function (tag) { counts[tag] = (counts[tag] || 0) + 1; }); });
    return Object.keys(counts).sort(function (x, y) { return counts[y] - counts[x] || x.localeCompare(y, 'zh-CN'); });
  };
  var visibleSeries = function () {
    var names = [];
    listPosts().forEach(function (post) {
      if (post.series && names.indexOf(post.series) === -1) names.push(post.series);
    });
    return names;
  };
  var listPosts = function () {
    return publicPosts().filter(function (post) { return !seriesHasPage(post.series) && !post.hideList; });
  };
  var issueHref = function (post) {
    var number = Number(post.edition);
    return number > 0 ? 'zhoubao.html?e=' + number : 'zhoubao.html';
  };
  var statusLabel = function (status) { return status === 'completed' ? '已完结' : '连载中'; };
  var TAG_LIMIT = 24;
  function tagCounts() {
    var counts = {};
    publicPosts().forEach(function (post) { (post.tags || []).forEach(function (tag) { counts[tag] = (counts[tag] || 0) + 1; }); });
    return counts;
  }
  function tagsByCount() {
    var counts = tagCounts();
    return allTags.slice().sort(function (a, b) { return (counts[b] || 0) - (counts[a] || 0) || a.localeCompare(b, 'zh-CN'); });
  }

  // status 的旧值 'archived' 语义是「下架不公开」，现在统一叫 'hidden'，读取时兼容旧值。
  var normalizeStatus = function (status) { return status === 'archived' ? 'hidden' : status; };
  var postStatus = function (post) {
    var own = normalizeStatus(post.status);
    if (own === 'serial' || own === 'done' || own === 'hidden') return own;
    return post.series && seriesStatus(post.series) === 'completed' ? 'done' : 'serial';
  };
  var statusText = function (status) {
    return status === 'done' ? '已完结' : (status === 'hidden' ? '下架' : '连载中');
  };
  var statusClass = function (status) {
    return status === 'done' ? 'completed' : (status === 'hidden' ? 'hidden' : 'ongoing');
  };
  var publicPosts = function () {
    return posts.filter(function (post) { return postStatus(post) !== 'hidden'; });
  };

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
    var latest = publicPosts().filter(function (post) { return isOriginalPost(post) && !seriesHidden(post.series) && !post.hideHome; }).slice(0, 3);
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
    var resultCount = document.getElementById('result-count');
    var sortSelect = document.getElementById('sort-select');
    sortSelect.value = state.sort;
    var suggestEls = {
      include: { input: document.getElementById('filter-search-include'), box: document.getElementById('filter-suggest-include') },
      exclude: { input: document.getElementById('filter-search-exclude'), box: document.getElementById('filter-suggest-exclude') }
    };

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
      var result = listPosts().filter(function (post) {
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
        var source = kind === 'Series' ? visibleSeries() : tagsInList();
        var shown = kind === 'Tags' ? source.slice(0, TAG_LIMIT) : source;
        if (kind === 'Tags') {
          state.includeTags.concat(state.excludeTags).forEach(function (tag) {
            if (shown.indexOf(tag) === -1 && source.indexOf(tag) !== -1) shown.push(tag);
          });
        }
        box.innerHTML = shown.map(function (value) { return chip(mode, kind, value); }).join('') +
          (kind === 'Tags' && source.length > TAG_LIMIT
            ? '<a class="filter-more" href="tags.html">全部 ' + source.length + ' 个标签 →</a>'
            : '');
      });
      var count = countFilters();
      filterCount.textContent = String(count);
      filterCount.hidden = count === 0;
    }

    function suggestData(query) {
      var q = String(query || '').trim().toLowerCase();
      if (!q) return { series: [], tags: [] };
      var counts = {};
      listPosts().forEach(function (post) { (post.tags || []).forEach(function (tag) { counts[tag] = (counts[tag] || 0) + 1; }); });
      var posts = listPosts();
      var shownSeries = visibleSeries();
      var series = registeredSeries.filter(function (name, index, arr) { return arr.indexOf(name) === index && shownSeries.indexOf(name) !== -1; })
        .filter(function (name) { return name.toLowerCase().indexOf(q) !== -1; })
        .map(function (name) {
          return { name: name, count: posts.filter(function (post) { return post.series === name; }).length };
        });
      var tags = Object.keys(counts)
        .filter(function (tag) { return tag.toLowerCase().indexOf(q) !== -1; })
        .map(function (tag) { return { name: tag, count: counts[tag] }; })
        .sort(function (x, y) { return y.count - x.count || x.name.localeCompare(y.name, 'zh-CN'); });
      return { series: series, tags: tags };
    }

    function markMatch(name, q) {
      var text = String(q || '').trim();
      if (!text) return esc(name);
      var idx = name.toLowerCase().indexOf(text.toLowerCase());
      if (idx < 0) return esc(name);
      return esc(name.slice(0, idx)) + '<mark>' + esc(name.slice(idx, idx + text.length)) + '</mark>' + esc(name.slice(idx + text.length));
    }

    function hitRow(mode, kind, item, q) {
      var on = state[mode + kind].indexOf(item.name) !== -1;
      return '<button class="filter-hit" type="button" data-kind="' + kind + '" data-value="' + esc(item.name) + '" aria-pressed="' + on + '">' +
        '<span class="hit-name">' + markMatch(item.name, q) + '</span>' +
        '<span class="hit-count">' + item.count + ' 篇</span>' +
      '</button>';
    }

    function renderSuggest(mode) {
      var els = suggestEls[mode];
      if (!els || !els.box || !els.input) return;
      var q = els.input.value;
      if (!String(q).trim()) {
        els.box.hidden = true;
        els.box.innerHTML = '';
        els.input.setAttribute('aria-expanded', 'false');
        return;
      }
      var data = suggestData(q);
      var html = '';
      if (data.series.length) {
        html += '<p class="suggest-group">系列</p>' + data.series.map(function (item) { return hitRow(mode, 'Series', item, q); }).join('');
      }
      if (data.tags.length) {
        html += '<p class="suggest-group">标签</p>' + data.tags.map(function (item) { return hitRow(mode, 'Tags', item, q); }).join('');
      }
      if (!data.series.length && !data.tags.length) {
        html = '<p class="suggest-empty">没有包含「' + esc(q) + '」的标签或系列</p>';
      }
      els.box.innerHTML = html;
      els.box.hidden = false;
      els.input.setAttribute('aria-expanded', 'true');
    }

    function closeSuggest(mode) {
      var els = suggestEls[mode];
      if (!els || !els.box) return;
      els.box.hidden = true;
      els.box.innerHTML = '';
      if (els.input) els.input.setAttribute('aria-expanded', 'false');
    }

    function closeAllSuggest() {
      closeSuggest('include');
      closeSuggest('exclude');
    }

    function applyFromSuggest(mode, kind, value) {
      var key = mode + kind;
      var other = (mode === 'include' ? 'exclude' : 'include') + kind;
      if (state[key].indexOf(value) === -1) state[key].push(value);
      state[other] = state[other].filter(function (item) { return item !== value; });
      render();
    }

    function toggleFromSuggest(mode, kind, value) {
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
      renderSuggest(mode);
    }

    function bindSuggest(mode) {
      var els = suggestEls[mode];
      if (!els || !els.input || !els.box) return;
      els.input.addEventListener('input', function () { renderSuggest(mode); });
      els.input.addEventListener('focus', function () {
        var other = mode === 'include' ? 'exclude' : 'include';
        closeSuggest(other);
        renderSuggest(mode);
      });
      els.input.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') { closeSuggest(mode); els.input.blur(); return; }
        if (event.key !== 'Enter') return;
        var typed = String(els.input.value || '').trim();
        if (!typed) return;
        event.preventDefault();
        var hits = Array.prototype.slice.call(els.box.querySelectorAll('.filter-hit'));
        if (!hits.length) return;
        var exact = hits.filter(function (row) { return row.getAttribute('data-value') === typed; })[0];
        var target = exact || hits[0];
        applyFromSuggest(mode, target.getAttribute('data-kind'), target.getAttribute('data-value'));
        els.input.value = '';
        closeSuggest(mode);
        els.input.focus();
      });
      els.box.addEventListener('click', function (event) {
        var row = event.target.closest('.filter-hit');
        if (!row) return;
        event.stopPropagation();
        applyFromSuggest(mode, row.getAttribute('data-kind'), row.getAttribute('data-value'));
        els.input.value = '';
        closeSuggest(mode);
        els.input.focus();
      });
    }

    function render() {
      var result = visiblePosts();
      var total = listPosts().length;
      var changed = result.length !== total || state.q.trim() || countFilters();
      resultCount.textContent = changed ? result.length + ' / ' + total + ' 篇' : total + ' 篇';
      list.innerHTML = result.map(function (post) {
        var seriesCell = post.series
          ? '<a class="card-series" href="articles.html?incSeries=' + encodeURIComponent(post.series) + '">' + esc(post.series) + '</a>'
          : '<span>散篇</span>';
        return '<article class="article-card">' +
          '<div class="card-line"><span>' + esc(fmtDate(post.date)) + '</span><span class="sep">/</span>' + seriesCell + '</div>' +
          '<h2><a class="card-title" href="' + postHref(post) + '">' + esc(post.title) + '</a></h2>' +
          '<p>' + esc(post.summary) + '</p>' +
          '<div class="tags">' + (post.tags || []).map(function (tag) { return '<a class="tag" href="articles.html?incTags=' + encodeURIComponent(tag) + '">' + esc(tag) + '</a>'; }).join('') + '</div>' +
        '</article>';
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
    sortSelect.addEventListener('change', function () { state.sort = sortSelect.value; render(); });

    initNavSearch(function (value) { state.q = value; render(); });

    bindSuggest('include');
    bindSuggest('exclude');
    document.addEventListener('click', function (event) {
      if (!event.target.closest('.filter-search')) closeAllSuggest();
    });
    render();
  }

  /* 系列归档 */
  function renderSeries() {
    var wrap = document.getElementById('series-list');
    if (!wrap) return;
    var groups = {};
    publicPosts().forEach(function (post) {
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
      var meta = seriesInfo[name] || {};
      if (meta.page) {
        return '<section class="series-block series-block--portal">' +
          '<div class="series-head"><h2>' + esc(name) + '</h2><span class="series-meta"><span class="series-status" data-status="' + seriesStatus(name) + '">' + statusLabel(seriesStatus(name)) + '</span> · ' + items.length + ' 篇</span></div>' +
          '<p class="series-portal-desc">' + esc(meta.description || '') + '</p>' +
          '<a class="series-portal-link" href="column.html?s=' + encodeURIComponent(name) + '">进入栏目 →</a>' +
        '</section>';
      }
      return '<section class="series-block">' +
        '<div class="series-head"><h2>' + esc(name) + '</h2><span class="series-meta"><span class="series-status" data-status="' + seriesStatus(name) + '">' + statusLabel(seriesStatus(name)) + '</span> · ' + items.length + (seriesInfo[name] && seriesInfo[name].target ? ' / ' + seriesInfo[name].target : '') + ' 篇' + (seriesInfo[name] && seriesInfo[name].page ? ' · <a class="series-page" href="' + esc(seriesInfo[name].page) + '">查看栏目 →</a>' : '') + '</span></div>' +
        (items.length ? '<div class="series-items">' + items.map(function (post) {
          return '<a class="series-item" href="' + postHref(post) + '">' +
            '<h3>' + esc(post.title) + '</h3>' +
          '</a>';
        }).join('') + '</div>' : '<p class="series-empty">还没有文章。</p>') +
      '</section>';
    }).join('');
  }

  /* 论文栏目页 */
  function renderPapers() {
    var list = document.getElementById('paper-list');
    if (!list) return;
    var seriesName = null;
    Object.keys(seriesInfo).forEach(function (name) {
      if (!seriesName && seriesInfo[name] && seriesInfo[name].page === 'papers.html') seriesName = name;
    });
    var items = publicPosts().filter(function (post) { return seriesName && post.series === seriesName; })
      .sort(function (x, y) { return String(y.date).localeCompare(String(x.date)); });
    var count = document.getElementById('paper-count');
    if (count) count.textContent = items.length + ' 篇';
    if (!items.length) {
      list.innerHTML = '<p class="paper-empty">这个栏目还没有文章。</p>';
      return;
    }
    list.innerHTML = items.map(function (post) {
      var arxiv = String(post.slug || '').replace(/^paper-/, '').replace('-', '.');
      return '<a class="paper-row" href="' + postHref(post) + '">' +
        '<span class="paper-date">' + esc(fmtDate(post.date)) + '</span>' +
        '<span class="paper-main">' +
          '<span class="paper-title">' + esc(post.title) + '</span>' +
          '<span class="paper-desc">' + esc(post.summary) + '</span>' +
        '</span>' +
        '<span class="paper-meta">arXiv ' + esc(arxiv) + '</span>' +
      '</a>';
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
    var backLink = document.getElementById('post-back');
    if (backLink) {
      if (seriesHasPage(post.series)) {
        backLink.textContent = '← 返回周报';
        backLink.setAttribute('href', issueHref(post));
      } else {
        backLink.textContent = '← 返回文章';
        backLink.setAttribute('href', 'articles.html');
      }
    }
    var body = document.getElementById('post-body');
    body.innerHTML = post.body;
    body.classList.toggle('paper-reading', Boolean(seriesInfo[post.series] && seriesInfo[post.series].page === 'papers.html'));
    document.getElementById('post-meta').innerHTML =
      '<span class="post-date">' + esc(fmtDate(post.date)) + '</span>' +
      '<span class="post-words">' + fmtCount(countChars(body)) + ' 字</span>' +
      (post.series ? '<a class="tag tag-series" href="articles.html?incSeries=' + encodeURIComponent(post.series) + '">' + esc(post.series) + '</a>' : '<span class="tag">散篇</span>') +
      '<span class="tag tag-status" data-status="' + statusClass(postStatus(post)) + '">' + statusText(postStatus(post)) + '</span>' +
      (post.tags || []).map(function (tag) { return '<a class="tag" href="articles.html?incTags=' + encodeURIComponent(tag) + '">' + esc(tag) + '</a>'; }).join('');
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
    document.title = post.title + ' · 戈壁滩';
    updatePostMeta(post);
    buildToc();
    initLightbox(body);
    renderRelated(post);
    renderPostNav(post);
  }

  function countChars(root) {
    return String(root.textContent || '').replace(/\s+/g, '').length;
  }

  function fmtCount(value) {
    return Number(value).toLocaleString('en-US');
  }

  /* 阅读页目录：生成锚点 + 滚动高亮 */
  function buildToc() {
    var body = document.getElementById('post-body');
    var shell = document.getElementById('reading-shell');
    var aside = document.getElementById('post-toc');
    var asideList = document.getElementById('post-toc-list');
    var inline = document.getElementById('post-toc-inline');
    var inlineList = document.getElementById('post-toc-inline-list');
    if (!body || !shell || !aside || !asideList || !inline || !inlineList) return;
    var headings = Array.prototype.slice.call(body.querySelectorAll('h2, h3'));
    if (headings.length < 2) return;
    var used = {};
    var items = headings.map(function (heading, index) {
      var id = String(heading.getAttribute('id') || '').trim() || ('sec-' + (index + 1));
      while (used[id]) id = id + '-' + (index + 1);
      used[id] = true;
      heading.setAttribute('id', id);
      return { id: id, text: String(heading.textContent || '').trim(), level: heading.tagName === 'H3' ? 3 : 2 };
    });
    var html = items.map(function (item) {
      return '<a class="toc-link toc-l' + item.level + '" href="#' + esc(item.id) + '">' + esc(item.text) + '</a>';
    }).join('');
    asideList.innerHTML = html;
    inlineList.innerHTML = html;
    aside.hidden = false;
    inline.hidden = false;
    shell.classList.add('has-toc');
    var links = Array.prototype.slice.call(asideList.querySelectorAll('.toc-link'));
    var activeId = '';
    function setActive(id) {
      if (id === activeId) return;
      activeId = id;
      links.forEach(function (link) {
        if (link.getAttribute('href') === '#' + id) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
    }
    function onTocClick(event) {
      var link = event.target.closest ? event.target.closest('.toc-link') : null;
      if (link) setActive(decodeURIComponent(link.getAttribute('href').slice(1)));
    }
    asideList.addEventListener('click', onTocClick);
    inlineList.addEventListener('click', onTocClick);
    var ticking = false;
    function update() {
      ticking = false;
      var current = items[0].id;
      headings.forEach(function (heading, index) {
        if (heading.getBoundingClientRect().top <= 96 + 2) current = items[index].id;
      });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) {
        current = items[items.length - 1].id;
      }
      setActive(current);
    }
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    }, { passive: true });
    window.addEventListener('scrollend', update);
    window.addEventListener('hashchange', function () { window.setTimeout(update, 120); });
    update();
  }

  /* 正文图片：点击放大（事件委托，后来插入的图片同样可用） */
  function initLightbox(body) {
    var overlay = null;
    var big = null;
    var closeBtn = null;
    var lastFocus = null;
    function ensure() {
      if (overlay) return;
      overlay = document.createElement('div');
      overlay.id = 'lightbox';
      overlay.className = 'lightbox';
      overlay.hidden = true;
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'true');
      overlay.setAttribute('aria-label', '图片预览');
      overlay.innerHTML = '<button class="lightbox-close" type="button" aria-label="关闭预览">×</button><img class="lightbox-img" alt="">';
      document.body.appendChild(overlay);
      big = overlay.querySelector('.lightbox-img');
      closeBtn = overlay.querySelector('.lightbox-close');
      closeBtn.addEventListener('click', close);
      overlay.addEventListener('click', function (event) { if (event.target === overlay) close(); });
      document.addEventListener('keydown', function (event) { if (event.key === 'Escape') close(); });
    }
    function close() {
      if (!overlay || overlay.hidden) return;
      overlay.hidden = true;
      big.removeAttribute('src');
      document.body.classList.remove('lightbox-open');
      if (lastFocus && lastFocus.focus) lastFocus.focus();
      lastFocus = null;
    }
    function open(img) {
      ensure();
      lastFocus = img;
      big.src = img.currentSrc || img.src;
      big.alt = img.getAttribute('alt') || '图片';
      overlay.hidden = false;
      document.body.classList.add('lightbox-open');
      closeBtn.focus();
    }
    function prepare(img) {
      if (!img.getAttribute('loading')) img.setAttribute('loading', 'lazy');
      img.classList.add('is-zoomable');
      img.setAttribute('tabindex', '0');
      img.setAttribute('role', 'button');
      img.setAttribute('aria-label', (img.getAttribute('alt') || '文章配图') + '，点击放大');
    }
    function pick(event) {
      var img = event.target.closest ? event.target.closest('img') : null;
      return img && body.contains(img) ? img : null;
    }
    Array.prototype.slice.call(body.querySelectorAll('img')).forEach(prepare);
    body.addEventListener('click', function (event) {
      var img = pick(event);
      if (img) open(img);
    });
    body.addEventListener('keydown', function (event) {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      var img = pick(event);
      if (!img) return;
      event.preventDefault();
      open(img);
    });
  }

  /* 相关文章：系列 + 共同标签打分 */
  function renderRelated(post) {
    var section = document.getElementById('post-related');
    var list = document.getElementById('related-list');
    if (!section || !list) return;
    var tags = post.tags || [];
    var scored = publicPosts().filter(function (item) { return item.slug !== post.slug; }).map(function (item) {
      var score = 0;
      if (post.series && item.series === post.series) score += 3;
      score += (item.tags || []).filter(function (tag) { return tags.indexOf(tag) !== -1; }).length * 2;
      return { post: item, score: score };
    }).filter(function (entry) { return entry.score > 0; });
    if (!scored.length) return;
    scored.sort(function (a, b) { return b.score - a.score || b.post.date.localeCompare(a.post.date); });
    list.innerHTML = scored.slice(0, 3).map(function (entry) {
      var item = entry.post;
      return '<a class="related-card" href="' + postHref(item) + '">' +
        '<span class="related-meta">' + esc(fmtDate(item.date)) + ' · ' + esc(item.series || '散篇') + '</span>' +
        '<h3 class="related-title">' + esc(item.title) + '</h3>' +
        (item.summary ? '<span class="related-summary">' + esc(item.summary) + '</span>' : '') +
        '</a>';
    }).join('');
    section.hidden = false;
  }

  /* 上下篇：系列内优先，散篇按全站顺序 */
  function renderPostNav(post) {
    var nav = document.getElementById('post-nav');
    if (!nav) return;
    var previous = null;
    var next = null;
    var previousLabel = '上一篇';
    var nextLabel = '下一篇';
    if (post.series) {
      var inSeries = posts.filter(function (item) { return item.series === post.series; }).slice().reverse();
      var at = inSeries.indexOf(post);
      previous = at > 0 ? inSeries[at - 1] : null;
      next = at !== -1 && at < inSeries.length - 1 ? inSeries[at + 1] : null;
      previousLabel = '系列 · 上一篇';
      nextLabel = '系列 · 下一篇';
    } else {
      var index = posts.indexOf(post);
      previous = posts[index - 1] || null;
      next = posts[index + 1] || null;
    }
    if (!previous && !next) return;
    nav.innerHTML = '<div>' + (previous ? '<a href="' + postHref(previous) + '"><span>' + esc(previousLabel) + '</span>' + esc(previous.title) + '</a>' : '') + '</div>' +
      '<div class="next">' + (next ? '<a href="' + postHref(next) + '"><span>' + esc(nextLabel) + '</span>' + esc(next.title) + '</a>' : '') + '</div>';
    nav.hidden = false;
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

  /* 归档页：按年月编年 */
  function renderArchive() {
    var box = document.getElementById('archive-list');
    if (!box) return;
    var archivePosts = publicPosts().filter(isArchivedPost);
    var count = document.getElementById('archive-count');
    if (count) count.textContent = archivePosts.length + ' 篇';
    var years = {};
    archivePosts.forEach(function (post) {
      var year = post.date.slice(0, 4);
      var month = post.date.slice(5, 7);
      if (!years[year]) years[year] = {};
      if (!years[year][month]) years[year][month] = [];
      years[year][month].push(post);
    });
    var yearKeys = Object.keys(years).sort(function (a, b) { return b.localeCompare(a); });
    box.innerHTML = yearKeys.map(function (year) {
      var months = years[year];
      var total = Object.keys(months).reduce(function (sum, key) { return sum + months[key].length; }, 0);
      var monthKeys = Object.keys(months).sort(function (a, b) { return b.localeCompare(a); });
      return '<section class="archive-year">' +
        '<h2 class="archive-year-title">' + esc(year) + ' 年<span>' + total + ' 篇</span></h2>' +
        monthKeys.map(function (month) {
          return '<h3 class="archive-month-title">' + esc(month) + ' 月</h3>' +
            months[month].map(function (post) {
              var status = postStatus(post) === 'serial' ? '' : '<span class="tag tag-status" data-status="' + statusClass(postStatus(post)) + '">' + statusText(postStatus(post)) + '</span>';
              return '<a class="archive-row" href="' + postHref(post) + '">' +
                '<span class="archive-date">' + esc(fmtDate(post.date).slice(5)) + '</span>' +
                '<span class="archive-title">' + esc(post.title) + '</span>' +
                '<span class="archive-meta">' +
                  (post.series ? '<span class="tag tag-series">' + esc(post.series) + '</span>' : '<span class="tag">散篇</span>') +
                  status +
                  (post.tags || []).map(function (tag) { return '<span class="tag">' + esc(tag) + '</span>'; }).join('') +
                '</span>' +
              '</a>';
            }).join('');
        }).join('') +
      '</section>';
    }).join('');
  }

  /* 标签目录：按篇数倒序 */
  function renderTags() {
    var box = document.getElementById('tag-index');
    if (!box) return;
    var counts = {};
    listPosts().forEach(function (post) { (post.tags || []).forEach(function (tag) { counts[tag] = (counts[tag] || 0) + 1; }); });
    var list = Object.keys(counts).sort(function (x, y) {
      return counts[y] - counts[x] || x.localeCompare(y, 'zh-CN');
    });
    var head = document.getElementById('tag-count');
    if (head) head.textContent = list.length + ' 个标签';
    box.innerHTML = list.map(function (tag) {
      return '<a class="tag-index-item" href="articles.html?incTags=' + encodeURIComponent(tag) + '">' +
        '<span class="tag-index-name">' + esc(tag) + '</span>' +
        '<span class="tag-index-count">' + (counts[tag] || 0) + ' 篇</span>' +
      '</a>';
    }).join('');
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
  if (page === 'archive') renderArchive();
  if (page === 'papers') renderPapers();
  if (page === 'tags') renderTags();
  if (page !== 'articles') initNavSearch();
})();
