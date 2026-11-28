const catalogo = document.getElementById("catalogo");
const modal = document.getElementById("modal");

function mostrarDetalhes(nome, descricao, preco) {
    document.getElementById("modal-titulo").textContent = nome;
    document.getElementById("modal-descricao").textContent = descricao;
    document.getElementById("modal-preco").textContent = preco;

    modal.showModal();
}

function criarCard(nome, descricao, preco, imagem) {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
        <img src="${imagem}" alt="${nome}">
        <h3>${nome}</h3>
        <p>${descricao}</p>
        <p class="preco">${preco}</p>
        <button>Ver detalhes →</button>
    `;

    const botao = card.querySelector("button");

    botao.addEventListener("click", function () {
        mostrarDetalhes(nome, descricao, preco);
    });

    return card;
}

catalogo.appendChild(criarCard(
    "Criação de Logotipos",
    "Logotipos exclusivos e personalizados para sua marca.",
    "R$ 150,00",
    "imagens/logotipo.jpg"
));

catalogo.appendChild(criarCard(
    "Design para Redes Sociais",
    "Artes criativas e profissionais para Instagram e Facebook.",
    "R$ 50,00",
    "imagens/redes-sociais.jpg"
));

catalogo.appendChild(criarCard(
    "Identidade Visual",
    "Cores, tipografia e elementos visuais para sua empresa.",
    "R$ 300,00",
    "imagens/identidade-visual.jpg"
));

catalogo.appendChild(criarCard(
    "Banners e Cartazes",
    "Materiais gráficos para campanhas, eventos e divulgação.",
    "R$ 80,00",
    "imagens/banners.jpg"
));

document.getElementById("fechar").addEventListener("click", function () {
    modal.close();
});

document.getElementById("orcamento").addEventListener("click", function () {
    mostrarDetalhes(
        "Solicitar orçamento",
        "Entre em contato com o JV Design Studio para desenvolver seu próximo projeto.",
        ""
    );
});