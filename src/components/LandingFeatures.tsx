import React, { useState } from 'react';
import { ShieldCheck, Cpu, Search, Sparkles, BarChart3, Users, CheckCircle2, ArrowRight, Zap, Target, Globe, FileSpreadsheet, Lock } from 'lucide-react';

interface LandingFeaturesProps {
  onStartAudit: () => void;
}

export const LandingFeatures: React.FC<LandingFeaturesProps> = ({ onStartAudit }) => {
  const [monthlyClients, setMonthlyClients] = useState(10);
  const [reportRate, setReportRate] = useState(250);

  const pillars = [
    {
      icon: ShieldCheck,
      title: 'Audit Technique SEO',
      description: 'Analyse instantanée des certificats SSL, balises meta, balises canonicals, robots.txt, sitemaps, indexation et redirections 301.',
      color: 'from-purple-500 to-indigo-500'
    },
    {
      icon: Cpu,
      title: 'Moteur de Contenu IA',
      description: 'Évalue la lisibilité, l\'intention de recherche des mots-clés, les grappes thématiques manquantes et la densité de conversion des CTA.',
      color: 'from-violet-500 to-purple-500'
    },
    {
      icon: Zap,
      title: 'Core Web Vitals & Vitesse',
      description: 'Tests en temps réel des métriques LCP, CLS, INP, TTFB et optimisation d\'images avec guides de correction pas-à-pas.',
      color: 'from-indigo-500 to-violet-500'
    },
    {
      icon: Users,
      title: 'Analyse Concurrentielle',
      description: 'Comparez votre domaine côte à côte avec jusqu\'à 3 concurrents pour découvrir les opportunités de mots-clés à forte conversion.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Target,
      title: 'Moteur de Recommandation IA',
      description: 'Priorise les problèmes en Critiques, Importants, Gains Rapides et Opportunités avec des extraits de code prêts à copier-coller.',
      color: 'from-emerald-500 to-teal-500'
    },
    {
      icon: FileSpreadsheet,
      title: 'Rapports PDF Agence',
      description: 'Générez des rapports exécutifs PDF personnalisables en marque blanche avec le logo de votre agence.',
      color: 'from-amber-500 to-orange-500'
    }
  ];

  const estimatedAgencyRevenue = monthlyClients * reportRate;

  return (
    <div className="bg-slate-50 dark:bg-black text-slate-900 dark:text-white py-16 sm:py-24 space-y-24 border-t border-slate-200 dark:border-zinc-800 transition-colors">
      
      {/* Pillars Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">Tout ce dont vous avez besoin pour être N°1</h2>
          <p className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Intelligence SEO Complète Propulsée par Gemini 3.6
          </p>
          <p className="text-slate-600 dark:text-zinc-400 text-sm sm:text-base">
            Remplacez les outils SEO complexes par une plateforme unifiée qui vous fournit des recommandations claires et concrètes en quelques secondes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="group relative p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200/90 dark:border-zinc-800 hover:border-blue-500/50 dark:hover:border-blue-500/50 transition-all hover:-translate-y-1 shadow-xs hover:shadow-md"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform shadow-md shadow-blue-500/20 text-white">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mb-2">{pillar.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed font-normal">{pillar.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Agency ROI Calculator Interactive Widget */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <span className="px-3 py-1 text-xs font-bold rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800/60">
                CALCULATEUR DE REVENUS AGENCE
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                Estimez la croissance de votre chiffre d'affaires avec SEOScope
              </h3>
              <p className="text-slate-600 dark:text-zinc-400 text-sm">
                Proposez des audits SEO en marque blanche à vos prospects et convertissez jusqu'à 3x plus vite grâce à des rapports PDF exécutifs.
              </p>

              <div className="space-y-4 pt-2">
                <div>
                  <div className="flex justify-between text-xs font-bold mb-2 text-slate-700 dark:text-zinc-300">
                    <span>Audits livrés par mois :</span>
                    <span className="text-blue-600 dark:text-blue-400 font-extrabold">{monthlyClients} Audits Clients</span>
                  </div>
                  <input
                    type="range"
                    min="2"
                    max="50"
                    value={monthlyClients}
                    onChange={(e) => setMonthlyClients(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold mb-2 text-slate-700 dark:text-zinc-300">
                    <span>Tarif moyen facturé par audit :</span>
                    <span className="text-blue-600 dark:text-blue-400 font-extrabold">{reportRate} € / Rapport</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="1000"
                    step="25"
                    value={reportRate}
                    onChange={(e) => setReportRate(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-slate-50 dark:bg-black border border-slate-200 dark:border-zinc-800 rounded-2xl p-6 text-center space-y-4">
              <p className="text-xs uppercase tracking-wider font-bold text-slate-500 dark:text-zinc-400">Revenu Mensuel Estimé de l'Agence</p>
              <p className="text-4xl sm:text-5xl font-black text-blue-600 dark:text-blue-400">
                {estimatedAgencyRevenue.toLocaleString()} €
                <span className="text-sm font-normal text-slate-400 dark:text-zinc-500"> / mois</span>
              </p>
              <div className="pt-2 border-t border-slate-200 dark:border-zinc-800/80 text-xs text-slate-500 dark:text-zinc-400 space-y-1">
                <p className="flex items-center justify-center space-x-1.5 text-emerald-600 dark:text-emerald-400 font-bold">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Coût sur SEOScope : 0 € / 100% Gratuit</span>
                </p>
                <p className="font-semibold text-slate-700 dark:text-zinc-300">Accès illimité à toutes les fonctionnalités IA</p>
              </div>

              <button
                onClick={onStartAudit}
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md shadow-blue-500/25 transition-all"
              >
                Générer des Rapports Clients
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* Feature Comparison Matrix */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">Pourquoi les Agences Choisissent SEOScope</h2>
          <p className="text-slate-600 dark:text-zinc-400 text-sm mt-2 font-medium">Passez à la vitesse supérieure avec une plateforme d'IA moderne et ultra-rapide.</p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xl">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-black text-slate-700 dark:text-zinc-300 font-bold">
                <th className="p-4 sm:p-5">Fonctionnalités</th>
                <th className="p-4 sm:p-5 text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-950/20 border-x border-slate-200 dark:border-zinc-800">SEOScope AI</th>
                <th className="p-4 sm:p-5 text-slate-400 dark:text-zinc-500">Outils SEO Traditionnels</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-zinc-800/80 text-slate-700 dark:text-zinc-300">
              <tr>
                <td className="p-4 font-bold text-slate-900 dark:text-white">Moteur de Recommandation IA</td>
                <td className="p-4 text-emerald-600 dark:text-emerald-400 font-bold bg-blue-50/50 dark:bg-blue-950/20 border-x border-slate-200 dark:border-zinc-800 flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Corrections de Code Automatisées Gemini 3.6</span>
                </td>
                <td className="p-4 text-slate-400 dark:text-zinc-500">Descriptions textuelles basiques</td>
              </tr>
              <tr>
                <td className="p-4 font-bold text-slate-900 dark:text-white">Vitesse d'Exécution de l'Audit</td>
                <td className="p-4 text-emerald-600 dark:text-emerald-400 font-bold bg-blue-50/50 dark:bg-blue-950/20 border-x border-slate-200 dark:border-zinc-800 flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Moins de 10 Secondes</span>
                </td>
                <td className="p-4 text-slate-400 dark:text-zinc-500">2 à 10 minutes par analyse</td>
              </tr>
              <tr>
                <td className="p-4 font-bold text-slate-900 dark:text-white">Rapports PDF en Marque Blanche</td>
                <td className="p-4 text-emerald-600 dark:text-emerald-400 font-bold bg-blue-50/50 dark:bg-blue-950/20 border-x border-slate-200 dark:border-zinc-800 flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>100% Gratuit & Illimité</span>
                </td>
                <td className="p-4 text-slate-400 dark:text-zinc-500">Plan Entreprise requis (249€/mois+)</td>
              </tr>
              <tr>
                <td className="p-4 font-bold text-slate-900 dark:text-white">Analyse des Écarts Concurrentiels</td>
                <td className="p-4 text-emerald-600 dark:text-emerald-400 font-bold bg-blue-50/50 dark:bg-blue-950/20 border-x border-slate-200 dark:border-zinc-800 flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Radar Multi-Domaines Instantané</span>
                </td>
                <td className="p-4 text-slate-400 dark:text-zinc-500">Configuration manuelle complexe</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* CTA Bottom Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl blue-gradient-card p-8 sm:p-12 text-center text-white shadow-2xl relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">Prêt à Dominer les Résultats de Recherche ?</h2>
            <p className="text-blue-100 text-sm sm:text-base font-medium">
              Lancez votre premier audit SEO IA en moins de 10 secondes. Entièrement gratuit.
            </p>
            <button
              onClick={onStartAudit}
              className="px-8 py-4 rounded-xl bg-slate-900 dark:bg-black hover:bg-slate-800 text-white font-extrabold text-sm shadow-xl transition-all hover:scale-105 active:scale-95 inline-flex items-center space-x-2"
            >
              <span>Analyser Votre Site Maintenant</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

    </div>
  );
};
