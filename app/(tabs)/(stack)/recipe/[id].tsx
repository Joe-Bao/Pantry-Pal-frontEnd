import React, { useEffect, useState } from 'react';
import { View, Text, Image, ScrollView, Button } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { getRecipeInfoWebApi, createUserRecipe } from '../../../../utils/api/services.gen';
import { useAuth } from '../../../../app/AuthContext';
import { RecipePreviewInfo } from '../../../../utils/api/types.gen';
import { API_BASE_URL } from '@/constants';
import { KeyToId } from '@/utils/client/format';

const RecipeDetailPage: React.FC = () => {
  const { id } = useLocalSearchParams();
  const { user } = useAuth();
  const [recipeInfo, setRecipeInfo] = useState<RecipePreviewInfo | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const fetchRecipeInfo = async () => {
      if (!user || !user.PK || !id) {
        setError("Missing user information or recipe ID");
        setLoading(false);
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
        setLoading(false);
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
  
      const response = await createUserRecipe({
        path: { userId },
        body: recipeCreate,
        baseUrl: API_BASE_URL,
      });
  
      if (response.data) {
        setIsFavorite(true);
      } else {
        throw new Error("Failed to add recipe to favorites");
      }
    } catch (error) {
      setError("Failed to add recipe to favorites. Please try again.");
    }
  };

  if (loading) {
    return <Text>Loading...</Text>;
  }

  if (!recipeInfo) {
    return <Text>No recipe information available.</Text>;
  }

  return (
    <ScrollView>
      <Image source={{ uri: recipeInfo.recipe.img }} style={{ width: '100%', height: 200 }} />
      <View style={{ padding: 16 }}>
        <Text style={{ fontSize: 24, fontWeight: 'bold' }}>{recipeInfo.recipe.name}</Text>
        <Text style={{ marginTop: 8 }}>Servings: {recipeInfo.recipe.servings}</Text>
        <Text>Ready in: {recipeInfo.recipe.readyInMinutes} minutes</Text>
        <Text style={{ marginTop: 16, fontWeight: 'bold' }}>Summary:</Text>
        <Text>{recipeInfo.recipe.summary}</Text>
        <Text style={{ marginTop: 16, fontWeight: 'bold' }}>Ingredients:</Text>
        {recipeInfo.ingredients.map((ingredient, index) => (
          <Text key={index}>{ingredient.name}</Text>
        ))}
        <Text style={{ marginTop: 16, fontWeight: 'bold' }}>Instructions:</Text>
        {recipeInfo.recipe.instructions.map((step, index) => (
          <Text key={index}>{index + 1}. {step}</Text>
        ))}
        <View style={{ marginTop: 16 }}>
          <Button
            title={isFavorite ? "Added to Favorites" : "Add to Favorites"}
            onPress={addToFavorites}
            disabled={isFavorite}
          />
        </View>
        {error && <Text style={{ marginTop: 8, color: 'red' }}>{error}</Text>}
      </View>
    </ScrollView>
  );
};

export default RecipeDetailPage;