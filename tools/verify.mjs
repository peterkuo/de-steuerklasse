import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { createCalculatorEngine } from './calculator-kit/runtime/engine.mjs';
import { validateDirectoryNames } from './directory-names.mjs';

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');

const calc = require(path.join(root, 'calc.js'));
const descriptor = require(path.join(root, 'calc-descriptor.js'));
const descriptorJson = JSON.parse(read('tools/calculator-kit/descriptor.json'));
const oracles = JSON.parse(read('tools/oracles/index.json'));
const { messages } = require(path.join(root, 'locales.js'));

const BASE_DEFAULTS = Object.fromEntries(descriptor.inputs.map(f => [f.id, String(f.default)]));

test('R219 test scope is versioned, linked and confirmed', () => {
  const profile = JSON.parse(read('tools/test-profile.json'));
  assert.equal(profile.status, 'confirmed');
  assert.equal(profile.checkedVersion, 'v004');
  assert.ok(Array.isArray(profile.tasks) && profile.tasks.length >= 1);
  assert.match(read('docs/HANDOFF.md'), /test-profile\.json/);
  validateDirectoryNames(JSON.parse(read('tools/directory-names.json')));
});

test('HTML invariants, zero inline styles, mobile first-screen 3 metrics, manual copy box, and SHA-256 CSP offline bundle', () => {
  const html = read('index.html');
  assert.match(html, /<html\b[^>]*\blang="de"[^>]*\bdata-region="DE"/);
  assert.doesNotMatch(html, /\sstyle="/);
  assert.match(html, /<dialog\b[^>]*\bid="aboutDialog"[^>]*\baria-labelledby="aboutTitle"/);
  assert.match(html, /id="msAllowanceVal"/);
  assert.match(html, /id="msMonthlyTaxVal"/);
  assert.match(html, /id="msFaktorVal"/);
  assert.match(html, /id="manualCopyBox"/);
  const offline = read('offline.html');
  assert.match(offline, /Content-Security-Policy/);
  assert.match(offline, /sha256-/);
  assert.doesNotMatch(offline, /unsafe-inline/i);
  assert.deepStrictEqual(descriptor, descriptorJson);
});

test('Trilingual de + en + zh-TW dictionary completeness (including update & recovery keys)', () => {
  const deKeys = Object.keys(messages.de).sort();
  const enKeys = Object.keys(messages.en).sort();
  const zhKeys = Object.keys(messages['zh-TW']).sort();
  assert.deepStrictEqual(enKeys, deKeys);
  assert.deepStrictEqual(zhKeys, deKeys);
  const html = read('index.html');
  for (const [, field] of html.matchAll(/data-text="([^"]+)"/g)) {
    assert.ok(messages.de[field], `Missing de.${field}`);
    assert.ok(messages.en[field], `Missing en.${field}`);
    assert.ok(messages['zh-TW'][field], `Missing zh-TW.${field}`);
  }
  for (const k of ['checking', 'latest', 'updated', 'updateFailed', 'conflictNotice', 'corruptNotice', 'clearFailedNotice', 'clearCorruptOnly', 'manualCopyLabel']) {
    assert.ok(messages.de[k] && messages.en[k] && messages['zh-TW'][k], `missing key ${k}`);
  }
});

test('T2-MEDIUM statutory regression guards: all 6 Tax Classes (I–VI), 2026 Grundfreibetrag, & § 24b Entlastungsbetrag', () => {
  const c1 = calc.computeDeSteuerklasse({ ...BASE_DEFAULTS, taxClass: 'I', eligibleChildrenCount: '0' }, { evaluationDate: '2026-06-01' });
  assert.equal(c1.ok, true);
  assert.equal(c1.grundfreibetragEur, 1234800);
  assert.equal(c1.entlastungsbetragEur, 0);
  assert.equal(c1.totalClassAllowanceEur, 1234800);

  const c2_1 = calc.computeDeSteuerklasse({ ...BASE_DEFAULTS, taxClass: 'II', eligibleChildrenCount: '1' }, { evaluationDate: '2026-06-01' });
  assert.equal(c2_1.ok, true);
  assert.equal(c2_1.grundfreibetragEur, 1234800);
  assert.equal(c2_1.entlastungsbetragEur, 426000);
  assert.equal(c2_1.totalClassAllowanceEur, 1660800);
  assert.equal(c2_1.isClass2MissingChild, false);

  const c2_3 = calc.computeDeSteuerklasse({ ...BASE_DEFAULTS, taxClass: 'II', eligibleChildrenCount: '3' }, { evaluationDate: '2026-06-01' });
  assert.equal(c2_3.ok, true);
  assert.equal(c2_3.entlastungsbetragEur, 474000);
  assert.equal(c2_3.totalClassAllowanceEur, 1708800);

  const c3 = calc.computeDeSteuerklasse({ ...BASE_DEFAULTS, taxClass: 'III', eligibleChildrenCount: '0' }, { evaluationDate: '2026-06-01' });
  assert.equal(c3.ok, true);
  assert.equal(c3.grundfreibetragEur, 2469600);
  assert.equal(c3.totalClassAllowanceEur, 2469600);

  const c5 = calc.computeDeSteuerklasse({ ...BASE_DEFAULTS, taxClass: 'V', annualGrossEur: '36000.00' }, { evaluationDate: '2026-06-01' });
  const c6 = calc.computeDeSteuerklasse({ ...BASE_DEFAULTS, taxClass: 'VI', annualGrossEur: '36000.00' }, { evaluationDate: '2026-06-01' });
  assert.equal(c5.grundfreibetragEur, 0);
  assert.equal(c6.grundfreibetragEur, 0);
  assert.equal(c5.werbungskostenDedEur, 123000);
  assert.equal(c6.werbungskostenDedEur, 0);
  assert.ok(c6.primaryAnnualEstEur > c5.primaryAnnualEstEur);
});

test('All 34 independent-hand-calculation Oracles match BOTH computeDeSteuerklasse AND native descriptor engine', () => {
  const engine = createCalculatorEngine(descriptor);
  assert.ok(oracles.cases.length >= 34);
  for (const c of oracles.cases) {
    assert.equal(c.origin, 'independent-hand-calculation');
    const opt = { evaluationDate: c.evaluationDate };
    const a = calc.computeDeSteuerklasse(c.input, opt);
    assert.equal(a.ok, true, `calc.js failed on ${c.id}: ${a.reason}`);
    const bRes = engine.evaluate(c.input, opt);
    assert.ok(bRes && bRes.snapshot && bRes.snapshot.outputs, `descriptor engine failed on ${c.id}`);
    const b = bRes.snapshot.outputs;
    for (const [k, exp] of Object.entries(c.expected)) {
      if (typeof exp === 'number') {
        assert.strictEqual(typeof a[k], 'number', `calc.js type mismatch ${c.id}.${k} (got ${typeof a[k]})`);
        assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
        assert.strictEqual(Number(b[k]), exp, `descriptor mismatch ${c.id}.${k}`);
      } else {
        assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
        assert.strictEqual(b[k], exp, `descriptor mismatch ${c.id}.${k}`);
      }
    }
  }
});

test('Dual-layer input validation rejects invalid tax classes, negatives, grouped/3-decimal EUR, out-of-range children, and out-of-window dates', () => {
  const engine = createCalculatorEngine(descriptor);
  const badCases = [
    [{ ...BASE_DEFAULTS, taxClass: 'VII' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, eligibleChildrenCount: '-1' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, eligibleChildrenCount: '16' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, eligibleChildrenCount: '1.5' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, annualGrossEur: '-0.01' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, annualGrossEur: '60,000.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, annualGrossEur: '60000.123' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, partnerAnnualGrossEur: '1000000.01' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, churchTaxRatePct: '7' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS }, '2026-02-30'],
    [{ ...BASE_DEFAULTS }, '2025-12-31'],
    [{ ...BASE_DEFAULTS }, '2027-01-01']
  ];
  for (const [inp, dt] of badCases) {
    assert.equal(calc.computeDeSteuerklasse(inp, { evaluationDate: dt }).ok, false, `calc.js should reject ${JSON.stringify(inp)} @ ${dt}`);
    assert.equal(engine.evaluate(inp, { evaluationDate: dt }).actionsAllowed, false, `native engine should reject ${JSON.stringify(inp)} @ ${dt}`);
  }
});
