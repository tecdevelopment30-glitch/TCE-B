import { safeJsonParse } from './utils';

const storage = {
  get<T>(key: string, fallback: T): T {
    if (typeof window === 'undefined') return fallback;
    return safeJsonParse<T>(window.localStorage.getItem(key), fallback);
  },
  set<T>(key: string, value: T) {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(key, JSON.stringify(value));
  },
  clear(key: string) {
    if (typeof window === 'undefined') return;
    window.localStorage.removeItem(key);
  },
};

export default storage;
