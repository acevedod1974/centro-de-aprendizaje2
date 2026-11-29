import { useContext } from "react";
import { ActivityLogContext } from "./ActivityLogContextObject";

export const useActivityLog = () => {
  const ctx = useContext(ActivityLogContext);
  if (!ctx) {
    throw new Error("useActivityLog must be used within ActivityLogProvider");
  }
  return ctx;
};
