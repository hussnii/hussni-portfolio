import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";
import { pathToFileURL } from "node:url";

/**
 * Dev-only bridge to the very same handler Vercel runs at /api/chat.
 *
 * Without it, `npm run dev` would answer /api/chat with index.html, so the
 * assistant could not distinguish "no key configured" from "no endpoint at
 * all". The handler is imported as-is, so development and production share one
 * implementation and one server-side key path.
 */
function assistantEndpoint() {
  return {
    name: "assistant-endpoint",
    configureServer(server) {
      server.middlewares.use("/api/chat", async (req, res) => {
        try {
          const chunks = [];
          for await (const chunk of req) chunks.push(chunk);
          const body = Buffer.concat(chunks).toString("utf8");

          const handlerUrl = pathToFileURL(
            path.join(server.config.root, "api/chat.js"),
          ).href;
          const { default: handler } = await import(handlerUrl);

          const request = new Request("http://localhost/api/chat", {
            method: req.method,
            headers: {
              "content-type": req.headers["content-type"] || "application/json",
              "x-forwarded-for": req.socket?.remoteAddress || "127.0.0.1",
            },
            body: req.method === "GET" || req.method === "HEAD" ? undefined : body,
          });

          const response = await handler(request);
          res.statusCode = response.status;
          response.headers.forEach((value, key) => res.setHeader(key, value));
          res.end(await response.text());
        } catch {
          res.statusCode = 500;
          res.setHeader("content-type", "application/json; charset=utf-8");
          res.end(JSON.stringify({ error: "dev_endpoint_failed" }));
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  // Server-side assistant config. `loadEnv` with an empty prefix reads the
  // unprefixed keys too; they are forwarded to process.env for the handler and
  // are never exposed to the client bundle.
  const env = loadEnv(mode, process.cwd(), "");
  for (const key of ["OPENAI_API_KEY", "AI_API_KEY", "AI_BASE_URL", "AI_MODEL"]) {
    if (env[key] && !process.env[key]) process.env[key] = env[key];
  }

  return {
    plugins: [react(), tailwindcss(), assistantEndpoint()],
    server: {
      // Dev-only: extra hostnames (e.g. a cloud preview origin) come from the
      // environment so no machine-specific host is committed to the repo.
      allowedHosts: (process.env.VITE_ALLOWED_HOSTS ?? "")
        .split(",")
        .map((host) => host.trim())
        .filter(Boolean),
    },
  };
});
