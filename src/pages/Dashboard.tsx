import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sparkles,
  BookOpen,
  Send,
  Briefcase,
  MessageSquare,
  FileText,
  CheckCircle,
  Upload,
  Search,
  BarChart3,
  Calendar,
  Clock,
} from 'lucide-react';
import DashboardLayout from '../components/layout/DashboardLayout';
import Card from '../components/ui/Card';
import StatsCard from '../components/shared/StatsCard';
import Button from '../components/ui/Button';
import { currentUser, mockActivities } from '../utils/mockData';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } },
};

const suggestions = [
  {
    icon: Sparkles,
    text: 'Improve your resume summary for better ATS scores',
  },
  {
    icon: BookOpen,
    text: 'Practice system design questions before your Google interview',
  },
  {
    icon: Send,
    text: 'Apply to the Senior Frontend role at Stripe — 94% match',
  },
];

const upcomingInterviews = [
  {
    company: 'Google',
    role: 'Senior Frontend Engineer',
    date: 'May 25, 2026',
    time: '10:00 AM',
  },
  {
    company: 'Meta',
    role: 'Staff Engineer',
    date: 'May 27, 2026',
    time: '2:00 PM',
  },
  {
    company: 'Stripe',
    role: 'Frontend Lead',
    date: 'May 30, 2026',
    time: '11:00 AM',
  },
];

const quickActions = [
  { label: 'Upload Resume', icon: Upload, path: '/resume' },
  { label: 'Find Jobs', icon: Search, path: '/jobs' },
  { label: 'Start Interview', icon: MessageSquare, path: '/interview' },
  { label: 'View Analytics', icon: BarChart3, path: '/analytics' },
];

function getActivityIcon(type: string) {
  switch (type) {
    case 'job':
      return Briefcase;
    case 'interview':
      return MessageSquare;
    case 'resume':
      return FileText;
    default:
      return CheckCircle;
  }
}

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

function formatDate(): string {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function Dashboard() {
  return (
    <DashboardLayout>
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-8"
      >
        {/* Greeting */}
        <motion.div variants={item}>
          <h1 className="text-2xl font-bold text-gray-900">
            {getGreeting()}, {currentUser.name}
          </h1>
          <p className="text-gray-500 mt-1">{formatDate()}</p>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          variants={item}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <StatsCard
            label="Job Matches"
            value="24"
            change="+12%"
            trend="up"
          />
          <StatsCard
            label="Applications"
            value="18"
            change="+8%"
            trend="up"
          />
          <StatsCard
            label="Interview Score"
            value="85"
            change="+5%"
            trend="up"
          />
          <StatsCard label="Upcoming" value="3" />
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-6">
            {/* AI Suggestions */}
            <motion.div variants={item}>
              <Card>
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  <span className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-blue-600" />
                    AI Suggestions
                  </span>
                </h2>
                <div className="space-y-2">
                  {suggestions.map((suggestion, index) => {
                    const Icon = suggestion.icon;
                    return (
                      <div
                        key={index}
                        className="flex items-center gap-3 p-3 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                          <Icon className="w-5 h-5 text-blue-600" />
                        </div>
                        <p className="text-sm text-gray-700">
                          {suggestion.text}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </Card>
            </motion.div>

            {/* Recent Activity */}
            <motion.div variants={item}>
              <Card>
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  Recent Activity
                </h2>
                <div className="divide-y divide-gray-100">
                  {mockActivities.slice(0, 5).map((activity, index) => {
                    const Icon = getActivityIcon(activity.type);
                    return (
                      <div
                        key={index}
                        className="flex items-start gap-3 py-3 first:pt-0 last:pb-0"
                      >
                        <div className="flex-shrink-0 w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center mt-0.5">
                          <Icon className="w-4 h-4 text-gray-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-gray-800">
                            {activity.title}
                          </p>
                          <p className="text-xs text-gray-400 mt-0.5">
                            {activity.timestamp}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Card>
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Upcoming Interviews */}
            <motion.div variants={item}>
              <Card>
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  <span className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-blue-600" />
                    Upcoming Interviews
                  </span>
                </h2>
                <div className="space-y-4">
                  {upcomingInterviews.map((interview, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 rounded-lg border border-gray-100 hover:border-blue-200 transition-colors"
                    >
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {interview.company}{' '}
                          <span className="text-gray-400">—</span>{' '}
                          {interview.role}
                        </p>
                        <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {interview.date} at {interview.time}
                        </p>
                      </div>
                      <Button size="sm" variant="outline">
                        Prepare
                      </Button>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>

            {/* Quick Actions */}
            <motion.div variants={item}>
              <Card>
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  Quick Actions
                </h2>
                <div className="grid grid-cols-2 gap-3">
                  {quickActions.map((action) => {
                    const Icon = action.icon;
                    return (
                      <Link key={action.path} to={action.path}>
                        <div className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl border border-gray-100 bg-gray-50/50 hover:shadow-md hover:scale-[1.03] transition-all cursor-pointer">
                          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                            <Icon className="w-5 h-5 text-blue-600" />
                          </div>
                          <span className="text-sm font-medium text-gray-700">
                            {action.label}
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </DashboardLayout>
  );
}
