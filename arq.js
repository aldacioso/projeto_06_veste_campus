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


const BtnCadastro = document.querySelector("#nav-cadastro");
const Cadastro = document.querySelector("#cadastro");


if (BtnCadastro && Cadastro) {
  BtnCadastro.addEventListener("click", function () {
    Cadastro.scrollIntoView({ behavior: "smooth" });
  });
}
