import React from "react";
import { TouchableOpacity, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { ChevronRight } from "lucide-react-native";

interface PrayerItemProps {
  id: string;
  name: string;
  onPress?: () => void;
}

const PrayerItem = ({
  id = "1",
  name = "Al-Fatihah",
  onPress,
}: PrayerItemProps) => {
  const router = useRouter();

  const handlePress = () => {
    if (onPress) {
      onPress();
    } else {
      router.push(`/prayer/${id}`);
    }
  };

  return (
    <TouchableOpacity
      className="bg-white p-4 mb-3 rounded-lg flex-row justify-between items-center shadow-sm border border-[#ADEED9]"
      activeOpacity={0.7}
      onPress={handlePress}
    >
      <Text className="text-lg font-medium text-gray-800">{name}</Text>
      <ChevronRight size={20} color="#0ABAB5" />
    </TouchableOpacity>
  );
};

export default PrayerItem;
