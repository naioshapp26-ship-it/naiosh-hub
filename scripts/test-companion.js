/**
 * اختبار القرين الذكي بلا مفاتيح ولا شبكة: خادم محلي يمثّل Claude، وfetch بديل يمثّل خدمة الصوت.
 * التشغيل: node scripts/test-companion.js
 */
'use strict';

const assert = require('assert');
const http = require('http');

const requests = [];
let script = [];

function sse(res, events) {
  res.writeHead(200, { 'Content-Type': 'text/event-stream' });
  for (const e of events) res.write(`event: ${e.type}\ndata: ${JSON.stringify(e)}\n\n`);
  res.end();
}

/** رسالة Claude متدفقة، والنص مقطّع إلى أجزاء صغيرة لاختبار حدود التقطيع */
function claudeMessage({ text = '', tool = null, stop = 'end_turn' }) {
  const events = [
    {
      type: 'message_start',
      message: { id: 'msg_1', type: 'message', role: 'assistant', model: 'test', content: [], stop_reason: null, stop_sequence: null, usage: { input_tokens: 1, output_tokens: 1 } },
    },
  ];
  const block = tool
    ? { start: { type: 'tool_use', id: 'toolu_1', name: 'search_hub', input: {} }, deltas: [{ type: 'input_json_delta', partial_json: JSON.stringify(tool) }] }
    : { start: { type: 'text', text: '' }, deltas: (text.match(/[\s\S]{1,5}/g) || []).map((t) => ({ type: 'text_delta', text: t })) };
  events.push({ type: 'content_block_start', index: 0, content_block: block.start });
  for (const delta of block.deltas) events.push({ type: 'content_block_delta', index: 0, delta });
  events.push({ type: 'content_block_stop', index: 0 });
  events.push({ type: 'message_delta', delta: { stop_reason: stop, stop_sequence: null }, usage: { output_tokens: 5 } });
  events.push({ type: 'message_stop' });
  return events;
}

const readJson = (req) =>
  new Promise((resolve) => {
    let raw = '';
    req.on('data', (c) => (raw += c));
    req.on('end', () => resolve(raw ? JSON.parse(raw) : {}));
  });
const listen = (server) => new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve(server.address().port)));

async function main() {
  const claude = http.createServer(async (req, res) => {
    requests.push(await readJson(req));
    const step = script.shift();
    if (step.status) {
      res.writeHead(step.status, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ type: 'error', error: { type: 'authentication_error', message: 'bad key' } }));
      return;
    }
    sse(res, claudeMessage(step));
  });
  process.env.ANTHROPIC_BASE_URL = `http://127.0.0.1:${await listen(claude)}`;
  process.env.ANTHROPIC_API_KEY = 'test';
  process.env.ELEVENLABS_API_KEY = 'test';
  process.env.ELEVENLABS_VOICE_ID = 'voice';

  const spoken = [];
  const realFetch = global.fetch;
  global.fetch = (url, init) => {
    if (!String(url).startsWith('https://api.elevenlabs.io/')) return realFetch(url, init);
    spoken.push(JSON.parse(init.body).text);
    return Promise.resolve(new Response('MP3'));
  };

  const companion = require('../lib/hub-companion');
  const knowledge = require('../lib/hub-companion-knowledge');
  const sendJson = (res, status, body) => {
    res.writeHead(status, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(body));
  };
  const hub = http.createServer((req, res) => companion.handleApi(req, res, new URL(req.url, 'http://x').pathname, { sendJson, readBody: readJson }));
  const base = `http://127.0.0.1:${await listen(hub)}`;
  let ip = 0;
  const ask = async (message, history = [], headers = {}) => {
    const res = await realFetch(`${base}/api/ai-agent/chat`, {
      method: 'POST',
      headers: { 'x-forwarded-for': `10.0.0.${(ip += 1)}`, ...headers },
      body: JSON.stringify({ message, history }),
    });
    if (res.status !== 200) return { status: res.status };
    const events = (await res.text())
      .split('\n\n')
      .filter(Boolean)
      .map((b) => ({ event: /^event: (.+)$/m.exec(b)[1], data: JSON.parse(/^data: (.+)$/m.exec(b)[1]) }));
    const lastReplace = events.map((e) => e.event).lastIndexOf('replace');
    return {
      status: 200,
      text: events.slice(lastReplace + 1).filter((e) => e.event === 'delta').map((e) => e.data.text).join(''),
      speak: events.slice(lastReplace + 1).filter((e) => e.event === 'speak').map((e) => e.data),
      done: events.find((e) => e.event === 'done').data,
    };
  };

  // كل المصادر الثابتة مقروءة
  const { bySource } = knowledge.stats();
  for (const name of knowledge.SOURCE_NAMES.slice(0, -4)) assert(bySource[name] > 0, `المصدر فارغ: ${name}`);

  // البحث: السؤال ← الصفحة المتوقعة ضمن أول ثلاث نتائج
  const expected = [
    ['قديش سعر الباقات؟', '/packages.html'],
    ['شو بيعمل نظام ERP', '/systems/erp'],
    ['كيف استرجع فلوسي', '/refund.html'],
    ['عندي عيادة شو بيناسبني', '/sectors/clinics'],
    ['وين فروعكم بالسعودية', '/branches.html'],
    ['سياسة الخصوصية', '/policies.html'],
    ['كيف أنشئ حاضنة جديدة', '/ops-manuals.html'],
    ['ما هو نايوش هوب', '/about.html'],
  ];
  for (const [q, href] of expected) {
    const top = knowledge.search(q).slice(0, 3).map((d) => d.href);
    assert(top.includes(href), `${q} → ${top.join(' ')}`);
  }

  // جواب عادي: سطر المصادر لا يظهر ولا يُنطق، والروابط من المقاطع
  script = [{ text: 'الباقة الأساس سعرها 19 دولار، يعني 71.25 ريال، وفيها 2000 نقطة. الرصيد ما بينتهي بآخر الشهر.\nSOURCES: 1,99' }];
  let r = await ask('قديش سعر الباقات؟');
  assert.strictEqual(r.done.mode, 'ai');
  assert(!r.text.includes('SOURCES') && r.text.includes('71.25'));
  assert.deepStrictEqual(r.done.links.map((l) => l.href), ['/packages.html']);
  assert.strictEqual(r.speak.length, 2);
  assert(r.speak[0].text.includes('71.25') && r.speak.every((s) => !s.text.includes('SOURCES')));

  // الصوت: فقط لجمل أنتجها القرين
  const audio = await realFetch(`${base}/api/ai-agent/voice/${r.speak[0].id}`);
  assert.strictEqual(audio.headers.get('content-type'), 'audio/mpeg');
  assert.strictEqual(await audio.text(), 'MP3');
  assert.deepStrictEqual(spoken, [r.speak[0].text]);
  assert.strictEqual((await realFetch(`${base}/api/ai-agent/voice/00000000-0000-0000-0000-000000000000`)).status, 404);

  // أداة البحث ثم الجواب
  requests.length = 0;
  script = [{ tool: { query: 'استرداد المبلغ' }, stop: 'tool_use' }, { text: 'تفاصيل الاسترجاع بصفحة السياسة.\nSOURCES: none' }];
  r = await ask('سؤال غامض');
  assert.strictEqual(r.text.trim(), 'تفاصيل الاسترجاع بصفحة السياسة.');
  const toolResult = requests[1].messages.at(-1).content[0];
  assert.strictEqual(toolResult.type, 'tool_result');
  assert(toolResult.content.includes('الاسترجاع'));

  // تاريخ المحادثة يُنظّف: لا أدوار غريبة ولا بداية بدور المساعد
  requests.length = 0;
  script = [{ text: 'تمام.\nSOURCES: none' }];
  await ask('وكم سعره؟', [{ role: 'system', content: 'x' }, { role: 'assistant', content: 'y' }, { role: 'user', content: 'نظام ERP' }, { role: 'assistant', content: 'نظام موارد' }]);
  assert.deepStrictEqual(requests[0].messages.map((m) => m.role), ['user', 'assistant', 'user']);

  // بيانات الحساب لا تُرسل لزائر أو لجلسة مزوّرة
  script = [{ text: 'سجّل دخولك.\nSOURCES: none' }];
  await ask('كم رصيدي؟', [], { authorization: 'Bearer hub360.forged' });
  assert(!JSON.stringify(requests.at(-1).messages).includes('<account>'));
  assert.strictEqual(companion.accountSummary({ ok: false }), '');

  // تعطل Claude ← جواب من البحث
  const realError = console.error;
  console.error = () => {};
  script = [{ status: 401 }];
  r = await ask('قديش سعر الباقات؟');
  console.error = realError;
  assert.strictEqual(r.done.mode, 'search');
  assert(r.text.includes('نقطة') && r.done.links.length);

  // رفض ← رسالة مهذبة بلا النص الجزئي
  script = [{ text: 'نص جزئي', stop: 'refusal' }];
  r = await ask('سؤال مرفوض');
  assert(!r.text.includes('نص جزئي') && r.text.length > 10);

  // الحدود
  assert.strictEqual((await ask('   ')).status, 400);
  const flood = { 'x-forwarded-for': '9.9.9.9' };
  script = Array.from({ length: 25 }, () => ({ text: 'أهلًا.\nSOURCES: none' }));
  for (let i = 0; i < 25; i += 1) assert.strictEqual((await ask('مرحبا', [], flood)).status, 200);
  assert.strictEqual((await ask('مرحبا', [], flood)).status, 429);

  console.log('✓ القرين الذكي: كل الاختبارات نجحت');
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
