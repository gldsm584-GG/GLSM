// Monta a pasta de entrega de cada kit, pronta para subir na Wiapy (um PDF por arquivo, como no Natal Mágico).
// Uso (nesta pasta): node entrega.mjs
// Copia de ../entregaveis com nomes numerados na ordem de leitura. Rodar de novo depois de remontar qualquer PDF.
import { copyFileSync, existsSync, mkdirSync, rmSync, statSync } from "node:fs";
import { join } from "node:path";
import { PASTA } from "./comum.mjs";

const ORIGEM = join(PASTA, "..", "entregaveis");
const DESTINO = join(PASTA, "..", "entrega");

const receitas = prefixo => [
  [`${prefixo}-fase-1.pdf`, "Receitas 6 meses.pdf"],
  [`${prefixo}-fase-2.pdf`, "Receitas 7 a 8 meses.pdf"],
  [`${prefixo}-fase-3.pdf`, "Receitas 9 a 11 meses.pdf"],
  [`${prefixo}-fase-4.pdf`, "Receitas 1 a 2 anos.pdf"],
];

const KITS = {
  "Kit Completo": [
    ["Guia-de-inicio.pdf", "Guia de início.pdf"],
    ["Seguranca.pdf", "Segurança.pdf"],
    ...receitas("rascunho"),
    ["Cardapios.pdf", "Cardápios e listas de compras.pdf"],
    ["Finger-foods-e-BLW.pdf", "Finger foods e BLW.pdf"],
  ],
  "Kit Essencial": [
    ["Guia-de-inicio-Essencial.pdf", "Guia de início.pdf"],
    ["Seguranca.pdf", "Segurança.pdf"],
    ...receitas("essencial"),
  ],
};

const mb = b => (b / 1024 / 1024).toFixed(1).replace(".", ",") + " MB";
for (const [kit, arquivos] of Object.entries(KITS)) {
  const pasta = join(DESTINO, kit);
  rmSync(pasta, { recursive: true, force: true });
  mkdirSync(pasta, { recursive: true });
  let total = 0;
  console.log(`\n${kit}`);
  arquivos.forEach(([de, para], i) => {
    const origem = join(ORIGEM, de);
    if (!existsSync(origem)) throw new Error(`falta ${de}`);
    const nome = `${i + 1} - ${para}`;
    copyFileSync(origem, join(pasta, nome));
    const t = statSync(origem).size;
    total += t;
    console.log(`  ${nome.padEnd(42)} ${mb(t).padStart(8)}   (de ${de})`);
  });
  console.log(`  ${arquivos.length} arquivos, ${mb(total)}`);
}
