"use client";

import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from "react";

type Theme = "light" | "dark";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: (x: number, y: number) => void;
  isTransitioning: boolean;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: "light",
  toggleTheme: () => {},
  isTransitioning: false,
});

export function useTheme() {
  return useContext(ThemeContext);
}

export default function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Load saved theme on mount — apply to <html>
  useEffect(() => {
    const saved = localStorage.getItem("neelakar-theme") as Theme | null;
    if (saved) {
      setTheme(saved);
      document.documentElement.setAttribute("data-theme", saved);
    } else {
      document.documentElement.setAttribute("data-theme", "light");
    }
  }, []);

  const toggleTheme = useCallback((x: number, y: number) => {
    if (isTransitioning) return;

    const newTheme = theme === "light" ? "dark" : "light";

    // Calculate the max radius needed to cover the entire screen
    const maxRadius = Math.sqrt(
      Math.max(x, window.innerWidth - x) ** 2 +
      Math.max(y, window.innerHeight - y) ** 2
    );

    setIsTransitioning(true);

    // Create circular overlay that expands from button
    const overlay = document.createElement("div");
    overlay.style.cssText = `
      position: fixed;
      top: ${y}px;
      left: ${x}px;
      width: 0;
      height: 0;
      border-radius: 50%;
      transform: translate(-50%, -50%);
      z-index: 99999;
      pointer-events: none;
      background: ${newTheme === "dark" ? "#0f1a20" : "#faf9f6"};
      transition: width 0.9s cubic-bezier(0.22, 1, 0.36, 1), height 0.9s cubic-bezier(0.22, 1, 0.36, 1);
    `;
    document.body.appendChild(overlay);

    // Trigger expansion
    requestAnimationFrame(() => {
      const diameter = maxRadius * 2.5;
      overlay.style.width = `${diameter}px`;
      overlay.style.height = `${diameter}px`;
    });

    // Switch actual theme at 40% of animation
    setTimeout(() => {
      setTheme(newTheme);
      document.documentElement.setAttribute("data-theme", newTheme);
      localStorage.setItem("neelakar-theme", newTheme);
    }, 350);

    // Remove overlay
    setTimeout(() => {
      overlay.style.opacity = "0";
      overlay.style.transition += ", opacity 0.3s ease";
    }, 800);

    setTimeout(() => {
      overlay.remove();
      setIsTransitioning(false);
    }, 1100);

  }, [theme, isTransitioning]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, isTransitioning }}>
      {children}
    </ThemeContext.Provider>
  );
}
