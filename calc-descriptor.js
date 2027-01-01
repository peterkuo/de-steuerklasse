'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "de-steuerklasse",
  "revision": "1.2.0",
  "mode": "production",
  "templates": [
    "A",
    "B",
    "D",
    "F"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "DE",
    "jurisdiction": "Germany",
    "taxYear": 2026,
    "effectiveFrom": "2026-01-01",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-01-01",
    "authority": "Bundesministerium der Finanzen (BMF) — EStG § 32a, § 38b, § 24b, § 39b, § 39f & SolzG § 3 (2026)",
    "officialUrl": "https://www.bmf-steuerrechner.de/",
    "checkedAt": "2027-01-01",
    "timeZone": "Europe/Berlin",
    "sources": [
      "BMF — Lohn- und Einkommensteuerrechner 2026 & PAP 2026 (Grundfreibetrag €12.348 / €24.696, Steuerklassen I–VI, § 39f Faktorverfahren).",
      "BMJ Gesetze im Internet — EStG § 24b (Entlastungsbetrag für Alleinerziehende €4.260 + €240 je weiteres Kind) & § 38b (Lohnsteuerklassen).",
      "BMJ Gesetze im Internet — EStG § 32a (2026 Einkommensteuertarif) & SolzG § 3 (Freigrenze €20.350 / €40.700, 5,5% / 11,9% Milderungszone)."
    ],
    "exclusions": [
      "Excludes statutory social security contributions (RV/AV/KV/PV Vorsorgepauschale) from taxable income zvE to present transparent EStG § 32a / § 24b / § 39f statutory allowance and tariff comparisons.",
      "Excludes Kinderfreibetrag comparison (Günstigerprüfung with Kindergeld) and individual itemized Werbungskosten above €1,230."
    ],
    "assumptions": [
      "All monetary arithmetic uses exact BigInt EUR cents (1 EUR = 100 cents; zero floats), statutory whole-euro FLOOR rounding per § 32a Abs. 1 EStG, and HALF_UP cent rounding for SolZ and monthly withholding.",
      "In Class II with 0 qualifying children, entlastungsbetragEur is €0.00 and isClass2MissingChild is flagged true."
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "ruleSets": [
    {
      "id": "de-steuerklasse-2026",
      "from": "2026-01-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "de2026"
    }
  ],
  "format": {
    "currency": "EUR",
    "moneyDigits": 2,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "taxClass",
      "type": "enum",
      "options": [
        "I",
        "II",
        "III",
        "IV",
        "V",
        "VI"
      ],
      "default": "I",
      "privacy": "private",
      "required": true
    },
    {
      "id": "eligibleChildrenCount",
      "type": "integer",
      "min": "0",
      "max": "15",
      "default": "0",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "annualGrossEur",
      "type": "money",
      "min": "0",
      "max": "100000000",
      "default": "60000.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "partnerAnnualGrossEur",
      "type": "money",
      "min": "0",
      "max": "100000000",
      "default": "36000.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "churchTaxRatePct",
      "type": "enum",
      "options": [
        "0",
        "8",
        "9"
      ],
      "default": "0",
      "privacy": "private",
      "required": true
    }
  ],
  "presets": [
    {
      "id": "class1Single",
      "kind": "official",
      "values": {
        "taxClass": "I",
        "eligibleChildrenCount": "0",
        "annualGrossEur": "60000.00",
        "partnerAnnualGrossEur": "0.00",
        "churchTaxRatePct": "0"
      }
    },
    {
      "id": "class2SingleParent",
      "kind": "official",
      "values": {
        "taxClass": "II",
        "eligibleChildrenCount": "2",
        "annualGrossEur": "54000.00",
        "partnerAnnualGrossEur": "0.00",
        "churchTaxRatePct": "0"
      }
    },
    {
      "id": "couple6535",
      "kind": "official",
      "values": {
        "taxClass": "III",
        "eligibleChildrenCount": "0",
        "annualGrossEur": "60000.00",
        "partnerAnnualGrossEur": "36000.00",
        "churchTaxRatePct": "0"
      }
    },
    {
      "id": "class6SecondJob",
      "kind": "official",
      "values": {
        "taxClass": "VI",
        "eligibleChildrenCount": "0",
        "annualGrossEur": "24000.00",
        "partnerAnnualGrossEur": "0.00",
        "churchTaxRatePct": "0"
      }
    }
  ],
  "params": {
    "de2026": {
      "gfbSingleEur": "12348",
      "gfbSingleCents": "1234800",
      "gfbJointCents": "2469600",
      "entlastungBaseCents": "402000",
      "entlastungExtraCents": "24000",
      "werbungskostenCents": "123000",
      "sonderausgabenCents": "3600",
      "zone2EndEur": "17799",
      "zone3EndEur": "69878",
      "zone4EndEur": "277825",
      "z2CoefA": "91451",
      "z2CoefB": "1400000000",
      "z3CoefA": "17310",
      "z3CoefB": "2397000000",
      "z3CoefC": "10348700000000",
      "z4Rate": "42",
      "z4Sub100": "1113563",
      "z5Rate": "45",
      "z5Sub100": "1947038",
      "w1Stkl5": "14071",
      "w2Stkl5": "34939",
      "w3Stkl5": "222260",
      "verglStkl5": "10448",
      "stkl5HiNum": "125",
      "stkl5LoNum": "75",
      "stkl5MinRate": "14",
      "soliThresholdSingleEur": "20350",
      "soliThresholdJointEur": "40700",
      "soliFullNum": "11",
      "soliMildNum": "119",
      "church8": "8",
      "church9": "9"
    }
  },
  "nodes": [
    {
      "id": "c0",
      "op": "const",
      "args": [],
      "value": {
        "int": "0"
      }
    },
    {
      "id": "c1",
      "op": "const",
      "args": [],
      "value": {
        "int": "1"
      }
    },
    {
      "id": "c2",
      "op": "const",
      "args": [],
      "value": {
        "int": "2"
      }
    },
    {
      "id": "c10",
      "op": "const",
      "args": [],
      "value": {
        "int": "10"
      }
    },
    {
      "id": "c12",
      "op": "const",
      "args": [],
      "value": {
        "int": "12"
      }
    },
    {
      "id": "c100",
      "op": "const",
      "args": [],
      "value": {
        "int": "100"
      }
    },
    {
      "id": "c1000",
      "op": "const",
      "args": [],
      "value": {
        "int": "1000"
      }
    },
    {
      "id": "c10e10",
      "op": "const",
      "args": [],
      "value": {
        "int": "10000000000"
      }
    },
    {
      "id": "isI",
      "op": "logic.eq",
      "args": [
        "$in.taxClass",
        {
          "literal": "I"
        }
      ]
    },
    {
      "id": "isII",
      "op": "logic.eq",
      "args": [
        "$in.taxClass",
        {
          "literal": "II"
        }
      ]
    },
    {
      "id": "isIII",
      "op": "logic.eq",
      "args": [
        "$in.taxClass",
        {
          "literal": "III"
        }
      ]
    },
    {
      "id": "isIV",
      "op": "logic.eq",
      "args": [
        "$in.taxClass",
        {
          "literal": "IV"
        }
      ]
    },
    {
      "id": "isV",
      "op": "logic.eq",
      "args": [
        "$in.taxClass",
        {
          "literal": "V"
        }
      ]
    },
    {
      "id": "isVI",
      "op": "logic.eq",
      "args": [
        "$in.taxClass",
        {
          "literal": "VI"
        }
      ]
    },
    {
      "id": "isIorII",
      "op": "logic.or",
      "args": [
        "$n.isI",
        "$n.isII"
      ]
    },
    {
      "id": "isSingleGfbClass",
      "op": "logic.or",
      "args": [
        "$n.isIorII",
        "$n.isIV"
      ]
    },
    {
      "id": "isVorVI",
      "op": "logic.or",
      "args": [
        "$n.isV",
        "$n.isVI"
      ]
    },
    {
      "id": "gfbNonIII",
      "op": "logic.if",
      "args": [
        "$n.isSingleGfbClass",
        "$p.gfbSingleCents",
        "$n.c0"
      ]
    },
    {
      "id": "gfbRaw",
      "op": "logic.if",
      "args": [
        "$n.isIII",
        "$p.gfbJointCents",
        "$n.gfbNonIII"
      ]
    },
    {
      "id": "grundfreibetragEur",
      "op": "math.add",
      "args": [
        "$n.gfbRaw",
        "$n.c0"
      ]
    },
    {
      "id": "hasEligibleChild",
      "op": "logic.gte",
      "args": [
        "$in.eligibleChildrenCount",
        "$n.c1"
      ]
    },
    {
      "id": "qualifiesEntlastung",
      "op": "logic.and",
      "args": [
        "$n.isII",
        "$n.hasEligibleChild"
      ]
    },
    {
      "id": "entlastungPerChild",
      "op": "math.mul",
      "args": [
        "$in.eligibleChildrenCount",
        "$p.entlastungExtraCents"
      ]
    },
    {
      "id": "entlastungRaw",
      "op": "math.add",
      "args": [
        "$p.entlastungBaseCents",
        "$n.entlastungPerChild"
      ]
    },
    {
      "id": "entlastungsbetragEur",
      "op": "logic.if",
      "args": [
        "$n.qualifiesEntlastung",
        "$n.entlastungRaw",
        "$n.c0"
      ]
    },
    {
      "id": "totalClassAllowanceEur",
      "op": "math.add",
      "args": [
        "$n.grundfreibetragEur",
        "$n.entlastungsbetragEur"
      ]
    },
    {
      "id": "zeroChildren",
      "op": "logic.eq",
      "args": [
        "$in.eligibleChildrenCount",
        "$n.c0"
      ]
    },
    {
      "id": "isClass2MissingChild",
      "op": "logic.and",
      "args": [
        "$n.isII",
        "$n.zeroChildren"
      ]
    },
    {
      "id": "wkMax",
      "op": "logic.if",
      "args": [
        "$n.isVI",
        "$n.c0",
        "$p.werbungskostenCents"
      ]
    },
    {
      "id": "werbungskostenDedEur",
      "op": "math.min",
      "args": [
        "$in.annualGrossEur",
        "$n.wkMax"
      ]
    },
    {
      "id": "afterWkRaw",
      "op": "math.sub",
      "args": [
        "$in.annualGrossEur",
        "$n.werbungskostenDedEur"
      ]
    },
    {
      "id": "afterWk",
      "op": "math.max",
      "args": [
        "$n.afterWkRaw",
        "$n.c0"
      ]
    },
    {
      "id": "sapMax",
      "op": "logic.if",
      "args": [
        "$n.isVorVI",
        "$n.c0",
        "$p.sonderausgabenCents"
      ]
    },
    {
      "id": "sonderausgabenDedEur",
      "op": "math.min",
      "args": [
        "$n.afterWk",
        "$n.sapMax"
      ]
    },
    {
      "id": "wkPlusSapMax",
      "op": "math.add",
      "args": [
        "$n.wkMax",
        "$n.sapMax"
      ]
    },
    {
      "id": "totalPrimaryDedMax",
      "op": "math.add",
      "args": [
        "$n.wkPlusSapMax",
        "$n.entlastungsbetragEur"
      ]
    },
    {
      "id": "primaryZveSub",
      "op": "math.sub",
      "args": [
        "$in.annualGrossEur",
        "$n.totalPrimaryDedMax"
      ]
    },
    {
      "id": "primaryZveCentsRaw",
      "op": "math.max",
      "args": [
        "$n.primaryZveSub",
        "$n.c0"
      ]
    },
    {
      "id": "primaryZveWhole",
      "op": "math.divRound",
      "args": [
        "$n.primaryZveCentsRaw",
        "$n.c100"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "primaryZveEur",
      "op": "math.mul",
      "args": [
        "$n.primaryZveWhole",
        "$n.c100"
      ]
    },
    {
      "id": "pStd_dx",
      "op": "math.sub",
      "args": [
        "$n.primaryZveWhole",
        "$p.gfbSingleEur"
      ]
    },
    {
      "id": "pStd_z2A",
      "op": "math.mul",
      "args": [
        "$n.pStd_dx",
        "$p.z2CoefA"
      ]
    },
    {
      "id": "pStd_z2Lin",
      "op": "math.add",
      "args": [
        "$n.pStd_z2A",
        "$p.z2CoefB"
      ]
    },
    {
      "id": "pStd_z2Num",
      "op": "math.mul",
      "args": [
        "$n.pStd_z2Lin",
        "$n.pStd_dx"
      ]
    },
    {
      "id": "pStd_z2Tax",
      "op": "math.divRound",
      "args": [
        "$n.pStd_z2Num",
        "$n.c10e10"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "pStd_dz",
      "op": "math.sub",
      "args": [
        "$n.primaryZveWhole",
        "$p.zone2EndEur"
      ]
    },
    {
      "id": "pStd_z3A",
      "op": "math.mul",
      "args": [
        "$n.pStd_dz",
        "$p.z3CoefA"
      ]
    },
    {
      "id": "pStd_z3Lin",
      "op": "math.add",
      "args": [
        "$n.pStd_z3A",
        "$p.z3CoefB"
      ]
    },
    {
      "id": "pStd_z3Quad",
      "op": "math.mul",
      "args": [
        "$n.pStd_z3Lin",
        "$n.pStd_dz"
      ]
    },
    {
      "id": "pStd_z3Num",
      "op": "math.add",
      "args": [
        "$n.pStd_z3Quad",
        "$p.z3CoefC"
      ]
    },
    {
      "id": "pStd_z3Tax",
      "op": "math.divRound",
      "args": [
        "$n.pStd_z3Num",
        "$n.c10e10"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "pStd_z4Mul",
      "op": "math.mul",
      "args": [
        "$n.primaryZveWhole",
        "$p.z4Rate"
      ]
    },
    {
      "id": "pStd_z4Sub",
      "op": "math.sub",
      "args": [
        "$n.pStd_z4Mul",
        "$p.z4Sub100"
      ]
    },
    {
      "id": "pStd_z4Tax",
      "op": "math.divRound",
      "args": [
        "$n.pStd_z4Sub",
        "$n.c100"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "pStd_z5Mul",
      "op": "math.mul",
      "args": [
        "$n.primaryZveWhole",
        "$p.z5Rate"
      ]
    },
    {
      "id": "pStd_z5Sub",
      "op": "math.sub",
      "args": [
        "$n.pStd_z5Mul",
        "$p.z5Sub100"
      ]
    },
    {
      "id": "pStd_z5Tax",
      "op": "math.divRound",
      "args": [
        "$n.pStd_z5Sub",
        "$n.c100"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "pStd_leZ1",
      "op": "logic.lte",
      "args": [
        "$n.primaryZveWhole",
        "$p.gfbSingleEur"
      ]
    },
    {
      "id": "pStd_leZ2",
      "op": "logic.lte",
      "args": [
        "$n.primaryZveWhole",
        "$p.zone2EndEur"
      ]
    },
    {
      "id": "pStd_leZ3",
      "op": "logic.lte",
      "args": [
        "$n.primaryZveWhole",
        "$p.zone3EndEur"
      ]
    },
    {
      "id": "pStd_leZ4",
      "op": "logic.lte",
      "args": [
        "$n.primaryZveWhole",
        "$p.zone4EndEur"
      ]
    },
    {
      "id": "pStd_r12",
      "op": "logic.if",
      "args": [
        "$n.pStd_leZ1",
        "$n.c0",
        "$n.pStd_z2Tax"
      ]
    },
    {
      "id": "pStd_r45",
      "op": "logic.if",
      "args": [
        "$n.pStd_leZ4",
        "$n.pStd_z4Tax",
        "$n.pStd_z5Tax"
      ]
    },
    {
      "id": "pStd_r345",
      "op": "logic.if",
      "args": [
        "$n.pStd_leZ3",
        "$n.pStd_z3Tax",
        "$n.pStd_r45"
      ]
    },
    {
      "id": "pStd_est",
      "op": "logic.if",
      "args": [
        "$n.pStd_leZ2",
        "$n.pStd_r12",
        "$n.pStd_r345"
      ]
    },
    {
      "id": "pHalfZve",
      "op": "math.divRound",
      "args": [
        "$n.primaryZveWhole",
        "$n.c2"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "pSpl_dx",
      "op": "math.sub",
      "args": [
        "$n.pHalfZve",
        "$p.gfbSingleEur"
      ]
    },
    {
      "id": "pSpl_z2A",
      "op": "math.mul",
      "args": [
        "$n.pSpl_dx",
        "$p.z2CoefA"
      ]
    },
    {
      "id": "pSpl_z2Lin",
      "op": "math.add",
      "args": [
        "$n.pSpl_z2A",
        "$p.z2CoefB"
      ]
    },
    {
      "id": "pSpl_z2Num",
      "op": "math.mul",
      "args": [
        "$n.pSpl_z2Lin",
        "$n.pSpl_dx"
      ]
    },
    {
      "id": "pSpl_z2Tax",
      "op": "math.divRound",
      "args": [
        "$n.pSpl_z2Num",
        "$n.c10e10"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "pSpl_dz",
      "op": "math.sub",
      "args": [
        "$n.pHalfZve",
        "$p.zone2EndEur"
      ]
    },
    {
      "id": "pSpl_z3A",
      "op": "math.mul",
      "args": [
        "$n.pSpl_dz",
        "$p.z3CoefA"
      ]
    },
    {
      "id": "pSpl_z3Lin",
      "op": "math.add",
      "args": [
        "$n.pSpl_z3A",
        "$p.z3CoefB"
      ]
    },
    {
      "id": "pSpl_z3Quad",
      "op": "math.mul",
      "args": [
        "$n.pSpl_z3Lin",
        "$n.pSpl_dz"
      ]
    },
    {
      "id": "pSpl_z3Num",
      "op": "math.add",
      "args": [
        "$n.pSpl_z3Quad",
        "$p.z3CoefC"
      ]
    },
    {
      "id": "pSpl_z3Tax",
      "op": "math.divRound",
      "args": [
        "$n.pSpl_z3Num",
        "$n.c10e10"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "pSpl_z4Mul",
      "op": "math.mul",
      "args": [
        "$n.pHalfZve",
        "$p.z4Rate"
      ]
    },
    {
      "id": "pSpl_z4Sub",
      "op": "math.sub",
      "args": [
        "$n.pSpl_z4Mul",
        "$p.z4Sub100"
      ]
    },
    {
      "id": "pSpl_z4Tax",
      "op": "math.divRound",
      "args": [
        "$n.pSpl_z4Sub",
        "$n.c100"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "pSpl_z5Mul",
      "op": "math.mul",
      "args": [
        "$n.pHalfZve",
        "$p.z5Rate"
      ]
    },
    {
      "id": "pSpl_z5Sub",
      "op": "math.sub",
      "args": [
        "$n.pSpl_z5Mul",
        "$p.z5Sub100"
      ]
    },
    {
      "id": "pSpl_z5Tax",
      "op": "math.divRound",
      "args": [
        "$n.pSpl_z5Sub",
        "$n.c100"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "pSpl_leZ1",
      "op": "logic.lte",
      "args": [
        "$n.pHalfZve",
        "$p.gfbSingleEur"
      ]
    },
    {
      "id": "pSpl_leZ2",
      "op": "logic.lte",
      "args": [
        "$n.pHalfZve",
        "$p.zone2EndEur"
      ]
    },
    {
      "id": "pSpl_leZ3",
      "op": "logic.lte",
      "args": [
        "$n.pHalfZve",
        "$p.zone3EndEur"
      ]
    },
    {
      "id": "pSpl_leZ4",
      "op": "logic.lte",
      "args": [
        "$n.pHalfZve",
        "$p.zone4EndEur"
      ]
    },
    {
      "id": "pSpl_r12",
      "op": "logic.if",
      "args": [
        "$n.pSpl_leZ1",
        "$n.c0",
        "$n.pSpl_z2Tax"
      ]
    },
    {
      "id": "pSpl_r45",
      "op": "logic.if",
      "args": [
        "$n.pSpl_leZ4",
        "$n.pSpl_z4Tax",
        "$n.pSpl_z5Tax"
      ]
    },
    {
      "id": "pSpl_r345",
      "op": "logic.if",
      "args": [
        "$n.pSpl_leZ3",
        "$n.pSpl_z3Tax",
        "$n.pSpl_r45"
      ]
    },
    {
      "id": "pSpl_est",
      "op": "logic.if",
      "args": [
        "$n.pSpl_leZ2",
        "$n.pSpl_r12",
        "$n.pSpl_r345"
      ]
    },
    {
      "id": "pEstSplit",
      "op": "math.mul",
      "args": [
        "$n.c2",
        "$n.pSpl_est"
      ]
    },
    {
      "id": "p56_x125",
      "op": "math.mulDivRound",
      "args": [
        "$n.primaryZveWhole",
        "$p.stkl5HiNum",
        "$n.c100"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "p56_x075",
      "op": "math.mulDivRound",
      "args": [
        "$n.primaryZveWhole",
        "$p.stkl5LoNum",
        "$n.c100"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "p56_s1_dx",
      "op": "math.sub",
      "args": [
        "$n.p56_x125",
        "$p.gfbSingleEur"
      ]
    },
    {
      "id": "p56_s1_z2A",
      "op": "math.mul",
      "args": [
        "$n.p56_s1_dx",
        "$p.z2CoefA"
      ]
    },
    {
      "id": "p56_s1_z2Lin",
      "op": "math.add",
      "args": [
        "$n.p56_s1_z2A",
        "$p.z2CoefB"
      ]
    },
    {
      "id": "p56_s1_z2Num",
      "op": "math.mul",
      "args": [
        "$n.p56_s1_z2Lin",
        "$n.p56_s1_dx"
      ]
    },
    {
      "id": "p56_s1_z2Tax",
      "op": "math.divRound",
      "args": [
        "$n.p56_s1_z2Num",
        "$n.c10e10"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "p56_s1_dz",
      "op": "math.sub",
      "args": [
        "$n.p56_x125",
        "$p.zone2EndEur"
      ]
    },
    {
      "id": "p56_s1_z3A",
      "op": "math.mul",
      "args": [
        "$n.p56_s1_dz",
        "$p.z3CoefA"
      ]
    },
    {
      "id": "p56_s1_z3Lin",
      "op": "math.add",
      "args": [
        "$n.p56_s1_z3A",
        "$p.z3CoefB"
      ]
    },
    {
      "id": "p56_s1_z3Quad",
      "op": "math.mul",
      "args": [
        "$n.p56_s1_z3Lin",
        "$n.p56_s1_dz"
      ]
    },
    {
      "id": "p56_s1_z3Num",
      "op": "math.add",
      "args": [
        "$n.p56_s1_z3Quad",
        "$p.z3CoefC"
      ]
    },
    {
      "id": "p56_s1_z3Tax",
      "op": "math.divRound",
      "args": [
        "$n.p56_s1_z3Num",
        "$n.c10e10"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "p56_s1_z4Mul",
      "op": "math.mul",
      "args": [
        "$n.p56_x125",
        "$p.z4Rate"
      ]
    },
    {
      "id": "p56_s1_z4Sub",
      "op": "math.sub",
      "args": [
        "$n.p56_s1_z4Mul",
        "$p.z4Sub100"
      ]
    },
    {
      "id": "p56_s1_z4Tax",
      "op": "math.divRound",
      "args": [
        "$n.p56_s1_z4Sub",
        "$n.c100"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "p56_s1_z5Mul",
      "op": "math.mul",
      "args": [
        "$n.p56_x125",
        "$p.z5Rate"
      ]
    },
    {
      "id": "p56_s1_z5Sub",
      "op": "math.sub",
      "args": [
        "$n.p56_s1_z5Mul",
        "$p.z5Sub100"
      ]
    },
    {
      "id": "p56_s1_z5Tax",
      "op": "math.divRound",
      "args": [
        "$n.p56_s1_z5Sub",
        "$n.c100"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "p56_s1_leZ1",
      "op": "logic.lte",
      "args": [
        "$n.p56_x125",
        "$p.gfbSingleEur"
      ]
    },
    {
      "id": "p56_s1_leZ2",
      "op": "logic.lte",
      "args": [
        "$n.p56_x125",
        "$p.zone2EndEur"
      ]
    },
    {
      "id": "p56_s1_leZ3",
      "op": "logic.lte",
      "args": [
        "$n.p56_x125",
        "$p.zone3EndEur"
      ]
    },
    {
      "id": "p56_s1_leZ4",
      "op": "logic.lte",
      "args": [
        "$n.p56_x125",
        "$p.zone4EndEur"
      ]
    },
    {
      "id": "p56_s1_r12",
      "op": "logic.if",
      "args": [
        "$n.p56_s1_leZ1",
        "$n.c0",
        "$n.p56_s1_z2Tax"
      ]
    },
    {
      "id": "p56_s1_r45",
      "op": "logic.if",
      "args": [
        "$n.p56_s1_leZ4",
        "$n.p56_s1_z4Tax",
        "$n.p56_s1_z5Tax"
      ]
    },
    {
      "id": "p56_s1_r345",
      "op": "logic.if",
      "args": [
        "$n.p56_s1_leZ3",
        "$n.p56_s1_z3Tax",
        "$n.p56_s1_r45"
      ]
    },
    {
      "id": "p56_s1_est",
      "op": "logic.if",
      "args": [
        "$n.p56_s1_leZ2",
        "$n.p56_s1_r12",
        "$n.p56_s1_r345"
      ]
    },
    {
      "id": "p56_s2_dx",
      "op": "math.sub",
      "args": [
        "$n.p56_x075",
        "$p.gfbSingleEur"
      ]
    },
    {
      "id": "p56_s2_z2A",
      "op": "math.mul",
      "args": [
        "$n.p56_s2_dx",
        "$p.z2CoefA"
      ]
    },
    {
      "id": "p56_s2_z2Lin",
      "op": "math.add",
      "args": [
        "$n.p56_s2_z2A",
        "$p.z2CoefB"
      ]
    },
    {
      "id": "p56_s2_z2Num",
      "op": "math.mul",
      "args": [
        "$n.p56_s2_z2Lin",
        "$n.p56_s2_dx"
      ]
    },
    {
      "id": "p56_s2_z2Tax",
      "op": "math.divRound",
      "args": [
        "$n.p56_s2_z2Num",
        "$n.c10e10"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "p56_s2_dz",
      "op": "math.sub",
      "args": [
        "$n.p56_x075",
        "$p.zone2EndEur"
      ]
    },
    {
      "id": "p56_s2_z3A",
      "op": "math.mul",
      "args": [
        "$n.p56_s2_dz",
        "$p.z3CoefA"
      ]
    },
    {
      "id": "p56_s2_z3Lin",
      "op": "math.add",
      "args": [
        "$n.p56_s2_z3A",
        "$p.z3CoefB"
      ]
    },
    {
      "id": "p56_s2_z3Quad",
      "op": "math.mul",
      "args": [
        "$n.p56_s2_z3Lin",
        "$n.p56_s2_dz"
      ]
    },
    {
      "id": "p56_s2_z3Num",
      "op": "math.add",
      "args": [
        "$n.p56_s2_z3Quad",
        "$p.z3CoefC"
      ]
    },
    {
      "id": "p56_s2_z3Tax",
      "op": "math.divRound",
      "args": [
        "$n.p56_s2_z3Num",
        "$n.c10e10"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "p56_s2_z4Mul",
      "op": "math.mul",
      "args": [
        "$n.p56_x075",
        "$p.z4Rate"
      ]
    },
    {
      "id": "p56_s2_z4Sub",
      "op": "math.sub",
      "args": [
        "$n.p56_s2_z4Mul",
        "$p.z4Sub100"
      ]
    },
    {
      "id": "p56_s2_z4Tax",
      "op": "math.divRound",
      "args": [
        "$n.p56_s2_z4Sub",
        "$n.c100"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "p56_s2_z5Mul",
      "op": "math.mul",
      "args": [
        "$n.p56_x075",
        "$p.z5Rate"
      ]
    },
    {
      "id": "p56_s2_z5Sub",
      "op": "math.sub",
      "args": [
        "$n.p56_s2_z5Mul",
        "$p.z5Sub100"
      ]
    },
    {
      "id": "p56_s2_z5Tax",
      "op": "math.divRound",
      "args": [
        "$n.p56_s2_z5Sub",
        "$n.c100"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "p56_s2_leZ1",
      "op": "logic.lte",
      "args": [
        "$n.p56_x075",
        "$p.gfbSingleEur"
      ]
    },
    {
      "id": "p56_s2_leZ2",
      "op": "logic.lte",
      "args": [
        "$n.p56_x075",
        "$p.zone2EndEur"
      ]
    },
    {
      "id": "p56_s2_leZ3",
      "op": "logic.lte",
      "args": [
        "$n.p56_x075",
        "$p.zone3EndEur"
      ]
    },
    {
      "id": "p56_s2_leZ4",
      "op": "logic.lte",
      "args": [
        "$n.p56_x075",
        "$p.zone4EndEur"
      ]
    },
    {
      "id": "p56_s2_r12",
      "op": "logic.if",
      "args": [
        "$n.p56_s2_leZ1",
        "$n.c0",
        "$n.p56_s2_z2Tax"
      ]
    },
    {
      "id": "p56_s2_r45",
      "op": "logic.if",
      "args": [
        "$n.p56_s2_leZ4",
        "$n.p56_s2_z4Tax",
        "$n.p56_s2_z5Tax"
      ]
    },
    {
      "id": "p56_s2_r345",
      "op": "logic.if",
      "args": [
        "$n.p56_s2_leZ3",
        "$n.p56_s2_z3Tax",
        "$n.p56_s2_r45"
      ]
    },
    {
      "id": "p56_s2_est",
      "op": "logic.if",
      "args": [
        "$n.p56_s2_leZ2",
        "$n.p56_s2_r12",
        "$n.p56_s2_r345"
      ]
    },
    {
      "id": "p56_diff",
      "op": "math.sub",
      "args": [
        "$n.p56_s1_est",
        "$n.p56_s2_est"
      ]
    },
    {
      "id": "p56_upTax",
      "op": "math.mul",
      "args": [
        "$n.c2",
        "$n.p56_diff"
      ]
    },
    {
      "id": "p56_gtW2",
      "op": "logic.gt",
      "args": [
        "$n.primaryZveWhole",
        "$p.w2Stkl5"
      ]
    },
    {
      "id": "p56_capW3",
      "op": "math.min",
      "args": [
        "$n.primaryZveWhole",
        "$p.w3Stkl5"
      ]
    },
    {
      "id": "p56_hochSub",
      "op": "math.sub",
      "args": [
        "$n.p56_capW3",
        "$p.w2Stkl5"
      ]
    },
    {
      "id": "p56_hoch",
      "op": "math.max",
      "args": [
        "$n.p56_hochSub",
        "$n.c0"
      ]
    },
    {
      "id": "p56_topSub",
      "op": "math.sub",
      "args": [
        "$n.primaryZveWhole",
        "$p.w3Stkl5"
      ]
    },
    {
      "id": "p56_top",
      "op": "math.max",
      "args": [
        "$n.p56_topSub",
        "$n.c0"
      ]
    },
    {
      "id": "p56_hoch42",
      "op": "math.mul",
      "args": [
        "$n.p56_hoch",
        "$p.z4Rate"
      ]
    },
    {
      "id": "p56_top45",
      "op": "math.mul",
      "args": [
        "$n.p56_top",
        "$p.z5Rate"
      ]
    },
    {
      "id": "p56_hiAdd100",
      "op": "math.add",
      "args": [
        "$n.p56_hoch42",
        "$n.p56_top45"
      ]
    },
    {
      "id": "p56_hiAdd",
      "op": "math.divRound",
      "args": [
        "$n.p56_hiAdd100",
        "$n.c100"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "p56_hiTax",
      "op": "math.add",
      "args": [
        "$p.verglStkl5",
        "$n.p56_hiAdd"
      ]
    },
    {
      "id": "p56_baseSt",
      "op": "logic.if",
      "args": [
        "$n.p56_gtW2",
        "$n.p56_hiTax",
        "$n.p56_upTax"
      ]
    },
    {
      "id": "p56_gtW1",
      "op": "logic.gt",
      "args": [
        "$n.primaryZveWhole",
        "$p.w1Stkl5"
      ]
    },
    {
      "id": "p56_mist",
      "op": "math.mulDivRound",
      "args": [
        "$n.primaryZveWhole",
        "$p.stkl5MinRate",
        "$n.c100"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "p56_withFloor",
      "op": "math.max",
      "args": [
        "$n.p56_baseSt",
        "$n.p56_mist"
      ]
    },
    {
      "id": "p56_tax",
      "op": "logic.if",
      "args": [
        "$n.p56_gtW1",
        "$n.p56_withFloor",
        "$n.p56_baseSt"
      ]
    },
    {
      "id": "pEstNotIII",
      "op": "logic.if",
      "args": [
        "$n.isVorVI",
        "$n.p56_tax",
        "$n.pStd_est"
      ]
    },
    {
      "id": "primaryAnnualEstWhole",
      "op": "logic.if",
      "args": [
        "$n.isIII",
        "$n.pEstSplit",
        "$n.pEstNotIII"
      ]
    },
    {
      "id": "primaryAnnualEstEur",
      "op": "math.mul",
      "args": [
        "$n.primaryAnnualEstWhole",
        "$n.c100"
      ]
    },
    {
      "id": "pSoliThresh",
      "op": "logic.if",
      "args": [
        "$n.isIII",
        "$p.soliThresholdJointEur",
        "$p.soliThresholdSingleEur"
      ]
    },
    {
      "id": "pSoliExceeds",
      "op": "logic.gt",
      "args": [
        "$n.primaryAnnualEstWhole",
        "$n.pSoliThresh"
      ]
    },
    {
      "id": "pSoliFull",
      "op": "math.mulDivRound",
      "args": [
        "$n.primaryAnnualEstWhole",
        "$p.soliFullNum",
        "$n.c2"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "pSoliOverRaw",
      "op": "math.sub",
      "args": [
        "$n.primaryAnnualEstWhole",
        "$n.pSoliThresh"
      ]
    },
    {
      "id": "pSoliMild",
      "op": "math.mulDivRound",
      "args": [
        "$n.pSoliOverRaw",
        "$p.soliMildNum",
        "$n.c10"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "pSoliMin",
      "op": "math.min",
      "args": [
        "$n.pSoliFull",
        "$n.pSoliMild"
      ]
    },
    {
      "id": "primaryAnnualSoliEur",
      "op": "logic.if",
      "args": [
        "$n.pSoliExceeds",
        "$n.pSoliMin",
        "$n.c0"
      ]
    },
    {
      "id": "isChurch8",
      "op": "logic.eq",
      "args": [
        "$in.churchTaxRatePct",
        {
          "literal": "8"
        }
      ]
    },
    {
      "id": "isChurch9",
      "op": "logic.eq",
      "args": [
        "$in.churchTaxRatePct",
        {
          "literal": "9"
        }
      ]
    },
    {
      "id": "churchPct9",
      "op": "logic.if",
      "args": [
        "$n.isChurch9",
        "$p.church9",
        "$n.c0"
      ]
    },
    {
      "id": "churchPct",
      "op": "logic.if",
      "args": [
        "$n.isChurch8",
        "$p.church8",
        "$n.churchPct9"
      ]
    },
    {
      "id": "primaryAnnualKistEur",
      "op": "math.mul",
      "args": [
        "$n.primaryAnnualEstWhole",
        "$n.churchPct"
      ]
    },
    {
      "id": "pEstPlusSoli",
      "op": "math.add",
      "args": [
        "$n.primaryAnnualEstEur",
        "$n.primaryAnnualSoliEur"
      ]
    },
    {
      "id": "primaryAnnualTotalTaxEur",
      "op": "math.add",
      "args": [
        "$n.pEstPlusSoli",
        "$n.primaryAnnualKistEur"
      ]
    },
    {
      "id": "primaryMonthlyTaxEur",
      "op": "math.divRound",
      "args": [
        "$n.primaryAnnualTotalTaxEur",
        "$n.c12"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "wkA",
      "op": "math.min",
      "args": [
        "$in.annualGrossEur",
        "$p.werbungskostenCents"
      ]
    },
    {
      "id": "afterWkARaw",
      "op": "math.sub",
      "args": [
        "$in.annualGrossEur",
        "$n.wkA"
      ]
    },
    {
      "id": "afterWkA",
      "op": "math.max",
      "args": [
        "$n.afterWkARaw",
        "$n.c0"
      ]
    },
    {
      "id": "sapA",
      "op": "math.min",
      "args": [
        "$n.afterWkA",
        "$p.sonderausgabenCents"
      ]
    },
    {
      "id": "zveARaw",
      "op": "math.sub",
      "args": [
        "$n.afterWkA",
        "$n.sapA"
      ]
    },
    {
      "id": "zveACents",
      "op": "math.max",
      "args": [
        "$n.zveARaw",
        "$n.c0"
      ]
    },
    {
      "id": "zveA",
      "op": "math.divRound",
      "args": [
        "$n.zveACents",
        "$n.c100"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "wkB",
      "op": "math.min",
      "args": [
        "$in.partnerAnnualGrossEur",
        "$p.werbungskostenCents"
      ]
    },
    {
      "id": "afterWkBRaw",
      "op": "math.sub",
      "args": [
        "$in.partnerAnnualGrossEur",
        "$n.wkB"
      ]
    },
    {
      "id": "afterWkB",
      "op": "math.max",
      "args": [
        "$n.afterWkBRaw",
        "$n.c0"
      ]
    },
    {
      "id": "sapB",
      "op": "math.min",
      "args": [
        "$n.afterWkB",
        "$p.sonderausgabenCents"
      ]
    },
    {
      "id": "zveBRaw",
      "op": "math.sub",
      "args": [
        "$n.afterWkB",
        "$n.sapB"
      ]
    },
    {
      "id": "zveBCents",
      "op": "math.max",
      "args": [
        "$n.zveBRaw",
        "$n.c0"
      ]
    },
    {
      "id": "zveB",
      "op": "math.divRound",
      "args": [
        "$n.zveBCents",
        "$n.c100"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "zveCouple",
      "op": "math.add",
      "args": [
        "$n.zveA",
        "$n.zveB"
      ]
    },
    {
      "id": "zveCoupleHalf",
      "op": "math.divRound",
      "args": [
        "$n.zveCouple",
        "$n.c2"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "cJoint_dx",
      "op": "math.sub",
      "args": [
        "$n.zveCoupleHalf",
        "$p.gfbSingleEur"
      ]
    },
    {
      "id": "cJoint_z2A",
      "op": "math.mul",
      "args": [
        "$n.cJoint_dx",
        "$p.z2CoefA"
      ]
    },
    {
      "id": "cJoint_z2Lin",
      "op": "math.add",
      "args": [
        "$n.cJoint_z2A",
        "$p.z2CoefB"
      ]
    },
    {
      "id": "cJoint_z2Num",
      "op": "math.mul",
      "args": [
        "$n.cJoint_z2Lin",
        "$n.cJoint_dx"
      ]
    },
    {
      "id": "cJoint_z2Tax",
      "op": "math.divRound",
      "args": [
        "$n.cJoint_z2Num",
        "$n.c10e10"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "cJoint_dz",
      "op": "math.sub",
      "args": [
        "$n.zveCoupleHalf",
        "$p.zone2EndEur"
      ]
    },
    {
      "id": "cJoint_z3A",
      "op": "math.mul",
      "args": [
        "$n.cJoint_dz",
        "$p.z3CoefA"
      ]
    },
    {
      "id": "cJoint_z3Lin",
      "op": "math.add",
      "args": [
        "$n.cJoint_z3A",
        "$p.z3CoefB"
      ]
    },
    {
      "id": "cJoint_z3Quad",
      "op": "math.mul",
      "args": [
        "$n.cJoint_z3Lin",
        "$n.cJoint_dz"
      ]
    },
    {
      "id": "cJoint_z3Num",
      "op": "math.add",
      "args": [
        "$n.cJoint_z3Quad",
        "$p.z3CoefC"
      ]
    },
    {
      "id": "cJoint_z3Tax",
      "op": "math.divRound",
      "args": [
        "$n.cJoint_z3Num",
        "$n.c10e10"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "cJoint_z4Mul",
      "op": "math.mul",
      "args": [
        "$n.zveCoupleHalf",
        "$p.z4Rate"
      ]
    },
    {
      "id": "cJoint_z4Sub",
      "op": "math.sub",
      "args": [
        "$n.cJoint_z4Mul",
        "$p.z4Sub100"
      ]
    },
    {
      "id": "cJoint_z4Tax",
      "op": "math.divRound",
      "args": [
        "$n.cJoint_z4Sub",
        "$n.c100"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "cJoint_z5Mul",
      "op": "math.mul",
      "args": [
        "$n.zveCoupleHalf",
        "$p.z5Rate"
      ]
    },
    {
      "id": "cJoint_z5Sub",
      "op": "math.sub",
      "args": [
        "$n.cJoint_z5Mul",
        "$p.z5Sub100"
      ]
    },
    {
      "id": "cJoint_z5Tax",
      "op": "math.divRound",
      "args": [
        "$n.cJoint_z5Sub",
        "$n.c100"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "cJoint_leZ1",
      "op": "logic.lte",
      "args": [
        "$n.zveCoupleHalf",
        "$p.gfbSingleEur"
      ]
    },
    {
      "id": "cJoint_leZ2",
      "op": "logic.lte",
      "args": [
        "$n.zveCoupleHalf",
        "$p.zone2EndEur"
      ]
    },
    {
      "id": "cJoint_leZ3",
      "op": "logic.lte",
      "args": [
        "$n.zveCoupleHalf",
        "$p.zone3EndEur"
      ]
    },
    {
      "id": "cJoint_leZ4",
      "op": "logic.lte",
      "args": [
        "$n.zveCoupleHalf",
        "$p.zone4EndEur"
      ]
    },
    {
      "id": "cJoint_r12",
      "op": "logic.if",
      "args": [
        "$n.cJoint_leZ1",
        "$n.c0",
        "$n.cJoint_z2Tax"
      ]
    },
    {
      "id": "cJoint_r45",
      "op": "logic.if",
      "args": [
        "$n.cJoint_leZ4",
        "$n.cJoint_z4Tax",
        "$n.cJoint_z5Tax"
      ]
    },
    {
      "id": "cJoint_r345",
      "op": "logic.if",
      "args": [
        "$n.cJoint_leZ3",
        "$n.cJoint_z3Tax",
        "$n.cJoint_r45"
      ]
    },
    {
      "id": "cJoint_est",
      "op": "logic.if",
      "args": [
        "$n.cJoint_leZ2",
        "$n.cJoint_r12",
        "$n.cJoint_r345"
      ]
    },
    {
      "id": "coupleJointEstWhole",
      "op": "math.mul",
      "args": [
        "$n.c2",
        "$n.cJoint_est"
      ]
    },
    {
      "id": "coupleJointEstEur",
      "op": "math.mul",
      "args": [
        "$n.coupleJointEstWhole",
        "$n.c100"
      ]
    },
    {
      "id": "cA_dx",
      "op": "math.sub",
      "args": [
        "$n.zveA",
        "$p.gfbSingleEur"
      ]
    },
    {
      "id": "cA_z2A",
      "op": "math.mul",
      "args": [
        "$n.cA_dx",
        "$p.z2CoefA"
      ]
    },
    {
      "id": "cA_z2Lin",
      "op": "math.add",
      "args": [
        "$n.cA_z2A",
        "$p.z2CoefB"
      ]
    },
    {
      "id": "cA_z2Num",
      "op": "math.mul",
      "args": [
        "$n.cA_z2Lin",
        "$n.cA_dx"
      ]
    },
    {
      "id": "cA_z2Tax",
      "op": "math.divRound",
      "args": [
        "$n.cA_z2Num",
        "$n.c10e10"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "cA_dz",
      "op": "math.sub",
      "args": [
        "$n.zveA",
        "$p.zone2EndEur"
      ]
    },
    {
      "id": "cA_z3A",
      "op": "math.mul",
      "args": [
        "$n.cA_dz",
        "$p.z3CoefA"
      ]
    },
    {
      "id": "cA_z3Lin",
      "op": "math.add",
      "args": [
        "$n.cA_z3A",
        "$p.z3CoefB"
      ]
    },
    {
      "id": "cA_z3Quad",
      "op": "math.mul",
      "args": [
        "$n.cA_z3Lin",
        "$n.cA_dz"
      ]
    },
    {
      "id": "cA_z3Num",
      "op": "math.add",
      "args": [
        "$n.cA_z3Quad",
        "$p.z3CoefC"
      ]
    },
    {
      "id": "cA_z3Tax",
      "op": "math.divRound",
      "args": [
        "$n.cA_z3Num",
        "$n.c10e10"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "cA_z4Mul",
      "op": "math.mul",
      "args": [
        "$n.zveA",
        "$p.z4Rate"
      ]
    },
    {
      "id": "cA_z4Sub",
      "op": "math.sub",
      "args": [
        "$n.cA_z4Mul",
        "$p.z4Sub100"
      ]
    },
    {
      "id": "cA_z4Tax",
      "op": "math.divRound",
      "args": [
        "$n.cA_z4Sub",
        "$n.c100"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "cA_z5Mul",
      "op": "math.mul",
      "args": [
        "$n.zveA",
        "$p.z5Rate"
      ]
    },
    {
      "id": "cA_z5Sub",
      "op": "math.sub",
      "args": [
        "$n.cA_z5Mul",
        "$p.z5Sub100"
      ]
    },
    {
      "id": "cA_z5Tax",
      "op": "math.divRound",
      "args": [
        "$n.cA_z5Sub",
        "$n.c100"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "cA_leZ1",
      "op": "logic.lte",
      "args": [
        "$n.zveA",
        "$p.gfbSingleEur"
      ]
    },
    {
      "id": "cA_leZ2",
      "op": "logic.lte",
      "args": [
        "$n.zveA",
        "$p.zone2EndEur"
      ]
    },
    {
      "id": "cA_leZ3",
      "op": "logic.lte",
      "args": [
        "$n.zveA",
        "$p.zone3EndEur"
      ]
    },
    {
      "id": "cA_leZ4",
      "op": "logic.lte",
      "args": [
        "$n.zveA",
        "$p.zone4EndEur"
      ]
    },
    {
      "id": "cA_r12",
      "op": "logic.if",
      "args": [
        "$n.cA_leZ1",
        "$n.c0",
        "$n.cA_z2Tax"
      ]
    },
    {
      "id": "cA_r45",
      "op": "logic.if",
      "args": [
        "$n.cA_leZ4",
        "$n.cA_z4Tax",
        "$n.cA_z5Tax"
      ]
    },
    {
      "id": "cA_r345",
      "op": "logic.if",
      "args": [
        "$n.cA_leZ3",
        "$n.cA_z3Tax",
        "$n.cA_r45"
      ]
    },
    {
      "id": "cA_est",
      "op": "logic.if",
      "args": [
        "$n.cA_leZ2",
        "$n.cA_r12",
        "$n.cA_r345"
      ]
    },
    {
      "id": "cB_dx",
      "op": "math.sub",
      "args": [
        "$n.zveB",
        "$p.gfbSingleEur"
      ]
    },
    {
      "id": "cB_z2A",
      "op": "math.mul",
      "args": [
        "$n.cB_dx",
        "$p.z2CoefA"
      ]
    },
    {
      "id": "cB_z2Lin",
      "op": "math.add",
      "args": [
        "$n.cB_z2A",
        "$p.z2CoefB"
      ]
    },
    {
      "id": "cB_z2Num",
      "op": "math.mul",
      "args": [
        "$n.cB_z2Lin",
        "$n.cB_dx"
      ]
    },
    {
      "id": "cB_z2Tax",
      "op": "math.divRound",
      "args": [
        "$n.cB_z2Num",
        "$n.c10e10"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "cB_dz",
      "op": "math.sub",
      "args": [
        "$n.zveB",
        "$p.zone2EndEur"
      ]
    },
    {
      "id": "cB_z3A",
      "op": "math.mul",
      "args": [
        "$n.cB_dz",
        "$p.z3CoefA"
      ]
    },
    {
      "id": "cB_z3Lin",
      "op": "math.add",
      "args": [
        "$n.cB_z3A",
        "$p.z3CoefB"
      ]
    },
    {
      "id": "cB_z3Quad",
      "op": "math.mul",
      "args": [
        "$n.cB_z3Lin",
        "$n.cB_dz"
      ]
    },
    {
      "id": "cB_z3Num",
      "op": "math.add",
      "args": [
        "$n.cB_z3Quad",
        "$p.z3CoefC"
      ]
    },
    {
      "id": "cB_z3Tax",
      "op": "math.divRound",
      "args": [
        "$n.cB_z3Num",
        "$n.c10e10"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "cB_z4Mul",
      "op": "math.mul",
      "args": [
        "$n.zveB",
        "$p.z4Rate"
      ]
    },
    {
      "id": "cB_z4Sub",
      "op": "math.sub",
      "args": [
        "$n.cB_z4Mul",
        "$p.z4Sub100"
      ]
    },
    {
      "id": "cB_z4Tax",
      "op": "math.divRound",
      "args": [
        "$n.cB_z4Sub",
        "$n.c100"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "cB_z5Mul",
      "op": "math.mul",
      "args": [
        "$n.zveB",
        "$p.z5Rate"
      ]
    },
    {
      "id": "cB_z5Sub",
      "op": "math.sub",
      "args": [
        "$n.cB_z5Mul",
        "$p.z5Sub100"
      ]
    },
    {
      "id": "cB_z5Tax",
      "op": "math.divRound",
      "args": [
        "$n.cB_z5Sub",
        "$n.c100"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "cB_leZ1",
      "op": "logic.lte",
      "args": [
        "$n.zveB",
        "$p.gfbSingleEur"
      ]
    },
    {
      "id": "cB_leZ2",
      "op": "logic.lte",
      "args": [
        "$n.zveB",
        "$p.zone2EndEur"
      ]
    },
    {
      "id": "cB_leZ3",
      "op": "logic.lte",
      "args": [
        "$n.zveB",
        "$p.zone3EndEur"
      ]
    },
    {
      "id": "cB_leZ4",
      "op": "logic.lte",
      "args": [
        "$n.zveB",
        "$p.zone4EndEur"
      ]
    },
    {
      "id": "cB_r12",
      "op": "logic.if",
      "args": [
        "$n.cB_leZ1",
        "$n.c0",
        "$n.cB_z2Tax"
      ]
    },
    {
      "id": "cB_r45",
      "op": "logic.if",
      "args": [
        "$n.cB_leZ4",
        "$n.cB_z4Tax",
        "$n.cB_z5Tax"
      ]
    },
    {
      "id": "cB_r345",
      "op": "logic.if",
      "args": [
        "$n.cB_leZ3",
        "$n.cB_z3Tax",
        "$n.cB_r45"
      ]
    },
    {
      "id": "cB_est",
      "op": "logic.if",
      "args": [
        "$n.cB_leZ2",
        "$n.cB_r12",
        "$n.cB_r345"
      ]
    },
    {
      "id": "ivIvEstWhole",
      "op": "math.add",
      "args": [
        "$n.cA_est",
        "$n.cB_est"
      ]
    },
    {
      "id": "ivIvAnnualEstEur",
      "op": "math.mul",
      "args": [
        "$n.ivIvEstWhole",
        "$n.c100"
      ]
    },
    {
      "id": "ivIvReconciliationEur",
      "op": "math.sub",
      "args": [
        "$n.ivIvAnnualEstEur",
        "$n.coupleJointEstEur"
      ]
    },
    {
      "id": "zveHigh",
      "op": "math.max",
      "args": [
        "$n.zveA",
        "$n.zveB"
      ]
    },
    {
      "id": "zveHighHalf",
      "op": "math.divRound",
      "args": [
        "$n.zveHigh",
        "$n.c2"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "cHi_dx",
      "op": "math.sub",
      "args": [
        "$n.zveHighHalf",
        "$p.gfbSingleEur"
      ]
    },
    {
      "id": "cHi_z2A",
      "op": "math.mul",
      "args": [
        "$n.cHi_dx",
        "$p.z2CoefA"
      ]
    },
    {
      "id": "cHi_z2Lin",
      "op": "math.add",
      "args": [
        "$n.cHi_z2A",
        "$p.z2CoefB"
      ]
    },
    {
      "id": "cHi_z2Num",
      "op": "math.mul",
      "args": [
        "$n.cHi_z2Lin",
        "$n.cHi_dx"
      ]
    },
    {
      "id": "cHi_z2Tax",
      "op": "math.divRound",
      "args": [
        "$n.cHi_z2Num",
        "$n.c10e10"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "cHi_dz",
      "op": "math.sub",
      "args": [
        "$n.zveHighHalf",
        "$p.zone2EndEur"
      ]
    },
    {
      "id": "cHi_z3A",
      "op": "math.mul",
      "args": [
        "$n.cHi_dz",
        "$p.z3CoefA"
      ]
    },
    {
      "id": "cHi_z3Lin",
      "op": "math.add",
      "args": [
        "$n.cHi_z3A",
        "$p.z3CoefB"
      ]
    },
    {
      "id": "cHi_z3Quad",
      "op": "math.mul",
      "args": [
        "$n.cHi_z3Lin",
        "$n.cHi_dz"
      ]
    },
    {
      "id": "cHi_z3Num",
      "op": "math.add",
      "args": [
        "$n.cHi_z3Quad",
        "$p.z3CoefC"
      ]
    },
    {
      "id": "cHi_z3Tax",
      "op": "math.divRound",
      "args": [
        "$n.cHi_z3Num",
        "$n.c10e10"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "cHi_z4Mul",
      "op": "math.mul",
      "args": [
        "$n.zveHighHalf",
        "$p.z4Rate"
      ]
    },
    {
      "id": "cHi_z4Sub",
      "op": "math.sub",
      "args": [
        "$n.cHi_z4Mul",
        "$p.z4Sub100"
      ]
    },
    {
      "id": "cHi_z4Tax",
      "op": "math.divRound",
      "args": [
        "$n.cHi_z4Sub",
        "$n.c100"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "cHi_z5Mul",
      "op": "math.mul",
      "args": [
        "$n.zveHighHalf",
        "$p.z5Rate"
      ]
    },
    {
      "id": "cHi_z5Sub",
      "op": "math.sub",
      "args": [
        "$n.cHi_z5Mul",
        "$p.z5Sub100"
      ]
    },
    {
      "id": "cHi_z5Tax",
      "op": "math.divRound",
      "args": [
        "$n.cHi_z5Sub",
        "$n.c100"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "cHi_leZ1",
      "op": "logic.lte",
      "args": [
        "$n.zveHighHalf",
        "$p.gfbSingleEur"
      ]
    },
    {
      "id": "cHi_leZ2",
      "op": "logic.lte",
      "args": [
        "$n.zveHighHalf",
        "$p.zone2EndEur"
      ]
    },
    {
      "id": "cHi_leZ3",
      "op": "logic.lte",
      "args": [
        "$n.zveHighHalf",
        "$p.zone3EndEur"
      ]
    },
    {
      "id": "cHi_leZ4",
      "op": "logic.lte",
      "args": [
        "$n.zveHighHalf",
        "$p.zone4EndEur"
      ]
    },
    {
      "id": "cHi_r12",
      "op": "logic.if",
      "args": [
        "$n.cHi_leZ1",
        "$n.c0",
        "$n.cHi_z2Tax"
      ]
    },
    {
      "id": "cHi_r45",
      "op": "logic.if",
      "args": [
        "$n.cHi_leZ4",
        "$n.cHi_z4Tax",
        "$n.cHi_z5Tax"
      ]
    },
    {
      "id": "cHi_r345",
      "op": "logic.if",
      "args": [
        "$n.cHi_leZ3",
        "$n.cHi_z3Tax",
        "$n.cHi_r45"
      ]
    },
    {
      "id": "cHi_est",
      "op": "logic.if",
      "args": [
        "$n.cHi_leZ2",
        "$n.cHi_r12",
        "$n.cHi_r345"
      ]
    },
    {
      "id": "estHighIII",
      "op": "math.mul",
      "args": [
        "$n.c2",
        "$n.cHi_est"
      ]
    },
    {
      "id": "minGross",
      "op": "math.min",
      "args": [
        "$in.annualGrossEur",
        "$in.partnerAnnualGrossEur"
      ]
    },
    {
      "id": "wkLowV",
      "op": "math.min",
      "args": [
        "$n.minGross",
        "$p.werbungskostenCents"
      ]
    },
    {
      "id": "zveLowVRaw",
      "op": "math.sub",
      "args": [
        "$n.minGross",
        "$n.wkLowV"
      ]
    },
    {
      "id": "zveLowVCents",
      "op": "math.max",
      "args": [
        "$n.zveLowVRaw",
        "$n.c0"
      ]
    },
    {
      "id": "zveLowV",
      "op": "math.divRound",
      "args": [
        "$n.zveLowVCents",
        "$n.c100"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "cLoV_x125",
      "op": "math.mulDivRound",
      "args": [
        "$n.zveLowV",
        "$p.stkl5HiNum",
        "$n.c100"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "cLoV_x075",
      "op": "math.mulDivRound",
      "args": [
        "$n.zveLowV",
        "$p.stkl5LoNum",
        "$n.c100"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "cLoV_s1_dx",
      "op": "math.sub",
      "args": [
        "$n.cLoV_x125",
        "$p.gfbSingleEur"
      ]
    },
    {
      "id": "cLoV_s1_z2A",
      "op": "math.mul",
      "args": [
        "$n.cLoV_s1_dx",
        "$p.z2CoefA"
      ]
    },
    {
      "id": "cLoV_s1_z2Lin",
      "op": "math.add",
      "args": [
        "$n.cLoV_s1_z2A",
        "$p.z2CoefB"
      ]
    },
    {
      "id": "cLoV_s1_z2Num",
      "op": "math.mul",
      "args": [
        "$n.cLoV_s1_z2Lin",
        "$n.cLoV_s1_dx"
      ]
    },
    {
      "id": "cLoV_s1_z2Tax",
      "op": "math.divRound",
      "args": [
        "$n.cLoV_s1_z2Num",
        "$n.c10e10"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "cLoV_s1_dz",
      "op": "math.sub",
      "args": [
        "$n.cLoV_x125",
        "$p.zone2EndEur"
      ]
    },
    {
      "id": "cLoV_s1_z3A",
      "op": "math.mul",
      "args": [
        "$n.cLoV_s1_dz",
        "$p.z3CoefA"
      ]
    },
    {
      "id": "cLoV_s1_z3Lin",
      "op": "math.add",
      "args": [
        "$n.cLoV_s1_z3A",
        "$p.z3CoefB"
      ]
    },
    {
      "id": "cLoV_s1_z3Quad",
      "op": "math.mul",
      "args": [
        "$n.cLoV_s1_z3Lin",
        "$n.cLoV_s1_dz"
      ]
    },
    {
      "id": "cLoV_s1_z3Num",
      "op": "math.add",
      "args": [
        "$n.cLoV_s1_z3Quad",
        "$p.z3CoefC"
      ]
    },
    {
      "id": "cLoV_s1_z3Tax",
      "op": "math.divRound",
      "args": [
        "$n.cLoV_s1_z3Num",
        "$n.c10e10"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "cLoV_s1_z4Mul",
      "op": "math.mul",
      "args": [
        "$n.cLoV_x125",
        "$p.z4Rate"
      ]
    },
    {
      "id": "cLoV_s1_z4Sub",
      "op": "math.sub",
      "args": [
        "$n.cLoV_s1_z4Mul",
        "$p.z4Sub100"
      ]
    },
    {
      "id": "cLoV_s1_z4Tax",
      "op": "math.divRound",
      "args": [
        "$n.cLoV_s1_z4Sub",
        "$n.c100"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "cLoV_s1_z5Mul",
      "op": "math.mul",
      "args": [
        "$n.cLoV_x125",
        "$p.z5Rate"
      ]
    },
    {
      "id": "cLoV_s1_z5Sub",
      "op": "math.sub",
      "args": [
        "$n.cLoV_s1_z5Mul",
        "$p.z5Sub100"
      ]
    },
    {
      "id": "cLoV_s1_z5Tax",
      "op": "math.divRound",
      "args": [
        "$n.cLoV_s1_z5Sub",
        "$n.c100"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "cLoV_s1_leZ1",
      "op": "logic.lte",
      "args": [
        "$n.cLoV_x125",
        "$p.gfbSingleEur"
      ]
    },
    {
      "id": "cLoV_s1_leZ2",
      "op": "logic.lte",
      "args": [
        "$n.cLoV_x125",
        "$p.zone2EndEur"
      ]
    },
    {
      "id": "cLoV_s1_leZ3",
      "op": "logic.lte",
      "args": [
        "$n.cLoV_x125",
        "$p.zone3EndEur"
      ]
    },
    {
      "id": "cLoV_s1_leZ4",
      "op": "logic.lte",
      "args": [
        "$n.cLoV_x125",
        "$p.zone4EndEur"
      ]
    },
    {
      "id": "cLoV_s1_r12",
      "op": "logic.if",
      "args": [
        "$n.cLoV_s1_leZ1",
        "$n.c0",
        "$n.cLoV_s1_z2Tax"
      ]
    },
    {
      "id": "cLoV_s1_r45",
      "op": "logic.if",
      "args": [
        "$n.cLoV_s1_leZ4",
        "$n.cLoV_s1_z4Tax",
        "$n.cLoV_s1_z5Tax"
      ]
    },
    {
      "id": "cLoV_s1_r345",
      "op": "logic.if",
      "args": [
        "$n.cLoV_s1_leZ3",
        "$n.cLoV_s1_z3Tax",
        "$n.cLoV_s1_r45"
      ]
    },
    {
      "id": "cLoV_s1_est",
      "op": "logic.if",
      "args": [
        "$n.cLoV_s1_leZ2",
        "$n.cLoV_s1_r12",
        "$n.cLoV_s1_r345"
      ]
    },
    {
      "id": "cLoV_s2_dx",
      "op": "math.sub",
      "args": [
        "$n.cLoV_x075",
        "$p.gfbSingleEur"
      ]
    },
    {
      "id": "cLoV_s2_z2A",
      "op": "math.mul",
      "args": [
        "$n.cLoV_s2_dx",
        "$p.z2CoefA"
      ]
    },
    {
      "id": "cLoV_s2_z2Lin",
      "op": "math.add",
      "args": [
        "$n.cLoV_s2_z2A",
        "$p.z2CoefB"
      ]
    },
    {
      "id": "cLoV_s2_z2Num",
      "op": "math.mul",
      "args": [
        "$n.cLoV_s2_z2Lin",
        "$n.cLoV_s2_dx"
      ]
    },
    {
      "id": "cLoV_s2_z2Tax",
      "op": "math.divRound",
      "args": [
        "$n.cLoV_s2_z2Num",
        "$n.c10e10"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "cLoV_s2_dz",
      "op": "math.sub",
      "args": [
        "$n.cLoV_x075",
        "$p.zone2EndEur"
      ]
    },
    {
      "id": "cLoV_s2_z3A",
      "op": "math.mul",
      "args": [
        "$n.cLoV_s2_dz",
        "$p.z3CoefA"
      ]
    },
    {
      "id": "cLoV_s2_z3Lin",
      "op": "math.add",
      "args": [
        "$n.cLoV_s2_z3A",
        "$p.z3CoefB"
      ]
    },
    {
      "id": "cLoV_s2_z3Quad",
      "op": "math.mul",
      "args": [
        "$n.cLoV_s2_z3Lin",
        "$n.cLoV_s2_dz"
      ]
    },
    {
      "id": "cLoV_s2_z3Num",
      "op": "math.add",
      "args": [
        "$n.cLoV_s2_z3Quad",
        "$p.z3CoefC"
      ]
    },
    {
      "id": "cLoV_s2_z3Tax",
      "op": "math.divRound",
      "args": [
        "$n.cLoV_s2_z3Num",
        "$n.c10e10"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "cLoV_s2_z4Mul",
      "op": "math.mul",
      "args": [
        "$n.cLoV_x075",
        "$p.z4Rate"
      ]
    },
    {
      "id": "cLoV_s2_z4Sub",
      "op": "math.sub",
      "args": [
        "$n.cLoV_s2_z4Mul",
        "$p.z4Sub100"
      ]
    },
    {
      "id": "cLoV_s2_z4Tax",
      "op": "math.divRound",
      "args": [
        "$n.cLoV_s2_z4Sub",
        "$n.c100"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "cLoV_s2_z5Mul",
      "op": "math.mul",
      "args": [
        "$n.cLoV_x075",
        "$p.z5Rate"
      ]
    },
    {
      "id": "cLoV_s2_z5Sub",
      "op": "math.sub",
      "args": [
        "$n.cLoV_s2_z5Mul",
        "$p.z5Sub100"
      ]
    },
    {
      "id": "cLoV_s2_z5Tax",
      "op": "math.divRound",
      "args": [
        "$n.cLoV_s2_z5Sub",
        "$n.c100"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "cLoV_s2_leZ1",
      "op": "logic.lte",
      "args": [
        "$n.cLoV_x075",
        "$p.gfbSingleEur"
      ]
    },
    {
      "id": "cLoV_s2_leZ2",
      "op": "logic.lte",
      "args": [
        "$n.cLoV_x075",
        "$p.zone2EndEur"
      ]
    },
    {
      "id": "cLoV_s2_leZ3",
      "op": "logic.lte",
      "args": [
        "$n.cLoV_x075",
        "$p.zone3EndEur"
      ]
    },
    {
      "id": "cLoV_s2_leZ4",
      "op": "logic.lte",
      "args": [
        "$n.cLoV_x075",
        "$p.zone4EndEur"
      ]
    },
    {
      "id": "cLoV_s2_r12",
      "op": "logic.if",
      "args": [
        "$n.cLoV_s2_leZ1",
        "$n.c0",
        "$n.cLoV_s2_z2Tax"
      ]
    },
    {
      "id": "cLoV_s2_r45",
      "op": "logic.if",
      "args": [
        "$n.cLoV_s2_leZ4",
        "$n.cLoV_s2_z4Tax",
        "$n.cLoV_s2_z5Tax"
      ]
    },
    {
      "id": "cLoV_s2_r345",
      "op": "logic.if",
      "args": [
        "$n.cLoV_s2_leZ3",
        "$n.cLoV_s2_z3Tax",
        "$n.cLoV_s2_r45"
      ]
    },
    {
      "id": "cLoV_s2_est",
      "op": "logic.if",
      "args": [
        "$n.cLoV_s2_leZ2",
        "$n.cLoV_s2_r12",
        "$n.cLoV_s2_r345"
      ]
    },
    {
      "id": "cLoV_diff",
      "op": "math.sub",
      "args": [
        "$n.cLoV_s1_est",
        "$n.cLoV_s2_est"
      ]
    },
    {
      "id": "cLoV_upTax",
      "op": "math.mul",
      "args": [
        "$n.c2",
        "$n.cLoV_diff"
      ]
    },
    {
      "id": "cLoV_gtW2",
      "op": "logic.gt",
      "args": [
        "$n.zveLowV",
        "$p.w2Stkl5"
      ]
    },
    {
      "id": "cLoV_capW3",
      "op": "math.min",
      "args": [
        "$n.zveLowV",
        "$p.w3Stkl5"
      ]
    },
    {
      "id": "cLoV_hochSub",
      "op": "math.sub",
      "args": [
        "$n.cLoV_capW3",
        "$p.w2Stkl5"
      ]
    },
    {
      "id": "cLoV_hoch",
      "op": "math.max",
      "args": [
        "$n.cLoV_hochSub",
        "$n.c0"
      ]
    },
    {
      "id": "cLoV_topSub",
      "op": "math.sub",
      "args": [
        "$n.zveLowV",
        "$p.w3Stkl5"
      ]
    },
    {
      "id": "cLoV_top",
      "op": "math.max",
      "args": [
        "$n.cLoV_topSub",
        "$n.c0"
      ]
    },
    {
      "id": "cLoV_hoch42",
      "op": "math.mul",
      "args": [
        "$n.cLoV_hoch",
        "$p.z4Rate"
      ]
    },
    {
      "id": "cLoV_top45",
      "op": "math.mul",
      "args": [
        "$n.cLoV_top",
        "$p.z5Rate"
      ]
    },
    {
      "id": "cLoV_hiAdd100",
      "op": "math.add",
      "args": [
        "$n.cLoV_hoch42",
        "$n.cLoV_top45"
      ]
    },
    {
      "id": "cLoV_hiAdd",
      "op": "math.divRound",
      "args": [
        "$n.cLoV_hiAdd100",
        "$n.c100"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "cLoV_hiTax",
      "op": "math.add",
      "args": [
        "$p.verglStkl5",
        "$n.cLoV_hiAdd"
      ]
    },
    {
      "id": "cLoV_baseSt",
      "op": "logic.if",
      "args": [
        "$n.cLoV_gtW2",
        "$n.cLoV_hiTax",
        "$n.cLoV_upTax"
      ]
    },
    {
      "id": "cLoV_gtW1",
      "op": "logic.gt",
      "args": [
        "$n.zveLowV",
        "$p.w1Stkl5"
      ]
    },
    {
      "id": "cLoV_mist",
      "op": "math.mulDivRound",
      "args": [
        "$n.zveLowV",
        "$p.stkl5MinRate",
        "$n.c100"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "cLoV_withFloor",
      "op": "math.max",
      "args": [
        "$n.cLoV_baseSt",
        "$n.cLoV_mist"
      ]
    },
    {
      "id": "cLoV_tax",
      "op": "logic.if",
      "args": [
        "$n.cLoV_gtW1",
        "$n.cLoV_withFloor",
        "$n.cLoV_baseSt"
      ]
    },
    {
      "id": "iiiVEstWhole",
      "op": "math.add",
      "args": [
        "$n.estHighIII",
        "$n.cLoV_tax"
      ]
    },
    {
      "id": "iiiVAnnualEstEur",
      "op": "math.mul",
      "args": [
        "$n.iiiVEstWhole",
        "$n.c100"
      ]
    },
    {
      "id": "iiiVReconciliationEur",
      "op": "math.sub",
      "args": [
        "$n.iiiVAnnualEstEur",
        "$n.coupleJointEstEur"
      ]
    },
    {
      "id": "ivIvGt0",
      "op": "logic.gt",
      "args": [
        "$n.ivIvEstWhole",
        "$n.c0"
      ]
    },
    {
      "id": "ivIvDiv",
      "op": "logic.if",
      "args": [
        "$n.ivIvGt0",
        "$n.ivIvEstWhole",
        "$n.c1"
      ]
    },
    {
      "id": "faktorRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.coupleJointEstWhole",
        "$n.c1000",
        "$n.ivIvDiv"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "faktorCapped",
      "op": "math.min",
      "args": [
        "$n.faktorRaw",
        "$n.c1000"
      ]
    },
    {
      "id": "faktorMilli",
      "op": "logic.if",
      "args": [
        "$n.ivIvGt0",
        "$n.faktorCapped",
        "$n.c1000"
      ]
    },
    {
      "id": "estA_F",
      "op": "math.mulDivRound",
      "args": [
        "$n.cA_est",
        "$n.faktorMilli",
        "$n.c1000"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "estB_F",
      "op": "math.mulDivRound",
      "args": [
        "$n.cB_est",
        "$n.faktorMilli",
        "$n.c1000"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "ivFaktorEstWhole",
      "op": "math.add",
      "args": [
        "$n.estA_F",
        "$n.estB_F"
      ]
    },
    {
      "id": "ivFaktorAnnualEstEur",
      "op": "math.mul",
      "args": [
        "$n.ivFaktorEstWhole",
        "$n.c100"
      ]
    },
    {
      "id": "ivFaktorReconciliationEur",
      "op": "math.sub",
      "args": [
        "$n.ivFaktorAnnualEstEur",
        "$n.coupleJointEstEur"
      ]
    }
  ],
  "outputs": [
    {
      "id": "grundfreibetragEur",
      "ref": "$n.grundfreibetragEur",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "entlastungsbetragEur",
      "ref": "$n.entlastungsbetragEur",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "totalClassAllowanceEur",
      "ref": "$n.totalClassAllowanceEur",
      "type": "money",
      "role": "primary"
    },
    {
      "id": "isClass2MissingChild",
      "ref": "$n.isClass2MissingChild",
      "type": "boolean",
      "role": "secondary"
    },
    {
      "id": "werbungskostenDedEur",
      "ref": "$n.werbungskostenDedEur",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "sonderausgabenDedEur",
      "ref": "$n.sonderausgabenDedEur",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "primaryZveEur",
      "ref": "$n.primaryZveEur",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "primaryAnnualEstEur",
      "ref": "$n.primaryAnnualEstEur",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "primaryAnnualSoliEur",
      "ref": "$n.primaryAnnualSoliEur",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "primaryAnnualKistEur",
      "ref": "$n.primaryAnnualKistEur",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "primaryAnnualTotalTaxEur",
      "ref": "$n.primaryAnnualTotalTaxEur",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "primaryMonthlyTaxEur",
      "ref": "$n.primaryMonthlyTaxEur",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "coupleJointEstEur",
      "ref": "$n.coupleJointEstEur",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "ivIvAnnualEstEur",
      "ref": "$n.ivIvAnnualEstEur",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "ivIvReconciliationEur",
      "ref": "$n.ivIvReconciliationEur",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "iiiVAnnualEstEur",
      "ref": "$n.iiiVAnnualEstEur",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "iiiVReconciliationEur",
      "ref": "$n.iiiVReconciliationEur",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "faktorMilli",
      "ref": "$n.faktorMilli",
      "type": "integer",
      "role": "secondary"
    },
    {
      "id": "ivFaktorAnnualEstEur",
      "ref": "$n.ivFaktorAnnualEstEur",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "ivFaktorReconciliationEur",
      "ref": "$n.ivFaktorReconciliationEur",
      "type": "money",
      "role": "secondary"
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "kpi",
        "refs": [
          "totalClassAllowanceEur",
          "primaryMonthlyTaxEur",
          "primaryAnnualTotalTaxEur",
          "faktorMilli"
        ]
      },
      {
        "type": "compare"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ],
    "mobileTabs": [
      "result",
      "input",
      "detail"
    ]
  },
  "oracles": {
    "manifest": "tools/oracles/index.json",
    "required": [
      "O01",
      "O02",
      "O03",
      "O04",
      "O05",
      "O06",
      "O07"
    ]
  },
  "acceptance": {
    "desktopMaxWidth": 1280,
    "mobileMinWidth": 360,
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ]
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
