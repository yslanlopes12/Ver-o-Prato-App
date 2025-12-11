import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useMemo, useState } from "react";
import { ActivityIndicator, Image, Linking, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { useLanguage } from "../../../contexts/LanguageContext";
import { api } from "../../../services/api";
import { Dish } from "../../../types";

export default function DishDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { lang } = useLanguage();
  const [dish, setDish] = useState<Dish | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const strings = useMemo(
    () => ({
      origin: lang === "en" ? "Origin" : "Origem",
      description: lang === "en" ? "Description" : "Descrição",
      ingredients: lang === "en" ? "Main Ingredients" : "Ingredientes Principais",
      recipeBtn: lang === "en" ? "View Full Recipe" : "Ver Receita Completa",
      back: lang === "en" ? "Back" : "Voltar",
      notFound: lang === "en" ? "Dish not found" : "Prato não encontrado",
      idMissing: lang === "en" ? "Dish ID not provided." : "ID do prato não fornecido.",
      loadError: lang === "en" ? "Could not load dish details." : "Não foi possível carregar os detalhes do prato.",
    }),
    [lang]
  );

  useEffect(() => {
    if (!id) {
      setError(strings.idMissing);
      setIsLoading(false);
      return;
    }

    const fetchDish = async () => {
      try {
        const data = await api.getDishById(id);
        setDish(data);
      } catch (err) {
        setError(strings.loadError);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDish();
  }, [id, strings.idMissing, strings.loadError]);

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
        <Text className="text-red-500 text-lg text-center">{error || (lang === "en" ? "Dish not found" : "Prato não encontrado")}</Text>
        <TouchableOpacity onPress={() => router.back()} className="mt-4 p-2 bg-gray-200 rounded-lg">
          <Text>{strings.back}</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const nome = lang === "en" ? dish.nome_en || dish.nome : dish.nome;
  const origem = lang === "en" ? dish.origem_en || dish.origem : dish.origem;
  const descricao = lang === "en" ? dish.descricao_en || dish.descricao : dish.descricao;
  const ingredientes = lang === "en" ? dish.ingredientes_en || dish.ingredientes : dish.ingredientes;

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
          source={{ uri: dish.imagem_url }}
          className="w-full h-80" 
          resizeMode="cover"
        />  

        <View className="p-6">
          <Text className="text-4xl pb-4 font-bold text-gray-900 mb-2">
            {nome}
          </Text>
           <Text className="text-xl font-bold text-gray-800 mb-2">{strings.origin}</Text>
          <Text className="text-gray-600 text-lg mb-4">
            {origem}
          </Text>

          <Text className="text-xl font-bold text-gray-800 mb-2">{strings.description}</Text>
          <Text className="text-gray-700 text-base mb-6">
            {descricao}
          </Text>

          <Text className="text-xl font-bold text-gray-800 mb-2">{strings.ingredients}</Text>
          <Text className="text-gray-700 text-base mb-6">
            {ingredientes}
          </Text>

          <TouchableOpacity 
            className="bg-green-600 p-4 rounded-lg items-center justify-center mb-16"
            onPress={() => Linking.openURL(dish.receita_url)}
          >
            <Text className="text-white font-bold text-lg">{strings.recipeBtn}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}
