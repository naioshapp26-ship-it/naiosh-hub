/**
 * أسعار الأنظمة المعروضة للعملاء — مصدر واحد لصفحات الهبوط والباقات.
 * كل الأسعار بالريال السعودي وشاملة ضريبة القيمة المضافة 15%.
 *
 * لإضافة سعر: ضع خطة داخل plans للنظام، مثال:
 *   { name: 'الأساسية', priceSar: 199, cycle: 'monthly', limits: ['حتى 5 مستخدمين'], features: ['المبيعات', 'المخزون'], featured: false }
 * cycle: 'monthly' | 'yearly' | 'once'
 * ما دامت plans فارغة تعرض الصفحة «احجز عرضًا لمعرفة السعر» ولا تعرض أي رقم.
 */
(function () {
  'use strict';

  var CYCLE_LABEL = { monthly: 'شهريًا', yearly: 'سنويًا', once: 'دفعة واحدة' };

  var SYSTEMS = {
    ERP: { plans: [] },
    HR: { plans: [] },
    CRM: { plans: [] },
    STORE: { plans: [] },
    ACADEMY: { plans: [] },
  };

  function formatSar(n) {
    var v = Number(n) || 0;
    return v.toLocaleString('ar-SA', { maximumFractionDigits: 2 }) + ' ر.س';
  }

  window.HubPricing = {
    currency: 'SAR',
    vatRate: 0.15,
    vatIncluded: true,
    CYCLE_LABEL: CYCLE_LABEL,
    SYSTEMS: SYSTEMS,
    plansFor: function (code) {
      var s = SYSTEMS[String(code || '').toUpperCase()];
      return (s && s.plans) || [];
    },
    formatSar: formatSar,
    cycleLabel: function (c) {
      return CYCLE_LABEL[c] || '';
    },
  };
})();
