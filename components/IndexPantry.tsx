import React, { useState, useCallback } from "react";
import { View, Text, FlatList, ActivityIndicator } from "react-native";
import { useAuth } from "@/app/AuthContext";
import { getAllUserItems } from "@/utils/api";
import { Item } from "@/utils/api/types.gen";
import { KeyToId } from "@/utils/client/format";
import { useFocusEffect } from "@react-navigation/native";
import { API_BASE_URL } from "@/constants";

const IndexPantry = () => {
  const [items, setItems] = useState<Item[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();

  const fetchPantryItems = useCallback(async () => {
    if (!user || !user.PK) return;
    setIsLoading(true);
    setError(null);
    try {
      const userId = KeyToId(user.PK);
      const response = await getAllUserItems({
        path: { userId },
        baseUrl: API_BASE_URL,
      });
      if (Array.isArray(response.data)) {
        setItems(response.data);
      } else {
        throw new Error("Invalid response format for items");
      }
    } catch (error) {
      console.error("Failed to load pantry items:", error);
      setError("Failed to load pantry items");
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  useFocusEffect(
    useCallback(() => {
      fetchPantryItems();
    }, [fetchPantryItems])
  );

  if (isLoading) {
    return (
      <View className="flex-1 bg-highlight/25 rounded-lg shadow-md justify-center items-center">
        <ActivityIndicator size="large" color="#548C2F" />
      </View>
    );
  }

  if (error) {
    return (
      <View className="flex-1 bg-highlight/25 rounded-lg shadow-md justify-center items-center">
        <Text className="text-red-500">{error}</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-highlight/25 rounded-lg shadow-md">
      <FlatList
        ListHeaderComponent={
          <Text className="text-xl font-pbold text-primary p-4">My Pantry</Text>
        }
        ListEmptyComponent={
          <View className="flex-1 justify-center items-center p-4">
            <Text className="text-secondary">
              You don't have any pantry items yet. Add a new item your pantry to get started!
            </Text>
          </View>
        }
        data={items}
        keyExtractor={(item) => item.SK}
        renderItem={({ item }) => (
          <View className="flex justify-between bg-white p-3 mx-4 mb-3 rounded-md shadow-sm">
            <Text className="text-base font-pmedium text-primary">
              {item.name}
            </Text>
            <Text className="text-base font-psemibold text-highlight-100">
              {parseFloat(item.quantity).toFixed(parseFloat(item.quantity) % 1 !== 0 ? 2 : 0)} {item.unit}
            </Text>
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 16 }}
      />
    </View>
  );
};

export default IndexPantry;
