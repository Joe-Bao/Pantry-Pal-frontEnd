import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../app/AuthContext'; // Adjust this import path as needed

const SAGE_GREEN = '#8FBC8F';
const TEXT_COLOR = '#000000';

export default function CustomHeader({ title }: { title: string }) {
  const router = useRouter();
  const { user, logout } = useAuth();

  const navigateToHome = () => {
    router.replace('/(tabs)');
  };

  return (
    <View style={styles.header}>
      <View style={styles.leftContainer}>
        <TouchableOpacity onPress={navigateToHome}>
          <Text style={styles.brand}>WasteWarriors®</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.centerContainer}>
        <Text style={styles.title} numberOfLines={1}>{title}</Text>
      </View>
      <View style={styles.rightContainer}>
        <TouchableOpacity 
          style={styles.profileButton} 
          onPress={() => router.push('/(tabs)/(stack)/profile')}
        >
          <Text style={styles.username}>{user?.username || 'User'}</Text>
          <Ionicons name="person-circle-outline" size={36} color={TEXT_COLOR} />
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.logoutButton} 
          onPress={logout}
        >
          <Ionicons name="log-out-outline" size={36} color={TEXT_COLOR} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    height: 80,
    backgroundColor: SAGE_GREEN,
  },
  leftContainer: {
    flex: 1,
    alignItems: 'flex-start',
  },
  centerContainer: {
    flex: 2,
    alignItems: 'center',
  },
  rightContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  brand: {
    fontSize: 22,
    fontWeight: 'bold',
    color: TEXT_COLOR,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: TEXT_COLOR,
    textAlign: 'center',
  },
  profileButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 8,
  },
  username: {
    marginRight: 8,
    fontSize: 18,
    color: TEXT_COLOR,
  },
  logoutButton: {
  },
});