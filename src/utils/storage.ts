import { AuditReport, AuditHistoryItem, UserProfile } from '../types/seo';

const HISTORY_KEY = 'seoscope_audit_history_v1';
const REPORTS_KEY = 'seoscope_audit_reports_v1';
const USER_KEY = 'seoscope_user_profile_v1';

export const DEFAULT_USER_PROFILE: UserProfile = {
  id: 'usr-default',
  name: 'Alex Morgan',
  email: 'alex.morgan@growth agency.com',
  plan: 'agency', // All features unlocked for all users
  scansRemainingToday: 999,
  totalScansDone: 18,
  agencyName: 'SEOScope Digital Agency',
  agencyLogo: '',
  savedWebsites: ['stripe.com', 'linear.app', 'vercel.com']
};

export function getStoredUserProfile(): UserProfile {
  try {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) {
      localStorage.setItem(USER_KEY, JSON.stringify(DEFAULT_USER_PROFILE));
      return DEFAULT_USER_PROFILE;
    }
    return JSON.parse(raw);
  } catch {
    return DEFAULT_USER_PROFILE;
  }
}

export function saveUserProfile(profile: UserProfile): void {
  try {
    localStorage.setItem(USER_KEY, JSON.stringify(profile));
  } catch (e) {
    console.error('Failed to save profile', e);
  }
}

export function getStoredAuditHistory(): AuditHistoryItem[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return getInitialSampleHistory();
    return JSON.parse(raw);
  } catch {
    return getInitialSampleHistory();
  }
}

export function saveAuditToHistory(report: AuditReport): void {
  try {
    const history = getStoredAuditHistory();
    const existingIndex = history.findIndex(item => item.domain === report.domain);

    const newItem: AuditHistoryItem = {
      id: report.id,
      domain: report.domain,
      url: report.url,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      overallScore: report.scores.overall,
      criticalIssues: report.criticalCount,
      resolvedIssues: Math.round(report.passedCount * 0.8)
    };

    if (existingIndex >= 0) {
      history[existingIndex] = newItem;
    } else {
      history.unshift(newItem);
    }

    localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, 20)));

    // Save full report cache
    const reportsMap = getStoredReportsMap();
    reportsMap[report.domain] = report;
    localStorage.setItem(REPORTS_KEY, JSON.stringify(reportsMap));

    // Update profile total scans
    const profile = getStoredUserProfile();
    profile.totalScansDone += 1;
    if (profile.plan === 'free' && profile.scansRemainingToday > 0) {
      profile.scansRemainingToday -= 1;
    }
    if (!profile.savedWebsites.includes(report.domain)) {
      profile.savedWebsites.unshift(report.domain);
    }
    saveUserProfile(profile);
  } catch (e) {
    console.error('Failed to save audit history', e);
  }
}

export function getStoredReportsMap(): Record<string, AuditReport> {
  try {
    const raw = localStorage.getItem(REPORTS_KEY);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

export function getReportForDomain(domain: string): AuditReport | null {
  const map = getStoredReportsMap();
  return map[domain] || null;
}

function getInitialSampleHistory(): AuditHistoryItem[] {
  return [
    {
      id: 'samp-1',
      domain: 'stripe.com',
      url: 'https://stripe.com',
      date: 'Jul 28, 2026',
      overallScore: 92,
      criticalIssues: 0,
      resolvedIssues: 24
    },
    {
      id: 'samp-2',
      domain: 'linear.app',
      url: 'https://linear.app',
      date: 'Jul 25, 2026',
      overallScore: 88,
      criticalIssues: 1,
      resolvedIssues: 19
    },
    {
      id: 'samp-3',
      domain: 'vercel.com',
      url: 'https://vercel.com',
      date: 'Jul 20, 2026',
      overallScore: 94,
      criticalIssues: 0,
      resolvedIssues: 28
    }
  ];
}
