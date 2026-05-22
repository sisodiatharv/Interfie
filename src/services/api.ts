import type { User, Resume, Job, Application, InterviewQuestion, MockSession, ChatMessage, AnalyticsData, AdminStats } from '../types';
import {
  currentUser,
  mockJobs,
  mockApplications,
  mockResume,
  mockInterviewQuestions,
  mockMockSession,
  mockAnalytics,
  mockAdminStats,
} from '../utils/mockData';

// ── Helpers ─────────────────────────────────────────────────────

const delay = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

function randomDelay(min = 300, max = 800): Promise<void> {
  return delay(min + Math.random() * (max - min));
}

// ── Resume Service ──────────────────────────────────────────────

export const resumeService = {
  async analyze(_file: File): Promise<Resume> {
    await randomDelay(400, 800);
    return { ...mockResume, uploadedAt: new Date().toISOString() };
  },

  async getResume(): Promise<Resume> {
    await delay(300);
    return mockResume;
  },

  async getSuggestions(): Promise<Resume['suggestions']> {
    await delay(400);
    return mockResume.suggestions;
  },
};

// ── Job Service ─────────────────────────────────────────────────

export const jobService = {
  async getJobs(filters?: {
    search?: string;
    type?: string;
    skills?: string[];
    minMatch?: number;
    location?: string;
  }): Promise<Job[]> {
    await randomDelay(300, 600);

    let jobs = [...mockJobs];

    if (filters) {
      if (filters.search) {
        const q = filters.search.toLowerCase();
        jobs = jobs.filter(
          (j) =>
            j.title.toLowerCase().includes(q) ||
            j.company.toLowerCase().includes(q) ||
            j.skills.some((s) => s.toLowerCase().includes(q))
        );
      }

      if (filters.type) {
        jobs = jobs.filter((j) => j.type === filters.type);
      }

      if (filters.skills && filters.skills.length > 0) {
        jobs = jobs.filter((j) =>
          filters.skills!.some((s) =>
            j.skills.map((sk) => sk.toLowerCase()).includes(s.toLowerCase())
          )
        );
      }

      if (filters.minMatch !== undefined) {
        jobs = jobs.filter((j) => j.matchPercentage >= filters.minMatch!);
      }

      if (filters.location) {
        const loc = filters.location.toLowerCase();
        jobs = jobs.filter((j) => j.location.toLowerCase().includes(loc));
      }
    }

    return jobs;
  },

  async getJobById(id: string): Promise<Job | undefined> {
    await delay(300);
    return mockJobs.find((j) => j.id === id);
  },

  async saveJob(id: string): Promise<Job> {
    await delay(400);
    const job = mockJobs.find((j) => j.id === id);
    if (!job) throw new Error(`Job ${id} not found`);
    return { ...job, saved: !job.saved };
  },

  async applyToJob(id: string): Promise<Application> {
    await randomDelay(500, 800);
    const job = mockJobs.find((j) => j.id === id);
    if (!job) throw new Error(`Job ${id} not found`);
    return {
      id: `app_${Date.now()}`,
      jobId: id,
      job,
      status: 'applied',
      appliedAt: new Date().toISOString(),
      autoApplied: false,
    };
  },

  async getApplications(): Promise<Application[]> {
    await delay(400);
    return mockApplications;
  },
};

// ── Interview Service ───────────────────────────────────────────

export const interviewService = {
  async getQuestions(
    category?: InterviewQuestion['category']
  ): Promise<InterviewQuestion[]> {
    await delay(300);
    if (category) {
      return mockInterviewQuestions.filter((q) => q.category === category);
    }
    return mockInterviewQuestions;
  },

  async getQuestionById(id: string): Promise<InterviewQuestion | undefined> {
    await delay(200);
    return mockInterviewQuestions.find((q) => q.id === id);
  },

  async startMockSession(): Promise<MockSession> {
    await randomDelay(400, 700);
    return {
      id: `sess_${Date.now()}`,
      startedAt: new Date().toISOString(),
      messages: [
        {
          id: `msg_${Date.now()}`,
          role: 'ai',
          content:
            "Welcome to your mock interview! I'll be acting as your interviewer today. Let's start — tell me about yourself and your experience.",
          timestamp: new Date().toISOString(),
        },
      ],
      scores: { confidence: 0, communication: 0, technical: 0, overall: 0 },
    };
  },

  async sendMessage(
    _sessionId: string,
    _message: string
  ): Promise<ChatMessage> {
    await randomDelay(600, 1200);

    const aiResponses = [
      "That's a great answer. Can you elaborate on the technical challenges you faced and how you overcame them?",
      "Interesting perspective. How would you handle a situation where your proposed solution was rejected by the team?",
      "Good explanation. Now, let's dive deeper — how would you optimize this for scale?",
      "I appreciate the detail. Can you walk me through the trade-offs you considered when making that architectural decision?",
      "Well structured response. Let's switch gears — tell me about a project you're most proud of and why.",
    ];

    return {
      id: `msg_${Date.now()}`,
      role: 'ai',
      content: aiResponses[Math.floor(Math.random() * aiResponses.length)],
      timestamp: new Date().toISOString(),
    };
  },

  async endMockSession(_sessionId: string): Promise<MockSession> {
    await delay(500);
    return {
      ...mockMockSession,
      endedAt: new Date().toISOString(),
    };
  },

  async getSessionHistory(): Promise<MockSession[]> {
    await delay(400);
    return [mockMockSession];
  },
};

// ── Analytics Service ───────────────────────────────────────────

export const analyticsService = {
  async getAnalytics(): Promise<AnalyticsData> {
    await delay(500);
    return mockAnalytics;
  },

  async getAdminStats(): Promise<AdminStats> {
    await delay(600);
    return mockAdminStats;
  },
};

// ── User Service ────────────────────────────────────────────────

export const userService = {
  async getProfile(): Promise<User> {
    await delay(300);
    return currentUser;
  },

  async updateProfile(data: Partial<User>): Promise<User> {
    await delay(500);
    return { ...currentUser, ...data };
  },

  async updateAvatar(_file: File): Promise<{ avatar: string }> {
    await delay(600);
    return { avatar: currentUser.avatar ?? '' };
  },

  async deleteAccount(): Promise<{ success: boolean }> {
    await delay(800);
    return { success: true };
  },
};
