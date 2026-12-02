const URL_API = "https://fakestoreapi.com/products";

async function carregarDetalhes() {
  const container = document.getElementById("detalhe-produto");
  const parametros = new URLSearchParams(window.location.search);
  const id = parametros.get("id");

  if (!id) {
    container.textContent = "Produto não informado.";
    return;
  }

  try {
    const resposta = await fetch(`${URL_API}/${id}`);
    if (!resposta.ok) {
      throw new Error(`Erro HTTP: ${resposta.status}`);
    }

    const produto = await resposta.json();

    container.innerHTML = `
      <img src="${produto.image}" alt="${produto.title}" />
      <div>
        <p class="categoria-tag">${produto.category}</p>
        <h1>${produto.title}</h1>
        <p class="preco-detalhe">$ ${produto.price.toFixed(2)}</p>
        <p>${produto.description}</p>
      </div>
    `;
  } catch (error) {
    container.textContent = "Erro ao carregar os detalhes do produto.";
    console.error("Erro ao buscar detalhes:", error);
  }
}

carregarDetalhes();