import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from './screens/contexts/AuthContext';

export default function WelcomeScreen() {
  const router = useRouter();
  const { enterAsGuest } = useAuth();

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Parte Superior (Vinho) */}
      <View className="flex-1 bg-[#6A0000] items-center justify-center">
        <View className="w-28 h-28 bg-white rounded-full items-center justify-center mb-4 border-4 border-white/50">
          <Ionicons name="restaurant-outline" size={60} color="#6A0000" />
        </View>
        <Text className="text-white text-5xl font-bold" style={{ fontFamily: 'sans-serif-condensed' }}>Ver-o-prato</Text>
      </View>

      {/* Parte Inferior (Branca) */}
      <View style={{ flex: 0.8 }} className="bg-white items-center justify-center p-8">
        <TouchableOpacity
          onPress={() => router.push('./register')}
          className="bg-[#6A0000] w-full py-4 rounded-xl items-center mb-5 shadow-md">
          <Text className="text-white text-lg font-semibold">Criar Conta</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => router.push('./login')}
          className="bg-[#6A0000] w-full py-4 rounded-xl items-center mb-5 shadow-md">
          <Text className="text-white text-lg font-semibold">Já tenho Conta</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={enterAsGuest}
          className="bg-gray-200 w-full py-4 rounded-xl items-center shadow-sm">
          <Text className="text-gray-700 text-lg font-semibold">Convidado</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}