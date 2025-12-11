// components/header.tsx
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, StatusBar, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../../contexts/AuthContext';

const Header: React.FC = () => {
  const [searchText, setSearchText] = useState('');
  const { authState, logout } = useAuth();
  const router = useRouter();

  const handleSearch = () => {
    // Implemente a lógica de busca aqui
    if (searchText.trim()) {
      console.log('Buscando por:', searchText);
      // router.push(`/search?q=${searchText}`);
    }
  };

  const handleExitGuest = () => {
    if (authState.isGuest) {
      Alert.alert(
        "Sair do modo convidado",
        "Deseja sair do modo convidado? Seus favoritos serão mantidos.",
        [
          { text: "Cancelar", style: "cancel" },
          {
            text: "Sair",
            onPress: async () => {
              await logout();
              router.replace('/');
            }
          }
        ]
      );
    }
  };

  return (
    <View className="bg-[#520404] pt-12 pb-4 px-4">
      {/* Status Bar */}
      <StatusBar
        animated={true}
        backgroundColor="#520404"
        barStyle="light-content"
      />

      {/* Título e Indicador de Convidado */}
      <View className="flex-row justify-between items-center mb-4">
        <Text className="text-2xl font-bold text-white">
          Ver-o-prato
        </Text>

        {authState.isGuest && (
          <TouchableOpacity
            onPress={handleExitGuest}
            className="flex-row items-center bg-yellow-100 px-3 py-1 rounded-full"
            activeOpacity={0.7}
          >
            <Ionicons name="person-outline" size={14} color="#D97706" />
            <Text className="text-yellow-800 text-xs ml-1 font-medium">
              Convidado
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Barra de Busca */}
      <View className="relative">
        <Ionicons
          name="search"
          size={20}
          color="#9CA3AF"
          style={{
            position: 'absolute',
            left: 12,
            top: 10,
            zIndex: 1
          }}
        />
        <TextInput
          className="bg-white rounded-lg pl-12 pr-4 py-3 text-gray-800 text-base"
          placeholder="Buscar pratos..."
          placeholderTextColor="#9CA3AF"
          value={searchText}
          onChangeText={setSearchText}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
        />
        {searchText.length > 0 && (
          <TouchableOpacity
            onPress={() => setSearchText('')}
            className="absolute right-3 top-3"
          >
            <Ionicons name="close-circle" size={18} color="#9CA3AF" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default Header;