import { View, Text, Image, TextInput, TouchableOpacity } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

const Register = () => {
  return (
    <SafeAreaView className="pt-5 bg-backgroundColor">
      <View className="flex-row items-center gap-10 ml-10 ">
        <Image
          source={require("assets/icons/ArrowLeft.png")}
          resizeMode="contain"
        />
        <Text className="text-[20px] font-semibold text-white ml-[60px]">
          Registration
        </Text>
      </View>
      <View className=" h-screen bg-white rounded-t-[50px] mt-10 items-center p-4">
        <Text className="mt-10 text-[24px]">Create Your Account</Text>
        <TextInput
          placeholder="E-Mail Address"
          placeholderTextColor="#B2C7C5"
          className="w-[95%] p-4 mt-10 border border-[#B2C7C5] rounded-[16px]"
        />
        <TextInput
          placeholder="Verify E-Mail Address"
          placeholderTextColor="#B2C7C5"
          className="w-[95%] p-4 mt-10 border border-[#B2C7C5] rounded-[16px]"
        />
        <View className="flex-row gap-5 mx-3">
          <TextInput
            placeholder="Firts Name"
            placeholderTextColor="#B2C7C5"
            className="w-[48%] p-4 mt-10 border border-[#B2C7C5] rounded-[16px]"
          />
          <TextInput
            placeholder="Last Name"
            placeholderTextColor="#B2C7C5"
            className="w-[48%] p-4 mt-10 border border-[#B2C7C5] rounded-[16px]"
          />
        </View>
        <View className="flex-row justify-between">
          <TextInput
            placeholder="Password"
            placeholderTextColor="#B2C7C5"
            className="w-[95%] p-4 mt-10 border border-[#B2C7C5] rounded-[16px]"
          />
          <Image
            source={require("assets/icons/eye.png")}
            className="absolute right-4 top-[48px] w-[20px] h-[20px]"
            resizeMode="contain"
          />
        </View>
        <View className="flex-row justify-between">
          <TextInput
            placeholder="Verify Password"
            placeholderTextColor="#B2C7C5"
            className="w-[95%] p-4 mt-10 border border-[#B2C7C5] rounded-[16px]"
          />
          <Image
            source={require("assets/icons/eye.png")}
            className="absolute right-4 top-[48px] w-[20px] h-[20px]"
            resizeMode="contain"
          />
        </View>
        <TouchableOpacity className="items-center p-7  mt-[55px] bg-btn rounded-[25px] w-[95%]">
          <Text className="font-semibold text-white text-[18px]">
            Create Account
          </Text>
        </TouchableOpacity>
        <View className="flex-row gap-2 mt-8">
          <Text>Already have an accont ?</Text>
          <TouchableOpacity onPress={() => router.push("/(auth)/Login")}>
            <Text className="font-semibold ">Log in.</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Register;
