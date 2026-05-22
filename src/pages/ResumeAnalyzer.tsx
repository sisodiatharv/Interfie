import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, ArrowDown, FileText, Upload } from 'lucide-react';
import DashboardLayout from '../components/layout/DashboardLayout';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { CircularProgress } from '../components/ui/Progress';
import Button from '../components/ui/Button';
import FileUpload from '../components/shared/FileUpload';
import { mockResume as _mockResume } from '../utils/mockData';

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const matchedKeywords = [
  'React',
  'TypeScript',
  'Node.js',
  'Python',
  'AWS',
  'Docker',
  'REST APIs',
  'Git',
];

const missingKeywords = [
  'Kubernetes',
  'CI/CD',
  'GraphQL',
  'Terraform',
  'Microservices',
];

const suggestions = [
  {
    priority: 'High' as const,
    title: 'Add quantifiable achievements',
    description:
      "Include specific metrics like 'Reduced load time by 40%' rather than vague descriptions",
  },
  {
    priority: 'High' as const,
    title: 'Optimize for ATS keywords',
    description:
      'Add missing technical keywords that appear in target job descriptions',
  },
  {
    priority: 'Medium' as const,
    title: 'Strengthen summary section',
    description:
      'Lead with your most impressive achievement and target role',
  },
  {
    priority: 'Medium' as const,
    title: 'Add relevant certifications',
    description:
      'AWS or Kubernetes certifications would strengthen your cloud skills',
  },
  {
    priority: 'Low' as const,
    title: 'Improve formatting consistency',
    description:
      'Use consistent date formats and bullet point styles throughout',
  },
];

const rewrites = [
  {
    original: 'Worked on frontend projects',
    suggested:
      'Led the development of 5 customer-facing React applications serving 100K+ monthly active users',
  },
  {
    original: 'Helped improve performance',
    suggested:
      'Optimized application performance, reducing page load time by 40% and improving Core Web Vitals scores',
  },
  {
    original: 'Part of the backend team',
    suggested:
      'Architected and deployed microservices handling 10M+ daily API requests with 99.9% uptime',
  },
];

const priorityColors: Record<string, string> = {
  High: 'red',
  Medium: 'amber',
  Low: 'green',
};

const ResumeAnalyzer: React.FC = () => {
  const [view, setView] = useState<'upload' | 'analysis'>('analysis');

  return (
    <DashboardLayout>
      <div className="space-y-2 mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Resume Analyzer</h1>
      </div>

      {view === 'upload' ? (
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-center min-h-[60vh]"
        >
          <Card className="w-full max-w-lg p-8 text-center">
            <FileText className="w-12 h-12 text-blue-500 mx-auto mb-4" />
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              Upload your resume for AI analysis
            </h2>
            <p className="text-sm text-gray-500 mb-6">
              Supported formats: PDF, DOCX, TXT
            </p>
            <FileUpload />
            <button
              onClick={() => setView('analysis')}
              className="mt-6 text-blue-500 underline text-sm hover:text-blue-700 transition-colors"
            >
              Or try with sample resume
            </button>
          </Card>
        </motion.div>
      ) : (
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          {/* ── Top Stats Row ── */}
          <motion.div
            variants={fadeInUp}
            transition={{ duration: 0.45 }}
            className="grid grid-cols-1 md:grid-cols-4 gap-6"
          >
            {/* ATS Score — large card */}
            <Card className="flex flex-col items-center justify-center p-8 md:col-span-1">
              <CircularProgress value={78} max={100} />
              <span className="mt-3 text-sm font-medium text-gray-600">
                ATS Score
              </span>
            </Card>

            {/* 3 smaller stat cards */}
            <Card className="flex flex-col items-center justify-center p-6">
              <span className="text-3xl font-bold text-green-600">24/32</span>
              <span className="mt-1 text-sm text-gray-500">
                Keywords Matched
              </span>
            </Card>

            <Card className="flex flex-col items-center justify-center p-6">
              <span className="text-3xl font-bold text-blue-600">85%</span>
              <span className="mt-1 text-sm text-gray-500">
                Experience Match
              </span>
            </Card>

            <Card className="flex flex-col items-center justify-center p-6">
              <span className="text-3xl font-bold text-purple-600">90%</span>
              <span className="mt-1 text-sm text-gray-500">
                Education Score
              </span>
            </Card>
          </motion.div>

          {/* ── Keyword Analysis ── */}
          <motion.section
            variants={fadeInUp}
            transition={{ duration: 0.45 }}
            className="mt-8"
          >
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Keyword Analysis
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-6">
                <h3 className="text-sm font-medium text-gray-700 mb-3">
                  Matched Keywords
                </h3>
                <div className="flex flex-wrap gap-2">
                  {matchedKeywords.map((kw) => (
                    <Badge key={kw} variant="success">
                      {kw}
                    </Badge>
                  ))}
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-sm font-medium text-gray-700 mb-3">
                  Missing Keywords
                </h3>
                <div className="flex flex-wrap gap-2">
                  {missingKeywords.map((kw) => (
                    <Badge key={kw} variant="danger">
                      {kw}
                    </Badge>
                  ))}
                </div>
              </Card>
            </div>
          </motion.section>

          {/* ── Improvement Suggestions ── */}
          <motion.section
            variants={fadeInUp}
            transition={{ duration: 0.45 }}
            className="mt-8"
          >
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Improvement Suggestions
            </h2>
            <div className="space-y-4">
              {suggestions.map((s, idx) => (
                <Card key={idx} className="p-5 flex items-start gap-4">
                  <div className="mt-0.5">
                    <Lightbulb className="w-5 h-5 text-amber-500" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant={priorityColors[s.priority] as any}>
                        {s.priority}
                      </Badge>
                      <span className="font-bold text-gray-900">
                        {s.title}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500">{s.description}</p>
                  </div>
                </Card>
              ))}
            </div>
          </motion.section>

          {/* ── AI Rewrite Suggestions ── */}
          <motion.section
            variants={fadeInUp}
            transition={{ duration: 0.45 }}
            className="mt-8"
          >
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              AI Rewrite Suggestions
            </h2>
            <div className="space-y-6">
              {rewrites.map((r, idx) => (
                <Card key={idx} className="p-6 space-y-4">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Original
                    </span>
                    <div className="mt-1 bg-gray-100 p-4 rounded text-sm text-gray-700">
                      {r.original}
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <ArrowDown className="w-5 h-5 text-blue-500" />
                  </div>

                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                      Suggested
                    </span>
                    <div className="mt-1 bg-blue-50 p-4 rounded text-sm text-gray-800">
                      {r.suggested}
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <Button variant="outline" size="sm">
                      Apply
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </motion.section>

          {/* Back to upload */}
          <motion.div
            variants={fadeInUp}
            transition={{ duration: 0.45 }}
            className="mt-8 flex justify-center"
          >
            <Button
              variant="outline"
              onClick={() => setView('upload')}
              className="gap-2"
            >
              <Upload className="w-4 h-4" />
              Analyze Another Resume
            </Button>
          </motion.div>
        </motion.div>
      )}
    </DashboardLayout>
  );
};

export default ResumeAnalyzer;
