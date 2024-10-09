import React, { useState } from "react";
import {
  View,
  TouchableOpacity,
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


export default function Register() {
  const [username, setUsername] = useState("");
  const [birthday, setBirthday] = useState(""); // State for date of birth
  const [isSubmitting, setIsSubmitting] = useState(false); // State for button loading
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  
  const router = useRouter();
  const { register } = useAuth();

  const handleRegister = async () => {
    setIsSubmitting(true);
    setError("");
  
    try {
      const registerData = {
        username,
        email,
        birthday,
        password,
      };
  
      await register(registerData);
      router.replace("/(auth)/register-additional");
      
    } catch (err) {
      setError("Registration failed. Please try again.");
      console.error("Registration error:", err);
    } finally {
      setIsSubmitting(false);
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
            secureTextEntry={true}
            otherStyles="mt-1"
          />
          <FormField
            title="Date of Birth"
            value={birthday}
            handleChangeText={setBirthday}
            placeholder="YYYY-MM-DD"
            otherStyles="mt-1"
          />
          <CustomButton
            title="Register"
            handlePress={handleRegister}
            containerStyles="mt-7"
            isLoading={isSubmitting}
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