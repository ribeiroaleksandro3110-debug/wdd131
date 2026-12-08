const menuButton = document.querySelector(".menu-button");
const mainNav = document.querySelector(".main-nav");

if (menuButton && mainNav) {
    menuButton.addEventListener("click", () => {
        const isOpen = mainNav.classList.toggle("open");
        menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            mainNav.classList.remove("open");
            menuButton.setAttribute("aria-expanded", "false");
        });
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