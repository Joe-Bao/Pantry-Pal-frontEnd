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
    <View key={item.SK} className="mb-4 p-4 bg-highlight rounded-lg">
      <TouchableOpacity
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
        onPress={() => router.push(`/(stack)/list?id=${KeyToId(item.SK)}`)}
      >
        <Text className="text-lg font-psemibold">{item.name}</Text>

        <TouchableOpacity
          onPress={() => handleDeleteList(KeyToId(item.SK))}
          className="bg-red-500 rounded-lg py-1 px-3"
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
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={{ flex: 1 }}>
          <View className="p-4">
            <Text className="text-2xl font-pbold mb-4">Shopping Lists</Text>
          </View>

          <View style={{ flex: 1 }}>
            {isLoading && !refreshing ? (
              <Text className="text-center">Loading...</Text>
            ) : (
              <FlatList
                data={lists}
                renderItem={renderItem}
                keyExtractor={(item) => item.SK}
                contentContainerStyle={{ paddingHorizontal: 16 }}
                keyboardShouldPersistTaps="handled"
                refreshControl={
                  <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                }
                ListEmptyComponent={
                  <Text className="text-center">No lists found. Create one below!</Text>
                }
              />
            )}
          </View>

          <View className="px-4">
            <View className="flex-row items-center mb-4">
              <FormField
                title="New List Name"
                value={newListName}
                handleChangeText={setNewListName}
                placeholder="Enter list name"
                otherStyles="flex-1 mr-2"
                inputboxStyle="bg-secondary/20"
              />

              <CustomButton
                title="Add New List"
                handlePress={handleAddList}
                containerStyles="py-2 px-4 mt-8"
                isLoading={isLoading}
              />
            </View>

            {error ? <Text className="text-red-500 mb-4">{error}</Text> : null}
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}