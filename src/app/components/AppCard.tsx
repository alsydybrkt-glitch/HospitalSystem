import * as React from 'react';

import { cn } from './ui/utils';

type AppCardSize = 'default' | 'responsive' | 'auth' | 'none';
type AppCardRadius = 'lg' | '2xl';
type AppCardShadow = 'sm' | 'md' | 'xl';

type AppCardProps = React.ComponentProps<'div'> & {
  size?: AppCardSize;
  radius?: AppCardRadius;
  shadow?: AppCardShadow;
};

const sizeClasses: Record<AppCardSize, string> = {
  default: 'p-6',
  responsive: 'p-4 sm:p-5 lg:p-6',
  auth: 'p-6 sm:p-8',
  none: '',
};

const radiusClasses: Record<AppCardRadius, string> = {
  lg: 'rounded-lg',
  '2xl': 'rounded-2xl',
};

const shadowClasses: Record<AppCardShadow, string> = {
  sm: 'shadow-sm',
  md: 'shadow-md',
  xl: 'shadow-xl',
};

export function AppCard({
  className,
  size = 'default',
  radius = '2xl',
  shadow = 'sm',
  ...props
}: AppCardProps) {
  return (
    <div
      className={cn(
        'bg-card text-foreground dark:bg-card dark:text-foreground border border-border dark:border-border',
        sizeClasses[size],
        radiusClasses[radius],
        shadowClasses[shadow],
        className,
      )}
      {...props}
    />
  );
}
