export interface AuditCorrection {
  id: string;
  topicBn: string;
  severity: 'Error Fixed' | 'Contradiction Fixed' | 'Critical Nuance Added';
  userNoteQuote: string;
  irsCorrectionBn: string;
  whyItMattersBn: string;
  irsRef: string;
  linkedNodeId: string;
}

export interface CriticalCase {
  id: string;
  titleEn: string;
  titleBn: string;
  difficulty: 'Common Trap' | 'Critical' | 'Advanced' | 'Expert';
  clientFactsBn: string[];
  questionBn: string;
  options: string[];
  correctIndex: number;
  connectedDomains: string[];
  deepExplanationBn: string;
  formsRequired: string[];
  linkedNodeId: string;
}

export interface MatrixRow {
  id: string;
  dimension: string;
  dimensionBn: string;
  domain: 'Core' | 'Dependents' | 'Deductions' | 'Credits' | 'Investment & Retirement' | 'Compliance';
  single: string;
  mfj: string;
  mfs: string;
  hoh: string;
  qss: string;
  linkedNodeId: string;
  preparerNoteBn: string;
}

export const AUDIT_CORRECTIONS: AuditCorrection[] = [
  {
    id: 'audit_1',
    topicBn: '১. HOH-এর গৃহস্থালি খরচের টেবিলে অভ্যন্তরীণ অসঙ্গতি (Rent + Property Tax)',
    severity: 'Contradiction Fixed',
    userNoteQuote:
      'HOH Expense টেবিলে একই সাথে Rent ($18,000), Property Taxes ($4,000) এবং Home Insurance ($1,000) যোগ করে $34,000 দেখানো হয়েছে।',
    irsCorrectionBn:
      'IRS Publication 501 অনুযায়ী করদাতা যদি ভাড়া বাসায় থাকেন তবে Rent যোগ হবে; আর নিজের মালিকানাধীন বাড়ি হলে Mortgage Interest + Property Taxes + Home Insurance যোগ হবে। ভাড়া বাড়ির ক্ষেত্রে সাধারণত প্রোপার্টি ট্যাক্স ও হোম ওনার্স ইনস্যুরেন্স (Renter’s insurance বাদে) করদাতার খরচে আসে না। এছাড়া Mortgage Principal কখনোই গৃহস্থালি খরচে যোগ হয় না—শুধু Mortgage Interest যোগ হয়।',
    whyItMattersBn:
      'অনেক ক্লায়েন্ট বাড়ির মোট কিস্তি (Principal + Interest) বলে দেন; কিন্তু >৫০% টেস্ট করার সময় শুধু Interest + Property Tax + Insurance + Utilities + Food + Repairs নিতে হয়। Principal যোগ করলে >৫০% হিসাব ভুল হতে পারে!',
    irsRef: 'IRS Pub 501, Table 4 & Home Cost Worksheet',
    linkedNodeId: 'fs_hoh_cost_test',
  },
  {
    id: 'audit_2',
    topicBn: '২. "Considered Unmarried" ও Form 8332-এর সূক্ষ্ম ব্যতিক্রম',
    severity: 'Critical Nuance Added',
    userNoteQuote:
      'Considered Unmarried Rule-এ বলা হয়েছে: "সন্তানকে dependent হিসেবে claim করার শর্ত পূরণ করতে হবে।"',
    irsCorrectionBn:
      'সঠিক নিয়ম (IRC §7703(b)) হলো: সন্তানকে আপনার ডিপেন্ডেন্ট হিসেবে ক্লেম করার যোগ্য হতে হবে—কিন্তু আপনি যদি Form 8332-এ সই করে Noncustodial স্পাউসকে সন্তানকে ডিপেন্ডেন্ট ও CTC ক্লেম করার অধিকার দিয়ে দেন, তবুও আপনি Considered Unmarried হিসেবে HOH ফাইল করতে পারবেন! অন্যদিকে Parent (মা-বাবা) দিয়ে §7703(b) Considered Unmarried হওয়া যায় না।',
    whyItMattersBn:
      'বাস্তবে আলাদা থাকা বহু মা/বাবা বাচ্চাকে ক্লেম করার অধিকার ডিভোর্স সমঝোতায় অন্য স্পাউসকে ছেড়ে দেন—এতে তাঁদের HOH ও EITC কিন্তু বাতিল হয় না।',
    irsRef: 'IRC §7703(b) · IRS Pub 501',
    linkedNodeId: 'fs_hoh_unmarried',
  },
  {
    id: 'audit_3',
    topicBn: '৩. অ-আত্মীয় ডিপেন্ডেন্ট (Friend / Partner / Cousin) দিয়ে HOH পাওয়া যায় না',
    severity: 'Error Fixed',
    userNoteQuote:
      'HOH Qualifying Person ও Qualifying Relative অংশে আলাদাভাবে স্পষ্ট করা হয়নি যে Household Member (অ-আত্মীয়) QR হলেও HOH দেয় না।',
    irsCorrectionBn:
      'আপনার বন্ধু, বয়ফ্রেন্ড/গার্লফ্রেন্ড বা Cousin পুরো বছর আপনার বাসায় থাকলে এবং আপনার খরচে চললে তাঁরা Qualifying Relative ($500 ODC) হতে পারেন—কিন্তু IRC §2(b)(1)(A)(ii) অনুযায়ী অ-আত্মীয় Household Member কখনোই Head of Household স্ট্যাটাস দেয় না! আপনার স্ট্যাটাস Single-ই থাকবে।',
    whyItMattersBn:
      'ট্যাক্স সফটওয়্যার অনেক সময় ডিপেন্ডেন্ট যোগ করলে প্রিপেয়ারার ম্যানুয়ালি HOH দিয়ে দেন—যা IRS অডিটে সাথে সাথে বাতিল হয়ে যায়।',
    irsRef: 'IRC §2(b)(1)(A) · Pub 501 Table 4',
    linkedNodeId: 'dep_qr_rel',
  },
  {
    id: 'audit_4',
    topicBn: '৪. MFS-এ ৯টি Community Property State-এর আয় বিভাজন',
    severity: 'Critical Nuance Added',
    userNoteQuote:
      'MFS অংশে বলা হয়েছে: "Husband নিজের $90,000 income দিয়ে আলাদা return করবেন, Wife নিজের $30,000 দিয়ে..."',
    irsCorrectionBn:
      'এটি শুধু Common Law স্টেটে সত্য। যদি ক্লায়েন্ট ৯টি Community Property State-এ (AZ, CA, ID, LA, NV, NM, TX, WA, WI) থাকেন, তবে MFS করলেও দুজনের উপার্জিত আয় ও উইথহোল্ডিং ৫০/৫০ ভাগ হবে ($60,000 ও $60,000) এবং Form 8958 জমা দিতে হবে!',
    whyItMattersBn:
      'ক্যালিফোর্নিয়া বা টেক্সাসের ক্লায়েন্ট Student Loan পেমেন্ট কমাতে বা ট্যাক্স বাঁচাতে MFS চাইলেই আগে Community Property Rule চেক করতে হবে।',
    irsRef: 'IRS Pub 555 · Form 8958',
    linkedNodeId: 'fs_mfs_community',
  },
  {
    id: 'audit_5',
    topicBn: '৫. MFS-এ "৬ মাস আলাদা" বনাম "পুরো ১২ মাস আলাদা" (SS, IRA ও Rental ফাঁদ)',
    severity: 'Critical Nuance Added',
    userNoteQuote:
      'MFS-এর অসুবিধার টেবিলে IRA ও Capital Loss উল্লেখ থাকলেও Social Security ($0), Rental Passive Loss ($0) ও ১২-মাস বনাম ৬-মাস পার্থক্য ছিল না।',
    irsCorrectionBn:
      'MFS-এ দুইটি আলাদা টাইম-রুল রয়েছে: (১) HOH ও EITC পেতে শেষ ৬ মাস আলাদা থাকলেই চলে; (২) কিন্তু Social Security ($0 বেস), Traditional/Roth IRA ($0–$10k সীমা) ও Rental $25k Passive Loss ($0)-এর শাস্তি এড়াতে হলে স্পাউসের সাথে বছরের ১ দিনও একসাথে থাকা যাবে না—অর্থাৎ পুরো ১২ মাস আলাদা থাকতে হবে!',
    whyItMattersBn:
      'অনেক প্রিপেয়ারার ৬ মাস আলাদা থাকা MFS ক্লায়েন্টকে $25k রেন্টাল লস বা $25k SS ছাড় দিয়ে দেন, যা ১ জানুয়ারি–মে একসাথে থাকার কারণে সম্পূর্ণ বেআইনি!',
    irsRef: 'IRC §86(c)(1)(C) · §469(i)(5) · Pub 915',
    linkedNodeId: 'inc_rental',
  },
  {
    id: 'audit_6',
    topicBn: '৬. Qualifying Child Support Test-এ Scholarship ও Savings নিয়ম',
    severity: 'Critical Nuance Added',
    userNoteQuote:
      'David-এর উদাহরণে $12,000 own earnings দিয়ে ৬০% দেখিয়ে Support Test Fail দেখানো হয়েছে (পরে বলা হয়েছে ব্যয় করতে হবে)।',
    irsCorrectionBn:
      'দুটি বাস্তব সংশোধন: (১) সন্তান নিজের উপার্জিত $12,000 যদি খরচ না করে সেভিংস অ্যাকাউন্টে জমা রাখে, তবে সে নিজের সাপোর্টের >৫০% দেয়নি; (২) Full-time student যে Scholarship পায় তা নিজের সাপোর্ট বা মোট সাপোর্ট—কোনোটিতেই গণ্য হয় না!',
    whyItMattersBn:
      'কলেজ পড়ুয়া ছাত্র-ছাত্রীদের রিটার্নে প্রিপেয়ারাররা স্কলারশিপকে ছাত্রের আয়/সাপোর্ট ধরে ভুল করে বাবা-মায়ের QC ও $2,500 AOTC ক্রেডিট নষ্ট করে ফেলেন।',
    irsRef: 'IRC §152(f)(5) · Pub 501',
    linkedNodeId: 'dep_qc_support_trap',
  },
  {
    id: 'audit_7',
    topicBn: '৭. Nonresident Alien (NRA) স্পাউস থাকলে HOH পাওয়া যায়, কিন্তু EITC নয়!',
    severity: 'Critical Nuance Added',
    userNoteQuote:
      'নোটে বলা হয়েছে NRA স্পাউস থাকলে বিশেষ election ও restriction রয়েছে।',
    irsCorrectionBn:
      'বাস্তবে ৩টি পথ: (১) MFS ("NRA"), (২) §6013(g) + Form W-7 দিয়ে MFJ (বিশ্বব্যাপী আয় ট্যাক্সেবল, এবং স্পাউসের SSN না থাকায় EITC নেই), অথবা (৩) বাসায় সন্তান/আত্মীয় থাকলে NRA স্পাউসের সাথে একসাথে থেকেও HOH (§2(b)(2)(C)) ও $2,200 CTC পাবেন—তবে একসাথে বসবাস করলে EITC (§32(d)) পাবেন না!',
    whyItMattersBn:
      'টপ প্রিপেয়ারাররাও মনে করেন HOH পেলেই EITC পাওয়া যায়—কিন্তু NRA স্পাউসের সাথে একসাথে থাকলে EITC-র জন্য §32(d) আলাদা থাকার শর্ত পূরণ হয় না!',
    irsRef: 'IRC §2(b)(2)(C) · §32(d) · §6013(g)',
    linkedNodeId: 'comp_nra',
  },
  {
    id: 'audit_8',
    topicBn: '৮. Child Tax Credit (CTC) ২০২৫/২০২৬ আপডেট: $2,200 এবং ITIN বনাম SSN',
    severity: 'Critical Nuance Added',
    userNoteQuote:
      'নোটে ODC ($500) উল্লেখ থাকলেও CTC-র ২০২৫/২০২৬ হালনাগাদ অঙ্ক ($2,200) ও কঠোর SSN শর্তের পার্থক্য বিস্তারিত ছিল না।',
    irsCorrectionBn:
      'যোগ্য শিশুর (বয়স <17) জন্য CTC প্রতি সন্তানে সর্বোচ্চ $2,200 (পুরনো $2,000 থেকে বৃদ্ধি), এবং এর জন্য শিশুর অবশ্যই ডিউ ডেটের আগে ইস্যুকৃত valid SSN থাকতে হবে। শিশুটির শুধু ITIN থাকলে সে CTC পাবে না—তবে Resident Alien হলে $500 ODC পেতে পারবে।',
    whyItMattersBn:
      'নবজাতক বা নতুন অভিবাসী পরিবারের রিটার্নে SSN ও ITIN যাচাই না করে CTC ক্লেম করলে রিটার্ন প্রসেসিং আটকে যায়।',
    irsRef: 'IRC §24 · Schedule 8812',
    linkedNodeId: 'dc_credits_ctc',
  },
  {
    id: 'audit_9',
    topicBn: '৯. Legally Separated vs Separated & QSS-এর ১২-মাস ও Social Security নিয়ম',
    severity: 'Critical Nuance Added',
    userNoteQuote:
      'Single-এ "Legally separated" এবং HOH/QSS-এর রেসিডেন্সি আলোচনা।',
    irsCorrectionBn:
      'মনে রাখবেন: (ক) সব স্টেটে Legal Separation ডিক্রি হয় না; (খ) QSS-এ সন্তানকে পুরো বছর (১২ মাস) সাথে থাকতে হয় ও ক্লেম করতে হয় (Form 8332 দিয়ে ছাড়লে QSS নয়); (গ) QSS-এ Standard Deduction MFJ-এর সমান ($32,200) হলেও Social Security বেস কিন্তু $32k/$44k নয়—$25k/$34k!',
    whyItMattersBn:
      'বিধবা/বিপত্নীক ক্লায়েন্ট যদি Social Security পান তবে QSS-এ ভুল বেস ধরলে ট্যাক্স হিসাব মিলবে না।',
    irsRef: 'IRC §2(a) · Pub 915',
    linkedNodeId: 'fs_qss',
  },
  {
    id: 'audit_10',
    topicBn: '১০. Schedule C-র সাথে QBI Deduction (Section 199A) ও Hobby Loss (§183)',
    severity: 'Critical Nuance Added',
    userNoteQuote:
      'Schedule C ও Schedule SE চেকলিস্টে QBI Deduction (Form 8995) ও Hobby Loss (§183) বাদ পড়েছিল।',
    irsCorrectionBn:
      'যোগ্য ব্যবসায়ী নিট আয়ের ওপর অতিরিক্ত ২০% QBI Deduction (Form 8995) পান, যার ফেইজ-আউট Filing Status-এর ওপর নির্ভরশীল। অন্যদিকে লাভের উদ্দেশ্য না থাকলে IRS ব্যবসাকে "Hobby" ঘোষণা করে—যেখানে সব আয় ট্যাক্সেবল কিন্তু $0 খরচ বাদ যায়!',
    whyItMattersBn:
      'QBI না বসালে ফ্রিল্যান্সার বেশি ট্যাক্স দেবেন, আর টানা ৫ বছর লস দেখানো ব্যবসাকে Hobby রিস্ক থেকে বাঁচাতে প্রমাণ রাখতে হবে।',
    irsRef: 'IRC §199A · §183 · Form 8995',
    linkedNodeId: 'inc_qbi',
  },
  {
    id: 'audit_11',
    topicBn: '১১. জরুরি মিসিং অধ্যায়: Kiddie Tax (8615), Child Care (2441) ও Backdoor Roth (8606)',
    severity: 'Critical Nuance Added',
    userNoteQuote:
      'আগের নোটে Child Care Credit-এর বয়সসীমা (<13) ও প্রোভাইডার নিয়ম, Kiddie Tax এবং Backdoor Roth Pro-Rata রুল ছিল না।',
    irsCorrectionBn:
      'প্র্যাকটিসে প্রচুর আসে: (১) Child Care Credit (Form 2441) শুধু <১৩ বছর সন্তানের জন্য এবং ডিপেন্ডেন্টকে টাকা দিয়ে পাওয়া যায় না; (২) সন্তানের বিনিয়োগ আয় >$2,700 হলে Kiddie Tax (Form 8615)-এ বাবা-মায়ের রেটে ট্যাক্স হয় (MFS হলে বেশি আয়ের স্পাউসের রেট); (৩) Backdoor Roth করলে ৩১ ডিসেম্বরে SEP/Traditional IRA ব্যালেন্স থাকলে Form 8606-এ ট্যাক্স আসে।',
    whyItMattersBn:
      'এই তিনটি ফর্ম (2441, 8615, 8606) ছাড়া প্রফেশনাল ট্যাক্স প্রিপেয়ারার হিসেবে কাজ করা অসম্ভব।',
    irsRef: 'Form 2441 · Form 8615 · Form 8606',
    linkedNodeId: 'dep_kiddie_tax',
  },
  {
    id: 'audit_12',
    topicBn: '১২. জরুরি মিসিং অধ্যায়: Form 4868 Extension, MFJ→MFS লক ও $75k MFS Safe Harbor',
    severity: 'Critical Nuance Added',
    userNoteQuote:
      'Estimated Tax অংশে ১০০%/১১০% নিয়ম ছিল কিন্তু MFS-এর $75,000 থ্রেশহোল্ড ও ১৫ এপ্রিলের পর MFJ→MFS পরিবর্তন নিষিদ্ধের নিয়ম ছিল না।',
    irsCorrectionBn:
      'Estimated Tax-এ ১১০% Safe Harbor নিয়ম MFJ/Single-এ $150k AGI-তে শুরু হলেও MFS-এ তা $75,000 AGI-তেই চালু হয়। আর Form 4868 শুধু ফাইল করার সময় বাড়ায়, টাকা দেওয়ার সময় নয়। এছাড়া ১৫ এপ্রিলের পর MFS থেকে MFJ-তে যাওয়া যায় (Form 1040-X), কিন্তু MFJ থেকে MFS-এ ফিরে আসা যায় না!',
    whyItMattersBn:
      'এই দুটি নিয়ম না জানলে ক্লায়েন্টকে অযথা আন্ডারপেমেন্ট পেনাল্টি ও অসংশোধনযোগ্য ফাইলিং স্ট্যাটাসে আটকে দেবেন।',
    irsRef: 'IRC §6654 · Form 4868 · Form 1040-X',
    linkedNodeId: 'pay_extension_amend',
  },
  {
    id: 'audit_13',
    topicBn: '১৩. $600-এর নিচে Zelle/Cash আয় ও দুই W-2 জবে Excess Social Security Credit',
    severity: 'Error Fixed',
    userNoteQuote:
      'অনেকেই মনে করেন 1099-NEC বা 1099-K না পেলে ($600-এর নিচে হলে) আয় দেখাতে হয় না; এবং দুটি জব থেকে বেশি SS ট্যাক্স কাটা হলে তা রিটার্নে ফেরত চাওয়ার নিয়ম উল্লেখ ছিল না।',
    irsCorrectionBn:
      'IRS-এর নিয়মে 1099-NEC/K ইস্যু হওয়ার সীমা পেয়ারের জন্য, করদাতার জন্য নয়! ক্লায়েন্ট Zelle/Venmo বা ক্যাশে মাত্র $350 আয় করলেও তা ১ম ডলার থেকেই ট্যাক্সেবল (এবং নিট লাভ >=$400 হলে Schedule SE বসবে)। অন্যদিকে এক বছরে দুটি আলাদা কোম্পানিতে কাজ করে মোট W-2 আয় ২০২৬-এর $184,500 সীমা ছাড়ালে উভয় কোম্পানিই ৬.২% SS ট্যাক্স কেটে নেয়—ওই অতিরিক্ত টাকা অবশ্যই Schedule 3, Line 11-এ ফেরত নিতে হবে!',
    whyItMattersBn:
      'Zelle-র আয় গোপন করলে অডিটে জরিমানা হয়, আর Schedule 3 Line 11 ভুলে গেলে ক্লায়েন্টের হাজার হাজার ডলার অতিরিক্ত কাটা SS ট্যাক্স IRS-এর কাছে আটকে থাকে।',
    irsRef: 'IRC §61 · §1402 · Schedule 3 Line 11',
    linkedNodeId: 'inc_w2',
  },
  {
    id: 'audit_14',
    topicBn: '১৪. State Tax Refund (Form 1099-G) অন্ধভাবে Income-এ যোগ করা (Tax Benefit Rule)',
    severity: 'Error Fixed',
    userNoteQuote:
      'Form 1099-G (Box 2 State/Local Tax Refund) পেলেই অনেকেই তা সরাসরি Schedule 1 Line 1-এ আয় হিসেবে বসিয়ে দেন।',
    irsCorrectionBn:
      'Tax Benefit Rule (IRC §111) অনুযায়ী, ক্লায়েন্ট যদি আগের বছর Standard Deduction নিয়ে থাকেন (Schedule A Itemize না করে থাকেন), তবে তাঁর State Tax Refund 100% ট্যাক্স-ফ্রি ($0 taxable)! আর আগের বছর Itemize করলেও যদি তিনি $10,000+ SALT ক্যাপে আটকে থাকেন, তবে State Refund-এর পুরোটা বা অংশবিশেষ ট্যাক্সেবল নাও হতে পারে।',
    whyItMattersBn:
      'প্রায় ৮০–৯০% ক্লায়েন্ট Standard Deduction নেন—অথচ নতুন প্রিপেয়ারাররা 1099-G দেখেই ইনকামে বসিয়ে দিয়ে ক্লায়েন্টের কাছ থেকে অন্যায়ভাবে বাড়তি ফেডারেল ট্যাক্স আদায় করান!',
    irsRef: 'IRC §111 · IRS Pub 525 · Schedule 1 Line 1',
    linkedNodeId: 'dc_itemized',
  },
  {
    id: 'audit_15',
    topicBn: '১৫. Crypto Swap, Staking ও Airdrop: ব্যাংকে টাকা না তুললেও ট্যাক্সেবল!',
    severity: 'Critical Nuance Added',
    userNoteQuote:
      'অনেক ক্লায়েন্ট বলেন: "আমি তো Coinbase/Binance থেকে ব্যাংকে কোনো ডলার তুলিনি, শুধু Bitcoin থেকে Ethereum-এ swap করেছি।"',
    irsCorrectionBn:
      'IRS Notice 2014-21 ও Form 1099-DA নিয়ম অনুযায়ী, এক ক্রিপ্টোকারেন্সি দিয়ে আরেক ক্রিপ্টো কেনা (Crypto-to-Crypto Swap বা USDC-তে বদলানো) হলো সম্পদ বিক্রি—তাতে সাথে সাথেই Capital Gain/Loss (Form 8949) হয়! এছাড়া Staking Reward বা Airdrop যেদিন ওয়ালেটে আসে সেদিনের বাজারমূল্য অনুযায়ী Ordinary Income (Schedule 1) হিসেবে ট্যাক্সেবল।',
    whyItMattersBn:
      'Form 1040-এর প্রথম পাতার Digital Assets প্রশ্নে "No" দিয়ে দিলে এবং 1099-DA-র সাথে না মিললে সরাসরি IRS অডিট ও CP2000 নোটিশ আসে।',
    irsRef: 'IRS Notice 2014-21 · Form 8949 · Form 1099-DA',
    linkedNodeId: 'inc_cap_gains',
  },
  {
    id: 'audit_16',
    topicBn: '১৬. বিদেশি ব্যাংক অ্যাকাউন্ট (FBAR / FinCEN 114): $10,000 সামগ্রিক সীমা ও Schedule B',
    severity: 'Critical Nuance Added',
    userNoteQuote:
      'অনেকে ভাবেন বিদেশে প্রতিটি অ্যাকাউন্টে $10,000 না থাকলে বা অ্যাকাউন্ট বাংলাদেশে হলে জানাতে হয় না।',
    irsCorrectionBn:
      'বছরের যেকোনো একটি দিনেও যদি আমেরিকার বাইরের আপনার সব ব্যাংক অ্যাকাউন্ট (বাংলাদেশ, UK, কানাডা ইত্যাদি—সঞ্চয়পত্র/DPS সহ) মিলে সর্বোচ্চ ব্যালেন্সের যোগফল >$10,000 হয় (যেমন ৩টি অ্যাকাউন্টে $4k + $4k + $3k = $11k), তবে FinCEN Form 114 (FBAR) বাধ্যতামূলক এবং Form 1040 Schedule B Part III-তে "Yes" দিতে হবে! (সর্বোচ্চ জরিমানা প্রতি রিপোর্টে $10,000+ থেকে অ্যাকাউন্টের ৫০% পর্যন্ত)।',
    whyItMattersBn:
      'প্রবাসী বাংলাদেশি ও অভিবাসী ক্লায়েন্টদের দেশে থাকা যৌথ বা পারিবারিক অ্যাকাউন্ট প্রায়ই মিস হয়ে যায়—যার পেনাল্টি মূল ট্যাক্সের চেয়েও ভয়াবহ।',
    irsRef: '31 USC §5314 · FinCEN Form 114 · Schedule B Part III',
    linkedNodeId: 'comp_fbar',
  },
  {
    id: 'audit_17',
    topicBn: '১৭. "একই ছাদের নিচে আলাদা রুমে থাকি" — এটি HOH-এর জন্য "Lived Apart" নয়!',
    severity: 'Error Fixed',
    userNoteQuote:
      'বিবাহিত কিন্তু আলাদা থাকতে চাওয়া ক্লায়েন্টরা প্রায়ই বলেন: "আমরা এক বাসায় আলাদা রুমে থাকি ও খরচ আলাদা দিই, তাই HOH করে দিন।"',
    irsCorrectionBn:
      'IRC §7703(b) ও ট্যাক্স কোর্টের (যেমন Chavarria / Sydnes) রায় অনুযায়ী, স্বামী-স্ত্রী যদি বছরের শেষ ৬ মাসে একই ছাদের নিচে (same residence) বসবাস করেন—এমনকি আলাদা বেডরুমে থাকলেও বা খরচ ভাগ করে নিলেও—আইনগতভাবে তাঁরা "lived apart" হিসেবে গণ্য হন না! HOH পেতে হলে স্পাউসের ভিন্ন ঠিকানা/বাসস্থান থাকা বাধ্যতামূলক।',
    whyItMattersBn:
      'এই ভুলের কারণে Form 8867 Due Diligence ভঙ্গ হয় এবং প্রিপেয়ারারের ওপর প্রতি রিটার্নে $635+ জরিমানা আসতে পারে।',
    irsRef: 'IRC §7703(b) · Treas. Reg. §1.7703-1 · Form 8867',
    linkedNodeId: 'fs_hoh_unmarried',
  },
];

export const CRITICAL_CASES: CriticalCase[] = [
  {
    id: 'case_1',
    titleEn: 'Case 1: Separated Mother + Form 8332 Release',
    titleBn: 'কেস ১: আলাদা থাকা মা ও ফর্ম ৮৩৩২-এ সন্তান হস্তান্তর',
    difficulty: 'Critical',
    clientFactsBn: [
      'আমিনা ও তারেক আইনত বিবাহিত (কোনো ডিভোর্স ডিক্রি নেই), তবে ১৫ মে থেকে পুরো আলাদা বাসায় থাকেন (শেষ ৬ মাস একসাথে ছিলেন না)।',
      'তাঁদের ৮ বছরের সন্তান (valid SSN) সারা বছর আমিনার বাসায় থেকেছে এবং আমিনা বাড়ির ৭০% খরচ দিয়েছেন।',
      'সমঝোতা অনুযায়ী আমিনা Form 8332 সই করে তারেককে দিয়েছেন যাতে তারেক বাচ্চাটিকে ডিপেন্ডেন্ট ক্লেম করেন।',
      'আমিনার W-2 আয় $28,000; তারেকের আয় $85,000।',
    ],
    questionBn: 'প্রিপেয়ারার হিসেবে আমিনা এবং তারেকের সঠিক Filing Status ও কে কোন ক্রেডিট পাবেন তা নির্ধারণ করুন:',
    options: [
      'আমিনা: MFS (কোনো ক্রেডিট নেই) | তারেক: HOH + CTC',
      'আমিনা: HOH + EITC (Form 8332 দিলেও) | তারেক: MFS + $2,200 CTC (কোনো HOH বা EITC নয়)',
      'আমিনা: Single + CTC | তারেক: MFS + EITC',
      'দুজনেই বাধ্যতামূলক MFJ করবেন কারণ ডিভোর্স হয়নি',
    ],
    correctIndex: 1,
    connectedDomains: ['Considered Unmarried HOH', 'Form 8332 Split', 'MFS Rules', 'EITC', 'Form 8867'],
    deepExplanationBn:
      'আমিনা বছরের শেষ ৬ মাস আলাদা ছিলেন, বাড়ির >৫০% খরচ দিয়েছেন এবং সন্তান ৬ মাসের বেশি তাঁর সাথে ছিল—তাই Form 8332-এ ডিপেন্ডেন্ট ও CTC তারেককে দিলেও IRC §7703(b) অনুযায়ী আমিনা "Considered Unmarried" হিসেবে HOH ($24,150) এবং EITC পাবেন! অন্যদিকে তারেক সন্তান ছাড়া অন্য বাসায় থাকায় HOH হতে পারবেন না; তাঁকে MFS ফাইল করে Form 8332 দিয়ে শুধু $2,200 CTC ক্লেম করতে হবে।',
    formsRequired: ['Form 1040', 'Form 8332', 'Schedule EIC', 'Schedule 8812', 'Form 8867'],
    linkedNodeId: 'dep_8332',
  },
  {
    id: 'case_2',
    titleEn: 'Case 2: College Student + Scholarship + Savings Trap',
    titleBn: 'কেস ২: কলেজ ছাত্রী, স্কলারশিপ ও ব্যাংক সেভিংসের ফাঁদ',
    difficulty: 'Critical',
    clientFactsBn: [
      'রিয়া (বয়স ২১) সারা বছর ফুল-টাইম বিশ্ববিদ্যালয় ছাত্রী এবং বাবা-মায়ের বাসায় থাকে।',
      'রিয়া গ্রীষ্মের ইন্টার্নশিপে $18,000 W-2 আয় করেছে, কিন্তু পুরো $15,000 ব্যাংক সেভিংসে রেখেছে এবং নিজের পকেট থেকে মাত্র $3,000 খরচ করেছে।',
      'রিয়া $22,000 মেরিট স্কলারশিপ পেয়েছে। বাবা-মা তার থাকা-খাওয়া ও বাকি খরচে $10,000 দিয়েছেন।',
    ],
    questionBn: 'রিয়ার $18,000 আয় ও $22,000 স্কলারশিপ থাকার পরও বাবা-মা কি রিয়াকে ডিপেন্ডেন্ট ক্লেম করতে পারবেন?',
    options: [
      'না, কারণ রিয়ার আয় $5,300-এর বেশি',
      'না, কারণ স্কলারশিপ + নিজের আয় মিলিয়ে সে ৫০%-এর বেশি সাপোর্ট দিয়েছে',
      'হ্যাঁ! রিয়া Qualifying Child ($500 ODC + বাবা-মা পাবেন AOTC), কারণ QC-তে আয়ের সীমা নেই, সেভিংস সাপোর্ট নয় এবং স্কলারশিপ বাদ যায়',
      'শুধুমাত্র Qualifying Relative হিসেবে ক্লেম করা যাবে',
    ],
    correctIndex: 2,
    connectedDomains: ['Qualifying Child (Age <24)', 'Support Test', 'Scholarship Exclusion', 'ODC $500', 'AOTC Form 8863'],
    deepExplanationBn:
      '৩টি ফাঁদ একসাথে: (১) QC-র কোনো Gross Income সীমা ($5,300) নেই! (২) Full-time student-এর $22,000 স্কলারশিপ Support Test-এ বাদ যায়। (৩) ব্যাংকে জমানো $15,000 সাপোর্ট নয়; প্রকৃত খরচ $13,000 ($10k বাবা-মা + $3k রিয়া), অর্থাৎ রিয়া দিয়েছে মাত্র ২৩% (<৫০%)। তাই বাবা-মা রিয়াকে QC ক্লেম করে $500 ODC এবং Form 8863 দিয়ে সর্বোচ্চ $2,500 AOTC পাবেন!',
    formsRequired: ['Form 1040', 'Schedule 8812', 'Form 8863', 'Form 1098-T', 'Form 8867'],
    linkedNodeId: 'dep_qc_support_trap',
  },
  {
    id: 'case_3',
    titleEn: 'Case 3: California MFS + Student Loan + Itemized Lock',
    titleBn: 'কেস ৩: ক্যালিফোর্নিয়ায় MFS, স্টুডেন্ট লোন ও আইটেমাইজড লক',
    difficulty: 'Expert',
    clientFactsBn: [
      'অ্যালেক্স ($130,000 W-2) ও মায়া ($20,000 W-2) বিবাহিত এবং ক্যালিফোর্নিয়ায় (Community Property State) একসাথে বসবাস করেন।',
      'মায়ার $45,000 ফেডারেল স্টুডেন্ট লোন আছে ($2,200 সুদ দিয়েছেন); IBR কিস্তি কমাতে তাঁরা MFS করতে চান।',
      'অ্যালেক্স বাড়ির মর্টগেজ সুদ ও SALT মিলিয়ে $21,000 Itemized Deduction (Schedule A) নিতে চান।',
    ],
    questionBn: 'যদি তাঁরা MFS ফাইল করেন, তাহলে কী ঘটবে?',
    options: [
      'মায়া শুধু $20,000 আয় দেখিয়ে $16,100 Standard Deduction ও $2,200 Student Loan Interest পাবেন',
      'মায়ার আয় ৫০/৫০ হয়ে $75,000 হবে (Form 8958), স্টুডেন্ট লোন সুদ $0 হবে, এবং অ্যালেক্স Itemize করায় মায়ার Standard Deduction $0 হবে!',
      'শুধু স্টুডেন্ট লোন সুদ বাদ যাবে, বাকি সব ঠিক থাকবে',
      'মায়া HOH ফাইল করে $24,150 পাবেন',
    ],
    correctIndex: 1,
    connectedDomains: ['MFS Community Property', 'Form 8958', 'Itemized Lock', 'Student Loan Interest Ban'],
    deepExplanationBn:
      'ভয়ঙ্কর ট্রিপল ট্র্যাপ! (১) ক্যালিফোর্নিয়া Community Property State হওয়ায় MFS করলে দুজনেরই আয় ($130k+$20k)/2 = $75,000 হয়ে যাবে (Form 8958)! (২) MFS-এ Student Loan Interest ($2,200) সম্পূর্ণ নিষিদ্ধ। (৩) অ্যালেক্স Schedule A নেওয়ায় মায়াও Itemize করতে বাধ্য (Standard Deduction $0)!',
    formsRequired: ['Form 1040 (MFS)', 'Form 8958', 'Schedule A'],
    linkedNodeId: 'fs_mfs_community',
  },
  {
    id: 'case_4',
    titleEn: 'Case 4: U.S. Citizen + NRA Spouse + U.S. Citizen Child (Living Together)',
    titleBn: 'কেস ৪: ইউএস সিটিজেন স্বামী, সাথে থাকা NRA স্ত্রী ও সন্তান (HOH বনাম EITC ফাঁদ)',
    difficulty: 'Critical',
    clientFactsBn: [
      'তানভীর একজন U.S. Citizen (আয় $34,000 W-2)। তাঁর স্ত্রী নুসরাত Nonresident Alien (SSN বা Green Card নেই, আয় $0) এবং বছরের ৮ মাস আমেরিকায় তানভীরের সাথেই থেকেছেন (তাঁরা আলাদা হননি)।',
      'তাঁদের ৫ বছর বয়সী U.S. Citizen সন্তান (valid SSN) সারা বছর তানভীরের সাথে থাকে এবং তানভীর বাড়ির ১০০% খরচ দেন।',
    ],
    questionBn: 'তানভীরের সঠিক Filing Status এবং CTC ও EITC সম্পর্কে কোনটি সত্য? (টপ প্রিপেয়ারাররা এখানেই ভুল করেন!)',
    options: [
      'তানভীর HOH ($24,150), $2,200 CTC এবং EITC সবই পাবেন',
      'তানভীর HOH ($24,150) এবং $2,200 CTC পাবেন (§2(b)(2)(C)), কিন্তু স্ত্রীর সাথে একসাথে বসবাস করায় EITC (§32(d)) পাবেন না!',
      'স্ত্রী সাথে থাকায় তানভীর HOH পাবেন না—বাধ্যতামূলক MFS করতে হবে',
      'স্ত্রীর জন্য W-7 দিয়ে MFJ করলে তিনি EITC পাবেন',
    ],
    correctIndex: 1,
    connectedDomains: ['NRA Spouse', 'HOH §2(b)(2)(C)', 'EITC §32(d) Denial', 'CTC $2,200'],
    deepExplanationBn:
      'সবচেয়ে সূক্ষ্ম প্রো-লেভেল নিয়ম! IRC §2(b)(2)(C) অনুযায়ী স্ত্রী NRA হলে স্বামী একসাথে থাকলেও সন্তান থাকার কারণে HOH ($24,150) ও $2,200 CTC পাবেন। কিন্তু EITC-এর নিয়ম (IRC §32(d)) আলাদা—NRA স্পাউস থাকা মানে EITC-র আলাদা থাকার শর্ত মওকুফ হয় না! স্ত্রীর সাথে শেষ ৬ মাস একসাথে থাকলে HOH পেলেও EITC = $0! (আবার MFJ via §6013(g) করলেও স্ত্রীর SSN না থাকায় EITC = $0 হবে)।',
    formsRequired: ['Form 1040 (HOH)', 'Schedule 8812 (CTC)', 'Form 8867 (Do NOT claim EITC)'],
    linkedNodeId: 'comp_nra',
  },
  {
    id: 'case_5',
    titleEn: 'Case 5: Unrelated Live-in Partner vs Mother in Nursing Home',
    titleBn: 'কেস ৫: বাসায় থাকা গার্লফ্রেন্ড বনাম নার্সিং হোমে থাকা মা',
    difficulty: 'Advanced',
    clientFactsBn: [
      'ডেভিড অবিবাহিত ($85,000 আয়)। তাঁর গার্লফ্রেন্ড এলেনা ১ জানুয়ারি থেকে ৩১ ডিসেম্বর পুরো বছর ডেভিডের বাসায় ছিলেন (আয় $2,000, ডেভিড ১০০% খরচ দেন)।',
      'একই সাথে ডেভিডের মা (আয়: $14,000 সম্পূর্ণ tax-exempt Social Security + $1,500 ব্যাংক সুদ) পাশের শহরে একটি Assisted Living / Nursing Home-এ থাকেন। ডেভিড মায়ের মোট খরচের ৭০% বহন করেন (মা SS থেকে ৩০% দেন)।',
    ],
    questionBn: 'ডেভিড কাকে ডিপেন্ডেন্ট পাবেন এবং তাঁর সঠিক Filing Status কী হবে?',
    options: [
      'এলেনা ও মা দুজনই QR ($500 × 2 = $1,000 ODC) এবং মায়ের কারণে ডেভিড HOH ($24,150) পাবেন!',
      'শুধু এলেনা QR এবং ডেভিড HOH পাবেন',
      'শুধু মা QR, কিন্তু মা আলাদা থাকায় ডেভিড Single থাকবেন',
      'মায়ের Social Security $14,000 থাকায় মা Gross Income Test ফেল করবেন',
    ],
    correctIndex: 0,
    connectedDomains: ['Qualifying Relative', 'Tax-Exempt SS Gross Income', 'Parent HOH Special Rule', 'Unrelated Household Member'],
    deepExplanationBn:
      '(১) এলেনা পুরো বছর বাসায় থাকায় ও আয় <$5,300 হওয়ায় QR ($500 ODC), কিন্তু অ-আত্মীয় হওয়ায় HOH দেবেন না। (২) মায়ের $14,000 SS সম্পূর্ণ Tax-exempt—তাই Gross Income Test-এ মায়ের আয় মাত্র $1,500 (<$5,300), পাস! এবং Parent Special Rule অনুযায়ী মা আলাদা নার্সিং হোমে থাকলেও ডেভিড মায়ের খরচের >৫০% দেওয়ায় ডেভিড HOH ($24,150) + মোট $1,000 ODC পাবেন!',
    formsRequired: ['Form 1040 (HOH)', 'Schedule 8812 ($1,000 ODC)', 'Form 8867', 'Nursing Home Invoices'],
    linkedNodeId: 'dep_qr_parent',
  },
  {
    id: 'case_6',
    titleEn: 'Case 6: Widower Who Remarried in December',
    titleBn: 'কেস ৬: বছর শুরুতে স্ত্রীবিয়োগ ও ডিসেম্বরে পুনর্বিবাহ',
    difficulty: 'Advanced',
    clientFactsBn: [
      'রবার্টের প্রথম স্ত্রী ২০২৬ সালের ফেব্রুয়ারিতে মারা যান। তাঁদের ৯ বছরের সন্তান পুরো বছর রবার্টের সাথে থাকে।',
      'রবার্ট ২০২৬ সালের ২০ ডিসেম্বর পুনরায় বিয়ে করেন এবং নতুন স্ত্রীর সাথে থাকেন।',
    ],
    questionBn: '২০২৬ ট্যাক্স ইয়ারের জন্য রবার্টের সঠিক ফাইলিং ব্যবস্থা কী হবে?',
    options: [
      'মৃত স্ত্রীর সাথে MFJ এবং নতুন স্ত্রীর সাথে আলাদা রিটার্ন',
      'নতুন স্ত্রীর সাথে MFJ (বা MFS), আর মৃত স্ত্রীর চূড়ান্ত রিটার্ন অবশ্যই MFS!',
      'QSS কারণ প্রথম স্ত্রী ২০২৬-এ মারা গেছেন এবং ৯ বছরের সন্তান আছে',
      'HOH কারণ সন্তান তাঁর সাথে থাকে',
    ],
    correctIndex: 1,
    connectedDomains: ['Year of Death MFJ', 'Dec 31 Marital Rule', 'QSS Remarriage Disqualification'],
    deepExplanationBn:
      'যেহেতু রবার্ট ২০২৬-এর ৩১ ডিসেম্বরের আগে পুনরায় বিয়ে করেছেন, তাই তিনি মৃত স্ত্রীর সাথে আর MFJ করতে পারবেন না এবং QSS-ও পাবেন না! ২০২৬-এ তিনি নতুন স্ত্রীর সাথে MFJ (বা MFS) করবেন এবং মৃত স্ত্রীর জানু–ফেব্রুয়ারি আয়ের জন্য চূড়ান্ত রিটার্ন MFS হিসেবে ফাইল করা হবে।',
    formsRequired: ['Form 1040 (MFJ with New Spouse)', 'Final Form 1040 (MFS for Deceased Spouse)', 'Form 1310'],
    linkedNodeId: 'fs_mfj_death_year',
  },
  {
    id: 'case_7',
    titleEn: 'Case 7: Three Brothers Supporting Mother in Bangladesh vs Mexico',
    titleBn: 'কেস ৭: তিন ভাই ও মায়ের সাপোর্ট (বাংলাদেশ বনাম মেক্সিকো + Form 2120)',
    difficulty: 'Critical',
    clientFactsBn: [
      'তিন ভাই (U.S. Citizen) মিলে মায়ের বার্ষিক $20,000 খরচের ৪০% ($8k), ৩৫% ($7k) ও ২৫% ($5k) বহন করেন। মায়ের কোনো আয় নেই।',
      'দৃশ্যপট A: মা বাংলাদেশে স্থায়ীভাবে বসবাস করেন (U.S. Citizen/Resident নন)।',
      'দৃশ্যপট B: মা মেক্সিকোতে বসবাস করেন (Mexican resident, ITIN আছে)।',
    ],
    questionBn: 'দৃশ্যপট A এবং দৃশ্যপট B-তে কী সিদ্ধান্ত হবে?',
    options: [
      'উভয় ক্ষেত্রেই বড় ভাই Form 2120 দিয়ে মাকে ডিপেন্ডেন্ট ও HOH পাবেন',
      'দৃশ্যপট A (বাংলাদেশ): কেউ ডিপেন্ডেন্ট পাবেন না! দৃশ্যপট B (মেক্সিকো): বড় ভাই Form 2120 দিয়ে মাকে QR ($500 ODC) পাবেন, কিন্তু একা >৫০% না দেওয়ায় HOH পাবেন না',
      'দৃশ্যপট A-তে শুধু $500 ODC পাওয়া যাবে',
      'তিন ভাই ভাগ করে $166 করে ক্রেডিট পাবেন',
    ],
    correctIndex: 1,
    connectedDomains: ['Citizen/Resident Test', 'Multiple Support Form 2120', 'ODC $500', 'HOH >50% Rule'],
    deepExplanationBn:
      '(A) General Citizen/Resident Test অনুযায়ী শুধু U.S., Canada বা Mexico-র রেসিডেন্টরা ডিপেন্ডেন্ট হতে পারেন—তাই বাংলাদেশে থাকা নন-সিটিজেন মাকে কেউ ক্লেম করতে পারবেন না! (B) মেক্সিকোতে থাকলে Form 2120 দিয়ে ৪০% দেওয়া ভাই অন্য দুই ভাইয়ের লিখিত সম্মতিতে মাকে QR ($500 ODC) ক্লেম করতে পারবেন—কিন্তু একা >৫০% খরচ না দেওয়ায় HOH পাবেন না!',
    formsRequired: ['Form 2120', 'ITIN (for Mexico Resident Mother)', 'Schedule 8812'],
    linkedNodeId: 'dep_2120',
  },
  {
    id: 'case_8',
    titleEn: 'Case 8: Freelancer (Sched C) + Investment + SS MFS Disaster',
    titleBn: 'কেস ৮: ফ্রিল্যান্সার, ইনভেস্টমেন্ট ও সোশ্যাল সিকিউরিটি নিয়ে MFS বিপর্যয়',
    difficulty: 'Expert',
    clientFactsBn: [
      'করিম (বয়স ৬৬) একজন কনসালট্যান্ট (Schedule C নিট লাভ $120,000), $22,000 Social Security পান ও স্টক থেকে $30,000 Long-Term Capital Gain হয়েছে।',
      'স্ত্রী (বয়স ৬৪) $30,000 পেনশন পান। তাঁরা একসাথে থাকেন।',
      'করিম বলেন: "আমার ব্যবসা আলাদা, আমরা MFS ফাইল করতে চাই।"',
    ],
    questionBn: 'MFS ফাইল করলে করিমের ওপর কোন কোন অপ্রত্যাশিত ট্যাক্স আঘাত আসবে?',
    options: [
      'শুধু Standard Deduction $16,100 হবে, আর কোনো সমস্যা নেই',
      'SS $0 বেস থেকে ৮৫% ট্যাক্সেবল, MAGI >$125k হওয়ায় ৩.৮% NIIT (Form 8960), এবং SSTB QBI সীমা সংকোচনে অনেক বেশি ট্যাক্স!',
      'Schedule SE ট্যাক্স মওকুফ হয়ে যাবে',
      'Capital Gain ০% রেটে ট্যাক্স হবে',
    ],
    correctIndex: 1,
    connectedDomains: ['Schedule C & QBI', 'Social Security $0 MFS Base', 'NIIT Form 8960 $125k', 'MFJ vs MFS Comparison'],
    deepExplanationBn:
      'MFS করলে ও একসাথে থাকলে: (১) করিমের $22,000 Social Security-র $0 বেস থেকেই ৮৫% ($18,700) ট্যাক্সেবল হবে; (২) MAGI ~$160,000+ হওয়ায় MFS-এর $125,000 NIIT সীমা পার হয়ে ৩.৮% অতিরিক্ত ট্যাক্স (Form 8960) আসবে (অথচ MFJ করলে <$250k হওয়ায় NIIT = $0 হতো!); (৩) পাশাপাশি করিমের Capital Gain ও QBI সীমাও সংকুচিত হবে!',
    formsRequired: ['Form 1040', 'Schedule C & SE', 'Schedule D', 'Form 8960 (NIIT)', 'Form 8995 (QBI)'],
    linkedNodeId: 'inc_niit',
  },
  {
    id: 'case_9',
    titleEn: 'Case 9: MFS Separated 8 Months vs 12 Months — Rental $25k Loss & SS Trap',
    titleBn: 'কেস ৯: MFS-এ ৮ মাস আলাদা থাকা বনাম ১২ মাস: রেন্টাল লস ($25k) ও সোশ্যাল সিকিউরিটি ফাঁদ',
    difficulty: 'Expert',
    clientFactsBn: [
      'জাহিদ ও তার স্ত্রী ১ জানুয়ারি থেকে ৩১ মার্চ একসাথে ছিলেন, এরপর ১ এপ্রিল আলাদা বাসায় চলে যান (বাকি ৯ মাস আলাদা ছিলেন, কোনো সন্তান নেই)।',
      'জাহিদের W-2 আয় $75,000, $15,000 Social Security পান এবং একটি ভাড়া বাড়ি (Schedule E) থেকে $18,000 নিট রেন্টাল লস হয়েছে।',
      'জাহিদ MFS ফাইল করছেন।',
    ],
    questionBn: '৯ মাস আলাদা থাকা সত্ত্বেও MFS রিটার্নে জাহিদের রেন্টাল লস ($18,000) এবং Social Security-তে কী ঘটবে?',
    options: [
      '৬ মাসের বেশি আলাদা থাকায় তিনি পুরো $18,000 রেন্টাল লস ও $25,000 SS বেস পাবেন',
      'দুটোরই সীমা অর্ধেক ($9,000 রেন্টাল লস ও $12,500 SS বেস) হবে',
      '১ জানুয়ারি–৩১ মার্চ একসাথে থাকায় ("lived together AT ANY TIME") রেন্টাল লস ছাড় $0 হবে (Form 8582-এ আটকাবে) এবং Social Security বেস $0 হবে!',
      'রেন্টাল লস পাবেন, কিন্তু SS পাবেন না',
    ],
    correctIndex: 2,
    connectedDomains: ['MFS Any-Time Rule', 'Rental $25k Passive Loss', 'Form 8582', 'Social Security $0 Base'],
    deepExplanationBn:
      'এখানেই অভিজ্ঞ প্রিপেয়ারাররা ধরা খান! HOH/EITC-তে "শেষ ৬ মাস আলাদা" যথেষ্ট হলেও—IRC §469(i)(5) (Rental $25k allowance), IRC §86(c)(1)(C) (Social Security $0 base) এবং IRA ($0–$10k phaseout)-এর জন্য শর্ত হলো: "Did NOT live together AT ANY TIME during the tax year"! অর্থাৎ বছরের প্রথম ১ দিনও একসাথে থাকলে MFS-এ রেন্টাল লস $0 এবং SS বেস $0 হয়ে যায়!',
    formsRequired: ['Form 1040 (MFS)', 'Schedule E', 'Form 8582', 'SSA-1099 Worksheet'],
    linkedNodeId: 'inc_rental',
  },
  {
    id: 'case_10',
    titleEn: 'Case 10: Backdoor Roth IRA Pro-Rata Trap (Form 8606)',
    titleBn: 'কেস ১০: ব্যাকডোর রথ (Backdoor Roth) ও ৩১ ডিসেম্বরের Pro-Rata ফাঁদ',
    difficulty: 'Expert',
    clientFactsBn: [
      'ডা. নাবিলা (Single, আয় $260,000) সরাসরি Roth IRA-তে টাকা রাখতে পারেন না।',
      'জানুয়ারিতে তিনি Traditional IRA-তে $7,000 Nondeductible জমা দিয়ে পরের সপ্তাহেই পুরো $7,000 Roth IRA-তে Convert করেন (Backdoor Roth)।',
      'তবে নাবিলার আগে থেকেই একটি পুরনো SEP IRA অ্যাকাউন্টে $93,000 প্রি-ট্যাক্স ব্যালেন্স ছিল যা ৩১ ডিসেম্বর পর্যন্ত সেখানেই ছিল।',
    ],
    questionBn: 'নাবিলার $7,000 Roth Conversion-এর ওপর কী ট্যাক্স আসবে?',
    options: [
      'ট্যাক্স $0, কারণ এটি Nondeductible Traditional IRA থেকে কনভার্ট করা হয়েছে',
      'Pro-Rata Rule (Form 8606): মোট IRA ব্যালেন্স $100,000-এর ৯৩% প্রি-ট্যাক্স হওয়ায়, কনভার্ট করা $7,000-এর ৯৩% ($6,510)-এর ওপর ইনকাম ট্যাক্স আসবে!',
      'SEP IRA আলাদা অ্যাকাউন্ট হওয়ায় কোনো প্রভাব পড়বে না',
      'পুরো $93,000-এর ওপর ট্যাক্স দিতে হবে',
    ],
    correctIndex: 1,
    connectedDomains: ['Backdoor Roth IRA', 'Form 8606 Pro-Rata Rule', 'SEP/SIMPLE Aggregation', 'Dec 31 Rule'],
    deepExplanationBn:
      'IRS-এর IRA Aggregation Rule অনুযায়ী ৩১ ডিসেম্বরে আপনার সব Traditional, SEP এবং SIMPLE IRA (যেকোনো ব্রোকারেজেই থাকুক) একসাথে যোগ করা হয়! এখানে মোট $100,000 ($93k SEP + $7k Trad)-এর মধ্যে মাত্র ৭% পোস্ট-ট্যাক্স। তাই $7,000 কনভার্সনের মাত্র ৭% ($490) ট্যাক্স-ফ্রি হবে, আর বাকি $6,510-এ ট্যাক্স আসবে (Form 8606)! সমাধান ছিল বছর শেষের আগেই SEP IRA-কে কর্মক্ষেত্রের 401(k)-তে রোলওভার করা।',
    formsRequired: ['Form 8606', 'Form 1099-R', 'Form 5498'],
    linkedNodeId: 'inc_retirement_ss',
  },
  {
    id: 'case_11',
    titleEn: 'Case 11: Spousal IRA Wash Sale — Permanent Loss Destruction',
    titleBn: 'কেস ১১: স্বামী বিক্রি করলেন লসে, স্ত্রী কিনলেন Roth IRA-তে — চিরস্থায়ী লস ধ্বংস!',
    difficulty: 'Critical',
    clientFactsBn: [
      'হাসান (MFJ) ১০ ডিসেম্বর তাঁর নিজের ট্যাক্সেবল ব্রোকারেজ অ্যাকাউন্টে Tesla স্টক $8,000 লসে বিক্রি করেন (Tax-loss harvesting)।',
      'সেই সপ্তাহেই তাঁর স্ত্রী নিজের Roth IRA অ্যাকাউন্টে Tesla স্টক কিনে রাখেন।',
    ],
    questionBn: 'Schedule D-তে হাসানের $8,000 লসের কী অবস্থা হবে?',
    options: [
      'স্ত্রী আলাদা ব্যক্তি ও Roth IRA হওয়ায় হাসান পুরো $8,000 লস পাবেন',
      'Wash Sale হবে, কিন্তু পরবর্তীতে স্ত্রীর Roth IRA-তে $8,000 কস্ট বেসিস যোগ হয়ে যাবে',
      'Rev. Rul. 2008-5 অনুযায়ী এটি Wash Sale এবং যেহেতু Roth IRA-তে কেনা হয়েছে, তাই $8,000 লস চিরতরে ধ্বংস হয়ে যাবে (কোথাও বেসিস হিসেবেও যোগ হবে না)!',
      'লস শুধু পরের বছর ক্যারিওভার হবে',
    ],
    correctIndex: 2,
    connectedDomains: ['Wash Sale 30-Day Rule', 'Rev. Rul. 2008-5', 'Schedule D / Form 8949', 'Spousal Aggregation'],
    deepExplanationBn:
      'ইনভেস্টমেন্ট ট্যাক্সের সবচেয়ে বিপজ্জনক ফাঁদ! Wash Sale নিয়ম করদাতার স্পাউস এবং IRA/Roth IRA অ্যাকাউন্টের ওপরও প্রযোজ্য। আর Rev. Rul. 2008-5 অনুযায়ী ট্যাক্সেবল অ্যাকাউন্টে লসে বিক্রি করে ৩০ দিনের মধ্যে (আগে বা পরে) স্পাউসের বা নিজের IRA-তে কিনলে লসটি শুধু স্থগিত নয়—চিরতরে বাতিল হয়ে যায়!',
    formsRequired: ['Form 8949 (Adjust Code W)', 'Schedule D'],
    linkedNodeId: 'inc_cap_gains',
  },
  {
    id: 'case_12',
    titleEn: 'Case 12: Form 4868 Extension, MFJ→MFS Switch & $75k MFS Safe Harbor',
    titleBn: 'কেস ১২: এক্সটেনশন (4868), ১৫ এপ্রিলের পর MFJ→MFS লক ও $75k সেফ হারবার',
    difficulty: 'Advanced',
    clientFactsBn: [
      'ফয়সাল ও তানিয়া ১০ এপ্রিল নিজেরাই MFJ রিটার্ন ফাইল করে ফেলেন এবং $4,000 ট্যাক্স দেন।',
      'জুলাই মাসে তাঁদের মধ্যে সেপারেশন হয় এবং তাঁরা প্রিপেয়ারারের কাছে এসে বলেন: "আমাদের এপ্রিলের MFJ রিটার্নটি Form 1040-X দিয়ে সংশোধন করে দুটি MFS রিটার্ন করে দিন। এছাড়া আমাদের ক্লায়েন্ট বন্ধুর গত বছরের MFS AGI ছিল $95,000, তিনি ১০০% ট্যাক্স দিয়েছেন।"',
    ],
    questionBn: 'উভয় বিষয়ে প্রিপেয়ারার হিসেবে আপনার সঠিক আইনগত উত্তর কী হবে?',
    options: [
      'Form 1040-X দিয়ে ৩ বছরের মধ্যে MFJ থেকে MFS করা যায়; এবং ১০০% দিলেই জরিমানা মাফ',
      '১৫ এপ্রিল (ডিউ ডেট) পার হয়ে যাওয়ায় MFJ থেকে আর MFS-এ সংশোধন করা যাবে না (শুধু MFS→MFJ করা যায়!); আর MFS-এ AGI >$75,000 হলেই ১১০% Safe Harbor লাগে!',
      'Form 4868 এখন ফাইল করে MFJ থেকে MFS করা যাবে',
      'MFS-এ ১১০% Safe Harbor-এর সীমা $150,000',
    ],
    correctIndex: 1,
    connectedDomains: ['Form 1040-X One-Way Rule', 'Treas. Reg. §1.6013-1', 'Form 2210 $75k MFS Safe Harbor'],
    deepExplanationBn:
      'দুটোই প্রো-লেভেল কমপ্লায়েন্স রুল: (১) Treas. Reg. §1.6013-1 অনুযায়ী রিটার্নের ডিউ ডেট (১৫ এপ্রিল) পার হওয়ার পর আর MFJ রিটার্ন ভেঙে MFS-এ সংশোধন করা যায় না! (কিন্তু MFS থেকে MFJ-তে ৩ বছরের মধ্যে যাওয়া যায়)। (২) Estimated Tax-এর ১১০% Safe Harbor সীমা MFJ/Single-এ $150,000 AGI হলেও MFS-এ তা অর্ধেক হয়ে মাত্র $75,000 AGI!',
    formsRequired: ['Form 1040-X', 'Form 2210'],
    linkedNodeId: 'pay_extension_amend',
  },
  {
    id: 'case_13',
    titleEn: 'Case 13: Child Care Credit (Form 2441) Under-13 + Paying Relative Trap',
    titleBn: 'কেস ১৩: চাইল্ড কেয়ার ক্রেডিট (Form 2441) — বয়স <১৩ ও আত্মীয়কে বেতন দেওয়ার নিয়ম',
    difficulty: 'Advanced',
    clientFactsBn: [
      'এক দম্পতি (MFJ, দুজনেরই W-2 আয় $60k করে) কাজে যান। তাঁদের দুই সন্তান: বড় ছেলের বয়স ১৪ এবং ছোট মেয়ের বয়স ৬।',
      'গ্রীষ্মকালে ৬ বছরের মেয়েকে দেখার জন্য তাঁরা বাচ্চাটির দাদিকে (যিনি দম্পতির ডিপেন্ডেন্ট নন, দাদি আয় দেখান) $2,400 দেন, এবং ১৪ বছরের ছেলেকে সামার ওভারনাইট ক্যাম্পে $2,000 দেন। (বড় ছেলে ১৭ বছরের হলে কি হতো তাও ভাবুন)।',
    ],
    questionBn: 'Form 2441 (Child & Dependent Care Credit)-এ কত টাকা খরচ যোগ্য হবে?',
    options: [
      'দুই সন্তানের জন্য $4,400 ($2,400 + $2,000)',
      'শুধু ৬ বছরের মেয়ের জন্য দাদিকে দেওয়া $2,400 যোগ্য! (১৪ বছরের ছেলে >=১৩ হওয়ায় বাদ, আর Overnight Camp বাদ)',
      'দাদি আত্মীয় হওয়ায় $0 যোগ্য',
      'শুধু Overnight Camp-এর $2,000 যোগ্য',
    ],
    correctIndex: 1,
    connectedDomains: ['Form 2441 Age <13 Rule', 'Qualifying Care Provider', 'Overnight vs Day Camp'],
    deepExplanationBn:
      'Form 2441-এর ৩টি ক্রিটিক্যাল নিয়ম: (১) শিশুকে অবশ্যই ১৩ বছরের কম (<13) হতে হবে (CTC-র <17-এর সাথে গুলিয়ে ফেলবেন না!)—তাই ১৪ বছরের ছেলে বাদ। (২) Overnight Camp কখনোই যোগ্য নয় (শুধু Day Camp যোগ্য)। (৩) আপনি আপনার দাদি/নানিকে টাকা দিয়ে Form 2441 ক্রেডিট নিতে পারবেন—শর্ত হলো তিনি আপনার ডিপেন্ডেন্ট হতে পারবেন না (আর আপনার নিজের স্পাউস বা ১৯ বছরের কম সন্তানকেও টাকা দিয়ে ক্রেডিট মেলে না)!',
    formsRequired: ['Form 2441', 'Form W-10 (Grandmother SSN)'],
    linkedNodeId: 'dc_credits_care',
  },
  {
    id: 'case_14',
    titleEn: 'Case 14: Kiddie Tax (Form 8615) + Dependent Standard Deduction Trap',
    titleBn: 'কেস ১৪: ছাত্রের স্টক লাভ, ডিপেন্ডেন্ট স্ট্যান্ডার্ড ডিডাকশন ও Kiddie Tax (Form 8615)',
    difficulty: 'Critical',
    clientFactsBn: [
      '১৯ বছরের কলেজ ছাত্র সাদমান (বাবা-মায়ের ডিপেন্ডেন্ট, বাবা-মায়ের ট্যাক্স ব্র্যাকেট ২৪%) গ্রীষ্মে W-2 থেকে $0 আয় করেছে, কিন্তু ক্রিপ্টো/স্টক ট্রেডিং করে $7,700 Short-Term Capital Gain করেছে।',
    ],
    questionBn: 'সাদমানের নিজের Form 1040-এ তার Standard Deduction কত হবে এবং $7,700 লাভে কীভাবে ট্যাক্স হিসাব হবে?',
    options: [
      'সাদমান $16,100 Standard Deduction পাবে, তাই ট্যাক্স $0!',
      'ডিপেন্ডেন্ট হওয়ায় Standard Deduction মাত্র $1,350 (২০২৬); প্রথম ~$2,700 পর্যন্ত কম রেটে এবং বাকি ~$5,000 বাবার ২৪% ট্যাক্স রেটে Kiddie Tax (Form 8615) বসবে!',
      'সাদমানের পুরো $7,700 বাবা-মায়ের রিটার্নে যোগ করে দিতে হবে',
      'ক্রিপ্টো লাভে Kiddie Tax প্রযোজ্য হয় না',
    ],
    correctIndex: 1,
    connectedDomains: ['Dependent Std Deduction ($1,350)', 'Kiddie Tax Form 8615', 'Unearned Income >$2,700'],
    deepExplanationBn:
      'অসংখ্য প্রিপেয়ারার এখানে দুটি মারাত্মক ভুল করেন: (১) অন্য কারো ডিপেন্ডেন্ট হলে এবং Earned Income না থাকলে Standard Deduction $16,100 হয় না—মাত্র $1,350 হয়! (২) ছাত্র <২৪ ফুল-টাইম স্টুডেন্ট হওয়ায় ও Earned Income নিজের সাপোর্টের >৫০% না হওয়ায় তার $2,700-এর অতিরিক্ত Unearned Gain-এ ($7,700 − $2,700 = $5,000) বাবার ২৪% মার্জিনাল রেটে Form 8615 (Kiddie Tax) বসবে!',
    formsRequired: ['Child Form 1040 (Dependent box checked)', 'Form 8949 / Schedule D', 'Form 8615'],
    linkedNodeId: 'dep_kiddie_tax',
  },
  {
    id: 'case_15',
    titleEn: 'Case 15: Age 35 Worker with 18 Years of Service — 401(k) Withdrawal & Loan Trap',
    titleBn: 'কেস ১৫: ৩৫ বছর বয়সে ১৮ বছর চাকরি — 401(k) ভেস্টিং, লোন ও ১০% পেনাল্টি ফাঁদ',
    difficulty: 'Critical',
    clientFactsBn: [
      'তানিমের বয়স ৩৫ বছর; তিনি ১৭ বছর বয়স থেকে একই প্রতিষ্ঠানে টানা ১৮ বছর চাকরি করেছেন (বয়স ২১ থেকেই 401(k)-তে অংশ নেন এবং তাঁর ব্যালেন্স $150,000, যাতে $20,000 বকেয়া 401(k) লোন আছে)।',
      'নতুন কোম্পানিতে যাওয়ার সময় তিনি চাকরি ছেড়ে দেন, $20,000 লোন শোধ করেননি এবং প্রথম বাড়ি কেনার জন্য 401(k) থেকে অতিরিক্ত $10,000 নগদ তুলে নেন (বাকি $120,000 Direct Rollover করেন)।',
    ],
    questionBn: '১৮ বছর চাকরি করার কারণে তানিমের 401(k)-এর ওপর কোনটি সঠিক?',
    options: [
      '১৮ বছর চাকরি করায় তিনি পেনাল্টি ছাড়াই পুরো $30,000 ($20k লোন + $10k প্রথম বাড়ি) তুলতে পারবেন',
      '১৮ বছরে এমপ্লয়ার ম্যাচ ১০০% Vested হয়েছে ঠিকই, কিন্তু বয়স <৫৯.৫ (এবং চাকরি ছাড়ার সময় <৫৫) হওয়ায় $20k অনিষ্পত্তিকৃত লোন (Code M) ও $10k প্রথম বাড়ির টাকা—উভয়ের ওপরই Income Tax + ১০% Early Penalty (Form 5329) বসবে!',
      'প্রথম বাড়ি কেনার $10,000 ব্যতিক্রম 401(k)-তে প্রযোজ্য, তাই শুধু $20k লোনে পেনাল্টি আসবে',
      'Direct Rollover করা $120,000-এর ওপরও ২০% ট্যাক্স কাটা হবে',
    ],
    correctIndex: 1,
    connectedDomains: ['401(k) 100% Vesting', 'Age <59½ 10% Penalty (Form 5329)', 'Rule of 55', '401(k) Loan Code M', 'IRA vs 401(k) First-Home'],
    deepExplanationBn:
      'অসংখ্য প্রিপেয়ারার ও ক্লায়েন্ট দুটি জিনিস গুলিয়ে ফেলেন: (১) ১৮ বছরের চাকরিতে আপনি ১০০% Vested হন, কিন্তু পেনাল্টি-মুক্ত উত্তোলন নির্ভর করে বয়সের ওপর (৫৯.৫ বছর অথবা ৫৫ বছর বয়সে চাকরি ছাড়া—Rule of 55)—চাকরির মেয়াদের ওপর নয়! (২) প্রথম বাড়ি কেনার জন্য $10,000 পেনাল্টি-মুক্ত ছাড় শুধু IRA-তে আছে, 401(k)-তে নেই! (সমাধান ছিল পুরো ব্যালেন্স IRA-তে Direct Rollover করে তারপর IRA থেকে $10k নেওয়া)। (৩) চাকরি ছাড়ার পর রিটার্নের ডিউ ডেটের আগে লোন শোধ না করলে $20,000 Deemed Distribution (Code M) হয়ে ট্যাক্স + ১০% জরিমানা বসে।',
    formsRequired: ['Form 1099-R (Codes 1, G, M)', 'Form 5329', 'Form 1040 Line 5a/5b'],
    linkedNodeId: 'inc_401k_rules',
  },
  {
    id: 'case_16',
    titleEn: 'Case 16 (Common Silly Trap): Income Under $600 Without a 1099 Form',
    titleBn: 'কেস ১৬ (কমন ভুল): "আমি তো $600-এর নিচে আয় করেছি, 1099 পাইনি—তাই দেখাব না!"',
    difficulty: 'Common Trap',
    clientFactsBn: [
      'সাকিব ফুল-টাইম W-2 চাকরির ($52,000) পাশাপাশি ছুটির দিনে $450 DoorDash ডেলিভারি করেছেন এবং এক বন্ধুর ওয়েবসাইট বানিয়ে Zelle-তে $1,200 পেয়েছেন।',
      'DoorDash ($450 < $600) এবং বন্ধু কেউই তাঁকে 1099-NEC বা 1099-K দেয়নি। সাকিব বলেন: "1099 না থাকলে তো দেখাতে হয় না, তাই শুধু W-2 দিন!"',
    ],
    questionBn: '1099 ফর্ম না পেলে এই $1,650 ($450 + $1,200) আয়ের ক্ষেত্রে সঠিক নিয়ম কী?',
    options: [
      'যেহেতু কোনো 1099 ইস্যু হয়নি, তাই $1,650 সম্পূর্ণ ট্যাক্স-ফ্রি',
      'শুধু Zelle-র $1,200 দেখাতে হবে, DoorDash-এর $450 দেখাতে হবে না কারণ তা $600-এর কম',
      'পুরো $1,650-ই Schedule C-তে Gross Income হিসেবে দেখাতে হবে এবং নিট লাভ >=$400 হওয়ায় Schedule SE (15.3%) ট্যাক্সও বসবে!',
      'এটি Form 1040-এ Gift হিসেবে দেখানো যাবে',
    ],
    correctIndex: 2,
    connectedDomains: ['Schedule C', '1099 Threshold Myth', 'Self-Employment Tax ($400 Threshold)'],
    deepExplanationBn:
      'খুবই কমন ও সাধারণ ভুল! 1099 ইস্যু করার সীমা ($600 বা $2,000/$5,000) কেবল পেয়ার কোম্পানির রিপোর্টিং নিয়ম—করদাতার ট্যাক্স মাফের সীমা নয়! IRS-এর নিয়মে সব আয় ১ম ডলার থেকেই রিপোর্টযোগ্য, এবং সব স্বাধীন কাজের নিট আয় মিলে $400 বা বেশি হলেই ১৫.৩% Self-Employment Tax (Schedule SE) দিতে হয় (তবে ডেলিভারির মাইল/খরচ Schedule C-তে বাদ দেওয়া যাবে)।',
    formsRequired: ['Form 1040', 'Schedule C', 'Schedule SE'],
    linkedNodeId: 'inc_sched_c',
  },
  {
    id: 'case_17',
    titleEn: 'Case 17 (Common Silly Trap): Two W-2 Jobs & Excess Social Security Tax Withheld',
    titleBn: 'কেস ১৭ (কমন ভুল): বছরে দুটি W-2 জব ও অতিরিক্ত কাটা Social Security ট্যাক্স ফেরত না নেওয়া',
    difficulty: 'Common Trap',
    clientFactsBn: [
      'জুন মাসে কোম্পানি বদল করায় আরিফের ২০২৬ সালে দুটি W-2 এসেছে: Job A-তে Box 1 = $120,000 (Box 4 SS Tax কাটা হয়েছে $7,440) এবং Job B-তে Box 1 = $100,000 (Box 4 SS Tax কাটা হয়েছে $6,200)।',
      'আরিফের ২০২৬ মোট W-2 আয় $220,000, এবং ২০২৬-এর Social Security Wage Base হলো $184,500 (সর্বোচ্চ বার্ষিক SS ট্যাক্স $11,439)।',
    ],
    questionBn: 'দুটি কোম্পানি মিলে অতিরিক্ত কাটা $2,201 ($13,640 − $11,439) Social Security ট্যাক্স কীভাবে ফেরত পাওয়া যাবে?',
    options: [
      'Job B কোম্পানিকে বলে W-2 সংশোধন (W-2c) করাতে হবে—ট্যাক্স রিটার্নে কিছু করার নেই',
      'Form 1040-এর Schedule 3, Line 11-এ $2,201 "Excess Social Security tax withheld" হিসেবে সরাসরি ক্রেডিট/রিফান্ড নিতে হবে!',
      'স্পাউসের W-2 আয়ের সাথে যোগ করে কম দেখাতে হবে',
      'অতিরিক্ত SS ট্যাক্স আর কখনো ফেরত পাওয়া যায় না',
    ],
    correctIndex: 1,
    connectedDomains: ['W-2 Box 4', '2026 SS Wage Base ($184,500)', 'Schedule 3 Line 11 Credit'],
    deepExplanationBn:
      'অনেক প্রিপেয়ারারই শুধু W-2 Box 1 ও Box 2 (Federal Tax Withheld) দেখেন, Box 4 চেকই করেন না! প্রতিটি কোম্পানি আলাদাভাবে $184,500 পর্যন্ত ৬.২% কাটে—তাই এক বছরে জব বদলালে বা দুটি জব করলে মোট $184,500 সীমার ওপর অতিরিক্ত কাটা টাকা সরাসরি ট্যাক্স রিটার্নে Schedule 3, Line 11 দিয়ে রিফান্ড আসে! (তবে সতর্কতা: এটি প্রতিটি ব্যক্তির জন্য আলাদা—স্বামী ও স্ত্রীর W-2 যোগ করা যাবে না)।',
    formsRequired: ['Form 1040', 'Schedule 3 (Line 11)', 'Both W-2s (Box 4)'],
    linkedNodeId: 'inc_w2',
  },
  {
    id: 'case_18',
    titleEn: 'Case 18 (Common Silly Trap): Reporting 1099-G State Tax Refund After Standard Deduction',
    titleBn: 'কেস ১৮ (কমন ভুল): আগের বছর Standard Deduction নিয়েও 1099-G State Refund-এ ট্যাক্স দেওয়া',
    difficulty: 'Common Trap',
    clientFactsBn: [
      'নিলুফা (Single) ২০২৫ ট্যাক্স রিটার্নে $15,000+ Standard Deduction নিয়েছিলেন (Schedule A Itemize করেননি)।',
      '২০২৬ সালের জানুয়ারিতে তাঁর স্টেট থেকে $1,600 স্টেট ট্যাক্স রিফান্ডের জন্য Form 1099-G (Box 2 = $1,600) আসে।',
    ],
    questionBn: '২০২৬-এর Form 1040-এ নিলুফার এই $1,600 স্টেট রিফান্ডের কত টাকা ট্যাক্সেবল হবে?',
    options: [
      'পুরো $1,600 Schedule 1 Line 1-এ ট্যাক্সেবল আয় হিসেবে যোগ করতে হবে',
      '$0 (সম্পূর্ণ ট্যাক্স-ফ্রি)! কারণ আগের বছর Standard Deduction নেওয়ায় তিনি স্টেট ট্যাক্স থেকে কোনো ফেডারেল ডিডাকশন সুবিধা পাননি',
      'অর্ধেক ($800) ট্যাক্সেবল হবে',
      'শুধুমাত্র $600-এর অতিরিক্ত $1,000 ট্যাক্সেবল হবে',
    ],
    correctIndex: 1,
    connectedDomains: ['Form 1099-G Box 2', 'Tax Benefit Rule (IRC §111)', 'Standard vs Itemized'],
    deepExplanationBn:
      'খুবই সিলি কিন্তু প্রতিদিন ঘটা একটি ভুল! ক্লায়েন্ট হাতে Form 1099-G নিয়ে এলেই অনেক জুনিয়র প্রিপেয়ারার Schedule 1 Line 1-এ টাকাটা বসিয়ে দেন। Tax Benefit Rule অনুযায়ী আগের বছর Standard Deduction নিলে State Tax Refund একদম $0 ট্যাক্সেবল—কারণ স্টেট ট্যাক্স দিয়ে আগে কোনো ফেডারেল ট্যাক্স কমানো হয়নি!',
    formsRequired: ['Form 1099-G (Keep in file, $0 on Schedule 1 Line 1)'],
    linkedNodeId: 'dc_itemized',
  },
  {
    id: 'case_19',
    titleEn: 'Case 19 (Common Silly Trap): Crypto-to-Crypto Swap & Missing Cost Basis',
    titleBn: 'কেস ১৯ (কমন ভুল): "ব্যাংকে টাকা তুলিনি, শুধু Crypto Swap করেছি!" ও Cost Basis ফাঁদ',
    difficulty: 'Common Trap',
    clientFactsBn: [
      'রাফি ২০২৫ সালে $10,000 দিয়ে Bitcoin কেনেন। ২০২৬ সালে Bitcoin-এর দাম $18,000 হলে তিনি ব্যাংকে কোনো টাকা না তুলেই Coinbase-এ পুরো Bitcoin দিয়ে $18,000-এর Ethereum কিনে (Swap) ফেলেন।',
      'বছরের শেষে Ethereum-এর দাম কমে $15,000 হলে তিনি সব বিক্রি করে ব্যাংকে $15,000 তোলেন।',
    ],
    questionBn: 'রাফির ২০২৬ রিটার্নে Digital Assets প্রশ্ন ও Capital Gain/Loss কীভাবে দেখাতে হবে?',
    options: [
      'মোট পকেটে $5,000 লাভ হয়েছে, এবং Swap-এ ব্যাংকে টাকা না তোলায় শুধু বিক্রি দেখাতে হবে',
      'Digital Assets প্রশ্নে "Yes" দিতে হবে; প্রথম Swap-এ +$8,000 Gain এবং পরের বিক্রিতে -$3,000 Loss (মোট +$5,000 নিট Gain) দুটো আলাদা ট্রানজ্যাকশন হিসেবে Form 8949-এ দেখাতে হবে!',
      'Form 1099-DA-তে Cost Basis না থাকলে পুরো $15,000-ই লাভ ধরতে হবে',
      'ব্যাংকে না তুললে Swap ট্যাক্সেবল হয় না',
    ],
    correctIndex: 1,
    connectedDomains: ['Crypto Swap Taxable Event', 'Form 8949 Cost Basis', 'Form 1040 Digital Asset Question'],
    deepExplanationBn:
      'দুটি সিলি ভুল এখানে একসাথে হয়: (১) ক্রিপ্টো থেকে আরেক ক্রিপ্টোয় swap করলেই সেটি ট্যাক্সেবল বিক্রয় হিসেবে গণ্য হয়—ব্যাংকে ডলার তোলার প্রয়োজন নেই! (২) Swap করার সময় $18,000-এ Bitcoin বিক্রি হয়ে +$8,000 Gain হয় এবং Ethereum-এর নতুন Cost Basis হয় $18,000—তাই পরে $15,000-এ বিক্রি করলে -$3,000 Loss বাদ যায়। Cost Basis না বসালে প্রিপেয়ারাররা ভুল করে পুরো Proceeds-এর ওপর ট্যাক্স বসিয়ে দেন!',
    formsRequired: ['Form 1040 (Digital Assets = Yes)', 'Form 8949', 'Schedule D', 'Form 1099-DA / 1099-B'],
    linkedNodeId: 'inc_cap_gains',
  },
  {
    id: 'case_20',
    titleEn: 'Case 20 (Common Silly Trap): Double-Deducting W-2 Box 12 Code D (401k) or Code W (HSA)',
    titleBn: 'কেস ২০ (কমন ভুল): W-2 Box 12-এর 401(k) বা HSA টাকা পুনরায় Form 1040 থেকে বাদ দেওয়া!',
    difficulty: 'Common Trap',
    clientFactsBn: [
      'ফারজানার W-2 Box 1 (Wages) হলো $78,000। এছাড়া তাঁর W-2 Box 12-এ লেখা আছে Code D = $9,000 (401k) এবং Code W = $3,500 (Employer + Payroll HSA)।',
      'ফারজানা বলেন: "আমি বেতন থেকে $9,000 401(k)-তে ও $3,500 HSA-তে রেখেছি—তাই $78,000 থেকে আরও $12,500 বাদ দিয়ে দিন!"',
    ],
    questionBn: 'প্রিপেয়ারার হিসেবে আপনার সঠিক কাজ কী হবে?',
    options: [
      'Schedule 1 থেকে $9,000 + Form 8889 দিয়ে আরও $3,500 ডিক্টাক্ট করতে হবে',
      'কোনোটাই আবার বাদ দেওয়া যাবে না! W-2 Box 1 ($78,000)-এর ভেতর থেকে ইতিমধ্যেই Box 12 Code D ও Code W বাদ দেওয়া আছে—আবার বাদ দিলে অবৈধ ডাবল ডিডাকশন হবে (তবে Form 8889 অবশ্যই ফাইল করতে হবে)',
      'শুধু 401(k) বাদ দেওয়া যাবে, HSA নয়',
      'শুধু HSA বাদ দেওয়া যাবে, 401(k) নয়',
    ],
    correctIndex: 1,
    connectedDomains: ['W-2 Box 1 vs Box 12', 'Code D (401k)', 'Code W (HSA)', 'Form 8889'],
    deepExplanationBn:
      'নতুন ট্যাক্স প্রিপেয়ারার ও সেলফ-ফাইলারদের সবচেয়ে পরিচিত সিলি মিসটেক! ক্লায়েন্টের আসল বেতন ছিল $90,500; এমপ্লয়ার $9,000 (401k) ও $3,500 (Payroll HSA) আগেই বাদ দিয়ে Box 1-এ $78,000 লিখে দিয়েছে! আবার Form 1040-এ বাদ দিলে ডাবল ডিডাকশন হয়ে সাথে সাথে IRS CP2000 অডিট নোটিশ আসবে। (শুধু নিজে ব্যক্তিগত ব্যাংক থেকে আলাদা HSA দিলে তবেই Form 8889 Line 2-এ ডিডাকশন মেলে; আর Code W থাকলে কিন্তু Form 8889 ফাইল করা বাধ্যতামূলক, নইলে পুরো $3,500-এ ট্যাক্স বসতে পারে!)।',
    formsRequired: ['Form 1040', 'Form 8889 (Line 9 Employer Contribution = $3,500)', 'W-2 Box 12'],
    linkedNodeId: 'dc_adj_hsa',
  },
];

export const MASTER_MATRIX_ROWS: MatrixRow[] = [
  {
    id: 'row_std_ded',
    dimension: '2026 Standard Deduction',
    dimensionBn: '২০২৬ স্ট্যান্ডার্ড ডিডাকশন',
    domain: 'Deductions',
    single: '$16,100',
    mfj: '$32,200',
    mfs: '$16,100 (or $0 if spouse itemizes)',
    hoh: '$24,150',
    qss: '$32,200',
    linkedNodeId: 'dc_std_deduction',
    preparerNoteBn: '৬৫+ বা অন্ধ হলে অতিরিক্ত ডিডাকশন যুক্ত হয়। করদাতা ডিপেন্ডেন্ট হলে ডিডাকশন কমে $1,350 বা Earned+$450 হয়।',
  },
  {
    id: 'row_marital',
    dimension: 'Dec 31 Marital Requirement',
    dimensionBn: '৩১ ডিসেম্বরের বৈবাহিক অবস্থা',
    domain: 'Core',
    single: 'Unmarried / Final Decree',
    mfj: 'Married (or Death Year)',
    mfs: 'Married (together or apart)',
    hoh: 'Unmarried / 6-Mo Apart / NRA Spouse',
    qss: 'Widowed (Next 2 Years, Not Remarried)',
    linkedNodeId: 'hub_filing_status',
    preparerNoteBn: 'কোর্ট ডিক্রি ছাড়া আলাদা থাকলে Single হওয়া যায় না; কেবল MFS, MFJ বা ৬ মাসের শর্তে HOH হওয়া যায়।',
  },
  {
    id: 'row_dep',
    dimension: 'Qualifying Dependent Required?',
    dimensionBn: 'ডিপেন্ডেন্ট থাকা বাধ্যতামূলক?',
    domain: 'Dependents',
    single: 'No (Optional)',
    mfj: 'No (Optional)',
    mfs: 'No (Optional)',
    hoh: 'Yes (Relative / QC; NO Friends)',
    qss: 'Yes (Child/Stepchild All Year; NO Foster)',
    linkedNodeId: 'hub_dependents',
    preparerNoteBn: 'Friend/Partner QR হতে পারেন কিন্তু HOH দিতে পারেন না। QSS-এ সন্তানকে পুরো ১২ মাস থাকতে হয় ও ক্লেম করতে হয়।',
  },
  {
    id: 'row_8332',
    dimension: 'After Form 8332 Release',
    dimensionBn: 'Form 8332 দিয়ে দিলে প্রভাব',
    domain: 'Dependents',
    single: 'Noncustodial gets CTC only',
    mfj: 'Joint if remarried',
    mfs: 'Custodial cannot if living together',
    hoh: 'Custodial KEEPS HOH & EITC!',
    qss: 'Lost (must claim child for QSS)',
    linkedNodeId: 'dep_8332',
    preparerNoteBn: 'Form 8332-এ শুধু CTC/ODC স্থানান্তর হয়; HOH, EITC ও Child Care Credit সবসময় Custodial-এর কাছেই থাকে।',
  },
  {
    id: 'row_itemized',
    dimension: 'Itemized Deduction (Sched A)',
    dimensionBn: 'আইটেমাইজড ডিডাকশন স্বাধীনতা',
    domain: 'Deductions',
    single: 'Optional (Std vs Itemized)',
    mfj: 'Combined Choice',
    mfs: 'LOCKED if spouse itemizes',
    hoh: 'Optional (Even if separated spouse itemizes)',
    qss: 'Optional',
    linkedNodeId: 'fs_mfs_itemized_lock',
    preparerNoteBn: 'MFS-এ একজন Schedule A নিলে অপরজন Standard Deduction নিতে পারেন না। SALT ক্যাপও MFS-এ অর্ধেক হয়।',
  },
  {
    id: 'row_eitc',
    dimension: 'Earned Income Credit (EITC)',
    dimensionBn: 'আর্নড ইনকাম ক্রেডিট (EITC)',
    domain: 'Credits',
    single: 'Eligible',
    mfj: 'Eligible (Both SSNs req!)',
    mfs: 'Restricted (Allowed ONLY if 6-mo apart + QC)',
    hoh: 'Eligible (DISALLOWED if living w/ NRA Spouse!)',
    qss: 'Eligible',
    linkedNodeId: 'dc_credits_eitc',
    preparerNoteBn: 'NRA স্পাউসের সাথে একসাথে থাকলে HOH পেলেও §32(d) অনুযায়ী EITC মেলে না! ITIN-এও EITC নেই।',
  },
  {
    id: 'row_care',
    dimension: 'Child Care Credit (Form 2441)',
    dimensionBn: 'চাইল্ড কেয়ার ক্রেডিট (<১৩ বছর)',
    domain: 'Credits',
    single: 'Eligible (Child <13)',
    mfj: 'Eligible (Both Earned Inc)',
    mfs: 'DISALLOWED (unless 6-mo apart HOH rule)',
    hoh: 'Eligible (Child <13)',
    qss: 'Eligible (Child <13)',
    linkedNodeId: 'dc_credits_care',
    preparerNoteBn: 'শিশুর বয়স <১৩ হতে হবে; Overnight Camp ও নিজের ডিপেন্ডেন্টকে দেওয়া টাকা যোগ্য নয়।',
  },
  {
    id: 'row_edu',
    dimension: 'Education Credits (AOTC / LLC)',
    dimensionBn: 'শিক্ষা ক্রেডিট (Form 8863)',
    domain: 'Credits',
    single: 'Eligible',
    mfj: 'Eligible (2x Phaseout)',
    mfs: 'DISALLOWED ($0)',
    hoh: 'Eligible',
    qss: 'Eligible',
    linkedNodeId: 'dc_credits_edu',
    preparerNoteBn: 'MFS স্ট্যাটাসে AOTC বা Lifetime Learning Credit এক টাকাও পাওয়া যায় না।',
  },
  {
    id: 'row_student_loan',
    dimension: 'Student Loan Interest (Max $2.5k)',
    dimensionBn: 'স্টুডেন্ট লোন ইন্টারেস্ট',
    domain: 'Deductions',
    single: 'Eligible',
    mfj: 'Eligible (2x Phaseout)',
    mfs: 'DISALLOWED ($0)',
    hoh: 'Eligible',
    qss: 'Eligible',
    linkedNodeId: 'dc_adj_student_loan',
    preparerNoteBn: 'Standard Deduction নিলেও পাওয়া যায়, তবে MFS-এ সম্পূর্ণ নিষিদ্ধ।',
  },
  {
    id: 'row_ira',
    dimension: 'Traditional / Roth IRA MAGI Limit',
    dimensionBn: 'IRA ডিডাকশন ও Roth সীমা',
    domain: 'Investment & Retirement',
    single: 'Standard Single Phaseout',
    mfj: 'Highest Combined Phaseout',
    mfs: '$0 – $10,000 (If lived together ANY day!)',
    hoh: 'Standard Single Phaseout',
    qss: 'MFJ-equivalent Phaseout',
    linkedNodeId: 'dc_adj_ira',
    preparerNoteBn: 'MFS-এ ১ দিনও একসাথে থাকলে $10k-এর বেশি আয়ে Roth কন্ট্রিবিউশনে ৬% পেনাল্টি! Backdoor Roth করলে Form 8606 Pro-Rata চেক করুন।',
  },
  {
    id: 'row_ss',
    dimension: 'Social Security Taxability Base',
    dimensionBn: 'সোশ্যাল সিকিউরিটি ট্যাক্স মুক্ত সীমা',
    domain: 'Investment & Retirement',
    single: '$25,000 / $34,000',
    mfj: '$32,000 / $44,000',
    mfs: '$0 (If lived together ANY day!)',
    hoh: '$25,000 / $34,000',
    qss: '$25,000 / $34,000 (NOT $32k!)',
    linkedNodeId: 'inc_retirement_ss',
    preparerNoteBn: 'MFS-এ ১ দিনও একসাথে থাকলে $0 বেস! আর QSS-এও বেস $25k/$34k (MFJ-এর মতো $32k নয়)।',
  },
  {
    id: 'row_rental',
    dimension: 'Rental $25k Passive Loss (8582)',
    dimensionBn: 'ভাড়া বাড়ির $25k প্যাসিভ লস ছাড়',
    domain: 'Investment & Retirement',
    single: 'Up to $25,000 (<$100k MAGI)',
    mfj: 'Up to $25,000 (<$100k MAGI)',
    mfs: '$0 (If together ANY day) / $12.5k if apart all yr',
    hoh: 'Up to $25,000 (<$100k MAGI)',
    qss: 'Up to $25,000 (<$100k MAGI)',
    linkedNodeId: 'inc_rental',
    preparerNoteBn: 'বছরের ১ দিনও একসাথে থাকলে MFS-এ W-2 আয় থেকে ভাড়া বাড়ির ১ ডলারও লস কাটা যায় না!',
  },
  {
    id: 'row_caploss',
    dimension: 'Net Capital Loss Deduction Limit',
    dimensionBn: 'বার্ষিক ক্যাপিটাল লস ডিডাকশন সীমা',
    domain: 'Investment & Retirement',
    single: '$3,000 / year',
    mfj: '$3,000 / year',
    mfs: '$1,500 / year (Halved)',
    hoh: '$3,000 / year',
    qss: '$3,000 / year',
    linkedNodeId: 'inc_cap_gains',
    preparerNoteBn: 'স্পাউসের Roth IRA-তে ৩০ দিনের মধ্যে একই স্টক কিনলে (Rev. Rul. 2008-5) লস চিরতরে ধ্বংস হয়।',
  },
  {
    id: 'row_niit',
    dimension: 'NIIT (3.8%) & Addl Medicare (0.9%)',
    dimensionBn: 'NIIT (Form 8960) ও অতিরিক্ত মেডিকেয়ার',
    domain: 'Investment & Retirement',
    single: '$200,000 MAGI',
    mfj: '$250,000 MAGI',
    mfs: '$125,000 MAGI (Penalty Trap!)',
    hoh: '$200,000 MAGI',
    qss: '$250,000 MAGI',
    linkedNodeId: 'inc_niit',
    preparerNoteBn: 'MFS-এ থ্রেশহোল্ড MFJ-এর অর্ধেক হয়ে $125,000-এ নেমে আসে।',
  },
  {
    id: 'row_kiddie',
    dimension: 'Kiddie Tax Rate (Form 8615)',
    dimensionBn: 'সন্তানের বিনিয়োগ আয়ে ট্যাক্স রেট',
    domain: 'Dependents',
    single: 'Single Parent Rate',
    mfj: 'Joint Parent Rate',
    mfs: 'HIGHER-earning Parent Rate!',
    hoh: 'HOH Parent Rate',
    qss: 'QSS Parent Rate',
    linkedNodeId: 'dep_kiddie_tax',
    preparerNoteBn: 'বাবা-মা MFS করলে সন্তানের Form 8615-এ দুজনের মধ্যে যাঁর আয় বেশি তাঁর রেট ব্যবহৃত হয়।',
  },
  {
    id: 'row_qbi',
    dimension: 'Sched C QBI (§199A) Threshold',
    dimensionBn: 'ব্যবসা ২০% QBI ডিডাকশন সীমা',
    domain: 'Compliance',
    single: '1x Single Threshold',
    mfj: '2x Double Threshold',
    mfs: '1x Single Threshold',
    hoh: '1x Single Threshold',
    qss: '2x MFJ Threshold',
    linkedNodeId: 'inc_qbi',
    preparerNoteBn: 'উচ্চ আয়ের SSTB ফ্রিল্যান্সারদের (ডাক্তার/কনসালট্যান্ট) জন্য MFJ ২০% ডিডাকশন রক্ষা করে।',
  },
  {
    id: 'row_safe_harbor',
    dimension: '110% Estimated Tax Safe Harbor',
    dimensionBn: '১১০% এস্টিমেটেড ট্যাক্স সীমা',
    domain: 'Compliance',
    single: 'Prior AGI > $150,000',
    mfj: 'Prior AGI > $150,000',
    mfs: 'Prior AGI > $75,000 (Halved!)',
    hoh: 'Prior AGI > $150,000',
    qss: 'Prior AGI > $150,000',
    linkedNodeId: 'pay_estimated',
    preparerNoteBn: 'MFS-এ আগের বছরের AGI $75,000 ছাড়ালেই জরিমানা এড়াতে ১১০% ট্যাক্স পরিশোধ করতে হয়।',
  },
  {
    id: 'row_8867',
    dimension: 'Form 8867 & Status Switch Rule',
    dimensionBn: 'ফর্ম ৮৮৬৭ ও স্ট্যাটাস পরিবর্তন',
    domain: 'Compliance',
    single: 'Only if CTC/EITC/AOTC',
    mfj: 'LOCKED (Cannot amend MFJ→MFS after Apr 15)',
    mfs: 'Can amend MFS→MFJ within 3 yrs',
    hoh: 'ALWAYS MANDATORY ($635+ penalty)',
    qss: 'Only if CTC/EITC/AOTC',
    linkedNodeId: 'comp_8867',
    preparerNoteBn: 'যেকোনো HOH রিটার্নে Form 8867 বাধ্যতামূলক; আর ১৫ এপ্রিলের পর MFJ ভেঙে MFS করা যায় না!',
  },
];
