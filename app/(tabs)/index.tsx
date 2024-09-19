import React from 'react';
import { View, SafeAreaView } from 'react-native';
import IndexLists from '../../components/IndexLists';
import IndexPantry from '../../components/IndexPantry';
import IndexRecipes from '../../components/IndexRecipes';
import IndexStats from '../../components/IndexStats';

export default function HomePage() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 flex-row p-6 space-x-6">
        {/* Left Column - Suggested Recipes */}
        <View className="w-[28%]">
          <IndexRecipes />
        </View>

        {/* Middle Column - My Lists (top) and My Pantry (bottom) */}
        <View className="w-[38%] space-y-6">
          <View className="flex-1">
            <IndexLists />
          </View>
          <View className="flex-1">
            <IndexPantry />
          </View>
        </View>

        {/* Right Column - Your Impact (Stats) */}
        <View className="w-[28%]">
          <IndexStats />
        </View>
      </View>
    </SafeAreaView>
  );
}