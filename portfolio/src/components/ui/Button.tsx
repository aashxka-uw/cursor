import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  as?: 'button' | 'a';
  href?: string;
  children: React.ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  as: Tag = 'button',
  href,
  children,
  className = '',
  ...props
}: ButtonProps) {
  const heights = { sm: 'h-[30px]', md: 'h-[40px]', lg: 'h-[50px]' };
  const fontSizes = { sm: 'text-[12px]', md: 'text-[14px]', lg: 'text-[16px]' };

  const base = `
    inline-flex items-center justify-center
    px-[20px] font-mono font-[500] tracking-[0.02em]
    transition-all duration-[40ms] [transition-timing-function:cubic-bezier(0,.9,.1,1)]
    cursor-pointer select-none whitespace-nowrap
    focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF3B00] focus-visible:outline-offset-2
    disabled:opacity-40 disabled:pointer-events-none
    ${heights[size]} ${fontSizes[size]}
  `;

  const variants = {
    primary: `
      bg-[#FFFFFF] text-[#383838] border-0
      hover:bg-[#ebebeb]
      active:bg-[#d9d9d9] active:scale-[0.98]
    `,
    secondary: `
      bg-transparent text-[#FFFFFF] border-2 border-[rgba(255,255,255,0.3)]
      hover:border-[rgba(255,255,255,0.45)] hover:bg-[rgba(255,255,255,0.04)]
      active:scale-[0.98]
    `,
    ghost: `
      bg-transparent text-[#FFFFFF] border-0
      hover:bg-[rgba(255,255,255,0.08)]
      active:scale-[0.98]
    `,
  };

  const classes = `${base} ${variants[variant]} ${className}`;

  if (Tag === 'a') {
    return (
      <a href={href} className={classes} role="button">
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
