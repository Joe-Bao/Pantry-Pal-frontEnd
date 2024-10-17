import React, { useEffect, useState } from 'react';
import { View, Text, Image, ScrollView, useWindowDimensions, Pressable } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { RecipePreview } from '../../utils/api/types.gen';
import { useAuth } from '../AuthContext';
import { Ionicons } from '@expo/vector-icons';
import { previewUserItemRecipes } from '@/utils/api';
import { API_BASE_URL } from '../../constants';
import { KeyToId } from '@/utils/client/format';


// Update the RecipeCard component to be a clickable card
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
      <View className="absolute top-2 right-2 flex-row">
        <Pressable className="mr-2">
          <Ionicons name="heart-outline" size={24} color="white" />
        </Pressable>
        <Pressable>
          <Ionicons name="add-circle-outline" size={24} color="white" />
        </Pressable>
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

  useEffect(() => {
    const fetchRecipes = async () => {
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
    };

    fetchRecipes();
  }, [user]);

  if (error) {
    return <Text className="text-red-500 text-center p-4">{error}</Text>;
  }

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
          <Text className="text-2xl font-pbold text-primary mb-4 text-center">This Week's Recipes</Text>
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