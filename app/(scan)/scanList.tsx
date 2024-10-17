import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router"; // Import the router for navigation
import ImportWrittenListComponent from "@/components/ImportWrittenListComponent"; // Import the QR Code Scanner component

export default function ScanPage() {
  const router = useRouter(); // Get the navigation router

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* QR Code Scanner Component */}
      <View className="flex-1">
        <ImportWrittenListComponent />
      </View>

      {/* Back button */}
      <TouchableOpacity
        className="bg-primary py-4 px-8 rounded-lg items-center mx-8 my-6"
        onPress={() => router.back()}
      >
        <Text className="text-white text-lg font-psemibold">Go Back</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
