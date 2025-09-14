import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ChevronRight } from "lucide-react-native";
import { baserowApi, Prayer } from "../../services/baserowApi";

export default function PrayerDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const prayerId = id ? parseInt(id, 10) : 1;

  const [currentPrayer, setCurrentPrayer] = useState<Prayer | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [nextPrayerId, setNextPrayerId] = useState<number | null>(null);

  const fetchPrayer = async (id: number) => {
    try {
      setLoading(true);
      setError(null);
      const prayer = await baserowApi.getPrayerById(id);
      setCurrentPrayer(prayer);
      
      // Try to get the next prayer to determine if there's a next one
      const nextPrayer = await baserowApi.getPrayerById(id + 1);
      setNextPrayerId(nextPrayer ? id + 1 : 1); // If no next prayer, go back to first
    } catch (err) {
      setError('Failed to load prayer. Please try again.');
      console.error('Error fetching prayer:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrayer(prayerId);
  }, [prayerId]);

  const handleNextPrayer = () => {
    if (nextPrayerId) {
      router.push(`/prayer/${nextPrayerId}`);
    }
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <ActivityIndicator size="large" color="#0ABAB5" />
        <Text style={styles.loadingText}>Loading prayer...</Text>
      </View>
    );
  }

  if (error || !currentPrayer) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <Text style={styles.errorText}>{error || 'Prayer not found'}</Text>
        <TouchableOpacity 
          style={styles.retryButton}
          onPress={() => fetchPrayer(prayerId)}
        >
          <Text style={styles.retryButtonText}>Retry</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.retryButton, { marginTop: 10, backgroundColor: '#666' }]}
          onPress={() => router.back()}
        >
          <Text style={styles.retryButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-[#FFEDF3]">
      {/* Header */}
      <View className="pt-12 pb-4 px-4 bg-[#0ABAB5]">
        <TouchableOpacity onPress={() => router.back()} className="mb-2">
          <Text className="text-white font-bold">← Back</Text>
        </TouchableOpacity>
        <Text className="text-2xl font-bold text-white">
          {currentPrayer.name}
        </Text>
      </View>

      {/* Prayer Content */}
      <ScrollView className="flex-1 px-4 py-6">
        {/* Arabic Text */}
        <View className="mb-8 items-center">
          <Text
            className="text-3xl leading-loose text-right"
            style={styles.arabicText}
          >
            {currentPrayer.arabic}
          </Text>
        </View>

        {/* Translation */}
        <View className="mb-8">
          <Text className="text-lg font-bold mb-2 text-[#0ABAB5]">
            Translation
          </Text>
          <Text className="text-base leading-relaxed">
            {currentPrayer.translation}
          </Text>
        </View>
      </ScrollView>

      {/* Next Prayer Button */}
      <View className="p-4 border-t border-gray-200 bg-white">
        <TouchableOpacity
          onPress={handleNextPrayer}
          className="flex-row items-center justify-center bg-[#0ABAB5] py-3 px-6 rounded-full"
        >
          <Text className="text-white font-bold mr-2">Next Prayer</Text>
          <ChevronRight size={20} color="white" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFEDF3",
  },
  centerContent: {
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  arabicText: {
    fontFamily: "System",
    fontSize: 28,
    lineHeight: 50,
    textAlign: "right",
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: "#666",
  },
  errorText: {
    fontSize: 16,
    color: "#ff4444",
    textAlign: "center",
    marginBottom: 20,
  },
  retryButton: {
    backgroundColor: "#0ABAB5",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});