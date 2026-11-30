import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { existsSync, readFileSync } from "node:fs";
const pdf = "public/resume/abimanyu-wahyu-palagan.pdf";
const hostConfig = JSON.parse(readFileSync("vercel.json", "utf8")) as {
  headers: { headers: { key: string; value: string }[] }[];
};
export default defineConfig({
  preview: {
    headers: Object.fromEntries(
      hostConfig.headers[0].headers.map((h) => [h.key, h.value]),
    ),
  },
  plugins: [
    react(),
    tailwind(),
    {
      name: "static-route-preview",
      configurePreviewServer(server) {
        server.middlewares.use((req, res, next) => {
          const path = (req.url ?? "/").split("?")[0];
          for (const { key, value } of hostConfig.headers[0].headers)
            res.setHeader(key, value);
          if (!path.includes(".") && /^\/[a-zA-Z0-9/_-]*$/.test(path)) {
            const file = "dist" + path.replace(/\/$/, "") + "/index.html";
            const found = existsSync(file);
            res.setHeader("Content-Type", "text/html; charset=utf-8");
            res.statusCode = found ? 200 : 404;
            res.end(readFileSync(found ? file : "dist/404.html"));
            return;
          }
          if (
            req.headers.accept?.includes("text/html") &&
            !existsSync("dist" + path.replace(/\.\./g, ""))
          ) {
            res.statusCode = 404;
            res.setHeader("Content-Type", "text/html; charset=utf-8");
            res.end(readFileSync("dist/404.html"));
          } else next();
        });
      },
    },
  ],
  define: {
    __HAS_RESUME__:
      existsSync(pdf) &&
      readFileSync(pdf).subarray(0, 5).toString() === "%PDF-",
  },
});
