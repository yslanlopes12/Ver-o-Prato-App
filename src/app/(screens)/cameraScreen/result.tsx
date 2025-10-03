// app/result.tsx
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Prediction, ResultScreenParams } from '../../../types'; // Importando nossos tipos

export default function ResultScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<ResultScreenParams>();
  
  // Convertemos a string JSON de volta para um array de objetos
  const predictions: Prediction[] = params.predictions ? JSON.parse(params.predictions) : [];
  const photoUri = params.photoUri;

  const topPrediction = predictions?.[0];

  return (
    <SafeAreaView className="flex-1 bg-gray-100">
      <ScrollView>
        {photoUri && <Image source={{ uri: photoUri }} className="w-full h-96" />}
        
        <View className="p-6">
          <Text className="text-gray-600 text-lg">O prato parece ser...</Text>
          <Text className="text-5xl font-extrabold text-blue-600 my-2">
            {topPrediction ? topPrediction.tag : 'Desconhecido'}
          </Text>
          <Text className="text-gray-800 text-xl font-bold">
            Confiança: {topPrediction ? topPrediction.probability_percent : 0}%
          </Text>
          
          <View className="mt-8 p-4 bg-white rounded-lg shadow-md">
            <Text className="text-lg font-bold mb-3 text-gray-800">Outras possibilidades:</Text>
            {predictions?.slice(1).map((p, index) => (
              <View
                key={index}
                className="flex-row justify-between py-3 border-b border-gray-200">
                <Text className="text-base text-gray-700">{p.tag}</Text>

                <Text className="text-base font-bold text-gray-600">
                  {p.probability_percent}%
                </Text>
              </View>
            ))}
            {predictions?.length <= 1 && <Text className="text-gray-500">Nenhuma outra possibilidade encontrada.</Text>}
          </View>
          
          <TouchableOpacity
            onPress={() => router.back()} // Volta para a tela anterior (câmera)
            className="bg-blue-600 py-4 rounded-xl shadow-md mt-8 flex-row justify-center items-center">
            <Ionicons name="camera-outline" size={24} color="white" />
            <Text className="text-white font-bold text-lg ml-3">Escanear Outro Prato</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}