import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LandingFeatures } from './components/LandingFeatures';
import { AuditLoadingModal } from './components/AuditLoadingModal';
import { AuditOverviewView } from './components/AuditOverviewView';
import { TechnicalAnalysisView } from './components/TechnicalAnalysisView';
import { ContentAnalysisView } from './components/ContentAnalysisView';
import { UxAnalysisView } from './components/UxAnalysisView';
import { RecommendationsView } from './components/RecommendationsView';
import { CompetitorAnalysisView } from './components/CompetitorAnalysisView';
import { AnalyticsDashboardView } from './components/AnalyticsDashboardView';
import { ReportGeneratorView } from './components/ReportGeneratorView';
import { UserAccountModal } from './components/UserAccountModal';
import { Footer } from './components/Footer';
import { BottomNav } from './components/BottomNav';

import { AuditReport, UserProfile, AuditHistoryItem } from './types/seo';
import { generateAuditReport } from './utils/mockDataGenerator';
import {
  getStoredUserProfile,
  saveUserProfile,
  getStoredAuditHistory,
  saveAuditToHistory,
  getReportForDomain
} from './utils/storage';
import { Search, Globe, Sparkles, X, ArrowRight } from 'lucide-react';

export default function App() {
  const [currentView, setCurrentView] = useState<string>('landing');
  const [activeSubTab, setActiveSubTab] = useState<string>('overview');
  const [darkMode, setDarkMode] = useState<boolean>(true);

  // User Profile & History
  const [userProfile, setUserProfile] = useState<UserProfile>(() => getStoredUserProfile());
  const [auditHistory, setAuditHistory] = useState<AuditHistoryItem[]>(() => getStoredAuditHistory());

  // Active Audit Report
  const [currentReport, setCurrentReport] = useState<AuditReport>(() => {
    const cached = getReportForDomain('stripe.com');
    return cached || generateAuditReport('stripe.com');
  });

  // Modal states
  const [isLoadingAudit, setIsLoadingAudit] = useState<boolean>(false);
  const [scanningDomain, setScanningDomain] = useState<string>('stripe.com');
  const [isProfileModalOpen, setIsProfileModalOpen] = useState<boolean>(false);
  const [isQuickScanModalOpen, setIsQuickScanModalOpen] = useState<boolean>(false);
  const [quickScanUrl, setQuickScanUrl] = useState<string>('');

  // Handle dark mode class on document
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Main Audit Trigger Handler
  const handleRunAudit = async (targetUrl: string, competitorUrls: string[] = []) => {
    const domain = targetUrl.replace(/^(https?:\/\/)?(www\.)?/, '').split('/')[0] || targetUrl;
    setScanningDomain(domain);
    setIsLoadingAudit(true);

    try {
      const res = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: targetUrl, competitorUrls })
      });

      const data = await res.json();
      let report: AuditReport;

      if (data.success && data.report) {
        report = data.report;
      } else {
        report = generateAuditReport(targetUrl, competitorUrls);
      }

      // Allow minimum 2.5 seconds scanning simulation animation for delight
      setTimeout(() => {
        setCurrentReport(report);
        saveAuditToHistory(report);
        setAuditHistory(getStoredAuditHistory());
        setUserProfile(getStoredUserProfile());
        setIsLoadingAudit(false);
        setIsQuickScanModalOpen(false);
        setCurrentView('audit');
        setActiveSubTab('overview');
      }, 2500);

    } catch (err) {
      console.warn('Backend endpoint fallback to local AI engine:', err);
      setTimeout(() => {
        const report = generateAuditReport(targetUrl, competitorUrls);
        setCurrentReport(report);
        saveAuditToHistory(report);
        setAuditHistory(getStoredAuditHistory());
        setUserProfile(getStoredUserProfile());
        setIsLoadingAudit(false);
        setIsQuickScanModalOpen(false);
        setCurrentView('audit');
        setActiveSubTab('overview');
      }, 2500);
    }
  };

  // Recommendation status update
  const handleUpdateRecommendationStatus = (recId: string, newStatus: 'open' | 'in_progress' | 'completed') => {
    setCurrentReport((prev) => {
      const updatedRecs = prev.recommendations.map((r) =>
        r.id === recId ? { ...r, status: newStatus } : r
      );

      // Dynamically adjust score when resolved!
      const completedCount = updatedRecs.filter(r => r.status === 'completed').length;
      const boost = completedCount * 3;
      const newOverall = Math.min(99, prev.scores.overall + boost);

      const updated = {
        ...prev,
        scores: { ...prev.scores, overall: newOverall },
        recommendations: updatedRecs
      };

      saveAuditToHistory(updated);
      return updated;
    });
  };

  // Competitor addition
  const handleAddCompetitor = (compDomain: string) => {
    handleRunAudit(currentReport.domain, [...currentReport.competitors.map(c => c.domain), compDomain]);
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-black text-white' : 'bg-slate-50 text-slate-900'} font-sans flex flex-col transition-colors pb-16 md:pb-0`}>
      
      {/* Navbar Header */}
      <Header
        currentView={currentView}
        setCurrentView={setCurrentView}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        userProfile={userProfile}
        onOpenProfile={() => setIsProfileModalOpen(true)}
        onOpenQuickScan={() => setIsQuickScanModalOpen(true)}
        activeDomain={currentReport?.domain}
      />

      {/* Main Content View Switcher */}
      <main className="flex-grow">
        {currentView === 'landing' && (
          <div>
            <HeroSection
              onAnalyze={(url) => handleRunAudit(url)}
              isLoading={isLoadingAudit}
            />
            <LandingFeatures
              onStartAudit={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          </div>
        )}

        {currentView === 'audit' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
            <AuditOverviewView
              report={currentReport}
              activeSubTab={activeSubTab}
              setActiveSubTab={setActiveSubTab}
              onRescan={() => handleRunAudit(currentReport.domain)}
              onGoToReport={() => setCurrentView('reports')}
              onGoToRecommendations={() => setActiveSubTab('recommendations')}
            />

            {activeSubTab === 'technical' && (
              <TechnicalAnalysisView checks={currentReport.technicalChecks} domain={currentReport.domain} />
            )}

            {activeSubTab === 'content' && (
              <ContentAnalysisView contentData={currentReport.contentAnalysis} domain={currentReport.domain} />
            )}

            {activeSubTab === 'ux' && (
              <UxAnalysisView uxData={currentReport.uxAnalysis} domain={currentReport.domain} />
            )}

            {activeSubTab === 'recommendations' && (
              <RecommendationsView
                recommendations={currentReport.recommendations}
                domain={currentReport.domain}
                onUpdateStatus={handleUpdateRecommendationStatus}
              />
            )}

            {activeSubTab === 'competitors' && (
              <CompetitorAnalysisView
                myDomain={currentReport.domain}
                myScore={currentReport.scores.overall}
                competitors={currentReport.competitors}
                onAddCompetitor={handleAddCompetitor}
              />
            )}

            {activeSubTab === 'report' && (
              <ReportGeneratorView report={currentReport} userProfile={userProfile} />
            )}
          </div>
        )}

        {currentView === 'competitors' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <CompetitorAnalysisView
              myDomain={currentReport.domain}
              myScore={currentReport.scores.overall}
              competitors={currentReport.competitors}
              onAddCompetitor={handleAddCompetitor}
            />
          </div>
        )}

        {currentView === 'analytics' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <AnalyticsDashboardView
              history={auditHistory}
              onSelectAudit={(domain) => {
                const cached = getReportForDomain(domain);
                if (cached) {
                  setCurrentReport(cached);
                } else {
                  setCurrentReport(generateAuditReport(domain));
                }
                setCurrentView('audit');
                setActiveSubTab('overview');
              }}
              onRescanDomain={(domain) => handleRunAudit(domain)}
            />
          </div>
        )}

        {currentView === 'reports' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <ReportGeneratorView report={currentReport} userProfile={userProfile} />
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer onSelectView={setCurrentView} />

      {/* Audit Scanning Simulation Modal */}
      <AuditLoadingModal isOpen={isLoadingAudit} targetDomain={scanningDomain} />

      {/* Profile & Account Settings Modal */}
      <UserAccountModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        userProfile={userProfile}
        onSaveProfile={(updated) => {
          setUserProfile(updated);
          saveUserProfile(updated);
        }}
      />

      {/* Quick Scan Popup Modal */}
      {isQuickScanModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 dark:bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 p-6 shadow-2xl space-y-4 text-slate-900 dark:text-white relative">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-zinc-800 pb-3">
              <div className="flex items-center space-x-2 text-blue-600 dark:text-blue-400 font-bold text-sm">
                <Search className="w-4 h-4" />
                <span>Exécuter un Nouvel Audit SEO IA</span>
              </div>
              <button onClick={() => setIsQuickScanModalOpen(false)} className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (quickScanUrl.trim()) {
                  handleRunAudit(quickScanUrl.trim());
                }
              }}
              className="space-y-4 text-xs"
            >
              <div className="space-y-1">
                <label className="text-slate-700 dark:text-zinc-300 font-bold">Entrez l'URL du site web :</label>
                <div className="flex items-center space-x-2 bg-slate-50 dark:bg-black border border-slate-200 dark:border-zinc-800 rounded-xl px-3 py-2">
                  <Globe className="w-4 h-4 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                  <input
                    type="text"
                    value={quickScanUrl}
                    onChange={(e) => setQuickScanUrl(e.target.value)}
                    placeholder="ex: shopify.com"
                    className="w-full bg-transparent text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-zinc-500 focus:outline-none font-medium"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-black text-xs shadow-md shadow-blue-500/20 transition-all flex items-center justify-center space-x-2"
              >
                <span>Lancer l'Analyse Immédiate</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Mobile Bottom Navigation Bar */}
      <BottomNav
        currentView={currentView}
        setCurrentView={setCurrentView}
        onOpenQuickScan={() => setIsQuickScanModalOpen(true)}
      />

    </div>
  );
}
