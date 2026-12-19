import json, subprocess, os

S = os.path.dirname(os.path.abspath(__file__))
SRC = "/root/.claude/uploads/fd4edad0-07b2-5c53-9491-59d8c8f95360/4ff8ac31-VID-20261218-WA0022.mp4"
OUT = os.path.join(S, "espaco-conexao-narrado.mp4")
VID_END = 26.249
END_CARD = 2.9
TOTAL = VID_END + END_CARD

N = [("Procurando",0.137,0.48),("o",0.507,0.533),("lugar",0.56,0.8),("perfeito",0.96,1.52),("pra",1.6,1.68),("sua",1.76,1.92),("festa?",2,2.56),("Conheça",2.72,3.12),("o",3.16,3.2),("Espaço",3.32,3.6),("Conexão!",3.76,4.56),("Salão",4.72,5.12),("amplo",5.2,5.52),("e",5.56,5.6),("iluminado,",5.68,6.32),("pra",6.36,6.4),("receber",6.48,7.04),("todo",7.2,7.36),("mundo",7.52,7.76),("com",7.84,7.92),("conforto.",8.04,8.8),("Churrasqueira",8.84,9.36),("completa",9.52,10.16),("e",10.24,10.32),("área",10.36,10.56),("coberta",10.68,11.12),("de",11.16,11.2),("frente",11.36,11.6),("pro",11.68,11.84),("jardim.",11.88,12.56),("Piscina",12.64,12.96),("com",13,13.04),("cascata",13.12,13.68),("pra",13.76,13.84),("refrescar",14,14.64),("o",14.72,14.8),("dia.",14.96,15.36),("Aniversários,",18.4,19.24),("confraternizações",19.28,20.32),("e",20.44,20.56),("muito",20.667,20.88),("mais.",20.96,21.52),("Chama",21.56,21.68),("a",21.76,21.8),("gente",21.84,22),("no",22.08,22.12),("Instagram",22.16,22.64),("e",22.68,22.72),("reserve",22.92,23.12),("sua",23.2,23.36),("data!",23.56,24)]
B = [("E",0.137,0.16),("pra",0.24,0.32),("criançada:",0.4,1.36),("brinquedos",1.4,2.08),("e",2.133,2.187),("playground!",2.24,3.2)]

# (input, src_start, src_end, dst_start, caption?)
SEGS = [
    ("N", 0.00, 10.20, 0.00, True),    # abertura + salão + churrasqueira
    ("N", 10.20, 12.60, 12.75, True),  # área coberta
    ("N", 12.60, 15.38, 16.10, True),  # piscina
    ("B", 0.00, 3.239, 19.25, True),   # brinquedos (frase regravada)
    ("N", 18.36, 21.54, 22.55, True),  # aniversários...
    ("N", 21.54, 23.954, 26.00, False),# CTA no cartão final
]

words = []
for src, a, b, d, cap in SEGS:
    if not cap:
        continue
    for t, s, e in (N if src == "N" else B):
        if a <= s < b:
            words.append((t, s - a + d, min(e, b) - a + d))
words.sort(key=lambda w: w[1])

# chunks: até 3 palavras, quebra depois de pontuação
chunks, cur = [], []
for w in words:
    cur.append(w)
    if len(cur) == 3 or w[0][-1] in ".,!?:":
        chunks.append(cur); cur = []
if cur:
    chunks.append(cur)

def ts(t):
    h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60
    return f"{h}:{m:02d}:{s:05.2f}"

YEL = "&H0000D4FF&"
WHITE = "&H00FFFFFF&"
ev = []
for ci, ch in enumerate(chunks):
    nxt = chunks[ci + 1][0][1] if ci + 1 < len(chunks) else None
    ch_end = ch[-1][2] + 0.35
    if nxt is not None:
        ch_end = min(ch_end, nxt) if nxt - ch[-1][2] < 0.35 else ch_end
        ch_end = min(ch_end, nxt)
    for wi, w in enumerate(ch):
        st = w[1]
        en = ch[wi + 1][1] if wi + 1 < len(ch) else ch_end
        parts = []
        for k, x in enumerate(ch):
            txt = x[0].upper()
            if k == wi:
                parts.append("{\\c" + YEL + "\\fscx112\\fscy112}" + txt + "{\\c" + WHITE + "\\fscx100\\fscy100}")
            else:
                parts.append(txt)
        pre = "{\\fscx70\\fscy70\\t(0,130,\\fscx100\\fscy100)}" if wi == 0 else ""
        ev.append(f"Dialogue: 0,{ts(st)},{ts(en)},Cap,,0,0,0,,{pre}" + " ".join(parts))

# cartão final
c0 = VID_END
ev.append(f"Dialogue: 1,{ts(c0+0.05)},{ts(TOTAL)},End,,0,0,0,,{{\\an5\\pos(540,1380)\\fscx60\\fscy60\\alpha&HFF&\\t(0,180,\\fscx100\\fscy100\\alpha&H00&)}}RESERVE SUA DATA!")
ev.append(f"Dialogue: 1,{ts(c0+0.45)},{ts(TOTAL)},Pill,,0,0,0,,{{\\an5\\pos(540,1540)\\fscx60\\fscy60\\alpha&HFF&\\t(0,180,\\fscx100\\fscy100\\alpha&H00&)}} @espaco.conexao1 ")
ev.append(f"Dialogue: 1,{ts(c0+0.8)},{ts(TOTAL)},Small,,0,0,0,,{{\\an5\\pos(540,1660)\\alpha&HFF&\\t(0,250,\\alpha&H00&)}}Chama no direct")

ass = f"""[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 0
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,Poppins ExtraBold,84,&H00FFFFFF,&H00FFFFFF,&H00000000,&H96000000,0,0,0,0,100,100,0,0,1,7,3,2,60,60,540,1
Style: End,Poppins Black,96,&H00FFFFFF,&H00FFFFFF,&H00000000,&H96000000,0,0,0,0,100,100,0,0,1,7,3,5,40,40,0,1
Style: Pill,Poppins ExtraBold,72,&H00000000,&H00000000,&H0000D4FF,&H0000D4FF,0,0,0,0,100,100,0,0,3,18,0,5,40,40,0,1
Style: Small,Poppins ExtraBold,52,&H00FFFFFF,&H00FFFFFF,&H00000000,&H96000000,0,0,0,0,100,100,0,0,1,5,2,5,40,40,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
""" + "\n".join(ev) + "\n"
open(os.path.join(S, "legendas.ass"), "w").write(ass)

# áudio
af, labels = [], []
for i, (src, a, b, d, _) in enumerate(SEGS):
    idx = 2 if src == "N" else 3
    ms = int(round(d * 1000))
    af.append(f"[{idx}:a]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.015,afade=t=out:st={b-a-0.02:.3f}:d=0.02,aresample=48000,adelay={ms}|{ms}[v{i}]")
    labels.append(f"[v{i}]")
af.append("".join(labels) + f"amix=inputs={len(SEGS)}:normalize=0,volume=1.6,apad=whole_dur={TOTAL}[voz]")
af.append(f"[0:a]aresample=48000,volume=0.22,afade=t=out:st={VID_END-1.6}:d=1.6,apad=whole_dur={TOTAL}[mus]")
af.append(f"[voz][mus]amix=inputs=2:normalize=0:duration=first,atrim=0:{TOTAL},alimiter=limit=0.95[aout]")

vf = [
    "[0:v]scale=1080:1920:flags=lanczos,setsar=1,fps=30,format=yuv420p[main]",
    f"[1:v]scale=2160:3840,zoompan=z='1+0.0012*on':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={int(END_CARD*30)}:s=1080x1920:fps=30,"
    "drawbox=x=0:y=1150:w=1080:h=770:color=black@0.6:t=fill,setsar=1,format=yuv420p[card]",
    "[main][card]concat=n=2:v=1:a=0[cat]",
    f"[cat]ass={os.path.join(S,'legendas.ass')}:fontsdir={os.path.join(S,'fonts')}[vout]",
]

SRC_IDX = {"N": 1, "B": 2}
af2 = [x.replace("[2:a]", "[N:a]").replace("[3:a]", "[B:a]").replace("[0:a]", "[M:a]") for x in af]
af2 = [x.replace("[N:a]", "[1:a]").replace("[B:a]", "[2:a]").replace("[M:a]", "[0:a]") for x in af2]
AUD = os.path.join(S, "audio-final.wav")
# voz e música em passos separados (num grafo só o ffmpeg cortava o áudio aos 10,2s)
ins = ["-i", SRC, "-i", os.path.join(S, "narracao.mp3"), "-i", os.path.join(S, "frase-brinquedos.mp3")]
subprocess.run(["ffmpeg", "-y", "-v", "error"] + ins + ["-filter_complex", ";".join(af2[:7]), "-map", "[voz]", os.path.join(S, "a_voz.wav")], check=True)
subprocess.run(["ffmpeg", "-y", "-v", "error"] + ins + ["-filter_complex", af2[7], "-map", "[mus]", os.path.join(S, "a_mus.wav")], check=True)
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", os.path.join(S, "a_voz.wav"), "-i", os.path.join(S, "a_mus.wav"),
    "-filter_complex", "[0:a]aformat=channel_layouts=stereo[a];[1:a]aformat=channel_layouts=stereo[b];[a][b]amix=inputs=2:normalize=0:duration=longest,alimiter=limit=0.95[o]",
    "-map", "[o]", "-ar", "48000", AUD], check=True)

cmd = ["ffmpeg", "-y", "-v", "error",
       "-i", SRC,
       "-i", os.path.join(S, "logo.png"),
       "-i", AUD,
       "-filter_complex", ";".join(vf),
       "-map", "[vout]", "-map", "2:a",
       "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-pix_fmt", "yuv420p",
       "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", "-t", str(TOTAL), OUT]
subprocess.run(cmd, check=True)
print(OUT)
