import { ScrollView, View, type ViewProps, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { cn } from '@/lib/utils';

interface ScreenWrapperProps extends ViewProps {
  scrollable?: boolean;
  keyboardAvoiding?: boolean;
  edges?: ('top' | 'bottom' | 'left' | 'right')[];
  contentClassName?: string;
}

export function ScreenWrapper({
  scrollable = false,
  keyboardAvoiding = false,
  edges = ['top', 'bottom'],
  className,
  contentClassName,
  children,
  ...props
}: ScreenWrapperProps) {
  const inner = scrollable ? (
    <ScrollView
      className="flex-1"
      contentContainerClassName={cn('flex-grow', contentClassName)}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      {children}
    </ScrollView>
  ) : (
    <View className={cn('flex-1', contentClassName)} {...props}>
      {children}
    </View>
  );

  const wrapped = keyboardAvoiding ? (
    <KeyboardAvoidingView
      className="flex-1"
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {inner}
    </KeyboardAvoidingView>
  ) : (
    inner
  );

  return (
    <SafeAreaView
      edges={edges}
      className={cn('flex-1 bg-white dark:bg-slate-900', className)}
    >
      {wrapped}
    </SafeAreaView>
  );
}
