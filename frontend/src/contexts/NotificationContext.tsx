/**
 * Notification context using notistack.
 */

import React, { createContext, useContext, ReactNode } from "react";
import { useSnackbar, VariantType } from "notistack";

interface NotificationContextValue {
  showNotification: (message: string, variant?: VariantType) => void;
  showSuccess: (message: string) => void;
  showError: (message: string) => void;
  showWarning: (message: string) => void;
  showInfo: (message: string) => void;
}

const NotificationContext = createContext<NotificationContextValue | undefined>(
  undefined,
);

interface NotificationProviderProps {
  children: ReactNode;
}

export function NotificationProvider(
  props: NotificationProviderProps,
): JSX.Element {
  const { children } = props;
  const { enqueueSnackbar } = useSnackbar();

  const showNotification = (
    message: string,
    variant: VariantType = "default",
  ) => {
    enqueueSnackbar(message, { variant });
  };

  const showSuccess = (message: string) => {
    enqueueSnackbar(message, { variant: "success" });
  };

  const showError = (message: string) => {
    enqueueSnackbar(message, { variant: "error" });
  };

  const showWarning = (message: string) => {
    enqueueSnackbar(message, { variant: "warning" });
  };

  const showInfo = (message: string) => {
    enqueueSnackbar(message, { variant: "info" });
  };

  const value: NotificationContextValue = {
    showNotification,
    showSuccess,
    showError,
    showWarning,
    showInfo,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotification(): NotificationContextValue {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error("useNotification must be used within NotificationProvider");
  }
  return context;
}
