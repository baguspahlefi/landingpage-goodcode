import { createWriteStream, mkdirSync, existsSync } from "fs";
import { join, dirname, basename } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");

const BASE_URL = "https://finetune.id";
const FRAMER_BASE = "https://framerusercontent.com";
const CMS_BASE = "https://cms.finetune.id";

// Ensure dir exists
function ensureDir(dir) {
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
}

async function downloadFile(url, dest) {
  ensureDir(dirname(dest));
  if (existsSync(dest)) {
    console.log(`  SKIP (exists): ${dest}`);
    return;
  }
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36" },
    });
    if (!res.ok) {
      console.log(`  FAIL ${res.status}: ${url}`);
      return;
    }
    const writer = createWriteStream(dest);
    const reader = res.body.getReader();
    await new Promise((resolve, reject) => {
      writer.on("finish", resolve);
      writer.on("error", reject);
      (async () => {
        while (true) {
          const { done, value } = await reader.read();
          if (done) { writer.end(); break; }
          writer.write(Buffer.from(value));
        }
      })().catch(reject);
    });
    console.log(`  OK: ${dest}`);
  } catch (e) {
    console.log(`  ERROR: ${url} — ${e.message}`);
  }
}

// Batch download with concurrency limit
async function downloadBatch(items, concurrency = 4) {
  const queue = [...items];
  const workers = Array.from({ length: concurrency }, async () => {
    while (queue.length) {
      const { url, dest } = queue.shift();
      await downloadFile(url, dest);
    }
  });
  await Promise.all(workers);
}

const assets = [
  // === FONTS ===
  { url: `${BASE_URL}/_next/static/media/InterDisplay_ExtraLight-s.p.1deb683a.woff2`, dest: join(ROOT, "public/fonts/InterDisplay_ExtraLight.woff2") },
  { url: `${BASE_URL}/_next/static/media/InterDisplay_Light-s.p.a46032cd.woff2`, dest: join(ROOT, "public/fonts/InterDisplay_Light.woff2") },
  { url: `${BASE_URL}/_next/static/media/InterDisplay_Regular-s.p.8aed807f.woff2`, dest: join(ROOT, "public/fonts/InterDisplay_Regular.woff2") },
  { url: `${BASE_URL}/_next/static/media/InterDisplay_Medium-s.p.cbd7fce6.woff2`, dest: join(ROOT, "public/fonts/InterDisplay_Medium.woff2") },
  { url: `${BASE_URL}/_next/static/media/InterDisplay_SemiBold-s.p.30494e9e.woff2`, dest: join(ROOT, "public/fonts/InterDisplay_SemiBold.woff2") },
  { url: `${BASE_URL}/_next/static/media/InterDisplay_Bold-s.p.25ca4c0b.woff2`, dest: join(ROOT, "public/fonts/InterDisplay_Bold.woff2") },

  // === FEATURES ===
  { url: `${BASE_URL}/Features/Container.png`, dest: join(ROOT, "public/features/Container.png") },
  { url: `${BASE_URL}/Features/Code Block.png`, dest: join(ROOT, "public/features/Code Block.png") },
  { url: `${BASE_URL}/Features/Skeleton.png`, dest: join(ROOT, "public/features/Skeleton.png") },
  { url: `${BASE_URL}/Features/Illustration.png`, dest: join(ROOT, "public/features/Illustration.png") },

  // === SERVICES ===
  { url: `${BASE_URL}/Services/Web/Our Services 1.png`, dest: join(ROOT, "public/services/web/Our Services 1.png") },
  { url: `${BASE_URL}/Services/Web/Our Services 2.png`, dest: join(ROOT, "public/services/web/Our Services 2.png") },
  { url: `${BASE_URL}/Services/Web/Our Services 3.png`, dest: join(ROOT, "public/services/web/Our Services 3.png") },
  { url: `${BASE_URL}/Services/UI Dashboard/Ui Component - Chart.png`, dest: join(ROOT, "public/services/dashboard/Ui Component - Chart.png") },
  { url: `${BASE_URL}/Services/UI Dashboard/Ui Component - Chart Black.png`, dest: join(ROOT, "public/services/dashboard/Ui Component - Chart Black.png") },
  { url: `${BASE_URL}/Services/Mobile/Mobile 1.png`, dest: join(ROOT, "public/services/mobile/Mobile 1.png") },
  { url: `${BASE_URL}/Services/Mobile/Mobile 2.png`, dest: join(ROOT, "public/services/mobile/Mobile 2.png") },
  ...Array.from({ length: 15 }, (_, i) => ({
    url: `${BASE_URL}/Services/Icon Maintenance/Features/Maintenance Icon-${i + 1}.png`,
    dest: join(ROOT, `public/services/maintenance/Maintenance Icon-${i + 1}.png`),
  })),

  // === PORTFOLIO IMAGES ===
  { url: `${CMS_BASE}/uploads/latestporto1_99c7d6c177.webp`, dest: join(ROOT, "public/images/latestporto1.webp") },
  { url: `${CMS_BASE}/uploads/latestporto2_5bf2f480dd.avif`, dest: join(ROOT, "public/images/latestporto2.avif") },
  { url: `${CMS_BASE}/uploads/Image_1_03b10a4b6c.webp`, dest: join(ROOT, "public/images/portfolio/quaka-logistic.webp") },
  { url: `${CMS_BASE}/uploads/Thumbnail_Portfolio_b27f373c21.webp`, dest: join(ROOT, "public/images/portfolio/praglas-raya.webp") },
  { url: `${CMS_BASE}/uploads/artmosphere1_64a5c70782.webp`, dest: join(ROOT, "public/images/portfolio/artmosphere-design.webp") },
  { url: `${CMS_BASE}/uploads/Arcelon1_cfac397293.webp`, dest: join(ROOT, "public/images/portfolio/arcelon.webp") },
  { url: `${CMS_BASE}/uploads/danan1_fec0d70cde.webp`, dest: join(ROOT, "public/images/portfolio/danan.webp") },
  { url: `${CMS_BASE}/uploads/mp1_f10e823e36.webp`, dest: join(ROOT, "public/images/portfolio/multi-power-aditama.webp") },
  { url: `${CMS_BASE}/uploads/Thumbnail_Portfolio_eb7f3bf0b0.webp`, dest: join(ROOT, "public/images/portfolio/katiga.webp") },
  { url: `${CMS_BASE}/uploads/PMTS_1_f2c2884d31.webp`, dest: join(ROOT, "public/images/portfolio/pmts.webp") },

  // === FRAMER IMAGES (brand logos) ===
  { url: `${FRAMER_BASE}/images/FKa9x6mBvH5cTKvIN4YrkTGuw.png?width=74&height=23`, dest: join(ROOT, "public/images/brands/devin.png") },
  { url: `${FRAMER_BASE}/images/8Z8e9RgFO7tdrhfVoKG5LEfzM.png?width=75&height=22`, dest: join(ROOT, "public/images/brands/tangguh.png") },
  { url: `${FRAMER_BASE}/images/l8gAHiJAyQ9UFRohq3JI9BrijJM.png?width=67&height=25`, dest: join(ROOT, "public/images/brands/wisnu.png") },
  { url: `${FRAMER_BASE}/images/vJCGwmQOUn2PwGHXPH1E5M3Bb5M.png?width=96&height=18`, dest: join(ROOT, "public/images/brands/arcelon.png") },
  { url: `${FRAMER_BASE}/images/SMGQJBct0E48uTbOVmcY8FdhzrE.png?width=82&height=20`, dest: join(ROOT, "public/images/brands/jawa-arta.png") },
  { url: `${FRAMER_BASE}/images/WdbBHLZtX5AXwFVMbY7OMeyZqI.png?width=40&height=41`, dest: join(ROOT, "public/images/brands/dws.png") },

  // === SCROLL SECTION CARDS ===
  { url: `${FRAMER_BASE}/images/ZxFF1gADZYlFEcZxMyBMUGb0l0.png`, dest: join(ROOT, "public/images/scroll-card-1.png") },
  { url: `${FRAMER_BASE}/images/KxIzO8LB8334dFEf0ndLdfpXg1w.png`, dest: join(ROOT, "public/images/scroll-card-2.png") },
  { url: `${FRAMER_BASE}/images/H17RuCvkXsvOr9338hcOAx9Ais.png`, dest: join(ROOT, "public/images/scroll-card-3.png") },

  // === GALLERY IMAGES ===
  { url: `${FRAMER_BASE}/images/CNvXVqjZHNIiiFSnaE2vDknII.webp`, dest: join(ROOT, "public/images/gallery/gallery-1.webp") },
  { url: `${FRAMER_BASE}/images/AFsyT0eQefTCluTVfyB2o3bO8c.webp`, dest: join(ROOT, "public/images/gallery/gallery-2.webp") },
  { url: `${FRAMER_BASE}/images/9ANVS9Xa7LNp0k5KtwzngJFYs.webp`, dest: join(ROOT, "public/images/gallery/gallery-3.webp") },
  { url: `${FRAMER_BASE}/images/8pHvGbHzBxzNsCFqb3hITRK6lh4.webp`, dest: join(ROOT, "public/images/gallery/gallery-4.webp") },
];

console.log(`Downloading ${assets.length} assets...`);
await downloadBatch(assets, 4);
console.log("Done!");
