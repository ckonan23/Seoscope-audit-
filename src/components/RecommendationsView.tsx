import React, { useState } from 'react';
import { Recommendation, PriorityCategory } from '../types/seo';
import { Sparkles, AlertCircle, Zap, CheckCircle2, Copy, Check, Terminal, Code2, ArrowRight, X, Loader2 } from 'lucide-react';

interface RecommendationsViewProps {
  recommendations: Recommendation[];
  domain: string;
  onUpdateStatus: (id: string, newStatus: 'open' | 'in_progress' | 'completed') => void;
}

export const RecommendationsView: React.FC<RecommendationsViewProps> = ({
  recommendations,
  domain,
  onUpdateStatus
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  
  // AI Code Generator Modal State
  const [aiModalRec, setAiModalRec] = useState<Recommendation | null>(null);
  const [framework, setFramework] = useState('Next.js (App Router)');
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [aiResponse, setAiResponse] = useState<{ fixCode: string; explanation: string } | null>(null);

  const categories = [
    { id: 'all', label: 'All Recommendations' },
    { id: 'critical', label: 'Critical Issues' },
    { id: 'important', label: 'Important Improvements' },
    { id: 'quickwin', label: 'Quick Wins' },
    { id: 'growth', label: 'Growth Opportunities' },
  ];

  const filtered = recommendations.filter((r) => activeCategory === 'all' || r.category === activeCategory);

  const handleCopy = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleRequestAiCodeFix = async (rec: Recommendation) => {
    setAiModalRec(rec);
    setIsGeneratingAi(true);
    setAiResponse(null);

    try {
      const res = await fetch('/api/gemini/explain-issue', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          domain,
          issueTitle: rec.title,
          problem: rec.problem,
          framework
        })
      });

      const data = await res.json();
      if (data.success) {
        setAiResponse({
          fixCode: data.fixCode,
          explanation: data.explanation
        });
      } else {
        setAiResponse({
          fixCode: rec.codeSnippet || '// Code fix sample',
          explanation: rec.howToFix
        });
      }
    } catch {
      setAiResponse({
        fixCode: rec.codeSnippet || '// Code fix sample',
        explanation: rec.howToFix
      });
    } finally {
      setIsGeneratingAi(false);
    }
  };

  const getCategoryBadge = (cat: PriorityCategory) => {
    switch (cat) {
      case 'critical':
        return <span className="px-2.5 py-1 text-xs font-bold rounded-lg bg-rose-500/20 text-rose-400 border border-rose-500/30">Critical Issue</span>;
      case 'important':
        return <span className="px-2.5 py-1 text-xs font-bold rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/30">Important</span>;
      case 'quickwin':
        return <span className="px-2.5 py-1 text-xs font-bold rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">Quick Win</span>;
      case 'growth':
        return <span className="px-2.5 py-1 text-xs font-bold rounded-lg bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">Growth Opportunity</span>;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header & Filter Pills */}
      <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-4 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">AI Recommendation Engine</h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-zinc-400 font-medium">Actionable step-by-step solutions sorted by organic impact score on {domain}.</p>
          </div>

          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 px-3 py-1 rounded-xl self-start sm:self-auto">
            {recommendations.filter(r => r.status === 'completed').length} / {recommendations.length} Resolved
          </span>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveCategory(c.id)}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-xl whitespace-nowrap transition-all ${
                activeCategory === c.id
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-zinc-800'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Recommendations Cards List */}
      <div className="space-y-4">
        {filtered.map((rec) => {
          const isDone = rec.status === 'completed';

          const borderStyle = rec.category === 'critical'
            ? 'border-l-4 border-l-rose-500 bg-rose-50/70 dark:bg-rose-950/20'
            : rec.category === 'important'
            ? 'border-l-4 border-l-amber-500 bg-amber-50/70 dark:bg-amber-950/20'
            : rec.category === 'quickwin'
            ? 'border-l-4 border-l-green-500 bg-green-50/70 dark:bg-green-950/20'
            : 'border-l-4 border-l-blue-500 bg-blue-50/70 dark:bg-blue-950/20';

          return (
            <div
              key={rec.id}
              className={`p-6 rounded-2xl border border-slate-200 dark:border-zinc-800 shadow-sm transition-all ${
                isDone
                  ? 'bg-slate-50 dark:bg-black/60 opacity-60'
                  : borderStyle
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200/80 dark:border-zinc-800 pb-4 mb-4">
                <div className="flex items-center space-x-3">
                  {getCategoryBadge(rec.category)}
                  <h4 className={`text-base font-extrabold ${isDone ? 'line-through text-slate-400' : 'text-slate-900 dark:text-white'}`}>
                    {rec.title}
                  </h4>
                </div>

                <div className="flex items-center space-x-3">
                  <span className="text-xs font-mono font-bold text-blue-600 dark:text-blue-400 bg-white dark:bg-black border border-slate-200 dark:border-zinc-800 px-2.5 py-1 rounded-lg">
                    Impact: +{rec.impactScore}/100
                  </span>
                  <span className="text-xs font-semibold text-slate-600 dark:text-zinc-400 bg-white dark:bg-black border border-slate-200 dark:border-zinc-800 px-2.5 py-1 rounded-lg">
                    Effort: {rec.effort}
                  </span>

                  {/* Status Toggle Button */}
                  <button
                    onClick={() => onUpdateStatus(rec.id, isDone ? 'open' : 'completed')}
                    className={`flex items-center space-x-1 px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                      isDone
                        ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30'
                        : 'bg-slate-900 text-white hover:bg-slate-800 dark:bg-zinc-800 dark:hover:bg-zinc-700'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{isDone ? 'Resolved' : 'Mark Resolved'}</span>
                  </button>
                </div>
              </div>

              {/* Problem & Why It Matters */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs mb-4">
                <div className="p-3.5 rounded-xl bg-white dark:bg-black border border-slate-200 dark:border-zinc-800 space-y-1">
                  <p className="font-bold text-rose-600 dark:text-rose-400 uppercase text-[10px] tracking-wider">The SEO Problem</p>
                  <p className="text-slate-700 dark:text-zinc-300 leading-relaxed font-normal">{rec.problem}</p>
                </div>

                <div className="p-3.5 rounded-xl bg-white dark:bg-black border border-slate-200 dark:border-zinc-800 space-y-1">
                  <p className="font-bold text-blue-600 dark:text-blue-400 uppercase text-[10px] tracking-wider">Why It Matters For Rankings</p>
                  <p className="text-slate-700 dark:text-zinc-300 leading-relaxed font-normal">{rec.whyItMatters}</p>
                </div>
              </div>

              {/* Actionable Solution */}
              <div className="p-4 rounded-xl bg-white dark:bg-black border border-slate-200 dark:border-zinc-800 space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-emerald-600 dark:text-emerald-400 flex items-center space-x-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Step-By-Step Solution</span>
                  </span>

                  <button
                    onClick={() => handleRequestAiCodeFix(rec)}
                    className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition-all shadow-xs"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Generate Framework Fix Code</span>
                  </button>
                </div>

                <p className="text-slate-700 dark:text-zinc-300 leading-relaxed font-normal">{rec.howToFix}</p>

                {rec.codeSnippet && (
                  <div className="pt-2">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] text-slate-500 font-mono font-bold">Implementation Code Snippet</span>
                      <button
                        onClick={() => handleCopy(rec.codeSnippet!, rec.id)}
                        className="flex items-center space-x-1 text-[10px] text-blue-600 dark:text-blue-400 hover:underline font-bold"
                      >
                        {copiedId === rec.id ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedId === rec.id ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                    <pre className="p-3 rounded-lg bg-slate-900 dark:bg-zinc-950 border border-slate-800 dark:border-zinc-800 text-slate-200 font-mono text-[11px] overflow-x-auto">
                      <code>{rec.codeSnippet}</code>
                    </pre>
                  </div>
                )}
              </div>

            </div>
          );
        })}
      </div>

      {/* AI Code Fix Modal */}
      {aiModalRec && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md">
          <div className="w-full max-w-2xl rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-2xl space-y-5 text-slate-900 dark:text-slate-100 max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <div className="flex items-center space-x-2 text-blue-600 dark:text-blue-400 font-bold text-sm">
                <Sparkles className="w-5 h-5" />
                <span>AI Framework Fix Generator</span>
              </div>
              <button
                onClick={() => setAiModalRec(null)}
                className="p-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-1">
              <h4 className="text-base font-bold text-slate-900 dark:text-white">{aiModalRec.title}</h4>
              <p className="text-xs text-slate-500 font-medium">Target domain: <span className="text-blue-600 dark:text-blue-400 font-bold">{domain}</span></p>
            </div>

            {/* Framework Select */}
            <div className="flex items-center space-x-3 text-xs">
              <span className="text-slate-600 dark:text-slate-400 font-bold">Target Stack:</span>
              <select
                value={framework}
                onChange={(e) => {
                  setFramework(e.target.value);
                  handleRequestAiCodeFix(aiModalRec);
                }}
                className="bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-slate-200 px-3 py-1.5 rounded-xl font-bold focus:outline-none focus:border-blue-600"
              >
                <option value="Next.js (App Router)">Next.js (App Router)</option>
                <option value="React Vite (Single Page)">React Vite (Single Page)</option>
                <option value="HTML5 / Vanilla JS">HTML5 / Vanilla JS</option>
                <option value="WordPress / PHP">WordPress / PHP</option>
              </select>
            </div>

            {/* AI Generation State */}
            {isGeneratingAi ? (
              <div className="py-12 text-center space-y-3">
                <Loader2 className="w-8 h-8 text-blue-600 dark:text-blue-400 animate-spin mx-auto" />
                <p className="text-xs text-slate-600 dark:text-slate-300 font-medium">Gemini 3.6 is writing customized {framework} code fix...</p>
              </div>
            ) : aiResponse ? (
              <div className="space-y-4 text-xs">
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 leading-relaxed font-normal">
                  <span className="font-bold text-blue-600 dark:text-blue-400">AI Fix Instructions: </span>
                  {aiResponse.explanation}
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-800 dark:text-slate-300 flex items-center space-x-1">
                      <Code2 className="w-4 h-4 text-emerald-500" />
                      <span>Ready-to-Paste {framework} Snippet</span>
                    </span>
                    <button
                      onClick={() => handleCopy(aiResponse.fixCode, 'modal-code')}
                      className="flex items-center space-x-1 px-2.5 py-1 text-[10px] font-bold rounded bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200"
                    >
                      {copiedId === 'modal-code' ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedId === 'modal-code' ? 'Copied' : 'Copy Fix'}</span>
                    </button>
                  </div>

                  <pre className="p-4 rounded-xl bg-slate-900 border border-slate-800 font-mono text-slate-200 text-xs overflow-x-auto">
                    <code>{aiResponse.fixCode}</code>
                  </pre>
                </div>
              </div>
            ) : null}

          </div>
        </div>
      )}

    </div>
  );
};
