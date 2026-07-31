import React, { useState } from 'react';
import { UserProfile } from '../types/seo';
import { User, ShieldCheck, Building, Globe, X, Check, Save, Zap } from 'lucide-react';

interface UserAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile;
  onSaveProfile: (updated: UserProfile) => void;
}

export const UserAccountModal: React.FC<UserAccountModalProps> = ({
  isOpen,
  onClose,
  userProfile,
  onSaveProfile,
}) => {
  const [name, setName] = useState(userProfile.name);
  const [agencyName, setAgencyName] = useState(userProfile.agencyName || '');
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile({
      ...userProfile,
      name,
      agencyName
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 dark:bg-black/80 backdrop-blur-md">
      <div className="w-full max-w-lg rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 p-6 shadow-2xl space-y-6 text-slate-900 dark:text-slate-100 relative">
        
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-zinc-800 pb-3">
          <div className="flex items-center space-x-2 text-blue-600 dark:text-blue-400 font-bold text-sm">
            <User className="w-5 h-5" />
            <span>Compte Utilisateur & Paramètres SaaS</span>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg bg-slate-100 dark:bg-zinc-800 text-slate-500 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-zinc-700">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Profile Stats Overview */}
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-black border border-slate-200 dark:border-zinc-800 grid grid-cols-2 gap-4 text-xs">
          <div>
            <p className="text-slate-500 dark:text-zinc-400 font-bold">Niveau d'Accès</p>
            <div className="flex items-center space-x-1.5 mt-0.5">
              <span className="font-black uppercase text-blue-600 dark:text-blue-400">ACCÈS TOTAL</span>
              <span className="px-1.5 py-0.5 text-[9px] font-bold rounded-full bg-emerald-50 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30">100% GRATUIT</span>
            </div>
          </div>

          <div>
            <p className="text-slate-500 dark:text-zinc-400 font-bold">Audits Effectués</p>
            <p className="font-black text-slate-900 dark:text-white text-sm mt-0.5">{userProfile.totalScansDone} Analyses au total</p>
          </div>
        </div>

        {/* Edit Profile Form */}
        <form onSubmit={handleSave} className="space-y-4 text-xs">
          <div className="space-y-1">
            <label className="text-slate-700 dark:text-zinc-300 font-bold">Nom Complet :</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-50 dark:bg-black border border-slate-200 dark:border-zinc-800 text-slate-900 dark:text-white rounded-xl p-2.5 font-medium focus:outline-none focus:border-blue-600 dark:focus:border-blue-500"
            />
          </div>

          <div className="space-y-1">
            <label className="text-slate-700 dark:text-zinc-300 font-bold">Adresse E-mail :</label>
            <input
              type="email"
              disabled
              value={userProfile.email}
              className="w-full bg-slate-100 dark:bg-zinc-950/60 border border-slate-200 dark:border-zinc-800/60 text-slate-400 dark:text-zinc-500 rounded-xl p-2.5 font-medium cursor-not-allowed"
            />
          </div>

          <div className="space-y-1">
            <label className="text-slate-700 dark:text-zinc-300 font-bold">Nom de l'Agence (En-tête PDF Marque Blanche) :</label>
            <input
              type="text"
              value={agencyName}
              onChange={(e) => setAgencyName(e.target.value)}
              placeholder="ex: Agence Digital Growth Paris"
              className="w-full bg-slate-50 dark:bg-black border border-slate-200 dark:border-zinc-800 text-slate-900 dark:text-white rounded-xl p-2.5 font-medium focus:outline-none focus:border-blue-600 dark:focus:border-blue-500"
            />
          </div>

          <div className="flex items-center justify-end pt-2">
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center space-x-1.5 shadow-md shadow-blue-500/20 transition-all"
            >
              {savedSuccess ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Save className="w-3.5 h-3.5" />}
              <span>{savedSuccess ? 'Enregistré !' : 'Sauvegarder'}</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
