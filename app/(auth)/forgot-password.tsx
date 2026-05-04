import { View } from 'react-native';
import { Link } from 'expo-router';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ScreenWrapper } from '@/components/common/ScreenWrapper';
import { FormField } from '@/components/common/FormField';
import { Button, Heading, AppText, Card } from '@/components/ui';
import { useForgotPassword } from '@/hooks/useAuth';
import { forgotPasswordSchema, type ForgotPasswordInput } from '@/lib/validation';

export default function ForgotPasswordScreen() {
  const { mutate: sendReset, isPending, isSuccess, error } = useForgotPassword();

  const { control, handleSubmit } = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  });

  const onSubmit = (data: ForgotPasswordInput) => sendReset(data);

  if (isSuccess) {
    return (
      <ScreenWrapper contentClassName="px-6 justify-center">
        <Card className="items-center gap-4 p-8">
          <Heading level="h3">Check your inbox</Heading>
          <AppText variant="muted" className="text-center">
            We&apos;ve sent a password reset link to your email address.
          </AppText>
          <Link href="/(auth)/login" asChild>
            <Button label="Back to Sign In" variant="outline" fullWidth />
          </Link>
        </Card>
      </ScreenWrapper>
    );
  }

  return (
    <ScreenWrapper keyboardAvoiding contentClassName="px-6 py-10 justify-center">
      <Link href="/(auth)/login" asChild>
        <AppText variant="primary" size="sm" weight="medium" className="mb-8">
          ← Back to login
        </AppText>
      </Link>

      <View className="gap-2 mb-10">
        <Heading level="h1">Forgot password?</Heading>
        <AppText variant="muted">
          No worries — enter your email and we&apos;ll send a reset link.
        </AppText>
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

        {error && (
          <AppText variant="danger" size="sm">
            {(error as Error).message ?? 'Something went wrong. Please try again.'}
          </AppText>
        )}

        <Button
          label="Send Reset Link"
          onPress={handleSubmit(onSubmit)}
          loading={isPending}
          fullWidth
          className="mt-2"
        />
      </View>
    </ScreenWrapper>
  );
}
