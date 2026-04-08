import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'accent' | 'outline';
  className?: string;
}

const categoryColors: Record<string, string> = {
  Branding: 'bg-[#FF3B00] text-[#111110]',
  Web: 'bg-[#FFFFFF] text-[#111110]',
  Motion: 'bg-[#4f4f47] text-[#eeeee8]',
  Print: 'bg-[#1a1a1a] text-[#eeeee8] border-2 border-[rgba(255,255,255,0.3)]',
};

export function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  const variants = {
    default: 'bg-[#222221] text-[#bbbbb4] border-2 border-[rgba(255,255,255,0.3)]',
    accent: 'bg-[#FF3B00] text-[#111110]',
    outline: 'bg-transparent text-[#eeeee8] border-2 border-[rgba(255,255,255,0.3)]',
  };

  return (
    <span
      className={`
        inline-block px-[10px] py-[5px]
        font-mono text-[10px] font-[500] leading-[12px] tracking-[0.1em] uppercase
        ${variants[variant]}
        ${className}
      `}
    >
      {children}
    </span>
  );
}

export function CategoryBadge({ category }: { category: string }) {
  const colorClass = categoryColors[category] || 'bg-[#222221] text-[#bbbbb4]';

  return (
    <span
      className={`
        inline-block px-[10px] py-[5px]
        font-mono text-[10px] font-[500] leading-[12px] tracking-[0.1em] uppercase
        ${colorClass}
      `}
    >
      {category}
    </span>
  );
}
