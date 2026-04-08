import React from 'react';

interface SectionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  paddingY?: 'sm' | 'md' | 'lg' | 'xl';
}

const paddingMap = {
  sm: 'py-[40px]',
  md: 'py-[60px]',
  lg: 'py-[80px]',
  xl: 'py-[120px]',
};

export function Section({ children, id, className = '', paddingY = 'lg' }: SectionProps) {
  return (
    <section
      id={id}
      className={`${paddingMap[paddingY]} ${className}`}
    >
      {children}
    </section>
  );
}

interface SectionHeaderProps {
  overline?: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeader({ overline, title, description, className = '' }: SectionHeaderProps) {
  return (
    <div className={`mb-[60px] ${className}`}>
      {overline && (
        <p className="text-overline text-[#FF3B00] mb-[12px]">{overline}</p>
      )}
      <h2 className="text-headline font-[700] text-[#eeeee8] mb-[16px]">{title}</h2>
      {description && (
        <p className="text-body text-[#bbbbb4] max-w-[600px]">{description}</p>
      )}
    </div>
  );
}
