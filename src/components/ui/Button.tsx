/**
 * Button Component - Example using Design Tokens
 * This demonstrates how to use design tokens in React components
 */

import { ButtonHTMLAttributes, forwardRef } from 'react';
import { tokens } from '../../config/designTokens';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', fullWidth = false, className = '', children, ...props }, ref) => {
    // Base styles using design tokens
    const baseStyles = `
      inline-flex items-center justify-center
      font-medium transition-all
      focus:outline-none focus:ring-2 focus:ring-offset-2
      disabled:opacity-50 disabled:cursor-not-allowed
    `;

    // Variant styles
    const variantStyles = {
      primary: 'bg-primary hover:bg-primary-dark text-primary-foreground focus:ring-primary shadow-md hover:shadow-lg',
      secondary: 'bg-secondary hover:bg-secondary-dark text-secondary-foreground focus:ring-secondary shadow-md hover:shadow-lg',
      outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground focus:ring-primary',
      ghost: 'text-primary hover:bg-accent focus:ring-primary',
      danger: 'bg-destructive hover:bg-destructive/90 text-destructive-foreground focus:ring-destructive shadow-md hover:shadow-lg',
    };

    // Size styles using tokens
    const sizeStyles = {
      sm: `px-3 py-1.5 text-sm rounded-lg`,
      md: `px-4 py-2 text-base rounded-xl`,
      lg: `px-6 py-3 text-lg rounded-xl`,
    };

    // Width styles
    const widthStyles = fullWidth ? 'w-full' : '';

    const combinedClassName = `
      ${baseStyles}
      ${variantStyles[variant]}
      ${sizeStyles[size]}
      ${widthStyles}
      ${className}
    `.trim().replace(/\s+/g, ' ');

    return (
      <button ref={ref} className={combinedClassName} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
