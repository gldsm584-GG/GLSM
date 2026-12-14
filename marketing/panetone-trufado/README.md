# Panetone Trufado — anúncio de 30 s

- Vídeo final: `saidas/Panetone_Trufado_anuncio_30s.mp4` (1080x1920, 30 s)
- Roteiro: `roteiro.md`
- Vídeos gravados (do WhatsApp, 478x850): `videos-originais/`
- Projeto Remotion: `video/` (narração e música do ElevenLabs em `video/public/`)

Pra renderizar de novo, de dentro de `video/`:

1. `npm install`
2. Gerar os vídeos em 1080x1920 (ficam fora do git):
   `for n in inteiro-1 inteiro-2 abrindo recheio; do ffmpeg -y -i ../videos-originais/$n.mp4 -vf "fps=30,scale=1080:1920:flags=lanczos,unsharp=5:5:0.6,eq=saturation=1.08:contrast=1.04" -c:v libx264 -crf 17 -an public/$n.mp4; done`
3. `node render.mjs` (sai em `out/panetone-trufado.mp4`; `--stills` gera só quadros de prévia)
