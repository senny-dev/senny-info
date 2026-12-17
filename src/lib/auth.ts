import { AUTH_STORAGE_KEY } from '@/config';

/** このタブで既に解除済みか（sessionStorage。使えない環境では未解除扱い） */
export function isUnlocked(): boolean {
  try {
    return sessionStorage.getItem(AUTH_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function rememberUnlocked(): void {
  try {
    sessionStorage.setItem(AUTH_STORAGE_KEY, 'true');
  } catch {
    /* ストレージが使えなくても、このページ表示中は解除したままにする */
  }
}
