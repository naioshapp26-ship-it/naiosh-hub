/*
 * تنبيهات الإجراءات (CP-27): «تم الحفظ» · «تم العمل» · «لم يتم الحفظ» · «لم يتم العمل».
 * HubToast.ok(msg) / HubToast.err(msg) / HubToast.note(msg). كل تنبيه 4 ثوانٍ كحد أقصى.
 * يراقب أيضًا كل طلبات الحفظ (POST/PUT/PATCH/DELETE إلى /api/) ويُظهر نتيجتها،
 * إلا إذا أظهرت الصفحة تنبيهها الخاص في اللحظة نفسها.
 */
(function () {
  'use strict';
  if (window.HubToast) return;

  var STYLE =
    '.htoast-wrap{position:fixed;top:84px;left:50%;transform:translateX(-50%);z-index:2147483100;display:grid;gap:8px;width:min(400px,calc(100% - 24px));pointer-events:none}' +
    '.htoast{position:relative;display:flex;align-items:center;gap:10px;padding:12px 14px 14px 12px;border-radius:12px;overflow:hidden;pointer-events:auto;' +
    'background:#111827;color:#f9fafb;border:1px solid #c9a227;box-shadow:0 10px 30px rgba(0,0,0,.35);font:700 14px/1.5 Cairo,Tahoma,sans-serif;direction:rtl;' +
    'animation:htoast-in .18s ease-out}' +
    '.htoast.ok{border-color:#2FBF71}.htoast.err{border-color:#ef4444}' +
    '.htoast .t-ico{display:grid;place-items:center;width:28px;height:28px;border-radius:50%;flex:none;font-size:15px;font-weight:900;background:rgba(201,162,39,.16);color:#e8c766}' +
    '.htoast.ok .t-ico{background:rgba(47,191,113,.16);color:#2FBF71}.htoast.err .t-ico{background:rgba(239,68,68,.16);color:#f87171}' +
    '.htoast .t-msg{flex:1}.htoast .t-msg small{display:block;font-weight:600;opacity:.75;font-size:12px}' +
    '.htoast .t-x{background:none;border:0;color:#9ca3af;cursor:pointer;padding:4px;font-size:16px;line-height:1}' +
    '.htoast .t-bar{position:absolute;bottom:0;inset-inline:0;height:3px;background:#c9a227;transform-origin:right;animation:htoast-bar linear forwards}' +
    '.htoast.ok .t-bar{background:#2FBF71}.htoast.err .t-bar{background:#ef4444}' +
    '@keyframes htoast-bar{from{transform:scaleX(1)}to{transform:scaleX(0)}}@keyframes htoast-in{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}';

  var wrap = null;
  var lastShown = 0;
  function ensure() {
    if (wrap && wrap.isConnected) return wrap;
    if (!document.getElementById('htoast-style')) {
      var st = document.createElement('style');
      st.id = 'htoast-style';
      st.textContent = STYLE;
      (document.head || document.documentElement).appendChild(st);
    }
    wrap = document.createElement('div');
    wrap.className = 'htoast-wrap';
    wrap.setAttribute('aria-live', 'polite');
    document.body.appendChild(wrap);
    return wrap;
  }

  function show(msg, kind, detail, ms) {
    if (!document.body) return null;
    ms = Math.min(+ms || 4000, 4000);
    var w = ensure();
    var t = document.createElement('div');
    t.className = 'htoast ' + (kind || 'note');
    t.setAttribute('role', kind === 'err' ? 'alert' : 'status');
    t.innerHTML = '<span class="t-ico" aria-hidden="true"></span><span class="t-msg"></span><button type="button" class="t-x" aria-label="إغلاق">×</button><i class="t-bar"></i>';
    t.querySelector('.t-ico').textContent = kind === 'ok' ? '✓' : kind === 'err' ? '!' : 'i';
    var m = t.querySelector('.t-msg');
    m.textContent = msg;
    if (detail) {
      var s = document.createElement('small');
      s.textContent = detail;
      m.appendChild(s);
    }
    t.querySelector('.t-bar').style.animationDuration = ms + 'ms';
    t.querySelector('.t-x').addEventListener('click', function () { t.remove(); });
    w.appendChild(t);
    while (w.children.length > 3) w.removeChild(w.firstChild);
    lastShown = Date.now();
    setTimeout(function () { t.remove(); }, ms);
    return t;
  }

  window.HubToast = {
    ok: function (msg, detail) { return show(msg || 'تم العمل', 'ok', detail); },
    err: function (msg, detail) { return show(msg || 'لم يتم العمل', 'err', detail); },
    note: function (msg, detail) { return show(msg, 'note', detail); },
    show: show
  };

  /* هل أظهرت الصفحة تنبيهًا خاصًا بها للتو؟ */
  function pageShowedOwnToast() {
    if (Date.now() - lastShown < 1200) return true;
    var els = document.querySelectorAll('.toast, #toast, [class*="toast"]:not(.htoast):not(.htoast-wrap), .hub-toast, .su-toast');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.closest('.htoast-wrap')) continue;
      var cs = getComputedStyle(el);
      if (cs.display !== 'none' && cs.visibility !== 'hidden' && parseFloat(cs.opacity || '1') > 0.05 && (el.textContent || '').trim()) return true;
    }
    return false;
  }

  var SKIP = /\/api\/(hub\/track|hub\/higher-approvals\/backfill|auth\/me|auth\/logout|hub\/sso|hub\/assistant|telemetry)/;
  /* نص التنبيه حسب نوع الإجراء */
  var LABELS = [
    [/\/api\/(auth\/login|hub\/tenant-login)/, 'تم تسجيل الدخول', 'لم يتم تسجيل الدخول'],
    [/\/api\/auth\/register/, 'تم إنشاء الحساب', 'لم يتم إنشاء الحساب'],
    [/\/api\/auth\/(forgot|reset)-password/, 'تم إرسال الطلب', 'لم يتم إرسال الطلب'],
    [/register-requests|consultation|complaint|support|booking|book-/, 'تم إرسال الطلب', 'لم يتم إرسال الطلب'],
    [/upload|attachments/, 'تم الرفع', 'لم يتم الرفع']
  ];
  function labelFor(url, isDelete) {
    if (isDelete) return ['تم الحذف', 'لم يتم الحذف'];
    for (var i = 0; i < LABELS.length; i++) if (LABELS[i][0].test(url)) return [LABELS[i][1], LABELS[i][2]];
    return ['تم الحفظ', 'لم يتم الحفظ'];
  }
  /* نُظهر التنبيه للإجراءات التي يطلبها المستخدم فقط (ضغطة أو إرسال نموذج)، لا لطلبات الخلفية */
  var lastGesture = 0;
  ['click', 'submit', 'change'].forEach(function (ev) {
    addEventListener(ev, function () { lastGesture = Date.now(); }, true);
  });
  addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') lastGesture = Date.now(); }, true);
  var READ_LIKE = /\/(quote|search|backfill|preview|validate|lookup|estimate|check|suggest|ping|heartbeat|stats|summary)(\b|\/|\?|$)/;
  var origFetch = window.fetch;
  if (typeof origFetch === 'function') {
    window.fetch = function (input, init) {
      var method = String((init && init.method) || (input && input.method) || 'GET').toUpperCase();
      var url = String(typeof input === 'string' ? input : (input && input.url) || '');
      var watch = Date.now() - lastGesture < 2500 && !READ_LIKE.test(url) && method !== 'GET' && method !== 'HEAD' && method !== 'OPTIONS' && /\/api\//.test(url) && !SKIP.test(url) &&
        !(init && init.headers && (init.headers['X-Hub-Silent'] || (init.headers.get && init.headers.get('X-Hub-Silent'))));
      var p = origFetch.apply(this, arguments);
      if (!watch) return p;
      var lab = labelFor(url, method === 'DELETE');
      p.then(function (res) {
        var ok = res.ok;
        var copy = null;
        try { copy = res.clone(); } catch (e) {}
        setTimeout(function () {
          if (pageShowedOwnToast()) return;
          if (ok) return show(lab[0], 'ok');
          if (!copy) return show(lab[1], 'err');
          copy.json().then(function (d) {
            show(lab[1], 'err', d && (d.error || d.message) ? String(d.error || d.message) : '');
          }).catch(function () { show(lab[1], 'err'); });
        }, 450);
      }, function () {
        setTimeout(function () {
          if (!pageShowedOwnToast()) show(lab[1], 'err', 'تعذّر الاتصال بالخادم. تحقق من الإنترنت وحاول مرة أخرى.');
        }, 450);
      });
      return p;
    };
  }
})();
