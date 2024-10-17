import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Define the type for the icon names
type IconName = 'leaf-outline' | 'cash-outline' | 'flame-outline' | 'calendar-outline';

// Define the type for the StatItem props
interface StatItemProps {
  icon: IconName;
  value: string;
  label: string;
}

const dummyStats = {
  wasteReduced: 15.5,
  moneySaved: 78.20,
  streakWeeks: 5,
  mealsPlanned: 12,
};

const IndexStats: React.FC = () => {
  return (
    <View className="flex-1 bg-secondary/20 rounded-lg shadow-md p-4">
      <Text className="text-xl font-pbold mb-4 text-primary">Your Impact</Text>
      <View className="flex-1 justify-between">
        <View className="flex-row justify-between mb-4">
          <StatItem 
            icon="leaf-outline" 
            value={`${dummyStats.wasteReduced}kg`} 
            label="Waste Reduced" 
          />
          <StatItem 
            icon="cash-outline" 
            value={`$${dummyStats.moneySaved.toFixed(2)}`} 
            label="Saved" 
          />
        </View>
        <View className="flex-row justify-between">
          <StatItem 
            icon="flame-outline" 
            value={`${dummyStats.streakWeeks}`} 
            label="Week Streak" 
          />
          <StatItem 
            icon="calendar-outline" 
            value={`${dummyStats.mealsPlanned}`} 
            label="Meals Planned" 
          />
        </View>
      </View>
    </View>
  );
};

const StatItem: React.FC<StatItemProps> = ({ icon, value, label }) => (
  <View className="bg-white rounded-md shadow-sm p-3 items-center flex-1 mx-2">
    <Ionicons name={icon} size={24} color="#548C2F" style={{ marginBottom: 4 }} />
    <Text className="text-lg font-pbold text-highlight-100">{value}</Text>
    <Text className="text-sm font-pmedium text-primary text-center">{label}</Text>
  </View>
);

export default IndexStats;