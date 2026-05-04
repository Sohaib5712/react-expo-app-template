import { useColorScheme } from 'nativewind';
import { colors } from '@/theme/colors';

export function useTheme() {
  const { colorScheme, setColorScheme, toggleColorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';

  return {
    colorScheme,
    isDark,
    setColorScheme,
    toggleColorScheme,
    colors: {
      background: isDark ? colors.slate[900] : colors.white,
      surface: isDark ? colors.slate[800] : colors.slate[50],
      text: isDark ? colors.slate[50] : colors.slate[900],
      textMuted: isDark ? colors.slate[400] : colors.slate[500],
      border: isDark ? colors.slate[700] : colors.slate[200],
      primary: colors.primary[500],
    },
  };
}
