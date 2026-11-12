import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, useCurrentFrame } from "remotion";
import { Montagem, type CenaDef } from "./Montagem";
import { entra, Fim, FotoZoom, Pagina, Pilula, pula, src, Titulo } from "./pecas";
import { FPS, cor, texto, titulo } from "./tema";
import { palavrasDe, quando, type Narracao } from "./tempo";
import nKit from "./narracao/kit.json";
import nPanela from "./narracao/panela.json";
import nSeg from "./narracao/seguranca.json";

const FASES = [
  { nome: "6 meses", cor: cor.f6, foto: "fotos/003.jpg", textura: "Bem amassado com garfo" },
  { nome: "7 a 8 meses", cor: cor.f7, foto: "fotos/058.jpg", textura: "Menos amassado" },
  { nome: "9 a 11 meses", cor: cor.f9, foto: "fotos/162.jpg", textura: "Picado" },
  { nome: "1 a 2 anos", cor: cor.f12, foto: "fotos/224.jpg", textura: "Em pedaços, como a família" },
];

const useT = () => useCurrentFrame() / FPS;
const suaveIO = Easing.inOut(Easing.cubic);
// Câmera: valor que vai de um ponto a outro entre dois tempos (relativos ao começo da cena)
const anda = (t: number, pontos: [number, number][]) =>
  interpolate(t, pontos.map((p) => p[0]), pontos.map((p) => p[1]), { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: suaveIO });

// ---------- cenas reaproveitadas ----------

// 4 fotos, uma por fase, entrando uma de cada vez
const Grade4: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      {FASES.map((fa, i) => {
        const p = pula(f, 0.05 + i * 0.35);
        const x = 45 + (i % 2) * 505, y = 280 + Math.floor(i / 2) * 420;
        return (
          <div key={i} style={{ position: "absolute", left: x, top: y, width: 485, transform: `scale(${0.7 + 0.3 * p})`, opacity: p }}>
            <FotoZoom arq={fa.foto} dur={4} style={{ width: 485, height: 340 }} raio={24} />
            <div style={{ position: "absolute", left: 16, top: 16 }}><Pilula fundo={fa.cor} tam={30}>{fa.nome}</Pilula></div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// Número que conta até `n`, com as fases embaixo e as páginas de receita passando
const Contador: React.FC<{ n: number; linha: string }> = ({ n, linha }) => {
  const t = useT();
  const v = Math.round(interpolate(t, [0.1, 1.2], [0, n], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }));
  const paginas = ["rec-003", "rec-049", "rec-058", "rec-120", "rec-162", "rec-182", "rec-224", "rec-260"];
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 250, width: "100%", textAlign: "center", fontFamily: titulo, fontSize: 230, lineHeight: 1, color: cor.terra }}>{v}</div>
      <Titulo tam={72} style={{ position: "absolute", top: 490, width: "100%" }}>{linha}</Titulo>
      <div style={{ position: "absolute", top: 600, width: "100%", display: "flex", justifyContent: "center", gap: 12 }}>
        {FASES.map((fa, i) => <div key={i} style={{ opacity: entra(t, 0.5 + i * 0.15), transform: `translateY(${(1 - entra(t, 0.5 + i * 0.15)) * 20}px)` }}><Pilula fundo={fa.cor} tam={30}>{fa.nome}</Pilula></div>)}
      </div>
      <div style={{ position: "absolute", top: 700, left: 0, display: "flex", gap: 22, transform: `translateX(${40 - t * 140}px)` }}>
        {paginas.map((p) => <Pagina key={p} arq={`paginas/${p}.webp`} largura={260} />)}
      </div>
    </AbsoluteFill>
  );
};

// Página de receita grande, com a câmera descendo da foto para os ingredientes e o preparo
const ReceitaPorDentro: React.FC<{ tFoto: number; tMedida: number; tPasso: number }> = ({ tFoto, tMedida, tPasso }) => {
  const t = useT();
  const y = anda(t, [[0, 0], [tMedida - 0.2, 0], [tMedida + 0.5, -470], [tPasso - 0.2, -470], [tPasso + 0.5, -470]]);
  const x = anda(t, [[0, 0], [tPasso - 0.2, 0], [tPasso + 0.5, -330]]);
  const s = anda(t, [[0, 1], [tMedida - 0.2, 1], [tMedida + 0.5, 1.35]]);
  const rot = [
    { de: tFoto, txt: "Foto do prato", cor: cor.f6 },
    { de: tMedida, txt: "Medida caseira", cor: cor.f9 },
    { de: tPasso, txt: "Passo a passo", cor: cor.f12 },
  ];
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 60, top: 250, width: 960, height: 860, overflow: "hidden", borderRadius: 18, boxShadow: "0 22px 50px rgba(92,62,36,.28)", background: "#fff" }}>
        <Img src={src("paginas/rec-003.webp")} style={{ width: 960, transform: `translate(${x}px, ${y}px) scale(${s})`, transformOrigin: "0 0" }} />
      </div>
      {rot.map((r, i) => {
        const a = entra(t, r.de, 0.35);
        const ativo = t >= r.de && (i === rot.length - 1 || t < rot[i + 1].de);
        return a > 0 ? (
          <div key={i} style={{ position: "absolute", right: 80, top: 280 + i * 80, opacity: ativo ? a : 0.55, transform: `translateX(${(1 - a) * 40}px)` }}>
            <Pilula fundo={r.cor} tam={34}>{r.txt}</Pilula>
          </div>
        ) : null;
      })}
    </AbsoluteFill>
  );
};

// Cardápio da semana e, depois, a lista de compras por cima
const CardapioELista: React.FC<{ tLista: number }> = ({ tLista }) => {
  const t = useT();
  const a = entra(t, 0.05, 0.5), b = entra(t, tLista, 0.55);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 70, top: 300, transform: `rotate(-4deg) translateY(${(1 - a) * 60}px)`, opacity: a }}>
        <Pagina arq="paginas/cardapio.jpg" largura={560} />
      </div>
      <div style={{ position: "absolute", left: 450, top: 330, transform: `rotate(4deg) translateX(${(1 - b) * 500}px)`, opacity: b }}>
        <Pagina arq="paginas/lista.jpg" largura={560} />
      </div>
      <div style={{ position: "absolute", left: 70, top: 262, opacity: entra(t, 0.3) }}><Pilula fundo={cor.terra} tam={36} style={{ color: "#fff" }}>16 semanas prontas</Pilula></div>
    </AbsoluteFill>
  );
};

// Capas dos 3 guias abrindo em leque
const Guias: React.FC<{ tempos: number[] }> = ({ tempos }) => {
  const f = useCurrentFrame();
  const capas = ["capa-inicio", "capa-seguranca", "capa-blw"];
  return (
    <AbsoluteFill>
      {capas.map((c, i) => {
        const p = pula(f, tempos[i]);
        const rot = (i - 1) * 9, x = 40 + i * 250, y = 330 + Math.abs(i - 1) * 40;
        return (
          <div key={c} style={{ position: "absolute", left: x, top: y, transform: `rotate(${rot * p}deg) scale(${0.6 + 0.4 * p})`, opacity: p, zIndex: i === 1 ? 2 : 1 }}>
            <Pagina arq={`paginas/${c}.jpg`} largura={430} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// Celular com uma receita rolando dentro
const Celular: React.FC<{ tAbre: number }> = ({ tAbre }) => {
  const t = useT();
  const a = entra(t, 0.05, 0.5);
  // a página ocupa a tela inteira do celular (corta as laterais) e aproxima devagar
  const s = anda(t, [[0.3, 1], [3, 1.12]]);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 300, top: 270, width: 480, height: 820, borderRadius: 60, background: "#1f1d1b", padding: 18, transform: `translateY(${(1 - a) * 80}px)`, opacity: a, boxShadow: "0 30px 60px rgba(0,0,0,.25)" }}>
        <div style={{ width: "100%", height: "100%", borderRadius: 44, overflow: "hidden", background: "#fff" }}>
          <Img src={src("paginas/rec-260.webp")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 0%", transform: `scale(${s})`, transformOrigin: "50% 20%" }} />
        </div>
      </div>
      <div style={{ position: "absolute", left: 60, top: 330, opacity: entra(t, 0.2) }}><Pilula fundo={cor.f9} tam={34}>Chega no e-mail</Pilula></div>
      <div style={{ position: "absolute", right: 50, top: 900, opacity: entra(t, tAbre) }}><Pilula fundo={cor.f6} tam={34}>Abre no celular</Pilula></div>
    </AbsoluteFill>
  );
};

// Uma foto por fase, grande, com a etiqueta da idade e a textura
const FaseFoto: React.FC<{ i: number; dur: number }> = ({ i, dur }) => {
  const t = useT();
  const fa = FASES[i];
  return (
    <AbsoluteFill>
      <FotoZoom arq={fa.foto} dur={dur} de={1.04} ate={1.16} style={{ position: "absolute", left: 50, top: 300, width: 980, height: 640 }} />
      <div style={{ position: "absolute", left: 80, top: 330, opacity: entra(t, 0.1) }}><Pilula fundo={fa.cor} tam={42}>{fa.nome}</Pilula></div>
      <Titulo tam={70} style={{ position: "absolute", top: 975, width: "100%", opacity: entra(t, 0.15) }}>{fa.textura}</Titulo>
    </AbsoluteFill>
  );
};

// Grade de fotos de receitas entrando em onda
const Mosaico: React.FC<{ fotos: string[]; titulo: string; tSelo?: number; selo?: string }> = ({ fotos, titulo: tit, tSelo, selo }) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  return (
    <AbsoluteFill>
      <Titulo tam={74} style={{ position: "absolute", top: 260, width: "100%", opacity: entra(t, 0.05) }}>{tit}</Titulo>
      {fotos.map((ft, i) => {
        const p = pula(f, 0.1 + i * 0.07);
        const col = i % 4, lin = Math.floor(i / 4);
        return (
          <div key={ft} style={{ position: "absolute", left: 45 + col * 250, top: 380 + lin * 240, width: 235, height: 225, transform: `scale(${0.5 + 0.5 * p})`, opacity: p }}>
            <FotoZoom arq={`fotos/${ft}.jpg`} dur={4} style={{ width: 235, height: 225 }} raio={20} />
          </div>
        );
      })}
      {selo && tSelo !== undefined ? (
        <div style={{ position: "absolute", top: 1075, width: "100%", textAlign: "center", opacity: entra(t, tSelo) }}>
          <Pilula fundo={cor.verde} tam={30} style={{ color: "#fff" }}>{selo}</Pilula>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// Página com a câmera parada num trecho e descendo devagar
const PaginaCamera: React.FC<{ arq: string; dur: number; y0: number; y1: number; zoom?: number; pilula?: string; corPilula?: string }> = ({ arq, dur, y0, y1, zoom = 1, pilula, corPilula = cor.f6 }) => {
  const t = useT();
  const y = anda(t, [[0, y0], [dur, y1]]);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 50, top: 260, width: 980, height: 840, overflow: "hidden", borderRadius: 18, background: "#fff", boxShadow: "0 22px 50px rgba(92,62,36,.28)" }}>
        <Img src={src(arq)} style={{ width: 980 * zoom, transform: `translate(${-(980 * zoom - 980) / 2}px, ${y}px)` }} />
      </div>
      {pilula ? <div style={{ position: "absolute", left: 80, top: 290, opacity: entra(t, 0.2) }}><Pilula fundo={corPilula} tam={34}>{pilula}</Pilula></div> : null}
    </AbsoluteFill>
  );
};

// Ilustrações do kit trocando, cada uma com uma etiqueta
const Ilustracoes: React.FC<{ itens: { arq: string; de: number; txt?: string }[] }> = ({ itens }) => {
  const t = useT();
  return (
    <AbsoluteFill>
      {itens.map((it, i) => {
        const ate = itens[i + 1]?.de ?? 999;
        const op = Math.min(entra(t, it.de, 0.3), 1 - entra(t, ate, 0.3));
        if (op <= 0) return null;
        return (
          <div key={i} style={{ position: "absolute", left: 50, top: 300, opacity: op }}>
            <FotoZoom arq={it.arq} dur={3} de={1} ate={1.06} style={{ width: 980, height: 653 }} />
            {it.txt ? <div style={{ position: "absolute", left: 24, top: 24 }}><Pilula fundo="#fff" tam={36}>{it.txt}</Pilula></div> : null}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- os 3 vídeos ----------

const tail = 0.7;

export const VideoKit: React.FC = () => {
  const n = nKit as Narracao, P = palavrasDe(n), q = (s: string) => quando(P, s);
  const T = { receitas: q("No Da Panela"), cada: q("cada uma com"), foto: q("foto do prato"), medida: q("medida caseira"), passo: q("passo a passo"), cardapio: q("Tem 16"), lista: q("lista de compras"), guias: q("e guias de"), inicio: q("início"), seg: q("segurança"), cortes: q("cortes para"), chega: q("Chega no"), abre: q("abre no"), toque: q("Toque em") };
  const cenas: CenaDef[] = [
    { de: 0, el: () => <Grade4 /> },
    { de: T.receitas - 0.1, el: () => <Contador n={300} linha="receitas por idade" /> },
    { de: T.cada - 0.1, el: () => <ReceitaPorDentro tFoto={T.foto - T.cada + 0.1} tMedida={T.medida - T.cada + 0.1} tPasso={T.passo - T.cada + 0.1} /> },
    { de: T.cardapio - 0.1, el: () => <CardapioELista tLista={T.lista - T.cardapio + 0.1} /> },
    { de: T.guias - 0.1, el: () => <Guias tempos={[T.inicio - T.guias + 0.1, T.seg - T.guias + 0.1, T.cortes - T.guias + 0.1]} /> },
    { de: T.chega - 0.1, el: () => <Celular tAbre={T.abre - T.chega + 0.1} /> },
    { de: T.toque - 0.15, el: (d) => <Fim dur={d} linha="300 receitas, de 6 meses a 2 anos" /> },
  ];
  return <Montagem audio="audio/kit.wav" palavras={P} total={n.duracao + tail} cenas={cenas} legendaAte={T.toque - 0.05} />;
};

export const VideoPanela: React.FC = () => {
  const n = nPanela as Narracao, P = palavrasDe(n), q = (s: string) => quando(P, s);
  const T = { porcao: q("O Da Panela"), textura: q("e como ajustar"), f6: q("bem amassado"), f7: q("menos amassado"), f9: q("picado dos"), f12: q("em pedaços"), receitas: q("São 300"), base: q("com base no"), toque: q("Toque em") };
  const cenas: CenaDef[] = [
    { de: 0, el: (d) => (
      <AbsoluteFill>
        <FotoZoom arq="fotos/224.jpg" dur={d} de={1.0} ate={1.14} style={{ position: "absolute", left: 50, top: 300, width: 980, height: 700 }} />
        <div style={{ position: "absolute", left: 80, top: 330 }}><Pilula fundo={cor.f6} tam={40}>Da panela da família</Pilula></div>
      </AbsoluteFill>
    ) },
    { de: T.porcao - 0.1, el: (d) => <PaginaCamera arq="paginas/inicio-panela.jpg" dur={d} y0={-290} y1={-390} zoom={1.12} pilula="Guia de início" corPilula={cor.f9} /> },
    { de: T.textura - 0.1, el: () => {
      const C: React.FC = () => {
        const t = useT();
        return (
          <AbsoluteFill style={{ alignItems: "center" }}>
            <Titulo tam={92} style={{ position: "absolute", top: 380, width: 900 }}>A textura certa para cada idade</Titulo>
            <div style={{ position: "absolute", top: 720, display: "flex", gap: 14 }}>
              {FASES.map((fa, i) => <div key={i} style={{ opacity: entra(t, 0.1 + i * 0.12) }}><Pilula fundo={fa.cor} tam={32}>{fa.nome}</Pilula></div>)}
            </div>
          </AbsoluteFill>
        );
      };
      return <C />;
    } },
    { de: T.f6 - 0.1, el: (d) => <FaseFoto i={0} dur={d} /> },
    { de: T.f7 - 0.1, el: (d) => <FaseFoto i={1} dur={d} /> },
    { de: T.f9 - 0.1, el: (d) => <FaseFoto i={2} dur={d} /> },
    { de: T.f12 - 0.1, el: (d) => <FaseFoto i={3} dur={d} /> },
    { de: T.receitas - 0.1, el: () => <Mosaico fotos={["003", "014", "026", "032", "049", "058", "093", "108", "120", "162", "182", "260"]} titulo="300 receitas com foto" tSelo={T.base - T.receitas + 0.1} selo="Com base no Guia Alimentar do Ministério da Saúde" /> },
    { de: T.toque - 0.15, el: (d) => <Fim dur={d} linha="Da panela da família pro pratinho" /> },
  ];
  return <Montagem audio="audio/panela.wav" palavras={P} total={n.duracao + tail} cenas={cenas} legendaAte={T.toque - 0.05} />;
};

export const VideoSeguranca: React.FC = () => {
  const n = nSeg as Narracao, P = palavrasDe(n), q = (s: string) => quando(P, s);
  const T = { diferenca: q("Saber a diferença"), guia: q("O guia de Segurança"), caso: q("o que fazer"), cortar: q("como cortar"), emergencia: q("e tem uma"), formatos: q("E as receitas"), rodelas: q("como rodelas"), base: q("Com base"), toque: q("Toque em") };
  const cenas: CenaDef[] = [
    { de: 0, el: () => {
      const C: React.FC = () => {
        const f = useCurrentFrame(), t = f / FPS;
        return (
          <AbsoluteFill style={{ alignItems: "center" }}>
            <Titulo tam={130} style={{ position: "absolute", top: 400, width: 980, transform: `scale(${0.85 + 0.15 * pula(f, 0)})` }}>Engasgo ou reflexo?</Titulo>
            <div style={{ position: "absolute", top: 780, display: "flex", gap: 22 }}>
              <div style={{ opacity: entra(t, 0.5) }}><Pilula fundo={cor.f9} tam={40}>Reflexo</Pilula></div>
              <div style={{ opacity: entra(t, 0.8) }}><Pilula fundo={cor.f6} tam={40}>Obstrução</Pilula></div>
            </div>
          </AbsoluteFill>
        );
      };
      return <C />;
    } },
    { de: T.diferenca - 0.1, el: (d) => <PaginaCamera arq="paginas/seg-reflexo.jpg" dur={d} y0={-60} y1={-200} zoom={1.08} pilula="Guia de Segurança" corPilula={cor.f6} /> },
    { de: T.guia - 0.1, el: () => <Ilustracoes itens={[{ arq: "ilustracoes/s1.jpg", de: 0, txt: "Até 1 ano" }, { arq: "ilustracoes/s2.jpg", de: (T.caso - T.guia) + 0.1, txt: "Até 1 ano" }, { arq: "ilustracoes/s3.jpg", de: (T.caso - T.guia) + 1.4, txt: "Acima de 1 ano" }]} /> },
    { de: T.cortar - 0.1, el: () => <Ilustracoes itens={[{ arq: "ilustracoes/s6.jpg", de: 0, txt: "Como cortar cada alimento" }]} /> },
    { de: T.emergencia - 0.1, el: () => {
      const C: React.FC = () => {
        const f = useCurrentFrame(), t = f / FPS, p = pula(f, 0.05);
        return (
          <AbsoluteFill>
            <div style={{ position: "absolute", left: 230, top: 270, transform: `rotate(${-5 * p}deg) scale(${0.8 + 0.2 * p})`, opacity: p }}>
              <Pagina arq="paginas/seg-emergencia.jpg" largura={600} />
              <div style={{ position: "absolute", left: 270, top: -22, width: 60, height: 60, borderRadius: 30, background: cor.terra, boxShadow: "0 6px 12px rgba(0,0,0,.25)" }} />
            </div>
            <div style={{ position: "absolute", right: 60, top: 980, opacity: entra(t, 0.5) }}><Pilula fundo={cor.f12} tam={36}>Para deixar na geladeira</Pilula></div>
          </AbsoluteFill>
        );
      };
      return <C />;
    } },
    { de: T.formatos - 0.1, el: () => <Ilustracoes itens={[{ arq: "ilustracoes/b7.jpg", de: 0 }]} /> },
    { de: T.base - 0.1, el: () => <Mosaico fotos={["049", "041", "108", "120", "182", "267", "043", "193"]} titulo="Tiras e palitos, sem rodelas" tSelo={0.4} selo="Com base nas orientações da Sociedade Brasileira de Pediatria" /> },
    { de: T.toque - 0.15, el: (d) => <Fim dur={d} linha="Guia de Segurança e 300 receitas" /> },
  ];
  return <Montagem audio="audio/seguranca.wav" palavras={P} total={n.duracao + tail} cenas={cenas} legendaAte={T.toque - 0.05} />;
};

export const duracoes = {
  kit: (nKit as Narracao).duracao + tail,
  panela: (nPanela as Narracao).duracao + tail,
  seguranca: (nSeg as Narracao).duracao + tail,
};
