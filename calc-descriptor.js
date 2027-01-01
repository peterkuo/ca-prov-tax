'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "ca-prov-tax",
  "revision": "1.2.0",
  "mode": "production",
  "templates": [
    "A",
    "B",
    "D"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "CA",
    "jurisdiction": "Canada (CRA & 13 Provinces / Territories)",
    "taxYear": 2026,
    "effectiveFrom": "2026-01-01",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-01-15",
    "authority": "Canada Revenue Agency (CRA) — 2026 Federal Income Tax Brackets (14.0% Lowest Rate, C$16,452–C$14,829 BPA), 13 Provincial/Territorial Schedules, Ontario Surtax & OHP, Quebec 16.5% Abatement & 2026 CPP/QPP/CPP2/EI/QPIP Caps",
    "officialUrl": "https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/canadian-income-tax-rates-individuals-current-previous-years.html",
    "checkedAt": "2027-01-01",
    "timeZone": "America/Toronto",
    "sources": [
      "Canada Revenue Agency (CRA) — Tax Rates and Income Brackets for Individuals (2026 Federal: 14.0% up to C$58,523 / 20.5% to C$117,045 / 26.0% to C$181,440 / 29.0% to C$258,482 / 33.0% over C$258,482).",
      "Canada Revenue Agency (CRA) — Indexation Adjustment for 2026 Basic Personal Amount (Max C$16,452 up to C$181,440, linear taper to Min C$14,829 at C$258,482+).",
      "CRA & Revenu Québec 2026 Statutory Payroll Caps — CPP Tier 1 5.95% (C$3,500–C$74,600, max C$4,230.45), QPP 6.30% (max C$4,479.30), CPP2/QPP2 4.00% (C$74,600–C$85,000, max C$416.00), EI 1.63% up to C$68,900 (max C$1,123.07; QC 1.30% max C$895.70), QPIP 0.43% up to C$103,000 (max C$442.90)."
    ],
    "exclusions": [
      "Models pure annual taxable income for federal and provincial/territorial income tax (excluding Canada Employment Amount, CPP/EI tax credits, RRSP deductions, dividend/capital-gains credits, and custom TD1 claims).",
      "Excludes Alternative Minimum Tax (AMT), provincial low-income tax reductions (such as Ontario/BC/QC surtax or low-income reductions), and employer health levies."
    ],
    "assumptions": [
      "All CAD amounts are computed in exact integer cents (1 CAD = 100 cents) with HALF_UP rounding to 2 decimal places per bracket and line item.",
      "Quebec 16.5% federal abatement is reported separately (`qcFedAbatementCad`) so `netFedTaxCad` always reflects pure CRA federal basic tax after BPA while `fedTaxPayableCad` reflects federal tax payable after abatement."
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
      "id": "ca-prov-tax-2026",
      "from": "2026-01-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "ca2026"
    }
  ],
  "format": {
    "currency": "CAD",
    "moneyDigits": 2,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "taxableIncomeCad",
      "type": "money",
      "min": "0",
      "max": "500000000",
      "default": "100000.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "province",
      "type": "enum",
      "options": [
        "ON",
        "BC",
        "AB",
        "QC",
        "MB",
        "SK",
        "NB",
        "NS",
        "PE",
        "NL",
        "YT",
        "NT",
        "NU"
      ],
      "default": "ON",
      "privacy": "private",
      "required": true
    },
    {
      "id": "payFrequency",
      "type": "enum",
      "options": [
        "26",
        "24",
        "12",
        "52"
      ],
      "default": "26",
      "privacy": "private",
      "required": true
    },
    {
      "id": "includePayrollCaps",
      "type": "enum",
      "options": [
        "yes",
        "no"
      ],
      "default": "yes",
      "privacy": "private",
      "required": true
    }
  ],
  "presets": [
    {
      "id": "on100k",
      "kind": "official",
      "values": {
        "taxableIncomeCad": "100000.00",
        "province": "ON",
        "payFrequency": "26",
        "includePayrollCaps": "yes"
      }
    },
    {
      "id": "bc120k",
      "kind": "official",
      "values": {
        "taxableIncomeCad": "120000.00",
        "province": "BC",
        "payFrequency": "26",
        "includePayrollCaps": "yes"
      }
    },
    {
      "id": "qc95k",
      "kind": "official",
      "values": {
        "taxableIncomeCad": "95000.00",
        "province": "QC",
        "payFrequency": "26",
        "includePayrollCaps": "yes"
      }
    },
    {
      "id": "ab260k",
      "kind": "official",
      "values": {
        "taxableIncomeCad": "260000.00",
        "province": "AB",
        "payFrequency": "12",
        "includePayrollCaps": "yes"
      }
    }
  ],
  "params": {
    "ca2026": {
      "fedBrackets": [
        {
          "upTo": "5852300",
          "rateNum": "1400"
        },
        {
          "upTo": "11704500",
          "rateNum": "2050"
        },
        {
          "upTo": "18144000",
          "rateNum": "2600"
        },
        {
          "upTo": "25848200",
          "rateNum": "2900"
        },
        {
          "upTo": null,
          "rateNum": "3300"
        }
      ],
      "fedCreditRateBps": "1400",
      "fedBpaMaxCents": "1645200",
      "fedBpaDeltaCents": "162300",
      "fedBpaPhaseStartCents": "18144000",
      "fedBpaPhaseSpanCents": "7704200",
      "qcAbatementRateBps": "1650",
      "onSurtaxTier1Cents": "581800",
      "onSurtaxRate1Bps": "2000",
      "onSurtaxTier2Cents": "744600",
      "onSurtaxRate2Bps": "3600",
      "onHealthPremiumTiers": [
        {
          "upTo": "2000000",
          "rateNum": "0"
        },
        {
          "upTo": "2500000",
          "rateNum": "600"
        },
        {
          "upTo": "3600000",
          "rateNum": "0"
        },
        {
          "upTo": "3850000",
          "rateNum": "600"
        },
        {
          "upTo": "4800000",
          "rateNum": "0"
        },
        {
          "upTo": "4860000",
          "rateNum": "2500"
        },
        {
          "upTo": "7200000",
          "rateNum": "0"
        },
        {
          "upTo": "7260000",
          "rateNum": "2500"
        },
        {
          "upTo": "20000000",
          "rateNum": "0"
        },
        {
          "upTo": "20060000",
          "rateNum": "2500"
        },
        {
          "upTo": null,
          "rateNum": "0"
        }
      ],
      "mbBpaMaxCents": "1578000",
      "mbBpaPhaseStartCents": "20000000",
      "mbBpaPhaseSpanCents": "20000000",
      "cppYbeCents": "350000",
      "cppYmpeCents": "7460000",
      "cppYampeCents": "8500000",
      "cppRate1Bps": "595",
      "qppRate1Bps": "630",
      "cppRate2Bps": "400",
      "eiMieCents": "6890000",
      "eiRateBps": "163",
      "eiQcRateBps": "130",
      "qpipMieCents": "10300000",
      "qpipRateBps": "43",
      "freqTable": {
        "12": {
          "periods": "12"
        },
        "24": {
          "periods": "24"
        },
        "26": {
          "periods": "26"
        },
        "52": {
          "periods": "52"
        }
      },
      "provTable": {
        "ON": {
          "bpaCents": "1298900",
          "creditRateBps": "505",
          "brackets": [
            {
              "upTo": "5389100",
              "rateNum": "505"
            },
            {
              "upTo": "10778500",
              "rateNum": "915"
            },
            {
              "upTo": "15000000",
              "rateNum": "1116"
            },
            {
              "upTo": "22000000",
              "rateNum": "1216"
            },
            {
              "upTo": null,
              "rateNum": "1316"
            }
          ]
        },
        "BC": {
          "bpaCents": "1321600",
          "creditRateBps": "560",
          "brackets": [
            {
              "upTo": "5036300",
              "rateNum": "560"
            },
            {
              "upTo": "10072800",
              "rateNum": "770"
            },
            {
              "upTo": "11564800",
              "rateNum": "1050"
            },
            {
              "upTo": "14043000",
              "rateNum": "1229"
            },
            {
              "upTo": "19040500",
              "rateNum": "1470"
            },
            {
              "upTo": "26554500",
              "rateNum": "1680"
            },
            {
              "upTo": null,
              "rateNum": "2050"
            }
          ]
        },
        "AB": {
          "bpaCents": "2276900",
          "creditRateBps": "800",
          "brackets": [
            {
              "upTo": "6120000",
              "rateNum": "800"
            },
            {
              "upTo": "15425900",
              "rateNum": "1000"
            },
            {
              "upTo": "18511100",
              "rateNum": "1200"
            },
            {
              "upTo": "24681300",
              "rateNum": "1300"
            },
            {
              "upTo": "37022000",
              "rateNum": "1400"
            },
            {
              "upTo": null,
              "rateNum": "1500"
            }
          ]
        },
        "QC": {
          "bpaCents": "1895200",
          "creditRateBps": "1400",
          "brackets": [
            {
              "upTo": "5434500",
              "rateNum": "1400"
            },
            {
              "upTo": "10868000",
              "rateNum": "1900"
            },
            {
              "upTo": "13224500",
              "rateNum": "2400"
            },
            {
              "upTo": null,
              "rateNum": "2575"
            }
          ]
        },
        "MB": {
          "bpaCents": "1578000",
          "creditRateBps": "1080",
          "brackets": [
            {
              "upTo": "4700000",
              "rateNum": "1080"
            },
            {
              "upTo": "10000000",
              "rateNum": "1275"
            },
            {
              "upTo": null,
              "rateNum": "1740"
            }
          ]
        },
        "SK": {
          "bpaCents": "2038100",
          "creditRateBps": "1050",
          "brackets": [
            {
              "upTo": "5453200",
              "rateNum": "1050"
            },
            {
              "upTo": "15580500",
              "rateNum": "1250"
            },
            {
              "upTo": null,
              "rateNum": "1450"
            }
          ]
        },
        "NB": {
          "bpaCents": "1366400",
          "creditRateBps": "940",
          "brackets": [
            {
              "upTo": "5233300",
              "rateNum": "940"
            },
            {
              "upTo": "10466600",
              "rateNum": "1400"
            },
            {
              "upTo": "19386100",
              "rateNum": "1600"
            },
            {
              "upTo": null,
              "rateNum": "1950"
            }
          ]
        },
        "NS": {
          "bpaCents": "1193200",
          "creditRateBps": "879",
          "brackets": [
            {
              "upTo": "3099500",
              "rateNum": "879"
            },
            {
              "upTo": "6199100",
              "rateNum": "1495"
            },
            {
              "upTo": "9741700",
              "rateNum": "1667"
            },
            {
              "upTo": "15712400",
              "rateNum": "1750"
            },
            {
              "upTo": null,
              "rateNum": "2100"
            }
          ]
        },
        "PE": {
          "bpaCents": "1500000",
          "creditRateBps": "950",
          "brackets": [
            {
              "upTo": "3392800",
              "rateNum": "950"
            },
            {
              "upTo": "6582000",
              "rateNum": "1347"
            },
            {
              "upTo": "10689000",
              "rateNum": "1660"
            },
            {
              "upTo": "14252000",
              "rateNum": "1762"
            },
            {
              "upTo": "20000000",
              "rateNum": "1900"
            },
            {
              "upTo": null,
              "rateNum": "2000"
            }
          ]
        },
        "NL": {
          "bpaCents": "1309400",
          "creditRateBps": "870",
          "brackets": [
            {
              "upTo": "4467800",
              "rateNum": "870"
            },
            {
              "upTo": "8935400",
              "rateNum": "1450"
            },
            {
              "upTo": "15952800",
              "rateNum": "1580"
            },
            {
              "upTo": "22334000",
              "rateNum": "1780"
            },
            {
              "upTo": "28531900",
              "rateNum": "1980"
            },
            {
              "upTo": "57063800",
              "rateNum": "2080"
            },
            {
              "upTo": "114127500",
              "rateNum": "2130"
            },
            {
              "upTo": null,
              "rateNum": "2180"
            }
          ]
        },
        "YT": {
          "bpaCents": "1645200",
          "creditRateBps": "640",
          "brackets": [
            {
              "upTo": "5852300",
              "rateNum": "640"
            },
            {
              "upTo": "11704500",
              "rateNum": "900"
            },
            {
              "upTo": "18144000",
              "rateNum": "1090"
            },
            {
              "upTo": "50000000",
              "rateNum": "1280"
            },
            {
              "upTo": null,
              "rateNum": "1500"
            }
          ]
        },
        "NT": {
          "bpaCents": "1819800",
          "creditRateBps": "590",
          "brackets": [
            {
              "upTo": "5300300",
              "rateNum": "590"
            },
            {
              "upTo": "10600900",
              "rateNum": "860"
            },
            {
              "upTo": "17234600",
              "rateNum": "1220"
            },
            {
              "upTo": null,
              "rateNum": "1405"
            }
          ]
        },
        "NU": {
          "bpaCents": "1965900",
          "creditRateBps": "400",
          "brackets": [
            {
              "upTo": "5580100",
              "rateNum": "400"
            },
            {
              "upTo": "11160200",
              "rateNum": "700"
            },
            {
              "upTo": "18143900",
              "rateNum": "900"
            },
            {
              "upTo": null,
              "rateNum": "1150"
            }
          ]
        }
      }
    }
  },
  "nodes": [
    {
      "id": "zero",
      "op": "const",
      "value": {
        "int": "0"
      }
    },
    {
      "id": "bpsDenom",
      "op": "const",
      "value": {
        "int": "10000"
      }
    },
    {
      "id": "isQC",
      "op": "logic.eq",
      "args": [
        "$in.province",
        "QC"
      ]
    },
    {
      "id": "isON",
      "op": "logic.eq",
      "args": [
        "$in.province",
        "ON"
      ]
    },
    {
      "id": "isMB",
      "op": "logic.eq",
      "args": [
        "$in.province",
        "MB"
      ]
    },
    {
      "id": "isYT",
      "op": "logic.eq",
      "args": [
        "$in.province",
        "YT"
      ]
    },
    {
      "id": "withPayroll",
      "op": "logic.eq",
      "args": [
        "$in.includePayrollCaps",
        "yes"
      ]
    },
    {
      "id": "hasIncome",
      "op": "logic.gt",
      "args": [
        "$in.taxableIncomeCad",
        "$n.zero"
      ]
    },
    {
      "id": "grossFedTaxCad",
      "op": "tier.progressive",
      "args": [
        "$in.taxableIncomeCad",
        "$p.fedBrackets"
      ],
      "rateDenominator": 10000,
      "roundAt": "perTier",
      "rounding": "HALF_UP"
    },
    {
      "id": "fedBpaExcessDiff",
      "op": "math.sub",
      "args": [
        "$in.taxableIncomeCad",
        "$p.fedBpaPhaseStartCents"
      ]
    },
    {
      "id": "fedBpaExcessPos",
      "op": "math.max",
      "args": [
        "$n.zero",
        "$n.fedBpaExcessDiff"
      ]
    },
    {
      "id": "fedBpaExcessClamped",
      "op": "math.min",
      "args": [
        "$n.fedBpaExcessPos",
        "$p.fedBpaPhaseSpanCents"
      ]
    },
    {
      "id": "fedBpaReduction",
      "op": "math.mulDivRound",
      "args": [
        "$n.fedBpaExcessClamped",
        "$p.fedBpaDeltaCents",
        "$p.fedBpaPhaseSpanCents"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "fedBpaCad",
      "op": "math.sub",
      "args": [
        "$p.fedBpaMaxCents",
        "$n.fedBpaReduction"
      ]
    },
    {
      "id": "fedBpaTapered",
      "op": "logic.gt",
      "args": [
        "$n.fedBpaReduction",
        "$n.zero"
      ]
    },
    {
      "id": "fedBpaCreditCad",
      "op": "math.mulDivRound",
      "args": [
        "$n.fedBpaCad",
        "$p.fedCreditRateBps",
        "$n.bpsDenom"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "netFedTaxRaw",
      "op": "math.sub",
      "args": [
        "$n.grossFedTaxCad",
        "$n.fedBpaCreditCad"
      ]
    },
    {
      "id": "netFedTaxCad",
      "op": "math.max",
      "args": [
        "$n.zero",
        "$n.netFedTaxRaw"
      ]
    },
    {
      "id": "qcFedAbatementRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.netFedTaxCad",
        "$p.qcAbatementRateBps",
        "$n.bpsDenom"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "qcFedAbatementCad",
      "op": "logic.if",
      "args": [
        "$n.isQC",
        "$n.qcFedAbatementRaw",
        "$n.zero"
      ]
    },
    {
      "id": "fedTaxPayableCad",
      "op": "math.sub",
      "args": [
        "$n.netFedTaxCad",
        "$n.qcFedAbatementCad"
      ]
    },
    {
      "id": "provBrackets",
      "op": "lookup.exact",
      "args": [
        "$p.provTable",
        "$in.province"
      ],
      "field": "brackets"
    },
    {
      "id": "provBaseBpa",
      "op": "lookup.exact",
      "args": [
        "$p.provTable",
        "$in.province"
      ],
      "field": "bpaCents"
    },
    {
      "id": "provCreditRateBps",
      "op": "lookup.exact",
      "args": [
        "$p.provTable",
        "$in.province"
      ],
      "field": "creditRateBps"
    },
    {
      "id": "grossProvTaxCad",
      "op": "tier.progressive",
      "args": [
        "$in.taxableIncomeCad",
        "$n.provBrackets"
      ],
      "rateDenominator": 10000,
      "roundAt": "perTier",
      "rounding": "HALF_UP"
    },
    {
      "id": "mbExcessDiff",
      "op": "math.sub",
      "args": [
        "$in.taxableIncomeCad",
        "$p.mbBpaPhaseStartCents"
      ]
    },
    {
      "id": "mbExcessPos",
      "op": "math.max",
      "args": [
        "$n.zero",
        "$n.mbExcessDiff"
      ]
    },
    {
      "id": "mbExcessClamped",
      "op": "math.min",
      "args": [
        "$n.mbExcessPos",
        "$p.mbBpaPhaseSpanCents"
      ]
    },
    {
      "id": "mbBpaReduction",
      "op": "math.mulDivRound",
      "args": [
        "$n.mbExcessClamped",
        "$p.mbBpaMaxCents",
        "$p.mbBpaPhaseSpanCents"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "mbBpaEffective",
      "op": "math.sub",
      "args": [
        "$p.mbBpaMaxCents",
        "$n.mbBpaReduction"
      ]
    },
    {
      "id": "provBpaAfterMb",
      "op": "logic.if",
      "args": [
        "$n.isMB",
        "$n.mbBpaEffective",
        "$n.provBaseBpa"
      ]
    },
    {
      "id": "provBpaRaw",
      "op": "logic.if",
      "args": [
        "$n.isYT",
        "$n.fedBpaCad",
        "$n.provBpaAfterMb"
      ]
    },
    {
      "id": "provBpaCad",
      "op": "math.add",
      "args": [
        "$n.provBpaRaw",
        "$n.zero"
      ]
    },
    {
      "id": "provBpaCreditCad",
      "op": "math.mulDivRound",
      "args": [
        "$n.provBpaCad",
        "$n.provCreditRateBps",
        "$n.bpsDenom"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "provBasicTaxRaw",
      "op": "math.sub",
      "args": [
        "$n.grossProvTaxCad",
        "$n.provBpaCreditCad"
      ]
    },
    {
      "id": "provBasicTaxCad",
      "op": "math.max",
      "args": [
        "$n.zero",
        "$n.provBasicTaxRaw"
      ]
    },
    {
      "id": "onSur1Diff",
      "op": "math.sub",
      "args": [
        "$n.provBasicTaxCad",
        "$p.onSurtaxTier1Cents"
      ]
    },
    {
      "id": "onSur1Base",
      "op": "math.max",
      "args": [
        "$n.zero",
        "$n.onSur1Diff"
      ]
    },
    {
      "id": "onSur1Cad",
      "op": "math.mulDivRound",
      "args": [
        "$n.onSur1Base",
        "$p.onSurtaxRate1Bps",
        "$n.bpsDenom"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "onSur2Diff",
      "op": "math.sub",
      "args": [
        "$n.provBasicTaxCad",
        "$p.onSurtaxTier2Cents"
      ]
    },
    {
      "id": "onSur2Base",
      "op": "math.max",
      "args": [
        "$n.zero",
        "$n.onSur2Diff"
      ]
    },
    {
      "id": "onSur2Cad",
      "op": "math.mulDivRound",
      "args": [
        "$n.onSur2Base",
        "$p.onSurtaxRate2Bps",
        "$n.bpsDenom"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "onSurtaxSum",
      "op": "math.add",
      "args": [
        "$n.onSur1Cad",
        "$n.onSur2Cad"
      ]
    },
    {
      "id": "onSurtaxCad",
      "op": "logic.if",
      "args": [
        "$n.isON",
        "$n.onSurtaxSum",
        "$n.zero"
      ]
    },
    {
      "id": "onOhpRaw",
      "op": "tier.progressive",
      "args": [
        "$in.taxableIncomeCad",
        "$p.onHealthPremiumTiers"
      ],
      "rateDenominator": 10000,
      "roundAt": "perTier",
      "rounding": "HALF_UP"
    },
    {
      "id": "onHealthPremiumCad",
      "op": "logic.if",
      "args": [
        "$n.isON",
        "$n.onOhpRaw",
        "$n.zero"
      ]
    },
    {
      "id": "provPlusSurtax",
      "op": "math.add",
      "args": [
        "$n.provBasicTaxCad",
        "$n.onSurtaxCad"
      ]
    },
    {
      "id": "provTaxPayableCad",
      "op": "math.add",
      "args": [
        "$n.provPlusSurtax",
        "$n.onHealthPremiumCad"
      ]
    },
    {
      "id": "totalIncomeTaxCad",
      "op": "math.add",
      "args": [
        "$n.fedTaxPayableCad",
        "$n.provTaxPayableCad"
      ]
    },
    {
      "id": "cpp1CappedIncome",
      "op": "math.min",
      "args": [
        "$in.taxableIncomeCad",
        "$p.cppYmpeCents"
      ]
    },
    {
      "id": "cpp1SubYbe",
      "op": "math.sub",
      "args": [
        "$n.cpp1CappedIncome",
        "$p.cppYbeCents"
      ]
    },
    {
      "id": "cpp1Pensionable",
      "op": "math.max",
      "args": [
        "$n.zero",
        "$n.cpp1SubYbe"
      ]
    },
    {
      "id": "pension1RateBps",
      "op": "logic.if",
      "args": [
        "$n.isQC",
        "$p.qppRate1Bps",
        "$p.cppRate1Bps"
      ]
    },
    {
      "id": "cpp1RawCad",
      "op": "math.mulDivRound",
      "args": [
        "$n.cpp1Pensionable",
        "$n.pension1RateBps",
        "$n.bpsDenom"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "cpp1Cad",
      "op": "logic.if",
      "args": [
        "$n.withPayroll",
        "$n.cpp1RawCad",
        "$n.zero"
      ]
    },
    {
      "id": "cpp2CappedIncome",
      "op": "math.min",
      "args": [
        "$in.taxableIncomeCad",
        "$p.cppYampeCents"
      ]
    },
    {
      "id": "cpp2SubYmpe",
      "op": "math.sub",
      "args": [
        "$n.cpp2CappedIncome",
        "$p.cppYmpeCents"
      ]
    },
    {
      "id": "cpp2Pensionable",
      "op": "math.max",
      "args": [
        "$n.zero",
        "$n.cpp2SubYmpe"
      ]
    },
    {
      "id": "cpp2RawCad",
      "op": "math.mulDivRound",
      "args": [
        "$n.cpp2Pensionable",
        "$p.cppRate2Bps",
        "$n.bpsDenom"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "cpp2Cad",
      "op": "logic.if",
      "args": [
        "$n.withPayroll",
        "$n.cpp2RawCad",
        "$n.zero"
      ]
    },
    {
      "id": "eiInsurable",
      "op": "math.min",
      "args": [
        "$in.taxableIncomeCad",
        "$p.eiMieCents"
      ]
    },
    {
      "id": "eiActiveRateBps",
      "op": "logic.if",
      "args": [
        "$n.isQC",
        "$p.eiQcRateBps",
        "$p.eiRateBps"
      ]
    },
    {
      "id": "eiRawCad",
      "op": "math.mulDivRound",
      "args": [
        "$n.eiInsurable",
        "$n.eiActiveRateBps",
        "$n.bpsDenom"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "eiCad",
      "op": "logic.if",
      "args": [
        "$n.withPayroll",
        "$n.eiRawCad",
        "$n.zero"
      ]
    },
    {
      "id": "qpipInsurable",
      "op": "math.min",
      "args": [
        "$in.taxableIncomeCad",
        "$p.qpipMieCents"
      ]
    },
    {
      "id": "qpipRawCad",
      "op": "math.mulDivRound",
      "args": [
        "$n.qpipInsurable",
        "$p.qpipRateBps",
        "$n.bpsDenom"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "withQcPayroll",
      "op": "logic.and",
      "args": [
        "$n.withPayroll",
        "$n.isQC"
      ]
    },
    {
      "id": "qpipCad",
      "op": "logic.if",
      "args": [
        "$n.withQcPayroll",
        "$n.qpipRawCad",
        "$n.zero"
      ]
    },
    {
      "id": "payrollCppSum",
      "op": "math.add",
      "args": [
        "$n.cpp1Cad",
        "$n.cpp2Cad"
      ]
    },
    {
      "id": "payrollEiQpip",
      "op": "math.add",
      "args": [
        "$n.eiCad",
        "$n.qpipCad"
      ]
    },
    {
      "id": "totalPayrollCad",
      "op": "math.add",
      "args": [
        "$n.payrollCppSum",
        "$n.payrollEiQpip"
      ]
    },
    {
      "id": "totalDeductionsCad",
      "op": "math.add",
      "args": [
        "$n.totalIncomeTaxCad",
        "$n.totalPayrollCad"
      ]
    },
    {
      "id": "netAnnualRaw",
      "op": "math.sub",
      "args": [
        "$in.taxableIncomeCad",
        "$n.totalDeductionsCad"
      ]
    },
    {
      "id": "netAnnualIncomeCad",
      "op": "math.max",
      "args": [
        "$n.zero",
        "$n.netAnnualRaw"
      ]
    },
    {
      "id": "payPeriods",
      "op": "lookup.exact",
      "args": [
        "$p.freqTable",
        "$in.payFrequency"
      ],
      "field": "periods"
    },
    {
      "id": "netPerPayCad",
      "op": "math.divRound",
      "args": [
        "$n.netAnnualIncomeCad",
        "$n.payPeriods"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "safeIncomeDenom",
      "op": "logic.if",
      "args": [
        "$n.hasIncome",
        "$in.taxableIncomeCad",
        "$n.bpsDenom"
      ]
    },
    {
      "id": "effTaxRateRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.totalIncomeTaxCad",
        "$n.bpsDenom",
        "$n.safeIncomeDenom"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "effectiveTaxRateBps",
      "op": "logic.if",
      "args": [
        "$n.hasIncome",
        "$n.effTaxRateRaw",
        "$n.zero"
      ]
    },
    {
      "id": "effTotalRateRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.totalDeductionsCad",
        "$n.bpsDenom",
        "$n.safeIncomeDenom"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "effectiveTotalRateBps",
      "op": "logic.if",
      "args": [
        "$n.hasIncome",
        "$n.effTotalRateRaw",
        "$n.zero"
      ]
    },
    {
      "id": "hitEiCap",
      "op": "logic.gte",
      "args": [
        "$in.taxableIncomeCad",
        "$p.eiMieCents"
      ]
    },
    {
      "id": "hitCpp1Cap",
      "op": "logic.gte",
      "args": [
        "$in.taxableIncomeCad",
        "$p.cppYmpeCents"
      ]
    },
    {
      "id": "hitCpp2Cap",
      "op": "logic.gte",
      "args": [
        "$in.taxableIncomeCad",
        "$p.cppYampeCents"
      ]
    }
  ],
  "outputs": [
    {
      "id": "netFedTaxCad",
      "ref": "$n.netFedTaxCad",
      "type": "money",
      "primary": true
    },
    {
      "id": "grossFedTaxCad",
      "ref": "$n.grossFedTaxCad",
      "type": "money",
      "primary": false
    },
    {
      "id": "fedBpaCad",
      "ref": "$n.fedBpaCad",
      "type": "money",
      "primary": false
    },
    {
      "id": "fedBpaCreditCad",
      "ref": "$n.fedBpaCreditCad",
      "type": "money",
      "primary": false
    },
    {
      "id": "fedBpaTapered",
      "ref": "$n.fedBpaTapered",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "qcFedAbatementCad",
      "ref": "$n.qcFedAbatementCad",
      "type": "money",
      "primary": false
    },
    {
      "id": "fedTaxPayableCad",
      "ref": "$n.fedTaxPayableCad",
      "type": "money",
      "primary": false
    },
    {
      "id": "grossProvTaxCad",
      "ref": "$n.grossProvTaxCad",
      "type": "money",
      "primary": false
    },
    {
      "id": "provBpaCad",
      "ref": "$n.provBpaCad",
      "type": "money",
      "primary": false
    },
    {
      "id": "provBasicTaxCad",
      "ref": "$n.provBasicTaxCad",
      "type": "money",
      "primary": false
    },
    {
      "id": "onSurtaxCad",
      "ref": "$n.onSurtaxCad",
      "type": "money",
      "primary": false
    },
    {
      "id": "onHealthPremiumCad",
      "ref": "$n.onHealthPremiumCad",
      "type": "money",
      "primary": false
    },
    {
      "id": "provTaxPayableCad",
      "ref": "$n.provTaxPayableCad",
      "type": "money",
      "primary": false
    },
    {
      "id": "totalIncomeTaxCad",
      "ref": "$n.totalIncomeTaxCad",
      "type": "money",
      "primary": false
    },
    {
      "id": "cpp1Cad",
      "ref": "$n.cpp1Cad",
      "type": "money",
      "primary": false
    },
    {
      "id": "cpp2Cad",
      "ref": "$n.cpp2Cad",
      "type": "money",
      "primary": false
    },
    {
      "id": "eiCad",
      "ref": "$n.eiCad",
      "type": "money",
      "primary": false
    },
    {
      "id": "qpipCad",
      "ref": "$n.qpipCad",
      "type": "money",
      "primary": false
    },
    {
      "id": "totalPayrollCad",
      "ref": "$n.totalPayrollCad",
      "type": "money",
      "primary": false
    },
    {
      "id": "totalDeductionsCad",
      "ref": "$n.totalDeductionsCad",
      "type": "money",
      "primary": false
    },
    {
      "id": "netAnnualIncomeCad",
      "ref": "$n.netAnnualIncomeCad",
      "type": "money",
      "primary": false
    },
    {
      "id": "netPerPayCad",
      "ref": "$n.netPerPayCad",
      "type": "money",
      "primary": false
    },
    {
      "id": "effectiveTaxRateBps",
      "ref": "$n.effectiveTaxRateBps",
      "type": "integer",
      "primary": false
    },
    {
      "id": "effectiveTotalRateBps",
      "ref": "$n.effectiveTotalRateBps",
      "type": "integer",
      "primary": false
    },
    {
      "id": "hitEiCap",
      "ref": "$n.hitEiCap",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "hitCpp1Cap",
      "ref": "$n.hitCpp1Cap",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "hitCpp2Cap",
      "ref": "$n.hitCpp2Cap",
      "type": "boolean",
      "primary": false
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
        "type": "advanced"
      },
      {
        "type": "kpi"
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
    ]
  },
  "oracles": {
    "file": "tools/oracles/index.json"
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
