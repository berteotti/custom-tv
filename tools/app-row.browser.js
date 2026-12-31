// Browser integration fixture; injected before main.js by check-app-row.py.
window.__rowErrors = [];
window.addEventListener('error', function (e) { window.__rowErrors.push(e.message); });
var count = Number(new URLSearchParams(location.search).get('count'));
var style = document.createElement('style');
style.textContent = '.grid,.tile,.landscape-layer{transition:none!important}';
document.head.appendChild(style);
var now = new Date();
var days = Array.from({ length: 7 }, function (_, i) {
  var d = new Date(now); d.setDate(d.getDate() + i);
  var rise = new Date(d), set = new Date(d); rise.setHours(7, 30); set.setHours(18, 45);
  return { date: d, code: 3, min: 9, max: 16, sunrise: rise, sunset: set, pop: 10 };
});
var fixture = { fetchedAt: Date.now(), current: { temp: 13, feels: 12, humidity: 87, wind: 5, code: 3, isDay: false, cloud: 1 }, daily: days, hourly: [] };
TVWeather.cached = function () { return fixture; };
TVWeather.fetch = function () { return Promise.resolve(fixture); };
// Give the fixture a predictable order even with no configured Home apps.
var apps = [
  { id: 'test.a', name: 'App A' }, { id: 'test.b', name: 'App B' },
  { id: 'test.c', name: 'App C' }, { id: 'input.hdmi1', name: 'HDMI 1', icon: 'css/app-icons/hdmi.svg', source: { type: 'HDMI', number: 1 } }
];
TV_HOME_CONFIG.homeApps = apps.slice();
while (apps.length < count) apps.push({ id: 'extra.' + apps.length, name: 'Additional app ' + apps.length });
if (count === 12) {
  apps[6] = { id: 'test.light', name: 'YouTube', icon: 'icon.png', sample: true };
  apps[7] = { id: 'test.dark', name: 'Netflix', icon: 'icon.png', sample: true };
  apps[8] = { id: 'test.preview', name: 'A Long Streaming App Name That Needs Two Lines', icon: 'icon.png', sample: true };
  apps[9] = { id: 'test.broken', name: 'YouTube', icon: 'data:image/png;base64,AAAA' };
  apps[10] = { id: 'test.tint', name: 'Netflix', icon: 'data:image/svg+xml,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"><rect width="32" height="32" fill="orange"/></svg>') };
}
apps = apps.slice(0, count);
TVApps.list = function () { return Promise.resolve(apps); };
var launched = [];
TVApps.launch = function (id) { launched.push(id); return Promise.resolve(); };
TVApps.exit = function () {};
var savedRun = JSON.parse(sessionStorage.getItem('savedRun'));
if (!savedRun) localStorage.setItem('tvhome.settings.v1', JSON.stringify({ language: 'pt-PT', unit: 'C', clock: '24', scenery: 'night', effects: false, hidden: [] }));
window.addEventListener('load', function () { setTimeout(async function () {
  var failures = savedRun ? savedRun.failures : [], checks = savedRun ? savedRun.checks : 0;
  function check(ok, label) { checks++; if (!ok) failures.push(label); }
  function key(n) { document.dispatchEvent(new KeyboardEvent('keydown', { keyCode: n, bubbles: true })); }
  function tiles() { return Array.from(document.querySelectorAll('#grid .tile')); }
  function ids() { return tiles().map(function (el) { return el.dataset.app; }); }
  function focused() { return document.querySelector('#home .focused'); }
  function point(el) { el.dispatchEvent(new MouseEvent('mouseover', { bubbles: true })); }
  function open(id) { document.querySelector('#home [data-action="' + id + '"]').click(); }
  function visible(el) {
    var r = el.getBoundingClientRect(), v = document.querySelector('.grid-viewport').getBoundingClientRect();
    return r.left - 7 >= v.left && r.right + 7 <= v.right && r.top - 7 >= v.top && r.bottom + 7 <= v.bottom;
  }
  check(!document.querySelector('.apps-head') && !document.getElementById('pager'), 'heading and count removed');
  check(tiles().length === count, 'initial app count');
  var hint = document.getElementById('moveHint'), controls = document.getElementById('moveControls');
  check(hint.hidden === (count < 2), 'move hint only with multiple tiles');
  if (savedRun) {
    sessionStorage.removeItem('savedRun');
    check(ids().join() === savedRun.order, 'order persists on reload');
    check(focused() === tiles()[0], 'new first app receives initial focus');
  } else if (count >= 4) {
    var before = ids(), first = focused();
    key(40); key(37);
    check(!controls.hidden && tiles()[0] === first, 'Down starts move, left stops at first');
    point(tiles()[1]); tiles()[1].click(); key(38);
    check(focused() === first && !launched.length, 'move locks focus and prevents launch');
    for (var n = 1; n <= count; n++) {
      key(39);
      check(tiles()[Math.min(n, count - 1)] === first && visible(first), 'move right with scrolling ' + n);
    }
    key(10009);
    check(controls.hidden && ids().join() === before.join() && focused() === first && visible(first), 'TV Back restores order and focus');
    var setItem = Storage.prototype.setItem;
    Storage.prototype.setItem = function () { throw new Error('Storage full'); };
    try { key(40); key(39); key(13); } finally { Storage.prototype.setItem = setItem; }
    check(!controls.hidden && document.getElementById('toast').textContent.includes('guardar'), 'failed save leaves move open for retry');
    key(27);
    check(ids().join() === before.join(), 'cancel after storage failure restores order');
    open('settings');
    document.querySelectorAll('[data-toggle]')[1].click(); key(27);
    point(tiles()[2]); // HDMI shortcut with the second app hidden
    key(40); key(37); key(37); key(13);
    check(controls.hidden && focused().dataset.app === before[3] && !launched.length, 'OK saves HDMI move without launching');
    open('settings');
    var rows = document.querySelectorAll('[data-toggle]');
    check(rows[0].dataset.toggle === before[3] && rows[1].classList.contains('off'), 'Settings reflects order and keeps hidden slot');
    rows[1].click(); key(27);
    var expected = [before[3], before[1], before[0], before[2]].concat(before.slice(4));
    check(ids().join() === expected.join(), 'show restores hidden app in place');
    point(tiles()[0]); hint.click();
    controls.querySelector('[data-move="right"]').click();
    check(focused() === tiles()[1], 'pointer can move app');
    controls.querySelector('[data-move="cancel"]').click();
    check(ids().join() === expected.join() && controls.hidden, 'pointer can cancel');
    sessionStorage.setItem('savedRun', JSON.stringify({ order: expected.join(), failures: failures.concat(window.__rowErrors), checks: checks }));
    location.reload();
    return;
  }
  if (count) {
    var list = tiles();
    var tops = list.map(function (el) { return el.offsetTop; });
    check(tops.every(function (top) { return top === tops[0]; }), 'single horizontal row');
    var stage = document.getElementById('stage').getBoundingClientRect();
    var row = document.getElementById('grid').getBoundingClientRect();
    check(row.top > stage.top + stage.height * 0.74, 'row near screen bottom');
    check(focused().getBoundingClientRect().height > row.height * 1.14, 'focused tile is visibly larger');
    check(focused().getBoundingClientRect().top - 7 > document.querySelector('.hero').getBoundingClientRect().bottom, 'focus clears weather and greeting');
    if (count === 12) {
      var preview = document.querySelector('[data-app="test.preview"] .tile-name');
      check(preview.offsetHeight > 60 && preview.scrollHeight <= preview.clientHeight + 1, 'long preview name wraps fully');
      check(document.querySelector('[data-app="test.broken"]').classList.contains('no-icon'), 'failed icon falls back to text');
    }
    check(visible(focused()), 'initial focus has margin');
    for (var i = 0; i < count * 2 + 1; i++) {
      key(39); check(focused() === list[(i + 1) % count], 'right navigation ' + i);
      check(visible(focused()), 'right focus fully visible ' + i);
      var label = focused().querySelector('.tile-name'), css = getComputedStyle(label);
      check(label.offsetHeight && label.textContent.trim() && css.opacity === '1' && css.mixBlendMode === 'normal' &&
        css.textShadow === 'none' && css.backgroundColor === 'rgba(0, 0, 0, 0)', 'unoutlined name with transparent background ' + i);
      var id = focused().dataset.app;
      if (id === 'test.light' || id === 'test.tint') check(css.color === 'rgb(6, 10, 16)', 'dark letters on ' + id);
      if (id === 'test.dark' || id === 'test.broken') check(css.color === 'rgb(255, 255, 255)', 'white letters on ' + id);
      var icon = focused().querySelector('img');
      if (icon) check(icon.getBoundingClientRect().bottom <= label.getBoundingClientRect().top + 1, 'name clears icon ' + i);
    }
    point(list[0]); key(37);
    check(focused() === list[count - 1], 'left from first wraps to last');
    check(visible(focused()), 'last app fully visible');
    key(13); check(launched[0] === list[count - 1].dataset.app, 'OK launches wrapped app');
    key(39); check(focused() === list[0], 'right from last wraps to first');
    key(37); key(27); check(focused() === list[0] && visible(focused()), 'Back returns to first app');
    key(38); check(focused() && !focused().classList.contains('tile'), 'Up reaches controls');
    for (var step = 0; step < 3 && !focused().classList.contains('tile'); step++) key(40);
    check(focused() && focused().classList.contains('tile') && visible(focused()), 'Down returns to visible app');
    point(list[count - 1]);
    var selectedId = focused().dataset.app;
    document.dispatchEvent(new Event('visibilitychange')); await new Promise(function (resolve) { setTimeout(resolve, 0); });
    check(focused().dataset.app === selectedId && visible(focused()), 'app refresh preserves selected app');
    open('forecast'); key(27); check(focused() && focused().dataset.action === 'forecast', 'forecast closes back to its trigger');
    for (var step = 0; step < 3 && !focused().classList.contains('tile'); step++) key(40);
    check(focused() && focused().classList.contains('tile') && visible(focused()), 'row reachable after forecast');
  }
  open('settings');
  if (count === 1) {
    var scenery = document.querySelector('[data-pref="scenery"]');
    var forecast = document.getElementById('wxCond').textContent;
    for (var scene of ['sunrise', 'overcast', 'sunset', 'partly', 'fog', 'storm']) {
      scenery.click();
      var landscape = document.getElementById('landscape');
      for (var wait = 0; wait < 20 && landscape.dataset.scene !== scene; wait++) {
        await new Promise(function (resolve) { setTimeout(resolve, 20); });
      }
      check(landscape.dataset.scene === scene, 'scenery setting loads ' + scene);
      check(document.getElementById('wxCond').textContent === forecast, 'forecast unchanged for ' + scene);
    }
    scenery.click(); // automatic
    scenery.click(); // restore night
  }
  document.querySelector('[data-pref="language"]').click();
  check(document.documentElement.lang === 'en-GB', 'language switching works without pager');
  if (count) {
    Array.from(document.querySelectorAll('[data-toggle]')).forEach(function (el) { el.click(); });
    check(tiles().length === 0, 'all apps can be hidden');
    check(document.querySelector('#grid .empty').textContent.includes('No apps'), 'empty state shown');
  }
  key(27); key(39); key(38); key(40);
  check(focused() && document.contains(focused()), 'empty row retains usable controls');
  open('settings');
  Array.from(document.querySelectorAll('[data-toggle]')).forEach(function (el) { el.click(); });
  document.querySelector('[data-pref="language"]').click(); key(27);
  if (count) { point(tiles()[0]); check(visible(focused()), 'restored row has focus margin'); }
  if (count === 12) {
    key(40); key(39);
    var rect = controls.getBoundingClientRect();
    check(rect.top > focused().getBoundingClientRect().bottom && rect.bottom <= window.innerHeight, 'move controls fit below row');
  }
  var report = document.createElement('script'); report.id = 'row-check-result'; report.type = 'application/json';
  report.textContent = JSON.stringify({ count: count, checks: checks, failures: failures, errors: window.__rowErrors });
  document.body.appendChild(report);
}, 1500); });
