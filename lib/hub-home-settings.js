/**
 * Home page settings (P-10) — which home sections are shown to visitors.
 * Public GET, super admin PUT. Durable: data/hub-home-settings.json mirrored to Postgres hub_meta.
 */
'use strict';

const path = require('path');
const { createDurableMetaStore } = require('./hub-durable-meta-store');

const STORE_PATH = path.join(__dirname, '..', 'data', 'hub-home-settings.json');
const META_KEY = 'hub_home_settings_v1';
const SUPER_ROLES = new Set(['supreme_leader', 'super_admin', 'super-admin']);

/** Sections the super admin may hide. IDs match the reference IDs guide (H-xx). */
const SECTION_IDS = new Set([
  'H-02', 'H-03', 'H-04', 'H-05', 'H-06', 'H-07', 'H-08', 'H-09', 'H-10', 'H-11', 'H-12', 'H-13', 'H-14',
  'H-16', 'H-17', 'H-18', 'H-19',
]);

let durable = null;
let hydrating = null;

function getDurable() {
  if (!durable) {
    durable = createDurableMetaStore({
      metaKey: META_KEY,
      storePath: STORE_PATH,
      label: 'hub-home-settings',
      blank: () => ({ version: 1, hidden: [], contact: {}, updatedAt: null, updatedBy: null }),
    });
  }
  return durable;
}

function ensureHydrated() {
  const d = getDurable();
  if (d.hydrated || !d.dbEnabled()) return Promise.resolve();
  if (!hydrating) {
    hydrating = d.hydrateFromDb().catch((err) => {
      console.warn('[home-settings] hydrate failed:', err.message);
    });
  }
  return hydrating;
}

/** Public contact details shown in the footer and on the support / about pages. */
const CONTACT_FIELDS = {
  email: 120,
  phone: 30,
  whatsapp: 30,
  address: 200,
  hours: 120,
  cr: 60,
  vat: 60,
};

function cleanContact(input) {
  const out = {};
  if (!input || typeof input !== 'object') return out;
  for (const [k, max] of Object.entries(CONTACT_FIELDS)) {
    let v = String(input[k] ?? '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, max);
    if (!v) continue;
    if (k === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) continue;
    if ((k === 'phone' || k === 'whatsapp') && !/^\+?[0-9 ()-]{6,}$/.test(v)) continue;
    out[k] = v;
  }
  return out;
}

function publicView(store) {
  return {
    ok: true,
    hidden: (Array.isArray(store.hidden) ? store.hidden : []).filter((id) => SECTION_IDS.has(id)),
    contact: cleanContact(store.contact),
    updatedAt: store.updatedAt || null,
  };
}

async function handleApi(req, res, pathname, { sendJson, readBody, requireStaff }) {
  if (pathname !== '/api/hub/home-settings') return false;
  if (req.method === 'GET') {
    await ensureHydrated();
    res.setHeader('Cache-Control', 'no-store');
    sendJson(res, 200, publicView(getDurable().readStore()));
    return true;
  }
  if (req.method === 'PUT' || req.method === 'POST') {
    const session = await requireStaff(req, res);
    if (!session) return true;
    const role = String(session.role || '').toLowerCase();
    if (!SUPER_ROLES.has(role)) {
      sendJson(res, 403, { ok: false, error: 'إعدادات الصفحة الرئيسية للسوبر أدمن فقط' });
      return true;
    }
    let body = {};
    try {
      body = await readBody(req, { maxBytes: 4096 });
      if (typeof body === 'string') body = JSON.parse(body);
    } catch (_) {
      sendJson(res, 400, { ok: false, error: 'بيانات غير صالحة' });
      return true;
    }
    await ensureHydrated();
    const store = getDurable().readStore();
    if (Array.isArray(body?.hidden)) {
      store.hidden = [...new Set(body.hidden.map(String))].filter((id) => SECTION_IDS.has(id));
    }
    if (body && typeof body.contact === 'object') store.contact = cleanContact(body.contact);
    store.updatedAt = new Date().toISOString();
    store.updatedBy = session.email || null;
    getDurable().writeStore(store);
    sendJson(res, 200, publicView(store));
    return true;
  }
  sendJson(res, 405, { ok: false, error: 'طريقة غير مدعومة' });
  return true;
}

module.exports = { handleApi, SECTION_IDS, cleanContact };
