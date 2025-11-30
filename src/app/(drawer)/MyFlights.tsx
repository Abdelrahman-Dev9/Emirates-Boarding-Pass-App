import { View, Text, ImageBackground, Image, ScrollView } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import FlightCard from "components/FlightCard";

const MyFlights = () => {
  return (
    <SafeAreaView className="flex-1 bg-backgroundColor">
      <ImageBackground
        source={require("assets/images/Earth.png")}
        className="w-full h-full absolute top-[-170px] "
        resizeMode="contain"
      />
      <View className="flex-row justify-between mx-5">
        <Image
          source={require("assets/icons/drawer.png")}
          className="w-[28px] h-[20px]"
        />
        <Image source={require("assets/images/user.png")} />
      </View>
      <View className="justify-center ml-10">
        <Text className="text-[24px] text-white">My Flights</Text>
        <Text className="mt-3 text-white">
          Fly high anytime, to anywhere for anything
        </Text>
      </View>
      <View className=" h-screen bg-[#F5F6F8] rounded-t-[50px] mt-10 p-4">
        <Text className="mt-10 ml-10 text-[#B2C7C5]">LASTEST ADD</Text>
        <ScrollView showsVerticalScrollIndicator={false}>
          <FlightCard />
          <FlightCard />
          <FlightCard />
          <FlightCard />
          <FlightCard />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default MyFlights;
