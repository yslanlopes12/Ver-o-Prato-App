import { useRouter } from "expo-router";
import React, { useEffect, useMemo, useState } from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import DishCard from "../../components/DishCard";
import Head from "../../components/header";
import { useLanguage } from "../../contexts/LanguageContext";
import { api } from "../../services/api";
import { Dish } from "../../types";

export default function CardapioScreen() {
  const router = useRouter();
  const { lang } = useLanguage();
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [filtered, setFiltered] = useState<Dish[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchDishes = async () => {
      try {
        const data = await api.getAllDishes();
        setDishes(data);
        setFiltered(data);
      } catch (err) {
        setError(lang === "en" ? "Could not load menu." : "Não foi possível carregar o cardápio.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchDishes();
  }, [lang]);

  useEffect(() => {
    const term = search.toLowerCase();
    if (!term) {
      setFiltered(dishes);
    } else {
      const f = dishes.filter((d) => {
        const fields = [
          d.nome,
          d.nome_en,
          d.descricao,
          d.descricao_en,
          d.ingredientes,
          d.ingredientes_en,
          d.origem,
          d.origem_en,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        return fields.includes(term);
      });
      setFiltered(f);
    }
  }, [search, dishes]);

  const handlePressDish = (dish: Dish) => {
    router.push(`/dish/${dish.id}`);
  };

  const strings = useMemo(
    () => ({
      title: lang === "en" ? "Menu" : "Cardápio",
      placeholder: lang === "en" ? "Search dishes..." : "Busque pratos...",
      error: lang === "en" ? "Could not load menu." : "Não foi possível carregar o cardápio.",
      noResults: lang === "en" ? "No dishes found." : "Nenhum prato encontrado.",
      noDesc: lang === "en" ? "No description available" : "Descrição indisponível",
    }),
    [lang]
  );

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
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <DishCard
            dish={item}
            onPress={() => handlePressDish(item)}
            showDescription
            descriptionText={lang === "en" ? item.descricao_en || item.descricao || strings.noDesc : item.descricao}
          />
        )}
        ListHeaderComponent={
          <Head
            title={strings.title}
            searchValue={search}
            onChangeSearch={setSearch}
            placeholder={strings.placeholder}
          />
        }
        ListEmptyComponent={
          <View className="p-6">
            <Text className="text-center text-gray-500">{strings.noResults}</Text>
          </View>
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 24 }}
      />
    </SafeAreaView>
  );
}
