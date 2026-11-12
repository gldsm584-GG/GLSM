// Tempos da narração: cada vídeo lê o JSON de palavras (formato do Whisper) e as cenas começam em trechos do roteiro.
export type Palavra = { start: number; end: number; word: string };
export type Narracao = { duracao: number; segments: { words: Palavra[] }[] };

export const palavrasDe = (n: Narracao): Palavra[] => n.segments.flatMap((s) => s.words);

const norm = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}-]/gu, "");

// Início (em segundos) do primeiro trecho igual a `frase` que começa depois de `depois`
export function quando(p: Palavra[], frase: string, depois = 0): number {
  const alvo = frase.split(/\s+/).map(norm);
  for (let i = 0; i < p.length; i++) {
    if (p[i].start < depois) continue;
    if (alvo.every((a, k) => p[i + k] && norm(p[i + k].word) === a)) return p[i].start;
  }
  throw new Error("Trecho não achado na narração: " + frase);
}
