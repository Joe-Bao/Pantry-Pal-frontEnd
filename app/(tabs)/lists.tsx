import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import CustomButton from "@/components/CustomButton";
import FormField from "@/components/FormField";

// Define an interface for the list item
interface ListItem {
  id: string;
  title: string;
}

// Mock data for demonstration
const initialLists: ListItem[] = [
  { id: "1", title: "Groceries" },
  { id: "2", title: "Holiday Shopping" },
];

export default function Lists() {
  const [lists, setLists] = useState(initialLists);
  const [newListName, setNewListName] = useState("");
  const [error, setError] = useState(""); // For validation errors
  const router = useRouter();

  // Handle adding a new list
  const handleAddList = () => {
    if (!newListName.trim()) {
      setError("Please enter a valid list name."); // Show error if the input is empty
      return;
    }

    const newList = {
      id: (lists.length + 1).toString(),
      // title: `New List ${lists.length + 1}`,
      title: newListName.trim(),
    };
    setLists([...lists, newList]);
    // Clear name and errors
    setNewListName("");
    setError("");
  };

  // Handle deleting a list
  const handleDeleteList = (id: string) => {
    setLists(lists.filter((list) => list.id !== id));
  };

  // const renderItem = ({ item }: { item: ListItem }) => (
  //   <TouchableOpacity
  //     style={{ padding: 16, borderBottomWidth: 1, borderBottomColor: "#ccc" }}
  //     onPress={() => router.push(`/(stack)/list?id=${item.id}`)}
  //   >
  //     <Text>{item.title}</Text>
  //   </TouchableOpacity>
  // );

  // Handle rendering each list item
  const renderItem = ({ item }: { item: ListItem }) => (
    <View key={item.id} className="mb-4 p-4 bg-secondary-25 rounded-lg">
      <TouchableOpacity
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
        onPress={() => router.push(`/(stack)/list?id=${item.id}`)} // Navigate to list detail
      >
        <Text className="text-lg font-psemibold">{item.title}</Text>
        <TouchableOpacity onPress={() => handleDeleteList(item.id)}>
          <Text className="text-red-500">Delete</Text>
        </TouchableOpacity>
      </TouchableOpacity>
    </View>
  );

  return (
    <View className=" w-full h-full">
      <View className="flex-1 p-4">
        <Text className="text-2xl font-pbold mb-4">Shopping Lists</Text>

        <FlatList
          data={lists}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 20 }} // Add padding at bottom
        />

        <View className="flex-row items-center mb-4">
          <FormField
            title="New List Name"
            value={newListName}
            handleChangeText={setNewListName} // Update the list name state
            placeholder="Enter list name"
            otherStyles="flex-1 mr-2"
          />

          <CustomButton
            title="Add New List"
            handlePress={handleAddList}
            containerStyles="py-2 px-4 mt-8"
          />
        </View>
        {/* Show error message if list name is invalid */}
        {error ? <Text className="text-red-500 mb-4">{error}</Text> : null}
      </View>
    </View>

    // <View style={{ flex: 1 }}>
    //   <FlatList
    //     data={initialLists}
    //     renderItem={renderItem}
    //     keyExtractor={(item) => item.id}
    //   />
    // </View>
  );
}
