import React, { useState, useCallback } from "react";
import { View, Text, SafeAreaView, ScrollView, Alert } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useFocusEffect } from "@react-navigation/native";
import CustomButton from "@/components/CustomButton";
import FormField from "@/components/FormField";
import { createListItem, createUserItem } from "@/utils/api/services.gen";
import { ItemCreate } from "@/utils/api/types.gen";
import { useAuth } from "@/app/AuthContext";
import { KeyToId } from "@/utils/client/format";
import { API_BASE_URL } from "@/constants";

export default function AddItem() {
  const router = useRouter();
  const { user } = useAuth();
  const { listId, listName } = useLocalSearchParams<{
    listId: string;
    listName: string;
  }>();
  const [itemName, setItemName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [unit, setUnit] = useState("");
  const [price, setPrice] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Function to reset form fields
  const resetForm = useCallback(() => {
    setItemName("");
    setQuantity("");
    setUnit("");
    setPrice("");
    setExpiryDate("");
    setIsSubmitting(false);
  }, []);

  // Use useFocusEffect to reset form when the screen comes into focus
  useFocusEffect(
    useCallback(() => {
      resetForm();
    }, [resetForm])
  );

  const handleAddItem = async () => {
    if (!user || !listId) {
      Alert.alert("Error", "User or list information is missing");
      return;
    }

    setIsSubmitting(true);

    try {
      const newItem: ItemCreate = {
        name: itemName,
        quantity: quantity,
        unit,
        price: price,
        expiresAt: expiryDate === "0" || expiryDate === "" ? 0 : Math.floor(new Date(expiryDate).getTime() / 1000), // Convert to Unix timestamp
      };

      const userId = KeyToId(user.PK);

      // add to pantry
      if (listId === "pantry") {
        await createUserItem({
          body: newItem,
          path: { userId },
          baseUrl: API_BASE_URL,
        });

        Alert.alert("Success", "Item added to pantry successfully");
        router.push(`/(tabs)/pantry`);

        // add to shopping list
      } else {
        await createListItem({
          body: newItem,
          path: { userId, listId },
          baseUrl: API_BASE_URL,
        });

        Alert.alert("Success", "Item added successfully");
        router.push(`/(tabs)/(stack)/list?id=${listId}`);
      }

      // Reset form after successful submission
      resetForm();
    } catch (error) {
      console.error("Error adding item:", error);
      Alert.alert("Error", "Failed to add item. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView className="bg-highlight-25 h-full flex justify-center items-center">
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}
        showsVerticalScrollIndicator={false}
      >
        <View className="w-full justify-center h-full px-4 my-6">
          <Text className="text-2xl text-primary font-psemibold mt-5">
            Add New Item to {listName}
          </Text>
          <FormField
            title="Item Name"
            value={itemName}
            handleChangeText={setItemName}
            placeholder="Enter item name"
            otherStyles="mt-2"
          />
          <FormField
            title="Quantity"
            value={quantity}
            handleChangeText={setQuantity}
            placeholder="Enter quantity"
            keyboardType="numeric"
            otherStyles="mt-1"
          />
          <FormField
            title="Unit"
            value={unit}
            handleChangeText={setUnit}
            placeholder="Enter unit (e.g., kg, lbs, pieces)"
            otherStyles="mt-1"
          />
          <FormField
            title="Price"
            value={price}
            handleChangeText={setPrice}
            placeholder="Enter price"
            keyboardType="numeric"
            otherStyles="mt-1"
          />
          <FormField
            title="Expiry Date"
            value={expiryDate}
            handleChangeText={setExpiryDate}
            placeholder="YYYY-MM-DD"
            otherStyles="mt-1"
          />
          <CustomButton
            title="Add Item"
            handlePress={handleAddItem}
            containerStyles="mt-7"
            isLoading={isSubmitting}
          />
          <CustomButton
            title="Back to List"
            handlePress={() => router.push(`/(tabs)/(stack)/list?id=${listId}`)}
            containerStyles="mt-4"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
