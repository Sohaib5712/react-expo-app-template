import { useState } from 'react';
import {
  TextInput,
  View,
  TouchableOpacity,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';
import { cn } from '@/lib/utils';
import { AppText } from './Text';
import { useColorScheme } from 'nativewind';
import { colors } from '@/theme/colors';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerClassName?: string;
  inputClassName?: string;
  isPassword?: boolean;
}

export function Input({
  label,
  error,
  hint,
  leftIcon,
  rightIcon,
  containerClassName,
  inputClassName,
  isPassword = false,
  secureTextEntry,
  ...props
}: InputProps) {
  const [showPassword, setShowPassword] = useState(false);
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';
  const hasError = !!error;

  const secure = isPassword ? !showPassword : secureTextEntry;

  return (
    <View className={cn('gap-1.5', containerClassName)}>
      {label && (
        <AppText size="sm" weight="medium" className="text-slate-700 dark:text-slate-300">
          {label}
        </AppText>
      )}

      <View
        className={cn(
          'flex-row items-center rounded-xl border bg-white dark:bg-slate-800 px-3.5 py-3',
          hasError
            ? 'border-red-500 dark:border-red-400'
            : 'border-slate-200 dark:border-slate-700',
        )}
      >
        {leftIcon && <View className="mr-2.5">{leftIcon}</View>}

        <TextInput
          className={cn(
            'flex-1 text-base text-slate-900 dark:text-slate-50 p-0',
            inputClassName,
          )}
          placeholderTextColor={isDark ? colors.slate[500] : colors.slate[400]}
          secureTextEntry={secure}
          autoCapitalize="none"
          autoCorrect={false}
          {...props}
        />

        {isPassword ? (
          <TouchableOpacity
            onPress={() => setShowPassword((v) => !v)}
            className="ml-2.5"
            hitSlop={8}
          >
            <AppText size="sm" variant="muted">
              {showPassword ? 'Hide' : 'Show'}
            </AppText>
          </TouchableOpacity>
        ) : (
          rightIcon && <View className="ml-2.5">{rightIcon}</View>
        )}
      </View>

      {hasError && (
        <AppText size="xs" variant="danger">
          {error}
        </AppText>
      )}

      {hint && !hasError && (
        <AppText size="xs" variant="muted">
          {hint}
        </AppText>
      )}
    </View>
  );
}
