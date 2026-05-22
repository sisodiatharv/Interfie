/* ─── Skeleton ────────────────────────────────────────────── */

interface SkeletonProps {
  width?: string;
  height?: string;
  rounded?: 'sm' | 'md' | 'lg' | 'full';
  className?: string;
}

const roundedClasses: Record<string, string> = {
  sm: 'rounded',
  md: 'rounded-lg',
  lg: 'rounded-xl',
  full: 'rounded-full',
};

export function Skeleton({
  width,
  height,
  rounded = 'md',
  className = '',
}: SkeletonProps) {
  return (
    <div
      className={`bg-gray-200 animate-pulse ${roundedClasses[rounded]} ${className}`}
      style={{ width, height }}
    />
  );
}

/* ─── SkeletonText ────────────────────────────────────────── */

interface SkeletonTextProps {
  lines?: number;
  className?: string;
}

const lineWidths = ['100%', '92%', '78%', '85%', '65%', '90%', '72%'];

export function SkeletonText({ lines = 3, className = '' }: SkeletonTextProps) {
  return (
    <div className={`space-y-2.5 ${className}`}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          height="12px"
          width={lineWidths[i % lineWidths.length]}
          rounded="full"
        />
      ))}
    </div>
  );
}

/* ─── SkeletonCard ────────────────────────────────────────── */

interface SkeletonCardProps {
  className?: string;
}

export function SkeletonCard({ className = '' }: SkeletonCardProps) {
  return (
    <div
      className={`bg-white rounded-2xl border border-gray-200/60 shadow-sm overflow-hidden ${className}`}
    >
      {/* Image placeholder */}
      <Skeleton width="100%" height="160px" rounded="sm" />
      {/* Text content */}
      <div className="p-5 space-y-3">
        <Skeleton width="60%" height="16px" rounded="full" />
        <SkeletonText lines={2} />
      </div>
    </div>
  );
}

export default Skeleton;
