(function () {
  var themes = ['', 'theme-light', 'theme-neon'];
  var themeNames = ['Original', 'Light', 'Neon'];
  var STORAGE_KEY = 'nc-theme';
  var DOUBLE_TAP_MS = 300;

  var lastTap = 0;
  var badgeTimer = null;

  function currentIndex() {
    for (var i = 1; i < themes.length; i++) {
      if (document.body.classList.contains(themes[i])) return i;
    }
    return 0;
  }

  function applyTheme(index, save) {
    themes.forEach(function (cls) { if (cls) document.body.classList.remove(cls); });
    if (themes[index]) document.body.classList.add(themes[index]);
    if (save) localStorage.setItem(STORAGE_KEY, index);
    showBadge(themeNames[index]);
  }

  function showBadge(name) {
    var badge = document.getElementById('theme-badge');
    if (!badge) return;
    badge.textContent = 'Theme: ' + name;
    badge.classList.add('visible');
    clearTimeout(badgeTimer);
    badgeTimer = setTimeout(function () { badge.classList.remove('visible'); }, 1800);
  }

  function onDoubleTap() {
    var next = (currentIndex() + 1) % themes.length;
    applyTheme(next, true);
  }

  // Restore saved theme on load
  var saved = parseInt(localStorage.getItem(STORAGE_KEY), 10);
  if (!isNaN(saved) && saved >= 0 && saved < themes.length) {
    applyTheme(saved, false);
  }

  // Double-tap listener (touch devices)
  document.addEventListener('touchstart', function (e) {
    var now = Date.now();
    if (now - lastTap < DOUBLE_TAP_MS) {
      // ignore taps on interactive elements so links/buttons still work
      var tag = e.target.tagName.toLowerCase();
      if (tag !== 'a' && tag !== 'button' && tag !== 'input' && tag !== 'textarea') {
        e.preventDefault();
        onDoubleTap();
      }
    }
    lastTap = now;
  }, { passive: false });
})();
