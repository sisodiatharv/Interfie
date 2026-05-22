import type { ChangeEvent, ReactNode } from 'react';
import React from 'react';

interface InputProps {
  label?: string;
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  error?: string;
  icon?: ReactNode;
  className?: string;
  disabled?: boolean;
  textarea?: boolean;
  name?: string;
  required?: boolean;
  defaultValue?: string;
  onKeyDown?: (e: React.KeyboardEvent) => void;
}

export function Input({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  error,
  icon: Icon,
  className = '',
  disabled = false,
  textarea = false,
  name,
  required = false,
  defaultValue,
  onKeyDown,
}: InputProps) {
  const baseClasses = `
    w-full rounded-xl border bg-white text-gray-900
    transition-all duration-200 outline-none
    placeholder:text-gray-400
    disabled:bg-gray-50 disabled:text-gray-400 disabled:cursor-not-allowed
    ${error
      ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
      : 'border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
    }
    ${Icon ? 'pl-10' : 'pl-4'}
    pr-4 py-2.5 text-sm
  `;

  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-gray-700">
          {label}
          {required && <span className="text-red-500 ml-0.5">*</span>}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none">{Icon}</span>
        )}
        {textarea ? (
          <textarea
            name={name}
            placeholder={placeholder}
            value={value}
            defaultValue={defaultValue}
            onChange={onChange}
            disabled={disabled}
            required={required}
            rows={4}
            onKeyDown={onKeyDown}
            className={`${baseClasses} resize-none`}
          />
        ) : (
          <input
            type={type}
            name={name}
            placeholder={placeholder}
            value={value}
            defaultValue={defaultValue}
            onChange={onChange}
            disabled={disabled}
            required={required}
            onKeyDown={onKeyDown}
            className={baseClasses}
          />
        )}
      </div>
      {error && (
        <p className="text-sm text-red-500 flex items-center gap-1">
          {error}
        </p>
      )}
    </div>
  );
}

export default Input;
