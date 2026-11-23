export interface ThemeColors {
  primary: string;
  background: string;
  surface: string;
  textPrimary: string;
  textSecondary: string;
  error: string;
  offlineBanner: string;
  border: string;
  card?: string;
  textMuted?: string;
  inputBackground?: string;
  errorBackground?: string;
  favouriteActive?: string;
  favouriteInactive?: string;
}

export const lightColors: ThemeColors = {
  primary: '#1E88E5',
  background: '#F8FAFC',
  surface: '#FFFFFF',
  textPrimary: '#0F172A',
  textSecondary: '#64748B',
  error: '#DC2626',
  offlineBanner: '#F59E0B',
  border: '#E2E8F0',
  card: '#FFFFFF',
  textMuted: '#94A3B8',
  inputBackground: '#F1F5F9',
  errorBackground: '#FEE2E2',
  favouriteActive: '#EF4444',
  favouriteInactive: '#94A3B8',
};

export const darkColors: ThemeColors = {
  primary: '#60A5FA',
  background: '#0F172A',
  surface: '#1E293B',
  textPrimary: '#F8FAFC',
  textSecondary: '#94A3B8',
  error: '#F87171',
  offlineBanner: '#D97706',
  border: '#334155',
  card: '#1E293B',
  textMuted: '#64748B',
  inputBackground: '#1E293B',
  errorBackground: '#450A0A',
  favouriteActive: '#F87171',
  favouriteInactive: '#64748B',
};

export const colors = lightColors;
