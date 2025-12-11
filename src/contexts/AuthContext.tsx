import React, { createContext, useContext, useEffect, useState } from "react";
import { Alert } from "react-native";
import { apiAuthLogin, apiAuthRegister, apiChangePassword, apiUpdateUser } from "../services/api";
import { User } from "../types";

type AuthContextType = {
  user: User | null;
  loading: boolean;
  login: (email: string, senha: string) => Promise<void>;
  register: (nome: string, email: string, senha: string) => Promise<void>;
  logout: () => void;
  updateProfile: (nome?: string, email?: string) => Promise<void>;
  changePassword: (senhaAtual: string, novaSenha: string) => Promise<void>;
  photoHistory: string[];
  addPhotoToHistory: (uri: string) => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [photoHistory, setPhotoHistory] = useState<string[]>([]);

  const login = async (email: string, senha: string) => {
    setLoading(true);
    try {
      const logged = await apiAuthLogin(email, senha);
      setUser(logged);
    } catch (error: any) {
      console.error("Falha no login", error);
      Alert.alert("Login", error?.message || "Não foi possível entrar.");
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const register = async (nome: string, email: string, senha: string) => {
    setLoading(true);
    try {
      const created = await apiAuthRegister(nome, email, senha);
      setUser(created);
    } catch (error: any) {
      console.error("Falha no cadastro", error);
      Alert.alert("Cadastro", error?.message || "Não foi possível cadastrar.");
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => setUser(null);
  const addPhotoToHistory = (uri: string) => setPhotoHistory((prev) => [uri, ...prev]);

  const updateProfile = async (nome?: string, email?: string) => {
    if (!user?.id) {
      Alert.alert("Perfil", "É necessário estar logado.");
      return;
    }
    setLoading(true);
    try {
      const updated = await apiUpdateUser(user.id, { nome, email });
      setUser(updated);
    } catch (error: any) {
      console.error("Falha ao atualizar perfil", error);
      Alert.alert("Perfil", error?.message || "Não foi possível atualizar.");
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const changePassword = async (senhaAtual: string, novaSenha: string) => {
    if (!user?.id) {
      Alert.alert("Senha", "É necessário estar logado.");
      return;
    }
    setLoading(true);
    try {
      await apiChangePassword(user.id, senhaAtual, novaSenha);
    } catch (error: any) {
      console.error("Falha ao alterar senha", error);
      Alert.alert("Senha", error?.message || "Não foi possível alterar.");
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Placeholder para futura persistência (AsyncStorage)
  useEffect(() => {
    // Poderia carregar usuário salvo aqui.
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, logout, updateProfile, changePassword, photoHistory, addPhotoToHistory }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth deve ser usado dentro de AuthProvider");
  return ctx;
};
