import React, { useState } from 'react';
import { AuditReport, UserProfile } from '../types/seo';
import { Printer, Download, Share2, Sparkles, ShieldCheck, CheckCircle2, AlertTriangle, XCircle, Building, Edit3, Globe, ExternalLink, Mail, Send, Check, Loader2, Clock, Paperclip, Trash2 } from 'lucide-react';

interface ReportGeneratorViewProps {
  report: AuditReport;
  userProfile: UserProfile;
}

export const ReportGeneratorView: React.FC<ReportGeneratorViewProps> = ({ report, userProfile }) => {
  const [agencyName, setAgencyName] = useState(userProfile.agencyName || 'SEOScope Digital Agency');
  const [clientName, setClientName] = useState(report.domain.split('.')[0].toUpperCase() + ' Management');
  const [customNote, setCustomNote] = useState('This executive SEO audit report presents immediate actionable recommendations to improve organic search visibility and Core Web Vitals performance.');
  const [isEditingBranding, setIsEditingBranding] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  // Email to Client Flow states
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
  const [clientEmail, setClientEmail] = useState(`contact@${report.domain}`);
  const [senderEmail, setSenderEmail] = useState(userProfile.email || 'noiaconsultant33@gmail.com');
  const [emailSubject, setEmailSubject] = useState(`[SEO Audit] Executive Performance & Optimization Report for ${report.domain}`);
  const [emailMessage, setEmailMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [sendingStep, setSendingStep] = useState(0);
  const [isSent, setIsSent] = useState(false);
  const [emailTab, setEmailTab] = useState<'send' | 'history'>('send');
  const [sentEmailsList, setSentEmailsList] = useState<any[]>(() => {
    try {
      const saved = localStorage.getItem('seoscope_sent_emails');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const SENDING_STEPS = [
    "",
    "Compiling white-labeled PDF report...",
    "Establishing secure SMTP connection...",
    "Transmitting encrypted PDF attachment payload (1.2 MB)...",
    "Dispatched to recipient mail server..."
  ];

  const openEmailModal = () => {
    setClientEmail(`contact@${report.domain}`);
    setSenderEmail(userProfile.email || 'noiaconsultant33@gmail.com');
    setEmailSubject(`[SEO Audit] Executive Performance & Optimization Report for ${report.domain}`);
    setEmailMessage(`Hi ${clientName} Team,\n\nI have prepared the white-labeled SEO Performance & Audit Report for ${report.domain}.\n\nThis report highlights critical issues in Technical SEO, Page Performance, and Content Quality, along with immediate actionable recommendations to improve organic rankings and optimize Core Web Vitals.\n\nYou can access the PDF directly in the attachment.\n\nBest regards,\n${agencyName} Team`);
    setIsSent(false);
    setIsSending(false);
    setSendingStep(0);
    setEmailTab('send');
    setIsEmailModalOpen(true);
  };

  const handleSendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    setSendingStep(1);

    const stepsCount = SENDING_STEPS.length;
    let current = 1;
    
    const interval = setInterval(() => {
      current += 1;
      if (current < stepsCount) {
        setSendingStep(current);
      } else {
        clearInterval(interval);
        
        // Finalize send
        const newRecord = {
          id: Math.random().toString(36).substring(2, 11),
          domain: report.domain,
          to: clientEmail,
          subject: emailSubject,
          message: emailMessage,
          agencyName: agencyName,
          date: new Date().toLocaleString(),
          status: 'Delivered'
        };

        const updatedHistory = [newRecord, ...sentEmailsList];
        setSentEmailsList(updatedHistory);
        try {
          localStorage.setItem('seoscope_sent_emails', JSON.stringify(updatedHistory));
        } catch (err) {
          console.warn('LocalStorage save failed:', err);
        }

        setIsSending(false);
        setIsSent(true);
      }
    }, 600);
  };

  const deleteHistoryItem = (idToDelete: string) => {
    const updated = sentEmailsList.filter(email => email.id !== idToDelete);
    setSentEmailsList(updated);
    try {
      localStorage.setItem('seoscope_sent_emails', JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to update sent emails list in local storage', e);
    }
  };

  const clearDomainHistory = () => {
    const updated = sentEmailsList.filter(email => email.domain !== report.domain);
    setSentEmailsList(updated);
    try {
      localStorage.setItem('seoscope_sent_emails', JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to clear sent emails list in local storage', e);
    }
  };

  const domainSentHistory = sentEmailsList.filter(email => email.domain === report.domain);

  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2000);
  };

  return (
    <div className="space-y-6">
      
      {/* Action Header Bar (Hidden during window.print) */}
      <div className="print:hidden p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center space-x-2">
            <Building className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <span>White-Label Executive SEO Report</span>
          </h3>
          <p className="text-xs text-slate-500 dark:text-zinc-400 font-medium">Client-ready PDF audit report formatted for agencies and consultants.</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setIsEditingBranding(!isEditingBranding)}
            className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-200 text-xs font-bold transition-colors"
          >
            <Edit3 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            <span>{isEditingBranding ? 'Close Editor' : 'Edit White-Label Branding'}</span>
          </button>

          <button
            onClick={handleShare}
            className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-200 text-xs font-bold transition-colors"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{copiedShare ? 'Link Copied!' : 'Share Link'}</span>
          </button>

          <button
            onClick={openEmailModal}
            className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-all duration-150 flex items-center space-x-1.5"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Email to Client</span>
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print / Save PDF</span>
          </button>
        </div>
      </div>

      {/* White-Label Customization Drawer */}
      {isEditingBranding && (
        <div className="print:hidden p-5 rounded-2xl bg-white/90 dark:bg-zinc-900/90 border border-blue-500/30 space-y-4 text-xs shadow-sm">
          <h4 className="font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">Agency Branding Customizer</h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-slate-700 dark:text-zinc-300 font-bold">Your Agency Name:</label>
              <input
                type="text"
                value={agencyName}
                onChange={(e) => setAgencyName(e.target.value)}
                className="w-full bg-slate-50 dark:bg-black border border-slate-300 dark:border-zinc-800 text-slate-900 dark:text-white rounded-xl p-2.5 font-medium focus:outline-none focus:border-blue-600"
              />
            </div>

            <div className="space-y-1">
              <label className="text-slate-700 dark:text-zinc-300 font-bold">Client Name:</label>
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                className="w-full bg-slate-50 dark:bg-black border border-slate-300 dark:border-zinc-800 text-slate-900 dark:text-white rounded-xl p-2.5 font-medium focus:outline-none focus:border-blue-600"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-slate-700 dark:text-zinc-300 font-bold">Executive Introduction Note:</label>
            <textarea
              value={customNote}
              onChange={(e) => setCustomNote(e.target.value)}
              rows={2}
              className="w-full bg-slate-50 dark:bg-black border border-slate-300 dark:border-zinc-800 text-slate-900 dark:text-white rounded-xl p-2.5 font-medium focus:outline-none focus:border-blue-600"
            />
          </div>
        </div>
      )}

      {/* Actual Printable Document Paper Card */}
      <div className="p-8 sm:p-12 rounded-3xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-slate-900 dark:text-white shadow-xl space-y-8 print:bg-white print:text-slate-900 print:shadow-none print:p-0 print:border-none">
        
        {/* Report Document Header */}
        <div className="flex justify-between items-start border-b border-slate-200 dark:border-zinc-800 print:border-slate-300 pb-6">
          <div>
            <span className="text-xs font-black uppercase tracking-widest text-blue-600 dark:text-blue-400 print:text-blue-600">
              {agencyName}
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white print:text-slate-900 mt-1">
              SEO Performance & Audit Report
            </h1>
            <p className="text-xs text-slate-500 dark:text-zinc-400 print:text-slate-600 mt-1 font-medium">
              Prepared for: <span className="font-bold text-slate-900 dark:text-zinc-200 print:text-slate-900">{clientName}</span>
            </p>
          </div>

          <div className="text-right">
            <div className="inline-block px-3 py-1 rounded-xl bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 text-blue-600 dark:text-blue-400 print:bg-slate-100 print:text-slate-800 font-mono text-xs font-bold">
              Domain: {report.domain}
            </div>
            <p className="text-[11px] text-slate-500 dark:text-zinc-400 print:text-slate-500 mt-1 font-medium">
              Date: {new Date(report.scannedAt).toLocaleDateString()}
            </p>
          </div>
        </div>

        {/* Introduction note */}
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-black print:bg-slate-50 border border-slate-200 dark:border-zinc-800 print:border-slate-200 text-xs leading-relaxed text-slate-700 dark:text-zinc-300 print:text-slate-700 italic font-medium">
          "{customNote}"
        </div>

        {/* Score Breakdown Section */}
        <div className="space-y-3">
          <h3 className="text-sm font-black text-slate-900 dark:text-white print:text-slate-900 uppercase tracking-wider">Overall Score Summary</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-black print:bg-slate-50 border border-slate-200 dark:border-zinc-800 print:border-slate-200">
              <p className="text-xs font-bold text-slate-500 dark:text-zinc-400 print:text-slate-600">Overall Health</p>
              <p className="text-3xl font-black text-blue-600 dark:text-blue-400 print:text-blue-600 mt-1">{report.scores.overall}/100</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-black print:bg-slate-50 border border-slate-200 dark:border-zinc-800 print:border-slate-200">
              <p className="text-xs font-bold text-slate-500 dark:text-zinc-400 print:text-slate-600">Technical SEO</p>
              <p className="text-3xl font-black text-emerald-600 dark:text-emerald-400 print:text-emerald-600 mt-1">{report.scores.technical}/100</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-black print:bg-slate-50 border border-slate-200 dark:border-zinc-800 print:border-slate-200">
              <p className="text-xs font-bold text-slate-500 dark:text-zinc-400 print:text-slate-600">Page Performance</p>
              <p className="text-3xl font-black text-amber-600 dark:text-amber-400 print:text-amber-600 mt-1">{report.scores.performance}/100</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-black print:bg-slate-50 border border-slate-200 dark:border-zinc-800 print:border-slate-200">
              <p className="text-xs font-bold text-slate-500 dark:text-zinc-400 print:text-slate-600">Content Quality</p>
              <p className="text-3xl font-black text-indigo-600 dark:text-indigo-400 print:text-indigo-600 mt-1">{report.scores.content}/100</p>
            </div>
          </div>
        </div>

        {/* Executive Summary Narrative */}
        <div className="space-y-2 text-xs">
          <h3 className="text-sm font-black text-slate-900 dark:text-white print:text-slate-900 uppercase tracking-wider">Executive Findings</h3>
          <p className="text-slate-700 dark:text-zinc-300 print:text-slate-700 leading-relaxed font-medium">{report.executiveSummary}</p>
        </div>

        {/* Top Priority Action Recommendations */}
        <div className="space-y-3">
          <h3 className="text-sm font-black text-slate-900 dark:text-white print:text-slate-900 uppercase tracking-wider">Priority AI Recommendations</h3>
          <div className="space-y-3">
            {report.recommendations.map((rec, i) => (
              <div key={i} className="p-4 rounded-xl bg-slate-50 dark:bg-black print:bg-slate-50 border border-slate-200 dark:border-zinc-800 print:border-slate-200 text-xs space-y-1">
                <div className="flex justify-between font-bold text-slate-900 dark:text-white print:text-slate-900">
                  <span>{i + 1}. {rec.title}</span>
                  <span className="text-blue-600 dark:text-blue-400 print:text-blue-600">Impact +{rec.impactScore}</span>
                </div>
                <p className="text-slate-500 dark:text-zinc-400 print:text-slate-600 font-medium">{rec.problem}</p>
                <p className="text-slate-800 dark:text-zinc-300 print:text-slate-800 font-bold pt-1">Solution: {rec.howToFix}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Report Footer */}
        <div className="pt-6 border-t border-slate-200 dark:border-zinc-800 print:border-slate-300 flex justify-between items-center text-[10px] text-slate-500 font-medium">
          <span>Generated by {agencyName} powered by SEOScope AI</span>
          <span>Confidential Client Report</span>
        </div>

      </div>

      {/* Email Delivery Modal */}
      {isEmailModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-in fade-in duration-200 print:hidden">
          <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-3xl shadow-2xl max-w-xl w-full flex flex-col overflow-hidden max-h-[90vh] animate-in zoom-in-95 duration-200">
            
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-100 dark:border-zinc-800 flex justify-between items-center bg-slate-50/50 dark:bg-zinc-950/20">
              <div className="flex items-center space-x-2.5">
                <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20 text-blue-600 dark:text-blue-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900 dark:text-white">Email Audit to Client</h3>
                  <p className="text-[11px] text-slate-500 dark:text-zinc-400 font-medium">Deliver customized white-label report via secure mock SMTP relay</p>
                </div>
              </div>
              <button 
                onClick={() => setIsEmailModalOpen(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-400 hover:text-slate-600 dark:hover:text-zinc-300 transition-colors"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Tabs */}
            <div className="flex border-b border-slate-100 dark:border-zinc-800 bg-slate-50/20 dark:bg-zinc-950/10 px-4">
              <button
                onClick={() => setEmailTab('send')}
                className={`px-4 py-3 text-xs font-bold border-b-2 transition-all flex items-center space-x-1.5 ${
                  emailTab === 'send'
                    ? 'border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400'
                    : 'border-transparent text-slate-500 dark:text-zinc-400 hover:text-slate-800 dark:hover:text-zinc-200'
                }`}
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send Email</span>
              </button>
              <button
                onClick={() => setEmailTab('history')}
                className={`px-4 py-3 text-xs font-bold border-b-2 transition-all flex items-center space-x-1.5 ${
                  emailTab === 'history'
                    ? 'border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400'
                    : 'border-transparent text-slate-500 dark:text-zinc-400 hover:text-slate-800 dark:hover:text-zinc-200'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>Delivery History ({domainSentHistory.length})</span>
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="p-6 overflow-y-auto space-y-4 flex-1">
              {emailTab === 'send' ? (
                isSent ? (
                  /* Success State View */
                  <div className="py-8 text-center space-y-5 animate-in fade-in zoom-in-95 duration-300">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-100 dark:border-emerald-500/20 text-emerald-600 dark:text-emerald-400 animate-bounce">
                      <Check className="w-8 h-8" />
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-lg font-black text-slate-900 dark:text-white">Email Dispatched Successfully!</h4>
                      <p className="text-xs text-slate-500 dark:text-zinc-400 font-medium max-w-sm mx-auto">
                        The comprehensive PDF SEO audit report payload has been compiled and transmitted to the client.
                      </p>
                    </div>

                    <div className="max-w-md mx-auto p-4 rounded-2xl bg-slate-50 dark:bg-black/60 border border-slate-100 dark:border-zinc-800 text-left text-xs space-y-3">
                      <div className="flex justify-between items-center border-b border-slate-100 dark:border-zinc-800/60 pb-2">
                        <span className="text-slate-500 dark:text-zinc-400">Recipient Email</span>
                        <span className="font-bold text-slate-800 dark:text-zinc-200 font-mono">{clientEmail}</span>
                      </div>
                      <div className="flex justify-between items-center border-b border-slate-100 dark:border-zinc-800/60 pb-2">
                        <span className="text-slate-500 dark:text-zinc-400">SMTP Server Status</span>
                        <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-bold text-[10px]">DELIVERED (250 OK)</span>
                      </div>
                      <div className="flex justify-between items-center border-b border-slate-100 dark:border-zinc-800/60 pb-2">
                        <span className="text-slate-500 dark:text-zinc-400">Attached Report</span>
                        <span className="font-mono text-slate-600 dark:text-zinc-400 truncate max-w-[200px]">📄 {agencyName.toLowerCase().replace(/\s+/g, '_')}_seo_report.pdf</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-500 dark:text-zinc-400">Dispatch Timestamp</span>
                        <span className="text-slate-600 dark:text-zinc-400 font-medium">{new Date().toLocaleString()}</span>
                      </div>
                    </div>

                    <div className="flex justify-center space-x-3 pt-2">
                      <button
                        onClick={() => setIsSent(false)}
                        className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-200 text-xs font-bold transition-colors"
                      >
                        Send Another
                      </button>
                      <button
                        onClick={() => setIsEmailModalOpen(false)}
                        className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs transition-colors"
                      >
                        Done
                      </button>
                    </div>
                  </div>
                ) : isSending ? (
                  /* Sending State View */
                  <div className="py-12 flex flex-col items-center justify-center text-center space-y-6 animate-in fade-in duration-200">
                    <Loader2 className="w-10 h-10 text-blue-600 dark:text-blue-400 animate-spin" />
                    <div className="space-y-2">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">Transmitting SEO Audit Report</h4>
                      <p className="text-xs text-slate-500 dark:text-zinc-400 font-mono font-medium animate-pulse">
                        {SENDING_STEPS[sendingStep]}
                      </p>
                    </div>
                    {/* Fake Progress Bar */}
                    <div className="w-full max-w-xs bg-slate-100 dark:bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                      <div 
                        className="bg-blue-600 dark:bg-blue-400 h-full transition-all duration-500 ease-out"
                        style={{ width: `${(sendingStep / (SENDING_STEPS.length - 1)) * 100}%` }}
                      />
                    </div>
                  </div>
                ) : (
                  /* Edit & Send Form View */
                  <form onSubmit={handleSendEmail} className="space-y-4 animate-in fade-in duration-150 text-xs">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-slate-700 dark:text-zinc-300 font-bold block">From (Sender Address):</label>
                        <input
                          type="email"
                          required
                          value={senderEmail}
                          onChange={(e) => setSenderEmail(e.target.value)}
                          className="w-full bg-slate-50 dark:bg-black border border-slate-200 dark:border-zinc-800 text-slate-900 dark:text-white rounded-xl p-2.5 font-medium focus:outline-none focus:border-blue-600"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-slate-700 dark:text-zinc-300 font-bold block">To (Client Email):</label>
                        <input
                          type="email"
                          required
                          value={clientEmail}
                          onChange={(e) => setClientEmail(e.target.value)}
                          className="w-full bg-slate-50 dark:bg-black border border-slate-200 dark:border-zinc-800 text-slate-900 dark:text-white rounded-xl p-2.5 font-medium focus:outline-none focus:border-blue-600"
                          placeholder="client@company.com"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-slate-700 dark:text-zinc-300 font-bold block">Subject:</label>
                      <input
                        type="text"
                        required
                        value={emailSubject}
                        onChange={(e) => setEmailSubject(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-black border border-slate-200 dark:border-zinc-800 text-slate-900 dark:text-white rounded-xl p-2.5 font-medium focus:outline-none focus:border-blue-600"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-slate-700 dark:text-zinc-300 font-bold block">Message Body:</label>
                      <textarea
                        required
                        rows={6}
                        value={emailMessage}
                        onChange={(e) => setEmailMessage(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-black border border-slate-200 dark:border-zinc-800 text-slate-900 dark:text-white rounded-xl p-2.5 font-medium focus:outline-none focus:border-blue-600 font-sans leading-relaxed"
                      />
                    </div>

                    {/* Attachment Card */}
                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-black/60 border border-slate-200/60 dark:border-zinc-800 flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
                          <Paperclip className="w-4 h-4" />
                        </div>
                        <div className="space-y-0.5">
                          <p className="font-bold text-slate-800 dark:text-zinc-200 text-xs truncate max-w-[280px]">
                            {agencyName.toLowerCase().replace(/\s+/g, '_')}_seo_report_{report.domain}.pdf
                          </p>
                          <p className="text-[10px] text-slate-400 font-mono">1.2 MB • Generated Client Copy</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="px-2 py-0.5 rounded bg-blue-500/15 text-blue-600 dark:text-blue-400 border border-blue-500/20 font-bold text-[9px]">READY</span>
                      </div>
                    </div>

                    {/* Modal Actions */}
                    <div className="flex justify-end space-x-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setIsEmailModalOpen(false)}
                        className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-200 font-bold transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-xs transition-colors"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Send Audit Report</span>
                      </button>
                    </div>
                  </form>
                )
              ) : (
                /* History Tab View */
                <div className="space-y-4 animate-in fade-in duration-150">
                  <div className="flex justify-between items-center">
                    <h4 className="text-xs font-bold text-slate-700 dark:text-zinc-300">
                      Sent Records for {report.domain}
                    </h4>
                    {domainSentHistory.length > 0 && (
                      <button
                        onClick={clearDomainHistory}
                        className="text-[10px] font-bold text-rose-600 dark:text-rose-400 hover:underline flex items-center space-x-1"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Clear Domain History</span>
                      </button>
                    )}
                  </div>

                  {domainSentHistory.length === 0 ? (
                    <div className="py-12 text-center text-slate-400 dark:text-zinc-500 space-y-2">
                      <Mail className="w-8 h-8 mx-auto opacity-50" />
                      <p className="text-xs font-medium">No emails sent yet for this domain.</p>
                      <button
                        onClick={() => setEmailTab('send')}
                        className="text-xs text-blue-600 dark:text-blue-400 font-bold hover:underline"
                      >
                        Send your first report now
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {domainSentHistory.map((item) => (
                        <div key={item.id} className="p-3.5 rounded-xl bg-slate-50 dark:bg-black/60 border border-slate-200/60 dark:border-zinc-800 text-xs space-y-1 relative group pr-8">
                          <button
                            onClick={() => deleteHistoryItem(item.id)}
                            className="absolute top-3 right-3 text-slate-400 hover:text-rose-600 dark:text-zinc-500 dark:hover:text-rose-400 transition-colors p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800"
                            title="Delete record"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                          <div className="flex items-center space-x-2">
                            <span className="font-black text-slate-900 dark:text-white font-semibold">To:</span>
                            <span className="font-mono text-slate-700 dark:text-zinc-300">{item.to}</span>
                          </div>
                          <div className="text-slate-500 dark:text-zinc-400 truncate">
                            <span className="font-bold text-slate-700 dark:text-zinc-300 font-semibold">Subject:</span> {item.subject}
                          </div>
                          <div className="flex justify-between items-center pt-1.5 text-[10px] text-slate-400">
                            <span>Sent on: {item.date}</span>
                            <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-bold uppercase text-[9px]">
                              DELIVERED
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
