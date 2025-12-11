// app/(tabs)/favorites.tsx

import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import DishCard from '../../../components/DishCard';
import { api } from '../../../services/api'; // Assumindo que sua api tem getDishById
import { Dish } from '../../../types';
import { useFavorites } from '../../../contexts/FavoritesContext';

export default function FavoritesScreen() {
  const router = useRouter();
  const { favoriteDishIds, isLoading: favoritesLoading } = useFavorites(); // Pega os IDs e o status de loading do contexto
  
  const [favoriteDishes, setFavoriteDishes] = useState<Dish[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true); // Loading local para a busca dos detalhes

  useEffect(() => {
    const fetchFavoriteDishes = async () => {
      // Se não há IDs de favoritos, a lista está vazia.
      if (favoriteDishIds.length === 0) {
        setFavoriteDishes([]);
        setIsLoading(false);
        return;
      }

      try {
        // Cria uma lista de "promessas" para buscar cada prato favorito na API
        const promises = favoriteDishIds.map(id => api.getDishById(id));
        // Espera todas as buscas terminarem
        const dishes = await Promise.all(promises);
        // Filtra qualquer resultado que possa ter vindo nulo ou com erro
        setFavoriteDishes(dishes.filter(dish => dish != null) as Dish[]);
      } catch (error) {
        console.error("Falha ao carregar os detalhes dos pratos favoritos", error);
        // Opcional: Adicionar um estado de erro para a UI
      } finally {
        setIsLoading(false);
      }
    };

    // Só executa a busca APÓS o contexto ter terminado de carregar os IDs
    if (!favoritesLoading) {
      fetchFavoriteDishes();
    }
  }, [favoriteDishIds, favoritesLoading]); // Roda sempre que a lista de IDs ou o loading do contexto mudar

  // Mostra o indicador de loading se o contexto estiver carregando os IDs OU se a tela estiver buscando os detalhes
  if (isLoading || favoritesLoading) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-gray-100">
        <ActivityIndicator size="large" color="#4F46E5" />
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
            onPress={() => router.push(`/dish/${item.id}`)}
          />
        )}
        ListHeaderComponent={
          <Text className="text-3xl font-bold text-gray-800 p-4 pt-8">
            Meus Favoritos
          </Text>
        }
        // Componente para mostrar quando a lista de favoritos está vazia
        ListEmptyComponent={
          <View className="flex-1 items-center justify-center mt-20 p-4">
            <Text className="text-lg text-gray-600">Sua lista está vazia.</Text>
            <Text className="text-center text-gray-500 mt-2">Toque no ícone de estrela ★ em um prato para adicioná-lo aqui.</Text>
          </View>
        }
        contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 16, paddingBottom: 16 }}
      />
    </SafeAreaView>
  );
}
