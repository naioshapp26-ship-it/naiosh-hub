/*
 * لوحة السوبر أدمن (PG-401): أدوات الترقيم ومحتويات اللوحة، بنفس طريقة منصة بوشا.
 * IC-38 «الرقم المرجعي»: إظهار أو إخفاء أرقام المكونات على الشاشة.
 * IC-39 «اختيار وإخفاء»: اختر ما يظهر أو يختفي من محتويات لوحة التحكم.
 * IC-40 «إخفاء الكل / إظهار الكل» لمحتويات لوحة التحكم.
 * IC-41 رابط «سجل الأرقام المرجعية».
 * للسوبر أدمن فقط. يحتاج js/hub-codes.js وjs/hub-toast.js.
 */
(function () {
  'use strict';

  var HIDE_KEY = 'hubDashHide';
  var box, open = false, busy = false;

  function C() { return window.HubCodes; }
  function T(msg, kind) { if (window.HubToast) window.HubToast[kind || 'ok'](msg); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function H() {
    try { var h = JSON.parse(localStorage.getItem(HIDE_KEY) || '{}'); return h && typeof h === 'object' ? h : {}; } catch (e) { return {}; }
  }
  function saveH(h) { try { localStorage.setItem(HIDE_KEY, JSON.stringify(h)); } catch (e) {} }

  function txt(el) {
    var s = el.querySelector('.nav-label, h1, h2, h3, strong') || el;
    return (s.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60);
  }

  /* محتويات اللوحة القابلة للإخفاء: روابط القائمة الجانبية + أقسام الصفحة الحالية */
  function units() {
    var U = [], seen = {};
    function add(el, g, key) {
      var t = txt(el);
      if (!t) return;
      var k = key || (g + ':' + t);
      if (seen[k]) return;
      seen[k] = 1;
      U.push({ el: el, k: k, t: t, g: g, c: el.getAttribute('data-code') || '' });
    }
    Array.prototype.forEach.call(document.querySelectorAll('#sidebar-nav > a'), function (a) {
      add(a, 'side', 'side:' + (a.getAttribute('data-panel') || txt(a)));
    });
    var phase = document.getElementById('sidebar-phase');
    if (phase && phase.textContent.trim()) add(phase, 'side', 'side:phase');
    var home = document.querySelector('#sidebar > .sidebar-home');
    if (home) add(home, 'side', 'side:home');
    Array.prototype.forEach.call(document.querySelectorAll('#panel-root > *'), function (s) {
      if (s.classList.contains('dh-empty')) return;
      add(s, 'main');
    });
    return U;
  }

  function applyHide() {
    if (busy) return;
    busy = true;
    try {
      var h = H(), U = units();
      U.forEach(function (u) { u.el.classList.toggle('dh-off', !!h[u.k]); });
      var root = document.getElementById('panel-root');
      var MU = U.filter(function (u) { return u.g === 'main'; });
      var allOff = MU.length && MU.every(function (u) { return !!h[u.k]; });
      var em = root && root.querySelector(':scope > .dh-empty');
      if (root && allOff && !em) {
        em = document.createElement('div');
        em.className = 'dh-empty';
        em.innerHTML = '<i class="fas fa-eye" aria-hidden="true"></i><p>محتويات لوحة التحكم مخفية حاليًا.</p><button type="button" class="hra-btn" data-hra="show-all">إظهار الكل</button>';
        root.insertBefore(em, root.firstChild);
      } else if (em && !allOff) em.remove();
      render(U);
    } finally {
      busy = false;
    }
  }

  function render(U) {
    if (!box) return;
    var on = C() && C().isOn();
    var h = H();
    var n = U.filter(function (u) { return h[u.k]; }).length;
    var all = U.length && n === U.length;
    var t = box.querySelector('[data-hra="toggle"]');
    t.setAttribute('aria-pressed', on ? 'true' : 'false');
    t.title = 'الرقم المرجعي: ' + (on ? 'إخفاء' : 'إظهار') + ' أرقام المكونات';
    box.querySelector('[data-hra-state]').textContent = on ? 'ظاهرة' : 'مخفية';
    var pick = box.querySelector('[data-hra="pick"]');
    pick.setAttribute('aria-expanded', open ? 'true' : 'false');
    pick.innerHTML = '<i class="fas fa-sliders" aria-hidden="true"></i> <span>اختيار وإخفاء</span>' + (n ? '<span class="dh-n">' + n + ' مخفي</span>' : '');
    var allBtn = box.querySelector('[data-hra="all"]');
    allBtn.setAttribute('data-all', all ? 'show' : 'hide');
    allBtn.title = all ? 'إظهار كل محتويات لوحة التحكم' : 'إخفاء كل محتويات لوحة التحكم';
    allBtn.innerHTML = '<i class="fas ' + (all ? 'fa-eye' : 'fa-xmark') + '" aria-hidden="true"></i> <span>' + (all ? 'إظهار الكل' : 'إخفاء الكل') + '</span>';
    var pop = box.querySelector('[data-hra-pop]');
    pop.hidden = !open;
    if (!open) return;
    function grp(g, cap) {
      var L = U.filter(function (u) { return u.g === g; });
      if (!L.length) return '';
      return '<div class="dh-cap">' + cap + '</div>' + L.map(function (u) {
        return '<label class="dh-row"><input type="checkbox" data-dhk="' + esc(u.k) + '"' + (h[u.k] ? '' : ' checked') + ' /><span>' + esc(u.t) + '</span>' +
          (u.c ? '<small>' + esc(u.c) + '</small>' : '') + '</label>';
      }).join('');
    }
    pop.innerHTML =
      '<div class="dh-head"><b>محتويات لوحة التحكم</b><small>علّم ما تريد إظهاره، وألغِ العلامة لإخفائه.</small></div>' +
      '<div class="dh-tools"><button type="button" class="hra-btn" data-hra="show-all"><i class="fas fa-eye" aria-hidden="true"></i> تحديد الكل</button>' +
      '<button type="button" class="hra-btn" data-hra="hide-all"><i class="fas fa-xmark" aria-hidden="true"></i> إلغاء الكل</button>' +
      '<button type="button" class="hra-btn" data-hra="pick">إغلاق</button></div>' +
      '<div class="dh-list">' + grp('side', 'القائمة الجانبية') + grp('main', 'محتويات الصفحة الحالية') + '</div>';
  }

  function setAll(hide) {
    var h = {};
    if (hide) units().forEach(function (u) { h[u.k] = 1; });
    saveH(h);
    applyHide();
    T(hide ? 'أُخفيت كل محتويات لوحة التحكم' : 'أُظهرت كل محتويات لوحة التحكم');
  }

  function mount() {
    box = document.getElementById('hub-ref-admin');
    if (!box || !C()) return;
    if (!C().isSuperAdmin()) {
      box.hidden = true;
      return;
    }
    box.hidden = false;
    box.innerHTML =
      '<div class="hra-card"><i class="fas fa-shield-halved" aria-hidden="true"></i> لوحة السوبر أدمن</div>' +
      '<button type="button" class="hra-btn hra-btn--wide hra-codes" data-hra="toggle" aria-pressed="false">' +
      '<i class="fas fa-hashtag" aria-hidden="true"></i><span class="cc-lbl">الرقم المرجعي</span><span class="cc-st" data-hra-state>مخفية</span></button>' +
      '<div class="dh-host">' +
      '<button type="button" class="hra-btn" data-hra="pick" aria-expanded="false"></button>' +
      '<button type="button" class="hra-btn" data-hra="all"></button>' +
      '</div>' +
      '<div class="dh-panel" data-hra-pop hidden></div>' +
      '<a class="hra-btn hra-btn--wide" data-hra="registry" href="ref-guide.html"><i class="fas fa-book" aria-hidden="true"></i> سجل الأرقام المرجعية</a>';

    box.addEventListener('click', function (e) {
      var b = e.target.closest('[data-hra]');
      if (!b || b.tagName === 'A') return;
      var act = b.getAttribute('data-hra');
      if (act === 'toggle') {
        var on = C().toggle();
        T(on ? 'أُظهرت الأرقام المرجعية للمكونات' : 'أُخفيت الأرقام المرجعية للمكونات');
        applyHide();
      } else if (act === 'pick') {
        open = !open;
        applyHide();
      } else if (act === 'all') setAll(b.getAttribute('data-all') === 'hide');
      else if (act === 'show-all') setAll(false);
      else if (act === 'hide-all') setAll(true);
    });
    box.addEventListener('change', function (e) {
      var k = e.target.getAttribute && e.target.getAttribute('data-dhk');
      if (!k) return;
      var h = H();
      if (e.target.checked) delete h[k]; else h[k] = 1;
      saveH(h);
      applyHide();
      T(e.target.checked ? 'تم الإظهار' : 'تم الإخفاء');
    });
    /* زر «إظهار الكل» داخل الرسالة الفارغة في المحتوى */
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('.dh-empty [data-hra="show-all"]');
      if (b) setAll(false);
    });
    document.addEventListener('hub:codes', function () { render(units()); });
    var pend = false;
    try {
      new MutationObserver(function () {
        if (pend || busy) return;
        pend = true;
        requestAnimationFrame(function () { pend = false; applyHide(); });
      }).observe(document.querySelector('.main') || document.body, { childList: true, subtree: false });
      var nav = document.getElementById('sidebar-nav');
      if (nav) new MutationObserver(function () { if (!busy) applyHide(); }).observe(nav, { childList: true });
      var pr = document.getElementById('panel-root');
      if (pr) new MutationObserver(function () { if (!busy) applyHide(); }).observe(pr, { childList: true });
    } catch (e) {}
    applyHide();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
