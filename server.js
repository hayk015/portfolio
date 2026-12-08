import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = "0.0.0.0";

const BLOCKED_FILES = new Set([
  "/server.js",
  "/package.json",
  "/package-lock.json",
  "/vercel.json",
]);

function isBlockedPath(reqPath) {
  const normalized = reqPath.toLowerCase();
  return (
    BLOCKED_FILES.has(normalized) ||
    normalized === "/scripts" ||
    normalized.startsWith("/scripts/") ||
    normalized === "/dist" ||
    normalized.startsWith("/dist/")
  );
}

app.use((req, res, next) => {
  if (isBlockedPath(req.path)) {
    return res.status(404).end();
  }
  next();
});

app.use(express.static(path.join(__dirname, "public"), { dotfiles: "ignore" }));
app.use(express.static(__dirname, { dotfiles: "ignore" }));

app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

if (!process.env.VERCEL) {
  app.listen(PORT, HOST, () => {
    console.log(`Server listening on http://${HOST}:${PORT}`);
  });
}

export default app;
