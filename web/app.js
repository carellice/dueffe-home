// Dueffe Home — versione web. Stesse schermate, dati e animazioni dell'app Android.
const REPO = 'carellice/dueffe-home';
const CATALOG_URLS = ['catalog.json', `https://raw.githubusercontent.com/${REPO}/main/catalog/catalog.json`];

const P = {
  arrow: 'M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z',
  back: 'M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z',
  share: 'M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z',
  download: 'M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z',
  web: 'M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm6.93 6h-2.95c-.32-1.25-.78-2.45-1.38-3.56 1.84.63 3.37 1.91 4.33 3.56zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2s.06 1.34.14 2H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56-1.84-.63-3.37-1.9-4.33-3.56zm2.95-8H5.08c.96-1.66 2.49-2.93 4.33-3.56C8.81 5.55 8.35 6.75 8.03 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2s.07-1.35.16-2h4.68c.09.65.16 1.32.16 2s-.07 1.34-.16 2zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95c-.96 1.65-2.49 2.93-4.33 3.56zM16.36 14c.08-.66.14-1.32.14-2s-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z',
  code: 'M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z',
  release: 'M23 12l-2.44-2.78.34-3.68-3.61-.82-1.89-3.18L12 3 8.6 1.54 6.71 4.72l-3.61.81.34 3.68L1 12l2.44 2.78-.34 3.69 3.61.82 1.89 3.18L12 21l3.4 1.46 1.89-3.18 3.61-.82-.34-3.68L23 12zm-10 5h-2v-2h2v2zm0-4h-2V7h2v6z',
  star: 'M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z',
  close: 'M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
  search: 'M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z',
  searchOff: 'M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3 6.08 3 3.28 5.64 3.03 9h2.02C5.3 6.75 7.18 5 9.5 5 11.99 5 14 7.01 14 9.5S11.99 14 9.5 14c-.17 0-.33-.03-.5-.05v2.02c.17.02.33.03.5.03 1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zM6.47 10.82 4 13.29l-2.47-2.47-.71.71L3.29 14 .82 16.47l.71.71L4 14.71l2.47 2.47.71-.71L4.71 14l2.47-2.47z',
  sort: 'M3 18h6v-2H3v2zM3 6v2h18V6H3zm0 7h12v-2H3v2z',
  box: 'M20 2H4c-1 0-2 .9-2 2v3.01c0 .72.43 1.34 1 1.69V20c0 1.1 1.1 2 2 2h14c.9 0 2-.9 2-2V8.7c.57-.35 1-.97 1-1.69V4c0-1.1-1-2-2-2zm-5 12H9v-2h6v2zm5-7H4V4l16-.02V7z',
  bug: 'M20 8h-2.81c-.45-.78-1.07-1.45-1.82-1.96L17 4.41 15.59 3l-2.17 2.17C12.96 5.06 12.49 5 12 5s-.96.06-1.41.17L8.41 3 7 4.41l1.62 1.63C7.88 6.55 7.26 7.22 6.81 8H4v2h2.09c-.05.33-.09.66-.09 1v1H4v2h2v1c0 .34.04.67.09 1H4v2h2.81c1.04 1.79 2.97 3 5.19 3s4.15-1.21 5.19-3H20v-2h-2.09c.05-.33.09-.66.09-1v-1h2v-2h-2v-1c0-.34-.04-.67-.09-1H20V8zm-6 8h-4v-2h4v2zm0-4h-4v-2h4v2z',
  open: 'M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z',
  play: 'M8 5v14l11-7z',
  expand: 'M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z',
  copy: 'M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z',
  file: 'M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z',
  check: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
  palette: 'M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8zm-5.5 9c-.83 0-1.5-.67-1.5-1.5S5.67 9 6.5 9 8 9.67 8 10.5 7.33 12 6.5 12zm3-4C8.67 8 8 7.33 8 6.5S8.67 5 9.5 5s1.5.67 1.5 1.5S10.33 8 9.5 8zm5 0c-.83 0-1.5-.67-1.5-1.5S13.67 5 14.5 5s1.5.67 1.5 1.5S15.33 8 14.5 8zm3 4c-.83 0-1.5-.67-1.5-1.5S16.67 9 17.5 9s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z',
  refresh: 'M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z',
  phoneDl: 'M17 1.01L7 1c-1.1 0-1.99.9-1.99 2v18c0 1.1.89 2 1.99 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14zm-1-6h-3V8h-2v5H8l4 4 4-4z',
  person: 'M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z',
  android: 'M17.6 9.48l1.84-3.18c.16-.31.04-.69-.26-.85-.29-.15-.65-.06-.83.22l-1.88 3.24c-2.86-1.21-6.08-1.21-8.94 0L5.65 5.67c-.19-.29-.58-.38-.87-.2-.28.18-.37.54-.22.83L6.4 9.48C3.3 11.25 1.28 14.44 1 18h22c-.28-3.56-2.3-6.75-5.4-8.52zM7 15.25c-.69 0-1.25-.56-1.25-1.25s.56-1.25 1.25-1.25 1.25.56 1.25 1.25-.56 1.25-1.25 1.25zm10 0c-.69 0-1.25-.56-1.25-1.25s.56-1.25 1.25-1.25 1.25.56 1.25 1.25-.56 1.25-1.25 1.25z',
  windows: 'M21 2H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h7v2H8v2h8v-2h-2v-2h7c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H3V4h18v12z',
  macos: 'M20 18c1.1 0 1.99-.9 1.99-2L22 5c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2H0c0 1.1.9 2 2 2h20c1.1 0 2-.9 2-2h-4zM4 5h16v11H4V5zm8 14c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z',
  phone: 'M16 1H8C6.34 1 5 2.34 5 4v16c0 1.66 1.34 3 3 3h8c1.66 0 3-1.34 3-3V4c0-1.66-1.34-3-3-3zm-2 20h-4v-1h4v1zm3.25-3H6.75V4h10.5v14z',
  game: 'M21.58 16.09l-1.09-7.66C20.21 6.46 18.52 5 16.53 5H7.47C5.48 5 3.79 6.46 3.51 8.43l-1.09 7.66C2.2 17.63 3.39 19 4.94 19c.68 0 1.32-.27 1.8-.75L9 16h6l2.25 2.25c.48.48 1.13.75 1.8.75 1.56 0 2.75-1.37 2.53-2.91zM11 11H9v2H8v-2H6v-1h2V8h1v2h2v1zm4-1c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm2 3c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z',
  terminal: 'M20 4H4c-1.11 0-2 .9-2 2v12c0 1.1.89 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.89-2-2-2zm0 14H4V8h16v10zm-2-1h-6v-2h6v2zM7.5 17l-1.41-1.41L8.67 13l-2.59-2.59L7.5 9l4 4-4 4z',
  widgets: 'M13 13v8h8v-8h-8zM3 21h8v-8H3v8zM3 3v8h8V3H3zm13.66-1.31L11 7.34 16.66 13l5.66-5.66-5.66-5.65z',
  error: 'M11 15h2v2h-2zm0-8h2v6h-2zm.99-5C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z',
  left: 'M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z',
  right: 'M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z',
  info: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 15c-.55 0-1-.45-1-1v-4c0-.55.45-1 1-1s1 .45 1 1v4c0 .55-.45 1-1 1zm1-8h-2V7h2v2z',
  apps: 'M4 8h4V4H4v4zm6 12h4v-4h-4v4zm-6 0h4v-4H4v4zm0-6h4v-4H4v4zm6 0h4v-4h-4v4zm6-10v4h4V4h-4zm-6 4h4V4h-4v4zm6 6h4v-4h-4v4zm0 6h4v-4h-4v4z',
  lock: 'M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zM9 8V6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9z',
  unlock: 'M12 17c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm6-9h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6h2c0-1.66 1.34-3 3-3s3 1.34 3 3v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm0 12H6V10h12v10z',
};
const svg = (name, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[name]}"/></svg>`;
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
// localStorage può mancare (navigazione privata): l'app funziona lo stesso, senza ricordare.
function store(key, value) {
  try {
    if (value === undefined) return localStorage.getItem(key);
    if (value === null) localStorage.removeItem(key); else localStorage.setItem(key, value);
  } catch { return null; }
  return value;
}
const bundledIcons = new Set(['arcade-classici', 'chiarella', 'd-gallery', 'd-music', 'd-news', 'd-note', 'd-party-game', 'd-unas', 'declutty', 'easy-crypt', 'hommaterial', 'IPTVISION', 'kanso', 'slideshower', 'Vuppienne']);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Tema: automatico (come il sistema), chiaro o scuro. Su <html> va sempre quello effettivo, per il CSS.
const darkQuery = matchMedia('(prefers-color-scheme: dark)');
function applyTheme() {
  const choice = store('theme') || 'auto';
  const light = choice === 'light' || (choice === 'auto' && !darkQuery.matches);
  document.documentElement.dataset.theme = light ? 'light' : 'dark';
  $('meta[name="theme-color"]')?.setAttribute('content', light ? '#fffaf0' : '#050505');
  dispatchEvent(new Event('themechange'));
}
darkQuery.addEventListener('change', applyTheme);
applyTheme();

const PLATFORM = { android: ['Android', 'android'], windows: ['Windows', 'windows'], macos: ['macOS', 'macos'], web: ['Web', 'web'] };
const CAT_ICON = { "ecosistema-d": "widgets", android: 'phone', giochi: 'game', desktop: 'windows', web: 'web', sviluppo: 'terminal' };
const CAT_LABEL = { "ecosistema-d": "Ecosistema D", android: 'App Android', giochi: 'Gioco', desktop: 'Windows e Mac', web: 'Web app', sviluppo: 'AI e sviluppo' };
const platformRow = (ps, size = 14) => `<span class="plat" style="--ps:${size}px">${ps.map((p) => `<span title="${PLATFORM[p]?.[0] ?? p}">${svg(PLATFORM[p]?.[1] ?? 'widgets')}</span>`).join('')}</span>`;

const state = {
  catalog: null,
  route: null,
  tab: 'home',
  category: null,
  query: '',
  platform: null,
  sort: 0,
  latest: null,
  version: null,

  full: null,
  unlocked: store('unlocked') === '1',
  // App scaricate da questo browser: id del progetto -> tag della release scaricata.
  myApps: JSON.parse(store('myApps') || '{}'),
  // Posizione di scorrimento di ogni scheda: chi la visita per la prima volta parte dall'alto.
  scroll: {},
  expanded: new Set(),
};

// ---------- formati ----------
function relativeDate(iso) {
  const t = Date.parse(iso);
  if (!t) return '';
  const d = Math.floor((Date.now() - t) / 864e5);
  if (d < 1) return 'oggi';
  if (d < 2) return 'ieri';
  if (d < 7) return `${d} giorni fa`;
  if (d < 30) return `${Math.floor(d / 7)} sett. fa`;
  if (d < 365) return Math.floor(d / 30) === 1 ? '1 mese fa' : `${Math.floor(d / 30)} mesi fa`;
  return Math.floor(d / 365) === 1 ? '1 anno fa' : `${Math.floor(d / 365)} anni fa`;
}
const fullDate = (iso) => (Date.parse(iso) ? new Date(iso).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' }) : '');
const size = (b) => (!b ? '' : b < 1048576 ? `${Math.round(b / 1024)} KB` : `${(b / 1048576).toFixed(1).replace('.', ',')} MB`);
function hashHue(s) { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h) % 360; }

// ---------- icone dei progetti e colore d'accento ----------
function icon(p, px, origin) {
  const hue = hashHue(p.id);
  const mono = `<span class="mono" style="--fs:${Math.round(px * 0.46)}px;background:linear-gradient(135deg,hsl(${hue} 55% 42%),hsl(${(hue + 40) % 360} 70% 14%))">${esc(p.name.trim()[0]?.toUpperCase())}</span>`;
  const bundled = p.category === 'ecosistema-d' && bundledIcons.has(p.id);
  const img = p.icon ? `<img src="${esc(bundled ? "assets/family/" + p.id + ".png" : p.icon)}" alt="" loading="lazy" decoding="async" onload="this.classList.add('loaded')" onerror="this.remove()">` : '';
  return `<span class="icon" data-icon="${esc(origin)}/${esc(p.id)}" style="width:${px}px;height:${px}px">${mono}${img}</span>`;
}

async function loadCatalog() {
  const stamp = Math.floor(Date.now() / 60000);
  for (const u of CATALOG_URLS) {
    try {
      const r = await fetch(`${u}?t=${stamp}`, { cache: 'no-store' });
      if (r.ok) { const c = await r.json(); store('catalog', JSON.stringify(c)); return c; }
    } catch { /* prova la fonte successiva */ }
  }
  try { return JSON.parse(localStorage.getItem('catalog')); } catch { return null; }
}
async function loadLatest() {
  try {
    const r = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`);
    if (!r.ok) return;
    const j = await r.json();
    const apk = j.assets.find((a) => a.name.endsWith('.apk'));
    state.latest = { tag: j.tag_name, version: j.tag_name.replace(/^v/, ''), url: j.html_url, apk: apk?.browser_download_url, size: apk?.size, notes: j.body || '', date: j.published_at };
    const link = document.getElementById('home-apk');
    if (link && state.latest.apk) link.href = state.latest.apk;
    if (state.tab === 'info' && !document.activeElement.closest('form')) render();
  } catch { /* offline */ }
}
async function loadVersion() {
  try { state.version = (await (await fetch('version.json', { cache: 'no-store' })).json()).version; } catch { state.version = null; }
}

// I progetti nascosti restano fuori dal catalogo finché non si inserisce il PIN nella pagina Info.
const PIN_HASH = 'd7fdeffc0f8ba1b3f6b504bed173480e62a2915fb118d0e2a6f946131ac6fbcc';
function setCatalog(c) {
  state.full = c;
  if (!c) { state.catalog = null; return; }
  const projects = state.unlocked ? c.projects : c.projects.filter((p) => !p.hidden);
  state.catalog = { ...c, projects, categories: c.categories.filter((k) => projects.some((p) => p.category === k.id)) };
  updateAppsDot();
}
async function unlock(pin) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(pin.trim()));
  const hash = [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join('');
  if (hash !== PIN_HASH) return false;
  state.unlocked = true;
  store('unlocked', '1');
  setCatalog(state.full);
  return true;
}
function lock() {
  state.unlocked = false;
  store('unlocked', null);
  setCatalog(state.full);
}

// ---------- le tue app ----------
const myAppList = () => state.catalog.projects.filter((p) => state.myApps[p.id]);
const hasUpdate = (p) => Boolean(p.release && state.myApps[p.id] && state.myApps[p.id] !== p.release.tag && state.myApps[p.id] !== 'web');
function remember(p, tag) {
  state.myApps[p.id] = tag;
  store('myApps', JSON.stringify(state.myApps));
  updateAppsDot();
}
function updateAppsDot() {
  $('#nav a[data-tab="apps"]')?.classList.toggle('dot', Boolean(state.catalog?.projects.some(hasUpdate)));
}

// ---------- routing ----------
function parseRoute() {
  let h; try { h = decodeURIComponent(location.hash.replace(/^#\/?/, '')); } catch { h = ''; }
  if (h.startsWith('p/')) return { name: 'detail', id: h.slice(2) };
  if (h.startsWith('esplora')) return { name: 'explore', cat: new URLSearchParams(h.split('?')[1] || '').get('cat') };
  if (h === 'gist') return { name: 'gist' };
  if (h === 'info') return { name: 'info' };
  if (h === 'app') return { name: 'apps' };
  return { name: 'home' };
}

const SORTS = ['Aggiornati', 'A-Z', 'Stelle'];
function results() {
  const q = state.query.trim().toLowerCase();
  let list = state.catalog.projects
    .filter((p) => !state.category || p.category === state.category)
    .filter((p) => !state.platform || p.platforms.includes(state.platform))
    .filter((p) => !q || [p.name, p.description, p.id, p.language || '', ...p.topics].some((s) => s.toLowerCase().includes(q)));
  if (state.sort === 0) list = list.sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''));
  if (state.sort === 1) list = list.sort((a, b) => a.name.localeCompare(b.name, 'it'));
  if (state.sort === 2) list = list.sort((a, b) => b.stars - a.stars);
  return list;
}
const KW = /\b(echo|set|if|else|goto|call|exit|for|do|in|not|exist|pause|rem|setlocal|endlocal|start|choice|errorlevel|cls|title)\b/gi;
function highlight(line) {
  const t = line.trimStart();
  if (t.startsWith('::') || /^rem /i.test(t)) return `<span class="cm">${esc(line)}</span>`;
  if (t.startsWith(':')) return `<span class="lb">${esc(line)}</span>`;
  const tokens = [];
  for (const m of line.matchAll(/%[^%\s]+%|!\w+!|"[^"]*"/g)) tokens.push(m);
  for (const m of line.matchAll(KW)) tokens.push(m);
  tokens.sort((a, b) => a.index - b.index);
  let out = '', last = 0;
  for (const m of tokens) {
    if (m.index < last) continue;
    out += esc(line.slice(last, m.index));
    const cls = /^[%!]/.test(m[0]) ? 'var' : m[0].startsWith('"') ? 'str' : 'kw';
    out += `<span class="${cls}">${esc(m[0])}</span>`;
    last = m.index + m[0].length;
  }
  return out + esc(line.slice(last));
}
function gist() {
  return `<div class="page-head" style="padding-bottom:10px"><h1 class="display-s">Gist</h1><p class="body-m muted">Script e piccoli strumenti condivisi su GitHub Gist</p></div>
  ${state.catalog.gists.map((g, k) => {
    const f = g.files[0];
    const lines = f.preview.split('\n');
    const open = state.expanded.has(g.id);
    return `<article class="card gist reveal" style="--i:${k}" data-id="${g.id}">
      <div class="head"><span class="ic">${svg('file')}</span><div style="flex:1;min-width:0"><div class="fname">${esc(f.name)}</div>
        <p class="body-m muted" style="margin-top:4px">${esc(g.description)}</p>
        <div class="pills">${f.language ? `<span class="pill">${esc(f.language)}</span>` : ''}<span class="pill" style="--c:var(--muted)">${size(f.size)}</span><span class="pill" style="--c:var(--muted)">${relativeDate(g.updatedAt)}</span></div></div></div>
      <div class="code"><pre>${(open ? lines : lines.slice(0, 6)).map((l, n) => `<span class="ln">${String(n + 1).padStart(3)}  </span>${highlight(l)}`).join('\n')}</pre></div>
      <div class="actions"><button class="g-btn press" data-copy="${esc(f.rawUrl)}" data-name="${esc(f.name)}">${svg('copy')}Copia</button>
        <a class="g-btn press" href="${esc(g.url)}" target="_blank" rel="noopener">${svg('open')}GitHub</a><span class="sp"></span>
        ${lines.length > 6 ? `<button class="more ${open ? 'open' : ''}" data-toggle="${g.id}">${open ? 'Riduci' : 'Mostra tutto'}${svg('expand')}</button>` : ''}</div></article>`;
  }).join('')}`;
}
function wireGist() { /* il click è delegato una sola volta in start() */ }
async function onGistClick(e) {
  if (state.tab !== 'gist') return;
  const copy = e.target.closest('[data-copy]');
  const toggle = e.target.closest('[data-toggle]');
  if (copy) {
    try {
      const response = await fetch(copy.dataset.copy); if (!response.ok) throw Error(); const text = await response.text();
      await navigator.clipboard.writeText(text);
      toast(`${copy.dataset.name} copiato negli appunti`);
    } catch { toast('Copia non riuscita: sei offline?'); }
  }
  if (toggle) {
    const id = toggle.dataset.toggle;
    state.expanded.has(id) ? state.expanded.delete(id) : state.expanded.add(id);
    const card = toggle.closest('.gist');
    const code = $('.code', card);
    const from = code.offsetHeight;
    const g = state.catalog.gists.find((x) => x.id === id);
    const lines = g.files[0].preview.split('\n');
    const open = state.expanded.has(id);
    $('pre', code).innerHTML = (open ? lines : lines.slice(0, 6)).map((l, n) => `<span class="ln">${String(n + 1).padStart(3)}  </span>${highlight(l)}`).join('\n');
    const to = code.scrollHeight;
    code.style.maxHeight = `${from}px`;
    requestAnimationFrame(() => { code.style.maxHeight = `${to}px`; });
    setTimeout(() => { code.style.maxHeight = ''; }, 520);
    toggle.classList.toggle('open', open);
    toggle.firstChild.textContent = open ? 'Riduci' : 'Mostra tutto';
  }
}

// ---------- File da scaricare per il sistema di chi visita ----------
const OS = (() => {
  const ua = navigator.userAgent;
  if (/android/i.test(ua)) return 'android';
  // iPad si presenta come Mac: con il touch non è un computer.
  if (/iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1)) return 'ios';
  if (/windows/i.test(ua)) return 'windows';
  if (/macintosh|mac os x/i.test(ua)) return 'macos';
  if (/linux|cros/i.test(ua)) return 'linux';
  return null;
})();
// In ordine di preferenza: l'installer prima dello zip.
// shortcut: su macOS non si distingue Apple Silicon da Intel dal browser, vince il primo file Mac della release.
const OS_ASSETS = {
  android: [/\.apk$/],
  windows: [/setup.*\.exe$|\.msi$/, /\.exe$/, /(win|windows|pc)[^/]*\.zip$/],
  macos: [/\.dmg$|\.pkg$/, /(mac|osx|darwin)[^/]*\.zip$/],
  linux: [/\.appimage$/, /\.deb$|\.rpm$/, /linux[^/]*\.(zip|tar\.gz)$/],
};
const OS_LABEL = { android: 'Scarica APK', windows: 'Scarica per Windows', macos: 'Scarica per macOS', linux: 'Scarica per Linux' };
function pickAsset(assets = []) {
  const find = (os) => {
    for (const re of OS_ASSETS[os]) {
      const a = assets.find((x) => re.test(x.name.toLowerCase()));
      if (a) return { asset: a, label: OS_LABEL[os] };
    }
    return null;
  };
  // Nessun file per questo sistema: il primo degli altri, APK in testa, con la sua etichetta.
  const a = (OS_ASSETS[OS] && find(OS)) || Object.keys(OS_ASSETS).map(find).find(Boolean);
  return a || (assets[0] ? { asset: assets[0], label: 'Scarica' } : null);
}

function cleanNotes(md) {
  return md.replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/^#+\s*/gm, '').replace(/\*\*|__|`/g, '').replace(/\n{3,}/g, '\n\n').trim();
}
const LINK_ICON = { web: 'web', github: 'code', release: 'release', releases: 'release', issues: 'bug' };
async function refreshRelease(p) {
  if (checked.has(p.id)) return;
  checked.add(p.id);
  try {
    const r = await fetch(`https://api.github.com/repos/${p.repoUrl.replace('https://github.com/', '')}/releases/latest`, { cache: 'no-store' });
    if (!r.ok) return;
    const j = await r.json();
    if (j.tag_name === p.release?.tag) return;
    p.release = {
      tag: j.tag_name, name: j.name || j.tag_name, date: j.published_at, url: j.html_url, notes: (j.body || '').slice(0, 1500),
      assets: j.assets.filter((a) => !/\.(json|txt|sha256|sig|asc)$/i.test(a.name))
        .map((a) => ({ name: a.name, url: a.browser_download_url, size: a.size, downloads: a.download_count })),
    };
    const route = parseRoute();
    if (route.name === 'detail' && route.id === p.id) render(route, null, scrollY);
  } catch { /* offline o limite API: resta il catalogo */ }
}
// ---------- toast ----------
let toastTimer;
function toast(text) {
  const t = $('#toast');
  t.textContent = text;
  t.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('on'), 2800);
}

const checked = new Set();
const family = 'ecosistema-d';
const link = p => `#/p/${encodeURIComponent(p.id)}`;
const categoryLink = cat => `#/esplora?cat=${encodeURIComponent(cat)}`;
const external = (url, label, cls = 'btn ghost') =>
  `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener">${label}</a>`;
const btn = (label, href, glyph = 'arrow') => `<a class="btn" href="${href}">${esc(label)}${svg(glyph)}</a>`;
const heading = (title, sub = '') => `<div class="page-head"><h1>${esc(title)}</h1><p>${esc(sub)}</p></div>`;
const section = (title, count, more = '') => `<div class="section-head"><h2>${esc(title)} ${count ? `<small>${count}</small>` : ''}</h2>${more}</div>`;
const platforms = p => p.platforms.map(os => PLATFORM[os]?.[0] || os).join(' · ');
const getFile = (p, file, label) => `<a data-get="${esc(p.id)}" class="btn" href="${esc(file.url)}">${svg('download')}${esc(label)}</a>`;

function cards(projects) {
  return `<div class="grid">${projects.map(p => `<a class="project" href="${link(p)}">
    ${icon(p, 64, 'grid')}
    <div><h3>${esc(p.name)}</h3><span class="meta">${esc(platforms(p))}${p.release ? ' · ' + esc(p.release.tag) : ''}</span></div>
    ${svg('arrow', 'go')}<p>${esc(p.description)}</p>
  </a>`).join('')}</div>`;
}
function home() {
  const c = state.catalog;
  const list = c.projects.filter(p => p.category === family).sort((a,b) => a.name.localeCompare(b.name, 'it'));
  const other = c.projects.filter(p => p.category !== family);
  const orbit = ['d-note','d-gallery','d-music','d-news','kanso','hommaterial'].map(id => list.find(p => p.id === id)).filter(Boolean);
  return `<section class="hero">
    <div class="intro"><span class="eyebrow"><i></i> DUEFFE · ${list.length} APP</span>
      <h1>Ecosistema <em>D</em></h1>
      <p>Ascolta un libro, prendi appunti o gestisci la casa. Scopri le app della famiglia D e scaricale da GitHub.</p>
      <div class="actions">${btn('Esplora le app D', categoryLink(family))}
      <a id="home-apk" class="textlink" href="${esc(state.latest?.apk || 'https://github.com/'+REPO+'/releases/latest')}">${svg('download')} Dueffe Home per Android</a></div>
    </div>
    <div class="art" aria-hidden="true"><div class="orbit"><b><img src="assets/ff-mark.png" alt=""></b>
      ${orbit.map((p,i) => `<div style="--i:${i}">${icon(p, 66, 'orbit')}</div>`).join('')}</div></div>
  </section>
  ${section('Le app D', list.length, '<a href="#/esplora?cat=ecosistema-d" class="textlink">Filtra e ordina '+svg('sort')+'</a>')}
  ${cards(list)}
  ${section('Altri progetti',other.length,`<a href="#/esplora" class="textlink">Tutto il catalogo ${svg('arrow')}</a>`)}
  <div class="categories">${c.categories.filter(k=>k.id!==family).map(k=>`<a class="category" href="${categoryLink(k.id)}">${svg(CAT_ICON[k.id] || 'widgets')} ${esc(k.title)} <small>${other.filter(p=>p.category===k.id).length}</small></a>`).join('')}</div>
  ${cards(other.slice().sort((a,b)=>b.updatedAt.localeCompare(a.updatedAt)).slice(0,6))}`;
}

function explore() {
  const options = (values, chosen) => values.map(([v,t]) => `<option value="${esc(v)}" ${v===chosen?'selected':''}>${esc(t)}</option>`).join('');
  return `${heading('Catalogo', 'Cerca un’app, un gioco o uno strumento.')}
    <div class="filters">
      <label class="search">${svg('search')}<input id="query" type="search" placeholder="Cerca nel catalogo" aria-label="Cerca nel catalogo" value="${esc(state.query)}"></label>
      <select id="category" aria-label="Categoria">${options([['','Tutte le categorie'],...state.catalog.categories.map(c=>[c.id,c.title])],state.category)}</select>
      <select id="platform" aria-label="Piattaforma">${options([['','Tutte le piattaforme'],...Object.entries(PLATFORM).map(([v,t])=>[v,t[0]])],state.platform)}</select>
      <select id="sort" aria-label="Ordina per">${options(SORTS.map((t,i)=>[i,t]),state.sort)}</select>
    </div>
    <div class="section-head"><span id="count" role="status"></span><button class="textlink" id="clear">Azzera filtri</button></div>
    <div id="results"></div>`;
}

function filterResults(sync) {
  state.query = $('#query').value;
  state.category = $('#category').value;
  state.platform = $('#platform').value;
  state.sort = Number($('#sort').value);
  const list = results();
  $('#count').textContent = list.length === 1 ? '1 risultato' : `${list.length} risultati`;
  $('#results').innerHTML = list.length ? cards(list) : '<div class="panel">Nessun risultato. Cambia la ricerca o azzera i filtri.</div>';
  if (sync) {
    const params = new URLSearchParams();
    for (const [k,v] of Object.entries({cat:state.category, q:state.query, os:state.platform, sort:state.sort})) if (v) params.set(k,v);
    state.route = '#/esplora' + (params.size ? '?' + params : '');
    history.replaceState(history.state,'',state.route);
  }
}

function apps() {
  const saved = myAppList().sort((a,b)=> Number(hasUpdate(b))-Number(hasUpdate(a)));
  return `${heading('Le tue app','Qui trovi i download avviati e le app web aperte da questo browser.')}
    <div class="actions"><button id="refresh" class="btn ghost">${svg('refresh')} Controlla aggiornamenti</button>${btn('Cerca app','#/esplora')}</div>
    ${saved.length ? `<div class="saved">${saved.map(p=>{
      const pick = pickAsset(p.release?.assets);
      return `<div class="panel row">
        <a href="${link(p)}">${icon(p,52,'saved')}<div><h3>${esc(p.name)}</h3>
        <span class="meta">${hasUpdate(p)?'Disponibile '+esc(p.release.tag):esc(state.myApps[p.id])}</span></div></a>
        ${pick && hasUpdate(p)? getFile(p,pick.asset,'Aggiorna'):''}
        <button data-remove="${esc(p.id)}" title="Rimuovi dalla lista" aria-label="Rimuovi ${esc(p.name)} dalla lista">${svg('close')}</button>
      </div>`;
    }).join('')}</div>`:'<p class="panel">Non hai ancora scaricato app da questo browser.</p>'}`;
}

function detail(p) {
  const files = p.release?.assets || [];
  const pick = pickAsset(files);
  const others = state.catalog.projects.filter(q=>q.category===p.category && q.id!==p.id).slice(0,3);
  const facts = [['Versione',p.release?.tag],['Piattaforme',platforms(p)],['Aggiornamento',fullDate(p.release?.date || p.updatedAt)],['Linguaggio',p.language],['Licenza',p.license],['Stelle GitHub',String(p.stars)]];
  return `<div class="breadcrumbs"><button id="back" class="textlink">${svg('back')} Indietro</button>
    <a href="${categoryLink(p.category)}">${esc(CAT_LABEL[p.category])}</a><button id="share" class="textlink">${svg('share')} Condividi</button></div>
    <div class="detail">
      <aside class="panel">${icon(p,100,'detail')}<h1>${esc(p.name)}</h1><p>${esc(p.description)}</p>
        ${pick ? getFile(p,pick.asset,pick.label) : ''}
        ${p.webUrl ? `<a class="btn ${pick?'ghost':''}" data-get="${esc(p.id)}" href="${esc(p.webUrl)}" target="_blank" rel="noopener">${svg('web')}Apri sul web</a>`:''}
        ${external(p.repoUrl,svg('code')+' GitHub')}
        <dl>${facts.filter(([,v])=>v).map(([k,v])=>`<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
      </aside>
      <article>
        ${p.screenshots.length ? `<h2>Schermate</h2><div class="shots">${p.screenshots.map((url,i)=>`<button data-shot="${i}" aria-label="Ingrandisci schermata ${i+1}"><img src="${esc(url)}" loading="lazy" alt=""></button>`).join('')}</div>`:''}
        ${p.video ? external(p.video,svg('play')+'Guarda il video'):''}
        ${p.about ? `<h2>Il progetto</h2><p class="pre">${esc(cleanNotes(p.about))}</p>`:''}
        ${p.features.length ? `<h2>Funzioni</h2><ul>${p.features.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`:''}
        ${p.release ? `<h2>Novità · ${esc(p.release.tag)}</h2><p class="pre">${esc(cleanNotes(p.release.notes||''))}</p>
          ${files.map(a=>`<a data-get="${esc(p.id)}" class="asset" href="${esc(a.url)}">${svg('download')}<span>${esc(a.name)}</span><small>${size(a.size)} · ${a.downloads} download</small></a>`).join('')}`:''}
        <h2>Link utili</h2><div class="actions">${p.links.map(l=>external(l.url,svg(LINK_ICON[l.type]||'open')+esc(l.label))).join('')}</div>
        <div class="pills">${p.topics.map(t=>`<a href="#/esplora?q=${encodeURIComponent(t)}">#${esc(t)}</a>`).join('')}</div>
      </article>
    </div>${others.length ? section('Nella stessa categoria')+cards(others):''}`;
}


function info() {
  const c = state.catalog;
  const apk = state.latest?.apk;
  const theme = store('theme') || 'auto';
  return `${heading('Dueffe Home', 'Versione web '+(state.version || ''))}
    <div class="info">
      <section class="panel"><h2>Aspetto</h2><p>Il tema automatico segue il dispositivo.</p>
        <div class="actions">${[['auto','Automatico'],['light','Chiaro'],['dark','Scuro']].map(([key,title])=>`<button data-theme-choice="${key}" aria-pressed="${theme===key}" class="btn ${theme===key?'':'ghost'}">${title}</button>`).join('')}</div>
      </section>
      <section class="panel"><h2>App per Android</h2><p>Installa e aggiorna le app direttamente da Dueffe Home.</p>
        ${btn(apk?'Scarica APK '+state.latest.version:'Apri le release',apk || `https://github.com/${REPO}/releases/latest`, 'download')}</section>
      <section class="panel"><h2>Catalogo</h2><p>Aggiornato ${relativeDate(c.generatedAt)}</p>
        <button id="refresh" class="btn ghost">${svg('refresh')} Aggiorna</button></section>
      <section class="panel"><h2>Contenuti nascosti</h2>
        ${state.unlocked ? '<button id="lock" class="btn ghost">Nascondi di nuovo</button>' :
        `<form id="pin-form" class="actions"><input id="pin" type="password" inputmode="numeric" autocomplete="off" maxlength="12" placeholder="PIN" aria-label="PIN" required>
        <button class="btn" type="submit">${svg('unlock')}Sblocca</button></form>`}
      </section>
      <section class="panel"><h2>${esc(c.owner.name)}</h2><div class="actions">${external(c.owner.url,'Profilo GitHub')}${external('https://github.com/'+REPO,'Codice sorgente')}</div></section>
      <section class="panel"><h2>Tastiera</h2><p><kbd>/</kbd> Cerca nel catalogo</p><p><kbd>←</kbd> <kbd>→</kbd> Sfoglia le schermate</p><p><kbd>Esc</kbd> Chiudi il visore o torna all’elenco</p></section>
    </div>`;
}

const dialog = $('#viewer');
let shots = [], index = 0;
function slide(n) {
  index = (n+shots.length)%shots.length;
  const img = $('img',dialog);
  img.classList.remove('zoom');
  img.src = shots[index];
  img.alt = 'Schermata '+(index+1);
  $('output',dialog).textContent = `${index+1} / ${shots.length}`;
}
function viewShots(urls,start) {
  shots = urls;
  dialog.innerHTML = `<button aria-label="Chiudi" data-close>${svg('close')}</button>
    <button aria-label="Precedente" data-prev>${svg('left')}</button>
    <div class="stage"><img alt=""></div>
    <button aria-label="Successiva" data-next>${svg('right')}</button><output></output>`;
  slide(start);
  dialog.showModal();
  $('[data-close]').onclick = () => dialog.close();
  $('[data-prev]').onclick = () => slide(index-1);
  $('[data-next]').onclick = () => slide(index+1);
  $('img',dialog).onclick = e => e.target.classList.toggle('zoom');
  let startPoint;
  dialog.ontouchstart = e => startPoint = e.touches.length===1 ? e.touches[0] : null;
  dialog.ontouchend = e => {
    if (!startPoint || $('.zoom', dialog)) return;
    const dx=e.changedTouches[0].clientX-startPoint.clientX, dy=e.changedTouches[0].clientY-startPoint.clientY;
    if (Math.abs(dx)>60 && Math.abs(dx)>Math.abs(dy)) slide(index-Math.sign(dx));
    else if(dy>110) dialog.close();
  };
}

function updateThemeButton() {
  const light = document.documentElement.dataset.theme === 'light';
  $('#theme').title = light ? 'Attiva tema scuro' : 'Attiva tema chiaro';
  $('#theme').setAttribute('aria-label',$('#theme').title);
  $('#theme').innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${light?'<path d="M20.5 15.1A9 9 0 0 1 8.9 3.5a9 9 0 1 0 11.6 11.6Z"/>':'<circle cx="12" cy="12" r="5"/><path stroke="currentColor" stroke-width="2" d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>'}</svg>`;
}
function setTheme(value) {
  store('theme',value==='auto'?null:value);
  applyTheme();
  if (state.tab==='info') { render(); $(`[data-theme-choice="${value}"]`)?.focus({preventScroll:true}); }
}
function find() {
  if (state.tab === 'explore') {
    $('#query').select();
    $('#query').focus();
  } else {
    state.focusSearch=true;
    location.hash='#/esplora';
  }
}
function back() {
  if (history.state?.internal) history.back();
  else location.hash='#/';
}

function render(route = parseRoute(), prev = null, top = scrollY) {
  const c = state.catalog;
  const view = $('#view');
  if (!c) {
    view.innerHTML = '<div class="panel">Catalogo non disponibile. <button id="refresh">Riprova</button></div>';
    return;
  }
  state.tab=route.name;
  state.route=location.hash || '#/';
  state.project=c.projects.find(p=>p.id===route.id);
  const p=state.project;
  if (route.name==='explore') {
    const params=new URLSearchParams(location.hash.split('?')[1]||'');
    state.category=params.get('cat');
    state.query=params.get('q')||'';
    state.sort=Number(params.get('sort'))||0;
    state.platform=params.get('os');
  }
  const pages = {home, explore, apps, info, gist, detail:()=>p?detail(p):heading('Progetto non disponibile')+btn('Catalogo','#/esplora')};
  view.innerHTML=pages[route.name]();
  document.title=($('h1',view)?.textContent || 'Catalogo')+' · Dueffe Home';
  for(const a of $$('#nav a, #about')) {
    if((a.dataset.tab||'info')===route.name) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  }
  if(route.name==='explore') {
    filterResults(false);
    $('#query').oninput=()=>filterResults(true);
    for(const element of $$('.filters select')) element.onchange=()=>filterResults(true);
    $('#clear').onclick=()=>{history.replaceState(history.state,'','#/esplora');render();$('#query').focus();};
  }
  if(route.name==='detail' && p) refreshRelease(p);
  if(prev!==null) {
    view.focus({preventScroll:true});
    const old = state.returnFocus?.[state.route];
    if(old) $$('a',view).find(a=>a.getAttribute('href')===old)?.focus({preventScroll:true});
  }
  if (state.focusSearch && $('#query')) { $('#query').focus({preventScroll:true}); state.focusSearch=false; }
  window.scrollTo({top,behavior:'instant'});
}

function onRoute(event) {
  if(dialog.open) dialog.close();
  const previous = state.route;
  if(previous) state.scroll[previous]=scrollY;
  const route=location.hash||'#/';
  if (event && !history.state && previous) history.replaceState({internal:true},'');
  render(parseRoute(), previous||'', state.scroll[route]||0);
}
$('#view').addEventListener('click',async e=>{
  const button=e.target.closest('button,a');
  if(!button) return;
  const d=button.dataset;
  if(button.getAttribute('href')?.startsWith('#/p/')) {
    state.returnFocus ||= {};
    state.returnFocus[state.route]=button.getAttribute('href');
  }
  if(d.get) {
    const p=state.catalog.projects.find(p=>p.id===d.get);
    if(p) remember(p,button.href===p.webUrl?'web':p.release?.tag||'web');
    if(state.tab==='apps') setTimeout(()=>render(),350);
  }
  if(d.remove) {
    delete state.myApps[d.remove]; store('myApps',JSON.stringify(state.myApps));updateAppsDot();render();
    toast('Rimossa dalla lista di questo browser');
  }
  if(d.themeChoice) setTheme(d.themeChoice);
  if(d.shot!==undefined) viewShots(state.project.screenshots,Number(d.shot));
  if(button.id==='back') back();
  if(button.id==='lock') {lock();render();}
  if(button.id==='share') {
    try {
      if(navigator.share) await navigator.share({title:state.project.name,url:location.href});
      else {await navigator.clipboard.writeText(location.href);toast('Link copiato');}
    } catch (error) {if(error.name!=='AbortError')toast('Copia il link dalla barra degli indirizzi');}
  }
  if(button.id==='refresh') {
    button.disabled=true;
    const c=await loadCatalog();
    if(c){setCatalog(c);render();toast('Catalogo aggiornato');}
    else {button.disabled=false;toast('Verifica la connessione');}
  }
});
$('#view').addEventListener('submit',async e=>{
  if(e.target.id!=='pin-form')return;
  e.preventDefault();
  const input=$('#pin');
  if(await unlock(input.value)){render();toast('Contenuti sbloccati');}
  else {input.value='';input.focus();toast('PIN non corretto');}
});
$('#view').addEventListener('click',onGistClick);
$('#find').innerHTML=svg('search')+'<kbd>/</kbd>';
$('#find').onclick=find;
$('#about').innerHTML=svg('info');
$('#theme').onclick=()=>setTheme(document.documentElement.dataset.theme==='light'?'dark':'light');
$('.skip').onclick=e=>{e.preventDefault();$('#view').focus();};
addEventListener('themechange',updateThemeButton);
updateThemeButton();
addEventListener('keydown',e=>{
  if(dialog.open) {
    if(e.key==='ArrowRight') slide(index+1);
    if(e.key==='ArrowLeft') slide(index-1);
    return;
  }
  if(e.target.matches('input,select,textarea')) {
    if(e.key==='Escape') e.target.blur();
    return;
  }
  if(e.key==='/' || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase()==='k')) {e.preventDefault();find();}
  if(e.key==='Escape' && state.tab==='detail') back();
});
history.scrollRestoration='manual';
addEventListener('hashchange',onRoute);
loadVersion();
loadCatalog().then(c=>{setCatalog(c);onRoute();loadLatest();});
