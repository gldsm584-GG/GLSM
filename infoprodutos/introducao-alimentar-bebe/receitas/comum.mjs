// O que validar.mjs, gerar-prompts.mjs e montar.mjs usam em comum.
import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export const PASTA = dirname(fileURLToPath(import.meta.url));

// Idades e metas: seção 3 e seção 5 da estrutura.md (Guia do Ministério da Saúde, p. 51 a 54).
export const FASES = {
  1: { nome: "6 meses", ids: [1, 50], metaTotal: 50, colheres: [2, 3], cor: "#f6c9ae", forte: "#c8693f",
       meta: { almoco: 30, fruta: 10, mao: 10, cafe: 0 } },
  2: { nome: "7 a 8 meses", ids: [51, 120], metaTotal: 70, colheres: [3, 4], cor: "#f5e3a1", forte: "#a97c12",
       meta: { almoco: 40, fruta: 15, mao: 15, cafe: 0 } },
  3: { nome: "9 a 11 meses", ids: [121, 200], metaTotal: 80, colheres: [4, 5], cor: "#cfe3c0", forte: "#5d8a4a",
       meta: { almoco: 45, fruta: 15, mao: 20, cafe: 0 } },
  4: { nome: "1 a 2 anos", ids: [201, 300], metaTotal: 100, colheres: [5, 6], cor: "#c6dcea", forte: "#3f7a9e",
       meta: { almoco: 50, fruta: 15, mao: 20, cafe: 15 } },
};

export const TIPOS = {
  almoco: "ALMOÇO E JANTAR",
  fruta: "FRUTAS E LANCHES",
  mao: "PARA PEGAR COM A MÃO",
  cafe: "CAFÉ DA MANHÃ",
};

// Sal: nenhum até 12 meses, moderado depois (Manual de Alimentação SBP 2024, p. 26 e 35).
export const atencao = fase =>
  `${fase <= 3 ? "sem sal, " : ""}sem açúcar, sem mel, sem tempero pronto. Fique junto do bebê durante toda a refeição.`;

export const numero = id => String(id).padStart(3, "0");

export const norm = t => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export function carregar() {
  const todas = [];
  for (const fase of Object.keys(FASES).map(Number)) {
    const arq = join(PASTA, `fase-${fase}.json`);
    if (!existsSync(arq)) continue;
    for (const r of JSON.parse(readFileSync(arq, "utf8"))) todas.push({ ...r, fase });
  }
  return todas.sort((a, b) => a.id - b.id);
}
