export type CategoryType = 'technical' | 'content' | 'ux' | 'mobile' | 'performance' | 'security';

export type IssueStatus = 'failed' | 'warning' | 'passed';

export type PriorityCategory = 'critical' | 'important' | 'quickwin' | 'growth';

export type UserPlan = 'free' | 'pro' | 'agency';

export interface ScoreBreakdown {
  overall: number;
  technical: number;
  performance: number;
  content: number;
  mobile: number;
  ux: number;
  accessibility: number;
  domainAuthority: number;
}

export interface TechnicalCheck {
  id: string;
  title: string;
  category: CategoryType;
  status: IssueStatus;
  score: number;
  description: string;
  impact: 'high' | 'medium' | 'low';
  affectedElements?: string[];
  currentValue?: string;
  recommendedValue?: string;
  fixSnippet?: string;
  explanation?: string;
}

export interface KeywordOpportunity {
  keyword: string;
  searchVolume: number;
  difficulty: number; // 0 - 100
  currentRank: number | null; // null if not ranking
  potentialTraffic: number;
  intent: 'informational' | 'transactional' | 'navigational' | 'commercial';
}

export interface ContentAnalysisData {
  qualityScore: number;
  readabilityGrade: string; // e.g., "Grade 8 (Easy)"
  wordCount: number;
  keywordDensity: { word: string; count: number; densityPercentage: number }[];
  missingKeywords: string[];
  contentDepthScore: number;
  h1Count: number;
  h1Text?: string;
  headingStructureValid: boolean;
  headingsList: { level: string; text: string }[];
  ctaCount: number;
  searchIntentMatch: 'High' | 'Moderate' | 'Low' | 'Élevée' | 'Modérée' | 'Faible';
  contentSuggestions: string[];
}

export interface UxAnalysisData {
  mobileScore: number;
  desktopScore: number;
  viewportConfigured: boolean;
  tapTargetsOk: boolean;
  navigationDepth: number;
  contrastScore: number;
  coreWebVitals: {
    lcp: { value: string; score: number; status: 'good' | 'needs_improvement' | 'poor' };
    cls: { value: string; score: number; status: 'good' | 'needs_improvement' | 'poor' };
    inp: { value: string; score: number; status: 'good' | 'needs_improvement' | 'poor' };
    fcp: { value: string; score: number; status: 'good' | 'needs_improvement' | 'poor' };
    ttfb: { value: string; score: number; status: 'good' | 'needs_improvement' | 'poor' };
  };
  uxIssues: string[];
  conversionOpportunities: string[];
}

export interface Recommendation {
  id: string;
  title: string;
  category: PriorityCategory;
  categoryLabel: string;
  impactScore: number; // 1-100
  effort: 'Easy (< 15 mins)' | 'Moderate (1-2 hrs)' | 'Complex (1-2 days)' | 'Facile (< 15 min)' | 'Modéré (1-2 heures)' | 'Complexe (1-2 jours)';
  problem: string;
  whyItMatters: string;
  howToFix: string;
  codeSnippet?: string;
  status: 'open' | 'in_progress' | 'completed';
}

export interface CompetitorData {
  domain: string;
  overallScore: number;
  organicTrafficEst: number;
  backlinksEst: number;
  rankingKeywordsCount: number;
  strengths: string[];
  weaknesses: string[];
  sharedKeywords: string[];
  keywordGaps: string[];
}

export interface AuditReport {
  id: string;
  url: string;
  domain: string;
  scannedAt: string; // ISO date string
  scores: ScoreBreakdown;
  technicalChecks: TechnicalCheck[];
  contentAnalysis: ContentAnalysisData;
  uxAnalysis: UxAnalysisData;
  recommendations: Recommendation[];
  keywordOpportunities: KeywordOpportunity[];
  competitors: CompetitorData[];
  executiveSummary: string;
  aiActionPlan: string[];
  totalIssuesCount: number;
  criticalCount: number;
  warningCount: number;
  passedCount: number;
}

export interface AuditHistoryItem {
  id: string;
  domain: string;
  url: string;
  date: string;
  overallScore: number;
  criticalIssues: number;
  resolvedIssues: number;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  plan: UserPlan;
  scansRemainingToday: number;
  totalScansDone: number;
  agencyName?: string;
  agencyLogo?: string;
  savedWebsites: string[];
}
