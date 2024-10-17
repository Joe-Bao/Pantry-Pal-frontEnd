import React, { useState } from "react";
import { useFocusEffect } from "@react-navigation/native";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Modal,
  RefreshControl,
} from "react-native";
import { useRouter } from "expo-router";
import CustomButton from "@/components/CustomButton";
import { useAuth } from "@/app/AuthContext";
import { KeyToId } from "@/utils/client/format";
import { getAllUserItems, deleteUserItem, patchUserItem, PatchedItemPatch } from "@/utils/api";
import { Item } from "@/utils/api/types.gen";
import { API_BASE_URL } from "@/constants";
import DateTimePicker from '@react-native-community/datetimepicker';

export default function PantryPage() {
  const router = useRouter();
  const { user } = useAuth();

  const [items, setItems] = useState<Item[]>([]);
  const [error, setError] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [expiryDate, setExpiryDate] = useState(new Date());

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
        baseUrl: API_BASE_URL,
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
        baseUrl: API_BASE_URL,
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

  const handleEnterExpiry = (itemId: string) => {
    setSelectedItemId(itemId);
    setExpiryDate(new Date()); // Set to current date by default
    setModalVisible(true);
  };

  const saveExpiryDate = async () => {
    if (!user || !user.PK || !selectedItemId) return;
    const userId = KeyToId(user.PK);
    const newExpiryDate = Math.floor(expiryDate.getTime() / 1000); // Convert to Unix timestamp
  
    try {
      const patchData: PatchedItemPatch = { expiresAt: newExpiryDate };
      
      const response = await patchUserItem({
        path: { userId, itemId: selectedItemId },
        body: patchData,
        baseUrl: API_BASE_URL,
      });
      
      // Update the item in the local state
      setItems((prevItems) =>
        prevItems.map((item) =>
          KeyToId(item.SK) === selectedItemId ? { ...item, expiresAt: newExpiryDate } : item
        )
      );
      setModalVisible(false);
    } catch (error) {
      console.error("Failed to update item expiry:", error);
      setError("Failed to update item expiry. Please try again.");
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
                item.expiresAt === 0 ? "text-yellow-500" : isExpiringSoon ? "text-red-500" : "text-gray-500"
              }`}
            >
              {item.expiresAt === 0 ? "No expiry set" : `Expires: ${expirationDate.toLocaleDateString()}`}
            </Text>
          </View>
          <View className="flex-row">
            {item.expiresAt === 0 && (
              <TouchableOpacity
                onPress={() => handleEnterExpiry(KeyToId(item.SK))}
                className="bg-blue-500 rounded-lg py-2 px-3 mr-2"
                activeOpacity={0.7}
              >
                <Text className="text-white font-psemibold text-base">
                  Enter Expiry
                </Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity
              onPress={() => handleDeleteItem(KeyToId(item.SK))}
              className="bg-red-500 rounded-lg py-2 px-3"
              activeOpacity={0.7}
            >
              <Text className="text-white font-psemibold text-base">Delete</Text>
            </TouchableOpacity>
          </View>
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
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View className="flex-1 justify-center items-center bg-black/50">
          <View className="bg-white p-6 rounded-lg w-4/5">
            <Text className="text-lg font-psemibold mb-4">Enter Expiry Date</Text>
            <DateTimePicker
              value={expiryDate}
              mode="date"
              display="default"
              onChange={(event, selectedDate) => {
                const currentDate = selectedDate || expiryDate;
                setExpiryDate(currentDate);
              }}
            />
            <View className="flex-row justify-end mt-4">
              <TouchableOpacity
                onPress={() => setModalVisible(false)}
                className="bg-gray-300 rounded-lg py-2 px-4 mr-2"
              >
                <Text>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={saveExpiryDate}
                className="bg-primary rounded-lg py-2 px-4"
              >
                <Text className="text-white">Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
