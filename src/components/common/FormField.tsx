import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form';
import { Input } from '@/components/ui/Input';
import type { TextInputProps } from 'react-native';

interface FormFieldProps<T extends FieldValues> extends Omit<TextInputProps, 'value' | 'onChangeText'> {
  name: Path<T>;
  control: Control<T>;
  label?: string;
  hint?: string;
  isPassword?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export function FormField<T extends FieldValues>({
  name,
  control,
  label,
  hint,
  isPassword,
  leftIcon,
  rightIcon,
  ...inputProps
}: FormFieldProps<T>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
        <Input
          label={label}
          hint={hint}
          error={error?.message}
          value={value}
          onChangeText={onChange}
          onBlur={onBlur}
          isPassword={isPassword}
          leftIcon={leftIcon}
          rightIcon={rightIcon}
          {...inputProps}
        />
      )}
    />
  );
}
