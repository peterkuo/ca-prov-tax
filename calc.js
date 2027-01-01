/* Auto-generated single-engine calc.js by webapp-kit/tools/compile-calc.mjs (v1.2).
 * Source of truth: tools/calculator-kit/descriptor.json -> calc-descriptor.js + calc-kit.js.
 */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.caProvTaxCalc = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, (root) => {
  'use strict';

  const CK = (typeof module === 'object' && module.exports)
    ? require('./calc-kit.js')
    : root.CalculatorKit;
  const DESC = (typeof module === 'object' && module.exports)
    ? require('./calc-descriptor.js')
    : root.CalculatorDescriptor;

  if (!CK || !DESC) {
    throw new Error('ca-prov-tax: calc-kit.js and calc-descriptor.js must be loaded before calc.js');
  }

  const engine = CK.createCalculatorEngine(DESC);

  const LAW_META = Object.freeze({
    ruleSetId: "ca-prov-tax-2026",
    region: "CA",
    taxYear: 2026,
    effectiveFrom: "2026-01-01",
    effectiveTo: "2026-12-31",
    reviewDue: "2027-01-15",
    authority: "Canada Revenue Agency (CRA) — 2026 Federal Income Tax Brackets (14.0% Lowest Rate, C$16,452–C$14,829 BPA), 13 Provincial/Territorial Schedules, Ontario Surtax & OHP, Quebec 16.5% Abatement & 2026 CPP/QPP/CPP2/EI/QPIP Caps",
    officialUrl: "https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/canadian-income-tax-rates-individuals-current-previous-years.html",
    currency: "CAD",
    timeZone: "America/Toronto"
  });

  const STORAGE_KEYS = Object.freeze({
    stateV2: 'ca-prov-tax-state-v2',
    mirrorV2: 'ca-prov-tax-mirror-v2',
    optIn: 'ca-prov-tax-optin-v2',
    optInGen: 'ca-prov-tax-optingen-v2',
    lang: 'ca-prov-tax-lang-v1'
  });

  const DEFAULTS = Object.freeze({
  "taxableIncomeCad": "100000.00",
  "province": "ON",
  "payFrequency": "26",
  "includePayrollCaps": "yes"
});

  const PRESETS = Object.freeze({
  "on100k": {
    "taxableIncomeCad": "100000.00",
    "province": "ON",
    "payFrequency": "26",
    "includePayrollCaps": "yes"
  },
  "bc120k": {
    "taxableIncomeCad": "120000.00",
    "province": "BC",
    "payFrequency": "26",
    "includePayrollCaps": "yes"
  },
  "qc95k": {
    "taxableIncomeCad": "95000.00",
    "province": "QC",
    "payFrequency": "26",
    "includePayrollCaps": "yes"
  },
  "ab260k": {
    "taxableIncomeCad": "260000.00",
    "province": "AB",
    "payFrequency": "12",
    "includePayrollCaps": "yes"
  }
});

  const DEFAULT_EVAL_DATE = '2026-06-01';

  function createDefaultRuntimeState() {
    return { ...DEFAULTS };
  }

  function normalizeOutputVal(v) {
    if (typeof v === 'bigint') {
      const n = Number(v);
      return Number.isSafeInteger(n) ? n : v.toString();
    }
    return v;
  }

  function evaluate(input, options) {
    if (!input || typeof input !== 'object' || Array.isArray(input)) {
      return { ok: false, reason: 'invalid-input', errorField: null, errors: [] };
    }
    const evalDate = (options && Object.prototype.hasOwnProperty.call(options, 'evaluationDate') && options.evaluationDate !== undefined)
      ? options.evaluationDate
      : DEFAULT_EVAL_DATE;

    const res = engine.evaluate(input, { evaluationDate: evalDate });
    if (!res || !res.actionsAllowed) {
      const firstErr = Array.isArray(res?.errors) && res.errors.length ? res.errors[0] : null;
      return {
        ok: false,
        reason: res?.reason || firstErr?.code || 'validation-error',
        errorField: res?.errorField || firstErr?.field || (res?.reason === 'invalid-evaluation-date' ? 'evaluationDate' : null),
        errors: res?.errors || []
      };
    }

    const out = {
      ok: true,
      ruleSetId: res.snapshot.ruleSetId,
      evaluationDate: res.snapshot.evaluationDate
    };
    for (const [k, v] of Object.entries(res.snapshot.outputs || {})) {
      out[k] = normalizeOutputVal(v);
    }
    return out;
  }

  function evaluateRuntimeWithDrafts(state, drafts, options) {
    const merged = { ...(state || DEFAULTS), ...(drafts || {}) };
    return evaluate(merged, options);
  }

  function isValidStateV2(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return false;
    for (const k of Object.keys(DEFAULTS)) {
      if (!Object.prototype.hasOwnProperty.call(raw, k)) return false;
      if (typeof raw[k] !== 'string' && typeof raw[k] !== 'number') return false;
    }
    return evaluate(raw).ok === true;
  }

  return Object.freeze({
    LAW_META,
    STORAGE_KEYS,
    DEFAULTS,
    PRESETS,
    DEFAULT_EVAL_DATE,
    createDefaultRuntimeState,
    isValidStateV2,
    compute: evaluate,
    computeCaProvTax: evaluate,
    evaluateRuntimeWithDrafts
  });
});
