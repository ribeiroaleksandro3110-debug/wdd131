
const anoAtual = new Date().getFullYear();

document.querySelector("#currentyear").textContent = anoAtual;

const [mes, dia, ano, hora, minuto] = document.lastModified.match(
  /^(\d{1,2})\/(\d{1,2})\/(\d{4})\s+(\d{1,2}):(\d{2})/
).slice(1);
const ultimaModificacao =
  `${dia.padStart(2, "0")}/${mes.padStart(2, "0")}/${ano} ` +
  `${hora.padStart(2, "0")}:${minuto}`;

document.querySelector("#lastModified").textContent = ultimaModificacao;

const menuBotao = document.querySelector("#menu");
const navegacao = document.querySelector(".navigation");

if (menuBotao && navegacao) {

    menuBotao.addEventListener("click", () => {

        const aberto = navegacao.classList.toggle("show");

        menuBotao.setAttribute("aria-expanded", String(aberto));

        menuBotao.setAttribute(
            "aria-label",
            aberto ? "Fechar menu" : "Abrir menu"
        );

        menuBotao.textContent = aberto ? "✕" : "☰";
    });
}

const templos = [
  {
    nomeDoTemplo: "Aba Nigeria",
    localizacao: "Aba, Nigéria",
    consagracao: "2005-08-07",
    area: 11500,
    urlDaImagem:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/aba-nigeria/400x250/aba-nigeria-temple-lds-273999-wallpaper.jpg"
  },
  {
    nomeDoTemplo: "Manti Utah",
    localizacao: "Manti, Utah, Estados Unidos",
    consagracao: "1888-05-21",
    area: 74792,
    urlDaImagem:
      "https://churchofjesuschristtemples.org/assets/img/temples/manti-utah-temple/manti-utah-temple-40551-main.jpg"
  },
  {
    nomeDoTemplo: "Logan Utah",
    localizacao: "Logan, Utah, Estados Unidos",
    consagracao: "1884-05-17",
    area: 119619,
    urlDaImagem:
      "https://churchofjesuschristtemples.org/assets/img/temples/logan-utah-temple/logan-utah-temple-40550-main.jpg"
  },
  {
    nomeDoTemplo: "Payson Utah",
    localizacao: "Payson, Utah, Estados Unidos",
    consagracao: "2015-06-07",
    area: 96630,
    urlDaImagem:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/payson-utah/400x225/payson-utah-temple-exterior-1416671-wallpaper.jpg"
  },
  {
    nomeDoTemplo: "Yigo Guam",
    localizacao: "Yigo, Guam",
    consagracao: "2022-05-22",
    area: 6861,
    urlDaImagem:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/yigo-guam/400x250/yigo_guam_temple_2.jpg"
  },
  {
    nomeDoTemplo: "Washington D.C.",
    localizacao: "Kensington, Maryland, Estados Unidos",
    consagracao: "1974-11-19",
    area: 156558,
    urlDaImagem:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/washington-dc/400x250/washington_dc_temple-exterior-2.jpeg"
  },
  {
    nomeDoTemplo: "Lima Peru",
    localizacao: "Lima, Peru",
    consagracao: "1986-01-10",
    area: 9600,
    urlDaImagem:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/lima-peru/400x250/lima-peru-temple-evening-1075606-wallpaper.jpg"
  },
  {
    nomeDoTemplo: "Cidade do México, México",
    localizacao: "Cidade do México, México",
    consagracao: "1983-12-02",
    area: 116642,
    urlDaImagem:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/mexico-city-mexico/400x250/mexico-city-temple-exterior-1518361-wallpaper.jpg"
  },
  {
    nomeDoTemplo: "Belém Brasil",
    localizacao: "Belém, Pará, Brasil",
    consagracao: "2022-11-20",
    area: 28675,
    urlDaImagem:
      "https://churchofjesuschristtemples.org/assets/img/temples/belem-brazil-temple/belem-brazil-temple-31310-main.jpg"
  },
  {
    nomeDoTemplo: "Salt Lake",
    localizacao: "Salt Lake City, Utah, Estados Unidos",
    consagracao: "1893-04-06",
    area: 253015,
    urlDaImagem:
      "https://churchofjesuschristtemples.org/assets/img/temples/salt-lake-temple/salt-lake-temple-75244-main.jpg"
  },
  {
    nomeDoTemplo: "Cobán Guatemala",
    localizacao: "Cobán, Guatemala",
    consagracao: "2024-06-09",
    area: 8772,
    urlDaImagem:
      "https://churchofjesuschristtemples.org/assets/img/temples/coban-guatemala-temple/coban-guatemala-temple-46348-main.jpg"
  },
  {
    nomeDoTemplo: "Lisboa Portugal",
    localizacao: "Lisboa, Portugal",
    consagracao: "2019-09-15",
    area: 23730,
    urlDaImagem:
      "https://churchofjesuschristtemples.org/assets/img/temples/lisbon-portugal-temple/lisbon-portugal-temple-6315-main.jpg"
  }
];

const galeriaTemplos = document.querySelector("#galeria-templos");
const titulo = document.querySelector("main h1");

function exibirTemplos(listaTemplos) {
  galeriaTemplos.replaceChildren();

  listaTemplos.forEach((templo) => {
    const figura = document.createElement("figure");
    const imagem = document.createElement("img");
    const legenda = document.createElement("figcaption");

    imagem.src = templo.urlDaImagem;
    imagem.alt = `Templo de ${templo.nomeDoTemplo}, em ${templo.localizacao}`;
    imagem.loading = "lazy";

    legenda.textContent =
      `${templo.nomeDoTemplo} — ${templo.localizacao} | ` +
      `Consagrado em ${templo.consagracao} | Área: ${templo.area.toLocaleString("pt-BR")} pés²`;

    figura.append(imagem, legenda);
    galeriaTemplos.append(figura);
  });
}

function filtrarTemplos(tipo) {
  let listaFiltrada = templos;

  if (tipo === "antigos") {
    listaFiltrada = templos.filter(
      (templo) => Number(templo.consagracao.slice(0, 4)) < 1900
    );
  } else if (tipo === "novos") {
    listaFiltrada = templos.filter(
      (templo) => Number(templo.consagracao.slice(0, 4)) > 2000
    );
  } else if (tipo === "grandes") {
    listaFiltrada = templos.filter((templo) => templo.area > 90000);
  } else if (tipo === "pequenos") {
    listaFiltrada = templos.filter((templo) => templo.area < 10000);
  }

  exibirTemplos(listaFiltrada);
}

const linksNavegacao = document.querySelectorAll(".navigation a");

function aplicarFiltroPorHash() {
  const tipo = window.location.hash.slice(1) || "todos";
  const tiposValidos = ["todos", "antigos", "novos", "grandes", "pequenos"];
  const tipoAtivo = tiposValidos.includes(tipo) ? tipo : "todos";
  const titulos = {
    todos: "Página Inicial",
    antigos: "Templos Antigos",
    novos: "Templos Novos",
    grandes: "Templos Grandes",
    pequenos: "Templos Pequenos"
  };
  const linkAtivo = document.querySelector(
    `.navigation a[data-filter="${tipoAtivo}"]`
  );

  filtrarTemplos(tipoAtivo);

  linksNavegacao.forEach((link) => {
    link.classList.remove("ativo");
    link.removeAttribute("aria-current");
  });

  if (linkAtivo) {
    linkAtivo.classList.add("ativo");
    linkAtivo.setAttribute("aria-current", "page");
    titulo.textContent = titulos[tipoAtivo];
  }

  if (navegacao.classList.contains("show")) {
    navegacao.classList.remove("show");
    menuBotao.setAttribute("aria-expanded", "false");
    menuBotao.setAttribute("aria-label", "Abrir menu");
    menuBotao.textContent = "☰";
  }
}

window.addEventListener("hashchange", aplicarFiltroPorHash);
aplicarFiltroPorHash();
