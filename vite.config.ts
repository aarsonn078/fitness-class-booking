import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

const REPOSITORY_NAME = "fitness-class-booking";

export default defineConfig(({ command }) => ({
  plugins: [react()],
  // Vercel sets process.env.VERCEL automatically; serve from "/" there and in dev.
  base:
    command === "build" && !process.env.VERCEL ? `/${REPOSITORY_NAME}/` : "/",
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: "./src/test/setup.ts",
    css: false,
  },
}));