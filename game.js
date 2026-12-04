// ==========================================
// AS AVENTURAS CONGELANTES - Lógica do Jogo
// ==========================================

// Lista das 8 rodadas com dificuldade crescente sobre estados da água e temperaturas
const RODADAS = [
  {
    sorvete: "🍧",
    fala: "\"Quero um sorvete bem duro e crocante como gelo!\"",
    pergunta: "Em qual estado físico a água precisa ficar para formar as pedras de gelo do sorvete?",
    opcoes: ["Estado sólido", "Estado líquido", "Estado gasoso", "Estado de plasma"],
    correta: 0,
    explicacao: "No estado sólido (como o gelo), as partículas da água ficam bem juntinhas e dão formato firme."
  },
  {
    sorvete: "🍦",
    fala: "\"Primeiro, misture o suco da fruta antes de gelar!\"",
    pergunta: "Quando o suco escorre da jarra e toma a forma do copo, em qual estado físico a água dele está?",
    opcoes: ["Estado gasoso", "Estado sólido", "Estado líquido", "Estado congelado"],
    correta: 2,
    explicacao: "No estado líquido, a água não tem forma própria e se adapta ao recipiente onde está."
  },
  {
    sorvete: "🍨",
    fala: "\"Ajuste a máquina mágica para congelar a calda pura!\"",
    pergunta: "Ao nível do mar, a partir de qual temperatura a água pura começa a congelar (passar do líquido para o sólido)?",
    opcoes: ["100 °C", "50 °C", "25 °C", "0 °C"],
    correta: 3,
    explicacao: "A água pura congela a 0 °C (zero grau Celsius), virando gelo."
  },
  {
    sorvete: "🧁",
    fala: "\"Ops! Deixei uma bola de sorvete cair no chão quente do castelo!\"",
    pergunta: "Como se chama a mudança quando o gelo derrete e vira água líquida?",
    opcoes: ["Fusão", "Vaporização", "Solidificação", "Condensação"],
    correta: 0,
    explicacao: "A fusão acontece quando o sólido recebe calor e se transforma em líquido."
  },
  {
    sorvete: "🥤",
    fala: "\"Para fazer a calda de caramelo, preciso ferver a água da panela!\"",
    pergunta: "Ao nível do mar, em qual temperatura a água pura entra em ebulição (ferve e vira vapor)?",
    opcoes: ["0 °C", "37 °C", "100 °C", "10 °C"],
    correta: 2,
    explicacao: "A água pura ferve a 100 °C, passando rapidamente do estado líquido para o gasoso."
  },
  {
    sorvete: "🍮",
    fala: "\"Olha aquela fumacinha subindo da panela quente!\"",
    pergunta: "Quando a água ferve e sobe no ar de forma invisível ou como vapor, ela está em qual estado?",
    opcoes: ["Estado sólido", "Estado gasoso", "Estado líquido", "Estado cristalino"],
    correta: 1,
    explicacao: "No estado gasoso (vapor de água), as partículas se espalham pelo ar."
  },
  {
    sorvete: "🍰",
    fala: "\"Por que a tigela gelada ficou toda molhada por fora?!\"",
    pergunta: "As gotinhas que aparecem por fora de um pote muito gelado vêm do vapor do ar que esfriou. Qual o nome dessa mudança?",
    opcoes: ["Fusão", "Solidificação", "Sublimação", "Condensação"],
    correta: 3,
    explicacao: "Na condensação, o vapor de água do ar encosta na superfície gelada, esfria e vira líquido."
  },
  {
    sorvete: "👑🍨",
    fala: "\"Último pedido! Quero um sorvete com gelo seco que solta fumaça sem virar líquido!\"",
    pergunta: "Quando uma substância passa direto do estado sólido para o gasoso sem virar líquido, chamamos de:",
    opcoes: ["Sublimação", "Ebulição", "Fusão", "Solidificação"],
    correta: 0,
    explicacao: "A sublimação é a passagem direta do sólido para o gasoso — é exatamente o que acontece com o gelo seco!"
  }
];

// Lista de skins disponíveis na lojinha (com versões feminina e masculina)
const SKINS = [
  {
    id: "basico",
    nome: "Traje Básico",
    preco: 0,
    menina: "👧❄️",
    menino: "👦❄️"
  },
  {
    id: "real",
    nome: "Guardião Real",
    preco: 20,
    menina: "👸💎",
    menino: "🤴💎"
  },
  {
    id: "mago",
    nome: "Mestre do Gelo",
    preco: 40,
    menina: "🧙‍♀️✨",
    menino: "🧙‍♂️✨"
  },
  {
    id: "heroi",
    nome: "Herói Polar",
    preco: 60,
    menina: "🦸‍♀️🌟",
    menino: "🦸‍♂️🌟"
  }
];

// Estado atual da partida (guardado apenas enquanto a página estiver aberta)
const estadoJogo = {
  genero: "menina",
  skinEquipada: "basico",
  skinsCompradas: ["basico"],
  rodadaAtual: 0,
  vidas: 3,
  diamantes: 0,
  pontos: 0,
  tempoInicio: 0,
  respondeuRodada: false
};

// Elementos da tela
const telaInicio = document.getElementById("tela-inicio");
const telaJogo = document.getElementById("tela-jogo");
const telaFim = document.getElementById("tela-fim");
const modalLoja = document.getElementById("modal-loja");

const visorVidas = document.getElementById("visor-vidas");
const visorDiamantes = document.getElementById("visor-diamantes");
const visorRodada = document.getElementById("visor-rodada");

const btnGeneroMenina = document.getElementById("btn-genero-menina");
const btnGeneroMenino = document.getElementById("btn-genero-menino");
const btnComecar = document.getElementById("btn-comecar");
const btnAbrirLoja = document.getElementById("btn-abrir-loja");
const btnFecharLoja = document.getElementById("btn-fechar-loja");
const btnTema = document.getElementById("btn-tema");
const btnProxima = document.getElementById("btn-proxima");
const btnJogarNovamente = document.getElementById("btn-jogar-novamente");

const avatarJogador = document.getElementById("avatar-jogador");
const nomeSkinAtual = document.getElementById("nome-skin-atual");
const visualSorvete = document.getElementById("visual-sorvete");
const etiquetaPedido = document.getElementById("etiqueta-pedido");
const falaMonstro = document.getElementById("fala-monstro");
const textoPergunta = document.getElementById("texto-pergunta");
const gradeOpcoes = document.getElementById("grade-opcoes");
const caixaFeedback = document.getElementById("caixa-feedback");
const textoFeedback = document.getElementById("texto-feedback");
const listaSkins = document.getElementById("lista-skins");

// ==========================================
// COMUNICAÇÃO COM O PORTAL DA ESCOLA
// ==========================================
function avisarPortal(mensagem) {
  if (window.parent && window.parent !== window) {
    window.parent.postMessage(mensagem, "*");
  }
}

function avisarAlturaTela() {
  const altura = document.documentElement.scrollHeight;
  avisarPortal({ type: "vrgame:resize", height: altura });
}

window.addEventListener("message", (evento) => {
  const dados = evento.data;
  if (!dados || typeof dados !== "object") return;

  // Alterna tema claro ou escuro se o portal solicitar
  if (dados.type === "vrgame:theme" && (dados.theme === "light" || dados.theme === "dark")) {
    document.documentElement.setAttribute("data-theme", dados.theme);
  }

  // Ajusta tela cheia se o portal solicitar
  if (dados.type === "vrgame:fullscreen") {
    if (dados.fullscreen && !document.fullscreenElement && document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else if (!dados.fullscreen && document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }
});

window.addEventListener("resize", avisarAlturaTela);

// ==========================================
// ATUALIZAÇÃO VISUAL E LOJINHA DE SKINS
// ==========================================
function obterSkinObj(idSkin) {
  return SKINS.find((s) => s.id === idSkin) || SKINS[0];
}

function atualizarBarraSuperior() {
  const coracoes = estadoJogo.vidas > 0 ? "❤️".repeat(estadoJogo.vidas) : "💔";
  visorVidas.textContent = coracoes;
  visorDiamantes.textContent = `💎 ${estadoJogo.diamantes}`;
  const numeroPedido = Math.min(estadoJogo.rodadaAtual + 1, RODADAS.length);
  visorRodada.textContent = `Pedido ${numeroPedido}/${RODADAS.length}`;

  // Atualiza visual do personagem no palco
  const skinAtual = obterSkinObj(estadoJogo.skinEquipada);
  avatarJogador.textContent = skinAtual[estadoJogo.genero];
  nomeSkinAtual.textContent = skinAtual.nome;
}

function renderizarLojinha() {
  listaSkins.innerHTML = "";

  SKINS.forEach((skin) => {
    const jaComprada = estadoJogo.skinsCompradas.includes(skin.id);
    const estaEquipada = estadoJogo.skinEquipada === skin.id;

    const item = document.createElement("div");
    item.className = "item-skin";

    const info = document.createElement("div");
    info.className = "info-skin";
    info.innerHTML = `
      <span class="emoji-skin">${skin[estadoJogo.genero]}</span>
      <div>
        <strong>${skin.nome}</strong>
        <div style="font-size: 0.85rem; opacity: 0.85;">
          ${jaComprada ? "Desbloqueada" : `Custa 💎 ${skin.preco}`}
        </div>
      </div>
    `;

    const botao = document.createElement("button");
    botao.type = "button";

    if (estaEquipada) {
      botao.textContent = "Em uso";
      botao.className = "btn-secundario";
      botao.disabled = true;
    } else if (jaComprada) {
      botao.textContent = "Equipar";
      botao.className = "btn-primario";
      botao.addEventListener("click", () => {
        estadoJogo.skinEquipada = skin.id;
        atualizarBarraSuperior();
        renderizarLojinha();
      });
    } else {
      botao.textContent = `Comprar (💎 ${skin.preco})`;
      botao.className = "btn-primario";
      botao.disabled = estadoJogo.diamantes < skin.preco;
      botao.addEventListener("click", () => {
        if (estadoJogo.diamantes >= skin.preco) {
          estadoJogo.diamantes -= skin.preco;
          estadoJogo.skinsCompradas.push(skin.id);
          estadoJogo.skinEquipada = skin.id;
          atualizarBarraSuperior();
          renderizarLojinha();
        }
      });
    }

    item.appendChild(info);
    item.appendChild(botao);
    listaSkins.appendChild(item);
  });
}

// ==========================================
// CONTROLE DAS RODADAS E RESPOSTAS
// ==========================================
function mostrarTela(telaEscolhida) {
  telaInicio.hidden = telaEscolhida !== telaInicio;
  telaJogo.hidden = telaEscolhida !== telaJogo;
  telaFim.hidden = telaEscolhida !== telaFim;
  avisarAlturaTela();
}

function iniciarPartida() {
  estadoJogo.rodadaAtual = 0;
  estadoJogo.vidas = 3;
  estadoJogo.pontos = 0;
  estadoJogo.tempoInicio = Date.now();
  // Mantém os diamantes e skins conquistados na sessão atual para o jogador aproveitar!
  atualizarBarraSuperior();
  mostrarTela(telaJogo);
  carregarRodada();
}

function carregarRodada() {
  estadoJogo.respondeuRodada = false;
  caixaFeedback.hidden = true;
  caixaFeedback.className = "caixa-feedback";

  const dados = RODADAS[estadoJogo.rodadaAtual];
  visualSorvete.textContent = dados.sorvete;
  etiquetaPedido.textContent = `Sorvete #${estadoJogo.rodadaAtual + 1}`;
  falaMonstro.textContent = dados.fala;
  textoPergunta.textContent = dados.pergunta;

  gradeOpcoes.innerHTML = "";
  dados.opcoes.forEach((textoOpcao, indice) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-opcao";
    btn.textContent = textoOpcao;
    btn.addEventListener("click", () => verificarResposta(indice, btn));
    gradeOpcoes.appendChild(btn);
  });

  atualizarBarraSuperior();
  avisarAlturaTela();
}

function verificarResposta(indiceEscolhido, botaoClicado) {
  if (estadoJogo.respondeuRodada) return;
  estadoJogo.respondeuRodada = true;

  const dados = RODADAS[estadoJogo.rodadaAtual];
  const todosBotoes = gradeOpcoes.querySelectorAll(".btn-opcao");

  todosBotoes.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === dados.correta) {
      btn.classList.add("correta");
    }
  });

  if (indiceEscolhido === dados.correta) {
    // Acertou o preparo do sorvete!
    estadoJogo.pontos += 100;
    estadoJogo.diamantes += 15;
    caixaFeedback.classList.add("acerto");
    textoFeedback.innerHTML = `<strong>Sorvete perfeito! (+💎 15 diamantes)</strong><br>${dados.explicacao}`;
  } else {
    // Errou: o sorvete derrete e perde 1 coração
    botaoClicado.classList.add("errada");
    visualSorvete.textContent = "🫠💧";
    estadoJogo.vidas -= 1;
    caixaFeedback.classList.add("erro");
    textoFeedback.innerHTML = `<strong>O sorvete derreteu! (-1 ❤️)</strong><br>${dados.explicacao}`;
  }

  atualizarBarraSuperior();
  caixaFeedback.hidden = false;

  if (estadoJogo.vidas <= 0) {
    btnProxima.textContent = "Ver Resultado";
  } else if (estadoJogo.rodadaAtual + 1 >= RODADAS.length) {
    btnProxima.textContent = "Libertar Cachorro Mágico!";
  } else {
    btnProxima.textContent = "Próximo Sorvete";
  }

  avisarAlturaTela();
}

function avancarRodada() {
  if (estadoJogo.vidas <= 0) {
    finalizarJogo(false);
    return;
  }

  estadoJogo.rodadaAtual += 1;
  if (estadoJogo.rodadaAtual >= RODADAS.length) {
    finalizarJogo(true);
  } else {
    carregarRodada();
  }
}

function finalizarJogo(venceu) {
  mostrarTela(telaFim);

  const cenarioFinal = document.getElementById("cenario-final");
  const tituloFim = document.getElementById("titulo-fim");
  const mensagemFim = document.getElementById("mensagem-fim");
  const finalPontos = document.getElementById("final-pontos");
  const finalDiamantes = document.getElementById("final-diamantes");
  const finalSkins = document.getElementById("final-skins");

  const skinAtual = obterSkinObj(estadoJogo.skinEquipada);
  const avatarFinal = skinAtual[estadoJogo.genero];

  if (venceu) {
    cenarioFinal.textContent = `${avatarFinal} 🐶🤝👾 🍨`;
    tituloFim.textContent = "Cachorro Mágico Libertado!";
    mensagemFim.textContent =
      "Os 8 sorvetes gigantes deixaram o Monstro de Gelo super feliz! Ele abriu a jaula, libertou seu cachorro mágico e os dois viraram grandes amigos!";
  } else {
    cenarioFinal.textContent = `🫠 🏰 👾`;
    tituloFim.textContent = "Os sorvetes derreteram!";
    mensagemFim.textContent =
      "Suas vidas acabaram antes de completar os 8 pedidos. Revise os estados físicos da água e tente novamente!";
  }

  const maximoPontos = RODADAS.length * 100;
  finalPontos.textContent = `${estadoJogo.pontos} / ${maximoPontos}`;
  finalDiamantes.textContent = `💎 ${estadoJogo.diamantes}`;
  finalSkins.textContent = `${estadoJogo.skinsCompradas.length} / ${SKINS.length}`;

  const tempoTotalMs = Date.now() - estadoJogo.tempoInicio;

  // Envia pontuação final ao portal
  avisarPortal({
    type: "vrgame:finish",
    score: estadoJogo.pontos,
    maxScore: maximoPontos,
    timeMs: tempoTotalMs,
    detail: { jogo: "as-aventuras-congelantes" }
  });

  avisarAlturaTela();
}

// ==========================================
// EVENTOS DOS BOTÕES
// ==========================================
btnGeneroMenina.addEventListener("click", () => {
  estadoJogo.genero = "menina";
  btnGeneroMenina.classList.add("selecionado");
  btnGeneroMenino.classList.remove("selecionado");
  atualizarBarraSuperior();
});

btnGeneroMenino.addEventListener("click", () => {
  estadoJogo.genero = "menino";
  btnGeneroMenino.classList.add("selecionado");
  btnGeneroMenina.classList.remove("selecionado");
  atualizarBarraSuperior();
});

btnComecar.addEventListener("click", iniciarPartida);
btnProxima.addEventListener("click", avancarRodada);
btnJogarNovamente.addEventListener("click", iniciarPartida);

btnAbrirLoja.addEventListener("click", () => {
  renderizarLojinha();
  modalLoja.hidden = false;
});

btnFecharLoja.addEventListener("click", () => {
  modalLoja.hidden = true;
});

modalLoja.addEventListener("click", (evento) => {
  if (evento.target === modalLoja) {
    modalLoja.hidden = true;
  }
});

btnTema.addEventListener("click", () => {
  const atual = document.documentElement.getAttribute("data-theme");
  const proximo = atual === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", proximo);
});

// Inicialização ao abrir a página
atualizarBarraSuperior();
avisarPortal({ type: "vrgame:ready" });
avisarAlturaTela();