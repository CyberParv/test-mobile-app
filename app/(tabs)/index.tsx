import React from "react";
import { View, Text } from "react-native";

const HomeScreen = () => {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-lg font-semibold text-slate-900">Home Dashboard</Text>
      <Text className="mt-2 text-sm text-slate-500">Steps, calories, and quick actions will appear here.</Text>
    </View>
  );
};

export default HomeScreen;
