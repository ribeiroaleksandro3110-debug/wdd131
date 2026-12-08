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

function alternarMenu(evento) {
    evento.stopPropagation();
    const estaAberto = navegacaoPrincipal.classList.toggle("aberto");
    botaoMenu.setAttribute("aria-expanded", String(estaAberto));
    botaoMenu.textContent = estaAberto ? "Fechar" : "Menu";
}

if (botaoMenu && navegacaoPrincipal) {
    botaoMenu.addEventListener("click", alternarMenu);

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

// Cabeçalho esconde ao rolar para baixo e reaparece ao rolar para cima
let ultimaPosicaoRolagem = window.scrollY;
function controlarCabecalhoRolagem() {
    if (!cabecalhoSite) {
        return;
    }
    const posicaoAtual = window.scrollY;
    const menuAberto = navegacaoPrincipal && navegacaoPrincipal.classList.contains("aberto");
    if (posicaoAtual > 120 && posicaoAtual > ultimaPosicaoRolagem && !menuAberto) {
        cabecalhoSite.classList.add("oculto");
    } else if (posicaoAtual < ultimaPosicaoRolagem || posicaoAtual <= 120) {
        cabecalhoSite.classList.remove("oculto");
    }
    ultimaPosicaoRolagem = posicaoAtual;
}
window.addEventListener("scroll", controlarCabecalhoRolagem, { passive: true });

// Data da última modificação da página, com hora e minuto
function exibirUltimaModificacao() {
    const elemento = document.querySelector("#ultima-modificacao");
    if (!elemento) {
        return;
    }
    const dataModificacao = new Date(document.lastModified);
    elemento.textContent = dataModificacao.toLocaleString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });
}
exibirUltimaModificacao();

// Formulário de contato
const camposObrigatorios = ["nome", "email", "mensagem"];
const formularioContato = document.querySelector("#form-contato");

function enviarFormulario(evento) {
    evento.preventDefault();
    const camposVazios = camposObrigatorios.filter((id) => {
        const campo = document.getElementById(id);
        return !campo || !campo.value.trim();
    });
    const statusFormulario = document.querySelector("#status-formulario");
    if (camposVazios.length > 0) {
        if (statusFormulario) {
            statusFormulario.textContent = "Preencha os campos obrigatórios antes de enviar.";
        }
        return;
    }
    const dadosMensagem = {
        nome: document.getElementById("nome").value.trim(),
        email: document.getElementById("email").value.trim(),
        tipo: document.getElementById("tipo").value,
        mensagem: document.getElementById("mensagem").value.trim()
    };
    if (statusFormulario) {
        statusFormulario.textContent = `Mensagem de ${dadosMensagem.nome} preparada! Em breve entraremos em contato.`;
    }
    formularioContato.reset();
}

if (formularioContato) {
    formularioContato.addEventListener("submit", enviarFormulario);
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
