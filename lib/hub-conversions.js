/**
 * Conversion tracking — daily counters only (no personal data).
 * Funnel: landing_view → trial_click / demo_click → signup → first_system → second_system → package_purchase
 * Durable: data/hub-conversions.json mirrored to Postgres hub_meta (key hub_conversions_v1).
 */
'use strict';

const path = require('path');
const { createDurableMetaStore } = require('./hub-durable-meta-store');

const STORE_PATH = path.join(__dirname, '..', 'data', 'hub-conversions.json');
const META_KEY = 'hub_conversions_v1';
const KEEP_DAYS = 400;

/** Events the browser may report. Server-only events (signup, first_system, second_system, package_purchase) are recorded by the server itself. */
const CLIENT_EVENTS = new Set(['landing_view', 'trial_click', 'demo_click', 'pricing_view', 'signup_start']);
const SERVER_EVENTS = new Set(['signup', 'first_system', 'second_system', 'package_purchase']);
const LABELS = {
  landing_view: 'زيارة صفحة نظام',
  pricing_view: 'زيارة الباقات',
  trial_click: 'ضغط «تجربة مجانية»',
  demo_click: 'ضغط «احجز عرضًا»',
  signup_start: 'فتح صفحة إنشاء حساب',
  signup: 'تسجيل حساب جديد',
  first_system: 'تفعيل أول نظام',
  second_system: 'تفعيل نظام ثانٍ',
  package_purchase: 'شراء باقة',
};

let durable = null;
let hydrating = null;

function getDurable() {
  if (!durable) {
    durable = createDurableMetaStore({
      metaKey: META_KEY,
      storePath: STORE_PATH,
      label: 'hub-conversions',
      blank: () => ({ version: 1, days: {}, updatedAt: null }),
    });
  }
  return durable;
}

function ensureHydrated() {
  const d = getDurable();
  if (d.hydrated || !d.dbEnabled()) return Promise.resolve();
  if (!hydrating) {
    hydrating = d.hydrateFromDb().catch((err) => {
      console.warn('[conversions] hydrate failed:', err.message);
    });
  }
  return hydrating;
}

function dayKey(date = new Date()) {
  // Business day in Riyadh time
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Riyadh' }).format(date);
}

function cleanCode(v) {
  if (v && typeof v === 'object') v = v.code || v.launchCode || v.id || '';
  return String(v || '')
    .toUpperCase()
    .replace(/[^A-Z0-9_-]/g, '')
    .slice(0, 24);
}

let writeTimer = null;
function scheduleWrite(store) {
  if (writeTimer) return;
  writeTimer = setTimeout(() => {
    writeTimer = null;
    try {
      getDurable().writeStore(store);
    } catch (err) {
      console.warn('[conversions] write failed:', err.message);
    }
  }, 2000);
  if (writeTimer.unref) writeTimer.unref();
}

function prune(days) {
  const keys = Object.keys(days).sort();
  while (keys.length > KEEP_DAYS) delete days[keys.shift()];
}

async function record(event, { system } = {}) {
  if (!CLIENT_EVENTS.has(event) && !SERVER_EVENTS.has(event)) return false;
  await ensureHydrated();
  const d = getDurable();
  const store = d.readStore();
  store.days = store.days || {};
  const k = dayKey();
  const day = (store.days[k] = store.days[k] || {});
  day[event] = (day[event] || 0) + 1;
  const code = cleanCode(system);
  if (code) day[`${event}:${code}`] = (day[`${event}:${code}`] || 0) + 1;
  prune(store.days);
  scheduleWrite(store);
  return true;
}

/** Fire-and-forget helper for server hooks — never throws. */
function recordSafe(event, opts) {
  record(event, opts).catch((err) => console.warn('[conversions] record failed:', err.message));
}

async function summary({ days = 30 } = {}) {
  await ensureHydrated();
  const store = getDurable().readStore();
  const all = store.days || {};
  const keys = Object.keys(all).sort().slice(-Math.max(1, Math.min(KEEP_DAYS, Number(days) || 30)));
  const totals = {};
  const bySystem = {};
  keys.forEach((k) => {
    Object.entries(all[k]).forEach(([name, n]) => {
      const [ev, sys] = name.split(':');
      if (sys) {
        bySystem[sys] = bySystem[sys] || {};
        bySystem[sys][ev] = (bySystem[sys][ev] || 0) + n;
      } else {
        totals[ev] = (totals[ev] || 0) + n;
      }
    });
  });
  return { ok: true, from: keys[0] || null, to: keys[keys.length - 1] || null, labels: LABELS, totals, bySystem, daily: keys.map((k) => ({ day: k, ...all[k] })) };
}

async function handleApi(req, res, pathname, { sendJson, readBody, requireStaff }) {
  if (pathname === '/api/hub/track' && req.method === 'POST') {
    let body = {};
    try {
      body = await readBody(req, { maxBytes: 2048 });
    } catch (_) {
      body = {};
    }
    if (typeof body === 'string') {
      try {
        body = JSON.parse(body);
      } catch (_) {
        body = {};
      }
    }
    const event = String(body?.event || '');
    if (!CLIENT_EVENTS.has(event)) {
      sendJson(res, 400, { ok: false, error: 'حدث غير معروف' });
      return true;
    }
    await record(event, { system: body.system });
    sendJson(res, 200, { ok: true });
    return true;
  }
  if (pathname === '/api/hub/track/summary' && req.method === 'GET') {
    const session = await requireStaff(req, res);
    if (!session) return true;
    const url = new URL(req.url, 'http://localhost');
    sendJson(res, 200, await summary({ days: url.searchParams.get('days') }));
    return true;
  }
  return false;
}

module.exports = { record, recordSafe, summary, handleApi, CLIENT_EVENTS, SERVER_EVENTS, LABELS };
