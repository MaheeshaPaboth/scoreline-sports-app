import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { RootState } from '../../app/store';

const THEME_KEY = '@scoreline_dark_mode';

interface ThemeState {
  isDark: boolean;
}

const initialState: ThemeState = {
  isDark: false,
};

export const hydrateTheme = createAsyncThunk('theme/hydrate', async () => {
  const saved = await AsyncStorage.getItem(THEME_KEY);
  return saved === 'true';
});

export const toggleTheme = createAsyncThunk<boolean, void, { state: RootState }>(
  'theme/toggle',
  async (_, { getState }) => {
    const nextValue = !getState().theme.isDark;
    await AsyncStorage.setItem(THEME_KEY, String(nextValue));
    return nextValue;
  }
);

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(hydrateTheme.fulfilled, (state, action) => {
        state.isDark = action.payload;
      })
      .addCase(toggleTheme.fulfilled, (state, action) => {
        state.isDark = action.payload;
      });
  },
});

export default themeSlice.reducer;
