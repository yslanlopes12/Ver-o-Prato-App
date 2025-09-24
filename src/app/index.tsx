import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, ScrollView, Text, View } from "react-native";
import DishCard from "../components/DishCard";
import Head from "../components/header";
import { api } from "../services/api"; // seu arquivo com api functions
import { Dish } from "../types";

export default function HomeScreen() {
  const router = useRouter();
  
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Busca todos os pratos da API
  useEffect(() => {
    api.getAllDishes() // você precisa criar essa função na sua api.ts
      .then((data) => setDishes(data))
      .catch(() => setError("Erro ao carregar pratos"))
      .finally(() => setLoading(false));
  }, []);

  const handlePressDish = (dish: Dish) => {
    router.push(`./(screens)/dish/${dish.id}`);
  };

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-gray-100">
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  if (error) {
    return (
      <View className="flex-1 items-center justify-center bg-gray-100">
        <Text>{error}</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-100 p-4">
      <Head />
      <ScrollView>
        {dishes.map((dish) => (
          <DishCard
            key={dish.id}
            dish={dish}
            onPress={handlePressDish}
          />
        ))}
      </ScrollView>
    </View>
  );
}
