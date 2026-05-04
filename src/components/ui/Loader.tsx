import { View, ActivityIndicator } from 'react-native';
import { cn } from '@/lib/utils';
import { AppText } from './Text';
import { colors } from '@/theme/colors';

interface LoaderProps {
  fullScreen?: boolean;
  label?: string;
  size?: 'small' | 'large';
  className?: string;
}

export function Loader({ fullScreen = false, label, size = 'large', className }: LoaderProps) {
  return (
    <View
      className={cn(
        'items-center justify-center gap-3',
        fullScreen && 'flex-1 bg-white dark:bg-slate-900',
        className,
      )}
    >
      <ActivityIndicator size={size} color={colors.primary[500]} />
      {label && (
        <AppText size="sm" variant="muted">
          {label}
        </AppText>
      )}
    </View>
  );
}
