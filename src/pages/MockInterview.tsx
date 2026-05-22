import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Clock,
  Send,
  X,
  Play,
  ArrowLeft,
  Sparkles,
  MessageSquare,
  Code2,
  Users,
  Award,
  TrendingUp,
  TrendingDown,
  RotateCcw,
  ChevronRight,
  Zap,
} from 'lucide-react';
import { AIChatBubble } from '../components/shared/AIChatBubble';
import { CircularProgress } from '../components/ui/Progress';
import { Button } from '../components/ui/Button';
import { mockMockSession } from '../utils/mockData';
import type { ChatMessage, InterviewScores } from '../types';

const categoryOptions = [
  {
    id: 'hr',
    label: 'HR Interview',
    icon: <Users className="w-6 h-6" />,
    description: 'Culture fit, motivation, and career goals',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 'technical',
    label: 'Technical',
    icon: <Code2 className="w-6 h-6" />,
    description: 'Coding, system design, and architecture',
    color: 'from-violet-500 to-purple-500',
  },
  {
    id: 'behavioral',
    label: 'Behavioral',
    icon: <MessageSquare className="w-6 h-6" />,
    description: 'STAR method, leadership, and teamwork',
    color: 'from-emerald-500 to-teal-500',
  },
];

const aiFollowUps = [
  "That's a great point. Can you walk me through a specific example where you applied that approach?",
  "Interesting. How did you measure the success of that initiative?",
  "I see. What would you do differently if you faced a similar situation today?",
  "Can you elaborate on the technical challenges you encountered and how you resolved them?",
  "How did your team respond to that decision? Were there any disagreements?",
  "That sounds impactful. What was the timeline for delivering that project?",
  "Good answer. Now, let's shift gears — how do you handle situations where requirements change mid-sprint?",
  "Can you describe your approach to code reviews and maintaining code quality?",
  "How do you prioritize tasks when multiple deadlines compete for your attention?",
  "Tell me about a time when you had to learn a new technology quickly for a project.",
];

const feedbackStrengths = [
  'Clear and structured responses',
  'Good use of specific examples',
  'Strong technical vocabulary',
  'Confident communication style',
];

const feedbackImprovements = [
  'Could provide more quantitative metrics',
  'Consider using the STAR method more consistently',
  'Elaborate more on team collaboration aspects',
  'Practice conciseness — some answers were lengthy',
];

export default function MockInterview() {
  const [isStarted, setIsStarted] = useState(false);
  const [isEnded, setIsEnded] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('hr');
  const [timer, setTimer] = useState(0);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [scores, setScores] = useState<InterviewScores>({
    confidence: 72,
    communication: 68,
    technical: 65,
    overall: 68,
  });
  const [followUpIndex, setFollowUpIndex] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Timer
  useEffect(() => {
    if (!isStarted || isEnded) return;
    const interval = setInterval(() => setTimer((t) => t + 1), 1000);
    return () => clearInterval(interval);
  }, [isStarted, isEnded]);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const startInterview = () => {
    setIsStarted(true);
    setMessages(mockMockSession.messages || []);
  };

  const endInterview = () => {
    setIsEnded(true);
  };

  const sendMessage = useCallback(() => {
    if (!inputValue.trim()) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: inputValue.trim(),
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Update scores slightly
    setScores((prev) => ({
      confidence: Math.min(100, prev.confidence + Math.floor(Math.random() * 3) + 1),
      communication: Math.min(100, prev.communication + Math.floor(Math.random() * 3) + 1),
      technical: Math.min(100, prev.technical + Math.floor(Math.random() * 2) + 1),
      overall: Math.round((prev.confidence + prev.communication + prev.technical) / 3),
    }));

    // AI response after delay
    setTimeout(() => {
      const aiMessage: ChatMessage = {
        id: `ai-${Date.now()}`,
        role: 'ai',
        content: aiFollowUps[followUpIndex % aiFollowUps.length],
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);
      setFollowUpIndex((i) => i + 1);
    }, 1500);
  }, [inputValue, followUpIndex]);

  const overallScore = Math.round(
    (scores.confidence + scores.communication + scores.technical) / 3
  );

  // Start Screen
  if (!isStarted) {
    return (
      <div className="min-h-screen bg-zinc-900 text-white flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-lg w-full text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-blue-500/25">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold mb-3">Ready for your mock interview?</h1>
            <p className="text-zinc-400 text-lg">
              Practice with AI and get real-time feedback on your performance.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-3 mb-8"
          >
            <p className="text-sm text-zinc-500 uppercase tracking-wider font-semibold mb-4">
              Choose a category
            </p>
            {categoryOptions.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all ${
                  selectedCategory === cat.id
                    ? 'border-blue-500 bg-blue-500/10'
                    : 'border-zinc-700 bg-zinc-800/50 hover:border-zinc-600'
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-white`}
                >
                  {cat.icon}
                </div>
                <div className="text-left">
                  <p className="font-semibold">{cat.label}</p>
                  <p className="text-sm text-zinc-400">{cat.description}</p>
                </div>
                {selectedCategory === cat.id && (
                  <ChevronRight className="w-5 h-5 text-blue-400 ml-auto" />
                )}
              </button>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <button
              onClick={startInterview}
              className="w-full py-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-xl hover:from-blue-600 hover:to-indigo-700 transition-all shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2"
            >
              <Play className="w-5 h-5" />
              Start Interview
            </button>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  // End Screen
  if (isEnded) {
    return (
      <div className="min-h-screen bg-zinc-900 text-white flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl w-full"
        >
          <div className="text-center mb-10">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
              className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-blue-500/25"
            >
              <Award className="w-10 h-10 text-white" />
            </motion.div>
            <h1 className="text-3xl font-bold mb-2">Interview Complete!</h1>
            <p className="text-zinc-400">
              Duration: {formatTime(timer)} · {messages.length} messages exchanged
            </p>
          </div>

          {/* Final Scores */}
          <div className="grid grid-cols-3 gap-4 mb-10">
            {[
              { label: 'Confidence', value: scores.confidence, color: '#3b82f6' },
              { label: 'Communication', value: scores.communication, color: '#10b981' },
              { label: 'Technical', value: scores.technical, color: '#8b5cf6' },
            ].map((score, i) => (
              <motion.div
                key={score.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="bg-zinc-800 border border-zinc-700 rounded-xl p-6 text-center"
              >
                <div className="flex justify-center mb-3">
                  <CircularProgress value={score.value} color={score.color} size={80} />
                </div>
                <p className="text-sm text-zinc-400">{score.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Overall */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-zinc-800 border border-zinc-700 rounded-xl p-6 text-center mb-8"
          >
            <p className="text-sm text-zinc-400 mb-1">Overall Score</p>
            <p className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
              {overallScore}
            </p>
            <p className="text-sm text-zinc-500 mt-1">out of 100</p>
          </motion.div>

          {/* Feedback */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-zinc-800 border border-zinc-700 rounded-xl p-5"
            >
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="w-4 h-4 text-emerald-400" />
                <p className="font-semibold text-emerald-400">Strengths</p>
              </div>
              <ul className="space-y-2">
                {feedbackStrengths.map((s, i) => (
                  <li key={i} className="text-sm text-zinc-300 flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                    {s}
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
              className="bg-zinc-800 border border-zinc-700 rounded-xl p-5"
            >
              <div className="flex items-center gap-2 mb-3">
                <TrendingDown className="w-4 h-4 text-amber-400" />
                <p className="font-semibold text-amber-400">Areas to Improve</p>
              </div>
              <ul className="space-y-2">
                {feedbackImprovements.map((s, i) => (
                  <li key={i} className="text-sm text-zinc-300 flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                    {s}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex gap-3"
          >
            <button
              onClick={() => {
                setIsStarted(false);
                setIsEnded(false);
                setTimer(0);
                setMessages([]);
                setScores({ confidence: 72, communication: 68, technical: 65, overall: 68 });
                setFollowUpIndex(0);
              }}
              className="flex-1 py-3 bg-zinc-800 border border-zinc-700 text-white font-medium rounded-xl hover:bg-zinc-700 transition-colors flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              Practice Again
            </button>
            <a
              href="/dashboard"
              className="flex-1 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-medium rounded-xl hover:from-blue-600 hover:to-indigo-700 transition-all flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Dashboard
            </a>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  // Interview UI
  return (
    <div className="min-h-screen bg-zinc-900 text-white flex flex-col">
      {/* Top Bar */}
      <div className="h-16 border-b border-zinc-800 flex items-center justify-between px-6 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight">Interfie</span>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-zinc-800 rounded-lg border border-zinc-700">
          <Clock className="w-4 h-4 text-zinc-400" />
          <span className="font-mono text-sm font-semibold">{formatTime(timer)}</span>
        </div>
        <button
          onClick={endInterview}
          className="flex items-center gap-2 px-4 py-2 bg-red-500/10 text-red-400 rounded-lg border border-red-500/20 hover:bg-red-500/20 transition-colors text-sm font-medium"
        >
          <X className="w-4 h-4" />
          End Interview
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            <AnimatePresence>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  <AIChatBubble message={msg} />
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Typing Indicator */}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 max-w-xs"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div className="bg-zinc-800 border border-zinc-700 rounded-2xl rounded-bl-md px-4 py-3">
                  <div className="flex gap-1">
                    <motion.span
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1.2, repeat: Infinity, delay: 0 }}
                      className="w-2 h-2 bg-zinc-400 rounded-full"
                    />
                    <motion.span
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1.2, repeat: Infinity, delay: 0.2 }}
                      className="w-2 h-2 bg-zinc-400 rounded-full"
                    />
                    <motion.span
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1.2, repeat: Infinity, delay: 0.4 }}
                      className="w-2 h-2 bg-zinc-400 rounded-full"
                    />
                  </div>
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Bar */}
          <div className="p-4 border-t border-zinc-800">
            <div className="flex gap-3 items-center max-w-3xl mx-auto">
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && sendMessage()}
                placeholder="Type your answer..."
                className="flex-1 bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 transition-colors"
              />
              <button
                onClick={sendMessage}
                disabled={!inputValue.trim()}
                className="w-11 h-11 bg-blue-500 rounded-xl flex items-center justify-center hover:bg-blue-600 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Panel: Live Scoring */}
        <div className="w-80 border-l border-zinc-800 p-6 overflow-y-auto hidden lg:block">
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-4">
                Live Scoring
              </h3>

              {/* Score Gauges */}
              <div className="space-y-6">
                {[
                  { label: 'Confidence', value: scores.confidence, color: '#3b82f6' },
                  { label: 'Communication', value: scores.communication, color: '#10b981' },
                  { label: 'Technical', value: scores.technical, color: '#8b5cf6' },
                ].map((score) => (
                  <div key={score.label} className="flex items-center gap-4">
                    <CircularProgress value={score.value} color={score.color} size={60} />
                    <div>
                      <p className="text-sm font-medium text-white">{score.label}</p>
                      <p className="text-xs text-zinc-500">{score.value}/100</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Overall Score */}
              <div className="mt-6 p-4 bg-zinc-800 border border-zinc-700 rounded-xl text-center">
                <p className="text-xs text-zinc-500 mb-1">Overall</p>
                <p className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                  {overallScore}
                </p>
              </div>
            </div>

            {/* Live Feedback */}
            <div>
              <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-3">
                Feedback
              </h3>
              <div className="space-y-2">
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
                  <p className="text-xs text-emerald-400">
                    Good structure in your responses. Keep using specific examples.
                  </p>
                </div>
                <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                  <p className="text-xs text-blue-400">
                    Try to include more quantitative results when describing achievements.
                  </p>
                </div>
                <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
                  <p className="text-xs text-amber-400">
                    Consider being more concise — aim for 60-90 second answers.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
