// In-page text editor, loaded only by `npm run dev` (see main.jsx). Turn it on with the
// "Edit text" button or by opening the page with ?edit. Click any outlined text, type, then
// click away or press Enter to save it to the source file. Escape undoes the current edit.
// Text that appears in more than one place in the code, or is built from several pieces,
// isn't outlined and has to be changed in the code.

const API = '/__text-editor';
const KEY = 'portfolio-text-editor';
const ATTR = 'data-text-edit';

const CSS = `
[${ATTR}] { cursor: text; outline: 1px dashed transparent; outline-offset: 3px; border-radius: 3px; transition: outline-color 120ms; }
html.te-on [${ATTR}] { outline-color: color-mix(in srgb, var(--color-neon) 35%, transparent); }
html.te-on [${ATTR}]:hover { outline-color: var(--color-neon); }
html.te-on [${ATTR}]:focus { outline: 2px solid var(--color-neon); background: color-mix(in srgb, var(--color-neon) 8%, transparent); }
.te-bar { position: fixed; right: 16px; bottom: 16px; z-index: 2147483000; display: flex; align-items: center; gap: 10px;
  font: 500 13px/1 var(--font-sans); color: var(--color-fg); }
.te-bar button { font: inherit; color: inherit; cursor: pointer; border: 1px solid var(--color-line-strong); border-radius: 999px;
  background: var(--color-surface); padding: 9px 14px; box-shadow: 0 6px 24px rgb(0 0 0 / 0.25); }
.te-bar button:hover { background: var(--color-raised); }
.te-bar button.te-active { background: var(--color-neon); border-color: var(--color-neon); color: #000; }
.te-status { padding: 8px 12px; border-radius: 999px; background: var(--color-surface); border: 1px solid var(--color-line-strong);
  color: var(--color-muted); max-width: 46ch; line-height: 1.3; }
.te-status.te-error { color: #ff6b6b; }
.te-status:empty { display: none; }
`;

let on = false;
let strings = new Set();
let statusTimer;
let observer;
let scanQueued = false;
const bar = document.createElement('div');
const status = document.createElement('span');
const toggle = document.createElement('button');

function setStatus(text, error = false) {
  status.textContent = text;
  status.classList.toggle('te-error', error);
  clearTimeout(statusTimer);
  if (text && !error) statusTimer = setTimeout(() => setStatus(''), 2500);
}

async function loadStrings() {
  const res = await fetch(`${API}/strings`);
  strings = new Set((await res.json()).strings);
}

// An element is editable when its whole text is exactly one string from the code
// and it holds nothing but text. Text inside buttons stays a button.
function candidate(el) {
  if (el.closest('.te-bar, svg, button, [aria-hidden="true"]')) return false;
  if (!el.firstChild || el.children.length) return false;
  for (const n of el.childNodes) if (n.nodeType !== Node.TEXT_NODE) return false;
  return strings.has(el.textContent);
}

function scan() {
  scanQueued = false;
  if (!on) return;
  for (const el of document.body.querySelectorAll('*')) {
    if (el.hasAttribute(ATTR)) continue;
    if (candidate(el)) {
      el.setAttribute(ATTR, '');
      el.dataset.textOriginal = el.textContent;
      el.contentEditable = 'plaintext-only';
      el.spellcheck = true;
    }
  }
}

function queueScan() {
  if (scanQueued) return;
  scanQueued = true;
  requestAnimationFrame(scan);
}

// The text being typed into right now keeps its editing state.
function unmark({ keepFocused = false } = {}) {
  for (const el of document.querySelectorAll(`[${ATTR}]`)) {
    if (keepFocused && el === document.activeElement) continue;
    el.removeAttribute(ATTR);
    el.removeAttribute('contenteditable');
    delete el.dataset.textOriginal;
  }
}

async function save(el) {
  const from = el.dataset.textOriginal;
  if (el.textContent === from) return;
  const to = el.textContent.replace(/\s+/g, ' ').trim();
  if (to === from) return;
  if (!to) {
    el.textContent = from;
    setStatus('Text can’t be empty, so it was put back', true);
    return;
  }
  setStatus('Saving…');
  try {
    const res = await fetch(`${API}/save`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Save failed');
    // Anywhere else on the page showing the same text gets the new text too.
    for (const other of document.querySelectorAll(`[${ATTR}]`)) {
      if (other.dataset.textOriginal === from) {
        if (other !== el) other.textContent = to;
        other.dataset.textOriginal = to;
      }
    }
    if (el.textContent !== to) el.textContent = to;
    strings.delete(from);
    strings.add(to);
    setStatus(`Saved to ${data.file}`);
  } catch (err) {
    el.textContent = from;
    setStatus(`Not saved: ${err.message}`, true);
  }
}

function onKeyDown(e) {
  const el = e.target.closest?.(`[${ATTR}]`);
  if (!el) return;
  if (e.key === 'Enter') {
    e.preventDefault();
    el.blur();
  } else if (e.key === 'Escape') {
    e.preventDefault();
    el.textContent = el.dataset.textOriginal;
    el.blur();
  }
}

function onFocusOut(e) {
  const el = e.target.closest?.(`[${ATTR}]`);
  if (el) save(el);
}

// Clicking text inside a link edits it instead of following the link.
function onClick(e) {
  if (e.target.closest?.(`[${ATTR}]`) && e.target.closest('a')) e.preventDefault();
}

function onPaste(e) {
  if (!e.target.closest?.(`[${ATTR}]`)) return;
  e.preventDefault();
  const text = e.clipboardData.getData('text/plain').replace(/\s+/g, ' ');
  document.execCommand('insertText', false, text);
}

async function setOn(value) {
  on = value;
  localStorage.setItem(KEY, on ? '1' : '0');
  document.documentElement.classList.toggle('te-on', on);
  toggle.textContent = on ? 'Done editing' : 'Edit text';
  toggle.classList.toggle('te-active', on);
  if (on) {
    try {
      await loadStrings();
    } catch {
      setStatus('Couldn’t reach the editor. Is `npm run dev` running?', true);
      return;
    }
    scan();
    observer.observe(document.body, { childList: true, subtree: true });
    setStatus('Click any outlined text to edit it');
  } else {
    observer.disconnect();
    document.activeElement?.blur?.();
    unmark();
    setStatus('');
  }
}

export function mount() {
  const style = document.createElement('style');
  style.textContent = CSS;
  document.head.append(style);

  bar.className = 'te-bar';
  status.className = 'te-status';
  status.setAttribute('role', 'status');
  toggle.type = 'button';
  toggle.addEventListener('click', () => setOn(!on));
  bar.append(status, toggle);
  document.body.append(bar);

  observer = new MutationObserver(queueScan);
  document.addEventListener('keydown', onKeyDown, true);
  document.addEventListener('focusout', onFocusOut, true);
  document.addEventListener('click', onClick, true);
  document.addEventListener('paste', onPaste, true);

  // After a hot update the code changed, so re-read which strings exist.
  if (import.meta.hot) {
    import.meta.hot.on('vite:afterUpdate', () => {
      if (!on) return;
      loadStrings().then(() => {
        unmark({ keepFocused: true });
        scan();
      });
    });
  }

  const start = new URLSearchParams(location.search).has('edit') || localStorage.getItem(KEY) === '1';
  setOn(start);
}
