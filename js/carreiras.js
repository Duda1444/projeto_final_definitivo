// ============================================================
// BLOCO 1: BANCO DE DADOS DAS 5 ÁREAS
// ============================================================
const perguntas = [
    {
        texto: "1. Qual tipo de desafio mais chama sua atenção nas aulas?",
        opcoes: [
            { texto: "Entender como circuitos elétricos, painéis e sistemas de energia funcionam", area: "eletroeletronica" },
            { texto: "Projetar peças, entender máquinas, engrenagens e estruturas", area: "mecanica" },
            { texto: "Programar robôs, sensores e linhas de produção automatizadas", area: "automacao" },
            { texto: "Cuidar da saúde humana, ergonomia e prevenção de acidentes", area: "saude" },
            { texto: "Preservar a natureza, tratar água e reduzir impactos ambientais", area: "ambiente" }
        ]
    },
    {
        texto: "2. Se você visitasse uma indústria hoje, o que gostaria de ver primeiro?",
        opcoes: [
            { texto: "Os quadros de comando, distribuição de energia e manutenção elétrica", area: "eletroeletronica" },
            { texto: "As máquinas de usinagem CNC, soldagem e montagem mecânica", area: "mecanica" },
            { texto: "A sala de controle automatizada e os braços robóticos em ação", area: "automacao" },
            { texto: "Os protocolos de segurança e proteção da equipe de trabalho", area: "saude" },
            { texto: "A estação de tratamento de resíduos e reuso de água", area: "ambiente" }
        ]
    },
    {
        texto: "3. Qual matéria escolar faz mais sentido para o seu jeito de pensar?",
        opcoes: [
            { texto: "Física: eletricidade, circuitos, corrente elétrica e magnetismo", area: "eletroeletronica" },
            { texto: "Física: forças, movimento, mecânica e desenho técnico", area: "mecanica" },
            { texto: "Física: sensores, sistemas pneumáticos, hidráulicos e lógica", area: "automacao" },
            { texto: "Biologia: corpo humano, higiene e saúde ocupacional", area: "saude" },
            { texto: "Biologia: ecologia, ciclos naturais e sustentabilidade", area: "ambiente" }
        ]
    },
    {
        texto: "4. Qual impacto você gostaria de gerar no seu futuro trabalho?",
        opcoes: [
            { texto: "Manter sistemas elétricos e eletrônicos funcionando com eficiência", area: "eletroeletronica" },
            { texto: "Construir, projetar e manter máquinas de alta precisão", area: "mecanica" },
            { texto: "Criar linhas de produção inteligentes e automatizadas", area: "automacao" },
            { texto: "Garantir ambientes seguros e saudáveis para os trabalhadores", area: "saude" },
            { texto: "Tornar a produção industrial mais limpa e sustentável", area: "ambiente" }
        ]
    }
];

const resultados = {
    eletroeletronica: {
        titulo: "Física Aplicada: Eletroeletrônica",
        descricao: "Seu perfil combina com a Física aplicada à energia e circuitos! Os cursos de Eletroeletrônica e Eletricidade do SENAI Valinhos são ideais para você.",
        numeroCard: 0
    },
    mecanica: {
        titulo: "Física Aplicada: Mecânica e Fabricação",
        descricao: "Você gosta de ver forças e movimento na prática! Os cursos de Mecânica, Fabricação Mecânica e Usinagem CNC do SENAI Valinhos combinam com você.",
        numeroCard: 1
    },
    automacao: {
        titulo: "Física Aplicada: Automação Industrial e Mecatrônica",
        descricao: "Você tem perfil lógico e tecnológico! Os cursos de Automação Industrial, Mecatrônica e Robótica do SENAI Valinhos são a escolha certa.",
        numeroCard: 2
    },
    saude: {
        titulo: "Biologia Aplicada: Segurança do Trabalho e Saúde Ocupacional",
        descricao: "Você tem foco no bem-estar humano e prevenção de riscos! O curso Técnico em Segurança do Trabalho do SENAI Valinhos combina com você.",
        numeroCard: 3
    },
    ambiente: {
        titulo: "Biologia Aplicada: Meio Ambiente e Sustentabilidade",
        descricao: "Você se preocupa com o equilíbrio ecológico e recursos naturais! Os cursos de Gestão Ambiental e Tratamento de Efluentes têm tudo a ver com você.",
        numeroCard: 4
    }
};

// ============================================================
// BLOCO 2: VARIÁVEIS DE CONTROLE
// ============================================================
let indiceAtual = 0;
let ultimaAreaEscolhida = "eletroeletronica";
let pontos = {
    eletroeletronica: 0,
    mecanica: 0,
    automacao: 0,
    saude: 0,
    ambiente: 0
};

// ============================================================
// BLOCO 3: FUNÇÕES DE LÓGICA
// ============================================================
function mostrarPergunta() {
    let perguntaAtual = perguntas[indiceAtual];
    let totalPerguntas = perguntas.length;

    document.getElementById("quiz-contador").textContent = "Pergunta " + (indiceAtual + 1) + " de " + totalPerguntas;
    document.getElementById("barra-progresso").style.width = (((indiceAtual + 1) / totalPerguntas) * 100) + "%";
    document.getElementById("quiz-pergunta").textContent = perguntaAtual.texto;

    let caixaOpcoes = document.getElementById("quiz-opcoes");
    caixaOpcoes.innerHTML = "";
    let letras = ["A", "B", "C", "D", "E"];

    for (let i = 0; i < perguntaAtual.opcoes.length; i++) {
        let opcao = perguntaAtual.opcoes[i];
        let botao = document.createElement("button");
        botao.className = "opcao-btn";
        botao.innerHTML = '<span class="opcao-letra">' + letras[i] + '</span><span>' + opcao.texto + '</span>';
        botao.onclick = function() {
            registrarResposta(opcao.area);
        };
        caixaOpcoes.appendChild(botao);
    }
}

function registrarResposta(areaEscolhida) {
    // Soma +1 ponto na área clicada e guarda qual foi a última escolhida
    pontos[areaEscolhida] = pontos[areaEscolhida] + 1;
    ultimaAreaEscolhida = areaEscolhida;
    indiceAtual = indiceAtual + 1;

    if (indiceAtual < perguntas.length) {
        mostrarPergunta();
    } else {
        mostrarResultado();
    }
}

function mostrarResultado() {
    let areaVencedora = ultimaAreaEscolhida;
    let maiorPontuacao = pontos[ultimaAreaEscolhida];

    // Verifica se alguma outra área teve MAIS pontos que a última escolhida
    for (let area in pontos) {
        if (pontos[area] > maiorPontuacao) {
            maiorPontuacao = pontos[area];
            areaVencedora = area;
        }
    }

    let perfilFinal = resultados[areaVencedora];

    document.getElementById("quiz-header").style.display = "none";
    document.getElementById("quiz-corpo").style.display = "none";
    document.getElementById("quiz-resultado").style.display = "block";

    document.getElementById("resultado-titulo").textContent = perfilFinal.titulo;
    document.getElementById("resultado-desc").textContent = perfilFinal.descricao;

    document.getElementById("btn-ver-carreiras").onclick = function() {
        let todosOsCards = document.querySelectorAll(".card-carreira");
        let cardRecomendado = todosOsCards[perfilFinal.numeroCard];
        
        if (cardRecomendado) {
            cardRecomendado.scrollIntoView({ behavior: "smooth", block: "center" });
            cardRecomendado.style.outline = "3px solid #06B6D4";
        }
    };
}

function reiniciarQuiz() {
    indiceAtual = 0;
    ultimaAreaEscolhida = "eletroeletronica";
    pontos = { eletroeletronica: 0, mecanica: 0, automacao: 0, saude: 0, ambiente: 0 };

    document.getElementById("resultado-titulo").textContent = "";
    document.getElementById("resultado-desc").textContent = "";

    let todosOsCards = document.querySelectorAll(".card-carreira");
    for (let i = 0; i < todosOsCards.length; i++) {
        todosOsCards[i].style.outline = "none";
    }

    document.getElementById("quiz-resultado").style.display = "none";
    document.getElementById("quiz-header").style.display = "block";
    document.getElementById("quiz-corpo").style.display = "block";

    mostrarPergunta();
}