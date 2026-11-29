/* 首页门户：最近两篇 + 发布热力图 */
(function () {
  'use strict';

  var heatIndex = {};

  var els = {
    latestGrid: document.getElementById('latest-grid'),
    latestEmpty: document.getElementById('latest-empty'),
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

  var state = { posts: [], heatYear: null, heatMonth: null };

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

  function postUrl(post) {
    return 'post.html?p=' + encodeURIComponent(post.slug);
  }

  function renderLatest() {
    els.latestGrid.innerHTML = '';
    var posts = state.posts.slice(0, 2);
    els.latestEmpty.hidden = posts.length !== 0;
    posts.forEach(function (post) {
      var card = make('a', 'latest-card');
      card.href = postUrl(post);

      var meta = make('div', 'latest-meta');
      if (post.date) {
        var time = make('time', null, post.date);
        time.setAttribute('datetime', post.date);
        meta.appendChild(time);
      }
      if (post.series) meta.appendChild(make('span', 'latest-series', '系列 · ' + post.series));

      var title = make('h3', 'latest-title', post.title);
      var summary = make('p', 'latest-summary', post.summary || '打开阅读这篇文章。');

      var tags = make('div', 'latest-tags');
      post.tags.slice(0, 4).forEach(function (tag) {
        tags.appendChild(make('span', 'latest-tag', '#' + tag));
      });

      var arrow = make('span', 'latest-arrow', '阅读 →');

      card.appendChild(meta);
      card.appendChild(title);
      card.appendChild(summary);
      if (tags.childNodes.length) card.appendChild(tags);
      card.appendChild(arrow);
      els.latestGrid.appendChild(card);
    });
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

  els.calYearPrev.addEventListener('click', function () {
    state.heatYear -= 1;
    renderCalendar();
  });

  els.calYearNext.addEventListener('click', function () {
    state.heatYear += 1;
    renderCalendar();
  });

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
  });

  fetch('posts.json', { cache: 'no-store' })
    .then(function (response) {
      if (!response.ok) throw new Error('HTTP ' + response.status);
      return response.json();
    })
    .then(function (data) {
      if (!Array.isArray(data)) throw new Error('posts.json 不是数组');
      state.posts = sortedPosts(data.map(normalizePost).filter(Boolean));
      buildHeatIndex();
      renderLatest();
      renderCalendar();
    })
    .catch(function (error) {
      console.error('文章列表读取失败：', error);
      els.latestEmpty.hidden = false;
      els.latestEmpty.textContent = '文章列表加载失败。';
      els.calendar.hidden = true;
    });
})();
