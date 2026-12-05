const quizQuestions = [
    {
        q: "1. Qual tipo de desafio mais chama sua atenção nas aulas?",
        options: [
            { text: "Entender como circuitos elétricos, sensores e robôs funcionam", area: "eletro_auto" },
            { text: "Projetar peças, entender máquinas, engrenagens e estruturas", area: "mecanica" },
            { text: "Cuidar da saúde humana, ergonomia e prevenção de acidentes", area: "saude" },
            { text: "Preservar a natureza, tratar água e reduzir impactos ambientais", area: "ambiente" }
        ]
    },
    {
        q: "2. Se você visitasse uma indústria hoje, o que gostaria de ver primeiro?",
        options: [
            { text: "A sala de controle automatizada e os braços robóticos em ação", area: "eletro_auto" },
            { text: "As máquinas de usinagem CNC, soldagem e montagem mecânica", area: "mecanica" },
            { text: "Os protocolos de segurança e proteção da equipe de trabalho", area: "saude" },
            { text: "A estação de tratamento de resíduos e reuso de água", area: "ambiente" }
        ]
    },
    {
        q: "3. Qual matéria escolar faz mais sentido para o seu jeito de pensar?",
        options: [
            { text: "Física: eletricidade, magnetismo e automação", area: "eletro_auto" },
            { text: "Física: forças, movimento, mecânica e desenho técnico", area: "mecanica" },
            { text: "Biologia: corpo humano, higiene e saúde ocupacional", area: "saude" },
            { text: "Biologia: ecologia, ciclos naturais e sustentabilidade", area: "ambiente" }
        ]
    },
    {
        q: "4. Qual impacto você gostaria de gerar no seu futuro trabalho?",
        options: [
            { text: "Criar sistemas inteligentes e mais eficientes na indústria", area: "eletro_auto" },
            { text: "Construir e manter máquinas de alta precisão", area: "mecanica" },
            { text: "Garantir ambientes seguros e saudáveis para os trabalhadores", area: "saude" },
            { text: "Tornar a produção industrial mais limpa e sustentável", area: "ambiente" }
        ]
    }
];

// 2. Resultados conectados aos cards da sua página
const quizResults = {
    eletro_auto: {
        title: "Física Aplicada: Eletroeletrônica & Automação",
        desc: "Você tem perfil lógico e tecnológico! Os cursos de Eletroeletrônica, Automação Industrial e Mecatrônica do SENAI Valinhos combinam perfeitamente com você.",
        cardIndex: 0 // Rola até o 1º card (Eletroeletrônica)
    },
    mecanica: {
        title: "Física Aplicada: Mecânica & Fabricação",
        desc: "Você gosta de ver a física acontecendo na prática! Os cursos de Mecânica, Fabricação Mecânica e Usinagem CNC são ideais para o seu perfil.",
        cardIndex: 1 // Rola até o 2º card (Mecânica)
    },
    saude: {
        title: "Biologia Aplicada: Segurança do Trabalho & Saúde",
        desc: "Você tem foco no bem-estar humano e prevenção de riscos! O curso Técnico em Segurança do Trabalho do SENAI é a escolha certa.",
        cardIndex: 3 // Rola até o 4º card (Segurança do Trabalho)
    },
    ambiente: {
        title: "Biologia Aplicada: Meio Ambiente & Sustentabilidade",
        desc: "Você se preocupa com o equilíbrio ecológico e recursos naturais! Os cursos de Gestão Ambiental e Tratamento de Efluentes têm tudo a ver com você.",
        cardIndex: 4 // Rola até o 5º card (Meio Ambiente)
    }
};

// 3. Variáveis de controle do Quiz
let perguntaAtual = 0;
let pontuacao = { eletro_auto: 0, mecanica: 0, saude: 0, ambiente: 0 };

// 4. Função que desenha a pergunta na tela
function carregarPergunta() {
    const dados = quizQuestions[perguntaAtual];
    const total = quizQuestions.length;

    // Atualiza contador e barra de progresso
    document.getElementById("quiz-contador").textContent = `Pergunta ${perguntaAtual + 1} de ${total}`;
    const porcentagem = ((perguntaAtual + 1) / total) * 100;
    document.getElementById("barra-progresso").style.width = `${porcentagem}%`;

    // Atualiza texto da pergunta
    const elPergunta = document.getElementById("quiz-pergunta");
    elPergunta.textContent = dados.q;

    // Reinicia animação suave
    const corpo = document.getElementById("quiz-corpo");
    corpo.classList.remove("animar-entrada");
    void corpo.offsetWidth; // Força o navegador a reiniciar a animação
    corpo.classList.add("animar-entrada");

    // Cria os botões das alternativas
    const containerOpcoes = document.getElementById("quiz-opcoes");
    containerOpcoes.innerHTML = "";
    const letras = ["A", "B", "C", "D"];

    dados.options.forEach((opcao, index) => {
        const botao = document.createElement("button");
        botao.className = "opcao-btn";
        botao.innerHTML = `
            <span class="opcao-letra">${letras[index]}</span>
            <span class="opcao-texto">${opcao.text}</span>
        `;
        botao.onclick = () => selecionarOpcao(opcao.area);
        containerOpcoes.appendChild(botao);
    });
}

// 5. Função executada quando o aluno clica em uma resposta
function selecionarOpcao(areaEscolhida) {
    pontuacao[areaEscolhida]++;
    perguntaAtual++;

    if (perguntaAtual < quizQuestions.length) {
        carregarPergunta();
    } else {
        mostrarResultado();
    }
}

// 6. Calcula a área vencedora e mostra o resultado
function mostrarResultado() {
    let areaVencedora = "eletro_auto";
    let maiorPonto = -1;

    for (const area in pontuacao) {
        if (pontuacao[area] > maiorPonto) {
            maiorPonto = pontuacao[area];
            areaVencedora = area;
        }
    }
const resultado = quizResults[areaVencedora];

    document.getElementById("quiz-corpo").style.display = "none";
    document.getElementById("quiz-header")?.style.setProperty("display", "none");
    
    const telaResultado = document.getElementById("quiz-resultado");
    telaResultado.style.display = "block";

    document.getElementById("resultado-titulo").textContent = resultado.title;
    document.getElementById("resultado-desc").textContent = resultado.desc;

    // Faz o botão levar o aluno direto para o card recomendado lá em cima
    document.getElementById("btn-ver-carreiras").onclick = () => {
        const cards = document.querySelectorAll(".card-carreira");
        const cardAlvo = cards[resultado.cardIndex];
        if (cardAlvo) {
            cardAlvo.scrollIntoView({ behavior: "smooth", block: "center" });
            cardAlvo.style.outline = "3px solid #06B6D4";
            setTimeout(() => { cardAlvo.style.outline = "none"; }, 3000);
        }
    };
}

// 7. Reinicia o quiz do zero
function reiniciarQuiz() {
    perguntaAtual = 0;
    pontuacao = { eletro_auto: 0, mecanica: 0, saude: 0, ambiente: 0 };
    document.getElementById("quiz-resultado").style.display = "none";
    document.getElementById("quiz-corpo").style.display = "block";
    carregarPergunta();
}

// Inicia a primeira pergunta assim que a página carregar
document.addEventListener("DOMContentLoaded", carregarPergunta);