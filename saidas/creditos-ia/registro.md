# Créditos de IA e nuvem — registro

> Registro da busca por créditos de IA, nuvem e benefícios. Atualizado a cada
> rodada. Não guardar aqui senha, código, token nem chave de API.
> Foco autorizado: OpenAI, Anthropic, xAI, Google, NVIDIA, AWS, Vercel e
> Microsoft. Outros provedores só depois de o Gustavo autorizar.

**Última rodada:** 2026-11-17 (rodada 2, mesma data, outra sessão)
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
3. A rede do ambiente bloqueava os sites oficiais. O Gustavo liberou oito
   deles em 2026-11-17 e deu pra ler na fonte: Vercel, AWS, Azure e NVIDIA,
   além de claude.com e microsoft.com. Continuam sem abrir: openai.com
   (recusa robô, erro 403), ai.google.dev (recusado pelo proxy) e a página
   de compartilhamento de dados da xAI (não existe mais no endereço antigo,
   erro 404). Esses seguem marcados como "busca".

Resultado: **nenhuma inscrição enviada e nenhum crédito confirmado** nesta
rodada. O que saiu foi o mapa validado abaixo.

**Rodada 2 (2026-11-17):** continua sem computador conectado e sem acesso a
email, então de novo nada foi cadastrado. Novidades: a documentação da xAI
voltou a abrir (docs.x.ai) e foi lida inteira; ai.google.dev agora redireciona
pra aistudio.google.com, que a rede da sessão bloqueia; openai.com,
developers.openai.com e chatgpt.com seguem bloqueados. Claude Startups
conferido de novo na página oficial: continua fechado.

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
| Codex for Students | Plano | US$ 100 em créditos de Codex (relatado ativo em jul/2026, sem data de fim) | ser estudante | Depende: o Gustavo é estudante? | Não inscrito | Gustavo responde; se for, conferir em chatgpt.com/codex com o email da instituição | busca (terceiros, 2026-11-17) |
| Crédito mensal de API pra assinantes ChatGPT Pro/Business | API | até US$ 500/mês | ter ChatGPT Pro ou Business (plano pago) | Só se já assinar | — | Não assinar só por isso. Se o Gustavo já tiver Pro/Business, conferir em platform.openai.com → Billing | busca (terceiros, 2026-11-17) |
| Crédito de boas-vindas da API (US$ 5) | API | US$ 5 | conta nova | Incerto | — | Guias de 2026 dizem que muitas contas novas não recebem mais | busca (terceiros, 2026-11-17) |
| Créditos para startups | API | não publicado (fala-se em US$ 2.500 via investidor parceiro) | indicação de fundo parceiro | Não | — | — | busca |

### Anthropic

| Programa | Tipo | Valor | Exigências | Elegível? | Status | Próximo passo | Fonte |
|---|---|---|---|---|---|---|---|
| Claude Startups — claude.com/programs/startups | API | créditos de API (só na API direta, não vale em AWS/Google/Azure); até US$ 100 mil extras via fundo parceiro; até US$ 45 mil em ofertas de parceiros | fundadores em estágio inicial; página não lista critérios | Incerto (sem empresa) | **Fechado** (conferido de novo na rodada 2): "turma atual cheia, sem novas inscrições"; quem estava em análise foi recusado por email | Rotina confere se reabriu; dá pra assinar a newsletter Claude Startup pra saber da próxima turma | oficial |
| Claude for Open Source — claude.com/contact-sales/claude-for-oss | Plano | 6 meses grátis do plano mais alto do Claude (a página chama de "Claude Ultra"; guias falam em Max 20x). Vale pro uso do Claude e Claude Code, não é crédito de API | um destes: 500+ repositórios dependentes ou 200 mil downloads/mês; committer de fundação reconhecida; 100+ PRs aceitos em repositórios de terceiros em 12 meses; repositório com 20+ contribuidores externos; pontuação OpenSSF ≥ 0,4. Quem não encaixa pode pedir explicando o projeto | Não hoje | Não inscrito | Idem Codex: depende de projeto aberto | oficial |
| Crédito de boas-vindas da API (US$ 5) | API | US$ 5 | conta nova no Console | Não confirmado | — | Conferir no Console ao criar a conta | busca (terceiros) |

### xAI

| Programa | Tipo | Valor | Exigências | Elegível? | Status | Próximo passo | Fonte |
|---|---|---|---|---|---|---|---|
| Créditos por compartilhar dados | API | US$ 150/mês, não acumula (segundo cópias antigas) | ter gasto US$ 5 antes; adesão sem volta | Improvável | **Não consta mais na documentação oficial**: docs.x.ai/console/billing e a doc completa (llms-full.txt) lidas em 2026-11-17 não citam o programa; o painel só fala em código promocional e crédito pré-pago | Considerar encerrado, a menos que apareça no painel console.x.ai → Billing | oficial (ausência, rodada 2) |
| Crédito de cadastro US$ 25 | API | — | — | — | Relatado como encerrado em 2026-04-13 | — | busca |

### Google

| Programa | Tipo | Valor | Exigências | Elegível? | Status | Próximo passo | Fonte |
|---|---|---|---|---|---|---|---|
| Gemini API, camada gratuita — aistudio.google.com | Grátis | sem valor em dinheiro; limites por minuto/dia que mudam sem aviso (guias falam em cortes de 50% a 90% em dez/2025; em out/2026 cobria modelos Flash, Flash-Lite e Gemma, imagem e vídeo só pagos) | conta Google; sem cartão | **Sim** | Não ativado (precisa login do Gustavo) | Gustavo entra no AI Studio e cria a chave | busca (ai.google.dev) |
| Google Cloud, teste grátis — cloud.google.com/free | API | US$ 300 por 90 dias | cartão pra verificação; nunca ter sido cliente pago. **Não paga** Gemini API do AI Studio (guias: excluída pra contas abertas depois de 2026-03-02) nem modelos de parceiros (Claude no Vertex) | Sim, com cartão | Não ativado | Decisão do Gustavo (pede cartão) | busca (cloud.google.com) |
| Google for Startups Cloud — cloud.google.com/startup | API | até US$ 200 mil (US$ 350 mil para IA com investidor), 2 anos | empresa, domínio próprio; trilha de IA exige investidor | Não | — | Reavaliar se abrir CNPJ e site | busca (página oficial citada) |

### NVIDIA

| Programa | Tipo | Valor | Exigências | Elegível? | Status | Próximo passo | Fonte |
|---|---|---|---|---|---|---|---|
| Developer Program + build.nvidia.com | Grátis | acesso gratuito aos modelos do catálogo para protótipo (guias falam em 1.000 créditos; a NVIDIA fala em limite de uso) | cadastro grátis | **Sim** | Não ativado | Gustavo cria a conta em build.nvidia.com | busca (fórum NVIDIA) |
| Inception | Desconto | descontos e créditos via parceiros | empresa constituída, site, 1 desenvolvedor, menos de 10 anos (critérios vêm de guias; a página oficial só lista os benefícios: ferramentas, treinamento, preço preferencial e ofertas de parceiros) | Não | — | Reavaliar com CNPJ e site | oficial (benefícios) + busca (critérios) |

### AWS

| Programa | Tipo | Valor | Exigências | Elegível? | Status | Próximo passo | Fonte |
|---|---|---|---|---|---|---|---|
| Free Tier para conta nova — aws.amazon.com/free | API | US$ 100 na criação + até US$ 100 por 5 atividades (US$ 20 cada, uma é usar o Bedrock); plano grátis dura 6 meses ou até acabar o crédito, sem cobrança até virar plano pago | ser cliente novo (quem já teve conta AWS fica de fora); a AWS diz que a maioria dos cadastros novos não pede forma de pagamento; crédito vence em 6 meses e a conta é suspensa no fim do plano grátis | Sim, se nunca teve conta AWS | Não ativado | Gustavo cria a conta escolhendo o plano grátis | oficial |
| Activate Founders — aws.amazon.com/startups/credits | API | US$ 1.000 (até US$ 5.000); vale em modelos de terceiros no Bedrock, incluindo Claude | antes da série B, fundada há menos de 10 anos, **conta AWS no plano pago** (com cartão), sem crédito Activate anterior; o formulário pede produto, estágio e perfil da empresa; resposta em 5 a 10 dias úteis | Não hoje | — | Reavaliar com site e empresa. Atenção: usar o plano pago encerra o plano grátis acima | oficial |

### Vercel

| Programa | Tipo | Valor | Exigências | Elegível? | Status | Próximo passo | Fonte |
|---|---|---|---|---|---|---|---|
| AI Gateway, crédito mensal — vercel.com/docs/ai-gateway/pricing | API | US$ 5 a cada 30 dias por time, começa depois do primeiro pedido; só parte dos modelos; some se comprar crédito | ter time na Vercel | **Sim** (time `glsmteste` já existe) | Não confirmado no painel | Gustavo abre vercel.com → AI Gateway, cria a chave e faz o primeiro pedido. É o caminho mais curto de todos | oficial |
| Vercel for Startups — vercel.com/startups/credits | Desconto | desconto no plano Pro; **não cobre** v0 nem AI Gateway | prova de vínculo com parceiro aprovado (aceleradora, fundo) | Não | — | — | busca (vercel.com) |

### Microsoft

| Programa | Tipo | Valor | Exigências | Elegível? | Status | Próximo passo | Fonte |
|---|---|---|---|---|---|---|---|
| Microsoft for Startups — microsoft.com/startups | API | créditos iniciais (valor não está na página; fala-se em US$ 200 a US$ 1.000), até US$ 5.000 com verificação de empresa, até US$ 150 mil com uso; inclui Azure OpenAI | startup com produto de software próprio; conta Microsoft pessoal nunca usada no Azure; verificação de empresa pro degrau de US$ 5 mil | Duvidoso: o Gustavo presta serviço de sites, não tem produto de software próprio | Não inscrito | Se o Gustavo tiver um produto de software em vista, vale tentar. Sem isso, a descrição não seria fiel | oficial (valores) + busca (critérios) |
| Azure, conta gratuita | API | US$ 200 por até 30 dias; depois precisa passar pro pagamento por uso pra continuar | só cliente novo do Azure; cartão no cadastro (a página garante que não cobra durante o teste) | Sim, com cartão | Não ativado | Decisão do Gustavo | oficial |

## Resumo de valores por status

- **Confirmado (saldo disponível):** nada (rodadas 1 e 2).
- **Solicitado / em análise:** nada.
- **Ao alcance com login do Gustavo, sem cartão:** Vercel AI Gateway
  (US$ 5/mês), Gemini API grátis e NVIDIA build (sem valor em dinheiro).
- **Ao alcance com cadastro novo, em geral sem cartão:** AWS Free Tier
  (US$ 100 na hora, até US$ 200, vence em 6 meses).
- **Ao alcance, mas pede cartão ou pagamento (decisão do Gustavo):** Google
  Cloud (US$ 300), Azure (US$ 200), OpenAI tokens diários (se o painel
  oferecer). xAI (US$ 150/mês) saiu da lista: não consta mais na doc oficial.
- **Condicionado a ter empresa, site ou projeto aberto:** AWS Activate
  (US$ 1.000), Microsoft for Startups (até US$ 5.000 no início), Google for
  Startups, Claude Startups (fechado), Codex for Open Source (até
  US$ 25 mil + 6 meses de Pro), Claude for Open Source (6 meses de plano).

Nenhum valor em reais.

## Pendências que dependem do Gustavo

1. Se quiser que eu faça os cadastros, conectar um computador com
   navegador logado (Remote Control no app Claude do computador). Sem isso
   não consigo confirmar email nem entrar nos painéis.
2. Dizer se quer ampliar pra outros provedores (ex.: Groq, Mistral,
   OpenRouter, Cloudflare, GitHub Models). Sem resposta, sigo só nos oito.
3. Dizer se aceita programas que pedem cartão ou que usam os dados pra
   treino (xAI, OpenAI).
4. Informar CNPJ e site, se abrir: destrava a maior parte dos programas de
   startup.
5. (rodada 2) Responder: é estudante? Já assina ChatGPT Pro ou Business?
   Cada um destrava uma linha da OpenAI.
6. (rodada 2) Pra eu ler a página oficial do Gemini, liberar
   aistudio.google.com na rede do ambiente.

## Rotina

- Semanal, segunda 16h17, fuso America/Sao_Paulo, nesta mesma sessão.
- A rotina lê a branch `ccr-da116213-g0pk5h`. A rodada 2 foi feita em outra
  sessão, na branch `ccr-4e871ea7-s68cwg`, e foi trazida pra cá em
  2026-11-17. Rodadas futuras feitas em outra sessão também precisam vir
  pra esta branch.
- Faz: lê este registro, confere se algo mudou nos programas da tabela
  (principalmente a reabertura do Claude Startups), procura ofertas novas
  dos oito provedores sem repetir busca já feita, acompanha pedidos e avisa
  de prazo. Mesmos limites: nada pago, nada de cartão, nada inventado.

## Buscas já feitas (não repetir)

2026-11-17: programas de crédito de OpenAI, Anthropic, xAI, Google (Gemini,
Cloud, Startups), NVIDIA (Inception, build), AWS (Activate, Free Tier),
Vercel (AI Gateway, Startups), Microsoft (Startups, Azure grátis); tokens
grátis da OpenAI por compartilhar dados; países elegíveis do programa da xAI.

2026-11-17 (rodada 2): doc completa da xAI (créditos, compartilhamento de
dados); camada grátis do Gemini em 2026; créditos grátis da OpenAI pra
desenvolvedores novos em 2026 (Codex for Students, crédito Pro/Business,
US$ 5 de boas-vindas); status do Claude Startups.
