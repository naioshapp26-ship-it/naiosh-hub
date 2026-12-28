/**
 * أسعار نايوش هوب المعروضة للعملاء — مصدر واحد لصفحات الأنظمة والقطاعات.
 * باقات الإطلاق (ديسمبر 2026): رصيد نقاط واحد لكل الأنظمة، بلا اشتراك شهري أو سنوي —
 * الاشتراك ينتهي بانتهاء النقاط. السعر المرجعي بالدولار، والريال السعودي = 3.75 ثابت.
 * يجب أن تطابق lib/hub-subscription-packages.js (الخادم هو المرجع عند الشراء).
 */
(function () {
  'use strict';

  var USD_TO_SAR = 3.75;

  var PACKAGES = [
    { id: 'free-200', name: 'الباقة المجانية', points: 200, priceUsd: 0, note: 'مرة واحدة لكل عميل بعد التحقق' },
    { id: 'pack-2000', name: 'الباقة الأساس', points: 2000, priceUsd: 19 },
    { id: 'pack-4500', name: 'الباقة الشاملة', points: 4500, priceUsd: 35, featured: true },
  ];

  function sar(usd) {
    return Math.round(Number(usd || 0) * USD_TO_SAR * 100) / 100;
  }

  function formatSar(n) {
    var v = Number(n) || 0;
    return v.toLocaleString('ar-SA', { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 }) + ' ر.س';
  }

  window.HubPricing = {
    currency: 'SAR',
    usdToSar: USD_TO_SAR,
    vatIncluded: true, // أكّد المالك 2026-12-28: الأسعار شاملة ضريبة القيمة المضافة
    PACKAGES: PACKAGES,
    /** نفس الباقات لكل الأنظمة: النقاط تُستخدم في أي نظام */
    plansFor: function () {
      return PACKAGES.map(function (p) {
        return {
          id: p.id,
          name: p.name,
          priceSar: sar(p.priceUsd),
          free: !p.priceUsd,
          cycle: 'points',
          limits: [p.points.toLocaleString('ar-SA') + ' نقطة' + (p.note ? ' · ' + p.note : '')],
          features: ['تُستخدم في كل أنظمة نايوش هوب', 'بلا اشتراك شهري — الرصيد يبقى حتى تستهلكه', 'للأعضاء أصحاب صفحة العضوية'],
          featured: !!p.featured,
        };
      });
    },
    sar: sar,
    formatSar: formatSar,
    cycleLabel: function (c) {
      return c === 'points' ? '' : { monthly: 'شهريًا', yearly: 'سنويًا', once: 'دفعة واحدة' }[c] || '';
    },
  };
})();
