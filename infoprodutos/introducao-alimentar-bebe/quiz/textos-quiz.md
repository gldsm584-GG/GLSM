# Quiz da página de vendas: textos

Rascunho para o Gustavo aprovar. Nada foi construído ainda.

**Nome do kit:** Da Panela pro Pratinho. Ofertas: Kit Completo (R$ 47) e Kit Essencial (R$ 19,90), desde 2026-11-10 (antes R$ 27 e R$ 12,90).

**Como funciona:** abertura → 5 perguntas → carregando (3 segundos) → página de vendas, com o topo montado a partir das respostas.

---

## 1. Abertura

**Imagem (2026-11-10, a pedido do Gustavo):** a capa do kit, com a mãe no fogão e o bebê no cadeirão. No celular entra a versão quadrada (`img/capa-ebook-quadrada.webp`, da miniatura da Wiapy) e no computador a capa em pé inteira (`img/capa-ebook.webp`). Antes era a foto do pratinho na toalha xadrez. O topo de quem entra direto (`?direto=1`) também passou a usar a capa, do mesmo jeito (quadrada no celular, em pé no computador). A linha com o nome do kit em cima do título saiu, porque o nome já está na capa.

**Título:** Vamos começar a introdução alimentar do bebê? *(antes: "Como está a alimentação do bebê hoje?", trocado em 2026-11-10 a pedido do Gustavo)*

**Texto:** Responda 5 perguntas rápidas e veja o que oferecer na fase do bebê e como o kit ajuda no que mais pesa para você.

**Botão:** Começar

**Letra pequena:** Leva menos de 1 minuto. Sem cadastro.

---

## 2. As perguntas

As perguntas 2, 3 e 4 mostram uma frase depois da resposta, com o botão **Continuar**, para dar tempo de ler. As perguntas 1 e 5 passam direto.

### Pergunta 1: Quantos meses tem o bebê?

- Ainda não fez 6 meses
- 6 meses
- 7 a 8 meses
- 9 a 11 meses
- 1 a 2 anos

*Quem marca "Ainda não fez 6 meses" pula a pergunta 2 e o quiz fica com 4 perguntas.*

### Pergunta 2: Como está a alimentação hoje?

| Opção | Frase que aparece |
|---|---|
| Ainda não começou (bebê de 6 meses) | Por volta dos 6 meses o bebê começa a receber outros alimentos. Sentar com pouco apoio e mostrar interesse pela comida são alguns dos sinais de que ele está pronto. |
| Ainda não começou (7 meses ou mais) | Se o bebê já passou dos 6 meses e ainda não começou, vale conversar com o pediatra. O guia de início mostra por onde começar. |
| Come pouco | Cada criança tem o seu apetite, e as quantidades são só uma referência. Conhecer os sinais de fome e de saciedade ajuda a oferecer sem forçar. |
| Come sempre as mesmas coisas | Na correria, é fácil repetir os mesmos pratos. São até 300 receitas para variar sem precisar inventar cada refeição. |
| Come bem | Que bom! Conforme a idade avança, a textura e a quantidade mudam, e o kit acompanha até os 2 anos. |

### Pergunta 3: O que mais te preocupa?

| Opção | Frase que aparece |
|---|---|
| Engasgo | O engasgo é um reflexo de proteção e, na maioria das vezes, o bebê resolve sozinho. O importante é saber quando é reflexo, quando é obstrução e o que fazer em cada caso. |
| Não saber o que dar | Decidir o que fazer todo dia cansa. No cardápio do kit completo, a semana já vem pensada, com a lista do que comprar. |
| Quantidade | Cada idade tem uma textura e uma quantidade de referência, mas cada bebê tem o seu apetite. Não é preciso seguir à risca. |
| Recusa (bebê de 7 meses ou mais) | A aceitação vem com a repetição: pode levar de 8 a 10 vezes ou mais. Não é preciso forçar, dá para esperar alguns dias e oferecer de novo, em outro preparo. |
| Recusa (até 6 meses) | Aos 6 meses, cuspir pode ser só o movimento de língua que ele ainda tem, e não recusa. E a aceitação vem com a repetição: pode levar de 8 a 10 vezes ou mais. |

### Pergunta 4: Quanto tempo você tem para cozinhar por dia?

`{N}` vem da fase do bebê (tabela na seção 4).

| Opção | Frase que aparece |
|---|---|
| Menos de 30 minutos | No kit completo, nessa fase são {N} receitas de até 30 minutos, parte delas contando com arroz e feijão já prontos. E a porção do bebê pode sair da comida da casa, sem fazer duas comidas. |
| De 30 minutos a 1 hora | Dá para cozinhar uma vez e guardar em porções de uma refeição. E a porção do bebê pode sair da comida da casa, sem fazer duas comidas. |
| Mais de 1 hora | Dá para explorar as receitas dessa fase com calma. E a porção do bebê pode sair da comida da casa, sem fazer duas comidas. |

### Pergunta 5: O que ajudaria mais agora?

- Cardápio pronto
- Receitas novas
- Saber o que é seguro

---

## 3. Tela de carregamento

Três linhas, uma por segundo. Não passar de 3 segundos.

1. Separando as receitas de {FASE}...
2. Encontrando os cardápios dessa idade...
3. Pronto!

*Para quem marcou "Ainda não fez 6 meses", a linha 1 é: Separando as primeiras receitas...*

---

## 4. Topo da página de vendas

### 4.1 O que ela respondeu

**Título:** Pelo que você respondeu:

| Resposta | Frase |
|---|---|
| Idade | O bebê tem {FASE}. *(ou: O bebê ainda não fez 6 meses.)* |
| Não começou | A alimentação ainda não começou. |
| Come pouco | Hoje ele come pouco. |
| Mesmas coisas | Hoje ele come sempre as mesmas coisas. |
| Come bem | Hoje ele come bem. |
| Engasgo | O que mais te preocupa é o engasgo. |
| Não saber | O que mais te preocupa é não saber o que dar. |
| Quantidade | O que mais te preocupa é a quantidade. |
| Recusa | O que mais te preocupa é a recusa. |
| Tempo | Você tem menos de 30 minutos / de 30 minutos a 1 hora / mais de 1 hora para cozinhar por dia. |

**Fecho:** Veja como o kit ajuda nisso.

### 4.2 A fase do bebê

| Fase | Textura | Quantidade por refeição (referência) | Comida | Receitas no completo | Até 30 min no completo | Fotos |
|---|---|---|---|---|---|---|
| 6 meses | Separados e bem amassados com garfo, sem liquidificar nem peneirar | 2 a 3 colheres de sopa | Fruta nos lanches e comida no almoço | 50 | 49 | 003, 032, 049 |
| 7 a 8 meses | Menos amassado ou bem picado | 3 a 4 colheres de sopa | Fruta nos lanches, comida no almoço e no jantar | 70 | 55 | 058, 093, 108 |
| 9 a 11 meses | Picado, na consistência da família, com a carne desfiada | 4 a 5 colheres de sopa | Fruta nos lanches, comida no almoço e no jantar | 80 | 64 | 162, 168, 182 |
| 1 a 2 anos | Pedaços maiores, como a família | 5 a 6 colheres de sopa | Café e lanches com fruta, cereal ou raiz, comida no almoço e no jantar | 100 | 81 | 224, 260, 267 |

**Título:** O que muda na fase de {FASE}

**Linha final (até 11 meses):** No kit completo, são {TOTAL} receitas e 4 semanas de cardápio para essa idade. Você começa pela fase do bebê, e o kit acompanha até os 2 anos.

**Linha final (1 a 2 anos):** Nessa idade, você usa a parte de 1 a 2 anos: no kit completo, são 100 receitas e 4 semanas de cardápio.

**Quem marcou "Ainda não fez 6 meses":**

> **Antes dos 6 meses, o momento é de se preparar**
>
> Por volta dos 6 meses o bebê começa a receber outros alimentos além do leite materno. Antes disso, só com orientação do pediatra.
>
> Com o kit, você chega nessa fase sabendo o que observar, o que vai no prato e o que comprar. Veja as primeiras receitas que você vai usar.

*Mostra as fotos da fase de 6 meses.*

### 4.3 O que mais te preocupa

| Dor | Título | Texto |
|---|---|---|
| Engasgo | Para o medo do engasgo: saber o que observar e o que fazer | O guia de Segurança mostra a diferença entre reflexo e obstrução, o que fazer em cada caso e como cortar cada alimento. Você pode imprimir a página de emergência e deixar na geladeira. As receitas de pegar com a mão evitam rodelas e bolinhas. Ler não substitui um curso de primeiros socorros, e o próprio guia recomenda fazer um. |
| Não saber o que dar | Para não ter que decidir todo dia | O kit completo traz 4 semanas de cardápio para a fase de {FASE}, com o que oferecer em cada dia e a lista de compras de cada semana. O número ao lado de cada prato é o número da receita. |
| Quantidade | Para saber quanto oferecer em cada idade | O guia de início traz a textura e a quantidade de referência de cada idade e os sinais de fome e de saciedade, para você oferecer quando o bebê mostrar fome e parar quando ele mostrar que está satisfeito. |
| Recusa | Para quando o bebê não quer | O guia de início explica o que fazer quando o bebê recusa: oferecer de novo depois de alguns dias, mudar o preparo (cozido, assado, ralado, em pedaços para pegar com a mão) e não forçar. No kit completo, são {TOTAL} receitas na fase para variar. |

### 4.4 O tempo para cozinhar

| Resposta | Texto |
|---|---|
| Menos de 30 minutos | Com pouco tempo: no kit completo, {N} receitas dessa fase ficam prontas em até 30 minutos, parte delas com arroz e feijão já prontos. |
| De 30 minutos a 1 hora | Com tempo contado: o guia de início mostra como guardar e congelar em porções de uma refeição. |
| Mais de 1 hora | Com mais tempo: dá para explorar as receitas da fase com calma. |

**Para todas:** O kit mostra como tirar a porção do bebê da panela da família, antes de acertar o sal. Você não precisa fazer duas comidas.

### 4.5 Comece por aqui

| Resposta | Texto |
|---|---|
| Cardápio pronto | **Comece por aqui:** os cardápios da fase de {FASE}, no kit completo. |
| Receitas novas | **Comece por aqui:** as receitas da fase de {FASE}. |
| Saber o que é seguro | **Comece por aqui:** o guia de Segurança, com o que fazer em caso de engasgo e alergia. |

---

## 5. O que vem no kit

**Título:** Abre no celular, escolhe pela foto e cozinha
**Linha abaixo:** Não é para ler do começo ao fim. Cada receita ocupa uma página, com a foto do prato, e cada guia tem de 6 a 7 páginas.

A palavra "PDF" só aparece na dúvida "Como recebo o kit?" (2026-11-09): ela passa a ideia de leitura longa, e o que vende é o uso rápido. Se o número de páginas de um guia mudar, conferir esta linha e o card do Guia de início.

Os textos são iguais para todas. A **ordem** muda conforme a dor, e o card que combina com a pergunta 5 ganha a etiqueta **"O que você pediu"**.

**Receitas por idade: 300 no kit completo, 150 no kit menor**
Separadas por fase, uma por página: a foto do prato, os ingredientes em medida caseira e o modo de preparo. Inclui receitas para pegar com a mão.

**Cardápios e listas de compras (só no kit completo)**
16 semanas prontas, 4 para cada idade. Cada semana tem o que oferecer em cada dia e a lista de compras.

**Guia de início (nos dois kits)**
O começo em 6 páginas. Quando começar, o que vai no prato, textura e quantidade por idade, o que não oferecer até os 2 anos, o que fazer quando o bebê recusa, como guardar e congelar.

**Finger foods e BLW (só no kit completo)**
Como cortar em cada idade, com ilustrações do tamanho e do formato certos, o que são finger foods, como funciona o método BLW, o que dizem as orientações oficiais e como combinar colher e mão no dia a dia.

**Segurança (nos dois kits)**
Reflexo ou obstrução, o que fazer em cada caso, sinais de alergia e como cortar cada alimento. Você pode imprimir a página de emergência e deixar na geladeira.

| Dor | Ordem dos cards |
|---|---|
| Engasgo | Segurança, Finger foods e BLW, Guia de início, Cardápios, Receitas |
| Não saber o que dar | Cardápios, Receitas, Guia de início, Finger foods e BLW, Segurança |
| Quantidade | Guia de início, Cardápios, Receitas, Finger foods e BLW, Segurança |
| Recusa | Guia de início, Finger foods e BLW, Receitas, Cardápios, Segurança |

**Topo de quem entra direto (`?direto=1`), entre a linha de baixo do título e o botão (2026-11-10):** três números, com "No Kit Completo" embaixo:
- **300** receitas com foto
- **16** semanas de cardápio
- **3** guias ilustrados

### 5.1 Como o kit é feito (2026-11-10)

**Sobretítulo:** Como o kit é feito
**Título:** Do amassadinho ao pedacinho
**Linha abaixo:** Cada fase tem a textura que o Guia Alimentar indica para a idade, e a foto de cada receita mostra como o prato fica.

Quatro fotos do kit, uma por fase, com a etiqueta na cor da fase (as mesmas fotos e texturas da faixa do Guia de início):
- 6 meses: Bem amassado com garfo (receita 003)
- 7 a 8 meses: Menos amassado (058)
- 9 a 11 meses: Picado (162)
- 1 a 2 anos: Em pedaços, como a família (224)

Embaixo, três quadros (o de "Textura de cada idade" saiu, porque virou as fotos):
- **Sai da panela da família:** Você separa a porção do bebê antes de acertar o sal, sem fazer duas comidas.
- **Colher e mão juntos:** Comida na colher e receitas para pegar com a mão, no ritmo do bebê.
- **Medidas caseiras:** Colher de sopa, colher de chá e unidade. Sem balança.

### 5.2 O cardápio por dentro (2026-11-10, logo antes da oferta)

**Sobretítulo:** Só no Kit Completo
**Título:** A semana já vem pronta
**Linha abaixo:** São 16 semanas de cardápio, 4 para cada idade, montadas com as receitas do kit. Você abre o dia e já sabe o que oferecer em cada refeição.

Um dia de verdade do PDF, em texto (Semana 1 de 6 meses, Segunda):
- Lanche da manhã: Manga e banana amassadinhas (nº 031)
- Almoço: Pratinho de arroz, feijão, abóbora e frango (nº 001)
- Lanche da tarde: Banana amassadinha (nº 032)
- Com a mão: Tirinhas macias de batata-doce (nº 041)

Ao lado, as duas páginas da semana 1 (`pg-cardapio` e `pg-lista`), com as legendas "A semana inteira numa página" e "E a lista de compras da semana". Se o cardápio for remontado, conferir se esse dia continua igual.

---

## 6. A oferta

Conteúdo definido pelo Gustavo em 2026-11-09. "Kit Essencial" é só sugestão para o de 150 receitas.

**Título:** Escolha como quer começar

**Frase acima dos cards (só para quem marcou "Não saber o que dar" ou "Cardápio pronto"):** O cardápio pronto, com a lista de compras de cada semana, vem no kit completo.

Cada card começa com a capa quadrada do próprio kit (2026-11-10, a pedido do Gustavo): `img/capa-ebook-quadrada.webp` no Completo (etiqueta verde) e `img/capa-essencial-quadrada.webp` no Essencial (etiqueta terracota), as mesmas miniaturas da Wiapy.

**Kit Completo: R$ 47** *(card em destaque, vem primeiro)*
Sem etiqueta em cima do card (tirada em 2026-11-09, a pedido do Gustavo).
Logo abaixo do preço (2026-11-10): Menos de R$ 3 por semana de cardápio *(R$ 47 ÷ 16 semanas = R$ 2,94; se o preço mudar, refazer a conta)*
- 300 receitas, de 6 meses a 2 anos
- 16 semanas de cardápio
- Lista de compras de cada semana
- Guia de finger foods e BLW
- Guia de início
- Guia de Segurança

Botão: Quero o kit completo

**Kit Essencial: R$ 19,90**
- 150 receitas, de 6 meses a 2 anos
- Guia de início
- Guia de Segurança

A folha da geladeira (a página "Em caso de engasgo ou alergia grave") não entra na lista da oferta; aparece só como sugestão de uso nos cards e na dúvida "Posso imprimir?" (2026-11-09).

Botão: Quero o kit essencial

**Abaixo dos cards:** o quadro da garantia e a letra pequena (a linha "Por R$ 14,10 a mais..." foi tirada em 2026-11-09, a pedido do Gustavo).

**Quadro da garantia (2026-11-10):** selo redondo "7 dias" e o texto: **Garantia de 7 dias.** Se não gostar do kit, peça o reembolso em até 7 dias depois da compra e o valor volta para você. *(O Gustavo ainda não confirmou a garantia, mas o arrependimento em 7 dias já vale por lei na compra pela internet, CDC art. 49, e o checkout do Natal Mágico já mostra o mesmo selo.)*

**Letra pequena:** Pagamento único. Chega no seu e-mail e abre no celular.

---

## 7. Texto fixo no fim da página

> Material informativo. Não substitui o acompanhamento do pediatra. Bebês com alergia, prematuros ou com alguma condição de saúde precisam de orientação individual.
>
> Baseado no Guia Alimentar do Ministério da Saúde e nas orientações da Sociedade Brasileira de Pediatria. Este material não é oficial nem foi feito por esses órgãos. Imagens ilustrativas geradas por IA.

Embaixo, os links "Refazer as perguntas" e "Política de privacidade" (2026-11-10). A política fica em `pagina-de-venda/politica-de-privacidade.html`, adaptada da página das frutíferas para a Wiapy e o quiz (as respostas ficam só no navegador e o Pixel recebe só a etapa, sem as respostas). **Antes de publicar, trocar `[E-MAIL DE CONTATO]` (2 vezes) pelo e-mail que o Gustavo escolher.**

---

## 8. Exemplo montado

*Bebê de 7 a 8 meses, come sempre as mesmas coisas, preocupação com engasgo, menos de 30 minutos, quer cardápio pronto.*

> **Pelo que você respondeu:**
> - O bebê tem 7 a 8 meses.
> - Hoje ele come sempre as mesmas coisas.
> - O que mais te preocupa é o engasgo.
> - Você tem menos de 30 minutos para cozinhar por dia.
>
> Veja como o kit ajuda nisso.
>
> **O que muda na fase de 7 a 8 meses**
> Textura: menos amassado ou bem picado. Quantidade de referência: 3 a 4 colheres de sopa por refeição. Fruta nos lanches, comida no almoço e no jantar.
> *(fotos 058, 093 e 108)*
> No kit completo, são 70 receitas e 4 semanas de cardápio para essa idade. Você começa pela fase do bebê, e o kit acompanha até os 2 anos.
>
> **Para o medo do engasgo: saber o que observar e o que fazer**
> O guia de Segurança mostra a diferença entre reflexo e obstrução, o que fazer em cada caso e como cortar cada alimento. Você pode imprimir a página de emergência e deixar na geladeira. As receitas de pegar com a mão evitam rodelas e bolinhas. Ler não substitui um curso de primeiros socorros, e o próprio guia recomenda fazer um.
>
> **Com pouco tempo:** no kit completo, 55 receitas dessa fase ficam prontas em até 30 minutos, parte delas com arroz e feijão já prontos.
> O kit mostra como tirar a porção do bebê da panela da família, antes de acertar o sal. Você não precisa fazer duas comidas.
>
> **Comece por aqui:** os cardápios da fase de 7 a 8 meses, no kit completo.

---

## 9. Cuidados usados nestes textos

- Nada de selo "mais vendido" ou preço riscado: ainda não há vendas e os preços são os reais.

- Texto sempre com "você" e "o bebê", porque quem responde pode ser mãe, pai ou avó.
- As respostas voltam como "Pelo que você respondeu", porque foi ela quem contou. No anúncio não vale afirmar nada sobre quem lê (regra da Meta, seção 2 do `estrutura.md`).
- Nada de "plano personalizado": o kit é o mesmo para todas, o que muda é por onde começar.
- Sem promessa de resultado, sem depoimento, sem número de compradores e sem citar nutricionista.
- Toda afirmação sobre bebê saiu do Guia de início e do guia de Segurança, que já têm as fontes (Ministério da Saúde e SBP).
- Contagem de receitas tirada dos arquivos em 2026-11-09. Se alguma receita mudar, conferir de novo.
