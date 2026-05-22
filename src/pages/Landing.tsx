import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Sparkles,
  FileText,
  Target,
  Zap,
  BookOpen,
  MessageSquare,
  BarChart3,
  Star,
  ArrowRight,
  BriefcaseBusiness,
  Send,
  TrendingUp,
} from "lucide-react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Card from "../components/ui/Card";
import { testimonials } from "../utils/mockData";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" as const },
  }),
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const features = [
  { icon: FileText, title: "Resume Analysis", desc: "AI-powered ATS scoring and optimization" },
  { icon: Target, title: "Smart Job Matching", desc: "Find jobs that match your skills perfectly" },
  { icon: Zap, title: "Auto Apply", desc: "Automatically apply to matching jobs daily" },
  { icon: BookOpen, title: "Interview Prep", desc: "Structured preparation across all categories" },
  { icon: MessageSquare, title: "Mock Interviews", desc: "Practice with our AI interviewer" },
  { icon: BarChart3, title: "Progress Analytics", desc: "Track your improvement over time" },
];

const chatMessages = [
  { from: "ai", text: "Tell me about a time you led a cross-functional team under a tight deadline." },
  { from: "user", text: "At my last role I coordinated design, engineering, and QA to ship a feature two weeks early by implementing daily stand-ups and a shared Kanban board." },
  { from: "ai", text: "Great structure! You clearly outlined the situation, your action, and the result. Try quantifying the impact — did it affect revenue or retention?" },
  { from: "user", text: "Good point — the early launch increased sign-ups by 18% in the first month." },
];

const scores = [
  { label: "Confidence", value: 85, color: "from-blue-500 to-cyan-400" },
  { label: "Communication", value: 78, color: "from-violet-500 to-purple-400" },
  { label: "Technical", value: 92, color: "from-emerald-500 to-teal-400" },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* ───────────────── HERO ───────────────── */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_215831_c6a8989c-d716-4d8d-8745-e972a2eec711.mp4"
        />
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm px-4 py-1.5 rounded-full mb-8"
          >
            <Sparkles className="w-4 h-4 text-yellow-300" />
            Powered by AI
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight"
          >
            Apply smarter.
            <br />
            Interview better.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-6 text-lg md:text-xl text-white/70 max-w-2xl mx-auto"
          >
            Upload your resume, auto-apply to jobs, and prepare with AI-powered interviews.
          </motion.p>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <motion.div variants={fadeUp} custom={0}>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 bg-white text-blue-600 font-semibold px-8 py-3.5 rounded-full hover:bg-blue-50 transition-colors shadow-lg shadow-white/10"
              >
                Start Free <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
            <motion.div variants={fadeUp} custom={1}>
              <Link
                to="#demo"
                className="inline-flex items-center gap-2 border border-white/40 text-white font-semibold px-8 py-3.5 rounded-full hover:bg-white/10 transition-colors"
              >
                Watch Demo
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ───────────────── FEATURES ───────────────── */}
      <section id="features" className="bg-white py-24 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-zinc-900"
          >
            Everything you need to land your dream job
          </motion.h2>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="mt-16 grid gap-8 sm:grid-cols-2 md:grid-cols-3"
          >
            {features.map((f, i) => (
              <motion.div key={f.title} variants={fadeUp} custom={i}>
                <Card className="group p-8 text-left hover:shadow-xl transition-shadow duration-300 border border-zinc-100 rounded-2xl">
                  <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                    <f.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-zinc-900">{f.title}</h3>
                  <p className="mt-2 text-sm text-zinc-500 leading-relaxed">{f.desc}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ───────────────── AI INTERVIEW DEMO ───────────────── */}
      <section id="demo" className="bg-zinc-900 text-white py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold">Meet your AI interviewer</h2>
            <p className="mt-4 text-zinc-400 text-lg">Practice interviews with instant feedback</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-10 items-start">
            {/* Chat */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={stagger}
              className="space-y-4"
            >
              {chatMessages.map((msg, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  custom={i}
                  className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] px-5 py-3.5 rounded-2xl text-sm leading-relaxed ${
                      msg.from === "ai"
                        ? "bg-zinc-800 text-zinc-200 rounded-bl-none"
                        : "bg-blue-600 text-white rounded-br-none"
                    }`}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Scores */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={stagger}
              className="space-y-5"
            >
              {scores.map((s, i) => (
                <motion.div
                  key={s.label}
                  variants={fadeUp}
                  custom={i}
                  className="bg-zinc-800/60 backdrop-blur rounded-2xl p-5 border border-zinc-700/50"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-zinc-300">{s.label}</span>
                    <span className="text-2xl font-bold">{s.value}</span>
                  </div>
                  <div className="h-2 bg-zinc-700 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${s.value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.3 + i * 0.15, ease: "easeOut" as const }}
                      className={`h-full rounded-full bg-gradient-to-r ${s.color}`}
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ───────────────── DASHBOARD PREVIEW ───────────────── */}
      <section id="dashboard" className="bg-[#f0f0ee] py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-zinc-900"
          >
            Your career command center
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-14 bg-white rounded-3xl shadow-2xl border border-zinc-200 p-8 md:p-12"
          >
            <div className="grid grid-cols-3 gap-6 mb-8">
              {[
                { icon: BriefcaseBusiness, label: "Jobs Found", value: "24", accent: "text-blue-600 bg-blue-50" },
                { icon: Send, label: "Applications", value: "18", accent: "text-violet-600 bg-violet-50" },
                { icon: TrendingUp, label: "Interview Score", value: "85", accent: "text-emerald-600 bg-emerald-50" },
              ].map((w) => (
                <div key={w.label} className="rounded-2xl border border-zinc-100 p-5 text-left">
                  <div className={`w-10 h-10 rounded-xl ${w.accent} flex items-center justify-center mb-3`}>
                    <w.icon className="w-5 h-5" />
                  </div>
                  <p className="text-sm text-zinc-500">{w.label}</p>
                  <p className="text-2xl font-bold text-zinc-900 mt-1">{w.value}</p>
                </div>
              ))}
            </div>

            {/* Mini activity bars */}
            <div className="space-y-3">
              {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day, i) => (
                <div key={day} className="flex items-center gap-3">
                  <span className="w-10 text-xs text-zinc-400 text-right">{day}</span>
                  <div className="flex-1 h-3 bg-zinc-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${[65, 80, 45, 90, 70][i]}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.1 * i }}
                      className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ───────────────── TESTIMONIALS ───────────────── */}
      <section id="testimonials" className="bg-white py-24 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-zinc-900"
          >
            Loved by job seekers
          </motion.h2>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="mt-14 grid gap-8 sm:grid-cols-2 md:grid-cols-3"
          >
            {testimonials.slice(0, 3).map((t, i) => (
              <motion.div key={i} variants={fadeUp} custom={i}>
                <Card className="p-8 text-left border border-zinc-100 rounded-2xl hover:shadow-lg transition-shadow">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-zinc-600 text-sm leading-relaxed italic">"{t.quote}"</p>
                  <div className="mt-6 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center text-white text-sm font-bold">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-zinc-900">{t.name}</p>
                      <p className="text-xs text-zinc-400">
                        {t.role}, {t.company}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ───────────────── CTA ───────────────── */}
      <section id="cta" className="px-8 mb-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto bg-gradient-to-r from-blue-500 to-indigo-600 rounded-3xl py-20 px-8 text-center text-white"
        >
          <h2 className="text-3xl md:text-5xl font-bold">Ready to transform your career?</h2>
          <p className="mt-4 text-lg text-white/80">Join thousands of professionals landing their dream roles</p>
          <Link
            to="/register"
            className="inline-flex items-center gap-2 mt-10 bg-white text-blue-600 font-semibold px-10 py-4 rounded-full hover:bg-blue-50 transition-colors shadow-lg shadow-blue-900/20"
          >
            Get Started Free <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
