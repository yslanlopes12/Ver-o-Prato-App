import Icon from "@react-native-vector-icons/fontawesome";
import React from 'react';
import { StatusBar, Text, TextInput, View } from 'react-native';

const Header: React.FC = () => {
  return (
    <View style="" className=" left-0 scale-125 p-12 pt-12 bg-[#520404]">
      {/* Status Bar */}
      <StatusBar
        animated={true}
        backgroundColor="#520404"
        barStyle="dark-content"
      />
      
      <Text className="text-center text-2xl font-bold text-white mb-4">
        Ver-o-prato
      </Text>
      
      <View className="relative">
        <Icon
          name="search"
          size={16} 
          color="#9CA3AF" 
          style={{ position: 'absolute', left: 12, top: 7, zIndex: 1 }} 
        /> 
        <TextInput
          className="bg-white rounded-lg pl-10 pr-4 py-1 text-gray-800 text-base"
          placeholder="Search here..."
          placeholderTextColor="#9CA3AF"
        />
      </View>
    </View>
  );
};

export default Header;