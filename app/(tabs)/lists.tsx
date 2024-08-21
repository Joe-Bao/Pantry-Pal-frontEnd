import React from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

// Define an interface for the list item
interface ListItem {
  id: string;
  title: string;
}

// Mock data for demonstration
const mockLists: ListItem[] = [
  { id: '1', title: 'Groceries' },
  { id: '2', title: 'To-Do' },
  { id: '3', title: 'Books to Read' },
];

export default function Lists() {
  const router = useRouter();

  const renderItem = ({ item }: { item: ListItem }) => (
    <TouchableOpacity
      style={{ padding: 16, borderBottomWidth: 1, borderBottomColor: '#ccc' }}
      onPress={() => router.push(`/(stack)/list?id=${item.id}`)}
    >
      <Text>{item.title}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={mockLists}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
}