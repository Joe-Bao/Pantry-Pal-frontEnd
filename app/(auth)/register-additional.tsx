import React, { useState, useEffect } from "react";
import { View, Text, SafeAreaView, ScrollView, Image } from "react-native";
import { useAuth } from "../AuthContext";
import { useRouter } from "expo-router";
import { images } from "@/constants";
import FormField from "@/components/FormField";
import CustomButton from "@/components/CustomButton";
import { patchUser } from "@/utils/api/services.gen";
import { PatchedUserInfoPatch } from "@/utils/api/types.gen";
import { ALLOWED_DIETS, CapitalizeWords, KeyToId } from "@/utils/client/format";
import { API_BASE_URL } from "@/constants";
import LabeledSwitch from "@/components/LabeledSwitch";

export default function RegisterAdditional() {
  const [allergies, setAllergies] = useState("");
  const [diets, setDiets] = useState("");
  const [intolerances, setIntolerances] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const { user, completeRegistration } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      // If there's no user, redirect to the login page
      router.replace("/(auth)/login");
    }
  }, [user, router]);

  const handleSubmit = async () => {
    if (!user) {
      setError(
        "User information is not available. Please try logging in again."
      );
      return;
    }
    setIsSubmitting(true);
    setError("");

    try {
      // Add items like this to avoid sending empty arrays
      const additionalData: PatchedUserInfoPatch = {};
      if (allergies.trim()) {
        additionalData.allergies = allergies
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean);
      }
      if (diets.trim()) {
        additionalData.diets = diets
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean);
      }
      if (intolerances.trim()) {
        additionalData.intolerances = intolerances
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean);
      }

      const userId = KeyToId(user.PK);
      await patchUser({
        path: { userId: userId },
        body: additionalData,
        baseUrl: API_BASE_URL,
      });
    } catch (err) {
      setError("Failed to update information. Please try again.");
      console.error("Update error:", err);
    } finally {
      setIsSubmitting(false);
      completeRegistration();
    }
  };
  
  return (
    <SafeAreaView className="bg-highlight-25 h-full flex justify-center items-center">
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}
        showsVerticalScrollIndicator={false}
      >
        <View className="w-[350px] justify-center h-full px-4 my-6">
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
            otherStyles="mt-4"
          />
          <FormField
            title="Intolerances (comma-separated)"
            value={intolerances}
            handleChangeText={setIntolerances}
            placeholder="e.g., lactose, gluten"
            otherStyles="mt-4"
          />
          <View className={`relative space-y-2 mt-4`}>
            <Text className="text-lg text-secondary font-semibold">Diets</Text>
            {ALLOWED_DIETS.map((diet) => (
              <View className="mt-2" key={diet}>
                <LabeledSwitch
                  key={diet}
                  label={CapitalizeWords(diet)}
                  value={diets.includes(diet)}
                  onValueChange={(newValue) => {
                    if (newValue) {
                      setDiets((prev) => [...prev, diet].join(","));
                    } else {
                      setDiets((prev) => prev.split(",").filter((item) => item !== diet).join(","));
                    }
                  }}
                />
              </View>
            ))}
          </View>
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
