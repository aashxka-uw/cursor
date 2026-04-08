import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  rows?: number;
}

export function Input({ label, error, className = '', id, ...props }: InputProps) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="flex flex-col gap-[8px]">
      {label && (
        <label
          htmlFor={inputId}
          className="text-overline text-[#bbbbb4]"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`
          h-[40px] px-[12px]
          bg-transparent
          border-2 border-[rgba(255,255,255,0.3)]
          text-[#eeeee8] font-mono text-[14px] leading-[20px]
          placeholder:text-[#55554e]
          transition-all duration-[40ms] [transition-timing-function:cubic-bezier(0,.9,.1,1)]
          focus:outline-none focus:border-[#FFFFFF] focus:shadow-[0_0_0_2px_rgba(255,255,255,0.2)]
          disabled:bg-[#222221] disabled:opacity-40
          ${error ? 'border-[#EF4444]' : ''}
          ${className}
        `}
        {...props}
      />
      {error && (
        <span className="text-[#EF4444] text-caption">{error}</span>
      )}
    </div>
  );
}

export function Textarea({ label, error, rows = 5, className = '', id, ...props }: TextareaProps) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="flex flex-col gap-[8px]">
      {label && (
        <label
          htmlFor={inputId}
          className="text-overline text-[#bbbbb4]"
        >
          {label}
        </label>
      )}
      <textarea
        id={inputId}
        rows={rows}
        className={`
          px-[12px] py-[10px]
          bg-transparent
          border-2 border-[rgba(255,255,255,0.3)]
          text-[#eeeee8] font-mono text-[14px] leading-[24px]
          placeholder:text-[#55554e]
          resize-none
          transition-all duration-[40ms] [transition-timing-function:cubic-bezier(0,.9,.1,1)]
          focus:outline-none focus:border-[#FFFFFF] focus:shadow-[0_0_0_2px_rgba(255,255,255,0.2)]
          disabled:bg-[#222221] disabled:opacity-40
          ${error ? 'border-[#EF4444]' : ''}
          ${className}
        `}
        {...props}
      />
      {error && (
        <span className="text-[#EF4444] text-caption">{error}</span>
      )}
    </div>
  );
}
