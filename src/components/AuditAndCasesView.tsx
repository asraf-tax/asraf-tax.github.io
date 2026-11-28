import React, { useState, useMemo } from 'react';
import {
  CheckCircle2,
  XCircle,
  ArrowUpRight,
  AlertTriangle,
  FileCheck2,
  RotateCcw,
} from 'lucide-react';
import { AUDIT_CORRECTIONS, CRITICAL_CASES, AuditCorrection } from '../data/auditAndCases';

interface AuditAndCasesViewProps {
  mode: 'audit' | 'cases';
  onJumpToNode: (nodeId: string) => void;
}

export const AuditAndCasesView: React.FC<AuditAndCasesViewProps> = ({ mode, onJumpToNode }) => {
  const [severityFilter, setSeverityFilter] = useState<string>('All');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('All');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [revealedCases, setRevealedCases] = useState<Record<string, boolean>>({});

  const filteredCorrections = useMemo(() => {
    if (severityFilter === 'All') return AUDIT_CORRECTIONS;
    return AUDIT_CORRECTIONS.filter((c) => c.severity === severityFilter);
  }, [severityFilter]);

  const filteredCases = useMemo(() => {
    if (difficultyFilter === 'All') return CRITICAL_CASES;
    return CRITICAL_CASES.filter((c) => c.difficulty === difficultyFilter);
  }, [difficultyFilter]);

  const caseStats = useMemo(() => {
    const answeredCount = Object.keys(revealedCases).filter((k) => revealedCases[k]).length;
    const correctCount = CRITICAL_CASES.filter(
      (c) => revealedCases[c.id] && selectedAnswers[c.id] === c.correctIndex
    ).length;
    return { answeredCount, correctCount, total: CRITICAL_CASES.length };
  }, [revealedCases, selectedAnswers]);

  if (mode === 'audit') {
    return (
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight text-balance">
              আপনার নোটের অডিট ও প্রো-লেভেল সংযোজন ({AUDIT_CORRECTIONS.length} Findings)
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              আপনার দেওয়া মূল তথ্যের অধিকাংশই (২০২৬-এর $16,100 / $24,150 / $32,200 স্ট্যান্ডার্ড ডিডাকশন ও $5,300 QR সীমা) সঠিক। তবে বাস্তব প্র্যাকটিসে যে {AUDIT_CORRECTIONS.length}টি সূক্ষ্ম ভুল, ৬-মাস বনাম ১২-মাস বিভ্রান্তি এবং মিসিং টপিক (Form 2441, 8615, 8606, 4868, FBAR, Crypto, 1099-G, Rental $25k) অডিটে সমস্যা তৈরি করে, সেগুলো নিচে সংশোধন করা হলো।
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg shrink-0 self-start">
            {['All', 'Error Fixed', 'Contradiction Fixed', 'Critical Nuance Added'].map((sev) => (
              <button
                key={sev}
                type="button"
                onClick={() => setSeverityFilter(sev)}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors ${
                  severityFilter === sev
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {sev}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {filteredCorrections.map((item: AuditCorrection) => {
            const badgeClass =
              item.severity === 'Error Fixed'
                ? 'text-rose-800 bg-rose-50 border-rose-200'
                : item.severity === 'Contradiction Fixed'
                  ? 'text-amber-800 bg-amber-50 border-amber-200'
                  : 'text-blue-800 bg-blue-50 border-blue-200';

            return (
              <article
                key={item.id}
                className="bg-white border border-slate-200 rounded-xl p-5 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className={`px-2.5 py-0.5 text-xs font-semibold rounded border ${badgeClass}`}>
                      {item.severity}
                    </span>
                    <span className="text-xs font-mono-tabular text-slate-500">{item.irsRef}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onJumpToNode(item.linkedNodeId)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-900 self-start"
                  >
                    View in Graph <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <h2 className="text-base font-bold text-slate-900">{item.topicBn}</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5">
                    <div className="text-xs font-bold text-slate-500 mb-1">
                      আপনার নোটে যা ছিল / অস্পষ্ট ছিল
                    </div>
                    <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                      {item.userNoteQuote}
                    </p>
                  </div>

                  <div className="bg-emerald-50/60 border border-emerald-200 rounded-lg p-3.5">
                    <div className="text-xs font-bold text-emerald-900 mb-1">
                      সঠিক IRS নিয়ম ও সংশোধন
                    </div>
                    <p className="text-xs sm:text-[13px] text-emerald-950 leading-relaxed">
                      {item.irsCorrectionBn}
                    </p>
                  </div>
                </div>

                <div className="text-xs text-slate-600 leading-relaxed pt-1 border-t border-slate-100 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-slate-900">কেন এটি গুরুত্বপূর্ণ: </strong>
                    {item.whyItMattersBn}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    );
  }

  // Critical Real-World Cases Mode
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight text-balance">
            প্রো-লেভেল ক্রিটিক্যাল ট্যাক্স কেস স্টাডি ({CRITICAL_CASES.length} Scenarios Top Preparers Miss)
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            অভিজ্ঞ প্রিপেয়ারাররা যেখানে ধরা খান (NRA+EITC, Backdoor Roth 8606, Wash Sale) এবং প্রতিদিন ঘটা কমন সিলি মিসটেক ($600-এর নিচে 1099, 1099-G, Crypto Swap, দুই W-2 Excess SS, Box 12 ডাবল ডিডাকশন)—সবগুলো নিজে সমাধান করে যাচাই করুন।
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0 flex-wrap">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto">
            {['All', 'Common Trap', 'Critical', 'Expert', 'Advanced'].map((diff) => (
              <button
                key={diff}
                type="button"
                onClick={() => setDifficultyFilter(diff)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md whitespace-nowrap transition-colors ${
                  difficultyFilter === diff
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {diff}
              </button>
            ))}
          </div>
          <div className="text-xs font-mono-tabular bg-white border border-slate-200 rounded-lg px-3.5 py-2 text-slate-700">
            Score:{' '}
            <strong className="text-slate-900">
              {caseStats.correctCount}/{caseStats.answeredCount}
            </strong>{' '}
            <span className="text-slate-400">({caseStats.total} cases)</span>
          </div>
          <button
            type="button"
            onClick={() => {
              setSelectedAnswers({});
              setRevealedCases({});
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-white border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset All
          </button>
        </div>
      </div>

      <div className="space-y-5">
        {filteredCases.map((c) => {
          const picked = selectedAnswers[c.id];
          const isRevealed = Boolean(revealedCases[c.id]);
          const isCorrect = isRevealed && picked === c.correctIndex;

          return (
            <article key={c.id} className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span
                      className={`font-semibold ${
                        c.difficulty === 'Common Trap' ? 'text-amber-700' : 'text-rose-700'
                      }`}
                    >
                      {c.difficulty} Case
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{c.connectedDomains.join(' · ')}</span>
                  </div>
                  <h2 className="text-lg font-bold text-slate-900 mt-1">{c.titleBn}</h2>
                  <p className="text-xs font-medium text-slate-500">{c.titleEn}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onJumpToNode(c.linkedNodeId)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-900 whitespace-nowrap shrink-0 self-start"
                >
                  Open Connected Rule <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Client Facts */}
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-1.5">
                <div className="text-xs font-bold text-slate-700 mb-1">ক্লায়েন্টের তথ্য (Client Facts):</div>
                <ul className="space-y-1.5">
                  {c.clientFactsBn.map((fact, idx) => (
                    <li key={idx} className="text-[13px] text-slate-700 leading-relaxed flex gap-2">
                      <span className="font-mono-tabular text-xs font-semibold text-slate-400 mt-0.5">
                        {idx + 1}.
                      </span>
                      <span>{fact}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Question & Options */}
              <div>
                <p className="text-sm font-semibold text-slate-900 mb-2.5">{c.questionBn}</p>
                <div className="space-y-2">
                  {c.options.map((opt, idx) => {
                    const isPicked = picked === idx;
                    const isRightOpt = idx === c.correctIndex;
                    let optClass =
                      'border-slate-200 bg-white hover:border-blue-400 hover:bg-blue-50/40 text-slate-800';

                    if (isRevealed) {
                      if (isRightOpt) {
                        optClass = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                      } else if (isPicked && !isRightOpt) {
                        optClass = 'border-rose-400 bg-rose-50 text-rose-950';
                      } else {
                        optClass = 'border-slate-200 bg-slate-50/60 text-slate-500';
                      }
                    } else if (isPicked) {
                      optClass = 'border-blue-600 bg-blue-50 text-blue-950 font-medium ring-1 ring-blue-600';
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={isRevealed}
                        onClick={() => setSelectedAnswers((p) => ({ ...p, [c.id]: idx }))}
                        className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-[13px] transition-colors flex items-center justify-between gap-3 ${optClass}`}
                      >
                        <span>{opt}</span>
                        {isRevealed && isRightOpt && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        )}
                        {isRevealed && isPicked && !isRightOpt && (
                          <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Action Bar */}
              {!isRevealed ? (
                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    disabled={picked === undefined}
                    onClick={() => setRevealedCases((p) => ({ ...p, [c.id]: true }))}
                    className="px-4 py-2 text-xs font-semibold bg-blue-700 text-white rounded-lg hover:bg-blue-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    Verify Decision & See Deep Analysis
                  </button>
                </div>
              ) : (
                <div
                  className={`rounded-xl border p-4 space-y-3 ${
                    isCorrect
                      ? 'bg-emerald-50/60 border-emerald-200'
                      : 'bg-amber-50/70 border-amber-200'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-xs font-bold flex items-center gap-1.5 ${
                        isCorrect ? 'text-emerald-900' : 'text-amber-900'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          সঠিক সিদ্ধান্ত! (Correct Determination)
                        </>
                      ) : (
                        <>
                          <AlertTriangle className="w-4 h-4 text-amber-600" />
                          ভুল হয়েছে — সঠিক IRS বিশ্লেষণ নিচে দেখুন
                        </>
                      )}
                    </span>
                  </div>

                  <p className="text-[13.5px] leading-relaxed text-slate-800">
                    {c.deepExplanationBn}
                  </p>

                  <div className="pt-2 border-t border-slate-200/70 flex flex-wrap items-center gap-2 text-xs text-slate-700">
                    <FileCheck2 className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    <span className="font-semibold">Required Forms:</span>
                    <span className="font-mono-tabular">{c.formsRequired.join(' · ')}</span>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
};
