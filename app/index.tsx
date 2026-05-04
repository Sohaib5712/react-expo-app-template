import { Redirect } from 'expo-router';
import { useAuthStore } from '@/store/authStore';
import { Loader } from '@/components/ui/Loader';

export default function Index() {
  const { isAuthenticated, isHydrated } = useAuthStore();

  if (!isHydrated) {
    return <Loader fullScreen label="Loading..." />;
  }

  return <Redirect href={isAuthenticated ? '/(app)/(tabs)/' : '/(auth)/login'} />;
}
