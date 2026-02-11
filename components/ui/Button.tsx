import React from "react";
import { Pressable, Text, PressableProps } from "react-native";
import { cn } from "@/lib/utils";

export type ButtonProps = PressableProps & {
  title: string;
  variant?: "primary" | "secondary" | "ghost";
};

const Button = ({ title, variant = "primary", className, ...props }: ButtonProps) => {
  const base = "px-4 py-3 rounded-xl items-center justify-center";
  const variants: Record<string, string> = {
    primary: "bg-green-600",
    secondary: "bg-slate-200",
    ghost: "bg-transparent"
  };
  const textVariants: Record<string, string> = {
    primary: "text-white",
    secondary: "text-slate-900",
    ghost: "text-green-600"
  };

  return (
    <Pressable className={cn(base, variants[variant], className)} {...props}>
      <Text className={cn("text-sm font-semibold", textVariants[variant])}>{title}</Text>
    </Pressable>
  );
};

export default Button;
export { Button };
