import React, { useEffect } from 'react';
import { View, FlatList, StyleSheet, RefreshControl } from 'react-native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { MainTabParamList } from '../../../navigation/types';
import { useAppDispatch, useAppSelector } from '../../../app/store';
import { hydrateFavourites, toggleFavourite } from '../slice/favouritesSlice';
import { TeamCard } from '../../sports/components/TeamCard';
import { EmptyView } from '../../../shared/components/EmptyView';
import { useAppTheme } from '../../../shared/hooks/useAppTheme';
import { spacing } from '../../../theme/spacing';

type FavouritesScreenNavigationProp = BottomTabNavigationProp<MainTabParamList, 'FavouritesTab'>;

interface Props {
  navigation: FavouritesScreenNavigationProp;
}

export const FavouritesScreen: React.FC<Props> = ({ navigation }) => {
  const { theme } = useAppTheme();
  const dispatch = useAppDispatch();
  const { items } = useAppSelector((state) => state.favourites);

  useEffect(() => {
    dispatch(hydrateFavourites());
  }, [dispatch]);

  const handleRefresh = () => {
    dispatch(hydrateFavourites());
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>

      <FlatList
        data={items}
        keyExtractor={(item) => item.idTeam}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => (
          <TeamCard
            item={item}
            isFavourite={true}
            onPress={() => {
              // Navigate to details passing itemId only
              navigation.navigate('HomeTab', { screen: 'Details', params: { itemId: item.idTeam }, initial: false });
            }}
            onToggleFavourite={() => dispatch(toggleFavourite(item))}
            testID={`fav-team-card-${item.idTeam}`}
          />
        )}
        refreshControl={
          <RefreshControl
            refreshing={false}
            onRefresh={handleRefresh}
            tintColor={theme.colors.primary}
            colors={[theme.colors.primary]}
          />
        }
        ListEmptyComponent={
          <EmptyView
            title="No Favourites Yet"
            message="Tap the heart icon on any team card to save it here. Saved favourites are accessible even when completely offline!"
            iconName="heart"
          />
        }
      />
    </View>
  );
};

export default FavouritesScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContainer: {
    padding: spacing.md,
    flexGrow: 1,
  },
});
