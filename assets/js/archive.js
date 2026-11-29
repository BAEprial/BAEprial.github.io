/* 文章页：全部文章卡片 + 搜索 + 四类标签筛选（折叠面板） */
(function () {
  'use strict';

  var state = {
    posts: [],
    query: '',
    series: [],
    year: [],
    tag: [],
    warning: [],
    filterOpen: false
  };

  var els = {
    search: document.getElementById('search'),
    cardGrid: document.getElementById('card-grid'),
    empty: document.getElementById('archive-empty'),
    count: document.getElementById('archive-count'),
    filterToggle: document.getElementById('filter-toggle'),
    filterPanel: document.getElementById('filter-panel'),
    filterGroups: document.getElementById('filter-groups'),
    filterCount: document.getElementById('filter-count'),
    activeFilters: document.getElementById('active-filters'),
    filterClear: document.getElementById('filter-clear'),
    filterClose: document.getElementById('filter-close')
  };

  function make(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function escapeHtml(value) {
    return String(value === null || value === undefined ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function unique(list) {
    var seen = {};
    var result = [];
    list.forEach(function (item) {
      var key = String(item);
      if (!seen[key]) {
        seen[key] = true;
        result.push(key);
      }
    });
    return result;
  }

  function asList(value) {
    if (Array.isArray(value)) return value.filter(Boolean).map(function (item) { return String(item).trim(); }).filter(Boolean);
    if (typeof value !== 'string') return [];
    return value.split(/[,，、]/).map(function (item) { return item.trim(); }).filter(Boolean);
  }

  function normalizePost(raw) {
    if (!raw || !raw.slug) return null;
    return {
      slug: String(raw.slug),
      title: String(raw.title || raw.slug),
      date: String(raw.date || ''),
      summary: String(raw.summary || ''),
      series: String(raw.series || ''),
      warnings: asList(raw.warnings),
      tags: asList(raw.tags)
    };
  }

  function sortedPosts(posts) {
    return posts.slice().sort(function (a, b) {
      var da = String(a.date || '');
      var db = String(b.date || '');
      if (da !== db) return db.localeCompare(da);
      return String(a.title).localeCompare(String(b.title), 'zh-CN');
    });
  }

  function parseQuery() {
    var params = new URLSearchParams(window.location.search);
    ['tag', 'warning', 'year', 'series'].forEach(function (key) {
      params.getAll(key).forEach(function (raw) {
        var value = String(raw).trim();
        if (value && state[key].indexOf(value) === -1) state[key].push(value);
      });
    });
    var q = params.get('q');
    if (q) {
      state.query = q.trim().toLowerCase();
      els.search.value = q.trim();
    }
  }

  function queryTerms() {
    return state.query.split(/\s+/).filter(Boolean);
  }

  function anyMatch(postValues, selected) {
    if (!selected.length) return true;
    return selected.some(function (value) {
      return postValues.some(function (item) { return item === value; });
    });
  }

  function matches(post) {
    if (state.series.length && state.series.indexOf(post.series) === -1) return false;
    if (state.year.length && state.year.indexOf(post.date.slice(0, 4)) === -1) return false;
    if (!anyMatch(post.tags, state.tag)) return false;
    if (!anyMatch(post.warnings, state.warning)) return false;

    var terms = queryTerms();
    if (!terms.length) return true;
    var haystack = [post.title, post.summary, post.series].concat(post.tags, post.warnings).join(' ').toLowerCase();
    return terms.every(function (term) { return haystack.indexOf(term) !== -1; });
  }

  function selectedFilters() {
    var list = [];
    ['series', 'year', 'tag', 'warning'].forEach(function (key) {
      state[key].forEach(function (value) { list.push({ key: key, value: value }); });
    });
    return list;
  }

  function filterLabel(key, value) {
    if (key === 'tag') return '#' + value;
    if (key === 'warning') return '预警 · ' + value;
    if (key === 'series') return '系列 · ' + value;
    if (key === 'year') return value + ' 年';
    return value;
  }

  function hasFilter() {
    return Boolean(state.query) || selectedFilters().length > 0;
  }

  function postUrl(post) {
    return 'post.html?p=' + encodeURIComponent(post.slug);
  }

  function setFilter(key, value) {
    var index = state[key].indexOf(value);
    if (index === -1) state[key].push(value);
    else state[key].splice(index, 1);
    updateFilterState();
    renderList();
  }

  function removeFilter(key, value) {
    var index = state[key].indexOf(value);
    if (index !== -1) state[key].splice(index, 1);
    updateFilterState();
    renderList();
  }

  function renderCards(posts) {
    els.cardGrid.innerHTML = '';
    posts.forEach(function (post) {
      var card = make('a', 'post-card');
      card.href = postUrl(post);

      var avatar = make('img', 'pc-avatar');
      avatar.src = 'assets/img/avatar.jpg';
      avatar.alt = '';

      var body = make('div', 'pc-body');

      var head = make('div', 'pc-head');
      head.appendChild(make('span', 'pc-author', '憬刀'));
      if (post.date) {
        var time = make('time', 'pc-date', post.date);
        time.setAttribute('datetime', post.date);
        head.appendChild(time);
      }
      if (post.series) head.appendChild(make('span', 'pc-series', '系列 · ' + post.series));

      var title = make('h3', 'pc-title', post.title);
      var summary = make('p', 'pc-summary', post.summary || '打开阅读这篇文章。');

      var foot = make('div', 'pc-foot');
      post.tags.slice(0, 4).forEach(function (tag) {
        foot.appendChild(make('span', 'pc-tag', '#' + tag));
      });
      post.warnings.slice(0, 2).forEach(function (warning) {
        foot.appendChild(make('span', 'pc-warning', '提示 · ' + warning));
      });
      foot.appendChild(make('span', 'pc-arrow', '阅读 →'));

      body.appendChild(head);
      body.appendChild(title);
      body.appendChild(summary);
      if (foot.childNodes.length) body.appendChild(foot);

      card.appendChild(avatar);
      card.appendChild(body);
      els.cardGrid.appendChild(card);
    });

    var total = state.posts.length;
    var shown = posts.length;
    if (total === 0) els.count.textContent = '空';
    else if (hasFilter()) els.count.textContent = shown + ' / ' + total + ' 篇';
    else els.count.textContent = total + ' 篇';

    els.empty.hidden = shown !== 0;
    els.empty.textContent = total === 0 ? '还没有文章。' : '没有匹配的文章。';
  }

  function renderList() {
    renderCards(state.posts.filter(matches));
  }

  function renderActiveFilters() {
    els.activeFilters.innerHTML = '';
    selectedFilters().forEach(function (item) {
      var button = make('button', 'active-filter', filterLabel(item.key, item.value) + ' ×');
      button.type = 'button';
      button.title = '取消这个筛选';
      button.addEventListener('click', function () {
        removeFilter(item.key, item.value);
      });
      els.activeFilters.appendChild(button);
    });
    els.activeFilters.hidden = selectedFilters().length === 0;
  }

  function updateFilterState() {
    var filters = selectedFilters();
    var count = filters.length;
    els.filterCount.textContent = count ? String(count) : '';
    els.filterCount.hidden = count === 0;
    els.filterToggle.setAttribute('aria-expanded', state.filterOpen ? 'true' : 'false');
    els.filterPanel.hidden = !state.filterOpen;
    els.filterClear.disabled = count === 0;
    Array.prototype.forEach.call(els.filterGroups.querySelectorAll('.filter-chip'), function (chip) {
      var key = chip.getAttribute('data-filter-key');
      var value = chip.getAttribute('data-value');
      chip.setAttribute('aria-pressed', state[key].indexOf(value) !== -1 ? 'true' : 'false');
    });
    renderActiveFilters();
  }

  function uniqueValues(getter) {
    var values = [];
    state.posts.forEach(function (post) {
      getter(post).forEach(function (value) { values.push(value); });
    });
    return unique(values);
  }

  function countFor(key, value) {
    return state.posts.filter(function (post) {
      if (key === 'series') return post.series === value;
      if (key === 'year') return post.date.slice(0, 4) === value;
      if (key === 'tag') return post.tags.indexOf(value) !== -1;
      if (key === 'warning') return post.warnings.indexOf(value) !== -1;
      return false;
    }).length;
  }

  function addFilterGroup(label, key, values) {
    if (!values.length) return;
    var group = make('div', 'filter-group');
    group.appendChild(make('h4', null, label));
    var chips = make('div', 'filter-chips');
    values.forEach(function (value) {
      var button = make('button', 'filter-chip');
      button.type = 'button';
      button.setAttribute('data-filter-key', key);
      button.setAttribute('data-value', value);
      button.setAttribute('aria-pressed', state[key].indexOf(value) !== -1 ? 'true' : 'false');
      button.appendChild(make('span', 'filter-chip-label', value));
      button.appendChild(make('span', 'filter-count-num', String(countFor(key, value))));
      button.addEventListener('click', function () { setFilter(key, value); });
      chips.appendChild(button);
    });
    group.appendChild(chips);
    els.filterGroups.appendChild(group);
  }

  function buildFilterGroups() {
    els.filterGroups.innerHTML = '';
    var series = uniqueValues(function (post) { return post.series ? [post.series] : []; }).sort(function (a, b) { return a.localeCompare(b, 'zh-CN'); });
    var years = uniqueValues(function (post) { return post.date ? [post.date.slice(0, 4)] : []; }).sort().reverse();
    var tags = uniqueValues(function (post) { return post.tags; }).sort(function (a, b) { return a.localeCompare(b, 'zh-CN'); });
    var warnings = uniqueValues(function (post) { return post.warnings; }).sort(function (a, b) { return a.localeCompare(b, 'zh-CN'); });
    addFilterGroup('文章所属系列', 'series', series);
    addFilterGroup('更新时间', 'year', years);
    addFilterGroup('内容标签', 'tag', tags);
    addFilterGroup('预警避雷', 'warning', warnings);
  }

  function showLoadError(message) {
    els.cardGrid.innerHTML = '';
    els.empty.hidden = false;
    els.empty.textContent = message;
    els.count.textContent = '读取失败';
    els.filterGroups.innerHTML = '';
    els.activeFilters.hidden = true;
    els.filterCount.hidden = true;
    els.filterClear.disabled = true;
  }

  els.search.addEventListener('input', function () {
    state.query = els.search.value.trim().toLowerCase();
    renderList();
    updateFilterState();
  });

  els.filterToggle.addEventListener('click', function () {
    state.filterOpen = !state.filterOpen;
    updateFilterState();
  });

  els.filterClose.addEventListener('click', function () {
    state.filterOpen = false;
    updateFilterState();
  });

  els.filterClear.addEventListener('click', function () {
    state.series = [];
    state.year = [];
    state.tag = [];
    state.warning = [];
    updateFilterState();
    renderList();
  });

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    if (state.filterOpen) {
      state.filterOpen = false;
      updateFilterState();
      els.filterToggle.focus();
    }
  });

  fetch('posts.json', { cache: 'no-store' })
    .then(function (response) {
      if (!response.ok) throw new Error('HTTP ' + response.status);
      return response.json();
    })
    .then(function (data) {
      if (!Array.isArray(data)) throw new Error('posts.json 不是数组');
      state.posts = sortedPosts(data.map(normalizePost).filter(Boolean));
      parseQuery();
      buildFilterGroups();
      renderList();
      updateFilterState();
    })
    .catch(function (error) {
      console.error('文章列表读取失败：', error);
      showLoadError('文章列表加载失败。请通过本地服务器或 GitHub Pages 打开。');
    });
})();
