import { Text, type TextProps } from 'react-native';
import { cn } from '@/lib/utils';

type Level = 'h1' | 'h2' | 'h3' | 'h4';

interface HeadingProps extends TextProps {
  level?: Level;
  className?: string;
}

const levelStyles: Record<Level, string> = {
  h1: 'text-4xl font-bold tracking-tight',
  h2: 'text-3xl font-bold tracking-tight',
  h3: 'text-2xl font-semibold',
  h4: 'text-xl font-semibold',
};

export function Heading({ level = 'h1', className, ...props }: HeadingProps) {
  return (
    <Text
      className={cn(
        'text-slate-900 dark:text-slate-50',
        levelStyles[level],
        className,
      )}
      {...props}
    />
  );
}
