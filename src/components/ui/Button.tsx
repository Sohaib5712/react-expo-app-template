import { TouchableOpacity, ActivityIndicator, View, type TouchableOpacityProps } from 'react-native';
import { cn } from '@/lib/utils';
import { AppText } from './Text';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends Omit<TouchableOpacityProps, 'children'> {
  label: string;
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  labelClassName?: string;
}

const containerVariants: Record<Variant, string> = {
  primary: 'bg-primary-600 active:bg-primary-700 dark:bg-primary-500 dark:active:bg-primary-600',
  secondary: 'bg-slate-200 active:bg-slate-300 dark:bg-slate-700 dark:active:bg-slate-600',
  outline: 'border border-primary-600 dark:border-primary-400 bg-transparent',
  ghost: 'bg-transparent active:bg-slate-100 dark:active:bg-slate-800',
  danger: 'bg-red-500 active:bg-red-600 dark:bg-red-600 dark:active:bg-red-700',
};

const labelVariants: Record<Variant, string> = {
  primary: 'text-white font-semibold',
  secondary: 'text-slate-900 dark:text-slate-100 font-semibold',
  outline: 'text-primary-600 dark:text-primary-400 font-semibold',
  ghost: 'text-slate-700 dark:text-slate-300 font-medium',
  danger: 'text-white font-semibold',
};

const sizeContainer: Record<Size, string> = {
  sm: 'px-3 py-2 gap-1.5 rounded-lg',
  md: 'px-5 py-3 gap-2 rounded-xl',
  lg: 'px-6 py-4 gap-2.5 rounded-2xl',
};

const sizeLabel: Record<Size, string> = {
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-lg',
};

const spinnerColor: Record<Variant, string> = {
  primary: '#ffffff',
  secondary: '#1e293b',
  outline: '#2563eb',
  ghost: '#475569',
  danger: '#ffffff',
};

export function Button({
  label,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  className,
  labelClassName,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      disabled={isDisabled}
      className={cn(
        'flex-row items-center justify-center',
        containerVariants[variant],
        sizeContainer[size],
        fullWidth && 'w-full',
        isDisabled && 'opacity-50',
        className,
      )}
      {...props}
    >
      {loading ? (
        <ActivityIndicator size="small" color={spinnerColor[variant]} />
      ) : (
        <>
          {leftIcon && <View>{leftIcon}</View>}
          <AppText className={cn(labelVariants[variant], sizeLabel[size], labelClassName)}>
            {label}
          </AppText>
          {rightIcon && <View>{rightIcon}</View>}
        </>
      )}
    </TouchableOpacity>
  );
}
