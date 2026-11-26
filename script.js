const campo = document.querySelector("#campo-tarefa");
const botao = document.querySelector("#botao-adicionar");
const lista = document.querySelector("#lista-tarefas");

function carregarTarefas() {
    // limpa a lista atual antes de redesenhar, senão os itens duplicam
    lista.innerHTML = "";

    fetch("http://127.0.0.1:5000/tarefas")
        .then(function(resposta) {
            return resposta.json();
        })
        .then(function(dados) {
            for (let tarefa of dados) {
                const novoItem = document.createElement("li");
                novoItem.textContent = tarefa;
                lista.appendChild(novoItem);
            }
        });
}

carregarTarefas();

botao.addEventListener("click", function() {
    fetch("http://127.0.0.1:5000/tarefas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tarefa: campo.value })
    })
        .then(function(resposta) {
            return resposta.json();
        })
        .then(function(dados) {
            carregarTarefas();
            campo.value = "";
        });
})

