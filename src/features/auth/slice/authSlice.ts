import { authApi } from '../api/authApi';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  AuthUser,
  saveAuthSession,
  getAuthSession,
  clearAuthSession,
} from '../../../shared/services/keychain';

export interface AuthState {
  user: AuthUser | null;
  isRestoring: boolean;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  isRestoring: true,
  loading: false,
  error: null,
};

export const restoreSession = createAsyncThunk('auth/restore', async () => {
  return await getAuthSession();
});

export const loginUser = createAsyncThunk(
  'auth/login',
  async (credentials: { username: string; password: string }, { rejectWithValue }) => {
    try {
      const data = await authApi.login(credentials);
      const token = data.accessToken ?? data.token;
      if (!token) {
        return rejectWithValue('Sign-in returned no session token. Please try again.');
      }
      const userSession: AuthUser = {
        id: data.id,
        username: data.username,
        firstName: data.firstName,
        lastName: data.lastName,
        token,
      };
      await saveAuthSession(userSession);
      return userSession;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Unable to sign in.');
    }
  }
);

export const registerUser = createAsyncThunk(
  'auth/register',
  async (
    payload: { firstName: string; lastName: string; username: string; password: string },
    { rejectWithValue }
  ) => {
    try {
      return await authApi.register(payload);
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Unable to register.');
    }
  }
);

export const logoutUser = createAsyncThunk('auth/logout', async () => {
  await clearAuthSession();
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearAuthError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(restoreSession.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isRestoring = false;
      })
      .addCase(restoreSession.rejected, (state) => {
        state.isRestoring = false;
      })
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
      });
  },
});

export const { clearAuthError } = authSlice.actions;
export default authSlice.reducer;
