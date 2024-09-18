import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

// Dummy data
const dummyLists = [
  { id: '1', title: 'Groceries' },
  { id: '2', title: 'Household Items' },
  { id: '3', title: 'Recipes to Try' },
];

const IndexLists = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Lists</Text>
      <FlatList
        data={dummyLists}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.listItem}>
            <Text>{item.title}</Text>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E6F3FF', // Light blue
    padding: 10,
    borderRadius: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  listItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
});

export default IndexLists;