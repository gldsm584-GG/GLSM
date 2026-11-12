// Escolhe as 150 receitas do Kit Essencial e grava essencial.json.
// Uso (nesta pasta): node essencial.mjs
//
// Critério (2026-11-10):
// 1. Metade de cada tipo em cada fase. Onde a metade não é inteira, arredonda a favor
//    das receitas de pegar com a mão e do almoço, que são o centro do método do kit.
// 2. Entram primeiro as receitas que aparecem na página de vendas e nas capas dos guias
//    do Essencial, para quem compra encontrar no kit os pratos que viu.
// 3. Depois, uma por vez, entra a receita que traz mais alimentos ainda não incluídos
//    naquele tipo e fase; em seguida, a que traz um alergênico que a fase ainda não tem;
//    no empate, a mais distante das já escolhidas, para não juntar receitas parecidas.
//    Nas de pegar com a mão, repetir o formato (hamburguinho, bolinho, palitos) pesa contra.
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { FASES, PASTA, carregar, norm, numero } from "./comum.mjs";

export const COTAS = {
  1: { almoco: 15, fruta: 5, mao: 5 },
  2: { almoco: 20, fruta: 7, mao: 8 },
  3: { almoco: 23, fruta: 7, mao: 10 },
  4: { almoco: 25, fruta: 7, mao: 10, cafe: 8 },
};

// Fotos da página de vendas (pagina-de-venda/img e o carrossel) e capas do Guia de início e da Segurança.
const FIXAS = [3, 14, 26, 27, 32, 42, 43, 49, 54, 58, 76, 93, 95, 98, 108, 109, 120, 162, 168, 182, 191, 193, 224, 260, 267];

const IGNORAR = new Set(["temperos", "tempero", "o", "agua", "oleo", "azeite", "alho", "cebola", "sal", "canela", "cheiro-verde", "salsinha", "limao", "manteiga", "pitada", "folhas"]);
const chaves = r => {
  const s = new Set();
  for (const i of r.ingredientes) {
    let t = norm(i).replace(/\(.*?\)/g, " ");
    t = t.includes(" de ") ? t.slice(t.indexOf(" de ") + 4) : t.replace(/^[\d\/\s]+(e\s+[\d\/]+\s+)?/, "");
    const k = t.trim().split(/[\s,]+/)[0];
    if (k && !IGNORAR.has(k)) s.add(k);
  }
  return s;
};

const forma = r => norm(r.titulo).split(" ")[0].replace(/s$/, "").replace(/^palitinho$/, "palito").replace(/^tirinha$/, "tira");

const todas = carregar();
const fases = {};
for (const [fase, cotas] of Object.entries(COTAS)) {
  const daFase = todas.filter(r => r.fase === +fase);
  const escolhidas = [];
  const alergFase = new Set();
  for (const [tipo, cota] of Object.entries(cotas)) {
    const grupo = daFase.filter(r => r.tipo === tipo);
    if (cota > grupo.length) throw new Error(`fase ${fase} ${tipo}: cota ${cota} maior que ${grupo.length}`);
    const sel = grupo.filter(r => FIXAS.includes(r.id));
    if (sel.length > cota) throw new Error(`fase ${fase} ${tipo}: mais fixas (${sel.length}) que a cota`);
    const vistas = new Set();
    sel.forEach(r => { chaves(r).forEach(k => vistas.add(k)); r.alergenicos.forEach(a => alergFase.add(a)); });
    while (sel.length < cota) {
      let melhor = null, nota = -Infinity;
      for (const r of grupo) {
        if (sel.includes(r)) continue;
        const novas = [...chaves(r)].filter(k => !vistas.has(k)).length;
        const alerg = r.alergenicos.filter(a => !alergFase.has(a)).length;
        const dist = sel.length ? Math.min(20, ...sel.map(s => Math.abs(s.id - r.id))) : 20;
        // Nas receitas de pegar com a mão, repetir o formato (hamburguinho, bolinho, palitos...) pesa contra.
        const repete = tipo === "mao" ? sel.filter(s => forma(s) === forma(r)).length : 0;
        const n = novas * 100 + alerg * 30 + dist - repete * 120;
        if (n > nota) { nota = n; melhor = r; }
      }
      sel.push(melhor);
      chaves(melhor).forEach(k => vistas.add(k));
      melhor.alergenicos.forEach(a => alergFase.add(a));
    }
    escolhidas.push(...sel);
  }
  fases[fase] = escolhidas.map(r => r.id).sort((a, b) => a - b);
  const total = Object.values(cotas).reduce((a, b) => a + b, 0);
  if (fases[fase].length !== total) throw new Error(`fase ${fase}: ${fases[fase].length} em vez de ${total}`);
  console.log(`Fase ${FASES[fase].nome}: ${total} receitas, alergênicos: ${[...alergFase].join(", ") || "nenhum"}`);
}
const faltaFixa = FIXAS.filter(id => !Object.values(fases).flat().includes(id));
if (faltaFixa.length) throw new Error("fixas fora da lista: " + faltaFixa.map(numero).join(", "));

writeFileSync(join(PASTA, "essencial.json"), JSON.stringify({
  criterio: "Metade de cada tipo por fase; primeiro as receitas da página de vendas e das capas dos guias; depois a que mais acrescenta alimentos novos e alergênicos que faltam. Gerado por essencial.mjs.",
  fases,
}, null, 2) + "\n");
console.log("Total:", Object.values(fases).flat().length, "-> essencial.json");
