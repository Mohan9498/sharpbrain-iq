import type { AdminAccount, AdminProfileUpdate, AdminSession } from '../types/cms';

const ADMIN_ACCOUNT_KEY = 'sharpbrain_admin_account_v1';
const ADMIN_SESSION_KEY = 'sharpbrain_admin_session_v1';
const SESSION_DURATION_MS = 1000 * 60 * 60 * 4; // 4 hours

function bufferToHex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function getCryptoApi(): Crypto {
  if (typeof window === 'undefined' || !window.crypto || !window.crypto.subtle) {
    throw new Error(
      'Web Crypto API is unavailable in this browser context. Open the app via http://localhost or HTTPS.'
    );
  }
  return window.crypto;
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function generateSalt(): string {
  const bytes = new Uint8Array(16);
  getCryptoApi().getRandomValues(bytes);
  return bufferToHex(bytes.buffer);
}

export function generateToken(): string {
  const bytes = new Uint8Array(24);
  getCryptoApi().getRandomValues(bytes);
  return bufferToHex(bytes.buffer);
}

export async function hashPassword(password: string, salt: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(`${salt}:${password}`);
  const digest = await getCryptoApi().subtle.digest('SHA-256', data);
  return bufferToHex(digest);
}

export function getStoredAdminAccount(): AdminAccount | null {
  try {
    const raw = localStorage.getItem(ADMIN_ACCOUNT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AdminAccount;
    if (!parsed.email || !parsed.passwordHash || !parsed.salt) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function createLocalAdminAccount(
  profile: {
    displayName: string;
    email: string;
    phone?: string;
    roleTitle?: string;
  },
  password: string
): Promise<AdminAccount> {
  const salt = generateSalt();
  const passwordHash = await hashPassword(password, salt);
  const now = new Date().toISOString();
  const account: AdminAccount = {
    displayName: profile.displayName.trim(),
    email: profile.email.trim().toLowerCase(),
    phone: profile.phone?.trim() ?? '',
    roleTitle: profile.roleTitle?.trim() || 'Administrator',
    officeAddress: '',
    bio: '',
    salt,
    passwordHash,
    createdAt: now,
    updatedAt: now,
  };
  localStorage.setItem(ADMIN_ACCOUNT_KEY, JSON.stringify(account));
  return account;
}

export async function verifyAdminCredentials(
  email: string,
  password: string
): Promise<AdminAccount | null> {
  const account = getStoredAdminAccount();
  if (!account) return null;
  if (account.email.toLowerCase() !== email.trim().toLowerCase()) return null;
  const candidateHash = await hashPassword(password, account.salt);
  if (candidateHash !== account.passwordHash) return null;
  return account;
}

export async function updateAdminPassword(
  currentPassword: string,
  newPassword: string
): Promise<{ ok: boolean; error?: string }> {
  const account = getStoredAdminAccount();
  if (!account) return { ok: false, error: 'No administrator account configured.' };
  if (!currentPassword) return { ok: false, error: 'Please enter your current password.' };
  if (newPassword.length < 8) {
    return { ok: false, error: 'New password must be at least 8 characters long.' };
  }
  try {
    const currentHash = await hashPassword(currentPassword, account.salt);
    if (currentHash !== account.passwordHash) {
      return { ok: false, error: 'Current password is incorrect.' };
    }
    if (currentPassword === newPassword) {
      return { ok: false, error: 'New password must be different from your current password.' };
    }
    const newSalt = generateSalt();
    const newHash = await hashPassword(newPassword, newSalt);
    const updated: AdminAccount = {
      ...account,
      salt: newSalt,
      passwordHash: newHash,
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(ADMIN_ACCOUNT_KEY, JSON.stringify(updated));
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Unable to update password.',
    };
  }
}

export function generateOtpCode(): string {
  const arr = new Uint32Array(1);
  getCryptoApi().getRandomValues(arr);
  return String(arr[0] % 1_000_000).padStart(6, '0');
}

export async function resetAdminPasswordWithOtp(
  newPassword: string
): Promise<{ ok: boolean; error?: string }> {
  const account = getStoredAdminAccount();
  if (!account) return { ok: false, error: 'No administrator account configured.' };
  if (newPassword.length < 8) {
    return { ok: false, error: 'New password must be at least 8 characters long.' };
  }
  try {
    const newSalt = generateSalt();
    const newHash = await hashPassword(newPassword, newSalt);
    const updated: AdminAccount = {
      ...account,
      salt: newSalt,
      passwordHash: newHash,
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(ADMIN_ACCOUNT_KEY, JSON.stringify(updated));
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Unable to update password.',
    };
  }
}

export function updateAdminProfile(
  patch: AdminProfileUpdate
): { ok: true; account: AdminAccount } | { ok: false; error: string } {
  const account = getStoredAdminAccount();
  if (!account) return { ok: false, error: 'No administrator account found.' };
  if (!patch.displayName.trim()) {
    return { ok: false, error: 'Full name cannot be empty.' };
  }
  if (!isValidEmail(patch.email)) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }

  const updated: AdminAccount = {
    ...account,
    displayName: patch.displayName.trim(),
    email: patch.email.trim().toLowerCase(),
    phone: patch.phone?.trim() ?? '',
    roleTitle: patch.roleTitle?.trim() || 'Administrator',
    officeAddress: patch.officeAddress?.trim() ?? '',
    bio: patch.bio?.trim() ?? '',
    updatedAt: new Date().toISOString(),
  };

  localStorage.setItem(ADMIN_ACCOUNT_KEY, JSON.stringify(updated));

  const session = getActiveSession();
  if (session) {
    const updatedSession: AdminSession = {
      ...session,
      displayName: updated.displayName,
      email: updated.email,
      phone: updated.phone,
      roleTitle: updated.roleTitle,
      officeAddress: updated.officeAddress,
      bio: updated.bio,
    };
    sessionStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(updatedSession));
  }

  return { ok: true, account: updated };
}

export function startAdminSession(account: AdminAccount): AdminSession {
  const now = Date.now();
  const session: AdminSession = {
    email: account.email,
    displayName: account.displayName,
    phone: account.phone ?? '',
    roleTitle: account.roleTitle ?? 'Administrator',
    officeAddress: account.officeAddress ?? '',
    bio: account.bio ?? '',
    token: generateToken(),
    issuedAt: now,
    expiresAt: now + SESSION_DURATION_MS,
  };
  sessionStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(session));
  return session;
}

export function getActiveSession(): AdminSession | null {
  try {
    const raw = sessionStorage.getItem(ADMIN_SESSION_KEY);
    if (!raw) return null;
    const session = JSON.parse(raw) as AdminSession;
    if (!session.token || Date.now() > session.expiresAt) {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
      return null;
    }
    return session;
  } catch {
    return null;
  }
}

export function clearAdminSession(): void {
  sessionStorage.removeItem(ADMIN_SESSION_KEY);
}

export function resetLocalAdminAccount(): void {
  localStorage.removeItem(ADMIN_ACCOUNT_KEY);
  sessionStorage.removeItem(ADMIN_SESSION_KEY);
}
