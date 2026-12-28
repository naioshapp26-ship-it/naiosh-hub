/**
 * HubTrack — conversion events (no personal data).
 * - Pushes to window.dataLayer (ready for Google Tag Manager / GA4 when an ID is added)
 * - Sends a beacon to /api/hub/track for the internal funnel counters
 * Usage: <a data-track="trial_click" data-track-system="ERP">…</a> or HubTrack.event('landing_view', { system: 'ERP' })
 */
(function () {
  'use strict';

  var ALLOWED = { landing_view: 1, trial_click: 1, demo_click: 1, pricing_view: 1, signup_start: 1 };

  function event(name, data) {
    data = data || {};
    try {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: 'naiosh_' + name, naiosh_system: data.system || '' });
    } catch (_) {}
    if (!ALLOWED[name]) return;
    try {
      var body = JSON.stringify({ event: name, system: data.system || '' });
      var blob = new Blob([body], { type: 'application/json' });
      if (!(navigator.sendBeacon && navigator.sendBeacon('/api/hub/track', blob))) {
        fetch('/api/hub/track', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: body, keepalive: true }).catch(function () {});
      }
    } catch (_) {}
  }

  document.addEventListener(
    'click',
    function (e) {
      var el = e.target && e.target.closest ? e.target.closest('[data-track]') : null;
      if (el) event(el.getAttribute('data-track'), { system: el.getAttribute('data-track-system') || '' });
    },
    true
  );

  function auto() {
    var page = document.body && document.body.getAttribute('data-track-view');
    if (page) event(page, { system: document.body.getAttribute('data-track-system') || '' });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', auto);
  else auto();

  window.HubTrack = { event: event };
})();
