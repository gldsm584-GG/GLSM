// Monta o PDF de cardápios: 4 semanas por fase, 16 no total, com a lista de compras de cada semana.
// Uso (nesta pasta): node cardapios.mjs "../entregaveis/Cardapios.pdf" [--manter]
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { FASES, PASTA, carregar, norm, numero } from "./comum.mjs";

const saida = resolve(PASTA, process.argv[2] || "../entregaveis/Cardapios.pdf");
const manter = process.argv.includes("--manter");
const CHROME = join(homedir(), "AppData/Local/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-win64/chrome-headless-shell.exe");
const esc = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const DIAS = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"];
const AVISO = "Material informativo. Não substitui o acompanhamento do pediatra. Bebês com alergia, prematuros ou com alguma condição de saúde precisam de orientação individual.";

// O que tem em cada refeição do dia, conforme as páginas 51 a 54 do Guia do Ministério da Saúde.
const ROTINA = {
  1: [["manha", "fruta"], ["almoco", "almoco"], ["tarde", "fruta"], ["mao", "mao"]],
  2: [["manha", "fruta"], ["almoco", "almoco"], ["tarde", "fruta"], ["jantar", "almoco"], ["mao", "mao"]],
  3: [["manha", "fruta"], ["almoco", "almoco"], ["tarde", "fruta"], ["jantar", "almoco"], ["mao", "mao"]],
  4: [["cafe", "cafe"], ["manha", "fruta"], ["almoco", "almoco"], ["tarde", "fruta"], ["jantar", "almoco"], ["mao", "mao"]],
};
const ROTULO = { cafe: "Café da manhã", manha: "Lanche manhã", almoco: "Almoço", tarde: "Lanche tarde", jantar: "Jantar", mao: "Com a mão" };

// Nos almoços, alterna a proteína e o cereal para o mesmo tipo não aparecer em seguida.
const PROTEINAS = ["figado", "peixe|tilapia|merluza", "porco|lombo", "ovo", "frango|sobrecoxa", "carne"];
const proteina = r => PROTEINAS.find(p => new RegExp(p).test(norm(r.ingredientes.join(" ")))) || "outra";
function alternar(lista) {
  const resto = [...lista], fila = [];
  while (resto.length) {
    const ult = fila.slice(-2).map(proteina);
    let i = resto.findIndex(r => !ult.includes(proteina(r)));
    if (i < 0) i = resto.findIndex(r => proteina(r) !== ult[1]);
    if (i < 0) i = 0;
    fila.push(resto.splice(i, 1)[0]);
  }
  return fila;
}

const ALIMENTOS = [
  ["Cereais e raízes", ["batata-doce", "batata", "mandioquinha", "mandioca|aipim|macaxeira", "inhame", "cara", "arroz", "macarrao", "polenta|fuba|angu", "cuscuz|flocao", "aveia", "pao caseiro"]],
  ["Feijões", ["feijao-preto", "feijao-carioca|feijao ", "feijao-branco", "feijao-fradinho", "feijao-de-corda", "lentilha", "grao-de-bico", "ervilha"]],
  ["Legumes e verduras", ["abobrinha", "abobora", "cenoura", "chuchu", "beterraba", "couve-flor", "couve", "brocolis", "espinafre", "vagem", "quiabo", "berinjela", "tomate", "repolho", "acelga", "pimentao"]],
  ["Carnes e ovos", ["figado de boi", "figado de frango", "frango", "carne de porco|lombo", "carne moida", "carne", "bife", "peixe|tilapia|merluza", "ovo"]],
  ["Frutas", ["banana-da-terra", "banana", "mamao", "manga", "maca", "pera", "melancia", "melao", "morango", "uva", "laranja-lima", "laranja", "tangerina", "abacate", "abacaxi", "goiaba", "pessego", "caqui", "ameixa", "kiwi", "acai"]],
  ["Leite e derivados", ["iogurte natural", "queijo minas", "manteiga"]],
  ["Temperos e outros", ["alho", "cebola", "cheiro-verde", "salsinha", "coentro", "louro", "oregano", "curcuma|acafrao-da-terra", "cominho", "tomilho", "alecrim", "manjericao", "hortela", "salvia", "limao", "canela", "noz-moscada", "paprica", "azeite", "oleo vegetal", "amendoim"]],
];
const NOME = { "cara": "Cará", "polenta|fuba|angu": "Fubá", "cuscuz|flocao": "Flocão de milho", "mandioca|aipim|macaxeira": "Mandioca", "feijao-carioca|feijao ": "Feijão-carioca", "peixe|tilapia|merluza": "Peixe branco", "carne de porco|lombo": "Carne de porco", "carne": "Carne para cozinhar", "bife": "Bife", "curcuma|acafrao-da-terra": "Cúrcuma", "macarrao": "Macarrão", "mamao": "Mamão", "maca": "Maçã", "melao": "Melão", "pessego": "Pêssego", "acai": "Polpa de açaí", "abobora": "Abóbora", "brocolis": "Brócolis", "pimentao": "Pimentão", "lentilha": "Lentilha", "grao-de-bico": "Grão-de-bico", "feijao-preto": "Feijão-preto", "feijao-branco": "Feijão-branco", "feijao-fradinho": "Feijão-fradinho", "feijao-de-corda": "Feijão-de-corda", "couve-flor": "Couve-flor", "oregano": "Orégano", "manjericao": "Manjericão", "hortela": "Hortelã", "salvia": "Sálvia", "limao": "Limão", "paprica": "Páprica doce", "oleo vegetal": "Óleo vegetal", "figado de boi": "Fígado de boi", "figado de frango": "Fígado de frango", "carne moida": "Carne moída", "batata-doce": "Batata-doce", "banana-da-terra": "Banana-da-terra", "laranja-lima": "Laranja-lima", "cheiro-verde": "Cheiro-verde", "noz-moscada": "Noz-moscada", "pao caseiro": "Pão caseiro", "iogurte natural": "Iogurte natural", "queijo minas": "Queijo minas" };
const rotulo = k => NOME[k] || k[0].toUpperCase() + k.slice(1);
const CHAVES = ALIMENTOS.flatMap(([g, l]) => l.map(k => ({ g, k }))).sort((a, b) => b.k.length - a.k.length);
const naoAchou = new Set();

function compras(receitas) {
  const conta = new Map();
  for (const r of receitas) {
    const vistos = new Set();
    for (const ing of r.ingredientes) {
      let t = ` ${norm(ing).replace(/,/g, " ").replace(/vagens/g, "vagem")} `;
      let achou = false;
      for (const { g, k } of CHAVES) {
        const re = new RegExp(`(^|[^a-z])(${k.trim()})s?([^a-z]|$)`);
        while (re.test(t)) { t = t.replace(re, "$1 $3"); achou = true; if (!vistos.has(k)) { vistos.add(k); conta.set(`${g}§${k}`, (conta.get(`${g}§${k}`) || 0) + 1); } }
      }
      if (!achou && !/agua|sem sal|minimo de sal/.test(norm(ing))) naoAchou.add(ing);
    }
  }
  return ALIMENTOS.map(([g, l]) => [g, l.filter(k => conta.has(`${g}§${k}`)).map(k => [rotulo(k), conta.get(`${g}§${k}`)])]).filter(([, i]) => i.length);
}

const todas = carregar();
const semanas = [];
for (const fase of [1, 2, 3, 4]) {
  const daFase = t => todas.filter(r => r.fase === fase && r.tipo === t);
  const filas = { almoco: alternar(daFase("almoco")), fruta: daFase("fruta"), mao: daFase("mao"), cafe: daFase("cafe") };
  const pos = { almoco: 0, fruta: 0, mao: 0, cafe: 0 };
  const proxima = t => filas[t][pos[t]++ % filas[t].length];
  for (let s = 1; s <= 4; s++) {
    const dias = DIAS.map(nome => ({ nome, itens: ROTINA[fase].map(([quando, tipo]) => [quando, proxima(tipo)]) }));
    semanas.push({ fase, s, dias, lista: compras(dias.flatMap(d => d.itens.map(i => i[1]))) });
  }
}

const usadasAqui = new Set(semanas.flatMap(s => s.dias.flatMap(d => d.itens.map(i => i[1].id))));
const reserva = todas.filter(r => !usadasAqui.has(r.id)).map(r => numero(r.id));

const TOTAL = 3 + semanas.length * 2;
const rod = (esq, pag) => `<div class="rodape"><span>${esq}</span><span><b>${pag}</b> / ${TOTAL}</span></div>`;

const capa = `<section class="capa-g">
  <div class="xadrez"></div>
  <div class="miolo">
    <p class="sobre">DA PANELA PRO PRATINHO · 6 MESES A 2 ANOS</p>
    <h1>Cardápios e listas de compras</h1>
    <p class="sub">16 semanas prontas, 4 para cada idade, com o que comprar em cada uma.</p>
    <div class="hero">${["014", "076", "095"].map(n => `<img src="fotos-jpg/${n}.jpg" alt="">`).join("")}</div>
    <p class="rotulo">NESTE PDF</p>
    <div class="temas">${["16 semanas", "4 semanas por idade", "Lista de compras de cada semana", "Trocas e receitas de reserva"].map(t => `<span>${t}</span>`).join("")}</div>
    <div class="pe">
      <div class="caixa"><p><b>Aviso:</b> ${AVISO}</p></div>
      <p class="base">Baseado no Guia Alimentar do Ministério da Saúde e nas orientações da Sociedade Brasileira de Pediatria. Este material não é oficial nem foi feito por esses órgãos. Imagens ilustrativas geradas por IA.</p>
    </div>
  </div>
</section>`;

const comoUsar = `<section class="pag texto"><div class="miolo">
  <h1>Como usar os cardápios</h1>
  <p>Cada semana tem duas páginas: o que oferecer em cada dia e a lista de compras. O número ao lado de cada prato é o número da receita no PDF daquela idade.</p>
  <h2>Comece pela idade do bebê</h2>
  <table><tr><th>Idade</th><th>Semanas</th><th>Refeições que o cardápio mostra</th></tr>
    <tr><td>6 meses</td><td>1 a 4</td><td>Fruta de manhã e à tarde e almoço. Café, jantar e noite são leite materno.</td></tr>
    <tr><td>7 a 8 meses</td><td>5 a 8</td><td>Fruta de manhã e à tarde, almoço e jantar. Café e noite são leite materno.</td></tr>
    <tr><td>9 a 11 meses</td><td>9 a 12</td><td>Fruta de manhã e à tarde, almoço e jantar. Café e noite são leite materno.</td></tr>
    <tr><td>1 a 2 anos</td><td>13 a 16</td><td>Café da manhã, fruta de manhã e à tarde, almoço e jantar.</td></tr></table>
  <p>O leite materno pode ser oferecido sempre que a criança quiser, em qualquer idade do cardápio.</p>
  <h2>Pode trocar</h2>
  <ul>
    <li>Troque um prato por outro da mesma idade sempre que quiser, ou conforme o que tiver em casa.${reserva.length ? ` As receitas ${reserva.join(" e ")} ficam de reserva para essas trocas.` : ""}</li>
    <li>Na linha <b>Com a mão</b> está uma sugestão para o bebê pegar sozinho, junto de uma das refeições do dia.</li>
    <li>Na semana em que aparecer um alimento novo que costuma causar alergia, como ovo, peixe ou glúten, ofereça um de cada vez e em pequena quantidade.</li>
    <li>Se o bebê tem alergia ou alguma restrição, retire o alimento e fale com o pediatra antes de seguir o cardápio.</li>
  </ul>
  <h2>A lista de compras</h2>
  <p>A lista mostra os alimentos da semana e, ao lado, em quantos preparos cada um aparece. O número não é quantidade para comprar: a porção do bebê é pequena e sai da comida da casa, então ajuste à sua família.</p>
  <div class="caixa"><p>Sobrou comida na panela? Guarde na geladeira logo depois da refeição. O que ficou no prato do bebê não deve ser oferecido de novo. Os detalhes estão no Guia de início.</p></div>
</div>${rod("Da Panela pro Pratinho  ·  Cardápios", 2)}</section>`;

function paginaSemana({ fase, s, dias, lista }, n) {
  const f = FASES[fase];
  const est = `style="--cor:${f.cor};--forte:${f.forte}"`;
  const dia = d => `<div class="dia"><h3>${d.nome}</h3><div>${d.itens.map(([q, r]) => `<div class="linha"><i>${ROTULO[q]}</i><span>${esc(r.titulo)} <small>nº ${numero(r.id)}</small></span></div>`).join("")}</div></div>`;
  const cab = t => `<div class="faixa"></div><div class="cabeca"><div><p class="sobre">SEMANA ${n} DE 16</p><h1>${t}</h1></div><span class="selo">${f.nome}</span></div>`;
  return `<section class="pag f${fase}" ${est}>${cab(`Semana ${s} de ${f.nome}`)}<div class="miolo">${dias.map(dia).join("")}</div>${rod("O leite materno pode ser oferecido sempre que a criança quiser.", 2 * n + 1)}</section>
  <section class="pag" ${est}>${cab(`Lista de compras da semana ${s}`)}<div class="miolo">
    <p style="font-size:9.6pt">Ao lado de cada alimento, em quantos preparos ele aparece nesta semana. Ajuste a compra à sua família.</p>
    <div class="lista">${lista.map(([g, itens]) => `<div class="grupo"><h3>${g}</h3>${itens.map(([nome, q]) => `<div class="item"><span>${nome} <small>(${q})</small></span></div>`).join("")}</div>`).join("")}</div>
    <div class="notas"><h3>Anotações</h3>${"<div></div>".repeat(30)}</div>
  </div>${rod(`Da Panela pro Pratinho  ·  Cardápios  ·  ${f.nome}`, 2 * n + 2)}</section>`;
}

const fontes = `<section class="pag texto"><div class="miolo"><h1>Fontes</h1>
  <ul>
    <li>Ministério da Saúde. <b>Guia Alimentar para Crianças Brasileiras Menores de 2 Anos, versão resumida</b>, 2021, p. 51 a 54 (refeições e quantidades por idade) e p. 65 e 66 (sobras e restos).</li>
    <li>Sociedade Brasileira de Pediatria. <b>Alimentação Complementar para o Lactente Saudável</b>, gestão 2022-2024.</li>
    <li>Sociedade Brasileira de Pediatria. <b>Manual de Alimentação</b>, 2024.</li>
    <li>NHS (serviço de saúde do Reino Unido). <b>Food allergies in babies and young children</b>, para a oferta de um alimento alergênico de cada vez.</li>
  </ul>
</div>${rod("Da Panela pro Pratinho  ·  Cardápios", TOTAL)}</section>`;

const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Cardápios e listas de compras · Da Panela pro Pratinho</title>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Nunito:wght@400;600;700;800&display=swap" rel="stylesheet">
<style>${readFileSync(join(PASTA, "guia-moderno.css"), "utf8")}
${readFileSync(join(PASTA, "cardapio-moderno.css"), "utf8")}</style></head><body>
${capa}${comoUsar}${semanas.map((s, i) => paginaSemana(s, i + 1)).join("\n")}${fontes}</body></html>`;

const tmp = join(PASTA, "_cardapios.html");
writeFileSync(tmp, html);
execFileSync(CHROME, ["--headless", "--disable-gpu", "--virtual-time-budget=20000", "--no-pdf-header-footer", "--print-to-pdf=" + saida, pathToFileURL(tmp).href], { stdio: "ignore" });
if (!manter && existsSync(tmp)) rmSync(tmp);
const usados = new Set(semanas.flatMap(s => s.dias.flatMap(d => d.itens.map(i => i[1].id))));
console.log(`${semanas.length} semanas -> ${saida}`);
console.log(`receitas usadas: ${usados.size} de ${todas.length}; fora do cardápio: ${todas.filter(r => !usados.has(r.id)).map(r => numero(r.id)).join(", ") || "nenhuma"}`);
if (naoAchou.size) console.log("sem categoria:", [...naoAchou].join(" | "));
