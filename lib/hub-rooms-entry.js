/**
 * فتح «قاعات نايوش» بحساب هوب بدون تسجيل ثانٍ.
 *
 * /api/hub/rooms يتحقق من جلسة العضو ثم يحوّله إلى القاعات بتذكرة موقعة:
 * base64url(JSON) + "." + HMAC-SHA256، صالحة دقيقة واحدة ولمرة واحدة.
 * السر HUB_ROOMS_SSO_SECRET هو نفسه في خدمة القاعات، ولا علاقة له بأسرار هوب الأخرى.
 */
'use strict';

const crypto = require('crypto');
const hubSession = require('./hub-session');

const PATHNAME = '/api/hub/rooms';
const TTL_SECONDS = 60;
const roomsUrl = () =>
  String(process.env.ROOMS_URL || 'https://web-production-63e2c695.up.railway.app').replace(/\/+$/, '');
const secret = () => String(process.env.HUB_ROOMS_SSO_SECRET || '').trim();

/** رابط الدخول، أو صفحة القاعات العامة إن لم يُضبط السر */
function entryUrl(session) {
  const key = secret();
  if (key.length < 32) {
    console.warn('[rooms] HUB_ROOMS_SSO_SECRET missing — opening rooms without sign-in');
    return `${roomsUrl()}/`;
  }
  const staff = hubSession.isStaffLane(session.lane);
  const ticket = Buffer.from(
    JSON.stringify({
      aud: 'naiosh-rooms',
      id: `${staff ? 'staff' : 'customer'}:${session.userId}`,
      email: session.email,
      name: session.name,
      phone: session.account?.phone || undefined,
      exp: Math.floor(Date.now() / 1000) + TTL_SECONDS,
      jti: crypto.randomBytes(16).toString('hex'),
    })
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', key).update(ticket).digest('hex');
  return `${roomsUrl()}/hub/enter?ticket=${ticket}.${sig}`;
}

/**
 * لا كوكي صالحة: قد تكون الجلسة محفوظة في المتصفح وحده، فنجربها قبل طلب الدخول.
 * بدون هذه الخطوة تدور صفحة الدخول مع هذا الرابط بلا نهاية.
 */
function waitingPage(guest) {
  const fallback = guest ? `${roomsUrl()}/` : `/login.html?next=${encodeURIComponent(PATHNAME)}`;
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>قاعات نايوش</title>
<style>body{margin:0;min-height:100vh;display:grid;place-content:center;justify-items:center;gap:20px;font:700 20px system-ui,sans-serif;color:#1f2937}a{padding:14px 32px;border-radius:12px;background:#dc2626;color:#fff;text-decoration:none}</style></head>
<body><p>جاري فتح القاعات…</p><a href="${fallback}">متابعة</a>
<script>
(async () => {
  let url = '';
  try {
    const token = localStorage.getItem('hubAuthToken') || sessionStorage.getItem('hubAuthToken');
    if (token) {
      const res = await fetch('${PATHNAME}', { method: 'POST', headers: { Authorization: 'Bearer ' + token }, signal: AbortSignal.timeout(8000) });
      if (res.ok) url = (await res.json()).url;
    }
  } catch (e) {}
  location.replace(url || ${JSON.stringify(fallback)});
})();
</script></body></html>`;
}

async function handle(req, res, url) {
  if (url.pathname !== PATHNAME) return false;
  const headers = { 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer' };
  if (req.method !== 'GET' && req.method !== 'POST') {
    res.writeHead(405, { ...headers, Allow: 'GET, POST' });
    res.end();
    return true;
  }

  const session = await hubSession.resolveSessionAsync(req);
  if (req.method === 'POST') {
    res.writeHead(session.ok ? 200 : 401, { ...headers, 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(session.ok ? { ok: true, url: entryUrl(session) } : { ok: false, error: session.error }));
  } else if (session.ok) {
    res.writeHead(302, { ...headers, Location: entryUrl(session) });
    res.end();
  } else {
    res.writeHead(200, { ...headers, 'Content-Type': 'text/html; charset=utf-8' });
    res.end(waitingPage(url.searchParams.get('guest') === '1'));
  }
  return true;
}

module.exports = { handle, entryUrl, PATHNAME };
