import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import Feather from 'react-native-vector-icons/Feather';

import { HomeStackParamList } from '../../../navigation/types';
import { useAppDispatch, useAppSelector } from '../../../app/store';
import { toggleFavourite } from '../../favourites/slice/favouritesSlice';
import { SportsTeam } from '../../../shared/services/storage';
import { colors, spacing, typography } from '../../../theme';

type Props = NativeStackScreenProps<HomeStackParamList, 'Details'>;

export default function DetailsScreen({ route }: Props) {
  const { itemId } = route.params;
  const dispatch = useAppDispatch();

  const isOffline = useAppSelector((state) => state.sports.isOffline);
  const cachedItems = useAppSelector((state) => state.sports.items);
  const favourites = useAppSelector((state) => state.favourites.items);

  const [team, setTeam] = useState<SportsTeam | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const isFavourite = favourites.some((fav) => fav.idTeam === itemId);

  const loadDetails = async () => {
    setLoading(true);
    setError(null);

    // Offline fallback using locally stored items or favourites
    if (isOffline) {
      const localMatch =
        favourites.find((f) => f.idTeam === itemId) ??
        cachedItems.find((c) => c.idTeam === itemId) ??
        null;
      setTeam(localMatch);
      if (!localMatch) {
        setError('Item details unavailable offline.');
      }
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(
        `https://www.thesportsdb.com/api/v1/json/3/lookupteam.php?id=${itemId}`
      );
      const data = await res.json();
      if (data.teams && data.teams.length > 0) {
        setTeam(data.teams[0]);
      } else {
        setError('Team not found.');
      }
    } catch {
      setError('Failed to load team details.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDetails();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [itemId, isOffline]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (error || !team) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>{error ?? 'No details available'}</Text>
        <Pressable style={styles.retryBtn} onPress={loadDetails}>
          <Text style={styles.retryText}>Retry</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: team.strBadge }} style={styles.badge} resizeMode="contain" />

      <View style={styles.headerRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>{team.strTeam}</Text>
          <Text style={styles.subtitle}>
            {team.strLeague} • {team.strStadium}
          </Text>
        </View>

        <Pressable
          style={styles.favButton}
          onPress={() => dispatch(toggleFavourite(team))}
          accessibilityLabel="Toggle Favourite"
        >
          <Feather
            name="heart"
            size={24}
            color={isFavourite ? colors.error : colors.textSecondary}
          />
        </Pressable>
      </View>

      <Text style={styles.description}>
        {team.strDescriptionEN || 'No description available for this team.'}
      </Text>
    </ScrollView>
  );
}

export { DetailsScreen };

const styles = StyleSheet.create({
  container: { padding: spacing.lg, backgroundColor: colors.background, flexGrow: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: spacing.lg },
  badge: { width: 140, height: 140, alignSelf: 'center', marginBottom: spacing.lg },
  headerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.md },
  title: { ...typography.heading, color: colors.textPrimary },
  subtitle: { ...typography.caption, color: colors.textSecondary, marginTop: spacing.xs },
  favButton: {
    minWidth: spacing.minTouchTarget,
    minHeight: spacing.minTouchTarget,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: colors.border,
  },
  description: { ...typography.body, color: colors.textPrimary, lineHeight: 22 },
  errorText: { ...typography.body, color: colors.error, marginBottom: spacing.md },
  retryBtn: {
    backgroundColor: colors.primary,
    minHeight: spacing.minTouchTarget,
    paddingHorizontal: spacing.lg,
    justifyContent: 'center',
    borderRadius: 8,
  },
  retryText: { ...typography.subheading, color: '#FFF' },
});
