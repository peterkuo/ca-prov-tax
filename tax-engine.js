'use strict';

// 2026 Canadian Federal & Provincial/Territorial Payroll & Income Tax Engine
// Sources: CRA T4127 (2026), Revenu Quebec (2026), Provincial/Territorial statutory rates (2026).

(function (root) {
  const TAX_YEAR = 2026;

  // 2026 Payroll Deduction Constants (CRA & Revenu Quebec)
  const PAYROLL_2026 = {
    cpp: {
      ybe: 3500,
      ympe: 74600,
      yampe: 85000,
      rate1: 0.0595,
      baseRate1: 0.0495,
      enhancedRate1: 0.01,
      max1: 4230.45,
      rate2: 0.04,
      max2: 416.00
    },
    qpp: {
      ybe: 3500,
      ympe: 74600,
      yampe: 85000,
      rate1: 0.0630,
      baseRate1: 0.0530,
      enhancedRate1: 0.01,
      max1: 4479.30,
      rate2: 0.04,
      max2: 416.00
    },
    ei: {
      mie: 68900,
      rate: 0.0163,
      max: 1123.07,
      qcRate: 0.0130,
      qcMax: 895.70
    },
    qpip: {
      mie: 103000,
      rate: 0.0043,
      max: 442.90
    }
  };

  // 2026 Federal Brackets & Credits
  const FEDERAL_2026 = {
    brackets: [
      [58523, 0.14],
      [117045, 0.205],
      [181440, 0.26],
      [258482, 0.29],
      [Infinity, 0.33]
    ],
    creditRate: 0.14,
    bpaMax: 16452,
    bpaMin: 14829,
    bpaPhaseStart: 181440,
    bpaPhaseEnd: 258482,
    employmentAmount: 1501,
    qcAbatementRate: 0.165
  };

  // 2026 Provincial / Territorial Tax Brackets & Basic Personal Amounts
  const PROVINCES_2026 = {
    ON: {
      code: 'ON',
      nameEn: 'Ontario',
      nameFr: 'Ontario',
      bpa: 12989,
      creditRate: 0.0505,
      brackets: [
        [53891, 0.0505],
        [107785, 0.0915],
        [150000, 0.1116],
        [220000, 0.1216],
        [Infinity, 0.1316]
      ],
      surtax: { tier1: 5818, rate1: 0.20, tier2: 7446, rate2: 0.36 }
    },
    BC: {
      code: 'BC',
      nameEn: 'British Columbia',
      nameFr: 'Colombie-Britannique',
      bpa: 13216,
      creditRate: 0.056,
      brackets: [
        [50363, 0.056],
        [100728, 0.077],
        [115648, 0.105],
        [140430, 0.1229],
        [190405, 0.147],
        [265545, 0.168],
        [Infinity, 0.205]
      ]
    },
    AB: {
      code: 'AB',
      nameEn: 'Alberta',
      nameFr: 'Alberta',
      bpa: 22769,
      creditRate: 0.08,
      brackets: [
        [61200, 0.08],
        [154259, 0.10],
        [185111, 0.12],
        [246813, 0.13],
        [370220, 0.14],
        [Infinity, 0.15]
      ]
    },
    QC: {
      code: 'QC',
      nameEn: 'Quebec',
      nameFr: 'Québec',
      bpa: 18952,
      creditRate: 0.14,
      workerDeductionMax: 1450,
      workerDeductionRate: 0.06,
      brackets: [
        [54345, 0.14],
        [108680, 0.19],
        [132245, 0.24],
        [Infinity, 0.2575]
      ]
    },
    MB: {
      code: 'MB',
      nameEn: 'Manitoba',
      nameFr: 'Manitoba',
      bpa: 15780,
      bpaPhaseStart: 200000,
      bpaPhaseEnd: 400000,
      creditRate: 0.108,
      brackets: [
        [47000, 0.108],
        [100000, 0.1275],
        [Infinity, 0.174]
      ]
    },
    SK: {
      code: 'SK',
      nameEn: 'Saskatchewan',
      nameFr: 'Saskatchewan',
      bpa: 20381,
      creditRate: 0.105,
      brackets: [
        [54532, 0.105],
        [155805, 0.125],
        [Infinity, 0.145]
      ]
    },
    NB: {
      code: 'NB',
      nameEn: 'New Brunswick',
      nameFr: 'Nouveau-Brunswick',
      bpa: 13664,
      creditRate: 0.094,
      brackets: [
        [52333, 0.094],
        [104666, 0.14],
        [193861, 0.16],
        [Infinity, 0.195]
      ]
    },
    NS: {
      code: 'NS',
      nameEn: 'Nova Scotia',
      nameFr: 'Nouvelle-Écosse',
      bpa: 11932,
      creditRate: 0.0879,
      brackets: [
        [30995, 0.0879],
        [61991, 0.1495],
        [97417, 0.1667],
        [157124, 0.175],
        [Infinity, 0.21]
      ]
    },
    PE: {
      code: 'PE',
      nameEn: 'Prince Edward Island',
      nameFr: 'Île-du-Prince-Édouard',
      bpa: 15000,
      creditRate: 0.095,
      brackets: [
        [33928, 0.095],
        [65820, 0.1347],
        [106890, 0.166],
        [142520, 0.1762],
        [200000, 0.19],
        [Infinity, 0.20]
      ]
    },
    NL: {
      code: 'NL',
      nameEn: 'Newfoundland and Labrador',
      nameFr: 'Terre-Neuve-et-Labrador',
      bpa: 13094,
      creditRate: 0.087,
      brackets: [
        [44678, 0.087],
        [89354, 0.145],
        [159528, 0.158],
        [223340, 0.178],
        [285319, 0.198],
        [570638, 0.208],
        [1141275, 0.213],
        [Infinity, 0.218]
      ]
    },
    YT: {
      code: 'YT',
      nameEn: 'Yukon',
      nameFr: 'Yukon',
      bpa: 16452,
      bpaMin: 14829,
      bpaPhaseStart: 181440,
      bpaPhaseEnd: 258482,
      employmentAmount: 1501,
      creditRate: 0.064,
      brackets: [
        [58523, 0.064],
        [117045, 0.09],
        [181440, 0.109],
        [500000, 0.128],
        [Infinity, 0.15]
      ]
    },
    NT: {
      code: 'NT',
      nameEn: 'Northwest Territories',
      nameFr: 'Territoires du Nord-Ouest',
      bpa: 18198,
      creditRate: 0.059,
      brackets: [
        [53003, 0.059],
        [106009, 0.086],
        [172346, 0.122],
        [Infinity, 0.1405]
      ]
    },
    NU: {
      code: 'NU',
      nameEn: 'Nunavut',
      nameFr: 'Nunavut',
      bpa: 19659,
      creditRate: 0.04,
      brackets: [
        [55801, 0.04],
        [111602, 0.07],
        [181439, 0.09],
        [Infinity, 0.115]
      ]
    }
  };

  const FREQUENCIES = [26, 24, 12, 52];

  const roundCents = n => Math.round((Number(n) + Number.EPSILON) * 100) / 100;
  const floorCents = n => Math.floor((Number(n) + 1e-9) * 100) / 100;

  function calcBrackets(income, brackets) {
    if (income <= 0) return 0;
    let tax = 0;
    let prev = 0;
    for (const [limit, rate] of brackets) {
      if (income <= prev) break;
      const slice = Math.min(income, limit) - prev;
      if (slice > 0) tax += slice * rate;
      prev = limit;
    }
    return tax;
  }

  function calcOntarioHealthPremium(taxableIncome) {
    const ti = Math.max(0, taxableIncome);
    if (ti <= 20000) return 0;
    if (ti <= 25000) return Math.min(300, 0.06 * (ti - 20000));
    if (ti <= 36000) return 300;
    if (ti <= 38500) return Math.min(450, 300 + 0.06 * (ti - 36000));
    if (ti <= 48000) return 450;
    if (ti <= 48600) return Math.min(600, 450 + 0.25 * (ti - 48000));
    if (ti <= 72000) return 600;
    if (ti <= 72600) return Math.min(750, 600 + 0.25 * (ti - 72000));
    if (ti <= 200000) return 750;
    if (ti <= 200600) return Math.min(900, 750 + 0.25 * (ti - 200000));
    return 900;
  }

  function calcFederalBpa(netIncome) {
    const { bpaMax, bpaMin, bpaPhaseStart, bpaPhaseEnd } = FEDERAL_2026;
    if (netIncome <= bpaPhaseStart) return bpaMax;
    if (netIncome >= bpaPhaseEnd) return bpaMin;
    const ratio = (netIncome - bpaPhaseStart) / (bpaPhaseEnd - bpaPhaseStart);
    return bpaMax - (bpaMax - bpaMin) * ratio;
  }

  function calcProvinceBpa(prov, netIncome) {
    if (prov.code === 'YT') {
      return calcFederalBpa(netIncome);
    }
    if (prov.code === 'MB') {
      if (netIncome <= prov.bpaPhaseStart) return prov.bpa;
      if (netIncome >= prov.bpaPhaseEnd) return 0;
      const ratio = (netIncome - prov.bpaPhaseStart) / (prov.bpaPhaseEnd - prov.bpaPhaseStart);
      return prov.bpa * (1 - ratio);
    }
    return prov.bpa;
  }

  // Compute exact 2026 calendar month (1..12) for pay period k (1..frequency)
  function payPeriodMonth(periodIndex, frequency) {
    if (frequency === 12) return periodIndex;
    if (frequency === 24) return Math.ceil(periodIndex / 2);
    if (frequency === 26) {
      // Standard 2026 bi-weekly Friday anchor: Jan 9, 2026 (26 paydays within 2026)
      const dt = new Date(Date.UTC(2026, 0, 9 + (periodIndex - 1) * 14));
      return dt.getUTCMonth() + 1;
    }
    if (frequency === 52) {
      // Standard 2026 weekly Friday anchor: Jan 2, 2026 (52 paydays within 2026)
      const dt = new Date(Date.UTC(2026, 0, 2 + (periodIndex - 1) * 7));
      return dt.getUTCMonth() + 1;
    }
    return Math.min(12, Math.floor(((periodIndex - 1) * 12) / frequency) + 1);
  }

  function firstPeriodForStartMonth(startMonth, frequency) {
    const m = Math.max(1, Math.min(12, Math.trunc(Number(startMonth) || 1)));
    for (let k = 1; k <= frequency; k++) {
      if (payPeriodMonth(k, frequency) >= m) return k;
    }
    return frequency;
  }

  function calculatePaycheckSchedule(rawInput = {}) {
    const salary = Math.max(0, Math.min(5000000, Number(rawInput.salary) || 0));
    const provCode = Object.hasOwn(PROVINCES_2026, rawInput.province) ? rawInput.province : 'ON';
    const prov = PROVINCES_2026[provCode];
    const frequency = FREQUENCIES.includes(Number(rawInput.frequency)) ? Number(rawInput.frequency) : 26;
    const rrspPct = Math.max(0, Math.min(30, Number(rawInput.rrspPct) || 0));
    const startMonth = Math.max(1, Math.min(12, Math.trunc(Number(rawInput.startMonth) || 1)));

    const isQC = provCode === 'QC';
    const pension = isQC ? PAYROLL_2026.qpp : PAYROLL_2026.cpp;
    const eiRate = isQC ? PAYROLL_2026.ei.qcRate : PAYROLL_2026.ei.rate;
    const eiMax = isQC ? PAYROLL_2026.ei.qcMax : PAYROLL_2026.ei.max;

    const firstPeriod = firstPeriodForStartMonth(startMonth, frequency);
    const activePeriods = frequency - firstPeriod + 1;
    const grossPerPay = roundCents(salary / frequency);
    const rrspPerPay = roundCents(grossPerPay * (rrspPct / 100));

    // Per-pay basic exemption for Tier 1 CPP/QPP (CRA drops 3rd decimal)
    const exemptionPerPay = floorCents(pension.ybe / frequency);

    let remCpp1 = pension.max1;
    let remCpp2 = pension.max2;
    let remEi = eiMax;
    let remQpip = isQC ? PAYROLL_2026.qpip.max : 0;
    let cumGross = 0;

    let cpp1MaxEvent = null;
    let cpp2StartEvent = null;
    let cpp2MaxEvent = null;
    let eiMaxEvent = null;
    let qpipMaxEvent = null;

    const periods = [];
    let totalGross = 0;
    let totalRrsp = 0;
    let totalCpp1 = 0;
    let totalCpp2 = 0;
    let totalEi = 0;
    let totalQpip = 0;

    for (let k = firstPeriod; k <= frequency; k++) {
      const month = payPeriodMonth(k, frequency);
      const prevGross = cumGross;
      const nextGross = roundCents(prevGross + grossPerPay);
      cumGross = nextGross;

      // 1. Tier 1 CPP / QPP
      const rawCpp1 = Math.max(0, roundCents((grossPerPay - exemptionPerPay) * pension.rate1));
      const cpp1 = remCpp1 > 0 ? Math.min(remCpp1, rawCpp1) : 0;
      remCpp1 = roundCents(remCpp1 - cpp1);
      if (cpp1 > 0 && remCpp1 <= 0.01 && !cpp1MaxEvent) {
        cpp1MaxEvent = { period: k, activeSeq: k - firstPeriod + 1, month };
      }

      // 2. Tier 2 CPP2 / QPP2 (earnings between $74,600 and $85,000)
      const bandEarnings = Math.max(0, Math.min(nextGross, pension.yampe) - Math.max(prevGross, pension.ympe));
      const rawCpp2 = roundCents(bandEarnings * pension.rate2);
      const cpp2 = remCpp2 > 0 ? Math.min(remCpp2, rawCpp2) : 0;
      if (cpp2 > 0 && !cpp2StartEvent) {
        cpp2StartEvent = { period: k, activeSeq: k - firstPeriod + 1, month };
      }
      remCpp2 = roundCents(remCpp2 - cpp2);
      if (cpp2 > 0 && remCpp2 <= 0.01 && !cpp2MaxEvent) {
        cpp2MaxEvent = { period: k, activeSeq: k - firstPeriod + 1, month };
      }

      // 3. EI
      const rawEi = roundCents(grossPerPay * eiRate);
      const ei = remEi > 0 ? Math.min(remEi, rawEi) : 0;
      remEi = roundCents(remEi - ei);
      if (ei > 0 && remEi <= 0.01 && !eiMaxEvent) {
        eiMaxEvent = { period: k, activeSeq: k - firstPeriod + 1, month };
      }

      // 4. QPIP (Quebec only)
      let qpip = 0;
      if (isQC) {
        const rawQpip = roundCents(grossPerPay * PAYROLL_2026.qpip.rate);
        qpip = remQpip > 0 ? Math.min(remQpip, rawQpip) : 0;
        remQpip = roundCents(remQpip - qpip);
        if (qpip > 0 && remQpip <= 0.01 && !qpipMaxEvent) {
          qpipMaxEvent = { period: k, activeSeq: k - firstPeriod + 1, month };
        }
      }

      totalGross = roundCents(totalGross + grossPerPay);
      totalRrsp = roundCents(totalRrsp + rrspPerPay);
      totalCpp1 = roundCents(totalCpp1 + cpp1);
      totalCpp2 = roundCents(totalCpp2 + cpp2);
      totalEi = roundCents(totalEi + ei);
      totalQpip = roundCents(totalQpip + qpip);

      periods.push({
        period: k,
        activeSeq: k - firstPeriod + 1,
        month,
        gross: grossPerPay,
        rrsp: rrspPerPay,
        cpp1,
        cpp2,
        ei,
        qpip
      });
    }

    // Annual Income Tax Calculation (Federal + Provincial/Territorial)
    // Enhanced CPP/QPP (1.00% tier 1 + 100% of tier 2) + RRSP are deductions from net/taxable income.
    const cpp1BasePortion = roundCents(totalCpp1 * (pension.baseRate1 / pension.rate1));
    const cpp1EnhancedPortion = roundCents(totalCpp1 - cpp1BasePortion);
    const enhancedPensionDeduction = roundCents(cpp1EnhancedPortion + totalCpp2);

    const netIncomeForTax = Math.max(0, totalGross - totalRrsp - enhancedPensionDeduction);
    const fedTaxableIncome = netIncomeForTax;
    const qcWorkerDeduction = isQC ? Math.min(prov.workerDeductionMax, totalGross * prov.workerDeductionRate) : 0;
    const provTaxableIncome = Math.max(0, netIncomeForTax - qcWorkerDeduction);

    // Federal tax
    const fedBpa = calcFederalBpa(netIncomeForTax);
    const fedEmploymentCredit = Math.min(totalGross, FEDERAL_2026.employmentAmount);
    const fedCreditBase = fedBpa + fedEmploymentCredit + cpp1BasePortion + totalEi + totalQpip;
    const fedBasicTax = Math.max(0, calcBrackets(fedTaxableIncome, FEDERAL_2026.brackets) - fedCreditBase * FEDERAL_2026.creditRate);
    const annualFedTax = roundCents(isQC ? fedBasicTax * (1 - FEDERAL_2026.qcAbatementRate) : fedBasicTax);

    // Provincial / Territorial tax
    const provBpa = calcProvinceBpa(prov, netIncomeForTax);
    const provEmploymentCredit = prov.employmentAmount ? Math.min(totalGross, prov.employmentAmount) : 0;
    const provCreditBase = provBpa + provEmploymentCredit + cpp1BasePortion + totalEi + totalQpip;
    let provBasicTax = Math.max(0, calcBrackets(provTaxableIncome, prov.brackets) - provCreditBase * prov.creditRate);

    let provSurtax = 0;
    if (prov.surtax) {
      if (provBasicTax > prov.surtax.tier1) {
        provSurtax += (provBasicTax - prov.surtax.tier1) * prov.surtax.rate1;
      }
      if (provBasicTax > prov.surtax.tier2) {
        provSurtax += (provBasicTax - prov.surtax.tier2) * prov.surtax.rate2;
      }
    }
    const ontarioHealthPremium = provCode === 'ON' ? calcOntarioHealthPremium(provTaxableIncome) : 0;
    const annualProvTax = roundCents(provBasicTax + provSurtax + ontarioHealthPremium);

    // CRA annualized withholding allocates tax evenly across active pay periods
    const fedTaxPerPay = activePeriods > 0 ? roundCents(annualFedTax / activePeriods) : 0;
    const provTaxPerPay = activePeriods > 0 ? roundCents(annualProvTax / activePeriods) : 0;

    let totalFedTax = 0;
    let totalProvTax = 0;
    let totalNet = 0;

    for (let i = 0; i < periods.length; i++) {
      const p = periods[i];
      const isLast = i === periods.length - 1;
      const fedTax = isLast ? Math.max(0, roundCents(annualFedTax - totalFedTax)) : fedTaxPerPay;
      const provTax = isLast ? Math.max(0, roundCents(annualProvTax - totalProvTax)) : provTaxPerPay;
      const net = roundCents(p.gross - p.rrsp - fedTax - provTax - p.cpp1 - p.cpp2 - p.ei - p.qpip);
      p.fedTax = fedTax;
      p.provTax = provTax;
      p.net = net;
      totalFedTax = roundCents(totalFedTax + fedTax);
      totalProvTax = roundCents(totalProvTax + provTax);
      totalNet = roundCents(totalNet + net);
    }

    // Aggregate 12-month view
    const months = Array.from({ length: 12 }, (_, idx) => ({
      month: idx + 1,
      payCount: 0,
      gross: 0,
      rrsp: 0,
      fedTax: 0,
      provTax: 0,
      cpp1: 0,
      cpp2: 0,
      ei: 0,
      qpip: 0,
      net: 0,
      events: []
    }));

    for (const p of periods) {
      const m = months[p.month - 1];
      m.payCount += 1;
      m.gross = roundCents(m.gross + p.gross);
      m.rrsp = roundCents(m.rrsp + p.rrsp);
      m.fedTax = roundCents(m.fedTax + p.fedTax);
      m.provTax = roundCents(m.provTax + p.provTax);
      m.cpp1 = roundCents(m.cpp1 + p.cpp1);
      m.cpp2 = roundCents(m.cpp2 + p.cpp2);
      m.ei = roundCents(m.ei + p.ei);
      m.qpip = roundCents(m.qpip + p.qpip);
      m.net = roundCents(m.net + p.net);
    }
    if (eiMaxEvent) months[eiMaxEvent.month - 1].events.push('ei');
    if (cpp1MaxEvent) months[cpp1MaxEvent.month - 1].events.push('cpp1');
    if (cpp2MaxEvent) months[cpp2MaxEvent.month - 1].events.push('cpp2');
    if (qpipMaxEvent) months[qpipMaxEvent.month - 1].events.push('qpip');

    // Representative paycheque snapshots
    const initialPay = periods[0] || { gross: 0, rrsp: 0, fedTax: 0, provTax: 0, cpp1: 0, cpp2: 0, ei: 0, qpip: 0, net: 0 };
    const afterEiPay = eiMaxEvent
      ? (periods.find(p => p.period > eiMaxEvent.period) || periods[periods.length - 1])
      : initialPay;
    const lastPayrollMaxPeriod = Math.max(
      eiMaxEvent?.period || 0,
      cpp1MaxEvent?.period || 0,
      cpp2MaxEvent?.period || 0,
      qpipMaxEvent?.period || 0
    );
    const postMaxPay = lastPayrollMaxPeriod > 0
      ? (periods.find(p => p.period > lastPayrollMaxPeriod) || periods[periods.length - 1])
      : initialPay;

    // Steady-state post-max boost per paycheque (even if maxed on final period, show full relief potential vs initial)
    const steadyPostMaxNet = roundCents(
      initialPay.gross - initialPay.rrsp - initialPay.fedTax - initialPay.provTax -
      (cpp1MaxEvent ? 0 : initialPay.cpp1) -
      (eiMaxEvent ? 0 : initialPay.ei) -
      (qpipMaxEvent ? 0 : initialPay.qpip)
    );
    const hasPostMaxBoost = Boolean(eiMaxEvent || cpp1MaxEvent || cpp2MaxEvent || qpipMaxEvent) &&
      (lastPayrollMaxPeriod < frequency) &&
      (postMaxPay.net > initialPay.net + 0.5);

    const totalDeductions = roundCents(totalFedTax + totalProvTax + totalCpp1 + totalCpp2 + totalEi + totalQpip);
    const effectiveRate = totalGross > 0 ? (totalDeductions / totalGross) * 100 : 0;

    return {
      year: TAX_YEAR,
      input: {
        salary,
        province: provCode,
        frequency,
        rrspPct,
        startMonth,
        firstPeriod,
        activePeriods
      },
      isQC,
      pensionLabel: isQC ? 'QPP' : 'CPP',
      pension2Label: isQC ? 'QPP2' : 'CPP2',
      caps: {
        eiMax,
        cpp1Max: pension.max1,
        cpp2Max: pension.max2,
        qpipMax: isQC ? PAYROLL_2026.qpip.max : 0,
        ympe: pension.ympe,
        yampe: pension.yampe,
        eiMie: PAYROLL_2026.ei.mie,
        qpipMie: PAYROLL_2026.qpip.mie
      },
      events: {
        ei: eiMaxEvent,
        cpp1: cpp1MaxEvent,
        cpp2Start: cpp2StartEvent,
        cpp2: cpp2MaxEvent,
        qpip: qpipMaxEvent
      },
      snapshots: {
        initial: initialPay,
        afterEi: afterEiPay,
        postMax: postMaxPay,
        steadyPostMaxNet,
        hasPostMaxBoost,
        boostPerPay: hasPostMaxBoost ? roundCents(postMaxPay.net - initialPay.net) : 0,
        annual: {
          gross: totalGross,
          rrsp: totalRrsp,
          fedTax: totalFedTax,
          provTax: totalProvTax,
          cpp1: totalCpp1,
          cpp2: totalCpp2,
          ei: totalEi,
          qpip: totalQpip,
          net: totalNet,
          totalDeductions,
          effectiveRate
        }
      },
      periods,
      months
    };
  }

  const api = {
    TAX_YEAR,
    PAYROLL_2026,
    FEDERAL_2026,
    PROVINCES_2026,
    FREQUENCIES,
    payPeriodMonth,
    calculatePaycheckSchedule
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.CanadaTax = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
