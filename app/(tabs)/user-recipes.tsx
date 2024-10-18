import React, { useState, useCallback } from 'react';
import { View, Text, Image, ScrollView, useWindowDimensions, Pressable } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { useFocusEffect } from '@react-navigation/native';
import { getAllUserRecipes } from '@/utils/api';
import { Recipe } from '@/utils/api/types.gen';
import { useAuth } from '@/app/AuthContext';
import { KeyToId } from '@/utils/client/format';
import { API_BASE_URL } from '@/constants';


const RecipeCard: React.FC<{ recipe: Recipe }> = ({ recipe }) => {
    const router = useRouter();
  
    return (
      <Pressable
        onPress={() => router.push(`/(stack)/recipe?id=${KeyToId(recipe.SK)}`)}
        className="bg-white rounded-lg shadow-md overflow-hidden m-2 w-[30%] min-w-[200px]"
      >
        <Image source={{ uri: recipe.img }} className="w-full h-36" />
        <View className="p-4">
          <Text className="text-base font-pbold text-primary mb-2" numberOfLines={2}>{recipe.name}</Text>
          <View className="flex-row justify-between">
            <Text className="text-xs font-pmedium text-secondary">Serves: {recipe.servings}</Text>
            <Text className="text-xs font-pmedium text-secondary">{recipe.readyInMinutes} min</Text>
          </View>
        </View>
      </Pressable>
    );
  };

  const UserRecipesPage: React.FC = () => {
    const { width } = useWindowDimensions();
    const isLargeScreen = width >= 768;
    const padding = isLargeScreen ? 'p-8' : 'p-4';
    const { user } = useAuth();
    const [recipes, setRecipes] = useState<Recipe[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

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
            if (response.data) {
                setRecipes(response.data);
            } else {
                throw new Error("Invalid response format for recipes");
            }
        } catch (err) {
            console.error("Failed to load recipes:", err);
            setError("Failed to load recipes. Please try again.");
        } finally {
            setIsLoading(false);
        }
    }, [user]);

    useFocusEffect(
        useCallback(() => {
            fetchRecipes();
        }, [fetchRecipes])
    );

      return (
        <View className="flex-1 p-6">
          <View className="flex-1 bg-secondary/20 items-center rounded-3xl p-4">
            <ScrollView 
              contentContainerStyle={{ 
                flexGrow: 1,
                justifyContent: 'center',
              }}
              className={padding}
            >
              <Text className="text-2xl font-pbold text-primary mb-4 text-center">My Recipes</Text>
              {isLoading ? (
                <Text className="text-center">Loading recipes...</Text>
              ) : error ? (
                <Text className="text-center text-red-500">{error}</Text>
              ) : recipes.length === 0 ? (
                <Text className="text-center">No recipes found. Add some recipes to get started!</Text>
              ) : (
                <View className="flex-row flex-wrap justify-center">
                  {recipes.map((recipe) => (
                    <RecipeCard key={KeyToId(recipe.SK)} recipe={recipe} />
                  ))}
                </View>
              )}
            </ScrollView>
          </View>
        </View>
      );
    };

export default UserRecipesPage;