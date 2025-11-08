const nome = document.getElementById("Nome");
const email = document.getElementById("e-mail");
const telefone = document.getElementById("telefone");
const button = document.getElementById("button");
const lista = document.getElementById("lista");
let itens = localStorage.getItem("itens") ??"[]";
for(let index = 0; index < itens ;index++);

button.addEventListener("click", function() {
  const nomeValor = nome.value.trim();
  const emailValor = email.value.trim();
  const telefoneValor = telefone.value.trim();

  if (nomeValor === "" || emailValor === "" || telefoneValor === "") {
    alert("Por favor, preencha todos os campos!");
    return;
  }

  console.log("Nome:", nomeValor);
  console.log("E-mail:", emailValor);
  console.log("Telefone:", telefoneValor);

  const li = document.createElement("li");
  li.textContent = `Nome: ${nomeValor}, E-mail: ${emailValor}, Telefone: ${telefoneValor}`;

  lista.appendChild(li);

});
