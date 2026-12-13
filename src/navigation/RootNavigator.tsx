import React, { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { DarkTheme, DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { useAppDispatch, useAppSelector } from '../app/store';
import { restoreSession } from '../features/auth/slice/authSlice';
import { hydrateCachedTeams } from '../features/sports/slice/sportsSlice';
import { hydrateFavourites } from '../features/favourites/slice/favouritesSlice';
import { useNetworkStatus } from '../shared/hooks/useNetworkStatus';
import { useAppTheme } from '../shared/hooks/useAppTheme';
import { OfflineBanner } from '../shared/components/OfflineBanner';
import { AuthNavigator } from './AuthNavigator';
import { MainNavigator } from './MainNavigator';

export const RootNavigator = () => {
  const dispatch = useAppDispatch();
  const { user, isRestoring } = useAppSelector(state => state.auth);
  const isOffline = useAppSelector(state => state.sports.isOffline);
  const { theme, isDark } = useAppTheme();
  useNetworkStatus();

  useEffect(() => {
    dispatch(restoreSession());
    dispatch(hydrateCachedTeams());
    dispatch(hydrateFavourites());
  }, [dispatch]);

  if (isRestoring) {
    return <ActivityIndicator style={{ flex: 1 }} color={theme.colors.primary} />;
  }

  return (
    <NavigationContainer theme={isDark ? DarkTheme : DefaultTheme}>
      {user ? (
        <View style={{ flex: 1 }}>
          <OfflineBanner visible={isOffline} />
          <MainNavigator />
        </View>
      ) : <AuthNavigator />}
    </NavigationContainer>
  );
};

export default RootNavigator;
