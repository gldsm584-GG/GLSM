import React from "react";
import { AbsoluteFill, spring, useCurrentFrame } from "remotion";
import { FPS, cor, texto, ATRASO } from "./tema";
import narr from "./narracao.json";

type Palavra = { word: string; start: number; end: number };
const palavras: Palavra[] = narr.palavras.map((p) => ({ ...p, start: p.start + ATRASO, end: p.end + ATRASO }));

// Blocos curtos: até 3 palavras ou até a pontuação
const blocos: Palavra[][] = [];
for (const p of palavras) {
  const atual = blocos[blocos.length - 1];
  const anterior = atual?.[atual.length - 1];
  const quebra = !atual || atual.length >= 3 || (anterior && /[.?!:,]$/.test(anterior.word));
  if (quebra) blocos.push([p]);
  else atual.push(p);
}

// Legenda palavra por palavra, acima da faixa que o Reels cobre. A palavra falada fica dourada.
export const Legenda: React.FC<{ top?: number }> = ({ top = 1270 }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const i = blocos.findIndex((b, k) => t >= b[0].start - 0.08 && t < (blocos[k + 1]?.[0].start ?? b[b.length - 1].end + 0.6) - 0.08);
  if (i < 0) return null;
  const bloco = blocos[i];
  const entrada = spring({ frame: frame - Math.round((bloco[0].start - 0.08) * FPS), fps: FPS, config: { damping: 14, stiffness: 220 } });
  return (
    <AbsoluteFill style={{ alignItems: "center", top, height: 200, justifyContent: "center" }}>
      <div
        style={{
          maxWidth: 940, textAlign: "center", fontFamily: texto, fontWeight: 900, fontSize: 76, lineHeight: 1.12,
          color: "#fff", textTransform: "uppercase", letterSpacing: 1,
          WebkitTextStroke: "3px rgba(36,17,10,.9)", paintOrder: "stroke fill",
          textShadow: "0 6px 18px rgba(0,0,0,.55)",
          transform: `scale(${0.85 + 0.15 * entrada})`,
        }}
      >
        {bloco.map((p, k) => {
          const falando = t >= p.start - 0.05 && t < p.end + 0.05;
          return (
            <span key={k} style={{ color: falando ? cor.dourado : "#fff" }}>
              {p.word.replace(/\.\.\.$/, "…")}{" "}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

export const quando = (palavra: string, depois = 0) => {
  const p = palavras.find((x) => x.start >= depois && x.word.toLowerCase().replace(/[^\p{L}\p{N}$]/gu, "") === palavra.toLowerCase());
  if (!p) throw new Error("Palavra não achada: " + palavra);
  return p.start;
};
