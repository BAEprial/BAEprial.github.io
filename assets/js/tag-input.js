/* 戈壁滩 — 标签输入组件
   逗号 / 中文逗号 / 回车把文字变成一个独立标签；标签可删除；
   对外用 TagInputs.get/set 交换数组，草稿里仍以逗号分隔字符串保存。 */
(function () {
  'use strict';

  var stores = Object.create(null);

  function addTag(store, value) {
    var tag = String(value === null || value === undefined ? '' : value)
      .replace(/[,，]/g, '')
      .trim();
    if (!tag) return;
    if (store.tags.indexOf(tag) === -1) store.tags.push(tag);
  }

  function render(store) {
    store.host.textContent = '';
    store.tags.forEach(function (tag, index) {
      var chip = document.createElement('span');
      chip.className = 'tag-chip';
      chip.appendChild(document.createTextNode(tag));

      var remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'tag-chip-remove';
      remove.setAttribute('data-remove', String(index));
      remove.setAttribute('aria-label', '删除标签 ' + tag);
      remove.title = '删除';
      remove.textContent = '×';
      chip.appendChild(remove);

      store.host.appendChild(chip);
    });
  }

  function fireChange(store) {
    store.entry.dispatchEvent(new CustomEvent('tagchange', { bubbles: true }));
  }

  function setup(key, entryId, chipsId) {
    var entry = document.getElementById(entryId);
    var host = document.getElementById(chipsId);
    if (!entry || !host) return;

    var store = { entry: entry, host: host, tags: [] };
    stores[key] = store;
    render(store);

    entry.addEventListener('input', function () {
      var value = entry.value;
      if (/[,，]/.test(value)) {
        var parts = value.split(/[,，]/);
        var last = parts.pop();
        parts.forEach(function (part) { addTag(store, part); });
        entry.value = last;
        render(store);
        fireChange(store);
      }
    });

    entry.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ',' || event.key === '，') {
        event.preventDefault();
        addTag(store, entry.value);
        entry.value = '';
        render(store);
        fireChange(store);
      } else if (event.key === 'Backspace' && !entry.value && store.tags.length) {
        store.tags.pop();
        render(store);
        fireChange(store);
      }
    });

    entry.addEventListener('blur', function () {
      if (entry.value.trim()) {
        addTag(store, entry.value);
        entry.value = '';
        render(store);
        fireChange(store);
      }
    });

    host.addEventListener('click', function (event) {
      var button = event.target && event.target.closest ? event.target.closest('[data-remove]') : null;
      if (!button) return;
      var index = Number(button.getAttribute('data-remove'));
      if (!isNaN(index)) {
        store.tags.splice(index, 1);
        render(store);
        fireChange(store);
      }
      entry.focus();
    });
  }

  window.TagInputs = {
    setup: setup,
    set: function (key, values) {
      var store = stores[key];
      if (!store) return;
      store.tags = [];
      (values || []).forEach(function (value) { addTag(store, value); });
      store.entry.value = '';
      render(store);
    },
    get: function (key) {
      var store = stores[key];
      if (!store) return [];
      var list = store.tags.slice();
      var pending = String(store.entry.value || '').trim();
      if (pending) list.push(pending);
      return list;
    }
  };
})();
