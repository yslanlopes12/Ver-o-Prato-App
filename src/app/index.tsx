import React from 'react';
import { ScrollView, View } from 'react-native';
import DishCard from '../components/DishCard';
import Header from '../components/header';
import { dishes } from '../data/dishes';

export default function HomeScreen() {
  return (
    <View className="flex-1 bg-secondary">
      <Header />
      <ScrollView className="px-4 pt-4">
        {dishes.map(dish => (
          <DishCard key={dish.id} dish={dish} />
        ))}
      </ScrollView>
    </View>
  );
}