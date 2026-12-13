import React from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import Feather from 'react-native-vector-icons/Feather';

import { AuthStackParamList } from '../../../navigation/types';
import { useAppDispatch, useAppSelector } from '../../../app/store';
import { loginUser } from '../slice/authSlice';
import { useAppTheme } from '../../../shared/hooks/useAppTheme';
import { ThemeColors, spacing, typography } from '../../../theme';

const loginSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginFormValues = z.infer<typeof loginSchema>;
type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export default function LoginScreen({ navigation }: Props) {
  const { theme: { colors } } = useAppTheme();
  const styles = React.useMemo(() => makeStyles(colors), [colors]);
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector((state) => state.auth);

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: '', password: '' },
  });

  const onSubmit = (data: LoginFormValues) => {
    dispatch(loginUser(data));
  };

  const fillDemo = () => {
    setValue('username', 'emilys');
    setValue('password', 'emilyspass');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Scoreline</Text>

      <Controller
        control={control}
        name="username"
        render={({ field: { onChange, value } }) => (
          <View style={styles.inputRow}>
            <Feather name="user" size={18} color={colors.textSecondary} />
            <TextInput
              style={styles.input}
              placeholder="Username (e.g. emilys)"
              placeholderTextColor={colors.textMuted}
              autoCapitalize="none"
              value={value}
              onChangeText={onChange}
              testID="username-input"
            />
          </View>
        )}
      />
      {errors.username && <Text style={styles.errorText}>{errors.username.message}</Text>}

      <Controller
        control={control}
        name="password"
        render={({ field: { onChange, value } }) => (
          <View style={styles.inputRow}>
            <Feather name="lock" size={18} color={colors.textSecondary} />
            <TextInput
              style={styles.input}
              placeholder="Password (e.g. emilyspass)"
              placeholderTextColor={colors.textMuted}
              secureTextEntry
              value={value}
              onChangeText={onChange}
              testID="password-input"
            />
          </View>
        )}
      />
      {errors.password && <Text style={styles.errorText}>{errors.password.message}</Text>}

      {error && <Text style={styles.errorText}>{error}</Text>}

      <Pressable onPress={fillDemo} style={styles.quickFill}>
        <Text style={styles.quickFillText}>Quick-fill Demo Credentials (emilys / emilyspass)</Text>
      </Pressable>

      <Pressable
        style={styles.button}
        onPress={handleSubmit(onSubmit)}
        disabled={loading}
        testID="login-submit-button"
      >
        <Text style={styles.buttonText}>{loading ? 'Signing in...' : 'Sign In'}</Text>
      </Pressable>

      <Pressable style={styles.linkButton} onPress={() => navigation.navigate('Register')}>
        <Text style={styles.linkText}>Don't have an account? Register</Text>
      </Pressable>
    </View>
  );
}

export { LoginScreen };

const makeStyles = (colors: ThemeColors) => StyleSheet.create({
  container: { flex: 1, padding: spacing.lg, justifyContent: 'center', backgroundColor: colors.background },
  title: { ...typography.heading, color: colors.textPrimary, marginBottom: spacing.lg, textAlign: 'center' },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: spacing.md,
    minHeight: spacing.minTouchTarget,
    marginTop: spacing.sm,
  },
  input: { flex: 1, marginLeft: spacing.sm, ...typography.body, color: colors.textPrimary },
  errorText: { ...typography.caption, color: colors.error, marginTop: spacing.xs },
  quickFill: { minHeight: spacing.minTouchTarget, justifyContent: 'center', marginTop: spacing.sm, paddingVertical: spacing.xs, alignItems: 'center' },
  quickFillText: { ...typography.captionBold, color: colors.primary, textDecorationLine: 'underline' },
  button: {
    backgroundColor: colors.primary,
    minHeight: spacing.minTouchTarget,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.md,
  },
  buttonText: { ...typography.subheading, color: '#FFF' },
  linkButton: {
    minHeight: spacing.minTouchTarget,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  linkText: { ...typography.body, color: colors.primary },
});
