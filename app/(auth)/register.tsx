import { View } from 'react-native';
import { Link } from 'expo-router';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ScreenWrapper } from '@/components/common/ScreenWrapper';
import { FormField } from '@/components/common/FormField';
import { Button, Heading, AppText } from '@/components/ui';
import { useRegister } from '@/hooks/useAuth';
import { registerSchema, type RegisterInput } from '@/lib/validation';

export default function RegisterScreen() {
  const { mutate: register, isPending, error } = useRegister();

  const { control, handleSubmit } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: '', email: '', password: '', confirmPassword: '' },
  });

  const onSubmit = ({ confirmPassword: _cp, ...data }: RegisterInput) => register(data);

  return (
    <ScreenWrapper scrollable keyboardAvoiding contentClassName="px-6 py-10 justify-center">
      <View className="gap-2 mb-10">
        <Heading level="h1">Create account</Heading>
        <AppText variant="muted">Join us today — it&apos;s free.</AppText>
      </View>

      <View className="gap-4">
        <FormField
          name="name"
          control={control}
          label="Full name"
          placeholder="Jane Doe"
          autoCapitalize="words"
        />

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
          hint="Min 8 chars, one uppercase, one number."
        />

        <FormField
          name="confirmPassword"
          control={control}
          label="Confirm password"
          placeholder="••••••••"
          isPassword
        />

        {error && (
          <AppText variant="danger" size="sm">
            {(error as Error).message ?? 'Registration failed. Please try again.'}
          </AppText>
        )}

        <Button
          label="Create Account"
          onPress={handleSubmit(onSubmit)}
          loading={isPending}
          fullWidth
          className="mt-2"
        />
      </View>

      <View className="flex-row justify-center gap-1 mt-8">
        <AppText variant="muted">Already have an account?</AppText>
        <Link href="/(auth)/login" asChild>
          <AppText variant="primary" weight="semibold">
            Sign in
          </AppText>
        </Link>
      </View>
    </ScreenWrapper>
  );
}
