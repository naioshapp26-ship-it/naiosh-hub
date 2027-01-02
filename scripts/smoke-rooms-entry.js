/**
 * Local smoke: opening Naiosh rooms with a hub session (/api/hub/rooms).
 * Run: node scripts/smoke-rooms-entry.js
 */
'use strict';

process.env.SESSION_SECRET = 'smoke-session-secret';
process.env.HUB_ROOMS_SSO_SECRET = 'r'.repeat(64);
process.env.ROOMS_URL = 'https://rooms.test/';

const assert = require('assert');
const crypto = require('crypto');
const http = require('http');
const customerAuth = require('../lib/hub-customer-auth');
const { signTokenBody } = require('../lib/hub-token-crypto');
const entry = require('../lib/hub-rooms-entry');

const email = 'member@test.local';
customerAuth.findByEmail = (e) =>
  e === email ? { id: 'cust-1', fullName: 'عضو هوب', phone: '+966501234567', status: 'active' } : null;
const token = signTokenBody(`hub360.cust.${Buffer.from(email).toString('base64url')}.${Date.now()}`);

const server = http.createServer(async (req, res) => {
  if (!(await entry.handle(req, res, new URL(req.url, 'http://localhost')))) res.writeHead(404).end();
});

server.listen(0, '127.0.0.1', async () => {
  try {
    const url = `http://127.0.0.1:${server.address().port}${entry.PATHNAME}`;
    const go = (init = {}, query = '') => fetch(url + query, { redirect: 'manual', ...init });

    const member = await go({ headers: { Cookie: `hub_session=${encodeURIComponent(token)}` } });
    assert.strictEqual(member.status, 302);
    const target = new URL(member.headers.get('location'));
    assert.strictEqual(target.origin + target.pathname, 'https://rooms.test/hub/enter');
    const [body, sig] = target.searchParams.get('ticket').split('.');
    assert.strictEqual(sig, crypto.createHmac('sha256', process.env.HUB_ROOMS_SSO_SECRET).update(body).digest('hex'));
    const data = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    assert.deepStrictEqual([data.aud, data.id, data.email, data.name], ['naiosh-rooms', 'customer:cust-1', email, 'عضو هوب']);
    assert.ok(data.exp - Date.now() / 1000 <= 61);

    const post = await go({ method: 'POST', headers: { Authorization: `Bearer ${token}` } });
    assert.ok((await post.json()).url.startsWith('https://rooms.test/hub/enter?ticket='));

    assert.strictEqual((await go({ method: 'POST' })).status, 401);
    assert.strictEqual((await go({ method: 'POST', headers: { Authorization: `Bearer ${token}x` } })).status, 401);
    const visitor = await go();
    assert.strictEqual(visitor.status, 200);
    assert.ok((await visitor.text()).includes('/login.html?next=%2Fapi%2Fhub%2Frooms'));
    assert.ok((await (await go({}, '?guest=1')).text()).includes('"https://rooms.test/"'));

    process.env.HUB_ROOMS_SSO_SECRET = '';
    const off = await go({ headers: { Cookie: `hub_session=${encodeURIComponent(token)}` } });
    assert.strictEqual(off.headers.get('location'), 'https://rooms.test/');
    console.log('✓ rooms entry');
  } catch (error) {
    console.error(error);
    process.exitCode = 1;
  } finally {
    server.close();
  }
});
