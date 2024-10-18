import React, { useState, useEffect } from "react";
import { View, Text, TextInput, ScrollView, Alert } from "react-native";
import { useAuth } from "../../AuthContext";
import { patchUser, getUser } from "@/utils/api";
import { PatchedUserInfoPatch } from "@/utils/api/types.gen";
import CustomButton from "@/components/CustomButton";
import { ALLOWED_DIETS, CapitalizeWords, KeyToId } from "@/utils/client/format";
import { API_BASE_URL } from "@/constants";
import LabeledSwitch from "@/components/LabeledSwitch";
import { useFocusEffect } from '@react-navigation/native';


export default function ProfilePage() {
  const { user, logout, updateUser } = useAuth();
  const [editedUser, setEditedUser] = useState<PatchedUserInfoPatch>({});
  const [isEditing, setIsEditing] = useState(false);

  useFocusEffect(
    React.useCallback(() => {
      refreshUserData();
      if (user) {
        setEditedUser({
          email: user.email,
          allergies: user.allergies,
          diets: user.diets,
          intolerances: user.intolerances,
        });
      }
      setIsEditing(false);
    }, [user])
  );
  
  const refreshUserData = async () => {
    if (user) {
      try {
        const userId = KeyToId(user.PK);
        const response = await getUser({
          path: { userId: userId },
          baseUrl: API_BASE_URL,
        });
        if (response.data) {
          updateUser(response.data);
        }
      } catch (error) {
        console.error("Failed to fetch user data:", error);
      }
    }
  };

  const handleChange = (
    field: keyof PatchedUserInfoPatch,
    value: string | string[]
  ) => {
    setEditedUser((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    if (user) {
      try {
        const userId = KeyToId(user.PK);
        const response = await patchUser({
          path: { userId: userId },
          body: editedUser,
          baseUrl: API_BASE_URL,
        });
        if (response.data) {
          updateUser(response.data);
          Alert.alert("Success", "Profile updated successfully");
          setIsEditing(false);
        }
      } catch (error) {
        console.error("Failed to update user:", error);
        Alert.alert("Error", "Failed to update profile. Please try again.");
      }
    }
  };

  if (!user) {
    return <Text className="text-center mt-4">Loading...</Text>;
  }

  return (
    <ScrollView className="flex-1 p-4">
      <Text className="text-2xl font-pbold text-primary mb-6">Profile</Text>

      <View className="mb-4">
        <Text className="text-lg font-pbold mb-1">Username:</Text>
        <Text className="text-lg">{user.username}</Text>
      </View>

      <View className="mb-4">
        <Text className="text-lg font-pbold mb-1">Email:</Text>
        {isEditing ? (
          <TextInput
            className="border border-gray-300 rounded-lg p-2 text-lg"
            value={editedUser.email}
            onChangeText={(text) => handleChange("email", text)}
          />
        ) : (
          <Text className="text-lg">{user.email}</Text>
        )}
      </View>

      <View className="mb-4">
        <Text className="text-lg font-pbold mb-1">Birthday:</Text>
        <Text className="text-lg">{user.birthday}</Text>
      </View>

      <View className="mb-4">
        <Text className="text-lg font-pbold mb-1">Allergies:</Text>
        {isEditing ? (
          <TextInput
            className="border border-gray-300 rounded-lg p-2 text-lg"
            value={editedUser.allergies?.join(", ")}
            onChangeText={(text) => handleChange("allergies", text.split(", "))}
          />
        ) : (
          <Text className="text-lg">{user.allergies.join(", ")}</Text>
        )}
      </View>

      <View className="mb-4">
        <Text className="text-lg font-pbold mb-1">Intolerances:</Text>
        {isEditing ? (
          <TextInput
            className="border border-gray-300 rounded-lg p-2 text-lg"
            value={editedUser.intolerances?.join(", ")}
            onChangeText={(text) =>
              handleChange("intolerances", text.split(", "))
            }
          />
        ) : (
          <Text className="text-lg">{user.intolerances.join(", ")}</Text>
        )}
      </View>

      <View className="mb-4">
        <Text className="text-lg font-pbold mb-1">Diets:</Text>
        {isEditing ? (
          <View className={`relative w-[350px] mt-1`}>
            {ALLOWED_DIETS.map((diet) => (
              <View className="mt-2" key={diet}>
                <LabeledSwitch
                  label={CapitalizeWords(diet)}
                  value={!!editedUser.diets?.includes(diet)}
                  onValueChange={(newValue) => {
                    if (newValue) {
                      handleChange(
                        "diets",
                        editedUser.diets ? [...editedUser.diets, diet] : [diet]
                      );
                    } else {
                      handleChange(
                        "diets",
                        editedUser.diets?.filter((item) => item.toLowerCase() !== diet) || []
                      );
                    }
                  }}
                />
              </View>
            ))}
          </View>
        ) : (
          <Text className="text-lg">{user.diets.join(", ")}</Text>
        )}
      </View>

      {isEditing ? (
        <View className="flex-row justify-between mb-4">
          <CustomButton
            title="Save"
            handlePress={handleSave}
            containerStyles="py-3 px-5 bg-primary"
            textStyles="text-white"
          />
          <CustomButton
            title="Cancel"
            handlePress={() => setIsEditing(false)}
            containerStyles="py-3 px-5 bg-secondary"
            textStyles="text-white"
          />
        </View>
      ) : (
        <CustomButton
          title="Edit Profile"
          handlePress={() => setIsEditing(true)}
          containerStyles="py-3 px-5 bg-primary mb-4"
          textStyles="text-white"
        />
      )}

      <CustomButton
        title="Logout"
        handlePress={logout}
        containerStyles="py-3 px-5 bg-red-500"
        textStyles="text-white"
      />
    </ScrollView>
  );
}
