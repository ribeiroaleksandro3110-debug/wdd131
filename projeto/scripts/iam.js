const menuButton = document.querySelector(".menu-button");
const mainNav = document.querySelector(".main-nav");
const siteHeader = document.querySelector(".site-header");

function fecharMenu() {
    if (!mainNav || !menuButton) {
        return;
    }
    mainNav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "Menu";
}

if (menuButton && mainNav) {
    menuButton.addEventListener("click", (event) => {
        event.stopPropagation();
        const isOpen = mainNav.classList.toggle("open");
        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuButton.textContent = isOpen ? "Fechar" : "Menu";
    });

    mainNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", fecharMenu);
    });

    // Fecha o menu cascata ao clicar fora dele (mobile)
    document.addEventListener("click", (event) => {
        if (mainNav.classList.contains("open") && siteHeader && !siteHeader.contains(event.target)) {
            fecharMenu();
        }
    });

    // Fecha o menu cascata com a tecla Escape
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            fecharMenu();
        }
    });
}

const contactForm = document.querySelector("#form-contato");
if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const status = document.querySelector("#form-status");
        if (status) {
            status.textContent = "Mensagem preparada! Em breve entraremos em contato.";
        }
        contactForm.reset();
    });
}

// Portfólio: toque/click vira o card (no celular não há hover)
document.querySelectorAll('.portfolio-item').forEach(function (card) {
    card.addEventListener('click', function () {
        card.classList.toggle('flipped');
    });
    card.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            card.classList.toggle('flipped');
        }
    });
});
