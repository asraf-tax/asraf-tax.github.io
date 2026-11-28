import React, { useState, useMemo } from 'react';
import {
  Calculator,
  RotateCcw,
  ArrowUpRight,
  Scale,
  AlertTriangle,
  CheckCircle2,
  SlidersHorizontal,
} from 'lucide-react';

export type CalcFilingStatus = 'SINGLE' | 'MFJ' | 'MFS' | 'HOH' | 'QSS';

interface TaxCalculatorProps {
  onJumpToNode: (nodeId: string) => void;
}

interface CalcInputs {
  filingStatus: CalcFilingStatus;
  mfsLivedTogether: boolean;
  spouseItemizes: boolean;
  ageUnder59Half: boolean;
  tpAge65Plus: boolean;
  spAge65Plus: boolean;

  // Taxpayer Income
  tpW2Wages: number;
  tpPreTax401kHsa: number; // Reduces W-2 Box 1 already or shown as adjustment note; we treat W-2 input as Box 1 + optional pre-tax deduction simulator
  tpSchedC: number;
  tpSchedE: number; // positive = profit, negative = loss
  tpOrdIntDiv: number;
  tpQualDiv: number;
  tpStcg: number;
  tpLtcg: number;
  tpEarly401kDist: number;
  tp401kPenaltyExempt: boolean;
  tpSsBenefits: number;

  // Taxpayer Adjustments & Deductions
  tpIraHsaDeduction: number;
  tpStudentLoanInt: number;
  tpItemized: number;
  tpWithholding: number;

  // Spouse Income (used in MFJ & MFJ vs MFS comparison)
  spW2Wages: number;
  spSchedC: number;
  spOrdIntDiv: number;
  spQualDiv: number;
  spLtcg: number;
  spEarly401kDist: number;
  spSsBenefits: number;
  spIraHsaDeduction: number;
  spStudentLoanInt: number;
  spItemized: number;
  spWithholding: number;

  // Dependents & Credits
  qualifyingChildrenUnder17: number;
  otherDependents: number;
  childCareExpenses: number;
  aotcStudents: number;
}

const DEFAULT_INPUTS: CalcInputs = {
  filingStatus: 'MFJ',
  mfsLivedTogether: true,
  spouseItemizes: false,
  ageUnder59Half: true,
  tpAge65Plus: false,
  spAge65Plus: false,

  tpW2Wages: 95000,
  tpPreTax401kHsa: 0,
  tpSchedC: 0,
  tpSchedE: 0,
  tpOrdIntDiv: 2400,
  tpQualDiv: 1800,
  tpStcg: 0,
  tpLtcg: 8000,
  tpEarly401kDist: 0,
  tp401kPenaltyExempt: false,
  tpSsBenefits: 0,

  tpIraHsaDeduction: 0,
  tpStudentLoanInt: 1800,
  tpItemized: 14000,
  tpWithholding: 11500,

  spW2Wages: 72000,
  spSchedC: 0,
  spOrdIntDiv: 800,
  spQualDiv: 600,
  spLtcg: 0,
  spEarly401kDist: 0,
  spSsBenefits: 0,
  spIraHsaDeduction: 0,
  spStudentLoanInt: 0,
  spItemized: 10000,
  spWithholding: 7800,

  qualifyingChildrenUnder17: 1,
  otherDependents: 0,
  childCareExpenses: 3000,
  aotcStudents: 0,
};

interface PresetScenario {
  id: string;
  label: string;
  subtitle: string;
  inputs: CalcInputs;
}

const PRESETS: PresetScenario[] = [
  {
    id: 'married_compare',
    label: 'MFJ vs MFS Dual Income',
    subtitle: 'Married couple with 1 child, Student Loan & Child Care',
    inputs: { ...DEFAULT_INPUTS },
  },
  {
    id: 'age35_401k',
    label: 'Age 35 (18-Yr 401k Cash-out)',
    subtitle: '$75k W-2 + $40k 401(k) cash-out (<59½ 10% Form 5329 penalty)',
    inputs: {
      ...DEFAULT_INPUTS,
      filingStatus: 'SINGLE',
      ageUnder59Half: true,
      tpW2Wages: 75000,
      tpOrdIntDiv: 600,
      tpQualDiv: 0,
      tpLtcg: 0,
      tpEarly401kDist: 40000,
      tp401kPenaltyExempt: false,
      tpStudentLoanInt: 0,
      tpItemized: 0,
      tpWithholding: 13000,
      spW2Wages: 0,
      spOrdIntDiv: 0,
      spQualDiv: 0,
      spItemized: 0,
      spWithholding: 0,
      qualifyingChildrenUnder17: 0,
      childCareExpenses: 0,
    },
  },
  {
    id: 'freelancer_qbi',
    label: 'Freelancer Sched C + QBI + SE',
    subtitle: 'HOH parent, $110k Schedule C profit + $12k Rental Profit',
    inputs: {
      ...DEFAULT_INPUTS,
      filingStatus: 'HOH',
      ageUnder59Half: true,
      tpW2Wages: 0,
      tpSchedC: 110000,
      tpSchedE: 12000,
      tpOrdIntDiv: 1200,
      tpQualDiv: 900,
      tpLtcg: 5000,
      tpIraHsaDeduction: 4300,
      tpStudentLoanInt: 0,
      tpItemized: 15000,
      tpWithholding: 18000,
      spW2Wages: 0,
      spOrdIntDiv: 0,
      spQualDiv: 0,
      spItemized: 0,
      spWithholding: 0,
      qualifyingChildrenUnder17: 1,
      childCareExpenses: 3600,
    },
  },
  {
    id: 'retired_ss_rental',
    label: 'Retired 65+ (SS + Rental Loss)',
    subtitle: 'MFJ Age 65+, $48k Social Security, -$18k Rental Loss, LTCG',
    inputs: {
      ...DEFAULT_INPUTS,
      filingStatus: 'MFJ',
      ageUnder59Half: false,
      tpAge65Plus: true,
      spAge65Plus: true,
      tpW2Wages: 0,
      tpSchedE: -18000,
      tpOrdIntDiv: 6000,
      tpQualDiv: 14000,
      tpLtcg: 25000,
      tpSsBenefits: 28000,
      tpStudentLoanInt: 0,
      tpItemized: 18000,
      tpWithholding: 4500,
      spW2Wages: 0,
      spOrdIntDiv: 2000,
      spQualDiv: 4000,
      spSsBenefits: 20000,
      spItemized: 0,
      spWithholding: 1500,
      qualifyingChildrenUnder17: 0,
      childCareExpenses: 0,
    },
  },
];

// 2026 Federal Ordinary Tax Brackets (Rev. Proc. 2025-32 / OBBBA)
const ORDINARY_BRACKETS_2026: Record<
  CalcFilingStatus,
  Array<{ upTo: number; rate: number }>
> = {
  SINGLE: [
    { upTo: 12400, rate: 0.1 },
    { upTo: 50400, rate: 0.12 },
    { upTo: 105700, rate: 0.22 },
    { upTo: 201775, rate: 0.24 },
    { upTo: 256225, rate: 0.32 },
    { upTo: 640600, rate: 0.35 },
    { upTo: Infinity, rate: 0.37 },
  ],
  MFS: [
    { upTo: 12400, rate: 0.1 },
    { upTo: 50400, rate: 0.12 },
    { upTo: 105700, rate: 0.22 },
    { upTo: 201775, rate: 0.24 },
    { upTo: 256225, rate: 0.32 },
    { upTo: 384350, rate: 0.35 },
    { upTo: Infinity, rate: 0.37 },
  ],
  HOH: [
    { upTo: 17700, rate: 0.1 },
    { upTo: 67450, rate: 0.12 },
    { upTo: 105700, rate: 0.22 },
    { upTo: 201750, rate: 0.24 },
    { upTo: 256200, rate: 0.32 },
    { upTo: 640600, rate: 0.35 },
    { upTo: Infinity, rate: 0.37 },
  ],
  MFJ: [
    { upTo: 24800, rate: 0.1 },
    { upTo: 100800, rate: 0.12 },
    { upTo: 211400, rate: 0.22 },
    { upTo: 403550, rate: 0.24 },
    { upTo: 512450, rate: 0.32 },
    { upTo: 768700, rate: 0.35 },
    { upTo: Infinity, rate: 0.37 },
  ],
  QSS: [
    { upTo: 24800, rate: 0.1 },
    { upTo: 100800, rate: 0.12 },
    { upTo: 211400, rate: 0.22 },
    { upTo: 403550, rate: 0.24 },
    { upTo: 512450, rate: 0.32 },
    { upTo: 768700, rate: 0.35 },
    { upTo: Infinity, rate: 0.37 },
  ],
};

// 2026 LTCG / Qualified Dividends Thresholds
const LTCG_BRACKETS_2026: Record<
  CalcFilingStatus,
  { zeroUpTo: number; fifteenUpTo: number }
> = {
  SINGLE: { zeroUpTo: 49450, fifteenUpTo: 545500 },
  MFS: { zeroUpTo: 49450, fifteenUpTo: 306850 },
  HOH: { zeroUpTo: 66200, fifteenUpTo: 579600 },
  MFJ: { zeroUpTo: 98900, fifteenUpTo: 613700 },
  QSS: { zeroUpTo: 98900, fifteenUpTo: 613700 },
};

const STD_DED_2026: Record<CalcFilingStatus, number> = {
  SINGLE: 16100,
  MFS: 16100,
  HOH: 24150,
  MFJ: 32200,
  QSS: 32200,
};

const SS_WAGE_BASE_2026 = 184500;

interface SingleReturnCalc {
  status: CalcFilingStatus;
  w2Taxable: number;
  schedCProfit: number;
  ordIntDiv: number;
  qualDiv: number;
  early401kDist: number;
  schedEAllowed: number;
  schedEDisallowedCarryforward: number;
  capGainLossAllowed: number;
  capLossCarryforward: number;
  preferentialCapInc: number;
  taxableSS: number;
  grossIncome: number;
  deductibleSE: number;
  studentLoanAllowed: number;
  iraHsaAllowed: number;
  totalAdjustments: number;
  agi: number;
  stdDeduction: number;
  itemizedUsed: number;
  deductionUsed: number;
  deductionType: 'Standard' | 'Itemized' | 'Itemized (MFS Lock)';
  qbiDeduction: number;
  taxableIncome: number;
  ordinaryTaxable: number;
  ordinaryTax: number;
  bracketBreakdown: Array<{ rate: number; taxableSlice: number; tax: number }>;
  marginalRate: number;
  ltcgTax: number;
  seTax: number;
  addlMedicareTax: number;
  niitTax: number;
  early401kPenalty: number;
  nonRefundableCredits: number;
  refundableCredits: number;
  ctcTotal: number;
  odcTotal: number;
  careCredit: number;
  aotcTotal: number;
  totalTax: number;
  withholding: number;
  refundOrDue: number; // positive = refund, negative = balance due
  effectiveRate: number;
  alerts: string[];
}

function computeReturn(params: {
  status: CalcFilingStatus;
  mfsLivedTogether: boolean;
  spouseItemizes: boolean;
  ageUnder59Half: boolean;
  tpAge65Plus: boolean;
  spAge65Plus: boolean;
  w2Wages: number;
  preTax401kHsa: number;
  schedC: number;
  schedE: number;
  ordIntDiv: number;
  qualDiv: number;
  stcg: number;
  ltcg: number;
  early401kDist: number;
  penaltyExempt401k: boolean;
  ssBenefits: number;
  iraHsaDeduction: number;
  studentLoanInt: number;
  itemized: number;
  withholding: number;
  qualifyingChildrenUnder17: number;
  otherDependents: number;
  childCareExpenses: number;
  aotcStudents: number;
}): SingleReturnCalc {
  const {
    status,
    mfsLivedTogether,
    spouseItemizes,
    ageUnder59Half,
    tpAge65Plus,
    spAge65Plus,
    w2Wages,
    preTax401kHsa,
    schedC,
    schedE,
    ordIntDiv,
    qualDiv,
    stcg,
    ltcg,
    early401kDist,
    penaltyExempt401k,
    ssBenefits,
    iraHsaDeduction,
    studentLoanInt,
    itemized,
    withholding,
    qualifyingChildrenUnder17,
    otherDependents,
    childCareExpenses,
    aotcStudents,
  } = params;

  const alerts: string[] = [];

  const w2Taxable = Math.max(0, w2Wages - preTax401kHsa);
  const schedCProfit = schedC;

  // 1. Self-Employment Tax (Schedule SE)
  let seTax = 0;
  let deductibleSE = 0;
  if (schedCProfit >= 400) {
    const seBase = schedCProfit * 0.9235;
    const ssRoom = Math.max(0, SS_WAGE_BASE_2026 - w2Wages);
    const ssPortion = Math.min(seBase, ssRoom) * 0.124;
    const medicarePortion = seBase * 0.029;
    seTax = ssPortion + medicarePortion;
    deductibleSE = seTax * 0.5;
  }

  // 2. Capital Gains & Losses (Schedule D)
  const netCapital = stcg + ltcg;
  const maxCapLoss = status === 'MFS' ? -1500 : -3000;
  let capGainLossAllowed = netCapital;
  let capLossCarryforward = 0;
  if (netCapital < maxCapLoss) {
    capGainLossAllowed = maxCapLoss;
    capLossCarryforward = Math.abs(netCapital - maxCapLoss);
    alerts.push(
      `Capital Loss সীমা (${status === 'MFS' ? '$1,500 MFS' : '$3,000'}): $${Math.round(capLossCarryforward).toLocaleString()} পরবর্তী বছরে Carryforward হবে।`
    );
  }
  // Preferential capital income portion (Net LTCG if overall net gain is positive + Qualified Dividends)
  const netLtcgEligible =
    netCapital > 0 && ltcg > 0 ? Math.min(netCapital, ltcg) : 0;
  const preferentialCapInc = Math.max(0, netLtcgEligible) + Math.max(0, qualDiv);

  // 3. Preliminary MAGI before Rental & SS for passive loss & SS checks
  const baseOtherIncome =
    w2Taxable +
    schedCProfit +
    ordIntDiv +
    qualDiv +
    capGainLossAllowed +
    early401kDist;

  // 4. Rental (Schedule E) Profit or Passive Loss Allowance
  let schedEAllowed = schedE;
  let schedEDisallowedCarryforward = 0;
  if (schedE < 0) {
    const prelimMagiForRental = Math.max(0, baseOtherIncome - deductibleSE - iraHsaDeduction);
    if (status === 'MFS' && mfsLivedTogether) {
      schedEAllowed = 0;
      schedEDisallowedCarryforward = Math.abs(schedE);
      alerts.push(
        `MFS Trap (Rental Loss): একসাথে থাকলে Rental Active Loss allowance $0 — পুরো $${Math.round(schedEDisallowedCarryforward).toLocaleString()} passive loss suspended!`
      );
    } else {
      const maxAllowance = status === 'MFS' ? 12500 : 25000;
      const phaseStart = status === 'MFS' ? 50000 : 100000;
      const reduction = Math.max(0, (prelimMagiForRental - phaseStart) * 0.5);
      const allowance = Math.max(0, maxAllowance - reduction);
      const absLoss = Math.abs(schedE);
      const allowedLoss = Math.min(absLoss, allowance);
      schedEAllowed = -allowedLoss;
      schedEDisallowedCarryforward = absLoss - allowedLoss;
      if (schedEDisallowedCarryforward > 0) {
        alerts.push(
          `Rental Passive Loss Phaseout: MAGI সীমার কারণে $${Math.round(schedEDisallowedCarryforward).toLocaleString()} loss suspended (Form 8582 Carryforward)।`
        );
      }
    }
  }

  // 5. Taxable Social Security (Pub 915)
  let taxableSS = 0;
  if (ssBenefits > 0) {
    const otherIncBeforeSS = Math.max(
      0,
      baseOtherIncome + schedEAllowed - deductibleSE - iraHsaDeduction
    );
    const provisional = otherIncBeforeSS + 0.5 * ssBenefits;
    if (status === 'MFS' && mfsLivedTogether) {
      taxableSS = Math.min(0.85 * ssBenefits, 0.85 * provisional);
      alerts.push(
        `MFS Trap (Social Security): একসাথে থাকলে base $0 — প্রথম ডলার থেকেই ৮৫% পর্যন্ত Social Security taxable!`
      );
    } else {
      const base1 = status === 'MFJ' ? 32000 : 25000;
      const base2 = status === 'MFJ' ? 44000 : 34000;
      if (provisional > base1) {
        const tier1 = Math.min(0.5 * ssBenefits, 0.5 * (Math.min(provisional, base2) - base1));
        const tier2 =
          provisional > base2
            ? Math.min(
                0.85 * ssBenefits,
                tier1 + 0.85 * (provisional - base2)
              )
            : tier1;
        taxableSS = Math.max(0, Math.min(0.85 * ssBenefits, tier2));
      }
    }
  }

  // 6. Gross Income & Adjustments -> AGI
  const grossIncome =
    baseOtherIncome + schedEAllowed + taxableSS;

  const iraHsaAllowed = Math.max(0, iraHsaDeduction);

  // Student Loan Interest ($2,500 cap; $0 if MFS)
  let studentLoanAllowed = 0;
  if (studentLoanInt > 0) {
    if (status === 'MFS') {
      studentLoanAllowed = 0;
      alerts.push(
        'MFS Trap (Student Loan): MFS status-এ Student Loan Interest deduction ($2,500 পর্যন্ত) সম্পূর্ণ $0।'
      );
    } else {
      const preStudentMagi = Math.max(0, grossIncome - deductibleSE - iraHsaAllowed);
      const rawCap = Math.min(2500, studentLoanInt);
      const slStart = status === 'MFJ' ? 170000 : 85000;
      const slRange = status === 'MFJ' ? 30000 : 15000;
      const phaseFactor = Math.min(1, Math.max(0, (preStudentMagi - slStart) / slRange));
      studentLoanAllowed = rawCap * (1 - phaseFactor);
    }
  }

  const totalAdjustments = deductibleSE + iraHsaAllowed + studentLoanAllowed;
  const agi = Math.max(0, grossIncome - totalAdjustments);

  // 7. Standard vs Itemized Deduction
  const extraPerCond = status === 'SINGLE' || status === 'HOH' ? 2050 : 1650;
  const ageConditions =
    (tpAge65Plus ? 1 : 0) + (status === 'MFJ' && spAge65Plus ? 1 : 0);
  let stdDeduction = STD_DED_2026[status] + ageConditions * extraPerCond;

  let itemizedUsed = Math.max(0, itemized);
  let deductionUsed = stdDeduction;
  let deductionType: 'Standard' | 'Itemized' | 'Itemized (MFS Lock)' = 'Standard';

  if (status === 'MFS' && spouseItemizes) {
    stdDeduction = 0;
    deductionUsed = itemizedUsed;
    deductionType = 'Itemized (MFS Lock)';
    alerts.push(
      'MFS Trap (Standard Deduction Lock): আপনার Spouse Itemize করায় আপনার Standard Deduction $0 হয়ে গেছে — Itemized ব্যবহার বাধ্যতামূলক!'
    );
  } else if (itemizedUsed > stdDeduction) {
    deductionUsed = itemizedUsed;
    deductionType = 'Itemized';
  }

  // 8. QBI Deduction (§199A) — simplified 20% of qualified business income
  let qbiDeduction = 0;
  const netBizIncome = Math.max(0, schedCProfit - deductibleSE);
  if (netBizIncome > 0) {
    const preQbiTaxable = Math.max(0, agi - deductionUsed);
    const ordinaryPortionPreQbi = Math.max(0, preQbiTaxable - preferentialCapInc);
    qbiDeduction = Math.min(0.2 * netBizIncome, 0.2 * ordinaryPortionPreQbi);
    const qbiThreshold = status === 'MFJ' || status === 'QSS' ? 403550 : 201750;
    if (preQbiTaxable > qbiThreshold) {
      alerts.push(
        'QBI Phaseout Notice: Taxable income threshold ছাড়িয়েছে — SSTB/W-2 wage limitation প্রযোজ্য হতে পারে।'
      );
    }
  }

  const taxableIncome = Math.max(0, agi - deductionUsed - qbiDeduction);
  const ordinaryTaxable = Math.max(0, taxableIncome - preferentialCapInc);
  const actualPreferential = Math.max(0, taxableIncome - ordinaryTaxable);

  // 9. Ordinary Income Tax by 2026 Brackets
  const brackets = ORDINARY_BRACKETS_2026[status];
  let prevCap = 0;
  let ordinaryTax = 0;
  let marginalRate = 0.1;
  const bracketBreakdown: Array<{ rate: number; taxableSlice: number; tax: number }> = [];

  for (const b of brackets) {
    if (ordinaryTaxable > prevCap) {
      const slice = Math.min(ordinaryTaxable, b.upTo) - prevCap;
      const sliceTax = slice * b.rate;
      ordinaryTax += sliceTax;
      marginalRate = b.rate;
      bracketBreakdown.push({ rate: b.rate, taxableSlice: slice, tax: sliceTax });
      prevCap = b.upTo;
    } else {
      break;
    }
  }

  // 10. LTCG & Qualified Dividends Tax (stacked on top of ordinaryTaxable)
  let ltcgTax = 0;
  if (actualPreferential > 0) {
    const ltcgThresholds = LTCG_BRACKETS_2026[status];
    const start = ordinaryTaxable;
    const end = taxableIncome;

    const zeroEnd = Math.min(end, ltcgThresholds.zeroUpTo);
    const inZero = Math.max(0, zeroEnd - start);

    const fifteenStart = Math.max(start, ltcgThresholds.zeroUpTo);
    const fifteenEnd = Math.min(end, ltcgThresholds.fifteenUpTo);
    const inFifteen = Math.max(0, fifteenEnd - fifteenStart);

    const twentyStart = Math.max(start, ltcgThresholds.fifteenUpTo);
    const inTwenty = Math.max(0, end - twentyStart);

    ltcgTax = inZero * 0 + inFifteen * 0.15 + inTwenty * 0.2;
  }

  // 11. Additional Medicare Tax (0.9% Form 8959)
  const addlMedThreshold =
    status === 'MFJ' ? 250000 : status === 'MFS' ? 125000 : 200000;
  const totalMedicareEarned = w2Wages + Math.max(0, schedCProfit * 0.9235);
  const addlMedicareTax =
    Math.max(0, totalMedicareEarned - addlMedThreshold) * 0.009;

  // 12. Net Investment Income Tax (3.8% NIIT Form 8960)
  const niitThreshold =
    status === 'MFJ' || status === 'QSS'
      ? 250000
      : status === 'MFS'
      ? 125000
      : 200000;
  const nii =
    Math.max(0, ordIntDiv) +
    Math.max(0, qualDiv) +
    Math.max(0, schedEAllowed) +
    Math.max(0, capGainLossAllowed);
  const niitTax =
    agi > niitThreshold ? 0.038 * Math.min(nii, agi - niitThreshold) : 0;

  // 13. Early 401(k) Distribution 10% Penalty (Form 5329)
  let early401kPenalty = 0;
  if (early401kDist > 0 && ageUnder59Half && !penaltyExempt401k) {
    early401kPenalty = early401kDist * 0.1;
    alerts.push(
      `Form 5329 Trap (10% Penalty): বয়স ৫৯½-এর নিচে Early 401(k) cash-out-এ $${Math.round(early401kPenalty).toLocaleString()} extra penalty (১০%) যুক্ত হয়েছে! চাকরির মেয়াদ ১৮ বছর হলেও এই penalty মাফ হয় না।`
    );
  }

  // 14. Credits (CTC $2,200, ODC $500, Child Care, AOTC)
  const incomeTaxBeforeCredits = ordinaryTax + ltcgTax;

  // CTC + ODC phaseout ($200k / $400k MFJ)
  const ctcThreshold = status === 'MFJ' ? 400000 : 200000;
  const ctcExcessThousands = Math.ceil(Math.max(0, agi - ctcThreshold) / 1000);
  const ctcPhaseout = ctcExcessThousands * 50;
  const rawCtcAndOdc =
    qualifyingChildrenUnder17 * 2200 + otherDependents * 500;
  const allowedCtcAndOdc = Math.max(0, rawCtcAndOdc - ctcPhaseout);
  const ctcShare =
    rawCtcAndOdc > 0
      ? allowedCtcAndOdc * ((qualifyingChildrenUnder17 * 2200) / rawCtcAndOdc)
      : 0;
  const odcTotal = allowedCtcAndOdc - ctcShare;

  // Child Care Credit (Form 2441): $0 if MFS living together
  let careCredit = 0;
  if (childCareExpenses > 0 && qualifyingChildrenUnder17 > 0) {
    if (status === 'MFS' && mfsLivedTogether) {
      alerts.push(
        'MFS Trap (Child Care Credit): MFS status-এ একসাথে থাকলে Form 2441 Child Care Credit $0!'
      );
    } else {
      const cap = qualifyingChildrenUnder17 >= 2 ? 6000 : 3000;
      const eligibleExp = Math.min(childCareExpenses, cap);
      const rate =
        agi <= 15000
          ? 0.35
          : Math.max(0.2, 0.35 - Math.ceil((agi - 15000) / 2000) * 0.01);
      careCredit = eligibleExp * rate;
    }
  }

  // AOTC (Education Form 8863): $0 if MFS
  let aotcTotal = 0;
  if (aotcStudents > 0) {
    if (status === 'MFS') {
      alerts.push(
        'MFS Trap (Education Credit): MFS status-এ AOTC ($2,500 পর্যন্ত) সম্পূর্ণ অযোগ্য ($0)!'
      );
    } else {
      const phaseStart = status === 'MFJ' ? 160000 : 80000;
      const phaseRange = status === 'MFJ' ? 20000 : 10000;
      const factor = 1 - Math.min(1, Math.max(0, (agi - phaseStart) / phaseRange));
      aotcTotal = aotcStudents * 2500 * factor;
    }
  }

  const aotcRefundable = aotcTotal * 0.4;
  const aotcNonRefundable = aotcTotal - aotcRefundable;

  // Apply non-refundable credits against incomeTaxBeforeCredits
  const maxNonRef = incomeTaxBeforeCredits;
  const nonRefCandidate = odcTotal + careCredit + aotcNonRefundable + ctcShare;
  const nonRefundableCredits = Math.min(maxNonRef, nonRefCandidate);

  // Simplified ACTC (Refundable CTC up to $1,700 per qualifying child if earned income > $2,500)
  const remainingCtc = Math.max(0, nonRefCandidate - nonRefundableCredits);
  const earnedIncomeForActc = Math.max(0, w2Taxable + Math.max(0, schedCProfit - deductibleSE));
  const actcCap = Math.min(
    qualifyingChildrenUnder17 * 1700,
    Math.max(0, (earnedIncomeForActc - 2500) * 0.15)
  );
  const ctcRefundable = Math.min(remainingCtc, ctcShare, actcCap);
  const ctcTotal = Math.min(ctcShare, nonRefundableCredits + ctcRefundable);
  const refundableCredits = aotcRefundable + ctcRefundable;

  const incomeTaxAfterNonRef = Math.max(0, incomeTaxBeforeCredits - nonRefundableCredits);
  const otherTaxes = seTax + addlMedicareTax + niitTax + early401kPenalty;
  const totalTaxBeforeRefundable = incomeTaxAfterNonRef + otherTaxes;
  const totalTax = totalTaxBeforeRefundable - refundableCredits;

  const refundOrDue = withholding - totalTax;
  const effectiveRate = grossIncome > 0 ? Math.max(0, (totalTax / grossIncome) * 100) : 0;

  return {
    status,
    w2Taxable,
    schedCProfit,
    ordIntDiv,
    qualDiv,
    early401kDist,
    schedEAllowed,
    schedEDisallowedCarryforward,
    capGainLossAllowed,
    capLossCarryforward,
    preferentialCapInc: actualPreferential,
    taxableSS,
    grossIncome,
    deductibleSE,
    studentLoanAllowed,
    iraHsaAllowed,
    totalAdjustments,
    agi,
    stdDeduction,
    itemizedUsed,
    deductionUsed,
    deductionType,
    qbiDeduction,
    taxableIncome,
    ordinaryTaxable,
    ordinaryTax,
    bracketBreakdown,
    marginalRate,
    ltcgTax,
    seTax,
    addlMedicareTax,
    niitTax,
    early401kPenalty,
    nonRefundableCredits,
    refundableCredits,
    ctcTotal,
    odcTotal,
    careCredit,
    aotcTotal,
    totalTax,
    withholding,
    refundOrDue,
    effectiveRate,
    alerts,
  };
}

const fmt = (val: number): string => {
  const rounded = Math.round(val);
  const abs = Math.abs(rounded).toLocaleString('en-US');
  return rounded < 0 ? `-$${abs}` : `$${abs}`;
};

export const TaxCalculator: React.FC<TaxCalculatorProps> = ({ onJumpToNode }) => {
  const [inputs, setInputs] = useState<CalcInputs>(DEFAULT_INPUTS);
  const [activePresetId, setActivePresetId] = useState<string>('married_compare');

  const isMarriedView = inputs.filingStatus === 'MFJ' || inputs.filingStatus === 'MFS';

  const setNum = (field: keyof CalcInputs, raw: string) => {
    const parsed = raw === '' || raw === '-' ? 0 : Number(raw);
    if (!Number.isNaN(parsed)) {
      setInputs((prev) => ({ ...prev, [field]: parsed }));
      setActivePresetId('');
    }
  };

  const applyPreset = (p: PresetScenario) => {
    setInputs(p.inputs);
    setActivePresetId(p.id);
  };

  // Primary Return Calculation
  const mainCalc = useMemo(() => {
    if (inputs.filingStatus === 'MFJ') {
      return computeReturn({
        status: 'MFJ',
        mfsLivedTogether: inputs.mfsLivedTogether,
        spouseItemizes: false,
        ageUnder59Half: inputs.ageUnder59Half,
        tpAge65Plus: inputs.tpAge65Plus,
        spAge65Plus: inputs.spAge65Plus,
        w2Wages: inputs.tpW2Wages + inputs.spW2Wages,
        preTax401kHsa: inputs.tpPreTax401kHsa,
        schedC: inputs.tpSchedC + inputs.spSchedC,
        schedE: inputs.tpSchedE,
        ordIntDiv: inputs.tpOrdIntDiv + inputs.spOrdIntDiv,
        qualDiv: inputs.tpQualDiv + inputs.spQualDiv,
        stcg: inputs.tpStcg,
        ltcg: inputs.tpLtcg + inputs.spLtcg,
        early401kDist: inputs.tpEarly401kDist + inputs.spEarly401kDist,
        penaltyExempt401k: inputs.tp401kPenaltyExempt,
        ssBenefits: inputs.tpSsBenefits + inputs.spSsBenefits,
        iraHsaDeduction: inputs.tpIraHsaDeduction + inputs.spIraHsaDeduction,
        studentLoanInt: inputs.tpStudentLoanInt + inputs.spStudentLoanInt,
        itemized: inputs.tpItemized + inputs.spItemized,
        withholding: inputs.tpWithholding + inputs.spWithholding,
        qualifyingChildrenUnder17: inputs.qualifyingChildrenUnder17,
        otherDependents: inputs.otherDependents,
        childCareExpenses: inputs.childCareExpenses,
        aotcStudents: inputs.aotcStudents,
      });
    }

    return computeReturn({
      status: inputs.filingStatus,
      mfsLivedTogether: inputs.mfsLivedTogether,
      spouseItemizes: inputs.spouseItemizes,
      ageUnder59Half: inputs.ageUnder59Half,
      tpAge65Plus: inputs.tpAge65Plus,
      spAge65Plus: inputs.spAge65Plus,
      w2Wages: inputs.tpW2Wages,
      preTax401kHsa: inputs.tpPreTax401kHsa,
      schedC: inputs.tpSchedC,
      schedE: inputs.tpSchedE,
      ordIntDiv: inputs.tpOrdIntDiv,
      qualDiv: inputs.tpQualDiv,
      stcg: inputs.tpStcg,
      ltcg: inputs.tpLtcg,
      early401kDist: inputs.tpEarly401kDist,
      penaltyExempt401k: inputs.tp401kPenaltyExempt,
      ssBenefits: inputs.tpSsBenefits,
      iraHsaDeduction: inputs.tpIraHsaDeduction,
      studentLoanInt: inputs.tpStudentLoanInt,
      itemized: inputs.tpItemized,
      withholding: inputs.tpWithholding,
      qualifyingChildrenUnder17: inputs.qualifyingChildrenUnder17,
      otherDependents: inputs.otherDependents,
      childCareExpenses: inputs.childCareExpenses,
      aotcStudents: inputs.aotcStudents,
    });
  }, [inputs]);

  // Live MFJ vs MFS Comparison (when Married)
  const mfjVsMfs = useMemo(() => {
    if (!isMarriedView) return null;

    const mfj = computeReturn({
      status: 'MFJ',
      mfsLivedTogether: inputs.mfsLivedTogether,
      spouseItemizes: false,
      ageUnder59Half: inputs.ageUnder59Half,
      tpAge65Plus: inputs.tpAge65Plus,
      spAge65Plus: inputs.spAge65Plus,
      w2Wages: inputs.tpW2Wages + inputs.spW2Wages,
      preTax401kHsa: inputs.tpPreTax401kHsa,
      schedC: inputs.tpSchedC + inputs.spSchedC,
      schedE: inputs.tpSchedE,
      ordIntDiv: inputs.tpOrdIntDiv + inputs.spOrdIntDiv,
      qualDiv: inputs.tpQualDiv + inputs.spQualDiv,
      stcg: inputs.tpStcg,
      ltcg: inputs.tpLtcg + inputs.spLtcg,
      early401kDist: inputs.tpEarly401kDist + inputs.spEarly401kDist,
      penaltyExempt401k: inputs.tp401kPenaltyExempt,
      ssBenefits: inputs.tpSsBenefits + inputs.spSsBenefits,
      iraHsaDeduction: inputs.tpIraHsaDeduction + inputs.spIraHsaDeduction,
      studentLoanInt: inputs.tpStudentLoanInt + inputs.spStudentLoanInt,
      itemized: inputs.tpItemized + inputs.spItemized,
      withholding: inputs.tpWithholding + inputs.spWithholding,
      qualifyingChildrenUnder17: inputs.qualifyingChildrenUnder17,
      otherDependents: inputs.otherDependents,
      childCareExpenses: inputs.childCareExpenses,
      aotcStudents: inputs.aotcStudents,
    });

    // If either itemizes under MFS (> $16,100), BOTH must itemize!
    const eitherItemizes =
      inputs.spouseItemizes || inputs.tpItemized > 16100 || inputs.spItemized > 16100;

    const mfsTp = computeReturn({
      status: 'MFS',
      mfsLivedTogether: inputs.mfsLivedTogether,
      spouseItemizes: eitherItemizes,
      ageUnder59Half: inputs.ageUnder59Half,
      tpAge65Plus: inputs.tpAge65Plus,
      spAge65Plus: false,
      w2Wages: inputs.tpW2Wages,
      preTax401kHsa: inputs.tpPreTax401kHsa,
      schedC: inputs.tpSchedC,
      schedE: inputs.tpSchedE,
      ordIntDiv: inputs.tpOrdIntDiv,
      qualDiv: inputs.tpQualDiv,
      stcg: inputs.tpStcg,
      ltcg: inputs.tpLtcg,
      early401kDist: inputs.tpEarly401kDist,
      penaltyExempt401k: inputs.tp401kPenaltyExempt,
      ssBenefits: inputs.tpSsBenefits,
      iraHsaDeduction: inputs.tpIraHsaDeduction,
      studentLoanInt: inputs.tpStudentLoanInt,
      itemized: inputs.tpItemized,
      withholding: inputs.tpWithholding,
      qualifyingChildrenUnder17: inputs.qualifyingChildrenUnder17,
      otherDependents: inputs.otherDependents,
      childCareExpenses: inputs.childCareExpenses,
      aotcStudents: inputs.aotcStudents,
    });

    const mfsSp = computeReturn({
      status: 'MFS',
      mfsLivedTogether: inputs.mfsLivedTogether,
      spouseItemizes: eitherItemizes,
      ageUnder59Half: inputs.ageUnder59Half,
      tpAge65Plus: inputs.spAge65Plus,
      spAge65Plus: false,
      w2Wages: inputs.spW2Wages,
      preTax401kHsa: 0,
      schedC: inputs.spSchedC,
      schedE: 0,
      ordIntDiv: inputs.spOrdIntDiv,
      qualDiv: inputs.spQualDiv,
      stcg: 0,
      ltcg: inputs.spLtcg,
      early401kDist: inputs.spEarly401kDist,
      penaltyExempt401k: inputs.tp401kPenaltyExempt,
      ssBenefits: inputs.spSsBenefits,
      iraHsaDeduction: inputs.spIraHsaDeduction,
      studentLoanInt: inputs.spStudentLoanInt,
      itemized: inputs.spItemized,
      withholding: inputs.spWithholding,
      qualifyingChildrenUnder17: 0,
      otherDependents: 0,
      childCareExpenses: 0,
      aotcStudents: 0,
    });

    const mfsCombinedTax = mfsTp.totalTax + mfsSp.totalTax;
    const difference = mfsCombinedTax - mfj.totalTax; // positive = MFJ saves money

    return {
      mfj,
      mfsTp,
      mfsSp,
      mfsCombinedTax,
      difference,
      eitherItemizes,
    };
  }, [inputs, isMarriedView]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Calculator className="w-5 h-5 text-blue-700" />
            <span>2026 Federal Form 1040 Tax Calculator (ক্যালকুলেটর)</span>
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            ২০২৬ সালের IRS ব্র্যাকেট (Rev. Proc. 2025-32), Standard/Itemized Deduction, SE Tax, QBI (২০%), LTCG (0/15/20%), NIIT, এবং ৪0১(k) Penalty (Form 5329) লাইভ হিসাব।
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setInputs(DEFAULT_INPUTS);
            setActivePresetId('married_compare');
          }}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg self-start lg:self-auto"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Defaults</span>
        </button>
      </div>

      {/* Preset Scenarios Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4">
        <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-1.5">
          <SlidersHorizontal className="w-3.5 h-3.5 text-blue-700" />
          <span>Quick Preparer Scenarios (প্র্যাকটিস সিনারিও লোড করুন)</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {PRESETS.map((p) => {
            const active = activePresetId === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => applyPreset(p)}
                className={`text-left p-3 rounded-lg border transition-colors ${
                  active
                    ? 'border-blue-700 bg-blue-50/70'
                    : 'border-slate-200 hover:border-slate-300 bg-slate-50/40'
                }`}
              >
                <div className="text-xs font-bold text-slate-900">{p.label}</div>
                <div className="text-[11px] text-slate-600 mt-1 leading-snug">{p.subtitle}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN (5 cols): Form 1040 Inputs */}
        <div className="lg:col-span-5 space-y-5">
          {/* 1. Filing Status & Taxpayer Profile */}
          <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              ১. Filing Status ও বয়স
            </h2>

            <div className="grid grid-cols-5 gap-1.5">
              {(['SINGLE', 'MFJ', 'MFS', 'HOH', 'QSS'] as CalcFilingStatus[]).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => {
                    setInputs((prev) => ({ ...prev, filingStatus: st }));
                    setActivePresetId('');
                  }}
                  className={`py-2 px-1 text-xs font-bold rounded-lg border transition-colors ${
                    inputs.filingStatus === st
                      ? 'bg-blue-700 text-white border-blue-700'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            {inputs.filingStatus === 'MFS' && (
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 space-y-2 text-xs text-amber-900">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={inputs.mfsLivedTogether}
                    onChange={(e) =>
                      setInputs((p) => ({ ...p, mfsLivedTogether: e.target.checked }))
                    }
                    className="rounded border-amber-400 text-amber-700"
                  />
                  <span>বছরের কোনো একদিন Spouse-এর সাথে একসাথে থেকেছেন (Social Security / Rental $0 rule)</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={inputs.spouseItemizes}
                    onChange={(e) =>
                      setInputs((p) => ({ ...p, spouseItemizes: e.target.checked }))
                    }
                    className="rounded border-amber-400 text-amber-700"
                  />
                  <span>Spouse Itemized Deduction নিয়েছেন (Standard Deduction $0 Lock)</span>
                </label>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-700">
              <label className="flex items-center gap-2 p-2.5 rounded-lg border border-slate-200 bg-slate-50/50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={inputs.ageUnder59Half}
                  onChange={(e) =>
                    setInputs((p) => ({ ...p, ageUnder59Half: e.target.checked }))
                  }
                  className="rounded border-slate-300 text-blue-700"
                />
                <span>বয়স ৫৯½ বছরের নিচে (401k Penalty প্রযোজ্য)</span>
              </label>

              <label className="flex items-center gap-2 p-2.5 rounded-lg border border-slate-200 bg-slate-50/50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={inputs.tpAge65Plus}
                  onChange={(e) =>
                    setInputs((p) => ({
                      ...p,
                      tpAge65Plus: e.target.checked,
                      ageUnder59Half: e.target.checked ? false : p.ageUnder59Half,
                    }))
                  }
                  className="rounded border-slate-300 text-blue-700"
                />
                <span>Taxpayer বয়স 65+ (Extra Deduction)</span>
              </label>

              {inputs.filingStatus === 'MFJ' && (
                <label className="flex items-center gap-2 p-2.5 rounded-lg border border-slate-200 bg-slate-50/50 cursor-pointer sm:col-span-2">
                  <input
                    type="checkbox"
                    checked={inputs.spAge65Plus}
                    onChange={(e) =>
                      setInputs((p) => ({ ...p, spAge65Plus: e.target.checked }))
                    }
                    className="rounded border-slate-300 text-blue-700"
                  />
                  <span>Spouse বয়স 65+ (+$1,650 extra MFJ standard deduction)</span>
                </label>
              )}
            </div>
          </section>

          {/* 2. Taxpayer Income */}
          <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-3.5">
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              ২. Taxpayer Income (W-2, Business, Rental, 1099-B/R)
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <NumberField
                label="W-2 Wages (Box 1)"
                value={inputs.tpW2Wages}
                onChange={(v) => setNum('tpW2Wages', v)}
              />
              <NumberField
                label="Extra Pre-Tax 401(k)/HSA"
                hint="Box 1-এ বাদ থাকে; বাড়তি হলে"
                value={inputs.tpPreTax401kHsa}
                onChange={(v) => setNum('tpPreTax401kHsa', v)}
              />
              <NumberField
                label="Schedule C Net Profit"
                hint="1099-NEC / 1099-K"
                value={inputs.tpSchedC}
                onChange={(v) => setNum('tpSchedC', v)}
              />
              <NumberField
                label="Rental Net (Sched E)"
                hint="+ Profit বা - Loss দিন"
                allowNegative
                value={inputs.tpSchedE}
                onChange={(v) => setNum('tpSchedE', v)}
              />
              <NumberField
                label="Ordinary Int / Div"
                hint="1099-INT / Ord DIV"
                value={inputs.tpOrdIntDiv}
                onChange={(v) => setNum('tpOrdIntDiv', v)}
              />
              <NumberField
                label="Qualified Dividends"
                hint="0/15/20% Rate পায়"
                value={inputs.tpQualDiv}
                onChange={(v) => setNum('tpQualDiv', v)}
              />
              <NumberField
                label="Short-Term Gain/Loss"
                hint="1099-B (≤1 yr)"
                allowNegative
                value={inputs.tpStcg}
                onChange={(v) => setNum('tpStcg', v)}
              />
              <NumberField
                label="Long-Term Gain/Loss"
                hint="1099-B (>1 yr)"
                allowNegative
                value={inputs.tpLtcg}
                onChange={(v) => setNum('tpLtcg', v)}
              />
              <NumberField
                label="401(k) / IRA Dist (1099-R)"
                hint="Taxable cash-out"
                value={inputs.tpEarly401kDist}
                onChange={(v) => setNum('tpEarly401kDist', v)}
              />
              <NumberField
                label="Social Security (SSA-1099)"
                hint="Box 5 Total Benefits"
                value={inputs.tpSsBenefits}
                onChange={(v) => setNum('tpSsBenefits', v)}
              />
            </div>

            {inputs.tpEarly401kDist > 0 && inputs.ageUnder59Half && (
              <label className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={inputs.tp401kPenaltyExempt}
                  onChange={(e) =>
                    setInputs((p) => ({ ...p, tp401kPenaltyExempt: e.target.checked }))
                  }
                  className="rounded border-slate-300 text-blue-700"
                />
                <span>10% Penalty Exception আছে (যেমন: Direct Rollover Code G / Disability / Rule of 55)</span>
              </label>
            )}
          </section>

          {/* 3. Spouse Income (Only when Married MFJ/MFS) */}
          {isMarriedView && (
            <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-3.5">
              <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                ৩. Spouse Income & Withholding (MFJ vs MFS তুলনার জন্য)
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <NumberField
                  label="Spouse W-2 Wages"
                  value={inputs.spW2Wages}
                  onChange={(v) => setNum('spW2Wages', v)}
                />
                <NumberField
                  label="Spouse Schedule C"
                  value={inputs.spSchedC}
                  onChange={(v) => setNum('spSchedC', v)}
                />
                <NumberField
                  label="Spouse Ord Int / Div"
                  value={inputs.spOrdIntDiv}
                  onChange={(v) => setNum('spOrdIntDiv', v)}
                />
                <NumberField
                  label="Spouse Qual Div / LTCG"
                  value={inputs.spLtcg + inputs.spQualDiv}
                  onChange={(v) => {
                    setNum('spLtcg', v);
                    setInputs((p) => ({ ...p, spQualDiv: 0 }));
                  }}
                />
                <NumberField
                  label="Spouse Social Security"
                  value={inputs.spSsBenefits}
                  onChange={(v) => setNum('spSsBenefits', v)}
                />
                <NumberField
                  label="Spouse Itemized Ded."
                  value={inputs.spItemized}
                  onChange={(v) => setNum('spItemized', v)}
                />
                <NumberField
                  label="Spouse Fed Withholding"
                  value={inputs.spWithholding}
                  onChange={(v) => setNum('spWithholding', v)}
                />
              </div>
            </section>
          )}

          {/* 4. Adjustments, Deductions, Dependents & Withholding */}
          <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-3.5">
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              {isMarriedView ? '৪' : '৩'}. Adjustments, Deductions, Credits ও Withholding
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <NumberField
                label="Trad IRA / HSA Ded."
                value={inputs.tpIraHsaDeduction}
                onChange={(v) => setNum('tpIraHsaDeduction', v)}
              />
              <NumberField
                label="Student Loan Int (1098-E)"
                hint="Max $2,500 ($0 MFS)"
                value={inputs.tpStudentLoanInt}
                onChange={(v) => setNum('tpStudentLoanInt', v)}
              />
              <NumberField
                label="Taxpayer Itemized (Sch A)"
                hint="SALT / Mortgage / Charity"
                value={inputs.tpItemized}
                onChange={(v) => setNum('tpItemized', v)}
              />
              <NumberField
                label="Fed Tax Withheld / Est."
                hint="W-2 Box 2 + 1040-ES"
                value={inputs.tpWithholding}
                onChange={(v) => setNum('tpWithholding', v)}
              />
              <NumberField
                label="Children Under 17 (CTC)"
                hint="$2,200 / child"
                value={inputs.qualifyingChildrenUnder17}
                onChange={(v) => setNum('qualifyingChildrenUnder17', v)}
              />
              <NumberField
                label="Other Dependents (ODC)"
                hint="$500 / dependent"
                value={inputs.otherDependents}
                onChange={(v) => setNum('otherDependents', v)}
              />
              <NumberField
                label="Child Care Exp (Form 2441)"
                value={inputs.childCareExpenses}
                onChange={(v) => setNum('childCareExpenses', v)}
              />
              <NumberField
                label="AOTC College Students"
                hint="Max $2,500/student"
                value={inputs.aotcStudents}
                onChange={(v) => setNum('aotcStudents', v)}
              />
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN (7 cols): Live Calculation Waterfall & Analysis */}
        <div className="lg:col-span-7 space-y-5">
          {/* Top Summary Metrics */}
          <div className="bg-slate-900 text-white rounded-xl p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-700/80">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  2026 Federal Form 1040 Summary ({mainCalc.status})
                </div>
                <div className="text-2xl sm:text-3xl font-bold font-mono-tabular mt-1">
                  {mainCalc.refundOrDue >= 0 ? (
                    <span className="text-emerald-400">
                      Refund: {fmt(mainCalc.refundOrDue)}
                    </span>
                  ) : (
                    <span className="text-amber-400">
                      Balance Due: {fmt(Math.abs(mainCalc.refundOrDue))}
                    </span>
                  )}
                </div>
              </div>

              <div className="text-right">
                <div className="text-xs text-slate-400">Withholding & Payments</div>
                <div className="text-lg font-bold font-mono-tabular text-white">
                  {fmt(mainCalc.withholding)}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
              <div>
                <div className="text-[11px] uppercase tracking-wider text-slate-400">AGI</div>
                <div className="text-base font-bold font-mono-tabular mt-0.5">
                  {fmt(mainCalc.agi)}
                </div>
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-wider text-slate-400">Taxable Income</div>
                <div className="text-base font-bold font-mono-tabular mt-0.5">
                  {fmt(mainCalc.taxableIncome)}
                </div>
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-wider text-slate-400">Total Federal Tax</div>
                <div className="text-base font-bold font-mono-tabular mt-0.5 text-sky-300">
                  {fmt(mainCalc.totalTax)}
                </div>
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-wider text-slate-400">
                  Marginal / Effective
                </div>
                <div className="text-base font-bold font-mono-tabular mt-0.5">
                  {Math.round(mainCalc.marginalRate * 100)}% / {mainCalc.effectiveRate.toFixed(1)}%
                </div>
              </div>
            </div>
          </div>

          {/* Alerts / Preparer Warnings */}
          {mainCalc.alerts.length > 0 && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-amber-900 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-amber-700" />
                <span>IRS Rules & Trap Alerts (সতর্কতা)</span>
              </div>
              <ul className="space-y-1.5 text-xs text-amber-950">
                {mainCalc.alerts.map((msg, i) => (
                  <li key={i} className="leading-relaxed">
                    • {msg}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* MFJ vs MFS Live Side-by-Side Comparison Card */}
          {mfjVsMfs && (
            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Scale className="w-4 h-4 text-blue-700" />
                  <span>MFJ vs MFS Side-by-Side Comparison (টাকার পার্থক্য)</span>
                </h3>
                <button
                  type="button"
                  onClick={() => onJumpToNode('fs_mfs')}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-900"
                >
                  <span>Inspect MFS Rules</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/70">
                  <div className="text-xs font-semibold text-slate-500">MFJ Total Tax</div>
                  <div className="text-lg font-bold font-mono-tabular text-slate-900 mt-1">
                    {fmt(mfjVsMfs.mfj.totalTax)}
                  </div>
                  <div className="text-[11px] text-slate-600 mt-1">
                    Ded: {fmt(mfjVsMfs.mfj.deductionUsed)} ({mfjVsMfs.mfj.deductionType})
                  </div>
                </div>

                <div className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/70">
                  <div className="text-xs font-semibold text-slate-500">MFS Combined Tax</div>
                  <div className="text-lg font-bold font-mono-tabular text-slate-900 mt-1">
                    {fmt(mfjVsMfs.mfsCombinedTax)}
                  </div>
                  <div className="text-[11px] text-slate-600 mt-1 font-mono-tabular">
                    TP {fmt(mfjVsMfs.mfsTp.totalTax)} + SP {fmt(mfjVsMfs.mfsSp.totalTax)}
                  </div>
                </div>

                <div
                  className={`p-3.5 rounded-lg border ${
                    mfjVsMfs.difference >= 0
                      ? 'border-emerald-200 bg-emerald-50/70'
                      : 'border-blue-200 bg-blue-50/70'
                  }`}
                >
                  <div className="text-xs font-semibold text-slate-700">
                    {mfjVsMfs.difference >= 0 ? 'MFJ Saves' : 'MFS Saves'}
                  </div>
                  <div
                    className={`text-lg font-bold font-mono-tabular mt-1 ${
                      mfjVsMfs.difference >= 0 ? 'text-emerald-800' : 'text-blue-800'
                    }`}
                  >
                    {fmt(Math.abs(mfjVsMfs.difference))}
                  </div>
                  <div className="text-[11px] text-slate-700 mt-1 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 shrink-0" />
                    <span>
                      {mfjVsMfs.difference >= 0
                        ? 'Joint filing-এ কম ট্যাক্স'
                        : 'Separate filing-এ কম ট্যাক্স'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step-by-Step Form 1040 Waterfall */}
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-900">
                Form 1040 Step-by-Step Waterfall Breakdown
              </h3>
              <button
                type="button"
                onClick={() => onJumpToNode('dc_std_deduction')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-900"
              >
                <span>Deduction Rules</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="divide-y divide-slate-100 text-xs sm:text-sm">
              <WaterfallRow label="W-2 Taxable Wages (after Pre-Tax 401k/HSA)" value={mainCalc.w2Taxable} />
              {mainCalc.schedCProfit !== 0 && (
                <WaterfallRow label="Schedule C Business Net Profit" value={mainCalc.schedCProfit} />
              )}
              {mainCalc.ordIntDiv > 0 && (
                <WaterfallRow label="Ordinary Interest & Dividends (1099-INT/DIV)" value={mainCalc.ordIntDiv} />
              )}
              {mainCalc.qualDiv > 0 && (
                <WaterfallRow label="Qualified Dividends (0/15/20% Rate)" value={mainCalc.qualDiv} />
              )}
              {mainCalc.early401kDist > 0 && (
                <WaterfallRow label="401(k) / IRA Distribution (Form 1099-R)" value={mainCalc.early401kDist} />
              )}
              {mainCalc.schedEAllowed !== 0 && (
                <WaterfallRow
                  label="Schedule E Rental Profit / Allowed Loss"
                  value={mainCalc.schedEAllowed}
                />
              )}
              {mainCalc.capGainLossAllowed !== 0 && (
                <WaterfallRow
                  label="Schedule D Capital Gain / Allowed Loss"
                  value={mainCalc.capGainLossAllowed}
                />
              )}
              {mainCalc.taxableSS > 0 && (
                <WaterfallRow label="Taxable Social Security (Pub 915)" value={mainCalc.taxableSS} />
              )}
              <WaterfallRow label="Total Gross Income" value={mainCalc.grossIncome} bold />

              <WaterfallRow
                label="Adjustments (1/2 SE Tax + IRA/HSA + Student Loan)"
                value={-mainCalc.totalAdjustments}
              />
              <WaterfallRow label="Adjusted Gross Income (AGI)" value={mainCalc.agi} bold accent="blue" />

              <WaterfallRow
                label={`Deduction (${mainCalc.deductionType})`}
                value={-mainCalc.deductionUsed}
              />
              {mainCalc.qbiDeduction > 0 && (
                <WaterfallRow label="QBI Deduction (§199A — 20%)" value={-mainCalc.qbiDeduction} />
              )}
              <WaterfallRow label="Taxable Income" value={mainCalc.taxableIncome} bold />

              <WaterfallRow
                label={`Ordinary Income Tax (on ${fmt(mainCalc.ordinaryTaxable)})`}
                value={mainCalc.ordinaryTax}
              />
              {mainCalc.ltcgTax > 0 && (
                <WaterfallRow
                  label={`LTCG & Qualified Div Tax (0/15/20% on ${fmt(mainCalc.preferentialCapInc)})`}
                  value={mainCalc.ltcgTax}
                />
              )}
              {mainCalc.seTax > 0 && (
                <WaterfallRow label="Self-Employment Tax (Schedule SE)" value={mainCalc.seTax} />
              )}
              {mainCalc.addlMedicareTax > 0 && (
                <WaterfallRow label="Additional Medicare Tax (0.9%)" value={mainCalc.addlMedicareTax} />
              )}
              {mainCalc.niitTax > 0 && (
                <WaterfallRow label="Net Investment Income Tax (3.8% NIIT)" value={mainCalc.niitTax} />
              )}
              {mainCalc.early401kPenalty > 0 && (
                <WaterfallRow
                  label="Early 401(k) Penalty (10% Form 5329)"
                  value={mainCalc.early401kPenalty}
                  accent="amber"
                />
              )}
              {(mainCalc.nonRefundableCredits > 0 || mainCalc.refundableCredits > 0) && (
                <WaterfallRow
                  label="Tax Credits Applied (CTC / ODC / Care / AOTC)"
                  value={-(mainCalc.nonRefundableCredits + mainCalc.refundableCredits)}
                  accent="emerald"
                />
              )}
              <WaterfallRow label="Total Federal Tax Liability" value={mainCalc.totalTax} bold />
              <WaterfallRow label="Federal Tax Withholding / Payments" value={-mainCalc.withholding} />
            </div>
          </div>

          {/* 2026 Ordinary Bracket Slice Breakdown */}
          {mainCalc.bracketBreakdown.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-bold text-slate-900">
                  2026 Ordinary Bracket Slice Breakdown ({mainCalc.status})
                </h3>
                <button
                  type="button"
                  onClick={() => onJumpToNode('inc_401k_rules')}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-900"
                >
                  <span>401(k) & Tax Rules</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {mainCalc.bracketBreakdown.map((b) => (
                  <div
                    key={b.rate}
                    className="flex items-center justify-between p-2.5 rounded-lg border border-slate-200 bg-slate-50/60 text-xs"
                  >
                    <div>
                      <span className="font-bold text-slate-900 font-mono-tabular">
                        {Math.round(b.rate * 100)}% Bracket
                      </span>
                      <span className="text-slate-500 ml-2 font-mono-tabular">
                        on {fmt(b.taxableSlice)}
                      </span>
                    </div>
                    <span className="font-bold text-slate-900 font-mono-tabular">
                      {fmt(b.tax)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

interface NumberFieldProps {
  label: string;
  hint?: string;
  value: number;
  allowNegative?: boolean;
  onChange: (val: string) => void;
}

const NumberField: React.FC<NumberFieldProps> = ({
  label,
  hint,
  value,
  allowNegative,
  onChange,
}) => {
  return (
    <label className="block">
      <div className="flex items-baseline justify-between gap-1 mb-1">
        <span className="text-xs font-semibold text-slate-800">{label}</span>
        {hint && <span className="text-[10px] text-slate-500">{hint}</span>}
      </div>
      <input
        type="number"
        min={allowNegative ? undefined : 0}
        step="100"
        value={value === 0 ? '' : value}
        placeholder="0"
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-1.5 text-sm font-mono-tabular text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
      />
    </label>
  );
};

interface WaterfallRowProps {
  label: string;
  value: number;
  bold?: boolean;
  accent?: 'blue' | 'amber' | 'emerald';
}

const WaterfallRow: React.FC<WaterfallRowProps> = ({ label, value, bold, accent }) => {
  const colorClass =
    accent === 'blue'
      ? 'text-blue-800 bg-blue-50/70 px-2 rounded'
      : accent === 'amber'
      ? 'text-amber-800'
      : accent === 'emerald'
      ? 'text-emerald-800'
      : 'text-slate-900';

  return (
    <div
      className={`py-2 flex items-center justify-between gap-4 ${
        bold ? 'font-bold text-slate-900' : 'text-slate-700'
      } ${colorClass}`}
    >
      <span>{label}</span>
      <span className="font-mono-tabular shrink-0">{fmt(value)}</span>
    </div>
  );
};
