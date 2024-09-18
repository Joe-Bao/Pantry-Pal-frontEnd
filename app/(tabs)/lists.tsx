import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import CustomButton from "@/components/CustomButton";


// Define an interface for the list item
interface ListItem {
  id: string;
  title: string;
}

// Mock data for demonstration
const initialLists: ListItem[] = [
  { id: '1', title: 'Groceries' },
  { id: '2', title: 'Holiday Shopping' },
];

export default function Lists() {
  const [lists, setLists] = useState(initialLists); // Manage list state
  const router = useRouter();

  // Handle adding a new list
  const handleAddList = () => {
    const newList = {
      id: (lists.length + 1).toString(),
      title: `New List ${lists.length + 1}`,
    };
    setLists([...lists, newList]);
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
    <View key={item.id} className="mb-4 p-4 bg-gray-100 rounded-lg">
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
    <View className="bg-highlight-25 w-full h-full">
      <ScrollView>
        <View className="flex-1 p-4">
          <Text className="text-2xl font-pbold mb-4">Shopping Lists</Text>

          <CustomButton
            title="Add New List"
            handlePress={handleAddList}
            containerStyles="mb-4"
          />

          <FlatList
            data={lists}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingBottom: 20 }} // Add padding at bottom
          />
        </View>
      </ScrollView>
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