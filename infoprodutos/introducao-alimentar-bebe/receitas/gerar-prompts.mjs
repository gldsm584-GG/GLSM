// Escreve em prompts-fotos.md o pedido de foto de cada receita para o GPT.
// Uso (nesta pasta): node gerar-prompts.mjs
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { PASTA, carregar, numero } from "./comum.mjs";

// A variação sai do número da receita: a mesma receita sempre dá a mesma foto pedida.
// Cor, fundo e ângulo giram em listas de tamanho primo (13, 11, 7): receitas vizinhas nunca repetem
// e ids como 1, 31, 41, 51 caem em combinações diferentes. Sem branco puro, para o arroz aparecer.
const CORES = ["azul-bebê", "rosa-antigo", "verde-sálvia", "amarelo-mostarda", "lilás", "terracota", "verde-água", "azul-marinho", "coral", "creme", "pêssego", "laranja-queimado", "vinho"];
const FUNDOS = [
  "uma mesa de madeira escura",
  "uma toalha xadrez verde e branca",
  "uma mesa de madeira pintada de branco",
  "a bandeja branca de um cadeirão de bebê",
  "uma mesa pintada de azul-acinzentado",
  "um tampo de mármore claro com veios",
  "um tecido de linho listrado",
  "uma tábua de madeira sobre uma mesa clara",
  "uma mesa de madeira clara",
  "uma toalha xadrez vermelha e branca",
  "um tampo retrô de fórmica verde-clara",
];
const ANGULOS = [
  "Foto tirada bem de cima, reta, com o prato no centro.",
  "Foto em ângulo de 45 graus, como quem está sentado à mesa.",
  "Foto em ângulo baixo, quase na altura do prato, com o fundo bem desfocado.",
  "Foto de cima, com o prato deslocado para a esquerda e espaço livre à direita.",
  "Foto de cima, com o prato deslocado para a direita e espaço livre à esquerda.",
  "Foto em ângulo de 30 graus, de perto, com o prato ocupando quase toda a largura e a textura da comida bem visível.",
  "Foto em ângulo de 45 graus, com o prato em primeiro plano e uma cozinha desfocada ao fundo.",
];
const LUZES = [
  "luz suave da manhã vinda da janela",
  "luz quente de fim de tarde, com sombras longas",
  "luz clara de dia nublado, sem sombras duras",
];
const MATERIAIS = ["de cerâmica fosca", "de cerâmica esmaltada brilhante", "de silicone com ventosa", "de cerâmica artesanal com borda irregular", "de esmalte com borda escura", "de bambu natural, sem pintura"];
const PRATOS = ["Um pratinho infantil redondo", "Um pratinho infantil com quatro divisórias", "Um pratinho infantil oval", "Uma tigela infantil larga e rasa"];
const POTES = ["Uma tigelinha infantil", "Uma cumbuca baixa infantil", "Um potinho infantil fundo"];
const ARRANJOS = [
  "quatro porções separadas, formando um X",
  "quatro porções separadas, em fileira de um lado a outro",
  "uma porção maior no centro e as outras três em volta, todas separadas",
  "quatro porções separadas, bem distribuídas, ocupando o prato todo",
  "quatro porções separadas, em colheradas soltas e irregulares",
  "quatro porções separadas, em faixas paralelas",
];
const FILEIRAS = ["lado a lado", "em leque", "na diagonal do prato", "em duas fileirinhas", "lado a lado, um pouco tortas, como se fossem servidas em casa"];
const COLHERES = ["de bambu claro", "de silicone da mesma cor do prato", "de silicone de cor contrastante", "de inox com cabo curto e grosso"];
const LUGARES = [
  "à esquerda do prato, levemente inclinada",
  "à direita do prato, reta",
  "apoiada na borda do prato, com o cabo para fora à direita",
  "à direita do prato, na diagonal, com o cabo apontando para o canto de baixo",
  "apoiada na borda do prato, com o cabo para fora à esquerda",
  "sobre o prato, com um pouco de comida na ponta",
  "acima do prato, deitada na horizontal",
];
const OBJETOS = [
  "",
  " Um ursinho de pelúcia liso ao fundo, desfocado.",
  " Um paninho de algodão dobrado em um canto.",
  " Um babador de silicone liso dobrado ao fundo, desfocado.",
  " Um copinho de transição com água ao lado do prato.",
  " Um raminho de salsinha fresca sobre a mesa, longe do prato.",
  " Um vasinho de ervas ao fundo, desfocado.",
];

// Embaralha o número da receita para o que não precisa girar em lista prima.
function mistura(id, sal) {
  let h = Math.imul(id + sal * 7919, 2654435761) >>> 0;
  h ^= h >>> 15;
  h = Math.imul(h, 2246822519) >>> 0;
  return (h ^ (h >>> 13)) >>> 0;
}
const gira = (lista, id, passo) => lista[(id * passo) % lista.length];
const sorteia = (lista, id, sal) => lista[mistura(id, sal) % lista.length];

export function prompt(r) {
  const material = sorteia(MATERIAIS, r.id, 1);
  const cor = material.includes("bambu") ? "" : ` ${gira(CORES, r.id, 5)}`;
  // Prato misturado e mingau vêm em tigela: em prato com divisórias a foto contradiz a receita.
  // Nas receitas de pegar com a mão, o prato com divisórias fazia o GPT preencher com alimentos que a receita não tem.
  const sorteada = r.tipo === "fruta" || r.foto.startsWith("Na tigelinha") ? sorteia(POTES, r.id, 2) : sorteia(PRATOS, r.id, 2);
  const peca = r.tipo === "mao" && sorteada.includes("divisórias") ? "Um pratinho infantil redondo" : sorteada;
  const dividido = peca.includes("divisórias");
  const fundo = gira(FUNDOS, r.id, 4);
  // Toalha xadrez sempre no estilo da foto 014, aprovada pelo Gustavo: de cima e com copinho.
  const xadrez = fundo.includes("xadrez");
  const angulo = xadrez ? ANGULOS[0] : gira(ANGULOS, r.id, 3);
  const luz = LUZES[mistura(r.id, 5) % LUZES.length];
  const colher = r.tipo === "mao" ? "" : ` Uma colher infantil ${sorteia(COLHERES, r.id, 6)}, ${sorteia(LUGARES, r.id, 3)}.`;
  const objeto = xadrez ? " Um copinho de transição com água ao lado do prato." : sorteia(OBJETOS, r.id, 7);
  const comida = r.foto
    .replace(/quatro (montinhos SEPARADOS|porções SEPARADAS), sem misturar, em porção pequena/, `${dividido ? "cada alimento em uma divisória" : sorteia(ARRANJOS, r.id, 8)}, sem misturar, em porção pequena`)
    .replace(/^Na tigelinha, /, "Dentro, ")
    .replace(/lado a lado\.$/, r.tipo === "mao" ? `${sorteia(FILEIRAS, r.id, 9)}.` : "lado a lado.")
    // "Pedacinhos macios" saía como cubos grandes: a textura de 7 a 8 meses é amassada de leve.
    .replace(/em pedacinhos macios/g, "em purê rústico com pedacinhos irregulares, sem cubos")
    // O GPT devolvia ovo em cubinhos, tomate em pedaços e frango em fios: na fase 1 a foto tem de parecer amassada.
    .replace("ovo cozido de gema firme bem amassado", "ovo cozido de gema firme esfarelado com o garfo em migalhas bem finas, sem nenhum cubo ou pedaço")
    .replace("tomate vermelho cozido amassado sem pele", "tomate vermelho cozido sem pele, amassado em purê rústico, sem cubos nem pedaços")
    .replace("frango desfiado bem miudinho, sem fios compridos", "frango cozido picado bem miudinho, em migalhas curtas, sem nenhum fio comprido");
  return `Crie uma foto realista de comida, formato horizontal (3:2), sem nenhum texto na imagem. ${angulo} ${peca} ${material}${cor} sobre ${fundo}, com ${luz}.${colher}${objeto} ${comida} Não corte o prato em cima nem embaixo. Sem bebê, sem mãos, sem marca, sem letras.`;
}

if (process.argv[1] && process.argv[1].endsWith("gerar-prompts.mjs")) {
  const receitas = carregar();
  const md = ["# Prompts das fotos", "", "Gerado por `gerar-prompts.mjs`. Salvar cada foto em `fotos/NNN.png`.", ""];
  for (const r of receitas) md.push(`## ${numero(r.id)} ${r.titulo}`, "", "```", prompt(r), "```", "");
  writeFileSync(join(PASTA, "prompts-fotos.md"), md.join("\n"));
  console.log(receitas.length, "prompts em prompts-fotos.md");
}
