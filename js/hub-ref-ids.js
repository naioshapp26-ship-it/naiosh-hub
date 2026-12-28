/*
 * Naiosh Hub — reference IDs overlay (أرقام مرجعية).
 * Shows each component's reference number (P/S/H/N/L/F/C/I) on top of the page.
 * Visible only to the super admin, and only after turning it on from the
 * dashboard top bar (P-71). The registry matches the reference IDs doc:
 * keep IDs stable and give new items the next free number.
 */
(function () {
  'use strict';
  if (window.HubRefIds) return;

  var STORAGE_KEY = 'hubRefIdsVisible';
  /* Kinds (P/S/H/N/L/F/C/I) and single IDs the super admin chose to hide. */
  var HIDDEN_KEY = 'hubRefIdsHidden';
  var pickMode = false;

  function readHidden() {
    try {
      var h = JSON.parse(localStorage.getItem(HIDDEN_KEY) || '{}');
      return { kinds: Array.isArray(h.kinds) ? h.kinds : [], ids: Array.isArray(h.ids) ? h.ids : [] };
    } catch (e) {
      return { kinds: [], ids: [] };
    }
  }

  function writeHidden(h) {
    try {
      localStorage.setItem(HIDDEN_KEY, JSON.stringify(h));
    } catch (e) {}
    schedule();
    emit();
  }

  function isHiddenId(id, h) {
    return h.kinds.indexOf(id.charAt(0)) !== -1 || h.ids.indexOf(id) !== -1;
  }
  var REG = {
    "pages": {
      "login.html": "P-01",
      "create-account.html": "P-02",
      "register.html": "P-03",
      "register-freelancer.html": "P-04",
      "forgot-password.html": "P-05",
      "profile-360.html": "P-06",
      "client.html": "P-07",
      "sso-bridge.html": "P-08",
      "admin-bootstrap.html": "P-09",
      "index.html": "P-10",
      "services.html": "P-11",
      "service.html": "P-12",
      "products.html": "P-13",
      "store.html": "P-14",
      "events.html": "P-15",
      "events-studio-main.html": "P-16",
      "apps.html": "P-17",
      "operating.html": "P-18",
      "system-ops.html": "P-19",
      "branches.html": "P-20",
      "incubators.html": "P-21",
      "platforms.html": "P-22",
      "user-path.html": "P-23",
      "global-os.html": "P-24",
      "naiosh-solutions.html": "P-25",
      "naiosh-ownership.html": "P-26",
      "posha.html": "P-27",
      "rent-system.html": "P-28",
      "rent-systems.html": "P-29",
      "trial.html": "P-30",
      "membership.html": "P-31",
      "cost-reduction.html": "P-32",
      "quality-analysis.html": "P-33",
      "quality.html": "P-34",
      "self-assess.html": "P-35",
      "marketing-campaigns-studio.html": "P-36",
      "publish-research.html": "P-37",
      "review-methodology.html": "P-38",
      "blog.html": "P-39",
      "news.html": "P-40",
      "communities.html": "P-41",
      "competitions.html": "P-42",
      "my-branch.html": "P-43",
      "my-incubator.html": "P-44",
      "my-platform.html": "P-45",
      "my-office.html": "P-46",
      "office.html": "P-47",
      "my-channel.html": "P-48",
      "my-systems.html": "P-49",
      "my-orders.html": "P-50",
      "my-courses.html": "P-51",
      "my-diplomas.html": "P-52",
      "partnerships.html": "P-53",
      "chat.html": "P-54",
      "side-projects.html": "P-55",
      "side-project-registrations.html": "P-56",
      "book-incubator.html": "P-57",
      "book-office.html": "P-58",
      "book-platform.html": "P-59",
      "consultation.html": "P-60",
      "cart.html": "P-61",
      "checkout.html": "P-62",
      "packages.html": "P-63",
      "packages-receipts.html": "P-64",
      "packages-paymob-return.html": "P-65",
      "courses.html": "P-66",
      "diplomas.html": "P-67",
      "search.html": "P-68",
      "google-search.html": "P-69",
      "search-content.html": "P-70",
      "dashboard.html": "P-71",
      "ads.html": "P-72",
      "ops-catalog-admin.html": "P-73",
      "rent-admin.html": "P-74",
      "roles-permissions.html": "P-75",
      "search-admin.html": "P-76",
      "directives.html": "P-77",
      "job-roles.html": "P-78",
      "ops-manuals.html": "P-79",
      "info-center.html": "P-80",
      "hub-checklist.html": "P-81",
      "engine-specs.html": "P-82",
      "systems-instructions.html": "P-83",
      "hub-interaction.html": "P-84",
      "policies.html": "P-85",
      "privacy.html": "P-86",
      "terms.html": "P-87",
      "support.html": "P-88",
      "complaints.html": "P-89",
      "suggestions.html": "P-90",
      "systems/academy.html": "S-01",
      "systems/crm.html": "S-02",
      "systems/edunaiosh.html": "S-03",
      "systems/edusmartx.html": "S-04",
      "systems/erp.html": "S-05",
      "systems/fit.html": "S-06",
      "systems/law.html": "S-07",
      "systems/lms.html": "S-08",
      "systems/nais.html": "S-09",
      "systems/smartx.html": "S-10",
      "about.html": "P-91",
      "refund.html": "P-92",
      "sla.html": "P-93",
      "hub-capabilities.html": "P-94",
      "conversions.html": "P-95",
      "upgrade.html": "P-96",
      "systems/erp": "P-97",
      "systems/hr": "P-98",
      "systems/crm": "P-99",
      "systems/store": "P-100",
      "systems/academy": "P-101",
      "sectors/clinics": "P-102",
      "sectors/schools": "P-103",
      "sectors/law-firms": "P-104",
      "sectors/real-estate": "P-105",
      "ref-guide.html": "P-106",
      "home-settings.html": "P-107"
    },
    "nav": {
      "index.html": "N-01",
      "services.html": "N-02",
      "products.html": "N-03",
      "store.html": "N-04",
      "ads.html": "N-05",
      "events.html": "N-06",
      "apps.html": "N-07",
      "operating.html": "N-08",
      "system-ops.html": "N-09",
      "branches.html": "N-10",
      "incubators.html": "N-11",
      "platforms.html": "N-12",
      "user-path.html": "N-13",
      "login.html": "N-14"
    },
    "side": {
      "my-branch.html": "L-01",
      "my-incubator.html": "L-02",
      "my-platform.html": "L-03",
      "my-office.html": "L-04",
      "ads.html": "L-05",
      "products.html": "L-06",
      "my-channel.html": "L-07",
      "side-project-registrations.html": "L-08",
      "global-os.html": "L-09",
      "partnerships.html": "L-10",
      "systems/crm.html": "L-11",
      "my-courses.html": "L-12",
      "my-diplomas.html": "L-13",
      "chat.html": "L-14",
      "apps.html": "L-15"
    },
    "floating": {
      "products.html": "F-01",
      "store.html": "F-02",
      "ads.html": "F-03",
      "events.html": "F-04"
    },
    "images": {
      "assets/analysis/intel-hero-art.png": "I-01",
      "assets/analysis/intel-hero-art.svg": "I-02",
      "assets/analysis/shot-customer-login.png": "I-03",
      "assets/analysis/shot-home-mobile.png": "I-04",
      "assets/analysis/shot-home.png": "I-05",
      "assets/analysis/shot-login.png": "I-06",
      "assets/analysis/shot-register.png": "I-07",
      "assets/analysis/shot-services.png": "I-08",
      "assets/brand/apple-touch-icon-180.png": "I-09",
      "assets/brand/favicon-16.png": "I-10",
      "assets/brand/favicon-32.png": "I-11",
      "assets/brand/naiosh-hub-360-official.jpg": "I-12",
      "assets/brand/naiosh-hub-360-official.png": "I-13",
      "assets/hero-main.jpg": "I-14",
      "assets/hero-main.png": "I-15",
      "assets/hero-main.webp": "I-16",
      "assets/hero-workspace.svg": "I-17",
      "assets/hub-icon-192.png": "I-18",
      "assets/hub-icon-512.png": "I-19",
      "assets/logo-erp-badge.png": "I-20",
      "assets/logo-hub.jpeg": "I-21",
      "assets/logo-hub.jpg": "I-22",
      "assets/logo-naiosh-ai.jpg": "I-23",
      "assets/logo-naiosh.png": "I-24",
      "assets/systems/academy-face.png": "I-25",
      "assets/systems/academy-logo.png": "I-26",
      "assets/systems/edunaiosh-face.png": "I-27",
      "assets/systems/edunaiosh-logo.png": "I-28",
      "assets/systems/edusmartx-face.png": "I-29",
      "assets/systems/edusmartx-logo.png": "I-30",
      "assets/systems/erp-face.png": "I-31",
      "assets/systems/erp-logo.png": "I-32",
      "assets/systems/erp-media.jpg": "I-33",
      "assets/systems/fit-face.png": "I-34",
      "assets/systems/fit-logo.png": "I-35",
      "assets/systems/law-face.png": "I-36",
      "assets/systems/law-logo.png": "I-37",
      "assets/systems/nais-face.png": "I-38",
      "assets/systems/nais-logo.png": "I-39",
      "assets/systems/smartx-face.png": "I-40",
      "assets/systems/smartx-logo.png": "I-41",
      "favicon.ico": "I-42",
      "hub-icon-192.png": "I-43",
      "hub-icon-512.png": "I-44"
    }
  };
  var HOME = [
    ['H-01', 'header.top-nav'], ['H-02', 'section.hero'], ['H-03', 'nav.hero-sidebar'],
    ['H-04', '#hub-products'], ['H-05', '.hub-layer-grid'], ['H-06', '#flow'], ['H-07', '#tracks'],
    ['H-08', '#home-ads'], ['H-09', '.home-market-strip'], ['H-10', '#platforms-home'], ['H-11', '#why'],
    ['H-12', '.booking-tour-section'], ['H-13', '.newsletter-section'], ['H-14', 'nav.floating-actions'],
    ['H-15', 'footer.site-footer'], ['H-16', '#systems'], ['H-17', '#hub-market'], ['H-18', '#announcement-bar'],
    ['H-19', '.hub-sectors-row']
  ];
  var COMPONENTS = [
    ['C-01', 'header.top-nav, header.topbar'], ['C-04', '.mobile-nav-toggle, #mobile-toggle'],
    ['C-06', '.hub-ai-fab'], ['C-07', '.hub-audio-fab'], ['C-11', '#hub-back-button']
  ];

  var SUPER_ROLES = ['super_admin', 'super-admin', 'supreme_leader'];

  function readUser() {
    try {
      var raw = localStorage.getItem('hubUser') || sessionStorage.getItem('hubUser');
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function isSuperAdmin() {
    var u = readUser();
    if (!u) return false;
    var role = String(u.role || '').toLowerCase();
    var code = String(u.roleCode || '').toUpperCase();
    return SUPER_ROLES.indexOf(role) !== -1 || code === 'SUPER_ADMIN';
  }

  function isOn() {
    try {
      return localStorage.getItem(STORAGE_KEY) === '1';
    } catch (e) {
      return false;
    }
  }

  /* Path of a URL relative to the site root, without query or hash. */
  function sitePath(url) {
    try {
      var p = new URL(url, location.href).pathname.replace(/^\/+/, '');
      return p === '' ? 'index.html' : p;
    } catch (e) {
      return '';
    }
  }

  function pageId() {
    return REG.pages[sitePath(location.href)] || '';
  }

  var layer = null;
  var targets = [];
  var raf = 0;
  var observer = null;

  function ensureStyle() {
    if (document.getElementById('hub-ref-ids-style')) return;
    var st = document.createElement('style');
    st.id = 'hub-ref-ids-style';
    st.textContent =
      '#hub-ref-ids-layer{position:fixed;inset:0;pointer-events:none;z-index:2147483000;}' +
      '.hub-ref-id{position:fixed;font:700 11px/1.4 Cairo,Tahoma,sans-serif;direction:ltr;' +
      'padding:1px 6px;border-radius:6px;background:#e11d48;color:#fff;box-shadow:0 1px 4px rgba(0,0,0,.35);' +
      'white-space:nowrap;pointer-events:auto;cursor:copy;user-select:all;}' +
      '.hub-ref-id[data-kind="H"],.hub-ref-id[data-kind="C"]{background:#7c3aed;}' +
      '.hub-ref-id[data-kind="I"]{background:#0891b2;}' +
      '.hub-ref-id[data-kind="N"],.hub-ref-id[data-kind="L"],.hub-ref-id[data-kind="F"]{background:#ea580c;}' +
      '.hub-ref-id.hub-ref-page{top:8px;left:8px;font-size:13px;padding:4px 10px;background:#111827;border:2px solid #e11d48;}' +
      '#hub-ref-ids-layer.is-pick .hub-ref-id{cursor:crosshair;outline:2px solid #fbbf24;}' +
      '.hub-ref-pick-hint{position:fixed;bottom:12px;left:50%;transform:translateX(-50%);pointer-events:auto;' +
      'font:700 13px/1.5 Cairo,Tahoma,sans-serif;background:#111827;color:#fbbf24;border:1px solid #fbbf24;border-radius:10px;padding:6px 14px;}' +
      '.hub-ref-pick-hint button{margin-inline-start:10px;font:inherit;background:#fbbf24;color:#111827;border:0;border-radius:6px;padding:1px 10px;cursor:pointer;}' +
      '.hub-ref-outline{outline:1px dashed rgba(225,29,72,.55)!important;outline-offset:-1px;}';
    document.head.appendChild(st);
  }

  function add(el, id) {
    if (!el || !id) return;
    for (var i = 0; i < targets.length; i++) if (targets[i].el === el && targets[i].id === id) return;
    targets.push({ el: el, id: id });
  }

  function collect() {
    targets = [];
    var isHome = sitePath(location.href) === 'index.html';
    if (isHome) {
      HOME.forEach(function (h) {
        add(document.querySelector(h[1]), h[0]);
      });
    }
    COMPONENTS.forEach(function (c) {
      if (isHome && c[0] === 'C-01') return; /* H-01 already marks it on the home page */
      add(document.querySelector(c[1]), c[0]);
    });
    document.querySelectorAll('header.top-nav .nav-links a[href]').forEach(function (a) {
      add(a, REG.nav[sitePath(a.getAttribute('href'))]);
    });
    document.querySelectorAll('.hero-sidebar a[href]').forEach(function (a) {
      add(a, REG.side[sitePath(a.getAttribute('href'))]);
    });
    document.querySelectorAll('nav.floating-actions a[href]').forEach(function (a) {
      add(a, REG.floating[sitePath(a.getAttribute('href'))]);
    });
    add(document.getElementById('to-top'), 'F-05');
    add(document.querySelector('[data-hub-refresh]'), 'N-15');
    add(document.querySelector('[data-hub-home-settings]'), 'N-16');
    document.querySelectorAll('img[src]').forEach(function (img) {
      add(img, REG.images[sitePath(img.getAttribute('src'))]);
    });
  }

  function render() {
    raf = 0;
    if (!layer) return;
    var html = '';
    var hidden = readHidden();
    var pid = pageId();
    if (!pid || !isHiddenId(pid, hidden)) {
      html += '<span class="hub-ref-id hub-ref-page" title="رقم الصفحة">' + (pid || '—') + '</span>';
    }
    targets.forEach(function (t) {
      if (!t.el.isConnected) return;
      if (isHiddenId(t.id, hidden)) return;
      var r = t.el.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) return;
      if (r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) return;
      var top = Math.max(0, r.top);
      var right = Math.max(0, innerWidth - r.right);
      html +=
        '<span class="hub-ref-id" data-kind="' + t.id.charAt(0) + '" style="top:' + top + 'px;right:' + right + 'px">' +
        t.id + '</span>';
    });
    if (pickMode) {
      html += '<div class="hub-ref-pick-hint">اضغط على أي رقم لإخفائه<button type="button" data-ref-pick-done>تم</button></div>';
    }
    layer.className = pickMode ? 'is-pick' : '';
    layer.innerHTML = html;
  }

  function schedule() {
    if (!raf) raf = requestAnimationFrame(render);
  }

  var collectTimer = 0;
  function recollect() {
    clearTimeout(collectTimer);
    collectTimer = setTimeout(function () {
      collect();
      schedule();
    }, 150);
  }

  function onCopy(e) {
    if (e.target.closest && e.target.closest('[data-ref-pick-done]')) {
      e.preventDefault();
      setPickMode(false);
      return;
    }
    var b = e.target.closest && e.target.closest('.hub-ref-id');
    if (!b) return;
    e.preventDefault();
    e.stopPropagation();
    if (pickMode) {
      var id = b.textContent.trim();
      if (id && id !== '—') hideId(id);
      return;
    }
    try {
      navigator.clipboard && navigator.clipboard.writeText(b.textContent);
    } catch (err) {}
  }

  function show() {
    if (layer || !document.body) return;
    ensureStyle();
    layer = document.createElement('div');
    layer.id = 'hub-ref-ids-layer';
    layer.setAttribute('aria-hidden', 'true');
    layer.addEventListener('click', onCopy, true);
    document.body.appendChild(layer);
    collect();
    render();
    addEventListener('scroll', schedule, true);
    addEventListener('resize', schedule);
    observer = new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        if (layer && layer.contains(muts[i].target)) continue;
        recollect();
        return;
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  function hide() {
    if (!layer) return;
    removeEventListener('scroll', schedule, true);
    removeEventListener('resize', schedule);
    if (observer) observer.disconnect();
    observer = null;
    layer.remove();
    layer = null;
    targets = [];
  }

  /* Toggle button in the dashboard top bar (P-71). Shown to the super admin only. */
  function wireButton() {
    var btn = document.getElementById('btn-ref-ids');
    if (!btn) return;
    if (!isSuperAdmin()) {
      btn.hidden = true;
      return;
    }
    btn.hidden = false;
    var on = !!layer;
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    btn.title = on ? 'إخفاء الأرقام المرجعية' : 'إظهار الأرقام المرجعية';
    btn.innerHTML =
      '<i class="fas ' + (on ? 'fa-eye-slash' : 'fa-hashtag') + '"></i> ' +
      (on ? 'إخفاء الأرقام المرجعية' : 'إظهار الأرقام المرجعية');
    if (!btn.dataset.refWired) {
      btn.dataset.refWired = '1';
      btn.addEventListener('click', function () {
        setVisible(!layer);
      });
    }
  }

  function hideId(id) {
    var h = readHidden();
    if (h.ids.indexOf(id) === -1) h.ids.push(id);
    writeHidden(h);
  }

  function unhideId(id) {
    var h = readHidden();
    h.ids = h.ids.filter(function (x) { return x !== id; });
    writeHidden(h);
  }

  function setKindHidden(kind, hidden) {
    var h = readHidden();
    h.kinds = h.kinds.filter(function (k) { return k !== kind; });
    if (hidden) h.kinds.push(kind);
    writeHidden(h);
  }

  function clearHidden() {
    writeHidden({ kinds: [], ids: [] });
  }

  function setPickMode(on) {
    pickMode = !!on && !!layer;
    schedule();
    emit();
    return pickMode;
  }

  function emit() {
    document.dispatchEvent(new CustomEvent('hub:ref-ids', { detail: { visible: !!layer, pick: pickMode, hidden: readHidden() } }));
  }

  function apply() {
    if (isOn() && isSuperAdmin()) show();
    else hide();
    if (!layer) pickMode = false;
    wireButton();
    emit();
  }

  function setVisible(on) {
    if (on && !isSuperAdmin()) return false;
    try {
      localStorage.setItem(STORAGE_KEY, on ? '1' : '0');
    } catch (e) {}
    apply();
    return !!layer;
  }

  /* Keeps every open tab in sync when the toggle changes in another tab. */
  addEventListener('storage', function (e) {
    if (e.key === STORAGE_KEY || e.key === 'hubUser') apply();
    else if (e.key === HIDDEN_KEY) {
      schedule();
      emit();
    }
  });

  window.HubRefIds = {
    isSuperAdmin: isSuperAdmin,
    isVisible: function () {
      return !!layer;
    },
    setVisible: setVisible,
    toggle: function () {
      return setVisible(!layer);
    },
    pageId: pageId,
    hideAll: function () {
      return setVisible(false);
    },
    setPickMode: setPickMode,
    isPickMode: function () {
      return pickMode;
    },
    getHidden: readHidden,
    hideId: hideId,
    unhideId: unhideId,
    setKindHidden: setKindHidden,
    clearHidden: clearHidden,
    registry: REG
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply);
  else apply();
})();
