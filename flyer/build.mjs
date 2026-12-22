// Rebuilds the flyer PDF and PNG:  node flyer/build.mjs
// Sponsor logos come from public/images/qecml/sponsors/{upper,lower}, one row per folder.
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import sharp from "sharp";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SPONSORS = path.join(HERE, "..", "public", "images", "qecml", "sponsors");
const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

// Trim the padding around a logo (as the website banner does) so all logos size evenly.
async function logo(file) {
  const input = readFileSync(file);
  const density = file.toLowerCase().endsWith(".svg") ? 400 : undefined;
  const trimmed = await sharp(input, { density }).trim({ threshold: 20 }).png().toBuffer();
  const png = await sharp(trimmed)
    .resize({ width: 1200, height: 400, fit: "inside", withoutEnlargement: true })
    .png()
    .toBuffer();
  return `<img src="data:image/png;base64,${png.toString("base64")}">`;
}

async function row(tier) {
  const dir = path.join(SPONSORS, tier);
  const files = readdirSync(dir)
    .filter((f) => /\.(png|jpe?g|webp|svg|gif|avif)$/i.test(f))
    .sort((a, b) => a.localeCompare(b));
  console.log(`${tier}: ${files.join(", ")}`);
  const imgs = await Promise.all(files.map((f) => logo(path.join(dir, f))));
  return imgs.length ? `<div class="row">${imgs.join("")}</div>` : "";
}

const template = readFileSync(path.join(HERE, "flyer.html"), "utf8");
const page = path.join(HERE, ".render.html");
const rows = (await row("upper")) + (await row("lower"));
writeFileSync(page, template.replace("<!-- SPONSORS -->", () => rows));

const chrome = (...args) =>
  execFileSync(CHROME, ["--headless", "--disable-gpu", ...args, pathToFileURL(page).href], { stdio: "ignore" });
try {
  chrome("--no-pdf-header-footer", `--print-to-pdf=${path.join(HERE, "QECML_flyer.pdf")}`);
  chrome("--force-device-scale-factor=2", "--window-size=816,1056", `--screenshot=${path.join(HERE, "QECML_flyer.png")}`);
} finally {
  rmSync(page);
}
