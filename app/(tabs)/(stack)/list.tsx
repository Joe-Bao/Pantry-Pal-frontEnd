import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Platform,
  Keyboard,
  TouchableOpacity,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import FormField from "@/components/FormField";
import CustomButton from "@/components/CustomButton";
import { Ionicons } from "@expo/vector-icons";

interface ListItem {
  id: string;
  name: string;
  category: string;
  price: number;
  expiry?: number;
}

// Create a Map to store the lists and their items
const mockItemsMap = new Map<string, { title: string; items: ListItem[] }>([
  [
    "1",
    {
      title: "Groceries",
      items: [
        { id: "101", name: "Apples", category: "Fruits", price: 3.99 },
        { id: "102", name: "Bread", category: "Bakery", price: 2.5 },
      ],
    },
  ],
  [
    "2",
    {
      title: "Holiday Shopping",
      items: [
        {
          id: "201",
          name: "Gift Wrapping Paper",
          category: "Stationery",
          price: 5.99,
        },
        {
          id: "202",
          name: "Holiday Lights",
          category: "Decorations",
          price: 12.99,
        },
      ],
    },
  ],
]);

export default function ListDetails() {
  const params = useLocalSearchParams(); // Get parameters passed in the route
  const router = useRouter();

  // Ensure id is explicitly treated as a string
  const id: string = Array.isArray(params.id) ? params.id[0] : params.id;

  const [listTitle, setListTitle] = useState<string>("");
  const [items, setItems] = useState<ListItem[]>([]);
  const [newItemName, setNewItemName] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [isEditing, setIsEditing] = useState<boolean>(false);

  useEffect(() => {
    // Retrieve the list and its items using the Map
    const listData = mockItemsMap.get(id);
    if (listData) {
      setListTitle(listData.title); // Set the list title
      setItems(listData.items); // Set the items for the list
    } else {
      setListTitle("Shopping List");
      setItems([]);
    }
  }, [id]);

  // Render each item in the list
  const renderItem = ({ item }: { item: ListItem }) => (
    <View className="p-4 bg-secondary-25 rounded-lg mb-4 flex-row items-center">
      {/* Checkbox */}
      <View>
        <TouchableOpacity
          // TODO: change to handleAddtoPantry when done
          onPress={() => handleDeleteItem(item.id)}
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
        <Text className="text-sm text-gray-500">Category: {item.category}</Text>
      </View>
      <Text className="text-sm text-gray-500 ml-auto">
        Price: ${item.price.toFixed(2)}
      </Text>
      {isEditing && (
        <TouchableOpacity
          onPress={() => handleDeleteItem(item.id)}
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

  // Handle adding a new item
  const handleAddItem = () => {
    if (!newItemName.trim()) {
      setError("Please enter a valid item name."); // Show error for empty input
      return;
    }

    const newItem = {
      id: (items.length + 1).toString(),
      name: newItemName.trim(),
      category: "Misc", // Default category
      price: 0.0, // Default price
    };

    setItems([...items, newItem]);
    setNewItemName(""); // Clear the input
    setError(""); // Clear the error
  };

  // Handle deleting an item
  const handleDeleteItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id));
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={100}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={{ flex: 1, padding: 16 }}>
          {/* Display the title of the list */}
          <View className="flex-row items-center mb-5">
            <Text className="text-2xl font-pbold text-primary flex-1">
              {listTitle}
            </Text>
            <CustomButton
              title={isEditing ? "Done" : "Edit"}
              handlePress={() => setIsEditing(!isEditing)}
              containerStyles="py-2 px-4 bg-primary"
              textStyles="text-white"
            />
          </View>

          {/* Display the list of items */}
          <FlatList
            data={items}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            ListEmptyComponent={
              <Text className="text-gray-500">No items added yet</Text>
            }
            className="mb-5"
            keyboardShouldPersistTaps="handled"
          />

          {/* Input for adding a new item */}
          <View className="flex-row items-center mb-4">
            <FormField
              title="New Item"
              value={newItemName}
              handleChangeText={setNewItemName}
              placeholder="Enter item name"
              otherStyles="flex-1 mr-2"
              inputboxStyle="bg-secondary/20"
            />

            <CustomButton
              title="Add Item"
              handlePress={handleAddItem}
              containerStyles="py-0 px-4 mt-7"
            />
          </View>

          {/* Error message */}
          {error ? <Text className="text-red-500 mb-4">{error}</Text> : null}

          <CustomButton
            title="Back to Lists"
            handlePress={() => router.push(`/(tabs)/lists`)} // Navigate back to the main list
            containerStyles="py-3 px-5 bg-secondary"
            textStyles="text-white"
          />
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}
