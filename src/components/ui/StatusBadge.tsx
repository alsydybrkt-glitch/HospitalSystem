import React from 'react';
import { CheckCircle2, AlertCircle, AlertTriangle, Info, Circle, LucideIcon } from 'lucide-react';
import Badge, { BadgeProps } from './Badge';

export type StatusVariant = 'success' | 'warning' | 'danger' | 'info' | 'muted';

export interface StatusBadgeProps extends Omit<BadgeProps, 'variant'> {
  variant: StatusVariant;
  showIcon?: boolean;
  icon?: LucideIcon;
}

const statusIcons: Record<StatusVariant, LucideIcon> = {
  success: CheckCircle2,
  warning: AlertTriangle,
  danger: AlertCircle,
  info: Info,
  muted: Circle,
};

export const StatusBadge = React.forwardRef<HTMLDivElement, StatusBadgeProps>(
  ({ variant, showIcon = true, icon: CustomIcon, children, className, ...props }, ref) => {
    const Icon = CustomIcon || statusIcons[variant];

    return (
      <Badge
        ref={ref}
        variant={variant}
        className={`gap-1.5 px-2 py-0.5 ${className || ''}`}
        {...props}
      >
        {showIcon && Icon && <Icon className="w-3.5 h-3.5" />}
        <span>{children}</span>
      </Badge>
    );
  }
);

StatusBadge.displayName = 'StatusBadge';

export default StatusBadge;
