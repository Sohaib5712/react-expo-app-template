import { View } from 'react-native';
import { cn } from '@/lib/utils';
import { AppText } from './Text';

interface DividerProps {
  label?: string;
  className?: string;
}

export function Divider({ label, className }: DividerProps) {
  if (label) {
    return (
      <View className={cn('flex-row items-center gap-3', className)}>
        <View className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
        <AppText size="sm" variant="muted">
          {label}
        </AppText>
        <View className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
      </View>
    );
  }

  return <View className={cn('h-px bg-slate-200 dark:bg-slate-700', className)} />;
}
