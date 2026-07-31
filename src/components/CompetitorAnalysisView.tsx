import React, { useState } from 'react';
import { CompetitorData } from '../types/seo';
import { Users, Search, ArrowRight, ShieldCheck, TrendingUp, Sparkles, CheckCircle2, XCircle, Plus, Trash2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

interface CompetitorAnalysisViewProps {
  myDomain: string;
  myScore: number;
  competitors: CompetitorData[];
  onAddCompetitor: (domain: string) => void;
}

export const CompetitorAnalysisView: React.FC<CompetitorAnalysisViewProps> = ({
  myDomain,
  myScore,
  competitors,
  onAddCompetitor
}) => {
  const [newCompetitorUrl, setNewCompetitorUrl] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (newCompetitorUrl.trim()) {
      onAddCompetitor(newCompetitorUrl.trim());
      setNewCompetitorUrl('');
    }
  };

  // Prepare chart data
  const chartData = [
    { name: myDomain.split('.')[0], score: myScore, fill: '#06B6D4' },
    ...competitors.map((c) => ({
      name: c.domain.split('.')[0],
      score: c.overallScore,
      fill: '#6366F1'
    }))
  ];

  return (
    <div className="space-y-6">
      
      {/* Header & Competitor URL Input */}
      <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-4 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-blue-600 dark:text-blue-400 font-bold text-sm">
              <Users className="w-5 h-5" />
              <span>Competitor SEO Benchmark Engine</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1 font-medium">
              Compare <span className="text-blue-600 dark:text-blue-400 font-bold">{myDomain}</span> against niche rivals to uncover keyword gaps and ranking opportunities.
            </p>
          </div>

          <form onSubmit={handleAdd} className="flex items-center space-x-2 w-full md:w-auto">
            <input
              type="text"
              value={newCompetitorUrl}
              onChange={(e) => setNewCompetitorUrl(e.target.value)}
              placeholder="Add competitor URL (e.g. rival.com)..."
              className="bg-slate-50 dark:bg-black border border-slate-300 dark:border-zinc-800 text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-zinc-500 rounded-xl px-3 py-2 font-medium focus:outline-none focus:border-blue-600 w-full sm:w-64"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center space-x-1 whitespace-nowrap shadow-xs"
            >
              <Plus className="w-4 h-4" />
              <span>Add Rival</span>
            </button>
          </form>
        </div>
      </div>

      {/* Side-by-Side Chart Benchmark */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Score Bar Chart */}
        <div className="lg:col-span-6 p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-4 shadow-sm">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2">
            <TrendingUp className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span>SEO Health Score Comparison</span>
          </h4>

          <div className="h-60 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#94A3B8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94A3B8" fontSize={11} domain={[0, 100]} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#09090B', borderColor: '#27272A', borderRadius: '12px', fontSize: '12px', color: '#FFF' }}
                />
                <Bar dataKey="score" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Rival Summary Cards */}
        <div className="lg:col-span-6 space-y-3">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">Tracked Competitor Profiles</h4>

          {competitors.map((comp, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 flex items-center justify-between shadow-xs">
              <div className="space-y-1">
                <p className="text-sm font-bold text-slate-900 dark:text-white">{comp.domain}</p>
                <div className="flex items-center space-x-3 text-xs text-slate-500 dark:text-zinc-400 font-medium">
                  <span>Est. Traffic: <strong className="text-slate-800 dark:text-zinc-200">{comp.organicTrafficEst.toLocaleString()}/mo</strong></span>
                  <span>Backlinks: <strong className="text-slate-800 dark:text-zinc-200">{comp.backlinksEst.toLocaleString()}</strong></span>
                </div>
              </div>

              <div className="text-right">
                <span className="text-xl font-black text-blue-600 dark:text-blue-400">{comp.overallScore}</span>
                <p className="text-[10px] text-slate-500 font-bold">SEO Score</p>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Competitor Strengths vs Weaknesses Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {competitors.map((comp, idx) => (
          <div key={idx} className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-4 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-zinc-800 pb-3">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">{comp.domain} SEO Profile</h4>
              <span className="px-2.5 py-1 text-[10px] font-bold rounded-lg bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-500/20">
                {comp.rankingKeywordsCount} Ranking Keywords
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <p className="font-bold text-emerald-600 dark:text-emerald-400 mb-1.5 flex items-center space-x-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Competitor Strengths</span>
                </p>
                <ul className="space-y-1 text-slate-700 dark:text-zinc-300 pl-4 list-disc font-medium">
                  {comp.strengths.map((s, i) => <li key={i}>{s}</li>)}
                </ul>
              </div>

              <div className="pt-2 border-t border-slate-200 dark:border-zinc-800">
                <p className="font-bold text-rose-600 dark:text-rose-400 mb-1.5 flex items-center space-x-1">
                  <XCircle className="w-3.5 h-3.5" />
                  <span>Competitor Weaknesses (Your Target)</span>
                </p>
                <ul className="space-y-1 text-slate-700 dark:text-zinc-300 pl-4 list-disc font-medium">
                  {comp.weaknesses.map((w, i) => <li key={i}>{w}</li>)}
                </ul>
              </div>

              <div className="pt-2 border-t border-slate-200 dark:border-zinc-800">
                <p className="font-bold text-indigo-600 dark:text-indigo-400 mb-1.5">Keyword Gap Opportunities:</p>
                <div className="flex flex-wrap gap-1.5">
                  {comp.keywordGaps.map((gap, i) => (
                    <span key={i} className="px-2 py-1 text-[10px] font-bold rounded bg-slate-100 dark:bg-black border border-slate-200 dark:border-zinc-800 text-blue-600 dark:text-blue-300">
                      {gap}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
