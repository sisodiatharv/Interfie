import { type FC, type ReactNode } from 'react';
import { CircularProgress } from '../ui/Progress';
import { Card } from '../ui/Card';

interface ScoreCardProps {
  score: number;
  label: string;
  size?: 'sm' | 'md' | 'lg';
  color?: string;
}

const sizeConfig = {
  sm: { circleSize: 80, strokeWidth: 6 },
  md: { circleSize: 120, strokeWidth: 8 },
  lg: { circleSize: 160, strokeWidth: 10 },
};

export const ScoreCard: FC<ScoreCardProps> = ({ score, label, size = 'md', color = '#3B82F6' }) => {
  const config = sizeConfig[size];

  return (
    <Card className="flex flex-col items-center justify-center p-6">
      <CircularProgress
        value={score}
        size={config.circleSize}
        strokeWidth={config.strokeWidth}
        color={color}
        label=""
      />
      <p className="mt-3 text-sm font-medium text-gray-500">{label}</p>
    </Card>
  );
};

/* ── StatsCard ──────────────────────────────────────────────────── */

interface StatsCardProps {
  title?: string;
  label?: string;
  value: string | number;
  change?: string;
  trend?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  trendUp?: boolean;
  icon?: ReactNode;
}

export const StatsCard: FC<StatsCardProps> = ({
  title,
  label,
  value,
  change,
  trend,
  changeType,
  trendUp,
  icon,
}) => {
  const displayTitle = title || label || '';
  const displayChange = change || trend || '';
  const resolvedType = changeType || (trendUp === true ? 'positive' : trendUp === false ? 'negative' : 'neutral');

  const changeColor =
    resolvedType === 'positive'
      ? 'text-emerald-600'
      : resolvedType === 'negative'
        ? 'text-red-500'
        : 'text-gray-500';

  const changeArrow =
    resolvedType === 'positive' ? '↑' : resolvedType === 'negative' ? '↓' : '';

  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 font-medium">{displayTitle}</p>
          <p className="mt-1 text-2xl font-semibold text-gray-900">{value}</p>
          {displayChange && (
            <p className={`mt-1 text-xs font-medium ${changeColor}`}>
              {changeArrow} {displayChange}
            </p>
          )}
        </div>
        {icon && (
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-blue-50 text-blue-500">
            {icon}
          </div>
        )}
      </div>
    </Card>
  );
};

/* ── EmptyState ─────────────────────────────────────────────────── */

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}

export const EmptyState: FC<EmptyStateProps> = ({ icon, title, description, action }) => (
  <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
    <div className="text-gray-300 mb-4">{icon}</div>
    <h3 className="text-lg font-medium text-gray-900">{title}</h3>
    <p className="mt-1 text-sm text-gray-500 max-w-sm">{description}</p>
    {action && <div className="mt-6">{action}</div>}
  </div>
);

export default StatsCard;
