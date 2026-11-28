/* 文章页：读 posts/<slug>.md，运行时渲染 */
(function () {
  'use strict';

  var els = {
    article: document.getElementById('article'),
    kicker: document.getElementById('article-kicker'),
    title: document.getElementById('article-title'),
    date: document.getElementById('article-date'),
    reading: document.getElementById('article-reading'),
    series: document.getElementById('article-series'),
    seriesDot: document.getElementById('article-series-dot'),
    tags: document.getElementById('article-tags'),
    tagsDot: document.getElementById('article-tags-dot'),
    body: document.getElementById('article-body'),
    layout: document.getElementById('article-layout'),
    toc: document.getElementById('toc'),
    tocLines: document.getElementById('toc-lines'),
    loading: document.getElementById('loading'),
    error: document.getElementById('error')
  };

  function fail(message) {
    if (message) console.error(message);
    els.loading.hidden = true;
    els.article.hidden = true;
    els.error.hidden = false;
  }

  function parseValue(value) {
    var v = String(value).trim();
    if (!v) return '';
    if (v.charAt(0) === '"' && v.charAt(v.length - 1) === '"') {
      try { return JSON.parse(v); } catch (error) { return v.slice(1, -1); }
    }
    if (v.charAt(0) === "'" && v.charAt(v.length - 1) === "'") {
      return v.slice(1, -1).replace(/''/g, "'");
    }
    if (v.charAt(0) === '[' && v.charAt(v.length - 1) === ']') {
      var inner = v.slice(1, -1).trim();
      if (!inner) return [];
      return inner.split(',').map(function (item) { return parseValue(item); }).filter(function (item) {
        return item !== '';
      });
    }
    return v;
  }

  function parseFrontmatter(raw) {
    var text = String(raw).replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
    if (text.slice(0, 3) !== '---') return { data: {}, body: text };
    var end = text.indexOf('\n---', 3);
    if (end === -1) return { data: {}, body: text };
    var yaml = text.slice(3, end).trim();
    var body = text.slice(end + 4).replace(/^\n+/, '');
    var data = {};
    yaml.split('\n').forEach(function (line) {
      var match = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
      if (!match) return;
      data[match[1]] = parseValue(match[2]);
    });
    return { data: data, body: body };
  }

  function asTags(value) {
    if (Array.isArray(value)) return value.map(String).filter(Boolean);
    if (typeof value === 'string' && value.trim()) {
      return value.split(',').map(function (item) { return item.trim(); }).filter(Boolean);
    }
    return [];
  }

  function readingTime(text) {
    var chinese = (text.match(/[\u4e00-\u9fa5]/g) || []).length;
    var words = (text.match(/[A-Za-z0-9]+/g) || []).length;
    var minutes = Math.max(1, Math.round((chinese + words * 1.5) / 350));
    return '约 ' + minutes + ' 分钟';
  }

  function setMeta(selector, attrs) {
    var node = document.head.querySelector(selector);
    if (!node) {
      node = document.createElement('meta');
      if (selector.indexOf('property=') !== -1) {
        node.setAttribute('property', selector.match(/property="([^"]+)"/)[1]);
      } else {
        node.setAttribute('name', selector.match(/name="([^"]+)"/)[1]);
      }
      document.head.appendChild(node);
    }
    Object.keys(attrs).forEach(function (key) {
      node.setAttribute(key, attrs[key]);
    });
  }

  function buildToc() {
    var headings = Array.prototype.slice.call(els.body.querySelectorAll('h2, h3'));
    els.tocLines.innerHTML = '';
    if (!headings.length) {
      els.layout.classList.add('no-toc');
      els.toc.hidden = true;
      return;
    }
    els.layout.classList.remove('no-toc');
    els.toc.hidden = false;
    var items = [];
    headings.forEach(function (heading, index) {
      if (!heading.id) heading.id = 'section-' + (index + 1);
      var label = heading.textContent.replace(/\s+/g, ' ').trim();
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'toc-line toc-' + heading.tagName.toLowerCase();
      button.title = label;
      button.setAttribute('aria-label', '跳到：' + label);
      var mark = document.createElement('span');
      mark.className = 'toc-mark';
      button.appendChild(mark);
      button.addEventListener('click', function () {
        heading.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, '', '#' + heading.id);
        }
      });
      els.tocLines.appendChild(button);
      items.push({ heading: heading, button: button });
    });
    var ticking = false;
    function updateActive() {
      var threshold = window.scrollY + 140;
      var active = -1;
      items.forEach(function (item, index) {
        var top = item.heading.getBoundingClientRect().top + window.scrollY;
        if (top <= threshold) active = index;
      });
      items.forEach(function (item, index) {
        item.button.classList.toggle('is-active', index === active);
      });
    }
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        ticking = false;
        updateActive();
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateActive);
    updateActive();
  }

  function render(title, date, tags, summary, markdown, series) {
    var html;
    if (window.marked) {
      html = window.marked.parse(markdown, { gfm: true, breaks: false });
    } else {
      html = markdown.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\n/g, '<br>');
    }
    if (window.DOMPurify) {
      html = window.DOMPurify.sanitize(html, { USE_PROFILES: { html: true } });
    }
    els.body.innerHTML = html;

    Array.prototype.forEach.call(els.body.querySelectorAll('a'), function (link) {
      var href = link.getAttribute('href') || '';
      if (/^https?:\/\//i.test(href)) {
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener noreferrer');
      }
    });
    Array.prototype.forEach.call(els.body.querySelectorAll('img'), function (img) {
      img.setAttribute('loading', 'lazy');
      img.setAttribute('decoding', 'async');
    });
    Array.prototype.forEach.call(els.body.querySelectorAll('table'), function (table) {
      var wrap = document.createElement('div');
      wrap.className = 'table-wrap';
      table.parentNode.insertBefore(wrap, table);
      wrap.appendChild(table);
    });

    els.title.textContent = title;
    els.kicker.textContent = '文章' + (date ? ' / ' + date.slice(0, 4) : '');
    if (date) {
      els.date.textContent = date;
      els.date.setAttribute('datetime', date);
    } else {
      els.date.textContent = '未标日期';
    }
    els.reading.textContent = readingTime(markdown);
    var seriesText = String(series || '').trim();
    els.series.textContent = seriesText ? '系列 · ' + seriesText : '';
    els.series.hidden = !seriesText;
    els.seriesDot.hidden = !seriesText;
    els.tags.innerHTML = '';
    tags.forEach(function (tag) {
      var span = document.createElement('span');
      span.className = 'tag';
      span.textContent = tag;
      els.tags.appendChild(span);
    });
    els.tagsDot.hidden = tags.length === 0;

    document.title = title + ' | 戈壁滩';
    var description = summary || markdown.replace(/[#>*_\-\[\]()]/g, '').replace(/\s+/g, ' ').trim().slice(0, 120);
    setMeta('meta[name="description"]', { content: description });
    setMeta('meta[property="og:title"]', { content: title + ' | 戈壁滩' });
    setMeta('meta[property="og:description"]', { content: description });
    setMeta('meta[property="og:url"]', { content: window.location.origin + window.location.pathname + '?p=' + encodeURIComponent(slug) });
    setMeta('meta[property="og:type"]', { content: 'article' });

    var canonical = document.head.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = window.location.origin + window.location.pathname + '?p=' + encodeURIComponent(slug);

    els.loading.hidden = true;
    els.article.hidden = false;
    buildToc();
  }

  var slug = new URLSearchParams(window.location.search).get('p');
  slug = slug ? slug.trim() : '';

  if (!slug || /[\/\\]/.test(slug) || slug.indexOf('..') !== -1) {
    fail('缺少或非法的文章参数');
    return;
  }

  var indexPromise = fetch('posts.json', { cache: 'no-store' })
    .then(function (response) { return response.ok ? response.json() : []; })
    .then(function (data) { return Array.isArray(data) ? data : []; })
    .catch(function () { return []; });

  var markdownPromise = fetch('posts/' + encodeURIComponent(slug) + '.md', { cache: 'no-store' })
    .then(function (response) {
      if (!response.ok) throw new Error('HTTP ' + response.status);
      return response.text();
    });

  Promise.all([indexPromise, markdownPromise])
    .then(function (results) {
      var index = results[0];
      var raw = results[1];
      var parsed = parseFrontmatter(raw);
      var entry = index.filter(function (item) { return item && item.slug === slug; })[0] || {};
      var data = parsed.data;

      var title = String(data.title || entry.title || slug);
      var date = String(data.date || entry.date || '');
      var tags = asTags(data.tags || entry.tags);
      var series = String(data.series || entry.series || '');
      var summary = String(data.summary || entry.summary || '');
      render(title, date, tags, summary, parsed.body, series);
    })
    .catch(function (error) {
      fail(error);
    });
})();
