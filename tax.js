'use strict';

// 2026 German income tax (§ 32a, § 39b, § 39f EStG), SolZ (§ 3 SolzG),
// and statutory social security parameters (Rechengrößen 2026).
const TAX_2026 = Object.freeze({
  year: 2026,
  grundfreibetrag: 12348,
  zone2End: 17799,
  zone3End: 69878,
  zone4End: 277825,
  werbungskostenPauschbetrag: 1230,
  sonderausgabenPauschbetrag: 36,
  sonstigeVorsorgeCap: 1900,
  w1Stkl5: 14071,
  w2Stkl5: 34939,
  w3Stkl5: 222260,
  soliThresholdSingle: 20350,
  soliThresholdSplitting: 40700,
  soliRate: 0.055,
  soliMilderungRate: 0.119,
  bbgRvMonthly: 8450,
  bbgKvMonthly: 5812.5,
  rvEmployeeRate: 0.093,
  avEmployeeRate: 0.013,
  kvBaseEmployeeRate: 0.073,
  defaultKvZusatzPct: 2.9,
  pvEmployeeBaseRate: 0.018,
  pvSaxonyExtraEmployeeRate: 0.005,
  pvChildlessSurcharge: 0.006,
  pvChildDiscountStep: 0.0025,
  pvMaxDiscountSteps: 4
});

function clampNum(v, min, max, fallback = 0) {
  const n = Number(v);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function roundEuro(n) {
  return Math.round((Number(n) || 0) * 100) / 100;
}

// § 32a Abs. 1 EStG 2026 (annual taxable income zvE -> annual income tax in whole euros)
function calcIncomeTax2026(zve) {
  const x = Math.floor(Math.max(0, Number(zve) || 0));
  if (x <= TAX_2026.grundfreibetrag) return 0;
  if (x <= TAX_2026.zone2End) {
    const y = (x - TAX_2026.grundfreibetrag) / 10000;
    return Math.floor((914.51 * y + 1400) * y);
  }
  if (x <= TAX_2026.zone3End) {
    const z = (x - TAX_2026.zone2End) / 10000;
    return Math.floor((173.10 * z + 2397) * z + 1034.87);
  }
  if (x <= TAX_2026.zone4End) {
    return Math.floor(0.42 * x - 11135.63);
  }
  return Math.floor(0.45 * x - 19470.38);
}

// § 32a Abs. 5 EStG Splittingtarif
function calcSplittingTax2026(zveCouple) {
  const half = Math.floor(Math.max(0, Number(zveCouple) || 0) / 2);
  return 2 * calcIncomeTax2026(half);
}

// § 39b Abs. 2 S. 7 EStG / PAP 2026 (UP5-6 & MST5-6)
function up5_6(zx) {
  const st1 = calcIncomeTax2026(Math.floor(zx * 1.25));
  const st2 = calcIncomeTax2026(Math.floor(zx * 0.75));
  return Math.max(0, Math.floor(2 * (st1 - st2)));
}

function calcTaxClass5(zve) {
  const zzx = Math.floor(Math.max(0, Number(zve) || 0));
  if (zzx <= 0) return 0;
  let st;
  if (zzx > TAX_2026.w2Stkl5) {
    const vergl = up5_6(TAX_2026.w2Stkl5);
    const hoch = Math.min(zzx, TAX_2026.w3Stkl5) - TAX_2026.w2Stkl5;
    const top = Math.max(0, zzx - TAX_2026.w3Stkl5);
    st = Math.floor(vergl + hoch * 0.42 + top * 0.45);
  } else {
    st = up5_6(zzx);
  }
  if (zzx > TAX_2026.w1Stkl5) {
    const mist = Math.floor(zzx * 0.14);
    if (mist > st) st = mist;
  }
  return Math.max(0, st);
}

// § 3 SolzG 2026
function calcSoli(taxAmount, isSplittingOrClass3) {
  const tax = Math.max(0, Number(taxAmount) || 0);
  const threshold = isSplittingOrClass3 ? TAX_2026.soliThresholdSplitting : TAX_2026.soliThresholdSingle;
  if (tax <= threshold) return 0;
  const full = tax * TAX_2026.soliRate;
  const mild = (tax - threshold) * TAX_2026.soliMilderungRate;
  return roundEuro(Math.min(full, mild));
}

function calcSocialSecurity(grossMonthly, opts) {
  const g = clampNum(grossMonthly, 0, 1000000, 0);
  if (g <= 0) {
    return {
      grossMonthly: 0,
      grossAnnual: 0,
      rvMonthly: 0,
      avMonthly: 0,
      kvMonthly: 0,
      pvMonthly: 0,
      svMonthly: 0,
      kvDeductibleAnnual: 0,
      pvDeductibleAnnual: 0,
      rvDeductibleAnnual: 0,
      avDeductibleAnnual: 0,
      vorsorgeTotalAnnual: 0
    };
  }
  const rvBase = Math.min(g, TAX_2026.bbgRvMonthly);
  const kvBase = Math.min(g, TAX_2026.bbgKvMonthly);

  const rvMonthly = roundEuro(rvBase * TAX_2026.rvEmployeeRate);
  const avMonthly = roundEuro(rvBase * TAX_2026.avEmployeeRate);

  let kvMonthly = 0;
  let kvDeductibleAnnual = 0;
  if (opts.kvType === 'pkv') {
    kvMonthly = roundEuro(clampNum(opts.pkvMonthly, 0, 10000, 0));
    // Approximate basis protection share (80%) for Vorsorgeaufwendungen
    kvDeductibleAnnual = roundEuro(kvMonthly * 12 * 0.8);
  } else {
    const zusatzRate = clampNum(opts.kvZusatzPct, 0, 15, TAX_2026.defaultKvZusatzPct) / 100;
    const kvRate = TAX_2026.kvBaseEmployeeRate + zusatzRate / 2;
    kvMonthly = roundEuro(kvBase * kvRate);
    // § 10 Abs. 1 Nr. 3a EStG: 4% reduction on general rate (7.3% -> ~7.0%) for Krankengeld
    const kvBaseRate = TAX_2026.kvBaseEmployeeRate * 0.96 + zusatzRate / 2;
    kvDeductibleAnnual = roundEuro(kvBase * kvBaseRate * 12);
  }

  let pvRate = TAX_2026.pvEmployeeBaseRate + (opts.isSaxony ? TAX_2026.pvSaxonyExtraEmployeeRate : 0);
  const kids = Math.max(0, Math.min(10, Math.floor(Number(opts.childrenCount) || 0)));
  if (kids === 0) {
    pvRate += TAX_2026.pvChildlessSurcharge;
  } else if (kids >= 2) {
    const steps = Math.min(kids - 1, TAX_2026.pvMaxDiscountSteps);
    pvRate -= steps * TAX_2026.pvChildDiscountStep;
  }
  pvRate = Math.max(0.005, pvRate);
  const pvMonthly = opts.kvType === 'pkv' ? 0 : roundEuro(kvBase * pvRate);
  const pvDeductibleAnnual = pvMonthly * 12;

  const rvDeductibleAnnual = rvMonthly * 12;
  const avDeductibleAnnual = avMonthly * 12;
  const basisKvPv = kvDeductibleAnnual + pvDeductibleAnnual;
  const sonstigeCap = Math.max(basisKvPv, Math.min(TAX_2026.sonstigeVorsorgeCap, basisKvPv + avDeductibleAnnual));
  const vorsorgeTotalAnnual = roundEuro(rvDeductibleAnnual + sonstigeCap);

  return {
    grossMonthly: roundEuro(g),
    grossAnnual: roundEuro(g * 12),
    rvMonthly,
    avMonthly,
    kvMonthly,
    pvMonthly,
    svMonthly: roundEuro(rvMonthly + avMonthly + kvMonthly + pvMonthly),
    kvDeductibleAnnual,
    pvDeductibleAnnual,
    rvDeductibleAnnual,
    avDeductibleAnnual,
    vorsorgeTotalAnnual
  };
}

function calcPartnerZve(sv, includeSap = true) {
  if (sv.grossAnnual <= 0) return 0;
  const wk = Math.min(sv.grossAnnual, TAX_2026.werbungskostenPauschbetrag);
  const sap = includeSap ? TAX_2026.sonderausgabenPauschbetrag : 0;
  return Math.max(0, Math.floor(sv.grossAnnual - wk - sv.vorsorgeTotalAnnual - sap));
}

function calcIndividualWithholding(sv, taxClass, churchRate, faktor = 1) {
  if (sv.grossMonthly <= 0) {
    return {
      taxClass,
      lstAnnual: 0,
      lstMonthly: 0,
      soliMonthly: 0,
      kistMonthly: 0,
      taxTotalMonthly: 0,
      netMonthly: 0
    };
  }
  let lstAnnual = 0;
  if (taxClass === 'III') {
    const zve = calcPartnerZve(sv, true);
    lstAnnual = calcSplittingTax2026(zve);
  } else if (taxClass === 'V') {
    const zve = calcPartnerZve(sv, false);
    lstAnnual = calcTaxClass5(zve);
  } else {
    const zve = calcPartnerZve(sv, true);
    lstAnnual = calcIncomeTax2026(zve);
    if (taxClass === 'IV-F') {
      lstAnnual = Math.floor(lstAnnual * faktor);
    }
  }
  const soliAnnual = calcSoli(lstAnnual, taxClass === 'III');
  const kistAnnual = roundEuro(lstAnnual * churchRate);

  const lstMonthly = roundEuro(lstAnnual / 12);
  const soliMonthly = roundEuro(soliAnnual / 12);
  const kistMonthly = roundEuro(kistAnnual / 12);
  const taxTotalMonthly = roundEuro(lstMonthly + soliMonthly + kistMonthly);
  const netMonthly = roundEuro(sv.grossMonthly - sv.svMonthly - taxTotalMonthly);

  return {
    taxClass,
    lstAnnual,
    lstMonthly,
    soliMonthly,
    kistMonthly,
    taxTotalMonthly,
    netMonthly
  };
}

function buildScenario(id, pA, pB, annualCouple, svA, svB) {
  const monthlyNetA = pA.netMonthly;
  const monthlyNetB = pB.netMonthly;
  const monthlyNetTotal = roundEuro(monthlyNetA + monthlyNetB);
  const monthlyTaxTotal = roundEuro(pA.taxTotalMonthly + pB.taxTotalMonthly);
  const monthlySvTotal = roundEuro(svA.svMonthly + svB.svMonthly);
  const annualWithheldTax = roundEuro(monthlyTaxTotal * 12);
  // Positive reconciliation = Erstattung (refund); negative = Nachzahlung (owed)
  const reconciliation = roundEuro(annualWithheldTax - annualCouple.totalTax);
  const annualNetTotal = roundEuro((svA.grossAnnual + svB.grossAnnual) - (monthlySvTotal * 12) - annualCouple.totalTax);

  return {
    id,
    partnerA: pA,
    partnerB: pB,
    monthlyNetA,
    monthlyNetB,
    monthlyNetTotal,
    monthlyTaxTotal,
    monthlySvTotal,
    annualWithheldTax,
    annualTaxLiability: annualCouple.totalTax,
    reconciliation,
    reconciliationType: Math.abs(reconciliation) < 12 ? 'balanced' : reconciliation > 0 ? 'refund' : 'owed',
    annualNetTotal
  };
}

function compareTaxClasses(rawInput = {}) {
  const grossA = clampNum(rawInput.grossA, 0, 1000000, 5200);
  const grossB = clampNum(rawInput.grossB, 0, 1000000, 2800);
  const churchRate = clampNum(rawInput.churchRate, 0, 0.09, 0);
  const childrenCount = Math.max(0, Math.min(10, Math.floor(Number(rawInput.childrenCount) || 0)));
  const kvZusatzPct = clampNum(rawInput.kvZusatzPct, 0, 15, TAX_2026.defaultKvZusatzPct);
  const isSaxony = Boolean(rawInput.isSaxony);
  const kvTypeA = rawInput.kvTypeA === 'pkv' ? 'pkv' : 'gkv';
  const kvTypeB = rawInput.kvTypeB === 'pkv' ? 'pkv' : 'gkv';
  const pkvA = clampNum(rawInput.pkvA, 0, 10000, 450);
  const pkvB = clampNum(rawInput.pkvB, 0, 10000, 450);
  const class3HolderPref = rawInput.class3Holder === 'A' || rawInput.class3Holder === 'B' ? rawInput.class3Holder : 'auto';

  const svA = calcSocialSecurity(grossA, { kvType: kvTypeA, pkvMonthly: pkvA, kvZusatzPct, childrenCount, isSaxony });
  const svB = calcSocialSecurity(grossB, { kvType: kvTypeB, pkvMonthly: pkvB, kvZusatzPct, childrenCount, isSaxony });

  // Joint annual taxable income (Zusammenveranlagung)
  const wkA = svA.grossAnnual > 0 ? Math.min(svA.grossAnnual, TAX_2026.werbungskostenPauschbetrag) : 0;
  const wkB = svB.grossAnnual > 0 ? Math.min(svB.grossAnnual, TAX_2026.werbungskostenPauschbetrag) : 0;
  const sapCouple = (svA.grossAnnual > 0 || svB.grossAnnual > 0) ? TAX_2026.sonderausgabenPauschbetrag * 2 : 0;
  const zveCouple = Math.max(0, Math.floor((svA.grossAnnual - wkA) + (svB.grossAnnual - wkB) - svA.vorsorgeTotalAnnual - svB.vorsorgeTotalAnnual - sapCouple));

  const estCouple = calcSplittingTax2026(zveCouple);
  const soliCouple = calcSoli(estCouple, true);
  const kistCouple = roundEuro(estCouple * churchRate);
  const totalTaxCouple = roundEuro(estCouple + soliCouple + kistCouple);
  const annualCouple = { zveCouple, estCouple, soliCouple, kistCouple, totalTax: totalTaxCouple };

  // 1. Steuerklasse IV / IV
  const ivA = calcIndividualWithholding(svA, 'IV', churchRate);
  const ivB = calcIndividualWithholding(svB, 'IV', churchRate);
  const iv_iv = buildScenario('iv_iv', ivA, ivB, annualCouple, svA, svB);

  // 2. Steuerklasse III / V (assign III to higher earner unless overridden)
  const holder3 = class3HolderPref === 'auto' ? (grossB > grossA ? 'B' : 'A') : class3HolderPref;
  const iiiA = calcIndividualWithholding(svA, holder3 === 'A' ? 'III' : 'V', churchRate);
  const iiiB = calcIndividualWithholding(svB, holder3 === 'B' ? 'III' : 'V', churchRate);
  const iii_v = buildScenario('iii_v', iiiA, iiiB, annualCouple, svA, svB);
  iii_v.holder3 = holder3;
  iii_v.deltaMonthlyVsIV = roundEuro(iii_v.monthlyNetTotal - iv_iv.monthlyNetTotal);

  // 3. Steuerklasse IV / IV mit Faktor (§ 39f EStG)
  const sumLstIV = ivA.lstAnnual + ivB.lstAnnual;
  let faktor = 1;
  if (sumLstIV > 0) {
    if (estCouple <= 0) {
      faktor = 0;
    } else {
      // Truncated to 3 decimal places without rounding up, max 1.000
      faktor = Math.min(1, Math.floor((estCouple / sumLstIV) * 1000) / 1000);
    }
  }
  const fA = calcIndividualWithholding(svA, 'IV-F', churchRate, faktor);
  const fB = calcIndividualWithholding(svB, 'IV-F', churchRate, faktor);
  const iv_faktor = buildScenario('iv_faktor', fA, fB, annualCouple, svA, svB);
  iv_faktor.faktor = faktor;
  iv_faktor.deltaMonthlyVsIV = roundEuro(iv_faktor.monthlyNetTotal - iv_iv.monthlyNetTotal);

  iv_iv.deltaMonthlyVsIV = 0;

  return {
    input: {
      grossA,
      grossB,
      churchRate,
      childrenCount,
      kvZusatzPct,
      isSaxony,
      kvTypeA,
      kvTypeB,
      pkvA,
      pkvB,
      class3Holder: class3HolderPref
    },
    svA,
    svB,
    annualCouple,
    faktor,
    scenarios: {
      iv_iv,
      iii_v,
      iv_faktor
    }
  };
}

const TaxEngine = {
  TAX_2026,
  calcIncomeTax2026,
  calcSplittingTax2026,
  calcTaxClass5,
  calcSoli,
  calcSocialSecurity,
  compareTaxClasses
};

if (typeof module !== 'undefined') module.exports = TaxEngine;
