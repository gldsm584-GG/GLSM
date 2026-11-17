# Créditos de IA e nuvem — registro

> Registro da busca por créditos de IA, nuvem e benefícios. Atualizado a cada
> rodada. Não guardar aqui senha, código, token nem chave de API.
> Foco autorizado: OpenAI, Anthropic, xAI, Google, NVIDIA, AWS, Vercel e
> Microsoft. Outros provedores só depois de o Gustavo autorizar.

**Última rodada:** 2026-11-17 (rodada 1)
**Rotina:** semanal, segunda 16h17 (America/Sao_Paulo) — ver seção "Rotina".

## Perfil usado para elegibilidade

- Pessoa física, freelancer (criação de sites e infoprodutos), Brasília/DF.
- Sem CNPJ, sem razão social e sem site próprio da empresa (campos vieram em
  branco no pedido). Sem investimento externo. Sem projeto de código aberto
  relevante.
- Já tem: conta Vercel (time `glsmteste`), conta GitHub, conta Google.

Consequência: programas de startup que pedem empresa constituída, site ou
investidor ficam fora por enquanto. Ninguém foi inscrito com dado inventado.

## Limites desta rodada (o que travou)

1. Sem acesso ao email: não dá pra confirmar cadastro nem ler código.
2. Sem navegador logado nas contas do Gustavo (nenhum computador conectado).
3. A rede do ambiente bloqueia os sites oficiais (openai.com, docs.x.ai,
   ai.google.dev, nvidia.com, aws.amazon.com, vercel.com,
   azure.microsoft.com). Só abriram claude.com e microsoft.com. O resto foi
   conferido por busca, e está marcado como "busca" na coluna de fonte.

Resultado: **nenhuma inscrição enviada e nenhum crédito confirmado** nesta
rodada. O que saiu foi o mapa validado abaixo.

## Tabela

Tipos: **API** = crédito de API/nuvem · **Plano** = benefício em plano
(Claude, ChatGPT/Codex) · **Grátis** = camada gratuita, não é crédito.
Fonte: **oficial** = página oficial lida em 2026-11-17 · **busca** = resultado
de busca citando página oficial ou terceiros, falta abrir a página.

### OpenAI

| Programa | Tipo | Valor | Exigências | Elegível? | Status | Próximo passo | Fonte |
|---|---|---|---|---|---|---|---|
| Codex for Open Source (antigo Codex Open Source Fund) — openai.com/form/codex-open-source-fund | API + Plano | até US$ 25 mil em API e 6 meses de ChatGPT Pro (com Codex) | ser mantenedor de projeto de código aberto relevante; análise contínua | Não hoje | Não inscrito | Só vale se o Gustavo tiver um projeto aberto com uso real | busca |
| Tokens grátis por compartilhar dados — help.openai.com/en/articles/10306912 | API | até 250 mil tokens/dia (modelos maiores) e 2,5 milhões/dia (mini/nano) nos níveis 1–2; zera 00h UTC | conta de API; a oferta só aparece no painel de quem é elegível; a OpenAI passa a usar os dados enviados; passar da cota cobra o pedido inteiro | A verificar no painel | Não ativado | Gustavo abre platform.openai.com → Settings → Data controls → Sharing e vê se a oferta aparece. Nível 1 costuma exigir recarga paga (não fiz) | busca (help.openai.com) |
| Créditos para startups | API | não publicado (fala-se em US$ 2.500 via investidor parceiro) | indicação de fundo parceiro | Não | — | — | busca |

### Anthropic

| Programa | Tipo | Valor | Exigências | Elegível? | Status | Próximo passo | Fonte |
|---|---|---|---|---|---|---|---|
| Claude Startups — claude.com/programs/startups | API | créditos de API (só na API direta, não vale em AWS/Google/Azure); até US$ 100 mil extras via fundo parceiro; até US$ 45 mil em ofertas de parceiros | fundadores em estágio inicial; página não lista critérios | Incerto (sem empresa) | **Fechado**: "turma atual cheia, sem novas inscrições" | Rotina confere se reabriu | oficial |
| Claude for Open Source — claude.com/contact-sales/claude-for-oss | Plano | 6 meses grátis do plano mais alto do Claude (a página chama de "Claude Ultra"; guias falam em Max 20x). Vale pro uso do Claude e Claude Code, não é crédito de API | um destes: 500+ repositórios dependentes ou 200 mil downloads/mês; committer de fundação reconhecida; 100+ PRs aceitos em repositórios de terceiros em 12 meses; repositório com 20+ contribuidores externos; pontuação OpenSSF ≥ 0,4. Quem não encaixa pode pedir explicando o projeto | Não hoje | Não inscrito | Idem Codex: depende de projeto aberto | oficial |
| Crédito de boas-vindas da API (US$ 5) | API | US$ 5 | conta nova no Console | Não confirmado | — | Conferir no Console ao criar a conta | busca (terceiros) |

### xAI

| Programa | Tipo | Valor | Exigências | Elegível? | Status | Próximo passo | Fonte |
|---|---|---|---|---|---|---|---|
| Créditos por compartilhar dados | API | US$ 150/mês, não acumula | ter gasto US$ 5 antes; país elegível (Brasil não aparece na lista de excluídos); adesão sem volta; xAI usa os dados | Depende de gastar US$ 5 | Não ativado | Fontes se contradizem sobre o programa ainda existir. Só o painel (console.x.ai → Billing → Credits) confirma. Exige pagamento, então é decisão do Gustavo | busca (cópias da doc) |
| Crédito de cadastro US$ 25 | API | — | — | — | Relatado como encerrado em 2026-04-13 | — | busca |

### Google

| Programa | Tipo | Valor | Exigências | Elegível? | Status | Próximo passo | Fonte |
|---|---|---|---|---|---|---|---|
| Gemini API, camada gratuita — aistudio.google.com | Grátis | sem valor em dinheiro; limites por minuto/dia que mudam sem aviso | conta Google; sem cartão | **Sim** | Não ativado (precisa login do Gustavo) | Gustavo entra no AI Studio e cria a chave | busca (ai.google.dev) |
| Google Cloud, teste grátis — cloud.google.com/free | API | US$ 300 por 90 dias | cartão pra verificação; nunca ter sido cliente pago. **Não paga** Gemini API do AI Studio nem modelos de parceiros (Claude no Vertex) | Sim, com cartão | Não ativado | Decisão do Gustavo (pede cartão) | busca (cloud.google.com) |
| Google for Startups Cloud — cloud.google.com/startup | API | até US$ 200 mil (US$ 350 mil para IA com investidor), 2 anos | empresa, domínio próprio; trilha de IA exige investidor | Não | — | Reavaliar se abrir CNPJ e site | busca (página oficial citada) |

### NVIDIA

| Programa | Tipo | Valor | Exigências | Elegível? | Status | Próximo passo | Fonte |
|---|---|---|---|---|---|---|---|
| Developer Program + build.nvidia.com | Grátis | acesso gratuito aos modelos do catálogo para protótipo (guias falam em 1.000 créditos; a NVIDIA fala em limite de uso) | cadastro grátis | **Sim** | Não ativado | Gustavo cria a conta em build.nvidia.com | busca (fórum NVIDIA) |
| Inception | Desconto | descontos e créditos via parceiros | empresa constituída, site, 1 desenvolvedor, menos de 10 anos | Não | — | Reavaliar com CNPJ e site | busca |

### AWS

| Programa | Tipo | Valor | Exigências | Elegível? | Status | Próximo passo | Fonte |
|---|---|---|---|---|---|---|---|
| Free Tier para conta nova — aws.amazon.com/free | API | US$ 100 na criação + até US$ 100 por 5 atividades (US$ 20 cada, uma é usar o Bedrock); plano grátis dura 6 meses ou até acabar o crédito, sem cobrança até virar plano pago | ser cliente novo; o cadastro da AWS costuma pedir cartão (a confirmar) | Sim, se nunca teve conta AWS | Não ativado | Gustavo cria a conta escolhendo o plano grátis | busca (aws.amazon.com) |
| Activate Founders — aws.amazon.com/startups/credits | API | US$ 1.000 (até US$ 5.000); vale em modelos de terceiros no Bedrock, incluindo Claude | startup com site, até 10 anos, sem crédito Activate anterior | Não hoje | — | Reavaliar com site próprio | busca (aws.amazon.com) |

### Vercel

| Programa | Tipo | Valor | Exigências | Elegível? | Status | Próximo passo | Fonte |
|---|---|---|---|---|---|---|---|
| AI Gateway, crédito mensal — vercel.com/docs/ai-gateway/pricing | API | US$ 5 a cada 30 dias por time, começa depois do primeiro pedido; só parte dos modelos; some se comprar crédito | ter time na Vercel | **Sim** (time `glsmteste` já existe) | Não confirmado no painel | Gustavo abre vercel.com → AI Gateway, cria a chave e faz o primeiro pedido. É o caminho mais curto de todos | busca (docs da Vercel) |
| Vercel for Startups — vercel.com/startups/credits | Desconto | desconto no plano Pro; **não cobre** v0 nem AI Gateway | prova de vínculo com parceiro aprovado (aceleradora, fundo) | Não | — | — | busca (vercel.com) |

### Microsoft

| Programa | Tipo | Valor | Exigências | Elegível? | Status | Próximo passo | Fonte |
|---|---|---|---|---|---|---|---|
| Microsoft for Startups — microsoft.com/startups | API | créditos iniciais (valor não está na página; fala-se em US$ 200 a US$ 1.000), até US$ 5.000 com verificação de empresa, até US$ 150 mil com uso; inclui Azure OpenAI | startup com produto de software próprio; conta Microsoft pessoal nunca usada no Azure; verificação de empresa pro degrau de US$ 5 mil | Duvidoso: o Gustavo presta serviço de sites, não tem produto de software próprio | Não inscrito | Se o Gustavo tiver um produto de software em vista, vale tentar. Sem isso, a descrição não seria fiel | oficial (valores) + busca (critérios) |
| Azure, conta gratuita | API | US$ 200 por 30 dias (não conferido nesta rodada) | cartão | Sim, com cartão | Não ativado | Decisão do Gustavo | não conferido |

## Resumo de valores por status

- **Confirmado (saldo disponível):** nada.
- **Solicitado / em análise:** nada.
- **Ao alcance com login do Gustavo, sem cartão:** Vercel AI Gateway
  (US$ 5/mês), Gemini API grátis e NVIDIA build (sem valor em dinheiro).
- **Ao alcance, mas pede cartão ou pagamento (decisão do Gustavo):** AWS
  (até US$ 200), Google Cloud (US$ 300), Azure (US$ 200), xAI (US$ 150/mês
  depois de gastar US$ 5), OpenAI tokens diários (se o painel oferecer).
- **Condicionado a ter empresa, site ou projeto aberto:** AWS Activate
  (US$ 1.000), Microsoft for Startups (até US$ 5.000 no início), Google for
  Startups, Claude Startups (fechado), Codex for Open Source (até
  US$ 25 mil + 6 meses de Pro), Claude for Open Source (6 meses de plano).

Nenhum valor em reais.

## Pendências que dependem do Gustavo

1. Liberar a rede do ambiente pros sites oficiais (pedido feito em
   2026-11-17) e, se quiser que eu faça cadastros, conectar um computador
   com navegador logado.
2. Dizer se quer ampliar pra outros provedores (ex.: Groq, Mistral,
   OpenRouter, Cloudflare, GitHub Models). Sem resposta, sigo só nos oito.
3. Dizer se aceita programas que pedem cartão ou que usam os dados pra
   treino (xAI, OpenAI).
4. Informar CNPJ e site, se abrir: destrava a maior parte dos programas de
   startup.

## Rotina

- Semanal, segunda 16h17, fuso America/Sao_Paulo, nesta mesma sessão.
- Faz: lê este registro, confere se algo mudou nos programas da tabela
  (principalmente a reabertura do Claude Startups), procura ofertas novas
  dos oito provedores sem repetir busca já feita, acompanha pedidos e avisa
  de prazo. Mesmos limites: nada pago, nada de cartão, nada inventado.

## Buscas já feitas (não repetir)

2026-11-17: programas de crédito de OpenAI, Anthropic, xAI, Google (Gemini,
Cloud, Startups), NVIDIA (Inception, build), AWS (Activate, Free Tier),
Vercel (AI Gateway, Startups), Microsoft (Startups, Azure grátis); tokens
grátis da OpenAI por compartilhar dados; países elegíveis do programa da xAI.
