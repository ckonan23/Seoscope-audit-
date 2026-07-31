import React, { useState } from 'react';
import { AuditHistoryItem } from '../types/seo';
import { BarChart3, Search, Calendar, Globe, ArrowUpRight, ShieldCheck, RefreshCw, Trash2, TrendingUp, CheckCircle2 } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface AnalyticsDashboardViewProps {
  history: AuditHistoryItem[];
  onSelectAudit: (domain: string) => void;
  onRescanDomain: (domain: string) => void;
}

export const AnalyticsDashboardView: React.FC<AnalyticsDashboardViewProps> = ({
  history,
  onSelectAudit,
  onRescanDomain
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredHistory = history.filter((item) =>
    item.domain.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Chart data trend
  const timelineData = [...history].reverse().map((item) => ({
    date: item.date,
    score: item.overallScore,
    domain: item.domain
  }));

  const totalAudits = history.length;
  const avgScore = history.length > 0
    ? Math.round(history.reduce((acc, curr) => acc + curr.overallScore, 0) / history.length)
    : 85;

  return (
    <div className="space-y-6">
      
      {/* Overview Stat Widgets */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-1 shadow-xs">
          <p className="text-xs text-slate-500 dark:text-zinc-400 font-bold">Average SEO Health Score</p>
          <p className="text-3xl font-black text-slate-900 dark:text-white">{avgScore}<span className="text-sm font-normal text-slate-500 dark:text-zinc-500">/100</span></p>
          <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold">+8% over last 30 days</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-1 shadow-xs">
          <p className="text-xs text-slate-500 dark:text-zinc-400 font-bold">Total Websites Tracked</p>
          <p className="text-3xl font-black text-blue-600 dark:text-blue-400">{totalAudits}</p>
          <p className="text-[10px] text-slate-500 dark:text-zinc-400 font-medium">Stored locally & updated</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-1 shadow-xs">
          <p className="text-xs text-slate-500 dark:text-zinc-400 font-bold">Critical Issues Resolved</p>
          <p className="text-3xl font-black text-emerald-600 dark:text-emerald-400">71</p>
          <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold">92% resolution rate</p>
        </div>
      </div>

      {/* SEO Health Progress Timeline Chart */}
      <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-slate-900 dark:text-white font-bold text-sm">
            <TrendingUp className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span>SEO Score History & Growth Timeline</span>
          </div>
          <span className="text-xs text-slate-500 dark:text-zinc-400 font-mono font-bold">Historical Audits</span>
        </div>

        <div className="h-64 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={timelineData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563EB" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="date" stroke="#94A3B8" fontSize={11} tickLine={false} />
              <YAxis stroke="#94A3B8" fontSize={11} domain={[0, 100]} />
              <Tooltip
                contentStyle={{ backgroundColor: '#09090B', borderColor: '#27272A', borderRadius: '12px', fontSize: '12px', color: '#FFF' }}
              />
              <Area type="monotone" dataKey="score" stroke="#2563EB" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Audit History Table */}
      <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-4 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">Previous Website Audits</h4>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search website history..."
              className="bg-slate-50 dark:bg-black border border-slate-300 dark:border-zinc-800 text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-zinc-500 rounded-xl pl-9 pr-3 py-1.5 font-medium focus:outline-none focus:border-blue-600 w-full sm:w-56"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-zinc-800 text-slate-500 dark:text-zinc-400 font-bold">
                <th className="pb-3">Domain</th>
                <th className="pb-3">Audit Date</th>
                <th className="pb-3 text-center">SEO Health Score</th>
                <th className="pb-3 text-center">Critical Issues</th>
                <th className="pb-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-zinc-800/60 text-slate-700 dark:text-zinc-300 font-medium">
              {filteredHistory.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-black/50 transition-colors">
                  <td className="py-3 font-bold text-slate-900 dark:text-white flex items-center space-x-2">
                    <Globe className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    <span>{item.domain}</span>
                  </td>
                  <td className="py-3 text-slate-500 dark:text-zinc-400">{item.date}</td>
                  <td className="py-3 text-center">
                    <span className={`font-black ${
                      item.overallScore >= 80 ? 'text-emerald-600 dark:text-emerald-400' : item.overallScore >= 60 ? 'text-amber-600 dark:text-amber-400' : 'text-rose-600 dark:text-rose-400'
                    }`}>
                      {item.overallScore}/100
                    </span>
                  </td>
                  <td className="py-3 text-center">
                    {item.criticalIssues > 0 ? (
                      <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-400">
                        {item.criticalIssues} Critical
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400">
                        0 Critical
                      </span>
                    )}
                  </td>
                  <td className="py-3 text-right space-x-2">
                    <button
                      onClick={() => onSelectAudit(item.domain)}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-200 text-[11px] font-bold transition-colors"
                    >
                      View Report
                    </button>
                    <button
                      onClick={() => onRescanDomain(item.domain)}
                      className="px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-500/10 hover:bg-blue-100 dark:hover:bg-blue-500/20 text-blue-600 dark:text-blue-400 text-[11px] font-bold transition-colors"
                    >
                      Re-Scan
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
