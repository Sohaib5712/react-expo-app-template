import { View, Image, type ImageSourcePropType } from 'react-native';
import { cn } from '@/lib/utils';
import { AppText } from './Text';

type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface AvatarProps {
  src?: string | null;
  name?: string;
  size?: AvatarSize;
  className?: string;
}

const sizeStyles: Record<AvatarSize, string> = {
  xs: 'w-6 h-6',
  sm: 'w-8 h-8',
  md: 'w-12 h-12',
  lg: 'w-16 h-16',
  xl: 'w-24 h-24',
};

const textSizes: Record<AvatarSize, string> = {
  xs: 'text-xs',
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-xl',
  xl: 'text-3xl',
};

function getInitials(name: string): string {
  return name
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase() ?? '')
    .join('');
}

export function Avatar({ src, name = '', size = 'md', className }: AvatarProps) {
  const hasImage = !!src;

  return (
    <View
      className={cn(
        'rounded-full items-center justify-center overflow-hidden bg-primary-100 dark:bg-primary-900',
        sizeStyles[size],
        className,
      )}
    >
      {hasImage ? (
        <Image
          source={{ uri: src }}
          className={cn('rounded-full', sizeStyles[size])}
          resizeMode="cover"
        />
      ) : (
        <AppText
          className={cn('text-primary-700 dark:text-primary-300 font-semibold', textSizes[size])}
        >
          {getInitials(name)}
        </AppText>
      )}
    </View>
  );
}
