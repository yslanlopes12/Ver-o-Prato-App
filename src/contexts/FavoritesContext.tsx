import React, { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { Alert } from "react-native";
import { favoritesApi } from "../services/api";
import { useAuth } from "./AuthContext";

interface FavoritesContextType {
  favoriteDishIds: string[];
  addFavorite: (dishId: string) => Promise<void>;
  removeFavorite: (dishId: string) => Promise<void>;
  isFavorite: (dishId: string) => boolean;
  isLoading: boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export const FavoritesProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [favoriteDishIds, setFavoriteDishIds] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const loadFavoritesFromApi = async () => {
      try {
        setIsLoading(true);
        if (!user?.id) {
          setFavoriteDishIds([]);
          return;
        }
        const userFavorites = await favoritesApi.getUserFavorites(user.id.toString());
        const dishIds = userFavorites.map((fav) => fav.prato_id);
        setFavoriteDishIds(dishIds);
      } catch (e) {
        console.error("Falha ao carregar favoritos da API.", e);
        Alert.alert("Erro", "Não foi possível carregar seus pratos favoritos.");
      } finally {
        setIsLoading(false);
      }
    };
    loadFavoritesFromApi();
  }, [user]);

  const addFavorite = async (dishId: string) => {
    try {
      if (!user?.id) {
        Alert.alert("Favoritos", "Você precisa estar logado para favoritar.");
        return;
      }
      await favoritesApi.addFavorite(user.id.toString(), dishId);
      setFavoriteDishIds((prevIds) => [...prevIds, dishId]);
    } catch (error) {
      console.error("Falha ao adicionar favorito via API.", error);
      Alert.alert("Erro", "Não foi possível adicionar o prato aos favoritos.");
    }
  };

  const removeFavorite = async (dishId: string) => {
    try {
      if (!user?.id) {
        Alert.alert("Favoritos", "Você precisa estar logado para remover.");
        return;
      }
      await favoritesApi.removeFavorite(user.id.toString(), dishId);
      setFavoriteDishIds((prevIds) => prevIds.filter((id) => id !== dishId));
    } catch (error) {
      console.error("Falha ao remover favorito via API.", error);
      Alert.alert("Erro", "Não foi possível remover o prato dos favoritos.");
    }
  };

  const isFavorite = (dishId: string) => favoriteDishIds.includes(dishId);

  return (
    <FavoritesContext.Provider value={{ favoriteDishIds, addFavorite, removeFavorite, isFavorite, isLoading }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (context === undefined) {
    throw new Error("useFavorites deve ser usado dentro de um FavoritesProvider");
  }
  return context;
};
