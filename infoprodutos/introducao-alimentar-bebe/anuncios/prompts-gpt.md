# Anúncios de imagem do Da Panela pro Pratinho no GPT

Versão de 2026-11-12. Substitui a "escada de dúvidas" de 11/11 (A a E, apagada em 12/11), que o Gustavo achou
"muito sem sentido, sem direção". Agora **todo anúncio fala direto do produto**, no modelo do Natal Mágico: título
sobre o kit, o kit aparecendo (tablet ou celular com a capa, páginas, pratinhos), tudo o que vem nele escrito e selo
de preço. São 8: os 01 a 06 vendem o Kit Completo (R$ 47) e os 07 e 08 vendem o Kit Essencial (R$ 19,90).
Desde 12/11 cena de IA com mãe e bebê está liberada nos anúncios.

## Como gerar

1. Uma conversa nova no ChatGPT para cada anúncio. Cole o prompt (sem anexo).
2. A tela do tablet ou do celular sai **verde chapada**, de propósito: a capa real entra por código, com
   `G:\ferramentas\anuncios\encaixar_tela.py` (o GPT sem anexo inventa a capa, foi o erro de 11/11):
   ```
   python G:\ferramentas\anuncios\encaixar_tela.py anuncio-NN-tema-original.png anuncio-NN-tema.png --tela ..\wiapy\gpt\capa-mae-completo.png
   ```
   Essencial: `--tela ..\wiapy\gpt\capa-mae-essencial.png`. Página de receita no celular (05):
   `--modo pilha --tela ..\pagina-de-venda\img\rec-003.webp,..\pagina-de-venda\img\rec-049.webp`.
   Python com Pillow, numpy e scipy: `G:\ferramentas\chatterbox-ptbr\.venv\Scripts\python.exe`.
3. Confira cada letra e cada número. Se errar, peça na mesma conversa: "Corrija só o texto X, sem mudar mais nada".
4. Em `anuncios/imagens/` ficam só os finais (1080x1350 e `-stories` 1080x1920). O `-original.png` do GPT e o
   `-com-capa-original.png` que o script gera são de trabalho: apagar depois de conferir. Pra refazer, baixar de novo
   da conversa do GPT.
5. Versão 9:16 (stories e reels), na mesma conversa de cada anúncio:
   ```
   Agora faça a mesma arte no formato vertical 9:16 (stories e reels), com a mesma cena, os mesmos textos escritos exatamente iguais e a tela do tablet ainda toda verde puro chapado (#00FF00), sem nada na frente dela. Reorganize pra caber no vertical: deixe livres de texto e de selo os 13% de cima e os 22% de baixo da imagem (ali só cenário, porque a interface dos stories cobre essas partes), e nenhum texto a menos de 8% das laterais.
   ```
   O GPT entrega 941x1672 (quase 9:16); o script acerta pra 1080x1920 com `--tamanho 1080x1920`. Salve com
   `-stories` no fim (`anuncio-NN-tema-stories.png`).

## O que vem em cada kit (escrever tudo, sempre)

- **Kit Completo, R$ 47:** 300 receitas por idade (4 PDFs), cardápio de 16 semanas com lista de compras, Guia de
  início, guia de Segurança e guia de Finger foods e BLW (os 3 guias).
- **Kit Essencial, R$ 19,90:** 150 receitas por idade, Guia de início e guia de Segurança.

## Regras de todo prompt

- Textos exatamente como estão, e nenhum outro.
- Sem promessa de resultado, sem "nutricionista" ou "Dra.", sem estrelas, sem preço riscado, sem "de/por" e sem "grátis".
- Sem mamadeira, chupeta ou lata de fórmula.
- Comida só do jeito do kit: sem açúcar, mel, saleiro, tempero pronto, embutido, biscoito, salgadinho ou suco.
- Bebê sempre sentado reto, com o cinto do cadeirão, e um adulto do lado.
- Mãe e bebê iguais aos da capa: mãe de cabelo castanho-escuro preso, camiseta branca e avental bege; bebê de
  camiseta verde-clara num cadeirão branco.

---

## 01 · 300 receitas num kit só (Completo)

Salvar como `anuncio-01-300-receitas-num-kit.png`. Modelo: anúncio 03 do Natal Mágico.

```
Crie um anúncio de Instagram, formato vertical 4:5, foto realista com acabamento caprichado: luz natural suave, tons de creme, verde-sálvia e terracota. Título numa letra serifada bem grossa e elegante (estilo Fraunces), com uma sombra leve.

A cena, vista de cima, sobre uma mesa de madeira clara:
- No centro, um tablet deitado na vertical, de moldura preta fina. A TELA DO TABLET É TODA VERDE PURO CHAPADO (#00FF00, verde-limão de chroma key), uniforme, sem nenhum desenho, texto, ícone, reflexo ou brilho.
- À esquerda do tablet, uma pilha de páginas impressas de receita, uma por cima da outra e um pouco abertas em leque; cada página tem uma foto grande de um pratinho de bebê no alto (purê de abóbora; arroz, feijão e cenoura amassados; frango desfiado com legumes) e linhas de texto pequenas e ilegíveis embaixo. Uma etiqueta de papel kraft com barbante sobre a pilha.
- À direita, em cima, uma folha impressa de cardápio da semana: uma tabela com 7 colunas, fotinhos de pratos e linhas ilegíveis. Uma etiqueta kraft sobre ela.
- À direita, embaixo, uma lista de compras impressa com quadradinhos de marcar e linhas ilegíveis. Uma etiqueta kraft sobre ela.
- Embaixo, à esquerda, três livretos impressos empilhados com capas em verde-sálvia, terracota e creme, sem texto legível. Uma etiqueta kraft sobre eles.
- Completando: um pratinho de silicone verde-sálvia com purê de abóbora e uma colherinha, um raminho de folhas verdes e um pano xadrez verde e branco na borda.

Textos, escritos exatamente assim, e mais nenhum outro texto na imagem:
- Título no alto, em 2 linhas: "300 receitas pro bebê" (terracota) e "num kit só" (verde-oliva)
- Etiqueta da pilha de receitas: "300 receitas por idade"
- Etiqueta do cardápio: "16 semanas de cardápio"
- Etiqueta da lista: "Lista de compras"
- Etiqueta dos livretos: "3 guias"
- Selo arredondado terracota no canto de baixo à direita, com letras brancas, em 2 linhas: "Tudo isso por" (menor) e "R$ 47" (bem grande)

Regras:
- Escreva os textos exatamente como estão, sem mudar, tirar ou acrescentar palavra, número ou acento.
- A tela do tablet fica verde chapada: vou colocar a capa depois.
- Sem pessoas, sem marca ou logotipo, sem estrelas de avaliação, sem preço riscado, sem a palavra "grátis".
- Comida de bebê caseira e simples: sem açúcar, mel, saleiro, tempero pronto, embutido, biscoito, salgadinho ou suco. Sem mamadeira e sem chupeta.
- Nenhum texto encostando nas bordas.
```

**Texto principal (Meta):** São 300 receitas para o bebê, separadas por idade, de 6 meses a 2 anos, cada uma com
foto do prato e medida caseira. Vêm junto o cardápio de 16 semanas com a lista de compras de cada semana e 3 guias:
de início, de segurança e de finger foods e BLW. Tudo chega no e-mail e abre no celular, por R$ 47.
**Título:** 300 receitas pro bebê por R$ 47

---

## 02 · O que dar pro bebê de 6 meses a 2 anos? (Completo)

Salvar como `anuncio-02-o-que-dar-por-idade.png`.

```
Crie um anúncio de Instagram, formato vertical 4:5, foto realista com acabamento caprichado: luz natural suave de manhã, fundo creme claro de cozinha, tons de creme, verde-sálvia e terracota. Título numa letra serifada bem grossa e elegante (estilo Fraunces).

A cena, sobre uma bancada de madeira clara:
- Ao fundo, no meio, um tablet em pé num suporte de madeira, na vertical, de moldura preta fina. A TELA DO TABLET É TODA VERDE PURO CHAPADO (#00FF00, verde-limão de chroma key), uniforme, sem nenhum desenho, texto, ícone, reflexo ou brilho.
- Na frente, quatro pratinhos de bebê em fila, alternando verde-sálvia e creme, com a mesma comida caseira (arroz, feijão, abóbora e frango) em texturas diferentes: o primeiro bem amassado, quase um purê; o segundo menos amassado; o terceiro picadinho; o quarto em pedacinhos. Na frente de cada pratinho, uma plaquinha de papel kraft em pé.
- Folhas verdes e um pano de linho verde-sálvia nos cantos.

Textos, escritos exatamente assim, e mais nenhum outro texto na imagem:
- Título no alto, em 2 linhas: "O que dar pro bebê" (terracota) e "de 6 meses a 2 anos?" (verde-oliva)
- Logo abaixo do título, numa faixa creme com borda tracejada verde-oliva e letras verde-oliva: "300 receitas + 16 semanas de cardápio + lista de compras + 3 guias"
- Plaquinhas, da esquerda pra direita: "6 meses", "7 a 8 meses", "9 a 11 meses", "1 a 2 anos"
- Selo arredondado terracota embaixo, no meio, com letras brancas, em 2 linhas: "Tudo isso por" (menor) e "R$ 47" (bem grande)

Regras:
- Escreva os textos exatamente como estão, sem mudar, tirar ou acrescentar palavra, número ou acento.
- A tela do tablet fica verde chapada: vou colocar a capa depois.
- Sem pessoas, sem marca ou logotipo, sem estrelas de avaliação, sem preço riscado, sem a palavra "grátis".
- Comida de bebê caseira e simples: sem açúcar, mel, saleiro, tempero pronto, embutido, biscoito, salgadinho ou suco. Sem mamadeira e sem chupeta.
- Nenhum texto encostando nas bordas.
```

**Texto principal (Meta):** Aos 6 meses é bem amassado, aos 7 e 8 menos amassado, dos 9 aos 11 picadinho e depois
de 1 ano em pedaços. No Da Panela pro Pratinho as 300 receitas vêm separadas por idade, com cardápio de 16 semanas,
lista de compras e 3 guias (início, segurança e BLW). Tudo isso por R$ 47.
**Título:** As receitas certas pra cada idade

---

## 03 · Da panela da família (Completo, com mãe e bebê)

Salvar como `anuncio-03-panela-da-familia.png`.

```
Crie um anúncio de Instagram, formato vertical 4:5, foto realista com acabamento caprichado, como uma foto de revista: cozinha clara e aconchegante com plantas, luz natural suave de janela, tons de creme, verde-sálvia e terracota. Título numa letra serifada bem grossa e elegante (estilo Fraunces).

A cena:
- Uma mulher de uns 30 anos, cabelo castanho-escuro preso num coque baixo, camiseta branca e avental bege de linho, em pé no fogão, tirando com uma colher uma porção de comida de uma panela de ferro terracota (arroz, feijão, abóbora e frango desfiado) e colocando num pratinho de silicone verde-sálvia. Ela sorri olhando pro bebê.
- Ao lado da bancada, a uma distância segura do fogão, um bebê de uns 8 meses, cabelo castanho curto, camiseta verde-clara, sentado reto com o cinto num cadeirão branco, sorrindo e olhando pra mãe.
- Em primeiro plano, na bancada de madeira clara, um celular em pé num suporte, de frente pra câmera. A TELA DO CELULAR É TODA VERDE PURO CHAPADO (#00FF00, verde-limão de chroma key), uniforme, sem nenhum desenho, texto, ícone, reflexo ou brilho, e nada passa na frente dela.

Textos, escritos exatamente assim, e mais nenhum outro texto na imagem:
- Título no alto, sobre a parede clara, em 2 linhas: "A comida do bebê sai" (terracota) e "da panela da família" (verde-oliva)
- Embaixo, numa faixa verde-oliva com letras brancas: "300 receitas por idade + 16 semanas de cardápio + lista de compras + 3 guias"
- Selo arredondado terracota no canto de baixo à direita, com letras brancas, em 2 linhas: "Tudo isso por" (menor) e "R$ 47" (bem grande)

Regras:
- Escreva os textos exatamente como estão, sem mudar, tirar ou acrescentar palavra, número ou acento.
- A tela do celular fica verde chapada: vou colocar a capa depois.
- O bebê fica sentado no cadeirão, com o cinto, e não come sozinho longe da mãe.
- Sem marca ou logotipo, sem estrelas de avaliação, sem preço riscado, sem a palavra "grátis".
- Sem saleiro, tempero pronto, açúcar, mel, embutido, biscoito, salgadinho ou suco. Sem mamadeira e sem chupeta.
- Nenhum texto encostando nas bordas.
```

**Texto principal (Meta):** Não precisa fazer duas comidas. Separe a porção do bebê antes de acertar o sal da panela
e ajuste a textura pra idade. O Da Panela pro Pratinho tem 300 receitas assim, de 6 meses a 2 anos, com cardápio de
16 semanas, lista de compras e 3 guias. Tudo isso por R$ 47, chega no e-mail e abre no celular.
**Título:** Da panela da família pro pratinho

---

## 04 · A semana do bebê já vem pronta (Completo)

Salvar como `anuncio-04-semana-pronta.png`.

```
Crie um anúncio de Instagram, formato vertical 4:5, foto realista com acabamento caprichado: luz natural suave, tons de creme, verde-sálvia e terracota. Título numa letra serifada bem grossa e elegante (estilo Fraunces).

A cena, sobre uma mesa de madeira clara, vista um pouco de cima:
- No meio, uma folha impressa grande de cardápio da semana: uma tabela com 7 colunas (uma por dia) e linhas de almoço, lanche e jantar, com fotinhos de pratinhos de bebê e texto pequeno ilegível, com um cabeçalho verde-sálvia.
- Ao lado, uma prancheta de madeira com uma lista de compras impressa, com quadradinhos de marcar (alguns marcados) e linhas ilegíveis.
- Atrás, um tablet em pé num suporte, na vertical, de moldura preta fina. A TELA DO TABLET É TODA VERDE PURO CHAPADO (#00FF00, verde-limão de chroma key), uniforme, sem nenhum desenho, texto, ícone, reflexo ou brilho.
- Uma cesta de palha com legumes e frutas de feira: abóbora cabotiá, cenoura, brócolis, chuchu, batata-doce e banana. Um lápis em cima da lista.

Textos, escritos exatamente assim, e mais nenhum outro texto na imagem:
- Título no alto, em 2 linhas: "A semana do bebê" (terracota) e "já vem pronta" (verde-oliva)
- Logo abaixo do título, numa faixa creme com borda tracejada verde-oliva e letras verde-oliva: "16 semanas de cardápio + lista de compras de cada semana"
- Embaixo, numa faixa verde-oliva com letras brancas: "+ 300 receitas por idade + 3 guias"
- Selo arredondado terracota no canto de baixo à direita, com letras brancas, em 2 linhas: "Tudo isso por" (menor) e "R$ 47" (bem grande)

Regras:
- Escreva os textos exatamente como estão, sem mudar, tirar ou acrescentar palavra, número ou acento.
- Nenhuma palavra legível no cardápio e na lista.
- A tela do tablet fica verde chapada: vou colocar a capa depois.
- Sem pessoas, sem marca ou logotipo, sem estrelas de avaliação, sem preço riscado, sem a palavra "grátis".
- Sem açúcar, mel, saleiro, tempero pronto, embutido, biscoito, salgadinho ou suco. Sem mamadeira e sem chupeta.
- Nenhum texto encostando nas bordas.
```

**Texto principal (Meta):** O Kit Completo do Da Panela pro Pratinho traz 16 semanas de cardápio do bebê, de 6
meses a 2 anos, com a lista de compras de cada semana. É só abrir, ver o dia e cozinhar. Vêm junto as 300 receitas
separadas por idade e 3 guias (início, segurança e BLW). Tudo isso por R$ 47.
**Título:** Cardápio do bebê pronto, semana a semana

---

## 05 · Abre no celular e cozinha (Completo, com mãe e bebê)

Salvar como `anuncio-05-abre-no-celular.png`. A tela recebe páginas de receita de verdade (`--modo pilha`).

```
Crie um anúncio de Instagram, formato vertical 4:5, foto realista com acabamento caprichado, como uma foto de revista: cozinha clara com plantas, luz natural suave de janela, tons de creme, verde-sálvia e terracota. Título numa letra serifada bem grossa e elegante (estilo Fraunces).

A cena:
- Uma mulher de uns 30 anos, cabelo castanho-escuro preso num coque baixo, camiseta branca e avental bege de linho, na bancada amassando com um garfo legumes cozidos (abóbora e cenoura) num pratinho de silicone verde-sálvia, tranquila e sorrindo.
- Ao lado, um bebê de uns 8 meses, cabelo castanho curto, camiseta verde-clara, sentado reto com o cinto num cadeirão branco, segurando uma colherinha de silicone e sorrindo.
- Em primeiro plano, na bancada de madeira clara, um celular grande em pé num suporte, de frente pra câmera, bem visível. A TELA DO CELULAR É TODA VERDE PURO CHAPADO (#00FF00, verde-limão de chroma key), uniforme, sem nenhum desenho, texto, ícone, reflexo ou brilho, e nada passa na frente dela.

Textos, escritos exatamente assim, e mais nenhum outro texto na imagem:
- Título no alto, sobre a parede clara, em 2 linhas: "Abre no celular," (terracota) e "escolhe pela foto e cozinha" (verde-oliva)
- Embaixo, numa faixa verde-oliva com letras brancas: "300 receitas por idade + 16 semanas de cardápio + lista de compras + 3 guias"
- Selo arredondado terracota no canto de baixo à direita, com letras brancas, em 2 linhas: "Tudo isso por" (menor) e "R$ 47" (bem grande)

Regras:
- Escreva os textos exatamente como estão, sem mudar, tirar ou acrescentar palavra, número ou acento.
- A tela do celular fica verde chapada: vou colocar uma página depois.
- O bebê fica sentado no cadeirão, com o cinto.
- Sem marca ou logotipo, sem estrelas de avaliação, sem preço riscado, sem a palavra "grátis".
- Sem saleiro, tempero pronto, açúcar, mel, embutido, biscoito, salgadinho ou suco. Sem mamadeira e sem chupeta.
- Nenhum texto encostando nas bordas.
```

**Texto principal (Meta):** Cada receita do Da Panela pro Pratinho tem foto do prato, ingrediente de feira e medida
caseira (colher de sopa, não grama). Abre no celular, escolhe pela foto e cozinha. São 300 receitas separadas por
idade, de 6 meses a 2 anos, mais cardápio de 16 semanas, lista de compras e 3 guias. Tudo isso por R$ 47.
**Título:** Escolhe pela foto e cozinha

---

## 06 · Olha quanta receita pro bebê (Completo)

Salvar como `anuncio-06-quanta-receita.png`. Modelo: anúncio 14 do Natal Mágico.

```
Crie um anúncio de Instagram, formato vertical 4:5, foto realista com acabamento caprichado: luz natural suave, tons de creme, verde-sálvia e terracota. Título numa letra serifada bem grossa e elegante (estilo Fraunces).

A cena, sobre uma mesa de madeira clara: um leque grande e farto de dezenas de páginas impressas de receita, espalhadas em arco e sobrepostas, ocupando a maior parte da imagem. Cada página tem uma foto grande e colorida de um pratinho de bebê diferente (purê de abóbora, arroz com feijão e cenoura amassados, frango desfiado com legumes, palitos de batata-doce, omelete em tirinhas, brócolis cozido, banana amassada, mandioquinha, abobrinha, carne moída com legumes) e linhas de texto pequenas e ilegíveis embaixo. No centro do leque, por cima das páginas, um tablet deitado na vertical, de moldura preta fina. A TELA DO TABLET É TODA VERDE PURO CHAPADO (#00FF00, verde-limão de chroma key), uniforme, sem nenhum desenho, texto, ícone, reflexo ou brilho. Nos cantos, um pratinho de silicone verde-sálvia com colherinha e raminhos de folhas.

Textos, escritos exatamente assim, e mais nenhum outro texto na imagem:
- Título no alto, em 2 linhas: "Olha quanta receita" (terracota) e "pro bebê" (verde-oliva)
- Logo abaixo do título, numa faixa creme com borda tracejada verde-oliva e letras verde-oliva: "300 receitas + 16 semanas de cardápio + lista de compras + 3 guias"
- Selo arredondado terracota embaixo, no meio, com letras brancas, em 2 linhas: "Tudo isso por" (menor) e "R$ 47" (bem grande)

Regras:
- Escreva os textos exatamente como estão, sem mudar, tirar ou acrescentar palavra, número ou acento.
- Nenhuma palavra legível nas páginas.
- A tela do tablet fica verde chapada: vou colocar a capa depois.
- Sem pessoas, sem marca ou logotipo, sem estrelas de avaliação, sem preço riscado, sem a palavra "grátis".
- Comida de bebê caseira e simples: sem açúcar, mel, saleiro, tempero pronto, embutido, biscoito, salgadinho ou suco. Sem mamadeira e sem chupeta.
- Nenhum texto encostando nas bordas.
```

**Texto principal (Meta):** 300 receitas para o bebê, de 6 meses a 2 anos: almoço e jantar, frutas e lanches,
comidinhas pra pegar com a mão e café da manhã a partir de 1 ano. Cada uma com foto e medida caseira, separadas por
idade. Com cardápio de 16 semanas, lista de compras e 3 guias. Tudo isso por R$ 47.
**Título:** 300 receitas pro bebê, com foto

---

## 07 · Pra começar a introdução alimentar (Essencial)

Salvar como `anuncio-07-essencial-pra-comecar.png`. Tela: `capa-mae-essencial.png`.

```
Crie um anúncio de Instagram, formato vertical 4:5, foto realista com acabamento caprichado: luz natural suave, tons de creme, verde-sálvia e terracota. Título numa letra serifada bem grossa e elegante (estilo Fraunces).

A cena, vista de cima, sobre uma mesa de madeira clara:
- No centro, um tablet deitado na vertical, de moldura preta fina. A TELA DO TABLET É TODA VERDE PURO CHAPADO (#00FF00, verde-limão de chroma key), uniforme, sem nenhum desenho, texto, ícone, reflexo ou brilho.
- À esquerda, uma pilha de páginas impressas de receita com foto de pratinho de bebê no alto e linhas ilegíveis. Uma etiqueta de papel kraft com barbante sobre a pilha.
- À direita, dois livretos impressos, um com capa verde-sálvia e outro com capa terracota, sem texto legível, cada um com uma etiqueta kraft com barbante.
- Embaixo, três pratinhos de silicone (verde-sálvia, terracota e creme) com purê de abóbora, mandioquinha com feijão e cenoura amassados, e banana amassada; uma colherinha e raminhos de folhas.

Textos, escritos exatamente assim, e mais nenhum outro texto na imagem:
- Título no alto, em 2 linhas: "Pra começar a" (terracota) e "introdução alimentar" (verde-oliva)
- Etiqueta da pilha de receitas: "150 receitas por idade"
- Etiqueta do livreto verde: "Guia de início"
- Etiqueta do livreto terracota: "Guia de segurança"
- Selo arredondado terracota no canto de baixo à direita, com letras brancas, em 2 linhas: "Tudo isso por" (menor) e "R$ 19,90" (bem grande)

Regras:
- Escreva os textos exatamente como estão, sem mudar, tirar ou acrescentar palavra, número ou acento.
- A tela do tablet fica verde chapada: vou colocar a capa depois.
- Sem pessoas, sem marca ou logotipo, sem estrelas de avaliação, sem preço riscado, sem a palavra "grátis".
- Comida de bebê caseira e simples: sem açúcar, mel, saleiro, tempero pronto, embutido, biscoito, salgadinho ou suco. Sem mamadeira e sem chupeta.
- Nenhum texto encostando nas bordas.
```

**Texto principal (Meta):** O Kit Essencial do Da Panela pro Pratinho tem 150 receitas para o bebê, separadas por
idade, de 6 meses a 2 anos, o Guia de início (o que oferecer, textura e quantidade) e o guia de Segurança (engasgo,
reflexo e cortes). Tudo isso por R$ 19,90, chega no e-mail e abre no celular.
**Título:** Kit Essencial por R$ 19,90

---

## 08 · A primeira refeição do bebê (Essencial, com mãe e bebê)

Salvar como `anuncio-08-primeira-refeicao.png`. Tela: `capa-mae-essencial.png`.

```
Crie um anúncio de Instagram, formato vertical 4:5, foto realista com acabamento caprichado, como uma foto de revista: cozinha clara com plantas, luz natural suave de janela, tons de creme, verde-sálvia e terracota. Título numa letra serifada bem grossa e elegante (estilo Fraunces).

A cena:
- Um bebê de uns 6 meses, cabelo castanho curto, camiseta verde-clara, sentado reto com o cinto num cadeirão branco, com um pratinho de silicone verde-sálvia na bandeja com purê de abóbora e mandioquinha amassada, curioso e sorrindo.
- Sentada ao lado, na altura dele, uma mulher de uns 30 anos, cabelo castanho-escuro preso num coque baixo, camiseta branca e avental bege de linho, oferecendo uma colherinha de silicone com purê de abóbora, sorrindo.
- Em primeiro plano, numa mesa de madeira clara, um tablet em pé num suporte, na vertical, de frente pra câmera, de moldura preta fina. A TELA DO TABLET É TODA VERDE PURO CHAPADO (#00FF00, verde-limão de chroma key), uniforme, sem nenhum desenho, texto, ícone, reflexo ou brilho, e nada passa na frente dela.

Textos, escritos exatamente assim, e mais nenhum outro texto na imagem:
- Título no alto, sobre a parede clara, em 2 linhas: "A primeira refeição" (terracota) e "do bebê começa aqui" (verde-oliva)
- Embaixo, numa faixa verde-oliva com letras brancas: "150 receitas por idade + guia de início + guia de segurança"
- Selo arredondado terracota no canto de baixo à direita, com letras brancas, em 2 linhas: "Tudo isso por" (menor) e "R$ 19,90" (bem grande)

Regras:
- Escreva os textos exatamente como estão, sem mudar, tirar ou acrescentar palavra, número ou acento.
- A tela do tablet fica verde chapada: vou colocar a capa depois.
- O bebê fica sentado no cadeirão, com o cinto.
- Sem marca ou logotipo, sem estrelas de avaliação, sem preço riscado, sem a palavra "grátis".
- Sem saleiro, tempero pronto, açúcar, mel, embutido, biscoito, salgadinho ou suco. Sem mamadeira e sem chupeta.
- Nenhum texto encostando nas bordas.
```

**Texto principal (Meta):** Pra começar a introdução alimentar com calma: o Kit Essencial tem 150 receitas
separadas por idade, de 6 meses a 2 anos, o Guia de início (sinais de que o bebê está pronto, textura e quantidade)
e o guia de Segurança (engasgo, reflexo e cortes). Tudo isso por R$ 19,90. Material informativo, não substitui o
pediatra.
**Título:** Pra começar a introdução alimentar
