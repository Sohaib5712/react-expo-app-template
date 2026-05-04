import { View, FlatList } from 'react-native';
import { ScreenWrapper } from '@/components/common/ScreenWrapper';
import { Heading, AppText, Card, Badge, Input } from '@/components/ui';

const ITEMS = Array.from({ length: 12 }, (_, i) => ({
  id: String(i + 1),
  title: `Item ${i + 1}`,
  description: 'Short description of this item goes here.',
  tag: i % 3 === 0 ? 'New' : i % 3 === 1 ? 'Popular' : 'Featured',
  variant: (i % 3 === 0 ? 'primary' : i % 3 === 1 ? 'success' : 'warning') as
    | 'primary'
    | 'success'
    | 'warning',
}));

export default function ExploreScreen() {
  return (
    <ScreenWrapper contentClassName="gap-0">
      <View className="px-6 pt-6 pb-4 gap-4">
        <Heading level="h3">Explore</Heading>
        <Input
          placeholder="Search..."
          containerClassName="mb-0"
        />
      </View>

      <FlatList
        data={ITEMS}
        keyExtractor={(item) => item.id}
        contentContainerClassName="px-6 pb-6 gap-3"
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <Card variant="default" className="flex-row items-start gap-3 px-4 py-3.5">
            <View className="w-10 h-10 rounded-xl bg-primary-100 dark:bg-primary-900/40 items-center justify-center">
              <AppText className="text-primary-600 dark:text-primary-400 font-bold">
                {item.id}
              </AppText>
            </View>
            <View className="flex-1 gap-1">
              <View className="flex-row items-center justify-between">
                <AppText weight="semibold">{item.title}</AppText>
                <Badge label={item.tag} variant={item.variant} />
              </View>
              <AppText size="sm" variant="muted">
                {item.description}
              </AppText>
            </View>
          </Card>
        )}
      />
    </ScreenWrapper>
  );
}
