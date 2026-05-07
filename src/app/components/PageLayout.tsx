import * as React from 'react';

import { cn } from './ui/utils';

type PageContentProps = React.ComponentProps<'div'>;

type ResponsiveGridVariant =
  | 'stats'
  | 'statsFive'
  | 'dashboardStats'
  | 'twoColumns'
  | 'threeColumns'
  | 'sidebar'
  | 'settings';

type ResponsiveGridProps = React.ComponentProps<'div'> & {
  variant?: ResponsiveGridVariant;
};

const responsiveGridClasses: Record<ResponsiveGridVariant, string> = {
  stats: 'grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 lg:gap-6',
  statsFive: 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-6',
  dashboardStats: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6',
  twoColumns: 'grid grid-cols-1 lg:grid-cols-2 gap-6',
  threeColumns: 'grid grid-cols-1 lg:grid-cols-3 gap-6',
  sidebar: 'grid grid-cols-1 lg:grid-cols-3 gap-6',
  settings: 'grid grid-cols-1 lg:grid-cols-2 gap-6',
};

export function PageContent({ className, ...props }: PageContentProps) {
  return <div className={cn('space-y-6', className)} {...props} />;
}

export function ResponsiveGrid({
  className,
  variant = 'twoColumns',
  ...props
}: ResponsiveGridProps) {
  return <div className={cn(responsiveGridClasses[variant], className)} {...props} />;
}

export function SectionStack({ className, ...props }: PageContentProps) {
  return <div className={cn('space-y-4', className)} {...props} />;
}
