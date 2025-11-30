import { View, Text, Image, TouchableOpacity } from "react-native";
import React from "react";
import { router } from "expo-router";

const FlightCard = () => {
  return (
    <TouchableOpacity onPress={() => router.push("/(drawer)/BookFlight")}>
      <View className="flex-row items-center justify-center gap-10 p-4 mt-5 bg-white rounded-[25px]">
        <View className="gap-10">
          <View>
            <Text className="text-[24px] text-backgroundColor">CGK</Text>
            <Text className="mt-4">Jakarta</Text>
          </View>
          <View>
            <Text className="text-[#B2C7C5]">DATE</Text>
            <Text className="mt-4">Jan 01, 8.35 PM</Text>
          </View>
        </View>
        <View className="items-center gap-2">
          <Image source={require("assets/images/flight.png")} />
          <Text>1h 35m</Text>
        </View>
        <View className="gap-10">
          <View>
            <Text className="text-[24px] text-backgroundColor">CGK</Text>
            <Text className="mt-4">Jakarta</Text>
          </View>
          <View>
            <Text className="text-[#B2C7C5]">DATE</Text>
            <Text className="mt-4">Jan 01, 8.35 PM</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default FlightCard;
