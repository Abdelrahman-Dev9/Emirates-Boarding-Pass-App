import { View, Text, Image, TextInput, TouchableOpacity } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

const Login = () => {
  return (
    <SafeAreaView className="flex-1 bg-backgroundColor">
      <View className="items-center mx-5">
        <Image
          source={require("assets/icons/logo.png")}
          resizeMode="contain"
          className="mt-[150px]"
        />
        <Text className="mt-5 text-center text-primary text-[18px]">
          Welcome to the Emirates Application,{"\n"} find the various flights
          you need!
        </Text>
        <View className="flex-row items-center w-[90%] mt-10 border-b border-primary pl-8">
          <Image
            source={require("assets/icons/mail.png")}
            className="pr-2 border-r border-primary w-[35px] h-[35px]"
            resizeMode="contain"
          />
          <TextInput
            placeholder="E-Mail"
            className="p-4"
            placeholderTextColor="white"
          />
        </View>
        <View className="flex-row items-center w-[90%] mt-10 border-b border-primary pl-8">
          <Image
            source={require("assets/icons/lock.png")}
            className="pr-2 border-r border-primary w-[35px] h-[35px]"
            resizeMode="contain"
          />
          <TextInput
            placeholder="Password"
            className="p-4"
            placeholderTextColor="white"
          />
        </View>
        <Text className="mt-10 text-primary">Forget Password?</Text>
        <TouchableOpacity
          className="items-center p-7  mt-10 bg-btn rounded-[25px] w-full"
          onPress={() => router.push("/(drawer)/MyFlights")}
        >
          <Text className="font-semibold text-white text-[18px]">Log in</Text>
        </TouchableOpacity>
        <View className="flex-row gap-2 mt-5">
          <Text className="text-primary">Don’t have an accont ?</Text>
          <TouchableOpacity onPress={() => router.push("/(auth)/Register")}>
            <Text className="font-semibold text-primary">Sign up.</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Login;
