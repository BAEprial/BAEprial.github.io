/* 首页：精选、紧凑目录、倒序流水、搜索与发布日历 */
(function () {
  'use strict';

  var state = {
    posts: [],
    query: '',
    series: [],
    year: [],
    tag: [],
    warning: [],
    filterOpen: false,
    heatYear: null,
    heatMonth: null
  };

  var FILTER_LABELS = { series: '系列', year: '更新', tag: '标签', warning: '预警' };

  var heatIndex = {};

  var els = {
    list: document.getElementById('post-list'),
    postIndex: document.getElementById('post-index'),
    count: document.getElementById('list-count'),
    stream: document.getElementById('stream'),
    streamCount: document.getElementById('stream-count'),
    empty: document.getElementById('empty'),
    search: document.getElementById('search'),
    filterToggle: document.getElementById('filter-toggle'),
    filterPanel: document.getElementById('filter-panel'),
    filterGroups: document.getElementById('filter-groups'),
    filterCount: document.getElementById('filter-count'),
    activeFilters: document.getElementById('active-filters'),
    filterClear: document.getElementById('filter-clear'),
    filterClose: document.getElementById('filter-close'),
    feature: document.getElementById('feature'),
    featureLink: document.getElementById('feature-link'),
    featureTitle: document.getElementById('feature-title'),
    featureSummary: document.getElementById('feature-summary'),
    featureMeta: document.getElementById('feature-meta'),
    calendar: document.getElementById('calendar'),
    heatmap: document.getElementById('heatmap'),
    heatPop: document.getElementById('heat-pop'),
    calYear: document.getElementById('cal-year'),
    calMonth: document.getElementById('cal-month'),
    calYearPrev: document.getElementById('cal-year-prev'),
    calYearNext: document.getElementById('cal-year-next'),
    calMonthPrev: document.getElementById('cal-month-prev'),
    calMonthNext: document.getElementById('cal-month-next')
  };

  function make(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function escapeHtml(value) {
    return String(value === undefined || value === null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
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
    if (Array.isArray(value)) {
      return value.map(String).map(function (s) { return s.trim(); }).filter(Boolean);
    }
    if (typeof value === 'string' && value.trim()) {
      return value.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
    }
    return [];
  }

  function dateKey(value) {
    var text = String(value || '').trim();
    return /^\d{4}-\d{2}-\d{2}/.test(text) ? text.slice(0, 10) : text;
  }

  function normalizePost(raw) {
    if (!raw || typeof raw !== 'object') return null;
    var slug = String(raw.slug || '').trim();
    var title = String(raw.title || '').trim();
    if (!slug || !title) return null;
    return {
      slug: slug,
      title: title,
      date: dateKey(raw.date),
      tags: unique(asList(raw.tags)),
      warnings: unique(asList(raw.warnings)),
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
    var keys = ['series', 'year', 'tag', 'warning'];
    keys.forEach(function (key) {
      var value = params.get(key);
      if (value) {
        String(value).split(',').forEach(function (item) {
          var tag = item.trim();
          if (tag && state[key].indexOf(tag) === -1) state[key].push(tag);
        });
      }
    });
    var q = params.get('q');
    if (q) {
      state.query = q.trim().toLowerCase();
      els.search.value = q.trim();
    }
  }

  function queryTerms() {
    return state.query.split(/\s+/).map(function (term) {
      return term.replace(/^#/, '').trim();
    }).filter(Boolean);
  }

  function anyMatch(postValues, selected) {
    return selected.some(function (value) { return postValues.indexOf(value) !== -1; });
  }

  function matches(post) {
    if (state.year.length && state.year.indexOf(post.date.slice(0, 4)) === -1) return false;
    if (state.warning.length && !anyMatch(post.warnings, state.warning)) return false;
    if (state.tag.length && !anyMatch(post.tags, state.tag)) return false;
    if (state.series.length && state.series.indexOf(post.series) === -1) return false;

    var terms = queryTerms();
    if (!terms.length) return true;
    var haystack = [
      post.title,
      post.summary,
      post.series,
      post.warnings.join(' '),
      post.tags.join(' ')
    ].join(' ').toLowerCase();
    return terms.every(function (term) {
      return haystack.indexOf(term) !== -1;
    });
  }

  function selectedFilters() {
    var list = [];
    ['series', 'year', 'tag', 'warning'].forEach(function (key) {
      state[key].forEach(function (value) {
        list.push({ key: key, value: value });
      });
    });
    return list;
  }

  function filterLabel(key, value) {
    return FILTER_LABELS[key] + ' · ' + value;
  }

  function hasFilter() {
    return Boolean(state.query || selectedFilters().length);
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

  function renderFeature() {
    var post = state.posts[0];
    if (!post || hasFilter()) {
      els.feature.hidden = true;
      return;
    }
    els.feature.hidden = false;
    els.featureLink.href = postUrl(post);
    els.featureTitle.textContent = post.title;
    els.featureSummary.textContent = post.summary || '—';
    els.featureMeta.innerHTML = '';

    if (post.date) {
      var time = make('time', null, post.date);
      time.setAttribute('datetime', post.date);
      els.featureMeta.appendChild(time);
    }
    if (post.series) els.featureMeta.appendChild(make('span', 'tag-series', '系列 · ' + post.series));
  }

  function renderIndex(posts) {
    els.postIndex.innerHTML = '';
    posts.forEach(function (post) {
      var li = make('li');
      var a = make('a');
      a.href = postUrl(post);

      var title = make('span', 'idx-title', post.title);

      a.appendChild(title);
      if (post.series) {
        a.appendChild(make('span', 'idx-meta', post.series));
      }
      li.appendChild(a);
      els.postIndex.appendChild(li);
    });

    var total = state.posts.length;
    var shown = posts.length;
    if (total === 0) {
      els.count.textContent = '空';
    } else if (hasFilter()) {
      els.count.textContent = shown + ' / ' + total + ' 篇';
    } else {
      els.count.textContent = total + ' 篇';
    }

    els.empty.hidden = shown !== 0;
    els.empty.textContent = total === 0 ? '还没有文章。' : '没有匹配的文章。';
  }

  function renderStream(posts) {
    if (hasFilter()) {
      els.stream.hidden = true;
      els.streamCount.textContent = '—';
      els.list.innerHTML = '';
      return;
    }

    var stream = posts.slice(1);
    els.stream.hidden = stream.length === 0;
    els.streamCount.textContent = stream.length ? stream.length + ' 篇' : '—';
    els.list.innerHTML = '';

    stream.forEach(function (post) {
      var li = make('li');
      var a = make('a', 'post-link');
      a.href = postUrl(post);

      var date = make('time', 'post-date', post.date || '未标日期');
      if (post.date) date.setAttribute('datetime', post.date);

      var main = make('div', 'post-main');
      main.appendChild(make('h3', 'post-title', post.title));
      if (post.summary) main.appendChild(make('p', 'post-summary', post.summary));
      if (post.series) main.appendChild(make('p', 'post-series', '系列 · ' + post.series));

      var arrow = make('span', 'post-arrow', '→');
      arrow.setAttribute('aria-hidden', 'true');

      a.appendChild(date);
      a.appendChild(main);
      a.appendChild(arrow);
      li.appendChild(a);
      els.list.appendChild(li);
    });
  }

  function renderList() {
    var filtered = state.posts.filter(matches);
    renderFeature();
    renderIndex(filtered);
    renderStream(filtered);
  }

  function renderActiveFilters() {
    var filters = selectedFilters();
    els.activeFilters.innerHTML = '';
    filters.forEach(function (item) {
      var button = make('button', 'active-filter', filterLabel(item.key, item.value) + ' ×');
      button.type = 'button';
      button.title = '取消这个筛选';
      button.addEventListener('click', function () {
        removeFilter(item.key, item.value);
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
      chip.setAttribute('aria-pressed', state[key].indexOf(value) !== -1 ? 'true' : 'false');
    });
    renderActiveFilters();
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

  function countFor(key, value) {
    return state.posts.filter(function (post) {
      if (key === 'year') return post.date.slice(0, 4) === value;
      if (key === 'series') return post.series === value;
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
      var button = make('button', 'filter-chip', value);
      button.type = 'button';
      button.setAttribute('data-filter-key', key);
      button.setAttribute('data-value', value);
      button.setAttribute('aria-pressed', state[key].indexOf(value) !== -1 ? 'true' : 'false');
      button.appendChild(make('span', 'filter-count-num', String(countFor(key, value))));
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
    var byName = function (a, b) { return a.localeCompare(b, 'zh-CN'); };
    var years = uniqueValues(function (post) { return post.date ? post.date.slice(0, 4) : ''; }).sort().reverse();
    var series = uniqueValues(function (post) { return post.series; }).sort(byName);
    var tags = uniqueValues(function (post) { return post.tags; }).sort(byName);
    var warnings = uniqueValues(function (post) { return post.warnings; }).sort(byName);
    addFilterGroup('文章所属系列', 'series', series);
    addFilterGroup('更新时间', 'year', years);
    addFilterGroup('内容标签', 'tag', tags);
    addFilterGroup('预警避雷', 'warning', warnings);
  }

  function pad2(value) {
    return value < 10 ? '0' + value : String(value);
  }

  function localToday() {
    var now = new Date();
    return now.getFullYear() + '-' + pad2(now.getMonth() + 1) + '-' + pad2(now.getDate());
  }

  function buildHeatIndex() {
    heatIndex = {};
    state.posts.forEach(function (post) {
      if (!post.date) return;
      if (!heatIndex[post.date]) heatIndex[post.date] = [];
      heatIndex[post.date].push(post);
    });
  }

  function heatRange() {
    var years = [];
    state.posts.forEach(function (post) {
      if (/^\d{4}/.test(post.date)) years.push(Number(post.date.slice(0, 4)));
    });
    var current = new Date().getFullYear();
    return {
      min: Math.min(years.length ? Math.min.apply(null, years) : current, current - 5),
      max: Math.max.apply(null, years.concat([current]))
    };
  }

  function hideHeatPop() {
    if (els.heatPop) els.heatPop.hidden = true;
  }

  function showHeatPop(cell, key) {
    var posts = heatIndex[key] || [];
    var html = '<p class="heat-pop-date">' + escapeHtml(key) + '</p>';
    if (!posts.length) {
      html += '<p class="heat-pop-empty">这天没有文章。</p>';
    } else {
      html += '<ul>';
      posts.forEach(function (post) {
        html += '<li><a href="' + escapeHtml(postUrl(post)) + '">' + escapeHtml(post.title) + '</a></li>';
      });
      html += '</ul>';
    }
    els.heatPop.innerHTML = html;
    els.heatPop.hidden = false;

    var calendarBox = els.calendar.getBoundingClientRect();
    var cellBox = cell.getBoundingClientRect();
    var width = els.heatPop.offsetWidth;
    var popHeight = els.heatPop.offsetHeight;
    var left = cellBox.left - calendarBox.left + cellBox.width / 2 - width / 2;
    left = Math.max(6, Math.min(left, calendarBox.width - width - 6));
    var top = cellBox.bottom - calendarBox.top + 8;
    var above = top + popHeight > calendarBox.height;
    if (above) top = cellBox.top - calendarBox.top - popHeight - 8;
    els.heatPop.style.left = left + 'px';
    els.heatPop.style.top = Math.max(6, top) + 'px';
    els.heatPop.classList.toggle('is-above', above);

    var arrow = cellBox.left - calendarBox.left + cellBox.width / 2 - left;
    els.heatPop.style.setProperty('--arrow-x', Math.max(10, Math.min(arrow, width - 10)) + 'px');
  }

  function currentHeatMonth() {
    var latest = state.posts[0];
    if (latest && /^\d{4}-\d{2}/.test(latest.date)) {
      return {
        year: Number(latest.date.slice(0, 4)),
        month: Number(latest.date.slice(5, 7)) - 1
      };
    }
    var now = new Date();
    return { year: now.getFullYear(), month: now.getMonth() };
  }

  function renderCalendar() {
    var range = heatRange();
    if (state.heatYear === null || state.heatMonth === null) {
      var initial = currentHeatMonth();
      if (state.heatYear === null) state.heatYear = initial.year;
      if (state.heatMonth === null) state.heatMonth = initial.month;
    }
    state.heatYear = Math.max(range.min, Math.min(state.heatYear, range.max));
    state.heatMonth = Math.max(0, Math.min(11, state.heatMonth));

    var year = state.heatYear;
    var month = state.heatMonth;
    els.calYear.textContent = String(year);
    els.calMonth.textContent = (month + 1) + '月';
    els.calYearPrev.disabled = year <= range.min;
    els.calYearNext.disabled = year >= range.max;
    els.calMonthPrev.disabled = year <= range.min && month === 0;
    els.calMonthNext.disabled = year >= range.max && month === 11;
    els.calendar.setAttribute('aria-label', year + '年' + (month + 1) + '月文章发布记录');

    els.heatmap.innerHTML = '';
    hideHeatPop();
    var today = localToday();

    var first = new Date(year, month, 1);
    var offset = (first.getDay() + 6) % 7;
    var days = new Date(year, month + 1, 0).getDate();
    var rows = Math.ceil((offset + days) / 7);

    var dows = make('div', 'heat-dows');
    dows.setAttribute('aria-hidden', 'true');
    ['一', '二', '三', '四', '五', '六', '日'].forEach(function (name) {
      dows.appendChild(make('span', '', name));
    });

    var grid = make('div', 'heat-grid');
    grid.setAttribute('role', 'grid');
    for (var row = 0; row < rows; row += 1) {
      for (var col = 0; col < 7; col += 1) {
        var dayNumber = row * 7 + col - offset + 1;
        if (dayNumber < 1 || dayNumber > days) {
          var out = make('span', 'heat-cell is-out');
          out.setAttribute('aria-hidden', 'true');
          grid.appendChild(out);
          continue;
        }
        var key = year + '-' + pad2(month + 1) + '-' + pad2(dayNumber);
        var entries = heatIndex[key] || [];
        var cell;
        if (entries.length) {
          cell = make('button', 'heat-cell has-post');
          cell.type = 'button';
          cell.title = key + ' · ' + entries.map(function (post) { return post.title; }).join('、');
          cell.setAttribute('aria-label', key + '，' + entries.length + ' 篇文章');
          (function (node, dateValue) {
            node.addEventListener('click', function (event) {
              event.stopPropagation();
              showHeatPop(node, dateValue);
            });
          })(cell, key);
        } else {
          cell = make('span', 'heat-cell');
          cell.title = key + ' · 没有文章';
          cell.setAttribute('aria-label', key + '，没有文章');
        }
        cell.setAttribute('data-level', String(Math.min(4, entries.length)));
        cell.setAttribute('data-date', key);
        if (key === today) cell.classList.add('is-today');
        cell.appendChild(make('span', 'heat-day', String(dayNumber)));
        grid.appendChild(cell);
      }
    }
    els.heatmap.appendChild(dows);
    els.heatmap.appendChild(grid);
  }

    function showLoadError(message) {
    els.postIndex.innerHTML = '';
    els.list.innerHTML = '';
    els.empty.hidden = false;
    els.empty.textContent = message;
    els.stream.hidden = true;
    els.calendar.hidden = true;
    els.count.textContent = '读取失败';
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
    state.series = [];
    state.year = [];
    state.tag = [];
    state.warning = [];
    updateFilterState();
    renderList();
  });

  els.calYearPrev.addEventListener('click', function () {
    state.heatYear -= 1;
    renderCalendar();
  });

  els.calYearNext.addEventListener('click', function () {
    state.heatYear += 1;
    renderCalendar();
  });

  function shiftHeatMonth(delta) {
    var month = state.heatMonth + delta;
    var year = state.heatYear;
    if (month < 0) {
      month = 11;
      year -= 1;
    } else if (month > 11) {
      month = 0;
      year += 1;
    }
    var range = heatRange();
    if (year < range.min || year > range.max) return;
    state.heatYear = year;
    state.heatMonth = month;
    renderCalendar();
  }

  els.calMonthPrev.addEventListener('click', function () {
    shiftHeatMonth(-1);
  });

  els.calMonthNext.addEventListener('click', function () {
    shiftHeatMonth(1);
  });

  document.addEventListener('click', function (event) {
    if (els.heatPop.hidden) return;
    if (!els.calendar.contains(event.target)) hideHeatPop();
  });

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    hideHeatPop();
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
      buildHeatIndex();
      buildFilterGroups();
      renderCalendar();
      renderList();
      updateFilterState();
    })
    .catch(function (error) {
      console.error('文章列表读取失败：', error);
      showLoadError('文章列表加载失败。请通过本地服务器或 GitHub Pages 打开。');
    });
})();