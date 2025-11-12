// app/(home)/home.tsx
import React from 'react';
import { ScrollView, View, Text, Image, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Entypo } from '@expo/vector-icons';

const featured = [
  { id: '1', title: 'Cappuccino', price: 'KSH 300', img: require('../../assets/images/cappuccino.png') },
  { id: '2', title: 'Flat White', price: 'KSH 280', img: require('../../assets/images/flatwhite.png') },
  { id: '3', title: 'Latte', price: 'KSH 320', img: require('../../assets/images/latte.png') },
];

const Home: React.FC = () => {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="p-4">
        <View className="flex-row items-center justify-between mb-6">
          <View>
            <Text className="text-2xl font-bold text-black">Good morning ☕️</Text>
            <Text className="text-sm text-gray-500">Fresh coffee, delivered fast</Text>
          </View>
          <Pressable className="p-2 rounded-full bg-[#F5F5F5]">
            <Entypo name="menu" size={20} color="black" />
          </Pressable>
        </View>

        <Text className="text-lg font-semibold mb-3">Featured</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-6">
          {featured.map((item) => (
            <View key={item.id} className="mr-4 w-56 bg-white rounded-xl shadow-sm p-4">
              <Image source={item.img} style={{ width: '100%', height: 120, resizeMode: 'cover' }} className="rounded-lg mb-3" />
              <Text className="text-lg font-semibold">{item.title}</Text>
              <View className="flex-row items-center justify-between mt-2">
                <Text className="text-sm text-gray-600">{item.price}</Text>
                <Pressable className="px-3 py-1 rounded-full bg-[#C76E2B]">
                  <Text className="text-white text-sm">Buy</Text>
                </Pressable>
              </View>
            </View>
          ))}
        </ScrollView>

        <Text className="text-lg font-semibold mb-3">Popular Menu</Text>
        <View className="space-y-3">
          {featured.map((item) => (
            <View key={`menu-${item.id}`} className="flex-row items-center bg-white rounded-lg p-3 shadow-sm">
              <Image source={item.img} style={{ width: 70, height: 70, resizeMode: 'cover' }} className="rounded-lg mr-3" />
              <View className="flex-1">
                <Text className="font-semibold text-base">{item.title}</Text>
                <Text className="text-sm text-gray-500">{item.price}</Text>
              </View>
              <Pressable className="px-3 py-1 rounded bg-[#C76E2B]">
                <Text className="text-white">Add</Text>
              </Pressable>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Home;
