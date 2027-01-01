# LAW-SPEC: Germany 2026 Tax Classes (Steuerklassen I–VI), Grundfreibetrag, § 24b Entlastungsbetrag & Splitting (`de-steuerklasse`)

## 1. Metadata & Effective Window
- **App Slug**: `de-steuerklasse`
- **Jurisdiction**: Germany (DE — Bundesministerium der Finanzen / BMF)
- **Statute / Scheme**: EStG § 32a (2026 Grundfreibetrag €12,348 Single / €24,696 Joint & 5-zone progressive tariff), § 38b (Tax Classes I–VI), § 24b (Entlastungsbetrag für Alleinerziehende €4,260 + €240 per Additional Child), § 39b / PAP 2026 (Lohnsteuerklassen I–VI withholding), § 39f (IV/IV mit Faktor), & § 3 SolzG (2026 SolZ Freigrenze €20,350 / €40,700)
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-01`
- **Currency & Rounding**: EUR (€); exact BigInt cent arithmetic (`1 EUR = 100 cents`), statutory `FLOOR` whole-euro EStG § 32a tariff rounding, `HALF_UP` cent rounding for monthly/SolZ/Kirchensteuer figures.
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Bundesministerium der Finanzen (BMF Germany) | Lohn- und Einkommensteuerrechner 2026 & Programmablaufplan (PAP) 2026 — Grundfreibetrag €12.348 (€24.696 Zusammenveranlagung), Steuerklassen I–VI, & § 39f Faktorverfahren | https://www.bmf-steuerrechner.de/ |
| S2 | Gesetze im Internet (BMJ Germany) | EStG § 24b (Entlastungsbetrag für Alleinerziehende €4.260 + €240 je weiteres Kind) & § 38b (Lohnsteuerklassen) | https://www.gesetze-im-internet.de/estg/__24b.html |
| S3 | Gesetze im Internet (BMJ Germany) | EStG § 32a (2026 Einkommensteuertarif) & SolzG § 3 (Solidaritätszuschlag Freigrenze €20.350 / €40.700, 5,5% / 11,9% Milderungszone) | https://www.gesetze-im-internet.de/estg/__32a.html |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `taxClass` | enum | `I` \| `II` \| `III` \| `IV` \| `V` \| `VI` | `I` | German payroll tax class (§ 38b EStG) governing Grundfreibetrag, Entlastungsbetrag, and monthly withholding tariff. |
| `eligibleChildrenCount` | integer | `0..15` | `0` | Qualifying children for Class II *Entlastungsbetrag für Alleinerziehende* (`>= 1` required to unlock €4,260 + €240/additional child; `0` in Class II yields €0 Entlastungsbetrag and flags `isClass2MissingChild = true`). |
| `annualGrossEur` | money | `0.00..1000000.00` | `60000.00` | Primary taxpayer annual gross employment income in EUR (ungrouped, `<= 2` decimal places). |
| `partnerAnnualGrossEur` | money | `0.00..1000000.00` | `36000.00` | Partner annual gross employment income in EUR for married couple `IV/IV` vs `III/V` vs `IV/IV mit Faktor` (§ 39f EStG) comparison (`0.00` for single earner). |
| `churchTaxRatePct` | enum | `0` \| `8` \| `9` | `0` | Kirchensteuer rate (`0%` None, `8%` Bavaria/Baden-Württemberg, `9%` other Länder). |

### 3.2 Core Statutory Constants (2026 EStG & SolzG, S1, S2, S3)
1. **2026 Grundfreibetrag (§ 32a Abs. 1 EStG)**:
   - Classes `I`, `II`, `IV`: **`€12,348`**
   - Class `III`: **`€24,696`** (`2 × €12,348`)
   - Classes `V`, `VI`: **`€0`**
2. **2026 Entlastungsbetrag für Alleinerziehende (§ 24b EStG, Class II only)**:
   - **`€4,260`** for 1st qualifying child + **`€240`** per additional child: `4260 + max(0, n - 1) * 240`.
3. **2026 Statutory Payroll Lump Sums (§ 9a, § 10c EStG)**:
   - Arbeitnehmer-Pauschbetrag (Werbungskosten): **`€1,230`** for Classes `I–V`, **`€0`** for Class `VI`.
   - Sonderausgaben-Pauschbetrag: **`€36`** for Classes `I–IV`, **`€0`** for Classes `V–VI`.
4. **2026 EStG § 32a Abs. 1 Progressive Tariff (`ESt2026(x)`, whole-euro `FLOOR`)**:
   - `x <= 12,348`: `0`
   - `12,349..17,799`: `floor((914.51 * y + 1400) * y)`, `y = (x - 12348) / 10000`
   - `17,800..69,878`: `floor((173.10 * z + 2397) * z + 1034.87)`, `z = (x - 17799) / 10000`
   - `69,879..277,825`: `floor(0.42 * x - 11135.63)`
   - `>= 277,826`: `floor(0.45 * x - 19470.38)`
5. **2026 Class V / VI Tariff (BMF PAP 2026 `MST5-6` / `UP5-6`)**:
   - `W1 = 14,071`, `W2 = 34,939`, `W3 = 222,260`; `UP5_6(zx) = max(0, 2 * (ESt2026(floor(1.25 * zx)) - ESt2026(floor(0.75 * zx))))`.
   - `x <= W2`: `st = UP5_6(x)`; `x > W2`: `st = floor(UP5_6(W2) + (min(x, W3) - W2) * 0.42 + max(0, x - W3) * 0.45)`.
   - Minimum floor for `x > W1`: `st = max(st, floor(0.14 * x))`.
6. **2026 Solidaritätszuschlag (§ 3 SolzG)**:
   - Freigrenze: **`€20,350`** (Classes `I`, `II`, `IV`, `V`, `VI`) / **`€40,700`** (Class `III` & Joint Splitting).
   - `soli = (est <= threshold) ? 0 : min(round(est * 0.055), round((est - threshold) * 0.119))`.

### 3.3 Exact Calculation Algorithm
```text
grundfreibetragEur   = (taxClass == 'III') ? 24696 : ((taxClass in ('I', 'II', 'IV')) ? 12348 : 0)
entlastungsbetragEur = (taxClass == 'II' and eligibleChildrenCount >= 1) ? (4260 + (eligibleChildrenCount - 1) * 240) : 0
totalClassAllowanceEur = grundfreibetragEur + entlastungsbetragEur

wkDed = (taxClass == 'VI') ? 0 : min(annualGrossEur, 1230)
sapDed = (taxClass in ('V', 'VI')) ? 0 : min(max(0, annualGrossEur - wkDed), 36)
primaryZveEur = floor(max(0, annualGrossEur - wkDed - sapDed - entlastungsbetragEur))

primaryAnnualEstEur =
  (taxClass == 'III') ? 2 * ESt2026(floor(primaryZveEur / 2)) :
  (taxClass in ('V', 'VI')) ? calcClass5_6(primaryZveEur) :
  ESt2026(primaryZveEur)

primaryAnnualSoliEur = calcSoli2026(primaryAnnualEstEur, taxClass == 'III')
primaryAnnualKistEur = round_cents(primaryAnnualEstEur * churchTaxRatePct / 100)
primaryAnnualTotalTaxEur = primaryAnnualEstEur + primaryAnnualSoliEur + primaryAnnualKistEur
primaryMonthlyTaxEur = round_cents(primaryAnnualTotalTaxEur / 12)

// Married Couple Comparison (IV/IV vs III/V vs IV/IV mit Faktor § 39f EStG)
zveA = floor(max(0, annualGrossEur - min(annualGrossEur, 1230) - min(max(0, annualGrossEur - 1230), 36)))
zveB = floor(max(0, partnerAnnualGrossEur - min(partnerAnnualGrossEur, 1230) - min(max(0, partnerAnnualGrossEur - 1230), 36)))
coupleJointEstEur = 2 * ESt2026(floor((zveA + zveB) / 2))
ivIvAnnualEstEur  = ESt2026(zveA) + ESt2026(zveB)
zveHigh = max(zveA, zveB); minGross = min(annualGrossEur, partnerAnnualGrossEur)
zveLowV = floor(max(0, minGross - min(minGross, 1230)))
iiiVAnnualEstEur  = 2 * ESt2026(floor(zveHigh / 2)) + calcClass5_6(zveLowV)
faktorMilli = (ivIvAnnualEstEur > 0) ? min(1000, floor(coupleJointEstEur * 1000 / ivIvAnnualEstEur)) : 1000
ivFaktorAnnualEstEur = floor(ESt2026(zveA) * faktorMilli / 1000) + floor(ESt2026(zveB) * faktorMilli / 1000)
```

## 4. Independent Ground-Truth Spot Checks (7 Cases)
1. **Case 1 (Tax Class I -> 2026 Grundfreibetrag €12,348)**: `taxClass=I, eligibleChildrenCount=0, annualGrossEur=60000 -> grundfreibetragEur=12348.00, entlastungsbetragEur=0.00, totalClassAllowanceEur=12348.00, primaryZveEur=58734.00, primaryAnnualEstEur=13747.00, primaryAnnualSoliEur=0.00` (S1, S3).
2. **Case 2 (Tax Class II, 1 child -> €12,348 + €4,260 = €16,608)**: `taxClass=II, eligibleChildrenCount=1, annualGrossEur=60000 -> grundfreibetragEur=12348.00, entlastungsbetragEur=4260.00, totalClassAllowanceEur=16608.00, primaryZveEur=54474.00, primaryAnnualEstEur=12154.00` (S1, S2).
3. **Case 3 (Tax Class II, 3 children -> €12,348 + €4,260 + €480 = €17,088)**: `taxClass=II, eligibleChildrenCount=3, annualGrossEur=60000 -> grundfreibetragEur=12348.00, entlastungsbetragEur=4740.00, totalClassAllowanceEur=17088.00, primaryZveEur=53994.00, primaryAnnualEstEur=11978.00` (S2).
4. **Case 4 (Tax Class III -> doubled Grundfreibetrag €24,696)**: `taxClass=III, eligibleChildrenCount=0, annualGrossEur=60000 -> grundfreibetragEur=24696.00, entlastungsbetragEur=0.00, totalClassAllowanceEur=24696.00, primaryZveEur=58734.00, primaryAnnualEstEur=8078.00` (S1, S3).
5. **Case 5 (Tax Class V / VI -> €0 Grundfreibetrag)**: `taxClass=V, annualGrossEur=36000 -> grundfreibetragEur=0.00, totalClassAllowanceEur=0.00, primaryZveEur=34770.00, primaryAnnualEstEur=10378.00`; `taxClass=VI, annualGrossEur=36000 -> grundfreibetragEur=0.00, totalClassAllowanceEur=0.00, primaryZveEur=36000.00, primaryAnnualEstEur=10893.00` (S1).
6. **Case 6 (SolZ 2026 Milderungszone above €20,350)**: `taxClass=I, annualGrossEur=100000 -> primaryZveEur=98734.00, primaryAnnualEstEur=30332.00, primaryAnnualSoliEur=1187.86` (`min(30332*0.055=1668.26, (30332-20350)*0.119=1187.86)`) (S3).
7. **Case 7 (Married Couple IV/IV vs III/V vs IV+Faktor § 39f EStG)**: `annualGrossEur=60000, partnerAnnualGrossEur=36000 -> zveA=58734, zveB=34734, coupleJointEstEur=18838.00, ivIvAnnualEstEur=19337.00 (ivIvReconciliationEur=+499.00 refund), iiiVAnnualEstEur=18456.00 (iiiVReconciliationEur=-382.00 owed), faktorMilli=974` (S1).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Germany 2026 EStG Grundfreibetrag (€12,348/€24,696), Tax Classes I-VI, and Class II Entlastungsbetrag (€4,260 + €240) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | R0 Auditor P2-T3-B7 DE | `implementation-bug` | MISMATCH (MED): tax.js has 2026 Grundfreibetrag 12348/24696 (Case 4 matches), but only models married IV/IV, III/V, IV-F and omits Classes I/II/VI and § 24b Entlastungsbetrag. | S1, S2 |
| 2027-01-01 | T2-MEDIUM #9 Upgrade | `verified-enacted-in-force` | Resolved MISMATCH and upgraded `de-steuerklasse` to `calculator-kit v1.2` (`v004`): full Tax Classes I–VI, 2026 Grundfreibetrag (€12,348/€24,696/€0), § 24b Entlastungsbetrag (€4,260 + €240/child), § 32a EStG 2026 tariff, PAP 2026 Class V/VI MST5-6, § 3 SolzG (€20,350/€40,700), Kirchensteuer, and § 39f couple comparison verified against 34 independent hand-calculated Oracles. | S1, S2, S3 |
