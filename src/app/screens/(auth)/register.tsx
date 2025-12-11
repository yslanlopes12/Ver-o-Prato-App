import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../../contexts/AuthContext';

export default function RegisterScreen() {
  const router = useRouter();
  const { register } = useAuth();

  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const MAX_PASSWORD_LENGTH = 72;

  const handleRegister = async () => {
    if (!nome || !email || !senha) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos.');
      return;
    }

    setIsLoading(true);
    const truncatedSenha = senha.slice(0, MAX_PASSWORD_LENGTH);

    try {
      await register({ nome, email, senha: truncatedSenha });
      Alert.alert('Sucesso', 'Cadastro realizado com sucesso!');
      router.push('/screens/(auth)/login'); // redireciona para login ou home
    } catch (error: any) {
      console.error(error);
      Alert.alert('Erro no Cadastro', error.message || 'Algo deu errado.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="h-40 bg-[#6A0000] items-center justify-center">
        <Text className="text-white text-4xl font-bold" style={{ fontFamily: 'sans-serif-condensed' }}>Ver-o-prato</Text>
      </View>
      <ScrollView className="p-8">
        <Text className="text-gray-600 mb-2 font-semibold">Nome:</Text>
        <TextInput
          value={nome}
          onChangeText={setNome}
          className="border border-gray-300 rounded-lg p-3 mb-4"
          placeholder="Coloque seu nome aqui"
        />

        <Text className="text-gray-600 mb-2 font-semibold">E-mail:</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          className="border border-gray-300 rounded-lg p-3 mb-4"
          placeholder="Coloque seu e-mail aqui"
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text className="text-gray-600 mb-2 font-semibold">Senha:</Text>
        <TextInput
          value={senha}
          onChangeText={setSenha}
          className="border border-gray-300 rounded-lg p-3 mb-4"
          placeholder="Coloque sua senha aqui"
          secureTextEntry
        />

        <View className="flex-row items-center my-4">
          <Text className="text-sm text-gray-500 ml-2">
            Concordo com os Termos de Serviço e Política de Privacidade.
          </Text>
        </View>

        <View className="flex-row justify-between mt-6">
          <TouchableOpacity
            onPress={() => router.back()}
            className="bg-gray-200 py-4 px-12 rounded-lg items-center"
          >
            <Text className="font-semibold text-gray-700">Voltar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleRegister}
            disabled={isLoading}
            className="bg-[#6A0000] py-4 px-12 rounded-lg items-center"
          >
            {isLoading
              ? <ActivityIndicator color="white" />
              : <Text className="text-white font-semibold">Criar</Text>
            }
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
