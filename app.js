'use strict';

const el = id => document.getElementById(id);
const storageKey = 'de-steuerklasse.language';
const stateStorageKey = 'de-steuerklasse.state.v1';
const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const undoBtn = el('undoBtn');

let toastTimer = 0;
let lastUndoSnapshot = null;
let hasUserEdited = false;

// Used by site.js canApplyUpdate()
function hasPendingWork() {
  return hasUserEdited;
}

function showToast(message, durationMs = 1800, withUndo = false) {
  if (!toast || !toastText) return;
  clearTimeout(toastTimer);
  toastText.textContent = String(message ?? '');
  if (undoBtn) undoBtn.hidden = !withUndo;
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
    if (undoBtn) undoBtn.hidden = true;
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  }, durationMs);
}

const DEFAULT_STATE = Object.freeze({
  grossA: 5200,
  grossB: 2800,
  churchRate: 0,
  childrenCount: 0,
  kvZusatzPct: 2.9,
  isSaxony: false,
  kvTypeA: 'gkv',
  kvTypeB: 'gkv',
  pkvA: 450,
  pkvB: 450,
  class3Holder: 'auto'
});

function sanitizeState(raw) {
  const inputObj = raw && typeof raw === 'object' ? raw : {};
  const num = (v, min, max, def) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : def;
  };
  const church = [0, 0.08, 0.09].includes(Number(inputObj.churchRate)) ? Number(inputObj.churchRate) : DEFAULT_STATE.churchRate;
  const kids = Math.max(0, Math.min(3, Math.floor(num(inputObj.childrenCount, 0, 10, DEFAULT_STATE.childrenCount))));
  return {
    grossA: Math.round(num(inputObj.grossA, 0, 50000, DEFAULT_STATE.grossA)),
    grossB: Math.round(num(inputObj.grossB, 0, 50000, DEFAULT_STATE.grossB)),
    churchRate: church,
    childrenCount: kids,
    kvZusatzPct: Math.round(num(inputObj.kvZusatzPct, 0, 10, DEFAULT_STATE.kvZusatzPct) * 10) / 10,
    isSaxony: Boolean(inputObj.isSaxony),
    kvTypeA: inputObj.kvTypeA === 'pkv' ? 'pkv' : 'gkv',
    kvTypeB: inputObj.kvTypeB === 'pkv' ? 'pkv' : 'gkv',
    pkvA: Math.round(num(inputObj.pkvA, 0, 3000, DEFAULT_STATE.pkvA)),
    pkvB: Math.round(num(inputObj.pkvB, 0, 3000, DEFAULT_STATE.pkvB)),
    class3Holder: inputObj.class3Holder === 'A' || inputObj.class3Holder === 'B' ? inputObj.class3Holder : 'auto'
  };
}

function readHashParams() {
  const hash = location.hash.replace(/^#/, '');
  if (!hash) return null;
  const p = new URLSearchParams(hash);
  if (!p.has('a') && !p.has('b')) return null;
  return sanitizeState({
    grossA: p.get('a'),
    grossB: p.get('b'),
    churchRate: p.get('church'),
    childrenCount: p.get('kids'),
    kvZusatzPct: p.get('kv'),
    isSaxony: p.get('sn') === '1',
    kvTypeA: p.get('ka'),
    kvTypeB: p.get('kb'),
    pkvA: p.get('pa'),
    pkvB: p.get('pb'),
    class3Holder: p.get('h3')
  });
}

function loadInitialState() {
  const fromHash = readHashParams();
  if (fromHash) return fromHash;
  try {
    const saved = localStorage.getItem(stateStorageKey);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && parsed.schemaVersion === 1 && parsed.data) {
        return sanitizeState(parsed.data);
      }
    }
  } catch { /* fallback cleanly on corrupt JSON */ }
  return { ...DEFAULT_STATE };
}

let state = loadInitialState();

function persistState() {
  try {
    localStorage.setItem(stateStorageKey, JSON.stringify({ schemaVersion: 1, data: state }));
  } catch {}
}

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(storageKey)); } catch {}
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function fmtEuro(value, showSign = false) {
  const code = currentLang() === 'de' ? 'de-DE' : 'en-US';
  const rounded = Math.round(value);
  const absStr = Math.abs(rounded).toLocaleString(code);
  if (rounded < 0) return `−${absStr} €`;
  if (showSign && rounded > 0) return `+${absStr} €`;
  return `${absStr} €`;
}

function fmtFaktor(val) {
  const s = Number(val).toFixed(3);
  return currentLang() === 'de' ? s.replace('.', ',') : s;
}

function applyInputsToDom() {
  el('grossA').value = String(state.grossA);
  el('rangeA').value = String(Math.min(15000, state.grossA));
  el('grossB').value = String(state.grossB);
  el('rangeB').value = String(Math.min(15000, state.grossB));
  el('kvZusatz').value = String(state.kvZusatzPct);
  el('isSaxony').checked = state.isSaxony;
  el('kvTypeA').value = state.kvTypeA;
  el('kvTypeB').value = state.kvTypeB;
  el('pkvA').value = String(state.pkvA);
  el('pkvB').value = String(state.pkvB);
  el('pkvAWrap').hidden = state.kvTypeA !== 'pkv';
  el('pkvBWrap').hidden = state.kvTypeB !== 'pkv';
  el('class3Holder').value = state.class3Holder;

  for (const btn of document.querySelectorAll('#churchGroup .seg')) {
    btn.classList.toggle('is-active', Number(btn.dataset.church) === state.churchRate);
  }
  for (const btn of document.querySelectorAll('#kidsGroup .seg')) {
    btn.classList.toggle('is-active', Number(btn.dataset.kids) === state.childrenCount);
  }
}

let lastComparison = null;

function renderRecon(boxEl, valEl, scenario, t) {
  boxEl.classList.remove('is-refund', 'is-owed');
  if (scenario.reconciliationType === 'refund') {
    boxEl.classList.add('is-refund');
    valEl.textContent = `${t.refundLabel} ${fmtEuro(scenario.reconciliation, true)}`;
  } else if (scenario.reconciliationType === 'owed') {
    boxEl.classList.add('is-owed');
    valEl.textContent = `${t.owedLabel} ${fmtEuro(scenario.reconciliation, true)}`;
  } else {
    valEl.textContent = `${t.balancedLabel} (${fmtEuro(0)})`;
  }
}

function renderDelta(deltaEl, delta, t) {
  deltaEl.classList.remove('is-neg');
  if (Math.abs(delta) < 1) {
    deltaEl.textContent = `0 € ${t.perMonth}`;
  } else {
    if (delta < 0) deltaEl.classList.add('is-neg');
    deltaEl.textContent = `${fmtEuro(delta, true)} ${t.perMonth}`;
  }
}

function renderComparison() {
  const res = TaxEngine.compareTaxClasses(state);
  lastComparison = res;
  const t = messages[currentLang()];
  const { iv_iv, iii_v, iv_faktor } = res.scenarios;

  el('faktorValue').textContent = fmtFaktor(res.faktor);
  el('faktorCardTitle').textContent = `${t.cardFaktorTitle} (${fmtFaktor(res.faktor)})`;

  const holderA = iii_v.holder3 === 'A' ? 'III' : 'V';
  const holderB = iii_v.holder3 === 'B' ? 'III' : 'V';
  el('iiiCardTitle').textContent = `${t.cardIiiTitle} (${holderA}/${holderB})`;
  el('iiiPartnerALabel').textContent = `${t.partnerALine} (${holderA})`;
  el('iiiPartnerBLabel').textContent = `${t.partnerBLine} (${holderB})`;

  // IV / IV
  el('ivNetTotal').textContent = fmtEuro(iv_iv.monthlyNetTotal);
  el('ivNetA').textContent = fmtEuro(iv_iv.monthlyNetA);
  el('ivNetB').textContent = fmtEuro(iv_iv.monthlyNetB);
  el('ivTax').textContent = fmtEuro(iv_iv.monthlyTaxTotal);
  el('ivSv').textContent = fmtEuro(iv_iv.monthlySvTotal);
  el('ivAnnualNet').textContent = fmtEuro(iv_iv.annualNetTotal);
  renderRecon(el('ivReconBox'), el('ivReconVal'), iv_iv, t);

  // III / V
  el('iiiNetTotal').textContent = fmtEuro(iii_v.monthlyNetTotal);
  renderDelta(el('iiiDelta'), iii_v.deltaMonthlyVsIV, t);
  el('iiiNetA').textContent = fmtEuro(iii_v.monthlyNetA);
  el('iiiNetB').textContent = fmtEuro(iii_v.monthlyNetB);
  el('iiiTax').textContent = fmtEuro(iii_v.monthlyTaxTotal);
  el('iiiSv').textContent = fmtEuro(iii_v.monthlySvTotal);
  el('iiiAnnualNet').textContent = fmtEuro(iii_v.annualNetTotal);
  renderRecon(el('iiiReconBox'), el('iiiReconVal'), iii_v, t);

  // IV / IV mit Faktor
  el('faktorNetTotal').textContent = fmtEuro(iv_faktor.monthlyNetTotal);
  renderDelta(el('faktorDelta'), iv_faktor.deltaMonthlyVsIV, t);
  el('faktorNetA').textContent = fmtEuro(iv_faktor.monthlyNetA);
  el('faktorNetB').textContent = fmtEuro(iv_faktor.monthlyNetB);
  el('faktorTax').textContent = fmtEuro(iv_faktor.monthlyTaxTotal);
  el('faktorSv').textContent = fmtEuro(iv_faktor.monthlySvTotal);
  el('faktorAnnualNet').textContent = fmtEuro(iv_faktor.annualNetTotal);
  renderRecon(el('faktorReconBox'), el('faktorReconVal'), iv_faktor, t);

  // Visual bars
  const maxTotal = Math.max(
    1,
    iv_iv.monthlyNetTotal * 12 + Math.max(0, iv_iv.reconciliation),
    iii_v.monthlyNetTotal * 12 + Math.max(0, iii_v.reconciliation),
    iv_faktor.monthlyNetTotal * 12 + Math.max(0, iv_faktor.reconciliation)
  );
  const renderBar = (fillEl, adjEl, totalEl, sc) => {
    const annualBase = sc.monthlyNetTotal * 12;
    const basePct = Math.min(100, Math.max(0, (annualBase / maxTotal) * 100));
    const adjAbs = Math.abs(sc.reconciliation);
    const adjPct = Math.min(100 - basePct, (adjAbs / maxTotal) * 100);
    fillEl.style.width = `${basePct.toFixed(1)}%`;
    adjEl.className = 'bar-adj';
    if (sc.reconciliationType === 'refund') {
      adjEl.classList.add('is-refund');
      adjEl.style.width = `${adjPct.toFixed(1)}%`;
    } else if (sc.reconciliationType === 'owed') {
      adjEl.classList.add('is-owed');
      adjEl.style.width = `${Math.min(25, (adjAbs / maxTotal) * 100).toFixed(1)}%`;
    } else {
      adjEl.style.width = '0%';
    }
    totalEl.textContent = fmtEuro(sc.annualNetTotal);
  };
  renderBar(el('barIvFill'), el('barIvAdj'), el('barIvTotal'), iv_iv);
  renderBar(el('barIiiFill'), el('barIiiAdj'), el('barIiiTotal'), iii_v);
  renderBar(el('barFaktorFill'), el('barFaktorAdj'), el('barFaktorTotal'), iv_faktor);
}

function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = 'ltr';
  document.title = `${t.appTitle} (${t.regionNote})`;
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) el(id).setAttribute('aria-label', t[id]);
  for (const node of document.querySelectorAll('[data-text]')) {
    if (Object.hasOwn(t, node.dataset.text)) node.textContent = t[node.dataset.text];
  }
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'de-steuerklasse', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  renderComparison();
}

function updateState(patch, markEdited = true) {
  state = sanitizeState({ ...state, ...patch });
  if (markEdited) hasUserEdited = true;
  applyInputsToDom();
  persistState();
  renderComparison();
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(storageKey, choice);
    else localStorage.removeItem(storageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => { if (!choice) translate(); });
window.addEventListener('hashchange', () => {
  const fromHash = readHashParams();
  if (fromHash) updateState(fromHash, false);
});
el('help').onclick = () => dialog.showModal();

// Wire numeric & range inputs
function wireGross(numId, rangeId, key) {
  el(numId).addEventListener('input', () => {
    const v = Number(el(numId).value);
    if (Number.isFinite(v)) {
      state = sanitizeState({ ...state, [key]: v });
      el(rangeId).value = String(Math.min(15000, state[key]));
      hasUserEdited = true;
      persistState();
      renderComparison();
    }
  });
  el(numId).addEventListener('blur', () => applyInputsToDom());
  el(rangeId).addEventListener('input', () => {
    updateState({ [key]: Number(el(rangeId).value) });
  });
}
wireGross('grossA', 'rangeA', 'grossA');
wireGross('grossB', 'rangeB', 'grossB');

// Presets
el('preset65').onclick = () => updateState({ grossA: 5200, grossB: 2800 });
el('preset80').onclick = () => updateState({ grossA: 6400, grossB: 1600 });
el('preset50').onclick = () => updateState({ grossA: 4000, grossB: 4000 });
el('preset100').onclick = () => updateState({ grossA: 6500, grossB: 0 });

el('swapBtn').onclick = () => {
  updateState({
    grossA: state.grossB,
    grossB: state.grossA,
    kvTypeA: state.kvTypeB,
    kvTypeB: state.kvTypeA,
    pkvA: state.pkvB,
    pkvB: state.pkvA
  });
};

el('resetBtn').onclick = () => {
  lastUndoSnapshot = { ...state };
  updateState({ ...DEFAULT_STATE }, false);
  hasUserEdited = false;
  showToast(messages[currentLang()].resetToast, 4000, true);
};

if (undoBtn) {
  undoBtn.onclick = () => {
    if (!lastUndoSnapshot) return;
    const restored = lastUndoSnapshot;
    lastUndoSnapshot = null;
    updateState(restored, true);
    showToast(messages[currentLang()].restoredToast, 1800, false);
  };
}

for (const btn of document.querySelectorAll('#churchGroup .seg')) {
  btn.onclick = () => updateState({ churchRate: Number(btn.dataset.church) });
}
for (const btn of document.querySelectorAll('#kidsGroup .seg')) {
  btn.onclick = () => updateState({ childrenCount: Number(btn.dataset.kids) });
}

el('kvZusatz').addEventListener('input', () => {
  const v = Number(el('kvZusatz').value);
  if (Number.isFinite(v)) {
    state = sanitizeState({ ...state, kvZusatzPct: v });
    hasUserEdited = true;
    persistState();
    renderComparison();
  }
});
el('isSaxony').addEventListener('change', () => updateState({ isSaxony: el('isSaxony').checked }));
el('kvTypeA').addEventListener('change', () => updateState({ kvTypeA: el('kvTypeA').value }));
el('kvTypeB').addEventListener('change', () => updateState({ kvTypeB: el('kvTypeB').value }));
el('pkvA').addEventListener('input', () => updateState({ pkvA: Number(el('pkvA').value) }));
el('pkvB').addEventListener('input', () => updateState({ pkvB: Number(el('pkvB').value) }));
el('class3Holder').addEventListener('change', () => updateState({ class3Holder: el('class3Holder').value }));

function buildShareHash() {
  const p = new URLSearchParams();
  p.set('a', String(state.grossA));
  p.set('b', String(state.grossB));
  if (state.churchRate) p.set('church', String(state.churchRate));
  if (state.childrenCount) p.set('kids', String(state.childrenCount));
  if (state.kvZusatzPct !== DEFAULT_STATE.kvZusatzPct) p.set('kv', String(state.kvZusatzPct));
  if (state.isSaxony) p.set('sn', '1');
  if (state.kvTypeA !== 'gkv') { p.set('ka', 'pkv'); p.set('pa', String(state.pkvA)); }
  if (state.kvTypeB !== 'gkv') { p.set('kb', 'pkv'); p.set('pb', String(state.pkvB)); }
  if (state.class3Holder !== 'auto') p.set('h3', state.class3Holder);
  return '#' + p.toString();
}

function buildShareSummaryText() {
  const t = messages[currentLang()];
  const c = lastComparison || TaxEngine.compareTaxClasses(state);
  const { iv_iv, iii_v, iv_faktor } = c.scenarios;
  return [
    `${t.appTitle} (${t.regionNote})`,
    `${t.partnerALine}: ${fmtEuro(state.grossA)} · ${t.partnerBLine}: ${fmtEuro(state.grossB)}`,
    `IV/IV: ${fmtEuro(iv_iv.monthlyNetTotal)} ${t.perMonth} (${fmtEuro(iv_iv.reconciliation, true)})`,
    `III/V: ${fmtEuro(iii_v.monthlyNetTotal)} ${t.perMonth} (${fmtEuro(iii_v.reconciliation, true)})`,
    `IV+F (${fmtFaktor(c.faktor)}): ${fmtEuro(iv_faktor.monthlyNetTotal)} ${t.perMonth} (${fmtEuro(iv_faktor.reconciliation, true)})`
  ].join('\n');
}

async function copyTextSafely(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {}
  }
  return false;
}

el('shareBtn').onclick = async () => {
  const t = messages[currentLang()];
  const shareUrl = location.protocol === 'file:'
    ? 'https://peterkuo.github.io/de-steuerklasse/' + buildShareHash()
    : location.origin + location.pathname + buildShareHash();
  const summary = buildShareSummaryText();
  if (typeof navigator.share === 'function') {
    try {
      await navigator.share({ title: t.appTitle, text: summary, url: shareUrl });
      showToast(t.sharedToast);
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }
  const ok = await copyTextSafely(summary + '\n' + shareUrl);
  showToast(ok ? t.copiedLinkToast : shareUrl, 2400);
};

el('copyBtn').onclick = async () => {
  const t = messages[currentLang()];
  const summary = buildShareSummaryText();
  const ok = await copyTextSafely(summary);
  showToast(ok ? t.copiedSummaryToast : summary, 2200);
};

// Keyboard shortcut: ? opens help when not typing in an input
document.addEventListener('keydown', event => {
  if (event.key === '?' && !event.ctrlKey && !event.metaKey && !event.altKey) {
    const tag = document.activeElement?.tagName;
    if (tag !== 'INPUT' && tag !== 'SELECT' && tag !== 'TEXTAREA' && !dialog.open) {
      event.preventDefault();
      dialog.showModal();
    }
  }
});

// Global error fallback escape hatch
window.addEventListener('error', () => {
  showToast('Unexpected error. Reset inputs if needed.', 3000);
});

applyInputsToDom();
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
