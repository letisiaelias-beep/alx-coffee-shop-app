// app/(home)/cart.tsx
import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const Cart: React.FC = () => {
  // placeholder - in a full app you'd wire up state / context
  return (
    <SafeAreaView className="flex-1 bg-white p-4">
      <Text className="text-2xl font-bold mb-4">Cart</Text>
      <View className="flex-1 items-center justify-center">
        <Text className="text-gray-500 mb-4">Your cart is empty</Text>
        <Pressable className="px-4 py-2 rounded bg-[#C76E2B]">
          <Text className="text-white">Browse Menu</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default Cart;
