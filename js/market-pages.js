(() => {
  const page = document.body.dataset.marketPage;
  const data = window.HubMarketplaceData;
  const store = window.HubStore;
  if (!page || !data) return;

  /* «طريقة الشراء» تظهر مرة واحدة فوق شبكة المنتجات بدل تكرارها في كل بطاقة. */
  const showPurchaseStepsOnce = (grid) => {
    if (!grid || !grid.parentNode) return;
    const prev = grid.previousElementSibling;
    if (prev && prev.classList.contains('hub-purchase-steps-once')) return;
    const html = window.HubPurchase?.purchaseStepsHtml?.({}) || '';
    if (!html) return;
    const box = document.createElement('div');
    box.className = 'hub-purchase-steps-once';
    box.innerHTML = html;
    grid.parentNode.insertBefore(box, grid);
  };

  const esc = (v = '') =>
    String(v)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const money = (n) => (window.HubCurrency?.format ? window.HubCurrency.format(n) : `${Number(n) || 0}$`);

  const prefersReducedMotion = () =>
    typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const scrollToResults = (el) => {
    if (!el) return;
    requestAnimationFrame(() => {
      el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    });
  };

  const toast = (msg) => {
    let el = document.getElementById('market-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'market-toast';
      el.className = 'market-toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => {
      el.classList.remove('is-visible');
    }, 2200);
  };

  const setStat = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = String(value);
  };

  const actions = (entity, id) => (window.HubActions ? window.HubActions.rowHtml(entity, id) : '');
  const metaLine = (item) => (window.HubActions?.metaCardLine ? window.HubActions.metaCardLine(item) : '');

  const renderApps = () => {
    const apps = store?.get?.().empire?.apps || data.APPS.map((a) => ({ ...a, id: a.code }));
    const root = document.getElementById('market-grid');
    const tabs = document.getElementById('market-tabs');
    if (!root) return;
    const cats = ['الكل', 'أنظمة نايوش', ...Array.from(new Set(apps.map((a) => a.category))).filter((c) => c !== 'أنظمة نايوش')];
    let active = 'أنظمة نايوش';
    const launcher = window.HubLauncher;

    const paint = () => {
      const list = (active === 'الكل' ? apps : apps.filter((a) => a.category === active)).filter((a) => {
        if (a.status === 'archived') return false;
        // أنظمة نايوش: اعرض الشغّالة فقط (دومين حي)
        if (a.kind === 'system' || a.category === 'أنظمة نايوش') {
          return Boolean(window.HubLiveSystems?.isLive?.(a.code));
        }
        return true;
      });
      root.innerHTML = list
        .map((a) => {
          const app = launcher?.normalizeApp?.(a) || a;
          const isSystem = app.kind === 'system';
          const openHtml = launcher
            ? launcher.openButtonsHtml(app, { compact: !isSystem })
            : `<a class="btn-mini primary" href="${esc(app.url || 'apps.html')}"><i class="fas fa-arrow-left"></i> فتح</a>`;
          const site = window.HubReadySites?.findByLaunchCode?.(a.code || a.launchCode);
          const media =
            site?.face || site?.logo
              ? `<div class="card-media has-face">${
                  site.face
                    ? `<img class="card-face" src="${esc(site.face)}" alt="${esc(a.nameAr)}" loading="lazy" />`
                    : ''
                }${
                  site.logo
                    ? `<img class="card-logo" src="${esc(site.logo)}" alt="شعار ${esc(a.nameAr)}" loading="lazy" />`
                    : ''
                }</div>`
              : `<div class="card-icon"><i class="fas ${esc(a.icon || 'fa-cube')}"></i></div>`;
          return `<article class="market-card" id="${esc((a.code || '').toLowerCase())}">
            ${media}
            <span class="badge-soft">${esc(a.category)}</span>
            <h3>${esc(a.nameAr)}</h3>
            <p>${
              isSystem
                ? 'اضغط للانتقال مباشرة إلى النظام نفسه — يعمل عبر هوب أو بشكل منفرد، ويرفع إشعاراته ومعلوماته إلى هوب.'
                : 'أي نظام نايوش يمكنه الظهور هنا والارتباط بهوب للتشغيل الموحد.'
            }</p>
            <div class="meta">${a.status === 'active' ? 'متاح الآن' : 'قيد التجهيز'}${a.health ? ` · صحة ${a.health}%` : ''}${a.assignee ? ` · معيّن: ${esc(a.assignee)}` : ''}${app.lastSyncAt ? ' · مُزامَن' : ''}</div>
            ${metaLine(a)}
            <div class="card-actions">
              ${openHtml}
            </div>
            ${actions('apps', a.id || a.code)}
          </article>`;
        })
        .join('');
    };

    if (tabs) {
      tabs.innerHTML = cats
        .map((c) => `<button type="button" class="market-tab${c === active ? ' is-active' : ''}" data-cat="${esc(c)}">${esc(c)}</button>`)
        .join('');
      tabs.onclick = (e) => {
        const btn = e.target.closest('[data-cat]');
        if (!btn) return;
        active = btn.dataset.cat;
        tabs.querySelectorAll('.market-tab').forEach((t) => t.classList.toggle('is-active', t.dataset.cat === active));
        paint();
        scrollToResults(root);
      };
    }
    setStat('stat-apps', apps.length);
    setStat('stat-active', apps.filter((a) => a.status === 'active').length);
    paint();

    root.addEventListener('click', (e) => {
      const link = e.target.closest('[data-launch-code]');
      if (!link || !window.HubStore?.recordLaunch) return;
      window.HubStore.recordLaunch(link.dataset.launchCode, link.dataset.launchMode || 'hub');
    });
  };

  const renderStore = () => {
    const root = document.getElementById('market-grid');
    const tabs = document.getElementById('market-tabs');
    const banner = document.getElementById('naiosh-channel-banner');
    const section = document.getElementById('naiosh-products');
    if (!root) return;
    const shopCats = data.SHOP_CATEGORIES || data.STORE_CATEGORIES.map((c) => ({ id: c, name: c, icon: 'fa-tag' }));
    const preferredStore = window.HubStore?.getSettings?.()?.shopDefaultCategory;
    let active = shopCats.some((c) => c.id === preferredStore) ? preferredStore : 'الكل';
    /** قناة البيع: null = الكل، INTERNAL = منتجات داخل نايوش (ليس تصنيف «نايوش») */
    let channelFilter = null;
    const connectors = data.MARKETPLACE_CONNECTORS || [];

    const mergePublishedItem = (item) => {
      if (!item || !store?.get || !store?.save) return;
      const sales = store.get()?.empire?.salesStore;
      if (!sales) return;
      if (!Array.isArray(sales.items)) sales.items = [];
      const pid = String(item.productId || '');
      const sid = String(item.submissionId || '');
      const idx = sales.items.findIndex(
        (x) =>
          (pid && String(x.productId || '') === pid) ||
          (sid && String(x.submissionId || '') === sid) ||
          String(x.id || '') === String(item.id || '')
      );
      if (idx >= 0) {
        sales.items[idx] = { ...sales.items[idx], ...item, status: 'active', published: true };
      } else {
        sales.items.unshift({ ...item, status: 'active', published: true });
      }
      store.save();
    };

    const hydratePublishedFromServer = async () => {
      try {
        const res = await fetch('/api/hub/product-submissions/published', { headers: { Accept: 'application/json' } });
        const payload = await res.json().catch(() => ({}));
        if (!res.ok || !payload.ok || !Array.isArray(payload.items)) return 0;
        payload.items.forEach((item) => mergePublishedItem(item));
        return payload.items.length;
      } catch (_) {
        return 0;
      }
    };

    const loadItems = () => {
      const rawItems = store?.get?.().empire?.salesStore?.items || data.STORE_ITEMS;
      // One card per product: drop repeats by id and by normalised title (keeps the first one)
      const seenIds = new Set();
      const seenTitles = new Set();
      const normTitle = (t) => String(t || '').replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/\s+/g, ' ').trim().toLowerCase();
      return (rawItems || []).filter((i) => {
        if (window.HubReadySites?.isExcluded?.(i.title) || window.HubReadySites?.isExcluded?.(i.brand)) return false;
        const key = normTitle(i.title);
        if ((i.id && seenIds.has(i.id)) || (key && seenTitles.has(key))) return false;
        if (i.id) seenIds.add(i.id);
        if (key) seenTitles.add(key);
        return true;
      });
    };

    const isInternal = (i) => (window.HubPurchase?.resolvePurchaseType?.(i) || 'INTERNAL') === 'INTERNAL';

    const mpBadges = (item) => {
      const links = item.marketplaces || [];
      if (!links.length) return '';
      return `<div class="hub-mp-badges">${links
        .map((m) => {
          const meta = connectors.find((c) => c.id === m.id) || {};
          const label = m.nameAr || meta.nameAr || m.name || m.id;
          const featured = meta.featured ? ' is-featured' : '';
          const iconStyle = meta.color ? ` style="color:${esc(meta.color)}"` : '';
          const icon = `<i class="${esc(meta.icon || 'fas fa-store')}"${iconStyle}></i>`;
          const url = (m.url || '').trim();
          if (url && window.HubPurchase?.isHttpUrl?.(url)) {
            return `<button type="button" class="hub-mp-badge${featured}" data-external-buy="${esc(item.id)}" data-external-url="${esc(url)}">${icon} ${esc(label)}</button>`;
          }
          return `<span class="hub-mp-badge draft${featured}" data-mp="${esc(m.id)}">${icon} ${esc(label)}</span>`;
        })
        .join('')}</div>`;
    };

    const paintBanner = () => {
      if (!banner) return;
      if (channelFilter !== 'INTERNAL') {
        banner.hidden = true;
        banner.innerHTML = '';
        return;
      }
      banner.hidden = false;
      banner.innerHTML = `
        <div class="naiosh-channel-banner-inner">
          <span><i class="fas fa-store"></i> عرض منتجات <strong>داخل نايوش</strong> فقط (قناة البيع الداخلية — مستقلة عن تصنيف «نايوش»).</span>
          <button type="button" class="btn-mini" data-clear-channel-filter>عرض كل المنتجات</button>
        </div>`;
    };

    const paint = () => {
      const items = loadItems();
      let list = active === 'الكل' ? items.slice() : items.filter((i) => i.category === active);
      list = list.filter((i) => {
        const st = String(i.status || 'active').toLowerCase();
        if (st === 'archived' || st.includes('archive') || st === 'inactive') return false;
        // عند فلتر داخل نايوش: أظهر النشط + بانتظار المراجعة (حتى يظهر المنتج بعد الحفظ مباشرة)
        if (channelFilter === 'INTERNAL') {
          if (!isInternal(i)) return false;
          return true;
        }
        return st !== 'pending_review';
      });

      paintBanner();
      showPurchaseStepsOnce(root);

      root.innerHTML = list.length
        ? list
            .map((i) => {
              const P = window.HubPurchase;
              const purchaseType = P?.resolvePurchaseType?.(i) || 'INTERNAL';
              const priceLabel = P?.formatUsd?.(i.price) || money(i.price);
              const storeName = P?.storeLabel?.(i) || 'NAIOSh';
              const avail = P?.availabilityLabel?.(i) || 'متاح';
              const site = purchaseType === 'INTERNAL' ? window.HubReadySites?.siteForProduct?.(i) : null;
              const pending =
                String(i.status || '').toLowerCase().includes('pending') ||
                String(i.status || '').includes('مراجعة');
              const media =
                site?.face || site?.logo
                  ? `<div class="card-media has-face">${
                      site.face
                        ? `<img class="card-face" src="${esc(site.face)}" alt="${esc(site.nameAr || i.title)}" loading="lazy" />`
                        : ''
                    }${
                      site.logo
                        ? `<img class="card-logo" src="${esc(site.logo)}" alt="شعار ${esc(site.nameAr || i.title)}" loading="lazy" />`
                        : ''
                    }</div>`
                  : '';
              const actionsHtml =
                P?.cardActionsHtml?.(i, { detailsHref: `store.html?buy=${encodeURIComponent(i.id)}` }) ||
                `<button type="button" class="btn-mini primary" data-buy="${esc(i.id)}">اشترِ الآن</button>`;
              return `<article class="market-card" data-purchase-type="${esc(purchaseType)}" data-item-id="${esc(i.id)}">
            ${media}
            <span class="badge-soft">${esc(i.badge || i.itemKind || i.category)}</span>
            ${pending ? '<span class="badge-soft is-warn">بانتظار المراجعة</span>' : ''}
            <h3>${esc(i.title)}</h3>
            <div class="hub-purchase-meta">
              <span>المتجر: ${esc(storeName)}</span>
              <span>${esc(avail)}</span>
            </div>
            <p>${esc(i.desc || '')}</p>
            <div class="price price-usd">${esc(priceLabel)}</div>
            ${mpBadges(i)}
            ${metaLine(i)}
            <div class="card-actions">
              ${actionsHtml}
              ${
                purchaseType === 'INTERNAL' && site
                  ? (() => {
                      const href =
                        site.launchCode && window.HubLauncher?.getDirectLaunchUrl
                          ? window.HubLauncher.getDirectLaunchUrl(site.launchCode)
                          : site.href;
                      if (!href || href === 'about:blank') return '';
                      return `<a class="btn-mini" href="${esc(href)}" ${
                        site.launchCode ? `data-launch-code="${esc(site.launchCode)}" data-launch-mode="hub"` : ''
                      }><i class="fas fa-arrow-up-left"></i> ادخل الموقع</a>`;
                    })()
                  : ''
              }
            </div>
            ${actions('store', i.id)}
          </article>`;
            })
            .join('')
        : channelFilter === 'INTERNAL'
          ? `<div class="shop-empty" style="grid-column:1/-1">لا توجد منتجات متاحة داخل نايوش حاليًا.</div>`
          : `<div class="shop-empty" style="grid-column:1/-1">لا توجد عناصر في هذا التصنيف — ارفع منتجًا أو خدمة من النموذج أعلاه.</div>`;

      const allItems = loadItems();
      const mpCount = allItems.reduce((n, i) => n + (i.marketplaces?.length || 0), 0);
      setStat('stat-items', allItems.length);
      setStat('stat-orders', store?.get?.().empire?.salesStore?.orders?.length || 0);
      setStat('stat-cats', shopCats.length - 1);
      setStat('stat-mp', mpCount);
    };

    const showNaioshInternalProducts = ({ scroll = true } = {}) => {
      channelFilter = 'INTERNAL';
      active = 'الكل';
      if (tabs) {
        tabs.querySelectorAll('.market-tab').forEach((t) => t.classList.toggle('is-active', t.dataset.cat === 'الكل'));
      }
      paint();
      try {
        const url = new URL(window.location.href);
        url.hash = 'naiosh-products';
        url.searchParams.set('channel', 'internal');
        history.replaceState(null, '', url.pathname + url.search + url.hash);
      } catch (_) {
        try {
          history.replaceState(null, '', '#naiosh-products');
        } catch (e2) {}
      }
      if (scroll) scrollToResults(section || root);
    };

    const clearChannelFilter = () => {
      channelFilter = null;
      try {
        const url = new URL(window.location.href);
        url.searchParams.delete('channel');
        history.replaceState(null, '', url.pathname + url.search + (url.hash || ''));
      } catch (_) {}
      paint();
    };

    if (tabs) {
      tabs.innerHTML = shopCats
        .map(
          (c) =>
            `<button type="button" class="market-tab${c.id === active ? ' is-active' : ''}" data-cat="${esc(c.id)}"><i class="fas ${esc(c.icon || 'fa-tag')}"></i> ${esc(c.name)}</button>`
        )
        .join('');
      tabs.onclick = (e) => {
        const btn = e.target.closest('[data-cat]');
        if (!btn) return;
        active = btn.dataset.cat;
        tabs.querySelectorAll('.market-tab').forEach((t) => t.classList.toggle('is-active', t.dataset.cat === active));
        paint();
        scrollToResults(section || root);
      };
    }

    if (banner) {
      banner.onclick = (e) => {
        if (e.target.closest('[data-clear-channel-filter]')) {
          clearChannelFilter();
        }
      };
    }

    root.onclick = (e) => {
      const externalBtn = e.target.closest('[data-external-buy]');
      if (externalBtn && window.HubPurchase?.confirmExternalOpen) {
        e.preventDefault();
        const id = externalBtn.getAttribute('data-external-buy');
        const items = loadItems();
        const item = items.find((x) => String(x.id) === String(id)) || {
          id,
          purchaseType: 'EXTERNAL',
          productUrl: externalBtn.getAttribute('data-external-url'),
        };
        window.HubPurchase.confirmExternalOpen(item).then((res) => {
          if (res.cancelled) return;
          if (!res.ok) toast(res.error || 'تعذر فتح المتجر');
        });
        return;
      }
      const launch = e.target.closest('[data-launch-code]');
      if (launch && window.HubLauncher?.launch) {
        e.preventDefault();
        window.HubLauncher.launch(launch.dataset.launchCode, { mode: 'hub' });
        return;
      }
      const cartBtn = e.target.closest('[data-cart]');
      if (cartBtn && window.HubCart?.add) {
        const items = loadItems();
        const item = items.find((x) => String(x.id) === String(cartBtn.dataset.cart));
        if (item && window.HubPurchase?.resolvePurchaseType?.(item) === 'EXTERNAL') {
          toast('هذا المنتج يُشترى من متجر خارجي — استخدم زر الانتقال إلى المتجر.');
          return;
        }
        if (item) {
          window.HubCart.add(item);
          toast(`أُضيف للسلة: ${item.title}`);
        }
        return;
      }
      const btn = e.target.closest('[data-buy]');
      if (!btn) return;
      const items = loadItems();
      const buyItem = items.find((x) => String(x.id) === String(btn.dataset.buy));
      if (buyItem && window.HubPurchase?.resolvePurchaseType?.(buyItem) === 'EXTERNAL') {
        window.HubPurchase.confirmExternalOpen(buyItem);
        return;
      }
      if (window.HubReadySites?.buyThenOpen) {
        const result = window.HubReadySites.buyThenOpen(btn.dataset.buy);
        if (!result.ok) return toast(result.error || 'تعذّر إتمام الطلب');
        toast(`تم الشراء داخل نايوش: ${result.order.title}`);
        paint();
        setStat('stat-orders', store.get().empire.salesStore.orders.length);
        setStat('stat-items', store.get().empire.salesStore.items.length);
        if (result.openHref && /^https?:\/\//i.test(result.openHref)) {
          setTimeout(() => {
            if (result.site?.launchCode && window.HubLauncher?.launch) {
              window.HubLauncher.launch(result.site.launchCode, { mode: 'hub', force: true });
            }
          }, 400);
        }
        return;
      }
      if (!store?.placeStoreOrder) return;
      const order = store.placeStoreOrder(btn.dataset.buy, 'زائر المتجر');
      if (!order) return toast('تعذّر إتمام الطلب');
      toast(`تم الشراء: ${order.title}`);
      paint();
      setStat('stat-orders', store.get().empire.salesStore.orders.length);
      setStat('stat-items', store.get().empire.salesStore.items.length);
    };

    // استعادة فلتر القناة من الرابط إن وُجد
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('channel') === 'internal' || window.location.hash === '#naiosh-products') {
        channelFilter = params.get('channel') === 'internal' ? 'INTERNAL' : channelFilter;
        if (params.get('channel') === 'internal') channelFilter = 'INTERNAL';
      }
    } catch (_) {}

    paint();
    hydratePublishedFromServer().then((n) => {
      if (n > 0) paint();
    });

    window.HubMarketPages = window.HubMarketPages || {};
    window.HubMarketPages.refreshStore = () => {
      paint();
      hydratePublishedFromServer().then((n) => {
        if (n > 0) paint();
      });
    };
    window.HubMarketPages.showNaioshInternalProducts = showNaioshInternalProducts;
    window.HubMarketPages.clearChannelFilter = clearChannelFilter;
  };

  const renderAds = () => {
    const scopeTitles = {
      home: 'إعلانات الواجهة الرئيسية',
      offices: 'إعلانات المكتب',
      branches: 'إعلانات الفرع',
      incubators: 'إعلانات الحاضنة',
      platforms: 'إعلانات المنصة',
      multi: 'إعلانات متعددة الطبقات',
    };
    const scopeParam = new URLSearchParams(window.location.search).get('scope') || '';
    const allListings = (store?.get?.().empire?.adsStudio?.listings || data.ADS).filter(
      (a) => a.status === 'active' && a.publishStatus !== 'deferred' && a.publishStatus !== 'draft'
    );
    const listings = scopeParam
      ? allListings.filter((a) =>
          window.HubStore?.adMatchesScope ? window.HubStore.adMatchesScope(a, scopeParam) : (a.scope || 'platforms') === scopeParam
        )
      : allListings;
    const root = document.getElementById('ads-grid');
    const tabs = document.getElementById('market-tabs');
    const catsRoot = document.getElementById('ads-cats');
    const heroTitle = document.querySelector('.market-hero h1');
    const heroDesc = document.querySelector('.market-hero p');
    if (!root) return;
    let active = 'all';

    if (heroTitle && scopeTitles[scopeParam]) {
      heroTitle.textContent = scopeTitles[scopeParam];
    }
    if (heroDesc && scopeTitles[scopeParam]) {
      heroDesc.textContent = `تشغيل إعلانات ${scopeTitles[scopeParam].replace('إعلانات ', '')} عبر نظام متعدد الطبقات — مكتب · منصة · حاضنة · فرع · الواجهة الرئيسية.`;
    }

    const targetBadge = (a) => {
      const t = a.publishTargets || {};
      const bits = [];
      if (t.home) bits.push('الواجهة الرئيسية');
      if ((t.offices || []).length) bits.push('مكتب');
      if ((t.platforms || []).length) bits.push('منصة');
      if ((t.incubators || []).length) bits.push('حاضنة');
      if ((t.branches || []).length) bits.push('فرع');
      if (!bits.length && a.scope) bits.push(scopeTitles[a.scope]?.replace('إعلانات ', '') || a.scope);
      return bits.join(' · ') || 'منصة';
    };

    const paint = () => {
      const list = active === 'all' ? listings : listings.filter((a) => a.category === active);
      root.innerHTML = list.length
        ? list
            .map((a) => {
              const levelMeta = window.HubMarketplaceData?.adLevelMeta?.(a.adLevel);
              const typeLabel = a.type || levelMeta?.adType || a.productType || 'إعلان';
              return `<article class="ads-item-card">
            <div class="ads-item-media">
              ${a.imageDataUrl ? `<img src="${esc(a.imageDataUrl)}" alt="" />` : `<i class="fas fa-rectangle-ad" style="font-size:28px"></i>`}
              <span>${esc(typeLabel)}</span>
              <small>${esc(levelMeta?.nameAr || a.adLevel || a.platformCode || '')}</small>
            </div>
            <div class="ads-item-body">
              <p class="ads-price">${money(a.price || 0)}</p>
              <h3 class="ads-item-title">${esc(a.title)}</h3>
              ${a.projectName ? `<p class="ads-meta"><i class="fas fa-compass"></i> المشروع: <strong>${esc(a.projectName)}</strong>${a.projectCategory ? ` · ${esc(a.projectCategory)}` : ''}</p>` : ''}
              <p class="ads-meta">${esc(a.desc || a.content || '')}</p>
              <p class="ads-meta" style="margin-top:8px">${esc(a.category || '')}${a.subcategory ? ' / ' + esc(a.subcategory) : ''} · ${esc(targetBadge(a))}</p>
              <p class="ads-meta">${Number(a.views || 0).toLocaleString('en-US')} مشاهدة${a.adStartDate ? ` · ${esc(a.adStartDate)} → ${esc(a.adEndDate || '—')}` : ''}</p>
              ${metaLine(a)}
              <div style="margin-top:10px">
                <a class="btn-mini primary" href="products.html">عرض المنتجات</a>
                <a class="btn-mini" href="store.html">المتجر</a>
              </div>
              ${actions('ads', a.id)}
            </div>
          </article>`;
            })
            .join('')
        : `<div class="shop-empty" style="grid-column:1/-1">لا توجد إعلانات في هذا النطاق حاليًا.</div>`;
    };

    if (catsRoot) {
      const scopes = window.HubMarketplaceData?.AD_PUBLISH_SCOPES || [
        { id: 'home', nameAr: 'الواجهة الرئيسية', icon: 'fa-house' },
        { id: 'offices', nameAr: 'المكتب', icon: 'fa-briefcase' },
        { id: 'platforms', nameAr: 'المنصة', icon: 'fa-layer-group' },
        { id: 'incubators', nameAr: 'الحاضنة', icon: 'fa-seedling' },
        { id: 'branches', nameAr: 'الفرع', icon: 'fa-code-branch' },
      ];
      catsRoot.innerHTML =
        scopes
          .map(
            (c) => `<a class="market-card" href="ads.html?scope=${esc(c.id)}" style="text-align:center;text-decoration:none">
          <div class="card-icon" style="margin:0 auto"><i class="fas ${esc(c.icon)}"></i></div>
          <h3>${esc(c.nameAr)}</h3>
        </a>`
          )
          .join('') +
        data.AD_CATEGORIES.filter((c) => c.id !== 'all')
          .map(
            (c) => `<button type="button" class="market-card" data-cat="${esc(c.id)}" style="cursor:pointer;text-align:center">
          <div class="card-icon" style="margin:0 auto"><i class="fas ${esc(c.icon)}"></i></div>
          <h3>${esc(c.name)}</h3>
        </button>`
          )
          .join('');
      catsRoot.className = 'ads-cats-grid';
      catsRoot.onclick = (e) => {
        const btn = e.target.closest('[data-cat]');
        if (!btn) return;
        active = btn.dataset.cat;
        paint();
        scrollToResults(root);
      };
    }

    if (tabs) {
      tabs.innerHTML = data.AD_CATEGORIES.map(
        (c) => `<button type="button" class="market-tab${c.id === active ? ' is-active' : ''}" data-cat="${esc(c.id)}">${esc(c.name)}</button>`
      ).join('');
      tabs.onclick = (e) => {
        const btn = e.target.closest('[data-cat]');
        if (!btn) return;
        active = btn.dataset.cat;
        tabs.querySelectorAll('.market-tab').forEach((t) => t.classList.toggle('is-active', t.dataset.cat === active));
        paint();
        scrollToResults(root);
      };
    }

    setStat('stat-ads', listings.length);
    setStat('stat-views', listings.reduce((s, a) => s + (a.views || 0), 0));
    paint();
  };

  const renderEvents = () => {
    const events = store?.get?.().empire?.eventsStudio?.events || data.EVENTS;
    const root = document.getElementById('market-grid');
    if (!root) return;
    root.innerHTML = events
      .filter((e) => e.status !== 'archived')
      .map(
        (e) => `<article class="market-card">
          <span class="badge-soft">${esc(e.status)}</span>
          <h3>${esc(e.name)}</h3>
          <p>${esc(e.description)}</p>
          <div class="meta">${esc(e.date)} · ${esc(e.time)} · ${esc(e.duration)}</div>
          <div class="meta">${esc(e.type)} · ${esc(e.speaker)} · ${esc(e.platform)}${e.assignee ? ` · معيّن: ${esc(e.assignee)}` : ''}</div>
          ${metaLine(e)}
          <div class="card-actions">
            <a class="btn-mini primary" href="events.html"><i class="fas fa-ticket"></i> استوديو الفعاليات الذكي</a>
          </div>
          ${actions('events', e.id)}
        </article>`
      )
      .join('');
    setStat('stat-events', events.length);
    setStat('stat-upcoming', events.filter((e) => e.status === 'قادمة').length);
  };

  const renderProducts = () => {
    const fromStore = store?.get?.().empire?.productCatalog || [];
    const fromData = data?.PRODUCT_CATALOG || [];
    const byId = new Map();
    fromStore.forEach((p) => {
      if (p?.id) byId.set(String(p.id), p);
    });
    fromData.forEach((p) => {
      if (p?.id && !byId.has(String(p.id))) byId.set(String(p.id), p);
    });
    const raw = byId.size ? [...byId.values()] : fromData;
    const products = raw.filter((p) => {
      if (window.HubReadySites?.isExcluded?.(p.name) || window.HubReadySites?.isExcluded?.(p.brand)) return false;
      const linkedStore =
        (p.storeItemId &&
          (store?.get?.().empire?.salesStore?.items || []).find((x) => String(x.id) === String(p.storeItemId))) ||
        null;
      const purchaseType =
        window.HubPurchase?.resolvePurchaseType?.(linkedStore || p) ||
        window.HubPurchase?.resolvePurchaseType?.(p) ||
        'INTERNAL';
      if (purchaseType === 'EXTERNAL') return true;
      const site = window.HubReadySites?.siteForProduct?.(p);
      return Boolean(site && window.HubReadySites?.isLiveSite?.(site));
    });
    const catsApi = () => window.HubProductCategories;
    const shopCats = () => {
      const fromApi = catsApi()?.listForShop?.({ includeInactive: catsApi()?.canManage?.() });
      if (fromApi?.length) return fromApi;
      return data.SHOP_CATEGORIES || [{ id: 'الكل', name: 'كل المنتجات', icon: 'fa-border-all' }];
    };
    let cats = shopCats();
    const strip = document.getElementById('shop-cat-strip');
    const side = document.getElementById('shop-side-list');
    const grid = document.getElementById('shop-grid');
    const label = document.getElementById('shop-result-label');
    const searchInput = document.getElementById('products-search');
    const form = document.getElementById('products-search-form');
    const viewGrid = document.getElementById('view-grid');
    const viewList = document.getElementById('view-list');
    const addBtn = document.getElementById('shop-cat-add-btn');
    const modal = document.getElementById('shop-cat-modal');
    const replaceModal = document.getElementById('shop-cat-replace-modal');
    if (!grid) return;

    const preferred = window.HubStore?.getSettings?.()?.shopDefaultCategory;
    let active = cats.some((c) => c.id === preferred) ? preferred : 'الكل';
    let view = 'grid';
    let openMenuId = '';

    const countOf = (id) => {
      if (catsApi()?.countProducts) {
        if (id === 'الكل') return products.length;
        return products.filter((p) => p.category === id).length;
      }
      return id === 'الكل' ? products.length : products.filter((p) => p.category === id).length;
    };

    const syncAddVisibility = () => {
      const show = Boolean(catsApi()?.canManage?.());
      if (addBtn) addBtn.hidden = !show;
    };

    const openModal = (mode, cat = null) => {
      if (!modal) return;
      const title = document.getElementById('shop-cat-modal-title');
      const editId = document.getElementById('shop-cat-edit-id');
      const name = document.getElementById('shop-cat-name');
      const desc = document.getElementById('shop-cat-desc');
      const icon = document.getElementById('shop-cat-icon');
      const err = document.getElementById('shop-cat-form-error');
      if (title) title.textContent = mode === 'edit' ? 'تعديل التصنيف' : 'إضافة تصنيف جديد';
      if (editId) editId.value = cat?.id || '';
      if (name) name.value = cat?.name || '';
      if (desc) desc.value = cat?.description || '';
      if (icon) icon.value = cat?.icon || 'fa-tag';
      const status = cat?.status === 'inactive' ? 'inactive' : 'active';
      modal.querySelectorAll('input[name="shop-cat-status"]').forEach((r) => {
        r.checked = r.value === status;
      });
      if (err) {
        err.hidden = true;
        err.textContent = '';
      }
      modal.hidden = false;
      modal.setAttribute('aria-hidden', 'false');
      name?.focus();
    };

    const closeModal = () => {
      if (!modal) return;
      modal.hidden = true;
      modal.setAttribute('aria-hidden', 'true');
    };

    const openReplaceModal = (cat, productCount) => {
      if (!replaceModal) return;
      const from = document.getElementById('shop-cat-replace-from');
      const to = document.getElementById('shop-cat-replace-to');
      const msg = document.getElementById('shop-cat-replace-msg');
      if (from) from.value = cat.id;
      if (msg) {
        msg.textContent = `هذا التصنيف مرتبط بـ ${productCount} منتجات. اختر تصنيفًا بديلًا لنقل المنتجات إليه قبل الحذف.`;
      }
      if (to) {
        to.innerHTML = cats
          .filter((c) => c.id !== 'الكل' && c.id !== cat.id && c.status !== 'inactive')
          .map((c) => `<option value="${esc(c.id)}">${esc(c.name)}</option>`)
          .join('');
      }
      replaceModal.hidden = false;
      replaceModal.setAttribute('aria-hidden', 'false');
    };

    const closeReplaceModal = () => {
      if (!replaceModal) return;
      replaceModal.hidden = true;
      replaceModal.setAttribute('aria-hidden', 'true');
    };

    const setDrawer = (open) => {
      document.body.classList.toggle('shop-filters-open', open);
      const btn = document.getElementById('shop-filters-open');
      const backdrop = document.getElementById('shop-filters-backdrop');
      if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (backdrop) backdrop.hidden = !open;
    };

    const isLiveLaunch = (code) => Boolean(code && window.HubLiveSystems?.isLive?.(code));

    const siteHref = (p) => {
      const site = window.HubReadySites?.siteForProduct?.(p);
      if (!site) return 'store.html';
      if (isLiveLaunch(site.launchCode) && window.HubLauncher?.getDirectLaunchUrl) {
        return window.HubLauncher.getDirectLaunchUrl(site.launchCode);
      }
      return site.href;
    };

    const fillSectors = () => {
      const root = document.getElementById('shop-sectors-list');
      if (!root) return;
      const sectors = (window.HubSectorLibrary?.list?.() || []).filter((s) => s.sectorId !== 'other');
      root.innerHTML = sectors
        .map((s) => {
          const q = encodeURIComponent(s.sectorNameAr || s.sectorName || '');
          return `<a href="incubators.html?q=${q}"><i class="fas ${esc(s.icon || 'fa-industry')}"></i> ${esc(
            s.sectorNameAr || s.sectorName
          )}</a>`;
        })
        .join('');
    };

    const wireBack = () => {
      const btn = document.getElementById('shop-side-back');
      if (!btn || btn.dataset.wired) return;
      btn.dataset.wired = '1';
      btn.addEventListener('click', (event) => {
        event.preventDefault();
        try {
          if (document.referrer && new URL(document.referrer).origin === window.location.origin && window.history.length > 1) {
            window.history.back();
            return;
          }
        } catch (_) {
          /* fall through */
        }
        window.location.href = 'index.html';
      });
    };

    const paintChrome = () => {
      cats = shopCats();
      syncAddVisibility();
      if (strip) {
        strip.innerHTML = cats
          .filter((c) => c.status !== 'inactive')
          .map(
            (c) => `<button type="button" class="shop-cat-chip${c.id === active ? ' is-active' : ''}" data-cat="${esc(c.id)}">
              <span class="thumb"><i class="fas ${esc(c.icon || 'fa-cube')}"></i></span>
              <span>${esc(c.name)}</span>
            </button>`
          )
          .join('');
      }
      if (side) {
        const manage = Boolean(catsApi()?.canManage?.());
        side.innerHTML = cats
          .map((c) => {
            const n = countOf(c.id);
            const inactive = c.status === 'inactive';
            const menu =
              manage && c.id !== 'الكل'
                ? `<div class="shop-cat-menu">
                    <button type="button" class="shop-cat-menu-btn" data-cat-menu="${esc(c.id)}" aria-label="إجراءات التصنيف" aria-expanded="${
                      openMenuId === c.id ? 'true' : 'false'
                    }"><i class="fas fa-ellipsis-vertical"></i></button>
                    <div class="shop-cat-menu-panel" ${openMenuId === c.id ? '' : 'hidden'}>
                      <button type="button" data-cat-edit="${esc(c.id)}"><i class="fas fa-pen"></i> تعديل التصنيف</button>
                      <button type="button" data-cat-toggle="${esc(c.id)}"><i class="fas fa-power-off"></i> ${
                        inactive ? 'تفعيل التصنيف' : 'إيقاف التصنيف'
                      }</button>
                      <button type="button" data-cat-delete="${esc(c.id)}" class="is-danger"><i class="fas fa-trash"></i> حذف التصنيف</button>
                    </div>
                  </div>`
                : '';
            return `<div class="shop-side-item-row${inactive ? ' is-inactive' : ''}">
              <label class="shop-side-item">
                <input type="radio" name="shop-cat" value="${esc(c.id)}" ${c.id === active ? 'checked' : ''} />
                <span>${esc(c.name)}${inactive ? ' · متوقف' : ''}</span>
                <small>(${n})</small>
              </label>
              ${menu}
            </div>`;
          })
          .join('');
      }
    };

    const paint = () => {
      const q = (searchInput?.value || '').trim().toLowerCase();
      const list = products.filter((p) => {
        if (p.status === 'archived' || p.status === 'مؤرشف' || p.status === 'بانتظار المراجعة' || p.status === 'pending_review') return false;
        if (active !== 'الكل' && p.category !== active) return false;
        if (!q) return true;
        const hay = `${p.sku} ${p.name} ${p.brand} ${p.platform} ${p.category}`.toLowerCase();
        return hay.includes(q);
      });

      const catName = cats.find((c) => c.id === active)?.name || active;
      if (label) label.textContent = `${catName} — ${list.length} عنصر`;

      grid.classList.toggle('is-list', view === 'list');
      showPurchaseStepsOnce(grid);
      grid.innerHTML = list.length
        ? list
            .map((p) => {
              const P = window.HubPurchase;
              const linkedStore =
                (p.storeItemId &&
                  (store?.get?.().empire?.salesStore?.items || []).find((x) => String(x.id) === String(p.storeItemId))) ||
                p;
              const purchaseType = P?.resolvePurchaseType?.(linkedStore) || P?.resolvePurchaseType?.(p) || 'INTERNAL';
              const priceLabel = P?.formatUsd?.(p.price) || money(p.price);
              const storeName = P?.storeLabel?.(linkedStore) || P?.storeLabel?.(p) || 'NAIOSh';
              const avail = P?.availabilityLabel?.(p) || 'متاح';
              const site = purchaseType === 'INTERNAL' ? window.HubReadySites?.siteForProduct?.(p) : null;
              const openUrl = site ? siteHref(p) : 'store.html';
              const buyUrl = `checkout.html?product=${encodeURIComponent(p.id || p.sku)}`;
              const media =
                site?.face || site?.logo
                  ? `<div class="shop-card-media has-face">${
                      site.face
                        ? `<img class="shop-face" src="${esc(site.face)}" alt="${esc(site.nameAr || p.name)}" loading="lazy" />`
                        : ''
                    }${
                      site.logo
                        ? `<img class="shop-logo" src="${esc(site.logo)}" alt="شعار ${esc(site.nameAr || p.name)}" loading="lazy" />`
                        : ''
                    }</div>`
                  : `<div class="shop-card-media"><div class="media-icon"><i class="fas ${esc(p.icon || 'fa-cube')}"></i></div></div>`;
              const actionsHtml =
                purchaseType === 'EXTERNAL'
                  ? P.cardActionsHtml(linkedStore || p, { detailsHref: buyUrl })
                  : `<button type="button" class="primary" data-cart-product="${esc(p.id || p.sku)}"><i class="fas fa-basket-shopping"></i> أضف للسلة</button>
                    <a class="primary" href="${esc(buyUrl)}" data-buy-now="${esc(p.id || p.sku)}"><i class="fas fa-cart-shopping"></i> اشترِ الآن</a>
                    ${
                      site
                        ? `<a href="${esc(openUrl)}" data-enter-site="${esc(p.id || p.sku)}" data-platform-code="${esc(p.platformCode || '')}" ${
                            isLiveLaunch(site?.launchCode)
                              ? `data-launch-code="${esc(site.launchCode)}" data-launch-mode="hub"`
                              : ''
                          }><i class="fas fa-arrow-up-left"></i> ادخل الموقع</a>`
                        : ''
                    }`;
              return `<article class="shop-card" data-purchase-type="${esc(purchaseType)}">
                ${media}
                <div class="shop-card-body">
                  <h3>${esc(p.name)}</h3>
                  <div class="hub-purchase-meta">
                    <span>المتجر: ${esc(storeName)}</span>
                    <span>${esc(avail)}</span>
                  </div>
                  <div class="shop-card-price price-usd">${esc(priceLabel)}</div>
                  <div class="shop-card-actions">
                    ${actionsHtml}
                  </div>
                  ${actions('products', p.id)}
                </div>
              </article>`;
            })
            .join('')
        : `<div class="shop-empty">لا توجد منتجات في هذا التصنيف</div>`;
    };

    const revealShopResults = () => {
      const target =
        document.getElementById('shop-result-label') ||
        document.getElementById('shop-results') ||
        document.querySelector('.shop-main-head') ||
        grid;
      if (!target) return;
      const reduced = prefersReducedMotion();
      requestAnimationFrame(() => {
        const nav = document.querySelector('.top-nav');
        const offset = (nav?.getBoundingClientRect().height || 72) + 12;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: Math.max(0, top), behavior: reduced ? 'auto' : 'smooth' });
      });
    };

    const setCategory = (id, { scroll = false } = {}) => {
      active = id || 'الكل';
      paintChrome();
      paint();
      if (scroll) revealShopResults();
    };

    strip?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cat]');
      if (!btn) return;
      setCategory(btn.dataset.cat, { scroll: true });
    });

    side?.addEventListener('change', (e) => {
      const input = e.target.closest('input[name="shop-cat"]');
      if (!input) return;
      setCategory(input.value, { scroll: true });
      setDrawer(false);
    });

    side?.addEventListener('click', async (e) => {
      const menuBtn = e.target.closest('[data-cat-menu]');
      if (menuBtn) {
        e.preventDefault();
        const id = menuBtn.getAttribute('data-cat-menu');
        openMenuId = openMenuId === id ? '' : id;
        paintChrome();
        return;
      }
      const editBtn = e.target.closest('[data-cat-edit]');
      if (editBtn) {
        e.preventDefault();
        openMenuId = '';
        const cat = catsApi()?.find?.(editBtn.getAttribute('data-cat-edit'));
        if (cat) openModal('edit', cat);
        paintChrome();
        return;
      }
      const toggleBtn = e.target.closest('[data-cat-toggle]');
      if (toggleBtn) {
        e.preventDefault();
        openMenuId = '';
        try {
          await catsApi().toggleStatus(toggleBtn.getAttribute('data-cat-toggle'));
          toast('تم تحديث حالة التصنيف');
          paintChrome();
          paint();
        } catch (err) {
          toast(err.message || 'تعذر تحديث الحالة');
        }
        return;
      }
      const delBtn = e.target.closest('[data-cat-delete]');
      if (delBtn) {
        e.preventDefault();
        openMenuId = '';
        const id = delBtn.getAttribute('data-cat-delete');
        const cat = catsApi()?.find?.(id);
        if (!cat) return;
        const n = countOf(id);
        if (n > 0) {
          openReplaceModal(cat, n);
          paintChrome();
          return;
        }
        if (!window.confirm(`حذف التصنيف «${cat.name}»؟`)) {
          paintChrome();
          return;
        }
        try {
          await catsApi().remove(id);
          if (active === id) active = 'الكل';
          toast('تم حذف التصنيف');
          paintChrome();
          paint();
        } catch (err) {
          toast(err.message || 'تعذر الحذف');
        }
      }
    });

    addBtn?.addEventListener('click', () => openModal('create'));
    modal?.addEventListener('click', (e) => {
      if (e.target.closest('[data-cat-modal-close]')) closeModal();
    });
    replaceModal?.addEventListener('click', (e) => {
      if (e.target.closest('[data-replace-close]')) closeReplaceModal();
    });

    document.getElementById('shop-cat-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const errEl = document.getElementById('shop-cat-form-error');
      const editId = document.getElementById('shop-cat-edit-id')?.value || '';
      const name = document.getElementById('shop-cat-name')?.value || '';
      const description = document.getElementById('shop-cat-desc')?.value || '';
      const icon = document.getElementById('shop-cat-icon')?.value || 'fa-tag';
      const status =
        modal?.querySelector('input[name="shop-cat-status"]:checked')?.value === 'inactive' ? 'inactive' : 'active';
      if (errEl) {
        errEl.hidden = true;
        errEl.textContent = '';
      }
      if (!String(name).trim()) {
        if (errEl) {
          errEl.hidden = false;
          errEl.textContent = 'اسم التصنيف مطلوب.';
        }
        return;
      }
      try {
        if (editId) {
          await catsApi().update(editId, { name, description, icon, status });
          toast('تم تحديث التصنيف');
        } else {
          await catsApi().create({ name, description, icon, status });
          toast('تم حفظ التصنيف');
        }
        closeModal();
        paintChrome();
        paint();
      } catch (err) {
        if (errEl) {
          errEl.hidden = false;
          errEl.textContent = err.message || 'تعذر الحفظ';
        } else {
          toast(err.message || 'تعذر الحفظ');
        }
      }
    });

    document.getElementById('shop-cat-replace-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fromId = document.getElementById('shop-cat-replace-from')?.value;
      const toId = document.getElementById('shop-cat-replace-to')?.value;
      if (!fromId || !toId) return;
      try {
        await catsApi().remove(fromId, { replacementId: toId });
        if (active === fromId) active = toId;
        closeReplaceModal();
        toast('تم نقل المنتجات وحذف التصنيف');
        paintChrome();
        paint();
      } catch (err) {
        toast(err.message || 'تعذر الحذف');
      }
    });

    document.getElementById('shop-filters-open')?.addEventListener('click', () => setDrawer(true));
    document.getElementById('shop-filters-close')?.addEventListener('click', () => setDrawer(false));
    document.getElementById('shop-filters-backdrop')?.addEventListener('click', () => setDrawer(false));

    catsApi()?.subscribe?.(() => {
      cats = shopCats();
      if (!cats.some((c) => c.id === active)) active = 'الكل';
      paintChrome();
      paint();
    });

    // initial async refresh then paint
    Promise.resolve(catsApi()?.refresh?.())
      .catch(() => null)
      .finally(() => {
        cats = shopCats();
        paintChrome();
        paint();
      });

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      paint();
      revealShopResults();
    });
    searchInput?.addEventListener('input', paint);

    viewGrid?.addEventListener('click', () => {
      view = 'grid';
      viewGrid.classList.add('is-active');
      viewList?.classList.remove('is-active');
      paint();
    });
    viewList?.addEventListener('click', () => {
      view = 'list';
      viewList.classList.add('is-active');
      viewGrid?.classList.remove('is-active');
      paint();
    });

    grid.addEventListener('click', (e) => {
      const externalBtn = e.target.closest('[data-external-buy]');
      if (externalBtn && window.HubPurchase?.confirmExternalOpen) {
        e.preventDefault();
        const id = externalBtn.getAttribute('data-external-buy');
        const storeItems = store?.get?.().empire?.salesStore?.items || [];
        const item =
          storeItems.find((x) => String(x.id) === String(id)) ||
          products.find((x) => String(x.storeItemId) === String(id) || String(x.id) === String(id)) || {
            id,
            purchaseType: 'EXTERNAL',
            productUrl: externalBtn.getAttribute('data-external-url'),
          };
        window.HubPurchase.confirmExternalOpen(item).then((res) => {
          if (res.cancelled) return;
          if (!res.ok) toast(res.error || 'تعذر فتح المتجر');
        });
        return;
      }
      const cartBtn = e.target.closest('[data-cart-product]');
      if (cartBtn && window.HubCart?.add) {
        const key = cartBtn.dataset.cartProduct;
        const p = products.find((x) => String(x.id) === key || String(x.sku) === key);
        if (p && window.HubPurchase?.resolvePurchaseType?.(p) === 'EXTERNAL') {
          toast('هذا المنتج يُشترى من متجر خارجي — استخدم زر الانتقال إلى المتجر.');
          return;
        }
        if (p) {
          window.HubCart.add({
            id: p.id || p.sku,
            title: p.name,
            price: p.price,
            points: p.points || 0,
            platformCode: p.platformCode || '',
            purchaseType: 'INTERNAL',
          });
          toast(`أُضيف للسلة: ${p.name}`);
        }
        return;
      }
      const enterBtn = e.target.closest('[data-enter-site]');
      if (enterBtn) {
        e.preventDefault();
        const platformCode = enterBtn.getAttribute('data-platform-code') || '';
        const productKey = enterBtn.getAttribute('data-enter-site');
        const p = products.find((x) => String(x.id) === productKey || String(x.sku) === productKey);
        const code = String(platformCode || p?.platformCode || '').toUpperCase();
        if (code && window.HubAuth?.canAccessSystem) {
          const access = window.HubAuth.canAccessSystem(code, 'read');
          if (!access?.ok) {
            toast('هذا المنتج يتطلب شراءً أو اشتراكًا قبل الدخول الكامل. استخدم «اشترِ الآن».');
            return;
          }
        } else if (!window.HubAuth?.isLoggedIn?.()) {
          toast('يرجى تسجيل الدخول أو شراء المنتج قبل الدخول.');
          return;
        }
        const launchCode = enterBtn.getAttribute('data-launch-code');
        if (launchCode && window.HubLauncher?.launch) {
          window.HubLauncher.launch(launchCode, { mode: 'hub' });
          return;
        }
        const href = enterBtn.getAttribute('href');
        if (href) window.open(href, '_blank', 'noopener,noreferrer');
        return;
      }
      const launch = e.target.closest('[data-launch-code]');
      if (!launch || !window.HubLauncher?.launch) return;
      e.preventDefault();
      const platformCode = launch.getAttribute('data-platform-code') || '';
      if (platformCode && window.HubAuth?.canAccessSystem) {
        const access = window.HubAuth.canAccessSystem(platformCode, 'read');
        if (!access?.ok) {
          toast('هذا المنتج يتطلب شراءً أو اشتراكًا قبل الدخول الكامل. استخدم «اشترِ الآن».');
          return;
        }
      }
      window.HubLauncher.launch(launch.dataset.launchCode, { mode: 'hub' });
    });

    fillSectors();
    wireBack();
    paintChrome();
    paint();
  };

  if (page === 'apps') renderApps();
  if (page === 'store') renderStore();
  if (page === 'ads') {
    if (!document.getElementById('ads-workspace') && document.body.dataset.adsWorkspace !== '1') {
      renderAds();
    }
  }
  if (page === 'events') renderEvents();
  if (page === 'products') renderProducts();

  // من المنتجات: store.html?buy=SKU → تمييز العنصر ومسار الشراء الواضح
  if (page === 'store') {
    const params = new URLSearchParams(window.location.search);
    const buyKey = params.get('buy');
    if (buyKey) {
      const items = store?.get?.().empire?.salesStore?.items || data.STORE_ITEMS || [];
      const match = items.find(
        (i) =>
          String(i.id) === buyKey ||
          String(i.sku || '') === buyKey ||
          String(i.title || '').includes(buyKey)
      );
      if (match) {
        setTimeout(() => {
          const cardBtn = document.querySelector(`[data-buy="${match.id}"]`);
          cardBtn?.closest('.market-card')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
          if (cardBtn) cardBtn.style.boxShadow = '0 0 0 3px #dc2626';
          toast(`جاهز للشراء: ${match.title} — اضغط «اشترِ الآن» ثم ادخل موقعك`);
        }, 450);
      }
    }
  }
})();
