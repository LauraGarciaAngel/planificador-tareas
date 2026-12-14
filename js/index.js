// 1. Guardamos los elementos del HTML en variables
var newTaskForm = document.querySelector("#newTaskForm");
var newTaskNameInput = document.querySelector("#newTaskNameInput");
var newTaskDescriptionInput = document.querySelector("#newTaskDescriptionInput");
var newTaskDateInput = document.querySelector("#newTaskDateInput");
var newTaskAssigneeInput = document.querySelector("#newTaskAssigneeInput");
var submitButton = document.querySelector("#submitButton");
var errorAlert = document.querySelector("#errorAlert");
var successAlert = document.querySelector("#successAlert");
var taskList = document.querySelector("#taskList");

// 2. Creamos el manager y cargamos lo que había guardado en localStorage
var taskManager = new TaskManager();
taskManager.load();

// Aquí guardamos el id de la tarea que estamos editando (null = no estamos editando)
var editingTaskId = null;

// 3. Mostramos en pantalla las tareas cargadas
taskManager.render();

// 4. Función para mostrar un mensaje de error
function showError(message) {
  errorAlert.textContent = message;
  errorAlert.classList.remove("d-none"); // quita la clase que lo oculta
}

// 5. Función para ocultar los mensajes
function hideMessages() {
  errorAlert.classList.add("d-none"); // agrega la clase que lo oculta
  successAlert.classList.add("d-none");
  newTaskNameInput.classList.remove("input-error");
  newTaskDescriptionInput.classList.remove("input-error");
  newTaskDateInput.classList.remove("input-error");
  newTaskAssigneeInput.classList.remove("input-error");
}

// 6. Deja el formulario vacío y con el botón en "Guardar"
function resetForm() {
  newTaskForm.reset();
  editingTaskId = null;
  submitButton.textContent = "Guardar";
}

// 7. Cuando el usuario envía el formulario
newTaskForm.addEventListener("submit", function (event) {
  // Evita que la página se recargue
  event.preventDefault();

  // Primero limpiamos mensajes anteriores
  hideMessages();

  // Leemos los valores; trim() quita espacios al inicio y al final
  var taskName = newTaskNameInput.value.trim();
  var taskDescription = newTaskDescriptionInput.value.trim();
  var taskDate = newTaskDateInput.value;
  var taskAssignee = newTaskAssigneeInput.value.trim();

  // Le pedimos al manager que valide todo (devuelve null si está bien)
  var validationError = taskManager.validateTask(taskName, taskDescription, taskDate, taskAssignee, editingTaskId);

  if (validationError !== null) {
    // Marcamos en rojo el campo que falló y mostramos el mensaje
    if (validationError.field === "name") {
      newTaskNameInput.classList.add("input-error");
    } else if (validationError.field === "description") {
      newTaskDescriptionInput.classList.add("input-error");
    } else if (validationError.field === "date") {
      newTaskDateInput.classList.add("input-error");
    } else if (validationError.field === "assignee") {
      newTaskAssigneeInput.classList.add("input-error");
    }
    showError(validationError.message);
  } else if (editingTaskId === null) {
    // Todo está correcto y NO estamos editando: agregamos una tarea nueva
    var newTask = taskManager.addTask(taskName, taskDescription, taskDate, taskAssignee);
    taskManager.save(); // guardamos en localStorage
    addTaskCard(taskList, newTask);
    successAlert.textContent = "¡Tarea guardada!";
    successAlert.classList.remove("d-none");
    resetForm();
  } else {
    // Todo está correcto y SÍ estamos editando: actualizamos la tarea
    var updatedTask = taskManager.updateTask(editingTaskId, taskName, taskDescription, taskDate, taskAssignee);
    taskManager.save(); // guardamos en localStorage
    updateTaskCard(taskList, updatedTask);
    successAlert.textContent = "¡Tarea actualizada!";
    successAlert.classList.remove("d-none");
    resetForm();
  }
});

// 8. Clics dentro de la lista de tareas (un solo listener para todas las tarjetas)
taskList.addEventListener("click", function (event) {
  var column = event.target.closest("[data-task-id]");
  if (column === null) {
    return; // el clic no fue sobre una tarjeta
  }
  var taskId = Number(column.getAttribute("data-task-id"));

  // Si hizo clic en "Completar": cambiamos el estado a DONE y guardamos
  if (event.target.classList.contains("done-button")) {
    var doneTask = taskManager.markAsDone(taskId);
    taskManager.save(); // guardamos en localStorage
    updateTaskCard(taskList, doneTask);
    return;
  }

  // Si hizo clic en "Eliminar": borramos del manager y de la pantalla
  if (event.target.classList.contains("delete-button")) {
    taskManager.deleteTask(taskId);
    taskManager.save(); // guardamos en localStorage
    removeTaskCard(taskList, taskId);
    if (editingTaskId === taskId) {
      resetForm(); // si estaba editando esa tarea, limpiamos el formulario
    }
    return;
  }

  // Si hizo clic en otra parte de la tarjeta: cargamos sus datos en el formulario
  var task = taskManager.getTaskById(taskId);
  hideMessages();
  newTaskNameInput.value = task.name;
  newTaskDescriptionInput.value = task.description;
  newTaskDateInput.value = task.dueDate;
  newTaskAssigneeInput.value = task.assignedTo;
  editingTaskId = taskId;
  submitButton.textContent = "Actualizar";
  newTaskNameInput.focus();
});
