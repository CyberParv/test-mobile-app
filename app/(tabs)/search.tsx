import React from "react";
import { View, Text } from "react-native";

const SearchScreen = () => {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-lg font-semibold text-slate-900">Search</Text>
      <Text className="mt-2 text-sm text-slate-500">Search workouts and summaries.</Text>
    </View>
  );
};

export default SearchScreen;
