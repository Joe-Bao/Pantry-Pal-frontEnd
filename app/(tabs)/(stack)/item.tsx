import { Text } from "react-native";

interface ListItem {
  id: string;
  name: string;
  category: string;
  price: number;
  expiry?: Date;
}

// Create a Map to store the lists and their items
const mockItemsMap = new Map<string, { title: string; items: ListItem[] }>([
  [
    "1",
    {
      title: "Groceries",
      items: [
        {
          id: "101",
          name: "Apples",
          category: "Fruits",
          price: 3.99,
          expiry: new Date(2024, 10, 20),
        },
        {
          id: "102",
          name: "Bread",
          category: "Bakery",
          price: 2.5,
          expiry: new Date(2024, 10, 25),
        },
      ],
    },
  ],
  [
    "2",
    {
      title: "Holiday Shopping",
      items: [
        {
          id: "201",
          name: "Gift Wrapping Paper",
          category: "Stationery",
          price: 5.99,
        },
        {
          id: "202",
          name: "Holiday Lights",
          category: "Decorations",
          price: 12.99,
        },
      ],
    },
  ],
]);

export default function ItemDetails() {
  return <Text>HELLO</Text>;
}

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
