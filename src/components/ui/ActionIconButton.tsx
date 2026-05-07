import React from 'react';
import { 
  Eye, 
  Edit2, 
  Trash2, 
  Printer, 
  Download, 
  Shield, 
  FileText, 
  LucideIcon 
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type ActionType = 'view' | 'edit' | 'delete' | 'print' | 'download' | 'permissions' | 'records';

export interface ActionIconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  action: ActionType;
  icon?: LucideIcon;
  tooltip?: string;
  variant?: 'soft' | 'ghost' | 'outline';
}

const actionConfigs: Record<ActionType, { icon: LucideIcon; colorClass: string; defaultTooltip: string }> = {
  view: { 
    icon: Eye, 
    colorClass: 'text-primary hover:bg-primary/10 dark:hover:bg-blue-900/20', 
    defaultTooltip: 'عرض' 
  },
  edit: { 
    icon: Edit2, 
    colorClass: 'text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-900/20', 
    defaultTooltip: 'تعديل' 
  },
  delete: { 
    icon: Trash2, 
    colorClass: 'text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20', 
    defaultTooltip: 'حذف' 
  },
  print: { 
    icon: Printer, 
    colorClass: 'text-muted-foreground hover:bg-muted dark:hover:bg-slate-900/20', 
    defaultTooltip: 'طباعة' 
  },
  download: { 
    icon: Download, 
    colorClass: 'text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/20', 
    defaultTooltip: 'تحميل' 
  },
  permissions: { 
    icon: Shield, 
    colorClass: 'text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20', 
    defaultTooltip: 'الصلاحيات' 
  },
  records: { 
    icon: FileText, 
    colorClass: 'text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20', 
    defaultTooltip: 'السجلات' 
  },
};

export const ActionIconButton = React.forwardRef<HTMLButtonElement, ActionIconButtonProps>(
  ({ action, icon: CustomIcon, tooltip, className, variant = 'soft', ...props }, ref) => {
    const config = actionConfigs[action];
    const Icon = CustomIcon || config.icon;

    return (
      <button
        ref={ref}
        type="button"
        className={cn(
          'p-2 rounded-lg transition-all duration-200 flex items-center justify-center',
          config.colorClass,
          className
        )}
        title={tooltip || config.defaultTooltip}
        {...props}
      >
        <Icon className="w-4 h-4" />
      </button>
    );
  }
);

ActionIconButton.displayName = 'ActionIconButton';

export default ActionIconButton;
