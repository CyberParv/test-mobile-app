import React from "react";
import { ActivityIndicator, View } from "react-native";

export type SpinnerProps = {
  size?: number | "small" | "large";
  color?: string;
};

const Spinner = ({ size = "small", color = "#16a34a" }: SpinnerProps) => {
  return (
    <View className="items-center justify-center">
      <ActivityIndicator size={size} color={color} />
    </View>
  );
};

export default Spinner;
export { Spinner };
