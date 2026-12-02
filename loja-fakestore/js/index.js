const URL_API = "https://fakestoreapi.com/products";
let listaProdutos = [];

async function buscarProdutos() {
  const containerProdutos = document.getElementById("produtos");

  try {
    const resposta = await fetch(URL_API);

    if (!resposta.ok) {
      throw new Error(`Erro HTTP: ${resposta.status}`);
    }

    listaProdutos = await resposta.json();

    exibirProdutos(listaProdutos);
  } catch (error) {
    containerProdutos.textContent =
      "Erro ao carregar produtos. Tente novamente mais tarde.";

    console.error("Erro ao buscar produtos:", error);
  }
}

function exibirProdutos(produtos) {
  const containerProdutos = document.getElementById("produtos");
  containerProdutos.innerHTML = "";

  if (!produtos.length) {
    containerProdutos.textContent = "Nenhum produto encontrado.";
    return;
  }

  produtos.forEach(function (produto) {
    const card = document.createElement("article");
    card.className = "card-produto";

    const imagem = document.createElement("img");
    imagem.src = produto.image;
    imagem.alt = produto.title;

    const titulo = document.createElement("h3");
    titulo.textContent = produto.title;

    const preco = document.createElement("p");
    preco.className = "preco-produto";
    preco.textContent = `R$ ${Number(produto.price).toFixed(2)}`;

    const linkDetalhes = document.createElement("a");
    linkDetalhes.className = "botao-detalhes";
    linkDetalhes.href = `pages/detalhes.html?id=${produto.id}`;
    linkDetalhes.textContent = "Ver detalhes";

    card.append(imagem, titulo, preco, linkDetalhes);
    containerProdutos.appendChild(card);
  });
}

function filtrarProdutos() {
  const categoria =
    document.getElementById("categoria").value;

  const produtosFiltrados =
    categoria === "all"
      ? listaProdutos
      : listaProdutos.filter(function (produto) {
          return produto.category === categoria;
        });

  exibirProdutos(produtosFiltrados);
}

const seletorCategoria =
  document.getElementById("categoria");

seletorCategoria.addEventListener(
  "change",
  filtrarProdutos
);

buscarProdutos();