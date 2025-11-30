import {
  View,
  Text,
  ImageBackground,
  Image,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

const BookFlight = () => {
  const [selected, setSelected] = useState(true);
  return (
    <SafeAreaView className="flex-1 bg-backgroundColor">
      <ImageBackground
        source={require("assets/images/Earth.png")}
        className="w-full h-full absolute top-[-170px] "
        resizeMode="contain"
      />
      <View className="flex-row justify-between mt-10 ml-10">
        <View>
          <Text className="text-[30px] text-white font-semibold ">
            Book your
          </Text>
          <Text className="text-[30px] text-white font-semibold mt-2 ">
            Flight
          </Text>
        </View>
        <View className="mt-20">
          <Image source={require("assets/icons/line.png")} />
          <Image
            source={require("assets/icons/planet.png")}
            className="absolute right-[45px] top-5"
          />
        </View>
      </View>
      <View className="flex-row gap-6 ml-10">
        <TouchableOpacity onPress={() => setSelected(!selected)}>
          <Text
            className={`font-semibold text-primary text-[16px] ${
              selected ? "border-b-2 border-primary pb-1" : ""
            }`}
          >
            Round Trip
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setSelected(!selected)}>
          <Text
            className={`font-semibold text-primary text-[16px] ${
              selected ? "" : "border-b-2 border-primary pb-1"
            }`}
          >
            One-Way
          </Text>
        </TouchableOpacity>
      </View>

      {selected ? (
        <View className=" h-screen bg-white rounded-t-[50px] mt-10 p-4">
          <ScrollView>
            <View className="p-4 bg-white rounded-[25px]">
              <View className="flex-row items-center justify-center gap-10 mt-5">
                <View className="gap-10">
                  <View>
                    <Text className="text-[#B2C7C5]">FROM</Text>
                    <Text className="text-[24px] text-backgroundColor mt-4">
                      SUB
                    </Text>
                    <TextInput
                      placeholder="Surabaya"
                      placeholderTextColor="black"
                      className="pb-2 mt-4 border-b-2 border-[#B2C7C5]"
                    />
                  </View>
                  <View>
                    <Text className="text-[#B2C7C5]">DEPART</Text>
                    {/* <Text className="mt-4">Jan 01, 8.35 PM</Text> */}
                    <View className="flex-row mt-4 pb-2 border-b border-[#B2C7C5] gap-4">
                      <Image source={require("assets/icons/calender.png")} />
                      <TextInput
                        placeholder="DD/MM/YY"
                        placeholderTextColor="#B2C7C5"
                      />
                    </View>
                  </View>
                </View>
                <View className="items-center gap-2 mt-[-20px] ">
                  <Image source={require("assets/images/flight.png")} />
                </View>
                <View className="gap-10">
                  <View>
                    <Text className="text-[#B2C7C5]">TO</Text>
                    <Text className="text-[24px] text-backgroundColor mt-4">
                      LCY
                    </Text>
                    <TextInput
                      placeholder="London City"
                      placeholderTextColor="black"
                      className="pb-2 mt-4 border-b-2 border-[#B2C7C5]"
                    />
                  </View>
                  <View>
                    <Text className="text-[#B2C7C5]">RETURN</Text>
                    {/* <Text className="mt-4">Jan 01, 8.35 PM</Text> */}
                    <View className="flex-row mt-4 pb-2 border-b border-[#B2C7C5] gap-4">
                      <Image source={require("assets/icons/calender.png")} />
                      <TextInput
                        placeholder="DD/MM/YY"
                        placeholderTextColor="#B2C7C5"
                      />
                    </View>
                  </View>
                </View>
              </View>
              <View className="mt-10 ml-5">
                <Text className="text-[#B2C7C5]">PASSENGER & LUGGAGE</Text>
              </View>
              <View className="flex-row gap-5">
                <View className="mt-5 ml-5">
                  <View className="flex-row gap-5 pb-4 border-b border-[#B2C7C5]">
                    <Image source={require("assets/icons/people.png")} />
                    <TextInput placeholder="SEAT" />
                  </View>
                </View>
                <View className="mt-[15px] ml-5">
                  <View className="flex-row gap-5 pb-4 border-b border-[#B2C7C5]">
                    <Image source={require("assets/icons/kg.png")} />
                    <TextInput placeholder="KGs" />
                  </View>
                </View>
              </View>
              <View className="mt-10 ml-5">
                <Text className="text-[#B2C7C5]">CLASS</Text>
                <View className="flex-row gap-5 mt-5">
                  <Text className="pr-4 border-r border-[#B2C7C5] text-[#B2C7C5] text-[18px]">
                    Economy
                  </Text>
                  <Text className="pr-4 border-r border-[#B2C7C5] text-[#B2C7C5] text-[18px]">
                    Bussiness
                  </Text>
                  <Text className="pr-4  text-[#B2C7C5] text-[18px]">
                    Elite
                  </Text>
                </View>
                <TouchableOpacity
                  className="items-center p-7  mt-10 bg-btn rounded-[25px] w-full"
                  onPress={() => router.push("/(drawer)/MyFlights")}
                >
                  <Text className="font-semibold text-white text-[18px]">
                    Search Flights
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </View>
      ) : (
        <View className=" h-screen bg-white rounded-t-[50px] mt-10 p-4">
          <ScrollView>
            <View className="p-4 bg-white rounded-[25px]">
              <View className="flex-row items-center justify-center gap-10 mt-5">
                <View className="gap-10">
                  <View>
                    <Text className="text-[#B2C7C5]">FROM</Text>
                    <Text className="text-[24px] text-backgroundColor mt-4">
                      SUB
                    </Text>
                    <TextInput
                      placeholder="Surabaya"
                      placeholderTextColor="black"
                      className="pb-2 mt-4 border-b-2 border-[#B2C7C5]"
                    />
                  </View>
                  <View>
                    <Text className="text-[#B2C7C5]">DEPART</Text>
                    {/* <Text className="mt-4">Jan 01, 8.35 PM</Text> */}
                    <View className="flex-row mt-4 pb-2 border-b border-[#B2C7C5] gap-4">
                      <Image source={require("assets/icons/calender.png")} />
                      <TextInput
                        placeholder="DD/MM/YY"
                        placeholderTextColor="#B2C7C5"
                      />
                    </View>
                  </View>
                </View>
                <View className="items-center gap-2 mt-[-20px] ">
                  <Image source={require("assets/images/flight.png")} />
                </View>
                <View className="gap-10">
                  <View>
                    <Text className="text-[#B2C7C5]">TO</Text>
                    <Text className="text-[24px] text-backgroundColor mt-4">
                      LCY
                    </Text>
                    <TextInput
                      placeholder="London City"
                      placeholderTextColor="black"
                      className="pb-2 mt-4 border-b-2 border-[#B2C7C5]"
                    />
                  </View>
                  <View>
                    <Text className="text-[#B2C7C5]">RETURN</Text>
                    {/* <Text className="mt-4">Jan 01, 8.35 PM</Text> */}
                    <View className="flex-row mt-4 pb-2 border-b border-[#B2C7C5] gap-4">
                      <Image source={require("assets/icons/calender.png")} />
                      <TextInput
                        placeholder="DD/MM/YY"
                        placeholderTextColor="#B2C7C5"
                      />
                    </View>
                  </View>
                </View>
              </View>
              <View className="mt-10 ml-5">
                <Text className="text-[#B2C7C5]">PASSENGER & LUGGAGE</Text>
              </View>
              <View className="flex-row gap-5">
                <View className="mt-5 ml-5">
                  <View className="flex-row gap-5 pb-4 border-b border-[#B2C7C5]">
                    <Image source={require("assets/icons/people.png")} />
                    <TextInput placeholder="SEAT" />
                  </View>
                </View>
                <View className="mt-[15px] ml-5">
                  <View className="flex-row gap-5 pb-4 border-b border-[#B2C7C5]">
                    <Image source={require("assets/icons/kg.png")} />
                    <TextInput placeholder="KGs" />
                  </View>
                </View>
              </View>
              <View className="mt-10 ml-5">
                <Text className="text-[#B2C7C5]">CLASS</Text>
                <View className="flex-row gap-5 mt-5">
                  <Text className="pr-4 border-r border-[#B2C7C5] text-[#B2C7C5] text-[18px]">
                    Economy
                  </Text>
                  <Text className="pr-4 border-r border-[#B2C7C5] text-[#B2C7C5] text-[18px]">
                    Bussiness
                  </Text>
                  <Text className="pr-4  text-[#B2C7C5] text-[18px]">
                    Elite
                  </Text>
                </View>
                <TouchableOpacity className="items-center p-7  mt-10 bg-btn rounded-[25px] w-full">
                  <Text className="font-semibold text-white text-[18px]">
                    Search Flights
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </View>
      )}
    </SafeAreaView>
  );
};

export default BookFlight;
