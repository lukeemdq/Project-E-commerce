// src/stores/useAuthStore.ts
import { create } from 'zustand';
import { persist, type PersistOptions } from 'zustand/middleware';
import type{ AuthState, LoginResponse, User } from '../types/auth';

// 1. Configuração de Persistência
const authPersistOptions: PersistOptions<AuthState> = {
  name: 'e-commerce-auth', // Chave no localStorage
  getStorage: () => localStorage,
  // Persistimos o token e o user
  partialize: (state) => ({ token: state.token, user: state.user }),
};

// 2. Criação do Store
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null, // Estado inicial
      user: null,
      isLoggedIn: false, // Estado derivado do token

      // --- Lógica de Ação ---

      login: (token, user) => {
        set({
          token,
          user,
          isLoggedIn: true,
        });
      },

      logout: () => {
        set({
          token: null,
          user: null,
          isLoggedIn: false,
        });
      },
    }),
    // O 'onRehydrateStorage' é opcional aqui, mas seria usado para lógicas complexas após o carregamento do localStorage.
    authPersistOptions as PersistOptions<AuthState>
  )
);