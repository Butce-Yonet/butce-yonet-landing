import { useState } from "#imports";

export const useTheme = () => {
  const theme = useState("theme", () => "light");

  const setTheme = (t) => {
    theme.value = t;
    if (import.meta.client) {
      localStorage.setItem("by_theme", t);
      document.documentElement.setAttribute("data-theme", t);
    }
  };

  return { theme, setTheme };
};
