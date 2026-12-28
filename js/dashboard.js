(() => {
  const NAV = [
    { key: 'overview', icon: 'fa-satellite-dish', label: 'مركز التحكم' },
    { key: 'operating', icon: 'fa-gears', label: 'آلية تشغيل نايوش هوب | نايوش هوب 360' },
    { key: 'site-settings', icon: 'fa-gear', label: 'إعدادات الموقع' },
    { key: 'clients-mgmt', icon: 'fa-user-tie', label: 'إدارة العملاء' },
    { key: 'roles-permissions', icon: 'fa-shield-halved', label: 'إدارة فريق العمل والصلاحيات' },
    { key: 'staff-admins', icon: 'fa-user-shield', label: 'إدارة الإداريين' },
    { key: 'profiles-360', icon: 'fa-id-badge', label: 'إدارة الملفات الشخصية 360' },
    { key: 'my-account', icon: 'fa-user-gear', label: 'حسابي' },
    { key: 'notifications', icon: 'fa-bell', label: 'مركز إشعارات نايوش هوب' },
    { key: 'side-project-regs', icon: 'fa-inbox', label: 'طلبات تسجيل المشاريع' },
    { key: 'content-articles', icon: 'fa-newspaper', label: 'المقالات الواردة' },
    { key: 'search-admin', icon: 'fa-magnifying-glass', label: 'إدارة محرك البحث' },
    { key: 'rent-admin', icon: 'fa-user-shield', label: 'موافقات المدير الأعلى' },
    { key: 'blueprint', icon: 'fa-sitemap', label: 'دستور المعمارية' },
    { key: 'platforms', icon: 'fa-layer-group', label: 'المنصات | نايوش هوب 360' },
    { key: 'apps', icon: 'fa-cubes', label: 'سجل الأنظمة' },
    { key: 'products', icon: 'fa-boxes-stacked', label: 'عرض المنتجات' },
    { key: 'store', icon: 'fa-bag-shopping', label: 'متجر المبيعات | نايوش هوب 360' },
    { key: 'ads-studio', icon: 'fa-bullhorn', label: 'استوديو الحملات التسويقية', href: 'marketing-campaigns-studio.html' },
    { key: 'events-studio', icon: 'fa-calendar-days', label: 'استوديو الفعاليات الذكي', href: 'events.html' },
    { key: 'identity', icon: 'fa-id-card', label: 'هوية نايوش' },
    { key: 'organization', icon: 'fa-code-branch', label: 'الفروع | نايوش هوب 360' },
    { key: 'incubators', icon: 'fa-building', label: 'الحاضنات' },
    { key: 'wallet', icon: 'fa-coins', label: 'محفظة النقاط' },
    { key: 'packages-points', icon: 'fa-box-open', label: 'باقات الاشتراك والنقاط' },
    { key: 'core', icon: 'fa-brain', label: 'العقل المركزي' },
    { key: 'governance', icon: 'fa-scale-balanced', label: 'الحوكمة' },
    { key: 'info-security', icon: 'fa-shield-halved', label: 'أمن المعلومات' },
    { key: 'data-governance', icon: 'fa-database', label: 'حوكمة البيانات' },
    { key: 'systems-automation', icon: 'fa-robot', label: 'أتمتة الأنظمة' },
    { key: 'workforce', icon: 'fa-users-gear', label: 'القوى العاملة' },
    { key: 'systems', icon: 'fa-store', label: 'سوق الأنظمة' },
    { key: 'tasks', icon: 'fa-clipboard-list', label: 'المهام' },
    { key: 'measurement', icon: 'fa-chart-simple', label: 'القياس' },
    { key: 'reports', icon: 'fa-scroll', label: 'التقارير' },
    { key: 'integration', icon: 'fa-plug', label: 'بوابات التكامل' },
    { key: 'settings', icon: 'fa-sliders', label: 'إعدادات النظام' },
  ];

  const TITLES = {
    overview: ['مركز التحكم العالمي', 'مؤشرات قابلة للنقر · يتطلب إجراء · مصدر · سجل عمليات'],
    operating: ['آلية تشغيل نايوش هوب | نايوش هوب 360', 'اشتراكات · مكاتب · خدمات موحّدة · نشاط · تدقيق'],
    core: ['العقل المركزي', 'قرارات · توصيات · رؤى · تنبؤات · شذوذ · قواعد · تنفيذ · موافقات'],
    tasks: ['إدارة المهام', 'إدارة كاملة · مصدر · تدقيق · لوحة حالات · يتطلب إجراء'],
    measurement: ['القياس الموحّد', 'درجات · مؤشرات بصيغة · إعادة حساب موثّقة'],
    reports: ['مركز التقارير', 'توليد · عرض · تصدير JSON · جدول · تدقيق'],
    integration: ['بوابات التكامل', 'موصلات · مزامنة · بوابة واجهات · فحص · تدقيق'],
    // Legacy alias kept for old links/notifications → normalized to clients-mgmt
    'posha-clients': ['إدارة العملاء', 'العملاء · الطلبات · الدعم · الفواتير · التنبيهات من مكان واحد'],
    'site-settings': ['إعدادات الموقع', 'إدارة إعدادات المنصة والمتاجر والطلبات والدفع والإعلانات والتكاملات والأمان من مكان واحد'],
    'clients-mgmt': ['إدارة العملاء', 'العملاء · الطلبات · الدعم · الفواتير · التنبيهات من مكان واحد'],
    'roles-permissions': ['إدارة فريق العمل والصلاحيات', 'عيّن المسؤولين عن إدارة نايوش هوب وأنظمتها، وحدد لكل شخص مكان عمله ودوره والصلاحيات المسموح بها.'],
    'staff-admins': ['إدارة الإداريين', 'إدارة من لديهم صلاحيات تشغيلية · نايوش وجهات خارجية · صلاحيات حقيقية · تدقيق'],
    'profiles-360': [
      'إدارة الملفات الشخصية 360',
      'ملف الشخص الكامل · المعاملات والحجوزات والدعم · ملخص للمتابعة · إجراءات تشغيلية — منفصل عن إدارة العملاء',
    ],
    'my-account': ['حسابي', 'بيانات حسابي · الأمان وكلمة المرور'],
    notifications: ['مركز إشعارات نايوش هوب', 'مصدر واضح · سبب · إجراء · طلب مرتبط'],
    'side-project-regs': ['طلبات تسجيل المشاريع', 'صندوق الوارد · متابعة · تواصل · تدقيق'],
    'content-articles': ['المقالات الواردة', 'مراجعة · اعتماد · نشر · تشغيلات سير العمل'],
    'search-admin': [
      'إدارة محرك البحث',
      'لوحة التحكم لنفس محرك البحث الشامل في صفحة البحث العامة — مصدر حقيقة موحّد للفهرس والنوايا والقوائم السريعة.',
    ],
    'rent-admin': ['موافقات المدير الأعلى', 'مراجعة واعتماد العمليات الحساسة قبل التنفيذ'],
    blueprint: ['دستور المعمارية الإمبراطورية', 'هوب مركزي — طبقات · محاور · أول 6 أشهر'],
    platforms: ['المنصات | نايوش هوب 360', 'المنصات التي تشغّل هوب — من الدماغ المركزي إلى الإدارة العليا'],
    apps: ['سجل أنظمة هوب', 'أي نظام نايوش يمكنه الظهور هنا والارتباط بالتشغيل الموحّد'],
    products: ['عرض المنتجات', 'بحث · علامة · سعر · مخزون · حركة البيع'],
    store: ['متجر المبيعات | نايوش هوب 360', 'باقات البيع · طلبات · نقاط المحفظة'],
    'ads-studio': ['استوديو الحملات التسويقية', 'نسخة ERP كاملة — حملات · تسجيل · مقاطع · نشر'],
    'events-studio': ['استوديو الفعاليات الذكي', 'نسخة ERP كاملة — فعاليات · بث · ورش · إدارة'],
    identity: ['هوية نايوش', 'إدارة الهوية · الدخول الموحد · التحقق الثنائي · ربط الصلاحيات المركزية'],
    organization: ['الفروع | نايوش هوب 360', 'إدارة فروع نايوش حسب الدول ومتابعة بيانات كل فرع.'],
    incubators: ['إدارة الحاضنات', 'حاضنات قطاعية · منصات · مكاتب · أعضاء'],
    wallet: ['اقتصاد النقاط', 'شحن · استهلاك · تسعير · فواتير'],
    'packages-points': [
      'باقات الاشتراك والنقاط',
      'باقات · عمليات دفع · أرصدة · أسعار الخدمات · تدقيق إداري',
    ],
    governance: ['الحوكمة المؤسسية 360', 'أشخاص · سياسات · امتثال · جودة · عقود · مكافآت · موافقات · تدقيق'],
    'info-security': ['أمن المعلومات', 'حماية · إدارة · حوادث · مخاطر · ضوابط · تقارير'],
    'data-governance': ['حوكمة البيانات', 'كتالوج · مصادر · جودة · رحلة البيانات · سياسات · اعتمادات'],
    'systems-automation': ['أتمتة الأنظمة', 'إنشاء · تشغيل · قوالب · سجل عمليات · اتصالات'],
    workforce: ['القوى العاملة', 'موظفين أولاً · بحث وفلاتر · ترقيم الصفحات · ملف موظف · مكافآت واعتماد · مزامنة الموارد البشرية'],
    systems: ['سوق الأنظمة التشغيلية', 'إضافة · تعديل فعلي · مستخدمون · اشتراك · تكاملات · سجل تغييرات'],
    settings: ['إعدادات النظام', 'مركز التحكم في إعدادات المنصة: عامة · مستخدمون · متجر · طلبات · أمان · سجل التغييرات'],
  };

  const token = localStorage.getItem('hubAuthToken') || sessionStorage.getItem('hubAuthToken');
  const rawUser = localStorage.getItem('hubUser') || sessionStorage.getItem('hubUser');
  const dashNext = 'dashboard.html' + (location.hash || '');
  if (!token || !rawUser) {
    window.location.replace('login.html?next=' + encodeURIComponent(dashNext));
    return;
  }

  let user;
  try {
    user = JSON.parse(rawUser);
  } catch {
    window.location.replace('login.html?next=' + encodeURIComponent(dashNext));
    return;
  }

  // CLIENT / غير موظف — ممنوع دخول غرفة العمليات حتى بالرابط المباشر
  const dashGate =
    window.HubAuth?.canAccessDashboard?.(user) ||
    (user.role === 'customer' || user.role === 'client' || user.role === 'client_user'
      ? { ok: false, redirect: 'client.html', message: 'ليس لديك صلاحية للوصول إلى هذه الصفحة.' }
      : { ok: true });
  if (!dashGate.ok) {
    const reason = dashGate.reason || '';
    // No session / login required → Login, not the permission page
    if (reason === 'login' || !token) {
      window.location.replace('login.html?next=' + encodeURIComponent(dashNext));
      return;
    }
    try {
      sessionStorage.setItem('hubAuthFlash', dashGate.message || 'ليس لديك صلاحية للوصول إلى هذه الصفحة.');
    } catch (_) {}
    window.location.replace(dashGate.redirect || 'client.html');
    return;
  }

  const $ = (sel, root = document) => root.querySelector(sel);
  const root = $('#panel-root');
  const toastEl = $('#toast');
  const normalizePanelKey = (key) => {
    // Merge legacy «عملاء هوب» (#posha-clients) into unified «إدارة العملاء»
    if (key === 'posha-clients') return 'clients-mgmt';
    return key;
  };
  let current = (() => {
    const raw = (location.hash || '').replace(/^#/, '') || 'overview';
    const key = raw.split('?')[0].split('&')[0] || 'overview';
    return normalizePanelKey(key);
  })();
  if (!TITLES[current]) current = 'overview';
  // Rewrite bookmark/notification hashes so the URL matches the single page
  if ((location.hash || '').replace(/^#/, '').split('?')[0] === 'posha-clients') {
    try {
      history.replaceState(null, '', '#clients-mgmt');
    } catch (_) {
      location.hash = 'clients-mgmt';
    }
  }
  let reportTab = 'daily';
  let govTab = 'policies';

  const rowActs = (entity, id) => (window.HubActions ? window.HubActions.rowHtml(entity, id) : '');
  const pageActs = (entity, label) => (window.HubActions ? window.HubActions.toolbarHtml(entity, label) : '');
  const metaHead = () => (window.HubActions?.metaColumnsHeader ? window.HubActions.metaColumnsHeader() : '');
  const metaCells = (item) => (window.HubActions?.metaCells ? window.HubActions.metaCells(item) : '');

  const esc = (v = '') =>
    String(v)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  /** عملة موحّدة بالدولار — مثال: 400$ */
  const money = (n) =>
    window.HubCurrency?.format ? window.HubCurrency.format(n) : `${Number(n) || 0}$`;

  const fmtTime = (iso) => {
    if (window.HubFormat?.formatDateTime) return window.HubFormat.formatDateTime(iso);
    try {
      const s = HubStore.getSettings?.() || {};
      return new Date(iso).toLocaleString(s.dateFormat || 'en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        numberingSystem: 'latn',
        timeZone: s.timezone || 'Asia/Riyadh',
      });
    } catch {
      return iso;
    }
  };

  const toast = (msg) => {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toastEl.classList.remove('show'), 2600);
  };

  const badgeStatus = (status) => {
    const map = {
      executed: 'badge-black',
      pending: 'badge-red',
      waiting: 'badge-red',
      active: 'badge-black',
      draft: 'badge-gray',
      online: 'badge-black',
      degraded: 'badge-red',
      offline: 'badge-red',
      connected: 'badge-black',
      partial: 'badge-red',
      disconnected: 'badge-gray',
      warning: 'badge-red',
      critical: 'badge-red',
      open: 'badge-red',
      investigating: 'badge-gray',
      closed: 'badge-black',
      todo: 'badge-gray',
      in_progress: 'badge-red',
      blocked: 'badge-red',
      done: 'badge-black',
      ready: 'badge-black',
      building: 'badge-red',
      planned: 'badge-gray',
      queued: 'badge-gray',
      deferred: 'badge-outline',
      stopped: 'badge-red',
      beta: 'badge-gray',
      paused: 'badge-gray',
      scheduled: 'badge-red',
      review: 'badge-red',
      failed: 'badge-red',
      passed: 'badge-black',
      success: 'badge-black',
      completed: 'badge-black',
      inactive: 'badge-gray',
      enabled: 'badge-black',
      disabled: 'badge-gray',
      قادمة: 'badge-black',
      منتهية: 'badge-gray',
      مسودة: 'badge-red',
      مكتمل: 'badge-black',
      عالي: 'badge-red',
      عاجل: 'badge-red',
      متوسط: 'badge-gray',
    };
    const key = String(status || '').toLowerCase().replace(/\s+/g, '_');
    const label = window.HubI18n?.status?.(status) || status;
    return `<span class="badge ${map[key] || map[status] || 'badge-outline'}">${esc(label)}</span>`;
  };

  const bar = (pct) => `<div class="bar"><i style="width:${Math.max(0, Math.min(100, pct))}%"></i></div>`;

  // —— Auth UI
  $('#user-name').textContent = user.name || user.email || 'مستخدم';
  $('#user-role').textContent = window.HubI18n?.role?.(user.role) ||
    (user.role === 'supreme_leader'
      ? 'القائد الأعلى'
      : user.role === 'chief_engineer'
        ? 'المهندسة مليكة'
        : user.role === 'customer'
          ? 'عميل'
          : user.role === 'platform_owner'
            ? 'صاحب منصة'
            : user.role || 'عضو');

  $('#logout-btn').onclick = async () => {
    try {
      if (window.HubAuth?.clearSessionAsync) await window.HubAuth.clearSessionAsync();
      else if (window.HubAuth?.clearSession) window.HubAuth.clearSession();
      else {
        localStorage.removeItem('hubAuthToken');
        localStorage.removeItem('hubUser');
        sessionStorage.removeItem('hubAuthToken');
        sessionStorage.removeItem('hubUser');
      }
    } catch (_) {}
    window.location.href = 'login.html';
  };

  $('#btn-reset').onclick = () => {
    if (!confirm('تصفير كل بيانات غرفة العمليات وإعادة البذرة الأولية؟')) return;
    HubStore.reset();
    toast('تمت إعادة تهيئة المنصة');
    render();
  };

  $('#btn-recalc').onclick = () => {
    HubStore.tickProductivity();
    HubStore.recalculateMeasurement();
    HubStore.pingGateway();
    toast('أُعيد حساب القياس والإنتاجية');
    render();
  };

  let idleWatch = null;
  let syncWatch = null;
  let lastActivityAt = Date.now();
  const markActivity = () => {
    lastActivityAt = Date.now();
  };
  document.addEventListener('pointerdown', markActivity);
  document.addEventListener('keydown', markActivity);

  const applyDashboardChrome = () => {
    const s = HubStore.getSettings?.() || {};
    const brandStrong = document.querySelector('.sidebar-brand strong');
    const brandSpan = document.querySelector('.sidebar-brand span');
    const brandImg = document.querySelector('.sidebar-brand img');
    const preferAr = String(s.locale || 'ar').toLowerCase().startsWith('ar');
    if (brandStrong) {
      brandStrong.textContent = preferAr
        ? s.orgNameAr || s.orgNameEn || 'نايوش هوب'
        : s.orgNameEn || s.orgNameAr || 'NAIOSH HUB';
    }
    if (brandSpan) brandSpan.textContent = s.orgTagline || '360 · إمبراطوري';
    if (brandImg && s.logoMain) brandImg.src = s.logoMain;

    const rootStyle = document.documentElement.style;
    if (s.primaryColor) {
      rootStyle.setProperty('--red', s.primaryColor);
      rootStyle.setProperty('--hub-brand-primary', s.primaryColor);
    }
    if (s.secondaryColor) rootStyle.setProperty('--hub-brand-secondary', s.secondaryColor);
    if (s.accentColor) {
      rootStyle.setProperty('--red-dark', s.accentColor);
      rootStyle.setProperty('--hub-brand-accent', s.accentColor);
    }
    if (s.bgColor) rootStyle.setProperty('--hub-brand-bg', s.bgColor);
    if (s.textColor) rootStyle.setProperty('--hub-brand-text', s.textColor);
    if (s.surfaceColor) rootStyle.setProperty('--hub-brand-surface', s.surfaceColor);
    if (s.faviconUrl) {
      let fav = document.querySelector('link[rel="icon"]');
      if (!fav) {
        fav = document.createElement('link');
        fav.rel = 'icon';
        document.head.appendChild(fav);
      }
      fav.href = s.faviconUrl;
    }

    document.body.classList.toggle('hub-compact-sidebar', !!s.compactSidebar);
    document.body.classList.toggle('hub-reduce-motion', !!s.reduceMotion);
    document.body.classList.toggle('hub-ai-off', s.aiAssistantEnabled === false);

    const main = document.querySelector('.main');
    let banner = document.getElementById('hub-maintenance-banner');
    if (s.maintenanceMode) {
      if (!banner && main) {
        banner = document.createElement('div');
        banner.id = 'hub-maintenance-banner';
        banner.className = 'hub-maintenance-banner';
        banner.setAttribute('role', 'status');
        main.insertBefore(banner, main.firstChild);
      }
      if (banner) {
        banner.innerHTML = `<i class="fas fa-triangle-exclamation"></i> <strong>وضع الصيانة</strong> — ${esc(
          s.maintenanceMessage || 'المنصة تحت الصيانة'
        )}`;
      }
    } else if (banner) {
      banner.remove();
    }

    if (idleWatch) {
      clearInterval(idleWatch);
      idleWatch = null;
    }
    const sessionMs = Math.max(5, Number(s.sessionMinutes) || 480) * 60 * 1000;
    if (s.autoLogoutIdle) {
      idleWatch = setInterval(() => {
        if (Date.now() - lastActivityAt > sessionMs) {
          $('#logout-btn')?.click();
        }
      }, 15000);
    }

    if (syncWatch) {
      clearInterval(syncWatch);
      syncWatch = null;
    }
    const syncMins = Number(s.autoSyncMinutes) || 0;
    if (syncMins > 0 && HubStore.syncAllSystems) {
      syncWatch = setInterval(() => {
        HubStore.syncAllSystems();
      }, syncMins * 60 * 1000);
    }
  };

  $('#mobile-toggle').onclick = () => document.body.classList.toggle('nav-open');

  document.addEventListener('click', (e) => {
    if (!document.body.classList.contains('nav-open')) return;
    if (e.target.closest('.sidebar') || e.target.closest('#mobile-toggle')) return;
    document.body.classList.remove('nav-open');
  });

  // —— Nav
  const STAFF_ONLY_NAV = new Set([
    'site-settings',
    'clients-mgmt',
    'roles-permissions',
    'staff-admins',
    'profiles-360',
    'my-account',
    'rent-admin',
    'identity',
    'search-admin',
    'side-project-regs',
    'content-articles',
    'settings',
    'packages-points',
  ]);
  const buildVisibleNav = () => {
    let list =
      user.role === 'customer' || user.role === 'client' || user.role === 'client_user'
        ? NAV.filter((n) => !STAFF_ONLY_NAV.has(n.key) && !n.href)
        : NAV.slice();
    try {
      const allowed = window.HubTeamOpsUI?.allowedPanelsForUser?.(user);
      if (allowed instanceof Set) {
        list = list.filter((n) => allowed.has(n.key));
      }
    } catch (_) {}
    return list;
  };

  let haNavBadge = { awaiting: 0, newer: 0, loaded: false };

  const canSeeHaBadge = () => {
    try {
      return !!window.HubHigherApprovals?.canDecide?.(user);
    } catch {
      return false;
    }
  };

  const refreshHaNavBadge = async ({ force = false } = {}) => {
    if (!canSeeHaBadge()) {
      haNavBadge = { awaiting: 0, newer: 0, loaded: true };
      return haNavBadge;
    }
    try {
      const res = await fetch(`/api/hub/higher-approvals/kpis?t=${Date.now()}`, {
        headers: { Accept: 'application/json' },
        credentials: 'same-origin',
        cache: 'no-store',
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok || j.ok === false) return haNavBadge;
      const awaiting = Number(j.kpis?.awaitingDecision ?? j.kpis?.pending ?? 0) || 0;
      // Prefer local list for "new" count — do NOT hydrate on every badge poll
      // (hydrate → save → hub-higher-approvals-changed → full render = flicker loop).
      let newer = 0;
      try {
        if (force) {
          await window.HubHigherApprovals?.hydrateFromServer?.({ force: true });
        }
        const seenAt = window.HubHigherApprovalsUI?.getSeenAt?.() || 0;
        newer = (window.HubHigherApprovals?.list?.() || []).filter((r) => {
          if (!(r.status === 'pending_review' || r.status === 'under_review')) return false;
          const created = Date.parse(r.createdAt || '') || 0;
          return created > seenAt;
        }).length;
      } catch (_) {}
      const prev = haNavBadge.awaiting;
      haNavBadge = { awaiting, newer, loaded: true, changed: prev !== awaiting };
      return haNavBadge;
    } catch (_) {
      return haNavBadge;
    }
  };

  const renderNav = () => {
    const visibleNav = buildVisibleNav();
    const showHa = canSeeHaBadge();
    $('#sidebar-nav').innerHTML = visibleNav.map((n) => {
      const href = n.key === 'rent-admin' ? `#rent-admin?new=1` : (n.href || `#${n.key}`);
      const active = n.key === current ? 'active' : '';
      let badge = '';
      if (n.key === 'rent-admin' && showHa && haNavBadge.awaiting > 0) {
        const title = haNavBadge.newer > 0
          ? `${haNavBadge.awaiting} بانتظار قرارك · ${haNavBadge.newer} جديدة`
          : `${haNavBadge.awaiting} بانتظار قرارك`;
        badge = `<span class="nav-ha-badge ${haNavBadge.newer > 0 ? 'is-hot' : ''}" title="${esc(title)}">${haNavBadge.awaiting}</span>`;
      }
      return `<a href="${href}" data-panel="${n.key}" ${n.href ? 'data-external="1"' : ''} class="${active}"><i class="fas ${n.icon}"></i> <span class="nav-label">${n.label}</span>${badge}</a>`;
    }).join('');
    $('#sidebar-nav').onclick = (e) => {
      const a = e.target.closest('a[data-panel]');
      if (!a) return;
      if (a.dataset.external === '1') {
        try {
          const ret = studioReturnTarget();
          sessionStorage.setItem('hubStudioEntry', 'admin');
          sessionStorage.setItem('hubStudioReturn', ret);
          localStorage.setItem('hubStudioReturn', ret);
        } catch (_) {}
        document.body.classList.remove('nav-open');
        return;
      }
      e.preventDefault();
      if (a.dataset.panel === 'rent-admin') {
        try {
          window.HubHigherApprovalsUI?.preferNew?.();
          history.replaceState(null, '', '#rent-admin?new=1');
        } catch (_) {}
      }
      activate(a.dataset.panel);
      document.body.classList.remove('nav-open');
    };

    const tl = HubStore.get().timeline;
    const p0 = HubStore.get().empire?.priorities?.[0];
    const phaseAxis = p0
      ? window.HubI18n?.displayName?.(p0) || window.HubI18n?.label?.(p0.axis || p0.axisKey) || p0.axis || p0.axisKey
      : tl.phase1.name;
    const phaseProgress = p0 ? p0.progress : tl.phase1.progress;
    $('#sidebar-phase').innerHTML = `
      <strong>أول 6 أشهر</strong>
      <div>${p0 ? `أولوية ${p0.order}: ${esc(phaseAxis)} · ${phaseProgress}%` : `${esc(phaseAxis)} · ${phaseProgress}%`}</div>
      ${bar(phaseProgress)}
    `;
  };

  const studioReturnTarget = () => {
    const from = current && current !== 'ads-studio' && current !== 'events-studio' ? current : 'overview';
    return `dashboard.html#${from}`;
  };

  const activate = (key) => {
    key = normalizePanelKey(key);
    // الاستوديوهات تُفتح صفحات كاملة — لا تُعرض داخل لوحة التحكم
    if (key === 'ads-studio' || key === 'events-studio') {
      try {
        const allowed = window.HubTeamOpsUI?.allowedPanelsForUser?.(user);
        if (allowed instanceof Set && !allowed.has(key)) {
          toast?.('ليس لديك صلاحية لفتح هذا الاستوديو.');
          key = 'overview';
        } else {
          if (window.HubSettingsCenter?.isDirty?.(root) && !confirm('لديك تغييرات غير محفوظة. هل تريد المغادرة دون حفظها؟')) {
            return;
          }
          const ret = studioReturnTarget();
          sessionStorage.setItem('hubStudioEntry', 'admin');
          sessionStorage.setItem('hubStudioReturn', ret);
          localStorage.setItem('hubStudioReturn', ret);
          window.location.href = key === 'ads-studio' ? 'marketing-campaigns-studio.html' : 'events.html';
          return;
        }
      } catch (_) {
        window.location.href = key === 'ads-studio' ? 'marketing-campaigns-studio.html' : 'events.html';
        return;
      }
    }
    let next = TITLES[key] ? key : 'overview';
    try {
      const allowed = window.HubTeamOpsUI?.allowedPanelsForUser?.(user);
      if (allowed instanceof Set && !allowed.has(next)) {
        next = allowed.has('overview') ? 'overview' : [...allowed][0] || 'overview';
        toast?.('ليس لديك صلاحية لفتح هذا القسم.');
      }
    } catch (_) {}
    if (
      current === 'settings' &&
      next !== 'settings' &&
      window.HubSettingsCenter?.isDirty?.(root) &&
      !confirm('لديك تغييرات غير محفوظة. هل تريد المغادرة دون حفظها؟')
    ) {
      return;
    }
    current = next;
    if (current === 'rent-admin' && !String(location.hash || '').includes('apr=')) {
      history.replaceState(null, '', `#rent-admin?new=1`);
    } else {
      history.replaceState(null, '', `#${current}`);
    }
    $('#page-title').textContent = TITLES[current][0];
    $('#page-sub').textContent = TITLES[current][1];
    renderNav();
    applyDashboardChrome();
    render();
    if (current === 'rent-admin') {
      try {
        // Allow one fresh hydrate for this visit (not on every re-render).
        window.HubHigherApprovalsUI?.resetHydrateKick?.();
        window.HubHigherApprovalsUI?.preferNew?.();
        // Mark inbox as visited for "new" pills only — pending badge stays until decide.
        setTimeout(() => {
          try {
            window.HubHigherApprovalsUI?.markInboxVisited?.();
            refreshHaNavBadge({ force: false }).then(() => renderNav());
          } catch (_) {}
        }, 2500);
      } catch (_) {}
    }
  };

  // —— Panels
  const renderOverview = () => {
    if (window.HubOverview?.render) {
      return HubOverview.render({ user, toast, esc, bar, badgeStatus, fmtTime });
    }
    return '<div class="empty">تعذر تحميل مركز التحكم</div>';
  };

  const renderBlueprint = () => {
    const bp = window.EmpireBlueprint;
    const e = HubStore.get().empire;
    const i18n = window.HubI18n;
    if (!bp) return `<article class="card"><p>تعذّر تحميل دستور المعمارية.</p></article>`;
    const layerTitle = (l) => i18n?.displayName?.(l) || l.nameAr || l.name;
    const moduleTitle = (m) => {
      const fromBp = bp.corePlatform?.find((x) => x.id === m.id);
      return (
        i18n?.label?.(m.name, m.nameAr || fromBp?.nameAr) ||
        m.nameAr ||
        fromBp?.nameAr ||
        m.name
      );
    };
    const moduleDesc = (m) => {
      const fromBp = bp.corePlatform?.find((x) => x.id === m.id);
      return m.descAr || fromBp?.descAr || m.nameAr || '';
    };
    const axisTitle = (a) => i18n?.displayName?.(a) || a.nameAr || a.name;
    const priorityAxis = (p) => {
      if (p.axis && i18n?.hasArabic?.(p.axis)) return p.axis;
      return i18n?.label?.(p.axisKey || p.axis, p.axis) || p.axis;
    };
    const docTitle = (d) => {
      if (d.nameAr && i18n?.hasArabic?.(d.nameAr)) return d.nameAr;
      return i18n?.label?.(d.name, d.nameAr || d.name) || d.nameAr || d.name;
    };
    return `
      <article class="card empire-verdict">
        <h3><span class="title-left"><i class="fas fa-crown icon"></i> ${esc(bp.philosophy.title)}</span></h3>
        <p class="lead">${esc(bp.philosophy.subtitle)}</p>
        <p>${esc(bp.philosophy.verdict)}</p>
        <p class="muted">${esc(bp.philosophy.capitalMetaphor)}</p>
      </article>
      <h3 class="section-label">طبقات التشغيل</h3>
      <div class="phase-cards">
        ${bp.fiveLayers
          .map(
            (l) => `<article class="phase-card">
              <h4>${esc(layerTitle(l))}</h4>
              <ul>${l.items.map((i) => `<li>${esc(i18n?.label?.(i, i) || i)}</li>`).join('')}</ul>
            </article>`
          )
          .join('')}
      </div>
      <h3 class="section-label">النواة المشتركة — لا نظام قبل اكتمالها</h3>
      <div class="table-wrap"><table class="data">
        <thead><tr><th>المكوّن</th><th>الوصف</th><th>الحالة</th><th>التقدم</th><th></th></tr></thead>
        <tbody>
          ${e.coreModules
            .map(
              (m) => `<tr>
                <td><strong>${esc(moduleTitle(m))}</strong></td>
                <td>${esc(moduleDesc(m))}</td>
                <td>${badgeStatus(m.status)}</td>
                <td style="min-width:120px">${bar(m.progress)} <small>${m.progress}%</small></td>
                <td><button class="btn btn-sm btn-primary" data-action="advance-core" data-id="${m.id}" title="تقدّم">تقدّم</button></td>
              </tr>`
            )
            .join('')}
        </tbody>
      </table></div>
      <h3 class="section-label">أول 6 أشهر — أولويات المبرمجين</h3>
      <div class="table-wrap"><table class="data">
        <thead><tr><th>#</th><th>المحور</th><th>ملاحظة</th><th>الحالة</th><th>التقدم</th><th></th></tr></thead>
        <tbody>
          ${e.priorities
            .map(
              (p) => `<tr>
                <td>${p.order}</td>
                <td><strong>${esc(priorityAxis(p))}</strong></td>
                <td>${esc(p.note)}</td>
                <td>${badgeStatus(p.status)}</td>
                <td style="min-width:120px">${bar(p.progress)} <small>${p.progress}%</small></td>
                <td><button class="btn btn-sm btn-dark" data-action="advance-priority" data-id="${p.order}" title="دفع">دفع</button></td>
              </tr>`
            )
            .join('')}
        </tbody>
      </table></div>
      <h3 class="section-label">12 محورًا رئيسيًا</h3>
      <div class="axis-grid">
        ${bp.twelveAxes
          .map((a) => {
            const st = e.axes.find((x) => x.id === a.id);
            return `<article class="axis-card">
              <div class="axis-num">0${a.priority}</div>
              <h4>${esc(axisTitle(a))}</h4>
              <div>${bar(st?.progress || 0)}</div>
              <ul>${a.components.slice(0, 4).map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
              ${badgeStatus(st?.status || 'planned')}
            </article>`;
          })
          .join('')}
      </div>
      <div class="grid-2" style="margin-top:14px">
        <article class="card">
          <h3><span class="title-left"><i class="fas fa-folder-tree icon"></i> شجرة المنصة</span></h3>
          <ul class="stack-tree">
            ${bp.stackTree
              .map(
                (n) =>
                  `<li><strong>${esc(i18n?.displayName?.(n) || n.nameAr)}</strong><em>${n.children.map((c) => i18n?.label?.(c, c) || c).join(' · ')}</em></li>`
              )
              .join('')}
          </ul>
        </article>
        <article class="card">
          <h3><span class="title-left"><i class="fas fa-file-lines icon"></i> وثائق قبل الكود</span></h3>
          <div class="table-wrap"><table class="data">
            <thead><tr><th>الوثيقة</th><th>الحالة</th></tr></thead>
            <tbody>
              ${e.docs.map((d) => `<tr><td>${esc(docTitle(d))}</td><td>${badgeStatus(d.status)}</td></tr>`).join('')}
            </tbody>
          </table></div>
          <p class="muted" style="margin-top:10px">لا تسويق ولا ذكاء اصطناعي قبل اكتمال الأساسات (النواة ← الهوية ← الهيكل ← الأدوار ← لوحة التحكم ← بوابة الربط).</p>
        </article>
      </div>
    `;
  };

  const renderIdentity = () => {
    if (window.HubIdentityUI?.render) {
      return HubIdentityUI.render({ user, toast, esc, fmtTime });
    }
    return '<div class="empty">تعذر تحميل وحدة هوية نايوش</div>';
  };

  const branchCountryLabel = (branch, countries = []) => {
    if (branch?.country) return branch.country;
    const code = String(branch?.code || '').toUpperCase();
    const hit = (countries || []).find((c) => String(c.code || '').toUpperCase() === code);
    if (hit) return hit.name || hit.nameAr || code;
    if (code === 'HQ') return 'عالمي';
    return branch?.nameAr || branch?.name || '—';
  };

  const incubatorsForBranch = (branch, org) => {
    const all = org?.incubators || [];
    if (!branch) return [];
    const linked = all.filter(
      (i) =>
        String(i.branchId || '') === String(branch.id) ||
        (branch.code && String(i.branchCode || '').toUpperCase() === String(branch.code).toUpperCase()) ||
        (branch.nameAr && (i.branch === branch.nameAr || i.branchName === branch.nameAr)) ||
        (branch.name && (i.branch === branch.name || i.branchName === branch.name))
    );
    if (linked.length) return linked;
    const pool = (org?.worldBranches || []).filter((b) => String(b.code || '').toUpperCase() !== 'HQ');
    const idx = pool.findIndex((b) => String(b.id) === String(branch.id));
    if (idx < 0 || !pool.length) return [];
    return all.filter((i) => Number(i.num || 0) % pool.length === idx);
  };

  const renderOrganization = () => {
    const org = HubStore.get().empire.organization;
    const countries = org.countries || [];
    const branches = org.worldBranches || [];
    const countryFilter = sessionStorage.getItem('hubBranchesCountryFilter') || '';
    const q = (sessionStorage.getItem('hubBranchesSearch') || '').trim().toLowerCase();
    const filtered = branches.filter((b) => {
      const country = branchCountryLabel(b, countries);
      if (countryFilter && country !== countryFilter && String(b.code || '').toUpperCase() !== countryFilter.toUpperCase()) {
        return false;
      }
      if (!q) return true;
      const hay = [b.nameAr, b.nameEn, b.name, b.code, b.erpCode, country, b.manager, b.assignee]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
    const countryOptions = countries
      .map((c) => c.name || c.nameAr)
      .filter(Boolean)
      .filter((v, i, arr) => arr.indexOf(v) === i);
    return `
      <div class="branches-admin" data-branches-admin>
        <div class="toolbar branches-admin-toolbar">
          ${pageActs('branches', 'إضافة فرع')}
          <div class="field">
            <label>بحث</label>
            <input id="br-search" type="search" placeholder="اسم الفرع أو الكود…" value="${esc(sessionStorage.getItem('hubBranchesSearch') || '')}" />
          </div>
          <div class="field">
            <label>الدولة</label>
            <select id="br-country-filter">
              <option value="">كل الدول</option>
              ${countryOptions
                .map(
                  (name) =>
                    `<option value="${esc(name)}" ${name === countryFilter ? 'selected' : ''}>${esc(name)}</option>`
                )
                .join('')}
            </select>
          </div>
          <button type="button" class="btn btn-ghost" data-action="branches-apply-filters"><i class="fas fa-filter"></i> تصفية</button>
          <button type="button" class="btn btn-ghost" data-action="branches-clear-filters">مسح</button>
        </div>
        <div class="kpi-grid branches-admin-kpis">
          <article class="kpi"><span>الفروع</span><strong>${branches.length}</strong><small>سجل دائم</small></article>
          <article class="kpi"><span>المعروضة</span><strong>${filtered.length}</strong><small>بعد التصفية</small></article>
          <article class="kpi"><span>الدول</span><strong>${countries.length}</strong><small>مرتبطة بالفروع</small></article>
          <article class="kpi"><span>الحاضنات</span><strong>${(org.incubators || []).length}</strong><small>تُدار من صفحتها</small></article>
        </div>
        <article class="card branches-admin-card">
          <h3><span class="title-left"><i class="fas fa-code-branch icon"></i> سجل الفروع</span></h3>
          <div class="table-wrap branches-admin-table-wrap">
            <table class="data branches-admin-table">
              <thead>
                <tr>
                  <th>اسم الفرع</th>
                  <th>الدولة</th>
                  <th>كود الفرع</th>
                  <th>مدير الفرع</th>
                  <th>الحالة</th>
                  <th>الحاضنات</th>
                  <th>الإجراءات</th>
                </tr>
              </thead>
              <tbody>
                ${
                  filtered.length
                    ? filtered
                        .map((b) => {
                          const country = branchCountryLabel(b, countries);
                          const manager = b.manager || b.assignee || '—';
                          const incCount = incubatorsForBranch(b, org).length;
                          return `<tr data-branch-id="${esc(b.id)}">
                            <td><strong>${esc(b.nameAr || b.name || '—')}</strong>${b.type ? `<small class="branches-admin-sub">${esc(b.type)}</small>` : ''}</td>
                            <td>${esc(country)}</td>
                            <td><code>${esc(b.code || b.erpCode || '—')}</code></td>
                            <td>${esc(manager)}</td>
                            <td>${badgeStatus(b.status || 'active')}</td>
                            <td>
                              <span class="branches-admin-inc-count">${incCount}</span>
                              <button type="button" class="btn btn-ghost btn-sm" data-action="branch-view-incubators" data-id="${esc(b.id)}" data-name="${esc(b.nameAr || b.name || '')}" data-code="${esc(b.code || '')}" title="عرض الحاضنات">عرض الحاضنات</button>
                            </td>
                            <td class="branches-admin-acts">${rowActs('branches', b.id)}</td>
                          </tr>`;
                        })
                        .join('')
                    : `<tr><td colspan="7" class="empty">لا فروع مطابقة — استخدم «إضافة فرع» أو امسح التصفية</td></tr>`
                }
              </tbody>
            </table>
          </div>
        </article>
      </div>
    `;
  };

  const renderPlatforms = () => {
    const list = window.HubSovereignPlatforms?.list || HubStore.get().empire.organization.platforms || [];
    const custom = HubStore.get().empire.organization.platforms || [];
    const groups = window.HubSovereignPlatforms?.byCategory?.() || [];
    return `
      <div class="toolbar">
        ${pageActs('platforms', 'إضافة منصة')}
        <a class="btn btn-ghost" href="platforms.html" target="_blank"><i class="fas fa-layer-group"></i> فتح صفحة المنصات</a>
      </div>
      <div class="kpi-grid">
        <article class="kpi"><span>منصات سيادية</span><strong>${list.length}</strong><small>منصات نايوش</small></article>
        <article class="kpi"><span>مجموعات</span><strong>${groups.length || 4}</strong><small>تصنيفات</small></article>
        <article class="kpi"><span>متصلة بهوب</span><strong>${list.length}</strong><small>متصلة الآن</small></article>
        <article class="kpi"><span>مضافة من هوب</span><strong>${custom.length}</strong><small>سجلات تشغيل</small></article>
      </div>
      <article class="card" style="margin-top:12px">
        <h3><span class="title-left"><i class="fas fa-layer-group icon"></i> سجل المنصات التشغيلي</span></h3>
        <div class="table-wrap"><table class="data">
          <thead><tr><th>المنصة</th><th>الرمز</th><th>الدور</th><th>الحالة</th>${metaHead()}<th></th></tr></thead>
          <tbody>
            ${custom.length
              ? custom
                  .map(
                    (p) => `<tr>
                      <td><strong>${esc(p.nameAr || p.name)}</strong></td>
                      <td>${esc(p.code || '—')}</td>
                      <td>${esc(p.role || '—')}</td>
                      <td>${badgeStatus(p.status)}</td>
                      ${metaCells(p)}
                      <td>${rowActs('platforms', p.id)}</td>
                    </tr>`
                  )
                  .join('')
              : `<tr><td colspan="14" class="empty">لا منصات مضافة بعد — استخدم زر إضافة</td></tr>`}
          </tbody>
        </table></div>
      </article>
      ${(groups.length
        ? groups
        : [{ label: 'المنصات السيادية', platforms: list }]
      )
        .map(
          (g) => `
        <article class="card" style="margin-top:12px">
          <h3><span class="title-left"><i class="fas fa-layer-group icon"></i> ${esc(g.label)}</span>
            <span class="badge badge-red">${(g.platforms || []).length}</span>
          </h3>
          <div class="phase-cards">
            ${(g.platforms || [])
              .map(
                (p) => `<article class="phase-card">
                  <small>${esc(p.name || p.nameAr)}</small>
                  <h4>${esc(p.nameAr || p.name)}</h4>
                  <p style="margin:4px 0 0;color:var(--muted);font-size:12px"><strong>${esc(p.role || '')}</strong></p>
                  <p style="margin:6px 0 0;color:var(--muted);font-size:12px">${esc(p.desc || '')}</p>
                </article>`
              )
              .join('')}
          </div>
        </article>`
        )
        .join('')}
    `;
  };

  const renderNotifications = () => {
    if (window.HubNotificationsWS?.render) {
      return HubNotificationsWS.render({ user, toast, esc, bar, badgeStatus, fmtTime });
    }
    return '<div class="empty">تعذر تحميل مركز الإشعارات</div>';
  };


  const renderSideProjectRegs = () => {
    if (window.HubSideProjectsWS?.render) {
      return HubSideProjectsWS.render({ user, toast, esc, bar, badgeStatus, fmtTime });
    }
    return '<div class="empty">تعذر تحميل طلبات المشاريع</div>';
  };


  const renderApps = () => {
    const apps = HubStore.get().empire.apps || [];
    const launcher = window.HubLauncher;
    return `
      <div class="toolbar">
        ${pageActs('apps', 'إضافة')}
        <div class="field"><label>رمز النظام</label><input id="app-code" placeholder="LAW" /></div>
        <div class="field"><label>الاسم بالعربي</label><input id="app-name" placeholder="نظام جديد لنايوش" /></div>
        <div class="field"><label>التصنيف</label><input id="app-cat" placeholder="أنظمة نايوش" /></div>
        <div class="field"><label>رابط التشغيل المباشر</label><input id="app-url" placeholder="مثال: نظام تخطيط الموارد" /></div>
        <button class="btn btn-primary" data-action="register-app"><i class="fas fa-plus"></i> تسجيل سريع</button>
        <a class="btn btn-ghost" href="apps.html" target="_blank">فتح السجل العام</a>
      </div>
      <div class="kpi-grid">
        <article class="kpi"><span>أنظمة مسجّلة</span><strong>${apps.length}</strong><small>في هوب</small></article>
        <article class="kpi"><span>نشطة</span><strong>${apps.filter((a) => a.status === 'active').length}</strong><small>متاحة</small></article>
        <article class="kpi"><span>استوديوهات</span><strong>${apps.filter((a) => a.kind === 'studio').length}</strong><small>إعلانات · فعاليات · متجر</small></article>
        <article class="kpi"><span>سيادية</span><strong>${apps.filter((a) => a.kind === 'sovereign').length}</strong><small>منصات</small></article>
      </div>
      <article class="card" style="margin-top:12px">
        <h3><span class="title-left"><i class="fas fa-cubes icon"></i> اضغط النظام → انتقال مباشر إليه</span>
          <span class="badge badge-red">${esc(window.HubI18n?.label?.('Hub Launch') || 'تشغيل عبر هوب')}</span>
        </h3>
        <div class="table-wrap"><table class="data">
          <thead><tr><th>الاسم</th><th>التصنيف</th><th>النوع</th><th>الصحة</th><th>آخر مزامنة</th><th>الحالة</th><th>تشغيل</th>${metaHead()}<th></th></tr></thead>
          <tbody>
            ${apps
              .map((a) => {
                const app = launcher?.normalizeApp?.(a) || a;
                const direct = launcher ? launcher.getDirectLaunchUrl(app) : app.url || 'apps.html';
                const solo = launcher ? launcher.getStandaloneUrl(app) : app.url || 'apps.html';
                return `<tr>
                  <td><strong>${esc(a.nameAr)}</strong><br><small>${esc(a.code)}</small></td>
                  <td>${esc(window.HubI18n?.label?.(a.category) || a.category)}</td>
                  <td>${esc(window.HubI18n?.label?.(a.kind) || a.kind)}</td>
                  <td>${a.health || '—'}%</td>
                  <td>${a.lastSyncAt ? fmtTime(a.lastSyncAt) : '—'}</td>
                  <td>${badgeStatus(a.status)}</td>
                  <td style="white-space:nowrap">
                    <a class="btn btn-sm btn-primary" href="${esc(direct)}" title="تشغيل عبر هوب"><i class="fas fa-bolt"></i> فتح النظام</a>
                    <a class="btn btn-sm btn-ghost" href="${esc(solo)}" title="تشغيل منفرد">منفرد</a>
                  </td>
                  ${metaCells(a)}
                  <td>
                    <button class="btn btn-sm btn-dark" data-action="toggle-app" data-id="${a.id}">تفعيل/إيقاف</button>
                    ${rowActs('apps', a.id)}
                  </td>
                </tr>`;
              })
              .join('')}
          </tbody>
        </table></div>
      </article>
    `;
  };

  const renderProductsPanel = () => {
    const catalog = HubStore.get().empire.productCatalog || [];
    return `
      <div class="toolbar">
        ${pageActs('products', 'إضافة منتج')}
        <a class="btn btn-ghost" href="products.html" target="_blank"><i class="fas fa-boxes-stacked"></i> فتح عرض المنتجات</a>
        <a class="btn btn-ghost" href="store.html" target="_blank">المتجر</a>
        <a class="btn btn-ghost" href="ads.html" target="_blank">الإعلانات</a>
      </div>
      <div class="kpi-grid">
        <article class="kpi"><span>منتجات</span><strong>${catalog.length}</strong><small>في الكتالوج</small></article>
        <article class="kpi"><span>علامات</span><strong>${new Set(catalog.map((p) => p.brand)).size}</strong><small>تجارية</small></article>
        <article class="kpi"><span>مخزون</span><strong>${catalog.reduce((s, p) => s + (p.stock || 0), 0).toLocaleString('en-US')}</strong><small>وحدة</small></article>
        <article class="kpi"><span>مبيعات</span><strong>${catalog.reduce((s, p) => s + (p.sold || 0), 0).toLocaleString('en-US')}</strong><small>تراكمي</small></article>
      </div>
      <article class="card" style="margin-top:12px">
        <h3><span class="title-left"><i class="fas fa-boxes-stacked icon"></i> كتالوج المنتجات</span></h3>
        <div class="table-wrap"><table class="data">
          <thead><tr><th>الرمز</th><th>المنتج</th><th>العلامة</th><th>المنصة</th><th>السعر ($)</th><th>المخزون</th><th>المبيعات</th><th>الحركة</th><th>الحالة</th>${metaHead()}<th>إجراءات</th></tr></thead>
          <tbody>
            ${catalog
              .map(
                (p) => `<tr>
                  <td><strong>${esc(p.sku)}</strong></td>
                  <td>${esc(p.name)}<br><small>${esc(p.category)}</small></td>
                  <td>${esc(p.brand)}</td>
                  <td>${esc(p.platform)}</td>
                  <td>${money(p.price)}</td>
                  <td>${p.stock}</td>
                  <td>${Number(p.sold).toLocaleString('en-US')}</td>
                  <td>${esc(p.movement)}</td>
                  <td>${esc(p.status)}</td>
                  ${metaCells(p)}
                  <td>${rowActs('products', p.id)}</td>
                </tr>`
              )
              .join('')}
          </tbody>
        </table></div>
      </article>
    `;
  };

  const storeUi = {
    q: '',
    category: '',
    kind: '',
    status: '',
  };

  const storeStatusBadge = (status) => {
    const s = String(status || 'active').toLowerCase();
    if (s.includes('pending') || s.includes('مراجعة') || s.includes('انتظار')) {
      return `<span class="hss-badge is-warn">${esc(status || 'بانتظار المراجعة')}</span>`;
    }
    if (s.includes('archive') || s.includes('inactive') || s.includes('وقف') || s.includes('معطّل')) {
      return `<span class="hss-badge is-muted">${esc(status || 'موقوف')}</span>`;
    }
    return `<span class="hss-badge is-ok">${esc(status === 'active' || !status ? 'نشط' : status)}</span>`;
  };

  const filterStoreItems = (items) => {
    const q = String(storeUi.q || '')
      .trim()
      .toLowerCase();
    return (items || []).filter((i) => {
      if (storeUi.category && String(i.category || '') !== storeUi.category) return false;
      if (storeUi.kind && String(i.itemKind || 'منتج') !== storeUi.kind) return false;
      if (storeUi.status) {
        const st = String(i.status || 'active').toLowerCase();
        if (storeUi.status === 'active' && !(st === 'active' || st.includes('نشط') || st.includes('متوفر'))) return false;
        if (storeUi.status === 'pending' && !(st.includes('pending') || st.includes('انتظار') || st.includes('مراجعة'))) return false;
        if (storeUi.status === 'inactive' && !(st.includes('inactive') || st.includes('archive') || st.includes('وقف'))) return false;
      }
      if (!q) return true;
      const hay = [i.title, i.name, i.sku, i.brand, i.category, i.itemKind, i.platformCode, i.desc]
        .map((x) => String(x || '').toLowerCase())
        .join(' ');
      return hay.includes(q);
    });
  };

  const renderStoreProductRow = (i) => {
    const markets = (i.marketplaces || [])
      .map((m) => m.nameAr || m.name)
      .filter(Boolean)
      .join(' · ');
    const metaBits = [
      i.party1Name ? `طرف ١: ${i.party1Name}${i.party1Phone ? ` · ${i.party1Phone}` : ''}` : '',
      i.party2Name ? `طرف ٢: ${i.party2Name}${i.party2Phone ? ` · ${i.party2Phone}` : ''}` : '',
      [i.branch, i.incubator, i.platform || i.platformCode, i.office].filter(Boolean).join(' · '),
      [i.docName, i.imageName, i.videoName].filter(Boolean).join(' · '),
    ].filter(Boolean);
    return `<tr data-store-item="${esc(i.id)}">
      <td class="col-product" data-label="المنتج">
        <div class="hss-stack">
          <strong title="${esc(i.title)}">${esc(i.title)}</strong>
          <small>${esc(i.brand || 'أكاديمية نايوش')}</small>
          <span class="hss-sub hss-id" title="${esc(i.sku || i.id)}">${esc(i.sku || i.id)}</span>
        </div>
      </td>
      <td class="col-cat" data-label="التصنيف">
        <div class="hss-stack">
          <strong>${esc(i.itemKind || 'منتج')}</strong>
          <small>${esc(i.category || '—')}</small>
        </div>
      </td>
      <td class="col-price" data-label="السعر">
        <div class="hss-stack">
          <strong>${money(i.price)}</strong>
          <small>${Number(i.points) || 0} نقطة</small>
        </div>
      </td>
      <td class="col-stock" data-label="التوفر">
        <div class="hss-stack">
          <strong>${Number(i.stock) || 0}</strong>
          ${storeStatusBadge(i.status)}
        </div>
      </td>
      <td class="col-markets" data-label="الأسواق">
        <span class="hss-stack"><small title="${esc(markets || '')}">${esc(markets || 'داخل نايوش')}</small></span>
      </td>
      <td class="col-meta" data-label="التفاصيل">
        <div class="hss-stack">
          ${
            metaBits.length
              ? metaBits.map((b) => `<small title="${esc(b)}">${esc(b)}</small>`).join('')
              : '<small class="hss-muted">—</small>'
          }
        </div>
      </td>
      <td class="col-acts" data-label="الإجراءات">
        <div class="hss-actions">
          <button type="button" class="btn btn-sm btn-primary" data-action="buy-store-item" data-id="${esc(i.id)}">بيع</button>
          ${rowActs('store', i.id)}
        </div>
      </td>
    </tr>`;
  };

  const renderStoreProductCard = (i) => {
    const markets = (i.marketplaces || [])
      .map((m) => m.nameAr || m.name)
      .filter(Boolean)
      .join(' · ');
    return `<article class="hss-card" data-store-item="${esc(i.id)}">
      <header class="hss-card-head">
        <div class="hss-stack">
          <strong>${esc(i.title)}</strong>
          <small>${esc(i.brand || '')} · <span class="hss-id">${esc(i.sku || i.id)}</span></small>
        </div>
        ${storeStatusBadge(i.status)}
      </header>
      <dl>
        <div><dt>النوع / التصنيف</dt><dd>${esc(i.itemKind || 'منتج')} · ${esc(i.category || '—')}</dd></div>
        <div><dt>السعر</dt><dd>${money(i.price)} · ${Number(i.points) || 0} نقطة</dd></div>
        <div><dt>المخزون</dt><dd>${Number(i.stock) || 0}</dd></div>
        <div><dt>الأسواق</dt><dd>${esc(markets || 'داخل نايوش')}</dd></div>
      </dl>
      <div class="hss-actions">
        <button type="button" class="btn btn-sm btn-primary" data-action="buy-store-item" data-id="${esc(i.id)}">بيع</button>
        ${rowActs('store', i.id)}
      </div>
    </article>`;
  };

  const renderStorePanel = () => {
    const store = HubStore.get().empire.salesStore || { items: [], orders: [] };
    const cats =
      window.HubProductCategories?.optionsForForms?.() ||
      (window.HubMarketplaceData?.SHOP_CATEGORIES || [])
        .filter((c) => c.id !== 'الكل')
        .map((c) => ({ value: c.id, label: c.name })) ||
      (window.HubMarketplaceData?.SHOP_CATEGORIES || []).filter((c) => c.id !== 'الكل');
    const catRows = cats.map((c) => (c.value != null ? { id: c.value, name: c.label } : c));
    const items = filterStoreItems(store.items);
    const mpLinked = store.items.reduce((n, i) => n + (i.marketplaces?.length || 0), 0);
    const stockTotal = store.items.reduce((s, i) => s + (Number(i.stock) || 0), 0);
    const localOrders = store.orders || [];

    return `
      <div class="hub-sales-store" data-hub-sales-store>
        <div class="hss-toolbar">
          <div class="field grow">
            <label>بحث</label>
            <input id="store-q" type="search" value="${esc(storeUi.q)}" placeholder="اسم المنتج · الكود · التصنيف · العلامة" />
          </div>
          <div class="field">
            <label>التصنيف</label>
            <select id="store-f-cat">
              <option value="">الكل</option>
              ${catRows.map((c) => `<option value="${esc(c.id)}" ${storeUi.category === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
            </select>
          </div>
          <div class="field">
            <label>النوع</label>
            <select id="store-f-kind">
              <option value="">الكل</option>
              <option value="منتج" ${storeUi.kind === 'منتج' ? 'selected' : ''}>منتج</option>
              <option value="خدمة" ${storeUi.kind === 'خدمة' ? 'selected' : ''}>خدمة</option>
            </select>
          </div>
          <div class="field">
            <label>الحالة</label>
            <select id="store-f-status">
              <option value="">الكل</option>
              <option value="active" ${storeUi.status === 'active' ? 'selected' : ''}>نشط</option>
              <option value="pending" ${storeUi.status === 'pending' ? 'selected' : ''}>بانتظار المراجعة</option>
              <option value="inactive" ${storeUi.status === 'inactive' ? 'selected' : ''}>موقوف</option>
            </select>
          </div>
          <div class="hss-toolbar-actions">
            <button type="button" class="btn btn-ghost btn-sm" data-action="store-apply-filters">تصفية</button>
            <button type="button" class="btn btn-ghost btn-sm" data-action="store-clear-filters">مسح</button>
            ${pageActs('store', 'إضافة منتج')}
            <a class="btn btn-ghost btn-sm" href="store.html#upload" target="_blank">رفع على المتجر</a>
            <a class="btn btn-dark btn-sm" href="store.html" target="_blank">فتح المتجر</a>
          </div>
        </div>

        <div class="hss-kpis kpi-grid">
          <article class="kpi"><span>منتجات / خدمات</span><strong>${store.items.length}</strong><small>في المتجر</small></article>
          <article class="kpi"><span>طلبات المتجر</span><strong>${localOrders.length}</strong><small>محلية مكتملة</small></article>
          <article class="kpi"><span>مخزون</span><strong>${stockTotal}</strong><small>وحدة</small></article>
          <article class="kpi"><span>روابط أسواق</span><strong>${mpLinked}</strong><small>أمازون · نون…</small></article>
        </div>

        <section class="hss-section hss-academy">
          <div class="hss-section-head">
            <div>
              <h3><i class="fas fa-graduation-cap icon"></i> أكاديمية نايوش</h3>
              <p>المتجر الموحّد — منتجات وخدمات الأكاديمية بعرض الصفحة بالكامل.</p>
            </div>
            <button type="button" class="btn btn-primary" data-hub-act="add" data-entity="store"><i class="fas fa-plus"></i> إضافة منتج</button>
          </div>

          <div class="hss-add-panel" id="store-quick-add">
            <div class="field"><label>اسم المنتج / الخدمة</label><input id="store-title" placeholder="مثال: باقة تشغيل منصة" /></div>
            <div class="field"><label>التصنيف</label>
              <select id="store-cat">${catRows.map((c) => `<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('')}</select>
            </div>
            <div class="field"><label>النوع</label>
              <select id="store-kind"><option value="منتج">منتج</option><option value="خدمة">خدمة</option></select>
            </div>
            <div class="field"><label>السعر ($)</label><input id="store-price" type="number" min="0" step="1" value="500" /></div>
            <div class="field"><label>النقاط</label><input id="store-points" type="number" min="0" value="50" /></div>
            <div class="field"><label>المنصة</label><input id="store-platform" placeholder="ACADEMY" value="ACADEMY" /></div>
            <button type="button" class="btn btn-primary" data-action="add-store-item"><i class="fas fa-cloud-arrow-up"></i> حفظ المنتج</button>
          </div>

          ${
            items.length
              ? `<div class="hss-table-wrap">
                  <table class="hss-table hss-products-table">
                    <colgroup>
                      <col class="col-product" /><col class="col-cat" /><col class="col-price" /><col class="col-stock" />
                      <col class="col-markets" /><col class="col-meta" /><col class="col-acts" />
                    </colgroup>
                    <thead><tr>
                      <th class="col-product">المنتج</th>
                      <th class="col-cat">التصنيف</th>
                      <th class="col-price">السعر</th>
                      <th class="col-stock">التوفر</th>
                      <th class="col-markets">الأسواق</th>
                      <th class="col-meta">التفاصيل</th>
                      <th class="col-acts">الإجراءات</th>
                    </tr></thead>
                    <tbody>${items.map(renderStoreProductRow).join('')}</tbody>
                  </table>
                </div>
                <div class="hss-cards">${items.map(renderStoreProductCard).join('')}</div>
                <p class="hss-muted" style="margin:8px 0 0">عرض ${items.length} من ${store.items.length} منتج/خدمة</p>`
              : `<div class="hss-empty">
                  <p>${store.items.length ? 'لا توجد نتائج مطابقة للفلاتر الحالية.' : 'لا توجد منتجات حاليًا'}</p>
                  ${
                    store.items.length
                      ? `<button type="button" class="btn btn-ghost" data-action="store-clear-filters">مسح الفلاتر</button>`
                      : `<button type="button" class="btn btn-primary" data-hub-act="add" data-entity="store"><i class="fas fa-plus"></i> + إضافة منتج</button>`
                  }
                </div>`
          }
        </section>

        <section class="hss-section hss-orders">
          <div class="hss-section-head">
            <div>
              <h3><i class="fas fa-receipt icon"></i> الطلبات</h3>
              <p>طلبات البيع المحلي من المتجر، ثم طلبات الشراء عبر صفحة الدفع — كلاهما بعرض الصفحة بالكامل.</p>
            </div>
          </div>

          <h4 style="margin:0 0 8px;font-size:15px;font-weight:900">طلبات المتجر المحلي</h4>
          ${
            localOrders.length
              ? `<div class="hss-table-wrap">
                  <table class="hss-table hss-orders-table">
                    <thead><tr>
                      <th class="col-o-product">المنتج</th>
                      <th class="col-o-buyer">المشتري</th>
                      <th class="col-o-amount">المبلغ</th>
                      <th class="col-o-points">النقاط</th>
                      <th class="col-o-status">الحالة</th>
                      <th class="col-o-time">الوقت</th>
                      <th class="col-o-id">المعرّف</th>
                    </tr></thead>
                    <tbody>
                      ${localOrders
                        .map(
                          (o) => `<tr>
                            <td class="col-o-product" data-label="المنتج"><div class="hss-stack"><strong>${esc(o.title)}</strong></div></td>
                            <td class="col-o-buyer" data-label="المشتري">${esc(o.buyer)}</td>
                            <td class="col-o-amount" data-label="المبلغ">${money(o.amount)}</td>
                            <td class="col-o-points" data-label="النقاط">${Number(o.points) || 0}</td>
                            <td class="col-o-status" data-label="الحالة">${storeStatusBadge(o.status || 'مكتمل')}</td>
                            <td class="col-o-time" data-label="الوقت">${fmtTime(o.at)}</td>
                            <td class="col-o-id" data-label="المعرّف"><code class="hss-id">${esc(o.id)}</code></td>
                          </tr>`
                        )
                        .join('')}
                    </tbody>
                  </table>
                </div>
                <div class="hss-cards">
                  ${localOrders
                    .map(
                      (o) => `<article class="hss-card">
                        <header class="hss-card-head">
                          <strong>${esc(o.title)}</strong>
                          ${storeStatusBadge(o.status || 'مكتمل')}
                        </header>
                        <dl>
                          <div><dt>المشتري</dt><dd>${esc(o.buyer)}</dd></div>
                          <div><dt>المبلغ</dt><dd>${money(o.amount)}</dd></div>
                          <div><dt>النقاط</dt><dd>${Number(o.points) || 0}</dd></div>
                          <div><dt>الوقت</dt><dd>${fmtTime(o.at)}</dd></div>
                        </dl>
                      </article>`
                    )
                    .join('')}
                </div>`
              : `<div class="hss-empty"><p>لا توجد طلبات حاليًا</p></div>`
          }

          <div class="hss-checkout-wrap">
            <h4><i class="fas fa-bag-shopping"></i> طلبات شراء المنتجات (الدفع)</h4>
            <p class="hss-muted" style="margin:0 0 8px">الطلبات القادمة من «اشترِ الآن» والسلة — مصدر الملف على الخادم.</p>
            <div id="hub-product-orders-admin"><div class="empty">جاري تحميل الطلبات…</div></div>
          </div>
        </section>
      </div>
    `;
  };

  const renderAdsStudio = () => {
    window.location.href = 'marketing-campaigns-studio.html';
    return '<div class="empty">جاري فتح استوديو الحملات التسويقية…</div>';
  };

  const renderEventsStudio = () => {
    window.location.href = 'events.html';
    return '<div class="empty">جاري فتح استوديو الفعاليات الذكي…</div>';
  };


  const renderIncubators = () => {
    const org = HubStore.get().empire.organization;
    let filter = null;
    try {
      filter = JSON.parse(sessionStorage.getItem('hubIncubatorBranchFilter') || 'null');
    } catch (_) {
      filter = null;
    }
    const branch =
      filter?.id && (org.worldBranches || []).find((b) => String(b.id) === String(filter.id));
    const list = branch ? incubatorsForBranch(branch, org) : org.incubators || [];
    const filterBanner = branch
      ? `<div class="branches-admin-filter-banner">
          <span><i class="fas fa-filter"></i> عرض الحاضنات المرتبطة بالفرع: <strong>${esc(branch.nameAr || branch.name || filter.name || '')}</strong></span>
          <button type="button" class="btn btn-ghost btn-sm" data-action="clear-incubator-branch-filter">إلغاء الفلتر</button>
          <button type="button" class="btn btn-ghost btn-sm" data-action="go-branches"><i class="fas fa-code-branch"></i> العودة للفروع</button>
        </div>`
      : '';
    return `
      <div class="toolbar">
        ${pageActs('incubators', 'إضافة حاضنة')}
        <a class="btn btn-ghost" href="incubators.html" target="_blank"><i class="fas fa-seedling"></i> فتح صفحة الحاضنات</a>
        <div class="field"><label>اسم الحاضنة</label><input id="inc-name" placeholder="حاضنة القطاع…" /></div>
        <div class="field"><label>القطاع</label><input id="inc-sector" placeholder="تعليم / صحة / قانون…" /></div>
        <button class="btn btn-primary" data-action="add-incubator"><i class="fas fa-plus"></i> إنشاء سريع</button>
      </div>
      ${filterBanner}
      <div class="table-wrap"><table class="data">
        <thead><tr><th>الحاضنة</th><th>القطاع</th><th>منصات</th><th>مكاتب</th><th>أعضاء</th><th>الصحة</th>${metaHead()}<th>إجراءات</th></tr></thead>
        <tbody>
          ${
            list.length
              ? list
                  .map(
                    (i) => `<tr>
                <td><strong>${esc(i.name)}</strong></td>
                <td>${esc(i.sector)}</td>
                <td>${i.platforms}</td>
                <td>${i.offices}</td>
                <td>${i.members}</td>
                <td style="min-width:110px">${bar(i.health)} <small>${i.health}%</small></td>
                ${metaCells(i)}
                <td>${rowActs('incubators', i.id)}</td>
              </tr>`
                  )
                  .join('')
              : `<tr><td colspan="14" class="empty">لا حاضنات مطابقة لهذا الفرع</td></tr>`
          }
        </tbody>
      </table></div>
    `;
  };

  const renderWallet = () => {
    const w = HubStore.get().empire.wallet;
    return `
      <div class="kpi-grid">
        <article class="kpi"><span>خزينة الإمبراطورية</span><strong>${w.treasury.toLocaleString('en-US')}</strong><small>نقطة</small></article>
        <article class="kpi"><span>محافظ نشطة</span><strong>${w.wallets.length}</strong><small>${esc(window.HubI18n?.label?.('Wallets') || 'المحافظ')}</small></article>
        <article class="kpi"><span>خدمات مسعّرة</span><strong>${w.pricing.length}</strong><small>${esc(window.HubI18n?.label?.('Pricing') || 'التسعير')}</small></article>
        <article class="kpi"><span>حركات السجل</span><strong>${w.ledger.length}</strong><small>${esc(window.HubI18n?.label?.('Ledger') || 'السجل')}</small></article>
      </div>
      <div class="toolbar">
        <div class="field"><label>المحفظة</label>
          <select id="wallet-owner">${w.wallets.map((x) => `<option>${esc(x.owner)}</option>`).join('')}</select>
        </div>
        <div class="field"><label>المبلغ</label><input id="wallet-amount" type="number" value="1000" /></div>
        <button class="btn btn-primary" data-action="wallet-topup"><i class="fas fa-plus"></i> شحن</button>
        <button class="btn btn-dark" data-action="wallet-burn"><i class="fas fa-fire"></i> استهلاك</button>
      </div>
      <div class="grid-2">
        <article class="card">
          <h3><span class="title-left"><i class="fas fa-wallet icon"></i> المحافظ</span></h3>
          <div class="table-wrap"><table class="data">
            <thead><tr><th>المالك</th><th>الرصيد</th><th>استهلاك 30 يوم</th></tr></thead>
            <tbody>
              ${w.wallets
                .map((x) => `<tr><td>${esc(x.owner)}</td><td>${x.balance.toLocaleString('en-US')}</td><td>${x.burn30d.toLocaleString('en-US')}</td></tr>`)
                .join('')}
            </tbody>
          </table></div>
        </article>
        <article class="card">
          <h3><span class="title-left"><i class="fas fa-tags icon"></i> تسعير الخدمات</span></h3>
          <div class="table-wrap"><table class="data">
            <thead><tr><th>الخدمة</th><th>التكلفة بالنقاط</th></tr></thead>
            <tbody>${w.pricing.map((p) => `<tr><td>${esc(p.service)}</td><td>${p.cost}</td></tr>`).join('')}</tbody>
          </table></div>
          <h3 style="margin-top:14px"><span class="title-left"><i class="fas fa-receipt icon"></i> السجل</span></h3>
          <ul class="feed">
            ${w.ledger
              .slice(0, 8)
              .map((l) => `<li><b>${esc(window.HubI18n?.label?.(l.type) || l.type)}:</b> ${esc(l.party)} · ${l.amount} — ${esc(l.note)}<small>${fmtTime(l.at)}</small></li>`)
              .join('')}
          </ul>
        </article>
      </div>
    `;
  };

  const renderCore = () => {
    if (window.HubCoreWS?.render) {
      return HubCoreWS.render({ user, toast, esc, bar, badgeStatus, fmtTime });
    }
    return '<div class="empty">تعذر تحميل العقل المركزي</div>';
  };

  const renderGovernance = () => {
    if (window.HubGovernance?.render) {
      return HubGovernance.render({ user, toast, esc, bar, badgeStatus, fmtTime });
    }
    return '<div class="empty">تعذر تحميل وحدة الحوكمة المؤسسية 360</div>';
  };

  const renderWorkforce = () => {
    if (window.HubWorkforce?.render) {
      return HubWorkforce.render({ user, toast, esc, bar, badgeStatus, fmtTime });
    }
    return '<div class="empty">تعذر تحميل وحدة القوى العاملة</div>';
  };

  const renderSystems = () => {
    if (window.HubSystemsMarket?.render) {
      return HubSystemsMarket.render({ user, toast, esc, bar, badgeStatus, fmtTime });
    }
    return '<div class="empty">تعذر تحميل وحدة سوق الأنظمة</div>';
  };

  const renderTasks = () => {
    if (window.HubTasksWS?.render) {
      return HubTasksWS.render({ user, toast, esc, bar, badgeStatus, fmtTime });
    }
    return '<div class="empty">تعذر تحميل وحدة المهام</div>';
  };

  const renderMeasurement = () => {
    if (window.HubMeasurementWS?.render) {
      return HubMeasurementWS.render({ user, toast, esc, bar, badgeStatus, fmtTime });
    }
    return '<div class="empty">تعذر تحميل وحدة القياس</div>';
  };

  const renderReports = () => {
    if (window.HubReportsWS?.render) {
      return HubReportsWS.render({ user, toast, esc, bar, badgeStatus, fmtTime });
    }
    return '<div class="empty">تعذر تحميل وحدة التقارير</div>';
  };

  const renderIntegration = () => {
    if (window.HubIntegrationWS?.render) {
      return HubIntegrationWS.render({ user, toast, esc, bar, badgeStatus, fmtTime });
    }
    return '<div class="empty">تعذر تحميل وحدة التكامل</div>';
  };

  const renderInfoSecurity = () => {
    if (window.HubInfoSecurity?.render) {
      return HubInfoSecurity.render({ user, toast, esc, bar, badgeStatus, fmtTime });
    }
    return `<div class="empty">تعذّر تحميل وحدة أمن المعلومات. تأكد من تحميل js/hub-info-security.js</div>`;
  };

  const renderDataGovernance = () => {
    if (window.HubDataGovernance?.render) {
      return HubDataGovernance.render({ user, toast, esc, bar, badgeStatus, fmtTime });
    }
    return `<div class="empty">تعذّر تحميل وحدة حوكمة البيانات. تأكد من تحميل js/hub-data-governance.js</div>`;
  };

  const renderSystemsAutomation = () => {
    if (window.HubSystemsAutomation?.render) {
      return HubSystemsAutomation.render({ user, toast, esc, bar, badgeStatus, fmtTime });
    }
    return `<div class="empty">تعذّر تحميل وحدة أتمتة الأنظمة. تأكد من تحميل js/hub-systems-automation.js</div>`;
  };

  const renderOperating = () => {
    if (window.HubOperatingWS?.render) {
      return HubOperatingWS.render({ user, toast, esc, bar, badgeStatus, fmtTime });
    }
    return '<div class="empty">تعذر تحميل آلية التشغيل</div>';
  };

  const renderClientsMgmt = () => {
    // Unified admin page: full ops center (formerly عملاء هوب) + create-client modal
    const ops = window.HubPoshaWS?.render
      ? HubPoshaWS.render({ user, toast, esc, bar, badgeStatus, fmtTime })
      : '';
    const modal = window.HubClientsWS?.renderModal
      ? HubClientsWS.renderModal({ user, toast, esc, bar, badgeStatus, fmtTime })
      : '';
    if (ops || modal) return `${ops}${modal || ''}`;
    if (window.HubClientsWS?.render) {
      return HubClientsWS.render({ user, toast, esc, bar, badgeStatus, fmtTime });
    }
    return '<div class="empty">تعذر تحميل إدارة العملاء</div>';
  };


  const renderSettings = () => {
    const s = HubStore.getSettings();
    const shopCats = window.HubMarketplaceData?.SHOP_CATEGORIES || [{ id: 'الكل', name: 'كل المنتجات' }];
    if (window.HubSettingsCenter?.render) {
      return window.HubSettingsCenter.render(s, shopCats);
    }
    // Fallback if settings center script failed to load
    return `<div class="card"><h3>إعدادات النظام</h3><p class="settings-lead">تعذّر تحميل مركز الإعدادات. أعد تحميل الصفحة.</p></div>`;
  };

  const SETTINGS_UI_ACTIONS = new Set([
    'sac-jump',
    'settings-help',
    'reset-color',
    'clear-media',
    'add-banner',
    'close-banner-modal',
    'save-banner-modal',
    'toggle-banner',
    'edit-banner',
    'duplicate-banner',
    'delete-banner',
    'discard-settings',
  ]);

  const renderers = {
    overview: renderOverview,
    operating: renderOperating,
    // Legacy hash kept for bookmarks; normalizePanelKey maps it to clients-mgmt
    'posha-clients': renderClientsMgmt,
    'site-settings': () => (window.HubSiteSettingsUI?.render ? HubSiteSettingsUI.render() : '<div class="empty">تعذر تحميل إعدادات الموقع</div>'),
    'clients-mgmt': renderClientsMgmt,
    notifications: renderNotifications,
    'side-project-regs': renderSideProjectRegs,
    'content-articles': () => `<div id="articles-admin-mount"></div>`,
    'search-admin': () =>
      window.HubSearchAdminWS?.render
        ? HubSearchAdminWS.render({ user, toast, esc, bar, badgeStatus, fmtTime })
        : `<div class="empty">تعذر تحميل إدارة محرك بحث نايوش</div>`,
    'roles-permissions': () => (window.HubRolesWS?.render ? HubRolesWS.render({ user, toast, esc, bar, badgeStatus, fmtTime }) : '<div class="empty">تعذر تحميل الأدوار</div>'),
    'staff-admins': () => `<div id="staff-admins-mount"></div>`,
    'profiles-360': () => `<div id="profiles-360-mount" class="p360-admin-root"></div>`,
    'my-account': () => `<div id="my-account-mount"></div>`,
    'rent-admin': () => (window.HubRentAdminWS?.render ? HubRentAdminWS.render({ user, toast, esc, bar, badgeStatus, fmtTime }) : '<div class="empty">تعذر تحميل موافقات المدير الأعلى</div>'),
    blueprint: renderBlueprint,
    platforms: renderPlatforms,
    apps: renderApps,
    products: renderProductsPanel,
    store: renderStorePanel,
    'ads-studio': renderAdsStudio,
    'events-studio': renderEventsStudio,
    identity: renderIdentity,
    organization: renderOrganization,
    incubators: renderIncubators,
    wallet: renderWallet,
    'packages-points': () => `<div id="packages-points-mount" class="pkg-admin-root"></div>`,
    core: renderCore,
    governance: renderGovernance,
    'info-security': renderInfoSecurity,
    'data-governance': renderDataGovernance,
    'systems-automation': renderSystemsAutomation,
    workforce: renderWorkforce,
    systems: renderSystems,
    tasks: renderTasks,
    measurement: renderMeasurement,
    reports: renderReports,
    integration: renderIntegration,
    settings: renderSettings,
  };

  const PRODUCT_ORDER_STATUS_LABELS = {
    received: 'تم استلام الطلب',
    payment_confirmed: 'تم تأكيد الدفع',
    under_review: 'قيد المراجعة',
    confirmed: 'تم التأكيد',
    in_progress: 'قيد التنفيذ',
    completed: 'مكتمل',
    cancelled: 'ملغي',
  };

  const authHeadersJson = () => {
    const headers = { 'Content-Type': 'application/json', Accept: 'application/json' };
    const token = window.HubAuth?.getToken?.() || '';
    if (token) {
      headers.Authorization = `Bearer ${token}`;
      headers['X-Hub-Token'] = token;
    }
    const role = window.HubAuth?.getUser?.()?.role;
    if (role && /^[\x00-\x7F]+$/.test(String(role))) {
      headers['X-Hub-User-Role'] = String(role);
    }
    return headers;
  };

  const loadProductOrdersAdmin = async () => {
    const mount = document.getElementById('hub-product-orders-admin');
    if (!mount) return;
    mount.innerHTML = '<div class="empty">جاري تحميل الطلبات…</div>';
    try {
      const res = await fetch('/api/hub/product-orders', { headers: authHeadersJson(), cache: 'no-store' });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        mount.innerHTML = `<div class="hss-empty">
          <p>${esc(data.error || 'تعذر تحميل بيانات المتجر. حاول مرة أخرى.')}</p>
          <button type="button" class="btn btn-primary btn-sm" data-action="store-reload-orders">إعادة المحاولة</button>
        </div>`;
        console.error('[hub-store] product-orders load failed', data.error || res.status);
        return;
      }
      const orders = data.orders || [];
      const labels = data.statusLabels || PRODUCT_ORDER_STATUS_LABELS;
      if (!orders.length) {
        mount.innerHTML = '<div class="hss-empty"><p>لا توجد طلبات شراء منتجات بعد</p></div>';
        return;
      }
      const statusOpts = Object.keys(labels)
        .map((k) => `<option value="${esc(k)}">${esc(labels[k])}</option>`)
        .join('');
      mount.innerHTML = `<div class="hss-table-wrap"><table class="hss-table">
        <thead><tr>
          <th style="width:12%">رقم الطلب</th>
          <th style="width:18%">العميل</th>
          <th style="width:18%">المنتج</th>
          <th style="width:10%">المبلغ</th>
          <th style="width:10%">الدفع</th>
          <th style="width:10%">الحالة</th>
          <th style="width:10%">التاريخ</th>
          <th style="width:12%">الإجراءات</th>
        </tr></thead>
        <tbody>
          ${orders
            .map((o) => {
              const pay =
                (data.paymentLabels && data.paymentLabels[o.paymentStatus]) || o.paymentStatus;
              return `<tr data-pord="${esc(o.id)}">
                <td><div class="hss-stack"><strong>${esc(o.number)}</strong><span class="hss-sub hss-id">${esc(o.id)}</span></div></td>
                <td><div class="hss-stack"><strong>${esc(o.customerName)}</strong><small>${esc(o.customerEmail)}</small></div></td>
                <td><div class="hss-stack"><strong title="${esc(o.productName)}">${esc(o.productName)}</strong><span class="hss-sub hss-id">${esc(o.productId)}</span></div></td>
                <td><div class="hss-stack"><strong>${money(o.total)}</strong><small>${money(o.unitPrice)} / وحدة</small></div></td>
                <td>${esc(pay)}</td>
                <td>${esc(labels[o.orderStatus] || o.orderStatus)}</td>
                <td>${fmtTime(o.createdAt)}</td>
                <td>
                  <div class="hss-pord-acts hss-actions">
                    <select data-pord-status="${esc(o.id)}">${statusOpts}</select>
                    <button type="button" class="btn btn-sm btn-primary" data-action="pord-set-status" data-id="${esc(o.id)}">تطبيق</button>
                    <button type="button" class="btn btn-sm btn-dark" data-action="pord-confirm" data-id="${esc(o.id)}">تأكيد</button>
                    <button type="button" class="btn btn-sm" data-action="pord-progress" data-id="${esc(o.id)}">تجهيز</button>
                    <button type="button" class="btn btn-sm btn-primary" data-action="pord-complete" data-id="${esc(o.id)}">إكمال</button>
                    <button type="button" class="btn btn-sm btn-ghost" data-action="pord-cancel" data-id="${esc(o.id)}">إلغاء</button>
                  </div>
                </td>
              </tr>`;
            })
            .join('')}
        </tbody>
      </table></div>`;
      mount.querySelectorAll('[data-pord-status]').forEach((sel) => {
        const row = orders.find((o) => o.id === sel.getAttribute('data-pord-status'));
        if (row) sel.value = row.orderStatus;
      });
    } catch (err) {
      mount.innerHTML = `<div class="hss-empty">
        <p>${esc(err.message || 'تعذر تحميل بيانات المتجر. حاول مرة أخرى.')}</p>
        <button type="button" class="btn btn-primary btn-sm" data-action="store-reload-orders">إعادة المحاولة</button>
      </div>`;
      console.error('[hub-store] product-orders exception', err);
    }
  };

  const updateProductOrderStatus = async (id, status) => {
    const res = await fetch(`/api/hub/product-orders/${encodeURIComponent(id)}/status`, {
      method: 'POST',
      headers: authHeadersJson(),
      body: JSON.stringify({ status }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) throw new Error(data.error || 'تعذر تحديث الحالة');
    return data.order;
  };

  const render = () => {
    root.innerHTML = `<section class="panel active">${renderers[current]()}</section>`;
    window.HubI18n?.applyDisplayLayer?.(root);
    if (current === 'clients-mgmt' && window.HubPoshaClients?.mount) {
      const mount =
        document.getElementById('clients-mgmt-mount') || document.getElementById('posha-mount');
      if (mount) {
        const inner = window.HubPoshaWS?.ui?.openInnerTab || 'overview';
        if (window.HubPoshaWS?.ui) window.HubPoshaWS.ui.openInnerTab = '';
        window.HubPoshaClients.mount(mount, { initialTab: inner, mode: 'ops' });
      }
    }
    if (current === 'site-settings' && window.HubSiteSettingsUI?.mount) {
      const mount = document.getElementById('site-settings-mount');
      if (mount) window.HubSiteSettingsUI.mount(mount);
    }
    if (current === 'content-articles' && window.HubArticlesAdmin?.mount) {
      const mount = document.getElementById('articles-admin-mount');
      if (mount) window.HubArticlesAdmin.mount(mount);
    }
    if (current === 'store') {
      loadProductOrdersAdmin();
    }
    if (current === 'packages-points' && window.HubPackagesAdmin?.mount) {
      const mount = document.getElementById('packages-points-mount');
      if (mount) window.HubPackagesAdmin.mount(mount);
    }
    if (current === 'settings' && window.HubSettingsCenter?.bind) {
      window.HubSettingsCenter.bind(root, {
        toast,
        onRequestRender: () => {
          applyDashboardChrome();
          render();
        },
      });
    }
    if (current === 'notifications' && window.HubNotificationsCenter?.afterPaint) {
      HubNotificationsCenter.afterPaint({
        user,
        toast,
        rerender: () => {
          renderNav();
          render();
        },
      });
    }
    if (current === 'search-admin' && window.HubSearchAdminWS?.afterPaint) {
      HubSearchAdminWS.afterPaint({
        user,
        toast,
        rerender: () => {
          renderNav();
          render();
        },
      });
    }
    if (current === 'roles-permissions' && window.HubTeamOpsUI?.afterPaint) {
      HubTeamOpsUI.afterPaint({
        user,
        toast,
        rerender: () => {
          renderNav();
          render();
        },
      });
    }
    if (current === 'my-account' && window.HubStaffAdmin?.mountAccount) {
      window.HubStaffAdmin.mountAccount(document.getElementById('my-account-mount'), { toast });
    }
    if (current === 'staff-admins' && window.HubStaffAdmin?.mountStaffAdmin) {
      window.HubStaffAdmin.mountStaffAdmin(document.getElementById('staff-admins-mount'), { toast });
    }
    if (current === 'profiles-360' && window.HubProfile360?.mountAdmin) {
      window.HubProfile360.mountAdmin(document.getElementById('profiles-360-mount'), { toast });
    }
  };
  window.hubRerender = () => render();
  window.hubActivatePanel = (key) => activate(key);

  // —— Event delegation
  root.addEventListener('click', (e) => {
    const navBtn = e.target.closest('[data-nav]');
    if (navBtn?.dataset?.nav) {
      activate(navBtn.dataset.nav);
      return;
    }
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;
    const id = btn.dataset.id;
    if (SETTINGS_UI_ACTIONS.has(action)) return;

    if (String(action || '').startsWith('sec-') && window.HubInfoSecurity?.handle) {
      const handled = HubInfoSecurity.handle(action, btn, { user, toast, esc, $ });
      if (handled) {
        renderNav();
        render();
        return;
      }
    }

    if (String(action || '').startsWith('dg-') && window.HubDataGovernance?.handle) {
      const handled = HubDataGovernance.handle(action, btn, { user, toast, esc, $ });
      if (handled) {
        renderNav();
        render();
        return;
      }
    }

    if (String(action || '').startsWith('auto-') && window.HubSystemsAutomation?.handle) {
      const handled = HubSystemsAutomation.handle(action, btn, { user, toast, esc, $ });
      if (handled) {
        renderNav();
        render();
        return;
      }
    }

    if (String(action || '').startsWith('wf-') && window.HubWorkforce?.handle) {
      const handled = HubWorkforce.handle(action, btn, { user, toast, esc, $ });
      if (handled && typeof handled.then === 'function') {
        handled.then((v) => {
          if (v !== false) {
            renderNav();
            render();
          }
        });
        return;
      }
      if (handled) {
        renderNav();
        render();
        return;
      }
    }

    if (String(action || '').startsWith('sm-') && window.HubSystemsMarket?.handle) {
      const handled = HubSystemsMarket.handle(action, btn, { user, toast, esc, $ });
      if (handled) {
        renderNav();
        render();
        return;
      }
    }

    if (String(action || '').startsWith('gov-') && window.HubGovernance?.handle) {
      const handled = HubGovernance.handle(action, btn, { user, toast, esc, $ });
      if (handled) {
        renderNav();
        render();
        return;
      }
    }

    const opsHandlers = [
      ['ov-', 'HubOverview'],
      ['op-', 'HubOperatingWS'],
      ['tk-', 'HubTasksWS'],
      ['ms-', 'HubMeasurementWS'],
      ['rp-', 'HubReportsWS'],
      ['ig-', 'HubIntegrationWS'],
      ['cr-', 'HubCoreWS'],
      ['cl-', 'HubClientsWS'],
      ['nt-', 'HubNotificationsWS'],
      ['sa-', 'HubSearchAdminWS'],
      ['sp-', 'HubSideProjectsWS'],
      ['hto-', 'HubRolesWS'],
      ['ag-', 'HubRolesWS'],
      ['rl-', 'HubRolesWS'],
      ['rn-', 'HubRentAdminWS'],
      ['ha-', 'HubRentAdminWS'],
      ['idn-', 'HubIdentityUI'],
      ['ps-', 'HubPoshaWS'],
    ];
    for (const [prefix, name] of opsHandlers) {
      if (String(action || '').startsWith(prefix) && window[name]?.handle) {
        const handled = window[name].handle(action, btn, {
          user,
          toast,
          esc,
          $,
          rerender: () => {
            renderNav();
            render();
          },
        });
        if (handled && typeof handled.then === 'function') {
          handled.then((v) => {
            if (v !== false) {
              renderNav();
              render();
            }
          });
          return;
        }
        if (handled) {
          renderNav();
          render();
          return;
        }
      }
    }

    switch (action) {
      case 'issue-decision': {
        const title = $('#decision-title')?.value.trim();
        const engine = $('#decision-engine')?.value;
        if (!title) return toast('اكتب نص القرار');
        HubStore.issueDecision(title, engine);
        toast('صدر قرار تشغيلي');
        break;
      }
      case 'exec-decision':
        HubStore.executeDecision(id);
        toast('تم تنفيذ القرار');
        break;
      case 'run-predict':
        HubStore.runPredictiveScan();
        toast('اكتمل المسح التنبؤي');
        break;
      case 'resolve-anomaly':
        HubStore.resolveAnomaly(id);
        toast('أُغلق الشذوذ');
        break;
      case 'gov-tab':
        govTab = btn.dataset.tab;
        break;
      case 'add-policy': {
        const title = $('#pol-title')?.value.trim();
        const scope = $('#pol-scope')?.value;
        if (!title) return toast('عنوان السياسة مطلوب');
        HubStore.addPolicy(title, scope);
        toast('أُضيفت مسودة سياسة');
        break;
      }
      case 'activate-policy':
        HubStore.activatePolicy(id);
        toast('فُعّلت السياسة');
        break;
      case 'issue-pr': {
        const type = $('#pr-type')?.value;
        const target = $('#pr-target')?.value.trim();
        const reason = $('#pr-reason')?.value.trim();
        let points = Number($('#pr-points')?.value || 0);
        if (!target || !reason) return toast('أكمل بيانات العقوبة/المكافأة');
        if (type === 'penalty' && points > 0) points = -Math.abs(points);
        if (type === 'reward') points = Math.abs(points);
        HubStore.issuePenaltyOrReward(type, target, reason, points);
        toast('تم الإصدار');
        break;
      }
      case 'add-constitution': {
        const article = $('#con-article')?.value.trim();
        const text = $('#con-text')?.value.trim();
        if (!article || !text) return toast('أكمل المادة والنص');
        HubStore.addConstitutionArticle(article, text);
        toast('أُضيفت مادة للدستور');
        break;
      }
      case 'tick-productivity':
        HubStore.tickProductivity();
        toast('تحدّثت الإنتاجية');
        break;
      case 'warn-emp':
        HubStore.warnEmployee(id);
        toast('صدر إنذار مبكر');
        break;
      case 'reward-emp':
        HubStore.rewardEmployee(id);
        toast('صرفت مكافأة تلقائية');
        break;
      case 'sync-all':
        HubStore.syncAllSystems();
        toast('تمت مزامنة كل الأنظمة');
        break;
      case 'sync-one':
        HubStore.syncSystem(id);
        toast('تمت المزامنة');
        break;
      case 'add-task': {
        const title = $('#task-title')?.value.trim();
        const details = $('#task-details')?.value.trim() || '';
        const assignee = $('#task-assignee')?.value;
        const priority = $('#task-priority')?.value;
        const project = $('#task-project')?.value.trim() || 'تشغيل يومي';
        const dueDate = $('#task-due')?.value || '';
        if (!title) return toast('عنوان المهمة مطلوب');
        HubStore.addTask(title, assignee, priority, project, { details, dueDate });
        toast('أُضيفت مهمة');
        break;
      }
      case 'task-status':
        HubStore.updateTaskStatus(id, btn.dataset.status);
        toast('تحدّثت حالة المهمة');
        break;
      case 'recalc-measure':
        HubStore.recalculateMeasurement();
        toast('أُعيد حساب القياس الموحد');
        break;
      case 'report-tab':
        reportTab = btn.dataset.tab;
        break;
      case 'gen-report':
        HubStore.generateReport(btn.dataset.type || reportTab);
        toast('التقرير جاهز للقائد الأعلى');
        break;
      case 'grant-sub': {
        const email = $('#op-sub-email')?.value.trim();
        const systemCode = $('#op-sub-system')?.value;
        const plan = $('#op-sub-plan')?.value.trim() || HubStore.getSettings?.()?.defaultGrantPlan || 'standard';
        if (!email || !systemCode) {
          toast('أدخل البريد والنظام');
          return;
        }
        HubStore.grantSubscription({ email, systemCode, plan, permissions: ['read', 'write'] });
        toast(`تم منح اشتراك ${systemCode}`);
        break;
      }
      case 'revoke-sub':
        HubStore.revokeSubscription(id);
        toast('أُلغي الاشتراك');
        break;
      case 'ping-gateway':
        HubStore.pingGateway();
        toast('فحص البوابة اكتمل');
        break;
      case 'toggle-connector':
        HubStore.toggleConnector(id);
        toast('تبدّلت حالة الموصل');
        break;
      case 'refresh-feed':
        toast('التدفق محدّث');
        break;
      case 'refresh-command':
        HubStore.refreshCommandStats();
        toast('تحدّث مركز التحكم');
        break;
      case 'advance-core':
        HubStore.advanceCoreModule(id);
        toast('تقدّم مكوّن النواة المشتركة');
        break;
      case 'advance-priority':
        HubStore.advancePriority(id);
        toast('دُفعت أولوية التنفيذ');
        break;
      case 'branches-apply-filters': {
        sessionStorage.setItem('hubBranchesSearch', $('#br-search')?.value.trim() || '');
        sessionStorage.setItem('hubBranchesCountryFilter', $('#br-country-filter')?.value || '');
        break;
      }
      case 'branches-clear-filters': {
        sessionStorage.removeItem('hubBranchesSearch');
        sessionStorage.removeItem('hubBranchesCountryFilter');
        break;
      }
      case 'branch-view-incubators': {
        const org = HubStore.get().empire.organization;
        const branch = (org.worldBranches || []).find((b) => String(b.id) === String(id));
        sessionStorage.setItem(
          'hubIncubatorBranchFilter',
          JSON.stringify({
            id: branch?.id || id,
            name: branch?.nameAr || branch?.name || btn.dataset.name || '',
            code: branch?.code || btn.dataset.code || '',
          })
        );
        activate('incubators');
        toast('تم فتح الحاضنات بفلتر الفرع');
        return;
      }
      case 'clear-incubator-branch-filter': {
        sessionStorage.removeItem('hubIncubatorBranchFilter');
        break;
      }
      case 'go-branches': {
        sessionStorage.removeItem('hubIncubatorBranchFilter');
        activate('organization');
        return;
      }
      case 'add-incubator': {
        const name = $('#inc-name')?.value.trim();
        const sector = $('#inc-sector')?.value.trim();
        if (!name) return toast('اسم الحاضنة مطلوب');
        HubStore.addIncubator(name, sector);
        toast('أُنشئت حاضنة');
        break;
      }
      case 'wallet-topup': {
        const owner = $('#wallet-owner')?.value;
        const amount = $('#wallet-amount')?.value;
        if (!HubStore.topupWallet(owner, amount)) return toast('تعذّر الشحن');
        toast('تم شحن المحفظة');
        break;
      }
      case 'wallet-burn': {
        const owner = $('#wallet-owner')?.value;
        const amount = $('#wallet-amount')?.value;
        if (!HubStore.burnPoints(owner, amount)) return toast('رصيد غير كافٍ أو مبلغ غير صالح');
        toast('تم استهلاك النقاط');
        break;
      }
      case 'toggle-market':
        HubStore.toggleMarketplaceSystem(id);
        toast('تحدّثت حالة النظام في السوق');
        break;
      case 'register-app': {
        const code = $('#app-code')?.value.trim();
        const nameAr = $('#app-name')?.value.trim();
        const category = $('#app-cat')?.value.trim() || 'أنظمة نايوش';
        const url = $('#app-url')?.value.trim() || (code ? `systems/${code.toLowerCase()}.html` : 'apps.html');
        if (!code || !nameAr) return toast('رمز النظام والاسم مطلوبان');
        HubStore.registerApp({
          code,
          nameAr,
          category,
          url,
          launchUrl: url,
          standaloneUrl: url,
          hubPath: `apps.html#${code.toLowerCase()}`,
          kind: 'system',
          icon: 'fa-cube',
          supportsStandalone: true,
          launchViaHub: true,
        });
        toast('تم تسجيل النظام في هوب');
        break;
      }
      case 'toggle-app':
        HubStore.toggleApp(id);
        toast('تحدّثت حالة النظام');
        break;
      case 'mark-all-notifications':
        HubStore.markAllNotificationsRead?.();
        toast('تم تعليم كل الإشعارات كمقروءة');
        break;
      case 'read-notification':
        HubStore.markNotificationRead?.(id);
        toast('تم تعليم الإشعار كمقروء');
        break;
      case 'demo-hub-notification':
        HubStore.pushNotification?.({
          source: 'HUB',
          sourceName: 'غرفة العمليات',
          title: 'إشعار تجريبي من هوب',
          body: 'هذا يؤكد أن مركز الإشعارات الموحّد يستقبل تنبيهات كل الأنظمة.',
          level: 'info',
          category: 'system',
          link: 'dashboard.html#notifications',
        });
        toast('أُضيف إشعار إلى هوب');
        break;
      case 'sp-reg-contacted':
        window.HubSideProjectRegistrations?.setStatus?.(id, 'تم التواصل', 'تم التواصل من غرفة العمليات');
        toast('تم تسجيل التواصل مع صاحب المشروع');
        break;
      case 'sp-reg-details': {
        const rec = window.HubSideProjectRegistrations?.openDetails?.(id);
        if (!rec) toast('الطلب غير موجود');
        return;
      }
      case 'add-store-item': {
        // Quick create has no media fields — durable product media lives on store.html#upload.
        toast('لحفظ منتج مع صورة/ملف/فيديو استخدم صفحة رفع المتجر الكاملة');
        window.location.href = 'store.html#upload';
        return;
      }
      case 'store-apply-filters': {
        storeUi.q = $('#store-q')?.value || '';
        storeUi.category = $('#store-f-cat')?.value || '';
        storeUi.kind = $('#store-f-kind')?.value || '';
        storeUi.status = $('#store-f-status')?.value || '';
        break;
      }
      case 'store-clear-filters': {
        storeUi.q = '';
        storeUi.category = '';
        storeUi.kind = '';
        storeUi.status = '';
        break;
      }
      case 'store-reload-orders':
        loadProductOrdersAdmin();
        return;
      case 'buy-store-item':
        if (!HubStore.placeStoreOrder(id, user.name || 'مشغّل هوب')) return toast('تعذّر البيع');
        toast('تم تسجيل عملية البيع');
        break;
      case 'pord-set-status': {
        const sel = root.querySelector(`[data-pord-status="${id}"]`);
        const status = sel?.value;
        if (!status) return toast('اختر حالة');
        updateProductOrderStatus(id, status)
          .then(() => {
            toast('تم تحديث حالة الطلب');
            loadProductOrdersAdmin();
          })
          .catch((err) => toast(err.message || 'تعذر التحديث'));
        return;
      }
      case 'pord-confirm':
        updateProductOrderStatus(id, 'confirmed')
          .then(() => {
            toast('تم تأكيد الطلب');
            loadProductOrdersAdmin();
          })
          .catch((err) => toast(err.message || 'تعذر التأكيد'));
        return;
      case 'pord-progress':
        updateProductOrderStatus(id, 'in_progress')
          .then(() => {
            toast('قيد التجهيز');
            loadProductOrdersAdmin();
          })
          .catch((err) => toast(err.message || 'تعذر التحديث'));
        return;
      case 'pord-complete':
        updateProductOrderStatus(id, 'completed')
          .then(() => {
            toast('اكتمل الطلب');
            loadProductOrdersAdmin();
          })
          .catch((err) => toast(err.message || 'تعذر الإكمال'));
        return;
      case 'pord-cancel':
        updateProductOrderStatus(id, 'cancelled')
          .then(() => {
            toast('أُلغي الطلب');
            loadProductOrdersAdmin();
          })
          .catch((err) => toast(err.message || 'تعذر الإلغاء'));
        return;
      case 'add-ad': {
        toast('لنشر إعلان مع مرفقات صورة/ملف/فيديو افتح استوديو الإعلانات');
        window.location.href = 'ads.html';
        return;
      }
      case 'toggle-ad':
        HubStore.toggleAd(id);
        toast('تحدّثت حالة الإعلان');
        break;
      case 'add-event': {
        toast('لإنشاء فعالية مع غلاف/مرفقات/فيديو افتح استوديو الفعاليات');
        window.location.href = 'events.html';
        return;
      }
      case 'save-settings': {
        if (btn.dataset.saving === '1') return;
        const patch = window.HubSettingsCenter?.collectDraft
          ? window.HubSettingsCenter.collectDraft(root)
          : (() => {
              const p = {};
              root.querySelectorAll('[data-set]').forEach((el) => {
                const key = el.dataset.set;
                if (!key || el.disabled) return;
                p[key] = el.type === 'checkbox' ? el.checked : el.value;
              });
              return p;
            })();
        const hexKeys = ['primaryColor', 'secondaryColor', 'accentColor', 'bgColor', 'textColor', 'surfaceColor'];
        for (const k of hexKeys) {
          if (patch[k] && !/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(String(patch[k]))) {
            toast(`يرجى إدخال لون صحيح بصيغة HEX للحقل: ${k}`);
            return;
          }
        }
        const saveBtns = root.querySelectorAll('[data-action="save-settings"]');
        saveBtns.forEach((b) => {
          b.dataset.saving = '1';
          b.disabled = true;
          b.dataset.prevHtml = b.innerHTML;
          b.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جارٍ الحفظ...';
        });
        window.HubSettingsCenter?.setSaveStatus?.(root, 'saving');
        const finishButtons = (label) => {
          saveBtns.forEach((b) => {
            b.dataset.saving = '0';
            b.disabled = false;
            if (label) b.innerHTML = label;
            else if (b.dataset.prevHtml) b.innerHTML = b.dataset.prevHtml;
          });
        };
        (async () => {
          const result = HubStore.saveSettingsAsync
            ? await HubStore.saveSettingsAsync(patch)
            : { ok: true, settings: HubStore.saveSettings(patch), message: 'تم حفظ التغييرات بنجاح' };
          if (!result?.ok) {
            finishButtons('<i class="fas fa-floppy-disk"></i> حفظ التغييرات');
            window.HubSettingsCenter?.setSaveStatus?.(root, 'dirty');
            window.HubSettingsCenter?.markDirty?.(root, true);
            toast(result?.error || 'تعذر حفظ التغييرات، يرجى المحاولة مرة أخرى.');
            return;
          }
          finishButtons('<i class="fas fa-check"></i> تم الحفظ');
          window.HubSettingsCenter?.setSaveStatus?.(root, 'saved');
          window.HubSettingsCenter?.markDirty?.(root, false);
          applyDashboardChrome();
          toast(result.message || 'تم حفظ التغييرات بنجاح');
          setTimeout(() => {
            finishButtons('<i class="fas fa-floppy-disk"></i> حفظ التغييرات');
            renderNav();
            render();
          }, 700);
        })().catch((err) => {
          console.error('[settings] save failed', err);
          finishButtons('<i class="fas fa-floppy-disk"></i> حفظ التغييرات');
          window.HubSettingsCenter?.setSaveStatus?.(root, 'dirty');
          toast('تعذر حفظ التغييرات، يرجى المحاولة مرة أخرى.');
        });
        return;
      }
      case 'reset-settings': {
        if (!confirm('إعادة كل الإعدادات الداخلية إلى القيم الافتراضية؟')) return;
        (async () => {
          const result = HubStore.resetSettingsAsync
            ? await HubStore.resetSettingsAsync()
            : { ok: true, settings: HubStore.resetSettings() };
          if (!result?.ok) {
            toast(result?.error || 'تعذر حفظ التغييرات، يرجى المحاولة مرة أخرى.');
            return;
          }
          applyDashboardChrome();
          toast(result.message || 'أُعيدت الإعدادات للافتراضي');
          renderNav();
          render();
        })();
        break;
      }
      case 'export-settings': {
        const blob = new Blob([JSON.stringify(HubStore.getSettings(), null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'naiosh-hub-settings.json';
        a.click();
        URL.revokeObjectURL(a.href);
        toast('تم تنزيل ملف الإعدادات');
        return;
      }
      default:
        break;
    }
    renderNav();
    render();
  });

  root.addEventListener('change', (e) => {
    const importInput = e.target.closest('#settings-import');
    if (importInput?.files?.[0]) {
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(String(reader.result || '{}'));
          if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('invalid');
          (async () => {
            const result = HubStore.saveSettingsAsync
              ? await HubStore.saveSettingsAsync(data)
              : { ok: true, settings: HubStore.saveSettings(data) };
            if (!result?.ok) {
              toast(result?.error || 'تعذر حفظ التغييرات، يرجى المحاولة مرة أخرى.');
              return;
            }
            applyDashboardChrome();
            toast(result.message || 'تم استيراد الإعدادات');
            renderNav();
            render();
          })();
        } catch {
          toast('ملف إعدادات غير صالح');
        }
      };
      reader.readAsText(importInput.files[0]);
      importInput.value = '';
      return;
    }
    const secEl = e.target.closest('[data-sec-change]');
    if (secEl && window.HubInfoSecurity?.handleChange) {
      if (HubInfoSecurity.handleChange(secEl)) {
        render();
      }
      return;
    }
    const dgEl = e.target.closest('[data-dg-change]');
    if (dgEl && window.HubDataGovernance?.handleChange) {
      if (HubDataGovernance.handleChange(dgEl)) {
        render();
      }
      return;
    }
    const autoEl = e.target.closest('[data-auto-change]');
    if (autoEl && window.HubSystemsAutomation?.handleChange) {
      if (HubSystemsAutomation.handleChange(autoEl)) {
        render();
      }
      return;
    }
    const wfEl = e.target.closest('[data-wf-change]');
    if (wfEl && window.HubWorkforce?.handleChange) {
      if (HubWorkforce.handleChange(wfEl)) {
        render();
      }
      return;
    }
    const smEl = e.target.closest('[data-sm-change]');
    if (smEl && window.HubSystemsMarket?.handleChange) {
      if (HubSystemsMarket.handleChange(smEl)) {
        render();
      }
      return;
    }
    const govEl = e.target.closest('[data-gov-change]');
    if (govEl && window.HubGovernance?.handleChange) {
      if (HubGovernance.handleChange(govEl)) {
        render();
      }
      return;
    }
    const tkEl = e.target.closest('[data-tk-change]');
    if (tkEl && window.HubTasksWS?.handleChange) {
      if (HubTasksWS.handleChange(tkEl)) {
        render();
      }
      return;
    }
    const crEl = e.target.closest('[data-cr-change]');
    if (crEl && window.HubCoreWS?.handleChange) {
      if (HubCoreWS.handleChange(crEl)) {
        render();
      }
      return;
    }
    const clEl = e.target.closest('[data-cl-change]');
    if (clEl && window.HubClientsWS?.handleChange) {
      if (HubClientsWS.handleChange(clEl)) {
        render();
      }
      return;
    }
    const ntEl = e.target.closest('[data-nt-change]');
    if (ntEl && window.HubNotificationsWS?.handleChange) {
      if (HubNotificationsWS.handleChange(ntEl)) {
        render();
      }
      return;
    }
    const spEl = e.target.closest('[data-sp-change], [data-sp-status]');
    if (spEl && window.HubSideProjectsWS?.handleChange) {
      if (HubSideProjectsWS.handleChange(spEl)) {
        render();
      }
      return;
    }
    const idnChangeEl = e.target.closest(
      '[data-action-change],[data-idn-q],[data-idn-type],[data-idn-org],[data-idn-branch],[data-idn-department],[data-idn-role],[data-idn-status],[data-cascade],[data-f]'
    );
    if (idnChangeEl && window.HubIdentityUI?.handleChange) {
      if (HubIdentityUI.handleChange(idnChangeEl)) {
        render();
      }
      return;
    }
    if (e.target.closest?.('[data-ha-q]') || e.target.matches?.('[data-ha-field="value"]')) {
      return;
    }
    const sel = e.target.closest('[data-action="sp-reg-status"]');
    if (!sel) return;
    const id = sel.dataset.id;
    const status = sel.value;
    window.HubSideProjectRegistrations?.setStatus?.(id, status, `تحديث الحالة من غرفة العمليات إلى ${status}`);
    toast(`تم تحديث الحالة: ${status}`);
    render();
  });

  const panelFromHash = () => {
    const raw = (window.location.hash || '#overview').replace(/^#/, '');
    const key = normalizePanelKey(raw.split('?')[0].split('&')[0] || 'overview');
    return TITLES[key] ? key : 'overview';
  };

  window.addEventListener('beforeunload', (e) => {
    if (current === 'settings' && window.HubSettingsCenter?.isDirty?.(root)) {
      e.preventDefault();
      e.returnValue = 'لديك تغييرات غير محفوظة. هل تريد المغادرة دون حفظها؟';
      return e.returnValue;
    }
  });

  const bootDashboard = async () => {
    if (HubStore.hydrateSettingsFromServer) {
      try {
        await HubStore.hydrateSettingsFromServer({ force: true });
      } catch (err) {
        console.warn('[settings] hydrate failed', err);
      }
    }
    const hash = panelFromHash();
    activate(hash);
  };
  bootDashboard();

  window.addEventListener('hashchange', () => {
    const rawKey = (window.location.hash || '').replace(/^#/, '').split('?')[0].split('&')[0];
    // Always rewrite legacy hash even when already on the unified panel
    if (rawKey === 'posha-clients') {
      try {
        history.replaceState(null, '', '#clients-mgmt');
      } catch (_) {
        location.hash = 'clients-mgmt';
      }
    }
    const next = panelFromHash();
    if (next !== current) activate(next);
  });

  window.addEventListener('hub-notifications-changed', () => {
    if (current === 'notifications' || current === 'search-admin') {
      try {
        render();
      } catch (_) {}
    }
  });

  let haRerenderTimer = null;
  const haModalOpen = () => !!document.querySelector('.ha-modal, .ha-modal-backdrop');

  const scheduleHaPanelRefresh = ({ forceBadge = false } = {}) => {
    if (haRerenderTimer) clearTimeout(haRerenderTimer);
    haRerenderTimer = setTimeout(() => {
      haRerenderTimer = null;
      // Never wipe the panel while a confirm modal is open — that looks like
      // the page closing/opening and kills in-progress decisions.
      if (current === 'rent-admin' && !haModalOpen()) {
        try {
          render();
        } catch (_) {}
      }
      refreshHaNavBadge({ force: !!forceBadge })
        .then((b) => {
          if (b?.changed || forceBadge || !document.querySelector('.nav-ha-badge')) {
            try {
              renderNav();
            } catch (_) {}
          }
        })
        .catch(() => {});
    }, 120);
  };

  window.addEventListener('hub-ha-rerender', () => {
    scheduleHaPanelRefresh({ forceBadge: false });
  });

  window.addEventListener('hub-higher-approvals-changed', () => {
    // KPI/badge only from API — do not force full hydrate here (prevents loop).
    scheduleHaPanelRefresh({ forceBadge: false });
  });

  // Async workspace updates (e.g. tasks saved after fetch) ask the dashboard to repaint.
  const onHubPanelRefresh = () => {
    try {
      renderNav();
      if (!haModalOpen()) render();
    } catch (_) {}
  };
  document.addEventListener('hub-panel-refresh', onHubPanelRefresh);
  window.addEventListener('hub-panel-refresh', onHubPanelRefresh);

  // Live HA badge from Postgres-backed API (deciders only). KPI poll only — no hydrate.
  refreshHaNavBadge({ force: false }).then(() => renderNav()).catch(() => {});
  setInterval(() => {
    refreshHaNavBadge({ force: false }).then((b) => {
      if (b?.changed) {
        try {
          renderNav();
        } catch (_) {}
      }
    });
  }, 20000);
})();
