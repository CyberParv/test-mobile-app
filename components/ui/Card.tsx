import React, { PropsWithChildren } from "react";
import { View } from "react-native";
import { cn } from "@/lib/utils";

export type CardProps = PropsWithChildren<{ className?: string }>;

const Card = ({ children, className }: CardProps) => {
  return (
    <View className={cn("rounded-2xl border border-slate-200 bg-white p-4 shadow-sm", className)}>
      {children}
    </View>
  );
};

export default Card;
export { Card };
