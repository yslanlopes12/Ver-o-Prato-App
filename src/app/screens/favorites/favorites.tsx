// app/(tabs)/favorites.tsx
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect, useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  Text,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import DishCard from '../../../components/DishCard';
import { useFavorites } from '../../../contexts/FavoritesContext';
import { dishesApi } from '../../../services/api';
import { Dish } from '../../../types';

export default function FavoritesScreen() {
  const router = useRouter();
  const {
    favoriteDishIds,
    isLoading: favoritesLoading,
    refreshFavorites
  } = useFavorites();

  const [favoriteDishes, setFavoriteDishes] = useState<Dish[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);

  // Função para buscar os pratos favoritos
  const fetchFavoriteDishes = useCallback(async () => {
    if (favoriteDishIds.length === 0) {
      setFavoriteDishes([]);
      setIsLoading(false);
      return;
    }

    try {
      setIsLoading(true);
      // Busca todos os pratos de uma vez
      const dishes = await dishesApi.getDishesByIds(favoriteDishIds);
      setFavoriteDishes(dishes);
    } catch (error) {
      console.error("Falha ao carregar os detalhes dos pratos favoritos", error);
    } finally {
      setIsLoading(false);
    }
  }, [favoriteDishIds]);

  // Busca os pratos quando a lista de IDs muda
  React.useEffect(() => {
    if (!favoritesLoading) {
      fetchFavoriteDishes();
    }
  }, [favoriteDishIds, favoritesLoading, fetchFavoriteDishes]);

  // Atualiza quando a tela recebe foco
  useFocusEffect(
    useCallback(() => {
      fetchFavoriteDishes();
    }, [fetchFavoriteDishes])
  );

  // Função de pull-to-refresh
  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await refreshFavorites();
    await fetchFavoriteDishes();
    setRefreshing(false);
  }, [refreshFavorites, fetchFavoriteDishes]);

  // Loading combinado
  if (isLoading || favoritesLoading) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-gray-100">
        <ActivityIndicator size="large" color="#4F46E5" />
        <Text className="text-gray-600 mt-4">Carregando favoritos...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-100">
      <FlatList
        data={favoriteDishes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <DishCard
            dish={item}
            onPress={() =>
              router.push({
                pathname: '/screens/dish/[id]',
                params: { id: item.id.toString() },
              })
            }
          />
        )}
        ListHeaderComponent={
          <View className="px-4 pt-8 pb-4">
            <Text className="text-3xl font-bold text-gray-800">
              Meus Favoritos
            </Text>
            <Text className="text-gray-500 mt-2">
              {favoriteDishes.length} prato{favoriteDishes.length !== 1 ? 's' : ''} favoritado{favoriteDishes.length !== 1 ? 's' : ''}
            </Text>
          </View>
        }
        ListEmptyComponent={
          <View className="flex-1 items-center justify-center mt-20 p-4">
            <Ionicons name="heart-outline" size={64} color="#9CA3AF" />
            <Text className="text-xl text-gray-600 mt-4">Nenhum favorito ainda</Text>
            <Text className="text-center text-gray-500 mt-2 px-8">
              Toque no ícone de coração ❤️ em um prato para adicioná-lo aqui.
            </Text>
          </View>
        }
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#4F46E5']}
            tintColor="#4F46E5"
          />
        }
        contentContainerStyle={{
          flexGrow: 1,
          paddingHorizontal: 16,
          paddingBottom: 16
        }}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}