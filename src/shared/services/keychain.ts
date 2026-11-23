import * as Keychain from 'react-native-keychain';

export interface AuthUser {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  token: string;
}

const SERVICE_NAME = 'com.scoreline.auth';

export const saveAuthSession = async (user: AuthUser): Promise<void> => {
  await Keychain.setGenericPassword(user.username, JSON.stringify(user), {
    service: SERVICE_NAME,
  });
};

export const getAuthSession = async (): Promise<AuthUser | null> => {
  const credentials = await Keychain.getGenericPassword({ service: SERVICE_NAME });
  if (!credentials) {
    return null;
  }
  return JSON.parse(credentials.password) as AuthUser;
};

export const clearAuthSession = async (): Promise<void> => {
  await Keychain.resetGenericPassword({ service: SERVICE_NAME });
};
