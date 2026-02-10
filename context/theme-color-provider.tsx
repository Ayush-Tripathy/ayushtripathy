"use client";

import * as React from "react";

const BRAND_COLORS = [
  "#0055ff", // Blue
  "#00cc88", // Green
  "#3d8361", // Green 2
  "#7c3aed", // Violet,
  "#215E61",
  "#3291B6",
  "#25343F",
  "#85409D",
  "#F3B95F",
];

type ThemeColorContextType = {
  primaryColor: string;
  setPrimaryColor: (color: string) => void;
  availableColors: string[];
};

const ThemeColorContext = React.createContext<
  ThemeColorContextType | undefined
>(undefined);

export function ThemeColorProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // 1. Initialize with a safe default (the first color)
  const [primaryColor, setPrimaryColor] = React.useState<string>(
    BRAND_COLORS[0],
  );

  const updateThemeColor = (color: string) => {
    const root = document.documentElement;
    root.style.setProperty("--primary", color);
    setPrimaryColor(color);
  };

  React.useEffect(() => {
    // 2. Randomize only on the client side after mount
    const randomColor =
      BRAND_COLORS[Math.floor(Math.random() * BRAND_COLORS.length)];
    updateThemeColor(randomColor);
  }, []);

  // 3. REMOVED the "if (!mounted)" check that was stripping the provider

  return (
    <ThemeColorContext.Provider
      value={{
        primaryColor,
        setPrimaryColor: updateThemeColor,
        availableColors: BRAND_COLORS,
      }}
    >
      {children}
    </ThemeColorContext.Provider>
  );
}

export function useThemeColor() {
  const context = React.useContext(ThemeColorContext);
  if (context === undefined) {
    throw new Error("useThemeColor must be used within a ThemeColorProvider");
  }
  return context;
}
