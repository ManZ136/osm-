import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = '' }: CardProps) {
  return (
    <div
      className={`bg-sand rounded-xl shadow-sm border border-[#DDDDE0] ${className}`}
    >
      {children}
    </div>
  );
}
