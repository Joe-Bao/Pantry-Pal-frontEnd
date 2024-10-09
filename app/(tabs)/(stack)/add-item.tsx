import { View, Text, ScrollView } from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import FormField from "@/components/FormField";
import CustomButton from "@/components/CustomButton";

export default function AddItem() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [expiry, setExpiry] = useState("");
  const [current, setCurrent] = useState("");

  const handleAddItem = () => {
    const newItem = {
      name,
      expiry: parseInt(expiry),
      current: parseInt(current),
    };
    console.log("New Item Added:", newItem);
    router.back(); // Navigate back to PantryPage
  };

  return (
    <ScrollView className="flex-1 p-4">
      <Text className="text-2xl font-semibold mb-4">Add New Item</Text>
      <FormField
        title="Name"
        value={name}
        placeholder="Enter item name"
        handleChangeText={(text) => setName(text)}
      />
      <FormField
        title="Expiry (days)"
        value={expiry}
        placeholder="Enter expiry days"
        keyboardType="numeric"
        handleChangeText={(text) => setExpiry(text)}
        otherStyles="mt-4"
      />
      <FormField
        title="Quantity"
        value={current}
        placeholder="Enter quantity"
        keyboardType="numeric"
        handleChangeText={(text) => setCurrent(text)}
        otherStyles="mt-4"
      />
      <CustomButton
        title="Add Item"
        handlePress={handleAddItem}
        containerStyles="bg-secondary mt-6"
        textStyles="text-white"
      />
    </ScrollView>
  );
}
