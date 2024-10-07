import React from "react";
import { View, Text } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import CustomButton from "@/components/CustomButton";

export default function Item() {
  const { item } = useLocalSearchParams<{ item: string }>();
  const router = useRouter();

  // Parse the item if it's a stringified object
  const parsedItem = item
    ? JSON.parse(item)
    : { name: "", expiry: 0, current: 0 };

  return (
    <View className="flex-1 p-4 justify-between">
      {/* Item Name */}
      <View>
        <Text className="text-2xl font-pbold text-primary mb-4">
          {parsedItem.name}
        </Text>

        {/* Days Until Expiry */}
        <View className="mb-4">
          <Text className="text-lg font-pregular text-secondary mb-1">
            Days until expiry:
          </Text>
          <Text className="text-lg text-gray-600">{parsedItem.current}</Text>
        </View>

        {/* Total Expiry Period */}
        <View className="mb-6">
          <Text className="text-lg font-pregular text-secondary mb-1">
            Total expiry period:
          </Text>
          <Text className="text-lg text-gray-600">
            {parsedItem.expiry} days
          </Text>
        </View>
      </View>

      {/* Back Button */}
      <CustomButton
        title="Back to Pantry"
        handlePress={() => router.push(`/(tabs)/pantry`)}
        containerStyles="py-3 px-5 bg-secondary"
        textStyles="text-white"
      />
    </View>
  );
}
