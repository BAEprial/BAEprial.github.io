/* 主题：首次跟随系统，之后记住手动选择。内联脚本已在 <head> 里先设好，避免闪白。 */
(function () {
  'use strict';

  var root = document.documentElement;
  var buttons = document.querySelectorAll('[data-theme-toggle]');
  var meta = document.querySelector('meta[name="theme-color"]');
  var media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function stored() {
    try {
      var value = localStorage.getItem('theme');
      return value === 'light' || value === 'dark' ? value : null;
    } catch (error) {
      return null;
    }
  }

  function system() {
    return media && media.matches ? 'dark' : 'light';
  }

  function labelFor(theme) {
    return theme === 'dark' ? '切换到日间模式' : '切换到夜间模式';
  }

  function apply(theme, persist) {
    root.setAttribute('data-theme', theme);
    root.style.colorScheme = theme;
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#151412' : '#d5d4d0');

    Array.prototype.forEach.call(buttons, function (button) {
      var label = labelFor(theme);
      button.setAttribute('aria-label', label);
      button.setAttribute('title', label);
    });

    if (persist) {
      try {
        localStorage.setItem('theme', theme);
      } catch (error) {
        /* 无痕模式禁用存储时，只在本次页面生效 */
      }
    }
  }

  apply(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light', false);

  Array.prototype.forEach.call(buttons, function (button) {
    button.addEventListener('click', function () {
      apply(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true);
    });
  });

  if (media) {
    var onChange = function (event) {
      if (!stored()) apply(event.matches ? 'dark' : 'light', false);
    };
    if (media.addEventListener) media.addEventListener('change', onChange);
    else if (media.addListener) media.addListener(onChange);
  }

  apply(stored() || system(), false);
})();
