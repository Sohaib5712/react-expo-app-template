import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { authService } from '@/services/authService';
import { useAuthStore } from '@/store/authStore';
import type { LoginInput, RegisterInput, ForgotPasswordInput } from '@/lib/validation';

export function useLogin() {
  const { setAuth } = useAuthStore();
  const router = useRouter();

  return useMutation({
    mutationFn: (data: LoginInput) => authService.login(data),
    onSuccess: ({ data }) => {
      setAuth(data.data.user, data.data.tokens);
      router.replace('/(app)/(tabs)/');
    },
  });
}

export function useRegister() {
  const { setAuth } = useAuthStore();
  const router = useRouter();

  return useMutation({
    mutationFn: (data: Omit<RegisterInput, 'confirmPassword'>) => authService.register(data),
    onSuccess: ({ data }) => {
      setAuth(data.data.user, data.data.tokens);
      router.replace('/(app)/(tabs)/');
    },
  });
}

export function useForgotPassword() {
  return useMutation({
    mutationFn: (data: ForgotPasswordInput) => authService.forgotPassword(data),
  });
}

export function useLogout() {
  const { clearAuth } = useAuthStore();
  const router = useRouter();

  return () => {
    clearAuth();
    router.replace('/(auth)/login');
  };
}
