import React from 'react';
import { AuditReport } from '../types/seo';
import { ScoreGauge } from './ScoreGauge';
import { Sparkles, FileText, Download, Share2, RefreshCw, CheckCircle2, AlertTriangle, XCircle, ArrowRight, ShieldCheck, Zap, Globe, ExternalLink } from 'lucide-react';

interface AuditOverviewViewProps {
  report: AuditReport;
  activeSubTab: string;
  setActiveSubTab: (tab: string) => void;
  onRescan: () => void;
  onGoToReport: () => void;
  onGoToRecommendations: () => void;
}

export const AuditOverviewView: React.FC<AuditOverviewViewProps> = ({
  report,
  activeSubTab,
  setActiveSubTab,
  onRescan,
  onGoToReport,
  onGoToRecommendations
}) => {
  const subTabs = [
    { id: 'overview', label: 'Overview Dashboard' },
    { id: 'technical', label: `Technical (${report.technicalChecks.length})` },
    { id: 'content', label: 'Content Analysis' },
    { id: 'ux', label: 'User Experience' },
    { id: 'recommendations', label: `AI Fixes (${report.recommendations.length})` },
    { id: 'competitors', label: 'Competitors' },
    { id: 'report', label: 'Executive Report' },
  ];

  return (
    <div className="space-y-8">
      
      {/* Top Domain Action Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between p-5 rounded-2xl bg-white dark:bg-black border border-slate-200 dark:border-zinc-800 gap-4 shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-xl bg-blue-600 p-0.5 shadow-md shadow-blue-500/20">
            <div className="w-full h-full bg-white dark:bg-black rounded-[10px] flex items-center justify-center">
              <Globe className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">{report.domain}</h2>
              <a
                href={report.url}
                target="_blank"
                rel="noreferrer"
                className="text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 text-xs flex items-center space-x-0.5"
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <p className="text-xs text-slate-500 dark:text-zinc-400">
              Audit Date: <span className="text-slate-700 dark:text-zinc-300 font-semibold">{new Date(report.scannedAt).toLocaleString()}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3 w-full md:w-auto">
          <button
            onClick={onRescan}
            className="flex items-center justify-center space-x-1.5 px-3 py-3 sm:py-2 text-xs font-bold rounded-xl bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-200 border border-slate-200 dark:border-zinc-700 transition-all active:scale-95"
          >
            <RefreshCw className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            <span>Re-Scan Domain</span>
          </button>

          <button
            onClick={onGoToRecommendations}
            className="flex items-center justify-center space-x-1.5 px-3.5 py-3 sm:py-2 text-xs font-bold rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-sm shadow-blue-500/20 transition-all active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>View AI Fixes</span>
          </button>

          <button
            onClick={onGoToReport}
            className="flex items-center justify-center space-x-1.5 px-3.5 py-3 sm:py-2 text-xs font-bold rounded-xl bg-slate-900 dark:bg-zinc-800 hover:bg-slate-800 dark:hover:bg-zinc-700 text-white shadow-sm transition-all active:scale-95"
          >
            <FileText className="w-3.5 h-3.5 text-blue-400" />
            <span>Executive PDF</span>
          </button>
        </div>
      </div>

      {/* Sub-navigation Tabs */}
      <div className="flex items-center space-x-1 overflow-x-auto pb-2 border-b border-slate-200 dark:border-zinc-800 scrollbar-none">
        {subTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveSubTab(tab.id)}
            className={`px-4 py-3 sm:py-2 text-xs font-bold rounded-xl whitespace-nowrap transition-all ${
              activeSubTab === tab.id
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-zinc-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 8 Score Gauges Grid */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">SEO Performance Metrics</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          <ScoreGauge score={report.scores.overall} title="Overall SEO" size="lg" />
          <ScoreGauge score={report.scores.technical} title="Technical" size="sm" />
          <ScoreGauge score={report.scores.performance} title="Performance" size="sm" />
          <ScoreGauge score={report.scores.content} title="Content" size="sm" />
          <ScoreGauge score={report.scores.mobile} title="Mobile" size="sm" />
          <ScoreGauge score={report.scores.ux} title="User Exp." size="sm" />
          <ScoreGauge score={report.scores.accessibility} title="Accessibility" size="sm" />
          <ScoreGauge score={report.scores.domainAuthority} title="Domain Auth." size="sm" />
        </div>
      </div>

      {/* Quick Summary Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-rose-50/80 dark:bg-rose-950/20 border-l-4 border-l-rose-500 border border-slate-200 dark:border-zinc-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-rose-500/20 text-rose-600 dark:text-rose-400">
              <XCircle className="w-5 h-5" />
            </div>
            <div>
              <p className="text-2xl font-black text-rose-600 dark:text-rose-400">{report.criticalCount}</p>
              <p className="text-xs text-slate-700 dark:text-zinc-300 font-bold">Critical Issues Found</p>
            </div>
          </div>
          <button onClick={() => setActiveSubTab('recommendations')} className="text-xs text-rose-600 dark:text-rose-400 hover:underline font-bold flex items-center space-x-1">
            <span>Fix Now</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="p-4 rounded-xl bg-amber-50/80 dark:bg-amber-950/20 border-l-4 border-l-amber-500 border border-slate-200 dark:border-zinc-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-amber-500/20 text-amber-600 dark:text-amber-400">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <p className="text-2xl font-black text-amber-600 dark:text-amber-400">{report.warningCount}</p>
              <p className="text-xs text-slate-700 dark:text-zinc-300 font-bold">Warnings To Review</p>
            </div>
          </div>
          <button onClick={() => setActiveSubTab('technical')} className="text-xs text-amber-600 dark:text-amber-400 hover:underline font-bold flex items-center space-x-1">
            <span>Inspect</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="p-4 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/20 border-l-4 border-l-emerald-500 border border-slate-200 dark:border-zinc-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <p className="text-2xl font-black text-emerald-600 dark:text-emerald-400">{report.passedCount}</p>
              <p className="text-xs text-slate-700 dark:text-zinc-300 font-bold">Checks Passed</p>
            </div>
          </div>
          <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold">100% Verified</span>
        </div>
      </div>

      {/* Executive Summary & AI Action Plan */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Executive Summary Card */}
        <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-black border border-slate-200 dark:border-zinc-800 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-blue-600 dark:text-blue-400 font-bold text-sm">
              <Sparkles className="w-4 h-4" />
              <span>AI Executive Summary</span>
            </div>
            <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
              Gemini 3.6 Synthesis
            </span>
          </div>

          <p className="text-sm text-slate-700 dark:text-zinc-300 leading-relaxed font-normal">
            {report.executiveSummary}
          </p>

          <div className="pt-2 border-t border-slate-200 dark:border-zinc-800">
            <h4 className="text-xs font-bold text-slate-800 dark:text-zinc-200 mb-2">Key Core Web Vitals Snapshot</h4>
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-black border border-slate-200 dark:border-zinc-800">
                <p className="text-slate-500 text-[10px] font-bold uppercase">LCP (Render)</p>
                <p className="text-sm font-black text-blue-600 dark:text-blue-400">{report.uxAnalysis.coreWebVitals.lcp.value}</p>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-black border border-slate-200 dark:border-zinc-800">
                <p className="text-slate-500 text-[10px] font-bold uppercase">CLS (Shift)</p>
                <p className="text-sm font-black text-emerald-600 dark:text-emerald-400">{report.uxAnalysis.coreWebVitals.cls.value}</p>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-black border border-slate-200 dark:border-zinc-800">
                <p className="text-slate-500 text-[10px] font-bold uppercase">INP (Interaction)</p>
                <p className="text-sm font-black text-amber-600 dark:text-amber-400">{report.uxAnalysis.coreWebVitals.inp.value}</p>
              </div>
            </div>
          </div>
        </div>

        {/* AI Strategic Roadmap */}
        <div className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-black border border-slate-200 dark:border-zinc-800 space-y-4 shadow-sm">
          <div className="flex items-center space-x-2 text-blue-600 dark:text-blue-400 font-bold text-sm">
            <ShieldCheck className="w-4 h-4" />
            <span>SEO Improvement Roadmap</span>
          </div>

          <div className="space-y-3">
            {report.aiActionPlan.map((planItem, idx) => (
              <div key={idx} className="flex items-start space-x-3 text-xs text-slate-700 dark:text-zinc-300 bg-slate-50 dark:bg-black p-3 rounded-xl border border-slate-200 dark:border-zinc-800">
                <div className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-[10px] flex-shrink-0 mt-0.5">
                  {idx + 1}
                </div>
                <p className="leading-relaxed font-medium">{planItem}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
