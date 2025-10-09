// app/(tabs)/index.tsx

import { Ionicons } from '@expo/vector-icons';
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import DishCard from "../../../components/DishCard";
import Head from "../../../components/header";
import { dishesApi } from "../../../services/api";
import { Dish } from "../../../types";

export default function HomeScreen() {
  const router = useRouter();
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDishes = async () => {
      try {
        const data = await dishesApi.getAllDishes();
        setDishes(data);
      } catch (err) {
        setError("Não foi possível carregar o cardápio.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchDishes();
  }, []);

  const handlePressDish = (dish: Dish) => {
    router.push(`/dish/${dish.id}`);
  };

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-gray-100">
        <ActivityIndicator size="large" color="#4F46E5" />
      </View>
    );
  } 

  if (error) {
    return (
      <View className="flex-1 items-center justify-center bg-gray-100 p-4">
        <Text className="text-red-500 text-center">{error}</Text>
      </View>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-100">
      {/* A View externa é necessária para posicionar o botão sobre a lista */}
      <View className="flex-1">
        <FlatList
          data={dishes}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <DishCard
              dish={item}
              onPress={() => handlePressDish(item)}
            />
          )}
          ListHeaderComponent={<Head />}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 100 }}
        />

        {/* --- BOTÃO FLUTUANTE PARA ACESSAR A CÂMERA --- */}
        <TouchableOpacity
          onPress={() => router.push(`/(screens)/cameraScreen/CameraScreen`)} // Navega para a tela da câmera
          className="absolute bottom-6 right-6 bg-blue-600 w-16 h-16 rounded-full justify-center items-center shadow-lg"
          activeOpacity={0.8}
        >
          <Ionicons name="camera" size={32} color="white" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}