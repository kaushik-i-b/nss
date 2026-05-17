import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ImageTracer from "imagetracerjs";
import { PNG } from "pngjs";
import jpeg from "jpeg-js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, "..");
const sourceDir = path.join(root, "public", "branding-source");
const outputDir = path.join(root, "public", "branding-svg");
const supportedExt = new Set([".png", ".jpg", ".jpeg"]);

const traceOptions = {
  ltres: 1,
  qtres: 1,
  pathomit: 8,
  colorsampling: 2,
  numberofcolors: 28,
  mincolorratio: 0.02,
  colorquantcycles: 3,
  linefilter: false,
  scale: 1,
  roundcoords: 1,
  desc: false,
  viewbox: true,
};

function decodeImage(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const input = fs.readFileSync(filePath);

  if (ext === ".png") {
    const parsed = PNG.sync.read(input);
    return { width: parsed.width, height: parsed.height, data: parsed.data };
  }

  if (ext === ".jpg" || ext === ".jpeg") {
    const parsed = jpeg.decode(input, { useTArray: true });
    return { width: parsed.width, height: parsed.height, data: parsed.data };
  }

  throw new Error(`Unsupported extension: ${ext}`);
}

if (!fs.existsSync(sourceDir)) {
  fs.mkdirSync(sourceDir, { recursive: true });
}

fs.mkdirSync(outputDir, { recursive: true });

const files = fs
  .readdirSync(sourceDir)
  .filter((file) => supportedExt.has(path.extname(file).toLowerCase()))
  .sort();

if (files.length === 0) {
  console.log("No source images found in public/branding-source.");
  console.log("Add your 8 images with these names:");
  console.log("nss-hero-1.jpg");
  console.log("nss-logo-2.jpg");
  console.log("nss-logo-3.jpg");
  console.log("nss-logo-4.jpg");
  console.log("nss-banner-5.jpg");
  console.log("nss-badge-6.jpg");
  console.log("nss-flag-7.jpg");
  console.log("nss-badge-8.jpg");
  process.exit(0);
}

for (const file of files) {
  const sourcePath = path.join(sourceDir, file);
  const imageData = decodeImage(sourcePath);
  const fileName = `${path.parse(file).name}.svg`;
  const outputPath = path.join(outputDir, fileName);
  const svg = ImageTracer.imagedataToSVG(imageData, traceOptions);
  fs.writeFileSync(outputPath, svg, "utf8");
  console.log(`Converted: ${file} -> branding-svg/${fileName}`);
}

console.log("SVG conversion complete.");
