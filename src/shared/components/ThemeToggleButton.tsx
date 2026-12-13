import React from 'react';
import { Pressable } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import { useAppTheme } from '../hooks/useAppTheme';
import { spacing } from '../../theme';

export const ThemeToggleButton = () => {
  const { isDark, theme, toggleTheme } = useAppTheme();
  return (
    <Pressable
      onPress={toggleTheme}
      accessibilityLabel="Toggle Dark Mode"
      style={{
        minWidth: spacing.minTouchTarget,
        minHeight: spacing.minTouchTarget,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Feather
        name={isDark ? 'sun' : 'moon'}
        size={20}
        color={theme.colors.textPrimary}
      />
    </Pressable>
  );
};

export default ThemeToggleButton;

