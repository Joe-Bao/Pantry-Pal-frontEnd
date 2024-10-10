import React from 'react';
import { View, Text, Image, ScrollView, useWindowDimensions, Pressable } from 'react-native';
import { Link, useRouter } from 'expo-router';

// Define the Recipe type
interface Recipe {
  id: number;
  name: string;
  serves: number;
  time: string;
  image: string;
}

// Update the recipes array with the Recipe type
const recipes: Recipe[] = [
  { id: 1, name: "Vegetarian Pasta Primavera", serves: 4, time: "30 mins", image: "https://placekitten.com/300/200" },
  { id: 2, name: "Grilled Lemon Herb Chicken", serves: 2, time: "45 mins", image: "https://placekitten.com/301/200" },
  { id: 3, name: "Spicy Tofu Stir-Fry", serves: 3, time: "25 mins", image: "https://placekitten.com/302/200" },
  { id: 4, name: "Creamy Mushroom Risotto", serves: 4, time: "40 mins", image: "https://placekitten.com/303/200" },
  { id: 5, name: "Baked Salmon with Dill", serves: 2, time: "35 mins", image: "https://placekitten.com/304/200" },
  { id: 6, name: "Quinoa Black Bean Salad", serves: 6, time: "20 mins", image: "https://placekitten.com/305/200" },
];

// Update the RecipeCard component to be a clickable card
const RecipeCard: React.FC<{ recipe: Recipe }> = ({ recipe }) => {
  const router = useRouter();

  return (
    <Pressable
      onPress={() => router.push(`/(stack)/recipe/${recipe.id}`)}
      className="bg-white rounded-lg shadow-md overflow-hidden m-2 w-[30%] min-w-[200px]"
    >
      <Image source={{ uri: recipe.image }} className="w-full h-36" />
      <View className="p-4">
        <Text className="text-base font-pbold text-primary mb-2" numberOfLines={2}>{recipe.name}</Text>
        <View className="flex-row justify-between">
          <Text className="text-xs font-pmedium text-secondary">Serves: {recipe.serves}</Text>
          <Text className="text-xs font-pmedium text-secondary">{recipe.time}</Text>
        </View>
      </View>
    </Pressable>
  );
};

const RecipesPage: React.FC = () => {
  const { width } = useWindowDimensions();
  const isLargeScreen = width >= 768;
  const padding = isLargeScreen ? 'p-8' : 'p-4';

  return (
    <View className="flex-1 bg-white p-6">
      <View className="flex-1 bg-secondary/20 items-center rounded-3xl p-4">
        <ScrollView 
          contentContainerStyle={{ 
            flexGrow: 1,
            justifyContent: 'center',
          }}
          className={padding}
        >
          <Text className="text-2xl font-pbold text-primary mb-6 text-center">This Week's Recipes</Text>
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