# Canada Paycheck & CPP/EI Max (`ca-prov-tax`)

> **Beta · Region: Canada (`CA`)** — 2026 Federal, Provincial & Territorial Take-Home Pay and CPP/CPP2/EI Max-Out Month Calculator.

Calculate Canadian federal and provincial/territorial net paycheques for 2026 and pinpoint the exact paycheque and month when **EI**, **CPP / QPP (Tier 1)**, **CPP2 / QPP2 (Tier 2)**, and **QPIP** (Quebec) hit their annual limits so your take-home pay increases.

## Features (2026 Rates)

- **All 13 Provinces & Territories**: Ontario (incl. 2026 surtax & Ontario Health Premium), British Columbia, Alberta, Quebec (incl. QPP, QPIP, reduced EI, 16.5% federal abatement, and worker deduction), Manitoba, Saskatchewan, New Brunswick, Nova Scotia, Prince Edward Island, Newfoundland & Labrador, Yukon, Northwest Territories, and Nunavut.
- **2026 CRA & Revenu Québec Caps**:
  - **EI**: 1.63% up to **$68,900** (max **$1,123.07**); Quebec 1.30% (max **$895.70**).
  - **CPP Tier 1**: 5.95% on $3,500–**$74,600** (max **$4,230.45**); QPP 6.30% (max **$4,479.30**).
  - **CPP2 / QPP2 Tier 2**: 4.00% on $74,600–**$85,000** (max **$416.00**).
  - **QPIP (Quebec)**: 0.43% up to **$103,000** (max **$442.90**).
- **12-Month Net Pay Timeline**: Visual month-by-month breakdown showing exact paycheque jumps when deductions max out.
- **Bilingual (`en-CA` / `fr-CA`) & 100% Offline**: Zero uploads, zero runtime external dependencies, downloadable standalone `offline.html` (`Ctrl+S` / `⌘S`).

## Disclaimer

Estimates only — for local planning reference, not formal tax, payroll, or legal advice. Calculations use standard 2026 CRA T4127, Revenu Québec, and provincial/territorial statutory rates with the standard Basic Personal Amount.

## Development & Verification

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## Author & License

Written by **TaiOne**. Released under the [MIT License](LICENSE) · [Handoff](docs/HANDOFF.md).
