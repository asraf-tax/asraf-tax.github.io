/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { InteractiveInfographic } from './components/InteractiveInfographic';
import { DecisionMatrix } from './components/DecisionMatrix';
import { AuditAndCasesView } from './components/AuditAndCasesView';
import { TaxCalculator } from './components/TaxCalculator';
import { AUDIT_CORRECTIONS, CRITICAL_CASES } from './data/auditAndCases';

type ActiveView = 'graph' | 'matrix' | 'calculator' | 'audit' | 'cases';

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('graph');
  const [focusNodeId, setFocusNodeId] = useState<string | null>(null);

  const handleJumpToNode = (nodeId: string) => {
    setFocusNodeId(nodeId);
    setActiveView('graph');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => setActiveView('graph')}
          className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 text-left focus-visible:outline-2 focus-visible:outline-blue-600 rounded"
        >
          TaxAtlas 1040
        </button>

        {/* Zone 2: 5 single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          {[
            { id: 'graph', label: 'Interactive Graph' },
            { id: 'matrix', label: 'Decision Matrix' },
            { id: 'calculator', label: 'Tax Calculator' },
            { id: 'audit', label: 'Notes Audit' },
            { id: 'cases', label: 'Critical Cases' },
          ].map((tab) => {
            const active = activeView === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveView(tab.id as ActiveView)}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                  active
                    ? 'text-blue-700 border-blue-700 font-semibold'
                    : 'border-transparent hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => setActiveView('matrix')}
            className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
          >
            Client Decision Check
          </button>
        </div>
      </header>

      {/* Mobile Navigation Bar (visible only below md) */}
      <div className="md:hidden bg-white border-b border-slate-200 px-3 py-2 flex items-center gap-1 overflow-x-auto">
        {[
          { id: 'graph', label: 'Graph' },
          { id: 'matrix', label: 'Matrix' },
          { id: 'calculator', label: 'Calc' },
          { id: 'audit', label: `Audit (${AUDIT_CORRECTIONS.length})` },
          { id: 'cases', label: `Cases (${CRITICAL_CASES.length})` },
        ].map((tab) => {
          const active = activeView === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveView(tab.id as ActiveView)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 ${
                active ? 'bg-blue-700 text-white' : 'text-slate-600 bg-slate-100'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Main Content View */}
      <main className="flex-1">
        {activeView === 'graph' && (
          <InteractiveInfographic
            focusNodeId={focusNodeId}
            onClearFocus={() => setFocusNodeId(null)}
          />
        )}
        {activeView === 'matrix' && (
          <DecisionMatrix
            onJumpToNode={handleJumpToNode}
            onOpenCalculator={() => setActiveView('calculator')}
          />
        )}
        {activeView === 'calculator' && <TaxCalculator onJumpToNode={handleJumpToNode} />}
        {activeView === 'audit' && (
          <AuditAndCasesView mode="audit" onJumpToNode={handleJumpToNode} />
        )}
        {activeView === 'cases' && (
          <AuditAndCasesView mode="cases" onJumpToNode={handleJumpToNode} />
        )}
      </main>
    </div>
  );
}
