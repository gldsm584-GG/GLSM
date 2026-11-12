// Confere todas as receitas contra as regras da seção 5 da estrutura.md.
// Uso (nesta pasta): node validar.mjs [--final]
// --final também exige as 300 receitas, as metas por tipo e nenhuma pendência.
import { FASES, TIPOS, carregar, norm, numero } from "./comum.mjs";

const final = process.argv.includes("--final");
const receitas = carregar();
const erros = [];
const avisos = [];
const erro = (r, m) => erros.push(`${numero(r.id)} ${r.titulo}: ${m}`);

const tem = (texto, termo) => new RegExp(`(^|[^a-z])${termo}([^a-z]|$)`).test(texto);

// Nada disso entra em ingrediente, passo ou título (MS p. 27, 28, 39, 40; SBP p. 7 e 8).
const PROIBIDOS = ["acucar", "mel", "melado", "rapadura", "adocante", "xarope", "suco", "refrigerante",
  "achocolatado", "bisnaguinha", "pao de forma", "caldo pronto", "caldo em cubo", "cubo de caldo",
  "tempero pronto", "sache", "sazon", "margarina", "salsicha", "presunto", "mortadela", "nugget",
  "leite condensado", "creme de leite", "requeijao", "biscoito recheado", "gelatina", "pipoca"];

// Alimentos pequenos ou duros só entram no preparo seguro (MS p. 28 e 29).
const CUIDADO = [
  { termo: "(uva|uvas|acerola|acerolas|tomate-cereja)", exige: /cort|sem semente|retire as sementes/, msg: "fruta pequena precisa estar sem sementes e cortada" },
  { termo: "(castanha|castanhas|amendoim|amendoa|amendoas|nozes|avela)", exige: /tritur|bem picad/, msg: "castanha e amendoim só triturados ou bem picados" },
];

const ALERGENICOS = { "ovo|ovos": "ovo", "peixe|peixes|tilapia|sardinha|merluza|cacao|salmao|atum": "peixe",
  "leite|queijo|iogurte|manteiga": "leite", "trigo|macarrao|pao|aveia|cevada|centeio|farinha de trigo": "glúten",
  "amendoim": "amendoim", "castanha|castanhas|amendoa|nozes|avela": "castanhas", "soja|tofu": "soja",
  "camarao|camaroes|marisco|lula": "frutos do mar" };

// O prato do Guia: 1 de cada grupo (MS p. 51 a 54).
const GRUPOS = {
  "cereal ou raiz": "arroz|macarrao|massa|milho|cuscuz|fuba|polenta|aveia|batata-doce|batata|mandioca|aipim|macaxeira|mandioquinha|inhame|cara",
  "feijão": "feijao|feijao-preto|feijao-carioca|lentilha|grao-de-bico|ervilha|fava",
  "legume ou verdura": "abobora|abobrinha|cenoura|chuchu|beterraba|couve|couve-flor|brocolis|espinafre|vagem|quiabo|berinjela|tomate|repolho|acelga|agriao|pimentao|maxixe|jilo",
  "carne ou ovo": "frango|carne|peixe|ovo|porco|figado|file|tilapia|sardinha|merluza",
};

const GRAMAS = /\b\d+([.,]\d+)?\s*(g|kg|ml|l)\b|\bgramas?\b|\bmililitros?\b/;

// "1 colher (sopa)", "1/2 colher (sopa)", "1 e 1/2 colher (sopa)", "2 colheres (sopa)"
function colheres(ing) {
  const t = norm(ing);
  if (!/colher(es)? \(sopa\)/.test(t)) return 0;
  const m = t.match(/^(?:(\d+) e )?(\d+)(?:\/(\d+))?/);
  if (!m) return 0;
  const parte = m[3] ? +m[2] / +m[3] : +m[2];
  return (m[1] ? +m[1] : 0) + parte;
}

const vistos = new Map();
const assinaturas = new Map();

for (const r of receitas) {
  const fase = FASES[r.fase];
  if (r.id < fase.ids[0] || r.id > fase.ids[1]) erro(r, `número fora da faixa da fase ${r.fase} (${fase.ids.join(" a ")})`);
  if (vistos.has(r.id)) erro(r, "número repetido");
  vistos.set(r.id, r);
  if (!TIPOS[r.tipo]) erro(r, `tipo desconhecido: ${r.tipo}`);
  if (r.tipo === "cafe" && r.fase !== 4) erro(r, "café da manhã só na fase de 1 a 2 anos");
  for (const c of ["titulo", "tempo", "rende", "dica", "foto"]) if (!r[c]) erro(r, `falta o campo ${c}`);
  if (!Array.isArray(r.alergenicos)) erro(r, "falta a lista de alergênicos");

  if (r.titulo.length > 70) erro(r, "título com mais de 70 caracteres");
  if (r.ingredientes.length > 6) erro(r, "mais de 6 ingredientes");
  if (r.passos.length > 5) erro(r, "mais de 5 passos");
  if (r.passos.some(p => p.length > 110)) erro(r, "passo com mais de 110 caracteres");

  const ings = norm(r.ingredientes.join(" | "));
  const passos = norm(r.passos.join(" | "));
  const corpo = `${norm(r.titulo)} | ${ings} | ${passos}`;

  for (const p of PROIBIDOS) if (tem(corpo, p)) erro(r, `tem "${p}"`);
  if (GRAMAS.test(`${ings} ${passos}`.replace(/\d+\s*°c/g, ""))) erro(r, "medida em grama ou ml: usar medida caseira");
  for (const c of CUIDADO) if (tem(corpo, c.termo) && !c.exige.test(passos)) erro(r, c.msg);

  // Sal: nenhum até 12 meses (Manual SBP 2024, p. 26 e 35).
  if (r.fase <= 3 && tem(corpo.replace(/sem sal/g, ""), "sal")) erro(r, "até 12 meses não pode ter sal");

  // Textura aos 6 meses: amassado, nunca batido ou peneirado (MS p. 51).
  if (r.fase === 1) {
    for (const passo of r.passos) {
      const n = norm(passo);
      if (/liquidific|peneir|processador|mixer|triture/.test(n) && !n.startsWith("nao ")) erro(r, "aos 6 meses não pode bater nem peneirar");
    }
    if (r.tipo !== "mao" && !/amass|rasp/.test(passos)) erro(r, "aos 6 meses a comida precisa estar amassada ou raspada");
  }

  // Ponto de cozimento (MS p. 51 e seção de preparo do ovo e do peixe).
  if (tem(ings, "(frango|carne|porco|figado)") && !/rosad/.test(passos)) erro(r, "falta dizer para cozinhar até não ficar rosado");
  if (tem(ings, "(ovo|ovos)") && !/gema|sem partes liquidas/.test(passos)) erro(r, "falta dizer o ponto do ovo: gema firme ou sem partes líquidas");
  if (tem(ings, "(peixe|tilapia|sardinha|merluza)") && !/espinha/.test(passos)) erro(r, "falta retirar as espinhas");

  // Alergênicos declarados têm de bater com os ingredientes.
  for (const [termos, nome] of Object.entries(ALERGENICOS)) {
    if (tem(ings, `(${termos})`) && !r.alergenicos.includes(nome)) erro(r, `tem alergênico não declarado: ${nome}`);
  }

  // Para pegar com a mão: formato de dedo, nunca rodela, macio a ponto de amassar
  // (Sorocaba p. 5 e 7; NHS, Preparing food safely; AAP/HealthyChildren, 2024).
  if (r.tipo === "mao") {
    if (!/dedo|comprimento|talo/.test(passos)) erro(r, "falta dizer o formato: como um dedo, no comprimento ou com talo");
    if (!/entre os dedos|madur/.test(`${ings} ${passos}`)) erro(r, "falta o teste de maciez: amassar entre os dedos, ou fruta bem madura");
    if (!/sentado/.test(passos)) erro(r, "falta oferecer com o bebê sentado");
    for (const passo of r.passos) {
      const n = norm(passo);
      if (/rodela|moeda|bolinha|cubinho/.test(n) && !/nunca|nao /.test(n)) erro(r, "formato de risco: rodela, moeda, bolinha ou cubinho");
    }
  }

  if (r.tipo === "almoco") {
    for (const [grupo, termos] of Object.entries(GRUPOS)) {
      if (!tem(ings, `(${termos})`)) erro(r, `falta o grupo ${grupo} no prato`);
    }
    if (r.rende === "1 porção") {
      const total = r.ingredientes.reduce((s, i) => s + colheres(i), 0);
      const [min, max] = fase.colheres;
      if (total < min || total > max) erro(r, `soma ${total} colheres (sopa); a fase pede de ${min} a ${max}`);
    }
  }

  if (r.pendente) (final ? erros : avisos).push(`${numero(r.id)} ${r.titulo}: pendente: ${r.pendente}`);

  const nomeNorm = norm(r.titulo);
  if (assinaturas.has(nomeNorm)) erro(r, `mesmo título da receita ${numero(assinaturas.get(nomeNorm))}`);
  assinaturas.set(nomeNorm, r.id);
}

if (final) {
  if (receitas.length !== 300) erros.push(`são ${receitas.length} receitas; precisam ser 300`);
  for (const [n, f] of Object.entries(FASES)) {
    for (const [tipo, meta] of Object.entries(f.meta)) {
      const achou = receitas.filter(r => r.fase === +n && r.tipo === tipo).length;
      if (achou !== meta) erros.push(`fase ${n}, ${tipo}: ${achou} de ${meta}`);
    }
  }
}

console.log(`${receitas.length} receitas lidas`);
avisos.forEach(a => console.log("aviso:", a));
erros.forEach(e => console.log("ERRO:", e));
console.log(erros.length ? `${erros.length} erro(s).` : "Nenhum erro.");
process.exit(erros.length ? 1 : 0);
