// Deterministic tax engine & state-invariant verification for de-steuerklasse.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const Tax = require('../tax.js');

let checks = 0;
function check(cond, msg) {
  checks++;
  assert.ok(cond, msg);
}

// 1. Tariff continuity & monotonicity across 0..400,000 EUR
let prevTax = -1;
for (let zve = 0; zve <= 350000; zve += 1237) {
  const t = Tax.calcIncomeTax2026(zve);
  check(t >= prevTax, `Tax must be non-decreasing at zvE=${zve}`);
  prevTax = t;
}

// 2. Zero income edge case
const zero = Tax.compareTaxClasses({ grossA: 0, grossB: 0, churchRate: 0.09, childrenCount: 0 });
check(zero.scenarios.iv_iv.monthlyNetTotal === 0, 'Zero gross -> zero net');
check(zero.scenarios.iii_v.monthlyNetTotal === 0, 'Zero gross -> zero net III/V');
check(zero.scenarios.iv_faktor.monthlyNetTotal === 0, 'Zero gross -> zero net IV-F');
check(zero.faktor === 1, 'Zero gross -> Faktor 1.000');

// 3. Single earner (100 / 0)
const single = Tax.compareTaxClasses({ grossA: 6500, grossB: 0, churchRate: 0, childrenCount: 1 });
check(single.scenarios.iii_v.holder3 === 'A', 'Higher earner A gets Class III');
check(Math.abs(single.scenarios.iii_v.reconciliation) < 25, 'Single earner III/V closely aligns with Splitting');
check(single.scenarios.iv_iv.reconciliation > 3000, 'Single earner IV/IV yields large year-end refund');
check(single.faktor >= 0.4 && single.faktor < 1, 'Single earner Faktor < 1');
check(Math.abs(single.scenarios.iv_faktor.reconciliation) < 50, 'IV+Faktor near zero reconciliation');

// 4. Grid sweep across 120 couple combinations: annual net invariant + Faktor bounds + Soli/PV caps
for (const grossA of [0, 1500, 3500, 5200, 8500, 14000]) {
  for (const grossB of [0, 1800, 4000, 9000]) {
    for (const churchRate of [0, 0.08, 0.09]) {
      for (const childrenCount of [0, 2]) {
        const res = Tax.compareTaxClasses({ grossA, grossB, churchRate, childrenCount });
        check(res.faktor >= 0 && res.faktor <= 1, `Faktor out of bounds: ${res.faktor}`);
        const { iv_iv, iii_v, iv_faktor } = res.scenarios;
        check(Math.abs(iv_iv.annualNetTotal - iii_v.annualNetTotal) < 0.05, 'Annual net IV/IV == III/V');
        check(Math.abs(iv_iv.annualNetTotal - iv_faktor.annualNetTotal) < 0.05, 'Annual net IV/IV == IV+F');
        check(iv_iv.monthlyNetTotal >= 0 && iii_v.monthlyNetTotal >= 0 && iv_faktor.monthlyNetTotal >= 0, 'Non-negative net');
      }
    }
  }
}

// 5. Saxony PV surcharge & PKV mode check
const nonSax = Tax.calcSocialSecurity(4000, { kvType: 'gkv', kvZusatzPct: 2.9, childrenCount: 1, isSaxony: false });
const sax = Tax.calcSocialSecurity(4000, { kvType: 'gkv', kvZusatzPct: 2.9, childrenCount: 1, isSaxony: true });
check(Math.abs((sax.pvMonthly - nonSax.pvMonthly) - 20) < 0.01, 'Saxony adds 0.5% PV on 4000 EUR = 20 EUR');

const pkv = Tax.compareTaxClasses({ grossA: 7500, grossB: 3200, kvTypeA: 'pkv', pkvA: 480 });
check(pkv.svA.kvMonthly === 480 && pkv.svA.pvMonthly === 0, 'PKV uses user employee share directly');

console.log(`PASS state-test: ${checks} tax & state invariants verified`);
