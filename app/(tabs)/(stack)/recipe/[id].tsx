import React from 'react';
import { View, Text, Image, ScrollView, useWindowDimensions } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

// Define the Recipe type
interface Recipe {
  id: number;
  name: string;
  serves: number;
  time: string;
  image: string;
  ingredients: string[];
  instructions: string[];
}

// Define the type for recipeData
type RecipeData = {
  [key: number]: Recipe;
};

// Updated recipeData with proper typing
const recipeData: RecipeData = {
  1: {
    id: 1,
    name: "Vegetarian Pasta Primavera",
    serves: 4,
    time: "30 mins",
    image: "https://placekitten.com/300/200",
    ingredients: [
      "8 oz pasta",
      "1 cup mixed vegetables (bell peppers, zucchini, carrots)",
      "2 cloves garlic, minced",
      "1/4 cup olive oil",
      "1/4 cup grated Parmesan cheese",
      "Salt and pepper to taste",
    ],
    instructions: [
      "1. Cook pasta according to package instructions. Drain and set aside.",
      "2. In a large skillet, heat olive oil over medium heat. Add minced garlic and sauté for 1 minute.",
      "3. Add mixed vegetables to the skillet and cook for 5-7 minutes until tender-crisp.",
      "4. Add cooked pasta to the skillet and toss with vegetables.",
      "5. Sprinkle with Parmesan cheese, salt, and pepper. Toss to combine.",
      "6. Serve hot and enjoy your Vegetarian Pasta Primavera!",
    ],
  },
  // Add more recipes here as needed
};

const RecipePage: React.FC = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const recipeId = id ? parseInt(id, 10) : null;
  const recipe = recipeId !== null ? recipeData[recipeId] : undefined;

  const { width } = useWindowDimensions();
  const isLargeScreen = width >= 768;
  const padding = isLargeScreen ? 'p-8' : 'p-4';

  if (!recipe) {
    return (
      <View className="flex-1 justify-center items-center">
        <Text>Recipe not found</Text>
      </View>
    );
  }

  return (
    <ScrollView className={`flex-1 bg-white ${padding}`}>
      <Image source={{ uri: recipe.image }} className="w-full h-64 rounded-lg mb-4" />
      <Text className="text-3xl font-pbold text-primary mb-2">{recipe.name}</Text>
      <View className="flex-row justify-between mb-4">
        <Text className="text-base font-pmedium text-secondary">Serves: {recipe.serves}</Text>
        <Text className="text-base font-pmedium text-secondary">Time: {recipe.time}</Text>
      </View>
      
      <Text className="text-xl font-pbold text-primary mb-2">Ingredients:</Text>
      {recipe.ingredients.map((ingredient, index) => (
        <Text key={index} className="text-base mb-1">• {ingredient}</Text>
      ))}
      
      <Text className="text-xl font-pbold text-primary mt-4 mb-2">Instructions:</Text>
      {recipe.instructions.map((step, index) => (
        <Text key={index} className="text-base mb-2">{step}</Text>
      ))}
    </ScrollView>
  );
};

export default RecipePage;