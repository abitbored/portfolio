import { defineConfig } from "vitest/config";
export default defineConfig({
  define: { __HAS_RESUME__: false },
  test: { environment: "jsdom", include: ["src/**/*.test.tsx"] },
});
