
/* 🌱 ENTRAR NO JOGO */
function jogar() {
    document.getElementById("menu").style.display = "none";
    document.getElementById("jogo").style.display = "block";
}

/* 🗺️ ABRIR TELAS */
function abrirPlantacao() {
    document.getElementById("jogo").style.display = "none";
    document.getElementById("plantacaoTela").style.display = "block";
}

function abrirAnimais() {
    document.getElementById("jogo").style.display = "none";
    document.getElementById("animaisTela").style.display = "block";
}

function abrirLoja() {
    document.getElementById("jogo").style.display = "none";
    document.getElementById("lojaTela").style.display = "block";
}

function abrirInventario() {
    document.getElementById("jogo").style.display = "none";
    document.getElementById("inventarioTela").style.display = "block";
}

/* 🔙 VOLTAR PRO MAPA */
function voltarMapa() {
    document.querySelectorAll(".telaQuiz").forEach(tela => {
        tela.style.display = "none";
    });

    document.getElementById("jogo").style.display = "block";
}

/* 🌱 PLANTAÇÃO */
function respostaPlantacao(correto, botao) {

    if (correto) {
        botao.classList.add("correto");

        document.getElementById("expPlantacao").innerText =
            "✔ O adubo orgânico melhora o solo, aumenta nutrientes e evita poluição.";
    } else {
        botao.classList.add("errado");

        document.getElementById("expPlantacao").innerText =
            "✖ O adubo químico pode aumentar produção, mas prejudica o solo e a água.";
    }
}

/* 🐄 ANIMAIS */
function respostaAnimais(correto, botao) {

    if (correto) {
        botao.classList.add("correto");

        document.getElementById("expAnimais").innerText =
            "✔ O equilíbrio alimentar garante saúde, produção de leite e bem-estar animal.";
    } else {
        botao.classList.add("errado");

        document.getElementById("expAnimais").innerText =
            "✖ O desequilíbrio causa problemas digestivos e reduz a produtividade.";
    }
}

/* 🏪 LOJA */
function respostaLoja(correto, botao) {

    if (correto) {
        botao.classList.add("correto");

        document.getElementById("expLoja").innerText =
            "✔ Bioinsumos são sustentáveis e protegem o meio ambiente.";
    } else {
        botao.classList.add("errado");

        document.getElementById("expLoja").innerText =
            "✖ Insumos químicos aumentam impacto ambiental e degradam o solo.";
    }
}

/* 📦 INVENTÁRIO */
function respostaInventario(correto, botao) {

    if (correto) {
        botao.classList.add("correto");

        document.getElementById("expInventario").innerText =
            "✔ Organizar agora evita perdas e melhora a gestão da fazenda.";
    } else {
        botao.classList.add("errado");

        document.getElementById("expInventario").innerText =
            "✖ Deixar para depois gera desorganização e prejuízos.";
    }
}
