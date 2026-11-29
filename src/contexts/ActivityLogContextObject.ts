import { createContext } from "react";

export interface ActivityLogContextType {
  activityLog: Record<string, number>;
  logActivity: () => void;
}

export const ActivityLogContext = createContext<
  ActivityLogContextType | undefined
>(undefined);
