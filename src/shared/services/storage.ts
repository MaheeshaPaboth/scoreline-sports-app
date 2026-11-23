import AsyncStorage from '@react-native-async-storage/async-storage';

export interface SportsTeam {
  idTeam: string;
  strTeam: string;
  strLeague: string;
  strStadium: string;
  strCountry: string;
  strBadge: string;
  strDescriptionEN: string;
}

const KEYS = {
  CACHED_TEAMS: '@scoreline_cached_teams',
  FAVOURITES: '@scoreline_favourites',
};

export const saveCachedTeams = async (teams: SportsTeam[]): Promise<void> => {
  await AsyncStorage.setItem(KEYS.CACHED_TEAMS, JSON.stringify(teams));
};

export const getCachedTeams = async (): Promise<SportsTeam[]> => {
  const raw = await AsyncStorage.getItem(KEYS.CACHED_TEAMS);
  return raw ? (JSON.parse(raw) as SportsTeam[]) : [];
};

export const saveFavourites = async (teams: SportsTeam[]): Promise<void> => {
  await AsyncStorage.setItem(KEYS.FAVOURITES, JSON.stringify(teams));
};

export const getFavourites = async (): Promise<SportsTeam[]> => {
  const raw = await AsyncStorage.getItem(KEYS.FAVOURITES);
  return raw ? (JSON.parse(raw) as SportsTeam[]) : [];
};
