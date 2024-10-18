import React, { useState, useCallback } from "react";
import { View, Text, FlatList, ActivityIndicator } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "@/app/AuthContext";
import { getAllUserLists } from "@/utils/api";
import { ShoppingList } from "@/utils/api/types.gen";
import { KeyToId } from "@/utils/client/format";
import { useFocusEffect } from "@react-navigation/native";
import { API_BASE_URL } from "@/constants";

type IconName = "cart-outline" | "home-outline" | "restaurant-outline";

const IndexLists = () => {
  const [lists, setLists] = useState<ShoppingList[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();

  const fetchLists = useCallback(async () => {
    if (!user || !user.PK) return;
    setIsLoading(true);
    setError(null);
    try {
      const userId = KeyToId(user.PK);
      const response = await getAllUserLists({
        path: { userId },
        baseUrl: API_BASE_URL,
      });
      if (Array.isArray(response.data)) {
        setLists(response.data);
      } else {
        throw new Error("Invalid response format for lists");
      }
    } catch (error) {
      console.error("Failed to load lists:", error);
      setError("Failed to load lists");
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  useFocusEffect(
    useCallback(() => {
      fetchLists();
    }, [fetchLists])
  );

  const getIconName = (index: number): IconName => {
    const icons: IconName[] = [
      "cart-outline",
      "home-outline",
      "restaurant-outline",
    ];
    return icons[index % icons.length];
  };

  if (isLoading) {
    return (
      <View className="flex-1 bg-secondary-50/20 rounded-lg shadow-md justify-center items-center">
        <ActivityIndicator size="large" color="#548C2F" />
      </View>
    );
  }

  if (error) {
    return (
      <View className="flex-1 bg-secondary-50/20 rounded-lg shadow-md justify-center items-center">
        <Text className="text-red-500">{error}</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-secondary-50/20 rounded-lg shadow-md">
      <FlatList
        ListHeaderComponent={
          <Text className="text-xl font-pbold text-primary p-4">My Lists</Text>
        }
        ListEmptyComponent={
          <View className="flex-1 justify-center items-center p-4">
            <Text className="text-secondary">
              You don't have any lists yet. Create a new list to get started!
            </Text>
          </View>
        }
        data={lists}
        keyExtractor={(item) => item.SK}
        renderItem={({ item, index }) => (
          <View className="flex-row items-center bg-white p-3 mx-4 mb-3 rounded-md shadow-sm">
            <Ionicons
              name={getIconName(index)}
              size={24}
              color="#548C2F"
              style={{ marginRight: 12 }}
            />
            <Text className="text-base font-pmedium text-primary">
              {item.name}
            </Text>
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 16 }}
      />
    </View>
  );
};

export default IndexLists;
