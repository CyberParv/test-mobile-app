import React, { PropsWithChildren } from "react";
import { Modal, Pressable, View, Text } from "react-native";
import { cn } from "@/lib/utils";

export type BottomSheetProps = PropsWithChildren<{
  visible: boolean;
  title?: string;
  onClose: () => void;
  className?: string;
}>;

const BottomSheet = ({ visible, title, onClose, children, className }: BottomSheetProps) => {
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable className="flex-1 bg-black/40" onPress={onClose}>
        <View className="flex-1 justify-end">
          <Pressable className={cn("rounded-t-3xl bg-white p-5", className)}>
            <View className="mb-3 h-1.5 w-12 self-center rounded-full bg-slate-300" />
            {title ? <Text className="mb-4 text-base font-semibold text-slate-900">{title}</Text> : null}
            {children}
          </Pressable>
        </View>
      </Pressable>
    </Modal>
  );
};

export default BottomSheet;
export { BottomSheet };
