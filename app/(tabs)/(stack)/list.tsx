import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  Alert,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import CustomButton from "@/components/CustomButton";
import { useAuth } from "@/app/AuthContext";
import { KeyToId } from "@/utils/client/format";
import {
  getUserList,
  getAllListItems,
  deleteListItem,
  createUserItem,
} from "@/utils/api";
import { Item, ItemCreate, ShoppingList } from "@/utils/api/types.gen";

export default function ListDetails() {
  const params = useLocalSearchParams();
  const router = useRouter();
  const { user } = useAuth();

  const listId: string = Array.isArray(params.id) ? params.id[0] : params.id;

  const [listDetails, setListDetails] = useState<ShoppingList | null>(null);
  const [items, setItems] = useState<Item[]>([]);
  const [error, setError] = useState<string>("");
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
        baseUrl: "https://capable-vulture-pure.ngrok-free.app",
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
        baseUrl: "https://capable-vulture-pure.ngrok-free.app",
      });
      if (Array.isArray(response.data)) {
        setItems(response.data);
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
      params: { listId, listName: listDetails?.name || "Shopping List" },
    });
  };

  const handleDeleteItem = async (itemId: string) => {
    if (!user || !user.PK) return;
    setIsLoading(true);
    try {
      const userId = KeyToId(user.PK);
      await deleteListItem({
        path: { userId, listId, itemId },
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

  const handleBuyItem = async (itemId: string) => {
    if (!user || !user.PK) return;
    setIsLoading(true);
    try {
      const userId = KeyToId(user.PK);
      const filteredItem = items.find((item) => KeyToId(item.SK) === itemId);

      if (!filteredItem) {
        throw new Error("Item not found");
      }

      const newItem: ItemCreate = {
        name: filteredItem.name,
        quantity: filteredItem.quantity,
        unit: filteredItem.unit,
        price: filteredItem.price,
        expiresAt: filteredItem.expiresAt,
      };

      await createUserItem({
        body: newItem,
        path: { userId },
        baseUrl: "https://capable-vulture-pure.ngrok-free.app",
      });
    } catch (error) {
      console.error("Error adding item:", error);
      Alert.alert("Error", "Failed to add item. Please try again.");
    } finally {
      handleDeleteItem(itemId);
    }
  };

  const handleDeleteAllItems = async () => {
    if (!user || !user.PK) return;

    Alert.alert(
      "Delete All Items",
      "Are you sure you want to delete all items from this list?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            setIsLoading(true);
            try {
              const userId = KeyToId(user.PK);
              // Delete all items one by one
              for (const item of items) {
                await deleteListItem({
                  path: { userId, listId, itemId: KeyToId(item.SK) },
                  baseUrl: "https://capable-vulture-pure.ngrok-free.app",
                });
              }
              // Clear the items state
              setItems([]);
            } catch (error) {
              console.error("Failed to delete all items:", error);
              setError("Failed to delete all items. Please try again.");
            } finally {
              setIsLoading(false);
            }
          },
        },
      ]
    );
  };

  const renderItem = ({ item }: { item: Item }) => (
    <View className="mb-4 p-4 bg-white rounded-lg shadow-sm">
      <View className="flex-row justify-between items-center">
        <TouchableOpacity
          onPress={() => handleBuyItem(KeyToId(item.SK))}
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
        <View className="flex-1 mr-4">
          <Text className="text-lg font-psemibold text-primary">
            {item.name}
          </Text>
          <Text className="text-sm text-gray-500">
            Quantity: {item.quantity} {item.unit} | Price: ${item.price}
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

  return (
    <View className="flex-1 p-6">
      <View className="flex-1">
        <View className="flex-1 space-y-4">
          {/* Items Bubble */}
          <View className="flex-1 bg-highlight-25 rounded-3xl p-4">
            <Text className="text-2xl font-psemibold text-primary mb-4">
              {listDetails?.name || "Shopping List"}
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
                    No items added yet. Add one below!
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
            <View className="flex-row items-center p-2">
              <CustomButton
                title="Add Item"
                handlePress={handleAddItem}
                containerStyles="py-3 px-5 mr-2 bg-primary"
                textStyles="text-white"
                isLoading={isLoading}
              />
              <CustomButton
                title="Add Items From Image"
                handlePress={() => router.push("/(scan)/scanList")}
                containerStyles="py-3 px-5 mr-2 bg-primary"
                textStyles="text-white"
                isLoading={isLoading}
              />
              <CustomButton
                title="Back to Lists"
                handlePress={() => router.push(`/(tabs)/lists`)}
                containerStyles="py-3 px-5 mx-2 bg-secondary"
                textStyles="text-white"
              />
              <CustomButton
                title="Delete All"
                handlePress={handleDeleteAllItems}
                containerStyles="py-3 px-5 ml-2 bg-red-500"
                textStyles="text-white"
              />
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}
