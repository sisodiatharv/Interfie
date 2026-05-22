import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ShieldAlert, KeyRound } from 'lucide-react';
import AuthLayout from '../components/layout/AuthLayout';
import Button from '../components/ui/Button';

const ForgotPassword = () => {
  return (
    <AuthLayout>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' as const }}
        className="w-full max-w-md mx-auto"
      >
        {/* Decorative Icon */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="absolute inset-0 bg-blue-500/10 blur-xl rounded-full scale-150" />
            <div className="relative w-16 h-16 bg-white border border-gray-100 rounded-2xl shadow-sm flex items-center justify-center text-blue-500">
              <KeyRound className="w-8 h-8" />
            </div>
          </div>
        </div>

        {/* Header */}
        <div className="text-center mb-8">
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.4 }}
            className="text-2xl font-bold text-gray-900"
          >
            Passwordless Account
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="text-gray-500 mt-2 leading-relaxed"
          >
            Interfie uses secure passwordless authentication with Google and GitHub. There are no passwords to reset.
          </motion.p>
        </div>

        {/* Informative Card */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="p-5 mb-8 bg-blue-50/50 border border-blue-100/50 rounded-2xl flex gap-4 text-left"
        >
          <ShieldAlert className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
          <div>
            <h3 className="text-sm font-semibold text-blue-900">How to access your account</h3>
            <p className="text-xs text-blue-700/80 mt-1 leading-relaxed">
              Simply log in using the same Google or GitHub account you used to sign up. All your settings, resumes, and data will be automatically retrieved.
            </p>
          </div>
        </motion.div>

        {/* Action Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.4 }}
        >
          <Link to="/signin">
            <Button
              type="button"
              className="w-full bg-blue-500 hover:bg-blue-600 text-white transition-colors py-3 shadow-md shadow-blue-500/10"
            >
              Go to Login
            </Button>
          </Link>
        </motion.div>

        {/* Back to Sign In */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.4 }}
          className="mt-8 text-center"
        >
          <Link
            to="/signin"
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to sign in
          </Link>
        </motion.div>
      </motion.div>
    </AuthLayout>
  );
};

export default ForgotPassword;
