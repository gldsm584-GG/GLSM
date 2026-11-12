import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FPS, cor, texto, titulo } from "./tema";

// 0 → 1 entre os segundos `ini` e `ini + dur`, com curva suave
export const entra = (t: number, ini: number, dur = 0.45) =>
  interpolate(t, [ini, ini + dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });

// Pulo de mola começando no segundo `ini`
export const pula = (frame: number, ini: number, fps = FPS) =>
  spring({ frame: frame - ini * fps, fps, config: { damping: 14, stiffness: 140, mass: 0.7 } });

export const src = (caminho: string) => staticFile(caminho);

// Área de conteúdo: de 260 a 1080 px de altura (fora do topo e da parte de baixo, que o Reels cobre)
export const PALCO = { top: 250, altura: 840 };

export const Fundo: React.FC = () => (
  <AbsoluteFill style={{ background: cor.creme }}>
    <div
      style={{
        position: "absolute", left: 0, right: 0, top: 0, height: 26,
        backgroundColor: "#fff",
        backgroundImage: "linear-gradient(90deg, rgba(190,62,42,.62) 50%, transparent 50%), linear-gradient(rgba(190,62,42,.62) 50%, transparent 50%)",
        backgroundSize: "26px 26px",
      }}
    />
    <div style={{ position: "absolute", top: 110, left: 0, right: 0, textAlign: "center", fontFamily: titulo, fontSize: 46, color: cor.terra }}>
      Da Panela pro Pratinho
    </div>
    <div
      style={{
        position: "absolute", left: 0, right: 0, bottom: 0, height: 26,
        backgroundColor: "#fff",
        backgroundImage: "linear-gradient(90deg, rgba(190,62,42,.62) 50%, transparent 50%), linear-gradient(rgba(190,62,42,.62) 50%, transparent 50%)",
        backgroundSize: "26px 26px",
      }}
    />
  </AbsoluteFill>
);

// Cena: aparece e some com fade (as cenas se sobrepõem 0,25 s, por isso cada uma recebe a duração já com a sobra)
export const Cena: React.FC<{ dur: number; children: React.ReactNode }> = ({ dur, children }) => {
  const t = useCurrentFrame() / FPS;
  const op = Math.min(entra(t, 0, 0.25), 1 - entra(t, dur - 0.25, 0.25));
  return <AbsoluteFill style={{ opacity: op }}>{children}</AbsoluteFill>;
};

export const Pilula: React.FC<{ fundo: string; children: React.ReactNode; tam?: number; style?: React.CSSProperties }> = ({ fundo, children, tam = 34, style }) => (
  <div style={{ display: "inline-block", padding: `${tam * 0.28}px ${tam * 0.7}px`, borderRadius: 999, background: fundo, color: cor.tinta, fontFamily: texto, fontWeight: 800, fontSize: tam, lineHeight: 1.1, ...style }}>
    {children}
  </div>
);

export const Titulo: React.FC<{ children: React.ReactNode; tam?: number; style?: React.CSSProperties }> = ({ children, tam = 76, style }) => (
  <div style={{ fontFamily: titulo, fontSize: tam, lineHeight: 1.08, color: cor.tinta, textAlign: "center", letterSpacing: "-0.01em", ...style }}>{children}</div>
);

// Foto com zoom lento (efeito Ken Burns)
export const FotoZoom: React.FC<{ arq: string; dur: number; de?: number; ate?: number; origem?: string; style?: React.CSSProperties; raio?: number }> = ({ arq, dur, de = 1, ate = 1.1, origem = "50% 50%", style, raio = 28 }) => {
  const t = useCurrentFrame() / FPS;
  const s = interpolate(t, [0, dur], [de, ate], { extrapolateRight: "clamp" });
  return (
    <div style={{ overflow: "hidden", borderRadius: raio, boxShadow: "0 18px 40px rgba(92,62,36,.22)", ...style }}>
      <Img src={src(arq)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${s})`, transformOrigin: origem }} />
    </div>
  );
};

// Página do kit em cartão branco com sombra
export const Pagina: React.FC<{ arq: string; largura: number; style?: React.CSSProperties }> = ({ arq, largura, style }) => (
  <Img src={src(arq)} style={{ width: largura, borderRadius: 10, background: "#fff", boxShadow: "0 22px 50px rgba(92,62,36,.28)", ...style }} />
);

// Final igual nos 3 vídeos: o tablet com a capa, o nome do kit e o botão
export const Fim: React.FC<{ dur: number; linha: string }> = ({ dur, linha }) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const p = pula(f, 0.05);
  const pulso = 1 + 0.04 * Math.sin(Math.max(0, t - 0.6) * 7);
  return (
    <AbsoluteFill style={{ alignItems: "center" }}>
      <Img src={src("tablet.png")} style={{ position: "absolute", top: 240, height: 630, transform: `scale(${0.85 + 0.15 * p}) rotate(${-3 + 3 * p}deg)`, opacity: p, filter: "drop-shadow(0 24px 40px rgba(92,62,36,.25))" }} />
      <div style={{ position: "absolute", top: 905, width: 980, opacity: entra(t, 0.25) }}>
        <Titulo tam={58} style={{ color: cor.terra }}>{linha}</Titulo>
      </div>
      <div style={{ position: "absolute", top: 1010, opacity: entra(t, 0.45), transform: `scale(${pulso})` }}>
        <div style={{ padding: "26px 64px", borderRadius: 26, background: cor.terra, color: "#fff", fontFamily: texto, fontWeight: 800, fontSize: 48, boxShadow: `0 10px 0 ${cor.terraEsc}` }}>
          Toque em Saiba mais
        </div>
      </div>
    </AbsoluteFill>
  );
};
