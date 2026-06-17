import { defineStore } from 'pinia';
import { authRepository } from '../infrastructure/authRepository';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('token') || null,
    user: null,
    isLoading: false,
    error: null,
  }),

  actions: {
    async login(email, password) {
      this.isLoading = true;
      this.error = null;
      try {
        const data = await authRepository.signIn({ email, password });
        this.token = data.token; // Ajusta según el JSON exacto de tu backend
        this.user = data.user;

        // Guardamos el token
        localStorage.setItem('token', this.token);

        // Configuramos Axios para futuras peticiones (Core)
        // apiClient.defaults.headers.common['Authorization'] = `Bearer ${this.token}`;

        return true;
      } catch (err) {
        this.error = 'Credenciales inválidas o error en el servidor.';
        return false;
      } finally {
        this.isLoading = false;
      }
    },

    logout() {
      this.token = null;
      this.user = null;
      localStorage.removeItem('token');
    }
  }
});
