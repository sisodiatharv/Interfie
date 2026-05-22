import { type FC, type ReactNode } from 'react';
import { LogoFull } from '../shared/Logo';

interface AuthLayoutProps {
  children: ReactNode;
}

export const AuthLayout: FC<AuthLayoutProps> = ({ children }) => (
  <div className="min-h-screen flex">
    {/* Left brand panel — hidden on mobile */}
    <div className="hidden lg:flex lg:w-1/2 relative bg-zinc-900 items-center justify-center overflow-hidden">
      {/* Decorative gradient orbs */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />

      <div className="relative z-10 text-center px-12">
        <LogoFull dark size="lg" className="justify-center mb-8" />
        <h2 className="text-3xl font-bold text-white mb-4">
          Land your dream job<br />with AI by your side.
        </h2>
        <p className="text-gray-400 text-sm leading-relaxed max-w-sm mx-auto">
          Smart resume optimization, intelligent job matching, and AI-powered interview preparation — all in one platform.
        </p>
      </div>
    </div>

    {/* Right form panel */}
    <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 bg-white">
      <div className="w-full max-w-md">
        {/* Mobile logo */}
        <div className="lg:hidden mb-8">
          <LogoFull size="md" />
        </div>
        {children}
      </div>
    </div>
  </div>
);

export default AuthLayout;
