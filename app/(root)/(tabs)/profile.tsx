import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import {useAuth} from "@clerk/clerk-expo"
import { useRouter } from 'expo-router';

export default function profile() {
  const router = useRouter();
  const {signOut} = useAuth();


const hendleSignOut = async () => {
  try{
    await signOut();
    router.replace("/(Auth)/sign-up")
  } catch (err) {    console.log("Error signing out:", err);
  }
}

  return (
    <SafeAreaView className="flex-1">
    <View className="flex-1 items-center justify-center">
      <Text className="text-2xl font-bold">Profile</Text>
      <Text className="text-lg mt-4">Welcome to your profile page!</Text>
      <TouchableOpacity onPress={hendleSignOut} className="mt-6 bg-red-500 px-4 py-2 rounded">
        <Text className="text-white font-semibold">Sign Out</Text>
      </TouchableOpacity>
    </View>
    </SafeAreaView>
    
  )
}