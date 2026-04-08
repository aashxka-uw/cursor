import React from 'react';

interface MetricCardProps {
  label: string;
  value: string;
  className?: string;
}

export function MetricCard({ label, value, className = '' }: MetricCardProps) {
  return (
    <div
      className={`
        p-[10px] bg-[#1a1a19] border-2 border-[rgba(255,255,255,0.3)]
        ${className}
      `}
    >
      <p className="text-overline text-[#88887e] mb-[8px]">{label}</p>
      <p
        className="font-mono font-[700] text-[#FF3B00] leading-[1.1]"
        style={{ fontSize: 'clamp(28px, 4vw, 48px)' }}
      >
        {value}
      </p>
    </div>
  );
}
