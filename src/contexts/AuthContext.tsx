// contexts/AuthContext.tsx
import * as SecureStore from 'expo-secure-store';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { authApi } from '../services/api';
import { RegisterData, User } from '../types';

const TOKEN_KEY = 'veroprato-jwt';
const GUEST_KEY = 'veroprato-guest';

// ID fixo para convidado
const GUEST_USER_ID = "af5ece56-74ed-4788-b31b-bbc25a171c9b";

// Usuário convidado fixo
const GUEST_USER: User = {
  id: GUEST_USER_ID,
  nome: "Convidado",
  email: "convidado@veroprato.com"
};

interface AuthState {
  token: string | null;
  authenticated: boolean;
  isGuest: boolean;
  user: User | null;
  isLoading: boolean;
}

interface AuthContextType {
  authState: AuthState;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  register: (userData: RegisterData) => Promise<void>;
  enterAsGuest: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [authState, setAuthState] = useState<AuthState>({
    token: null,
    authenticated: false,
    isGuest: false,
    user: null,
    isLoading: true,
  });

  useEffect(() => {
    const loadSession = async () => {
      try {
        const token = await SecureStore.getItemAsync(TOKEN_KEY);
        if (token) {
          console.log('Token encontrado');
          const userProfile = await authApi.getMyProfile(token);
          setAuthState({
            token,
            authenticated: true,
            isGuest: false,
            user: userProfile,
            isLoading: false
          });
          return;
        }

        const isGuest = await SecureStore.getItemAsync(GUEST_KEY);
        if (isGuest === 'true') {
          console.log('Modo convidado restaurado');
          setAuthState({
            token: null,
            authenticated: false,
            isGuest: true,
            user: GUEST_USER,
            isLoading: false
          });
        } else {
          setAuthState(prev => ({ ...prev, isLoading: false }));
        }
      } catch (e) {
        console.error('Erro ao carregar sessão:', e);
        setAuthState({
          token: null,
          authenticated: false,
          isGuest: false,
          user: null,
          isLoading: false
        });
      }
    };

    loadSession();
  }, []);

  const login = async (email: string, password: string) => {
    await SecureStore.deleteItemAsync(GUEST_KEY);
    const { access_token, user } = await authApi.login(email, password);
    await SecureStore.setItemAsync(TOKEN_KEY, access_token);
    setAuthState({
      token: access_token,
      authenticated: true,
      isGuest: false,
      user,
      isLoading: false
    });
  };

  const register = async (userData: RegisterData) => {
    const newUser = await authApi.register(userData);
    if (newUser) {
      await login(userData.email, userData.senha);
    }
  };

  const enterAsGuest = async () => {
    await SecureStore.setItemAsync(GUEST_KEY, 'true');
    setAuthState({
      token: null,
      authenticated: false,
      isGuest: true,
      user: GUEST_USER,
      isLoading: false
    });
    console.log('Entrou como convidado');
  };

  const logout = async () => {
    await SecureStore.deleteItemAsync(TOKEN_KEY);
    await SecureStore.deleteItemAsync(GUEST_KEY);
    setAuthState({
      token: null,
      authenticated: false,
      isGuest: false,
      user: null,
      isLoading: false
    });
  };

  return (
    <AuthContext.Provider value={{ authState, login, logout, register, enterAsGuest }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
};