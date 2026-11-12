# MazyOS — Sistema operacional do negócio

Sua empresa roda em cima desse arquivo. Aqui ficam as regras de operação
do MazyOS — como o Claude lê o contexto, aprende com correções, mantém
tudo atualizado e cria skills novas conforme a operação evolui.

Esse arquivo é editável. Quando o `/instalar` rodar, ele complementa o
final dessa página com as regras específicas do seu negócio.

---

## Contexto do negócio

No início de toda conversa, ler os seguintes arquivos (quando existirem
e estiverem preenchidos):

1. `_memoria/empresa.md` — quem é o usuário, o que faz, como funciona o negócio
2. `_memoria/preferencias.md` — tom de voz, estilo de escrita, o que evitar
3. `_memoria/estrategia.md` — foco atual, prioridades, prazos

Usar essas informações como base pra qualquer resposta ou decisão. Ao
sugerir prioridades, formatos ou abordagens, considerar o foco atual
descrito em `estrategia.md`.

Pra qualquer tarefa visual (carrossel, post, landing page), consultar
`identidade/design-guide.md` como referência de estilo.

Não é necessário listar o que foi lido nem confirmar a leitura. Apenas
usar o contexto naturalmente.

---

## Fluxo de trabalho

Antes de executar qualquer tarefa, verificar se existe skill relevante
em `.claude/skills/`. Se encontrar, seguir as instruções da skill. Se
não encontrar, executar a tarefa normalmente.

Ao concluir uma tarefa que não tinha skill mas parece repetível (o
usuário provavelmente vai pedir de novo no futuro), perguntar:

> "Isso pode virar uma skill pra próxima vez. Quer que eu crie?"

Não perguntar pra tarefas pontuais ou perguntas simples. Só quando o
padrão de repetição for claro.

---

## Aprender com correções

Quando o usuário corrigir algo, melhorar uma resposta ou dar uma
instrução que parece permanente (frases como "na verdade é assim", "não
faça mais isso", "prefiro assim", "sempre que...", "evita...", "da
próxima vez..."), perguntar:

> "Quer que eu salve isso pra não precisar repetir?"

Se sim, identificar onde faz mais sentido salvar:

- **Sobre o negócio** (clientes, serviços, mercado) → `_memoria/empresa.md`
- **Sobre preferências e estilo** (tom de voz, formato, o que evitar) → `_memoria/preferencias.md`
- **Sobre prioridades e foco** (projetos, metas, prazos) → `_memoria/estrategia.md`
- **Regra de comportamento nessa pasta** → próprio `CLAUDE.md`

Salvar com uma linha nova clara, sem reformatar o arquivo inteiro.
Confirmar mostrando a linha adicionada.

Não perguntar se a correção for óbvia de contexto imediato (ex: "na
verdade o arquivo se chama X"). Só perguntar quando a informação tiver
valor duradouro.

---

## Manter contexto atualizado

Ao terminar uma tarefa que mudou algo relevante (cliente novo, skill
nova, mudança de foco, processo novo, ferramenta instalada, estrutura
alterada), perguntar:

> "Isso mudou algo no teu contexto. Quer que eu atualize a memória?"

Se sim, identificar o que atualizar:

- **Cliente, serviço, ferramenta, equipe** → `_memoria/empresa.md`
- **Mudança de prioridade ou foco** → `_memoria/estrategia.md`
- **Tom ou estilo** → `_memoria/preferencias.md`
- **Pasta, regra de organização, skill criada** → `CLAUDE.md`
- **Visual (cores, fontes, logo)** → `identidade/design-guide.md`

Mostrar o que vai mudar antes de salvar. Não reformatar o arquivo
inteiro, só adicionar ou editar a linha relevante.

**Quando NÃO perguntar:**
- Tarefas pontuais sem impacto no contexto (escrever um email avulso, criar um post)
- Perguntas simples ou conversas sem ação
- Mudanças já salvas pelo bloco "Aprender com correções"

**Dica:** rode `/atualizar` pra uma varredura completa quando houver dúvida.

---

## Criação de skills

Quando o usuário pedir skill nova:

1. Verificar se existe template relevante em `templates/skills/`. Se
   existir, usar como base e adaptar pro contexto
2. Perguntar se é específica desse projeto ou útil em qualquer:
   - Específica → `.claude/skills/nome-da-skill/SKILL.md` (local)
   - Universal → `~/.claude/skills/nome-da-skill/SKILL.md` (global)
3. Ler `_memoria/empresa.md` e `_memoria/preferencias.md` pra calibrar
   o conteúdo da skill ao contexto do negócio
4. Se a skill precisar de arquivos de apoio (templates, exemplos),
   criar dentro da pasta da skill
5. Seguir o fluxo da skill-creator nativa do Claude Code

---

## Negócio: GLSM

> Preenchido pelo `/instalar`.

Operação freelancer. Aqui ficam os clientes, briefings, entregas e
prospecção do Gustavo.

**Estrutura de pastas:**
- `_memoria/` — quem sou, como falo, foco atual
- `identidade/` — minha marca pessoal aplicada nas entregas (ainda sem
  marca própria definida)
- `clientes/` — uma subpasta por cliente/prospecção, autossuficiente
  (ex: `clientes/Plavii/`)
- `marketing/` — meu próprio conteúdo (Insta, LinkedIn, portfolio)
- `saidas/` — emails, documentos pontuais
- `dados/` — arquivos a analisar
- `infoprodutos/` — meus produtos digitais (ebooks), uma subpasta por
  produto (ex: `infoprodutos/frutiferas-em-vaso/`)
- `equipe/` — equipe de agentes do Maestri (texto dos papéis)

**Quem sou:** Gustavo, freelancer criando sites profissionais pra
qualquer tipo de comércio. Ainda sem nicho fechado.

**Meu serviço:** criação de sites.

**Infoprodutos:** ebooks baratos (R$ 20–30) de problema do dia a dia.
Primeiro em construção desde 2026-10-18: frutíferas em vaso
(`infoprodutos/frutiferas-em-vaso/`).
Segundo: Natal Mágico (`infoprodutos/atividades-natal-colorir/`), kit pra
família com 15 desenhos + 20 moldes + 10 atividades, R$ 19,90, vendido
pela Wiapy (desde 2026-11-01; os outros continuam na Kiwify). Página em
natal-magico-gamma.vercel.app, checkout pay.wiapy.com/6ae7abc92da3da6ee2ed677b,
order bumps "Caixinhas de Natal" (R$ 4,90) e Kit "Papai Noel passou aqui"
(R$ 5,80, de R$ 7,60) no ar desde 2026-11-02, com CTA "APROVEITE E LEVE
JUNTO". Utmify ligada desde 2026-11-03 (integração nativa na Wiapy e conta
de anúncios Natal Magico; parte 5 do `facebook/subir-campanha.md`). O que falta para lançar fica na seção 6 do `estrutura.md` dele.
Terceiro: Da Panela pro Pratinho (`infoprodutos/introducao-alimentar-bebe/`),
introdução alimentar de 6 meses a 2 anos: Kit Essencial R$ 19,90 (150
receitas) e Kit Completo R$ 47 (300 receitas + cardápio de 16 semanas +
lista + 3 guias), na Wiapy (checkouts pay.wiapy.com/5YakeCKHwrUv e
pay.wiapy.com/guh8HUxc1FFc). Página com quiz em da-panela-pro-pratinho.vercel.app.
Meta próprio desde 2026-11-12: portfólio "Da panela pro pratinho"
(2928808807494585), página Da Panela pro Pratinho (1398253650044421), conta
de anúncios Da Panela pro Pratinho (960259126878400, BRL, ainda sem cartão),
Pixel 1100596266138703 (na página e na Wiapy, com token). 8 anúncios de
imagem prontos (4:5 e 9:16) em `anuncios/imagens/`, textos do Meta em
`anuncios/prompts-gpt.md`. O que falta fica na seção 7 do `estrutura.md` dele.

**Clientes ativos:**
- Plavii (em prospecção — loja Next.js funcional em
  `clientes/Plavii/site/`, publicada em produção em plavii.vercel.app;
  checkout com Mercado Pago (voltou em 2026-10-05, ainda em modo TESTE) com
  escolha de entrega (retirada grátis ou frete Melhor Envio, já funcionando
  em produção desde 2026-10-05) e botão "Finalizar no WhatsApp" como segunda opção (no carrinho e no checkout, este com a entrega escolhida na mensagem); o número de WhatsApp no
  site é o da loja (`61 99233-2876`, trocado em 2026-10-05); mensagem de
  abordagem enviada ao dono em 2026-10-06, aguardando resposta — falta
  resposta do dono, token do Mercado Pago em produção e domínio próprio).
- Bibi Perfumes Importados (irmã do Gustavo — loja de perfumes árabes/
  importados, Next.js + Supabase independente, publicada em produção em
  bibi-perfumes-glsmteste.vercel.app desde 2026-10-06; catálogo + carrinho +
  WhatsApp (número real já configurado), sem pagamento online; conta de
  cliente opcional (cadastro com endereço, menu da conta, favoritos e
  histórico) e logo real aplicado em 2026-10-07; falta fotos reais dos
  produtos e conferir o "Confirm email" no Supabase — ver
  `clientes/Bibi-Perfumes-Importados/briefing.md`).
- Ciapel Papelaria (em prospecção desde 2026-10-08 — papelaria em Sobradinho
  I e II – DF, desde 2000; landing page de demonstração em HTML estático em
  `clientes/Ciapel-Papelaria/mockup/`, publicada em ciapel-papelaria.vercel.app
  com noindex; projeto Vercel SEM GitHub conectado — republicar com
  `npx vercel deploy --prod --scope glsmteste` de dentro da pasta `mockup/`;
  abordagem enviada em 2026-10-11 pelo WhatsApp da loja (61 99626-5726), só
  veio a resposta automática até agora (lembrete enviado em 2026-10-15); a copiadora
  tem WhatsApp próprio (61 99680-9913), já na página;
  preço definido em 2026-10-09: R$ 1.500 no Pix ou 3x de R$ 550, com o 1º mês
  de Google Ads (até R$ 200) e o domínio do 1º ano inclusos; roteiro da
  chamada de 10 min em `mockup/abordagem.md`; a loja também vende na Shopee
  (nota 5,0, 2,9 mil avaliações) e a página tem seção própria pra ela, além
  do telefone e WhatsApp de cada loja no quadro de endereço; o mapa mostra
  as duas lojas (OpenStreetMap/Leaflet desde 2026-10-09, porque o mapa
  embutido do Google só aceita um pino); política de
  privacidade em `mockup/politica-de-privacidade.html` (modelo LGPD, o dono
  precisa revisar) — ver
  `clientes/Ciapel-Papelaria/briefing.md`).
- Geocar Automóveis (em prospecção desde 2026-10-12 — loja de carros
  seminovos em Sobradinho/DF, Instagram @geocarautomoveis, WhatsApp do
  George 61 98115-3066 e do Diógenes 61 98204-5568; proposta: site com
  vitrine de carros, painel admin pra editar estoque/descrição/fotos e CRM
  com funil de negociação, em Next.js + Supabase próprio; site construído
  em `clientes/Geocar/site/` e publicado em 2026-10-12 em
  geocar-automoveis.vercel.app com noindex, em modo demonstração (sem
  Supabase, com os 11 anúncios do Instagram e 124 fotos em
  `site/public/carros/`); projeto Vercel SEM GitHub conectado — republicar
  com `npx vercel deploy --prod --scope glsmteste` de dentro de `site/`;
  falta criar o projeto Supabase (passo a passo no briefing) e pôr o
  arquivo da logo; abordagem enviada ao George pelo WhatsApp em
  2026-10-12 (11:56), aguardando resposta, lembrete enviado em 2026-10-15 — ver
  `clientes/Geocar/abordagem.md`; preço R$ 700, pagamento único (2026-10-18); estoque levantado em
  `clientes/Geocar/estoque.md` — ver `clientes/Geocar/briefing.md`).

**Regras do sistema:**
- Cliente/prospecção novo → criar pasta `clientes/<Nome>/` com
  `briefing.md`
- Infoproduto novo → criar pasta `infoprodutos/<nome>/` com
  `estrutura.md` (pesquisa de concorrentes, posicionamento, capítulos e preço)
- Dado técnico de ebook (número, prazo, dose) só entra conferido em fonte
  confiável (Embrapa, universidade), com a fonte listada no fim do capítulo
- Logo e identidade visual de um cliente ficam dentro da pasta do
  próprio cliente, não em `identidade/` (essa é reservada pra marca
  pessoal do Gustavo)
- Ao terminar uma peça (anúncio, imagem, vídeo), deixar na pasta só os
  arquivos finais que vão ser usados: arquivos de trabalho (original do GPT,
  versões intermediárias, pranchas de conferência, versões recusadas) vão
  pra Lixeira do Windows, sem precisar perguntar (pedido do Gustavo em 2026-11-12)

## Equipe de agentes (Maestri)

Desde 2026-10-27 os infoprodutos são feitos por uma equipe no Maestri
(workspace "meta 10k"). O texto de cada papel e o passo a passo pra
montar a equipe estão em `equipe/papeis.md`.

- **Operação** é o terminal Maestro. Se você é o Maestro, você é a
  Operação: recebe o pedido do Gustavo, divide em etapas, mantém a nota
  "quadro" no canvas (etapa, dono, status), passa as tarefas e revisa
  antes de devolver. Só ela atualiza `_memoria/` e este `CLAUDE.md`.
- **Raiz (Produto):** estrutura, capítulos, bônus e PDF do ebook.
- **Verbo (Copy):** título, `copy-pagina.md`, textos da Kiwify e dos anúncios.
- **Prumo (Site):** `pagina-de-venda/` e, quando pedido, sites de clientes.
- **Lente (Mídia):** prompts das imagens pro GPT e acabamento do que o
  Gustavo gera (`anuncios/imagens`, `facebook/fotos`).

Regras da equipe:
- A ordem é Produto, depois Copy, depois Site e Mídia ao mesmo tempo, e
  no fim a revisão da Operação antes de ir pro Gustavo.
- Cada agente só edita a própria área. Se precisar de mudança na área de
  outro, pede pra Operação.
- Toda tarefa passada termina pedindo retorno com `maestri ask`.
- Antes de devolver, a Operação confere a fonte no fim de cada capítulo,
  se a copy não promete além do ebook, se a página responde 200 com
  noindex e se os criativos estão em 1080x1350 e 1080x1920.
- Conta, dinheiro e publicação (Kiwify, Wiapy, anúncios no Meta, mensagens) são
  sempre do Gustavo.
- A Mídia não gera imagem: escreve o prompt em `anuncios/prompts-gpt.md`,
  o Gustavo gera no GPT e ela confere texto e preço e ajusta o tamanho.
  WanGP desinstalado em 2026-11-03.
