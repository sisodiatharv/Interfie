import { motion } from 'framer-motion';
import type { ReactNode, MouseEvent } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  onClick?: (e: MouseEvent<HTMLDivElement>) => void;
}

const paddingClasses: Record<string, string> = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

export function Card({
  children,
  className = '',
  hover = false,
  padding = 'md',
  onClick,
}: CardProps) {
  return (
    <motion.div
      whileHover={
        hover
          ? {
              y: -2,
              boxShadow:
                '0 20px 25px -5px rgb(0 0 0 / 0.07), 0 8px 10px -6px rgb(0 0 0 / 0.05)',
            }
          : undefined
      }
      transition={{ duration: 0.2, ease: 'easeOut' }}
      onClick={onClick}
      className={`
        bg-white rounded-2xl border border-gray-200/60 shadow-sm
        ${hover ? 'cursor-pointer' : ''}
        ${paddingClasses[padding]}
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}

export default Card;
