import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from "@/app/AuthContext";
import { getAllUserRecipes } from "@/utils/api";
import { Recipe } from "@/utils/api/types.gen";
import { KeyToId } from "@/utils/client/format";
import { useFocusEffect } from "@react-navigation/native";
import { API_BASE_URL } from "@/constants";

const IndexRecipes = () => {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();

  const fetchRecipes = useCallback(async () => {
    if (!user || !user.PK) return;
    setIsLoading(true);
    setError(null);
    try {
      const userId = KeyToId(user.PK);
      const response = await getAllUserRecipes({
        path: { userId },
        baseUrl: API_BASE_URL,
      });
      if (Array.isArray(response.data)) {
        setRecipes(response.data);
      } else {
        throw new Error("Invalid response format for recipes");
      }
    } catch (error) {
      console.error("Failed to load recipes:", error);
      setError("Failed to load recipes");
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  useFocusEffect(
    useCallback(() => {
      fetchRecipes();
    }, [fetchRecipes])
  );

  if (isLoading) {
    return (
      <View className="flex-1 bg-highlight-20 rounded-lg shadow-md justify-center items-center">
        <ActivityIndicator size="large" color="#548C2F" />
      </View>
    );
  }

  if (error) {
    return (
      <View className="flex-1 bg-highlight-25 rounded-lg shadow-md justify-center items-center">
        <Text className="text-red-500">{error}</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-highlight-25 rounded-lg shadow-md">
      <FlatList
        ListHeaderComponent={
          <Text className="text-xl font-pbold text-primary p-4">Favourite Recipes</Text>
        }
        ListEmptyComponent={
          <View className="flex-1 justify-center items-center p-4">
            <Text className="text-secondary">
              You don't have any favourited recipes yet. Go to suggested recipes to add one!
            </Text>
          </View>
        }
        data={recipes}
        keyExtractor={(item) => item.SK}
        renderItem={({ item }) => (
          <View className="bg-white p-3 mx-4 mb-3 rounded-md shadow-sm">
            <Text className="text-base font-psemibold text-primary mb-2">{item.name}</Text>
            <View className="flex-row justify-between">
              <View className="flex-row items-center">
                <Ionicons name="restaurant-outline" size={16} color="#548C2F" style={{ marginRight: 4 }} />
                <Text className="text-sm font-pmedium text-secondary">{item.servings} servings</Text>
              </View>
              <View className="flex-row items-center">
                <Ionicons name="time-outline" size={16} color="#548C2F" style={{ marginRight: 4 }} />
                <Text className="text-sm font-pmedium text-secondary">{item.readyInMinutes} mins</Text>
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