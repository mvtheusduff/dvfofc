const sharp = require("sharp");
const path = require("path");
const fs = require("fs");

const srcDir = path.join(__dirname, "..", "img");
const outDir = path.join(srcDir, "optimized");
fs.mkdirSync(outDir, { recursive: true });

const portfolioShots = ["jhon-filmes.png", "maciel.png", "maurity.png", "vila-tattoo.png", "vt-barber.png"];

async function run() {
  for (const file of portfolioShots) {
    const name = path.basename(file, ".png");
    const input = path.join(srcDir, file);
    const out = path.join(outDir, name + ".webp");
    await sharp(input).resize({ width: 1000 }).webp({ quality: 78 }).toFile(out);
    const stat = fs.statSync(out);
    console.log(name + ".webp -> " + (stat.size / 1024).toFixed(0) + "KB");
  }

  const logoIn = path.join(srcDir, "logo.png");
  const logoOut = path.join(outDir, "logo.webp");
  await sharp(logoIn).trim({ threshold: 20 }).resize({ height: 200 }).webp({ quality: 90 }).toFile(logoOut);
  const logoStat = fs.statSync(logoOut);
  const meta = await sharp(logoOut).metadata();
  console.log("logo.webp -> " + (logoStat.size / 1024).toFixed(0) + "KB, " + meta.width + "x" + meta.height);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
