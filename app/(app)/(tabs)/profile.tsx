import { View } from 'react-native';
import { ScreenWrapper } from '@/components/common/ScreenWrapper';
import { Heading, AppText, Card, Avatar, Button, Divider } from '@/components/ui';
import { useAuthStore } from '@/store/authStore';
import { useLogout } from '@/hooks/useAuth';
import { useTheme } from '@/hooks/useTheme';

const MENU_ITEMS = [
  { label: 'Edit Profile', icon: '✎' },
  { label: 'Notifications', icon: '🔔' },
  { label: 'Privacy & Security', icon: '🔒' },
  { label: 'Help & Support', icon: '❓' },
  { label: 'About', icon: 'ℹ' },
];

export default function ProfileScreen() {
  const user = useAuthStore((s) => s.user);
  const logout = useLogout();
  const { isDark, toggleColorScheme } = useTheme();

  return (
    <ScreenWrapper scrollable contentClassName="px-6 py-6 gap-6">
      <Heading level="h3">Profile</Heading>

      <Card className="items-center gap-3 py-8">
        <Avatar src={user?.avatar} name={user?.name ?? 'U'} size="xl" />
        <View className="items-center gap-0.5">
          <Heading level="h4">{user?.name ?? 'Your Name'}</Heading>
          <AppText size="sm" variant="muted">
            {user?.email ?? 'email@example.com'}
          </AppText>
        </View>
        <Button label="Edit Profile" variant="outline" size="sm" />
      </Card>

      <Card variant="outlined" padding="none">
        {MENU_ITEMS.map((item, index) => (
          <View key={item.label}>
            <View className="flex-row items-center gap-3 px-4 py-4">
              <View className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 items-center justify-center">
                <AppText>{item.icon}</AppText>
              </View>
              <AppText weight="medium" className="flex-1">
                {item.label}
              </AppText>
              <AppText variant="muted">›</AppText>
            </View>
            {index < MENU_ITEMS.length - 1 && <Divider className="mx-4" />}
          </View>
        ))}
      </Card>

      <Card variant="flat" className="flex-row items-center justify-between px-4 py-4">
        <AppText weight="medium">Dark mode</AppText>
        <Button
          label={isDark ? 'ON' : 'OFF'}
          variant={isDark ? 'primary' : 'secondary'}
          size="sm"
          onPress={toggleColorScheme}
        />
      </Card>

      <Button
        label="Sign Out"
        variant="danger"
        fullWidth
        onPress={logout}
      />
    </ScreenWrapper>
  );
}
