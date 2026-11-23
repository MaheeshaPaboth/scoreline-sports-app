import authReducer, {
  clearAuthError,
  AuthState,
  restoreSession,
  loginUser,
  logoutUser,
} from '../../src/features/auth/slice/authSlice';
import { AuthUser } from '../../src/shared/services/keychain';

describe('authSlice reducer', () => {
  const initialState: AuthState = {
    user: null,
    isRestoring: true,
    loading: false,
    error: null,
  };

  const mockUser: AuthUser = {
    id: 1,
    username: 'emilys',
    firstName: 'Emily',
    lastName: 'Johnson',
    token: 'mock-jwt-token-xyz',
  };

  it('should return initial state when passed empty action', () => {
    expect(authReducer(undefined, { type: '' })).toEqual(initialState);
  });

  it('should clear authentication error with clearAuthError', () => {
    const errorState: AuthState = {
      ...initialState,
      error: 'Invalid credentials',
    };
    const nextState = authReducer(errorState, clearAuthError());
    expect(nextState.error).toBeNull();
  });

  it('should handle restoreSession.fulfilled', () => {
    const action = {
      type: restoreSession.fulfilled.type,
      payload: mockUser,
    };
    const nextState = authReducer(initialState, action);
    expect(nextState.user).toEqual(mockUser);
    expect(nextState.isRestoring).toBe(false);
  });

  it('should handle loginUser.fulfilled and logoutUser.fulfilled', () => {
    const loginAction = {
      type: loginUser.fulfilled.type,
      payload: mockUser,
    };
    const loggedInState = authReducer(initialState, loginAction);
    expect(loggedInState.user).toEqual(mockUser);
    expect(loggedInState.loading).toBe(false);

    const logoutAction = {
      type: logoutUser.fulfilled.type,
    };
    const loggedOutState = authReducer(loggedInState, logoutAction);
    expect(loggedOutState.user).toBeNull();
  });
});
