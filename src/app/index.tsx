// app/welcome.tsx
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Alert, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../contexts/AuthContext";

export default function WelcomeScreen() {
  const router = useRouter();
  const { enterAsGuest, authState } = useAuth();

  const handleGuest = async () => {
    try {
      await enterAsGuest();
      // Aguarda um pouco para garantir que o contexto foi atualizado
      setTimeout(() => {
        router.replace("/");
      }, 100);
    } catch (error) {
      Alert.alert("Erro", "Não foi possível entrar como convidado.");
    }
  };

  // Se já estiver autenticado, redireciona
  React.useEffect(() => {
    if (authState.authenticated || authState.isGuest) {
      router.replace("/screens/(homescreen)");
    }
  }, [authState, router]);

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Parte Superior (Vinho) */}
      <View className="flex-1 bg-[#6A0000] items-center justify-center">
        <View className="w-28 h-28 bg-white rounded-full items-center justify-center mb-4 border-4 border-white/50">
          <Ionicons name="restaurant-outline" size={60} color="#6A0000" />
        </View>
        <Text
          className="text-white text-5xl font-bold"
          style={{ fontFamily: "sans-serif-condensed" }}
        >
          Ver-o-prato
        </Text>
        <Text className="text-white/80 text-lg mt-4">
          Descubra pratos incríveis
        </Text>
      </View>

      {/* Parte Inferior (Branca) */}
      <View
        style={{ flex: 0.8 }}
        className="bg-white items-center justify-center p-8"
      >
        {/* Comentado para protótipo apenas com convidado */}
        {/*
        <TouchableOpacity
          onPress={() => router.push("/screens/(auth)/register")}
          className="bg-[#6A0000] w-full py-4 rounded-xl items-center mb-5 shadow-md"
        >
          <Text className="text-white text-lg font-semibold">Criar Conta</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.push("/screens/(auth)/login")}
          className="bg-[#6A0000] w-full py-4 rounded-xl items-center mb-5 shadow-md"
        >
          <Text className="text-white text-lg font-semibold">
            Já tenho Conta
          </Text>
        </TouchableOpacity>
        */}

        <TouchableOpacity
          onPress={handleGuest}
          className="bg-gray-200 w-full py-4 rounded-xl items-center shadow-sm mb-4"
          activeOpacity={0.7}
        >
          <Text className="text-gray-700 text-lg font-semibold">Entrar como Convidado</Text>
          <Text className="text-gray-500 text-sm mt-1">
            Experimente sem criar conta
          </Text>
        </TouchableOpacity>

        <Text className="text-gray-400 text-center text-sm mt-4">
          Como convidado, você pode favoritar pratos e explorar todas as funcionalidades
        </Text>
      </View>
    </SafeAreaView>
  );
}