// Monta o PDF das receitas: uma página por receita, com a foto de fotos/NNN.png.
// Uso (nesta pasta):
//   node montar.mjs "../entregaveis/piloto.pdf"          todas as receitas que existirem
//   node montar.mjs "../entregaveis/Fase 1.pdf" 1        só uma fase
//   --manter deixa o _montar.html na pasta, para conferir medidas
//   --essencial só as 150 receitas de essencial.json, numeradas de 1 a 150 (a foto continua a da receita original)
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { homedir } from "node:os";
import sharp from "sharp";
import { atencao, FASES, PASTA, TIPOS, carregar, numero } from "./comum.mjs";

const args = process.argv.slice(2).filter(a => !a.startsWith("--"));
const manter = process.argv.includes("--manter");
const essencial = process.argv.includes("--essencial");
const [saidaArg, faseArg] = args;
if (!saidaArg) throw new Error('uso: node montar.mjs <saida.pdf> [fase]');
const saida = resolve(PASTA, saidaArg);
const CHROME = join(homedir(), "AppData/Local/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-win64/chrome-headless-shell.exe");

const esc = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

let todas = carregar();
if (essencial) {
  const ids = new Set(Object.values(JSON.parse(readFileSync(join(PASTA, "essencial.json"), "utf8")).fases).flat());
  todas = todas.filter(r => ids.has(r.id));
  if (todas.length !== 150) throw new Error(`essencial.json tem ${todas.length} receitas, e não 150`);
  todas.forEach((r, i) => { r.num = i + 1; });
}
const receitas = todas.filter(r => !faseArg || r.fase === +faseArg);
if (!receitas.length) throw new Error("nenhuma receita");

// O PNG do GPT vira JPEG menor: 300 PNGs deixariam o PDF pesado demais para o celular.
mkdirSync(join(PASTA, "fotos-jpg"), { recursive: true });
const semFoto = [];
async function foto(r) {
  const png = join(PASTA, "fotos", `${numero(r.id)}.png`);
  if (!existsSync(png)) { semFoto.push(numero(r.id)); return null; }
  const jpg = join(PASTA, "fotos-jpg", `${numero(r.id)}.jpg`);
  await sharp(png).resize({ width: 1300 }).jpeg({ quality: 82, mozjpeg: true }).toFile(jpg);
  return `fotos-jpg/${numero(r.id)}.jpg`;
}

function pagina(r, src) {
  const f = FASES[r.fase];
  const alergenicos = r.alergenicos.length
    ? `contém ${r.alergenicos.join(" e ")}. Confira os rótulos.`
    : "nenhum dos principais nesta receita. Confira os rótulos.";
  const imagem = src
    ? `<img class="foto" src="${src}" alt="${esc(r.titulo)}">`
    : `<div class="foto vazia"></div>`;
  return `<section class="pag" style="--cor:${f.cor};--forte:${f.forte}">
  <div class="topo">
    <div>
      <p class="sobre">RECEITA ${numero(r.num ?? r.id)} · ${TIPOS[r.tipo]}</p>
      <h1>${esc(r.titulo).replace(/\S+-\S+/g, m => `<span class="junto">${m}</span>`)}</h1>
    </div>
    <div class="fase"><small>FASE</small><b>${esc(f.nome)}</b></div>
  </div>
  ${imagem}
  <div class="corpo">
    <div class="esq">
      <h2>Ingredientes</h2>
      <ul>${r.ingredientes.map(i => `<li>${esc(i)}</li>`).join("")}</ul>
      <div class="cartoes">
        <div class="cartao"><b>Tempo</b>${esc(r.tempo)}</div>
        <div class="cartao"><b>Rende</b>${esc(r.rende)}</div>
      </div>
    </div>
    <div class="dir">
      <h2>Passo a passo</h2>
      <ol>${r.passos.map(p => `<li>${esc(p)}</li>`).join("")}</ol>
    </div>
  </div>
  <div class="nota">
    <p><b>Dica:</b> ${esc(r.dica)}</p>
    <p><b>Alergênicos:</b> ${esc(alergenicos)}</p>
    <p><b>Atenção:</b> ${esc(r.atencao || atencao(r.fase))}</p>
  </div>
  <div class="rodape"><span>Imagem ilustrativa gerada por IA.</span><span>${numero(r.num ?? r.id)}</span></div>
</section>`;
}

const paginas = [];
for (const r of receitas) paginas.push(pagina(r, await foto(r)));

const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>${faseArg ? `Receitas ${FASES[faseArg].nome} · Da Panela pro Pratinho` : "Receitas"}</title>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&display=swap" rel="stylesheet">
<style>${readFileSync(join(PASTA, "pagina.css"), "utf8")}</style></head><body>
${paginas.join("\n")}
</body></html>`;

const tmp = join(PASTA, "_montar.html");
writeFileSync(tmp, html);
mkdirSync(dirname(saida), { recursive: true });
execFileSync(CHROME, ["--headless", "--disable-gpu", "--virtual-time-budget=20000", "--no-pdf-header-footer", "--print-to-pdf=" + saida, pathToFileURL(tmp).href], { stdio: "ignore" });
if (!manter) rmSync(tmp);

console.log(receitas.length, "receitas ->", saida);
if (semFoto.length) console.log("sem foto:", semFoto.join(", "));
