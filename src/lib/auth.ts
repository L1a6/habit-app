import {
  createUserAccount,
  getSession,
  loginUserAccount,
  logoutUserAccount,
  SESSION_KEY,
  USERS_KEY,
} from './storage';

export function signup(email: string, password: string): { success: boolean; error?: string } {
  const result = createUserAccount(email, password);
  return result.success ? { success: true } : { success: false, error: result.error };
}

export function login(email: string, password: string): { success: boolean; error?: string } {
  const result = loginUserAccount(email, password);
  return result.success ? { success: true } : { success: false, error: result.error };
}

export function logout(): void {
  logoutUserAccount();
}

export { getSession, SESSION_KEY, USERS_KEY };
