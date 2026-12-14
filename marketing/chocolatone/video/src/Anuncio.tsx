import React from "react";
import {
  AbsoluteFill, Audio, Easing, OffthreadVideo, Sequence, interpolate, random, spring, staticFile, useCurrentFrame,
} from "remotion";
import { FPS, TOTAL, ATRASO, cor, texto, titulo } from "./tema";
import { Legenda, quando } from "./Legenda";

const f = (s: number) => Math.round(s * FPS);

// Cortes amarrados na narração (segundos já com o atraso)
const tUm = quando("um");
const tOlha = quando("olha");
const tAbre = quando("e", tOlha);
const tAinda = quando("ainda");
const tTemos = quando("temos");
const tPequeno = quando("pequeno");
const tMedio = quando("médio");
const tGrande = quando("grande");
const tFaca = quando("faça");
const tChoco = quando("chocolatone");
const tNovidade = quando("novidade");

type Cena = { de: number; ate: number; video: string; inicio: number; zoom: [number, number]; origem?: string };
const cenas: Cena[] = [
  { de: 0, ate: tUm, video: "inteiro-2.mp4", inicio: 6.3, zoom: [1.12, 1.0] },
  { de: tUm, ate: tOlha, video: "recheio.mp4", inicio: 6.0, zoom: [1.0, 1.1] },
  { de: tOlha, ate: tAbre, video: "inteiro-1.mp4", inicio: 12.0, zoom: [1.05, 1.28], origem: "50% 42%" },
  { de: tAbre, ate: tAinda, video: "abrindo.mp4", inicio: 4.6, zoom: [1.0, 1.08] },
  { de: tAinda, ate: tTemos, video: "inteiro-2.mp4", inicio: 0.2, zoom: [1.18, 1.0], origem: "50% 40%" },
];

const Clipe: React.FC<{ c: Cena }> = ({ c }) => {
  const frame = useCurrentFrame();
  const dur = f(c.ate - c.de);
  const z = interpolate(frame, [0, dur], c.zoom, { extrapolateRight: "clamp", easing: Easing.inOut(Easing.quad) });
  const soco = interpolate(frame, [0, 5], [1.06, 1], { extrapolateRight: "clamp", easing: Easing.out(Easing.quad) });
  const flash = interpolate(frame, [0, 4], [0.55, 0], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ backgroundColor: cor.chocoEsc }}>
      <AbsoluteFill style={{ transform: `scale(${z * soco})`, transformOrigin: c.origem ?? "50% 50%" }}>
        <OffthreadVideo src={staticFile(c.video)} startFrom={f(c.inicio)} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.35) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 55%, rgba(0,0,0,.45) 100%)" }} />
      <AbsoluteFill style={{ backgroundColor: "#fff", opacity: flash }} />
    </AbsoluteFill>
  );
};

// Neve leve caindo o vídeo todo
const Neve: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {new Array(45).fill(0).map((_, i) => {
        const x = random("x" + i) * 1080;
        const vel = 1.2 + random("v" + i) * 2.2;
        const tam = 5 + random("t" + i) * 9;
        const y = ((random("y" + i) * 2000 + frame * vel) % 2000) - 40;
        const balanço = Math.sin(frame / 22 + i) * 18;
        return (
          <div key={i} style={{
            position: "absolute", left: x + balanço, top: y, width: tam, height: tam, borderRadius: "50%",
            background: "rgba(255,255,255,.85)", filter: "blur(1px)", opacity: 0.35 + random("o" + i) * 0.45,
          }} />
        );
      })}
    </AbsoluteFill>
  );
};

// Nome do produto aparecendo quando ela fala "Chocolatone"
const Marca: React.FC = () => {
  const frame = useCurrentFrame();
  const tag = spring({ frame: frame - f(tNovidade), fps: FPS, config: { damping: 12 } });
  const nome = spring({ frame: frame - f(tChoco - 0.05), fps: FPS, config: { damping: 9, stiffness: 160 } });
  const sai = interpolate(frame, [f(tUm) - 6, f(tUm)], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ alignItems: "center", top: 170, opacity: sai }}>
      <div style={{
        transform: `scale(${tag})`, background: cor.vermelho, color: "#fff", fontFamily: texto, fontWeight: 900,
        fontSize: 40, letterSpacing: 4, padding: "12px 34px", borderRadius: 999, boxShadow: "0 8px 24px rgba(0,0,0,.35)",
      }}>
        🎄 NOVIDADE DE NATAL
      </div>
      <div style={{
        marginTop: 26, transform: `scale(${nome}) rotate(${(1 - nome) * -8}deg)`, fontFamily: titulo, fontWeight: 900,
        fontSize: 150, color: cor.creme, letterSpacing: -2, lineHeight: 1,
        textShadow: "0 4px 0 #5a2c16, 0 10px 0 #3b1d10, 0 18px 40px rgba(0,0,0,.6)",
      }}>
        Chocolatone
      </div>
    </AbsoluteFill>
  );
};

const IconeWhats: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="#fff">
    <path d="M16.04 3C8.86 3 3.03 8.82 3.03 16c0 2.29.6 4.53 1.74 6.5L3 29l6.68-1.75A12.98 12.98 0 0 0 16.04 29C23.2 29 29 23.18 29 16S23.2 3 16.04 3Zm0 23.62c-1.98 0-3.92-.53-5.61-1.53l-.4-.24-3.97 1.04 1.06-3.87-.26-.4A10.6 10.6 0 0 1 5.4 16c0-5.86 4.77-10.62 10.64-10.62 5.86 0 10.6 4.76 10.6 10.62 0 5.86-4.74 10.62-10.6 10.62Zm5.83-7.95c-.32-.16-1.89-.93-2.18-1.04-.29-.1-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.65 0 1.57 1.14 3.08 1.3 3.29.16.21 2.24 3.42 5.43 4.8.76.33 1.35.52 1.81.67.76.24 1.46.21 2 .13.61-.09 1.89-.77 2.16-1.52.26-.74.26-1.38.18-1.52-.08-.13-.29-.21-.61-.37Z" />
  </svg>
);

const linhas = [
  { nome: "Pequeno", preco: "18", t: tPequeno, escala: 0.7 },
  { nome: "Médio", preco: "30", t: tMedio, escala: 0.85 },
  { nome: "Grande", preco: "54", t: tGrande, escala: 1 },
];

// Tabela de preços (a partir de "Temos três tamanhos") + botão do WhatsApp
const Precos: React.FC = () => {
  const t0 = f(tTemos);
  const frame = useCurrentFrame() + t0; // dentro da Sequence o frame começa do zero
  const card = spring({ frame: frame - t0, fps: FPS, config: { damping: 14 } });
  const whats = spring({ frame: frame - f(tFaca), fps: FPS, config: { damping: 10 } });
  const pulso = 1 + Math.max(0, Math.sin((frame - f(tFaca)) / 5)) * 0.035 * (frame > f(tFaca) + 10 ? 1 : 0);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transform: "scale(1.15)" }}>
        <OffthreadVideo src={staticFile("inteiro-1.mp4")} startFrom={f(2)} muted style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(10px) brightness(.55)" }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: "#fff", opacity: interpolate(frame - t0, [0, 4], [0.5, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }} />
      <AbsoluteFill style={{ alignItems: "center", top: 210 }}>
        <div style={{
          width: 900, padding: "44px 56px 50px", borderRadius: 44, background: cor.creme,
          border: `8px solid ${cor.dourado}`, boxShadow: "0 24px 60px rgba(0,0,0,.5)",
          transform: `translateY(${(1 - card) * 300}px) scale(${0.8 + 0.2 * card})`, opacity: card,
        }}>
          <div style={{ textAlign: "center", fontFamily: titulo, fontWeight: 900, fontSize: 92, color: cor.choco, lineHeight: 1 }}>
            Chocolatone
          </div>
          <div style={{ textAlign: "center", fontFamily: texto, fontWeight: 800, fontSize: 38, color: cor.vermelho, letterSpacing: 3, marginTop: 12 }}>
            ESCOLHA O SEU TAMANHO
          </div>
          <div style={{ marginTop: 34 }}>
            {linhas.map((l, i) => {
              const s = spring({ frame: frame - f(l.t - 0.1), fps: FPS, config: { damping: 12 } });
              return (
                <div key={i} style={{
                  display: "flex", alignItems: "center", padding: "22px 10px",
                  borderTop: i ? "3px dashed rgba(59,29,16,.2)" : "none",
                  opacity: s, transform: `translateX(${(1 - s) * -120}px)`,
                }}>
                  <div style={{ width: 110, display: "flex", justifyContent: "center" }}>
                    <div style={{
                      width: 80 * l.escala, height: 92 * l.escala, borderRadius: "14px 14px 10px 10px",
                      background: `linear-gradient(180deg, ${cor.choco} 0 34%, ${cor.vermelho} 34% 100%)`,
                      boxShadow: "inset 0 -6px 0 rgba(0,0,0,.18)",
                    }} />
                  </div>
                  <div style={{ flex: 1, fontFamily: texto, fontWeight: 900, fontSize: 64, color: cor.choco, marginLeft: 18 }}>{l.nome}</div>
                  <div style={{ fontFamily: texto, fontWeight: 900, color: cor.vermelho, display: "flex", alignItems: "baseline" }}>
                    <span style={{ fontSize: 40, marginRight: 8 }}>R$</span>
                    <span style={{ fontSize: 96, lineHeight: 1 }}>{l.preco}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div style={{
          marginTop: 40, display: "flex", alignItems: "center", gap: 22, background: cor.whats, color: "#fff",
          padding: "24px 46px", borderRadius: 999, boxShadow: "0 14px 40px rgba(0,0,0,.45)",
          transform: `scale(${whats * pulso})`, opacity: whats,
        }}>
          <IconeWhats size={74} />
          <div style={{ fontFamily: texto, lineHeight: 1.05 }}>
            <div style={{ fontWeight: 800, fontSize: 34 }}>Faça seu pedido</div>
            <div style={{ fontWeight: 900, fontSize: 58 }}>(61) 99949-4406</div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Anuncio: React.FC = () => {
  const frame = useCurrentFrame();
  const fimVoz = TOTAL - 0.6;
  const volMusica = (fr: number) =>
    interpolate(fr / FPS, [0, 0.4, fimVoz - 0.3, fimVoz + 0.2, TOTAL - 0.4, TOTAL], [0.3, 0.17, 0.17, 0.45, 0.45, 0], {
      extrapolateLeft: "clamp", extrapolateRight: "clamp",
    });
  return (
    <AbsoluteFill style={{ backgroundColor: cor.chocoEsc }}>
      {cenas.map((c, i) => (
        <Sequence key={i} from={f(c.de)} durationInFrames={f(c.ate) - f(c.de)}>
          <Clipe c={c} />
        </Sequence>
      ))}
      <Sequence from={f(tTemos)}>
        <Precos />
      </Sequence>
      <Neve />
      <Marca />
      <Legenda top={frame >= f(tTemos) ? 1330 : 1270} />
      <Audio src={staticFile("musica.mp3")} volume={volMusica} />
      <Sequence from={f(ATRASO)}>
        <Audio src={staticFile("narracao.mp3")} />
      </Sequence>
    </AbsoluteFill>
  );
};
