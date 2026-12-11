import type { AuthUser, UserProgress } from '../types';

export interface AuthResponse {
  user: AuthUser | null;
  progress: UserProgress | null;
}

const LOCAL_USERS_KEY = 'fbla_prep_local_users_v1';
const LOCAL_SESSION_KEY = 'fbla_prep_local_session_v1';
const LOCAL_PROGRESS_PREFIX = 'fbla_prep_local_progress_v1_';

interface LocalUserRecord {
  id: number;
  username: string;
  displayName: string;
  passwordHash: string;
  salt: string;
  createdAt: string;
}

let useLocalFallback: boolean | null = null;

async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function loadLocalUsers(): LocalUserRecord[] {
  try {
    const raw = localStorage.getItem(LOCAL_USERS_KEY);
    return raw ? (JSON.parse(raw) as LocalUserRecord[]) : [];
  } catch {
    return [];
  }
}

function saveLocalUsers(users: LocalUserRecord[]): void {
  localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users));
}

function loadLocalUserProgress(userId: number): UserProgress | null {
  try {
    const raw = localStorage.getItem(`${LOCAL_PROGRESS_PREFIX}${userId}`);
    return raw ? (JSON.parse(raw) as UserProgress) : null;
  } catch {
    return null;
  }
}

function saveLocalUserProgress(userId: number, progress: UserProgress): void {
  localStorage.setItem(`${LOCAL_PROGRESS_PREFIX}${userId}`, JSON.stringify(progress));
}

function getLocalSessionUser(): LocalUserRecord | null {
  try {
    const rawId = localStorage.getItem(LOCAL_SESSION_KEY);
    if (!rawId) return null;
    const id = Number(rawId);
    return loadLocalUsers().find((u) => u.id === id) || null;
  } catch {
    return null;
  }
}

function toAuthUser(u: LocalUserRecord): AuthUser {
  return {
    id: u.id,
    username: u.username,
    displayName: u.displayName,
    createdAt: u.createdAt,
  };
}

async function detectBackend(): Promise<boolean> {
  if (useLocalFallback !== null) return !useLocalFallback;
  try {
    const res = await fetch('/api/health', { credentials: 'same-origin' });
    const ct = res.headers.get('content-type') || '';
    if (res.ok && ct.includes('application/json')) {
      const data = await res.json();
      if (data && data.ok === true) {
        useLocalFallback = false;
        return true;
      }
    }
  } catch {
    // Static host (e.g., GitHub Pages) — fall back cleanly to local multi-user accounts
  }
  useLocalFallback = true;
  return false;
}

async function requestJson<T>(url: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(url, {
    credentials: 'same-origin',
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(typeof data.error === 'string' ? data.error : `Request failed (${res.status})`);
  }
  return data as T;
}

export async function fetchCurrentUser(): Promise<AuthResponse> {
  if (await detectBackend()) {
    return requestJson<AuthResponse>('/api/auth/me', { method: 'GET' });
  }
  const u = getLocalSessionUser();
  if (!u) return { user: null, progress: null };
  return { user: toAuthUser(u), progress: loadLocalUserProgress(u.id) };
}

export async function registerAccount(params: {
  username: string;
  displayName: string;
  password: string;
  initialProgress?: UserProgress;
}): Promise<AuthResponse> {
  if (await detectBackend()) {
    return requestJson<AuthResponse>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(params),
    });
  }

  const rawUsername = params.username.trim().toLowerCase();
  const displayName = params.displayName.trim() || rawUsername;
  if (!/^[a-z0-9_.-]{3,30}$/.test(rawUsername)) {
    throw new Error(
      'Username must be 3–30 characters using letters, numbers, dots, hyphens, or underscores.'
    );
  }
  if (params.password.length < 6) {
    throw new Error('Password must be at least 6 characters.');
  }

  const users = loadLocalUsers();
  if (users.some((u) => u.username === rawUsername)) {
    throw new Error('That username is already taken. Try signing in or pick another.');
  }

  const salt = Array.from(crypto.getRandomValues(new Uint8Array(16)))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
  const passwordHash = await sha256Hex(`${salt}:${params.password}`);
  const id = users.reduce((max, u) => Math.max(max, u.id), 0) + 1;
  const record: LocalUserRecord = {
    id,
    username: rawUsername,
    displayName,
    passwordHash,
    salt,
    createdAt: new Date().toISOString(),
  };

  users.push(record);
  saveLocalUsers(users);
  if (params.initialProgress) {
    saveLocalUserProgress(id, params.initialProgress);
  }
  localStorage.setItem(LOCAL_SESSION_KEY, String(id));
  return { user: toAuthUser(record), progress: loadLocalUserProgress(id) };
}

export async function loginAccount(params: {
  username: string;
  password: string;
}): Promise<AuthResponse> {
  if (await detectBackend()) {
    return requestJson<AuthResponse>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(params),
    });
  }

  const rawUsername = params.username.trim().toLowerCase();
  const user = loadLocalUsers().find((u) => u.username === rawUsername);
  if (!user) {
    throw new Error('Invalid username or password.');
  }
  const hash = await sha256Hex(`${user.salt}:${params.password}`);
  if (hash !== user.passwordHash) {
    throw new Error('Invalid username or password.');
  }
  localStorage.setItem(LOCAL_SESSION_KEY, String(user.id));
  return { user: toAuthUser(user), progress: loadLocalUserProgress(user.id) };
}

export async function logoutAccount(): Promise<void> {
  if (await detectBackend()) {
    await requestJson('/api/auth/logout', { method: 'POST' });
    return;
  }
  localStorage.removeItem(LOCAL_SESSION_KEY);
}

export async function syncProgressToServer(progress: UserProgress): Promise<void> {
  if (await detectBackend()) {
    await requestJson('/api/progress', {
      method: 'PUT',
      body: JSON.stringify({ progress }),
    });
    return;
  }
  const user = getLocalSessionUser();
  if (user) {
    saveLocalUserProgress(user.id, progress);
  }
}
