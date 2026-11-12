// Quiz e página de vendas do Da Panela pro Pratinho. Os textos vêm de ../quiz/textos-quiz.md.
(() => {
  // Pixel "Da Panela pro Pratinho" (portfólio Da panela pro pratinho, criado em 2026-11-12). Checkouts da Wiapy de 2026-11-10.
  const CONFIG = {
    pixelId: "1100596266138703",
    checkout: { completo: "https://pay.wiapy.com/guh8HUxc1FFc", essencial: "https://pay.wiapy.com/5YakeCKHwrUv" },
  };

  const FASES = {
    "6": { nome: "6 meses", textura: "Separados e bem amassados com garfo, sem liquidificar nem peneirar", qtd: "2 a 3 colheres de sopa", comida: "Fruta nos lanches e comida no almoço", total: 50, ate30: 49, fotos: [["003", "Pratinho de mandioquinha, feijão-preto, cenoura e carne"], ["032", "Banana amassadinha"], ["049", "Tirinhas de omelete"]] },
    "7": { nome: "7 a 8 meses", textura: "Menos amassado ou bem picado", qtd: "3 a 4 colheres de sopa", comida: "Fruta nos lanches, comida no almoço e no jantar", total: 70, ate30: 55, fotos: [["058", "Lombo de porco com inhame, lentilha e repolho"], ["093", "Maçã assada com canela"], ["108", "Palitos de polenta"]] },
    "9": { nome: "9 a 11 meses", textura: "Picado, na consistência da família, com a carne desfiada", qtd: "4 a 5 colheres de sopa", comida: "Fruta nos lanches, comida no almoço e no jantar", total: 80, ate30: 64, fotos: [["162", "Peixe com batata-doce, lentilha e couve-flor"], ["168", "Manga picada com hortelã"], ["182", "Hamburguinho alongado de frango e abóbora"]] },
    "12": { nome: "1 a 2 anos", textura: "Pedaços maiores, como a família", qtd: "5 a 6 colheres de sopa", comida: "Café e lanches com fruta, cereal ou raiz, comida no almoço e no jantar", total: 100, ate30: 81, fotos: [["224", "Frango assado com batata, feijão-preto e brócolis"], ["260", "Morango com iogurte natural"], ["267", "Hamburguinho alongado de frango e espinafre"]] },
  };
  const fase = r => FASES[r.idade === "0" ? "6" : r.idade];
  const SEPARA = "E a porção do bebê pode sair da comida da casa, sem fazer duas comidas.";

  const PERGUNTAS = [
    { id: "idade", titulo: "Quantos meses tem o bebê?", opcoes: [
      { v: "0", t: "Ainda não fez 6 meses" },
      { v: "6", t: "6 meses" },
      { v: "7", t: "7 a 8 meses" },
      { v: "9", t: "9 a 11 meses" },
      { v: "12", t: "1 a 2 anos" },
    ] },
    { id: "hoje", titulo: "Como está a alimentação hoje?", opcoes: [
      { v: "nao", t: "Ainda não começou" },
      { v: "pouco", t: "Come pouco" },
      { v: "mesmas", t: "Come sempre as mesmas coisas" },
      { v: "bem", t: "Come bem" },
    ], fala: (v, r) => ({
      nao: r.idade === "6"
        ? "Por volta dos 6 meses o bebê começa a receber outros alimentos. Sentar com pouco apoio e mostrar interesse pela comida são alguns dos sinais de que ele está pronto."
        : "Se o bebê já passou dos 6 meses e ainda não começou, vale conversar com o pediatra. O guia de início mostra por onde começar.",
      pouco: "Cada criança tem o seu apetite, e as quantidades são só uma referência. Conhecer os sinais de fome e de saciedade ajuda a oferecer sem forçar.",
      mesmas: "Na correria, é fácil repetir os mesmos pratos. São até 300 receitas para variar sem precisar inventar cada refeição.",
      bem: "Que bom! Conforme a idade avança, a textura e a quantidade mudam, e o kit acompanha até os 2 anos.",
    })[v] },
    { id: "dor", titulo: "O que mais te preocupa?", opcoes: [
      { v: "engasgo", t: "Engasgo" },
      { v: "oque", t: "Não saber o que dar" },
      { v: "quanto", t: "Quantidade" },
      { v: "recusa", t: "Recusa" },
    ], fala: (v, r) => ({
      engasgo: "O engasgo é um reflexo de proteção e, na maioria das vezes, o bebê resolve sozinho. O importante é saber quando é reflexo, quando é obstrução e o que fazer em cada caso.",
      oque: "Decidir o que fazer todo dia cansa. No cardápio do kit completo, a semana já vem pensada, com a lista do que comprar.",
      quanto: "Cada idade tem uma textura e uma quantidade de referência, mas cada bebê tem o seu apetite. Não é preciso seguir à risca.",
      recusa: r.idade === "0" || r.idade === "6"
        ? "Aos 6 meses, cuspir pode ser só o movimento de língua que ele ainda tem, e não recusa. E a aceitação vem com a repetição: pode levar de 8 a 10 vezes ou mais."
        : "A aceitação vem com a repetição: pode levar de 8 a 10 vezes ou mais. Não é preciso forçar, dá para esperar alguns dias e oferecer de novo, em outro preparo.",
    })[v] },
    { id: "tempo", titulo: "Quanto tempo você tem para cozinhar por dia?", opcoes: [
      { v: "menos", t: "Menos de 30 minutos" },
      { v: "medio", t: "De 30 minutos a 1 hora" },
      { v: "mais", t: "Mais de 1 hora" },
    ], fala: (v, r) => ({
      menos: `No kit completo, nessa fase são ${fase(r).ate30} receitas de até 30 minutos, parte delas contando com arroz e feijão já prontos. ${SEPARA}`,
      medio: `Dá para cozinhar uma vez e guardar em porções de uma refeição. ${SEPARA}`,
      mais: `Dá para explorar as receitas dessa fase com calma. ${SEPARA}`,
    })[v] },
    { id: "ajuda", titulo: "O que ajudaria mais agora?", opcoes: [
      { v: "cardapio", t: "Cardápio pronto" },
      { v: "receitas", t: "Receitas novas" },
      { v: "seguro", t: "Saber o que é seguro" },
    ] },
  ];

  const ESPELHO = {
    hoje: { nao: "A alimentação ainda não começou.", pouco: "Hoje ele come pouco.", mesmas: "Hoje ele come sempre as mesmas coisas.", bem: "Hoje ele come bem." },
    dor: { engasgo: "O que mais te preocupa é o engasgo.", oque: "O que mais te preocupa é não saber o que dar.", quanto: "O que mais te preocupa é a quantidade.", recusa: "O que mais te preocupa é a recusa." },
    tempo: { menos: "Você tem menos de 30 minutos para cozinhar por dia.", medio: "Você tem de 30 minutos a 1 hora para cozinhar por dia.", mais: "Você tem mais de 1 hora para cozinhar por dia." },
  };

  const DORES = {
    engasgo: { img: "pg-seguranca", titulo: "Para o medo do engasgo: saber o que observar e o que fazer", texto: () => "O guia de Segurança mostra a diferença entre reflexo e obstrução, o que fazer em cada caso e como cortar cada alimento. Você pode imprimir a página de emergência e deixar na geladeira. As receitas de pegar com a mão evitam rodelas e bolinhas. Ler não substitui um curso de primeiros socorros, e o próprio guia recomenda fazer um." },
    oque: { img: "pg-cardapio", titulo: "Para não ter que decidir todo dia", texto: f => `O kit completo traz 4 semanas de cardápio para a fase de ${f.nome}, com o que oferecer em cada dia e a lista de compras de cada semana. O número ao lado de cada prato é o número da receita.` },
    quanto: { img: "pg-inicio", titulo: "Para saber quanto oferecer em cada idade", texto: () => "O guia de início traz a textura e a quantidade de referência de cada idade e os sinais de fome e de saciedade, para você oferecer quando o bebê mostrar fome e parar quando ele mostrar que está satisfeito." },
    recusa: { img: "pg-receita-2", titulo: "Para quando o bebê não quer", texto: f => `O guia de início explica o que fazer quando o bebê recusa: oferecer de novo depois de alguns dias, mudar o preparo (cozido, assado, ralado, em pedaços para pegar com a mão) e não forçar. No kit completo, são ${f.total} receitas na fase para variar.` },
  };

  const TEMPO = {
    menos: f => `<b>Com pouco tempo:</b> no kit completo, ${f.ate30} receitas dessa fase ficam prontas em até 30 minutos, parte delas com arroz e feijão já prontos.`,
    medio: () => "<b>Com tempo contado:</b> o guia de início mostra como guardar e congelar em porções de uma refeição.",
    mais: () => "<b>Com mais tempo:</b> dá para explorar as receitas da fase com calma.",
  };

  const COMECE = {
    cardapio: f => `os cardápios da fase de ${f.nome}, no kit completo.`,
    receitas: f => `as receitas da fase de ${f.nome}.`,
    seguro: () => "o guia de Segurança, com o que fazer em caso de engasgo e alergia.",
  };

  const ENTREGAS = {
    receitas: { titulo: "Receitas por idade", selo: "300 no Completo, 150 no Essencial", imgs: ["pg-receita-3", "pg-receita-1"], texto: "Separadas por fase, uma por página: a foto do prato, os ingredientes em medida caseira e o modo de preparo. Inclui receitas para pegar com a mão." },
    cardapios: { titulo: "Cardápios e listas de compras", selo: "Só no Kit Completo", imgs: ["pg-lista", "pg-cardapio"], texto: "16 semanas prontas, 4 para cada idade. Cada semana tem o que oferecer em cada dia e a lista de compras." },
    inicio: { titulo: "Guia de início", selo: "Nos dois kits", imgs: ["pg-inicio-capa", "pg-inicio"], texto: "O começo em 6 páginas. Quando começar, o que vai no prato, textura e quantidade por idade, o que não oferecer até os 2 anos, o que fazer quando o bebê recusa, como guardar e congelar." },
    blw: { titulo: "Finger foods e BLW", selo: "Só no Kit Completo", imgs: ["pg-blw-capa", "pg-blw"], texto: "Como cortar em cada idade, com ilustrações do tamanho e do formato certos, o que são finger foods, como funciona o método BLW, o que dizem as orientações oficiais e como combinar colher e mão no dia a dia." },
    seguranca: { titulo: "Segurança", selo: "Nos dois kits", imgs: ["pg-seguranca-capa", "pg-seguranca"], texto: "Reflexo ou obstrução, o que fazer em cada caso, sinais de alergia e como cortar cada alimento. Você pode imprimir a página de emergência e deixar na geladeira." },
  };
  const ORDEM = {
    engasgo: ["seguranca", "blw", "inicio", "cardapios", "receitas"],
    oque: ["cardapios", "receitas", "inicio", "blw", "seguranca"],
    quanto: ["inicio", "cardapios", "receitas", "blw", "seguranca"],
    recusa: ["inicio", "blw", "receitas", "cardapios", "seguranca"],
    padrao: ["receitas", "cardapios", "inicio", "blw", "seguranca"],
  };
  const PEDIDA = { cardapio: "cardapios", receitas: "receitas", seguro: "seguranca" };

  const $ = s => document.querySelector(s);
  const TELAS = ["abertura", "pergunta", "carregando", "pagina"];
  const check = t => `<li><svg width="18" height="18"><use href="#i-check"/></svg><span>${t}</span></li>`;
  const foto = (n, alt, extra = "") => `<img src="img/${n}.webp" width="640" height="427" alt="${alt}" ${extra}>`;

  let respostas = {};
  let passo = 0;
  let tempos = [];

  // Só o avanço no funil vai para o Meta: as respostas ficam no aparelho.
  function medir(tipo, evento, dados) {
    if (window.fbq) window.fbq(tipo, evento, dados);
  }
  function iniciarPixel() {
    if (!CONFIG.pixelId) return;
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq.disablePushState = true;
    window.fbq("init", CONFIG.pixelId);
    window.fbq("track", "PageView");
  }

  function guardar() {
    try { sessionStorage.setItem("panela", JSON.stringify(respostas)); } catch (e) { /* navegador sem armazenamento */ }
  }
  function ler() {
    try { return JSON.parse(sessionStorage.getItem("panela")); } catch (e) { return null; }
  }
  function apagar() {
    try { sessionStorage.removeItem("panela"); } catch (e) { /* navegador sem armazenamento */ }
  }

  function mostrar(tela) {
    TELAS.forEach(t => { $("#" + t).hidden = t !== tela; });
    window.scrollTo(0, 0);
  }
  const passos = () => PERGUNTAS.filter(p => !(p.id === "hoje" && respostas.idade === "0"));

  function desenharPergunta() {
    const lista = passos();
    const p = lista[passo];
    mostrar("pergunta");
    $("#barra").style.width = `${((passo + 1) / lista.length) * 100}%`;
    $("#contador").textContent = `${passo + 1} de ${lista.length}`;
    const titulo = $("#titulo-pergunta");
    titulo.textContent = p.titulo;
    const caixa = $("#opcoes");
    caixa.className = "opcoes";
    caixa.innerHTML = p.opcoes.map(o => `<button class="opcao" type="button" data-v="${o.v}" aria-pressed="${respostas[p.id] === o.v}">
      <span>${o.t}</span>
      <span class="marcador"><svg width="16" height="16"><use href="#i-check"/></svg></span></button>`).join("");
    $("#resposta").innerHTML = "";
    if (p.fala && respostas[p.id]) mostrarFala(p);
    titulo.focus({ preventScroll: true });
    medir("trackCustom", "Quiz_Pergunta", { etapa: p.id });
  }

  function mostrarFala(p) {
    $("#opcoes").classList.add("respondida");
    $("#resposta").innerHTML = `<div class="fala"><p>${p.fala(respostas[p.id], respostas)}</p>
      <button class="botao" type="button" id="continuar">Continuar <svg width="20" height="20"><use href="#i-seta"/></svg></button></div>`;
    $("#continuar").addEventListener("click", avancar);
    $("#resposta").scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function escolher(botao) {
    const p = passos()[passo];
    respostas[p.id] = botao.dataset.v;
    document.querySelectorAll(".opcao").forEach(b => b.setAttribute("aria-pressed", b === botao));
    if (p.id === "idade" && respostas.idade === "0") respostas.hoje = "nao";
    if (p.id === "idade" && respostas.idade !== "0" && respostas.hoje === "nao") delete respostas.hoje;
    if (p.fala) { mostrarFala(p); return; }
    setTimeout(avancar, 260);
  }

  function avancar() {
    if (passo < passos().length - 1) {
      passo += 1;
      history.pushState({ tela: "pergunta", passo }, "");
      desenharPergunta();
    } else {
      carregar();
    }
  }

  function carregar() {
    const f = fase(respostas);
    const linhas = [respostas.idade === "0" ? "Separando as primeiras receitas..." : `Separando as receitas de ${f.nome}...`, "Encontrando os cardápios dessa idade...", "Pronto!"];
    mostrar("carregando");
    const etapas = $("#etapas");
    etapas.innerHTML = "";
    document.querySelectorAll(".porcao").forEach(p => p.classList.remove("on"));
    guardar();
    tempos.forEach(clearTimeout);
    tempos = linhas.map((texto, i) => setTimeout(() => {
      etapas.insertAdjacentHTML("beforeend", `<li><svg width="20" height="20"><use href="#i-check"/></svg>${texto}</li>`);
      document.querySelector(`.porcao.p${i + 1}`).classList.add("on");
    }, i * 950));
    tempos.push(setTimeout(() => {
      history.pushState({ tela: "pagina" }, "");
      abrirPagina(false);
    }, 3000));
  }

  function blocoFase(f, comAbas, idadeAtual) {
    return `<section class="bloco">
      <h2>O que muda na fase de ${f.nome}</h2>
      ${comAbas ? `<div class="abas">${Object.entries(FASES).map(([k, x]) => `<button class="aba" type="button" data-fase="${k}" aria-pressed="${k === idadeAtual}">${x.nome}</button>`).join("")}</div>` : ""}
      <div class="fotos-fase">${f.fotos.map(([n, nome]) => `<figure>${foto(n, nome, 'loading="lazy"')}<figcaption>${nome}</figcaption></figure>`).join("")}</div>
      <dl class="ficha">
        <div><dt>Textura</dt><dd>${f.textura}.</dd></div>
        <div><dt>Quantidade</dt><dd>${f.qtd} por refeição, como referência.</dd></div>
        <div><dt>Comida</dt><dd>${f.comida}.</dd></div>
      </dl>
      <p class="linha-final">${f.nome === "1 a 2 anos"
        ? "Nessa idade, você usa a parte de 1 a 2 anos: no kit completo, são 100 receitas e 4 semanas de cardápio."
        : `No kit completo, são ${f.total} receitas e 4 semanas de cardápio para essa idade. Você começa pela fase do bebê, e o kit acompanha até os 2 anos.`}</p>
    </section>`;
  }

  function blocoAntesDosSeis(f) {
    return `<section class="bloco">
      <h2>Antes dos 6 meses, o momento é de se preparar</h2>
      <p>Por volta dos 6 meses o bebê começa a receber outros alimentos além do leite materno. Antes disso, só com orientação do pediatra.</p>
      <p>Com o kit, você chega nessa fase sabendo o que observar, o que vai no prato e o que comprar. Veja as primeiras receitas que você vai usar.</p>
      <div class="fotos-fase">${f.fotos.map(([n, nome]) => `<figure>${foto(n, nome, 'loading="lazy"')}<figcaption>${nome}</figcaption></figure>`).join("")}</div>
    </section>`;
  }

  function desenharEntregas(ordem, pedida) {
    $("#entregas").innerHTML = ordem.map(k => {
      const e = ENTREGAS[k];
      return `<article class="entrega${k === pedida ? " pedida" : ""}">
        <div class="entrega-imgs" aria-hidden="true">${e.imgs.map(n => `<img src="img/${n}.webp" width="620" height="877" alt="" loading="lazy">`).join("")}</div>
        <div><div class="selos">${k === pedida ? '<span class="selo selo-pedido">O que você pediu</span>' : ""}<span class="selo">${e.selo}</span></div>
        <h3>${e.titulo}</h3><p>${e.texto}</p></div></article>`;
    }).join("");
  }

  function desenharResultado() {
    const r = respostas;
    const f = fase(r);
    const dor = DORES[r.dor];
    const espelho = [
      r.idade === "0" ? "O bebê ainda não fez 6 meses." : `O bebê tem ${f.nome}.`,
      ESPELHO.hoje[r.hoje],
      ESPELHO.dor[r.dor],
      ESPELHO.tempo[r.tempo],
    ];
    $("#resultado").innerHTML = `
      <section class="espelho">
        <h1 tabindex="-1">Pelo que você respondeu:</h1>
        <ul class="lista-check">${espelho.map(check).join("")}</ul>
        <p class="fecho">Veja como o kit ajuda nisso.</p>
      </section>
      ${r.idade === "0" ? blocoAntesDosSeis(f) : blocoFase(f, false)}
      <section class="dor">
        <div><h2>${dor.titulo}</h2><p>${dor.texto(f)}</p></div>
        <img src="img/${dor.img}.webp" width="620" height="877" alt="Página do kit" loading="lazy">
      </section>
      <section class="tempo">
        <p>${TEMPO[r.tempo](f)}</p>
        <p>O kit mostra como tirar a porção do bebê da panela da família, antes de acertar o sal. Você não precisa fazer duas comidas.</p>
      </section>
      <p class="comece"><b>Comece por aqui:</b> ${COMECE[r.ajuda](f)}</p>`;
    desenharEntregas(ORDEM[r.dor], PEDIDA[r.ajuda]);
    $("#oferta-frase").hidden = !(r.dor === "oque" || r.ajuda === "cardapio");
    $("#topo-direto").hidden = true;
  }

  function desenharDireto(idade = "6") {
    $("#topo-direto").hidden = false;
    $("#resultado").innerHTML = blocoFase(FASES[idade], true, idade);
    desenharEntregas(ORDEM.padrao, null);
    $("#oferta-frase").hidden = true;
  }

  function abrirPagina(direto) {
    if (direto) desenharDireto(); else desenharResultado();
    mostrar("pagina");
    $(direto ? "#topo-direto h1" : "#resultado h1").focus({ preventScroll: true });
    medir("track", "ViewContent", { content_name: direto ? "pagina_direta" : "resultado_quiz" });
    vigiarBarra();
  }

  let vigia;
  function vigiarBarra() {
    const barra = $("#barra-fixa");
    if (vigia) vigia.disconnect();
    if (!("IntersectionObserver" in window)) return;
    barra.hidden = false;
    vigia = new IntersectionObserver(([e]) => { barra.hidden = e.isIntersecting; }, { rootMargin: "120px 0px 0px 0px" });
    vigia.observe($("#oferta"));
  }

  function recomecar() {
    apagar();
    respostas = {};
    passo = 0;
    tempos.forEach(clearTimeout);
    $("#barra-fixa").hidden = true;
    history.pushState({ tela: "abertura" }, "", location.pathname + location.search.replace(/([?&])direto=1&?/, "$1").replace(/[?&]$/, ""));
    mostrar("abertura");
  }

  // Leva fbclid e utm_* do anúncio para o checkout: o Meta liga a compra ao clique e a Wiapy recebe a origem da venda.
  function ligarCheckout() {
    document.querySelectorAll("[data-checkout]").forEach(a => {
      const destino = CONFIG.checkout[a.dataset.checkout];
      if (destino) {
        const url = new URL(destino);
        new URLSearchParams(location.search).forEach((v, k) => { if (k !== "direto") url.searchParams.set(k, v); });
        a.href = url;
      }
      a.addEventListener("click", ev => {
        if (!destino) { ev.preventDefault(); $("#aviso-config").hidden = false; return; }
        medir("track", "InitiateCheckout", { value: +a.dataset.valor, currency: "BRL", content_name: a.dataset.checkout });
      });
    });
  }

  // Carrossel das páginas de receita. Rola sozinho em volta contínua: as 8 páginas são repetidas no fim
  // e, quando a cópia chega ao começo, o trilho volta uma volta inteira sem a pessoa perceber.
  // Para enquanto a pessoa segura o dedo ou o clique do mouse, ou usa o teclado.
  // Mede na hora, porque a página fica oculta até o fim do quiz.
  const VELOCIDADE = 40; // pixels por segundo
  function ligarCarrossel() {
    const trilho = $("#trilho");
    const caixa = trilho.parentElement;
    const itens = [...trilho.children];
    const total = itens.length;
    itens.forEach(li => {
      const copia = li.cloneNode(true);
      copia.setAttribute("aria-hidden", "true");
      copia.querySelector("img").alt = "";
      trilho.append(copia);
    });
    const passoDe = () => trilho.children[1].offsetLeft - trilho.children[0].offsetLeft;
    const voltaDe = () => trilho.children[total].offsetLeft - trilho.children[0].offsetLeft;

    const reduzir = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const suave = reduzir ? "auto" : "smooth";

    // Teclado (setas ← →): vai para a próxima página inteira, dando a volta nas pontas.
    function andar(dir) {
      const p = passoDe(), volta = voltaDe();
      let atual = trilho.scrollLeft;
      if (atual >= volta) { atual -= volta; trilho.scrollLeft = atual; }
      let alvo = (dir > 0 ? Math.floor(atual / p + .05) + 1 : Math.ceil(atual / p - .05) - 1) * p;
      if (alvo < 0) { atual += volta; trilho.scrollLeft = atual; alvo += volta; }
      trilho.scrollTo({ left: alvo, behavior: suave });
    }
    trilho.addEventListener("keydown", e => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      andar(e.key === "ArrowRight" ? 1 : -1);
    });

    // Rolagem automática.
    const pausas = new Set(["fora"]);
    const relogios = {};
    let rodando = false, pos = 0, ultimo = 0;
    function quadro(t) {
      if (!rodando) return;
      const dt = ultimo ? Math.min(t - ultimo, 50) : 0;
      ultimo = t;
      pos += VELOCIDADE * dt / 1000;
      const volta = voltaDe();
      if (volta && pos >= volta) pos -= volta;
      trilho.scrollLeft = pos;
      requestAnimationFrame(quadro);
    }
    function ligar() {
      if (rodando || pausas.size || reduzir) return;
      rodando = true;
      ultimo = 0;
      pos = trilho.scrollLeft;
      requestAnimationFrame(quadro);
    }
    function pausar(motivo) {
      clearTimeout(relogios[motivo]);
      pausas.add(motivo);
      rodando = false;
    }
    function soltar(motivo, espera) {
      clearTimeout(relogios[motivo]);
      relogios[motivo] = setTimeout(() => { pausas.delete(motivo); ligar(); }, espera);
    }
    if (reduzir) return;
    trilho.classList.add("auto");

    // Só roda quando o carrossel está na tela.
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([e]) => { if (e.isIntersecting) soltar("fora", 0); else pausar("fora"); }, { threshold: .3 }).observe(trilho);
    } else {
      soltar("fora", 0);
    }
    // Dedo: para ao encostar e volta 2,5 s depois de soltar (o arraste segue normal).
    trilho.addEventListener("touchstart", () => pausar("mao"), { passive: true });
    trilho.addEventListener("touchend", () => soltar("mao", 2500), { passive: true });
    trilho.addEventListener("touchcancel", () => soltar("mao", 2500), { passive: true });
    // Mouse: para só enquanto o botão estiver apertado em cima do carrossel e volta assim que soltar,
    // mesmo que solte fora dele. Passar o mouse por cima não para.
    caixa.addEventListener("pointerdown", e => { if (e.pointerType === "mouse" && e.button === 0) pausar("mouse"); });
    ["pointerup", "pointercancel", "blur"].forEach(ev => window.addEventListener(ev, () => { if (pausas.has("mouse")) soltar("mouse", 0); }));
    // Sem isso, segurar e mexer o mouse arrasta a página de receita como imagem.
    trilho.addEventListener("dragstart", e => e.preventDefault());
    // Teclado: só quando o foco veio do Tab (clique do mouse também dá foco, e aí não deve travar).
    trilho.addEventListener("focusin", () => { if (trilho.matches(":focus-visible")) pausar("foco"); });
    trilho.addEventListener("focusout", () => soltar("foco", 1000));
  }

  $("#comecar").addEventListener("click", () => {
    passo = 0;
    history.pushState({ tela: "pergunta", passo }, "");
    medir("trackCustom", "Quiz_Inicio");
    desenharPergunta();
  });
  $("#opcoes").addEventListener("click", e => {
    const b = e.target.closest(".opcao");
    if (b) escolher(b);
  });
  $("#voltar").addEventListener("click", () => history.back());
  $("#resultado").addEventListener("click", e => {
    const a = e.target.closest(".aba");
    if (a) desenharDireto(a.dataset.fase);
  });
  document.querySelectorAll("[data-refazer]").forEach(b => b.addEventListener("click", recomecar));

  // Links internos ("Ver os kits" → #oferta): só rolam até a seção, sem mudar o endereço. Mudar o # gera um
  // popstate sem estado, que o quiz entendia como "voltar para a abertura" e escondia a página.
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]');
    const alvo = a && a.getAttribute("href").length > 1 && document.querySelector(a.getAttribute("href"));
    if (!alvo) return;
    e.preventDefault();
    alvo.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  });

  window.addEventListener("popstate", e => {
    const s = e.state;
    if (!s && location.hash) return; // mudança só do # (link interno), não é "voltar"
    tempos.forEach(clearTimeout);
    if (s && s.tela === "pergunta") { passo = s.passo; desenharPergunta(); return; }
    if (s && s.tela === "pagina") { abrirPagina(false); return; }
    $("#barra-fixa").hidden = true;
    mostrar("abertura");
  });

  iniciarPixel();
  ligarCheckout();
  ligarCarrossel();
  history.replaceState({ tela: "abertura" }, "");

  const direto = new URLSearchParams(location.search).get("direto") === "1";
  const guardadas = ler();
  if (direto) {
    abrirPagina(true);
  } else if (guardadas && guardadas.ajuda) {
    respostas = guardadas;
    history.replaceState({ tela: "pagina" }, "");
    abrirPagina(false);
  }
})();
