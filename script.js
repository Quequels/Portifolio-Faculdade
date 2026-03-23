
// MODO ESCURO
function toggleTema() {
    document.body.classList.toggle("dark");
}



// FORMULÁRIO
document.getElementById("formContato").addEventListener("submit", function (e) {
    e.preventDefault();

    //Pegando Informacoes
    let nome = document.getElementById("nome").value.trim();
    let email = document.getElementById("email").value.trim();
    let mensagem = document.getElementById("mensagem").value.trim();

    // Validação de campos vazios
    if (!nome || !email || !mensagem) {
        alert("Preencha todos os campos!");
        return;
    }

    // Validação de e-mail
    let emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailValido.test(email)) {
        alert("E-mail inválido!");
        return;
    }

    // Mensagem de sucesso
    document.getElementById("msg").innerText = "Mensagem enviada com sucesso!";

    // Limpar formulário
    this.reset();
});