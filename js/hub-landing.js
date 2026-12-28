/**
 * صفحات هبوط الأنظمة — تعبئة الباقات من HubPricing (بالريال، شاملة الضريبة).
 * إن لم توجد خطط للنظام تبقى بطاقة «احجز عرضًا» كما هي.
 */
(function () {
  'use strict';

  function esc(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderPlans() {
    var host = document.querySelector('[data-ld-plans]');
    var P = window.HubPricing;
    if (!host || !P) return;
    var code = host.getAttribute('data-system');
    var plans = P.plansFor(code);
    if (!plans.length) return;
    var trial = document.querySelector('.ld-hero [data-track="trial_click"]');
    var trialHref = trial ? trial.getAttribute('href') : '/create-account.html?intent=trial&system=' + encodeURIComponent(code);
    host.innerHTML = plans
      .map(function (p) {
        var cycle = P.cycleLabel(p.cycle);
        return (
          '<article class="ld-plan' + (p.featured ? ' is-featured' : '') + '">' +
          '<h3>' + esc(p.name) + '</h3>' +
          '<div class="ld-price"><strong>' + esc(P.formatSar(p.priceSar)) + '</strong>' + (cycle ? '<span> / ' + esc(cycle) + '</span>' : '') + '</div>' +
          '<p class="ld-vat">شامل ضريبة القيمة المضافة 15%</p>' +
          (p.limits && p.limits.length ? '<ul class="ld-limits">' + p.limits.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul>' : '') +
          (p.features && p.features.length ? '<ul class="ld-incl">' + p.features.map(function (f) { return '<li><i class="fas fa-check" aria-hidden="true"></i> ' + esc(f) + '</li>'; }).join('') + '</ul>' : '') +
          '<a class="ld-btn" data-track="trial_click" data-track-system="' + esc(code) + '" href="' + esc(trialHref + '&plan=' + encodeURIComponent(p.name)) + '">ابدأ الآن</a>' +
          '</article>'
        );
      })
      .join('');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', renderPlans);
  else renderPlans();
})();
