import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { Alert } from 'react-native';
import { favoritesApi } from '../../../services/api'; // Importa nosso serviço de API

// --- ATENÇÃO: SUBSTITUIR NO FUTURO POR UM SISTEMA DE AUTH ---
const LOGGED_IN_USER_ID = 'user_123_abc';

interface FavoritesContextType {
  favoriteDishIds: string[];
  addFavorite: (dishId: string) => Promise<void>;
  removeFavorite: (dishId: string) => Promise<void>;
  isFavorite: (dishId: string) => boolean;
  isLoading: boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export const FavoritesProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [favoriteDishIds, setFavoriteDishIds] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Carrega os favoritos da API quando o app inicia
  useEffect(() => {
    const loadFavoritesFromApi = async () => {
      try {
        setIsLoading(true);
        const userFavorites = await favoritesApi.getUserFavorites(LOGGED_IN_USER_ID);
        // Armazenamos apenas os IDs dos pratos no nosso estado
        const dishIds = userFavorites.map(fav => fav.prato_id);
        setFavoriteDishIds(dishIds);
      } catch (e) {
        console.error("Falha ao carregar favoritos da API.", e);
        Alert.alert("Erro", "Não foi possível carregar seus pratos favoritos.");
      } finally {
        setIsLoading(false);
      }
    };
    loadFavoritesFromApi();
  }, []);

  const addFavorite = async (dishId: string) => {
    try {
      // Faz a chamada à API para adicionar
      await favoritesApi.addFavorite(LOGGED_IN_USER_ID, dishId);
      // Atualiza o estado local para refletir a mudança na UI instantaneamente
      setFavoriteDishIds(prevIds => [...prevIds, dishId]);
    } catch (error) {
      console.error("Falha ao adicionar favorito via API.", error);
      Alert.alert("Erro", "Não foi possível adicionar o prato aos favoritos.");
    }
  };

  const removeFavorite = async (dishId: string) => {
    try {
      // Faz a chamada à API para remover
      await favoritesApi.removeFavorite(LOGGED_IN_USER_ID, dishId);
      // Atualiza o estado local
      setFavoriteDishIds(prevIds => prevIds.filter(id => id !== dishId));
    } catch (error) {
      console.error("Falha ao remover favorito via API.", error);
      Alert.alert("Erro", "Não foi possível remover o prato dos favoritos.");
    }
  };

  const isFavorite = (dishId: string) => {
    return favoriteDishIds.includes(dishId);
  };

  return (
    <FavoritesContext.Provider value={{ favoriteDishIds, addFavorite, removeFavorite, isFavorite, isLoading }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (context === undefined) {
    throw new Error('useFavorites deve ser usado dentro de um FavoritesProvider');
  }
  return context;
};