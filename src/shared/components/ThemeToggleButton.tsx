import React from 'react';
import { Pressable } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import { useAppDispatch, useAppSelector } from '../../app/store';
import { toggleTheme } from '../../features/theme/themeSlice';
import { darkColors, lightColors } from '../../theme/colors';
import { spacing } from '../../theme';

export const ThemeToggleButton = () => {
  const dispatch = useAppDispatch();
  const isDark = useAppSelector((state) => state.theme.isDark);
  const activeColors = isDark ? darkColors : lightColors;

  return (
    <Pressable
      onPress={() => dispatch(toggleTheme())}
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
        color={activeColors.textPrimary}
      />
    </Pressable>
  );
};

export default ThemeToggleButton;
