// Quadros de prévia de cada vídeo (meia resolução), montados numa folha por vídeo, para conferir antes do render.
// Uso: node previas.mjs [Kit|Panela|Seguranca ...]   → out/previa/<id>.jpg
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { createRequire } from "node:module";
import { mkdirSync, rmSync } from "node:fs";
import path from "node:path";
const sharp = createRequire(path.resolve("../receitas/x.js"))("sharp");

const ids = process.argv.slice(2).length ? process.argv.slice(2) : ["Kit", "Panela", "Seguranca"];
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
mkdirSync("out/previa/q", { recursive: true });
for (const id of ids) {
  const composition = await selectComposition({ serveUrl, id });
  const total = composition.durationInFrames;
  const n = 15, quadros = [];
  for (let k = 0; k < n; k++) {
    const frame = Math.min(total - 1, Math.round(((k + 0.5) / n) * total));
    const out = `out/previa/q/${id}-${frame}.jpg`;
    await renderStill({ serveUrl, composition, frame, output: out, scale: 0.25, imageFormat: "jpeg" });
    quadros.push({ out, s: (frame / 30).toFixed(1) });
  }
  const w = 270, h = 480, cols = 5;
  const comp = [];
  for (let i = 0; i < quadros.length; i++) {
    comp.push({ input: quadros[i].out, left: (i % cols) * w, top: Math.floor(i / cols) * (h + 26) });
    comp.push({ input: Buffer.from(`<svg width="${w}" height="26"><text x="6" y="19" font-size="18" font-family="Arial" font-weight="bold">${quadros[i].s} s</text></svg>`), left: (i % cols) * w, top: Math.floor(i / cols) * (h + 26) + h });
  }
  await sharp({ create: { width: cols * w, height: Math.ceil(n / cols) * (h + 26), channels: 3, background: "#ffffff" } }).composite(comp).jpeg({ quality: 82 }).toFile(`out/previa/${id}.jpg`);
  console.log(`out/previa/${id}.jpg`);
}
rmSync("out/previa/q", { recursive: true, force: true });
