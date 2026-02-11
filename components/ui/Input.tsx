import React from "react";
import { Text, TextInput, TextInputProps, View } from "react-native";
import { cn } from "@/lib/utils";

export type InputProps = TextInputProps & {
  label?: string;
  error?: string;
};

const Input = ({ label, error, className, ...props }: InputProps) => {
  return (
    <View className="w-full">
      {label ? <Text className="mb-2 text-xs font-semibold text-slate-600">{label}</Text> : null}
      <TextInput
        className={cn(
          "w-full rounded-xl border px-4 py-3 text-sm text-slate-900",
          error ? "border-red-500" : "border-slate-200",
          className
        )}
        placeholderTextColor="#94a3b8"
        {...props}
      />
      {error ? <Text className="mt-2 text-xs text-red-500">{error}</Text> : null}
    </View>
  );
};

export default Input;
export { Input };
