import { Stack } from 'expo-router';
import CustomHeader from '../../../components/CustomHeader'; // Adjust the import path as needed

export default function StackLayout() {
  return (
    <Stack
      screenOptions={{
        header: ({ route, options }) => <CustomHeader title={options.title || route.name} />,
      }}
    >
      <Stack.Screen 
        name="list" 
        options={{ title: 'List Details' }}
      />
      <Stack.Screen 
        name="profile" 
        options={{ title: 'Profile' }}
      />
      {/* Add other stack screens here if you have any */}
    </Stack>
  );
}