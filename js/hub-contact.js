/*
 * وسائل التواصل المعلنة (CP-28): البريد، الهاتف، واتساب، العنوان، ساعات العمل، السجل التجاري والرقم الضريبي.
 * يحررها السوبر أدمن من home-settings.html، وتظهر في تذييل الرئيسية (#contact) وفي أي عنصر [data-hub-contact].
 */
(function () {
  'use strict';
  var KEY = 'hubSiteContact.v1';

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function line(icon, text, href, label) {
    var p = el('p', 'hub-contact-line');
    p.innerHTML = '<i class="fas ' + icon + '" aria-hidden="true"></i> ';
    var node;
    if (href) {
      node = document.createElement('a');
      node.href = href;
      if (/^https:/.test(href)) { node.target = '_blank'; node.rel = 'noopener'; }
    } else node = document.createElement('span');
    node.textContent = text;
    if (label) {
      var b = document.createElement('span');
      b.className = 'hub-contact-label';
      b.textContent = label + ': ';
      p.appendChild(b);
    }
    p.appendChild(node);
    return p;
  }
  function digits(v) { return String(v || '').replace(/[^0-9+]/g, ''); }

  function render(c) {
    var hosts = Array.prototype.slice.call(document.querySelectorAll('footer #contact, [data-hub-contact]'));
    if (!hosts.length) return;
    hosts.forEach(function (h) {
      Array.prototype.forEach.call(h.querySelectorAll('.hub-contact-line'), function (x) { x.remove(); });
      if (!c) return;
      var frag = document.createDocumentFragment();
      if (c.email) frag.appendChild(line('fa-envelope', c.email, 'mailto:' + c.email));
      if (c.phone) frag.appendChild(line('fa-phone', c.phone, 'tel:' + digits(c.phone)));
      if (c.whatsapp) frag.appendChild(line('fa-whatsapp', c.whatsapp, 'https://wa.me/' + digits(c.whatsapp).replace(/^\+/, ''), 'واتساب'));
      if (c.address) frag.appendChild(line('fa-location-dot', c.address));
      if (c.hours) frag.appendChild(line('fa-clock', c.hours));
      if (c.cr) frag.appendChild(line('fa-building', c.cr, null, 'السجل التجاري'));
      if (c.vat) frag.appendChild(line('fa-receipt', c.vat, null, 'الرقم الضريبي'));
      h.appendChild(frag);
    });
    var sec = document.querySelector('[data-hub-contact-section]');
    if (sec) sec.hidden = !c;
    Array.prototype.forEach.call(document.querySelectorAll('.hub-contact-line .fa-whatsapp'), function (i) { i.classList.remove('fas'); i.classList.add('fab'); });
  }

  function start() {
    try {
      var cached = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (cached) render(cached);
    } catch (e) {}
    fetch('/api/hub/home-settings', { credentials: 'same-origin', cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d) return;
        var c = d.contact && Object.keys(d.contact).length ? d.contact : null;
        try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {}
        render(c);
      })
      .catch(function () {});
  }
  window.HubContact = { render: render, KEY: KEY };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
