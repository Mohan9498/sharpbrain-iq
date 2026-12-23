import React, { createContext, useContext, useState } from 'react';
import type { AdminProfileUpdate, AdminSession } from '../types/cms';
import {
  clearAdminSession,
  createLocalAdminAccount,
  getActiveSession,
  getStoredAdminAccount,
  resetLocalAdminAccount,
  startAdminSession,
  updateAdminProfile,
  verifyAdminCredentials,
} from '../utils/auth';

interface AuthContextValue {
  session: AdminSession | null;
  hasAccount: boolean;
  setupAdmin: (
    profile: { displayName: string; email: string; phone?: string; roleTitle?: string },
    password: string
  ) => Promise<{ ok: boolean; error?: string }>;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  logout: () => void;
  resetAccount: () => void;
  updateProfile: (patch: AdminProfileUpdate) => { ok: boolean; error?: string };
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<AdminSession | null>(() => getActiveSession());
  const [hasAccount, setHasAccount] = useState<boolean>(() => Boolean(getStoredAdminAccount()));

  const setupAdmin = async (
    profile: { displayName: string; email: string; phone?: string; roleTitle?: string },
    password: string
  ): Promise<{ ok: boolean; error?: string }> => {
    try {
      const account = await createLocalAdminAccount(profile, password);
      setHasAccount(true);
      const nextSession = startAdminSession(account);
      setSession(nextSession);
      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : 'Unable to configure administrator account.',
      };
    }
  };

  const login = async (
    email: string,
    password: string
  ): Promise<{ ok: boolean; error?: string }> => {
    try {
      const account = await verifyAdminCredentials(email, password);
      if (!account) {
        return {
          ok: false,
          error: 'Email or password does not match the configured administrator account.',
        };
      }
      const nextSession = startAdminSession(account);
      setSession(nextSession);
      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : 'Unable to verify credentials.',
      };
    }
  };

  const logout = () => {
    clearAdminSession();
    setSession(null);
  };

  const resetAccount = () => {
    resetLocalAdminAccount();
    setSession(null);
    setHasAccount(false);
  };

  const updateProfile = (patch: AdminProfileUpdate): { ok: boolean; error?: string } => {
    const result = updateAdminProfile(patch);
    if (!result.ok) return result;
    setSession(getActiveSession());
    return { ok: true };
  };

  return (
    <AuthContext.Provider
      value={{ session, hasAccount, setupAdmin, login, logout, resetAccount, updateProfile }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
