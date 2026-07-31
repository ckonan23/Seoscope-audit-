import React, { useEffect, useState } from 'react';
import { Sparkles, ShieldCheck, Globe, Cpu, CheckCircle2, Server, Search } from 'lucide-react';

interface AuditLoadingModalProps {
  isOpen: boolean;
  targetDomain: string;
}

export const AuditLoadingModal: React.FC<AuditLoadingModalProps> = ({ isOpen, targetDomain }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(10);

  const steps = [
    { label: 'Connexion au serveur cible & vérification du certificat SSL', icon: Server },
    { label: 'Analyse de l\'arborescence HTML, des en-têtes & balises meta', icon: Globe },
    { label: 'Exécution du test Core Web Vitals (LCP, CLS, INP)', icon: Search },
    { label: 'Évaluation de la lisibilité & intention des mots-clés', icon: Cpu },
    { label: 'Lancement du moteur de recommandation Gemini 3.6 IA', icon: Sparkles },
    { label: 'Synthèse du score SEO & génération du rapport exécutif', icon: ShieldCheck }
  ];

  useEffect(() => {
    if (!isOpen) {
      setCurrentStep(0);
      setProgress(10);
      return;
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 95) {
          clearInterval(interval);
          return 95;
        }
        return prev + 15;
      });

      setCurrentStep((prev) => {
        if (prev < steps.length - 1) return prev + 1;
        return prev;
      });
    }, 700);

    return () => clearInterval(interval);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 dark:bg-black/80 backdrop-blur-md">
      <div className="w-full max-w-lg rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 p-6 sm:p-8 shadow-2xl space-y-6 text-slate-900 dark:text-slate-100 relative overflow-hidden">
        
        {/* Glow accent */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-blue-600 animate-pulse" />

        <div className="text-center space-y-2">
          <div className="inline-flex p-3 rounded-2xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/60 text-blue-600 dark:text-blue-400 mb-2 animate-bounce">
            <Sparkles className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-black text-slate-900 dark:text-white">Audit SEO IA en cours</h3>
          <p className="text-xs text-slate-500 dark:text-zinc-400 font-mono">Cible : <span className="text-blue-600 dark:text-blue-400 font-bold">{targetDomain}</span></p>
        </div>

        {/* Main Progress Bar */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs font-bold text-slate-500 dark:text-zinc-400">
            <span>Progression de l'analyse</span>
            <span className="text-blue-600 dark:text-blue-400 font-mono">{progress}%</span>
          </div>
          <div className="w-full bg-slate-100 dark:bg-black h-2.5 rounded-full overflow-hidden border border-slate-200 dark:border-zinc-800">
            <div
              className="bg-blue-600 h-full rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Steps List */}
        <div className="space-y-3 pt-2">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isDone = idx < currentStep;
            const isCurrent = idx === currentStep;

            return (
              <div
                key={idx}
                className={`flex items-center space-x-3 p-2.5 rounded-xl text-xs transition-all ${
                  isCurrent
                    ? 'bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/60 text-slate-900 dark:text-white'
                    : isDone
                    ? 'bg-slate-50 dark:bg-black/50 text-slate-500 dark:text-zinc-400'
                    : 'opacity-40 text-slate-400 dark:text-zinc-500'
                }`}
              >
                <div className="flex-shrink-0">
                  {isDone ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  ) : isCurrent ? (
                    <div className="w-4 h-4 border-2 border-blue-600 dark:border-blue-400 border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <Icon className="w-4 h-4 text-slate-400 dark:text-zinc-500" />
                  )}
                </div>
                <span className={`font-bold ${isCurrent ? 'text-blue-700 dark:text-blue-300' : ''}`}>{step.label}</span>
              </div>
            );
          })}
        </div>

        <div className="text-center pt-2">
          <p className="text-[11px] text-slate-400 dark:text-zinc-500 font-medium">Évaluation de plus de 100 paramètres SEO & génération des recommandations Gemini 3.6...</p>
        </div>

      </div>
    </div>
  );
};
