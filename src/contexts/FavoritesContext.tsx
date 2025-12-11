// contexts/FavoritesContext.tsx
import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { Alert } from "react-native";
import { favoritesApi } from "../services/api";
import { useAuth } from "./AuthContext";

interface FavoritesContextType {
  favoriteDishIds: number[];
  addFavorite: (dishId: number) => Promise<void>;
  removeFavorite: (dishId: number) => Promise<void>;
  isFavorite: (dishId: number) => boolean;
  isLoading: boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

// ID fixo para convidado
const GUEST_USER_ID = "af5ece56-74ed-4788-b31b-bbc25a171c9b";

export const FavoritesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { authState } = useAuth();

  // Para convidado, usa o ID fixo
  const userId = authState.isGuest ? GUEST_USER_ID : authState.user?.id;

  const [favoriteDishIds, setFavoriteDishIds] = useState<number[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadFavorites = useCallback(async () => {
    if (!userId) {
      setFavoriteDishIds([]);
      setIsLoading(false);
      return;
    }

    try {
      setIsLoading(true);
      const favs = await favoritesApi.getUserFavorites(userId);
      const ids = favs.map((f) => f.prato_id);
      setFavoriteDishIds(ids);
      console.log('Favoritos carregados:', ids.length);
    } catch (e) {
      console.error("Erro ao carregar favoritos:", e);
    } finally {
      setIsLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    loadFavorites();
  }, [loadFavorites]);

  const addFavorite = async (dishId: number) => {
    if (!userId) {
      Alert.alert("Atenção", "Você precisa estar logado para favoritar pratos.");
      return;
    }

    try {
      console.log('Adicionando favorito:', dishId);
      await favoritesApi.addFavorite(userId, dishId);
      setFavoriteDishIds(prev => [...prev, dishId]);
    } catch (e: any) {
      console.error("Erro ao favoritar:", e);
      Alert.alert("Erro", "Não foi possível favoritar o prato.");
    }
  };

  const removeFavorite = async (dishId: number) => {
    if (!userId) return;

    try {
      await favoritesApi.removeFavorite(userId, dishId);
      setFavoriteDishIds(prev => prev.filter(id => id !== dishId));
    } catch (e: any) {
      console.error("Erro ao remover favorito:", e);
      Alert.alert("Erro", "Não foi possível remover o favorito.");
    }
  };

  const isFavorite = (id: number): boolean => {
    return favoriteDishIds.includes(id);
  };

  return (
    <FavoritesContext.Provider
      value={{
        favoriteDishIds,
        addFavorite,
        removeFavorite,
        isFavorite,
        isLoading,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = (): FavoritesContextType => {
  const ctx = useContext(FavoritesContext);
  if (!ctx) {
    throw new Error("useFavorites deve estar dentro de FavoritesProvider");
  }
  return ctx;
};