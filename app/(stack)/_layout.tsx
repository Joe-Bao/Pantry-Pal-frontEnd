import { Stack } from 'expo-router';

export default function StackLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="list"
        options={{
          title: 'List Details',
        }}
      />
      {/* Add more Stack.Screen components here for other pages in the (stack) group */}
    </Stack>
  );
}