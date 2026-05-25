import { useState, useEffect } from "react";
import { getTheme, setTheme as _setTheme, subscribeTheme } from "./store.js";

export function useTheme() {
  const [theme, setThemeState] = useState(() => {
    if (typeof window === "undefined") return "dark";
    return localStorage.getItem("theme") || "dark";
  });

  useEffect(() => {
    setThemeState(getTheme());
    return subscribeTheme(setThemeState);
  }, []);

  const setTheme = (newTheme) => _setTheme(newTheme);

  return { theme, setTheme };
}
