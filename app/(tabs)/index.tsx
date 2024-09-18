import React from 'react';
import { View, StyleSheet } from 'react-native';
import IndexLists from '../../components/IndexLists';
import IndexPantry from '../../components/IndexPantry';
import IndexRecipes from '../../components/IndexRecipes';
import IndexStats from '../../components/IndexStats';

export default function HomePage() {
  return (
    <View style={styles.container}>
      <View style={styles.leftColumn}>
        <IndexLists />
      </View>
      <View style={styles.middleColumn}>
        <IndexPantry />
        <IndexRecipes />
      </View>
      <View style={styles.rightColumn}>
        <IndexStats />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    padding: 10,
    backgroundColor: 'white',
  },
  leftColumn: {
    flex: 1,
    marginRight: 5,
  },
  middleColumn: {
    flex: 2,
    marginHorizontal: 5,
  },
  rightColumn: {
    flex: 1,
    marginLeft: 5,
  },
});