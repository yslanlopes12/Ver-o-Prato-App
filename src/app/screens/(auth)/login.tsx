import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../contexts/AuthContext';

export default function LoginScreen() {
    const router = useRouter();
    const { login } = useAuth();
    
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = async () => {
      if (!email || !senha) {
        Alert.alert('Erro', 'Por favor, preencha e-mail e senha.');
        return;
      }
      setIsLoading(true);
      try {
        await login(email, senha);
        // O AuthContext e o _layout cuidarão do redirecionamento para a home
      } catch (error: any) {
        Alert.alert('Erro no Login', error.message);
      } finally {
        setIsLoading(false);
      }
    };

    return (
        <SafeAreaView className="flex-1 bg-white">
            <View className="h-1/2 bg-[#6A0000] items-center justify-center">
                <View className="w-28 h-28 bg-white rounded-full items-center justify-center mb-4 border-4 border-white/50">
                    <Ionicons name="restaurant-outline" size={60} color="#6A0000" />
                </View>
                <Text className="text-white text-5xl font-bold" style={{ fontFamily: 'sans-serif-condensed' }}>Ver-o-prato</Text>
            </View>
            <View className="p-8 mt-4">
                <Text className="text-gray-600 mb-2 font-semibold">E-mail:</Text>
                <TextInput value={email} onChangeText={setEmail} className="border border-gray-300 rounded-lg p-3 mb-4" placeholder="Coloque seu e-mail aqui" keyboardType="email-address" autoCapitalize="none" />
                
                <Text className="text-gray-600 mb-2 font-semibold">Senha:</Text>
                <TextInput value={senha} onChangeText={setSenha} className="border border-gray-300 rounded-lg p-3 mb-4" placeholder="Coloque sua senha aqui" secureTextEntry />
                
                <TouchableOpacity>
                   <Text className="text-blue-500 text-right mb-8">Esqueci minha senha?</Text>
                </TouchableOpacity>

                <View className="flex-row justify-between">
                    <TouchableOpacity onPress={() => router.back()} className="bg-gray-200 py-4 px-12 rounded-lg items-center">
                        <Text className="font-semibold text-gray-700">Voltar</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={handleLogin} disabled={isLoading} className="bg-[#6A0000] py-4 px-12 rounded-lg items-center">
                        {isLoading ? <ActivityIndicator color="white" /> : <Text className="text-white font-semibold">Entrar</Text>}
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
}