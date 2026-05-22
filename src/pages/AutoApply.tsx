import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Zap,
  Settings2,
  Building2,
  MapPin,
  DollarSign,
  Clock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Sparkles,
  Brain,
  Plus,
  X,
  ChevronDown,
  Percent,
  ShieldCheck,
} from 'lucide-react';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { Card } from '../components/ui/Card';
import { Toggle } from '../components/ui/Toggle';
import { Badge } from '../components/ui/Badge';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { autoApplyLogs } from '../utils/mockData';
import type { AutoApplyConfig, AutoApplyLog } from '../types';

const statusConfig: Record<string, { color: string; icon: React.ReactNode; bg: string }> = {
  applied: {
    color: 'text-emerald-600',
    icon: <CheckCircle2 className="w-4 h-4 text-emerald-500" />,
    bg: 'bg-emerald-50 border-emerald-200',
  },
  skipped: {
    color: 'text-amber-600',
    icon: <AlertTriangle className="w-4 h-4 text-amber-500" />,
    bg: 'bg-amber-50 border-amber-200',
  },
  failed: {
    color: 'text-red-600',
    icon: <XCircle className="w-4 h-4 text-red-500" />,
    bg: 'bg-red-50 border-red-200',
  },
};

const aiReasonings = [
  {
    job: 'Senior Frontend Engineer at Stripe',
    decision: 'Applied',
    reasoning:
      'Match score was 92% — all criteria met. Skills alignment is strong (React, TypeScript), company is not blacklisted, and salary exceeds your minimum by 15%.',
    color: 'border-l-emerald-500',
  },
  {
    job: 'Backend Developer at Oracle',
    decision: 'Skipped',
    reasoning:
      'Company "Oracle" is on your blacklisted companies list. Despite a 78% match score, auto-apply rules prevent submission.',
    color: 'border-l-amber-500',
  },
  {
    job: 'Full Stack Engineer at Airbnb',
    decision: 'Applied',
    reasoning:
      'Match score 88%. Location preference (San Francisco) matches. All 5 core skills matched. Applied successfully at 9:42 AM.',
    color: 'border-l-emerald-500',
  },
  {
    job: 'Data Analyst at IBM',
    decision: 'Skipped',
    reasoning:
      'Match score was 54%, below your minimum threshold of 70%. Primary skill mismatch: role requires Python/SQL focus, your profile emphasizes frontend technologies.',
    color: 'border-l-amber-500',
  },
];

const preferredLocations = [
  'San Francisco, CA',
  'New York, NY',
  'Austin, TX',
  'Seattle, WA',
  'Remote',
  'London, UK',
  'Berlin, DE',
  'Toronto, CA',
];

export default function AutoApply() {
  const [isEnabled, setIsEnabled] = useState(true);
  const [dailyLimit, setDailyLimit] = useState(10);
  const [config, setConfig] = useState<AutoApplyConfig>({
    enabled: true,
    dailyLimit: 10,
    minMatchPercentage: 70,
    preferredCompanies: ['Google', 'Stripe', 'Airbnb'],
    blacklistedCompanies: ['Oracle', 'IBM'],
    preferredLocations: ['San Francisco, CA', 'Remote'],
    salaryMin: 120000,
    minimumSalary: 120000,
  });
  const [newPreferred, setNewPreferred] = useState('');
  const [newBlacklisted, setNewBlacklisted] = useState('');
  const [showLocations, setShowLocations] = useState(false);

  const addCompany = (type: 'preferred' | 'blacklisted') => {
    const value = type === 'preferred' ? newPreferred.trim() : newBlacklisted.trim();
    if (!value) return;
    const key = type === 'preferred' ? 'preferredCompanies' : 'blacklistedCompanies';
    if (!config[key].includes(value)) {
      setConfig((prev) => ({ ...prev, [key]: [...prev[key], value] }));
    }
    type === 'preferred' ? setNewPreferred('') : setNewBlacklisted('');
  };

  const removeCompany = (type: 'preferred' | 'blacklisted', company: string) => {
    const key = type === 'preferred' ? 'preferredCompanies' : 'blacklistedCompanies';
    setConfig((prev) => ({ ...prev, [key]: prev[key].filter((c) => c !== company) }));
  };

  const toggleLocation = (loc: string) => {
    setConfig((prev) => ({
      ...prev,
      preferredLocations: prev.preferredLocations.includes(loc)
        ? prev.preferredLocations.filter((l) => l !== loc)
        : [...prev.preferredLocations, loc],
    }));
  };

  const appliedCount = autoApplyLogs.filter((l: AutoApplyLog) => l.status === 'applied').length;
  const skippedCount = autoApplyLogs.filter((l: AutoApplyLog) => l.status === 'skipped').length;
  const failedCount = autoApplyLogs.filter((l: AutoApplyLog) => l.status === 'failed').length;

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
              <Zap className="w-6 h-6 text-blue-500" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Auto Apply Manager</h1>
          </div>
          <p className="text-gray-500 ml-14">
            Let AI automatically apply to matching jobs based on your preferences.
          </p>
        </motion.div>

        {/* Enable/Disable Section */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
        >
          <Card className="mb-6">
            <div className="p-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                      isEnabled ? 'bg-blue-500' : 'bg-gray-200'
                    }`}
                  >
                    <Zap className={`w-6 h-6 ${isEnabled ? 'text-white' : 'text-gray-400'}`} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Auto Apply</h3>
                    <p className="text-sm text-gray-500">
                      {isEnabled ? 'AI is actively applying to matching jobs' : 'Auto apply is paused'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div
                    className={`px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5 ${
                      isEnabled
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-gray-100 text-gray-500 border border-gray-200'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        isEnabled ? 'bg-emerald-500 animate-pulse' : 'bg-gray-400'
                      }`}
                    />
                    {isEnabled ? 'Active' : 'Paused'}
                  </div>
                  <Toggle checked={isEnabled} onChange={() => setIsEnabled(!isEnabled)} />
                </div>
              </div>

              {/* Daily Limit */}
              <div className="mt-6 pt-6 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center gap-4">
                <label className="text-sm font-medium text-gray-700">Daily Application Limit</label>
                <div className="flex items-center gap-2">
                  {[5, 10, 15, 20, 25].map((limit) => (
                    <button
                      key={limit}
                      onClick={() => setDailyLimit(limit)}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                        dailyLimit === limit
                          ? 'bg-blue-500 text-white shadow-sm'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {limit}
                    </button>
                  ))}
                </div>
                <span className="text-xs text-gray-400">applications per day</span>
              </div>

              {/* Quick Stats */}
              <div className="mt-6 pt-6 border-t border-gray-100 grid grid-cols-3 gap-4">
                <div className="text-center">
                  <p className="text-2xl font-bold text-emerald-600">{appliedCount}</p>
                  <p className="text-xs text-gray-500 mt-0.5">Applied</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-amber-600">{skippedCount}</p>
                  <p className="text-xs text-gray-500 mt-0.5">Skipped</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-red-600">{failedCount}</p>
                  <p className="text-xs text-gray-500 mt-0.5">Failed</p>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Configuration + Timeline */}
          <div className="lg:col-span-2 space-y-6">
            {/* Configuration */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-6">
                    <Settings2 className="w-5 h-5 text-gray-400" />
                    <h2 className="text-lg font-semibold text-gray-900">Configuration</h2>
                  </div>

                  {/* Min Match Percentage */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                        <Percent className="w-4 h-4 text-gray-400" />
                        Minimum Match Percentage
                      </label>
                      <span className="text-sm font-semibold text-blue-600">
                        {config.minMatchPercentage}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={50}
                      max={100}
                      value={config.minMatchPercentage}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          minMatchPercentage: Number(e.target.value),
                        }))
                      }
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                    <div className="flex justify-between text-xs text-gray-400 mt-1">
                      <span>50%</span>
                      <span>100%</span>
                    </div>
                  </div>

                  {/* Preferred Companies */}
                  <div className="mb-6">
                    <label className="text-sm font-medium text-gray-700 flex items-center gap-2 mb-2">
                      <Building2 className="w-4 h-4 text-gray-400" />
                      Preferred Companies
                    </label>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {config.preferredCompanies.map((company) => (
                        <span
                          key={company}
                          className="inline-flex items-center gap-1 px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full border border-blue-200"
                        >
                          {company}
                          <button
                            onClick={() => removeCompany('preferred', company)}
                            className="hover:text-blue-900 transition-colors"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <Input
                        value={newPreferred}
                        onChange={(e) => setNewPreferred(e.target.value)}
                        placeholder="Add company..."
                        onKeyDown={(e) => e.key === 'Enter' && addCompany('preferred')}
                      />
                      <Button
                        variant="secondary"
                        onClick={() => addCompany('preferred')}
                        className="shrink-0"
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Blacklisted Companies */}
                  <div className="mb-6">
                    <label className="text-sm font-medium text-gray-700 flex items-center gap-2 mb-2">
                      <ShieldCheck className="w-4 h-4 text-gray-400" />
                      Blacklisted Companies
                    </label>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {config.blacklistedCompanies.map((company) => (
                        <span
                          key={company}
                          className="inline-flex items-center gap-1 px-3 py-1 bg-red-50 text-red-700 text-sm rounded-full border border-red-200"
                        >
                          {company}
                          <button
                            onClick={() => removeCompany('blacklisted', company)}
                            className="hover:text-red-900 transition-colors"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <Input
                        value={newBlacklisted}
                        onChange={(e) => setNewBlacklisted(e.target.value)}
                        placeholder="Add company..."
                        onKeyDown={(e) => e.key === 'Enter' && addCompany('blacklisted')}
                      />
                      <Button
                        variant="secondary"
                        onClick={() => addCompany('blacklisted')}
                        className="shrink-0"
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Preferred Locations */}
                  <div className="mb-6">
                    <label className="text-sm font-medium text-gray-700 flex items-center gap-2 mb-2">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      Preferred Locations
                    </label>
                    <button
                      onClick={() => setShowLocations(!showLocations)}
                      className="w-full flex items-center justify-between px-3 py-2.5 border border-gray-200 rounded-lg text-sm text-gray-700 hover:border-gray-300 transition-colors"
                    >
                      <span>
                        {config.preferredLocations.length > 0
                          ? `${config.preferredLocations.length} locations selected`
                          : 'Select locations...'}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-gray-400 transition-transform ${
                          showLocations ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence>
                      {showLocations && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="grid grid-cols-2 gap-2 mt-2 p-3 bg-gray-50 rounded-lg border border-gray-100">
                            {preferredLocations.map((loc) => (
                              <label
                                key={loc}
                                className="flex items-center gap-2 text-sm cursor-pointer hover:text-blue-600 transition-colors"
                              >
                                <input
                                  type="checkbox"
                                  checked={config.preferredLocations.includes(loc)}
                                  onChange={() => toggleLocation(loc)}
                                  className="rounded border-gray-300 text-blue-500 focus:ring-blue-500"
                                />
                                {loc}
                              </label>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Minimum Salary */}
                  <div>
                    <label className="text-sm font-medium text-gray-700 flex items-center gap-2 mb-2">
                      <DollarSign className="w-4 h-4 text-gray-400" />
                      Minimum Salary
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                        $
                      </span>
                      <input
                        type="number"
                        value={config.minimumSalary}
                        onChange={(e) =>
                          setConfig((prev) => ({
                            ...prev,
                            minimumSalary: Number(e.target.value),
                          }))
                        }
                        className="w-full pl-7 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                      />
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Activity Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              <Card>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-6">
                    <Clock className="w-5 h-5 text-gray-400" />
                    <h2 className="text-lg font-semibold text-gray-900">Activity Timeline</h2>
                  </div>

                  <div className="space-y-3">
                    {autoApplyLogs.map((log: AutoApplyLog, index: number) => {
                      const status = statusConfig[log.status] || statusConfig.applied;
                      return (
                        <motion.div
                          key={log.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.05 * index }}
                          className={`flex items-start gap-3 p-4 rounded-xl border ${status.bg} transition-all hover:shadow-sm`}
                        >
                          <div className="mt-0.5">{status.icon}</div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <p className="text-sm font-medium text-gray-900">{log.jobTitle}</p>
                                <p className="text-xs text-gray-500">{log.company}</p>
                              </div>
                              <Badge
                                variant={
                                  log.status === 'applied'
                                    ? 'success'
                                    : log.status === 'skipped'
                                    ? 'warning'
                                    : 'danger'
                                }
                              >
                                {log.status}
                              </Badge>
                            </div>
                            {log.reason && (
                              <p className="text-xs text-gray-500 mt-1.5">{log.reason}</p>
                            )}
                            <p className="text-xs text-gray-400 mt-1">{log.timestamp}</p>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>

          {/* Right Column: AI Reasoning Panel */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="sticky top-24"
            >
              <Card>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-6">
                    <Brain className="w-5 h-5 text-indigo-500" />
                    <h2 className="text-lg font-semibold text-gray-900">AI Reasoning</h2>
                  </div>
                  <p className="text-xs text-gray-500 mb-4">
                    Understanding why AI made each decision
                  </p>

                  <div className="space-y-4">
                    {aiReasonings.map((item, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.25 + 0.05 * index }}
                        className={`p-4 rounded-xl border border-gray-100 border-l-4 ${item.color} bg-white`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <p className="text-sm font-medium text-gray-900 line-clamp-1">
                            {item.job}
                          </p>
                          <Badge
                            variant={item.decision === 'Applied' ? 'success' : 'warning'}
                          >
                            {item.decision}
                          </Badge>
                        </div>
                        <p className="text-xs text-gray-600 leading-relaxed">{item.reasoning}</p>
                      </motion.div>
                    ))}
                  </div>

                  <div className="mt-6 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles className="w-4 h-4 text-indigo-500" />
                      <p className="text-sm font-medium text-indigo-900">AI Insight</p>
                    </div>
                    <p className="text-xs text-indigo-700 leading-relaxed">
                      Based on your profile, increasing your minimum match to 75% would improve
                      application quality by 34% while only reducing volume by 12%.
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
