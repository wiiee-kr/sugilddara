// LAN previews share one server-backed workspace; the published static prototype stays device-local.
window.appStorage = (() => {
  const browser = {
    getItem: key => localStorage.getItem(key),
    setItem: (key, value) => localStorage.setItem(key, value),
    removeItem: key => localStorage.removeItem(key),
    keys: () => Object.keys(localStorage)
  };
  if (location.protocol !== 'http:' || !location.port) return browser;

  const pairingKey = 'sugil.preview.connection';
  const address = new URL(location.href);
  const validKey = /^[A-Za-z0-9_-]{32}$/;
  const legacyLink = /[?&]sharedPreview=([A-Za-z0-9_-]{32})$/.exec(address.hash);
  const shared = address.searchParams.get('shared');
  let token = validKey.test(shared || '') ? shared : legacyLink?.[1];
  if (!token) {
    try { token = browser.getItem(pairingKey); } catch { /* Opening a share link needs no browser storage. */ }
  }
  const localPreview = location.port === '5504' &&
    /^(localhost|127(?:\.\d+){3}|10(?:\.\d+){3}|192\.168(?:\.\d+){2}|172\.(?:1[6-9]|2\d|3[01])(?:\.\d+){2}|\[::1\]|[\w.-]+\.local)$/.test(address.hostname);
  if (!localPreview && !token) return browser;

  let api = new URL('/__preview/', address);
  const headers = { 'X-Preview-Key': token || '', 'Content-Type': 'application/json' };
  const entries = new Map();
  let revision = 0;
  let connected = false;
  let polling = false;
  let notice;
  const appKey = /^(?:sugilddara\.manager\.trip\.[a-z0-9-]+|sugilddara\.bookmarks\.country\.[a-z]+|sugilddara\.bookmarks\.trip\.la\.[a-z-]+|sugilddara\.notification-settings\.v1|sugilddara-packing-v1|chabak-profile-v1|chabak-community-(?:v1|latest-v2(?:-draft)?))$/;

  function status(message, blocking = false) {
    if (!document.body) {
      document.addEventListener('DOMContentLoaded', () => status(message, blocking), { once: true });
      return;
    }
    if (!notice) {
      notice = document.createElement(blocking ? 'dialog' : 'aside');
      notice.setAttribute('role', 'alert');
      notice.style.cssText = 'position:fixed;inset:auto 12px 12px;z-index:10000;background:white;color:#222;padding:12px 16px;box-shadow:0 2px 12px #0003;font-size:19px;';
      document.body.append(notice);
      if (blocking) notice.showModal();
    }
    notice.hidden = !message;
    if (!message) return;
    const retry = document.createElement('button');
    retry.textContent = '다시 불러오기';
    retry.onclick = () => location.reload();
    notice.replaceChildren(message + ' ', retry);
  }

  // The prototype's save handlers navigate as soon as setItem returns. Acknowledge
  // each local-network write before returning so an immediate navigation is safe.
  function post(path, body) {
    const request = new XMLHttpRequest();
    request.open('POST', new URL(path, api), false);
    for (const [name, value] of Object.entries(headers)) request.setRequestHeader(name, value);
    request.send(JSON.stringify(body));
    if (request.status === 409) throw new Error('다른 기기에서 먼저 수정했어요. 최신 내용을 불러와 주세요.');
    if (request.status !== 200) {
      const error = new Error('공유 서버 연결을 확인해 주세요.');
      error.status = request.status;
      throw error;
    }
    return JSON.parse(request.responseText);
  }

  function apply(rows, notify) {
    const events = [];
    for (const [key, row] of Object.entries(rows)) {
      const old = entries.get(key);
      if (old && old.revision >= row.revision) continue;
      entries.set(key, row);
      if (notify && old?.value !== row.value) {
        events.push(new StorageEvent('storage', { key, oldValue: old?.value ?? null, newValue: row.value }));
      }
    }
    for (const event of events) window.dispatchEvent(event);
  }

  function connect() {
    let rows;
    try {
      rows = post('connect', {});
    } catch (error) {
      // The already-running preview serves static HTML on 5504 and the same
      // SQLite database on 5505. Keep it usable until its next normal launch.
      if (!localPreview || ![404, 501].includes(error.status)) throw error;
      api = new URL(location.origin);
      api.port = String(Number(address.port) + 1);
      rows = post('connect', {});
    }
    const missing = Object.create(null);
    try {
      for (const key of browser.keys()) {
        if (appKey.test(key) && !Object.hasOwn(rows, key)) {
          const value = browser.getItem(key);
          if (value !== null) missing[key] = value;
        }
      }
    } catch { /* A new or storage-restricted browser can still read the server. */ }
    if (Object.keys(missing).length) rows = post('connect', missing);
    apply(rows, false);
    for (const row of entries.values()) revision = Math.max(revision, row.revision);
    connected = true;
    try { browser.setItem(pairingKey, token); } catch { /* The URL also carries the workspace. */ }
    address.searchParams.set('shared', token);
    if (legacyLink) address.hash = address.hash.slice(0, legacyLink.index);
    history.replaceState(history.state, '', address);

    // Preserve the workspace when opening or copying an internal link, including
    // links to a different HTML document or links opened in a fresh browser.
    function updateLink(anchor) {
      if (!anchor.hasAttribute('href')) return;
      const url = new URL(anchor.href, location.href);
      if (url.origin !== location.origin || !url.pathname.endsWith('.html')) return;
      if (url.searchParams.get('shared') === token) return;
      url.searchParams.set('shared', token);
      anchor.href = url.href;
    }
    for (const event of ['pointerdown', 'focusin', 'contextmenu', 'click']) {
      document.addEventListener(event, e => {
        const anchor = e.target.closest?.('a[href]');
        if (anchor) updateLink(anchor);
      }, true);
    }
  }

  if (token && validKey.test(token)) {
    try { connect(); } catch {
      status('공유 데이터를 열지 못했어요. 맥의 서버와 Wi-Fi 연결을 확인한 뒤 다시 불러와 주세요.', true);
    }
  } else {
    status('이 기기에서 처음 열 때는 맥의 주소창에 표시된 공유 링크를 열어 주세요.', true);
  }

  function write(key, value) {
    if (!connected) throw new Error('공유 서버에 연결되지 않았어요.');
    const old = entries.get(key);
    if ((old?.value ?? null) === value) return;
    try {
      apply(post('save', { key, value, revision: old?.revision ?? 0 }), false);
    } catch (error) {
      status(error instanceof TypeError || error instanceof DOMException ? '공유 서버에 저장하지 못했어요.' : error.message);
      throw error;
    }
  }

  async function poll() {
    if (!connected || polling || document.hidden) return;
    if (!window.dispatchEvent(new Event('before-preview-sync', { cancelable: true }))) return;
    polling = true;
    try {
      const response = await fetch(new URL('changes?after=' + revision, api), { headers, cache: 'no-store' });
      if (!response.ok) throw new Error();
      const rows = await response.json();
      if (!window.dispatchEvent(new Event('before-preview-sync', { cancelable: true }))) return;
      apply(rows, true);
      for (const row of Object.values(rows)) revision = Math.max(revision, row.revision);
    } catch {
      status('공유 서버에 연결할 수 없어요. 같은 Wi-Fi에 연결했는지 확인해 주세요.');
    } finally {
      polling = false;
    }
  }
  window.addEventListener('focus', poll);
  window.addEventListener('storage', event => {
    // Paired tabs render server revisions; unrelated browser-only tabs may still
    // write to the old local cache on the same origin.
    if (event.storageArea === localStorage) event.stopImmediatePropagation();
  }, true);
  document.addEventListener('visibilitychange', poll);
  window.addEventListener('pageshow', poll);
  window.setInterval(poll, 2000);

  return {
    getItem: key => entries.get(key)?.value ?? null,
    keys: () => [...entries.keys()].filter(key => entries.get(key).value !== null),
    setItem: (key, value) => write(key, String(value)),
    removeItem: key => write(key, null)
  };
})();
