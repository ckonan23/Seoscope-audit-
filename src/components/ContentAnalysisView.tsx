import React from 'react';
import { ContentAnalysisData } from '../types/seo';
import { FileText, Sparkles, Search, CheckCircle2, AlertCircle, ArrowUpRight, Target, Type, BookOpen } from 'lucide-react';

interface ContentAnalysisViewProps {
  contentData: ContentAnalysisData;
  domain: string;
}

export const ContentAnalysisView: React.FC<ContentAnalysisViewProps> = ({ contentData, domain }) => {
  return (
    <div className="space-y-6">
      
      {/* Overview Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-1 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 dark:text-zinc-400 text-xs font-bold">
            <span>Content Score</span>
            <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white">{contentData.qualityScore}/100</p>
          <p className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">High Quality Assessment</p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-1 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 dark:text-zinc-400 text-xs font-bold">
            <span>Readability</span>
            <BookOpen className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          </div>
          <p className="text-sm font-black text-slate-900 dark:text-white truncate mt-1">{contentData.readabilityGrade}</p>
          <p className="text-[10px] font-medium text-slate-500 dark:text-zinc-400">Optimal for target persona</p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-1 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 dark:text-zinc-400 text-xs font-bold">
            <span>Word Count</span>
            <Type className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white">{contentData.wordCount.toLocaleString()}</p>
          <p className="text-[10px] font-medium text-slate-500 dark:text-zinc-400">Words on primary landing page</p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-1 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 dark:text-zinc-400 text-xs font-bold">
            <span>Search Intent</span>
            <Target className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <p className="text-2xl font-black text-emerald-600 dark:text-emerald-400">{contentData.searchIntentMatch}</p>
          <p className="text-[10px] font-medium text-slate-500 dark:text-zinc-400">Commercial Intent Match</p>
        </div>
      </div>

      {/* Headings Structure & Keyword Density Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Headings Hierarchy Tree */}
        <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-zinc-800 pb-3">
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">Heading Structure (H1 - H3)</h4>
              <p className="text-xs text-slate-500 dark:text-zinc-400 font-medium">Evaluates document semantic hierarchy on {domain}</p>
            </div>
            <span className="px-2.5 py-1 text-[10px] font-bold rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              {contentData.headingStructureValid ? 'VALID HIERARCHY' : 'NEEDS ATTENTION'}
            </span>
          </div>

          <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
            {contentData.headingsList.map((h, i) => (
              <div
                key={i}
                className={`flex items-center space-x-2 p-2.5 rounded-xl border text-xs font-mono ${
                  h.level === 'H1'
                    ? 'bg-blue-50/80 dark:bg-blue-500/10 border-blue-200 dark:border-blue-500/30 text-blue-700 dark:text-blue-300 font-bold ml-0'
                    : h.level === 'H2'
                    ? 'bg-slate-50 dark:bg-black border-slate-200 dark:border-zinc-800 text-slate-800 dark:text-zinc-200 ml-4 font-semibold'
                    : 'bg-slate-50/50 dark:bg-black/60 border-slate-200 dark:border-zinc-800/60 text-slate-600 dark:text-zinc-400 ml-8'
                }`}
              >
                <span className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-zinc-800 text-[10px] font-bold text-slate-700 dark:text-zinc-300">{h.level}</span>
                <span className="truncate">{h.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Keyword Density Table */}
        <div className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-4 shadow-sm">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">Top Keyword Frequency & Density</h4>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-zinc-800 text-slate-500 dark:text-zinc-400 font-bold">
                  <th className="pb-2">Keyword</th>
                  <th className="pb-2 text-center">Count</th>
                  <th className="pb-2 text-right">Density</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-zinc-800/60 text-slate-700 dark:text-zinc-300">
                {contentData.keywordDensity.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-black/50">
                    <td className="py-2.5 font-bold text-blue-600 dark:text-blue-400">{item.word}</td>
                    <td className="py-2.5 text-center font-mono font-bold">{item.count}</td>
                    <td className="py-2.5 text-right font-mono font-bold text-emerald-600 dark:text-emerald-400">{item.densityPercentage}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* Missing Keyword Opportunities & AI Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Missing Topics */}
        <div className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-4 shadow-sm">
          <div className="flex items-center space-x-2 text-amber-600 dark:text-amber-400 font-bold text-sm">
            <Search className="w-4 h-4" />
            <span>Missing Topic Opportunities</span>
          </div>

          <p className="text-xs text-slate-500 dark:text-zinc-400 font-medium">High-intent search terms missing from your main page content:</p>

          <div className="flex flex-wrap gap-2">
            {contentData.missingKeywords.map((kw, idx) => (
              <span key={idx} className="px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-black border border-slate-200 dark:border-zinc-800 text-xs font-bold text-slate-800 dark:text-zinc-200 flex items-center space-x-1 hover:border-blue-500/50">
                <span>{kw}</span>
                <ArrowUpRight className="w-3 h-3 text-blue-600 dark:text-blue-400" />
              </span>
            ))}
          </div>
        </div>

        {/* Content Action Plan */}
        <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-4 shadow-sm">
          <div className="flex items-center space-x-2 text-blue-600 dark:text-blue-400 font-bold text-sm">
            <Sparkles className="w-4 h-4" />
            <span>AI Content Optimization Checklist</span>
          </div>

          <div className="space-y-2.5">
            {contentData.contentSuggestions.map((sug, idx) => (
              <div key={idx} className="flex items-start space-x-3 text-xs text-slate-700 dark:text-zinc-300 bg-slate-50 dark:bg-black/70 p-3 rounded-xl border border-slate-200 dark:border-zinc-800 font-medium">
                <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">{sug}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
