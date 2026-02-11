import React from "react";
import { View, Text } from "react-native";

const SettingsScreen = () => {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-lg font-semibold text-slate-900">Settings</Text>
      <Text className="mt-2 text-sm text-slate-500">Notifications, privacy, and device sync.</Text>
    </View>
  );
};

export default SettingsScreen;
