// Abrir e fechar o menu
const botaoMenu = document.querySelector("#menu-botao");
const menu = document.querySelector("#menu");

if (botaoMenu && menu) {
    botaoMenu.addEventListener("click", function() {
        menu.classList.toggle("aberto");
    });
}


const botaoCuriosidade = document.querySelector("#botao-curiosidade");
const curiosidade = document.querySelector("#curiosidade");

if (botaoCuriosidade && curiosidade) {
    botaoCuriosidade.addEventListener("click", function() {
        curiosidade.hidden = !curiosidade.hidden;
    });
}

const formulario = document.querySelector("#formulario");

if (formulario) {
    formulario.addEventListener("submit", function(event) {
        event.preventDefault();
        const nome = document.querySelector("#nome").value;
        const resposta = document.querySelector("#resposta");
        resposta.textContent = "Obrigado pela mensagem, " + nome + "!";
        formulario.reset();
    });
}
