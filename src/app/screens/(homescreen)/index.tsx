// app/(tabs)/index.tsx
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import DishCard from "../../../components/DishCard";
import Header from "../../../components/header";
import { dishesApi } from "../../../services/api";
import { Dish } from "../../../types";

export default function HomeScreen() {
  const router = useRouter();
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const testId = "123"; // Simula um ID string
    console.log("Teste de conversão:");
    console.log("String '123' para número:", Number(testId));
    console.log("String '123' para parseInt:", parseInt(testId, 10));
    const fetchDishes = async () => {
      try {
        console.log("Iniciando busca de pratos...");
        const data = await dishesApi.getAllDishes();

        // DEBUG: Verifique os dados recebidos
        console.log(`Total de pratos: ${data.length}`);
        data.forEach((dish, index) => {
          console.log(`Prato ${index}: id=${dish.id}, tipo=${typeof dish.id}, nome=${dish.nome}`);
        });

        setDishes(data);
      } catch (err: any) {
        console.error("Erro ao carregar pratos:", err);
        setError(`Não foi possível carregar o cardápio: ${err.message}`);
      } finally {
        setIsLoading(false);
      }
    };
    fetchDishes();
  }, []);

  const handlePressDish = (dish: Dish) => {
    console.log(`Clicou no prato: ${dish.id} - ${dish.nome}`);
    router.push({
      pathname: "/screens/dish/[id]",
      params: { id: dish.id.toString() },
    });
  };

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-gray-100">
        <ActivityIndicator size="large" color="#4F46E5" />
        <Text className="mt-4 text-gray-600">Carregando cardápio...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View className="flex-1 items-center justify-center bg-gray-100 p-4">
        <Ionicons name="alert-circle-outline" size={48} color="#EF4444" />
        <Text className="text-red-500 text-center mt-4 text-lg">{error}</Text>
        <TouchableOpacity
          onPress={() => setIsLoading(true)}
          className="bg-blue-500 px-6 py-2 rounded-lg mt-4"
        >
          <Text className="text-white font-medium">Tentar novamente</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-100" edges={['top']}>
      <FlatList
        data={dishes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <DishCard
            dish={item}
            onPress={() => handlePressDish(item)}
          />
        )}
        ListHeaderComponent={<Header />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 100,
        }}
        ListEmptyComponent={
          <View className="items-center justify-center py-10">
            <Ionicons name="fast-food-outline" size={64} color="#9CA3AF" />
            <Text className="text-gray-500 text-lg mt-4">
              Nenhum prato disponível
            </Text>
          </View>
        }
      />

      {/* BOTÃO FLUTUANTE - CÂMERA */}
      <TouchableOpacity
        onPress={() => router.push("/screens/cameraScreen/CameraScreen")}
        className="absolute bottom-6 right-6 bg-blue-600 w-16 h-16 rounded-full justify-center items-center shadow-lg"
        activeOpacity={0.8}
      >
        <Ionicons name="camera" size={32} color="white" />
      </TouchableOpacity>

      {/* BOTÃO FAVORITOS */}
      <TouchableOpacity
        onPress={() => router.push("/screens/favorites/favorites")}
        className="absolute bottom-6 left-6 bg-red-600 w-16 h-16 rounded-full justify-center items-center shadow-lg"
        activeOpacity={0.8}
      >
        <Ionicons name="heart" size={32} color="white" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}