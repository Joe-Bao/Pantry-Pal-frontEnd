import {
  View,
  Text,
  TextInputProps,
  TextInput,
  TouchableOpacity,
  Switch,
} from "react-native";
import React, { useState } from "react";
import Ionicons from "@expo/vector-icons/Ionicons";

interface SwitchProps {
  label: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
}

const LabeledSwitch: React.FC<SwitchProps> = ({
  label,
  value,
  onValueChange,
}) => {
  return (
    <View className="w-full flex flex-row items-center justify-between">
      <Text className="w-fit flex items-center text-base text-secondary font-medium">{label}</Text>
      <Switch value={value} onValueChange={onValueChange} />
    </View>
  );
};

export default LabeledSwitch;
