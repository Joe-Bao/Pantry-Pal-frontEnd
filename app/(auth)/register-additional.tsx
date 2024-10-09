import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  Image,
} from "react-native";
import { useAuth } from "../AuthContext";
import { useRouter } from "expo-router";
import { images } from "@/constants";
import FormField from "@/components/FormField";
import CustomButton from "@/components/CustomButton";
import { patchUser } from "@/utils/api/services.gen";

export default function RegisterAdditional() {
  const [allergies, setAllergies] = useState("");
  const [diets, setDiets] = useState("");
  const [intolerances, setIntolerances] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  
  
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      // If there's no user, redirect to the login page
      router.replace("/(auth)/login");
    }
  }, [user, router]);

  const handleSubmit = async () => {
    if (!user) {
        setError("User information is not available. Please try logging in again.");
        return;
    }
    setIsSubmitting(true);
    setError("");

    try {
      const additionalData = {
        allergies: allergies.split(',').map(item => item.trim()),
        diets: diets.split(',').map(item => item.trim()),
        intolerances: intolerances.split(',').map(item => item.trim()),
      };

      await patchUser({
        path: { userId: user.PK },
        body: additionalData,
      });

      // Navigate to the main app screen after successful update
      router.replace("/(tabs)");
    } catch (err) {
      setError("Failed to update information. Please try again.");
      console.error("Update error:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView className="bg-highlight-25 h-full flex justify-center items-center">
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}
        showsVerticalScrollIndicator={false}
      >
        <View className="w-full justify-center h-full px-4 my-6">
          <Image
            source={images.tlogo}
            resizeMode="contain"
            className="w-[320px] h-[205px]"
          />
          <Text className="text-2xl text-primary font-psemibold mt-5">
            Additional Information
          </Text>
          <FormField
            title="Allergies (comma-separated)"
            value={allergies}
            handleChangeText={setAllergies}
            placeholder="e.g., peanuts, shellfish"
            otherStyles="mt-2"
          />
          <FormField
            title="Diets (comma-separated)"
            value={diets}
            handleChangeText={setDiets}
            placeholder="e.g., vegetarian, keto"
            otherStyles="mt-1"
          />
          <FormField
            title="Intolerances (comma-separated)"
            value={intolerances}
            handleChangeText={setIntolerances}
            placeholder="e.g., lactose, gluten"
            otherStyles="mt-1"
          />
          <CustomButton
            title="Complete Registration"
            handlePress={handleSubmit}
            containerStyles="mt-7"
            isLoading={isSubmitting}
          />
          {error ? (
            <Text className="text-red-500 text-center mt-4">{error}</Text>
          ) : null}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}