import {
  View,
  Text,
  TextInputProps,
  TextInput,
  TouchableOpacity,
} from "react-native";
import React, { useState } from "react";
import Ionicons from "@expo/vector-icons/Ionicons";

interface FormFieldProps extends TextInputProps {
  title?: string;
  value: string;
  placeholder?: string;
  handleChangeText: (text: string) => void;
  otherStyles?: string;
  inputboxStyle?: string;
}

const FormField: React.FC<FormFieldProps> = ({
  title,
  value,
  placeholder,
  handleChangeText,
  otherStyles = "",
  inputboxStyle = "",
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View className={`space-y-2 ${otherStyles}`}>
      <Text className="text-base text-secondary font-pmedium">{title}</Text>

      <View
        className={`border-2 border-secondary-50 w-full h-14 bg-highlight-10 rounded-2xl focus:border-primary items-center flex-row ${inputboxStyle}`}
      >
        <TextInput
          className="flex-1 text-black font-psemibold text-base px-2"
          value={value}
          placeholder={placeholder}
          placeholderTextColor="#615f4e"
          onChangeText={handleChangeText}
          secureTextEntry={title === "Password" && !showPassword}
        />
        {title === "Password" && (
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            style={{ padding: 8 }}
          >
            <Ionicons
              name={showPassword ? "eye-off" : "eye"} // Toggle between 'eye' and 'eye-off'
              size={24}
              color="gray"
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default FormField;
