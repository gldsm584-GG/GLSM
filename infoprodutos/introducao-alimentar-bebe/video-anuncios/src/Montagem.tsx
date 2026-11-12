import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, staticFile } from "remotion";
import { Legenda } from "./Legenda";
import { Cena, Fundo } from "./pecas";
import { FPS } from "./tema";
import type { Palavra } from "./tempo";

export type CenaDef = { de: number; el: (dur: number) => React.ReactNode };

// Junta fundo, cenas (cada uma até o começo da próxima, com 0,25 s de sobra para o fade), narração e legenda
export const Montagem: React.FC<{ audio: string; palavras: Palavra[]; total: number; cenas: CenaDef[]; legendaAte: number }> = ({ audio, palavras, total, cenas, legendaAte }) => (
  <AbsoluteFill>
    <Fundo />
    {cenas.map((c, i) => {
      const ate = i + 1 < cenas.length ? cenas[i + 1].de + 0.25 : total;
      const dur = ate - c.de;
      return (
        <Sequence key={i} from={Math.round(c.de * FPS)} durationInFrames={Math.round(dur * FPS)} premountFor={15}>
          <Cena dur={dur}>{c.el(dur)}</Cena>
        </Sequence>
      );
    })}
    <Legenda palavras={palavras.filter((p) => p.start < legendaAte)} />
    <Html5Audio src={staticFile(audio)} />
  </AbsoluteFill>
);
