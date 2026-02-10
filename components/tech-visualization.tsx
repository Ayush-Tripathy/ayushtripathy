"use client";

import { useEffect, useRef } from "react";
import { useThemeColor } from "../context/theme-color-provider";

interface Cell {
  x: number;
  y: number;
  value: string;
  flash: number; // 0 to 1 (brightness)
  isAllocated: boolean; // Is it part of an "active" block?
}

export default function TechVisualization() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -100, y: -100 });
  const themeColor = useThemeColor();

  // Configuration
  const FONT_SIZE = 14;
  const CELL_WIDTH = 24; // Width of one hex pair
  const CELL_HEIGHT = 20; // Height of one row

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false }); // Optimize for no transparency
    if (!ctx) return;

    let width: number, height: number;
    let animationFrameId: number;
    let cols: number, rows: number;
    let grid: Cell[] = [];
    let frameCount = 0;

    // Helper: Generate random Hex byte
    const randomHex = () => {
      const chars = "0123456789ABCDEF";
      return (
        chars[Math.floor(Math.random() * 16)] +
        chars[Math.floor(Math.random() * 16)]
      );
    };

    // Initialize Grid
    const initGrid = (w: number, h: number) => {
      cols = Math.ceil(w / CELL_WIDTH);
      rows = Math.ceil(h / CELL_HEIGHT);
      const newGrid: Cell[] = [];

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          newGrid.push({
            x: x * CELL_WIDTH,
            y: y * CELL_HEIGHT,
            value: randomHex(),
            flash: 0,
            isAllocated: Math.random() > 0.9, // 10% chance to start allocated
          });
        }
      }
      return newGrid;
    };

    const resize = () => {
      if (!canvas.parentElement) return;
      width = canvas.parentElement.clientWidth;
      height = canvas.parentElement.clientHeight;
      const dpr = window.devicePixelRatio || 1;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      grid = initGrid(width, height);

      // Initial fill
      ctx.fillStyle = "#000"; // Assuming dark mode default for safety
      ctx.fillRect(0, 0, width, height);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    const draw = () => {
      frameCount++;
      const isDark = document.documentElement.classList.contains("dark");

      // Colors
      const bgColor = isDark ? "#0a0a0a" : "#ffffff";
      const baseTextColor = isDark ? "#333333" : "#e5e5e5"; // Very faint normally
      const allocatedColor = themeColor.primaryColor;
      const writeColor = isDark ? "#ffffff" : "#000000";

      // Clear Screen (Partial clear for trail effect could be cool, but we do full redraw for crisp text)
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, width, height);

      ctx.font = `${FONT_SIZE}px "JetBrains Mono", monospace`;
      ctx.textBaseline = "top";

      // Logic: Randomly allocate/free memory blocks
      if (frameCount % 60 === 0) {
        // Every second-ish
        // Pick a random spot
        const startIdx = Math.floor(Math.random() * grid.length);
        const length = Math.floor(Math.random() * 20) + 5; // Block size
        const allocate = Math.random() > 0.5; // Toggle state

        for (let i = 0; i < length; i++) {
          if (grid[startIdx + i]) {
            grid[startIdx + i].isAllocated = allocate;
            grid[startIdx + i].value = randomHex(); // Change value on allocation
          }
        }
      }

      // Draw Loop
      grid.forEach((cell, i) => {
        // 1. Mouse Interaction (The "Pointer")
        const dx = cell.x + CELL_WIDTH / 2 - mouseRef.current.x;
        const dy = cell.y + CELL_HEIGHT / 2 - mouseRef.current.y;
        const dist = Math.hypot(dx, dy);

        const isHovered = dist < 80;

        // If hovered, scramble value (Simulate writing)
        if (isHovered && frameCount % 3 === 0) {
          cell.value = randomHex();
          cell.flash = 1; // Max brightness
        }

        // Decay flash
        if (cell.flash > 0) cell.flash -= 0.05;

        // Determine Color
        if (cell.flash > 0.1) {
          // Hot/Writing state (White/Black)
          ctx.fillStyle = writeColor;
          ctx.globalAlpha = cell.flash;
        } else if (cell.isAllocated) {
          // Allocated state (Theme Color)
          ctx.fillStyle = allocatedColor;
          ctx.globalAlpha = isDark ? 0.8 : 0.6;
        } else {
          // Idle state (Faint)
          ctx.fillStyle = baseTextColor;
          ctx.globalAlpha = isDark ? 0.4 : 0.3;
        }

        // Draw Text
        ctx.fillText(cell.value, cell.x, cell.y);
        ctx.globalAlpha = 1;
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    canvas.addEventListener("mousemove", handleMouseMove);
    draw();

    return () => {
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [themeColor.primaryColor]);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="w-full h-full opacity-60 dark:opacity-80"
      />
      <div className="absolute bottom-6 right-6 font-[family-name:var(--font-jetbrains-mono)] text-xs text-primary/70 pointer-events-none text-right">
        MEMORY_DUMP // 0x7FF
        <br />
        <span className="text-[10px] opacity-50">HEAP: 402MB | STACK: 8MB</span>
      </div>
    </>
  );
}
