import type { IconType } from 'react-icons/lib';
import { cn } from '@/utils/helpers';

interface TradingCardProps {
  title: string;
  value: string;
  change?: string;
  icon: IconType;
  iconColor?: string;
  className?: string;
}

export default function TradingCard({ 
  title, 
  value, 
  change, 
  icon: Icon,
  iconColor = 'text-primary-500',
  className
}: TradingCardProps) {
  const isPositive = change?.startsWith('+');
  
  return (
    <div className={cn(
      'bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-primary-500/50 transition-all duration-200 group',
      className
    )}>
      <div className="flex justify-between items-start mb-4">
        <div className={cn(
          'p-3 rounded-lg bg-gray-900 group-hover:scale-110 transition-transform',
          iconColor
        )}>
          <Icon size={24} />
        </div>
        {change && (
          <span className={cn(
            'text-sm font-semibold px-2 py-1 rounded',
            isPositive 
              ? 'bg-green-500/20 text-green-400' 
              : 'bg-red-500/20 text-red-400'
          )}>
            {change}
          </span>
        )}
      </div>
      <h3 className="text-gray-400 text-sm mb-1 uppercase tracking-wide">
        {title}
      </h3>
      <p className="text-white text-3xl font-bold">{value}</p>
    </div>
  );
}