import { Stack } from 'expo-router';
import { AuthProvider, useAuth } from './AuthContext';

function RootLayoutNav() {
  const { isLoggedIn } = useAuth();

  return (
    <Stack>
      {isLoggedIn ? (
        <Stack.Screen
          name="(tabs)"
          options={{ headerShown: false }}
        />
      ) : (
        <Stack.Screen
          name="(auth)"
          options={{ headerShown: false }}
        />
      )}
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootLayoutNav />
    </AuthProvider>
  );
}