import React, { useState, useEffect } from "react";
import { safeGetItem, safeSetItem } from "../utils/safeStorage";
import { ThemeContext } from "./ThemeContextObject";

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [isDark, setIsDark] = useState(() => {
    // Check if we're in the browser
    if (typeof window !== "undefined") {
      const saved = safeGetItem("theme");
      if (saved) {
        return saved === "dark";
      }
      // Default to system preference
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return false;
  });

  useEffect(() => {
    // Only run in browser
    if (typeof window !== "undefined") {
      // Apply theme to document
      const root = document.documentElement;
      if (isDark) {
        root.classList.add("dark");
      } else {
        root.classList.remove("dark");
      }
    }
  }, [isDark]);

  // Listen for system theme changes
  useEffect(() => {
    if (typeof window !== "undefined") {
      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
      const handleChange = (e: MediaQueryListEvent) => {
        // Only update if no manual preference is saved
        const saved = safeGetItem("theme");
        if (!saved) {
          setIsDark(e.matches);
        }
      };

      mediaQuery.addEventListener("change", handleChange);
      return () => mediaQuery.removeEventListener("change", handleChange);
    }
  }, []);

  const toggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      safeSetItem("theme", next ? "dark" : "light");
      return next;
    });
  };

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
