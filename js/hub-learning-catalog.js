/**
 * كتالوج أكاديمية نايوش — دورات · دبلومات · مسارات تعلم
 * يُعرض في courses.html و diplomas.html ويُغذي متجر الأكاديمية.
 */
(() => {
  'use strict';

  const esc = (v = '') =>
    String(v)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const money = (n) => (window.HubCurrency?.format ? window.HubCurrency.format(n) : `${Number(n) || 0}$`);

  // أُزيلت البيانات الوهمية — الكتالوج الحقيقي على www.naioshacademy.com
  const COURSES = [];

  // أُزيلت البيانات الوهمية — الكتالوج الحقيقي على www.naioshacademy.com
  const DIPLOMAS = [];

  // أُزيلت البيانات الوهمية — الكتالوج الحقيقي على www.naioshacademy.com
  const COURSE_PATHS = [];

  // أُزيلت البيانات الوهمية — الكتالوج الحقيقي على www.naioshacademy.com
  const DIPLOMA_PATHS = [];

  const metaRow = (item) => `
    <div class="hub-learn-meta" aria-label="تفاصيل البرنامج">
      <span><i class="fas fa-layer-group"></i> ${esc(item.level)}</span>
      <span><i class="fas fa-calendar"></i> ${esc(item.duration)}</span>
      <span><i class="fas fa-clock"></i> ${esc(item.hours)}</span>
      <span><i class="fas fa-user"></i> ${esc(item.audience)}</span>
    </div>
  `;

  const listBlock = (title, items) => `
    <div class="hub-learn-list">
      <strong>${esc(title)}</strong>
      <ul>${(items || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
    </div>
  `;

  const renderProgramCard = (item, kind) => {
    const listTitle = kind === 'diploma' ? 'مسارات الدبلوم' : 'المحاور';
    const listItems = kind === 'diploma' ? item.tracks : item.modules;
    return `
      <article class="hub-feature-card hub-learn-card" data-learn-id="${esc(item.id)}">
        <div class="hub-learn-card-top">
          <span class="hub-learn-icon" aria-hidden="true"><i class="fas ${esc(item.icon)}"></i></span>
          <h3>${esc(item.title)}</h3>
        </div>
        <div class="price"><i class="fas fa-coins"></i> ${esc(String(item.points))} نقطة · ${esc(money(item.price))}</div>
        ${metaRow(item)}
        <p>${esc(item.desc)}</p>
        ${listBlock('ماذا تتقن؟', item.outcomes)}
        ${listBlock(listTitle, listItems)}
        <div class="hub-feature-actions">
          <a class="btn btn-primary" href="store.html?buy=${encodeURIComponent(item.storeId)}"><i class="fas fa-cart-plus"></i> سجّل الآن</a>
          <a class="btn btn-secondary" href="systems/academy.html?from=hub&return=${kind === 'diploma' ? 'diplomas' : 'courses'}.html#${kind === 'diploma' ? 'diplomas' : 'courses'}"><i class="fas fa-chalkboard-user"></i> افتح الأكاديمية</a>
        </div>
      </article>
    `;
  };

  const renderPathCard = (path) => `
    <article class="hub-feature-card">
      <h3>${esc(path.title)}</h3>
      <p>${esc(path.desc)}</p>
      ${listBlock('خطوات المسار', path.steps)}
      <div class="hub-feature-actions">
        <a class="btn btn-primary" href="${esc(path.cta.href)}">${esc(path.cta.label)}</a>
      </div>
    </article>
  `;

  const renderValueCards = (items) =>
    items
      .map(
        (v) => `
      <article class="hub-feature-card">
        <h3><i class="fas ${esc(v.icon)}"></i> ${esc(v.title)}</h3>
        <p>${esc(v.desc)}</p>
      </article>`
      )
      .join('');

  const mountCoursesPage = () => {
    const root = document.querySelector('[data-learn-page="courses"]');
    if (!root) return;

    const values = root.querySelector('[data-learn-values]');
    const catalog = root.querySelector('[data-learn-catalog]');
    const paths = root.querySelector('[data-learn-paths]');
    if (values) {
      values.innerHTML = renderValueCards([
        {
          icon: 'fa-bolt',
          title: 'تعلّم يتحوّل لتشغيل',
          desc: 'كل دورة مربوطة بأنظمة هوب الحقيقية: متجر، مكتب، غرفة عمليات — لا محتوى نظري معزول.',
        },
        {
          icon: 'fa-certificate',
          title: 'تسجيل واعتماد واضح',
          desc: 'سجّل بالنقاط أو الدفع عبر المتجر الموحّد، وادخل الأكاديمية بنفس هوية نايوش.',
        },
        {
          icon: 'fa-route',
          title: 'مسارات لا دورات مبعثرة',
          desc: 'مسارات جاهزة للمشغّل والحوكمة والمدرب — تعرف من أين تبدأ وإلى أين تصل.',
        },
      ]);
    }
    if (catalog) catalog.innerHTML = COURSES.map((c) => renderProgramCard(c, 'course')).join('');
    if (paths) paths.innerHTML = COURSE_PATHS.map(renderPathCard).join('');
  };

  const mountDiplomasPage = () => {
    const root = document.querySelector('[data-learn-page="diplomas"]');
    if (!root) return;

    const values = root.querySelector('[data-learn-values]');
    const catalog = root.querySelector('[data-learn-catalog]');
    const paths = root.querySelector('[data-learn-paths]');
    if (values) {
      values.innerHTML = renderValueCards([
        {
          icon: 'fa-graduation-cap',
          title: 'دبلوم = قدرة قيادية',
          desc: 'مسارات طويلة بمشاريع تخرج تطبيقية على فروع ومنصات حقيقية داخل هوب.',
        },
        {
          icon: 'fa-award',
          title: 'اعتماد مرتبط بالتشغيل',
          desc: 'التخرج يعني إثبات مهارة تشغيلية قابلة للقياس في غرفة العمليات — لا شهادة ورقية فقط.',
        },
        {
          icon: 'fa-sitemap',
          title: 'من المكتب إلى المنظومة',
          desc: 'اختر دبلوم المكتب أو الحوكمة أو المنظومة الكاملة حسب دورك في إمبراطورية نايوش.',
        },
      ]);
    }
    if (catalog) catalog.innerHTML = DIPLOMAS.map((d) => renderProgramCard(d, 'diploma')).join('');
    if (paths) paths.innerHTML = DIPLOMA_PATHS.map(renderPathCard).join('');
  };

  const storeItemsFromCatalog = () => {
    const mapItem = (item, kind) => ({
      id: item.storeId,
      title: item.title,
      desc: item.desc,
      price: item.price,
      points: item.points,
      category: 'أكاديمية',
      platformCode: 'ACADEMY',
      stock: kind === 'diploma' ? 60 : 160,
      status: 'active',
      badge: kind === 'diploma' ? 'دبلوم' : 'دورة',
      itemKind: 'خدمة',
      brand: 'أكاديمية نايوش',
      learnKind: kind,
      learnId: item.id,
    });
    return [...COURSES.map((c) => mapItem(c, 'course')), ...DIPLOMAS.map((d) => mapItem(d, 'diploma'))];
  };

  const mount = () => {
    mountCoursesPage();
    mountDiplomasPage();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }

  window.HubLearningCatalog = {
    COURSES,
    DIPLOMAS,
    COURSE_PATHS,
    DIPLOMA_PATHS,
    storeItemsFromCatalog,
    mount,
  };
})();
