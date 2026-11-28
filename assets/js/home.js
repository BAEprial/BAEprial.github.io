/* 首页：读 posts.json，渲染列表与检索目录 */
(function () {
  'use strict';

  var state = {
    posts: [],
    query: '',
    tag: '',
    year: '',
    series: '',
    filterOpen: false
  };

  var els = {
    list: document.getElementById('post-list'),
    count: document.getElementById('list-count'),
    indexTotal: document.getElementById('index-total'),
    empty: document.getElementById('empty'),
    search: document.getElementById('search'),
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

  function normalizePost(raw) {
    if (!raw || typeof raw !== 'object') return null;
    var slug = String(raw.slug || '').trim();
    var title = String(raw.title || '').trim();
    if (!slug || !title) return null;
    var tags = Array.isArray(raw.tags) ? raw.tags.map(String).filter(Boolean) : [];
    return {
      slug: slug,
      title: title,
      date: String(raw.date || '').trim(),
      tags: tags,
      series: String(raw.series || '').trim(),
      summary: String(raw.summary || '').trim()
    };
  }

  function sortedPosts(posts) {
    return posts.slice().sort(function (a, b) {
      if (a.date === b.date) return a.title.localeCompare(b.title, 'zh-CN');
      return a.date < b.date ? 1 : -1;
    });
  }

  function matches(post) {
    if (state.year && post.date.slice(0, 4) !== state.year) return false;
    if (state.tag && post.tags.indexOf(state.tag) === -1) return false;
    if (state.series && post.series !== state.series) return false;
    if (!state.query) return true;
    return post.title.toLowerCase().indexOf(state.query) !== -1;
  }

  function selectedFilters() {
    var list = [];
    if (state.year) list.push({ key: 'year', value: state.year });
    if (state.tag) list.push({ key: 'tag', value: state.tag });
    if (state.series) list.push({ key: 'series', value: state.series });
    return list;
  }

  function filterLabel(key, value) {
    if (key === 'tag') return '#' + value;
    if (key === 'series') return '系列 · ' + value;
    return value;
  }

  function setFilter(key, value) {
    state[key] = state[key] === value ? '' : value;
    updateFilterState();
    renderList();
  }

  function removeFilter(key) {
    state[key] = '';
    updateFilterState();
    renderList();
  }

  function renderList() {
    var filtered = state.posts.filter(matches);
    els.list.innerHTML = '';

    filtered.forEach(function (post) {
      var li = make('li');
      var a = make('a', 'post-link');
      a.href = 'post.html?p=' + encodeURIComponent(post.slug);

      var date = make('time', 'post-date', post.date || '未标日期');
      if (post.date) date.setAttribute('datetime', post.date);

      var main = make('div', 'post-main');
      main.appendChild(make('h3', 'post-title', post.title));
      if (post.summary) main.appendChild(make('p', 'post-summary', post.summary));
      if (post.series) main.appendChild(make('p', 'post-series', '系列 · ' + post.series));

      if (post.tags.length) {
        var tags = make('div', 'post-tags');
        post.tags.forEach(function (tag) {
          tags.appendChild(make('span', 'tag', tag));
        });
        main.appendChild(tags);
      }

      var arrow = make('span', 'post-arrow', '→');
      arrow.setAttribute('aria-hidden', 'true');

      a.appendChild(date);
      a.appendChild(main);
      a.appendChild(arrow);
      li.appendChild(a);
      els.list.appendChild(li);
    });

    var total = state.posts.length;
    var shown = filtered.length;
    var hasFilter = Boolean(state.query || selectedFilters().length);
    if (total === 0) {
      els.count.textContent = '空';
    } else if (hasFilter) {
      els.count.textContent = shown + ' / ' + total + ' 篇';
    } else {
      els.count.textContent = total + ' 篇';
    }
    els.empty.hidden = shown !== 0;
    els.empty.textContent = total === 0 ? '还没有文章。' : '没有匹配的文章。';
  }

  function renderActiveFilters() {
    var filters = selectedFilters();
    els.activeFilters.innerHTML = '';
    filters.forEach(function (item) {
      var button = make('button', 'active-filter', filterLabel(item.key, item.value) + ' ×');
      button.type = 'button';
      button.title = '取消这个筛选';
      button.addEventListener('click', function () {
        removeFilter(item.key);
      });
      els.activeFilters.appendChild(button);
    });
    els.activeFilters.hidden = filters.length === 0;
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
      chip.setAttribute('aria-pressed', state[key] === value ? 'true' : 'false');
    });
    renderActiveFilters();
  }

  function uniqueValues(getter) {
    var seen = Object.create(null);
    var values = [];
    state.posts.forEach(function (post) {
      var raw = getter(post);
      var list = Array.isArray(raw) ? raw : [raw];
      list.forEach(function (value) {
        var text = String(value === undefined || value === null ? '' : value).trim();
        if (!text || seen[text]) return;
        seen[text] = true;
        values.push(text);
      });
    });
    return values;
  }

  function addFilterGroup(label, key, values) {
    if (!values.length) return;
    var group = make('div', 'filter-group');
    group.appendChild(make('h4', null, label));
    var chips = make('div', 'filter-chips');
    values.forEach(function (value) {
      var button = make('button', 'filter-chip', value);
      button.type = 'button';
      button.setAttribute('data-filter-key', key);
      button.setAttribute('data-value', value);
      button.setAttribute('aria-pressed', state[key] === value ? 'true' : 'false');
      button.addEventListener('click', function () {
        setFilter(key, value);
      });
      chips.appendChild(button);
    });
    group.appendChild(chips);
    els.filterGroups.appendChild(group);
  }

  function buildFilterGroups() {
    els.filterGroups.innerHTML = '';
    var years = uniqueValues(function (post) { return post.date ? post.date.slice(0, 4) : ''; }).sort().reverse();
    var tags = uniqueValues(function (post) { return post.tags; }).sort(function (a, b) {
      return a.localeCompare(b, 'zh-CN');
    });
    var series = uniqueValues(function (post) { return post.series; }).sort(function (a, b) {
      return a.localeCompare(b, 'zh-CN');
    });
    addFilterGroup('年份', 'year', years);
    addFilterGroup('标签', 'tag', tags);
    addFilterGroup('系列', 'series', series);
  }

  function showLoadError(message) {
    els.list.innerHTML = '';
    els.list.appendChild(make('li', 'empty', message));
    els.empty.hidden = true;
    els.count.textContent = '读取失败';
    els.indexTotal.textContent = '—';
    els.filterGroups.innerHTML = '';
    els.activeFilters.hidden = true;
    els.filterCount.hidden = true;
    els.filterPanel.hidden = true;
    els.filterToggle.disabled = true;
  }

  els.search.addEventListener('input', function () {
    state.query = els.search.value.trim().toLowerCase();
    renderList();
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
    state.year = '';
    state.tag = '';
    state.series = '';
    updateFilterState();
    renderList();
  });

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape' || !state.filterOpen) return;
    state.filterOpen = false;
    updateFilterState();
    els.filterToggle.focus();
  });

  fetch('posts.json', { cache: 'no-store' })
    .then(function (response) {
      if (!response.ok) throw new Error('HTTP ' + response.status);
      return response.json();
    })
    .then(function (data) {
      if (!Array.isArray(data)) throw new Error('posts.json 不是数组');
      state.posts = sortedPosts(data.map(normalizePost).filter(Boolean));
      els.indexTotal.textContent = state.posts.length ? state.posts.length + ' 篇' : '—';
      buildFilterGroups();
      renderList();
      updateFilterState();
    })
    .catch(function (error) {
      console.error('文章列表读取失败：', error);
      showLoadError('文章列表加载失败。请通过本地服务器或 GitHub Pages 打开。');
    });
})();
