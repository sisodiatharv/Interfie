import type { FC } from 'react';

interface LogoMarkProps {
  size?: number;
  className?: string;
}

export const LogoMark: FC<LogoMarkProps> = ({ size = 24, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <rect width="32" height="32" rx="8" fill="url(#logo-grad)" />
    <path
      d="M10 8h4v10.5L19.5 8H24l-7 11 7 5H20l-6-4.5V24h-4V8Z"
      fill="white"
    />
    <defs>
      <linearGradient id="logo-grad" x1="0" y1="0" x2="32" y2="32">
        <stop stopColor="#3B82F6" />
        <stop offset="1" stopColor="#6366F1" />
      </linearGradient>
    </defs>
  </svg>
);

interface LogoFullProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  dark?: boolean;
}

const sizeMap = { sm: 20, md: 26, lg: 32 };
const textSizeMap = { sm: 'text-base', md: 'text-lg', lg: 'text-xl' };

export const LogoFull: FC<LogoFullProps> = ({ size = 'md', className = '', dark = false }) => (
  <div className={`flex items-center gap-2 ${className}`}>
    <LogoMark size={sizeMap[size]} />
    <span className={`${textSizeMap[size]} font-semibold tracking-tight ${dark ? 'text-white' : 'text-gray-900'}`}>
      Interfie
    </span>
  </div>
);

export default LogoMark;
