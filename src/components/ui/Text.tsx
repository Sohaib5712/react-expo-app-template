import { Text as RNText, type TextProps as RNTextProps } from 'react-native';
import { cn } from '@/lib/utils';

interface TextProps extends RNTextProps {
  variant?: 'default' | 'muted' | 'primary' | 'danger' | 'success';
  size?: 'xs' | 'sm' | 'base' | 'lg' | 'xl';
  weight?: 'normal' | 'medium' | 'semibold' | 'bold';
}

const variantStyles: Record<NonNullable<TextProps['variant']>, string> = {
  default: 'text-slate-900 dark:text-slate-50',
  muted: 'text-slate-500 dark:text-slate-400',
  primary: 'text-primary-600 dark:text-primary-400',
  danger: 'text-red-500 dark:text-red-400',
  success: 'text-green-600 dark:text-green-500',
};

const sizeStyles: Record<NonNullable<TextProps['size']>, string> = {
  xs: 'text-xs',
  sm: 'text-sm',
  base: 'text-base',
  lg: 'text-lg',
  xl: 'text-xl',
};

const weightStyles: Record<NonNullable<TextProps['weight']>, string> = {
  normal: 'font-normal',
  medium: 'font-medium',
  semibold: 'font-semibold',
  bold: 'font-bold',
};

export function AppText({
  variant = 'default',
  size = 'base',
  weight = 'normal',
  className,
  ...props
}: TextProps) {
  return (
    <RNText
      className={cn(variantStyles[variant], sizeStyles[size], weightStyles[weight], className)}
      {...props}
    />
  );
}
