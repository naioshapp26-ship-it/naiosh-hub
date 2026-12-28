/**
 * الدخول الموحد: يشغّل السيرفر محليًا ويختبر authorize + token.
 * node scripts/test-unified-login.js
 */
'use strict';
const assert = require('assert');
const crypto = require('crypto');
const path = require('path');
const { spawn } = require('child_process');

const PORT = 4791;
const BASE = `http://127.0.0.1:${PORT}`;
const REDIRECT = 'https://www.naioshfit.com/auth/hub/callback';
const env = { ...process.env, PORT: String(PORT), SESSION_SECRET: 'test-unified-login', NODE_ENV: 'test' };
delete env.DATABASE_URL;

const pkce = () => {
  const verifier = crypto.randomBytes(32).toString('base64url');
  return { verifier, challenge: crypto.createHash('sha256').update(verifier).digest('base64url') };
};
const authorizeUrl = (over = {}) =>
  `${BASE}/sso/authorize?${new URLSearchParams({
    system: 'FIT', redirect_uri: REDIRECT, state: 'state-0123456789abcdef', code_challenge: pkce().challenge, ...over,
  })}`;
const get = (url, cookie) => fetch(url, { redirect: 'manual', headers: cookie ? { cookie } : {} });
const redeem = async (body) => {
  const res = await fetch(`${BASE}/api/hub/sso/token`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
  });
  return { status: res.status, data: await res.json() };
};

(async () => {
  const server = spawn(process.execPath, ['server.js'], { cwd: path.join(__dirname, '..'), env, stdio: 'ignore' });
  try {
    for (let i = 0; i < 60; i += 1) {
      if (await fetch(`${BASE}/api/health`).then((r) => r.ok, () => false)) break;
      await new Promise((r) => setTimeout(r, 250));
    }

    // Unknown system / redirect: refuse without redirecting
    for (const bad of [
      { system: 'NOPE' }, { system: 'constructor' }, { system: 'LAW' },
      { redirect_uri: 'https://evil.example/auth/hub/callback' },
      { redirect_uri: `${REDIRECT}/../x` }, { state: 'short' }, { code_challenge: 'x' },
    ]) {
      const res = await get(authorizeUrl(bad));
      assert.equal(res.status, 400, JSON.stringify(bad));
      assert.equal(res.headers.get('location'), null);
    }

    // Guest: login / register page with a way back
    const toLogin = await get(authorizeUrl());
    assert.equal(toLogin.status, 302);
    const loginLoc = new URL(toLogin.headers.get('location'), BASE);
    assert.equal(loginLoc.pathname, '/login.html');
    const next = loginLoc.searchParams.get('next');
    assert.match(next, /^\/sso\/authorize\?/);
    assert.match(next, /^[a-zA-Z0-9_\-./?#=&%]+$/, 'next must pass the login page allowlist');
    const toRegister = await get(authorizeUrl({ mode: 'register' }));
    assert.match(toRegister.headers.get('location'), /^\/create-account\.html\?next=/);

    // Register + login on the hub
    const email = `sso-${Date.now()}@example.com`;
    const account = {
      fullName: 'اختبار الدخول الموحد', email, phone: `+9665${String(Date.now()).slice(-8)}`,
      password: 'test-pass-123', confirmPassword: 'test-pass-123', termsAccepted: true,
    };
    const json = (body) => ({ method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const reg = await fetch(`${BASE}/api/auth/register`, json(account));
    assert.ok(reg.ok, await reg.text());
    const login = await fetch(`${BASE}/api/auth/login`, json({ email, password: account.password }));
    const cookie = login.headers.get('set-cookie').split(';')[0];
    assert.match(cookie, /^hub_session=/);

    // Logged in: straight back to the system with a code
    const { verifier, challenge } = pkce();
    const getCode = async () => {
      const res = await get(authorizeUrl({ code_challenge: challenge }), cookie);
      assert.equal(res.status, 302);
      const loc = new URL(res.headers.get('location'));
      assert.equal(loc.origin + loc.pathname, REDIRECT);
      assert.equal(loc.searchParams.get('state'), 'state-0123456789abcdef');
      return loc.searchParams.get('code');
    };
    const code = await getCode();
    const good = { code, code_verifier: verifier, system: 'FIT', redirect_uri: REDIRECT };

    assert.equal((await redeem({ ...good, code_verifier: 'wrong' })).status, 400);
    assert.equal((await redeem({ ...good, system: 'LAW' })).status, 400);
    assert.equal((await redeem({ ...good, redirect_uri: 'https://evil.example' })).status, 400);
    assert.equal((await redeem({ ...good, code: `${code}x` })).status, 400);
    assert.equal((await redeem({})).status, 400);

    const ok = await redeem(good);
    assert.equal(ok.status, 200);
    assert.equal(ok.data.user.email, email);
    assert.match(ok.data.user.sub, /^customer:.+/);
    assert.equal(ok.data.user.emailVerified, false);
    assert.equal((await redeem(good)).status, 400, 'code is single use');

    // A code is not a hub session
    const me = await get(`${BASE}/api/auth/me`, `hub_session=${await getCode()}`);
    assert.equal(me.status, 401);

    console.log('✅ unified login: all checks passed');
  } finally {
    server.kill();
  }
})().catch((err) => {
  console.error('❌', err);
  process.exit(1);
});
