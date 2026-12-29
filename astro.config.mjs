import { defineConfig } from "astro/config";

// Static hosts serve /admin from public/admin/index.html; do the same locally.
function serveAdmin(req, _res, next) {
  const [pathname, query] = (req.url || "").split("?");
  if (pathname === "/admin" || pathname === "/admin/") {
    req.url = `/admin/index.html${query ? `?${query}` : ""}`;
  }
  next();
}

function adminIndexRewrite() {
  return {
    name: "admin-index-rewrite",
    configureServer(server) {
      server.middlewares.use(serveAdmin);
    },
    configurePreviewServer(server) {
      server.middlewares.use(serveAdmin);
    },
  };
}

export default defineConfig({
  site: process.env.SITE_URL || undefined,
  trailingSlash: "never",
  build: { format: "file" },
  devToolbar: { enabled: false },
  vite: { plugins: [adminIndexRewrite()] },
});
