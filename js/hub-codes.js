/*
 * نظام الترقيم المرجعي لنايوش هوب (بنفس طريقة منصة بوشا).
 * كل مكون يحمل data-code ثابتًا: PG الصفحات · IC الأيقونات والأزرار · SC أقسام الرئيسية · FM النماذج.
 * الأرقام تظهر على الشاشة للسوبر أدمن فقط بعد تفعيل «الرقم المرجعي» (IC-38) من لوحة السوبر أدمن.
 * السجل الكامل: js/hub-codes-data.js وصفحة ref-guide.html (سجل الأرقام المرجعية).
 */
(function () {
  'use strict';
  if (window.HubCodes) return;

  var KEY = 'hubShowCodes';
  var SUPER = ['super_admin', 'super-admin', 'supreme_leader'];
  var D = window.HUB_CODES || null;
  var root = document.documentElement;

  function user() {
    try { return JSON.parse(localStorage.getItem('hubUser') || sessionStorage.getItem('hubUser') || 'null'); } catch (e) { return null; }
  }
  function isSuperAdmin() {
    var u = user();
    return !!u && (SUPER.indexOf(String(u.role || '').toLowerCase()) !== -1 || String(u.roleCode || '').toUpperCase() === 'SUPER_ADMIN');
  }
  function isOn() {
    try { return localStorage.getItem(KEY) === '1' && isSuperAdmin(); } catch (e) { return false; }
  }

  function sitePath(u) {
    try {
      var p = new URL(u, location.href).pathname.replace(/^\/+/, '');
      return p === '' ? 'index.html' : p;
    } catch (e) { return ''; }
  }
  var here = sitePath(location.href);

  function ensureStyle() {
    if (document.getElementById('hub-codes-style')) return;
    var st = document.createElement('style');
    st.id = 'hub-codes-style';
    st.textContent =
      'html[data-codes="on"] .hc-rel{position:relative}' +
      'html[data-codes="on"] [data-code]::after{content:attr(data-code);position:absolute;top:-9px;inset-inline-end:-6px;z-index:60;direction:ltr;pointer-events:none;' +
      'font:800 10px/1 ui-monospace,Consolas,monospace;letter-spacing:.2px;background:#E8C766;color:#1A1400;padding:3px 5px;border-radius:6px;box-shadow:0 1px 4px rgba(0,0,0,.35);white-space:nowrap}' +
      'html[data-codes="on"] h1[data-code]::after,html[data-codes="on"] h2[data-code]::after{position:static;display:inline-block;margin-inline-start:10px;vertical-align:middle;font-size:12px}' +
      'html[data-codes="on"] .hero-sidebar a[data-code]::after,html[data-codes="on"] .sidebar-nav a[data-code]::after{top:50%;transform:translateY(-50%);left:8px;right:auto;inset-inline-end:auto}';
    (document.head || root).appendChild(st);
  }

  function setCode(el, code) {
    if (!el || !code) return;
    if (el.getAttribute('data-code') !== code) el.setAttribute('data-code', code);
    if (!/^(H1|H2)$/.test(el.tagName) && !el.classList.contains('hc-rel')) {
      var pos = getComputedStyle(el).position;
      if (pos === 'static') el.classList.add('hc-rel');
    }
  }
  function each(sel, fn) {
    if (!sel) return;
    try { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); } catch (e) {}
  }

  var pgByFile = {};
  function indexPages() {
    if (!D) return;
    D.pg.forEach(function (p) {
      var f = String(p.f || '').replace(/^\/+/, '');
      pgByFile[f] = p.c;
      if (!/\.html$/.test(f)) pgByFile[f + '.html'] = p.c;
    });
  }
  function pageCode() {
    return pgByFile[here] || pgByFile[here.replace(/\.html$/, '')] || '';
  }

  function tag() {
    if (!D) return;
    /* رقم الصفحة على أول عنوان رئيسي فيها */
    var pc = pageCode();
    if (pc) {
      var h = null;
      each('main h1, h1, main h2, .ld-hero h1', function (x) { if (!h && !x.closest('header.top-nav')) h = x; });
      setCode(h || document.querySelector('header.top-nav a.brand, .sidebar-brand') || document.body.firstElementChild, pc);
    }
    /* روابط القائمة العلوية تحمل رقم الصفحة التي تفتحها */
    each('header.top-nav .nav-links > a[href], .ld-nav a[href]', function (a) { setCode(a, pgByFile[sitePath(a.getAttribute('href'))]); });
    D.ic.forEach(function (i) { each(i.s, function (el) { setCode(el, i.c); }); });
    if (here === 'index.html') {
      D.sc.forEach(function (s) { each(String(s.w || '').replace(/^index\.html\s*/, ''), function (el) { setCode(el, s.c); }); });
    }
    D.fm.forEach(function (f) { if (f.f === here) { var el = document.querySelector(f.s); setCode(el, f.c); } });
  }

  var pend = false;
  function schedule() {
    if (pend) return;
    pend = true;
    (window.requestAnimationFrame || setTimeout)(function () { pend = false; tag(); }, 50);
  }

  function apply() {
    root.setAttribute('data-codes', isOn() ? 'on' : 'off');
    document.dispatchEvent(new CustomEvent('hub:codes', { detail: { on: isOn() } }));
  }

  function setOn(on) {
    if (on && !isSuperAdmin()) return false;
    try { localStorage.setItem(KEY, on ? '1' : '0'); } catch (e) {}
    apply();
    return isOn();
  }

  window.HubCodes = {
    data: D,
    isSuperAdmin: isSuperAdmin,
    isOn: isOn,
    setOn: setOn,
    toggle: function () { return setOn(!isOn()); },
    pageCode: pageCode,
    retag: schedule
  };

  addEventListener('storage', function (e) { if (e.key === KEY || e.key === 'hubUser') apply(); });

  indexPages();
  ensureStyle();
  apply();
  function start() {
    tag();
    try {
      new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
