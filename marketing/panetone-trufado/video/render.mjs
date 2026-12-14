// Renderiza o anúncio (1080x1920, H.264) em out/. Uso: node render.mjs [--stills]
import { bundle } from "@remotion/bundler";
import { renderMedia, renderStill, selectComposition } from "@remotion/renderer";
import { mkdirSync } from "node:fs";
import path from "node:path";

const browserExecutable = process.env.REMOTION_BROWSER || undefined;
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
mkdirSync("out", { recursive: true });
const composition = await selectComposition({ serveUrl, id: "PanetoneTrufado", browserExecutable });
if (process.argv.includes("--stills")) {
  for (const s of [1, 3.3, 6, 10, 13, 16, 19, 22.5, 24.6, 27.5]) {
    await renderStill({ serveUrl, composition, frame: Math.round(s * 30), output: `out/still-${s}.png`, browserExecutable });
  }
} else {
  await renderMedia({ serveUrl, composition, codec: "h264", outputLocation: "out/panetone-trufado.mp4", crf: 18, audioBitrate: "192k", browserExecutable });
  console.log("out/panetone-trufado.mp4", (composition.durationInFrames / 30).toFixed(1) + " s");
}
