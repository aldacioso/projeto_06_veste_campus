//Logica um mostrar formulario...

const BoataoForm = document.querySelector("#btn-toggle-form");
const formOculto = document.querySelector("#form-produto");
BoataoForm.addEventListener("click", function(event){
  if (formOculto.classList.contains("oculto")){
    formOculto.classList.remove("oculto");
    BoataoForm.textContent = "Formulario Aberto";
  }else{
    formOculto.classList.add("oculto");
    BoataoForm.textContent = "Moastrar formulaario";
  }})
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

if (NavForm && catalogo) {
  NavForm.addEventListener("click", function () {
    catalogo.scrollIntoView({ behavior: "smooth" });
  });
}

NavForm.addEventListener("click", function(event){
 
  if (formOculto.classList.contains("oculto")){
    formOculto.classList.remove("oculto");
  BoataoForm.textContent = "Formulario Aberto";
  }else{
    formOculto.classList.add("oculto");
    BoataoForm.textContent = "Moastrar formulaario";
  }})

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

if (NavMobile && catalogo) {
  NavMobile.addEventListener("click", function () {
    catalogo.scrollIntoView({ behavior: "smooth" });
  });
}

NavMobile.addEventListener("click", function(event){
 
  if (formOculto.classList.contains("oculto")){
    formOculto.classList.remove("oculto");
  BoataoForm.textContent = "Formulario Aberto";
  }else{
    formOculto.classList.add("oculto");
    BoataoForm.textContent = "Moastrar formulaario";
  }})