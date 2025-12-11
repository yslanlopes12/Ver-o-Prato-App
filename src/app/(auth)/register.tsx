import { Link, useRouter } from "expo-router";
import React, { useState } from "react";
import { ActivityIndicator, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../../contexts/AuthContext";

export default function RegisterScreen() {
  const router = useRouter();
  const { register, loading } = useAuth();
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const handleRegister = async () => {
    try {
      await register(nome, email, senha);
      router.replace("/(tabs)/cardapio");
    } catch {
      // erro já tratado no contexto
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-100">
      <View className="flex-1">
        {/* Triângulos decorativos */}
        <View className="absolute top-0 left-0 w-0 h-0 border-l-[220px] border-l-[#520404] border-b-[160px] border-b-transparent" />
        <View className="absolute top-10 right-0 w-0 h-0 border-r-[140px] border-r-[#7a1f1f] border-b-[120px] border-b-transparent opacity-80" />
        <View className="absolute bottom-0 right-0 w-0 h-0 border-r-[220px] border-r-[#a73535] border-t-[200px] border-t-transparent opacity-70" />

        <View className="flex-1 justify-center px-8">
          <Text className="text-3xl font-bold text-[#520404] mb-8">Cadastro</Text>

          <Text className="text-gray-700 mb-2">Nome</Text>
          <TextInput
            className="bg-white rounded-xl px-4 py-3 mb-4 shadow-sm"
            placeholder="Seu nome"
            value={nome}
            onChangeText={setNome}
          />

          <Text className="text-gray-700 mb-2">E-mail</Text>
          <TextInput
            className="bg-white rounded-xl px-4 py-3 mb-4 shadow-sm"
            placeholder="seu@email.com"
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />

          <Text className="text-gray-700 mb-2">Senha</Text>
          <TextInput
            className="bg-white rounded-xl px-4 py-3 mb-6 shadow-sm"
            placeholder="mínimo 8 caracteres"
            secureTextEntry
            value={senha}
            onChangeText={setSenha}
          />

          <TouchableOpacity
            disabled={loading}
            onPress={handleRegister}
            className="bg-[#520404] rounded-xl py-4 items-center shadow-md"
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text className="text-white font-bold text-lg">Criar conta</Text>
            )}
          </TouchableOpacity>

          <View className="flex-row justify-center mt-6">
            <Text className="text-gray-700">Já tem conta? </Text>
            <Link href="/(auth)/login" className="text-[#520404] font-semibold">
              Entrar
            </Link>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
