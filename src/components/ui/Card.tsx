import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = '' }: CardProps) {
  return (
    <div
      className={`bg-sand rounded-xl shadow-sm border border-[#EDE7D9] ${className}`}
    >
      {children}
    </div>
  );
}
