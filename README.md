# 👕 Veste Campus — Catálogo de Moda Universitária

Trabalho final de Front-End: uma página única (*single page*) para **cadastrar, listar, buscar, editar e excluir** produtos de uma loja de vestuário universitário. Tudo acontece no navegador, sem recarregar a página e sem back-end.

---

## 📋 Sumário

- [Funcionalidades](#-funcionalidades)
- [Tecnologias](#-tecnologias)
- [Estrutura de pastas](#-estrutura-de-pastas)
- [Como executar](#-como-executar)
- [Como usar](#-como-usar)
- [Modelo de dados](#-modelo-de-dados)
- [Validações do formulário](#-validações-do-formulário)
- [Organização do código](#-organização-do-código)
- [Acessibilidade e responsividade](#-acessibilidade-e-responsividade)
- [Limitações conhecidas e melhorias futuras](#-limitações-conhecidas-e-melhorias-futuras)
- [Créditos](#-créditos)

---

## ✨ Funcionalidades

- **CRUD completo** de produtos (criar, ler, atualizar e excluir).
- **Busca por nome** em tempo real (filtra enquanto o usuário digita).
- **Filtro por categoria** (Camisetas, Moletons, Acessórios).
- **Cálculo automático** do preço final com desconto e formatação em Real (R$).
- **Contadores** de total de produtos, produtos exibidos e produtos com desconto.
- **Validação de formulário** com mensagens de erro por campo.
- **Confirmação** antes de excluir um produto.
- **Formulário recolhível** (mostrar/ocultar).
- **Navegação com rolagem suave** entre Início, Cadastro e Catálogo.
- **Menu mobile** (botão "três pontinhos") para telas pequenas.
- **Mensagem de lista vazia** quando nenhum produto corresponde aos filtros.

## 🛠 Tecnologias

| Tecnologia | Uso |
| --- | --- |
| HTML5 | Estrutura semântica da página |
| CSS3 + [Bootstrap 5](https://getbootstrap.com/) | Layout, grid, componentes e tema escuro (`data-bs-theme="dark"`) |
| JavaScript (ES6+) | Lógica, manipulação do DOM e eventos (sem frameworks) |

## 📁 Estrutura de pastas

> O `index.html` referencia os arquivos nestes caminhos. Ajuste se a sua organização for diferente.

```
projeto/
├── index.html
├── README.md
└── assets/
    ├── css/
    │   └── bootstrap.min.css
    ├── js/
    │   └── script.js
    └── img/
        ├── images.jpeg
        ├── tsi.jpeg
        └── mlt.jpeg
```

## 🚀 Como executar

Não há dependências nem etapa de build.

1. Clone ou baixe o repositório:
   ```bash
   git clone <url-do-repositorio>
   cd <nome-da-pasta>
   ```
2. Garanta que os arquivos estejam na estrutura acima (principalmente `assets/css/bootstrap.min.css` e `assets/js/script.js`).
3. Abra o `index.html` no navegador (duplo clique) **ou** use uma extensão como o *Live Server* do VS Code.

## 🧭 Como usar

| Ação | Como fazer |
| --- | --- |
| **Cadastrar** | Clique em **+ Novo produto**, preencha o formulário e clique em **+ Cadastrar produto** |
| **Editar** | No card, clique em **Editar**; o formulário é preenchido e o botão muda para **Salvar alterações** |
| **Excluir** | No card, clique em **Excluir** e confirme na caixa de diálogo |
| **Buscar** | Digite o nome no campo de busca do catálogo |
| **Filtrar** | Escolha uma categoria no seletor do catálogo |
| **Cancelar** | Clique em **Cancelar** para limpar o formulário e sair do modo de edição |

## 🗃 Modelo de dados

Cada produto é um objeto no array `produtos`:

```js
{
  id: 1,                          // gerado automaticamente (proximoId)
  nome: "Camisa Atlética 97",
  categoria: "Camisetas",         // Camisetas | Moletons | Acessorios
  tamanhos: "P ao GG",
  preco: 79.90,                   // preço original
  desconto: 10,                   // percentual (0 a 100)
  imagem: "./assets/img/images.jpeg",
  credito: "Ian Dooley"           // autor da foto
}
```

O preço final é calculado por `preco - (preco * desconto / 100)`.

## ✅ Validações do formulário

| Campo | Regra |
| --- | --- |
| Nome | Mínimo de 3 caracteres |
| Categoria | Obrigatória |
| Preço | Maior que zero |
| Desconto | Entre 0 e 100 (vazio = 0) |
| Tamanhos, imagem e crédito | Opcionais |

## 🧩 Organização do código

O `script.js` está dividido nas seguintes partes:

1. **Navegação**: rolagem suave para as seções (desktop e mobile) e abertura do menu mobile.
2. **Dados**: array `produtos` e contador `proximoId`.
3. **Utilitários**: `formatarPreco`, `precoFinal`, `criarElemento` e `criarBotao`.
4. **Renderização**: `criarCard`, `filtrarProdutos` e `renderizarQuadros`.
5. **Formulário**: `lerFormulario`, `validarDadosForm`, `mostrarErro`, `limparFormulario`, `preencherFormulario` e `abrirFormulario`.
6. **Eventos**: envio do formulário (criar/editar), cliques nos botões dos cards (*event delegation*), busca e filtro.

Os cards são criados com `createElement` e `textContent` (e não com `innerHTML`), o que evita injeção de HTML a partir dos dados digitados pelo usuário.

## ♿ Acessibilidade e responsividade

- Atributos `aria-label` nos botões de editar e excluir, com o nome do produto.
- Texto alternativo (`alt`) nas imagens dos produtos.
- Rótulos (`label`) associados aos campos do formulário.
- Layout em grid responsivo: 1 coluna (mobile), 2 (sm), 3 (lg) e 4 (xl).
- Menu de navegação adaptado para telas pequenas.

## ⚠️ Limitações conhecidas e melhorias futuras

- **Sem persistência**: os dados ficam apenas na memória; ao recarregar a página, as alterações se perdem. *Melhoria sugerida: `localStorage`.*
- **Imagem por URL**: não há upload de arquivos.
- Os produtos de exemplo incluem um item duplicado ("Camiseta Biblioteca", ids 2 e 4).
- Pequenos ajustes pendentes no `script.js`:
  - `beahvior` → `behavior` nas chamadas de `scrollIntoView` dos botões "Novo produto" (a rolagem suave não é aplicada por causa do erro de digitação).
  - O botão **Cadastro** do menu mobile busca `.cadastro` (classe) em vez de `#cadastro` (id).
  - Os botões mobile "Catálogo" e "Cadastro" não fecham o menu após o clique.
- Ideias futuras: ordenação por preço, paginação, carrinho de compras e integração com API.

## 📸 Créditos

- Fotos dos produtos: Ian Dooley, Michael DeMoya e Rico Cori.
- Framework CSS: [Bootstrap](https://getbootstrap.com/).

---

Desenvolvido como **Trabalho Final de Front-End**. 🎓
