export type NodeCategory =
  | 'core'
  | 'filing_status'
  | 'dependents'
  | 'income'
  | 'deductions_credits'
  | 'compliance';

export interface CrossLink {
  targetId: string;
  label: string;
  reasonBn: string;
}

export interface TaxNode {
  id: string;
  titleEn: string;
  titleBn: string;
  category: NodeCategory;
  shortMetric: string;
  irsRef: string;
  summaryBn: string;
  keyRules: string[];
  practicalExample: string;
  preparerTrap: string;
  documentsRequired: string[];
  childrenIds: string[];
  crossLinks: CrossLink[];
}

export const CATEGORY_META: Record<
  NodeCategory,
  { label: string; labelBn: string; accentHex: string; lightBg: string; borderHex: string; textHex: string }
> = {
  core: {
    label: 'Form 1040 Core',
    labelBn: 'মূল ফর্ম ১০৪০',
    accentHex: '#0F172A',
    lightBg: '#F1F5F9',
    borderHex: '#CBD5E1',
    textHex: '#0F172A',
  },
  filing_status: {
    label: 'Filing Status',
    labelBn: 'ফাইলিং স্ট্যাটাস',
    accentHex: '#1D4ED8',
    lightBg: '#EFF6FF',
    borderHex: '#BFDBFE',
    textHex: '#1E40AF',
  },
  dependents: {
    label: 'Dependents (QC/QR)',
    labelBn: 'ডিপেন্ডেন্ট ও কিডি ট্যাক্স',
    accentHex: '#059669',
    lightBg: '#ECFDF5',
    borderHex: '#A7F3D0',
    textHex: '#065F46',
  },
  income: {
    label: 'Income, Rental & Retirement',
    labelBn: 'আয়, রেন্টাল, ব্যবসা ও রিটায়ারমেন্ট',
    accentHex: '#D97706',
    lightBg: '#FFFBEB',
    borderHex: '#FDE68A',
    textHex: '#92400E',
  },
  deductions_credits: {
    label: 'Deductions & Credits',
    labelBn: 'ডিডাকশন ও ক্রেডিট',
    accentHex: '#0284C7',
    lightBg: '#F0F9FF',
    borderHex: '#BAE6FD',
    textHex: '#075985',
  },
  compliance: {
    label: 'Payments, Intl & Compliance',
    labelBn: 'পেমেন্ট, আন্তর্জাতিক ও কমপ্লায়েন্স',
    accentHex: '#DC2626',
    lightBg: '#FEF2F2',
    borderHex: '#FECACA',
    textHex: '#991B1B',
  },
};

export const TAX_NODES: Record<string, TaxNode> = {
  root_1040: {
    id: 'root_1040',
    titleEn: 'U.S. Individual Return (Form 1040)',
    titleBn: 'আমেরিকান ইনডিভিজুয়াল ট্যাক্স রিটার্ন সিস্টেম',
    category: 'core',
    shortMetric: 'Tax Year 2025 / 2026',
    irsRef: 'Form 1040 · Pub 17 & Pub 501',
    summaryBn:
      'একজন ট্যাক্স প্রিপেয়ারারের কাছে Form 1040 হলো পুরো ট্যাক্স সিস্টেমের কেন্দ্রবিন্দু। Filing Status পরিবর্তনের সাথে সাথে Dependent যোগ্যতা, Income থ্রেশহোল্ড, Rental Loss, Kiddie Tax, Standard/Itemized Deduction, Tax Credit, Estimated Tax Safe Harbor এবং Due Diligence—সবকিছুই চেইন রিঅ্যাকশনের মতো বদলে যায়।',
    keyRules: [
      'Tax Year 2025-এর রিটার্ন ২০২৬ সালে এবং Tax Year 2026-এর রিটার্ন ২০২৭ সালে ফাইল হয়।',
      'ফাইলিং স্ট্যাটাস সাধারণত Tax Year-এর ৩১ ডিসেম্বর (December 31) তারিখের অবস্থার ওপর ভিত্তি করে নির্ধারিত হয়।',
      'Formula: Gross Income − Adjustments = AGI − (Standard/Itemized + QBI) = Taxable Income → Tax + Other Taxes − Credits − Payments।',
    ],
    practicalExample:
      'একজন ক্লায়েন্টের একই $75,000 আয় থাকলেও শুধু Single বনাম HOH বা MFS বনাম MFJ স্ট্যাটাস বদলালে তার ট্যাক্স লায়াবিলিটি $3,000–$8,000 পর্যন্ত বদলে যেতে পারে।',
    preparerTrap:
      'নতুন প্রিপেয়ারাররা শুধু ক্লায়েন্টের মুখের কথায় ("আমি আলাদা থাকি") Single বা HOH দিয়ে দেন। কিন্তু legal decree ছাড়া আলাদা থাকলে Single হওয়া যায় না; আর HOH-এর জন্য ৩টি কঠোর টেস্ট ও Form 8867 ডকুমেন্টেশন বাধ্যতামূলক।',
    documentsRequired: ['SSN / ITIN (Taxpayer, Spouse, Dependents)', 'Prior Year Form 1040', 'All W-2 & 1099 Forms'],
    childrenIds: [
      'hub_filing_status',
      'hub_dependents',
      'hub_income',
      'hub_deductions_credits',
      'hub_payments',
      'hub_compliance',
    ],
    crossLinks: [],
  },

  // ================= BRANCH 1: FILING STATUS =================
  hub_filing_status: {
    id: 'hub_filing_status',
    titleEn: '1. Filing Status (5 Categories)',
    titleBn: 'ফাইলিং স্ট্যাটাস (৫টি মূল ক্যাটাগরি)',
    category: 'filing_status',
    shortMetric: 'Dec 31 Marital Rule',
    irsRef: 'IRS Pub 501 · Pub 4012 Tab B',
    summaryBn:
      'ট্যাক্স রিটার্নের প্রথম ও সবচেয়ে প্রভাবশালী সিদ্ধান্ত। এটি আপনার Standard Deduction, Tax Bracket, Credit যোগ্যতা, Rental Passive Loss, NIIT, Capital Loss লিমিট, Estimated Safe Harbor এবং Social Security ট্যাক্সযোগ্যতা সরাসরি নির্ধারণ করে।',
    keyRules: [
      'মোট ৫টি স্ট্যাটাস: Single, Married Filing Jointly (MFJ), Married Filing Separately (MFS), Head of Household (HOH), Qualifying Surviving Spouse (QSS)।',
      '৩১ ডিসেম্বর রাত ১১:৫৯-এ আইনগতভাবে বিবাহিত থাকলে পুরো বছরের জন্য Married হিসেবে গণ্য হবেন (যদিও ডিসেম্বরে বিয়ে হয়)।',
      'একাধিক স্ট্যাটাসের যোগ্য হলে সাধারণত সবচেয়ে কম ট্যাক্স আসে এমন স্ট্যাটাস বেছে নেওয়া হয় (যেমন QSS > HOH > Single বা MFJ vs MFS তুলনা)।',
    ],
    practicalExample:
      '২৮ ডিসেম্বর বিয়ে করলে পুরো বছরের জন্য Single বা HOH (সাধারণ ক্ষেত্রে) ফাইল করা যাবে না; MFJ বা MFS করতে হবে।',
    preparerTrap:
      'স্বামী-স্ত্রী আলাদা বাস করছেন কিন্তু কোনো Court-ordered Divorce বা Separate Maintenance Decree নেই—তাহলে তাঁরা কখনোই Single হতে পারবেন না। তাঁরা শুধু MFJ, MFS অথবা ৬ মাসের শর্ত পূরণ করলে HOH (Considered Unmarried) হতে পারবেন।',
    documentsRequired: ['Marriage Certificate', 'Final Divorce Decree / Separate Maintenance Decree', 'Death Certificate (if widowed)'],
    childrenIds: ['fs_single', 'fs_mfj', 'fs_mfs', 'fs_hoh', 'fs_qss'],
    crossLinks: [
      { targetId: 'hub_dependents', label: 'Dependents Link', reasonBn: 'HOH ও QSS স্ট্যাটাসের জন্য অবশ্যই Qualifying Person/Child থাকতে হয়।' },
      { targetId: 'dc_std_deduction', label: '2026 Std Deduction', reasonBn: 'ফাইলিং স্ট্যাটাস অনুযায়ী $16,100 / $24,150 / $32,200 নির্ধারিত হয়।' },
    ],
  },

  fs_single: {
    id: 'fs_single',
    titleEn: 'Single',
    titleBn: 'সিঙ্গেল (Unmarried)',
    category: 'filing_status',
    shortMetric: '2026 Std Ded: $16,100',
    irsRef: 'IRC §1(c) · Pub 501',
    summaryBn:
      'যিনি ৩১ ডিসেম্বরে Never Married, Legally Divorced অথবা Court-ordered Separate Maintenance Decree-এর অধীনে Legally Separated এবং HOH বা QSS-এর যোগ্য নন।',
    keyRules: [
      '২০২৬ Standard Deduction: $16,100 (২০২৫: $15,750)।',
      'Single মানেই ডিপেন্ডেন্ট থাকতে পারবে না—এটি ভুল ধারণা। ডিপেন্ডেন্ট থাকলেও যদি HOH-এর ৫০% গৃহখরচ বা রেসিডেন্সি শর্ত পূরণ না হয়, তবে Single ফাইল করতে হয়।',
      'Interlocutory (অস্থায়ী) ডিভোর্স ডিক্রি থাকলে বছরের শেষে আইনগতভাবে unmarried ধরা হয় না।',
    ],
    practicalExample:
      'জন অবিবাহিত এবং তার একটি সন্তান আছে যে মায়ের সাথে থাকে। জন Form 8332 দিয়ে সন্তানকে ডিপেন্ডেন্ট ও CTC পেলেও, সন্তান তার সাথে ৬ মাসের বেশি না থাকায় জন HOH হতে পারবেন না—তাঁকে Single ফাইল করতে হবে।',
    preparerTrap:
      'ক্লায়েন্ট বলছে "আমি ২ বছর ধরে আলাদা থাকি, তাই Single"—কিন্তু কোর্টের ডিভোর্স বা আলাদা থাকার ডিক্রি নেই। একে Single দেওয়া আইনত ভুল (Preparer penalty হতে পারে)।',
    documentsRequired: ['Final Divorce Decree (signed by judge before Dec 31)', 'Separate Maintenance Decree'],
    childrenIds: ['fs_single_legal_sep', 'fs_single_with_dep'],
    crossLinks: [
      { targetId: 'dep_8332', label: 'Form 8332 Rule', reasonBn: 'Noncustodial বাবা/মা Form 8332 পেলেও HOH পান না, Single-ই থাকেন।' },
      { targetId: 'inc_cap_gains', label: 'Cap Loss $3,000', reasonBn: 'Single-এ Capital Loss ডিডাকশন সীমা বছরে $3,000।' },
    ],
  },

  fs_single_legal_sep: {
    id: 'fs_single_legal_sep',
    titleEn: 'Legal Separation Nuance',
    titleBn: 'লিগ্যাল সেপারেশন বনাম শুধু আলাদা থাকা',
    category: 'filing_status',
    shortMetric: 'Court Decree Required',
    irsRef: 'IRS Pub 501 · State Law',
    summaryBn:
      'কোর্ট থেকে আনুষ্ঠানিক Decree of Divorce বা Separate Maintenance থাকলেই কেবল Unmarried হিসেবে Single ফাইল করা যায়। সমঝোতার ভিত্তিতে বা ঝগড়া করে আলাদা থাকলে Married-ই থাকেন।',
    keyRules: [
      'Delaware, Florida, Georgia, Maryland, Mississippi, Pennsylvania, Texas-এর মতো কিছু রাজ্যে আনুষ্ঠানিক Legal Separation ডিক্রি নেই।',
      'ডিক্রি ৩১ ডিসেম্বরের মধ্যে চূড়ান্ত (Final) হতে হবে।',
    ],
    practicalExample:
      'মাইকেল ও লিসা আলাদা ফ্ল্যাটে ১ বছর ধরে থাকেন কিন্তু কোর্টে ডিভোর্স ফাইল করেননি। তাঁদের স্ট্যাটাস Married (MFS/MFJ/HOH if eligible), Single নয়।',
    preparerTrap: 'শুধুমাত্র আলাদা ঠিকানায় থাকাকে কখনোই Legal Separation মনে করবেন না।',
    documentsRequired: ['Court-stamped Final Judgment of Divorce or Separate Maintenance'],
    childrenIds: [],
    crossLinks: [{ targetId: 'fs_hoh_unmarried', label: 'Considered Unmarried', reasonBn: 'কোর্ট ডিক্রি না থাকলে শেষ ৬ মাস আলাদা থাকলে HOH হওয়া যায়।' }],
  },

  fs_single_with_dep: {
    id: 'fs_single_with_dep',
    titleEn: 'Single with Dependent',
    titleBn: 'ডিপেন্ডেন্টসহ Single ফাইলিং',
    category: 'filing_status',
    shortMetric: 'Valid Combination',
    irsRef: 'IRS Pub 501',
    summaryBn:
      'Single স্ট্যাটাসে ডিপেন্ডেন্ট থাকতে পারে। যেমন: Noncustodial প্যারেন্ট Form 8332 দিয়ে সন্তান ক্লেম করেন, অথবা অ-আত্মীয় বন্ধু/পার্টনার সারা বছর বাসায় থেকে QR ডিপেন্ডেন্ট হন।',
    keyRules: [
      'বন্ধু বা দূরসম্পর্কের কেউ সারা বছর আপনার বাসায় থাকলে এবং আপনার খরচে চললে সে Qualifying Relative (QR) হতে পারে—কিন্তু Non-relative QR দিয়ে HOH হওয়া যায় না! আপনাকে Single ফাইল করে $500 ODC ক্লেম করতে হবে।',
    ],
    practicalExample:
      'রহিম তার অসহায় বন্ধুকে সারা বছর নিজের বাসায় রেখে খাওয়ান (বন্ধুর আয় $3,000)। বন্ধু QR ডিপেন্ডেন্ট ($500 ODC পাবেন), কিন্তু রহিম HOH পাবেন না—Single ফাইল করতে হবে।',
    preparerTrap: 'Unrelated Household Member-কে Qualifying Relative হিসেবে পাওয়ার পর ভুল করে ক্লায়েন্টকে Head of Household দিয়ে দেওয়া সবচেয়ে কমন ভুলগুলোর একটি।',
    documentsRequired: ['Support Calculation Worksheet', 'Dependent SSN/ITIN'],
    childrenIds: [],
    crossLinks: [
      { targetId: 'dep_qr_rel', label: 'Unrelated QR Rule', reasonBn: 'আত্মীয় না হলে Household Member হয়ে QR হতে পারে কিন্তু HOH দেয় না।' },
      { targetId: 'dc_credits_odc', label: 'ODC $500', reasonBn: 'Single স্ট্যাটাসেও যোগ্য ডিপেন্ডেন্টের জন্য $500 Credit for Other Dependents পাওয়া যায়।' },
    ],
  },

  fs_mfj: {
    id: 'fs_mfj',
    titleEn: 'Married Filing Jointly (MFJ)',
    titleBn: 'ম্যারিড ফাইলিং জয়েন্টলি (MFJ)',
    category: 'filing_status',
    shortMetric: '2026 Std Ded: $32,200',
    irsRef: 'IRC §6013 · Pub 501',
    summaryBn:
      'স্বামী ও স্ত্রী মিলে একটি সম্মিলিত রিটার্ন ফাইল করেন। সাধারণত এটি সবচেয়ে কম ট্যাক্স ও সর্বোচ্চ স্ট্যান্ডার্ড ডিডাকশন দেয়, তবে এতে দুজনের ওপরই Joint and Several Liability বর্তায়।',
    keyRules: [
      '২০২৬ Standard Deduction: $32,200 (২০২৫: $31,500)।',
      'একজনের কোনো আয় না থাকলেও MFJ করা যায়।',
      'Spouse মারা যাওয়ার বছরেও (যদি জীবিত spouse ওই বছর পুনরায় বিয়ে না করেন) MFJ ফাইল করা যায়।',
      'যদি এক spouse Nonresident Alien (NRA) হন, তবে IRC §6013(g) নির্বাচন করে বিশ্বব্যাপী আয় রিপোর্ট সাপেক্ষে MFJ করা যায় (তবে ITIN থাকায় EITC পাওয়া যাবে না)।',
    ],
    practicalExample:
      'স্বামীর W-2 $110,000 এবং স্ত্রীর আয় $0। MFJ করলে তাঁরা $32,200 স্ট্যান্ডার্ড ডিডাকশন ও প্রশস্ত ট্যাক্স ব্র্যাকেট পাবেন।',
    preparerTrap:
      'Joint and Several Liability: স্বামী যদি $25,000 ক্যাশ/1099 আয় গোপন করেন এবং রিটার্ন MFJ হয়, IRS পরবর্তীতে স্ত্রীর ব্যাংক অ্যাকাউন্ট বা বেতন থেকেও পুরো বকেয়া ও জরিমানা আদায় করতে পারবে।',
    documentsRequired: ['Both Spouses W-2 / 1099', 'Both Signatures (Form 8879)', 'Sec 6013(g) Statement (if NRA spouse)'],
    childrenIds: ['fs_mfj_liability', 'fs_mfj_death_year'],
    crossLinks: [
      { targetId: 'comp_nra', label: 'NRA Spouse §6013(g)', reasonBn: 'NRA স্পাউসের সাথে MFJ করতে চাইলে worldwide income ট্যাক্সেবল হয়।' },
      { targetId: 'inc_qbi', label: 'QBI Threshold Double', reasonBn: 'MFJ-তে Schedule C মালিকদের 20% QBI ডিডাকশনের সীমা প্রায় দ্বিগুণ হয়।' },
    ],
  },

  fs_mfj_liability: {
    id: 'fs_mfj_liability',
    titleEn: 'Joint & Several Liability + Form 8857 vs 8379',
    titleBn: 'যৌথ দায়বদ্ধতা: Innocent Spouse (8857) বনাম Injured Spouse (8379)',
    category: 'filing_status',
    shortMetric: 'Form 8857 vs 8379',
    irsRef: 'IRC §6015 · Pub 971',
    summaryBn:
      'MFJ রিটার্নে সই করার অর্থ প্রতিটি স্পাউস পুরো ট্যাক্স, সুদ ও পেনাল্টির জন্য ১০০% দায়ী। ডিভোর্স ডিক্রিতে "স্বামী সব ট্যাক্স দেবেন" লেখা থাকলেও IRS সেটা মানতে বাধ্য নয়।',
    keyRules: [
      'Innocent Spouse (Form 8857): এক স্পাউস অজ্ঞাতসারে অপর স্পাউসের ভুল/গোপন আয়ের অডিট দায় পেলে তা থেকে মুক্তির আবেদন।',
      'Injured Spouse (Form 8379): এক স্পাউসের বিয়ের আগের বকেয়া (Child support, Student loan, Past-due tax) কাটার কারণে MFJ রিফান্ড আটকে গেলে অন্য স্পাউসের ন্যায্য রিফান্ডের অংশ উদ্ধারের ফর্ম!',
    ],
    practicalExample:
      'নববিবাহিত স্ত্রীর $3,000 রিফান্ড হওয়ার কথা, কিন্তু স্বামীর আগের $10,000 defaulted student loan থাকায় IRS পুরো MFJ রিফান্ড কেটে নেয়। প্রিপেয়ারার Form 8379 (Injured Spouse) দিলে স্ত্রী তাঁর $3,000 অংশ ফেরত পাবেন!',
    preparerTrap:
      'Injured Spouse (Form 8379) এবং Innocent Spouse (Form 8857) গুলিয়ে ফেলবেন না! রিফান্ড Offset হলে Form 8379, আর অডিট/অতিরিক্ত ট্যাক্স দায় হলে Form 8857।',
    documentsRequired: ['Form 8857 (Innocent Spouse)', 'Form 8379 (Injured Spouse)'],
    childrenIds: [],
    crossLinks: [{ targetId: 'fs_mfs', label: 'Avoid via MFS', reasonBn: 'স্পাউসের বড় পূর্ব-বকেয়া থাকলে Form 8379 সহ MFJ বা MFS তুলনা করুন।' }],
  },

  fs_mfj_death_year: {
    id: 'fs_mfj_death_year',
    titleEn: 'Year of Spouse Death (MFJ)',
    titleBn: 'স্পাউস মৃত্যুর বছরে ফাইলিং',
    category: 'filing_status',
    shortMetric: 'Deceased MFJ Rule',
    irsRef: 'IRS Pub 559 · Pub 501',
    summaryBn:
      'স্পাউস মারা যাওয়ার বছরে জীবিত স্পাউস (যদি ওই বছরেই পুনরায় বিয়ে না করেন) মৃত স্পাউসের সাথে MFJ ফাইল করতে পারেন। তবে যদি ওই বছরই পুনরায় বিয়ে করেন, তাহলে মৃত স্পাউসের রিটার্ন হবে MFS।',
    keyRules: [
      'মৃত স্পাউসের মৃত্যুর তারিখ পর্যন্ত আয় ও জীবিত স্পাউসের পুরো বছরের আয় একত্রে রিপোর্ট হয়।',
      'পরের ২ বছর (সন্তান থাকলে) QSS পাওয়া যায়।',
    ],
    practicalExample:
      '২০২৬ সালের ফেব্রুয়ারিতে স্ত্রী মারা যান এবং স্বামী ডিসেম্বরে আবার বিয়ে করেন। ২০২৬-এর জন্য তিনি নতুন স্ত্রীর সাথে MFJ করবেন, আর মৃত স্ত্রীর চূড়ান্ত রিটার্ন হবে MFS।',
    preparerTrap: 'স্পাউস মারা গেলে সাথে সাথেই ওই বছরে QSS দিয়ে দেবেন না—মৃত্যুর বছরে MFJ (পুনর্বিবাহ না হলে), আর QSS শুরু হয় পরের বছর থেকে!',
    documentsRequired: ['Death Certificate', 'Form 1310 (if refund claimed by non-surviving representative)'],
    childrenIds: [],
    crossLinks: [{ targetId: 'fs_qss', label: 'Next 2 Years → QSS', reasonBn: 'মৃত্যুর বছরের পরবর্তী ২ বছর শর্ত পূরণ করলে QSS স্ট্যাটাস পাওয়া যায়।' }],
  },

  fs_mfs: {
    id: 'fs_mfs',
    titleEn: 'Married Filing Separately (MFS)',
    titleBn: 'ম্যারিড ফাইলিং সেপারেটলি (MFS)',
    category: 'filing_status',
    shortMetric: '2026 Std Ded: $16,100',
    irsRef: 'IRC §1(d) · Pub 501',
    summaryBn:
      'বিবাহিত থাকা অবস্থায় স্বামী ও স্ত্রী আলাদা রিটার্ন ফাইল করেন। এতে আইনি দায় আলাদা থাকলেও অসংখ্য ক্রেডিট ও ডিডাকশনে কঠোর নিষেধাজ্ঞা (Penalty Traps) আরোপ হয়।',
    keyRules: [
      '২০২৬ Standard Deduction: $16,100—তবে অন্য স্পাউস Itemize করলে আপনার Standard Deduction $0 হয়ে যাবে (Itemized Lock)।',
      'বছরের যেকোনো ১ দিনও একসাথে থাকলে: IRA সীমা $0–$10,000, Social Security বেস $0, এবং Rental Passive Loss ($25k) ভাতা $0!',
      'পুরো বছর (All 12 Months) আলাদা থাকলে: SS ও IRA-তে Single-এর মতো সুরক্ষা মেলে এবং Rental Passive Loss $12,500 পাওয়া যায়।',
      'Estimated Tax 110% Safe Harbor সীমা MFS-এ $150k-এর বদলে মাত্র $75,000 AGI!',
    ],
    practicalExample:
      'এক দম্পতি ১ জানুয়ারি থেকে ৩০ মে একসাথে থেকে জুনে আলাদা হন—বছরের শেষ ৬ মাস আলাদা থাকায় তাঁরা HOH/EITC-তে ছাড় পেলেও, জানু–মে একসাথে থাকায় MFS-এ Social Security $0 বেস ও Rental $0 লস ফাঁদে পড়বেন!',
    preparerTrap:
      'Community Property States (CA, TX, WA, AZ, ID, LA, NV, NM, WI)-এ MFS করলে আয় আলাদা থাকে না! দুজনের উপার্জিত আয় ৫০/৫০ ভাগ হয়ে যায় (Form 8958)।',
    documentsRequired: ['Spouse SSN/ITIN (or "NRA")', 'Spouse Deduction Election (Std vs Itemized)', 'Form 8958 (if Community Property State)'],
    childrenIds: ['fs_mfs_itemized_lock', 'fs_mfs_community', 'fs_mfs_traps'],
    crossLinks: [
      { targetId: 'inc_retirement_ss', label: 'SS $0 Base Trap', reasonBn: 'বছরের ১ দিনও একসাথে থাকলে MFS-এ Social Security-র $0 থেকেই ৮৫% ট্যাক্সেবল হয়!' },
      { targetId: 'inc_rental', label: 'Rental $25k Loss Lost', reasonBn: 'একসাথে থাকা MFS-এ ভাড়া বাড়ির $25,000 প্যাসিভ লস ছাড় $0 হয়ে যায়!' },
      { targetId: 'inc_niit', label: 'NIIT $125k Trap', reasonBn: 'MFS-এ 3.8% NIIT ট্যাক্স $250k-এর বদলে মাত্র $125k থেকেই শুরু হয়।' },
      { targetId: 'pay_estimated', label: '$75k Safe Harbor', reasonBn: 'MFS-এ আগের বছরের AGI >$75k হলেই ১১০% Estimated Tax দিতে হয়।' },
    ],
  },

  fs_mfs_itemized_lock: {
    id: 'fs_mfs_itemized_lock',
    titleEn: 'Itemized Deduction Lock Rule',
    titleBn: 'স্পাউস আইটেমাইজ করলে বাধ্যতামূলক আইটেমাইজ',
    category: 'filing_status',
    shortMetric: 'IRC §63(c)(6)(A)',
    irsRef: 'IRC §63(c)(6)(A) · Pub 501',
    summaryBn:
      'MFS ফাইল করলে স্বামী যদি Itemized Deduction (Schedule A) ব্যবহার করেন, তবে স্ত্রী কোনোভাবেই $16,100 Standard Deduction নিতে পারবেন না—তাঁর Itemized খরচ $0 হলেও তাঁকে $0 নিয়ে Itemize করতে হবে!',
    keyRules: [
      'ব্যতিক্রম: যদি অপর স্পাউস "Considered Unmarried" শর্ত পূরণ করে Head of Household হিসেবে ফাইল করেন, তবে তিনি HOH Standard Deduction ($24,150) নিতে পারবেন।',
    ],
    practicalExample:
      'স্বামী $22,000 মর্টগেজ ও ট্যাক্স দেখিয়ে Itemize করলেন, আর স্ত্রী নিজের $16,100 Standard Deduction নিলেন—IRS স্ত্রীর রিটার্ন রিজেক্ট করে $0 ডিডাকশন করে দেবে!',
    preparerTrap: 'ক্লায়েন্ট শুধু নিজের MFS রিটার্ন করতে এলে অবশ্যই জিজ্ঞেস করুন: "আপনার স্পাউস কি Standard নিচ্ছেন নাকি Itemize?"',
    documentsRequired: ['Spouse Schedule A confirmation'],
    childrenIds: [],
    crossLinks: [{ targetId: 'dc_itemized', label: 'Schedule A Rules', reasonBn: 'MFS-এ SALT ক্যাপও অর্ধেক হয়ে যায়!' }],
  },

  fs_mfs_community: {
    id: 'fs_mfs_community',
    titleEn: 'Community Property States (9 States)',
    titleBn: 'কমিউনিটি প্রপার্টি স্টেট নিয়ম (Form 8958)',
    category: 'filing_status',
    shortMetric: '50/50 Income Split',
    irsRef: 'IRS Pub 555 · Form 8958',
    summaryBn:
      'AZ, CA, ID, LA, NV, NM, TX, WA, WI—এই ৯টি রাজ্যে বসবাস করলে বিবাহিত অবস্থায় MFS ফাইল করলেও প্রতিটি স্পাউসের W-2/Schedule C আয় এবং Tax Withholding ৫০/৫০ ভাগ হয়ে যায়!',
    keyRules: [
      'যেমন ক্যালিফোর্নিয়ায় স্বামী $120,000 আর স্ত্রী $20,000 আয় করলে MFS রিটার্নে দুজনেরই আয় $70,000 করে দেখাতে হবে (Form 8958 সহ)।',
      'ব্যতিক্রম: পুরো বছর আলাদা থাকলে এবং একটিও আয় শেয়ার না করলে Community Income নিয়ম শিথিল হতে পারে।',
    ],
    practicalExample:
      'টেক্সাসের এক দম্পতি Student Loan কমানোর জন্য MFS করতে চান। কিন্তু Community Property-র কারণে স্ত্রীর শূন্য আয়ের ঘরেও স্বামীর অর্ধেক আয় যোগ হয়ে যাবে!',
    preparerTrap: 'এই ৯টি রাজ্যের ক্লায়েন্টকে Form 8958 ছাড়া MFS ফাইল করে দিলে IRS আয় অমিলের (CP2000) নোটিশ পাঠাবে।',
    documentsRequired: ['Form 8958 (Allocation of Tax Amounts)', 'Both Spouses W-2/1099'],
    childrenIds: [],
    crossLinks: [{ targetId: 'inc_sched_c', label: 'Schedule C Split', reasonBn: 'কমিউনিটি স্টেটে ব্যবসা থেকে আয় ও SE ট্যাক্সের বিশেষ নিয়ম প্রযোজ্য হয়।' }],
  },

  fs_mfs_traps: {
    id: 'fs_mfs_traps',
    titleEn: 'MFS Credit & Threshold Penalties',
    titleBn: 'MFS-এর ১০টি বড় ক্রেডিট ও থ্রেশহোল্ড ফাঁদ',
    category: 'filing_status',
    shortMetric: 'Restricted Benefits',
    irsRef: 'IRS Pub 501 · Pub 596',
    summaryBn:
      'MFS ফাইল করলে শুধু স্ট্যান্ডার্ড ডিডাকশন নয়—অবসর, রেন্টাল, বিনিয়োগ, শিক্ষা ও সন্তানের ক্রেডিটগুলোতে মারাত্মক সীমাবদ্ধতা আসে।',
    keyRules: [
      'Student Loan Interest Deduction ও Education Credits (AOTC/LLC): সম্পূর্ণ নিষিদ্ধ ($0)।',
      'Child & Dependent Care Credit (Form 2441): নিষিদ্ধ (শেষ ৬ মাস আলাদা না থাকলে)।',
      'Capital Loss Deduction: $1,500 (Single/MFJ-এর অর্ধেক)।',
      'Traditional & Roth IRA MAGI Phaseout: $0–$10,000 (যদি বছরের ১ দিনও একসাথে থাকেন)।',
      'Social Security: একসাথে থাকলে $0 বেস; Rental $25k Passive Loss: একসাথে থাকলে $0।',
      'Kiddie Tax (Form 8615): উচ্চ আয়ের প্যারেন্টের মার্জিনাল রেট প্রযোজ্য হয়।',
    ],
    practicalExample:
      'এক দম্পতি MFS করে ভাবলেন $3,000 Student Loan Interest এবং $2,500 AOTC পাবেন—সফটওয়্যার সব $0 করে দেবে।',
    preparerTrap: 'ACA Marketplace Health Insurance (1095-A) থাকলে MFS করলে পুরো Advance Premium Tax Credit ফেরত দিতে হতে পারে!',
    documentsRequired: ['Form 1095-A check', 'Form 1098-E / 1098-T check', 'MFJ vs MFS Comparison Worksheet'],
    childrenIds: [],
    crossLinks: [
      { targetId: 'dc_credits_edu', label: 'Education Credits Lost', reasonBn: 'MFS-এ Form 8863 (AOTC/LLC) সম্পূর্ণ নিষিদ্ধ।' },
      { targetId: 'dc_credits_care', label: 'Child Care Credit Lost', reasonBn: 'Form 2441 MFS-এ সাধারণত পাওয়া যায় না।' },
    ],
  },

  fs_hoh: {
    id: 'fs_hoh',
    titleEn: 'Head of Household (HOH)',
    titleBn: 'হেড অফ হাউসহোল্ড (HOH)',
    category: 'filing_status',
    shortMetric: '2026 Std Ded: $24,150',
    irsRef: 'IRC §2(b) · Pub 501 · Form 8867',
    summaryBn:
      'Unmarried (বা Considered Unmarried) করদাতার জন্য বিশেষ সুবিধাজনক স্ট্যাটাস। এর জন্য ৩টি মূল শর্ত পূরণ হতে হয় এবং প্রিপেয়ারারকে অবশ্যই Form 8867 (Due Diligence) পূরণ করতে হয়।',
    keyRules: [
      '২০২৬ Standard Deduction: $24,150 (Single থেকে $8,050 বেশি)।',
      '৩টি টেস্ট: (১) Unmarried বা Considered Unmarried, (২) বাড়ির মোট খরচের >৫০% বহন, (৩) Qualifying Person।',
      'Form 8867 বাধ্যতামূলক—যথাযথ প্রশ্ন ও প্রমাণ ছাড়া HOH দিলে প্রিপেয়ারারের প্রতি রিটার্নে $635+ পেনাল্টি হতে পারে!',
    ],
    practicalExample:
      'একজন অবিবাহিত মা তাঁর ৬ বছরের সন্তানকে নিয়ে থাকেন এবং বাড়ির ভাড়া, বাজার ও ইউটিলিটির ৬৫% নিজে দেন। তিনি Single-এর বদলে HOH পাবেন ($24,150 ডিডাকশন)।',
    preparerTrap: 'শুধুমাত্র ডিপেন্ডেন্ট থাকলেই HOH হয় না! Non-relative (যেমন গার্লফ্রেন্ড/বন্ধু) আপনার Qualifying Relative হলেও HOH-এর জন্য Qualifying Person নয়!',
    documentsRequired: ['Form 8867 Due Diligence Records', 'Lease / Mortgage / Utility Bills', 'Child Residency Proofs'],
    childrenIds: ['fs_hoh_unmarried', 'fs_hoh_cost_test', 'fs_hoh_qual_person'],
    crossLinks: [
      { targetId: 'comp_8867', label: 'Form 8867 Mandatory', reasonBn: 'HOH স্ট্যাটাস নিলে Form 8867 Due Diligence করা বাধ্যতামূলক।' },
      { targetId: 'dep_qc', label: 'Qualifying Child Link', reasonBn: 'বেশিরভাগ ক্ষেত্রে Qualifying Child-ই HOH-এর ভিত্তি।' },
    ],
  },

  fs_hoh_unmarried: {
    id: 'fs_hoh_unmarried',
    titleEn: 'Considered Unmarried & NRA Exception',
    titleBn: 'বিবাহিত হয়েও "Considered Unmarried" হওয়ার নিয়ম',
    category: 'filing_status',
    shortMetric: 'IRC §7703(b) vs §2(b)(2)(C)',
    irsRef: 'IRC §7703(b) · §2(b)(2)(C)',
    summaryBn:
      'আইনগতভাবে বিবাহিত থাকলেও ৫টি শর্ত পূরণ করলে HOH হওয়া যায়: (১) আলাদা রিটার্ন, (২) >৫০% খরচ, (৩) সন্তান/সৎসন্তান প্রধান বাসস্থান >৬ মাস, (৪) সন্তান ডিপেন্ডেন্ট হওয়ার যোগ্য (অথবা Form 8332-এ রিলিজকৃত), (৫) বছরের শেষ ৬ মাস স্পাউস একসাথে থাকেননি।',
    keyRules: [
      'Form 8332 Exception: সন্তানকে Form 8332 দিয়ে Noncustodial স্পাউসকে দিলেও আপনি HOH হতে পারবেন (IRC §7703(b))।',
      'NRA Spouse Exception (§2(b)(2)(C)): স্পাউস Nonresident Alien হলে একসাথে বসবাস করলেও সন্তান/আত্মীয় থাকলে HOH হতে পারবেন—তবে একসাথে বসবাস করলে EITC (§32(d)) পাওয়া যাবে না!',
    ],
    practicalExample:
      'সারা ১৫ জুন স্বামী থেকে আলাদা হয়ে সন্তানকে নিয়ে নিজের ফ্ল্যাটে ওঠেন (শেষ ৬ মাসে ১ দিনও স্বামী থাকেননি)। সারা HOH + EITC পাবেন।',
    preparerTrap:
      'প্যারেন্ট (মা-বাবা) দিয়ে §7703(b) Considered Unmarried হওয়া যায় না! শেষ ৬ মাস আলাদা থাকা অবস্থায় কেবল সন্তান/সৎসন্তান/ফস্টার সন্তান দিয়েই HOH হয় (মা-বাবা দিয়ে শুধু Unmarried বা NRA স্পাউস অবস্থায় HOH হয়)।',
    documentsRequired: ['Separate Lease / Utility Dates', 'Proof Spouse Lived Elsewhere July 1 – Dec 31'],
    childrenIds: [],
    crossLinks: [
      { targetId: 'dep_8332', label: 'Form 8332 Safe for HOH', reasonBn: 'Form 8332-এ ডিপেন্ডেন্ট ছাড়লেও Custodial প্যারেন্টের HOH অটুট থাকে।' },
      { targetId: 'comp_nra', label: 'NRA Spouse HOH ≠ EITC', reasonBn: 'NRA স্পাউসের সাথে একসাথে থাকলে HOH+CTC মেলে, কিন্তু EITC মেলে না!' },
    ],
  },

  fs_hoh_cost_test: {
    id: 'fs_hoh_cost_test',
    titleEn: 'Cost of Keeping Up a Home (>50%)',
    titleBn: 'গৃহস্থালি খরচের >৫০% বহন ও সঠিক হিসাব',
    category: 'filing_status',
    shortMetric: 'Pub 501 Worksheet',
    irsRef: 'IRS Pub 501 Table 4',
    summaryBn:
      'বাড়ি রক্ষণাবেক্ষণের মোট যোগ্য খরচের ৫০%-এর বেশি করদাতাকে নিজের পকেট থেকে দিতে হবে। সরকারি সাহায্য (TANF/Housing Assistance/Section 8) নিজের টাকা হিসেবে গণ্য হয় না।',
    keyRules: [
      'অন্তর্ভুক্ত খরচ: Rent অথবা (Mortgage Interest + Property Tax + Home Insurance), Utilities, Repairs, Food eaten in the home।',
      'বহির্ভূত খরচ: Mortgage Principal, Clothing, Education, Medical, Vacations, Life Insurance, Transportation, বা নিজের বাড়ির Rental Value।',
      'ভাড়া বাসায় থাকলে Rent যোগ হবে; নিজস্ব বাড়ি হলে Property Tax/Mortgage Interest/Insurance যোগ হবে—দুটো একসাথে নয়।',
    ],
    practicalExample:
      'বাড়ির খরচ $30,000। করদাতা দিয়েছেন $14,000, আর সরকারি হাউজিং ভাউচার দিয়েছে $16,000। করদাতা ৫০%-এর কম দেওয়ায় HOH পাবেন না।',
    preparerTrap: 'দুই অবিবাহিত বোন একই বাসায় সমান ৫০/৫০ খরচ ভাগ করলে কেউই ">৫০%" (More than half) শর্ত পূরণ করবেন না—ফলে কেউই HOH পাবেন না!',
    documentsRequired: ['Pub 501 Home Maintenance Cost Worksheet', 'Rent Receipts / Form 1098', 'Utility Statements'],
    childrenIds: [],
    crossLinks: [{ targetId: 'dep_qr_parent', label: 'Separate Home for Parent', reasonBn: 'মা-বাবা আলাদা বাড়িতে (বা Nursing Home-এ) থাকলেও তাঁদের বাসার >৫০% খরচ দিলে HOH হয়।' }],
  },

  fs_hoh_qual_person: {
    id: 'fs_hoh_qual_person',
    titleEn: 'HOH Qualifying Person Rules',
    titleBn: 'HOH-এর জন্য কারা Qualifying Person হতে পারেন?',
    category: 'filing_status',
    shortMetric: 'Relatives Only (No Friends)',
    irsRef: 'IRS Pub 501 Table 4',
    summaryBn:
      'সব ডিপেন্ডেন্ট HOH দেয় না! শুধুমাত্র Qualifying Child অথবা নির্দিষ্ট রক্ত/বিবাহের সম্পর্কের Qualifying Relative (যিনি আপনার সাথে >৬ মাস থেকেছেন, অথবা বাবা-মা যাঁরা আলাদা থাকলেও চলে) HOH দিতে পারেন।',
    keyRules: [
      'Unmarried Qualifying Child: ডিপেন্ডেন্ট ক্লেম না করলেও (যেমন Form 8332 দিলে বা সন্তান নিজের আয় থাকলেও QC) HOH পাওয়া যায়।',
      'Married Qualifying Child: যদি শিশুটিকে আপনি ডিপেন্ডেন্ট ক্লেম করতে পারেন তবেই HOH পাবেন।',
      'Parent (মা/বাবা): আপনার সাথে না থাকলেও চলবে, যদি আপনি তাঁদের ডিপেন্ডেন্ট ক্লেম করতে পারেন এবং তাঁদের বাড়ির >৫০% খরচ দেন।',
      'Friend / Boyfriend / Girlfriend / Cousin: কখনোই HOH-এর Qualifying Person হতে পারেন না!',
    ],
    practicalExample:
      'একজন করদাতার বোন (বয়স ৩৫, আয় $3,500) সারা বছর তাঁর বাসায় থাকেন এবং করদাতা ৭০% সাপোর্ট দেন। বোন QR এবং আত্মীয় হওয়ায় করদাতা HOH পাবেন। কিন্তু বন্ধু হলে পেতেন না।',
    preparerTrap: 'Cousin বা Live-in Partner-কে ডিপেন্ডেন্ট হিসেবে দিয়ে HOH ফাইল করা সবচেয়ে মারাত্মক অডিট ট্রিগার।',
    documentsRequired: ['Birth/Marriage Certificate proving relationship', 'Residency & Support Proof'],
    childrenIds: [],
    crossLinks: [{ targetId: 'dep_qr_parent', label: 'Parent Special Rule', reasonBn: 'মা-বাবা আলাদা বাসায় থাকলেও ডিপেন্ডেন্ট হলে HOH পাওয়া যায়।' }],
  },

  fs_qss: {
    id: 'fs_qss',
    titleEn: 'Qualifying Surviving Spouse (QSS)',
    titleBn: 'কোয়ালিফাইং সারভাইভিং স্পাউস (QSS)',
    category: 'filing_status',
    shortMetric: '2026 Std Ded: $32,200',
    irsRef: 'IRC §2(a) · Pub 501',
    summaryBn:
      'স্পাউস মারা যাওয়ার পরবর্তী ২টি ট্যাক্স ইয়ারে জীবিত স্পাউস এই স্ট্যাটাস পেতে পারেন, যা MFJ-এর সমান Standard Deduction ($32,200) ও প্রশস্ত Tax Bracket দেয়।',
    keyRules: [
      'মৃত্যুর বছরে MFJ করার যোগ্যতা থাকতে হয়েছিল এবং পরবর্তী ২ বছর পুনরায় বিয়ে করেননি।',
      'একজন Qualifying Child (সন্তান/সৎসন্তান—Foster Child নয়!) থাকতে হবে এবং শিশুটিকে অবশ্যই ডিপেন্ডেন্ট হিসেবে ক্লেম করতে হবে।',
      'শিশুটি করদাতার সাথে পুরো বছর (All year, >6 months নয়!) বসবাস করেছে এবং >৫০% গৃহখরচ বহন করতে হবে।',
      'সতর্কতা: QSS স্ট্যাটাসে Social Security বেস $32k/$44k নয়—বরং Single-এর মতো $25k/$34k!',
    ],
    practicalExample:
      '২০২৪ সালে স্বামী মারা যান। ২০২৪-এ MFJ। ২০২৫ ও ২০২৬-এ স্ত্রী অবিবাহিত থাকলে এবং ৮ বছরের ছেলে পুরো বছর সাথে থাকলে ২০২৫ ও ২০২৬-এ QSS ($32,200) পাবেন। ২০২৭-এ HOH ($24,150) হবেন।',
    preparerTrap: 'QSS-এ Foster Child গ্রহণযোগ্য নয়, Form 8332 দিয়ে সন্তান ছাড়া যাবে না, এবং শিশুকে পুরো ১২ মাস সাথে থাকতে হয়।',
    documentsRequired: ['Spouse Death Certificate', 'Child Dependency & Full-Year Residency Proof', 'Home Cost >50% Proof'],
    childrenIds: [],
    crossLinks: [
      { targetId: 'fs_mfj_death_year', label: 'Death Year Rule', reasonBn: 'মৃত্যুর বছরটি MFJ; পরের ২ বছর QSS।' },
      { targetId: 'inc_retirement_ss', label: 'QSS SS Base $25k', reasonBn: 'QSS-এ Standard Deduction $32,200 হলেও Social Security বেস $25,000!' },
    ],
  },

  // ================= BRANCH 2: DEPENDENTS =================
  hub_dependents: {
    id: 'hub_dependents',
    titleEn: '2. Dependents (QC, QR & Kiddie Tax)',
    titleBn: 'ডিপেন্ডেন্ট নির্ণয় ও কিডি ট্যাক্স',
    category: 'dependents',
    shortMetric: 'CTC $2,200 / ODC $500',
    irsRef: 'IRC §152 · Pub 501',
    summaryBn:
      'ডিপেন্ডেন্ট দুই প্রকার: Qualifying Child (QC) এবং Qualifying Relative (QR)। ক্লেম করার আগে ৩টি General Test পাস করতে হবে। পাশাপাশি সন্তানের বিনিয়োগ আয় থাকলে Kiddie Tax (Form 8615) যাচাই করতে হয়।',
    keyRules: [
      'সব ডিপেন্ডেন্টের valid SSN, ITIN বা ATIN থাকতে হবে (ডিউ ডেটের আগে ইস্যুকৃত)।',
      'Dependent Taxpayer Test: আপনি নিজেই অন্য কারো ডিপেন্ডেন্ট হওয়ার যোগ্য হলে কাউকে ডিপেন্ডেন্ট ক্লেম করতে পারবেন না!',
      'Citizen/Resident Test: U.S. Citizen, U.S. Resident Alien, U.S. National অথবা Canada/Mexico-এর resident হতে হবে।',
    ],
    practicalExample:
      'বাংলাদেশে বসবাসরত মা-বাবা (যাঁরা ইউএস সিটিজেন বা গ্রিনকার্ড হোল্ডার নন) তাঁদের ছেলে আমেরিকা থেকে ১০০% খরচ পাঠালেও ছেলে তাঁদের U.S. রিটার্নে ডিপেন্ডেন্ট ক্লেম করতে পারবেন না।',
    preparerTrap: 'সদ্য বাবা-মা হওয়া ক্লায়েন্টদের শিশু যদি মেক্সিকো/কানাডা ছাড়া অন্য কোনো দেশে থাকে এবং সিটিজেন/রেসিডেন্ট না হয়, তবে শুধু টাকা পাঠালেই ডিপেন্ডেন্ট বা HOH পাওয়া যায় না।',
    documentsRequired: ['Dependent SSN / ITIN / ATIN', 'Birth Certificate / Visa / Green Card Status'],
    childrenIds: ['dep_qc', 'dep_qr', 'dep_general_tests', 'dep_special_rules', 'dep_kiddie_tax'],
    crossLinks: [
      { targetId: 'hub_filing_status', label: 'Drives HOH & QSS', reasonBn: 'QC বা নির্দিষ্ট আত্মীয় QR ছাড়া HOH ও QSS স্ট্যাটাস পাওয়া অসম্ভব।' },
      { targetId: 'dc_credits_ctc', label: 'CTC & ODC Credits', reasonBn: 'QC (বয়স <17 + SSN) দেয় $2,200 CTC; বাকি ডিপেন্ডেন্ট দেয় $500 ODC।' },
    ],
  },

  dep_qc: {
    id: 'dep_qc',
    titleEn: 'Qualifying Child (5 Tests)',
    titleBn: 'কোয়ালিফাইং চাইল্ড (৫টি বাধ্যতামূলক টেস্ট)',
    category: 'dependents',
    shortMetric: 'Age <19 / <24 Student',
    irsRef: 'IRC §152(c) · Pub 501',
    summaryBn:
      'Qualifying Child-এর কোনো Gross Income সীমা নেই! সন্তান বছরে $40,000 আয় করলেও QC হতে পারে, যদি সে নিজের সাপোর্টের ৫০%-এর বেশি নিজে খরচ না করে।',
    keyRules: [
      '১. Relationship: সন্তান, সৎসন্তান, ফস্টার চাইল্ড, ভাই-বোন বা তাদের বংশধর (নাতি-নাতনি, ভাতিজা-ভাগ্নি)।',
      '২. Age: ৩১ ডিসেম্বরে <১৯ বছর; Full-time student (বছরে কমপক্ষে ৫ মাস) হলে <২৪ বছর; Permanently & totally disabled হলে যেকোনো বয়স।',
      '৩. Residency: করদাতার সাথে অর্ধেকের বেশি রাত (>৬ মাস) বসবাস। কলেজ/মেডিক্যাল/ভ্যাকেশন Temporary Absence হিসেবে গণ্য হয়।',
      '৪. Support: সন্তান নিজের মোট সাপোর্টের >৫০% নিজে বহন করেনি। (স্কলারশিপ বাদ যায়!)।',
      '৫. Joint Return: বিবাহিত হলে স্পাউসের সাথে Joint Return করেনি (শুধু রিফান্ড নেওয়ার ব্যতিক্রম ছাড়া)।',
    ],
    practicalExample:
      '২১ বছর বয়সী কলেজ ছাত্রী গ্রীষ্মে $18,000 আয় করে $15,000 ব্যাংক সেভিংসে রাখল ও মাত্র $3,000 খরচ করল। বাবা খরচ দিলেন $12,000। সে এখনো বাবার QC!',
    preparerTrap: 'অনেক প্রিপেয়ারার ভাবেন সন্তানের W-2-তে $15,000 আয় থাকলেই সে আর ডিপেন্ডেন্ট হতে পারবে না। ভুল! QC-তে আয়সীমা নেই—খরচ করা (Support) হলো আসল টেস্ট।',
    documentsRequired: ['Form 1098-T', 'Doctor Disability Statement (if 24+)', 'School/Medical Address Records'],
    childrenIds: ['dep_qc_support_trap', 'dep_qc_student'],
    crossLinks: [
      { targetId: 'dc_credits_ctc', label: 'CTC ($2,200) vs ODC ($500)', reasonBn: 'QC-র বয়স <১৭ হলে CTC, আর ১৭–২৩ কলেজ স্টুডেন্ট হলে $500 ODC + AOTC পাওয়া যায়।' },
      { targetId: 'dc_credits_eitc', label: 'EITC Qualifying Child', reasonBn: 'EITC-র জন্য QC হওয়া জরুরি।' },
    ],
  },

  dep_qc_support_trap: {
    id: 'dep_qc_support_trap',
    titleEn: 'QC Support, Savings & Scholarship Trap',
    titleBn: 'সাপোর্ট টেস্ট: সেভিংস ও স্কলারশিপ ফাঁদ',
    category: 'dependents',
    shortMetric: 'Scholarships Excluded',
    irsRef: 'IRC §152(f)(5) · Pub 501',
    summaryBn:
      'সন্তান নিজের আয় ব্যাংকে জমা রাখলে সেটি নিজের সাপোর্টে খরচ হিসেবে ধরা হয় না। এছাড়া Full-time student-এর পাওয়া Scholarship নিজের সাপোর্ট হিসেবে গণনা থেকে বাদ থাকে!',
    keyRules: [
      'Support = শুধু বাস্তবে ব্যয়কৃত খরচ (খাবার, বাসস্থান, পোশাক, শিক্ষা, চিকিৎসা)।',
      'Scholarship (Full-time student): নিজের দেওয়া সাপোর্ট হিসেবে গণ্য হয় না।',
    ],
    practicalExample:
      'কলেজের টিউশন $25,000—এর মধ্যে $20,000 স্কলারশিপ। বাবা দিলেন $4,000, ছাত্র নিজের আয় থেকে দিল $1,000। স্কলারশিপ বাদ দিলে মোট সাপোর্ট $5,000—ছাত্র দিয়েছে ২০%। সে QC পাস!',
    preparerTrap: 'স্কলারশিপের $20,000-কে ছাত্রের নিজস্ব সাপোর্ট ধরে ফেললে তাকে ভুলবশত ডিপেন্ডেন্ট থেকে বাদ দিয়ে দেওয়া হবে।',
    documentsRequired: ['Pub 501 Worksheet for Determining Support'],
    childrenIds: [],
    crossLinks: [{ targetId: 'dc_credits_edu', label: 'AOTC Coordination', reasonBn: 'স্কলারশিপ ও AOTC (Form 8863) একসাথে হিসাব করতে হয়।' }],
  },

  dep_qc_student: {
    id: 'dep_qc_student',
    titleEn: 'Full-Time Student 5-Month Rule',
    titleBn: 'ফুল-টাইম স্টুডেন্ট (৫ মাসের নিয়ম)',
    category: 'dependents',
    shortMetric: 'Any Part of 5 Months',
    irsRef: 'IRS Pub 501',
    summaryBn:
      'বয়স ১৯–২৩ বছর হলে QC হওয়ার জন্য বছরের যেকোনো ৫টি ক্যালেন্ডার মাসের (টানা হতে হবে না) অন্তত ১ দিন হলেও Full-time student হিসেবে এনরোল্ড থাকতে হবে।',
    keyRules: [
      'মে মাসে গ্র্যাজুয়েট হলেও (জানু–মে = ৫ মাস) পুরো বছরের জন্য স্টুডেন্ট হিসেবে গণ্য হবে!',
    ],
    practicalExample:
      '২২ বছরের ছেলে মে মাসে কলেজ শেষ করে জুন থেকে $50,000 বেতনের চাকরি নিল, কিন্তু মে পর্যন্ত বাবার বাসায় ছিল ও বাবা ৬০% খরচ দিয়েছেন। সে এখনো বাবার QC হতে পারে!',
    preparerTrap: 'শুধু বছর শেষে ডিসেম্বর মাসে কলেজে ছিল কি না তা দেখবেন না—বছরের যেকোনো ৫ মাসের অংশই যথেষ্ট।',
    documentsRequired: ['Form 1098-T (Check Box 8)'],
    childrenIds: [],
    crossLinks: [],
  },

  dep_qr: {
    id: 'dep_qr',
    titleEn: 'Qualifying Relative (4 Tests)',
    titleBn: 'কোয়ালিফাইং রিলেটিভ (৪টি বাধ্যতামূলক টেস্ট)',
    category: 'dependents',
    shortMetric: 'Gross Income < $5,300 (2026)',
    irsRef: 'IRC §152(d) · Rev. Proc. 2025-32',
    summaryBn:
      'বয়স বা রেসিডেন্সি সীমা না থাকলেও এখানে ২টি কঠোর সীমা আছে: ব্যক্তির Gross Income সীমার নিচে থাকতে হবে (২০২৫: <$5,200, ২০২৬: <$5,300) এবং করদাতাকে তার মোট সাপোর্টের >৫০% দিতে হবে।',
    keyRules: [
      '১. Not a Qualifying Child: সে আপনার বা অন্য কারো QC হতে পারবে না।',
      '২. Relationship OR Full-Year Household Member: নির্দিষ্ট আত্মীয় হলে আলাদা বাসায় থাকতে পারেন; অ-আত্মীয় হলে পুরো ৩৬৫ দিন একই বাড়িতে থাকতে হবে।',
      '৩. Gross Income Test: Taxable Gross Income ২০২৫-এ <$5,200 এবং ২০২৬-এ <$5,300। (Tax-exempt Social Security বাদ যাবে!)।',
      '৪. Support Test: করদাতা ব্যক্তির মোট সাপোর্টের >৫০% বহন করবেন।',
    ],
    practicalExample:
      'বৃদ্ধ মা বছরে $16,000 Social Security পান (যার $0 ট্যাক্সেবল) এবং $2,000 ব্যাংক ইন্টারেস্ট পান। তাঁর Gross Income মাত্র $2,000 (<$5,300)! তবে সাপোর্ট টেস্টে মা SS থেকে যা খরচ করেছেন তা মোট সাপোর্টে গণ্য হবে।',
    preparerTrap: 'Gross Income Test-এ শুধু Taxable আয় গণ্য হয় (Nontaxable SS বাদ), কিন্তু Support Test-এ মা নিজের Nontaxable SS থেকে যা খরচ করেছেন তা মায়ের নিজস্ব সাপোর্ট!',
    documentsRequired: ['Form SSA-1099', '1099-INT/DIV/R', 'Support Worksheet'],
    childrenIds: ['dep_qr_parent', 'dep_qr_rel'],
    crossLinks: [{ targetId: 'dc_credits_odc', label: 'ODC $500 Credit', reasonBn: 'সব QR ডিপেন্ডেন্ট সঠিকভাবে ক্লেম করলে $500 Credit for Other Dependents দেয়।' }],
  },

  dep_qr_parent: {
    id: 'dep_qr_parent',
    titleEn: 'Parent Special Rule (QR + HOH)',
    titleBn: 'মা-বাবার জন্য বিশেষ নিয়ম (আলাদা বাড়িতে থাকলেও HOH)',
    category: 'dependents',
    shortMetric: 'Separate Home OK for HOH',
    irsRef: 'IRC §2(b)(1)(B) · Pub 501',
    summaryBn:
      'একমাত্র মা বা বাবাকে ডিপেন্ডেন্ট হিসেবে ক্লেম করলে তাঁরা করদাতার সাথে এক বাড়িতে না থাকলেও (যেমন Nursing Home বা আলাদা অ্যাপার্টমেন্ট—U.S./Canada/Mexico-তে) করদাতা HOH হতে পারবেন, যদি তাঁদের বাড়ির >৫০% খরচ করদাতা দেন!',
    keyRules: [
      'মা-বাবাকে অবশ্যই আপনার Qualifying Relative হতে হবে (Gross Income <$5,200/$5,300 ও >৫০% সাপোর্ট)।',
      'মনে রাখবেন: আইনত বিবাহিত কিন্তু ৬ মাস আলাদা থাকা অবস্থায় (§7703(b)) শুধু সন্তান দিয়েই Considered Unmarried হওয়া যায়—মা-বাবা দিয়ে নয়!',
    ],
    practicalExample:
      'অবিবাহিত করিম নিউইয়র্কে থাকেন, তাঁর মা ফ্লোরিডায় আলাদা অ্যাপার্টমেন্টে থাকেন। মায়ের আয় $3,000। করিম মায়ের খরচের ৭৫% দেন। করিম মাকে QR হিসেবে ক্লেম করে নিজে HOH স্ট্যাটাস পাবেন!',
    preparerTrap: 'এই নিয়ম শুধু Parent (মা/বাবা)-এর জন্য! দাদা-দাদি বা ভাই-বোন আলাদা বাড়িতে থাকলে শুধু QR হবেন, কিন্তু HOH দেবেন না।',
    documentsRequired: ['Parent Income Proof', 'Nursing Home / Rent Invoices paid by Taxpayer'],
    childrenIds: [],
    crossLinks: [{ targetId: 'fs_hoh_cost_test', label: 'Home Cost Test', reasonBn: 'মা-বাবার আলাদা বাড়ির খরচের >৫০% বহনের প্রমাণ রাখতে হবে।' }],
  },

  dep_qr_rel: {
    id: 'dep_qr_rel',
    titleEn: 'Unrelated Household Member Rule',
    titleBn: 'অ-আত্মীয় ডিপেন্ডেন্ট (বন্ধু / পার্টনার / কাজিন)',
    category: 'dependents',
    shortMetric: 'Full 365 Days + No HOH',
    irsRef: 'IRC §152(d)(2)(H) · Pub 501',
    summaryBn:
      'আত্মীয় না হলে (অথবা Cousin হলে) পুরো বছর (১ জানুয়ারি থেকে ৩১ ডিসেম্বর) একই বাড়িতে থাকলে এবং সম্পর্ক স্থানীয় আইনের পরিপন্থী না হলে সে QR ডিপেন্ডেন্ট হতে পারে।',
    keyRules: [
      'সারা বছর একসাথে থাকতে হবে।',
      'কখনোই Head of Household (HOH) স্ট্যাটাস দেয় না! শুধুমাত্র $500 ODC ক্রেডিট পাওয়া যায়।',
    ],
    practicalExample:
      'বয়ফ্রেন্ড সারা বছর গার্লফ্রেন্ডের বাড়িতে বেকার ছিলেন (আয় $0, গার্লফ্রেন্ড ১০০% খরচ দিয়েছেন)। গার্লফ্রেন্ড তাঁকে QR দেখিয়ে $500 ODC পাবেন, কিন্তু তাঁর ফাইলিং স্ট্যাটাস Single-ই থাকবে।',
    preparerTrap: 'এমন ক্ষেত্রে HOH দিলে অডিটে সাথে সাথে বাতিল হয়।',
    documentsRequired: ['Full-Year Residency Proof', 'Support >50% Proof'],
    childrenIds: [],
    crossLinks: [{ targetId: 'fs_single_with_dep', label: 'Remains Single', reasonBn: 'অ-আত্মীয় QR থাকলে স্ট্যাটাস Single হয়, HOH নয়।' }],
  },

  dep_general_tests: {
    id: 'dep_general_tests',
    titleEn: 'General Dependency & Citizenship Tests',
    titleBn: 'সাধারণ যোগ্যতা ও সিটিজেনশিপ টেস্ট',
    category: 'dependents',
    shortMetric: 'US / Canada / Mexico Only',
    irsRef: 'IRC §152(b)(3) · Pub 501',
    summaryBn:
      'QC বা QR-এর সব শর্ত পূরণ করলেও নাগরিকত্ব/বাসস্থান ও ITIN বনাম SSN নিয়ম ব্যর্থ হলে ডিপেন্ডেন্ট বা ক্রেডিট বাতিল হয়।',
    keyRules: [
      'Citizen/Resident Test: ডিপেন্ডেন্টকে অবশ্যই U.S. Citizen, Resident Alien, U.S. National অথবা Canada/Mexico-এর resident হতে হবে।',
      'বাংলাদেশ, ভারত বা যুক্তরাজ্যে বসবাসকারী মা-বাবা (যাঁরা U.S. Resident নন) ডিপেন্ডেন্ট হতে পারবেন না।',
      'ITIN থাকলে $500 ODC ও HOH পাওয়া যায়, কিন্তু $2,200 CTC ও EITC পেতে হলে অবশ্যই valid SSN লাগবে।',
    ],
    practicalExample:
      'আমেরিকায় H-1B ভিসায় কর্মরত দম্পতির সন্তান আমেরিকায় থেকে Substantial Presence Test পাস করলে (ITIN সহ) $500 ODC পেতে পারে, কিন্তু SSN না থাকলে $2,200 CTC পাবে না।',
    preparerTrap: 'ITIN-ধারী শিশুকে সফটওয়্যারে ভুল করে Child Tax Credit ($2,200) দিলে IRS ফর্ম রিজেক্ট বা অ্যাডজাস্ট করে দেয়।',
    documentsRequired: ['SSN Card or ITIN Letter (CP565)', 'Passport / I-94'],
    childrenIds: [],
    crossLinks: [{ targetId: 'dc_credits_ctc', label: 'SSN vs ITIN Impact', reasonBn: 'SSN ছাড়া CTC পাওয়া যায় না, শুধু ITIN-এ ODC ($500) মেলে।' }],
  },

  dep_special_rules: {
    id: 'dep_special_rules',
    titleEn: 'Special Rules (Form 8332, 2120, Tiebreaker)',
    titleBn: 'বিশেষ নিয়ম: ডিভোর্সড প্যারেন্ট, মাল্টিপল সাপোর্ট ও টাইব্রেকার',
    category: 'dependents',
    shortMetric: 'Form 8332 & Form 2120',
    irsRef: 'IRC §152(c)(4), §152(d)(3), §152(e)',
    summaryBn:
      'একাধিক ব্যক্তি একই সন্তান বা মা-বাবার খরচ বহন করলে Tiebreaker, Form 8332 এবং Form 2120 নিয়ম প্রযোজ্য হয়।',
    keyRules: [
      'Tiebreaker Rules: প্রথমে বাবা-মা জয়ী; দুজনই বাবা-মা হলে যার সাথে শিশু বেশি রাত থেকেছে; রাত সমান হলে যার AGI বেশি সে জয়ী!',
      'Divorced/Separated/Never-Married Parents (Form 8332): Custodial প্যারেন্ট লিখিতভাবে Noncustodial প্যারেন্টকে ডিপেন্ডেন্ট ও CTC ক্লেম করার অধিকার দিতে পারেন।',
      'Multiple Support Agreement (Form 2120): গ্রুপ মিলে >৫০% দিলে এবং একজন >১০% দিলে বাকিদের সম্মতিতে তিনি QR ক্লেম করতে পারেন (তবে HOH নয়)।',
    ],
    practicalExample:
      '৩ ভাই মায়ের $20,000 খরচে ৪০%, ৩৫% ও ২৫% দিলেন। Form 2120-এ বাকি দুই ভাইয়ের স্বাক্ষর নিয়ে বড় ভাই মাকে ডিপেন্ডেন্ট ও $500 ODC নিতে পারেন।',
    preparerTrap: 'Divorce Decree-তে লেখা থাকলেই Noncustodial প্যারেন্ট সরাসরি সন্তান ক্লেম করতে পারবেন না—২০০৯ পরবর্তী ডিভোর্সে অবশ্যই সই করা Form 8332 লাগবে!',
    documentsRequired: ['Signed Form 8332', 'Signed Form 2120', 'Custody Calendar'],
    childrenIds: ['dep_8332', 'dep_2120'],
    crossLinks: [{ targetId: 'fs_hoh_unmarried', label: '8332 & HOH Split', reasonBn: 'Form 8332 দিলে CTC যায় Noncustodial-এর কাছে, কিন্তু HOH ও EITC থাকে Custodial-এর কাছে।' }],
  },

  dep_8332: {
    id: 'dep_8332',
    titleEn: 'Form 8332 (Divorced / Living-Apart Parents)',
    titleBn: 'ফর্ম ৮৩৩২: কাস্টডিয়াল ও নন-কাস্টডিয়াল প্যারেন্ট বিভাজন',
    category: 'dependents',
    shortMetric: 'Splits Tax Benefits',
    irsRef: 'IRC §152(e) · Form 8332',
    summaryBn:
      'কাস্টডিয়াল প্যারেন্ট Form 8332-এ সই করলে নন-কাস্টডিয়াল প্যারেন্ট সন্তানকে ডিপেন্ডেন্ট ও Child Tax Credit ($2,200) / ODC ($500) পান।',
    keyRules: [
      'নন-কাস্টডিয়াল যা পান: Dependency claim, Child Tax Credit (CTC), Additional CTC, ODC।',
      'নন-কাস্টডিয়াল যা পান না (কাস্টডিয়াল-এর কাছেই থাকে): Head of Household (HOH), EITC, Child & Dependent Care Credit (Form 2441)!',
    ],
    practicalExample:
      'মায়ের কাছে ছেলে ২২০ রাত থাকে। মা Form 8332 দিয়ে বাবাকে CTC দিলেন। মা নিজে HOH ($24,150) ও EITC নেবেন, আর বাবা Single স্ট্যাটাসে $2,200 CTC নেবেন!',
    preparerTrap: 'নন-কাস্টডিয়াল বাবা এসে HOH ও EITC চাইলে সরাসরি না বলুন—Form 8332 কখনোই HOH বা EITC স্থানান্তর করে না।',
    documentsRequired: ['Form 8332 signed by Custodial Parent', 'Form 8453'],
    childrenIds: [],
    crossLinks: [{ targetId: 'fs_single', label: 'Noncustodial = Single', reasonBn: 'Form 8332 পেলেও Noncustodial প্যারেন্ট HOH পান না, Single থাকেন।' }],
  },

  dep_2120: {
    id: 'dep_2120',
    titleEn: 'Multiple Support Agreement (Form 2120)',
    titleBn: 'ফর্ম ২১২০: যৌথ সাপোর্ট চুক্তি',
    category: 'dependents',
    shortMetric: '>10% Individual / >50% Group',
    irsRef: 'IRC §152(d)(3) · Form 2120',
    summaryBn:
      'যখন একাধিক ব্যক্তি মিলে কোনো Qualifying Relative-এর ৫০%-এর বেশি সাপোর্ট দেন, কিন্তু একা কেউ ৫০% পার করেন না।',
    keyRules: [
      'গ্রুপ মিলে >৫০%, ক্লেমকারীকে >১০% দিতে হবে, এবং বাকি >১০% প্রদানকারীরা লিখিত ছাড়পত্র দেবেন।',
      'ফর্ম ২১২০ দিয়ে HOH পাওয়া যায় না কারণ করদাতা একা >৫০% খরচ দেননি।',
    ],
    practicalExample:
      '৩ ভাই মাকে ৪০%, ৩৫%, ২৫% সাপোর্ট দিলেন। বড় ভাই (৪০%) Form 2120 দিয়ে মায়ের $500 ODC ক্লেম করলেন।',
    preparerTrap: 'Qualifying Child-এর ক্ষেত্রে Form 2120 ব্যবহার করা যায় না—এটি শুধু Qualifying Relative-এর জন্য।',
    documentsRequired: ['Form 2120', 'Signed declarations'],
    childrenIds: [],
    crossLinks: [],
  },

  dep_kiddie_tax: {
    id: 'dep_kiddie_tax',
    titleEn: 'Kiddie Tax (Form 8615)',
    titleBn: 'কিডি ট্যাক্স (সন্তানের বিনিয়োগ আয়ে বাবা-মায়ের ট্যাক্স রেট)',
    category: 'dependents',
    shortMetric: 'Form 8615 · Unearned >$2,700',
    irsRef: 'IRC §1(g) · Form 8615',
    summaryBn:
      'সন্তানের (বয়স <১৯ অথবা <২৪ ফুল-টাইম স্টুডেন্ট) Unearned Income (স্টক গেইন, ডিভিডেন্ড, ইন্টারেস্ট, ক্রিপ্টো) নির্দিষ্ট সীমা ($2,700+) ছাড়ালে তা সন্তানের কম ব্র্যাকেটের বদলে বাবা-মায়ের সর্বোচ্চ মার্জিনাল ট্যাক্স রেটে ট্যাক্স হয়!',
    keyRules: [
      'যদি বাবা-মা MFS ফাইল করেন, তবে দুজনের মধ্যে যাঁর Taxable Income বেশি তাঁর রেট ব্যবহার হবে!',
      'যেসব প্রিপেয়ারার সন্তানের নামে স্টক বা ক্রিপ্টো খুলে কম ট্যাক্স আশা করেন, Form 8615-এ এসে বড় ধাক্কা খান।',
    ],
    practicalExample:
      '২০ বছরের কলেজ ছাত্রের স্টক বিক্রি থেকে $12,000 গেইন হলো। বাবার ট্যাক্স ব্র্যাকেট ৩২%। প্রথম $2,700 বাদে বাকি $9,300-এর ওপর ছাত্রের ১০% নয়, বাবার ৩২% রেটে ট্যাক্স আসবে!',
    preparerTrap: 'বাবা-মায়ের রিটার্ন ফাইল না করা পর্যন্ত সন্তানের Form 8615 সম্পন্ন করা যায় না—কারণ বাবার Taxable Income সংখ্যাটি ফর্মে বসাতে হয়!',
    documentsRequired: ['Child 1099-B/INT/DIV', 'Parents Form 1040 Taxable Income', 'Form 8615'],
    childrenIds: [],
    crossLinks: [{ targetId: 'fs_mfs', label: 'MFS Higher Parent Rate', reasonBn: 'বাবা-মা MFS করলে বেশি আয়ের স্পাউসের রেট Kiddie Tax-এ বসে!' }],
  },

  // ================= BRANCH 3: INCOME, BUSINESS, RENTAL & RETIREMENT =================
  hub_income: {
    id: 'hub_income',
    titleEn: '3. Income, Business, Rental & Retirement',
    titleBn: 'আয়, ব্যবসা, রেন্টাল (Sched E), বিনিয়োগ ও রিটায়ারমেন্ট',
    category: 'income',
    shortMetric: 'Earned vs Passive/Unearned',
    irsRef: 'Form 1040 Lines 1–8 · Sched C/D/E',
    summaryBn:
      'আয়ের ধরন অনুযায়ী ট্যাক্স রেট, Self-Employment Tax (15.3%), Hobby বনাম Business নিয়ম, Rental $25k Passive Loss ও Filing Status ভিত্তিক ফেইজ-আউট নির্ধারিত হয়।',
    keyRules: [
      'Earned Income (W-2, Tips, Sched C Net Profit): EITC, CTC রিফান্ডেবল অংশ এবং IRA কন্ট্রিবিউশনের ভিত্তি।',
      'Unearned Income (1099-INT, 1099-DIV, Capital Gains, Rental): EITC-এর Investment Income সীমা ($11,950 in 2025 / $12,200 in 2026) পার করলে EITC বাতিল হয়!',
    ],
    practicalExample:
      'একজন করদাতার W-2 $22,000 এবং সন্তানও আছে, কিন্তু তাঁর $15,000 Capital Gain/Interest থাকায় Investment Income সীমা পার হয়ে পুরো EITC ($4,000+) বাতিল হয়ে গেল!',
    preparerTrap: 'W-2 Box 1, Box 3 ও Box 5 মিলিয়ে না দেখলে 401(k) বা HSA সমন্বয়ে ভুল হয়।',
    documentsRequired: ['W-2', '1099-NEC / 1099-K / 1099-MISC', '1099-INT / DIV / B / R', 'SSA-1099'],
    childrenIds: ['inc_w2', 'inc_sched_c', 'inc_rental', 'inc_cap_gains', 'inc_niit', 'inc_retirement_ss', 'inc_401k_rules', 'inc_institutions'],
    crossLinks: [
      { targetId: 'dc_credits_eitc', label: 'Investment Cap on EITC', reasonBn: 'বিনিয়োগ থেকে অতিরিক্ত আয় হলে Earned Income Credit সম্পূর্ণ বাতিল হয়।' },
      { targetId: 'fs_mfs', label: 'MFS Threshold Impact', reasonBn: 'MFS স্ট্যাটাস নিলে Capital Loss, Rental Loss, NIIT ও Social Security থ্রেশহোল্ড মারাত্মকভাবে কমে যায়।' },
    ],
  },

  inc_w2: {
    id: 'inc_w2',
    titleEn: 'Form W-2 Analysis',
    titleBn: 'ফর্ম W-2 বক্স বিশ্লেষণ',
    category: 'income',
    shortMetric: 'Boxes 1, 2, 3, 5, 12, 13',
    irsRef: 'Form W-2 Instructions',
    summaryBn:
      'বেতনভোগী ক্লায়েন্টের মূল ডকুমেন্ট। Box 1 (Taxable Wages), Box 3 (SS Wages) ও Box 5 (Medicare Wages) কেন আলাদা হয় তা একজন প্রিপেয়ারারকে অবশ্যই বুঝতে হবে।',
    keyRules: [
      'Box 12 Code D (Traditional 401k): Box 1 কমায়, কিন্তু Box 3 ও 5 কমায় না।',
      'Box 12 Code AA (Roth 401k): Box 1, 3 বা 5 কোনোটাই কমায় না।',
      'Box 12 Code W (Employer + Payroll HSA): Box 1, 3 ও 5 তিনটাই কমায় এবং Form 8889-এ যায়।',
      'Box 13 Retirement Plan টিক থাকলে Traditional IRA ডিডাকশনে Filing Status ভিত্তিক MAGI সীমা চালু হয়!',
    ],
    practicalExample:
      'ক্লায়েন্টের Box 1 $60,000, Box 12 Code D $5,000 এবং Code W $2,000। Box 13 চেক করা থাকায় Filing Status অনুযায়ী IRA লিমিট যাচাই করতে হবে।',
    preparerTrap: 'Box 12 Code W (HSA) থাকলে সফটওয়্যারে অবশ্যই Form 8889 পূরণ করতে হবে—না করলে পুরো employer HSA কন্ট্রিবিউশনকে ট্যাক্সেবল আয় বানিয়ে পেনাল্টি লাগিয়ে দেবে!',
    documentsRequired: ['All Form W-2s', 'Form 5498-SA (HSA)'],
    childrenIds: [],
    crossLinks: [
      { targetId: 'dc_adj_ira', label: 'Box 13 → IRA Limit', reasonBn: 'W-2 Box 13 চেক করা থাকলে Traditional IRA ডিডাকশন Filing Status অনুযায়ী সীমিত হয়।' },
      { targetId: 'dc_adj_hsa', label: 'Code W → Form 8889', reasonBn: 'W-2 Code W থাকলে Form 8889 বাধ্যতামূলক এবং MFS-এ ফ্যামিলি লিমিট ভাগ হয়।' },
    ],
  },

  inc_sched_c: {
    id: 'inc_sched_c',
    titleEn: 'Schedule C, SE Tax, 1099-K & Hobby (§183)',
    titleBn: 'ব্যবসা (Sched C), 1099-K ও হবি লস নিয়ম',
    category: 'income',
    shortMetric: '92.35% SE · 15.3% Tax',
    irsRef: 'Schedule C · Schedule SE · IRC §183',
    summaryBn:
      'ফ্রিল্যান্সার ও একক মালিকানাধীন ব্যবসার আয়-ব্যয়। Net Profit-এর ওপর 92.35% হারে Schedule SE (15.3% Tax) হিসাব হয়। তবে লাভের উদ্দেশ্য না থাকলে তা "Hobby" হিসেবে গণ্য হয় যেখানে কোনো খরচই কাটা যায় না!',
    keyRules: [
      'Schedule SE $400+ হলে রিটার্ন ফাইল করা বাধ্যতামূলক (Standard Deduction-এর নিচে আয় থাকলেও)।',
      'Hobby vs Business (IRC §183): প্রতি বছর লস দেখালে ও ব্যবসার মতো খাতাপত্র না রাখলে IRS সেটিকে Hobby বলে ঘোষণা করে—Hobby আয়ে পুরো Gross Income ট্যাক্সেবল হয়, কিন্তু $0 খরচ বাদ দেওয়া যায় না!',
      '1099-K Personal Trap: বন্ধুদের সাথে ডিনার বা ভাড়া শেয়ার করে Venmo/Zelle-এ 1099-K পেলে Schedule 1-এ "1099-K received in error/personal" হিসেবে অফসেট করতে হয়।',
    ],
    practicalExample:
      'একজন কনসালট্যান্টের Schedule C নিট লাভ $100,000। SE Tax হবে $14,130, এর অর্ধেক $7,065 AGI কমাবে, এবং ২০% QBI ডিডাকশন (~$18,587) ট্যাক্সেবল ইনকাম আরও কমাবে!',
    preparerTrap: 'EITC পাওয়ার জন্য ভুয়া Schedule C খরচ বাদ দেওয়া বা ভুয়া আয় যোগ করা IRS-এর ১ নম্বর অডিট ও লাইসেন্স বাতিলের কারণ!',
    documentsRequired: ['1099-NEC / 1099-K', 'Bookkeeping P&L Statement', 'Mileage Log'],
    childrenIds: ['inc_qbi'],
    crossLinks: [
      { targetId: 'comp_8867', label: 'Sched C + EITC Audit', reasonBn: 'Schedule C আয় দিয়ে EITC ক্লেম করলে Form 8867-এ অতিরিক্ত প্রমাণ রাখতে হয়।' },
    ],
  },

  inc_qbi: {
    id: 'inc_qbi',
    titleEn: 'QBI Deduction & Filing Status Thresholds',
    titleBn: 'QBI (20% ব্যবসায়িক ডিডাকশন) ও ফাইলিং স্ট্যাটাস সীমা',
    category: 'income',
    shortMetric: 'Form 8995 / 8995-A',
    irsRef: 'IRC §199A · Form 8995',
    summaryBn:
      'ব্যবসার মালিকের (Accountant, Doctor, Consultant-এর মতো SSTB হলে বিশেষত) Filing Status বদলালে QBI ২০% ডিডাকশনের পুরো যোগ্যতা বদলে যায়!',
    keyRules: [
      'MFJ-তে QBI ফেইজ-আউট সীমা Single/HOH/MFS-এর দ্বিগুণ (~$394,600 in 2025 / ~$403,500 in 2026 বনাম Single ~$197,300 / ~$201,750)।',
      'ডাক্তার, আইনজীবী বা কনসালট্যান্ট (SSTB) যদি MFS ফাইল করেন, তবে মাত্র ~$200k-এ তাঁর ২০% QBI ডিডাকশন বন্ধ হয়ে যাবে, কিন্তু স্পাউসের সাথে MFJ করলে ~$400k পর্যন্ত পূর্ণ ২০% পাওয়া যায়!',
    ],
    practicalExample:
      'একজন ডাক্তার Schedule C-তে $260,000 লাভ করেছেন এবং তাঁর স্ত্রীর আয় $0। MFS করলে QBI পাবেন $0; MFJ করলে ~$50,000+ QBI ডিডাকশন পাবেন!',
    preparerTrap: 'উচ্চ আয়ের ফ্রিল্যান্সার বা প্রফেশনাল ক্লায়েন্টের MFS বনাম MFJ করার সময় শুধু ব্র্যাকেট নয়, QBI-ও তুলনা করতে ভুলবেন না।',
    documentsRequired: ['Form 8995 or 8995-A'],
    childrenIds: [],
    crossLinks: [{ targetId: 'fs_mfj', label: 'MFJ Doubles Limit', reasonBn: 'MFJ ফাইল করলে SSTB সীমা দ্বিগুণ হয়ে বিশাল ট্যাক্স সাশ্রয় করে।' }],
  },

  inc_rental: {
    id: 'inc_rental',
    titleEn: 'Rental Property (Schedule E) & $25k Passive Loss',
    titleBn: 'ভাড়া বাড়ির আয়-লস ও MFS $0 প্যাসিভ লস ফাঁদ',
    category: 'income',
    shortMetric: 'Form 8582 · MFS $0 Trap',
    irsRef: 'IRC §469(i) · Schedule E · Form 8582',
    summaryBn:
      'বাড়ি ভাড়া দিয়ে Depreciation-এর কারণে অনেক সময় কাগজে-কলমে লস হয়। Active Participation থাকলে সাধারণত $25,000 পর্যন্ত লস দিয়ে আপনার W-2 বেতনের ট্যাক্সেবল আয় কমানো যায়—কিন্তু MFS-এ এটি সম্পূর্ণ নিষিদ্ধ!',
    keyRules: [
      'Single / MFJ / HOH / QSS: MAGI $100,000 পর্যন্ত পূর্ণ $25,000 লস W-2 থেকে বাদ যায় ($100k–$150k-এ ধাপে ধাপে কমে)।',
      'MFS (বছরের ১ দিনও একসাথে থাকলে): ভাতা $0!! অর্থাৎ $1 লসও W-2 আয় থেকে বাদ দেওয়া যাবে না!',
      'MFS (পুরো ১২ মাস আলাদা থাকলে): ভাতা অর্ধেক ($12,500) এবং $50k–$75k-এ ফেইজ-আউট।',
      'Repair (সরাসরি খরচ) বনাম Capital Improvement (নতুন ছাদ = ২৭.৫ বছর Depreciation) আলাদা করতে হবে।',
    ],
    practicalExample:
      'করদাতার W-2 $90,000 এবং রেন্টাল লস $18,000। MFJ করলে $18,000 বাদ দিয়ে W-2 আয় $72,000 হয়ে যাবে। কিন্তু MFS করলে (একসাথে থাকায়) রেন্টাল লস $0 বাদ যাবে এবং Form 8582-তে আটকে থাকবে!',
    preparerTrap: 'বহু প্রিপেয়ারার রেন্টাল লস সফটওয়্যারে বসিয়ে MFS-এ কেন লস বাদ যাচ্ছে না তা বুঝে উঠতে পারেন না—এটি IRC §469(i)(5)-এর কঠোর নিয়ম।',
    documentsRequired: ['Schedule E', 'Form 1098 (Rental)', 'Form 8582', 'Closing Disclosure (for Depreciation Basis)'],
    childrenIds: [],
    crossLinks: [{ targetId: 'fs_mfs', label: 'MFS Kills $25k Loss', reasonBn: 'একসাথে থাকা MFS-এ $25,000 Rental Loss ভাতা শূন্য হয়ে যায়।' }],
  },

  inc_cap_gains: {
    id: 'inc_cap_gains',
    titleEn: 'Capital Gains & Spousal IRA Wash Sale Trap',
    titleBn: 'ক্যাপিটাল গেইন (1099-B) ও স্পাউস IRA ওয়াশ সেল ফাঁদ',
    category: 'income',
    shortMetric: 'Cap Loss: $3k / $1.5k MFS',
    irsRef: 'Schedule D · Form 8949 · Rev. Rul. 2008-5',
    summaryBn:
      'স্টক বা ক্রিপ্টো লসে বিক্রি করে বছরে $3,000 (MFS হলে $1,500) সাধারণ আয় থেকে কাটা যায়। কিন্তু Wash Sale নিয়ম আপনার স্পাউস এবং IRA অ্যাকাউন্টের ক্ষেত্রেও প্রযোজ্য!',
    keyRules: [
      'Wash Sale Rule: লসে স্টক বিক্রির ৩০ দিন আগে/পরে আপনি বা আপনার স্পাউস একই স্টক কিনলে লস বাতিল হয়।',
      'Rev. Rul. 2008-5 Deadly Trap: যদি আপনি ব্রোকারেজ অ্যাকাউন্টে লসে স্টক বিক্রি করেন এবং ৩০ দিনের মধ্যে আপনার (বা স্পাউসের) IRA/Roth IRA-তে একই স্টক কেনেন, তবে ওই লস চিরতরে ধ্বংস হয়ে যায় (IRA বেসিসেও যোগ হয় না)!',
    ],
    practicalExample:
      'স্বামী Apple স্টক $10,000 লসে বিক্রি করলেন; ১০ দিন পর স্ত্রী নিজের Roth IRA-তে Apple কিনলেন। IRS-এর দৃষ্টিতে এটি Wash Sale—$10,000 লস চিরতরে নষ্ট!',
    preparerTrap: 'ক্লায়েন্ট ভাবেন আলাদা ব্রোকারেজ বা স্ত্রীর Roth IRA-তে কিনলে Wash Sale ধরবে না—এটি সবচেয়ে দামী ভুলগুলোর একটি।',
    documentsRequired: ['Form 1099-B', 'Form 8949', 'Spouse/IRA Trade Check'],
    childrenIds: [],
    crossLinks: [{ targetId: 'fs_mfs', label: 'MFS $1,500 Cap', reasonBn: 'MFS-এ Capital Loss ডিডাকশন $3,000 থেকে অর্ধেক হয়ে $1,500 হয়।' }],
  },

  inc_niit: {
    id: 'inc_niit',
    titleEn: 'NIIT (3.8%) & Additional Medicare (0.9%)',
    titleBn: 'অতিরিক্ত সারচার্জ: NIIT (Form 8960) ও Addl Medicare (Form 8959)',
    category: 'income',
    shortMetric: 'MFS $125k Penalty Trap',
    irsRef: 'Form 8960 · Form 8959',
    summaryBn:
      'উচ্চ আয়ের বিনিয়োগ ও মজুরি আয়ের ওপর অতিরিক্ত ৩.৮% এবং ০.৯% ট্যাক্স। এই থ্রেশহোল্ডগুলো ইনফ্লেশনের সাথে বাড়ে না এবং MFS-এ মাত্র $125,000 থেকে শুরু হয়!',
    keyRules: [
      'MFJ / QSS থ্রেশহোল্ড: $250,000 MAGI।',
      'Single / HOH থ্রেশহোল্ড: $200,000 MAGI।',
      'MFS থ্রেশহোল্ড: মাত্র $125,000 MAGI!',
    ],
    practicalExample:
      'স্বামীর $150,000 ও স্ত্রীর $50,000 আয় + $30,000 ইনভেস্টমেন্ট গেইন (মোট $230k)। MFJ করলে NIIT = $0 (<$250k)। কিন্তু MFS করলে স্বামীর $180k ($125k-এর বেশি) আয়ের ওপর ৩.৮% NIIT বসে যাবে!',
    preparerTrap: 'ফিল্ডে বহু প্রিপেয়ারার এই Hidden 3.8% Surtax চেক না করেই $150k আয়ের ক্লায়েন্টকে MFS দিয়ে দেন।',
    documentsRequired: ['Form 8960', 'Form 8959'],
    childrenIds: [],
    crossLinks: [{ targetId: 'fs_mfs', label: 'MFS Halves Limit', reasonBn: 'MFS-এ $250k সীমা অর্ধেক হয়ে $125k হয়।' }],
  },

  inc_retirement_ss: {
    id: 'inc_retirement_ss',
    titleEn: 'Retirement (1099-R / 8606) & Social Security (SSA-1099)',
    titleBn: 'রিটায়ারমেন্ট (Backdoor Roth 8606) ও সোশ্যাল সিকিউরিটি ট্যাক্স নিয়ম',
    category: 'income',
    shortMetric: 'MFS $0 SS Trap · Form 8606',
    irsRef: 'IRS Pub 915 · Form 8606 · 1099-R',
    summaryBn:
      'Social Security সুবিধার ০%, ৫০% নাকি ৮৫% ট্যাক্সেবল হবে তা নির্ভর করে Provisional Income এবং Filing Status-এর ওপর। এছাড়া Backdoor Roth করলে ৩১ ডিসেম্বরের IRA ব্যালেন্সের জন্য Form 8606 Pro-Rata Rule মানতে হয়।',
    keyRules: [
      'Single/HOH/QSS SS সীমা: $25,000 (৫০%) ও $34,000 (৮৫%)। (সতর্কতা: QSS-এও $25k/$34k!)।',
      'MFJ SS সীমা: $32,000 (৫০%) ও $44,000 (৮৫%)।',
      'MFS (বছরের ১ দিনও একসাথে থাকলে): SS সীমা $0!! প্রথম ডলার থেকেই ৮৫% সোশ্যাল সিকিউরিটি ট্যাক্সেবল হতে পারে!',
      'Backdoor Roth Pro-Rata Rule (Form 8606): ৩১ ডিসেম্বরে Traditional/SEP/SIMPLE IRA-তে প্রি-ট্যাক্স টাকা থাকলে Backdoor Roth কনভার্শন প্রোপোরশনালি ট্যাক্সেবল হয়ে যাবে!',
    ],
    practicalExample:
      'একজন অবসরপ্রাপ্ত ক্লায়েন্ট $24,000 সোশ্যাল সিকিউরিটি ও $8,000 পেনশন পান। স্ত্রী-র সাথে থাকেন কিন্তু আলাদা ফাইল (MFS) করতে চান। MFJ করলে তাঁর SS ট্যাক্সেবল = $0। কিন্তু MFS করলে তাঁর $20,400 পর্যন্ত SS ট্যাক্সেবল হয়ে যাবে!',
    preparerTrap: 'অবসরপ্রাপ্ত দম্পতিকে কখনোই MFS সাজেস্ট করবেন না এবং উচ্চ আয়ের ক্লায়েন্টের Backdoor Roth করার সময় ৩১ ডিসেম্বরে SEP/Traditional IRA আছে কি না অবশ্যই যাচাই করবেন (Form 8606)।',
    documentsRequired: ['Form SSA-1099', 'Form 1099-R', 'Form 8606', 'Dec 31 All Traditional/SEP/SIMPLE IRA Balances'],
    childrenIds: [],
    crossLinks: [{ targetId: 'fs_mfs', label: 'MFS $0 Threshold', reasonBn: 'MFS-এ ১ দিনও একসাথে থাকলে Social Security-র কোনো $25k/$32k সুরক্ষা থাকে না।' }],
  },

  inc_401k_rules: {
    id: 'inc_401k_rules',
    titleEn: '401(k) Rules: Tenure vs Age 35 Trap, Loans & Rollovers',
    titleBn: '৪০১(কে) নিয়ম: ১৮ বছর চাকরি বনাম বয়স ৩৫, লোন ও রোলওভার ফাঁদ',
    category: 'income',
    shortMetric: '100% Vested ≠ Penalty-Free (<59½)',
    irsRef: 'IRC §401(k) · §72(t) · Form 5329 · 1099-R',
    summaryBn:
      'একজন ৩৫ বছর বয়সী ব্যক্তি একই প্রতিষ্ঠানে ১৮ বছর চাকরি করলে তাঁর 401(k) ব্যালেন্সে এমপ্লয়ার ম্যাচ ১০০% Vested হয়ে যাবে—কিন্তু চাকরি করার মেয়াদ (Tenure) কখনোই বয়সের শর্ত মওকুফ করে না! বয়স ৫৯.৫ বছরের আগে টাকা তুললে ট্যাক্সের সাথে ১০% জরিমানা বসে।',
    keyRules: [
      '১. 100% Vesting: ৩–৬ বছরেই এমপ্লয়ার ম্যাচ ১০০% আপনার হয়ে যায়, ১৮ বছরে আপনি সম্পূর্ণ Vested। তবে বয়স ৩৫ মানে আপনি ১৭ বছর বয়সে শুরু করেছিলেন—সাধারণত 401(k)-তে যোগ দিতে ন্যূনতম বয়স ২১ (বা ১৮) ও ১ বছরের সার্ভিস লাগে, তাই একচুয়াল প্ল্যান পার্টিসিপেশন ~১৪–১৭ বছর হবে।',
      '২. বয়স ৩৫ Early Withdrawal (10% Penalty): ১৮ বছর চাকরি করলেও বয়স <৫৯.৫ হওয়ায় সাধারণভাবে টাকা তুললে Income Tax + ১০% পেনাল্টি (Form 5329) দিতে হবে! (Rule of 55 পেতে হলে কমপক্ষে ৫৫ বছর বয়সে চাকরি ছাড়তে হয়)। ব্যতিক্রম: অক্ষমতা, §72(t) SEPP, জরুরি $1,000 বা সন্তান জন্ম/দত্তকে $5,000 (IRA-এর মতো $10k ফার্স্ট হোম ব্যতিক্রম 401(k)-তে নেই!)।',
      '৩. 401(k) Loan & Job Change Trap: চাকরি থাকা অবস্থায় ৫০% (সর্বোচ্চ $50,000) ট্যাক্স-ফ্রি লোন নেওয়া যায়। কিন্তু ১৮ বছর পর চাকরি ছাড়লে/চলে গেলে এবং ট্যাক্স রিটার্নের ডিউ ডেটের (এক্সটেনশনসহ) মধ্যে লোন শোধ না করলে তা Deemed Distribution (1099-R Code M) হয়ে ট্যাক্স + ১০% পেনাল্টি আসবে!',
      '৪. Direct Rollover vs 20% Withholding: চাকরি ছাড়ার সময় নিজের নামে চেক নিলে কোম্পানি বাধ্যতামূলক ২০% FIT কেটে রাখে; ৬০ দিনের মধ্যে পুরো ১০০% (নিজের পকেট থেকে ঐ ২০% মিলিয়ে) IRA-তে না রাখলে ওই ২০%-এ ট্যাক্স + ১০% পেনাল্টি বসবে! সবসময় Direct Rollover (Code G) করতে বলুন।',
      '৫. NUA Opportunity: ১৮ বছর একই পাবলিক কোম্পানিতে চাকরি করে প্রচুর কোম্পানির নিজস্ব শেয়ার (Employer Stock) জমে থাকলে চাকরি ছাড়ার সময় Net Unrealized Appreciation (NUA) ট্যাক্স সাশ্রয় করা যায়।',
    ],
    practicalExample:
      'আরিফ (বয়স ৩৫, ১৮ বছর একই কোম্পানিতে জব) নতুন চাকরিতে যাওয়ার সময় তাঁর $140,000 401(k)-এ থাকা $20,000 লোন শোধ না করেই চলে গেলেন, এবং বাকি $120,000 নিজের নামে চেক নিলেন। ফলাফল: $20,000-এ ট্যাক্স + ১০% পেনাল্টি ($2,000), আর বাকি $120k থেকে ২৪k কাটা যাওয়ায় ৬০ দিনে পুরোটা রোলওভার না করলে তাতেও পেনাল্টি!',
    preparerTrap:
      'অনেক ক্লায়েন্ট ও জুনিয়র প্রিপেয়ারার ভাবেন "১৮–২০ বছর জব করলেই বোধহয় পেনাল্টি ছাড়া 401(k) তোলা যায়" অথবা "প্রথম বাড়ি কেনার জন্য 401(k) থেকে $10,000 পেনাল্টি ছাড়া তোলা যায়"। দুটোই ভুল! $10k ফার্স্ট-হোম ছাড় শুধু IRA-তে আছে, 401(k)-তে নয়!',
    documentsRequired: ['Form 1099-R (Check Box 7 Code: 1, 2, 7, G, M)', 'Form 5329', 'W-2 Box 12 (Code D/AA) & Box 13'],
    childrenIds: [],
    crossLinks: [
      { targetId: 'inc_w2', label: 'W-2 Box 12 & 13 Link', reasonBn: '401(k) থাকলে Box 13 টিক থাকে এবং Traditional IRA সীমা Filing Status অনুযায়ী কমে।' },
      { targetId: 'inc_retirement_ss', label: 'Rollover & Form 8606', reasonBn: 'Direct Rollover (Code G) ট্যাক্স-মুক্ত, কিন্তু 1099-R ঠিকমতো রিপোর্ট করতে হয়।' },
    ],
  },

  inc_institutions: {
    id: 'inc_institutions',
    titleEn: 'U.S. Financial Institutions & Tax Statement Issuers',
    titleBn: 'যুক্তরাষ্ট্রের প্রধান ব্যাংক, ব্রোকারেজ ও ট্যাক্স স্টেটমেন্ট প্রদানকারী প্রতিষ্ঠান',
    category: 'income',
    shortMetric: 'Brokerages · 401k · 1099-K · 1098',
    irsRef: 'Client Intake Checklist · All 1099/1098',
    summaryBn:
      'ক্লায়েন্ট অনেক সময় ফর্মের নাম মনে রাখতে পারেন না, কিন্তু প্রতিষ্ঠানের নাম জানেন। একজন দক্ষ Tax Preparer-কে অবশ্যই জানতে হবে কোন কোন বড় মার্কিন প্রতিষ্ঠান থেকে 1099-B, 1099-R, 1099-INT/DIV, 1099-K ও 1098 স্টেটমেন্ট আসে।',
    keyRules: [
      '1099-B / 1099-DIV / 1099-INT (Consolidated Brokerage & Crypto): Fidelity, Charles Schwab, Vanguard, Robinhood, E*TRADE (Morgan Stanley), Merrill Edge/Lynch, Interactive Brokers, Webull, SoFi, Coinbase, Kraken (Crypto Form 1099-DA/B)।',
      '1099-R / Form 5498 (401(k), IRA & Pension Custodians): Fidelity NetBenefits, Empower Retirement, Vanguard, Principal, TIAA, ADP Retirement, Paychex, Charles Schwab, T. Rowe Price, Voya, John Hancock, TSP (Federal), CalPERS/State Pensions।',
      '1099-INT (Banks & High-Yield Savings): Chase, Bank of America, Wells Fargo, Citibank, Capital One, Ally Bank, Marcus (Goldman Sachs), American Express HYSA, Discover Bank।',
      '1099-K / 1099-NEC (Gig, Freelance & Payment Apps): Stripe, PayPal, Venmo, Square (Block), Cash App, Uber, Lyft, DoorDash, Instacart, Upwork, Fiverr, Airbnb, Etsy, eBay, Amazon।',
      '1098 / 1098-E / 1098-T / HSA / 1095-A: Rocket Mortgage, Mr. Cooper, PennyMac (1098); Nelnet, MOHELA, Aidvantage, EdFinancial (1098-E); Optum Bank, HealthEquity, Lively (5498-SA/1099-SA); HealthCare.gov / State Exchanges (1095-A)।',
    ],
    practicalExample:
      'ক্লায়েন্ট বললেন "আমার শুধু Fidelity আর Chase-এ অ্যাকাউন্ট আছে"—তাহলে প্রিপেয়ারারকে জিজ্ঞেস করতে হবে Fidelity-তে কি শুধু 401(k) (NetBenefits - 1099-R না থাকলে কন্ট্রিবিউশন W-2 তে), নাকি Brokerage/Robinhood-এ স্টক সেল (Consolidated 1099-B/DIV/INT) ও HSA-ও আছে!',
    preparerTrap:
      'Robinhood, Fidelity বা Schwab-এর "Consolidated 1099" একটিমাত্র PDF ফাইলের ভেতরেই 1099-INT, 1099-DIV এবং 1099-B একসাথে থাকে এবং প্রায়ই ফেব্রুয়ারি–মার্চে "Corrected 1099" আসে! তাড়াহুড়ো করে ফেব্রুয়ারির শুরুতে ফাইল করলে অ্যামেন্ড (1040-X) করতে হতে পারে।',
    documentsRequired: ['Consolidated 1099 PDFs (Feb 15 – Mar 15)', '1099-R (Jan 31)', '1099-SA / 5498-SA', '1095-A Marketplace Statement'],
    childrenIds: [],
    crossLinks: [
      { targetId: 'inc_cap_gains', label: '1099-B Wash Sales', reasonBn: 'Robinhood/Fidelity-র 1099-B-তে Wash Sale (Code W) থাকে।' },
      { targetId: 'inc_401k_rules', label: '1099-R 401(k) Custodians', reasonBn: 'Fidelity NetBenefits/Empower থেকে 1099-R বক্স ৭ কোড যাচাই করতে হয়।' },
    ],
  },

  // ================= BRANCH 4: DEDUCTIONS & CREDITS =================
  hub_deductions_credits: {
    id: 'hub_deductions_credits',
    titleEn: '4. Adjustments, Deductions & Tax Credits',
    titleBn: 'অ্যাডজাস্টমেন্ট (AGI), ডিডাকশন ও ট্যাক্স ক্রেডিট',
    category: 'deductions_credits',
    shortMetric: 'AGI → Deductions → Credits',
    irsRef: 'Schedule 1, 3, A · Pub 501 & 972',
    summaryBn:
      'Deduction শুধু Taxable Income কমায়, কিন্তু Tax Credit সরাসরি আপনার দেয় ট্যাক্স ডলার-ফর-ডলার কমায় (বা রিফান্ড আনে)।',
    keyRules: [
      'Above-the-Line Adjustments (Student Loan, HSA, IRA, 1/2 SE Tax) সরাসরি AGI কমায়।',
      'Nonrefundable Credit ট্যাক্স শূন্যের নিচে নামাতে পারে না; Refundable Credit (EITC, ACTC, 40% AOTC) শূন্য ট্যাক্স থাকলেও ক্যাশ রিফান্ড দেয়!',
    ],
    practicalExample: '২২% ব্র্যাকেটে $1,000 ডিডাকশনে ট্যাক্স বাঁচে $220, কিন্তু $1,000 ট্যাক্স ক্রেডিটে পুরো $1,000-ই বাঁচে!',
    preparerTrap: 'Standard Deduction নিলেও Above-the-line Adjustments নেওয়া যায়—এগুলো Itemized-এর ওপর নির্ভর করে না।',
    documentsRequired: ['Form 1098-E', 'Form 5498-SA', 'Form 1098', 'Form 1098-T', 'Child Care Provider EIN/SSN'],
    childrenIds: [
      'dc_adj_student_loan',
      'dc_adj_ira',
      'dc_adj_hsa',
      'dc_std_deduction',
      'dc_itemized',
      'dc_credits_ctc',
      'dc_credits_odc',
      'dc_credits_eitc',
      'dc_credits_care',
      'dc_credits_edu',
    ],
    crossLinks: [{ targetId: 'hub_filing_status', label: 'Status Controls Limits', reasonBn: 'ফাইলিং স্ট্যাটাস ডিডাকশন ও প্রায় সব ক্রেডিটের ফেইজ-আউট নিয়ন্ত্রণ করে।' }],
  },

  dc_adj_student_loan: {
    id: 'dc_adj_student_loan',
    titleEn: 'Student Loan Interest (Max $2,500)',
    titleBn: 'স্টুডেন্ট লোন ইন্টারেস্ট ডিডাকশন',
    category: 'deductions_credits',
    shortMetric: 'Disallowed in MFS',
    irsRef: 'Schedule 1 Line 21 · Form 1098-E',
    summaryBn: 'সর্বোচ্চ $2,500 পর্যন্ত যোগ্য স্টুডেন্ট লোনের সুদ AGI থেকে বাদ দেওয়া যায়। তবে MFS স্ট্যাটাসে এটি সম্পূর্ণ নিষিদ্ধ।',
    keyRules: [
      'MFS ফাইল করলে বা অন্য কারো ডিপেন্ডেন্ট হলে $0 পাওয়া যায়।',
    ],
    practicalExample: 'ক্লায়েন্ট $2,400 সুদ দিয়েছেন (Form 1098-E)। MFJ-তে পুরো $2,400 বাদ যাবে, কিন্তু MFS-এ $0।',
    preparerTrap: 'Parent PLUS লোনের সুদ কেবল সেই বাবা-মা ক্লেম করতে পারবেন যিনি লোনটি নিয়েছেন—সন্তান নিজে দিলেও পারবে না।',
    documentsRequired: ['Form 1098-E'],
    childrenIds: [],
    crossLinks: [{ targetId: 'fs_mfs_traps', label: 'Banned in MFS', reasonBn: 'MFS স্ট্যাটাসে এই ডিডাকশন সম্পূর্ণ নিষিদ্ধ।' }],
  },

  dc_adj_ira: {
    id: 'dc_adj_ira',
    titleEn: 'Traditional & Roth IRA Limits',
    titleBn: 'IRA ডিডাকশন ও Roth সীমা',
    category: 'deductions_credits',
    shortMetric: 'MFS $0–$10k Cap',
    irsRef: 'IRS Pub 590-A · Schedule 1',
    summaryBn:
      'কর্মক্ষেত্রে 401(k) থাকলে Traditional IRA ডিডাকশন MAGI সীমার ওপর নির্ভর করে। MFS-এ বছরের ১ দিনও স্পাউসের সাথে থাকলে এই সীমা মাত্র $0–$10,000!',
    keyRules: [
      'MFS-এ ১ দিনও একসাথে থাকলে $10,000-এর বেশি আয়ে সরাসরি Roth IRA কন্ট্রিবিউশন নিষিদ্ধ (প্রতি বছর ৬% Excess Contribution পেনাল্টি!)।',
      'সমাধান: পুরো ১২ মাস আলাদা থাকলে MFS হলেও Single সীমা প্রযোজ্য হয়।',
    ],
    practicalExample: 'একজন ক্লায়েন্ট MFS ফাইল করে $7,000 Roth IRA-তে জমা দিলেন, তাঁর আয় $45,000। পুরো $7,000-এর ওপর ৬% ($420/yr) পেনাল্টি আসবে!',
    preparerTrap: 'MFS ক্লায়েন্ট Roth IRA করেছেন কি না অবশ্যই যাচাই করুন—কারণ $10k-এর বেশি আয় থাকলে Excess Contribution রি-ক্যারেক্টারাইজ বা ফেরত নিতে হবে!',
    documentsRequired: ['Form 5498', 'W-2 Box 13 check'],
    childrenIds: [],
    crossLinks: [{ targetId: 'fs_mfs', label: 'MFS $10k Trap', reasonBn: 'MFS + একসাথে বসবাসে Traditional ও Roth IRA উভয়ের সীমাই $10,000।' }],
  },

  dc_adj_hsa: {
    id: 'dc_adj_hsa',
    titleEn: 'HSA Deduction (Form 8889)',
    titleBn: 'হেলথ সেভিংস অ্যাকাউন্ট (HSA)',
    category: 'deductions_credits',
    shortMetric: 'Form 8889 · Triple Tax Free',
    irsRef: 'IRC §223 · Form 8889',
    summaryBn: 'HDHP হেলথ প্ল্যান থাকলে HSA-তে জমা টাকা ট্যাক্স-ডিডাক্টিবল। বিবাহিত দুজনেই ফ্যামিলি HDHP প্ল্যানে থাকলে দুজনের মোট সীমা একটি ফ্যামিলি লিমিটের মধ্যে ভাগ হয়।',
    keyRules: ['W-2 Box 12 Code W সীমার মধ্যেই ধরা হয়। Medicare-এ এনরোল হলে নতুন জমা বন্ধ করতে হয়।'],
    practicalExample: 'স্বামী-স্ত্রী MFS ফাইল করে দুজনেই পূর্ণ ফ্যামিলি লিমিট জমা দিলে অতিরিক্ত অংশে ৬% পেনাল্টি আসবে।',
    preparerTrap: 'Form 1099-SA থাকলে Qualified Medical Expense টিক না দিলে পুরো উত্তোলনের ওপর ট্যাক্স + ২০% পেনাল্টি বসে যায়!',
    documentsRequired: ['Form 5498-SA', 'Form 1099-SA', 'W-2 Code W'],
    childrenIds: [],
    crossLinks: [],
  },

  dc_std_deduction: {
    id: 'dc_std_deduction',
    titleEn: '2026 Standard Deduction, 65+/Blind & Dependent Trap',
    titleBn: '২০২৬ স্ট্যান্ডার্ড ডিডাকশন, বয়স ৬৫+ ও ডিপেন্ডেন্ট সীমা',
    category: 'deductions_credits',
    shortMetric: '$16.1k / $24.15k / $32.2k',
    irsRef: 'Rev. Proc. 2025-32 · Pub 501',
    summaryBn:
      '২০২৬ ট্যাক্স ইয়ারের স্ট্যান্ডার্ড ডিডাকশন: Single/MFS $16,100 · HOH $24,150 · MFJ/QSS $32,200। এছাড়া ৬৫+ বা অন্ধ হলে অতিরিক্ত ডিডাকশন যুক্ত হয়, কিন্তু করদাতা নিজে কারো ডিপেন্ডেন্ট হলে তা কমে যায়!',
    keyRules: [
      '৬৫+ বা Blind হলে অতিরিক্ত অংশ: Unmarried (Single/HOH) $2,050 এবং Married (MFJ/MFS/QSS) প্রতি কন্ডিশনে $1,650 (২০২৬)।',
      'Dependent Taxpayer Standard Deduction: অন্য কারো ডিপেন্ডেন্ট হলে Standard Deduction = Greater of ($1,350 or Earned Income + $450), সর্বোচ্চ সাধারণ স্ট্যান্ডার্ড ডিডাকশন পর্যন্ত।',
    ],
    practicalExample:
      'কলেজ ছাত্র স্টক গেইনে $5,000 আয় করেছে (Earned Income $0) এবং সে বাবার ডিপেন্ডেন্ট। তার Standard Deduction $16,100 নয়—মাত্র $1,350! বাকি $3,650-এর ওপর Kiddie Tax (Form 8615) বসবে!',
    preparerTrap: 'কলেজ ছাত্রের W-2/1099 রিটার্নে "Someone can claim you as a dependent" বক্স চেক না করলে ভুল করে $16,100 Standard Deduction দিয়ে দেবেন!',
    documentsRequired: ['Date of Birth verification', 'Dependency status of Taxpayer'],
    childrenIds: [],
    crossLinks: [
      { targetId: 'fs_mfs_itemized_lock', label: 'MFS Itemized Lock', reasonBn: 'স্পাউস Itemize করলে MFS-এ Standard Deduction শূন্য হয়ে যায়।' },
      { targetId: 'dep_kiddie_tax', label: 'Dependent Unearned Tax', reasonBn: 'ডিপেন্ডেন্টের Standard Deduction কমে যাওয়ায় Unearned আয় দ্রুত Kiddie Tax-এ পড়ে।' },
    ],
  },

  dc_itemized: {
    id: 'dc_itemized',
    titleEn: 'Itemized Deductions (Schedule A)',
    titleBn: 'আইটেমাইজড ডিডাকশন (Schedule A)',
    category: 'deductions_credits',
    shortMetric: 'Medical >7.5% AGI · SALT',
    irsRef: 'Schedule A · Form 1098',
    summaryBn:
      'মর্টগেজ ইন্টারেস্ট, স্টেট/প্রোপার্টি ট্যাক্স (SALT), দান-সদকা ও AGI-এর ৭.৫%-এর বেশি মেডিকেল খরচের যোগফল Standard Deduction-এর চেয়ে বেশি হলে Schedule A ব্যবহার করা হয়।',
    keyRules: [
      'Medical Expenses: কেবল AGI-এর ৭.৫%-এর অতিরিক্ত অংশটুকু গণ্য হয়।',
      'SALT ক্যাপ: MFS ফাইল করলে SALT ক্যাপ অর্ধেক হয়ে যায়!',
    ],
    practicalExample: 'ক্লায়েন্ট Single ($16,100 Std Ded), কিন্তু Schedule A-তে $22,000 যোগ হলে $5,900 অতিরিক্ত ডিডাকশন মিলবে!',
    preparerTrap: 'ফেডারেল রিটার্নে Standard নিলেও কিছু স্টেটে (NY, CA) Itemize করলে আলাদা স্টেট সাশ্রয় হতে পারে—স্টেট রুলস চেক করুন।',
    documentsRequired: ['Form 1098', 'Property Tax Bills', 'Charity Receipts', 'Medical Out-of-Pocket Receipts'],
    childrenIds: [],
    crossLinks: [{ targetId: 'fs_mfs_itemized_lock', label: 'MFS Forces Sched A', reasonBn: 'দম্পতির একজন Schedule A নিলে MFS-এ অপরজনও বাধ্যতামূলক Schedule A-তে পড়েন।' }],
  },

  dc_credits_ctc: {
    id: 'dc_credits_ctc',
    titleEn: 'Child Tax Credit (CTC & ACTC)',
    titleBn: 'চাইল্ড ট্যাক্স ক্রেডিট ($2,200) ও রিফান্ডেবল অংশ',
    category: 'deductions_credits',
    shortMetric: 'Up to $2,200 · SSN Req',
    irsRef: 'IRC §24 · Schedule 8812 · Form 8867',
    summaryBn: '৩১ ডিসেম্বরে বয়স ১৭-এর কম (<17) এমন Qualifying Child-এর জন্য। প্রতিটি যোগ্য শিশুর অবশ্যই valid SSN থাকতে হবে।',
    keyRules: [
      'শিশুটির বয়স ৩১ ডিসেম্বরে অবশ্যই ১৬ বা তার কম হতে হবে (১৭ হলে $500 ODC-তে চলে যায়!)।',
      'সন্তান ও করদাতার valid SSN থাকতে হবে; শুধু ITIN হলে CTC পাওয়া যায় না।',
    ],
    practicalExample: 'কন্যার ১৭তম জন্মদিন ৩১ ডিসেম্বর ২০২৬—সে এ বছর $2,200 CTC পাবে না, পাবে $500 ODC!',
    preparerTrap: 'ITIN-ধারী শিশুকে বা ১৭ বছর পূর্ণ হওয়া শিশুকে CTC দিলে রিটার্ন অ্যাডজাস্ট হয়ে যায়।',
    documentsRequired: ['Child SSN Card', 'Schedule 8812', 'Form 8867'],
    childrenIds: [],
    crossLinks: [
      { targetId: 'dep_8332', label: 'Transferred via 8332', reasonBn: 'Form 8332 দিয়ে কাস্টডিয়াল প্যারেন্ট CTC নন-কাস্টডিয়ালকে দিতে পারেন।' },
      { targetId: 'comp_8867', label: 'Form 8867 Required', reasonBn: 'CTC/ACTC ক্লেম করলে Form 8867 বাধ্যতামূলক।' },
    ],
  },

  dc_credits_odc: {
    id: 'dc_credits_odc',
    titleEn: 'Credit for Other Dependents (ODC)',
    titleBn: 'আদার ডিপেন্ডেন্ট ক্রেডিট ($500)',
    category: 'deductions_credits',
    shortMetric: '$500 Nonrefundable · ITIN OK',
    irsRef: 'IRC §24(h)(4) · Schedule 8812',
    summaryBn: '১৭+ বছর বয়সী সন্তান, কলেজ ছাত্র, বৃদ্ধ মা-বাবা অথবা ITIN-ধারী যোগ্য ডিপেন্ডেন্টদের জন্য জনপ্রতি সর্বোচ্চ $500 Nonrefundable ক্রেডিট।',
    keyRules: ['ITIN বা ATIN থাকা ডিপেন্ডেন্টরাও ODC পেতে পারেন। Nonrefundable হওয়ায় ট্যাক্স $0 হলে ক্যাশ রিফান্ড দেয় না।'],
    practicalExample: '২০ বছর বয়সী কলেজ স্টুডেন্ট অথবা ITIN-ধারী মা ডিপেন্ডেন্ট হলে $500 ODC পাওয়া যাবে।',
    preparerTrap: 'Nonrefundable হওয়ায় ট্যাক্স শূন্য থাকলে এটি অতিরিক্ত রিফান্ড আনে না।',
    documentsRequired: ['Dependent SSN / ITIN / ATIN', 'Schedule 8812'],
    childrenIds: [],
    crossLinks: [{ targetId: 'dep_general_tests', label: 'Citizen/ITIN Rules', reasonBn: 'ITIN-ধারী Resident Alien হলে $500 ODC পাওয়া যায়।' }],
  },

  dc_credits_eitc: {
    id: 'dc_credits_eitc',
    titleEn: 'Earned Income Tax Credit (EITC)',
    titleBn: 'আর্নড ইনকাম ট্যাক্স ক্রেডিট (EITC)',
    category: 'deductions_credits',
    shortMetric: 'Refundable · Strict 8867 & §32(d)',
    irsRef: 'IRC §32 · Pub 596 · Form 8867',
    summaryBn:
      'নিম্ন ও মধ্যম আয়ের কর্মজীবী করদাতাদের জন্য সবচেয়ে বড় Refundable ক্রেডিট। MFS-এ বা NRA স্পাউস থাকা অবস্থায় এর নিয়ম অত্যন্ত সূক্ষ্ম!',
    keyRules: [
      'Taxpayer, Spouse (যদি MFJ) এবং Qualifying Child—সবারই valid SSN থাকতে হবে (ITIN হলে EITC $0!)।',
      'MFS Exception (ARPA §32(d)): আইনগতভাবে আলাদা বা বছরের শেষ ৬ মাস আলাদা থাকলে এবং যোগ্য সন্তান >৬ মাস সাথে থাকলে MFS ফাইল করেও EITC পাওয়া যায়।',
      'NRA Spouse Trap: NRA স্পাউসের সাথে একসাথে থাকলে HOH ও CTC পাওয়া যায় (§2(b)(2)(C)), কিন্তু EITC পাওয়া যায় না—যদি না শেষ ৬ মাস আলাদা থাকেন!',
      'Investment Income বার্ষিক সীমা (~$12,200 in 2026) পার করলে EITC $0 হয়ে যায়।',
    ],
    practicalExample:
      'একজন মা স্পাউস থেকে ৮ মাস আলাদা আছেন, W-2 $24,000 এবং ২ সন্তান সাথে থাকে। তিনি HOH (বা MFS) করে EITC পাবেন।',
    preparerTrap: 'NRA স্পাউসের সাথে একসাথে থেকে HOH ফাইল করা ক্লায়েন্টকে ভুল করে EITC দেবেন না—এটি IRC §32(d)-এর একটি প্রো-লেভেল ফাঁদ!',
    documentsRequired: ['Valid SSNs for All', 'School/Medical Residency Proof', 'Form 8867', 'Schedule EIC'],
    childrenIds: [],
    crossLinks: [
      { targetId: 'comp_8867', label: 'Form 8867 Audit Shield', reasonBn: 'EITC ক্লেম করলে Form 8867 ও প্রমাণ সংরক্ষণ আইনত বাধ্যতামূলক।' },
      { targetId: 'comp_nra', label: 'NRA Living Together = No EITC', reasonBn: 'NRA স্পাউসের সাথে একসাথে বসবাস করলে HOH পেলেও EITC মেলে না!' },
    ],
  },

  dc_credits_care: {
    id: 'dc_credits_care',
    titleEn: 'Child & Dependent Care Credit (Form 2441)',
    titleBn: 'চাইল্ড কেয়ার ক্রেডিট (ফর্ম ২৪৪১ — বয়স <১৩ নিয়ম)',
    category: 'deductions_credits',
    shortMetric: 'Form 2441 · Child <13 Only',
    irsRef: 'IRC §21 · Form 2441 · Pub 503',
    summaryBn:
      'কাজ করার (বা চাকরি খোঁজার) জন্য ১৩ বছরের কম বয়সী সন্তানের ডে-কেয়ার, আফটার-স্কুল বা বেবিসিটার খরচ দিলে ১ সন্তানে $3,000 ও ২+ সন্তানে $6,000 খরচের ২০%–৩৫% পর্যন্ত ক্রেডিট পাওয়া যায়।',
    keyRules: [
      'শিশুর বয়স অবশ্যই ১৩-এর কম (<13) হতে হবে (CTC-র মতো <17 নয়!)।',
      'বিবাহিত হলে দুজনেরই Earned Income থাকতে হবে (ব্যতিক্রম: একজন ফুল-টাইম স্টুডেন্ট বা অক্ষম)।',
      'যাকে টাকা দিচ্ছেন (Provider): তার Name, Address, SSN/EIN দিতে হবে। আপনার স্পাউস, আপনার নিজের ১৯ বছরের কম সন্তান বা আপনার ডিপেন্ডেন্টকে টাকা দিলে ক্রেডিট পাবেন না (তবে আপনার দাদি/নানি—যিনি আপনার ডিপেন্ডেন্ট নন—তাঁকে টাকা দিলে ক্রেডিট পাওয়া যায়!)।',
      'MFS ফাইল করলে নিষিদ্ধ (Considered Unmarried ছাড়া)।',
    ],
    practicalExample:
      'দম্পতি কাজে যান; তাঁরা ৬ বছরের শিশুকে দেখার জন্য নানীকে (যিনি তাঁদের ডিপেন্ডেন্ট নন) মাসে $400 দেন এবং নানী সেই আয় নিজের রিটার্নে দেখান—দম্পতি Form 2441 ক্রেডিট পাবেন! কিন্তু ১৭ বছরের বড় বোনকে দিলে পাবেন না।',
    preparerTrap: 'সামার ডে-ক্যাম্প (Day Camp) খরচ যোগ্য, কিন্তু Overnight Camp বা কিন্ডারগার্টেন/১ম শ্রেণির টিউশন খরচ Form 2441-এ যোগ্য নয়!',
    documentsRequired: ['Form 2441', 'Care Provider SSN/EIN (Form W-10)', 'W-2 Box 10 (Dependent Care Benefits)'],
    childrenIds: [],
    crossLinks: [{ targetId: 'fs_mfs_traps', label: 'MFS Restricted', reasonBn: 'MFS-এ একসাথে থাকলে Form 2441 ক্রেডিট পাওয়া যায় না।' }],
  },

  dc_credits_edu: {
    id: 'dc_credits_edu',
    titleEn: 'Education Credits (AOTC & LLC)',
    titleBn: 'শিক্ষা ক্রেডিট: AOTC ($2,500) ও Lifetime Learning',
    category: 'deductions_credits',
    shortMetric: 'Form 8863 · Banned in MFS',
    irsRef: 'Form 8863 · Form 1098-T · Pub 970',
    summaryBn:
      'কলেজ/বিশ্ববিদ্যালয়ের টিউশন ফি-র ওপর ক্রেডিট। AOTC (প্রথম ৪ বছরের আন্ডারগ্র্যাড, সর্বোচ্চ $2,500, ৪০% রিফান্ডেবল) এবং LLC (সর্বোচ্চ $2,000 Nonrefundable)।',
    keyRules: [
      'MFS ফাইল করলে সম্পূর্ণ নিষিদ্ধ।',
      'যে ব্যক্তি রিটার্নে ছাত্রকে ডিপেন্ডেন্ট ক্লেম করেছেন, কেবল তিনিই Form 8863 নিতে পারবেন!',
      'Form 8867 Due Diligence AOTC-এর জন্যও বাধ্যতামূলক।',
    ],
    practicalExample: '২১ বছরের ছাত্র বাবা-মায়ের ডিপেন্ডেন্ট। মা-বাবা Form 1098-T দিয়ে AOTC নেবেন—এমনকি টিউশন ছাত্র নিজে লোন নিয়ে দিলেও!',
    preparerTrap: 'ছাত্রের স্কলারশিপ (1098-T Box 5) টিউশন (Box 1)-এর চেয়ে বেশি হলে অতিরিক্ত স্কলারশিপ ছাত্রের জন্য Taxable Income হতে পারে!',
    documentsRequired: ['Form 1098-T', 'Student Account Billing Statement', 'Form 8863', 'Form 8867'],
    childrenIds: [],
    crossLinks: [
      { targetId: 'fs_mfs_traps', label: 'Banned in MFS', reasonBn: 'MFS ফাইলিংয়ে Form 8863-এর কোনো শিক্ষা ক্রেডিট পাওয়া যায় না।' },
      { targetId: 'comp_8867', label: 'AOTC Needs Form 8867', reasonBn: 'AOTC-ও Form 8867 Due Diligence-এর আওতাভুক্ত।' },
    ],
  },

  // ================= BRANCH 5: PAYMENTS, PENALTIES & EXTENSIONS =================
  hub_payments: {
    id: 'hub_payments',
    titleEn: '5. Payments, Safe Harbor & Extensions',
    titleBn: 'ট্যাক্স পেমেন্ট, জরিমানা, সেফ হারবার ও এক্সটেনশন',
    category: 'compliance',
    shortMetric: 'Form 4868 · 2210 · 1040-X',
    irsRef: 'Form 4868 · Form 2210 · Form 1040-X',
    summaryBn:
      'ট্যাক্স রিটার্ন ঠিকভাবে তৈরি করার পরও সময়ে পেমেন্ট বা এক্সটেনশন না করলে ক্লায়েন্টের ওপর বড় জরিমানা (Failure-to-File 5%/mo vs Failure-to-Pay 0.5%/mo) আসতে পারে।',
    keyRules: [
      'Form 4868 (Extension): এটি শুধু রিটার্ন জমার সময় ১৫ অক্টোবর পর্যন্ত বাড়ায়—ট্যাক্স পরিশোধের সময় বাড়ায় না! ১৫ এপ্রিলের মধ্যে আনুমানিক ট্যাক্স না দিলে সুদ ও পেনাল্টি চলবে।',
      'Amended Return (Form 1040-X): সাধারণত মূল ডিউ ডেটের ৩ বছরের মধ্যে সংশোধন করে রিফান্ড দাবি করা যায় (তবে এক রিটার্নে MFJ থেকে MFS-এ যাওয়া যায় না ১৫ এপ্রিলের পর!)।',
    ],
    practicalExample:
      'ক্লায়েন্ট MFJ ফাইল করেছেন ১৫ এপ্রিলে; অক্টোবরে এসে ঝগড়া করে বললেন "আমাদের MFJ ভেঙে MFS করে দিন"—আইন অনুযায়ী ডিউ ডেটের (Apr 15) পরে MFJ থেকে MFS-এ সংশোধন করা যায় না! (কিন্তু MFS থেকে MFJ-তে যাওয়া যায়!)।',
    preparerTrap: 'ডিউ ডেটের পর MFJ → MFS বদলানো নিষিদ্ধ (IRC §6013), কিন্তু MFS → MFJ ৩ বছরের মধ্যে করা যায়!',
    documentsRequired: ['IRS Direct Pay / EFTPS Confirmations', 'Prior Year Return for Safe Harbor', 'Form 4868'],
    childrenIds: ['pay_estimated', 'pay_extension_amend'],
    crossLinks: [{ targetId: 'fs_mfs', label: 'MFS Safe Harbor $75k', reasonBn: 'MFS-এ ১১০% Estimated Tax নিয়ম মাত্র $75k AGI থেকেই চালু হয়।' }],
  },

  pay_estimated: {
    id: 'pay_estimated',
    titleEn: 'Estimated Tax Safe Harbor (Form 2210)',
    titleBn: 'এস্টিমেটেড ট্যাক্স সেফ হারবার (90% / 100% / 110%)',
    category: 'compliance',
    shortMetric: '110% @ >$150k / >$75k MFS',
    irsRef: 'IRC §6654 · Form 2210 · Form 1040-ES',
    summaryBn:
      'ফ্রিল্যান্সার বা বিনিয়োগকারীদের বছর শেষে $1,000+ বকেয়া থাকলে জরিমানা এড়াতে ৪ কিস্তিতে (Apr 15, Jun 15, Sep 15, Jan 15) Estimated Tax দিতে হয়।',
    keyRules: [
      'Safe Harbor (জরিমানা মুক্ত): চলতি বছরের ট্যাক্সের ৯০% অথবা গত বছরের মোট ট্যাক্সের ১০০% পরিশোধ করা।',
      'High-Income Rule (১১০%): গত বছরের AGI $150,000-এর বেশি হলে গত বছরের ট্যাক্সের ১১০% দিতে হবে—আর Filing Status যদি MFS হয়, তবে এই সীমা অর্ধেক হয়ে মাত্র $75,000!',
    ],
    practicalExample:
      'একজন ফ্রিল্যান্সার MFS ফাইল করেন, গত বছরের AGI ছিল $85,000 এবং ট্যাক্স ছিল $12,000। এ বছর জরিমানা এড়াতে তাঁকে অন্তত $12,000 × 110% = $13,200 (বা চলতি বছরের ৯০%) দিতে হবে!',
    preparerTrap: 'Failure-to-File পেনাল্টি (প্রতি মাসে ৫%, সর্বোচ্চ ২৫%) Failure-to-Pay পেনাল্টি (০.৫%)-এর চেয়ে ১০ গুণ বেশি—তাই টাকা না থাকলেও অন্তত রিটার্ন বা Form 4868 সময়ে ফাইল করা জরুরি!',
    documentsRequired: ['Form 1040-ES Vouchers', 'IRS Account Transcript (to verify payments)'],
    childrenIds: [],
    crossLinks: [],
  },

  pay_extension_amend: {
    id: 'pay_extension_amend',
    titleEn: 'Form 4868 Extension & 1040-X Switch Trap',
    titleBn: 'এক্সটেনশন (4868) ও MFJ ↔ MFS পরিবর্তনের নিয়ম',
    category: 'compliance',
    shortMetric: 'MFS→MFJ OK · MFJ→MFS Locked',
    irsRef: 'Form 4868 · Form 1040-X · Treas. Reg. §1.6013-1',
    summaryBn:
      'রিটার্ন সংশোধন (Form 1040-X) করার সময় Filing Status পরিবর্তন করার একমুখী নিয়ম প্রায়ই অভিজ্ঞ প্রিপেয়ারাররাও ভুলে যান।',
    keyRules: [
      'MFS → MFJ: মূল ডিউ ডেটের ৩ বছরের মধ্যে Form 1040-X দিয়ে MFS থেকে MFJ-তে যাওয়া যায়।',
      'MFJ → MFS: ১৫ এপ্রিলের (বা এক্সটেনশনসহ ডিউ ডেটের) পরে সাধারণত MFJ ভেঙে MFS করা যায় না (Superseded return শুধু ডিউ ডেটের আগে কাজ করে)!',
    ],
    practicalExample:
      'স্বামী-স্ত্রী এপ্রিল ১ তারিখে MFJ ফাইল করেছেন। ১০ এপ্রিল বুঝলেন MFS করলে $4,000 বাঁচত। যেহেতু ১৫ এপ্রিল এখনো পার হয়নি, তাই ১৫ এপ্রিলের আগে দুটি Superseded MFS রিটার্ন ফাইল করে পরিবর্তন করা যাবে—কিন্তু ১৬ এপ্রিল হলে আর পারবেন না!',
    preparerTrap: 'সন্দেহজনক বা আলাদা থাকা দম্পতিকে তাড়াহুড়ো করে MFJ ফাইল করাবেন না; প্রয়োজনে Form 4868 দিয়ে সময় নিন।',
    documentsRequired: ['Form 4868', 'Form 1040-X'],
    childrenIds: [],
    crossLinks: [],
  },

  // ================= BRANCH 6: INTERNATIONAL & COMPLIANCE =================
  hub_compliance: {
    id: 'hub_compliance',
    titleEn: '6. International Tax, State & Due Diligence',
    titleBn: 'আন্তর্জাতিক ট্যাক্স (NRA/FBAR), স্টেট ও প্রিপেয়ারার কমপ্লায়েন্স',
    category: 'compliance',
    shortMetric: 'Form 8867 · FBAR · 8938',
    irsRef: 'IRC §6695(g) · Pub 519 & 54',
    summaryBn:
      'একজন সাধারণ ডাটা এন্ট্রিকারী এবং একজন প্রফেশনাল U.S. Tax Preparer-এর আসল পার্থক্য এখানেই: NRA স্পাউস নিয়ম, বিদেশি অ্যাকাউন্ট রিপোর্টিং, ITIN মেয়াদ, মাল্টি-স্টেট ট্যাক্স এবং IRS Form 8867 Due Diligence।',
    keyRules: [
      'U.S. Citizen ও Green Card Holder-দের বাংলাদেশে থাকা আয় ও ব্যাংক অ্যাকাউন্টসহ Worldwide Income রিপোর্ট করতে হয়।',
      'Form 8867 ছাড়া HOH, EITC, CTC বা AOTC রিটার্ন ফাইল করা প্রিপেয়ারারের জন্য সরাসরি জরিমানাযোগ্য অপরাধ।',
    ],
    practicalExample:
      'একজন বাংলাদেশি-আমেরিকান ক্লায়েন্ট বাংলাদেশে ফ্ল্যাট ভাড়া বা এফডিআর ইন্টারেস্ট পান—তাঁর ১০৪০-তে তা দেখাতে হবে (এবং বাংলাদেশে কাটা ট্যাক্সের জন্য Form 1116 Foreign Tax Credit নেওয়া যাবে)।',
    preparerTrap: 'বিদেশে ব্যাংক অ্যাকাউন্টে বছরের কোনো এক দিন সব অ্যাকাউন্ট মিলিয়ে $10,000-এর বেশি থাকলে FBAR (FinCEN 114) না দিলে ন্যূনতম $10,000+ জরিমানা!',
    documentsRequired: ['Form 8867', 'FinCEN 114 (FBAR)', 'Form 8938', 'Foreign Tax Receipts'],
    childrenIds: ['comp_nra', 'comp_fbar', 'comp_8867', 'comp_itin_state'],
    crossLinks: [],
  },

  comp_nra: {
    id: 'comp_nra',
    titleEn: 'Nonresident Alien (NRA) Spouse Matrix',
    titleBn: 'নন-রেসিডেন্ট অ্যালিয়েন (NRA) স্পাউস ও ৩টি ফাইলিং পথ',
    category: 'compliance',
    shortMetric: 'MFS vs §6013(g) vs HOH (No EITC)',
    irsRef: 'IRC §6013(g) · §2(b)(2)(C) · §32(d)',
    summaryBn:
      'ক্লায়েন্টের স্পাউস Nonresident Alien (SSN/Green Card নেই) হলে প্রিপেয়ারারের সামনে ৩টি পথ থাকে—কিন্তু এখানে EITC-এর একটি মারাত্মক ফাঁদ লুকিয়ে আছে!',
    keyRules: [
      'পথ ১ (MFS): স্পাউসের ঘরে "NRA" লিখে আলাদা ফাইল। স্পাউসের বিদেশি আয় U.S.-এ রিপোর্ট করতে হবে না।',
      'পথ ২ (MFJ via §6013(g)): স্পাউসের জন্য ITIN (Form W-7) নিয়ে দুজনের সম্মতিতে সই করা স্টেটমেন্ট দিয়ে MFJ ($32,200) করা—শর্ত: স্পাউসের বিশ্বব্যাপী আয় রিপোর্ট করতে হবে, এবং স্পাউসের SSN না থাকায় EITC পাবেন না!',
      'পথ ৩ (HOH Special Rule §2(b)(2)(C)): বাসায় একজন যোগ্য সন্তান বা আত্মীয় থাকলে NRA স্পাউসের সাথে একসাথে বসবাস করলেও HOH ($24,150 + $2,200 CTC) পাবেন—কিন্তু একসাথে বাস করলে EITC পাবেন না (শেষ ৬ মাস আলাদা থাকলে তবেই EITC মিলবে)!',
    ],
    practicalExample:
      'আরিফ U.S. সিটিজেন, তাঁর স্ত্রী বাংলাদেশি (NRA, আমেরিকায় ভিজিট ভিসায় বা সাথেই আছেন), ২ বছর বয়সী সন্তান U.S. সিটিজেন। আরিফ সন্তানকে নিয়ে HOH ($24,150) ও $2,200 CTC পাবেন, কিন্তু EITC ($4,000+) ক্লেম করতে পারবেন না!',
    preparerTrap: 'NRA স্পাউসের সাথে একসাথে থেকে HOH ফাইল করা ক্লায়েন্টকে ভুল করে EITC ক্লেম করে দেওয়া টপ-টপ প্রিপেয়ারারদেরও করা একটি কমন ভুল!',
    documentsRequired: ['Form W-7 (if §6013(g) MFJ)', 'Signed §6013(g) Election Statement', 'Child SSN'],
    childrenIds: [],
    crossLinks: [
      { targetId: 'fs_hoh_unmarried', label: 'HOH NRA Exception', reasonBn: 'NRA স্পাউস থাকলে একসাথে থেকেও সন্তান থাকলে HOH হওয়া যায়।' },
      { targetId: 'dc_credits_eitc', label: 'EITC §32(d) Trap', reasonBn: 'একসাথে থাকা NRA স্পাউস কেসে HOH পেলেও EITC নিষিদ্ধ।' },
    ],
  },

  comp_fbar: {
    id: 'comp_fbar',
    titleEn: 'Foreign Income, FBAR & Form 8938',
    titleBn: 'বিদেশি আয়, FBAR (FinCEN 114) ও Form 8938 পার্থক্য',
    category: 'compliance',
    shortMetric: '$10,000 FBAR Threshold',
    irsRef: 'FinCEN 114 · Form 8938 · Form 2555 / 1116',
    summaryBn:
      'আমেরিকার বাইরে ব্যাংক অ্যাকাউন্ট বা সম্পদ থাকলে দুটি সম্পূর্ণ আলাদা রিপোর্টিং নিয়ম প্রযোজ্য হয়—একটি Treasury (FinCEN)-এ, আরেকটি IRS Form 1040-এর সাথে।',
    keyRules: [
      'FBAR (FinCEN Form 114): বছরের যেকোনো এক মুহূর্তে সব বিদেশি অ্যাকাউন্টের সম্মিলিত সর্বোচ্চ ব্যালেন্স $10,000 ছাড়ালে BSA E-Filing-এ ফাইল করতে হয়।',
      'Form 8938 (FATCA): Form 1040-এর সাথে যায়—U.S.-এ থাকা Single-এর জন্য বছর শেষে $50,000 (বা বছরে যেকোনো সময় $75,000), MFJ-এর জন্য $100,000 / $150,000।',
      'Form 2555 (FEIE) vs Form 1116 (FTC): বিদেশে বসবাস করলে FEIE-তে ~$130,000+ আয় বাদ দেওয়া যায়—তবে সতর্কতা: Form 2555 নিলে রিফান্ডেবল Additional Child Tax Credit (ACTC) এবং EITC বন্ধ হয়ে যায়! অনেক সময় Form 1116 বেশি লাভজনক হয়।',
    ],
    practicalExample:
      'ক্লায়েন্টের বাংলাদেশের ব্যাংক অ্যাকাউন্টে জুন মাসে ৩ দিনের জন্য $12,000 ছিল, ডিসেম্বরে $1,000। তাঁর Form 8938 লাগবে না, কিন্তু FBAR অবশ্যই ফাইল করতে হবে!',
    preparerTrap: 'বিদেশে থাকা U.S. সিটিজেন সন্তানসহ বাবা-মাকে Form 2555 (FEIE) দিয়ে দিলে রিফান্ডেবল Child Tax Credit ($1,700+) বাতিল হয়ে যায়—Form 1116 ব্যবহার করলে রিফান্ড পাওয়া যায়!',
    documentsRequired: ['Foreign Bank Statements (Max Balance)', 'Foreign Tax Paid Certificates (Form 1116)'],
    childrenIds: [],
    crossLinks: [],
  },

  comp_8867: {
    id: 'comp_8867',
    titleEn: 'Form 8867 (Preparer Due Diligence)',
    titleBn: 'ফর্ম ৮৮৬৭: ট্যাক্স প্রিপেয়ারারের আইনি সুরক্ষা ও অডিট চেকলিস্ট',
    category: 'compliance',
    shortMetric: '4 Credits + HOH · $635+ Penalty',
    irsRef: 'IRC §6695(g) · Form 8867',
    summaryBn:
      'Paid Tax Preparer হিসেবে HOH, EITC, CTC/ACTC/ODC অথবা AOTC ক্লেম করলে প্রতিটি ক্ষেত্রে Form 8867 পূরণ ও ক্লায়েন্টের দেওয়া তথ্যের সত্যতা যাচাইয়ের নোট ৩ বছর সংরক্ষণ করা আইনত বাধ্যতামূলক।',
    keyRules: [
      'Knowledge Requirement: ক্লায়েন্টের কথায় অসংগতি থাকলে (যেমন $12,000 আয়ে $30,000 বাড়ি ভাড়া) অবশ্যই প্রশ্ন করে লিখিত নোট রাখতে হবে।',
      'প্রতিটি ব্যর্থ ক্রেডিট বা HOH-এর জন্য আলাদা আলাদা পেনাল্টি (যেমন একই রিটার্নে HOH + EITC + CTC ভুল হলে ৩ × $635+ = $1,905+ প্রিপেয়ারার জরিমানা)!',
    ],
    practicalExample:
      'ক্লায়েন্ট বললেন তাঁর ব্যবসা থেকে $14,000 আয় হয়েছে (কোনো 1099 বা ব্যাংক স্টেটমেন্ট নেই) যা ঠিক EITC-এর সর্বোচ্চ রিফান্ডের জায়গায় পড়েছে। প্রমাণ ছাড়া ফাইল করলে প্রিপেয়ারারের ওপর জরিমানা আসবে।',
    preparerTrap: 'ক্লায়েন্টের ডকুমেন্ট শুধু মুখে শুনবেন না—স্কুল রেকর্ড, লিজ বা মেডিকেল বিলের কপি যাচাই করে ৩ বছর ফাইল রাখুন।',
    documentsRequired: ['Completed Form 8867', 'Client Intake Notes', 'Copies of Supporting Proofs'],
    childrenIds: [],
    crossLinks: [
      { targetId: 'fs_hoh', label: 'Triggered by HOH', reasonBn: 'HOH দিলেই Form 8867 চালু হয়।' },
      { targetId: 'dc_credits_eitc', label: 'Triggered by EITC', reasonBn: 'EITC ক্লেম করলেই Form 8867 ও কঠোর প্রমাণ প্রয়োজন।' },
    ],
  },

  comp_itin_state: {
    id: 'comp_itin_state',
    titleEn: 'ITIN Expiry & Multi-State Returns',
    titleBn: 'ITIN মেয়াদোত্তীর্ণ হওয়া এবং মাল্টি-স্টেট ট্যাক্স নিয়ম',
    category: 'compliance',
    shortMetric: '3-Yr ITIN Rule · State Credits',
    irsRef: 'Form W-7 · State Resident/Nonresident',
    summaryBn:
      'টানা ৩ বছর কোনো ফেডারেল রিটার্নে ব্যবহার না করলে ITIN বাতিল হয়ে যায় (Form W-7 দিয়ে রিনিউ করতে হয়)। এছাড়া ক্লায়েন্ট এক রাজ্যে থেকে অন্য রাজ্যে কাজ করলে Resident ও Nonresident উভয় স্টেট রিটার্ন ফাইল করতে হয়।',
    keyRules: [
      'ITIN 3-Year Expiration: পরপর ৩ ট্যাক্স বছর রিটার্নে ব্যবহার না হলে ITIN মেয়াদোত্তীর্ণ হয়—মেয়াদোত্তীর্ণ ITIN দিয়ে ফাইল করলে ODC বা স্পাউস প্রসেসিং আটকে যায়।',
      'Multi-State Return: প্রথমে Nonresident স্টেটে (যেখানে কাজ করেছেন) রিটার্ন ও ট্যাক্স হিসাব করে, তারপর Resident স্টেটে "Credit for Taxes Paid to Other States" নিতে হয় যাতে ডাবল ট্যাক্স না হয়!',
    ],
    practicalExample:
      'ক্লায়েন্ট নিউ জার্সিতে (NJ) থাকেন, কিন্তু নিউইয়র্কে (NY) চাকরি করেন। আগে NY Nonresident রিটার্ন করে, তারপর NJ Resident রিটার্নে NY-তে দেওয়া ট্যাক্সের ক্রেডিট নেবেন।',
    preparerTrap: 'দুটো স্টেটে আলাদা কাজ থাকলে কখনোই আগে Resident স্টেট ফাইল করে দুই জায়গায় পুরো ট্যাক্স দেওয়াবেন না—Credit for Taxes Paid to Other State অবশ্যই ব্যবহার করুন।',
    documentsRequired: ['CP565 ITIN Notice', 'W-2 Box 15–17 (All States)', 'Form W-7 (if renewing)'],
    childrenIds: [],
    crossLinks: [],
  },
};
