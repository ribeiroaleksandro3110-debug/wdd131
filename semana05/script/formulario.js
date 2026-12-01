const produtos = [
    {
        id: "fc-1888",
        nome: "capacitor de fluxo",
        classificacaomedia: 4.5
    },
    {
        id: "fc-2050",
        nome: "fios elétricos",
        classificacaomedia: 4.7
    },
    {
        id: "fs-1987",
        nome: "circuitos de tempo",
        classificacaomedia: 3.5
    },
    {
        id: "ac-2000",
        nome: "reator de baixa tensão",
        classificacaomedia: 3.9
    },
    {
        id: "jj-1969",
        nome: "equalizador de distorção",
        classificacaomedia: 5.0
    }
];

const seletorProduto = document.querySelector("#produto");

if (seletorProduto) {
    produtos.forEach((produto) => {
        const opcao = document.createElement("option");
        opcao.value = produto.id;
        opcao.textContent = produto.nome;
        seletorProduto.append(opcao);
    });
}

const anoAtual = document.querySelector("#currentyear");
if (anoAtual) {
    anoAtual.textContent = new Date().getFullYear();
}

const ultimaModificacao = document.querySelector("#lastModified");
if (ultimaModificacao) {
    ultimaModificacao.textContent = document.lastModified;
}

const contadorAvaliacoes = document.querySelector("#review-count");
if (contadorAvaliacoes) {
    const chaveContador = "contadorAvaliacoes";
    const totalAvaliacoes = Number(localStorage.getItem(chaveContador) || 0) + 1;
    localStorage.setItem(chaveContador, totalAvaliacoes);
    contadorAvaliacoes.textContent = totalAvaliacoes;
}
