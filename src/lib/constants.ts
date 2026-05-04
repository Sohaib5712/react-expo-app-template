export const API_URL = process.env.EXPO_PUBLIC_API_URL ?? 'https://api.example.com';
export const APP_NAME = process.env.EXPO_PUBLIC_APP_NAME ?? 'ExpoApp';
export const APP_ENV = (process.env.EXPO_PUBLIC_APP_ENV ?? 'development') as
  | 'development'
  | 'staging'
  | 'production';

export const IS_DEV = APP_ENV === 'development';

export const STORAGE_KEYS = {
  AUTH_TOKEN: '@auth/token',
  AUTH_USER: '@auth/user',
  THEME: '@app/theme',
} as const;

export const QUERY_KEYS = {
  ME: ['me'],
} as const;
