import React, { useState, useMemo } from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  XCircle,
  ArrowUpRight,
  RotateCcw,
  ShieldAlert,
  SlidersHorizontal,
  Building2,
  Calculator,
} from 'lucide-react';
import { MASTER_MATRIX_ROWS, MatrixRow } from '../data/auditAndCases';

interface DecisionMatrixProps {
  onJumpToNode: (nodeId: string) => void;
  onOpenCalculator?: () => void;
}

type MaritalState = 'never_married' | 'married' | 'divorced' | 'widowed';
type SeparationDuration = 'together' | 'apart_last_6mo' | 'apart_all_year';
type DeathTiming = 'current_year' | 'prior_2_years' | 'older';
type DependentSituation =
  | 'none'
  | 'child_over_6mo'
  | 'child_all_year'
  | 'child_released_8332'
  | 'child_noncustodial_8332'
  | 'parent_qr'
  | 'unrelated_qr';

type RentalStatus = 'none' | 'profit' | 'loss';
type CapitalStatus = 'none' | 'short_term_gain' | 'long_term_gain' | 'net_loss';

interface IntakeState {
  marital: MaritalState;
  separationDuration: SeparationDuration;
  nraSpouse: boolean;
  wantJointWithNra: boolean;
  preferSeparateMfs: boolean;
  communityState: boolean;
  spouseItemizes: boolean;
  deathTiming: DeathTiming;
  remarried: boolean;
  dependentSit: DependentSituation;
  paidOver50Home: boolean;
  // Section 3: Complete Client Documents & Financial Attachments
  hasW2: boolean;
  hasSchedC_1099NEC_K: boolean;
  hasIntDiv: boolean;
  rentalStatus: RentalStatus;
  capitalStatus: CapitalStatus;
  has401k_1099R: boolean;
  hasSS: boolean;
  hasK1: boolean;
  has1098Mortgage: boolean;
  hasEduOrStudentLoan: boolean;
  hasHSA: boolean;
  has1095A: boolean;
  hasChildCareUnder13: boolean;
  hasChildUnearned2700: boolean;
  hasForeignAccounts: boolean;
  highIncome125k: boolean;
  priorAgiOver75k: boolean;
}

const DEFAULT_INTAKE: IntakeState = {
  marital: 'married',
  separationDuration: 'together',
  nraSpouse: false,
  wantJointWithNra: false,
  preferSeparateMfs: false,
  communityState: false,
  spouseItemizes: false,
  deathTiming: 'prior_2_years',
  remarried: false,
  dependentSit: 'child_over_6mo',
  paidOver50Home: true,
  hasW2: true,
  hasSchedC_1099NEC_K: false,
  hasIntDiv: false,
  rentalStatus: 'none',
  capitalStatus: 'none',
  has401k_1099R: false,
  hasSS: false,
  hasK1: false,
  has1098Mortgage: false,
  hasEduOrStudentLoan: false,
  hasHSA: false,
  has1095A: false,
  hasChildCareUnder13: false,
  hasChildUnearned2700: false,
  hasForeignAccounts: false,
  highIncome125k: false,
  priorAgiOver75k: false,
};

const INSTITUTION_GROUPS = [
  {
    form: '1099-B / DIV / INT',
    issuers: 'Fidelity, Charles Schwab, Vanguard, Robinhood, E*TRADE, Merrill, Interactive Brokers, Webull, Coinbase, Kraken',
  },
  {
    form: '1099-R / 5498 (401k/IRA)',
    issuers: 'Fidelity NetBenefits, Empower, Principal, TIAA, ADP Retirement, Paychex, T. Rowe Price, Voya, TSP',
  },
  {
    form: '1099-INT (Banks / HYSA)',
    issuers: 'Chase, Bank of America, Wells Fargo, Citibank, Capital One, Ally, Marcus (Goldman), Amex HYSA, Discover',
  },
  {
    form: '1099-NEC / 1099-K',
    issuers: 'Stripe, PayPal, Venmo, Square, Cash App, Uber, Lyft, DoorDash, Instacart, Upwork, Fiverr, Airbnb, Etsy, eBay',
  },
  {
    form: '1098 / 1098-E / HSA / 1095-A',
    issuers: 'Rocket Mortgage, Mr. Cooper, PennyMac (1098); Nelnet, MOHELA, Aidvantage (1098-E); Optum, HealthEquity, Lively (HSA); HealthCare.gov',
  },
];

interface DeterminationResult {
  primaryStatus: 'Single' | 'MFJ' | 'MFS' | 'HOH' | 'QSS';
  primaryTitle: string;
  stdDeduction2026: string;
  alternativeStatus?: string;
  reasoningBn: string;
  warningsBn: string[];
  form8867Reasons: string[];
  linkedNodeId: string;
  homeCostTestRelevant: boolean;
  domains: {
    title: string;
    state: 'optimal' | 'caution' | 'restricted';
    stateLabel: string;
    detailBn: string;
    nodeId: string;
  }[];
}

function isHomeCostTestRelevant(s: IntakeState): boolean {
  const depSupportsHohOrQss =
    s.dependentSit === 'child_over_6mo' ||
    s.dependentSit === 'child_all_year' ||
    s.dependentSit === 'child_released_8332' ||
    s.dependentSit === 'parent_qr';
  if (!depSupportsHohOrQss) return false;

  if (s.marital === 'never_married' || s.marital === 'divorced') return true;
  if (s.marital === 'widowed' && !s.remarried) {
    return s.deathTiming !== 'current_year';
  }
  // Married on Dec 31: only relevant if NRA spouse (not electing MFJ) OR lived apart last 6 mo (with child, not parent)
  const livedApartLast6Mo =
    s.separationDuration === 'apart_last_6mo' || s.separationDuration === 'apart_all_year';
  if (s.nraSpouse && !s.wantJointWithNra) return true;
  if (livedApartLast6Mo && s.dependentSit !== 'parent_qr' && !s.wantJointWithNra) return true;
  return false;
}

function evaluateClientIntake(s: IntakeState): DeterminationResult {
  let primaryStatus: 'Single' | 'MFJ' | 'MFS' | 'HOH' | 'QSS' = 'Single';
  let primaryTitle = 'Single';
  let stdDeduction2026 = '$16,100';
  let alternativeStatus: string | undefined;
  let reasoningBn = '';
  const warningsBn: string[] = [];
  let linkedNodeId = 'fs_single';

  const isMarriedDec31 = s.marital === 'married' || (s.marital === 'widowed' && s.remarried);
  const livedApartLast6Mo =
    s.separationDuration === 'apart_last_6mo' || s.separationDuration === 'apart_all_year';
  const livedApartAllYear = s.separationDuration === 'apart_all_year';
  const homeCostTestRelevant = isHomeCostTestRelevant(s);

  const hasQualifyingHohChild =
    s.dependentSit === 'child_over_6mo' ||
    s.dependentSit === 'child_all_year' ||
    s.dependentSit === 'child_released_8332';
  const hasQualifyingHohParent = s.dependentSit === 'parent_qr';

  if (isMarriedDec31) {
    if (s.nraSpouse && !s.wantJointWithNra) {
      if ((hasQualifyingHohChild || hasQualifyingHohParent) && s.paidOver50Home) {
        primaryStatus = 'HOH';
        primaryTitle = 'Head of Household (NRA Spouse Rule)';
        stdDeduction2026 = '$24,150';
        alternativeStatus = 'MFJ ($32,200) via Form W-7 + IRC §6013(g) অথবা MFS ($16,100)';
        reasoningBn =
          'স্পাউস Nonresident Alien হওয়ায় IRC §2(b)(2)(C) অনুযায়ী আপনি "Considered Unmarried" হিসেবে গণ্য হন। যেহেতু বাসায় যোগ্য সন্তান/মা-বাবা আছেন এবং >৫০% খরচ দিচ্ছেন, তাই স্পাউসের সাথে একসাথে থাকলেও HOH পাওয়া যাবে!';
        linkedNodeId = 'comp_nra';
        if (!livedApartLast6Mo) {
          warningsBn.push(
            'NRA + EITC Trap (§32(d)): স্পাউসের সাথে শেষ ৬ মাস একসাথে থাকলে আপনি HOH ও $2,200 CTC পাবেন, কিন্তু EITC পাবেন না!'
          );
        }
      } else {
        primaryStatus = 'MFS';
        primaryTitle = 'Married Filing Separately (NRA Spouse)';
        stdDeduction2026 = s.spouseItemizes ? '$0 (Itemized Lock)' : '$16,100';
        alternativeStatus = 'MFJ ($32,200) যদি স্পাউস ITIN নিয়ে §6013(g) নির্বাচন করেন';
        reasoningBn =
          'স্পাউস NRA এবং বাসায় অন্য কোনো Qualifying Person না থাকায় (অথবা >৫০% খরচ না দেওয়ায়) MFS ফাইল করতে হবে (স্পাউসের SSN ঘরে "NRA" লিখবেন)।';
        linkedNodeId = 'comp_nra';
      }
    } else if (livedApartLast6Mo && hasQualifyingHohChild && s.paidOver50Home && !s.wantJointWithNra) {
      primaryStatus = 'HOH';
      primaryTitle = 'Head of Household (Considered Unmarried)';
      stdDeduction2026 = '$24,150';
      alternativeStatus = 'MFJ ($32,200) যদি দুজনে সম্মত হন, অথবা MFS ($16,100)';
      reasoningBn =
        'আইনগতভাবে বিবাহিত হলেও বছরের শেষ ৬ মাস আলাদা থাকা, >৫০% বাড়ির খরচ বহন ও যোগ্য সন্তান >৬ মাস সাথে থাকায় (IRC §7703(b)) আপনি Considered Unmarried হিসেবে HOH পাচ্ছেন—এমনকি Form 8332 দিয়ে সন্তান ক্লেম করতে দিলেও!';
      linkedNodeId = 'fs_hoh_unmarried';
    } else if (s.preferSeparateMfs) {
      primaryStatus = 'MFS';
      primaryTitle = 'Married Filing Separately (MFS)';
      stdDeduction2026 = s.spouseItemizes ? '$0 (Itemized Lock!)' : '$16,100';
      alternativeStatus = 'MFJ ($32,200) — সফটওয়্যারে অবশ্যই MFJ vs MFS তুলনা করুন';
      reasoningBn =
        'বিবাহিত অবস্থায় আলাদা রিটার্ন ফাইল করছেন। দায়বদ্ধতা আলাদা থাকলেও ট্যাক্স ক্রেডিট ও থ্রেশহোল্ডে বড় সীমাবদ্ধতা থাকবে।';
      linkedNodeId = 'fs_mfs';
      if (livedApartLast6Mo && hasQualifyingHohParent) {
        warningsBn.push(
          'Parent HOH Restriction: আইনত বিবাহিত থাকা অবস্থায় শুধু ৬ মাস আলাদা থাকলে Parent (মা-বাবা) দিয়ে Considered Unmarried HOH হওয়া যায় না—কেবল সন্তান দিয়ে হয়!'
        );
      }
    } else {
      primaryStatus = 'MFJ';
      primaryTitle = 'Married Filing Jointly (MFJ)';
      stdDeduction2026 = '$32,200';
      alternativeStatus = 'MFS ($16,100) — শুধু যদি স্পাউসের ট্যাক্স ঝুঁকি বা বিশেষ মেডিকেল/IBR সুবিধা থাকে';
      reasoningBn =
        'দুজন বিবাহিত ও একত্রে রিটার্ন ফাইলে সম্মত। এটি সর্বোচ্চ $32,200 স্ট্যান্ডার্ড ডিডাকশন এবং সর্বনিম্ন ব্র্যাকেট সুবিধা দেয়।';
      linkedNodeId = 'fs_mfj';
      if (s.nraSpouse && s.wantJointWithNra) {
        warningsBn.push(
          'NRA §6013(g) Warning: MFJ করলে স্পাউসের বিশ্বব্যাপী আয় (ও FBAR/8938) রিপোর্ট করা বাধ্যতামূলক হবে, এবং স্পাউসের valid SSN না থাকায় EITC পাওয়া যাবে না!'
        );
      }
    }
  } else if (s.marital === 'widowed' && !s.remarried) {
    if (s.deathTiming === 'current_year') {
      primaryStatus = 'MFJ';
      primaryTitle = 'Married Filing Jointly (Year of Death)';
      stdDeduction2026 = '$32,200';
      alternativeStatus = 'MFS (মৃত স্পাউসের সাথে আলাদা ফাইল করতে চাইলে)';
      reasoningBn =
        'স্পাউস মারা যাওয়ার বছরে (যদি পুনর্বিবাহ না করেন) শেষবারের মতো মৃত স্পাউসের সাথে MFJ করা যায়—পরের বছর থেকে QSS শুরু হবে।';
      linkedNodeId = 'fs_mfj_death_year';
    } else if (
      s.deathTiming === 'prior_2_years' &&
      s.dependentSit === 'child_all_year' &&
      s.paidOver50Home
    ) {
      primaryStatus = 'QSS';
      primaryTitle = 'Qualifying Surviving Spouse (QSS)';
      stdDeduction2026 = '$32,200';
      alternativeStatus = 'HOH ($24,150) — কিন্তু QSS অনেক বেশি লাভজনক';
      reasoningBn =
        'স্পাউস মৃত্যুর পরবর্তী ২ বছরের মধ্যে আছেন, পুনরায় বিয়ে করেননি, সন্তান পুরো ১২ মাস সাথে ছিল (Foster নয়) এবং >৫০% খরচ বহন করেছেন—তাই MFJ-এর সমান $32,200 QSS পাবেন!';
      linkedNodeId = 'fs_qss';
    } else if ((hasQualifyingHohChild || hasQualifyingHohParent) && s.paidOver50Home) {
      primaryStatus = 'HOH';
      primaryTitle = 'Head of Household (HOH)';
      stdDeduction2026 = '$24,150';
      reasoningBn =
        'QSS-এর ২ বছর বা পুরো ১২ মাসের সন্তান শর্ত পূরণ না হওয়ায়, যোগ্য ব্যক্তি ও >৫০% খরচের কারণে HOH পাবেন।';
      linkedNodeId = 'fs_hoh';
      if (s.deathTiming === 'prior_2_years' && s.dependentSit === 'child_released_8332') {
        warningsBn.push(
          'QSS Trap: Form 8332-এ সন্তান ছেড়ে দিলে QSS পাওয়া যায় না (কারণ QSS-এ সন্তান ক্লেম করা আবশ্যক), তবে HOH পাওয়া যায়!'
        );
      }
    } else {
      primaryStatus = 'Single';
      primaryTitle = 'Single';
      stdDeduction2026 = '$16,100';
      reasoningBn = '২ বছর পার হওয়ার পর কোনো Qualifying Child/Parent না থাকলে স্ট্যাটাস Single হবে।';
      linkedNodeId = 'fs_single';
    }
  } else {
    if ((hasQualifyingHohChild || hasQualifyingHohParent) && s.paidOver50Home) {
      primaryStatus = 'HOH';
      primaryTitle = 'Head of Household (HOH)';
      stdDeduction2026 = '$24,150';
      reasoningBn =
        'আপনি আইনগতভাবে Unmarried, বাড়ির >৫০% খরচ বহন করছেন এবং যোগ্য সন্তান বা মা-বাবা থাকায় Single-এর চেয়ে $8,050 বেশি ডিডাকশন ($24,150) পাবেন।';
      linkedNodeId = 'fs_hoh';
    } else {
      primaryStatus = 'Single';
      primaryTitle = 'Single';
      stdDeduction2026 = '$16,100';
      if (s.dependentSit === 'unrelated_qr') {
        reasoningBn =
          'আপনার বাসায় থাকা অ-আত্মীয় বন্ধু/পার্টনার Qualifying Relative ($500 ODC) হলেও আইন অনুযায়ী অ-আত্মীয় কখনোই HOH স্ট্যাটাস দেয় না—তাই স্ট্যাটাস Single থাকবে!';
        linkedNodeId = 'fs_single_with_dep';
      } else if (s.dependentSit === 'child_noncustodial_8332') {
        reasoningBn =
          'আপনি Noncustodial প্যারেন্ট হিসেবে Form 8332-এর মাধ্যমে সন্তান ও CTC পেলেও, সন্তান আপনার সাথে >৬ মাস না থাকায় HOH পাবেন না—স্ট্যাটাস Single থাকবে।';
        linkedNodeId = 'dep_8332';
      } else if (!s.paidOver50Home && (hasQualifyingHohChild || hasQualifyingHohParent)) {
        reasoningBn =
          'সন্তান বা মা-বাবা থাকলেও বাড়ির খরচের >৫০% আপনি নিজে বহন না করায় HOH শর্ত পূরণ হয়নি—তাই Single হবে।';
        linkedNodeId = 'fs_hoh_cost_test';
      } else {
        reasoningBn =
          '৩১ ডিসেম্বরে অবিবাহিত/ডিভোর্সড এবং কোনো Qualifying Person না থাকায় Single (এখানে >৫০% বাড়ির খরচের টেস্ট প্রযোজ্য নয়)।';
        linkedNodeId = 'fs_single';
      }
    }
  }

  // Extra MFS & Contextual Warnings
  if (primaryStatus === 'MFS') {
    if (s.communityState) {
      warningsBn.push(
        'Community Property Trap: আপনি ৯টি কমিউনিটি স্টেটের একটিতে আছেন—MFS করলেও দুজনের আয় ৫০/৫০ ভাগ হবে (Form 8958 জমা দিতে হবে)!'
      );
    }
    if (s.spouseItemizes) {
      warningsBn.push(
        'Itemized Lock Trap: আপনার স্পাউস Schedule A নেওয়ায় আপনার Standard Deduction $16,100 থেকে $0 হয়ে যাবে!'
      );
    }
    if (s.has1095A) {
      warningsBn.push(
        'ACA Marketplace Trap (Form 8962): MFS ফাইল করলে Health Insurance Premium Tax Credit পাওয়া যায় না—পুরো অগ্রিম ক্রেডিট ফেরত দিতে হতে পারে!'
      );
    }
    if (s.separationDuration === 'apart_last_6mo') {
      warningsBn.push(
        '6-Month vs All-Year Trap: শুধু শেষ ৬ মাস আলাদা থাকায় বছরের শুরুতে একসাথে ছিলেন—তাই MFS-এ Social Security ($0 বেস), IRA ($10k) ও Rental $25k লস ($0) শাস্তিগুলো এখনো প্রযোজ্য!'
      );
    }
  }

  const hasQualifyingChildForEitc =
    s.dependentSit === 'child_over_6mo' ||
    s.dependentSit === 'child_all_year' ||
    s.dependentSit === 'child_released_8332';

  const eitcBlockedByNraLivingTogether =
    isMarriedDec31 && s.nraSpouse && (s.wantJointWithNra || !livedApartLast6Mo);
  const eitcBlockedByMfsLivingTogether = primaryStatus === 'MFS' && !livedApartLast6Mo;
  const eitcEligible =
    hasQualifyingChildForEitc && !eitcBlockedByNraLivingTogether && !eitcBlockedByMfsLivingTogether;

  const form8867Reasons: string[] = [];
  if (primaryStatus === 'HOH') form8867Reasons.push('Head of Household');
  if (
    s.dependentSit === 'child_over_6mo' ||
    s.dependentSit === 'child_all_year' ||
    s.dependentSit === 'child_noncustodial_8332' ||
    s.dependentSit === 'parent_qr' ||
    s.dependentSit === 'unrelated_qr'
  ) {
    form8867Reasons.push('CTC / ODC');
  }
  if (eitcEligible) {
    form8867Reasons.push('EITC (if income qualifies)');
  }
  if (s.hasEduOrStudentLoan && primaryStatus !== 'MFS') {
    form8867Reasons.push('AOTC (Form 8863)');
  }

  const isMfsTogetherAnyDay = primaryStatus === 'MFS' && !livedApartAllYear;

  const hasCapitalGain =
    s.capitalStatus === 'short_term_gain' || s.capitalStatus === 'long_term_gain';

  const domains: DeterminationResult['domains'] = [
    {
      title: '1. Standard Deduction & Lock',
      state: primaryStatus === 'MFS' && s.spouseItemizes ? 'restricted' : 'optimal',
      stateLabel:
        primaryStatus === 'MFS' && s.spouseItemizes ? 'LOCKED ($0 Std)' : `2026: ${stdDeduction2026}`,
      detailBn:
        primaryStatus === 'MFS' && s.spouseItemizes
          ? 'স্পাউস Itemize করায় Standard Deduction নেওয়া যাবে না—Schedule A বাধ্যতামূলক।'
          : `২০২৬ সালে স্ট্যান্ডার্ড ডিডাকশন ${stdDeduction2026}।${
              s.has1098Mortgage ? ' Form 1098 (Mortgage + SALT) থাকলে Schedule A তুলনা করুন।' : ''
            }`,
      nodeId: primaryStatus === 'MFS' && s.spouseItemizes ? 'fs_mfs_itemized_lock' : 'dc_std_deduction',
    },
    {
      title: '2. Dependents & Form 8332',
      state:
        s.dependentSit === 'unrelated_qr' || s.dependentSit === 'child_noncustodial_8332'
          ? 'caution'
          : 'optimal',
      stateLabel:
        s.dependentSit === 'none'
          ? 'No Dependent'
          : s.dependentSit === 'child_released_8332'
            ? 'Released via 8332'
            : s.dependentSit === 'child_noncustodial_8332'
              ? 'Claimed via 8332'
              : 'Eligible Dependent',
      detailBn:
        s.dependentSit === 'none'
          ? 'ডিপেন্ডেন্ট না থাকায় >৫০% বাড়ির খরচ বা HOH/QSS-এর টেস্ট প্রযোজ্য নয়।'
          : s.dependentSit === 'child_released_8332'
            ? 'Form 8332-এ CTC স্পাউসকে দিলেও Custodial প্যারেন্টের HOH ও EITC অক্ষুণ্ণ থাকে।'
            : s.dependentSit === 'child_noncustodial_8332'
              ? 'Form 8332 থাকলে শুধু CTC ($2,200) বা ODC ($500) পাবেন, HOH বা EITC নয়।'
              : s.dependentSit === 'unrelated_qr'
                ? 'সারা বছর থাকলে অ-আত্মীয় QR ($500 ODC) হন, কিন্তু HOH দেয় না।'
                : s.dependentSit === 'parent_qr'
                  ? 'মা-বাবা আলাদা থাকলেও QR (<$5,300 আয় ও >৫০% সাপোর্ট) হলে HOH (Unmarried/NRA ক্ষেত্রে) ও $500 ODC দেয়।'
                  : 'সন্তানের বয়স (<19/<24 student) ও রেসিডেন্সি (>৬ মাস) যাচাই করুন।',
      nodeId:
        s.dependentSit === 'child_released_8332' || s.dependentSit === 'child_noncustodial_8332'
          ? 'dep_8332'
          : s.dependentSit === 'parent_qr'
            ? 'dep_qr_parent'
            : 'hub_dependents',
    },
    {
      title: '3. Rental Property (Schedule E)',
      state:
        s.rentalStatus === 'loss' && primaryStatus === 'MFS'
          ? isMfsTogetherAnyDay
            ? 'restricted'
            : 'caution'
          : 'optimal',
      stateLabel:
        s.rentalStatus === 'none'
          ? 'No Rental'
          : s.rentalStatus === 'profit'
            ? 'Net Rental Profit'
            : primaryStatus === 'MFS'
              ? isMfsTogetherAnyDay
                ? 'Loss $0 (MFS Trap!)'
                : 'Loss Cap $12.5k'
              : 'Up to $25k Loss',
      detailBn:
        s.rentalStatus === 'profit'
          ? 'Rental Profit সরাসরি AGI ও MAGI বাড়ায়—যার ফলে EITC Investment Income সীমা (~$12.2k), 3.8% NIIT ও Social Security ট্যাক্সযোগ্যতা বেড়ে যেতে পারে!'
          : s.rentalStatus === 'loss'
            ? primaryStatus === 'MFS' && isMfsTogetherAnyDay
              ? 'বছরের ১ দিনও একসাথে থাকায় MFS-এ $25,000 প্যাসিভ লস ছাড় $0 (Form 8582-এ আটকাবে)!'
              : 'Active Participation থাকলে $25,000 ($12.5k if MFS all-year apart) পর্যন্ত লস W-2 আয় থেকে বাদ যায়।'
            : 'ভাড়া বাড়ির আয় (Profit) হলে AGI/NIIT বাড়ে, আর লস (Loss) হলে Form 8582 ও MFS নিয়ম প্রযোজ্য হয়।',
      nodeId: 'inc_rental',
    },
    {
      title: '4. Capital Gain / Loss (1099-B)',
      state:
        (s.capitalStatus === 'net_loss' && primaryStatus === 'MFS') ||
        (hasCapitalGain && s.highIncome125k && primaryStatus === 'MFS')
          ? 'restricted'
          : hasCapitalGain && eitcEligible
            ? 'caution'
            : 'optimal',
      stateLabel:
        s.capitalStatus === 'none'
          ? 'No 1099-B Activity'
          : s.capitalStatus === 'short_term_gain'
            ? 'STCG (Ordinary Rate)'
            : s.capitalStatus === 'long_term_gain'
              ? 'LTCG (0%/15%/20%)'
              : primaryStatus === 'MFS'
                ? 'Loss Cap $1,500'
                : 'Loss Cap $3,000',
      detailBn:
        s.capitalStatus === 'short_term_gain'
          ? 'Short-Term Gain আপনার সাধারণ ট্যাক্স ব্র্যাকেটে (Filing Status অনুযায়ী ১০%–৩৭%) ট্যাক্স হয় এবং EITC Investment Cap ও NIIT-তে যোগ হয়!'
          : s.capitalStatus === 'long_term_gain'
            ? 'Long-Term Gain-এ ০%/১৫%/২০% সুবিধাজনক রেট (MFJ-তে ০% সীমা Single-এর দ্বিগুণ)। তবে এটি EITC Investment Cap (~$12.2k) ও NIIT বাড়ায়।'
            : s.capitalStatus === 'net_loss'
              ? `Capital Loss সীমা ${primaryStatus === 'MFS' ? '$1,500 (MFS-এ অর্ধেক!)' : '$3,000'}। স্পাউস IRA Wash Sale (Rev. Rul. 2008-5) এড়িয়ে চলুন।`
              : 'Consolidated 1099 (Fidelity/Robinhood/Schwab) থেকে Gain বা Loss যাচাই করুন।',
      nodeId: 'inc_cap_gains',
    },
    {
      title: '5. 401(k), 1099-R & IRA Rules',
      state: primaryStatus === 'MFS' && isMfsTogetherAnyDay ? 'restricted' : 'optimal',
      stateLabel:
        primaryStatus === 'MFS' && isMfsTogetherAnyDay
          ? 'IRA $0–$10k · Loan $0'
          : s.has401k_1099R
            ? 'Check 1099-R & Box 13'
            : 'Full Access',
      detailBn:
        primaryStatus === 'MFS'
          ? `Student Loan Interest $0।${
              isMfsTogetherAnyDay
                ? ' ১ দিনও একসাথে থাকায় Traditional/Roth IRA সীমা মাত্র $0–$10,000!'
                : ' পুরো বছর আলাদা থাকায় IRA-তে Single সীমা।'
            }`
          : s.has401k_1099R
            ? 'বয়স <৫৯.৫ হলে ১৮ বছর চাকরি করলেও 401(k) উত্তোলনে ১০% পেনাল্টি (Form 5329) আসে! Direct Rollover (Code G) ও Backdoor Roth (8606) চেক করুন।'
            : 'Student Loan ($2,500), HSA (8889) ও IRA পূর্ণ সীমায় প্রযোজ্য।',
      nodeId: s.has401k_1099R ? 'inc_401k_rules' : 'dc_adj_ira',
    },
    {
      title: '6. Credits (CTC / EITC / 2441 / AOTC)',
      state:
        (primaryStatus === 'MFS' && !livedApartLast6Mo) || eitcBlockedByNraLivingTogether || (s.has1095A && primaryStatus === 'MFS')
          ? 'restricted'
          : primaryStatus === 'MFS' && livedApartLast6Mo
            ? 'caution'
            : 'optimal',
      stateLabel: eitcBlockedByNraLivingTogether
        ? 'CTC OK · EITC DENIED (§32(d))'
        : primaryStatus === 'MFS' && !livedApartLast6Mo
          ? 'EITC / 2441 / AOTC Blocked'
          : primaryStatus === 'MFS' && livedApartLast6Mo
            ? 'EITC & 2441 OK · AOTC $0'
            : 'Credits Unlocked',
      detailBn: eitcBlockedByNraLivingTogether
        ? 'NRA স্পাউসের সাথে একসাথে থাকলে বা MFJ-তে স্পাউসের SSN না থাকলে EITC পাওয়া যায় না! তবে HOH হলে $2,200 CTC পাবেন।'
        : primaryStatus === 'MFS'
          ? livedApartLast6Mo
            ? 'শেষ ৬ মাস আলাদা থাকায় সন্তানসহ MFS-এও EITC ও Care Credit (Form 2441) পাওয়া যাবে, তবে AOTC ও 1095-A PTC নিষিদ্ধ।'
            : 'MFS-এ একসাথে থাকলে EITC, AOTC/LLC, Form 2441 এবং ACA PTC (1095-A) বন্ধ থাকে।'
          : 'সন্তানের SSN থাকলে $2,200 CTC (<17), নতুবা $500 ODC; শিশু <১৩ হলে Form 2441 এবং যোগ্যতা সাপেক্ষে EITC ও AOTC।',
      nodeId: s.hasChildCareUnder13 ? 'dc_credits_care' : 'dc_credits_eitc',
    },
    {
      title: '7. Social Security (SSA-1099)',
      state: isMfsTogetherAnyDay && s.hasSS ? 'restricted' : 'optimal',
      stateLabel: isMfsTogetherAnyDay
        ? '$0 Base Trap!'
        : primaryStatus === 'MFJ'
          ? '$32k/$44k Base'
          : '$25k/$34k Base',
      detailBn: isMfsTogetherAnyDay
        ? 'সতর্কতা: MFS-এ বছরের ১ দিনও একসাথে থাকলে Social Security-র কোনো ছাড় থাকে না—প্রথম ডলার থেকেই ৮৫% ট্যাক্সেবল হতে পারে!'
        : primaryStatus === 'QSS'
          ? 'QSS-এ Standard Deduction $32,200 হলেও Social Security বেস কিন্তু MFJ-এর $32k নয়—$25,000/$34,000!'
          : 'Social Security-র ০%, ৫০% বা ৮৫% ট্যাক্সযোগ্যতা আপনার Filing Status অনুযায়ী সুরক্ষিত সীমা পায়।',
      nodeId: 'inc_retirement_ss',
    },
    {
      title: '8. NIIT (3.8%) & Addl Medicare',
      state: primaryStatus === 'MFS' && s.highIncome125k ? 'restricted' : 'optimal',
      stateLabel:
        primaryStatus === 'MFS'
          ? '$125,000 MAGI (Halved!)'
          : primaryStatus === 'MFJ' || primaryStatus === 'QSS'
            ? '$250,000 MAGI'
            : '$200,000 MAGI',
      detailBn:
        primaryStatus === 'MFS'
          ? 'MFS-এ ৩.৮% NIIT (Form 8960) এবং ০.৯% অতিরিক্ত মেডিকেয়ার ট্যাক্স মাত্র $125,000 থেকেই শুরু হয়!'
          : 'MAGI সীমা পার হলে ইনভেস্টমেন্ট আয়ের (Gain/Rental Profit/Int/Div) ওপর ৩.৮% NIIT বসে।',
      nodeId: 'inc_niit',
    },
    {
      title: '9. Sched C (QBI), K-1 & Kiddie Tax',
      state: primaryStatus === 'MFS' && (s.hasChildUnearned2700 || s.hasSchedC_1099NEC_K) ? 'caution' : 'optimal',
      stateLabel:
        primaryStatus === 'MFJ' || primaryStatus === 'QSS' ? '2x QBI · Joint Rate' : '1x QBI Limit',
      detailBn: `${
        s.hasChildUnearned2700
          ? `সন্তানের Unearned Income >$2,700 হলে Form 8615-এ ${
              primaryStatus === 'MFS' ? 'বেশি আয়ের প্যারেন্টের সর্বোচ্চ' : 'বাবা-মায়ের'
            } রেট বসবে! `
          : ''
      }${
        s.hasSchedC_1099NEC_K || s.hasK1
          ? `Schedule C / K-1 থাকলে ২০% QBI সীমা ${
              primaryStatus === 'MFJ' || primaryStatus === 'QSS' ? 'দ্বিগুণ (~$403k)' : 'একক (~$201k)'
            }।`
          : 'Schedule C / K-1 থাকলে SE ট্যাক্স ও ২০% QBI (Form 8995) হিসাব করুন।'
      }`,
      nodeId: s.hasChildUnearned2700 ? 'dep_kiddie_tax' : 'inc_qbi',
    },
    {
      title: '10. Safe Harbor, FBAR & Form 8867',
      state:
        form8867Reasons.length > 0 || (primaryStatus === 'MFS' && s.priorAgiOver75k) || s.hasForeignAccounts
          ? 'caution'
          : 'optimal',
      stateLabel:
        form8867Reasons.length > 0
          ? `Form 8867 Req (${form8867Reasons.length})`
          : primaryStatus === 'MFS' && s.priorAgiOver75k
            ? '110% @ >$75k MFS!'
            : 'Standard Compliance',
      detailBn: `${
        primaryStatus === 'MFS'
          ? 'MFS-এ গত বছরের AGI $75k ছাড়ালেই ১১০% Safe Harbor লাগে! '
          : ''
      }${s.hasForeignAccounts ? 'বিদেশি অ্যাকাউন্ট >$10k হলে FBAR (FinCEN 114) ও Form 8938 চেক করুন। ' : ''}${
        form8867Reasons.length > 0
          ? `Form 8867 বাধ্যতামূলক: ${form8867Reasons.join(', ')}।`
          : 'Form 8867 ট্রিগার হয়নি।'
      }`,
      nodeId: s.hasForeignAccounts ? 'comp_fbar' : form8867Reasons.length > 0 ? 'comp_8867' : 'pay_estimated',
    },
  ];

  return {
    primaryStatus,
    primaryTitle,
    stdDeduction2026,
    alternativeStatus,
    reasoningBn,
    warningsBn,
    form8867Reasons,
    linkedNodeId,
    homeCostTestRelevant,
    domains,
  };
}

export const DecisionMatrix: React.FC<DecisionMatrixProps> = ({
  onJumpToNode,
  onOpenCalculator,
}) => {
  const [intake, setIntake] = useState<IntakeState>(DEFAULT_INTAKE);
  const [domainFilter, setDomainFilter] = useState<string>('All');
  const [expandedMatrixRow, setExpandedMatrixRow] = useState<string | null>('row_std_ded');
  const [showInstitutions, setShowInstitutions] = useState(false);

  const result = useMemo(() => evaluateClientIntake(intake), [intake]);

  const applyPreset = (
    preset: 'sep_8332' | 'nra_together' | 'ca_mfs' | 'widower_qss' | 'mfs_8mo_rental'
  ) => {
    if (preset === 'sep_8332') {
      setIntake({
        ...DEFAULT_INTAKE,
        marital: 'married',
        separationDuration: 'apart_last_6mo',
        dependentSit: 'child_released_8332',
        paidOver50Home: true,
      });
    } else if (preset === 'nra_together') {
      setIntake({
        ...DEFAULT_INTAKE,
        marital: 'married',
        separationDuration: 'together',
        nraSpouse: true,
        wantJointWithNra: false,
        dependentSit: 'child_over_6mo',
        paidOver50Home: true,
      });
    } else if (preset === 'ca_mfs') {
      setIntake({
        ...DEFAULT_INTAKE,
        marital: 'married',
        separationDuration: 'together',
        preferSeparateMfs: true,
        communityState: true,
        spouseItemizes: true,
        dependentSit: 'none',
        hasEduOrStudentLoan: true,
        highIncome125k: true,
        priorAgiOver75k: true,
      });
    } else if (preset === 'widower_qss') {
      setIntake({
        ...DEFAULT_INTAKE,
        marital: 'widowed',
        deathTiming: 'prior_2_years',
        remarried: false,
        dependentSit: 'child_all_year',
        paidOver50Home: true,
        hasSS: true,
      });
    } else if (preset === 'mfs_8mo_rental') {
      setIntake({
        ...DEFAULT_INTAKE,
        marital: 'married',
        separationDuration: 'apart_last_6mo',
        preferSeparateMfs: true,
        dependentSit: 'none',
        hasSS: true,
        rentalStatus: 'loss',
        capitalStatus: 'net_loss',
      });
    }
  };

  const filteredMatrixRows = useMemo(() => {
    if (domainFilter === 'All') return MASTER_MATRIX_ROWS;
    return MASTER_MATRIX_ROWS.filter((r) => r.domain === domainFilter);
  }, [domainFilter]);

  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
      {/* Section Header & Quick Critical Presets */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight text-balance">
            Pro Tax Preparer Decision Matrix & 10-Domain Ripple Engine
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            ক্লায়েন্টের তথ্য ও সব ডকুমেন্ট অ্যাটাচমেন্ট সিলেক্ট করলে মুহূর্তেই সঠিক Filing Status ও ১০টি সংযুক্ত ট্যাক্স ডোমেইনের প্রভাব দেখাবে।
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-slate-500 mr-1">Critical Presets:</span>
          <button
            type="button"
            onClick={() => applyPreset('sep_8332')}
            className="px-3 py-1.5 text-xs font-medium bg-white border border-slate-200 rounded-lg hover:border-blue-400 hover:bg-blue-50 text-slate-700 whitespace-nowrap"
          >
            Separated + 8332
          </button>
          <button
            type="button"
            onClick={() => applyPreset('nra_together')}
            className="px-3 py-1.5 text-xs font-medium bg-white border border-slate-200 rounded-lg hover:border-blue-400 hover:bg-blue-50 text-slate-700 whitespace-nowrap"
          >
            NRA Together (EITC Trap)
          </button>
          <button
            type="button"
            onClick={() => applyPreset('mfs_8mo_rental')}
            className="px-3 py-1.5 text-xs font-medium bg-white border border-slate-200 rounded-lg hover:border-blue-400 hover:bg-blue-50 text-slate-700 whitespace-nowrap"
          >
            MFS 8-Mo + Rental/SS
          </button>
          <button
            type="button"
            onClick={() => applyPreset('ca_mfs')}
            className="px-3 py-1.5 text-xs font-medium bg-white border border-slate-200 rounded-lg hover:border-blue-400 hover:bg-blue-50 text-slate-700 whitespace-nowrap"
          >
            CA MFS + Loan
          </button>
          <button
            type="button"
            onClick={() => applyPreset('widower_qss')}
            className="px-3 py-1.5 text-xs font-medium bg-white border border-slate-200 rounded-lg hover:border-blue-400 hover:bg-blue-50 text-slate-700 whitespace-nowrap"
          >
            Widowed 2025 + SS
          </button>
          <button
            type="button"
            onClick={() => setIntake(DEFAULT_INTAKE)}
            className="p-1.5 text-slate-500 hover:text-slate-900 bg-white border border-slate-200 rounded-lg"
            title="Reset intake"
            aria-label="Reset intake"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Interactive Intake + Live Ripple Engine */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Client Fact Intake Controls */}
        <section className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-blue-700" />
              Client Facts Intake (৩১ ডিসেম্বর)
            </h2>
          </div>

          {/* 1. Marital Status */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              ১. বছরের শেষ দিনে (Dec 31) বৈবাহিক অবস্থা:
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              {[
                { id: 'never_married', label: 'Never Married' },
                { id: 'married', label: 'Married' },
                { id: 'divorced', label: 'Legally Divorced' },
                { id: 'widowed', label: 'Widowed (মৃত)' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setIntake((p) => ({ ...p, marital: opt.id as MaritalState }))}
                  className={`px-3 py-2 text-xs font-medium rounded-lg border text-left transition-colors ${
                    intake.marital === opt.id
                      ? 'bg-blue-700 text-white border-blue-700'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Conditional Married Options */}
          {intake.marital === 'married' && (
            <div className="space-y-3 pt-2 border-t border-slate-100">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  স্পাউসের সাথে বসবাসের অবস্থা (Critical 6-Mo vs 12-Mo Rule):
                </label>
                <select
                  value={intake.separationDuration}
                  onChange={(e) =>
                    setIntake((p) => ({
                      ...p,
                      separationDuration: e.target.value as SeparationDuration,
                    }))
                  }
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="together">একসাথে থাকেন (বা শেষ ৬ মাসের মধ্যে থেকেছেন)</option>
                  <option value="apart_last_6mo">শুধু শেষ ৬ মাস আলাদা (Jul 1 – Dec 31)</option>
                  <option value="apart_all_year">পুরো ১২ মাস আলাদা (১ দিনও একসাথে নন)</option>
                </select>
              </div>

              {[
                { key: 'nraSpouse', label: 'স্পাউস Nonresident Alien (SSN/Green Card নেই)' },
                ...(intake.nraSpouse
                  ? [{ key: 'wantJointWithNra', label: '§6013(g) করে NRA স্পাউসসহ MFJ করতে চান' }]
                  : []),
                { key: 'preferSeparateMfs', label: 'আলাদা রিটার্ন (MFS) ফাইল করতে চান' },
                { key: 'communityState', label: 'Community Property State (CA, TX, WA, AZ, etc.)' },
                { key: 'spouseItemizes', label: 'স্পাউস Itemized Deduction (Schedule A) নিচ্ছেন' },
              ].map((item) => (
                <label
                  key={item.key}
                  className="flex items-start gap-2.5 text-xs text-slate-700 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={Boolean(intake[item.key as keyof IntakeState])}
                    onChange={(e) =>
                      setIntake((p) => ({ ...p, [item.key]: e.target.checked }))
                    }
                    className="mt-0.5 rounded border-slate-300 text-blue-700 focus:ring-blue-600"
                  />
                  <span>{item.label}</span>
                </label>
              ))}
            </div>
          )}

          {/* Conditional Widowed Options */}
          {intake.marital === 'widowed' && (
            <div className="space-y-2.5 pt-2 border-t border-slate-100">
              <label className="block text-xs font-semibold text-slate-700">
                স্পাউস কখন মারা গেছেন?
              </label>
              <select
                value={intake.deathTiming}
                onChange={(e) =>
                  setIntake((p) => ({ ...p, deathTiming: e.target.value as DeathTiming }))
                }
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                <option value="current_year">এই ট্যাক্স বছরেই (Year of Death)</option>
                <option value="prior_2_years">আগের ১–২ বছরের মধ্যে (QSS Window)</option>
                <option value="older">২ বছরের বেশি আগে</option>
              </select>
              <label className="flex items-start gap-2.5 text-xs text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={intake.remarried}
                  onChange={(e) => setIntake((p) => ({ ...p, remarried: e.target.checked }))}
                  className="mt-0.5 rounded border-slate-300 text-blue-700"
                />
                <span>৩১ ডিসেম্বরের আগে পুনরায় বিয়ে করেছেন</span>
              </label>
            </div>
          )}

          {/* 2. Dependent Situation */}
          <div className="pt-2 border-t border-slate-100">
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              ২. ডিপেন্ডেন্ট / Qualifying Person পরিস্থিতি:
            </label>
            <select
              value={intake.dependentSit}
              onChange={(e) =>
                setIntake((p) => ({ ...p, dependentSit: e.target.value as DependentSituation }))
              }
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="none">কোনো Qualifying Person / Dependent নেই</option>
              <option value="child_over_6mo">যোগ্য সন্তান সাথে থাকে (&gt;৬ মাস, &lt;১২ মাস)</option>
              <option value="child_all_year">যোগ্য সন্তান পুরো বছর (১২ মাস) সাথে থাকে</option>
              <option value="child_released_8332">সন্তান সাথে থাকে, কিন্তু Form 8332 দিয়ে স্পাউসকে দিয়েছেন</option>
              <option value="child_noncustodial_8332">সন্তান অন্য প্যারেন্টের কাছে, আপনি Form 8332 পেয়েছেন</option>
              <option value="parent_qr">যোগ্য মা/বাবা (QR, আলাদা বাসা হলেও আপনি খরচ দেন)</option>
              <option value="unrelated_qr">বন্ধু / পার্টনার সারা বছর বাসায় (QR, অ-আত্মীয়)</option>
            </select>
          </div>

          {/* Conditional >50% Home Maintenance Cost (ONLY shown when HOH or QSS can apply!) */}
          {result.homeCostTestRelevant ? (
            <div className="pt-2 border-t border-slate-100 bg-blue-50/50 rounded-lg p-2.5 border border-blue-100">
              <label className="flex items-start gap-2.5 text-xs text-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={intake.paidOver50Home}
                  onChange={(e) => setIntake((p) => ({ ...p, paidOver50Home: e.target.checked }))}
                  className="mt-0.5 rounded border-slate-300 text-blue-700"
                />
                <span>
                  <strong className="text-blue-900">বাড়ির মোট খরচের &gt;৫০%</strong> করদাতা নিজে দিয়েছেন (HOH/QSS এর জন্য বাধ্যতামূলক টেস্ট)
                </span>
              </label>
            </div>
          ) : (
            <div className="text-[11px] text-slate-500 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
              Qualifying HOH/QSS Person না থাকায় (বা Married Joint/MFS হওয়ায়) &gt;৫০% বাড়ির খরচের টেস্ট এখানে প্রযোজ্য নয়।
            </div>
          )}

          {/* 3. Complete Client Attachments & Profit/Loss/Gain Profile */}
          <div className="pt-3 border-t border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900">
                ৩. ক্লায়েন্টের সব ডকুমেন্ট ও আর্থিক তথ্য:
              </span>
              <button
                type="button"
                onClick={() => setShowInstitutions((v) => !v)}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-700 hover:text-blue-900"
              >
                <Building2 className="w-3 h-3" />
                {showInstitutions ? 'Hide Issuers' : 'Bank/Broker List'}
              </button>
            </div>

            {showInstitutions && (
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-2 text-[11px]">
                <div className="font-bold text-slate-800">
                  কোন প্রতিষ্ঠান থেকে কোন ট্যাক্স স্টেটমেন্ট আসে:
                </div>
                {INSTITUTION_GROUPS.map((g) => (
                  <div key={g.form} className="leading-snug">
                    <span className="font-mono-tabular font-semibold text-blue-800">{g.form}: </span>
                    <span className="text-slate-600">{g.issuers}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Rental Profit vs Loss */}
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                ভাড়া বাড়ি (Schedule E / Form 1098):
              </label>
              <select
                value={intake.rentalStatus}
                onChange={(e) =>
                  setIntake((p) => ({ ...p, rentalStatus: e.target.value as RentalStatus }))
                }
                className="w-full px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg"
              >
                <option value="none">কোনো Rental Property নেই</option>
                <option value="profit">Rental Net Profit (ভাড়া থেকে নিট লাভ)</option>
                <option value="loss">Rental Net Loss (প্যাসিভ লস / Depreciation)</option>
              </select>
            </div>

            {/* Capital Gain vs Loss */}
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                স্টক / ক্রিপ্টো (1099-B / Fidelity / Robinhood / Schwab):
              </label>
              <select
                value={intake.capitalStatus}
                onChange={(e) =>
                  setIntake((p) => ({ ...p, capitalStatus: e.target.value as CapitalStatus }))
                }
                className="w-full px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg"
              >
                <option value="none">কোনো Stock / Crypto বিক্রি নেই</option>
                <option value="short_term_gain">Short-Term Capital Gain (&le;১ বছর)</option>
                <option value="long_term_gain">Long-Term Capital Gain (&gt;১ বছর)</option>
                <option value="net_loss">Net Capital Loss (লস হয়েছে)</option>
              </select>
            </div>

            {/* All Client Tax Form Attachments */}
            <div className="space-y-1.5 pt-1">
              {[
                { key: 'hasW2', label: 'W-2 (চাকরি/বেতন — Box 1, 2, 12, 13)' },
                { key: 'hasSchedC_1099NEC_K', label: '1099-NEC / 1099-K / Sched C (Stripe, PayPal, Uber, Upwork)' },
                { key: 'hasIntDiv', label: '1099-INT / 1099-DIV (Chase, Ally, Vanguard, HYSA)' },
                { key: 'has401k_1099R', label: '1099-R / 5498 (401(k)/IRA — Fidelity NetBenefits, Empower)' },
                { key: 'hasSS', label: 'SSA-1099 (Social Security সুবিধা)' },
                { key: 'hasK1', label: 'Schedule K-1 (Partnership 1065 / S-Corp 1120-S)' },
                { key: 'has1098Mortgage', label: 'Form 1098 / Property Tax (Rocket, Mr. Cooper, Schedule A)' },
                { key: 'hasEduOrStudentLoan', label: '1098-E / 1098-T (Nelnet/MOHELA লোন ও কলেজ টিউশন)' },
                { key: 'hasHSA', label: '5498-SA / 1099-SA (Optum, HealthEquity HSA)' },
                { key: 'has1095A', label: 'Form 1095-A (HealthCare.gov / State Exchange)' },
                { key: 'hasChildCareUnder13', label: 'Child Care Receipt (<১৩ বছর শিশু — Form 2441)' },
                { key: 'hasChildUnearned2700', label: 'সন্তানের বিনিয়োগ আয় >$2,700 (Kiddie Tax 8615)' },
                { key: 'hasForeignAccounts', label: 'বিদেশি আয় / ব্যাংক ব্যালেন্স >$10k (FBAR / 8938 / 1116)' },
                { key: 'highIncome125k', label: 'MAGI $125,000+ (NIIT / Addl Medicare চেক)' },
                { key: 'priorAgiOver75k', label: 'গত বছরের AGI $75,000+ (110% Safe Harbor চেক)' },
              ].map((item) => (
                <label
                  key={item.key}
                  className="flex items-start gap-2 text-[11.5px] text-slate-700 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={Boolean(intake[item.key as keyof IntakeState])}
                    onChange={(e) =>
                      setIntake((p) => ({ ...p, [item.key]: e.target.checked }))
                    }
                    className="mt-0.5 rounded border-slate-300 text-blue-700"
                  />
                  <span>{item.label}</span>
                </label>
              ))}
            </div>
          </div>
        </section>

        {/* Right: Real-time Determination + 10 Connected Domains */}
        <section className="lg:col-span-8 space-y-4">
          {/* Primary Decision Banner */}
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <div className="text-xs font-semibold text-blue-700">
                  Recommended Filing Status · 2026 Std Deduction:{' '}
                  <span className="font-mono-tabular">{result.stdDeduction2026}</span>
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mt-1">{result.primaryTitle}</h2>
                {result.alternativeStatus && (
                  <p className="text-xs text-slate-500 mt-1">
                    বিকল্প অপশন:{' '}
                    <span className="font-medium text-slate-700">{result.alternativeStatus}</span>
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0 self-start sm:self-center">
                {onOpenCalculator && (
                  <button
                    type="button"
                    onClick={onOpenCalculator}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-blue-700 text-white rounded-lg hover:bg-blue-800 whitespace-nowrap"
                  >
                    <Calculator className="w-3.5 h-3.5" />
                    Calculate Tax
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onJumpToNode(result.linkedNodeId)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-slate-900 text-white rounded-lg hover:bg-slate-800 whitespace-nowrap"
                >
                  Explore Rule
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed mt-4">{result.reasoningBn}</p>

            {/* Critical Alerts if triggered */}
            {result.warningsBn.length > 0 && (
              <div className="mt-4 space-y-2">
                {result.warningsBn.map((warn, i) => (
                  <div
                    key={i}
                    className="bg-rose-50 border border-rose-200 rounded-lg px-3.5 py-2.5 text-xs text-rose-900 flex items-start gap-2"
                  >
                    <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <span>{warn}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 10 Connected Domain Impact Cards */}
          <div>
            <h3 className="text-xs font-semibold text-slate-500 mb-2.5">
              Connected Ripple-Effect Matrix (এই স্ট্যাটাস ও ডকুমেন্টের কারণে বাকি ১০টি ডোমেইনে যা ঘটবে)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {result.domains.map((dom) => {
                const stateStyles =
                  dom.state === 'optimal'
                    ? {
                        badge: 'text-emerald-800 bg-emerald-50 border-emerald-200',
                        icon: <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />,
                      }
                    : dom.state === 'caution'
                      ? {
                          badge: 'text-amber-800 bg-amber-50 border-amber-200',
                          icon: <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />,
                        }
                      : {
                          badge: 'text-rose-800 bg-rose-50 border-rose-200',
                          icon: <XCircle className="w-3.5 h-3.5 text-rose-600 shrink-0" />,
                        };

                return (
                  <div
                    key={dom.title}
                    className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-slate-900">{dom.title}</span>
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-mono-tabular font-semibold rounded border ${stateStyles.badge}`}
                        >
                          {stateStyles.icon}
                          {dom.stateLabel}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed mt-2">{dom.detailBn}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onJumpToNode(dom.nodeId)}
                      className="text-[11px] font-semibold text-blue-700 hover:text-blue-900 inline-flex items-center gap-1 self-start"
                    >
                      Open in Knowledge Graph <ArrowUpRight className="w-3 h-3" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      {/* Master 5-Status × 18-Rule Comparison Matrix */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Master Cross-Domain Comparison Matrix (৫টি Filing Status বনাম ১৮টি প্রো নিয়ম)
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              কোনো সারিতে ক্লিক করলে প্রিপেয়ারারের জন্য বিস্তারিত নোট ও গ্রাফে যাওয়ার লিংক খুলবে। হাইলাইটেড কলামটি আপনার বর্তমান নির্ণীত স্ট্যাটাস ({result.primaryStatus})।
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto">
            {['All', 'Core', 'Dependents', 'Deductions', 'Credits', 'Investment & Retirement', 'Compliance'].map(
              (dom) => (
                <button
                  key={dom}
                  type="button"
                  onClick={() => setDomainFilter(dom)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors ${
                    domainFilter === dom
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {dom}
                </button>
              )
            )}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-700">
                <th className="py-3 px-4 min-w-[220px]">Tax Rule / Connected Domain</th>
                {(['Single', 'MFJ', 'MFS', 'HOH', 'QSS'] as const).map((col) => (
                  <th
                    key={col}
                    className={`py-3 px-3.5 min-w-[155px] ${
                      result.primaryStatus === col
                        ? 'bg-blue-50 text-blue-800 border-x border-blue-200'
                        : ''
                    }`}
                  >
                    {col}
                    {result.primaryStatus === col ? ' (Selected)' : ''}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredMatrixRows.map((row: MatrixRow) => {
                const isExpanded = expandedMatrixRow === row.id;
                return (
                  <React.Fragment key={row.id}>
                    <tr
                      onClick={() => setExpandedMatrixRow(isExpanded ? null : row.id)}
                      className="hover:bg-slate-50/80 cursor-pointer transition-colors"
                    >
                      <td className="py-3 px-4 font-semibold text-slate-900">
                        <div>{row.dimension}</div>
                        <div className="text-[11px] font-normal text-slate-500 mt-0.5">
                          {row.dimensionBn}
                        </div>
                      </td>
                      <td
                        className={`py-3 px-3.5 font-mono-tabular text-slate-700 ${
                          result.primaryStatus === 'Single' ? 'bg-blue-50/40 font-semibold text-slate-900' : ''
                        }`}
                      >
                        {row.single}
                      </td>
                      <td
                        className={`py-3 px-3.5 font-mono-tabular text-slate-700 ${
                          result.primaryStatus === 'MFJ' ? 'bg-blue-50/40 font-semibold text-slate-900' : ''
                        }`}
                      >
                        {row.mfj}
                      </td>
                      <td
                        className={`py-3 px-3.5 font-mono-tabular ${
                          row.mfs.includes('DISALLOWED') ||
                          row.mfs.includes('LOCKED') ||
                          row.mfs.includes('$0') ||
                          row.mfs.includes('Penalty') ||
                          row.mfs.includes('HIGHER') ||
                          row.mfs.includes('Halved')
                            ? 'text-rose-700 font-semibold'
                            : 'text-slate-700'
                        } ${result.primaryStatus === 'MFS' ? 'bg-blue-50/40' : ''}`}
                      >
                        {row.mfs}
                      </td>
                      <td
                        className={`py-3 px-3.5 font-mono-tabular text-slate-700 ${
                          result.primaryStatus === 'HOH' ? 'bg-blue-50/40 font-semibold text-slate-900' : ''
                        }`}
                      >
                        {row.hoh}
                      </td>
                      <td
                        className={`py-3 px-3.5 font-mono-tabular text-slate-700 ${
                          result.primaryStatus === 'QSS' ? 'bg-blue-50/40 font-semibold text-slate-900' : ''
                        }`}
                      >
                        {row.qss}
                      </td>
                    </tr>
                    {isExpanded && (
                      <tr className="bg-slate-50">
                        <td colSpan={6} className="px-4 py-3 border-b border-slate-200">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <p className="text-xs text-slate-700 leading-relaxed">
                              <strong className="text-slate-900">Tax Preparer Insight: </strong>
                              {row.preparerNoteBn}
                            </p>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onJumpToNode(row.linkedNodeId);
                              }}
                              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-blue-700 bg-white border border-blue-200 rounded-lg hover:bg-blue-50 whitespace-nowrap shrink-0"
                            >
                              Inspect in Graph <ArrowUpRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
