import Icon from "@react-native-vector-icons/fontawesome";
import React from "react";
import { StatusBar, Text, TextInput, View } from "react-native";

interface HeaderProps {
  title?: string;
  searchValue?: string;
  onChangeSearch?: (text: string) => void;
  placeholder?: string;
}

const Header: React.FC<HeaderProps> = ({ title = "Ver-o-prato", searchValue, onChangeSearch, placeholder = "Search..." }) => {
  return (
    <View className="left-0 p-12 pt-12 bg-[#520404]">
      <StatusBar animated backgroundColor="#520404" barStyle="dark-content" />

      <Text className="text-center text-2xl font-bold text-white mb-4">{title}</Text>

      <View className="relative">
        <Icon name="search" size={16} color="#9CA3AF" style={{ position: "absolute", left: 12, top: 7, zIndex: 1 }} />
        <TextInput
          className="bg-white rounded-lg pl-10 pr-4 py-2 text-gray-800 text-base"
          placeholder={placeholder}
          placeholderTextColor="#9CA3AF"
          value={searchValue}
          onChangeText={onChangeSearch}
        />
      </View>
    </View>
  );
};

export default Header;
