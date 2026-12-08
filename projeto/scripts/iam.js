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

// Rascunho do formulário salvo no navegador (localStorage)
const chaveRascunhoFormulario = "iam-formulario-contato";

function salvarRascunhoFormulario() {
    if (!formularioContato) {
        return;
    }
    const rascunho = {
        nome: document.getElementById("nome").value,
        email: document.getElementById("email").value,
        tipo: document.getElementById("tipo").value,
        mensagem: document.getElementById("mensagem").value
    };
    localStorage.setItem(chaveRascunhoFormulario, JSON.stringify(rascunho));
}

function restaurarRascunhoFormulario() {
    if (!formularioContato) {
        return;
    }
    const salvo = localStorage.getItem(chaveRascunhoFormulario);
    if (!salvo) {
        return;
    }
    try {
        const rascunho = JSON.parse(salvo);
        if (rascunho.nome) {
            document.getElementById("nome").value = rascunho.nome;
        }
        if (rascunho.email) {
            document.getElementById("email").value = rascunho.email;
        }
        if (rascunho.tipo) {
            document.getElementById("tipo").value = rascunho.tipo;
        }
        if (rascunho.mensagem) {
            document.getElementById("mensagem").value = rascunho.mensagem;
        }
    } catch (erro) {
        localStorage.removeItem(chaveRascunhoFormulario);
    }
}

function enviarFormulario(evento) {
    evento.preventDefault();
    const camposVazios = camposObrigatorios.filter((id) => {
        const campo = document.getElementById(id);
        return !campo || !campo.value.trim();
    });
    const statusFormulario = document.querySelector("#status-formulario");
    if (camposVazios.length > 0) {
        if (statusFormulario) {
            statusFormulario.textContent = `Preencha os campos obrigatórios antes de enviar: ${camposVazios.join(", ")}.`;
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
    localStorage.removeItem(chaveRascunhoFormulario);
    formularioContato.reset();
}

if (formularioContato) {
    formularioContato.addEventListener("submit", enviarFormulario);
    formularioContato.addEventListener("input", salvarRascunhoFormulario);
    restaurarRascunhoFormulario();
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

// Botão voltar ao topo
const botaoTopo = document.querySelector("#botao-topo");
function controlarBotaoTopo() {
    if (!botaoTopo) {
        return;
    }
    if (window.scrollY > 400) {
        botaoTopo.classList.add("visivel");
    } else {
        botaoTopo.classList.remove("visivel");
    }
}
function voltarAoTopo() {
    window.scrollTo({ top: 0, behavior: "smooth" });
}
if (botaoTopo) {
    botaoTopo.addEventListener("click", voltarAoTopo);
}
window.addEventListener("scroll", controlarBotaoTopo, { passive: true });

// Lightbox do portfólio: clique na foto abre a foto ampliada
const lightbox = document.querySelector("#lightbox");
const lightboxImagem = document.querySelector("#lightbox-imagem");
const lightboxLegenda = document.querySelector("#lightbox-legenda");
const botaoFecharLightbox = document.querySelector("#lightbox-fechar");

function abrirLightbox(imagem) {
    if (!lightbox || !lightboxImagem) {
        return;
    }
    lightboxImagem.src = imagem.src;
    lightboxImagem.alt = imagem.alt;
    if (lightboxLegenda) {
        lightboxLegenda.textContent = imagem.alt;
    }
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    if (botaoFecharLightbox) {
        botaoFecharLightbox.focus();
    }
}

function fecharLightbox() {
    if (!lightbox) {
        return;
    }
    lightbox.hidden = true;
    document.body.style.overflow = "";
}

if (lightbox) {
    document.querySelectorAll(".frente-portifolio img").forEach((imagem) => {
        imagem.addEventListener("click", (evento) => {
            evento.stopPropagation();
            abrirLightbox(imagem);
        });
    });
    if (botaoFecharLightbox) {
        botaoFecharLightbox.addEventListener("click", fecharLightbox);
    }
    lightbox.addEventListener("click", (evento) => {
        if (evento.target === lightbox) {
            fecharLightbox();
        }
    });
    document.addEventListener("keydown", (evento) => {
        if (evento.key === "Escape" && !lightbox.hidden) {
            fecharLightbox();
        }
    });
}
