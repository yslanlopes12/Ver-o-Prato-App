import * as SecureStore from 'expo-secure-store';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { authApi } from '../../../services/api';
import { User } from '../../../types';

const TOKEN_KEY = 'veroprato-jwt';

// --- DEFINIÇÃO DOS TIPOS ---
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
  logout: () => void;
  register: (userData: Omit<User, 'id'> & { senha: string }) => Promise<void>;
  enterAsGuest: () => void;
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

  // Efeito para carregar e validar a sessão ao iniciar o app
  useEffect(() => {
    const loadSession = async () => {
      try {
        const token = await SecureStore.getItemAsync(TOKEN_KEY);
        if (token) {
         
          console.log("Token encontrado, validando sessão...");
          const userProfile = await authApi.getMyProfile(token);
          
          if (userProfile) {
            console.log(`Sessão restaurada para o usuário: ${userProfile.nome}`);
            setAuthState({ token, authenticated: true, isGuest: false, user: userProfile, isLoading: false });
          } else {
            throw new Error("Perfil não encontrado com o token salvo.");
          }
        } else {
          setAuthState(prev => ({ ...prev, isLoading: false }));
        }
      } catch (e) {
        console.error("Falha ao restaurar sessão, fazendo logout.", e);
        // Se o token for inválido ou der erro, limpa a sessão
        await SecureStore.deleteItemAsync(TOKEN_KEY);
        setAuthState(prev => ({ ...prev, token: null, authenticated: false, isLoading: false }));
      }
    };
    loadSession();
  }, []);

  const login = async (email: string, password: string) => {
    const { access_token, user } = await authApi.login(email, password);
    await SecureStore.setItemAsync(TOKEN_KEY, access_token);
    setAuthState({ token: access_token, authenticated: true, isGuest: false, user, isLoading: false });
  };

  const register = async (userData: Omit<User, 'id'> & { senha: string }) => {
    const newUser = await authApi.register(userData);
    if (newUser) {
      // Agora o tipo está correto e a função `login` receberá a senha
      await login(userData.email, userData.senha);
    }
  };
  
  const enterAsGuest = () => {
    setAuthState({ token: null, authenticated: false, isGuest: true, user: null, isLoading: false });
  };

  const logout = async () => {
    await SecureStore.deleteItemAsync(TOKEN_KEY);
    setAuthState({ token: null, authenticated: false, isGuest: false, user: null, isLoading: false });
  };

  return (
    <AuthContext.Provider value={{ authState, login, logout, register, enterAsGuest }}>
      {children}
    </AuthContext.Provider>
  );
};

// --- HOOK CUSTOMIZADO ---
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
};