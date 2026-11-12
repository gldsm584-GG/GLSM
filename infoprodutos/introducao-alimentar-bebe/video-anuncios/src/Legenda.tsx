import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FPS, cor, texto } from "./tema";
import type { Palavra } from "./tempo";

// Legenda palavra por palavra, em blocos curtos (até 4 palavras ou até a pontuação), na faixa de 1150 a 1290 px,
// acima da parte de baixo que o Reels cobre. A palavra falada fica terracota.
export const Legenda: React.FC<{ palavras: Palavra[] }> = ({ palavras }) => {
  const t = useCurrentFrame() / FPS;
  const blocos: Palavra[][] = [];
  for (const p of palavras) {
    const atual = blocos[blocos.length - 1];
    const anterior = atual?.[atual.length - 1];
    const quebra = !atual || atual.length >= 4 || (anterior && /[.?!:,]$/.test(anterior.word.trim()));
    if (quebra) blocos.push([p]);
    else atual.push(p);
  }
  const bloco = blocos.find((b, i) => t >= b[0].start - 0.08 && t < (blocos[i + 1]?.[0].start ?? b[b.length - 1].end + 0.5) - 0.08);
  if (!bloco) return null;
  return (
    <AbsoluteFill style={{ alignItems: "center", top: 1150, height: 170, justifyContent: "center" }}>
      <div
        style={{
          maxWidth: 960, padding: "16px 34px", borderRadius: 24, background: "rgba(255,255,255,.96)",
          boxShadow: "0 10px 30px rgba(92,62,36,.18)", textAlign: "center",
          fontFamily: texto, fontWeight: 800, fontSize: 56, lineHeight: 1.2, color: cor.tinta,
        }}
      >
        {bloco.map((p, i) => {
          const falando = t >= p.start - 0.05 && t < p.end;
          const ja = t >= p.start - 0.05;
          return (
            <span key={i} style={{ color: falando ? cor.terra : ja ? cor.tinta : "rgba(51,48,44,.35)" }}>
              {p.word}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
