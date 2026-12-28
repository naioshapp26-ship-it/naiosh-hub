/**
 * الدخول الموحد — هوب هو مزود الهوية لأنظمة نايوش (ERP / LAW / FIT / ACADEMY).
 *
 * 1) النظام يحوّل المتصفح إلى /sso/authorize مع state و code_challenge (PKCE S256)
 * 2) هوب يتأكد من جلسة المستخدم (أو يرسله للدخول/إنشاء الحساب ثم يعيده)
 * 3) هوب يعيده إلى redirect_uri المسموح فقط مع code قصير العمر
 * 4) خادم النظام يستبدل code + code_verifier عبر POST /api/hub/sso/token
 *
 * لا يحتاج أي سر مشترك: PKCE يربط الرمز بالخادم الذي بدأ الطلب، والعناوين محصورة بقائمة ثابتة.
 */
'use strict';

const crypto = require('crypto');
const tokenCrypto = require('./hub-token-crypto');
const tokenRevoke = require('./hub-token-revoke');
const hubSession = require('./hub-session');

const CODE_TTL_MS = 60 * 1000;
const CALLBACK_PATH = '/auth/hub/callback';

/** Origins attached to each system's Railway service. */
const SYSTEMS = {
  ERP: {
    label: 'نايوش إي آر بي',
    origins: [
      'https://naiosherp.com',
      'https://web-production-419e2.up.railway.app',
      'https://web-production-d5f66.up.railway.app',
    ],
  },
  LAW: {
    label: 'نايوش لو',
    origins: ['https://www.naioshlaw.com', 'https://naiosh-law-production.up.railway.app'],
  },
  FIT: {
    label: 'نايوش فيت',
    origins: ['https://www.naioshfit.com', 'https://naioshfit-production-f0b4.up.railway.app'],
  },
  ACADEMY: {
    label: 'أكاديمية نايوش',
    origins: ['https://www.naioshacademy.com', 'https://betacdmy-production.up.railway.app'],
  },
};

/** HUB_SSO_EXTRA_ORIGINS="FIT=http://localhost:5000,LAW=https://staging.example" (staging / local). */
const extraOrigins = (code) =>
  String(process.env.HUB_SSO_EXTRA_ORIGINS || '')
    .split(',')
    .map((pair) => pair.trim())
    .filter((pair) => pair.toUpperCase().startsWith(`${code}=`))
    .map((pair) => pair.slice(code.length + 1).replace(/\/+$/, ''));

const isAllowedRedirect = (code, redirectUri) => {
  const system = Object.hasOwn(SYSTEMS, code) ? SYSTEMS[code] : null;
  if (!system) return false;
  return [...system.origins, ...extraOrigins(code)].some((origin) => redirectUri === origin + CALLBACK_PATH);
};

const sign = (payload) =>
  crypto.createHmac('sha256', tokenCrypto.getTokenSecret()).update(`sso-code:v1:${payload}`).digest('base64url');

const safeEqual = (a, b) => {
  const x = Buffer.from(String(a));
  const y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
};

const identityOf = (session) => {
  const staff = hubSession.isStaffLane(session.lane);
  return {
    sub: staff ? `staff:${session.email}` : `customer:${session.userId}`,
    email: session.email,
    name: session.name || session.email,
    phone: session.account?.phone || '',
  };
};

const issueCode = ({ session, system, redirectUri, challenge }) => {
  const payload = Buffer.from(
    JSON.stringify({
      ...identityOf(session),
      system,
      redirectUri,
      challenge,
      exp: Date.now() + CODE_TTL_MS,
      jti: crypto.randomBytes(16).toString('hex'),
    })
  ).toString('base64url');
  return `${payload}.${sign(payload)}`;
};

/** Verify + consume a code. Every mismatch gives the same answer. */
const redeemCode = async ({ code, verifier, system, redirectUri }) => {
  const invalid = { ok: false, error: 'رمز الدخول غير صالح أو منتهي' };
  const [payload, sig] = String(code || '').split('.');
  if (!payload || !sig || !safeEqual(sig, sign(payload))) return invalid;
  let data;
  try {
    data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
  } catch {
    return invalid;
  }
  const challenge = crypto.createHash('sha256').update(String(verifier || '')).digest('base64url');
  if (
    !(data.exp > Date.now()) ||
    data.system !== system ||
    data.redirectUri !== redirectUri ||
    !safeEqual(challenge, data.challenge)
  ) {
    return invalid;
  }
  // Single use. The revoke store only accepts hub360.* keys.
  const usedKey = `hub360.ssocode.${data.jti}`;
  if (await tokenRevoke.isRevokedAsync(usedKey)) return invalid;
  await tokenRevoke.revokeTokenAsync(usedKey, data.email);
  return {
    ok: true,
    // Hub does not verify email ownership: systems must not link an existing account by email alone.
    user: { sub: data.sub, email: data.email, name: data.name, phone: data.phone, emailVerified: false },
  };
};

const errorPage = (res, message) => {
  res.writeHead(400, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(`<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>الدخول الموحد | نايوش هوب</title></head>
<body style="font-family:Cairo,Tahoma,sans-serif;display:grid;place-items:center;min-height:90vh;text-align:center"><main><h1>تعذّر إكمال الدخول الموحد</h1><p>${message}</p><p><a href="/">الرجوع إلى نايوش هوب</a></p></main></body></html>`);
};

const authorize = async (req, res, url) => {
  const q = url.searchParams;
  const system = String(q.get('system') || '').toUpperCase();
  const redirectUri = String(q.get('redirect_uri') || '');
  const state = String(q.get('state') || '');
  const challenge = String(q.get('code_challenge') || '');
  const mode = q.get('mode') === 'register' ? 'register' : 'login';

  if (!isAllowedRedirect(system, redirectUri)) {
    return errorPage(res, 'النظام أو رابط الرجوع غير مسجّل في نايوش هوب.');
  }
  if (!/^[A-Za-z0-9_-]{16,200}$/.test(state) || !/^[A-Za-z0-9_-]{43}$/.test(challenge)) {
    return errorPage(res, 'طلب الدخول غير مكتمل. ارجع إلى النظام وحاول مرة أخرى.');
  }

  const session = await hubSession.resolveSessionAsync(req);
  if (!session.ok) {
    const self = new URLSearchParams({ system, redirect_uri: redirectUri, state, code_challenge: challenge });
    const page = mode === 'register' ? 'create-account.html' : 'login.html';
    res.writeHead(302, {
      Location: `/${page}?${new URLSearchParams({ next: `/sso/authorize?${self}` })}`,
      // Drop a dead cookie so the login page can store a working one (prevents a redirect loop).
      'Set-Cookie': hubSession.clearSessionCookieHeader(),
      'Cache-Control': 'no-store',
    });
    return res.end();
  }

  const target = new URL(redirectUri);
  target.searchParams.set('code', issueCode({ session, system, redirectUri, challenge }));
  target.searchParams.set('state', state);
  res.writeHead(302, {
    Location: target.toString(),
    'Cache-Control': 'no-store',
    'Referrer-Policy': 'no-referrer',
  });
  return res.end();
};

/** Returns true when the request was handled. */
const handle = async (req, res, pathname, { sendJson, readBody }) => {
  if (pathname === '/sso/authorize' && req.method === 'GET') {
    await authorize(req, res, new URL(req.url, 'http://localhost'));
    return true;
  }
  if (pathname === '/api/hub/sso/token' && req.method === 'POST') {
    const body = (await readBody(req)) || {};
    const result = await redeemCode({
      code: body.code,
      verifier: body.code_verifier,
      system: String(body.system || '').toUpperCase(),
      redirectUri: String(body.redirect_uri || ''),
    });
    sendJson(res, result.ok ? 200 : 400, result);
    return true;
  }
  return false;
};

module.exports = { handle, isAllowedRedirect, issueCode, redeemCode, SYSTEMS, CALLBACK_PATH };
