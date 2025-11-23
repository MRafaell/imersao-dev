let dados = [];

let cardContainer = document.querySelector(".card-container");
let caixaBusca = document.querySelector("#caixa-busca");
let btnBusca = document.querySelector("#btn-busca");

btnBusca.addEventListener("click", () => {
    buscar(caixaBusca.value);
});

async function inicarBusca() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    renderizarCards(dados);
}

function buscar(termo) {
    let dadosFiltrados = dados.filter(dado => {
        return dado.titulo.toLowerCase().includes(termo.toLowerCase()) || dado.descricao.toLowerCase().includes(termo.toLowerCase());
    })

    renderizarCards(dadosFiltrados);
}

function renderizarCards(dados) {
    cardContainer.innerHTML = "";
    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${dado.titulo}</h2>
        <p>${dado.autor}</p>
        <p>${dado.ano}</p>
        <p>${dado.genero}</p>
        <p>${dado.descricao}</p>
        <a href="${dado.link}" target="_blank">saiba mais</a>
        `
        cardContainer.appendChild(article);
    }
}

inicarBusca();