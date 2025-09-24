import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { api } from "../../../services/api"; // seu arquivo com api.getDishById
import { Dish } from "../../../types";


export default function DishDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  
  const [dish, setDish] = useState<Dish | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    api.getDishById(id)
      .then((data) => setDish(data))
      .catch((err) => setError("Erro ao carregar prato"))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  if (error || !dish) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <Text>{error || "Prato não encontrado"}</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-white">
      <TouchableOpacity
        className="absolute top-12 left-4 z-10 bg-black/30 w-10 h-10 rounded-full items-center justify-center"
        onPress={() => router.replace('/')}
      >
        <Ionicons name="arrow-back" size={24} color="white" />
      </TouchableOpacity>

      <ScrollView>
        <Image
          source={{ uri: dish.imagem_url || "./assets/images/tacaca.jpeg" }}
          className="w-full h-64"
          resizeMode="cover"
        />

        <View className="p-6">
          <Text className="text-3xl font-bold text-gray-900 mb-2">
            {dish.nome}
          </Text>

          <Text className="text-gray-600 text-lg mb-4">
            Origem: {dish.rating}
          </Text>

          <Text className="text-xl font-bold mb-2">Receita:</Text>
          <Text className="text-gray-700 text-lg mb-6">
            {dish.receita || "Não informado"}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}
