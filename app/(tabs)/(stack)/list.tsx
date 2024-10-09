import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  RefreshControl,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import CustomButton from "@/components/CustomButton";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "@/app/AuthContext";
import { KeyToId } from "@/utils/client/format";
import { 
  getUserList, 
  getAllListItems, 
  deleteListItem 
} from "@/utils/api";
import { Item, ShoppingList } from "@/utils/api/types.gen";

export default function ListDetails() {
  const params = useLocalSearchParams();
  const router = useRouter();
  const { user } = useAuth();

  const listId: string = Array.isArray(params.id) ? params.id[0] : params.id;

  const [listDetails, setListDetails] = useState<ShoppingList | null>(null);
  const [items, setItems] = useState<Item[]>([]);
  const [error, setError] = useState<string>("");
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [refreshing, setRefreshing] = useState<boolean>(false);

  useEffect(() => {
    if (user && user.PK) {
      loadListDetails();
      loadListItems();
    }
  }, [listId, user]);

  const loadListDetails = async () => {
    if (!user || !user.PK) return;
    try {
      const userId = KeyToId(user.PK);
      const response = await getUserList({
        path: { userId, listId },
        baseUrl: "http://localhost:8000",
      });
      if (response.data) {
        setListDetails(response.data);
      } else {
        throw new Error("No list details received");
      }
    } catch (error) {
      console.error("Failed to load list details:", error);
      setError("Failed to load list details. Please try again.");
    }
  };

  const loadListItems = async () => {
    if (!user || !user.PK) return;
    setIsLoading(true);
    try {
      const userId = KeyToId(user.PK);
      const response = await getAllListItems({
        path: { userId, listId },
        baseUrl: "http://localhost:8000",
      });
      console.log("Raw response from server:", JSON.stringify(response, null, 2));
      if (Array.isArray(response.data)) {
        const formattedItems = response.data.map(item => ({
          ...item,
          price: typeof item.price === 'number' && !isNaN(item.price) ? item.price : 0
        }));
        console.log("Formatted items:", JSON.stringify(formattedItems, null, 2));
        setItems(formattedItems);
      } else {
        throw new Error("Invalid response format for items");
      }
    } catch (error) {
      console.error("Failed to load list items:", error);
      setError("Failed to load list items. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await Promise.all([loadListDetails(), loadListItems()]);
    setRefreshing(false);
  };

  const handleAddItem = async () => {
    router.push({
      pathname: "/(tabs)/(stack)/add-item",
      params: { listId, listName: listDetails?.name || "Shopping List" }
    });
  };
  
  const handleDeleteItem = async (itemId: string) => {
    if (!user || !user.PK) return;
    setIsLoading(true);
    try {
      const userId = KeyToId(user.PK);
      await deleteListItem({
        path: { userId, listId, itemId },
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
      <View>
        <TouchableOpacity
          onPress={() => handleDeleteItem(KeyToId(item.SK))}
          className="mr-4"
          style={{
            width: 40,
            height: 40,
            borderRadius: 5,
            borderWidth: 2,
            borderColor: "green",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text className="text-black">✓</Text>
        </TouchableOpacity>
      </View>

      <View>
        <Text className="text-lg font-pregular">{item.name}</Text>
        <Text className="text-sm text-gray-500">Quantity: {item.quantity} {item.unit}</Text>
      </View>
      <Text className="text-sm text-gray-500 ml-auto">
        Price: ${item.price.toFixed(2)}
      </Text>
      {isEditing && (
        <TouchableOpacity
          onPress={() => handleDeleteItem(KeyToId(item.SK))}
          style={{
            position: "absolute",
            top: 3,
            right: 3,
            backgroundColor: "red",
            borderRadius: 10,
            padding: 4,
          }}
        >
          <Ionicons name="close" size={16} color="white" />
        </TouchableOpacity>
      )}
    </View>
  );

  return (
    <View className="flex-1 p-4">
      <View className="flex-row items-center justify-between mb-5">
        <Text className="text-2xl font-pbold text-primary flex-1">
          {listDetails?.name || "Shopping List"}
        </Text>
        <CustomButton
          title={isEditing ? "Done" : "Edit"}
          handlePress={() => setIsEditing(!isEditing)}
          containerStyles="py-2 px-4 bg-primary"
          textStyles="text-white"
        />
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.SK}
        renderItem={renderItem}
        ListEmptyComponent={
          <Text className="text-gray-500">No items added yet</Text>
        }
        className="mb-5"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />

      {error ? <Text className="text-red-500 mb-4">{error}</Text> : null}

      <View className="mt-auto">
        <CustomButton
          title="Add Item"
          handlePress={handleAddItem}
          containerStyles="py-3 px-5 bg-primary mb-4"
          textStyles="text-white"
          isLoading={isLoading}
        />
        <CustomButton
          title="Back to Lists"
          handlePress={() => router.push(`/(tabs)/lists`)}
          containerStyles="py-3 px-5 bg-secondary"
          textStyles="text-white"
        />
      </View>
    </View>
  );
}