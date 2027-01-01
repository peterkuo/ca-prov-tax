# LAW-SPEC: Canada 2026 Federal & Provincial Personal Income Tax (`ca-prov-tax`)

## 1. Metadata & Effective Window
- **App Slug**: `ca-prov-tax`
- **Jurisdiction**: Canada (CA — Canada Revenue Agency / CRA & Provinces)
- **Statute / Scheme**: Income Tax Act — 2026 Federal Brackets (14.0% Lowest Rate / 20.5% / 26.0% / 29.0% / 33.0%, Max BPA C$16,452) & Provincial Tax Integration
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: CAD (C$); exact integer cents (`1 CAD = 100 cents`), rounded `HALF_UP` to 2 decimal places (`r2`).
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Canada Revenue Agency (CRA) | Tax Rates and Income Brackets for Individuals (2026 Federal: 14.0% Lowest Rate, C$58,523 / C$117,045 / C$181,440 / C$258,482) | https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/canadian-income-tax-rates-individuals-current-previous-years.html |
| S2 | Canada Revenue Agency (CRA) | Indexation Adjustment for 2026 Basic Personal Amount (Max C$16,452 / Min C$14,829) | https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/adjustment-personal-income-tax-benefit-amounts.html |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `taxableIncomeCad` | money (CAD) | `0.00` – `5,000,000.00` | `100000.00` | Annual taxable individual income in ungrouped CAD (`<= 2` decimal places, non-negative). |
| `province` | enum | `ON`, `BC`, `AB`, `QC`, `MB`, `SK`, `NB`, `NS`, `PE`, `NL`, `YT`, `NT`, `NU` | `ON` | 2026 provincial/territorial tax schedule (incl. ON Surtax & OHP, QC 16.5% federal abatement, MB/YT BPA phase-outs). |
| `payFrequency` | enum | `26`, `24`, `12`, `52` | `26` | Pay periods per year for per-paycheque take-home estimate. |
| `includePayrollCaps` | enum | `yes`, `no` | `yes` | Optional 2026 CPP/QPP, CPP2/QPP2, EI & QPIP annual payroll caps (affects net take-home only; never alters `netFedTaxCad`). |

### 3.2 Core Statutory Constants (2026 Federal, S1, S2)
1. **2026 Federal Brackets**:
   - `0 – $58,523`: **`14.0%`** (lowered from 15.0% -> first full year at 14.0% in 2026!)
   - `$58,523 – $117,045`: **`20.5%`**
   - `$117,045 – $181,440`: **`26.0%`**
   - `$181,440 – $258,482`: **`29.0%`**
   - `> $258,482`: **`33.0%`**
2. **2026 Federal Basic Personal Amount (BPA)**:
   - Max BPA = **`C$16,452`** (credit = `16452 × 0.14 = C$2,303.28`) for net income `<= C$181,440`; tapers linearly down to **`C$14,829`** at `>= C$258,482`.

### 3.3 Exact Calculation Algorithm
```text
grossFedTax = progressiveFederal2026(taxableIncomeCad)
bpa = calcBpa2026(taxableIncomeCad) # 16452 up to 181440, tapers to 14829 at 258482
netFedTaxCad = round2(max(0, grossFedTax - bpa * 0.14))
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Taxable C$16,452 exact 2026 BPA -> Net Federal Tax C$0.00)**: `taxableIncomeCad=16452, netFedTaxCad=0` (S1, S2).
2. **Case 2 (Taxable C$50,000 -> (50,000 - 16,452) × 14% = C$4,696.72)**: `taxableIncomeCad=50000, netFedTaxCad=4696.72` (S1).
3. **Case 3 (Taxable C$58,523 exact 1st bracket -> (58,523 - 16,452) × 14% = C$5,889.94)**: `taxableIncomeCad=58523, netFedTaxCad=588994 cents (5889.94)` (S1).
4. **Case 4 (Taxable C$100,000 -> 8,193.22 + 8,502.79 - 2,303.28 = C$14,392.73)**: `taxableIncomeCad=100000, netFedTaxCad=14392.73` (S1).
5. **Case 5 (Taxable C$0 -> C$0.00)**: `taxableIncomeCad=0, netFedTaxCad=0` (S1).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Canada 2026 federal tax brackets (14.0% lowest rate) and C$16,452 BPA across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | codex-law-backfill | `implementation-bug` | R0 runtime audit found MISMATCH (LOW): tax-engine.js uses 2026 CRA rates (14% lowest bracket, $16,452 BPA) but models gross payroll with CPP/EI/$1,501 credits rather than pure taxableIncomeCad (Cases 2-4 differ). | S1, S2 |
| 2027-01-01 | antigravity-t3-remediation | `verified-enacted-in-force` | Upgraded `ca-prov-tax` to `calculator-kit v1.2` (`1.1.0-shell`), replaced legacy payroll-credit-mixed engine with exact integer-cent `descriptor.json` modeling pure `taxableIncomeCad` for 2026 CRA federal (14% lowest bracket, C$16,452–C$14,829 BPA) & 13 provincial/territorial taxes plus optional 2026 CPP/QPP/CPP2/EI/QPIP caps; verified 34 independent hand-calculated Oracles (all 5 Section 4 cases match to exact cent). | S1, S2 |
