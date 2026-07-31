import React from 'react';
import { Search, Sparkles, BarChart3, ShieldCheck, FileText, Users, DollarSign, Moon, Sun, User, ChevronDown, Activity, Globe } from 'lucide-react';
import { UserProfile } from '../types/seo';

interface HeaderProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  darkMode: boolean;
  setDarkMode: (val: boolean | ((prev: boolean) => boolean)) => void;
  userProfile: UserProfile;
  onOpenProfile: () => void;
  onOpenQuickScan: () => void;
  activeDomain?: string;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  setCurrentView,
  darkMode,
  setDarkMode,
  userProfile,
  onOpenProfile,
  onOpenQuickScan,
  activeDomain
}) => {
  const navItems = [
    { id: 'landing', label: 'Accueil', icon: Globe },
    { id: 'audit', label: 'Studio Audit', icon: Sparkles },
    { id: 'competitors', label: 'Concurrents', icon: Users },
    { id: 'analytics', label: 'Analyses', icon: BarChart3 },
    { id: 'reports', label: 'Rapports PDF', icon: FileText },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 dark:border-zinc-800 bg-white/90 dark:bg-black/90 backdrop-blur-md text-slate-900 dark:text-slate-100 transition-colors shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setCurrentView('landing')}>
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center font-black text-white italic text-lg shadow-md shadow-blue-500/20">
              S
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-black text-xl tracking-tight text-slate-900 dark:text-white">
                  SEOScope<span className="text-blue-600 dark:text-blue-500">.AI</span>
                </span>
                <span className="px-1.5 py-0.5 text-[10px] font-bold tracking-wider uppercase rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800/60">
                  FRANÇAIS
                </span>
              </div>
              <p className="text-[10px] text-slate-500 dark:text-zinc-400 hidden sm:block font-medium">Moteur IA d'Audit & Intelligence SEO</p>
            </div>
          </div>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden md:flex items-center space-x-1 bg-slate-100 dark:bg-zinc-900 p-1 rounded-full border border-slate-200/80 dark:border-zinc-800/80">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentView(item.id)}
                  className={`flex items-center space-x-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-full transition-all ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/25'
                      : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-zinc-800/60'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action Bar */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {activeDomain && currentView !== 'landing' && (
              <div className="hidden lg:flex items-center space-x-2 bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 px-3 py-1 rounded-full text-xs font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-slate-500 dark:text-zinc-400">Domaine :</span>
                <span className="font-bold text-slate-900 dark:text-white">{activeDomain}</span>
              </div>
            )}

            <button
              onClick={onOpenQuickScan}
              className="flex items-center space-x-1.5 px-3.5 py-1.5 text-xs font-bold rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-500/20 transition-all active:scale-95"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Nouvel Audit</span>
            </button>

            {/* Dark/Light toggle */}
            <button
              onClick={() => setDarkMode(prev => !prev)}
              className="p-2 rounded-full bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white transition-colors"
              title="Changer de thème"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
            </button>

            {/* Profile Menu Trigger */}
            <button
              onClick={onOpenProfile}
              className="flex items-center space-x-2 p-1.5 rounded-full bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 hover:border-slate-300 dark:hover:border-zinc-700 transition-all"
            >
              <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold">
                {userProfile.name.charAt(0)}
              </div>
              <div className="text-left hidden sm:block">
                <div className="flex items-center space-x-1">
                  <span className="text-xs font-bold text-slate-900 dark:text-slate-100 max-w-[90px] truncate">{userProfile.name}</span>
                  <span className="px-1.5 text-[9px] font-extrabold uppercase rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                    ILLIMITÉ
                  </span>
                </div>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 dark:text-zinc-400" />
            </button>
          </div>
        </div>

        {/* Mobile Navigation Tabs */}
        <div className="md:hidden flex items-center justify-between py-2 border-t border-slate-200 dark:border-zinc-800 overflow-x-auto space-x-1 scrollbar-none">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`flex items-center space-x-1 px-3 py-1 text-xs font-semibold rounded-full whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
