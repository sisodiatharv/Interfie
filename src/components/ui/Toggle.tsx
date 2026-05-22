import { motion } from 'framer-motion';

interface ToggleProps {
  enabled?: boolean;
  checked?: boolean;
  onChange: (value: boolean) => void;
  label?: string;
  description?: string;
  className?: string;
}

export function Toggle({
  enabled,
  checked,
  onChange,
  label,
  description,
  className = '',
}: ToggleProps) {
  const isOn = enabled ?? checked ?? false;
  return (
    <div className={`flex items-start gap-3 ${className}`}>
      {/* Toggle switch */}
      <button
        type="button"
        role="switch"
        aria-checked={isOn}
        onClick={() => onChange(!isOn)}
        className={`
          relative inline-flex shrink-0 w-11 h-6 rounded-full
          transition-colors duration-200 cursor-pointer
          focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40
          ${isOn ? 'bg-blue-500' : 'bg-gray-200'}
        `}
      >
        <motion.span
          className="w-5 h-5 bg-white rounded-full shadow-sm mt-0.5 ml-0.5"
          animate={{ x: isOn ? 20 : 0 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        />
      </button>

      {/* Labels */}
      {(label || description) && (
        <div className="flex flex-col">
          {label && (
            <span className="text-sm font-medium text-gray-900">{label}</span>
          )}
          {description && (
            <span className="text-sm text-gray-500 mt-0.5">{description}</span>
          )}
        </div>
      )}
    </div>
  );
}

export default Toggle;
