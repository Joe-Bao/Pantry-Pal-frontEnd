import React from "react";
import { View, Text, Button } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";

interface ListItem {
  id: string;
  name: string;
}

export default function ListDetails() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>List Details for List ID: {id}</Text>
      {/* Add more details about the list here */}
      <Button
        title="Back to Lists"
        onPress={() => router.push(`/(tabs)/lists`)}
      />
    </View>
  );
}
