//aguarda o html carregar para depois executar o código js
document.addEventListener('DOMContentLoaded', function() {
    // seleciona o formulário pelo id
    const form = document.getElementById("meuFormulario");
    //interceptar o momento de envio do formulário depois de clicar em enviar
    formulario.addEventListener("submit", function (evento) {
        const campoNome = document.getElementById("nome").value.trim();
        const campFone = document.getElementById("fone").value.trim();
        //alerta se o campo nome ou fone estiver vazio
        if (campoNome === "" || campFone === "") {
            alert("Por favor, preencha todos os campos.");
            evento.preventDefault(); // impede o envio do formulário e não vai para cadastro.html
            return;
        }
        if (isNaN(campFone)) {
            alert("Por favor, insira um número válido para o telefone (apenas números).");
            evento.preventDefault();
    });
    // alerta para o usuário se tudo for preenchido corretamente
    alert("Cadastro realizado com sucesso. Direcionando para a próxima página...");

});