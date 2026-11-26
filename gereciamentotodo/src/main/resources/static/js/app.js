const API = "/api";

const STATUS_LABEL = {
  NAO_COMECADA: "Não começada",
  EM_ANDAMENTO: "Em andamento",
  CONCLUIDO: "Concluído",
};

const form = document.getElementById("task-form");
const formTitle = document.getElementById("form-title");
const formHint = document.getElementById("form-hint");
const submitBtn = document.getElementById("submit-btn");
const cancelEdit = document.getElementById("cancel-edit");
const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");
const emptyState = document.getElementById("empty-state");
const toast = document.getElementById("toast");
const filterChips = document.querySelectorAll(".chip");

const fields = {
  id: document.getElementById("task-id"),
  nometarefa: document.getElementById("nometarefa"),
  descricao: document.getElementById("descricao"),
  status: document.getElementById("status"),
  dataInicio: document.getElementById("dataInicio"),
  dataFim: document.getElementById("dataFim"),
};

let tasks = [];
let currentFilter = "TODOS";
let editingId = null;

function showToast(message, type = "ok") {
  toast.hidden = false;
  toast.textContent = message;
  toast.className = `toast ${type}`;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.hidden = true;
  }, 3200);
}

function formatDate(value) {
  if (!value) return "—";
  const [y, m, d] = value.split("-");
  return `${d}/${m}/${y}`;
}

function payloadFromForm() {
  return {
    nometarefa: fields.nometarefa.value.trim(),
    descricao: fields.descricao.value.trim(),
    status: fields.status.value,
    dataInicio: fields.dataInicio.value,
    dataFim: fields.dataFim.value,
  };
}

function resetForm() {
  editingId = null;
  form.reset();
  fields.id.value = "";
  formTitle.textContent = "Nova tarefa";
  formHint.textContent = "Preencha os campos e salve no banco.";
  submitBtn.textContent = "Criar tarefa";
  cancelEdit.hidden = true;
}

function fillForm(task) {
  editingId = task.id;
  fields.id.value = task.id;
  fields.nometarefa.value = task.nometarefa || "";
  fields.descricao.value = task.descricao || "";
  fields.status.value = task.status || "NAO_COMECADA";
  fields.dataInicio.value = task.dataInicio || "";
  fields.dataFim.value = task.dataFim || "";
  formTitle.textContent = "Editar tarefa";
  formHint.textContent = `Editando #${task.id}`;
  submitBtn.textContent = "Salvar alterações";
  cancelEdit.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function filteredTasks() {
  if (currentFilter === "TODOS") return tasks;
  return tasks.filter((t) => t.status === currentFilter);
}

function renderTasks() {
  const list = filteredTasks();
  taskList.innerHTML = "";
  taskCount.textContent =
    list.length === 1 ? "1 tarefa" : `${list.length} tarefas`;

  emptyState.hidden = list.length > 0;

  list.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = "task-card";
    li.style.animationDelay = `${Math.min(index * 0.04, 0.24)}s`;

    li.innerHTML = `
      <div class="task-top">
        <div>
          <h3 class="task-title"></h3>
          <p class="task-desc"></p>
        </div>
        <div class="task-actions">
          <button type="button" class="btn-icon btn-edit">Editar</button>
          <button type="button" class="btn-icon btn-danger btn-delete">Excluir</button>
        </div>
      </div>
      <div class="task-meta">
        <span class="badge ${task.status}"></span>
        <span>Início: ${formatDate(task.dataInicio)}</span>
        <span>Fim: ${formatDate(task.dataFim)}</span>
        <span>#${task.id}</span>
      </div>
    `;

    li.querySelector(".task-title").textContent = task.nometarefa || "Sem nome";
    li.querySelector(".task-desc").textContent =
      task.descricao || "Sem descrição";
    li.querySelector(".badge").textContent =
      STATUS_LABEL[task.status] || task.status;

    li.querySelector(".btn-edit").addEventListener("click", () => fillForm(task));
    li.querySelector(".btn-delete").addEventListener("click", () =>
      deleteTask(task.id)
    );

    taskList.appendChild(li);
  });
}

async function loadTasks() {
  try {
    const res = await fetch(`${API}/gerenciartarefas`);
    if (!res.ok) throw new Error("Falha ao carregar tarefas");
    tasks = await res.json();
    renderTasks();
  } catch (err) {
    taskCount.textContent = "Erro ao carregar";
    emptyState.hidden = false;
    emptyState.textContent =
      "Não foi possível conectar à API. Verifique se o MySQL e o Spring Boot estão rodando.";
    showToast(err.message, "err");
  }
}

async function createTask(data) {
  const res = await fetch(`${API}/gerenciartarefa`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Não foi possível criar a tarefa");
  return res.json();
}

async function updateTask(data) {
  const res = await fetch(`${API}/gerenciartarefa`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Não foi possível atualizar a tarefa");
  return res.json();
}

async function deleteTask(id) {
  const ok = window.confirm("Excluir esta tarefa?");
  if (!ok) return;

  try {
    const res = await fetch(`${API}/gerenciartarefa/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Não foi possível excluir a tarefa");
    showToast("Tarefa excluída");
    if (editingId === id) resetForm();
    await loadTasks();
  } catch (err) {
    showToast(err.message, "err");
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const data = payloadFromForm();
  if (!data.nometarefa) {
    showToast("Informe o nome da tarefa", "err");
    return;
  }
  if (!data.dataInicio || !data.dataFim) {
    showToast("Informe as datas de início e fim", "err");
    return;
  }
  if (data.dataFim < data.dataInicio) {
    showToast("A data fim não pode ser anterior à data início", "err");
    return;
  }

  submitBtn.disabled = true;
  try {
    if (editingId) {
      await updateTask({ id: Number(editingId), ...data });
      showToast("Tarefa atualizada");
    } else {
      await createTask(data);
      showToast("Tarefa criada");
    }
    resetForm();
    await loadTasks();
  } catch (err) {
    showToast(err.message, "err");
  } finally {
    submitBtn.disabled = false;
  }
});

cancelEdit.addEventListener("click", resetForm);

filterChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    filterChips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    currentFilter = chip.dataset.filter;
    renderTasks();
  });
});

const today = new Date().toISOString().slice(0, 10);
fields.dataInicio.value = today;
fields.dataFim.value = today;

loadTasks();
