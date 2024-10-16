import React, { useState } from "react";
import { useFocusEffect } from "@react-navigation/native";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  RefreshControl,
} from "react-native";
import { useRouter } from "expo-router";
import CustomButton from "@/components/CustomButton";
import { useAuth } from "@/app/AuthContext";
import { KeyToId } from "@/utils/client/format";
import { getAllUserItems, deleteUserItem } from "@/utils/api";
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
        baseUrl: "https://capable-vulture-pure.ngrok-free.app",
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
      params: { listId: "pantry", listName: "Pantry" },
    });
  };

  const handleDeleteItem = async (itemId: string) => {
    if (!user || !user.PK) return;
    setIsLoading(true);
    try {
      const userId = KeyToId(user.PK);
      await deleteUserItem({
        path: { userId, itemId },
        baseUrl: "https://capable-vulture-pure.ngrok-free.app",
      });
      setItems((prevItems) =>
        prevItems.filter((item) => KeyToId(item.SK) !== itemId)
      );
    } catch (error) {
      console.error("Failed to delete item:", error);
      setError("Failed to delete item. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const renderItem = ({ item }: { item: Item }) => {
    const currentDate = new Date();
    const expirationDate = new Date(item.expiresAt * 1000);
    const oneWeekInMs = 7 * 24 * 60 * 60 * 1000; // one week in milliseconds
    const isExpiringSoon =
      expirationDate.getTime() - currentDate.getTime() < oneWeekInMs;

    return (
      <View className="mb-4 p-4 bg-white rounded-lg shadow-sm">
        <View className="flex-row justify-between items-center">
          <View className="flex-1">
            <Text className="text-lg font-psemibold text-primary">
              {Math.floor(parseFloat(item.quantity))} {item.unit} {item.name}
            </Text>
            <Text
              className={`text-sm ${
                isExpiringSoon ? "text-red-500" : "text-gray-500"
              }`}
            >
              Expires: {expirationDate.toLocaleDateString()}
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => handleDeleteItem(KeyToId(item.SK))}
            className="bg-red-500 rounded-lg py-2 px-3"
            activeOpacity={0.7}
          >
            <Text className="text-white font-psemibold text-base">Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View className="flex-1 p-6">
      <View className="flex-1">
        <View className="flex-1 space-y-4">
          {/* Items Bubble */}
          <View className="flex-1 bg-highlight-25 rounded-3xl p-4">
            <Text className="text-2xl font-psemibold text-primary mb-4">
              My Pantry
            </Text>
            {isLoading && !refreshing ? (
              <Text className="text-center text-primary mt-4">Loading...</Text>
            ) : (
              <FlatList
                data={items}
                keyExtractor={(item) => item.SK}
                renderItem={renderItem}
                ListEmptyComponent={
                  <Text className="text-center text-primary mt-4">
                    No items found. Create one below!
                  </Text>
                }
                refreshControl={
                  <RefreshControl
                    refreshing={refreshing}
                    onRefresh={onRefresh}
                  />
                }
                contentContainerStyle={{ paddingTop: 8 }}
              />
            )}
          </View>

          {error ? <Text className="text-red-500 mb-4">{error}</Text> : null}

          {/* Buttons Bubble */}
          <View className="bg-secondary-50/50 items-center rounded-3xl p-4">
            <View className="flex-row items-cente p-2">
              <CustomButton
                title="Add Item to Pantry"
                handlePress={handleAddItem}
                containerStyles="py-3 px-20 mr-4 bg-primary"
                textStyles="text-white"
                isLoading={isLoading}
              />
              <CustomButton
                title="Go to Scan Page"
                handlePress={() => router.push("/(scan)/scan")}
                containerStyles="py-3 px-20 ml-4 bg-secondary"
                textStyles="text-white"
              />
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}
