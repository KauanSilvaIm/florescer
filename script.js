console.log("JS rodando");
console.log(document.querySelectorAll(".btn-continuar").length);
console.log(document.getElementById("bg-music"));
const botoes = document.querySelectorAll(".btn-continuar");
const musica = document.getElementById("bg-music");

console.log("Botões encontrados:", botoes.length);

/* =========================
   TEXTO
========================= */
function animarTexto(secao) {
    const paragrafos = secao.querySelectorAll("p");

    paragrafos.forEach((p, i) => {
        p.classList.remove("p-anim");

        setTimeout(() => {
            p.classList.add("p-anim");
        }, i * 500);
    });
}

/* =========================
   MÚSICA
========================= */
document.addEventListener("click", () => {
    if (!musica) return;

    musica.play().catch(() => {});
}, { once: true });

/* =========================
   TROCA DE CAPÍTULO
========================= */
botoes.forEach(botao => {
    botao.addEventListener("click", () => {

        const atual = botao.closest("section");
        const proxima = atual?.nextElementSibling;

        if (!proxima) return;

        atual.classList.add("hidden");
        proxima.classList.remove("hidden");

        animarTexto(proxima);

        document.body.className = "";
        document.body.classList.add("cap-" + proxima.id);
    });
});

function verificarSenha() {
    const senha = document.getElementById("senha").value;

    if (senha === "florescer") {

        // esconde login
        document.getElementById("tela-login").style.display = "none";

        // libera intro
        const intro = document.querySelector("#intro");
        if (intro) intro.classList.remove("hidden");

    } else {
        document.getElementById("erro").innerText = "Senha incorreta";
    }
}