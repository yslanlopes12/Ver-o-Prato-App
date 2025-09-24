import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import React from 'react';
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { Dish } from '../types/index';

const DishDetailScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { dish } = route.params as { dish: Dish };

  return (
    <View className="flex-1 bg-white">
      <TouchableOpacity 
        className="absolute top-12 left-4 z-10 bg-black/30 w-10 h-10 rounded-full items-center justify-center"
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="arrow-back" size={24} color="white" />
      </TouchableOpacity>

      <ScrollView>
        <Image 
          source={{ uri: dish.imagem_url || './assets/images/tacaca.jpeg' }}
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
            {dish.receita || 'Não informado'}
          </Text>
{/* 
          <Text className="text-xl font-bold mb-2">Valor Cultural:</Text>
          <Text className="text-gray-700 text-lg mb-6">
            {dish.valor_cultural || 'Não informado'}
          </Text>

          <Text className="text-xl font-bold mb-2">Informação Nutricional:</Text>
          <Text className="text-gray-700 text-lg">
            {dish.info_nutricional || 'Não informado'}
          </Text> */}
        </View>
      </ScrollView>
    </View>
  );
};

export default DishDetailScreen;