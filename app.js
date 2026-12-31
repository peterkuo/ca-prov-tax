'use strict';

const el = id => document.getElementById(id);
const langStorageKey = 'ca-prov-tax.language';
const stateStorageKey = 'ca-prov-tax.state';
const SCHEMA_VERSION = 1;

const DEFAULT_STATE = Object.freeze({
  schemaVersion: SCHEMA_VERSION,
  salary: 130000,
  province: 'ON',
  frequency: 26,
  rrspPct: 0,
  startMonth: 1,
  viewMode: 'initial'
});

const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const toastUndo = el('toastUndo');
let toastTimer = 0;
let activeUndoFn = null;

function hideToast() {
  clearTimeout(toastTimer);
  activeUndoFn = null;
  if (!toast) return;
  toast.classList.remove('show', 'has-undo');
  if (toastUndo) toastUndo.hidden = true;
  if (typeof toast.hidePopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
  }
}

function showToast(message, options = {}) {
  if (!toast || !toastText) return;
  clearTimeout(toastTimer);
  const durationMs = options.durationMs ?? (options.undoFn ? 4200 : 1800);
  activeUndoFn = typeof options.undoFn === 'function' ? options.undoFn : null;
  toastText.textContent = String(message ?? '');
  if (toastUndo) {
    toastUndo.hidden = !activeUndoFn;
  }
  toast.classList.toggle('has-undo', Boolean(activeUndoFn));
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(hideToast, durationMs);
}

if (toastUndo) {
  toastUndo.onclick = () => {
    const fn = activeUndoFn;
    hideToast();
    if (fn) fn();
  };
}

// Global error escape hatch
function showFatalBanner() {
  const banner = el('errorBanner');
  if (banner) banner.hidden = false;
}
window.addEventListener('error', showFatalBanner);
window.addEventListener('unhandledrejection', showFatalBanner);
if (el('errorRecover')) {
  el('errorRecover').onclick = () => {
    try { localStorage.removeItem(stateStorageKey); } catch {}
    state = sanitizeState(DEFAULT_STATE);
    syncInputsFromState();
    renderResults();
    const banner = el('errorBanner');
    if (banner) banner.hidden = true;
  };
}

// Language setup
let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(langStorageKey)); } catch {}
if (el('releaseBadge')) el('releaseBadge').textContent = RELEASE + ' · Beta';
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function formatStr(tpl, vars) {
  let out = String(tpl ?? '');
  for (const [k, v] of Object.entries(vars || {})) {
    out = out.replaceAll('{' + k + '}', String(v));
  }
  return out;
}

function renderBoldText(container, text) {
  if (!container) return;
  container.textContent = '';
  const parts = String(text ?? '').split(/(\*\*[^*]+\*\*)/g);
  for (const part of parts) {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      const strong = document.createElement('strong');
      strong.textContent = part.slice(2, -2);
      container.appendChild(strong);
    } else if (part) {
      container.appendChild(document.createTextNode(part));
    }
  }
}

// State load / sanitize / hash parsing
function sanitizeState(raw) {
  const s = raw && typeof raw === 'object' ? raw : {};
  const salaryNum = Number(s.salary);
  const salary = Number.isFinite(salaryNum) ? Math.max(0, Math.min(5000000, Math.round(salaryNum))) : DEFAULT_STATE.salary;
  const province = Object.hasOwn(CanadaTax.PROVINCES_2026, s.province) ? s.province : DEFAULT_STATE.province;
  const freqNum = Number(s.frequency);
  const frequency = CanadaTax.FREQUENCIES.includes(freqNum) ? freqNum : DEFAULT_STATE.frequency;
  const rrspNum = Number(s.rrspPct);
  const rrspPct = Number.isFinite(rrspNum) ? Math.max(0, Math.min(30, Math.round(rrspNum * 2) / 2)) : DEFAULT_STATE.rrspPct;
  const startNum = Math.trunc(Number(s.startMonth));
  const startMonth = Number.isFinite(startNum) && startNum >= 1 && startNum <= 12 ? startNum : DEFAULT_STATE.startMonth;
  const viewMode = ['initial', 'afterEi', 'postMax', 'annual'].includes(s.viewMode) ? s.viewMode : DEFAULT_STATE.viewMode;
  return { schemaVersion: SCHEMA_VERSION, salary, province, frequency, rrspPct, startMonth, viewMode };
}

function parseHashState() {
  const rawHash = location.hash ? location.hash.slice(1) : '';
  if (!rawHash) return null;
  const params = new URLSearchParams(rawHash);
  if (!params.has('salary') && !params.has('prov') && !params.has('freq')) return null;
  return sanitizeState({
    salary: params.has('salary') ? params.get('salary') : DEFAULT_STATE.salary,
    province: params.get('prov') || DEFAULT_STATE.province,
    frequency: params.has('freq') ? params.get('freq') : DEFAULT_STATE.frequency,
    rrspPct: params.has('rrsp') ? params.get('rrsp') : DEFAULT_STATE.rrspPct,
    startMonth: params.has('start') ? params.get('start') : DEFAULT_STATE.startMonth,
    viewMode: DEFAULT_STATE.viewMode
  });
}

function loadState() {
  const fromHash = parseHashState();
  if (fromHash) return fromHash;
  try {
    const saved = localStorage.getItem(stateStorageKey);
    if (saved) return sanitizeState(JSON.parse(saved));
  } catch {}
  return sanitizeState(DEFAULT_STATE);
}

let state = loadState();
let lastResult = null;

function saveState() {
  try {
    localStorage.setItem(stateStorageKey, JSON.stringify(state));
  } catch {}
}

function buildShareUrl() {
  const base = location.protocol === 'file:'
    ? 'https://peterkuo.github.io/ca-prov-tax/'
    : location.origin + location.pathname;
  const params = new URLSearchParams({
    salary: String(state.salary),
    prov: state.province,
    freq: String(state.frequency)
  });
  if (state.rrspPct > 0) params.set('rrsp', String(state.rrspPct));
  if (state.startMonth > 1) params.set('start', String(state.startMonth));
  const langParam = currentLang() === 'fr' ? '?lang=fr' : '';
  return base + langParam + '#' + params.toString();
}

function formatMoney(val, lang, decimals = 2) {
  const locale = lang === 'fr' ? 'fr-CA' : 'en-CA';
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'CAD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  }).format(Number(val) || 0);
}

function populateSelects(lang) {
  const t = messages[lang];
  const provSel = el('province');
  const prevProv = state.province;
  provSel.textContent = '';
  for (const prov of Object.values(CanadaTax.PROVINCES_2026)) {
    const label = (lang === 'fr' ? prov.nameFr : prov.nameEn) + ' (' + prov.code + ')';
    provSel.add(new Option(label, prov.code));
  }
  provSel.value = prevProv;

  const startSel = el('startMonth');
  const prevStart = String(state.startMonth);
  startSel.textContent = '';
  t.monthsFull.forEach((mName, idx) => {
    startSel.add(new Option(mName, String(idx + 1)));
  });
  startSel.value = prevStart;
}

function syncInputsFromState() {
  el('salary').value = String(state.salary);
  el('province').value = state.province;
  el('frequency').value = String(state.frequency);
  el('rrspPct').value = String(state.rrspPct);
  el('startMonth').value = String(state.startMonth);

  for (const btn of el('salaryPresets').querySelectorAll('button[data-salary]')) {
    btn.setAttribute('aria-pressed', String(Number(btn.dataset.salary) === state.salary));
  }
  for (const btn of el('viewModeGroup').querySelectorAll('button[data-view]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.view === state.viewMode));
  }
}

function createMaxTile(title, whenText, metaText, isMaxed) {
  const tile = document.createElement('div');
  tile.className = 'max-tile' + (isMaxed ? ' is-maxed' : '');
  const h = document.createElement('span');
  h.className = 'max-tile-title';
  h.textContent = title;
  const w = document.createElement('strong');
  w.className = 'max-tile-when';
  w.textContent = whenText;
  const m = document.createElement('span');
  m.className = 'max-tile-meta';
  m.textContent = metaText;
  tile.append(h, w, m);
  return tile;
}

function renderResults() {
  const lang = currentLang();
  const t = messages[lang];
  const res = CanadaTax.calculatePaycheckSchedule(state);
  lastResult = res;

  // Hero numbers
  el('netInitial').textContent = formatMoney(res.snapshots.initial.net, lang);
  el('netInitialSub').textContent = formatMoney(res.snapshots.initial.gross, lang) + ' gross ' + t.perPayUnit;
  if (lang === 'fr') {
    el('netInitialSub').textContent = formatMoney(res.snapshots.initial.gross, lang) + ' brut ' + t.perPayUnit;
  }

  const postBlock = el('postMaxBlock');
  const steadyNote = el('steadyNote');
  if (res.snapshots.hasPostMaxBoost) {
    postBlock.hidden = false;
    steadyNote.hidden = true;
    el('netPostMax').textContent = formatMoney(res.snapshots.postMax.net, lang);
    el('maxBoostBadge').textContent = formatStr(t.boostBadge, {
      amount: formatMoney(res.snapshots.boostPerPay, lang)
    });
  } else {
    postBlock.hidden = false;
    el('netPostMax').textContent = formatMoney(res.snapshots.initial.net, lang);
    el('maxBoostBadge').textContent = '—';
    steadyNote.hidden = res.input.salary === 0;
  }

  el('annualNet').textContent = formatMoney(res.snapshots.annual.net, lang, 0);
  el('effectiveRate').textContent = res.snapshots.annual.effectiveRate.toFixed(1) + '%';

  // Max-out cards
  const grid = el('maxoutGrid');
  grid.textContent = '';

  const formatEvent = ev => ev
    ? formatStr(t.maxedIn, { month: t.monthsFull[ev.month - 1], pay: ev.activeSeq })
    : t.notMaxed;

  const eiTileWhen = formatEvent(res.events.ei);
  const eiTileMeta = formatStr(t.capLabel, { cap: formatMoney(res.caps.eiMax, lang) }) +
    (res.events.ei ? ' · ' + formatStr(t.savingLabel, { amount: formatMoney(res.snapshots.initial.ei, lang) }) : '');
  grid.appendChild(createMaxTile(t.eiTitle, eiTileWhen, eiTileMeta, Boolean(res.events.ei)));

  const cpp1Title = res.isQC ? t.qpp1Title : t.cpp1Title;
  const cpp1TileWhen = formatEvent(res.events.cpp1);
  const cpp1TileMeta = formatStr(t.capLabel, { cap: formatMoney(res.caps.cpp1Max, lang) }) +
    (res.events.cpp1 ? ' · ' + formatStr(t.savingLabel, { amount: formatMoney(res.snapshots.initial.cpp1, lang) }) : '');
  grid.appendChild(createMaxTile(cpp1Title, cpp1TileWhen, cpp1TileMeta, Boolean(res.events.cpp1)));

  const cpp2Title = res.isQC ? t.qpp2Title : t.cpp2Title;
  let cpp2When = t.notTriggered;
  if (res.events.cpp2) {
    cpp2When = formatEvent(res.events.cpp2);
  } else if (res.events.cpp2Start) {
    cpp2When = formatStr(t.startsIn, { month: t.monthsFull[res.events.cpp2Start.month - 1], pay: res.events.cpp2Start.activeSeq });
  }
  const cpp2Meta = formatStr(t.capLabel, { cap: formatMoney(res.caps.cpp2Max, lang) });
  grid.appendChild(createMaxTile(cpp2Title, cpp2When, cpp2Meta, Boolean(res.events.cpp2)));

  if (res.isQC) {
    const qpipWhen = formatEvent(res.events.qpip);
    const qpipMeta = formatStr(t.capLabel, { cap: formatMoney(res.caps.qpipMax, lang) });
    grid.appendChild(createMaxTile(t.qpipTitle, qpipWhen, qpipMeta, Boolean(res.events.qpip)));
  }

  // Breakdown list
  const snap = state.viewMode === 'annual' ? res.snapshots.annual
    : state.viewMode === 'afterEi' ? res.snapshots.afterEi
    : state.viewMode === 'postMax' ? res.snapshots.postMax
    : res.snapshots.initial;

  const bd = el('breakdownList');
  bd.textContent = '';
  const rows = [
    [t.rowGross, formatMoney(snap.gross, lang), false]
  ];
  if (snap.rrsp > 0) rows.push([t.rowRrsp, '−' + formatMoney(snap.rrsp, lang), false]);
  rows.push([t.rowFedTax, '−' + formatMoney(snap.fedTax, lang), false]);
  const provLabel = res.input.province === 'ON' ? t.rowProvTaxOn
    : res.input.province === 'QC' ? t.rowProvTaxQc
    : t.rowProvTax;
  rows.push([provLabel, '−' + formatMoney(snap.provTax, lang), false]);
  rows.push([res.isQC ? t.rowQpp1 : t.rowCpp1, '−' + formatMoney(snap.cpp1, lang), false]);
  if (snap.cpp2 > 0 || res.events.cpp2Start) {
    rows.push([res.isQC ? t.rowQpp2 : t.rowCpp2, '−' + formatMoney(snap.cpp2, lang), false]);
  }
  const eiRateDisplay = res.isQC ? '1.30' : '1.63';
  rows.push([formatStr(t.rowEi, { rate: eiRateDisplay }), '−' + formatMoney(snap.ei, lang), false]);
  if (res.isQC) {
    rows.push([t.rowQpip, '−' + formatMoney(snap.qpip, lang), false]);
  }
  rows.push([t.rowNet, formatMoney(snap.net, lang), true]);

  for (const [label, val, isTotal] of rows) {
    const row = document.createElement('div');
    row.className = 'bd-row' + (isTotal ? ' is-total' : '');
    const dt = document.createElement('dt');
    dt.textContent = label;
    const dd = document.createElement('dd');
    dd.dir = 'ltr';
    dd.textContent = val;
    row.append(dt, dd);
    bd.appendChild(row);
  }

  // 12-Month Timeline
  const timeline = el('timelineList');
  timeline.textContent = '';
  const maxMonthNet = Math.max(1, ...res.months.map(m => m.net));
  const eventLabels = {
    ei: t.badgeEi,
    cpp1: res.isQC ? t.badgeQpp1 : t.badgeCpp1,
    cpp2: res.isQC ? t.badgeQpp2 : t.badgeCpp2,
    qpip: t.badgeQpip
  };

  for (const m of res.months) {
    const row = document.createElement('div');
    row.className = 'month-row';

    const lbl = document.createElement('span');
    lbl.className = 'month-label';
    lbl.textContent = t.months[m.month - 1];

    const wrap = document.createElement('div');
    wrap.className = 'month-bar-wrap';

    const track = document.createElement('div');
    track.className = 'month-track';
    const fill = document.createElement('div');
    fill.className = 'month-fill';
    fill.style.width = m.net > 0 ? Math.max(4, Math.round((m.net / maxMonthNet) * 100)) + '%' : '0%';
    track.appendChild(fill);

    const tags = document.createElement('div');
    tags.className = 'month-tags';
    const payTag = document.createElement('span');
    payTag.textContent = formatStr(t.paysCount, { n: m.payCount });
    tags.appendChild(payTag);
    for (const ev of m.events) {
      const pill = document.createElement('span');
      pill.className = 'event-pill';
      pill.textContent = eventLabels[ev];
      tags.appendChild(pill);
    }

    wrap.append(track, tags);

    const netEl = document.createElement('span');
    netEl.className = 'month-net';
    netEl.dir = 'ltr';
    netEl.textContent = formatMoney(m.net, lang, 0);

    row.append(lbl, wrap, netEl);
    timeline.appendChild(row);
  }
}

function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = 'ltr';
  document.title = t.appTitle;
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) el(id).setAttribute('aria-label', t[id]);
  for (const node of document.querySelectorAll('[data-text]')) {
    if (Object.hasOwn(t, node.dataset.text)) {
      node.textContent = t[node.dataset.text];
    }
  }
  renderBoldText(el('guideMethodologyText'), t.guideMethodology);
  renderBoldText(el('guidePrivacyText'), t.guidePrivacy);

  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'ca-prov-tax', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }

  populateSelects(code);
  syncInputsFromState();
  renderResults();
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(langStorageKey, choice);
    else localStorage.removeItem(langStorageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => {
  if (!choice) translate();
});

// Input wiring
function updateState(patch) {
  state = sanitizeState({ ...state, ...patch });
  saveState();
  syncInputsFromState();
  renderResults();
}

el('salary').addEventListener('input', e => {
  const raw = e.target.value;
  const num = raw === '' ? 0 : Number(raw);
  if (!Number.isFinite(num)) return;
  state = sanitizeState({ ...state, salary: num });
  saveState();
  for (const btn of el('salaryPresets').querySelectorAll('button[data-salary]')) {
    btn.setAttribute('aria-pressed', String(Number(btn.dataset.salary) === state.salary));
  }
  renderResults();
});

el('salary').addEventListener('blur', () => {
  syncInputsFromState();
});

el('salaryPresets').addEventListener('click', e => {
  const btn = e.target.closest('button[data-salary]');
  if (!btn) return;
  updateState({ salary: Number(btn.dataset.salary) });
});

el('province').addEventListener('change', e => updateState({ province: e.target.value }));
el('frequency').addEventListener('change', e => updateState({ frequency: Number(e.target.value) }));
el('rrspPct').addEventListener('input', e => {
  const num = Number(e.target.value);
  if (!Number.isFinite(num)) return;
  state = sanitizeState({ ...state, rrspPct: num });
  saveState();
  renderResults();
});
el('startMonth').addEventListener('change', e => updateState({ startMonth: Number(e.target.value) }));

el('viewModeGroup').addEventListener('click', e => {
  const btn = e.target.closest('button[data-view]');
  if (!btn) return;
  updateState({ viewMode: btn.dataset.view });
});

async function copyText(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {}
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  } catch {
    return false;
  }
}

function buildReadableSummary() {
  const lang = currentLang();
  const t = messages[lang];
  const res = lastResult || CanadaTax.calculatePaycheckSchedule(state);
  const url = buildShareUrl();
  const netInit = formatMoney(res.snapshots.initial.net, lang);
  const netPost = formatMoney(res.snapshots.postMax.net, lang);
  const parts = [
    `Canada 2026 Paycheck (${state.province} · ${formatMoney(state.salary, lang, 0)} · ${state.frequency}x): ${netInit}/pay`
  ];
  if (res.snapshots.hasPostMaxBoost) {
    const lastEv = res.events.cpp2 || res.events.cpp1 || res.events.ei;
    const when = lastEv ? t.monthsFull[lastEv.month - 1] : '';
    parts[0] += ` → ${netPost}/pay after max-out (${when})`;
  }
  parts.push(url);
  return parts.join('\n');
}

el('shareBtn').addEventListener('click', async () => {
  const t = messages[currentLang()];
  const url = buildShareUrl();
  const text = buildReadableSummary();
  if (navigator.share) {
    try {
      await navigator.share({ title: t.appTitle, text, url });
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }
  const copied = await copyText(text);
  showToast(copied ? t.toastCopied : t.toastCopyFailed);
});

el('copyUrlBtn').addEventListener('click', async () => {
  const t = messages[currentLang()];
  const copied = await copyText(buildShareUrl());
  showToast(copied ? t.toastCopied : t.toastCopyFailed);
});

el('resetBtn').addEventListener('click', () => {
  const t = messages[currentLang()];
  const prev = { ...state };
  updateState({ ...DEFAULT_STATE });
  showToast(t.toastReset, {
    durationMs: 4200,
    undoFn: () => {
      updateState(prev);
      showToast(t.toastRestored);
    }
  });
});

el('help').onclick = () => dialog.showModal();

window.addEventListener('keydown', e => {
  if (e.key === '?' && !e.ctrlKey && !e.metaKey && !e.altKey) {
    const tag = document.activeElement?.tagName;
    if (tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT' && !dialog.open) {
      e.preventDefault();
      dialog.showModal();
    }
  }
});

window.addEventListener('hashchange', () => {
  const parsed = parseHashState();
  if (parsed) {
    state = parsed;
    saveState();
    syncInputsFromState();
    renderResults();
  }
});

translate();

;(() => {
  const b = typeof document !== 'undefined' && document.getElementById('helpShareApp');
  if (!b || b.dataset.boundShareApp) return;
  b.dataset.boundShareApp = '1';
  b.addEventListener('click', async () => {
    const u = (location.protocol === 'http:' || location.protocol === 'https:') ? (location.origin + location.pathname) : location.href;
    const title = document.title || '';
    try {
      if (navigator.share) { await navigator.share({ title, url: u }); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(u); } catch { window.prompt('URL', u); }
  });
})();
