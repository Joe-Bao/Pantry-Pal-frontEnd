import React, { useEffect, useState } from 'react';
import { View, Text, Image, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { getRecipeInfoWebApi, createUserRecipe, createRecipeItem } from '@/utils/api/services.gen';
import { useAuth } from '@/app/AuthContext';
import { RecipePreviewInfo, ItemCreate } from '@/utils/api/types.gen';
import { API_BASE_URL } from '@/constants';
import { KeyToId } from '@/utils/client/format';
import CustomButton from "@/components/CustomButton";

const RecipeDetailPage: React.FC = () => {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { user } = useAuth();
  const [recipeInfo, setRecipeInfo] = useState<RecipePreviewInfo | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const fetchRecipeInfo = async () => {
      if (!user || !user.PK || !id) {
        setError("Missing user information or recipe ID");
        setIsLoading(false);
        return;
      }

      try {
        const userId = KeyToId(user.PK);
        const response = await getRecipeInfoWebApi({
          path: {
            userId,
            recipeWebId: id as string
          },
          baseUrl: API_BASE_URL,
        });
        if (Array.isArray(response.error)) {
          response.error.forEach((err) => console.error(err));
        }
        if (response.data) {
          setRecipeInfo(response.data);
        } else {
          throw new Error("No recipe information received");
        }
      } catch (error) {
        setError("Failed to load recipe information. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchRecipeInfo();
  }, [id, user]);

  const addToFavorites = async () => {
    if (!user || !user.PK || !recipeInfo) {
      setError("Missing user information or recipe data");
      return;
    }
  
    try {
      const userId = KeyToId(user.PK);
      const recipeCreate = {
        name: recipeInfo.recipe.name,
        instructions: recipeInfo.recipe.instructions,
        servings: recipeInfo.recipe.servings,
        diets: recipeInfo.recipe.diets,
        summary: recipeInfo.recipe.summary,
        img: recipeInfo.recipe.img,
        readyInMinutes: recipeInfo.recipe.readyInMinutes
      };
  
      // Add the recipe to favorites
      const recipeResponse = await createUserRecipe({
        path: { userId },
        body: recipeCreate,
        baseUrl: API_BASE_URL,
      });
  
      if (recipeResponse.data) {
        const recipeId = KeyToId(recipeResponse.data.SK);
  
        // Add each ingredient as a RecipeItem
        for (const ingredient of recipeInfo.ingredients) {
          const itemCreate: ItemCreate = {
            name: ingredient.name,
            quantity: ingredient.quantity,
            unit: ingredient.unit,
            price: ingredient.price,
            expiresAt: ingredient.expiresAt,
          };
  
          await createRecipeItem({
            path: { userId, recipeId },
            body: itemCreate,
            baseUrl: API_BASE_URL,
          });
        }
  
        setIsFavorite(true);
        Alert.alert("Success", "Recipe and ingredients added to favorites!");
      } else {
        throw new Error("Failed to add recipe to favorites");
      }
    } catch (error) {
      setError("Failed to add recipe and ingredients to favorites. Please try again.");
    }
  };

  if (isLoading) {
    return (
      <View className="flex-1 justify-center items-center">
        <ActivityIndicator size="large" color="#0000ff" />
        <Text className="mt-4 text-primary text-lg">Loading recipe...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View className="flex-1 justify-center items-center">
        <Text className="text-red-500">{error}</Text>
      </View>
    );
  }

  if (!recipeInfo) {
    return (
      <View className="flex-1 justify-center items-center">
        <Text>No recipe information available.</Text>
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 p-6">
      <View className="bg-highlight-25 rounded-3xl p-4 mb-4">
        <Image
          source={{ uri: recipeInfo.recipe.img }}
          className="w-full h-48 rounded-lg mb-4"
        />
        <Text className="text-2xl font-pbold text-primary mb-2">{recipeInfo.recipe.name}</Text>
        <Text className="text-base text-secondary mb-2">Serves: {recipeInfo.recipe.servings}</Text>
        <Text className="text-base text-secondary mb-4">Ready in: {recipeInfo.recipe.readyInMinutes} minutes</Text>
        
        <Text className="text-lg font-psemibold text-primary mb-2">Ingredients:</Text>
        {recipeInfo.ingredients.map((ingredient, index) => (
          <Text key={index} className="text-base text-secondary mb-2">
            • {ingredient.name}
          </Text>
        ))}

        <Text className="text-lg font-psemibold text-primary mb-2 mt-4">Instructions:</Text>
        {recipeInfo.recipe.instructions.map((step, index) => (
          <Text key={index} className="text-base text-secondary mb-2">
            {index + 1}. {step}
          </Text>
        ))}

        <Text className="text-lg font-psemibold text-primary mb-2 mt-4">Diets:</Text>
        <Text className="text-base text-secondary mb-4">{recipeInfo.recipe.diets.join(', ')}</Text>

        <Text className="text-lg font-psemibold text-primary mb-2">Summary:</Text>
        <Text className="text-base text-secondary mb-4">{recipeInfo.recipe.summary}</Text>
      </View>

      <View className="flex-row justify-center space-x-2 px-12 mb-10">
      <CustomButton
        title={isFavorite ? "Added to Favorites" : "Add to Favorites"}
        handlePress={addToFavorites}
        containerStyles={`py-3 px-5 mr-6 flex-1 'bg-secondary'}`}
        textStyles="text-white text-center"
      />
      <CustomButton
        title="Back to Recipes"
        handlePress={() => router.push("/(tabs)/recipes")}
        containerStyles="py-3 px-5 ml-6 flex-1 bg-primary"
        textStyles="text-white text-center"
      />
    </View>

    </ScrollView>
  );
};

export default RecipeDetailPage;