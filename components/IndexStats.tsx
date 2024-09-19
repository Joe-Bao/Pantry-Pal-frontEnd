import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Define the type for the icon names
type IconName = 'leaf-outline' | 'cash-outline' | 'flame-outline';

// Define the type for the StatItem props
interface StatItemProps {
  icon: IconName;
  label: string;
  value: string;
}

const dummyStats = {
  wasteReduced: 15.5,
  moneySaved: 78.20,
  streakDays: 7,
};

const IndexStats: React.FC = () => {
  return (
    <View className="flex-1 bg-highlight/20 rounded-lg shadow-md">
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text className="text-xl font-pbold mb-4 text-primary">Your Impact</Text>
        <View className="space-y-3">
          <StatItem icon="leaf-outline" label="Waste Reduced" value={`${dummyStats.wasteReduced} kg`} />
          <StatItem icon="cash-outline" label="Money Saved" value={`$${dummyStats.moneySaved.toFixed(2)}`} />
          <StatItem icon="flame-outline" label="Streak" value={`${dummyStats.streakDays} days`} />
        </View>
      </ScrollView>
    </View>
  );
};

const StatItem: React.FC<StatItemProps> = ({ icon, label, value }) => (
  <View className="flex-row items-center bg-white p-3 rounded-md shadow-sm">
    <Ionicons name={icon} size={24} color="#548C2F" style={{ marginRight: 12 }} />
    <View className="flex-1">
      <Text className="text-base font-pmedium text-primary">{label}</Text>
      <Text className="text-lg font-pbold text-highlight-100">{value}</Text>
    </View>
  </View>
);

export default IndexStats;