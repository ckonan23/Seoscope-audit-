import React from 'react';
import { ShieldCheck, Heart, Sparkles, Globe } from 'lucide-react';

interface FooterProps {
  onSelectView: (view: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectView }) => {
  return (
    <footer className="border-t border-slate-200 dark:border-zinc-800 bg-white dark:bg-black text-slate-500 dark:text-zinc-400 text-xs py-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="space-y-3">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => onSelectView('landing')}>
              <div className="w-8 h-8 rounded-lg bg-blue-600 p-0.5 flex items-center justify-center shadow-xs">
                <ShieldCheck className="w-5 h-5 text-white" />
              </div>
              <span className="font-black text-lg text-slate-900 dark:text-white">SEOScope<span className="text-blue-600 dark:text-blue-500">.AI</span></span>
            </div>
            <p className="text-slate-500 dark:text-zinc-400 text-xs leading-relaxed font-medium">
              Plateforme SaaS d'audit et d'optimisation SEO alimentée par l'IA. Détectez les problèmes techniques, analysez vos contenus et propulsez votre site en N°1.
            </p>
          </div>

          <div>
            <h4 className="text-slate-900 dark:text-white font-bold mb-3">Vues de la Plateforme</h4>
            <ul className="space-y-2 font-medium">
              <li><button onClick={() => onSelectView('audit')} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Studio d'Audit SEO</button></li>
              <li><button onClick={() => onSelectView('competitors')} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Analyse Concurrentielle</button></li>
              <li><button onClick={() => onSelectView('analytics')} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Historique Analytics</button></li>
              <li><button onClick={() => onSelectView('reports')} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Générateur PDF Marque Blanche</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-slate-900 dark:text-white font-bold mb-3">Accès à la Plateforme</h4>
            <ul className="space-y-2 font-medium">
              <li><span className="text-emerald-600 dark:text-emerald-400 font-bold">Accès 100% Gratuit & Illimité</span></li>
              <li><a href="#features" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Calculateur ROI Agence</a></li>
              <li><a href="#features" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Moteur IA Gemini 3.6</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-slate-900 dark:text-white font-bold mb-3">État du Système</h4>
            <div className="space-y-2 font-medium">
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-slate-700 dark:text-zinc-300">Tous les systèmes fonctionnent</span>
              </div>
              <p className="text-[11px] text-slate-400 dark:text-zinc-500">Moteur IA Gemini 3.6 Actif</p>
            </div>
          </div>

        </div>

        <div className="pt-6 border-t border-slate-200 dark:border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-400 dark:text-zinc-500 font-medium">
          <p>© {new Date().getFullYear()} SEOScope AI SaaS. Tous droits réservés.</p>
          <p className="flex items-center space-x-1">
            <span>Conçu pour les Agences, Consultations & Créateurs</span>
          </p>
        </div>

      </div>
    </footer>
  );
};
