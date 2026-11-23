import React, { useEffect } from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Feather from 'react-native-vector-icons/Feather';

import { AuthStackParamList, HomeStackParamList, MainTabParamList } from './types';
import { useAppDispatch, useAppSelector } from '../app/store';
import { restoreSession, logoutUser } from '../features/auth/slice/authSlice';
import { hydrateCachedTeams } from '../features/sports/slice/sportsSlice';
import { hydrateFavourites } from '../features/favourites/slice/favouritesSlice';
import { hydrateTheme } from '../features/theme/themeSlice';
import { useNetworkStatus } from '../shared/hooks/useNetworkStatus';
import { ThemeToggleButton } from '../shared/components/ThemeToggleButton';
import { colors, spacing } from '../theme';

import LoginScreen from '../features/auth/screens/LoginScreen';
import RegisterScreen from '../features/auth/screens/RegisterScreen';
import HomeScreen from '../features/sports/screens/HomeScreen';
import DetailsScreen from '../features/sports/screens/DetailsScreen';
import FavouritesScreen from '../features/favourites/screens/FavouritesScreen';

const AuthStack = createNativeStackNavigator<AuthStackParamList>();
const HomeStack = createNativeStackNavigator<HomeStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

const renderHomeTabIcon = ({ color, size }: { color: string; size: number }) => (
  <Feather name="home" size={size} color={color} />
);

const renderFavTabIcon = ({ color, size }: { color: string; size: number }) => (
  <Feather name="heart" size={size} color={color} />
);

const HeaderRightActions: React.FC = () => {
  const dispatch = useAppDispatch();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      <ThemeToggleButton />
      <Pressable
        onPress={() => dispatch(logoutUser())}
        hitSlop={8}
        style={{
          minWidth: spacing.minTouchTarget,
          minHeight: spacing.minTouchTarget,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Feather name="log-out" size={20} color={colors.textPrimary} />
      </Pressable>
    </View>
  );
};

const HomeStackNavigator = () => {
  const user = useAppSelector((state) => state.auth.user);

  return (
    <HomeStack.Navigator>
      <HomeStack.Screen
        name="HomeFeed"
        component={HomeScreen}
        options={{
          title: `Hi, ${user?.firstName ?? 'Fan'}`,
          headerRight: HeaderRightActions,
        }}
      />
      <HomeStack.Screen
        name="Details"
        component={DetailsScreen}
        options={{ title: 'Details' }}
      />
    </HomeStack.Navigator>
  );
};

const MainNavigator = () => {
  useNetworkStatus();
  const isOffline = useAppSelector((state) => state.sports.isOffline);

  return (
    <View style={{ flex: 1 }}>
      {isOffline && (
        <View style={{ backgroundColor: colors.offlineBanner, padding: spacing.sm }}>
          <Text style={{ color: '#FFF', textAlign: 'center', fontWeight: '600' }}>
            You are offline. Showing saved data.
          </Text>
        </View>
      )}
      <Tab.Navigator
        screenOptions={{
          tabBarStyle: {
            minHeight: spacing.minTouchTarget + 8,
            paddingBottom: spacing.xs,
          },
        }}
      >
        <Tab.Screen
          name="HomeTab"
          component={HomeStackNavigator}
          options={{
            title: 'Home',
            headerShown: false,
            tabBarIcon: renderHomeTabIcon,
          }}
        />
        <Tab.Screen
          name="FavouritesTab"
          component={FavouritesScreen}
          options={{
            title: 'Favourites',
            headerShown: true,
            tabBarIcon: renderFavTabIcon,
          }}
        />
      </Tab.Navigator>
    </View>
  );
};

export const RootNavigator = () => {
  const dispatch = useAppDispatch();
  const { user, isRestoring } = useAppSelector((state) => state.auth);

  useEffect(() => {
    dispatch(restoreSession());
    dispatch(hydrateCachedTeams());
    dispatch(hydrateFavourites());
    dispatch(hydrateTheme());
  }, [dispatch]);

  if (isRestoring) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {user ? (
        <MainNavigator />
      ) : (
        <AuthStack.Navigator screenOptions={{ headerShown: false }}>
          <AuthStack.Screen name="Login" component={LoginScreen} />
          <AuthStack.Screen name="Register" component={RegisterScreen} />
        </AuthStack.Navigator>
      )}
    </NavigationContainer>
  );
};

export default RootNavigator;
