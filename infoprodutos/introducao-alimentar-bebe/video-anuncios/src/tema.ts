import { loadFont as fraunces } from "@remotion/google-fonts/Fraunces";
import { loadFont as nunito } from "@remotion/google-fonts/Nunito";

// As mesmas letras e cores da página de vendas e dos PDFs do kit
export const titulo = fraunces("normal", { weights: ["700"], subsets: ["latin", "latin-ext"] }).fontFamily;
export const texto = nunito("normal", { weights: ["700", "800"], subsets: ["latin", "latin-ext"] }).fontFamily;

export const FPS = 30;
export const W = 1080;
export const H = 1920;

export const cor = {
  creme: "#fbf6ee",
  creme2: "#f5ecdd",
  borda: "#e9dcc8",
  tinta: "#33302c",
  suave: "#6b645c",
  terra: "#ad4f2a",
  terraEsc: "#8f3f20",
  verde: "#55734f",
  // cor de cada fase, igual às receitas
  f6: "#f6c9ae",
  f7: "#f5e3a1",
  f9: "#cfe3c0",
  f12: "#c6dcea",
};
