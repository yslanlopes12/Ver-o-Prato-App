import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { useFavorites } from "../../contexts/FavoritesContext";
import { useLanguage } from "../../contexts/LanguageContext";
import { Dish } from "../../types";

interface DishCardProps {
  dish: Dish;
  onPress?: (dish: Dish) => void;
  showDescription?: boolean;
  descriptionText?: string;
}

const DishCard: React.FC<DishCardProps> = ({ dish, onPress, showDescription = true, descriptionText }) => {
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const { lang } = useLanguage();
  const fav = isFavorite(dish.id.toString());

  const nome = lang === "en" ? dish.nome_en || dish.nome : dish.nome;
  const origem = lang === "en" ? dish.origem_en || dish.origem : dish.origem;
  const desc =
    descriptionText ||
    (lang === "en"
      ? dish.descricao_en || dish.descricao || dish.ingredientes_en || dish.ingredientes
      : dish.descricao || dish.ingredientes_en || dish.ingredientes) ||
    (lang === "en" ? "No description available" : "Descrição indisponível");

  return (
    <TouchableOpacity
      className="bg-white rounded-lg p-4 mb-4 shadow-sm flex-1"
      onPress={() => onPress?.(dish)}
      activeOpacity={0.7}
    >
      <View className="flex-row items-center">
        <Image source={{ uri: dish.imagem_url }} className="w-40 h-36 rounded-lg mr-4" resizeMode="cover" />

        <View className="flex-1">
          <View className="flex-row justify-between items-start mb-1">
            <Text className="text-lg font-bold text-gray-800 flex-1 mr-2" numberOfLines={2}>
              {nome}
            </Text>

            <TouchableOpacity
              onPress={() => (fav ? removeFavorite(dish.id.toString()) : addFavorite(dish.id.toString()))}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Ionicons name={fav ? "heart" : "heart-outline"} size={24} color={fav ? "#EF4444" : "#9CA3AF"} />
            </TouchableOpacity>
          </View>

          <Text className="text-gray-500 text-sm mb-2 font-semibold" numberOfLines={1} ellipsizeMode="tail">
            {origem}
          </Text>

          {showDescription && (
            <Text className="text-gray-600 text-sm" numberOfLines={2}>
              {desc}
            </Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default DishCard;
