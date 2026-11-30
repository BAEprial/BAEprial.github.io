(function () {
  'use strict';

  var listBox = document.getElementById('column-list');
  if (!listBox) return;

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"]/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch];
    });
  }
  function pad(n) { return String(n).padStart(3, '0'); }

  var param = new URLSearchParams(location.search).get('s') || '';
  var seriesList = window.GOBI_SERIES || [];
  var meta = seriesList.filter(function (s) { return s.name === param; })[0] || { name: param || '栏目' };
  var posts = (window.GOBI_POSTS || []).filter(function (p) {
    return p.series === meta.name && p.status !== 'archived' && p.status !== 'hidden';
  }).slice().sort(function (a, b) {
    return String(a.date).localeCompare(String(b.date)) || String(a.slug).localeCompare(String(b.slug));
  });

  var EDITION_SIZE = 8;
  var editions = [];
  posts.forEach(function (p) { var e = Number(p.edition); if (e > 0 && editions.indexOf(e) === -1) editions.push(e); });
  editions.sort(function (a, b) { return a - b; });
  if (!editions.length) {
    for (var i = 0; i < posts.length; i += EDITION_SIZE) editions.push(Math.floor(i / EDITION_SIZE) + 1);
  }
  var editionOf = function (post, index) {
    var direct = Number(post.edition);
    if (direct > 0) return direct;
    var pos = posts.indexOf(post);
    return Math.floor(pos / EDITION_SIZE) + 1;
  };

  // 有独立页面的系列（周报）默认按期号排，方便翻往期。
  var state = { edition: 0, tags: [], sort: meta.page ? 'edition' : 'newest' };

  document.getElementById('column-title').textContent = meta.name;
  document.getElementById('column-desc').textContent = meta.description || '';
  document.getElementById('column-kicker').textContent = meta.page === 'zhoubao.html' ? '周报 · 往期全部稿件' : (meta.page ? '系列 · 有独立栏目' : '系列');
  var issueLink = document.getElementById('column-issue');
  if (meta.page) issueLink.setAttribute('href', meta.page); else issueLink.hidden = true;

  function tagCounts() {
    var counts = {};
    posts.forEach(function (p) { (p.tags || []).forEach(function (t) { counts[t] = (counts[t] || 0) + 1; }); });
    return counts;
  }
  var counts = tagCounts();
  var tags = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a] || a.localeCompare(b, 'zh-CN'); });

  function chip(label, pressed, kind, value) {
    return '<button class="filter-chip" type="button" data-kind="' + kind + '" data-value="' + esc(value) + '" aria-pressed="' + (pressed ? 'true' : 'false') + '">' + esc(label) + '</button>';
  }

  function renderChips() {
    document.getElementById('edition-chips').innerHTML =
      chip('全部', state.edition === 0, 'edition', '0') +
      editions.map(function (e) { return chip('第 ' + pad(e) + ' 期', state.edition === e, 'edition', String(e)); }).join('');
    document.getElementById('tag-chips').innerHTML = tags.map(function (t) {
      return chip(t + ' ' + counts[t], state.tags.indexOf(t) !== -1, 'tag', t);
    }).join('');
  }

  function visible() {
    return posts.filter(function (p, index) {
      if (state.edition && editionOf(p, index) !== state.edition) return false;
      return state.tags.every(function (t) { return (p.tags || []).indexOf(t) !== -1; });
    });
  }

  function renderList() {
    var rows = visible().slice();
    if (state.sort === 'newest') rows.reverse();
    else if (state.sort === 'edition') rows.sort(function (a, b) { return editionOf(a, 0) - editionOf(b, 0) || String(a.date).localeCompare(String(b.date)); });
    listBox.innerHTML = rows.map(function (p) {
      var ed = editionOf(p, 0);
      return '<a class="column-row" href="post.html?p=' + encodeURIComponent(p.slug) + '">' +
        '<span class="column-date">' + esc(String(p.date || '').replace(/-/g, '.')) + '</span>' +
        '<span class="column-main"><span class="column-title">' + esc(p.title) + '</span>' +
        '<span class="column-tags">' + (p.tags || []).map(function (t) { return '<span class="column-tag">' + esc(t) + '</span>'; }).join('') + '</span></span>' +
        '<span class="column-edition">第 ' + pad(ed) + ' 期</span>' +
      '</a>';
    }).join('');
    document.getElementById('empty-state').hidden = rows.length > 0;
    document.getElementById('column-count').textContent = rows.length === posts.length
      ? posts.length + ' 篇'
      : rows.length + ' / ' + posts.length + ' 篇';
    var active = (state.edition ? 1 : 0) + state.tags.length;
    var badge = document.getElementById('col-filter-count');
    badge.textContent = String(active);
    badge.hidden = active === 0;
  }

  function rerender() { renderChips(); renderList(); }

  var panel = document.getElementById('col-panel');
  var toggle = document.getElementById('col-toggle');
  toggle.addEventListener('click', function () {
    var open = panel.hidden;
    panel.hidden = !open;
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.getElementById('col-close').addEventListener('click', function () {
    panel.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
  });
  document.getElementById('col-clear').addEventListener('click', function () {
    state.edition = 0; state.tags = []; rerender();
  });
  var sortSelect = document.getElementById('col-sort');
  sortSelect.value = state.sort;
  sortSelect.addEventListener('change', function (event) {
    state.sort = event.target.value; renderList();
  });
  panel.addEventListener('click', function (event) {
    var btn = event.target.closest('.filter-chip');
    if (!btn) return;
    var kind = btn.getAttribute('data-kind');
    var value = btn.getAttribute('data-value');
    if (kind === 'edition') {
      state.edition = Number(value);
    } else {
      var at = state.tags.indexOf(value);
      if (at === -1) state.tags.push(value); else state.tags.splice(at, 1);
    }
    rerender();
  });

  rerender();
})();
