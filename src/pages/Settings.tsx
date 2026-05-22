import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Settings as SettingsIcon,
  User,
  FileText,
  Bell,
  Briefcase,
  Sparkles,
  CreditCard,
  Shield,
  Save,
  Upload,
  Eye,
  Monitor,
  Smartphone,
  Clock,
  Download,
  Trash2,
  Key,
  LogOut,
} from 'lucide-react';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { Card } from '../components/ui/Card';
import { Tabs } from '../components/ui/Tabs';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Toggle } from '../components/ui/Toggle';
import { Badge } from '../components/ui/Badge';
import { FileUpload } from '../components/shared/FileUpload';

const settingsTabs = [
  { id: 'profile', label: 'Profile', icon: <User className="w-4 h-4" /> },
  { id: 'resume', label: 'Resume', icon: <FileText className="w-4 h-4" /> },
  { id: 'notifications', label: 'Notifications', icon: <Bell className="w-4 h-4" /> },
  { id: 'preferences', label: 'Job Preferences', icon: <Briefcase className="w-4 h-4" /> },
  { id: 'ai', label: 'AI Settings', icon: <Sparkles className="w-4 h-4" /> },
  { id: 'subscription', label: 'Subscription', icon: <CreditCard className="w-4 h-4" /> },
  { id: 'security', label: 'Security', icon: <Shield className="w-4 h-4" /> },
];

const resumeVersions = [
  { name: 'Resume_v3.pdf', date: 'May 15, 2026', size: '248 KB', active: true },
  { name: 'Resume_v2.pdf', date: 'Apr 28, 2026', size: '235 KB', active: false },
  { name: 'Resume_v1.pdf', date: 'Mar 12, 2026', size: '210 KB', active: false },
];

const billingHistory = [
  { date: 'May 1, 2026', description: 'Pro Plan — Monthly', amount: '$0.00', status: 'Free Tier' },
  { date: 'Apr 1, 2026', description: 'Pro Plan — Monthly', amount: '$0.00', status: 'Free Tier' },
  { date: 'Mar 1, 2026', description: 'Pro Plan — Monthly', amount: '$0.00', status: 'Free Tier' },
];

const activeSessions = [
  { device: 'Chrome on Windows', location: 'San Francisco, CA', lastActive: 'Now', icon: <Monitor className="w-4 h-4" />, current: true },
  { device: 'Safari on iPhone', location: 'San Francisco, CA', lastActive: '2 hours ago', icon: <Smartphone className="w-4 h-4" />, current: false },
  { device: 'Firefox on MacOS', location: 'New York, NY', lastActive: '3 days ago', icon: <Monitor className="w-4 h-4" />, current: false },
];

const preferredRoles = ['Frontend Engineer', 'Full Stack Developer', 'React Developer', 'Software Engineer', 'UI Engineer'];
const preferredLocations = ['San Francisco, CA', 'Remote', 'New York, NY', 'Austin, TX', 'Seattle, WA'];

export default function Settings() {
  const [activeTab, setActiveTab] = useState('profile');
  const [profile, setProfile] = useState({
    fullName: 'Alex Johnson',
    email: 'alex.johnson@email.com',
    phone: '+1 (555) 123-4567',
    bio: 'Passionate frontend developer with 5+ years of experience building scalable web applications. Focused on React, TypeScript, and modern UI/UX practices.',
  });
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    jobAlerts: true,
    interviewReminders: true,
    weeklyReport: false,
  });
  const [aiSettings, setAISettings] = useState({
    communicationStyle: 'professional',
    difficulty: 'medium',
    autoSuggestions: true,
  });
  const [security, setSecurity] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
    twoFactor: false,
  });
  const [workPreference, setWorkPreference] = useState('remote');

  const renderProfile = () => (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <Card>
        <div className="p-6 space-y-6">
          {/* Avatar */}
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-blue-500/20">
              AJ
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">{profile.fullName}</h3>
              <p className="text-sm text-gray-500">{profile.email}</p>
              <button className="text-sm text-blue-500 hover:text-blue-600 mt-1 font-medium">
                Change photo
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
              <Input
                value={profile.fullName}
                onChange={(e) => setProfile((p) => ({ ...p, fullName: e.target.value }))}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
              <Input
                type="email"
                value={profile.email}
                onChange={(e) => setProfile((p) => ({ ...p, email: e.target.value }))}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone</label>
              <Input
                value={profile.phone}
                onChange={(e) => setProfile((p) => ({ ...p, phone: e.target.value }))}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Bio</label>
            <textarea
              value={profile.bio}
              onChange={(e) => setProfile((p) => ({ ...p, bio: e.target.value }))}
              rows={4}
              className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-none"
            />
          </div>

          <div className="flex justify-end">
            <Button variant="primary">
              <Save className="w-4 h-4 mr-1.5" />
              Save Changes
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );

  const renderResume = () => (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <Card>
        <div className="p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Current Resume</h3>
          <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl border border-gray-100">
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
              <FileText className="w-6 h-6 text-blue-500" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-gray-900">Resume_v3.pdf</p>
              <p className="text-xs text-gray-500">Uploaded May 15, 2026 · 248 KB</p>
            </div>
            <div className="flex gap-2">
              <Button variant="secondary" className="text-xs">
                <Eye className="w-3.5 h-3.5 mr-1" />
                View
              </Button>
              <Button variant="secondary" className="text-xs">
                <Download className="w-3.5 h-3.5 mr-1" />
                Download
              </Button>
            </div>
          </div>
        </div>
      </Card>

      <Card>
        <div className="p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Upload New Resume</h3>
          <FileUpload />
        </div>
      </Card>

      <Card>
        <div className="p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Version History</h3>
          <div className="space-y-3">
            {resumeVersions.map((version, i) => (
              <div
                key={i}
                className={`flex items-center gap-4 p-3 rounded-lg border ${
                  version.active ? 'bg-blue-50 border-blue-200' : 'bg-white border-gray-100'
                }`}
              >
                <FileText className={`w-5 h-5 ${version.active ? 'text-blue-500' : 'text-gray-400'}`} />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{version.name}</p>
                  <p className="text-xs text-gray-500">{version.date} · {version.size}</p>
                </div>
                {version.active && <Badge variant="info">Active</Badge>}
              </div>
            ))}
          </div>
        </div>
      </Card>
    </motion.div>
  );

  const renderNotifications = () => (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <Card>
        <div className="p-6 space-y-5">
          {[
            { key: 'email', label: 'Email Notifications', desc: 'Receive updates via email' },
            { key: 'push', label: 'Push Notifications', desc: 'Browser push notifications' },
            { key: 'jobAlerts', label: 'Job Alerts', desc: 'New job matches and recommendations' },
            { key: 'interviewReminders', label: 'Interview Reminders', desc: 'Upcoming interview alerts' },
            { key: 'weeklyReport', label: 'Weekly Report', desc: 'Weekly progress summary' },
          ].map((item) => (
            <div
              key={item.key}
              className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0"
            >
              <div>
                <p className="text-sm font-medium text-gray-900">{item.label}</p>
                <p className="text-xs text-gray-500">{item.desc}</p>
              </div>
              <Toggle
                checked={notifications[item.key as keyof typeof notifications]}
                onChange={() =>
                  setNotifications((n) => ({
                    ...n,
                    [item.key]: !n[item.key as keyof typeof notifications],
                  }))
                }
              />
            </div>
          ))}
        </div>
      </Card>
    </motion.div>
  );

  const renderPreferences = () => (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <Card>
        <div className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Roles</label>
            <div className="flex flex-wrap gap-2">
              {preferredRoles.map((role) => (
                <span key={role} className="px-3 py-1.5 bg-blue-50 text-blue-700 text-sm rounded-full border border-blue-200">
                  {role}
                </span>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Locations</label>
            <div className="flex flex-wrap gap-2">
              {preferredLocations.map((loc) => (
                <span key={loc} className="px-3 py-1.5 bg-violet-50 text-violet-700 text-sm rounded-full border border-violet-200">
                  {loc}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Minimum Salary</label>
              <Input type="number" defaultValue="120000" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Maximum Salary</label>
              <Input type="number" defaultValue="200000" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Work Preference</label>
            <div className="flex gap-3">
              {['remote', 'hybrid', 'onsite'].map((pref) => (
                <button
                  key={pref}
                  onClick={() => setWorkPreference(pref)}
                  className={`flex-1 py-3 rounded-xl text-sm font-medium transition-all border ${
                    workPreference === pref
                      ? 'bg-blue-500 text-white border-blue-500 shadow-sm'
                      : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {pref.charAt(0).toUpperCase() + pref.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-end">
            <Button variant="primary">
              <Save className="w-4 h-4 mr-1.5" />
              Save Preferences
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );

  const renderAISettings = () => (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <Card>
        <div className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              AI Communication Style
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { id: 'professional', label: 'Professional', desc: 'Formal and business-focused' },
                { id: 'casual', label: 'Casual', desc: 'Friendly and conversational' },
                { id: 'technical', label: 'Technical', desc: 'Detailed and precise' },
              ].map((style) => (
                <button
                  key={style.id}
                  onClick={() => setAISettings((s) => ({ ...s, communicationStyle: style.id }))}
                  className={`p-4 rounded-xl border text-left transition-all ${
                    aiSettings.communicationStyle === style.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <p className="text-sm font-medium text-gray-900">{style.label}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{style.desc}</p>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Interview Difficulty
            </label>
            <div className="flex gap-3">
              {['easy', 'medium', 'hard'].map((diff) => (
                <button
                  key={diff}
                  onClick={() => setAISettings((s) => ({ ...s, difficulty: diff }))}
                  className={`flex-1 py-3 rounded-xl text-sm font-medium transition-all border ${
                    aiSettings.difficulty === diff
                      ? diff === 'easy'
                        ? 'bg-emerald-500 text-white border-emerald-500'
                        : diff === 'medium'
                        ? 'bg-amber-500 text-white border-amber-500'
                        : 'bg-red-500 text-white border-red-500'
                      : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {diff.charAt(0).toUpperCase() + diff.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between py-3">
            <div>
              <p className="text-sm font-medium text-gray-900">Auto-Suggestions</p>
              <p className="text-xs text-gray-500">AI provides real-time suggestions during practice</p>
            </div>
            <Toggle
              checked={aiSettings.autoSuggestions}
              onChange={() => setAISettings((s) => ({ ...s, autoSuggestions: !s.autoSuggestions }))}
            />
          </div>
        </div>
      </Card>
    </motion.div>
  );

  const renderSubscription = () => (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <Card>
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-gray-900">Current Plan</h3>
              <p className="text-sm text-gray-500">You are currently on the Free plan</p>
            </div>
            <Badge variant="default">Free</Badge>
          </div>
          <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
            <p className="text-sm font-medium text-blue-900 mb-1">Upgrade to Pro</p>
            <p className="text-xs text-blue-700 mb-3">
              Get unlimited AI interviews, advanced analytics, and priority support.
            </p>
            <Button variant="primary">
              Upgrade to Pro — $29/mo
            </Button>
          </div>
        </div>
      </Card>

      <Card>
        <div className="p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Billing History</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left py-2 font-medium text-gray-500">Date</th>
                  <th className="text-left py-2 font-medium text-gray-500">Description</th>
                  <th className="text-left py-2 font-medium text-gray-500">Amount</th>
                  <th className="text-left py-2 font-medium text-gray-500">Status</th>
                </tr>
              </thead>
              <tbody>
                {billingHistory.map((item, i) => (
                  <tr key={i} className="border-b border-gray-50 last:border-0">
                    <td className="py-3 text-gray-600">{item.date}</td>
                    <td className="py-3 text-gray-900">{item.description}</td>
                    <td className="py-3 text-gray-600">{item.amount}</td>
                    <td className="py-3">
                      <Badge variant="default">{item.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Card>
    </motion.div>
  );

  const renderSecurity = () => (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <Card>
        <div className="p-6 space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <Key className="w-5 h-5 text-gray-400" />
            <h3 className="font-semibold text-gray-900">Change Password</h3>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Current Password</label>
            <Input
              type="password"
              value={security.currentPassword}
              onChange={(e) => setSecurity((s) => ({ ...s, currentPassword: e.target.value }))}
              placeholder="Enter current password"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">New Password</label>
            <Input
              type="password"
              value={security.newPassword}
              onChange={(e) => setSecurity((s) => ({ ...s, newPassword: e.target.value }))}
              placeholder="Enter new password"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Confirm Password</label>
            <Input
              type="password"
              value={security.confirmPassword}
              onChange={(e) => setSecurity((s) => ({ ...s, confirmPassword: e.target.value }))}
              placeholder="Confirm new password"
            />
          </div>
          <div className="flex justify-end">
            <Button variant="primary">Update Password</Button>
          </div>
        </div>
      </Card>

      <Card>
        <div className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-gray-900">Two-Factor Authentication</h3>
              <p className="text-xs text-gray-500 mt-0.5">
                Add an extra layer of security to your account
              </p>
            </div>
            <Toggle
              checked={security.twoFactor}
              onChange={() => setSecurity((s) => ({ ...s, twoFactor: !s.twoFactor }))}
            />
          </div>
        </div>
      </Card>

      <Card>
        <div className="p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Active Sessions</h3>
          <div className="space-y-3">
            {activeSessions.map((session, i) => (
              <div
                key={i}
                className={`flex items-center gap-4 p-3 rounded-lg border ${
                  session.current ? 'bg-blue-50 border-blue-200' : 'bg-white border-gray-100'
                }`}
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  session.current ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-500'
                }`}>
                  {session.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-gray-900">{session.device}</p>
                    {session.current && (
                      <span className="text-[10px] font-semibold px-1.5 py-0.5 bg-blue-100 text-blue-700 rounded">
                        CURRENT
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-500">
                    {session.location} · {session.lastActive}
                  </p>
                </div>
                {!session.current && (
                  <button className="text-xs text-red-500 hover:text-red-600 font-medium flex items-center gap-1">
                    <LogOut className="w-3 h-3" />
                    Revoke
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </Card>
    </motion.div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'profile': return renderProfile();
      case 'resume': return renderResume();
      case 'notifications': return renderNotifications();
      case 'preferences': return renderPreferences();
      case 'ai': return renderAISettings();
      case 'subscription': return renderSubscription();
      case 'security': return renderSecurity();
      default: return renderProfile();
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2.5 bg-gray-100 rounded-xl">
              <SettingsIcon className="w-6 h-6 text-gray-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
          </div>
          <p className="text-gray-500 ml-14">
            Manage your account, preferences, and integrations.
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="mb-6"
        >
          <Tabs tabs={settingsTabs} activeTab={activeTab} onChange={setActiveTab} />
        </motion.div>

        {/* Content */}
        {renderContent()}
      </div>
    </DashboardLayout>
  );
}
