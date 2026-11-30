(function () {
  'use strict';

  var SERIES = '戈壁滩周报汇总';
  var BLOCKS = [
    { key: 'paper', name: '论文', note: 'arXiv 与 HF 日榜' },
    { key: 'world', name: '外网', note: '英文媒体选读' },
    { key: 'cn', name: '中文', note: '中文报道与作者' }
  ];

  var front = document.getElementById('np-front');
  var tocBox = document.getElementById('np-toc');
  var archiveBox = document.getElementById('np-archive');
  var issueEl = document.getElementById('np-issue');
  var dateEl = document.getElementById('np-date');
  var countEl = document.getElementById('np-count');
  if (!front) return;

  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function hash(text) {
    var h = 2166136261;
    for (var i = 0; i < text.length; i += 1) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function plain(html) {
    return String(html || '').replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/gi, ' ').replace(/\s+/g, ' ').trim();
  }
  var SECTION_CN = { politics: '政治', arts: '文化', society: '社会', ai: 'AI', tech: '科技', paper: '论文' };
  function sectionName(key) { return SECTION_CN[key] || key; }
  var WEEK = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
  function weekday(t) {
    var p = String(t || '').split('-');
    if (p.length !== 3) return '';
    return WEEK[new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2])).getDay()] || '';
  }
  function cnDate(t) {
    var p = String(t || '').split('-');
    return p.length === 3 ? p[0] + '年' + Number(p[1]) + '月' + Number(p[2]) + '日' : (t || '');
  }
  function shortDate(t) {
    var p = String(t || '').split('-');
    return p.length === 3 ? Number(p[1]) + '月' + Number(p[2]) + '日' : (t || '');
  }

  var posts = (window.GOBI_POSTS || []).filter(function (p) {
    return p.series === SERIES && p.status !== 'archived' && p.status !== 'hidden' && Number(p.edition) > 0;
  }).slice().sort(function (a, b) {
    return String(a.date).localeCompare(String(b.date)) || String(a.slug).localeCompare(String(b.slug));
  });

  if (!posts.length) {
    front.innerHTML = '<p class="np-empty">还没有可以排进周报的稿子。</p>';
    if (issueEl) issueEl.textContent = '未有出版';
    if (dateEl) dateEl.textContent = '—';
    if (countEl) countEl.textContent = '0 篇';
    return;
  }

  var numbers = [];
  posts.forEach(function (p) { if (numbers.indexOf(Number(p.edition)) < 0) numbers.push(Number(p.edition)); });
  numbers.sort(function (a, b) { return a - b; });
  var wanted = parseInt(new URLSearchParams(location.search).get('e'), 10);
  var current = numbers.indexOf(wanted) >= 0 ? wanted : numbers[numbers.length - 1];
  var currentPosts = posts.filter(function (p) { return Number(p.edition) === current; });

  function storyOf(post) {
    var body = plain(post.body || '');
    var dek = String(post.summary || '').trim();
    if (!dek) { dek = body.slice(0, 80) + (body.length > 80 ? '…' : ''); }
    var raw = post.section || (post.tags || []).filter(function (t) { return t !== 'ai生成'; })[0] || '综合';
    var section = sectionName(raw);
    return {
      slug: post.slug, title: post.title, dek: dek, date: post.date,
      block: post.block || 'paper', section: section,
      source: post.source || '', url: post.url || ''
    };
  }

  function scoreOf(slug) {
    var found = (window.GOBI_POSTS || []).filter(function (p) { return p.slug === slug; })[0];
    return found && found.score ? Number(found.score) : 5;
  }

  function leadHTML(story) {
    return '<article class="np-lead">' +
      '<p class="np-kicker">' + esc(story.section) + ' · 头条</p>' +
      '<h2 class="np-lead-title"><a href="post.html?p=' + encodeURIComponent(story.slug) + '">' + esc(story.title) + '</a></h2>' +
      '<p class="np-lead-dek">' + esc(story.dek) + '</p>' +
      '<p class="np-lead-meta">' + esc(cnDate(story.date)) + (story.source ? ' · ' + esc(story.source) : '') + '</p>' +
    '</article>';
  }

  function itemHTML(story) {
    return '<article class="np-item">' +
      '<h3 class="np-item-title"><a href="post.html?p=' + encodeURIComponent(story.slug) + '">' + esc(story.title) + '</a></h3>' +
      '<p class="np-item-dek">' + esc(story.dek) + '</p>' +
      '<p class="np-item-meta">' + esc(story.source || story.section) + '</p>' +
    '</article>';
  }

  function briefHTML(story) {
    return '<article class="np-brief"><h3 class="np-brief-title"><a href="post.html?p=' + encodeURIComponent(story.slug) + '">' + esc(story.title) + '</a></h3>' +
      '<span class="np-brief-meta">' + esc(story.section) + ' · ' + esc(story.source || '') + '</span></article>';
  }

  function metaHTML(story) {
    return '<p class="np-item-meta">' + esc(story.section) + (story.source ? ' · ' + esc(story.source) : '') + '</p>';
  }

  function tocHTML(stories, from) {
    return stories.map(function (story, i) {
      return '<div class="np-toc-row"><span class="np-no">' + String(from + i).padStart(2, '0') + '</span>' +
        '<a href="post.html?p=' + encodeURIComponent(story.slug) + '">' + esc(story.title) + '</a>' +
        '<span class="np-leader"></span></div>';
    }).join('');
  }

  function layoutNames(issue) {
    if (issue % 4 === 0) return ['c', 'f', 'g'];
    return ['a', 'b', 'e'];
  }

  function render() {
    var stories = currentPosts.map(storyOf).sort(function (a, b) { return scoreOf(b.slug) - scoreOf(a.slug); });
    var issue = numbers.indexOf(current) + 1;
    var forced = (new URLSearchParams(location.search).get('layout') || '').toLowerCase();
    var pool = layoutNames(issue);
    var layout = /^[abcefg]$/.test(forced) ? forced : pool[hash('layout-' + current + '-' + stories[0].date) % pool.length];
    var lead = stories[0];
    var rest = stories.slice(1);

    function itemList(list, wrap) {
      return list.map(function (s) { return itemHTML(s); }).join('');
    }

    if (layout === 'b') {
      front.className = 'np-front np-front--b';
      front.innerHTML = '<div class="np-b"><div class="np-b-main">' + leadHTML(lead) +
        itemList(rest.slice(0, 3)) + '</div>' +
        '<aside class="np-b-side"><h2 class="np-col-head">今日简讯</h2>' +
        rest.slice(3).map(briefHTML).join('') + '</aside></div>';
    } else if (layout === 'e') {
      front.className = 'np-front np-front--e';
      front.innerHTML = '<div class="np-e"><span class="np-e-issue">' + String(issue).padStart(3, '0') + '</span>' +
        leadHTML(lead) +
        '<div class="np-e-list">' + rest.map(function (s) {
          return '<article><h3 class="np-item-title"><a href="post.html?p=' + encodeURIComponent(s.slug) + '">' + esc(s.title) + '</a></h3>' + metaHTML(s) + '</article>';
        }).join('') + '</div></div>';
    } else if (layout === 'c') {
      front.className = 'np-front np-front--c';
      front.innerHTML = '<div class="np-c">' + stories.map(function (s) {
        return '<div class="np-c-col">' + itemHTML(s) + '</div>';
      }).join('') + '</div>';
    } else if (layout === 'f') {
      front.className = 'np-front np-front--f';
      front.innerHTML = '<div class="np-f">' + stories.map(itemHTML).join('') + '</div>';
    } else if (layout === 'g') {
      front.className = 'np-front np-front--g';
      front.innerHTML = '<div class="np-g"><div>' + leadHTML(lead) + itemList(rest.slice(0, 2)) + '</div>' +
        '<aside class="np-g-side"><h2 class="np-col-head">本期要目</h2>' + tocHTML(stories.slice(3), 4) + '</aside></div>';
    } else {
      front.className = 'np-front np-front--a';
      var blocks = [
        { key: 'paper', name: '论文', note: 'arXiv 与 HF 日榜' },
        { key: 'world', name: '外网', note: '英文媒体选读' },
        { key: 'cn', name: '中文', note: '中文报道与作者' }
      ];
      front.innerHTML = '<div class="np-lead-wrap">' + leadHTML(lead) + '</div><div class="np-blocks">' +
        blocks.map(function (block) {
          var items = stories.filter(function (s) { return s.block === block.key && s !== lead; });
          if (!items.length) return '';
          return '<section class="np-block" data-block="' + block.key + '">' +
            '<div class="np-block-head"><h2>' + esc(block.name) + '</h2><span>' + esc(block.note) + '</span></div>' +
            itemList(items) + '</section>';
        }).join('') + '</div>';
    }

    if (issueEl) issueEl.textContent = '第一卷第 ' + String(issue).padStart(3, '0') + ' 期' + (layout === 'a' ? '' : ' · 版式 ' + layout.toUpperCase());
    if (dateEl) dateEl.textContent = cnDate(lead.date) + ' ' + weekday(lead.date);
    if (countEl) countEl.textContent = stories.length + ' 篇';

    var tocBlock = tocBox ? tocBox.closest('.np-block') : null;
    if (tocBlock) tocBlock.hidden = layout === 'g';

    var counter = 0;
    tocBox.innerHTML = [
      { key: 'paper', name: '论文' },
      { key: 'world', name: '外网' },
      { key: 'cn', name: '中文' }
    ].map(function (block) {
      var items = stories.filter(function (s) { return s.block === block.key; });
      if (!items.length) return '';
      return '<div class="np-toc-group"><h3>' + esc(block.name) + '</h3>' + items.map(function (s) {
        counter += 1;
        return '<div class="np-toc-row"><span class="np-no">' + String(counter).padStart(2, '0') + '</span>' +
          '<a href="post.html?p=' + encodeURIComponent(s.slug) + '">' + esc(s.title) + '</a>' +
          '<span class="np-leader"></span></div>';
      }).join('') + '</div>';
    }).join('');

    if (archiveBox) {
      archiveBox.innerHTML = numbers.slice().reverse().map(function (n) {
        var list = posts.filter(function (p) { return Number(p.edition) === n; });
        var first = list[0].date, last = list[list.length - 1].date;
        var range = first === last ? cnDate(first) : shortDate(first) + '–' + shortDate(last);
        var active = n === current ? ' aria-current="true"' : '';
        var label = '第 ' + String(numbers.indexOf(n) + 1).padStart(3, '0') + ' 期 · ' + range;
        return '<a href="zhoubao.html?e=' + n + '"' + active + '>' + label + '</a>';
      }).join('');
    }
  }

  var columnLink = document.getElementById('np-column');
  if (columnLink) columnLink.setAttribute('href', 'column.html?s=' + encodeURIComponent(SERIES));
  var printBtn = document.getElementById('np-print');
  if (printBtn) { printBtn.addEventListener('click', function () { window.print(); }); }

  render();
})();
