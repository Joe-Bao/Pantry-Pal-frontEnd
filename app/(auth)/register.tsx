import { View, Text, } from 'react-native';
import { useRouter } from 'expo-router';

export default function RegisterPage() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>This is the Register page</Text>
    </View>
  );
}