import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const dummyRecipes = [
  { id: '1', name: 'Pasta Primavera', ingredients: 5, time: '30 mins' },
  { id: '2', name: 'Vegetable Stir Fry', ingredients: 7, time: '25 mins' },
  { id: '3', name: 'Tomato Soup', ingredients: 4, time: '20 mins' },
  // Add more recipes as needed
];

const IndexRecipes = () => {
  return (
    <View className="flex-1 bg-highlight-25 rounded-lg shadow-md">
      <FlatList
        ListHeaderComponent={
          <Text className="text-xl font-pbold text-primary p-4">Suggested Recipes</Text>
        }
        data={dummyRecipes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View className="bg-white p-3 mx-4 mb-3 rounded-md shadow-sm">
            <Text className="text-base font-psemibold text-primary mb-2">{item.name}</Text>
            <View className="flex-row justify-between">
              <View className="flex-row items-center">
                <Ionicons name="restaurant-outline" size={16} color="#548C2F" style={{ marginRight: 4 }} />
                <Text className="text-sm font-pmedium text-secondary">{item.ingredients} ingredients</Text>
              </View>
              <View className="flex-row items-center">
                <Ionicons name="time-outline" size={16} color="#548C2F" style={{ marginRight: 4 }} />
                <Text className="text-sm font-pmedium text-secondary">{item.time}</Text>
              </View>
            </View>
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 16 }}
      />
    </View>
  );
};

export default IndexRecipes;