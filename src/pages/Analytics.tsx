import { motion } from 'framer-motion';
import {
  TrendingUp,
  BarChart3,
  Target,
  Percent,
  Activity,
  Calendar,
} from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
  Legend,
} from 'recharts';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { Card } from '../components/ui/Card';
import { StatsCard } from '../components/shared/StatsCard';
import { mockAnalytics } from '../utils/mockData';

const interviewPerformance = [
  { date: 'Jan', score: 62 },
  { date: 'Feb', score: 68 },
  { date: 'Mar', score: 71 },
  { date: 'Apr', score: 75 },
  { date: 'May', score: 73 },
  { date: 'Jun', score: 79 },
  { date: 'Jul', score: 82 },
  { date: 'Aug', score: 85 },
  { date: 'Sep', score: 81 },
  { date: 'Oct', score: 88 },
  { date: 'Nov', score: 86 },
  { date: 'Dec', score: 91 },
];

const applicationPipeline = [
  { month: 'Jul', applied: 12, interviews: 5, offers: 1 },
  { month: 'Aug', applied: 15, interviews: 7, offers: 2 },
  { month: 'Sep', applied: 10, interviews: 4, offers: 1 },
  { month: 'Oct', applied: 18, interviews: 9, offers: 3 },
  { month: 'Nov', applied: 14, interviews: 6, offers: 2 },
  { month: 'Dec', applied: 20, interviews: 11, offers: 4 },
];

const skillGrowth = [
  { skill: 'React', current: 92, baseline: 70 },
  { skill: 'System Design', current: 78, baseline: 45 },
  { skill: 'Communication', current: 85, baseline: 60 },
  { skill: 'Algorithms', current: 74, baseline: 50 },
  { skill: 'Leadership', current: 80, baseline: 55 },
  { skill: 'TypeScript', current: 88, baseline: 65 },
];

const weeklyActivity = [
  { day: 'Mon', hours: 2.5 },
  { day: 'Tue', hours: 3.2 },
  { day: 'Wed', hours: 1.8 },
  { day: 'Thu', hours: 4.1 },
  { day: 'Fri', hours: 2.9 },
  { day: 'Sat', hours: 1.2 },
  { day: 'Sun', hours: 0.8 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-3 text-xs">
      <p className="font-semibold text-gray-900 mb-1">{label}</p>
      {payload.map((entry: any, i: number) => (
        <p key={i} className="text-gray-600" style={{ color: entry.color }}>
          {entry.name}: <span className="font-semibold">{entry.value}</span>
        </p>
      ))}
    </div>
  );
};

export default function Analytics() {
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
            <div className="p-2.5 bg-blue-50 rounded-xl">
              <BarChart3 className="w-6 h-6 text-blue-500" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Progress Analytics</h1>
          </div>
          <p className="text-gray-500 ml-14">
            Track your interview performance and career growth over time.
          </p>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        >
          <StatsCard
            title="Total Interviews"
            value="34"
            icon={<Activity className="w-5 h-5" />}
            trend="+8 this month"
            trendUp
          />
          <StatsCard
            title="Avg Score"
            value="82"
            icon={<Target className="w-5 h-5" />}
            trend="+5 from last month"
            trendUp
          />
          <StatsCard
            title="Applications"
            value="48"
            icon={<TrendingUp className="w-5 h-5" />}
            trend="+12 this month"
            trendUp
          />
          <StatsCard
            title="Success Rate"
            value="23%"
            icon={<Percent className="w-5 h-5" />}
            trend="+3% improvement"
            trendUp
          />
        </motion.div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Interview Performance */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-6">
                  <TrendingUp className="w-5 h-5 text-blue-500" />
                  <h3 className="font-semibold text-gray-900">Interview Performance</h3>
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={interviewPerformance}>
                    <defs>
                      <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.2} />
                        <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis
                      dataKey="date"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: '#9ca3af' }}
                    />
                    <YAxis
                      domain={[50, 100]}
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: '#9ca3af' }}
                    />
                    <RechartsTooltip content={<CustomTooltip />} />
                    <Area
                      type="monotone"
                      dataKey="score"
                      stroke="#3b82f6"
                      strokeWidth={2.5}
                      fill="url(#scoreGradient)"
                      name="Score"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </motion.div>

          {/* Application Pipeline */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <Card>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-6">
                  <BarChart3 className="w-5 h-5 text-indigo-500" />
                  <h3 className="font-semibold text-gray-900">Application Pipeline</h3>
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={applicationPipeline} barGap={4}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis
                      dataKey="month"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: '#9ca3af' }}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: '#9ca3af' }}
                    />
                    <RechartsTooltip content={<CustomTooltip />} />
                    <Legend
                      iconType="circle"
                      iconSize={8}
                      wrapperStyle={{ fontSize: 12, paddingTop: 16 }}
                    />
                    <Bar dataKey="applied" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Applied" />
                    <Bar
                      dataKey="interviews"
                      fill="#6366f1"
                      radius={[4, 4, 0, 0]}
                      name="Interviews"
                    />
                    <Bar dataKey="offers" fill="#10b981" radius={[4, 4, 0, 0]} name="Offers" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </motion.div>

          {/* Skill Growth Radar */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-6">
                  <Target className="w-5 h-5 text-violet-500" />
                  <h3 className="font-semibold text-gray-900">Skill Growth</h3>
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <RadarChart data={skillGrowth} cx="50%" cy="50%" outerRadius="70%">
                    <PolarGrid stroke="#e5e7eb" />
                    <PolarAngleAxis
                      dataKey="skill"
                      tick={{ fontSize: 11, fill: '#6b7280' }}
                    />
                    <Radar
                      name="Baseline"
                      dataKey="baseline"
                      stroke="#d1d5db"
                      fill="#d1d5db"
                      fillOpacity={0.15}
                      strokeWidth={1.5}
                    />
                    <Radar
                      name="Current"
                      dataKey="current"
                      stroke="#6366f1"
                      fill="#6366f1"
                      fillOpacity={0.2}
                      strokeWidth={2}
                    />
                    <RechartsTooltip content={<CustomTooltip />} />
                    <Legend
                      iconType="circle"
                      iconSize={8}
                      wrapperStyle={{ fontSize: 12, paddingTop: 16 }}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </motion.div>

          {/* Weekly Activity */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
          >
            <Card>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-6">
                  <Calendar className="w-5 h-5 text-emerald-500" />
                  <h3 className="font-semibold text-gray-900">Weekly Activity</h3>
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={weeklyActivity}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis
                      dataKey="day"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: '#9ca3af' }}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: '#9ca3af' }}
                      label={{
                        value: 'Hours',
                        angle: -90,
                        position: 'insideLeft',
                        style: { fontSize: 11, fill: '#9ca3af' },
                      }}
                    />
                    <RechartsTooltip content={<CustomTooltip />} />
                    <Bar
                      dataKey="hours"
                      fill="#10b981"
                      radius={[6, 6, 0, 0]}
                      name="Hours"
                      barSize={40}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </DashboardLayout>
  );
}
