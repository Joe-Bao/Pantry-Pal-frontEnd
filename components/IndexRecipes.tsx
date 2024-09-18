import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

// Dummy data
const dummyRecipes = [
  { id: '1', name: 'Pasta Primavera', ingredients: 5, time: '30 mins' },
  { id: '2', name: 'Vegetable Stir Fry', ingredients: 7, time: '25 mins' },
  { id: '3', name: 'Tomato Soup', ingredients: 4, time: '20 mins' },
];

const IndexRecipes = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Suggested Recipes</Text>
      <FlatList
        data={dummyRecipes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.recipeItem}>
            <Text style={styles.recipeName}>{item.name}</Text>
            <Text style={styles.recipeDetails}>{item.ingredients} ingredients • {item.time}</Text>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFE6', // Light yellow
    padding: 10,
    borderRadius: 10,
    marginTop: 5,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  recipeItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  recipeName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  recipeDetails: {
    fontSize: 14,
    color: '#666',
  },
});

export default IndexRecipes;