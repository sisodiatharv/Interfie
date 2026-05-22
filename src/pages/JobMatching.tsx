import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  MapPin,
  Briefcase,
  Building2,
  Heart,
  Send,
  Filter,
  ChevronDown,
  Sparkles,
  Clock,
  DollarSign,
  Star,
  Bookmark,
  ExternalLink,
} from 'lucide-react';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { mockJobs } from '../utils/mockData';
import type { Job } from '../types';

const workTypeFilters = ['All', 'Remote', 'Hybrid', 'Onsite'] as const;

function getMatchColor(pct: number): string {
  if (pct >= 90) return 'text-emerald-600 bg-emerald-50 border-emerald-200';
  if (pct >= 75) return 'text-blue-600 bg-blue-50 border-blue-200';
  if (pct >= 60) return 'text-amber-600 bg-amber-50 border-amber-200';
  return 'text-gray-600 bg-gray-50 border-gray-200';
}

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' as const } },
};

export default function JobMatching() {
  const [searchQuery, setSearchQuery] = useState('');
  const [workTypeFilter, setWorkTypeFilter] = useState<string>('All');
  const [showFilters, setShowFilters] = useState(false);
  const [savedJobs, setSavedJobs] = useState<Set<string>>(new Set());
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  const filteredJobs = useMemo(() => {
    return mockJobs.filter((job) => {
      const matchesSearch =
        !searchQuery ||
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.skills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesType =
        workTypeFilter === 'All' || job.type.toLowerCase() === workTypeFilter.toLowerCase();
      return matchesSearch && matchesType;
    });
  }, [searchQuery, workTypeFilter]);

  const toggleSave = (id: string) => {
    setSavedJobs((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2.5 bg-blue-50 rounded-xl">
              <Briefcase className="w-6 h-6 text-blue-500" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Job Matching</h1>
          </div>
          <p className="text-gray-500 ml-14">
            AI-matched jobs based on your resume, skills, and preferences.
          </p>
        </motion.div>

        {/* Search & Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="mb-6"
        >
          <Card>
            <div className="p-4 flex flex-col md:flex-row gap-3">
              {/* Search Input */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by title, company, or skill..."
                  className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </div>

              {/* Work type filter pills */}
              <div className="flex items-center gap-2">
                {workTypeFilters.map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setWorkTypeFilter(filter)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                      workTypeFilter === filter
                        ? 'bg-blue-500 text-white shadow-sm'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>

              {/* Filter toggle */}
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="shrink-0"
              >
                <Filter className="w-4 h-4 mr-1" />
                Filters
                <ChevronDown className={`w-3 h-3 ml-1 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
              </Button>
            </div>

            {/* Expanded filters — placeholder */}
            <AnimatePresence>
              {showFilters && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="px-4 pb-4 pt-0 grid grid-cols-2 md:grid-cols-4 gap-3 text-sm text-gray-600 border-t border-gray-100 mt-2 pt-4">
                    <div>
                      <p className="font-medium text-gray-700 mb-1">Experience</p>
                      {['Entry Level', 'Mid Level', 'Senior', 'Lead'].map((l) => (
                        <label key={l} className="flex items-center gap-2 py-0.5 cursor-pointer">
                          <input type="checkbox" className="rounded border-gray-300 text-blue-500" />
                          {l}
                        </label>
                      ))}
                    </div>
                    <div>
                      <p className="font-medium text-gray-700 mb-1">Salary Range</p>
                      {['$50k-80k', '$80k-120k', '$120k-160k', '$160k+'].map((s) => (
                        <label key={s} className="flex items-center gap-2 py-0.5 cursor-pointer">
                          <input type="checkbox" className="rounded border-gray-300 text-blue-500" />
                          {s}
                        </label>
                      ))}
                    </div>
                    <div>
                      <p className="font-medium text-gray-700 mb-1">Posted</p>
                      {['Last 24h', 'Last 7 days', 'Last 30 days', 'All time'].map((t) => (
                        <label key={t} className="flex items-center gap-2 py-0.5 cursor-pointer">
                          <input type="radio" name="posted" className="text-blue-500" />
                          {t}
                        </label>
                      ))}
                    </div>
                    <div>
                      <p className="font-medium text-gray-700 mb-1">Company Size</p>
                      {['Startup', 'Mid-size', 'Enterprise', 'Any'].map((c) => (
                        <label key={c} className="flex items-center gap-2 py-0.5 cursor-pointer">
                          <input type="checkbox" className="rounded border-gray-300 text-blue-500" />
                          {c}
                        </label>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </Card>
        </motion.div>

        {/* Results Header */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-gray-500">
            <span className="font-semibold text-gray-800">{filteredJobs.length}</span> jobs matched
          </p>
          <div className="flex items-center gap-1 text-xs text-gray-400">
            <Sparkles className="w-3 h-3" />
            Sorted by AI match score
          </div>
        </div>

        {/* Job List + Detail Split */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Job Cards List */}
          <div className="lg:col-span-2 space-y-3">
            {filteredJobs.map((job, index) => (
              <motion.div
                key={job.id}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.03 * index }}
              >
                <button
                  onClick={() => setSelectedJob(job)}
                  className={`w-full text-left p-4 rounded-xl border transition-all ${
                    selectedJob?.id === job.id
                      ? 'border-blue-300 bg-blue-50/50 shadow-sm'
                      : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-gray-500">
                        <Building2 className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900 line-clamp-1">{job.title}</p>
                        <p className="text-xs text-gray-500">{job.company}</p>
                      </div>
                    </div>
                    <span
                      className={`inline-flex items-center px-2 py-0.5 text-xs font-bold rounded-full border ${getMatchColor(
                        job.matchPercentage
                      )}`}
                    >
                      {job.matchPercentage}%
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-xs text-gray-500 mb-2">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <DollarSign className="w-3 h-3" /> {job.salary}
                    </span>
                    <Badge variant={job.type === 'remote' ? 'info' : job.type === 'hybrid' ? 'warning' : 'default'}>
                      {job.type}
                    </Badge>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {job.skills.slice(0, 3).map((skill) => (
                      <span key={skill} className="text-[11px] px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full">
                        {skill}
                      </span>
                    ))}
                    {job.skills.length > 3 && (
                      <span className="text-[11px] px-2 py-0.5 bg-gray-100 text-gray-400 rounded-full">
                        +{job.skills.length - 3}
                      </span>
                    )}
                  </div>
                </button>
              </motion.div>
            ))}

            {filteredJobs.length === 0 && (
              <div className="py-16 text-center text-gray-400">
                <Search className="w-10 h-10 mx-auto mb-3 opacity-40" />
                <p className="font-medium">No matching jobs found</p>
                <p className="text-sm">Try adjusting your search or filters</p>
              </div>
            )}
          </div>

          {/* Job Detail Panel */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {selectedJob ? (
                <motion.div
                  key={selectedJob.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25 }}
                >
                  <Card className="sticky top-24">
                    <div className="p-6">
                      {/* Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-4">
                          <div className="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center">
                            <Building2 className="w-7 h-7 text-gray-500" />
                          </div>
                          <div>
                            <h2 className="text-xl font-bold text-gray-900">{selectedJob.title}</h2>
                            <p className="text-gray-500">{selectedJob.company}</p>
                          </div>
                        </div>
                        <span
                          className={`inline-flex items-center gap-1 px-3 py-1.5 text-sm font-bold rounded-full border ${getMatchColor(
                            selectedJob.matchPercentage
                          )}`}
                        >
                          <Star className="w-3.5 h-3.5" />
                          {selectedJob.matchPercentage}% match
                        </span>
                      </div>

                      {/* Meta */}
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-6 pb-6 border-b border-gray-100">
                        <span className="flex items-center gap-1.5">
                          <MapPin className="w-4 h-4" /> {selectedJob.location}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <DollarSign className="w-4 h-4" /> {selectedJob.salary}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Briefcase className="w-4 h-4" /> {selectedJob.experience}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-4 h-4" /> {selectedJob.postedAt}
                        </span>
                        <Badge
                          variant={
                            selectedJob.type === 'remote' ? 'info' : selectedJob.type === 'hybrid' ? 'warning' : 'default'
                          }
                        >
                          {selectedJob.type}
                        </Badge>
                      </div>

                      {/* Skills */}
                      <div className="mb-6">
                        <h3 className="text-sm font-semibold text-gray-900 mb-3">Required Skills</h3>
                        <div className="flex flex-wrap gap-2">
                          {selectedJob.skills.map((skill) => (
                            <span
                              key={skill}
                              className="px-3 py-1.5 text-sm bg-gray-100 text-gray-700 rounded-lg"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Description */}
                      <div className="mb-6">
                        <h3 className="text-sm font-semibold text-gray-900 mb-3">Job Description</h3>
                        <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">
                          {selectedJob.description}
                        </p>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-3 pt-6 border-t border-gray-100">
                        <Button className="flex-1 gap-2">
                          <Send className="w-4 h-4" />
                          Apply Now
                        </Button>
                        <Button
                          variant={savedJobs.has(selectedJob.id) ? 'secondary' : 'outline'}
                          onClick={() => toggleSave(selectedJob.id)}
                          className="gap-2"
                        >
                          {savedJobs.has(selectedJob.id) ? (
                            <Heart className="w-4 h-4 fill-current text-red-500" />
                          ) : (
                            <Bookmark className="w-4 h-4" />
                          )}
                          {savedJobs.has(selectedJob.id) ? 'Saved' : 'Save'}
                        </Button>
                        <Button variant="ghost">
                          <ExternalLink className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center justify-center py-24 text-center"
                >
                  <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mb-6">
                    <Briefcase className="w-10 h-10 text-gray-300" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Select a job to view details</h3>
                  <p className="text-sm text-gray-500">
                    Click on any job card to see the full description and apply.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
