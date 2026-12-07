

const tarefaInput = document.getElementById("tarefainput");
const adicionarBtn = document.getElementById("adicionarbtn");
const listaTarefas = document.getElementById("listaTarefas");
const pendentes = document.getElementById("pendentes");
const concluidas = document.getElementById("concluidas");
const limparTudo = document.getElementById("limparTudo");

function salvarTarefas() {
    const tarefas = [];

    listaTarefas.querySelectorAll("li").forEach(function(item) {
        const checkbox = item.querySelector("input");
        const nomeTarefa = item.querySelector("span");

                 tarefas.push({
                    texto: nomeTarefa.textContent,concluida: checkbox.checked
         });
    });
    localStorage.setItem("minhasTarefas",JSON.stringify(tarefas));
}
function atualizarContadores() {
const Tarefas = listaTarefas.querySelectorAll("li"); 
const finalizadas = listaTarefas.querySelectorAll("input:checked");

     pendentes.textContent = Tarefas.length - finalizadas.length;
     concluidas.textContent = finalizadas.length;
}

function adicionarTarefa() {
    const texto = tarefainput.value.trim();
    if (texto ==="") {
        alert("digite uma Tarfea primeiro!")
        return;
    }

    const item = document.createElement("li");
    const checkbox = document.createElement("input"); checkbox.type = "checkbox";
    const nomeTarefa = document.createElement("span"); nomeTarefa.textCpntent = texto;
    const excluirBtn = document.createElement("button"); excluirBtn.textContent = "excluir";
    nomeTarefa. textContent = texto;

    checkbox.addEventListener("change",function() {
     nomeTarefa.classList.toggle("concluida",checkbox.checked);

          atualizarContadores();
          salvarTarefas();
         });
         excluirBtn.addEventListener("click", function() {
            item.remove();
            salvarTarefas();
            atualizarContadores();
         });
         item.appendChild(checkbox);
         item.appendChild(nomeTarefa);
         item.appendChild(excluirBtn);

         listaTarefas.appendChild(item);
         tarefainput.value = "";
         tarefainput.focus();

         atualizarContadores();

         salvarTarefas();

      }
      adicionarBtn.addEventListener("click", adicionarTarefa);
      tarefainput.addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            adicionarTarefa();
        }
 });

 limparTudo.addEventListener("click",function() {
    if (listaTarefas.children.length === 0) {

    alert("não há tarefas para limpar!");
    return;
}
if (confirm("Deseja apagar todas as tarefas?")) {
    listaTarefas.innerHTML = "";
    
    atualizarContadores();
    salvarTarefas();

}
 });

 function carregarTarefas() {
    const tarefasSalvas = JSON.parse(
        localStorage.getItem("minhasTarefas")
    ) || [];
    tarefasSalvas.forEach(function(tarefa) {tarefaInput.value = tarefa.texto;
         adicionarTarefa();
         const ultimaTarefa = listaTarefas.lastElementChild;
         const checkbox = ultimaTarefa.querySelector("input");

         checkbox.checked = tarefa.concluida;
         checkbox.dispatchEvent(new Event("change"));

    });
 }
 carregarTarefas();

 const temaBtn = document.getElementById("temaBtn");

 temaBtn.addEventListener("click", function() {
    
    document.body.classList.toggle("escuro");

  if (document.body.classList.contains("escuro")) {

    temaBtn.textContent = "Modo claro";

 } else { temaBtn.textContent = "Modo escuro";

  }

 });