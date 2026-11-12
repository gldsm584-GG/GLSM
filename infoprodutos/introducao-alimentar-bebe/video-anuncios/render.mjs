// Renderiza os 3 vídeos (1080x1920, H.264) em out/.
// Antes, refaz o recorte do tablet do banner do GPT usado no final (sem o texto do banner na beirada).
// Uso: node render.mjs [Kit|Panela|Seguranca ...]
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
import path from "node:path";
const sharp = createRequire(path.resolve("../receitas/x.js"))("sharp");

await sharp("../wiapy/gpt/banner-completo.png").extract({ left: 1152, top: 170, width: 384, height: 600 }).png().toFile("public/tablet.png");
const nomes = { Kit: "1-o-que-vem-no-kit", Panela: "2-da-panela-da-familia", Seguranca: "3-engasgo-e-cortes" };
const ids = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(nomes);
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
mkdirSync("out", { recursive: true });
for (const id of ids) {
  const composition = await selectComposition({ serveUrl, id });
  const out = `out/${nomes[id]}.mp4`;
  await renderMedia({ serveUrl, composition, codec: "h264", outputLocation: out, crf: 20, audioBitrate: "192k" });
  console.log(out, (composition.durationInFrames / 30).toFixed(1) + " s");
}
