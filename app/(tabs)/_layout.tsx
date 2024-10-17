import { Tabs } from "expo-router";
import CustomHeader from "../../components/CustomHeader";
import { COLORS } from "@/constants/Colors";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        header: ({ options }) => (
          <CustomHeader title={options.title || route.name} />
        ),
        tabBarActiveTintColor: COLORS.primaryOrange,
        tabBarInactiveTintColor: COLORS.gray,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: "white",
          borderTopWidth: 1,
          borderTopColor: "white",
          height: 70,
        },
        tabBarLabelStyle: {
          justifyContent: "center",
          alignItems: "center",
          padding: 2,
        },
      })}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="home" size={30} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="lists"
        options={{
          title: "Shopping Lists",
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="checklist" size={30} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="pantry"
        options={{
          title: "Pantry",
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="kitchen" size={30} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="recipes"
        options={{
          title: "Suggested Recipes",
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="library-books" size={30} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="user-recipes"
        options={{
          title: "Favourite Recipes",
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="favorite" size={30} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="(stack)"
        options={{
          href: null,
          headerShown: false,
        }}
      />
    </Tabs>
  );
}
