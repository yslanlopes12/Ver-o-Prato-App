import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { ActivityIndicator, Animated, Dimensions, Image, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLanguage } from "../../../contexts/LanguageContext";
import { useAuth } from "../../../contexts/AuthContext";
import { api, votesApi } from "../../../services/api";
import { Dish } from "../../../types";

const { width } = Dimensions.get("window");

export default function CulturaDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { lang } = useLanguage();
  const { user } = useAuth();
  const [dish, setDish] = useState<Dish | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedVote, setSelectedVote] = useState<number>(0);
  const [locked, setLocked] = useState(false);
  const scrollY = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const fetchDish = async () => {
      if (!id) {
        setError(lang === "en" ? "Dish id not provided." : "ID do prato não fornecido.");
        setLoading(false);
        return;
      }
      try {
        const data = await api.getDishById(id);
        setDish(data);
        if (user?.id && data?.id) {
          try {
            const voto = await votesApi.getUserVote(user.id, data.id.toString());
            if (voto?.rating) {
              setSelectedVote(voto.rating);
              setLocked(true);
            }
          } catch (e) {
            console.error("Falha ao buscar voto do usuário", e);
          }
        }
      } catch (e) {
        setError(lang === "en" ? "Could not load dish." : "Não foi possível carregar o prato.");
      } finally {
        setLoading(false);
      }
    };
    fetchDish();
  }, [id, lang, user?.id]);

  const strings = useMemo(
    () => ({
      back: lang === "en" ? "Back" : "Voltar",
      region: lang === "en" ? "Region" : "Região",
      regionValue: lang === "en" ? "North" : "Norte",
      descriptionTitle: lang === "en" ? "Description" : "Descrição",
      historyTitle: lang === "en" ? "Origin history" : "História de origem",
      changeVote: lang === "en" ? "Change vote" : "Mudar voto",
      votesLabel: lang === "en" ? "Votes" : "Corações",
      fallbackDesc:
        lang === "en"
          ? "Tacacá is an indigenous dish from the Amazon, made with tucupi, tapioca gum, dried shrimp and jambu."
          : "Tacacá é um prato indígena da Amazônia, feito com tucupi, goma de tapioca, camarão seco e jambu.",
      fallbackHistory:
        lang === "en"
          ? "The earliest known writing about tacacá dates to the 16th century by Abbeville, describing indigenous food practices."
          : "O primeiro escrito conhecido sobre tacacá data do século XVI por Abbeville, descrevendo práticas alimentares indígenas.",
    }),
    [lang]
  );

  const onSelectVote = async (value: number) => {
    if (!user?.id || !dish?.id) return;
    if (locked) return;
    setSelectedVote(value);
    setLocked(true);
    try {
      await votesApi.vote(user.id, dish.id.toString(), value);
    } catch (e) {
      console.error("Falha ao enviar voto", e);
    }
  };

  const opacity = scrollY.interpolate({
    inputRange: [0, 200],
    outputRange: [1, 0],
    extrapolate: "clamp",
  });

  if (loading) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator size="large" color="#520404" />
      </SafeAreaView>
    );
  }

  if (error || !dish) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-white p-6">
        <Text className="text-red-500 text-center">{error || "Prato não encontrado"}</Text>
        <TouchableOpacity onPress={() => router.back()} className="mt-4 px-4 py-2 bg-gray-200 rounded-xl">
          <Text>{strings.back}</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <Animated.ScrollView
        scrollEventThrottle= {16}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], { useNativeDriver: true })}
      >
        <View className="bg-white">
          <Animated.Image
            source={{ uri: dish.imagem_url }}
            style={{ width, height: 280, opacity }}
            resizeMode="cover"
          />

          <TouchableOpacity
            onPress={() => router.back()}
            className="absolute top-12 left-4 bg-black/40 w-10 h-10 rounded-full items-center justify-center"
          >
            <Ionicons name="arrow-back" size={22} color="white" />
          </TouchableOpacity>

          <View className="p-6">
            <Text className="text-3xl font-bold text-gray-900 mb-2">{dish.nome}</Text>
            <View className="flex-row items-center justify-between mb-3">
              <Text className="text-gray-700 mr-3">
                {strings.region}: {strings.regionValue}
              </Text>
              <View className="flex-row items-center">
                {[1, 2, 3, 4, 5].map((num) => (
                  <TouchableOpacity
                    key={num}
                    onPress={() => onSelectVote(num)}
                    disabled={locked}
                    className="mr-1"
                  >
                    <Ionicons
                      name={num <= selectedVote ? "heart" : "heart-outline"}
                      size={22}
                      color={num <= selectedVote ? "#E11D48" : "#9CA3AF"}
                    />
                  </TouchableOpacity>
                ))}
                <Text className="text-gray-600 ml-2">{selectedVote}/5</Text>
              </View>
            </View>

            <TouchableOpacity
              onPress={() => setLocked(false)}
              className="bg-[#520404] rounded-xl py-3 px-4 self-start mb-4"
            >
              <Text className="text-white font-bold">{strings.changeVote}</Text>
            </TouchableOpacity>

            <View className="h-0.5 bg-[#520404] opacity-70 mb-4" />

            <Text className="text-xl font-semibold text-gray-900 mb-2">{strings.descriptionTitle}</Text>
            <Text className="text-gray-700 leading-6 mb-4">
              {lang === "en" ? strings.fallbackDesc : dish.descricao || strings.fallbackDesc}
            </Text>

            <Text className="text-xl font-semibold text-gray-900 mb-2">{strings.historyTitle}</Text>
            <Text className="text-gray-700 leading-6 mb-8">
              {lang === "en"
                ? "The earliest known writing about tacacá dates to the 16th century by Abbeville, describing indigenous food practices. The word tacacá likely comes from Nheengatu."
                : "O primeiro escrito que se tem notícia acerca do tacacá, ocorre no século XVI pelo padre capuchinho Abbeville em sua descrição das práticas alimentares indígenas (Câmara Cascudo, 2004: 135). A palavra tacacá provém certamente do nheengatu ou língua geral, o tupi veicular da Amazônia."}
            </Text>
          </View>
        </View>
      </Animated.ScrollView>
    </SafeAreaView>
  );
}
