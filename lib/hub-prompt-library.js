/**
 * مكتبة البرومبتات — خادم نايوش هوب
 * - مخزن مستندات بسيط (مسار → JSON) في hub_meta بمفتاح يبدأ بـ "pl:" (ملف محلي عند غياب قاعدة البيانات)
 * - صلاحيات على الخادم: site/* يقرأها الجميع ويكتبها السوبر أدمن، crm/* للسوبر أدمن فقط،
 *   ws/<uid>/* لصاحبها فقط والسوبر أدمن للمراقبة
 * - المساعد الذكي: Claude عبر ANTHROPIC_API_KEY
 */
'use strict';

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const hubSession = require('./hub-session');

const KEY_PREFIX = 'pl:';
const DOC_MAX_BYTES = 900 * 1024;
const FILE_STORE = path.join(__dirname, '..', 'data', 'prompt-library-store.json');
const CHAT_MODEL = process.env.PL_CLAUDE_MODEL || 'claude-opus-5-6';
const CHAT_LIMIT_PER_HOUR = Math.max(1, Number(process.env.PL_CHAT_LIMIT_PER_HOUR || 60));

/* ---------- storage ---------- */
function dbEnabled() {
  try {
    return !!require('../db/migrate').getDatabaseUrl();
  } catch {
    return false;
  }
}

let fileMem = null;
function fileStore() {
  if (fileMem) return fileMem;
  try {
    fileMem = JSON.parse(fs.readFileSync(FILE_STORE, 'utf8'));
  } catch {
    fileMem = {};
  }
  return fileMem;
}
function fileSave() {
  try {
    fs.mkdirSync(path.dirname(FILE_STORE), { recursive: true });
    const tmp = `${FILE_STORE}.${process.pid}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(fileMem || {}), 'utf8');
    fs.renameSync(tmp, FILE_STORE);
  } catch (err) {
    console.warn('[prompt-library] file store write failed:', err.message);
  }
}

async function withClient(fn) {
  const { withClient: wc } = require('../db/migrate');
  return wc(fn);
}

async function getDoc(p) {
  if (dbEnabled()) {
    return withClient(async (c) => {
      const r = await c.query('SELECT value FROM hub_meta WHERE key = $1 LIMIT 1', [KEY_PREFIX + p]);
      if (!r.rows[0]) return undefined;
      const v = r.rows[0].value;
      return typeof v === 'string' ? JSON.parse(v) : v;
    });
  }
  const s = fileStore();
  return Object.prototype.hasOwnProperty.call(s, p) ? s[p] : undefined;
}

async function setDoc(p, data) {
  if (dbEnabled()) {
    await withClient((c) =>
      c.query(
        `INSERT INTO hub_meta (key, value, updated_at) VALUES ($1, $2::jsonb, NOW())
         ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()`,
        [KEY_PREFIX + p, JSON.stringify(data)]
      )
    );
    return;
  }
  fileStore()[p] = data;
  fileSave();
}

async function deleteDoc(p) {
  if (dbEnabled()) {
    await withClient((c) => c.query('DELETE FROM hub_meta WHERE key = $1', [KEY_PREFIX + p]));
    return;
  }
  delete fileStore()[p];
  fileSave();
}

async function listCollection(col) {
  const depth = col.split('/').length + 1;
  let rows;
  if (dbEnabled()) {
    rows = await withClient(async (c) => {
      const like = (KEY_PREFIX + col + '/').replace(/[\\%_]/g, (m) => '\\' + m) + '%';
      const r = await c.query('SELECT key, value FROM hub_meta WHERE key LIKE $1 ORDER BY key LIMIT 2000', [like]);
      return r.rows.map((x) => [x.key.slice(KEY_PREFIX.length), typeof x.value === 'string' ? JSON.parse(x.value) : x.value]);
    });
  } else {
    rows = Object.entries(fileStore()).filter(([k]) => k.startsWith(col + '/'));
  }
  return rows.filter(([k]) => k.split('/').length === depth).map(([k, v]) => ({ id: k.split('/').pop(), data: v }));
}

/* ---------- identity & rules ---------- */
function identify(req) {
  const s = hubSession.resolveSession(req);
  if (!s || !s.ok) return { uid: null, admin: false, name: '' };
  const email = String(s.email || s.userId || '').trim().toLowerCase();
  const uid = email ? 'u' + crypto.createHash('sha256').update('pl:' + email).digest('hex').slice(0, 24) : null;
  return { uid, admin: s.lane === 'SUPER_ADMIN', name: s.name || '' };
}

const SEG = /^[A-Za-z0-9_-]{1,80}$/;
function cleanPath(p) {
  const parts = String(p || '').split('/');
  if (!parts.length || parts.length > 6 || !parts.every((x) => SEG.test(x))) return null;
  return parts.join('/');
}

/** op: 'read' | 'write' | 'list' */
function allowed(who, p, op) {
  const seg = p.split('/');
  if (who.admin) return true;
  if (seg[0] === 'site') return op === 'read';
  if (seg[0] === 'ws') return !!who.uid && seg.length >= 2 && seg[1] === who.uid;
  return false;
}

/* ---------- chat ---------- */
let anthropic = null;
function client() {
  if (anthropic) return anthropic;
  const Anthropic = require('@anthropic-ai/sdk');
  const Ctor = Anthropic.default || Anthropic;
  anthropic = new Ctor();
  return anthropic;
}

const chatHits = new Map();
function rateOk(key) {
  const now = Date.now();
  const arr = (chatHits.get(key) || []).filter((t) => now - t < 3600e3);
  if (arr.length >= CHAT_LIMIT_PER_HOUR) {
    chatHits.set(key, arr);
    return false;
  }
  arr.push(now);
  chatHits.set(key, arr);
  return true;
}

function toApiMessages(messages, images) {
  const out = [];
  for (const m of Array.isArray(messages) ? messages.slice(-40) : []) {
    const role = m && m.role === 'assistant' ? 'assistant' : 'user';
    const text = String((m && m.content) || '').slice(0, 60000);
    if (!text) continue;
    out.push({ role, content: text });
  }
  if (!out.length || out[0].role !== 'user') return null;
  const imgs = (Array.isArray(images) ? images : [])
    .slice(0, 4)
    .map((d) => String(d || '').match(/^data:(image\/(?:png|jpeg|gif|webp));base64,([A-Za-z0-9+/=]+)$/))
    .filter(Boolean);
  if (imgs.length) {
    const last = out[out.length - 1];
    if (last.role === 'user') {
      last.content = imgs
        .map((m) => ({ type: 'image', source: { type: 'base64', media_type: m[1], data: m[2] } }))
        .concat([{ type: 'text', text: last.content }]);
    }
  }
  return out;
}

async function chat(who, body) {
  if (!process.env.ANTHROPIC_API_KEY && !process.env.ANTHROPIC_AUTH_TOKEN) {
    const e = new Error('المساعد غير مفعّل على الخادم بعد (ANTHROPIC_API_KEY غير مضاف).');
    e.status = 503;
    e.code = 'not_configured';
    throw e;
  }
  if (!rateOk(who.uid || 'guest')) {
    const e = new Error('وصلت للحد المسموح مؤقتًا، جرّب بعد قليل.');
    e.status = 429;
    e.code = 'rate_limited';
    throw e;
  }
  const messages = toApiMessages(body.messages, body.images);
  if (!messages) {
    const e = new Error('رسالة غير صالحة');
    e.status = 400;
    throw e;
  }
  const resp = await client().beta.messages.create({
    model: CHAT_MODEL,
    max_tokens: 16000,
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default',
    output_config: { effort: body.tier === 'complex' ? 'high' : 'medium' },
    messages,
  });
  if (resp.stop_reason === 'refusal') {
    return { text: 'ما أقدر أساعد في هذا الطلب. جرّب صياغته بشكل مختلف.' };
  }
  const text = (resp.content || [])
    .filter((b) => b.type === 'text')
    .map((b) => b.text)
    .join('\n')
    .trim();
  return { text };
}

/* ---------- HTTP ---------- */
async function handle(req, res, { pathname, url, sendJson, readBody }) {
  const who = identify(req);
  try {
    if (req.method === 'OPTIONS') return sendJson(res, 204, {});
    if (pathname === '/api/pl/me' && req.method === 'GET') {
      return sendJson(res, 200, { ok: true, uid: who.uid, admin: who.admin, signedIn: !!who.uid });
    }
    if (pathname === '/api/pl/chat' && req.method === 'POST') {
      if (!who.uid) return sendJson(res, 401, { ok: false, code: 'not_signed_in', message: 'سجّل الدخول لاستخدام المساعد' });
      const body = await readBody(req);
      const out = await chat(who, body || {});
      return sendJson(res, 200, { ok: true, text: out.text });
    }
    if (pathname === '/api/pl/doc') {
      const p = cleanPath(req.method === 'GET' || req.method === 'DELETE' ? url.searchParams.get('path') : null);
      if (req.method === 'GET') {
        if (!p || p.split('/').length % 2) return sendJson(res, 400, { ok: false, message: 'مسار غير صالح' });
        if (!allowed(who, p, 'read')) return sendJson(res, 403, { ok: false, code: 'denied' });
        const data = await getDoc(p);
        return sendJson(res, 200, { ok: true, exists: data !== undefined, data: data === undefined ? null : data });
      }
      if (req.method === 'DELETE') {
        if (!p || p.split('/').length % 2) return sendJson(res, 400, { ok: false, message: 'مسار غير صالح' });
        if (!allowed(who, p, 'write')) return sendJson(res, 403, { ok: false, code: 'denied' });
        await deleteDoc(p);
        return sendJson(res, 200, { ok: true });
      }
      if (req.method === 'PUT' || req.method === 'POST') {
        const body = await readBody(req, { maxBytes: DOC_MAX_BYTES + 4096 });
        const bp = cleanPath(body && body.path);
        if (!bp || bp.split('/').length % 2) return sendJson(res, 400, { ok: false, message: 'مسار غير صالح' });
        if (!allowed(who, bp, 'write')) return sendJson(res, 403, { ok: false, code: 'denied' });
        const data = body.data;
        if (!data || typeof data !== 'object' || Array.isArray(data)) return sendJson(res, 400, { ok: false, message: 'بيانات غير صالحة' });
        if (Buffer.byteLength(JSON.stringify(data)) > DOC_MAX_BYTES) return sendJson(res, 413, { ok: false, message: 'المستند كبير جدًا' });
        await setDoc(bp, data);
        return sendJson(res, 200, { ok: true });
      }
    }
    if (pathname === '/api/pl/col' && req.method === 'GET') {
      const p = cleanPath(url.searchParams.get('path'));
      if (!p || !(p.split('/').length % 2)) return sendJson(res, 400, { ok: false, message: 'مسار غير صالح' });
      if (!allowed(who, p + '/x', 'list')) return sendJson(res, 403, { ok: false, code: 'denied' });
      const docs = await listCollection(p);
      return sendJson(res, 200, { ok: true, docs });
    }
    return sendJson(res, 404, { ok: false, message: 'Not found' });
  } catch (err) {
    const status = err.status && err.status >= 400 && err.status < 600 ? err.status : 500;
    if (status >= 500 && err.code !== 'not_configured') console.warn('[prompt-library]', err.message);
    return sendJson(res, status, { ok: false, code: err.code || null, message: status === 500 ? 'خطأ في الخادم' : err.message });
  }
}

module.exports = { handle, allowed, cleanPath, identify };
