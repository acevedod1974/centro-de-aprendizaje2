import { useState, useEffect, ReactNode } from "react";
import { safeGetItem, safeSetItem } from "../utils/safeStorage";
import { ActivityLogContext } from "./ActivityLogContextObject";

const ACTIVITY_LOG_KEY = "activityLog";

const getInitialActivityLog = () => {
  const stored = safeGetItem(ACTIVITY_LOG_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      // fallback to empty log if corrupted
      return {};
    }
  }
  return {};
};

export const ActivityLogProvider = ({ children }: { children: ReactNode }) => {
  const [activityLog, setActivityLog] = useState<Record<string, number>>(
    getInitialActivityLog
  );

  const logActivity = () => {
    const today = new Date().toISOString().split("T")[0];
    setActivityLog((prev) => ({
      ...prev,
      [today]: (prev[today] || 0) + 1,
    }));
  };

  useEffect(() => {
    safeSetItem(ACTIVITY_LOG_KEY, JSON.stringify(activityLog));
  }, [activityLog]);

  return (
    <ActivityLogContext.Provider value={{ activityLog, logActivity }}>
      {children}
    </ActivityLogContext.Provider>
  );
};
