import type { AuthUser, UserProgress } from '../types';

export interface AuthResponse {
  user: AuthUser | null;
  progress: UserProgress | null;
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
  return requestJson<AuthResponse>('/api/auth/me', { method: 'GET' });
}

export async function registerAccount(params: {
  username: string;
  displayName: string;
  password: string;
  initialProgress?: UserProgress;
}): Promise<AuthResponse> {
  return requestJson<AuthResponse>('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify(params),
  });
}

export async function loginAccount(params: {
  username: string;
  password: string;
}): Promise<AuthResponse> {
  return requestJson<AuthResponse>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify(params),
  });
}

export async function logoutAccount(): Promise<void> {
  await requestJson('/api/auth/logout', { method: 'POST' });
}

export async function syncProgressToServer(progress: UserProgress): Promise<void> {
  await requestJson('/api/progress', {
    method: 'PUT',
    body: JSON.stringify({ progress }),
  });
}
