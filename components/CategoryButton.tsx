import { View, Text, TouchableOpacity } from "react-native";
import React from "react";

interface CategoryButtonProps {
  category: {
    id: string;
    title: string;
    items: {
      name: string;
      expiry: number;
      current: number;
    }[];
  };
  isExpanded: boolean;
  onPress: () => void;
}

const CategoryButton: React.FC<CategoryButtonProps> = ({
  category,
  isExpanded,
  onPress,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="bg-highlight p-4 rounded-lg flex-row justify-between items-center"
    >
      {/* Display the category title */}
      <Text className="text-lg font-psemibold">{category.title}</Text>
      {/* Display the number of items in the category */}
      <Text className="text-sm text-gray-600">
        {category.items.length} items
      </Text>
    </TouchableOpacity>
  );
};

export default CategoryButton;
