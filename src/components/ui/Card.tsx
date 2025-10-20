import { ReactNode } from 'react';
import { cn } from '@/utils/helpers';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className, hover = true }: CardProps) {
  return (
    <div
      className={cn(
        'bg-slate-800 rounded-xl p-6 border border-slate-700 transition-all duration-200',
        hover && 'hover:border-primary-500/50 hover:shadow-lg hover:shadow-primary-500/10',
        className
      )}
    >
      {children}
    </div>
  );
}