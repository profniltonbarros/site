
// =====================================
// MENU HAMBURGUER
// =====================================

// Seleciona os elementos HTML
const botaoMenu = document.querySelector(".menu-toggle");
const menu = document.querySelector("#menu");

// Evento de clique no botão
botaoMenu.addEventListener("click", () => {

    // Abre ou fecha o menu
    const aberto = menu.classList.toggle("aberto");

    // Altera a aparência do botão
    botaoMenu.classList.toggle("ativo", aberto);

    // Atualiza informações de acessibilidade
    botaoMenu.setAttribute("aria-expanded", String(aberto));

    botaoMenu.setAttribute(
        "aria-label",
        aberto ? "Fechar menu" : "Abrir menu"
    );

});

// Fecha o menu quando um link é selecionado
menu.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {

        menu.classList.remove("aberto");
        botaoMenu.classList.remove("ativo");

        botaoMenu.setAttribute("aria-expanded", "false");
        botaoMenu.setAttribute("aria-label", "Abrir menu");

    });

});


// =====================================
// DEPOIMENTOS
// =====================================

// Lista com 12 depoimentos fictícios
const depoimentos = [

    [
        "A equipe nos ajudou a organizar processos e enxergar riscos que antes passavam despercebidos.",
        "Mariana Costa",
        "Gerente de TI"
    ],

    [
        "O atendimento foi claro desde o diagnóstico até as recomendações. Hoje temos mais confiança.",
        "Rafael Mendes",
        "Diretor administrativo"
    ],

    [
        "Conseguimos evoluir nossa cultura de segurança com orientações práticas para todos os colaboradores.",
        "Camila Rocha",
        "Coordenadora de RH"
    ],

    [
        "A parceria trouxe mais visibilidade sobre nossos ativos e prioridades de proteção.",
        "Eduardo Lima",
        "Gestor de tecnologia"
    ],

    [
        "As orientações foram objetivas e adequadas à realidade da nossa empresa.",
        "Patrícia Alves",
        "Empresária"
    ],

    [
        "O trabalho de conscientização ajudou nossa equipe a reconhecer tentativas de fraude.",
        "Bruno Martins",
        "Coordenador operacional"
    ],

    [
        "Tivemos apoio para revisar políticas e melhorar nossos procedimentos internos.",
        "Fernanda Souza",
        "Analista de compliance"
    ],

    [
        "A comunicação é transparente e as entregas são apresentadas de forma muito didática.",
        "Lucas Ferreira",
        "Líder de projetos"
    ],

    [
        "Passamos a tratar segurança como parte da estratégia, não apenas como suporte técnico.",
        "Juliana Ribeiro",
        "Diretora comercial"
    ],

    [
        "O diagnóstico mostrou oportunidades de melhoria e nos ajudou a definir um plano de ação.",
        "André Carvalho",
        "CEO"
    ],

    [
        "A equipe demonstrou cuidado com nossos dados e com a continuidade da operação.",
        "Beatriz Nunes",
        "Gestora financeira"
    ],

    [
        "Foi importante contar com especialistas que explicam os riscos sem complicar o assunto.",
        "Thiago Barros",
        "Empreendedor"
    ]

];


// =====================================
// ELEMENTOS DO CARROSSEL
// =====================================

const trilho = document.querySelector("#trilho-carrossel");

const paginacao = document.querySelector("#paginacao");

const anterior = document.querySelector(".anterior");

const proximo = document.querySelector(".proximo");


// Índice do depoimento atual
let indice = 0;

// Temporizador da rotação automática
let temporizador;


// =====================================
// CRIAR OS DEPOIMENTOS
// =====================================

depoimentos.forEach(([texto, nome, cargo], i) => {

    // Cria as iniciais do nome
    const iniciais = nome
        .split(" ")
        .map(parte => parte[0])
        .slice(0, 2)
        .join("");

    // Cria um elemento article
    const artigo = document.createElement("article");

    artigo.className = "depoimento";

    // Insere o conteúdo HTML
    artigo.innerHTML = `

        <div class="depoimento-conteudo">

            <div class="estrelas"
                 aria-label="5 de 5 estrelas">
                ★★★★★
            </div>

            <blockquote>
                “${texto}”
            </blockquote>

            <div class="autor">

                <span class="avatar" aria-hidden="true">
                    ${iniciais}
                </span>

                <p>
                    <strong>${nome}</strong>
                    <small>${cargo}</small>
                </p>

            </div>

        </div>

    `;

    // Adiciona o depoimento ao carrossel
    trilho.appendChild(artigo);


    // Cria o indicador de navegação
    const ponto = document.createElement("button");

    ponto.type = "button";

    ponto.setAttribute(
        "aria-label",
        `Ir para o depoimento ${i + 1}`
    );

    // Evento de clique no indicador
    ponto.addEventListener("click", () => {

        indice = i;

        atualizarCarrossel();

        reiniciarAutomatico();

    });

    paginacao.appendChild(ponto);

});


// =====================================
// DEFINIR QUANTIDADE VISÍVEL
// =====================================

function quantidadeVisivel() {

    // Smartphone
    if (window.innerWidth <= 640) {
        return 1;
    }

    // Tablet
    if (window.innerWidth <= 900) {
        return 2;
    }

    // Computador
    return 3;

}


// =====================================
// ATUALIZAR CARROSSEL
// =====================================

function atualizarCarrossel() {

    // Quantidade de cards na tela
    const visiveis = quantidadeVisivel();

    // Última posição possível
    const maximo = depoimentos.length - visiveis;

    // Verifica os limites
    if (indice > maximo) {
        indice = 0;
    }

    if (indice < 0) {
        indice = maximo;
    }

    // Calcula o deslocamento
    const largura = 100 / visiveis;

    // Move os cards
    trilho.style.transform =
        `translateX(-${indice * largura}%)`;

    // Atualiza os indicadores
    [...paginacao.children].forEach((ponto, i) => {

        ponto.setAttribute(
            "aria-current",
            String(i === indice)
        );

    });

}


// =====================================
// PRÓXIMO DEPOIMENTO
// =====================================

function avancar() {

    const maximo =
        depoimentos.length - quantidadeVisivel();

    if (indice >= maximo) {

        indice = 0;

    } else {

        indice++;

    }

    atualizarCarrossel();

}


// =====================================
// DEPOIMENTO ANTERIOR
// =====================================

function voltar() {

    const maximo =
        depoimentos.length - quantidadeVisivel();

    if (indice <= 0) {

        indice = maximo;

    } else {

        indice--;

    }

    atualizarCarrossel();

}


// =====================================
// ROTAÇÃO AUTOMÁTICA
// =====================================

function reiniciarAutomatico() {

    // Cancela o temporizador anterior
    clearInterval(temporizador);

    // Avança a cada 5 segundos
    temporizador = setInterval(avancar, 5000);

}


// =====================================
// EVENTOS DOS BOTÕES
// =====================================

// Botão anterior
anterior.addEventListener("click", () => {

    voltar();

    reiniciarAutomatico();

});

// Botão próximo
proximo.addEventListener("click", () => {

    avancar();

    reiniciarAutomatico();

});


// =====================================
// RESPONSIVIDADE DO CARROSSEL
// =====================================

// Atualiza o carrossel ao redimensionar
window.addEventListener("resize", atualizarCarrossel);


// =====================================
// INICIALIZAÇÃO
// =====================================

// Respeita a preferência do usuário
// por movimento reduzido.
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

    reiniciarAutomatico();

}

// Exibe a posição inicial
atualizarCarrossel();
