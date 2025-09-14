import React from "react";
import { View, Text, SafeAreaView, StatusBar } from "react-native";
import { useRouter } from "expo-router";
import PrayerList from "./components/PrayerList";

export default function Dashboard() {
  const router = useRouter();

  const handlePrayerSelect = (id: string) => {
    router.push(`/prayer/${id}`);
  };

  return (
    <SafeAreaView className="flex-1 bg-[#FFEDF3]">
      <StatusBar backgroundColor="#0ABAB5" barStyle="light-content" />
      <View className="flex-1 bg-[#FFEDF3]">
        {/* App Header */}
        <View className="bg-[#0ABAB5] px-4 py-6">
          <Text className="text-3xl font-bold text-white text-center">
            BukuDoa 14
          </Text>
          <Text className="text-white/80 text-center text-sm mt-1">
            Kumpulan Doa Sehari-hari
          </Text>
        </View>

        {/* Prayer List */}
        <PrayerList onPrayerSelect={handlePrayerSelect} />
      </View>
    </SafeAreaView>
  );
}