import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Image, Linking, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { dishesApi } from "../../../services/api";
import { Dish } from "../../../types";

export default function DishDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [dish, setDish] = useState<Dish | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setError("ID do prato não fornecido.");
      setIsLoading(false);
      return;
    }

    const fetchDish = async () => {
      try {
        const data = await dishesApi.getDishById(id);
        setDish(data);
      } catch (err) {
        setError("Não foi possível carregar os detalhes do prato.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchDish();
  }, [id]);

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (error || !dish) {
    return (
      <View className="flex-1 items-center justify-center bg-white p-4">
        <Text className="text-red-500 text-lg text-center">{error || "Prato não encontrado"}</Text>
        <TouchableOpacity onPress={() => router.back()} className="mt-4 p-2 bg-gray-200 rounded-lg">
          <Text>Voltar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-white">
      {/* Botão de Voltar */}
      <TouchableOpacity
        className="absolute top-12 left-4 z-10 bg-black/30 w-10 h-10 rounded-full items-center justify-center"
        onPress={() => router.replace('/')}
      >
        <Ionicons name="arrow-back" size={24} color="white" />
      </TouchableOpacity>

      <ScrollView>
        <Image
          source={{ uri: dish.imagem_url }}
          className="w-full h-80"
          resizeMode="cover"
        />

        <View className="p-6">
          <Text className="text-4xl pb-4 font-bold text-gray-900 mb-2">
            {dish.nome}
          </Text>
          <Text className="text-xl font-bold text-gray-800 mb-2">Origem</Text>
          <Text className="text-gray-600 text-lg mb-4">
            {dish.origem}
          </Text>

          <Text className="text-xl font-bold text-gray-800 mb-2">Descrição</Text>
          <Text className="text-gray-700 text-base mb-6">
            {dish.descricao}
          </Text>

          <Text className="text-xl font-bold text-gray-800 mb-2">Ingredientes Principais</Text>
          <Text className="text-gray-700 text-base mb-6">
            {dish.ingredientes}
          </Text>

          <TouchableOpacity
            className="bg-green-600 p-4 rounded-lg items-center justify-center mb-16"
            onPress={() => Linking.openURL(dish.receita_url)}
          >
            <Text className="text-white font-bold text-lg">Ver Receita Completa</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}