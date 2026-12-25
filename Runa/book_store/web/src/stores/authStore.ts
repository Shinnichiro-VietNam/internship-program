import { create } from 'zustand';
import type { Role } from '../constants/roles';

type User = {
  id: number;
  name: string;
  email: string;
  role: Role;
};

type AuthState = {
  token: string | null;
  user: User | null;
  setToken: (token: string | null, remember?: boolean) => void;
  setUser: (user: User | null) => void;
};

const TOKEN_KEY = 'token';

function readToken(): string | null {
  return localStorage.getItem(TOKEN_KEY) ?? sessionStorage.getItem(TOKEN_KEY);
}

function clearToken(): void {
  localStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(TOKEN_KEY);
}

export const useAuthStore = create<AuthState>((set) => ({
  token: readToken(),
  user: null,
  setToken: (token, remember = true) => {
    clearToken();
    if (token) {
      const storage = remember ? localStorage : sessionStorage;
      storage.setItem(TOKEN_KEY, token);
    }
    set({ token });
  },
  setUser: (user) => set({ user }),
}));
