import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, Image, ScrollView, useWindowDimensions, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { RecipePreview } from '../../utils/api/types.gen';
import { useAuth } from '../AuthContext';
import { Ionicons } from '@expo/vector-icons';
import { previewUserItemRecipes } from '@/utils/api';
import { API_BASE_URL } from '../../constants';
import { KeyToId } from '@/utils/client/format';

const RecipeCard: React.FC<{ recipe: RecipePreview }> = ({ recipe }) => {
  const router = useRouter();

  return (
    <Pressable
      onPress={() => router.push(`/(stack)/recipe/${recipe.id}`)}
      className="bg-white rounded-lg shadow-md overflow-hidden m-2 w-[30%] min-w-[200px] relative"
    >
      <Image source={{ uri: recipe.img }} className="w-full h-36" />
      <View className="p-4">
        <Text className="text-base font-pbold text-primary mb-2" numberOfLines={2}>{recipe.name}</Text>
      </View>
    </Pressable>
  );
};

const RecipesPage: React.FC = () => {
  const { width } = useWindowDimensions();
  const isLargeScreen = width >= 768;
  const padding = isLargeScreen ? 'p-8' : 'p-4';
  const [recipes, setRecipes] = useState<RecipePreview[]>([]);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();

  const fetchRecipes = useCallback(async () => {
    if (!user || !user.PK) return;

    try {
      const userId = KeyToId(user.PK);
      const response = await previewUserItemRecipes({
        path: { userId },
        baseUrl: API_BASE_URL,
      });

      if (response.data) {
        setRecipes(response.data);
      } else {
        throw new Error("No recipe data received");
      }
    } catch (error) {
      console.error('Error fetching recipes:', error);
      setError("Failed to load recipes. Please try again.");
    }
  }, [user]);

  useEffect(() => {
    fetchRecipes();
  }, [fetchRecipes]);

  if (error) {
    return <Text className="text-red-500 text-center p-4">{error}</Text>;
  }

  return (
    <View className="flex-1 p-6">
      <View className="flex-1 bg-secondary/20 items-center rounded-3xl p-4">
        <View className="flex-row justify-between w-full mb-4">
          <Text className="text-lg font-pmedium text-primary w-3/4">
            These recipes are tailored based on what's in your pantry. Discover new dishes with ingredients you already have!
          </Text>
          <Pressable onPress={fetchRecipes} className="bg-primary rounded-full p-2">
            <Ionicons name="refresh" size={24} color="white" />
          </Pressable>
        </View>
        <ScrollView 
          contentContainerStyle={{ 
            flexGrow: 1,
            justifyContent: 'center',
          }}
          className={padding}
        >
          <View className="flex-row flex-wrap justify-center">
            {recipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

export default RecipesPage;