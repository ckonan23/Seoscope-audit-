import React, { useState } from 'react';
import { TechnicalCheck } from '../types/seo';
import { CheckCircle2, AlertTriangle, XCircle, Code2, Copy, Check, ChevronDown, ChevronUp, ShieldCheck, Zap, Terminal } from 'lucide-react';

interface TechnicalAnalysisViewProps {
  checks: TechnicalCheck[];
  domain: string;
}

export const TechnicalAnalysisView: React.FC<TechnicalAnalysisViewProps> = ({ checks, domain }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [expandedId, setExpandedId] = useState<string | null>(checks[0]?.id || null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: 'All Categories' },
    { id: 'technical', label: 'Technical SEO' },
    { id: 'performance', label: 'Performance & Speed' },
    { id: 'security', label: 'Security & HTTPS' },
  ];

  const filteredChecks = checks.filter((check) => {
    const matchesCategory = selectedCategory === 'all' || check.category === selectedCategory;
    const matchesStatus = selectedStatus === 'all' || check.status === selectedStatus;
    return matchesCategory && matchesStatus;
  });

  const handleCopy = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      
      {/* Header & Filter Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-2xl bg-white dark:bg-black border border-slate-200 dark:border-zinc-800 shadow-sm gap-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Technical SEO Analysis</h3>
          <p className="text-xs text-slate-500 dark:text-zinc-400 font-medium">Deep structural scan of {domain} headers, DOM elements, SSL, and crawlability.</p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full sm:w-auto bg-slate-50 dark:bg-black border border-slate-200 dark:border-zinc-800 text-slate-900 dark:text-zinc-200 text-xs rounded-xl px-3 py-3 sm:py-2 font-bold focus:outline-none focus:border-blue-600 cursor-pointer"
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.label}</option>
            ))}
          </select>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="w-full sm:w-auto bg-slate-50 dark:bg-black border border-slate-200 dark:border-zinc-800 text-slate-900 dark:text-zinc-200 text-xs rounded-xl px-3 py-3 sm:py-2 font-bold focus:outline-none focus:border-blue-600 cursor-pointer"
          >
            <option value="all">All Statuses</option>
            <option value="failed">Failed Only</option>
            <option value="warning">Warnings Only</option>
            <option value="passed">Passed Only</option>
          </select>
        </div>
      </div>

      {/* Checks Accordion List */}
      <div className="space-y-3">
        {filteredChecks.length === 0 ? (
          <div className="p-8 text-center text-slate-500 dark:text-zinc-400 bg-white dark:bg-zinc-900/50 rounded-2xl border border-slate-200 dark:border-zinc-800 text-xs font-medium">
            No technical checks matched the selected filters.
          </div>
        ) : (
          filteredChecks.map((check) => {
            const isExpanded = expandedId === check.id;

            return (
              <div
                key={check.id}
                className={`rounded-2xl border border-slate-200 dark:border-zinc-800 transition-all ${
                  check.status === 'failed'
                    ? 'bg-rose-50/70 dark:bg-rose-950/20 border-l-4 border-l-rose-500'
                    : check.status === 'warning'
                    ? 'bg-amber-50/70 dark:bg-amber-950/20 border-l-4 border-l-amber-500'
                    : 'bg-white dark:bg-zinc-900 hover:border-slate-300 dark:hover:border-zinc-700 shadow-xs'
                }`}
              >
                {/* Header Row */}
                <button
                  onClick={() => setExpandedId(isExpanded ? null : check.id)}
                  className="w-full p-4 flex items-center justify-between text-left space-x-3"
                >
                  <div className="flex items-center space-x-3">
                    {check.status === 'failed' && <XCircle className="w-5 h-5 text-rose-500 flex-shrink-0" />}
                    {check.status === 'warning' && <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0" />}
                    {check.status === 'passed' && <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />}

                    <div>
                      <div className="flex items-center space-x-2">
                        <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">{check.title}</h4>
                        <span className={`px-2 py-0.5 text-[10px] font-bold uppercase rounded-md ${
                          check.impact === 'high' ? 'bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300' : 'bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-400'
                        }`}>
                          {check.impact} impact
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5 font-medium">{check.description}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <span className={`text-xs font-black ${
                      check.score >= 80 ? 'text-emerald-600 dark:text-emerald-400' : check.score >= 60 ? 'text-amber-600 dark:text-amber-400' : 'text-rose-600 dark:text-rose-400'
                    }`}>
                      Score: {check.score}/100
                    </span>
                    {isExpanded ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                  </div>
                </button>

                {/* Expanded Details Panel */}
                {isExpanded && (
                  <div className="px-5 pb-5 pt-2 border-t border-slate-200 dark:border-zinc-800 space-y-4 text-xs">
                    
                    {check.explanation && (
                      <div className="p-3 rounded-xl bg-slate-50 dark:bg-black border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-300 leading-relaxed font-normal">
                        <span className="font-bold text-blue-600 dark:text-blue-400">Analysis: </span>
                        {check.explanation}
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="p-3 rounded-xl bg-slate-50 dark:bg-black border border-slate-200 dark:border-zinc-800">
                        <p className="text-[10px] uppercase font-bold text-slate-500 dark:text-zinc-400">Current Status</p>
                        <p className="text-xs font-bold text-slate-800 dark:text-zinc-200 mt-1 font-mono">{check.currentValue || 'N/A'}</p>
                      </div>

                      <div className="p-3 rounded-xl bg-slate-50 dark:bg-black border border-slate-200 dark:border-zinc-800">
                        <p className="text-[10px] uppercase font-bold text-emerald-600 dark:text-emerald-400">Target Standard</p>
                        <p className="text-xs font-bold text-slate-800 dark:text-zinc-200 mt-1 font-mono">{check.recommendedValue || 'N/A'}</p>
                      </div>
                    </div>

                    {check.affectedElements && check.affectedElements.length > 0 && (
                      <div>
                        <p className="text-[11px] font-bold text-slate-600 dark:text-zinc-400 mb-1.5">Affected Elements / Tags:</p>
                        <div className="flex flex-wrap gap-1.5">
                          {check.affectedElements.map((el, i) => (
                            <span key={i} className="px-2 py-0.5 text-[11px] font-mono rounded bg-slate-100 dark:bg-black border border-slate-200 dark:border-zinc-800 text-blue-600 dark:text-blue-300 font-bold">
                              {el}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {check.fixSnippet && (
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold text-blue-600 dark:text-blue-400 flex items-center space-x-1">
                            <Terminal className="w-3.5 h-3.5" />
                            <span>Recommended Fix Code Snippet</span>
                          </span>
                          <button
                            onClick={() => handleCopy(check.fixSnippet!, check.id)}
                            className="flex items-center space-x-1 px-2 py-1 text-[10px] font-bold rounded bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-200 transition-colors"
                          >
                            {copiedId === check.id ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                            <span>{copiedId === check.id ? 'Copied!' : 'Copy Code'}</span>
                          </button>
                        </div>

                        <pre className="p-3.5 rounded-xl bg-slate-900 dark:bg-black border border-slate-800 dark:border-zinc-800 text-slate-200 font-mono text-[11px] overflow-x-auto">
                          <code>{check.fixSnippet}</code>
                        </pre>
                      </div>
                    )}

                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

    </div>
  );
};
