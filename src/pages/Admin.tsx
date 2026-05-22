import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Shield,
  Users,
  Activity,
  Briefcase,
  DollarSign,
  Eye,
  Ban,
  Brain,
  Clock,
  MessageSquare,
  CheckCircle2,
  XCircle,
  TrendingUp,
  BarChart3,
} from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { Card } from '../components/ui/Card';
import { StatsCard } from '../components/shared/StatsCard';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';

const userGrowthData = [
  { month: 'Jan', users: 3200 },
  { month: 'Feb', users: 4100 },
  { month: 'Mar', users: 5400 },
  { month: 'Apr', users: 6800 },
  { month: 'May', users: 7900 },
  { month: 'Jun', users: 8600 },
  { month: 'Jul', users: 9100 },
  { month: 'Aug', users: 9800 },
  { month: 'Sep', users: 10400 },
  { month: 'Oct', users: 11200 },
  { month: 'Nov', users: 12100 },
  { month: 'Dec', users: 12847 },
];

const revenueData = [
  { month: 'Jul', revenue: 28400 },
  { month: 'Aug', revenue: 31200 },
  { month: 'Sep', revenue: 34800 },
  { month: 'Oct', revenue: 38600 },
  { month: 'Nov', revenue: 42100 },
  { month: 'Dec', revenue: 48200 },
];

const mockUsers = [
  { id: 1, name: 'Sarah Mitchell', email: 'sarah.m@email.com', plan: 'Pro', status: 'active', joined: 'Jan 12, 2026' },
  { id: 2, name: 'David Chen', email: 'david.c@email.com', plan: 'Premium AI', status: 'active', joined: 'Feb 5, 2026' },
  { id: 3, name: 'Emily Rodriguez', email: 'emily.r@email.com', plan: 'Free', status: 'active', joined: 'Mar 18, 2026' },
  { id: 4, name: 'James Wilson', email: 'james.w@email.com', plan: 'Pro', status: 'suspended', joined: 'Apr 2, 2026' },
  { id: 5, name: 'Lisa Thompson', email: 'lisa.t@email.com', plan: 'Free', status: 'active', joined: 'May 10, 2026' },
];

const moderationQueue = [
  {
    id: 1,
    type: 'Report',
    content: 'Inappropriate job listing flagged: "Work from Home — Guaranteed $10k/week"',
    reporter: 'Emily Rodriguez',
    time: '2 hours ago',
  },
  {
    id: 2,
    type: 'Review',
    content: 'User account flagged for suspicious login activity from multiple locations',
    reporter: 'System',
    time: '5 hours ago',
  },
  {
    id: 3,
    type: 'Report',
    content: 'Spam detected in resume upload: file contains malicious macro content',
    reporter: 'System',
    time: '1 day ago',
  },
];

const planColors: Record<string, string> = {
  Free: 'bg-gray-100 text-gray-700',
  Pro: 'bg-blue-100 text-blue-700',
  'Premium AI': 'bg-violet-100 text-violet-700',
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-3 text-xs">
      <p className="font-semibold text-gray-900 mb-1">{label}</p>
      {payload.map((entry: any, i: number) => (
        <p key={i} className="text-gray-600" style={{ color: entry.color }}>
          {entry.name}: <span className="font-semibold">{entry.value.toLocaleString()}</span>
        </p>
      ))}
    </div>
  );
};

export default function Admin() {
  const [selectedUser, setSelectedUser] = useState<number | null>(null);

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
            <div className="p-2.5 bg-red-50 rounded-xl">
              <Shield className="w-6 h-6 text-red-500" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Admin Panel</h1>
          </div>
          <p className="text-gray-500 ml-14">
            Platform overview, user management, and moderation tools.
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
            title="Total Users"
            value="12,847"
            icon={<Users className="w-5 h-5" />}
            trend="+847 this month"
            trendUp
          />
          <StatsCard
            title="Active Today"
            value="3,291"
            icon={<Activity className="w-5 h-5" />}
            trend="+12% vs yesterday"
            trendUp
          />
          <StatsCard
            title="Total Jobs"
            value="8,432"
            icon={<Briefcase className="w-5 h-5" />}
            trend="+234 new listings"
            trendUp
          />
          <StatsCard
            title="Revenue"
            value="$48.2k"
            icon={<DollarSign className="w-5 h-5" />}
            trend="+14.5% vs last month"
            trendUp
          />
        </motion.div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-6">
                  <TrendingUp className="w-5 h-5 text-blue-500" />
                  <h3 className="font-semibold text-gray-900">User Growth</h3>
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={userGrowthData}>
                    <defs>
                      <linearGradient id="userGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.2} />
                        <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
                    <RechartsTooltip content={<CustomTooltip />} />
                    <Area type="monotone" dataKey="users" stroke="#3b82f6" strokeWidth={2.5} fill="url(#userGradient)" name="Users" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <Card>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-6">
                  <BarChart3 className="w-5 h-5 text-emerald-500" />
                  <h3 className="font-semibold text-gray-900">Revenue</h3>
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                    <RechartsTooltip content={<CustomTooltip />} />
                    <Bar dataKey="revenue" fill="#10b981" radius={[6, 6, 0, 0]} name="Revenue" barSize={40} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* User Management */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <Card>
            <div className="p-6">
              <div className="flex items-center gap-2 mb-6">
                <Users className="w-5 h-5 text-gray-400" />
                <h3 className="font-semibold text-gray-900">User Management</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-100">
                      <th className="text-left py-3 font-medium text-gray-500">Name</th>
                      <th className="text-left py-3 font-medium text-gray-500">Email</th>
                      <th className="text-left py-3 font-medium text-gray-500">Plan</th>
                      <th className="text-left py-3 font-medium text-gray-500">Status</th>
                      <th className="text-left py-3 font-medium text-gray-500">Joined</th>
                      <th className="text-right py-3 font-medium text-gray-500">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockUsers.map((user) => (
                      <tr key={user.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors">
                        <td className="py-3">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-white text-xs font-bold">
                              {user.name.split(' ').map((n) => n[0]).join('')}
                            </div>
                            <span className="font-medium text-gray-900">{user.name}</span>
                          </div>
                        </td>
                        <td className="py-3 text-gray-600">{user.email}</td>
                        <td className="py-3">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${planColors[user.plan] || 'bg-gray-100 text-gray-700'}`}>
                            {user.plan}
                          </span>
                        </td>
                        <td className="py-3">
                          <Badge variant={user.status === 'active' ? 'success' : 'danger'}>
                            {user.status}
                          </Badge>
                        </td>
                        <td className="py-3 text-gray-600">{user.joined}</td>
                        <td className="py-3 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-500 transition-colors">
                              <Eye className="w-4 h-4" />
                            </button>
                            <button className="p-1.5 rounded-lg hover:bg-red-50 text-red-500 transition-colors">
                              <Ban className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Card>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* AI Usage */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
          >
            <Card>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-6">
                  <Brain className="w-5 h-5 text-violet-500" />
                  <h3 className="font-semibold text-gray-900">AI Usage</h3>
                </div>
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="text-center p-4 bg-gray-50 rounded-xl">
                    <p className="text-2xl font-bold text-gray-900">2,847</p>
                    <p className="text-xs text-gray-500 mt-1">Total Sessions</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-xl">
                    <p className="text-2xl font-bold text-gray-900">18m</p>
                    <p className="text-xs text-gray-500 mt-1">Avg Session</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-xl">
                    <p className="text-2xl font-bold text-gray-900">92%</p>
                    <p className="text-xs text-gray-500 mt-1">Satisfaction</p>
                  </div>
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Top Categories</h4>
                  {[
                    { category: 'Technical Interviews', sessions: 1247, pct: 44 },
                    { category: 'Behavioral Prep', sessions: 842, pct: 30 },
                    { category: 'Resume Review', sessions: 458, pct: 16 },
                    { category: 'System Design', sessions: 300, pct: 10 },
                  ].map((cat) => (
                    <div key={cat.category} className="flex items-center gap-3 mb-3">
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <p className="text-sm text-gray-700">{cat.category}</p>
                          <p className="text-xs text-gray-500">{cat.sessions.toLocaleString()} sessions</p>
                        </div>
                        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-violet-500 rounded-full transition-all"
                            style={{ width: `${cat.pct}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Moderation Queue */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card>
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-amber-500" />
                    <h3 className="font-semibold text-gray-900">Moderation Queue</h3>
                  </div>
                  <Badge variant="warning">{moderationQueue.length} pending</Badge>
                </div>
                <div className="space-y-4">
                  {moderationQueue.map((item) => (
                    <div key={item.id} className="p-4 border border-gray-100 rounded-xl hover:shadow-sm transition-shadow">
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <Badge variant={item.type === 'Report' ? 'danger' : 'warning'}>{item.type}</Badge>
                        <span className="text-xs text-gray-400 flex items-center gap-1 shrink-0">
                          <Clock className="w-3 h-3" />
                          {item.time}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700 mb-2">{item.content}</p>
                      <p className="text-xs text-gray-400 mb-3">Reported by: {item.reporter}</p>
                      <div className="flex gap-2">
                        <button className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg hover:bg-emerald-100 transition-colors">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Approve
                        </button>
                        <button className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition-colors">
                          <XCircle className="w-3.5 h-3.5" />
                          Reject
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </DashboardLayout>
  );
}
