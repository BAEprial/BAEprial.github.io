/* 文章页：全部文章卡片 + 搜索（按时间倒序） */
(function () {
  'use strict';

  var state = {
    posts: [],
    query: ''
  };

  var els = {
    search: document.getElementById('search'),
    cardGrid: document.getElementById('card-grid'),
    empty: document.getElementById('archive-empty'),
    count: document.getElementById('archive-count')
  };

  function make(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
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
    var q = params.get('q');
    if (q) {
      state.query = q.trim().toLowerCase();
      els.search.value = q.trim();
    }
  }

  function matches(post) {
    var terms = state.query.split(/\s+/).filter(Boolean);
    if (!terms.length) return true;
    var haystack = [post.title, post.summary, post.series].concat(post.tags, post.warnings).join(' ').toLowerCase();
    return terms.every(function (term) { return haystack.indexOf(term) !== -1; });
  }

  function postUrl(post) {
    return 'post.html?p=' + encodeURIComponent(post.slug);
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
    else if (state.query) els.count.textContent = shown + ' / ' + total + ' 篇';
    else els.count.textContent = total + ' 篇';

    els.empty.hidden = shown !== 0;
    els.empty.textContent = total === 0 ? '还没有文章。' : '没有匹配的文章。';
  }

  function renderList() {
    renderCards(state.posts.filter(matches));
  }

  function showLoadError(message) {
    els.cardGrid.innerHTML = '';
    els.empty.hidden = false;
    els.empty.textContent = message;
    els.count.textContent = '读取失败';
  }

  els.search.addEventListener('input', function () {
    state.query = els.search.value.trim().toLowerCase();
    renderList();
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
      renderList();
    })
    .catch(function (error) {
      console.error('文章列表读取失败：', error);
      showLoadError('文章列表加载失败。请通过本地服务器或 GitHub Pages 打开。');
    });
})();
