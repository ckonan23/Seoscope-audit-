import React from 'react';
import { UxAnalysisData } from '../types/seo';
import { Smartphone, Monitor, Gauge, ShieldAlert, CheckCircle2, Zap, Layout, Eye, MousePointer } from 'lucide-react';

interface UxAnalysisViewProps {
  uxData: UxAnalysisData;
  domain: string;
}

export const UxAnalysisView: React.FC<UxAnalysisViewProps> = ({ uxData, domain }) => {
  const getCwvStatusBadge = (status: 'good' | 'needs_improvement' | 'poor') => {
    if (status === 'good') return <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">Good</span>;
    if (status === 'needs_improvement') return <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-amber-500/20 text-amber-400 border border-amber-500/30">Needs Improvement</span>;
    return <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-rose-500/20 text-rose-400 border border-rose-500/30">Poor</span>;
  };

  return (
    <div className="space-y-6">
      
      {/* Device Performance Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 flex items-center justify-between shadow-xs">
          <div className="space-y-1">
            <div className="flex items-center space-x-2 text-xs text-slate-500 dark:text-zinc-400 font-bold">
              <Smartphone className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span>Mobile Experience Score</span>
            </div>
            <p className="text-3xl font-black text-slate-900 dark:text-white">{uxData.mobileScore}<span className="text-sm font-normal text-slate-500 dark:text-zinc-500">/100</span></p>
            <p className="text-xs text-slate-500 dark:text-zinc-400 font-medium">Viewport configured & responsive touch layout</p>
          </div>
          <div className="w-16 h-16 rounded-2xl bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400 text-xl font-black">
            {uxData.mobileScore}%
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 flex items-center justify-between shadow-xs">
          <div className="space-y-1">
            <div className="flex items-center space-x-2 text-xs text-slate-500 dark:text-zinc-400 font-bold">
              <Monitor className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span>Desktop Experience Score</span>
            </div>
            <p className="text-3xl font-black text-slate-900 dark:text-white">{uxData.desktopScore}<span className="text-sm font-normal text-slate-500 dark:text-zinc-500">/100</span></p>
            <p className="text-xs text-slate-500 dark:text-zinc-400 font-medium">Optimized layout grid & typography hierarchy</p>
          </div>
          <div className="w-16 h-16 rounded-2xl bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 text-xl font-black">
            {uxData.desktopScore}%
          </div>
        </div>
      </div>

      {/* Core Web Vitals Cards */}
      <div className="space-y-3">
        <div className="flex items-center space-x-2 text-slate-900 dark:text-white font-bold text-sm">
          <Gauge className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          <span>Core Web Vitals Lab Benchmarks (Google Chrome UX Report)</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          
          <div className="p-4 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-2 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 dark:text-zinc-400">LCP</span>
              {getCwvStatusBadge(uxData.coreWebVitals.lcp.status)}
            </div>
            <p className="text-2xl font-black text-slate-900 dark:text-white">{uxData.coreWebVitals.lcp.value}</p>
            <p className="text-[10px] font-medium text-slate-500 dark:text-zinc-400">Largest Contentful Paint (Goal &lt; 2.5s)</p>
          </div>

          <div className="p-4 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-2 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 dark:text-zinc-400">CLS</span>
              {getCwvStatusBadge(uxData.coreWebVitals.cls.status)}
            </div>
            <p className="text-2xl font-black text-slate-900 dark:text-white">{uxData.coreWebVitals.cls.value}</p>
            <p className="text-[10px] font-medium text-slate-500 dark:text-zinc-400">Cumulative Layout Shift (Goal &lt; 0.1)</p>
          </div>

          <div className="p-4 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-2 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 dark:text-zinc-400">INP</span>
              {getCwvStatusBadge(uxData.coreWebVitals.inp.status)}
            </div>
            <p className="text-2xl font-black text-slate-900 dark:text-white">{uxData.coreWebVitals.inp.value}</p>
            <p className="text-[10px] font-medium text-slate-500 dark:text-zinc-400">Interaction to Next Paint (Goal &lt; 200ms)</p>
          </div>

          <div className="p-4 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-2 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 dark:text-zinc-400">FCP</span>
              {getCwvStatusBadge(uxData.coreWebVitals.fcp.status)}
            </div>
            <p className="text-2xl font-black text-slate-900 dark:text-white">{uxData.coreWebVitals.fcp.value}</p>
            <p className="text-[10px] font-medium text-slate-500 dark:text-zinc-400">First Contentful Paint (Goal &lt; 1.8s)</p>
          </div>

          <div className="p-4 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-2 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 dark:text-zinc-400">TTFB</span>
              {getCwvStatusBadge(uxData.coreWebVitals.ttfb.status)}
            </div>
            <p className="text-2xl font-black text-slate-900 dark:text-white">{uxData.coreWebVitals.ttfb.value}</p>
            <p className="text-[10px] font-medium text-slate-500 dark:text-zinc-400">Time To First Byte (Goal &lt; 800ms)</p>
          </div>

        </div>
      </div>

      {/* UX Issues & Conversion Opportunities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-4 shadow-sm">
          <div className="flex items-center space-x-2 text-rose-600 dark:text-rose-400 font-bold text-sm">
            <ShieldAlert className="w-4 h-4" />
            <span>User Experience & Mobile Defects</span>
          </div>

          <div className="space-y-2.5">
            {uxData.uxIssues.map((issue, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-slate-50 dark:bg-black border border-slate-200 dark:border-zinc-800 text-xs text-slate-700 dark:text-zinc-300 leading-relaxed font-medium">
                {issue}
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-4 shadow-sm">
          <div className="flex items-center space-x-2 text-emerald-600 dark:text-emerald-400 font-bold text-sm">
            <Zap className="w-4 h-4" />
            <span>Conversion Rate Optimization Opportunities</span>
          </div>

          <div className="space-y-2.5">
            {uxData.conversionOpportunities.map((opp, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-slate-50 dark:bg-black border border-slate-200 dark:border-zinc-800 text-xs text-slate-700 dark:text-zinc-300 leading-relaxed font-medium flex items-start space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>{opp}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
