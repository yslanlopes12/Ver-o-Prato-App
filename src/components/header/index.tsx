import Icon from "@react-native-vector-icons/fontawesome";
import React from 'react';
import { StatusBar, Text, TextInput, View } from 'react-native';

const Header: React.FC = () => {
  return (
    <View className="px-4 pt-12 pb-4 bg-[#520404]">
      {/* Status Bar */}
      <StatusBar
        animated={true}
        backgroundColor="#520404"
        barStyle="dark-content"
      />
      
      <Text className="text-center text-3xl font-bold text-white mb-4">
        Ver-o-prato
      </Text>
      
      <View className="relative">
        <Icon
          name="search"
          size={18} 
          color="#9CA3AF" 
          style={{ position: 'absolute', left: 12, top: 10, zIndex: 1 }} 
        /> 
        <TextInput
          className="bg-white rounded-lg pl-10 pr-4 py-2 text-gray-800 text-base"
          placeholder="Search here..."
          placeholderTextColor="#9CA3AF"
        />
      </View>
    </View>
  );
};

export default Header;