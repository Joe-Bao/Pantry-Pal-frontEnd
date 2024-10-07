// import { View, Text, ScrollView } from "react-native";
// import React, { useState } from "react";
// import { SafeAreaView } from "react-native-safe-area-context";
// import CategoryButton from "@/components/CategoryButton";

// const categoriesData = [
//   {
//     id: "1",
//     title: "Fruits",
//     items: [
//       { name: "Apples", expiry: 7, current: 3 },
//       { name: "Bananas", expiry: 3, current: 2 },
//       { name: "Oranges", expiry: 14, current: 7 },
//     ],
//   },
//   {
//     id: "2",
//     title: "Vegetables",
//     items: [
//       { name: "Carrots", expiry: 10, current: 5 },
//       { name: "Broccoli", expiry: 5, current: 5 },
//     ],
//   },
//   {
//     id: "3",
//     title: "Grains",
//     items: [
//       { name: "Rice", expiry: 365, current: -1 },
//       { name: "Pasta", expiry: 180, current: -3 },
//       { name: "Oats", expiry: 150, current: 5 },
//     ],
//   },
// ];

// export default function PantryPage() {
//   const [expandedCategories, setExpandedCategories] = useState<
//     Record<string, boolean>
//   >({});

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
//             {/* Conditionally render items in a horizontally scrollable grid if this category is expanded */}
//             {expandedCategories[category.id] && (
//               <ScrollView
//                 horizontal
//                 showsHorizontalScrollIndicator={false}
//                 className="mt-2"
//                 contentContainerStyle={{
//                   flexDirection: "row",
//                   flexWrap: "wrap",
//                 }}
//               >
//                 {category.items.map((item, index) => (
//                   <View
//                     key={index}
//                     className="w-36 h-36 bg-secondary rounded-lg justify-center items-center m-2"
//                   >
//                     <Text className="text-base text-white font-semibold">
//                       {item.name}
//                     </Text>
//                     <Text className="text-sm text-red-500 mt-1">
//                       {item.current} days until expiry
//                     </Text>
//                   </View>
//                 ))}
//               </ScrollView>
//             )}
//           </View>
//         ))}
//       </ScrollView>
//     </SafeAreaView>
//   );
// }

import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import CategoryButton from "@/components/CategoryButton";
import { useRouter } from "expo-router";

const categoriesData = [
  {
    id: "1",
    title: "Fruits",
    items: [
      { name: "Apples", expiry: 7, current: 3 },
      { name: "Bananas", expiry: 3, current: 2 },
      { name: "Oranges", expiry: 14, current: 7 },
    ],
  },
  {
    id: "2",
    title: "Vegetables",
    items: [
      { name: "Carrots", expiry: 10, current: 5 },
      { name: "Broccoli", expiry: 5, current: 5 },
    ],
  },
  {
    id: "3",
    title: "Grains",
    items: [
      { name: "Rice", expiry: 365, current: -1 },
      { name: "Pasta", expiry: 180, current: -3 },
      { name: "Oats", expiry: 150, current: 5 },
    ],
  },
];

export default function PantryPage() {
  const [expandedCategories, setExpandedCategories] = useState<
    Record<string, boolean>
  >({});
  const router = useRouter();

  const handleToggleCategory = (categoryId: string) => {
    setExpandedCategories((prevState) => ({
      ...prevState,
      [categoryId]: !prevState[categoryId],
    }));
  };

  const handleItemPress = (item: {
    name: string;
    expiry: number;
    current: number;
  }) => {
    router.push({
      pathname: "/(tabs)/(stack)/item",
      params: { item: JSON.stringify(item) },
    });
  };

  return (
    <SafeAreaView className="flex-1 p-4">
      <ScrollView>
        {categoriesData.map((category) => (
          <View key={category.id} className="mb-4">
            <CategoryButton
              category={category}
              isExpanded={expandedCategories[category.id] || false}
              onPress={() => handleToggleCategory(category.id)}
            />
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
                  <TouchableOpacity
                    key={index}
                    className="w-36 h-36 bg-secondary rounded-lg justify-center items-center m-2"
                    onPress={() => handleItemPress(item)}
                  >
                    <Text className="text-base text-white font-semibold">
                      {item.name}
                    </Text>
                    <Text className="text-sm text-red-500 mt-1">
                      {item.current} days until expiry
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            )}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
