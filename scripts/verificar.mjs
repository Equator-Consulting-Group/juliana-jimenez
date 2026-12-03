import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const errors = [];

function readText(rel) {
  return fs.readFileSync(path.join(root, rel), "utf8");
}

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".git" || entry.name === "dist") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

// 1. Verify dist/index.html essentials
const distHtmlPath = path.join(root, "dist", "index.html");
if (!fs.existsSync(distHtmlPath)) {
  errors.push("Missing dist/index.html (run npm run build first).");
} else {
  const html = fs.readFileSync(distHtmlPath, "utf8");
  if (!html.toLowerCase().startsWith("<!doctype html>")) {
    errors.push("dist/index.html must start with <!doctype html>.");
  }
  if (!/<meta\s+charset=["']utf-8["']/i.test(html)) {
    errors.push("dist/index.html missing <meta charset='utf-8'>.");
  }
  if (!/name=["']robots["'][^>]*noindex/i.test(html)) {
    errors.push("Draft site must include noindex robots meta tag.");
  }
  if (!/<link[^>]+rel=["']icon["']/i.test(html)) {
    errors.push("Missing favicon link in index.html.");
  }
}

// 2. Verify zero em-dashes in source code
const srcFiles = walk(path.join(root, "src")).filter((f) => /\.(ts|tsx|css)$/.test(f));
srcFiles.push(path.join(root, "index.html"));
for (const file of srcFiles) {
  const content = fs.readFileSync(file, "utf8");
  if (content.includes("\u2014")) {
    errors.push(`Em-dash found in ${path.relative(root, file)}`);
  }
}

// 3. Verify all /images/* and /brand/* references exist in public/ and dist/
const assetRefs = new Set();
for (const file of srcFiles) {
  const content = fs.readFileSync(file, "utf8");
  const matches = content.matchAll(/["'](\/(?:images|brand)\/[^"']+)["']/g);
  for (const m of matches) {
    assetRefs.add(m[1]);
  }
}

for (const ref of assetRefs) {
  const pubPath = path.join(root, "public", ref.slice(1));
  const distPath = path.join(root, "dist", ref.slice(1));
  if (!fs.existsSync(pubPath)) errors.push(`Missing public asset: ${ref}`);
  if (!fs.existsSync(distPath)) errors.push(`Missing built dist asset: ${ref}`);
}

// 4. Verify official ECG logo is present and non-empty SVG
const ecgSvg = path.join(root, "public", "brand", "ecg-logo-una-tinta-crema.svg");
if (!fs.existsSync(ecgSvg) || !fs.readFileSync(ecgSvg, "utf8").includes("<svg")) {
  errors.push("Official ECG logo SVG missing or invalid.");
}

// 5. Verify ECG website URL appears in Footer
const footerSrc = readText("src/components/Footer.tsx");
if (!footerSrc.includes("https://equatorcg.com")) {
  errors.push("Footer missing link to https://equatorcg.com.");
}

// 6. Verify single <h1> across TSX components
let h1Count = 0;
for (const file of srcFiles.filter((f) => f.endsWith(".tsx"))) {
  const content = fs.readFileSync(file, "utf8");
  const matches = content.match(/<h1[\s>]/g);
  if (matches) h1Count += matches.length;
}
if (h1Count !== 1) {
  errors.push(`Expected exactly 1 <h1> across components, found ${h1Count}.`);
}

if (errors.length > 0) {
  console.error("Static verification FAILED:");
  for (const err of errors) console.error(" - " + err);
  process.exit(1);
}

console.log(
  `Static verification PASSED: ${srcFiles.length} source files, ${assetRefs.size} assets verified, 0 em-dashes, 1 <h1>, official ECG logo & link verified.`
);
