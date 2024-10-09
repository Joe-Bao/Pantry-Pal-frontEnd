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

    setIsLoading(true);
    setError("");
    try {
      const response = await createUserList({
        body: { name: newListName.trim() },
        path: { userId: user?.PK || "" },
      });
      if (response.data) {
        setLists([...lists, response.data]);
        setNewListName("");
      } else {
        throw new Error("Failed to create list");
      }
    } catch (error) {
      console.error("Failed to create list:", error);
      setError("Failed to create list. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteList = async (listId: string) => {
    setIsLoading(true);
    setError("");
    try {
      await deleteUserList({
        path: { userId: user?.PK || "", listId },
      });
      setLists(lists.filter((list) => list.PK !== listId));
    } catch (error) {
      console.error("Failed to delete list:", error);
      setError("Failed to delete list. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const renderItem = ({ item }: { item: ShoppingList }) => (
    <View key={item.PK} className="mb-4 p-4 bg-highlight rounded-lg">
      <TouchableOpacity
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
        onPress={() => router.push(`/(stack)/list?id=${item.PK}`)}
      >
        <Text className="text-lg font-psemibold">{item.name}</Text>

        <TouchableOpacity
          onPress={() => handleDeleteList(item.PK)}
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
                keyExtractor={(item) => item.PK}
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