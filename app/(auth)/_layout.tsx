import React from 'react';
import { Stack, Redirect } from "expo-router";
import { useAuth } from "../AuthContext";

export default function AuthLayout() {
  const { isRegistering } = useAuth();

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="login" />
      <Stack.Screen name="register" />
      <Stack.Screen name="register-additional" />
      <Stack.Screen 
        name="index"
        options={{
          headerShown: false,
        }}
      />
    </Stack>
  );
}

// This component will handle the redirection logic
export function Index() {
  const { isRegistering } = useAuth();
  
  if (isRegistering) {
    return <Redirect href="/(auth)/register-additional" />;
  } else {
    return <Redirect href="/(auth)/login" />;
  }
}