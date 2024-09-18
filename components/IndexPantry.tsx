import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

// Dummy data
const dummyPantryItems = [
  { id: '1', name: 'Pasta', quantity: 2, unit: 'boxes' },
  { id: '2', name: 'Tomato Sauce', quantity: 1, unit: 'jar' },
  { id: '3', name: 'Olive Oil', quantity: 500, unit: 'ml' },
  { id: '4', name: 'Onions', quantity: 3, unit: 'pcs' },
];

const IndexPantry= () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Pantry</Text>
      <FlatList
        data={dummyPantryItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.itemName}>{item.name}</Text>
            <Text style={styles.itemQuantity}>{item.quantity} {item.unit}</Text>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E6FFE6', // Light green
    padding: 10,
    borderRadius: 10,
    marginBottom: 5,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  itemName: {
    fontSize: 16,
  },
  itemQuantity: {
    fontSize: 16,
    color: '#666',
  },
});

export default IndexPantry;