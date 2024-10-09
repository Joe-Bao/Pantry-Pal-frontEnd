import React, { useState } from "react";
import {
  View,
  TouchableOpacity,
  Text,
  SafeAreaView,
  ScrollView,
  Image,
  FlatList,
} from "react-native";
import { useAuth } from "../AuthContext";
import { useRouter } from "expo-router";
import { images } from "@/constants";
import FormField from "@/components/FormField";
import CustomButton from "@/components/CustomButton";
import { Ionicons } from "@expo/vector-icons";

export default function Register() {
  const [username, setUsername] = useState("");
  const [dob, setDob] = useState(""); // State for date of birth

  const [isSubmitting, setIsSubmitting] = useState(false); // State for button loading

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [selectedAllergies, setSelectedAllergies] = useState<string[]>([]);
  const [dropdownOpen, setDropdownOpen] = useState<boolean>(false);

  // TO DO: once we have a register function in useAuth change this
  const { login } = useAuth();
  const router = useRouter();

  const allergiesOptions: string[] = [
    "Peanuts",
    "Tree nuts",
    "Milk",
    "Eggs",
    "Wheat",
    "Soy",
    "Fish",
    "Shellfish",
  ];

  const handleSelectAllergy = (allergy: string): void => {
    setSelectedAllergies((prevSelected: string[]) =>
      prevSelected.includes(allergy)
        ? prevSelected.filter((item: string) => item !== allergy)
        : [...prevSelected, allergy]
    );
  };

  const handleLogin = async () => {
    try {
      await login(email, password);
      // ONCE REGISTER IN useAuth is done
      // await register({ username, email, password, dob }); // Update the register logic to include the additional fields

      setError("");
    } catch (err) {
      setError("Sign up failed. Please try again.");
      setIsSubmitting(false); // Stop loading if error
    }
  };

  const navigateToLogin = () => {
    router.push("/(auth)/login");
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
            Register to Pantry Pal
          </Text>

          <FormField
            title="Username"
            value={username}
            handleChangeText={setUsername}
            placeholder="Username"
            otherStyles="mt-2"
          />

          <FormField
            title="Email"
            value={email}
            handleChangeText={setEmail}
            placeholder="Email"
            keyboardType="email-address"
            otherStyles="mt-1"
          />

          <FormField
            title="Password"
            value={password}
            handleChangeText={setPassword}
            placeholder="Password"
            otherStyles="mt-1"
          />

          <FormField
            title="Date of Birth"
            value={dob}
            handleChangeText={setDob}
            placeholder="YYYY-MM-DD"
            otherStyles="mt-1"
          />

          {/* Allergies -- List[str], make into drop down list */}
          <Text className="text-lg font-psemibold mt-5 text-primary">
            Allergies
          </Text>
          <TouchableOpacity
            onPress={() => setDropdownOpen(!dropdownOpen)}
            className="flex flex-row justify-between items-center bg-highlight-10 border border-gray p-3 rounded-lg mt-2"
          >
            <Text className="text-sm text-black">
              {selectedAllergies.length > 0
                ? selectedAllergies.join(", ")
                : "Select allergies"}
            </Text>
            <Ionicons
              name={dropdownOpen ? "chevron-up" : "chevron-down"}
              size={20}
              color="black"
            />
          </TouchableOpacity>

          {/* Diets -- List[str] */}
          {/* Intollerances -- List[str] */}

          <CustomButton
            title="Register"
            handlePress={handleLogin} // Using the handleLogin function
            containerStyles="mt-7"
            isLoading={isSubmitting} // Pass loading state to CustomButton
          />

          <View className="flex justify-center pt-5 flex-row gap-2">
            <Text className="text-base text-secondary font-pregular">
              Already have an account?
            </Text>
            <TouchableOpacity onPress={navigateToLogin}>
              <Text className="text-base font-psemibold text-highlight-100">
                Log in here
              </Text>
            </TouchableOpacity>
          </View>

          {error ? (
            <Text className="text-red-500 text-center mt-4">{error}</Text>
          ) : null}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
