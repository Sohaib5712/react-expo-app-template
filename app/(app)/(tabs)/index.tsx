import { View } from 'react-native';
import { ScreenWrapper } from '@/components/common/ScreenWrapper';
import { Heading, AppText, Card, Badge, Avatar, Button } from '@/components/ui';
import { useAuthStore } from '@/store/authStore';

export default function HomeScreen() {
  const user = useAuthStore((s) => s.user);

  return (
    <ScreenWrapper scrollable contentClassName="px-6 py-6 gap-6">
      <View className="flex-row items-center justify-between">
        <View className="gap-0.5">
          <AppText size="sm" variant="muted">
            Good morning 👋
          </AppText>
          <Heading level="h3">{user?.name ?? 'Welcome'}</Heading>
        </View>
        <Avatar src={user?.avatar} name={user?.name ?? 'U'} size="md" />
      </View>

      {/* Stats row */}
      <View className="flex-row gap-3">
        {[
          { label: 'Projects', value: '12' },
          { label: 'Tasks', value: '48' },
          { label: 'Done', value: '36' },
        ].map((item) => (
          <Card key={item.label} className="flex-1 items-center py-4 gap-1">
            <Heading level="h2">{item.value}</Heading>
            <AppText size="xs" variant="muted">
              {item.label}
            </AppText>
          </Card>
        ))}
      </View>

      {/* Recent activity */}
      <View className="gap-3">
        <View className="flex-row items-center justify-between">
          <Heading level="h4">Recent activity</Heading>
          <Badge label="New" variant="primary" />
        </View>

        {[
          { title: 'Design review', time: '2h ago', status: 'success' },
          { title: 'API integration', time: '5h ago', status: 'warning' },
          { title: 'User testing', time: '1d ago', status: 'default' },
        ].map((item) => (
          <Card key={item.title} variant="outlined" className="flex-row items-center gap-3 px-4 py-3.5">
            <View className="flex-1">
              <AppText weight="medium">{item.title}</AppText>
              <AppText size="xs" variant="muted">
                {item.time}
              </AppText>
            </View>
            <Badge label={item.status} variant={item.status as 'success' | 'warning' | 'default'} />
          </Card>
        ))}
      </View>

      <Button label="View all activity" variant="outline" fullWidth />
    </ScreenWrapper>
  );
}
