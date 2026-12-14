import { staticFile, continueRender, delayRender } from "remotion";

// Fontes locais (Playfair Display e Nunito, Google Fonts, variáveis) em public/fontes
const carregar = (nome: string, arquivo: string) => {
  const h = delayRender("fonte " + nome);
  const ff = new FontFace(nome, `url(${staticFile("fontes/" + arquivo)}) format("woff2")`, { weight: "400 900" });
  ff.load().then(() => { document.fonts.add(ff); continueRender(h); });
  return nome;
};
export const titulo = carregar("Playfair Display", "playfair.woff2");
export const texto = carregar("Nunito", "nunito.woff2");

export const FPS = 30;
export const W = 1080;
export const H = 1920;
export const TOTAL = 30; // segundos
export const ATRASO = 0.25; // a narração começa 0,25 s depois do início

export const cor = {
  choco: "#3b1d10",
  chocoEsc: "#24110a",
  creme: "#fff7ea",
  dourado: "#f2c14e",
  vermelho: "#c8102e",
  verde: "#1f7a3a",
  whats: "#25d366",
};
