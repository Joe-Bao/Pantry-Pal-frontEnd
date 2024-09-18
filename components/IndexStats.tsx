import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Dummy data
const dummyStats = {
  wasteReduced: 15.5, // in kg
  moneySaved: 78.20, // in dollars
  streakDays: 7,
};

const IndexStats = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Impact</Text>
      <View style={styles.statItem}>
        <Text style={styles.statLabel}>Waste Reduced:</Text>
        <Text style={styles.statValue}>{dummyStats.wasteReduced} kg</Text>
      </View>
      <View style={styles.statItem}>
        <Text style={styles.statLabel}>Money Saved:</Text>
        <Text style={styles.statValue}>${dummyStats.moneySaved.toFixed(2)}</Text>
      </View>
      <View style={styles.statItem}>
        <Text style={styles.statLabel}>Streak:</Text>
        <Text style={styles.statValue}>{dummyStats.streakDays} days</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFE6E6', // Light pink
    padding: 10,
    borderRadius: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  statItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  statLabel: {
    fontSize: 16,
  },
  statValue: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default IndexStats;