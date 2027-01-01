// Copies the built library from the repo root into the demo before dev/build.
// This keeps the demo self-contained: it does not need the parent package's
// dev dependencies (or its prepare script) during install on Vercel.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const targetDir = path.resolve(here, "../src/vendor");
const target = path.join(targetDir, "react-toc-builder.js");

const candidates = [
  // Demo inside the library repo: <repo>/examples/scripts -> <repo>/dist
  path.resolve(here, "../../dist/index.esm.js"),
  // Demo next to the library repo: <parent>/react-toc-builder-examples -> <parent>/react-toc-builder/dist
  path.resolve(here, "../../react-toc-builder/dist/index.esm.js"),
];

const source = candidates.find((file) => fs.existsSync(file));

if (!source) {
  if (fs.existsSync(target)) {
    console.warn(
      "Library build not found. Using the existing copy in src/vendor/react-toc-builder.js."
    );
    process.exit(0);
  }
  console.error(
    "Missing dist/index.esm.js. Run `npm run build` in the repo root first."
  );
  process.exit(1);
}

fs.mkdirSync(targetDir, { recursive: true });
fs.copyFileSync(source, target);

const sourceMap = `${source}.map`;
if (fs.existsSync(sourceMap)) {
  fs.copyFileSync(sourceMap, path.join(targetDir, "index.esm.js.map"));
}
console.log("Copied dist/index.esm.js to src/vendor/react-toc-builder.js");
