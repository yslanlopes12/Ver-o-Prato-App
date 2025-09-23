import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { Dish } from "../../types";

interface DishCardProps {
  dish: Dish;
  onFavoritePress?: (dish: Dish) => void;
  isFavorite?: boolean;
}

const DishCard: React.FC<DishCardProps> = ({ 
  dish, 
  onFavoritePress, 
  isFavorite = false 
}) => {
  const [localFavorito, setLocalFavorito] = useState(isFavorite);

  const handleClicarFavorito = () => {
    const novoValor = !localFavorito;
    setLocalFavorito(novoValor);
    if (onFavoritePress) {
      onFavoritePress?.(dish);
    }
    
  };

  return (
    <View className="bg-white rounded-lg p-4 mb-4 shadow-sm">
      <View className="flex-row">
        {/* Imagem à esquerda */}
        <Image 
          source={{ 
            uri: dish.image || './assets/images/tacaca.jpeg'
          }}
          className="w-24 h-24 rounded-lg mr-4"
          resizeMode="cover"
          //defaultSource={require('../../assets/images/placeholder.png')} // Opcional
        />
        
        {/* Conteúdo à direita */}
        <View className="flex-1">
          <View className="flex-row justify-between items-start mb-1">
            <Text className="text-lg font-bold text-primary flex-1">
              {dish.title}
            </Text>
            {/*  Botão do coração favorito */}
            <TouchableOpacity 
              onPress={handleClicarFavorito}
              className="p-1"
            >
              <Ionicons 
                name={localFavorito ? "heart" : "heart-outline"} 
                size={20} 
                color={localFavorito ? "#EF4444" : "#9CA3AF"} 
              />
            </TouchableOpacity>
          </View>
          
          <Text className="text-gray-600 text-sm mb-2" numberOfLines={2}>
            {dish.description}
          </Text>
          
          <View className="flex-row left-40">
            <Text className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
              ⭐ {dish.rating || '4.5'}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default DishCard;