import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");
const DIST_DIR = path.join(ROOT_DIR, "dist");

const ROOT_FILES = ["index.html", "style.css", "port.js", "profile.jpeg"];

/**
 * Copy a directory recursively when it exists.
 * @param {string} srcDir
 * @param {string} destDir
 */
function copyDirIfExists(srcDir, destDir) {
  if (!fs.existsSync(srcDir)) return;
  fs.cpSync(srcDir, destDir, { recursive: true });
}

/**
 * Verify that all local file references in index.html and port.js exist inside dist/.
 */
function verifyDistAssets() {
  const html = fs.readFileSync(path.join(DIST_DIR, "index.html"), "utf8");
  const js = fs.readFileSync(path.join(DIST_DIR, "port.js"), "utf8");

  const refs = new Set();

  // Match href="..." and src="..." in HTML
  const htmlAttrRegex = /\b(?:href|src)="([^"]+)"/g;
  for (const match of html.matchAll(htmlAttrRegex)) {
    const value = match[1].trim();
    if (
      !value ||
      value.startsWith("http://") ||
      value.startsWith("https://") ||
      value.startsWith("mailto:") ||
      value.startsWith("#") ||
      value.startsWith("data:")
    ) {
      continue;
    }
    refs.add(value);
  }

  // Match local asset strings referenced dynamically in port.js
  const jsAssetRegex = /"(\/?(?:src\/assets|assets)\/[^"]+)"/g;
  for (const match of js.matchAll(jsAssetRegex)) {
    refs.add(match[1]);
  }

  const missing = [];
  for (const ref of refs) {
    const cleanRel = ref.replace(/^\/+/, "").split("?")[0].split("#")[0];
    const targetPath = path.join(DIST_DIR, cleanRel);
    if (!fs.existsSync(targetPath)) {
      missing.push(ref);
    }
  }

  if (missing.length > 0) {
    throw new Error(
      `Build verification failed. Missing asset(s) in dist/: ${missing.join(", ")}`
    );
  }

  return refs.size;
}

function build() {
  fs.rmSync(DIST_DIR, { recursive: true, force: true });
  fs.mkdirSync(DIST_DIR, { recursive: true });

  for (const fileName of ROOT_FILES) {
    const srcPath = path.join(ROOT_DIR, fileName);
    if (!fs.existsSync(srcPath)) {
      throw new Error(`Required root file missing: ${fileName}`);
    }
    fs.copyFileSync(srcPath, path.join(DIST_DIR, fileName));
  }

  // Copy root assets/ and public/ contents to dist root (maps assets/... cleanly)
  copyDirIfExists(path.join(ROOT_DIR, "assets"), path.join(DIST_DIR, "assets"));
  copyDirIfExists(path.join(ROOT_DIR, "public"), DIST_DIR);

  // Copy src/assets/ to dist/src/assets/ (maps /src/assets/images/... correctly)
  copyDirIfExists(
    path.join(ROOT_DIR, "src", "assets"),
    path.join(DIST_DIR, "src", "assets")
  );

  const verifiedCount = verifyDistAssets();
  console.log(
    `Built static output in dist/ and verified ${verifiedCount} local asset references.`
  );
}

build();
