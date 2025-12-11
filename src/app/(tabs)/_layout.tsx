import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { useLanguage } from "../../contexts/LanguageContext";

export default function TabsLayout() {
  const { lang } = useLanguage();
  const labels =
    lang === "en"
      ? { cardapio: "Menu", camera: "Camera", cultura: "Culture", perfil: "Profile" }
      : { cardapio: "Cardápio", camera: "Câmera", cultura: "Cultura", perfil: "Perfil" };

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#520404",
        tabBarInactiveTintColor: "#9CA3AF",
      }}
    >
      <Tabs.Screen
        name="cardapio"
        options={{
          title: labels.cardapio,
          tabBarIcon: ({ color, size }) => <Ionicons name="restaurant" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="camera"
        options={{
          title: labels.camera,
          tabBarIcon: ({ color, size }) => <Ionicons name="camera" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="cultura"
        options={{
          title: labels.cultura,
          tabBarIcon: ({ color, size }) => <Ionicons name="color-palette" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="perfil"
        options={{
          title: labels.perfil,
          tabBarIcon: ({ color, size }) => <Ionicons name="person-circle" size={size} color={color} />,
        }}
      />
    </Tabs>
  );
}
