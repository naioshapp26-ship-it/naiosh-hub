/**
 * القرين الذكي — زر عائم في كل صفحات هوب: محادثة مكتوبة وصوتية.
 * الإجابات والصوت من الخادم (lib/hub-companion.js). السؤال الصوتي عبر تعرّف الكلام في المتصفح.
 */
(() => {
  'use strict';

  if (window.__hubAiAssistantMounted) return;

  const NAME = 'القرين الذكي';
  const STORE_KEY = 'hubCompanionChat';
  const SUGGESTIONS = ['شو هو نايوش هوب؟', 'كم سعر الباقات؟', 'أي نظام يناسب منشأتي؟'];
  const SILENCE = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  const currentUser = () => {
    const auth = window.HubAuth;
    return auth?.isLoggedIn?.() ? auth.getUser?.() || {} : null;
  };
  const ownerKey = () => String(currentUser()?.email || 'guest').toLowerCase();

  /* ---------- حفظ المحادثة داخل التبويب، ولنفس الحساب فقط ---------- */

  const loadMessages = () => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORE_KEY) || 'null');
      if (saved?.owner === ownerKey() && Array.isArray(saved.messages)) return saved.messages;
      sessionStorage.removeItem(STORE_KEY);
    } catch (_) {
      /* التخزين غير متاح */
    }
    return [];
  };
  const saveMessages = (messages) => {
    try {
      sessionStorage.setItem(STORE_KEY, JSON.stringify({ owner: ownerKey(), messages: messages.slice(-30) }));
    } catch (_) {
      /* التخزين غير متاح */
    }
  };

  /* ---------- مشغّل الصوت: طابور جمل ---------- */

  const createPlayer = ({ onIdle, onNoVoice }) => {
    const audio = new Audio();
    const synth = window.speechSynthesis;
    let queue = [];
    let playing = false;
    let ended = true;
    let run = 0;

    const arabicVoice = () => {
      const voices = (synth?.getVoices() || []).filter((v) => /^ar\b/i.test(v.lang));
      return voices.find((v) => /natural|neural|online|enhanced|premium|google/i.test(v.name)) || voices[0] || null;
    };

    const speakInBrowser = (text, done) => {
      const isArabic = /[\u0600-\u06FF]/.test(text);
      const voice = isArabic ? arabicVoice() : null;
      if (!synth || (isArabic && !voice)) {
        onNoVoice();
        done();
        return;
      }
      const utter = new SpeechSynthesisUtterance(text);
      if (voice) utter.voice = voice;
      utter.lang = voice ? voice.lang : 'en-US';
      utter.onend = done;
      utter.onerror = done;
      synth.speak(utter);
    };

    const next = () => {
      const item = queue.shift();
      if (!item) {
        playing = false;
        if (ended) onIdle();
        return;
      }
      playing = true;
      const mine = run;
      let finished = false;
      const done = () => {
        if (finished || mine !== run) return;
        finished = true;
        next();
      };
      if (!item.id) {
        speakInBrowser(item.text, done);
        return;
      }
      const useBrowser = () => {
        if (finished || mine !== run) return;
        audio.onerror = null;
        speakInBrowser(item.text, done);
      };
      audio.onended = done;
      audio.onerror = useBrowser;
      audio.src = `/api/ai-agent/voice/${item.id}`;
      audio.play().catch(useBrowser);
    };

    return {
      /** يُستدعى داخل ضغطة المستخدم حتى تسمح متصفحات الجوال بالصوت لاحقًا */
      unlock() {
        audio.onended = null;
        audio.onerror = null;
        audio.src = SILENCE;
        audio.play().catch(() => {});
        synth?.getVoices();
      },
      begin() {
        ended = false;
      },
      add(item) {
        queue.push(item);
        if (!playing) next();
      },
      finish() {
        ended = true;
        if (!playing) onIdle();
      },
      stop() {
        run += 1;
        queue = [];
        playing = false;
        ended = true;
        audio.onended = null;
        audio.onerror = null;
        audio.pause();
        synth?.cancel();
      },
    };
  };

  /* ---------- قراءة بث SSE ---------- */

  const askServer = async ({ message, history, signal, onEvent }) => {
    const auth = window.HubAuth;
    const headers = { 'Content-Type': 'application/json' };
    const res = await fetch('/api/ai-agent/chat', {
      method: 'POST',
      headers: currentUser() && auth.authHeaders ? auth.authHeaders(headers) : headers,
      credentials: 'same-origin',
      body: JSON.stringify({ message, history, path: window.location.pathname }),
      signal,
    });
    if (!res.ok || !res.body) {
      const data = await res.json().catch(() => ({}));
      const error = new Error(data.error || '');
      error.friendly = data.error;
      throw error;
    }
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    let completed = false;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      let end;
      while ((end = buffer.indexOf('\n\n')) >= 0) {
        const block = buffer.slice(0, end);
        buffer = buffer.slice(end + 2);
        const event = /^event: (.+)$/m.exec(block)?.[1];
        const data = /^data: (.+)$/m.exec(block)?.[1];
        if (event === 'done') completed = true;
        if (event && data) onEvent(event, JSON.parse(data));
      }
    }
    if (!completed) throw new Error('incomplete');
  };

  /* ---------- الواجهة ---------- */

  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  };
  const icon = (name) => {
    const i = el('i', `fas ${name}`);
    i.setAttribute('aria-hidden', 'true');
    return i;
  };

  const ensureCss = () => {
    if (document.querySelector('link[href*="hub-ai-assistant.css"]')) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = '/css/hub-ai-assistant.css?v=7';
    document.head.appendChild(link);
  };

  const init = () => {
    if (window.__hubAiAssistantMounted) return;
    if (window.HubStore?.getSettings?.()?.aiAssistantEnabled === false) return;
    window.__hubAiAssistantMounted = true;
    ensureCss();

    const root = el('div');
    root.setAttribute('data-ai-assistant-root', '1');
    root.innerHTML = `
      <div class="hub-ai-panel" data-ai-assistant-widget role="dialog" aria-label="${NAME}" hidden>
        <header class="hub-ai-head">
          <span class="hub-ai-orb" aria-hidden="true"><i class="fas fa-robot"></i></span>
          <div class="hub-ai-head-text">
            <h3 class="hub-ai-head-title">${NAME}</h3>
            <p class="hub-ai-status" data-ai-status role="status"></p>
          </div>
          <button type="button" class="hub-ai-icon-btn" data-ai-clear aria-label="محادثة جديدة" title="محادثة جديدة"><i class="fas fa-rotate-left" aria-hidden="true"></i></button>
          <button type="button" class="hub-ai-icon-btn" data-ai-speak aria-pressed="false" aria-label="قراءة الأجوبة بصوت" title="قراءة الأجوبة بصوت"><i class="fas fa-volume-xmark" aria-hidden="true"></i></button>
          <button type="button" class="hub-ai-icon-btn" data-ai-close aria-label="إغلاق" title="إغلاق"><i class="fas fa-xmark" aria-hidden="true"></i></button>
        </header>
        <div class="hub-ai-messages" data-ai-messages aria-live="polite"></div>
        <form class="hub-ai-composer" data-ai-form>
          <button type="button" class="hub-ai-mic" data-ai-mic aria-pressed="false" aria-label="محادثة صوتية" title="محادثة صوتية"><i class="fas fa-microphone" aria-hidden="true"></i></button>
          <input type="text" data-ai-input maxlength="1000" placeholder="اكتب سؤالك" aria-label="سؤالك" autocomplete="off" />
          <button type="submit" class="hub-ai-send" data-ai-send aria-label="إرسال"><i class="fas fa-paper-plane" aria-hidden="true"></i></button>
        </form>
      </div>
      <button type="button" class="hub-ai-fab" data-ai-assistant-trigger aria-label="${NAME}" title="${NAME}" aria-expanded="false"><i class="fas fa-robot" aria-hidden="true"></i></button>`;
    document.body.appendChild(root);

    const $ = (name) => root.querySelector(`[data-ai-${name}]`);
    const panel = $('assistant-widget');
    const trigger = $('assistant-trigger');
    const list = $('messages');
    const input = $('input');
    const sendBtn = $('send');
    const micBtn = $('mic');
    const speakBtn = $('speak');
    const statusEl = $('status');

    const messages = loadMessages();
    let request = null; // AbortController للسؤال الجاري
    let voiceMode = false;
    let readAloud = false;
    let recognizer = null;

    const setState = (state, note = '') => {
      panel.dataset.state = state;
      const labels = { idle: 'جاهز لأسئلتك', listening: 'عم بسمعك…', thinking: 'عم بفكر…', speaking: 'عم بحكي…' };
      statusEl.textContent = note || labels[state];
    };

    const player = createPlayer({
      onIdle: () => {
        if (request) return;
        if (voiceMode) listen();
        else setState('idle', panel.dataset.state === 'idle' ? statusEl.textContent : '');
      },
      onNoVoice: () => {
        readAloud = false;
        syncSpeakBtn();
        stopVoiceMode('جهازك ما فيه صوت عربي، بجاوبك كتابة');
      },
    });

    /* ----- الرسائل ----- */

    const renderMessage = (m) => {
      const row = el('div', `hub-ai-row${m.role === 'user' ? ' is-user' : ''}`);
      const bubble = el('div', 'hub-ai-bubble');
      const text = el('p', '', m.content);
      text.dir = 'auto';
      bubble.appendChild(text);
      const links = el('div', 'hub-ai-links');
      bubble.appendChild(links);
      row.appendChild(bubble);
      list.appendChild(row);
      const view = {
        setText: (t) => {
          text.textContent = t;
        },
        setLinks: (items) => {
          links.replaceChildren(
            ...(items || []).map((l) => {
              const a = el('a', 'hub-ai-link', l.label);
              a.href = l.href;
              if (/^https:/.test(l.href)) {
                a.target = '_blank';
                a.rel = 'noopener';
              }
              return a;
            })
          );
        },
      };
      view.setLinks(m.links);
      return view;
    };
    const scrollDown = () => {
      list.scrollTop = list.scrollHeight;
    };
    const renderAll = () => {
      list.replaceChildren();
      if (messages.length) {
        messages.forEach(renderMessage);
        scrollDown();
        return;
      }
      const empty = el('div', 'hub-ai-empty');
      const name = String(currentUser()?.name || '').trim().split(/\s+/)[0];
      empty.appendChild(el('strong', '', name ? `أهلًا ${name}` : 'أهلًا فيك'));
      empty.appendChild(el('p', '', 'اسألني عن الأنظمة والباقات والخدمات والفروع، كتابةً أو بصوتك.'));
      const chips = el('div', 'hub-ai-suggestions');
      SUGGESTIONS.forEach((q) => {
        const chip = el('button', 'hub-ai-suggestion', q);
        chip.type = 'button';
        chip.addEventListener('click', () => ask(q));
        chips.appendChild(chip);
      });
      empty.appendChild(chips);
      list.appendChild(empty);
    };

    /* ----- السؤال ----- */

    const ask = async (question) => {
      if (request || !question) return;
      if (readAloud && !voiceMode) player.unlock();
      if (!messages.length) list.replaceChildren();
      const history = messages.map(({ role, content }) => ({ role, content }));
      messages.push({ role: 'user', content: question });
      renderMessage(messages[messages.length - 1]);

      const reply = { role: 'assistant', content: '', links: [] };
      let view = null;
      const thinking = el('div', 'hub-ai-row hub-ai-dots');
      thinking.innerHTML = '<div class="hub-ai-bubble"><span></span><span></span><span></span></div>';
      list.appendChild(thinking);
      scrollDown();

      const mine = new AbortController();
      request = mine;
      sendBtn.disabled = true;
      setState('thinking');
      player.begin();
      const show = () => {
        thinking.remove();
        if (!view) view = renderMessage(reply);
        view.setText(reply.content.trim());
        scrollDown();
      };
      try {
        await askServer({
          message: question,
          history,
          signal: mine.signal,
          onEvent: (event, data) => {
            if (event === 'delta') {
              reply.content += data.text;
              show();
            } else if (event === 'replace') {
              reply.content = '';
              player.stop();
              player.begin();
            } else if (event === 'speak' && (voiceMode || readAloud)) {
              setState('speaking');
              player.add(data);
            } else if (event === 'done') {
              reply.links = data.links || [];
              show();
              view.setLinks(reply.links);
              scrollDown();
            }
          },
        });
      } catch (err) {
        if (mine.signal.aborted) return;
        player.stop();
        voiceMode = false;
        syncMicBtn();
        reply.content = err.friendly || 'صار خلل بالاتصال وما قدرت أجاوبك. جرّب مرة ثانية.';
        reply.failed = true;
        show();
      } finally {
        thinking.remove();
        if (request === mine) {
          request = null;
          sendBtn.disabled = false;
        }
      }
      reply.content = reply.content.trim();
      if (reply.failed) messages.pop();
      else {
        messages.push({ role: 'assistant', content: reply.content, links: reply.links });
        saveMessages(messages);
      }
      player.finish();
    };

    /* ----- المحادثة الصوتية ----- */

    const syncMicBtn = () => {
      micBtn.setAttribute('aria-pressed', String(voiceMode));
      const label = voiceMode ? 'إيقاف المحادثة الصوتية' : 'محادثة صوتية';
      micBtn.setAttribute('aria-label', label);
      micBtn.title = label;
      micBtn.replaceChildren(icon(voiceMode ? 'fa-stop' : 'fa-microphone'));
    };
    const syncSpeakBtn = () => {
      speakBtn.setAttribute('aria-pressed', String(readAloud));
      speakBtn.replaceChildren(icon(readAloud ? 'fa-volume-high' : 'fa-volume-xmark'));
    };
    const stopListening = () => {
      const r = recognizer;
      recognizer = null;
      r?.abort();
    };
    const stopVoiceMode = (note = '') => {
      voiceMode = false;
      stopListening();
      player.stop();
      syncMicBtn();
      setState(request ? 'thinking' : 'idle', note);
    };

    const listen = () => {
      const r = new Recognition();
      recognizer = r;
      r.lang = /^ar-/i.test(navigator.language) ? navigator.language : 'ar-SA';
      r.interimResults = true;
      let heard = '';
      let failure = '';
      r.onresult = (e) => {
        heard = Array.from(e.results, (x) => x[0].transcript).join(' ').trim();
        input.value = heard;
      };
      r.onerror = (e) => {
        failure =
          e.error === 'not-allowed' || e.error === 'service-not-allowed'
            ? 'اسمح للموقع باستخدام الميكروفون وجرّب مرة ثانية'
            : e.error === 'no-speech'
              ? 'ما سمعتك. اضغط الميكروفون واحكي'
              : 'ما اشتغل التعرّف على الصوت. اكتب سؤالك';
      };
      r.onend = () => {
        if (recognizer !== r) return;
        recognizer = null;
        input.value = '';
        if (heard) ask(heard);
        else stopVoiceMode(failure || 'ما سمعتك. اضغط الميكروفون واحكي');
      };
      setState('listening');
      try {
        r.start();
      } catch (_) {
        recognizer = null;
        stopVoiceMode('ما اشتغل الميكروفون. اكتب سؤالك');
      }
    };

    micBtn.addEventListener('click', () => {
      if (voiceMode) {
        stopVoiceMode();
        return;
      }
      if (request) return;
      player.stop();
      player.unlock();
      voiceMode = true;
      syncMicBtn();
      listen();
    });
    if (!Recognition) micBtn.hidden = true;

    speakBtn.addEventListener('click', () => {
      readAloud = !readAloud;
      syncSpeakBtn();
      if (readAloud) player.unlock();
      else if (!voiceMode) {
        player.stop();
        setState(request ? 'thinking' : 'idle');
      }
    });

    /* ----- الفتح والإغلاق ----- */

    const setOpen = (open) => {
      panel.hidden = !open;
      trigger.setAttribute('aria-expanded', String(open));
      if (open) {
        scrollDown();
        if (window.matchMedia('(hover: hover)').matches) input.focus();
      } else {
        stopVoiceMode();
        trigger.focus();
      }
    };
    trigger.addEventListener('click', () => setOpen(panel.hidden));
    $('close').addEventListener('click', () => setOpen(false));
    panel.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setOpen(false);
    });
    $('clear').addEventListener('click', () => {
      request?.abort();
      request = null;
      sendBtn.disabled = false;
      stopVoiceMode();
      messages.length = 0;
      saveMessages(messages);
      renderAll();
    });
    $('form').addEventListener('submit', (e) => {
      e.preventDefault();
      const question = input.value.trim();
      if (!question || request) return;
      if (voiceMode) stopVoiceMode();
      else player.stop();
      input.value = '';
      ask(question);
    });

    setState('idle');
    renderAll();
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
