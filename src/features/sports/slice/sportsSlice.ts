import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { SportsTeam, getCachedTeams, saveCachedTeams } from '../../../shared/services/storage';
import { RootState } from '../../../app/store';

export interface SportsState {
  items: SportsTeam[];
  loading: boolean;
  error: string | null;
  isOffline: boolean;
}

const initialState: SportsState = {
  items: [],
  loading: false,
  error: null,
  isOffline: false,
};

export const hydrateCachedTeams = createAsyncThunk('sports/hydrateCache', async () => {
  return await getCachedTeams();
});

export const fetchSportsItems = createAsyncThunk<
  SportsTeam[],
  void,
  { state: RootState; rejectValue: string }
>('sports/fetchItems', async (_, { getState, rejectWithValue }) => {
  const { isOffline, items } = getState().sports;

  // If offline, return existing cached items instead of failing
  if (isOffline) {
    return items.length > 0 ? items : await getCachedTeams();
  }

  try {
    const response = await fetch(
      'https://www.thesportsdb.com/api/v1/json/3/search_all_teams.php?l=English%20Premier%20League'
    );
    if (!response.ok) {
      return rejectWithValue('Failed to load teams.');
    }

    const data = await response.json();
    const teams: SportsTeam[] = data.teams ?? [];
    await saveCachedTeams(teams); // Save last loaded list for offline access
    return teams;
  } catch {
    const cached = await getCachedTeams();
    if (cached.length > 0) {
      return cached;
    }
    return rejectWithValue('Unable to fetch teams. Check your connection.');
  }
});

const sportsSlice = createSlice({
  name: 'sports',
  initialState,
  reducers: {
    setOfflineStatus: (state, action: PayloadAction<boolean>) => {
      state.isOffline = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(hydrateCachedTeams.fulfilled, (state, action) => {
        if (state.items.length === 0) {
          state.items = action.payload;
        }
      })
      .addCase(fetchSportsItems.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSportsItems.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchSportsItems.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? 'Something went wrong';
      });
  },
});

export const { setOfflineStatus } = sportsSlice.actions;
export default sportsSlice.reducer;
