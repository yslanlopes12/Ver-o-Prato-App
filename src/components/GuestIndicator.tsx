// components/GuestIndicator.tsx
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Alert, Text, TouchableOpacity } from 'react-native';
import { useAuth } from '../contexts/AuthContext';

export default function GuestIndicator() {
    const { authState, logout } = useAuth();
    const router = useRouter();

    if (!authState.isGuest) return null;

    const handleExitGuest = () => {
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
    };

    return (
        <TouchableOpacity
            onPress={handleExitGuest}
            className="flex-row items-center bg-yellow-100 px-4 py-2 mx-4 my-2 rounded-lg border border-yellow-300"
            activeOpacity={0.7}
        >
            <Ionicons name="person-outline" size={16} color="#D97706" />
            <Text className="text-yellow-800 text-sm ml-2 font-medium">
                Modo Convidado
            </Text>
            <Text className="text-yellow-600 text-xs ml-2">
                (Toque para sair)
            </Text>
        </TouchableOpacity>
    );
}