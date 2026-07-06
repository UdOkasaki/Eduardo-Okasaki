document.getElementById("formContato").addEventListener("submit", function(e) {
  e.preventDefault();

  let nome = document.getElementById("nome").value;
  let email = document.getElementById("email").value;
  let mensagem = document.getElementById("mensagem").value;

  if (!nome || !email || !mensagem) {
    alert("Preencha todos os campos.");
    return;
  }

  let regex = /\S+@\S+\.\S+/;
  if (!regex.test(email)) {
    alert("E-mail inválido.");
    return;
  }

  alert("Mensagem enviada com sucesso!");

  this.reset();
});