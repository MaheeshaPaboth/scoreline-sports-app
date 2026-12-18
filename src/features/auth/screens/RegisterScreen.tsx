import React from 'react';
import { Pressable, StyleSheet, Text, TextInput, View, Alert } from 'react-native';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import Feather from 'react-native-vector-icons/Feather';

import { AuthStackParamList } from '../../../navigation/types';
import { useAppDispatch } from '../../../app/store';
import { registerUser } from '../slice/authSlice';
import { useAppTheme } from '../../../shared/hooks/useAppTheme';
import { ThemeColors, spacing, typography } from '../../../theme';

const registerSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  username: z.string().min(3, 'Username must be at least 3 characters'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type RegisterFormValues = z.infer<typeof registerSchema>;
type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export default function RegisterScreen({ navigation }: Props) {
  const { theme: { colors } } = useAppTheme();
  const styles = React.useMemo(() => makeStyles(colors), [colors]);
  const dispatch = useAppDispatch();
  const [error, setError] = React.useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting: loading },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { firstName: '', lastName: '', username: '', password: '' },
  });

  const onSubmit = (data: RegisterFormValues) => {
    setError(null);
    return dispatch(registerUser(data))
      .unwrap()
      .then(() => {
        Alert.alert('Registration Simulated', 'This service does not save new accounts. Use an existing test account to sign in.', [
          { text: 'OK', onPress: () => navigation.navigate('Login') },
        ]);
      })
      .catch(reason => setError(typeof reason === 'string' ? reason : 'Registration failed. Please try again.'));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Account</Text>

      {/* First Name */}
      <Controller
        control={control}
        name="firstName"
        render={({ field: { onChange, value } }) => (
          <View style={styles.inputRow}>
            <Feather name="user" size={18} color={colors.textSecondary} />
            <TextInput
              style={styles.input}
              placeholder="First Name"
              placeholderTextColor={colors.textMuted}
              value={value}
              onChangeText={onChange}
            />
          </View>
        )}
      />
      {errors.firstName && <Text style={styles.errorText}>{errors.firstName.message}</Text>}

      {/* Last Name */}
      <Controller
        control={control}
        name="lastName"
        render={({ field: { onChange, value } }) => (
          <View style={styles.inputRow}>
            <Feather name="user" size={18} color={colors.textSecondary} />
            <TextInput
              style={styles.input}
              placeholder="Last Name"
              placeholderTextColor={colors.textMuted}
              value={value}
              onChangeText={onChange}
            />
          </View>
        )}
      />
      {errors.lastName && <Text style={styles.errorText}>{errors.lastName.message}</Text>}

      {/* Username */}
      <Controller
        control={control}
        name="username"
        render={({ field: { onChange, value } }) => (
          <View style={styles.inputRow}>
            <Feather name="at-sign" size={18} color={colors.textSecondary} />
            <TextInput
              style={styles.input}
              placeholder="Username"
              placeholderTextColor={colors.textMuted}
              autoCapitalize="none"
              value={value}
              onChangeText={onChange}
            />
          </View>
        )}
      />
      {errors.username && <Text style={styles.errorText}>{errors.username.message}</Text>}

      {/* Password */}
      <Controller
        control={control}
        name="password"
        render={({ field: { onChange, value } }) => (
          <View style={styles.inputRow}>
            <Feather name="lock" size={18} color={colors.textSecondary} />
            <TextInput
              style={styles.input}
              placeholder="Password (min 6 chars)"
              placeholderTextColor={colors.textMuted}
              secureTextEntry
              value={value}
              onChangeText={onChange}
            />
          </View>
        )}
      />
      {errors.password && <Text style={styles.errorText}>{errors.password.message}</Text>}

      {error && <Text style={styles.errorText}>{error}</Text>}

      <Pressable
        style={styles.button}
        onPress={handleSubmit(onSubmit)}
        disabled={loading}
      >
        <Text style={styles.buttonText}>{loading ? 'Creating...' : 'Register'}</Text>
      </Pressable>

      <Pressable style={styles.linkButton} onPress={() => navigation.navigate('Login')}>
        <Text style={styles.linkText}>Already have an account? Sign In</Text>
      </Pressable>
    </View>
  );
}

export { RegisterScreen };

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
  button: {
    backgroundColor: colors.primary,
    minHeight: spacing.minTouchTarget,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.lg,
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
