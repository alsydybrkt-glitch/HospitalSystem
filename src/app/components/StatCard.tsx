import type { LucideIcon } from 'lucide-react';
import { TrendingDown, TrendingUp } from 'lucide-react';
import * as React from 'react';

import { AppCard } from './AppCard';
import { cn } from './ui/utils';

type StatTrend = {
  value: React.ReactNode;
  direction?: 'up' | 'down' | 'neutral';
};

type StatCardProps = {
  icon: LucideIcon;
  title: React.ReactNode;
  value: React.ReactNode;
  iconColor: string;
  trend?: StatTrend;
  description?: React.ReactNode;
  valueSuffix?: React.ReactNode;
  badge?: React.ReactNode;
  surface?: 'card' | 'subtle';
  size?: 'default' | 'compact';
  className?: string;
};

export function StatCard({
  icon: Icon,
  title,
  value,
  iconColor,
  trend,
  description,
  valueSuffix,
  badge,
  surface = 'card',
  size = 'default',
  className,
}: StatCardProps) {
  const trendDirection = trend?.direction ?? 'up';
  const TrendIcon = trendDirection === 'down' ? TrendingDown : TrendingUp;
  const trendClassName =
    trendDirection === 'down'
      ? 'text-red-600 dark:text-red-400'
      : trendDirection === 'neutral'
        ? 'text-muted-foreground'
        : 'text-green-600 dark:text-green-400';

  const content = (
    <>
      <div className="flex items-center justify-between mb-4">
        <div
          className={cn(
            'bg-gradient-to-br flex items-center justify-center',
            size === 'compact' ? 'w-10 h-10 rounded-lg' : 'w-12 h-12 rounded-xl',
            iconColor,
          )}
        >
          <Icon className={cn('text-white', size === 'compact' ? 'w-5 h-5' : 'w-6 h-6')} />
        </div>
        {badge}
        {trend && !badge && (
          <div className={cn('flex items-center gap-1 text-sm font-semibold', trendClassName)}>
            {trendDirection !== 'neutral' && <TrendIcon className="w-4 h-4" />}
            <span>{trend.value}</span>
          </div>
        )}
      </div>
      <h3 className="text-2xl font-bold text-foreground mb-1">
        {value}
        {valueSuffix && <span className="text-sm font-normal ml-1 text-muted-foreground dark:text-muted-foreground">{valueSuffix}</span>}
      </h3>
      <p className={cn('text-sm text-muted-foreground', description && 'mb-1')}>{title}</p>
      {description && <p className="text-xs text-muted-foreground dark:text-muted-foreground">{description}</p>}
    </>
  );

  if (surface === 'subtle') {
    return (
      <div className={cn('p-4 bg-muted rounded-xl', className)}>
        {content}
      </div>
    );
  }

  return (
    <AppCard className={cn('hover:shadow-lg transition-all duration-200', className)}>
      {content}
    </AppCard>
  );
}
