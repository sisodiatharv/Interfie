// ── User ────────────────────────────────────────────────────────

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'user' | 'admin';
  plan: 'free' | 'pro' | 'premium';
  joinedAt: string;
}

// ── Resume ──────────────────────────────────────────────────────

export interface Resume {
  id: string;
  fileName: string;
  uploadedAt: string;
  atsScore: number;
  keywords: string[];
  missingKeywords: string[];
  suggestions: ResumeSuggestion[];
}

export interface ResumeSuggestion {
  type: 'formatting' | 'keyword' | 'content' | 'rewrite';
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  original?: string;
  suggested?: string;
}

// ── Jobs ────────────────────────────────────────────────────────

export interface Job {
  id: string;
  title: string;
  company: string;
  companyLogo?: string;
  location: string;
  salary: string;
  experience: string;
  type: 'remote' | 'hybrid' | 'onsite';
  skills: string[];
  matchPercentage: number;
  postedAt: string;
  description: string;
  saved: boolean;
}

// ── Applications ────────────────────────────────────────────────

export interface Application {
  id: string;
  jobId: string;
  job: Job;
  status: 'applied' | 'viewed' | 'interviewing' | 'offered' | 'rejected';
  appliedAt: string;
  autoApplied: boolean;
}

// ── Interviews ──────────────────────────────────────────────────

export interface InterviewQuestion {
  id: string;
  category: 'hr' | 'technical' | 'behavioral' | 'system-design' | 'communication';
  question: string;
  difficulty: 'easy' | 'medium' | 'hard';
  tips: string[];
  sampleAnswer?: string;
  practiced?: boolean;
}

export interface MockSession {
  id: string;
  startedAt: string;
  endedAt?: string;
  messages: ChatMessage[];
  scores: InterviewScores;
  feedback?: string;
}

export interface ChatMessage {
  id: string;
  role: 'ai' | 'user';
  content: string;
  timestamp: string;
}

export interface InterviewScores {
  confidence: number;
  communication: number;
  technical: number;
  overall: number;
}

// ── Onboarding ──────────────────────────────────────────────────

export interface OnboardingData {
  resume?: File | null;
  skills: string[];
  experienceLevel: string;
  preferredRoles: string[];
  preferredLocations: string[];
  salaryRange: [number, number];
  workPreference: 'remote' | 'hybrid' | 'onsite';
}

// ── Analytics ───────────────────────────────────────────────────

export interface AnalyticsData {
  interviewPerformance: { date: string; score: number }[];
  applicationSuccess: { month: string; applied: number; interviews: number; offers: number }[];
  skillGrowth: { skill: string; level: number; maxLevel: number }[];
  weeklyActivity: { day: string; hours: number }[];
}

// ── Admin ───────────────────────────────────────────────────────

export interface AdminStats {
  totalUsers: number;
  activeUsers: number;
  totalJobs: number;
  aiUsage: number;
  revenue: number;
  userGrowth: { month: string; users: number }[];
  revenueGrowth: { month: string; revenue: number }[];
}

// ── Pricing ─────────────────────────────────────────────────────

export interface PricingTier {
  name: string;
  price: number;
  annualPrice: number;
  features: string[];
  highlighted: boolean;
  cta: string;
  description: string;
}

// ── FAQ ─────────────────────────────────────────────────────────

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

// ── Testimonials ────────────────────────────────────────────────

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  content: string;
  quote?: string;
  avatar: string;
}

// ── Activity ────────────────────────────────────────────────────

export interface Activity {
  id: string;
  type: 'application' | 'interview' | 'resume' | 'match';
  title: string;
  description: string;
  timestamp: string;
  icon?: string;
}

// ── Settings ────────────────────────────────────────────────────

export interface NotificationSettings {
  email: boolean;
  push: boolean;
  jobAlerts: boolean;
  interviewReminders: boolean;
  weeklyReport: boolean;
}

// ── Auto Apply ──────────────────────────────────────────────────

export interface AutoApplyConfig {
  enabled: boolean;
  dailyLimit: number;
  preferredCompanies: string[];
  blacklistedCompanies: string[];
  minMatchPercentage: number;
  preferredLocations: string[];
  salaryMin: number;
  minimumSalary?: number;
}

export interface AutoApplyLog {
  id: string;
  job: Job;
  jobTitle?: string;
  company?: string;
  status: 'applied' | 'skipped' | 'failed';
  reason?: string;
  timestamp: string;
}
