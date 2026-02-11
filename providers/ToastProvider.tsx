import React, { createContext, PropsWithChildren, useCallback, useContext, useMemo, useState } from "react";
import { View, Text } from "react-native";

export type Toast = {
  message: string;
  type?: "success" | "error" | "info";
};

export type ToastContextValue = {
  show: (toast: Toast) => void;
  hide: () => void;
};

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

const ToastProvider = ({ children }: PropsWithChildren) => {
  const [toast, setToast] = useState<Toast | null>(null);

  const show = useCallback((nextToast: Toast) => {
    setToast(nextToast);
    setTimeout(() => setToast(null), 3000);
  }, []);

  const hide = useCallback(() => setToast(null), []);

  const value = useMemo(() => ({ show, hide }), [show, hide]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      {toast ? (
        <View className="absolute bottom-6 left-5 right-5 rounded-2xl bg-slate-900 px-4 py-3 shadow-lg">
          <Text className="text-sm text-white">{toast.message}</Text>
        </View>
      ) : null}
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within ToastProvider");
  }
  return context;
};

export default ToastProvider;
export { ToastProvider };
