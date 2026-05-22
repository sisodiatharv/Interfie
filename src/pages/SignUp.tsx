import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SignUp as ClerkSignUp } from '@clerk/clerk-react';
import AuthLayout from '../components/layout/AuthLayout';
import Button from '../components/ui/Button';
import { useAppAuth } from '../hooks/useAppAuth';

// Premium glassmorphism appearance config to style Clerk Sign Up component
const appearanceConfig = {
  elements: {
    rootBox: 'w-full max-w-md mx-auto',
    cardBox: 'shadow-xl border border-white/20 bg-white/70 backdrop-blur-xl rounded-3xl',
    card: 'bg-transparent shadow-none border-none p-6 sm:p-8',
    headerTitle: 'text-2xl font-bold text-gray-900 font-sans tracking-tight',
    headerSubtitle: 'text-gray-500 font-sans',
    socialButtonsBlockButton: 'border border-gray-300 hover:bg-gray-50 rounded-xl transition-all duration-200 py-2.5 font-sans font-medium text-gray-700 text-sm cursor-pointer',
    dividerLine: 'bg-gray-200',
    dividerText: 'text-gray-400 font-sans text-xs uppercase tracking-wider font-semibold',
    formFieldLabel: 'text-sm font-semibold text-gray-700 font-sans',
    formFieldInput: 'rounded-xl border-gray-200 focus:ring-blue-500/20 focus:border-blue-500 text-sm py-2.5',
    formButtonPrimary: 'bg-blue-500 hover:bg-blue-600 active:scale-[0.98] transition-all text-white font-sans text-sm font-semibold py-2.5 rounded-xl shadow-md shadow-blue-500/10 cursor-pointer',
    footerActionText: 'text-gray-500 font-sans text-sm',
    footerActionLink: 'text-blue-500 hover:text-blue-600 font-medium font-sans text-sm transition-colors',
    identityPreviewText: 'text-gray-700',
    formResendCodeLink: 'text-blue-500 hover:text-blue-600',
  },
  layout: {
    socialButtonsPlacement: 'bottom' as const,
    logoPlacement: 'none' as const,
  }
};

const GoogleIcon = () => (
  <svg className="w-5 h-5 mr-3 shrink-0" viewBox="0 0 24 24">
    <path
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      fill="#4285F4"
    />
    <path
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      fill="#34A853"
    />
    <path
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
      fill="#FBBC05"
    />
    <path
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
      fill="#EA4335"
    />
  </svg>
);

const GitHubIcon = () => (
  <svg className="w-5 h-5 mr-3 shrink-0" viewBox="0 0 24 24" fill="currentColor">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.167 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.164 22 16.418 22 12c0-5.523-4.477-10-10-10z"
    />
  </svg>
);

export const SignUp = () => {
  const { isClerkActive, signUpWithMock } = useAppAuth();
  const navigate = useNavigate();

  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [error, setError] = useState('');

  const handleOAuthSignUp = (provider: 'google' | 'github') => {
    if (!agreedToTerms) {
      setError('You must agree to the Terms of Service and Privacy Policy');
      return;
    }
    setError('');
    
    if (provider === 'google') {
      signUpWithMock('Google User', 'google@example.com');
    } else {
      signUpWithMock('GitHub User', 'github@example.com');
    }
    navigate('/onboarding');
  };

  return (
    <AuthLayout>
      {isClerkActive ? (
        <div className="w-full flex justify-center py-4">
          <ClerkSignUp
            path="/signup"
            signInUrl="/signin"
            forceRedirectUrl="/onboarding"
            appearance={appearanceConfig}
          />
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' as const }}
          className="w-full max-w-md mx-auto"
        >
          {/* Header */}
          <div className="text-center mb-8">
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="text-2xl font-bold text-gray-900"
            >
              Create your account
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="text-gray-500 mt-2"
            >
              Join Interfie and start your career journey (Demo Mode)
            </motion.p>
          </div>

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3 mb-5 text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl"
            >
              {error}
            </motion.div>
          )}

          {/* Terms Checkbox */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            className="flex items-start gap-3 mb-6 p-1"
          >
            <input
              type="checkbox"
              id="terms"
              checked={agreedToTerms}
              onChange={(e) => setAgreedToTerms(e.target.checked)}
              className="mt-1 h-4 w-4 rounded border-gray-300 text-blue-500 focus:ring-blue-500 cursor-pointer"
            />
            <label
              htmlFor="terms"
              className="text-sm text-gray-500 cursor-pointer leading-relaxed"
            >
              I agree to the{' '}
              <Link
                to="/terms"
                className="text-blue-500 hover:text-blue-600 transition-colors"
              >
                Terms of Service
              </Link>{' '}
              and{' '}
              <Link
                to="/privacy"
                className="text-blue-500 hover:text-blue-600 transition-colors"
              >
                Privacy Policy
              </Link>
            </label>
          </motion.div>

          {/* Social Sign-Up Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.4 }}
            className="flex flex-col gap-4"
          >
            <Button
              type="button"
              variant="outline"
              onClick={() => handleOAuthSignUp('google')}
              className="w-full py-3 bg-white border border-gray-200 hover:bg-gray-50 transition-colors shadow-sm flex items-center justify-center rounded-xl"
              icon={<GoogleIcon />}
            >
              Sign up with Google
            </Button>
            
            <Button
              type="button"
              onClick={() => handleOAuthSignUp('github')}
              className="w-full py-3 bg-[#1e293b] text-white hover:bg-[#0f172a] transition-colors shadow-md shadow-slate-900/10 flex items-center justify-center rounded-xl border border-transparent"
              icon={<GitHubIcon />}
            >
              Sign up with GitHub
            </Button>
          </motion.div>

          {/* Sign In Link */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.4 }}
            className="text-center text-sm text-gray-500 mt-8"
          >
            Already have an account?{' '}
            <Link
              to="/signin"
              className="text-blue-500 hover:text-blue-600 font-medium transition-colors"
            >
              Sign in
            </Link>
          </motion.p>
        </motion.div>
      )}
    </AuthLayout>
  );
};

export default SignUp;

