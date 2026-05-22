import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Brain,
  Clock,
  Target,
  Lightbulb,
  Play,
  Users,
  Code2,
  MessageSquare,
  Layout,
  Mic,
  TrendingUp,
  Star,
  Flame,
} from 'lucide-react';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { Card } from '../components/ui/Card';
import { Tabs } from '../components/ui/Tabs';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { ProgressBar } from '../components/ui/Progress';
import { mockInterviewQuestions } from '../utils/mockData';

const categories = [
  { id: 'hr', label: 'HR', icon: <Users className="w-4 h-4" /> },
  { id: 'technical', label: 'Technical', icon: <Code2 className="w-4 h-4" /> },
  { id: 'behavioral', label: 'Behavioral', icon: <MessageSquare className="w-4 h-4" /> },
  { id: 'system_design', label: 'System Design', icon: <Layout className="w-4 h-4" /> },
  { id: 'communication', label: 'Communication', icon: <Mic className="w-4 h-4" /> },
];

const difficultyConfig: Record<string, { variant: 'success' | 'warning' | 'danger'; label: string }> = {
  easy: { variant: 'success', label: 'Easy' },
  medium: { variant: 'warning', label: 'Medium' },
  hard: { variant: 'danger', label: 'Hard' },
};

const studyPlan = {
  focusAreas: [
    { topic: 'System Design Fundamentals', priority: 'high', timeEstimate: '2 hours' },
    { topic: 'Behavioral STAR Method', priority: 'medium', timeEstimate: '1.5 hours' },
    { topic: 'React Advanced Patterns', priority: 'high', timeEstimate: '3 hours' },
    { topic: 'Communication & Clarity', priority: 'low', timeEstimate: '1 hour' },
  ],
  recommendedTopics: [
    'Microservices Architecture',
    'State Management Patterns',
    'Conflict Resolution Scenarios',
    'API Design Best Practices',
    'Leadership & Ownership Stories',
  ],
  totalEstimatedTime: '7.5 hours',
};

const priorityColors: Record<string, string> = {
  high: 'text-red-600 bg-red-50',
  medium: 'text-amber-600 bg-amber-50',
  low: 'text-blue-600 bg-blue-50',
};

export default function InterviewPrep() {
  const [activeTab, setActiveTab] = useState('hr');

  const filteredQuestions = useMemo(
    () => mockInterviewQuestions.filter((q) => q.category === activeTab),
    [activeTab]
  );

  const practicedCount = useMemo(
    () => filteredQuestions.filter((q) => q.practiced).length,
    [filteredQuestions]
  );

  const totalQuestions = filteredQuestions.length;
  const progressPercent = totalQuestions > 0 ? (practicedCount / totalQuestions) * 100 : 0;

  const tabItems = categories.map((cat) => ({
    id: cat.id,
    label: cat.label,
    icon: cat.icon,
  }));

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2.5 bg-violet-50 rounded-xl">
              <BookOpen className="w-6 h-6 text-violet-500" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Interview Preparation</h1>
          </div>
          <p className="text-gray-500 ml-14">
            Practice questions across categories and track your readiness.
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="mb-6"
        >
          <Tabs tabs={tabItems} activeTab={activeTab} onChange={setActiveTab} />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Progress */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Target className="w-4 h-4 text-gray-400" />
                      <span className="text-sm font-medium text-gray-700">
                        Category Progress
                      </span>
                    </div>
                    <span className="text-sm font-semibold text-gray-900">
                      {practicedCount}/{totalQuestions} practiced
                    </span>
                  </div>
                  <ProgressBar value={progressPercent} />
                  <p className="text-xs text-gray-400 mt-2">
                    {progressPercent >= 80
                      ? 'Great progress! You\'re almost ready.'
                      : progressPercent >= 50
                      ? 'Good work! Keep practicing to improve.'
                      : 'Keep going — practice makes perfect.'}
                  </p>
                </div>
              </Card>
            </motion.div>

            {/* Question Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredQuestions.map((question, index) => {
                const difficulty = difficultyConfig[question.difficulty] || difficultyConfig.medium;
                return (
                  <motion.div
                    key={question.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + index * 0.04 }}
                  >
                    <Card className="h-full hover:shadow-md transition-shadow">
                      <div className="p-5 flex flex-col h-full">
                        <div className="flex items-start justify-between gap-2 mb-3">
                          <Badge variant={difficulty.variant}>{difficulty.label}</Badge>
                          {question.practiced && (
                            <span className="flex items-center gap-1 text-xs text-emerald-600">
                              <Star className="w-3 h-3 fill-emerald-500" />
                              Practiced
                            </span>
                          )}
                        </div>
                        <h3 className="text-sm font-semibold text-gray-900 mb-3 leading-snug flex-1">
                          {question.question}
                        </h3>
                        {question.tips && question.tips.length > 0 && (
                          <div className="flex items-start gap-2 mb-4 p-2.5 bg-amber-50 rounded-lg border border-amber-100">
                            <Lightbulb className="w-3.5 h-3.5 text-amber-500 mt-0.5 shrink-0" />
                            <p className="text-xs text-amber-800 leading-relaxed line-clamp-2">
                              {question.tips[0]}
                            </p>
                          </div>
                        )}
                        <Button variant="primary" className="w-full mt-auto">
                          <Play className="w-3.5 h-3.5 mr-1.5" />
                          Practice
                        </Button>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </div>

            {filteredQuestions.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16"
              >
                <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 font-medium">No questions in this category yet.</p>
                <p className="text-sm text-gray-400 mt-1">
                  Check back soon — new questions are added regularly.
                </p>
              </motion.div>
            )}
          </div>

          {/* Right Sidebar: AI Study Plan */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="sticky top-24 space-y-6"
            >
              <Card>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-5">
                    <Brain className="w-5 h-5 text-violet-500" />
                    <h2 className="text-lg font-semibold text-gray-900">AI Study Plan</h2>
                  </div>

                  {/* Focus Areas */}
                  <div className="mb-6">
                    <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                      Focus Areas This Week
                    </h3>
                    <div className="space-y-3">
                      {studyPlan.focusAreas.map((area, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-3 p-3 rounded-lg bg-gray-50 border border-gray-100"
                        >
                          <Flame
                            className={`w-4 h-4 mt-0.5 shrink-0 ${
                              area.priority === 'high'
                                ? 'text-red-500'
                                : area.priority === 'medium'
                                ? 'text-amber-500'
                                : 'text-blue-500'
                            }`}
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900">{area.topic}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <span
                                className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${
                                  priorityColors[area.priority]
                                }`}
                              >
                                {area.priority.toUpperCase()}
                              </span>
                              <span className="text-xs text-gray-400 flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {area.timeEstimate}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Recommended Topics */}
                  <div className="mb-6">
                    <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                      Recommended Topics
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {studyPlan.recommendedTopics.map((topic) => (
                        <span
                          key={topic}
                          className="px-2.5 py-1 bg-violet-50 text-violet-700 text-xs rounded-full border border-violet-100"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Estimated Prep Time */}
                  <div className="p-4 bg-gradient-to-br from-violet-50 to-indigo-50 rounded-xl border border-violet-100">
                    <div className="flex items-center gap-2 mb-1">
                      <TrendingUp className="w-4 h-4 text-violet-600" />
                      <p className="text-sm font-semibold text-violet-900">
                        Estimated Prep Time
                      </p>
                    </div>
                    <p className="text-2xl font-bold text-violet-700">
                      {studyPlan.totalEstimatedTime}
                    </p>
                    <p className="text-xs text-violet-600 mt-1">
                      Spread across the week for optimal retention
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
