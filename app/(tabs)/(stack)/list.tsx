import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  FlatList,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import FormField from "@/components/FormField";

interface ListItem {
  id: string;
  name: string;
}

export default function ListDetails() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const [items, setItems] = useState<ListItem[]>([]);
  const [itemName, setItemName] = useState("");

  // Handle adding a new item
  const handleAddItem = () => {
    if (!itemName.trim()) {
      return;
    }
    const newItem = {
      id: (items.length + 1).toString(),
      name: itemName.trim(),
    };
    setItems([...items, newItem]);
    setItemName("");
  };

  const renderItem = ({ item }: { item: ListItem }) => (
    <View className="p-4 bg-secondary-25 rounded-lg mb-4">
      <Text className="text-lg font-pregular">{item.name}</Text>
    </View>
  );

  return (
    <View className="flex-1 p-5">
      <Text className="text-2xl font-pbold text-primary mb-5">
        List Details for List ID: {id}
      </Text>
      {/* TODO: need to make this into the list name */}

      {/* Display the list of added items */}
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={
          <Text className="text-gray-50">No items added yet</Text>
        }
        className="mb-5"
      />

      {/* Input for adding a new item */}
      <FormField
        title="New Item"
        value={itemName}
        placeholder="Enter item name"
        handleChangeText={setItemName}
        otherStyles="mb-4"
      />

      <TouchableOpacity
        onPress={handleAddItem}
        className="py-3 px-5 bg-highlight-100 rounded-lg mb-4"
      >
        <Text className="text-white text-center">Add Item</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => router.push(`/(tabs)/lists`)}
        className="py-3 px-5 bg-secondary rounded-lg"
      >
        <Text className="text-white text-center">Back to Lists</Text>
      </TouchableOpacity>
    </View>
  );
}
