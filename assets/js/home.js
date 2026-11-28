/* 首页：读 posts.json，渲染列表与检索目录 */
(function () {
  'use strict';

  var state = {
    posts: [],
    query: '',
    tag: '',
    year: ''
  };

  var els = {
    list: document.getElementById('post-list'),
    count: document.getElementById('list-count'),
    indexTotal: document.getElementById('index-total'),
    empty: document.getElementById('empty'),
    search: document.getElementById('search'),
    yearList: document.getElementById('year-list'),
    tagList: document.getElementById('tag-list')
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
    if (!state.query) return true;
    var haystack = (post.title + ' ' + post.summary + ' ' + post.tags.join(' ')).toLowerCase();
    return haystack.indexOf(state.query) !== -1;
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
    var hasFilter = Boolean(state.query || state.tag || state.year);
    if (hasFilter) {
      els.count.textContent = shown + ' / ' + total + ' 篇';
    } else {
      els.count.textContent = total ? total + ' 篇' : '空';
    }
    els.empty.hidden = shown !== 0;
    if (total === 0) els.empty.textContent = '还没有文章。';
  }

  function renderYears() {
    var counts = {};
    state.posts.forEach(function (post) {
      var year = post.date.slice(0, 4);
      if (!year) return;
      counts[year] = (counts[year] || 0) + 1;
    });

    els.yearList.innerHTML = '';
    Object.keys(counts).sort().reverse().forEach(function (year) {
      var li = make('li');
      var button = make('button');
      button.type = 'button';
      button.setAttribute('aria-pressed', state.year === year ? 'true' : 'false');
      button.appendChild(make('span', null, year + ' 年'));
      button.appendChild(make('span', 'count', String(counts[year])));
      button.addEventListener('click', function () {
        state.year = state.year === year ? '' : year;
        renderYears();
        renderList();
      });
      li.appendChild(button);
      els.yearList.appendChild(li);
    });
  }

  function renderTags() {
    var counts = {};
    state.posts.forEach(function (post) {
      post.tags.forEach(function (tag) {
        counts[tag] = (counts[tag] || 0) + 1;
      });
    });

    els.tagList.innerHTML = '';
    Object.keys(counts).sort(function (a, b) {
      if (counts[a] !== counts[b]) return counts[b] - counts[a];
      return a.localeCompare(b, 'zh-CN');
    }).forEach(function (tag) {
      var button = make('button', null, tag);
      button.type = 'button';
      button.setAttribute('aria-pressed', state.tag === tag ? 'true' : 'false');
      button.addEventListener('click', function () {
        state.tag = state.tag === tag ? '' : tag;
        renderTags();
        renderList();
      });
      els.tagList.appendChild(button);
    });
  }

  function showLoadError(message) {
    els.list.innerHTML = '';
    var li = make('li', 'empty', message);
    els.list.appendChild(li);
    els.empty.hidden = true;
    els.count.textContent = '读取失败';
    els.indexTotal.textContent = '—';
    els.yearList.innerHTML = '';
    els.tagList.innerHTML = '';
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
      els.indexTotal.textContent = state.posts.length ? state.posts.length + ' 篇' : '—';
      renderYears();
      renderTags();
      renderList();
    })
    .catch(function (error) {
      console.error('文章列表读取失败：', error);
      showLoadError('文章列表加载失败。请通过本地服务器或 GitHub Pages 打开。');
    });
})();
