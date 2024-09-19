import React from 'react';
import { View, Text, FlatList } from 'react-native';

const dummyPantryItems = [
  { id: '1', name: 'Pasta', quantity: 2, unit: 'boxes' },
  { id: '2', name: 'Tomato Sauce', quantity: 1, unit: 'jar' },
  { id: '3', name: 'Olive Oil', quantity: 500, unit: 'ml' },
  { id: '4', name: 'Onions', quantity: 3, unit: 'pcs' },
];

const IndexPantry = () => {
  return (
    <View className="flex-1 bg-secondary/20 rounded-lg shadow-md">
      <FlatList
        ListHeaderComponent={
          <Text className="text-xl font-pbold text-primary p-4">My Pantry</Text>
        }
        data={dummyPantryItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View className="flex-row justify-between bg-white p-3 mx-4 mb-3 rounded-md shadow-sm">
            <Text className="text-base font-pmedium text-primary">{item.name}</Text>
            <Text className="text-base font-psemibold text-highlight-100">{item.quantity} {item.unit}</Text>
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 16 }}
      />
    </View>
  );
};

export default IndexPantry;