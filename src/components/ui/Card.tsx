// Premium Card Component - Apple/Porsche Inspired

import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glass?: boolean;
  onClick?: () => void;
}

export default function Card({
  children,
  className = '',
  hover = false,
  glass = false,
  onClick,
}: CardProps) {
  const baseStyles = `
    rounded-2xl
    border border-white/5
    transition-all duration-base
  `;

  const backgroundStyles = glass
    ? 'bg-surface/70 backdrop-blur-xl backdrop-saturate-150'
    : 'bg-surface';

  const hoverStyles = hover
    ? `cursor-pointer hover:border-white/10 hover:-translate-y-1 hover:shadow-xl`
    : '';

  return (
    <div
      className={`
        ${baseStyles}
        ${backgroundStyles}
        ${hoverStyles}
        ${className}
      `}
      onClick={onClick}
    >
      {children}
    </div>
  );
}

interface CardHeaderProps {
  children: ReactNode;
  className?: string;
}

export function CardHeader({ children, className = '' }: CardHeaderProps) {
  return (
    <div className={`px-6 py-5 border-b border-white/5 ${className}`}>
      {children}
    </div>
  );
}

interface CardBodyProps {
  children: ReactNode;
  className?: string;
}

export function CardBody({ children, className = '' }: CardBodyProps) {
  return <div className={`px-6 py-5 ${className}`}>{children}</div>;
}

interface CardFooterProps {
  children: ReactNode;
  className?: string;
}

export function CardFooter({ children, className = '' }: CardFooterProps) {
  return (
    <div className={`px-6 py-5 border-t border-white/5 ${className}`}>
      {children}
    </div>
  );
}
