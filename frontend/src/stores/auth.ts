import { defineStore } from 'pinia';
import type { User } from '../../../shared/types/user';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as User | null,
    token: localStorage.getItem('auth_token') || null
  }),
  getters: {
    isAuthenticated: (state) => !!state.token
  },
  actions: {
    setAuth(user: User, token: string) {
      this.user = user;
      this.token = token;
      localStorage.setItem('auth_token', token);
    },
    logout() {
      this.user = null;
      this.token = null;
      localStorage.removeItem('auth_token');
    }
  }
});
