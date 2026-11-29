/* 戈壁滩 — 写作页
   草稿存 IndexedDB，发布走 GitHub Contents API */
(function () {
  'use strict';

  var API = 'https://api.github.com/repos/BAEprial/baeprial.github.io';
  var TOKEN_KEY = 'writer:github-token';
  var PASSWORD_KEY = 'writer:local-password';
  var LAST_KEY = 'writer:last';
  var DB_NAME = 'gobiblog-writer';
  var STORE = 'drafts';
  var LS_DRAFTS = 'writer:drafts';

  var els = {
    editor: document.getElementById('editor'),
    saveState: document.getElementById('save-state'),
    btnSave: document.getElementById('btn-save'),
    btnNew: document.getElementById('btn-new'),
    btnDrafts: document.getElementById('btn-drafts'),
    btnMode: document.getElementById('btn-mode'),
    btnPreview: document.getElementById('btn-preview'),
    btnPublish: document.getElementById('btn-publish'),
    docTitle: document.getElementById('doc-title'),
    docDate: document.getElementById('doc-date'),
    docTags: document.getElementById('doc-tags'),
    docWarnings: document.getElementById('doc-warnings'),
    docSeries: document.getElementById('doc-series'),
    docSummary: document.getElementById('doc-summary'),
    docSlug: document.getElementById('doc-slug'),
    wordCount: document.getElementById('word-count'),
    modeLabel: document.getElementById('mode-label'),
    draftList: document.getElementById('draft-list'),
    previewDialog: document.getElementById('preview-dialog'),
    previewTitle: document.getElementById('preview-title'),
    previewDate: document.getElementById('preview-date'),
    previewTags: document.getElementById('preview-tags'),
    previewTagSep: document.getElementById('preview-tag-sep'),
    previewBody: document.getElementById('preview-body'),
    publishDialog: document.getElementById('publish-dialog'),
    pubTitle: document.getElementById('pub-title'),
    pubSlug: document.getElementById('pub-slug'),
    pubTokenState: document.getElementById('pub-token-state'),
    pubError: document.getElementById('pub-error'),
    pubProgress: document.getElementById('pub-progress'),
    pubResult: document.getElementById('pub-result'),
    pubSubmit: document.getElementById('pub-submit'),
    pubClear: document.getElementById('pub-clear'),
    gate: document.getElementById('writer-gate'),
    gateLead: document.getElementById('gate-lead'),
    gatePasswordField: document.getElementById('gate-password-field'),
    gatePassword: document.getElementById('gate-password'),
    gateAdvanced: document.getElementById('gate-advanced'),
    gatePublishKey: document.getElementById('gate-publish-key'),
    gateError: document.getElementById('gate-error'),
    gateUnlock: document.getElementById('gate-unlock'),
    writerApp: document.querySelector('.writer-app'),
    toast: document.getElementById('toast')
  };

  var editor = null;
  var current = null;
  var applying = false;
  var saveTimer = null;
  var saveQueue = Promise.resolve();
  var dirty = false;
  var storageMode = 'idb';
  var dbPromise = null;
  var toastTimer = null;
  var publishing = false;
  var historyStack = [];
  var historyIndex = -1;
  var historyTimer = null;
  var historyButtons = [];
  var restoringHistory = false;

  /* ---------- 小工具 ---------- */

  function pad(value) {
    return value < 10 ? '0' + value : String(value);
  }

  function todayISO() {
    var date = new Date();
    return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate());
  }

  function clock(timestamp) {
    var date = new Date(timestamp);
    return pad(date.getHours()) + ':' + pad(date.getMinutes());
  }

  function shortTime(timestamp) {
    var date = new Date(timestamp);
    var now = new Date();
    if (date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth() && date.getDate() === now.getDate()) {
      return clock(timestamp);
    }
    return pad(date.getMonth() + 1) + '-' + pad(date.getDate());
  }

  function uid() {
    if (window.crypto && typeof window.crypto.randomUUID === 'function') {
      return window.crypto.randomUUID();
    }
    return 'd-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
  }

  function escapeHtml(value) {
    return String(value === null || value === undefined ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function setSaveState(text) {
    els.saveState.textContent = text;
  }

  function toast(message, type) {
    els.toast.textContent = message;
    els.toast.className = 'toast show' + (type === 'error' ? ' error' : '');
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      els.toast.className = 'toast';
    }, type === 'error' ? 4200 : 2400);
  }

  function downloadText(filename, text, mime) {
    var safeName = String(filename).replace(/[\\/:*?"<>|]/g, '-');
    var blob = new Blob([text], { type: mime });
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.href = url;
    link.download = safeName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  }

  /* ---------- 草稿存储 ---------- */

  function openDB() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise(function (resolve, reject) {
      if (!window.indexedDB) {
        reject(new Error('浏览器不支持 IndexedDB'));
        return;
      }
      var request = window.indexedDB.open(DB_NAME, 1);
      request.onupgradeneeded = function () {
        var db = request.result;
        if (!db.objectStoreNames.contains(STORE)) {
          db.createObjectStore(STORE, { keyPath: 'id' });
        }
      };
      request.onsuccess = function () { resolve(request.result); };
      request.onerror = function () { reject(request.error || new Error('IndexedDB 打开失败')); };
    });
    return dbPromise;
  }

  function idbAll() {
    return openDB().then(function (db) {
      return new Promise(function (resolve, reject) {
        var transaction = db.transaction(STORE, 'readonly');
        var request = transaction.objectStore(STORE).getAll();
        request.onsuccess = function () { resolve(request.result || []); };
        request.onerror = function () { reject(request.error); };
      });
    });
  }

  function idbPut(draft) {
    return openDB().then(function (db) {
      return new Promise(function (resolve, reject) {
        var transaction = db.transaction(STORE, 'readwrite');
        transaction.objectStore(STORE).put(draft);
        transaction.oncomplete = function () { resolve(draft); };
        transaction.onerror = function () { reject(transaction.error); };
        transaction.onabort = function () { reject(transaction.error); };
      });
    });
  }

  function idbDelete(id) {
    return openDB().then(function (db) {
      return new Promise(function (resolve, reject) {
        var transaction = db.transaction(STORE, 'readwrite');
        transaction.objectStore(STORE).delete(id);
        transaction.oncomplete = function () { resolve(); };
        transaction.onerror = function () { reject(transaction.error); };
        transaction.onabort = function () { reject(transaction.error); };
      });
    });
  }

  function lsAll() {
    try {
      var raw = window.localStorage.getItem(LS_DRAFTS);
      var list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch (error) {
      return [];
    }
  }

  function lsPut(draft) {
    var list = lsAll();
    var found = -1;
    for (var i = 0; i < list.length; i++) {
      if (list[i] && list[i].id === draft.id) { found = i; break; }
    }
    if (found >= 0) list[found] = draft;
    else list.push(draft);
    window.localStorage.setItem(LS_DRAFTS, JSON.stringify(list));
    return draft;
  }

  function lsDelete(id) {
    var list = lsAll().filter(function (draft) { return draft && draft.id !== id; });
    window.localStorage.setItem(LS_DRAFTS, JSON.stringify(list));
  }

  function storeAll() {
    if (storageMode === 'idb') {
      return idbAll().catch(function () {
        storageMode = 'local';
        return lsAll();
      });
    }
    return Promise.resolve(lsAll());
  }

  function storePut(draft) {
    if (storageMode === 'idb') {
      return idbPut(draft).catch(function () {
        storageMode = 'local';
        return lsPut(draft);
      });
    }
    return Promise.resolve(lsPut(draft));
  }

  function storeDelete(id) {
    if (storageMode === 'idb') {
      return idbDelete(id).catch(function () {
        storageMode = 'local';
        lsDelete(id);
      });
    }
    return Promise.resolve(lsDelete(id));
  }

  function sortDrafts(list) {
    return list.slice().sort(function (a, b) {
      return ((b && b.updatedAt) || 0) - ((a && a.updatedAt) || 0);
    });
  }

  function newDraft() {
    return {
      id: uid(),
      title: '',
      date: todayISO(),
      warnings: '无警示',
      tags: '',
      series: '',
      summary: '',
      slug: '',
      markdown: '',
      updatedAt: Date.now()
    };
  }

  function splitTags(value) {
    return String(value === null || value === undefined ? '' : value)
      .split(/[,，]/)
      .map(function (tag) { return tag.trim(); })
      .filter(Boolean);
  }

  function normalizeSlug(value) {
    return String(value === null || value === undefined ? '' : value)
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .replace(/-{2,}/g, '-');
  }

  function ensureSlug() {
    if (!current) return '';
    var slug = normalizeSlug(els.docSlug.value || current.slug);
    if (!slug) {
      var titleSlug = normalizeSlug(els.docTitle.value).slice(0, 60).replace(/-+$/g, '');
      var datePart = (els.docDate.value || todayISO()).replace(/-/g, '');
      slug = titleSlug || ('post-' + datePart + '-' + Math.random().toString(36).slice(2, 6));
    }
    els.docSlug.value = slug;
    current.slug = slug;
    return slug;
  }

  /* ---------- 撤销 / 重做（文档快照） ---------- */

  function makeHistoryButton(kind) {
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'history-btn';
    button.textContent = kind === 'undo' ? '↶' : '↷';
    button.title = kind === 'undo' ? '撤销 (Ctrl+Z)' : '重做 (Ctrl+Shift+Z)';
    button.setAttribute('aria-label', button.title);
    button.disabled = true;
    button.addEventListener('click', function (event) {
      event.preventDefault();
      event.stopPropagation();
      if (kind === 'undo') undoHistory(); else redoHistory();
    });
    historyButtons.push(button);
    return button;
  }

  function pushHistory() {
    if (!editor || applying || restoringHistory) return;
    var markdown = editor.getMarkdown();
    if (!historyStack.length) {
      historyStack.push(markdown);
      historyIndex = 0;
      updateHistoryButtons();
      return;
    }
    if (markdown === historyStack[historyIndex]) return;
    historyStack = historyStack.slice(0, historyIndex + 1);
    historyStack.push(markdown);
    if (historyStack.length > 80) historyStack.shift();
    historyIndex = historyStack.length - 1;
    updateHistoryButtons();
  }

  function scheduleHistory() {
    if (historyTimer) window.clearTimeout(historyTimer);
    historyTimer = window.setTimeout(pushHistory, 400);
  }

  function resetHistory(markdown) {
    historyStack = [markdown || ''];
    historyIndex = 0;
    updateHistoryButtons();
  }

  function updateHistoryButtons() {
    for (var i = 0; i < historyButtons.length; i++) {
      var button = historyButtons[i];
      var isUndo = i === 0;
      button.disabled = isUndo ? historyIndex <= 0 : historyIndex >= historyStack.length - 1;
    }
  }

  function restoreHistoryStep() {
    if (!editor || historyIndex < 0 || !historyStack.length) return;
    restoringHistory = true;
    editor.setMarkdown(historyStack[historyIndex], false);
    dirty = true;
    setSaveState('未保存');
    updateHistoryButtons();
    window.setTimeout(function () { restoringHistory = false; }, 60);
  }

  function undoHistory() {
    pushHistory();
    if (historyIndex <= 0) return;
    historyIndex -= 1;
    restoreHistoryStep();
  }

  function redoHistory() {
    if (historyIndex >= historyStack.length - 1) return;
    historyIndex += 1;
    restoreHistoryStep();
  }

  /* ---------- 编辑器 ---------- */

  function initEditor() {
    if (!window.toastui || !window.toastui.Editor) {
      els.editor.innerHTML = '<div class="editor-fail">编辑器加载失败。请确认 assets/vendor 下的 Toast UI 文件存在，并通过本地服务器打开。</div>';
      return false;
    }
    try {
      editor = new window.toastui.Editor({
        el: els.editor,
        height: '100%',
        initialEditType: 'wysiwyg',
        previewStyle: 'vertical',
        language: 'zh-CN',
        hideModeSwitch: true,
        usageStatistics: false,
        autofocus: false,
        toolbarItems: []
      });
      window.__gobiEditor = editor;
    } catch (error) {
      els.editor.innerHTML = '<div class="editor-fail">编辑器启动失败：' + escapeHtml(error.message) + '</div>';
      return false;
    }
    editor.on('change', function () {
      markDirty();
      scheduleHistory();
    });
    editor.on('changeMode', function () {
      var isMd = editor.isMarkdownMode();
      els.modeLabel.textContent = isMd ? 'Markdown' : '所见即所得';
      els.btnMode.textContent = isMd ? '所见即所得' : '源码';
    });
    bindToolbar();
    return true;
  }

  function bindToolbar() {
    var bar = document.getElementById('format-toolbar');
    if (!bar) return;
    var undoButton = bar.querySelector('[data-cmd="undo"]');
    var redoButton = bar.querySelector('[data-cmd="redo"]');
    historyButtons = [undoButton, redoButton].filter(Boolean);
    updateHistoryButtons();

    bar.addEventListener('click', function (event) {
      var button = event.target.closest('[data-cmd]');
      if (!button) return;
      event.preventDefault();
      var cmd = button.getAttribute('data-cmd');
      if (cmd === 'undo') { undoHistory(); return; }
      if (cmd === 'redo') { redoHistory(); return; }
      if (!editor) return;

      if (cmd === 'heading') {
        editor.exec('heading', { level: Number(button.getAttribute('data-level')) || 1 });
      } else if (cmd === 'link') {
        var url = window.prompt('链接地址', 'https://');
        if (!url) return;
        var text = window.prompt('链接文字', url);
        if (text === null) text = url;
        editor.exec('addLink', { linkUrl: url, linkText: text });
      } else if (cmd === 'image') {
        var imageUrl = window.prompt('图片地址', 'https://');
        if (!imageUrl) return;
        editor.exec('addImage', { imageUrl: imageUrl });
      } else if (cmd === 'table') {
        editor.exec('addTable', { rowCount: 3, columnCount: 3 });
      } else {
        editor.exec(cmd);
      }
      editor.focus();
    });
  }

  function applyDraft() {
    if (!current) return;
    applying = true;
    els.docTitle.value = current.title || '';
    els.docDate.value = current.date || todayISO();
    TagInputs.set('warnings', splitTags(current.warnings));
    TagInputs.set('tags', splitTags(current.tags));
    els.docSeries.value = current.series || '';
    els.docSummary.value = current.summary || '';
    els.docSlug.value = current.slug || '';
    if (editor) {
      editor.setMarkdown(current.markdown || '', false);
      resetHistory(current.markdown || '');
    }
    if (!els.docDate.value) els.docDate.value = todayISO();
    dirty = false;
    try { window.localStorage.setItem(LAST_KEY, current.id); } catch (error) {}
    setSaveState(current.updatedAt ? '已存 ' + clock(current.updatedAt) : '新稿');
    updateWordCount();
    window.setTimeout(function () { applying = false; }, 30);
  }

  function collectDraft() {
    return {
      id: current.id,
      title: els.docTitle.value.trim(),
      date: els.docDate.value || todayISO(),
      warnings: TagInputs.get('warnings').join(', '),
      tags: TagInputs.get('tags').join(', '),
      series: els.docSeries.value.trim(),
      summary: els.docSummary.value.trim(),
      slug: normalizeSlug(els.docSlug.value),
      markdown: editor ? editor.getMarkdown() : (current.markdown || ''),
      updatedAt: Date.now()
    };
  }

  function syncFields() {
    if (!current) return;
    current.title = els.docTitle.value;
    current.date = els.docDate.value;
    current.warnings = TagInputs.get('warnings').join(', ');
    current.tags = TagInputs.get('tags').join(', ');
    current.series = els.docSeries.value;
    current.summary = els.docSummary.value;
    current.slug = els.docSlug.value.trim();
  }

  function updateWordCount() {
    var markdown = editor ? editor.getMarkdown() : (current ? current.markdown : '');
    var count = String(markdown || '').replace(/[\s#>*_~\-\[\]()!]/g, '').length;
    els.wordCount.textContent = count + ' 字';
  }

  function markDirty() {
    if (applying || !current) return;
    syncFields();
    dirty = true;
    setSaveState('编辑中…');
    updateWordCount();
    if (saveTimer) window.clearTimeout(saveTimer);
    saveTimer = window.setTimeout(function () {
      saveTimer = null;
      saveNow();
    }, 900);
  }

  function saveNow() {
    if (!current || !editor) return Promise.resolve(current);
    if (saveTimer) {
      window.clearTimeout(saveTimer);
      saveTimer = null;
    }
    var snapshot = collectDraft();
    saveQueue = saveQueue.then(function () {
      return storePut(snapshot);
    }).then(function () {
      current.updatedAt = snapshot.updatedAt;
      var latestMarkdown = editor ? editor.getMarkdown() : '';
      if (latestMarkdown === snapshot.markdown && els.docTitle.value.trim() === snapshot.title) {
        dirty = false;
      }
      setSaveState('已存 ' + clock(snapshot.updatedAt));
      return refreshDraftList();
    }).catch(function (error) {
      setSaveState('存稿失败');
      toast('存稿失败：' + (error && error.message ? error.message : '未知错误'), 'error');
    });
    return saveQueue;
  }

  function renderDraftList(list) {
    var sorted = sortDrafts(list || []);
    els.draftList.innerHTML = '';
    if (!sorted.length) {
      var empty = document.createElement('li');
      empty.className = 'drafts-empty';
      empty.textContent = '还没有草稿';
      els.draftList.appendChild(empty);
      return;
    }
    sorted.forEach(function (draft) {
      var item = document.createElement('li');
      item.className = 'draft-item' + (current && current.id === draft.id ? ' active' : '');
      item.setAttribute('data-id', draft.id);
      item.setAttribute('role', 'button');
      item.tabIndex = 0;

      var title = document.createElement('span');
      title.className = 'draft-title';
      title.textContent = draft.title || '无标题';

      var meta = document.createElement('span');
      meta.className = 'draft-meta';
      meta.textContent = (draft.date || '未标日期') + ' · ' + shortTime(draft.updatedAt || Date.now());

      var del = document.createElement('button');
      del.type = 'button';
      del.className = 'draft-del';
      del.setAttribute('data-del', draft.id);
      del.setAttribute('aria-label', '删除草稿');
      del.textContent = '×';

      item.appendChild(title);
      item.appendChild(meta);
      item.appendChild(del);
      els.draftList.appendChild(item);
    });
  }

  function refreshDraftList() {
    return storeAll().then(renderDraftList).catch(function () {
      renderDraftList([]);
    });
  }

  function loadInitial() {
    storeAll().then(function (list) {
      var sorted = sortDrafts(list);
      var lastId = '';
      try { lastId = window.localStorage.getItem(LAST_KEY) || ''; } catch (error) {}
      var draft = null;
      if (lastId) {
        draft = sorted.filter(function (item) { return item && item.id === lastId; })[0] || null;
      }
      if (!draft) draft = sorted[0] || null;
      if (!draft) {
        current = newDraft();
        applyDraft();
        return saveNow().then(function () { return refreshDraftList(); });
      }
      current = draft;
      applyDraft();
      renderDraftList(sorted);
    }).catch(function (error) {
      current = newDraft();
      applyDraft();
      toast('读取草稿失败：' + (error && error.message ? error.message : '未知错误'), 'error');
    });
  }

  function createNewDraft() {
    saveNow().then(function () {
      current = newDraft();
      applyDraft();
      dirty = true;
      return saveNow();
    }).then(function () {
      return refreshDraftList();
    }).then(function () {
      els.docTitle.focus();
    }).catch(function (error) {
      toast('新建草稿失败：' + (error && error.message ? error.message : '未知错误'), 'error');
    });
  }

  function switchDraft(id) {
    if (!current || id === current.id) return;
    saveNow().then(function () {
      return storeAll();
    }).then(function (list) {
      var draft = (list || []).filter(function (item) { return item && item.id === id; })[0];
      if (!draft) return;
      current = draft;
      applyDraft();
      renderDraftList(list);
    });
  }

  function deleteDraft(id) {
    if (!window.confirm('删除这篇草稿？删除后无法恢复。')) return;
    saveNow().then(function () {
      return storeDelete(id);
    }).then(function () {
      return storeAll();
    }).then(function (list) {
      var sorted = sortDrafts(list);
      if (current && current.id === id) {
        if (sorted.length) {
          current = sorted[0];
          applyDraft();
          renderDraftList(sorted);
        } else {
          current = newDraft();
          applyDraft();
          return saveNow().then(function () { return refreshDraftList(); });
        }
      } else {
        renderDraftList(sorted);
      }
    }).catch(function (error) {
      toast('删除草稿失败：' + (error && error.message ? error.message : '未知错误'), 'error');
    });
  }

  /* ---------- 预览 ---------- */

  function renderMarkdown(markdown) {
    var source = String(markdown === null || markdown === undefined ? '' : markdown);
    var html;
    if (window.marked) {
      try {
        html = window.marked.parse(source, { gfm: true, breaks: false });
      } catch (error) {
        html = escapeHtml(source).replace(/\n/g, '<br>');
      }
    } else {
      html = escapeHtml(source).replace(/\n/g, '<br>');
    }
    if (window.DOMPurify) {
      html = window.DOMPurify.sanitize(html, { USE_PROFILES: { html: true } });
    }
    return html;
  }

  function decorateContent(root) {
    Array.prototype.forEach.call(root.querySelectorAll('a'), function (link) {
      if (/^https?:\/\//i.test(link.getAttribute('href') || '')) {
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener noreferrer');
      }
    });
    Array.prototype.forEach.call(root.querySelectorAll('img'), function (image) {
      image.setAttribute('loading', 'lazy');
      image.setAttribute('decoding', 'async');
    });
    Array.prototype.forEach.call(root.querySelectorAll('table'), function (table) {
      if (table.parentNode && table.parentNode.classList && table.parentNode.classList.contains('table-wrap')) return;
      var wrap = document.createElement('div');
      wrap.className = 'table-wrap';
      table.parentNode.insertBefore(wrap, table);
      wrap.appendChild(table);
    });
  }

  function openPreview() {
    var draft = collectDraft();
    els.previewTitle.textContent = draft.title || '无标题';
    if (draft.date) {
      els.previewDate.textContent = draft.date;
      els.previewDate.setAttribute('datetime', draft.date);
    } else {
      els.previewDate.textContent = '未标日期';
      els.previewDate.removeAttribute('datetime');
    }
    els.previewTags.innerHTML = '';
    var previewTags = splitTags(draft.tags);
    var previewWarnings = splitTags(draft.warnings);
    els.previewTagSep.hidden = previewTags.length === 0 && previewWarnings.length === 0;
    previewWarnings.forEach(function (warning) {
      var warningNode = document.createElement('span');
      warningNode.className = 'tag tag-warning';
      warningNode.textContent = '△ ' + warning;
      els.previewTags.appendChild(warningNode);
    });
    previewTags.forEach(function (tag) {
      var span = document.createElement('span');
      span.className = 'tag';
      span.textContent = tag;
      els.previewTags.appendChild(span);
    });
    els.previewBody.innerHTML = renderMarkdown(draft.markdown);
    decorateContent(els.previewBody);
    openDialog(els.previewDialog);
  }

  /* ---------- 导出 ---------- */

  function yamlScalar(value) {
    var text = String(value === null || value === undefined ? '' : value);
    if (!text) return '""';
    if (/^\s|\s$/.test(text) || /[:#\[\]{}&*!|>'"%@,]/.test(text) || /^(true|false|null|~|-?\d+(\.\d+)?)$/i.test(text)) {
      return JSON.stringify(text);
    }
    return text;
  }

  function composeMarkdown(draft) {
    var lines = ['---', 'title: ' + yamlScalar(draft.title), 'date: ' + yamlScalar(draft.date)];
    var series = String(draft.series || '').trim();
    if (series) {
      lines.push('series: ' + yamlScalar(series));
    }
    var warnings = splitTags(draft.warnings);
    if (warnings.length) {
      lines.push('warnings: [' + warnings.map(yamlScalar).join(', ') + ']');
    }
    var tags = splitTags(draft.tags);
    if (tags.length) {
      lines.push('tags: [' + tags.map(yamlScalar).join(', ') + ']');
    }
    if (draft.summary) {
      lines.push('summary: ' + yamlScalar(draft.summary));
    }
    lines.push('---', '', String(draft.markdown || '').replace(/\s+$/, ''));
    return lines.join('\n') + '\n';
  }

  function getSiteCSS() {
    return fetch('assets/css/site.css', { cache: 'no-store' }).then(function (response) {
      return response.ok ? response.text() : '';
    }).catch(function () {
      return '';
    });
  }

  function buildExportHTML(draft, css) {
    var warnings = splitTags(draft.warnings).map(function (warning) {
      return '<span class="tag tag-warning">△ ' + escapeHtml(warning) + '</span>';
    }).join('');
    var tags = splitTags(draft.tags).map(function (tag) {
      return '<span class="tag">' + escapeHtml(tag) + '</span>';
    }).join('');
    var date = draft.date
      ? '<time datetime="' + escapeHtml(draft.date) + '">' + escapeHtml(draft.date) + '</time>'
      : '<span>未标日期</span>';
    var meta = date;
    if (warnings || tags) {
      meta += '<span class="dot" aria-hidden="true">/</span><span class="article-tags">' + warnings + tags + '</span>';
    }
    var style = css || 'body{max-width:42rem;margin:0 auto;padding:3rem 1.5rem;font-family:serif;line-height:1.9;color:#181818;background:#EDEDED}';
    return '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>' +
      escapeHtml(draft.title || '未命名') +
      '</title><style>' + style + '</style><style>@media print{@page{margin:18mm 16mm}body{background:#fff;padding:0}.article-main{padding:0}}</style></head><body class="export-page"><main class="article-main"><article class="article"><header class="article-head"><p class="article-kicker">文章</p><h1 class="article-title">' +
      escapeHtml(draft.title || '未命名') +
      '</h1><div class="article-meta">' + meta + '</div></header><div class="article-body">' +
      renderMarkdown(draft.markdown) +
      '</div></article></main></body></html>';
  }

  function filenameFor(draft) {
    return normalizeSlug(draft.slug) || normalizeSlug(draft.title) || 'draft';
  }

  function exportMarkdown() {
    var draft = collectDraft();
    downloadText(filenameFor(draft) + '.md', composeMarkdown(draft), 'text/markdown;charset=utf-8');
    toast('已导出 Markdown');
  }

  function exportHTML() {
    getSiteCSS().then(function (css) {
      var draft = collectDraft();
      downloadText(filenameFor(draft) + '.html', buildExportHTML(draft, css), 'text/html;charset=utf-8');
      toast('已导出 HTML');
    });
  }

  function exportPDF() {
    getSiteCSS().then(function (css) {
      var draft = collectDraft();
      var html = buildExportHTML(draft, css);
      var url = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
      var frame = document.createElement('iframe');
      frame.style.position = 'fixed';
      frame.style.left = '-10000px';
      frame.style.top = '0';
      frame.style.width = '794px';
      frame.style.height = '1123px';
      frame.style.opacity = '0';
      frame.style.pointerEvents = 'none';
      frame.style.border = '0';
      frame.src = url;
      frame.onload = function () {
        window.setTimeout(function () {
          try {
            frame.contentWindow.focus();
            frame.contentWindow.print();
          } catch (error) {
            toast('打印失败，请改用导出 HTML。', 'error');
          }
          window.setTimeout(function () {
            frame.remove();
            URL.revokeObjectURL(url);
          }, 1500);
        }, 250);
      };
      document.body.appendChild(frame);
    });
  }

  function fallbackCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand('copy');
      toast('已复制 Markdown');
    } catch (error) {
      toast('复制失败', 'error');
    }
    area.remove();
  }

  function copyMarkdown() {
    var text = composeMarkdown(collectDraft());
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        toast('已复制 Markdown');
      }).catch(function () {
        fallbackCopy(text);
      });
    } else {
      fallbackCopy(text);
    }
  }

  function handleExport(type) {
    if (type === 'md') exportMarkdown();
    else if (type === 'html') exportHTML();
    else if (type === 'pdf') exportPDF();
    else if (type === 'copy') copyMarkdown();
  }

  /* ---------- 发布 ---------- */

  function apiHeaders(token) {
    return {
      'Accept': 'application/vnd.github+json',
      'Authorization': 'Bearer ' + token,
      'X-GitHub-Api-Version': '2022-11-28',
      'Content-Type': 'application/json'
    };
  }

  function decodeBase64(value) {
    var binary = window.atob(String(value).replace(/\s/g, ''));
    var bytes = new Uint8Array(binary.length);
    for (var i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    if (window.TextDecoder) return new window.TextDecoder('utf-8').decode(bytes);
    return decodeURIComponent(escape(binary));
  }

  function encodeBase64(value) {
    var text = String(value);
    if (!window.TextEncoder) return window.btoa(unescape(encodeURIComponent(text)));
    var bytes = new window.TextEncoder().encode(text);
    var binary = '';
    var chunk = 0x8000;
    for (var i = 0; i < bytes.length; i += chunk) {
      binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return window.btoa(binary);
  }

  function apiError(status, raw) {
    var message = '';
    try { message = JSON.parse(raw).message || ''; } catch (error) {}
    if (status === 401) return '令牌无效或已过期（401）。';
    if (status === 403) return '令牌权限不足（403）。需要 Contents: Read and write。';
    if (status === 404) return '仓库或分支不存在（404）。';
    if (status === 409 || status === 422) return '提交冲突（' + status + '）：' + (message || '请稍后重试。');
    return 'GitHub 返回 ' + status + (message ? '：' + message : '。');
  }

  function apiGet(path, token) {
    return fetch(API + '/contents/' + path, {
      headers: apiHeaders(token),
      cache: 'no-store'
    }).then(function (response) {
      return response.text().then(function (raw) {
        if (response.status === 404) return null;
        if (!response.ok) throw new Error(apiError(response.status, raw));
        var data;
        try { data = JSON.parse(raw); } catch (error) { throw new Error('GitHub 返回了无法解析的内容。'); }
        if (!data || typeof data.content !== 'string') return null;
        return { sha: data.sha, text: decodeBase64(data.content) };
      });
    });
  }

  function putFile(path, text, message, sha, token) {
    var body = { message: message, content: encodeBase64(text), branch: 'main' };
    if (sha) body.sha = sha;
    return fetch(API + '/contents/' + path, {
      method: 'PUT',
      headers: apiHeaders(token),
      body: JSON.stringify(body)
    }).then(function (response) {
      return response.text().then(function (raw) {
        if (!response.ok) throw new Error(apiError(response.status, raw));
        var data = {};
        try { data = JSON.parse(raw); } catch (error) {}
        return {
          commitUrl: data.commit && data.commit.html_url,
          contentUrl: data.content && data.content.html_url
        };
      });
    });
  }

  function publishDraft(draft, token, progress) {
    var indexFile = null;
    var indexText = '';
    var mdResult = null;
    return apiGet('contents/posts.json?ref=main', token).then(function (file) {
      indexFile = file;
      indexText = file ? file.text : '';
      return apiGet('contents/posts/' + encodeURIComponent(draft.slug) + '.md?ref=main', token);
    }).then(function (file) {
      progress('写入 posts/' + draft.slug + '.md…');
      return putFile('posts/' + encodeURIComponent(draft.slug) + '.md', composeMarkdown(draft), '发布文章：' + draft.title, file ? file.sha : null, token);
    }).then(function (result) {
      mdResult = result;
      progress('更新 posts.json…');
      var list;
      try {
        list = indexText ? JSON.parse(indexText) : [];
      } catch (error) {
        throw new Error('现有 posts.json 不是合法 JSON，已停止更新索引。');
      }
      if (!Array.isArray(list)) throw new Error('现有 posts.json 不是数组，已停止更新索引。');
      var entry = {
        slug: draft.slug,
        title: draft.title,
        date: draft.date,
        summary: draft.summary,
        series: String(draft.series || '').trim(),
        warnings: splitTags(draft.warnings),
        tags: splitTags(draft.tags)
      };
      var found = -1;
      for (var i = 0; i < list.length; i++) {
        if (list[i] && list[i].slug === draft.slug) { found = i; break; }
      }
      if (found >= 0) {
        var old = list[found];
        for (var key in old) {
          if (Object.prototype.hasOwnProperty.call(old, key) && !(key in entry)) entry[key] = old[key];
        }
        list[found] = entry;
      } else {
        list.push(entry);
      }
      list.sort(function (a, b) {
        var dateA = String((a && a.date) || '');
        var dateB = String((b && b.date) || '');
        if (dateA !== dateB) return dateB.localeCompare(dateA);
        return String((a && a.title) || '').localeCompare(String((b && b.title) || ''));
      });
      var nextText = JSON.stringify(list, null, 2) + '\n';
      return putFile('posts.json', nextText, '更新文章索引：' + draft.title, indexFile ? indexFile.sha : null, token);
    }).then(function (result) {
      return {
        postUrl: 'https://baeprial.github.io/post.html?p=' + encodeURIComponent(draft.slug),
        commitUrl: (result && result.commitUrl) || (mdResult && mdResult.commitUrl) || 'https://github.com/BAEprial/baeprial.github.io/commits/main'
      };
    });
  }

  function showPubError(message) {
    els.pubError.hidden = false;
    els.pubError.textContent = message;
  }

  function setPublishing(busy, message) {
    publishing = busy;
    els.pubSubmit.disabled = busy;
    els.pubSubmit.textContent = busy ? '发布中…' : '发布';
    if (busy) {
      els.pubProgress.hidden = false;
      els.pubProgress.textContent = message || '处理中…';
    } else {
      els.pubProgress.hidden = true;
    }
  }

  function openPublish() {
    if (!current || !editor) return;
    var draft = collectDraft();
    if (!draft.title) {
      toast('先写个标题');
      els.docTitle.focus();
      return;
    }
    if (!draft.markdown.trim()) {
      toast('正文还是空的');
      editor.focus();
      return;
    }
    var slug = draft.slug || ensureSlug();
    var token = '';
    try { token = window.localStorage.getItem(TOKEN_KEY) || ''; } catch (error) {}
    els.pubTitle.textContent = draft.title;
    els.pubSlug.textContent = slug;
    els.pubTokenState.textContent = token ? '已存本机 · 自动带出' : '未设置';
    els.pubSubmit.disabled = !token;
    els.pubSubmit.textContent = token ? '确认发布' : '需配置发布密钥';
    els.pubError.hidden = true;
    els.pubError.textContent = '';
    els.pubProgress.hidden = true;
    els.pubResult.hidden = true;
    els.pubResult.innerHTML = '';
    publishing = false;
    openDialog(els.publishDialog);
    if (token) window.setTimeout(function () { els.pubSubmit.focus(); }, 30);
  }

  function submitPublish() {
    if (publishing) return;
    els.pubError.hidden = true;
    var token = '';
    try { token = window.localStorage.getItem(TOKEN_KEY) || ''; } catch (error) {}
    if (!token) {
      showPubError('本机还没有发布密钥，请在门禁的「发布设置」里配置一次。');
      closeDialog(els.publishDialog);
      showGate();
      return;
    }
    var slug = normalizeSlug(els.docSlug.value || current.slug);
    if (!slug) slug = ensureSlug();
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      showPubError('slug 只能用小写字母、数字和连字符。');
      return;
    }
    var draft = collectDraft();
    if (!draft.title) {
      showPubError('标题不能为空。');
      return;
    }
    if (!draft.markdown.trim()) {
      showPubError('正文不能为空。');
      return;
    }
    draft.slug = slug;
    els.docSlug.value = slug;
    current.slug = slug;
    els.pubSlug.textContent = slug;
    els.pubResult.hidden = true;
    setPublishing(true, '读取 posts.json…');
    publishDraft(draft, token, function (message) {
      els.pubProgress.textContent = message;
    }).then(function (result) {
      setPublishing(false, '');
      els.pubSubmit.disabled = true;
      els.pubSubmit.textContent = '已发布';
      els.pubResult.hidden = false;
      els.pubResult.innerHTML = '<p>发布完成。GitHub Pages 约 30–60 秒后更新。</p><p><a href="' +
        escapeHtml(result.postUrl) + '" target="_blank" rel="noopener">打开文章</a> · <a href="' +
        escapeHtml(result.commitUrl) + '" target="_blank" rel="noopener">查看提交</a></p>';
      toast('已发布');
      saveNow();
    }).catch(function (error) {
      setPublishing(false, '');
      showPubError(error && error.message ? error.message : String(error));
    });
  }

  /* ---------- 对话框 ---------- */

  function openDialog(dialog) {
    if (!dialog) return;
    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
  }

  function closeDialog(dialog) {
    if (!dialog) return;
    if (typeof dialog.close === 'function') {
      if (dialog.open) dialog.close();
    } else {
      dialog.removeAttribute('open');
    }
  }

  /* ---------- 门禁：本机密码 + 发布密钥 ---------- */

  function readLocal(key) {
    try { return window.localStorage.getItem(key) || ''; } catch (error) { return ''; }
  }

  function writeLocal(key, value) {
    try { window.localStorage.setItem(key, value); return true; } catch (error) { return false; }
  }

  function gateError(message) {
    els.gateError.hidden = false;
    els.gateError.textContent = message;
  }

  function showGate() {
    if (!els.gate) return;
    els.gate.hidden = false;
    if (els.writerApp) els.writerApp.hidden = true;
    els.gateError.hidden = true;
    els.gateError.textContent = '';

    var hasPassword = Boolean(readLocal(PASSWORD_KEY));
    var hasToken = Boolean(readLocal(TOKEN_KEY));

    if (els.gateLead) {
      els.gateLead.textContent = hasPassword
        ? '此页面仅限本站作者使用，请输入你设置的密码。'
        : '此页面仅限本站作者使用。首次使用请设置一个密码。';
    }
    if (els.gateUnlock) {
      els.gateUnlock.textContent = hasPassword ? '解锁写作' : '设置并进入';
    }
    if (els.gateAdvanced) {
      els.gateAdvanced.hidden = hasToken;
      els.gateAdvanced.open = !hasToken;
    }
    if (els.gatePassword) {
      els.gatePassword.value = '';
      window.setTimeout(function () { els.gatePassword.focus(); }, 30);
    }
  }

  function hideGate() {
    if (!els.gate) return;
    els.gate.hidden = true;
    if (els.writerApp) els.writerApp.hidden = false;
  }

  var appStarted = false;
  function startApp() {
    if (appStarted) return;
    appStarted = true;
    TagInputs.setup('tags', 'doc-tags', 'tag-chips-tags');
    TagInputs.setup('warnings', 'doc-warnings', 'tag-chips-warnings');
    if (!initEditor()) return;
    bindEvents();
    loadInitial();
  }

  function verifyPublishKey(key, done) {
    if (!window.fetch) { done(true); return; }
    els.gateUnlock.disabled = true;
    els.gateUnlock.textContent = '验证中…';
    window.fetch('https://api.github.com/user', {
      headers: { Authorization: 'Bearer ' + key, Accept: 'application/vnd.github+json' }
    }).then(function (response) {
      done(response.ok);
    }).catch(function () {
      done(false);
    }).then(function () {
      els.gateUnlock.disabled = false;
      els.gateUnlock.textContent = readLocal(PASSWORD_KEY) ? '解锁写作' : '设置并进入';
    });
  }

  function unlock() {
    var password = (els.gatePassword.value || '').trim();
    var savedPassword = readLocal(PASSWORD_KEY);
    var savedToken = readLocal(TOKEN_KEY);

    if (!password) {
      gateError('请输入密码。');
      els.gatePassword.focus();
      return;
    }
    if (savedPassword && password !== savedPassword) {
      gateError('密码不正确，请重试。');
      els.gatePassword.select();
      return;
    }

    var publishKey = '';
    if (!savedToken) {
      publishKey = (els.gatePublishKey.value || '').trim();
      if (!publishKey) {
        gateError('首次使用需要发布密钥，请展开「发布设置」填写。');
        els.gateAdvanced.hidden = false;
        els.gateAdvanced.open = true;
        els.gatePublishKey.focus();
        return;
      }
      verifyPublishKey(publishKey, function (valid) {
        if (!valid) {
          gateError('发布密钥无效或网络不通，请检查后重试。');
          return;
        }
        writeLocal(TOKEN_KEY, publishKey);
        finishUnlock(savedPassword, password);
      });
      return;
    }

    finishUnlock(savedPassword, password);
  }

  function finishUnlock(savedPassword, password) {
    if (!savedPassword && !writeLocal(PASSWORD_KEY, password)) {
      gateError('浏览器不允许保存密码，请检查隐私设置。');
      return;
    }
    els.gatePassword.value = '';
    if (els.gatePublishKey) els.gatePublishKey.value = '';
    hideGate();
    startApp();
    toast(savedPassword ? '已解锁写作' : '密码和发布密钥已记住，之后无需再输入');
  }

  els.gateUnlock.addEventListener('click', unlock);
  [els.gatePassword, els.gatePublishKey].forEach(function (input) {
    if (!input) return;
    input.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') {
        event.preventDefault();
        unlock();
      }
    });
  });

  /* ---------- 事件 ---------- */

  function toggleMode() {
    if (!editor) return;
    var next = editor.isMarkdownMode() ? 'wysiwyg' : 'markdown';
    editor.changeMode(next);
  }

  function bindEvents() {
    els.btnSave.addEventListener('click', function () {
      saveNow().then(function () { toast('已存到本机'); });
    });
    els.btnNew.addEventListener('click', createNewDraft);
    els.btnPreview.addEventListener('click', openPreview);
    els.btnPublish.addEventListener('click', openPublish);
    els.btnMode.addEventListener('click', toggleMode);
    els.btnDrafts.addEventListener('click', function () {
      document.body.classList.toggle('drafts-open');
    });

    [els.docTitle, els.docDate, els.docSeries, els.docSummary, els.docSlug].forEach(function (input) {
      input.addEventListener('input', markDirty);
      input.addEventListener('change', markDirty);
    });

    [els.docTags, els.docWarnings].forEach(function (input) {
      input.addEventListener('input', markDirty);
      input.addEventListener('tagchange', markDirty);
    });

    els.docSlug.addEventListener('blur', function () {
      var slug = normalizeSlug(els.docSlug.value);
      if (slug !== els.docSlug.value) els.docSlug.value = slug;
      if (current) current.slug = slug;
    });

    els.draftList.addEventListener('click', function (event) {
      var target = event.target;
      var del = target && target.closest ? target.closest('[data-del]') : null;
      if (del) {
        event.stopPropagation();
        deleteDraft(del.getAttribute('data-del'));
        return;
      }
      var item = target && target.closest ? target.closest('.draft-item') : null;
      if (item) switchDraft(item.getAttribute('data-id'));
    });

    els.draftList.addEventListener('keydown', function (event) {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      var item = event.target && event.target.closest ? event.target.closest('.draft-item') : null;
      if (!item) return;
      event.preventDefault();
      switchDraft(item.getAttribute('data-id'));
    });

    Array.prototype.forEach.call(document.querySelectorAll('[data-close-drafts]'), function (button) {
      button.addEventListener('click', function () {
        document.body.classList.remove('drafts-open');
      });
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-close]'), function (button) {
      button.addEventListener('click', function () {
        closeDialog(document.getElementById(button.getAttribute('data-close')));
      });
    });

    Array.prototype.forEach.call(document.querySelectorAll('[data-export]'), function (button) {
      button.addEventListener('click', function () {
        var menu = document.getElementById('export-menu');
        if (menu) menu.open = false;
        handleExport(button.getAttribute('data-export'));
      });
    });

    els.pubSubmit.addEventListener('click', submitPublish);
    els.pubClear.addEventListener('click', function () {
      try { window.localStorage.removeItem(TOKEN_KEY); } catch (error) {}
      els.pubTokenState.textContent = '未设置';
      els.pubSubmit.disabled = true;
      els.pubSubmit.textContent = '需配置发布密钥';
      closeDialog(els.publishDialog);
      showGate();
      toast('已清除发布密钥');
    });

    document.addEventListener('keydown', function (event) {
      if ((event.ctrlKey || event.metaKey) && (event.key === 's' || event.key === 'S')) {
        event.preventDefault();
        saveNow().then(function () { toast('已存到本机'); });
      }
      if (event.key === 'Escape') document.body.classList.remove('drafts-open');
    });

    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'hidden') saveNow();
    });

    window.addEventListener('beforeunload', function () {
      if (dirty) saveNow();
    });

    [els.previewDialog, els.publishDialog].forEach(function (dialog) {
      dialog.addEventListener('click', function (event) {
        if (event.target === dialog) closeDialog(dialog);
      });
    });
  }

  function init() {
    if (!readLocal(PASSWORD_KEY) || !readLocal(TOKEN_KEY)) {
      showGate();
      return;
    }
    hideGate();
    startApp();
  }

  init();
})();
