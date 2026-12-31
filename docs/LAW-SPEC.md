# LAW-SPEC: Germany 2026 Tax Classes (Steuerklassen I–VI), Grundfreibetrag & Entlastungsbetrag (`de-steuerklasse`)

## 1. Metadata & Effective Window
- **App Slug**: `de-steuerklasse`
- **Jurisdiction**: Germany (DE — Bundesministerium der Finanzen / BMF)
- **Statute / Scheme**: EStG § 32a (2026 Grundfreibetrag €12,348 Single / €24,696 Joint), § 38b (Tax Classes I–VI), & § 24b (Entlastungsbetrag für Alleinerziehende €4,260 + €240 per Additional Child)
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-01`
- **Currency & Rounding**: EUR (€); exact integer statutory allowances.
- **R0 Status**: `DRAFT`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Bundesministerium der Finanzen (BMF Germany) | Lohn- und Einkommensteuerrechner 2026 — Grundfreibetrag €12.348 (€24.696 Zusammenveranlagung) & Steuerklassen I–VI | https://www.bmf-steuerrechner.de/ |
| S2 | Gesetze im Internet (BMJ Germany) | EStG § 24b (Entlastungsbetrag für Alleinerziehende €4.260 + €240 je weiteres Kind) & § 38b (Lohnsteuerklassen) | https://www.gesetze-im-internet.de/estg/__24b.html |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `taxClass` | enum | `I` \| `II` \| `III` \| `IV` \| `V` \| `VI` | `I` | German payroll tax class governing Grundfreibetrag & Entlastungsbetrag in monthly withholding. |
| `eligibleChildrenCount` | integer | `0..15` | `0` | Qualifying children for Class II *Entlastungsbetrag für Alleinerziehende* (`>= 1` required for Class II). |

### 3.2 Core Statutory Constants (2026 EStG, S1, S2)
1. **2026 Grundfreibetrag**:
   - Classes `I`, `II`, `IV`: **`€12,348`**
   - Class `III`: **`€24,696`** (`2 × €12,348`)
   - Classes `V`, `VI`: **`€0`**
2. **2026 Entlastungsbetrag für Alleinerziehende (Class II only)**: **`€4,260`** for 1st child + **`€240`** per additional child (`4260 + max(0, n - 1) * 240`).

### 3.3 Exact Calculation Algorithm
```text
grundfreibetragEur = (taxClass == 'III') ? 24696 : ((taxClass in ('I', 'II', 'IV')) ? 12348 : 0)
entlastungsbetragEur = (taxClass == 'II' and eligibleChildrenCount >= 1) ? (4260 + (eligibleChildrenCount - 1) * 240) : 0
totalClassAllowanceEur = grundfreibetragEur + entlastungsbetragEur
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Tax Class I -> 2026 Grundfreibetrag €12,348)**: `taxClass=I, grundfreibetragEur=12348, totalClassAllowanceEur=12348` (S1).
2. **Case 2 (Tax Class II, 1 child -> €12,348 + €4,260 = €16,608)**: `taxClass=II, eligibleChildrenCount=1, entlastungsbetragEur=4260, totalClassAllowanceEur=16608` (S1, S2).
3. **Case 3 (Tax Class II, 3 children -> €12,348 + €4,260 + €480 = €17,088)**: `taxClass=II, eligibleChildrenCount=3, entlastungsbetragEur=4740, totalClassAllowanceEur=17088` (S2).
4. **Case 4 (Tax Class III -> doubled Grundfreibetrag €24,696)**: `taxClass=III, grundfreibetragEur=24696, totalClassAllowanceEur=24696` (S1).
5. **Case 5 (Tax Class V / VI -> €0 Grundfreibetrag)**: `taxClass=V, grundfreibetragEur=0, totalClassAllowanceEur=0` (S1).

## 5. Uncertainties & Open Questions
- Runtime discrepancy (`MISMATCH`, `MED`): `tax.js` (`TAX_2026`) implements 2026 EStG brackets (`grundfreibetrag=12348`, `€24,696` splitting for Class III in Case 4, `€0` for Class V in Case 5), but `tax.js` and `app.js` only compare married couple classes `IV/IV`, `III/V`, and `IV-F`, omitting Tax Classes I, II, and VI and the § 24b *Entlastungsbetrag* (`€4,260 + €240` per additional child) required by Cases 1, 2, 3, and 5.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Germany 2026 EStG Grundfreibetrag (€12,348/€24,696), Tax Classes I-VI, and Class II Entlastungsbetrag (€4,260 + €240) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | R0 Auditor P2-T3-B7 DE | `implementation-bug` | MISMATCH (MED): tax.js has 2026 Grundfreibetrag 12348/24696 (Case 4 matches), but only models married IV/IV, III/V, IV-F and omits Classes I/II/VI and § 24b Entlastungsbetrag. | S1, S2 |
