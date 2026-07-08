const btn = document.getElementById("btnAdd");
const input = document.getElementById("taskInput");
const prazoInput = document.getElementById("deadlineInput");
const lista = document.getElementById("taskList");
const total = document.getElementById("total");
const pesquisa = document.getElementById("searchInput");
const mensagemPesquisa = document.getElementById("mensagemPesquisa");

// Eventos
btn.addEventListener("click", adicionarTarefa);

input.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    adicionarTarefa();
  }
});

pesquisa.addEventListener("keyup", pesquisarTarefas);

// Atualiza contador
function atualizarTotal() {
  total.textContent = lista.children.length;
}

// Pesquisa
function pesquisarTarefas() {
  const texto = pesquisa.value.trim().toLowerCase();

  const tarefas = lista.querySelectorAll("li");

  let encontrou = false;

  tarefas.forEach(function (tarefa) {
    const nome = tarefa.querySelector(".titulo").textContent.toLowerCase();

    if (nome.includes(texto)) {
      tarefa.style.display = "flex";
      encontrou = true;
    } else {
      tarefa.style.display = "none";
    }
  });

  if (texto === "") {
    mensagemPesquisa.style.display = "none";
    return;
  }

  if (encontrou) {
    mensagemPesquisa.style.display = "none";
  } else {
    mensagemPesquisa.style.display = "block";
  }
}

// Calcula dias restantes
function calcularDias(dataPrazo) {
  const hoje = new Date();
  const prazo = new Date(dataPrazo);

  hoje.setHours(0, 0, 0, 0);
  prazo.setHours(0, 0, 0, 0);

  const diferenca = prazo - hoje;

  return Math.ceil(diferenca / (1000 * 60 * 60 * 24));
}

// Adicionar tarefa
function adicionarTarefa() {
  const texto = input.value.trim();
  const dataPrazo = prazoInput.value;

  if (texto === "") {
    alert("Digite uma tarefa.");
    input.focus();
    return;
  }

  if (dataPrazo === "") {
    alert("Escolha um prazo.");
    prazoInput.focus();
    return;
  }

  const li = document.createElement("li");

  // Nome
  const titulo = document.createElement("span");
  titulo.className = "titulo";
  titulo.textContent = texto;

  // Prazo
  const prazo = document.createElement("span");
  prazo.className = "prazo";
  prazo.textContent = "📅 Prazo: " + dataPrazo;

  // Dias
  const dias = document.createElement("span");
  dias.className = "dias";

  const restante = calcularDias(dataPrazo);

  if (restante > 0) {
    dias.textContent = "⏳ Faltam " + restante + " dias";
  } else if (restante === 0) {
    dias.textContent = "📌 Entrega hoje";
  } else {
    dias.textContent = "❌ Atrasada há " + Math.abs(restante) + " dias";
    dias.classList.add("atrasada");
  }

  // Área dos botões
  const botoes = document.createElement("div");
  botoes.className = "botoes";

  // Botão concluir
  const btnConcluir = document.createElement("button");
  btnConcluir.textContent = "Concluir";

  btnConcluir.addEventListener("click", function () {
    titulo.classList.toggle("concluida");

    if (titulo.classList.contains("concluida")) {
      btnConcluir.textContent = "Desfazer";
    } else {
      btnConcluir.textContent = "Concluir";
    }
  });

  // Botão editar
  const btnEditar = document.createElement("button");
  btnEditar.textContent = "Editar";

  btnEditar.addEventListener("click", function () {
    const novoTexto = prompt("Editar tarefa:", titulo.textContent);

    if (novoTexto !== null && novoTexto.trim() !== "") {
      titulo.textContent = novoTexto.trim();
    }
  });

  // Botão remover
  const btnRemover = document.createElement("button");
  btnRemover.textContent = "Remover";

  btnRemover.addEventListener("click", function () {
    if (confirm("Deseja remover esta tarefa?")) {
      li.remove();
      atualizarTotal();
    }
  });

  botoes.appendChild(btnConcluir);
  botoes.appendChild(btnEditar);
  botoes.appendChild(btnRemover);

  li.appendChild(titulo);
  li.appendChild(prazo);
  li.appendChild(dias);
  li.appendChild(botoes);

  lista.appendChild(li);

  atualizarTotal();

  input.value = "";
  prazoInput.value = "";

  input.focus();
}
