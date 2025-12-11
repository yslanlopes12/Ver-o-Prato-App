import { Stack } from "expo-router";
import { View } from "react-native";
import { LanguageProvider } from "../contexts/LanguageContext";
import { AuthProvider } from "../contexts/AuthContext";
import { FavoritesProvider } from "../contexts/FavoritesContext";
import "../styles/global.css";

export default function RootLayout() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <FavoritesProvider>
          <View className="flex-1">
            <Stack
              screenOptions={{
                headerShown: false,
                contentStyle: { backgroundColor: "#F2F2F2" },
              }}
            />
          </View>
        </FavoritesProvider>
      </AuthProvider>
    </LanguageProvider>
  );
}
