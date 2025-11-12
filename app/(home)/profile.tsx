// app/(home)/profile.tsx
import React from 'react';
import { View, Text, Image, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Feather from '@expo/vector-icons/Feather';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Ionicons from '@expo/vector-icons/Ionicons';

const Profile: React.FC = () => {
  return (
    <SafeAreaView className="flex-1 bg-gray-50 p-4">
      <Text className="text-black text-4xl font-normal mb-6">Profile</Text>

      <View className="bg-[#34967C] h-[90px] mb-10 flex-row items-center rounded-md justify-between px-4">
        <View className="flex-row items-center gap-4">
          <Image source={require('../../assets/images/user-image.png')} style={{ width: 64, height: 64, borderRadius: 999 }} />
          <View>
            <Text className="font-semibold text-xl text-white">Cole Baidoo</Text>
            <Text className="text-sm font-thin text-white">@block_cs</Text>
          </View>
        </View>
        <Feather name="edit-3" size={24} color="white" />
      </View>

      <View className="bg-white rounded-md p-4 mb-4">
        <Pressable className="flex-row items-center justify-between mb-4">
          <View className="flex-row items-center gap-4">
            <View className="w-12 h-12 bg-[#0601B4]/10 items-center justify-center rounded-full">
              <FontAwesome6 name="user" size={20} color="#0601B4" />
            </View>
            <View>
              <Text className="text-lg font-semibold">My Account</Text>
              <Text className="text-sm text-gray-600">Make changes to your account</Text>
            </View>
          </View>
          <MaterialIcons name="keyboard-arrow-right" size={28} color="black" />
        </Pressable>

        <Pressable className="flex-row items-center justify-between mb-4">
          <View className="flex-row items-center gap-4">
            <View className="w-12 h-12 bg-[#0601B4]/10 items-center justify-center rounded-full">
              <Ionicons name="lock-closed-outline" size={20} color="#0601B4" />
            </View>
            <View>
              <Text className="text-lg font-normal">Security</Text>
              <Text className="text-sm text-gray-600">Face ID / Touch ID</Text>
            </View>
          </View>
          <MaterialIcons name="keyboard-arrow-right" size={28} color="black" />
        </Pressable>

        <Pressable className="flex-row items-center justify-between">
          <View className="flex-row items-center gap-4">
            <View className="w-12 h-12 bg-[#0601B4]/10 items-center justify-center rounded-full">
              <MaterialIcons name="logout" size={20} color="#0601B4" />
            </View>
            <View>
              <Text className="text-lg font-normal">Log out</Text>
              <Text className="text-sm text-gray-600">Sign out of your account</Text>
            </View>
          </View>
          <MaterialIcons name="keyboard-arrow-right" size={28} color="black" />
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default Profile;
