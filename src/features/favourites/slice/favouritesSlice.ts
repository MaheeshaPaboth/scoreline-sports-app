import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { SportsTeam, getFavourites, saveFavourites } from '../../../shared/services/storage';
import { RootState } from '../../../app/store';

export interface FavouritesState {
  items: SportsTeam[];
}

const initialState: FavouritesState = {
  items: [],
};

export const hydrateFavourites = createAsyncThunk('favourites/hydrate', async () => {
  return await getFavourites();
});

export const toggleFavourite = createAsyncThunk<
  SportsTeam[],
  SportsTeam,
  { state: RootState }
>('favourites/toggle', async (team, { getState }) => {
  const current = getState().favourites.items;
  const exists = current.some((item: SportsTeam) => item.idTeam === team.idTeam);

  const updated = exists
    ? current.filter((item: SportsTeam) => item.idTeam !== team.idTeam)
    : [...current, team];

  await saveFavourites(updated);
  return updated;
});

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(hydrateFavourites.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(toggleFavourite.fulfilled, (state, action) => {
        state.items = action.payload;
      });
  },
});

export default favouritesSlice.reducer;
