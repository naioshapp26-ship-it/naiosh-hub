(() => {
  const ACTIONS = [
    { key: 'view', title: 'معاينة', icon: 'fa-eye', cls: 'hub-act-view' },
    { key: 'edit', title: 'تعديل', icon: 'fa-pen', cls: 'hub-act-edit' },
    { key: 'assign', title: 'تعيين', icon: 'fa-user-check', cls: 'hub-act-assign' },
    { key: 'delete', title: 'حذف', icon: 'fa-trash', cls: 'hub-act-delete' },
    { key: 'archive', title: 'أرشفة', icon: 'fa-archive', cls: 'hub-act-archive' },
  ];

  const ENTITY_LABELS = {
    apps: 'نظام',
    store: 'منتج / خدمة متجر',
    ads: 'إعلان',
    events: 'فعالية',
    products: 'منتج',
    incubators: 'حاضنة',
    tasks: 'مهمة',
    employees: 'موظف',
    policies: 'سياسة',
    systems: 'نظام سوق',
    connectors: 'موصل',
    platforms: 'منصة',
    branches: 'فرع',
    offices: 'مكتب إلكتروني',
    generic: 'سجل',
  };

  const FIELD_LABELS = {
    id: 'المعرّف',
    sku: 'الرمز',
    code: 'الكود',
    name: 'الاسم',
    nameAr: 'الاسم',
    title: 'العنوان',
    brand: 'العلامة',
    platform: 'المنصة',
    platformCode: 'كود المنصة',
    category: 'التصنيف',
    subcategory: 'التصنيف الفرعي',
    productType: 'نوع المنتج',
    itemKind: 'النوع',
    price: 'السعر',
    points: 'النقاط',
    stock: 'المخزون',
    sold: 'المبيعات',
    status: 'الحالة',
    publishStatus: 'حالة النشر',
    movement: 'الحركة',
    desc: 'شرح مبسط عن المنتج',
    description: 'شرح مبسط عن المنتج',
    details: 'التفاصيل',
    project: 'المشروع',
    assignee: 'المسؤول',
    priority: 'الأولوية',
    quality: 'الجودة',
    dueDate: 'موعد الانتهاء',
    adStartDate: 'تاريخ بداية الإعلان',
    adEndDate: 'تاريخ نهاية الإعلان',
    appearancePlaces: 'مكان ظهور الإعلان',
    socialShares: 'مشاركة منصات نايوش',
    publishTargets: 'مكان رفع الإعلان',
    companyName: 'اسم الشركة',
    companyAddress: 'عنوان الشركة',
    content: 'المحتوى',
    badge: 'الوسم',
    type: 'النوع',
    kind: 'النوع',
    date: 'التاريخ',
    time: 'الوقت',
    duration: 'المدة',
    speaker: 'المتحدث',
    department: 'القسم',
    assignee: 'المسؤول المعيّن',
    assignNote: 'ملاحظة التعيين',
    assignedAt: 'وقت التعيين',
    health: 'الصحة',
    views: 'المشاهدات',
    level: 'المستوى',
    sector: 'القطاع',
    members: 'الأعضاء',
    offices: 'المكاتب',
    platforms: 'المنصات',
    url: 'الرابط',
    icon: 'الأيقونة',
    priority: 'الأولوية',
    project: 'المشروع',
    quality: 'الجودة',
    scope: 'النطاق',
    role: 'الدور',
    hours: 'الساعات',
    country: 'الدولة',
    manager: 'مدير الفرع',
    erpCode: 'كود ERP',
    productivity: 'الإنتاجية',
    score: 'الدرجة',
    warned: 'إنذار سابق',
    nameEn: 'الاسم الإنجليزي',
    flagAlt: 'وصف العلم',
    archivedAt: 'تاريخ الأرشفة',
    party1Name: 'طرف أول',
    party1Phone: 'جوال الطرف الأول',
    party2Name: 'طرف ثاني',
    party2Phone: 'جوال الطرف الثاني',
    branch: 'الفرع',
    incubator: 'الحاضنة',
    office: 'المكتب',
    projectCategory: 'فئة المشروع',
    projectName: 'اسم المشروع',
    projectId: 'معرّف المشروع',
    docName: 'مستند',
    imageName: 'صورة',
    videoName: 'فيديو',
  };

  const HIDDEN_KEYS = new Set(['icon', 'flag', 'imageDataUrl']);

  const COMMON_META_KEYS = [
    'companyName',
    'companyAddress',
    'party1Name',
    'party1Phone',
    'party2Name',
    'party2Phone',
    'branch',
    'incubator',
    'platform',
    'office',
    'projectCategory',
    'projectCategoryId',
    'projectId',
    'projectName',
    'docName',
    'imageName',
    'videoName',
    'imageDataUrl',
  ];

  const optionList = (items, fallback) => {
    const list = (items || []).filter(Boolean);
    if (!list.length) return fallback;
    return list;
  };

  const hierarchyOptions = () => {
    const store = window.HubStore?.get?.();
    const branches = optionList(
      (store?.empire?.organization?.worldBranches || []).map((b) => b.nameAr || b.name),
      ['المقر الرئيسي', 'السعودية', 'مصر', 'الإمارات']
    );
    const incubators = optionList(
      (store?.empire?.organization?.incubators || []).map((i) => i.name),
      ['حاضنة تقنية', 'حاضنة سياحة', 'حاضنة صحة']
    );
    const platforms = optionList(
      (window.HubSovereignPlatforms?.list || store?.empire?.organization?.platforms || []).map(
        (p) => p.nameAr || p.name || p.code
      ),
      ['النظام التشغيلي الموحد', 'إدارة الموارد', 'التسويق والهوية']
    );
    const offices = ['المكتب الرئيسي', 'المكتب التشغيلي', 'المكتب الرقمي', 'مكتب الفروع'];
    return { branches, incubators, platforms, offices };
  };

  const fieldLabelHtml = (label, { required = false, optional = false } = {}) => {
    if (required) {
      return `${esc(label)} <span class="hub-req" aria-hidden="true">*</span>`;
    }
    if (optional) {
      return `${esc(label)} <span class="hub-optional">(اختياري)</span>`;
    }
    return esc(label);
  };

  const selectHtml = (id, label, options, value = '', required = false) => `
    <label class="hub-field" data-field-wrap="${esc(id)}">
      <span class="hub-field-label">${fieldLabelHtml(label, { required })}</span>
      <select id="hub-field-${esc(id)}" ${required ? 'required aria-required="true"' : ''}>
        <option value="">— اختر —</option>
        ${options
          .map((o) => `<option value="${esc(o)}" ${o === value ? 'selected' : ''}>${esc(o)}</option>`)
          .join('')}
      </select>
      <p class="hub-field-error" data-err-for="${esc(id)}" hidden></p>
    </label>`;

  const commonMetaFormHtml = (values = {}) => {
    const opts = hierarchyOptions();
    return `
      <div class="hub-form-block hub-common-meta">
        <h4><i class="fas fa-sitemap"></i> الشركة · الأطراف · الفرع · الحاضنة · المنصة · المرفقات</h4>
        <div class="hub-form-grid">
          <label class="hub-field" data-field-wrap="companyName">
            <span class="hub-field-label">${fieldLabelHtml('اسم الشركة', { required: true })}</span>
            <input id="hub-field-companyName" type="text" value="${esc(values.companyName || '')}" required aria-required="true" placeholder="اسم الشركة المقدِّمة للنظام" autocomplete="organization" />
            <p class="hub-field-error" data-err-for="companyName" hidden></p>
          </label>
          <label class="hub-field" data-field-wrap="companyAddress">
            <span class="hub-field-label">${fieldLabelHtml('عنوان الشركة', { required: true })}</span>
            <input id="hub-field-companyAddress" type="text" value="${esc(values.companyAddress || '')}" required aria-required="true" placeholder="العنوان / المدينة" />
            <p class="hub-field-error" data-err-for="companyAddress" hidden></p>
          </label>
          <label class="hub-field" data-field-wrap="party1Name">
            <span class="hub-field-label">${fieldLabelHtml('طرف أول', { required: true })}</span>
            <input id="hub-field-party1Name" type="text" value="${esc(values.party1Name || '')}" required aria-required="true" placeholder="اسم الطرف الأول" />
            <p class="hub-field-error" data-err-for="party1Name" hidden></p>
          </label>
          <label class="hub-field" data-field-wrap="party1Phone">
            <span class="hub-field-label">${fieldLabelHtml('رقم جوال الطرف الأول', { required: true })}</span>
            <input id="hub-field-party1Phone" type="tel" value="${esc(values.party1Phone || '')}" required aria-required="true" placeholder="05xxxxxxxx" dir="ltr" />
            <p class="hub-field-error" data-err-for="party1Phone" hidden></p>
          </label>
          <label class="hub-field" data-field-wrap="party2Name">
            <span class="hub-field-label">${fieldLabelHtml('طرف ثاني', { required: true })}</span>
            <input id="hub-field-party2Name" type="text" value="${esc(values.party2Name || '')}" required aria-required="true" placeholder="اسم الطرف الثاني" />
            <p class="hub-field-error" data-err-for="party2Name" hidden></p>
          </label>
          <label class="hub-field" data-field-wrap="party2Phone">
            <span class="hub-field-label">${fieldLabelHtml('رقم جوال الطرف الثاني', { required: true })}</span>
            <input id="hub-field-party2Phone" type="tel" value="${esc(values.party2Phone || '')}" required aria-required="true" placeholder="05xxxxxxxx" dir="ltr" />
            <p class="hub-field-error" data-err-for="party2Phone" hidden></p>
          </label>
          <label class="hub-field" data-field-wrap="branch">
            <span class="hub-field-label">${fieldLabelHtml('اسم الفرع أو البلد', { required: true })}</span>
            <input id="hub-field-branch" type="text" value="${esc(values.branchName || values.branchLabel || values.branch || '')}" required aria-required="true" placeholder="اكتب اسم الفرع التابع لك" autocomplete="organization" />
            <p class="hub-field-error" data-err-for="branch" hidden></p>
          </label>
          <div data-hub-geo-branch data-required="false" data-title="تحديد الموقع (اختياري)"></div>
          ${selectHtml('incubator', 'الحاضنة', opts.incubators, values.incubator || '', true)}
          ${selectHtml('platform', 'المنصة', opts.platforms, values.platform || '', true)}
          ${selectHtml('office', 'المكتب', opts.offices, values.office || '', true)}
        </div>
        <div class="hub-upload-grid">
          <label class="hub-upload-card">
            <span class="hub-field-label">${fieldLabelHtml('رفع ملف / مستند', { optional: true })}</span>
            <input id="hub-field-docFile" type="file" accept=".pdf,.doc,.docx,.xls,.xlsx,.txt,image/*" />
            <small>${esc(values.docName || 'PDF · Word · Excel · حتى 1500MB')}</small>
          </label>
          <label class="hub-upload-card">
            <span class="hub-field-label">${fieldLabelHtml('رفع صورة', { optional: true })}</span>
            <input id="hub-field-imageFile" type="file" accept="image/*" />
            <small>${esc(values.imageName || 'PNG · JPG · WEBP · حتى 1500MB')}</small>
          </label>
          <label class="hub-upload-card">
            <span class="hub-field-label">${fieldLabelHtml('رفع فيديو', { optional: true })}</span>
            <input id="hub-field-videoFile" type="file" accept="video/*" />
            <small>${esc(values.videoName || 'MP4 · MOV · WEBM · حتى 1500MB')}</small>
          </label>
        </div>
      </div>`;
  };

  const readFileMeta = async (input) => {
      const file = input?.files?.[0];
      if (!file) return null;
      const limits = window.HubUploadLimits;
      const maxBytes = limits?.MAX_FILE_BYTES || 1500 * 1024 * 1024;
      if (file.size > maxBytes) {
        return { error: limits?.sizeError?.(file) || 'حجم الملف أكبر من الحد المسموح' };
      }
      const base = { name: file.name, type: file.type, size: file.size, dataUrl: '', url: '' };
      const inlineMax = limits?.INLINE_DATA_URL_MAX_BYTES || 1_500_000;
      if (limits?.uploadFile && (file.size > inlineMax || !file.type.startsWith('image/'))) {
        try {
          const uploaded = await limits.uploadFile(file);
          return { ...base, url: uploaded.url, dataUrl: uploaded.url };
        } catch (err) {
          if (file.size > inlineMax || String(file.type).startsWith('video/')) {
            return { error: err.message || 'فشل رفع الملف' };
          }
        }
      }
      if (file.type.startsWith('image/') && file.size <= inlineMax) {
        return new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = () => resolve({ ...base, dataUrl: String(reader.result || '') });
          reader.onerror = () => resolve(base);
          reader.readAsDataURL(file);
        });
      }
      return base;
    };

  const collectCommonMeta = async (fallback = {}) => {
    const val = (id) => document.getElementById(`hub-field-${id}`)?.value.trim() || '';
    const companyName = val('companyName');
    const companyAddress = val('companyAddress');
    const party1Name = val('party1Name');
    const party1Phone = val('party1Phone');
    const party2Name = val('party2Name');
    const party2Phone = val('party2Phone');
    const branch = val('branch');
    const incubator = val('incubator');
    const platform = val('platform');
    const office = val('office');
    if (!companyName) return { error: 'اسم الشركة مطلوب.', field: 'companyName' };
    if (!companyAddress) return { error: 'عنوان الشركة مطلوب.', field: 'companyAddress' };
    if (!party1Name) return { error: 'طرف أول مطلوب.', field: 'party1Name' };
    if (!party1Phone) return { error: 'رقم جوال الطرف الأول مطلوب.', field: 'party1Phone' };
    if (!party2Name) return { error: 'طرف ثاني مطلوب.', field: 'party2Name' };
    if (!party2Phone) return { error: 'رقم جوال الطرف الثاني مطلوب.', field: 'party2Phone' };
    if (!branch) return { error: 'الفرع مطلوب.', field: 'branch' };
    if (!incubator) return { error: 'الحاضنة مطلوبة.', field: 'incubator' };
    if (!platform) return { error: 'المنصة مطلوبة.', field: 'platform' };
    if (!office) return { error: 'المكتب مطلوب.', field: 'office' };

    const [doc, image, video] = await Promise.all([
      readFileMeta(document.getElementById('hub-field-docFile')),
      readFileMeta(document.getElementById('hub-field-imageFile')),
      readFileMeta(document.getElementById('hub-field-videoFile')),
    ]);
    if (doc?.error) return { error: doc.error };
    if (image?.error) return { error: image.error };
    if (video?.error) return { error: video.error };

    return {
      companyName,
      companyAddress,
      party1Name,
      party1Phone,
      party2Name,
      party2Phone,
      branch,
      incubator,
      platform,
      office,
      docName: doc?.name || fallback.docName || '',
      imageName: image?.name || fallback.imageName || '',
      videoName: video?.name || fallback.videoName || '',
      imageDataUrl: image?.dataUrl || image?.url || fallback.imageDataUrl || '',
      docUrl: doc?.url || fallback.docUrl || '',
      videoUrl: video?.url || fallback.videoUrl || '',
    };
  };

  const metaColumnsHeader = () =>
    `<th>طرف أول</th><th>جوال ١</th><th>طرف ثاني</th><th>جوال ٢</th><th>الفرع</th><th>الحاضنة</th><th>المنصة</th><th>المكتب</th><th>مرفقات</th>`;

  const metaCells = (item = {}) => {
    const parts = [];
    if (item.docName) parts.push(`<i class="fas fa-file-lines" title="${esc(item.docName)}"></i>`);
    if (item.imageName) parts.push(`<i class="fas fa-image" title="${esc(item.imageName)}"></i>`);
    if (item.videoName) parts.push(`<i class="fas fa-video" title="${esc(item.videoName)}"></i>`);
    const files = parts.length ? parts.join(' ') : '—';
    return `<td>${esc(item.party1Name || '—')}</td>
      <td>${esc(item.party1Phone || '—')}</td>
      <td>${esc(item.party2Name || '—')}</td>
      <td>${esc(item.party2Phone || '—')}</td>
      <td>${esc(item.branch || '—')}</td>
      <td>${esc(item.incubator || '—')}</td>
      <td>${esc(item.platform || '—')}</td>
      <td>${esc(item.office || '—')}</td>
      <td title="${esc([item.docName, item.imageName, item.videoName].filter(Boolean).join(' · '))}">${files}</td>`;
  };

  const metaCardLine = (item = {}) => {
    if (!item.party1Name && !item.branch) return '';
    return `<div class="hub-meta-line">
      <span>${esc(item.party1Name || '—')} / ${esc(item.party2Name || '—')}</span>
      <span>${esc(item.branch || '—')} · ${esc(item.incubator || '—')}</span>
      <span>${esc(item.platform || '—')} · ${esc(item.office || '—')}</span>
    </div>`;
  };

  const toast = (msg) => {
    let el = document.getElementById('hub-toast-mini');
    if (!el) {
      el = document.createElement('div');
      el.id = 'hub-toast-mini';
      el.className = 'hub-toast-mini';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove('show'), 2200);
  };

  const esc = (v = '') =>
    String(v)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  // Edit / assign / delete / archive and «إضافة» are for staff only — visitors and customers see «معاينة» only.
  const canManage = () => {
    try {
      return !!(window.HubAuth && window.HubAuth.isLoggedIn() && window.HubAuth.isStaff());
    } catch (_) {
      return false;
    }
  };

  const rowHtml = (entity, id, opts = {}) => {
    const extra = opts.extra || '';
    const allowed = canManage() ? ACTIONS : ACTIONS.filter((a) => a.key === 'view');
    const buttons = allowed.map(
      (a) =>
        `<button type="button" class="hub-act ${a.cls}" data-hub-act="${a.key}" data-entity="${entity}" data-id="${id}" title="${a.title}" aria-label="${a.title}"><i class="fas ${a.icon}"></i></button>`
    ).join('');
    return `<div class="hub-row-actions" data-entity="${entity}" data-id="${id}">${buttons}${extra}</div>`;
  };

  const toolbarHtml = (entity, label) => {
    const name = label || `إضافة ${ENTITY_LABELS[entity] || 'سجل'}`;
    return `<div class="hub-page-actions" data-entity="${entity}">
      <button type="button" class="hub-page-act" data-hub-act="add" data-entity="${entity}"><i class="fas fa-plus"></i> ${name}</button>
    </div>`;
  };

  const ensurePageToolbar = () => {
    if (!canManage()) return;
    const page = document.body?.dataset?.marketPage || document.body?.dataset?.hubEntity;
    if (!page) return;
    // platforms page is a read-only sovereign catalog — no CRUD toolbar
    const map = {
      apps: 'apps',
      store: 'store',
      ads: 'ads',
      events: 'events',
      products: 'products',
      branches: 'branches',
      incubators: 'incubators',
      platforms: 'platforms',
    };
    const entity = map[page];
    if (!entity) return;
    if (document.querySelector(`.hub-page-actions[data-entity="${entity}"]`)) return;
    const host =
      document.querySelector('.market-hero') ||
      document.querySelector('.shop-top') ||
      document.querySelector('.products-hero') ||
      document.querySelector('.branches-head') ||
      document.querySelector('.branches-showcase') ||
      document.querySelector('.incubators-hero-head') ||
      document.querySelector('.incubators-hero') ||
      document.querySelector('.platforms-hero') ||
      document.querySelector('main .container') ||
      document.querySelector('main');
    if (!host) return;
    const bar = document.createElement('div');
    bar.innerHTML = toolbarHtml(entity);
    const node = bar.firstElementChild;
    if (
      host.classList.contains('market-hero') ||
      host.classList.contains('shop-top') ||
      host.classList.contains('products-hero') ||
      host.classList.contains('branches-head') ||
      host.classList.contains('branches-showcase') ||
      host.classList.contains('incubators-hero-head') ||
      host.classList.contains('incubators-hero') ||
      host.classList.contains('platforms-hero')
    ) {
      host.appendChild(node);
    } else {
      host.prepend(node);
    }
  };

  const afterChange = (entity, action, id) => {
    window.dispatchEvent(new CustomEvent('hub-data-changed', { detail: { entity, action, id } }));
    if (typeof window.hubRerender === 'function') window.hubRerender();
    else setTimeout(() => location.reload(), 350);
  };

  const recordTitle = (item) => item?.nameAr || item?.title || item?.name || item?.sku || item?.code || item?.id || 'سجل';

  const detailsGrid = (item) => {
    if (!item) return '<p class="hub-modal-empty">لا توجد بيانات لهذا السجل.</p>';
    const rows = Object.entries(item)
      .filter(([k, v]) => !HIDDEN_KEYS.has(k) && v !== undefined && v !== null && v !== '')
      .map(([k, v]) => {
        const label = FIELD_LABELS[k] || k;
        const val = typeof v === 'object' ? JSON.stringify(v) : v;
        return `<div class="hub-detail-row"><span>${esc(label)}</span><strong>${esc(val)}</strong></div>`;
      })
      .join('');
    return `<div class="hub-detail-grid">${rows}</div>`;
  };

  const ensureModal = () => {
    let modal = document.getElementById('hub-erp-modal');
    if (modal) return modal;
    modal = document.createElement('div');
    modal.id = 'hub-erp-modal';
    modal.className = 'hub-erp-modal';
    modal.innerHTML = `
      <div class="hub-erp-dialog" role="dialog" aria-modal="true" aria-labelledby="hub-erp-modal-title">
        <header class="hub-erp-head">
          <div>
            <p class="hub-erp-kicker" id="hub-erp-modal-kicker">تفاصيل السجل</p>
            <h3 id="hub-erp-modal-title">نموذج</h3>
          </div>
          <button type="button" class="hub-erp-close" data-hub-modal-close aria-label="إغلاق"><i class="fas fa-xmark"></i></button>
        </header>
        <div class="hub-erp-body" id="hub-erp-modal-body"></div>
        <footer class="hub-erp-foot" id="hub-erp-modal-foot"></footer>
      </div>`;
    document.body.appendChild(modal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.closest('[data-hub-modal-close]')) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
    });
    return modal;
  };

  const closeModal = () => {
    const modal = document.getElementById('hub-erp-modal');
    if (modal) modal.classList.remove('open');
  };

  const openModal = ({ title, kicker, body, foot }) => {
    const modal = ensureModal();
    document.getElementById('hub-erp-modal-title').textContent = title;
    document.getElementById('hub-erp-modal-kicker').textContent = kicker || 'نموذج نايوش هوب';
    document.getElementById('hub-erp-modal-body').innerHTML = body;
    document.getElementById('hub-erp-modal-foot').innerHTML = foot || '';
    modal.classList.add('open');
    try {
      const host = modal.querySelector('[data-hub-geo-branch]');
      if (host && window.HubGeoBranch) {
        const branchVal = modal.querySelector('#hub-field-branch')?.value || '';
        window.HubGeoBranch.mount(host, {
          required: false,
          title: 'تحديد الموقع (اختياري)',
          values: { branchName: branchVal },
        });
        host.addEventListener('hub-geo-confirmed', (ev) => {
          const d = ev.detail || {};
          const branchInput = modal.querySelector('#hub-field-branch');
          if (branchInput && d.branchName && !branchInput.value) branchInput.value = d.branchName;
        });
      }
    } catch (e) {
      console.warn('[hub-row-actions] geo mount', e);
    }
    return modal;
  };

  const openView = (entity, id) => {
    const item = window.HubStore?.getEntity?.(entity, id);
    if (!item) return toast('السجل غير موجود');
    let extra = '';
    if (entity === 'branches') {
      const org = window.HubStore?.get?.()?.empire?.organization || {};
      const all = org.incubators || [];
      const linked = all.filter(
        (i) =>
          String(i.branchId || '') === String(item.id) ||
          (item.code && String(i.branchCode || '').toUpperCase() === String(item.code).toUpperCase()) ||
          (item.nameAr && (i.branch === item.nameAr || i.branchName === item.nameAr))
      );
      let count = linked.length;
      if (!count) {
        const pool = (org.worldBranches || []).filter((b) => String(b.code || '').toUpperCase() !== 'HQ');
        const idx = pool.findIndex((b) => String(b.id) === String(item.id));
        if (idx >= 0 && pool.length) count = all.filter((i) => Number(i.num || 0) % pool.length === idx).length;
      }
      extra = `
        <div class="hub-form-block">
          <h4><i class="fas fa-seedling"></i> علاقات الفرع</h4>
          <p>الحاضنات التابعة لهذا الفرع: <strong>${count}</strong></p>
          <p class="hub-form-hint">إدارة الحاضنات تتم من صفحة الحاضنات المستقلة — بدون تكرار داخل الفروع.</p>
        </div>`;
    }
    openModal({
      title: recordTitle(item),
      kicker: `معاينة · ${ENTITY_LABELS[entity] || 'سجل'}`,
      body: `${detailsGrid(item)}${extra}`,
      foot: `
        <button type="button" class="hub-erp-btn ghost" data-hub-modal-close>إغلاق</button>
        ${
          entity === 'branches'
            ? `<button type="button" class="hub-erp-btn teal" id="hub-branch-go-incubators" data-id="${esc(id)}"><i class="fas fa-seedling"></i> عرض الحاضنات</button>`
            : canManage()
              ? `<button type="button" class="hub-erp-btn teal" data-hub-modal-go="assign" data-entity="${esc(entity)}" data-id="${esc(id)}"><i class="fas fa-user-check"></i> تعيين</button>`
              : ''
        }
        ${
          canManage()
            ? `<button type="button" class="hub-erp-btn blue" data-hub-modal-go="edit" data-entity="${esc(entity)}" data-id="${esc(id)}"><i class="fas fa-pen"></i> تعديل</button>`
            : ''
        }`,
    });
    document.getElementById('hub-branch-go-incubators')?.addEventListener('click', () => {
      sessionStorage.setItem(
        'hubIncubatorBranchFilter',
        JSON.stringify({
          id: item.id,
          name: item.nameAr || item.name || '',
          code: item.code || '',
        })
      );
      closeModal();
      if (typeof window.hubActivatePanel === 'function') window.hubActivatePanel('incubators');
      else {
        location.hash = 'incubators';
        if (typeof window.hubRerender === 'function') window.hubRerender();
      }
      toast('تم فتح الحاضنات بفلتر الفرع');
    });
  };

  const openAssign = (entity, id) => {
    const item = window.HubStore?.getEntity?.(entity, id);
    if (!item) return toast('السجل غير موجود');
    openModal({
      title: `تعيين · ${recordTitle(item)}`,
      kicker: `نموذج تعيين ${ENTITY_LABELS[entity] || 'سجل'}`,
      body: `
        ${detailsGrid(item)}
        <div class="hub-form-block">
          <h4><i class="fas fa-user-check"></i> بيانات التعيين</h4>
          <label>اسم المسؤول المعيّن
            <input id="hub-assign-name" type="text" value="${esc(item.assignee || '')}" placeholder="مثال: أحمد محمد — غرفة العمليات" />
          </label>
          <label>ملاحظة التعيين
            <textarea id="hub-assign-note" rows="3" placeholder="اكتب تفاصيل المهمة أو سبب التعيين…">${esc(item.assignNote || '')}</textarea>
          </label>
        </div>`,
      foot: `
        <button type="button" class="hub-erp-btn ghost" data-hub-modal-close>إلغاء</button>
        <button type="button" class="hub-erp-btn teal" id="hub-assign-save" data-entity="${esc(entity)}" data-id="${esc(id)}"><i class="fas fa-check"></i> حفظ التعيين</button>`,
    });
    document.getElementById('hub-assign-save')?.addEventListener('click', () => {
      const assignee = document.getElementById('hub-assign-name')?.value.trim();
      const assignNote = document.getElementById('hub-assign-note')?.value.trim();
      if (!assignee) return toast('اكتب اسم المسؤول');
      const ok = window.HubStore.entityAction(entity, id, 'assign', { assignee, assignNote });
      if (!ok) return toast('تعذّر التعيين');
      closeModal();
      toast(`تم التعيين إلى ${assignee}`);
      afterChange(entity, 'assign', id);
    });
  };

  const openEdit = (entity, id) => {
    const item = window.HubStore?.getEntity?.(entity, id);
    if (!item) return toast('السجل غير موجود');
    const current = recordTitle(item);
    const extraFields =
      entity === 'employees'
        ? `<label>الدور
            <input id="hub-edit-role" type="text" value="${esc(item.role || '')}" />
          </label>`
        : entity === 'tasks'
          ? `<label class="full-span">التفاصيل
              <textarea id="hub-edit-details" rows="3">${esc(item.details || '')}</textarea>
            </label>
            <label>المسؤول
              <input id="hub-edit-assignee" type="text" value="${esc(item.assignee || '')}" />
            </label>
            <label>الأولوية
              <select id="hub-edit-priority">
                ${['عاجل', 'عالي', 'متوسط', 'عادي']
                  .map(
                    (p) =>
                      `<option value="${esc(p)}" ${p === (item.priority || 'متوسط') ? 'selected' : ''}>${esc(p)}</option>`
                  )
                  .join('')}
              </select>
            </label>
            <label>المشروع
              <input id="hub-edit-project" type="text" value="${esc(item.project || '')}" />
            </label>
            <label>موعد الانتهاء
              <input id="hub-edit-dueDate" type="date" value="${esc(item.dueDate || '')}" />
            </label>`
          : entity === 'branches'
            ? `<label>الدولة / الموقع (كتابة حرة)
                <input id="hub-edit-country" type="text" value="${esc(item.country || '')}" placeholder="اكتب الدولة أو المدينة — بدون قائمة جاهزة" autocomplete="country-name" />
              </label>
              <div data-hub-geo-branch data-required="false" data-title="تحديد موقع الفرع (اختياري)"></div>
              <label>كود الفرع
                <input id="hub-edit-code" type="text" value="${esc(item.code || '')}" />
              </label>
              <label>مدير الفرع
                <input id="hub-edit-manager" type="text" value="${esc(item.manager || item.assignee || '')}" />
              </label>
              <label>الحالة
                <select id="hub-edit-status">
                  ${[
                    ['active', 'نشط'],
                    ['inactive', 'متوقف'],
                    ['planned', 'مخطط'],
                  ]
                    .map(
                      ([v, lab]) =>
                        `<option value="${esc(v)}" ${String(item.status || 'active') === v ? 'selected' : ''}>${esc(lab)}</option>`
                    )
                    .join('')}
                </select>
              </label>
              <label class="full-span">ساعات العمل / الموقع
                <input id="hub-edit-hours" type="text" value="${esc(item.hours || '')}" />
              </label>`
            : '';
    openModal({
      title: `تعديل · ${current}`,
      kicker: `نموذج تعديل ${ENTITY_LABELS[entity] || 'سجل'}`,
      body: `
        ${detailsGrid(item)}
        <div class="hub-form-block">
          <h4><i class="fas fa-pen"></i> تعديل البيانات</h4>
          <div class="hub-form-grid">
            <label class="${entity === 'tasks' ? 'full-span' : ''}">${entity === 'branches' ? 'اسم الفرع' : 'الاسم / العنوان'}
              <input id="hub-edit-title" type="text" value="${esc(current)}" />
            </label>
            ${extraFields}
          </div>
        </div>
        ${entity === 'branches' ? '' : commonMetaFormHtml(item)}`,
      foot: `
        <button type="button" class="hub-erp-btn ghost" data-hub-modal-close>إلغاء</button>
        <button type="button" class="hub-erp-btn blue" id="hub-edit-save" data-entity="${esc(entity)}" data-id="${esc(id)}"><i class="fas fa-check"></i> حفظ التعديل</button>`,
    });
    document.getElementById('hub-edit-save')?.addEventListener('click', async () => {
      const title = document.getElementById('hub-edit-title')?.value.trim();
      if (!title) return toast('العنوان مطلوب');
      const meta = entity === 'branches' ? {} : await collectCommonMeta(item);
      if (meta.error) return toast(meta.error);
      const patch = { title, ...meta };
      if (entity === 'employees') {
        patch.role = document.getElementById('hub-edit-role')?.value.trim() || item.role || 'تشغيل';
      }
      if (entity === 'tasks') {
        patch.details = document.getElementById('hub-edit-details')?.value.trim() || '';
        patch.assignee = document.getElementById('hub-edit-assignee')?.value.trim() || item.assignee || '';
        patch.priority = document.getElementById('hub-edit-priority')?.value || item.priority || 'متوسط';
        patch.project = document.getElementById('hub-edit-project')?.value.trim() || item.project || '';
        patch.dueDate = document.getElementById('hub-edit-dueDate')?.value || '';
      }
      if (entity === 'branches') {
        patch.country = document.getElementById('hub-edit-country')?.value.trim() || item.country || '';
        patch.code = (document.getElementById('hub-edit-code')?.value.trim() || item.code || '').toUpperCase();
        patch.manager = document.getElementById('hub-edit-manager')?.value.trim() || '';
        patch.assignee = patch.manager;
        patch.status = document.getElementById('hub-edit-status')?.value || item.status || 'active';
        patch.hours = document.getElementById('hub-edit-hours')?.value.trim() || item.hours || '';
        try {
          const geoHost = document.querySelector('#hub-erp-modal-body [data-hub-geo-branch]');
          const geo = window.HubGeoBranch?.collect?.(geoHost);
          if (geo) {
            if (geo.country) patch.country = geo.country;
            if (geo.city) patch.city = geo.city;
            if (geo.address) patch.address = geo.address;
            if (geo.lat != null) patch.lat = geo.lat;
            if (geo.lng != null) patch.lng = geo.lng;
            patch.locationSource = geo.locationSource || 'manual';
            patch.locationUpdatedAt = new Date().toISOString();
          }
        } catch {
          /* optional geo */
        }
      }
      const ok = window.HubStore.entityAction(entity, id, 'edit', patch);
      if (!ok) return toast('تعذّر التعديل');
      const eaType =
        entity === 'employees' || entity === 'staff'
          ? 'employee'
          : entity === 'products' || entity === 'store'
            ? 'product'
            : entity === 'ads'
              ? 'other'
              : entity === 'tasks'
                ? 'task'
                : 'other';
      const items = [
        meta.docUrl
          ? {
              id: String(meta.docUrl).replace(/^\/uploads\//, ''),
              url: meta.docUrl,
              name: meta.docName || 'ملف',
              kind: 'file',
            }
          : null,
        meta.imageDataUrl || meta.imageUrl
          ? {
              id: String(meta.imageDataUrl || meta.imageUrl || '').replace(/^\/uploads\//, ''),
              url: meta.imageDataUrl || meta.imageUrl,
              name: meta.imageName || 'صورة',
              kind: 'image',
            }
          : null,
        meta.videoUrl
          ? {
              id: String(meta.videoUrl).replace(/^\/uploads\//, ''),
              url: meta.videoUrl,
              name: meta.videoName || 'فيديو',
              kind: 'video',
            }
          : null,
      ].filter((x) => x && x.url && !String(x.url).startsWith('data:'));
      if (items.length && window.HubFormAttachments?.softPersistToEntity) {
        await window.HubFormAttachments.softPersistToEntity({
          entityType: eaType,
          entityId: id,
          items,
        });
      }
      closeModal();
      toast('تم التعديل');
      afterChange(entity, 'edit', id);
    });
  };

  const openConfirm = (entity, id, action) => {
    const item = window.HubStore?.getEntity?.(entity, id);
    if (!item) return toast('السجل غير موجود');
    const isDelete = action === 'delete';
    openModal({
      title: isDelete ? `حذف · ${recordTitle(item)}` : `أرشفة · ${recordTitle(item)}`,
      kicker: isDelete ? 'تأكيد الحذف' : 'تأكيد الأرشفة',
      body: `
        ${detailsGrid(item)}
        <div class="hub-form-block warn">
          <p>${isDelete ? 'سيتم حذف السجل نهائيًا من القائمة.' : 'سيتم أرشفة السجل وإخفاؤه من العرض النشط.'}</p>
        </div>`,
      foot: `
        <button type="button" class="hub-erp-btn ghost" data-hub-modal-close>إلغاء</button>
        <button type="button" class="hub-erp-btn ${isDelete ? 'red' : 'slate'}" id="hub-confirm-save"><i class="fas ${isDelete ? 'fa-trash' : 'fa-archive'}"></i> تأكيد</button>`,
    });
    document.getElementById('hub-confirm-save')?.addEventListener('click', () => {
      const ok = window.HubStore.entityAction(entity, id, action);
      if (!ok) return toast(isDelete ? 'تعذّر الحذف' : 'تعذّرت الأرشفة');
      closeModal();
      toast(isDelete ? 'تم الحذف' : 'تمت الأرشفة');
      afterChange(entity, action, id);
    });
  };

  const ADD_FORMS = {
    apps: {
      title: 'إضافة نظام',
      fields: [
        { id: 'nameAr', label: 'اسم النظام', required: true },
        { id: 'code', label: 'رمز النظام', value: '', required: true, placeholder: 'مثال: CRM' },
        { id: 'category', label: 'التصنيف', value: 'أنظمة نايوش', optional: true },
        { id: 'url', label: 'رابط التشغيل المباشر', value: '', optional: true },
      ],
      save: (v) =>
        window.HubStore.registerApp({
          nameAr: v.nameAr,
          code: v.code,
          kind: 'system',
          category: v.category || 'أنظمة نايوش',
          url: v.url || `systems/${String(v.code || 'sys').toLowerCase()}.html`,
          launchUrl: v.url || `systems/${String(v.code || 'sys').toLowerCase()}.html`,
          standaloneUrl: v.url || `systems/${String(v.code || 'sys').toLowerCase()}.html`,
          ...v,
        }),
    },
    systems: {
      title: 'إضافة نظام للسوق',
      fields: [
        { id: 'name', label: 'اسم النظام', required: true },
        { id: 'category', label: 'التصنيف', value: 'تشغيل' },
      ],
      save: (v) => window.HubStore.addMarketSystem?.(v),
    },
    store: {
      title: 'رفع منتج / خدمة على المتجر',
      fields: [
        { id: 'title', label: 'اسم المنتج أو الخدمة', required: true },
        { id: 'brand', label: 'العلامة', value: 'نايوش هوب' },
        {
          id: 'category',
          label: 'التصنيف الرئيسي',
          type: 'select',
          required: true,
          optionsFrom: 'storeCategories',
          value: 'تشغيل',
        },
        {
          id: 'itemKind',
          label: 'النوع',
          type: 'select',
          required: true,
          options: [
            { value: 'منتج', label: 'منتج' },
            { value: 'خدمة', label: 'خدمة' },
          ],
          value: 'منتج',
        },
        { id: 'price', label: 'السعر', value: '1000', type: 'number', required: true },
        { id: 'stock', label: 'المخزون', value: '20', type: 'number' },
        { id: 'points', label: 'النقاط', value: '50', type: 'number' },
        { id: 'sku', label: 'رمز SKU', value: '' },
        { id: 'platformCode', label: 'رمز المنصة', value: 'ACADEMY' },
        { id: 'desc', label: 'الوصف', value: '' },
      ],
      includeMarketplaces: true,
      save: (v) => window.HubStore.addStoreItem({ ...v, name: v.title, mirrorToCatalog: true }),
    },
    ads: {
      title: 'رفع إعلان نايوش',
      fields: [
        { id: 'title', label: 'عنوان الإعلان', required: true },
        { id: 'brand', label: 'العلامة / العلامة التجارية', value: 'نايوش هوب' },
        {
          id: 'adLevel',
          label: 'المستوى التشغيلي',
          type: 'select',
          required: true,
          optionsFrom: 'adOrgLevels',
          value: 'platform',
        },
        {
          id: 'productType',
          label: 'نوع المنتج',
          type: 'select',
          required: true,
          options: [
            { value: 'رقمية', label: 'رقمية' },
            { value: 'خدمية', label: 'خدمية' },
            { value: 'عينية', label: 'عينية' },
          ],
          value: 'رقمية',
        },
        {
          id: 'category',
          label: 'التصنيف',
          type: 'select',
          required: true,
          optionsFrom: 'storeCategories',
          value: 'إعلانات',
        },
        {
          id: 'subcategory',
          label: 'التصنيف الفرعي',
          type: 'select',
          optionsFrom: 'subcategories',
          value: '',
        },
        { id: 'price', label: 'السعر', value: '1000', type: 'number' },
        { id: 'adStartDate', label: 'تاريخ بداية الإعلان', type: 'date', required: true, value: new Date().toISOString().slice(0, 10) },
        { id: 'adEndDate', label: 'تاريخ نهاية الإعلان', type: 'date', required: true, value: '' },
        { id: 'desc', label: 'شرح مبسط عن المنتج / الإعلان', type: 'textarea', required: true, value: '' },
      ],
      includeProductExtras: true,
      includeAdTargets: true,
      includeProjectPicker: true,
      save: (v) => window.HubStore.addAdListing?.(v),
    },
    events: {
      title: 'إضافة فعالية',
      fields: [
        { id: 'name', label: 'اسم الفعالية', required: true },
        { id: 'description', label: 'الوصف', value: 'فعالية من هوب' },
        { id: 'date', label: 'التاريخ', type: 'date', value: new Date().toISOString().slice(0, 10) },
      ],
      save: (v) => window.HubStore.addEvent({ ...v, status: 'قادمة' }),
    },
    products: {
      title: 'رفع منتج نايوش',
      fields: [
        { id: 'name', label: 'اسم المنتج', required: true },
        {
          id: 'category',
          label: 'الفئة',
          type: 'select',
          required: true,
          optionsFrom: 'storeCategories',
          value: 'تشغيل',
        },
        { id: 'desc', label: 'وصف مختصر', type: 'textarea', required: true, value: '' },
        { id: 'price', label: 'السعر بالدولار (USD)', value: '49.99', type: 'number', required: true },
        { id: 'brand', label: 'الماركة (اختياري)', value: 'نايوش هوب' },
        { id: 'sku', label: 'رمز المنتج SKU (اختياري)', value: '' },
        { id: 'stock', label: 'الكمية المتاحة', value: '20', type: 'number' },
      ],
      includeProductExtras: false,
      save: (v) =>
        window.HubStore.addProduct?.({
          ...v,
          currency: 'USD',
          purchaseType: 'INTERNAL',
          itemKind: v.productType || 'رقمية',
          icon: 'fa-bag-shopping',
        }),
    },
    incubators: {
      title: 'إضافة حاضنة',
      fields: [
        { id: 'name', label: 'اسم الحاضنة', required: true },
        { id: 'sector', label: 'القطاع', value: 'عام' },
      ],
      save: (v) => window.HubStore.addIncubator(v.name, v.sector || 'عام', v),
    },
    tasks: {
      title: 'إضافة مهمة',
      fields: [
        { id: 'title', label: 'عنوان المهمة', required: true },
        { id: 'details', label: 'التفاصيل', type: 'textarea', required: true, value: '' },
        { id: 'assignee', label: 'المسؤول', value: 'فريق هوب' },
        {
          id: 'priority',
          label: 'الأولوية',
          type: 'select',
          value: 'متوسط',
          options: ['عاجل', 'عالي', 'متوسط', 'عادي'],
        },
        { id: 'project', label: 'المشروع', value: 'تشغيل يومي' },
        { id: 'dueDate', label: 'موعد الانتهاء', type: 'date', value: '' },
      ],
      save: (v) =>
        window.HubStore.addTask(v.title, v.assignee || 'فريق هوب', v.priority || 'متوسط', v.project || 'تشغيل يومي', {
          ...v,
          details: v.details || '',
          dueDate: v.dueDate || '',
        }),
    },
    employees: {
      title: 'إضافة موظف',
      fields: [
        { id: 'name', label: 'اسم الموظف', required: true },
        { id: 'role', label: 'الدور', value: 'تشغيل', required: true },
        { id: 'hours', label: 'ساعات العمل', value: '8', type: 'number' },
        { id: 'productivity', label: 'الإنتاجية %', value: '75', type: 'number' },
      ],
      save: (v) =>
        window.HubStore.addEmployee({
          name: v.name,
          role: v.role,
          hours: v.hours,
          productivity: v.productivity,
          score: v.productivity,
          ...v,
        }),
    },
    branches: {
      title: 'إضافة فرع',
      fields: [
        { id: 'nameAr', label: 'اسم الفرع (كتابة حرة)', required: true },
        {
          id: 'country',
          label: 'الدولة / الموقع',
          type: 'text',
          required: true,
          placeholder: 'اكتب الدولة أو المدينة — بدون قائمة جاهزة',
        },
        { id: 'code', label: 'كود الفرع (اختياري للتوافق)', value: '', required: false },
        { id: 'manager', label: 'مدير الفرع', value: '' },
        {
          id: 'status',
          label: 'الحالة',
          type: 'select',
          value: 'active',
          options: [
            { value: 'active', label: 'نشط' },
            { value: 'inactive', label: 'متوقف' },
            { value: 'planned', label: 'مخطط' },
          ],
        },
        { id: 'type', label: 'نوع الفرع', value: 'مكاتب خاصة' },
        { id: 'hours', label: 'ساعات العمل / الموقع', value: 'من 9:00 صباحًا إلى 6:00 مساءً' },
        { id: 'nameEn', label: 'الاسم بالإنجليزية', value: '' },
      ],
      save: (v) => window.HubStore.addBranch(v),
    },
    policies: {
      title: 'إضافة سياسة',
      fields: [
        { id: 'title', label: 'عنوان السياسة', required: true },
        { id: 'scope', label: 'النطاق', value: 'عام' },
      ],
      save: (v) => window.HubStore.addPolicy(v.title, v.scope || 'عام', v),
    },
    platforms: {
      title: 'إضافة منصة',
      fields: [
        { id: 'nameAr', label: 'اسم المنصة', required: true },
        { id: 'code', label: 'رمز المنصة', value: 'PLT', required: true },
        { id: 'role', label: 'الدور', value: 'تشغيل' },
      ],
      save: (v) => window.HubStore.addPlatform?.(v),
    },
    offices: {
      title: 'منح مكتب إلكتروني',
      fields: [
        { id: 'nameAr', label: 'اسم المكتب الإلكتروني', required: true },
        { id: 'manager', label: 'المسؤول', value: '' },
        { id: 'type', label: 'النوع', value: 'إلكتروني' },
      ],
      save: (v) => window.HubStore.addOffice?.(v),
    },
  };

  const resolveFieldOptions = (field, ctx = {}) => {
    if (Array.isArray(field.options)) return field.options;
    if (field.optionsFrom === 'storeCategories') {
      return (
        window.HubProductCategories?.optionsForForms?.() ||
        window.HubMarketplaceData?.storeCategoryOptions?.() ||
        (window.HubMarketplaceData?.SHOP_CATEGORIES || [])
          .filter((c) => c.id !== 'الكل')
          .map((c) => ({ value: c.id, label: c.name }))
      );
    }
    if (field.optionsFrom === 'subcategories') {
      const cat = ctx.category || document.getElementById('hub-add-category')?.value || '';
      const subs = window.HubMarketplaceData?.subcategoriesFor?.(cat) || [];
      return subs.map((s) => ({ value: s, label: s }));
    }
    if (field.optionsFrom === 'productTypes') {
      return (window.HubMarketplaceData?.PRODUCT_TYPES || []).map((t) => ({ value: t.value, label: t.label }));
    }
    if (field.optionsFrom === 'adOrgLevels') {
      return (window.HubMarketplaceData?.AD_ORG_LEVELS || []).map((l) => ({
        value: l.id,
        label: `${l.nameAr} — ${l.adType}`,
      }));
    }
    if (field.optionsFrom === 'branchCountries') {
      const fromStore = (window.HubStore?.get?.()?.empire?.organization?.countries || []).map((c) => ({
        value: c.name || c.nameAr,
        label: `${c.name || c.nameAr}${c.code ? ` (${c.code})` : ''}`,
        code: c.code,
      }));
      const fromData = (window.HubBranchesData?.COUNTRIES || []).map((c) => ({
        value: c.nameAr,
        label: `${c.nameAr}${c.code ? ` (${c.code})` : ''}`,
        code: c.code,
      }));
      const merged = [...fromStore, ...fromData];
      const seen = new Set();
      return merged.filter((o) => {
        const key = String(o.value || '');
        if (!key || seen.has(key)) return false;
        seen.add(key);
        return true;
      });
    }
    return [];
  };

  const fieldHtml = (f, ctx = {}) => {
    const optional = !f.required && f.optional !== false;
    const labelInner = fieldLabelHtml(f.label, { required: !!f.required, optional: !f.required && optional });
    const reqAttr = f.required ? 'required aria-required="true"' : '';
    const err = `<p class="hub-field-error" data-err-for="${esc(f.id)}" hidden></p>`;
    if (f.type === 'select') {
      const opts = resolveFieldOptions(f, ctx);
      return `<label class="hub-field" data-field-wrap="${esc(f.id)}">
        <span class="hub-field-label">${labelInner}</span>
        <select id="hub-add-${esc(f.id)}" ${reqAttr}>
          <option value="">— اختر —</option>
          ${opts
            .map((o) => {
              const val = typeof o === 'string' ? o : o.value;
              const lab = typeof o === 'string' ? o : o.label;
              return `<option value="${esc(val)}" ${String(val) === String(f.value || '') ? 'selected' : ''}>${esc(lab)}</option>`;
            })
            .join('')}
        </select>
        ${err}
      </label>`;
    }
    if (f.type === 'textarea') {
      return `<label class="hub-field full-span" data-field-wrap="${esc(f.id)}">
        <span class="hub-field-label">${labelInner}</span>
        <textarea id="hub-add-${esc(f.id)}" rows="3" ${reqAttr}>${esc(f.value || '')}</textarea>
        ${err}
      </label>`;
    }
    if (f.type === 'date') {
      return `<label class="hub-field" data-field-wrap="${esc(f.id)}">
        <span class="hub-field-label">${labelInner}</span>
        <input id="hub-add-${esc(f.id)}" type="date" value="${esc(f.value || '')}" ${reqAttr} />
        ${err}
      </label>`;
    }
    const ph = f.placeholder ? ` placeholder="${esc(f.placeholder)}"` : '';
    return `<label class="hub-field" data-field-wrap="${esc(f.id)}">
      <span class="hub-field-label">${labelInner}</span>
      <input id="hub-add-${esc(f.id)}" type="${f.type || 'text'}" value="${esc(f.value || '')}" ${reqAttr}${ph} autocomplete="off" />
      ${err}
    </label>`;
  };

  const clearHubFieldErrors = () => {
    document.querySelectorAll('#hub-erp-modal .hub-field-error').forEach((el) => {
      el.hidden = true;
      el.textContent = '';
    });
    document.querySelectorAll('#hub-erp-modal .hub-field.is-invalid, #hub-erp-modal .is-invalid').forEach((el) => {
      el.classList.remove('is-invalid');
    });
  };

  const showHubFieldError = (fieldId, message) => {
    const err = document.querySelector(`#hub-erp-modal [data-err-for="${fieldId}"]`);
    const wrap = document.querySelector(`#hub-erp-modal [data-field-wrap="${fieldId}"]`);
    const input =
      document.getElementById(`hub-add-${fieldId}`) || document.getElementById(`hub-field-${fieldId}`);
    if (wrap) wrap.classList.add('is-invalid');
    if (input) {
      input.classList.add('is-invalid');
      try {
        input.focus({ preventScroll: false });
      } catch {
        input.focus();
      }
    }
    if (err) {
      err.hidden = false;
      err.textContent = message;
    }
  };

  const multiSelectBlockHtml = (title, hint, idPrefix, items, iconClass = 'fa-check') => `
    <div class="hub-form-block hub-multi-block">
      <h4><i class="fas ${esc(iconClass)}"></i> ${esc(title)}</h4>
      <p class="hub-form-hint">${esc(hint)}</p>
      <div class="hub-multi-grid" id="${esc(idPrefix)}-grid">
        ${items
          .map(
            (it) => `<label class="hub-multi-chip">
              <input type="checkbox" data-multi="${esc(idPrefix)}" value="${esc(it.id)}" />
              <span><i class="${esc(it.icon || 'fa-circle')}"></i> ${esc(it.nameAr || it.label || it.id)}</span>
            </label>`
          )
          .join('')}
      </div>
    </div>`;

  const productExtrasFormHtml = (opts = {}) => {
    const places = opts.places || window.HubMarketplaceData?.AD_APPEARANCE_PLACES || [];
    const socials = window.HubMarketplaceData?.HUB_SOCIAL_PLATFORMS || [];
    return (
      multiSelectBlockHtml(
        opts.placesTitle || 'مكان ظهور الإعلان',
        opts.placesHint || 'يمكن اختيار أكثر من مكان ظهور للمنتج داخل هوب',
        'appear',
        places,
        'fa-map-location-dot'
      ) +
      multiSelectBlockHtml(
        'مشاركة بمنصات تواصل نايوش هوب',
        'اختر منصة أو أكثر — أو «كل المنصات»',
        'social',
        socials,
        'fa-share-nodes'
      )
    );
  };

  const groupMultiHtml = (title, idPrefix, options, selectAllLabel) => `
    <div class="hub-ad-target-group">
      <div class="hub-ad-target-head">
        <strong>${esc(title)}</strong>
        <label class="hub-ad-select-all">
          <input type="checkbox" data-ad-select-all="${esc(idPrefix)}" />
          ${esc(selectAllLabel)}
        </label>
      </div>
      <div class="hub-multi-grid" data-ad-group="${esc(idPrefix)}">
        ${options
          .map(
            (name) => `<label class="hub-multi-chip">
              <input type="checkbox" data-ad-target="${esc(idPrefix)}" value="${esc(name)}" />
              <span>${esc(name)}</span>
            </label>`
          )
          .join('')}
      </div>
    </div>`;

  const PROJECT_AD_CATEGORIES = [
    {
      id: 'private',
      nameAr: 'المشاريع الخاصة',
      icon: 'fa-gem',
      categoryIds: ['executable', 'experts', 'low-capital', 'low-loss', 'events', 'emotions'],
    },
    {
      id: 'light',
      nameAr: 'المشاريع الخفيفة',
      icon: 'fa-feather',
      categoryIds: ['home-light', 'cart', 'summer', 'winter', 'malls'],
    },
    {
      id: 'home',
      nameAr: 'المشاريع المنزلية',
      icon: 'fa-house',
      categoryIds: ['home-light', 'home-women'],
    },
  ];

  const readOpenedSideProjects = () => {
    try {
      const cur = JSON.parse(localStorage.getItem('naiosh_opportunity_engine_v1') || '[]');
      if (cur.length) return cur;
      return JSON.parse(localStorage.getItem('naiosh_side_projects_opened_v1') || '[]');
    } catch {
      return [];
    }
  };

  const projectsForAdCategory = (catId) => {
    const data = window.HubSideProjectsData;
    const cat = PROJECT_AD_CATEGORIES.find((c) => c.id === catId);
    if (!data?.projects || !cat) return [];
    const opened = readOpenedSideProjects();
    const openedIds = new Set(opened.map((o) => o.id));
    const list = data.projects.filter((p) => cat.categoryIds.includes(p.categoryId));
    const mine = list.filter((p) => openedIds.has(p.id));
    const rest = list.filter((p) => !openedIds.has(p.id));
    // أظهر مشاريعه المفتوحة أولًا ثم باقي الكتالوج
    return [...mine.map((p) => ({ ...p, mine: true })), ...rest].slice(0, 120);
  };

  const projectPickerFormHtml = () => `
    <div class="hub-form-block hub-project-picker" data-project-picker>
      <h4><i class="fas fa-compass"></i> المشاريع — خاصة · خفيفة · منزلية</h4>
      <p class="hub-form-hint">اختر فئة المشروع من مشاريع نايوش، ثم اختر مشروعك ليظهر اسمه في الإعلان بعد الحفظ.</p>
      <div class="hub-project-cats" role="radiogroup" aria-label="فئات المشاريع">
        ${PROJECT_AD_CATEGORIES.map(
          (c) => `<label class="hub-project-cat">
            <input type="radio" name="hub-project-cat" value="${esc(c.id)}" data-project-cat="${esc(c.id)}" />
            <span class="hub-project-cat-face">
              <i class="fas ${esc(c.icon)}"></i>
              <strong>${esc(c.nameAr)}</strong>
            </span>
          </label>`
        ).join('')}
      </div>
      <div class="hub-project-tools" hidden data-project-tools>
        <label class="grow">ابحث عن مشروعك
          <input type="search" id="hub-project-search" placeholder="اسم المشروع…" />
        </label>
        <label class="grow">المشروع المختار
          <input type="text" id="hub-field-projectName" readonly placeholder="سيظهر بعد الاختيار" />
        </label>
        <input type="hidden" id="hub-field-projectId" value="" />
        <input type="hidden" id="hub-field-projectCategory" value="" />
        <input type="hidden" id="hub-field-projectCategoryId" value="" />
      </div>
      <div class="hub-project-list" data-project-list hidden></div>
      <p class="hub-form-hint" data-project-empty hidden>لا مشاريع في هذه الفئة حاليًا.</p>
    </div>`;

  const paintProjectList = (catId, query = '') => {
    const listEl = document.querySelector('[data-project-list]');
    const tools = document.querySelector('[data-project-tools]');
    const empty = document.querySelector('[data-project-empty]');
    if (!listEl || !tools) return;
    const cat = PROJECT_AD_CATEGORIES.find((c) => c.id === catId);
    const q = String(query || '').trim().toLowerCase();
    let items = projectsForAdCategory(catId);
    if (q) items = items.filter((p) => `${p.title} ${p.section || ''}`.toLowerCase().includes(q));
    tools.hidden = false;
    document.getElementById('hub-field-projectCategoryId').value = catId;
    document.getElementById('hub-field-projectCategory').value = cat?.nameAr || '';
    if (!items.length) {
      listEl.hidden = true;
      listEl.innerHTML = '';
      if (empty) empty.hidden = false;
      return;
    }
    if (empty) empty.hidden = true;
    listEl.hidden = false;
    listEl.innerHTML = items
      .map(
        (p) => `<label class="hub-project-item${p.mine ? ' is-mine' : ''}">
          <input type="radio" name="hub-project-item" value="${esc(p.id)}" data-project-id="${esc(p.id)}" data-project-title="${esc(p.title)}" />
          <span>
            <strong>${esc(p.title)}</strong>
            <small>${p.mine ? 'مشروعك المفتوح · ' : ''}${esc(p.capital || '')} · ${esc(p.mode || '')}</small>
          </span>
        </label>`
      )
      .join('');
  };

  const wireProjectPicker = () => {
    const root = document.querySelector('[data-project-picker]');
    if (!root) return;

    const start = () => {
      if (!window.HubSideProjectsData?.projects?.length) {
        root.insertAdjacentHTML(
          'beforeend',
          '<p class="hub-form-hint warn">كتالوج المشاريع غير محمّل — أعد تحميل الصفحة.</p>'
        );
        return;
      }
      root.addEventListener('change', (e) => {
        const cat = e.target.closest('[data-project-cat]');
        if (cat) {
          document.getElementById('hub-field-projectId').value = '';
          document.getElementById('hub-field-projectName').value = '';
          paintProjectList(cat.value, document.getElementById('hub-project-search')?.value || '');
          return;
        }
        const item = e.target.closest('[data-project-id]');
        if (item) {
          const title = item.getAttribute('data-project-title') || '';
          document.getElementById('hub-field-projectId').value = item.value;
          document.getElementById('hub-field-projectName').value = title;
          const titleInput = document.getElementById('hub-add-title');
          if (titleInput && !titleInput.value.trim()) titleInput.value = `إعلان: ${title}`;
        }
      });
      document.getElementById('hub-project-search')?.addEventListener('input', (e) => {
        const catId = document.querySelector('input[name="hub-project-cat"]:checked')?.value;
        if (catId) paintProjectList(catId, e.target.value);
      });
    };

    if (window.HubSideProjectsData?.projects?.length) start();
    else if (window.HubSideProjectsDataReady?.then) window.HubSideProjectsDataReady.then(start).catch(start);
    else start();
  };

  const collectProjectPicker = () => {
    const projectCategoryId = document.getElementById('hub-field-projectCategoryId')?.value || '';
    const projectCategory = document.getElementById('hub-field-projectCategory')?.value || '';
    const projectId = document.getElementById('hub-field-projectId')?.value || '';
    const projectName = document.getElementById('hub-field-projectName')?.value || '';
    if (!projectCategoryId) return { error: 'اختر فئة المشروع (خاصة · خفيفة · منزلية)' };
    if (!projectId || !projectName) return { error: 'اختر مشروعك من القائمة حسب الفئة' };
    return { projectCategoryId, projectCategory, projectId, projectName };
  };

  const adTargetsFormHtml = () => {
    const opts = hierarchyOptions();
    return `<div class="hub-form-block hub-ad-targets-block">
      <h4><i class="fas fa-layer-group"></i> خيارات العرض — نظام متعدد الطبقات</h4>
      <p class="hub-form-hint">اعرض في الواجهة الرئيسية و/أو المكتب و/أو المنصة و/أو الحاضنة و/أو الفرع — الفروع تُكتب يدويًا بدون قائمة جاهزة</p>
      <label class="hub-multi-chip hub-ad-home-chip">
        <input type="checkbox" id="hub-ad-target-home" value="home" />
        <span><i class="fas fa-house"></i> عرض في الواجهة الرئيسية</span>
      </label>
      ${groupMultiHtml('المكتب', 'offices', opts.offices, 'كل المكاتب')}
      ${groupMultiHtml('المنصة', 'platforms', opts.platforms, 'كل المنصات')}
      ${groupMultiHtml('الحاضنة', 'incubators', opts.incubators, 'كل الحاضنات')}
      <div class="hub-ad-branches-free">
        <label class="hub-multi-chip">
          <input type="checkbox" data-ad-select-all="branches" id="hub-ad-branches-all" />
          <span>كل الفروع (بدون قائمة جاهزة)</span>
        </label>
        <label>فروع العرض — كتابة حرة
          <textarea id="hub-ad-branches-text" rows="2" placeholder="اكتب أسماء الفروع مفصولة بفاصلة — مثال: فرعي في عمّان، فرع الرياض"></textarea>
        </label>
        <p class="hub-form-hint">لا تُعرض قوائم دول/فروع قديمة للاختيار. اكتب الأسماء أو فعّل «كل الفروع».</p>
      </div>
    </div>`;
  };

  const collectAdTargets = () => {
    const home = !!document.getElementById('hub-ad-target-home')?.checked;
    const pick = (prefix) => {
      const all = document.querySelector(`input[data-ad-select-all="${prefix}"]`)?.checked;
      if (all) return ['*'];
      return Array.from(document.querySelectorAll(`input[data-ad-target="${prefix}"]:checked`)).map((el) => el.value);
    };
    const branchesAll = !!document.getElementById('hub-ad-branches-all')?.checked;
    const branchesText = String(document.getElementById('hub-ad-branches-text')?.value || '')
      .split(/[,،\n]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    return {
      home,
      offices: pick('offices'),
      branches: branchesAll ? ['*'] : branchesText,
      incubators: pick('incubators'),
      platforms: pick('platforms'),
    };
  };

  const wireAdTargetSelectAll = () => {
    document.querySelectorAll('input[data-ad-select-all]').forEach((master) => {
      master.addEventListener('change', () => {
        const prefix = master.dataset.adSelectAll;
        document.querySelectorAll(`input[data-ad-target="${prefix}"]`).forEach((el) => {
          el.checked = master.checked;
          el.disabled = master.checked;
        });
        if (prefix === 'branches') {
          const ta = document.getElementById('hub-ad-branches-text');
          if (ta) {
            ta.disabled = master.checked;
            if (master.checked) ta.value = '';
          }
        }
      });
    });
  };

  const marketplaceFormHtml = () => {
    const list = window.HubMarketplaceData?.MARKETPLACE_CONNECTORS || [];
    if (!list.length) return '';
    return `<div class="hub-form-block hub-marketplace-block">
      <h4><i class="fas fa-link"></i> ربط بمواقع البيع المباشر</h4>
      <p class="hub-form-hint">اربط المنتج/الخدمة بأمازون · علي بابا · تيمو · شي إن · نون · وأي متجر كبير</p>
      <div class="hub-mp-grid">
        ${list
          .map(
            (m) => `<div class="hub-mp-row" data-mp="${esc(m.id)}">
              <label class="hub-mp-check">
                <input type="checkbox" id="hub-add-mp_${esc(m.id)}" value="1" />
                <span><i class="${esc(m.icon)}"></i> ${esc(m.nameAr)}</span>
              </label>
              <input id="hub-add-mp_url_${esc(m.id)}" type="url" placeholder="${esc(m.placeholder || 'https://...')}" />
            </div>`
          )
          .join('')}
      </div>
      <div class="hub-form-grid" style="margin-top:10px">
        <label>اسم متجر إضافي
          <input id="hub-add-mp_custom_name" type="text" placeholder="مثال: سوق · ترينديول · جوميا" />
        </label>
        <label>رابط المتجر الإضافي
          <input id="hub-add-mp_url_custom" type="url" placeholder="https://..." />
        </label>
      </div>
    </div>`;
  };

  const fillSubcategories = (category, selected = '') => {
    const sel = document.getElementById('hub-add-subcategory');
    if (!sel) return;
    const subs = window.HubMarketplaceData?.subcategoriesFor?.(category) || [];
    sel.innerHTML =
      `<option value="">${subs.length ? '— اختر الفرعي —' : '— لا توجد قائمة فرعية —'}</option>` +
      subs.map((s) => `<option value="${esc(s)}" ${s === selected ? 'selected' : ''}>${esc(s)}</option>`).join('');
  };

  const collectMulti = (prefix) =>
    Array.from(document.querySelectorAll(`input[data-multi="${prefix}"]:checked`)).map((el) => el.value);

  const saveProductForm = async (form, publishStatus) => savePublishableForm('products', form, publishStatus);

  const savePublishableForm = async (entity, form, publishStatus) => {
    const values = {};
    for (const f of form.fields) {
      values[f.id] = document.getElementById(`hub-add-${f.id}`)?.value.trim() || '';
      if (f.required && !values[f.id]) return toast(`${f.label} مطلوب`);
    }
    if (values.adStartDate && values.adEndDate && values.adEndDate < values.adStartDate) {
      return toast('تاريخ نهاية الإعلان يجب أن يكون بعد البداية');
    }
    const appearancePlaces = collectMulti('appear');
    const socialShares = collectMulti('social');
    if (form.includeProductExtras && !appearancePlaces.length) {
      return toast('اختر مكان ظهور واحد على الأقل');
    }
    if (form.includeProductExtras && !socialShares.length) {
      return toast('اختر منصة تواصل واحدة على الأقل أو كل المنصات');
    }
    if (socialShares.includes('all')) {
      values.socialShares = (window.HubMarketplaceData?.HUB_SOCIAL_PLATFORMS || [])
        .filter((s) => s.id !== 'all')
        .map((s) => s.id);
    } else {
      values.socialShares = socialShares;
    }
    values.appearancePlaces = appearancePlaces;
    values.publishStatus = publishStatus;

    if (form.includeAdTargets) {
      const publishTargets = collectAdTargets();
      const hasTarget =
        publishTargets.home ||
        publishTargets.offices.length ||
        publishTargets.branches.length ||
        publishTargets.incubators.length ||
        publishTargets.platforms.length;
      if (!hasTarget) return toast('اختر خيار عرض: الواجهة الرئيسية أو مكتب/منصة/حاضنة/فرع');
      values.publishTargets = publishTargets;
      values.publishHome = publishTargets.home;
      values.targetOffices = publishTargets.offices;
      values.targetBranches = publishTargets.branches;
      values.targetIncubators = publishTargets.incubators;
      values.targetPlatforms = publishTargets.platforms;
      if (values.adLevel) {
        values.type = window.HubMarketplaceData?.adTypeForLevel?.(values.adLevel) || values.type;
        const meta = window.HubMarketplaceData?.adLevelMeta?.(values.adLevel);
        const places = new Set(values.appearancePlaces || []);
        if (meta?.appearance) places.add(meta.appearance);
        if (publishTargets.home) places.add('main_interface');
        values.appearancePlaces = Array.from(places);
      }
    }

    if (form.includeProjectPicker) {
      const proj = collectProjectPicker();
      if (proj.error) return toast(proj.error);
      Object.assign(values, proj);
      if (!values.title) values.title = `إعلان: ${proj.projectName}`;
    }

    const meta =
      entity === 'products' || entity === 'store'
        ? {}
        : await collectCommonMeta();
    if (meta.error) return toast(meta.error);
    Object.assign(values, meta);
    if (!values.brand && values.companyName) values.brand = values.companyName;
    if (entity === 'ads' && !values.content) values.content = values.desc || '';
    const ok = form.save(values);
    if (!ok) return toast('تعذّرت الإضافة');
    const savedId = ok?.id || ok?.item?.id || values.id || `hub-${entity}-${Date.now().toString(36)}`;
    const eaTypeAdd =
      entity === 'employees' || entity === 'staff'
        ? 'employee'
        : entity === 'products' || entity === 'store'
          ? 'product'
          : entity === 'tasks'
            ? 'task'
            : 'other';
    const addItems = [
      values.docUrl
        ? { id: String(values.docUrl).replace(/^\/uploads\//, ''), url: values.docUrl, name: values.docName || 'ملف', kind: 'file' }
        : null,
      values.imageDataUrl && !String(values.imageDataUrl).startsWith('data:')
        ? {
            id: String(values.imageDataUrl).replace(/^\/uploads\//, ''),
            url: values.imageDataUrl,
            name: values.imageName || 'صورة',
            kind: 'image',
          }
        : null,
      values.videoUrl
        ? {
            id: String(values.videoUrl).replace(/^\/uploads\//, ''),
            url: values.videoUrl,
            name: values.videoName || 'فيديو',
            kind: 'video',
          }
        : null,
    ].filter(Boolean);
    if (addItems.length && window.HubFormAttachments?.softPersistToEntity) {
      await window.HubFormAttachments.softPersistToEntity({
        entityType: eaTypeAdd,
        entityId: String(savedId),
        items: addItems,
      });
    }
    closeModal();
    const noun = entity === 'ads' ? 'الإعلان' : 'المنتج';
    const msg =
      publishStatus === 'deferred'
        ? `تم تأجيل نشر ${noun}`
        : publishStatus === 'draft'
          ? `تم حفظ مسودة ${noun}`
          : `تم حفظ ونشر ${noun}`;
    toast(msg);
    afterChange(entity, 'add');
  };

  const openAdd = (entity) => {
    // Customer-friendly product/store/ads upload uses the dedicated workspace wizard
    if (entity === 'products' || entity === 'store') {
      window.location.href = 'store.html#upload';
      return;
    }
    if (entity === 'ads') {
      window.location.href = 'ads.html#wizard';
      return;
    }
    const form = ADD_FORMS[entity];
    if (!form) return toast('استخدم نموذج الإضافة في الصفحة');
    const isPublishable = entity === 'products' || entity === 'ads';
    const defaultEnd = new Date();
    defaultEnd.setDate(defaultEnd.getDate() + 30);
    if (isPublishable) {
      const endField = form.fields.find((f) => f.id === 'adEndDate');
      if (endField && !endField.value) endField.value = defaultEnd.toISOString().slice(0, 10);
    }
    const kickers = {
      products: 'ارفع منتجك بخطوات بسيطة — السعر بالدولار',
      ads: 'إدارة إعلانات متعددة الطبقات + اختيار المشروع (خاصة · خفيفة · منزلية) من كتالوج نايوش',
      store: 'اختر المتجر ثم أدخل بيانات المنتج والرابط والسعر',
    };
    openModal({
      title: form.title,
      kicker: kickers[entity] || 'نموذج إضافة جديد — حقول هوب الإلزامية',
      body: `<div class="hub-form-block">
        <h4><i class="fas fa-plus-circle"></i> بيانات ${esc(ENTITY_LABELS[entity] || 'السجل')}</h4>
        <p class="hub-req-legend" data-req-legend>الحقول المميزة بعلامة <span class="hub-req">*</span> مطلوبة.</p>
        <div class="hub-form-grid">
        ${form.fields.map((f) => fieldHtml(f)).join('')}
        </div>
      </div>
      ${form.includeAdTargets ? adTargetsFormHtml() : ''}
      ${form.includeProjectPicker ? projectPickerFormHtml() : ''}
      ${
        form.includeProductExtras
          ? productExtrasFormHtml(
              form.includeAdTargets
                ? {
                    places: window.HubMarketplaceData?.AD_LAYER_APPEARANCE || [],
                    placesTitle: 'مكان الظهور',
                    placesHint: 'الواجهة الرئيسية · الصفحة الرئيسية للمكتب / المنصة / الحاضنة / الفرع',
                  }
                : {}
            )
          : ''
      }
      ${form.includeMarketplaces ? marketplaceFormHtml() : ''}
      ${
        entity === 'branches'
          ? '<div class="hub-form-block" style="margin-top:12px"><div data-hub-geo-branch data-required="false" data-title="تحديد موقع الفرع (اختياري)"></div></div>'
          : ''
      }
      ${entity === 'store' || entity === 'products' || entity === 'branches' ? '' : commonMetaFormHtml()}`,
      foot: isPublishable
        ? `
        <button type="button" class="hub-erp-btn ghost" data-hub-modal-close title="إلغاء"><i class="fas fa-xmark"></i> إلغاء</button>
        <button type="button" class="hub-erp-btn slate" id="hub-add-defer" title="تأجيل النشر"><i class="fas fa-clock"></i> تأجيل النشر</button>
        <button type="button" class="hub-erp-btn red" id="hub-add-save" title="حفظ"><i class="fas fa-floppy-disk"></i> حفظ</button>`
        : `
        <button type="button" class="hub-erp-btn ghost" data-hub-modal-close><i class="fas fa-xmark"></i> إلغاء</button>
        <button type="button" class="hub-erp-btn red" id="hub-add-save"><i class="fas fa-cloud-arrow-up"></i> ${entity === 'store' ? 'رفع على المتجر' : 'حفظ'}</button>`,
    });

    // cascading subcategory
    const catSel = document.getElementById('hub-add-category');
    if (catSel) {
      fillSubcategories(catSel.value);
      catSel.addEventListener('change', () => fillSubcategories(catSel.value));
    }

    if (entity === 'branches' && window.HubGeoBranch) {
      const geoHost = document.querySelector('#hub-erp-modal-body [data-hub-geo-branch]');
      if (geoHost) {
        const nameInput = document.getElementById('hub-add-nameAr');
        const countryInput = document.getElementById('hub-add-country');
        window.HubGeoBranch.mount(geoHost, {
          required: false,
          title: 'تحديد موقع الفرع (اختياري)',
          values: {
            branchName: nameInput?.value || '',
            country: countryInput?.value || '',
          },
          onChange: (d) => {
            if (nameInput && d.branchName && !nameInput.value) nameInput.value = d.branchName;
            if (countryInput && d.country && !countryInput.value) countryInput.value = d.country;
          },
        });
      }
    }

    if (form.includeProjectPicker) wireProjectPicker();

    if (form.includeAdTargets) {
      wireAdTargetSelectAll();
      const levelSel = document.getElementById('hub-add-adLevel');
      const applyLevelHint = () => {
        const meta = window.HubMarketplaceData?.adLevelMeta?.(levelSel?.value);
        if (!meta?.appearance) return;
        const chip = document.querySelector(`input[data-multi="appear"][value="${meta.appearance}"]`);
        if (chip) chip.checked = true;
      };
      levelSel?.addEventListener('change', applyLevelHint);
      applyLevelHint();
    }

    // social "all" exclusivity
    document.getElementById('social-grid')?.addEventListener('change', (e) => {
      const t = e.target;
      if (!(t instanceof HTMLInputElement) || t.dataset.multi !== 'social') return;
      if (t.value === 'all' && t.checked) {
        document.querySelectorAll('input[data-multi="social"]').forEach((el) => {
          if (el !== t) el.checked = false;
        });
      } else if (t.value !== 'all' && t.checked) {
        const all = document.querySelector('input[data-multi="social"][value="all"]');
        if (all) all.checked = false;
      }
    });

    document.getElementById('hub-add-save')?.addEventListener('click', async () => {
      if (isPublishable) return savePublishableForm(entity, form, 'published');
      clearHubFieldErrors();
      const values = {};
      for (const f of form.fields) {
        values[f.id] = document.getElementById(`hub-add-${f.id}`)?.value.trim() || '';
        if (f.required && !values[f.id]) {
          showHubFieldError(f.id, `${f.label} مطلوب.`);
          return toast(`${f.label} مطلوب.`);
        }
      }
      if (form.includeMarketplaces) {
        const list = window.HubMarketplaceData?.MARKETPLACE_CONNECTORS || [];
        list.forEach((m) => {
          const checked = document.getElementById(`hub-add-mp_${m.id}`)?.checked;
          values[`mp_${m.id}`] = checked ? '1' : '';
          values[`mp_url_${m.id}`] = document.getElementById(`hub-add-mp_url_${m.id}`)?.value.trim() || '';
        });
        values.mp_custom_name = document.getElementById('hub-add-mp_custom_name')?.value.trim() || '';
        values.mp_url_custom = document.getElementById('hub-add-mp_url_custom')?.value.trim() || '';
      }
      const meta = entity === 'branches' ? {} : await collectCommonMeta();
      if (meta.error) {
        if (meta.field) showHubFieldError(meta.field, meta.error);
        return toast(meta.error);
      }
      Object.assign(values, meta);
      if (entity === 'branches') {
        const geoHost = document.querySelector('#hub-erp-modal-body [data-hub-geo-branch]');
        const geo = window.HubGeoBranch?.collect?.(geoHost);
        if (geo) {
          if (geo.branchName && !values.nameAr) values.nameAr = geo.branchName;
          if (geo.country && !values.country) values.country = geo.country;
          values.city = geo.city || '';
          values.address = geo.address || '';
          values.lat = geo.lat;
          values.lng = geo.lng;
          values.locationSource = geo.locationSource || 'manual';
          values.locationConfirmed = geo.locationConfirmed;
          values.locationUpdatedAt = new Date().toISOString();
        }
      }

      // Server-side validation for apps (must match UI * markers)
      if (entity === 'apps') {
        try {
          const res = await fetch('/api/hub/apps', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({
              nameAr: values.nameAr,
              code: values.code,
              category: values.category,
              url: values.url,
              companyName: values.companyName,
              companyAddress: values.companyAddress,
              party1Name: values.party1Name,
              party1Phone: values.party1Phone,
              party2Name: values.party2Name,
              party2Phone: values.party2Phone,
              branch: values.branch,
              incubator: values.incubator,
              platform: values.platform,
              office: values.office,
            }),
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok || !data.ok) {
            if (data.field) showHubFieldError(data.field, data.error || 'تعذّرت الإضافة.');
            return toast(data.error || 'تعذّرت الإضافة على الخادم.');
          }
        } catch {
          return toast('تعذّر الاتصال بالخادم للتحقق من البيانات.');
        }
      }

      const ok = form.save(values);
      if (!ok || ok?.ok === false) {
        const err = ok?.error || window.HubStore?.registerApp?.lastError?.error || 'تعذّرت الإضافة.';
        const field = ok?.field || window.HubStore?.registerApp?.lastError?.field;
        if (field) showHubFieldError(field, err);
        return toast(err);
      }
      closeModal();
      toast(
        entity === 'store'
          ? 'تم رفع المنتج/الخدمة على المتجر'
          : entity === 'branches'
            ? 'تم حفظ الفرع'
            : entity === 'apps'
              ? 'تم إضافة النظام بنجاح'
              : 'تمت الإضافة مع بيانات الأطراف والهيكل'
      );
      afterChange(entity, 'add');
    });

    document.getElementById('hub-add-defer')?.addEventListener('click', async () => {
      if (isPublishable) return savePublishableForm(entity, form, 'deferred');
    });
  };

  const handleRow = (action, entity, id) => {
    if (!window.HubStore?.getEntity) return toast('المخزن غير جاهز');
    if (action === 'view') return openView(entity, id);
    if (!canManage()) return toast('هذا الإجراء متاح لفريق نايوش المخوّل فقط');
    if (action === 'assign') return openAssign(entity, id);
    if (action === 'edit') return openEdit(entity, id);
    if (action === 'delete' || action === 'archive') return openConfirm(entity, id, action);
  };

  document.addEventListener('click', (e) => {
    const go = e.target.closest('[data-hub-modal-go]');
    if (go) {
      e.preventDefault();
      handleRow(go.dataset.hubModalGo, go.dataset.entity, go.dataset.id);
      return;
    }
    const btn = e.target.closest('[data-hub-act]');
    if (!btn) return;
    e.preventDefault();
    const action = btn.dataset.hubAct;
    const entity = btn.dataset.entity || btn.closest('[data-entity]')?.dataset.entity || 'generic';
    const id = btn.dataset.id;
    if (action === 'add') {
      if (!canManage()) return toast('هذا الإجراء متاح لفريق نايوش المخوّل فقط');
      openAdd(entity);
    }
    else if (id) handleRow(action, entity, id);
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ensurePageToolbar, { once: true });
  } else {
    ensurePageToolbar();
  }

  window.HubActions = {
    ACTIONS,
    ENTITY_LABELS,
    COMMON_META_KEYS,
    rowHtml,
    toolbarHtml,
    toast,
    ensurePageToolbar,
    openView,
    openAssign,
    openEdit,
    openAdd,
    closeModal,
    metaColumnsHeader,
    metaCells,
    metaCardLine,
    commonMetaFormHtml,
  };
})();
