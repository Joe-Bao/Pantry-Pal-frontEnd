import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  TouchableWithoutFeedback,
  RefreshControl,
} from "react-native";
import { useRouter } from "expo-router";
import CustomButton from "@/components/CustomButton";
import FormField from "@/components/FormField";
import { useAuth } from "@/app/AuthContext";
import { ShoppingList } from "@/utils/api/types.gen";
import { KeyToId } from "@/utils/client/format";
import { createUserList, deleteUserList } from "@/utils/api";
import { Ionicons } from '@expo/vector-icons';

export default function Lists() {
  const [lists, setLists] = useState<ShoppingList[]>([]);
  const [newListName, setNewListName] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const router = useRouter();
  const { fetchUserLists, user } = useAuth();

  useEffect(() => {
    loadLists();
  }, []);

  const loadLists = async () => {
    setIsLoading(true);
    setError("");
    try {
      const userLists = await fetchUserLists();
      setLists(userLists);
    } catch (error) {
      console.error("Failed to load lists:", error);
      setError("Failed to load lists. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadLists();
    setRefreshing(false);
  };

  const handleAddList = async () => {
    if (!newListName.trim()) {
      setError("Please enter a valid list name.");
      return;
    }
    if (!user || !user.PK) {
      setError("User information is missing. Please try logging in again.");
      return;
    }
    setIsLoading(true);
    setError("");
    try {
      const userId = KeyToId(user.PK);
      const requestBody = { name: newListName.trim() };
      
      const response = await createUserList({
        body: requestBody,
        path: { userId: userId },
        baseUrl: "http://localhost:8000",
      });
      if (response.data) {
        setLists((prevLists) => [...prevLists, response.data]);
        setNewListName("");
      } else {
        throw new Error("No data received from server");
      }
    } catch (error: unknown) {
      console.error("Failed to create list:", error);
      setError("Failed to create list. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteList = async (listId: string) => {
    if (!user || !user.PK) {
      setError("User information is missing. Please try logging in again.");
      return;
    }
    setIsLoading(true);
    setError("");
    try {
      const userId = KeyToId(user.PK);
      await deleteUserList({
        path: { userId: userId, listId: listId },
        baseUrl: "http://localhost:8000",
      });
      setLists((prevLists) => prevLists.filter((list) => KeyToId(list.SK) !== listId));
    } catch (error: unknown) {
      console.error("Failed to delete list:", error);
      setError("Failed to delete list. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };
  
  const renderItem = ({ item }: { item: ShoppingList }) => (
    <View key={item.SK} className="mb-4 p-4 bg-white rounded-lg shadow-sm">
      <TouchableOpacity
        className="flex-row justify-between items-center"
        onPress={() => router.push(`/(stack)/list?id=${KeyToId(item.SK)}`)}
      >
        <View>
          <Text className="text-lg font-psemibold text-primary">{item.name}</Text>
          <Text className="text-sm text-gray-500">
            Created: {new Date(item.createdAt * 1000).toLocaleDateString()}
          </Text>
        </View>

        <TouchableOpacity
          onPress={() => handleDeleteList(KeyToId(item.SK))}
          className="bg-red-500 rounded-lg py-2 px-3"
          activeOpacity={0.7}
        >
          <Text className="text-white font-psemibold text-base">Delete</Text>
        </TouchableOpacity>
      </TouchableOpacity>
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={100}
    >
      <View className="flex-1 bg-white p-6">
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View className="flex-1">
            <View className="flex-1 space-y-4">
              {/* Lists Bubble */}
              <View className="flex-1 bg-highlight-25 rounded-3xl p-4">
                <Text className="text-2xl font-psemibold text-primary mb-4">All Shopping Lists</Text>
                {isLoading && !refreshing ? (
                  <Text className="text-center text-primary mt-4">Loading...</Text>
                ) : (
                  <FlatList
                    data={lists}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.SK}
                    contentContainerStyle={{ paddingTop: 8 }}
                    keyboardShouldPersistTaps="handled"
                    refreshControl={
                      <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                    }
                    ListEmptyComponent={
                      <Text className="text-center text-primary mt-4">No lists found. Create one above!</Text>
                    }
                  />
                )}
              </View>
              {/* Entry Form Bubble */}
              <View className="bg-secondary-50/20 rounded-3xl p-4">
                <View className="flex-row items-center">
                  <FormField
                    value={newListName}
                    handleChangeText={setNewListName}
                    placeholder="Enter list name"
                    otherStyles="flex-1 mr-6 mb-4"
                    inputboxStyle="bg-white"
                  />
                  <CustomButton
                    title="Add New List"
                    handlePress={handleAddList}
                    containerStyles="py-2 px-8 h-[50px]" // Adjusted height and padding
                    textStyles="text-m" // Reduced text size
                    isLoading={isLoading}
                  />
                </View>
                {error ? <Text className="text-red-500 mt-2">{error}</Text> : null}
              </View>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </View>
    </KeyboardAvoidingView>
  );
}