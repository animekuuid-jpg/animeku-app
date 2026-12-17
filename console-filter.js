// 1) Sembunyikan peringatan Tailwind CDN (hanya warning, game tetap jalan)
// 2) Catat semua error/warning console, lalu tampilkan lewat tombol gear
(function () {
  var logs = [];
  var MAX = 200;

  function fmt(args) {
    return Array.prototype.map.call(args, function (a) {
      if (a instanceof Error) return (a.stack || a.message || String(a));
      if (typeof a === 'object') { try { return JSON.stringify(a); } catch (e) { return String(a); } }
      return String(a);
    }).join(' ');
  }
  function push(type, text) {
    var t = new Date();
    var hh = ('0' + t.getHours()).slice(-2), mm = ('0' + t.getMinutes()).slice(-2), ss = ('0' + t.getSeconds()).slice(-2);
    logs.push({ type: type, time: hh + ':' + mm + ':' + ss, text: text });
    if (logs.length > MAX) logs.shift();
    refresh();
  }

  var origWarn = console.warn.bind(console);
  var origError = console.error.bind(console);
  console.warn = function () {
    var first = arguments[0];
    if (typeof first === 'string' && first.indexOf('cdn.tailwindcss.com should not be used in production') !== -1) return;
    push('warn', fmt(arguments));
    origWarn.apply(null, arguments);
  };
  console.error = function () {
    push('error', fmt(arguments));
    origError.apply(null, arguments);
  };
  window.addEventListener('error', function (e) {
    push('error', (e.message || 'Error') + (e.filename ? '\n' + e.filename + ':' + e.lineno + ':' + e.colno : ''));
  });
  window.addEventListener('unhandledrejection', function (e) {
    push('error', 'Promise: ' + fmt([e.reason]));
  });

  // ---- UI: tombol gear + panel ----
  var css = '' +
    '#dbg-btn{position:fixed;left:50%;bottom:6px;transform:translateX(-50%);z-index:400;width:34px;height:34px;border-radius:999px;border:2px solid #fde68a;background:rgba(69,39,18,.85);color:#fef3c7;font-size:17px;line-height:30px;text-align:center;padding:0;cursor:pointer;box-shadow:0 2px 0 #361d0b}' +
    '#dbg-btn .dbg-n{position:absolute;top:-4px;right:-4px;min-width:16px;height:16px;border-radius:999px;background:#dc2626;color:#fff;font:700 10px/16px sans-serif;text-align:center;padding:0 4px;display:none}' +
    '#dbg-panel{position:fixed;inset:0;z-index:401;background:rgba(0,0,0,.8);display:none;flex-direction:column;padding:10px;font-family:monospace}' +
    '#dbg-panel .dbg-bar{display:flex;gap:6px;margin-bottom:8px;flex-wrap:wrap}' +
    '#dbg-panel .dbg-bar button{background:#fef3c7;color:#451a03;border:0;border-radius:8px;padding:6px 10px;font:700 12px sans-serif}' +
    '#dbg-list{flex:1;overflow:auto;background:#111827;border-radius:10px;padding:8px;color:#e5e7eb;font-size:11px;line-height:1.35;white-space:pre-wrap;word-break:break-word}' +
    '.dbg-item{border-bottom:1px solid #374151;padding:4px 0}' +
    '.dbg-error{color:#fca5a5}.dbg-warn{color:#fde68a}';
  var styleEl = document.createElement('style');
  styleEl.textContent = css;
  document.head.appendChild(styleEl);

  var btn, panel, list, badge;
  function build() {
    btn = document.createElement('button');
    btn.id = 'dbg-btn';
    btn.type = 'button';
    btn.title = 'Lihat error console';
    btn.innerHTML = '<span class="dbg-n"></span>';
    badge = btn.querySelector('.dbg-n');
    document.body.appendChild(btn);

    panel = document.createElement('div');
    panel.id = 'dbg-panel';
    panel.innerHTML = '<div class="dbg-bar"><button data-a="close">Tutup</button><button data-a="clear">Bersihkan</button><button data-a="copy">Salin</button></div><div id="dbg-list"></div>';
    document.body.appendChild(panel);
    list = panel.querySelector('#dbg-list');

    btn.addEventListener('click', function () { panel.style.display = 'flex'; render(); });
    panel.addEventListener('click', function (e) {
      var a = e.target && e.target.getAttribute && e.target.getAttribute('data-a');
      if (a === 'close') panel.style.display = 'none';
      if (a === 'clear') { logs = []; refresh(); render(); }
      if (a === 'copy') {
        var txt = logs.map(function (l) { return '[' + l.time + '] ' + l.type.toUpperCase() + ' ' + l.text; }).join('\n\n');
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).catch(function () {});
      }
    });
    refresh();
  }
  function render() {
    if (!list) return;
    if (!logs.length) { list.textContent = 'Belum ada error atau warning.'; return; }
    list.innerHTML = '';
    logs.slice().reverse().forEach(function (l) {
      var d = document.createElement('div');
      d.className = 'dbg-item dbg-' + l.type;
      d.textContent = '[' + l.time + '] ' + l.type.toUpperCase() + ' ' + l.text;
      list.appendChild(d);
    });
  }
  function refresh() {
    if (!badge) return;
    var errs = logs.filter(function (l) { return l.type === 'error'; }).length;
    badge.style.display = logs.length ? 'block' : 'none';
    badge.textContent = errs ? errs : logs.length;
    badge.style.background = errs ? '#dc2626' : '#d97706';
    if (panel && panel.style.display === 'flex') render();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
