import React, { useState } from "react";
import {
  View,
  TouchableOpacity,
  StyleSheet,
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

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const router = useRouter();

  const [isSubmitting, setIsSubmitting] = useState(false); // State for button loading

  const handleLogin = async () => {
    try {
      await login(email, password);
      setError("");
    } catch (err) {
      setError("Login failed. Please try again.");
    }
  };

  const navigateToRegister = () => {
    router.push("/(auth)/register");
  };

  return (
    // <View style={styles.container}>
    <SafeAreaView className="bg-highlight-25 h-full flex justify-center items-center">
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}
      >
        <View className="w-full justify-center h-full px-4 my-6">
          <Image
            source={images.tlogo}
            resizeMode="contain"
            className="w-[320px] h-[205px]"
          />

          <Text className="text-2xl text-primary font-psemibold mt-5">
            Log In to Pantry Pal
          </Text>

          <FormField
            title="Email"
            value={email}
            handleChangeText={setEmail}
            placeholder="Email"
            keyboardType="email-address"
            otherStyles="mt-7"
          />

          {/* Password FormField */}
          <FormField
            title="Password"
            value={password}
            handleChangeText={setPassword}
            placeholder="Password"
            otherStyles="mt-7"
          />

          {/* CustomButton for login */}
          <CustomButton
            title="Log In"
            handlePress={handleLogin} // Using the handleLogin function
            containerStyles="mt-7"
            isLoading={isSubmitting} // Pass loading state to CustomButton
          />

          <View className="flex justify-center pt-5 flex-row gap-2">
            <Text className="text-base text-secondary font-pregular">
              Don't have an account?
            </Text>
            <TouchableOpacity onPress={navigateToRegister}>
              <Text className="text-base font-psemibold text-highlight-100">
                Register here
              </Text>
            </TouchableOpacity>
          </View>

          {error ? (
            <Text className="text-red-500 text-center mt-4">{error}</Text>
          ) : null}
        </View>
      </ScrollView>
      {/* 
      <View style={styles.formContainer}>
        <Text style={styles.title}>Login to your WasteWarrior Account</Text>
        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.registerButton} onPress={navigateToRegister}>
          <Text style={styles.registerButtonText}>Register</Text>
        </TouchableOpacity>
        {error ? <Text style={styles.error}>{error}</Text> : null}
      </View> */}
    </SafeAreaView>
  );
}

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     backgroundColor: "#f5f5f5",
//   },
//   formContainer: {
//     width: "80%",
//     maxWidth: 400,
//     backgroundColor: "white",
//     padding: 20,
//     borderRadius: 10,
//     shadowColor: "#000",
//     shadowOffset: {
//       width: 0,
//       height: 2,
//     },
//     shadowOpacity: 0.25,
//     shadowRadius: 3.84,
//     elevation: 5,
//   },
//   title: {
//     fontSize: 24,
//     fontWeight: "bold",
//     marginBottom: 20,
//     textAlign: "center",
//   },
//   input: {
//     height: 50,
//     borderColor: "#ddd",
//     borderWidth: 1,
//     marginBottom: 15,
//     padding: 10,
//     borderRadius: 5,
//   },
//   button: {
//     backgroundColor: "#8FBC8F", // Sage Green to match the header
//     padding: 15,
//     borderRadius: 5,
//     alignItems: "center",
//     marginBottom: 10,
//   },
//   buttonText: {
//     color: "white",
//     fontSize: 18,
//     fontWeight: "bold",
//   },
//   registerButton: {
//     backgroundColor: "transparent",
//     padding: 15,
//     borderRadius: 5,
//     alignItems: "center",
//     borderWidth: 1,
//     borderColor: "#8FBC8F",
//   },
//   registerButtonText: {
//     color: "#8FBC8F",
//     fontSize: 18,
//     fontWeight: "bold",
//   },
//   error: {
//     color: "red",
//     marginTop: 10,
//     textAlign: "center",
//   },
// });
