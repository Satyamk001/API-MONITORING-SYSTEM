import { motion } from 'framer-motion';
import type { HTMLMotionProps } from 'framer-motion';
import type { ReactNode } from 'react';

type ButtonVariant = 'primary' | 'outline' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends HTMLMotionProps<'button'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  icon?: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-accent text-white hover:bg-[#c73d25]',
  outline:
    'border border-text-primary text-text-primary hover:bg-text-primary hover:text-background',
  ghost: 'text-text-muted hover:text-text-primary',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-4 py-2',
  md: 'px-6 py-3',
  lg: 'px-8 py-4',
};

function Button({
  variant = 'primary',
  size = 'md',
  children,
  icon,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: disabled ? 1 : 0.97 }}
      disabled={disabled}
      className={[
        'inline-flex items-center justify-center gap-2 rounded-none font-mono text-xs uppercase tracking-widest transition-colors disabled:pointer-events-none disabled:opacity-50',
        variantClasses[variant],
        variant === 'ghost' ? 'px-0 py-0' : sizeClasses[size],
        className,
      ].join(' ')}
      {...props}
    >
      {icon}
      {children}
    </motion.button>
  );
}

export default Button;
