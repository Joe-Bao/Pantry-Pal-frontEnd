import React, { useEffect, useState } from "react";
import { useFocusEffect } from '@react-navigation/native';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import CustomButton from "@/components/CustomButton";
import { useAuth } from "@/app/AuthContext";
import { KeyToId } from "@/utils/client/format";
import { 
  getAllUserItems,
  deleteUserItem
} from "@/utils/api";
import { Item } from "@/utils/api/types.gen";

export default function PantryPage() {
  const router = useRouter();
  const { user } = useAuth();

  const [items, setItems] = useState<Item[]>([]);
  const [error, setError] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [refreshing, setRefreshing] = useState<boolean>(false);

  useFocusEffect(
    React.useCallback(() => {
      if (user && user.PK) {
        loadPantryItems();
      }
    }, [user])
  );
  


  const loadPantryItems = async () => {
    if (!user || !user.PK) return;
    setIsLoading(true);
    setError("");
    try {
      const userId = KeyToId(user.PK);
      const response = await getAllUserItems({
        path: { userId },
        baseUrl: "http://localhost:8000",
      });
      if (Array.isArray(response.data)) {
        setItems(response.data);
      } else {
        throw new Error("Invalid response format for items");
      }
    } catch (error) {
      console.error("Failed to load pantry items:", error);
      setError("Failed to load pantry items. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadPantryItems();
    setRefreshing(false);
  };

  const handleAddItem = async () => {
    router.push({
      pathname: "/(tabs)/(stack)/add-item",
      params: { listId: "pantry", listName: "Pantry" }
    });
  };
  
  const handleDeleteItem = async (itemId: string) => {
    if (!user || !user.PK) return;
    setIsLoading(true);
    try {
      const userId = KeyToId(user.PK);
      await deleteUserItem({
        path: { userId, itemId },
        baseUrl: "http://localhost:8000",
      });
      setItems((prevItems) => prevItems.filter((item) => KeyToId(item.SK) !== itemId));
    } catch (error) {
      console.error("Failed to delete item:", error);
      setError("Failed to delete item. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const renderItem = ({ item }: { item: Item }) => (
    <View className="p-4 bg-secondary-25 rounded-lg mb-4 flex-row items-center">
      <View className="flex-1">
        <Text className="text-lg font-pregular">{item.name}</Text>
        <Text className="text-sm text-gray-500">Quantity: {item.quantity} {item.unit}</Text>
        <Text className="text-sm text-gray-500">Expires: {new Date(item.expiresAt * 1000).toLocaleDateString()}</Text>
      </View>
      <Text className="text-sm text-gray-500 mr-4">
        Price: ${item.price}
      </Text>
      <TouchableOpacity
        onPress={() => handleDeleteItem(KeyToId(item.SK))}
        className="bg-red-500 p-2 rounded"
      >
        <Text className="text-white">Delete</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View className="flex-1 p-4">
      <Text className="text-2xl font-pbold text-primary mb-5">My Pantry</Text>

      <FlatList
        data={items}
        keyExtractor={(item) => item.SK}
        renderItem={renderItem}
        ListEmptyComponent={
          <Text className="text-gray-500">No items in your pantry yet</Text>
        }
        className="mb-5"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />

      {error ? <Text className="text-red-500 mb-4">{error}</Text> : null}

      <View className="mt-auto">
        <CustomButton
          title="Add Item to Pantry"
          handlePress={handleAddItem}
          containerStyles="py-3 px-5 bg-primary mb-4"
          textStyles="text-white"
          isLoading={isLoading}
        />
        <CustomButton
          title="Go to Scan Page"
          handlePress={() => router.push("/(scan)/scan")}
          containerStyles="py-3 px-5 bg-secondary mb-4"
          textStyles="text-white"
        />
      </View>
    </View>
  );
}