/// <reference types="vitest/config" />
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ command, mode }) => ({
  define: {
    "import.meta.env.FIRESTORE_EMULATOR_HOST": JSON.stringify(
      command === "serve"
        ? (loadEnv(mode, import.meta.dirname, "FIRESTORE_EMULATOR_HOST")
            .FIRESTORE_EMULATOR_HOST ?? "")
        : "",
    ),
  },
  plugins: [react()],
  server: {
    port: 3000,
  },
  test: {
    include: ["src/**/*.test.js", "src/**/*.test.ts"],
  },
}));
