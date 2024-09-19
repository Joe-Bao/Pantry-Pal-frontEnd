import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type IconName = 'cart-outline' | 'home-outline' | 'restaurant-outline';

const dummyLists: Array<{ id: string; title: string; icon: IconName }> = [
  { id: '1', title: 'Groceries', icon: 'cart-outline' },
  { id: '2', title: 'Household Items', icon: 'home-outline' },
  { id: '3', title: 'Recipes to Try', icon: 'restaurant-outline' },
];

const IndexLists = () => {
  return (
    <View className="flex-1 bg-secondary-50/20 rounded-lg shadow-md">
      <FlatList
        ListHeaderComponent={
          <Text className="text-xl font-pbold text-primary p-4">My Lists</Text>
        }
        data={dummyLists}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View className="flex-row items-center bg-white p-3 mx-4 mb-3 rounded-md shadow-sm">
            <Ionicons 
              name={item.icon} 
              size={24} 
              color="#548C2F" 
              style={{ marginRight: 12 }}
            />
            <Text className="text-base font-pmedium text-primary">{item.title}</Text>
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 16 }}
      />
    </View>
  );
};

export default IndexLists;