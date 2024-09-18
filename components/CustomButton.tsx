import { TouchableOpacity, Text, GestureResponderEvent } from "react-native";
import React from "react";

// Define the interface for the props (? for optional)
interface CustomButtonProps {
  title: string; // Text to display on the button
  handlePress: (event: GestureResponderEvent) => void; // Function to handle button press
  containerStyles?: string; // For native-wind container styling
  textStyles?: string; // For native-wind text styling
  isLoading?: boolean; // Boolean to show/hide loading indicator
}

const CustomButton: React.FC<CustomButtonProps> = ({
  title,
  handlePress,
  containerStyles = "",
  textStyles = "",
  isLoading = false,
}) => {
  return (
    <TouchableOpacity
      onPress={handlePress}
      activeOpacity={0.6}
      className={`bg-highlight rounded-xl min-h-[62px] 
        justify-center items-center ${containerStyles}
        ${isLoading ? "opacity-50" : ""}`}
      disabled={isLoading}
    >
      <Text className={`text-primary font-psemibold text-lg ${textStyles}`}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default CustomButton;
