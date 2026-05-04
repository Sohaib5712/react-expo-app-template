import { View } from 'react-native';
import { Link } from 'expo-router';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ScreenWrapper } from '@/components/common/ScreenWrapper';
import { FormField } from '@/components/common/FormField';
import { Button, Heading, AppText, Divider } from '@/components/ui';
import { useLogin } from '@/hooks/useAuth';
import { loginSchema, type LoginInput } from '@/lib/validation';

export default function LoginScreen() {
  const { mutate: login, isPending, error } = useLogin();

  const { control, handleSubmit } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = (data: LoginInput) => login(data);

  return (
    <ScreenWrapper scrollable keyboardAvoiding contentClassName="px-6 py-10 justify-center">
      <View className="gap-2 mb-10">
        <Heading level="h1">Welcome back</Heading>
        <AppText variant="muted">Sign in to your account to continue.</AppText>
      </View>

      <View className="gap-4">
        <FormField
          name="email"
          control={control}
          label="Email"
          placeholder="you@example.com"
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <FormField
          name="password"
          control={control}
          label="Password"
          placeholder="••••••••"
          isPassword
        />

        {error && (
          <AppText variant="danger" size="sm">
            {(error as Error).message ?? 'Invalid credentials. Please try again.'}
          </AppText>
        )}

        <Link href="/(auth)/forgot-password" asChild>
          <AppText size="sm" variant="primary" weight="medium" className="self-end">
            Forgot password?
          </AppText>
        </Link>

        <Button
          label="Sign In"
          onPress={handleSubmit(onSubmit)}
          loading={isPending}
          fullWidth
          className="mt-2"
        />
      </View>

      <Divider label="or" className="my-8" />

      <View className="flex-row justify-center gap-1">
        <AppText variant="muted">Don&apos;t have an account?</AppText>
        <Link href="/(auth)/register" asChild>
          <AppText variant="primary" weight="semibold">
            Sign up
          </AppText>
        </Link>
      </View>
    </ScreenWrapper>
  );
}
