/* 首页：读 posts.json，渲染精选、档案列表、分级/内容提示/主题标签检索 */
(function () {
  'use strict';

  var RATINGS = ['全年龄', '青少年', '成熟', '限制级'];

  var state = {
    posts: [],
    query: '',
    tag: '',
    rating: '',
    warning: '',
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
    filterClose: document.getElementById('filter-close'),
    tagCloud: document.getElementById('tag-cloud'),
    tagTotal: document.getElementById('tag-total'),
    issueCount: document.getElementById('issue-count'),
    issueUpdated: document.getElementById('issue-updated'),
    feature: document.getElementById('feature'),
    featureLink: document.getElementById('feature-link'),
    featureIndex: document.getElementById('feature-index'),
    featureTitle: document.getElementById('feature-title'),
    featureSummary: document.getElementById('feature-summary'),
    featureMeta: document.getElementById('feature-meta')
  };

  function make(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function unique(list) {
    var seen = Object.create(null);
    var out = [];
    list.forEach(function (item) {
      var value = String(item === undefined || item === null ? '' : item).trim();
      if (!value || seen[value]) return;
      seen[value] = true;
      out.push(value);
    });
    return out;
  }

  function asList(value) {
    if (Array.isArray(value)) return value.map(String).map(function (s) { return s.trim(); }).filter(Boolean);
    if (typeof value === 'string' && value.trim()) {
      return value.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
    }
    return [];
  }

  function normalizePost(raw) {
    if (!raw || typeof raw !== 'object') return null;
    var slug = String(raw.slug || '').trim();
    var title = String(raw.title || '').trim();
    if (!slug || !title) return null;
    var rating = String(raw.rating || '全年龄').trim();
    if (RATINGS.indexOf(rating) === -1) rating = rating || '全年龄';
    return {
      slug: slug,
      title: title,
      date: String(raw.date || '').trim(),
      tags: unique(asList(raw.tags)),
      warnings: unique(asList(raw.warnings)),
      rating: rating,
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

  function parseQuery() {
    var params = new URLSearchParams(window.location.search);
    var keys = ['tag', 'rating', 'warning', 'year', 'series'];
    keys.forEach(function (key) {
      var value = params.get(key);
      if (value) state[key] = value.trim();
    });
    var q = params.get('q');
    if (q) {
      state.query = q.trim().toLowerCase();
      els.search.value = q.trim();
    }
  }

  function matches(post) {
    if (state.year && post.date.slice(0, 4) !== state.year) return false;
    if (state.rating && post.rating !== state.rating) return false;
    if (state.warning && post.warnings.indexOf(state.warning) === -1) return false;
    if (state.tag && post.tags.indexOf(state.tag) === -1) return false;
    if (state.series && post.series !== state.series) return false;
    if (!state.query) return true;
    return post.title.toLowerCase().indexOf(state.query) !== -1;
  }

  function selectedFilters() {
    var list = [];
    if (state.year) list.push({ key: 'year', value: state.year });
    if (state.rating) list.push({ key: 'rating', value: state.rating });
    if (state.warning) list.push({ key: 'warning', value: state.warning });
    if (state.tag) list.push({ key: 'tag', value: state.tag });
    if (state.series) list.push({ key: 'series', value: state.series });
    return list;
  }

  function filterLabel(key, value) {
    if (key === 'tag') return '#' + value;
    if (key === 'rating') return '分级 · ' + value;
    if (key === 'warning') return '提示 · ' + value;
    if (key === 'series') return '系列 · ' + value;
    return value;
  }

  function hasFilter() {
    return Boolean(state.query || selectedFilters().length);
  }

  function postUrl(post) {
    return 'post.html?p=' + encodeURIComponent(post.slug);
  }

  function tagUrl(key, value) {
    var params = new URLSearchParams();
    params.set(key, value);
    return './?' + params.toString();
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

  function makeTag(text, className) {
    return make('span', 'tag' + (className ? ' ' + className : ''), text);
  }

  function renderFeature() {
    var post = state.posts[0];
    if (!post || hasFilter()) {
      els.feature.hidden = true;
      return;
    }
    els.feature.hidden = false;
    els.featureLink.href = postUrl(post);
    els.featureIndex.textContent = '01';
    els.featureTitle.textContent = post.title;
    els.featureSummary.textContent = post.summary || '—';
    els.featureMeta.innerHTML = '';

    if (post.date) {
      var time = make('time', null, post.date);
      time.setAttribute('datetime', post.date);
      els.featureMeta.appendChild(time);
    }
    els.featureMeta.appendChild(makeTag(post.rating, 'tag-rating'));
    if (post.series) els.featureMeta.appendChild(make('span', 'tag-series', '系列 · ' + post.series));
    post.tags.slice(0, 4).forEach(function (tag) {
      els.featureMeta.appendChild(makeTag(tag));
    });
  }

  function renderList() {
    var filtered = state.posts.filter(matches);
    els.list.innerHTML = '';

    filtered.forEach(function (post) {
      var li = make('li');
      var a = make('a', 'post-link');
      a.href = postUrl(post);

      var date = make('time', 'post-date', post.date || '未标日期');
      if (post.date) date.setAttribute('datetime', post.date);

      var main = make('div', 'post-main');
      main.appendChild(make('h3', 'post-title', post.title));
      if (post.summary) main.appendChild(make('p', 'post-summary', post.summary));
      if (post.series) main.appendChild(make('p', 'post-series', '系列 · ' + post.series));

      var tags = make('div', 'post-tags');
      tags.appendChild(makeTag(post.rating, 'tag-rating'));
      post.warnings.forEach(function (warning) {
        tags.appendChild(makeTag('△ ' + warning, 'tag-warning'));
      });
      post.tags.forEach(function (tag) {
        tags.appendChild(makeTag(tag));
      });
      if (tags.children.length) main.appendChild(tags);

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
    if (total === 0) {
      els.count.textContent = '空';
    } else if (hasFilter()) {
      els.count.textContent = shown + ' / ' + total + ' 篇';
    } else {
      els.count.textContent = total + ' 篇';
    }
    els.empty.hidden = shown !== 0;
    els.empty.textContent = total === 0 ? '还没有文章。' : '没有匹配的文章。';
    renderFeature();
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

  function updateTagCloud() {
    Array.prototype.forEach.call(els.tagCloud.querySelectorAll('button'), function (button) {
      button.classList.toggle('is-active', button.getAttribute('data-value') === state.tag);
    });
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
    updateTagCloud();
    renderActiveFilters();
    renderFeature();
  }

  function uniqueValues(getter) {
    var values = [];
    state.posts.forEach(function (post) {
      var raw = getter(post);
      var list = Array.isArray(raw) ? raw : [raw];
      list.forEach(function (value) { values.push(value); });
    });
    return unique(values);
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
    var ratings = RATINGS.filter(function (rating) {
      return state.posts.some(function (post) { return post.rating === rating; });
    });
    var warnings = uniqueValues(function (post) { return post.warnings; }).sort(function (a, b) {
      return a.localeCompare(b, 'zh-CN');
    });
    var tags = uniqueValues(function (post) { return post.tags; }).sort(function (a, b) {
      return a.localeCompare(b, 'zh-CN');
    });
    var series = uniqueValues(function (post) { return post.series; }).sort(function (a, b) {
      return a.localeCompare(b, 'zh-CN');
    });
    addFilterGroup('年份', 'year', years);
    addFilterGroup('分级', 'rating', ratings);
    addFilterGroup('内容提示', 'warning', warnings);
    addFilterGroup('主题标签', 'tag', tags);
    addFilterGroup('系列', 'series', series);
  }

  function buildTagCloud() {
    var tags = uniqueValues(function (post) { return post.tags; }).sort(function (a, b) {
      return a.localeCompare(b, 'zh-CN');
    });
    els.tagCloud.innerHTML = '';
    els.tagTotal.textContent = tags.length ? String(tags.length) : '—';
    tags.slice(0, 12).forEach(function (tag) {
      var button = make('button', null, tag);
      button.type = 'button';
      button.setAttribute('data-value', tag);
      button.title = '筛选标签：' + tag;
      button.addEventListener('click', function () {
        setFilter('tag', tag);
      });
      els.tagCloud.appendChild(button);
    });
    if (!tags.length) els.tagCloud.appendChild(make('span', 'index-note', '还没有标签。'));
  }

  function updateIssue() {
    var total = state.posts.length;
    els.issueCount.textContent = total ? String(total).padStart(2, '0') : '00';
    els.issueUpdated.textContent = total && state.posts[0].date ? 'LATEST ' + state.posts[0].date : 'LATEST —';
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
    els.feature.hidden = true;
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
    state.year = '';
    state.rating = '';
    state.warning = '';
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
      parseQuery();
      els.indexTotal.textContent = state.posts.length ? state.posts.length + ' 篇' : '—';
      buildFilterGroups();
      buildTagCloud();
      updateIssue();
      renderList();
      updateFilterState();
    })
    .catch(function (error) {
      console.error('文章列表读取失败：', error);
      showLoadError('文章列表加载失败。请通过本地服务器或 GitHub Pages 打开。');
    });
})();
