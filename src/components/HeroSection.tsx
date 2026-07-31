import React, { useState } from 'react';
import { Search, Sparkles, ArrowRight, ShieldCheck, Zap, BarChart2, CheckCircle2, Globe, TrendingUp, Cpu } from 'lucide-react';

interface HeroSectionProps {
  onAnalyze: (url: string) => void;
  isLoading: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onAnalyze, isLoading }) => {
  const [url, setUrl] = useState('');

  const sampleDomains = [
    { name: 'stripe.com', label: 'Fintech Leader' },
    { name: 'shopify.com', label: 'E-commerce' },
    { name: 'linear.app', label: 'Plateforme SaaS' },
    { name: 'target.com', label: 'Commerce' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim()) {
      onAnalyze(url.trim());
    }
  };

  return (
    <section className="relative overflow-hidden py-8 md:py-24 bg-slate-50 dark:bg-black text-slate-900 dark:text-white transition-colors">
      {/* Background subtle ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-blue-500/10 dark:bg-blue-600/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[300px] bg-indigo-500/10 dark:bg-indigo-600/10 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          
          {/* Left Column: Headline & Input */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/60 text-blue-600 dark:text-blue-400 text-[10px] sm:text-xs font-bold shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span>Dernière intégration IA Gemini 3.6 disponible</span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.12]">
              Boostez vos classements <br className="hidden sm:inline" />
              <span className="text-blue-600 dark:text-blue-500">
                grâce à l'IA.
              </span>
            </h1>

            <p className="text-xs sm:text-lg text-slate-600 dark:text-zinc-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Améliorez la visibilité de votre site web sans effort grâce à notre technologie d'IA intelligente et nos outils d'optimisation SEO faciles à prendre en main.
            </p>

            {/* URL Search Box */}
            <form onSubmit={handleSubmit} className="w-full max-w-xl mx-auto lg:mx-0 mt-4 sm:mt-6">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center p-1.5 sm:p-2 rounded-2xl bg-white dark:bg-zinc-900/90 border border-slate-200/90 dark:border-zinc-800 shadow-xl focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-600/20 transition-all gap-1.5 sm:gap-2">
                <div className="flex items-center flex-grow pl-2">
                  <div className="text-blue-600 dark:text-blue-400 flex-shrink-0">
                    <Globe className="w-5 h-5" />
                  </div>
                  <input
                    type="text"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="Entrez l'URL de votre site (ex: stripe.com)..."
                    className="w-full bg-transparent px-3 py-2.5 sm:py-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-zinc-500 focus:outline-none font-medium"
                    disabled={isLoading}
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex items-center justify-center space-x-2 px-6 py-3.5 sm:py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-black text-sm shadow-md shadow-blue-500/25 transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-50 whitespace-nowrap"
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Analyse...</span>
                    </>
                  ) : (
                    <>
                      <span>Analyser gratuitement</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Sample domains */}
            <div className="pt-1 sm:pt-2">
              <p className="text-[10px] sm:text-xs text-slate-500 dark:text-zinc-400 mb-2 font-semibold">Ou essayez avec un exemple instantané :</p>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-1.5 sm:gap-2">
                {sampleDomains.map((sample) => (
                  <button
                    key={sample.name}
                    onClick={() => {
                      setUrl(sample.name);
                      onAnalyze(sample.name);
                    }}
                    disabled={isLoading}
                    className="flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 hover:border-blue-500 dark:hover:border-blue-500 text-[10px] sm:text-xs text-slate-700 dark:text-zinc-300 transition-all shadow-xs font-medium"
                  >
                    <span className="font-bold text-blue-600 dark:text-blue-400">{sample.name}</span>
                    <span className="text-[9px] text-slate-400 dark:text-zinc-500 font-normal hidden sm:inline">({sample.label})</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Trust points */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-4 sm:pt-6 border-t border-slate-200 dark:border-zinc-800/80 max-w-xl mx-auto lg:mx-0">
              <div className="text-center lg:text-left">
                <p className="text-lg sm:text-2xl font-black text-slate-900 dark:text-white">100+</p>
                <p className="text-[9px] sm:text-xs text-slate-500 dark:text-zinc-400 font-medium">Contrôles SEO</p>
              </div>
              <div className="text-center lg:text-left">
                <p className="text-lg sm:text-2xl font-black text-slate-900 dark:text-white">4.9/5</p>
                <p className="text-[9px] sm:text-xs text-slate-500 dark:text-zinc-400 font-medium">Avis Clients</p>
              </div>
              <div className="text-center lg:text-left">
                <p className="text-lg sm:text-2xl font-black text-blue-600 dark:text-blue-400">Gemini 3.6</p>
                <p className="text-[9px] sm:text-xs text-slate-500 dark:text-zinc-400 font-medium">Moteur IA</p>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive SaaS Result Mockup */}
          <div className="lg:col-span-5 mt-4 lg:mt-0">
            <div className="relative rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 sm:p-5 shadow-xl sm:shadow-2xl backdrop-blur-xl">
              {/* Mockup Header Bar */}
              <div className="flex items-center justify-between pb-3 sm:pb-4 mb-3 sm:mb-4 border-b border-slate-200 dark:border-zinc-800">
                <div className="flex items-center space-x-1.5 sm:space-x-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <span className="text-[9px] sm:text-xs text-slate-400 dark:text-zinc-400 pl-1 sm:pl-2 font-mono truncate max-w-[120px] sm:max-w-none">seoscope.app/audit/stripe.com</span>
                </div>
                <span className="px-1.5 py-0.5 text-[8px] sm:text-[10px] font-bold rounded bg-emerald-50 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/30">
                  IA DIRECT
                </span>
              </div>

              {/* Main Gauge Showcase */}
              <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-3 sm:mb-4">
                <div className="p-3 sm:p-4 rounded-xl bg-slate-50 dark:bg-black border border-slate-200 dark:border-zinc-800 text-center">
                  <p className="text-[9px] sm:text-xs text-slate-500 dark:text-zinc-400 font-bold uppercase tracking-wider">Score SEO</p>
                  <p className="text-2xl sm:text-3xl font-black text-emerald-600 dark:text-emerald-400 mt-1">92<span className="text-xs sm:text-sm font-normal text-slate-400 dark:text-zinc-500">/100</span></p>
                  <div className="mt-2 w-full bg-slate-200 dark:bg-zinc-800 h-1 sm:h-1.5 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 h-full w-[92%]" />
                  </div>
                  <p className="text-[8px] sm:text-[10px] text-emerald-600 dark:text-emerald-400 mt-1 font-bold">+14% vs M-1</p>
                </div>

                <div className="p-3 sm:p-4 rounded-xl bg-slate-50 dark:bg-black border border-slate-200 dark:border-zinc-800 text-center">
                  <p className="text-[9px] sm:text-xs text-slate-500 dark:text-zinc-400 font-bold uppercase tracking-wider">Vitesse (LCP)</p>
                  <p className="text-2xl sm:text-3xl font-black text-blue-600 dark:text-blue-400 mt-1">1.8s</p>
                  <div className="mt-2 w-full bg-slate-200 dark:bg-zinc-800 h-1 sm:h-1.5 rounded-full overflow-hidden">
                    <div className="bg-blue-600 h-full w-[85%]" />
                  </div>
                  <p className="text-[8px] sm:text-[10px] text-blue-600 dark:text-blue-400 mt-1 font-bold">Validé Google</p>
                </div>
              </div>

              {/* AI Recommendation Snippet */}
              <div className="space-y-2">
                <p className="text-[10px] sm:text-xs font-bold text-slate-800 dark:text-zinc-200 flex items-center justify-between">
                  <span>Recommandations IA</span>
                  <span className="text-[9px] sm:text-[10px] text-blue-600 dark:text-blue-400 font-bold">3 Prioritaires</span>
                </p>

                <div className="p-2 sm:p-3 rounded-xl bg-rose-50/80 dark:bg-rose-950/20 border-l-4 border-l-rose-500 border border-slate-200 dark:border-zinc-800 flex items-start space-x-2 sm:space-x-3">
                  <div className="p-1 sm:p-1.5 rounded-lg bg-rose-500/20 text-rose-600 dark:text-rose-400 mt-0.5">
                    <Zap className="w-3.5 h-3.5" />
                  </div>
                  <div className="text-[11px] sm:text-xs space-y-0.5 leading-tight">
                    <p className="font-bold text-slate-900 dark:text-white">Méta Description Manquante</p>
                    <p className="text-[10px] sm:text-[11px] text-slate-600 dark:text-zinc-400">Clics estimés : +28% sur Google.</p>
                  </div>
                </div>

                <div className="p-2 sm:p-3 rounded-xl bg-blue-50/80 dark:bg-blue-950/20 border-l-4 border-l-blue-500 border border-slate-200 dark:border-zinc-800 flex items-start space-x-2 sm:space-x-3">
                  <div className="p-1 sm:p-1.5 rounded-lg bg-blue-500/20 text-blue-600 dark:text-blue-400 mt-0.5">
                    <Cpu className="w-3.5 h-3.5" />
                  </div>
                  <div className="text-[11px] sm:text-xs space-y-0.5 leading-tight">
                    <p className="font-bold text-slate-900 dark:text-white">Balisage JSON-LD Schema</p>
                    <p className="text-[10px] sm:text-[11px] text-slate-600 dark:text-zinc-400">Permet d'afficher des FAQ enrichies.</p>
                  </div>
                </div>
              </div>

              {/* Decorative floating badge */}
              <div className="absolute -bottom-3 -right-3 sm:-bottom-4 sm:-right-4 bg-blue-600 text-white p-2 sm:p-3 rounded-xl shadow-xl flex items-center space-x-1 sm:space-x-2 text-[10px] sm:text-xs font-bold">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>Rang #1 Potentiel</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
