/**
 * جسر مكتبة البرومبتات داخل نايوش هوب
 * يوفّر للصفحة نفس واجهة claude.use(...) التي تعمل بها داخل Claude،
 * لكن عبر خادم نايوش هوب: /api/pl/* (تسجيل الدخول، قاعدة البيانات، المساعد الذكي).
 */
(function () {
  'use strict';
  if (window.claude && typeof window.claude.use === 'function') return;

  var TOKEN_KEY = 'hubAuthToken';
  var POLL_MS = 20000;
  var token = function () {
    try {
      return localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY) || '';
    } catch (e) {
      return '';
    }
  };

  function api(method, url, body) {
    var headers = { Accept: 'application/json' };
    var t = token();
    if (t) headers.Authorization = 'Bearer ' + t;
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    return fetch(url, {
      method: method,
      headers: headers,
      credentials: 'same-origin',
      body: body === undefined ? undefined : JSON.stringify(body),
    }).then(function (r) {
      return r
        .json()
        .catch(function () {
          return {};
        })
        .then(function (j) {
          if (!r.ok || j.ok === false) {
            var e = new Error(j.message || 'request failed');
            e.code = j.code || (r.status === 429 ? 'rate_limited' : r.status === 403 ? 'denied' : 'error');
            e.status = r.status;
            e.hubMessage = j.message || '';
            throw e;
          }
          return j;
        });
    });
  }

  /* ---------- user ---------- */
  var mePromise = null;
  function me() {
    if (!mePromise) {
      mePromise = api('GET', '/api/pl/me').catch(function () {
        return { uid: null, admin: false };
      });
    }
    return mePromise;
  }
  var userNs = {
    isOwner: function () {
      return me().then(function (m) {
        return !!m.admin;
      });
    },
    canEdit: function () {
      return userNs.isOwner();
    },
    id: function () {
      return me().then(function (m) {
        return m.uid || null;
      });
    },
  };

  /* ---------- db ---------- */
  var listeners = {};
  function notify(path) {
    Object.keys(listeners).forEach(function (k) {
      if (path === k || path.indexOf(k + '/') === 0 || k.indexOf(path) === 0) {
        listeners[k].forEach(function (fn) {
          fn();
        });
      }
    });
  }
  function docSnap(path, j) {
    var data = j && j.exists ? j.data : undefined;
    return {
      id: path.split('/').pop(),
      exists: !!(j && j.exists),
      data: function () {
        return data;
      },
      metadata: { fromCache: false },
    };
  }
  function colSnap(j) {
    var docs = ((j && j.docs) || []).map(function (d) {
      return {
        id: d.id,
        exists: true,
        data: function () {
          return d.data;
        },
        metadata: { fromCache: false },
      };
    });
    return { docs: docs, empty: !docs.length, size: docs.length, metadata: { fromCache: false } };
  }
  function subscribe(path, run) {
    (listeners[path] = listeners[path] || []).push(run);
    var timer = setInterval(run, POLL_MS);
    setTimeout(run, 0);
    return function () {
      clearInterval(timer);
      listeners[path] = (listeners[path] || []).filter(function (f) {
        return f !== run;
      });
    };
  }
  var dbNs = {
    doc: function (path) {
      var get = function () {
        return api('GET', '/api/pl/doc?path=' + encodeURIComponent(path)).then(function (j) {
          return docSnap(path, j);
        });
      };
      return {
        get: get,
        set: function (data) {
          return api('PUT', '/api/pl/doc', { path: path, data: data }).then(function () {
            notify(path);
          });
        },
        delete: function () {
          return api('DELETE', '/api/pl/doc?path=' + encodeURIComponent(path)).then(function () {
            notify(path);
          });
        },
        onSnapshot: function (cb, onErr) {
          return subscribe(path, function () {
            get().then(cb, function (e) {
              if (onErr) onErr(e);
            });
          });
        },
      };
    },
    collection: function (path) {
      var get = function () {
        return api('GET', '/api/pl/col?path=' + encodeURIComponent(path)).then(colSnap);
      };
      return {
        get: get,
        onSnapshot: function (cb, onErr) {
          return subscribe(path, function () {
            get().then(cb, function (e) {
              if (onErr) onErr(e);
            });
          });
        },
      };
    },
  };

  /* ---------- sample (AI assistant) ---------- */
  function blobToDataUrl(b) {
    return new Promise(function (resolve) {
      try {
        var fr = new FileReader();
        fr.onload = function () {
          resolve(String(fr.result || ''));
        };
        fr.onerror = function () {
          resolve('');
        };
        fr.readAsDataURL(b);
      } catch (e) {
        resolve('');
      }
    });
  }
  var sample = function (messages, opts) {
    opts = opts || {};
    var imgs = Array.isArray(opts.images) ? opts.images : [];
    return Promise.all(imgs.map(blobToDataUrl)).then(function (urls) {
      return api('POST', '/api/pl/chat', {
        messages: messages,
        tier: opts.modelTier === 'complex' ? 'complex' : 'default',
        images: urls.filter(Boolean),
      }).then(function (j) {
        var text = String(j.text || '');
        if (typeof opts.onText === 'function') {
          try {
            opts.onText({ text: text });
          } catch (e) {}
        }
        return { text: text };
      });
    });
  };
  sample.limits = function () {
    return Promise.resolve({ images: true });
  };

  window.claude = {
    use: function (name) {
      if (name === 'user') return Promise.resolve(userNs);
      if (name === 'db') return Promise.resolve(dbNs);
      if (name === 'sample') return Promise.resolve(sample);
      return Promise.resolve(null);
    },
  };

  /* ---------- embed inside the search page ---------- */
  var params = new URLSearchParams(location.search);
  if (params.get('embed') === '1') {
    document.documentElement.classList.add('pl-embed');
    var theme = params.get('theme');
    try {
      if (theme === 'dark' || theme === 'light') localStorage.setItem('naiosh-pl-mode', JSON.stringify(theme));
    } catch (e) {}
    var post = function (msg) {
      try {
        parent.postMessage(Object.assign({ source: 'naiosh-pl' }, msg), location.origin);
      } catch (e) {}
    };
    var lastH = 0;
    var sendHeight = function () {
      var h = Math.ceil(document.documentElement.scrollHeight);
      if (Math.abs(h - lastH) > 2) {
        lastH = h;
        post({ type: 'height', h: h });
      }
    };
    window.addEventListener('load', sendHeight);
    document.addEventListener('DOMContentLoaded', function () {
      try {
        new ResizeObserver(sendHeight).observe(document.body);
      } catch (e) {
        setInterval(sendHeight, 800);
      }
      var toast = document.getElementById('toast');
      if (toast) {
        new MutationObserver(function () {
          if (toast.classList.contains('show') && toast.textContent) post({ type: 'toast', text: toast.textContent });
        }).observe(toast, { attributes: true, childList: true, characterData: true, subtree: true });
      }
      var origScroll = window.scrollTo;
      window.scrollTo = function (o) {
        if (o && typeof o === 'object' && o.top === 0) post({ type: 'nav' });
        try {
          origScroll.apply(window, arguments);
        } catch (e) {}
      };
    });
    window.addEventListener('message', function (ev) {
      if (ev.origin !== location.origin || !ev.data || ev.data.source !== 'naiosh-search') return;
      if (ev.data.type === 'theme' && (ev.data.theme === 'dark' || ev.data.theme === 'light')) {
        try {
          localStorage.setItem('naiosh-pl-mode', JSON.stringify(ev.data.theme));
        } catch (e) {}
        location.reload();
      }
    });
  }
})();
