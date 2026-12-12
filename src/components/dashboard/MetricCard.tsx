import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { Card } from '@/components/ui';
import { cn } from '@/utils/cn';

export interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: React.ReactNode;
  trend?: {
    value: number;
    label: string;
    isPositive?: boolean;
  };
  icon?: React.ReactNode;
  iconBgColor?: string;
  iconColor?: string;
  className?: string;
  titleColor?: string;
  valueColor?: string;
  children?: React.ReactNode; // For custom progress indicators
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  subtitle,
  trend,
  icon,
  iconBgColor = 'bg-slate-100',
  iconColor = 'text-slate-600',
  className,
  titleColor = 'text-slate-500',
  valueColor = 'text-slate-800',
  children
}) => {
  return (
    <Card className={cn('p-4 border-slate-200 shadow-sm flex flex-col justify-between h-28', className)}>
      <div className={cn('text-[11px] font-semibold uppercase tracking-wider', titleColor)}>
        {title}
      </div>
      
      <div className="flex items-end justify-between">
        <div>
          <div className={cn('text-3xl font-bold', valueColor)}>
            {value}
          </div>
          
          {trend && (
            <div className={cn(
              'text-xs font-medium flex items-center gap-1 mt-1',
              trend.isPositive ? 'text-emerald-600' : 'text-red-600'
            )}>
              {trend.isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
              {Math.abs(trend.value)}%
              <span className="text-slate-400 font-normal ml-1">{trend.label}</span>
            </div>
          )}

          {subtitle && !trend && (
            <div className="text-xs text-slate-500 mt-1 font-medium">
              {subtitle}
            </div>
          )}
        </div>

        {icon && !children && (
          <div className={cn('w-8 h-8 rounded-full flex items-center justify-center border', iconBgColor, iconColor.replace('text-', 'border-').replace('500', '100').replace('600', '200'))}>
            <div className={iconColor}>
              {icon}
            </div>
          </div>
        )}

        {children}
      </div>
    </Card>
  );
};
