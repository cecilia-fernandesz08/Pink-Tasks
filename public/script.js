const API = "/tarefas";

let tarefaEditando = null;
let statusEditando = "Pendente";

const formulario = document.getElementById("form-tarefa");
const lista = document.getElementById("lista-tarefas");
const botaoSalvar = formulario.querySelector('button[type="submit"]');

// LISTAR TAREFAS
async function listarTarefas() {
  try {
    const resposta = await fetch(API);

    if (!resposta.ok) {
      throw new Error("Erro ao buscar tarefas");
    }

    const tarefas = await resposta.json();

    lista.replaceChildren();

    if (tarefas.length === 0) {
      lista.textContent = "Nenhuma tarefa cadastrada.";
      return;
    }

    tarefas.forEach((tarefa) => {
      const card = document.createElement("div");
      card.className = "tarefa";


      card.innerHTML = `
                    <h3></h3>
                    <p></p>
                    <p></p>
                    <p></p>
                    <button type="button" class="btn-editar">Editar</button>
                    <button type="button" class="btn-excluir">Excluir</button>
            `;
            card.querySelector("h3").textContent = tarefa.titulo;

            const paragrafos = card.querySelectorAll("p");
            
            paragrafos[0].textContent = tarefa.descricao || "Sem descrição";
            paragrafos[1].textContent = `Prioridade: ${tarefa.prioridade}`;
            paragrafos[2].textContent = `Status: ${tarefa.status}`;

            card.querySelector(".btn-editar").dataset.id = tarefa.id;
            card.querySelector(".btn-excluir").dataset.id = tarefa.id;

            lista.appendChild(card);
    });
  } catch (erro) {
    console.error("Erro ao listar tarefas:", erro);
  }
}

// CADASTRAR E EDITAR TAREFA
formulario.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  const titulo = document.getElementById("titulo").value.trim();
  const descricao = document.getElementById("descricao").value.trim();
  const prioridade = document.getElementById("prioridade").value;

  if (!titulo || !prioridade) {
    alert("Preencha todos os campos!");
    return;
  }

  const tarefa = {
    titulo: titulo,
    descricao: document.getElementById("descricao").value.trim(),
    prioridade: document.getElementById("prioridade").value,
    status: tarefaEditando ? statusEditando : "Pendente",
  };

  try {
    const resposta = await fetch(
      tarefaEditando ? `${API}/${tarefaEditando}` : API,
      {
        method: tarefaEditando ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(tarefa),
      },
    );

    if (resposta.ok) {
      alert(
        tarefaEditando
          ? "Tarefa atualizada com sucesso!"
          : "Tarefa cadastrada com sucesso!",
      );

      formulario.reset();

      tarefaEditando = null;
      statusEditando = "Pendente";
      botaoSalvar.textContent = "Cadastrar tarefa";

      listarTarefas();
    } else {
      const dadosErro = await resposta.json();
      alert(dadosErro.erro || "Erro ao salvar tarefa!");
    }
  } catch (erro) {
    console.error("Erro:", erro);
    alert("Não foi possível conectar ao servidor.");
  }
});

// IDENTIFICAR CLIQUES NOS BOTÕES
lista.addEventListener("click", async (evento) => {
  // EDITAR TAREFA
  const botaoEditar = evento.target.closest(".btn-editar");

  if (botaoEditar) {
    const id = botaoEditar.dataset.id;

    const resposta = await fetch(API);
    const tarefas = await resposta.json();

    const tarefa = tarefas.find((item) => item.id == id);

    if (!tarefa) {
      alert("Tarefa não encontrada!");
      return;
    }

    document.getElementById("titulo").value = tarefa.titulo;
    document.getElementById("descricao").value = tarefa.descricao || "";
    document.getElementById("prioridade").value = tarefa.prioridade;

    tarefaEditando = id;
    statusEditando = tarefa.status;

    botaoSalvar.textContent = "Salvar alterações";

    formulario.scrollIntoView({
      behavior: "smooth",
    });
  }

  // EXCLUIR TAREFA
  const botaoExcluir = evento.target.closest(".btn-excluir");

  if (botaoExcluir) {
    const id = botaoExcluir.dataset.id;

    const confirmar = confirm("Deseja realmente excluir esta tarefa?");

    if (!confirmar) return;

    const resposta = await fetch(`${API}/${id}`, {
      method: "DELETE",
    });

    if (resposta.ok) {
      alert("Tarefa excluída com sucesso!");
      listarTarefas();
    } else {
      alert("Erro ao excluir tarefa!");
    }
  }
});

// CARREGAR TAREFAS AO ABRIR O SITE
listarTarefas();
