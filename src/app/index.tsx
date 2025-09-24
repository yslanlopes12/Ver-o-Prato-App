import { useRouter } from "expo-router";
import { ScrollView, View } from "react-native";
import DishCard from "../components/DishCard";
import Head from "../components/header";
import { dishes } from "../data/dishes"; // seu “banco”
import { Dish } from "../types";

export default function HomeScreen() {
  const router = useRouter();

  const handlePressDish = (dish: Dish) => {
    // Navega para a rota dinâmica e passa o id como parâmetro
    router.push(`../src/screens/Dish/${dish.id}`);
  };

  return (
    <View className="flex-1 bg-gray-100 p-4">
      <Head/>
      <ScrollView>
        {dishes.map((dish) => (
          <DishCard
            key={dish.id}
            dish={dish}
            onPress={handlePressDish}
          />
        ))}
      </ScrollView>
    </View>
  );
}
