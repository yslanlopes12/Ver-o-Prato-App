//Aqui vai abrir quando alguém clicar em algum prato
import { Ionicons } from '@expo/vector-icons';
import { RouteProp, useRoute } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Image,
    ScrollView,
    Share,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { api } from '../services/api';
import { Dish } from '../types';

type RootStackParamList = {
  DishDetail: { dishId: number };
};

const DishDetailScreen: React.FC = () => {
  const route = useRoute<RouteProp<RootStackParamList, 'DishDetail'>>();
  const { dishId } = route.params;
  
  const [dish, setDish] = useState<Dish | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadDish();
  }, [prato_id]);

  const loadDish = async () => {
    try {
      setLoading(true);
      const dishData = await api.getDishById(dishId);
      setDish(dishData);
    } catch (err) {
      setError('Erro ao carregar detalhes do prato');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Confira este delicioso ${dish?.title}: ${dish?.description}`,
        title: dish?.title,
      });
    } catch (error) {
      console.error('Erro ao compartilhar:', error);
    }
  };

  const renderSpicyLevel = (level?: number) => {
    if (!level) return null;
    
    return (
      <View className="flex-row items-center mt-1">
        <Text className="text-gray-600 mr-2">Picante:</Text>
        {[...Array(5)].map((_, i) => (
          <Ionicons 
            key={i}
            name="flame" 
            size={16} 
            color={i < level ? "#EF4444" : "#D1D5DB"} 
          />
        ))}
      </View>
    );
  };

  const renderRating = (rating?: number) => {
    if (!rating) return null;
    
    return (
      <View className="flex-row items-center">
        <Ionicons name="star" size={16} color="#FBBF24" />
        <Text className="text-gray-700 ml-1">{rating.toFixed(1)}</Text>
      </View>
    );
  };

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <ActivityIndicator size="large" color="#10b981" />
        <Text className="mt-4 text-gray-600">Carregando detalhes...</Text>
      </View>
    );
  }

  if (error || !dish) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <Ionicons name="sad-outline" size={64} color="#9CA3AF" />
        <Text className="text-lg text-gray-600 mt-4">{error || 'Prato não encontrado'}</Text>
        <TouchableOpacity 
          className="bg-primary mt-4 px-6 py-3 rounded-full"
          onPress={loadDish}
        >
          <Text className="text-white font-semibold">Tentar novamente</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-white">
      {/* Imagem do prato */}
      <Image 
        source={{ 
          uri: dish.image || './assets/images/tacaca.jpeg'
        }}
        className="w-full h-64"
        resizeMode="cover"
        defaultSource={require('../assets/images/tacaca.jpeg')}
      />
      
      {/* Botão de voltar e compartilhar */}
      <View className="absolute top-12 left-4 right-4 flex-row justify-between">
        <TouchableOpacity 
          className="bg-black/30 w-10 h-10 rounded-full items-center justify-center"
          onPress={() => {/* Navegação voltar */}}
        >
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        
        <TouchableOpacity 
          className="bg-black/30 w-10 h-10 rounded-full items-center justify-center"
          onPress={handleShare}
        >
          <Ionicons name="share-social" size={20} color="white" />
        </TouchableOpacity>
      </View>

      {/* Conteúdo */}
      <View className="p-6">
        {/* Título e avaliação */}
        <View className="flex-row justify-between items-start mb-4">
          <Text className="text-3xl font-bold text-gray-900 flex-1 mr-4">
            {dish.title}
          </Text>
          {renderRating(dish.rating)}
        </View>

        {/* Descrição */}
        <Text className="text-gray-600 text-lg leading-7 mb-6">
          {dish.description}
        </Text>

        {/* Informações em cards */}
        <View className="flex-row flex-wrap -mx-2 mb-6">
          {dish.preparation_time && (
            <View className="px-2 mb-4 w-1/2">
              <View className="bg-gray-50 p-4 rounded-lg">
                <Ionicons name="time-outline" size={24} color="#6B7280" />
                <Text className="text-gray-600 mt-2">Preparo</Text>
                <Text className="text-gray-900 font-semibold">{dish.preparation_time} min</Text>
              </View>
            </View>
          )}

          {dish.serving_size && (
            <View className="px-2 mb-4 w-1/2">
              <View className="bg-gray-50 p-4 rounded-lg">
                <Ionicons name="people-outline" size={24} color="#6B7280" />
                <Text className="text-gray-600 mt-2">Porções</Text>
                <Text className="text-gray-900 font-semibold">{dish.serving_size}</Text>
              </View>
            </View>
          )}

          {dish.calories && (
            <View className="px-2 mb-4 w-1/2">
              <View className="bg-gray-50 p-4 rounded-lg">
                <Ionicons name="flame-outline" size={24} color="#6B7280" />
                <Text className="text-gray-600 mt-2">Calorias</Text>
                <Text className="text-gray-900 font-semibold">{dish.calories} kcal</Text>
              </View>
            </View>
          )}

          {dish.category && (
            <View className="px-2 mb-4 w-1/2">
              <View className="bg-gray-50 p-4 rounded-lg">
                <Ionicons name="restaurant-outline" size={24} color="#6B7280" />
                <Text className="text-gray-600 mt-2">Categoria</Text>
                <Text className="text-gray-900 font-semibold">{dish.category}</Text>
              </View>
            </View>
          )}
        </View>

        {/* Ingredientes */}
        {dish.ingredients && dish.ingredients.length > 0 && (
          <View className="mb-6">
            <Text className="text-xl font-bold text-gray-900 mb-4">Ingredientes</Text>
            <View className="bg-gray-50 rounded-lg p-4">
              {dish.ingredients.map((ingredient, index) => (
                <View key={index} className="flex-row items-center py-2 border-b border-gray-200 last:border-b-0">
                  <Ionicons name="checkmark-circle" size={20} color="#10B981" />
                  <Text className="text-gray-700 ml-3 text-lg">{ingredient}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Nível de picância */}
        {renderSpicyLevel(dish.spicy_level)}

        {/* Botão de ação */}
        <TouchableOpacity className="bg-primary py-4 rounded-full mt-4">
          <Text className="text-white text-center text-lg font-semibold">
            Fazer Pedido
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default DishDetailScreen;