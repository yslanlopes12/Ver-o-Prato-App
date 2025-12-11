import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Image, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLanguage } from "../../contexts/LanguageContext";
import { useFavorites } from "../../contexts/FavoritesContext";
import { api } from "../../services/api";
import { Dish } from "../../types";

export default function CulturaScreen() {
  const router = useRouter();
  const { lang } = useLanguage();
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDishes = async () => {
      try {
        const data = await api.getAllDishes();
        setDishes(data);
      } catch (err) {
        setError(lang === "en" ? "Could not load dishes." : "Não foi possível carregar os pratos.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchDishes();
  }, [lang]);

  const handlePressDish = (dish: Dish) => {
    router.push({ pathname: "/(screens)/cultura/[id]", params: { id: dish.id.toString() } });
  };

  if (isLoading) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-gray-100">
        <ActivityIndicator size="large" color="#520404" />
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-gray-100 px-4">
        <Text className="text-red-500 text-center">{error}</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-100">
      <View className="flex-row justify-between items-center px-4 pt-6 pb-2">
        <Text className="text-3xl font-bold text-[#520404]">{lang === "en" ? "Culture" : "Cultura"}</Text>
        <TouchableOpacity onPress={() => router.push("/(tabs)/cardapio")}>
          <Text className="text-[#520404] font-semibold">{lang === "en" ? "Menu" : "Cardápio"}</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={dishes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => {
          const fav = isFavorite(item.id.toString());
          return (
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => handlePressDish(item)}
              className="bg-white rounded-2xl p-3 mb-4 shadow-sm"
            >
              <View className="relative">
                <Image source={{ uri: item.imagem_url }} className="w-full h-48 rounded-xl" resizeMode="cover" />
                <TouchableOpacity
                  onPress={() => (fav ? removeFavorite(item.id.toString()) : addFavorite(item.id.toString()))}
                  className="absolute top-3 right-3 bg-white/80 w-10 h-10 rounded-full items-center justify-center"
                  activeOpacity={0.7}
                >
                  <Ionicons
                    name={fav ? "heart" : "heart-outline"}
                    size={24}
                    color={fav ? "#E11D48" : "#9CA3AF"}
                  />
                </TouchableOpacity>
              </View>
              <View className="mt-3">
                <Text className="text-xl font-bold text-gray-900">{item.nome}</Text>
                <Text className="text-gray-600">{lang === "en" ? "Region: North" : "Região: Norte"}</Text>
              </View>
            </TouchableOpacity>
          );
        }}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}
