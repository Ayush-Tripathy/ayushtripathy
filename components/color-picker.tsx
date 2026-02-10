"use client";

import { useThemeColor } from "@/context/theme-color-provider";
import { cn } from "@/lib/utils";

export function ColorPicker() {
  const { primaryColor, setPrimaryColor, availableColors } = useThemeColor();

  return (
    <div className="flex gap-2 flex-col">
      {availableColors.map((color) => (
        <button
          key={color}
          onClick={() => setPrimaryColor(color)}
          className={cn(
            "w-6 h-6 border border-gray-200 dark:border-gray-700 transition-transform hover:scale-110",
            primaryColor === color &&
              "ring-1 ring-offset-2 ring-gray-300 dark:ring-white",
          )}
          style={{ backgroundColor: color }}
          aria-label={`Set theme color to ${color}`}
        />
      ))}
    </div>
  );
}
