/*
 * Super admin reference IDs tools in the dashboard sidebar (P-71):
 * show/hide the IDs, choose which kinds or single IDs to hide, hide all,
 * and open the reference IDs guide (P-106). Needs js/hub-ref-ids.js.
 */
(function () {
  'use strict';

  var KINDS = [
    ['P', 'الصفحات'], ['S', 'الأنظمة'], ['H', 'أقسام الرئيسية'], ['N', 'القائمة العلوية'],
    ['L', 'القائمة الجانبية'], ['F', 'الأزرار العائمة'], ['C', 'المكونات المشتركة'], ['I', 'الصور والشعارات']
  ];

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function mount() {
    var R = window.HubRefIds;
    var box = document.getElementById('hub-ref-admin');
    if (!R || !box) return;
    if (!R.isSuperAdmin()) {
      box.hidden = true;
      return;
    }
    box.hidden = false;
    box.innerHTML =
      '<div class="hra-card"><i class="fas fa-shield-halved" aria-hidden="true"></i> لوحة السوبر أدمن</div>' +
      '<div class="hra-head"><i class="fas fa-hashtag" aria-hidden="true"></i> الأرقام المرجعية</div>' +
      '<button type="button" class="hra-btn hra-btn--wide" data-hra="toggle" aria-pressed="false">' +
      '<span class="hra-state" data-hra-state>مخفية</span><i class="fas fa-hashtag" aria-hidden="true"></i> الرقم المرجعي</button>' +
      '<div class="hra-row">' +
      '<button type="button" class="hra-btn" data-hra="pick" aria-expanded="false"><i class="fas fa-sliders" aria-hidden="true"></i> اختيار وإخفاء</button>' +
      '<button type="button" class="hra-btn" data-hra="hide-all"><i class="fas fa-xmark" aria-hidden="true"></i> إخفاء الكل</button>' +
      '</div>' +
      '<div class="hra-pop" data-hra-pop hidden></div>' +
      '<a class="hra-btn hra-btn--wide" href="ref-guide.html"><i class="fas fa-book" aria-hidden="true"></i> دليل الأرقام المرجعية</a>';

    var pop = box.querySelector('[data-hra-pop]');
    var pickBtn = box.querySelector('[data-hra="pick"]');

    function renderPop() {
      var h = R.getHidden();
      var chips = h.ids.length
        ? '<div class="hra-chips">' + h.ids.map(function (id) {
            return '<button type="button" class="hra-chip" data-hra-unhide="' + esc(id) + '" title="إظهار">' + esc(id) + ' ×</button>';
          }).join('') + '</div>'
        : '<p class="hra-muted">لا توجد أرقام مخفية منفردة.</p>';
      pop.innerHTML =
        '<p class="hra-muted">أظهر أو أخفِ كل نوع:</p>' +
        KINDS.map(function (k) {
          return '<label><input type="checkbox" data-hra-kind="' + k[0] + '"' + (h.kinds.indexOf(k[0]) === -1 ? ' checked' : '') + ' /> ' +
            k[1] + ' <span class="hra-muted">(' + k[0] + ')</span></label>';
        }).join('') +
        '<button type="button" class="hra-btn" data-hra="pick-page"' + (R.isPickMode() ? ' aria-pressed="true"' : '') + '>' +
        '<i class="fas fa-hand-pointer" aria-hidden="true"></i> ' + (R.isPickMode() ? 'إنهاء الاختيار' : 'اختر أرقامًا من الصفحة لإخفائها') + '</button>' +
        '<p class="hra-muted">الأرقام المخفية (اضغط لإظهارها):</p>' + chips +
        '<button type="button" class="hra-btn" data-hra="reset"><i class="fas fa-rotate-left" aria-hidden="true"></i> إظهار كل المخفي</button>';
    }

    function sync() {
      var on = R.isVisible();
      var t = box.querySelector('[data-hra="toggle"]');
      t.setAttribute('aria-pressed', on ? 'true' : 'false');
      box.querySelector('[data-hra-state]').textContent = on ? 'ظاهرة' : 'مخفية';
      if (!pop.hidden) renderPop();
    }

    box.addEventListener('click', function (e) {
      var unhide = e.target.closest('[data-hra-unhide]');
      if (unhide) return R.unhideId(unhide.getAttribute('data-hra-unhide'));
      var b = e.target.closest('[data-hra]');
      if (!b) return;
      var act = b.getAttribute('data-hra');
      if (act === 'toggle') R.toggle();
      else if (act === 'hide-all') {
        R.hideAll();
        pop.hidden = true;
        pickBtn.setAttribute('aria-expanded', 'false');
      } else if (act === 'pick') {
        pop.hidden = !pop.hidden;
        pickBtn.setAttribute('aria-expanded', pop.hidden ? 'false' : 'true');
        if (!pop.hidden) renderPop();
      } else if (act === 'pick-page') {
        if (!R.isVisible()) R.setVisible(true);
        R.setPickMode(!R.isPickMode());
      } else if (act === 'reset') R.clearHidden();
    });

    box.addEventListener('change', function (e) {
      var k = e.target.getAttribute && e.target.getAttribute('data-hra-kind');
      if (k) R.setKindHidden(k, !e.target.checked);
    });

    document.addEventListener('hub:ref-ids', sync);
    sync();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
