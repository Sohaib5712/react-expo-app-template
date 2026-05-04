import { View, type ViewProps } from 'react-native';
import { cn } from '@/lib/utils';

interface CardProps extends ViewProps {
  variant?: 'default' | 'flat' | 'outlined';
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const variantStyles: Record<NonNullable<CardProps['variant']>, string> = {
  default: 'bg-white dark:bg-slate-800 shadow-sm shadow-slate-200/50 dark:shadow-slate-900/50',
  flat: 'bg-slate-50 dark:bg-slate-800/50',
  outlined: 'bg-transparent border border-slate-200 dark:border-slate-700',
};

const paddingStyles: Record<NonNullable<CardProps['padding']>, string> = {
  none: '',
  sm: 'p-3',
  md: 'p-4',
  lg: 'p-6',
};

export function Card({ variant = 'default', padding = 'md', className, ...props }: CardProps) {
  return (
    <View
      className={cn('rounded-2xl', variantStyles[variant], paddingStyles[padding], className)}
      {...props}
    />
  );
}
