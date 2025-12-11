import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../contexts/AuthContext';

export default function RegisterScreen() {
  const router = useRouter();
  const { register } = useAuth();
  
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [cpf, setCpf] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async () => {
    if (!nome || !email || !senha || !cpf) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos.');
      return;
    }
    setIsLoading(true);
    try {
      // A API espera 'senha', mas seu modelo User pode ter 'password'
      await register({ nome, email, senha, cpf });
      // O AuthContext e o _layout cuidarão do redirecionamento
    } catch (error: any) {
      Alert.alert('Erro no Cadastro', error.message);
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
        <TextInput value={nome} onChangeText={setNome} className="border border-gray-300 rounded-lg p-3 mb-4" placeholder="Coloque seu nome aqui" />
        
        <Text className="text-gray-600 mb-2 font-semibold">E-mail:</Text>
        <TextInput value={email} onChangeText={setEmail} className="border border-gray-300 rounded-lg p-3 mb-4" placeholder="Coloque seu e-mail aqui" keyboardType="email-address" autoCapitalize="none" />

        <Text className="text-gray-600 mb-2 font-semibold">Senha:</Text>
        <TextInput value={senha} onChangeText={setSenha} className="border border-gray-300 rounded-lg p-3 mb-4" placeholder="Coloque sua senha aqui" secureTextEntry />

        <Text className="text-gray-600 mb-2 font-semibold">CPF:</Text>
        <TextInput value={cpf} onChangeText={setCpf} className="border border-gray-300 rounded-lg p-3 mb-6" placeholder="Coloque seu CPF aqui" keyboardType="numeric" />

        {/* Adicionar Checkbox aqui */}
        <View className="flex-row items-center my-4">
           <Text className="text-sm text-gray-500 ml-2">Concordo com os Termos de Serviço e Política de Privacidade.</Text>
        </View>

        <View className="flex-row justify-between mt-6">
           <TouchableOpacity onPress={() => router.back()} className="bg-gray-200 py-4 px-12 rounded-lg items-center">
              <Text className="font-semibold text-gray-700">Voltar</Text>
           </TouchableOpacity>
           <TouchableOpacity onPress={handleRegister} disabled={isLoading} className="bg-[#6A0000] py-4 px-12 rounded-lg items-center">
              {isLoading ? <ActivityIndicator color="white" /> : <Text className="text-white font-semibold">Criar</Text>}
           </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}