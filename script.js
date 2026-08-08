// =====================================
// FOTO AMPLIADA
// =====================================

const janela = document.getElementById("janela");
const imagemGrande = document.getElementById("imagemGrande");
const legenda = document.getElementById("legenda");

function abrirFoto(imagem, texto) {
    imagemGrande.src = imagem;
    legenda.textContent = texto;

    janela.style.display = "flex";
}

function fecharFoto() {
    janela.style.display = "none";

    imagemGrande.src = "";
}


// Fechar clicando fora da foto

janela.addEventListener("click", function (evento) {
    if (evento.target === janela) {
        fecharFoto();
    }
});


// Fechar com ESC

document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape") {
        fecharFoto();
    }
});


// =====================================
// CORAÇÕES CAINDO
// =====================================

const containerCoracoes = document.getElementById("coracoes");

function criarCoracao() {

    const coracao = document.createElement("div");

    coracao.className = "coracao";

    const simbolos = [
        "💙",
        "🤍",
        "✨",
        "💙",
        "✦"
    ];

    coracao.textContent =
        simbolos[
            Math.floor(Math.random() * simbolos.length)
        ];

    coracao.style.left =
        Math.random() * 100 + "%";

    coracao.style.fontSize =
        14 + Math.random() * 20 + "px";

    coracao.style.animationDuration =
        5 + Math.random() * 5 + "s";

    containerCoracoes.appendChild(coracao);

    setTimeout(function () {
        coracao.remove();
    }, 10000);
}

setInterval(criarCoracao, 350);


// =====================================
// MÚSICA
// =====================================

const musica = document.getElementById("musica");


// Tenta iniciar automaticamente

window.addEventListener("load", function () {

    musica.volume = 0.35;

    const tentativa = musica.play();

    if (tentativa !== undefined) {

        tentativa.catch(function () {

            console.log(
                "O navegador bloqueou o autoplay. A música será iniciada na primeira interação."
            );

        });

    }

});


// Caso o navegador bloqueie o autoplay,
// inicia na primeira interação do visitante.

function iniciarMusica() {

    if (musica.paused) {

        musica.volume = 0.35;

        musica.play().catch(function () {});

    }

    document.removeEventListener(
        "click",
        iniciarMusica
    );

    document.removeEventListener(
        "touchstart",
        iniciarMusica
    );

    document.removeEventListener(
        "keydown",
        iniciarMusica
    );
}

document.addEventListener(
    "click",
    iniciarMusica
);

document.addEventListener(
    "touchstart",
    iniciarMusica
);

document.addEventListener(
    "keydown",
    iniciarMusica
);


// =====================================
// ANIMAÇÃO DAS FOTOS
// =====================================

const fotos =
    document.querySelectorAll(".polaroid");

fotos.forEach(function (foto, indice) {

    foto.style.opacity = "0";

    foto.style.transform +=
        " translateY(30px)";

    setTimeout(function () {

        foto.style.transition =
            "opacity 0.8s ease, transform 0.8s ease";

        foto.style.opacity = "1";

        foto.style.transform =
            foto.style.transform.replace(
                " translateY(30px)",
                ""
            );

    }, 300 + indice * 180);

});


// =====================================
// CONSOLE
// =====================================

console.log(
    "💙 Feliz Dia dos Pais! Site carregado."
);