import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

/* ── Pages ─────────────────────────────────────────────────────── */
import Landing from './pages/Landing';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import ForgotPassword from './pages/ForgotPassword';
import Onboarding from './pages/Onboarding';
import Dashboard from './pages/Dashboard';
import ResumeAnalyzer from './pages/ResumeAnalyzer';
import JobMatching from './pages/JobMatching';
import AutoApply from './pages/AutoApply';
import InterviewPrep from './pages/InterviewPrep';
import MockInterview from './pages/MockInterview';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import Admin from './pages/Admin';
import Pricing from './pages/Pricing';
import HelpCenter from './pages/HelpCenter';

/* ── Layout & Guard ────────────────────────────────────────────── */
import ProtectedRoute from './components/layout/ProtectedRoute';

function App() {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#18181b',
            color: '#fff',
            borderRadius: '12px',
            fontSize: '14px',
            padding: '12px 16px',
          },
        }}
      />

      <Routes>
        {/* Public */}
        <Route path="/" element={<Landing />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/help" element={<HelpCenter />} />

        {/* Auth */}
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Onboarding */}
        <Route path="/onboarding" element={<ProtectedRoute><Onboarding /></ProtectedRoute>} />

        {/* Dashboard */}
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/dashboard/resume" element={<ProtectedRoute><ResumeAnalyzer /></ProtectedRoute>} />
        <Route path="/dashboard/jobs" element={<ProtectedRoute><JobMatching /></ProtectedRoute>} />
        <Route path="/dashboard/auto-apply" element={<ProtectedRoute><AutoApply /></ProtectedRoute>} />
        <Route path="/dashboard/interviews" element={<ProtectedRoute><InterviewPrep /></ProtectedRoute>} />
        <Route path="/dashboard/mock-interview" element={<ProtectedRoute><MockInterview /></ProtectedRoute>} />
        <Route path="/dashboard/analytics" element={<ProtectedRoute><Analytics /></ProtectedRoute>} />
        <Route path="/dashboard/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
        <Route path="/dashboard/admin" element={<ProtectedRoute><Admin /></ProtectedRoute>} />
      </Routes>
    </>
  );
}

export default App;
