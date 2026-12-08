const botaoMenu = document.querySelector(".botao-menu");
const navegacaoPrincipal = document.querySelector(".navegacao-principal");
const cabecalhoSite = document.querySelector(".cabecalho-site");

function fecharMenu() {
    if (!navegacaoPrincipal || !botaoMenu) {
        return;
    }
    navegacaoPrincipal.classList.remove("aberto");
    botaoMenu.setAttribute("aria-expanded", "false");
    botaoMenu.textContent = "Menu";
}

if (botaoMenu && navegacaoPrincipal) {
    botaoMenu.addEventListener("click", (evento) => {
        evento.stopPropagation();
        const estaAberto = navegacaoPrincipal.classList.toggle("aberto");
        botaoMenu.setAttribute("aria-expanded", String(estaAberto));
        botaoMenu.textContent = estaAberto ? "Fechar" : "Menu";
    });

    navegacaoPrincipal.querySelectorAll("a").forEach((enlace) => {
        enlace.addEventListener("click", fecharMenu);
    });

    // Fecha o menu cascata ao clicar fora dele (mobile)
    document.addEventListener("click", (evento) => {
        if (navegacaoPrincipal.classList.contains("aberto") && cabecalhoSite && !cabecalhoSite.contains(evento.target)) {
            fecharMenu();
        }
    });

    // Fecha o menu cascata com a tecla Escape
    document.addEventListener("keydown", (evento) => {
        if (evento.key === "Escape") {
            fecharMenu();
        }
    });
}

const formularioContato = document.querySelector("#form-contato");
if (formularioContato) {
    formularioContato.addEventListener("submit", (evento) => {
        evento.preventDefault();
        const statusFormulario = document.querySelector("#status-formulario");
        if (statusFormulario) {
            statusFormulario.textContent = "Mensagem preparada! Em breve entraremos em contato.";
        }
        formularioContato.reset();
    });
}

// Portfólio: toque ou clique vira o cartão (no celular não há passagem do mouse)
document.querySelectorAll('.item-portifolio').forEach(function (cartao) {
    cartao.addEventListener('click', function () {
        cartao.classList.toggle('virado');
    });
    cartao.addEventListener('keydown', function (evento) {
        if (evento.key === 'Enter' || evento.key === ' ') {
            evento.preventDefault();
            cartao.classList.toggle('virado');
        }
    });
});
