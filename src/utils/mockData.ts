import type {
  User,
  Job,
  Application,
  Resume,
  InterviewQuestion,
  MockSession,
  AnalyticsData,
  AdminStats,
  PricingTier,
  FAQItem,
  Testimonial,
  Activity,
  AutoApplyLog,
} from '../types';

// ── Current User ────────────────────────────────────────────────

export const currentUser: User = {
  id: 'usr_01',
  name: 'Alex Johnson',
  email: 'alex.johnson@gmail.com',
  avatar: 'https://api.dicebear.com/9.x/notionists/svg?seed=Alex',
  role: 'user',
  plan: 'pro',
  joinedAt: '2025-11-15T10:30:00Z',
};

// ── Jobs ────────────────────────────────────────────────────────

export const mockJobs: Job[] = [
  {
    id: 'job_01',
    title: 'Senior Frontend Engineer',
    company: 'Stripe',
    companyLogo: 'https://logo.clearbit.com/stripe.com',
    location: 'San Francisco, CA',
    salary: '$185k – $240k',
    experience: '5+ years',
    type: 'hybrid',
    skills: ['React', 'TypeScript', 'GraphQL', 'CSS', 'Node.js'],
    matchPercentage: 95,
    postedAt: '2026-05-18T09:00:00Z',
    description:
      'Join Stripe\'s frontend platform team to build world-class payment experiences used by millions of businesses. You\'ll architect component systems, optimize performance, and collaborate with design to ship delightful UIs.',
    saved: true,
  },
  {
    id: 'job_02',
    title: 'ML Engineer',
    company: 'OpenAI',
    companyLogo: 'https://logo.clearbit.com/openai.com',
    location: 'San Francisco, CA',
    salary: '$220k – $350k',
    experience: '3+ years',
    type: 'onsite',
    skills: ['Python', 'PyTorch', 'Transformers', 'CUDA', 'Distributed Systems'],
    matchPercentage: 72,
    postedAt: '2026-05-20T14:00:00Z',
    description:
      'Work on cutting-edge large language model research and deployment. You\'ll design training pipelines, fine-tune models, and build evaluation frameworks for next-generation AI systems.',
    saved: false,
  },
  {
    id: 'job_03',
    title: 'Full Stack Developer',
    company: 'Vercel',
    companyLogo: 'https://logo.clearbit.com/vercel.com',
    location: 'Remote (US)',
    salary: '$160k – $210k',
    experience: '4+ years',
    type: 'remote',
    skills: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Vercel'],
    matchPercentage: 97,
    postedAt: '2026-05-19T11:00:00Z',
    description:
      'Help build the future of web development. You\'ll work across the stack on Vercel\'s dashboard, CLI tools, and deployment infrastructure serving millions of developers worldwide.',
    saved: false,
  },
  {
    id: 'job_04',
    title: 'iOS Engineer',
    company: 'Apple',
    companyLogo: 'https://logo.clearbit.com/apple.com',
    location: 'Cupertino, CA',
    salary: '$175k – $260k',
    experience: '4+ years',
    type: 'onsite',
    skills: ['Swift', 'SwiftUI', 'UIKit', 'Core Data', 'Metal'],
    matchPercentage: 65,
    postedAt: '2026-05-17T08:00:00Z',
    description:
      'Design and build innovative iOS features that reach billions of users. You\'ll work closely with world-class designers and engineers to craft beautiful, performant mobile experiences.',
    saved: false,
  },
  {
    id: 'job_05',
    title: 'Staff Software Engineer',
    company: 'Notion',
    companyLogo: 'https://logo.clearbit.com/notion.so',
    location: 'New York, NY',
    salary: '$200k – $280k',
    experience: '7+ years',
    type: 'hybrid',
    skills: ['React', 'TypeScript', 'Rust', 'WebAssembly', 'PostgreSQL'],
    matchPercentage: 88,
    postedAt: '2026-05-16T10:00:00Z',
    description:
      'Lead technical initiatives on Notion\'s editor platform. You\'ll drive architecture decisions, mentor engineers, and build collaborative real-time systems used by millions.',
    saved: true,
  },
  {
    id: 'job_06',
    title: 'DevOps Engineer',
    company: 'Datadog',
    companyLogo: 'https://logo.clearbit.com/datadoghq.com',
    location: 'Boston, MA',
    salary: '$155k – $200k',
    experience: '3+ years',
    type: 'hybrid',
    skills: ['Kubernetes', 'Terraform', 'AWS', 'Go', 'Docker'],
    matchPercentage: 70,
    postedAt: '2026-05-15T13:00:00Z',
    description:
      'Build and scale the infrastructure that powers Datadog\'s observability platform. You\'ll design CI/CD pipelines, manage Kubernetes clusters, and automate cloud deployments.',
    saved: false,
  },
  {
    id: 'job_07',
    title: 'Product Designer',
    company: 'Figma',
    companyLogo: 'https://logo.clearbit.com/figma.com',
    location: 'San Francisco, CA',
    salary: '$145k – $195k',
    experience: '3+ years',
    type: 'hybrid',
    skills: ['Figma', 'Prototyping', 'User Research', 'Design Systems', 'CSS'],
    matchPercentage: 68,
    postedAt: '2026-05-14T09:00:00Z',
    description:
      'Shape the future of design tools. You\'ll design features used by millions of designers, conduct user research, and contribute to Figma\'s industry-leading design system.',
    saved: false,
  },
  {
    id: 'job_08',
    title: 'Backend Engineer',
    company: 'Linear',
    companyLogo: 'https://logo.clearbit.com/linear.app',
    location: 'Remote (Global)',
    salary: '$170k – $230k',
    experience: '4+ years',
    type: 'remote',
    skills: ['TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'GraphQL'],
    matchPercentage: 91,
    postedAt: '2026-05-21T07:00:00Z',
    description:
      'Build the backend systems powering Linear\'s lightning-fast project management tool. You\'ll optimize real-time sync, design scalable APIs, and ensure sub-100ms response times.',
    saved: true,
  },
  {
    id: 'job_09',
    title: 'Data Scientist',
    company: 'Spotify',
    companyLogo: 'https://logo.clearbit.com/spotify.com',
    location: 'Stockholm, Sweden',
    salary: '$130k – $180k',
    experience: '3+ years',
    type: 'hybrid',
    skills: ['Python', 'SQL', 'Spark', 'Machine Learning', 'A/B Testing'],
    matchPercentage: 76,
    postedAt: '2026-05-13T12:00:00Z',
    description:
      'Drive data-informed decisions for Spotify\'s recommendation engine. You\'ll build ML models, run experiments, and analyze user behavior across 600M+ listeners.',
    saved: false,
  },
  {
    id: 'job_10',
    title: 'Security Engineer',
    company: 'Cloudflare',
    companyLogo: 'https://logo.clearbit.com/cloudflare.com',
    location: 'Austin, TX',
    salary: '$165k – $220k',
    experience: '5+ years',
    type: 'remote',
    skills: ['Go', 'Rust', 'Network Security', 'Linux', 'Cryptography'],
    matchPercentage: 67,
    postedAt: '2026-05-12T15:00:00Z',
    description:
      'Protect the internet at scale. You\'ll develop security solutions for Cloudflare\'s global network, analyze threats, and build tools that safeguard millions of websites.',
    saved: false,
  },
  {
    id: 'job_11',
    title: 'Senior Full Stack Engineer',
    company: 'Razorpay',
    companyLogo: 'https://logo.clearbit.com/razorpay.com',
    location: 'Bengaluru, India',
    salary: '₹28L – ₹38L',
    experience: '4+ years',
    type: 'hybrid',
    skills: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'Redis'],
    matchPercentage: 92,
    postedAt: '2026-05-22T10:00:00Z',
    description:
      'Build core payment gateway infrastructure and modern checkout experiences. You\'ll optimize API latency, collaborate with design systems, and scale transaction processing systems.',
    saved: false,
  },
  {
    id: 'job_12',
    title: 'AI Software Engineer',
    company: 'Swiggy',
    companyLogo: 'https://logo.clearbit.com/swiggy.com',
    location: 'Bengaluru, India',
    salary: '₹32L – ₹45L',
    experience: '3+ years',
    type: 'hybrid',
    skills: ['Python', 'Machine Learning', 'TensorFlow', 'REST APIs', 'Node.js'],
    matchPercentage: 85,
    postedAt: '2026-05-21T15:00:00Z',
    description:
      'Help power Swiggy\'s recommendation engines and routing algorithms. You will train and deploy machine learning models to production, optimize dispatch times, and personalize user feeds.',
    saved: false,
  },
  {
    id: 'job_13',
    title: 'Frontend Engineer (React)',
    company: 'Flipkart',
    companyLogo: 'https://logo.clearbit.com/flipkart.com',
    location: 'Delhi NCR, India',
    salary: '₹22L – ₹30L',
    experience: '2+ years',
    type: 'onsite',
    skills: ['React', 'JavaScript', 'CSS', 'Redux', 'Web Performance'],
    matchPercentage: 89,
    postedAt: '2026-05-22T08:30:00Z',
    description:
      'Join our high-scale consumer web applications team. You will drive responsive mobile-first UI features, optimize page load speeds, and build high-quality components for millions of shoppers.',
    saved: false,
  },
];

// ── Applications ────────────────────────────────────────────────

export const mockApplications: Application[] = [
  {
    id: 'app_01',
    jobId: 'job_01',
    job: mockJobs[0],
    status: 'interviewing',
    appliedAt: '2026-05-10T09:30:00Z',
    autoApplied: false,
  },
  {
    id: 'app_02',
    jobId: 'job_03',
    job: mockJobs[2],
    status: 'offered',
    appliedAt: '2026-05-08T14:00:00Z',
    autoApplied: false,
  },
  {
    id: 'app_03',
    jobId: 'job_05',
    job: mockJobs[4],
    status: 'viewed',
    appliedAt: '2026-05-12T11:00:00Z',
    autoApplied: true,
  },
  {
    id: 'app_04',
    jobId: 'job_08',
    job: mockJobs[7],
    status: 'applied',
    appliedAt: '2026-05-15T16:00:00Z',
    autoApplied: true,
  },
  {
    id: 'app_05',
    jobId: 'job_06',
    job: mockJobs[5],
    status: 'rejected',
    appliedAt: '2026-05-05T08:00:00Z',
    autoApplied: false,
  },
  {
    id: 'app_06',
    jobId: 'job_09',
    job: mockJobs[8],
    status: 'applied',
    appliedAt: '2026-05-18T10:00:00Z',
    autoApplied: true,
  },
  {
    id: 'app_07',
    jobId: 'job_02',
    job: mockJobs[1],
    status: 'interviewing',
    appliedAt: '2026-05-07T13:00:00Z',
    autoApplied: false,
  },
];

// ── Resume ──────────────────────────────────────────────────────

export const mockResume: Resume = {
  id: 'res_01',
  fileName: 'Alex_Johnson_Resume_2026.pdf',
  uploadedAt: '2026-05-01T10:00:00Z',
  atsScore: 78,
  keywords: [
    'React',
    'TypeScript',
    'Node.js',
    'JavaScript',
    'REST APIs',
    'Git',
    'Agile',
    'CI/CD',
    'PostgreSQL',
    'GraphQL',
  ],
  missingKeywords: [
    'Kubernetes',
    'Docker',
    'AWS',
    'System Design',
    'Microservices',
    'Performance Optimization',
  ],
  suggestions: [
    {
      type: 'keyword',
      title: 'Add cloud infrastructure keywords',
      description:
        'Many senior roles require cloud experience. Adding AWS, GCP, or Azure keywords could increase your match rate by 15-20%.',
      priority: 'high',
    },
    {
      type: 'content',
      title: 'Quantify your achievements',
      description:
        'Replace vague impact statements with specific metrics. Recruiters spend an average of 7 seconds scanning a resume — numbers stand out.',
      priority: 'high',
      original: 'Improved application performance significantly',
      suggested:
        'Reduced page load time by 62% (3.2s → 1.2s) by implementing code splitting and lazy loading, improving Core Web Vitals scores to "Good" for 95% of users',
    },
    {
      type: 'formatting',
      title: 'Consolidate to a single page',
      description:
        'Your resume is currently 2 pages. For candidates with under 10 years of experience, a single-page resume typically performs 40% better with ATS systems.',
      priority: 'medium',
    },
    {
      type: 'rewrite',
      title: 'Strengthen your summary section',
      description:
        'Your professional summary is generic. A role-specific summary dramatically improves first impressions.',
      priority: 'medium',
      original:
        'Experienced software engineer with a passion for building great products.',
      suggested:
        'Senior Frontend Engineer with 6 years of experience building high-performance React applications at scale. Shipped products serving 2M+ DAU with 99.9% uptime. Specialized in design systems, real-time collaboration, and developer tooling.',
    },
    {
      type: 'keyword',
      title: 'Include testing frameworks',
      description:
        'Mentioning Jest, Cypress, or Playwright signals code quality practices that 73% of engineering managers look for.',
      priority: 'medium',
    },
    {
      type: 'content',
      title: 'Add a "Technologies" section',
      description:
        'A clearly formatted skills/technologies section helps ATS parsers categorize your expertise accurately.',
      priority: 'low',
    },
  ],
};

// ── Interview Questions ─────────────────────────────────────────

export const mockInterviewQuestions: InterviewQuestion[] = [
  // HR
  {
    id: 'iq_01',
    category: 'hr',
    question: 'Tell me about yourself and why you\'re interested in this role.',
    difficulty: 'easy',
    tips: [
      'Keep it under 2 minutes',
      'Structure: Present → Past → Future',
      'Connect your experience to the role',
    ],
    sampleAnswer:
      'I\'m a senior frontend engineer with 6 years of experience building React applications at scale. At my current role at Acme Corp, I led the redesign of our dashboard serving 500K users, improving engagement by 35%. I\'m excited about this role because your team is solving problems at the intersection of design and performance — exactly where I thrive.',
  },
  {
    id: 'iq_02',
    category: 'hr',
    question: 'Where do you see yourself in five years?',
    difficulty: 'easy',
    tips: [
      'Show ambition but remain realistic',
      'Align goals with company trajectory',
      'Mention both technical and leadership growth',
    ],
  },
  {
    id: 'iq_03',
    category: 'hr',
    question: 'What are your salary expectations for this position?',
    difficulty: 'medium',
    tips: [
      'Research market rates beforehand',
      'Give a range rather than a fixed number',
      'Consider total compensation, not just base',
    ],
  },
  {
    id: 'iq_04',
    category: 'hr',
    question: 'Why are you leaving your current company?',
    difficulty: 'medium',
    tips: [
      'Stay positive — never badmouth a former employer',
      'Focus on growth opportunities',
      'Frame it as moving toward something, not away',
    ],
  },

  // Technical
  {
    id: 'iq_05',
    category: 'technical',
    question: 'Explain how React\'s reconciliation algorithm works and what role keys play in list rendering.',
    difficulty: 'medium',
    tips: [
      'Mention the virtual DOM diffing process',
      'Explain fiber architecture basics',
      'Discuss why stable keys improve performance',
    ],
    sampleAnswer:
      'React\'s reconciliation compares the previous and next virtual DOM trees using a heuristic O(n) algorithm. It assumes elements of different types produce different trees and uses keys to identify which items in a list changed. Keys help React track element identity across re-renders — without stable keys, React has to unmount and remount elements unnecessarily, causing performance issues and state loss.',
  },
  {
    id: 'iq_06',
    category: 'technical',
    question: 'How would you optimize a React application that has become noticeably slow?',
    difficulty: 'hard',
    tips: [
      'Start with profiling using React DevTools',
      'Mention memoization (React.memo, useMemo, useCallback)',
      'Discuss code splitting and lazy loading',
      'Consider state management architecture',
    ],
  },
  {
    id: 'iq_07',
    category: 'technical',
    question: 'What is the difference between REST and GraphQL? When would you choose one over the other?',
    difficulty: 'easy',
    tips: [
      'Cover over-fetching and under-fetching',
      'Mention type safety of GraphQL schemas',
      'Discuss caching strategies for each',
    ],
  },

  // Behavioral
  {
    id: 'iq_08',
    category: 'behavioral',
    question: 'Tell me about a time you had a significant disagreement with a teammate. How did you resolve it?',
    difficulty: 'medium',
    tips: [
      'Use the STAR method (Situation, Task, Action, Result)',
      'Show empathy and active listening',
      'Highlight the positive outcome',
    ],
    sampleAnswer:
      'At Acme Corp, a colleague and I disagreed on whether to use a monorepo or polyrepo structure for our new platform. I organized a 30-minute discussion where we each presented trade-offs. We ended up with a monorepo approach using Turborepo, combining his concern for independent deployments with my preference for shared tooling. The decision saved the team roughly 10 hours per week in dependency management.',
  },
  {
    id: 'iq_09',
    category: 'behavioral',
    question: 'Describe a project where you had to learn a new technology quickly. How did you approach it?',
    difficulty: 'easy',
    tips: [
      'Show self-directed learning ability',
      'Mention specific learning strategies',
      'Quantify the timeline',
    ],
  },
  {
    id: 'iq_10',
    category: 'behavioral',
    question: 'Give an example of a time you had to deliver results under a tight deadline.',
    difficulty: 'medium',
    tips: [
      'Emphasize prioritization and focus',
      'Show how you managed stakeholder expectations',
      'Mention what you would do differently',
    ],
  },

  // System Design
  {
    id: 'iq_11',
    category: 'system-design',
    question: 'Design a real-time collaborative document editor like Google Docs.',
    difficulty: 'hard',
    tips: [
      'Discuss conflict resolution (OT vs CRDT)',
      'Cover WebSocket architecture',
      'Address eventual consistency',
      'Mention cursor presence and awareness',
    ],
    sampleAnswer:
      'I\'d use CRDTs for conflict-free merging of concurrent edits, with a WebSocket layer for real-time sync. The architecture includes a collaboration service for managing document sessions, a persistence layer writing to PostgreSQL, and an S3-backed version history. Presence would use a lightweight pub/sub channel showing cursor positions and selections in real time.',
  },
  {
    id: 'iq_12',
    category: 'system-design',
    question: 'How would you design a URL shortener that handles 100M requests per day?',
    difficulty: 'medium',
    tips: [
      'Discuss base62 encoding for short URLs',
      'Cover read-heavy caching strategies',
      'Address analytics and click tracking',
    ],
  },
  {
    id: 'iq_13',
    category: 'system-design',
    question: 'Design the backend for a job matching platform with personalized recommendations.',
    difficulty: 'hard',
    tips: [
      'Discuss embedding-based similarity search',
      'Cover real-time indexing of new jobs',
      'Address cold-start problem for new users',
      'Mention A/B testing the recommendation algorithm',
    ],
  },

  // Communication
  {
    id: 'iq_14',
    category: 'communication',
    question: 'How would you explain a complex technical concept to a non-technical stakeholder?',
    difficulty: 'easy',
    tips: [
      'Use analogies and metaphors',
      'Avoid jargon',
      'Focus on business impact, not implementation details',
    ],
    sampleAnswer:
      'I\'d start by understanding their context and what they care about — usually timeline, cost, or user impact. Then I\'d use a relatable analogy. For example, I once explained database indexing to a PM by comparing it to a book\'s table of contents: without it, you have to read every page to find what you need; with it, you jump straight to the answer.',
  },
  {
    id: 'iq_15',
    category: 'communication',
    question: 'How do you handle giving constructive feedback to a peer?',
    difficulty: 'medium',
    tips: [
      'Be specific and focus on behavior, not personality',
      'Use the SBI model (Situation, Behavior, Impact)',
      'Deliver feedback privately and promptly',
    ],
  },
  {
    id: 'iq_16',
    category: 'communication',
    question: 'Describe how you communicate project status and risks to leadership.',
    difficulty: 'medium',
    tips: [
      'Mention regular cadence (standups, weekly updates)',
      'Discuss how you flag risks early',
      'Show proactive problem-solving alongside the risk',
    ],
  },
];

// ── Mock Interview Session ──────────────────────────────────────

export const mockMockSession: MockSession = {
  id: 'sess_01',
  startedAt: '2026-05-20T14:00:00Z',
  endedAt: '2026-05-20T14:35:00Z',
  messages: [
    {
      id: 'msg_01',
      role: 'ai',
      content:
        'Welcome to your mock interview! I\'ll be simulating a senior frontend engineer interview. Let\'s start with a classic — tell me about yourself and your experience.',
      timestamp: '2026-05-20T14:00:00Z',
    },
    {
      id: 'msg_02',
      role: 'user',
      content:
        'Hi! I\'m Alex, a frontend engineer with 6 years of experience. I\'ve been at Acme Corp for 3 years where I lead the frontend team. I\'ve built several React applications from scratch and recently led a major performance optimization initiative.',
      timestamp: '2026-05-20T14:01:30Z',
    },
    {
      id: 'msg_03',
      role: 'ai',
      content:
        'Great introduction! You mentioned a performance optimization initiative — can you walk me through the specific problem you identified, the approach you took, and the measurable outcomes?',
      timestamp: '2026-05-20T14:02:00Z',
    },
    {
      id: 'msg_04',
      role: 'user',
      content:
        'Our dashboard had grown to 3.2 seconds load time, which was causing a 15% drop in daily active users. I profiled the app using React DevTools and Chrome Lighthouse, identified unnecessary re-renders in our data grid component, implemented virtualization with react-window, added code splitting for route-based chunks, and optimized our bundle with tree shaking. We got load time down to 1.2 seconds and DAU recovered within 2 weeks.',
      timestamp: '2026-05-20T14:04:00Z',
    },
    {
      id: 'msg_05',
      role: 'ai',
      content:
        'Excellent answer! You structured it well with clear problem identification, diagnostic approach, specific solutions, and measurable results. Now let\'s move to a technical question: can you explain how React\'s reconciliation algorithm works?',
      timestamp: '2026-05-20T14:04:30Z',
    },
    {
      id: 'msg_06',
      role: 'user',
      content:
        'React uses a virtual DOM diffing algorithm to efficiently update the real DOM. It compares the previous virtual DOM tree with the new one using a heuristic O(n) approach. The key assumptions are that elements of different types produce different trees, and developers can hint at stability using keys. The fiber architecture allows React to pause and resume work, enabling concurrent features like Suspense.',
      timestamp: '2026-05-20T14:06:30Z',
    },
    {
      id: 'msg_07',
      role: 'ai',
      content:
        'Solid explanation. You covered the core concepts well — virtual DOM diffing, heuristic approach, and fiber architecture. A great addition would be to mention how React batches state updates for performance. Let\'s try a behavioral question next: tell me about a time you mentored a junior developer.',
      timestamp: '2026-05-20T14:07:00Z',
    },
    {
      id: 'msg_08',
      role: 'user',
      content:
        'I paired with a junior dev who struggled with state management in a complex form. Instead of just fixing it, I spent an hour whiteboarding the data flow, explained useReducer vs useState trade-offs, and helped them build a reusable form hook. They ended up owning the entire forms module and presented the architecture to the team. Mentoring is one of my favorite parts of being senior.',
      timestamp: '2026-05-20T14:09:00Z',
    },
  ],
  scores: {
    confidence: 85,
    communication: 90,
    technical: 82,
    overall: 86,
  },
  feedback:
    'Strong performance overall. Your technical answers are solid and well-structured. To improve, consider adding more specific metrics to behavioral answers and practice explaining concurrent React features in more depth. Your communication style is clear and engaging — keep it up!',
};

// ── Analytics ───────────────────────────────────────────────────

export const mockAnalytics: AnalyticsData = {
  interviewPerformance: [
    { date: '2025-12-01', score: 62 },
    { date: '2026-01-01', score: 68 },
    { date: '2026-02-01', score: 74 },
    { date: '2026-03-01', score: 79 },
    { date: '2026-04-01', score: 83 },
    { date: '2026-05-01', score: 86 },
  ],
  applicationSuccess: [
    { month: 'Dec', applied: 12, interviews: 3, offers: 0 },
    { month: 'Jan', applied: 18, interviews: 5, offers: 1 },
    { month: 'Feb', applied: 15, interviews: 6, offers: 1 },
    { month: 'Mar', applied: 22, interviews: 8, offers: 2 },
    { month: 'Apr', applied: 20, interviews: 9, offers: 2 },
    { month: 'May', applied: 14, interviews: 7, offers: 3 },
  ],
  skillGrowth: [
    { skill: 'React', level: 9, maxLevel: 10 },
    { skill: 'TypeScript', level: 8, maxLevel: 10 },
    { skill: 'System Design', level: 6, maxLevel: 10 },
    { skill: 'Node.js', level: 7, maxLevel: 10 },
    { skill: 'GraphQL', level: 7, maxLevel: 10 },
    { skill: 'AWS', level: 4, maxLevel: 10 },
    { skill: 'Docker', level: 5, maxLevel: 10 },
    { skill: 'Communication', level: 8, maxLevel: 10 },
  ],
  weeklyActivity: [
    { day: 'Mon', hours: 2.5 },
    { day: 'Tue', hours: 1.8 },
    { day: 'Wed', hours: 3.2 },
    { day: 'Thu', hours: 2.0 },
    { day: 'Fri', hours: 1.5 },
    { day: 'Sat', hours: 4.0 },
    { day: 'Sun', hours: 0.5 },
  ],
};

// ── Admin Stats ─────────────────────────────────────────────────

export const mockAdminStats: AdminStats = {
  totalUsers: 42_850,
  activeUsers: 18_320,
  totalJobs: 156_400,
  aiUsage: 1_247_000,
  revenue: 384_500,
  userGrowth: [
    { month: 'Dec', users: 28_400 },
    { month: 'Jan', users: 31_200 },
    { month: 'Feb', users: 34_600 },
    { month: 'Mar', users: 37_100 },
    { month: 'Apr', users: 40_300 },
    { month: 'May', users: 42_850 },
  ],
  revenueGrowth: [
    { month: 'Dec', revenue: 210_000 },
    { month: 'Jan', revenue: 245_000 },
    { month: 'Feb', revenue: 278_000 },
    { month: 'Mar', revenue: 312_000 },
    { month: 'Apr', revenue: 356_000 },
    { month: 'May', revenue: 384_500 },
  ],
};

// ── Pricing Tiers ───────────────────────────────────────────────

export const pricingTiers: PricingTier[] = [
  {
    name: 'Free',
    price: 0,
    annualPrice: 0,
    description: 'Get started with essential tools for your job search.',
    highlighted: false,
    cta: 'Get Started',
    features: [
      'Basic resume ATS scoring',
      'Browse up to 50 jobs per day',
      '5 AI interview practice questions',
      'Basic job matching',
      'Community support',
    ],
  },
  {
    name: 'Pro',
    price: 29,
    annualPrice: 24,
    description: 'Supercharge your job search with advanced AI features.',
    highlighted: true,
    cta: 'Start Free Trial',
    features: [
      'Advanced AI resume optimization',
      'Unlimited job browsing & matching',
      'Unlimited AI mock interviews',
      'Detailed interview feedback & scoring',
      'Auto-apply up to 20 jobs/day',
      'Priority job alerts',
      'Analytics dashboard',
      'Email support',
    ],
  },
  {
    name: 'Premium AI',
    price: 59,
    annualPrice: 49,
    description: 'The ultimate AI career copilot for serious professionals.',
    highlighted: false,
    cta: 'Go Premium',
    features: [
      'Everything in Pro',
      'GPT-4 powered resume rewriting',
      'Company-specific interview prep',
      'Salary negotiation coaching',
      'Auto-apply up to 100 jobs/day',
      'Dedicated career advisor AI',
      'Custom cover letter generation',
      'Priority support & onboarding',
    ],
  },
];

// ── FAQ Items ───────────────────────────────────────────────────

export const faqItems: FAQItem[] = [
  {
    question: 'How does the AI resume analysis work?',
    answer:
      'Our AI analyzes your resume against thousands of job descriptions using natural language processing. It identifies missing keywords, suggests content improvements, and scores your resume for ATS compatibility — the automated systems that 75% of employers use to filter applicants.',
    category: 'product',
  },
  {
    question: 'Is my data secure and private?',
    answer:
      'Absolutely. We use AES-256 encryption for data at rest and TLS 1.3 for data in transit. Your resume and personal information are never shared with employers without your explicit consent. We are SOC 2 Type II certified and GDPR compliant.',
    category: 'security',
  },
  {
    question: 'How does auto-apply work?',
    answer:
      'Auto-apply uses your profile, resume, and preferences to automatically submit tailored applications to matching jobs. You set criteria like minimum match percentage, preferred companies, and location. Every application is logged so you maintain full visibility and control.',
    category: 'product',
  },
  {
    question: 'Can I cancel my subscription at any time?',
    answer:
      'Yes, you can cancel anytime from your account settings. Your Pro or Premium features will remain active until the end of your current billing period. No questions asked, no hidden fees.',
    category: 'billing',
  },
  {
    question: 'What makes AI mock interviews different from practice questions?',
    answer:
      'Our AI mock interviews are dynamic conversations that adapt to your responses in real time. The AI evaluates your answers on confidence, communication, and technical accuracy, then provides actionable feedback. It\'s like practicing with a senior interviewer available 24/7.',
    category: 'product',
  },
  {
    question: 'Do you support international job markets?',
    answer:
      'Currently, we support job matching in the US, UK, Canada, Germany, and Australia, with more markets launching quarterly. Our interview preparation and resume tools work for any market since they focus on universal best practices.',
    category: 'general',
  },
  {
    question: 'How accurate is the job match percentage?',
    answer:
      'Our matching algorithm considers skills overlap, experience level, location preferences, salary range, and role type. On average, candidates who apply to jobs with 80%+ match scores are 3x more likely to get an interview compared to unfiltered applications.',
    category: 'product',
  },
  {
    question: 'What happens to my data if I delete my account?',
    answer:
      'When you delete your account, all personal data including resumes, interview recordings, and application history is permanently erased from our servers within 30 days. Anonymized, aggregated analytics may be retained for product improvement.',
    category: 'security',
  },
  {
    question: 'Can I use Interfie alongside other job platforms?',
    answer:
      'Absolutely! Interfie is designed to complement your existing job search. Use our AI tools to optimize your resume and practice interviews, then apply directly on LinkedIn, Indeed, or any other platform. Our Pro and Premium tiers also support direct applications.',
    category: 'general',
  },
];

// ── Testimonials ────────────────────────────────────────────────

export const testimonials: Testimonial[] = [
  {
    name: 'Sarah Chen',
    role: 'Software Engineer',
    company: 'Google',
    content:
      'Interfie\'s mock interview feature was a game-changer. The AI feedback helped me identify weak spots I didn\'t even know I had. Landed my dream role at Google after just 3 weeks of practice.',
    avatar: 'https://api.dicebear.com/9.x/notionists/svg?seed=Sarah',
  },
  {
    name: 'Marcus Williams',
    role: 'Product Manager',
    company: 'Airbnb',
    content:
      'The resume optimization alone was worth the subscription. My ATS score went from 52 to 91, and I started getting 4x more callbacks. The auto-apply feature saved me hours every week.',
    avatar: 'https://api.dicebear.com/9.x/notionists/svg?seed=Marcus',
  },
  {
    name: 'Priya Patel',
    role: 'Data Scientist',
    company: 'Meta',
    content:
      'As someone switching careers, Interfie\'s AI identified exactly which skills I needed to highlight. The tailored interview prep for each company made me feel incredibly prepared. Highly recommend!',
    avatar: 'https://api.dicebear.com/9.x/notionists/svg?seed=Priya',
  },
  {
    name: 'James Rodriguez',
    role: 'DevOps Engineer',
    company: 'Netflix',
    content:
      'I was skeptical about AI career tools, but Interfie genuinely delivers. The job matching is scary accurate — it found roles I never would have discovered on my own. Worth every penny.',
    avatar: 'https://api.dicebear.com/9.x/notionists/svg?seed=James',
  },
];

// ── Recent Activities ───────────────────────────────────────────

export const mockActivities: Activity[] = [
  {
    id: 'act_01',
    type: 'match',
    title: 'New job match: Senior Frontend Engineer at Stripe',
    description: '95% match based on your skills and preferences.',
    timestamp: '2026-05-22T08:30:00Z',
    icon: '🎯',
  },
  {
    id: 'act_02',
    type: 'application',
    title: 'Application viewed by Vercel',
    description: 'Your application for Full Stack Developer was opened by a recruiter.',
    timestamp: '2026-05-21T16:45:00Z',
    icon: '👀',
  },
  {
    id: 'act_03',
    type: 'interview',
    title: 'Mock interview completed',
    description: 'Scored 86/100 in your latest practice session. Communication improved by 8%.',
    timestamp: '2026-05-20T14:35:00Z',
    icon: '🎤',
  },
  {
    id: 'act_04',
    type: 'resume',
    title: 'Resume ATS score updated',
    description: 'Your score improved from 72 to 78 after applying suggested changes.',
    timestamp: '2026-05-19T10:00:00Z',
    icon: '📄',
  },
  {
    id: 'act_05',
    type: 'application',
    title: 'Auto-applied to 5 jobs',
    description: 'Applications sent to Linear, Notion, Figma, Datadog, and Cloudflare.',
    timestamp: '2026-05-18T09:00:00Z',
    icon: '🚀',
  },
  {
    id: 'act_06',
    type: 'match',
    title: 'New job match: Backend Engineer at Linear',
    description: '91% match — strong alignment with your TypeScript and Node.js skills.',
    timestamp: '2026-05-17T11:20:00Z',
    icon: '🎯',
  },
  {
    id: 'act_07',
    type: 'interview',
    title: 'Interview scheduled with Stripe',
    description: 'Technical phone screen on May 25th at 2:00 PM PST.',
    timestamp: '2026-05-16T14:00:00Z',
    icon: '📅',
  },
];

// ── Skills, Locations, Roles ────────────────────────────────────

export const allSkills: string[] = [
  'React',
  'TypeScript',
  'JavaScript',
  'Node.js',
  'Python',
  'Go',
  'Rust',
  'Java',
  'Swift',
  'GraphQL',
  'REST APIs',
  'PostgreSQL',
  'MongoDB',
  'Redis',
  'Docker',
  'Kubernetes',
  'AWS',
  'GCP',
  'Terraform',
  'CI/CD',
  'Git',
  'Next.js',
  'Vue.js',
  'Svelte',
  'TailwindCSS',
  'Figma',
  'Machine Learning',
  'System Design',
];

export const allLocations: string[] = [
  'San Francisco, CA',
  'New York, NY',
  'Seattle, WA',
  'Austin, TX',
  'Boston, MA',
  'Los Angeles, CA',
  'Chicago, IL',
  'Denver, CO',
  'London, UK',
  'Berlin, Germany',
  'Toronto, Canada',
  'Bengaluru, India',
  'Delhi NCR, India',
  'Mumbai, India',
  'Hyderabad, India',
  'Pune, India',
  'Remote (India)',
  'Remote (US)',
  'Remote (Global)',
];

export const allRoles: string[] = [
  'Frontend Engineer',
  'Backend Engineer',
  'Full Stack Developer',
  'Staff Software Engineer',
  'ML Engineer',
  'Data Scientist',
  'DevOps Engineer',
  'iOS Engineer',
  'Android Engineer',
  'Product Designer',
  'Product Manager',
  'Engineering Manager',
  'Security Engineer',
  'Site Reliability Engineer',
];

// ── Auto Apply Logs ─────────────────────────────────────────────

export const autoApplyLogs: AutoApplyLog[] = [
  {
    id: 'aal_01',
    job: mockJobs[4],
    status: 'applied',
    timestamp: '2026-05-22T06:00:00Z',
  },
  {
    id: 'aal_02',
    job: mockJobs[7],
    status: 'applied',
    timestamp: '2026-05-22T06:05:00Z',
  },
  {
    id: 'aal_03',
    job: mockJobs[3],
    status: 'skipped',
    reason: 'Match percentage (65%) below minimum threshold (70%).',
    timestamp: '2026-05-22T06:10:00Z',
  },
  {
    id: 'aal_04',
    job: mockJobs[5],
    status: 'applied',
    timestamp: '2026-05-22T06:15:00Z',
  },
  {
    id: 'aal_05',
    job: mockJobs[9],
    status: 'skipped',
    reason: 'Match percentage (67%) below minimum threshold (70%).',
    timestamp: '2026-05-22T06:20:00Z',
  },
  {
    id: 'aal_06',
    job: mockJobs[6],
    status: 'failed',
    reason: 'Application portal requires manual CAPTCHA verification.',
    timestamp: '2026-05-22T06:25:00Z',
  },
];
