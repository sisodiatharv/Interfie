import type { ReactNode } from 'react';

interface BadgeProps {
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'outline';
  children: ReactNode;
  size?: 'sm' | 'md';
  dot?: boolean;
  className?: string;
}

const variantClasses: Record<string, { badge: string; dot: string }> = {
  default: {
    badge: 'bg-gray-100 text-gray-700',
    dot: 'bg-gray-500',
  },
  success: {
    badge: 'bg-emerald-50 text-emerald-700',
    dot: 'bg-emerald-500',
  },
  warning: {
    badge: 'bg-amber-50 text-amber-700',
    dot: 'bg-amber-500',
  },
  danger: {
    badge: 'bg-red-50 text-red-700',
    dot: 'bg-red-500',
  },
  info: {
    badge: 'bg-blue-50 text-blue-700',
    dot: 'bg-blue-500',
  },
  outline: {
    badge: 'border border-gray-300 text-gray-600 bg-transparent',
    dot: 'bg-gray-400',
  },
};

const sizeClasses: Record<string, string> = {
  sm: 'px-2 py-0.5 text-[11px]',
  md: 'px-2.5 py-0.5 text-xs',
};

export function Badge({
  variant = 'default',
  children,
  size = 'md',
  dot = false,
  className = '',
}: BadgeProps) {
  const styles = variantClasses[variant];

  return (
    <span
      className={`
        inline-flex items-center gap-1.5 rounded-full font-medium
        ${styles.badge}
        ${sizeClasses[size]}
        ${className}
      `}
    >
      {dot && (
        <span className={`w-1.5 h-1.5 rounded-full ${styles.dot}`} />
      )}
      {children}
    </span>
  );
}

export default Badge;
