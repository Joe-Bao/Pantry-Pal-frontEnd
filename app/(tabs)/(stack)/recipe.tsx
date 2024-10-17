import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import CustomButton from "@/components/CustomButton";
import { useAuth } from "@/app/AuthContext";
import { KeyToId } from "@/utils/client/format";
import {
  getUserRecipe,
  patchUserRecipe,
  deleteUserRecipe,
} from "@/utils/api";
import { Recipe } from "@/utils/api/types.gen";
import { API_BASE_URL } from "@/constants";
import { parseSync } from "@babel/core";

export default function RecipeDetails() {
  const params = useLocalSearchParams();
  const router = useRouter();
  const { user } = useAuth();

  const recipeId: string = Array.isArray(params.id) ? params.id[0] : params.id;

  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [error, setError] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    if (user && user.PK) {
      loadRecipeDetails();
    }
  }, [recipeId, user]);

  const loadRecipeDetails = async () => {
    if (!user || !user.PK) return;
    setIsLoading(true);
    try {
      const userId = KeyToId(user.PK);
      const response = await getUserRecipe({
        path: { userId, recipeId },
        baseUrl: API_BASE_URL,
      });
      if (response.data) {
        setRecipe(response.data);
      } else {
        throw new Error("No recipe details received");
      }
    } catch (error) {
      console.error("Failed to load recipe details:", error);
      setError("Failed to load recipe details. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteRecipe = async () => {
    if (!user || !user.PK) return;
    Alert.alert(
      "Delete Recipe",
      "Are you sure you want to delete this recipe?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            setIsLoading(true);
            try {
              const userId = KeyToId(user.PK);
              await deleteUserRecipe({
                path: { userId, recipeId },
                baseUrl: API_BASE_URL,
              });
              router.replace("/(tabs)/recipes");
            } catch (error) {
              console.error("Failed to delete recipe:", error);
              setError("Failed to delete recipe. Please try again.");
            } finally {
              setIsLoading(false);
            }
          },
        },
      ]
    );
  };

  const handleAddToShoppingList = async () => {
    if (!user || !user.PK) return;
    setIsLoading(true);
    setIsLoading(false);
  }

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

  if (!recipe) {
    return (
      <View className="flex-1 justify-center items-center">
        <Text>No recipe found</Text>
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 p-6">
      <View className="bg-highlight-25 rounded-3xl p-4 mb-4">
        <Image
          source={{ uri: recipe.img }}
          className="w-full h-48 rounded-lg mb-4"
        />
        <Text className="text-2xl font-pbold text-primary mb-2">{recipe.name}</Text>
        <Text className="text-base text-secondary mb-2">Serves: {recipe.servings}</Text>
        <Text className="text-base text-secondary mb-4">Ready in: {recipe.readyInMinutes} minutes</Text>

        <Text className="text-lg font-psemibold text-primary mb-2">Instructions:</Text>
        {recipe.instructions.map((step, index) => (
          <Text key={index} className="text-base text-secondary mb-2">
            {index + 1}. {step}
          </Text>
        ))}

        <Text className="text-lg font-psemibold text-primary mb-2 mt-4">Diets:</Text>
        <Text className="text-base text-secondary mb-4">{recipe.diets.join(', ')}</Text>

        <Text className="text-lg font-psemibold text-primary mb-2">Summary:</Text>
        <Text className="text-base text-secondary mb-4">{recipe.summary}</Text>
      </View>

      <View className="flex-row justify-center space-x-2 px-12 mb-10">
      <CustomButton
          title="Add Ingredients to New Shopping List"
          handlePress={handleAddToShoppingList}
          containerStyles="py-3 px-5 mr-6 flex-1 bg-secondary"
          textStyles="text-white text-center"
        />
        <CustomButton
          title="Remove Recipe from Favourites"
          handlePress={handleDeleteRecipe}
          containerStyles="py-3 px-5 flex-1 bg-red-500"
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
}