import { View } from 'react-native';
import { cn } from '@/lib/utils';
import { AppText } from './Text';

type BadgeVariant = 'default' | 'primary' | 'success' | 'danger' | 'warning' | 'outline';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  className?: string;
}

const containerVariants: Record<BadgeVariant, string> = {
  default: 'bg-slate-100 dark:bg-slate-700',
  primary: 'bg-primary-100 dark:bg-primary-900/40',
  success: 'bg-green-100 dark:bg-green-900/40',
  danger: 'bg-red-100 dark:bg-red-900/40',
  warning: 'bg-amber-100 dark:bg-amber-900/40',
  outline: 'border border-slate-300 dark:border-slate-600 bg-transparent',
};

const textVariants: Record<BadgeVariant, string> = {
  default: 'text-slate-700 dark:text-slate-300',
  primary: 'text-primary-700 dark:text-primary-300',
  success: 'text-green-700 dark:text-green-400',
  danger: 'text-red-700 dark:text-red-400',
  warning: 'text-amber-700 dark:text-amber-400',
  outline: 'text-slate-600 dark:text-slate-400',
};

export function Badge({ label, variant = 'default', className }: BadgeProps) {
  return (
    <View className={cn('self-start rounded-full px-2.5 py-1', containerVariants[variant], className)}>
      <AppText size="xs" weight="medium" className={textVariants[variant]}>
        {label}
      </AppText>
    </View>
  );
}
