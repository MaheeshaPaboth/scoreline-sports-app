import { NavigatorScreenParams } from '@react-navigation/native';

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type HomeStackParamList = {
  HomeFeed: undefined;
  Details: { itemId: string }; // Passes ID only, never full object per requirement
};

export type MainTabParamList = {
  HomeTab: undefined | NavigatorScreenParams<HomeStackParamList>;
  FavouritesTab: undefined;
};

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<MainTabParamList>;
};
