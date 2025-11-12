// app/(home)/menu.tsx
import React from 'react';
import { ScrollView, View, Text, Image, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const items = [
  { id: '1', title: 'Espresso', desc: 'Strong & bold', price: 'KSH 220', img: require('../../assets/images/espresso.png') },
  { id: '2', title: 'Mocha', desc: 'Chocolatey', price: 'KSH 350', img: require('../../assets/images/mocha.png') },
  { id: '3', title: 'Iced Latte', desc: 'Chilled & smooth', price: 'KSH 290', img: require('../../assets/images/icedlatte.png') },
];

const Menu: React.FC = () => {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="p-4">
        <Text className="text-2xl font-bold mb-4">Menu</Text>

        <View className="space-y-4">
          {items.map((it) => (
            <View key={it.id} className="flex-row items-center bg-white rounded-lg p-3 shadow-sm">
              <Image source={it.img} style={{ width: 72, height: 72 }} className="rounded-lg mr-4" />
              <View className="flex-1">
                <Text className="font-semibold">{it.title}</Text>
                <Text className="text-sm text-gray-500">{it.desc}</Text>
              </View>
              <View className="items-end">
                <Text className="font-semibold">{it.price}</Text>
                <Pressable className="mt-2 px-3 py-1 rounded bg-[#C76E2B]">
                  <Text className="text-white">Add</Text>
                </Pressable>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Menu;
