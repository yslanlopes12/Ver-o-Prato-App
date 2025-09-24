import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { Dish } from "../../types";

interface DishCardProps {
  dish: Dish;
  onPress?: (dish: Dish) => void;
}

const DishCard: React.FC<DishCardProps> = ({ dish, onPress }) => {
  const [localFavorito, setLocalFavorito] = useState(false);

  const handleClicarFavorito = () => {
    setLocalFavorito(!localFavorito);
  };

  // Corrige o erro dos ingredientes
  const getIngredientesFormatados = () => {
    if (!dish.receita) return 'Ingredientes não disponíveis';
    return dish.receita.split(',').slice(0, 3).join(', ');
  };

  return (
    <TouchableOpacity 
      className="bg-white rounded-lg p-4 mb-4 shadow-sm"
      onPress={() => onPress?.(dish)}
      activeOpacity={0.7}
    >
      <View className="flex-row">
        <Image 
          source={{ 
            uri: dish.imagem_url || './assets/images/tacaca.jpeg'
          }}
          className="w-24 h-24 rounded-lg mr-4"
          resizeMode="cover"
        />
        
        <View className="flex-1">
          <View className="flex-row justify-between items-start mb-1">
            <Text className="text-lg font-bold text-primary flex-1 mr-2">
              {dish.nome}
            </Text>
            
            <TouchableOpacity onPress={handleClicarFavorito}>
              <Ionicons 
                name={localFavorito ? "heart" : "heart-outline"} 
                size={20} 
                color={localFavorito ? "#EF4444" : "#9CA3AF"} 
              />
            </TouchableOpacity>
          </View>
          
          <Text className="text-gray-500 text-sm mb-1">
            {dish.rating}
          </Text>
          
          <Text className="text-gray-600 text-sm mb-2" numberOfLines={2}>
            {getIngredientesFormatados()}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default DishCard;