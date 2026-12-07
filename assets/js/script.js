//Logica um mostrar formulario...
const BotaoForm = document.querySelector("#btn-toggle-form");
const formOculto = document.querySelector("#form-produto");

BotaoForm.addEventListener("click", function () {
  if (formOculto.classList.contains("oculto")) {
    abrirFormulario();
  } else {
    formOculto.classList.add("oculto");
    BotaoForm.textContent = "Mostrar formulário";
  }
})
 ////////////////////////////////////////////////////////// 
// Lógica de voltar ao inicio da página 
const BtnInicio = document.querySelector("#nav-inicio");
const Inicio = document.querySelector("#inicio");


if (BtnInicio && Inicio) {
  BtnInicio.addEventListener("click", function () {
    Inicio.scrollIntoView({ behavior: "smooth" });
  });
}

// Lógica de ir ao catalogo

const BtnCatalogo = document.querySelector("#nav-catalogo");
const catalogo = document.querySelector("#catalogo");


if (BtnCatalogo && catalogo) {
  BtnCatalogo.addEventListener("click", function () {
    catalogo.scrollIntoView({ behavior: "smooth" });
  });
}

// Lógica de ir ao cadastro 
const BtnCadastro = document.querySelector("#nav-cadastro");
const Cadastro = document.querySelector("#cadastro");


if (BtnCadastro && Cadastro) {
  BtnCadastro.addEventListener("click", function () {
    Cadastro.scrollIntoView({ behavior: "smooth" });
  });
}
// lógica nav-novo produto
const NavForm = document.querySelector("#nav-novo");

NavForm.addEventListener("click", function() {
  limparFormulario();
  abrirFormulario();
  Cadastro.scrollIntoView({beahvior: "smooth"});
});

/////////////////////////////////////////////////////
// Lógica de mostrar o menu ao click no btn-três pontinhos


//////////////////////// Menu mobile /////////////////////////////////
const btnTres = document.querySelector("#btn-tres");
const menuMobile = document.querySelector("#menu-mobile");


btnTres.addEventListener('click', () => {
  menuMobile.classList.toggle('show');
});
/////////////////////////
// Lógica de voltar ao inicio da página Mobillle
const BtnInicioMobile = document.querySelector("#mobile-inicio");
const InicioMobile = document.querySelector("#inicio");


if (BtnInicioMobile && InicioMobile) {
  BtnInicioMobile.addEventListener("click", function () {
    InicioMobile.scrollIntoView({ behavior: "smooth" });
  });
}

const BtnCatalogoMobile = document.querySelector("#mobile-catalogo");
const catalogoMobile = document.querySelector("#catalogo");


if (BtnCatalogoMobile && catalogoMobile) {
  BtnCatalogoMobile.addEventListener("click", function () {
    catalogoMobile.scrollIntoView({ behavior: "smooth" });
  })};


const BtnCadastroMobile = document.querySelector("#mobile-cadastro");
const CadastroMobile = document.querySelector(".cadastro");


if (BtnCadastroMobile && CadastroMobile) {
  BtnCadastroMobile.addEventListener("click", function () {
    CadastroMobile.scrollIntoView({ behavior: "smooth" });
  });
}

const NavMobile = document.querySelector("#mobile-novo");

NavMobile.addEventListener("click", function(){
  limparFormulario();
  abrirFormulario();
  Cadastro.scrollIntoView({beahvior: "smooth"});
  menuMobile.classList.remove("show");
})

  // Array com Informações sobre os produtos

const produtos = [
  {
    id: 1,
    nome: "Camisa Atlética 97",
    categoria: "Camisetas",
    tamanhos: "P ao GG",
    preco: 79.90,
    desconto: 10,
    imagem: "./assets/img/images.jpeg",
    credito: "Ian Dooley"
  },
  {
    id: 2,
    nome: "Camiseta Biblioteca",
    categoria: "Camisetas",
    tamanhos: "P ao GG",
    preco: 89.99,
    desconto: 10,
    imagem: "./assets/img/tsi.jpeg",
    credito: "Michael DeMoya"
  },
  {
    id: 3,
    nome: "Moletom Arquibancada",
    categoria: "Moletons",
    tamanhos: "M ao XGG",
    preco: 189.99,
    desconto: 10,
    imagem: "./assets/img/mlt.jpeg",
    credito: "Rico Cori"
  },
  {
    id: 4,
    nome: "Moletom Arquibancada",
    categoria: "Moletons",
    tamanhos: "P ao GG",
    preco: 189.99,
    desconto: 10,
    imagem: "./assets/img/moletom.jpeg",
    credito: "Michael DeMoya"
  }
];

let proximoId = 5

function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function precoFinal(produto) {
  return produto.preco - (produto.preco * produto.desconto / 100);
}

function criarElemento(tag, classes, texto) {
  const elemento = document.createElement(tag);
  if (classes) {
    elemento.className = classes;
  }
  if (texto !== undefined) {
    elemento.textContent = texto;
  }
  return elemento;
}

function criarBotao(texto, acao, classes, nomeProduto) {
  const botao = criarElemento("button", classes, texto);
  botao.type = "button";
  botao.dataset.acao = acao;
  botao.setAttribute("Aria-label", texto + " " + nomeProduto);
  return botao;
}

// função para criar cards de produtos

function criarCard(produto) {
    const temDesconto = produto.desconto > 0;
    const article = criarElemento("article", "col-12 col-sm-6 col-lg-4 col-xl-3 produto");
    article.dataset.id = produto.id;
    const card = criarElemento("div", "card bg-dark border-secondary-subtle rounded-1 h-100 overflow-hidden");
    const areaFoto = criarElemento("div", "ratio ratio-4x3 position-relative overflow-hidden");

    if (produto.imagem) {
      const img = criarElemento("img", "w-100 h-100 object-fit-cover");
      img.src = produto.imagem;
      img.alt = produto.nome + ", categoria " + produto.categoria;
      img.loading = "lazy";
      areaFoto.append(img);
    }

    const pelicula = criarElemento("div", "position-absolute top-0 start-0 w-100 h-100 bg-dark bg-opacity-50");
    const camadaTextos = criarElemento("div", "position-absolute top-0 start-0 w-100 h-100 p-3 d-flex flex-column justify-content-between");
    const linhaTopo = criarElemento("div", "d-flex justify-content-between align-items-start");

    linhaTopo.append(criarElemento("span", "small fw-semibold text-light", "ID-" + String(produto.id).padStart(3, "0")));

    if (temDesconto) {
      linhaTopo.append(criarElemento("span", "badge bg-warning text-dark fw-bold rounded-1", "-" + produto.desconto+"%"));
    }

    const linhaBase = criarElemento("div", "d-flex justify-content-between align-items-end gap-2 small text-light-emphasis");
    linhaBase.append(criarElemento("span", "text-uppercase", produto.tamanhos));
    if (produto.credito) {
      linhaBase.append(criarElemento("span", "", "Foto: " + produto.credito));
    }

    camadaTextos.append(linhaTopo, linhaBase);
    areaFoto.append(pelicula, camadaTextos);

    const corpo = criarElemento("div", "card-body d-flex flex-column justify-content-between");

    const titulos = criarElemento("div", "");
    titulos.append(
      criarElemento("p", "small text-uppercase fw-semibold text-secondary mb-1", produto.categoria),
      criarElemento("h3", "h5 fw-bold text-light mb-3", produto.nome)
    );

    const rodape = criarElemento("div", "d-flex align-items-end justify-content-between pt-3 border-top border-secondary-subtle");

    const precos = criarElemento("div", "");
    if (temDesconto) {
      precos.append(criarElemento("p", "text-secondary text-decoration-line-through small m-0", formatarPreco(produto.preco)));
    }
    precos.append(criarElemento("p", "fw-bold fs-5 text-light m-0", formatarPreco(precoFinal(produto))));

    const botoes = criarElemento("div", "d-flex gap-2");
    botoes.append(
      criarBotao("Editar", "editar", "btn btn-sm btn-outline-light btn-editar", produto.nome),
      criarBotao("Excluir", "excluir", "btn btn-sm btn-outline-danger btn-excluir", produto.nome)
    );

    rodape.append(precos, botoes);
    corpo.append(titulos, rodape);

    card.append(areaFoto, corpo);
    article.append(card);
    return article;
}



// Retorna só os produtos que passam na busca e no filtro de categoria
function filtrarProdutos() {
  const termo = document.querySelector("#busca").value.trim().toLowerCase();
  const categoria = document.querySelector("#filtro-categoria").value;

  return produtos.filter((p) => {
    const combinaNome = p.nome.toLowerCase().includes(termo);
    const combinaCategoria = categoria === "" || p.categoria === categoria;
    return combinaNome && combinaCategoria;
  });
}

function renderizarQuadros() {
  const grid = document.querySelector("#grid-produtos");
  const msgVazio = document.querySelector("#msg-vazio");
  const lista = filtrarProdutos(); // <-- antes era: const lista = produtos;

  grid.replaceChildren();
  lista.forEach((produto) => {
    grid.append(criarCard(produto));
  });

  msgVazio.classList.toggle("oculto", lista.length > 0);

  const comDesconto = produtos.filter((p) => p.desconto > 0).length;
  document.querySelector("#stat-total").textContent = String(produtos.length).padStart(2, "0");
  document.querySelector("#stat-exibidos").textContent = String(lista.length).padStart(2, "0");
  document.querySelector("#stat-desconto").textContent = String(comDesconto).padStart(2, "0");
}

function lerFormulario() {
  return {
    nome: document.querySelector("#nome").value.trim(),
    categoria: document.querySelector("#categoria").value.trim(),
    tamanhos: document.querySelector("#tamanhos").value.trim(),
    preco: document.querySelector("#preco").valueAsNumber,
    desconto: document.querySelector("#desconto").valueAsNumber || 0,
    imagem: document.querySelector("#imagem").value.trim(),
    credito: document.querySelector("#credito").value.trim()
  };
}

function mostrarErro(campo, mensagem) {
  const span = document.querySelector(`[data-erro-para="${campo}"]`);
  const input =  document.querySelector(`#${campo}`);
  const temErro = mensagem !== "";

  span.textContent = mensagem;
  input.classList.toggle("is-invalid", temErro);
  input.classList.toggle("border-danger", temErro);
  input.classList.toggle("border-secondary-subtle", !temErro);
}

function validarDadosForm(dados) {
  const nomeOk = dados.nome.length >= 3;
  const categoriaOk = dados.categoria !== "";
  const precoOk = dados.preco > 0;
  const descontoOk = dados.desconto >= 0 && dados.desconto <= 100;

  mostrarErro("nome", nomeOk ? "" : "Digite pelo menos 3 caracteres");
  mostrarErro("categoria", categoriaOk ? "" : "Escolha uma categoria.");
  mostrarErro("preco", precoOk ? "" : "Informe um preço maior que Zero");
  mostrarErro("desconto", descontoOk ? "" : "O desconto deve ser entre 0 e 100");

  return nomeOk && categoriaOk && precoOk && descontoOk;
}

function limparFormulario() {
  formOculto.reset();
  document.querySelector("#produto-id").value = "";
  document.querySelector("#btn-salvar").textContent = "+ Cadastrar produto";

  mostrarErro("nome", "");
  mostrarErro("categoria", "");
  mostrarErro("preco", "");
  mostrarErro("desconto", "");
}

formOculto.addEventListener("submit", function(event) {
  event.preventDefault();

  const dados = lerFormulario();

  if (!validarDadosForm(dados)) {
    return;
  }

  const idEmEdicao = document.querySelector("#produto-id").value;

  if (idEmEdicao === "") {
    dados.id = proximoId;
    proximoId++;
    produtos.push(dados);
  }
  else {
    dados.id = Number(idEmEdicao);
    const indice = produtos.findIndex((p) => p.id === dados.id);
    produtos[indice] = dados;
  }
  limparFormulario();
  renderizarQuadros();
});

document.querySelector("#btn-cancelar").addEventListener("click", limparFormulario);

function abrirFormulario() {
  formOculto.classList.remove("oculto");
  BotaoForm.textContent = "Formulário Aberto";
}

function preencherFormulario(produto) {
  limparFormulario(); // tira erros e dados antigos

  document.querySelector("#produto-id").value = produto.id;
  document.querySelector("#nome").value = produto.nome;
  document.querySelector("#categoria").value = produto.categoria;
  document.querySelector("#tamanhos").value = produto.tamanhos;
  document.querySelector("#preco").value = produto.preco;
  document.querySelector("#desconto").value = produto.desconto;
  document.querySelector("#imagem").value = produto.imagem;
  document.querySelector("#credito").value = produto.credito;

  document.querySelector("#btn-salvar").textContent = "Salvar alterações";
  abrirFormulario();
  Cadastro.scrollIntoView({ behavior: "smooth" });
}

document.querySelector("#grid-produtos").addEventListener("click", function (event) {
  const botao = event.target.closest("[data-acao]");
  if (!botao) {
    return;
  }

  const id = Number(botao.closest(".produto").dataset.id);
  const indice = produtos.findIndex((p) => p.id === id);
  const produto = produtos[indice];

  if (botao.dataset.acao === "excluir") {
    if (!confirm(`Excluir "${produto.nome}"?`)) {
      return;
    }
    produtos.splice(indice, 1);

    if (Number(document.querySelector("#produto-id").value) === id) {
      limparFormulario();
    }
    renderizarQuadros();
  }

  if (botao.dataset.acao === "editar") {
    preencherFormulario(produto);
  }
});

// Busca por nome: filtra enquanto digita
document.querySelector("#busca").addEventListener("input", renderizarQuadros);

// Filtro por categoria: filtra ao trocar a opção
document.querySelector("#filtro-categoria").addEventListener("change", renderizarQuadros);

renderizarQuadros();