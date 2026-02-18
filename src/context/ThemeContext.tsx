// src/context/ThemeContext.tsx
import { ThemeProvider as MUIThemeProvider, CssBaseline } from "@mui/material";
import {
  useState,
  createContext,
  useContext,
  ReactNode,
  useEffect,
} from "react";
import { lightTheme, darkTheme } from "../theme/theme";

interface ThemeContextType {
  mode: "light" | "dark";
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
};

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [mode, setMode] = useState<"light" | "dark">(() => {
    const saved = localStorage.getItem("theme-mode");
    return (saved as "light" | "dark") || "light";
  });

  const toggleTheme = () => {
    setMode((prev) => {
      const newMode = prev === "light" ? "dark" : "light";
      localStorage.setItem("theme-mode", newMode);
      return newMode;
    });
  };

  const theme = mode === "light" ? lightTheme : darkTheme;

  // ✅ الحل الحقيقي - تطبيق الألوان يدوياً على body و html
  useEffect(() => {
    console.log("🎨 Applying theme:", mode);

    // تغيير لون خلفية الصفحة بالكامل
    document.documentElement.style.backgroundColor =
      mode === "light" ? "#f5f5f5" : "#121212";
    document.body.style.backgroundColor =
      mode === "light" ? "#f5f5f5" : "#121212";
    document.body.style.color = mode === "light" ? "#000000" : "#ffffff";
    document.body.style.transition =
      "background-color 0.3s ease, color 0.3s ease";

    // تغيير لون جميع العناصر
    const allElements = document.querySelectorAll("*");
    allElements.forEach((el) => {
      if (el instanceof HTMLElement) {
        // لا نغير لون العناصر التي لها ألوان محددة
      }
    });
  }, [mode]);

  return (
    <ThemeContext.Provider value={{ mode, toggleTheme }}>
      <MUIThemeProvider theme={theme}>
        {/* ✅ استخدام key و enableColorScheme معاً */}
        <CssBaseline key={mode} enableColorScheme />
        {children}
      </MUIThemeProvider>
    </ThemeContext.Provider>
  );
};
