// import { View, Text, ScrollView } from "react-native";
// import React, { useState } from "react";
// import { SafeAreaView } from "react-native-safe-area-context";
// import CategoryButton from "@/components/CategoryButton";

// const categoriesData = [
//   {
//     id: "1",
//     title: "Fruits",
//     items: ["Apples", "Bananas", "Oranges"],
//   },
//   {
//     id: "2",
//     title: "Vegetables",
//     items: ["Carrots", "Broccoli", "Spinach"],
//   },
//   {
//     id: "3",
//     title: "Grains",
//     items: ["Rice", "Pasta", "Oats"],
//   },
// ];

// export default function PantryPage() {
//   // State to keep track of which category is expanded
//   const [expandedCategories, setExpandedCategories] = useState<
//     Record<string, boolean>
//   >({});

//   // Function to handle toggling the category view
//   const handleToggleCategory = (categoryId: string) => {
//     setExpandedCategories((prevState) => ({
//       ...prevState,
//       [categoryId]: !prevState[categoryId],
//     }));
//   };

//   return (
//     <SafeAreaView className="flex-1 p-4">
//       <ScrollView>
//         {/* Map through categoriesData to render each category */}
//         {categoriesData.map((category) => (
//           <View key={category.id} className="mb-4">
//             {/* Use CategoryButton component */}
//             <CategoryButton
//               category={category}
//               isExpanded={expandedCategories[category.id] || false}
//               onPress={() => handleToggleCategory(category.id)}
//             />
//             {/* Conditionally render items if this category is expanded */}
//             {expandedCategories[category.id] && (
//               <View className="mt-2 p-4 bg-gray-100 rounded-lg">
//                 {/* Map through items in the expanded category to display them */}
//                 {category.items.map((item, index) => (
//                   <Text key={index} className="text-base text-gray-700">
//                     - {item}
//                   </Text>
//                 ))}
//               </View>
//             )}
//           </View>
//         ))}
//       </ScrollView>
//     </SafeAreaView>
//   );
// }

import { View, Text, ScrollView } from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import CategoryButton from "@/components/CategoryButton";

const categoriesData = [
  {
    id: "1",
    title: "Fruits",
    items: ["Apples", "Bananas", "Oranges"],
  },
  {
    id: "2",
    title: "Vegetables",
    items: ["Carrots", "Broccoli", "Spinach"],
  },
  {
    id: "3",
    title: "Grains",
    items: ["Rice", "Pasta", "Oats"],
  },
];

export default function PantryPage() {
  const [expandedCategories, setExpandedCategories] = useState<
    Record<string, boolean>
  >({});

  const handleToggleCategory = (categoryId: string) => {
    setExpandedCategories((prevState) => ({
      ...prevState,
      [categoryId]: !prevState[categoryId],
    }));
  };

  return (
    <SafeAreaView className="flex-1 p-4">
      <ScrollView>
        {/* Map through categoriesData to render each category */}
        {categoriesData.map((category) => (
          <View key={category.id} className="mb-4">
            {/* Use CategoryButton component */}
            <CategoryButton
              category={category}
              isExpanded={expandedCategories[category.id] || false}
              onPress={() => handleToggleCategory(category.id)}
            />
            {/* Conditionally render items in a horizontally scrollable grid if this category is expanded */}
            {expandedCategories[category.id] && (
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                className="mt-2"
                contentContainerStyle={{
                  flexDirection: "row",
                  flexWrap: "wrap",
                }}
              >
                {category.items.map((item, index) => (
                  <View
                    key={index}
                    className="w-36 h-36 bg-secondary rounded-lg justify-center items-center m-2"
                  >
                    <Text className="text-base text-gray-700">{item}</Text>
                  </View>
                ))}
              </ScrollView>
            )}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
