import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useAuth } from '../../AuthContext';

export default function ProfilePage() {
  const { user } = useAuth();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>
      <Text>Username: {user?.username || 'Not logged in'}</Text>
      {/* Add more user information here */}
    </View>
  );
}

const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    title: {
      fontSize: 24,
      fontWeight: 'bold',
      marginBottom: 20,
    },
  });