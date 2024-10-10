import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  SafeAreaView,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "../app/AuthContext";

export default function CustomHeader({ title }: { title: string }) {
  const router = useRouter();
  const { user, logout } = useAuth();

  const navigateToHome = () => {
    router.replace("/(tabs)/");
  };

  return (
    <SafeAreaView className="bg-white border-b border-gray-200">
      <View className="flex-row items-center px-4 h-20">
        <View className="flex-1 items-start">
          <TouchableOpacity onPress={navigateToHome}>
            <Image
              source={require("../assets/images/pantrypal-logo-transparent.png")}
              className="w-20 h-20 object-contain"
            />
          </TouchableOpacity>
        </View>
        <View className="flex-2 items-center">
          <Text className="text-3xl font-psemibold text-primary text-center truncate">
            {title}
          </Text>
        </View>
        <View className="flex-1 flex-row justify-end items-center">
          <TouchableOpacity
            className="flex-row items-center mr-2"
            onPress={() => router.push("/(tabs)/(stack)/profile")}
          >
            <Text className="mr-2 text-base font-pmedium text-primary">
              {user?.username || "User"}
            </Text>
            <Ionicons name="person-circle-outline" size={28} color="#104911" />
          </TouchableOpacity>
          <TouchableOpacity onPress={logout}>
            <Ionicons name="log-out-outline" size={28} color="#104911" />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}