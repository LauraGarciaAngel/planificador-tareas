// Funciones de interfaz: dibujan y quitan tarjetas en el HTML

// Devuelve la clase CSS del badge según el estado de la tarea
function getBadgeClass(status) {
  if (status === "Completada") {
    return "lazu-badge-done";
  }
  if (status === "En progreso") {
    return "lazu-badge-progress";
  }
  return "lazu-badge-pending";
}

// Convierte "2026-12-10" (formato guardado) a "10/12/2026" (formato Colombia)
function formatDate(dateText) {
  var parts = dateText.split("-"); // [año, mes, día]
  return parts[2] + "/" + parts[1] + "/" + parts[0];
}

// Crea (sin mostrar todavía) la tarjeta HTML de una tarea
function createTaskCard(task) {
  var column = document.createElement("div");
  column.className = "col-12 col-md-6 col-lg-4";
  column.setAttribute("data-task-id", task.id); // así encontramos la tarjeta después

  // Usamos innerHTML solo para la estructura fija; los textos del usuario van con textContent
  column.innerHTML =
    '<div class="lazu-glass-card task-card" style="cursor: pointer;">' +
    '  <div class="d-flex justify-content-between align-items-start gap-2 mb-1">' +
    '    <h3 class="lazu-task-title"></h3>' +
    '    <span class="lazu-badge"></span>' +
    '  </div>' +
    '  <p class="lazu-task-description"></p>' +
    '  <div class="d-flex flex-wrap align-items-center gap-2">' +
    '    <span class="lazu-task-meta task-date"></span>' +
    '    <span class="lazu-chip lazu-chip-work task-assignee"></span>' +
    '    <button type="button" class="btn btn-sm btn-outline-danger ms-auto delete-button">Eliminar</button>' +
    '  </div>' +
    '</div>';

  fillTaskCard(column, task);
  return column;
}

// Escribe los datos de la tarea dentro de una tarjeta (sirve para crear y para actualizar)
function fillTaskCard(column, task) {
  column.querySelector(".lazu-task-title").textContent = task.name;
  column.querySelector(".lazu-task-description").textContent = task.description;
  column.querySelector(".task-date").textContent = formatDate(task.dueDate);

  var badge = column.querySelector(".lazu-badge");
  badge.textContent = task.status;
  badge.className = "lazu-badge " + getBadgeClass(task.status);

  // Si no hay persona asignada, ocultamos la etiqueta
  var assignee = column.querySelector(".task-assignee");
  assignee.textContent = task.assignedTo;
  if (task.assignedTo === "") {
    assignee.classList.add("d-none");
  } else {
    assignee.classList.remove("d-none");
  }
}

// Busca la tarjeta de una tarea dentro del contenedor
function findTaskCard(container, id) {
  return container.querySelector('[data-task-id="' + id + '"]');
}

// Agrega una tarjeta al contenedor de la lista
function addTaskCard(container, task) {
  var card = createTaskCard(task);
  container.appendChild(card);
  return card;
}

// Quita la tarjeta del contenedor
function removeTaskCard(container, id) {
  var card = findTaskCard(container, id);
  if (card) {
    card.remove();
  }
}

// Cambia los datos de una tarjeta que ya está en pantalla
function updateTaskCard(container, task) {
  var card = findTaskCard(container, task.id);
  if (card) {
    fillTaskCard(card, task);
  }
}

// Dibuja todas las tareas (se usa al abrir la página)
function renderTaskList(container, tasks) {
  container.innerHTML = "";
  for (var i = 0; i < tasks.length; i++) {
    addTaskCard(container, tasks[i]);
  }
}
