/*
 * Home page settings (P-10): hides the sections the super admin turned off
 * in home-settings.html (P-107). Settings come from /api/hub/home-settings
 * and are cached so the page does not flash hidden sections on the next visit.
 */
(function () {
  'use strict';

  var CACHE_KEY = 'hubHomeSettings.v1';

  /* Each section: its reference ID, its name and the elements it covers. */
  function withHead(sel) {
    return function () {
      var el = document.querySelector(sel);
      if (!el) return [];
      var out = [el];
      var next = el.nextElementSibling;
      if (el.classList.contains('section-head') && next) out.push(next);
      var prev = el.previousElementSibling;
      if (!el.classList.contains('section-head') && prev && prev.classList.contains('section-head')) out.unshift(prev);
      return out;
    };
  }
  function one(sel) {
    return function () {
      return Array.prototype.slice.call(document.querySelectorAll(sel));
    };
  }

  var SECTIONS = [
    { id: 'H-18', name: 'الشريط الإعلاني المتحرك', get: one('#announcement-bar') },
    { id: 'H-02', name: 'الهيرو (العنوان الرئيسي والأزرار)', get: one('section.hero') },
    { id: 'H-03', name: 'القائمة الجانبية داخل الهيرو', get: one('nav.hero-sidebar') },
    { id: 'H-16', name: 'شريط الأنظمة (ERP · الموارد البشرية · CRM · المتجر · الأكاديمية)', get: one('#systems > .container > h2, #systems > .container > h2 + p, #systems .hub-systems-grid') },
    { id: 'H-19', name: 'حلول حسب قطاعك وخدمات أخرى', get: one('.hub-sectors-title, .hub-sectors-row, .hub-quick-links') },
    { id: 'H-04', name: 'كتالوج مواقع نايوش الجاهزة', get: one('#hub-products') },
    { id: 'H-05', name: 'الطبقات التشغيلية', get: withHead('.hub-layer-grid') },
    { id: 'H-06', name: 'تدفق النظام الكامل', get: withHead('#flow') },
    { id: 'H-07', name: 'المسارات التنفيذية', get: withHead('#tracks') },
    { id: 'H-08', name: 'إعلانات الواجهة الرئيسية', get: one('#home-ads') },
    { id: 'H-09', name: 'مساحات هوب التجارية', get: one('.home-market-strip') },
    { id: 'H-10', name: 'المنصات', get: withHead('#platforms') },
    { id: 'H-11', name: 'لماذا نايوش هوب؟', get: withHead('#why') },
    { id: 'H-12', name: 'سجل معنا (جولة الحجز)', get: withHead('#register') },
    { id: 'H-13', name: 'النشرة البريدية', get: one('.newsletter-section') },
    { id: 'H-14', name: 'الأزرار العائمة', get: one('nav.floating-actions') },
    { id: 'H-17', name: 'عنوان «سوق هوب» (يختفي تلقائيًا إذا أُخفي القسمان H-08 وH-09)', get: one('#hub-market'), auto: true }
  ];

  function readCache() {
    try {
      var v = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
      return v && Array.isArray(v.hidden) ? v.hidden : null;
    } catch (e) {
      return null;
    }
  }

  /* Inline !important wins over the page's own !important grid rules. */
  function hideEl(el, id) {
    el.setAttribute('data-home-hidden', id);
    el.style.setProperty('display', 'none', 'important');
  }
  function showEl(el) {
    el.removeAttribute('data-home-hidden');
    el.style.removeProperty('display');
  }

  function apply(hidden) {
    hidden = hidden || [];
    var set = {};
    hidden.forEach(function (id) { set[id] = true; });
    if (set['H-08'] && set['H-09']) set['H-17'] = true;
    var strip = document.getElementById('systems');
    if (strip) {
      if (set['H-16'] && set['H-19']) hideEl(strip, 'H-16');
      else if (strip.getAttribute('data-home-hidden') === 'H-16') showEl(strip);
    }
    SECTIONS.forEach(function (s) {
      var off = !!set[s.id];
      s.get().forEach(function (el) {
        if (off) hideEl(el, s.id);
        else if (el.getAttribute('data-home-hidden') === s.id) showEl(el);
      });
    });
  }

  function ensureStyle() {
    if (document.getElementById('hub-home-sections-style')) return;
    var st = document.createElement('style');
    st.id = 'hub-home-sections-style';
    st.textContent = 'html:root body [data-home-hidden][data-home-hidden][data-home-hidden]{display:none!important}';
    document.head.appendChild(st);
  }

  function load() {
    return fetch('/api/hub/home-settings', { credentials: 'same-origin', cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d || !Array.isArray(d.hidden)) return null;
        try { localStorage.setItem(CACHE_KEY, JSON.stringify({ hidden: d.hidden, at: Date.now() })); } catch (e) {}
        return d.hidden;
      })
      .catch(function () { return null; });
  }

  window.HubHomeSections = { SECTIONS: SECTIONS, apply: apply, load: load, readCache: readCache, CACHE_KEY: CACHE_KEY };

  var page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  if (page !== 'index.html' && page !== '') return;

  ensureStyle();
  function start() {
    var cached = readCache();
    if (cached) apply(cached);
    load().then(function (hidden) { if (hidden) apply(hidden); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
